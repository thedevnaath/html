import type { ConversionControl, ConversionResult, ProgressUpdate, ProjectBundle } from '../types';
import { safeOutputFilename } from '../utils/file';
import { mountHiddenHtmlIframe, type HiddenIframeHandle } from '../utils/html-engine';

const VIRTUAL_CLOCK_SCRIPT = `
<script>
(function() {
  var __time = 0;
  var __baseDate = Date.now();
  var __rafId = 1;
  var __rafQueue = [];
  var __origPerfNow = performance.now.bind(performance);
  var __origDateNow = Date.now.bind(Date);
  var __origRaf = window.requestAnimationFrame.bind(window);
  var __active = false;

  window.__htmlbenchStartVirtualClock = function() {
    if (__active) return;
    __active = true;
    performance.now = function() { return __time; };
    Date.now = function() { return __baseDate + __time; };
    window.requestAnimationFrame = function(cb) {
      var id = __rafId++;
      __rafQueue.push({ id: id, cb: cb });
      return id;
    };
    window.cancelAnimationFrame = function(id) {
      __rafQueue = __rafQueue.filter(function(item) { return item.id !== id; });
    };
  };

  window.__htmlbenchSeek = function(timeMs) {
    __time = timeMs;
    try {
      var anims = document.getAnimations ? document.getAnimations({ subtree: true }) : [];
      for (var i = 0; i < anims.length; i++) {
        try {
          anims[i].pause();
          anims[i].currentTime = timeMs;
        } catch (e) {}
      }
    } catch (e) {}

    try {
      var svgs = document.querySelectorAll('svg');
      for (var s = 0; s < svgs.length; s++) {
        var svg = svgs[s];
        if (typeof svg.pauseAnimations === 'function') svg.pauseAnimations();
        if (typeof svg.setCurrentTime === 'function') svg.setCurrentTime(timeMs / 1000);
      }
    } catch (e) {}

    if (__active && __rafQueue.length > 0) {
      var pending = __rafQueue.slice();
      __rafQueue = [];
      for (var j = 0; j < pending.length; j++) {
        try {
          pending[j].cb(timeMs);
        } catch (e) {}
      }
    }

    try {
      window.dispatchEvent(new CustomEvent('htmlbench:frame', { detail: { timeMs: timeMs, timeSec: timeMs / 1000 } }));
    } catch (e) {}
  };

  window.__htmlbenchRestoreClock = function() {
    if (!__active) return;
    __active = false;
    performance.now = __origPerfNow;
    Date.now = __origDateNow;
    window.requestAnimationFrame = __origRaf;
  };
})();
</script>
`;

function injectVirtualClock(html: string): string {
  if (/<head[^>]*>/i.test(html)) {
    return html.replace(/<head[^>]*>/i, (m) => `${m}\n${VIRTUAL_CLOCK_SCRIPT}`);
  }
  return `${VIRTUAL_CLOCK_SCRIPT}\n${html}`;
}

function isPureCanvasScene(doc: Document): HTMLCanvasElement | null {
  const canvases = doc.querySelectorAll('canvas');
  if (canvases.length !== 1) return null;
  const c = canvases[0];
  const bodyChildren = Array.from(doc.body.children).filter(
    (el) => !['SCRIPT', 'STYLE', 'NOSCRIPT'].includes(el.tagName),
  );
  if (bodyChildren.length === 1 && bodyChildren[0] === c) return c;
  return null;
}

async function captureFrameToCanvas(
  handle: HiddenIframeHandle,
  outCanvas: HTMLCanvasElement,
  outCtx: CanvasRenderingContext2D,
  width: number,
  height: number,
  transparent: boolean,
  backgroundColor: string,
  toCanvasFn: typeof import('html-to-image').toCanvas,
): Promise<void> {
  if (!transparent) {
    outCtx.fillStyle = backgroundColor;
    outCtx.fillRect(0, 0, width, height);
  } else {
    outCtx.clearRect(0, 0, width, height);
  }

  const soloCanvas = isPureCanvasScene(handle.doc);
  if (soloCanvas && soloCanvas.width > 0 && soloCanvas.height > 0) {
    outCtx.drawImage(soloCanvas, 0, 0, width, height);
    return;
  }

  const snap = await toCanvasFn(handle.doc.documentElement, {
    width,
    height,
    pixelRatio: 1,
    backgroundColor: transparent ? undefined : backgroundColor,
    cacheBust: false,
    skipAutoScale: true,
    style: {
      margin: '0',
      width: `${width}px`,
      height: `${height}px`,
      overflow: 'hidden',
    },
  });
  outCtx.drawImage(snap, 0, 0, width, height);
}

async function pickSupportedVideoCodec(
  candidates: string[],
  width: number,
  height: number,
  bitrate: number,
  framerate: number,
): Promise<string | null> {
  if (typeof VideoEncoder === 'undefined' || typeof VideoEncoder.isConfigSupported !== 'function') {
    return null;
  }
  for (const codec of candidates) {
    try {
      const support = await VideoEncoder.isConfigSupported({
        codec,
        width,
        height,
        bitrate,
        framerate,
      });
      if (support.supported) return codec;
    } catch {
      // Try next codec candidate
    }
  }
  return null;
}

export async function convertHtmlToVideo(
  slug: string,
  file: File,
  bundle: ProjectBundle,
  settings: Record<string, string | number | boolean>,
  onProgress: (u: ProgressUpdate) => void,
  control: ConversionControl,
): Promise<ConversionResult> {
  const isMp4 = slug === 'html-to-mp4';
  const isWebm = slug === 'html-to-webm';
  const isGif = slug === 'html-to-gif';
  const isApng = slug === 'html-to-apng';

  let width = Math.max(160, Math.min(1920, Number(settings.width) || (isGif || isApng ? 640 : 1280)));
  let height = Math.max(120, Math.min(1080, Number(settings.height) || (isGif || isApng ? 360 : 720)));
  // Ensure even dimensions for video codecs
  if (isMp4 || isWebm) {
    width = width % 2 === 0 ? width : width + 1;
    height = height % 2 === 0 ? height : height + 1;
  }

  const duration = Math.max(0.5, Math.min(60, Number(settings.duration) || 3));
  const fps = Math.max(4, Math.min(60, Number(settings.fps) || (isGif || isApng ? 12 : 30)));
  const totalFrames = Math.max(2, Math.round(duration * fps));
  const frameDurationUs = Math.round(1_000_000 / fps);
  const frameDelayMs = Math.round(1000 / fps);
  const bitrate = Math.max(500_000, (Number(settings.bitrateMbps) || 4) * 1_000_000);
  const captureMode = String(settings.captureMode || 'deterministic');
  const transparent = (isApng) ? Boolean(settings.transparent) : false;
  const backgroundColor = String(settings.backgroundColor || '#ffffff');
  const warnings = [...bundle.warnings];

  const htmlWithClock = captureMode === 'deterministic'
    ? injectVirtualClock(bundle.inlinedHtml)
    : bundle.inlinedHtml;

  onProgress({ percent: 2, label: 'Initializing isolated animation stage…' });

  const handle = await mountHiddenHtmlIframe(htmlWithClock, {
    width,
    height,
    allowScripts: true,
    transparent,
    backgroundColor,
  });

  const outCanvas = document.createElement('canvas');
  outCanvas.width = width;
  outCanvas.height = height;
  const outCtx = outCanvas.getContext('2d', { willReadFrequently: isGif || isApng })!;

  try {
    const winAny = handle.win as Window & {
      __htmlbenchStartVirtualClock?: () => void;
      __htmlbenchSeek?: (t: number) => void;
    };
    if (captureMode === 'deterministic') {
      winAny.__htmlbenchStartVirtualClock?.();
    }

    const { toCanvas } = await import('html-to-image');

    // =========================================================================
    // GIF Export (gifenc)
    // =========================================================================
    if (isGif) {
      const { GIFEncoder, quantize, applyPalette } = await import('gifenc');
      const encoder = GIFEncoder();
      const repeat = Number(settings.repeat ?? 0);

      for (let i = 0; i < totalFrames; i++) {
        if (control.signal.aborted) throw new DOMException('Cancelled', 'AbortError');
        await control.waitIfPaused();

        const timeMs = i * frameDelayMs;
        if (captureMode === 'deterministic') {
          winAny.__htmlbenchSeek?.(timeMs);
          await new Promise<void>((r) => setTimeout(r, 0));
        } else if (i > 0) {
          await new Promise<void>((r) => setTimeout(r, frameDelayMs));
        }

        await captureFrameToCanvas(handle, outCanvas, outCtx, width, height, false, backgroundColor, toCanvas);
        const { data } = outCtx.getImageData(0, 0, width, height);
        const palette = quantize(data, 256);
        const index = applyPalette(data, palette);
        encoder.writeFrame(index, width, height, {
          palette,
          delay: frameDelayMs,
          repeat: i === 0 ? repeat : undefined,
        });

        const pct = Math.round(((i + 1) / totalFrames) * 95);
        onProgress({
          percent: pct,
          label: `Rendering frame ${i + 1} of ${totalFrames}`,
          detail: `${(timeMs / 1000).toFixed(2)}s / ${duration.toFixed(1)}s`,
        });
      }

      onProgress({ percent: 97, label: 'Finalizing GIF stream…' });
      encoder.finish();
      const bytes = encoder.bytes();
      const blob = new Blob([bytes.buffer as ArrayBuffer], { type: 'image/gif' });
      onProgress({ percent: 100, label: 'GIF ready' });

      return {
        blob,
        filename: safeOutputFilename(file.name, 'gif'),
        mimeType: 'image/gif',
        warnings,
        meta: {
          Frames: totalFrames,
          Resolution: `${width} × ${height} px`,
          Duration: `${duration}s @ ${fps} fps`,
        },
      };
    }

    // =========================================================================
    // APNG Export (upng-js)
    // =========================================================================
    if (isApng) {
      const upngModule = await import('upng-js');
      const UPNG = upngModule.default || upngModule;
      const frames: ArrayBuffer[] = [];
      const delays: number[] = [];
      const cnum = Number(settings.colors) || 0;

      for (let i = 0; i < totalFrames; i++) {
        if (control.signal.aborted) throw new DOMException('Cancelled', 'AbortError');
        await control.waitIfPaused();

        const timeMs = i * frameDelayMs;
        if (captureMode === 'deterministic') {
          winAny.__htmlbenchSeek?.(timeMs);
          await new Promise<void>((r) => setTimeout(r, 0));
        } else if (i > 0) {
          await new Promise<void>((r) => setTimeout(r, frameDelayMs));
        }

        await captureFrameToCanvas(handle, outCanvas, outCtx, width, height, transparent, backgroundColor, toCanvas);
        const imgData = outCtx.getImageData(0, 0, width, height);
        frames.push(imgData.data.buffer.slice(0));
        delays.push(frameDelayMs);

        onProgress({
          percent: Math.round(((i + 1) / totalFrames) * 85),
          label: `Capturing frame ${i + 1} of ${totalFrames}`,
          detail: `${(timeMs / 1000).toFixed(2)}s / ${duration.toFixed(1)}s`,
        });
      }

      onProgress({ percent: 90, label: 'Encoding APNG frames…' });
      const apngBuffer = UPNG.encode(frames, width, height, cnum, delays);
      const blob = new Blob([apngBuffer], { type: 'image/apng' });
      onProgress({ percent: 100, label: 'APNG ready' });

      return {
        blob,
        filename: safeOutputFilename(file.name, 'png', '-animated'),
        mimeType: 'image/apng',
        warnings,
        meta: {
          Frames: totalFrames,
          Resolution: `${width} × ${height} px`,
          Duration: `${duration}s @ ${fps} fps`,
          Colors: cnum === 0 ? 'Lossless 24-bit' : `${cnum} colors`,
        },
      };
    }

    // =========================================================================
    // MP4 Export (WebCodecs H.264 + mp4-muxer)
    // =========================================================================
    if (isMp4) {
      const codec = await pickSupportedVideoCodec(
        ['avc1.42001f', 'avc1.4d002a', 'avc1.640028', 'avc1.42E01E'],
        width,
        height,
        bitrate,
        fps,
      );

      if (!codec) {
        throw new Error(
          'Your browser does not expose WebCodecs H.264 encoding needed for genuine client-side MP4 output. Try Chromium/Chrome/Edge, or use HTML to WebM / HTML to GIF.',
        );
      }

      const { Muxer, ArrayBufferTarget } = await import('mp4-muxer');
      const target = new ArrayBufferTarget();
      const muxer = new Muxer({
        target,
        video: {
          codec: 'avc',
          width,
          height,
        },
        fastStart: 'in-memory',
      });

      const encoder = new VideoEncoder({
        output: (chunk, meta) => muxer.addVideoChunk(chunk, meta),
        error: (e) => {
          throw e;
        },
      });

      encoder.configure({
        codec,
        width,
        height,
        bitrate,
        framerate: fps,
      });

      for (let i = 0; i < totalFrames; i++) {
        if (control.signal.aborted) {
          encoder.close();
          throw new DOMException('Cancelled', 'AbortError');
        }
        await control.waitIfPaused();

        const timeMs = (i / fps) * 1000;
        if (captureMode === 'deterministic') {
          winAny.__htmlbenchSeek?.(timeMs);
          await new Promise<void>((r) => setTimeout(r, 0));
        } else if (i > 0) {
          await new Promise<void>((r) => setTimeout(r, frameDelayMs));
        }

        await captureFrameToCanvas(handle, outCanvas, outCtx, width, height, false, backgroundColor, toCanvas);

        const frame = new VideoFrame(outCanvas, {
          timestamp: i * frameDurationUs,
          duration: frameDurationUs,
        });
        encoder.encode(frame, { keyFrame: i % Math.max(1, fps) === 0 });
        frame.close();

        // Backpressure guard so memory stays bounded on low-powered devices
        while (encoder.encodeQueueSize > 8) {
          await new Promise((r) => setTimeout(r, 15));
        }

        onProgress({
          percent: Math.round(((i + 1) / totalFrames) * 94),
          label: `Encoding frame ${i + 1} of ${totalFrames}`,
          detail: `${(timeMs / 1000).toFixed(2)}s / ${duration.toFixed(1)}s`,
        });
      }

      onProgress({ percent: 96, label: 'Flushing MP4 muxer…' });
      await encoder.flush();
      encoder.close();
      muxer.finalize();

      const blob = new Blob([target.buffer], { type: 'video/mp4' });
      onProgress({ percent: 100, label: 'MP4 ready' });

      return {
        blob,
        filename: safeOutputFilename(file.name, 'mp4'),
        mimeType: 'video/mp4',
        warnings,
        meta: {
          Frames: totalFrames,
          Resolution: `${width} × ${height} px`,
          Duration: `${duration}s @ ${fps} fps`,
          Codec: codec,
          Mode: captureMode === 'deterministic' ? 'Virtual clock' : 'Real-time',
        },
      };
    }

    // =========================================================================
    // WebM Export (WebCodecs VP9/VP8 + webm-muxer, MediaRecorder fallback)
    // =========================================================================
    if (isWebm) {
      const codec = await pickSupportedVideoCodec(
        ['vp09.00.10.08', 'vp8'],
        width,
        height,
        bitrate,
        fps,
      );

      if (codec) {
        const { Muxer, ArrayBufferTarget } = await import('webm-muxer');
        const target = new ArrayBufferTarget();
        const muxer = new Muxer({
          target,
          video: {
            codec: codec.startsWith('vp09') ? 'V_VP9' : 'V_VP8',
            width,
            height,
            frameRate: fps,
          },
        });

        const encoder = new VideoEncoder({
          output: (chunk, meta) => muxer.addVideoChunk(chunk, meta),
          error: (e) => {
            throw e;
          },
        });

        encoder.configure({
          codec,
          width,
          height,
          bitrate,
          framerate: fps,
        });

        for (let i = 0; i < totalFrames; i++) {
          if (control.signal.aborted) {
            encoder.close();
            throw new DOMException('Cancelled', 'AbortError');
          }
          await control.waitIfPaused();

          const timeMs = (i / fps) * 1000;
          if (captureMode === 'deterministic') {
            winAny.__htmlbenchSeek?.(timeMs);
            await new Promise<void>((r) => setTimeout(r, 0));
          } else if (i > 0) {
            await new Promise<void>((r) => setTimeout(r, frameDelayMs));
          }

          await captureFrameToCanvas(handle, outCanvas, outCtx, width, height, false, backgroundColor, toCanvas);

          const frame = new VideoFrame(outCanvas, {
            timestamp: i * frameDurationUs,
            duration: frameDurationUs,
          });
          encoder.encode(frame, { keyFrame: i % Math.max(1, fps) === 0 });
          frame.close();

          while (encoder.encodeQueueSize > 8) {
            await new Promise((r) => setTimeout(r, 15));
          }

          onProgress({
            percent: Math.round(((i + 1) / totalFrames) * 94),
            label: `Encoding frame ${i + 1} of ${totalFrames}`,
            detail: `${(timeMs / 1000).toFixed(2)}s / ${duration.toFixed(1)}s`,
          });
        }

        onProgress({ percent: 96, label: 'Finalizing WebM container…' });
        await encoder.flush();
        encoder.close();
        muxer.finalize();

        const blob = new Blob([target.buffer], { type: 'video/webm' });
        onProgress({ percent: 100, label: 'WebM ready' });
        return {
          blob,
          filename: safeOutputFilename(file.name, 'webm'),
          mimeType: 'video/webm',
          warnings,
          meta: {
            Frames: totalFrames,
            Resolution: `${width} × ${height} px`,
            Duration: `${duration}s @ ${fps} fps`,
            Codec: codec,
          },
        };
      }

      // MediaRecorder fallback when WebCodecs isn't available
      if (typeof MediaRecorder === 'undefined') {
        throw new Error('This browser supports neither WebCodecs nor MediaRecorder for WebM video encoding.');
      }
      warnings.push('WebCodecs unavailable — used MediaRecorder stream fallback.');
      const stream = outCanvas.captureStream(fps);
      const mimeType = MediaRecorder.isTypeSupported('video/webm;codecs=vp9')
        ? 'video/webm;codecs=vp9'
        : 'video/webm';
      const recorder = new MediaRecorder(stream, { mimeType, videoBitsPerSecond: bitrate });
      const chunks: BlobPart[] = [];
      recorder.ondataavailable = (ev) => {
        if (ev.data.size > 0) chunks.push(ev.data);
      };

      const done = new Promise<Blob>((resolve) => {
        recorder.onstop = () => resolve(new Blob(chunks, { type: 'video/webm' }));
      });
      recorder.start();

      for (let i = 0; i < totalFrames; i++) {
        if (control.signal.aborted) {
          recorder.stop();
          throw new DOMException('Cancelled', 'AbortError');
        }
        await control.waitIfPaused();
        const timeMs = (i / fps) * 1000;
        if (captureMode === 'deterministic') {
          winAny.__htmlbenchSeek?.(timeMs);
        }
        await captureFrameToCanvas(handle, outCanvas, outCtx, width, height, false, backgroundColor, toCanvas);
        onProgress({
          percent: Math.round(((i + 1) / totalFrames) * 95),
          label: `Recording frame ${i + 1} of ${totalFrames}`,
        });
        await new Promise((r) => setTimeout(r, frameDelayMs));
      }
      recorder.stop();
      const blob = await done;
      onProgress({ percent: 100, label: 'WebM ready' });
      return {
        blob,
        filename: safeOutputFilename(file.name, 'webm'),
        mimeType: 'video/webm',
        warnings,
        meta: {
          Frames: totalFrames,
          Resolution: `${width} × ${height} px`,
          Encoder: 'MediaRecorder fallback',
        },
      };
    }

    throw new Error(`Unsupported video converter: ${slug}`);
  } finally {
    handle.destroy();
  }
}
