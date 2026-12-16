import {test, expect} from "@playwright/test";

test("Play banner starts the real download, pauses and resumes in Offline setup", async ({page})=>{
  await page.goto("/?play");
  const banner = page.locator("#play-audio-download");
  await expect(banner).toContainText(/Download audio \(\d+ MB\)/);
  await expect(banner).toContainText("Wi-Fi recommended");
  await banner.click();
  await expect.poll(()=>page.locator("#audio-progress").evaluate(el=>el.value)).toBeGreaterThan(0);
  await banner.click();
  await expect(banner).toContainText("Resume audio download");
  await page.click("#install-button");
  const dialogButton = page.locator("#audio-download");
  await expect(dialogButton).toHaveText("Resume download");
  await dialogButton.click();
  await expect(banner).toContainText("Pause audio download");
  await dialogButton.click();
  await expect(dialogButton).toHaveText("Resume download");
  await page.click("#close-install");
  await page.reload();
  await expect(banner).toContainText("Resume audio download");
});

test("saved cards remain accessible and revised examples work offline",async({page,context})=>{
  await page.goto("/?play");
  await expect(page.locator("#offline-label")).toContainText("Offline-ready");
  await page.evaluate(()=>localStorage.setItem("korean-chingu-saved-words-v1",'["travel-gyosil"]'));
  await context.setOffline(true);
  await page.reload();
  await page.click('[data-view="vocabulary"]');
  await expect(page.locator('[data-open="travel-gyosil"]')).toHaveCount(0);
  await page.click("#saved-toggle");
  await page.click('[data-open="travel-gyosil"]');
  await expect(page.locator("#word-form")).toHaveText("교실");
  await page.click("#close-word");
  await page.click("#saved-toggle");
  await page.fill("#search-input","머리");
  await page.click('[data-open="travel-meori"]');
  await expect(page.locator("#word-example")).toHaveText("머리가 아파요.");
});

test("existing home-screen shortcuts also open Play", async ({page})=>{
  await page.addInitScript(()=>Object.defineProperty(navigator,"standalone",{value:true}));
  await page.goto("/");
  await expect(page.locator("#play-scene")).toBeVisible();
});
