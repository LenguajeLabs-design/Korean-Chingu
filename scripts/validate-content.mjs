import {strict as assert} from "node:assert";
import {readFileSync,statSync,existsSync} from "node:fs";
import {execFileSync} from "node:child_process";
import {createHash} from "node:crypto";
import {vocabulary,allWords} from "../vocabulary.js";
import {grammar} from "../grammar.js";
import {scenes, phrases, prices} from "../phrases.js";
import {routeMissions, mapChapters} from "../practice/map.js";
import {particles} from "../practice/questions/particle.js";
import {catalog} from "../practice/catalog.js";

const unique = items => assert.equal(new Set(items.map(i => i.id)).size, items.length, "Duplicate IDs");
const required = (item,keys) => {
  for (const k of keys) assert.ok(item[k], item.id + " needs " + k);
};
for (const group of [vocabulary,grammar,phrases,scenes,routeMissions,mapChapters]) unique(group);
unique([...allWords,...phrases,...prices,...particles]);
for (const item of allWords) required(item,["id","form","meaning","category","example","translation","level","romanization"]);
for (const item of grammar) required(item,["id","form","examples","category","meaning"]);
for (const item of [...phrases,...prices,...grammar.flatMap(rule => rule.examples)]) {
  required(item,["korean","translation"]);
  assert.doesNotMatch(item.korean, /[a-z]/i);
}
for (const p of phrases) {
  required(p,["id","speaker","register","review"]);
  for (const id of p.replies || []) assert.equal(catalog.get(id)?.speaker,"you",id);
}
for (const item of particles) assert.ok(item.blank.includes("___"), item.id);
for (const m of routeMissions) {
  for (const id of m.wordIds || []) assert.ok(vocabulary.some(w => w.id === id),id);
  for (const id of m.phraseIds || []) assert.ok(phrases.some(p => p.id === id),id);
  for (const q of m.questions || []) {
    if (q.focusWordId) assert.ok(catalog.has(q.focusWordId),q.focusWordId);
    assert.ok(q.choices.some(c => c.id === q.correctChoiceId));
  }
}
for (const m of mapChapters) {
  assert.equal(m.missionIds.length,m.points.length,m.id);
  assert.ok(m.points.length <= 5);
  for (const id of m.missionIds) assert.ok(routeMissions.some(r => r.id === id),id);
  for (const image of [m.image,m.image.replace(".jpg",".webp")]) assert.ok(existsSync(image),image);
}
for (const scene of scenes) {
  assert.ok(catalog.has(scene.focus),scene.focus);
  assert.equal(routeMissions.find(m => m.id === scene.id)?.phraseIds.length,scene.pairs.length*2);
}
console.log(vocabulary.length + " words, " + phrases.length + " phrases, " + prices.length + " prices and " + routeMissions.length + " missions.");
const manifest = JSON.parse(readFileSync("audio/manifest.json","utf8"));
const lines = JSON.parse(execFileSync(process.execPath,["scripts/speech-lines.mjs"],{encoding:"utf8"}));
let bytes = 0;
for (const [text,speaker] of lines) {
  const voice = speaker === "you" ? "ko-KR-InJoonNeural" : "ko-KR-SunHiNeural";
  const hash = createHash("sha256").update(voice+"\n"+text).digest("hex").slice(0,20);
  for (const speed of ["normal","slow"]) {
    const name = manifest.clips[text]?.[speed];
    assert.equal(name,hash + (speed === "slow" ? ".slow" : "") + ".mp3",text);
    const size = statSync("audio/"+name).size;
    assert.ok(size>400,name);
    bytes += size;
  }
}
assert.equal(manifest.bytes,bytes);
console.log(lines.length * 2 + " MP3s · " + (bytes/1e6).toFixed(1) + " MB.");
