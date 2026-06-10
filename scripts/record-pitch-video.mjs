import { chromium } from 'playwright';
import path from 'path';
import { fileURLToPath } from 'url';
import fs from 'fs';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(__dirname, '..');
const outDir = path.join(root, 'presentation', 'video');

fs.mkdirSync(outDir, { recursive: true });

const browser = await chromium.launch({ headless: true });
const context = await browser.newContext({
  viewport: { width: 1440, height: 900 },
  deviceScaleFactor: 1,
  recordVideo: { dir: outDir, size: { width: 1440, height: 900 } },
});
const page = await context.newPage();

const nav = {
  map: 'Mapa Inteligente',
  social: 'Impacto Social',
  irar: 'Índice IRAR',
  region: 'Análise de Região',
  simulator: 'Simulador ZEE',
};

await page.goto('http://localhost:5173/', { waitUntil: 'networkidle' });
await page.waitForTimeout(2000);

async function show(view, ms = 5000) {
  await page.getByRole('button', { name: nav[view], exact: true }).click();
  await page.waitForTimeout(ms);
}

// Roteiro visual ~90s — narre por cima com microfone ao gravar tela+áudio juntos
await show('map', 12000);
await show('social', 15000);
await show('irar', 10000);
await show('region', 10000);
await show('simulator', 15000);
await page.waitForTimeout(2000);

const video = page.video();
await context.close();
await browser.close();

if (video) {
  const saved = await video.path();
  const target = path.join(outDir, 'terranova-pitch-broll.webm');
  fs.renameSync(saved, target);
  console.log(`Vídeo salvo: ${target}`);
  console.log('Grave sua narração ao mesmo tempo (OBS/Zoom) ou combine áudio depois.');
} else {
  console.log('Gravação concluída em:', outDir);
}
