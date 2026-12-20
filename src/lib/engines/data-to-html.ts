import type { ConversionControl, ConversionResult, ProgressUpdate } from '../types';
import { escapeHtml, safeOutputFilename, wrapHtmlDocument } from '../utils/file';

const VIEWER_CSS = `
  details { margin-left: 16px; border-left: 1px solid #e2e7ec; padding-left: 12px; }
  summary { cursor: pointer; font-family: ui-monospace, SFMono-Regular, Menlo, Consolas, monospace; font-size: 0.9rem; padding: 2px 0; color: #181c20; }
  summary:hover { color: #1a4b8c; }
  .kv { font-family: ui-monospace, SFMono-Regular, Menlo, Consolas, monospace; font-size: 0.9rem; margin: 2px 0 2px 16px; line-height: 1.5; }
  .k { color: #1a4b8c; font-weight: 500; }
  .s { color: #067647; }
  .n { color: #b54708; }
  .b { color: #7a3e9d; }
  .null { color: #6c7682; font-style: italic; }
  .tag { color: #1a4b8c; font-weight: 600; }
  .attr { color: #6c7682; font-size: 0.85em; }
  .comment { color: #6c7682; font-style: italic; font-family: ui-monospace, monospace; font-size: 0.86rem; margin-left: 16px; }
`;

function renderValueHtml(value: unknown, key?: string, depth = 0): string {
  const keyPrefix = key !== undefined ? `<span class="k">${escapeHtml(key)}</span>: ` : '';
  if (value === null || value === undefined) {
    return `<div class="kv">${keyPrefix}<span class="null">${value === null ? 'null' : 'undefined'}</span></div>`;
  }
  if (typeof value === 'string') {
    return `<div class="kv">${keyPrefix}<span class="s">"${escapeHtml(value)}"</span></div>`;
  }
  if (typeof value === 'number') {
    return `<div class="kv">${keyPrefix}<span class="n">${String(value)}</span></div>`;
  }
  if (typeof value === 'boolean') {
    return `<div class="kv">${keyPrefix}<span class="b">${String(value)}</span></div>`;
  }
  if (Array.isArray(value)) {
    if (value.length === 0) return `<div class="kv">${keyPrefix}[]</div>`;
    const open = depth < 2 ? ' open' : '';
    const inner = value.map((item, i) => renderValueHtml(item, String(i), depth + 1)).join('\n');
    return `<details${open}><summary>${keyPrefix}Array (${value.length})</summary>\n${inner}\n</details>`;
  }
  if (typeof value === 'object') {
    const entries = Object.entries(value as Record<string, unknown>);
    if (entries.length === 0) return `<div class="kv">${keyPrefix}{}</div>`;
    const open = depth < 2 ? ' open' : '';
    const inner = entries.map(([k, v]) => renderValueHtml(v, k, depth + 1)).join('\n');
    return `<details${open}><summary>${keyPrefix}Object (${entries.length})</summary>\n${inner}\n</details>`;
  }
  return `<div class="kv">${keyPrefix}${escapeHtml(String(value))}</div>`;
}

function renderArrayTableHtml(data: unknown): string | null {
  let rows: unknown[] | null = null;
  if (Array.isArray(data) && data.length > 0 && data.every((r) => r && typeof r === 'object' && !Array.isArray(r))) {
    rows = data;
  } else if (data && typeof data === 'object' && !Array.isArray(data)) {
    rows = [data];
  }
  if (!rows) return null;

  const colSet = new Set<string>();
  for (const row of rows) {
    for (const k of Object.keys(row as Record<string, unknown>)) colSet.add(k);
  }
  const cols = Array.from(colSet);
  const thead = `<tr>${cols.map((c) => `<th>${escapeHtml(c)}</th>`).join('')}</tr>`;
  const tbody = rows
    .map((row) => {
      const obj = row as Record<string, unknown>;
      return `<tr>${cols
        .map((c) => {
          const val = obj[c];
          if (val === null || val === undefined) return '<td></td>';
          if (typeof val === 'object') return `<td><code>${escapeHtml(JSON.stringify(val))}</code></td>`;
          return `<td>${escapeHtml(String(val))}</td>`;
        })
        .join('')}</tr>`;
    })
    .join('\n');
  return `<table><thead>${thead}</thead><tbody>${tbody}</tbody></table>`;
}

function renderXmlNode(node: Node, depth = 0): string {
  if (node.nodeType === Node.TEXT_NODE) {
    const t = (node.textContent || '').trim();
    if (!t) return '';
    return `<div class="kv"><span class="s">${escapeHtml(t)}</span></div>`;
  }
  if (node.nodeType === Node.CDATA_SECTION_NODE) {
    return `<div class="kv"><code>${escapeHtml(node.textContent || '')}</code></div>`;
  }
  if (node.nodeType === Node.COMMENT_NODE) {
    return `<div class="comment">&lt;!-- ${escapeHtml(node.textContent || '')} --&gt;</div>`;
  }
  if (node.nodeType !== Node.ELEMENT_NODE) return '';

  const el = node as Element;
  const attrs = Array.from(el.attributes)
    .map((a) => ` <span class="attr">${escapeHtml(a.name)}="${escapeHtml(a.value)}"</span>`)
    .join('');

  const children = Array.from(el.childNodes)
    .map((c) => renderXmlNode(c, depth + 1))
    .filter(Boolean);

  if (children.length === 0) {
    return `<div class="kv"><span class="tag">&lt;${escapeHtml(el.tagName)}${attrs} /&gt;</span></div>`;
  }

  const open = depth < 2 ? ' open' : '';
  return `<details${open}><summary><span class="tag">&lt;${escapeHtml(el.tagName)}${attrs}&gt;</span></summary>\n${children.join('\n')}\n</details>`;
}

export async function convertDataToHtml(
  slug: string,
  file: File,
  settings: Record<string, string | number | boolean>,
  onProgress: (u: ProgressUpdate) => void,
  _control: ConversionControl,
): Promise<ConversionResult> {
  const title = file.name.replace(/\.[^.]+$/, '') || 'Data';
  const viewMode = String(settings.viewMode || 'tree');
  const includeStyles = settings.includeStyles !== false;
  const text = await file.text();

  if (slug === 'json-to-html') {
    onProgress({ percent: 35, label: 'Parsing JSON…' });
    let parsed: unknown;
    try {
      parsed = JSON.parse(text);
    } catch (err) {
      throw new Error(`Invalid JSON file: ${err instanceof Error ? err.message : String(err)}`);
    }

    let body: string;
    if (viewMode === 'source') {
      body = `<h1>${escapeHtml(title)}</h1>\n<pre><code>${escapeHtml(JSON.stringify(parsed, null, 2))}</code></pre>`;
    } else if (viewMode === 'table') {
      const table = renderArrayTableHtml(parsed);
      body = table
        ? `<h1>${escapeHtml(title)}</h1>\n${table}`
        : `<h1>${escapeHtml(title)}</h1>\n<p>Data is not a flat object array — showing tree view.</p>\n${renderValueHtml(parsed)}`;
    } else {
      body = `<h1>${escapeHtml(title)}</h1>\n${renderValueHtml(parsed)}`;
    }

    const html = wrapHtmlDocument(body, title, { includeStyles, extraCss: includeStyles ? VIEWER_CSS : '' });
    onProgress({ percent: 100, label: 'HTML ready' });
    return {
      blob: new Blob([html], { type: 'text/html;charset=utf-8' }),
      filename: safeOutputFilename(file.name, 'html'),
      mimeType: 'text/html',
      htmlPreview: html,
      meta: { View: viewMode },
    };
  }

  if (slug === 'xml-to-html') {
    onProgress({ percent: 35, label: 'Parsing XML…' });
    const parser = new DOMParser();
    const xmlDoc = parser.parseFromString(text, 'application/xml');
    const parseError = xmlDoc.querySelector('parsererror');
    if (parseError) {
      throw new Error(`Invalid XML file: ${parseError.textContent?.slice(0, 200) || 'Syntax error'}`);
    }

    const body =
      viewMode === 'source'
        ? `<h1>${escapeHtml(title)}</h1>\n<pre><code>${escapeHtml(text)}</code></pre>`
        : `<h1>${escapeHtml(title)}</h1>\n${renderXmlNode(xmlDoc.documentElement)}`;

    const html = wrapHtmlDocument(body, title, { includeStyles, extraCss: includeStyles ? VIEWER_CSS : '' });
    onProgress({ percent: 100, label: 'HTML ready' });
    return {
      blob: new Blob([html], { type: 'text/html;charset=utf-8' }),
      filename: safeOutputFilename(file.name, 'html'),
      mimeType: 'text/html',
      htmlPreview: html,
      meta: { Root: xmlDoc.documentElement.tagName, View: viewMode },
    };
  }

  if (slug === 'yaml-to-html') {
    onProgress({ percent: 35, label: 'Parsing YAML…' });
    const yaml = await import('js-yaml');
    let parsed: unknown;
    try {
      const docs = yaml.loadAll(text);
      parsed = docs.length === 1 ? docs[0] : docs;
    } catch (err) {
      throw new Error(`Invalid YAML file: ${err instanceof Error ? err.message : String(err)}`);
    }

    let body: string;
    if (viewMode === 'source') {
      body = `<h1>${escapeHtml(title)}</h1>\n<pre><code>${escapeHtml(text)}</code></pre>`;
    } else if (viewMode === 'table') {
      const table = renderArrayTableHtml(parsed);
      body = table
        ? `<h1>${escapeHtml(title)}</h1>\n${table}`
        : `<h1>${escapeHtml(title)}</h1>\n${renderValueHtml(parsed)}`;
    } else {
      body = `<h1>${escapeHtml(title)}</h1>\n${renderValueHtml(parsed)}`;
    }

    const html = wrapHtmlDocument(body, title, { includeStyles, extraCss: includeStyles ? VIEWER_CSS : '' });
    onProgress({ percent: 100, label: 'HTML ready' });
    return {
      blob: new Blob([html], { type: 'text/html;charset=utf-8' }),
      filename: safeOutputFilename(file.name, 'html'),
      mimeType: 'text/html',
      htmlPreview: html,
      meta: { View: viewMode },
    };
  }

  throw new Error(`Unsupported data converter: ${slug}`);
}
