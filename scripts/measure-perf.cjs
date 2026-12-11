/**
 * Route perf harness. Measures time from navigation start until the page's
 * real content is rendered (+500ms settle), plus on-wire bytes via CDP.
 * Use the EXACT same script before and after changes for an honest comparison.
 *
 * Usage: node scripts/measure-perf.cjs [baseUrl]
 */
const { chromium } = require('playwright');
const path = require('path');
const fs = require('fs');

function findChromium() {
  if (process.env.CHROME_EXE) return process.env.CHROME_EXE;
  const root = path.join(process.env.LOCALAPPDATA || '', 'ms-playwright');
  if (!fs.existsSync(root)) return undefined;
  const builds = fs.readdirSync(root)
    .filter((d) => /^chromium-\d+$/.test(d))
    .sort((a, b) => Number(b.split('-')[1]) - Number(a.split('-')[1]));
  for (const d of builds) {
    const exe = path.join(root, d, 'chrome-win64', 'chrome.exe');
    if (fs.existsSync(exe)) return exe;
  }
  return undefined;
}

const BASE = process.argv[2] || 'http://localhost:5169';
// route -> selector that only exists once the lazy page has actually rendered
const ROUTES = {
  '/reading-comp': 'h1:has-text("Reading Comprehension")',
  '/writing': 'textarea[aria-label="写作内容"]',
};

function fmt(n) {
  return n >= 1024 * 1024 ? `${(n / 1024 / 1024).toFixed(2)} MB` : `${(n / 1024).toFixed(1)} KB`;
}

(async () => {
  const browser = await chromium.launch({ headless: true, executablePath: findChromium() });
  for (const [route, selector] of Object.entries(ROUTES)) {
    const context = await browser.newContext();
    const page = await context.newPage();
    const cdp = await context.newCDPSession(page);
    await cdp.send('Network.enable');

    let wireBytes = 0;
    const urlFor = {};
    const finishes = [];
    cdp.on('Network.responseReceived', (e) => { urlFor[e.requestId] = e.response.url; });
    cdp.on('Network.loadingFinished', (e) => {
      const bytes = e.encodedDataLength || 0;
      wireBytes += bytes;
      finishes.push({ url: urlFor[e.requestId] || '?', bytes });
    });

    let err = '';
    page.on('pageerror', (e) => { err += ` ${e.message}`; });
    const start = Date.now();
    try {
      await page.goto(BASE + route, { waitUntil: 'domcontentloaded', timeout: 60000 });
      await page.waitForSelector(selector, { timeout: 60000 });
      await page.waitForTimeout(500);
    } catch (e) {
      err += ` WAIT-FAILED(${selector}): ${e.message.split('\n')[0]}`;
    }
    const ms = Date.now() - start;

    const top = finishes.sort((a, b) => b.bytes - a.bytes).slice(0, 2)
      .map((f) => `${f.url.split('/').pop()}=${fmt(f.bytes)}`).join(', ');
    console.log(
      `${route.padEnd(16)} ${String(ms).padStart(6)} ms   wire=${fmt(wireBytes).padStart(10)}` +
      `   top: ${top}` + (err ? `   ERR:${err.trim()}` : '')
    );
    await context.close();
  }
  await browser.close();
})();
