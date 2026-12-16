// Compact sets share a sentence frame so the learner can swap one noun at a time.
// Each word includes its own example and English gloss in the library.
const sets = [
  ["Coffee & cafés",1,"* 한 잔 주세요.","One *, please.",[
    "아메리카노|amerikano|Americano","라테|rate|latte","카푸치노|kapuchino|cappuccino","콜드브루|koldeubeuru|cold brew","녹차|nokcha|green tea",
    "홍차|hongcha|black tea","유자차|yujacha|citron tea","생강차|saenggangcha|ginger tea","레모네이드|remoneideu|lemonade","주스|juseu|juice"
  ]],
  ["Coffee & cafés",2,"* 좀 더 주세요.","Could I have some more *?",[
    "얼음|eoreum|ice","설탕|seoltang|sugar","꿀|kkul|honey","우유|uyu|milk","두유|duyu|soy milk",
    "크림|keurim|cream","뜨거운 물|tteugeoun mul|hot water","찬물|chanmul|cold water","냅킨|naepkin|napkins","빨대|ppaldae|straws"
  ]],
  ["Food & drink",1,"오늘 점심은 *예요.","I’m having * for lunch today.",[
    "불고기|bulgogi|bulgogi","찌개|jjigae|stew","비빔국수|bibimguksu|spicy mixed noodles","김치찌개|gimchijjigae|kimchi stew","잡채|japchae|glass noodles",
    "칼국수|kalguksu|knife-cut noodles","카레|kare|curry","두부|dubu|tofu","샌드위치|saendeuwichi|a sandwich","피자|pija|pizza"
  ]],
  ["Food & drink",1,"저는 *을 좋아해요.","I like *.",[
    "삼겹살|samgyeopsal|pork belly","비빔밥|bibimbap|mixed rice","김치전|gimchijeon|kimchi pancakes","냉면|naengmyeon|cold noodles","라면|ramyeon|instant noodles",
    "치킨|chikin|fried chicken","계란|gyeran|eggs","생선|saengseon|fish","소금|sogeum|salt","빵|ppang|bread"
  ]],
  ["Shopping & snacks",1,"* 한 개만 주세요.","Just one *, please.",[
    "사과|sagwa|apple","딸기|ttalgi|strawberry","복숭아|boksunga|peach","바나나|banana|banana","감|gam|persimmon",
    "귤|gyul|mandarin orange","수박|subak|watermelon","배|bae|pear","토마토|tomato|tomato","오이|oi|cucumber"
  ]],
  ["Shopping & snacks",2,"여기서 *도 팔아요?","Do you also sell * here?",[
    "도시락|dosirak|boxed lunches","삼각김밥|samgakgimbap|rice triangles","컵라면|keomnamyeon|cup noodles","과자|gwaja|snacks","초콜릿|chokollit|chocolate",
    "껌|kkeom|gum","아이스크림|aiseukeurim|ice cream","생수|saengsu|bottled water","탄산수|tansansu|sparkling water","맥주|maekju|beer"
  ]],
  ["Shopping & snacks",2,"* 어디에 있어요?","Where can I find the *?",[
    "우산|usan|umbrellas","마스크|maseukeu|masks","물티슈|multisyu|wet wipes","휴지|hyuji|tissues","건전지|geonjeonji|batteries",
    "충전기|chungjeongi|chargers","비누|binu|soap","칫솔|chitsol|toothbrushes","치약|chiyak|toothpaste","샴푸|syampu|shampoo"
  ]],
  ["Taxi & transit",1,"*까지 가 주세요.","Please take me to the *.",[
    "공항|gonghang|airport","호텔|hotel|hotel","병원|byeongwon|hospital","백화점|baekhwajeom|department store","은행|eunhaeng|bank",
    "우체국|ucheguk|post office","경찰서|gyeongchalseo|police station","버스 정류장|beoseu jeongnyujang|bus stop","터미널|teomineol|terminal","기차역|gichayeok|train station"
  ]],
  ["Taxi & transit",2,"*에서 내려 주세요.","Please let me off at the *.",[
    "사거리|sageori|intersection","횡단보도|hoengdanbodo|crosswalk","신호등 앞|sinhodeung ap|traffic light","정문|jeongmun|main gate","후문|humun|back gate",
    "입구|ipgu|entrance","건너편|geonneopyeon|opposite side","모퉁이|motungi|corner","주차장|juchajang|parking lot","큰길|keungil|main road"
  ]],
  ["Transit plans",2,"* 어디예요?","Where is the *?",[
    "승강장|seunggangjang|platform","개찰구|gaechalgu|ticket gate","매표소|maepyoso|ticket office","계단|gyedan|staircase","에스컬레이터|eseukeolleiteo|escalator",
    "안내소|annaeso|information desk","보관함|bogwanham|locker","환승역|hwanseungyeok|transfer station","종점|jongjeom|last stop","택시 승강장|taeksi seunggangjang|taxi stand"
  ]],
  ["Travel & stay",1,"* 있어요?","Do you have a *?",[
    "수건|sugeon|towel","베개|begae|pillow","이불|ibul|blanket","침대|chimdae|bed","냉장고|naengjanggo|refrigerator",
    "세탁기|setakgi|washing machine","드라이기|deuraigi|hair dryer","옷걸이|otgeori|hanger","열쇠|yeolsoe|key","콘센트|konsenteu|power outlet"
  ]],
  ["Everyday help",1,"* 쪽이 아파요.","I have pain around my *.",[
    "머리|meori|head","목|mok|throat","어깨|eokkae|shoulder","허리|heori|lower back","무릎|mureup|knee",
    "발목|balmok|ankle","팔|pal|arm","손목|sonmok|wrist","귀|gwi|ear","눈|nun|eye"
  ]],
  ["Everyday help",2,"* 좀 보여 주세요.","Could you show me the *?",[
    "약|yak|medicine","감기약|gamgiyak|cold medicine","소화제|sohwaje|digestive medicine","진통제|jintongje|pain reliever","반창고|banchanggo|adhesive bandages",
    "연고|yeongo|ointment","체온계|che-on-gye|thermometer","처방전|cheobangjeon|prescription","설명서|seolmyeongseo|instructions","안약|anyak|eye drops"
  ]],
  ["Family & people",1,"*한테 전화했어요.","I called my *.",[
    "엄마|eomma|mom","아빠|appa|dad","할머니|halmeoni|grandmother","할아버지|harabeoji|grandfather","동생|dongsaeng|younger sibling",
    "친구|chingu|friend","사촌|sachon|cousin","삼촌|samchon|uncle","이모|imo|maternal aunt","조카|joka|niece or nephew"
  ]],
  ["Work & study",1,"*에서 만나요.","Let’s meet at the *.",[
    "교실|gyosil|classroom","교무실|gyomusil|teachers’ office","운동장|undongjang|playing field","강당|gangdang|auditorium","식당|sikdang|restaurant",
    "카페|kape|café","사무실|samusil|office","회의실|hoeuisil|meeting room","학원|hagwon|academy","회사|hoesa|workplace"
  ]],
  ["Work & study",2,"* 준비 다 됐어요?","Is everything ready for the *?",[
    "회의|hoeui|meeting","발표|balpyo|presentation","면접|myeonjeop|interview","행사|haengsa|event","여행|yeohaeng|trip",
    "소풍|sopung|school outing","졸업식|joreopsik|graduation ceremony","입학식|iphaksik|entrance ceremony","공연|gongyeon|performance","축제|chukje|festival"
  ]],
  ["Work & study",1,"* 좀 빌려줄래요?","Could you lend me your *?",[
    "연필|yeonpil|pencil","볼펜|bolpen|pen","노트|noteu|notebook","종이|jongi|paper","가위|gawi|scissors",
    "사전|sajeon|dictionary","교과서|gyogwaseo|textbook","지우개|jiugae|eraser","노트북|noteubuk|laptop","휴대폰|hyudaepon|mobile phone"
  ]],
  ["Seoul landmarks",1,"*에 가 봤어요?","Have you been to *?",[
    "성수동|seongsudong|Seongsu-dong","홍대|hongdae|Hongdae","명동|myeongdong|Myeongdong","강남|gangnam|Gangnam","서울숲|seoulsup|Seoul Forest",
    "여의도|yeouido|Yeouido","이태원|itaewon|Itaewon","신촌|sinchon|Sinchon","한남동|hannamdong|Hannam-dong","광장시장|gwangjangsijang|Gwangjang Market"
  ]],
  ["Art & culture",2,"주말에 * 어때요?","How about * this weekend?",[
    "등산|deungsan|hiking","수영|suyeong|swimming","운동|undong|exercise","쇼핑|syoping|shopping","영화|yeonghwa|a movie",
    "야구|yagu|baseball","축구|chukgu|soccer","테니스|teniseu|tennis","노래방|noraebang|karaoke","캠핑|kaemping|camping"
  ]],
  ["Travel & stay",2,"*도 챙겼어요?","Did you pack your * too?",[
    "지갑|jigap|wallet","현금|hyeongeum|cash","카드|kadeu|card","동전|dongjeon|coins","신분증|sinbunjeung|ID",
    "비행기 표|bihaenggi pyo|plane ticket","안경|angyeong|glasses","선글라스|seongeullaseu|sunglasses","모자|moja|hat","이어폰|ieopon|earphones"
  ]]
];

export const travelWords = sets.flatMap(([category,level,ko,en,rows]) => rows.map(row => {
  const [form,romanization,meaning] = row.split("|");
  return {id:"travel-"+romanization.replaceAll(" ","-"), form,romanization,meaning,
    category,level,partOfSpeech:"noun",example:ko.replace("*",form),translation:en.replace("*",meaning),note:"",review:true};
}));
