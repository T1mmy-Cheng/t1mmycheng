#!/usr/bin/env node
import { chromium } from "playwright";

const URL = process.env.QA_URL || "http://127.0.0.1:8080/";
const browser = await chromium.launch({ headless: true, args: ["--no-sandbox"] });
const report = {};

// Reduced motion: static open laptop, copy visible, no zoom.
{
  const page = await browser.newPage({ viewport: { width: 1280, height: 800 }, reducedMotion: "reduce" });
  const errors = [];
  page.on("pageerror", (e) => errors.push(String(e)));
  await page.goto(URL, { waitUntil: "domcontentloaded" });
  await page.waitForFunction(() => Boolean(window.__macbookScene?.debug));
  await page.waitForTimeout(600);
  report.reduced = await page.evaluate(() => {
    const copy = document.querySelector(".mb-copy");
    const stage = document.querySelector("#home");
    return {
      copyOpacity: Number(getComputedStyle(copy).opacity),
      zoom: window.__macbookScene.debug.zoom,
      lidDeg: window.__macbookScene.debug.lidDeg,
      interiorDeg: window.__macbookScene.debug.interiorDeg,
      stageHeight: stage.offsetHeight,
      viewport: window.innerHeight,
    };
  });
  report.reduced.errors = errors;
  await page.screenshot({ path: "screenshots/qa-macbook-reduced.png" });
  await page.close();
}

// Normal motion: after the hero stage, About is revealed and readable.
{
  const page = await browser.newPage({ viewport: { width: 1280, height: 800 } });
  const errors = [];
  page.on("pageerror", (e) => errors.push(String(e)));
  await page.goto(URL, { waitUntil: "domcontentloaded" });
  await page.waitForFunction(() => Boolean(window.__macbookScene?.debug));
  await page.evaluate(() => {
    const stage = document.querySelector("#home");
    const top = window.scrollY + stage.getBoundingClientRect().top;
    window.scrollTo({ top: top + stage.offsetHeight + 220, behavior: "instant" });
  });
  await page.waitForTimeout(900);
  report.handoff = await page.evaluate(() => {
    const about = document.querySelector("#about");
    const rect = about.getBoundingClientRect();
    const heading = about.querySelector("h2");
    return {
      aboutTop: Math.round(rect.top),
      aboutVisible: rect.top < window.innerHeight && rect.bottom > 0,
      heading: heading?.textContent ?? null,
      scrollY: window.scrollY,
      atPageBottom: window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 2,
    };
  });
  report.handoff.errors = errors;
  await page.screenshot({ path: "screenshots/qa-macbook-handoff.png" });
  await page.close();
}

await browser.close();
console.log(JSON.stringify(report, null, 2));
