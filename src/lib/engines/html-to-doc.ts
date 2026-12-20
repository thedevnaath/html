import type { ConversionControl, ConversionResult, ProgressUpdate, ProjectBundle } from '../types';
import { safeOutputFilename } from '../utils/file';
import { renderHtmlToCanvas } from './html-to-image';

function extractReadableText(
  html: string,
  options: { includeLinks?: boolean; preserveBlankLines?: boolean } = {},
): string {
  const parser = new DOMParser();
  const doc = parser.parseFromString(html, 'text/html');
  doc.querySelectorAll('script, style, noscript, template').forEach((el) => el.remove());

  const lines: string[] = [];
  const blockTags = new Set([
    'P', 'DIV', 'SECTION', 'ARTICLE', 'HEADER', 'FOOTER', 'MAIN', 'ASIDE', 'NAV',
    'H1', 'H2', 'H3', 'H4', 'H5', 'H6', 'BLOCKQUOTE', 'PRE', 'LI', 'TR', 'HR',
  ]);

  function inlineText(node: Node): string {
    if (node.nodeType === Node.TEXT_NODE) {
      return (node.textContent || '').replace(/\s+/g, ' ');
    }
    if (node.nodeType !== Node.ELEMENT_NODE) return '';
    const el = node as HTMLElement;
    const tag = el.tagName;
    if (tag === 'BR') return '\n';
    if (tag === 'SCRIPT' || tag === 'STYLE') return '';

    let text = Array.from(el.childNodes).map(inlineText).join('');
    if (tag === 'A' && options.includeLinks) {
      const href = el.getAttribute('href') || '';
      if (href && /^https?:|^mailto:/i.test(href) && text.trim() !== href) {
        text += ` (${href})`;
      }
    }
    return text;
  }

  function walk(node: Node) {
    if (node.nodeType === Node.TEXT_NODE) {
      const t = (node.textContent || '').trim();
      if (t) lines.push(t);
      return;
    }
    if (node.nodeType !== Node.ELEMENT_NODE) return;
    const el = node as HTMLElement;
    const tag = el.tagName;

    if (tag === 'HR') {
      lines.push('---');
      return;
    }
    if (tag === 'PRE') {
      lines.push((el.textContent || '').replace(/\r\n/g, '\n'));
      if (options.preserveBlankLines) lines.push('');
      return;
    }
    if (tag === 'TR') {
      const cells = Array.from(el.querySelectorAll(':scope > th, :scope > td')).map((c) =>
        inlineText(c).trim(),
      );
      if (cells.length) lines.push(cells.join('\t'));
      return;
    }
    if (tag === 'LI') {
      const parentTag = el.parentElement?.tagName;
      const prefix =
        parentTag === 'OL'
          ? `${Array.from(el.parentElement!.children).indexOf(el) + 1}. `
          : '• ';
      const text = inlineText(el).trim();
      if (text) lines.push(prefix + text);
      return;
    }
    if (/^H[1-6]$/.test(tag)) {
      const text = inlineText(el).trim();
      if (text) {
        lines.push(text);
        if (options.preserveBlankLines) lines.push('');
      }
      return;
    }
    if (blockTags.has(tag)) {
      const hasBlockChild = Array.from(el.children).some((c) => blockTags.has(c.tagName) || c.tagName === 'UL' || c.tagName === 'OL' || c.tagName === 'TABLE');
      if (!hasBlockChild) {
        const text = inlineText(el).trim();
        if (text) {
          lines.push(text);
          if (options.preserveBlankLines && tag !== 'DIV') lines.push('');
        }
        return;
      }
    }
    for (const child of Array.from(el.childNodes)) {
      walk(child);
    }
  }

  walk(doc.body || doc.documentElement);
  return lines
    .join('\n')
    .replace(/\n{3,}/g, '\n\n')
    .trim();
}

function escapeRtf(text: string): string {
  let out = '';
  for (let i = 0; i < text.length; i++) {
    const ch = text[i];
    const code = text.charCodeAt(i);
    if (ch === '\\' || ch === '{' || ch === '}') {
      out += '\\' + ch;
    } else if (ch === '\n') {
      out += '\\line ';
    } else if (ch === '\t') {
      out += '\\tab ';
    } else if (code >= 0x20 && code <= 0x7e) {
      out += ch;
    } else {
      const signed = code > 32767 ? code - 65536 : code;
      out += `\\u${signed}?`;
    }
  }
  return out;
}

function htmlToRtf(html: string, baseFontSizePt: number): string {
  const parser = new DOMParser();
  const doc = parser.parseFromString(html, 'text/html');
  doc.querySelectorAll('script, style, noscript').forEach((el) => el.remove());

  const fs = Math.round(baseFontSizePt * 2); // half-points
  const parts: string[] = [
    '{\\rtf1\\ansi\\ansicpg1252\\deff0',
    '{\\fonttbl{\\f0\\fswiss\\fcharset0 Arial;}{\\f1\\fmodern\\fcharset0 Courier New;}}',
    `\\viewkind4\\uc1\\pard\\f0\\fs${fs} `,
  ];

  function emitInline(node: Node, state = { b: false, i: false, u: false, s: false, code: false }): string {
    if (node.nodeType === Node.TEXT_NODE) {
      const txt = (node.textContent || '').replace(/\s+/g, ' ');
      if (!txt) return '';
      let rtf = escapeRtf(txt);
      if (state.code) rtf = `{\\f1 ${rtf}}`;
      if (state.b) rtf = `{\\b ${rtf}}`;
      if (state.i) rtf = `{\\i ${rtf}}`;
      if (state.u) rtf = `{\\ul ${rtf}}`;
      if (state.s) rtf = `{\\strike ${rtf}}`;
      return rtf;
    }
    if (node.nodeType !== Node.ELEMENT_NODE) return '';
    const el = node as HTMLElement;
    const tag = el.tagName;
    if (tag === 'BR') return '\\line ';
    const next = { ...state };
    if (tag === 'B' || tag === 'STRONG') next.b = true;
    if (tag === 'I' || tag === 'EM') next.i = true;
    if (tag === 'U') next.u = true;
    if (tag === 'S' || tag === 'DEL' || tag === 'STRIKE') next.s = true;
    if (tag === 'CODE' || tag === 'KBD') next.code = true;
    return Array.from(el.childNodes).map((c) => emitInline(c, next)).join('');
  }

  function walkBlock(el: Element) {
    const tag = el.tagName;
    if (/^H[1-6]$/.test(tag)) {
      const level = parseInt(tag[1], 10);
      const size = Math.max(fs, fs + (7 - level) * 4);
      parts.push(`\\pard\\sa140\\sb200\\b\\fs${size} ${emitInline(el)}\\b0\\fs${fs}\\par\n`);
      return;
    }
    if (tag === 'P' || tag === 'BLOCKQUOTE') {
      const indent = tag === 'BLOCKQUOTE' ? '\\li480' : '';
      const content = emitInline(el).trim();
      if (content) parts.push(`\\pard\\sa140${indent} ${content}\\par\n`);
      return;
    }
    if (tag === 'PRE') {
      parts.push(`\\pard\\sa140\\f1\\fs${Math.max(16, fs - 2)} ${escapeRtf(el.textContent || '')}\\f0\\fs${fs}\\par\n`);
      return;
    }
    if (tag === 'LI') {
      parts.push(`\\pard\\sa80\\li360\\bullet\\tab ${emitInline(el).trim()}\\par\n`);
      return;
    }
    if (tag === 'TR') {
      const row = Array.from(el.querySelectorAll(':scope > th, :scope > td'))
        .map((c) => emitInline(c).trim())
        .join('\\tab ');
      if (row) parts.push(`\\pard\\sa60 ${row}\\par\n`);
      return;
    }
    if (tag === 'HR') {
      parts.push('\\pard\\brdrb\\brdrs\\brdrw10\\brsp20 \\par\n');
      return;
    }
    for (const child of Array.from(el.children)) {
      walkBlock(child);
    }
  }

  const body = doc.body || doc.documentElement;
  if (body.children.length === 0) {
    parts.push(escapeRtf(body.textContent || ''));
  } else {
    walkBlock(body);
  }
  parts.push('}');
  return parts.join('');
}

async function htmlToDocxBlob(
  html: string,
  options: { pageSize: string; fontFamily: string },
): Promise<Blob> {
  const docxLib = await import('docx');
  const {
    Document,
    Packer,
    Paragraph,
    TextRun,
    HeadingLevel,
    ExternalHyperlink,
    Table,
    TableRow,
    TableCell,
    WidthType,
  } = docxLib;

  const parser = new DOMParser();
  const doc = parser.parseFromString(html, 'text/html');
  doc.querySelectorAll('script, style, noscript').forEach((el) => el.remove());

  type InlineChild = InstanceType<typeof TextRun> | InstanceType<typeof ExternalHyperlink>;

  function buildInline(
    node: Node,
    style: { bold?: boolean; italics?: boolean; underline?: boolean; strike?: boolean; mono?: boolean } = {},
  ): InlineChild[] {
    if (node.nodeType === Node.TEXT_NODE) {
      const text = (node.textContent || '').replace(/\s+/g, ' ');
      if (!text) return [];
      return [
        new TextRun({
          text,
          bold: style.bold,
          italics: style.italics,
          underline: style.underline ? {} : undefined,
          strike: style.strike,
          font: style.mono ? 'Courier New' : options.fontFamily,
        }),
      ];
    }
    if (node.nodeType !== Node.ELEMENT_NODE) return [];
    const el = node as HTMLElement;
    const tag = el.tagName;
    if (tag === 'BR') return [new TextRun({ break: 1 })];
    if (tag === 'A') {
      const href = el.getAttribute('href') || '';
      const children = Array.from(el.childNodes).flatMap((c) => buildInline(c, style));
      if (href && /^https?:|^mailto:/i.test(href) && children.length > 0) {
        return [
          new ExternalHyperlink({
            link: href,
            children: children.map((c) => (c instanceof TextRun ? c : new TextRun({ text: el.textContent || '' }))),
          }),
        ];
      }
      return children;
    }

    const next = { ...style };
    if (tag === 'B' || tag === 'STRONG') next.bold = true;
    if (tag === 'I' || tag === 'EM') next.italics = true;
    if (tag === 'U') next.underline = true;
    if (tag === 'S' || tag === 'DEL' || tag === 'STRIKE') next.strike = true;
    if (tag === 'CODE' || tag === 'KBD') next.mono = true;
    return Array.from(el.childNodes).flatMap((c) => buildInline(c, next));
  }

  const headingMap: Record<string, (typeof HeadingLevel)[keyof typeof HeadingLevel]> = {
    H1: HeadingLevel.HEADING_1,
    H2: HeadingLevel.HEADING_2,
    H3: HeadingLevel.HEADING_3,
    H4: HeadingLevel.HEADING_4,
    H5: HeadingLevel.HEADING_5,
    H6: HeadingLevel.HEADING_6,
  };

  const blocks: Array<InstanceType<typeof Paragraph> | InstanceType<typeof Table>> = [];

  function walk(el: Element, listLevel = -1) {
    const tag = el.tagName;
    if (headingMap[tag]) {
      blocks.push(
        new Paragraph({
          heading: headingMap[tag],
          children: buildInline(el),
          spacing: { before: 240, after: 120 },
        }),
      );
      return;
    }
    if (tag === 'P' || tag === 'BLOCKQUOTE') {
      const runs = buildInline(el);
      if (runs.length > 0) {
        blocks.push(
          new Paragraph({
            children: runs,
            indent: tag === 'BLOCKQUOTE' ? { left: 480 } : undefined,
            spacing: { after: 140 },
          }),
        );
      }
      return;
    }
    if (tag === 'PRE') {
      const lines = (el.textContent || '').replace(/\r\n/g, '\n').split('\n');
      for (const line of lines) {
        blocks.push(
          new Paragraph({
            children: [new TextRun({ text: line, font: 'Courier New', size: 20 })],
            spacing: { after: 40 },
          }),
        );
      }
      return;
    }
    if (tag === 'UL' || tag === 'OL') {
      for (const child of Array.from(el.children)) {
        if (child.tagName === 'LI') {
          const runs = Array.from(child.childNodes)
            .filter((n) => n.nodeType !== Node.ELEMENT_NODE || !['UL', 'OL'].includes((n as Element).tagName))
            .flatMap((n) => buildInline(n));
          if (runs.length > 0) {
            blocks.push(
              new Paragraph({
                children: runs,
                bullet: { level: Math.max(0, listLevel + 1) },
                spacing: { after: 80 },
              }),
            );
          }
          for (const nested of Array.from(child.children)) {
            if (nested.tagName === 'UL' || nested.tagName === 'OL') {
              walk(nested, listLevel + 1);
            }
          }
        }
      }
      return;
    }
    if (tag === 'TABLE') {
      const rows = Array.from(el.querySelectorAll('tr')).map((tr) => {
        const cells = Array.from(tr.querySelectorAll(':scope > th, :scope > td')).map((cell) => {
          const isHeader = cell.tagName === 'TH';
          return new TableCell({
            children: [
              new Paragraph({
                children: buildInline(cell, { bold: isHeader }),
              }),
            ],
          });
        });
        return new TableRow({ children: cells });
      });
      if (rows.length > 0) {
        blocks.push(
          new Table({
            width: { size: 100, type: WidthType.PERCENTAGE },
            rows,
          }),
        );
        blocks.push(new Paragraph({ children: [] }));
      }
      return;
    }

    const children = Array.from(el.children);
    if (children.length === 0) {
      const runs = buildInline(el);
      if (runs.length > 0) blocks.push(new Paragraph({ children: runs, spacing: { after: 120 } }));
      return;
    }
    for (const child of children) {
      walk(child, listLevel);
    }
  }

  walk(doc.body || doc.documentElement);
  if (blocks.length === 0) {
    blocks.push(new Paragraph({ children: [new TextRun({ text: '', font: options.fontFamily })] }));
  }

  const sizeTwips =
    options.pageSize === 'letter'
      ? { width: 12240, height: 15840 }
      : { width: 11906, height: 16838 };

  const wordDoc = new Document({
    sections: [
      {
        properties: {
          page: {
            size: sizeTwips,
            margin: { top: 1080, right: 1080, bottom: 1080, left: 1080 },
          },
        },
        children: blocks,
      },
    ],
  });

  return Packer.toBlob(wordDoc);
}

export async function convertHtmlToDoc(
  slug: string,
  file: File,
  bundle: ProjectBundle,
  settings: Record<string, string | number | boolean>,
  onProgress: (u: ProgressUpdate) => void,
  control: ConversionControl,
): Promise<ConversionResult> {
  if (slug === 'html-to-txt') {
    onProgress({ percent: 40, label: 'Extracting readable text…' });
    const text = extractReadableText(bundle.inlinedHtml, {
      includeLinks: Boolean(settings.includeLinks),
      preserveBlankLines: Boolean(settings.preserveBlankLines),
    });
    const blob = new Blob([text], { type: 'text/plain;charset=utf-8' });
    onProgress({ percent: 100, label: 'TXT ready' });
    return {
      blob,
      filename: safeOutputFilename(file.name, 'txt'),
      mimeType: 'text/plain',
      textPreview: text.slice(0, 15000),
      warnings: bundle.warnings,
      meta: { Characters: text.length.toLocaleString(), Words: text.split(/\s+/).filter(Boolean).length.toLocaleString() },
    };
  }

  if (slug === 'html-to-markdown') {
    onProgress({ percent: 35, label: 'Converting DOM to Markdown…' });
    const TurndownService = (await import('turndown')).default;
    const service = new TurndownService({
      headingStyle: (settings.headingStyle as 'atx' | 'setext') || 'atx',
      bulletListMarker: (settings.bulletListMarker as '-' | '*' | '+') || '-',
      codeBlockStyle: (settings.codeBlockStyle as 'fenced' | 'indented') || 'fenced',
    });
    service.remove(['script', 'style', 'noscript']);
    // Convert HTML tables into clean GitHub Flavored Markdown pipe tables
    service.addRule('gfmTable', {
      filter: 'table',
      replacement(_content, node) {
        const table = node as HTMLTableElement;
        const rows = Array.from(table.querySelectorAll('tr'));
        if (rows.length === 0) return '';
        const matrix = rows.map((tr) =>
          Array.from(tr.querySelectorAll(':scope > th, :scope > td')).map((cell) =>
            (cell.textContent || '').replace(/\s+/g, ' ').replace(/\|/g, '\\|').trim(),
          ),
        );
        const colCount = Math.max(...matrix.map((r) => r.length));
        if (colCount === 0) return '';
        const pad = (r: string[]) => Array.from({ length: colCount }, (_, i) => r[i] ?? '');
        const header = pad(matrix[0]);
        const sep = header.map(() => '---');
        const body = matrix.slice(1).map(pad);
        const lines = [
          `| ${header.join(' | ')} |`,
          `| ${sep.join(' | ')} |`,
          ...body.map((r) => `| ${r.join(' | ')} |`),
        ];
        return `\n\n${lines.join('\n')}\n\n`;
      },
    });
    const parser = new DOMParser();
    const doc = parser.parseFromString(bundle.inlinedHtml, 'text/html');
    const md = service.turndown(doc.body || doc.documentElement);
    const blob = new Blob([md], { type: 'text/markdown;charset=utf-8' });
    onProgress({ percent: 100, label: 'Markdown ready' });
    return {
      blob,
      filename: safeOutputFilename(file.name, 'md'),
      mimeType: 'text/markdown',
      textPreview: md.slice(0, 15000),
      warnings: bundle.warnings,
      meta: { Characters: md.length.toLocaleString() },
    };
  }

  if (slug === 'html-to-rtf') {
    onProgress({ percent: 35, label: 'Building RTF document…' });
    const rtf = htmlToRtf(bundle.inlinedHtml, Number(settings.fontSize) || 11);
    const blob = new Blob([rtf], { type: 'application/rtf;charset=utf-8' });
    onProgress({ percent: 100, label: 'RTF ready' });
    return {
      blob,
      filename: safeOutputFilename(file.name, 'rtf'),
      mimeType: 'application/rtf',
      warnings: bundle.warnings,
      meta: { Size: `${rtf.length.toLocaleString()} chars` },
    };
  }

  if (slug === 'html-to-docx') {
    onProgress({ percent: 35, label: 'Building Word (.docx) document…' });
    const blob = await htmlToDocxBlob(bundle.inlinedHtml, {
      pageSize: String(settings.pageSize || 'a4'),
      fontFamily: String(settings.fontFamily || 'Calibri'),
    });
    onProgress({ percent: 100, label: 'DOCX ready' });
    return {
      blob,
      filename: safeOutputFilename(file.name, 'docx'),
      mimeType: 'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
      warnings: bundle.warnings,
    };
  }

  if (slug === 'html-to-pdf') {
    const { jsPDF } = await import('jspdf');
    const format = (String(settings.pageSize || 'a4') as 'a4' | 'a3' | 'letter');
    const orientation = (String(settings.orientation || 'portrait') as 'portrait' | 'landscape');
    const margin = Math.max(0, Math.min(40, Number(settings.margin) || 12));
    const scale = Math.max(1, Math.min(3, Number(settings.scale) || 2));
    const mode = String(settings.mode || 'visual');
    const includeBg = Boolean(settings.background);

    const pdf = new jsPDF({ orientation, unit: 'mm', format });
    const pageW = pdf.internal.pageSize.getWidth();
    const pageH = pdf.internal.pageSize.getHeight();
    const usableW = Math.max(20, pageW - margin * 2);
    const usableH = Math.max(20, pageH - margin * 2);

    if (mode === 'text') {
      onProgress({ percent: 35, label: 'Paginating selectable text…' });
      const text = extractReadableText(bundle.inlinedHtml, { includeLinks: true, preserveBlankLines: true });
      pdf.setFont('helvetica', 'normal');
      pdf.setFontSize(11);
      const wrapped = pdf.splitTextToSize(text, usableW) as string[];
      const lineHeight = 5.2;
      let y = margin;
      let pages = 1;
      for (const line of wrapped) {
        if (control.signal.aborted) throw new DOMException('Cancelled', 'AbortError');
        if (y + lineHeight > pageH - margin) {
          pdf.addPage();
          pages++;
          y = margin;
        }
        pdf.text(line, margin, y);
        y += lineHeight;
      }
      const blob = pdf.output('blob');
      onProgress({ percent: 100, label: 'PDF ready' });
      return {
        blob,
        filename: safeOutputFilename(file.name, 'pdf'),
        mimeType: 'application/pdf',
        warnings: bundle.warnings,
        meta: { Pages: pages, Format: `${format.toUpperCase()} ${orientation}`, Mode: 'Selectable text' },
      };
    }

    // Visual paginated mode
    const renderWidthPx = Math.round((usableW / 25.4) * 96);
    const renderHeightPx = Math.round((usableH / 25.4) * 96);
    const { canvas, warnings } = await renderHtmlToCanvas(
      bundle.inlinedHtml,
      {
        width: Math.max(600, renderWidthPx),
        height: Math.max(400, renderHeightPx),
        scale,
        fullPage: true,
        transparent: !includeBg,
        backgroundColor: '#ffffff',
      },
      (u) => onProgress({ percent: Math.round((u.percent || 0) * 0.75), label: u.label }),
    );

    if (control.signal.aborted) throw new DOMException('Cancelled', 'AbortError');

    onProgress({ percent: 80, label: 'Paginating PDF pages…' });
    const sliceHeightPx = Math.floor((usableH / usableW) * canvas.width);
    const tailThresholdPx = Math.round(sliceHeightPx * 0.03);
    let totalPages = 0;
    const sliceCanvas = document.createElement('canvas');
    sliceCanvas.width = canvas.width;
    const sliceCtx = sliceCanvas.getContext('2d')!;

    for (let sy = 0; sy < canvas.height; sy += sliceHeightPx) {
      if (control.signal.aborted) throw new DOMException('Cancelled', 'AbortError');
      const remaining = canvas.height - sy;
      // Skip tiny blank trailing slivers (e.g. rounding overflow)
      if (totalPages > 0 && remaining < tailThresholdPx) break;

      const sh = Math.min(sliceHeightPx, remaining);
      sliceCanvas.height = sh;
      sliceCtx.fillStyle = '#ffffff';
      sliceCtx.fillRect(0, 0, sliceCanvas.width, sh);
      sliceCtx.drawImage(canvas, 0, sy, canvas.width, sh, 0, 0, canvas.width, sh);

      const imgData = sliceCanvas.toDataURL('image/jpeg', 0.92);
      const drawH = (sh / canvas.width) * usableW;
      if (totalPages > 0) pdf.addPage();
      pdf.addImage(imgData, 'JPEG', margin, margin, usableW, drawH);
      totalPages++;

      onProgress({
        percent: 80 + Math.round((Math.min(sy + sh, canvas.height) / canvas.height) * 18),
        label: `Building page ${totalPages}…`,
      });
    }

    const blob = pdf.output('blob');
    onProgress({ percent: 100, label: 'PDF ready' });
    return {
      blob,
      filename: safeOutputFilename(file.name, 'pdf'),
      mimeType: 'application/pdf',
      warnings: [...bundle.warnings, ...warnings],
      meta: { Pages: totalPages, Format: `${format.toUpperCase()} ${orientation}`, Mode: 'Visual layout' },
    };
  }

  throw new Error(`Unsupported document converter: ${slug}`);
}
