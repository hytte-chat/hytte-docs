// Takes the documentation screenshots from a fresh hytte with a short,
// seeded conversation. Needs a hytte binary and Chrome/Chromium:
//
//   npm run screenshots                       # hytte from $PATH
//   HYTTE=../hytte/hytte npm run screenshots  # or a local build
//
// It starts hytte on a free port with a throwaway data directory, signs up
// three people in separate browser profiles (so each has its own keys), and
// writes PNGs to src/assets/screens. Set CHROME to use another browser.
import { spawn } from "node:child_process";
import { mkdtempSync, rmSync } from "node:fs";
import { createServer } from "node:net";
import { tmpdir } from "node:os";
import { join } from "node:path";
import puppeteer from "puppeteer-core";

const OUT = new URL("../src/assets/screens/", import.meta.url).pathname;
const PASSWORD = "correct horse battery staple";
const DESKTOP = { width: 1280, height: 800, deviceScaleFactor: 2 };
const PHONE = { width: 390, height: 780, deviceScaleFactor: 3, isMobile: true, hasTouch: true };
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

const port = await new Promise((resolve) => {
  const s = createServer().listen(0, "127.0.0.1", () => {
    const p = s.address().port;
    s.close(() => resolve(p));
  });
});
const data = mkdtempSync(join(tmpdir(), "hytte-shots-"));
const hytte = spawn(process.env.HYTTE || "hytte", ["-p", String(port), "-b", "127.0.0.1", "-d", data, "-r"], {
  stdio: ["ignore", "ignore", "inherit"],
});
const base = `http://localhost:${port}`;
for (let i = 0; ; i++) {
  try {
    await fetch(base + "/auth/login");
    break;
  } catch {
    if (i > 100) throw new Error("hytte didn't start");
    await sleep(100);
  }
}

const browser = await puppeteer.launch({
  executablePath: process.env.CHROME || "/usr/bin/google-chrome",
  headless: true,
  args: ["--no-sandbox", "--font-render-hinting=none", "--hide-scrollbars"],
});

let failed = false;
try {
  await run();
} catch (err) {
  failed = true;
  console.error(err);
} finally {
  await browser.close();
  hytte.kill();
  rmSync(data, { recursive: true, force: true });
}
process.exit(failed ? 1 : 0);

async function shot(page, name, clip) {
  await sleep(500);
  const opts = { path: join(OUT, name + ".png") };
  if (clip) {
    const el = await page.$(clip);
    if (!el) throw new Error(`${name}: ${clip} not found`);
    await el.screenshot(opts);
  } else {
    await page.screenshot(opts);
  }
  console.log("  " + name + ".png");
}

// person opens a new browser profile and signs up. With recovery, it stops
// at the recovery key screen and returns before continuing.
async function person(name, viewport = DESKTOP, onRecovery) {
  const ctx = await browser.createBrowserContext();
  const page = await ctx.newPage();
  page.on("pageerror", (e) => console.error(`${name}: ${e.message}`));
  await page.setViewport(viewport);
  await page.goto(base + "/auth/login?register=1");
  await page.type("#register-form input[name=username]", name);
  await page.type("#register-form input[name=password]", PASSWORD);
  await page.type("#register-form input[name=password2]", PASSWORD);
  await page.click("#register-form button[type=submit]");
  await page.waitForSelector("#recovery-step:not([hidden])", { timeout: 60000 });
  if (onRecovery) await onRecovery(page);
  await page.click("#recovery-saved");
  await page.click("#recovery-done");
  await page.waitForSelector("#composer-main textarea", { visible: true, timeout: 60000 });
  await page.waitForFunction(() => !document.querySelector(".chat-locked"), { timeout: 60000 });
  return page;
}

async function say(page, text, where = "main") {
  const sel = `#composer-${where} textarea`;
  await page.focus(sel);
  await page.evaluate((s, t) => {
    const el = document.querySelector(s);
    el.value = t;
    el.dispatchEvent(new Event("input", { bubbles: true }));
  }, sel, text);
  await page.keyboard.press("Enter");
  await waitText(page, text.split("\n")[0].replace(/[*_`]/g, "").slice(0, 20));
  await sleep(300);
}

async function waitText(page, text) {
  await page.waitForFunction(
    (t) => Array.from(document.querySelectorAll(".msg .msg-body")).some((b) => b.textContent.includes(t)),
    { timeout: 60000 },
    text,
  );
}

// act finds the newest message whose text contains text and runs an action
// button on it (react, reply, …) even while the hover bar is hidden.
async function act(page, text, action) {
  await page.evaluate(
    (t, a) => {
      const cards = Array.from(document.querySelectorAll(".msg")).filter((c) => c.querySelector(".msg-body")?.textContent.includes(t));
      cards.at(-1).querySelector(`[data-act="${a}"]`).click();
    },
    text,
    action,
  );
  await sleep(400);
}

// click runs a data-act button through the app's own click handler, even
// one inside a closed menu.
async function click(page, selector) {
  await page.evaluate((s) => {
    const el = document.querySelector(s);
    if (!el) throw new Error(s + " not found");
    el.click();
  }, selector);
  await sleep(300);
}

async function closeModals(page) {
  await page.keyboard.press("Escape");
  await sleep(250);
}

async function theme(page, t) {
  const now = await page.evaluate(() => document.documentElement.dataset.theme);
  if (now !== t) await click(page, '#user-menu [data-act="theme"]');
}

async function react(page, text, emoji) {
  await act(page, text, "react");
  await page.waitForSelector("#chat-emoji-picker:not([hidden])");
  await page.evaluate((e) => {
    const b = Array.from(document.querySelectorAll("#chat-emoji-picker .chat-emoji-pick")).find((x) => x.textContent === e);
    b.dispatchEvent(new MouseEvent("mousedown", { bubbles: true }));
  }, emoji);
  await sleep(400);
}

async function run() {
  console.log(`hytte on ${base}, writing to ${OUT}`);

  // The first account becomes the admin; its recovery key screen is a shot.
  const login = await (await browser.createBrowserContext()).newPage();
  await login.setViewport({ width: 900, height: 720, deviceScaleFactor: 2 });
  await login.goto(base + "/auth/login");
  await shot(login, "login");

  const ingrid = await person("ingrid", DESKTOP, (p) => shot(p, "recovery-key", ".auth-card"));
  const lars = await person("lars");
  const sofia = await person("sofia");

  // A full name for Ingrid, through the profile dialog.
  await click(ingrid, '#user-menu [data-act="profile"]');
  await ingrid.type('#profile-form input[name="fullName"]', "Ingrid Berg");
  await ingrid.click("#profile-submit");
  await sleep(600);

  await say(ingrid, "Morning all ☕ Release window is **14:00** today.");
  await say(lars, "Pushed the fix for the login redirect 🎉\n\n```go\nif !sameOrigin(r) {\n\treturn errForbidden\n}\n```");
  await say(sofia, "Nice! Checklist before we ship:\n\n- ✅ tests green\n- ✅ changelog\n- ⏳ tag `v1.0.0`");
  await say(ingrid, "I'll tag the release after lunch 🥨 @lars can you watch the deploy?");
  await say(lars, "On it. Who's in for the cabin trip on Friday? 🏔️");

  // A thread under the release message.
  await act(sofia, "tag the release", "reply");
  await sofia.waitForSelector("#composer-thread textarea", { visible: true });
  await say(sofia, "Ping me when it's tagged, I'll update the docs.", "thread");
  await act(lars, "tag the release", "reply");
  await lars.waitForSelector("#composer-thread textarea", { visible: true });
  await say(lars, "Deploy dashboard is green so far 🚀", "thread");

  for (const [page, text, emoji] of [
    [ingrid, "login redirect", "🎉"],
    [sofia, "login redirect", "🎉"],
    [ingrid, "Checklist", "👍"],
    [sofia, "cabin trip", "🙏"],
    [ingrid, "cabin trip", "❤️"],
  ]) {
    await react(page, text, emoji);
  }
  // A second channel and a DM, so the sidebar shows unread counts.
  await click(lars, '[data-act="new-channel"]');
  await lars.type('#create-form input[name="name"]', "release");
  await lars.type('#create-form input[name="topic"]', "Shipping v1.0 🚢");
  await lars.click("#create-submit");
  await lars.waitForFunction(() => /release/.test(document.getElementById("conv-title").textContent), { timeout: 15000 });
  await lars.waitForFunction(() => !document.querySelector(".chat-locked"), { timeout: 60000 });
  await say(lars, "Release notes draft is up, comments welcome.");
  await click(lars, '#side-people [data-user="ingrid"]');
  await lars.waitForFunction(() => /Ingrid/.test(document.getElementById("conv-title").textContent), { timeout: 15000 });
  await lars.waitForFunction(() => !document.querySelector(".chat-locked"), { timeout: 60000 });
  await say(lars, "Coffee before the release? ☕");
  await sleep(1500);

  // Ingrid's view: the main window, dark and light, then with the thread.
  await ingrid.reload({ waitUntil: "networkidle0" });
  await ingrid.waitForFunction(() => document.querySelectorAll(".msg .msg-body").length >= 5 && !document.querySelector(".chat-locked"), { timeout: 60000 });
  await closeModals(ingrid);
  await shot(ingrid, "chat-dark");
  await theme(ingrid, "light");
  await shot(ingrid, "chat-light");
  await theme(ingrid, "dark");

  await ingrid.evaluate(() => {
    const b = Array.from(document.querySelectorAll(".msg-thread")).find((x) => !x.hidden);
    if (b) b.click();
  });
  await ingrid.waitForSelector("#thread:not([hidden])", { timeout: 10000 });
  await waitText(ingrid, "Deploy dashboard");
  await shot(ingrid, "thread");
  await click(ingrid, '[data-act="close-thread"]');

  // Dialogs.
  const open = ".modal-backdrop:not([hidden]) .modal";
  const dialogs = [
    ["notifications", ['#user-menu [data-act="notify-level"]'], 1500],
    ["profile", ['#user-menu [data-act="profile"]'], 600],
    ["two-factor", ['#user-menu [data-act="mfa"]'], 1200],
    ["safety-number", ['#conv-members', '[data-act="verify-user"][data-user="lars"]'], 800],
    ["admin-users", ["#admin-item", '[data-act="admin-tab"][data-tab="users"]'], 1200],
    ["admin-settings", ["#admin-item", '[data-act="admin-tab"][data-tab="settings"]'], 1200],
    ["new-channel", ['[data-act="new-channel"]'], 600],
  ];
  for (const [name, steps, wait] of dialogs) {
    for (const s of steps) {
      await ingrid.waitForSelector(s, { timeout: 10000 });
      await click(ingrid, s);
      await sleep(wait);
    }
    await shot(ingrid, name, open);
    await closeModals(ingrid);
  }

  // Search on the device.
  await ingrid.click("#search-input");
  await ingrid.type("#search-input", "release");
  await ingrid.keyboard.press("Enter");
  await ingrid.waitForSelector("#search-panel:not([hidden])", { timeout: 10000 });
  await sleep(2000);
  await shot(ingrid, "search");
  await click(ingrid, '[data-act="close-search"]');

  // The user menu.
  await ingrid.click('[data-act="user-menu"]');
  await shot(ingrid, "user-menu", "#user-menu");
  await ingrid.keyboard.press("Escape");

  // Phone: Sofia on a small screen, conversation and drawer.
  await click(sofia, '[data-act="close-thread"]');
  await sofia.setViewport(PHONE);
  await sofia.reload({ waitUntil: "networkidle0" });
  await sofia.waitForFunction(() => document.querySelectorAll(".msg .msg-body").length >= 5 && !document.querySelector(".chat-locked"), { timeout: 60000 });
  await closeModals(sofia);
  await shot(sofia, "phone-chat");
  await click(sofia, '[data-act="toggle-nav"]');
  await shot(sofia, "phone-drawer");
}
