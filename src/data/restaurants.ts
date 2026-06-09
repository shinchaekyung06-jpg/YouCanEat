export type MenuItem = {
  id: string;
  name: string;
  description?: string;
  allergens: string[];
  cuisineType: "한식" | "중식" | "일식" | "양식" | "기타";
  stapleFood: "밥" | "빵" | "면" | "기타";
  temperature: "따뜻한 음식" | "차가운 음식" | "기타";
  spiciness: "매움" | "안매움";
  customerType?: string;
  note?: string;
  needsConfirmation: boolean;
  confirmationQuestion?: string;
};

export type Restaurant = {
  id: string;
  name: string;
  photo: string;
  latitude?: number;
  longitude?: number;
  customerType?: string;
  menus: MenuItem[];
};

export const restaurants: Restaurant[] = [
  {
    "id": "10",
    "name": "배멧보쌈",
    "photo": "/restaurants/10.png",
    "latitude": 35.020042,
    "longitude": 126.785775,
    "customerType": "가족",
    "menus": [
      {
        "id": "10-영포-홍어삼합보쌈-1",
        "name": "영포 홍어삼합보쌈",
        "description": "홍어 삼합",
        "allergens": [
          "돼지고기",
          "홍어"
        ],
        "cuisineType": "한식",
        "stapleFood": "기타",
        "temperature": "따뜻한 음식",
        "spiciness": "안매움",
        "customerType": "가족",
        "needsConfirmation": false
      },
      {
        "id": "10-배연저육보쌈-2",
        "name": "배연저육보쌈",
        "allergens": [
          "돼지고기"
        ],
        "cuisineType": "한식",
        "stapleFood": "기타",
        "temperature": "따뜻한 음식",
        "spiciness": "안매움",
        "customerType": "가족",
        "needsConfirmation": false
      },
      {
        "id": "10-서대회무침보쌈-3",
        "name": "서대회무침보쌈",
        "allergens": [
          "돼지고기",
          "서대"
        ],
        "cuisineType": "한식",
        "stapleFood": "기타",
        "temperature": "따뜻한 음식",
        "spiciness": "안매움",
        "customerType": "가족",
        "needsConfirmation": false
      },
      {
        "id": "10-매콤-해물갈비찜-4",
        "name": "매콤 해물갈비찜",
        "allergens": [
          "새우",
          "쇠고기"
        ],
        "cuisineType": "한식",
        "stapleFood": "기타",
        "temperature": "따뜻한 음식",
        "spiciness": "매움",
        "customerType": "가족",
        "needsConfirmation": false
      },
      {
        "id": "10-서대회-비빔밥-5",
        "name": "서대회 비빔밥",
        "allergens": [
          "서대"
        ],
        "cuisineType": "한식",
        "stapleFood": "밥",
        "temperature": "차가운 음식",
        "spiciness": "안매움",
        "customerType": "가족",
        "needsConfirmation": false
      },
      {
        "id": "10-떡갈비-정식-6",
        "name": "떡갈비 정식",
        "allergens": [
          "돼지고기",
          "쇠고기"
        ],
        "cuisineType": "한식",
        "stapleFood": "기타",
        "temperature": "따뜻한 음식",
        "spiciness": "안매움",
        "customerType": "가족",
        "needsConfirmation": false
      },
      {
        "id": "10-수육추가-7",
        "name": "수육추가",
        "allergens": [
          "돼지고기"
        ],
        "cuisineType": "한식",
        "stapleFood": "기타",
        "temperature": "따뜻한 음식",
        "spiciness": "안매움",
        "customerType": "가족",
        "needsConfirmation": false
      },
      {
        "id": "10-서대회무침-8",
        "name": "서대회무침",
        "allergens": [
          "서대"
        ],
        "cuisineType": "한식",
        "stapleFood": "기타",
        "temperature": "차가운 음식",
        "spiciness": "안매움",
        "customerType": "가족",
        "needsConfirmation": false
      },
      {
        "id": "10-도토리들깨수제비-9",
        "name": "도토리들깨수제비",
        "allergens": [
          "도토리",
          "들깨",
          "밀"
        ],
        "cuisineType": "한식",
        "stapleFood": "면",
        "temperature": "따뜻한 음식",
        "spiciness": "안매움",
        "customerType": "가족",
        "needsConfirmation": false
      }
    ]
  },
  {
    "id": "11",
    "name": "친츠",
    "photo": "/restaurants/11.png",
    "latitude": 35.015667,
    "longitude": 126.784752,
    "customerType": "커플,친목",
    "menus": [
      {
        "id": "11-친츠-모듬플레터-10",
        "name": "친츠 모듬플레터",
        "allergens": [
          "우유"
        ],
        "cuisineType": "기타",
        "stapleFood": "기타",
        "temperature": "따뜻한 음식",
        "spiciness": "안매움",
        "customerType": "커플,친목",
        "needsConfirmation": true,
        "confirmationQuestion": "플래터 구성 메뉴를 알려주세요"
      },
      {
        "id": "11-비프-마라탕-11",
        "name": "비프 마라탕",
        "allergens": [
          "대두",
          "밀",
          "쇠고기"
        ],
        "cuisineType": "기타",
        "stapleFood": "기타",
        "temperature": "따뜻한 음식",
        "spiciness": "안매움",
        "customerType": "커플,친목",
        "needsConfirmation": false
      },
      {
        "id": "11-모닝글로리-포크-12",
        "name": "모닝글로리 포크",
        "allergens": [
          "돼지고기"
        ],
        "cuisineType": "기타",
        "stapleFood": "기타",
        "temperature": "따뜻한 음식",
        "spiciness": "안매움",
        "customerType": "커플,친목",
        "needsConfirmation": false
      },
      {
        "id": "11-치킨-레터스-랩-13",
        "name": "치킨 레터스 랩",
        "allergens": [
          "닭고기",
          "밀"
        ],
        "cuisineType": "기타",
        "stapleFood": "기타",
        "temperature": "따뜻한 음식",
        "spiciness": "안매움",
        "customerType": "커플,친목",
        "needsConfirmation": false
      },
      {
        "id": "11-민트라임-쉬림프-14",
        "name": "민트라임 쉬림프",
        "allergens": [
          "새우"
        ],
        "cuisineType": "기타",
        "stapleFood": "기타",
        "temperature": "따뜻한 음식",
        "spiciness": "안매움",
        "customerType": "커플,친목",
        "needsConfirmation": false
      },
      {
        "id": "11-유린기-15",
        "name": "유린기",
        "allergens": [
          "닭고기",
          "밀"
        ],
        "cuisineType": "기타",
        "stapleFood": "기타",
        "temperature": "따뜻한 음식",
        "spiciness": "안매움",
        "customerType": "커플,친목",
        "needsConfirmation": false
      },
      {
        "id": "11-버섯샐러드-16",
        "name": "버섯샐러드",
        "allergens": [],
        "cuisineType": "기타",
        "stapleFood": "기타",
        "temperature": "차가운 음식",
        "spiciness": "안매움",
        "customerType": "커플,친목",
        "needsConfirmation": false
      },
      {
        "id": "11-게살볶음밥-17",
        "name": "게살볶음밥",
        "allergens": [
          "게"
        ],
        "cuisineType": "기타",
        "stapleFood": "밥",
        "temperature": "따뜻한 음식",
        "spiciness": "안매움",
        "customerType": "커플,친목",
        "needsConfirmation": false
      },
      {
        "id": "11-나시고랭-18",
        "name": "나시고랭",
        "allergens": [
          "계란(난류)"
        ],
        "cuisineType": "기타",
        "stapleFood": "밥",
        "temperature": "따뜻한 음식",
        "spiciness": "안매움",
        "customerType": "커플,친목",
        "needsConfirmation": false
      },
      {
        "id": "11-송로버섯-야채볶음밥-19",
        "name": "송로버섯 야채볶음밥",
        "allergens": [],
        "cuisineType": "기타",
        "stapleFood": "밥",
        "temperature": "따뜻한 음식",
        "spiciness": "안매움",
        "customerType": "커플,친목",
        "needsConfirmation": false
      },
      {
        "id": "11-송로버섯-크림리조또-20",
        "name": "송로버섯 크림리조또",
        "allergens": [
          "우유"
        ],
        "cuisineType": "기타",
        "stapleFood": "밥",
        "temperature": "따뜻한 음식",
        "spiciness": "안매움",
        "customerType": "커플,친목",
        "needsConfirmation": false
      },
      {
        "id": "11-머펀-21",
        "name": "머펀",
        "allergens": [
          "밀"
        ],
        "cuisineType": "기타",
        "stapleFood": "빵",
        "temperature": "따뜻한 음식",
        "spiciness": "안매움",
        "customerType": "커플,친목",
        "needsConfirmation": true,
        "confirmationQuestion": "어떤 음식인가요? (영문/뜻 등)"
      },
      {
        "id": "11-퍼보-22",
        "name": "퍼보",
        "allergens": [
          "돼지고기"
        ],
        "cuisineType": "기타",
        "stapleFood": "면",
        "temperature": "따뜻한 음식",
        "spiciness": "안매움",
        "customerType": "커플,친목",
        "needsConfirmation": true,
        "confirmationQuestion": "베트남 쌀국수(pho bo) 맞나요? 아니면 다른 것?"
      },
      {
        "id": "11-락사-23",
        "name": "락사",
        "allergens": [
          "코코넛",
          "새우",
          "밀"
        ],
        "cuisineType": "기타",
        "stapleFood": "면",
        "temperature": "따뜻한 음식",
        "spiciness": "안매움",
        "customerType": "커플,친목",
        "needsConfirmation": false
      },
      {
        "id": "11-친츠스파이시누들-24",
        "name": "친츠스파이시누들",
        "allergens": [
          "밀"
        ],
        "cuisineType": "기타",
        "stapleFood": "면",
        "temperature": "따뜻한 음식",
        "spiciness": "매움",
        "customerType": "커플,친목",
        "needsConfirmation": true,
        "confirmationQuestion": "베이스 면(쌀국수/밀국수)과 주재료(새우/닭/돼지)가 무엇인가요?"
      },
      {
        "id": "11-쉬림프-팟타이-25",
        "name": "쉬림프 팟타이",
        "allergens": [
          "땅콩",
          "새우"
        ],
        "cuisineType": "기타",
        "stapleFood": "면",
        "temperature": "따뜻한 음식",
        "spiciness": "안매움",
        "customerType": "커플,친목",
        "needsConfirmation": false
      },
      {
        "id": "11-소프트크랩-에그누들-26",
        "name": "소프트크랩 에그누들",
        "allergens": [
          "게",
          "계란(난류)",
          "밀"
        ],
        "cuisineType": "기타",
        "stapleFood": "면",
        "temperature": "따뜻한 음식",
        "spiciness": "안매움",
        "customerType": "커플,친목",
        "needsConfirmation": false
      },
      {
        "id": "11-친츠-똠양꿍-27",
        "name": "친츠 똠양꿍",
        "allergens": [
          "새우",
          "조개류"
        ],
        "cuisineType": "기타",
        "stapleFood": "기타",
        "temperature": "따뜻한 음식",
        "spiciness": "안매움",
        "customerType": "커플,친목",
        "needsConfirmation": false
      },
      {
        "id": "11-스프링-롤-28",
        "name": "스프링 롤",
        "allergens": [
          "밀",
          "대두"
        ],
        "cuisineType": "기타",
        "stapleFood": "기타",
        "temperature": "따뜻한 음식",
        "spiciness": "안매움",
        "customerType": "커플,친목",
        "needsConfirmation": true,
        "confirmationQuestion": "튀김인가요 생춘권인가요? 속재료(새우/돼지/채소)?"
      },
      {
        "id": "11-쨔죠-29",
        "name": "쨔죠",
        "allergens": [
          "대두",
          "계란(난류)"
        ],
        "cuisineType": "기타",
        "stapleFood": "기타",
        "temperature": "따뜻한 음식",
        "spiciness": "안매움",
        "customerType": "커플,친목",
        "needsConfirmation": true,
        "confirmationQuestion": "베트남 짜조(튀김 스프링롤)인가요? 속재료는?"
      },
      {
        "id": "11-딤섬-30",
        "name": "딤섬",
        "allergens": [
          "밀",
          "새우"
        ],
        "cuisineType": "기타",
        "stapleFood": "기타",
        "temperature": "따뜻한 음식",
        "spiciness": "안매움",
        "customerType": "커플,친목",
        "needsConfirmation": false
      },
      {
        "id": "11-라이스-31",
        "name": "라이스",
        "allergens": [],
        "cuisineType": "기타",
        "stapleFood": "밥",
        "temperature": "따뜻한 음식",
        "spiciness": "안매움",
        "customerType": "커플,친목",
        "needsConfirmation": true,
        "confirmationQuestion": "단순 흰밥인가요, 다른 재료가 들어가나요?"
      }
    ]
  },
  {
    "id": "12",
    "name": "첨단공원국밥",
    "photo": "/restaurants/12.png",
    "latitude": 35.023557,
    "longitude": 126.786521,
    "customerType": "혼밥,가족",
    "menus": [
      {
        "id": "12-풍성한-모듬국밥-32",
        "name": "풍성한 모듬국밥",
        "allergens": [
          "돼지고기"
        ],
        "cuisineType": "한식",
        "stapleFood": "밥",
        "temperature": "뜨거운 음식",
        "spiciness": "안매움",
        "customerType": "혼밥,가족",
        "needsConfirmation": false
      },
      {
        "id": "12-암뽕순대국밥-33",
        "name": "암뽕순대국밥",
        "allergens": [
          "돼지고기"
        ],
        "cuisineType": "한식",
        "stapleFood": "밥",
        "temperature": "뜨거운 음식",
        "spiciness": "안매움",
        "customerType": "혼밥,가족",
        "needsConfirmation": false
      },
      {
        "id": "12-매콤한-곱창-볶음-대-34",
        "name": "매콤한 곱창 볶음(대)",
        "allergens": [
          "돼지고기"
        ],
        "cuisineType": "한식",
        "stapleFood": "기타",
        "temperature": "따뜻한 음식",
        "spiciness": "매움",
        "customerType": "혼밥,가족",
        "needsConfirmation": false
      },
      {
        "id": "12-구수한-내장국밥-35",
        "name": "구수한 내장국밥",
        "allergens": [
          "돼지고기"
        ],
        "cuisineType": "한식",
        "stapleFood": "밥",
        "temperature": "뜨거운 음식",
        "spiciness": "안매움",
        "customerType": "혼밥,가족",
        "needsConfirmation": false
      },
      {
        "id": "12-부드러운-머리국밥-36",
        "name": "부드러운 머리국밥",
        "allergens": [
          "돼지고기"
        ],
        "cuisineType": "한식",
        "stapleFood": "밥",
        "temperature": "뜨거운 음식",
        "spiciness": "안매움",
        "customerType": "혼밥,가족",
        "needsConfirmation": false
      },
      {
        "id": "12-진한-감칠맛의-선지국밥-37",
        "name": "진한 감칠맛의 선지국밥",
        "allergens": [
          "돼지고기"
        ],
        "cuisineType": "한식",
        "stapleFood": "밥",
        "temperature": "뜨거운 음식",
        "spiciness": "안매움",
        "customerType": "혼밥,가족",
        "needsConfirmation": false
      },
      {
        "id": "12-해장의-정석-우거지뼈해장국-38",
        "name": "해장의 정석, 우거지뼈해장국",
        "allergens": [
          "돼지고기"
        ],
        "cuisineType": "한식",
        "stapleFood": "밥",
        "temperature": "뜨거운 음식",
        "spiciness": "안매움",
        "customerType": "혼밥,가족",
        "needsConfirmation": false
      },
      {
        "id": "12-쫄깃한-식감이-살아있는-순대국밥-39",
        "name": "쫄깃한 식감이 살아있는 순대국밥",
        "allergens": [
          "돼지고기"
        ],
        "cuisineType": "한식",
        "stapleFood": "밥",
        "temperature": "뜨거운 음식",
        "spiciness": "안매움",
        "customerType": "혼밥,가족",
        "needsConfirmation": false
      },
      {
        "id": "12-얼큰하고-진한-감자탕-대-40",
        "name": "얼큰하고 진한 감자탕(대)",
        "allergens": [
          "돼지고기"
        ],
        "cuisineType": "한식",
        "stapleFood": "기타",
        "temperature": "뜨거운 음식",
        "spiciness": "안매움",
        "customerType": "혼밥,가족",
        "needsConfirmation": false
      },
      {
        "id": "12-쫀득쫀득-모듬순대-41",
        "name": "쫀득쫀득 모듬순대",
        "allergens": [
          "돼지고기"
        ],
        "cuisineType": "한식",
        "stapleFood": "기타",
        "temperature": "따뜻한 음식",
        "spiciness": "안매움",
        "customerType": "혼밥,가족",
        "needsConfirmation": false
      },
      {
        "id": "12-찰순대-한접시-42",
        "name": "찰순대 한접시",
        "allergens": [
          "돼지고기"
        ],
        "cuisineType": "한식",
        "stapleFood": "기타",
        "temperature": "따뜻한 음식",
        "spiciness": "안매움",
        "customerType": "혼밥,가족",
        "needsConfirmation": false
      },
      {
        "id": "12-진한-국물-쫄깃한-식감-곱창전골-중-43",
        "name": "진한 국물&쫄깃한 식감,곱창전골(중)",
        "allergens": [
          "돼지고기"
        ],
        "cuisineType": "한식",
        "stapleFood": "기타",
        "temperature": "뜨거운 음식",
        "spiciness": "안매움",
        "customerType": "혼밥,가족",
        "needsConfirmation": false
      },
      {
        "id": "12-모듬-수육-44",
        "name": "모듬 수육",
        "allergens": [
          "돼지고기"
        ],
        "cuisineType": "한식",
        "stapleFood": "기타",
        "temperature": "따뜻한 음식",
        "spiciness": "안매움",
        "customerType": "혼밥,가족",
        "needsConfirmation": false
      },
      {
        "id": "12-부드러운-머리고기-한접시-45",
        "name": "부드러운 머리고기 한접시",
        "allergens": [
          "돼지고기"
        ],
        "cuisineType": "한식",
        "stapleFood": "기타",
        "temperature": "따뜻한 음식",
        "spiciness": "안매움",
        "customerType": "혼밥,가족",
        "needsConfirmation": false
      },
      {
        "id": "12-특별한-특수부위-수육-46",
        "name": "특별한 특수부위 수육",
        "allergens": [
          "돼지고기"
        ],
        "cuisineType": "한식",
        "stapleFood": "기타",
        "temperature": "따뜻한 음식",
        "spiciness": "안매움",
        "customerType": "혼밥,가족",
        "needsConfirmation": false
      },
      {
        "id": "12-맛보기-수육-47",
        "name": "맛보기 수육",
        "allergens": [
          "돼지고기"
        ],
        "cuisineType": "한식",
        "stapleFood": "기타",
        "temperature": "따뜻한 음식",
        "spiciness": "안매움",
        "customerType": "혼밥,가족",
        "needsConfirmation": false
      },
      {
        "id": "12-만두한접시-48",
        "name": "만두한접시",
        "allergens": [
          "밀"
        ],
        "cuisineType": "한식",
        "stapleFood": "기타",
        "temperature": "따뜻한 음식",
        "spiciness": "안매움",
        "customerType": "혼밥,가족",
        "needsConfirmation": false
      },
      {
        "id": "12-만두-반접시-49",
        "name": "만두 반접시",
        "allergens": [
          "밀"
        ],
        "cuisineType": "한식",
        "stapleFood": "기타",
        "temperature": "따뜻한 음식",
        "spiciness": "안매움",
        "customerType": "혼밥,가족",
        "needsConfirmation": false
      },
      {
        "id": "12-완벽한-마무리-볶음밥-50",
        "name": "완벽한 마무리, 볶음밥",
        "allergens": [
          "계란(난류)"
        ],
        "cuisineType": "한식",
        "stapleFood": "밥",
        "temperature": "따뜻한 음식",
        "spiciness": "안매움",
        "customerType": "혼밥,가족",
        "needsConfirmation": false
      },
      {
        "id": "12-매콤한-곱창-볶음-중-51",
        "name": "매콤한 곱창 볶음(중)",
        "allergens": [
          "돼지고기"
        ],
        "cuisineType": "한식",
        "stapleFood": "기타",
        "temperature": "따뜻한 음식",
        "spiciness": "매움",
        "customerType": "혼밥,가족",
        "needsConfirmation": false
      },
      {
        "id": "12-촉촉-쫀득-암뽕순대-한접시-52",
        "name": "촉촉 쫀득 암뽕순대 한접시",
        "allergens": [
          "돼지고기"
        ],
        "cuisineType": "한식",
        "stapleFood": "기타",
        "temperature": "따뜻한 음식",
        "spiciness": "안매움",
        "customerType": "혼밥,가족",
        "needsConfirmation": false
      },
      {
        "id": "12-항정수육국밥-53",
        "name": "항정수육국밥",
        "allergens": [
          "돼지고기"
        ],
        "cuisineType": "한식",
        "stapleFood": "밥",
        "temperature": "뜨거운 음식",
        "spiciness": "안매움",
        "customerType": "혼밥,가족",
        "needsConfirmation": false
      },
      {
        "id": "12-개운한-콩나물국밥-54",
        "name": "개운한 콩나물국밥",
        "allergens": [
          "대두"
        ],
        "cuisineType": "한식",
        "stapleFood": "밥",
        "temperature": "뜨거운 음식",
        "spiciness": "안매움",
        "customerType": "혼밥,가족",
        "needsConfirmation": false
      },
      {
        "id": "12-진한-국물-쫄깃한-식감-곱창전골-소-55",
        "name": "진한 국물&쫄깃한 식감,곱창전골(소)",
        "allergens": [
          "돼지고기"
        ],
        "cuisineType": "한식",
        "stapleFood": "기타",
        "temperature": "뜨거운 음식",
        "spiciness": "안매움",
        "customerType": "혼밥,가족",
        "needsConfirmation": false
      },
      {
        "id": "12-매콤한-곱창-볶음-소-56",
        "name": "매콤한 곱창 볶음(소)",
        "allergens": [
          "돼지고기"
        ],
        "cuisineType": "한식",
        "stapleFood": "기타",
        "temperature": "따뜻한 음식",
        "spiciness": "매움",
        "customerType": "혼밥,가족",
        "needsConfirmation": false
      }
    ]
  },
  {
    "id": "13",
    "name": "금성산호랭이",
    "photo": "/restaurants/13.png",
    "latitude": 35.022946,
    "longitude": 126.792385,
    "customerType": "커플,친목,가족",
    "menus": [
      {
        "id": "13-대호스테이크-57",
        "name": "대호스테이크",
        "allergens": [
          "쇠고기"
        ],
        "cuisineType": "양식",
        "stapleFood": "기타",
        "temperature": "따뜻한 음식",
        "spiciness": "안매움",
        "customerType": "커플,친목,가족",
        "needsConfirmation": false
      },
      {
        "id": "13-호돌이스테이크-58",
        "name": "호돌이스테이크",
        "allergens": [
          "쇠고기"
        ],
        "cuisineType": "양식",
        "stapleFood": "기타",
        "temperature": "따뜻한 음식",
        "spiciness": "안매움",
        "customerType": "커플,친목,가족",
        "needsConfirmation": false
      },
      {
        "id": "13-스테이크먹물리조또-59",
        "name": "스테이크먹물리조또",
        "allergens": [
          "쇠고기",
          "오징어",
          "우유"
        ],
        "cuisineType": "양식",
        "stapleFood": "밥",
        "temperature": "따뜻한 음식",
        "spiciness": "안매움",
        "customerType": "커플,친목,가족",
        "needsConfirmation": false
      },
      {
        "id": "13-로제파스타-60",
        "name": "로제파스타",
        "allergens": [
          "밀",
          "토마토"
        ],
        "cuisineType": "양식",
        "stapleFood": "면",
        "temperature": "따뜻한 음식",
        "spiciness": "안매움",
        "customerType": "커플,친목,가족",
        "needsConfirmation": false
      },
      {
        "id": "13-나폴리탄-파스타-61",
        "name": "나폴리탄 파스타",
        "allergens": [
          "밀",
          "토마토"
        ],
        "cuisineType": "양식",
        "stapleFood": "면",
        "temperature": "따뜻한 음식",
        "spiciness": "매움",
        "customerType": "커플,친목,가족",
        "needsConfirmation": false
      },
      {
        "id": "13-씨푸드토마토파스타-62",
        "name": "씨푸드토마토파스타",
        "allergens": [
          "밀",
          "토마토"
        ],
        "cuisineType": "양식",
        "stapleFood": "면",
        "temperature": "따뜻한 음식",
        "spiciness": "안매움",
        "customerType": "커플,친목,가족",
        "needsConfirmation": false
      },
      {
        "id": "13-투움바-파스타-63",
        "name": "투움바 파스타",
        "allergens": [
          "밀"
        ],
        "cuisineType": "양식",
        "stapleFood": "면",
        "temperature": "따뜻한 음식",
        "spiciness": "안매움",
        "customerType": "커플,친목,가족",
        "needsConfirmation": false
      },
      {
        "id": "13-베이컨크림파스타-64",
        "name": "베이컨크림파스타",
        "allergens": [
          "돼지고기",
          "밀",
          "우유"
        ],
        "cuisineType": "양식",
        "stapleFood": "면",
        "temperature": "따뜻한 음식",
        "spiciness": "안매움",
        "customerType": "커플,친목,가족",
        "needsConfirmation": false
      },
      {
        "id": "13-게살크림파스타-65",
        "name": "게살크림파스타",
        "allergens": [
          "게",
          "밀",
          "우유"
        ],
        "cuisineType": "양식",
        "stapleFood": "면",
        "temperature": "따뜻한 음식",
        "spiciness": "안매움",
        "customerType": "커플,친목,가족",
        "needsConfirmation": false
      },
      {
        "id": "13-청양베이컨파스타-66",
        "name": "청양베이컨파스타",
        "allergens": [
          "돼지고기",
          "밀"
        ],
        "cuisineType": "양식",
        "stapleFood": "면",
        "temperature": "따뜻한 음식",
        "spiciness": "매움",
        "customerType": "커플,친목,가족",
        "needsConfirmation": false
      },
      {
        "id": "13-두유크림뇨끼-67",
        "name": "두유크림뇨끼",
        "allergens": [
          "대두",
          "밀",
          "우유"
        ],
        "cuisineType": "양식",
        "stapleFood": "기타",
        "temperature": "따뜻한 음식",
        "spiciness": "안매움",
        "customerType": "커플,친목,가족",
        "needsConfirmation": false
      },
      {
        "id": "13-조개파스타-68",
        "name": "조개파스타",
        "allergens": [
          "밀",
          "조개류"
        ],
        "cuisineType": "양식",
        "stapleFood": "면",
        "temperature": "따뜻한 음식",
        "spiciness": "안매움",
        "customerType": "커플,친목,가족",
        "needsConfirmation": false
      },
      {
        "id": "13-듀록통삼겹스테이크-69",
        "name": "듀록통삼겹스테이크",
        "allergens": [
          "돼지고기",
          "쇠고기"
        ],
        "cuisineType": "양식",
        "stapleFood": "기타",
        "temperature": "따뜻한 음식",
        "spiciness": "안매움",
        "customerType": "커플,친목,가족",
        "needsConfirmation": false
      },
      {
        "id": "13-상하이파스타-70",
        "name": "상하이파스타",
        "allergens": [
          "밀"
        ],
        "cuisineType": "양식",
        "stapleFood": "면",
        "temperature": "따뜻한 음식",
        "spiciness": "안매움",
        "customerType": "커플,친목,가족",
        "needsConfirmation": false
      },
      {
        "id": "13-새우바질오일파스타-71",
        "name": "새우바질오일파스타",
        "allergens": [
          "밀",
          "새우"
        ],
        "cuisineType": "양식",
        "stapleFood": "면",
        "temperature": "따뜻한 음식",
        "spiciness": "안매움",
        "customerType": "커플,친목,가족",
        "needsConfirmation": false
      },
      {
        "id": "13-차돌묵은지파스타-72",
        "name": "차돌묵은지파스타",
        "allergens": [
          "밀",
          "쇠고기"
        ],
        "cuisineType": "양식",
        "stapleFood": "면",
        "temperature": "따뜻한 음식",
        "spiciness": "안매움",
        "customerType": "커플,친목,가족",
        "needsConfirmation": false
      },
      {
        "id": "13-명란고사리파스타-73",
        "name": "명란고사리파스타",
        "allergens": [
          "명란(어란)",
          "밀"
        ],
        "cuisineType": "양식",
        "stapleFood": "면",
        "temperature": "따뜻한 음식",
        "spiciness": "안매움",
        "customerType": "커플,친목,가족",
        "needsConfirmation": false
      },
      {
        "id": "13-차돌중화크림파스타-74",
        "name": "차돌중화크림파스타",
        "allergens": [
          "밀",
          "쇠고기",
          "우유"
        ],
        "cuisineType": "양식",
        "stapleFood": "면",
        "temperature": "따뜻한 음식",
        "spiciness": "안매움",
        "customerType": "커플,친목,가족",
        "needsConfirmation": false
      },
      {
        "id": "13-강된장삼겹-파스타-75",
        "name": "강된장삼겹 파스타",
        "allergens": [
          "대두",
          "돼지고기",
          "밀"
        ],
        "cuisineType": "양식",
        "stapleFood": "면",
        "temperature": "따뜻한 음식",
        "spiciness": "안매움",
        "customerType": "커플,친목,가족",
        "needsConfirmation": true,
        "confirmationQuestion": "강된장 외 다른 알레르겐(견과류/우유) 있나요?"
      },
      {
        "id": "13-마늘쫑-알리오올리오-76",
        "name": "마늘쫑 알리오올리오",
        "allergens": [
          "밀"
        ],
        "cuisineType": "양식",
        "stapleFood": "면",
        "temperature": "따뜻한 음식",
        "spiciness": "안매움",
        "customerType": "커플,친목,가족",
        "needsConfirmation": false
      },
      {
        "id": "13-마르게리따-피자-77",
        "name": "마르게리따 피자",
        "allergens": [
          "밀",
          "우유",
          "토마토"
        ],
        "cuisineType": "양식",
        "stapleFood": "빵",
        "temperature": "따뜻한 음식",
        "spiciness": "안매움",
        "customerType": "커플,친목,가족",
        "needsConfirmation": false
      },
      {
        "id": "13-페퍼로니피자-78",
        "name": "페퍼로니피자",
        "allergens": [
          "밀",
          "우유"
        ],
        "cuisineType": "양식",
        "stapleFood": "빵",
        "temperature": "따뜻한 음식",
        "spiciness": "안매움",
        "customerType": "커플,친목,가족",
        "needsConfirmation": false
      },
      {
        "id": "13-스테이크샐러드피자-79",
        "name": "스테이크샐러드피자",
        "allergens": [
          "밀",
          "쇠고기",
          "우유"
        ],
        "cuisineType": "양식",
        "stapleFood": "빵",
        "temperature": "따뜻한 음식",
        "spiciness": "안매움",
        "customerType": "커플,친목,가족",
        "needsConfirmation": false
      },
      {
        "id": "13-통삼겹김치필라프-80",
        "name": "통삼겹김치필라프",
        "allergens": [
          "돼지고기"
        ],
        "cuisineType": "양식",
        "stapleFood": "밥",
        "temperature": "따뜻한 음식",
        "spiciness": "안매움",
        "customerType": "커플,친목,가족",
        "needsConfirmation": false
      },
      {
        "id": "13-핫비프스테이크피자-81",
        "name": "핫비프스테이크피자",
        "allergens": [
          "밀",
          "쇠고기",
          "우유"
        ],
        "cuisineType": "양식",
        "stapleFood": "빵",
        "temperature": "따뜻한 음식",
        "spiciness": "매움",
        "customerType": "커플,친목,가족",
        "needsConfirmation": false
      },
      {
        "id": "13-리얼불고기피자-82",
        "name": "리얼불고기피자",
        "allergens": [
          "밀",
          "우유"
        ],
        "cuisineType": "양식",
        "stapleFood": "빵",
        "temperature": "따뜻한 음식",
        "spiciness": "안매움",
        "customerType": "커플,친목,가족",
        "needsConfirmation": false
      },
      {
        "id": "13-콘테이토-피자-83",
        "name": "콘테이토 피자",
        "allergens": [
          "밀",
          "우유"
        ],
        "cuisineType": "양식",
        "stapleFood": "빵",
        "temperature": "따뜻한 음식",
        "spiciness": "안매움",
        "customerType": "커플,친목,가족",
        "needsConfirmation": true,
        "confirmationQuestion": "콘+토마토? 콘+포테이토? 정확한 토핑은?"
      },
      {
        "id": "13-리얼리코타치즈샐러드-84",
        "name": "리얼리코타치즈샐러드",
        "allergens": [
          "우유"
        ],
        "cuisineType": "양식",
        "stapleFood": "기타",
        "temperature": "차가운 음식",
        "spiciness": "안매움",
        "customerType": "커플,친목,가족",
        "needsConfirmation": false
      },
      {
        "id": "13-생연어샐러드-85",
        "name": "생연어샐러드",
        "allergens": [
          "연어"
        ],
        "cuisineType": "양식",
        "stapleFood": "기타",
        "temperature": "차가운 음식",
        "spiciness": "안매움",
        "customerType": "커플,친목,가족",
        "needsConfirmation": false
      },
      {
        "id": "13-멘보샤-코코넛쉬림프-86",
        "name": "멘보샤&코코넛쉬림프",
        "allergens": [
          "새우",
          "코코넛"
        ],
        "cuisineType": "양식",
        "stapleFood": "기타",
        "temperature": "따뜻한 음식",
        "spiciness": "안매움",
        "customerType": "커플,친목,가족",
        "needsConfirmation": true,
        "confirmationQuestion": "두 메뉴 세트인가요? 멘보샤(새우토스트) 맞나요?"
      },
      {
        "id": "13-판나코타-푸딩-87",
        "name": "판나코타(푸딩)",
        "allergens": [
          "우유"
        ],
        "cuisineType": "양식",
        "stapleFood": "기타",
        "temperature": "차가운 음식",
        "spiciness": "안매움",
        "customerType": "커플,친목,가족",
        "needsConfirmation": false
      },
      {
        "id": "13-콘샐러드-88",
        "name": "콘샐러드",
        "allergens": [],
        "cuisineType": "양식",
        "stapleFood": "기타",
        "temperature": "차가운 음식",
        "spiciness": "안매움",
        "customerType": "커플,친목,가족",
        "needsConfirmation": false
      },
      {
        "id": "13-메가크런치-89",
        "name": "메가크런치",
        "allergens": [
          "밀"
        ],
        "cuisineType": "양식",
        "stapleFood": "기타",
        "temperature": "따뜻한 음식",
        "spiciness": "안매움",
        "customerType": "커플,친목,가족",
        "needsConfirmation": true,
        "confirmationQuestion": "어떤 음식인가요? (튀김류? 디저트?)"
      },
      {
        "id": "13-닭갈비필라프-90",
        "name": "닭갈비필라프",
        "allergens": [
          "닭고기",
          "쇠고기"
        ],
        "cuisineType": "양식",
        "stapleFood": "밥",
        "temperature": "따뜻한 음식",
        "spiciness": "안매움",
        "customerType": "커플,친목,가족",
        "needsConfirmation": false
      },
      {
        "id": "13-강된장항정필라프-91",
        "name": "강된장항정필라프",
        "allergens": [
          "대두",
          "돼지고기"
        ],
        "cuisineType": "양식",
        "stapleFood": "밥",
        "temperature": "따뜻한 음식",
        "spiciness": "안매움",
        "customerType": "커플,친목,가족",
        "needsConfirmation": true,
        "confirmationQuestion": "치즈/크림 등 우유 들어가나요?"
      },
      {
        "id": "13-게내장리조또-92",
        "name": "게내장리조또",
        "allergens": [
          "게",
          "돼지고기",
          "우유"
        ],
        "cuisineType": "양식",
        "stapleFood": "밥",
        "temperature": "따뜻한 음식",
        "spiciness": "안매움",
        "customerType": "커플,친목,가족",
        "needsConfirmation": false
      },
      {
        "id": "13-스테이크생와사비리조또-93",
        "name": "스테이크생와사비리조또",
        "allergens": [
          "쇠고기",
          "우유"
        ],
        "cuisineType": "양식",
        "stapleFood": "밥",
        "temperature": "따뜻한 음식",
        "spiciness": "안매움",
        "customerType": "커플,친목,가족",
        "needsConfirmation": false
      },
      {
        "id": "13-베이컨크림리조또-94",
        "name": "베이컨크림리조또",
        "allergens": [
          "돼지고기",
          "우유"
        ],
        "cuisineType": "양식",
        "stapleFood": "밥",
        "temperature": "따뜻한 음식",
        "spiciness": "안매움",
        "customerType": "커플,친목,가족",
        "needsConfirmation": false
      },
      {
        "id": "13-새우로제리조또-95",
        "name": "새우로제리조또",
        "allergens": [
          "새우",
          "우유",
          "토마토"
        ],
        "cuisineType": "양식",
        "stapleFood": "밥",
        "temperature": "따뜻한 음식",
        "spiciness": "안매움",
        "customerType": "커플,친목,가족",
        "needsConfirmation": false
      }
    ]
  },
  {
    "id": "14",
    "name": "효비초밥",
    "photo": "/restaurants/14.png",
    "latitude": 35.018106,
    "longitude": 126.785581,
    "customerType": "혼밥,커플,친목",
    "menus": [
      {
        "id": "14-구운연어4p-구운새우4p-96",
        "name": "구운연어4p+구운새우4p",
        "allergens": [
          "새우",
          "연어"
        ],
        "cuisineType": "일식",
        "stapleFood": "기타",
        "temperature": "따뜻한 음식",
        "spiciness": "안매움",
        "customerType": "혼밥,커플,친목",
        "needsConfirmation": false
      },
      {
        "id": "14-활어초밥10p-97",
        "name": "활어초밥10p",
        "allergens": [
          "활어"
        ],
        "cuisineType": "일식",
        "stapleFood": "밥",
        "temperature": "차가운 음식",
        "spiciness": "안매움",
        "customerType": "혼밥,커플,친목",
        "needsConfirmation": false
      },
      {
        "id": "14-참치초밥10p-98",
        "name": "참치초밥10p",
        "allergens": [
          "참치"
        ],
        "cuisineType": "일식",
        "stapleFood": "밥",
        "temperature": "차가운 음식",
        "spiciness": "안매움",
        "customerType": "혼밥,커플,친목",
        "needsConfirmation": false
      },
      {
        "id": "14-연어초밥8p-99",
        "name": "연어초밥8p",
        "allergens": [
          "연어"
        ],
        "cuisineType": "일식",
        "stapleFood": "밥",
        "temperature": "차가운 음식",
        "spiciness": "안매움",
        "customerType": "혼밥,커플,친목",
        "needsConfirmation": false
      },
      {
        "id": "14-구운-연어초밥8p-100",
        "name": "구운 연어초밥8p",
        "allergens": [
          "연어"
        ],
        "cuisineType": "일식",
        "stapleFood": "밥",
        "temperature": "차가운 음식",
        "spiciness": "안매움",
        "customerType": "혼밥,커플,친목",
        "needsConfirmation": false
      },
      {
        "id": "14-스테이크초밥8p-101",
        "name": "스테이크초밥8p",
        "allergens": [
          "쇠고기"
        ],
        "cuisineType": "일식",
        "stapleFood": "밥",
        "temperature": "따뜻한 음식",
        "spiciness": "안매움",
        "customerType": "혼밥,커플,친목",
        "needsConfirmation": false
      },
      {
        "id": "14-소라초밥8p-102",
        "name": "소라초밥8p",
        "allergens": [
          "조개류"
        ],
        "cuisineType": "일식",
        "stapleFood": "밥",
        "temperature": "차가운 음식",
        "spiciness": "안매움",
        "customerType": "혼밥,커플,친목",
        "needsConfirmation": false
      },
      {
        "id": "14-새우초밥8p-103",
        "name": "새우초밥8p",
        "allergens": [
          "새우"
        ],
        "cuisineType": "일식",
        "stapleFood": "밥",
        "temperature": "차가운 음식",
        "spiciness": "안매움",
        "customerType": "혼밥,커플,친목",
        "needsConfirmation": false
      },
      {
        "id": "14-생-새우초밥8p-104",
        "name": "생 새우초밥8p",
        "allergens": [
          "새우"
        ],
        "cuisineType": "일식",
        "stapleFood": "밥",
        "temperature": "차가운 음식",
        "spiciness": "안매움",
        "customerType": "혼밥,커플,친목",
        "needsConfirmation": false
      },
      {
        "id": "14-장어초밥8p-105",
        "name": "장어초밥8p",
        "allergens": [
          "장어"
        ],
        "cuisineType": "일식",
        "stapleFood": "밥",
        "temperature": "따뜻한 음식",
        "spiciness": "안매움",
        "customerType": "혼밥,커플,친목",
        "needsConfirmation": false
      },
      {
        "id": "14-모듬초밥-106",
        "name": "모듬초밥",
        "allergens": [
          "광어",
          "연어",
          "참치"
        ],
        "cuisineType": "일식",
        "stapleFood": "밥",
        "temperature": "차가운 음식",
        "spiciness": "안매움",
        "customerType": "혼밥,커플,친목",
        "needsConfirmation": true,
        "confirmationQuestion": "재료 정보 부족 - 확인 부탁드립니다"
      },
      {
        "id": "14-유부초밥6p-107",
        "name": "유부초밥6p",
        "allergens": [
          "대두"
        ],
        "cuisineType": "일식",
        "stapleFood": "밥",
        "temperature": "따뜻한 음식",
        "spiciness": "안매움",
        "customerType": "혼밥,커플,친목",
        "needsConfirmation": false
      },
      {
        "id": "14-모듬사시미-소-2인-108",
        "name": "모듬사시미 소(2인)",
        "allergens": [
          "광어",
          "연어",
          "참치"
        ],
        "cuisineType": "일식",
        "stapleFood": "기타",
        "temperature": "차가운 음식",
        "spiciness": "안매움",
        "customerType": "혼밥,커플,친목",
        "needsConfirmation": true,
        "confirmationQuestion": "재료 정보 부족 - 확인 부탁드립니다"
      },
      {
        "id": "14-참치사시미-대-4인-109",
        "name": "참치사시미 대(4인)",
        "allergens": [
          "참치"
        ],
        "cuisineType": "일식",
        "stapleFood": "기타",
        "temperature": "차가운 음식",
        "spiciness": "안매움",
        "customerType": "혼밥,커플,친목",
        "needsConfirmation": false
      },
      {
        "id": "14-연어-한-접시-110",
        "name": "연어 한 접시",
        "allergens": [
          "연어"
        ],
        "cuisineType": "일식",
        "stapleFood": "기타",
        "temperature": "차가운 음식",
        "spiciness": "안매움",
        "customerType": "혼밥,커플,친목",
        "needsConfirmation": false
      },
      {
        "id": "14-참-다랑어-뱃살-111",
        "name": "참 다랑어 뱃살",
        "allergens": [
          "참치"
        ],
        "cuisineType": "일식",
        "stapleFood": "기타",
        "temperature": "차가운 음식",
        "spiciness": "안매움",
        "customerType": "혼밥,커플,친목",
        "needsConfirmation": false
      },
      {
        "id": "14-활어2p-112",
        "name": "활어2p",
        "allergens": [
          "활어"
        ],
        "cuisineType": "일식",
        "stapleFood": "기타",
        "temperature": "차가운 음식",
        "spiciness": "안매움",
        "customerType": "혼밥,커플,친목",
        "needsConfirmation": false
      },
      {
        "id": "14-특-모듬초밥-113",
        "name": "특 모듬초밥",
        "allergens": [
          "광어",
          "연어",
          "참치"
        ],
        "cuisineType": "일식",
        "stapleFood": "밥",
        "temperature": "차가운 음식",
        "spiciness": "안매움",
        "customerType": "혼밥,커플,친목",
        "needsConfirmation": true,
        "confirmationQuestion": "재료 정보 부족 - 확인 부탁드립니다"
      },
      {
        "id": "14-광어-지느러미2p-114",
        "name": "광어 지느러미2p",
        "allergens": [
          "광어"
        ],
        "cuisineType": "일식",
        "stapleFood": "기타",
        "temperature": "차가운 음식",
        "spiciness": "안매움",
        "customerType": "혼밥,커플,친목",
        "needsConfirmation": false
      },
      {
        "id": "14-연어2p-115",
        "name": "연어2p",
        "allergens": [
          "연어"
        ],
        "cuisineType": "일식",
        "stapleFood": "기타",
        "temperature": "차가운 음식",
        "spiciness": "안매움",
        "customerType": "혼밥,커플,친목",
        "needsConfirmation": false
      },
      {
        "id": "14-구운연어2p-116",
        "name": "구운연어2p",
        "allergens": [
          "연어"
        ],
        "cuisineType": "일식",
        "stapleFood": "기타",
        "temperature": "따뜻한 음식",
        "spiciness": "안매움",
        "customerType": "혼밥,커플,친목",
        "needsConfirmation": false
      }
    ]
  },
  {
    "id": "15",
    "name": "돌담",
    "photo": "/restaurants/15.png",
    "latitude": 35.022494,
    "longitude": 126.786909,
    "customerType": "가족,친목",
    "menus": [
      {
        "id": "15-보리굴비정식-117",
        "name": "보리굴비정식",
        "allergens": [
          "조기"
        ],
        "cuisineType": "한식",
        "stapleFood": "밥",
        "temperature": "따뜻한 음식",
        "spiciness": "안매움",
        "customerType": "가족,친목",
        "needsConfirmation": true,
        "confirmationQuestion": "굴비 외 반찬 중 주요 알레르겐(계란/콩/새우 등) 있나요?"
      },
      {
        "id": "15-한정식-118",
        "name": "한정식",
        "allergens": [],
        "cuisineType": "한식",
        "stapleFood": "밥",
        "temperature": "따뜻한 음식",
        "spiciness": "안매움",
        "customerType": "가족",
        "needsConfirmation": true,
        "confirmationQuestion": "주요 반찬 구성을 알려주세요"
      }
    ]
  },
  {
    "id": "1",
    "name": "베르비비",
    "photo": "/restaurants/1.png",
    "latitude": 35.0177708,
    "longitude": 126.7851932,
    "customerType": "커플,친목",
    "menus": [
      {
        "id": "1-베르비비-하우스-샐러드-119",
        "name": "베르비비 하우스 샐러드",
        "description": "계절과일, 카피콜라햄, 리코타치즈 등",
        "allergens": [
          "돼지고기",
          "우유"
        ],
        "cuisineType": "양식",
        "stapleFood": "기타",
        "temperature": "차가운 음식",
        "spiciness": "안매움",
        "customerType": "커플,친목",
        "needsConfirmation": false
      },
      {
        "id": "1-알배추-구이-샐러드-120",
        "name": "알배추 구이 샐러드",
        "allergens": [],
        "cuisineType": "양식",
        "stapleFood": "기타",
        "temperature": "따뜻한 음식",
        "spiciness": "안매움",
        "customerType": "커플,친목",
        "needsConfirmation": false
      },
      {
        "id": "1-타이거-새우-감버로니-오일-파스타-121",
        "name": "타이거 새우 감버로니 오일 파스타",
        "allergens": [
          "밀",
          "새우"
        ],
        "cuisineType": "양식",
        "stapleFood": "면",
        "temperature": "따뜻한 음식",
        "spiciness": "안매움",
        "customerType": "커플,친목",
        "needsConfirmation": false
      },
      {
        "id": "1-명란-푸타네스카-오일-파스타-122",
        "name": "명란 푸타네스카 오일 파스타",
        "allergens": [
          "명란(어란)",
          "밀",
          "토마토"
        ],
        "cuisineType": "양식",
        "stapleFood": "면",
        "temperature": "따뜻한 음식",
        "spiciness": "안매움",
        "customerType": "커플,친목",
        "needsConfirmation": false
      },
      {
        "id": "1-연어-스테이크-크림-파스타-123",
        "name": "연어 스테이크 크림 파스타",
        "allergens": [
          "밀",
          "쇠고기",
          "연어",
          "우유"
        ],
        "cuisineType": "양식",
        "stapleFood": "면",
        "temperature": "따뜻한 음식",
        "spiciness": "안매움",
        "customerType": "커플,친목",
        "needsConfirmation": false
      },
      {
        "id": "1-바질-크림-파스타-124",
        "name": "바질 크림 파스타",
        "allergens": [
          "밀",
          "우유"
        ],
        "cuisineType": "양식",
        "stapleFood": "면",
        "temperature": "따뜻한 음식",
        "spiciness": "안매움",
        "customerType": "커플,친목",
        "needsConfirmation": false
      },
      {
        "id": "1-트러플-머쉬룸-페투치네-125",
        "name": "트러플 머쉬룸 페투치네",
        "allergens": [
          "밀"
        ],
        "cuisineType": "양식",
        "stapleFood": "면",
        "temperature": "따뜻한 음식",
        "spiciness": "안매움",
        "customerType": "커플,친목",
        "needsConfirmation": false
      },
      {
        "id": "1-그릴드-소세지-토마토-파스타-126",
        "name": "그릴드 소세지 토마토 파스타",
        "allergens": [
          "돼지고기",
          "밀",
          "토마토"
        ],
        "cuisineType": "양식",
        "stapleFood": "면",
        "temperature": "따뜻한 음식",
        "spiciness": "안매움",
        "customerType": "커플,친목",
        "needsConfirmation": false
      },
      {
        "id": "1-쉬림프-로제-파스타-127",
        "name": "쉬림프 로제 파스타",
        "allergens": [
          "밀",
          "새우",
          "토마토"
        ],
        "cuisineType": "양식",
        "stapleFood": "면",
        "temperature": "따뜻한 음식",
        "spiciness": "안매움",
        "customerType": "커플,친목",
        "needsConfirmation": false
      },
      {
        "id": "1-클래식-비프-볼로네제-128",
        "name": "클래식 비프 볼로네제",
        "allergens": [
          "쇠고기",
          "토마토"
        ],
        "cuisineType": "양식",
        "stapleFood": "기타",
        "temperature": "따뜻한 음식",
        "spiciness": "안매움",
        "customerType": "커플,친목",
        "needsConfirmation": false
      },
      {
        "id": "1-치오피노-스파게티니-129",
        "name": "치오피노 스파게티니",
        "allergens": [
          "밀",
          "토마토"
        ],
        "cuisineType": "양식",
        "stapleFood": "면",
        "temperature": "따뜻한 음식",
        "spiciness": "안매움",
        "customerType": "커플,친목",
        "needsConfirmation": false
      },
      {
        "id": "1-알감자-클래식-비프-라자냐-130",
        "name": "알감자 클래식 비프 라자냐",
        "allergens": [
          "밀",
          "쇠고기"
        ],
        "cuisineType": "양식",
        "stapleFood": "면",
        "temperature": "따뜻한 음식",
        "spiciness": "안매움",
        "customerType": "커플,친목",
        "needsConfirmation": false
      },
      {
        "id": "1-스테이크-머쉬룸-리소토-131",
        "name": "스테이크 머쉬룸 리소토",
        "allergens": [
          "쇠고기",
          "우유"
        ],
        "cuisineType": "양식",
        "stapleFood": "밥",
        "temperature": "따뜻한 음식",
        "spiciness": "안매움",
        "customerType": "커플,친목",
        "needsConfirmation": false
      },
      {
        "id": "1-연어-로제-리소토-132",
        "name": "연어 로제 리소토",
        "allergens": [
          "연어",
          "우유",
          "토마토"
        ],
        "cuisineType": "양식",
        "stapleFood": "밥",
        "temperature": "따뜻한 음식",
        "spiciness": "안매움",
        "customerType": "커플,친목",
        "needsConfirmation": false
      },
      {
        "id": "1-관자-먹물-리소토-133",
        "name": "관자 먹물 리소토",
        "allergens": [
          "오징어",
          "우유",
          "조개류"
        ],
        "cuisineType": "양식",
        "stapleFood": "밥",
        "temperature": "따뜻한 음식",
        "spiciness": "안매움",
        "customerType": "커플,친목",
        "needsConfirmation": false
      },
      {
        "id": "1-로티세리-치킨-오리엔탈-필라프-134",
        "name": "로티세리 치킨 오리엔탈 필라프",
        "allergens": [
          "닭고기",
          "오리"
        ],
        "cuisineType": "양식",
        "stapleFood": "밥",
        "temperature": "따뜻한 음식",
        "spiciness": "안매움",
        "customerType": "커플,친목",
        "needsConfirmation": false
      },
      {
        "id": "1-스테이크-다이앤-채끝등심-135",
        "name": "스테이크 다이앤(채끝등심)",
        "allergens": [
          "쇠고기"
        ],
        "cuisineType": "양식",
        "stapleFood": "기타",
        "temperature": "따뜻한 음식",
        "spiciness": "안매움",
        "customerType": "커플,친목",
        "needsConfirmation": false
      },
      {
        "id": "1-안심-스테이크-136",
        "name": "안심 스테이크",
        "allergens": [
          "쇠고기"
        ],
        "cuisineType": "양식",
        "stapleFood": "기타",
        "temperature": "따뜻한 음식",
        "spiciness": "안매움",
        "customerType": "커플,친목",
        "needsConfirmation": false
      },
      {
        "id": "1-바질-카피콜라-피자-137",
        "name": "바질 카피콜라 피자",
        "allergens": [
          "돼지고기",
          "밀",
          "우유"
        ],
        "cuisineType": "양식",
        "stapleFood": "빵",
        "temperature": "따뜻한 음식",
        "spiciness": "안매움",
        "customerType": "커플,친목",
        "needsConfirmation": false
      },
      {
        "id": "1-감바스-피자-138",
        "name": "감바스 피자",
        "allergens": [
          "밀",
          "새우",
          "우유"
        ],
        "cuisineType": "양식",
        "stapleFood": "빵",
        "temperature": "따뜻한 음식",
        "spiciness": "안매움",
        "customerType": "커플,친목",
        "needsConfirmation": false
      },
      {
        "id": "1-브리-고르곤졸라-139",
        "name": "브리 고르곤졸라",
        "allergens": [
          "우유"
        ],
        "cuisineType": "양식",
        "stapleFood": "빵",
        "temperature": "따뜻한 음식",
        "spiciness": "안매움",
        "customerType": "커플,친목",
        "needsConfirmation": false
      },
      {
        "id": "1-페퍼로니-피자-140",
        "name": "페퍼로니 피자",
        "allergens": [
          "밀",
          "우유"
        ],
        "cuisineType": "양식",
        "stapleFood": "빵",
        "temperature": "따뜻한 음식",
        "spiciness": "안매움",
        "customerType": "커플,친목",
        "needsConfirmation": false
      },
      {
        "id": "1-스테이크-버섯-리소토-141",
        "name": "스테이크 버섯 리소토",
        "allergens": [
          "쇠고기",
          "우유"
        ],
        "cuisineType": "양식",
        "stapleFood": "밥",
        "temperature": "따뜻한 음식",
        "spiciness": "안매움",
        "customerType": "커플,친목",
        "needsConfirmation": false
      },
      {
        "id": "1-통베이컨-크림-파스타-142",
        "name": "통베이컨 크림 파스타",
        "allergens": [
          "돼지고기",
          "밀",
          "우유"
        ],
        "cuisineType": "양식",
        "stapleFood": "면",
        "temperature": "따뜻한 음식",
        "spiciness": "안매움",
        "customerType": "커플,친목",
        "needsConfirmation": false
      },
      {
        "id": "1-감베로니-파스타-143",
        "name": "감베로니 파스타",
        "allergens": [
          "밀",
          "새우"
        ],
        "cuisineType": "양식",
        "stapleFood": "면",
        "temperature": "따뜻한 음식",
        "spiciness": "안매움",
        "customerType": "커플,친목",
        "needsConfirmation": false
      },
      {
        "id": "1-풍기-프로슈토-파스타-144",
        "name": "풍기 프로슈토 파스타",
        "allergens": [
          "밀",
          "돼지고기"
        ],
        "cuisineType": "양식",
        "stapleFood": "면",
        "temperature": "따뜻한 음식",
        "spiciness": "안매움",
        "customerType": "커플,친목",
        "needsConfirmation": false
      }
    ]
  },
  {
    "id": "16",
    "name": "다가와스시",
    "photo": "/restaurants/16.png",
    "latitude": 35.014524,
    "longitude": 126.791557,
    "customerType": "혼밥,커플,친목",
    "menus": [
      {
        "id": "16-오늘의-초밥-145",
        "name": "오늘의 초밥",
        "allergens": [
          "광어",
          "새우",
          "연어",
          "참치",
          "계란(난류)",
          "장어",
          "활어"
        ],
        "cuisineType": "일식",
        "stapleFood": "밥",
        "temperature": "차가운 음식",
        "spiciness": "안매움",
        "customerType": "혼밥,커플,친목",
        "needsConfirmation": false
      },
      {
        "id": "16-특선-초밥-146",
        "name": "특선 초밥",
        "allergens": [
          "광어",
          "새우",
          "연어",
          "참치",
          "계란(난류)",
          "장어",
          "활어"
        ],
        "cuisineType": "일식",
        "stapleFood": "밥",
        "temperature": "차가운 음식",
        "spiciness": "안매움",
        "customerType": "혼밥,커플,친목",
        "needsConfirmation": false
      },
      {
        "id": "16-프리미엄-초밥-147",
        "name": "프리미엄 초밥",
        "allergens": [
          "광어",
          "새우",
          "연어",
          "참치",
          "계란(난류)",
          "장어",
          "활어"
        ],
        "cuisineType": "일식",
        "stapleFood": "밥",
        "temperature": "차가운 음식",
        "spiciness": "안매움",
        "customerType": "혼밥,커플,친목",
        "needsConfirmation": false
      },
      {
        "id": "16-모듬-초밥-148",
        "name": "모듬 초밥",
        "allergens": [
          "광어",
          "새우",
          "연어",
          "참치",
          "계란(난류)",
          "장어",
          "활어"
        ],
        "cuisineType": "일식",
        "stapleFood": "밥",
        "temperature": "차가운 음식",
        "spiciness": "안매움",
        "customerType": "혼밥,커플,친목",
        "needsConfirmation": false
      },
      {
        "id": "16-연어-초밥-149",
        "name": "연어 초밥",
        "allergens": [
          "연어"
        ],
        "cuisineType": "일식",
        "stapleFood": "밥",
        "temperature": "차가운 음식",
        "spiciness": "안매움",
        "customerType": "혼밥,커플,친목",
        "needsConfirmation": false
      },
      {
        "id": "16-광어-초밥-150",
        "name": "광어 초밥",
        "allergens": [
          "광어"
        ],
        "cuisineType": "일식",
        "stapleFood": "밥",
        "temperature": "차가운 음식",
        "spiciness": "안매움",
        "customerType": "혼밥,커플,친목",
        "needsConfirmation": false
      },
      {
        "id": "16-활어-초밥-151",
        "name": "활어 초밥",
        "allergens": [
          "활어"
        ],
        "cuisineType": "일식",
        "stapleFood": "밥",
        "temperature": "차가운 음식",
        "spiciness": "안매움",
        "customerType": "혼밥,커플,친목",
        "needsConfirmation": false
      },
      {
        "id": "16-새우-초밥-152",
        "name": "새우 초밥",
        "allergens": [
          "새우"
        ],
        "cuisineType": "일식",
        "stapleFood": "밥",
        "temperature": "차가운 음식",
        "spiciness": "안매움",
        "customerType": "혼밥,커플,친목",
        "needsConfirmation": false
      },
      {
        "id": "16-소고기-초밥-153",
        "name": "소고기 초밥",
        "allergens": [
          "쇠고기"
        ],
        "cuisineType": "일식",
        "stapleFood": "밥",
        "temperature": "따뜻한 음식",
        "spiciness": "안매움",
        "customerType": "혼밥,커플,친목",
        "needsConfirmation": false
      },
      {
        "id": "16-참치-초밥-154",
        "name": "참치 초밥",
        "allergens": [
          "참치"
        ],
        "cuisineType": "일식",
        "stapleFood": "밥",
        "temperature": "차가운 음식",
        "spiciness": "안매움",
        "customerType": "혼밥,커플,친목",
        "needsConfirmation": false
      },
      {
        "id": "16-타코와사비-군함-155",
        "name": "타코와사비 군함",
        "allergens": [
          "낙지"
        ],
        "cuisineType": "일식",
        "stapleFood": "밥",
        "temperature": "차가운 음식",
        "spiciness": "매움",
        "customerType": "혼밥,커플,친목",
        "needsConfirmation": false
      },
      {
        "id": "16-장어-덮밥-156",
        "name": "장어 덮밥",
        "allergens": [
          "장어"
        ],
        "cuisineType": "일식",
        "stapleFood": "밥",
        "temperature": "따뜻한 음식",
        "spiciness": "안매움",
        "customerType": "혼밥,커플,친목",
        "needsConfirmation": false
      },
      {
        "id": "16-회덮밥-157",
        "name": "회덮밥",
        "allergens": [
          "광어",
          "연어",
          "참치"
        ],
        "cuisineType": "일식",
        "stapleFood": "밥",
        "temperature": "차가운 음식",
        "spiciness": "안매움",
        "customerType": "혼밥,커플,친목",
        "needsConfirmation": false
      },
      {
        "id": "16-모듬-사시미-158",
        "name": "모듬 사시미",
        "allergens": [
          "광어",
          "새우",
          "연어",
          "참치",
          "문어",
          "초밥"
        ],
        "cuisineType": "일식",
        "stapleFood": "기타",
        "temperature": "차가운 음식",
        "spiciness": "안매움",
        "customerType": "혼밥,커플,친목",
        "needsConfirmation": false
      },
      {
        "id": "16-소고기-타다끼-159",
        "name": "소고기 타다끼",
        "allergens": [
          "쇠고기"
        ],
        "cuisineType": "일식",
        "stapleFood": "기타",
        "temperature": "차가운 음식",
        "spiciness": "안매움",
        "customerType": "혼밥,커플,친목",
        "needsConfirmation": false
      },
      {
        "id": "16-나가사키-짬뽕-160",
        "name": "나가사키 짬뽕",
        "allergens": [
          "밀",
          "조개류",
          "새우"
        ],
        "cuisineType": "일식",
        "stapleFood": "면",
        "temperature": "뜨거운 음식",
        "spiciness": "매움",
        "customerType": "혼밥,커플,친목",
        "needsConfirmation": false
      },
      {
        "id": "16-치즈돈까스-161",
        "name": "치즈돈까스",
        "allergens": [
          "돼지고기",
          "밀",
          "우유"
        ],
        "cuisineType": "일식",
        "stapleFood": "기타",
        "temperature": "따뜻한 음식",
        "spiciness": "안매움",
        "customerType": "혼밥,커플,친목",
        "needsConfirmation": false
      },
      {
        "id": "16-김치-우동-162",
        "name": "김치 우동",
        "allergens": [
          "밀"
        ],
        "cuisineType": "일식",
        "stapleFood": "면",
        "temperature": "따뜻한 음식",
        "spiciness": "안매움",
        "customerType": "혼밥,커플,친목",
        "needsConfirmation": false
      },
      {
        "id": "16-냉모밀-163",
        "name": "냉모밀",
        "allergens": [
          "메밀",
          "밀"
        ],
        "cuisineType": "일식",
        "stapleFood": "면",
        "temperature": "차가운 음식",
        "spiciness": "안매움",
        "customerType": "혼밥,커플,친목",
        "needsConfirmation": false
      },
      {
        "id": "16-모듬-튀김-164",
        "name": "모듬 튀김",
        "allergens": [
          "밀",
          "새우"
        ],
        "cuisineType": "일식",
        "stapleFood": "기타",
        "temperature": "따뜻한 음식",
        "spiciness": "안매움",
        "customerType": "혼밥,커플,친목",
        "needsConfirmation": false
      }
    ]
  },
  {
    "id": "17",
    "name": "한우마을",
    "photo": "/restaurants/17.png",
    "latitude": 35.018933,
    "longitude": 126.790123,
    "customerType": "가족,친목",
    "menus": [
      {
        "id": "17-한우-육회-165",
        "name": "한우 육회",
        "allergens": [
          "쇠고기"
        ],
        "cuisineType": "한식",
        "stapleFood": "기타",
        "temperature": "차가운 음식",
        "spiciness": "안매움",
        "customerType": "가족,친목",
        "needsConfirmation": false
      },
      {
        "id": "17-한우-사골곰탕-166",
        "name": "한우 사골곰탕",
        "allergens": [
          "쇠고기"
        ],
        "cuisineType": "한식",
        "stapleFood": "밥",
        "temperature": "뜨거운 음식",
        "spiciness": "안매움",
        "customerType": "가족,친목",
        "needsConfirmation": false
      },
      {
        "id": "17-한우-차돌된장찌개-167",
        "name": "한우 차돌된장찌개",
        "allergens": [
          "대두",
          "쇠고기"
        ],
        "cuisineType": "한식",
        "stapleFood": "밥",
        "temperature": "뜨거운 음식",
        "spiciness": "안매움",
        "customerType": "가족,친목",
        "needsConfirmation": false
      }
    ]
  },
  {
    "id": "18",
    "name": "남도음식전문점",
    "photo": "/restaurants/18.png",
    "latitude": 35.016335,
    "longitude": 126.790518,
    "customerType": "가족,친목",
    "menus": [
      {
        "id": "18-벌교꼬막정식-168",
        "name": "벌교꼬막정식",
        "allergens": [
          "꼬막"
        ],
        "cuisineType": "한식",
        "stapleFood": "밥",
        "temperature": "따뜻한 음식",
        "spiciness": "안매움",
        "customerType": "가족,친목",
        "needsConfirmation": true,
        "confirmationQuestion": "정식 반찬 구성 중 주요 알레르겐(계란/콩/새우 등) 있나요?"
      },
      {
        "id": "18-매생이떡국-169",
        "name": "매생이떡국",
        "allergens": [],
        "cuisineType": "한식",
        "stapleFood": "밥",
        "temperature": "뜨거운 음식",
        "spiciness": "안매움",
        "customerType": "가족,친목",
        "needsConfirmation": false
      },
      {
        "id": "18-굴떡국-170",
        "name": "굴떡국",
        "allergens": [
          "굴"
        ],
        "cuisineType": "한식",
        "stapleFood": "밥",
        "temperature": "뜨거운 음식",
        "spiciness": "안매움",
        "customerType": "가족,친목",
        "needsConfirmation": false
      },
      {
        "id": "18-회정식-171",
        "name": "회정식",
        "allergens": [
          "광어",
          "연어"
        ],
        "cuisineType": "한식",
        "stapleFood": "기타",
        "temperature": "차가운 음식",
        "spiciness": "안매움",
        "customerType": "가족,친목",
        "needsConfirmation": true,
        "confirmationQuestion": "회 구성(참치/도미/광어 등) 알려주세요"
      },
      {
        "id": "18-해물찜-172",
        "name": "해물찜",
        "allergens": [
          "새우",
          "꽃게"
        ],
        "cuisineType": "한식",
        "stapleFood": "기타",
        "temperature": "뜨거운 음식",
        "spiciness": "매움",
        "customerType": "가족,친목",
        "needsConfirmation": false
      },
      {
        "id": "18-갈치조림-173",
        "name": "갈치조림",
        "allergens": [
          "갈치"
        ],
        "cuisineType": "한식",
        "stapleFood": "밥",
        "temperature": "뜨거운 음식",
        "spiciness": "매움",
        "customerType": "가족,친목",
        "needsConfirmation": false
      },
      {
        "id": "18-낙지볶음-174",
        "name": "낙지볶음",
        "allergens": [
          "낙지"
        ],
        "cuisineType": "한식",
        "stapleFood": "기타",
        "temperature": "따뜻한 음식",
        "spiciness": "매움",
        "customerType": "가족,친목",
        "needsConfirmation": false
      },
      {
        "id": "18-코다리찜-175",
        "name": "코다리찜",
        "allergens": [
          "코다리"
        ],
        "cuisineType": "한식",
        "stapleFood": "밥",
        "temperature": "뜨거운 음식",
        "spiciness": "매움",
        "customerType": "가족,친목",
        "needsConfirmation": false
      },
      {
        "id": "18-매생이굴찜-176",
        "name": "매생이굴찜",
        "allergens": [
          "굴"
        ],
        "cuisineType": "한식",
        "stapleFood": "기타",
        "temperature": "뜨거운 음식",
        "spiciness": "안매움",
        "customerType": "가족,친목",
        "needsConfirmation": false
      },
      {
        "id": "18-전복죽-177",
        "name": "전복죽",
        "allergens": [
          "전복"
        ],
        "cuisineType": "한식",
        "stapleFood": "밥",
        "temperature": "뜨거운 음식",
        "spiciness": "안매움",
        "customerType": "가족,친목",
        "needsConfirmation": false
      },
      {
        "id": "18-홍어삼합-178",
        "name": "홍어삼합",
        "allergens": [
          "돼지고기",
          "홍어"
        ],
        "cuisineType": "한식",
        "stapleFood": "기타",
        "temperature": "따뜻한 음식",
        "spiciness": "안매움",
        "customerType": "가족,친목",
        "needsConfirmation": false
      },
      {
        "id": "18-서대회무침-179",
        "name": "서대회무침",
        "allergens": [
          "서대"
        ],
        "cuisineType": "한식",
        "stapleFood": "기타",
        "temperature": "차가운 음식",
        "spiciness": "안매움",
        "customerType": "가족,친목",
        "needsConfirmation": false
      },
      {
        "id": "18-육회-180",
        "name": "육회",
        "allergens": [
          "쇠고기"
        ],
        "cuisineType": "한식",
        "stapleFood": "기타",
        "temperature": "차가운 음식",
        "spiciness": "안매움",
        "customerType": "가족,친목",
        "needsConfirmation": false
      },
      {
        "id": "18-매생이전-181",
        "name": "매생이전",
        "allergens": [
          "밀"
        ],
        "cuisineType": "한식",
        "stapleFood": "기타",
        "temperature": "따뜻한 음식",
        "spiciness": "안매움",
        "customerType": "가족,친목",
        "needsConfirmation": false
      }
    ]
  },
  {
    "id": "19",
    "name": "황우쌈",
    "photo": "/restaurants/19.jpeg",
    "latitude": 35.016335,
    "longitude": 126.790518,
    "customerType": "가족,친목",
    "menus": [
      {
        "id": "19-우렁쌈밥정식-소-182",
        "name": "우렁쌈밥정식 (소)",
        "allergens": [
          "우렁"
        ],
        "cuisineType": "한식",
        "stapleFood": "밥",
        "temperature": "따뜻한 음식",
        "spiciness": "안매움",
        "customerType": "가족,친목",
        "needsConfirmation": false
      },
      {
        "id": "19-제육볶음-183",
        "name": "제육볶음",
        "allergens": [
          "돼지고기"
        ],
        "cuisineType": "한식",
        "stapleFood": "기타",
        "temperature": "따뜻한 음식",
        "spiciness": "매움",
        "customerType": "가족,친목",
        "needsConfirmation": false
      },
      {
        "id": "19-불고기-184",
        "name": "불고기",
        "allergens": [
          "쇠고기"
        ],
        "cuisineType": "한식",
        "stapleFood": "기타",
        "temperature": "따뜻한 음식",
        "spiciness": "안매움",
        "customerType": "가족,친목",
        "needsConfirmation": false
      },
      {
        "id": "19-해물파전-185",
        "name": "해물파전",
        "allergens": [
          "밀",
          "새우",
          "오징어"
        ],
        "cuisineType": "한식",
        "stapleFood": "기타",
        "temperature": "따뜻한 음식",
        "spiciness": "안매움",
        "customerType": "가족,친목",
        "needsConfirmation": false
      },
      {
        "id": "19-닭볶음탕-186",
        "name": "닭볶음탕",
        "allergens": [
          "닭고기"
        ],
        "cuisineType": "한식",
        "stapleFood": "기타",
        "temperature": "뜨거운 음식",
        "spiciness": "매움",
        "customerType": "가족,친목",
        "needsConfirmation": false
      },
      {
        "id": "19-묵은지닭볶음탕-187",
        "name": "묵은지닭볶음탕",
        "allergens": [
          "닭고기"
        ],
        "cuisineType": "한식",
        "stapleFood": "기타",
        "temperature": "뜨거운 음식",
        "spiciness": "매움",
        "customerType": "가족,친목",
        "needsConfirmation": false
      },
      {
        "id": "19-돼지수육-188",
        "name": "돼지수육",
        "allergens": [
          "돼지고기"
        ],
        "cuisineType": "한식",
        "stapleFood": "기타",
        "temperature": "따뜻한 음식",
        "spiciness": "안매움",
        "customerType": "가족,친목",
        "needsConfirmation": false
      },
      {
        "id": "19-전복갈비찜-189",
        "name": "전복갈비찜",
        "allergens": [
          "전복",
          "쇠고기"
        ],
        "cuisineType": "한식",
        "stapleFood": "기타",
        "temperature": "뜨거운 음식",
        "spiciness": "안매움",
        "customerType": "가족,친목",
        "needsConfirmation": false
      },
      {
        "id": "19-공기밥-190",
        "name": "공기밥",
        "allergens": [],
        "cuisineType": "한식",
        "stapleFood": "밥",
        "temperature": "따뜻한 음식",
        "spiciness": "안매움",
        "customerType": "가족,친목",
        "needsConfirmation": false
      },
      {
        "id": "19-누룽지-191",
        "name": "누룽지",
        "allergens": [],
        "cuisineType": "한식",
        "stapleFood": "밥",
        "temperature": "따뜻한 음식",
        "spiciness": "안매움",
        "customerType": "가족,친목",
        "needsConfirmation": false
      }
    ]
  },
  {
    "id": "20",
    "name": "에프터웍스",
    "photo": "/restaurants/20.png",
    "latitude": 35.016335,
    "longitude": 126.790518,
    "customerType": "커플,친목",
    "menus": [
      {
        "id": "20-새우-머쉬룸-수프-487",
        "name": "새우 머쉬룸 수프",
        "allergens": [
          "새우",
          "우유"
        ],
        "cuisineType": "양식",
        "stapleFood": "기타",
        "temperature": "뜨거운 음식",
        "spiciness": "안매움",
        "customerType": "커플,친목",
        "needsConfirmation": false
      },
      {
        "id": "20-부라타치즈-샤워도우-브레드-488",
        "name": "부라타치즈&샤워도우 브레드",
        "allergens": [
          "밀",
          "우유"
        ],
        "cuisineType": "양식",
        "stapleFood": "기타",
        "temperature": "따뜻한 음식",
        "spiciness": "안매움",
        "customerType": "커플,친목",
        "needsConfirmation": false
      },
      {
        "id": "20-한우-육회-타르타르-489",
        "name": "한우 육회 타르타르",
        "allergens": [
          "쇠고기",
          "계란(난류)"
        ],
        "cuisineType": "양식",
        "stapleFood": "기타",
        "temperature": "차가운 음식",
        "spiciness": "안매움",
        "customerType": "커플,친목",
        "needsConfirmation": false
      },
      {
        "id": "20-등심-스테이크-490",
        "name": "등심 스테이크",
        "allergens": [
          "쇠고기"
        ],
        "cuisineType": "양식",
        "stapleFood": "기타",
        "temperature": "따뜻한 음식",
        "spiciness": "안매움",
        "customerType": "커플,친목",
        "needsConfirmation": false
      },
      {
        "id": "20-콰트로-포르마지-491",
        "name": "콰트로 포르마지",
        "allergens": [
          "밀",
          "우유"
        ],
        "cuisineType": "양식",
        "stapleFood": "빵",
        "temperature": "따뜻한 음식",
        "spiciness": "안매움",
        "customerType": "커플,친목",
        "needsConfirmation": false
      },
      {
        "id": "20-오일-파스타-492",
        "name": "오일 파스타",
        "allergens": [
          "밀"
        ],
        "cuisineType": "양식",
        "stapleFood": "면",
        "temperature": "따뜻한 음식",
        "spiciness": "안매움",
        "customerType": "커플,친목",
        "needsConfirmation": false
      },
      {
        "id": "20-안심-크림-리조또-493",
        "name": "안심 크림 리조또",
        "allergens": [
          "쇠고기",
          "우유"
        ],
        "cuisineType": "양식",
        "stapleFood": "밥",
        "temperature": "따뜻한 음식",
        "spiciness": "안매움",
        "customerType": "커플,친목",
        "needsConfirmation": false
      },
      {
        "id": "20-알리오-올리오-파스타-494",
        "name": "알리오 올리오 파스타",
        "allergens": [
          "밀"
        ],
        "cuisineType": "양식",
        "stapleFood": "면",
        "temperature": "따뜻한 음식",
        "spiciness": "안매움",
        "customerType": "커플,친목",
        "needsConfirmation": false
      }
    ]
  },
  {
    "id": "21",
    "name": "청자골",
    "photo": "/restaurants/21.png",
    "latitude": 35.016335,
    "longitude": 126.790518,
    "customerType": "가족,친목",
    "menus": [
      {
        "id": "21-한우육회비빔밥-495",
        "name": "한우육회비빔밥",
        "allergens": [
          "쇠고기"
        ],
        "cuisineType": "한식",
        "stapleFood": "밥",
        "temperature": "차가운 음식",
        "spiciness": "안매움",
        "customerType": "가족,친목",
        "needsConfirmation": false
      },
      {
        "id": "21-애호박찌개-496",
        "name": "애호박찌개",
        "allergens": [
          "돼지고기",
          "새우"
        ],
        "cuisineType": "한식",
        "stapleFood": "밥",
        "temperature": "뜨거운 음식",
        "spiciness": "안매움",
        "customerType": "가족,친목",
        "needsConfirmation": false
      },
      {
        "id": "21-동태찌개-497",
        "name": "동태찌개",
        "allergens": [
          "동태"
        ],
        "cuisineType": "한식",
        "stapleFood": "밥",
        "temperature": "뜨거운 음식",
        "spiciness": "안매움",
        "customerType": "가족,친목",
        "needsConfirmation": false
      },
      {
        "id": "21-김치찌개-498",
        "name": "김치찌개",
        "allergens": [
          "돼지고기"
        ],
        "cuisineType": "한식",
        "stapleFood": "밥",
        "temperature": "뜨거운 음식",
        "spiciness": "안매움",
        "customerType": "가족,친목",
        "needsConfirmation": false
      },
      {
        "id": "21-제육볶음-499",
        "name": "제육볶음",
        "allergens": [
          "돼지고기"
        ],
        "cuisineType": "한식",
        "stapleFood": "기타",
        "temperature": "따뜻한 음식",
        "spiciness": "매움",
        "customerType": "가족,친목",
        "needsConfirmation": false
      },
      {
        "id": "21-고등어구이-500",
        "name": "고등어구이",
        "allergens": [
          "고등어"
        ],
        "cuisineType": "한식",
        "stapleFood": "기타",
        "temperature": "따뜻한 음식",
        "spiciness": "안매움",
        "customerType": "가족,친목",
        "needsConfirmation": false
      }
    ]
  },
  {
    "id": "2",
    "name": "육바연",
    "photo": "/restaurants/2.png",
    "latitude": 35.016629,
    "longitude": 126.786576,
    "customerType": "커플,친목",
    "menus": [
      {
        "id": "2-아롱사태스지전골-501",
        "name": "아롱사태스지전골",
        "allergens": [
          "쇠고기"
        ],
        "cuisineType": "일식",
        "stapleFood": "기타",
        "temperature": "뜨거운 음식",
        "spiciness": "안매움",
        "customerType": "커플,친목",
        "needsConfirmation": false
      },
      {
        "id": "2-육바연-초밥-502",
        "name": "육바연 초밥",
        "allergens": [
          "광어",
          "연어",
          "참치"
        ],
        "cuisineType": "일식",
        "stapleFood": "밥",
        "temperature": "차가운 음식",
        "spiciness": "안매움",
        "customerType": "커플,친목",
        "needsConfirmation": false
      },
      {
        "id": "2-육회-503",
        "name": "육회",
        "allergens": [
          "쇠고기",
          "계란(난류)"
        ],
        "cuisineType": "일식",
        "stapleFood": "기타",
        "temperature": "차가운 음식",
        "spiciness": "안매움",
        "customerType": "커플,친목",
        "needsConfirmation": false
      },
      {
        "id": "2-간장새우-504",
        "name": "간장새우",
        "allergens": [
          "새우"
        ],
        "cuisineType": "일식",
        "stapleFood": "기타",
        "temperature": "차가운 음식",
        "spiciness": "안매움",
        "customerType": "커플,친목",
        "needsConfirmation": false
      },
      {
        "id": "2-모듬튀김-505",
        "name": "모듬튀김",
        "allergens": [
          "새우",
          "밀"
        ],
        "cuisineType": "일식",
        "stapleFood": "기타",
        "temperature": "따뜻한 음식",
        "spiciness": "안매움",
        "customerType": "커플,친목",
        "needsConfirmation": false
      }
    ]
  },
  {
    "id": "22",
    "name": "정동",
    "photo": "/restaurants/22.png",
    "latitude": 35.016335,
    "longitude": 126.790518,
    "customerType": "가족,친목",
    "menus": [
      {
        "id": "22-일식-오마카세-506",
        "name": "일식 오마카세",
        "allergens": [
          "광어",
          "연어",
          "참치"
        ],
        "cuisineType": "일식",
        "stapleFood": "기타",
        "temperature": "따뜻한 음식",
        "spiciness": "안매움",
        "customerType": "가족,친목",
        "needsConfirmation": false
      }
    ]
  },
  {
    "id": "23",
    "name": "대게나라",
    "photo": "/restaurants/23.png",
    "latitude": 35.016335,
    "longitude": 126.790518,
    "customerType": "가족,친목",
    "menus": [
      {
        "id": "23-게살볶음밥-507",
        "name": "게살볶음밥",
        "allergens": [
          "게",
          "계란(난류)"
        ],
        "cuisineType": "한식",
        "stapleFood": "밥",
        "temperature": "따뜻한 음식",
        "spiciness": "안매움",
        "customerType": "가족,친목",
        "needsConfirmation": false
      },
      {
        "id": "23-대게탕-508",
        "name": "대게탕",
        "allergens": [
          "게"
        ],
        "cuisineType": "한식",
        "stapleFood": "밥",
        "temperature": "뜨거운 음식",
        "spiciness": "안매움",
        "customerType": "가족,친목",
        "needsConfirmation": false
      }
    ]
  },
  {
    "id": "24",
    "name": "미소찜닭",
    "photo": "/restaurants/24.png",
    "latitude": 35.016335,
    "longitude": 126.790518,
    "customerType": "가족,친목",
    "menus": [
      {
        "id": "24-찜닭-509",
        "name": "찜닭",
        "allergens": [
          "닭고기"
        ],
        "cuisineType": "한식",
        "stapleFood": "기타",
        "temperature": "뜨거운 음식",
        "spiciness": "안매움",
        "customerType": "가족,친목",
        "needsConfirmation": false
      }
    ]
  },
  {
    "id": "3",
    "name": "산들해",
    "photo": "/restaurants/3.png",
    "latitude": 35.016629,
    "longitude": 126.786576,
    "customerType": "가족,친목",
    "menus": [
      {
        "id": "3-산들해-정식-510",
        "name": "산들해 정식",
        "allergens": [
          "돼지고기",
          "쇠고기"
        ],
        "cuisineType": "한식",
        "stapleFood": "밥",
        "temperature": "따뜻한 음식",
        "spiciness": "안매움",
        "customerType": "가족,친목",
        "needsConfirmation": true,
        "confirmationQuestion": "정식 반찬 구성 중 주요 알레르겐(계란/콩/새우 등) 있나요?"
      }
    ]
  },
  {
    "id": "4",
    "name": "더하이난",
    "photo": "/restaurants/4.png",
    "latitude": 35.016629,
    "longitude": 126.786576,
    "customerType": "커플,친목",
    "menus": [
      {
        "id": "4-해물누룽지탕-511",
        "name": "해물누룽지탕",
        "allergens": [
          "새우",
          "오징어",
          "조개류"
        ],
        "cuisineType": "중식",
        "stapleFood": "기타",
        "temperature": "뜨거운 음식",
        "spiciness": "안매움",
        "customerType": "커플,친목",
        "needsConfirmation": false
      },
      {
        "id": "4-유산슬-512",
        "name": "유산슬",
        "allergens": [
          "새우",
          "돼지고기",
          "해삼"
        ],
        "cuisineType": "중식",
        "stapleFood": "기타",
        "temperature": "따뜻한 음식",
        "spiciness": "안매움",
        "customerType": "커플,친목",
        "needsConfirmation": false
      },
      {
        "id": "4-어향동고-513",
        "name": "어향동고",
        "allergens": [
          "표고버섯",
          "새우"
        ],
        "cuisineType": "중식",
        "stapleFood": "기타",
        "temperature": "따뜻한 음식",
        "spiciness": "안매움",
        "customerType": "커플,친목",
        "needsConfirmation": false
      },
      {
        "id": "4-난자완스-514",
        "name": "난자완스",
        "allergens": [
          "돼지고기",
          "쇠고기"
        ],
        "cuisineType": "중식",
        "stapleFood": "기타",
        "temperature": "따뜻한 음식",
        "spiciness": "안매움",
        "customerType": "커플,친목",
        "needsConfirmation": false
      },
      {
        "id": "4-깐풍기-515",
        "name": "깐풍기",
        "allergens": [
          "닭고기"
        ],
        "cuisineType": "중식",
        "stapleFood": "기타",
        "temperature": "따뜻한 음식",
        "spiciness": "안매움",
        "customerType": "커플,친목",
        "needsConfirmation": false
      },
      {
        "id": "4-라조기-516",
        "name": "라조기",
        "allergens": [
          "닭고기"
        ],
        "cuisineType": "중식",
        "stapleFood": "기타",
        "temperature": "따뜻한 음식",
        "spiciness": "매움",
        "customerType": "커플,친목",
        "needsConfirmation": false
      },
      {
        "id": "4-탕수육-517",
        "name": "탕수육",
        "allergens": [
          "돼지고기"
        ],
        "cuisineType": "중식",
        "stapleFood": "기타",
        "temperature": "따뜻한 음식",
        "spiciness": "안매움",
        "customerType": "커플,친목",
        "needsConfirmation": false
      },
      {
        "id": "4-사천탕수육-518",
        "name": "사천탕수육",
        "allergens": [
          "돼지고기"
        ],
        "cuisineType": "중식",
        "stapleFood": "기타",
        "temperature": "따뜻한 음식",
        "spiciness": "매움",
        "customerType": "커플,친목",
        "needsConfirmation": false
      },
      {
        "id": "4-크림새우-519",
        "name": "크림새우",
        "allergens": [
          "새우"
        ],
        "cuisineType": "중식",
        "stapleFood": "기타",
        "temperature": "따뜻한 음식",
        "spiciness": "안매움",
        "customerType": "커플,친목",
        "needsConfirmation": false
      },
      {
        "id": "4-깐쇼새우-520",
        "name": "깐쇼새우",
        "allergens": [
          "새우"
        ],
        "cuisineType": "중식",
        "stapleFood": "기타",
        "temperature": "따뜻한 음식",
        "spiciness": "매움",
        "customerType": "커플,친목",
        "needsConfirmation": false
      },
      {
        "id": "4-고추잡채-521",
        "name": "고추잡채",
        "allergens": [
          "돼지고기"
        ],
        "cuisineType": "중식",
        "stapleFood": "기타",
        "temperature": "따뜻한 음식",
        "spiciness": "매움",
        "customerType": "커플,친목",
        "needsConfirmation": false
      },
      {
        "id": "4-짜장면-522",
        "name": "짜장면",
        "allergens": [
          "밀"
        ],
        "cuisineType": "중식",
        "stapleFood": "면",
        "temperature": "따뜻한 음식",
        "spiciness": "안매움",
        "customerType": "커플,친목",
        "needsConfirmation": false
      },
      {
        "id": "4-간짜장-523",
        "name": "간짜장",
        "allergens": [
          "밀"
        ],
        "cuisineType": "중식",
        "stapleFood": "면",
        "temperature": "따뜻한 음식",
        "spiciness": "안매움",
        "customerType": "커플,친목",
        "needsConfirmation": false
      },
      {
        "id": "4-삼선-짜장-524",
        "name": "삼선 짜장",
        "allergens": [
          "밀",
          "새우",
          "오징어",
          "조개류"
        ],
        "cuisineType": "중식",
        "stapleFood": "면",
        "temperature": "따뜻한 음식",
        "spiciness": "안매움",
        "customerType": "커플,친목",
        "needsConfirmation": false
      },
      {
        "id": "4-짬뽕-525",
        "name": "짬뽕",
        "allergens": [
          "밀",
          "새우",
          "오징어",
          "조개류"
        ],
        "cuisineType": "중식",
        "stapleFood": "면",
        "temperature": "뜨거운 음식",
        "spiciness": "매움",
        "customerType": "커플,친목",
        "needsConfirmation": false
      },
      {
        "id": "4-삼선-짬뽕-526",
        "name": "삼선 짬뽕",
        "allergens": [
          "밀",
          "새우",
          "오징어",
          "조개류"
        ],
        "cuisineType": "중식",
        "stapleFood": "면",
        "temperature": "뜨거운 음식",
        "spiciness": "매움",
        "customerType": "커플,친목",
        "needsConfirmation": false
      },
      {
        "id": "4-볶음밥-527",
        "name": "볶음밥",
        "allergens": [
          "계란(난류)"
        ],
        "cuisineType": "중식",
        "stapleFood": "밥",
        "temperature": "따뜻한 음식",
        "spiciness": "안매움",
        "customerType": "커플,친목",
        "needsConfirmation": false
      },
      {
        "id": "4-잡채밥-528",
        "name": "잡채밥",
        "allergens": [
          "돼지고기",
          "새우"
        ],
        "cuisineType": "중식",
        "stapleFood": "밥",
        "temperature": "따뜻한 음식",
        "spiciness": "안매움",
        "customerType": "커플,친목",
        "needsConfirmation": false
      },
      {
        "id": "4-새우볶음밥-529",
        "name": "새우볶음밥",
        "allergens": [
          "새우",
          "계란(난류)"
        ],
        "cuisineType": "중식",
        "stapleFood": "밥",
        "temperature": "따뜻한 음식",
        "spiciness": "안매움",
        "customerType": "커플,친목",
        "needsConfirmation": false
      },
      {
        "id": "4-쟁반짜장-530",
        "name": "쟁반짜장",
        "allergens": [
          "밀",
          "새우",
          "오징어",
          "돼지고기"
        ],
        "cuisineType": "중식",
        "stapleFood": "면",
        "temperature": "따뜻한 음식",
        "spiciness": "안매움",
        "customerType": "커플,친목",
        "needsConfirmation": false
      },
      {
        "id": "4-삼선국밥-531",
        "name": "삼선국밥",
        "allergens": [
          "새우",
          "오징어",
          "조개류"
        ],
        "cuisineType": "중식",
        "stapleFood": "밥",
        "temperature": "뜨거운 음식",
        "spiciness": "매움",
        "customerType": "커플,친목",
        "needsConfirmation": false
      },
      {
        "id": "4-차돌국밥-532",
        "name": "차돌국밥",
        "allergens": [
          "쇠고기"
        ],
        "cuisineType": "중식",
        "stapleFood": "밥",
        "temperature": "뜨거운 음식",
        "spiciness": "매움",
        "customerType": "커플,친목",
        "needsConfirmation": false
      },
      {
        "id": "4-육개장-533",
        "name": "육개장",
        "allergens": [
          "쇠고기"
        ],
        "cuisineType": "중식",
        "stapleFood": "밥",
        "temperature": "뜨거운 음식",
        "spiciness": "매움",
        "customerType": "커플,친목",
        "needsConfirmation": false
      },
      {
        "id": "4-게살볶음밥-534",
        "name": "게살볶음밥",
        "allergens": [
          "게",
          "계란(난류)"
        ],
        "cuisineType": "중식",
        "stapleFood": "밥",
        "temperature": "따뜻한 음식",
        "spiciness": "안매움",
        "customerType": "커플,친목",
        "needsConfirmation": false
      }
    ]
  },
  {
    "id": "5",
    "name": "청년피자",
    "photo": "/restaurants/5.png",
    "latitude": 35.016629,
    "longitude": 126.786576,
    "customerType": "혼밥,커플,친목,가족",
    "menus": [
      {
        "id": "5-에그콘피자-535",
        "name": "에그콘피자",
        "allergens": [
          "밀",
          "우유",
          "계란(난류)"
        ],
        "cuisineType": "양식",
        "stapleFood": "빵",
        "temperature": "따뜻한 음식",
        "spiciness": "안매움",
        "customerType": "혼밥,커플,친목,가족",
        "needsConfirmation": false
      },
      {
        "id": "5-매드쉬림프피자-536",
        "name": "매드쉬림프피자",
        "allergens": [
          "밀",
          "우유",
          "새우"
        ],
        "cuisineType": "양식",
        "stapleFood": "빵",
        "temperature": "따뜻한 음식",
        "spiciness": "매움",
        "customerType": "혼밥,커플,친목,가족",
        "needsConfirmation": false
      },
      {
        "id": "5-치즈히어로피자-537",
        "name": "치즈히어로피자",
        "allergens": [
          "밀",
          "우유"
        ],
        "cuisineType": "양식",
        "stapleFood": "빵",
        "temperature": "따뜻한 음식",
        "spiciness": "안매움",
        "customerType": "혼밥,커플,친목,가족",
        "needsConfirmation": false
      },
      {
        "id": "5-뉴-베이컨포테이토피자-538",
        "name": "뉴 베이컨포테이토피자",
        "allergens": [
          "밀",
          "우유",
          "돼지고기"
        ],
        "cuisineType": "양식",
        "stapleFood": "빵",
        "temperature": "따뜻한 음식",
        "spiciness": "안매움",
        "customerType": "혼밥,커플,친목,가족",
        "needsConfirmation": false
      },
      {
        "id": "5-달콤한-고구마피자-539",
        "name": "달콤한 고구마피자",
        "allergens": [
          "밀",
          "우유"
        ],
        "cuisineType": "양식",
        "stapleFood": "빵",
        "temperature": "따뜻한 음식",
        "spiciness": "안매움",
        "customerType": "혼밥,커플,친목,가족",
        "needsConfirmation": false
      },
      {
        "id": "5-바싹불고기피자-540",
        "name": "바싹불고기피자",
        "allergens": [
          "밀",
          "우유",
          "쇠고기"
        ],
        "cuisineType": "양식",
        "stapleFood": "빵",
        "temperature": "따뜻한 음식",
        "spiciness": "안매움",
        "customerType": "혼밥,커플,친목,가족",
        "needsConfirmation": false
      },
      {
        "id": "5-쉬림프베이컨-541",
        "name": "쉬림프베이컨",
        "allergens": [
          "밀",
          "우유",
          "새우",
          "돼지고기"
        ],
        "cuisineType": "양식",
        "stapleFood": "빵",
        "temperature": "따뜻한 음식",
        "spiciness": "안매움",
        "customerType": "혼밥,커플,친목,가족",
        "needsConfirmation": false
      },
      {
        "id": "5-페퍼로니피자-542",
        "name": "페퍼로니피자",
        "allergens": [
          "밀",
          "우유",
          "돼지고기"
        ],
        "cuisineType": "양식",
        "stapleFood": "빵",
        "temperature": "따뜻한 음식",
        "spiciness": "안매움",
        "customerType": "혼밥,커플,친목,가족",
        "needsConfirmation": false
      },
      {
        "id": "5-콤비네이션피자-543",
        "name": "콤비네이션피자",
        "allergens": [
          "밀",
          "우유",
          "돼지고기",
          "새우"
        ],
        "cuisineType": "양식",
        "stapleFood": "빵",
        "temperature": "따뜻한 음식",
        "spiciness": "안매움",
        "customerType": "혼밥,커플,친목,가족",
        "needsConfirmation": false
      },
      {
        "id": "5-고기밭피자-544",
        "name": "고기밭피자",
        "allergens": [
          "밀",
          "우유",
          "돼지고기",
          "쇠고기"
        ],
        "cuisineType": "양식",
        "stapleFood": "빵",
        "temperature": "따뜻한 음식",
        "spiciness": "안매움",
        "customerType": "혼밥,커플,친목,가족",
        "needsConfirmation": false
      },
      {
        "id": "5-슈퍼슈프림피자-545",
        "name": "슈퍼슈프림피자",
        "allergens": [
          "밀",
          "우유",
          "돼지고기",
          "쇠고기",
          "새우"
        ],
        "cuisineType": "양식",
        "stapleFood": "빵",
        "temperature": "따뜻한 음식",
        "spiciness": "안매움",
        "customerType": "혼밥,커플,친목,가족",
        "needsConfirmation": false
      },
      {
        "id": "5-핫치킨-앤-쉬림프-피자-546",
        "name": "핫치킨&쉬림프 피자",
        "allergens": [
          "밀",
          "우유",
          "닭고기",
          "새우"
        ],
        "cuisineType": "양식",
        "stapleFood": "빵",
        "temperature": "따뜻한 음식",
        "spiciness": "매움",
        "customerType": "혼밥,커플,친목,가족",
        "needsConfirmation": false
      },
      {
        "id": "5-반반피자-547",
        "name": "반반피자",
        "allergens": [],
        "cuisineType": "양식",
        "stapleFood": "빵",
        "temperature": "따뜻한 음식",
        "spiciness": "안매움",
        "customerType": "혼밥,커플,친목,가족",
        "needsConfirmation": true,
        "confirmationQuestion": "선택한 두가지 피자 토핑 구성(고기/새우/야채 등) 알려주세요"
      },
      {
        "id": "5-사이드-메뉴-548",
        "name": "사이드 메뉴",
        "allergens": [],
        "cuisineType": "양식",
        "stapleFood": "기타",
        "temperature": "따뜻한 음식",
        "spiciness": "안매움",
        "customerType": "혼밥,커플,친목,가족",
        "needsConfirmation": true,
        "confirmationQuestion": "어떤 사이드 메뉴(감튀/파스타/샐러드 등)인가요?"
      }
    ]
  },
  {
    "id": "6",
    "name": "국수나무",
    "photo": "/restaurants/6.png",
    "latitude": 35.016629,
    "longitude": 126.786576,
    "customerType": "혼밥,가족",
    "menus": [
      {
        "id": "6-베이컨-크림-돈까스-549",
        "name": "베이컨 크림 돈까스",
        "allergens": [
          "돼지고기",
          "밀",
          "우유"
        ],
        "cuisineType": "일식",
        "stapleFood": "기타",
        "temperature": "따뜻한 음식",
        "spiciness": "안매움",
        "customerType": "혼밥,가족",
        "needsConfirmation": false
      },
      {
        "id": "6-생면-국수-550",
        "name": "생면 국수",
        "allergens": [
          "밀"
        ],
        "cuisineType": "한식",
        "stapleFood": "면",
        "temperature": "따뜻한 음식",
        "spiciness": "안매움",
        "customerType": "혼밥,가족",
        "needsConfirmation": false
      },
      {
        "id": "6-잔치국수-551",
        "name": "잔치국수",
        "allergens": [
          "밀"
        ],
        "cuisineType": "한식",
        "stapleFood": "면",
        "temperature": "따뜻한 음식",
        "spiciness": "안매움",
        "customerType": "혼밥,가족",
        "needsConfirmation": false
      },
      {
        "id": "6-비빔국수-552",
        "name": "비빔국수",
        "allergens": [
          "밀"
        ],
        "cuisineType": "한식",
        "stapleFood": "면",
        "temperature": "차가운 음식",
        "spiciness": "매움",
        "customerType": "혼밥,가족",
        "needsConfirmation": false
      },
      {
        "id": "6-어묵탕-면-553",
        "name": "어묵탕 면",
        "allergens": [
          "어묵",
          "밀"
        ],
        "cuisineType": "한식",
        "stapleFood": "면",
        "temperature": "뜨거운 음식",
        "spiciness": "안매움",
        "customerType": "혼밥,가족",
        "needsConfirmation": false
      },
      {
        "id": "6-우동-554",
        "name": "우동",
        "allergens": [
          "밀"
        ],
        "cuisineType": "일식",
        "stapleFood": "면",
        "temperature": "뜨거운 음식",
        "spiciness": "안매움",
        "customerType": "혼밥,가족",
        "needsConfirmation": false
      },
      {
        "id": "6-규동-555",
        "name": "규동",
        "allergens": [
          "쇠고기"
        ],
        "cuisineType": "일식",
        "stapleFood": "밥",
        "temperature": "따뜻한 음식",
        "spiciness": "안매움",
        "customerType": "혼밥,가족",
        "needsConfirmation": false
      },
      {
        "id": "6-카레라이스-556",
        "name": "카레라이스",
        "allergens": [],
        "cuisineType": "일식",
        "stapleFood": "밥",
        "temperature": "따뜻한 음식",
        "spiciness": "안매움",
        "customerType": "혼밥,가족",
        "needsConfirmation": false
      },
      {
        "id": "6-소고기-낙지-덮밥-557",
        "name": "소고기 낙지 덮밥",
        "allergens": [
          "쇠고기",
          "낙지"
        ],
        "cuisineType": "한식",
        "stapleFood": "밥",
        "temperature": "따뜻한 음식",
        "spiciness": "안매움",
        "customerType": "혼밥,가족",
        "needsConfirmation": false
      },
      {
        "id": "6-김치볶음밥-558",
        "name": "김치볶음밥",
        "allergens": [
          "돼지고기",
          "계란(난류)"
        ],
        "cuisineType": "한식",
        "stapleFood": "밥",
        "temperature": "따뜻한 음식",
        "spiciness": "매움",
        "customerType": "혼밥,가족",
        "needsConfirmation": false
      },
      {
        "id": "6-오므라이스-559",
        "name": "오므라이스",
        "allergens": [
          "계란(난류)"
        ],
        "cuisineType": "양식",
        "stapleFood": "밥",
        "temperature": "따뜻한 음식",
        "spiciness": "안매움",
        "customerType": "혼밥,가족",
        "needsConfirmation": false
      },
      {
        "id": "6-새우튀김-알밥-560",
        "name": "새우튀김 알밥",
        "allergens": [
          "새우",
          "계란(난류)"
        ],
        "cuisineType": "한식",
        "stapleFood": "밥",
        "temperature": "따뜻한 음식",
        "spiciness": "안매움",
        "customerType": "혼밥,가족",
        "needsConfirmation": false
      },
      {
        "id": "6-돈까스-561",
        "name": "돈까스",
        "allergens": [
          "돼지고기",
          "밀"
        ],
        "cuisineType": "일식",
        "stapleFood": "기타",
        "temperature": "따뜻한 음식",
        "spiciness": "안매움",
        "customerType": "혼밥,가족",
        "needsConfirmation": false
      },
      {
        "id": "6-치즈돈까스-562",
        "name": "치즈돈까스",
        "allergens": [
          "돼지고기",
          "밀",
          "우유"
        ],
        "cuisineType": "일식",
        "stapleFood": "기타",
        "temperature": "따뜻한 음식",
        "spiciness": "안매움",
        "customerType": "혼밥,가족",
        "needsConfirmation": false
      },
      {
        "id": "6-왕돈까스-563",
        "name": "왕돈까스",
        "allergens": [
          "돼지고기",
          "밀"
        ],
        "cuisineType": "일식",
        "stapleFood": "기타",
        "temperature": "따뜻한 음식",
        "spiciness": "안매움",
        "customerType": "혼밥,가족",
        "needsConfirmation": false
      },
      {
        "id": "6-새우튀김-564",
        "name": "새우튀김",
        "allergens": [
          "새우",
          "밀"
        ],
        "cuisineType": "일식",
        "stapleFood": "기타",
        "temperature": "따뜻한 음식",
        "spiciness": "안매움",
        "customerType": "혼밥,가족",
        "needsConfirmation": false
      },
      {
        "id": "6-만두-565",
        "name": "만두",
        "allergens": [
          "밀",
          "돼지고기"
        ],
        "cuisineType": "한식",
        "stapleFood": "기타",
        "temperature": "따뜻한 음식",
        "spiciness": "안매움",
        "customerType": "혼밥,가족",
        "needsConfirmation": false
      }
    ]
  },
  {
    "id": "7",
    "name": "버거킹",
    "photo": "/restaurants/7.png",
    "latitude": 35.016629,
    "longitude": 126.786576,
    "customerType": "혼밥,커플,친목,가족",
    "menus": [
      {
        "id": "7-와퍼-566",
        "name": "와퍼",
        "allergens": [
          "밀",
          "쇠고기",
          "우유",
          "계란(난류)",
          "대두"
        ],
        "cuisineType": "양식",
        "stapleFood": "빵",
        "temperature": "따뜻한 음식",
        "spiciness": "안매움",
        "customerType": "혼밥,커플,친목,가족",
        "needsConfirmation": false
      },
      {
        "id": "7-몬스터-와퍼-567",
        "name": "몬스터 와퍼",
        "allergens": [
          "밀",
          "쇠고기",
          "우유",
          "계란(난류)",
          "대두"
        ],
        "cuisineType": "양식",
        "stapleFood": "빵",
        "temperature": "따뜻한 음식",
        "spiciness": "안매움",
        "customerType": "혼밥,커플,친목,가족",
        "needsConfirmation": false
      },
      {
        "id": "7-트러플-머쉬룸-와퍼-568",
        "name": "트러플 머쉬룸 와퍼",
        "allergens": [
          "밀",
          "쇠고기",
          "우유",
          "계란(난류)",
          "대두"
        ],
        "cuisineType": "양식",
        "stapleFood": "빵",
        "temperature": "따뜻한 음식",
        "spiciness": "안매움",
        "customerType": "혼밥,커플,친목,가족",
        "needsConfirmation": false
      },
      {
        "id": "7-갈릭불고기와퍼-569",
        "name": "갈릭불고기와퍼",
        "allergens": [
          "밀",
          "쇠고기",
          "우유",
          "계란(난류)",
          "대두"
        ],
        "cuisineType": "양식",
        "stapleFood": "빵",
        "temperature": "따뜻한 음식",
        "spiciness": "안매움",
        "customerType": "혼밥,커플,친목,가족",
        "needsConfirmation": false
      },
      {
        "id": "7-치즈-와퍼-570",
        "name": "치즈 와퍼",
        "allergens": [
          "밀",
          "쇠고기",
          "우유",
          "계란(난류)",
          "대두"
        ],
        "cuisineType": "양식",
        "stapleFood": "빵",
        "temperature": "따뜻한 음식",
        "spiciness": "안매움",
        "customerType": "혼밥,커플,친목,가족",
        "needsConfirmation": false
      },
      {
        "id": "7-불고기-와퍼-571",
        "name": "불고기 와퍼",
        "allergens": [
          "밀",
          "쇠고기",
          "우유",
          "계란(난류)",
          "대두"
        ],
        "cuisineType": "양식",
        "stapleFood": "빵",
        "temperature": "따뜻한 음식",
        "spiciness": "안매움",
        "customerType": "혼밥,커플,친목,가족",
        "needsConfirmation": false
      },
      {
        "id": "7-통새우-와퍼-572",
        "name": "통새우 와퍼",
        "allergens": [
          "밀",
          "새우",
          "우유",
          "계란(난류)",
          "대두"
        ],
        "cuisineType": "양식",
        "stapleFood": "빵",
        "temperature": "따뜻한 음식",
        "spiciness": "안매움",
        "customerType": "혼밥,커플,친목,가족",
        "needsConfirmation": false
      },
      {
        "id": "7-트러플-통모짜-와퍼-573",
        "name": "트러플 통모짜 와퍼",
        "allergens": [
          "밀",
          "쇠고기",
          "우유",
          "계란(난류)",
          "대두"
        ],
        "cuisineType": "양식",
        "stapleFood": "빵",
        "temperature": "따뜻한 음식",
        "spiciness": "안매움",
        "customerType": "혼밥,커플,친목,가족",
        "needsConfirmation": false
      },
      {
        "id": "7-블랙어니언-와퍼-574",
        "name": "블랙어니언 와퍼",
        "allergens": [
          "밀",
          "쇠고기",
          "우유",
          "계란(난류)",
          "대두"
        ],
        "cuisineType": "양식",
        "stapleFood": "빵",
        "temperature": "따뜻한 음식",
        "spiciness": "안매움",
        "customerType": "혼밥,커플,친목,가족",
        "needsConfirmation": false
      },
      {
        "id": "7-롱치킨버거-575",
        "name": "롱치킨버거",
        "allergens": [
          "밀",
          "닭고기",
          "계란(난류)",
          "대두"
        ],
        "cuisineType": "양식",
        "stapleFood": "빵",
        "temperature": "따뜻한 음식",
        "spiciness": "안매움",
        "customerType": "혼밥,커플,친목,가족",
        "needsConfirmation": false
      },
      {
        "id": "7-킹치킨버거-576",
        "name": "킹치킨버거",
        "allergens": [
          "밀",
          "닭고기",
          "계란(난류)",
          "대두"
        ],
        "cuisineType": "양식",
        "stapleFood": "빵",
        "temperature": "따뜻한 음식",
        "spiciness": "안매움",
        "customerType": "혼밥,커플,친목,가족",
        "needsConfirmation": false
      },
      {
        "id": "7-사이드-메뉴-577",
        "name": "사이드 메뉴",
        "allergens": [],
        "cuisineType": "양식",
        "stapleFood": "기타",
        "temperature": "따뜻한 음식",
        "spiciness": "안매움",
        "customerType": "혼밥,커플,친목,가족",
        "needsConfirmation": true,
        "confirmationQuestion": "어떤 사이드 메뉴(감튀/너겟/치즈스틱 등)인가요?"
      }
    ]
  },
  {
    "id": "8",
    "name": "맥도날드",
    "photo": "/restaurants/8.png",
    "latitude": 35.016629,
    "longitude": 126.786576,
    "customerType": "혼밥,커플,친목,가족",
    "menus": [
      {
        "id": "8-빅맥-578",
        "name": "빅맥",
        "allergens": [
          "밀",
          "쇠고기",
          "우유",
          "계란(난류)",
          "대두"
        ],
        "cuisineType": "양식",
        "stapleFood": "빵",
        "temperature": "따뜻한 음식",
        "spiciness": "안매움",
        "customerType": "혼밥,커플,친목,가족",
        "needsConfirmation": false
      },
      {
        "id": "8-맥스파이시-상하이-버거-579",
        "name": "맥스파이시 상하이 버거",
        "allergens": [
          "밀",
          "닭고기",
          "계란(난류)",
          "대두"
        ],
        "cuisineType": "양식",
        "stapleFood": "빵",
        "temperature": "따뜻한 음식",
        "spiciness": "매움",
        "customerType": "혼밥,커플,친목,가족",
        "needsConfirmation": false
      },
      {
        "id": "8-불고기-버거-580",
        "name": "불고기 버거",
        "allergens": [
          "밀",
          "돼지고기",
          "쇠고기",
          "계란(난류)",
          "대두"
        ],
        "cuisineType": "양식",
        "stapleFood": "빵",
        "temperature": "따뜻한 음식",
        "spiciness": "안매움",
        "customerType": "혼밥,커플,친목,가족",
        "needsConfirmation": false
      },
      {
        "id": "8-슈슈버거-581",
        "name": "슈슈버거",
        "allergens": [
          "밀",
          "새우",
          "계란(난류)",
          "대두"
        ],
        "cuisineType": "양식",
        "stapleFood": "빵",
        "temperature": "따뜻한 음식",
        "spiciness": "안매움",
        "customerType": "혼밥,커플,친목,가족",
        "needsConfirmation": false
      },
      {
        "id": "8-더블-불고기-버거-582",
        "name": "더블 불고기 버거",
        "allergens": [
          "밀",
          "돼지고기",
          "쇠고기",
          "계란(난류)",
          "대두"
        ],
        "cuisineType": "양식",
        "stapleFood": "빵",
        "temperature": "따뜻한 음식",
        "spiciness": "안매움",
        "customerType": "혼밥,커플,친목,가족",
        "needsConfirmation": false
      },
      {
        "id": "8-빅맥-BLT-583",
        "name": "빅맥 BLT",
        "allergens": [
          "밀",
          "쇠고기",
          "우유",
          "계란(난류)",
          "대두",
          "돼지고기"
        ],
        "cuisineType": "양식",
        "stapleFood": "빵",
        "temperature": "따뜻한 음식",
        "spiciness": "안매움",
        "customerType": "혼밥,커플,친목,가족",
        "needsConfirmation": false
      },
      {
        "id": "8-슈비버거-584",
        "name": "슈비버거",
        "allergens": [
          "밀",
          "쇠고기",
          "새우",
          "우유",
          "계란(난류)",
          "대두"
        ],
        "cuisineType": "양식",
        "stapleFood": "빵",
        "temperature": "따뜻한 음식",
        "spiciness": "안매움",
        "customerType": "혼밥,커플,친목,가족",
        "needsConfirmation": false
      },
      {
        "id": "8-맥치킨-모짜렐라-585",
        "name": "맥치킨 모짜렐라",
        "allergens": [
          "밀",
          "닭고기",
          "우유",
          "계란(난류)",
          "대두"
        ],
        "cuisineType": "양식",
        "stapleFood": "빵",
        "temperature": "따뜻한 음식",
        "spiciness": "안매움",
        "customerType": "혼밥,커플,친목,가족",
        "needsConfirmation": false
      },
      {
        "id": "8-에그-불고기-버거-586",
        "name": "에그 불고기 버거",
        "allergens": [
          "밀",
          "돼지고기",
          "쇠고기",
          "계란(난류)",
          "대두"
        ],
        "cuisineType": "양식",
        "stapleFood": "빵",
        "temperature": "따뜻한 음식",
        "spiciness": "안매움",
        "customerType": "혼밥,커플,친목,가족",
        "needsConfirmation": false
      },
      {
        "id": "8-쿼터-파운더-치즈-587",
        "name": "쿼터 파운더 치즈",
        "allergens": [
          "밀",
          "쇠고기",
          "우유",
          "계란(난류)",
          "대두"
        ],
        "cuisineType": "양식",
        "stapleFood": "빵",
        "temperature": "따뜻한 음식",
        "spiciness": "안매움",
        "customerType": "혼밥,커플,친목,가족",
        "needsConfirmation": false
      },
      {
        "id": "8-베이컨-토마토-디럭스-588",
        "name": "베이컨 토마토 디럭스",
        "allergens": [
          "밀",
          "돼지고기",
          "쇠고기",
          "우유",
          "계란(난류)",
          "대두"
        ],
        "cuisineType": "양식",
        "stapleFood": "빵",
        "temperature": "따뜻한 음식",
        "spiciness": "안매움",
        "customerType": "혼밥,커플,친목,가족",
        "needsConfirmation": false
      },
      {
        "id": "8-사이드-메뉴-589",
        "name": "사이드 메뉴",
        "allergens": [],
        "cuisineType": "양식",
        "stapleFood": "기타",
        "temperature": "따뜻한 음식",
        "spiciness": "안매움",
        "customerType": "혼밥,커플,친목,가족",
        "needsConfirmation": true,
        "confirmationQuestion": "어떤 사이드 메뉴(감튀/너겟/치즈스틱 등)인가요?"
      }
    ]
  },
  {
    "id": "9",
    "name": "백년회관",
    "photo": "/restaurants/9.png",
    "latitude": 35.016629,
    "longitude": 126.786576,
    "customerType": "가족,친목",
    "menus": [
      {
        "id": "9-해물탕-590",
        "name": "해물탕",
        "allergens": [
          "새우",
          "게",
          "조개류"
        ],
        "cuisineType": "한식",
        "stapleFood": "기타",
        "temperature": "뜨거운 음식",
        "spiciness": "매움",
        "customerType": "가족,친목",
        "needsConfirmation": false
      },
      {
        "id": "9-아구찜-591",
        "name": "아구찜",
        "allergens": [
          "아구"
        ],
        "cuisineType": "한식",
        "stapleFood": "기타",
        "temperature": "뜨거운 음식",
        "spiciness": "매움",
        "customerType": "가족,친목",
        "needsConfirmation": false
      },
      {
        "id": "9-아구탕-592",
        "name": "아구탕",
        "allergens": [
          "아구"
        ],
        "cuisineType": "한식",
        "stapleFood": "기타",
        "temperature": "뜨거운 음식",
        "spiciness": "매움",
        "customerType": "가족,친목",
        "needsConfirmation": false
      },
      {
        "id": "9-낙지찜-593",
        "name": "낙지찜",
        "allergens": [
          "낙지"
        ],
        "cuisineType": "한식",
        "stapleFood": "기타",
        "temperature": "뜨거운 음식",
        "spiciness": "매움",
        "customerType": "가족,친목",
        "needsConfirmation": false
      },
      {
        "id": "9-해물찜-594",
        "name": "해물찜",
        "allergens": [
          "새우",
          "게",
          "조개류"
        ],
        "cuisineType": "한식",
        "stapleFood": "기타",
        "temperature": "뜨거운 음식",
        "spiciness": "매움",
        "customerType": "가족,친목",
        "needsConfirmation": false
      },
      {
        "id": "9-꽃게탕-595",
        "name": "꽃게탕",
        "allergens": [
          "꽃게"
        ],
        "cuisineType": "한식",
        "stapleFood": "기타",
        "temperature": "뜨거운 음식",
        "spiciness": "매움",
        "customerType": "가족,친목",
        "needsConfirmation": false
      }
    ]
  }
];