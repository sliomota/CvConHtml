const puppeteer = require('puppeteer');
const path = require('path');

(async () => {
  const browser = await puppeteer.launch({args: ['--no-sandbox','--disable-setuid-sandbox']});
  const page = await browser.newPage();

  // Carga el HTML local
  await page.goto('file://' + path.resolve('./index.html'), { waitUntil: 'networkidle0' });

  // Importante: printBackground y márgenes; links se conservan por defecto
  await page.pdf({
    path: 'mi_cv.pdf',
    format: 'A4',
    printBackground: true,
    margin: { top: '8mm', right: '10mm', bottom: '8mm', left: '10mm' }
  });

  await browser.close();
  console.log('PDF generado con enlaces: mi_cv.pdf');
})();