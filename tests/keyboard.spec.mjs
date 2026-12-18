import { test, expect } from "@playwright/test";

test.use({viewport:{width:1366,height:820}});

const hint = el => getComputedStyle(el,"::before").content;
const keys = async (page,...sequence) => {
  for (const key of sequence) await page.keyboard.press(key);
};

test("use numbered answers, tiles, undo, speaking and Enter through an offline conversation", async ({page,context}) => {
  await page.emulateMedia({colorScheme:"dark"});
  await page.goto("/?play=freddie");
  await expect(page.locator("#offline-label")).toContainText("Offline-ready");
  await context.setOffline(true);
  await page.reload();
  await page.click("#play-scene");
  const card = page.locator("#talk-card");
  const answers = card.locator(".answer-option");
  const pressLabel = async (buttons, text) => {
    const index = (await buttons.allTextContents()).indexOf(text);
    expect(index).toBeGreaterThanOrEqual(0);
    await page.keyboard.press(String(index + 1));
  };
  for (let i=0;i<4;i++) {
    const option = answers.nth(i);
    await expect(option).toHaveAttribute("aria-keyshortcuts",String(i+1));
    expect(await option.evaluate(hint)).toContain(String(i+1));
  }
  await keys(page,"Enter","5","Shift+1","Alt+2");
  await expect(answers.first()).toBeEnabled();
  await pressLabel(answers,"Where do you live these days?");
  await keys(page,"1","2","3","4");
  await expect(card.locator(".is-correct[aria-pressed=true]")).toHaveCount(1);
  await expect(card.locator(".talk-feedback")).toHaveCount(1);
  await keys(page,"Enter");
  await pressLabel(answers,"지금은 중국에 살아요.");
  await expect(card.locator(".is-correct[aria-pressed=true]")).toHaveCount(1);
  await keys(page,"Enter");
  const bank = card.locator(".chip-bank button");
  await keys(page,"1","1");
  await expect(card.locator(".chip-tray button")).toHaveCount(1);
  await keys(page,"Backspace");
  await expect(card.locator(".chip-tray button")).toHaveCount(0);
  for (const text of ["이제는","많이","익숙해졌어요."]) await pressLabel(bank,text);
  await keys(page,"Enter");
  await expect(card.locator(".talk-feedback.good")).toBeVisible();
  await keys(page,"Enter");
  await pressLabel(answers,"중국");
  await keys(page,"Enter","Enter");
  await expect(card.locator(".talk-ratings")).toBeVisible();
  await keys(page,"3","Enter");
  await expect(page.locator("#results-score")).toContainText("4 of 4 correct");
});

test("classic and TOPIK shortcuts respect current card, focused controls, dialogs and held keys", async ({page}) => {
  await page.goto("/?play");
  await page.click("#talk-settings");
  await page.selectOption('[data-sound="format"]',"classic");
  await page.click("#playing-options [data-close]");
  await page.click("#start-mission");
  const answers = page.locator("#answer-options button");
  const next = page.locator("#next-question");
  await page.locator("#korean-size-toggle").focus();
  await keys(page,"Enter");
  await expect(page.locator("#korean-size-toggle")).toHaveAttribute("aria-pressed","true");
  await page.keyboard.down("1");
  await expect(answers.nth(0)).toHaveAttribute("aria-pressed","true");
  await expect(next).toBeFocused();
  await page.keyboard.press("Enter");
  await page.keyboard.down("1");
  await page.keyboard.up("1");
  await expect(answers.first()).toBeEnabled();
  await expect(page.locator("#question-count")).toHaveText("2 / 5");
  await keys(page,"4");
  await expect(answers.nth(3)).toHaveAttribute("aria-pressed","true");
  await page.click("#leave-mission");
  await page.click("#book-open");
  await page.locator("#phrase-search").pressSequentially("1234");
  await expect(page.locator("#phrase-search")).toHaveValue("1234");
  await page.click("#book [data-close]");
  await page.locator("#bonus-mission-list button").first().click();
  await page.evaluate(()=>document.querySelector("#book").showModal());
  await keys(page,"2");
  await expect(answers.first()).toBeEnabled();
  await page.click("#book [data-close]");
  await keys(page,"2");
  await expect(answers.nth(1)).toHaveAttribute("aria-pressed","true");
  await keys(page,"Enter","3");
  await expect(answers.nth(2)).toHaveAttribute("aria-pressed","true");
});

test("phone-sized views retain touch controls and labels", async ({page}) => {
  await page.setViewportSize({width:375,height:780});
  await page.goto("/?play");
  await page.click("#play-scene");
  const first = page.locator("#talk-card .answer-option").first();
  expect(await first.evaluate(hint)).not.toContain("1");
  await first.click();
  await expect(first).toHaveAttribute("aria-pressed","true");
  await page.locator("#talk-card .next-question-button").click();
  await expect(page.locator("#question-count")).toHaveText("2 / 5");
});
