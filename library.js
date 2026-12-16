import { freddieGrammarExamples, freddieVocabularyExamples } from "./freddie-examples.js";
export function searchableText(item, mode) {
  if (mode === "vocabulary") {
    const personalExample = freddieVocabularyExamples[item.id];
    return [item.form, item.romanization, item.meaning, item.partOfSpeech, item.category, item.example, item.translation, personalExample?.korean, personalExample?.translation, item.note, item.searchTerms]
      .join(" ").normalize("NFKC").toLocaleLowerCase();
  }
  const exampleText = (item.examples || []).flatMap((example) => [example.korean, example.translation]);
  const personalExample = freddieGrammarExamples[item.id];
  return [item.form, item.meaning, item.category, item.connection, ...exampleText, personalExample?.korean, personalExample?.translation, item.note, item.searchTerms]
    .join(" ").normalize("NFKC").toLocaleLowerCase();
}

