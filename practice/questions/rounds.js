import { everydayMissions } from "../../everyday-korean.js";
import { catalog } from "../catalog.js";
import { prices, scenes } from "../../phrases.js";
import { particles } from "./particle.js";
import { question } from "./choices.js";
import { plays } from "../../state/activity.js";
import { reviewIds } from "../../state/review.js";
import { shuffle } from "./words.js";

const sceneWords = new Map(everydayMissions.map(mission => [mission.id,mission.wordIds]));

function exampleQuestion(type, item, example) {
  const text = item.form ? example(item) : item;
  return question(type, item, {line:text.korean, translation:text.translation});
}
function dialogue(scene, number) {
  const pairs = scene.pairs;
  const first = pairs[number % pairs.length];
  const next = pairs[(number+1) % pairs.length];
  const questions = [
    question("listen-pick", first.prompt, {role:scene.role, pool:pairs.map(p => p.prompt)}),
    question("staff-says", first.answer, {line:first.prompt.korean, heard:first.prompt.translation,
      role:scene.role, cue:first.cue, pool:pairs.map(p => p.answer)}),
    question("build", next.answer, {cue:next.cue}),
  ];
  const fares = {"coffee-order":4500, "gs25-stop":3200, "taxi-ride":12500, hongdae:32000, "mangwon-market-run":10500, pharmacy:5100};
  const price = fares[scene.id];
  if (price) {
    const options = prices.filter(p => price < 6000 ? p.amount < 9000 : p.amount >= 8000);
    questions.push(question("price", number ? shuffle(options)[0] : prices.find(p => p.amount === price)));
  } else if (scene.everyday) {
    const words = sceneWords.get(scene.id);
    questions.push(question("listen-korean", catalog.get(words[number % words.length])));
  } else questions.push(question("listen-korean", catalog.get(scene.focus)));
  questions.push(question("say-it", next.answer, {cue:next.cue}));
  return questions;
}
export function wordSet(words,example) {
  const selection = shuffle(words).slice(0,5);
  const at = index => selection[index % selection.length];
  return [question("meaning",at(0),{example:example(at(0))}),
    question("listen-korean",at(1)),question("listen-pick",at(2)),
    exampleQuestion("build",at(3),example),exampleQuestion("say-it",at(4),example)];
}

export function routeRound(mission, example) {
  const scene = scenes.find(s => s.id === mission.id);
  const n = plays(mission.id);
  if (scene) return dialogue(scene, n);
  const items = mission.wordIds.map((_,i,ids) => catalog.get(ids[(i+n)%ids.length]));
  const picker = (n + mission.id.length) % 2;
  return [
    question("meaning", items[0], {example:example(items[0])}),
    question("listen-pick", items[1]),
    question("listen-korean", items[2]),
    picker ? exampleQuestion("build", items[3], example) : question("particle", shuffle(particles)[0]),
    exampleQuestion("say-it", items[4], example)
  ];
}

export function reviewRound(mode, progress, example) {
  const ids = reviewIds(progress, mode === "warm" ? "due" : mode);
  const pool = ids.slice(0,mode === "warm" ? 3 : 6).map(id => catalog.get(id)).filter(Boolean);
  if (mode === "warm") {
    const scene = scenes[plays("warm") % scenes.length];
    const pair = scene.pairs[0];
    if (!pool.length) pool.push(pair.prompt, catalog.get(scene.focus));
    pool.push(pair.answer);
  }
  return pool.map((item,i) => {
    if (item.amount) return question("price", item);
    if (item.blank) return question("particle",item);
    if (mode === "said" || (i === pool.length-1 && !item.listenOnly && (item.tokens || item.form))) {
      return exampleQuestion("say-it",item,example);
    }
    if (item.tokens && i % 2 === 0) return question("build",item);
    if (item.form && i % 3 === 1) return question("listen-korean",item);
    return question(i % 3 === 2 ? "meaning" : "listen-pick",item);
  });
}
