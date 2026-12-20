import { findConvertersForExtension } from '../lib/registry';
import { formatBytes, getExtension } from '../lib/utils/file';
import { stashPendingFile } from '../lib/utils/handoff';

interface HomeClientStrings {
  localePrefix: string;
  eyebrowAll: string;
  eyebrowToHtml: string;
  leadAll: string;
  leadToHtml: string;
  dropTitleAll: string;
  dropTitleToHtml: string;
  noConverterForExt: string;
  toolsSuffix: string;
  toolSuffix: string;
  opening: string;
  toLabel: string;
  toHtmlBtn: string;
}

function initHome() {
  const root = document.querySelector<HTMLElement>('[data-home-root]');
  const strings: HomeClientStrings = root?.dataset.i18n
    ? JSON.parse(root.dataset.i18n)
    : {
        localePrefix: '',
        eyebrowAll: '38 CLIENT-SIDE TOOLS · ZERO UPLOADS',
        eyebrowToHtml: '19 CLIENT-SIDE TOOLS · TO HTML',
        leadAll: '',
        leadToHtml: '',
        dropTitleAll: '',
        dropTitleToHtml: '',
        noConverterForExt: 'No converter supports ".{ext}" yet.',
        toolsSuffix: 'tools',
        toolSuffix: 'tool',
        opening: 'Opening…',
        toLabel: 'To {target}',
        toHtmlBtn: 'To HTML',
      };

  const searchInput = document.getElementById('tool-search') as HTMLInputElement | null;
  const clearSearchBtn = document.getElementById('clear-search') as HTMLButtonElement | null;
  const filterBtns = Array.from(document.querySelectorAll<HTMLButtonElement>('[data-filter-dir]'));
  const heroTabBtns = Array.from(document.querySelectorAll<HTMLButtonElement>('[data-hero-tab]'));
  const heroEyebrow = document.getElementById('hero-eyebrow');
  const heroLead = document.getElementById('hero-lead');
  const dropzoneTitle = document.getElementById('dropzone-title');
  const cards = Array.from(document.querySelectorAll<HTMLElement>('[data-tool-card]'));
  const sections = Array.from(document.querySelectorAll<HTMLElement>('[data-dir-section]'));
  const catGroups = Array.from(document.querySelectorAll<HTMLElement>('[data-cat-group]'));
  const emptyState = document.getElementById('search-empty');
  const countLabel = document.getElementById('visible-count');

  let activeDir = 'all';

  function syncDirectionButtons(dir: string) {
    for (const b of filterBtns) {
      const isActive = (b.dataset.filterDir || 'all') === dir;
      b.setAttribute('aria-pressed', String(isActive));
      b.classList.toggle('ui-tab-active', isActive);
      b.classList.toggle('text-ink', isActive);
      b.classList.toggle('text-muted', !isActive);
    }

    for (const tab of heroTabBtns) {
      const targetDir = tab.dataset.heroTab || 'html-to';
      const isActive = dir === 'to-html' ? targetDir === 'to-html' : targetDir === 'html-to';
      tab.setAttribute('aria-selected', String(isActive));
      tab.classList.toggle('ui-tab-active', isActive);
      tab.classList.toggle('text-muted', !isActive);
      tab.classList.toggle('hover:text-ink', !isActive);
    }

    if (dir === 'to-html') {
      if (heroEyebrow) heroEyebrow.textContent = strings.eyebrowToHtml;
      if (heroLead && strings.leadToHtml) heroLead.textContent = strings.leadToHtml;
      if (dropzoneTitle && strings.dropTitleToHtml) dropzoneTitle.textContent = strings.dropTitleToHtml;
    } else {
      if (heroEyebrow) heroEyebrow.textContent = strings.eyebrowAll;
      if (heroLead && strings.leadAll) heroLead.textContent = strings.leadAll;
      if (dropzoneTitle && strings.dropTitleAll) dropzoneTitle.textContent = strings.dropTitleAll;
    }
  }

  function applyFilters() {
    const query = (searchInput?.value || '').trim().toLowerCase();
    let visible = 0;

    if (clearSearchBtn) {
      clearSearchBtn.classList.toggle('hidden', query.length === 0);
    }

    for (const card of cards) {
      const dir = card.dataset.direction || '';
      const haystack = card.dataset.search || '';
      const matchDir = activeDir === 'all' || dir === activeDir;
      const matchQuery = !query || query.split(/\s+/).every((tok) => haystack.includes(tok));
      const show = matchDir && matchQuery;
      card.classList.toggle('hidden', !show);
      if (show) visible++;
    }

    for (const group of catGroups) {
      const hasVisible = group.querySelectorAll('[data-tool-card]:not(.hidden)').length > 0;
      group.classList.toggle('hidden', !hasVisible);
    }

    for (const section of sections) {
      const hasVisible = section.querySelectorAll('[data-tool-card]:not(.hidden)').length > 0;
      section.classList.toggle('hidden', !hasVisible);
    }

    if (emptyState) emptyState.classList.toggle('hidden', visible > 0);
    if (countLabel) {
      countLabel.textContent = `${visible} ${visible === 1 ? strings.toolSuffix : strings.toolsSuffix}`;
    }
  }

  searchInput?.addEventListener('input', applyFilters);
  clearSearchBtn?.addEventListener('click', () => {
    if (searchInput) {
      searchInput.value = '';
      searchInput.focus();
      applyFilters();
    }
  });

  for (const btn of filterBtns) {
    btn.addEventListener('click', () => {
      activeDir = btn.dataset.filterDir || 'all';
      syncDirectionButtons(activeDir);
      applyFilters();
    });
  }

  for (const tab of heroTabBtns) {
    tab.addEventListener('click', () => {
      activeDir = tab.dataset.heroTab || 'html-to';
      syncDirectionButtons(activeDir);
      applyFilters();
    });
  }

  const dropzone = document.getElementById('home-dropzone');
  const fileInput = document.getElementById('home-file-input') as HTMLInputElement | null;
  const detectPanel = document.getElementById('home-detect-panel');
  const detectTitle = document.getElementById('home-detect-title');
  const detectMeta = document.getElementById('home-detect-meta');
  const detectTargets = document.getElementById('home-detect-targets');
  const detectClear = document.getElementById('home-detect-clear');
  const detectError = document.getElementById('home-detect-error');

  let currentFile: File | null = null;

  function clearDetection() {
    currentFile = null;
    if (fileInput) fileInput.value = '';
    detectPanel?.classList.add('hidden');
    detectError?.classList.add('hidden');
  }

  function handleFile(file: File) {
    currentFile = file;
    const ext = getExtension(file.name);
    const matches = findConvertersForExtension(ext);

    if (matches.length === 0) {
      detectPanel?.classList.add('hidden');
      if (detectError) {
        detectError.textContent = strings.noConverterForExt.replace('{ext}', ext || 'unknown');
        detectError.classList.remove('hidden');
      }
      return;
    }

    detectError?.classList.add('hidden');
    if (detectTitle) detectTitle.textContent = file.name;
    if (detectMeta) {
      detectMeta.textContent = `${formatBytes(file.size)} · ${matches.length} ${matches.length === 1 ? strings.toolSuffix : strings.toolsSuffix}`;
    }
    if (detectTargets) {
      detectTargets.innerHTML = '';
      for (const tool of matches) {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'ui-pill-control px-3 py-1.5 text-[13px] font-medium text-ink';
        btn.textContent =
          tool.direction === 'html-to'
            ? strings.toLabel.replace('{target}', tool.targetLabel)
            : strings.toHtmlBtn;
        btn.title = tool.name;
        btn.addEventListener('click', async () => {
          btn.disabled = true;
          btn.textContent = strings.opening;
          if (currentFile) {
            await stashPendingFile(currentFile);
          }
          window.location.href = `${strings.localePrefix}/convert/${tool.slug}/?handoff=1`;
        });
        detectTargets.appendChild(btn);
      }
    }
    detectPanel?.classList.remove('hidden');
  }

  detectClear?.addEventListener('click', clearDetection);

  fileInput?.addEventListener('change', () => {
    const file = fileInput.files?.[0];
    if (file) handleFile(file);
  });

  if (dropzone) {
    ['dragenter', 'dragover'].forEach((evt) => {
      dropzone.addEventListener(evt, (e) => {
        e.preventDefault();
        dropzone.classList.add('dropzone-active');
      });
    });
    ['dragleave', 'drop'].forEach((evt) => {
      dropzone.addEventListener(evt, (e) => {
        e.preventDefault();
        dropzone.classList.remove('dropzone-active');
      });
    });
    dropzone.addEventListener('drop', (e) => {
      const dt = (e as DragEvent).dataTransfer;
      const file = dt?.files?.[0];
      if (file) handleFile(file);
    });
  }

  document.addEventListener('keydown', (e) => {
    if (
      e.key === '/' &&
      document.activeElement?.tagName !== 'INPUT' &&
      document.activeElement?.tagName !== 'TEXTAREA'
    ) {
      e.preventDefault();
      searchInput?.focus();
    }
  });

  syncDirectionButtons(activeDir);
  applyFilters();
}

initHome();
