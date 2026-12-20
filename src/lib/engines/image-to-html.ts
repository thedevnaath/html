import type { ConversionControl, ConversionResult, ProgressUpdate } from '../types';
import { bytesToDataUri, escapeHtml, safeOutputFilename, getMimeForPath } from '../utils/file';

export async function convertImageToHtml(
  slug: string,
  file: File,
  settings: Record<string, string | number | boolean>,
  onProgress: (u: ProgressUpdate) => void,
  _control: ConversionControl,
): Promise<ConversionResult> {
  const title = file.name.replace(/\.[^.]+$/, '') || 'Image';
  const caption = String(settings.caption || '').trim();
  const altText = String(settings.altText || title);
  const bg = String(settings.backgroundColor || '#ffffff');
  const responsive = settings.responsive !== false;

  if (slug === 'svg-to-html') {
    onProgress({ percent: 35, label: 'Reading SVG markup…' });
    const svgText = await file.text();
    const embedMode = String(settings.embedMode || 'inline');
    let bodyGraphic: string;

    if (embedMode === 'data-uri') {
      const encoded = `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svgText)}`;
      bodyGraphic = `<img src="${encoded}" alt="${escapeHtml(altText)}" style="max-width:100%;height:auto;display:block;" />`;
    } else {
      bodyGraphic = svgText;
    }

    const html = `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1" />
  <title>${escapeHtml(title)}</title>
  <style>
    * { box-sizing: border-box; }
    body {
      margin: 0;
      min-height: 100vh;
      display: grid;
      place-items: center;
      padding: 24px;
      background: ${escapeHtml(bg)};
      font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif;
      color: #181c20;
    }
    figure { margin: 0; max-width: 100%; text-align: center; }
    svg { max-width: 100%; height: auto; }
    figcaption { margin-top: 12px; font-size: 0.9rem; color: #5c6672; }
  </style>
</head>
<body>
  <figure>
    ${bodyGraphic}${caption ? `\n    <figcaption>${escapeHtml(caption)}</figcaption>` : ''}
  </figure>
</body>
</html>`;

    onProgress({ percent: 100, label: 'HTML ready' });
    return {
      blob: new Blob([html], { type: 'text/html;charset=utf-8' }),
      filename: safeOutputFilename(file.name, 'html'),
      mimeType: 'text/html',
      htmlPreview: html,
      meta: { Mode: embedMode === 'data-uri' ? 'Data URI' : 'Inline SVG' },
    };
  }

  // Raster images: JPG, JPEG, PNG, WebP, GIF
  onProgress({ percent: 35, label: 'Encoding image as data URI…' });
  const bytes = new Uint8Array(await file.arrayBuffer());
  const mime = file.type || getMimeForPath(file.name);
  const dataUri = bytesToDataUri(bytes, mime);

  const imgStyle = responsive
    ? 'max-width:100%;height:auto;display:block;margin:0 auto;'
    : 'display:block;margin:0 auto;';

  const html = `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1" />
  <title>${escapeHtml(title)}</title>
  <style>
    * { box-sizing: border-box; }
    body {
      margin: 0;
      min-height: 100vh;
      display: grid;
      place-items: center;
      padding: 24px;
      background: ${escapeHtml(bg)};
      font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif;
      color: #181c20;
    }
    figure { margin: 0; max-width: 100%; text-align: center; }
    figcaption { margin-top: 12px; font-size: 0.9rem; color: #5c6672; }
  </style>
</head>
<body>
  <figure>
    <img src="${dataUri}" alt="${escapeHtml(altText)}" style="${imgStyle}" />${
      caption ? `\n    <figcaption>${escapeHtml(caption)}</figcaption>` : ''
    }
  </figure>
</body>
</html>`;

  onProgress({ percent: 100, label: 'HTML ready' });
  return {
    blob: new Blob([html], { type: 'text/html;charset=utf-8' }),
    filename: safeOutputFilename(file.name, 'html'),
    mimeType: 'text/html',
    htmlPreview: html,
    meta: { Embedded: mime },
  };
}
