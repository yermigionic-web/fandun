import type { HunterId } from "@/types";

export type CommercialThemeId =
  | "chanel"
  | "fitness"
  | "soju"
  | "outdoor"
  | "insurance"
  | "bargain"
  | "government"
  | "rolex"
  | "pocari";

export type CommercialComment = {
  id: string;
  nickname: string;
  timeLabel: string;
  minutesAgo: number;
  likes: number;
  body: string;
};

export type CommercialCampaign = {
  hunterId: HunterId;
  image: string;
  previewTitle: string;
  previewDesc: string;
  cfTitle: string;
  brandTag: string;
  mockup: {
    url: string;
    theme: CommercialThemeId;
    header: string;
    headline: string;
    subcopy: string;
    ctaText: string;
    ctaToast: string;
  };
  comments: CommercialComment[];
};

function comments(
  hunterId: HunterId,
  rows: Array<[nickname: string, timeLabel: string, minutesAgo: number, likes: number, body: string]>,
): CommercialComment[] {
  return rows.map(([nickname, timeLabel, minutesAgo, likes, body], index) => ({
    id: `${hunterId}-${index + 1}`,
    nickname,
    timeLabel,
    minutesAgo,
    likes,
    body,
  }));
}

export const commercialCampaigns: CommercialCampaign[] = [
  {
    hunterId: "haesol",
    image: "haesol-commercial.png",
    previewTitle: "CHANEL N°5 & HIGH JEWELRY",
    previewDesc:
      "글로벌 하우스 샤넬의 2040 홀리데이 캠페인 메인 비주얼. \"궤도를 바꾸는 건, 단 한 방울의 잔향.\" 공개 직후 명동·강남 전광판 앞 인파가 몰려 관할 구청에서 통행 주의 문자를 발송했다.",
    cfTitle: "[CHANEL] N°5 × Kwak Haesol — Gravity Bends to Her (Director's Cut 60s)",
    brandTag: "CHANEL",
    mockup: {
      url: "https://www.chanel.com/kr/fragrance/n5-haesol",
      theme: "chanel",
      header: "CHANEL",
      headline: "N°5 L'EAU — LIMITED EDITION",
      subcopy: "S급 헌터 곽해솔이 선택한 단 하나의 궤도. 지금 부티크에서 시향을 예약하세요.",
      ctaText: "부티크 시향 예약하기",
      ctaToast: "현재 전 매장 예약이 마감되었습니다. (대기 인원: 14,209명)",
    },
    comments: comments("haesol", [
      ["궤도이탈방지위원회", "12분 전", 12, 1482, "명동 신세계 전광판에서 이거 나올 때마다 횡단보도 신호 바뀌어도 못건너는중 ㅠ 얼굴이 재난이다"],
      ["세온주주", "34분 전", 34, 934, "언니 라방할 때는 집 택배 박스도 안 뜯고 굴러다니면서... 언니..."],
      ["햇깅이단", "1시간 전", 60, 712, "저 목걸이 가격 검색해 봤다가 조용히 창 닫고 향수 샘플만 신청함… 해솔아 언니가 미안해"],
      ["provemakers", "2시간 전", 120, 455, "백화점 가서 시향해 봤는데 잔향 미쳤음. 뿌리면 왠지 나도 궤도 조작해서 리모컨 집어올 수 있을 것 같은 기분"],
      ["광고업계종사자", "3시간 전", 180, 389, "샤넬 본사 디렉터가 곽해솔 영상 보자마자 \"정지컷보다 움직일 때가 미쳤다\"면서 60초 필름으로 급선회했다는 썰 진짜임??"],
      ["집게핀곽해솔", "5시간 전", 300, 290, "화보 찍고 퇴근하자마자 차에서 머리 집게핀 꽂고 잤을 거 생각하니까 너무ㄱㅇㅇ 안되겠다... 솔이 하이라이트모음집 보러간다"],
    ]),
  },
  {
    hunterId: "dan",
    image: "dan-commercial.png",
    previewTitle: "GET POWER! PRO SERIES",
    previewDesc:
      "글로벌 스포츠 뉴트리션 브랜드 'PostPower'의 프리미엄 프로틴 캠페인. 원래 시안 문구는 \"한계를 뛰어넘는 정신력\"이었으나, 본인이 \"정신력으로 근육을 어떻게 키우냐\"라며 촬영 당일 카피를 반려했다.",
    cfTitle: "[postpower] GET POWER! — 류단 (30s)",
    brandTag: "PostPower",
    mockup: {
      url: "https://www.postpower-nutrition.com/pro/taerimevent",
      theme: "fitness",
      header: "PostPower OFFICIAL",
      headline: "WHEY ISOLATE — RYU DAN EDITION (기본 / 초코)",
      subcopy: "1회 제공량 단백질 32g · 당류 0g. 15년 실전 데이터가 증명한 회복 솔루션.",
      ctaText: "정기배송 시작하기 (2kg)",
      ctaToast: "류단 팀장님 권장 섭취량: 운동 직후 1스쿱. 무리한 증량은 권장하지 않습니다.",
    },
    comments: comments("dan", [
      ["헬스장유령회원", "8분 전", 8, 1204, "헬스장 러닝머신 앞에 이거 틀어놓으니까 걸으면서 쉴 수가 없네… 팀장님 죄송합니다 한 세트 더 할게요"],
      ["도베르만타투숭배자", "29분 전", 29, 876, "광고주 진짜 배운 변태임. 땀방울이랑 팔뚝 흉터, 어깨 타투 잡는 앵글 ㅅㅂ"],
      ["성수동빵순이", "1시간 전", 60, 643, "저렇게 하드코어하게 프로틴 광고 찍고 퇴근길에 동네 빵집 갔다는 썰 ㅈㅂ..."],
      ["태림신입", "2시간 전", 120, 510, "팀장님 광고 찍고 오시더니 \"식단 계산해서 먹으면 크림빵도 괜찮다\"고 하셔서 체육관 뒤집어짐"],
      ["막대는조상님이들", "4시간 전", 240, 322, "비하인드 너무 류단다워서 신뢰도 200% 상승하네요. 바로 4통 구매합니다"],
      ["단단이", "6시간 전", 360, 215, "쉐이커 통을 저렇게 치명적으로 쥐는 사람이 어딨어… 나도 저 쉐이커 사면 팔뚝 갈라지나요"],
    ]),
  },
  {
    hunterId: "sora",
    image: "sora-commercial.png",
    previewTitle: "여수 밤바다를, 한 방울",
    previewDesc:
      "남해안 지역 주류 브랜드 '여수밤바다'의 2040 리뉴얼 광고. \"서울 물 말고, 진짜 바다 한 잔.\" 촬영 내내 대본에 있던 애교 멘트를 전부 삭제하고 특유의 무표정으로 밀어붙였는데 오히려 매출이 3배 뛰었다.",
    cfTitle: "[여수밤바다] 밤바다 그대로 담은 한 방울 — 황보소라 편 (15s)",
    brandTag: "여수밤바다",
    mockup: {
      url: "https://www.nightyeosu-soju.co.kr/sora",
      theme: "soju",
      header: "한 방울 · 餘水",
      headline: "여수 밤바다를 단 한 방울에 담다 (16.5%)",
      subcopy: "시끄러운 회식은 사양합니다! 혼자 마셔도, 둘이 마셔도 깔끔한 남해안 암반수.",
      ctaText: "내 주변 판매처 찾기 (성인인증)",
      ctaToast: "서울 지역 편의점은 현재 품절이 잦습니다. 여수 직송 물량 입고 예정!",
    },
    comments: comments("sora", [
      ["소라게1호", "15분 전", 15, 1115, "동네 포차 벽에 붙은 소라 포스터 몰래 떼어가려다 사장님한테 등짝 맞음ㅋㅋㅋ 제발 굿즈로 팔아주세요ㅠㅠ"],
      ["골목유턴", "41분 전", 41, 842, "광고 15초 내내 아무 말 없다가 마지막에 딱 한 마디 \"마실 거면 마시든가\" 하고 끝나는 게 너무 황보소라답지않아? 제발"],
      ["돌산갓김치", "1시간 전", 60, 609, "여수 출신이라고 지역 소주 모델까지 꿰찬 거 개웃기네ㅋㅋㅋ 여수야호"],
      ["probartender", "2시간 전", 120, 418, "회식 싫어하는 헌터가 찍은 소주 광고라 그런지 이상하게 혼술해야 할 느낌"],
      ["서울상경민", "3시간 전", 180, 277, "마케팅팀이 사투리 담고 싶다고 인터뷰한 거 너무... 마 이게 가오아이가"],
      ["greenerybee", "5시간 전", 300, 198, "저 셔츠 핏 뭐야…?? ㅈㅉㅇㅇ?? 술병 초록색이라 초록소라랑 깔맞춤된 거 미쳤네"],
    ]),
  },
  {
    hunterId: "miro",
    image: "miro-commercial.png",
    previewTitle: "PATHFINDER PRO 2",
    previewDesc:
      "전문 탐색·생존 아웃도어 브랜드 'PATHFINDER'의 2세대 기어 론칭 포스터. 평소엔 카페 주문도 버거워하는 본인이지만, 현장용 랜턴과 나침반을 쥐여주자 3컷 만에 완벽한 A컷이 나왔다.",
    cfTitle: "[PATHFINDER PRO 2] 어둠 속에서도 길은 사라지지 않는다 — 정미로 편 (30s)",
    brandTag: "PATHFINDER",
    mockup: {
      url: "https://www.pathfinder-gear.com/pro2",
      theme: "outdoor",
      header: "PATHFINDER : TACTICAL OUTDOOR",
      headline: "PRO 2 SERIES — ALL-WEATHER LANTERN & SHELL",
      subcopy: "방수 등급 IP68 · 최대 72시간 연속 점등. 프리랜서 탐색 전문 헌터 정미로 실전 검증 완료.",
      ctaText: "장비 상세 스펙 및 구매",
      ctaToast: "정미로 헌터 코멘트: \"배터리 잔량 표시등이 직관적이라… 아, 네. 좋습니다.\"",
    },
    comments: comments("miro", [
      ["출구확인완료", "20분 전", 20, 980, "미로냥이 뭐야?? 고어텍스 입고 랜턴 드니까 갑자기 생존 전문가 포스 미쳤음;;"],
      ["등산가이 Youtube", "55분 전", 55, 731, "실제 탐색 헌터가 모델이라길래 반신반의하며 샀는데 저 랜턴이랑 나침반 진짜 실전용임. 바로 품절 엔딩ㅋㅋㅋ"],
      ["스튜디오알바생입니", "1시간 전", 60, 612, "믿을 사람만 믿으세요. 근데 헌터님 촬영장 들어오자마자 스태프한테 비상구 통로 박스 치워주세요 하시고는 촬영 끝나자마자 다시 개미 목소리로 인사하고 가셨습니다ㅋㅋㅋ"],
      ["은테안경단", "3시간 전", 180, 405, "눈밑점이랑 은테안경에 랜턴 불빛 비치는 거 진심으로 영화 포스터 같음. 스릴러 주연해도 되겠다"],
      ["31시간", "4시간 전", 240, 340, "어둠 속에서 길 안 잃게 지켜줄 것 같은 저 눈빛… 미로 님 믿고 이번 주말 지리산 종주 갑니다"],
      ["내향인연대", "6시간 전", 360, 184, "광고주한테 \"대사 없어도 되나요?\" 세 번 물어보고 계약했다는 거 너무 귀엽고 공감되ㅠ 아기야..."],
    ]),
  },
  {
    hunterId: "yeoreum",
    image: "yeoreum-commercial.png",
    previewTitle: "한결손해보험 — 게이트가 닫힌 뒤에도",
    previewDesc:
      "한결손해보험 특수재해보상팀 사내 모델 발탁 지면 광고. 외부 연예인 섭외 예산을 아끼기 위해 직접 등판했으며, 촬영 중에도 소품용 태블릿으로 실제 밀린 손해사정 결재를 처리했다.",
    cfTitle: "[한결손해보험] 게이트가 닫힌 뒤에도, 당신의 일상은 한결같이 (Full Ver. 30s)",
    brandTag: "한결손해보험",
    mockup: {
      url: "https://www.hankyul-ins.co.kr/special-disaster",
      theme: "insurance",
      header: "한결손해보험",
      headline: "특수재해·레이드 파손 보상, 한결같이 정확하게",
      subcopy: "구두 합의는 보상되지 않습니다. 영수증과 회의록만 챙기시면 나머지는 한결이 책임집니다.",
      ctaText: "내 보험료 1분 만에 조회하기",
      ctaToast: "차여름 과장 안내: 영수증 분실 시 청구 반려될 수 있으니 미리 촬영해 두세요.",
    },
    comments: comments("yeoreum", [
      ["엄마가바꿈", "5분 전", 5, 1320, "우리 엄마 이거 보고 진짜로 한결손보 특수재해 특약 갈아탐ㅋㅋㅋ 과장님 영업력 실화냐"],
      ["영수증분실범", "22분 전", 22, 915, "솔직히 저 미소 보고 믿고 가입했다가 영수증 누락해서 전화로 차분하게 혼나고 싶음"],
      ["세온재무팀", "1시간 전", 60, 788, "세온 애들이 때려 부순 건물 보상금 처리하느라 맨날 야근하시면서 광고에선 저렇게 평온하게 웃으시네… 보너스 두둑히 받으셨길"],
      ["직장인A", "2시간 전", 120, 504, "외부 모델료 아껴서 사내 모델로 찍고 그 예산 팀 회식비로 돌리셨다는 게 진짜 참된 과장님"],
      ["안경코찡긋", "3시간 전", 180, 376, "저 태블릿 화면 확대해 보니까 진짜로 엑셀 손해율 시트 띄워놓고 찍으신 거 아님?ㅋㅋㅋ"],
      ["연말정산난민", "5시간 전", 300, 241, "과장님 저도 헌터인데 연말정산 좀 봐주시면 안 될까요… 아 안 되죠 죄송합니다"],
    ]),
  },
  {
    hunterId: "bok",
    image: "bok-commercial.png",
    previewTitle: "안 아까운 갓성비 리퍼비시몰!",
    previewDesc:
      "용산 중고·리퍼 장비 전문 커머스 '리퍼비시몰'의 전속 모델 포스터. \"F급도 내돈내산!\" 모델료의 절반을 현금 대신 A급 리퍼 전동드릴과 방진복 세트로 수령해 광고주가 감동했다는 후문.",
    cfTitle: "[리퍼비시몰!] 안 아까운 갓성비! 복이도 쓰는 튼튼한 중고 장비! (B급 감성 15s)",
    brandTag: "리퍼비시몰!",
    mockup: {
      url: "https://www.refurbish-mall.co.kr/event/bok-pick",
      theme: "bargain",
      header: "★리퍼비시몰!★ 용산 직송",
      headline: "[박복 강력추천] 깨져도 안 아까운 갓성비 전동드릴 79% 초특가!!",
      subcopy: "생활 기스 있음 / 작동 100% 정상 / 단순 변심 반품 불가 (F급 헌터 인증 완료)",
      ctaText: "⚡ 지금 바로 19,900원 줍줍하기!",
      ctaToast: "장바구니에 담겼습니다! 복이 팁: 여분 배터리도 같이 사야 던전에서 안 꺼져요!",
    },
    comments: comments("bok", [
      ["복덩이단", "3분 전", 3, 1650, "다른 애들은 샤넬 롤렉스 포카리 찍는데 우리 복이 혼자 형광 조끼 입고 전동드릴 들고 따봉 날리는 거 왜 이렇게 짠하고 귀엽냐ㅋㅋㅋ"],
      ["수능금지곡피해자", "18분 전", 18, 1102, "중독성 미친 CM송 때문에 머릿속에서 안 떠남. \"깨져도! 또산다! 리퍼비시몰!\""],
      ["용산호갱", "47분 전", 47, 894, "광고 보고 낚여서 저 드릴 샀는데 나사 세 개 박고 연기 남… 근데 복이 웃는 얼굴 보니까 환불 못 하겠다"],
      ["boogieonandon", "1시간 전", 60, 560, "볼에 알록달록한 반창고 붙이고 윗니 보이게 웃는 거 진짜 햇살 그 자체네ㅋㅋㅋ"],
      ["안전수칙오타쿠", "2시간 전", 120, 412, "모델료 절반 장비로 받아갔다는 썰 듣고 눈물 찔끔 남. 리퍼비시몰 사장님 복이한테 정품 하나만 챙겨주세요"],
      ["natural9983", "4시간 전", 240, 288, "솔직히 신입 헌터들 장비 맞출 때 리퍼비시몰 박복 추천템 리스트 보고 사면 본전은 뽑음"],
    ]),
  },
  {
    hunterId: "minwon",
    image: "minwon-commercial.png",
    previewTitle: "국가재난대응청 — 안전선을 지킵시다",
    previewDesc:
      "국가재난대응청(NDRA) 대국민 재난 대피 캠페인 공식 포스터. 게이트 현장에서 스마트폰으로 촬영하며 통제선을 넘는 시민들에게 경각심을 주기 위해 제작됐으며, 전국 지하철 역사에 부착됐다.",
    cfTitle: "[국가재난대응청] 한정선보다 안전선 — 대국민 재난 대피 캠페인 (15s)",
    brandTag: "NDRA",
    mockup: {
      url: "https://www.ndra.go.kr/campaign/safety-line",
      theme: "government",
      header: "대한민국 국가재난대응청 (NDRA)",
      headline: "[공익캠페인] 한정선보다 안전선 — 촬영을 멈추고 대피하십시오",
      subcopy: "재난 현장 통제 불응 및 무단 촬영 시 관련 법령에 의거 과태료가 부과될 수 있습니다.",
      ctaText: "비상 대피 매뉴얼 PDF 열람",
      ctaToast: "강민원 현장통제관: \"매뉴얼 읽으셨으면 지금 바로 안전선 뒤로 한 발짝, 감사합니다.\"",
    },
    comments: comments("minwon", [
      ["여성유정", "9분 전", 9, 1890, "아 지하철 환승 통로에 이거 대문짝만하게 붙어있는데 눈 마주치자마자 튀어야될거같음"],
      ["공익광고최고존엄", "31분 전", 31, 1240, "눈빛이 너무 매서워서 폰 카메라 켜면 당장 수갑 찰 것 같음ㅋㅋㅋ 효과 1000% 확실하네"],
      ["공무원동기", "1시간 전", 60, 910, "\"한정선보다 안전선\" 카피 쓴 홍보팀 나와서 손맞고들어가세요. 근데 민원 님 추가수당은 받으셨나요 아니면 그냥 공무로 퉁쳤나요"],
      ["minwonhunterS2", "2시간 전", 120, 677, "정복 각 잡힌 거랑 흰 장갑 끼고 정지 손짓하는 거 왜 이렇게 멋있냐… 세금 낼 맛 난다ㅠ"],
      ["규규갸", "3시간 전", 180, 432, "게이트 터졌을 때 민원 님이 소리 지르니까 틱톡 찍던 애들 다 폰 집어넣고 3초 만에 대피함"],
      ["homeprotector", "5시간 전", 300, 315, "헌터님들 팬서비스는 나중에 하시고 일단 통제관님 말씀 좀 들으세요ㅋㅋㅋ"],
    ]),
  },
  {
    hunterId: "nagyeong",
    image: "nakyung-commercial.png",
    previewTitle: "ROLEX — Who controls Time?",
    previewDesc:
      "스위스 하이엔드 워치 브랜드 롤렉스의 글로벌 리더십 캠페인. 각성자 일색인 헌터 업계 광고판에서 비각성자 전략 실장이 단독 앰버서더로 발탁되며 경제지와 팬덤 모두를 뒤흔들었다.",
    cfTitle: "[ROLEX] Who controls Time? — Sunwoo Nakyung (Director's Cut 45s)",
    brandTag: "ROLEX",
    mockup: {
      url: "https://www.rolex.com/ko/world-of-rolex/sunwoo-nakyung",
      theme: "rolex",
      header: "ROLEX",
      headline: "WHO CONTROLS TIME? — PERPETUAL PRECISION",
      subcopy: "불확실한 변수 속에서도 오차 없는 결정을 내리는 자들을 위한 타임피스.",
      ctaText: "공식 판매점 프라이빗 상담",
      ctaToast: "선우나경 실장 코멘트: \"시간 약속을 어기는 분과는 상담하지 않습니다.\"",
    },
    comments: comments("nagyeong", [
      ["세온주가올랐냐", "11분 전", 11, 1540, "비각성자가 롤렉스 단독 앰버서더 따내는 세계관? 역시 세온 진짜 권력은 실장님이지ㅋㅋㅋ"],
      ["엑셀노예", "27분 전", 27, 1033, "아니 시계를 팔아야 하는데 얼굴이랑 분위기만 보임. 시계 가격 검색해 보니까 내 연봉 3년 치라 조용히 창 닫았ㅠ다"],
      ["lll11l1l1ll", "1시간 전", 60, 12, "근데 비각성자가 그냥 광고찍어도 됨?? 이건 겸직이잖아"],
      ["ponylittlep0n2", "2시간 전", 120, 590, "수트 핏이 그냥 조각상... 문구폰트부터 찰떡이네 실장니임ㅠ"],
      ["percentage", "3시간 전", 180, 415, "광고 촬영 타임테이블 먼저 짜서 15분 일찍 끝내고 퇴근하셨다는 후기 들었는데 진짜 멋진 사람인 듯..."],
      ["비각성자", "6시간 전", 360, 299, "검 안 들어도 세계관 최정상 찍을 수 있다는 걸 몸소 증명하시는 멋진 분. 존경합니다."],
    ]),
  },
  {
    hunterId: "dahae",
    image: "dahae-commercial.png",
    previewTitle: "POCARI SWEAT로 청량하게 출동!",
    previewDesc:
      "대한민국 대표 이온음료 포카리스웨트의 2040 썸머 메인 캠페인. 역대 최연소 헌터 모델로 발탁됐으며, 촬영 전날 집에서 물방울 튀기는 각도와 표정 연습만 4시간을 해 왔다는 완벽주의 일화가 유명하다.",
    cfTitle: "[포카리스웨트] 다해와 청량하게 출동! (Summer Ver. 30s)",
    brandTag: "POCARI SWEAT",
    mockup: {
      url: "https://www.pocarisweat.co.kr/campaign/2040-dahae",
      theme: "pocari",
      header: "POCARI SWEAT",
      headline: "오늘 하루는 내 몸에 가까운 수분, 포카리스웨트",
      subcopy: "격렬한 레이드 후에도 흐트러지지 않는 완벽한 수분 밸런스. 오늘의 모범답안.",
      ctaText: "성다해 한정판 포카 에디션 보기",
      ctaToast: "성다해 헌터의 수분 보충 팁: 훈련 전후 250ml씩 나누어 마시는 것이 가장 효율적입니다!",
    },
    comments: comments("dahae", [
      ["아기고양이만져", "6분 전", 6, 1410, "포카리 모델 계보에 드디어 헌터가 들어갔다… 대치헌터키즈의 완벽한 정석 그 자체"],
      ["핑크포니클럽", "24분 전", 24, 975, "광고 찍을 때 물 튀기는 각도까지 연습해서 갔을 것 같아서 너무 귀엽고 기특함ㅋㅋㅋ"],
      ["편의점털이", "1시간 전", 60, 760, "편의점 갔다가 다해 얼굴 붙은 페트병 보고 세병 샀습니다... A급 수분 충전 완"],
      ["냠냠", "2시간 전", 120, 528, "편광 능력자라 그런가?? 햇빛 반사되는 게 그냥 CG 없이도 자체 발광이네… 광고주 대박 났다"],
      ["babehunter다해", "4시간 전", 240, 381, "해솔 선배랑 나경 실장님이 촬영장에 커피차 보내줬을 때 폴더인사했다는 목격담 너무 다해다웡"],
      ["여돌오타쿠", "5시간 전", 300, 244, "뭐 마실지 이제 고민되지도않는다걍 네가 다 벌어가라"],
    ]),
  },
];

const byHunter = Object.fromEntries(commercialCampaigns.map((campaign) => [campaign.hunterId, campaign])) as Record<
  HunterId,
  CommercialCampaign
>;

export function getCommercialCampaign(hunterId: HunterId) {
  return byHunter[hunterId];
}
