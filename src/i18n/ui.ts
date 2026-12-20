import type { Locale } from './config';
import type { ConversionCategory } from '../lib/types';

export interface FaqPair {
  q: string;
  a: string;
}

export interface PrivacyCardCopy {
  title: string;
  body: string;
}

export interface UiStrings {
  skipToContent: string;
  siteDescription: string;
  nav: {
    homeLabel: string;
    docs: string;
    converterHome: string;
    htmlToOther: string;
    otherToHtml: string;
    documentation: string;
    privacy: string;
    toggleTheme: string;
    openMenu: string;
    chooseLanguage: string;
  };
  footer: {
    summary: string;
    home: string;
    allTools: string;
    docs: string;
    renderingGuide: string;
    videoGuide: string;
    privacy: string;
    copyright: string;
  };
  home: {
    metaTitle: string;
    metaDescription: string;
    tabHtmlTo: string;
    tabToHtml: string;
    eyebrowAll: string;
    eyebrowToHtml: string;
    h1: string;
    leadAll: string;
    leadToHtml: string;
    dropTitleAll: string;
    dropTitleToHtml: string;
    or: string;
    clickToBrowse: string;
    dropDetectHint: string;
    chipLocal: string;
    chooseOutputFormat: string;
    clear: string;
    opening: string;
    noConverterForExt: string;
    popular: string;
    filterAll: string;
    toolsSuffix: string;
    toolSuffix: string;
    searchPlaceholder: string;
    searchLabel: string;
    emptyTitle: string;
    emptySubtitle: string;
    htmlToEyebrow: string;
    htmlToHeading: string;
    htmlToSub: string;
    toHtmlEyebrow: string;
    toHtmlHeading: string;
    toHtmlSub: string;
    matrixEyebrow: string;
    matrixHeading: string;
    matrixSub: string;
    matrixCols: [string, string, string, string];
    matrixRows: Array<[string, string, string, string]>;
    pillars: [
      { eyebrow: string; title: string; body: string },
      { eyebrow: string; title: string; body: string },
      { eyebrow: string; title: string; body: string },
    ];
    docsCtaPrefix: string;
    docsCtaLink: string;
    faqEyebrow: string;
    faqHeading: string;
    faqs: FaqPair[];
    toLabel: string;
    toHtmlBtn: string;
  };
  categories: Record<ConversionCategory, string>;
  workspace: {
    breadcrumbHome: string;
    localConverterTag: string;
    dropHtmlOrZip: string;
    dropSource: string;
    or: string;
    clickToBrowse: string;
    loadSampleHtml: string;
    localOnlyChip: string;
    selectedFile: string;
    replace: string;
    clear: string;
    retry: string;
    preview: string;
    rendered: string;
    source: string;
    inputPreviewLabel: string;
    inputImagePreviewLabel: string;
    outputTextPreviewLabel: string;
    outputHtmlPreviewLabel: string;
    outputLabelPrefix: string;
    settings: string;
    convertTo: string;
    starting: string;
    pause: string;
    resume: string;
    cancel: string;
    conversionComplete: string;
    download: string;
    copyClipboard: string;
    copied: string;
    cancelled: string;
    inspectingProject: string;
    standaloneHtml: string;
    filesLabel: string;
    entryLabel: string;
    sizeLabel: string;
    largeFileWarning: string;
    unsupportedExtError: string;
    howEyebrow: string;
    howHeading: string;
    techEyebrow: string;
    techHeading: string;
    faqEyebrow: string;
    faqHeading: string;
    relatedHeading: string;
    connectorTo: string;
  };
  docs: {
    metaTitle: string;
    metaDescription: string;
    breadcrumbDocs: string;
    eyebrow: string;
    heading: string;
    lead: string;
    readGuide: string;
    lookingForPrefix: string;
    browseAllTools: string;
    contents: string;
    moreGuides: string;
    updatedLabel: string;
  };
  privacy: {
    metaTitle: string;
    metaDescription: string;
    breadcrumb: string;
    eyebrow: string;
    heading: string;
    lead: string;
    cards: PrivacyCardCopy[];
    ctaPrefix: string;
    ctaLink: string;
  };
  notFound: {
    metaTitle: string;
    metaDescription: string;
    eyebrow: string;
    heading: string;
    lead: string;
    homeBtn: string;
    docsBtn: string;
  };
}

export const UI_STRINGS: Record<Locale, UiStrings> = {
  en: {
    skipToContent: 'Skip to main content',
    siteDescription:
      'Convert HTML files, ZIP projects, PDFs, Office documents, images, and structured data locally in your browser with zero server uploads.',
    nav: {
      homeLabel: 'htmlbench home',
      docs: 'Docs',
      converterHome: 'Converter home',
      htmlToOther: 'HTML to other formats',
      otherToHtml: 'Other formats to HTML',
      documentation: 'Documentation',
      privacy: 'Privacy & local processing',
      toggleTheme: 'Toggle light and dark theme',
      openMenu: 'Open navigation menu',
      chooseLanguage: 'Choose language',
    },
    footer: {
      summary:
        '38 client-side converters for HTML, ZIP projects, documents, images, animations, and structured data. Every conversion runs locally in your browser.',
      home: 'Home',
      allTools: 'All conversion tools',
      docs: 'Documentation',
      renderingGuide: 'HTML rendering engine',
      videoGuide: 'Video & animation rendering',
      privacy: 'Privacy & local processing',
      copyright: '© 2026 htmlbench. Zero server uploads.',
    },
    home: {
      metaTitle: 'htmlbench — Convert HTML Files & Documents Locally in Your Browser',
      metaDescription:
        'Convert HTML and ZIP projects into PDF, DOCX, images, MP4, WebM, and GIF — or convert documents, images, and data back into clean HTML. Zero server uploads.',
      tabHtmlTo: 'HTML to other',
      tabToHtml: 'Other to HTML',
      eyebrowAll: '38 CLIENT-SIDE TOOLS · ZERO UPLOADS',
      eyebrowToHtml: '19 CLIENT-SIDE TOOLS · TO HTML',
      h1: 'Convert HTML files locally',
      leadAll:
        'Turn HTML or ZIP projects into PDF, DOCX, images, MP4, WebM, and GIF — or convert files back to HTML. Everything stays on your device.',
      leadToHtml:
        'Convert PDFs, Office files, images, and structured data into clean, portable HTML right inside your browser.',
      dropTitleAll: 'Drop an HTML file, ZIP project, or document',
      dropTitleToHtml: 'Drop a PDF, DOCX, image, or data file',
      or: 'or',
      clickToBrowse: 'click to browse',
      dropDetectHint: 'to detect matching converters automatically',
      chipLocal: '100% local',
      chooseOutputFormat: 'Choose output format',
      clear: 'Clear',
      opening: 'Opening…',
      noConverterForExt:
        'No converter supports ".{ext}" yet. Try HTML, ZIP, PDF, DOCX, Markdown, XLSX, CSV, PPTX, ODT, EPUB, RTF, SVG, PNG, JPG, WebP, GIF, JSON, XML, or YAML.',
      popular: 'Popular:',
      filterAll: 'All tools',
      toolsSuffix: 'tools',
      toolSuffix: 'tool',
      searchPlaceholder: 'Search tools (pdf, mp4, json)',
      searchLabel: 'Search conversion tools',
      emptyTitle: 'No matching converters found.',
      emptySubtitle: 'Try searching by file extension like pdf, docx, webp, or json.',
      htmlToEyebrow: 'EXPORT FROM HTML',
      htmlToHeading: 'HTML to other formats',
      htmlToSub:
        'Accepts standalone HTML files or ZIP projects with linked CSS, JS, images, and local fonts.',
      toHtmlEyebrow: 'CONVERT TO HTML',
      toHtmlHeading: 'Other formats to HTML',
      toHtmlSub: 'Generate portable, self-contained HTML documents with embedded local assets.',
      matrixEyebrow: 'FORMAT OVERVIEW',
      matrixHeading: 'Supported formats and local engines',
      matrixSub: 'Every tool loads its conversion engine on demand inside your browser tab.',
      matrixCols: ['Category', 'Formats', 'Client-side engine', 'Server uploads'],
      matrixRows: [
        ['HTML to documents', 'PDF, DOCX, Markdown, RTF, TXT', 'jsPDF, docx, Turndown, built-in RTF/DOM', 'None'],
        ['HTML to images', 'PNG, JPG, JPEG, WebP, SVG, BMP, AVIF', 'html-to-image, Canvas, pure JS BMP', 'None'],
        ['HTML to video', 'MP4, WebM, GIF, APNG', 'WebCodecs, mp4/webm-muxer, gifenc, UPNG', 'None'],
        ['Documents to HTML', 'PDF, DOCX, ODT, EPUB, PPTX, XLSX, CSV, MD, RTF, TXT', 'PDF.js, Mammoth, JSZip, SheetJS, Marked', 'None'],
        ['Images & data to HTML', 'SVG, PNG, JPG, JPEG, WebP, GIF, JSON, XML, YAML', 'File API data URIs, DOMParser, js-yaml', 'None'],
      ],
      pillars: [
        {
          eyebrow: 'PRIVACY',
          title: 'Zero server uploads',
          body: 'Every parser, renderer, and encoder runs in this browser tab. Files stay in local memory and are never transmitted over the network.',
        },
        {
          eyebrow: 'PERFORMANCE',
          title: 'On-demand engines',
          body: 'Libraries like PDF.js, Mammoth, SheetJS, jsPDF, and WebCodecs muxers load dynamically only when you open the matching tool.',
        },
        {
          eyebrow: 'TRANSPARENCY',
          title: 'Honest format support',
          body: 'Hardware-dependent formats like H.264 MP4 and AVIF verify real browser support instead of saving fake or mislabeled files.',
        },
      ],
      docsCtaPrefix:
        'Want technical details on ZIP path resolution, virtual clock video capture, or supported libraries?',
      docsCtaLink: 'Read the documentation',
      faqEyebrow: 'FREQUENTLY ASKED',
      faqHeading: 'Common questions',
      faqs: [
        {
          q: 'Are my HTML files, PDFs, or ZIP archives uploaded to any server?',
          a: 'No. htmlbench is a static site with zero backend processing. Files are read into browser RAM via the File API, converted locally using JavaScript and Web APIs, and downloaded directly from your device.',
        },
        {
          q: 'Can I convert a complete website folder with CSS, JS, images, and fonts?',
          a: 'Yes. Zip the folder and drop the `.zip` archive into any HTML-to-format converter. htmlbench detects `index.html`, resolves relative stylesheets, scripts, `@import`, `url()`, images, and SVG references locally into data URIs, and warns if any referenced file is missing.',
        },
        {
          q: 'How does HTML to MP4 / WebM render animations without dropping frames?',
          a: 'By default, the video engine runs a deterministic virtual clock inside an isolated frame. It pauses CSS/Web Animations and SVG SMIL timelines, virtualizes `requestAnimationFrame` and `performance.now()`, and encodes one frame at a time via WebCodecs and MP4/WebM muxers.',
        },
        {
          q: 'Why do MP4 or AVIF occasionally report unsupported on some browsers?',
          a: 'Those two formats rely on native browser hardware/software encoders (WebCodecs H.264 for MP4, native `canvas.toBlob("image/avif")` for AVIF). Instead of outputting a mislabeled or fake file, htmlbench verifies encoder support and suggests WebM, GIF, WebP, or PNG when unavailable.',
        },
        {
          q: 'Does htmlbench work offline after loading?',
          a: 'Yes. Once a converter’s JavaScript engine chunk has been fetched from the site origin, you can disconnect from the internet and continue converting files locally.',
        },
        {
          q: 'Is there a file size limit?',
          a: 'There is no artificial server upload cap. Limits depend strictly on your device RAM and browser Canvas buffer limits (full-page image exports cap height at 16,000 px, and files over 50 MB show a memory heads-up).',
        },
      ],
      toLabel: 'To {target}',
      toHtmlBtn: 'To HTML',
    },
    categories: {
      Documents: 'Documents',
      Images: 'Images',
      'Video & animation': 'Video & animation',
      Other: 'Other',
      'Images & graphics': 'Images & graphics',
      'Code & data': 'Code & data',
    },
    workspace: {
      breadcrumbHome: 'Home',
      localConverterTag: 'LOCAL CONVERTER',
      dropHtmlOrZip: 'Drop an HTML file or ZIP project here',
      dropSource: 'Drop a {source} file here',
      or: 'or',
      clickToBrowse: 'click to browse',
      loadSampleHtml: 'load sample HTML',
      localOnlyChip: 'local only',
      selectedFile: 'Selected file',
      replace: 'Replace',
      clear: 'Clear',
      retry: 'Retry',
      preview: 'Preview',
      rendered: 'Rendered',
      source: 'Source',
      inputPreviewLabel: 'Input HTML preview (isolated frame)',
      inputImagePreviewLabel: 'Input image preview',
      outputTextPreviewLabel: 'Output text preview',
      outputHtmlPreviewLabel: 'Converted HTML preview',
      outputLabelPrefix: 'Output {target} preview',
      settings: 'Settings',
      convertTo: 'Convert to {target}',
      starting: 'Starting…',
      pause: 'Pause',
      resume: 'Resume',
      cancel: 'Cancel',
      conversionComplete: 'Conversion complete',
      download: 'Download {target}',
      copyClipboard: 'Copy text to clipboard',
      copied: 'Copied',
      cancelled: 'Conversion cancelled.',
      inspectingProject: 'Inspecting project…',
      standaloneHtml: 'standalone HTML',
      filesLabel: 'files',
      entryLabel: 'entry',
      sizeLabel: 'Size',
      largeFileWarning:
        'Large file ({size}). Browser memory limits may apply on mobile or low-powered devices.',
      unsupportedExtError: '".{ext}" is not supported by {name}. Expected: {expected}.',
      howEyebrow: 'HOW TO CONVERT',
      howHeading: 'How to use {name}',
      techEyebrow: 'TECHNICAL DETAILS',
      techHeading: 'Engine notes & limitations',
      faqEyebrow: 'FREQUENTLY ASKED',
      faqHeading: '{name} questions',
      relatedHeading: 'Related conversions',
      connectorTo: 'to',
    },
    docs: {
      metaTitle: 'Documentation & Technical Guides — htmlbench',
      metaDescription:
        'Read technical documentation on htmlbench’s client-side HTML/ZIP rendering engine, virtual clock video capture, supported libraries, and zero-server privacy.',
      breadcrumbDocs: 'Docs',
      eyebrow: 'DOCUMENTATION',
      heading: 'Guides and engine reference',
      lead: 'Clear technical documentation explaining how every htmlbench converter works locally inside your browser — from ZIP asset bundling to frame-accurate video rendering.',
      readGuide: 'Read guide',
      lookingForPrefix: 'Looking for a specific converter?',
      browseAllTools: 'Browse all 38 tools',
      contents: 'CONTENTS',
      moreGuides: 'MORE GUIDES',
      updatedLabel: 'Updated',
    },
    privacy: {
      metaTitle: 'Privacy & Local Processing — htmlbench',
      metaDescription:
        'Learn how htmlbench processes HTML, ZIP projects, PDFs, Office files, images, and data 100% locally in your browser with zero server uploads.',
      breadcrumb: 'Privacy',
      eyebrow: 'PRIVACY & ARCHITECTURE',
      heading: 'Privacy and local processing',
      lead: 'htmlbench is a static Astro application. There is no backend server, no database, no upload endpoint, and no file storage outside your own device.',
      cards: [
        {
          title: 'How files are handled',
          body: 'When you select or drop a file, the browser reads it locally using the File API into RAM. Dropping a file on the homepage temporarily hands it off via your browser’s local IndexedDB storage (`htmlbench-handoff`) and deletes it immediately once loaded on the converter page.',
        },
        {
          title: 'Isolated HTML preview and rendering',
          body: 'ZIP projects are unpacked in memory with JSZip. Relative stylesheets, scripts, images, SVG references, and CSS `url()` entries are resolved locally into data URIs and rendered inside a sandboxed iframe. External network requests inside your HTML files are not initiated by htmlbench itself.',
        },
        {
          title: 'Verify it yourself',
          body: 'Open your browser’s DevTools Network tab while uploading and converting a file. You will see zero POST requests or outgoing payloads containing your file data. Once a converter’s library chunk has loaded, you can disconnect from the internet and keep converting offline.',
        },
        {
          title: 'Browser codec limits',
          body: 'PDF, DOCX, RTF, TXT, Markdown, ODT, EPUB, XLSX, CSV, PPTX, PNG, JPG, WebP, SVG, BMP, GIF, APNG, ZIP, Data URI, Base64, JSON, XML, and YAML run across modern desktop browsers. MP4 video uses WebCodecs H.264 encoding, and AVIF uses the browser’s native canvas encoder. When unavailable, htmlbench reports it honestly instead of creating a mislabeled file.',
        },
      ],
      ctaPrefix: 'Explore technical details in the',
      ctaLink: 'documentation hub',
    },
    notFound: {
      metaTitle: 'Page not found — htmlbench',
      metaDescription:
        'The page you requested could not be found. Browse all 38 client-side HTML converters and documentation.',
      eyebrow: 'ERROR 404',
      heading: 'Page not found',
      lead: 'That URL does not match any converter or guide. Head back to the main workbench or browse the documentation.',
      homeBtn: 'Open converter home',
      docsBtn: 'Browse docs',
    },
  },

  // =========================================================================
  // ESPAÑOL (es)
  // =========================================================================
  es: {
    skipToContent: 'Saltar al contenido principal',
    siteDescription:
      'Convierte archivos HTML, proyectos ZIP, PDF, documentos de Office, imágenes y datos estructurados localmente en tu navegador sin subir archivos a ningún servidor.',
    nav: {
      homeLabel: 'Inicio de htmlbench',
      docs: 'Docs',
      converterHome: 'Inicio del conversor',
      htmlToOther: 'HTML a otros formatos',
      otherToHtml: 'Otros formatos a HTML',
      documentation: 'Documentación',
      privacy: 'Privacidad y proceso local',
      toggleTheme: 'Cambiar tema claro u oscuro',
      openMenu: 'Abrir menú de navegación',
      chooseLanguage: 'Elegir idioma',
    },
    footer: {
      summary:
        '38 conversores del lado del cliente para HTML, proyectos ZIP, documentos, imágenes, animaciones y datos. Todo se procesa localmente en tu navegador.',
      home: 'Inicio',
      allTools: 'Todas las herramientas',
      docs: 'Documentación',
      renderingGuide: 'Motor de renderizado HTML',
      videoGuide: 'Renderizado de vídeo y animación',
      privacy: 'Privacidad y proceso local',
      copyright: '© 2026 htmlbench. Cero subidas al servidor.',
    },
    home: {
      metaTitle: 'htmlbench — Convierte archivos HTML y documentos localmente',
      metaDescription:
        'Convierte HTML y proyectos ZIP a PDF, DOCX, imágenes, MP4, WebM y GIF — o transforma documentos, imágenes y datos en HTML limpio directamente en tu navegador.',
      tabHtmlTo: 'HTML a otros',
      tabToHtml: 'Otros a HTML',
      eyebrowAll: '38 HERRAMIENTAS LOCALES · CERO SUBIDAS',
      eyebrowToHtml: '19 HERRAMIENTAS LOCALES · A HTML',
      h1: 'Convierte archivos HTML localmente',
      leadAll:
        'Transforma HTML o proyectos ZIP en PDF, DOCX, imágenes, MP4, WebM y GIF — o convierte archivos a HTML. Todo permanece en tu dispositivo.',
      leadToHtml:
        'Convierte PDF, documentos Office, imágenes y datos estructurados en HTML limpio y portátil directamente en tu navegador.',
      dropTitleAll: 'Suelta un archivo HTML, proyecto ZIP o documento',
      dropTitleToHtml: 'Suelta un archivo PDF, DOCX, imagen o datos',
      or: 'o',
      clickToBrowse: 'haz clic para explorar',
      dropDetectHint: 'para detectar los conversores compatibles automáticamente',
      chipLocal: '100% local',
      chooseOutputFormat: 'Elige el formato de salida',
      clear: 'Limpiar',
      opening: 'Abriendo…',
      noConverterForExt:
        'Aún no hay conversor para ".{ext}". Prueba HTML, ZIP, PDF, DOCX, Markdown, XLSX, CSV, PPTX, ODT, EPUB, RTF, SVG, PNG, JPG, WebP, GIF, JSON, XML o YAML.',
      popular: 'Populares:',
      filterAll: 'Todas',
      toolsSuffix: 'herramientas',
      toolSuffix: 'herramienta',
      searchPlaceholder: 'Buscar (pdf, mp4, json)',
      searchLabel: 'Buscar herramientas de conversión',
      emptyTitle: 'No se encontraron conversores.',
      emptySubtitle: 'Prueba buscando por extensión como pdf, docx, webp o json.',
      htmlToEyebrow: 'EXPORTAR DESDE HTML',
      htmlToHeading: 'HTML a otros formatos',
      htmlToSub:
        'Acepta archivos HTML independientes o proyectos ZIP con CSS, JS, imágenes y fuentes locales.',
      toHtmlEyebrow: 'CONVERTIR A HTML',
      toHtmlHeading: 'Otros formatos a HTML',
      toHtmlSub: 'Genera documentos HTML portátiles y autónomos con recursos locales incrustados.',
      matrixEyebrow: 'RESUMEN DE FORMATOS',
      matrixHeading: 'Formatos compatibles y motores locales',
      matrixSub: 'Cada herramienta carga su motor bajo demanda dentro de la pestaña de tu navegador.',
      matrixCols: ['Categoría', 'Formatos', 'Motor en cliente', 'Subidas'],
      matrixRows: [
        ['HTML a documentos', 'PDF, DOCX, Markdown, RTF, TXT', 'jsPDF, docx, Turndown, RTF/DOM propio', 'Ninguna'],
        ['HTML a imágenes', 'PNG, JPG, JPEG, WebP, SVG, BMP, AVIF', 'html-to-image, Canvas, BMP en JS', 'Ninguna'],
        ['HTML a vídeo', 'MP4, WebM, GIF, APNG', 'WebCodecs, mp4/webm-muxer, gifenc, UPNG', 'Ninguna'],
        ['Documentos a HTML', 'PDF, DOCX, ODT, EPUB, PPTX, XLSX, CSV, MD, RTF, TXT', 'PDF.js, Mammoth, JSZip, SheetJS, Marked', 'Ninguna'],
        ['Imágenes y datos a HTML', 'SVG, PNG, JPG, JPEG, WebP, GIF, JSON, XML, YAML', 'Data URIs File API, DOMParser, js-yaml', 'Ninguna'],
      ],
      pillars: [
        {
          eyebrow: 'PRIVACIDAD',
          title: 'Sin subidas al servidor',
          body: 'Cada analizador, renderizador y codificador se ejecuta en tu navegador. Los archivos permanecen en memoria local y nunca salen de tu equipo.',
        },
        {
          eyebrow: 'RENDIMIENTO',
          title: 'Motores bajo demanda',
          body: 'Bibliotecas como PDF.js, Mammoth, SheetJS, jsPDF y WebCodecs se cargan dinámicamente solo cuando abres la herramienta correspondiente.',
        },
        {
          eyebrow: 'TRANSPARENCIA',
          title: 'Soporte honesto',
          body: 'Los formatos dependientes del hardware (H.264 MP4 y AVIF) comprueban el soporte real del navegador en lugar de generar archivos falsos.',
        },
      ],
      docsCtaPrefix: '¿Quieres detalles técnicos sobre rutas ZIP, vídeo con reloj virtual o bibliotecas?',
      docsCtaLink: 'Leer la documentación',
      faqEyebrow: 'PREGUNTAS FRECUENTES',
      faqHeading: 'Dudas habituales',
      faqs: [
        {
          q: '¿Se suben mis archivos HTML, PDF o ZIP a algún servidor?',
          a: 'No. htmlbench es un sitio estático sin backend. Los archivos se leen en memoria RAM mediante File API, se convierten con JavaScript y se descargan directamente desde tu dispositivo.',
        },
        {
          q: '¿Puedo convertir una carpeta web completa con CSS, JS, imágenes y fuentes?',
          a: 'Sí. Comprime la carpeta en `.zip` y súbela a cualquier conversor de HTML. htmlbench localiza `index.html`, resuelve rutas relativas, `@import` y `url()` como data URIs y avisa si falta algún recurso.',
        },
        {
          q: '¿Cómo renderiza animaciones en MP4 o WebM sin perder fotogramas?',
          a: 'En modo reloj virtual, pausa animaciones CSS/Web y SVG SMIL, virtualiza `requestAnimationFrame` y `performance.now()`, y codifica fotograma a fotograma con WebCodecs y multiplexores MP4/WebM.',
        },
        {
          q: '¿Por qué MP4 o AVIF pueden aparecer como no compatibles en algunos navegadores?',
          a: 'Dependen de codificadores nativos del navegador (WebCodecs H.264 y `canvas.toBlob("image/avif")`). htmlbench valida el soporte real y recomienda WebM, GIF, WebP o PNG si no está disponible.',
        },
        {
          q: '¿Funciona sin conexión una vez cargado?',
          a: 'Sí. Cuando el módulo JavaScript de una herramienta se ha descargado, puedes desconectarte y seguir convirtiendo archivos localmente.',
        },
        {
          q: '¿Existe un límite de tamaño de archivo?',
          a: 'No hay límites de servidor. El límite depende de la RAM de tu equipo y del tamaño máximo de Canvas (las capturas de página completa limitan la altura a 16.000 px).',
        },
      ],
      toLabel: 'A {target}',
      toHtmlBtn: 'A HTML',
    },
    categories: {
      Documents: 'Documentos',
      Images: 'Imágenes',
      'Video & animation': 'Vídeo y animación',
      Other: 'Otros',
      'Images & graphics': 'Imágenes y gráficos',
      'Code & data': 'Código y datos',
    },
    workspace: {
      breadcrumbHome: 'Inicio',
      localConverterTag: 'CONVERSOR LOCAL',
      dropHtmlOrZip: 'Suelta un archivo HTML o proyecto ZIP aquí',
      dropSource: 'Suelta un archivo {source} aquí',
      or: 'o',
      clickToBrowse: 'haz clic para explorar',
      loadSampleHtml: 'cargar HTML de ejemplo',
      localOnlyChip: 'solo local',
      selectedFile: 'Archivo seleccionado',
      replace: 'Reemplazar',
      clear: 'Limpiar',
      retry: 'Reintentar',
      preview: 'Vista previa',
      rendered: 'Renderizado',
      source: 'Código',
      inputPreviewLabel: 'Vista previa HTML de entrada (marco aislado)',
      inputImagePreviewLabel: 'Vista previa de imagen de entrada',
      outputTextPreviewLabel: 'Vista previa del texto de salida',
      outputHtmlPreviewLabel: 'Vista previa HTML convertida',
      outputLabelPrefix: 'Vista previa {target}',
      settings: 'Ajustes',
      convertTo: 'Convertir a {target}',
      starting: 'Iniciando…',
      pause: 'Pausar',
      resume: 'Reanudar',
      cancel: 'Cancelar',
      conversionComplete: 'Conversión completada',
      download: 'Descargar {target}',
      copyClipboard: 'Copiar texto al portapapeles',
      copied: 'Copiado',
      cancelled: 'Conversión cancelada.',
      inspectingProject: 'Analizando proyecto…',
      standaloneHtml: 'HTML independiente',
      filesLabel: 'archivos',
      entryLabel: 'entrada',
      sizeLabel: 'Tamaño',
      largeFileWarning:
        'Archivo grande ({size}). Pueden aplicarse límites de memoria en móviles o equipos con poca RAM.',
      unsupportedExtError: '".{ext}" no es compatible con {name}. Se esperaba: {expected}.',
      howEyebrow: 'CÓMO CONVERTIR',
      howHeading: 'Cómo usar {name}',
      techEyebrow: 'DETALLES TÉCNICOS',
      techHeading: 'Notas del motor y límites',
      faqEyebrow: 'PREGUNTAS FRECUENTES',
      faqHeading: 'Dudas sobre {name}',
      relatedHeading: 'Conversiones relacionadas',
      connectorTo: 'a',
    },
    docs: {
      metaTitle: 'Documentación y guías técnicas — htmlbench',
      metaDescription:
        'Documentación técnica sobre el motor local HTML/ZIP, renderizado de vídeo con reloj virtual, bibliotecas compatibles y privacidad sin servidor.',
      breadcrumbDocs: 'Docs',
      eyebrow: 'DOCUMENTACIÓN',
      heading: 'Guías y referencia del motor',
      lead: 'Explicaciones claras sobre cómo funciona cada conversor localmente en tu navegador, desde el empaquetado ZIP hasta la exportación de vídeo.',
      readGuide: 'Leer guía',
      lookingForPrefix: '¿Buscas un conversor concreto?',
      browseAllTools: 'Ver las 38 herramientas',
      contents: 'CONTENIDO',
      moreGuides: 'MÁS GUÍAS',
      updatedLabel: 'Actualizado',
    },
    privacy: {
      metaTitle: 'Privacidad y procesamiento local — htmlbench',
      metaDescription:
        'Descubre cómo htmlbench procesa archivos HTML, ZIP, PDF, Office, imágenes y datos al 100% en tu navegador sin subir nada a servidores.',
      breadcrumb: 'Privacidad',
      eyebrow: 'PRIVACIDAD Y ARQUITECTURA',
      heading: 'Privacidad y procesamiento local',
      lead: 'htmlbench es una aplicación estática en Astro. No existe servidor backend, base de datos ni almacenamiento externo.',
      cards: [
        {
          title: 'Cómo se gestionan los archivos',
          body: 'Al elegir o soltar un archivo, el navegador lo lee en memoria RAM mediante File API. El traspaso desde la portada usa IndexedDB local (`htmlbench-handoff`) y borra el archivo al cargarlo en la herramienta.',
        },
        {
          title: 'Vista previa HTML aislada',
          body: 'Los archivos ZIP se descomprimen en memoria con JSZip. Las hojas CSS, scripts, imágenes y reglas `url()` relativas se incrustan como data URIs dentro de un iframe aislado.',
        },
        {
          title: 'Compruébalo tú mismo',
          body: 'Abre la pestaña Red de las herramientas de desarrollo mientras conviertes un archivo: verás cero peticiones POST con tus datos.',
        },
        {
          title: 'Límites de códecs del navegador',
          body: 'MP4 usa WebCodecs H.264 y AVIF usa el codificador Canvas nativo. Si tu navegador no los ofrece, htmlbench lo informa con honestidad en lugar de simular el formato.',
        },
      ],
      ctaPrefix: 'Consulta más detalles técnicos en el',
      ctaLink: 'centro de documentación',
    },
    notFound: {
      metaTitle: 'Página no encontrada — htmlbench',
      metaDescription: 'La página solicitada no existe. Explora los 38 conversores locales de htmlbench.',
      eyebrow: 'ERROR 404',
      heading: 'Página no encontrada',
      lead: 'Esa URL no coincide con ningún conversor ni guía. Vuelve al inicio o explora la documentación.',
      homeBtn: 'Ir al conversor',
      docsBtn: 'Ver documentación',
    },
  },

  // =========================================================================
  // 日本語 (ja)
  // =========================================================================
  ja: {
    skipToContent: 'メインコンテンツへスキップ',
    siteDescription:
      'HTMLファイル、ZIPプロジェクト、PDF、Office文書、画像、構造化データをサーバー送信なしでブラウザ内だけでローカル変換できます。',
    nav: {
      homeLabel: 'htmlbench ホーム',
      docs: 'ドキュメント',
      converterHome: '変換ツール一覧',
      htmlToOther: 'HTMLから他形式へ',
      otherToHtml: '他形式からHTMLへ',
      documentation: '技術ドキュメント',
      privacy: 'プライバシーとローカル処理',
      toggleTheme: 'ライト／ダークテーマを切り替え',
      openMenu: 'ナビゲーションメニューを開く',
      chooseLanguage: '言語を選択',
    },
    footer: {
      summary:
        'HTML、ZIPプロジェクト、文書、画像、アニメーション、データ向けの38種類のクライアントサイド変換ツール。すべての処理はお使いのブラウザ内で完結します。',
      home: 'ホーム',
      allTools: 'すべての変換ツール',
      docs: 'ドキュメント',
      renderingGuide: 'HTMLレンダリングエンジン',
      videoGuide: '動画・アニメーション変換',
      privacy: 'プライバシーとローカル処理',
      copyright: '© 2026 htmlbench. サーバーアップロードなし。',
    },
    home: {
      metaTitle: 'htmlbench — HTML・文書をブラウザ内でローカル変換',
      metaDescription:
        'HTMLやZIPプロジェクトをPDF、DOCX、画像、MP4、WebM、GIFへ変換。PDF、Office、画像、データからHTMLへの変換もサーバー送信ゼロで完結します。',
      tabHtmlTo: 'HTMLから変換',
      tabToHtml: 'HTMLへ変換',
      eyebrowAll: '38のローカル変換ツール · 送信ゼロ',
      eyebrowToHtml: '19のローカル変換ツール · HTMLへ',
      h1: 'HTMLファイルをローカル変換',
      leadAll:
        'HTMLやZIPプロジェクトをPDF、DOCX、画像、MP4、WebM、GIFへ変換。他形式からHTMLへの変換もすべて端末内で完結します。',
      leadToHtml:
        'PDF、Office文書、画像、構造化データを、外部送信なしでクリーンなHTMLに変換します。',
      dropTitleAll: 'HTML・ZIPプロジェクト・文書をドロップ',
      dropTitleToHtml: 'PDF・DOCX・画像・データファイルをドロップ',
      or: 'または',
      clickToBrowse: 'ファイルを選択',
      dropDetectHint: 'して対応する変換ツールを自動表示',
      chipLocal: '100%ローカル',
      chooseOutputFormat: '出力形式を選択',
      clear: 'クリア',
      opening: '開いています…',
      noConverterForExt:
        '「.{ext}」に対応するツールはまだありません。HTML、ZIP、PDF、DOCX、Markdown、XLSX、CSV、PPTX、ODT、EPUB、RTF、SVG、PNG、JPG、WebP、GIF、JSON、XML、YAMLをお試しください。',
      popular: 'よく使われるツール:',
      filterAll: 'すべて',
      toolsSuffix: 'ツール',
      toolSuffix: 'ツール',
      searchPlaceholder: 'ツールを検索 (pdf, mp4, json)',
      searchLabel: '変換ツールを検索',
      emptyTitle: '一致する変換ツールが見つかりません。',
      emptySubtitle: 'pdf、docx、webp、json などの拡張子で検索してみてください。',
      htmlToEyebrow: 'HTMLから書き出し',
      htmlToHeading: 'HTMLから他形式へ',
      htmlToSub: '単体のHTMLファイル、またはCSS・JS・画像・ローカルフォントを含むZIPプロジェクトに対応。',
      toHtmlEyebrow: 'HTMLへ変換',
      toHtmlHeading: '他形式からHTMLへ',
      toHtmlSub: 'ローカル資産を埋め込んだ単一ファイルで持ち運べるHTMLを生成します。',
      matrixEyebrow: '対応形式一覧',
      matrixHeading: '対応フォーマットとローカルエンジン',
      matrixSub: '各ツールは必要な変換ライブラリのみをオンデマンドで読み込みます。',
      matrixCols: ['カテゴリ', '対応形式', 'ブラウザ内エンジン', 'サーバー送信'],
      matrixRows: [
        ['HTMLから文書', 'PDF, DOCX, Markdown, RTF, TXT', 'jsPDF, docx, Turndown, 内蔵RTF/DOM', 'なし'],
        ['HTMLから画像', 'PNG, JPG, JPEG, WebP, SVG, BMP, AVIF', 'html-to-image, Canvas, 純JS BMP', 'なし'],
        ['HTMLから動画', 'MP4, WebM, GIF, APNG', 'WebCodecs, mp4/webm-muxer, gifenc, UPNG', 'なし'],
        ['文書からHTML', 'PDF, DOCX, ODT, EPUB, PPTX, XLSX, CSV, MD, RTF, TXT', 'PDF.js, Mammoth, JSZip, SheetJS, Marked', 'なし'],
        ['画像・データからHTML', 'SVG, PNG, JPG, JPEG, WebP, GIF, JSON, XML, YAML', 'File API Data URI, DOMParser, js-yaml', 'なし'],
      ],
      pillars: [
        {
          eyebrow: 'プライバシー',
          title: 'サーバー送信ゼロ',
          body: 'すべての解析・描画・エンコードはこのブラウザタブ内で実行され、ファイルは外部に一切送信されません。',
        },
        {
          eyebrow: 'パフォーマンス',
          title: 'オンデマンド読込',
          body: 'PDF.js、Mammoth、SheetJS、jsPDF、WebCodecsなどの重いライブラリは、該当ツール使用時のみ動的に読み込みます。',
        },
        {
          eyebrow: '誠実な設計',
          title: '正確な形式検証',
          body: 'H.264 MP4やAVIFのようにブラウザ依存の形式は実際のエンコーダー対応を確認し、偽装ファイルを出力しません。',
        },
      ],
      docsCtaPrefix: 'ZIPのパス解決、仮想クロック動画描画、使用ライブラリの詳細は',
      docsCtaLink: '技術ドキュメントを読む',
      faqEyebrow: 'よくある質問',
      faqHeading: 'FAQ',
      faqs: [
        {
          q: 'HTML・PDF・ZIPファイルはサーバーにアップロードされますか？',
          a: 'いいえ。htmlbenchはバックエンドを持たない静的サイトです。File APIでメモリ上に読み込み、JavaScriptとWeb APIのみでローカル変換して直接ダウンロードします。',
        },
        {
          q: 'CSSやJS、画像、フォントを含むWebサイト一式を変換できますか？',
          a: 'はい。フォルダを`.zip`にまとめてドロップしてください。`index.html`を検出し、相対パスや`@import`、`url()`、画像をData URIとしてローカル結合します。',
        },
        {
          q: 'MP4やWebMでコマ落ちせずにアニメーションを書き出す仕組みは？',
          a: '仮想クロックモードでCSS/WebアニメーションとSVG SMILを一時停止し、`requestAnimationFrame`と`performance.now()`を制御して1フレームずつ確実にWebCodecsへ渡します。',
        },
        {
          q: 'MP4やAVIFが一部のブラウザで非対応と表示される理由は？',
          a: 'ブラウザ標準のハードウェア／ソフトウェアエンコーダー（WebCodecs H.264 / `canvas.toBlob("image/avif")`）に依存するためです。非対応時は誤ったファイルを生成せず、WebM・GIF・WebP・PNGを案内します。',
        },
        {
          q: '読み込み後はオフラインでも動作しますか？',
          a: 'はい。一度変換エンジンのJSチャンクを取得した後は、インターネット接続なしでもローカル変換できます。',
        },
        {
          q: 'ファイルサイズの上限はありますか？',
          a: 'サーバー側の制限はありません。お使いの端末メモリとCanvas上限（フルページ画像出力は高さ16,000pxまで）のみに依存します。',
        },
      ],
      toLabel: '{target}へ変換',
      toHtmlBtn: 'HTMLへ変換',
    },
    categories: {
      Documents: 'ドキュメント',
      Images: '画像',
      'Video & animation': '動画・アニメーション',
      Other: 'その他',
      'Images & graphics': '画像・グラフィック',
      'Code & data': 'コード・データ',
    },
    workspace: {
      breadcrumbHome: 'ホーム',
      localConverterTag: 'ローカル変換',
      dropHtmlOrZip: 'HTMLファイルまたはZIPプロジェクトをドロップ',
      dropSource: '{source}ファイルをここにドロップ',
      or: 'または',
      clickToBrowse: 'ファイルを選択',
      loadSampleHtml: 'サンプルHTMLを読み込む',
      localOnlyChip: 'ローカルのみ',
      selectedFile: '選択中のファイル',
      replace: '差し替え',
      clear: 'クリア',
      retry: '再試行',
      preview: 'プレビュー',
      rendered: '描画',
      source: 'ソース',
      inputPreviewLabel: '入力HTMLプレビュー（隔離フレーム）',
      inputImagePreviewLabel: '入力画像プレビュー',
      outputTextPreviewLabel: '出力テキストプレビュー',
      outputHtmlPreviewLabel: '変換後HTMLプレビュー',
      outputLabelPrefix: '{target}出力プレビュー',
      settings: '設定',
      convertTo: '{target}に変換',
      starting: '開始中…',
      pause: '一時停止',
      resume: '再開',
      cancel: 'キャンセル',
      conversionComplete: '変換完了',
      download: '{target}をダウンロード',
      copyClipboard: 'クリップボードにコピー',
      copied: 'コピーしました',
      cancelled: '変換をキャンセルしました。',
      inspectingProject: 'プロジェクトを解析中…',
      standaloneHtml: '単体HTML',
      filesLabel: 'ファイル',
      entryLabel: 'エントリー',
      sizeLabel: 'サイズ',
      largeFileWarning:
        '大容量ファイル（{size}）です。モバイルやメモリが少ない環境では制限がかかる場合があります。',
      unsupportedExtError: '「.{ext}」は{name}で非対応です。対応形式: {expected}',
      howEyebrow: '使い方',
      howHeading: '{name}の手順',
      techEyebrow: '技術詳細',
      techHeading: 'エンジン仕様と制限事項',
      faqEyebrow: 'よくある質問',
      faqHeading: '{name}に関するFAQ',
      relatedHeading: '関連する変換ツール',
      connectorTo: '→',
    },
    docs: {
      metaTitle: '技術ドキュメント・ガイド — htmlbench',
      metaDescription:
        'HTML/ZIPレンダリングエンジン、仮想クロック動画書き出し、使用ライブラリ、サーバーレスプライバシーに関する公式ガイド。',
      breadcrumbDocs: 'ドキュメント',
      eyebrow: 'ドキュメント',
      heading: 'ガイドとエンジンリファレンス',
      lead: 'ZIPバンドルからフレーム単位の動画変換まで、すべての変換がブラウザ内で動作する仕組みを詳しく解説します。',
      readGuide: 'ガイドを読む',
      lookingForPrefix: '特定のツールをお探しですか？',
      browseAllTools: '全38ツールを見る',
      contents: '目次',
      moreGuides: 'その他のガイド',
      updatedLabel: '更新日',
    },
    privacy: {
      metaTitle: 'プライバシーとローカル処理 — htmlbench',
      metaDescription:
        'htmlbenchがHTML、ZIP、PDF、Office、画像、データをサーバー送信ゼロで端末内処理する仕組みを説明します。',
      breadcrumb: 'プライバシー',
      eyebrow: 'プライバシーと設計',
      heading: 'プライバシーとローカル処理',
      lead: 'htmlbenchはAstro製の静的サイトです。バックエンドサーバー、データベース、外部ストレージは一切ありません。',
      cards: [
        {
          title: 'ファイルの取り扱い',
          body: 'ファイルはFile APIでRAM上にのみ読み込まれます。ホームからの引き継ぎはローカルのIndexedDB（`htmlbench-handoff`）を使い、ツール画面で読み込まれた直後に削除されます。',
        },
        {
          title: '隔離されたHTMLプレビュー',
          body: 'ZIPはJSZipでメモリ上に展開され、相対CSS・JS・画像・`url()`はData URIに変換してサンドボックスiframe内で描画します。',
        },
        {
          title: 'ご自身で確認できます',
          body: '開発者ツールのネットワークタブを開いたまま変換しても、ファイルデータを含むPOSTリクエストは一切発生しません。',
        },
        {
          title: 'ブラウザのコーデック制限',
          body: 'MP4はWebCodecs H.264、AVIFはネイティブCanvasエンコーダーを使用します。非対応ブラウザでは誤ったファイルを生成せず正直に通知します。',
        },
      ],
      ctaPrefix: '技術的な詳細は',
      ctaLink: 'ドキュメント一覧',
    },
    notFound: {
      metaTitle: 'ページが見つかりません — htmlbench',
      metaDescription: '指定されたページは見つかりませんでした。全38のローカル変換ツールをご利用ください。',
      eyebrow: 'ERROR 404',
      heading: 'ページが見つかりません',
      lead: 'URLに一致するツールまたはガイドが見つかりません。トップページかドキュメントに戻ってください。',
      homeBtn: 'トップへ戻る',
      docsBtn: 'ドキュメントを見る',
    },
  },

  // =========================================================================
  // FRANÇAIS (fr)
  // =========================================================================
  fr: {
    skipToContent: 'Aller au contenu principal',
    siteDescription:
      'Convertissez des fichiers HTML, projets ZIP, PDF, documents Office, images et données structurées localement dans votre navigateur sans envoi serveur.',
    nav: {
      homeLabel: 'Accueil htmlbench',
      docs: 'Docs',
      converterHome: 'Accueil convertisseur',
      htmlToOther: 'HTML vers autres formats',
      otherToHtml: 'Autres formats vers HTML',
      documentation: 'Documentation',
      privacy: 'Confidentialité et local',
      toggleTheme: 'Basculer thème clair/sombre',
      openMenu: 'Ouvrir le menu',
      chooseLanguage: 'Choisir la langue',
    },
    footer: {
      summary:
        '38 convertisseurs locaux pour HTML, projets ZIP, documents, images, animations et données. Tout s’exécute directement dans votre navigateur.',
      home: 'Accueil',
      allTools: 'Tous les outils',
      docs: 'Documentation',
      renderingGuide: 'Moteur de rendu HTML',
      videoGuide: 'Rendu vidéo et animation',
      privacy: 'Confidentialité et local',
      copyright: '© 2026 htmlbench. Zéro envoi serveur.',
    },
    home: {
      metaTitle: 'htmlbench — Convertissez vos fichiers HTML en local',
      metaDescription:
        'Convertissez HTML et projets ZIP en PDF, DOCX, images, MP4, WebM et GIF — ou transformez vos documents, images et données en HTML propre sans upload.',
      tabHtmlTo: 'HTML vers autre',
      tabToHtml: 'Autre vers HTML',
      eyebrowAll: '38 OUTILS LOCAUX · ZÉRO ENVOI',
      eyebrowToHtml: '19 OUTILS LOCAUX · VERS HTML',
      h1: 'Convertissez vos fichiers HTML en local',
      leadAll:
        'Transformez du HTML ou des projets ZIP en PDF, DOCX, images, MP4, WebM et GIF — ou reconvertissez vos fichiers en HTML. Rien ne quitte votre appareil.',
      leadToHtml:
        'Convertissez PDF, fichiers Office, images et données structurées en HTML propre et autonome directement dans votre navigateur.',
      dropTitleAll: 'Déposez un fichier HTML, un projet ZIP ou un document',
      dropTitleToHtml: 'Déposez un PDF, DOCX, une image ou un fichier de données',
      or: 'ou',
      clickToBrowse: 'parcourir',
      dropDetectHint: 'pour détecter automatiquement les convertisseurs compatibles',
      chipLocal: '100% local',
      chooseOutputFormat: 'Choisir le format de sortie',
      clear: 'Effacer',
      opening: 'Ouverture…',
      noConverterForExt:
        'Aucun convertisseur ne prend en charge « .{ext} ». Essayez HTML, ZIP, PDF, DOCX, Markdown, XLSX, CSV, PPTX, ODT, EPUB, RTF, SVG, PNG, JPG, WebP, GIF, JSON, XML ou YAML.',
      popular: 'Populaires :',
      filterAll: 'Tous',
      toolsSuffix: 'outils',
      toolSuffix: 'outil',
      searchPlaceholder: 'Rechercher (pdf, mp4, json)',
      searchLabel: 'Rechercher un convertisseur',
      emptyTitle: 'Aucun convertisseur trouvé.',
      emptySubtitle: 'Essayez une extension comme pdf, docx, webp ou json.',
      htmlToEyebrow: 'EXPORTER DEPUIS HTML',
      htmlToHeading: 'HTML vers autres formats',
      htmlToSub: 'Prend en charge les fichiers HTML seuls ou les projets ZIP avec CSS, JS, images et polices locales.',
      toHtmlEyebrow: 'CONVERTIR VERS HTML',
      toHtmlHeading: 'Autres formats vers HTML',
      toHtmlSub: 'Créez des documents HTML portables et autonomes avec ressources intégrées.',
      matrixEyebrow: 'APERÇU DES FORMATS',
      matrixHeading: 'Formats pris en charge et moteurs locaux',
      matrixSub: 'Chaque outil charge dynamiquement son moteur dans votre onglet.',
      matrixCols: ['Catégorie', 'Formats', 'Moteur client', 'Envois serveur'],
      matrixRows: [
        ['HTML vers documents', 'PDF, DOCX, Markdown, RTF, TXT', 'jsPDF, docx, Turndown, RTF/DOM intégré', 'Aucun'],
        ['HTML vers images', 'PNG, JPG, JPEG, WebP, SVG, BMP, AVIF', 'html-to-image, Canvas, BMP JS pur', 'Aucun'],
        ['HTML vers vidéo', 'MP4, WebM, GIF, APNG', 'WebCodecs, mp4/webm-muxer, gifenc, UPNG', 'Aucun'],
        ['Documents vers HTML', 'PDF, DOCX, ODT, EPUB, PPTX, XLSX, CSV, MD, RTF, TXT', 'PDF.js, Mammoth, JSZip, SheetJS, Marked', 'Aucun'],
        ['Images & données vers HTML', 'SVG, PNG, JPG, JPEG, WebP, GIF, JSON, XML, YAML', 'Data URIs File API, DOMParser, js-yaml', 'Aucun'],
      ],
      pillars: [
        {
          eyebrow: 'CONFIDENTIALITÉ',
          title: 'Zéro envoi serveur',
          body: 'Chaque analyseur, moteur de rendu et encodeur tourne dans votre navigateur. Vos fichiers restent strictement en mémoire locale.',
        },
        {
          eyebrow: 'PERFORMANCE',
          title: 'Moteurs à la demande',
          body: 'PDF.js, Mammoth, SheetJS, jsPDF et WebCodecs ne sont chargés que lorsque vous ouvrez l’outil concerné.',
        },
        {
          eyebrow: 'TRANSPARENCE',
          title: 'Compatibilité honnête',
          body: 'Les formats dépendants du navigateur (H.264 MP4, AVIF) vérifient la prise en charge réelle avant toute exportation.',
        },
      ],
      docsCtaPrefix: 'Besoin de détails techniques sur les ZIP, la vidéo à horloge virtuelle ou les bibliothèques ?',
      docsCtaLink: 'Lire la documentation',
      faqEyebrow: 'QUESTIONS FRÉQUENTES',
      faqHeading: 'Questions courantes',
      faqs: [
        {
          q: 'Mes fichiers HTML, PDF ou ZIP sont-ils envoyés vers un serveur ?',
          a: 'Non. htmlbench est un site statique sans backend. Les fichiers sont lus en RAM via la File API, convertis localement et téléchargés directement depuis votre appareil.',
        },
        {
          q: 'Puis-je convertir un dossier web complet (CSS, JS, images, polices) ?',
          a: 'Oui. Compressez-le en `.zip`. htmlbench détecte `index.html`, convertit les chemins relatifs, `@import`, `url()` et images en data URIs et signale tout fichier manquant.',
        },
        {
          q: 'Comment la vidéo MP4/WebM évite-t-elle les pertes d’images ?',
          a: 'Une horloge virtuelle met en pause CSS/Web Animations et SVG SMIL, virtualise `requestAnimationFrame` et encode chaque image une par une via WebCodecs.',
        },
        {
          q: 'Pourquoi MP4 ou AVIF peuvent-ils être indisponibles sur certains navigateurs ?',
          a: 'Ils reposent sur des encodeurs natifs du navigateur (WebCodecs H.264 et `canvas.toBlob("image/avif")`). htmlbench vérifie le support réel plutôt que de créer un fichier factice.',
        },
        {
          q: 'Le site fonctionne-t-il hors ligne après chargement ?',
          a: 'Oui. Une fois le module JavaScript d’un outil mis en cache, vous pouvez convertir sans connexion internet.',
        },
        {
          q: 'Y a-t-il une limite de taille de fichier ?',
          a: 'Aucune limite serveur. Seules la RAM de votre appareil et la taille maximale du Canvas (16 000 px en hauteur) s’appliquent.',
        },
      ],
      toLabel: 'Vers {target}',
      toHtmlBtn: 'Vers HTML',
    },
    categories: {
      Documents: 'Documents',
      Images: 'Images',
      'Video & animation': 'Vidéo et animation',
      Other: 'Autres',
      'Images & graphics': 'Images et graphismes',
      'Code & data': 'Code et données',
    },
    workspace: {
      breadcrumbHome: 'Accueil',
      localConverterTag: 'CONVERTISSEUR LOCAL',
      dropHtmlOrZip: 'Déposez un fichier HTML ou un projet ZIP ici',
      dropSource: 'Déposez un fichier {source} ici',
      or: 'ou',
      clickToBrowse: 'parcourir',
      loadSampleHtml: 'charger un exemple HTML',
      localOnlyChip: 'local uniquement',
      selectedFile: 'Fichier sélectionné',
      replace: 'Remplacer',
      clear: 'Effacer',
      retry: 'Réessayer',
      preview: 'Aperçu',
      rendered: 'Rendu',
      source: 'Source',
      inputPreviewLabel: 'Aperçu HTML d’entrée (cadre isolé)',
      inputImagePreviewLabel: 'Aperçu de l’image d’entrée',
      outputTextPreviewLabel: 'Aperçu du texte généré',
      outputHtmlPreviewLabel: 'Aperçu HTML converti',
      outputLabelPrefix: 'Aperçu {target}',
      settings: 'Paramètres',
      convertTo: 'Convertir en {target}',
      starting: 'Démarrage…',
      pause: 'Pause',
      resume: 'Reprendre',
      cancel: 'Annuler',
      conversionComplete: 'Conversion terminée',
      download: 'Télécharger {target}',
      copyClipboard: 'Copier le texte',
      copied: 'Copié',
      cancelled: 'Conversion annulée.',
      inspectingProject: 'Analyse du projet…',
      standaloneHtml: 'HTML autonome',
      filesLabel: 'fichiers',
      entryLabel: 'entrée',
      sizeLabel: 'Taille',
      largeFileWarning:
        'Fichier volumineux ({size}). Des limites mémoire peuvent s’appliquer sur mobile.',
      unsupportedExtError: '«. {ext} » n’est pas pris en charge par {name}. Attendu : {expected}.',
      howEyebrow: 'MODE D’EMPLOI',
      howHeading: 'Comment utiliser {name}',
      techEyebrow: 'DÉTAILS TECHNIQUES',
      techHeading: 'Notes du moteur et limites',
      faqEyebrow: 'QUESTIONS FRÉQUENTES',
      faqHeading: 'Questions sur {name}',
      relatedHeading: 'Conversions associées',
      connectorTo: 'en',
    },
    docs: {
      metaTitle: 'Documentation et guides techniques — htmlbench',
      metaDescription:
        'Documentation technique sur le moteur HTML/ZIP local, le rendu vidéo à horloge virtuelle, les bibliothèques et la confidentialité sans serveur.',
      breadcrumbDocs: 'Docs',
      eyebrow: 'DOCUMENTATION',
      heading: 'Guides et référence technique',
      lead: 'Découvrez comment chaque convertisseur fonctionne localement dans votre navigateur, de l’assemblage ZIP à l’export vidéo.',
      readGuide: 'Lire le guide',
      lookingForPrefix: 'Vous cherchez un outil précis ?',
      browseAllTools: 'Voir les 38 outils',
      contents: 'SOMMAIRE',
      moreGuides: 'AUTRES GUIDES',
      updatedLabel: 'Mis à jour',
    },
    privacy: {
      metaTitle: 'Confidentialité et traitement local — htmlbench',
      metaDescription:
        'Découvrez comment htmlbench traite vos fichiers HTML, ZIP, PDF, Office, images et données à 100% en local dans votre navigateur.',
      breadcrumb: 'Confidentialité',
      eyebrow: 'CONFIDENTIALITÉ & ARCHITECTURE',
      heading: 'Confidentialité et traitement local',
      lead: 'htmlbench est une application statique Astro. Aucun serveur backend, aucune base de données, aucun stockage distant.',
      cards: [
        {
          title: 'Traitement des fichiers',
          body: 'Les fichiers sont lus en RAM via la File API. Le transfert depuis la page d’accueil utilise IndexedDB local (`htmlbench-handoff`) et supprime le fichier dès son ouverture.',
        },
        {
          title: 'Aperçu HTML isolé',
          body: 'Les archives ZIP sont décompressées avec JSZip. Les feuilles CSS, scripts, images et `url()` relatifs sont convertis en data URIs dans un iframe isolé.',
        },
        {
          title: 'Vérifiez par vous-même',
          body: 'Ouvrez l’onglet Réseau des outils développeur pendant une conversion : aucune requête POST ne contient vos données.',
        },
        {
          title: 'Limites de codecs du navigateur',
          body: 'MP4 utilise WebCodecs H.264 et AVIF l’encodeur Canvas natif. En cas d’absence, htmlbench le signale clairement sans créer de faux fichier.',
        },
      ],
      ctaPrefix: 'Plus de détails techniques dans la',
      ctaLink: 'documentation',
    },
    notFound: {
      metaTitle: 'Page introuvable — htmlbench',
      metaDescription: 'La page demandée est introuvable. Accédez aux 38 convertisseurs locaux htmlbench.',
      eyebrow: 'ERREUR 404',
      heading: 'Page introuvable',
      lead: 'Cette adresse ne correspond à aucun outil ni guide. Revenez à l’accueil ou consultez la documentation.',
      homeBtn: 'Retour à l’accueil',
      docsBtn: 'Voir la documentation',
    },
  },

  // =========================================================================
  // DEUTSCH (de)
  // =========================================================================
  de: {
    skipToContent: 'Zum Hauptinhalt springen',
    siteDescription:
      'Konvertieren Sie HTML-Dateien, ZIP-Projekte, PDFs, Office-Dokumente, Bilder und Daten lokal im Browser – ganz ohne Server-Upload.',
    nav: {
      homeLabel: 'htmlbench Startseite',
      docs: 'Docs',
      converterHome: 'Konverter-Startseite',
      htmlToOther: 'HTML in andere Formate',
      otherToHtml: 'Andere Formate in HTML',
      documentation: 'Dokumentation',
      privacy: 'Datenschutz & lokal',
      toggleTheme: 'Helles/Dunkles Design umschalten',
      openMenu: 'Menü öffnen',
      chooseLanguage: 'Sprache wählen',
    },
    footer: {
      summary:
        '38 clientseitige Konverter für HTML, ZIP-Projekte, Dokumente, Bilder, Animationen und Daten. Alles läuft lokal in Ihrem Browser.',
      home: 'Start',
      allTools: 'Alle Werkzeuge',
      docs: 'Dokumentation',
      renderingGuide: 'HTML-Rendering-Engine',
      videoGuide: 'Video- & Animations-Rendering',
      privacy: 'Datenschutz & lokal',
      copyright: '© 2026 htmlbench. Keine Server-Uploads.',
    },
    home: {
      metaTitle: 'htmlbench — HTML-Dateien & Dokumente lokal im Browser konvertieren',
      metaDescription:
        'HTML- und ZIP-Projekte in PDF, DOCX, Bilder, MP4, WebM und GIF umwandeln – oder Dokumente, Bilder und Daten lokal zurück in sauberes HTML konvertieren.',
      tabHtmlTo: 'HTML zu anderen',
      tabToHtml: 'Andere zu HTML',
      eyebrowAll: '38 LOKALE WERKZEUGE · KEINE UPLOADS',
      eyebrowToHtml: '19 LOKALE WERKZEUGE · ZU HTML',
      h1: 'HTML-Dateien lokal konvertieren',
      leadAll:
        'Verwandeln Sie HTML- oder ZIP-Projekte in PDF, DOCX, Bilder, MP4, WebM und GIF – oder andere Formate zurück in HTML. Alles bleibt auf Ihrem Gerät.',
      leadToHtml:
        'Wandeln Sie PDFs, Office-Dateien, Bilder und strukturierte Daten direkt im Browser in sauberes, portables HTML um.',
      dropTitleAll: 'HTML-Datei, ZIP-Projekt oder Dokument ablegen',
      dropTitleToHtml: 'PDF, DOCX, Bild oder Datendatei ablegen',
      or: 'oder',
      clickToBrowse: 'Datei auswählen',
      dropDetectHint: 'um passende Konverter automatisch zu erkennen',
      chipLocal: '100% lokal',
      chooseOutputFormat: 'Ausgabeformat wählen',
      clear: 'Leeren',
      opening: 'Öffnen…',
      noConverterForExt:
        'Für „.{ext}“ gibt es noch keinen Konverter. Testen Sie HTML, ZIP, PDF, DOCX, Markdown, XLSX, CSV, PPTX, ODT, EPUB, RTF, SVG, PNG, JPG, WebP, GIF, JSON, XML oder YAML.',
      popular: 'Beliebt:',
      filterAll: 'Alle Tools',
      toolsSuffix: 'Tools',
      toolSuffix: 'Tool',
      searchPlaceholder: 'Tools suchen (pdf, mp4, json)',
      searchLabel: 'Konvertierungstools durchsuchen',
      emptyTitle: 'Keine passenden Konverter gefunden.',
      emptySubtitle: 'Suchen Sie nach Dateiendungen wie pdf, docx, webp oder json.',
      htmlToEyebrow: 'AUS HTML EXPORTIEREN',
      htmlToHeading: 'HTML in andere Formate',
      htmlToSub: 'Unterstützt einzelne HTML-Dateien oder ZIP-Projekte mit lokalem CSS, JS, Bildern und Schriften.',
      toHtmlEyebrow: 'IN HTML KONVERTIEREN',
      toHtmlHeading: 'Andere Formate in HTML',
      toHtmlSub: 'Erstellen Sie portable, eigenständige HTML-Dokumente mit eingebetteten Assets.',
      matrixEyebrow: 'FORMATÜBERSICHT',
      matrixHeading: 'Unterstützte Formate und lokale Engines',
      matrixSub: 'Jedes Werkzeug lädt seine Bibliothek erst bei Bedarf im Browser-Tab.',
      matrixCols: ['Kategorie', 'Formate', 'Clientseitige Engine', 'Server-Uploads'],
      matrixRows: [
        ['HTML zu Dokumenten', 'PDF, DOCX, Markdown, RTF, TXT', 'jsPDF, docx, Turndown, integriertes RTF/DOM', 'Keine'],
        ['HTML zu Bildern', 'PNG, JPG, JPEG, WebP, SVG, BMP, AVIF', 'html-to-image, Canvas, reines JS-BMP', 'Keine'],
        ['HTML zu Video', 'MP4, WebM, GIF, APNG', 'WebCodecs, mp4/webm-muxer, gifenc, UPNG', 'Keine'],
        ['Dokumente zu HTML', 'PDF, DOCX, ODT, EPUB, PPTX, XLSX, CSV, MD, RTF, TXT', 'PDF.js, Mammoth, JSZip, SheetJS, Marked', 'Keine'],
        ['Bilder & Daten zu HTML', 'SVG, PNG, JPG, JPEG, WebP, GIF, JSON, XML, YAML', 'File-API Data URIs, DOMParser, js-yaml', 'Keine'],
      ],
      pillars: [
        {
          eyebrow: 'DATENSCHUTZ',
          title: 'Keine Server-Uploads',
          body: 'Jeder Parser, Renderer und Encoder läuft in diesem Browser-Tab. Ihre Dateien verlassen niemals Ihr Gerät.',
        },
        {
          eyebrow: 'LEISTUNG',
          title: 'Engines auf Abruf',
          body: 'PDF.js, Mammoth, SheetJS, jsPDF und WebCodecs werden dynamisch nur beim Öffnen des jeweiligen Tools geladen.',
        },
        {
          eyebrow: 'TRANSPARENZ',
          title: 'Ehrlicher Formatsupport',
          body: 'Hardwareabhängige Formate wie H.264-MP4 und AVIF prüfen die echte Browser-Unterstützung statt Scheindateien zu erzeugen.',
        },
      ],
      docsCtaPrefix: 'Technische Details zu ZIP-Pfadauflösung, Video-Clock oder Bibliotheken?',
      docsCtaLink: 'Dokumentation lesen',
      faqEyebrow: 'HÄUFIGE FRAGEN',
      faqHeading: 'FAQ',
      faqs: [
        {
          q: 'Werden meine HTML-, PDF- oder ZIP-Dateien auf einen Server hochgeladen?',
          a: 'Nein. htmlbench ist eine statische Website ohne Backend. Dateien werden per File API in den Arbeitsspeicher gelesen, lokal konvertiert und direkt heruntergeladen.',
        },
        {
          q: 'Kann ich einen kompletten Website-Ordner mit CSS, JS, Bildern und Schriften konvertieren?',
          a: 'Ja. Packen Sie den Ordner als `.zip`. htmlbench erkennt `index.html`, wandelt relative Pfade, `@import`, `url()` und Bilder in Data-URIs um und warnt bei fehlenden Dateien.',
        },
        {
          q: 'Wie rendert MP4/WebM Animationen ohne Bildaussetzer?',
          a: 'Mit einer deterministischen virtuellen Uhr werden CSS/Web-Animationen und SVG-SMIL pausiert, `requestAnimationFrame` virtualisiert und Frame für Frame über WebCodecs kodiert.',
        },
        {
          q: 'Warum sind MP4 oder AVIF in manchen Browsern nicht verfügbar?',
          a: 'Beide Formate benötigen native Browser-Encoder (WebCodecs H.264 bzw. `canvas.toBlob("image/avif")`). Bei fehlender Unterstützung schlägt htmlbench WebM, GIF, WebP oder PNG vor.',
        },
        {
          q: 'Funktioniert htmlbench nach dem Laden auch offline?',
          a: 'Ja. Sobald das JavaScript-Modul eines Tools geladen ist, können Sie ohne Internetverbindung weiterkonvertieren.',
        },
        {
          q: 'Gibt es ein Dateigrößenlimit?',
          a: 'Kein Serverlimit. Entscheidend sind Ihr Arbeitsspeicher und Browser-Canvas-Grenzen (Vollseitenbilder max. 16.000 px Höhe).',
        },
      ],
      toLabel: 'In {target}',
      toHtmlBtn: 'In HTML',
    },
    categories: {
      Documents: 'Dokumente',
      Images: 'Bilder',
      'Video & animation': 'Video & Animation',
      Other: 'Sonstiges',
      'Images & graphics': 'Bilder & Grafiken',
      'Code & data': 'Code & Daten',
    },
    workspace: {
      breadcrumbHome: 'Start',
      localConverterTag: 'LOKALER KONVERTER',
      dropHtmlOrZip: 'HTML-Datei oder ZIP-Projekt hier ablegen',
      dropSource: '{source}-Datei hier ablegen',
      or: 'oder',
      clickToBrowse: 'durchsuchen',
      loadSampleHtml: 'Beispiel-HTML laden',
      localOnlyChip: 'nur lokal',
      selectedFile: 'Ausgewählte Datei',
      replace: 'Ersetzen',
      clear: 'Leeren',
      retry: 'Erneut versuchen',
      preview: 'Vorschau',
      rendered: 'Gerendert',
      source: 'Quellcode',
      inputPreviewLabel: 'Eingabe-HTML-Vorschau (isolierter Frame)',
      inputImagePreviewLabel: 'Eingabebild-Vorschau',
      outputTextPreviewLabel: 'Ausgabetext-Vorschau',
      outputHtmlPreviewLabel: 'Konvertierte HTML-Vorschau',
      outputLabelPrefix: '{target}-Vorschau',
      settings: 'Einstellungen',
      convertTo: 'In {target} konvertieren',
      starting: 'Startet…',
      pause: 'Pause',
      resume: 'Fortsetzen',
      cancel: 'Abbrechen',
      conversionComplete: 'Konvertierung abgeschlossen',
      download: '{target} herunterladen',
      copyClipboard: 'Text in Zwischenablage kopieren',
      copied: 'Kopiert',
      cancelled: 'Konvertierung abgebrochen.',
      inspectingProject: 'Projekt wird geprüft…',
      standaloneHtml: 'Eigenständiges HTML',
      filesLabel: 'Dateien',
      entryLabel: 'Startdatei',
      sizeLabel: 'Größe',
      largeFileWarning:
        'Große Datei ({size}). Auf Mobilgeräten können Browser-Speichergrenzen gelten.',
      unsupportedExtError: '„.{ext}“ wird von {name} nicht unterstützt. Erwartet: {expected}.',
      howEyebrow: 'ANLEITUNG',
      howHeading: 'So nutzen Sie {name}',
      techEyebrow: 'TECHNISCHE DETAILS',
      techHeading: 'Engine-Hinweise & Grenzen',
      faqEyebrow: 'HÄUFIGE FRAGEN',
      faqHeading: 'Fragen zu {name}',
      relatedHeading: 'Verwandte Konverter',
      connectorTo: 'in',
    },
    docs: {
      metaTitle: 'Dokumentation & technische Guides — htmlbench',
      metaDescription:
        'Technische Dokumentation zur lokalen HTML/ZIP-Engine, Video-Rendering mit virtueller Uhr, unterstützten Bibliotheken und lokalem Datenschutz.',
      breadcrumbDocs: 'Docs',
      eyebrow: 'DOKUMENTATION',
      heading: 'Guides und Engine-Referenz',
      lead: 'Erfahren Sie, wie jeder Konverter lokal im Browser arbeitet – vom ZIP-Bundling bis zur framegenauen Videoausgabe.',
      readGuide: 'Guide lesen',
      lookingForPrefix: 'Auf der Suche nach einem bestimmten Tool?',
      browseAllTools: 'Alle 38 Tools ansehen',
      contents: 'INHALT',
      moreGuides: 'WEITERE GUIDES',
      updatedLabel: 'Aktualisiert',
    },
    privacy: {
      metaTitle: 'Datenschutz & lokale Verarbeitung — htmlbench',
      metaDescription:
        'So verarbeitet htmlbench HTML, ZIP, PDF, Office, Bilder und Daten zu 100 % lokal in Ihrem Browser ohne Server-Uploads.',
      breadcrumb: 'Datenschutz',
      eyebrow: 'DATENSCHUTZ & ARCHITEKTUR',
      heading: 'Datenschutz und lokale Verarbeitung',
      lead: 'htmlbench ist eine statische Astro-Anwendung. Kein Backend, keine Datenbank, keine externe Dateispeicherung.',
      cards: [
        {
          title: 'Umgang mit Dateien',
          body: 'Dateien werden per File API lokal im RAM gelesen. Die Übergabe von der Startseite nutzt lokales IndexedDB (`htmlbench-handoff`) und löscht den Eintrag sofort nach dem Laden.',
        },
        {
          title: 'Isolierte HTML-Vorschau',
          body: 'ZIP-Archive werden mit JSZip im Speicher entpackt. Relative CSS-, JS-, Bild- und `url()`-Referenzen werden als Data-URIs in einem Sandbox-Iframe gerendert.',
        },
        {
          title: 'Selbst überprüfen',
          body: 'Öffnen Sie während einer Konvertierung den Netzwerk-Tab der DevTools: Es gibt null POST-Anfragen mit Dateidaten.',
        },
        {
          title: 'Browser-Codec-Grenzen',
          body: 'MP4 nutzt WebCodecs H.264, AVIF den nativen Canvas-Encoder. Fehlt ein Encoder, meldet htmlbench das ehrlich statt eine falsche Datei zu speichern.',
        },
      ],
      ctaPrefix: 'Weitere technische Details in der',
      ctaLink: 'Dokumentation',
    },
    notFound: {
      metaTitle: 'Seite nicht gefunden — htmlbench',
      metaDescription: 'Die angeforderte Seite existiert nicht. Entdecken Sie alle 38 lokalen Konverter.',
      eyebrow: 'FEHLER 404',
      heading: 'Seite nicht gefunden',
      lead: 'Diese URL passt zu keinem Tool oder Guide. Kehren Sie zur Startseite oder Dokumentation zurück.',
      homeBtn: 'Zur Startseite',
      docsBtn: 'Zur Dokumentation',
    },
  },

  // =========================================================================
  // PORTUGUÊS (pt)
  // =========================================================================
  pt: {
    skipToContent: 'Pular para o conteúdo principal',
    siteDescription:
      'Converta arquivos HTML, projetos ZIP, PDFs, documentos Office, imagens e dados estruturados localmente no navegador sem enviar arquivos para servidores.',
    nav: {
      homeLabel: 'Início do htmlbench',
      docs: 'Docs',
      converterHome: 'Início do conversor',
      htmlToOther: 'HTML para outros formatos',
      otherToHtml: 'Outros formatos para HTML',
      documentation: 'Documentação',
      privacy: 'Privacidade e uso local',
      toggleTheme: 'Alternar tema claro e escuro',
      openMenu: 'Abrir menu de navegação',
      chooseLanguage: 'Escolher idioma',
    },
    footer: {
      summary:
        '38 conversores client-side para HTML, projetos ZIP, documentos, imagens, animações e dados. Tudo é processado localmente no navegador.',
      home: 'Início',
      allTools: 'Todas as ferramentas',
      docs: 'Documentação',
      renderingGuide: 'Motor de renderização HTML',
      videoGuide: 'Renderização de vídeo e animação',
      privacy: 'Privacidade e uso local',
      copyright: '© 2026 htmlbench. Zero uploads.',
    },
    home: {
      metaTitle: 'htmlbench — Converta arquivos HTML e documentos localmente',
      metaDescription:
        'Converta HTML e projetos ZIP em PDF, DOCX, imagens, MP4, WebM e GIF — ou transforme documentos, imagens e dados em HTML limpo sem enviar nada ao servidor.',
      tabHtmlTo: 'HTML para outros',
      tabToHtml: 'Outros para HTML',
      eyebrowAll: '38 FERRAMENTAS LOCAIS · ZERO UPLOADS',
      eyebrowToHtml: '19 FERRAMENTAS LOCAIS · PARA HTML',
      h1: 'Converta arquivos HTML localmente',
      leadAll:
        'Transforme HTML ou projetos ZIP em PDF, DOCX, imagens, MP4, WebM e GIF — ou converta arquivos de volta para HTML. Tudo fica no seu dispositivo.',
      leadToHtml:
        'Converta PDFs, arquivos Office, imagens e dados estruturados em HTML limpo e portátil direto no navegador.',
      dropTitleAll: 'Solte um arquivo HTML, projeto ZIP ou documento',
      dropTitleToHtml: 'Solte um PDF, DOCX, imagem ou arquivo de dados',
      or: 'ou',
      clickToBrowse: 'clique para escolher',
      dropDetectHint: 'para detectar automaticamente os conversores compatíveis',
      chipLocal: '100% local',
      chooseOutputFormat: 'Escolha o formato de saída',
      clear: 'Limpar',
      opening: 'Abrindo…',
      noConverterForExt:
        'Nenhum conversor suporta ".{ext}" ainda. Experimente HTML, ZIP, PDF, DOCX, Markdown, XLSX, CSV, PPTX, ODT, EPUB, RTF, SVG, PNG, JPG, WebP, GIF, JSON, XML ou YAML.',
      popular: 'Populares:',
      filterAll: 'Todas',
      toolsSuffix: 'ferramentas',
      toolSuffix: 'ferramenta',
      searchPlaceholder: 'Buscar (pdf, mp4, json)',
      searchLabel: 'Buscar ferramentas de conversão',
      emptyTitle: 'Nenhum conversor encontrado.',
      emptySubtitle: 'Tente buscar por extensões como pdf, docx, webp ou json.',
      htmlToEyebrow: 'EXPORTAR DE HTML',
      htmlToHeading: 'HTML para outros formatos',
      htmlToSub: 'Aceita arquivos HTML isolados ou projetos ZIP com CSS, JS, imagens e fontes locais.',
      toHtmlEyebrow: 'CONVERTER PARA HTML',
      toHtmlHeading: 'Outros formatos para HTML',
      toHtmlSub: 'Gere documentos HTML portáteis e autônomos com recursos locais embutidos.',
      matrixEyebrow: 'VISÃO GERAL',
      matrixHeading: 'Formatos compatíveis e motores locais',
      matrixSub: 'Cada ferramenta carrega seu motor sob demanda dentro da aba do navegador.',
      matrixCols: ['Categoria', 'Formatos', 'Motor client-side', 'Uploads'],
      matrixRows: [
        ['HTML para documentos', 'PDF, DOCX, Markdown, RTF, TXT', 'jsPDF, docx, Turndown, RTF/DOM nativo', 'Nenhum'],
        ['HTML para imagens', 'PNG, JPG, JPEG, WebP, SVG, BMP, AVIF', 'html-to-image, Canvas, BMP em JS puro', 'Nenhum'],
        ['HTML para vídeo', 'MP4, WebM, GIF, APNG', 'WebCodecs, mp4/webm-muxer, gifenc, UPNG', 'Nenhum'],
        ['Documentos para HTML', 'PDF, DOCX, ODT, EPUB, PPTX, XLSX, CSV, MD, RTF, TXT', 'PDF.js, Mammoth, JSZip, SheetJS, Marked', 'Nenhum'],
        ['Imagens e dados para HTML', 'SVG, PNG, JPG, JPEG, WebP, GIF, JSON, XML, YAML', 'Data URIs File API, DOMParser, js-yaml', 'Nenhum'],
      ],
      pillars: [
        {
          eyebrow: 'PRIVACIDADE',
          title: 'Zero uploads',
          body: 'Cada analisador, renderizador e codificador roda nesta aba. Seus arquivos ficam na memória local e nunca saem do dispositivo.',
        },
        {
          eyebrow: 'DESEMPENHO',
          title: 'Motores sob demanda',
          body: 'PDF.js, Mammoth, SheetJS, jsPDF e WebCodecs só são carregados quando você abre a ferramenta correspondente.',
        },
        {
          eyebrow: 'TRANSPARÊNCIA',
          title: 'Suporte honesto',
          body: 'Formatos que dependem do navegador (H.264 MP4 e AVIF) verificam o suporte real em vez de gerar arquivos falsos.',
        },
      ],
      docsCtaPrefix: 'Quer detalhes técnicos sobre ZIP, vídeo com relógio virtual ou bibliotecas?',
      docsCtaLink: 'Ler documentação',
      faqEyebrow: 'PERGUNTAS FREQUENTES',
      faqHeading: 'Dúvidas comuns',
      faqs: [
        {
          q: 'Meus arquivos HTML, PDF ou ZIP são enviados para algum servidor?',
          a: 'Não. O htmlbench é um site estático sem backend. Os arquivos são lidos em RAM via File API, convertidos localmente e baixados diretamente do seu dispositivo.',
        },
        {
          q: 'Posso converter uma pasta web completa com CSS, JS, imagens e fontes?',
          a: 'Sim. Compacte em `.zip`. O htmlbench encontra `index.html`, resolve caminhos relativos, `@import`, `url()` e imagens como data URIs e avisa sobre arquivos ausentes.',
        },
        {
          q: 'Como MP4 e WebM renderizam animações sem perder quadros?',
          a: 'Um relógio virtual pausa animações CSS/Web e SVG SMIL, virtualiza `requestAnimationFrame` e codifica quadro a quadro via WebCodecs.',
        },
        {
          q: 'Por que MP4 ou AVIF podem aparecer como não suportados?',
          a: 'Esses formatos dependem de codificadores nativos do navegador (WebCodecs H.264 e `canvas.toBlob("image/avif")`). O htmlbench valida o suporte real e sugere WebM, GIF, WebP ou PNG.',
        },
        {
          q: 'Funciona offline depois de carregado?',
          a: 'Sim. Depois que o módulo JavaScript da ferramenta é carregado, você pode converter sem conexão.',
        },
        {
          q: 'Há limite de tamanho de arquivo?',
          a: 'Sem limite de servidor. O limite depende da RAM do dispositivo e do limite de Canvas (até 16.000 px de altura).',
        },
      ],
      toLabel: 'Para {target}',
      toHtmlBtn: 'Para HTML',
    },
    categories: {
      Documents: 'Documentos',
      Images: 'Imagens',
      'Video & animation': 'Vídeo e animação',
      Other: 'Outros',
      'Images & graphics': 'Imagens e gráficos',
      'Code & data': 'Código e dados',
    },
    workspace: {
      breadcrumbHome: 'Início',
      localConverterTag: 'CONVERSOR LOCAL',
      dropHtmlOrZip: 'Solte um arquivo HTML ou projeto ZIP aqui',
      dropSource: 'Solte um arquivo {source} aqui',
      or: 'ou',
      clickToBrowse: 'clique para escolher',
      loadSampleHtml: 'carregar HTML de exemplo',
      localOnlyChip: 'somente local',
      selectedFile: 'Arquivo selecionado',
      replace: 'Substituir',
      clear: 'Limpar',
      retry: 'Tentar novamente',
      preview: 'Prévia',
      rendered: 'Renderizado',
      source: 'Código',
      inputPreviewLabel: 'Prévia do HTML de entrada (quadro isolado)',
      inputImagePreviewLabel: 'Prévia da imagem de entrada',
      outputTextPreviewLabel: 'Prévia do texto gerado',
      outputHtmlPreviewLabel: 'Prévia do HTML convertido',
      outputLabelPrefix: 'Prévia {target}',
      settings: 'Configurações',
      convertTo: 'Converter para {target}',
      starting: 'Iniciando…',
      pause: 'Pausar',
      resume: 'Retomar',
      cancel: 'Cancelar',
      conversionComplete: 'Conversão concluída',
      download: 'Baixar {target}',
      copyClipboard: 'Copiar texto',
      copied: 'Copiado',
      cancelled: 'Conversão cancelada.',
      inspectingProject: 'Inspecionando projeto…',
      standaloneHtml: 'HTML independente',
      filesLabel: 'arquivos',
      entryLabel: 'entrada',
      sizeLabel: 'Tamanho',
      largeFileWarning:
        'Arquivo grande ({size}). Limites de memória podem ocorrer em celulares ou PCs com pouca RAM.',
      unsupportedExtError: '".{ext}" não é suportado por {name}. Esperado: {expected}.',
      howEyebrow: 'COMO CONVERTER',
      howHeading: 'Como usar {name}',
      techEyebrow: 'DETALHES TÉCNICOS',
      techHeading: 'Notas do motor e limitações',
      faqEyebrow: 'PERGUNTAS FREQUENTES',
      faqHeading: 'Dúvidas sobre {name}',
      relatedHeading: 'Conversões relacionadas',
      connectorTo: 'para',
    },
    docs: {
      metaTitle: 'Documentação e guias técnicos — htmlbench',
      metaDescription:
        'Documentação técnica sobre o motor local HTML/ZIP, renderização de vídeo com relógio virtual, bibliotecas e privacidade sem servidor.',
      breadcrumbDocs: 'Docs',
      eyebrow: 'DOCUMENTAÇÃO',
      heading: 'Guias e referência do motor',
      lead: 'Entenda como cada conversor funciona localmente no navegador — do empacotamento ZIP à exportação de vídeo.',
      readGuide: 'Ler guia',
      lookingForPrefix: 'Procurando uma ferramenta específica?',
      browseAllTools: 'Ver todas as 38 ferramentas',
      contents: 'CONTEÚDO',
      moreGuides: 'MAIS GUIAS',
      updatedLabel: 'Atualizado',
    },
    privacy: {
      metaTitle: 'Privacidade e processamento local — htmlbench',
      metaDescription:
        'Entenda como o htmlbench processa HTML, ZIP, PDF, Office, imagens e dados 100% localmente no navegador.',
      breadcrumb: 'Privacidade',
      eyebrow: 'PRIVACIDADE E ARQUITETURA',
      heading: 'Privacidade e processamento local',
      lead: 'O htmlbench é um site estático em Astro. Sem backend, sem banco de dados e sem armazenamento externo.',
      cards: [
        {
          title: 'Como os arquivos são tratados',
          body: 'Os arquivos são lidos em RAM pela File API. O envio da página inicial usa IndexedDB local (`htmlbench-handoff`) e apaga o arquivo ao abrir a ferramenta.',
        },
        {
          title: 'Prévia HTML isolada',
          body: 'Arquivos ZIP são extraídos com JSZip na memória. CSS, scripts, imagens e `url()` relativos viram data URIs dentro de um iframe isolado.',
        },
        {
          title: 'Verifique você mesmo',
          body: 'Abra a aba Rede do DevTools durante a conversão: não há nenhum POST contendo seus arquivos.',
        },
        {
          title: 'Limites de codecs do navegador',
          body: 'MP4 usa WebCodecs H.264 e AVIF usa Canvas nativo. Se não disponível, o htmlbench informa claramente sem criar arquivos falsos.',
        },
      ],
      ctaPrefix: 'Mais detalhes técnicos na',
      ctaLink: 'documentação',
    },
    notFound: {
      metaTitle: 'Página não encontrada — htmlbench',
      metaDescription: 'A página solicitada não existe. Explore os 38 conversores locais do htmlbench.',
      eyebrow: 'ERRO 404',
      heading: 'Página não encontrada',
      lead: 'Essa URL não corresponde a nenhuma ferramenta ou guia. Volte ao início ou à documentação.',
      homeBtn: 'Ir ao início',
      docsBtn: 'Ver docs',
    },
  },

  // =========================================================================
  // 한국어 (ko)
  // =========================================================================
  ko: {
    skipToContent: '본문으로 건너뛰기',
    siteDescription:
      'HTML 파일, ZIP 프로젝트, PDF, Office 문서, 이미지, 구조화 데이터를 서버 업로드 없이 브라우저에서 로컬로 변환합니다.',
    nav: {
      homeLabel: 'htmlbench 홈',
      docs: '문서',
      converterHome: '변환기 홈',
      htmlToOther: 'HTML → 다른 형식',
      otherToHtml: '다른 형식 → HTML',
      documentation: '기술 문서',
      privacy: '개인정보 및 로컬 처리',
      toggleTheme: '라이트/다크 테마 전환',
      openMenu: '탐색 메뉴 열기',
      chooseLanguage: '언어 선택',
    },
    footer: {
      summary:
        'HTML, ZIP 프로젝트, 문서, 이미지, 애니메이션, 데이터를 위한 38개의 클라이언트 측 변환기. 모든 처리가 브라우저 안에서 이루어집니다.',
      home: '홈',
      allTools: '모든 변환 도구',
      docs: '문서',
      renderingGuide: 'HTML 렌더링 엔진',
      videoGuide: '동영상·애니메이션 렌더링',
      privacy: '개인정보 및 로컬 처리',
      copyright: '© 2026 htmlbench. 서버 업로드 없음.',
    },
    home: {
      metaTitle: 'htmlbench — HTML 및 문서를 브라우저에서 로컬 변환',
      metaDescription:
        'HTML 및 ZIP 프로젝트를 PDF, DOCX, 이미지, MP4, WebM, GIF로 변환하거나 문서, 이미지, 데이터를 서버 전송 없이 깔끔한 HTML로 변환하세요.',
      tabHtmlTo: 'HTML → 다른 형식',
      tabToHtml: '다른 형식 → HTML',
      eyebrowAll: '38개 로컬 도구 · 업로드 없음',
      eyebrowToHtml: '19개 로컬 도구 · HTML로 변환',
      h1: 'HTML 파일을 로컬에서 변환',
      leadAll:
        'HTML이나 ZIP 프로젝트를 PDF, DOCX, 이미지, MP4, WebM, GIF로 변환하거나 다른 형식을 HTML로 바꾸세요. 모든 파일은 기기 안에 남습니다.',
      leadToHtml:
        'PDF, Office 문서, 이미지, 구조화 데이터를 외부 전송 없이 깔끔한 HTML로 변환합니다.',
      dropTitleAll: 'HTML 파일, ZIP 프로젝트 또는 문서를 놓으세요',
      dropTitleToHtml: 'PDF, DOCX, 이미지 또는 데이터 파일을 놓으세요',
      or: '또는',
      clickToBrowse: '파일 선택',
      dropDetectHint: '하여 지원하는 변환기를 자동으로 확인',
      chipLocal: '100% 로컬',
      chooseOutputFormat: '출력 형식 선택',
      clear: '지우기',
      opening: '여는 중…',
      noConverterForExt:
        '".{ext}" 형식은 아직 지원하지 않습니다. HTML, ZIP, PDF, DOCX, Markdown, XLSX, CSV, PPTX, ODT, EPUB, RTF, SVG, PNG, JPG, WebP, GIF, JSON, XML, YAML을 사용해 보세요.',
      popular: '인기:',
      filterAll: '전체',
      toolsSuffix: '도구',
      toolSuffix: '도구',
      searchPlaceholder: '도구 검색 (pdf, mp4, json)',
      searchLabel: '변환 도구 검색',
      emptyTitle: '일치하는 변환기가 없습니다.',
      emptySubtitle: 'pdf, docx, webp, json 같은 확장자로 검색해 보세요.',
      htmlToEyebrow: 'HTML에서 내보내기',
      htmlToHeading: 'HTML을 다른 형식으로',
      htmlToSub: '단일 HTML 파일 또는 CSS, JS, 이미지, 로컬 폰트가 포함된 ZIP 프로젝트를 지원합니다.',
      toHtmlEyebrow: 'HTML로 변환',
      toHtmlHeading: '다른 형식을 HTML로',
      toHtmlSub: '로컬 리소스가 포함된 독립형 HTML 문서를 생성합니다.',
      matrixEyebrow: '형식 개요',
      matrixHeading: '지원 형식 및 로컬 엔진',
      matrixSub: '각 도구는 필요한 변환 라이브러리만 필요할 때 불러옵니다.',
      matrixCols: ['분류', '형식', '클라이언트 엔진', '서버 업로드'],
      matrixRows: [
        ['HTML → 문서', 'PDF, DOCX, Markdown, RTF, TXT', 'jsPDF, docx, Turndown, 내장 RTF/DOM', '없음'],
        ['HTML → 이미지', 'PNG, JPG, JPEG, WebP, SVG, BMP, AVIF', 'html-to-image, Canvas, 순수 JS BMP', '없음'],
        ['HTML → 동영상', 'MP4, WebM, GIF, APNG', 'WebCodecs, mp4/webm-muxer, gifenc, UPNG', '없음'],
        ['문서 → HTML', 'PDF, DOCX, ODT, EPUB, PPTX, XLSX, CSV, MD, RTF, TXT', 'PDF.js, Mammoth, JSZip, SheetJS, Marked', '없음'],
        ['이미지·데이터 → HTML', 'SVG, PNG, JPG, JPEG, WebP, GIF, JSON, XML, YAML', 'File API Data URI, DOMParser, js-yaml', '없음'],
      ],
      pillars: [
        {
          eyebrow: '개인정보',
          title: '서버 업로드 없음',
          body: '모든 파서, 렌더러, 인코더가 이 탭 안에서만 실행됩니다. 파일은 외부로 전송되지 않습니다.',
        },
        {
          eyebrow: '성능',
          title: '필요할 때만 로드',
          body: 'PDF.js, Mammoth, SheetJS, jsPDF, WebCodecs 등은 해당 도구를 열 때만 동적으로 불러옵니다.',
        },
        {
          eyebrow: '투명성',
          title: '정직한 형식 지원',
          body: 'H.264 MP4, AVIF처럼 브라우저에 의존하는 형식은 실제 인코더 지원을 검사해 가짜 파일을 만들지 않습니다.',
        },
      ],
      docsCtaPrefix: 'ZIP 경로 해석, 가상 시계 영상 캡처, 지원 라이브러리가 궁금하다면',
      docsCtaLink: '문서 보기',
      faqEyebrow: '자주 묻는 질문',
      faqHeading: 'FAQ',
      faqs: [
        {
          q: 'HTML, PDF, ZIP 파일이 서버로 업로드되나요?',
          a: '아니요. htmlbench는 백엔드가 없는 정적 사이트입니다. File API로 메모리에 읽어 JavaScript와 웹 API로만 변환합니다.',
        },
        {
          q: 'CSS, JS, 이미지, 폰트가 들어 있는 웹사이트 폴더도 변환할 수 있나요?',
          a: '네. 폴더를 `.zip`으로 압축해 올려 주세요. `index.html`을 찾아 상대 경로, `@import`, `url()`, 이미지를 Data URI로 결합합니다.',
        },
        {
          q: 'MP4/WebM에서 프레임 누락 없이 애니메이션을 렌더링하는 방법은?',
          a: '가상 시계 모드가 CSS/Web 애니메이션과 SVG SMIL을 정지하고 `requestAnimationFrame`을 제어해 한 프레임씩 WebCodecs로 인코딩합니다.',
        },
        {
          q: '일부 브라우저에서 MP4 또는 AVIF가 미지원으로 표시되는 이유는?',
          a: '브라우저 기본 인코더(WebCodecs H.264, `canvas.toBlob("image/avif")`)를 사용하기 때문입니다. 미지원 시 WebM, GIF, WebP, PNG를 안내합니다.',
        },
        {
          q: '로딩 후 오프라인에서도 작동하나요?',
          a: '네. 변환 엔진 JS 청크가 캐시되면 인터넷 연결 없이도 사용할 수 있습니다.',
        },
        {
          q: '파일 크기 제한이 있나요?',
          a: '서버 제한은 없습니다. 기기 메모리와 Canvas 크기 제한(전체 페이지 높이는 최대 16,000px)만 적용됩니다.',
        },
      ],
      toLabel: '{target}로 변환',
      toHtmlBtn: 'HTML로 변환',
    },
    categories: {
      Documents: '문서',
      Images: '이미지',
      'Video & animation': '동영상 및 애니메이션',
      Other: '기타',
      'Images & graphics': '이미지 및 그래픽',
      'Code & data': '코드 및 데이터',
    },
    workspace: {
      breadcrumbHome: '홈',
      localConverterTag: '로컬 변환기',
      dropHtmlOrZip: 'HTML 파일 또는 ZIP 프로젝트를 여기에 놓으세요',
      dropSource: '{source} 파일을 여기에 놓으세요',
      or: '또는',
      clickToBrowse: '파일 선택',
      loadSampleHtml: '샘플 HTML 불러오기',
      localOnlyChip: '로컬 전용',
      selectedFile: '선택한 파일',
      replace: '교체',
      clear: '지우기',
      retry: '다시 시도',
      preview: '미리보기',
      rendered: '렌더링',
      source: '소스',
      inputPreviewLabel: '입력 HTML 미리보기 (격리 프레임)',
      inputImagePreviewLabel: '입력 이미지 미리보기',
      outputTextPreviewLabel: '출력 텍스트 미리보기',
      outputHtmlPreviewLabel: '변환된 HTML 미리보기',
      outputLabelPrefix: '{target} 출력 미리보기',
      settings: '설정',
      convertTo: '{target}로 변환',
      starting: '시작 중…',
      pause: '일시정지',
      resume: '계속',
      cancel: '취소',
      conversionComplete: '변환 완료',
      download: '{target} 다운로드',
      copyClipboard: '클립보드에 복사',
      copied: '복사됨',
      cancelled: '변환이 취소되었습니다.',
      inspectingProject: '프로젝트 분석 중…',
      standaloneHtml: '단일 HTML',
      filesLabel: '개 파일',
      entryLabel: '진입 파일',
      sizeLabel: '크기',
      largeFileWarning:
        '대용량 파일({size})입니다. 모바일이나 저사양 기기에서는 메모리 제한이 발생할 수 있습니다.',
      unsupportedExtError: '".{ext}" 형식은 {name}에서 지원하지 않습니다. 지원 형식: {expected}',
      howEyebrow: '사용 방법',
      howHeading: '{name} 사용법',
      techEyebrow: '기술 세부정보',
      techHeading: '엔진 정보 및 제한 사항',
      faqEyebrow: '자주 묻는 질문',
      faqHeading: '{name} FAQ',
      relatedHeading: '관련 변환 도구',
      connectorTo: '→',
    },
    docs: {
      metaTitle: '문서 및 기술 가이드 — htmlbench',
      metaDescription:
        '로컬 HTML/ZIP 렌더링 엔진, 가상 시계 동영상 변환, 지원 라이브러리 및 서버리스 개인정보 보호 문서.',
      breadcrumbDocs: '문서',
      eyebrow: '문서',
      heading: '가이드 및 엔진 레퍼런스',
      lead: 'ZIP 번들링부터 프레임 단위 동영상 출력까지 모든 변환이 브라우저에서 작동하는 방식을 확인하세요.',
      readGuide: '가이드 읽기',
      lookingForPrefix: '특정 변환기를 찾고 계신가요?',
      browseAllTools: '전체 38개 도구 보기',
      contents: '목차',
      moreGuides: '다른 가이드',
      updatedLabel: '업데이트',
    },
    privacy: {
      metaTitle: '개인정보 보호 및 로컬 처리 — htmlbench',
      metaDescription:
        'htmlbench가 HTML, ZIP, PDF, Office, 이미지, 데이터를 서버 업로드 없이 100% 로컬로 처리하는 방식을 안내합니다.',
      breadcrumb: '개인정보',
      eyebrow: '개인정보 및 아키텍처',
      heading: '개인정보 보호 및 로컬 처리',
      lead: 'htmlbench는 정적 Astro 사이트입니다. 백엔드, 데이터베이스, 외부 저장소가 전혀 없습니다.',
      cards: [
        {
          title: '파일 처리 방식',
          body: '파일은 File API로 RAM에만 읽힙니다. 홈 화면에서 넘긴 파일은 로컬 IndexedDB(`htmlbench-handoff`)에 잠시 저장된 후 도구 페이지가 읽는 즉시 삭제됩니다.',
        },
        {
          title: '격리된 HTML 미리보기',
          body: 'ZIP은 JSZip으로 메모리에서 풀리며 상대 CSS, JS, 이미지, `url()`은 Data URI로 변환되어 샌드박스 iframe에 표시됩니다.',
        },
        {
          title: '직접 확인하기',
          body: '개발자 도구 네트워크 탭을 열고 변환해도 파일이 포함된 POST 요청은 전혀 발생하지 않습니다.',
        },
        {
          title: '브라우저 코덱 제한',
          body: 'MP4는 WebCodecs H.264, AVIF는 기본 Canvas 인코더를 사용합니다. 미지원 환경에서는 가짜 파일을 만들지 않고 명확히 안내합니다.',
        },
      ],
      ctaPrefix: '더 자세한 기술 내용은',
      ctaLink: '문서 허브',
    },
    notFound: {
      metaTitle: '페이지를 찾을 수 없습니다 — htmlbench',
      metaDescription: '요청하신 페이지가 없습니다. htmlbench의 38개 로컬 변환 도구를 이용하세요.',
      eyebrow: 'ERROR 404',
      heading: '페이지를 찾을 수 없습니다',
      lead: '해당 URL에 일치하는 도구나 가이드가 없습니다. 홈 또는 문서 페이지로 이동하세요.',
      homeBtn: '홈으로 이동',
      docsBtn: '문서 보기',
    },
  },

  // =========================================================================
  // ITALIANO (it)
  // =========================================================================
  it: {
    skipToContent: 'Vai al contenuto principale',
    siteDescription:
      'Converti file HTML, progetti ZIP, PDF, documenti Office, immagini e dati strutturati localmente nel browser senza caricamenti su server.',
    nav: {
      homeLabel: 'Home htmlbench',
      docs: 'Docs',
      converterHome: 'Home convertitore',
      htmlToOther: 'HTML in altri formati',
      otherToHtml: 'Altri formati in HTML',
      documentation: 'Documentazione',
      privacy: 'Privacy e calcolo locale',
      toggleTheme: 'Cambia tema chiaro/scuro',
      openMenu: 'Apri il menu di navigazione',
      chooseLanguage: 'Scegli lingua',
    },
    footer: {
      summary:
        '38 convertitori client-side per HTML, progetti ZIP, documenti, immagini, animazioni e dati. Tutto viene elaborato localmente nel browser.',
      home: 'Home',
      allTools: 'Tutti gli strumenti',
      docs: 'Documentazione',
      renderingGuide: 'Motore di rendering HTML',
      videoGuide: 'Rendering video e animazioni',
      privacy: 'Privacy e calcolo locale',
      copyright: '© 2026 htmlbench. Zero caricamenti su server.',
    },
    home: {
      metaTitle: 'htmlbench — Converti file HTML e documenti localmente',
      metaDescription:
        'Converti HTML e progetti ZIP in PDF, DOCX, immagini, MP4, WebM e GIF — oppure trasforma documenti, immagini e dati in HTML pulito nel browser.',
      tabHtmlTo: 'HTML in altro',
      tabToHtml: 'Altro in HTML',
      eyebrowAll: '38 STRUMENTI LOCALI · ZERO UPLOAD',
      eyebrowToHtml: '19 STRUMENTI LOCALI · IN HTML',
      h1: 'Converti file HTML localmente',
      leadAll:
        'Trasforma HTML o progetti ZIP in PDF, DOCX, immagini, MP4, WebM e GIF — o riconverti file in HTML. Tutto resta sul tuo dispositivo.',
      leadToHtml:
        'Converti PDF, file Office, immagini e dati strutturati in HTML pulito e portatile direttamente nel browser.',
      dropTitleAll: 'Trascina un file HTML, un progetto ZIP o un documento',
      dropTitleToHtml: 'Trascina un PDF, DOCX, un’immagine o file di dati',
      or: 'oppure',
      clickToBrowse: 'sfoglia i file',
      dropDetectHint: 'per rilevare automaticamente i convertitori compatibili',
      chipLocal: '100% locale',
      chooseOutputFormat: 'Scegli il formato di output',
      clear: 'Cancella',
      opening: 'Apertura…',
      noConverterForExt:
        'Nessun convertitore supporta ancora ".{ext}". Prova HTML, ZIP, PDF, DOCX, Markdown, XLSX, CSV, PPTX, ODT, EPUB, RTF, SVG, PNG, JPG, WebP, GIF, JSON, XML o YAML.',
      popular: 'Popolari:',
      filterAll: 'Tutti',
      toolsSuffix: 'strumenti',
      toolSuffix: 'strumento',
      searchPlaceholder: 'Cerca (pdf, mp4, json)',
      searchLabel: 'Cerca strumenti di conversione',
      emptyTitle: 'Nessun convertitore trovato.',
      emptySubtitle: 'Prova a cercare un’estensione come pdf, docx, webp o json.',
      htmlToEyebrow: 'ESPORTA DA HTML',
      htmlToHeading: 'HTML in altri formati',
      htmlToSub: 'Supporta file HTML singoli o progetti ZIP con CSS, JS, immagini e font locali.',
      toHtmlEyebrow: 'CONVERTI IN HTML',
      toHtmlHeading: 'Altri formati in HTML',
      toHtmlSub: 'Genera documenti HTML autonomi e portatili con risorse locali incorporate.',
      matrixEyebrow: 'PANORAMICA FORMATI',
      matrixHeading: 'Formati supportati e motori locali',
      matrixSub: 'Ogni strumento carica la propria libreria solo su richiesta nella scheda del browser.',
      matrixCols: ['Categoria', 'Formati', 'Motore client-side', 'Upload server'],
      matrixRows: [
        ['HTML in documenti', 'PDF, DOCX, Markdown, RTF, TXT', 'jsPDF, docx, Turndown, RTF/DOM nativo', 'Nessuno'],
        ['HTML in immagini', 'PNG, JPG, JPEG, WebP, SVG, BMP, AVIF', 'html-to-image, Canvas, BMP JS puro', 'Nessuno'],
        ['HTML in video', 'MP4, WebM, GIF, APNG', 'WebCodecs, mp4/webm-muxer, gifenc, UPNG', 'Nessuno'],
        ['Documenti in HTML', 'PDF, DOCX, ODT, EPUB, PPTX, XLSX, CSV, MD, RTF, TXT', 'PDF.js, Mammoth, JSZip, SheetJS, Marked', 'Nessuno'],
        ['Immagini e dati in HTML', 'SVG, PNG, JPG, JPEG, WebP, GIF, JSON, XML, YAML', 'Data URI File API, DOMParser, js-yaml', 'Nessuno'],
      ],
      pillars: [
        {
          eyebrow: 'PRIVACY',
          title: 'Zero caricamenti',
          body: 'Ogni parser, renderer ed encoder gira in questa scheda. I file restano in memoria locale e non lasciano il dispositivo.',
        },
        {
          eyebrow: 'PRESTAZIONI',
          title: 'Motori su richiesta',
          body: 'PDF.js, Mammoth, SheetJS, jsPDF e WebCodecs vengono caricati dinamicamente solo aprendo lo strumento scelto.',
        },
        {
          eyebrow: 'TRASPARENZA',
          title: 'Supporto onesto',
          body: 'I formati dipendenti dal browser (H.264 MP4 e AVIF) verificano la reale disponibilità invece di creare file falsi.',
        },
      ],
      docsCtaPrefix: 'Vuoi dettagli tecnici su ZIP, video con clock virtuale o librerie supportate?',
      docsCtaLink: 'Leggi la documentazione',
      faqEyebrow: 'DOMANDE FREQUENTI',
      faqHeading: 'Domande comuni',
      faqs: [
        {
          q: 'I miei file HTML, PDF o ZIP vengono caricati su un server?',
          a: 'No. htmlbench è un sito statico senza backend. I file vengono letti in RAM tramite File API, convertiti localmente e scaricati direttamente dal dispositivo.',
        },
        {
          q: 'Posso convertire una cartella web completa con CSS, JS, immagini e font?',
          a: 'Sì. Comprimila in `.zip`. htmlbench individua `index.html`, converte percorsi relativi, `@import`, `url()` e immagini in data URI e avvisa se mancano asset.',
        },
        {
          q: 'Come funziona il rendering MP4/WebM senza perdere fotogrammi?',
          a: 'Un clock virtuale mette in pausa animazioni CSS/Web e SVG SMIL, virtualizza `requestAnimationFrame` e codifica un fotogramma alla volta con WebCodecs.',
        },
        {
          q: 'Perché MP4 o AVIF risultano non supportati su alcuni browser?',
          a: 'Dipendono dai codec nativi del browser (WebCodecs H.264 e `canvas.toBlob("image/avif")`). Se assenti, htmlbench suggerisce WebM, GIF, WebP o PNG.',
        },
        {
          q: 'Funziona anche offline dopo il caricamento?',
          a: 'Sì. Una volta scaricato il modulo JavaScript dello strumento, puoi continuare a convertire senza connessione.',
        },
        {
          q: 'C’è un limite alla dimensione dei file?',
          a: 'Nessun limite server. Dipende esclusivamente dalla RAM del dispositivo e dai limiti Canvas del browser (fino a 16.000 px di altezza).',
        },
      ],
      toLabel: 'In {target}',
      toHtmlBtn: 'In HTML',
    },
    categories: {
      Documents: 'Documenti',
      Images: 'Immagini',
      'Video & animation': 'Video e animazioni',
      Other: 'Altro',
      'Images & graphics': 'Immagini e grafica',
      'Code & data': 'Codice e dati',
    },
    workspace: {
      breadcrumbHome: 'Home',
      localConverterTag: 'CONVERTITORE LOCALE',
      dropHtmlOrZip: 'Trascina un file HTML o un progetto ZIP qui',
      dropSource: 'Trascina un file {source} qui',
      or: 'oppure',
      clickToBrowse: 'sfoglia i file',
      loadSampleHtml: 'carica HTML di esempio',
      localOnlyChip: 'solo locale',
      selectedFile: 'File selezionato',
      replace: 'Sostituisci',
      clear: 'Cancella',
      retry: 'Riprova',
      preview: 'Anteprima',
      rendered: 'Renderizzato',
      source: 'Sorgente',
      inputPreviewLabel: 'Anteprima HTML di input (frame isolato)',
      inputImagePreviewLabel: 'Anteprima immagine di input',
      outputTextPreviewLabel: 'Anteprima testo di output',
      outputHtmlPreviewLabel: 'Anteprima HTML convertito',
      outputLabelPrefix: 'Anteprima {target}',
      settings: 'Impostazioni',
      convertTo: 'Converti in {target}',
      starting: 'Avvio…',
      pause: 'Pausa',
      resume: 'Riprendi',
      cancel: 'Annulla',
      conversionComplete: 'Conversione completata',
      download: 'Scarica {target}',
      copyClipboard: 'Copia testo negli appunti',
      copied: 'Copiato',
      cancelled: 'Conversione annullata.',
      inspectingProject: 'Analisi del progetto…',
      standaloneHtml: 'HTML autonomo',
      filesLabel: 'file',
      entryLabel: 'entry',
      sizeLabel: 'Dimensione',
      largeFileWarning:
        'File di grandi dimensioni ({size}). Su mobile possono valere limiti di memoria del browser.',
      unsupportedExtError: '".{ext}" non è supportato da {name}. Atteso: {expected}.',
      howEyebrow: 'COME CONVERTIRE',
      howHeading: 'Come usare {name}',
      techEyebrow: 'DETTAGLI TECNICI',
      techHeading: 'Note sul motore e limiti',
      faqEyebrow: 'DOMANDE FREQUENTI',
      faqHeading: 'Domande su {name}',
      relatedHeading: 'Conversioni correlate',
      connectorTo: 'in',
    },
    docs: {
      metaTitle: 'Documentazione e guide tecniche — htmlbench',
      metaDescription:
        'Documentazione tecnica sul motore locale HTML/ZIP, rendering video con clock virtuale, librerie supportate e privacy senza server.',
      breadcrumbDocs: 'Docs',
      eyebrow: 'DOCUMENTAZIONE',
      heading: 'Guide e riferimento tecnico',
      lead: 'Scopri come ogni convertitore lavora localmente nel browser, dal bundling ZIP al rendering video fotogramma per fotogramma.',
      readGuide: 'Leggi la guida',
      lookingForPrefix: 'Cerchi uno strumento specifico?',
      browseAllTools: 'Sfoglia tutti i 38 strumenti',
      contents: 'INDICE',
      moreGuides: 'ALTRE GUIDE',
      updatedLabel: 'Aggiornato',
    },
    privacy: {
      metaTitle: 'Privacy ed elaborazione locale — htmlbench',
      metaDescription:
        'Scopri come htmlbench elabora file HTML, ZIP, PDF, Office, immagini e dati al 100% in locale nel browser.',
      breadcrumb: 'Privacy',
      eyebrow: 'PRIVACY E ARCHITETTURA',
      heading: 'Privacy ed elaborazione locale',
      lead: 'htmlbench è un sito statico Astro. Nessun backend, nessun database, nessuno spazio di archiviazione esterno.',
      cards: [
        {
          title: 'Gestione dei file',
          body: 'I file vengono letti in RAM tramite File API. Il passaggio dalla home usa IndexedDB locale (`htmlbench-handoff`) e cancella i dati subito dopo il caricamento.',
        },
        {
          title: 'Anteprima HTML isolata',
          body: 'Gli archivi ZIP sono estratti con JSZip in memoria. CSS, script, immagini e `url()` relativi diventano data URI in un iframe sandbox.',
        },
        {
          title: 'Verificalo tu stesso',
          body: 'Apri la scheda Rete dei DevTools durante la conversione: vedrai zero richieste POST contenenti i tuoi file.',
        },
        {
          title: 'Limiti dei codec del browser',
          body: 'MP4 usa WebCodecs H.264 e AVIF l’encoder Canvas nativo. Se non disponibili, htmlbench lo segnala senza generare file falsi.',
        },
      ],
      ctaPrefix: 'Approfondisci i dettagli tecnici nella',
      ctaLink: 'documentazione',
    },
    notFound: {
      metaTitle: 'Pagina non trovata — htmlbench',
      metaDescription: 'La pagina richiesta non esiste. Esplora i 38 convertitori locali htmlbench.',
      eyebrow: 'ERRORE 404',
      heading: 'Pagina non trovata',
      lead: 'Questo indirizzo non corrisponde a nessuno strumento o guida. Torna alla home o alla documentazione.',
      homeBtn: 'Torna alla home',
      docsBtn: 'Vai alla documentazione',
    },
  },
};

