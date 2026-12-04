import { chromium } from 'playwright-core';
const browser = await chromium.launch({ executablePath:'/usr/bin/google-chrome', args:['--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist'] });
const page = await browser.newPage();
page.on('console', m=>console.log('console', m.type(), m.text())); page.on('pageerror', e=>console.log('pageerror', e.message));
page.on('response', r=>console.log('resp', r.status(), r.url().slice(0,90)));page.on('requestfailed', r=>console.log('reqfail', r.url(), r.failure()?.errorText));
await page.goto('http://localhost:8765/index.html', {waitUntil:'load'}); await page.waitForTimeout(15000);
console.log(await page.evaluate(()=>typeof STONED));
await browser.close();
