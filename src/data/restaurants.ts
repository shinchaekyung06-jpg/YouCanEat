export type MenuItem = {
  id: string;
  name: string;
  description?: string;
  allergens: string[];
  note?: string;
  needsConfirmation: boolean;
  confirmationQuestion?: string;
};

export type Restaurant = {
  id: string;
  name: string;
  photo: string;
  menus: MenuItem[];
};

export const restaurants: Restaurant[] = [
  {
    "id": "10",
    "name": "배멧보쌈",
    "photo": "/restaurants/placeholder.jpg",
    "menus": [
      {
        "id": "10-영포-홍어삼합보쌈-1",
        "name": "영포 홍어삼합보쌈",
        "description": "홍어 삼합",
        "allergens": [
          "돼지고기",
          "홍어"
        ],
        "needsConfirmation": false
      },
      {
        "id": "10-배연저육보쌈-2",
        "name": "배연저육보쌈",
        "allergens": [
          "돼지고기"
        ],
        "needsConfirmation": false
      },
      {
        "id": "10-서대회무침보쌈-3",
        "name": "서대회무침보쌈",
        "allergens": [
          "돼지고기",
          "서대"
        ],
        "needsConfirmation": false
      },
      {
        "id": "10-매콤-해물갈비찜-4",
        "name": "매콤 해물갈비찜",
        "allergens": [
          "새우",
          "쇠고기"
        ],
        "needsConfirmation": false
      },
      {
        "id": "10-서대회-비빔밥-5",
        "name": "서대회 비빔밥",
        "allergens": [
          "서대"
        ],
        "needsConfirmation": false
      },
      {
        "id": "10-떡갈비-정식-6",
        "name": "떡갈비 정식",
        "allergens": [
          "돼지고기",
          "쇠고기"
        ],
        "needsConfirmation": false
      },
      {
        "id": "10-수육추가-7",
        "name": "수육추가",
        "allergens": [
          "돼지고기"
        ],
        "needsConfirmation": false
      },
      {
        "id": "10-서대회무침-8",
        "name": "서대회무침",
        "allergens": [
          "서대"
        ],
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
        "needsConfirmation": false
      }
    ]
  },
  {
    "id": "11",
    "name": "친츠",
    "photo": "/restaurants/placeholder.jpg",
    "menus": [
      {
        "id": "11-친츠-모듬플레터-10",
        "name": "친츠 모듬플레터",
        "allergens": [],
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
        "needsConfirmation": false
      },
      {
        "id": "11-모닝글로리-포크-12",
        "name": "모닝글로리 포크",
        "allergens": [
          "돼지고기"
        ],
        "needsConfirmation": false
      },
      {
        "id": "11-치킨-레터스-랩-13",
        "name": "치킨 레터스 랩",
        "allergens": [
          "닭고기",
          "밀"
        ],
        "needsConfirmation": false
      },
      {
        "id": "11-민트라임-쉬림프-14",
        "name": "민트라임 쉬림프",
        "allergens": [
          "새우"
        ],
        "needsConfirmation": false
      },
      {
        "id": "11-유린기-15",
        "name": "유린기",
        "allergens": [
          "닭고기",
          "밀"
        ],
        "needsConfirmation": false
      },
      {
        "id": "11-버섯샐러드-16",
        "name": "버섯샐러드",
        "allergens": [],
        "needsConfirmation": false
      },
      {
        "id": "11-게살볶음밥-17",
        "name": "게살볶음밥",
        "allergens": [
          "게"
        ],
        "needsConfirmation": false
      },
      {
        "id": "11-나시고랭-18",
        "name": "나시고랭",
        "allergens": [
          "계란(난류)"
        ],
        "needsConfirmation": false
      },
      {
        "id": "11-송로버섯-야채볶음밥-19",
        "name": "송로버섯 야채볶음밥",
        "allergens": [],
        "needsConfirmation": false
      },
      {
        "id": "11-송로버섯-크림리조또-20",
        "name": "송로버섯 크림리조또",
        "allergens": [
          "우유"
        ],
        "needsConfirmation": false
      },
      {
        "id": "11-머펀-21",
        "name": "머펀",
        "allergens": [],
        "needsConfirmation": true,
        "confirmationQuestion": "어떤 음식인가요? (영문/뜻 등)"
      },
      {
        "id": "11-퍼보-22",
        "name": "퍼보",
        "allergens": [],
        "needsConfirmation": true,
        "confirmationQuestion": "베트남 쌀국수(pho bo) 맞나요? 아니면 다른 것?"
      },
      {
        "id": "11-락사-23",
        "name": "락사",
        "allergens": [],
        "needsConfirmation": false
      },
      {
        "id": "11-친츠스파이시누들-24",
        "name": "친츠스파이시누들",
        "allergens": [
          "밀"
        ],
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
        "needsConfirmation": false
      },
      {
        "id": "11-친츠-똠양꿍-27",
        "name": "친츠 똠양꿍",
        "allergens": [],
        "needsConfirmation": false
      },
      {
        "id": "11-스프링-롤-28",
        "name": "스프링 롤",
        "allergens": [],
        "needsConfirmation": true,
        "confirmationQuestion": "튀김인가요 생춘권인가요? 속재료(새우/돼지/채소)?"
      },
      {
        "id": "11-쨔죠-29",
        "name": "쨔죠",
        "allergens": [],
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
        "needsConfirmation": false
      },
      {
        "id": "11-라이스-31",
        "name": "라이스",
        "allergens": [],
        "needsConfirmation": true,
        "confirmationQuestion": "단순 흰밥인가요, 다른 재료가 들어가나요?"
      }
    ]
  },
  {
    "id": "12",
    "name": "첨단공원국밥",
    "photo": "/restaurants/placeholder.jpg",
    "menus": [
      {
        "id": "12-풍성한-모듬국밥-32",
        "name": "풍성한 모듬국밥",
        "allergens": [],
        "needsConfirmation": false
      },
      {
        "id": "12-암뽕순대국밥-33",
        "name": "암뽕순대국밥",
        "allergens": [
          "돼지고기"
        ],
        "needsConfirmation": false
      },
      {
        "id": "12-매콤한-곱창-볶음-대-34",
        "name": "매콤한 곱창 볶음(대)",
        "allergens": [
          "돼지고기"
        ],
        "needsConfirmation": false
      },
      {
        "id": "12-구수한-내장국밥-35",
        "name": "구수한 내장국밥",
        "allergens": [
          "돼지고기"
        ],
        "needsConfirmation": false
      },
      {
        "id": "12-부드러운-머리국밥-36",
        "name": "부드러운 머리국밥",
        "allergens": [],
        "needsConfirmation": false
      },
      {
        "id": "12-진한-감칠맛의-선지국밥-37",
        "name": "진한 감칠맛의 선지국밥",
        "allergens": [
          "돼지고기"
        ],
        "needsConfirmation": false
      },
      {
        "id": "12-해장의-정석-우거지뼈해장국-38",
        "name": "해장의 정석, 우거지뼈해장국",
        "allergens": [
          "돼지고기"
        ],
        "needsConfirmation": false
      },
      {
        "id": "12-쫄깃한-식감이-살아있는-순대국밥-39",
        "name": "쫄깃한 식감이 살아있는 순대국밥",
        "allergens": [
          "돼지고기"
        ],
        "needsConfirmation": false
      },
      {
        "id": "12-얼큰하고-진한-감자탕-대-40",
        "name": "얼큰하고 진한 감자탕(대)",
        "allergens": [
          "돼지고기"
        ],
        "needsConfirmation": false
      },
      {
        "id": "12-쫀득쫀득-모듬순대-41",
        "name": "쫀득쫀득 모듬순대",
        "allergens": [
          "돼지고기"
        ],
        "needsConfirmation": false
      },
      {
        "id": "12-찰순대-한접시-42",
        "name": "찰순대 한접시",
        "allergens": [
          "돼지고기"
        ],
        "needsConfirmation": false
      },
      {
        "id": "12-진한-국물-쫄깃한-식감-곱창전골-중-43",
        "name": "진한 국물&쫄깃한 식감,곱창전골(중)",
        "allergens": [
          "돼지고기"
        ],
        "needsConfirmation": false
      },
      {
        "id": "12-모듬-수육-44",
        "name": "모듬 수육",
        "allergens": [
          "돼지고기"
        ],
        "needsConfirmation": false
      },
      {
        "id": "12-부드러운-머리고기-한접시-45",
        "name": "부드러운 머리고기 한접시",
        "allergens": [
          "돼지고기"
        ],
        "needsConfirmation": false
      },
      {
        "id": "12-특별한-특수부위-수육-46",
        "name": "특별한 특수부위 수육",
        "allergens": [
          "돼지고기"
        ],
        "needsConfirmation": false
      },
      {
        "id": "12-맛보기-수육-47",
        "name": "맛보기 수육",
        "allergens": [
          "돼지고기"
        ],
        "needsConfirmation": false
      },
      {
        "id": "12-만두한접시-48",
        "name": "만두한접시",
        "allergens": [
          "밀"
        ],
        "needsConfirmation": false
      },
      {
        "id": "12-만두-반접시-49",
        "name": "만두 반접시",
        "allergens": [
          "밀"
        ],
        "needsConfirmation": false
      },
      {
        "id": "12-완벽한-마무리-볶음밥-50",
        "name": "완벽한 마무리, 볶음밥",
        "allergens": [],
        "needsConfirmation": false
      },
      {
        "id": "12-매콤한-곱창-볶음-중-51",
        "name": "매콤한 곱창 볶음(중)",
        "allergens": [
          "돼지고기"
        ],
        "needsConfirmation": false
      },
      {
        "id": "12-촉촉-쫀득-암뽕순대-한접시-52",
        "name": "촉촉 쫀득 암뽕순대 한접시",
        "allergens": [
          "돼지고기"
        ],
        "needsConfirmation": false
      },
      {
        "id": "12-항정수육국밥-53",
        "name": "항정수육국밥",
        "allergens": [
          "돼지고기"
        ],
        "needsConfirmation": false
      },
      {
        "id": "12-개운한-콩나물국밥-54",
        "name": "개운한 콩나물국밥",
        "allergens": [
          "대두"
        ],
        "needsConfirmation": false
      },
      {
        "id": "12-진한-국물-쫄깃한-식감-곱창전골-소-55",
        "name": "진한 국물&쫄깃한 식감,곱창전골(소)",
        "allergens": [
          "돼지고기"
        ],
        "needsConfirmation": false
      },
      {
        "id": "12-매콤한-곱창-볶음-소-56",
        "name": "매콤한 곱창 볶음(소)",
        "allergens": [
          "돼지고기"
        ],
        "needsConfirmation": false
      }
    ]
  },
  {
    "id": "13",
    "name": "금성산호랭이",
    "photo": "/restaurants/placeholder.jpg",
    "menus": [
      {
        "id": "13-대호스테이크-57",
        "name": "대호스테이크",
        "allergens": [
          "쇠고기"
        ],
        "needsConfirmation": false
      },
      {
        "id": "13-호돌이스테이크-58",
        "name": "호돌이스테이크",
        "allergens": [
          "쇠고기"
        ],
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
        "needsConfirmation": false
      },
      {
        "id": "13-로제파스타-60",
        "name": "로제파스타",
        "allergens": [
          "밀",
          "토마토"
        ],
        "needsConfirmation": false
      },
      {
        "id": "13-나폴리탄-파스타-61",
        "name": "나폴리탄 파스타",
        "allergens": [
          "밀",
          "토마토"
        ],
        "needsConfirmation": false
      },
      {
        "id": "13-씨푸드토마토파스타-62",
        "name": "씨푸드토마토파스타",
        "allergens": [
          "밀",
          "토마토"
        ],
        "needsConfirmation": false
      },
      {
        "id": "13-투움바-파스타-63",
        "name": "투움바 파스타",
        "allergens": [
          "밀"
        ],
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
        "needsConfirmation": false
      },
      {
        "id": "13-청양베이컨파스타-66",
        "name": "청양베이컨파스타",
        "allergens": [
          "돼지고기",
          "밀"
        ],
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
        "needsConfirmation": false
      },
      {
        "id": "13-조개파스타-68",
        "name": "조개파스타",
        "allergens": [
          "밀",
          "조개류"
        ],
        "needsConfirmation": false
      },
      {
        "id": "13-듀록통삼겹스테이크-69",
        "name": "듀록통삼겹스테이크",
        "allergens": [
          "돼지고기",
          "쇠고기"
        ],
        "needsConfirmation": false
      },
      {
        "id": "13-상하이파스타-70",
        "name": "상하이파스타",
        "allergens": [
          "밀"
        ],
        "needsConfirmation": false
      },
      {
        "id": "13-새우바질오일파스타-71",
        "name": "새우바질오일파스타",
        "allergens": [
          "밀",
          "새우"
        ],
        "needsConfirmation": false
      },
      {
        "id": "13-차돌묵은지파스타-72",
        "name": "차돌묵은지파스타",
        "allergens": [
          "밀",
          "쇠고기"
        ],
        "needsConfirmation": false
      },
      {
        "id": "13-명란고사리파스타-73",
        "name": "명란고사리파스타",
        "allergens": [
          "명란(어란)",
          "밀"
        ],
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
        "needsConfirmation": true,
        "confirmationQuestion": "강된장 외 다른 알레르겐(견과류/우유) 있나요?"
      },
      {
        "id": "13-마늘쫑-알리오올리오-76",
        "name": "마늘쫑 알리오올리오",
        "allergens": [],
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
        "needsConfirmation": false
      },
      {
        "id": "13-페퍼로니피자-78",
        "name": "페퍼로니피자",
        "allergens": [
          "밀",
          "우유"
        ],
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
        "needsConfirmation": false
      },
      {
        "id": "13-통삼겹김치필라프-80",
        "name": "통삼겹김치필라프",
        "allergens": [
          "돼지고기"
        ],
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
        "needsConfirmation": false
      },
      {
        "id": "13-리얼불고기피자-82",
        "name": "리얼불고기피자",
        "allergens": [
          "밀",
          "우유"
        ],
        "needsConfirmation": false
      },
      {
        "id": "13-콘테이토-피자-83",
        "name": "콘테이토 피자",
        "allergens": [
          "밀",
          "우유"
        ],
        "needsConfirmation": true,
        "confirmationQuestion": "콘+토마토? 콘+포테이토? 정확한 토핑은?"
      },
      {
        "id": "13-리얼리코타치즈샐러드-84",
        "name": "리얼리코타치즈샐러드",
        "allergens": [
          "우유"
        ],
        "needsConfirmation": false
      },
      {
        "id": "13-생연어샐러드-85",
        "name": "생연어샐러드",
        "allergens": [
          "연어"
        ],
        "needsConfirmation": false
      },
      {
        "id": "13-멘보샤-코코넛쉬림프-86",
        "name": "멘보샤&코코넛쉬림프",
        "allergens": [
          "새우",
          "코코넛"
        ],
        "needsConfirmation": true,
        "confirmationQuestion": "두 메뉴 세트인가요? 멘보샤(새우토스트) 맞나요?"
      },
      {
        "id": "13-판나코타-푸딩-87",
        "name": "판나코타(푸딩)",
        "allergens": [
          "우유"
        ],
        "needsConfirmation": false
      },
      {
        "id": "13-콘샐러드-88",
        "name": "콘샐러드",
        "allergens": [],
        "needsConfirmation": false
      },
      {
        "id": "13-메가크런치-89",
        "name": "메가크런치",
        "allergens": [
          "밀"
        ],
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
        "needsConfirmation": false
      },
      {
        "id": "13-강된장항정필라프-91",
        "name": "강된장항정필라프",
        "allergens": [
          "대두",
          "돼지고기"
        ],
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
        "needsConfirmation": false
      },
      {
        "id": "13-스테이크생와사비리조또-93",
        "name": "스테이크생와사비리조또",
        "allergens": [
          "쇠고기",
          "우유"
        ],
        "needsConfirmation": false
      },
      {
        "id": "13-베이컨크림리조또-94",
        "name": "베이컨크림리조또",
        "allergens": [
          "돼지고기",
          "우유"
        ],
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
        "needsConfirmation": false
      }
    ]
  },
  {
    "id": "14",
    "name": "효비초밥",
    "photo": "/restaurants/placeholder.jpg",
    "menus": [
      {
        "id": "14-구운연어4p-구운새우4p-96",
        "name": "구운연어4p+구운새우4p",
        "allergens": [
          "새우",
          "연어"
        ],
        "needsConfirmation": false
      },
      {
        "id": "14-활어초밥10p-97",
        "name": "활어초밥10p",
        "allergens": [
          "?활어초밥(어종확인)"
        ],
        "needsConfirmation": false
      },
      {
        "id": "14-참치초밥10p-98",
        "name": "참치초밥10p",
        "allergens": [
          "참치"
        ],
        "needsConfirmation": false
      },
      {
        "id": "14-연어초밥8p-99",
        "name": "연어초밥8p",
        "allergens": [
          "연어"
        ],
        "needsConfirmation": false
      },
      {
        "id": "14-구운-연어초밥8p-100",
        "name": "구운 연어초밥8p",
        "allergens": [
          "연어"
        ],
        "needsConfirmation": false
      },
      {
        "id": "14-스테이크초밥8p-101",
        "name": "스테이크초밥8p",
        "allergens": [
          "쇠고기"
        ],
        "needsConfirmation": false
      },
      {
        "id": "14-소라초밥8p-102",
        "name": "소라초밥8p",
        "allergens": [
          "조개류"
        ],
        "needsConfirmation": false
      },
      {
        "id": "14-새우초밥8p-103",
        "name": "새우초밥8p",
        "allergens": [
          "새우"
        ],
        "needsConfirmation": false
      },
      {
        "id": "14-생-새우초밥8p-104",
        "name": "생 새우초밥8p",
        "allergens": [
          "새우"
        ],
        "needsConfirmation": false
      },
      {
        "id": "14-장어초밥8p-105",
        "name": "장어초밥8p",
        "allergens": [
          "장어"
        ],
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
        "needsConfirmation": true,
        "confirmationQuestion": "재료 정보 부족 - 확인 부탁드립니다"
      },
      {
        "id": "14-유부초밥6p-107",
        "name": "유부초밥6p",
        "allergens": [
          "대두"
        ],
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
        "needsConfirmation": true,
        "confirmationQuestion": "재료 정보 부족 - 확인 부탁드립니다"
      },
      {
        "id": "14-참치사시미-대-4인-109",
        "name": "참치사시미 대(4인)",
        "allergens": [
          "참치"
        ],
        "needsConfirmation": false
      },
      {
        "id": "14-연어-한-접시-110",
        "name": "연어 한 접시",
        "allergens": [
          "연어"
        ],
        "needsConfirmation": false
      },
      {
        "id": "14-참-다랑어-뱃살-111",
        "name": "참 다랑어 뱃살",
        "allergens": [
          "참치"
        ],
        "needsConfirmation": false
      },
      {
        "id": "14-활어2p-112",
        "name": "활어2p",
        "allergens": [
          "활어"
        ],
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
        "needsConfirmation": true,
        "confirmationQuestion": "재료 정보 부족 - 확인 부탁드립니다"
      },
      {
        "id": "14-광어-지느러미2p-114",
        "name": "광어 지느러미2p",
        "allergens": [
          "광어"
        ],
        "needsConfirmation": false
      },
      {
        "id": "14-연어2p-115",
        "name": "연어2p",
        "allergens": [
          "연어"
        ],
        "needsConfirmation": false
      },
      {
        "id": "14-구운연어2p-116",
        "name": "구운연어2p",
        "allergens": [
          "연어"
        ],
        "needsConfirmation": false
      }
    ]
  },
  {
    "id": "15",
    "name": "돌담",
    "photo": "/restaurants/placeholder.jpg",
    "menus": [
      {
        "id": "15-보리굴비정식-117",
        "name": "보리굴비정식",
        "allergens": [
          "조기"
        ],
        "needsConfirmation": true,
        "confirmationQuestion": "굴비 외 반찬 중 주요 알레르겐(계란/콩/새우 등) 있나요?"
      },
      {
        "id": "15-한정식-118",
        "name": "한정식",
        "allergens": [],
        "needsConfirmation": true,
        "confirmationQuestion": "주요 반찬 구성을 알려주세요"
      }
    ]
  },
  {
    "id": "1",
    "name": "베르비비",
    "photo": "/restaurants/placeholder.jpg",
    "menus": [
      {
        "id": "1-베르비비-하우스-샐러드-119",
        "name": "베르비비 하우스 샐러드",
        "description": "계절과일, 카피콜라햄, 리코타치즈 등",
        "allergens": [
          "돼지고기",
          "우유"
        ],
        "needsConfirmation": false
      },
      {
        "id": "1-알배추-구이-샐러드-120",
        "name": "알배추 구이 샐러드",
        "allergens": [],
        "needsConfirmation": false
      },
      {
        "id": "1-타이거-새우-감버로니-오일-파스타-121",
        "name": "타이거 새우 감버로니 오일 파스타",
        "allergens": [
          "밀",
          "새우"
        ],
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
        "needsConfirmation": false
      },
      {
        "id": "1-바질-크림-파스타-124",
        "name": "바질 크림 파스타",
        "allergens": [
          "밀",
          "우유"
        ],
        "needsConfirmation": false
      },
      {
        "id": "1-트러플-머쉬룸-페투치네-125",
        "name": "트러플 머쉬룸 페투치네",
        "allergens": [
          "밀"
        ],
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
        "needsConfirmation": false
      },
      {
        "id": "1-클래식-비프-볼로네제-128",
        "name": "클래식 비프 볼로네제",
        "allergens": [
          "쇠고기",
          "토마토"
        ],
        "needsConfirmation": false
      },
      {
        "id": "1-치오피노-스파게티니-129",
        "name": "치오피노 스파게티니",
        "allergens": [
          "밀",
          "토마토"
        ],
        "needsConfirmation": false
      },
      {
        "id": "1-알감자-클래식-비프-라자냐-130",
        "name": "알감자 클래식 비프 라자냐",
        "allergens": [
          "밀",
          "쇠고기"
        ],
        "needsConfirmation": false
      },
      {
        "id": "1-스테이크-머쉬룸-리소토-131",
        "name": "스테이크 머쉬룸 리소토",
        "allergens": [
          "쇠고기",
          "우유"
        ],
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
        "needsConfirmation": false
      },
      {
        "id": "1-로티세리-치킨-오리엔탈-필라프-134",
        "name": "로티세리 치킨 오리엔탈 필라프",
        "allergens": [
          "닭고기",
          "오리"
        ],
        "needsConfirmation": false
      },
      {
        "id": "1-스테이크-다이앤-채끝등심-135",
        "name": "스테이크 다이앤(채끝등심)",
        "allergens": [
          "쇠고기"
        ],
        "needsConfirmation": false
      },
      {
        "id": "1-안심-스테이크-136",
        "name": "안심 스테이크",
        "allergens": [
          "쇠고기"
        ],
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
        "needsConfirmation": false
      },
      {
        "id": "1-브리-고르곤졸라-139",
        "name": "브리 고르곤졸라",
        "allergens": [
          "우유"
        ],
        "needsConfirmation": false
      },
      {
        "id": "1-페퍼로니-피자-140",
        "name": "페퍼로니 피자",
        "allergens": [
          "밀",
          "우유"
        ],
        "needsConfirmation": false
      },
      {
        "id": "1-라따뚜이-미트볼-141",
        "name": "라따뚜이 미트볼",
        "allergens": [
          "토마토"
        ],
        "needsConfirmation": false
      },
      {
        "id": "1-푸틴-142",
        "name": "푸틴",
        "allergens": [],
        "needsConfirmation": false
      }
    ]
  },
  {
    "id": "2",
    "name": "육바연",
    "photo": "/restaurants/placeholder.jpg",
    "menus": [
      {
        "id": "2-육회덮밥-143",
        "name": "육회덮밥",
        "allergens": [
          "쇠고기"
        ],
        "needsConfirmation": false
      },
      {
        "id": "2-연어덮밥-144",
        "name": "연어덮밥",
        "allergens": [
          "연어"
        ],
        "needsConfirmation": false
      },
      {
        "id": "2-육연덮밥-145",
        "name": "육연덮밥",
        "allergens": [
          "쇠고기"
        ],
        "needsConfirmation": false
      },
      {
        "id": "2-간장연어장덮밥-146",
        "name": "간장연어장덮밥",
        "allergens": [
          "대두",
          "연어"
        ],
        "needsConfirmation": false
      },
      {
        "id": "2-양념연어장덮밥-147",
        "name": "양념연어장덮밥",
        "allergens": [
          "대두",
          "연어"
        ],
        "needsConfirmation": false
      },
      {
        "id": "2-불닭마요연어덮밥-148",
        "name": "불닭마요연어덮밥",
        "allergens": [
          "계란(난류)",
          "닭고기",
          "연어"
        ],
        "needsConfirmation": false
      },
      {
        "id": "2-제육덮밥-149",
        "name": "제육덮밥",
        "allergens": [
          "돼지고기"
        ],
        "needsConfirmation": false
      },
      {
        "id": "2-버터장조림덮밥-150",
        "name": "버터장조림덮밥",
        "allergens": [
          "쇠고기",
          "우유"
        ],
        "needsConfirmation": false
      },
      {
        "id": "2-숯불닭고기덮밥-151",
        "name": "숯불닭고기덮밥",
        "allergens": [
          "닭고기"
        ],
        "needsConfirmation": false
      },
      {
        "id": "2-육회초밥-152",
        "name": "육회초밥",
        "allergens": [
          "쇠고기"
        ],
        "needsConfirmation": false
      },
      {
        "id": "2-연어초밥-153",
        "name": "연어초밥",
        "allergens": [
          "연어"
        ],
        "needsConfirmation": false
      },
      {
        "id": "2-스테이크초밥-154",
        "name": "스테이크초밥",
        "allergens": [
          "쇠고기"
        ],
        "needsConfirmation": false
      },
      {
        "id": "2-불육회초밥-155",
        "name": "불육회초밥",
        "allergens": [
          "쇠고기"
        ],
        "needsConfirmation": false
      },
      {
        "id": "2-불닭마요연어초밥-156",
        "name": "불닭마요연어초밥",
        "allergens": [
          "계란(난류)",
          "닭고기",
          "연어"
        ],
        "needsConfirmation": false
      },
      {
        "id": "2-모둠초밥-157",
        "name": "모둠초밥",
        "allergens": [
          "새우",
          "게",
          "오징어",
          "계란"
        ],
        "needsConfirmation": false
      },
      {
        "id": "2-3단변신초밥-158",
        "name": "3단변신초밥",
        "allergens": [
          "쇠고기",
          "연어"
        ],
        "needsConfirmation": true,
        "confirmationQuestion": "어떤 3종 초밥인가요?"
      },
      {
        "id": "2-육회바른연어-159",
        "name": "육회바른연어",
        "allergens": [
          "쇠고기",
          "연어"
        ],
        "needsConfirmation": false
      },
      {
        "id": "2-육회유부초밥-160",
        "name": "육회유부초밥",
        "allergens": [
          "대두",
          "쇠고기"
        ],
        "needsConfirmation": false
      },
      {
        "id": "2-연어유부초밥-161",
        "name": "연어유부초밥",
        "allergens": [
          "대두",
          "연어"
        ],
        "needsConfirmation": false
      },
      {
        "id": "2-스테이크유부초밥-162",
        "name": "스테이크유부초밥",
        "allergens": [
          "대두",
          "쇠고기"
        ],
        "needsConfirmation": false
      },
      {
        "id": "2-불육회유부초밥-163",
        "name": "불육회유부초밥",
        "allergens": [
          "대두",
          "쇠고기"
        ],
        "needsConfirmation": false
      },
      {
        "id": "2-매운불육회-164",
        "name": "매운불육회",
        "allergens": [
          "쇠고기"
        ],
        "needsConfirmation": false
      },
      {
        "id": "2-비빔육회막국수-165",
        "name": "비빔육회막국수",
        "allergens": [
          "메밀",
          "쇠고기"
        ],
        "needsConfirmation": false
      },
      {
        "id": "2-들기름육회막국수-166",
        "name": "들기름육회막국수",
        "allergens": [
          "메밀",
          "쇠고기"
        ],
        "needsConfirmation": false
      },
      {
        "id": "2-육회쫄면-167",
        "name": "육회쫄면",
        "allergens": [
          "밀",
          "쇠고기"
        ],
        "needsConfirmation": false
      },
      {
        "id": "2-컵물육회-168",
        "name": "컵물육회",
        "allergens": [
          "밀",
          "쇠고기"
        ],
        "needsConfirmation": false
      },
      {
        "id": "2-연어한접시-169",
        "name": "연어한접시",
        "allergens": [
          "연어"
        ],
        "needsConfirmation": false
      },
      {
        "id": "2-연어큰접시-170",
        "name": "연어큰접시",
        "allergens": [
          "연어"
        ],
        "needsConfirmation": false
      },
      {
        "id": "2-불닭마요연어깍두기-171",
        "name": "불닭마요연어깍두기",
        "allergens": [
          "계란(난류)",
          "닭고기",
          "연어"
        ],
        "needsConfirmation": false
      },
      {
        "id": "2-얼큰소고기우동-172",
        "name": "얼큰소고기우동",
        "allergens": [
          "밀",
          "쇠고기"
        ],
        "needsConfirmation": false
      },
      {
        "id": "2-김치어묵우동-173",
        "name": "김치어묵우동",
        "allergens": [
          "밀"
        ],
        "needsConfirmation": false
      },
      {
        "id": "2-어묵탕-174",
        "name": "어묵탕",
        "allergens": [],
        "needsConfirmation": false
      },
      {
        "id": "2-날치알주먹밥-175",
        "name": "날치알주먹밥",
        "allergens": [
          "날치알"
        ],
        "needsConfirmation": false
      },
      {
        "id": "2-크런치오징어-176",
        "name": "크런치오징어",
        "allergens": [
          "오징어"
        ],
        "needsConfirmation": false
      },
      {
        "id": "2-간장연어장-177",
        "name": "간장연어장",
        "allergens": [
          "대두",
          "연어"
        ],
        "needsConfirmation": false
      },
      {
        "id": "2-양념연어장-178",
        "name": "양념연어장",
        "allergens": [
          "대두",
          "연어"
        ],
        "needsConfirmation": false
      },
      {
        "id": "2-새우튀김-179",
        "name": "새우튀김",
        "allergens": [
          "밀",
          "새우"
        ],
        "needsConfirmation": false
      },
      {
        "id": "2-감자튀김-180",
        "name": "감자튀김",
        "allergens": [
          "밀"
        ],
        "needsConfirmation": false
      },
      {
        "id": "2-버팔로윙봉-181",
        "name": "버팔로윙봉",
        "allergens": [
          "닭고기",
          "밀"
        ],
        "needsConfirmation": false
      },
      {
        "id": "2-통오징어튀김-182",
        "name": "통오징어튀김",
        "allergens": [
          "밀",
          "오징어"
        ],
        "needsConfirmation": false
      }
    ]
  },
  {
    "id": "7",
    "name": "솔솥",
    "photo": "/restaurants/placeholder.jpg",
    "menus": [
      {
        "id": "7-스테이크-솔밥-183",
        "name": "스테이크 솔밥",
        "allergens": [
          "쇠고기"
        ],
        "needsConfirmation": false
      },
      {
        "id": "7-도미관자-솔밥-184",
        "name": "도미관자 솔밥",
        "allergens": [
          "도미",
          "조개류"
        ],
        "needsConfirmation": false
      },
      {
        "id": "7-금태-솔밥-185",
        "name": "금태 솔밥",
        "allergens": [
          "금태"
        ],
        "needsConfirmation": false
      },
      {
        "id": "7-민물장어-솔밥-186",
        "name": "민물장어 솔밥",
        "allergens": [
          "장어"
        ],
        "needsConfirmation": false
      },
      {
        "id": "7-갈치순살-솔밥-187",
        "name": "갈치순살 솔밥",
        "allergens": [
          "갈치"
        ],
        "needsConfirmation": false
      },
      {
        "id": "7-꼬막-솔밥-188",
        "name": "꼬막 솔밥",
        "allergens": [
          "조개류"
        ],
        "needsConfirmation": false
      },
      {
        "id": "7-연어-솔밥-189",
        "name": "연어 솔밥",
        "allergens": [
          "연어"
        ],
        "needsConfirmation": false
      },
      {
        "id": "7-전복-솔밥-190",
        "name": "전복 솔밥",
        "allergens": [
          "조개류"
        ],
        "needsConfirmation": false
      },
      {
        "id": "7-치즈-닭갈비-솔밥-191",
        "name": "치즈 닭갈비 솔밥",
        "allergens": [
          "닭고기",
          "쇠고기",
          "우유"
        ],
        "needsConfirmation": false
      },
      {
        "id": "7-대파차돌-솔밥-192",
        "name": "대파차돌 솔밥",
        "allergens": [
          "쇠고기"
        ],
        "needsConfirmation": false
      },
      {
        "id": "7-치즈돈까스-193",
        "name": "치즈돈까스",
        "allergens": [
          "밀",
          "우유"
        ],
        "needsConfirmation": false
      },
      {
        "id": "7-직접-만든-새우튀김-194",
        "name": "직접 만든 새우튀김",
        "allergens": [
          "밀",
          "새우"
        ],
        "needsConfirmation": false
      },
      {
        "id": "7-유린기-195",
        "name": "유린기",
        "allergens": [
          "닭고기",
          "밀"
        ],
        "needsConfirmation": false
      }
    ]
  },
  {
    "id": "8",
    "name": "고기 퍼주는 김치찜",
    "photo": "/restaurants/placeholder.jpg",
    "menus": [
      {
        "id": "8-퍼주는-돼지김치찌개-196",
        "name": "퍼주는 돼지김치찌개",
        "allergens": [
          "돼지고기"
        ],
        "needsConfirmation": false
      },
      {
        "id": "8-퍼주는-삼겹김치찜-197",
        "name": "퍼주는 삼겹김치찜",
        "allergens": [
          "돼지고기"
        ],
        "needsConfirmation": false
      },
      {
        "id": "8-퍼주는-김치찌개-198",
        "name": "퍼주는 김치찌개",
        "allergens": [
          "돼지고기"
        ],
        "needsConfirmation": false
      },
      {
        "id": "8-퍼주는-김치찜-199",
        "name": "퍼주는 김치찜",
        "allergens": [
          "돼지고기"
        ],
        "needsConfirmation": false
      },
      {
        "id": "8-퍼주는-참치김치찌개-200",
        "name": "퍼주는 참치김치찌개",
        "allergens": [
          "돼지고기",
          "참치"
        ],
        "needsConfirmation": false
      },
      {
        "id": "8-퍼주는-스팸김치찌개-201",
        "name": "퍼주는 스팸김치찌개",
        "allergens": [
          "돼지고기"
        ],
        "needsConfirmation": false
      },
      {
        "id": "8-퍼주는-부대햄김치찌개-202",
        "name": "퍼주는 부대햄김치찌개",
        "allergens": [
          "돼지고기",
          "밀"
        ],
        "needsConfirmation": false
      },
      {
        "id": "8-퍼주는-목살김치찜-203",
        "name": "퍼주는 목살김치찜",
        "allergens": [
          "돼지고기"
        ],
        "needsConfirmation": false
      },
      {
        "id": "8-퍼주는-부대힘김치찜-204",
        "name": "퍼주는 부대힘김치찜",
        "allergens": [
          "돼지고기",
          "밀"
        ],
        "needsConfirmation": false
      },
      {
        "id": "8-참치마요주먹밥-205",
        "name": "참치마요주먹밥",
        "allergens": [
          "계란(난류)",
          "참치"
        ],
        "needsConfirmation": false
      },
      {
        "id": "8-계란찜-206",
        "name": "계란찜",
        "allergens": [
          "계란(난류)"
        ],
        "needsConfirmation": false
      },
      {
        "id": "8-햄구이-207",
        "name": "햄구이",
        "allergens": [
          "돼지고기"
        ],
        "needsConfirmation": false
      }
    ]
  },
  {
    "id": "9",
    "name": "일품왕소금구이",
    "photo": "/restaurants/placeholder.jpg",
    "menus": [
      {
        "id": "9-숙성삼겹살-208",
        "name": "숙성삼겹살",
        "allergens": [
          "돼지고기"
        ],
        "needsConfirmation": false
      },
      {
        "id": "9-숙성목살-209",
        "name": "숙성목살",
        "allergens": [
          "돼지고기"
        ],
        "needsConfirmation": false
      },
      {
        "id": "9-숙성항정살-210",
        "name": "숙성항정살",
        "allergens": [
          "돼지고기"
        ],
        "needsConfirmation": false
      },
      {
        "id": "9-숙성-모듬-211",
        "name": "숙성 모듬",
        "allergens": [],
        "needsConfirmation": false
      },
      {
        "id": "9-김치찌개-212",
        "name": "김치찌개",
        "allergens": [
          "돼지고기"
        ],
        "needsConfirmation": false
      },
      {
        "id": "9-된장찌개-213",
        "name": "된장찌개",
        "allergens": [
          "대두"
        ],
        "needsConfirmation": false
      },
      {
        "id": "9-열무말이국수-214",
        "name": "열무말이국수",
        "allergens": [],
        "needsConfirmation": false
      },
      {
        "id": "9-물냉면-215",
        "name": "물냉면",
        "allergens": [
          "메밀",
          "밀"
        ],
        "needsConfirmation": false
      },
      {
        "id": "9-비빔냉면-216",
        "name": "비빔냉면",
        "allergens": [
          "메밀",
          "밀"
        ],
        "needsConfirmation": false
      },
      {
        "id": "9-날치알-주먹밥-217",
        "name": "날치알 주먹밥",
        "allergens": [
          "날치알"
        ],
        "needsConfirmation": false
      },
      {
        "id": "9-해장라면-218",
        "name": "해장라면",
        "allergens": [
          "밀"
        ],
        "needsConfirmation": false
      },
      {
        "id": "9-계란찜-219",
        "name": "계란찜",
        "allergens": [
          "계란(난류)"
        ],
        "needsConfirmation": false
      }
    ]
  },
  {
    "id": "16",
    "name": "다가와스시",
    "photo": "/restaurants/placeholder.jpg",
    "menus": [
      {
        "id": "16-초새우-220",
        "name": "초새우",
        "allergens": [
          "새우"
        ],
        "needsConfirmation": false
      },
      {
        "id": "16-청미-221",
        "name": "청미",
        "allergens": [
          "고등어"
        ],
        "needsConfirmation": true,
        "confirmationQuestion": "어떤 어종/재료의 초밥/요리인가요?"
      },
      {
        "id": "16-적미-222",
        "name": "적미",
        "allergens": [
          "참치"
        ],
        "needsConfirmation": true,
        "confirmationQuestion": "어떤 어종/재료의 초밥/요리인가요?"
      },
      {
        "id": "16-간장새우-223",
        "name": "간장새우",
        "allergens": [
          "대두",
          "새우"
        ],
        "needsConfirmation": false
      },
      {
        "id": "16-양념새우-224",
        "name": "양념새우",
        "allergens": [
          "새우"
        ],
        "needsConfirmation": false
      },
      {
        "id": "16-훈제새우-225",
        "name": "훈제새우",
        "allergens": [
          "새우"
        ],
        "needsConfirmation": false
      },
      {
        "id": "16-새우치즈구이-226",
        "name": "새우치즈구이",
        "allergens": [
          "새우",
          "우유"
        ],
        "needsConfirmation": false
      },
      {
        "id": "16-갈비새우-227",
        "name": "갈비새우",
        "allergens": [
          "새우",
          "쇠고기"
        ],
        "needsConfirmation": false
      },
      {
        "id": "16-광어-228",
        "name": "광어",
        "allergens": [
          "광어"
        ],
        "needsConfirmation": false
      },
      {
        "id": "16-광어지느러미-229",
        "name": "광어지느러미",
        "allergens": [
          "광어"
        ],
        "needsConfirmation": false
      },
      {
        "id": "16-광어뱃살-230",
        "name": "광어뱃살",
        "allergens": [
          "광어"
        ],
        "needsConfirmation": false
      },
      {
        "id": "16-점성어-231",
        "name": "점성어",
        "allergens": [
          "점성어"
        ],
        "needsConfirmation": true,
        "confirmationQuestion": "어떤 어종인가요? (점농어 등)"
      },
      {
        "id": "16-활어묵은지-232",
        "name": "활어묵은지",
        "allergens": [],
        "needsConfirmation": false
      },
      {
        "id": "16-도미-233",
        "name": "도미",
        "allergens": [
          "도미"
        ],
        "needsConfirmation": false
      },
      {
        "id": "16-연어-234",
        "name": "연어",
        "allergens": [
          "연어"
        ],
        "needsConfirmation": false
      },
      {
        "id": "16-연어뱃살-235",
        "name": "연어뱃살",
        "allergens": [
          "연어"
        ],
        "needsConfirmation": false
      },
      {
        "id": "16-연어양파-236",
        "name": "연어양파",
        "allergens": [
          "연어"
        ],
        "needsConfirmation": false
      },
      {
        "id": "16-연어구이-237",
        "name": "연어구이",
        "allergens": [
          "연어"
        ],
        "needsConfirmation": false
      },
      {
        "id": "16-갈락연어구이-238",
        "name": "갈락연어구이",
        "allergens": [
          "연어"
        ],
        "needsConfirmation": true,
        "confirmationQuestion": "\"갈락\"이 무슨 뜻인가요? (소스/조리법?)"
      },
      {
        "id": "16-핫스파이스연어구이-239",
        "name": "핫스파이스연어구이",
        "allergens": [
          "연어"
        ],
        "needsConfirmation": false
      },
      {
        "id": "16-불닭소스언어구이-240",
        "name": "불닭소스언어구이",
        "allergens": [
          "닭고기"
        ],
        "needsConfirmation": false
      },
      {
        "id": "16-장다랑어뱃살-241",
        "name": "장다랑어뱃살",
        "allergens": [
          "참치"
        ],
        "needsConfirmation": false
      },
      {
        "id": "16-눈다랑어뱃살-242",
        "name": "눈다랑어뱃살",
        "allergens": [
          "참치"
        ],
        "needsConfirmation": false
      },
      {
        "id": "16-광새치뱃살-243",
        "name": "광새치뱃살",
        "allergens": [
          "새치"
        ],
        "needsConfirmation": true,
        "confirmationQuestion": "광새치 = 청새치 부위 맞나요?"
      },
      {
        "id": "16-참치뱃살-244",
        "name": "참치뱃살",
        "allergens": [
          "참치"
        ],
        "needsConfirmation": false
      },
      {
        "id": "16-참치구이-245",
        "name": "참치구이",
        "allergens": [
          "참치"
        ],
        "needsConfirmation": false
      },
      {
        "id": "16-성게알-우니-246",
        "name": "성게알(우니)",
        "allergens": [
          "성게알(우니)"
        ],
        "needsConfirmation": false
      },
      {
        "id": "16-아마에비-우니-247",
        "name": "아마에비&우니",
        "allergens": [
          "새우",
          "성게알(우니)"
        ],
        "needsConfirmation": false
      },
      {
        "id": "16-명란네기도로-248",
        "name": "명란네기도로",
        "allergens": [
          "명란(어란)"
        ],
        "needsConfirmation": false
      },
      {
        "id": "16-청어알-249",
        "name": "청어알",
        "allergens": [
          "청어알"
        ],
        "needsConfirmation": false
      },
      {
        "id": "16-한우육사시미-250",
        "name": "한우육사시미",
        "allergens": [
          "쇠고기"
        ],
        "needsConfirmation": false
      },
      {
        "id": "16-한우육회-251",
        "name": "한우육회",
        "allergens": [
          "쇠고기"
        ],
        "needsConfirmation": false
      },
      {
        "id": "16-육회묵은지-252",
        "name": "육회묵은지",
        "allergens": [
          "쇠고기"
        ],
        "needsConfirmation": false
      },
      {
        "id": "16-갈빅육회타다끼-253",
        "name": "갈빅육회타다끼",
        "allergens": [
          "쇠고기"
        ],
        "needsConfirmation": false
      },
      {
        "id": "16-물소라-254",
        "name": "물소라",
        "allergens": [
          "조개류"
        ],
        "needsConfirmation": false
      },
      {
        "id": "16-가리비-255",
        "name": "가리비",
        "allergens": [
          "조개류"
        ],
        "needsConfirmation": false
      },
      {
        "id": "16-갑오징어-256",
        "name": "갑오징어",
        "allergens": [
          "오징어"
        ],
        "needsConfirmation": false
      },
      {
        "id": "16-화살오징어-257",
        "name": "화살오징어",
        "allergens": [
          "오징어"
        ],
        "needsConfirmation": false
      },
      {
        "id": "16-문어-258",
        "name": "문어",
        "allergens": [
          "문어/낙지"
        ],
        "needsConfirmation": false
      },
      {
        "id": "16-한치다리-259",
        "name": "한치다리",
        "allergens": [
          "오징어"
        ],
        "needsConfirmation": false
      },
      {
        "id": "16-북방조개-260",
        "name": "북방조개",
        "allergens": [
          "조개류"
        ],
        "needsConfirmation": false
      },
      {
        "id": "16-전복장-261",
        "name": "전복장",
        "allergens": [
          "조개류"
        ],
        "needsConfirmation": false
      },
      {
        "id": "16-계란-262",
        "name": "계란",
        "allergens": [
          "계란(난류)"
        ],
        "needsConfirmation": false
      },
      {
        "id": "16-유부-263",
        "name": "유부",
        "allergens": [
          "대두"
        ],
        "needsConfirmation": false
      },
      {
        "id": "16-치즈계란-264",
        "name": "치즈계란",
        "allergens": [
          "계란(난류)",
          "우유"
        ],
        "needsConfirmation": false
      },
      {
        "id": "16-베이컨계란말이-265",
        "name": "베이컨계란말이",
        "allergens": [
          "계란(난류)",
          "돼지고기"
        ],
        "needsConfirmation": false
      },
      {
        "id": "16-베이컨새우구이-266",
        "name": "베이컨새우구이",
        "allergens": [
          "돼지고기",
          "새우"
        ],
        "needsConfirmation": false
      },
      {
        "id": "16-훈제오리-267",
        "name": "훈제오리",
        "allergens": [
          "오리"
        ],
        "needsConfirmation": false
      },
      {
        "id": "16-떡갈비-268",
        "name": "떡갈비",
        "allergens": [
          "돼지고기",
          "쇠고기"
        ],
        "needsConfirmation": false
      },
      {
        "id": "16-가지구이-269",
        "name": "가지구이",
        "allergens": [],
        "needsConfirmation": false
      },
      {
        "id": "16-마늘바게트가리비구이-270",
        "name": "마늘바게트가리비구이",
        "allergens": [
          "밀",
          "조개류"
        ],
        "needsConfirmation": false
      },
      {
        "id": "16-바다장어-271",
        "name": "바다장어",
        "allergens": [
          "장어"
        ],
        "needsConfirmation": false
      },
      {
        "id": "16-민물장어-272",
        "name": "민물장어",
        "allergens": [
          "장어"
        ],
        "needsConfirmation": false
      },
      {
        "id": "16-도미뱃살구이-273",
        "name": "도미뱃살구이",
        "allergens": [
          "도미"
        ],
        "needsConfirmation": false
      },
      {
        "id": "16-마늘바게트장어-274",
        "name": "마늘바게트장어",
        "allergens": [
          "밀",
          "장어"
        ],
        "needsConfirmation": false
      },
      {
        "id": "16-와규-275",
        "name": "와규",
        "allergens": [
          "쇠고기"
        ],
        "needsConfirmation": false
      },
      {
        "id": "16-소고기구이-276",
        "name": "소고기구이",
        "allergens": [
          "쇠고기"
        ],
        "needsConfirmation": false
      },
      {
        "id": "16-소고기영파-277",
        "name": "소고기영파",
        "allergens": [
          "쇠고기"
        ],
        "needsConfirmation": false
      },
      {
        "id": "16-우삼겹명이-278",
        "name": "우삼겹명이",
        "allergens": [
          "돼지고기",
          "쇠고기"
        ],
        "needsConfirmation": false
      },
      {
        "id": "16-우삼겹묵은지-279",
        "name": "우삼겹묵은지",
        "allergens": [
          "돼지고기",
          "쇠고기"
        ],
        "needsConfirmation": false
      },
      {
        "id": "16-데마끼-280",
        "name": "데마끼",
        "allergens": [],
        "needsConfirmation": false
      },
      {
        "id": "16-후토마끼-281",
        "name": "후토마끼",
        "allergens": [
          "연어"
        ],
        "needsConfirmation": false
      },
      {
        "id": "16-타코와사비-282",
        "name": "타코와사비",
        "allergens": [
          "문어"
        ],
        "needsConfirmation": false
      },
      {
        "id": "16-날치알군함-283",
        "name": "날치알군함",
        "allergens": [
          "날치알"
        ],
        "needsConfirmation": false
      },
      {
        "id": "16-육회군함-284",
        "name": "육회군함",
        "allergens": [
          "쇠고기"
        ],
        "needsConfirmation": false
      },
      {
        "id": "16-계란장어롤-285",
        "name": "계란장어롤",
        "allergens": [
          "계란(난류)",
          "장어"
        ],
        "needsConfirmation": false
      },
      {
        "id": "16-연어양파롤-286",
        "name": "연어양파롤",
        "allergens": [
          "연어"
        ],
        "needsConfirmation": false
      },
      {
        "id": "16-크레미치즈롤-287",
        "name": "크레미치즈롤",
        "allergens": [
          "우유"
        ],
        "needsConfirmation": false
      },
      {
        "id": "16-참치치즈롤-288",
        "name": "참치치즈롤",
        "allergens": [
          "우유",
          "참치"
        ],
        "needsConfirmation": false
      },
      {
        "id": "16-새우치즈롤-289",
        "name": "새우치즈롤",
        "allergens": [
          "새우",
          "우유"
        ],
        "needsConfirmation": false
      },
      {
        "id": "16-콘치즈-290",
        "name": "콘치즈",
        "allergens": [
          "우유"
        ],
        "needsConfirmation": false
      },
      {
        "id": "16-감자말이새우튀김-291",
        "name": "감자말이새우튀김",
        "allergens": [
          "밀",
          "새우"
        ],
        "needsConfirmation": false
      },
      {
        "id": "16-새우튀김-292",
        "name": "새우튀김",
        "allergens": [
          "밀",
          "새우"
        ],
        "needsConfirmation": false
      },
      {
        "id": "16-대게다리-293",
        "name": "대게다리",
        "allergens": [
          "게"
        ],
        "needsConfirmation": false
      },
      {
        "id": "16-집게다리-294",
        "name": "집게다리",
        "allergens": [
          "게"
        ],
        "needsConfirmation": false
      },
      {
        "id": "16-오징어튀김-295",
        "name": "오징어튀김",
        "allergens": [
          "밀",
          "오징어"
        ],
        "needsConfirmation": false
      },
      {
        "id": "16-맨보샤-296",
        "name": "맨보샤",
        "allergens": [
          "새우"
        ],
        "needsConfirmation": false
      },
      {
        "id": "16-타코야끼-297",
        "name": "타코야끼",
        "allergens": [
          "문어"
        ],
        "needsConfirmation": false
      },
      {
        "id": "16-닭강정-298",
        "name": "닭강정",
        "allergens": [
          "닭고기",
          "밀"
        ],
        "needsConfirmation": false
      },
      {
        "id": "16-버팔로윙봉-299",
        "name": "버팔로윙봉",
        "allergens": [
          "닭고기",
          "밀"
        ],
        "needsConfirmation": false
      },
      {
        "id": "16-해쉬브라운-300",
        "name": "해쉬브라운",
        "allergens": [],
        "needsConfirmation": false
      },
      {
        "id": "16-메밀소바-301",
        "name": "메밀소바",
        "allergens": [
          "메밀"
        ],
        "needsConfirmation": false
      },
      {
        "id": "16-우동-302",
        "name": "우동",
        "allergens": [
          "밀"
        ],
        "needsConfirmation": false
      }
    ]
  },
  {
    "id": "17",
    "name": "전라도",
    "photo": "/restaurants/placeholder.jpg",
    "menus": [
      {
        "id": "17-갑오징어-회-303",
        "name": "갑오징어 회",
        "allergens": [
          "오징어"
        ],
        "needsConfirmation": false
      },
      {
        "id": "17-갑오징어-통찜-304",
        "name": "갑오징어 통찜",
        "allergens": [
          "오징어"
        ],
        "needsConfirmation": false
      },
      {
        "id": "17-탕탕이-305",
        "name": "탕탕이",
        "allergens": [],
        "needsConfirmation": false
      },
      {
        "id": "17-연포탕-306",
        "name": "연포탕",
        "allergens": [
          "조개류"
        ],
        "needsConfirmation": false
      },
      {
        "id": "17-낙지-숙회-307",
        "name": "낙지 숙회",
        "allergens": [
          "문어/낙지"
        ],
        "needsConfirmation": false
      },
      {
        "id": "17-소라-숙회-308",
        "name": "소라 숙회",
        "allergens": [
          "조개류"
        ],
        "needsConfirmation": false
      },
      {
        "id": "17-병어-회-309",
        "name": "병어 회",
        "allergens": [
          "병어"
        ],
        "needsConfirmation": false
      },
      {
        "id": "17-병어-조림-310",
        "name": "병어 조림",
        "allergens": [
          "병어"
        ],
        "needsConfirmation": false
      },
      {
        "id": "17-홍어-삼합-311",
        "name": "홍어 삼합",
        "allergens": [
          "홍어"
        ],
        "needsConfirmation": false
      },
      {
        "id": "17-김치-보쌈-312",
        "name": "김치 보쌈",
        "allergens": [
          "돼지고기"
        ],
        "needsConfirmation": false
      },
      {
        "id": "17-묵은지-수육-313",
        "name": "묵은지 수육",
        "allergens": [
          "돼지고기"
        ],
        "needsConfirmation": false
      },
      {
        "id": "17-조기-탕-314",
        "name": "조기 탕",
        "allergens": [
          "조기"
        ],
        "needsConfirmation": false
      },
      {
        "id": "17-육전-315",
        "name": "육전",
        "allergens": [
          "쇠고기"
        ],
        "needsConfirmation": false
      },
      {
        "id": "17-멍게-316",
        "name": "멍게",
        "allergens": [
          "게",
          "조개류"
        ],
        "needsConfirmation": false
      },
      {
        "id": "17-가리비탕-317",
        "name": "가리비탕",
        "allergens": [
          "조개류"
        ],
        "needsConfirmation": false
      },
      {
        "id": "17-생합탕-318",
        "name": "생합탕",
        "allergens": [
          "조개류"
        ],
        "needsConfirmation": false
      },
      {
        "id": "17-동태탕-319",
        "name": "동태탕",
        "allergens": [
          "동태"
        ],
        "needsConfirmation": false
      },
      {
        "id": "17-제육볶음-320",
        "name": "제육볶음",
        "allergens": [
          "돼지고기"
        ],
        "needsConfirmation": false
      },
      {
        "id": "17-황실이-짜박이-321",
        "name": "황실이 짜박이",
        "description": "황석어 조림(찌개보다 국물이 자작한 것)",
        "allergens": [],
        "needsConfirmation": false
      },
      {
        "id": "17-바지락탕-322",
        "name": "바지락탕",
        "allergens": [
          "조개류"
        ],
        "needsConfirmation": false
      }
    ]
  },
  {
    "id": "18",
    "name": "드들강장어",
    "photo": "/restaurants/placeholder.jpg",
    "menus": [
      {
        "id": "18-장어구이-323",
        "name": "장어구이",
        "allergens": [
          "장어"
        ],
        "needsConfirmation": false
      },
      {
        "id": "18-돼지갈비-324",
        "name": "돼지갈비",
        "allergens": [
          "돼지고기"
        ],
        "needsConfirmation": false
      },
      {
        "id": "18-장어덮밥-325",
        "name": "장어덮밥",
        "allergens": [
          "장어"
        ],
        "needsConfirmation": false
      },
      {
        "id": "18-장어탕-326",
        "name": "장어탕",
        "allergens": [
          "장어"
        ],
        "needsConfirmation": false
      },
      {
        "id": "18-바지락칼국수-327",
        "name": "바지락칼국수",
        "allergens": [
          "조개류"
        ],
        "needsConfirmation": false
      },
      {
        "id": "18-누룽지-328",
        "name": "누룽지",
        "allergens": [],
        "needsConfirmation": false
      }
    ]
  },
  {
    "id": "3",
    "name": "이화원",
    "photo": "/restaurants/placeholder.jpg",
    "menus": [
      {
        "id": "3-간소중새우-329",
        "name": "간소중새우",
        "allergens": [
          "대두",
          "새우"
        ],
        "needsConfirmation": false
      },
      {
        "id": "3-깐풍중새우-330",
        "name": "깐풍중새우",
        "allergens": [
          "밀",
          "새우"
        ],
        "needsConfirmation": false
      },
      {
        "id": "3-크림중새우-331",
        "name": "크림중새우",
        "allergens": [
          "새우",
          "우유"
        ],
        "needsConfirmation": false
      },
      {
        "id": "3-이화중새우-332",
        "name": "이화중새우",
        "description": "중국소스의 전통요리",
        "allergens": [
          "새우"
        ],
        "needsConfirmation": false
      },
      {
        "id": "3-모듬야채볶음-333",
        "name": "모듬야채볶음",
        "allergens": [],
        "needsConfirmation": false
      },
      {
        "id": "3-청경채-초고버섯-334",
        "name": "청경채 초고버섯",
        "allergens": [],
        "needsConfirmation": false
      },
      {
        "id": "3-자연송이안심-335",
        "name": "자연송이안심",
        "description": "자연산 송이버섯, 소고기 안심",
        "allergens": [
          "쇠고기"
        ],
        "needsConfirmation": false
      },
      {
        "id": "3-마파두부-336",
        "name": "마파두부",
        "allergens": [
          "대두"
        ],
        "needsConfirmation": false
      },
      {
        "id": "3-가상두부-337",
        "name": "가상두부",
        "description": "버섯야채, 두부",
        "allergens": [
          "대두"
        ],
        "needsConfirmation": false
      },
      {
        "id": "3-전가복-338",
        "name": "전가복",
        "allergens": [],
        "needsConfirmation": false
      },
      {
        "id": "3-류산슬-339",
        "name": "류산슬",
        "allergens": [],
        "needsConfirmation": false
      },
      {
        "id": "3-팔보채-340",
        "name": "팔보채",
        "allergens": [],
        "needsConfirmation": false
      },
      {
        "id": "3-삼선-샥스핀-341",
        "name": "삼선 샥스핀",
        "allergens": [],
        "needsConfirmation": false
      },
      {
        "id": "3-삼슬-샥스핀-342",
        "name": "삼슬 샥스핀",
        "allergens": [],
        "needsConfirmation": false
      },
      {
        "id": "3-자연송이-죽순-343",
        "name": "자연송이 죽순",
        "description": "자연산 송이와 발채",
        "allergens": [],
        "needsConfirmation": false
      },
      {
        "id": "3-어향동고-344",
        "name": "어향동고",
        "allergens": [],
        "needsConfirmation": false
      },
      {
        "id": "3-마라관자-345",
        "name": "마라관자",
        "allergens": [
          "대두",
          "조개류"
        ],
        "needsConfirmation": false
      },
      {
        "id": "3-xo홍소관자-346",
        "name": "XO홍소관자",
        "allergens": [
          "조개류"
        ],
        "needsConfirmation": false
      },
      {
        "id": "3-자연송이-전복-347",
        "name": "자연송이 전복",
        "allergens": [
          "조개류"
        ],
        "needsConfirmation": false
      },
      {
        "id": "3-쇠고기-안심-탕수육-348",
        "name": "쇠고기 안심 탕수육",
        "allergens": [
          "돼지고기",
          "밀",
          "쇠고기"
        ],
        "needsConfirmation": false
      },
      {
        "id": "3-동파육-349",
        "name": "동파육",
        "allergens": [
          "돼지고기"
        ],
        "needsConfirmation": false
      },
      {
        "id": "3-사천-탕수육-350",
        "name": "사천 탕수육",
        "allergens": [
          "돼지고기",
          "밀"
        ],
        "needsConfirmation": false
      },
      {
        "id": "3-전통-탕수육-351",
        "name": "전통 탕수육",
        "allergens": [
          "돼지고기",
          "밀"
        ],
        "needsConfirmation": false
      },
      {
        "id": "3-꿔바로우-찹쌀탕수육-352",
        "name": "꿔바로우 찹쌀탕수육",
        "allergens": [
          "대두",
          "돼지고기",
          "밀"
        ],
        "needsConfirmation": false
      },
      {
        "id": "3-고추잡채-353",
        "name": "고추잡채",
        "allergens": [],
        "needsConfirmation": false
      },
      {
        "id": "3-깐풍기-354",
        "name": "깐풍기",
        "allergens": [
          "닭고기",
          "밀"
        ],
        "needsConfirmation": false
      },
      {
        "id": "3-유린기-355",
        "name": "유린기",
        "allergens": [
          "닭고기",
          "밀"
        ],
        "needsConfirmation": false
      },
      {
        "id": "3-공보기정-356",
        "name": "공보기정",
        "allergens": [
          "닭고기"
        ],
        "needsConfirmation": false
      },
      {
        "id": "3-이화닭고기-357",
        "name": "이화닭고기",
        "description": "닭다리살, 야채버섯땅콩",
        "allergens": [
          "닭고기",
          "땅콩"
        ],
        "needsConfirmation": false
      },
      {
        "id": "3-이화원-탕수육-358",
        "name": "이화원 탕수육",
        "description": "중국소스의 닭고기 전통요리",
        "allergens": [
          "닭고기",
          "돼지고기",
          "밀"
        ],
        "needsConfirmation": false
      },
      {
        "id": "3-해물짬뽕-359",
        "name": "해물짬뽕",
        "allergens": [
          "밀"
        ],
        "needsConfirmation": false
      },
      {
        "id": "3-황제짬뽕-360",
        "name": "황제짬뽕",
        "allergens": [
          "밀"
        ],
        "needsConfirmation": false
      },
      {
        "id": "3-쟁반짜장면-361",
        "name": "쟁반짜장면",
        "allergens": [
          "밀"
        ],
        "needsConfirmation": false
      },
      {
        "id": "3-xo소스게살볶음밥-362",
        "name": "XO소스게살볶음밥",
        "allergens": [
          "게"
        ],
        "needsConfirmation": false
      },
      {
        "id": "3-이화원-짜장면-363",
        "name": "이화원 짜장면",
        "allergens": [
          "밀"
        ],
        "needsConfirmation": false
      },
      {
        "id": "3-해물짜장면-364",
        "name": "해물짜장면",
        "allergens": [
          "밀"
        ],
        "needsConfirmation": false
      },
      {
        "id": "3-해물짬뽕밥-365",
        "name": "해물짬뽕밥",
        "allergens": [
          "밀"
        ],
        "needsConfirmation": false
      },
      {
        "id": "3-잡채밥-366",
        "name": "잡채밥",
        "allergens": [],
        "needsConfirmation": false
      },
      {
        "id": "3-잡탕밥-367",
        "name": "잡탕밥",
        "allergens": [],
        "needsConfirmation": false
      },
      {
        "id": "3-물만두-368",
        "name": "물만두",
        "allergens": [
          "밀"
        ],
        "needsConfirmation": false
      },
      {
        "id": "3-사천탕면-369",
        "name": "사천탕면",
        "allergens": [
          "밀"
        ],
        "needsConfirmation": false
      }
    ]
  },
  {
    "id": "4",
    "name": "더하이난",
    "photo": "/restaurants/placeholder.jpg",
    "menus": [
      {
        "id": "4-유니짜장-370",
        "name": "유니짜장",
        "allergens": [
          "밀"
        ],
        "needsConfirmation": false
      },
      {
        "id": "4-짬뽕-371",
        "name": "짬뽕",
        "allergens": [
          "밀"
        ],
        "needsConfirmation": false
      },
      {
        "id": "4-얼큰짬뽕-372",
        "name": "얼큰짬뽕",
        "allergens": [
          "밀"
        ],
        "needsConfirmation": false
      },
      {
        "id": "4-간짜장-373",
        "name": "간짜장",
        "allergens": [
          "밀"
        ],
        "needsConfirmation": false
      },
      {
        "id": "4-우동-374",
        "name": "우동",
        "allergens": [
          "밀"
        ],
        "needsConfirmation": false
      },
      {
        "id": "4-울면-375",
        "name": "울면",
        "allergens": [
          "밀"
        ],
        "needsConfirmation": false
      },
      {
        "id": "4-삼선-간짜장-376",
        "name": "삼선 간짜장",
        "allergens": [
          "밀"
        ],
        "needsConfirmation": false
      },
      {
        "id": "4-삼선-짬뽕-377",
        "name": "삼선 짬뽕",
        "allergens": [
          "밀"
        ],
        "needsConfirmation": false
      },
      {
        "id": "4-삼선-고추짬뽕-378",
        "name": "삼선 고추짬뽕",
        "allergens": [
          "밀"
        ],
        "needsConfirmation": false
      },
      {
        "id": "4-삼선-우동-379",
        "name": "삼선 우동",
        "allergens": [
          "밀"
        ],
        "needsConfirmation": false
      },
      {
        "id": "4-삼선-울면-380",
        "name": "삼선 울면",
        "allergens": [
          "밀"
        ],
        "needsConfirmation": false
      },
      {
        "id": "4-차돌-짬뽕-381",
        "name": "차돌 짬뽕",
        "allergens": [
          "밀",
          "쇠고기"
        ],
        "needsConfirmation": false
      },
      {
        "id": "4-해물-볶음짜장-382",
        "name": "해물 볶음짜장",
        "allergens": [
          "밀"
        ],
        "needsConfirmation": false
      },
      {
        "id": "4-해물-볶음짬뽕-383",
        "name": "해물 볶음짬뽕",
        "allergens": [
          "밀"
        ],
        "needsConfirmation": false
      },
      {
        "id": "4-해물-쟁반짜장-384",
        "name": "해물 쟁반짜장",
        "allergens": [
          "밀"
        ],
        "needsConfirmation": false
      },
      {
        "id": "4-해물-쟁반짬뽕-385",
        "name": "해물 쟁반짬뽕",
        "allergens": [
          "밀"
        ],
        "needsConfirmation": false
      },
      {
        "id": "4-볶음밥-386",
        "name": "볶음밥",
        "allergens": [],
        "needsConfirmation": false
      },
      {
        "id": "4-짬뽕밥-387",
        "name": "짬뽕밥",
        "allergens": [
          "밀"
        ],
        "needsConfirmation": false
      },
      {
        "id": "4-짜장밥-388",
        "name": "짜장밥",
        "allergens": [
          "밀"
        ],
        "needsConfirmation": false
      },
      {
        "id": "4-잡채밥-389",
        "name": "잡채밥",
        "allergens": [],
        "needsConfirmation": false
      },
      {
        "id": "4-해물덮밥-390",
        "name": "해물덮밥",
        "allergens": [
          "새우"
        ],
        "needsConfirmation": false
      },
      {
        "id": "4-새우볶음밥-391",
        "name": "새우볶음밥",
        "allergens": [
          "새우"
        ],
        "needsConfirmation": false
      },
      {
        "id": "4-삼선볶음밥-392",
        "name": "삼선볶음밥",
        "allergens": [
          "쇠고기"
        ],
        "needsConfirmation": false
      },
      {
        "id": "4-삼선국밥-393",
        "name": "삼선국밥",
        "allergens": [
          "쇠고기"
        ],
        "needsConfirmation": false
      },
      {
        "id": "4-차돌국밥-394",
        "name": "차돌국밥",
        "allergens": [
          "쇠고기"
        ],
        "needsConfirmation": false
      },
      {
        "id": "4-잡탕밥-395",
        "name": "잡탕밥",
        "allergens": [],
        "needsConfirmation": false
      },
      {
        "id": "4-육개장-396",
        "name": "육개장",
        "allergens": [
          "쇠고기"
        ],
        "needsConfirmation": false
      },
      {
        "id": "4-군만두-397",
        "name": "군만두",
        "allergens": [
          "밀"
        ],
        "needsConfirmation": false
      },
      {
        "id": "4-짬짜면-398",
        "name": "짬짜면",
        "allergens": [
          "밀"
        ],
        "needsConfirmation": false
      },
      {
        "id": "4-볶짜면-399",
        "name": "볶짜면",
        "allergens": [
          "밀"
        ],
        "needsConfirmation": false
      },
      {
        "id": "4-탕짜면-400",
        "name": "탕짜면",
        "allergens": [
          "밀"
        ],
        "needsConfirmation": false
      },
      {
        "id": "4-탕볶면-401",
        "name": "탕볶면",
        "allergens": [
          "밀"
        ],
        "needsConfirmation": false
      },
      {
        "id": "4-찹쌀-탕수육-402",
        "name": "찹쌀 탕수육",
        "allergens": [
          "돼지고기",
          "밀"
        ],
        "needsConfirmation": false
      },
      {
        "id": "4-사천-탕수육-403",
        "name": "사천 탕수육",
        "allergens": [
          "돼지고기",
          "밀"
        ],
        "needsConfirmation": false
      },
      {
        "id": "4-칠리-탕수육-404",
        "name": "칠리 탕수육",
        "allergens": [
          "돼지고기",
          "밀"
        ],
        "needsConfirmation": false
      },
      {
        "id": "4-양장피-405",
        "name": "양장피",
        "allergens": [],
        "needsConfirmation": false
      },
      {
        "id": "4-팔보채-406",
        "name": "팔보채",
        "allergens": [],
        "needsConfirmation": false
      },
      {
        "id": "4-유산슬-407",
        "name": "유산슬",
        "allergens": [],
        "needsConfirmation": false
      },
      {
        "id": "4-깐풍기-408",
        "name": "깐풍기",
        "allergens": [
          "닭고기",
          "밀"
        ],
        "needsConfirmation": false
      },
      {
        "id": "4-깐풍새우-409",
        "name": "깐풍새우",
        "allergens": [
          "밀",
          "새우"
        ],
        "needsConfirmation": false
      },
      {
        "id": "4-칠리새우-410",
        "name": "칠리새우",
        "allergens": [
          "새우"
        ],
        "needsConfirmation": false
      },
      {
        "id": "4-고추잡채-411",
        "name": "고추잡채",
        "allergens": [],
        "needsConfirmation": false
      },
      {
        "id": "4-전가복-412",
        "name": "전가복",
        "allergens": [],
        "needsConfirmation": false
      }
    ]
  },
  {
    "id": "5",
    "name": "김치찜 참 잘하는 집",
    "photo": "/restaurants/placeholder.jpg",
    "menus": [
      {
        "id": "5-매콤달달양념제육볶음-413",
        "name": "매콤달달양념제육볶음",
        "allergens": [
          "돼지고기"
        ],
        "needsConfirmation": false
      },
      {
        "id": "5-짭조름한간장제육볶음-414",
        "name": "짭조름한간장제육볶음",
        "allergens": [
          "돼지고기"
        ],
        "needsConfirmation": false
      },
      {
        "id": "5-김치찌개-415",
        "name": "김치찌개",
        "allergens": [
          "돼지고기"
        ],
        "needsConfirmation": false
      },
      {
        "id": "5-삼겹김치찜-416",
        "name": "삼겹김치찜",
        "allergens": [
          "돼지고기"
        ],
        "needsConfirmation": false
      },
      {
        "id": "5-대패삼겹김치찜-417",
        "name": "대패삼겹김치찜",
        "allergens": [
          "돼지고기"
        ],
        "needsConfirmation": false
      },
      {
        "id": "5-우삼겹김치찜-418",
        "name": "우삼겹김치찜",
        "allergens": [
          "돼지고기",
          "쇠고기"
        ],
        "needsConfirmation": false
      },
      {
        "id": "5-스팸-리챔-김치찜-419",
        "name": "스팸(리챔)김치찜",
        "allergens": [
          "돼지고기"
        ],
        "needsConfirmation": false
      },
      {
        "id": "5-겉바속촉등심돈까스-420",
        "name": "겉바속촉등심돈까스",
        "allergens": [
          "밀",
          "쇠고기"
        ],
        "needsConfirmation": false
      },
      {
        "id": "5-진짜떡갈비-421",
        "name": "진짜떡갈비",
        "allergens": [
          "돼지고기",
          "쇠고기"
        ],
        "needsConfirmation": false
      },
      {
        "id": "5-두툼떡갈비-422",
        "name": "두툼떡갈비",
        "allergens": [
          "돼지고기",
          "쇠고기"
        ],
        "needsConfirmation": false
      },
      {
        "id": "5-버팔로윙-423",
        "name": "버팔로윙",
        "allergens": [
          "닭고기",
          "밀"
        ],
        "needsConfirmation": false
      },
      {
        "id": "5-버팔로봉-424",
        "name": "버팔로봉",
        "allergens": [
          "닭고기",
          "밀"
        ],
        "needsConfirmation": false
      },
      {
        "id": "5-치킨가라아게-425",
        "name": "치킨가라아게",
        "allergens": [
          "게",
          "닭고기",
          "밀"
        ],
        "needsConfirmation": false
      },
      {
        "id": "5-대왕소세지-426",
        "name": "대왕소세지",
        "allergens": [
          "돼지고기"
        ],
        "needsConfirmation": false
      },
      {
        "id": "5-한입미니핫도그-427",
        "name": "한입미니핫도그",
        "allergens": [
          "돼지고기",
          "밀"
        ],
        "needsConfirmation": false
      },
      {
        "id": "5-해쉬브라운-428",
        "name": "해쉬브라운",
        "allergens": [],
        "needsConfirmation": false
      },
      {
        "id": "5-케이준감자튀김-429",
        "name": "케이준감자튀김",
        "allergens": [
          "밀"
        ],
        "needsConfirmation": false
      },
      {
        "id": "5-쫀득쫀득치즈볼-430",
        "name": "쫀득쫀득치즈볼",
        "allergens": [
          "밀",
          "우유"
        ],
        "needsConfirmation": false
      },
      {
        "id": "5-새우튀김-431",
        "name": "새우튀김",
        "allergens": [
          "밀",
          "새우"
        ],
        "needsConfirmation": false
      },
      {
        "id": "5-피카츄돈가스-432",
        "name": "피카츄돈가스",
        "allergens": [
          "밀"
        ],
        "needsConfirmation": false
      },
      {
        "id": "5-맛살계란말이-433",
        "name": "맛살계란말이",
        "allergens": [
          "계란(난류)"
        ],
        "needsConfirmation": false
      },
      {
        "id": "5-메추리알-434",
        "name": "메추리알",
        "allergens": [
          "계란(난류)"
        ],
        "needsConfirmation": false
      },
      {
        "id": "5-특제고기튀김만두-435",
        "name": "특제고기튀김만두",
        "allergens": [
          "밀",
          "쇠고기"
        ],
        "needsConfirmation": true,
        "confirmationQuestion": "소가 돼지고기/쇠고기 중 어느 쪽인가요?"
      },
      {
        "id": "5-특제김치만두-436",
        "name": "특제김치만두",
        "allergens": [
          "밀",
          "쇠고기"
        ],
        "needsConfirmation": true,
        "confirmationQuestion": "김치만 들어가나요, 고기도 들어가나요?"
      }
    ]
  },
  {
    "id": "6",
    "name": "오빠통닭",
    "photo": "/restaurants/placeholder.jpg",
    "menus": [
      {
        "id": "6-옛날통닭-437",
        "name": "옛날통닭",
        "allergens": [
          "닭고기"
        ],
        "needsConfirmation": false
      },
      {
        "id": "6-옛날-양념-438",
        "name": "옛날 양념",
        "allergens": [
          "닭고기"
        ],
        "needsConfirmation": false
      },
      {
        "id": "6-옛날-반반-439",
        "name": "옛날 반반",
        "allergens": [
          "닭고기"
        ],
        "needsConfirmation": false
      },
      {
        "id": "6-옛날-간장-440",
        "name": "옛날 간장",
        "allergens": [
          "대두"
        ],
        "needsConfirmation": false
      },
      {
        "id": "6-유린기-통닭-441",
        "name": "유린기 통닭",
        "allergens": [
          "닭고기",
          "밀"
        ],
        "needsConfirmation": false
      },
      {
        "id": "6-매운-양념-통닭-442",
        "name": "매운 양념 통닭",
        "allergens": [
          "닭고기"
        ],
        "needsConfirmation": false
      },
      {
        "id": "6-옛날-순살-443",
        "name": "옛날 순살",
        "allergens": [
          "닭고기"
        ],
        "needsConfirmation": false
      },
      {
        "id": "6-옛날-순살-양념-444",
        "name": "옛날 순살 양념",
        "allergens": [
          "닭고기"
        ],
        "needsConfirmation": false
      },
      {
        "id": "6-옛날-순살-반반-445",
        "name": "옛날 순살 반반",
        "allergens": [
          "닭고기"
        ],
        "needsConfirmation": false
      },
      {
        "id": "6-옛날-순살-간장-446",
        "name": "옛날 순살 간장",
        "allergens": [
          "닭고기"
        ],
        "needsConfirmation": false
      },
      {
        "id": "6-순살-매운-양념-447",
        "name": "순살 매운 양념",
        "allergens": [
          "닭고기"
        ],
        "needsConfirmation": false
      },
      {
        "id": "6-똥집-448",
        "name": "똥집",
        "allergens": [
          "닭고기"
        ],
        "needsConfirmation": false
      },
      {
        "id": "6-고구마-튀김-449",
        "name": "고구마 튀김",
        "allergens": [
          "밀"
        ],
        "needsConfirmation": false
      },
      {
        "id": "6-양배추-샐러드-450",
        "name": "양배추 샐러드",
        "allergens": [],
        "needsConfirmation": false
      },
      {
        "id": "6-떡튀김-451",
        "name": "떡튀김",
        "allergens": [
          "밀"
        ],
        "needsConfirmation": false
      }
    ]
  },
  {
    "id": "19",
    "name": "태광갈비",
    "photo": "/restaurants/placeholder.jpg",
    "menus": [
      {
        "id": "19-마늘품은갈비-452",
        "name": "마늘품은갈비",
        "allergens": [
          "쇠고기"
        ],
        "needsConfirmation": false
      },
      {
        "id": "19-나주식갈비-453",
        "name": "나주식갈비",
        "allergens": [
          "쇠고기"
        ],
        "needsConfirmation": false
      },
      {
        "id": "19-푹-끊인-묵은지-갈비전골-공기밥포함-454",
        "name": "푹 끊인 묵은지 갈비전골(공기밥포함)",
        "allergens": [
          "쇠고기"
        ],
        "needsConfirmation": false
      },
      {
        "id": "19-쟁반냉면-455",
        "name": "쟁반냉면",
        "allergens": [
          "메밀",
          "밀"
        ],
        "needsConfirmation": false
      },
      {
        "id": "19-물냉면-456",
        "name": "물냉면",
        "allergens": [
          "메밀",
          "밀"
        ],
        "needsConfirmation": false
      },
      {
        "id": "19-비빔냉면-457",
        "name": "비빔냉면",
        "allergens": [
          "메밀",
          "밀"
        ],
        "needsConfirmation": false
      },
      {
        "id": "19-들깨-수제비-458",
        "name": "들깨 수제비",
        "allergens": [
          "들깨",
          "밀"
        ],
        "needsConfirmation": false
      },
      {
        "id": "19-폭탄-계란찜-459",
        "name": "폭탄 계란찜",
        "allergens": [
          "계란(난류)"
        ],
        "needsConfirmation": false
      }
    ]
  },
  {
    "id": "21",
    "name": "위도노",
    "photo": "/restaurants/placeholder.jpg",
    "menus": [
      {
        "id": "21-새우-게살-로제-파스타-460",
        "name": "새우 게살 로제 파스타",
        "allergens": [
          "게",
          "밀",
          "새우",
          "토마토"
        ],
        "needsConfirmation": false
      },
      {
        "id": "21-새우-게살-로제-리조또-461",
        "name": "새우 게살 로제 리조또",
        "allergens": [
          "게",
          "새우",
          "우유",
          "토마토"
        ],
        "needsConfirmation": false
      },
      {
        "id": "21-피스타치오-바질-페스토-까사레치아-462",
        "name": "피스타치오 바질 페스토 까사레치아",
        "allergens": [
          "밀",
          "피스타치오"
        ],
        "needsConfirmation": false
      },
      {
        "id": "21-라자냐-463",
        "name": "라자냐",
        "allergens": [
          "밀"
        ],
        "needsConfirmation": false
      },
      {
        "id": "21-돌문어-오일-파스타-464",
        "name": "돌문어 오일 파스타",
        "allergens": [
          "문어/낙지",
          "밀"
        ],
        "needsConfirmation": false
      },
      {
        "id": "21-안심-수비드-스테이크-465",
        "name": "안심 수비드 스테이크",
        "allergens": [
          "쇠고기"
        ],
        "needsConfirmation": false
      },
      {
        "id": "21-갈릭-잠봉피자-꿀-466",
        "name": "갈릭 잠봉피자+꿀",
        "allergens": [
          "닭고기",
          "돼지고기",
          "밀",
          "우유"
        ],
        "needsConfirmation": false
      },
      {
        "id": "21-수제-단호박-크림-뇨끼-467",
        "name": "수제 단호박 크림 뇨끼",
        "allergens": [
          "밀",
          "우유"
        ],
        "needsConfirmation": false
      },
      {
        "id": "21-수제-바질-크림-뇨끼-468",
        "name": "수제 바질 크림 뇨끼",
        "allergens": [
          "밀",
          "우유"
        ],
        "needsConfirmation": false
      },
      {
        "id": "21-버섯페스토-크림-파스타-469",
        "name": "버섯페스토 크림 파스타",
        "allergens": [
          "밀",
          "우유"
        ],
        "needsConfirmation": false
      },
      {
        "id": "21-리코타치즈-샐러드-470",
        "name": "리코타치즈 샐러드",
        "allergens": [
          "우유"
        ],
        "needsConfirmation": false
      },
      {
        "id": "21-한우-라구-파스타-471",
        "name": "한우 라구 파스타",
        "allergens": [
          "밀",
          "쇠고기"
        ],
        "needsConfirmation": false
      },
      {
        "id": "21-전복-파스타-472",
        "name": "전복 파스타",
        "allergens": [
          "밀",
          "조개류"
        ],
        "needsConfirmation": false
      },
      {
        "id": "21-앤쵸비-오일-파스타-473",
        "name": "앤쵸비 오일 파스타",
        "allergens": [
          "밀"
        ],
        "needsConfirmation": false
      },
      {
        "id": "21-새우-베이컨-크림-파스타-474",
        "name": "새우 베이컨 크림 파스타",
        "allergens": [
          "돼지고기",
          "밀",
          "새우",
          "우유"
        ],
        "needsConfirmation": false
      },
      {
        "id": "21-빼쉐-475",
        "name": "빼쉐",
        "allergens": [
          "새우"
        ],
        "needsConfirmation": true,
        "confirmationQuestion": "어떤 음식인가요? (이탈리안 생선 요리?)"
      },
      {
        "id": "21-포모도로-476",
        "name": "포모도로",
        "allergens": [
          "토마토"
        ],
        "needsConfirmation": false
      },
      {
        "id": "21-전복리조또-477",
        "name": "전복리조또",
        "allergens": [
          "우유",
          "조개류"
        ],
        "needsConfirmation": false
      },
      {
        "id": "21-버섯페스토-크림-리조또-478",
        "name": "버섯페스토 크림 리조또",
        "allergens": [
          "우유"
        ],
        "needsConfirmation": false
      },
      {
        "id": "21-만조-크림-리조또-479",
        "name": "만조 크림 리조또",
        "description": "고기,버섯,소고기, 마늘, 양파 등",
        "allergens": [
          "쇠고기",
          "우유"
        ],
        "needsConfirmation": false
      },
      {
        "id": "21-안심-찹스테이크-480",
        "name": "안심 찹스테이크",
        "allergens": [
          "쇠고기"
        ],
        "needsConfirmation": false
      },
      {
        "id": "21-페퍼로니-피자-481",
        "name": "페퍼로니 피자",
        "allergens": [
          "밀",
          "우유"
        ],
        "needsConfirmation": false
      },
      {
        "id": "21-마르게리따-482",
        "name": "마르게리따",
        "allergens": [
          "토마토"
        ],
        "needsConfirmation": false
      },
      {
        "id": "21-고르곤졸라-꿀-483",
        "name": "고르곤졸라+꿀",
        "allergens": [
          "우유"
        ],
        "needsConfirmation": false
      },
      {
        "id": "21-감바스-바게트빵-484",
        "name": "감바스+바게트빵",
        "allergens": [
          "밀",
          "새우"
        ],
        "needsConfirmation": false
      },
      {
        "id": "21-브리치즈-구이-크래커-485",
        "name": "브리치즈 구이&크래커",
        "allergens": [
          "우유"
        ],
        "needsConfirmation": false
      }
    ]
  },
  {
    "id": "20",
    "name": "테네오",
    "photo": "/restaurants/placeholder.jpg",
    "menus": [
      {
        "id": "20-관자구이-486",
        "name": "관자구이",
        "allergens": [
          "조개류"
        ],
        "needsConfirmation": false
      },
      {
        "id": "20-농어촌-샐러드-487",
        "name": "농어촌 샐러드",
        "allergens": [
          "농어"
        ],
        "needsConfirmation": false
      },
      {
        "id": "20-부라타치즈-샤워도우-브레드-488",
        "name": "부라타치즈&샤워도우 브레드",
        "description": "보리쌀, 채소, 연어",
        "allergens": [
          "밀",
          "연어",
          "우유"
        ],
        "needsConfirmation": false
      },
      {
        "id": "20-한우-육회-타르타르-489",
        "name": "한우 육회 타르타르",
        "allergens": [
          "쇠고기"
        ],
        "needsConfirmation": false
      },
      {
        "id": "20-등심-스테이크-490",
        "name": "등심 스테이크",
        "allergens": [
          "쇠고기"
        ],
        "needsConfirmation": false
      },
      {
        "id": "20-콰트로-포르마지-491",
        "name": "콰트로 포르마지",
        "description": "4가지 치즈 피자",
        "allergens": [
          "밀",
          "우유"
        ],
        "needsConfirmation": false
      },
      {
        "id": "20-부라타-프로슈토-샐러드피자-492",
        "name": "부라타 프로슈토 샐러드피자",
        "description": "루꼴라, 파인애플 드레싱",
        "allergens": [
          "돼지고기",
          "밀",
          "우유"
        ],
        "needsConfirmation": false
      },
      {
        "id": "20-안심-크림-리조또-493",
        "name": "안심 크림 리조또",
        "allergens": [
          "쇠고기",
          "우유"
        ],
        "needsConfirmation": false
      },
      {
        "id": "20-에그-새우-라이스-494",
        "name": "에그 새우 라이스",
        "allergens": [
          "계란(난류)",
          "새우"
        ],
        "needsConfirmation": false
      },
      {
        "id": "20-앤쵸비-쭈꾸미-오일-파스타-495",
        "name": "앤쵸비 쭈꾸미 오일 파스타",
        "allergens": [
          "문어/낙지",
          "밀"
        ],
        "needsConfirmation": false
      },
      {
        "id": "20-명란-크림-파스타-496",
        "name": "명란 크림 파스타",
        "allergens": [
          "명란(어란)",
          "밀",
          "우유"
        ],
        "needsConfirmation": false
      },
      {
        "id": "20-뇨끼-497",
        "name": "뇨끼",
        "description": "달걀, 치즈",
        "allergens": [
          "밀",
          "우유"
        ],
        "needsConfirmation": false
      },
      {
        "id": "20-감자로제-파스타-498",
        "name": "감자로제 파스타",
        "allergens": [
          "밀",
          "우유",
          "토마토"
        ],
        "needsConfirmation": false
      },
      {
        "id": "20-화이트라구-파스타-499",
        "name": "화이트라구 파스타",
        "description": "다진 돼지고기, 다진 소고기",
        "allergens": [
          "돼지고기",
          "밀",
          "쇠고기"
        ],
        "needsConfirmation": false
      },
      {
        "id": "20-웨지감자-스위트-포테이토-500",
        "name": "웨지감자&스위트 포테이토",
        "allergens": [],
        "needsConfirmation": false
      }
    ]
  },
  {
    "id": "22",
    "name": "정동",
    "photo": "/restaurants/placeholder.jpg",
    "menus": [
      {
        "id": "22-히나야마-냉우동-501",
        "name": "히나야마 냉우동",
        "allergens": [
          "밀"
        ],
        "needsConfirmation": false
      },
      {
        "id": "22-숯불-규카츠-502",
        "name": "숯불 규카츠",
        "allergens": [
          "밀",
          "쇠고기"
        ],
        "needsConfirmation": false
      },
      {
        "id": "22-숯불-모듬카츠-503",
        "name": "숯불 모듬카츠",
        "allergens": [
          "밀"
        ],
        "needsConfirmation": false
      },
      {
        "id": "22-정동-치즈카츠-504",
        "name": "정동 치즈카츠",
        "allergens": [
          "밀",
          "우유"
        ],
        "needsConfirmation": false
      },
      {
        "id": "22-뜨끈꼬꼬우동-505",
        "name": "뜨끈꼬꼬우동",
        "allergens": [
          "밀"
        ],
        "needsConfirmation": false
      },
      {
        "id": "22-백미-냉우동-506",
        "name": "백미 냉우동",
        "allergens": [
          "밀"
        ],
        "needsConfirmation": false
      },
      {
        "id": "22-온우동-507",
        "name": "온우동",
        "allergens": [
          "밀"
        ],
        "needsConfirmation": false
      },
      {
        "id": "22-정동-마제소바-508",
        "name": "정동 마제소바",
        "allergens": [
          "밀"
        ],
        "needsConfirmation": false
      },
      {
        "id": "22-정동-마제덮밥-509",
        "name": "정동 마제덮밥",
        "allergens": [
          "밀"
        ],
        "needsConfirmation": false
      },
      {
        "id": "22-멘치-카레덮밥-510",
        "name": "멘치 카레덮밥",
        "allergens": [
          "밀"
        ],
        "needsConfirmation": false
      },
      {
        "id": "22-숯불-로스카츠-511",
        "name": "숯불 로스카츠",
        "allergens": [
          "밀"
        ],
        "needsConfirmation": false
      },
      {
        "id": "22-숯불-히레카츠-512",
        "name": "숯불 히레카츠",
        "allergens": [
          "밀"
        ],
        "needsConfirmation": false
      },
      {
        "id": "22-정동-경양식-513",
        "name": "정동 경양식",
        "allergens": [
          "밀"
        ],
        "needsConfirmation": false
      },
      {
        "id": "22-카레-경양식-514",
        "name": "카레 경양식",
        "allergens": [
          "밀"
        ],
        "needsConfirmation": false
      },
      {
        "id": "22-정동-멘치카츠-515",
        "name": "정동 멘치카츠",
        "allergens": [
          "밀"
        ],
        "needsConfirmation": false
      },
      {
        "id": "22-온센타마고-516",
        "name": "온센타마고",
        "allergens": [
          "계란(난류)"
        ],
        "needsConfirmation": false
      },
      {
        "id": "22-카레-517",
        "name": "카레",
        "description": "땅콩",
        "allergens": [
          "땅콩",
          "밀"
        ],
        "needsConfirmation": false
      },
      {
        "id": "22-민트유자-토마토-518",
        "name": "민트유자 토마토",
        "allergens": [
          "토마토"
        ],
        "needsConfirmation": false
      },
      {
        "id": "22-로투스-우유푸딩-519",
        "name": "로투스 우유푸딩",
        "allergens": [
          "우유"
        ],
        "needsConfirmation": false
      }
    ]
  },
  {
    "id": "23",
    "name": "한양닭갈비",
    "photo": "/restaurants/placeholder.jpg",
    "menus": [
      {
        "id": "23-뼈없는-닭갈비-520",
        "name": "뼈없는 닭갈비",
        "allergens": [
          "닭고기",
          "쇠고기"
        ],
        "needsConfirmation": false
      },
      {
        "id": "23-뼈없는-치즈-닭갈비-521",
        "name": "뼈없는 치즈 닭갈비",
        "allergens": [
          "닭고기",
          "쇠고기",
          "우유"
        ],
        "needsConfirmation": false
      },
      {
        "id": "23-날치알볶음밥-닭갈비-522",
        "name": "날치알볶음밥 (닭갈비)",
        "allergens": [
          "날치알",
          "닭고기",
          "쇠고기"
        ],
        "needsConfirmation": false
      },
      {
        "id": "23-한양볶음밥-523",
        "name": "한양볶음밥",
        "description": "기본 볶음밥",
        "allergens": [
          "닭고기"
        ],
        "needsConfirmation": false
      }
    ]
  },
  {
    "id": "24",
    "name": "미미아구찜",
    "photo": "/restaurants/placeholder.jpg",
    "menus": [
      {
        "id": "24-아구찜-524",
        "name": "아구찜",
        "allergens": [
          "아구"
        ],
        "needsConfirmation": false
      },
      {
        "id": "24-어린이-직화-짜장밥-525",
        "name": "어린이 직화 짜장밥",
        "allergens": [
          "밀"
        ],
        "needsConfirmation": false
      },
      {
        "id": "24-알한접시-526",
        "name": "알한접시",
        "allergens": [],
        "needsConfirmation": false
      },
      {
        "id": "24-곤이한접시-527",
        "name": "곤이한접시",
        "allergens": [
          "어란/곤이"
        ],
        "needsConfirmation": false
      },
      {
        "id": "24-날치알볶음밥-아구찜-528",
        "name": "날치알볶음밥 (아구찜)",
        "allergens": [
          "날치알",
          "아구"
        ],
        "needsConfirmation": false
      },
      {
        "id": "24-치즈-볶음밥-아구찜-529",
        "name": "치즈 볶음밥 (아구찜)",
        "allergens": [
          "아구",
          "우유"
        ],
        "needsConfirmation": false
      }
    ]
  }
];
