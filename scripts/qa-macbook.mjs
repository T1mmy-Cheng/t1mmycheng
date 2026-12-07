#!/usr/bin/env node
import { mkdirSync } from "node:fs";
import { chromium } from "playwright";

const URL = process.env.QA_URL || "http://127.0.0.1:8080/";
const OUT = "screenshots";
mkdirSync(OUT, { recursive: true });

const viewports = [
  { name: "desktop", width: 1280, height: 800 },
  { name: "mobile", width: 390, height: 844 },
];

const browser = await chromium.launch({
  headless: true,
  args: ["--no-sandbox", "--disable-dev-shm-usage"],
});
const report = { url: URL, viewports: {} };

for (const vp of viewports) {
  const page = await browser.newPage({ viewport: { width: vp.width, height: vp.height } });
  const consoleErrors = [];
  const pageErrors = [];
  page.on("console", (msg) => {
    if (msg.type() === "error") consoleErrors.push(msg.text());
  });
  page.on("pageerror", (err) => pageErrors.push(String(err?.message || err)));

  const response = await page.goto(URL, { waitUntil: "domcontentloaded", timeout: 30000 });
  await page.waitForFunction(() => Boolean(window.__macbookScene?.debug), null, { timeout: 20000 });
  await page.waitForTimeout(700);

  const gather = async (fraction) => {
    await page.evaluate((f) => {
      const stage = document.querySelector("#home");
      if (!stage) return;
      const top = window.scrollY + stage.getBoundingClientRect().top;
      const total = Math.max(1, stage.offsetHeight - window.innerHeight);
      window.scrollTo({ top: top + total * f, behavior: "instant" });
    }, fraction);
    // Software WebGL can drop frames, so the scene's smoothed progress may
    // still be catching up after a fixed wait. Poll until it settles instead.
    await page
      .waitForFunction((f) => Math.abs(window.__macbookScene.debug.progress - f) < 0.01, fraction, {
        timeout: 8000,
      })
      .catch(() => {});
    await page.waitForTimeout(200);
    return page.evaluate(async () => {
      const scene = window.__macbookScene;
      const debug = { ...scene.debug };
      const canvas = scene.renderer.domElement;
      const rect = canvas.getBoundingClientRect();
      const copy = document.querySelector(".mb-copy");
      const stage = document.querySelector("#home");

      const pixels = await new Promise((resolve) => {
        const img = new Image();
        img.onload = () => {
          const c = document.createElement("canvas");
          c.width = img.width;
          c.height = img.height;
          const ctx = c.getContext("2d");
          if (!ctx) return resolve(null);
          ctx.drawImage(img, 0, 0);
          const { data } = ctx.getImageData(0, 0, c.width, c.height);
          const step = 2;
          let count = 0;
          let minX = c.width;
          let minY = c.height;
          let maxX = 0;
          let maxY = 0;
          let luma = 0;
          let red = 0;
          let green = 0;
          let blue = 0;
          let clipped = 0;
          const histogram = new Array(256).fill(0);
          for (let y = 0; y < c.height; y += step) {
            for (let x = 0; x < c.width; x += step) {
              const i = (y * c.width + x) * 4;
              if (data[i + 3] < 16) continue;
              count += 1;
              if (x < minX) minX = x;
              if (y < minY) minY = y;
              if (x > maxX) maxX = x;
              if (y > maxY) maxY = y;
              red += data[i];
              green += data[i + 1];
              blue += data[i + 2];
              const l = Math.round((data[i] + data[i + 1] + data[i + 2]) / 3);
              luma += l;
              histogram[l] += 1;
              if (l > 245) clipped += 1;
            }
          }
          const percentile = (p) => {
            const target = count * p;
            let seen = 0;
            for (let i = 0; i < 256; i++) {
              seen += histogram[i];
              if (seen >= target) return i;
            }
            return 255;
          };
          const sampled = (c.width / step) * (c.height / step);
          resolve({
            width: c.width,
            height: c.height,
            coverage: count / sampled,
            bbox: count ? [minX / c.width, minY / c.height, maxX / c.width, maxY / c.height] : null,
            luma: count ? luma / count : 0,
            rgb: count ? [red / count, green / count, blue / count] : null,
            p10: percentile(0.1),
            p50: percentile(0.5),
            p90: percentile(0.9),
            clipped: count ? clipped / count : 0,
          });
        };
        img.onerror = () => resolve(null);
        img.src = canvas.toDataURL();
      });

      return {
        debug,
        pixels,
        canvasRect: { width: rect.width, height: rect.height },
        copyOpacity: copy ? Number(getComputedStyle(copy).opacity) : null,
        copyTop: copy ? copy.getBoundingClientRect().top : null,
        stageHeight: stage ? stage.offsetHeight : null,
        scrollY: window.scrollY,
        scrollWidth: document.documentElement.scrollWidth,
        innerWidth: window.innerWidth,
        innerHeight: window.innerHeight,
        displayFlipY: scene.displayTexture ? scene.displayTexture.flipY : null,
        tablePresent: Boolean(scene.scene.getObjectByName("studio-table")),
        notchLuma: (() => {
          const image = scene.displayTexture?.image;
          if (!image || typeof image.getContext !== "function") return null;
          const ctx = image.getContext("2d");
          if (!ctx) return null;
          const data = ctx.getImageData(700, 20, 1, 1).data;
          return Math.round((data[0] + data[1] + data[2]) / 3);
        })(),
        clock: (() => {
          const canvas = scene.clockCanvas;
          const ctx = canvas.getContext("2d");
          if (!ctx) return { hash: 0, alpha: 0, seconds: debug.clockSeconds };
          const { data } = ctx.getImageData(0, 0, canvas.width, canvas.height);
          let hash = 0;
          let alpha = 0;
          for (let i = 0; i < data.length; i += 16) {
            hash = (Math.imul(hash, 31) + data[i] + data[i + 1] * 3 + data[i + 2] * 7) % 2147483647;
            alpha += data[i + 3];
          }
          return { hash, alpha, seconds: debug.clockSeconds };
        })(),
        render: {
          calls: scene.renderer.info.render.calls,
          triangles: scene.renderer.info.render.triangles,
        },
      };
    });
  };

  const states = {};
  states.start = await gather(0);
  await page.screenshot({ path: `${OUT}/qa-macbook-${vp.name}-start.png` });
  states.early = await gather(0.35);
  await page.screenshot({ path: `${OUT}/qa-macbook-${vp.name}-early.png` });
  states.middle = await gather(0.5);
  await page.screenshot({ path: `${OUT}/qa-macbook-${vp.name}-middle.png` });
  states.end = await gather(1);
  await page.screenshot({ path: `${OUT}/qa-macbook-${vp.name}-end.png` });
  await page.waitForTimeout(1250);
  const clockLater = await page.evaluate(() => {
    const scene = window.__macbookScene;
    const canvas = scene.clockCanvas;
    const ctx = canvas.getContext("2d");
    if (!ctx) return { hash: 0, seconds: scene.debug.clockSeconds };
    const { data } = ctx.getImageData(0, 0, canvas.width, canvas.height);
    let hash = 0;
    for (let i = 0; i < data.length; i += 16) {
      hash = (Math.imul(hash, 31) + data[i] + data[i + 1] * 3 + data[i + 2] * 7) % 2147483647;
    }
    return { hash, seconds: scene.debug.clockSeconds };
  });
  states.back = await gather(0);

  const checks = {
    canvasVisible: states.start.canvasRect.width > 100 && states.start.canvasRect.height > 100,
    modelRenderedAtStart:
      (states.start.pixels?.coverage ?? 0) > 0.12 && (states.start.pixels?.luma ?? 0) > 25,
    modelRenderedAtEnd:
      (states.end.pixels?.coverage ?? 0) > 0.12 && (states.end.pixels?.luma ?? 0) > 25,
    startClosed: Math.abs(states.start.debug.lidDeg) < 0.5,
    startLogoFacesViewer: states.start.debug.logoFacing > 0.97,
    endInterior112: Math.abs(states.end.debug.interiorDeg - 112) < 0.5,
    endKeyboardUp: states.end.debug.keyboardUp[1] > 0.93,
    endScreenFacesViewer: states.end.debug.screenNormal[2] > 0.8,
    endRotationSettled:
      Math.abs(states.end.debug.rotationDeg[0]) < 0.6 &&
      Math.abs(states.end.debug.rotationDeg[1]) < 0.6 &&
      Math.abs(states.end.debug.rotationDeg[2]) < 0.6,
    halfTurnSpin:
      Math.abs(states.start.debug.rotationDeg[1] + 180) < 1 &&
      states.start.debug.rotationDeg[0] > 50 &&
      states.early.debug.rotationDeg[1] > states.start.debug.rotationDeg[1] + 40 &&
      states.early.debug.rotationDeg[1] < -20 &&
      Math.abs(states.end.debug.rotationDeg[1]) < 0.6 &&
      Math.abs(states.start.debug.rotationDeg[2]) < 0.5 &&
      Math.abs(states.end.debug.rotationDeg[2]) < 0.5,
    lidOpensDuringSpin:
      states.early.debug.interiorDeg > 125 &&
      states.early.debug.interiorDeg < 175 &&
      states.middle.debug.interiorDeg < states.early.debug.interiorDeg,
    studioTablePresent: states.end.tablePresent === true,
    displayNotchAtTop: states.end.displayFlipY === true && (states.end.notchLuma ?? 255) < 40,
    zoomStartsAfterOpen: states.middle.debug.zoom < 0.01,
    zoomDivesIntoDisplay:
      states.start.debug.cameraDistance > 12 &&
      states.end.debug.zoom > 0.98 &&
      // Portrait canvases are taller, so the display lens sits a touch longer
      // than on landscape before the CSS cover-scale takes over.
      states.end.debug.cameraDistance < (states.start.innerWidth < 640 ? 22 : 18),
    clockTicks:
      clockLater.seconds !== states.end.clock.seconds && clockLater.hash !== states.end.clock.hash,
    copyScrollsAway:
      (states.start.copyOpacity ?? 0) > 0.9 &&
      states.start.copyTop >= 0 &&
      states.middle.copyTop < -160 &&
      states.end.copyTop < -states.start.innerHeight,
    noHorizontalOverflow: states.start.scrollWidth <= states.start.innerWidth + 1,
    reopensClosedOnScrollBack: Math.abs(states.back.debug.lidDeg) < 0.5,
    noConsoleErrors: consoleErrors.length === 0,
    noPageErrors: pageErrors.length === 0,
  };

  // The platform injects grok.com/extensions.js; local headless Chromium blocks
  // it via cross-origin response policy, which is not app code.
  const appConsoleErrors = consoleErrors.filter(
    (error) => !/extensions\.js|ERR_BLOCKED_BY_RESPONSE/.test(error),
  );
  checks.noConsoleErrors = appConsoleErrors.length === 0;

  report.viewports[vp.name] = {
    status: response?.status() ?? 0,
    consoleErrors: appConsoleErrors,
    ignoredPlatformErrors: consoleErrors.filter((error) => !appConsoleErrors.includes(error)),
    pageErrors,
    checks,
    states,
  };
  await page.close();
}

await browser.close();
report.ok = Object.values(report.viewports).every(
  (vp) =>
    Object.values(vp.checks).every(Boolean) &&
    vp.consoleErrors.length === 0 &&
    vp.pageErrors.length === 0,
);
console.log(JSON.stringify(report, null, 2));
process.exit(report.ok ? 0 : 1);
