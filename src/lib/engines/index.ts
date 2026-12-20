import type { ConversionControl, ConversionResult, ProgressUpdate, ProjectBundle } from '../types';

export async function runConversion(
  slug: string,
  file: File,
  bundle: ProjectBundle | null,
  settings: Record<string, string | number | boolean>,
  onProgress: (u: ProgressUpdate) => void,
  control: ConversionControl,
): Promise<ConversionResult> {
  // HTML -> Documents
  if (['html-to-pdf', 'html-to-txt', 'html-to-markdown', 'html-to-docx', 'html-to-rtf'].includes(slug)) {
    if (!bundle) throw new Error('No HTML project loaded.');
    const { convertHtmlToDoc } = await import('./html-to-doc');
    return convertHtmlToDoc(slug, file, bundle, settings, onProgress, control);
  }

  // HTML -> Images
  if (
    [
      'html-to-png',
      'html-to-jpg',
      'html-to-jpeg',
      'html-to-webp',
      'html-to-svg',
      'html-to-bmp',
      'html-to-avif',
    ].includes(slug)
  ) {
    if (!bundle) throw new Error('No HTML project loaded.');
    const { convertHtmlToImage } = await import('./html-to-image');
    return convertHtmlToImage(slug, file, bundle, settings, onProgress, control);
  }

  // HTML -> Video & animation
  if (['html-to-mp4', 'html-to-webm', 'html-to-gif', 'html-to-apng'].includes(slug)) {
    if (!bundle) throw new Error('No HTML project loaded.');
    const { convertHtmlToVideo } = await import('./html-to-video');
    return convertHtmlToVideo(slug, file, bundle, settings, onProgress, control);
  }

  // HTML -> Other
  if (['html-to-zip', 'html-to-data-uri', 'html-to-base64'].includes(slug)) {
    if (!bundle) throw new Error('No HTML project loaded.');
    const { convertHtmlToOther } = await import('./html-to-other');
    return convertHtmlToOther(slug, file, bundle, settings, onProgress, control);
  }

  // Documents -> HTML
  if (
    [
      'pdf-to-html',
      'docx-to-html',
      'txt-to-html',
      'rtf-to-html',
      'odt-to-html',
      'epub-to-html',
      'markdown-to-html',
      'xlsx-to-html',
      'csv-to-html',
      'pptx-to-html',
    ].includes(slug)
  ) {
    const { convertDocToHtml } = await import('./doc-to-html');
    return convertDocToHtml(slug, file, settings, onProgress, control);
  }

  // Images -> HTML
  if (['svg-to-html', 'jpg-to-html', 'jpeg-to-html', 'png-to-html', 'webp-to-html', 'gif-to-html'].includes(slug)) {
    const { convertImageToHtml } = await import('./image-to-html');
    return convertImageToHtml(slug, file, settings, onProgress, control);
  }

  // Code & data -> HTML
  if (['json-to-html', 'xml-to-html', 'yaml-to-html'].includes(slug)) {
    const { convertDataToHtml } = await import('./data-to-html');
    return convertDataToHtml(slug, file, settings, onProgress, control);
  }

  throw new Error(`No conversion engine registered for "${slug}".`);
}
