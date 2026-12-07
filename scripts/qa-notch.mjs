#!/usr/bin/env node
import { chromium } from "playwright";

const browser = await chromium.launch({ headless: true, args: ["--no-sandbox"] });
const page = await browser.newPage({ viewport: { width: 1280, height: 800 } });
await page.goto("http://127.0.0.1:8080/", { waitUntil: "domcontentloaded" });
await page.waitForFunction(() => Boolean(window.__macbookScene?.debug));
await page.evaluate(() => {
  const stage = document.querySelector("#home");
  const top = window.scrollY + stage.getBoundingClientRect().top;
  const total = Math.max(1, stage.offsetHeight - window.innerHeight);
  window.scrollTo({ top: top + total * 0.8, behavior: "instant" });
});
await page.waitForTimeout(1600);

const result = await page.evaluate(async () => {
  const scene = window.__macbookScene;
  const display = scene.scene.getObjectByName("display");
  const canvas = scene.renderer.domElement;
  const rect = canvas.getBoundingClientRect();
  const img = new Image();
  const loaded = new Promise((resolve, reject) => {
    img.onload = resolve;
    img.onerror = reject;
    img.src = canvas.toDataURL();
  });
  await loaded;
  const c = document.createElement("canvas");
  c.width = img.width;
  c.height = img.height;
  const ctx = c.getContext("2d");
  ctx.drawImage(img, 0, 0);

  const project = (x, y) => {
    const v = scene.camera.position.clone().set(x, y, 0.02);
    display.localToWorld(v);
    v.project(scene.camera);
    return {
      x: Math.round(((v.x + 1) / 2) * c.width),
      y: Math.round(((1 - v.y) / 2) * c.height),
      ndc: [v.x, v.y],
    };
  };
  const pixel = (p) => {
    const d = ctx.getImageData(Math.max(0, p.x - 2), Math.max(0, p.y - 2), 5, 5).data;
    let r = 0, g = 0, b = 0;
    for (let i = 0; i < d.length; i += 4) {
      r += d[i]; g += d[i + 1]; b += d[i + 2];
    }
    const n = d.length / 4;
    return { rgb: [Math.round(r / n), Math.round(g / n), Math.round(b / n)] };
  };
  const notch = project(0, 3.84);
  const dock = project(0, -3.55);
  const menuLeft = project(-4.6, 3.84);
  const wallpaper = project(-4.6, 3.1);
  const clock = project(0, 0.0653);
  return {
    canvas: [c.width, c.height],
    displayInView: display.visible,
    notch: { ...notch, rgb: pixel(notch).rgb },
    dock: { ...dock, rgb: pixel(dock).rgb },
    menuLeft: { ...menuLeft, rgb: pixel(menuLeft).rgb },
    wallpaper: { ...wallpaper, rgb: pixel(wallpaper).rgb },
    clock: { ...clock, rgb: pixel(clock).rgb },
    screenNormal: scene.debug.screenNormal,
    lidDeg: scene.debug.lidDeg,
  };
});

await browser.close();
console.log(JSON.stringify(result, null, 2));
