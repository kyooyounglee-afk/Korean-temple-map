// 대한민국 유명 사찰 데이터
const temples = [
  {
    id: 1,
    name: "불국사",
    nameEn: "Bulguksa Temple",
    region: "경북",
    address: "경상북도 경주시 불국로 385",
    lat: 35.7902,
    lng: 129.3322,
    phone: "054-746-9913",
    website: "https://www.bulguksa.or.kr",
    order: "대한불교조계종",
    founded: "528년 (법흥왕)",
    hours: {
      summer: "09:00 - 18:00",
      winter: "09:00 - 17:00",
      holiday: "연중무휴"
    },
    admission: "성인 6,000원 / 청소년 4,000원 / 어린이 3,000원",
    description: "유네스코 세계문화유산으로 등재된 대한민국 대표 사찰입니다. 신라 법흥왕 때 창건되어 경덕왕 때 김대성이 중창했습니다. 석가탑과 다보탑, 청운교와 백운교 등 국보가 다수 있습니다.",
    history: "528년 법흥왕이 창건하였으며, 751년 경덕왕 때 김대성이 중창하였습니다. 임진왜란 때 소실된 것을 이후 여러 차례 중수하였고, 1969년부터 1973년까지 대대적인 복원 공사를 거쳐 오늘에 이르고 있습니다.",
    highlights: [
      "석가탑 (국보 제21호)",
      "다보탑 (국보 제20호)",
      "청운교·백운교 (국보 제23호)",
      "극락전",
      "대웅전",
      "자하문"
    ],
    treasures: [
      { name: "석가탑", description: "국보 제21호, 신라시대 3층 석탑의 전형" },
      { name: "다보탑", description: "국보 제20호, 독특한 구조의 석탑" },
      { name: "청운교·백운교", description: "국보 제23호, 사찰 입구의 계단식 석교" },
      { name: "금동비로자나불좌상", description: "국보 제26호" },
      { name: "금동아미타여래좌상", description: "국보 제27호" }
    ],
    image: "",
    popular: true
  },
  {
    id: 2,
    name: "석굴암",
    nameEn: "Seokguram Grotto",
    region: "경북",
    address: "경상북도 경주시 불국로 873-243",
    lat: 35.7951,
    lng: 129.3494,
    phone: "054-746-9933",
    website: "https://www.bulguksa.or.kr",
    order: "대한불교조계종",
    founded: "751년 (경덕왕)",
    hours: {
      summer: "09:00 - 18:00",
      winter: "09:00 - 17:00",
      holiday: "연중무휴"
    },
    admission: "성인 6,000원 (불국사 통합 입장권 8,000원)",
    description: "유네스코 세계문화유산으로 등재된 석굴 사원입니다. 경덕왕 때 김대성이 창건하였으며, 화강암으로 조성된 인공 석굴과 본존불이 유명합니다. 불국사와 함께 대한민국 대표 불교 유적지입니다.",
    history: "751년 경덕왕 때 김대성이 창건을 시작하여 774년 혜공왕 때 완성되었습니다. 조선시대 이후 방치되었다가 1913년 일제강점기 때 복원 공사가 이루어졌고, 1960년대 대대적인 보수 공사를 거쳤습니다.",
    highlights: [
      "석굴암 본존불 (국보 제24호)",
      "석굴암 석굴",
      "팔부신중상",
      "사천왕상",
      "감실과 보살상"
    ],
    treasures: [
      { name: "석굴암 본존불", description: "국보 제24호, 석굴암 중앙에 위치한 석조여래좌상" },
      { name: "석굴암", description: "국보, 인공 석굴 사원" }
    ],
    image: "",
    popular: true
  },
  {
    id: 3,
    name: "해인사",
    nameEn: "Haeinsa Temple",
    region: "경남",
    address: "경상남도 합천군 가야면 해인사길 122",
    lat: 35.8011,
    lng: 128.0960,
    phone: "055-934-3000",
    website: "https://www.haeinsa.or.kr",
    order: "대한불교조계종",
    founded: "802년 (애장왕)",
    hours: {
      summer: "08:30 - 18:00",
      winter: "08:30 - 17:00",
      holiday: "연중무휴"
    },
    admission: "성인 3,000원 / 청소년 1,500원 / 어린이 1,000원",
    description: "유네스코 세계유산인 팔만대장경(고려대장경)을 보관하고 있는 천년 고찰입니다. 팔만대장경판과 장경판전은 유네스코 세계기록유산으로도 등재되어 있습니다. 가야산 국립공원에 위치한 대표적인 사찰입니다.",
    history: "802년 애장왕 때 순응과 이정 두 스님이 창건하였습니다. 고려시대에는 팔만대장경을 제작하여 보관하게 되었고, 조선시대에도 주요 사찰로 유지되었습니다. 한국전쟁 때도 큰 피해 없이 보존되었습니다.",
    highlights: [
      "팔만대장경판 (국보 제32호)",
      "장경판전 (국보 제52호)",
      "대적광전",
      "응진전",
      "구광루"
    ],
    treasures: [
      { name: "팔만대장경판", description: "국보 제32호, 고려시대 제작된 8만여 장의 대장경 목판" },
      { name: "장경판전", description: "국보 제52호, 팔만대장경을 보관하는 건물" },
      { name: "해인사 대적광전", description: "보물, 해인사의 중심 법당" }
    ],
    image: "",
    popular: true
  },
  {
    id: 4,
    name: "통도사",
    nameEn: "Tongdosa Temple",
    region: "경남",
    address: "경상남도 양산시 하북면 통도사로 108",
    lat: 35.4879,
    lng: 129.0647,
    phone: "055-382-1001",
    website: "https://www.tongdosa.or.kr",
    order: "대한불교조계종",
    founded: "646년 (선덕여왕)",
    hours: {
      summer: "08:30 - 18:00",
      winter: "08:30 - 17:00",
      holiday: "연중무휴"
    },
    admission: "성인 3,000원 / 청소년 1,500원 / 어린이 1,000원",
    description: "유네스코 세계유산으로 등재된 사찰입니다. 자장율사가 창건하였으며, 부처님 진신사리를 봉안한 적멸보궁이 있는 것으로 유명합니다. 영축산에 위치한 3대 사찰 중 하나입니다.",
    history: "646년 선덕여왕 때 자장율사가 창건하였습니다. 부처님의 진신사리와 가사를 봉안하여 '부처님이 계신 절'이라는 의미를 지니고 있습니다. 임진왜란 때 소실되었으나 이후 중건되었습니다.",
    highlights: [
      "적멸보궁 (부처님 진신사리 봉안)",
      "대웅전 (보물)",
      "금강계단",
      "용화전",
      "일주문"
    ],
    treasures: [
      { name: "통도사 대웅전", description: "보물, 통도사의 중심 법당" },
      { name: "통도사 금강계단", description: "보물, 불교 의식용 계단" },
      { name: "통도사 청동은입사향완", description: "보물, 고려시대 청동 향로" }
    ],
    image: "",
    popular: true
  },
  {
    id: 5,
    name: "직지사",
    nameEn: "Jikjisa Temple",
    region: "경북",
    address: "경상북도 김천시 대항면 직지사길 95",
    lat: 36.1175,
    lng: 128.0076,
    phone: "054-429-1700",
    website: "https://www.jikjisa.or.kr",
    order: "대한불교조계종",
    founded: "418년 (눌지왕)",
    hours: {
      summer: "08:30 - 18:00",
      winter: "08:30 - 17:00",
      holiday: "연중무휴"
    },
    admission: "무료",
    description: "신라 눌지왕 때 아도화상이 창건한 천년 고찰입니다. '직지'라는 이름은 '직접 가리킨다'는 의미로, 선불교의 전통을 계승하는 사찰입니다. 황악산에 위치해 있으며, 봄철 벚꽃이 유명합니다.",
    history: "418년 눌지왕 때 아도화상이 창건하였습니다. 고려시대에는 보조국사 지눌이 머물렀으며, 조선시대에는 왕실의 지원을 받은 주요 사찰이었습니다. 한국전쟁 때 일부 소실되었으나 복원되었습니다.",
    highlights: [
      "대웅전 (보물)",
      "삼성각",
      "범종각",
      "일주문과 벚꽃길",
      "비로전"
    ],
    treasures: [
      { name: "직지사 대웅전", description: "보물, 조선시대 건축의 아름다움을 보여주는 법당" },
      { name: "직지사 석조여래좌상", description: "보물, 고려시대 석불" }
    ],
    image: "",
    popular: true
  },
  {
    id: 6,
    name: "범어사",
    nameEn: "Beomeosa Temple",
    region: "부산",
    address: "부산광역시 금정구 범어사로 250",
    lat: 35.2838,
    lng: 129.0736,
    phone: "051-508-3122",
    website: "https://www.beomeosa.or.kr",
    order: "대한불교조계종",
    founded: "678년 (문무왕)",
    hours: {
      summer: "08:30 - 18:00",
      winter: "08:30 - 17:00",
      holiday: "연중무휴"
    },
    admission: "성인 3,000원 / 청소년 1,500원 / 어린이 1,000원",
    description: "부산 금정산에 위치한 대표적인 사찰입니다. 신라 문무왕 때 의상대사가 창건하였으며, 산세가 아름답고 도심과 가까워 많은 사람들이 찾는 사찰입니다. 금정산성과 함께 관광 명소입니다.",
    history: "678년 문무왕 때 의상대사가 창건하였습니다. 임진왜란 때 소실되었다가 1602년에 중건되었고, 그 후 여러 차례 보수와 증축이 이루어졌습니다. 한국전쟁 때도 큰 피해를 입었으나 복원되었습니다.",
    highlights: [
      "대웅전 (보물)",
      "삼층석탑",
      "범어사 일주문",
      "금정산성",
      "범어사 성보박물관"
    ],
    treasures: [
      { name: "범어사 대웅전", description: "보물, 조선후기 건축의 대표적인 법당" },
      { name: "범어사 삼층석탑", description: "보물, 고려시대 석탑" },
      { name: "범어사 괘불탱", description: "보물, 조선시대 불화" }
    ],
    image: "",
    popular: true
  },
  {
    id: 7,
    name: "화엄사",
    nameEn: "Hwaeomsa Temple",
    region: "전남",
    address: "전라남도 구례군 마산면 화엄사로 539",
    lat: 35.2630,
    lng: 127.4966,
    phone: "061-782-7600",
    website: "https://www.hwaeomsa.or.kr",
    order: "대한불교조계종",
    founded: "544년 (진흥왕)",
    hours: {
      summer: "08:30 - 18:00",
      winter: "08:30 - 17:00",
      holiday: "연중무휴"
    },
    admission: "성인 3,000원 / 청소년 1,500원 / 어린이 1,000원",
    description: "지리산 자락에 위치한 거대 사찰입니다. 신라 진흥왕 때 연기조사가 창건하였으며, 국보와 보물이 많은 유서 깊은 사찰입니다. 특히 각황전과 사자탑이 유명합니다.",
    history: "544년 진흥왕 때 연기조사가 창건하였습니다. 임진왜란 때 대부분 소실되었으나, 17세기 이후 차례로 중건되었습니다. 각황전은 조선후기 대표적인 불전 건축물입니다.",
    highlights: [
      "각황전 (국보 제67호)",
      "사자탑 (보물)",
      "대웅전",
      "각황전 앞 석등 (국보 제12호)",
      "구층암"
    ],
    treasures: [
      { name: "각황전", description: "국보 제67호, 조선후기 대표 목조 건축물" },
      { name: "화엄사 석등", description: "국보 제12호, 통일신라시대 석등" },
      { name: "화엄사 사자탑", description: "보물, 독특한 사자 조각 석탑" },
      { name: "화엄사 대웅전", description: "보물" }
    ],
    image: "",
    popular: true
  },
  {
    id: 8,
    name: "송광사",
    nameEn: "Songgwangsa Temple",
    region: "전남",
    address: "전라남도 순천시 송광면 송광사안길 100",
    lat: 34.9976,
    lng: 127.2756,
    phone: "061-755-0107",
    website: "https://www.songgwangsa.or.kr",
    order: "대한불교조계종",
    founded: "9세기 후반",
    hours: {
      summer: "08:30 - 18:00",
      winter: "08:30 - 17:00",
      holiday: "연중무휴"
    },
    admission: "무료",
    description: "한국 불교 삼보사찰 중 승보사찰(僧寶寺刹)로, 스님들이 수행하는 도량으로 유명합니다. 고려시대 보조국사 지눌이 머물렀으며, 조계종의 근본 도량입니다.",
    history: "9세기 후반에 창건되었으며, 고려시대 보조국사 지눌이 이곳에서 정혜결사 운동을 펼치며 선불교의 중흥을 이끌었습니다. 조선시대에도 주요 선원으로 유지되었습니다.",
    highlights: [
      "국사전 (국보)",
      "대웅전",
      "응진전",
      "삼성각",
      "송광사 성보박물관"
    ],
    treasures: [
      { name: "송광사 국사전", description: "국보, 고려시대 건축의 백미" },
      { name: "송광사 대웅전", description: "보물" },
      { name: "송광사 목조삼존불감", description: "국보" },
      { name: "고려 고승 진영", description: "국보, 16명의 고승 초상화" }
    ],
    image: "",
    popular: true
  },
  {
    id: 9,
    name: "수덕사",
    nameEn: "Sudeoksa Temple",
    region: "충남",
    address: "충청남도 예산군 덕산면 수덕사안길 79",
    lat: 36.6494,
    lng: 126.6137,
    phone: "041-337-0161",
    website: "https://www.sudeoksa.or.kr",
    order: "대한불교조계종",
    founded: "599년 (백제 법왕)",
    hours: {
      summer: "08:30 - 18:00",
      winter: "08:30 - 17:00",
      holiday: "연중무휴"
    },
    admission: "무료",
    description: "충남 예산 덕숭산에 위치한 고찰입니다. 백제 법왕 때 창건되었으며, 대웅전은 현존하는 목조 건축물 중 가장 오래된 것 중 하나입니다. 만공스님이 머물렀던 근대 불교의 중심지입니다.",
    history: "599년 백제 법왕 때 창건되었습니다. 대웅전은 조선 초기에 건립된 것으로 추정되며, 한국전쟁 때도 화를 면하여 원형을 잘 보존하고 있습니다. 근대에는 만공스님이 이곳에서 수행하며 선풍을 크게 떨쳤습니다.",
    highlights: [
      "대웅전 (국보 제49호)",
      "만공탑",
      "수덕사 성보박물관",
      "삼층석탑",
      "일주문"
    ],
    treasures: [
      { name: "수덕사 대웅전", description: "국보 제49호, 현존 최고(最古)의 목조 건축물" },
      { name: "수덕사 삼층석탑", description: "보물" }
    ],
    image: "",
    popular: true
  },
  {
    id: 10,
    name: "부석사",
    nameEn: "Buseoksa Temple",
    region: "경북",
    address: "경상북도 영주시 부석면 부석사로 345",
    lat: 36.9982,
    lng: 128.6874,
    phone: "054-633-3310",
    website: "https://www.buseoksa.or.kr",
    order: "대한불교조계종",
    founded: "676년 (문무왕)",
    hours: {
      summer: "09:00 - 18:00",
      winter: "09:00 - 17:00",
      holiday: "연중무휴"
    },
    admission: "성인 2,500원 / 청소년 1,500원 / 어린이 1,000원",
    description: "유네스코 세계유산에 등재된 사찰입니다. 신라 문무왕 때 의상대사가 화엄사상의 근본 도량으로 창건하였으며, 무량수전과 소조여래좌상이 유명합니다. 봉황산에 위치한 아름다운 사찰입니다.",
    history: "676년 문무왕 때 의상대사가 화엄종의 근본 도량으로 창건하였습니다. 고려시대에는 원융국사가 중수하였고, 조선시대에도 지속적으로 관리되었습니다. 무량수전은 현존하는 한국 목조 건축물 중 가장 오래된 것 중 하나입니다.",
    highlights: [
      "무량수전 (국보 제18호)",
      "소조여래좌상 (국보 제45호)",
      "삼층석탑",
      "당간지주",
      "안양문과 범종각"
    ],
    treasures: [
      { name: "무량수전", description: "국보 제18호, 현존 최고(最古)의 목조 건축물" },
      { name: "소조여래좌상", description: "국보 제45호, 고려시대 소조불" },
      { name: "부석사 삼층석탑", description: "보물" }
    ],
    image: "",
    popular: true
  },
  {
    id: 11,
    name: "봉정사",
    nameEn: "Bongjeongsa Temple",
    region: "경북",
    address: "경상북도 안동시 서후면 봉정사길 222",
    lat: 36.6572,
    lng: 128.6617,
    phone: "054-853-4181",
    website: "https://www.bongjeongsa.or.kr",
    order: "대한불교조계종",
    founded: "672년 (문무왕)",
    hours: {
      summer: "09:00 - 18:00",
      winter: "09:00 - 17:00",
      holiday: "연중무휴"
    },
    admission: "무료",
    description: "유네스코 세계유산으로 등재된 사찰입니다. 극락전은 한국에서 가장 오래된 목조 건축물로 알려져 있습니다. 신라 문무왕 때 의상대사의 제자인 능인대덕이 창건하였습니다.",
    history: "672년 문무왕 때 능인대덕이 창건하였다고 전해집니다. 극락전은 고려 초기에 건립된 것으로 추정되며, 현존하는 한국 목조 건축물 중 가장 오래된 건물입니다. 임진왜란 때도 소실되지 않고 잘 보존되었습니다.",
    highlights: [
      "극락전 (국보 제15호)",
      "대웅전",
      "화엄강당",
      "고금당",
      "삼층석탑"
    ],
    treasures: [
      { name: "봉정사 극락전", description: "국보 제15호, 현존 최고(最古)의 목조 건축물" },
      { name: "봉정사 대웅전", description: "보물" }
    ],
    image: "",
    popular: true
  },
  {
    id: 12,
    name: "마곡사",
    nameEn: "Magoksa Temple",
    region: "충남",
    address: "충청남도 공주시 사곡면 마곡사로 966",
    lat: 36.5579,
    lng: 127.0064,
    phone: "041-841-6221",
    website: "https://www.magoksa.or.kr",
    order: "대한불교조계종",
    founded: "640년 (선덕여왕)",
    hours: {
      summer: "08:30 - 18:00",
      winter: "08:30 - 17:00",
      holiday: "연중무휴"
    },
    admission: "무료",
    description: "유네스코 세계유산에 등재된 사찰입니다. 충남 공주 태화산에 위치한 고찰로, 계곡과 어우러진 아름다운 경관이 일품입니다. 특히 가을 단풍이 아름답기로 유명합니다.",
    history: "640년 선덕여왕 때 자장율사가 창건하였다고 전해집니다. 고려시대에는 보조국사 지눌이 머물렀고, 조선시대에는 왕실의 지원을 받았습니다. 한국전쟁 때 일부 소실되었으나 복원되었습니다.",
    highlights: [
      "대웅보전 (보물)",
      "영산전",
      "오층석탑",
      "응진전",
      "마곡사 계곡"
    ],
    treasures: [
      { name: "마곡사 대웅보전", description: "보물, 조선후기 대표 불전" },
      { name: "마곡사 오층석탑", description: "보물" },
      { name: "마곡사 영산전", description: "보물" }
    ],
    image: "",
    popular: true
  },
  {
    id: 13,
    name: "선암사",
    nameEn: "Seonamsa Temple",
    region: "전남",
    address: "전라남도 순천시 승주읍 선암사길 450",
    lat: 34.9962,
    lng: 127.3311,
    phone: "061-754-0007",
    website: "https://www.seonamsa.or.kr",
    order: "대한불교조계종",
    founded: "529년 (성왕)",
    hours: {
      summer: "08:30 - 18:00",
      winter: "08:30 - 17:00",
      holiday: "연중무휴"
    },
    admission: "성인 2,500원",
    description: "유네스코 세계유산에 등재된 사찰입니다. 조계산에 위치한 고찰로, 대각국사 의천이 머물렀던 사찰입니다. 산수가 아름답고 고즈넉한 분위기가 인상적입니다.",
    history: "529년 백제 성왕 때 아도화상이 창건하였다고 전해집니다. 고려시대 대각국사 의천이 이곳에서 천태종을 연구하였고, 조선시대에도 주요 사찰이었습니다. 임진왜란 때 소실되었다가 17세기에 중건되었습니다.",
    highlights: [
      "대웅전 (보물)",
      "승선교 (보물)",
      "삼층석탑",
      "약사전",
      "조계산 등산로"
    ],
    treasures: [
      { name: "선암사 대웅전", description: "보물" },
      { name: "선암사 승선교", description: "보물, 아름다운 아치형 석교" },
      { name: "선암사 삼층석탑", description: "보물" }
    ],
    image: "",
    popular: true
  },
  {
    id: 14,
    name: "대흥사",
    nameEn: "Daeheungsa Temple",
    region: "전남",
    address: "전라남도 해남군 삼산면 대흥사길 400",
    lat: 34.4769,
    lng: 126.6144,
    phone: "061-532-8822",
    website: "https://www.daeheungsa.or.kr",
    order: "대한불교조계종",
    founded: "544년 (진흥왕)",
    hours: {
      summer: "08:30 - 18:00",
      winter: "08:30 - 17:00",
      holiday: "연중무휴"
    },
    admission: "성인 3,000원",
    description: "두륜산에 위치한 사찰로, '호남의 금강산'이라 불리는 두륜산의 아름다운 풍광 속에 자리잡고 있습니다. 유네스코 세계유산으로 등재된 사찰 중 하나입니다.",
    history: "544년 진흥왕 때 아도화상이 창건하였습니다. 조선시대에는 서산대사 휴정이 머물렀으며, 호국 불교의 중심지 역할을 했습니다. 임진왜란 당시 승병을 일으킨 사찰로도 유명합니다.",
    highlights: [
      "대웅보전 (보물)",
      "응진전",
      "천불전",
      "일주문",
      "두륜산 도립공원"
    ],
    treasures: [
      { name: "대흥사 대웅보전", description: "보물" },
      { name: "대흥사 천불전", description: "보물" },
      { name: "대흥사 석조여래좌상", description: "보물" }
    ],
    image: "",
    popular: true
  },
  {
    id: 15,
    name: "법주사",
    nameEn: "Beopjusa Temple",
    region: "충북",
    address: "충청북도 보은군 속리산면 법주사로 405",
    lat: 36.5413,
    lng: 127.8340,
    phone: "043-543-3615",
    website: "https://www.beopjusa.or.kr",
    order: "대한불교조계종",
    founded: "553년 (진흥왕)",
    hours: {
      summer: "08:30 - 18:00",
      winter: "08:30 - 17:00",
      holiday: "연중무휴"
    },
    admission: "성인 4,000원 / 청소년 2,500원 / 어린이 2,000원",
    description: "속리산 국립공원 내에 위치한 거대 사찰입니다. 신라 진흥왕 때 창건되었으며, 국보인 팔상전과 쌍사자석등이 유명합니다. 속리산의 아름다운 자연경관과 함께 많은 관광객이 찾는 명소입니다.",
    history: "553년 진흥왕 때 의신조사가 창건하였습니다. 임진왜란 때 소실된 것을 17세기에 중건하였고, 1960년대 대대적인 복원 사업을 거쳤습니다. 팔상전은 한국 유일의 다층 목탑입니다.",
    highlights: [
      "팔상전 (국보 제55호)",
      "쌍사자석등 (국보 제5호)",
      "대웅보전",
      "석련지",
      "청동미륵대불"
    ],
    treasures: [
      { name: "팔상전", description: "국보 제55호, 한국 유일의 다층 목탑" },
      { name: "쌍사자석등", description: "국보 제5호, 두 마리 사자가 받치고 있는 석등" },
      { name: "법주사 석련지", description: "국보, 화강암으로 조각한 연못" },
      { name: "법주사 대웅보전", description: "보물" }
    ],
    image: "",
    popular: true
  },
  {
    id: 16,
    name: "무위사",
    nameEn: "Muwisa Temple",
    region: "전남",
    address: "전라남도 강진군 성전면 무위사로 308",
    lat: 34.6148,
    lng: 126.7139,
    phone: "061-432-1998",
    website: "https://www.muwisa.or.kr",
    order: "대한불교조계종",
    founded: "617년 (백제 무왕)",
    hours: {
      summer: "08:30 - 18:00",
      winter: "08:30 - 17:00",
      holiday: "연중무휴"
    },
    admission: "무료",
    description: "월출산에 위치한 고찰로, 극락보전의 벽화가 유명합니다. 유네스코 세계유산에 등재되었으며, 고요하고 아늑한 분위기가 매력적인 사찰입니다.",
    history: "617년 백제 무왕 때 창건되었다고 전해집니다. 고려시대와 조선시대를 거치며 여러 차례 중수되었습니다. 극락보전은 조선 초기에 건립된 건축물로, 내부 벽화가 뛰어납니다.",
    highlights: [
      "극락보전 (국보 제13호)",
      "극락보전 벽화 (국보)",
      "삼층석탑",
      "월출산 등산로"
    ],
    treasures: [
      { name: "무위사 극락보전", description: "국보 제13호, 조선 초기 불전 건축" },
      { name: "무위사 극락전 벽화", description: "국보, 조선시대 사찰 벽화" }
    ],
    image: "",
    popular: false
  },
  {
    id: 17,
    name: "은해사",
    nameEn: "Eunhaesa Temple",
    region: "경북",
    address: "경상북도 영천시 청통면 은해사길 7",
    lat: 35.9969,
    lng: 128.7492,
    phone: "054-335-5577",
    website: "https://www.eunhaesa.or.kr",
    order: "대한불교조계종",
    founded: "809년 (헌덕왕)",
    hours: {
      summer: "08:30 - 18:00",
      winter: "08:30 - 17:00",
      holiday: "연중무휴"
    },
    admission: "무료",
    description: "팔공산에 위치한 사찰로, 파계사와 함께 팔공산의 대표 사찰입니다. 고려시대 보조국사 지눌이 머물렀으며, 백흥암이라는 암자가 함께 있습니다.",
    history: "809년 헌덕왕 때 창건되었습니다. 조선시대에는 여러 차례 중수되었으며, 한국전쟁 때 일부 소실되었으나 복원되었습니다. 현재는 대한불교조계종 제10교구 본사입니다.",
    highlights: [
      "대웅전 (보물)",
      "극락전",
      "삼층석탑",
      "백흥암"
    ],
    treasures: [
      { name: "은해사 대웅전", description: "보물" },
      { name: "은해사 거조암 영산전", description: "보물" }
    ],
    image: "",
    popular: false
  },
  {
    id: 18,
    name: "동화사",
    nameEn: "Donghwasa Temple",
    region: "대구",
    address: "대구광역시 동구 동화사1길 1",
    lat: 35.9351,
    lng: 128.6866,
    phone: "053-982-0101",
    website: "https://www.donghwasa.or.kr",
    order: "대한불교조계종",
    founded: "493년 (소지왕)",
    hours: {
      summer: "08:30 - 18:00",
      winter: "08:30 - 17:00",
      holiday: "연중무휴"
    },
    admission: "무료",
    description: "대구 팔공산에 위치한 대표 사찰입니다. 신라 소지왕 때 창건되었으며, 통일신라시대에는 왕실의 원찰로 중요한 역할을 했습니다. 약사여래불이 유명합니다.",
    history: "493년 소지왕 때 극달화상이 창건하였습니다. 통일신라시대에는 왕실의 지원을 받아 크게 번창했습니다. 임진왜란 때 소실되었으나 17세기에 중건되었고, 이후 지속적으로 보수되어 왔습니다.",
    highlights: [
      "대웅전",
      "약사여래불",
      "삼층석탑",
      "동화사 성보박물관",
      "팔공산 케이블카"
    ],
    treasures: [
      { name: "동화사 삼층석탑", description: "보물" },
      { name: "동화사 석조비로자나불좌상", description: "보물" },
      { name: "동화사 당간지주", description: "보물" }
    ],
    image: "",
    popular: false
  },
  {
    id: 19,
    name: "내소사",
    nameEn: "Naesosa Temple",
    region: "전북",
    address: "전라북도 부안군 진서면 내소사로 243",
    lat: 35.6207,
    lng: 126.5996,
    phone: "063-583-7281",
    website: "https://www.naesosa.or.kr",
    order: "대한불교조계종",
    founded: "633년 (백제 무왕)",
    hours: {
      summer: "08:30 - 18:00",
      winter: "08:30 - 17:00",
      holiday: "연중무휴"
    },
    admission: "성인 2,500원 / 청소년 1,500원 / 어린이 1,000원",
    description: "변산반도 국립공원에 위치한 아름다운 사찰입니다. 대웅보전의 정교한 꽃살문과 단청이 유명하며, 호남의 대표적인 사찰 중 하나입니다.",
    history: "633년 백제 무왕 때 창건되었다고 전해집니다. 조선시대에 여러 차례 중수되었고, 대웅보전은 조선 후기인 17세기에 건립된 건축물입니다. 호남 지방 불교의 중심지 중 하나였습니다.",
    highlights: [
      "대웅보전 (보물)",
      "꽃살문",
      "삼층석탑",
      "범종각",
      "변산반도 국립공원"
    ],
    treasures: [
      { name: "내소사 대웅보전", description: "보물, 아름다운 꽃살문으로 유명" },
      { name: "내소사 삼층석탑", description: "보물" }
    ],
    image: "",
    popular: false
  },
  {
    id: 20,
    name: "금산사",
    nameEn: "Geumsansa Temple",
    region: "전북",
    address: "전라북도 김제시 금산면 금산사로 248",
    lat: 35.7320,
    lng: 126.8840,
    phone: "063-548-4441",
    website: "https://www.geumsansa.or.kr",
    order: "대한불교조계종",
    founded: "599년 (백제 법왕)",
    hours: {
      summer: "08:30 - 18:00",
      winter: "08:30 - 17:00",
      holiday: "연중무휴"
    },
    admission: "성인 3,000원 / 청소년 2,000원 / 어린이 1,000원",
    description: "모악산에 위치한 사찰로, 미륵신앙의 중심지입니다. 고려시대에는 진표율사가 머물렀으며, 미륵전과 당간지주가 유명합니다. 금산사의 미륵전은 국내에서 가장 큰 목조 건축물 중 하나입니다.",
    history: "599년 백제 법왕 때 창건되었으며, 고려시대 진표율사가 이곳에서 미륵신앙을 크게 일으켰습니다. 조선시대에도 주요 사찰로 유지되었고, 미륵전은 여러 차례 중수되었습니다.",
    highlights: [
      "미륵전",
      "당간지주 (보물)",
      "대장전",
      "석련대",
      "금산사 삼층석탑"
    ],
    treasures: [
      { name: "금산사 미륵전", description: "국내 최대 목조 건축물 중 하나" },
      { name: "금산사 당간지주", description: "보물, 통일신라시대 석조물" },
      { name: "금산사 석련대", description: "보물" }
    ],
    image: "",
    popular: false
  },
  {
    id: 21,
    name: "쌍계사",
    nameEn: "Ssanggyesa Temple",
    region: "경남",
    address: "경상남도 하동군 화개면 쌍계사길 59",
    lat: 35.2298,
    lng: 127.6428,
    phone: "055-883-1901",
    website: "https://www.ssanggyesa.or.kr",
    order: "대한불교조계종",
    founded: "723년 (성덕왕)",
    hours: {
      summer: "08:30 - 18:00",
      winter: "08:30 - 17:00",
      holiday: "연중무휴"
    },
    admission: "성인 3,000원",
    description: "지리산 자락에 위치한 사찰로, 진감선사의 창건 이후 한국 불교 선종의 중요한 도량입니다. 특히 봄철 벚꽃과 가을 단풍이 아름다운 곳으로 유명합니다.",
    history: "723년 성덕왕 때 의상대사의 제자들이 창건하였다고 전해집니다. 통일신라시대 진감선사가 이곳에서 선종을 크게 일으켰습니다. 임진왜란 때 소실되었으나 17세기에 중건되었습니다.",
    highlights: [
      "대웅전 (보물)",
      "진감선사탑비",
      "삼층석탑",
      "불일폭포",
      "지리산 둘레길"
    ],
    treasures: [
      { name: "쌍계사 대웅전", description: "보물" },
      { name: "쌍계사 진감선사탑비", description: "보물, 최치원이 쓴 비문" },
      { name: "쌍계사 삼층석탑", description: "보물" }
    ],
    image: "",
    popular: false
  },
  {
    id: 22,
    name: "관음사",
    nameEn: "Gwaneumsa Temple",
    region: "제주",
    address: "제주특별자치도 제주시 산록북로 660",
    lat: 33.4236,
    lng: 126.5544,
    phone: "064-756-7086",
    website: "https://www.gwaneumsa.or.kr",
    order: "대한불교조계종",
    founded: "1912년",
    hours: {
      summer: "08:00 - 18:00",
      winter: "08:00 - 17:00",
      holiday: "연중무휴"
    },
    admission: "무료",
    description: "한라산 중턱에 위치한 제주도 대표 사찰입니다. 한라산을 배경으로 한 아름다운 경관과 함께 제주도의 중요한 불교 성지입니다.",
    history: "1912년에 창건된 비교적 역사가 짧은 사찰이지만, 제주도 불교의 중심지 역할을 하고 있습니다. 한라산 국립공원 내에 위치하여 많은 탐방객이 방문합니다.",
    highlights: [
      "대웅전",
      "한라산 조망",
      "관음사 계곡",
      "제주 불교 성지"
    ],
    treasures: [],
    image: "",
    popular: false
  },
  {
    id: 23,
    name: "신흥사",
    nameEn: "Sinheungsa Temple",
    region: "강원",
    address: "강원특별자치도 속초시 설악산로 1137",
    lat: 38.1684,
    lng: 128.4706,
    phone: "033-636-7310",
    website: "https://www.sinheungsa.or.kr",
    order: "대한불교조계종",
    founded: "652년 (진덕여왕)",
    hours: {
      summer: "08:30 - 18:00",
      winter: "08:30 - 17:00",
      holiday: "연중무휴"
    },
    admission: "무료 (설악산 국립공원 입장료 별도)",
    description: "설악산 국립공원 내에 위치한 사찰로, 설악산을 찾는 많은 관광객이 방문하는 명소입니다. 특히 통일대불과 설악산의 장엄한 풍경이 인상적입니다.",
    history: "652년 진덕여왕 때 자장율사가 창건하였습니다. 원래는 향성사라는 이름이었으나 조선시대에 소실되었다가 중건되었고, 이후 신흥사로 개칭되었습니다. 설악산의 대표 사찰입니다.",
    highlights: [
      "통일대불 (청동불상)",
      "대웅전",
      "삼층석탑",
      "설악산 울산바위 조망",
      "권금성 코스"
    ],
    treasures: [
      { name: "신흥사 삼층석탑", description: "보물" },
      { name: "신흥사 목조아미타여래좌상", description: "보물" }
    ],
    image: "",
    popular: true
  },
  {
    id: 24,
    name: "월정사",
    nameEn: "Woljeongsa Temple",
    region: "강원",
    address: "강원특별자치도 평창군 진부면 오대산로 374-8",
    lat: 37.7319,
    lng: 128.5942,
    phone: "033-339-6800",
    website: "https://www.woljeongsa.or.kr",
    order: "대한불교조계종",
    founded: "643년 (선덕여왕)",
    hours: {
      summer: "08:30 - 18:00",
      winter: "08:30 - 17:00",
      holiday: "연중무휴"
    },
    admission: "무료 (오대산 국립공원 입장료 별도)",
    description: "오대산 국립공원에 위치한 사찰로, 울창한 전나무 숲길이 유명합니다. 자장율사가 창건하고 적멸보궁을 모신 사찰로, 아름다운 자연경관과 함께 많은 사람들이 찾는 곳입니다.",
    history: "643년 선덕여왕 때 자장율사가 창건하였습니다. 오대산은 문수보살이 상주하는 성지로 알려져 있으며, 월정사는 오대산의 대표 사찰입니다. 한국전쟁 때 소실된 후 복원되었습니다.",
    highlights: [
      "팔각구층석탑 (국보 제48호)",
      "적멸보궁",
      "전나무 숲길",
      "대웅전",
      "오대산 트레킹"
    ],
    treasures: [
      { name: "월정사 팔각구층석탑", description: "국보 제48호, 고려시대 석탑" },
      { name: "월정사 석조보살좌상", description: "국보, 고려시대 불상" }
    ],
    image: "",
    popular: true
  },
  {
    id: 25,
    name: "낙산사",
    nameEn: "Naksansa Temple",
    region: "강원",
    address: "강원특별자치도 양양군 강현면 낙산사로 100",
    lat: 38.1240,
    lng: 128.6096,
    phone: "033-672-2447",
    website: "https://www.naksansa.or.kr",
    order: "대한불교조계종",
    founded: "671년 (문무왕)",
    hours: {
      summer: "08:30 - 18:00",
      winter: "08:30 - 17:00",
      holiday: "연중무휴"
    },
    admission: "성인 3,000원",
    description: "동해안에 위치한 사찰로, 동해 바다를 배경으로 한 아름다운 경관이 일품입니다. 의상대사가 창건하였으며, 원통보전과 홍련암이 유명합니다. 일출 명소로도 잘 알려져 있습니다.",
    history: "671년 문무왕 때 의상대사가 창건하였습니다. 관세음보살의 성지로 알려져 있으며, 조선시대에는 한산사의 부속 암자였습니다. 2005년 대형 화재로 원통보전이 소실되었으나 복원되었습니다.",
    highlights: [
      "원통보전",
      "홍련암 (동해 바다 조망)",
      "낙산사 대웅전",
      "칠층석탑",
      "의상대와 해수관음상"
    ],
    treasures: [
      { name: "낙산사 칠층석탑", description: "보물" },
      { name: "낙산사 건칠관음보살좌상", description: "보물" },
      { name: "낙산사 홍련암", description: "보물" }
    ],
    image: "",
    popular: true
  },
  {
    id: 26,
    name: "백담사",
    nameEn: "Baekdamsa Temple",
    region: "강원",
    address: "강원특별자치도 인제군 북면 백담로 746",
    lat: 38.1707,
    lng: 128.3726,
    phone: "033-462-5004",
    website: "https://www.baekdamsa.or.kr",
    order: "대한불교조계종",
    founded: "650년 (진덕여왕)",
    hours: {
      summer: "08:30 - 18:00",
      winter: "08:30 - 17:00",
      holiday: "연중무휴"
    },
    admission: "무료 (설악산 입장료 별도)",
    description: "설악산 내에 위치한 사찰로, 오세암과 함께 영원한 산사의 이미지를 간직한 곳입니다. 한용운 스님이 머물렀던 사찰로도 유명하며, 설악산 북쪽의 고요한 산사입니다.",
    history: "650년 진덕여왕 때 자장율사가 창건하였습니다. 원래는 한계사라고 불렸으며, 조선시대에 백담사로 이름이 바뀌었습니다. 한용운 스님이 3.1운동 후 이곳에 머물며 독립운동을 지원했습니다.",
    highlights: [
      "대웅전",
      "백담사 계곡",
      "한용운 스님 수행처",
      "오세암",
      "설악산 둘레길"
    ],
    treasures: [],
    image: "",
    popular: false
  },
  {
    id: 27,
    name: "보리사",
    nameEn: "Borisa Temple",
    region: "제주",
    address: "제주특별자치도 서귀포시 대포로 170-15",
    lat: 33.2498,
    lng: 126.4283,
    phone: "064-738-5885",
    website: "",
    order: "대한불교조계종",
    founded: "1975년",
    hours: {
      summer: "08:00 - 18:00",
      winter: "08:00 - 17:00",
      holiday: "연중무휴"
    },
    admission: "무료",
    description: "제주 서귀포에 위치한 사찰로, 제주도 남부 해안을 조망할 수 있는 곳에 자리하고 있습니다. 비교적 최근에 창건된 사찰이지만 제주 불교의 중요한 거점입니다.",
    history: "1975년에 창건되었습니다. 제주 지역 불교 신도들의 중심 역할을 하고 있습니다.",
    highlights: [
      "대웅전",
      "제주 남부 해안 조망"
    ],
    treasures: [],
    image: "",
    popular: false
  },
  {
    id: 28,
    name: "봉은사",
    nameEn: "Bongeunsa Temple",
    region: "서울",
    address: "서울특별시 강남구 봉은사로 531",
    lat: 37.5159,
    lng: 127.0587,
    phone: "02-3218-4800",
    website: "https://www.bongeunsa.or.kr",
    order: "대한불교조계종",
    founded: "794년 (원성왕)",
    hours: {
      summer: "08:30 - 18:00",
      winter: "08:30 - 17:00",
      holiday: "연중무휴"
    },
    admission: "무료",
    description: "서울 강남에 위치한 도심 속 사찰입니다. 신라 원성왕 때 창건되었으며, 현대적인 도시와 전통 사찰의 조화가 인상적입니다. 코엑스와 삼성동 인근에 위치하여 많은 시민들이 찾습니다.",
    history: "794년 신라 원성왕 때 창건되었습니다. 조선시대에는 한양 도성 근처의 주요 사찰이었으며, 한국전쟁 후 강남 개발과 함께 도심 속 사찰로 자리잡았습니다. 현재는 서울의 대표적인 전통 사찰입니다.",
    highlights: [
      "대웅전",
      "미륵대불",
      "봉은사 성보박물관",
      "삼층석탑",
      "서울 도심 야경"
    ],
    treasures: [
      { name: "봉은사 대웅전", description: "서울특별시 문화재자료" },
      { name: "봉은사 삼층석탑", description: "서울특별시 문화재자료" }
    ],
    image: "",
    popular: true
  },
  {
    id: 29,
    name: "조계사",
    nameEn: "Jogyesa Temple",
    region: "서울",
    address: "서울특별시 종로구 우정국로 55",
    lat: 37.5737,
    lng: 126.9815,
    phone: "02-768-8600",
    website: "https://www.jogyesa.or.kr",
    order: "대한불교조계종",
    founded: "1395년",
    hours: {
      summer: "08:30 - 18:00",
      winter: "08:30 - 17:00",
      holiday: "연중무휴"
    },
    admission: "무료",
    description: "대한불교조계종의 총본산이자 한국 불교의 중심지입니다. 서울 종로구에 위치한 도심 속 사찰로, 500년 이상 된 백송과 아름다운 단청이 인상적입니다. 연등회 등 주요 불교 행사가 열리는 곳입니다.",
    history: "1395년 조선 태조 때 창건된 사찰로, 원래는 화계사 또는 각황사로 불렸습니다. 일제강점기에는 항일 승려들의 근거지였으며, 1940년대에 조계사로 이름을 바꾸었습니다. 한국전쟁 후 조계종의 총본산이 되었습니다.",
    highlights: [
      "대웅전",
      "백송 (수령 500년 이상)",
      "조계사 범종",
      "연등회 (부처님오신날)",
      "템플스테이"
    ],
    treasures: [
      { name: "조계사 대웅전", description: "서울특별시 문화재자료" },
      { name: "조계사 백송", description: "천연기념물" }
    ],
    image: "",
    popular: true
  },
  {
    id: 30,
    name: "진관사",
    nameEn: "Jingwansa Temple",
    region: "서울",
    address: "서울특별시 은평구 진관길 73",
    lat: 37.6404,
    lng: 126.9220,
    phone: "02-359-8412",
    website: "https://www.jingwansa.or.kr",
    order: "대한불교조계종",
    founded: "1010년 (고려 현종)",
    hours: {
      summer: "08:30 - 18:00",
      winter: "08:30 - 17:00",
      holiday: "연중무휴"
    },
    admission: "무료",
    description: "서울 은평구 북한산 자락에 위치한 고찰입니다. 고려 현종 때 창건되었으며, 북한산 등산로와 인접하여 많은 등산객이 들르는 사찰입니다. 서울 4대 사찰 중 하나입니다.",
    history: "1010년 고려 현종 때 창건되었습니다. 조선시대에는 서울의 대표적인 사찰 중 하나였으며, 한국전쟁 때 일부 소실되었으나 복원되었습니다. 서울 4대 사찰(조계사, 봉은사, 진관사, 견지사) 중 하나입니다.",
    highlights: [
      "대웅전",
      "북한산 등산로",
      "삼층석탑",
      "진관사 계곡",
      "약사전"
    ],
    treasures: [
      { name: "진관사 삼층석탑", description: "서울특별시 문화재자료" }
    ],
    image: "",
    popular: false
  },
  {
    id: 31,
    name: "견지사",
    nameEn: "Gyeonjisa Temple",
    region: "서울",
    address: "서울특별시 종로구 견지동 113",
    lat: 37.5745,
    lng: 126.9818,
    phone: "02-734-2458",
    website: "",
    order: "대한불교조계종",
    founded: "1395년",
    hours: {
      summer: "08:30 - 18:00",
      winter: "08:30 - 17:00",
      holiday: "연중무휴"
    },
    admission: "무료",
    description: "서울 종로구 조계사 인근에 위치한 전통 사찰입니다. 조선시대부터 이어진 유서 깊은 사찰로, 도심 속에서 고요함을 찾을 수 있는 공간입니다.",
    history: "1395년 조선 태조 때 창건되었습니다. 견지동이라는 지명은 이 사찰에서 유래했습니다. 서울 4대 사찰 중 하나입니다.",
    highlights: [
      "대웅전",
      "서울 도심 속 고즈넉한 공간"
    ],
    treasures: [],
    image: "",
    popular: false
  },
  {
    id: 32,
    name: "관문사",
    nameEn: "Gwanmunsa Temple",
    region: "경기",
    address: "경기도 의왕시 청계동 262",
    lat: 37.4115,
    lng: 127.0540,
    phone: "031-428-4726",
    website: "",
    order: "대한불교조계종",
    founded: "1932년",
    hours: {
      summer: "08:30 - 18:00",
      winter: "08:30 - 17:00",
      holiday: "연중무휴"
    },
    admission: "무료",
    description: "경기도 의왕시 청계산 자락에 위치한 사찰입니다. 청계산 등산로와 인접하여 많은 등산객이 방문하며, 도심에서 가까운 산사로 편안한 분위기를 제공합니다.",
    history: "1932년에 창건된 비교적 역사가 짧은 사찰입니다. 청계산 일대의 대표적인 사찰로 자리잡았습니다.",
    highlights: [
      "대웅전",
      "청계산 등산로"
    ],
    treasures: [],
    image: "",
    popular: false
  },
  {
    id: 33,
    name: "법련사",
    nameEn: "Beomnyeonsa Temple",
    region: "인천",
    address: "인천광역시 강화군 길상면 마니산로 179",
    lat: 37.6430,
    lng: 126.4865,
    phone: "032-937-1109",
    website: "https://www.beomnyeonsa.or.kr",
    order: "대한불교조계종",
    founded: "1900년대 초",
    hours: {
      summer: "08:30 - 18:00",
      winter: "08:30 - 17:00",
      holiday: "연중무휴"
    },
    admission: "무료",
    description: "강화도 마니산 자락에 위치한 사찰입니다. 강화도의 대표적인 사찰로, 마니산 정상의 참성단(단군 제단)과 함께 관광 명소입니다.",
    history: "1900년대 초에 창건되었습니다. 강화도 불교의 중심지 역할을 하고 있습니다.",
    highlights: [
      "대웅전",
      "마니산 참성단",
      "강화도 조망"
    ],
    treasures: [],
    image: "",
    popular: false
  },
  {
    id: 34,
    name: "용주사",
    nameEn: "Yongjusa Temple",
    region: "경기",
    address: "경기도 화성시 태안읍 용주로 136",
    lat: 37.2182,
    lng: 127.0007,
    phone: "031-232-5100",
    website: "https://www.yongjusa.or.kr",
    order: "대한불교조계종",
    founded: "854년 (문성왕)",
    hours: {
      summer: "08:30 - 18:00",
      winter: "08:30 - 17:00",
      holiday: "연중무휴"
    },
    admission: "무료",
    description: "경기도 화성시에 위치한 사찰로, 조선 정조대왕의 능인 융릉과 가까이 있습니다. 원래는 신라시대에 창건된 가림사라는 이름의 사찰이었으나, 정조가 용주사로 개칭하고 왕실의 원찰로 삼았습니다.",
    history: "854년 신라 문성왕 때 창건되어 가림사라고 불렸습니다. 조선 정조가 아버지 사도세자의 능을 융릉으로 옮기면서 용주사로 개칭하고 크게 중창하였습니다. 조선 왕실의 대표적인 원찰이었습니다.",
    highlights: [
      "대웅전",
      "용주사 범종",
      "부처님 진신사리",
      "용주사 성보박물관",
      "융릉"
    ],
    treasures: [
      { name: "용주사 대웅전", description: "경기도 유형문화재" },
      { name: "용주사 동종", description: "보물, 조선후기 대표 범종" }
    ],
    image: "",
    popular: false
  },
  {
    id: 35,
    name: "귀주사",
    nameEn: "Gwijusa Temple",
    region: "충남",
    address: "충청남도 공주시 탄천면 귀주사길 37",
    lat: 36.4106,
    lng: 127.0494,
    phone: "041-852-1416",
    website: "",
    order: "대한불교조계종",
    founded: "538년 (백제 성왕)",
    hours: {
      summer: "08:30 - 18:00",
      winter: "08:30 - 17:00",
      holiday: "연중무휴"
    },
    admission: "무료",
    description: "백제 성왕 때 창건된 유서 깊은 사찰입니다. 백제 불교의 역사를 간직한 고찰로, 공주 지역의 대표적인 사찰입니다.",
    history: "538년 백제 성왕 때 창건되었습니다. 백제의 웅진 시대부터 이어진 역사를 가지고 있습니다.",
    highlights: [
      "대웅전",
      "삼층석탑"
    ],
    treasures: [],
    image: "",
    popular: false
  },
  {
    id: 36,
    name: "미황사",
    nameEn: "Mihwangsa Temple",
    region: "전남",
    address: "전라남도 해남군 송지면 미황사길 164",
    lat: 34.3438,
    lng: 126.6345,
    phone: "061-533-3281",
    website: "https://www.mihwangsa.or.kr",
    order: "대한불교조계종",
    founded: "750년 (경덕왕)",
    hours: {
      summer: "08:30 - 18:00",
      winter: "08:30 - 17:00",
      holiday: "연중무휴"
    },
    admission: "무료",
    description: "전남 해남 땅끝마을 인근 두륜산에 위치한 사찰입니다. 대흥사와 함께 해남의 대표적인 사찰로, 땅끝마을과 연계한 관광 코스로 인기가 있습니다.",
    history: "750년 경덕왕 때 창건되었습니다. 바다와 가까운 지리적 특성 때문에 '미황(美凰)'이라는 이름이 붙었습니다.",
    highlights: [
      "대웅전",
      "미황사 계곡",
      "땅끝마을 인근"
    ],
    treasures: [],
    image: "",
    popular: false
  },
  {
    id: 37,
    name: "장안사",
    nameEn: "Jangansa Temple",
    region: "부산",
    address: "부산광역시 기장군 장안읍 장안사로 202",
    lat: 35.2890,
    lng: 129.2479,
    phone: "051-722-2090",
    website: "",
    order: "대한불교조계종",
    founded: "673년 (문무왕)",
    hours: {
      summer: "08:30 - 18:00",
      winter: "08:30 - 17:00",
      holiday: "연중무휴"
    },
    admission: "무료",
    description: "부산 기장군에 위치한 사찰로, 원효대사가 창건한 유서 깊은 사찰입니다. 임진왜란 당시 승병들의 근거지였으며, 부산의 대표적인 전통 사찰입니다.",
    history: "673년 문무왕 때 원효대사가 창건하였습니다. 임진왜란 때 승병들이 주둔한 사찰로 유명하며, 한국전쟁 때 일부 소실되었으나 복원되었습니다.",
    highlights: [
      "대웅전",
      "원효대사 창건 전설",
      "기장 해안 조망"
    ],
    treasures: [],
    image: "",
    popular: false
  },
  {
    id: 38,
    name: "치악사",
    nameEn: "Chiangsa Temple",
    region: "대전",
    address: "대전광역시 서구 봉곡동 산 27",
    lat: 36.3456,
    lng: 127.3615,
    phone: "042-586-6400",
    website: "",
    order: "대한불교조계종",
    founded: "1911년",
    hours: {
      summer: "08:30 - 18:00",
      winter: "08:30 - 17:00",
      holiday: "연중무휴"
    },
    admission: "무료",
    description: "대전광역시에 위치한 사찰로, 도심 속에서 전통 사찰의 정취를 느낄 수 있는 곳입니다.",
    history: "1911년에 창건되었습니다. 대전 지역 불교의 중심지 역할을 하고 있습니다.",
    highlights: [
      "대웅전",
      "도심 속 전통 사찰"
    ],
    treasures: [],
    image: "",
    popular: false
  },
  {
    id: 39,
    name: "백양사",
    nameEn: "Baegyangsa Temple",
    region: "전남",
    address: "전라남도 장성군 북하면 백양사길 123",
    lat: 35.4344,
    lng: 126.8887,
    phone: "061-392-7200",
    website: "https://www.baegyangsa.or.kr",
    order: "대한불교조계종",
    founded: "632년 (백제 무왕)",
    hours: {
      summer: "08:30 - 18:00",
      winter: "08:30 - 17:00",
      holiday: "연중무휴"
    },
    admission: "성인 3,000원",
    description: "백암산에 위치한 사찰로, 특히 가을 단풍이 아름답기로 유명합니다. 백제 무왕 때 창건되었으며, 호남의 명산인 백암산의 빼어난 경관 속에 자리잡고 있습니다.",
    history: "632년 백제 무왕 때 창건되었다고 전해집니다. 조선시대에는 여러 차례 중수되었으며, 한국전쟁 때 일부 소실되었으나 복원되었습니다. 백양사라는 이름은 백암산의 옛 이름에서 유래했습니다.",
    highlights: [
      "대웅전",
      "백학봉 조망",
      "백양사 단풍 (가을)",
      "백암산 등산로",
      "극락보전"
    ],
    treasures: [
      { name: "백양사 대웅전", description: "전라남도 문화재자료" },
      { name: "백양사 극락보전", description: "보물" }
    ],
    image: "",
    popular: false
  },
  {
    id: 40,
    name: "운문사",
    nameEn: "Unmunsa Temple",
    region: "경북",
    address: "경상북도 청도군 운문면 운문사길 153",
    lat: 35.6546,
    lng: 128.9398,
    phone: "054-373-0038",
    website: "https://www.unmunsa.or.kr",
    order: "대한불교조계종",
    founded: "560년 (진흥왕)",
    hours: {
      summer: "08:30 - 18:00",
      winter: "08:30 - 17:00",
      holiday: "연중무휴"
    },
    admission: "무료",
    description: "경북 청도군 호거산에 위치한 사찰로, 한국 대표 비구니 승가대학이 있는 사찰로 유명합니다. 신라 진흥왕 때 창건되었으며, 고요하고 청정한 분위기가 인상적입니다.",
    history: "560년 진흥왕 때 창건되었습니다. 고려시대 보조국사 지눌이 머물렀으며, 조선시대에는 비구니 수행 도량으로 발전했습니다. 현재는 한국 최대의 비구니 승가대학이 있습니다.",
    highlights: [
      "대웅전",
      "삼층석탑",
      "운문사 계곡",
      "비구니 승가대학",
      "호거산 등산로"
    ],
    treasures: [
      { name: "운문사 삼층석탑", description: "보물" },
      { name: "운문사 석조여래좌상", description: "보물" }
    ],
    image: "",
    popular: false
  },
  {
    id: 41,
    name: "보현사",
    nameEn: "Bohyeonsa Temple",
    region: "강원",
    address: "강원특별자치도 강릉시 성산면 보현길 105",
    lat: 37.7696,
    lng: 128.8430,
    phone: "033-648-9911",
    website: "https://www.bohyeonsa.or.kr",
    order: "대한불교조계종",
    founded: "634년 (백제 무왕)",
    hours: {
      summer: "08:30 - 18:00",
      winter: "08:30 - 17:00",
      holiday: "연중무휴"
    },
    admission: "무료",
    description: "강원도 강릉에 위치한 사찰로, 오대산 자락의 아름다운 자연환경 속에 자리잡고 있습니다. 강릉 지역의 대표적인 전통 사찰입니다.",
    history: "634년 백제 무왕 때 창건되었다고 전해집니다. 강릉 지역 불교의 중심지 역할을 해왔습니다.",
    highlights: [
      "대웅전",
      "강릉 오대산 자연경관"
    ],
    treasures: [],
    image: "",
    popular: false
  },
  {
    id: 42,
    name: "석왕사",
    nameEn: "Seongwangsa Temple",
    region: "강원",
    address: "강원특별자치도 고성군 죽왕면 향목리",
    lat: 38.3245,
    lng: 128.5236,
    phone: "033-632-6611",
    website: "",
    order: "대한불교조계종",
    founded: "1928년",
    hours: {
      summer: "08:30 - 18:00",
      winter: "08:30 - 17:00",
      holiday: "연중무휴"
    },
    admission: "무료",
    description: "강원도 고성군에 위치한 사찰로, 동해안의 아름다운 바다와 설악산의 자연경관을 배경으로 한 사찰입니다.",
    history: "1928년에 창건되었습니다. 강원도 고성 지역의 불교 성지입니다.",
    highlights: [
      "대웅전",
      "동해안 조망"
    ],
    treasures: [],
    image: "",
    popular: false
  },
  {
    id: 43,
    name: "보문사",
    nameEn: "Bomunsa Temple",
    region: "인천",
    address: "인천광역시 강화군 삼산면 보문사로 221",
    lat: 37.6829,
    lng: 126.4025,
    phone: "032-933-7821",
    website: "https://www.bomunsa.or.kr",
    order: "대한불교조계종",
    founded: "634년 (백제 무왕)",
    hours: {
      summer: "08:00 - 18:00",
      winter: "08:00 - 17:00",
      holiday: "연중무휴"
    },
    admission: "무료",
    description: "강화도 석모도에 위치한 사찰로, 낙가산의 아름다운 자연경관 속에 자리잡고 있습니다. 관음성지로 유명하며, 동해 바다를 조망할 수 있는 '보문사 전망대'가 유명합니다. 바닷가 절벽 위에 위치하여 일출 명소로도 잘 알려져 있습니다.",
    history: "634년 백제 무왕 때 창건되었다고 전해집니다. 고려시대에는 국찰(國刹)로 지정되었으며, 조선시대에도 주요 사찰로 유지되었습니다. 한국전쟁 때 소실되었다가 복원되었습니다.",
    highlights: [
      "낙가산 전망대",
      "동해 일출",
      "관음성지",
      "석모도 자연경관"
    ],
    treasures: [
      { name: "보문사 마애석불", description: "인천광역시 문화재자료, 통일신라시대 불상" },
      { name: "보문사 대웅전", description: "인천광역시 문화재자료" }
    ],
    image: "",
    popular: true
  },
  {
    id: 44,
    name: "향일암",
    nameEn: "Hyangiram Hermitage",
    region: "전남",
    address: "전라남도 여수시 돌산읍 향일암로 60",
    lat: 34.5801,
    lng: 127.7775,
    phone: "061-644-4711",
    website: "https://www.hyangiram.kr",
    order: "대한불교조계종",
    founded: "644년 (선덕여왕)",
    hours: {
      summer: "05:00 - 19:00",
      winter: "06:00 - 18:00",
      holiday: "연중무휴"
    },
    admission: "성인 2,000원 / 청소년 1,500원 / 어린이 1,000원",
    description: "여수 돌산도 동쪽 해안 절벽에 위치한 암자로, 대한민국 대표 일출 명소 중 하나입니다. 원래는 '향일암(向日庵)'이라 불리며, 동해 바다 위로 떠오르는 해맞이 장관이 유명합니다. 원효대사가 창건한 것으로 전해집니다.",
    history: "644년 선덕여왕 때 원효대사가 창건하였다고 전해집니다. 바다와 절벽이 어우러진 독특한 지형에 자리잡고 있으며, 임진왜란 이후 폐허가 되었다가 17세기에 중건되었습니다. 1970년대 이후 일출 명소로 널리 알려졌습니다.",
    highlights: [
      "일출 명소 (해돋이)",
      "해안 절벽 전망대",
      "원효대사 창건 전설",
      "여수 밤바다 야경"
    ],
    treasures: [
      { name: "향일암 요사채", description: "전라남도 문화재자료" }
    ],
    image: "",
    popular: true
  },
  {
    id: 45,
    name: "보리암",
    nameEn: "Boriam Hermitage",
    region: "경남",
    address: "경상남도 남해군 상주면 보리암로 665",
    lat: 34.7588,
    lng: 128.0203,
    phone: "055-867-8796",
    website: "",
    order: "대한불교조계종",
    founded: "683년 (신문왕)",
    hours: {
      summer: "08:00 - 18:00",
      winter: "08:00 - 17:00",
      holiday: "연중무휴"
    },
    admission: "성인 1,500원",
    description: "남해 금산(금산) 정상 부근에 위치한 암자로, 남해 바다를 한눈에 조망할 수 있는 대한민국 대표 해안 사찰입니다. 원효대사가 창건한 것으로 전해지며, 일출과 낙조가 특히 아름다운 곳으로 유명합니다. '금산 보리암'은 한국 3대 기도성지 중 하나입니다.",
    history: "683년 신문왕 때 원효대사가 창건하였다고 전해집니다. 금산(錦山)의 아름다운 경관 속에 위치하여 '금산 보리암'으로 널리 알려져 있습니다. 조선시대에도 순조의 지원을 받는 등 주요 사찰로 유지되었습니다. 한국 3대 기도성지(수덕사, 보리암, 석굴암) 중 하나입니다.",
    highlights: [
      "남해 바다 전망 (일출/낙조)",
      "금산 등산로",
      "한국 3대 기도성지",
      "해안 절경"
    ],
    treasures: [
      { name: "보리암 삼층석탑", description: "경상남도 문화재자료" }
    ],
    image: "",
    popular: true
  }
];
