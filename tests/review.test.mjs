import {similarity} from "../ui/pronunciation.js";
import {test} from "node:test";
import assert from "node:assert/strict";
import {mergeProgressSnapshots, aggregateWordDeviceRecords} from "../sync.js";
import {migrate,schedule,reviewIds} from "../state/review.js";
import {won} from "../phrases.js";
import {routeRound,reviewRound} from "../practice/questions/rounds.js";
import {routeMissions} from "../practice/map.js";
const day = 86400000;
test("Leitner steps, reset, and legacy migration",() => {
  let record = {attempts:4,needsPractice:true,lastPracticedAt:300};
  assert.equal(migrate(record).due,0);
  assert.equal(migrate({...record,needsPractice:false}).box,2);
  for (const n of [1,3,7,16,16]) {
    record = schedule(record,"good",300);
    assert.equal(record.due,300+n*day);
  }
  assert.equal(schedule(record,"hard",400).due,400+day);
  assert.equal(schedule(record,"again",400).due,400);
  assert.deepEqual(reviewIds({x:{attempts:1,...record}},"due",300+16*day),["x"]);
});
test("cross-device answers are additive and repeated sync is idempotent",() => {
  const a = {version:1,routeStamps:["seongsu"],wordProgress:{mul:{devices:{a:{lastPracticedAt:10,attempts:2,misses:2,needsPractice:true}}}}};
  const b = {version:1,routeStamps:["yeouido"],wordProgress:{mul:{devices:{b:{lastPracticedAt:12,attempts:1,correct:1,box:1,due:42,saidAt:12}}}}};
  const merged = mergeProgressSnapshots(a,b);
  const progress = aggregateWordDeviceRecords(merged.wordProgress.mul.devices);
  assert.deepEqual(merged.routeStamps,["seongsu","yeouido"]);
  assert.equal(progress.attempts,3);
  assert.equal(progress.misses,2);
  assert.equal(progress.saidAt,12);
  assert.equal(progress.due,42);
  assert.deepEqual(mergeProgressSnapshots(merged,merged),merged);
  assert.deepEqual(mergeProgressSnapshots(b,a),merged);
});
test("Korean price units",() => {
  assert.equal(won(12500),"만 이천오백 원");
  assert.equal(won(10000),"만 원");
  assert.equal(won(12000),"만 이천 원");
  assert.equal(won(25000),"이만 오천 원");
  assert.equal(won(30000),"삼만 원");
  assert.equal(won(2100),"이천백 원");
});
test("all route recipes have valid prompts, unique choices and a speaking finish",() => {
  const example = item => ({korean:item.example,translation:item.translation});
  for (const mission of routeMissions.filter(m => m.wordIds)) {
    const steps = routeRound(mission,example);
    assert.equal(steps.length,5);
    assert.equal(steps.at(-1).type,"say-it");
    for (const step of steps) {
      assert.ok(step.line && step.translation);
      if (step.options) {
        assert.equal(new Set(step.options).size,4);
        assert.ok(step.options.includes(step.answer));
      }
    }
  }
  assert.equal(reviewRound("warm",{},example).at(-1).type,"say-it");
});

test("on-device transcript comparison ignores punctuation and separates jamo", () => {
  assert.equal(similarity("여기요!", "여 기 요"),1);
  assert.equal(similarity("안녕하세요", ""),0);
  assert.ok(similarity("한 잔 주세요.", "한 장 주세요") > .85);
});
