import { everydayScenes } from "./everyday-korean.js";
import { continuations } from "./city-lines.js";
// Every dialogue is a set of listening prompts and replies, paired by intent.
// English cues make multiple perfectly polite replies distinguishable.
export const scenes = [
  ["coffee-order", "Seongsu café", "Order an iced drink before studying.", "Barista", "keopi", [
    ["드시고 가세요?", "Will you be having it here?", "You’re taking it with you.", "포장해 주세요.", "To go, please."],
    ["뭘로 드릴까요?", "What can I get you?", "Order one iced Americano.", "아이스 아메리카노 한 잔 주세요.", "One iced Americano, please."],
    ["시럽 넣어 드릴까요?", "Would you like syrup?", "Ask for just a little.", "시럽은 조금만 넣어 주세요.", "Just a little syrup, please."],
    ["따뜻하게 드릴까요?", "Would you like that hot?", "You’d prefer it iced.", "아니요, 아이스로 주세요.", "No, iced, please."],
    ["진동벨이 울리면 오세요.", "Come up when the buzzer goes off.", "Acknowledge the instructions.", "네, 알겠습니다.", "Okay, got it."],
    ["또 필요한 거 있으세요?", "Do you need anything else?", "Ask for the Wi-Fi password.", "와이파이 비밀번호가 뭐예요?", "What’s the Wi-Fi password?"]
  ]],
  ["gs25-stop", "GS25", "Get a snack on the way to class.", "Cashier", "bongtu", [
    ["봉투 필요하세요?", "Do you need a bag?", "You’ve brought your own bag.", "아니요, 괜찮아요.", "No, I’m fine, thanks."],
    ["데워 드릴까요?", "Shall I heat it up?", "Ask them to heat the gimbap.", "네, 김밥 좀 데워 주세요.", "Yes, please heat the gimbap."],
    ["영수증 드릴까요?", "Would you like the receipt?", "Decline the receipt.", "영수증은 버려 주세요.", "Please throw away the receipt."],
    ["어떻게 결제하시겠어요?", "How would you like to pay?", "Use your card.", "카드로 계산할게요.", "I’ll pay by card."],
    ["하나 더 가져오세요.", "Bring one more.", "Check whether it’s a two-for-one offer.", "이거 하나 사면 하나 더 줘요?", "Do I get another one if I buy this?"],
    ["포인트 적립하세요?", "Do you collect points?", "Skip the points today.", "오늘은 적립 안 할게요.", "I’ll skip the points today."]
  ]],
  ["taxi-ride", "Taxi to COEX", "Give directions and pay the fare.", "Driver", "gisanim", [
    ["어디로 가세요?", "Where are you headed?", "Tell the driver to take you to COEX.", "코엑스까지 가 주세요.", "Please take me to COEX."],
    ["어디에 세워 드릴까요?", "Where shall I stop?", "Right here is good.", "기사님, 여기서 세워 주세요.", "Please stop here, driver."],
    ["지금 길이 많이 막혀요.", "Traffic is really heavy right now.", "Ask how long the ride will take.", "얼마나 걸릴까요?", "How long will it take?"],
    ["주소 좀 보여 주시겠어요?", "Could you show me the address?", "Show the driver your screen.", "네, 여기 주소가 있어요.", "Yes, here’s the address."],
    ["큰길로 갈까요?", "Shall we take the main road?", "Ask for the quickest route.", "가장 빠른 길로 가 주세요.", "Please take the fastest route."],
    ["다 왔습니다.", "We’ve arrived.", "Check if you can pay by card.", "카드로 내도 돼요?", "Can I pay by card?"]
  ]],
  ["seongsu", "Old friends", "Catch up near Seoul Forest.", "Friend", "anbu", [
    ["정말 오랜만이에요!", "It’s been so long!", "Ask how they’ve been.", "그동안 잘 지냈어요?", "Have you been well?"],
    ["한국에 처음 오셨어요?", "Is this your first time in Korea?", "You’ve lived in Korea before.", "예전에 한국에서 살았어요.", "I used to live in Korea."],
    ["한국어를 아직 잘하시네요!", "Your Korean is still so good!", "Explain that you’re a bit rusty.", "한국어를 좀 잊어버렸어요.", "I’ve forgotten some of my Korean."],
    ["요즘 어떻게 지내세요?", "What have you been up to?", "You’ve started studying again.", "요즘 한국어를 다시 공부해요.", "I’m studying Korean again these days."],
    ["주말에 시간 있어요?", "Are you free this weekend?", "Suggest a walk in Seoul Forest.", "서울숲에서 같이 걸을까요?", "Shall we walk in Seoul Forest together?"],
    ["다음에 또 봐요.", "Let’s meet again.", "Promise to get in touch.", "제가 먼저 연락할게요.", "I’ll reach out first."]
  ]],
  ["hongdae", "BBQ night", "Get a table and share dinner.", "Server", "menyu", [
    ["몇 분이세요?", "How many people?", "There are two of you.", "두 명이요.", "Two people."],
    ["주문하시겠어요?", "Are you ready to order?", "Order pork belly for two.", "삼겹살 2인분 주세요.", "Two portions of pork belly, please."],
    ["매운 거 잘 드세요?", "Can you eat spicy food?", "Ask for less heat.", "덜 맵게 해 주세요.", "Please make it less spicy."],
    ["같이 계산하시겠어요?", "Will you pay together?", "You’d like separate checks.", "따로 계산해 주세요.", "Separate checks, please."],
    ["더 드릴까요?", "Would you like more?", "Ask for more lettuce.", "상추 좀 더 주세요.", "More lettuce, please."]
  ]],
  ["subway-reroute", "Subway", "Follow an announcement and change lines.", "Announcement", "hwanseung", [
    ["이번 역은 시청역입니다.", "This stop is City Hall.", "Tell a friend you’re getting off here.", "저는 여기서 내릴게요.", "I’ll get off here."],
    ["내리실 문은 오른쪽입니다.", "The doors open on the right.", "Tell your friend which side to use.", "오른쪽으로 내리면 돼요.", "You can get off on the right."],
    ["2호선으로 갈아타실 수 있습니다.", "You can transfer to Line 2.", "Ask a passenger where to change.", "어디서 갈아타야 돼요?", "Where should I transfer?"],
    ["열차가 지연되고 있습니다.", "The train is delayed.", "Let a friend know you’ll be late.", "조금 늦을 것 같아요.", "I think I’ll be a little late."]
  ]],
  ["mangwon-market-run", "Market prices", "Count fruit and ask for a discount.", "Vendor", "sada", [
    ["몇 개 드릴까요?", "How many would you like?", "Order three apples.", "사과 세 개 주세요.", "Three apples, please."],
    ["한 병에 이천 원이에요.", "It’s two thousand won per bottle.", "Ask for two bottles of water.", "물 두 병 주세요.", "Two bottles of water, please."],
    ["이건 한 팩에 만 원이에요.", "This is ten thousand won a pack.", "Ask for a small discount.", "조금만 깎아 주세요.", "Could you lower the price a little?"],
    ["다른 것도 보실래요?", "Would you like to see anything else?", "Ask the price of the strawberries.", "이 딸기는 얼마예요?", "How much are these strawberries?"]
  ]],
  ["pharmacy", "Pharmacy & help", "Ask for help near your hotel.", "Pharmacist", "yakguk", [
    ["어디가 불편하세요?", "What’s bothering you?", "Tell them you have a sore throat.", "목이 많이 아파요.", "My throat really hurts."],
    ["언제부터 아프셨어요?", "When did it start hurting?", "It started last night.", "어젯밤부터 아팠어요.", "It’s hurt since last night."],
    ["알레르기가 있으세요?", "Do you have any allergies?", "Ask them to repeat the question.", "한 번만 더 말씀해 주세요.", "Please say that one more time."],
    ["설명해 드릴게요.", "I’ll explain.", "Ask them to speak slowly.", "천천히 말씀해 주세요.", "Please speak slowly."]
  ]],
  ["coworker-school", "Staff room", "Chat between classes.", "Colleague", "sueop", [
    ["오늘 수업 어땠어요?", "How was class today?", "Say the students asked lots of questions.", "학생들이 질문을 많이 했어요.", "The students asked lots of questions."],
    ["점심 같이 드실래요?", "Want to have lunch together?", "Suggest going after class.", "수업 끝나고 같이 가요.", "Let’s go together after class."],
    ["지금 바쁘세요?", "Are you busy right now?", "You’re preparing tomorrow’s class.", "내일 수업을 준비하고 있어요.", "I’m preparing tomorrow’s class."],
    ["회의가 몇 시예요?", "What time is the meeting?", "It starts at three.", "세 시에 시작해요.", "It starts at three."]
  ]],
  ["family-catchup", "Call home", "Tell your family about Seoul.", "Family", "gajok", [
    ["서울은 어때요?", "How’s Seoul?", "Tell them it’s changed a lot.", "예전보다 많이 달라졌어요.", "It’s changed a lot since then."],
    ["밥은 잘 챙겨 먹어요?", "Are you eating properly?", "Say you had dinner with friends.", "친구들과 저녁을 먹었어요.", "I ate dinner with friends."],
    ["주말에는 뭐 할 거예요?", "What are you doing this weekend?", "You’re heading to Suwon.", "수원에 다녀올 거예요.", "I’m taking a trip to Suwon."],
    ["언제 다시 전화할 거예요?", "When will you call again?", "Promise a call tomorrow night.", "내일 저녁에 전화할게요.", "I’ll call tomorrow evening."]
  ]],
  ...everydayScenes
].map(([id, title, description, role, focus, rows]) => ({
  id, title, description, role, focus, review: true, everyday: everydayScenes.some(([key])=>key===id),
  pairs: [...rows,...(continuations[id] || [])].map(([line, meaning, cue, reply, translation, style], index) => {
    const key = id + "-" + index;
    const answer = {id: key + "-you", korean: reply, translation, speaker: "you", register: style || (/습니다[.!?]?$/.test(reply) ? "formal" : "polite"), tokens: reply.split(" "), review: true};
    const speaker = role === "Announcement" ? "announcement" : "staff";
    return { cue, answer, prompt: {id: key, korean: line, translation: meaning, speaker, listenOnly: true,
      register: style || (speaker === "announcement" || /[습입]니다[.!?]?$/.test(line) ? "formal" : "polite"), replies: [answer.id], review: true} };
  })
}));
export const phrases = scenes.flatMap(scene => scene.pairs.flatMap(pair => [pair.prompt, pair.answer]));
const digits = "영일이삼사오육칠팔구";
const units = ["", "십", "백", "천", "만"];
export function won(amount) {
  return String(amount).split("").reverse().map((d,i) => Number(d) ?
    (d === "1" && i ? "" : digits[d]) + units[i] : "").reverse().join("").replace(/만(?=.)/, "만 ") + " 원";
}
export const prices = [1500,2100,2500,3200,3800,4100,4500,4800,5100,5500,5800,6200,6500,7500,8100,8500,9000,9500,10000,10500,12000,12500,13200,14500,15000,15500,16000,17500,18000,18500,22000,24000,25000,28000,32000,35000,38000,42000,48000,55000].map(amount =>
  ({id: "won-" + amount, amount, korean: won(amount), translation: "₩" + amount.toLocaleString("en-US"), speaker: "staff", review: true}));
