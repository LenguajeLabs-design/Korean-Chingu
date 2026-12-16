// Retired cards stay available to people who saved or practiced them before the travel update.
const rows = [
  // Work & study
  ["travel-gyosil", "교실", "gyosil", "classroom", "Work & study", 1, "교실에서 만나요.", "Let’s meet at the classroom."],
  ["travel-gyomusil", "교무실", "gyomusil", "teachers’ office", "Work & study", 1, "교무실에서 만나요.", "Let’s meet at the teachers’ office."],
  ["travel-undongjang", "운동장", "undongjang", "playing field", "Work & study", 1, "운동장에서 만나요.", "Let’s meet at the playing field."],
  ["travel-gangdang", "강당", "gangdang", "auditorium", "Work & study", 1, "강당에서 만나요.", "Let’s meet at the auditorium."],
  ["travel-sikdang", "식당", "sikdang", "restaurant", "Work & study", 1, "식당에서 만나요.", "Let’s meet at the restaurant."],
  ["travel-kape", "카페", "kape", "café", "Work & study", 1, "카페에서 만나요.", "Let’s meet at the café."],
  ["travel-samusil", "사무실", "samusil", "office", "Work & study", 1, "사무실에서 만나요.", "Let’s meet at the office."],
  ["travel-hoeuisil", "회의실", "hoeuisil", "meeting room", "Work & study", 1, "회의실에서 만나요.", "Let’s meet at the meeting room."],
  ["travel-hagwon", "학원", "hagwon", "academy", "Work & study", 1, "학원에서 만나요.", "Let’s meet at the academy."],
  ["travel-hoesa", "회사", "hoesa", "workplace", "Work & study", 1, "회사에서 만나요.", "Let’s meet at the workplace."],
  ["travel-hoeui", "회의", "hoeui", "meeting", "Work & study", 2, "회의 준비 다 됐어요?", "Is everything ready for the meeting?"],
  ["travel-balpyo", "발표", "balpyo", "presentation", "Work & study", 2, "발표 준비 다 됐어요?", "Is everything ready for the presentation?"],
  ["travel-myeonjeop", "면접", "myeonjeop", "interview", "Work & study", 2, "면접 준비 다 됐어요?", "Is everything ready for the interview?"],
  ["travel-haengsa", "행사", "haengsa", "event", "Work & study", 2, "행사 준비 다 됐어요?", "Is everything ready for the event?"],
  ["travel-yeohaeng", "여행", "yeohaeng", "trip", "Work & study", 2, "여행 준비 다 됐어요?", "Is everything ready for the trip?"],
  ["travel-sopung", "소풍", "sopung", "school outing", "Work & study", 2, "소풍 준비 다 됐어요?", "Is everything ready for the school outing?"],
  ["travel-joreopsik", "졸업식", "joreopsik", "graduation ceremony", "Work & study", 2, "졸업식 준비 다 됐어요?", "Is everything ready for the graduation ceremony?"],
  ["travel-iphaksik", "입학식", "iphaksik", "entrance ceremony", "Work & study", 2, "입학식 준비 다 됐어요?", "Is everything ready for the entrance ceremony?"],
  ["travel-gongyeon", "공연", "gongyeon", "performance", "Work & study", 2, "공연 준비 다 됐어요?", "Is everything ready for the performance?"],
  ["travel-chukje", "축제", "chukje", "festival", "Work & study", 2, "축제 준비 다 됐어요?", "Is everything ready for the festival?"],
  ["travel-yeonpil", "연필", "yeonpil", "pencil", "Work & study", 1, "연필 좀 빌려줄래요?", "Could you lend me your pencil?"],
  ["travel-bolpen", "볼펜", "bolpen", "pen", "Work & study", 1, "볼펜 좀 빌려줄래요?", "Could you lend me your pen?"],
  ["travel-noteu", "노트", "noteu", "notebook", "Work & study", 1, "노트 좀 빌려줄래요?", "Could you lend me your notebook?"],
  ["travel-jongi", "종이", "jongi", "paper", "Work & study", 1, "종이 좀 빌려줄래요?", "Could you lend me your paper?"],
  ["travel-gawi", "가위", "gawi", "scissors", "Work & study", 1, "가위 좀 빌려줄래요?", "Could you lend me your scissors?"],
  ["travel-sajeon", "사전", "sajeon", "dictionary", "Work & study", 1, "사전 좀 빌려줄래요?", "Could you lend me your dictionary?"],
  ["travel-gyogwaseo", "교과서", "gyogwaseo", "textbook", "Work & study", 1, "교과서 좀 빌려줄래요?", "Could you lend me your textbook?"],
  ["travel-jiugae", "지우개", "jiugae", "eraser", "Work & study", 1, "지우개 좀 빌려줄래요?", "Could you lend me your eraser?"],
  ["travel-noteubuk", "노트북", "noteubuk", "laptop", "Work & study", 1, "노트북 좀 빌려줄래요?", "Could you lend me your laptop?"],
  ["travel-hyudaepon", "휴대폰", "hyudaepon", "mobile phone", "Work & study", 1, "휴대폰 좀 빌려줄래요?", "Could you lend me your mobile phone?"],
];

export const previousWords = rows.map(([id, form, romanization, meaning, category, level, example, translation, partOfSpeech = "noun", note = ""]) => ({
  id, form, romanization, meaning, category, level, example, translation, partOfSpeech, note, review: true
}));
