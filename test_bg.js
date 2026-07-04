const { chromium } = require('playwright');

(async () => {
  const browser = await chromium.launch();
  const page = await browser.newPage();
  await page.goto('http://localhost:3001');
  await page.waitForTimeout(5000); // Wait for load

  const sections = ['.hero', '.about', '.skills', '.featured', '.experience-section', '.contact'];
  for (const sel of sections) {
    const bg = await page.evaluate((selector) => {
      const el = document.querySelector(selector);
      if (!el) return 'NOT FOUND';
      return window.getComputedStyle(el).backgroundColor;
    }, sel);
    console.log(`${sel}: ${bg}`);
  }

  await browser.close();
})();
