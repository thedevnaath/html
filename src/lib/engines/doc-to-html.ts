import type { ConversionControl, ConversionResult, ProgressUpdate } from '../types';
import { bytesToDataUri, escapeHtml, getMimeForPath, safeOutputFilename, wrapHtmlDocument } from '../utils/file';

// Pure JS RTF -> HTML tokenizer/parser supporting groups, bold/italic/underline/strike,
// paragraphs, line breaks, tabs, Unicode (\uN?), hex (\'hh), and skipping metadata tables.
function parseRtfToHtml(rtf: string): string {
  const skipDestinations = new Set([
    'fonttbl', 'colortbl', 'stylesheet', 'info', 'pict', 'object', 'header', 'footer',
    'headerl', 'headerr', 'footerl', 'footerr', 'generator', 'xmlnstbl', 'revtbl',
    'rsidtbl', 'listtable', 'listoverridetable', 'latentstyles', 'themedata', 'colorschememapping',
  ]);

  interface State {
    b: boolean;
    i: boolean;
    u: boolean;
    s: boolean;
    skip: boolean;
    uc: number;
  }

  const stack: State[] = [];
  let state: State = { b: false, i: false, u: false, s: false, skip: false, uc: 1 };
  let out = '';
  let currentPara = '';

  const flushSpan = (text: string) => {
    if (state.skip || !text) return;
    let h = escapeHtml(text);
    if (state.s) h = `<del>${h}</del>`;
    if (state.u) h = `<u>${h}</u>`;
    if (state.i) h = `<em>${h}</em>`;
    if (state.b) h = `<strong>${h}</strong>`;
    currentPara += h;
  };

  const endPara = () => {
    const trimmed = currentPara.trim();
    if (trimmed) {
      out += `<p>${trimmed}</p>\n`;
    }
    currentPara = '';
  };

  let idx = 0;
  const len = rtf.length;
  while (idx < len) {
    const ch = rtf[idx];
    if (ch === '{') {
      stack.push({ ...state });
      idx++;
      if (rtf[idx] === '\\' && rtf[idx + 1] === '*') {
        state.skip = true;
        idx += 2;
      }
      continue;
    }
    if (ch === '}') {
      state = stack.pop() || { b: false, i: false, u: false, s: false, skip: false, uc: 1 };
      idx++;
      continue;
    }
    if (ch === '\\') {
      idx++;
      if (idx >= len) break;
      const next = rtf[idx];
      if (next === '\\' || next === '{' || next === '}') {
        flushSpan(next);
        idx++;
        continue;
      }
      if (next === '\n' || next === '\r') {
        if (!state.skip) endPara();
        idx++;
        continue;
      }
      if (next === "'") {
        const hex = rtf.slice(idx + 1, idx + 3);
        const code = parseInt(hex, 16);
        if (!Number.isNaN(code)) flushSpan(String.fromCharCode(code));
        idx += 3;
        continue;
      }
      if (next === '~') {
        flushSpan('\u00a0');
        idx++;
        continue;
      }
      if (next === '-') {
        idx++;
        continue;
      }

      // Read control word
      let word = '';
      while (idx < len && /[a-zA-Z]/.test(rtf[idx])) {
        word += rtf[idx++];
      }
      let numStr = '';
      if (idx < len && (rtf[idx] === '-' || /[0-9]/.test(rtf[idx]))) {
        numStr += rtf[idx++];
        while (idx < len && /[0-9]/.test(rtf[idx])) {
          numStr += rtf[idx++];
        }
      }
      if (idx < len && rtf[idx] === ' ') idx++;
      const param = numStr ? parseInt(numStr, 10) : undefined;

      if (skipDestinations.has(word)) {
        state.skip = true;
      } else if (!state.skip) {
        switch (word) {
          case 'b': state.b = param !== 0; break;
          case 'i': state.i = param !== 0; break;
          case 'ul': state.u = param !== 0; break;
          case 'ulnone': state.u = false; break;
          case 'strike': state.s = param !== 0; break;
          case 'plain': state.b = state.i = state.u = state.s = false; break;
          case 'par':
          case 'sect':
          case 'page':
            endPara();
            break;
          case 'line':
            currentPara += '<br />';
            break;
          case 'tab':
            currentPara += '\t';
            break;
          case 'emdash': flushSpan('—'); break;
          case 'endash': flushSpan('–'); break;
          case 'lquote': flushSpan('‘'); break;
          case 'rquote': flushSpan('’'); break;
          case 'ldblquote': flushSpan('“'); break;
          case 'rdblquote': flushSpan('”'); break;
          case 'bullet': flushSpan('• '); break;
          case 'uc': state.uc = param ?? 1; break;
          case 'u': {
            if (param !== undefined) {
              const code = param < 0 ? param + 65536 : param;
              flushSpan(String.fromCharCode(code));
              // Skip fallback chars
              for (let s = 0; s < state.uc && idx < len; s++) {
                if (rtf[idx] === '\\' && rtf[idx + 1] === "'") idx += 4;
                else idx++;
              }
            }
            break;
          }
          default:
            break;
        }
      }
      continue;
    }
    if (ch === '\r' || ch === '\n') {
      idx++;
      continue;
    }
    flushSpan(ch);
    idx++;
  }

  endPara();
  return out || '<p></p>';
}

function autoLinkAndParagraphs(text: string): string {
  const blocks = text.replace(/\r\n/g, '\n').split(/\n{2,}/);
  return blocks
    .map((block) => {
      const trimmed = block.trim();
      if (!trimmed) return '';
      const escaped = escapeHtml(trimmed)
        .replace(
          /(https?:\/\/[^\s<]+)/g,
          '<a href="$1" target="_blank" rel="noopener noreferrer">$1</a>',
        )
        .replace(/\n/g, '<br />\n');
      return `<p>${escaped}</p>`;
    })
    .filter(Boolean)
    .join('\n');
}

function resolveZipRelative(basePath: string, ref: string): string {
  const clean = ref.split('#')[0].split('?')[0].replace(/\\/g, '/');
  if (clean.startsWith('/')) return clean.slice(1);
  const dir = basePath.includes('/') ? basePath.slice(0, basePath.lastIndexOf('/')) : '';
  const parts = (dir ? `${dir}/${clean}` : clean).split('/');
  const out: string[] = [];
  for (const p of parts) {
    if (!p || p === '.') continue;
    if (p === '..') out.pop();
    else out.push(p);
  }
  return out.join('/');
}

export async function convertDocToHtml(
  slug: string,
  file: File,
  settings: Record<string, string | number | boolean>,
  onProgress: (u: ProgressUpdate) => void,
  control: ConversionControl,
): Promise<ConversionResult> {
  const title = file.name.replace(/\.[^.]+$/, '') || 'Document';
  const includeStyles = settings.includeStyles !== false;
  const fullDocument = settings.fullDocument !== false;

  // =========================================================================
  // TXT to HTML
  // =========================================================================
  if (slug === 'txt-to-html') {
    onProgress({ percent: 40, label: 'Reading plain text…' });
    const text = await file.text();
    const mode = String(settings.mode || 'paragraphs');
    const body =
      mode === 'pre'
        ? `<pre><code>${escapeHtml(text)}</code></pre>`
        : `<h1>${escapeHtml(title)}</h1>\n${autoLinkAndParagraphs(text)}`;
    const html = wrapHtmlDocument(body, title, { includeStyles });
    onProgress({ percent: 100, label: 'HTML ready' });
    return {
      blob: new Blob([html], { type: 'text/html;charset=utf-8' }),
      filename: safeOutputFilename(file.name, 'html'),
      mimeType: 'text/html',
      htmlPreview: html,
      meta: { Mode: mode === 'pre' ? 'Preformatted' : 'Paragraphs' },
    };
  }

  // =========================================================================
  // Markdown to HTML
  // =========================================================================
  if (slug === 'markdown-to-html') {
    onProgress({ percent: 35, label: 'Parsing Markdown…' });
    const { marked } = await import('marked');
    const text = await file.text();
    marked.setOptions({ gfm: Boolean(settings.gfm ?? true), breaks: false });
    const bodyHtml = await marked.parse(text);
    const out = fullDocument ? wrapHtmlDocument(bodyHtml, title, { includeStyles }) : bodyHtml;
    onProgress({ percent: 100, label: 'HTML ready' });
    return {
      blob: new Blob([out], { type: 'text/html;charset=utf-8' }),
      filename: safeOutputFilename(file.name, 'html'),
      mimeType: 'text/html',
      htmlPreview: fullDocument ? out : wrapHtmlDocument(out, title, { includeStyles: true }),
    };
  }

  // =========================================================================
  // RTF to HTML
  // =========================================================================
  if (slug === 'rtf-to-html') {
    onProgress({ percent: 40, label: 'Parsing RTF document…' });
    const text = await file.text();
    const body = parseRtfToHtml(text);
    const html = wrapHtmlDocument(body, title, { includeStyles });
    onProgress({ percent: 100, label: 'HTML ready' });
    return {
      blob: new Blob([html], { type: 'text/html;charset=utf-8' }),
      filename: safeOutputFilename(file.name, 'html'),
      mimeType: 'text/html',
      htmlPreview: html,
    };
  }

  // =========================================================================
  // DOCX to HTML (mammoth)
  // =========================================================================
  if (slug === 'docx-to-html') {
    onProgress({ percent: 30, label: 'Parsing Word (.docx) document…' });
    const mammoth = await import('mammoth');
    const arrayBuffer = await file.arrayBuffer();
    const result = await mammoth.convertToHtml({ arrayBuffer });
    const warnings = result.messages
      .filter((m) => m.type === 'warning')
      .map((m) => m.message)
      .slice(0, 6);
    const out = fullDocument
      ? wrapHtmlDocument(result.value, title, { includeStyles })
      : result.value;
    onProgress({ percent: 100, label: 'HTML ready' });
    return {
      blob: new Blob([out], { type: 'text/html;charset=utf-8' }),
      filename: safeOutputFilename(file.name, 'html'),
      mimeType: 'text/html',
      htmlPreview: fullDocument ? out : wrapHtmlDocument(out, title, { includeStyles: true }),
      warnings,
    };
  }

  // =========================================================================
  // XLSX / CSV to HTML (SheetJS)
  // =========================================================================
  if (slug === 'xlsx-to-html' || slug === 'csv-to-html') {
    onProgress({ percent: 30, label: 'Reading spreadsheet…' });
    const XLSX = await import('xlsx');
    const buf = await file.arrayBuffer();
    const workbook = XLSX.read(buf, { type: 'array' });
    const sheetNames =
      slug === 'csv-to-html' || settings.allSheets === false
        ? [workbook.SheetNames[0]]
        : workbook.SheetNames;

    const sections: string[] = [];
    for (let i = 0; i < sheetNames.length; i++) {
      const name = sheetNames[i];
      const sheet = workbook.Sheets[name];
      if (!sheet) continue;
      let tableHtml = XLSX.utils.sheet_to_html(sheet, { id: `sheet-${i}`, editable: false });
      // Extract just the <table>...</table> part
      const match = tableHtml.match(/<table[\s\S]*?<\/table>/i);
      if (match) tableHtml = match[0];
      if (slug === 'csv-to-html' && settings.hasHeader !== false) {
        // Promote first row cells to <th>
        tableHtml = tableHtml.replace(
          /<tr>([\s\S]*?)<\/tr>/i,
          (_m, rowInner) =>
            `<thead><tr>${rowInner.replace(/<td([^>]*)>/gi, '<th$1>').replace(/<\/td>/gi, '</th>')}</tr></thead>`,
        );
      }
      sections.push(
        `<section class="sheet-section">${
          sheetNames.length > 1 ? `<h2>${escapeHtml(name)}</h2>` : `<h1>${escapeHtml(title)}</h1>`
        }<div style="overflow-x:auto">${tableHtml}</div></section>`,
      );
    }

    const extraCss = includeStyles
      ? `body { max-width: 1120px; } .sheet-section { margin-bottom: 36px; }`
      : '';
    const html = wrapHtmlDocument(sections.join('\n'), title, { includeStyles, extraCss });
    onProgress({ percent: 100, label: 'HTML ready' });
    return {
      blob: new Blob([html], { type: 'text/html;charset=utf-8' }),
      filename: safeOutputFilename(file.name, 'html'),
      mimeType: 'text/html',
      htmlPreview: html,
      meta: { Sheets: sheetNames.length },
    };
  }

  // =========================================================================
  // ODT to HTML (JSZip + XML parser)
  // =========================================================================
  if (slug === 'odt-to-html') {
    onProgress({ percent: 25, label: 'Unpacking ODT archive…' });
    const JSZip = (await import('jszip')).default;
    const zip = await JSZip.loadAsync(await file.arrayBuffer());
    const contentEntry = zip.file('content.xml');
    if (!contentEntry) {
      throw new Error('This ODT file is missing content.xml.');
    }
    const xmlText = await contentEntry.async('text');
    const parser = new DOMParser();
    const xmlDoc = parser.parseFromString(xmlText, 'application/xml');

    // Preload embedded images
    const imageMap = new Map<string, string>();
    for (const [path, entry] of Object.entries(zip.files)) {
      if (!entry.dir && path.startsWith('Pictures/')) {
        const bytes = await entry.async('uint8array');
        imageMap.set(path, bytesToDataUri(bytes, getMimeForPath(path)));
      }
    }

    function odtInline(node: Node): string {
      if (node.nodeType === Node.TEXT_NODE) return escapeHtml(node.textContent || '');
      if (node.nodeType !== Node.ELEMENT_NODE) return '';
      const el = node as Element;
      const local = el.localName;
      if (local === 's') {
        const count = Number(el.getAttribute('text:c') || '1');
        return ' '.repeat(Math.min(count, 20));
      }
      if (local === 'tab') return '\t';
      if (local === 'line-break') return '<br />';
      if (local === 'a') {
        const href = el.getAttribute('xlink:href') || '#';
        return `<a href="${escapeHtml(href)}">${Array.from(el.childNodes).map(odtInline).join('')}</a>`;
      }
      if (local === 'image') {
        const href = el.getAttribute('xlink:href') || '';
        const dataUri = imageMap.get(href);
        return dataUri ? `<img src="${dataUri}" alt="" />` : '';
      }
      return Array.from(el.childNodes).map(odtInline).join('');
    }

    function odtBlock(el: Element): string {
      const local = el.localName;
      if (local === 'h') {
        const level = Math.max(1, Math.min(6, Number(el.getAttribute('text:outline-level') || '1')));
        return `<h${level}>${odtInline(el)}</h${level}>`;
      }
      if (local === 'p') {
        const inner = odtInline(el);
        return inner.trim() ? `<p>${inner}</p>` : '';
      }
      if (local === 'list') {
        const items = Array.from(el.children)
          .filter((c) => c.localName === 'list-item')
          .map((li) => `<li>${Array.from(li.children).map(odtBlock).join('')}</li>`)
          .join('');
        return `<ul>${items}</ul>`;
      }
      if (local === 'table') {
        const rows = Array.from(el.children)
          .filter((c) => c.localName === 'table-row')
          .map((row) => {
            const cells = Array.from(row.children)
              .filter((c) => c.localName === 'table-cell')
              .map((cell) => `<td>${Array.from(cell.children).map(odtBlock).join('')}</td>`)
              .join('');
            return `<tr>${cells}</tr>`;
          })
          .join('');
        return `<table>${rows}</table>`;
      }
      return Array.from(el.children).map(odtBlock).join('\n');
    }

    const bodyEl = xmlDoc.getElementsByTagNameNS('*', 'text')[0] || xmlDoc.documentElement;
    const bodyHtml = Array.from(bodyEl.children).map(odtBlock).filter(Boolean).join('\n');
    const html = wrapHtmlDocument(bodyHtml, title, { includeStyles });
    onProgress({ percent: 100, label: 'HTML ready' });
    return {
      blob: new Blob([html], { type: 'text/html;charset=utf-8' }),
      filename: safeOutputFilename(file.name, 'html'),
      mimeType: 'text/html',
      htmlPreview: html,
      meta: { Images: imageMap.size },
    };
  }

  // =========================================================================
  // EPUB to HTML (JSZip + OPF spine reader)
  // =========================================================================
  if (slug === 'epub-to-html') {
    onProgress({ percent: 15, label: 'Unpacking EPUB archive…' });
    const JSZip = (await import('jszip')).default;
    const zip = await JSZip.loadAsync(await file.arrayBuffer());
    const containerFile = zip.file('META-INF/container.xml');
    if (!containerFile) {
      throw new Error('Invalid EPUB: missing META-INF/container.xml.');
    }
    const parser = new DOMParser();
    const containerDoc = parser.parseFromString(await containerFile.async('text'), 'application/xml');
    const rootfileEl = containerDoc.getElementsByTagNameNS('*', 'rootfile')[0];
    const opfPath = rootfileEl?.getAttribute('full-path');
    if (!opfPath || !zip.file(opfPath)) {
      throw new Error('Invalid EPUB: could not locate OPF package file.');
    }

    const opfDoc = parser.parseFromString(await zip.file(opfPath)!.async('text'), 'application/xml');
    const bookTitle = opfDoc.getElementsByTagNameNS('*', 'title')[0]?.textContent?.trim() || title;
    const creator = opfDoc.getElementsByTagNameNS('*', 'creator')[0]?.textContent?.trim() || '';

    const manifest = new Map<string, { href: string; mediaType: string }>();
    for (const item of Array.from(opfDoc.getElementsByTagNameNS('*', 'item'))) {
      const id = item.getAttribute('id') || '';
      const href = item.getAttribute('href') || '';
      const mediaType = item.getAttribute('media-type') || '';
      if (id && href) manifest.set(id, { href: resolveZipRelative(opfPath, decodeURIComponent(href)), mediaType });
    }

    const spineIds = Array.from(opfDoc.getElementsByTagNameNS('*', 'itemref'))
      .map((el) => el.getAttribute('idref') || '')
      .filter(Boolean);

    const chapters: Array<{ id: string; title: string; html: string }> = [];
    for (let i = 0; i < spineIds.length; i++) {
      if (control.signal.aborted) throw new DOMException('Cancelled', 'AbortError');
      const item = manifest.get(spineIds[i]);
      if (!item) continue;
      const entry = zip.file(item.href);
      if (!entry) continue;
      const raw = await entry.async('text');
      const doc = parser.parseFromString(raw, 'text/html');

      // Inline images inside chapter
      for (const img of Array.from(doc.querySelectorAll('img[src], image[href]'))) {
        const attr = img.hasAttribute('src') ? 'src' : 'href';
        const ref = img.getAttribute(attr) || '';
        if (!ref || ref.startsWith('data:')) continue;
        const resolved = resolveZipRelative(item.href, decodeURIComponent(ref));
        const imgEntry = zip.file(resolved);
        if (imgEntry) {
          const bytes = await imgEntry.async('uint8array');
          img.setAttribute(attr, bytesToDataUri(bytes, getMimeForPath(resolved)));
        }
      }

      const heading =
        doc.querySelector('h1, h2, h3, title')?.textContent?.trim() || `Chapter ${i + 1}`;
      doc.querySelectorAll('script').forEach((s) => s.remove());
      chapters.push({
        id: `chapter-${i + 1}`,
        title: heading,
        html: doc.body ? doc.body.innerHTML : raw,
      });

      onProgress({
        percent: 20 + Math.round(((i + 1) / spineIds.length) * 70),
        label: `Extracting chapter ${i + 1} of ${spineIds.length}…`,
      });
    }

    const tocHtml =
      settings.includeToc !== false && chapters.length > 1
        ? `<nav class="epub-toc"><h2>Contents</h2><ol>${chapters
            .map((c) => `<li><a href="#${c.id}">${escapeHtml(c.title)}</a></li>`)
            .join('')}</ol></nav>`
        : '';

    const headerHtml = `<header><h1>${escapeHtml(bookTitle)}</h1>${
      creator ? `<p class="epub-author">${escapeHtml(creator)}</p>` : ''
    }</header>`;
    const bodyHtml = `${headerHtml}${tocHtml}${chapters
      .map((c) => `<article id="${c.id}" class="epub-chapter">${c.html}</article>`)
      .join('\n<hr />\n')}`;

    const extraCss = includeStyles
      ? `.epub-author { color: #5c6672; margin-top: -0.5em; } .epub-toc { background: #f7f8f9; border: 1px solid #dde2e7; padding: 16px 24px; margin: 24px 0; } .epub-toc h2 { margin-top: 0; border: 0; font-size: 1rem; } .epub-chapter { margin: 32px 0; }`
      : '';
    const html = wrapHtmlDocument(bodyHtml, bookTitle, { includeStyles, extraCss });
    onProgress({ percent: 100, label: 'HTML ready' });
    return {
      blob: new Blob([html], { type: 'text/html;charset=utf-8' }),
      filename: safeOutputFilename(file.name, 'html'),
      mimeType: 'text/html',
      htmlPreview: html,
      meta: { Chapters: chapters.length, Author: creator || 'Unknown' },
    };
  }

  // =========================================================================
  // PPTX to HTML (JSZip + OOXML slide XML parser)
  // =========================================================================
  if (slug === 'pptx-to-html') {
    onProgress({ percent: 20, label: 'Unpacking presentation…' });
    const JSZip = (await import('jszip')).default;
    const zip = await JSZip.loadAsync(await file.arrayBuffer());
    const parser = new DOMParser();

    const slidePaths = Object.keys(zip.files)
      .filter((p) => /^ppt\/slides\/slide\d+\.xml$/i.test(p))
      .sort((a, b) => {
        const na = Number(a.match(/slide(\d+)\.xml/i)?.[1] || 0);
        const nb = Number(b.match(/slide(\d+)\.xml/i)?.[1] || 0);
        return na - nb;
      });

    if (slidePaths.length === 0) {
      throw new Error('This PPTX archive does not contain any slides.');
    }

    const slideHtmlList: string[] = [];
    for (let i = 0; i < slidePaths.length; i++) {
      const sPath = slidePaths[i];
      const slideNum = sPath.match(/slide(\d+)\.xml/i)?.[1] || String(i + 1);
      const xml = parser.parseFromString(await zip.file(sPath)!.async('text'), 'application/xml');

      // Load slide rels for images
      const relsPath = `ppt/slides/_rels/slide${slideNum}.xml.rels`;
      const relMap = new Map<string, string>();
      if (zip.file(relsPath)) {
        const relDoc = parser.parseFromString(await zip.file(relsPath)!.async('text'), 'application/xml');
        for (const rel of Array.from(relDoc.getElementsByTagNameNS('*', 'Relationship'))) {
          const id = rel.getAttribute('Id') || '';
          const target = rel.getAttribute('Target') || '';
          if (id && target) {
            relMap.set(id, resolveZipRelative(`ppt/slides/slide${slideNum}.xml`, target));
          }
        }
      }

      // Extract paragraphs
      const paragraphs: string[] = [];
      for (const p of Array.from(xml.getElementsByTagNameNS('*', 'p'))) {
        const texts = Array.from(p.getElementsByTagNameNS('*', 't')).map((t) => t.textContent || '');
        const line = texts.join('').trim();
        if (line) paragraphs.push(line);
      }

      // Extract embedded images
      const images: string[] = [];
      for (const blip of Array.from(xml.getElementsByTagNameNS('*', 'blip'))) {
        const rId = blip.getAttribute('r:embed') || blip.getAttributeNS('http://schemas.openxmlformats.org/officeDocument/2006/relationships', 'embed');
        if (!rId) continue;
        const targetPath = relMap.get(rId);
        if (!targetPath) continue;
        const imgEntry = zip.file(targetPath);
        if (imgEntry) {
          const bytes = await imgEntry.async('uint8array');
          images.push(`<img src="${bytesToDataUri(bytes, getMimeForPath(targetPath))}" alt="Slide ${slideNum} image" />`);
        }
      }

      // Optional speaker notes
      let notesHtml = '';
      if (settings.includeNotes !== false) {
        const notesPath = `ppt/notesSlides/notesSlide${slideNum}.xml`;
        if (zip.file(notesPath)) {
          const notesDoc = parser.parseFromString(await zip.file(notesPath)!.async('text'), 'application/xml');
          const noteText = Array.from(notesDoc.getElementsByTagNameNS('*', 't'))
            .map((t) => t.textContent || '')
            .join(' ')
            .trim();
          if (noteText) {
            notesHtml = `<aside class="slide-notes"><strong>Notes:</strong> ${escapeHtml(noteText)}</aside>`;
          }
        }
      }

      const [first, ...rest] = paragraphs;
      slideHtmlList.push(
        `<section class="slide">
          <div class="slide-number">Slide ${slideNum}</div>
          ${first ? `<h2>${escapeHtml(first)}</h2>` : ''}
          ${rest.length ? `<ul>${rest.map((r) => `<li>${escapeHtml(r)}</li>`).join('')}</ul>` : ''}
          ${images.length ? `<div class="slide-media">${images.join('\n')}</div>` : ''}
          ${notesHtml}
        </section>`,
      );

      onProgress({
        percent: 25 + Math.round(((i + 1) / slidePaths.length) * 70),
        label: `Processing slide ${i + 1} of ${slidePaths.length}…`,
      });
    }

    const extraCss = includeStyles
      ? `body { max-width: 960px; background: #f4f6f8; } .slide { background: #fff; border: 1px solid #dde2e7; border-radius: 6px; padding: 32px; margin-bottom: 24px; } .slide-number { font-size: 0.78rem; color: #5c6672; margin-bottom: 8px; } .slide h2 { margin-top: 0; border: 0; } .slide-media { margin-top: 16px; display: grid; gap: 12px; } .slide-notes { margin-top: 20px; padding-top: 12px; border-top: 1px solid #e5e8ec; font-size: 0.88rem; color: #4b5563; }`
      : '';
    const html = wrapHtmlDocument(`<h1>${escapeHtml(title)}</h1>\n${slideHtmlList.join('\n')}`, title, {
      includeStyles,
      extraCss,
    });
    onProgress({ percent: 100, label: 'HTML ready' });
    return {
      blob: new Blob([html], { type: 'text/html;charset=utf-8' }),
      filename: safeOutputFilename(file.name, 'html'),
      mimeType: 'text/html',
      htmlPreview: html,
      meta: { Slides: slidePaths.length },
    };
  }

  // =========================================================================
  // PDF to HTML (pdfjs-dist)
  // =========================================================================
  if (slug === 'pdf-to-html') {
    onProgress({ percent: 10, label: 'Loading PDF engine…' });
    const pdfjs = await import('pdfjs-dist');
    const workerUrl = (await import('pdfjs-dist/build/pdf.worker.min.mjs?url')).default;
    pdfjs.GlobalWorkerOptions.workerSrc = workerUrl;

    const bytes = new Uint8Array(await file.arrayBuffer());
    const pdf = await pdfjs.getDocument({ data: bytes }).promise;
    const mode = String(settings.mode || 'text');
    const scale = Math.max(0.75, Math.min(2.5, Number(settings.scale) || 1.5));

    const pagesHtml: string[] = [];
    for (let p = 1; p <= pdf.numPages; p++) {
      if (control.signal.aborted) throw new DOMException('Cancelled', 'AbortError');
      const page = await pdf.getPage(p);

      if (mode === 'visual') {
        const viewport = page.getViewport({ scale });
        const canvas = document.createElement('canvas');
        canvas.width = Math.floor(viewport.width);
        canvas.height = Math.floor(viewport.height);
        const ctx = canvas.getContext('2d')!;
        await page.render({ canvasContext: ctx, viewport, canvas }).promise;
        const dataUrl = canvas.toDataURL('image/png');
        const textContent = await page.getTextContent();
        const plainText = textContent.items
          .map((it) => ('str' in it ? it.str : ''))
          .join(' ')
          .trim();

        pagesHtml.push(
          `<section class="pdf-page">
            <img src="${dataUrl}" alt="Page ${p}" />
            ${plainText ? `<details><summary>Page ${p} extracted text</summary><p>${escapeHtml(plainText)}</p></details>` : ''}
          </section>`,
        );
      } else {
        const textContent = await page.getTextContent();
        const lines: string[] = [];
        let currentLine = '';
        let lastY: number | null = null;
        for (const item of textContent.items) {
          if (!('str' in item)) continue;
          const y = item.transform ? Math.round(item.transform[5]) : null;
          if (lastY !== null && y !== null && Math.abs(y - lastY) > 6) {
            if (currentLine.trim()) lines.push(currentLine.trim());
            currentLine = item.str;
          } else {
            currentLine += (currentLine && !currentLine.endsWith(' ') ? ' ' : '') + item.str;
          }
          if (y !== null) lastY = y;
        }
        if (currentLine.trim()) lines.push(currentLine.trim());

        const body = lines.map((l) => `<p>${escapeHtml(l)}</p>`).join('\n');
        pagesHtml.push(`<section class="pdf-page"><div class="page-label">Page ${p}</div>${body}</section>`);
      }

      onProgress({
        percent: 15 + Math.round((p / pdf.numPages) * 80),
        label: `Converting page ${p} of ${pdf.numPages}…`,
      });
    }

    const extraCss = includeStyles
      ? `body { max-width: 900px; background: #f4f6f8; } .pdf-page { background: #fff; border: 1px solid #dde2e7; padding: 28px; margin-bottom: 24px; } .page-label { font-size: 0.78rem; color: #5c6672; margin-bottom: 12px; } .pdf-page img { width: 100%; height: auto; display: block; }`
      : '';
    const html = wrapHtmlDocument(`<h1>${escapeHtml(title)}</h1>\n${pagesHtml.join('\n')}`, title, {
      includeStyles,
      extraCss,
    });
    onProgress({ percent: 100, label: 'HTML ready' });
    return {
      blob: new Blob([html], { type: 'text/html;charset=utf-8' }),
      filename: safeOutputFilename(file.name, 'html'),
      mimeType: 'text/html',
      htmlPreview: html,
      meta: { Pages: pdf.numPages, Mode: mode === 'visual' ? 'Visual pages' : 'Semantic text' },
    };
  }

  throw new Error(`Unsupported document converter: ${slug}`);
}
