import { everydayMissions } from "../everyday-korean.js";
import { scenes } from "../phrases.js";
import { examRounds } from "../exam-rounds.js";
import { vocabulary } from "../vocabulary.js";
export const routeMissions = [
  { id: "seongsu", location: "Seongsu", mapSubtitle: "Café & Culture", title: "Meet a friend in Seongsu", description: "Learn key words for getting around and meeting up near Seoul Forest.", contexts: ["seoul", "friends", "work", "study"], wordIds: ["jido", "yeok", "chulgu", "hwanseung", "dochakhada"] },
  { id: "hongdae", location: "Hongdae", mapSubtitle: "Music & People", title: "Find a favorite lunch spot", description: "Pick a place, order together, and find out how spicy it is.", contexts: ["food", "work", "friends", "study"], wordIds: ["menyu", "jumunhada", "maepda", "jaeryo", "gyesanseo"] },
  { id: "yeouido", location: "Yeouido", mapSubtitle: "Riverside Walks", title: "Take the long way by the river", description: "Ride across town and find a quiet spot along the Han River.", contexts: ["seoul", "study", "hobbies"], wordIds: ["jido", "beoseu", "pyo", "mul", "chulbalhada"] },
  { id: "taxi-ride", location: "A taxi to COEX", mapSubtitle: "Ride across Gangnam", title: "Tell the driver where to go", description: "Share your destination, check the fare, and get across town.", category: "Taxi & Transit", contexts: ["seoul", "work"], wordIds: ["taeksi", "mokjeokji", "yogeum", "gisanim", "juso"], bonus: true },
  { id: "gs25-stop", location: "GS25", title: "Make a quick convenience-store stop", description: "Pick up a snack, ask for a bag, and heat it up for the walk.", category: "Shopping & Snacks", contexts: ["food", "seoul", "study"], wordIds: ["pyeonuijeom", "bongtu", "halin", "deuda", "yeongsujeung"], bonus: true },
  { id: "coffee-order", location: "A café in Seongsu", mapSubtitle: "Coffee stop", title: "Order your coffee just right", description: "Choose it warm or iced, and tell the barista how you like it.", category: "Coffee & Cafés", contexts: ["food", "study", "friends"], wordIds: ["keopi", "aiseukeopi", "ttatteuthada", "sireop", "jumunhada"], bonus: true },
  { id: "coworker-school", location: "Lunch in Hongdae", mapSubtitle: "Talk about school", title: "Talk about school over lunch", description: "Swap a few stories about classes, studying, and the next exam.", category: "Work & Study", contexts: ["work", "study"], wordIds: ["dongnyo", "hakgyo", "sueop", "siheom", "gongbuhada"], bonus: true },
  { id: "family-catchup", location: "A family call", title: "Catch up with your family", description: "Ask how everyone is doing and share a small story from Seoul.", category: "Family & People", contexts: ["family", "study", "seoul"], wordIds: ["gajok", "bumonim", "jumal", "jinaeda", "anbu"], bonus: true },
  { id: "subway-reroute", location: "Seoul subway", title: "Reroute a changing commute", description: "Check a delay, switch lines, and see if you can still catch the last train.", category: "Transit plans", contexts: ["seoul", "work", "study"], wordIds: ["jiyeondoeda", "noseon", "galatada", "makcha", "unhaenghada"], bonus: true },
  { id: "seoul-gallery", location: "A Yongsan gallery", mapSubtitle: "Weekend art", title: "Find an exhibition for the weekend", description: "Check the entrance fee, pick a favorite work, and take your time looking.", category: "Art & culture", contexts: ["hobbies", "seoul", "friends"], wordIds: ["jeonsihoe", "ipjangnyo", "jakpum", "jeonsihada", "gamsanghada"], bonus: true },
  { id: "pharmacy", location: "Pharmacy", title: "Ask a pharmacist for help", description: "Explain how you feel and ask someone to repeat a question.", category: "Everyday help", contexts: ["seoul", "family"], wordIds: ["yakguk", "allereugi", "dowajuda", "eunggeupsil", "mul"] },
  { id: "quiet-hotel-room", location: "Your Seoul stay", title: "Ask for a quieter room", description: "Make a polite request, check what is possible, and ask about extra fees.", category: "Travel & stay", contexts: ["seoul", "study", "family"], wordIds: ["joyoteohada", "bakkuda", "yocheonghada", "ganeunghada", "chuga-yogeum"], bonus: true },
  { id: "gwangjang", location: "Gwangjang Market", title: "A market snack run", description: "Choose a bite, check the ingredients, and save the receipt.", category: "Food & Culture", contexts: ["food", "friends", "hobbies"], wordIds: ["gimbap", "allereugi", "jaeryo", "mul", "yeongsujeung"], bonus: true },
  { id: "rainy-commute", location: "Across Seoul", title: "A rainy commute", description: "Top up your transit card as traffic slows down.", category: "Work & Commute", contexts: ["work", "seoul", "study"], wordIds: ["gyotongkadeu", "jihacheol", "makhida", "hwanseung", "gojang-nada"], bonus: true },
  { id: "myeongdong-check-in", location: "Myeongdong", title: "Check in near Myeongdong", description: "Find your stay, hand over your bag, and check when check-in begins.", category: "Travel & Stay", contexts: ["seoul", "study", "work"], wordIds: ["jido", "juso", "sukso", "jim", "chekeuin"], bonus: true },
  { id: "myeongdong-snack", location: "Myeongdong", title: "Pick a street-food favorite", description: "Get a recommendation, check the spice, and take a snack to go.", category: "Food & Culture", contexts: ["food", "friends", "seoul", "study"], wordIds: ["menyu", "chucheonhada", "maepda", "gimbap", "pojanghada"], bonus: true },
  { id: "topik1-quick-replies", location: "TOPIK I · Quick replies", title: "Choose what fits the conversation", description: "Make sense of short questions, simple replies, and everyday details.", category: "TOPIK I exam practice", contexts: ["seoul", "food", "work", "study", "family"], questions: examRounds["topik1-quick-replies"], bonus: true },
  { id: "topik2-seoul-reading", location: "TOPIK II · Seoul reading", title: "Read between the Seoul lines", description: "Read a small chart, follow a story, and spot the main idea.", category: "TOPIK II exam practice", contexts: ["seoul", "work", "hobbies", "study"], questions: examRounds["topik2-seoul-reading"], bonus: true },
  { id: "gyeongbokgung-palace", location: "Gyeongbokgung Palace", mapSubtitle: "Royal courtyards", title: "A morning at the palace", description: "Find Gwanghwamun, try on a hanbok, and take a photo in the palace grounds.", category: "Seoul landmarks", contexts: ["seoul", "hobbies", "friends", "study"], wordIds: ["gyeongbokgung", "gung", "gwanghwamun", "hanbok", "sajin"], bonus: true },
  { id: "bukchon-hanok-village", location: "Bukchon Hanok Village", mapSubtitle: "Quiet hanok lanes", title: "A quiet hanok lane", description: "Walk through this living neighborhood gently: keep voices low and homes private.", category: "Seoul landmarks", contexts: ["seoul", "hobbies", "study"], wordIds: ["bukchon", "hanok", "golmok", "geotda", "joyoteohada"], bonus: true },
  { id: "insadong-stroll", location: "Insadong", mapSubtitle: "Tea & craft shops", title: "Find a small Seoul keepsake", description: "Stroll the lively street, stop for tea, and find a handmade gift.", category: "Seoul landmarks", contexts: ["seoul", "food", "friends", "hobbies"], wordIds: ["insadong", "cha", "gongye-pum", "geori", "sada"], bonus: true },
  { id: "cheonggyecheon-evening", location: "Cheonggyecheon", mapSubtitle: "An evening walk", title: "Follow the stream at dusk", description: "Slow down beside the water and notice how the city changes at night.", category: "Seoul landmarks", contexts: ["seoul", "hobbies", "study"], wordIds: ["cheonggyecheon", "sanchaek", "punggyeong", "bamm", "geotda"], bonus: true },
  { id: "namsan-sunset", location: "Namsan Seoul Tower", mapSubtitle: "Cable car & skyline", title: "Catch the city at sunset", description: "Ride up Namsan, look out over Seoul, and save the view in a photo.", category: "Seoul landmarks", contexts: ["seoul", "friends", "hobbies"], wordIds: ["namsan", "n-seoul-tower", "keibeulka", "jeonmang", "sajin"], bonus: true },
  { id: "changdeokgung-garden", location: "Changdeokgung Palace", mapSubtitle: "Palace garden", title: "Take the garden path", description: "Notice the palace garden, then share one detail that stayed with you.", category: "Seoul landmarks", contexts: ["seoul", "hobbies", "study"], wordIds: ["changdeokgung", "jeongwon", "munhwa", "yumul", "gwanramhada"], bonus: true },
  { id: "ddp-after-dark", location: "Dongdaemun Design Plaza", mapSubtitle: "Design after dark", title: "Explore DDP after dark", description: "Look around the curved landmark, then choose one exhibition or artwork to explore.", category: "Seoul landmarks", contexts: ["seoul", "hobbies", "friends"], wordIds: ["ddp", "geonchuk", "jeonsihoe", "jakpum", "ipjangnyo"], bonus: true },
  { id: "national-museum-day", location: "National Museum of Korea", mapSubtitle: "History & culture", title: "Choose an object with a story", description: "Find a historical object, read its description, and tell a friend what you learned.", category: "Seoul landmarks", contexts: ["seoul", "hobbies", "study", "family"], wordIds: ["national-museum", "munhwa", "yumul", "gwanramhada", "seolmyeong"], bonus: true },
  { id: "mangwon-market-run", location: "Mangwon Market", mapSubtitle: "Market snacks", title: "Pick a market snack", description: "Ask the price, choose something warm, and share a few bites as you explore.", category: "Seoul landmarks", contexts: ["seoul", "food", "friends"], wordIds: ["mangwon-sijang", "sijang", "tteokbokki", "mandu", "eolma"], bonus: true },
  { id: "coex-bongeunsa", location: "COEX & Bongeunsa", mapSubtitle: "A city inside the city", title: "Find a quiet corner at COEX", description: "Browse the huge indoor complex, then take a peaceful pause at nearby Bongeunsa.", category: "Seoul landmarks", contexts: ["seoul", "study", "hobbies"], wordIds: ["coex", "bongeunsa", "doseogwan", "chaek", "gonggan"], bonus: true },
  { id: "lotte-world-tower-view", location: "Lotte World Tower · Seoul Sky", mapSubtitle: "High above Seoul", title: "See Seoul from above", description: "Take the elevator up and describe the view from one of the city’s highest points.", category: "Seoul landmarks", contexts: ["seoul", "hobbies", "study"], wordIds: ["lotte-world-tower", "seoul-sky", "jeonmangdae", "nophda", "ellebeiteo"], bonus: true },
  { id: "seokchon-lake-loop", location: "Seokchon Lake", mapSubtitle: "Lakeside loop", title: "Take the long way around the lake", description: "Choose a gentle loop, spot the flowers, and decide whether to walk or ride.", category: "Seoul landmarks", contexts: ["seoul", "hobbies", "friends"], wordIds: ["seokchon-hosu", "hosu", "jajeongeo", "joging", "kkot"], bonus: true },
  { id: "banpo-rainbow-fountain", location: "Banpo Hangang Park", mapSubtitle: "Bridge lights & river", title: "A river evening in Banpo", description: "Watch the bridge lights by the river. Fountain shows are seasonal and weather-dependent.", category: "Seoul landmarks", contexts: ["seoul", "hobbies", "friends", "food"], wordIds: ["banpo-daegyo", "banpo-hangang-park", "hangang", "bunsu", "bich"], bonus: true },
  { id: "naksan-city-wall", location: "Naksan Park & Seoul City Wall", mapSubtitle: "A hilltop night view", title: "Follow the old city wall", description: "Take a steady walk along the wall and pause for a view over downtown Seoul.", category: "Seoul landmarks", contexts: ["seoul", "hobbies", "friends"], wordIds: ["naksan-park", "seoul-city-wall", "olagada", "jeonmang", "sanchaek"], bonus: true },
  { id: "gyeonghuigung-palace", location: "Gyeonghuigung Palace", mapSubtitle: "A quiet royal courtyard", title: "Find the palace of the west", description: "Walk the calm palace grounds, then follow the story toward Seodaemun.", category: "Seoul heritage", contexts: ["seoul", "hobbies", "study"], wordIds: ["gyeonghuigung", "gung", "geotda", "sajin", "munhwa"], bonus: true },
  { id: "seoul-history-museum", location: "Seoul Museum of History", mapSubtitle: "Old Seoul, one room at a time", title: "See how Seoul changed", description: "Read a short exhibit label and spot how the city has changed over time.", category: "Seoul heritage", contexts: ["seoul", "study", "hobbies"], wordIds: ["seoul-history-museum", "yumul", "sajin", "jido", "munhwa"], bonus: true },
  { id: "donuimun-village", location: "Donuimun Museum Village", mapSubtitle: "Preserved neighborhood lanes", title: "Explore a historic lane", description: "Follow a small lane of old Seoul and notice what feels different today.", category: "Seoul heritage", contexts: ["seoul", "hobbies", "friends"], wordIds: ["donuimun-museum-village", "golmok", "geori", "hanok", "punggyeong"], bonus: true },
  { id: "dongnimmun-gate", location: "Dongnimmun Gate", mapSubtitle: "Independence Gate", title: "Meet by the old gate", description: "Find a landmark beside the city wall and share its story with a friend.", category: "Seoul heritage", contexts: ["seoul", "friends", "study"], wordIds: ["dongnimmun", "seoul-city-wall", "yeoksa", "jido", "sajin"], bonus: true },
  { id: "seodaemun-park", location: "Seodaemun Independence Park", mapSubtitle: "An open-air history walk", title: "Close the loop in Seodaemun", description: "Take a quiet park walk and recap one thing you learned along the way.", category: "Seoul heritage", contexts: ["seoul", "hobbies", "study"], wordIds: ["seodaemun-independence-park", "sanchaek", "punggyeong", "munhwa", "yeoksa"], bonus: true },
  { id: "ttukseom-riverside", location: "Ttukseom Hangang Park", mapSubtitle: "A riverside bike ride", title: "Take the river path", description: "Choose a bike or a slow walk and follow the Han River through the park.", category: "Parks & outdoors", contexts: ["seoul", "hobbies", "friends"], wordIds: ["ttukseom-hangang-park", "hangang", "jajeongeo", "sanchaek", "punggyeong"], bonus: true },
  { id: "konkuk-lunch", location: "Konkuk University", mapSubtitle: "Lunch near campus", title: "Find a lunch spot near campus", description: "Meet a friend after class, choose a menu, and ask for a recommendation.", category: "Campus & food", contexts: ["food", "friends", "study"], wordIds: ["konkuk-university", "menyu", "chucheonhada", "gimbap", "keopi"], bonus: true },
  { id: "childrens-grand-park", location: "Children's Grand Park", mapSubtitle: "Gardens and open paths", title: "Take a garden break", description: "Follow a leafy path, spot the flowers, and enjoy a slower afternoon.", category: "Parks & outdoors", contexts: ["seoul", "hobbies", "family"], wordIds: ["childrens-grand-park", "kkot", "jajeongeo", "sanchaek", "sajin"], bonus: true },
  { id: "achasan-trail", location: "Achasan", mapSubtitle: "A hilltop view of Seoul", title: "Climb for the city view", description: "Take the trail at your own pace and look out across eastern Seoul.", category: "Parks & outdoors", contexts: ["seoul", "hobbies", "study"], wordIds: ["achasan", "olagada", "jeonmang", "punggyeong", "joging"], bonus: true },
  { id: "suwon-station", location: "Suwon Station", mapSubtitle: "Start the day trip", title: "Set off for Suwon", description: "Check the station, find the right exit, and get ready for a day out.", category: "Day trips", contexts: ["seoul", "study", "friends"], wordIds: ["yeok", "pyo", "chulgu", "jido", "chulbalhada"], bonus: true },
  { id: "paldalmun-gate", location: "Paldalmun Gate", mapSubtitle: "The south gate of Hwaseong", title: "Find the southern gate", description: "Meet near the gate and check where the fortress trail begins.", category: "Suwon heritage", contexts: ["seoul", "friends", "study"], wordIds: ["paldalmun", "hwaseong-fortress", "yeoksa", "sajin", "geotda"], bonus: true },
  { id: "suwon-market", location: "A market in old Suwon", mapSubtitle: "A traditional market break", title: "Choose a market snack", description: "Check the price, pick something warm, and save room for the walk.", category: "Day trips & food", contexts: ["food", "friends", "seoul"], wordIds: ["sijang", "eolma", "mandu", "sada", "gimbap"], bonus: true },
  { id: "suwon-haenggung", location: "Hwaseong Haenggung", mapSubtitle: "The temporary palace", title: "Step into the palace courtyard", description: "Explore the royal grounds and notice one detail worth remembering.", category: "Suwon heritage", contexts: ["seoul", "hobbies", "study"], wordIds: ["suwon-haenggung", "hanbok", "gung", "gwanramhada", "sajin"], bonus: true },
  { id: "banghwasuryujeong", location: "Banghwasuryujeong Pavilion", mapSubtitle: "A pond-side pause", title: "Take in the pavilion view", description: "Slow down beside Yongyeon Pond and describe the view from the pavilion.", category: "Suwon heritage", contexts: ["seoul", "hobbies", "friends"], wordIds: ["banghwasuryujeong", "jeonmang", "punggyeong", "sanchaek", "mul"], bonus: true },
  ...everydayMissions
];
for (const mission of routeMissions) {
  const scene = scenes.find(scene => scene.id === mission.id);
  if (scene) mission.phraseIds = scene.pairs.flatMap(({prompt,answer}) => [prompt.id, answer.id]);
}

export const mapChapters = [
  {
    id: "seoul-day", title: "A day around Seoul", area: "Seongsu · Hongdae · Yeouido",
    description: "Follow the original neighborhood route from Seongsu to the Han River.",
    image: "./assets/seoul-route-map.jpg",
    alt: "Watercolor Seoul map connecting neighborhood cafés, lively streets, and the Han River.",
    missionIds: ["seongsu", "coffee-order", "hongdae", "coworker-school", "yeouido"],
    points: [[35, 50], [45, 68], [57, 48], [66, 67], [83, 48]]
  },
  {
    id: "royal-seoul", title: "Royal Seoul", area: "Palaces · hanok lanes · stream",
    description: "Wander from palace courtyards through quiet hanok lanes and old Seoul streets.",
    image: "./assets/royal-seoul-map.jpg",
    alt: "Watercolor route through palace courtyards, hanok lanes, tea shops, gardens, and Cheonggyecheon.",
    missionIds: ["gyeongbokgung-palace", "bukchon-hanok-village", "insadong-stroll", "changdeokgung-garden", "cheonggyecheon-evening"],
    points: [[36, 51], [48, 42], [59, 55], [71, 45], [83, 51]]
  },
  {
    id: "old-seoul-evening", title: "Old Seoul after dark", area: "Myeongdong · markets · city wall",
    description: "Check in, find a market snack, and follow the evening lights toward Naksan.",
    image: "./assets/downtown-seoul-map.jpg",
    alt: "Watercolor Seoul evening route past market stalls, DDP, the old city wall, and Myeongdong lights.",
    missionIds: ["myeongdong-check-in", "myeongdong-snack", "gwangjang", "ddp-after-dark", "naksan-city-wall"],
    points: [[36, 48], [47, 57], [58, 43], [70, 56], [83, 48]]
  },
  {
    id: "river-and-views", title: "River & city views", area: "Mangwon · Banpo · Namsan",
    description: "Follow the river from a neighborhood market toward museums and hilltop views.",
    image: "./assets/river-seoul-map.jpg",
    alt: "Watercolor Seoul river route from a neighborhood market past Banpo, a museum, and Namsan.",
    missionIds: ["mangwon-market-run", "banpo-rainbow-fountain", "national-museum-day", "seoul-gallery", "namsan-sunset"],
    points: [[36, 48], [48, 57], [60, 44], [71, 56], [83, 48]]
  },
  {
    id: "gangnam-jamsil", title: "Gangnam to Jamsil", area: "COEX · Bongeunsa · Seokchon",
    description: "Ride across Gangnam, pause by the lake, and finish high above the city.",
    image: "./assets/gangnam-seoul-map.jpg",
    alt: "Watercolor route through COEX, Bongeunsa, Seokchon Lake, and the Lotte World Tower skyline.",
    missionIds: ["taxi-ride", "coex-bongeunsa", "subway-reroute", "seokchon-lake-loop", "lotte-world-tower-view"],
    points: [[36, 50], [48, 43], [60, 56], [72, 44], [84, 52]]
  },
  {
    id: "everyday-seoul", title: "An everyday Seoul day", area: "Your stay · corner shop · commute",
    description: "Make a few familiar stops and end the day with a call home.",
    image: "./assets/everyday-seoul-map.jpg",
    alt: "Watercolor everyday Seoul route past a hotel, convenience store, subway, and a quiet room.",
    missionIds: ["quiet-hotel-room", "pharmacy", "gs25-stop", "rainy-commute", "family-catchup"],
    points: [[35, 35], [47, 67], [59, 38], [71, 67], [83, 36]]
  },
  {
    id: "seodaemun-walk", title: "Old Seoul westward", area: "Gyeonghuigung · Donuimun · Seodaemun",
    description: "Walk from a quiet palace through old city streets toward Seodaemun.",
    image: "./assets/seodaemun-route-map.jpg",
    alt: "Watercolor walking route through a historic Seoul palace, hanok lanes, old city wall, and leafy museum courtyard.",
    missionIds: ["gyeonghuigung-palace", "seoul-history-museum", "donuimun-village", "dongnimmun-gate", "seodaemun-park"],
    points: [[36, 50], [46, 42], [57, 55], [69, 44], [82, 52]]
  },
  {
    id: "eastern-parks", title: "Eastern Seoul outdoors", area: "Ttukseom · Konkuk · Achasan",
    description: "Follow the river past neighborhood parks and finish with a view over eastern Seoul.",
    image: "./assets/eastern-parks-map.jpg",
    alt: "Watercolor route along the Han River in eastern Seoul, with Ttukseom lawns, a cycling path, trees, and distant rooftops.",
    missionIds: ["ttukseom-riverside", "konkuk-lunch", "childrens-grand-park", "achasan-trail"],
    points: [[39, 49], [53, 43], [67, 57], [82, 49]]
  },
  {
    id: "suwon-day", title: "A Suwon fortress day", area: "Suwon Station · Hwaseong · Haenggung",
    description: "Take a day trip south for Suwon's market, royal courtyard, and UNESCO-listed fortress.",
    image: "./assets/suwon-fortress-map.jpg",
    alt: "Watercolor route through Suwon's stone fortress walls, traditional gate, palace rooftops, and market lane.",
    missionIds: ["suwon-station", "paldalmun-gate", "suwon-market", "suwon-haenggung", "banghwasuryujeong"],
    points: [[35, 50], [46, 42], [57, 55], [69, 44], [82, 52]]
  }
];
export const mappedMissionIds = new Set(mapChapters.flatMap((chapter) => chapter.missionIds));
export function getMissionDifficulty(mission) {
  if (mission.questions?.length) return Number(mission.questions[0].level) === 2 ? 2 : 1;
  const levels = (mission.wordIds || []).map((id) => vocabulary.find((item) => item.id === id)?.level);
  const topikOneCount = levels.filter((level) => level === 1).length;
  const topikTwoCount = levels.filter((level) => level === 2).length;
  return topikTwoCount > topikOneCount ? 2 : 1;
}

export function getMissionsByDifficulty(missions = routeMissions) {
  return [...missions].sort((a, b) => getMissionDifficulty(a) - getMissionDifficulty(b) || routeMissions.indexOf(a) - routeMissions.indexOf(b));
}

export function makeRoutePath(points) {
  if (points.length < 2) return "";
  return points.slice(0, -1).map((_, index) => makeRouteSegment(points, index)).join(" ");
}

export function makeRouteSegment(points, index) {
  const coordinates = points.map(([top, left]) => [left, top]);
  const previous = coordinates[index - 1] || coordinates[index];
  const current = coordinates[index];
  const next = coordinates[index + 1];
  const following = coordinates[index + 2] || next;
  const controlOne = [current[0] + (next[0] - previous[0]) / 6, current[1] + (next[1] - previous[1]) / 6];
  const controlTwo = [next[0] - (following[0] - current[0]) / 6, next[1] - (following[1] - current[1]) / 6];
  return `M ${current[0]} ${current[1]} C ${controlOne[0]} ${controlOne[1]} ${controlTwo[0]} ${controlTwo[1]} ${next[0]} ${next[1]}`;
}

