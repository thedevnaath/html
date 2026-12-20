import { getConverterBySlug } from '../lib/registry';
import { runConversion } from '../lib/engines';
import type { ConversionResult, ProjectBundle } from '../lib/types';
import { createConversionControl, downloadBlob, formatBytes, getExtension } from '../lib/utils/file';
import { consumePendingFile } from '../lib/utils/handoff';
import { loadHtmlProjectBundle } from '../lib/utils/html-engine';

const SAMPLE_HTML = `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8" />
  <title>Sample HTML Document</title>
  <style>
    body {
      margin: 0;
      padding: 48px;
      font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif;
      background: #f7f8f9;
      color: #181c20;
    }
    .sheet {
      max-width: 720px;
      margin: 0 auto;
      background: #ffffff;
      border: 1px solid #dde2e7;
      border-radius: 6px;
      padding: 36px;
    }
    h1 { margin: 0 0 12px; font-size: 28px; color: #1a4b8c; }
    p { line-height: 1.6; color: #434c56; }
    .pulse {
      width: 48px;
      height: 48px;
      border-radius: 999px;
      background: #1a4b8c;
      margin: 24px 0 8px;
      animation: slide 3s ease-in-out infinite alternate;
    }
    @keyframes slide {
      from { transform: translateX(0); opacity: 0.7; }
      to { transform: translateX(220px); opacity: 1; }
    }
    table { width: 100%; border-collapse: collapse; margin-top: 20px; font-size: 14px; }
    th, td { border: 1px solid #dde2e7; padding: 8px 12px; text-align: left; }
    th { background: #eef3f9; }
  </style>
</head>
<body>
  <div class="sheet">
    <h1>Quarterly Summary</h1>
    <p>This sample HTML file demonstrates local rendering, typography, tables, and CSS keyframe animation inside htmlbench.</p>
    <div class="pulse"></div>
    <table>
      <thead>
        <tr><th>Quarter</th><th>Output</th><th>Status</th></tr>
      </thead>
      <tbody>
        <tr><td>Q1</td><td>Local PDF &amp; PNG</td><td>Ready</td></tr>
        <tr><td>Q2</td><td>Frame-accurate WebM</td><td>Ready</td></tr>
      </tbody>
    </table>
  </div>
</body>
</html>`;

async function initWorkspace() {
  const root = document.querySelector<HTMLElement>('[data-converter-root]');
  if (!root) return;
  const slug = root.dataset.converterSlug || '';
  const converter = getConverterBySlug(slug);
  if (!converter) return;

  const wsI18n: Record<string, string> = root.dataset.i18n ? JSON.parse(root.dataset.i18n) : {};
  const tr = (key: string, fallback: string, vars: Record<string, string> = {}) => {
    let s = wsI18n[key] || fallback;
    for (const [k, v] of Object.entries(vars)) s = s.replace(`{${k}}`, v);
    return s;
  };

  const dropzone = document.getElementById('ws-dropzone')!;
  const fileInput = document.getElementById('ws-file-input') as HTMLInputElement;
  const replaceInput = document.getElementById('ws-replace-input') as HTMLInputElement;
  const sampleBtn = document.getElementById('ws-sample-btn') as HTMLButtonElement | null;
  const fileCard = document.getElementById('ws-file-card')!;
  const fileNameEl = document.getElementById('ws-file-name')!;
  const fileMetaEl = document.getElementById('ws-file-meta')!;
  const bundleWarningsEl = document.getElementById('ws-bundle-warnings')!;
  const clearBtn = document.getElementById('ws-clear-btn')!;
  const sizeWarning = document.getElementById('ws-size-warning')!;
  const errorBox = document.getElementById('ws-error')!;
  const errorText = document.getElementById('ws-error-text')!;
  const retryBtn = document.getElementById('ws-retry-btn')!;

  const previewPanel = document.getElementById('ws-preview-panel')!;
  const previewLabel = document.getElementById('ws-preview-label')!;
  const previewTabs = document.getElementById('ws-preview-tabs')!;
  const previewIframe = document.getElementById('ws-preview-iframe') as HTMLIFrameElement;
  const previewImageWrap = document.getElementById('ws-preview-image-wrap')!;
  const previewImg = document.getElementById('ws-preview-img') as HTMLImageElement;
  const previewVideoWrap = document.getElementById('ws-preview-video-wrap')!;
  const previewVideo = document.getElementById('ws-preview-video') as HTMLVideoElement;
  const previewText = document.getElementById('ws-preview-text')!;

  const settingsForm = document.getElementById('ws-settings-form') as HTMLFormElement;
  const convertBtn = document.getElementById('ws-convert-btn') as HTMLButtonElement;
  const progressWrap = document.getElementById('ws-progress-wrap')!;
  const progressLabel = document.getElementById('ws-progress-label')!;
  const progressPct = document.getElementById('ws-progress-pct')!;
  const progressBar = document.getElementById('ws-progress-bar')!;
  const progressDetail = document.getElementById('ws-progress-detail')!;
  const pauseBtn = document.getElementById('ws-pause-btn') as HTMLButtonElement | null;
  const cancelBtn = document.getElementById('ws-cancel-btn') as HTMLButtonElement | null;

  const resultCard = document.getElementById('ws-result-card')!;
  const resultName = document.getElementById('ws-result-name')!;
  const resultMeta = document.getElementById('ws-result-meta')!;
  const downloadBtn = document.getElementById('ws-download-btn') as HTMLButtonElement;
  const copyBtn = document.getElementById('ws-copy-btn') as HTMLButtonElement;

  let currentFile: File | null = null;
  let currentBundle: ProjectBundle | null = null;
  let currentResult: ConversionResult | null = null;
  let currentObjectUrl: string | null = null;
  let activeControl: ReturnType<typeof createConversionControl> | null = null;
  let currentPreviewHtml: string | null = null;
  let activePreviewTab: 'rendered' | 'source' = 'rendered';

  function revokeResultUrl() {
    if (currentObjectUrl) {
      URL.revokeObjectURL(currentObjectUrl);
      currentObjectUrl = null;
    }
  }

  function hideAllPreviews() {
    previewIframe.classList.add('hidden');
    previewImageWrap.classList.add('hidden');
    previewVideoWrap.classList.add('hidden');
    previewText.classList.add('hidden');
    previewTabs.classList.add('hidden');
  }

  function showHtmlPreview(html: string, label: string) {
    currentPreviewHtml = html;
    hideAllPreviews();
    previewPanel.classList.remove('hidden');
    previewLabel.textContent = label;
    previewTabs.classList.remove('hidden');

    if (activePreviewTab === 'rendered') {
      previewIframe.srcdoc = html;
      previewIframe.classList.remove('hidden');
    } else {
      previewText.textContent = html.length > 40000 ? html.slice(0, 40000) + '\n… (truncated for display)' : html;
      previewText.classList.remove('hidden');
    }
  }

  // Preview tab switchers
  for (const tabBtn of Array.from(previewTabs.querySelectorAll<HTMLButtonElement>('[data-preview-tab]'))) {
    tabBtn.addEventListener('click', () => {
      activePreviewTab = (tabBtn.dataset.previewTab as 'rendered' | 'source') || 'rendered';
      for (const b of Array.from(previewTabs.querySelectorAll<HTMLButtonElement>('[data-preview-tab]'))) {
        const active = b === tabBtn;
        b.classList.toggle('bg-surface', active);
        b.classList.toggle('border', active);
        b.classList.toggle('border-rule', active);
        b.classList.toggle('text-ink', active);
        b.classList.toggle('font-medium', active);
        b.classList.toggle('text-muted', !active);
      }
      if (currentPreviewHtml) {
        showHtmlPreview(currentPreviewHtml, previewLabel.textContent || 'Preview');
      }
    });
  }

  // Update live readouts for range/color inputs
  settingsForm.addEventListener('input', (e) => {
    const target = e.target as HTMLInputElement;
    if (target.type === 'range') {
      const readout = settingsForm.querySelector(`[data-range-value="${target.name}"]`);
      const def = converter.settings.find((s) => s.key === target.name);
      if (readout) readout.textContent = `${target.value}${def?.unit || ''}`;
    } else if (target.type === 'color') {
      const readout = settingsForm.querySelector(`[data-color-value="${target.name}"]`);
      if (readout) readout.textContent = target.value;
    }
  });

  function readSettings(): Record<string, string | number | boolean> {
    const out: Record<string, string | number | boolean> = {};
    for (const s of converter.settings) {
      const el = settingsForm.elements.namedItem(s.key) as HTMLInputElement | HTMLSelectElement | null;
      if (!el) {
        out[s.key] = s.defaultValue;
        continue;
      }
      if (s.type === 'checkbox') {
        out[s.key] = (el as HTMLInputElement).checked;
      } else if (s.type === 'number' || s.type === 'range') {
        out[s.key] = Number(el.value);
      } else {
        out[s.key] = el.value;
      }
    }
    return out;
  }

  function showError(message: string) {
    errorText.textContent = message;
    errorBox.classList.remove('hidden');
  }

  function clearError() {
    errorBox.classList.add('hidden');
  }

  function resetAll() {
    activeControl?.cancel();
    activeControl = null;
    currentBundle?.revokeBlobUrls();
    currentBundle = null;
    currentFile = null;
    currentResult = null;
    currentPreviewHtml = null;
    revokeResultUrl();
    fileInput.value = '';
    replaceInput.value = '';

    dropzone.classList.remove('hidden');
    fileCard.classList.add('hidden');
    bundleWarningsEl.classList.add('hidden');
    sizeWarning.classList.add('hidden');
    previewPanel.classList.add('hidden');
    resultCard.classList.add('hidden');
    progressWrap.classList.add('hidden');
    clearError();
    convertBtn.disabled = true;
    convertBtn.textContent = tr('convertTo', `Convert to ${converter.targetLabel}`, { target: converter.targetLabel });
  }

  async function handleFileSelected(file: File) {
    clearError();
    resultCard.classList.add('hidden');
    revokeResultUrl();
    currentResult = null;
    currentBundle?.revokeBlobUrls();
    currentBundle = null;

    const ext = getExtension(file.name);
    if (!converter.sourceExtensions.includes(ext)) {
      showError(
        tr('unsupportedExtError', `".${ext || 'unknown'}" is not supported by ${converter.name}. Expected: ${converter.sourceExtensions.map((e) => '.' + e).join(', ')}.`, {
          ext: ext || 'unknown',
          name: root.dataset.converterName || converter.name,
          expected: converter.sourceExtensions.map((e) => '.' + e).join(', '),
        }),
      );
      return;
    }

    currentFile = file;
    dropzone.classList.add('hidden');
    fileCard.classList.remove('hidden');
    fileNameEl.textContent = file.name;
    fileMetaEl.textContent = formatBytes(file.size);

    if (file.size > 50 * 1024 * 1024) {
      sizeWarning.textContent = tr(
        'largeFileWarning',
        `Large file (${formatBytes(file.size)}). Browser memory limits may apply on mobile or low-powered devices.`,
        { size: formatBytes(file.size) },
      );
      sizeWarning.classList.remove('hidden');
    } else {
      sizeWarning.classList.add('hidden');
    }

    bundleWarningsEl.classList.add('hidden');
    bundleWarningsEl.innerHTML = '';

    if (converter.direction === 'html-to') {
      try {
        fileMetaEl.textContent = `${formatBytes(file.size)} · ${tr('inspectingProject', 'Inspecting project…')}`;
        const bundle = await loadHtmlProjectBundle(file);
        currentBundle = bundle;
        fileMetaEl.textContent =
          bundle.kind === 'zip'
            ? `${formatBytes(file.size)} · ${bundle.fileCount} ${tr('filesLabel', 'files')} · ${tr('entryLabel', 'entry')}: ${bundle.entryPath}`
            : `${formatBytes(file.size)} · ${tr('standaloneHtml', 'standalone HTML')}`;

        if (bundle.warnings.length > 0) {
          bundleWarningsEl.innerHTML = bundle.warnings
            .slice(0, 6)
            .map((w) => `<div>${w}</div>`)
            .join('');
          bundleWarningsEl.classList.remove('hidden');
        }

        activePreviewTab = 'rendered';
        previewLabel.textContent = tr('inputPreviewLabel', 'Input HTML preview (isolated frame)');
        showHtmlPreview(bundle.inlinedHtml, tr('inputPreviewLabel', 'Input HTML preview (isolated frame)'));
        convertBtn.disabled = false;
      } catch (err) {
        showError(err instanceof Error ? err.message : String(err));
        convertBtn.disabled = true;
      }
    } else {
      convertBtn.disabled = false;
      // Preview image inputs directly
      if (['jpg', 'jpeg', 'png', 'webp', 'gif', 'svg'].includes(ext)) {
        hideAllPreviews();
        previewPanel.classList.remove('hidden');
        previewLabel.textContent = tr('inputImagePreviewLabel', 'Input image preview');
        const url = URL.createObjectURL(file);
        currentObjectUrl = url;
        previewImg.src = url;
        previewImageWrap.classList.remove('hidden');
      } else {
        previewPanel.classList.add('hidden');
      }
    }
  }

  async function executeConversion() {
    if (!currentFile) return;
    clearError();
    resultCard.classList.add('hidden');
    copyBtn.classList.add('hidden');

    const control = createConversionControl();
    activeControl = control;
    const settings = readSettings();

    convertBtn.disabled = true;
    progressWrap.classList.remove('hidden');
    progressBar.style.width = '4%';
    progressLabel.textContent = tr('starting', 'Starting…');
    progressPct.textContent = '';
    progressDetail.textContent = '';
    if (pauseBtn) pauseBtn.textContent = tr('pause', 'Pause');

    try {
      const result = await runConversion(
        slug,
        currentFile,
        currentBundle,
        settings,
        (u) => {
          progressLabel.textContent = u.label;
          if (u.percent !== null) {
            const pct = Math.max(0, Math.min(100, Math.round(u.percent)));
            progressBar.style.width = `${pct}%`;
            progressPct.textContent = `${pct}%`;
          }
          progressDetail.textContent = u.detail || '';
        },
        control,
      );

      currentResult = result;
      revokeResultUrl();
      currentObjectUrl = URL.createObjectURL(result.blob);

      resultName.textContent = result.filename;
      const metaLines = [`${tr('sizeLabel', 'Size')}: ${formatBytes(result.blob.size)}`];
      if (result.meta) {
        for (const [k, v] of Object.entries(result.meta)) {
          metaLines.push(`${k}: ${v}`);
        }
      }
      resultMeta.innerHTML = metaLines.map((line) => `<div>${line}</div>`).join('');
      resultCard.classList.remove('hidden');

      if (result.warnings && result.warnings.length > 0) {
        bundleWarningsEl.innerHTML = result.warnings.slice(0, 6).map((w) => `<div>${w}</div>`).join('');
        bundleWarningsEl.classList.remove('hidden');
      }

      if (result.textPreview) {
        hideAllPreviews();
        previewPanel.classList.remove('hidden');
        previewLabel.textContent = tr('outputTextPreviewLabel', 'Output text preview');
        previewText.textContent = result.textPreview;
        previewText.classList.remove('hidden');
        copyBtn.classList.remove('hidden');
      } else if (result.htmlPreview) {
        activePreviewTab = 'rendered';
        showHtmlPreview(result.htmlPreview, tr('outputHtmlPreviewLabel', 'Converted HTML preview'));
        copyBtn.classList.remove('hidden');
      } else if (result.mimeType.startsWith('image/')) {
        hideAllPreviews();
        previewPanel.classList.remove('hidden');
        previewLabel.textContent = tr('outputLabelPrefix', `Output ${converter.targetLabel} preview`, { target: converter.targetLabel });
        previewImg.src = currentObjectUrl;
        previewImageWrap.classList.remove('hidden');
      } else if (result.mimeType.startsWith('video/')) {
        hideAllPreviews();
        previewPanel.classList.remove('hidden');
        previewLabel.textContent = tr('outputLabelPrefix', `Output ${converter.targetLabel} preview`, { target: converter.targetLabel });
        previewVideo.src = currentObjectUrl;
        previewVideoWrap.classList.remove('hidden');
      }
    } catch (err) {
      if (err instanceof DOMException && err.name === 'AbortError') {
        showError(tr('cancelled', 'Conversion cancelled.'));
      } else {
        showError(err instanceof Error ? err.message : String(err));
      }
    } finally {
      activeControl = null;
      progressWrap.classList.add('hidden');
      convertBtn.disabled = !currentFile;
    }
  }

  // Event wiring
  fileInput.addEventListener('change', () => {
    const f = fileInput.files?.[0];
    if (f) handleFileSelected(f);
  });
  replaceInput.addEventListener('change', () => {
    const f = replaceInput.files?.[0];
    if (f) handleFileSelected(f);
  });
  clearBtn.addEventListener('click', resetAll);
  convertBtn.addEventListener('click', executeConversion);
  retryBtn.addEventListener('click', executeConversion);

  pauseBtn?.addEventListener('click', () => {
    if (!activeControl) return;
    if (activeControl.isPaused()) {
      activeControl.resume();
      pauseBtn.textContent = tr('pause', 'Pause');
    } else {
      activeControl.pause();
      pauseBtn.textContent = tr('resume', 'Resume');
    }
  });

  cancelBtn?.addEventListener('click', () => {
    activeControl?.cancel();
  });

  downloadBtn.addEventListener('click', () => {
    if (!currentResult) return;
    downloadBlob(currentResult.blob, currentResult.filename);
  });

  copyBtn.addEventListener('click', async () => {
    if (!currentResult) return;
    const text = await currentResult.blob.text();
    await navigator.clipboard.writeText(text);
    const original = copyBtn.textContent;
    copyBtn.textContent = tr('copied', 'Copied');
    setTimeout(() => {
      copyBtn.textContent = original || tr('copyClipboard', 'Copy text to clipboard');
    }, 1800);
  });

  sampleBtn?.addEventListener('click', () => {
    const sampleFile = new File([SAMPLE_HTML], 'sample-report.html', { type: 'text/html' });
    handleFileSelected(sampleFile);
  });

  // Drag & drop on dropzone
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
    const f = (e as DragEvent).dataTransfer?.files?.[0];
    if (f) handleFileSelected(f);
  });

  // Consume homepage file handoff if present
  const params = new URLSearchParams(window.location.search);
  if (params.get('handoff') === '1') {
    const pending = await consumePendingFile();
    if (pending) {
      await handleFileSelected(pending);
      window.history.replaceState({}, '', window.location.pathname);
    }
  }
}

initWorkspace();
