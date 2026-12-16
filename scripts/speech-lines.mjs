import { allWords as vocabulary } from "../vocabulary.js";
import { grammar } from "../grammar.js";
import { freddieGrammarExamples, freddieVocabularyExamples } from "../freddie-examples.js";
import { examRounds } from "../exam-rounds.js";
import { phrases, prices } from "../phrases.js";

const lines = new Map();
function add(text, speaker = "you") {
  if (text && (/[가-힣]/.test(text) || text === "KTX") && !lines.has(text)) lines.set(text, speaker);
}
for (const phrase of phrases) add(phrase.korean, phrase.speaker);
for (const price of prices) add(price.korean, "staff");
for (const word of vocabulary) add(word.form);
for (const word of vocabulary) add(word.example);
for (const pattern of grammar) for (const example of pattern.examples) add(example.korean);
for (const example of [...Object.values(freddieGrammarExamples), ...Object.values(freddieVocabularyExamples)]) add(example.korean);
for (const round of Object.values(examRounds)) for (const question of round) {
  add(question.passage || question.chartTitle);
  for (const line of (question.passage || "").split("\n")) add(line.replace(/^.*?: /, ""));
  for (const choice of question.choices) add(choice.text);
}
console.log(JSON.stringify([...lines]));
