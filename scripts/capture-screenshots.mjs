import { chromium } from 'playwright';
import { fileURLToPath } from 'url';
import path from 'path';
import fs from 'fs';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(__dirname, '..');
const outDir = path.join(root, 'presentation', 'screenshots');

fs.mkdirSync(outDir, { recursive: true });

const navMap = {
  map: 'Mapa Inteligente',
  region: 'Análise de Região',
  irar: 'Índice IRAR',
  social: 'Impacto Social',
  simulator: 'Simulador ZEE',
};

const browser = await chromium.launch();
const page = await browser.newPage({
  viewport: { width: 1440, height: 900 },
  deviceScaleFactor: 2,
});

await page.goto('http://localhost:5173/', { waitUntil: 'networkidle' });
await page.waitForTimeout(2500);

const mapEl = page.locator('.brazil-map-container');
if (await mapEl.count()) {
  await mapEl.first().screenshot({
    path: path.join(outDir, 'cover-mapa.png'),
  });
  console.log('Capturado: Mapa (capa) -> cover-mapa.png');
}

async function capture(viewId, filename, label) {
  await page.getByRole('button', { name: navMap[viewId], exact: true }).click();
  await page.waitForTimeout(1800);

  await page.screenshot({
    path: path.join(outDir, filename),
    fullPage: false,
  });
  console.log(`Capturado: ${label} -> ${filename}`);
}

await capture('map', '01-mapa-inteligente.png', 'Mapa Inteligente');
await capture('social', '02-impacto-social.png', 'Impacto Social');
await capture('irar', '03-indice-irar.png', 'Índice IRAR');
await capture('region', '04-analise-regiao.png', 'Análise de Região');
await capture('simulator', '05-simulador-zee.png', 'Simulador ZEE');

await browser.close();
console.log(`Screenshots salvos em: ${outDir}`);
