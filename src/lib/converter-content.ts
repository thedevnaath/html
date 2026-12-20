export interface FaqItem {
  q: string;
  a: string;
}

export interface ConverterPageContent {
  metaTitle: string;
  metaDescription: string;
  overview: string;
  engineSummary: string;
  steps: string[];
  notes: string[];
  docHref: string;
  docLabel: string;
  faqs: FaqItem[];
}

export const CONVERTER_CONTENT: Record<string, ConverterPageContent> = {
  'html-to-pdf': {
    metaTitle: 'HTML to PDF Converter (Local, Free) — htmlbench',
    metaDescription:
      'Convert standalone HTML or ZIP web projects to multipage PDF documents locally in your browser. Supports A4, A3, Letter, margins, and visual or text modes.',
    overview:
      'Export HTML reports, invoices, documentation, or complete ZIP web projects as paginated PDF files without uploading sensitive content to a cloud renderer.',
    engineSummary: 'Powered by jsPDF with html-to-image visual pagination and selectable plain-text layout modes.',
    steps: [
      'Drop an `.html` file or `.zip` project folder (including CSS, images, and local fonts) into the dropzone.',
      'Check the isolated preview frame to confirm styles and assets resolved correctly.',
      'Pick Visual layout (preserves CSS and backgrounds) or Selectable text mode, then set page size, orientation, and margins.',
      'Click Convert to PDF and download the finished multipage document.',
    ],
    notes: [
      'Visual layout slices high-DPI rendered canvas pages across A4, A3, or Letter dimensions and automatically trims blank sub-3% tail slivers.',
      'Use Selectable text mode when you need lightweight, searchable text output without rasterized backgrounds.',
      'For best font fidelity in Visual mode, include `.woff2` or `.ttf` font files inside your ZIP archive rather than relying on external CDN fonts.',
    ],
    docHref: '/docs/html-rendering-engine/',
    docLabel: 'How ZIP asset resolution works',
    faqs: [
      {
        q: 'Can I convert a multi-file website (HTML, CSS, JS, images) to PDF?',
        a: 'Yes. Zip your project folder and upload the `.zip` archive. htmlbench locates `index.html`, resolves relative stylesheets, scripts, fonts, and images into data URIs locally, and renders the full page.',
      },
      {
        q: 'What is the difference between Visual layout and Selectable text mode?',
        a: 'Visual layout rasterizes the rendered CSS layout onto PDF pages so colors, grids, cards, and graphics look faithful. Selectable text mode extracts readable text and paginates it using standard PDF fonts so the file stays small and copyable.',
      },
      {
        q: 'Are my confidential HTML documents uploaded to a server?',
        a: 'No. Every byte is processed inside your browser tab using JavaScript and Canvas. There is no server-side PDF renderer.',
      },
      {
        q: 'Why does a web font sometimes fall back in Visual PDF output?',
        a: 'Cross-origin CDN fonts can be blocked from Canvas serialization by browser CORS rules. Bundling local font files in a ZIP resolves this reliably.',
      },
    ],
  },
  'html-to-txt': {
    metaTitle: 'HTML to TXT Converter — Extract Clean Text Locally',
    metaDescription:
      'Extract readable plain text from HTML files or ZIP projects directly in your browser. Keeps paragraph breaks, list markers, table columns, and optional link URLs.',
    overview:
      'Strip tags, scripts, and stylesheets from HTML markup while keeping the natural reading order of headings, paragraphs, lists, and tables.',
    engineSummary: 'Uses a recursive browser DOMParser extractor with zero external libraries or uploads.',
    steps: [
      'Upload an `.html`, `.htm`, or `.zip` file containing your markup.',
      'Toggle whether to append link URLs after anchor text and keep blank lines between paragraphs.',
      'Click Convert to TXT, review the live text preview, then copy or download the `.txt` file.',
    ],
    notes: [
      'Table rows are separated with tab characters so they paste cleanly into spreadsheets or editors.',
      '`<script>`, `<style>`, `<noscript>`, and `<template>` nodes are removed automatically.',
    ],
    docHref: '/docs/document-and-data-formats/',
    docLabel: 'Document engine reference',
    faqs: [
      {
        q: 'Does HTML to TXT keep link destinations?',
        a: 'When "Append link URLs" is enabled, external `http`, `https`, and `mailto` URLs are appended in parentheses after the link label.',
      },
      {
        q: 'How are ordered and unordered lists handled?',
        a: 'Unordered list items are prefixed with a bullet (`• `) and ordered items receive sequential numbering (`1. `, `2. `, etc.).',
      },
      {
        q: 'Does this keep preformatted code blocks intact?',
        a: 'Yes. Content inside `<pre>` preserves internal newlines without collapsing whitespace.',
      },
    ],
  },
  'html-to-markdown': {
    metaTitle: 'HTML to Markdown Converter (with GFM Tables) — htmlbench',
    metaDescription:
      'Convert HTML pages or ZIP archives into clean Markdown directly in your browser. Supports ATX/Setext headings, fenced code blocks, and GFM pipe tables.',
    overview:
      'Turn web articles, email templates, and exported documentation into portable Markdown ready for GitHub, Obsidian, Hugo, or Astro.',
    engineSummary: 'Powered by Turndown with a built-in GitHub Flavored Markdown pipe-table rule.',
    steps: [
      'Upload an HTML file or ZIP project.',
      'Choose heading style (`#` ATX or underlined Setext), bullet marker, and code block style.',
      'Click Convert to MD, inspect the generated Markdown preview, and copy or download the `.md` file.',
    ],
    notes: [
      'HTML `<table>` elements convert directly into GFM pipe tables (`| col | col |`) with escaped inner pipe characters.',
      'Scripts, stylesheets, and `<noscript>` elements are stripped before conversion.',
    ],
    docHref: '/docs/document-and-data-formats/',
    docLabel: 'Document engine reference',
    faqs: [
      {
        q: 'Are HTML tables converted into real Markdown tables?',
        a: 'Yes. A dedicated Turndown rule converts `<tr>`, `<th>`, and `<td>` rows into aligned GFM pipe tables with header separator lines.',
      },
      {
        q: 'Can I paste or copy the Markdown without downloading a file?',
        a: 'Yes. After conversion, use the Copy text to clipboard button below the Download button.',
      },
      {
        q: 'Does converting complex HTML lose CSS styling?',
        a: 'Markdown represents semantic structure (headings, emphasis, links, lists, tables, code), not visual CSS layout.',
      },
    ],
  },
  'html-to-docx': {
    metaTitle: 'HTML to DOCX Converter — Create Word Files Locally',
    metaDescription:
      'Generate real Microsoft Word (.docx) files from HTML markup locally in your browser. Preserves headings, bold, italic, links, nested lists, and tables.',
    overview:
      'Turn clean HTML articles, reports, and specs into editable `.docx` documents compatible with Microsoft Word, Google Docs, and LibreOffice Writer.',
    engineSummary: 'Builds genuine OOXML Word archives in memory using the `docx` library.',
    steps: [
      'Upload an HTML file or ZIP project.',
      'Select your preferred page size (A4 or Letter) and default body font.',
      'Click Convert to DOCX and download the generated `.docx` file.',
    ],
    notes: [
      'Inline formatting mapped includes bold, italic, underline, strikethrough, inline monospace code, and external hyperlinks.',
      'Nested `<ul>` and `<ol>` lists retain indentation levels inside Word.',
    ],
    docHref: '/docs/document-and-data-formats/',
    docLabel: 'Document engine reference',
    faqs: [
      {
        q: 'Is the output a real `.docx` file or renamed HTML?',
        a: 'It is a genuine OOXML `.docx` ZIP package built programmatically with `docx`, containing proper WordprocessingML paragraphs, runs, styles, and tables.',
      },
      {
        q: 'Can Google Docs and LibreOffice open the file?',
        a: 'Yes. Because it follows the OOXML specification, it opens cleanly in Microsoft Word, Google Docs, Apple Pages, and LibreOffice Writer.',
      },
      {
        q: 'Will complex CSS flexbox or grid layouts appear identically?',
        a: 'No. Word documents use flow-based layout rather than CSS grid/flexbox. Use HTML to PDF when exact visual CSS positioning matters more than editability.',
      },
    ],
  },
  'html-to-rtf': {
    metaTitle: 'HTML to RTF Converter — Rich Text Export in Browser',
    metaDescription:
      'Convert HTML files into Rich Text Format (.rtf) documents locally in your browser. Preserves headings, inline styles, bullets, tables, and Unicode characters.',
    overview:
      'Produce universally readable Rich Text Format (`.rtf`) documents that open in WordPad, TextEdit, Microsoft Word, Scrivener, and legacy office tools.',
    engineSummary: 'Uses a pure client-side RTF 1.5 generator with signed Unicode `\\uN?` escaping.',
    steps: [
      'Upload an HTML file or ZIP project.',
      'Set your base font size in points (default 11 pt).',
      'Click Convert to RTF and download the `.rtf` file.',
    ],
    notes: [
      'Non-ASCII Unicode characters are encoded as standard signed 16-bit RTF `\\uN?` sequences so international text stays intact.',
      'Scripts and stylesheets are ignored cleanly.',
    ],
    docHref: '/docs/document-and-data-formats/',
    docLabel: 'Document engine reference',
    faqs: [
      {
        q: 'Why choose RTF instead of DOCX?',
        a: 'RTF is lightweight, plain-text-based, and supported by nearly every word processor including macOS TextEdit, WordPad, and older desktop software.',
      },
      {
        q: 'Does it preserve bold, italic, underline, and code styling?',
        a: 'Yes. Headings scale relative to the base font size, inline formatting emits native RTF control words, and `<code>`/`<pre>` switch to Courier New.',
      },
    ],
  },
  'html-to-png': {
    metaTitle: 'HTML to PNG Converter — High-DPI Screenshot Locally',
    metaDescription:
      'Render HTML files or ZIP projects to lossless PNG images in your browser. Supports custom dimensions, 1x–3x pixel ratio, full-page capture, and transparency.',
    overview:
      'Capture crisp, lossless PNG screenshots of HTML templates, UI mockups, email layouts, and complete ZIP projects without headless Chrome servers.',
    engineSummary: 'Isolated iframe layout + `html-to-image` (SVG foreignObject to Canvas) PNG encoder.',
    steps: [
      'Drop an `.html` file or `.zip` project folder.',
      'Set viewport width, height, pixel ratio (1×, 2×, or 3×), full-page toggle, and transparency.',
      'Click Convert to PNG, inspect the preview over the transparency checkerboard, and download.',
    ],
    notes: [
      'Enable Transparent background for overlays, badges, or social cards without a solid backdrop.',
      'Full-page captures cap at 16,000 px height to avoid exceeding browser Canvas memory limits.',
    ],
    docHref: '/docs/html-rendering-engine/',
    docLabel: 'HTML rendering engine guide',
    faqs: [
      {
        q: 'Can I render transparent PNGs from HTML?',
        a: 'Yes. Check "Transparent background" to strip fallback document backgrounds and preserve full alpha transparency.',
      },
      {
        q: 'How sharp is the output?',
        a: 'Choose 2× (Retina) or 3× (Ultra) pixel ratio to double or triple pixel dimensions while keeping CSS layout proportions identical.',
      },
      {
        q: 'Why is a remote image missing in my exported PNG?',
        a: 'External images hosted without CORS headers cannot be drawn onto an export Canvas. Place the image inside a local folder and upload the project as a ZIP.',
      },
    ],
  },
  'html-to-jpg': {
    metaTitle: 'HTML to JPG Converter — Local Browser Capture',
    metaDescription:
      'Convert HTML files or ZIP projects to compressed JPG images locally. Customize viewport size, DPI scale, JPEG quality, full-page capture, and background color.',
    overview:
      'Export lightweight, compressed JPG snapshots of HTML documents and web designs with adjustable quality and custom background fill.',
    engineSummary: 'Renders in an isolated iframe and encodes native `image/jpeg` via HTML Canvas.',
    steps: [
      'Upload an HTML file or ZIP archive.',
      'Configure dimensions, pixel ratio, JPEG quality (10%–100%), and background color.',
      'Click Convert to JPG and download the rendered image.',
    ],
    notes: [
      'Because JPEG does not support transparency, transparent page regions are filled with your chosen background color.',
      'Use PNG or WebP if you need crisp text edges with smaller artifacts or transparency.',
    ],
    docHref: '/docs/html-rendering-engine/',
    docLabel: 'HTML rendering engine guide',
    faqs: [
      {
        q: 'What quality setting should I pick for sharp UI text?',
        a: '85%–95% keeps text edges clean while significantly reducing file size compared to PNG.',
      },
      {
        q: 'How is JPG different from JPEG here?',
        a: 'Both produce identical `image/jpeg` image data. This tool saves the file with the `.jpg` extension.',
      },
    ],
  },
  'html-to-jpeg': {
    metaTitle: 'HTML to JPEG Converter — Render HTML to .jpeg Locally',
    metaDescription:
      'Render HTML pages or ZIP web projects directly to .jpeg images inside your browser. Adjust dimensions, pixel ratio, quality, and background fill.',
    overview:
      'Same local HTML-to-Canvas JPEG rendering engine outputting the full `.jpeg` extension for workflows that expect it.',
    engineSummary: 'Isolated iframe rendering with native Canvas `image/jpeg` encoding.',
    steps: [
      'Upload an HTML file or ZIP archive.',
      'Pick output dimensions, scale, quality slider, and fallback background color.',
      'Click Convert to JPEG and download your `.jpeg` file.',
    ],
    notes: [
      'Transparent regions are flattened against the selected background color.',
      'Full-page height capture stops at 16,000 px to keep Canvas memory safe.',
    ],
    docHref: '/docs/html-rendering-engine/',
    docLabel: 'HTML rendering engine guide',
    faqs: [
      {
        q: 'Is there any quality difference between `.jpg` and `.jpeg`?',
        a: 'No. Both extensions store identical JPEG-compressed image data.',
      },
      {
        q: 'Does this support ZIP projects with CSS and images?',
        a: 'Yes. Upload a ZIP containing your HTML, CSS, local fonts, and images and htmlbench bundles them automatically before rendering.',
      },
    ],
  },
  'html-to-webp': {
    metaTitle: 'HTML to WebP Converter — Modern Image Export Locally',
    metaDescription:
      'Export HTML documents and ZIP projects as compact WebP images in your browser. Supports adjustable quality, transparency, high-DPI scale, and full-page capture.',
    overview:
      'Produce significantly smaller web-ready images from HTML markup while keeping transparency support and crisp text rendering.',
    engineSummary: 'Isolated iframe capture encoded natively with Canvas `image/webp`.',
    steps: [
      'Drop an HTML file or ZIP project.',
      'Set dimensions, pixel ratio, quality slider, and optional transparent background.',
      'Click Convert to WebP, verify the preview, and download.',
    ],
    notes: [
      'WebP typically cuts file size noticeably compared to PNG while retaining alpha transparency.',
      'Supported across all modern Chromium, Firefox, and Safari browsers.',
    ],
    docHref: '/docs/html-rendering-engine/',
    docLabel: 'HTML rendering engine guide',
    faqs: [
      {
        q: 'Does HTML to WebP keep transparent backgrounds?',
        a: 'Yes. Toggle "Transparent background" to export a WebP with an alpha channel.',
      },
      {
        q: 'When is WebP better than PNG or JPG?',
        a: 'WebP is ideal for web delivery when you want JPG-like file sizes alongside transparency and sharper UI edges.',
      },
    ],
  },
  'html-to-svg': {
    metaTitle: 'HTML to SVG Converter — Wrap HTML in foreignObject',
    metaDescription:
      'Convert standalone HTML or ZIP projects into standalone XML-valid SVG files using foreignObject with inlined CSS styles and custom dimensions.',
    overview:
      'Embed HTML markup and inlined CSS directly inside a valid `.svg` wrapper using `<foreignObject>` for browser-scalable diagrams and cards.',
    engineSummary: 'Measures layout in an isolated iframe and serializes valid XHTML inside SVG `<foreignObject>`.',
    steps: [
      'Upload an HTML file or ZIP project.',
      'Set viewport width, height, full-height toggle, and background color or transparency.',
      'Click Convert to SVG and download the `.svg` file.',
    ],
    notes: [
      'SVG `<foreignObject>` preserves real HTML/CSS layout and renders cleanly in modern web browsers.',
      'Some older desktop vector editors (like legacy Illustrator versions) ignore `<foreignObject>` content and prefer PNG or PDF instead.',
    ],
    docHref: '/docs/html-rendering-engine/',
    docLabel: 'HTML rendering engine guide',
    faqs: [
      {
        q: 'Will my HTML text stay crisp and selectable in the SVG?',
        a: 'Yes. Because `<foreignObject>` embeds real XHTML and CSS styles inside the SVG rather than rasterizing pixels, browsers display crisp selectable content.',
      },
      {
        q: 'Why does a desktop editor show a blank box when opening `<foreignObject>` SVGs?',
        a: 'Not all vector apps implement the SVG `<foreignObject>` spec. For Photoshop, Figma, or print tools, export as PNG or PDF.',
      },
    ],
  },
  'html-to-bmp': {
    metaTitle: 'HTML to BMP Converter — 24-bit Bitmap in Browser',
    metaDescription:
      'Convert rendered HTML or ZIP projects into uncompressed 24-bit Windows BMP bitmap files directly in your browser using a pure client-side BMP encoder.',
    overview:
      'Generate uncompressed 24-bit `.bmp` files straight from rendered HTML layout pixel data for legacy software, embedded displays, and print pipelines.',
    engineSummary: 'Canvas pixel capture piped into a pure JavaScript BITMAPFILEHEADER/BITMAPINFOHEADER encoder.',
    steps: [
      'Upload an HTML file or ZIP project.',
      'Select viewport dimensions, pixel ratio (1× or 2×), and background fill color.',
      'Click Convert to BMP and download the uncompressed bitmap.',
    ],
    notes: [
      'Uncompressed 24-bit BMP files are substantially larger than PNG or WebP — keep dimensions moderate on mobile devices.',
      'Alpha pixels are composited smoothly onto your chosen background color.',
    ],
    docHref: '/docs/document-and-data-formats/',
    docLabel: 'Format encoder reference',
    faqs: [
      {
        q: 'Does this output a genuine Windows BMP file?',
        a: 'Yes. It writes a standard 14-byte `BITMAPFILEHEADER`, 40-byte `BITMAPINFOHEADER`, and 4-byte-padded bottom-up BGR pixel rows.',
      },
      {
        q: 'Why is the BMP file size so large?',
        a: 'BMP uses zero compression (3 bytes per pixel plus row padding), so a 1280×720 bitmap is ~2.7 MB.',
      },
    ],
  },
  'html-to-avif': {
    metaTitle: 'HTML to AVIF Converter — Native Browser AVIF Export',
    metaDescription:
      'Convert HTML or ZIP projects to AVIF images directly in your browser when native AVIF canvas encoding is supported, with honest codec detection.',
    overview:
      'Export highly compressed next-generation AVIF images from HTML when your browser exposes a genuine native `image/avif` Canvas encoder.',
    engineSummary: 'Isolated iframe capture encoded via `canvas.toBlob("image/avif")` with strict MIME verification.',
    steps: [
      'Upload an HTML file or ZIP project.',
      'Choose dimensions, scale, quality, and background fill.',
      'Click Convert to AVIF. If your browser supports AVIF encoding, download the verified `.avif` file.',
    ],
    notes: [
      'Some browsers silently fall back to PNG when asked for `image/avif`. htmlbench checks `blob.type` and refuses to save a mislabeled file.',
      'If your browser reports no native AVIF encoder, use HTML to WebP or HTML to PNG instead.',
    ],
    docHref: '/docs/document-and-data-formats/',
    docLabel: 'Codec support reference',
    faqs: [
      {
        q: 'What happens if my browser cannot encode AVIF natively?',
        a: 'Instead of silently saving a PNG renamed as `.avif`, htmlbench stops and clearly reports that your browser lacks a native AVIF canvas encoder.',
      },
      {
        q: 'Which browsers support AVIF encoding best?',
        a: 'Modern Chromium-based browsers (Chrome, Edge, Brave) generally provide the widest native AVIF support, depending on OS and build flags.',
      },
    ],
  },
  'html-to-mp4': {
    metaTitle: 'HTML to MP4 Converter — Frame-Accurate Video Locally',
    metaDescription:
      'Render animated HTML, CSS, SVG, or Canvas scenes frame-by-frame to MP4 (H.264) directly in your browser using WebCodecs and mp4-muxer. Zero server rendering.',
    overview:
      'Turn CSS keyframe animations, SVG motion graphics, and Canvas scripts into smooth, frame-accurate H.264 `.mp4` videos entirely on your device.',
    engineSummary: 'Deterministic virtual clock + WebCodecs H.264 `VideoEncoder` + `mp4-muxer` in memory.',
    steps: [
      'Upload an HTML file or ZIP project containing your animation.',
      'Configure even width/height, duration (seconds), FPS (15–60), bitrate, and timing mode.',
      'Click Convert to MP4. Pause, resume, or cancel at any time during frame rendering.',
      'Preview the encoded MP4 video inline and download.',
    ],
    notes: [
      'Frame-by-frame virtual clock mode prevents dropped frames even on slower laptops or complex CSS/Canvas scenes.',
      'H.264 MP4 requires WebCodecs support (available in Chrome, Edge, Brave, and modern Chromium browsers) and even pixel dimensions.',
      'If your browser lacks H.264 WebCodecs, switch to HTML to WebM or HTML to GIF.',
    ],
    docHref: '/docs/video-and-animation-rendering/',
    docLabel: 'Video rendering & virtual clock guide',
    faqs: [
      {
        q: 'How does htmlbench avoid dropped frames during MP4 rendering?',
        a: 'In virtual clock mode, htmlbench pauses CSS/Web Animations, SVG SMIL timelines, and virtualizes `requestAnimationFrame` / `performance.now()`. Each frame is rendered, encoded, and flushed one at a time before advancing to the next timestamp.',
      },
      {
        q: 'Can I pause or cancel a long video render?',
        a: 'Yes. Use the Pause/Resume and Cancel buttons in the progress panel during rendering.',
      },
      {
        q: 'Why does HTML to MP4 fail on Firefox or older Safari?',
        a: 'Those browsers may not expose H.264 encoding via the WebCodecs API. Rather than creating a fake file, htmlbench tells you honestly and points you to WebM or GIF.',
      },
      {
        q: 'Does a solo Canvas animation render faster?',
        a: 'Yes. When your HTML has a single `<canvas>` element as the visible scene, htmlbench copies frames straight off that canvas without re-serializing the DOM.',
      },
    ],
  },
  'html-to-webm': {
    metaTitle: 'HTML to WebM Converter — Frame-by-Frame Video Locally',
    metaDescription:
      'Render HTML, CSS, SVG, and Canvas animations to WebM video locally using WebCodecs VP9/VP8 and webm-muxer, with MediaRecorder fallback.',
    overview:
      'Export crisp, web-optimized `.webm` video files from HTML animations with deterministic frame-accurate seeking and broad browser compatibility.',
    engineSummary: 'WebCodecs VP9/VP8 + `webm-muxer`, automatically falling back to `MediaRecorder` if WebCodecs is unavailable.',
    steps: [
      'Upload an HTML or ZIP animation project.',
      'Set resolution, duration, frame rate, bitrate, and timing mode.',
      'Start rendering, monitor real frame progress, and download the finished `.webm` file.',
    ],
    notes: [
      'WebCodecs VP9/VP8 delivers deterministic frame pacing and clean compression.',
      'On browsers without WebCodecs, htmlbench automatically uses `MediaRecorder` and notes it in the warning banner.',
    ],
    docHref: '/docs/video-and-animation-rendering/',
    docLabel: 'Video rendering & virtual clock guide',
    faqs: [
      {
        q: 'Should I choose WebM or MP4?',
        a: 'Choose WebM for modern web embeds, open-source workflows, and wider browser encoding support. Choose MP4 for maximum compatibility with mobile players and social platforms.',
      },
      {
        q: 'Can I trigger custom animation frames from JavaScript?',
        a: 'Yes. Listen for the `htmlbench:frame` custom event and use `event.detail.timeSec` to draw deterministic scenes.',
      },
    ],
  },
  'html-to-gif': {
    metaTitle: 'HTML to GIF Converter — Create Animated GIFs Locally',
    metaDescription:
      'Convert animated HTML, CSS, SVG, or Canvas scenes into looping GIF animations directly in your browser using pure JS quantization and LZW encoding.',
    overview:
      'Create shareable looping GIFs from UI animations, loading spinners, or small Canvas demos directly inside any modern browser.',
    engineSummary: 'Virtual clock frame capture + pure JavaScript `gifenc` quantization (256-color palette) & LZW encoder.',
    steps: [
      'Upload an HTML file or ZIP project.',
      'Keep resolution modest (e.g. 640×360) and frame rate around 10–15 fps for compact GIF sizes.',
      'Pick loop count (forever, once, or 2 loops), render, preview, and download.',
    ],
    notes: [
      'GIF is limited to 256 colors per frame. For photographic gradients or smooth transparency, use APNG or WebM instead.',
      'Works on desktop and mobile browsers without requiring WebCodecs.',
    ],
    docHref: '/docs/video-and-animation-rendering/',
    docLabel: 'Video rendering & virtual clock guide',
    faqs: [
      {
        q: 'Why is my GIF file larger than an MP4 of the same animation?',
        a: 'GIF uses lossless LZW compression over indexed frames without modern temporal video codecs. Lowering dimensions or FPS from 24 to 10–12 sharply reduces GIF size.',
      },
      {
        q: 'Can I make the GIF play only once instead of looping forever?',
        a: 'Yes. Change "Loop count" to "Play once" in the settings sidebar before converting.',
      },
    ],
  },
  'html-to-apng': {
    metaTitle: 'HTML to APNG Converter — Transparent Animated PNG',
    metaDescription:
      'Create lossless 24-bit or quantized animated PNG (APNG) files from HTML animations locally with alpha transparency support via UPNG.js.',
    overview:
      'Export razor-sharp animated PNG files with full 24-bit color and alpha transparency — ideal for UI stickers, badges, and web overlays.',
    engineSummary: 'Frame-by-frame virtual clock capture encoded locally with `UPNG.js`.',
    steps: [
      'Upload an HTML file or ZIP project.',
      'Configure dimensions, duration, FPS, color depth (lossless 24-bit or 128/256 colors), and transparency.',
      'Click Convert to APNG, verify playback in the preview, and download.',
    ],
    notes: [
      'Quantized 256-color APNG keeps crisp transparency while dramatically trimming file size compared to lossless 24-bit.',
      'Modern Chrome, Firefox, Safari, and Edge all play APNG natively inside standard `<img>` tags.',
    ],
    docHref: '/docs/video-and-animation-rendering/',
    docLabel: 'Video rendering & virtual clock guide',
    faqs: [
      {
        q: 'How is APNG better than GIF?',
        a: 'APNG supports full 24-bit RGB color (no harsh banding) and smooth 8-bit alpha transparency instead of GIF’s jagged 1-bit on/off cutout.',
      },
      {
        q: 'Why does the downloaded file use the `.png` extension?',
        a: 'APNG is a backwards-compatible extension of PNG. Saving as `.png` guarantees viewers, browsers, and design tools recognize it automatically.',
      },
    ],
  },
  'html-to-zip': {
    metaTitle: 'HTML to ZIP Bundler — Package & Inline Projects',
    metaDescription:
      'Package HTML files or reorganize ZIP web projects with adjustable DEFLATE compression and an optional single-file inlined HTML bundle.',
    overview:
      'Bundle standalone HTML or existing multi-file ZIP archives into a fresh downloadable ZIP — optionally adding a flattened single-file `standalone-inlined.html`.',
    engineSummary: 'Local archive compression powered by JSZip with configurable DEFLATE levels (3, 6, or 9).',
    steps: [
      'Upload a standalone `.html` file or existing `.zip` project.',
      'Toggle whether to include a self-contained inlined HTML copy alongside the original folder structure.',
      'Choose compression level and download the new `.zip`.',
    ],
    notes: [
      'Level 6 balances speed and size; level 9 achieves smallest output for text-heavy web projects.',
      'All archive manipulation happens in memory.',
    ],
    docHref: '/docs/html-rendering-engine/',
    docLabel: 'How ZIP bundling works',
    faqs: [
      {
        q: 'What does "Include single-file inlined copy" add to the ZIP?',
        a: 'It writes `standalone-inlined.html` containing all resolved local CSS, JavaScript, and images encoded as Base64 data URIs so you can share one portable file.',
      },
    ],
  },
  'html-to-data-uri': {
    metaTitle: 'HTML to Data URI Encoder — Base64 or UTF-8 Locally',
    metaDescription:
      'Encode standalone HTML files or inlined ZIP projects into self-contained data:text/html URIs using Base64 or URL-encoded UTF-8 right in your browser.',
    overview:
      'Turn any HTML document or inlined ZIP page into a paste-ready `data:text/html` URI for iframe embeds, email testing, bookmarks, or automated tests.',
    engineSummary: 'UTF-8 safe Base64 and `encodeURIComponent` data URI encoder running natively in JS.',
    steps: [
      'Upload an HTML file or ZIP project.',
      'Select Base64 (`;base64,`) or URL-encoded UTF-8.',
      'Click Convert to Data URI, then copy straight to clipboard or download as `.txt`.',
    ],
    notes: [
      'Base64 produces reliable ASCII output unaffected by special characters or quotes.',
      'URL-encoded UTF-8 stays human-readable and is often shorter for small markup snippets.',
    ],
    docHref: '/docs/html-rendering-engine/',
    docLabel: 'Asset inlining docs',
    faqs: [
      {
        q: 'Does it preserve Unicode emojis and non-Latin text?',
        a: 'Yes. Text is encoded with `TextEncoder` UTF-8 bytes prior to Base64 conversion so multi-byte characters never corrupt.',
      },
      {
        q: 'Can I paste the URI directly into an iframe `src`?',
        a: 'Yes, within browser URL-length limits for your target environment.',
      },
    ],
  },
  'html-to-base64': {
    metaTitle: 'HTML to Base64 Encoder — UTF-8 Safe Local Tool',
    metaDescription:
      'Convert HTML files or inlined ZIP bundles to Base64 text locally in your browser. Supports Unicode safely and optional 76-character MIME line wrapping.',
    overview:
      'Generate clean, UTF-8-safe Base64 output from HTML documents for APIs, JSON fixtures, email MIME parts, or offline storage.',
    engineSummary: 'Chunked `Uint8Array` Base64 encoder handling large files without call-stack overflows.',
    steps: [
      'Upload an HTML file or ZIP project.',
      'Toggle 76-character line wrapping if your MIME or RFC 2045 consumer expects wrapped output.',
      'Click Convert to Base64, preview, copy, or download.',
    ],
    notes: [
      'Chunked 32 KB encoding avoids stack errors on multi-megabyte HTML bundles.',
      'If you upload a ZIP project, local CSS, JS, and images are inlined first before encoding.',
    ],
    docHref: '/docs/html-rendering-engine/',
    docLabel: 'Asset inlining docs',
    faqs: [
      {
        q: 'What is the difference between HTML to Base64 and HTML to Data URI?',
        a: 'Base64 outputs raw encoded bytes. Data URI prepends `data:text/html;charset=utf-8;base64,` (or UTF-8 URL encoding) so browsers recognize it as a document.',
      },
    ],
  },
  'pdf-to-html': {
    metaTitle: 'PDF to HTML Converter — Semantic Text & Visual Pages',
    metaDescription:
      'Convert PDF documents to clean HTML directly in your browser using PDF.js. Choose semantic text extraction or high-fidelity visual page snapshots.',
    overview:
      'Make PDFs readable, searchable, and embeddable on the web without uploading sensitive reports, contracts, or invoices to external servers.',
    engineSummary: 'Powered locally by `pdfjs-dist` with an on-device Web Worker.',
    steps: [
      'Drop any `.pdf` file into the upload box.',
      'Choose Semantic text & pages (lightweight paragraphs grouped by line position) or Visual page images + text (rendered PNGs with expandable text).',
      'Click Convert to HTML, inspect the live rendered preview, and download or copy.',
    ],
    notes: [
      'Visual page mode preserves exact typography, charts, and diagrams at 1×, 1.5×, or 2× scale.',
      'Semantic text mode works best for text-heavy articles, books, and searchable archives.',
    ],
    docHref: '/docs/document-and-data-formats/',
    docLabel: 'PDF engine reference',
    faqs: [
      {
        q: 'Does PDF to HTML work on scanned image-only PDFs?',
        a: 'Visual page mode renders scanned pages accurately as images. Pure text extraction requires embedded text inside the PDF (no cloud OCR is used).',
      },
      {
        q: 'Is my PDF ever sent off my computer?',
        a: 'No. PDF.js and its Web Worker run strictly inside your browser tab.',
      },
      {
        q: 'How can I keep the output HTML file size smaller?',
        a: 'Switch to Semantic text mode, or lower Visual page scale from 1.5×/2× to 1×.',
      },
    ],
  },
  'docx-to-html': {
    metaTitle: 'DOCX to HTML Converter — Clean Semantic Word Export',
    metaDescription:
      'Convert Microsoft Word (.docx) files into clean semantic HTML locally using Mammoth.js. Preserves headings, lists, bold/italic, tables, links, and inline images.',
    overview:
      'Turn Word documents into clean, publish-ready HTML free of messy `mso-` inline style bloat.',
    engineSummary: 'Powered locally by `mammoth` converting OOXML Word structure into clean HTML tags.',
    steps: [
      'Upload a `.docx` file.',
      'Choose whether to include a readable stylesheet and wrap in a complete HTML document (or export an HTML body fragment).',
      'Click Convert to HTML, review both Rendered and Source tabs, and copy or download.',
    ],
    notes: [
      'Embedded Word images are converted automatically into inline data URIs so the HTML works offline.',
      'Any unsupported Word features are listed transparently as conversion warnings.',
    ],
    docHref: '/docs/document-and-data-formats/',
    docLabel: 'Document engine reference',
    faqs: [
      {
        q: 'Why does Mammoth produce cleaner HTML than Microsoft Word’s "Save as Web Page"?',
        a: 'Instead of copying visual CSS hacks and `mso-` attributes, Mammoth maps Word paragraph styles to semantic tags (`<h1>`, `<h2>`, `<p>`, `<ul>`, `<table>`).',
      },
      {
        q: 'Can I copy just an HTML fragment to paste into a CMS?',
        a: 'Yes. Uncheck "Wrap in full HTML document" and click Copy text to clipboard.',
      },
    ],
  },
  'txt-to-html': {
    metaTitle: 'TXT to HTML Converter — Auto-Link Paragraphs or Pre',
    metaDescription:
      'Convert plain text (.txt, .log) files into clean HTML documents locally. Auto-detect paragraphs and URLs or keep exact whitespace inside <pre><code>.',
    overview:
      'Wrap notes, logs, manuscripts, or plain-text transcripts in valid, readable HTML ready to publish or archive.',
    engineSummary: 'Pure JavaScript HTML escaper with paragraph/auto-link and preformatted modes.',
    steps: [
      'Upload a `.txt` or `.log` file.',
      'Select Paragraphs with auto-links or Preformatted (`<pre>`).',
      'Click Convert to HTML, preview, and download or copy.',
    ],
    notes: [
      'All `<`, `>`, `&`, and quote characters are safely escaped to prevent broken markup or unintended scripts.',
      'Blank lines split paragraphs cleanly in paragraph mode.',
    ],
    docHref: '/docs/document-and-data-formats/',
    docLabel: 'Document engine reference',
    faqs: [
      {
        q: 'Will URLs inside my text become clickable links?',
        a: 'Yes, in Paragraphs mode `http://` and `https://` URLs are wrapped in safe `rel="noopener noreferrer"` anchor tags.',
      },
      {
        q: 'Which mode should I use for server logs or ASCII tables?',
        a: 'Select Preformatted (`<pre>`) so indentation, spaces, and monospace alignment are preserved verbatim.',
      },
    ],
  },
  'rtf-to-html': {
    metaTitle: 'RTF to HTML Converter — Parse Rich Text Locally',
    metaDescription:
      'Convert Rich Text Format (.rtf) files into semantic HTML directly in your browser. Handles bold, italic, underline, strikethrough, tabs, and Unicode text.',
    overview:
      'Extract readable, properly escaped HTML from `.rtf` files created in WordPad, TextEdit, Word, or Scrivener without external servers.',
    engineSummary: 'Custom pure-JS RTF tokenizer that skips metadata groups and decodes formatting and Unicode.',
    steps: [
      'Upload an `.rtf` file.',
      'Choose whether to include a clean reading stylesheet.',
      'Click Convert to HTML, check the rendered preview, and download or copy.',
    ],
    notes: [
      'Skips non-content control groups (`\\fonttbl`, `\\colortbl`, `\\stylesheet`, `\\info`) cleanly so raw font names never leak into body text.',
      'Supports hex escapes (`\\\'hh`), Unicode (`\\uN?`), smart quotes, dashes, and bullets.',
    ],
    docHref: '/docs/document-and-data-formats/',
    docLabel: 'Document engine reference',
    faqs: [
      {
        q: 'Does RTF to HTML handle embedded binary images?',
        a: 'This parser focuses on clean text and inline formatting (`<strong>`, `<em>`, `<u>`, `<del>`), skipping `\\pict` binary groups.',
      },
    ],
  },
  'odt-to-html': {
    metaTitle: 'ODT to HTML Converter — OpenDocument Text in Browser',
    metaDescription:
      'Convert LibreOffice / OpenDocument Text (.odt) files to clean HTML locally in your browser, keeping headings, lists, tables, links, and embedded images.',
    overview:
      'Open and export `.odt` documents directly in your browser as clean, portable HTML with embedded images.',
    engineSummary: 'Unpacks ODT archives with JSZip and maps `content.xml` elements and `Pictures/` media.',
    steps: [
      'Upload an `.odt` document.',
      'Keep "Include reading stylesheet" checked for instant browser readability.',
      'Click Convert to HTML, preview, and download.',
    ],
    notes: [
      'Embedded images inside `Pictures/` are automatically converted into Base64 data URIs.',
      'Tables, lists, links, headings, line breaks, and repeated spaces are preserved cleanly.',
    ],
    docHref: '/docs/document-and-data-formats/',
    docLabel: 'Document engine reference',
    faqs: [
      {
        q: 'Does this require LibreOffice installed on my computer?',
        a: 'No. The `.odt` ZIP archive and XML content are parsed directly in JavaScript inside your browser.',
      },
    ],
  },
  'epub-to-html': {
    metaTitle: 'EPUB to HTML Converter — Single-File Ebook Reader',
    metaDescription:
      'Unpack EPUB ebooks into a single navigable HTML reader document locally. Reads OPF spine order, extracts chapters, generates TOC links, and inlines images.',
    overview:
      'Convert DRM-free `.epub` ebooks into one clean, self-contained HTML file with chapter navigation and offline embedded artwork.',
    engineSummary: 'JSZip archive reader parsing `META-INF/container.xml`, OPF manifest, spine order, and chapter assets.',
    steps: [
      'Upload a DRM-free `.epub` file.',
      'Toggle chapter navigation (Table of Contents) and the built-in reading stylesheet.',
      'Click Convert to HTML, wait for chapters to assemble, and download.',
    ],
    notes: [
      'Scripts inside EPUB chapters are stripped for safe browser viewing.',
      'DRM-protected ebooks cannot be unpacked in any standard reader tool.',
    ],
    docHref: '/docs/document-and-data-formats/',
    docLabel: 'Document engine reference',
    faqs: [
      {
        q: 'Does the output HTML keep book chapters in the right reading order?',
        a: 'Yes. htmlbench reads the OPF `<spine>` element to assemble chapters strictly in intended reading order rather than alphabetical filename order.',
      },
      {
        q: 'Are illustrations and cover images kept?',
        a: 'Yes. Relative `<img>` and SVG `<image>` references inside chapters are embedded directly as Base64 data URIs.',
      },
    ],
  },
  'markdown-to-html': {
    metaTitle: 'Markdown to HTML Converter — GFM Tables & Code',
    metaDescription:
      'Convert Markdown (.md, .markdown) files into clean, styled HTML locally using Marked.js. Supports GitHub Flavored Markdown tables, task lists, and code blocks.',
    overview:
      'Render `.md` READMEs, blog drafts, and technical specs into clean, semantic HTML documents or embeddable body fragments.',
    engineSummary: 'Powered locally by `marked` with GitHub Flavored Markdown enabled by default.',
    steps: [
      'Upload a `.md`, `.markdown`, or `.mdx` file.',
      'Toggle GFM mode, clean stylesheet, and full document wrapper.',
      'Click Convert to HTML, check Rendered or Source tabs, and copy or download.',
    ],
    notes: [
      'Uncheck "Wrap in full HTML document" when you only need the inner HTML snippet for a CMS or template.',
    ],
    docHref: '/docs/document-and-data-formats/',
    docLabel: 'Document engine reference',
    faqs: [
      {
        q: 'Does Markdown to HTML support GFM tables and task lists?',
        a: 'Yes. GitHub Flavored Markdown is enabled by default so pipe tables, strikethrough, autolinks, and task checklists render accurately.',
      },
    ],
  },
  'xlsx-to-html': {
    metaTitle: 'XLSX to HTML Converter — Excel Spreadsheets to Tables',
    metaDescription:
      'Convert Excel (.xlsx, .xls) and .ods workbooks into clean responsive HTML tables directly in your browser using SheetJS. Supports multi-sheet exports.',
    overview:
      'Publish spreadsheet data as clean, scrollable HTML tables without uploading financial or operational workbooks to third-party servers.',
    engineSummary: 'Powered locally by SheetJS (`xlsx`) reading `.xlsx`, `.xls`, and `.ods` binary files.',
    steps: [
      'Upload an `.xlsx`, `.xls`, or `.ods` workbook.',
      'Choose whether to export all worksheets or only the first sheet.',
      'Click Convert to HTML, inspect the formatted tables, and download or copy.',
    ],
    notes: [
      'Wide spreadsheets are wrapped inside `overflow-x: auto` containers so mobile screens never clip columns.',
    ],
    docHref: '/docs/document-and-data-formats/',
    docLabel: 'Document engine reference',
    faqs: [
      {
        q: 'Are multiple Excel tabs preserved?',
        a: 'Yes. With "Include all worksheets" checked, each tab becomes its own titled `<section>` with a clean HTML table.',
      },
      {
        q: 'Does it support `.ods` and older `.xls` files too?',
        a: 'Yes. SheetJS reads `.xlsx`, legacy `.xls`, and OpenDocument `.ods` spreadsheets.',
      },
    ],
  },
  'csv-to-html': {
    metaTitle: 'CSV to HTML Converter — Tables from CSV & TSV Locally',
    metaDescription:
      'Turn CSV and TSV files into clean semantic HTML tables right in your browser. Handles quoted fields, auto-detects delimiters, and promotes header rows.',
    overview:
      'Convert exported datasets, contacts, or reports from `.csv` and `.tsv` straight into responsive, semantic `<table>` markup.',
    engineSummary: 'Powered locally by SheetJS (`xlsx`) with automatic delimiter detection and `<thead>` promotion.',
    steps: [
      'Upload a `.csv` or `.tsv` file.',
      'Toggle "First row is header" so column titles emit `<thead><tr><th>` markup.',
      'Click Convert to HTML, preview the table, and copy or download.',
    ],
    notes: [
      'Commas, tabs, and quoted fields containing embedded commas or newlines are parsed accurately.',
    ],
    docHref: '/docs/document-and-data-formats/',
    docLabel: 'Document engine reference',
    faqs: [
      {
        q: 'Does CSV to HTML handle quoted cells with commas inside them?',
        a: 'Yes. SheetJS handles RFC 4180 quoting properly so commas inside text values never split columns.',
      },
    ],
  },
  'pptx-to-html': {
    metaTitle: 'PPTX to HTML Converter — Slide Deck Web Export',
    metaDescription:
      'Convert PowerPoint (.pptx) presentations into a clean scrollable HTML slide deck locally. Extracts titles, bullets, embedded media, and optional speaker notes.',
    overview:
      'Turn slide decks into fast, linkable, searchable HTML documents with speaker notes and embedded images inline.',
    engineSummary: 'JSZip + OOXML XML parser reading `ppt/slides/slide*.xml`, relationships, notes, and `ppt/media/`.',
    steps: [
      'Upload a `.pptx` presentation.',
      'Toggle speaker notes and slide card styling.',
      'Click Convert to HTML, review the slide cards in the preview, and download.',
    ],
    notes: [
      'Slides are sorted numerically (`slide1.xml`, `slide2.xml`, ..., `slide10.xml`) rather than alphabetically.',
      'Custom slide animations and vector SmartArt geometry are simplified to semantic headings, bullets, and images.',
    ],
    docHref: '/docs/document-and-data-formats/',
    docLabel: 'Document engine reference',
    faqs: [
      {
        q: 'Does PPTX to HTML include speaker notes?',
        a: 'Yes. When enabled, corresponding `notesSlide*.xml` text is included below each slide card inside an `<aside>` block.',
      },
      {
        q: 'Are embedded images kept inside the HTML file?',
        a: 'Yes. Slide image relationships are resolved and encoded directly as Base64 data URIs so the HTML stays self-contained.',
      },
    ],
  },
  'svg-to-html': {
    metaTitle: 'SVG to HTML Converter — Inline SVG or Data URI Page',
    metaDescription:
      'Wrap SVG vector graphics inside a clean, responsive HTML document locally. Choose inline <svg> markup or a Base64/UTF-8 data URI <img> tag.',
    overview:
      'Embed vector logos, icons, and diagrams into a self-contained HTML page with optional background color and caption.',
    engineSummary: 'Pure client-side HTML template generator with safe escaping for titles, alt text, and captions.',
    steps: [
      'Upload an `.svg` file.',
      'Pick Inline `<svg>` markup (styleable/inspectable DOM) or Data URI `<img>` tag (isolated bitmap-like image element).',
      'Optionally add a caption and background color, then convert and download.',
    ],
    notes: [
      'Use Data URI `<img>` mode when embedding untrusted third-party SVGs so inline scripts inside the SVG cannot execute.',
    ],
    docHref: '/docs/document-and-data-formats/',
    docLabel: 'Image & SVG engine reference',
    faqs: [
      {
        q: 'When should I choose Inline SVG vs Data URI `<img>`?',
        a: 'Inline SVG lets CSS and JavaScript target inner paths. Data URI `<img>` isolates SVG markup safely and keeps the HTML DOM minimal.',
      },
    ],
  },
  'jpg-to-html': {
    metaTitle: 'JPG to HTML Converter — Embed Image as Data URI',
    metaDescription:
      'Convert JPG photos or graphics into a standalone HTML page with an inline Base64 data URI locally. Works offline with alt text, caption, and responsive sizing.',
    overview:
      'Bundle a JPG image straight into a single portable `.html` file so it opens anywhere without broken external image paths.',
    engineSummary: 'Reads bytes with the File API and encodes `data:image/jpeg;base64,...` inline.',
    steps: [
      'Upload a `.jpg` file.',
      'Set optional alt text, caption, responsive sizing, and page background color.',
      'Click Convert to HTML and download or copy the generated HTML.',
    ],
    notes: [
      'Base64 encoding increases file size by roughly 33% compared to the raw `.jpg`.',
    ],
    docHref: '/docs/document-and-data-formats/',
    docLabel: 'Image embedding guide',
    faqs: [
      {
        q: 'Will the HTML file work if I email it without the original JPG?',
        a: 'Yes. The image bytes live directly inside the HTML `src` attribute as a Base64 data URI.',
      },
    ],
  },
  'jpeg-to-html': {
    metaTitle: 'JPEG to HTML Converter — Standalone Data URI Page',
    metaDescription:
      'Embed any JPEG image directly inside a clean standalone HTML file as a local Base64 data URI with responsive layout, alt text, and optional caption.',
    overview:
      'Create an offline-ready HTML wrapper around a `.jpeg` image with zero external hosting dependencies.',
    engineSummary: 'Local File API byte reader and Base64 `image/jpeg` data URI embedder.',
    steps: [
      'Upload a `.jpeg` image.',
      'Customize alt text, caption, responsive scaling, and background color.',
      'Click Convert to HTML and download.',
    ],
    notes: [
      'The resulting HTML requires zero external requests when opened in any browser.',
    ],
    docHref: '/docs/document-and-data-formats/',
    docLabel: 'Image embedding guide',
    faqs: [
      {
        q: 'Does converting to HTML compress or alter my JPEG pixels?',
        a: 'No. The exact original JPEG bytes are encoded verbatim into Base64.',
      },
    ],
  },
  'png-to-html': {
    metaTitle: 'PNG to HTML Converter — Embed Lossless PNG Locally',
    metaDescription:
      'Embed PNG images with full transparency into a standalone HTML document as an inline Base64 data URI. Includes alt text, caption, and responsive sizing.',
    overview:
      'Turn screenshots, diagrams, and transparent PNG graphics into self-contained HTML pages that open identically everywhere.',
    engineSummary: 'Lossless byte-exact `data:image/png;base64,...` HTML generator running locally.',
    steps: [
      'Upload a `.png` file.',
      'Enter descriptive alt text, an optional caption, and desired background color.',
      'Click Convert to HTML and download or copy.',
    ],
    notes: [
      'Alpha transparency is preserved completely because the original PNG bytes are embedded untouched.',
    ],
    docHref: '/docs/document-and-data-formats/',
    docLabel: 'Image embedding guide',
    faqs: [
      {
        q: 'Is PNG transparency preserved inside the generated HTML?',
        a: 'Yes. The PNG sits over whatever background color you pick in the settings panel.',
      },
    ],
  },
  'webp-to-html': {
    metaTitle: 'WebP to HTML Converter — Inline Data URI Wrapper',
    metaDescription:
      'Convert WebP images into standalone HTML pages with Base64 data URI embedding locally. Preserves quality, alpha transparency, and optional animation.',
    overview:
      'Package compact `.webp` assets inside a single responsive HTML file ready to share or archive offline.',
    engineSummary: 'Byte-exact `data:image/webp;base64,...` local HTML embedder.',
    steps: [
      'Upload a `.webp` image.',
      'Configure alt text, caption, responsive sizing, and page background.',
      'Click Convert to HTML and download.',
    ],
    notes: [
      'Animated WebP files keep all frames because the raw file bytes are preserved untouched.',
    ],
    docHref: '/docs/document-and-data-formats/',
    docLabel: 'Image embedding guide',
    faqs: [
      {
        q: 'Are animated WebP images kept animated?',
        a: 'Yes. Because htmlbench embeds the original binary bytes untouched, modern browsers play all frames automatically.',
      },
    ],
  },
  'gif-to-html': {
    metaTitle: 'GIF to HTML Converter — Embed Animated GIFs Locally',
    metaDescription:
      'Embed animated GIF images into a self-contained HTML page as an inline Base64 data URI without external hosting. Preserves every animation frame.',
    overview:
      'Share or archive animated GIFs inside a clean, centered, responsive HTML page with zero external CDN dependencies.',
    engineSummary: 'Byte-exact `data:image/gif;base64,...` local HTML embedder.',
    steps: [
      'Upload a `.gif` file.',
      'Optionally specify alt text, caption, responsive sizing, and page background.',
      'Click Convert to HTML and download.',
    ],
    notes: [
      'Every frame, palette, and loop flag inside the GIF is preserved identically.',
    ],
    docHref: '/docs/document-and-data-formats/',
    docLabel: 'Image embedding guide',
    faqs: [
      {
        q: 'Will the embedded GIF keep looping inside HTML?',
        a: 'Yes. The exact original GIF bytes are encoded inline, so looping behavior matches the source file.',
      },
    ],
  },
  'json-to-html': {
    metaTitle: 'JSON to HTML Converter — Collapsible Tree or Table',
    metaDescription:
      'Convert JSON files into an interactive collapsible HTML tree viewer, clean table (for object arrays), or formatted source document locally in your browser.',
    overview:
      'Turn raw API payloads, configs, and JSON datasets into readable, shareable HTML viewers using native `<details>` accordions — zero JavaScript required to browse the exported file.',
    engineSummary: 'Native `JSON.parse` renderer emitting semantic collapsible HTML trees, tables, or `<pre><code>` blocks.',
    steps: [
      'Upload a `.json` file.',
      'Pick Collapsible tree view, Table (for arrays of objects), or Syntax-highlighted source.',
      'Click Convert to HTML, inspect the interactive preview, and download or copy.',
    ],
    notes: [
      'Collapsible tree nodes use standard HTML `<details>`/`<summary>`, so exported files stay interactive even when JavaScript is disabled.',
      'Syntax errors report the exact parser error message immediately.',
    ],
    docHref: '/docs/document-and-data-formats/',
    docLabel: 'Data viewer engine reference',
    faqs: [
      {
        q: 'Does the exported HTML tree need JavaScript to expand and collapse?',
        a: 'No. It uses native HTML `<details>` and `<summary>` elements supported by every browser.',
      },
      {
        q: 'What happens if I choose Table mode on nested non-array JSON?',
        a: 'Single objects render as a one-row table; deeply nested non-object arrays fall back cleanly to the collapsible tree view.',
      },
    ],
  },
  'xml-to-html': {
    metaTitle: 'XML to HTML Converter — Structured DOM Tree Viewer',
    metaDescription:
      'Convert XML, RSS, or Atom feeds into a collapsible, syntax-colored HTML tree viewer locally using browser DOMParser. Shows attributes, CDATA, and comments.',
    overview:
      'Inspect and share complex XML files, sitemaps, RSS feeds, and configs as clean, navigable HTML documents.',
    engineSummary: 'Browser-native `DOMParser("application/xml")` rendering collapsible element trees and attributes.',
    steps: [
      'Upload an `.xml`, `.rss`, or `.atom` file.',
      'Pick Collapsible tree view or formatted source code view.',
      'Click Convert to HTML, inspect the tree, and download or copy.',
    ],
    notes: [
      'Displays tag names, inline attributes, text nodes, CDATA sections, and XML comments cleanly.',
      'Malformed XML triggers a clear parse error message instead of partial silent output.',
    ],
    docHref: '/docs/document-and-data-formats/',
    docLabel: 'Data viewer engine reference',
    faqs: [
      {
        q: 'Does it support RSS and Atom feed files?',
        a: 'Yes. Upload `.xml`, `.rss`, or `.atom` files directly.',
      },
    ],
  },
  'yaml-to-html': {
    metaTitle: 'YAML to HTML Converter — Tree, Table & Source Views',
    metaDescription:
      'Convert YAML (.yaml, .yml) configs or multi-document files into clean HTML trees, tables, or formatted source views locally using js-yaml.',
    overview:
      'Turn Kubernetes manifests, CI workflows, frontmatter data, and config files into readable HTML documentation ready for review.',
    engineSummary: 'Powered locally by `js-yaml` (`loadAll`) supporting multi-document `---` YAML streams.',
    steps: [
      'Upload a `.yaml` or `.yml` file.',
      'Select Collapsible tree view, Table (for arrays of objects), or formatted source view.',
      'Click Convert to HTML and download or copy.',
    ],
    notes: [
      'Multi-document YAML files separated by `---` are parsed safely into an indexed array in tree view.',
    ],
    docHref: '/docs/document-and-data-formats/',
    docLabel: 'Data viewer engine reference',
    faqs: [
      {
        q: 'Does YAML to HTML handle multi-document files separated by `---`?',
        a: 'Yes. It uses `js-yaml`’s `loadAll()` to render every document in the file cleanly.',
      },
      {
        q: 'Are secrets in my config files safe to inspect here?',
        a: 'Yes. Parsing happens completely inside local browser memory with zero network uploads.',
      },
    ],
  },
};
