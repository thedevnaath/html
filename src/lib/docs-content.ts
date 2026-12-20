export interface DocSection {
  id: string;
  heading: string;
  paragraphs?: string[];
  bullets?: Array<{ term?: string; text: string }>;
  code?: string;
  links?: Array<{ label: string; href: string }>;
}

export interface DocGuide {
  slug: string;
  title: string;
  metaTitle: string;
  metaDescription: string;
  eyebrow: string;
  summary: string;
  readTime: string;
  dateModified: string;
  sections: DocSection[];
}

export const DOC_GUIDES: DocGuide[] = [
  {
    slug: 'html-rendering-engine',
    title: 'How the local HTML & ZIP rendering engine works',
    metaTitle: 'HTML & ZIP Rendering Engine Docs — htmlbench',
    metaDescription:
      'Learn how htmlbench unpacks ZIP web projects, resolves relative CSS, JS, image, and font paths into data URIs, and renders previews inside a sandboxed iframe.',
    eyebrow: 'RENDERING ENGINE',
    summary:
      'How standalone HTML files and multi-asset ZIP archives are bundled, resolved, previewed, and rasterized directly inside your browser.',
    readTime: '4 min read',
    dateModified: '2026-12-20',
    sections: [
      {
        id: 'entry-point-detection',
        heading: 'ZIP unpacking and entry point detection',
        paragraphs: [
          'When you drop a `.zip` archive into any HTML-to-format converter, htmlbench unpacks every file into local browser memory using JSZip. macOS metadata entries under `__MACOSX/` are ignored automatically.',
          'To pick the main document automatically, htmlbench prefers a root `index.html` (or `index.htm`), then the shallowest nested `index.html`, and finally the shallowest `.html`, `.htm`, or `.xhtml` file found in the archive.',
        ],
      },
      {
        id: 'relative-asset-resolution',
        heading: 'Relative path and CSS asset inlining',
        paragraphs: [
          'Because a sandboxed `srcdoc` iframe cannot load sibling files off disk via relative URLs, htmlbench normalizes `./`, `../`, and root-relative paths and converts local assets into inline `data:` URIs before previewing or exporting.',
        ],
        bullets: [
          { term: 'Stylesheets', text: '`<link rel="stylesheet">` tags are replaced with inline `<style>` blocks, and nested `@import` and `url(...)` rules are resolved recursively.' },
          { term: 'Scripts', text: 'Local `<script src="...">` references are embedded inline so Canvas charts and DOM scripts execute in the preview frame.' },
          { term: 'Media & SVG', text: '`<img>` `src` and `srcset`, `<source>`, `<video poster>`, favicons, and SVG `<image href>` references are encoded as Base64 data URIs.' },
          { term: 'Missing assets', text: 'If a referenced local stylesheet, script, or image is absent from the ZIP, htmlbench records a warning on the loaded file card rather than failing silently.' },
        ],
      },
      {
        id: 'preview-isolation',
        heading: 'Isolated preview and export capture',
        paragraphs: [
          'All previews run inside a sandboxed `iframe` populated via `srcdoc`. Image and visual PDF exports mount a temporary off-screen frame at your chosen viewport dimensions, wait for fonts and images to settle, and capture the rendered DOM with `html-to-image` (SVG `foreignObject` to Canvas).',
          'For best fidelity, bundle local fonts (`.woff2` or `.ttf`) and images inside your ZIP rather than relying on cross-origin CDNs, since browsers block tainting a canvas with CORS-restricted external assets.',
        ],
        links: [
          { label: 'HTML to PNG converter', href: '/convert/html-to-png/' },
          { label: 'HTML to PDF converter', href: '/convert/html-to-pdf/' },
          { label: 'HTML to ZIP bundler', href: '/convert/html-to-zip/' },
        ],
      },
      {
        id: 'troubleshooting',
        heading: 'Common rendering issues',
        bullets: [
          { term: 'External Google Fonts or CDN images look missing', text: 'Some external hosts block CORS reads during SVG-to-Canvas rasterization. Download fonts or images into your project folder and upload as a ZIP.' },
          { term: 'Very tall documents get capped', text: 'Full-page image capture caps height at 16,000 px so low-memory desktop and mobile devices do not crash the Canvas buffer.' },
          { term: 'JavaScript animations appear static in PNG/PDF', text: 'PNG and PDF capture a settled snapshot. Use MP4, WebM, GIF, or APNG for CSS, SVG, or Canvas animations.' },
        ],
      },
    ],
  },
  {
    slug: 'video-and-animation-rendering',
    title: 'Rendering HTML animations to MP4, WebM, GIF, and APNG',
    metaTitle: 'HTML to Video & Animation Rendering Docs — htmlbench',
    metaDescription:
      'How htmlbench captures frame-accurate MP4, WebM, GIF, and APNG animations from HTML, CSS, SVG, and Canvas using a deterministic virtual clock and WebCodecs.',
    eyebrow: 'VIDEO ENGINE',
    summary:
      'Frame-by-frame virtual clock seeking, WebCodecs hardware encoding, container muxing, and choosing the right animation format.',
    readTime: '5 min read',
    dateModified: '2026-12-20',
    sections: [
      {
        id: 'virtual-clock',
        heading: 'Deterministic virtual clock vs. real-time capture',
        paragraphs: [
          'Real-time screen recording drops frames whenever your CPU slows down. By default, htmlbench injects a deterministic virtual clock inside the isolated rendering frame and renders one frame at a time without rushing.',
        ],
        bullets: [
          { term: 'CSS & Web Animations', text: 'Every animation returned by `document.getAnimations({ subtree: true })` is paused and sought to the exact frame timestamp in milliseconds.' },
          { term: 'SVG SMIL', text: 'Any `<svg>` elements supporting `pauseAnimations()` and `setCurrentTime()` are stepped precisely in seconds.' },
          { term: 'Canvas & requestAnimationFrame', text: '`performance.now()`, `Date.now()`, and `requestAnimationFrame` are virtualized so each tick advances cleanly by `1000 / fps` milliseconds.' },
          { term: 'Custom hook event', text: 'Advanced scripts can listen for `window.addEventListener("htmlbench:frame", (e) => ...)` using `e.detail.timeMs` and `e.detail.timeSec`.' },
        ],
        code: `window.addEventListener('htmlbench:frame', ({ detail }) => {\n  // detail.timeMs and detail.timeSec advance deterministically per frame\n  drawScene(detail.timeSec);\n});`,
      },
      {
        id: 'codecs-and-containers',
        heading: 'Browser codecs and container muxers',
        bullets: [
          { term: 'MP4 (H.264)', text: 'Uses the WebCodecs `VideoEncoder` API with `mp4-muxer` (`avc1.42001f`, `avc1.4d002a`, `avc1.640028`, or `avc1.42E01E`). Requires even width and height. Works in Chromium-based browsers (Chrome, Edge, Brave, Arc).' },
          { term: 'WebM (VP9 / VP8)', text: 'Uses WebCodecs `VideoEncoder` with `webm-muxer`, automatically falling back to `MediaRecorder` stream capture if WebCodecs is unavailable.' },
          { term: 'GIF', text: 'Pure JavaScript quantization (256 colors) and LZW encoding via `gifenc`. Works across every modern desktop and mobile browser.' },
          { term: 'APNG', text: 'Lossless 24-bit or quantized animated PNG encoding via `UPNG.js`, preserving alpha transparency for UI overlays.' },
        ],
      },
      {
        id: 'fast-path',
        heading: 'Fast path for solo Canvas scenes',
        paragraphs: [
          'When your uploaded HTML contains a single `<canvas>` element as the only visible body child, htmlbench copies pixels straight from that canvas via `drawImage()` instead of serializing the DOM on every frame. This drastically speeds up particle demos, shaders, and data visualizations.',
        ],
      },
      {
        id: 'format-choice',
        heading: 'Choosing the right output format',
        bullets: [
          { term: 'Choose MP4', text: 'For broadest playback compatibility on social platforms, slides, and iOS/Android devices.' },
          { term: 'Choose WebM', text: 'For modern web embeds or when your browser lacks H.264 WebCodecs encoding.' },
          { term: 'Choose GIF', text: 'For short silent loops inside README files, chat apps, and email clients.' },
          { term: 'Choose APNG', text: 'For sharp UI demos requiring full 24-bit color or transparent backgrounds.' },
        ],
        links: [
          { label: 'HTML to MP4 converter', href: '/convert/html-to-mp4/' },
          { label: 'HTML to WebM converter', href: '/convert/html-to-webm/' },
          { label: 'HTML to GIF converter', href: '/convert/html-to-gif/' },
          { label: 'HTML to APNG converter', href: '/convert/html-to-apng/' },
        ],
      },
    ],
  },
  {
    slug: 'document-and-data-formats',
    title: 'Supported document, image, and data conversion libraries',
    metaTitle: 'Supported Formats & Engine Reference — htmlbench',
    metaDescription:
      'Complete technical reference of the client-side parsers, renderers, and encoders powering all 38 htmlbench document, image, video, and data converters.',
    eyebrow: 'FORMAT REFERENCE',
    summary:
      'A transparent overview of which client-side library or parser handles each format, plus fidelity notes for complex documents.',
    readTime: '4 min read',
    dateModified: '2026-12-20',
    sections: [
      {
        id: 'html-to-documents',
        heading: 'HTML to documents',
        bullets: [
          { term: 'PDF', text: '`jsPDF` — supports A4, A3, and Letter sizes, portrait or landscape, margins, background toggle, paginated visual layout (filtering blank tail slivers), and selectable plain-text mode.' },
          { term: 'DOCX', text: '`docx` — walks headings, paragraphs, bold/italic/underline/strike, links, nested lists, code blocks, and tables to emit a genuine OOXML `.docx` archive.' },
          { term: 'Markdown', text: '`turndown` with a custom GFM pipe-table rule so HTML `<table>` elements become clean Markdown tables.' },
          { term: 'RTF', text: 'Built-in RTF 1.5 writer supporting font table, headings, inline styles, lists, tables, and signed Unicode `\\uN?` escapes.' },
          { term: 'TXT', text: 'Recursive DOM text extractor keeping paragraph breaks, list prefixes, tab-separated table rows, and optional link URLs.' },
        ],
      },
      {
        id: 'documents-to-html',
        heading: 'Documents to HTML',
        bullets: [
          { term: 'PDF', text: '`pdfjs-dist` running in a local Web Worker. Choose semantic text extraction or full page PNG snapshots with expandable extracted text.' },
          { term: 'DOCX', text: '`mammoth` — emphasizes clean semantic HTML (`h1`–`h6`, `ul`/`ol`, `table`, inline Data URI images) over brittle absolute positioning.' },
          { term: 'ODT', text: '`JSZip` + XML parser mapping `content.xml` headings, paragraphs, lists, tables, links, and `Pictures/` media.' },
          { term: 'EPUB', text: '`JSZip` + OPF spine reader producing a single portable reader document with chapter TOC navigation and inlined images.' },
          { term: 'PPTX', text: '`JSZip` + OOXML slide XML parser extracting slide titles, bullet text, embedded media, and optional speaker notes.' },
          { term: 'XLSX & CSV', text: 'SheetJS (`xlsx`) — exports multi-sheet Excel/ODS workbooks or CSV/TSV files as clean HTML tables.' },
          { term: 'RTF & Markdown & TXT', text: 'Built-in pure-JS RTF tokenizer, `marked` (GFM enabled), and auto-linking plain-text paragraph formatter.' },
        ],
      },
      {
        id: 'images-and-data',
        heading: 'Images, graphics, and structured data',
        bullets: [
          { term: 'HTML to PNG / JPG / JPEG / WebP', text: 'Canvas rasterization via `html-to-image` with configurable dimensions, DPI scale, quality, full-page height, and transparency where supported.' },
          { term: 'HTML to BMP', text: 'Pure JavaScript uncompressed 24-bit Windows BMP binary encoder reading bottom-up BGR pixels directly from Canvas.' },
          { term: 'HTML to AVIF', text: 'Calls `canvas.toBlob("image/avif", quality)` and explicitly verifies the returned MIME type — if your browser falls back to PNG, htmlbench alerts you instead of creating a mislabeled `.avif`.' },
          { term: 'Images to HTML', text: 'Encodes JPG, JPEG, PNG, WebP, and GIF locally as Base64 data URIs (or inline `<svg>` markup) inside a responsive, offline-ready page.' },
          { term: 'JSON, XML, YAML', text: 'Native `JSON.parse`, `DOMParser`, and `js-yaml` generating collapsible `<details>` trees, flat tables for object arrays, or syntax-highlighted source views.' },
        ],
      },
    ],
  },
  {
    slug: 'privacy-and-local-processing',
    title: 'Privacy, zero-server architecture, and offline verification',
    metaTitle: 'Privacy & Local Architecture Guide — htmlbench',
    metaDescription:
      'Verify that htmlbench processes files 100% locally in your browser with no server uploads, no database, no tracking cookies, and ephemeral IndexedDB handoff.',
    eyebrow: 'PRIVACY & SECURITY',
    summary:
      'How static client-side execution keeps confidential HTML, PDFs, Office files, and datasets strictly inside your device memory.',
    readTime: '3 min read',
    dateModified: '2026-12-20',
    sections: [
      {
        id: 'zero-server',
        heading: 'Zero server-side file processing',
        paragraphs: [
          'htmlbench is compiled as a static Astro site containing only HTML, CSS, self-hosted fonts, and modular client-side JavaScript chunks. There is no backend server, no database, no upload API, and no authentication gate.',
          'When you pick or drag a file, the browser reads its bytes locally using the standard File API. Parsing, rendering, encoding, and downloading happen exclusively in RAM inside this tab.',
        ],
      },
      {
        id: 'homepage-handoff',
        heading: 'How homepage file handoff works',
        paragraphs: [
          'If you drop a file on the homepage and choose a matching output format, htmlbench briefly stores that `File` inside your browser’s local IndexedDB store (`htmlbench-handoff`) so the destination converter page can open it immediately without re-selecting. It is deleted automatically as soon as the converter page reads it.',
          'If IndexedDB is disabled in strict private browsing modes, handoff degrades gracefully and you can simply select the file directly on the converter page.',
        ],
      },
      {
        id: 'verify-yourself',
        heading: 'How to verify locally with DevTools',
        bullets: [
          { term: 'Step 1', text: 'Open your browser Developer Tools and switch to the Network tab.' },
          { term: 'Step 2', text: 'Clear the log, then upload any file and run a conversion.' },
          { term: 'Step 3', text: 'Confirm that only static `.js` engine chunks are fetched from the site origin on first run — zero `POST` requests or outgoing payloads contain your file.' },
          { term: 'Step 4', text: 'After a tool’s JavaScript chunk is cached, disconnect from Wi-Fi and run conversions completely offline.' },
        ],
      },
      {
        id: 'external-assets-note',
        heading: 'Note on external links inside uploaded HTML',
        paragraphs: [
          'htmlbench itself never transmits your files. However, if an HTML file you upload explicitly references remote URLs (such as `<img src="https://...">` or an external stylesheet), your browser may try to fetch those remote resources when rendering the isolated preview.',
        ],
        links: [
          { label: 'HTML rendering engine docs', href: '/docs/html-rendering-engine/' },
          { label: 'Privacy summary page', href: '/privacy/' },
        ],
      },
    ],
  },
];

export function getDocGuideBySlug(slug: string): DocGuide | undefined {
  return DOC_GUIDES.find((g) => g.slug === slug);
}
