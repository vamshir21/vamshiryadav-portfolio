import { chromium } from "playwright";
import assert from "node:assert/strict";
import { preview } from "vite";

const server = await preview({ preview: { host: "127.0.0.1", port: 0 } });
const url = server.resolvedUrls.local[0];
let browser;
try {
  browser = await chromium.launch({
    channel: process.env.CHROME_CHANNEL || undefined,
  });
  const errors = [];
  if (!process.env.PHONES_ONLY)
    for (const [width, height] of [
      [1440, 900],
      [1366, 768],
      [1920, 1080],
    ]) {
      const p = await browser.newPage({
        viewport: { width, height },
        hasTouch: false,
        reducedMotion: "no-preference",
      });
      p.setDefaultTimeout(10000);
      p.on("pageerror", (e) => errors.push(e.message));
      const click = (selector) => p.locator(selector).first().click();
      const visible = (selector) => p.locator(selector).first().waitFor();
      await p.goto(url);
      await click("div.intro button");
      await visible("#start .welcome");
      await p.waitForFunction(() => document.querySelector(".icons .bat-icon path[transform]")?.getBBox().width > 0);
      assert.equal(await p.locator("main.focus").count(), 0);
      if (process.env.PREVIEWS)
        await p.screenshot({
          path: process.env.PREVIEWS + "/desktop" + width + ".png",
        });
      await click("#start .welcome button");
      await p.fill("#cases input", "Cine");
      await click(".rows a");
      await visible("#cases img");
      if (width === 1440) {
        await click(".expand");
        await p.waitForTimeout(740);
        await visible("main.focus #cases img");
        await p.keyboard.press("Escape");
        await p.waitForTimeout(740);
        await click("#cases [title=Maximize]");
        await click("#cases [title=Restore]");
      }
      await click("#cases .body button");
      await visible(".rows a");
      assert.equal(await p.locator(".rows a").count(), 1);
      await click("#cases [title=Minimize]");
      await click('nav [title="Task switcher"]');
      await p.locator(".menu button").filter({ hasText: "Projects" }).click();
      await visible(".rows a");
      await click("#cases [title=Close]");
      await click("#start .welcome button:last-child");
      await visible(".pages canvas");
      await click('[aria-label="Zoom in"]');
      await p.waitForFunction(() =>
        document.querySelector(".pdf").textContent.includes("125%"),
      );
      await p.goto(url + "blog/backend-for-aiml");
      await visible("article h1");
      await click("article button");
      assert.equal(await p.locator("article h2").count(), 3);
      await p.goto(url + "projects/batdesk");
      await visible("#cases h1");
      assert.equal(await p.locator("#cases h1").textContent(), "BatDesk");
      await p.goto(url + "terminal");
      await visible(".terminal input:focus");
      await p.keyboard.type("proje");
      await p.keyboard.press("Tab");
      await p.keyboard.press("Enter");
      await p.getByText(/001 CineTrack/).waitFor();
      await p.evaluate(() => localStorage.setItem("visited", "true"));
      await p.goto(url);
      await visible(".sheet");
      await click(".skip-note");
      await visible("#start.active");
      await p.reload();
      await visible(".sheet");
      await p.emulateMedia({ reducedMotion: "reduce" });
      await p.reload();
      await visible("#start.active");
      assert.equal(await p.locator("div.intro").count(), 0);
      await p.close();
      console.log(width + " × " + height + " passed");
    }
  await checkPhones(browser, url, errors);
  assert.deepEqual(errors, []);
} finally {
  await browser?.close();
  server.httpServer.close();
}

async function checkPhones(browser, url, errors) {
  for (const [width, height] of [
    [390, 844],
    [320, 568],
    [360, 800],
    [375, 812],
    [393, 873],
    [412, 915],
    [430, 932],
    [768, 1024],
  ]) {
    const p = await browser.newPage({
      viewport: { width, height },
      isMobile: true,
      hasTouch: true,
      reducedMotion: width === 390 ? "no-preference" : "reduce",
    });
    p.setDefaultTimeout(7000);
    p.on("pageerror", (e) => errors.push(e.message));
    const assets = [];
    p.on("request", (r) => assets.push(r.url()));
    const tap = (selector) => p.locator(selector).first().tap();
    const visible = (selector) => p.locator(selector).first().waitFor();
    const snap = async (name) => {
      if (process.env.PREVIEWS) {
        await p.waitForTimeout(300);
        await p.screenshot({
          path: process.env.PREVIEWS + "/" + name + width + ".png",
        });
      }
    };
    if (width === 390) {
      // Measure the master mix, not just the MP3 request. Isolate the voice.
      await p.addInitScript(() => {
        const connect = AudioNode.prototype.connect;
        AudioNode.prototype.connect = function (destination, ...args) {
          if (destination instanceof AudioDestinationNode) {
            const meter = this.context.createAnalyser();
            connect.call(this, meter);
            window.outputPeak = () => {
              const samples = new Float32Array(meter.fftSize);
              meter.getFloatTimeDomainData(samples);
              return Math.max(...samples);
            };
          }
          return connect.call(this, destination, ...args);
        };
        if (!localStorage["vry.phone"])
          localStorage["vry.phone"] = JSON.stringify({ rain: 0 });
      });
    }
    await p.goto(url);
    if (width === 390) {
      await visible(".sheet");
      await p.touchscreen.tap(170, 410);
      await p.waitForFunction(
        () => document.querySelector(".sheet small")?.textContent === "02",
      );
      const cdp = await p.context().newCDPSession(p);
      const touch = (type, y) =>
        cdp.send("Input.dispatchTouchEvent", {
          type,
          touchPoints: y ? [{ x: 195, y }] : [],
        });
      await touch("touchStart", 510);
      await touch("touchMove", 320);
      await touch("touchEnd");
      await p.waitForFunction(
        () => document.querySelector(".sheet small")?.textContent === "03",
      );
      await tap(".skip-note");
    }
    await visible(".station");
    await p.waitForFunction(() => document.querySelector(".entry .bat-mark path")?.getBBox().width > 0);
    assert.equal(
      await p.locator(".rain-window canvas").count(),
      width === 390 ? 1 : 0,
    );
    assert.ok(!assets.some((url) => url.endsWith("/dispatch.mp3")));
    if (width === 390) {
      const dispatch = p.waitForResponse("**/dispatch.mp3");
      await tap(".phone-mute");
      assert.ok((await dispatch).ok());
      await visible('.phone-mute[aria-label="Mute"]');
      await p.waitForFunction(() => window.outputPeak?.() > 0.02);
      await tap(".phone-mute");
      await p.waitForFunction(() => window.outputPeak() < 0.0001);
      await tap(".desk-light");
      await visible(".station.unlit");
      await tap(".desk-light");
      await tap(".coffee-cup");
      await visible(".station.coffee");
      await tap(".lamp-led");
      await visible(".station.no-power");
      await tap(".lamp-led");
      await tap(".station-keys");
      await tap(".journal");
      await visible(".sheet");
      await tap(".skip-note");
    }
    await tap(".entry");
    await visible(".launch");
    await p.evaluate(() => document.fonts.ready);
    assert.equal(await p.locator(".app-grid button").count(), 9);
    await snap("launcher");
    for (const selector of [".launch", ".welcome", ".app-grid", "nav"]) {
      assert(
        await p
          .locator(selector)
          .evaluate(
            (el) =>
              el.scrollWidth <= el.clientWidth + 1 &&
              el.scrollHeight <= el.clientHeight + 1,
          ),
        width + " " + selector + " overflow",
      );
    }
    await tap(".greeting [title=Close]");
    await tap(".bring-back");
    await tap(".welcome button");
    await p.fill("#cases input", "Cine");
    await tap(".rows a");
    await visible(".gallery");
    assert.equal(await p.locator(".gallery img").count(), 2);
    assert.equal(
      await p
        .locator('#cases a[href*="github.com"]')
        .first()
        .getAttribute("href"),
      "https://github.com/vamshir21/CineTrack",
    );
    await p.goBack();
    await visible(".rows a");
    assert.equal(await p.locator(".rows a").count(), 1);
    await tap("#cases [title=Minimize]");
    await tap('nav [title="Task switcher"]');
    await p
      .locator(".switcher button")
      .filter({ hasText: "Projects" })
      .first()
      .tap();
    await visible(".rows a");
    await tap("#cases [title=Close]");
    if (width === 390 || width === 320) {
      await tap(".welcome button:last-child");
      await visible(".pages canvas");
      await tap('[aria-label="Zoom in"]');
      await p.waitForFunction(() =>
        document.querySelector(".pdf").textContent.includes("125%"),
      );
      await snap("document");
      if (width === 390) {
        const pinch = await p.context().newCDPSession(p);
        for (const [type, gap] of [
          ["touchStart", 35],
          ["touchMove", 54],
          ["touchMove", 60],
          ["touchEnd", 0],
        ]) {
          await pinch.send("Input.dispatchTouchEvent", {
            type,
            touchPoints: gap
              ? [
                  { x: 190 - gap, y: 300, id: 1 },
                  { x: 190 + gap, y: 300, id: 2 },
                ]
              : [],
          });
        }
        await p.waitForFunction(
          () => parseFloat(document.querySelector(".pages").style.width) > 125,
        );
      }
      // Let Chrome finish the pinch gesture before sending a new touch.
      if (width === 390) await p.waitForTimeout(450);
      await tap("#resume [title=Close]");
      await tap(".app-grid button:nth-child(5)");
      await visible(".terminal input");
      await tap(".suggestions button");
      await p.fill(".terminal input", "whoami");
      await p.keyboard.press("Enter");
      await p.getByText(/~ \$ whoami/).waitFor();
      await snap("shell");
      assert(
        await p
          .locator(".suggestions button")
          .first()
          .evaluate((el) => el.scrollHeight <= 48),
      );
      await p.setViewportSize({ width, height: Math.floor(height * 0.57) });
      await p.waitForFunction(
        () =>
          document.querySelector(".terminal input").getBoundingClientRect()
            .bottom <= visualViewport.height,
      );
      await p.setViewportSize({ width, height });
      await tap("nav button:nth-child(4)");
      await visible("nav [title=Mute]");
      await tap("nav button:nth-child(1)");
      await visible(".station");
      await tap(".entry");
      await visible(".launch");
      await tap('nav [title="Task switcher"]');
      await snap("switcher");
      await p
        .locator(".switcher button")
        .filter({ hasText: "Terminal" })
        .first()
        .tap();
      await p.getByText(/~ \$ whoami/).waitFor();
      await tap("#terminal [title=Close]");
    }
    await tap(".app-grid button:nth-child(9)");
    await visible("#settings header");
    await p.setViewportSize({ width: height, height: width });
    await visible("#settings header");
    // The whole settings panel can fit in portrait. Use the shorter viewport to test scroll retention.
    await p.waitForFunction(() => innerWidth > innerHeight);
    const panel = p.locator("#settings .body");
    if (width < 600)
      await p.waitForFunction(() => {
        const el = document.querySelector("#settings .body");
        return el.clientHeight > 0 && el.scrollHeight > el.clientHeight;
      });
    const offset = await panel.evaluate((el) => {
      el.scrollTop = 100;
      return el.scrollTop;
    });
    if (width < 600)
      assert(offset > 0, "Landscape should have scrollable settings");
    if (offset)
      await p.waitForFunction(
        () => document.querySelector("#settings .body").scrollTop > 0,
      );
    await tap('nav [title="Task switcher"]');
    await p
      .locator(".switcher button")
      .filter({ hasText: "Settings" })
      .first()
      .tap();
    await visible("#settings header");
    await p.waitForFunction(
      (y) => document.querySelector("#settings .body").scrollTop === y,
      offset,
    );
    await tap("#settings [title=Minimize]");
    await snap("landscape");
    await p.setViewportSize({ width, height });
    if (width === 390) {
      // A visitor returning from the previous version still has this key.
      await p.evaluate(() => localStorage.setItem("visited", "true"));
      await p.reload();
      await visible(".sheet");
      await visible('.phone-mute[aria-label="Unmute"]');
      await tap(".phone-mute");
      await visible('.phone-mute[aria-label="Mute"]');
      await p.waitForFunction(() => window.outputPeak?.() > 0.02);
      await tap(".skip-note");
      await visible(".entry");
      await p.reload();
      await visible(".sheet");
      await tap(".skip-note");
      await visible(".entry");
      // Use a fresh document, since changing just the hash is in-app navigation.
      await p.goto(url + "projects/batdesk");
      await visible("#cases h1");
      await p.goto(url);
      await visible(".sheet");
      await tap(".skip-note");
    } else {
      await p.goto(url);
    }
    await visible(".entry");
    assert(
      !assets.some((u) => /\/(room|paper)\.webp/.test(u)),
      "phone requested desktop artwork",
    );
    console.log(width + " × " + height + " phone passed");
    await p.close();
  }
}
