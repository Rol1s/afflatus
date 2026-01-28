// Скрипт для конвертации HTML в PDF через Playwright
// Запуск: npx playwright test convert-to-pdf.js --headed

const { chromium } = require('playwright');
const path = require('path');

async function convertToPDF() {
    const browser = await chromium.launch();
    const page = await browser.newPage();
    
    // Путь к HTML файлу
    const htmlPath = path.join(__dirname, 'price-list-slides.html');
    await page.goto(`file://${htmlPath}`, { waitUntil: 'networkidle' });
    
    // Ждем загрузки изображений
    await page.waitForTimeout(2000);
    
    // Генерируем PDF
    await page.pdf({
        path: 'price-list-afflatus.pdf',
        format: 'A4',
        landscape: true,
        printBackground: true,
        margin: { top: '0', right: '0', bottom: '0', left: '0' }
    });
    
    console.log('PDF создан: price-list-afflatus.pdf');
    await browser.close();
}

convertToPDF();
