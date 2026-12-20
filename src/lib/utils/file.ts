const MIME_MAP: Record<string, string> = {
  html: 'text/html',
  htm: 'text/html',
  xhtml: 'application/xhtml+xml',
  css: 'text/css',
  js: 'text/javascript',
  mjs: 'text/javascript',
  json: 'application/json',
  xml: 'application/xml',
  svg: 'image/svg+xml',
  png: 'image/png',
  jpg: 'image/jpeg',
  jpeg: 'image/jpeg',
  webp: 'image/webp',
  gif: 'image/gif',
  avif: 'image/avif',
  bmp: 'image/bmp',
  ico: 'image/x-icon',
  woff: 'font/woff',
  woff2: 'font/woff2',
  ttf: 'font/ttf',
  otf: 'font/otf',
  eot: 'application/vnd.ms-fontobject',
  mp3: 'audio/mpeg',
  wav: 'audio/wav',
  ogg: 'audio/ogg',
  mp4: 'video/mp4',
  webm: 'video/webm',
  pdf: 'application/pdf',
  txt: 'text/plain',
  md: 'text/markdown',
  csv: 'text/csv',
  zip: 'application/zip',
};

export function getExtension(filename: string): string {
  const idx = filename.lastIndexOf('.');
  if (idx === -1) return '';
  return filename.slice(idx + 1).toLowerCase();
}

export function getBaseName(filename: string): string {
  const clean = filename.replace(/[\\/]+$/, '');
  const slash = Math.max(clean.lastIndexOf('/'), clean.lastIndexOf('\\'));
  const name = slash >= 0 ? clean.slice(slash + 1) : clean;
  const dot = name.lastIndexOf('.');
  return dot > 0 ? name.slice(0, dot) : name;
}

export function safeOutputFilename(inputName: string, targetExt: string, suffix = ''): string {
  const base = getBaseName(inputName)
    .replace(/[^a-zA-Z0-9._-]+/g, '-')
    .replace(/^-+|-+$/g, '') || 'converted';
  const ext = targetExt.replace(/^\./, '').toLowerCase();
  return `${base}${suffix}.${ext}`;
}

export function getMimeForPath(path: string): string {
  const ext = getExtension(path);
  return MIME_MAP[ext] || 'application/octet-stream';
}

export function formatBytes(bytes: number): string {
  if (!Number.isFinite(bytes) || bytes <= 0) return '0 B';
  const units = ['B', 'KB', 'MB', 'GB'];
  const exp = Math.min(Math.floor(Math.log(bytes) / Math.log(1024)), units.length - 1);
  const value = bytes / Math.pow(1024, exp);
  return `${value >= 10 || exp === 0 ? value.toFixed(0) : value.toFixed(1)} ${units[exp]}`;
}

export function bytesToBase64(bytes: Uint8Array): string {
  const chunkSize = 0x8000;
  let binary = '';
  for (let i = 0; i < bytes.length; i += chunkSize) {
    const slice = bytes.subarray(i, i + chunkSize);
    binary += String.fromCharCode(...slice);
  }
  return btoa(binary);
}

export function stringToBase64(text: string): string {
  const encoder = new TextEncoder();
  return bytesToBase64(encoder.encode(text));
}

export function bytesToDataUri(bytes: Uint8Array, mimeType: string): string {
  return `data:${mimeType};base64,${bytesToBase64(bytes)}`;
}

export function wrapBase64(b64: string, width = 76): string {
  const parts: string[] = [];
  for (let i = 0; i < b64.length; i += width) {
    parts.push(b64.slice(i, i + width));
  }
  return parts.join('\n');
}

export function escapeHtml(str: string): string {
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

export function downloadBlob(blob: Blob, filename: string): void {
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 4000);
}

export function wrapHtmlDocument(
  bodyHtml: string,
  title: string,
  options: { includeStyles?: boolean; extraCss?: string } = {},
): string {
  const css = options.includeStyles
    ? `
    :root { color-scheme: light; }
    * { box-sizing: border-box; }
    body {
      margin: 0 auto;
      padding: 40px 24px 72px;
      max-width: 820px;
      font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;
      font-size: 16px;
      line-height: 1.6;
      color: #181c20;
      background: #ffffff;
    }
    h1, h2, h3, h4 { line-height: 1.25; margin: 1.5em 0 0.5em; font-weight: 600; color: #111418; }
    h1 { font-size: 1.85rem; margin-top: 0; }
    h2 { font-size: 1.4rem; border-bottom: 1px solid #e5e8ec; padding-bottom: 0.25em; }
    h3 { font-size: 1.15rem; }
    p, ul, ol, blockquote, table, pre { margin: 0 0 1em; }
    ul, ol { padding-left: 1.5em; }
    li { margin-bottom: 0.25em; }
    a { color: #1a4b8c; }
    img { max-width: 100%; height: auto; }
    blockquote { border-left: 3px solid #d0d7de; padding: 0.25em 1em; color: #4b5563; margin-left: 0; }
    code { font-family: ui-monospace, SFMono-Regular, Menlo, Consolas, monospace; font-size: 0.88em; background: #f3f5f7; padding: 0.15em 0.35em; border-radius: 3px; }
    pre { background: #f3f5f7; border: 1px solid #e1e5ea; border-radius: 4px; padding: 14px 16px; overflow-x: auto; line-height: 1.45; }
    pre code { background: none; padding: 0; }
    table { width: 100%; border-collapse: collapse; font-size: 0.92rem; }
    th, td { border: 1px solid #d8dee4; padding: 8px 10px; text-align: left; vertical-align: top; }
    th { background: #f5f7f9; font-weight: 600; }
    tr:nth-child(even) td { background: #fafbfc; }
    ${options.extraCss || ''}
  `
    : options.extraCss || '';

  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1" />
  <title>${escapeHtml(title)}</title>${css ? `\n  <style>${css}</style>` : ''}
</head>
<body>
${bodyHtml}
</body>
</html>`;
}

export function createConversionControl() {
  const controller = new AbortController();
  let paused = false;
  let resumeResolvers: Array<() => void> = [];

  return {
    signal: controller.signal,
    cancel: () => {
      paused = false;
      resumeResolvers.forEach((r) => r());
      resumeResolvers = [];
      controller.abort();
    },
    pause: () => {
      paused = true;
    },
    resume: () => {
      paused = false;
      resumeResolvers.forEach((r) => r());
      resumeResolvers = [];
    },
    isPaused: () => paused,
    waitIfPaused: async () => {
      if (!paused) return;
      await new Promise<void>((resolve) => {
        resumeResolvers.push(resolve);
      });
    },
  };
}
