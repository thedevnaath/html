import type { ConversionControl, ConversionResult, ProgressUpdate, ProjectBundle } from '../types';
import { safeOutputFilename } from '../utils/file';
import { mountHiddenHtmlIframe } from '../utils/html-engine';

export async function renderHtmlToCanvas(
  html: string,
  options: {
    width: number;
    height: number;
    scale: number;
    fullPage: boolean;
    transparent: boolean;
    backgroundColor: string;
    allowScripts?: boolean;
  },
  onProgress?: (update: ProgressUpdate) => void,
): Promise<{ canvas: HTMLCanvasElement; width: number; height: number; warnings: string[] }> {
  const warnings: string[] = [];
  onProgress?.({ percent: 15, label: 'Loading HTML in isolated frame…' });

  const handle = await mountHiddenHtmlIframe(html, {
    width: options.width,
    height: options.height,
    allowScripts: options.allowScripts ?? true,
    transparent: options.transparent,
    backgroundColor: options.backgroundColor,
  });

  try {
    const captureHeight = options.fullPage ? Math.min(handle.height, 16000) : options.height;
    if (options.fullPage && handle.height > 16000) {
      warnings.push(`Document height (${handle.height}px) was capped at 16,000px to stay within browser canvas limits.`);
    }

    handle.iframe.style.height = `${captureHeight}px`;
    await new Promise<void>((r) => requestAnimationFrame(() => r()));

    onProgress?.({ percent: 45, label: 'Capturing rendered layout…' });

    const { toCanvas } = await import('html-to-image');
    const targetNode = handle.doc.documentElement;

    const canvas = await toCanvas(targetNode, {
      width: options.width,
      height: captureHeight,
      pixelRatio: options.scale,
      backgroundColor: options.transparent ? undefined : options.backgroundColor,
      cacheBust: false,
      skipAutoScale: true,
      style: {
        margin: '0',
        width: `${options.width}px`,
        height: `${captureHeight}px`,
        overflow: 'hidden',
      },
    });

    onProgress?.({ percent: 80, label: 'Encoding image output…' });
    return { canvas, width: options.width, height: captureHeight, warnings };
  } finally {
    handle.destroy();
  }
}

export function encodeCanvasToBmp(canvas: HTMLCanvasElement, backgroundHex = '#ffffff'): Blob {
  const width = canvas.width;
  const height = canvas.height;
  const ctx = canvas.getContext('2d');
  if (!ctx) throw new Error('Could not read canvas pixel buffer.');

  const imageData = ctx.getImageData(0, 0, width, height);
  const src = imageData.data;

  // Parse fallback background for alpha flattening
  const hex = backgroundHex.replace('#', '');
  const bgR = parseInt(hex.slice(0, 2) || 'ff', 16) || 255;
  const bgG = parseInt(hex.slice(2, 4) || 'ff', 16) || 255;
  const bgB = parseInt(hex.slice(4, 6) || 'ff', 16) || 255;

  const rowStride = Math.ceil((width * 3) / 4) * 4;
  const pixelArraySize = rowStride * height;
  const fileSize = 54 + pixelArraySize;
  const buffer = new ArrayBuffer(fileSize);
  const view = new DataView(buffer);
  const bytes = new Uint8Array(buffer);

  // BITMAPFILEHEADER (14 bytes)
  view.setUint8(0, 0x42); // 'B'
  view.setUint8(1, 0x4d); // 'M'
  view.setUint32(2, fileSize, true);
  view.setUint32(6, 0, true);
  view.setUint32(10, 54, true);

  // BITMAPINFOHEADER (40 bytes)
  view.setUint32(14, 40, true);
  view.setInt32(18, width, true);
  view.setInt32(22, height, true); // positive = bottom-up
  view.setUint16(26, 1, true); // planes
  view.setUint16(28, 24, true); // bits per pixel
  view.setUint32(30, 0, true); // BI_RGB uncompressed
  view.setUint32(34, pixelArraySize, true);
  view.setInt32(38, 2835, true); // 72 DPI
  view.setInt32(42, 2835, true);
  view.setUint32(46, 0, true);
  view.setUint32(50, 0, true);

  // Pixel data (bottom-up BGR)
  for (let y = 0; y < height; y++) {
    const srcRow = (height - 1 - y) * width * 4;
    const dstRow = 54 + y * rowStride;
    for (let x = 0; x < width; x++) {
      const si = srcRow + x * 4;
      const di = dstRow + x * 3;
      const a = src[si + 3] / 255;
      bytes[di] = Math.round(src[si + 2] * a + bgB * (1 - a)); // B
      bytes[di + 1] = Math.round(src[si + 1] * a + bgG * (1 - a)); // G
      bytes[di + 2] = Math.round(src[si] * a + bgR * (1 - a)); // R
    }
  }

  return new Blob([buffer], { type: 'image/bmp' });
}

function canvasToBlob(canvas: HTMLCanvasElement, mime: string, quality?: number): Promise<Blob> {
  return new Promise((resolve, reject) => {
    canvas.toBlob(
      (blob) => {
        if (!blob) reject(new Error(`Browser failed to encode ${mime}.`));
        else resolve(blob);
      },
      mime,
      quality,
    );
  });
}

function serializeHtmlToSvg(
  html: string,
  width: number,
  height: number,
  transparent: boolean,
  backgroundColor: string,
): string {
  const parser = new DOMParser();
  const doc = parser.parseFromString(html, 'text/html');

  // Collect stylesheets
  const styles = Array.from(doc.querySelectorAll('style'))
    .map((s) => s.textContent || '')
    .join('\n');

  const bodyHtml = new XMLSerializer().serializeToString(doc.body);
  const bgRect = transparent
    ? ''
    : `<rect width="100%" height="100%" fill="${backgroundColor}" />`;

  return `<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}">
  ${bgRect}
  <foreignObject x="0" y="0" width="${width}" height="${height}">
    <div xmlns="http://www.w3.org/1999/xhtml" style="margin:0;padding:0;width:${width}px;height:${height}px;overflow:hidden;">
      ${styles ? `<style><![CDATA[\n${styles}\n]]></style>` : ''}
      ${bodyHtml}
    </div>
  </foreignObject>
</svg>`;
}

export async function convertHtmlToImage(
  slug: string,
  file: File,
  bundle: ProjectBundle,
  settings: Record<string, string | number | boolean>,
  onProgress: (u: ProgressUpdate) => void,
  _control: ConversionControl,
): Promise<ConversionResult> {
  const width = Math.max(100, Math.min(3840, Number(settings.width) || 1280));
  const height = Math.max(100, Math.min(4320, Number(settings.height) || 720));
  const scale = Math.max(1, Math.min(3, Number(settings.scale) || 2));
  const fullPage = Boolean(settings.fullPage);
  const transparent = Boolean(settings.transparent);
  const backgroundColor = String(settings.backgroundColor || '#ffffff');
  const quality = Math.max(0.1, Math.min(1, Number(settings.quality || 90) / 100));

  if (slug === 'html-to-svg') {
    onProgress({ percent: 25, label: 'Measuring HTML layout…' });
    const handle = await mountHiddenHtmlIframe(bundle.inlinedHtml, {
      width,
      height,
      allowScripts: true,
      transparent,
      backgroundColor,
    });
    const finalHeight = fullPage ? handle.height : height;
    const serializedHtml = '<!DOCTYPE html>' + handle.doc.documentElement.outerHTML;
    handle.destroy();

    onProgress({ percent: 70, label: 'Generating standalone SVG…' });
    const svgText = serializeHtmlToSvg(serializedHtml, width, finalHeight, transparent, backgroundColor);
    const blob = new Blob([svgText], { type: 'image/svg+xml;charset=utf-8' });
    onProgress({ percent: 100, label: 'SVG ready' });

    return {
      blob,
      filename: safeOutputFilename(file.name, 'svg'),
      mimeType: 'image/svg+xml',
      warnings: bundle.warnings,
      meta: { Dimensions: `${width} × ${finalHeight} px` },
    };
  }

  const isLossy = slug === 'html-to-jpg' || slug === 'html-to-jpeg';
  const { canvas, width: w, height: h, warnings } = await renderHtmlToCanvas(
    bundle.inlinedHtml,
    {
      width,
      height,
      scale,
      fullPage,
      transparent: isLossy ? false : transparent,
      backgroundColor,
    },
    onProgress,
  );

  let blob: Blob;
  let ext = 'png';
  let mime = 'image/png';

  if (slug === 'html-to-jpg' || slug === 'html-to-jpeg') {
    ext = slug === 'html-to-jpeg' ? 'jpeg' : 'jpg';
    mime = 'image/jpeg';
    blob = await canvasToBlob(canvas, mime, quality);
  } else if (slug === 'html-to-webp') {
    ext = 'webp';
    mime = 'image/webp';
    blob = await canvasToBlob(canvas, mime, quality);
  } else if (slug === 'html-to-bmp') {
    ext = 'bmp';
    mime = 'image/bmp';
    blob = encodeCanvasToBmp(canvas, backgroundColor);
  } else if (slug === 'html-to-avif') {
    ext = 'avif';
    mime = 'image/avif';
    blob = await canvasToBlob(canvas, mime, quality);
    if (blob.type !== 'image/avif') {
      throw new Error(
        'Your current browser does not include a native AVIF canvas encoder (it fell back to ' +
          blob.type +
          '). To avoid creating a mislabeled file, export as WebP or PNG instead.',
      );
    }
  } else {
    blob = await canvasToBlob(canvas, 'image/png');
  }

  onProgress({ percent: 100, label: `${ext.toUpperCase()} ready` });

  return {
    blob,
    filename: safeOutputFilename(file.name, ext),
    mimeType: mime,
    warnings: [...bundle.warnings, ...warnings],
    meta: {
      Dimensions: `${canvas.width} × ${canvas.height} px`,
      Layout: `${w} × ${h} px @ ${scale}×`,
    },
  };
}
