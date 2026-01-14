import puppeteer from 'puppeteer';

const BASE = 'http://localhost:3001';
const ROUTES = ['/', '/home', '/profile', '/schedule', '/admin', '/dashboard'];

(async () => {
  const browser = await puppeteer.launch({ headless: true });
  const page = await browser.newPage();

  page.on('console', msg => {
    try {
      const args = msg.args();
      Promise.all(args.map(a => a.jsonValue())).then(vals => {
        console.log(`[console][${msg.type()}]`, ...vals.map(v => (typeof v === 'object' ? JSON.stringify(v) : v)));
      }).catch(() => console.log(`[console][${msg.type()}] ${msg.text()}`));
    } catch {
      console.log(`[console][${msg.type()}] ${msg.text()}`);
    }
  });

  page.on('pageerror', err => console.error('[pageerror]', err.toString()));
  page.on('error', err => console.error('[error]', err.toString()));

  for (const r of ROUTES) {
    const url = BASE + r;
    console.log('\n== Visiting', url);
    try {
      const resp = await page.goto(url, { waitUntil: 'networkidle2', timeout: 15000 });
      if (resp) console.log('HTTP', resp.status(), resp.statusText());
      else console.log('No response object (SPA route)');

      // Wait a bit to capture runtime logs
      await page.waitForTimeout(1000);

      // Capture title
      const title = await page.title();
      console.log('Title:', title);
    } catch (err) {
      console.error('Navigation error for', url, err.toString());
    }
  }

  await browser.close();
  console.log('\nHeadless run completed');
  process.exit(0);
})();
