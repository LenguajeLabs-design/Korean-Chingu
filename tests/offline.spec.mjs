import { test, expect } from "@playwright/test";
test("old progress and offline play survive reload", async ({page,context}) => {
  const errors = [];
  page.on("pageerror", e => errors.push(e.message));
  await page.goto("/");
  expect(errors).toEqual([]);
  await expect(page.locator("#offline-label")).toContainText("Offline-ready");
  await page.evaluate(() => {
    localStorage.setItem("korean-chingu-route-stamps-v1", '["seongsu"]');
    localStorage.setItem("korean-chingu-saved-words-v1", '["mul"]');
  });
  await context.setOffline(true);
  await page.reload();
  await page.click('[data-view="vocabulary"]');
  await expect(page.locator('#saved-count')).toHaveText("1");
  await page.click('[data-view="practice"]');
  await expect(page.locator('#route-stamp-count')).toHaveText("1 / 5");
  await page.click('[data-mission-id="yeouido"]');
  await page.locator("#talk-card .answer-option").first().click();
  await page.reload();
  await expect(page.locator("#grammar-list article").first()).toBeVisible();
  expect(await page.evaluate(() => Object.keys(JSON.parse(localStorage.getItem("korean-chingu-word-progress-v1"))))).toHaveLength(1);
  expect(errors).toEqual([]);
});
