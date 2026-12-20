import type { ConversionControl, ConversionResult, ProgressUpdate, ProjectBundle } from '../types';
import { safeOutputFilename, stringToBase64, wrapBase64 } from '../utils/file';

export async function convertHtmlToOther(
  slug: string,
  file: File,
  bundle: ProjectBundle,
  settings: Record<string, string | number | boolean>,
  onProgress: (u: ProgressUpdate) => void,
  _control: ConversionControl,
): Promise<ConversionResult> {
  if (slug === 'html-to-zip') {
    onProgress({ percent: 20, label: 'Packaging archive…' });
    const JSZip = (await import('jszip')).default;
    const zip = new JSZip();
    const level = Math.max(1, Math.min(9, Number(settings.compression) || 6));
    const includeInlined = Boolean(settings.inlineAssets);

    if (bundle.kind === 'zip' && bundle.assets.size > 0) {
      for (const asset of bundle.assets.values()) {
        zip.file(asset.normalizedPath, asset.bytes);
      }
      if (includeInlined) {
        zip.file('standalone-inlined.html', bundle.inlinedHtml);
      }
    } else {
      zip.file(bundle.entryPath || 'index.html', bundle.entryHtml);
      if (includeInlined && bundle.inlinedHtml !== bundle.entryHtml) {
        zip.file('standalone-inlined.html', bundle.inlinedHtml);
      }
    }

    onProgress({ percent: 60, label: 'Compressing ZIP…' });
    const blob = await zip.generateAsync(
      {
        type: 'blob',
        compression: 'DEFLATE',
        compressionOptions: { level },
      },
      (meta) => {
        onProgress({ percent: Math.min(98, 60 + Math.round(meta.percent * 0.38)), label: 'Compressing ZIP…' });
      },
    );

    onProgress({ percent: 100, label: 'ZIP ready' });
    return {
      blob,
      filename: safeOutputFilename(file.name, 'zip'),
      mimeType: 'application/zip',
      warnings: bundle.warnings,
      meta: {
        Files: bundle.fileCount + (includeInlined && bundle.kind === 'zip' ? 1 : 0),
        'Entry file': bundle.entryPath,
      },
    };
  }

  if (slug === 'html-to-data-uri') {
    onProgress({ percent: 40, label: 'Encoding data URI…' });
    const encoding = String(settings.encoding || 'base64');
    const html = bundle.inlinedHtml;
    const uri =
      encoding === 'utf8'
        ? `data:text/html;charset=utf-8,${encodeURIComponent(html)}`
        : `data:text/html;charset=utf-8;base64,${stringToBase64(html)}`;

    const blob = new Blob([uri], { type: 'text/plain;charset=utf-8' });
    onProgress({ percent: 100, label: 'Data URI ready' });
    return {
      blob,
      filename: safeOutputFilename(file.name, 'txt', '-data-uri'),
      mimeType: 'text/plain',
      textPreview: uri.length > 12000 ? uri.slice(0, 12000) + `\n… (${uri.length.toLocaleString()} total characters)` : uri,
      warnings: bundle.warnings,
      meta: {
        Encoding: encoding === 'utf8' ? 'URL-encoded UTF-8' : 'Base64',
        Characters: uri.length.toLocaleString(),
      },
    };
  }

  if (slug === 'html-to-base64') {
    onProgress({ percent: 40, label: 'Encoding Base64…' });
    const raw = stringToBase64(bundle.inlinedHtml);
    const out = settings.wrapLines ? wrapBase64(raw, 76) : raw;
    const blob = new Blob([out], { type: 'text/plain;charset=utf-8' });
    onProgress({ percent: 100, label: 'Base64 ready' });
    return {
      blob,
      filename: safeOutputFilename(file.name, 'txt', '-base64'),
      mimeType: 'text/plain',
      textPreview: out.length > 12000 ? out.slice(0, 12000) + `\n… (${out.length.toLocaleString()} total characters)` : out,
      warnings: bundle.warnings,
      meta: {
        Characters: out.length.toLocaleString(),
        Wrapped: settings.wrapLines ? '76 chars/line' : 'No',
      },
    };
  }

  throw new Error(`Unsupported converter: ${slug}`);
}
