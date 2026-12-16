import {test, expect} from "@playwright/test";

test("café round, stamp, review and phrasebook",async ({page}) => {
  const errors = [];
  page.on("pageerror",error => errors.push(error.message));
  await page.goto("/?play");
  await expect(page.locator('[data-view="practice"]')).toHaveAttribute("aria-pressed","true");
  await page.click("#play-scene");
  const card = page.locator("#talk-card");
  const next = card.locator(".next-question-button");
  await expect(card).toHaveAttribute("data-type","listen-pick");
  await card.locator(".korean-size-toggle").click();
  await expect(page.locator("html")).toHaveAttribute("data-korean-text-size","large");
  await card.getByText("Will you be having it here?", {exact:true}).click();
  await next.click();
  await expect(card).toHaveAttribute("data-type","staff-says");
  await card.locator(".answer-option").filter({hasNotText:"포장해 주세요."}).first().click();
  await next.click();
  await expect(card).toHaveAttribute("data-type","build");
  for (const word of "아이스 아메리카노 한 잔 주세요.".split(" ")) await card.locator(".chip-bank").getByText(word,{exact:true}).click();
  await next.click();
  await card.getByText("Continue →").click();
  await expect(card).toHaveAttribute("data-type","price");
  await card.getByText("₩4,500",{exact:true}).click();
  await next.click();
  await expect(card).toHaveAttribute("data-type","say-it");
  await next.click();
  await expect(card.locator(".shadowing")).toBeVisible();
  await card.getByText("Good",{exact:true}).click();
  await next.click();
  await expect(page.locator("#results-score")).toContainText("3 of 4 correct");
  await expect(page.locator("#results-stamp")).toBeVisible();
  await page.click("#return-practice-home");
  await page.reload();
  await expect(page.locator("#route-stamp-count")).toHaveText("1 / 5");
  await expect(page.locator("#daily-total")).toHaveText("1/3");
  await page.click("#book-open");
  await page.fill("#phrase-search","americano");
  await page.locator("#book-list .sub-action").first().click();
  await expect(page.locator("#show-ko")).toContainText("아메리카노");
  await page.click("#show-card [data-close]");
  await page.click("#book [data-close]");
  await page.click("#quick-review");
  await expect(page.locator("#mission-question-title")).toHaveText("Review now");
  await expect(page.locator("#talk-card")).toBeVisible();
  expect(errors).toEqual([]);
});

test("small screen and desktop, night mode, old exams and every scene", async ({page}) => {
  const errors = [];
  page.on("pageerror",error => errors.push(error.message));
  await page.emulateMedia({colorScheme:"dark",reducedMotion:"reduce"});
  for (const width of [320,1366]) {
    await page.setViewportSize({width,height:800});
    await page.goto("/?play");
    const fits = async () => expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(width);
    await fits();
    const sceneIds = await page.locator("#scene-choice option").evaluateAll(options => options.map(o=>o.value));
    for (const id of sceneIds) {
      await page.selectOption("#scene-choice",id);
      await page.click("#play-scene");
      await expect(page.locator("#talk-card .answer-option")).toHaveCount(4);
      await fits();
      await page.click("#leave-mission");
    }
    await page.locator("#bonus-mission-list button").first().click();
    await page.locator("#answer-options button").first().click();
    await expect(page.locator("#next-question")).toBeEnabled();
    await page.click("#leave-mission");
  }
  expect(errors).toEqual([]);
});

test("Words search launches its own practice set and never awards a map stamp",async({page})=>{
  await page.goto("/");
  await page.click('[data-view="vocabulary"]');
  await page.fill("#search-input","아메리카노");
  await page.click("#play-filter");
  await expect(page.locator("#talk-card .hero-word")).toHaveText("아메리카노");
  await page.click("#leave-mission");
  await expect(page.locator("#route-stamp-count")).toHaveText("0 / 5");
});
