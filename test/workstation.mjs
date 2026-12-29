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
  for (const [width, height] of [
    [1440, 900],
    [820, 1100],
    [390, 844],
  ]) {
    const mobile = width < 760;
    const p = await browser.newPage({
      viewport: { width, height },
      hasTouch: mobile,
      reducedMotion: mobile ? "reduce" : "no-preference",
    });
    p.setDefaultTimeout(10000);
    p.on("pageerror", (e) => errors.push(e.message));
    const click = (selector) =>
      p.locator(selector).first()[mobile ? "tap" : "click"]();
    const visible = (selector) => p.locator(selector).first().waitFor();
    await p.goto(url);
    if (!mobile) await click("div.intro button");
    await visible("#start .welcome");
    assert.equal(await p.locator("main.focus").count(), Number(width <= 900));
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
    await p.goto(url);
    await visible("#start.active");
    assert.equal(await p.locator("div.intro").count(), 0);
    await p.close();
    console.log(width + " × " + height + " passed");
  }
  assert.deepEqual(errors, []);
} finally {
  await browser?.close();
  server.httpServer.close();
}
