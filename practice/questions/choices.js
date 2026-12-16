import { shuffle } from "./words.js";
import { korean, meaning } from "../catalog.js";
import { vocabulary } from "../../vocabulary.js";
import { phrases, prices } from "../../phrases.js";

const labels = {
  meaning: ["Word", "What does it mean?"],
  "listen-pick": ["Listen", "What did you hear?"],
  "listen-korean": ["Listen", "Which Korean word did you hear?"],
  "staff-says": ["Reply", "How would you respond?"],
  price: ["Price", "How much did you hear?"],
  particle: ["Grammar", "Which particle fits?"],
  build: ["Build", "Put the words in order."],
  "say-it": ["Speak", "Say it out loud."]
};

function distractors(item, pool, label) {
  const choices = new Set([label(item)]);
  for (const other of pool) {
    choices.add(label(other));
    if (choices.size === 4) break;
  }
  return shuffle([...choices]);
}

export function question(type, item, extra = {}) {
  const [stage, title] = labels[type];
  const base = {type, item, title, stage, line: korean(item), translation: meaning(item), ...extra};
  if (type === "build" || type === "say-it") return base;
  if (type === "particle") return {...base, answer:item.answer, options:shuffle([item.answer,...shuffle(item.alternatives).slice(0,3)]),
    ko:true, cue:"Use the marker for the " + item.hint + "."};
  if (type === "price") {
    const near = prices.slice().sort((a,b) => Math.abs(a.amount - item.amount) - Math.abs(b.amount - item.amount)).slice(0,9);
    return {...base, answer:item.translation, options:distractors(item, shuffle(near), meaning)};
  }
  const ko = type === "listen-korean" || type === "staff-says";
  const label = ko ? korean : meaning;
  let pool;
  if (item.form) {
    // For listening, favor similar length, initial consonant or ending.
    const score = w => Number(w.form.length === item.form.length) +
      2*Number(w.form.at(-1) === item.form.at(-1)) + 2*Number(Math.floor((w.form.charCodeAt(0)-44032)/588) === Math.floor((item.form.charCodeAt(0)-44032)/588));
    pool = shuffle(vocabulary).sort((a,b) => ko ? score(b)-score(a) : Number(b.category===item.category)-Number(a.category===item.category));
  } else {
    pool = [...shuffle(base.pool || []), ...shuffle(phrases.filter(p => p.speaker === item.speaker))];
  }
  return {...base, ko, answer:label(item), options:distractors(item, pool, label)};
}
