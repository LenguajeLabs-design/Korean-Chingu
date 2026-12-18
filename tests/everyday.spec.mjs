import {test, expect} from "@playwright/test";
import {scenes} from "../phrases.js";

test("Freddie’s day plays offline, earns a separate stamp and continues to school",async ({page,context}) => {
  const errors = [];
  page.on("pageerror", e => errors.push(e.message));
  await page.goto("/?play=freddie");
  await expect(page.locator("#everyday-group")).toHaveAttribute("aria-pressed","true");
  await expect(page.locator("#offline-label")).toContainText("Offline-ready");
  await expect(page.locator("#scene-choice")).toHaveValue("life-in-china");
  await context.setOffline(true);
  await page.click("#play-scene");
  const card = page.locator("#talk-card");
  const next = card.locator(".next-question-button");
  await card.getByText("Where do you live these days?",{exact:true}).click();
  await next.click();
  await card.getByText("지금은 중국에 살아요.",{exact:true}).click();
  await next.click();
  for (const word of ["이제는","많이","익숙해졌어요."]) {
    await card.locator(".chip-bank").getByText(word,{exact:true}).click();
  }
  await next.click();
  await card.getByText("Continue →").click();
  await card.getByRole("button",{name:"중국",exact:true}).click();
  await next.click();
  await next.click();
  await card.getByText("Good",{exact:true}).click();
  await next.click();
  await expect(page.locator("#results-score")).toContainText("4 of 4 correct");
  await expect(page.locator("#results-stamp-name")).toHaveText("Life in China");
  await expect(page.locator("#play-again")).toContainText("Next conversation");
  await page.click("#play-again");
  await expect(page.locator("#mission-question-title")).toHaveText("International school");
  await page.click("#leave-mission");
  await page.reload();
  await expect(page.locator("#scene-caption")).toContainText("1/6 stamps");
  await expect(page.locator("#route-stamp-count")).toHaveText("0 / 5");
  await page.click("#book-open");
  await page.fill("#phrase-search","apps for teachers");
  await expect(page.locator("#book-list")).toContainText("인공지능으로 선생님들을 위한 앱을 만들어요.");
  expect(errors).toEqual([]);
});

test("all six conversations are available on a small phone, outside Seoul and exams",async ({page}) => {
  await page.setViewportSize({width:320,height:720});
  await page.goto("/?play");
  await page.click("#everyday-group");
  const choice = page.locator("#scene-choice");
  await expect(choice.locator("option")).toHaveCount(6);
  for (const scene of scenes.filter(s => s.everyday)) {
    await expect(page.locator("#bonus-mission-list")).not.toContainText(scene.title);
    await choice.selectOption(scene.id);
    await page.click("#play-scene");
    await expect(page.locator("#mission-question-title")).toHaveText(scene.title);
    await expect(page.locator("#talk-card .answer-option")).toHaveCount(4);
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(320);
    await page.click("#leave-mission");
  }
  await page.reload();
  await expect(choice).toHaveValue("ai-study");
  await page.click("#seoul-group");
  await expect(choice.locator("option")).toHaveCount(10);
});
