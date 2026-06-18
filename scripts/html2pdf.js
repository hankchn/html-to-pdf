#!/usr/bin/env node
/**
 * HTML → PDF converter using Puppeteer
 *
 * Usage:
 *   node html2pdf.js <input.html> [output.pdf] [--margin <mm>] [--format <A4|Letter>]
 *
 * Examples:
 *   node html2pdf.js article.html
 *   node html2pdf.js article.html output.pdf --margin 15 --format A4
 *
 * Prerequisites:
 *   npm install puppeteer
 */

const puppeteer = require('puppeteer');
const path = require('path');
const fs = require('fs');

async function htmlToPdf(inputHtml, outputPdf, options = {}) {
  const {
    margin = 15,
    format = 'A4',
  } = options;

  if (!fs.existsSync(inputHtml)) {
    console.error(`❌ File not found: ${inputHtml}`);
    process.exit(1);
  }

  const browser = await puppeteer.launch({ headless: 'new' });
  const page = await browser.newPage();

  const htmlPath = path.resolve(inputHtml);
  await page.goto(`file://${htmlPath}`, { waitUntil: 'networkidle0' });

  const marginStr = `${margin}mm`;
  await page.pdf({
    path: outputPdf,
    format,
    printBackground: true,
    margin: {
      top: '20mm',
      right: marginStr,
      bottom: '20mm',
      left: marginStr,
    },
    displayHeaderFooter: false,
    preferCSSPageSize: false,
  });

  await browser.close();
  console.log(`✅ PDF generated: ${outputPdf}`);
}

// CLI
const args = process.argv.slice(2);
if (args.length === 0) {
  console.log('Usage: node html2pdf.js <input.html> [output.pdf] [--margin <mm>] [--format <A4|Letter>]');
  process.exit(0);
}

const input = args[0];
const output = args[1] && !args[1].startsWith('--')
  ? args[1]
  : input.replace(/\.html?$/i, '.pdf');

const marginIdx = args.indexOf('--margin');
const formatIdx = args.indexOf('--format');

htmlToPdf(input, output, {
  margin: marginIdx !== -1 ? parseInt(args[marginIdx + 1], 10) : 15,
  format: formatIdx !== -1 ? args[formatIdx + 1] : 'A4',
});
