/* PDF preview engine shared by certificate cards and the detail dialog. */
(() => {
    'use strict';
    const VERSION = '4.10.38';
    const CDN = `https://cdn.jsdelivr.net/npm/pdfjs-dist@${VERSION}/build/`;
    let enginePromise;
    function deadline(promise, ms, message) {
        let timer;
        return Promise.race([promise, new Promise((_, reject) => { timer = setTimeout(() => reject(new Error(message)), ms); })]).finally(() => clearTimeout(timer));
    }
    function engine() {
        if (!enginePromise) {
            enginePromise = (async () => {
                for (const base of [new URL('vendor/pdfjs/', document.baseURI).href, CDN]) {
                    try {
                        const lib = await deadline(import(base + 'pdf.min.mjs'), 10000, 'PDF_ENGINE_TIMEOUT');
                        lib.GlobalWorkerOptions.workerSrc = base + 'pdf.worker.min.mjs';
                        return lib;
                    } catch (_) { /* try next source */ }
                }
                throw new Error('PDF_ENGINE_UNAVAILABLE');
            })();
            enginePromise.catch(() => { enginePromise = null; });
        }
        return enginePromise;
    }
    function assetUrl(path) {
        return new URL(String(path).split('/').map(encodeURIComponent).join('/'), document.baseURI).href;
    }
    async function readFile(path, signal) {
        const controller = new AbortController();
        const abort = () => controller.abort();
        if (signal?.aborted) abort();
        signal?.addEventListener('abort', abort, { once: true });
        const timer = setTimeout(abort, 15000);
        try {
            const response = await fetch(assetUrl(path), { signal: controller.signal });
            if (!response.ok) throw new Error('PDF_HTTP_' + response.status);
            const bytes = new Uint8Array(await response.arrayBuffer());
            // Reject HTML returned by SPA fallback routes, not just HTTP 404s.
            if (!new TextDecoder().decode(bytes.subarray(0, 1024)).includes('%PDF-')) throw new Error('PDF_INVALID');
            return { bytes, url: assetUrl(path) };
        } finally {
            clearTimeout(timer);
            signal?.removeEventListener('abort', abort);
        }
    }
    async function findFile(path, signal) {
        const paths = [...new Set([path, path.replace(/^sertifikat\//i, '')])];
        let error;
        for (const candidate of paths) {
            if (signal?.aborted) throw new Error('PDF_ABORTED');
            try { return await readFile(candidate, signal); }
            catch (e) { error = e; }
        }
        throw error || new Error('PDF_MISSING');
    }
    async function open(file, signal) {
        const lib = await engine();
        if (signal?.aborted) throw new Error('PDF_ABORTED');
        const task = lib.getDocument({ data: file.bytes, isEvalSupported: false, disableFontFace: false });
        const abort = () => { task.destroy().catch(() => {}); };
        signal?.addEventListener('abort', abort, { once: true });
        try {
            const pdf = await deadline(task.promise, 15000, 'PDF_RENDER_TIMEOUT');
            if (signal?.aborted) throw new Error('PDF_ABORTED');
            return pdf;
        } catch (e) { abort(); throw e; }
        finally { signal?.removeEventListener('abort', abort); }
    }
    function render(page, cssWidth, maxPixels = 3500000) {
        const base = page.getViewport({ scale: 1 });
        const cssHeight = cssWidth * base.height / base.width;
        const scale = Math.min(cssWidth / base.width * Math.min(devicePixelRatio || 1, 2), Math.sqrt(maxPixels / (base.width * base.height)));
        const viewport = page.getViewport({ scale });
        const canvas = document.createElement('canvas');
        canvas.width = Math.max(1, Math.ceil(viewport.width));
        canvas.height = Math.max(1, Math.ceil(viewport.height));
        canvas.style.width = `${cssWidth}px`;
        canvas.style.height = `${cssHeight}px`;
        const task = page.render({ canvasContext: canvas.getContext('2d', { alpha: false }), viewport, background: '#ffffff' });
        return { canvas, task };
    }
    window.PortfolioPDF = { assetUrl, findFile, open, render, deadline };
})();
