import { chromium } from "playwright";

const URL = process.env.QA_URL || "http://127.0.0.1:8080/";
const browser = await chromium.launch({ headless: true, args: ["--no-sandbox"] });
const results = {};

const newPage = async (opts = {}) => {
  const page = await browser.newPage({ viewport: { width: 1280, height: 800 }, ...opts });
  const errors = [];
  page.on("console", (m) => {
    if (m.type() === "error") errors.push(m.text());
  });
  page.on("pageerror", (e) => errors.push(String(e)));
  await page.goto(URL, { waitUntil: "domcontentloaded" });
  await page.waitForFunction(() => Boolean(window.__macbookScene?.debug), null, { timeout: 20000 });
  await page.waitForTimeout(1500);
  return { page, errors };
};

const scrollToProgress = async (page, f) => {
  await page.evaluate((f) => {
    const stage = document.querySelector("#home");
    const top = window.scrollY + stage.getBoundingClientRect().top;
    const total = Math.max(1, stage.offsetHeight - window.innerHeight);
    window.scrollTo({ top: top + total * f, behavior: "instant" });
  }, f);
  await page.waitForTimeout(1600);
};

const sample = (page) =>
  page.evaluate(() => {
    const s = window.__macbookScene;
    const host = document.querySelector(".mb-canvas");
    const rect = host.getBoundingClientRect();
    const content = document.querySelector(".page-content");
    const contentRect = content.getBoundingClientRect();
    const sticky = document.querySelector(".mb-sticky").getBoundingClientRect();
    const nav = document.querySelector("header").getBoundingClientRect();
    const navHit = document.elementFromPoint(innerWidth / 2, nav.top + nav.height / 2);
    const center = document.elementFromPoint(innerWidth / 2, innerHeight / 2);
    const about = document.querySelector("#about").getBoundingClientRect();
    const style = getComputedStyle(content);
    const matrix = new DOMMatrixReadOnly(style.transform === "none" ? undefined : style.transform);
    return {
      y: Math.round(window.scrollY),
      progress: s.debug.progress,
      zoom: s.debug.zoom,
      tableY: s.debug.tableY,
      tableGap: s.debug.tableGap,
      tableGroupY: s.tableRig?.position?.y,
      clockSeconds: s.debug.clockSeconds,
      clockTimestamp: s.debug.clockTimestamp,
      realTimestamp: Date.now(),
      hostOpacity: host.style.opacity === "" ? 1 : Number(host.style.opacity),
      canvas: {
        left: rect.left,
        top: rect.top,
        right: rect.right,
        bottom: rect.bottom,
        vw: innerWidth,
        vh: innerHeight,
      },
      content: {
        opacity: Number(style.opacity),
        top: contentRect.top,
        transformY: matrix.m42,
        attr: content.getAttribute("data-revealed"),
        inert: content.hasAttribute("inert"),
        pointerEvents: style.pointerEvents,
      },
      grade: {
        opacity: Number(getComputedStyle(document.querySelector(".mb-grade")).opacity),
        visibility: getComputedStyle(document.querySelector(".mb-grade")).visibility,
      },
      sticky: { top: sticky.top, height: sticky.height },
      nav: {
        top: nav.top,
        height: nav.height,
        hit: Boolean(navHit?.closest("header")),
        background: getComputedStyle(document.querySelector("header")).backgroundColor,
      },
      aboutTop: about.top,
      centerTag: center?.tagName ?? null,
      stageHeight: document.querySelector("#home").offsetHeight,
      docHeight: document.documentElement.scrollHeight,
      maxScroll: document.documentElement.scrollHeight - innerHeight,
      overflowX: document.documentElement.scrollWidth > innerWidth + 1,
    };
  });

const covers = (s, tolerance = 1) =>
  s.canvas.left <= tolerance &&
  s.canvas.top <= tolerance &&
  s.canvas.right >= s.canvas.vw - tolerance &&
  s.canvas.bottom >= s.canvas.vh - tolerance;

// 1. Initial scroll position / deep-scroll reload / route change.
{
  const { page, errors } = await newPage();
  const fresh = await page.evaluate(() => window.scrollY);
  await page.evaluate(() => window.scrollTo(0, 2500));
  await page.waitForTimeout(400);
  const deep = await page.evaluate(() => window.scrollY);
  await page.reload({ waitUntil: "domcontentloaded" });
  await page.waitForTimeout(1400);
  const afterReload = await page.evaluate(() => ({
    y: window.scrollY,
    hash: location.hash,
    contentVisible: getComputedStyle(document.querySelector(".page-content")).opacity,
  }));
  await page.goto(`${URL}?fresh=1`, { waitUntil: "domcontentloaded" });
  await page.waitForTimeout(1200);
  const afterGoto = await page.evaluate(() => window.scrollY);
  results.scroll = {
    fresh,
    deep,
    afterReload,
    afterGoto,
    errors: errors.filter((e) => !/ERR_BLOCKED_BY_RESPONSE/.test(e)),
  };
  await page.close();
}

// 2. Pinned zoom, in-place crossfade, reverse, navbar, no dead gap.
{
  const { page, errors } = await newPage();
  const samples = {};
  for (const f of [0, 0.5, 0.7, 0.75, 0.8, 0.9, 0.95, 1]) {
    await scrollToProgress(page, f);
    samples[f] = await sample(page);
  }

  // Scrolling past the handoff must immediately move the revealed page, not
  // leave an empty viewport of stage behind it.
  await page.evaluate(() => window.scrollBy({ top: 120, behavior: "instant" }));
  await page.waitForTimeout(500);
  const justPast = await sample(page);

  // Reverse the transition in the opposite direction.
  await scrollToProgress(page, 0.75);
  const reverseMid = await sample(page);
  await scrollToProgress(page, 0.5);
  const reverseEnd = await sample(page);

  // Anchor navigation still lands on the section.
  await page.evaluate(() => {
    location.hash = "#projects";
  });
  await page.waitForTimeout(1200);
  const anchor = await page.evaluate(() => ({
    y: window.scrollY,
    hash: location.hash,
    projectsTop: Math.round(document.querySelector("#projects").getBoundingClientRect().top),
    contentOpacity: Number(getComputedStyle(document.querySelector(".page-content")).opacity),
  }));

  const zoomSamples = [samples[0.9], samples[0.95], samples[1]];
  const preZoomSamples = [samples[0], samples[0.5]];
  const crossfade = samples[0.75];
  const zoomFade = samples[0.8];
  const end = samples[1];
  const backMid = reverseMid;
  const backStart = reverseEnd;

  results.transition = {
    samples,
    justPast,
    reverseMid,
    reverseEnd,
    anchor,
    stagePinned: zoomSamples.every(
      (s) => Math.abs(s.sticky.top) <= 1 && Math.abs(s.sticky.height - s.canvas.vh) <= 1,
    ),
    zoomReachedWhilePinned: samples[0.9].zoom > 0.98 && Math.abs(samples[0.9].sticky.top) <= 1,
    screenFullBleed: covers(samples[0.9]) && samples[0.9].zoom > 0.98,
    canvasCoversViewport: covers(samples[0.95]),
    contentHiddenBeforeZoom: preZoomSamples.every(
      (s) => s.zoom < 0.99 && s.content.opacity === 0 && s.content.attr === "false",
    ),
    canvasFadesDuringZoom:
      zoomFade.zoom > 0.85 &&
      zoomFade.zoom < 1 &&
      zoomFade.hostOpacity > 0.05 &&
      zoomFade.hostOpacity < 0.95 &&
      zoomFade.content.opacity > 0.001 &&
      zoomFade.content.opacity < 0.5,
    colourGraded: crossfade.grade.opacity > 0.05 && crossfade.grade.visibility === "visible",
    contentScrollsIn:
      crossfade.content.opacity > 0.001 &&
      crossfade.content.opacity < 0.999 &&
      crossfade.content.top > 8 &&
      crossfade.content.transformY > 8,
    crossfadeBlend:
      crossfade.content.opacity > 0.001 &&
      crossfade.content.opacity < 0.999 &&
      crossfade.hostOpacity > 0.001 &&
      crossfade.hostOpacity < 0.999,
    contentFullyRevealed:
      end.content.opacity === 1 &&
      end.hostOpacity === 0 &&
      Math.abs(end.content.transformY) <= 1 &&
      end.content.attr === "true" &&
      end.content.inert === false &&
      end.content.pointerEvents === "auto",
    contentStartsAtViewportTop: Math.abs(end.aboutTop) <= 1,
    noDeadScrollGap:
      Math.abs(justPast.aboutTop + 120) <= 2 &&
      justPast.centerTag !== "CANVAS" &&
      justPast.y <= justPast.maxScroll,
    reverseCrossfade:
      backMid.content.opacity > 0.001 &&
      backMid.content.opacity < 0.999 &&
      backMid.hostOpacity > 0.001 &&
      backMid.hostOpacity < 0.999 &&
      backMid.zoom > 0.98 &&
      backMid.grade.opacity > 0.05 &&
      backMid.content.top > 8,
    reverseHiddenAndZoomedOut:
      backStart.content.opacity === 0 &&
      backStart.hostOpacity === 1 &&
      backStart.zoom < 0.1 &&
      backStart.centerTag !== "CANVAS",
    navbarReadable: Object.values(samples).every(
      (s) => Math.abs(s.nav.top) <= 0.5 && s.nav.height >= 60 && s.nav.hit,
    ),
    anchorWorks:
      anchor.hash === "#projects" &&
      Math.abs(anchor.projectsTop - 64) <= 2 &&
      anchor.contentOpacity === 1,
    tableAlwaysGrounded: Object.values(samples).every(
      (s) => s.tableGap > 0 && s.tableGap < 0.06 && Math.abs(s.tableY - s.tableGroupY) < 0.001,
    ),
    clockLive: Object.values(samples).every(
      (s) => Math.abs(s.clockTimestamp - s.realTimestamp) < 1500,
    ),
    clockMatchedWallClock:
      Math.abs(end.clockSeconds - new Date(end.realTimestamp).getSeconds()) <= 1,
    noHorizontalOverflow: Object.values(samples).every((s) => !s.overflowX),
    errors: errors.filter((e) => !/ERR_BLOCKED_BY_RESPONSE/.test(e)),
  };
  await page.close();
}

// 3. Mobile: full-bleed cover and readable nav.
{
  const { page, errors } = await newPage({
    viewport: { width: 390, height: 844 },
    isMobile: true,
    hasTouch: true,
    deviceScaleFactor: 2,
  });
  await scrollToProgress(page, 0.75);
  const mid = await sample(page);
  await scrollToProgress(page, 0.9);
  const late = await sample(page);
  await scrollToProgress(page, 1);
  const end = await sample(page);
  results.mobile = {
    crossfade: mid,
    late,
    end,
    coversAtCrossfade: covers(late, 1.5),
    contentHiddenBeforeEnd: mid.content.opacity < 0.999,
    contentScrollsIn: mid.content.top > 8,
    colourGraded: mid.grade.opacity > 0.05,
    contentRevealed: end.content.opacity === 1 && end.hostOpacity === 0,
    navbarReadable: Math.abs(mid.nav.top) <= 0.5 && mid.nav.height >= 60 && mid.nav.hit,
    noHorizontalOverflow: !mid.overflowX && !end.overflowX,
    errors: errors.filter((e) => !/ERR_BLOCKED_BY_RESPONSE/.test(e)),
  };
  await page.close();
}

// 4. Reduced motion: content is visible immediately and the clock still ticks.
{
  const { page, errors } = await newPage({ reducedMotion: "reduce" });
  const first = await page.evaluate(() => ({
    contentOpacity: Number(getComputedStyle(document.querySelector(".page-content")).opacity),
    clockTimestamp: window.__macbookScene.debug.clockTimestamp,
  }));
  await page.waitForTimeout(1100);
  const second = await page.evaluate(() => ({
    contentOpacity: Number(getComputedStyle(document.querySelector(".page-content")).opacity),
    clockTimestamp: window.__macbookScene.debug.clockTimestamp,
  }));
  results.reducedMotion = {
    ...first,
    ticks: second.clockTimestamp > first.clockTimestamp,
    errors: errors.filter((e) => !/ERR_BLOCKED_BY_RESPONSE/.test(e)),
  };
  await page.close();
}

console.log(JSON.stringify(results, null, 2));
await browser.close();
