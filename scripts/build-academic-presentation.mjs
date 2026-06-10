import { chromium } from 'playwright';
import { fileURLToPath } from 'url';
import path from 'path';
import fs from 'fs';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(__dirname, '..');
const configPath = path.join(root, 'presentation', 'config.json');
const templatePath = path.join(root, 'presentation', 'terranova-apresentacao-academica.html');
const outputHtml = path.join(root, 'presentation', 'terranova-apresentacao-academica-built.html');
const outputPdf = path.join(root, 'presentation', 'TerraNova-Apresentacao-Academica.pdf');

const config = JSON.parse(fs.readFileSync(configPath, 'utf8'));

const teamRows = config.integrantes
  .map(
    (p) => `
      <tr>
        <td>${p.nome}</td>
        <td style="text-align: right; font-family: 'Orbitron', sans-serif; color: var(--cyan-accent);">${p.rm}</td>
      </tr>`
  )
  .join('');

let html = fs.readFileSync(templatePath, 'utf8');
const totalSlides = (html.match(/<section class="slide[\s">]/g) || []).length;

html = html.replace('<!-- TEAM_ROWS -->', teamRows);
html = html.replaceAll('{{YOUTUBE_URL}}', config.youtubeUrl);
html = html.replaceAll('{{TOTAL_SLIDES}}', String(totalSlides));

fs.writeFileSync(outputHtml, html);

const browser = await chromium.launch();
const page = await browser.newPage();
await page.goto(`file:///${outputHtml.replace(/\\/g, '/')}`, { waitUntil: 'networkidle' });
await page.waitForTimeout(1500);

const pdfOptions = {
  width: '13.333in',
  height: '7.5in',
  printBackground: true,
  preferCSSPageSize: true,
  margin: { top: 0, right: 0, bottom: 0, left: 0 },
};

try {
  await page.pdf({ path: outputPdf, ...pdfOptions });
} catch (err) {
  if (err.code === 'EBUSY') {
    const fallback = path.join(
      path.dirname(outputPdf),
      `TerraNova-Apresentacao-Academica-${Date.now()}.pdf`
    );
    await page.pdf({ path: fallback, ...pdfOptions });
    console.warn(`PDF principal em uso; gerado: ${fallback}`);
  } else {
    throw err;
  }
}

await browser.close();

console.log(`Slides: ${totalSlides}`);
console.log(`HTML: ${outputHtml}`);
console.log(`PDF:  ${outputPdf}`);
