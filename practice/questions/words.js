import { vocabulary } from "../../vocabulary.js";
export function shuffle(items) {
  const shuffled = [...items];
  for (let index = shuffled.length - 1; index > 0; index -= 1) {
    const swapIndex = Math.floor(Math.random() * (index + 1));
    [shuffled[index], shuffled[swapIndex]] = [shuffled[swapIndex], shuffled[index]];
  }
  return shuffled;
}

export function makeAnswerOptions(item, questionType) {
  const sameCategory = vocabulary.filter((candidate) => candidate.id !== item.id && candidate.level === item.level && candidate.category === item.category);
  const sameLevel = vocabulary.filter((candidate) => candidate.id !== item.id && candidate.level === item.level);
  const allOther = vocabulary.filter((candidate) => candidate.id !== item.id);
  const candidates = shuffle([...sameCategory, ...sameLevel, ...allOther]);
  const labelFor = (candidate) => questionType === "meaning" ? candidate.meaning : candidate.form;
  const options = [{ id: item.id, label: labelFor(item) }];
  const labels = new Set([labelFor(item).toLocaleLowerCase()]);
  for (const candidate of candidates) {
    const label = labelFor(candidate);
    const key = label.toLocaleLowerCase();
    if (labels.has(key)) continue;
    labels.add(key);
    options.push({ id: candidate.id, label });
    if (options.length === 4) break;
  }
  return shuffle(options);
}

export function findKoreanWordForm(item, sentence) {
  const conjugatedForms = {
    geotda: ["걸었어요", "걸어요", "걸으며", "걷기"],
    maepda: ["매웠어요", "매워요", "매웠", "매워"],
    dowajuda: ["도와줬어요", "도와줘요", "도와줬", "도와줘"],
    ttatteuthada: ["따뜻한", "따뜻해요", "따뜻해"],
    deuda: ["데워 주세요", "데워 먹었어요", "데워서"],
    jiyeondoeda: ["지연됐어요", "지연돼서", "지연될"],
    joyoteohada: ["조용한", "조용해요", "조용해"],
    bakkuda: ["바꿔도", "바꿔 주세요", "바꾸면"]
  };
  const verbStem = item.partOfSpeech === "verb" || item.partOfSpeech === "adjective"
    ? item.form.replace(/하다$/, "").replace(/다$/, "")
    : "";
  const forms = [...new Set([item.form, verbStem, ...(conjugatedForms[item.id] || [])])]
    .filter(Boolean)
    .sort((a, b) => b.length - a.length);
  return forms.find((form) => sentence.includes(form)) || "";
}

export function showKoreanSentence(container, sentence, item) {
  const targetWord = findKoreanWordForm(item, sentence);
  const start = targetWord ? sentence.indexOf(targetWord) : -1;
  if (start < 0) {
    container.textContent = sentence;
    return;
  }
  const highlighted = document.createElement("span");
  highlighted.className = "word-highlight";
  highlighted.lang = "ko";
  highlighted.textContent = targetWord;
  container.replaceChildren(
    document.createTextNode(sentence.slice(0, start)),
    highlighted,
    document.createTextNode(sentence.slice(start + targetWord.length))
  );
}

