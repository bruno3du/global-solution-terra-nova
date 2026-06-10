import { chromium } from 'playwright';
import { fileURLToPath } from 'url';
import path from 'path';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(__dirname, '..');
const htmlPath = path.join(root, 'presentation', 'terranova-argumento-social.html');
const outputPath = path.join(root, 'presentation', 'TerraNova-Apresentacao-Argumento-Social.pdf');

const browser = await chromium.launch();
const page = await browser.newPage();

await page.goto(`file:///${htmlPath.replace(/\\/g, '/')}`, { waitUntil: 'networkidle' });
await page.waitForTimeout(1500);

await page.pdf({
  path: outputPath,
  width: '13.333in',
  height: '7.5in',
  printBackground: true,
  preferCSSPageSize: true,
  margin: { top: 0, right: 0, bottom: 0, left: 0 },
});

await browser.close();
console.log(`PDF gerado: ${outputPath}`);
