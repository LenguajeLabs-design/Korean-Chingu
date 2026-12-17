import { test, expect } from "@playwright/test";

// Substitute the three external SDK modules only. Exercise the real Chingu
// authentication observer, sync controller, Firestore adapter and storage.
test.use({serviceWorkers:"block"});
const auth = `
let listener;
let auth;
export function getAuth() {
  auth = {currentUser: null, authStateReady:async()=>{}};
  return auth;
}
export function onAuthStateChanged(a,fn) {
  listener = fn;
  fn(a.currentUser);
  return () => { listener=null; };
}
export class GoogleAuthProvider {}
export async function signInWithPopup(a) {
  if (!navigator.userActivation.isActive) throw new Error("missing activation");
  if (window.blocked) throw {code:"auth/popup-blocked"};
  a.currentUser = {uid:"test-id",displayName:"Test learner"};
  listener(a.currentUser);
  return {user:a.currentUser};
}
export async function signOut(a) {
  a.currentUser = null;
  listener?.(null);
}
`;
const firestore = `
export function getFirestore(){return {};}
export function doc(db,...path){return path.join("/");}
export function onSnapshot(ref,fn) {window.receive = fn;return ()=>{window.receive=null;};}
export function serverTimestamp(){return 1;}
export async function runTransaction(db,fn) {
  if(window.denied) throw {code:"permission-denied"};
  const result = await fn({
    get:async ref=>({exists:()=>!!window.cloud,data:()=>window.cloud}),
    set:(ref,doc)=>{window.cloud=doc;window.userPath=ref;}
  });
  return result;
}
`;

test.beforeEach(async ({page})=>{
  await page.route("https://www.gstatic.com/firebasejs/**",route=>{
    const file = route.request().url().split("/").at(-1);
    const modules = {"firebase-app.js":"export function getApps(){return [];} export function initializeApp(){return {};}",
      "firebase-auth.js":auth,"firebase-firestore.js":firestore};
    return route.fulfill({body:modules[file],contentType:"application/javascript",headers:{"access-control-allow-origin":"*"}});
  });
  await page.goto("/?play");
  await page.waitForSelector("#play-scene");
});

test("popup retry, cloud confirmation, bookmark merge and disconnect",async({page})=>{
  await page.evaluate(()=>{window.blocked=true;window.denied=true;});
  await page.click("#sync-button");
  await page.click("#sync-connect");
  await expect(page.locator("#google-note")).toContainText("blocked");
  await page.evaluate(()=>window.blocked=false);
  await page.click("#sync-connect");
  await expect(page.locator("#sync-status-title")).toHaveText("Sync paused");
  await expect(page.locator("#sync-button-label")).toHaveText("Paused");
  await page.evaluate(()=>window.denied=false);
  await page.click("#sync-now");
  await expect(page.locator("#sync-status-title")).toHaveText("Synced just now");
  await expect(page.locator("#sync-button-label")).toHaveText("On");
  expect(await page.evaluate(()=>window.userPath)).toBe("users/test-id/progress/main");
  await page.evaluate(()=>window.receive({exists:()=>true,data:()=>({progress:{
    routeStamps:["seongsu"],saved:{vocabulary:{mul:{saved:true,updatedAt:20}}}
  }})}));
  await page.click("#close-sync");
  await expect(page.locator("#route-stamp-count")).toHaveText("1 / 5");
  await page.click('[data-view="vocabulary"]');
  await expect(page.locator("#saved-count")).toHaveText("1");
  await page.click('[data-save="gimbap"]');
  await expect.poll(()=>page.evaluate(()=>window.cloud.progress.saved.vocabulary.gimbap?.saved)).toBe(true);
  await page.click("#sync-button");
  await page.click("#sync-sign-out");
  await expect(page.locator("#sync-offline-panel")).toBeVisible();
  await expect(page.locator("#saved-count")).toHaveText("2");
});

test("another Google account cannot read or receive the previous learner’s progress", async({page})=>{
  await page.evaluate(()=>localStorage.setItem("korean-chingu-sync-owner-v1","different-owner"));
  await page.click("#sync-button");
  await page.click("#sync-connect");
  await expect(page.locator("#google-note")).toContainText("previously used");
  expect(await page.evaluate(()=>Boolean(window.cloud || window.receive))).toBe(false);
});
