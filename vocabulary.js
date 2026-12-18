import { everydayWords } from "./everyday-korean.js";
import { previousWords } from "./previous-words.js";
import { travelWords } from "./travel-words.js";
export const vocabulary = [
  {
    id: "gimbap", form: "김밥", romanization: "gimbap", meaning: "Seaweed rice roll", partOfSpeech: "noun", level: 1, category: "Food & drink",
    example: "김밥 한 줄 주세요.", translation: "One roll of gimbap, please.", note: "한 줄 is a common counter for one roll."
  },
  {
    id: "mul", form: "물", romanization: "mul", meaning: "Water", partOfSpeech: "noun", level: 1, category: "Food & drink",
    example: "물 좀 주세요.", translation: "Please give me some water.", note: "좀 softens a request."
  },
  {
    id: "menyu", form: "메뉴", romanization: "menyu", meaning: "Menu", partOfSpeech: "noun", level: 1, category: "Food & drink",
    example: "메뉴를 보여 주세요.", translation: "Please show me the menu.", note: ""
  },
  {
    id: "jumunhada", form: "주문하다", romanization: "jumunhada", meaning: "To order", partOfSpeech: "verb", level: 1, category: "Food & drink",
    example: "여기서 음식을 주문해요.", translation: "I order food here.", note: ""
  },
  {
    id: "maepda", form: "맵다", romanization: "maepda", meaning: "To be spicy", partOfSpeech: "adjective", level: 1, category: "Food & drink",
    example: "이 음식은 조금 매워요.", translation: "This food is a little spicy.", note: ""
  },
  {
    id: "beoseu", form: "버스", romanization: "beoseu", meaning: "Bus", partOfSpeech: "noun", level: 1, category: "Getting around",
    example: "버스 정류장이 어디예요?", translation: "Where is the bus stop?", note: ""
  },
  {
    id: "jihacheol", form: "지하철", romanization: "jihacheol", meaning: "Subway", partOfSpeech: "noun", level: 1, category: "Getting around",
    example: "지하철로 명동에 가요.", translation: "I’m going to Myeongdong by subway.", note: ""
  },
  {
    id: "yeok", form: "역", romanization: "yeok", meaning: "Station", partOfSpeech: "noun", level: 1, category: "Getting around",
    example: "서울역에서 만나요.", translation: "Let’s meet at Seoul Station.", note: ""
  },
  {
    id: "chulgu", form: "출구", romanization: "chulgu", meaning: "Exit", partOfSpeech: "noun", level: 1, category: "Getting around",
    example: "3번 출구로 나가세요.", translation: "Please go out through Exit 3.", note: "Station exits are numbered."
  },
  {
    id: "pyo", form: "표", romanization: "pyo", meaning: "Ticket", partOfSpeech: "noun", level: 1, category: "Getting around",
    example: "부산행 기차표 한 장 주세요.", translation: "One train ticket to Busan, please.", note: "The meaning is clear from context; 기차표 means train ticket."
  },
  {
    id: "sukso", form: "숙소", romanization: "sukso", meaning: "Accommodation", partOfSpeech: "noun", level: 1, category: "Places & lodging",
    example: "숙소에 짐을 맡겼어요.", translation: "I left my luggage at the accommodation.", note: "A general word for where you are staying."
  },
  {
    id: "bang", form: "방", romanization: "bang", meaning: "Room", partOfSpeech: "noun", level: 1, category: "Places & lodging",
    example: "방이 하나 있어요?", translation: "Do you have a room available?", note: ""
  },
  {
    id: "yeyakhada", form: "예약하다", romanization: "yeyakhada", meaning: "To reserve · book", partOfSpeech: "verb", level: 1, category: "Places & lodging",
    example: "방을 예약했어요.", translation: "I booked a room.", note: ""
  },
  {
    id: "jido", form: "지도", romanization: "jido", meaning: "Map", partOfSpeech: "noun", level: 1, category: "Places & lodging",
    example: "지도에서 역을 찾아요.", translation: "I’m looking for the station on the map.", note: ""
  },
  {
    id: "juso", form: "주소", romanization: "juso", meaning: "Address", partOfSpeech: "noun", level: 1, category: "Places & lodging",
    example: "주소를 보여 주세요.", translation: "Please show me the address.", note: ""
  },
  {
    id: "yeogwon", form: "여권", romanization: "yeogwon", meaning: "Passport", partOfSpeech: "noun", level: 1, category: "Everyday help",
    example: "여권을 가방에 넣었어요.", translation: "I put my passport in my bag.", note: ""
  },
  {
    id: "yeongsujeung", form: "영수증", romanization: "yeongsujeung", meaning: "Receipt", partOfSpeech: "noun", level: 1, category: "Everyday help",
    example: "영수증을 주세요.", translation: "Please give me the receipt.", note: ""
  },
  {
    id: "hwajangsil", form: "화장실", romanization: "hwajangsil", meaning: "Restroom · bathroom", partOfSpeech: "noun", level: 1, category: "Everyday help",
    example: "화장실이 어디에 있어요?", translation: "Where is the restroom?", note: ""
  },
  {
    id: "oenjjok", form: "왼쪽", romanization: "oenjjok", meaning: "Left · left side", partOfSpeech: "noun", level: 1, category: "Everyday help",
    example: "왼쪽으로 가세요.", translation: "Please go to the left.", note: ""
  },
  {
    id: "dowajuda", form: "도와주다", romanization: "dowajuda", meaning: "To help", partOfSpeech: "verb", level: 1, category: "Everyday help",
    example: "저 좀 도와주세요.", translation: "Please help me.", note: "도와주세요 is the polite request form."
  },
  {
    id: "pojanghada", form: "포장하다", romanization: "pojanghada", meaning: "To pack · make to go", partOfSpeech: "verb", level: 2, category: "Food & drink",
    example: "이거 포장해 주세요.", translation: "Please make this to go.", note: "At a restaurant, this is a natural way to ask for takeout."
  },
  {
    id: "jaeryo", form: "재료", romanization: "jaeryo", meaning: "Ingredient · material", partOfSpeech: "noun", level: 2, category: "Food & drink",
    example: "이 음식에는 어떤 재료가 들어가요?", translation: "What ingredients are in this dish?", note: ""
  },
  {
    id: "chucheonhada", form: "추천하다", romanization: "chucheonhada", meaning: "To recommend", partOfSpeech: "verb", level: 2, category: "Food & drink",
    example: "가장 인기 있는 메뉴를 추천해 주세요.", translation: "Please recommend the most popular dish.", note: ""
  },
  {
    id: "allereugi", form: "알레르기", romanization: "allereugi", meaning: "Allergy", partOfSpeech: "noun", level: 2, category: "Food & drink",
    example: "저는 땅콩 알레르기가 있어요.", translation: "I have a peanut allergy.", note: ""
  },
  {
    id: "gyesanseo", form: "계산서", romanization: "gyesanseo", meaning: "Bill · check", partOfSpeech: "noun", level: 2, category: "Food & drink",
    example: "계산서를 부탁드립니다.", translation: "Could I have the bill, please?", note: ""
  },
  {
    id: "gyotongkadeu", form: "교통카드", romanization: "gyotongkadeu", meaning: "Transit card", partOfSpeech: "noun", level: 2, category: "Getting around",
    example: "교통카드에 잔액이 얼마 남았어요?", translation: "How much money is left on the transit card?", note: ""
  },
  {
    id: "hwanseung", form: "환승", romanization: "hwanseung", meaning: "Transfer · connection", partOfSpeech: "noun", level: 2, category: "Getting around",
    example: "이번 역에서 환승해야 해요.", translation: "I have to transfer at this station.", note: ""
  },
  {
    id: "makhida", form: "막히다", romanization: "makhida", meaning: "To be congested · blocked", partOfSpeech: "verb", level: 2, category: "Getting around",
    example: "퇴근 시간에는 길이 많이 막혀요.", translation: "The roads are very congested during rush hour.", note: "Often used for traffic or a blocked route."
  },
  {
    id: "chulbalhada", form: "출발하다", romanization: "chulbalhada", meaning: "To depart · set off", partOfSpeech: "verb", level: 2, category: "Getting around",
    example: "기차는 9시에 출발해요.", translation: "The train leaves at 9.", note: ""
  },
  {
    id: "dochakhada", form: "도착하다", romanization: "dochakhada", meaning: "To arrive", partOfSpeech: "verb", level: 2, category: "Getting around",
    example: "공항에 몇 시에 도착해요?", translation: "What time do you arrive at the airport?", note: ""
  },
  {
    id: "chekeuin", form: "체크인", romanization: "chekeuin", meaning: "Check-in", partOfSpeech: "noun", level: 2, category: "Places & lodging",
    example: "체크인은 오후 3시부터예요.", translation: "Check-in starts at 3 p.m.", note: ""
  },
  {
    id: "sukbak", form: "숙박", romanization: "sukbak", meaning: "Lodging · overnight stay", partOfSpeech: "noun", level: 2, category: "Places & lodging",
    example: "숙박 시설은 역에서 가까워요.", translation: "The accommodation is close to the station.", note: "Often appears in 숙박 시설, meaning accommodation."
  },
  {
    id: "jim", form: "짐", romanization: "jim", meaning: "Luggage · belongings", partOfSpeech: "noun", level: 2, category: "Places & lodging",
    example: "짐을 프런트에 맡겨도 돼요?", translation: "Can I leave my luggage at the front desk?", note: ""
  },
  {
    id: "annae-deseukeu", form: "안내 데스크", romanization: "annae deseukeu", meaning: "Information desk", partOfSpeech: "noun", level: 2, category: "Places & lodging",
    example: "안내 데스크는 어디에 있어요?", translation: "Where is the information desk?", note: ""
  },
  {
    id: "chwisohada", form: "취소하다", romanization: "chwisohada", meaning: "To cancel", partOfSpeech: "verb", level: 2, category: "Places & lodging",
    example: "예약을 취소하고 싶어요.", translation: "I’d like to cancel my reservation.", note: ""
  },
  {
    id: "bunsilmul", form: "분실물", romanization: "bunsilmul", meaning: "Lost item · lost property", partOfSpeech: "noun", level: 2, category: "Everyday help",
    example: "분실물 센터에 가 보세요.", translation: "Please try going to the lost and found.", note: ""
  },
  {
    id: "singohada", form: "신고하다", romanization: "singohada", meaning: "To report · file a report", partOfSpeech: "verb", level: 2, category: "Everyday help",
    example: "경찰에 분실 신고를 했어요.", translation: "I reported the lost item to the police.", note: ""
  },
  {
    id: "eunggeupsil", form: "응급실", romanization: "eunggeupsil", meaning: "Emergency room", partOfSpeech: "noun", level: 2, category: "Everyday help",
    example: "갑자기 많이 아프면 응급실로 가세요.", translation: "If you suddenly feel very ill, go to the emergency room.", note: ""
  },
  {
    id: "yakguk", form: "약국", romanization: "yakguk", meaning: "Pharmacy", partOfSpeech: "noun", level: 2, category: "Everyday help",
    example: "가까운 약국이 어디예요?", translation: "Where is the nearest pharmacy?", note: ""
  },
  {
    id: "gojang-nada", form: "고장 나다", romanization: "gojang nada", meaning: "To break down · stop working", partOfSpeech: "verb", level: 2, category: "Everyday help",
    example: "휴대폰이 갑자기 고장 났어요.", translation: "My phone suddenly stopped working.", note: ""
  },
  {
    id: "taeksi", form: "택시", romanization: "taeksi", meaning: "Taxi", partOfSpeech: "noun", level: 1, category: "Getting around",
    example: "택시를 타고 숙소에 가요.", translation: "I take a taxi to my accommodation.", note: ""
  },
  {
    id: "mokjeokji", form: "목적지", romanization: "mokjeokji", meaning: "Destination", partOfSpeech: "noun", level: 2, category: "Getting around",
    example: "목적지를 지도에서 찾아요.", translation: "I find the destination on a map.", note: ""
  },
  {
    id: "yogeum", form: "요금", romanization: "yogeum", meaning: "Fare · fee", partOfSpeech: "noun", level: 2, category: "Getting around",
    example: "택시 요금이 얼마예요?", translation: "How much is the taxi fare?", note: ""
  },
  {
    id: "gisanim", form: "기사님", romanization: "gisa-nim", meaning: "Driver (polite address)", partOfSpeech: "noun", level: 2, category: "Getting around",
    example: "기사님, 여기서 내려도 될까요?", translation: "Driver, could you let me off here?", note: "A polite way to address a taxi driver."
  },
  {
    id: "pyeonuijeom", form: "편의점", romanization: "pyeonuijeom", meaning: "Convenience store", partOfSpeech: "noun", level: 1, category: "Food & drink",
    example: "편의점에서 물을 샀어요.", translation: "I bought water at a convenience store.", note: ""
  },
  {
    id: "bongtu", form: "봉투", romanization: "bongtu", meaning: "Bag · envelope", partOfSpeech: "noun", level: 2, category: "Everyday help",
    example: "봉투 하나 주세요.", translation: "One bag, please.", note: "At a shop, 봉투 usually means a shopping bag."
  },
  {
    id: "halin", form: "할인", romanization: "halin", meaning: "Discount", partOfSpeech: "noun", level: 2, category: "Shopping",
    example: "이 음료는 할인 중이에요.", translation: "This drink is on sale.", note: ""
  },
  {
    id: "deuda", form: "데우다", romanization: "deuda", meaning: "To heat up", partOfSpeech: "verb", level: 2, category: "Food & drink",
    example: "김밥을 데워 주세요.", translation: "Please heat up the gimbap.", note: ""
  },
  {
    id: "keopi", form: "커피", romanization: "keopi", meaning: "Coffee", partOfSpeech: "noun", level: 1, category: "Food & drink",
    example: "커피 한 잔 주세요.", translation: "One coffee, please.", note: ""
  },
  {
    id: "aiseukeopi", form: "아이스커피", romanization: "aiseu-keopi", meaning: "Iced coffee", partOfSpeech: "noun", level: 1, category: "Food & drink",
    example: "아이스커피 한 잔 주세요.", translation: "One iced coffee, please.", note: ""
  },
  {
    id: "ttatteuthada", form: "따뜻하다", romanization: "ttatteuthada", meaning: "To be warm", partOfSpeech: "adjective", level: 1, category: "Food & drink",
    example: "따뜻한 커피 한 잔 주세요.", translation: "One warm coffee, please.", note: "따뜻한 is the form used before a noun."
  },
  {
    id: "sireop", form: "시럽", romanization: "sireop", meaning: "Syrup", partOfSpeech: "noun", level: 2, category: "Food & drink",
    example: "시럽은 조금만 넣어 주세요.", translation: "Please add just a little syrup.", note: ""
  },
  {
    id: "dongnyo", form: "동료", romanization: "dongnyo", meaning: "Coworker · colleague", partOfSpeech: "noun", level: 2, category: "Work & study",
    example: "동료와 점심을 먹어요.", translation: "I have lunch with a coworker.", note: ""
  },
  {
    id: "hakgyo", form: "학교", romanization: "hakgyo", meaning: "School", partOfSpeech: "noun", level: 1, category: "Work & study",
    example: "동료와 학교 이야기를 했어요.", translation: "I talked about school with a coworker.", note: ""
  },
  {
    id: "sueop", form: "수업", romanization: "sueop", meaning: "Class · lesson", partOfSpeech: "noun", level: 1, category: "Work & study",
    example: "오늘 한국어 수업이 재미있었어요.", translation: "Korean class was fun today.", note: ""
  },
  {
    id: "siheom", form: "시험", romanization: "siheom", meaning: "Test · exam", partOfSpeech: "noun", level: 1, category: "Work & study",
    example: "다음 주에 시험이 있어요.", translation: "I have an exam next week.", note: ""
  },
  {
    id: "gongbuhada", form: "공부하다", romanization: "gongbuhada", meaning: "To study", partOfSpeech: "verb", level: 1, category: "Work & study",
    example: "카페에서 한국어를 공부해요.", translation: "I study Korean at a café.", note: ""
  },
  {
    id: "gajok", form: "가족", romanization: "gajok", meaning: "Family", partOfSpeech: "noun", level: 1, category: "Family & people",
    example: "가족과 저녁을 먹어요.", translation: "I have dinner with my family.", note: ""
  },
  {
    id: "bumonim", form: "부모님", romanization: "bumonim", meaning: "Parents (honorific)", partOfSpeech: "noun", level: 1, category: "Family & people",
    example: "부모님께 여행 사진을 보내요.", translation: "I send travel photos to my parents.", note: ""
  },
  {
    id: "jumal", form: "주말", romanization: "jumal", meaning: "Weekend", partOfSpeech: "noun", level: 1, category: "Family & people",
    example: "주말에 가족과 통화해요.", translation: "I call my family on the weekend.", note: ""
  },
  {
    id: "jinaeda", form: "지내다", romanization: "jinaeda", meaning: "To spend time · get along · be doing", partOfSpeech: "verb", level: 2, category: "Family & people",
    example: "요즘 잘 지내요?", translation: "How have you been lately?", note: "잘 지내요? is a friendly way to ask how someone is doing."
  },
  {
    id: "anbu", form: "안부", romanization: "anbu", meaning: "How someone is doing · regards", partOfSpeech: "noun", level: 2, category: "Family & people",
    example: "가족에게 안부를 물어요.", translation: "I ask how my family is doing.", note: ""
  },
  {
    id: "jiyeondoeda", form: "지연되다", romanization: "jiyeondoeda", meaning: "To be delayed", partOfSpeech: "verb", level: 2, category: "Getting around",
    example: "열차가 10분 지연됐어요.", translation: "The train was delayed by 10 minutes.", note: ""
  },
  {
    id: "noseon", form: "노선", romanization: "noseon", meaning: "Route · transit line", partOfSpeech: "noun", level: 2, category: "Getting around",
    example: "이 노선은 시청역에 가요.", translation: "This line goes to City Hall Station.", note: ""
  },
  {
    id: "galatada", form: "갈아타다", romanization: "garatada", meaning: "To change · transfer (vehicles)", partOfSpeech: "verb", level: 2, category: "Getting around",
    example: "시청역에서 2호선으로 갈아타세요.", translation: "Please transfer to Line 2 at City Hall Station.", note: ""
  },
  {
    id: "makcha", form: "막차", romanization: "makcha", meaning: "Last train · bus", partOfSpeech: "noun", level: 2, category: "Getting around",
    example: "막차가 몇 시에 출발해요?", translation: "What time does the last train leave?", note: ""
  },
  {
    id: "unhaenghada", form: "운행하다", romanization: "unhaenghada", meaning: "To operate · run (transport)", partOfSpeech: "verb", level: 2, category: "Getting around",
    example: "오늘 지하철은 몇 시까지 운행해요?", translation: "Until what time is the subway running today?", note: ""
  },
  {
    id: "jeonsihoe", form: "전시회", romanization: "jeonsihoe", meaning: "Exhibition", partOfSpeech: "noun", level: 2, category: "Art & culture",
    example: "이번 주말에 사진 전시회가 열려요.", translation: "A photo exhibition is on this weekend.", note: ""
  },
  {
    id: "ipjangnyo", form: "입장료", romanization: "ipjangnyo", meaning: "Admission fee", partOfSpeech: "noun", level: 2, category: "Art & culture",
    example: "입장료는 얼마예요?", translation: "How much is admission?", note: ""
  },
  {
    id: "jakpum", form: "작품", romanization: "jakpum", meaning: "Work · artwork", partOfSpeech: "noun", level: 2, category: "Art & culture",
    example: "마음에 드는 작품을 찾았어요.", translation: "I found an artwork I like.", note: ""
  },
  {
    id: "jeonsihada", form: "전시하다", romanization: "jeonsihada", meaning: "To exhibit · display", partOfSpeech: "verb", level: 2, category: "Art & culture",
    example: "이 미술관은 지역 작가의 작품을 전시해요.", translation: "This gallery exhibits works by local artists.", note: ""
  },
  {
    id: "gamsanghada", form: "감상하다", romanization: "gamsanghada", meaning: "To view · appreciate (art)", partOfSpeech: "verb", level: 2, category: "Art & culture",
    example: "미술관에서 사진 작품을 감상했어요.", translation: "I viewed photographic artwork at the gallery.", note: "Often used for appreciating art, music, and literature."
  },
  {
    id: "joyoteohada", form: "조용하다", romanization: "joyonghada", meaning: "To be quiet", partOfSpeech: "adjective", level: 2, category: "Places & lodging",
    example: "조용한 방이 있을까요?", translation: "Would you have a quiet room?", note: "조용한 describes a noun, such as a room."
  },
  {
    id: "bakkuda", form: "바꾸다", romanization: "bakkuda", meaning: "To change · switch", partOfSpeech: "verb", level: 2, category: "Places & lodging",
    example: "방을 바꿔도 괜찮을까요?", translation: "Would it be okay to change rooms?", note: ""
  },
  {
    id: "yocheonghada", form: "요청하다", romanization: "yocheonghada", meaning: "To request", partOfSpeech: "verb", level: 2, category: "Places & lodging",
    example: "조용한 방을 요청했어요.", translation: "I requested a quiet room.", note: ""
  },
  {
    id: "ganeunghada", form: "가능하다", romanization: "ganeunghada", meaning: "To be possible", partOfSpeech: "adjective", level: 2, category: "Places & lodging",
    example: "늦은 체크아웃이 가능해요?", translation: "Is a late checkout possible?", note: ""
  },
  {
    id: "chuga-yogeum", form: "추가 요금", romanization: "chuga yogeum", meaning: "Additional charge", partOfSpeech: "noun", level: 2, category: "Places & lodging",
    example: "방을 바꾸면 추가 요금이 있어요?", translation: "Is there an extra charge to change rooms?", note: ""
  },
  {
    id: "gyeongbokgung", form: "경복궁", romanization: "gyeongbokgung", meaning: "Gyeongbokgung Palace", partOfSpeech: "noun", level: 1, category: "Seoul landmarks",
    example: "경복궁에서 궁궐을 구경해요.", translation: "I look around the palace at Gyeongbokgung.", note: "Seoul's largest royal palace."
  },
  {
    id: "gung", form: "궁", romanization: "gung", meaning: "Palace", partOfSpeech: "noun", level: 1, category: "Seoul landmarks",
    example: "이 궁은 아름다워요.", translation: "This palace is beautiful.", note: "궁 is often used in names of royal palaces."
  },
  {
    id: "gwanghwamun", form: "광화문", romanization: "gwanghwamun", meaning: "Gwanghwamun Gate", partOfSpeech: "noun", level: 1, category: "Seoul landmarks",
    example: "광화문 앞에서 친구를 만나요.", translation: "I meet a friend in front of Gwanghwamun Gate.", note: "The main south gate of Gyeongbokgung Palace."
  },
  {
    id: "hanbok", form: "한복", romanization: "hanbok", meaning: "Traditional Korean clothing", partOfSpeech: "noun", level: 1, category: "Seoul landmarks",
    example: "한복을 입고 경복궁을 걸어요.", translation: "I walk around Gyeongbokgung wearing hanbok.", note: "Visitors sometimes rent hanbok near the palaces."
  },
  {
    id: "sajin", form: "사진", romanization: "sajin", meaning: "Photo · picture", partOfSpeech: "noun", level: 1, category: "Everyday help",
    example: "경복궁에서 친구와 사진을 찍어요.", translation: "I take a photo with a friend at Gyeongbokgung.", note: "사진을 찍다 means to take a photo."
  },
  {
    id: "bukchon", form: "북촌", romanization: "bukchon", meaning: "Bukchon", partOfSpeech: "noun", level: 1, category: "Seoul landmarks",
    example: "북촌은 궁궐 가까이에 있어요.", translation: "Bukchon is near the palace.", note: "A historic residential neighborhood with many hanok."
  },
  {
    id: "hanok", form: "한옥", romanization: "hanok", meaning: "Traditional Korean house", partOfSpeech: "noun", level: 1, category: "Seoul landmarks",
    example: "북촌에는 오래된 한옥이 많아요.", translation: "There are many old hanok in Bukchon.", note: "Please remember that Bukchon is a residential neighborhood."
  },
  {
    id: "golmok", form: "골목", romanization: "golmok", meaning: "Alley · lane", partOfSpeech: "noun", level: 1, category: "Getting around",
    example: "조용한 골목을 천천히 걸어요.", translation: "I walk slowly along a quiet alley.", note: "A small street between buildings or houses."
  },
  {
    id: "geotda", form: "걷다", romanization: "geotda", meaning: "To walk", partOfSpeech: "verb", level: 1, category: "Getting around",
    example: "친구와 북촌을 걸어요.", translation: "I walk around Bukchon with a friend.", note: "걷다 changes to 걸어요 in the present polite form."
  },
  {
    id: "insadong", form: "인사동", romanization: "insadong", meaning: "Insadong", partOfSpeech: "noun", level: 1, category: "Seoul landmarks",
    example: "인사동에서 차를 마셔요.", translation: "I drink tea in Insadong.", note: "A central Seoul neighborhood known for traditional culture and shops."
  },
  {
    id: "cha", form: "차", romanization: "cha", meaning: "Tea", partOfSpeech: "noun", level: 1, category: "Food & drink",
    example: "인사동 찻집에서 따뜻한 차를 마셔요.", translation: "I drink warm tea at a teahouse in Insadong.", note: "Here 차 means tea; it can also mean car in other contexts."
  },
  {
    id: "gongye-pum", form: "공예품", romanization: "gongye-pum", meaning: "Handicraft · craft item", partOfSpeech: "noun", level: 2, category: "Shopping",
    example: "인사동에서 작은 공예품을 샀어요.", translation: "I bought a small handicraft in Insadong.", note: "A handmade object created using a traditional or artistic craft."
  },
  {
    id: "geori", form: "거리", romanization: "geori", meaning: "Street · distance", partOfSpeech: "noun", level: 1, category: "Getting around",
    example: "인사동 거리를 구경해요.", translation: "I look around Insadong Street.", note: "거리 can also mean distance; context tells you which meaning fits."
  },
  {
    id: "sada", form: "사다", romanization: "sada", meaning: "To buy", partOfSpeech: "verb", level: 1, category: "Shopping",
    example: "친구에게 줄 선물을 사요.", translation: "I buy a gift for a friend.", note: "사다 changes to 사요 in the present polite form."
  },
  {
    id: "cheonggyecheon", form: "청계천", romanization: "cheonggyecheon", meaning: "Cheonggyecheon Stream", partOfSpeech: "noun", level: 1, category: "Seoul landmarks",
    example: "저녁에 청계천을 따라 걸어요.", translation: "I walk along Cheonggyecheon in the evening.", note: "A restored stream that runs through central Seoul."
  },
  {
    id: "sanchaek", form: "산책", romanization: "sanchaek", meaning: "Walk · stroll", partOfSpeech: "noun", level: 1, category: "Hobbies",
    example: "저녁 산책을 하며 친구와 이야기해요.", translation: "I talk with a friend during an evening walk.", note: "산책하다 means to take a walk."
  },
  {
    id: "punggyeong", form: "풍경", romanization: "punggyeong", meaning: "Scenery · view", partOfSpeech: "noun", level: 2, category: "Hobbies",
    example: "청계천의 밤 풍경이 참 예뻐요.", translation: "The night scenery at Cheonggyecheon is lovely.", note: "A word for scenery or a view."
  },
  {
    id: "bamm", form: "밤", romanization: "bam", meaning: "Night · evening", partOfSpeech: "noun", level: 1, category: "Time",
    example: "밤에 청계천을 산책해요.", translation: "I take a walk along Cheonggyecheon at night.", note: "밤 also means chestnut; the sentence makes the meaning clear."
  },
  {
    id: "namsan", form: "남산", romanization: "namsan", meaning: "Namsan Mountain", partOfSpeech: "noun", level: 1, category: "Seoul landmarks",
    example: "주말에 남산에 가요.", translation: "I go to Namsan on the weekend.", note: "A mountain and park in central Seoul."
  },
  {
    id: "n-seoul-tower", form: "N서울타워", romanization: "N Seoul Tower", meaning: "N Seoul Tower", partOfSpeech: "noun", level: 1, category: "Seoul landmarks",
    example: "N서울타워에서 서울을 내려다봐요.", translation: "I look down over Seoul from N Seoul Tower.", note: "Also commonly called Namsan Seoul Tower."
  },
  {
    id: "keibeulka", form: "케이블카", romanization: "keibeulka", meaning: "Cable car", partOfSpeech: "noun", level: 2, category: "Getting around",
    example: "케이블카를 타고 남산에 올라가요.", translation: "I ride a cable car up Namsan.", note: "타다 means to ride or take a vehicle."
  },
  {
    id: "jeonmang", form: "전망", romanization: "jeonmang", meaning: "View · outlook", partOfSpeech: "noun", level: 2, category: "Hobbies",
    example: "전망이 정말 좋아서 오래 바라봤어요.", translation: "The view was so good that I looked at it for a long time.", note: "Often used in 전망이 좋다, meaning to have a good view."
  },
  {
    id: "changdeokgung", form: "창덕궁", romanization: "changdeokgung", meaning: "Changdeokgung Palace", partOfSpeech: "noun", level: 1, category: "Seoul landmarks",
    example: "창덕궁의 정원을 천천히 걸어요.", translation: "I walk slowly through the garden at Changdeokgung.", note: "One of Seoul's royal palaces."
  },
  {
    id: "jeongwon", form: "정원", romanization: "jeongwon", meaning: "Garden", partOfSpeech: "noun", level: 1, category: "Nature",
    example: "궁궐 안에 아름다운 정원이 있어요.", translation: "There is a beautiful garden inside the palace.", note: "A garden around a home or building."
  },
  {
    id: "munhwa", form: "문화", romanization: "munhwa", meaning: "Culture", partOfSpeech: "noun", level: 2, category: "Art & culture",
    example: "박물관에서 한국의 문화를 배워요.", translation: "I learn about Korean culture at the museum.", note: ""
  },
  {
    id: "yumul", form: "유물", romanization: "yumul", meaning: "Historical artifact", partOfSpeech: "noun", level: 2, category: "Art & culture",
    example: "전시실에서 오래된 유물을 봤어요.", translation: "I saw an old artifact in the exhibition hall.", note: "A historical object preserved from the past."
  },
  {
    id: "gwanramhada", form: "관람하다", romanization: "gwanramhada", meaning: "To view · attend an exhibition", partOfSpeech: "verb", level: 2, category: "Art & culture",
    example: "친구와 특별 전시를 관람했어요.", translation: "I viewed a special exhibition with a friend.", note: "A somewhat formal verb often used for exhibitions, performances, and sports."
  },
  {
    id: "ddp", form: "동대문디자인플라자", romanization: "Dongdaemun Design Plaza", meaning: "Dongdaemun Design Plaza (DDP)", partOfSpeech: "noun", level: 1, category: "Seoul landmarks",
    example: "동대문디자인플라자에 전시회가 있어요.", translation: "There is an exhibition at Dongdaemun Design Plaza.", note: "The site is commonly shortened to DDP."
  },
  {
    id: "geonchuk", form: "건축", romanization: "geonchuk", meaning: "Architecture", partOfSpeech: "noun", level: 2, category: "Art & culture",
    example: "동대문디자인플라자의 건축이 독특해요.", translation: "The architecture of DDP is distinctive.", note: ""
  },
  {
    id: "national-museum", form: "국립중앙박물관", romanization: "gungnip-jungang-bangmulgwan", meaning: "National Museum of Korea", partOfSpeech: "noun", level: 1, category: "Seoul landmarks",
    example: "국립중앙박물관에서 역사 전시를 봐요.", translation: "I see a history exhibition at the National Museum of Korea.", note: "The Korean name literally means National Central Museum."
  },
  {
    id: "seolmyeong", form: "설명", romanization: "seolmyeong", meaning: "Explanation · description", partOfSpeech: "noun", level: 2, category: "Art & culture",
    example: "작품 옆의 설명을 읽었어요.", translation: "I read the description beside the artwork.", note: ""
  },
  {
    id: "mangwon-sijang", form: "망원시장", romanization: "mangwon sijang", meaning: "Mangwon Market", partOfSpeech: "noun", level: 1, category: "Seoul landmarks",
    example: "망원시장에서 맛있는 간식을 골라요.", translation: "I choose a tasty snack at Mangwon Market.", note: "A traditional market in Mapo-gu."
  },
  {
    id: "sijang", form: "시장", romanization: "sijang", meaning: "Market", partOfSpeech: "noun", level: 1, category: "Shopping",
    example: "시장에서 만두를 샀어요.", translation: "I bought dumplings at the market.", note: ""
  },
  {
    id: "tteokbokki", form: "떡볶이", romanization: "tteokbokki", meaning: "Spicy rice cakes", partOfSpeech: "noun", level: 1, category: "Food & drink",
    example: "친구와 떡볶이를 나눠 먹어요.", translation: "I share tteokbokki with a friend.", note: "A popular Korean street-food dish."
  },
  {
    id: "mandu", form: "만두", romanization: "mandu", meaning: "Dumplings", partOfSpeech: "noun", level: 1, category: "Food & drink",
    example: "뜨거운 만두를 포장해 주세요.", translation: "Please pack the hot dumplings to go.", note: ""
  },
  {
    id: "eolma", form: "얼마", romanization: "eolma", meaning: "How much · how many", partOfSpeech: "adverb", level: 1, category: "Shopping",
    example: "이 간식은 얼마예요?", translation: "How much is this snack?", note: "A common question when shopping."
  },
  {
    id: "coex", form: "코엑스", romanization: "koekseu", meaning: "COEX", partOfSpeech: "noun", level: 1, category: "Seoul landmarks",
    example: "코엑스에서 전시회를 봤어요.", translation: "I saw an exhibition at COEX.", note: "A large convention, shopping, and entertainment complex in Gangnam."
  },
  {
    id: "bongeunsa", form: "봉은사", romanization: "bongeunsa", meaning: "Bongeunsa Temple", partOfSpeech: "noun", level: 1, category: "Seoul landmarks",
    example: "코엑스 옆의 봉은사에 들러요.", translation: "I stop by Bongeunsa Temple next to COEX.", note: "A Buddhist temple near the modern COEX complex."
  },
  {
    id: "doseogwan", form: "도서관", romanization: "doseogwan", meaning: "Library", partOfSpeech: "noun", level: 1, category: "Study",
    example: "도서관에서 조용히 책을 읽어요.", translation: "I read quietly in the library.", note: ""
  },
  {
    id: "chaek", form: "책", romanization: "chaek", meaning: "Book", partOfSpeech: "noun", level: 1, category: "Study",
    example: "여행 중에도 한국어 책을 읽어요.", translation: "I read a Korean book while traveling.", note: ""
  },
  {
    id: "gonggan", form: "공간", romanization: "gonggan", meaning: "Space · area", partOfSpeech: "noun", level: 2, category: "Places & lodging",
    example: "코엑스 안에는 넓은 공간이 많아요.", translation: "There are many spacious areas inside COEX.", note: ""
  },
  {
    id: "lotte-world-tower", form: "롯데월드타워", romanization: "lotte woldeu tawo", meaning: "Lotte World Tower", partOfSpeech: "noun", level: 1, category: "Seoul landmarks",
    example: "롯데월드타워에 친구와 가요.", translation: "I go to Lotte World Tower with a friend.", note: "A landmark tower in Jamsil."
  },
  {
    id: "seoul-sky", form: "서울스카이", romanization: "seoul seukai", meaning: "Seoul Sky observatory", partOfSpeech: "noun", level: 1, category: "Seoul landmarks",
    example: "서울스카이에서 도시를 내려다봐요.", translation: "I look down over the city from Seoul Sky.", note: "The observatory at Lotte World Tower."
  },
  {
    id: "jeonmangdae", form: "전망대", romanization: "jeonmangdae", meaning: "Observatory · observation deck", partOfSpeech: "noun", level: 2, category: "Seoul landmarks",
    example: "전망대에서 서울을 바라봐요.", translation: "I look out over Seoul from the observation deck.", note: ""
  },
  {
    id: "nophda", form: "높다", romanization: "nopda", meaning: "To be high · tall", partOfSpeech: "adjective", level: 2, category: "Descriptions",
    example: "이 건물은 아주 높아요.", translation: "This building is very tall.", note: "높다 changes to 높아요 in the present polite form."
  },
  {
    id: "ellebeiteo", form: "엘리베이터", romanization: "ellibeiteo", meaning: "Elevator", partOfSpeech: "noun", level: 1, category: "Getting around",
    example: "엘리베이터를 타고 전망대에 올라가요.", translation: "I take the elevator up to the observation deck.", note: ""
  },
  {
    id: "seokchon-hosu", form: "석촌호수", romanization: "seokchon hosu", meaning: "Seokchon Lake", partOfSpeech: "noun", level: 1, category: "Seoul landmarks",
    example: "석촌호수 옆을 천천히 걸어요.", translation: "I walk slowly beside Seokchon Lake.", note: "A lakeside park near Lotte World."
  },
  {
    id: "hosu", form: "호수", romanization: "hosu", meaning: "Lake", partOfSpeech: "noun", level: 1, category: "Nature",
    example: "호수 옆에서 친구와 사진을 찍어요.", translation: "I take a photo with a friend beside the lake.", note: ""
  },
  {
    id: "jajeongeo", form: "자전거", romanization: "jajeongeo", meaning: "Bicycle", partOfSpeech: "noun", level: 1, category: "Hobbies",
    example: "주말에 호수 주변에서 자전거를 타요.", translation: "I ride a bike around the lake on the weekend.", note: "자전거를 타다 means to ride a bicycle."
  },
  {
    id: "joging", form: "조깅", romanization: "joging", meaning: "Jogging", partOfSpeech: "noun", level: 2, category: "Hobbies",
    example: "아침에 호수 옆에서 조깅해요.", translation: "I jog beside the lake in the morning.", note: ""
  },
  {
    id: "kkot", form: "꽃", romanization: "kkot", meaning: "Flower", partOfSpeech: "noun", level: 1, category: "Nature",
    example: "봄에는 호수 주변에 꽃이 많이 펴요.", translation: "Many flowers bloom around the lake in spring.", note: ""
  },
  {
    id: "banpo-daegyo", form: "반포대교", romanization: "banpo daegyo", meaning: "Banpo Bridge", partOfSpeech: "noun", level: 1, category: "Seoul landmarks",
    example: "반포대교 아래로 한강이 흘러요.", translation: "The Han River flows under Banpo Bridge.", note: "The bridge is known for its Moonlight Rainbow Fountain."
  },
  {
    id: "banpo-hangang-park", form: "반포한강공원", romanization: "banpo hangang gongwon", meaning: "Banpo Hangang Park", partOfSpeech: "noun", level: 1, category: "Seoul landmarks",
    example: "반포한강공원에서 피크닉을 해요.", translation: "I have a picnic at Banpo Hangang Park.", note: ""
  },
  {
    id: "hangang", form: "한강", romanization: "hangang", meaning: "Han River", partOfSpeech: "noun", level: 1, category: "Seoul landmarks",
    example: "한강을 바라보며 잠깐 쉬어요.", translation: "I take a short break while looking at the Han River.", note: ""
  },
  {
    id: "bunsu", form: "분수", romanization: "bunsu", meaning: "Fountain", partOfSpeech: "noun", level: 2, category: "Seoul landmarks",
    example: "반포대교의 분수가 음악에 맞춰 움직여요.", translation: "The fountain on Banpo Bridge moves to the music.", note: "The Rainbow Fountain show is seasonal and may be affected by weather."
  },
  {
    id: "bich", form: "빛", romanization: "bit", meaning: "Light · glow", partOfSpeech: "noun", level: 1, category: "Nature",
    example: "밤에 다리의 불빛이 아름다워요.", translation: "The bridge lights are beautiful at night.", note: "빛 also appears in 불빛, meaning a visible light or glow."
  },
  {
    id: "naksan-park", form: "낙산공원", romanization: "naksan gongwon", meaning: "Naksan Park", partOfSpeech: "noun", level: 1, category: "Seoul landmarks",
    example: "낙산공원에서 서울 야경을 봐요.", translation: "I see Seoul's night view from Naksan Park.", note: "A hilltop park beside part of the Seoul City Wall."
  },
  {
    id: "seoul-city-wall", form: "서울성곽길", romanization: "seoul seonggwak-gil", meaning: "Seoul City Wall trail", partOfSpeech: "noun", level: 1, category: "Seoul landmarks",
    example: "서울성곽길을 따라 천천히 걸어요.", translation: "I walk slowly along the Seoul City Wall trail.", note: ""
  },
  {
    id: "olagada", form: "올라가다", romanization: "ollagada", meaning: "To go up · climb", partOfSpeech: "verb", level: 1, category: "Getting around",
    example: "낙산공원의 언덕을 천천히 올라가요.", translation: "I slowly walk up the hill at Naksan Park.", note: ""
  },
  {
    id: "gyeonghuigung", form: "경희궁", romanization: "gyeonghuigung", meaning: "Gyeonghuigung Palace", partOfSpeech: "noun", level: 1, category: "Seoul landmarks",
    example: "경희궁을 천천히 둘러봐요.", translation: "I look around Gyeonghuigung at an easy pace.", note: "One of Seoul's five grand palaces, also known as Seogweol."
  },
  {
    id: "seoul-history-museum", form: "서울역사박물관", romanization: "seoul yeoksa bangmulgwan", meaning: "Seoul Museum of History", partOfSpeech: "noun", level: 1, category: "Seoul landmarks",
    example: "서울역사박물관에서 옛 서울의 사진을 봐요.", translation: "I look at old photos of Seoul at the Seoul Museum of History.", note: "A museum about the city's history and culture."
  },
  {
    id: "donuimun-museum-village", form: "돈의문박물관마을", romanization: "donuimun bangmulgwan maeul", meaning: "Donuimun Museum Village", partOfSpeech: "noun", level: 2, category: "Seoul landmarks",
    example: "돈의문박물관마을의 골목을 걸어요.", translation: "I walk through an alley in Donuimun Museum Village.", note: "A small village of preserved and recreated Seoul spaces."
  },
  {
    id: "dongnimmun", form: "독립문", romanization: "dongnimmun", meaning: "Independence Gate", partOfSpeech: "noun", level: 2, category: "Seoul landmarks",
    example: "독립문 앞에서 기념사진을 찍어요.", translation: "I take a keepsake photo in front of Independence Gate.", note: "A historic gate in Seodaemun Independence Park."
  },
  {
    id: "seodaemun-independence-park", form: "서대문독립공원", romanization: "seodaemun dongnip gongwon", meaning: "Seodaemun Independence Park", partOfSpeech: "noun", level: 2, category: "Seoul landmarks",
    example: "서대문독립공원에서 천천히 산책해요.", translation: "I take a quiet walk through Seodaemun Independence Park.", note: "A historic park in western central Seoul."
  },
  {
    id: "ttukseom-hangang-park", form: "뚝섬한강공원", romanization: "ttukseom hangang gongwon", meaning: "Ttukseom Hangang Park", partOfSpeech: "noun", level: 1, category: "Seoul landmarks",
    example: "뚝섬한강공원에서 자전거를 타요.", translation: "I ride a bicycle at Ttukseom Hangang Park.", note: "A riverside park in eastern Seoul."
  },
  {
    id: "konkuk-university", form: "건국대학교", romanization: "geon-guk daehakgyo", meaning: "Konkuk University", partOfSpeech: "noun", level: 1, category: "Seoul landmarks",
    example: "건국대학교 앞에서 친구와 점심을 먹어요.", translation: "I have lunch with a friend near Konkuk University.", note: "The surrounding area has cafés and places to eat."
  },
  {
    id: "childrens-grand-park", form: "어린이대공원", romanization: "eorini daegongwon", meaning: "Children's Grand Park", partOfSpeech: "noun", level: 1, category: "Seoul landmarks",
    example: "어린이대공원에서 꽃을 구경해요.", translation: "I look at the flowers at Children's Grand Park.", note: "A large public park in Gwangjin-gu with gardens and family attractions."
  },
  {
    id: "achasan", form: "아차산", romanization: "achasan", meaning: "Achasan Mountain", partOfSpeech: "noun", level: 2, category: "Seoul landmarks",
    example: "아차산에 올라가서 서울 풍경을 바라봐요.", translation: "I climb Achasan and look out at Seoul.", note: "A low mountain on Seoul's eastern edge with walking trails."
  },
  {
    id: "hwaseong-fortress", form: "수원 화성", romanization: "suwon hwaseong", meaning: "Hwaseong Fortress in Suwon", partOfSpeech: "noun", level: 1, category: "Korea landmarks",
    example: "수원 화성의 성곽길을 걸어요.", translation: "I walk along the fortress wall in Suwon.", note: "A Joseon-era fortress and UNESCO World Heritage site."
  },
  {
    id: "paldalmun", form: "팔달문", romanization: "paldalmun", meaning: "Paldalmun Gate", partOfSpeech: "noun", level: 2, category: "Korea landmarks",
    example: "팔달문 앞에서 친구를 만나요.", translation: "I meet a friend in front of Paldalmun Gate.", note: "The southern gate of Suwon Hwaseong Fortress."
  },
  {
    id: "suwon-haenggung", form: "화성행궁", romanization: "hwaseong haenggung", meaning: "Hwaseong Temporary Palace", partOfSpeech: "noun", level: 2, category: "Korea landmarks",
    example: "화성행궁에서 전통 공연을 관람해요.", translation: "I watch a traditional performance at Hwaseong Temporary Palace.", note: "A temporary palace used by Joseon kings when they visited Suwon."
  },
  {
    id: "banghwasuryujeong", form: "방화수류정", romanization: "banghwasuryujeong", meaning: "Banghwasuryujeong Pavilion", partOfSpeech: "noun", level: 2, category: "Korea landmarks",
    example: "방화수류정 옆 연못의 풍경을 바라봐요.", translation: "I take in the view of the pond beside Banghwasuryujeong Pavilion.", note: "A pavilion overlooking Yongyeon Pond at Hwaseong Fortress."
  },
  {
    id: "yeoksa", form: "역사", romanization: "yeoksa", meaning: "History", partOfSpeech: "noun", level: 2, category: "Art & culture",
    example: "여행을 하며 그 도시의 역사를 배워요.", translation: "I learn about a city's history while traveling.", note: ""
  },
  ...travelWords,
  ...everydayWords
];

// New learners see the current deck. Saved items and review histories can still resolve earlier IDs.
export const allWords = [...vocabulary, ...previousWords];
