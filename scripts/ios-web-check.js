#!/usr/bin/env node
"use strict";

const http = require("http");
const fs = require("fs");
const path = require("path");
const { pathToFileURL } = require("url");
const puppeteer = require("puppeteer-core");

const ROOT = path.resolve(__dirname, "..", "www");
const SCREENSHOT = path.resolve(__dirname, "..", "ios_web_check.png");
const CHROME = process.env.CHROME_PATH || "/usr/bin/google-chrome-stable";
const PORT = Number(process.env.PORT || 0);

const MIME = {
  ".html": "text/html; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".webmanifest": "application/manifest+json; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".png": "image/png",
  ".ico": "image/x-icon",
  ".svg": "image/svg+xml",
  ".woff2": "font/woff2"
};

function startServer() {
  const server = http.createServer((req, res) => {
    const url = new URL(req.url, "http://127.0.0.1");
    let rel = decodeURIComponent(url.pathname);
    if (rel === "/") rel = "/index.html";
    const file = path.normalize(path.join(ROOT, rel));
    if (!file.startsWith(ROOT)) {
      res.writeHead(403); res.end("forbidden"); return;
    }
    fs.readFile(file, (err, data) => {
      if (err) {
        res.writeHead(err.code === "ENOENT" ? 404 : 500);
        res.end(String(err));
        return;
      }
      res.writeHead(200, { "content-type": MIME[path.extname(file)] || "application/octet-stream" });
      res.end(data);
    });
  });
  return new Promise((resolve, reject) => {
    server.once("error", reject);
    server.listen(PORT, "127.0.0.1", () => resolve(server));
  });
}

async function main() {
  const server = await startServer();
  const port = server.address().port;
  const logs = [];
  const pageErrors = [];
  let browser;
  const result = {
    ok: false,
    console: [],
    pageErrors: [],
    checks: {}
  };

  try {
    browser = await puppeteer.launch({
      executablePath: CHROME,
      headless: "new",
      args: [
        "--no-sandbox",
        "--disable-dev-shm-usage",
        "--disable-gpu",
        "--hide-scrollbars"
      ]
    });
    const page = await browser.newPage();
    await page.setViewport({ width: 390, height: 844, deviceScaleFactor: 2, isMobile: true, hasTouch: true });
    await page.setUserAgent(
      "Mozilla/5.0 (iPhone; CPU iPhone OS 17_0 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.0 Mobile/15E148 Safari/604.1"
    );

    page.on("console", (msg) => {
      const entry = { type: msg.type(), text: msg.text() };
      logs.push(entry);
    });
    page.on("pageerror", (err) => {
      pageErrors.push(String(err && err.message ? err.message : err));
    });
    page.on("requestfailed", (req) => {
      const failure = req.failure();
      logs.push({
        type: "requestfailed",
        text: req.url() + " " + (failure && failure.errorText ? failure.errorText : "")
      });
    });

    await page.goto("http://127.0.0.1:" + port + "/index.html", {
      waitUntil: "domcontentloaded",
      timeout: 120000
    });

    const started = Date.now();
    try {
      // Wait for the iframe to load the real app (start-pond is the landing root).
      await page.waitForFunction(() => {
        const frame = document.getElementById("app");
        try {
          const doc = frame && frame.contentDocument;
          return !!(doc && doc.getElementById("start-pond"));
        } catch (e) {
          return false;
        }
      }, { timeout: 180000 });
    } catch (err) {
      const diag = await page.evaluate(() => {
        const frame = document.getElementById("app");
        const notice = document.getElementById("notice");
        let iframeDoc = null;
        try {
          iframeDoc = frame && frame.contentDocument && {
            title: frame.contentDocument.title,
            ready: frame.contentDocument.readyState,
            hasStart: !!(frame.contentDocument.getElementById && frame.contentDocument.getElementById("start-pond")),
            bodyLen: frame.contentDocument.body ? frame.contentDocument.body.innerHTML.length : 0
          };
        } catch (e) { iframeDoc = String(e); }
        return {
          title: document.title,
          notice: notice ? notice.textContent : null,
          iframeSrc: frame ? frame.getAttribute("src") : null,
          iframeVisible: frame ? window.getComputedStyle(frame).visibility : null,
          iframeDoc
        };
      }).catch((e) => String(e));
      await page.screenshot({ path: require("path").resolve(__dirname, "..", "ios_web_check.png"), fullPage: false }).catch(() => {});
      console.error("Timed out waiting for start-pond after", Date.now() - started, "ms");
      console.error("diag", JSON.stringify(diag, null, 2));
      console.error("logs", JSON.stringify(logs.slice(-30), null, 2));
      throw err;
    }

    // Wait until the wrapper has revealed the iframe or stones have appeared.
    await page.waitForFunction(() => {
      const frame = document.getElementById("app");
      if (!frame) return false;
      const visible = window.getComputedStyle(frame).visibility !== "hidden";
      const doc = frame.contentDocument;
      const rocks = doc && doc.querySelectorAll(".start-rock, #start-pond .start-rock");
      return visible || (rocks && rocks.length > 0);
    }, { timeout: 180000 });

    // Give the graph a little extra time to settle before the screenshot.
    await new Promise((r) => setTimeout(r, 2500));

    const checks = await page.evaluate(() => {
      const out = {
        capacitorPresent: typeof window.Capacitor !== "undefined",
        title: document.title,
        iframeSrc: document.getElementById("app") && document.getElementById("app").getAttribute("src"),
        iframeVisible: false,
        startPond: false,
        startRocks: 0,
        privacyLink: false,
        shareFn: false,
        localStorageWrite: false,
        localStorageRead: false,
        localStorageValue: null,
        navigatorShare: typeof navigator.share,
        serviceWorkerInNavigator: "serviceWorker" in navigator
      };
      const frame = document.getElementById("app");
      if (frame) {
        out.iframeVisible = window.getComputedStyle(frame).visibility !== "hidden";
        const doc = frame.contentDocument;
        const win = frame.contentWindow;
        if (doc) {
          out.startPond = !!doc.getElementById("start-pond");
          out.startRocks = doc.querySelectorAll(".start-rock").length;
          out.privacyLink = !!doc.getElementById("privacy-link");
        }
        if (win) {
          out.shareFn = typeof win.__iamShareStone === "function";
          out.capacitorInIframe = typeof win.Capacitor !== "undefined";
          try {
            const key = "scripture-ripples.personal-stones.v1";
            const sample = JSON.stringify([{
              name: "Web fallback check",
              inPond: false,
              verses: [{ verse_id: "JHN.1.1", ref: "John 1:1", text: "In the beginning was the Word, and the Word was with God, and the Word was God." }]
            }]);
            win.localStorage.setItem(key, sample);
            out.localStorageWrite = true;
            out.localStorageValue = win.localStorage.getItem(key);
            out.localStorageRead = out.localStorageValue === sample;
            // Clean up so a later manual test starts empty.
            win.localStorage.removeItem(key);
          } catch (e) {
            out.localStorageError = String(e);
          }
        }
      }
      return out;
    });

    result.checks = checks;

    const appFrame = page.frames().find((f) => /Scripture-Ripples-RC1/.test(f.url() || ""));
    if (appFrame) {
      // Confirm the share implementation still has the clipboard fallback in the page.
      const shareSource = await appFrame.evaluate(() => {
        try { return String(window.__iamShareStone); } catch (e) { return ""; }
      });
      checks.shareSourceHasClipboardFallback = /navigator\.clipboard|legacyCopy|execCommand\("copy"\)/.test(shareSource);
      checks.shareSourceHasNavigatorShare = /navigator\.share/.test(shareSource);
    }

    await page.screenshot({ path: SCREENSHOT, fullPage: false });
    result.screenshot = SCREENSHOT;
    result.screenshotBytes = fs.statSync(SCREENSHOT).size;

    const seriousConsole = logs.filter((e) => e.type === "error");
    result.console = logs;
    result.pageErrors = pageErrors;

    const failed = [];
    if (checks.capacitorPresent) failed.push("Capacitor was present in the browser test (expected absent so web fallbacks run)");
    if (checks.title !== "Scripture Ripples") failed.push("Unexpected document title: " + checks.title);
    if (!checks.startPond) failed.push("start-pond did not render");
    if (!checks.iframeVisible) failed.push("iframe stayed hidden");
    if (!checks.localStorageWrite || !checks.localStorageRead) failed.push("localStorage web fallback failed");
    if (checks.shareFn === false) {
      // share function is created with the dashboard code; it may load with the graph.
      // Do not hard-fail if the landing page has not yet defined it, but record it.
      checks.shareFnNote = "window.__iamShareStone was not on the iframe window yet (it is defined with the graph/dashboard).";
    }
    if (pageErrors.length) failed.push("page errors: " + pageErrors.join(" | "));
    if (seriousConsole.length) failed.push("console errors: " + seriousConsole.map((e) => e.text).join(" | "));

    result.failed = failed;
    result.ok = failed.length === 0;
  } finally {
    if (browser) await browser.close();
    await new Promise((r) => server.close(r));
  }

  const outPath = path.resolve(__dirname, "..", "ios_web_check.json");
  fs.writeFileSync(outPath, JSON.stringify(result, null, 2));
  if (!result.ok) {
    console.error("WEB CHECK FAILED");
    console.error(JSON.stringify(result, null, 2));
    process.exit(1);
  }
  console.log("WEB CHECK OK");
  console.log(JSON.stringify({ checks: result.checks, screenshot: result.screenshot, screenshotBytes: result.screenshotBytes, consoleCount: result.console.length }, null, 2));
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
