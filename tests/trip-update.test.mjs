import {test} from "node:test";
import assert from "node:assert/strict";
import {phrases, prices, scenes} from "../phrases.js";
import {travelWords} from "../travel-words.js";
import {vocabulary, allWords} from "../vocabulary.js";
import {mergeProgressSnapshots} from "../sync.js";
import {readFileSync} from "node:fs";

test("the original dialogue IDs retain their role and the additions come last", () => {
  const at = id => phrases.find(p => p.id === id)?.korean;
  assert.equal(at("subway-reroute-2"), "2호선으로 갈아타실 수 있습니다.");
  assert.equal(at("hongdae-1-you"), "삼겹살 2인분 주세요.");
  assert.equal(at("hongdae-5-you"), "소주 한 병이랑 콜라 하나 주세요.");
  assert.equal(at("hongdae-9"), "네, 부르셨어요?");
  assert.equal(at("hongdae-11"), "공깃밥 몇 개 드릴까요?");
  assert.equal(at("hongdae-13"), "물은 셀프예요.");
  assert.equal(at("hongdae-13-you"), "네, 감사합니다.");
  assert.equal(at("mangwon-market-run-12"), "현금이나 계좌이체만 돼요.");
  assert.equal(at("mangwon-market-run-12-you"), "계좌이체 돼요? 계좌번호 알려 주세요.");
  assert.equal(at("taxi-ride-9"), "여기서 유턴할까요?");
  assert.equal(at("seongsu-10-you"), "3주 정도 있을 거예요.");
  assert.equal(scenes.find(s => s.id === "seongsu").pairs[10].cue, "Say about three weeks.");
  for (const price of prices) {
    assert.doesNotMatch(price.korean, /만[가-힣]|  /);
    if (price.amount > 10000 && price.amount % 10000) assert.match(price.korean,/만 [가-힣]/);
  }
});

test("travel deck has 200 distinct examples and covers all five sets", () => {
  assert.equal(travelWords.length,200);
  assert.equal(new Set(travelWords.map(w => w.example)).size,200);
  assert.equal(new Set(vocabulary.map(w => w.form)).size,vocabulary.length);
  assert.equal(travelWords.filter(w=>w.category==="Work & study").length,0);
  const examples = new Map(vocabulary.map(w=>[w.form,w.example]));
  for (const form of ["체크인","체크아웃","짐 보관","조식","와이파이","프런트","객실","연장",
    "KTX","왕복","편도","좌석","출발","도착","막차","첫차","입장료","매표소","운영 시간",
    "휴관일","전망대","기념품","춥다","미세먼지","눈이 오다","대박","진짜요?","그러니까요","아쉽다",
    "신기하다","배달","찜질방","계좌이체","영수증","환불","교환"]) assert.ok(examples.has(form),form);
  assert.equal(examples.get("목"),"목이 아파요.");
  assert.equal(examples.get("머리"),"머리가 아파요.");
  assert.equal(examples.get("눈"),"눈이 아파요.");
  assert.equal(examples.get("처방전"),"처방전 여기 있어요.");
  assert.equal(travelWords.find(w => w.id === "travel-sinhodeung-ap").form,"신호등");
});

test("retired cards keep their own saves and review history", () => {
  const id = "travel-gyosil";
  assert.equal(vocabulary.some(w=>w.id === id),false);
  assert.equal(allWords.find(w=>w.id===id).form,"교실");
  const data = {saved:{vocabulary:{[id]:{saved:true,updatedAt:91}}},wordProgress:{[id]:{devices:{phone:{attempts:3,misses:1,lastPracticedAt:97}}}}};
  const result = mergeProgressSnapshots(data,{});
  assert.equal(result.saved.vocabulary[id].saved,true);
  assert.equal(result.wordProgress[id].devices.phone.attempts,3);
  assert.deepEqual(Object.keys(result.wordProgress),[id]);
});

test("installed app opens directly to Play",()=>{
  const manifest = JSON.parse(readFileSync("manifest.webmanifest","utf8"));
  assert.equal(manifest.start_url,"./?play");
});
