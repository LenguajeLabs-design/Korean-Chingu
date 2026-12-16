import { grammar } from "../../grammar.js";

// Specify the exact marker in the source example so another valid particle
// or a word containing the same syllable doesn't become the target.
export const particles = [
  ["eun-neun",0,"저는","는","topic"], ["eun-neun",1,"저는","는","topic"],
  ["i-ga",0,"비가","가","subject"], ["i-ga",2,"고양이가","가","subject"],
  ["eul-reul",0,"책을","을","object"], ["eul-reul",2,"친구를","를","object"],
  ["e-location",0,"학교에","에","destination"], ["e-location",1,"위에","에","location of an object"],
  ["eseo",0,"도서관에서","에서","place of an action"], ["eseo",1,"역에서","에서","place of an action"]
].map(([id,n,word,answer,hint]) => {
  const pattern = grammar.find(g => g.id === id);
  const example = pattern.examples[n];
  return {id:"marker-"+id+"-"+n, ...example, answer, hint, note:pattern.connection,
    blank: example.korean.replace(word,word.slice(0,-answer.length)+"___"),
    alternatives:["은","는","이","가","을","를","에","에서"].filter(x => x !== answer)};
});
