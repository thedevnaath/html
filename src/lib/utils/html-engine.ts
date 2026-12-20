import type { ProjectAsset, ProjectBundle } from '../types';
import { bytesToDataUri, getExtension, getMimeForPath } from './file';

function normalizePath(path: string): string {
  const clean = path.replace(/\\/g, '/').split('#')[0].split('?')[0];
  const parts = clean.split('/');
  const out: string[] = [];
  for (const part of parts) {
    if (!part || part === '.') continue;
    if (part === '..') {
      out.pop();
    } else {
      out.push(part);
    }
  }
  return out.join('/');
}

function resolveRelative(basePath: string, ref: string): string | null {
  const trimmed = ref.trim();
  if (
    !trimmed ||
    trimmed.startsWith('data:') ||
    trimmed.startsWith('blob:') ||
    trimmed.startsWith('http://') ||
    trimmed.startsWith('https://') ||
    trimmed.startsWith('//') ||
    trimmed.startsWith('#') ||
    trimmed.startsWith('mailto:') ||
    trimmed.startsWith('tel:') ||
    trimmed.startsWith('javascript:')
  ) {
    return null;
  }
  if (trimmed.startsWith('/')) {
    return normalizePath(trimmed.slice(1));
  }
  const baseDir = basePath.includes('/') ? basePath.slice(0, basePath.lastIndexOf('/')) : '';
  return normalizePath(baseDir ? `${baseDir}/${trimmed}` : trimmed);
}

function lookupAsset(assets: Map<string, ProjectAsset>, path: string): ProjectAsset | undefined {
  const exact = assets.get(path);
  if (exact) return exact;
  const lower = path.toLowerCase();
  for (const [k, v] of assets.entries()) {
    if (k.toLowerCase() === lower) return v;
  }
  // Fallback: match by basename if unique
  const base = lower.split('/').pop();
  if (base) {
    for (const [k, v] of assets.entries()) {
      if (k.toLowerCase().endsWith('/' + base)) return v;
    }
  }
  return undefined;
}

function inlineCssUrls(
  cssText: string,
  cssPath: string,
  assets: Map<string, ProjectAsset>,
  warnings: string[],
  visited = new Set<string>(),
): string {
  // Handle @import statements pointing to local files
  let out = cssText.replace(
    /@import\s+(?:url\(\s*(['"]?)([^'")]+)\1\s*\)|(['"])([^'"]+)\3)\s*([^;]*);/gi,
    (match, _q1, u1, _q2, u2) => {
      const ref = (u1 || u2 || '').trim();
      const resolved = resolveRelative(cssPath, ref);
      if (!resolved) return match;
      if (visited.has(resolved)) return '';
      const asset = lookupAsset(assets, resolved);
      if (!asset) {
        warnings.push(`Missing CSS import: ${ref}`);
        return match;
      }
      visited.add(resolved);
      const importedText = new TextDecoder().decode(asset.bytes);
      return inlineCssUrls(importedText, asset.normalizedPath, assets, warnings, visited);
    },
  );

  // Handle url(...) references
  out = out.replace(/url\(\s*(['"]?)([^'")]+)\1\s*\)/gi, (match, _q, rawUrl) => {
    const ref = rawUrl.trim();
    const resolved = resolveRelative(cssPath, ref);
    if (!resolved) return match;
    const asset = lookupAsset(assets, resolved);
    if (!asset) {
      warnings.push(`Missing asset in CSS: ${ref}`);
      return match;
    }
    return `url("${bytesToDataUri(asset.bytes, asset.mimeType)}")`;
  });

  return out;
}

function inlineHtmlAssets(
  html: string,
  entryPath: string,
  assets: Map<string, ProjectAsset>,
  warnings: string[],
): string {
  if (assets.size === 0) return html;

  const parser = new DOMParser();
  const doc = parser.parseFromString(html, 'text/html');

  // Inline <link rel="stylesheet">
  for (const link of Array.from(doc.querySelectorAll('link[href]'))) {
    const rel = (link.getAttribute('rel') || '').toLowerCase();
    const href = link.getAttribute('href') || '';
    if (rel.includes('stylesheet')) {
      const resolved = resolveRelative(entryPath, href);
      if (!resolved) continue;
      const asset = lookupAsset(assets, resolved);
      if (asset) {
        const cssText = new TextDecoder().decode(asset.bytes);
        const styleEl = doc.createElement('style');
        styleEl.textContent = inlineCssUrls(cssText, asset.normalizedPath, assets, warnings);
        link.replaceWith(styleEl);
      } else {
        warnings.push(`Missing stylesheet: ${href}`);
      }
    } else if (rel.includes('icon')) {
      const resolved = resolveRelative(entryPath, href);
      if (!resolved) continue;
      const asset = lookupAsset(assets, resolved);
      if (asset) {
        link.setAttribute('href', bytesToDataUri(asset.bytes, asset.mimeType));
      }
    }
  }

  // Inline <style> url(...)
  for (const styleEl of Array.from(doc.querySelectorAll('style'))) {
    if (styleEl.textContent) {
      styleEl.textContent = inlineCssUrls(styleEl.textContent, entryPath, assets, warnings);
    }
  }

  // Inline inline style="" attributes
  for (const el of Array.from(doc.querySelectorAll('[style]'))) {
    const styleAttr = el.getAttribute('style');
    if (styleAttr && styleAttr.includes('url(')) {
      el.setAttribute('style', inlineCssUrls(styleAttr, entryPath, assets, warnings));
    }
  }

  // Inline local <script src="">
  for (const script of Array.from(doc.querySelectorAll('script[src]'))) {
    const src = script.getAttribute('src') || '';
    const resolved = resolveRelative(entryPath, src);
    if (!resolved) continue;
    const asset = lookupAsset(assets, resolved);
    if (asset) {
      const jsText = new TextDecoder().decode(asset.bytes);
      const inlineScript = doc.createElement('script');
      for (const attr of Array.from(script.attributes)) {
        if (attr.name !== 'src') {
          inlineScript.setAttribute(attr.name, attr.value);
        }
      }
      inlineScript.textContent = jsText;
      script.replaceWith(inlineScript);
    } else {
      warnings.push(`Missing script: ${src}`);
    }
  }

  // Inline <img src>, <source src>, <audio src>, <video src/poster>, <object data>
  for (const el of Array.from(doc.querySelectorAll('img[src], source[src], audio[src], video[src]'))) {
    const src = el.getAttribute('src') || '';
    const resolved = resolveRelative(entryPath, src);
    if (!resolved) continue;
    const asset = lookupAsset(assets, resolved);
    if (asset) {
      el.setAttribute('src', bytesToDataUri(asset.bytes, asset.mimeType));
    } else if (el.tagName === 'IMG') {
      warnings.push(`Missing image: ${src}`);
    }
  }

  for (const el of Array.from(doc.querySelectorAll('img[srcset], source[srcset]'))) {
    const srcset = el.getAttribute('srcset') || '';
    const parts = srcset.split(',').map((part) => {
      const tokens = part.trim().split(/\s+/);
      if (!tokens[0]) return part;
      const resolved = resolveRelative(entryPath, tokens[0]);
      if (!resolved) return part;
      const asset = lookupAsset(assets, resolved);
      if (!asset) return part;
      tokens[0] = bytesToDataUri(asset.bytes, asset.mimeType);
      return tokens.join(' ');
    });
    el.setAttribute('srcset', parts.join(', '));
  }

  for (const el of Array.from(doc.querySelectorAll('video[poster]'))) {
    const poster = el.getAttribute('poster') || '';
    const resolved = resolveRelative(entryPath, poster);
    if (!resolved) continue;
    const asset = lookupAsset(assets, resolved);
    if (asset) {
      el.setAttribute('poster', bytesToDataUri(asset.bytes, asset.mimeType));
    }
  }

  // SVG <image href / xlink:href>
  for (const el of Array.from(doc.querySelectorAll('image'))) {
    for (const attr of ['href', 'xlink:href']) {
      const val = el.getAttribute(attr);
      if (!val) continue;
      const resolved = resolveRelative(entryPath, val);
      if (!resolved) continue;
      const asset = lookupAsset(assets, resolved);
      if (asset) {
        el.setAttribute(attr, bytesToDataUri(asset.bytes, asset.mimeType));
      }
    }
  }

  const doctype = doc.doctype ? `<!DOCTYPE ${doc.doctype.name}>\n` : '<!DOCTYPE html>\n';
  return doctype + doc.documentElement.outerHTML;
}

export async function loadHtmlProjectBundle(file: File): Promise<ProjectBundle> {
  const ext = getExtension(file.name);
  const warnings: string[] = [];

  if (ext === 'zip') {
    const JSZip = (await import('jszip')).default;
    const buffer = await file.arrayBuffer();
    const zip = await JSZip.loadAsync(buffer);
    const assets = new Map<string, ProjectAsset>();
    const htmlCandidates: string[] = [];
    let totalBytes = 0;

    const entries = Object.values(zip.files).filter((entry) => !entry.dir && !entry.name.startsWith('__MACOSX/'));
    for (const entry of entries) {
      const normalized = normalizePath(entry.name);
      if (!normalized) continue;
      const bytes = await entry.async('uint8array');
      totalBytes += bytes.length;
      const mimeType = getMimeForPath(normalized);
      assets.set(normalized, {
        path: entry.name,
        normalizedPath: normalized,
        mimeType,
        bytes,
      });
      const e = getExtension(normalized);
      if (e === 'html' || e === 'htm' || e === 'xhtml') {
        htmlCandidates.push(normalized);
      }
    }

    if (htmlCandidates.length === 0) {
      throw new Error('This ZIP archive does not contain an HTML file (.html or .htm).');
    }

    // Prefer root index.html, then shallowest index.html, then shallowest HTML file
    htmlCandidates.sort((a, b) => {
      const aDepth = a.split('/').length;
      const bDepth = b.split('/').length;
      const aIsIndex = /(^|\/)index\.html?$/i.test(a) ? 0 : 1;
      const bIsIndex = /(^|\/)index\.html?$/i.test(b) ? 0 : 1;
      if (aIsIndex !== bIsIndex) return aIsIndex - bIsIndex;
      if (aDepth !== bDepth) return aDepth - bDepth;
      return a.localeCompare(b);
    });

    const entryPath = htmlCandidates[0];
    const entryAsset = assets.get(entryPath)!;
    const entryHtml = new TextDecoder().decode(entryAsset.bytes);
    const inlinedHtml = inlineHtmlAssets(entryHtml, entryPath, assets, warnings);

    return {
      kind: 'zip',
      entryPath,
      entryHtml,
      inlinedHtml,
      assets,
      fileCount: assets.size,
      totalBytes,
      warnings: Array.from(new Set(warnings)),
      blobUrls: [],
      revokeBlobUrls() {
        for (const u of this.blobUrls) URL.revokeObjectURL(u);
        this.blobUrls = [];
      },
    };
  }

  // Standalone HTML file
  const entryHtml = await file.text();
  return {
    kind: 'single-html',
    entryPath: file.name,
    entryHtml,
    inlinedHtml: entryHtml,
    assets: new Map(),
    fileCount: 1,
    totalBytes: file.size,
    warnings,
    blobUrls: [],
    revokeBlobUrls() {},
  };
}

export interface HiddenIframeHandle {
  iframe: HTMLIFrameElement;
  doc: Document;
  win: Window;
  width: number;
  height: number;
  destroy: () => void;
}

export async function mountHiddenHtmlIframe(
  html: string,
  options: { width: number; height: number; allowScripts?: boolean; backgroundColor?: string; transparent?: boolean },
): Promise<HiddenIframeHandle> {
  const iframe = document.createElement('iframe');
  iframe.style.position = 'fixed';
  iframe.style.left = '-10000px';
  iframe.style.top = '0';
  iframe.style.width = `${options.width}px`;
  iframe.style.height = `${options.height}px`;
  iframe.style.border = '0';
  iframe.style.opacity = '0';
  iframe.style.pointerEvents = 'none';
  iframe.setAttribute(
    'sandbox',
    options.allowScripts ? 'allow-same-origin allow-scripts' : 'allow-same-origin',
  );

  document.body.appendChild(iframe);

  await new Promise<void>((resolve, reject) => {
    const timer = setTimeout(() => resolve(), 8000);
    iframe.onload = () => {
      clearTimeout(timer);
      resolve();
    };
    iframe.onerror = (err) => {
      clearTimeout(timer);
      reject(err);
    };
    iframe.srcdoc = html;
  });

  const doc = iframe.contentDocument;
  const win = iframe.contentWindow;
  if (!doc || !win) {
    iframe.remove();
    throw new Error('Could not initialize the isolated HTML rendering frame.');
  }

  // Wait for fonts & images to settle
  try {
    if (doc.fonts && doc.fonts.ready) {
      await Promise.race([doc.fonts.ready, new Promise((r) => setTimeout(r, 2500))]);
    }
  } catch {
    // Ignore font ready failures
  }

  const imgs = Array.from(doc.querySelectorAll('img'));
  await Promise.all(
    imgs.map((img) => {
      if (img.complete) return Promise.resolve();
      return new Promise<void>((resolve) => {
        const t = setTimeout(resolve, 2500);
        img.addEventListener('load', () => { clearTimeout(t); resolve(); }, { once: true });
        img.addEventListener('error', () => { clearTimeout(t); resolve(); }, { once: true });
      });
    }),
  );

  // Apply explicit background only if needed
  if (options.transparent) {
    doc.documentElement.style.background = 'transparent';
    if (doc.body) doc.body.style.background = 'transparent';
  } else if (options.backgroundColor) {
    const computedBodyBg = doc.body ? win.getComputedStyle(doc.body).backgroundColor : 'rgba(0, 0, 0, 0)';
    const computedHtmlBg = win.getComputedStyle(doc.documentElement).backgroundColor;
    if (computedBodyBg === 'rgba(0, 0, 0, 0)' && computedHtmlBg === 'rgba(0, 0, 0, 0)') {
      doc.documentElement.style.backgroundColor = options.backgroundColor;
    }
  }

  // Give layout one animation frame
  await new Promise<void>((r) => requestAnimationFrame(() => requestAnimationFrame(() => r())));

  const fullHeight = Math.max(
    doc.documentElement.scrollHeight || 0,
    doc.body ? doc.body.scrollHeight : 0,
    options.height,
  );

  return {
    iframe,
    doc,
    win,
    width: options.width,
    height: fullHeight,
    destroy: () => {
      iframe.remove();
    },
  };
}
