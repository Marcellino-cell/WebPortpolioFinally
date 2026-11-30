/* Optional: install the official PDF.js build locally, using Node.js/npm. */
const fs = require('node:fs');
const path = require('node:path');
const os = require('node:os');
const { spawnSync } = require('node:child_process');
const temp = fs.mkdtempSync(path.join(os.tmpdir(), 'portfolio-pdfjs-'));
try {
    const result = spawnSync(process.platform === 'win32' ? 'npm.cmd' : 'npm', ['install', '--prefix', temp, '--no-audit', '--no-fund', '--ignore-scripts', 'pdfjs-dist@4.10.38'], { stdio: 'inherit', shell: process.platform === 'win32' });
    if (result.status !== 0) throw new Error('Instalasi PDF.js gagal. Periksa npm dan koneksi internet.');
    const source = path.join(temp, 'node_modules', 'pdfjs-dist');
    const target = path.join(__dirname, 'vendor', 'pdfjs');
    fs.mkdirSync(target, { recursive: true });
    for (const name of ['pdf.min.mjs', 'pdf.worker.min.mjs']) fs.copyFileSync(path.join(source, 'build', name), path.join(target, name));
    fs.copyFileSync(path.join(source, 'LICENSE'), path.join(target, 'LICENSE'));
    console.log('PDF.js lokal siap digunakan. Sertakan folder vendor saat deploy.');
} catch (e) { console.error(e.message); process.exitCode = 1; }
finally { fs.rmSync(temp, { recursive: true, force: true }); }
