import { allWords as vocabulary } from "../vocabulary.js";
import { phrases, prices } from "../phrases.js";
import { particles } from "./questions/particle.js";

export const catalog = new Map([...vocabulary, ...phrases, ...prices, ...particles].map(item => [item.id,item]));
export const korean = item => item.form || item.korean;
export const meaning = item => item.meaning || item.translation;
