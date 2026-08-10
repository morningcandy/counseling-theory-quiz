/*
 * 현대심리치료와 상담이론 — 시각 자료 기반 문제 DB
 *
 * - 『현대심리치료와 상담이론 압축.pdf』의 내용만을 바탕으로 재구성
 * - 교재 그림을 복제하지 않고 핵심 관계를 독자적인 SVG 도식으로 표현
 * - 14개 장 × 시각 모델 3개 + 장별 문항 8개 = 총 112문항 (도식 모델 42개)
 * - 브라우저와 Node.js에서 모두 사용 가능
 */

(function (root, factory) {
  const api = factory();
  if (typeof module === "object" && module.exports) module.exports = api;
  if (root) root.psychotherapyVisualDB = api;
})(typeof globalThis !== "undefined" ? globalThis : this, function () {
  "use strict";

  const chapterTitles = {
    1: "심리치료와 상담의 기본적 이해",
    2: "정신분석 치료",
    3: "분석적 심리치료",
    4: "아들러 심리치료",
    5: "행동치료",
    6: "합리적 정서행동치료",
    7: "인지치료",
    8: "인간중심치료",
    9: "실존적 심리치료",
    10: "게슈탈트치료",
    11: "현실치료",
    12: "가족치료",
    13: "동양 심리치료와 자아초월 심리치료",
    14: "21세기의 심리치료와 상담"
  };

  const visualQuestionTypes = {
    label: "도식 빈칸",
    sequence: "과정 순서",
    relationship: "개념 관계",
    interpretation: "도식 해석",
    errorDetection: "오류 찾기",
    modelIdentification: "모형 식별"
  };

  const N = (id, label, x, y, w = 150, h = 58, tone = "blue") => ({
    id, label, x, y, w, h, tone
  });
  const L = (from, to, label = "", kind = "arrow") => ({ from, to, label, kind });
  const G = (label, x, y, w, h, tone = "neutral") => ({ label, x, y, w, h, tone });

  const visualModels = [
    {
      id: "vis_ch01_01", chapter: 1, title: "심리치료의 진행 단계",
      source: "교재 1장 치료과정 설명의 시각적 재구성",
      relatedTerms: ["치료 초기", "치료 중기", "치료 종결", "추수회기"],
      width: 920, height: 260,
      nodes: [
        N("initial", "초기 단계\n문제 이해·계획·관계 형성", 40, 88, 190, 72, "teal"),
        N("middle", "중기 단계\n계획 실행·기법 적용·평가", 265, 88, 190, 72, "blue"),
        N("ending", "종결 단계\n성과 검토·대처 논의", 490, 88, 190, 72, "purple"),
        N("followup", "추수회기\n효과 유지 여부 확인", 715, 88, 165, 72, "amber")
      ],
      links: [L("initial", "middle"), L("middle", "ending"), L("ending", "followup")]
    },
    {
      id: "vis_ch01_02", chapter: 1, title: "심리치료의 세 가지 목표",
      source: "교재 1장 심리치료 목표 설명의 시각적 재구성",
      relatedTerms: ["증상과 문제의 해결", "심리사회적 적응 향상", "심리적 성장과 성숙"],
      width: 820, height: 390,
      nodes: [
        N("center", "심리치료의 목표", 310, 155, 200, 72, "navy"),
        N("symptom", "심리적 문제와\n증상의 해결", 45, 55, 190, 70, "teal"),
        N("adaptation", "심리사회적\n적응능력 향상", 585, 55, 190, 70, "blue"),
        N("growth", "심리적 성장과 성숙", 310, 285, 200, 62, "purple")
      ],
      links: [L("center", "symptom"), L("center", "adaptation"), L("center", "growth")]
    },
    {
      id: "vis_ch02_01", chapter: 2, title: "마음의 지형학적 모델",
      source: "교재 그림 2-1의 개념 관계를 재구성",
      relatedTerms: ["의식", "전의식", "무의식", "억압"],
      width: 760, height: 430,
      groups: [
        G("현재 자각", 75, 52, 610, 82, "sky"),
        G("주의를 기울이면 인식 가능", 75, 154, 610, 92, "mint"),
        G("직접 접근하기 어려운 심층 영역", 75, 266, 610, 112, "lavender")
      ],
      nodes: [
        N("conscious", "의식", 285, 67, 190, 50, "blue"),
        N("preconscious", "전의식", 285, 175, 190, 50, "teal"),
        N("unconscious", "무의식", 285, 296, 190, 55, "purple")
      ],
      links: [L("conscious", "preconscious", "접근 가능", "both"), L("preconscious", "unconscious", "검열·억압", "both")]
    },
    {
      id: "vis_ch02_02", chapter: 2, title: "성격의 삼원구조와 자아의 중재",
      source: "교재 그림 2-2 및 삼원구조 설명의 시각적 재구성",
      relatedTerms: ["원초아", "자아", "초자아", "현실원리", "쾌락원리"],
      width: 860, height: 410,
      nodes: [
        N("id", "원초아\n쾌락원리", 55, 160, 190, 78, "rose"),
        N("ego", "자아\n현실원리·중재", 335, 160, 190, 78, "blue"),
        N("superego", "초자아\n도덕적 기준", 615, 160, 190, 78, "purple"),
        N("reality", "외부 현실", 335, 45, 190, 62, "teal"),
        N("behavior", "현실적 행동", 335, 305, 190, 62, "amber")
      ],
      links: [
        L("id", "ego", "욕구"), L("superego", "ego", "금지·이상"),
        L("reality", "ego", "조건"), L("ego", "behavior", "조정된 선택")
      ]
    },
    {
      id: "vis_ch03_01", chapter: 3, title: "분석심리학의 정신 구조",
      source: "교재 그림 3-1의 핵심 구조를 재구성",
      relatedTerms: ["자아", "페르소나", "개인무의식", "집단무의식", "그림자", "아니마", "아니무스", "자기"],
      width: 880, height: 470,
      groups: [
        G("의식", 45, 45, 790, 105, "sky"),
        G("개인 무의식", 45, 170, 790, 105, "mint"),
        G("집단 무의식", 45, 295, 790, 125, "lavender")
      ],
      nodes: [
        N("persona", "페르소나", 130, 72, 165, 55, "teal"),
        N("ego", "자아", 585, 72, 165, 55, "blue"),
        N("shadow", "그림자", 130, 197, 165, 55, "rose"),
        N("anima", "아니마·아니무스", 585, 197, 165, 55, "purple"),
        N("self", "자기(Self)\n정신 전체의 중심", 340, 327, 200, 67, "navy")
      ],
      links: [L("persona", "ego", "사회적 적응", "both"), L("shadow", "self"), L("anima", "self"), L("ego", "self", "통합", "both")]
    },
    {
      id: "vis_ch03_02", chapter: 3, title: "개성화 과정의 방향",
      source: "교재 3장 개성화와 인생 전반기·후반기 설명의 시각적 재구성",
      relatedTerms: ["개성화", "인생 전반기의 과제", "인생 후반기의 과제", "중년기의 위기"],
      width: 900, height: 280,
      nodes: [
        N("first", "인생 전반기\n외부 현실 적응·자아 강화", 35, 92, 205, 78, "teal"),
        N("turn", "중년기의 전환\n내면을 향한 관심", 270, 92, 180, 78, "amber"),
        N("encounter", "무의식의 내용과\n대면·수용", 480, 92, 180, 78, "purple"),
        N("individuation", "개성화\n의식과 무의식의 통합", 690, 92, 180, 78, "navy")
      ],
      links: [L("first", "turn"), L("turn", "encounter"), L("encounter", "individuation")]
    },
    {
      id: "vis_ch04_01", chapter: 4, title: "열등감과 우월성 추구",
      source: "교재 4장 개인심리학의 동기 개념을 시각적으로 재구성",
      relatedTerms: ["열등감", "보상", "우월성 추구", "생활양식", "사회적 관심"],
      width: 900, height: 390,
      nodes: [
        N("inferiority", "열등감\n부족함의 지각", 45, 145, 180, 72, "rose"),
        N("compensation", "보상 노력", 285, 145, 170, 72, "amber"),
        N("superiority", "우월성 추구\n완전성을 향한 노력", 515, 145, 195, 72, "blue"),
        N("social", "사회적 관심과 결합\n건설적 생활양식", 660, 285, 195, 66, "teal"),
        N("private", "개인적 우월에 치중\n부적응적 생활양식", 660, 35, 195, 66, "purple")
      ],
      links: [L("inferiority", "compensation"), L("compensation", "superiority"), L("superiority", "social", "공동체감"), L("superiority", "private", "사회적 관심 부족")]
    },
    {
      id: "vis_ch04_02", chapter: 4, title: "아들러 치료의 네 단계",
      source: "교재 4장 치료과정 설명의 시각적 재구성",
      relatedTerms: ["평등한 치료관계", "생활양식 분석", "해석", "재정향"],
      width: 920, height: 270,
      nodes: [
        N("relationship", "관계 형성\n협력적 치료관계", 35, 90, 190, 72, "teal"),
        N("assessment", "역동 탐색\n생활양식 이해", 255, 90, 190, 72, "blue"),
        N("insight", "통찰 촉진\n목표와 오류 이해", 475, 90, 190, 72, "purple"),
        N("reorientation", "재정향\n새로운 행동을 실천", 695, 90, 190, 72, "amber")
      ],
      links: [L("relationship", "assessment"), L("assessment", "insight"), L("insight", "reorientation")]
    },
    {
      id: "vis_ch05_01", chapter: 5, title: "고전적 조건형성의 진행",
      source: "교재 그림 5-2의 조건형성 과정을 재구성",
      relatedTerms: ["고전적 조건형성", "무조건자극", "조건자극", "획득"],
      width: 920, height: 420,
      groups: [G("조건형성 이전", 35, 35, 850, 105, "sky"), G("반복 결합", 35, 158, 850, 90, "mint"), G("조건형성 이후", 35, 266, 850, 105, "lavender")],
      nodes: [
        N("us", "무조건 자극", 95, 62, 170, 54, "rose"), N("ur", "무조건 반응", 650, 62, 170, 54, "amber"),
        N("ns", "중성 자극", 95, 176, 170, 54, "teal"), N("pair", "+ 무조건 자극", 375, 176, 170, 54, "rose"),
        N("cs", "조건 자극", 95, 292, 170, 54, "blue"), N("cr", "조건 반응", 650, 292, 170, 54, "purple")
      ],
      links: [L("us", "ur", "자동적 유발"), L("ns", "pair", "반복 제시"), L("pair", "ur"), L("cs", "cr", "학습된 유발")]
    },
    {
      id: "vis_ch05_02", chapter: 5, title: "공포반응의 형성과 유지",
      source: "교재 그림 5-4의 공포반응 형성·유지 과정을 재구성",
      relatedTerms: ["고전적 조건형성", "부적 강화", "불안장애의 학습모델", "노출법"],
      width: 920, height: 350,
      nodes: [
        N("conditioning", "중성 대상 + 혐오 자극\n고전적 조건형성", 35, 125, 205, 74, "rose"),
        N("fear", "대상에 대한\n조건화된 공포", 275, 125, 185, 74, "purple"),
        N("avoidance", "회피행동", 495, 125, 155, 74, "amber"),
        N("relief", "불안의 즉각적 감소\n부적 강화", 685, 125, 195, 74, "teal")
      ],
      links: [L("conditioning", "fear"), L("fear", "avoidance"), L("avoidance", "relief"), L("relief", "fear", "공포 유지", "loop")]
    },
    {
      id: "vis_ch06_01", chapter: 6, title: "REBT의 ABC 모델",
      source: "교재 그림 6-1과 6-2의 ABC 모델을 재구성",
      relatedTerms: ["선행사건 A", "신념 B", "결과 C", "합리적 신념", "비합리적 신념"],
      width: 900, height: 390,
      nodes: [
        N("a", "A 선행사건\nActivating event", 45, 145, 185, 72, "teal"),
        N("b", "B 신념\n사건에 대한 해석", 285, 145, 185, 72, "blue"),
        N("rational", "합리적 신념", 545, 55, 170, 62, "teal"),
        N("irrational", "비합리적 신념", 545, 255, 170, 62, "rose"),
        N("adaptive", "적응적 정서·행동", 735, 55, 145, 62, "blue"),
        N("maladaptive", "부적응적 정서·행동", 735, 255, 145, 62, "purple")
      ],
      links: [L("a", "b"), L("b", "rational"), L("b", "irrational"), L("rational", "adaptive"), L("irrational", "maladaptive")]
    },
    {
      id: "vis_ch06_02", chapter: 6, title: "REBT의 ABCDEF 변화 과정",
      source: "교재 그림 6-3의 ABCDEF 모델을 재구성",
      relatedTerms: ["논박 D", "효과 E", "새로운 감정 F"],
      width: 960, height: 390,
      nodes: [
        N("a", "A\n선행사건", 30, 135, 125, 70, "teal"),
        N("b", "B\n비합리적 신념", 185, 135, 145, 70, "rose"),
        N("c", "C\n부적응적 결과", 360, 135, 145, 70, "purple"),
        N("d", "D\n비합리적 신념 논박", 535, 135, 165, 70, "amber"),
        N("e", "E\n효과적인 새 철학", 730, 55, 170, 70, "blue"),
        N("f", "F\n새로운 감정·행동", 730, 255, 170, 70, "teal")
      ],
      links: [L("a", "b"), L("b", "c"), L("c", "d"), L("d", "e"), L("e", "f")]
    },
    {
      id: "vis_ch07_01", chapter: 7, title: "인지치료의 기본 인지모델",
      source: "교재 그림 7-1의 인지모델을 재구성",
      relatedTerms: ["핵심신념", "중간신념", "자동적 사고", "인지모델"],
      width: 940, height: 430,
      nodes: [
        N("core", "핵심신념", 45, 50, 170, 60, "navy"),
        N("intermediate", "중간신념\n태도·규칙·가정", 280, 50, 190, 60, "purple"),
        N("situation", "상황", 45, 215, 170, 60, "teal"),
        N("automatic", "자동적 사고", 280, 215, 190, 60, "blue"),
        N("emotion", "정서", 570, 145, 145, 55, "rose"),
        N("behavior", "행동", 755, 215, 145, 55, "amber"),
        N("physiology", "생리적 반응", 570, 285, 145, 55, "teal")
      ],
      links: [L("core", "intermediate"), L("intermediate", "automatic", "영향"), L("situation", "automatic"), L("automatic", "emotion"), L("automatic", "behavior"), L("automatic", "physiology")]
    },
    {
      id: "vis_ch07_02", chapter: 7, title: "인지 취약성의 발달과 활성화",
      source: "교재 그림 7-2의 인지발달모델을 재구성",
      relatedTerms: ["인지도식", "핵심신념", "인지적 취약성", "스트레스-취약성 모델", "자동적 사고"],
      width: 940, height: 320,
      nodes: [
        N("early", "초기 경험", 25, 118, 145, 64, "teal"),
        N("schema", "인지도식·핵심신념의 형성", 205, 118, 205, 64, "navy"),
        N("event", "중요 생활사건", 445, 118, 165, 64, "amber"),
        N("activation", "잠재된 신념의 활성화", 645, 118, 190, 64, "purple"),
        N("automatic", "부정적 자동적 사고와 반응", 645, 225, 215, 64, "rose")
      ],
      links: [L("early", "schema"), L("schema", "activation", "취약성"), L("event", "activation"), L("activation", "automatic")]
    },
    {
      id: "vis_ch08_01", chapter: 8, title: "일치와 불일치의 발달 경로",
      source: "교재 그림 8-1과 8-2의 적응·부적응 모델을 재구성",
      relatedTerms: ["유기체적 가치화 과정", "가치의 조건", "자기개념", "경험과 자기의 일치", "불일치"],
      width: 950, height: 430,
      nodes: [
        N("experience", "유기체적 경험", 35, 170, 175, 66, "teal"),
        N("unconditional", "무조건적 긍정적 존중", 260, 55, 205, 66, "blue"),
        N("conditions", "가치의 조건", 260, 285, 205, 66, "rose"),
        N("realself", "경험에 열린 자기개념", 525, 55, 195, 66, "teal"),
        N("distorted", "경험을 왜곡한 자기개념", 525, 285, 195, 66, "purple"),
        N("congruence", "일치·적응", 770, 55, 145, 66, "blue"),
        N("incongruence", "불일치·부적응", 770, 285, 145, 66, "rose")
      ],
      links: [L("experience", "unconditional"), L("experience", "conditions"), L("unconditional", "realself"), L("conditions", "distorted"), L("realself", "congruence"), L("distorted", "incongruence")]
    },
    {
      id: "vis_ch08_02", chapter: 8, title: "인간중심치료의 긍정적 순환",
      source: "교재 그림 8-3의 변화 과정을 재구성",
      relatedTerms: ["경험에 대한 개방성", "경험의 부인", "경험의 왜곡", "인간중심치료의 목표"],
      width: 840, height: 500,
      nodes: [
        N("awareness", "자기인식 증가", 325, 35, 190, 62, "blue"),
        N("acceptance", "자기수용 증가", 585, 145, 180, 62, "teal"),
        N("expression", "자기표현 증가", 515, 340, 180, 62, "purple"),
        N("defense", "방어 감소", 145, 340, 170, 62, "amber"),
        N("openness", "경험에 대한 개방성 증가", 70, 145, 210, 62, "navy")
      ],
      links: [L("awareness", "acceptance"), L("acceptance", "expression"), L("expression", "defense"), L("defense", "openness"), L("openness", "awareness")]
    },
    {
      id: "vis_ch09_01", chapter: 9, title: "실존적 존재의 세 가지 세계",
      source: "교재 9장 실존적 존재양식 설명의 시각적 재구성",
      relatedTerms: ["주변세계", "공존세계", "고유세계"],
      width: 840, height: 410,
      nodes: [
        N("person", "실존하는 인간", 320, 165, 200, 72, "navy"),
        N("umwelt", "주변세계(Umwelt)\n자연·생물학적 환경", 45, 45, 205, 70, "teal"),
        N("mitwelt", "공존세계(Mitwelt)\n타인과의 관계", 590, 45, 205, 70, "blue"),
        N("eigenwelt", "고유세계(Eigenwelt)\n자기 자신과의 관계", 317, 300, 205, 70, "purple")
      ],
      links: [L("person", "umwelt", "관계", "both"), L("person", "mitwelt", "관계", "both"), L("person", "eigenwelt", "관계", "both")]
    },
    {
      id: "vis_ch09_02", chapter: 9, title: "Yalom의 네 가지 궁극적 관심",
      source: "교재 9장 실존적 정신병리 설명의 시각적 재구성",
      relatedTerms: ["죽음", "자유", "실존적 고립", "무의미"],
      width: 850, height: 450,
      nodes: [
        N("center", "실존적 불안과 갈등", 315, 183, 220, 72, "navy"),
        N("death", "죽음", 85, 55, 150, 62, "rose"),
        N("freedom", "자유와 책임", 615, 55, 150, 62, "amber"),
        N("isolation", "실존적 고립", 85, 330, 150, 62, "purple"),
        N("meaning", "무의미", 615, 330, 150, 62, "teal")
      ],
      links: [L("center", "death", "직면", "both"), L("center", "freedom", "직면", "both"), L("center", "isolation", "직면", "both"), L("center", "meaning", "직면", "both")]
    },
    {
      id: "vis_ch10_01", chapter: 10, title: "전경과 배경의 형성",
      source: "교재 그림 10-1 및 전경-배경 설명의 시각적 재구성",
      relatedTerms: ["게슈탈트", "전경과 배경", "유기체적 자기조절", "접촉"],
      width: 850, height: 420,
      groups: [G("배경: 현재 주의를 받지 않는 경험", 55, 50, 740, 310, "lavender")],
      nodes: [
        N("need", "두드러진 욕구", 100, 165, 175, 68, "amber"),
        N("figure", "전경\n주의의 중심이 된 게슈탈트", 335, 145, 200, 108, "blue"),
        N("contact", "환경과의 접촉", 595, 165, 175, 68, "teal")
      ],
      links: [L("need", "figure", "형성"), L("figure", "contact", "해결을 향함")]
    },
    {
      id: "vis_ch10_02", chapter: 10, title: "알아차림-접촉 주기",
      source: "교재 그림 10-3의 알아차림-접촉 주기를 재구성",
      relatedTerms: ["전경과 배경", "감각", "알아차림", "에너지 동원", "접촉", "완결"],
      width: 940, height: 450,
      nodes: [
        N("background", "배경", 45, 185, 130, 60, "teal"),
        N("sensation", "감각", 210, 65, 130, 60, "blue"),
        N("awareness", "알아차림", 405, 35, 145, 60, "navy"),
        N("energy", "에너지 동원", 615, 65, 155, 60, "amber"),
        N("action", "행동", 750, 185, 130, 60, "purple"),
        N("contact", "접촉", 615, 325, 130, 60, "rose"),
        N("withdrawal", "완결·물러남", 275, 325, 155, 60, "teal")
      ],
      links: [L("background", "sensation"), L("sensation", "awareness"), L("awareness", "energy"), L("energy", "action"), L("action", "contact"), L("contact", "withdrawal"), L("withdrawal", "background")]
    },
    {
      id: "vis_ch11_01", chapter: 11, title: "선택이론의 행동 선택 과정",
      source: "교재 그림 11-1의 선택이론을 재구성",
      relatedTerms: ["선택이론", "좋은 세계", "지각된 세계", "비교장소", "전체행동", "창의체계"],
      width: 950, height: 470,
      nodes: [
        N("needs", "기본욕구", 45, 65, 155, 60, "rose"),
        N("quality", "좋은 세계\n원하는 그림", 260, 65, 175, 68, "purple"),
        N("reality", "현실세계", 45, 315, 155, 60, "teal"),
        N("perception", "지각체계", 260, 315, 175, 60, "blue"),
        N("perceived", "지각된 세계", 490, 315, 175, 60, "navy"),
        N("comparison", "비교장소\n차이 탐지", 490, 105, 175, 68, "amber"),
        N("behaviorSystem", "행동체계", 735, 105, 165, 60, "purple"),
        N("total", "전체행동", 735, 315, 165, 60, "teal")
      ],
      links: [L("needs", "quality"), L("quality", "comparison"), L("reality", "perception"), L("perception", "perceived"), L("perceived", "comparison"), L("comparison", "behaviorSystem"), L("behaviorSystem", "total"), L("total", "reality", "환경에 작용")]
    },
    {
      id: "vis_ch11_02", chapter: 11, title: "전체행동 자동차",
      source: "교재 그림 11-2의 전체행동 자동차 비유를 재구성",
      relatedTerms: ["전체행동", "행동하기", "생각하기", "느끼기", "생리반응", "행동자동차"],
      width: 900, height: 430,
      groups: [G("전체행동", 120, 75, 660, 280, "sky")],
      nodes: [
        N("acting", "앞바퀴: 행동하기", 565, 105, 175, 58, "blue"),
        N("thinking", "앞바퀴: 생각하기", 565, 255, 175, 58, "teal"),
        N("feeling", "뒷바퀴: 느끼기", 160, 105, 175, 58, "purple"),
        N("physiology", "뒷바퀴: 생리반응", 160, 255, 175, 58, "rose"),
        N("needs", "동력: 기본욕구", 360, 180, 180, 66, "amber")
      ],
      links: [L("needs", "acting"), L("needs", "thinking"), L("acting", "feeling", "직접 통제의 영향", "both"), L("thinking", "physiology", "직접 통제의 영향", "both")]
    },
    {
      id: "vis_ch12_01", chapter: 12, title: "가족 하위체계의 경계",
      source: "교재 그림 12-1의 가족지도 경계 개념을 재구성",
      relatedTerms: ["가족구조", "가족의 경계", "경계 만들기", "Minuchin의 구조적 가족치료"],
      width: 920, height: 430,
      groups: [
        G("명확한 경계: 연결과 자율성의 균형", 35, 45, 260, 325, "mint"),
        G("경직된 경계: 단절·고립", 330, 45, 260, 325, "lavender"),
        G("모호한 경계: 과도한 밀착", 625, 45, 260, 325, "rose")
      ],
      nodes: [
        N("clearParent", "부모 하위체계", 75, 105, 180, 60, "teal"), N("clearChild", "자녀 하위체계", 75, 255, 180, 60, "blue"),
        N("rigidParent", "부모 하위체계", 370, 105, 180, 60, "purple"), N("rigidChild", "자녀 하위체계", 370, 255, 180, 60, "purple"),
        N("diffuseParent", "부모 하위체계", 665, 105, 180, 60, "rose"), N("diffuseChild", "자녀 하위체계", 665, 255, 180, 60, "rose")
      ],
      links: [L("clearParent", "clearChild", "적절한 교류", "both"), L("rigidParent", "rigidChild", "교류 부족", "dashed"), L("diffuseParent", "diffuseChild", "과잉 관여", "thick")]
    },
    {
      id: "vis_ch12_02", chapter: 12, title: "부부갈등과 역기능적 삼각관계",
      source: "교재 그림 12-2의 가족지도 사례를 재구성",
      relatedTerms: ["삼각관계", "가족투사과정", "가족구조", "가족의 경계"],
      width: 900, height: 420,
      nodes: [
        N("father", "아버지", 155, 65, 160, 62, "blue"),
        N("mother", "어머니", 585, 65, 160, 62, "rose"),
        N("child", "자녀\n갈등의 희생양", 370, 285, 160, 72, "purple")
      ],
      links: [L("father", "mother", "부부갈등", "conflict"), L("father", "child", "우회"), L("mother", "child", "우회")]
    },
    {
      id: "vis_ch13_01", chapter: 13, title: "마음챙김의 변화 경로",
      source: "교재 13장 마음챙김과 수용의 설명을 시각적으로 재구성",
      relatedTerms: ["마음챙김", "탈중심화", "비판단적 수용", "주의조절", "ACT"],
      width: 930, height: 350,
      nodes: [
        N("experience", "현재의 경험", 35, 125, 170, 66, "teal"),
        N("mindfulness", "비판단적 주의\n마음챙김", 245, 125, 180, 66, "blue"),
        N("decentering", "탈중심화\n생각을 생각으로 보기", 465, 55, 195, 72, "purple"),
        N("acceptance", "수용\n경험을 허용", 465, 235, 195, 72, "teal"),
        N("flexibility", "자동반응 감소와\n유연한 선택", 700, 125, 195, 72, "navy")
      ],
      links: [L("experience", "mindfulness"), L("mindfulness", "decentering"), L("mindfulness", "acceptance"), L("decentering", "flexibility"), L("acceptance", "flexibility")]
    },
    {
      id: "vis_ch13_02", chapter: 13, title: "ACT의 심리적 유연성 과정",
      source: "교재 13장 수용전념치료의 여섯 핵심과정을 시각적으로 재구성",
      relatedTerms: ["ACT", "수용", "인지적 탈융합", "현재와 접촉", "맥락으로서의 자기", "가치", "전념행동"],
      width: 900, height: 520,
      nodes: [
        N("center", "심리적 유연성", 350, 215, 200, 72, "navy"),
        N("acceptance", "수용", 85, 70, 150, 58, "teal"),
        N("defusion", "인지적 탈융합", 375, 35, 150, 58, "blue"),
        N("present", "현재에 존재하기", 665, 70, 150, 58, "purple"),
        N("self", "맥락으로서의 자기", 665, 370, 150, 58, "teal"),
        N("values", "가치", 375, 415, 150, 58, "amber"),
        N("action", "전념행동", 85, 370, 150, 58, "rose")
      ],
      links: [L("center", "acceptance", "", "both"), L("center", "defusion", "", "both"), L("center", "present", "", "both"), L("center", "self", "", "both"), L("center", "values", "", "both"), L("center", "action", "", "both")]
    },
    {
      id: "vis_ch14_01", chapter: 14, title: "심리치료의 공통요인",
      source: "교재 14장 공통요인과 Frank의 관점을 시각적으로 재구성",
      relatedTerms: ["공통요인", "Frank의 희망과 기대", "치유적 환경", "이론적 근거", "치료적 처방"],
      width: 930, height: 450,
      nodes: [
        N("relationship", "정서적으로 신뢰하는\n치료적 관계", 55, 55, 200, 70, "teal"),
        N("setting", "치유적 장면", 55, 305, 200, 70, "blue"),
        N("rationale", "문제를 이해하는\n설명체계", 365, 55, 200, 70, "purple"),
        N("procedure", "치료자와 내담자가\n수행하는 절차", 365, 305, 200, 70, "amber"),
        N("hope", "희망과 사기의 회복", 680, 180, 190, 72, "navy")
      ],
      links: [L("relationship", "hope"), L("setting", "hope"), L("rationale", "hope"), L("procedure", "hope")]
    },
    {
      id: "vis_ch14_02", chapter: 14, title: "심리치료 통합의 네 접근",
      source: "교재 14장 심리치료 통합운동 설명의 시각적 재구성",
      relatedTerms: ["공통요인 이론", "기술적 절충주의", "동화적 통합", "이론적 통합"],
      width: 900, height: 450,
      nodes: [
        N("center", "심리치료 통합", 350, 185, 200, 72, "navy"),
        N("common", "공통요인 접근\n여러 치료의 공통 효과요인", 55, 55, 215, 74, "teal"),
        N("eclectic", "기법적 절충\n효과적인 기법을 선택", 630, 55, 215, 74, "blue"),
        N("assimilative", "동화적 통합\n한 이론에 다른 기법을 흡수", 55, 315, 215, 74, "purple"),
        N("theoretical", "이론적 통합\n여러 이론을 새 체계로 결합", 630, 315, 215, 74, "amber")
      ],
      links: [L("center", "common", "", "both"), L("center", "eclectic", "", "both"), L("center", "assimilative", "", "both"), L("center", "theoretical", "", "both")]
    },
    {
      id: "vis_ch01_03", chapter: 1, title: "심리치료·상담의 기본요소",
      source: "교재 1장 심리치료의 기본요소 설명의 시각적 재구성",
      relatedTerms: ["내담자", "심리치료자", "치료적 관계"],
      width: 840, height: 340,
      nodes: [
        N("center", "심리치료·상담", 320, 138, 200, 64, "navy"),
        N("client", "내담자\n도움을 요청하는 사람", 60, 45, 200, 70, "teal"),
        N("therapist", "심리치료자\n전문적 지식·기술", 580, 45, 200, 70, "blue"),
        N("interaction", "치료적 상호작용\n신뢰·협력 관계", 315, 250, 210, 66, "purple")
      ],
      links: [L("center", "client"), L("center", "therapist"), L("center", "interaction")]
    },
    {
      id: "vis_ch02_03", chapter: 2, title: "심리성적 발달단계",
      source: "교재 2장 심리성적 발달이론의 시각적 재구성",
      relatedTerms: ["구강기", "항문기", "남근기", "잠복기", "성기기"],
      width: 980, height: 220,
      nodes: [
        N("oral", "구강기\n0~1.5세", 25, 78, 175, 70, "teal"),
        N("anal", "항문기\n1.5~3세", 215, 78, 175, 70, "blue"),
        N("phallic", "남근기\n3~6세", 405, 78, 175, 70, "purple"),
        N("latency", "잠복기\n6세~사춘기", 595, 78, 175, 70, "amber"),
        N("genital", "성기기\n사춘기 이후", 785, 78, 170, 70, "rose")
      ],
      links: [L("oral", "anal"), L("anal", "phallic"), L("phallic", "latency"), L("latency", "genital")]
    },
    {
      id: "vis_ch03_03", chapter: 3, title: "융의 심리적 태도와 기능",
      source: "교재 3장 성격유형론(태도·기능)의 시각적 재구성",
      relatedTerms: ["사고 기능", "감정 기능", "감각 기능", "직관 기능"],
      width: 820, height: 430,
      nodes: [
        N("ego", "자아", 335, 185, 150, 60, "navy"),
        N("thinking", "사고\n합리적 기능", 335, 40, 150, 66, "blue"),
        N("feeling", "감정\n합리적 기능", 335, 330, 150, 66, "teal"),
        N("sensation", "감각\n비합리적 기능", 70, 182, 170, 66, "purple"),
        N("intuition", "직관\n비합리적 기능", 590, 182, 170, 66, "amber")
      ],
      links: [L("ego", "thinking", "", "both"), L("ego", "feeling", "", "both"), L("ego", "sensation", "", "both"), L("ego", "intuition", "", "both")]
    },
    {
      id: "vis_ch04_03", chapter: 4, title: "아들러의 인생과제",
      source: "교재 4장 인생과제(일·우정·사랑) 설명의 시각적 재구성",
      relatedTerms: ["인생과제", "사회적 관심"],
      width: 820, height: 340,
      nodes: [
        N("center", "인생과제\n(생활과제)", 315, 138, 210, 66, "navy"),
        N("work", "일(직업)", 60, 50, 190, 60, "teal"),
        N("friendship", "우정(사회)", 570, 50, 190, 60, "blue"),
        N("love", "사랑(친밀)", 320, 250, 200, 60, "rose")
      ],
      links: [L("center", "work"), L("center", "friendship"), L("center", "love")]
    },
    {
      id: "vis_ch05_03", chapter: 5, title: "조작적 조건형성: 강화와 처벌",
      source: "교재 5장 조작적 조건형성 원리의 시각적 재구성",
      relatedTerms: ["정적 강화", "부적 강화", "정적 처벌", "부적 처벌"],
      width: 780, height: 350,
      groups: [
        G("자극 제시(+)", 210, 35, 250, 38, "sky"),
        G("자극 제거(−)", 480, 35, 260, 38, "sky"),
        G("행동 증가 ↑", 30, 92, 165, 82, "mint"),
        G("행동 감소 ↓", 30, 237, 165, 82, "lavender")
      ],
      nodes: [
        N("posReinf", "정적 강화\n선호자극 제시", 210, 92, 250, 82, "teal"),
        N("negReinf", "부적 강화\n불쾌자극 제거", 480, 92, 260, 82, "blue"),
        N("posPun", "정적 처벌\n불쾌자극 제시", 210, 237, 250, 82, "rose"),
        N("negPun", "부적 처벌\n선호자극 제거", 480, 237, 260, 82, "purple")
      ],
      links: []
    },
    {
      id: "vis_ch06_03", chapter: 6, title: "당위적 요구와 비합리적 신념",
      source: "교재 6장 비합리적 신념의 세 가지 당위 설명의 시각적 재구성",
      relatedTerms: ["당위적 요구", "자신에 대한 당위", "타인에 대한 당위", "세상에 대한 당위", "파국화"],
      width: 900, height: 360,
      nodes: [
        N("center", "당위적 요구\n(절대적 강요)", 350, 40, 200, 64, "rose"),
        N("selfd", "자신에 대한 당위", 55, 150, 200, 58, "purple"),
        N("others", "타인에 대한 당위", 350, 150, 200, 58, "purple"),
        N("world", "세상에 대한 당위", 645, 150, 200, 58, "purple"),
        N("consequence", "비합리적 신념의 파생\n파국화·자기비하 등", 300, 268, 300, 66, "amber")
      ],
      links: [L("center", "selfd"), L("center", "others"), L("center", "world"), L("selfd", "consequence"), L("others", "consequence"), L("world", "consequence")]
    },
    {
      id: "vis_ch07_03", chapter: 7, title: "인지적 오류의 유형",
      source: "교재 7장 인지적 오류 설명의 시각적 재구성",
      relatedTerms: ["자의적 추론", "선택적 추상화", "과잉일반화", "개인화", "이분법적 사고"],
      width: 940, height: 350,
      nodes: [
        N("core", "인지적 오류", 385, 150, 180, 60, "navy"),
        N("arbitrary", "자의적 추론", 40, 45, 180, 56, "blue"),
        N("selective", "선택적 추상화", 250, 45, 180, 56, "teal"),
        N("overgen", "과잉일반화", 470, 45, 180, 56, "purple"),
        N("personal", "개인화", 700, 45, 180, 56, "amber"),
        N("dichotomous", "이분법적 사고", 385, 265, 180, 56, "rose")
      ],
      links: [L("core", "arbitrary"), L("core", "selective"), L("core", "overgen"), L("core", "personal"), L("core", "dichotomous")]
    },
    {
      id: "vis_ch08_03", chapter: 8, title: "치료의 세 가지 핵심조건",
      source: "교재 8장 치료의 핵심조건 설명의 시각적 재구성",
      relatedTerms: ["치료자의 일치성", "치료자의 무조건적 긍정적 존중", "공감적 이해"],
      width: 860, height: 330,
      nodes: [
        N("center", "치료의 핵심조건", 325, 138, 210, 64, "navy"),
        N("congruence", "일치성(진솔성)", 55, 45, 205, 60, "teal"),
        N("regard", "무조건적 긍정적 존중", 590, 45, 220, 60, "blue"),
        N("empathy", "공감적 이해", 320, 250, 210, 60, "purple")
      ],
      links: [L("center", "congruence"), L("center", "regard"), L("center", "empathy")]
    },
    {
      id: "vis_ch09_03", chapter: 9, title: "프랭클의 세 가지 가치",
      source: "교재 9장 의미치료(창조·경험·태도의 가치) 설명의 시각적 재구성",
      relatedTerms: ["의미치료", "창조적 가치", "경험적 가치", "태도적 가치"],
      width: 860, height: 340,
      nodes: [
        N("center", "삶의 의미 실현\n(의미치료)", 320, 138, 220, 66, "navy"),
        N("creative", "창조적 가치\n일·창조·기여", 55, 45, 205, 66, "teal"),
        N("experiential", "경험적 가치\n사랑·예술·자연", 595, 45, 205, 66, "blue"),
        N("attitudinal", "태도적 가치\n고통에 대한 태도 선택", 315, 252, 230, 66, "purple")
      ],
      links: [L("center", "creative"), L("center", "experiential"), L("center", "attitudinal")]
    },
    {
      id: "vis_ch10_03", chapter: 10, title: "접촉경계 장애의 유형",
      source: "교재 10장 접촉경계 장애 설명의 시각적 재구성",
      relatedTerms: ["내사", "투사", "융합", "반전", "편향", "접촉경계 장애"],
      width: 940, height: 350,
      nodes: [
        N("core", "접촉경계 장애", 385, 150, 180, 60, "navy"),
        N("introjection", "내사", 40, 45, 180, 56, "blue"),
        N("projection", "투사", 250, 45, 180, 56, "teal"),
        N("confluence", "융합", 470, 45, 180, 56, "purple"),
        N("retroflection", "반전", 700, 45, 180, 56, "amber"),
        N("deflection", "편향", 385, 265, 180, 56, "rose")
      ],
      links: [L("core", "introjection"), L("core", "projection"), L("core", "confluence"), L("core", "retroflection"), L("core", "deflection")]
    },
    {
      id: "vis_ch11_03", chapter: 11, title: "선택이론의 다섯 가지 기본욕구",
      source: "교재 11장 기본욕구 설명의 시각적 재구성",
      relatedTerms: ["생존 욕구", "사랑과 소속 욕구", "힘 욕구", "자유 욕구", "즐거움 욕구"],
      width: 940, height: 350,
      nodes: [
        N("core", "기본욕구\n(선택이론)", 370, 150, 200, 64, "navy"),
        N("survival", "생존", 40, 45, 175, 56, "rose"),
        N("belonging", "사랑과 소속", 250, 45, 185, 56, "teal"),
        N("power", "힘(성취)", 490, 45, 175, 56, "blue"),
        N("freedom", "자유", 720, 45, 175, 56, "amber"),
        N("fun", "즐거움", 385, 265, 175, 56, "purple")
      ],
      links: [L("core", "survival"), L("core", "belonging"), L("core", "power"), L("core", "freedom"), L("core", "fun")]
    },
    {
      id: "vis_ch12_03", chapter: 12, title: "보웬의 다세대 가족치료 핵심개념",
      source: "교재 12장 Bowen 가족체계 이론의 시각적 재구성",
      relatedTerms: ["자기분화", "삼각관계", "가족투사과정", "다세대 전수과정"],
      width: 900, height: 360,
      nodes: [
        N("center", "Bowen 가족체계 이론", 330, 150, 240, 64, "navy"),
        N("differentiation", "자기분화", 55, 45, 190, 58, "teal"),
        N("triangle", "삼각관계", 355, 45, 190, 58, "blue"),
        N("projection", "가족투사과정", 655, 45, 190, 58, "purple"),
        N("transmission", "다세대 전수과정", 340, 268, 220, 58, "amber")
      ],
      links: [L("center", "differentiation"), L("center", "triangle"), L("center", "projection"), L("center", "transmission")]
    },
    {
      id: "vis_ch13_03", chapter: 13, title: "Wilber의 4상한(AQAL)",
      source: "교재 13장 통합심리학의 4상한 설명의 시각적 재구성",
      relatedTerms: ["통합심리학", "자아초월 심리치료"],
      width: 860, height: 440,
      groups: [
        G("내면(주관)", 90, 55, 300, 34, "sky"),
        G("외면(객관)", 470, 55, 300, 34, "sky")
      ],
      nodes: [
        N("topleft", "좌상 '나(I)'\n개인·내면(의식)", 90, 100, 300, 105, "teal"),
        N("topright", "우상 '그것(It)'\n개인·외면(행동)", 470, 100, 300, 105, "blue"),
        N("botleft", "좌하 '우리(We)'\n집단·내면(문화)", 90, 240, 300, 105, "purple"),
        N("botright", "우하 '그것들(Its)'\n집단·외면(사회)", 470, 240, 300, 105, "amber")
      ],
      links: []
    },
    {
      id: "vis_ch14_03", chapter: 14, title: "공통요인 통합모델(REMA)",
      source: "교재 14장 공통요인(REMA) 설명의 시각적 재구성",
      relatedTerms: ["공통요인", "공통요인 이론", "치료적 관계"],
      width: 950, height: 300,
      nodes: [
        N("r", "관계\nRelationship", 35, 60, 185, 66, "teal"),
        N("e", "노출\nExposure", 255, 60, 185, 66, "blue"),
        N("m", "숙달\nMastery", 475, 60, 185, 66, "purple"),
        N("a", "귀인\nAttribution", 695, 60, 185, 66, "amber"),
        N("change", "지속적인 치료적 변화", 360, 190, 260, 64, "navy")
      ],
      links: [L("r", "e"), L("e", "m"), L("m", "a"), L("a", "change")]
    }
  ];

  /* 형식: [id, visualId, type, hiddenNodeIds, prompt, choices, answerIndex, explanation, difficulty] */
  const rawVisualQuestions = {
    1: [
      ["vq_ch01_001", "vis_ch01_01", "label", ["middle"], "물음표에 들어갈 치료 단계는?", ["초기 단계", "중기 단계", "종결 단계", "추수회기"], 1, "중기 단계에서는 치료계획을 실행하고 기법을 적용하며 효과를 평가한다.", "하"],
      ["vq_ch01_002", "vis_ch01_01", "sequence", [], "치료과정의 일반적 순서로 가장 적절한 것은?", ["초기→중기→종결→추수", "중기→초기→추수→종결", "초기→종결→중기→추수", "추수→초기→중기→종결"], 0, "문제 이해와 관계 형성에서 시작하여 개입, 종결, 효과 확인의 순서로 진행된다.", "하"],
      ["vq_ch01_003", "vis_ch01_02", "label", ["growth"], "도식의 물음표에 해당하는 심리치료 목표는?", ["치료자의 권위 강화", "심리적 성장과 성숙", "내담자의 의존 증대", "과거 경험의 완전한 삭제"], 1, "심리치료의 세 목표는 증상 해결, 적응능력 향상, 심리적 성장과 성숙이다.", "하"],
      ["vq_ch01_004", "vis_ch01_02", "errorDetection", [], "도식에 포함되지 않는 심리치료의 목표는?", ["심리적 문제와 증상의 해결", "심리사회적 적응능력 향상", "심리적 성장과 성숙", "치료자가 내담자의 결정을 대신함"], 3, "치료자는 내담자의 결정을 대신하는 것이 아니라 자율적인 변화와 성장을 돕는다.", "중"],
      ["vq_ch01_005", "vis_ch01_03", "label", ["interaction"], "내담자와 치료자가 신뢰·협력 속에 맺는 물음표 요소는?", ["치료적 상호작용", "무조건 자극", "집단 무의식", "전체행동"], 0, "심리치료·상담은 내담자, 치료자, 그리고 이들의 치료적 상호작용으로 구성된다.", "하"],
      ["vq_ch01_006", "vis_ch01_03", "relationship", [], "심리치료·상담을 구성하는 세 가지 기본요소로 옳은 것은?", ["내담자, 치료자, 이들의 상호작용", "원초아, 자아, 초자아", "생존, 사랑, 힘", "사고, 감정, 감각"], 0, "심리치료와 상담은 내담자·치료자·상호작용의 세 요소로 정의된다.", "중"],
      ["vq_ch01_007", "vis_ch01_01", "interpretation", [], "치료 초기 단계가 특히 중요한 이유로 가장 적절한 것은?", ["문제 이해와 신뢰로운 관계 형성이 이후 치료 전체의 성패에 큰 영향을 주기 때문", "이 단계에서 모든 증상이 사라지기 때문", "초기에 약물 용량을 결정하기 때문", "초기 이후에는 평가가 필요 없기 때문"], 0, "초기의 문제 이해·평가와 치료관계 형성은 이후 개입의 토대가 된다.", "상"],
      ["vq_ch01_008", "vis_ch01_02", "interpretation", [], "심리치료의 목표가 증상 제거에만 한정되지 않는 이유는?", ["적응능력 향상과 심리적 성장·성숙까지 지향하기 때문", "증상은 치료 대상이 아니기 때문", "목표가 오직 하나뿐이기 때문", "성장은 치료와 무관하기 때문"], 0, "심리치료는 증상 해결을 넘어 적응 향상과 심리적 성장을 함께 추구한다.", "중"]
    ],
    2: [
      ["vq_ch02_001", "vis_ch02_01", "label", ["preconscious"], "의식과 무의식 사이의 물음표 영역은?", ["원초아", "전의식", "초자아", "자기"], 1, "전의식은 현재 의식되지는 않지만 주의를 기울이면 인식할 수 있는 영역이다.", "하"],
      ["vq_ch02_002", "vis_ch02_01", "relationship", [], "지형학적 모델에 대한 설명으로 가장 적절한 것은?", ["무의식은 언제나 직접 자각된다.", "전의식의 내용은 노력하면 의식될 수 있다.", "의식은 억압된 충동만으로 구성된다.", "세 영역은 서로 아무 영향도 주지 않는다."], 1, "전의식은 평소 자각되지 않더라도 주의를 기울이면 의식화될 수 있다.", "중"],
      ["vq_ch02_003", "vis_ch02_02", "label", ["ego"], "원초아·초자아·외부 현실의 요구를 중재하는 구조는?", ["자아", "전의식", "리비도", "죽음 본능"], 0, "자아는 현실원리에 따라 원초아의 욕구, 초자아의 기준, 외부 현실을 조정한다.", "하"],
      ["vq_ch02_004", "vis_ch02_02", "errorDetection", [], "삼원구조에 관한 설명 중 옳지 않은 것은?", ["원초아는 쾌락원리를 따른다.", "자아는 현실을 고려한다.", "초자아는 도덕적 기준과 관련된다.", "자아는 원초아의 충동을 무조건 즉시 충족한다."], 3, "자아는 충동을 무조건 충족하지 않고 현실적 조건을 고려해 조정한다.", "중"],
      ["vq_ch02_005", "vis_ch02_03", "label", ["phallic"], "항문기와 잠복기 사이의 물음표 발달단계는?", ["남근기", "성기기", "구강기", "생식기"], 0, "심리성적 발달은 구강기·항문기·남근기·잠복기·성기기 순으로 진행된다.", "하"],
      ["vq_ch02_006", "vis_ch02_03", "sequence", [], "심리성적 발달단계의 순서로 옳은 것은?", ["구강기→항문기→남근기→잠복기→성기기", "항문기→구강기→남근기→성기기→잠복기", "남근기→구강기→항문기→잠복기→성기기", "구강기→남근기→항문기→성기기→잠복기"], 0, "쾌락을 추구하는 신체부위가 입→항문→성기로 옮겨가며 발달한다.", "중"],
      ["vq_ch02_007", "vis_ch02_02", "modelIdentification", [], "원초아·자아·초자아의 삼원구조를 제시한 인물은?", ["Freud", "Jung", "Adler", "Rogers"], 0, "성격의 삼원구조 이론은 Freud가 제시한 정신분석의 핵심 모델이다.", "하"],
      ["vq_ch02_008", "vis_ch02_03", "interpretation", [], "남근기의 갈등이 성인기 신경증과 연결된다고 보는 근거로 가장 적절한 것은?", ["오이디푸스 콤플렉스의 미해결 갈등이 무의식에 남아 반복되기 때문", "남근기에 조건형성이 일어나기 때문", "남근기에 자아가 소멸하기 때문", "남근기가 마지막 발달단계이기 때문"], 0, "남근기의 오이디푸스 갈등이 해결되지 못하면 무의식에 남아 이후 신경증의 뿌리가 된다.", "상"]
    ],
    3: [
      ["vq_ch03_001", "vis_ch03_01", "label", ["self"], "정신 전체의 중심이자 통합 원리인 물음표 개념은?", ["자아", "페르소나", "자기(Self)", "그림자"], 2, "자기는 의식과 무의식을 포괄하는 정신 전체의 중심이자 통합 원리이다.", "하"],
      ["vq_ch03_002", "vis_ch03_01", "relationship", [], "도식에 대한 설명으로 가장 적절한 것은?", ["페르소나는 집단 무의식의 중심이다.", "그림자는 의식이 받아들이지 않은 성향과 관련된다.", "자아는 정신 전체와 완전히 동일하다.", "아니마·아니무스는 외부 현실만을 뜻한다."], 1, "그림자는 자아가 받아들이기 어려워 무의식에 남겨 둔 성향을 포함한다.", "중"],
      ["vq_ch03_003", "vis_ch03_02", "label", ["individuation"], "의식과 무의식의 통합을 지향하는 마지막 과정은?", ["억압", "개성화", "조건형성", "탈융합"], 1, "개성화는 무의식의 여러 측면을 의식과 통합하여 온전한 자기실현으로 나아가는 과정이다.", "하"],
      ["vq_ch03_004", "vis_ch03_02", "sequence", [], "개성화의 방향을 가장 적절하게 나타낸 것은?", ["외부 적응→내면 전환→무의식과 대면→통합", "통합→외부 적응→무의식 억압→내면 전환", "무의식 제거→외부 적응→통합→퇴행", "내면 전환→외부 적응 포기→자아 소멸→통합"], 0, "인생 전반기의 외부 적응과 자아 강화 이후 내면으로 전환하여 무의식과 대면하고 통합해 간다.", "중"],
      ["vq_ch03_005", "vis_ch03_03", "label", ["intuition"], "감각과 함께 비합리적 기능에 속하는 물음표 기능은?", ["직관", "사고", "감정", "페르소나"], 0, "융은 감각과 직관을 비합리적 기능, 사고와 감정을 합리적 기능으로 구분했다.", "중"],
      ["vq_ch03_006", "vis_ch03_03", "relationship", [], "융의 심리적 기능에 대한 설명으로 옳은 것은?", ["사고·감정은 합리적, 감각·직관은 비합리적 기능이다", "네 기능 모두 합리적 기능이다", "감각과 직관은 판단 기능이다", "사고와 감정은 지각 기능이다"], 0, "사고·감정은 판단(합리), 감각·직관은 지각(비합리) 기능이다.", "중"],
      ["vq_ch03_007", "vis_ch03_03", "modelIdentification", [], "외향·내향의 태도와 네 가지 심리기능으로 성격유형론을 제시한 인물은?", ["Jung", "Freud", "Beck", "Perls"], 0, "융의 성격유형론은 MBTI의 이론적 기반이 되었다.", "하"],
      ["vq_ch03_008", "vis_ch03_01", "interpretation", [], "그림자를 의식으로 통합하는 것이 중요한 이유로 가장 적절한 것은?", ["억압된 그림자를 자각·수용해야 전체성과 개성화로 나아갈 수 있기 때문", "그림자는 페르소나와 동일하기 때문", "그림자를 완전히 제거해야 하기 때문", "그림자는 의식의 중심이기 때문"], 0, "그림자를 수용해 통합하는 것은 정신의 전체성과 개성화에 필수적이다.", "상"]
    ],
    4: [
      ["vq_ch04_001", "vis_ch04_01", "label", ["compensation"], "열등감과 우월성 추구 사이의 물음표 과정은?", ["투사", "보상", "소거", "자기실현"], 1, "열등감은 부족함을 극복하려는 보상 노력과 우월성 추구의 동기가 될 수 있다.", "하"],
      ["vq_ch04_002", "vis_ch04_01", "relationship", [], "사회적 관심이 충분한 우월성 추구의 결과로 가장 적절한 것은?", ["공동체에 기여하는 건설적 생활양식", "타인을 지배하는 사적 논리", "열등감의 완전한 부정", "현실과의 접촉 중단"], 0, "사회적 관심과 결합된 우월성 추구는 공동체에 기여하는 건설적 생활양식으로 이어진다.", "중"],
      ["vq_ch04_003", "vis_ch04_02", "label", ["insight"], "역동 탐색 다음, 재정향 이전의 단계는?", ["통찰 촉진", "추수회기", "자유연상", "노출"], 0, "생활양식과 목표를 탐색한 뒤 내담자의 통찰을 촉진하고 재정향으로 나아간다.", "하"],
      ["vq_ch04_004", "vis_ch04_02", "sequence", [], "아들러 치료의 네 단계 순서로 옳은 것은?", ["관계 형성→역동 탐색→통찰 촉진→재정향", "역동 탐색→재정향→관계 형성→통찰", "통찰→관계 형성→역동 탐색→재정향", "관계 형성→재정향→역동 탐색→통찰"], 0, "협력적 관계를 세우고 역동을 탐색한 후 통찰을 촉진하여 새로운 방향의 행동을 실천한다.", "중"],
      ["vq_ch04_005", "vis_ch04_03", "label", ["love"], "일·우정과 함께 아들러가 제시한 물음표 인생과제는?", ["사랑", "보상", "전이", "소거"], 0, "아들러는 일(직업)·우정(사회)·사랑(친밀)을 세 가지 인생과제로 보았다.", "하"],
      ["vq_ch04_006", "vis_ch04_03", "modelIdentification", [], "일·우정·사랑의 인생과제와 사회적 관심을 강조한 인물은?", ["Adler", "Freud", "Rogers", "Ellis"], 0, "인생과제와 사회적 관심(공동체감)은 아들러 개인심리학의 핵심이다.", "하"],
      ["vq_ch04_007", "vis_ch04_01", "interpretation", [], "동일한 열등감이 건설적 생활양식으로도, 부적응으로도 이어질 수 있는 이유는?", ["사회적 관심과 결합되는지 여부에 따라 방향이 달라지기 때문", "열등감은 언제나 병적이기 때문", "보상이라는 과정이 존재하지 않기 때문", "우월성 추구가 불가능하기 때문"], 0, "열등감 보상이 사회적 관심과 결합되면 건설적으로, 그렇지 못하면 부적응으로 이어진다.", "상"],
      ["vq_ch04_008", "vis_ch04_03", "relationship", [], "인생과제에 대한 설명으로 옳은 것은?", ["일·우정·사랑의 과제 수행에는 사회적 관심이 요구된다", "인생과제는 사랑 하나뿐이다", "과제는 사회와 무관한 개인 내적 문제다", "과제 회피가 건강의 지표다"], 0, "세 가지 인생과제의 건강한 수행에는 공동체감(사회적 관심)이 필요하다.", "중"]
    ],
    5: [
      ["vq_ch05_001", "vis_ch05_01", "label", ["cs"], "조건형성 후 학습된 반응을 유발하는 물음표 자극은?", ["무조건 자극", "조건 자극", "무조건 반응", "강화물"], 1, "처음에는 중성이던 자극이 무조건 자극과 결합된 뒤 조건 자극이 된다.", "하"],
      ["vq_ch05_002", "vis_ch05_01", "sequence", [], "고전적 조건형성 과정을 가장 적절히 설명한 것은?", ["중성 자극과 무조건 자극의 반복 결합 후 중성 자극이 조건 자극이 된다.", "조건 반응이 먼저 생긴 뒤 무조건 자극이 학습된다.", "반응 뒤 보상을 주어 행동 빈도를 높인다.", "관찰만으로 새로운 행동을 습득한다."], 0, "고전적 조건형성은 중성 자극과 무조건 자극의 반복 결합으로 학습된 조건반응이 나타나는 과정이다.", "중"],
      ["vq_ch05_003", "vis_ch05_02", "label", ["relief"], "회피행동을 강화하여 공포를 유지시키는 물음표 과정은?", ["정적 처벌", "부적 강화", "일반화 소거", "대리학습"], 1, "회피 직후 불안이 감소하면 그 회피행동이 부적으로 강화되어 공포가 유지된다.", "중"],
      ["vq_ch05_004", "vis_ch05_02", "interpretation", [], "도식에서 회피행동이 공포를 유지하는 이유는?", ["불안 감소가 회피를 강화해 대상이 안전함을 새로 학습할 기회를 막기 때문에", "회피할수록 혐오 자극이 반드시 강해지기 때문에", "회피가 무조건 자극을 제거하지 못하기 때문에", "공포와 회피 사이에는 아무 관계가 없기 때문에"], 0, "회피는 즉각 불안을 낮추지만 교정학습을 막고 회피 자체를 강화해 장기적으로 공포를 유지한다.", "상"],
      ["vq_ch05_005", "vis_ch05_03", "label", ["negReinf"], "불쾌자극을 제거해 행동을 증가시키는 물음표는?", ["부적 강화", "정적 처벌", "정적 강화", "부적 처벌"], 0, "부적 강화는 불쾌자극을 제거하여 행동의 빈도를 높인다.", "중"],
      ["vq_ch05_006", "vis_ch05_03", "errorDetection", [], "강화와 처벌에 대한 설명 중 옳지 않은 것은?", ["정적 강화—선호자극 제시로 행동 증가", "부적 강화—불쾌자극 제거로 행동 증가", "정적 처벌—불쾌자극 제시로 행동 감소", "부적 강화—불쾌자극 제시로 행동 감소"], 3, "부적 강화는 불쾌자극의 '제거'로 행동을 증가시키는 것이다.", "중"],
      ["vq_ch05_007", "vis_ch05_01", "modelIdentification", [], "행동의 결과가 빈도를 바꾼다는 조작적 조건형성을 체계화한 인물은?", ["Skinner", "Freud", "Rogers", "Beck"], 0, "조작적 조건형성은 B. F. Skinner가 체계화하였다.", "하"],
      ["vq_ch05_008", "vis_ch05_03", "interpretation", [], "부적 강화와 처벌을 혼동하기 쉬운 이유와 구분 기준으로 가장 적절한 것은?", ["둘 다 불쾌자극과 관련되지만, 부적 강화는 행동을 증가시키고 처벌은 감소시킨다", "둘 다 행동을 증가시킨다", "부적 강화는 선호자극을 제시하는 것이다", "처벌은 항상 행동을 증가시킨다"], 0, "'부적'은 자극 제거를, '강화/처벌'은 행동 증가/감소를 뜻한다.", "상"]
    ],
    6: [
      ["vq_ch06_001", "vis_ch06_01", "label", ["b"], "선행사건과 정서·행동 결과 사이를 매개하는 것은?", ["신념", "강화", "전이", "실현경향성"], 0, "REBT에서는 사건 자체보다 그 사건에 대한 신념과 해석이 결과를 매개한다.", "하"],
      ["vq_ch06_002", "vis_ch06_01", "relationship", [], "동일한 선행사건이 다른 결과를 낳을 수 있는 이유는?", ["사건에 대한 신념이 다를 수 있기 때문에", "모든 정서는 무조건반응이기 때문에", "선행사건은 결과에 전혀 관계없기 때문에", "결과가 신념보다 항상 먼저이기 때문에"], 0, "합리적 신념과 비합리적 신념은 같은 사건에서도 서로 다른 정서·행동 결과를 낳는다.", "중"],
      ["vq_ch06_003", "vis_ch06_02", "label", ["d"], "비합리적 신념을 적극적으로 검토하고 반박하는 D 단계는?", ["논박", "탈감작", "전이분석", "재귀적 질문"], 0, "D는 비합리적 신념의 논리성·현실성·유용성을 검토하는 논박 단계이다.", "하"],
      ["vq_ch06_004", "vis_ch06_02", "sequence", [], "치료적 변화가 일어나는 순서로 가장 적절한 것은?", ["비합리적 신념→부적응적 결과→논박→효과적 철학→새 감정·행동", "부적응적 결과→선행사건→논박→비합리적 신념→새 감정", "논박→선행사건→비합리적 신념→효과적 철학→부적응", "효과적 철학→논박→선행사건→비합리적 결과→새 행동"], 0, "ABC를 확인한 뒤 D의 논박을 거쳐 E의 효과적 철학과 F의 새로운 감정·행동을 형성한다.", "중"],
      ["vq_ch06_005", "vis_ch06_03", "label", ["others"], "자신·세상과 함께 비합리적 당위의 대상이 되는 물음표는?", ["타인에 대한 당위", "무조건적 존중", "조건 자극", "전체행동"], 0, "당위적 요구는 자신·타인·세상에 대한 절대적 요구로 나타난다.", "중"],
      ["vq_ch06_006", "vis_ch06_03", "modelIdentification", [], "비합리적 신념과 당위적 요구를 강조한 REBT의 창시자는?", ["Ellis", "Beck", "Rogers", "Perls"], 0, "합리적 정서행동치료(REBT)는 Albert Ellis가 창시했다.", "하"],
      ["vq_ch06_007", "vis_ch06_03", "interpretation", [], "당위적 요구가 부적응을 초래한다고 보는 이유로 가장 적절한 것은?", ["'반드시 ~해야 한다'는 경직된 절대적 요구가 파국화·자기비하로 이어지기 때문", "당위는 현실을 정확히 반영하기 때문", "당위가 항상 동기를 높이기 때문", "당위는 정서와 무관하기 때문"], 0, "경직된 당위적 요구는 파국화, 좌절인내 부족, 자기비하 등 비합리적 신념을 낳는다.", "상"],
      ["vq_ch06_008", "vis_ch06_02", "errorDetection", [], "ABCDEF 모델에 대한 설명 중 옳지 않은 것은?", ["A는 선행사건이다", "B는 신념이다", "D는 비합리적 신념의 논박이다", "E는 선행사건의 강화이다"], 3, "E는 논박의 효과로 얻는 효과적인 새 철학을 뜻한다.", "중"]
    ],
    7: [
      ["vq_ch07_001", "vis_ch07_01", "label", ["automatic"], "상황과 정서·행동·생리반응 사이를 매개하는 물음표는?", ["자동적 사고", "무조건 자극", "자기실현", "가족항상성"], 0, "상황에서 떠오르는 자동적 사고는 정서, 행동, 생리적 반응에 영향을 준다.", "하"],
      ["vq_ch07_002", "vis_ch07_01", "relationship", [], "핵심신념과 자동적 사고의 관계로 가장 적절한 것은?", ["핵심신념은 중간신념을 거쳐 자동적 사고에 영향을 준다.", "자동적 사고는 핵심신념과 항상 무관하다.", "핵심신념은 생리반응 뒤에만 형성된다.", "중간신념은 상황과 아무 관련이 없다."], 0, "깊은 수준의 핵심신념은 태도·규칙·가정 같은 중간신념을 통해 상황별 자동적 사고에 영향을 준다.", "중"],
      ["vq_ch07_003", "vis_ch07_02", "label", ["activation"], "중요 생활사건이 잠재된 취약성을 작동시키는 물음표 과정은?", ["신념의 활성화", "소거", "승화", "접촉경계 형성"], 0, "관련된 생활사건은 잠재되어 있던 역기능적 신념과 인지도식을 활성화할 수 있다.", "중"],
      ["vq_ch07_004", "vis_ch07_02", "sequence", [], "인지적 취약성이 증상으로 이어지는 흐름은?", ["초기 경험→신념 형성→생활사건→신념 활성화→자동적 사고와 반응", "생활사건→자동적 사고→초기 경험→신념 형성→활성화", "신념 활성화→초기 경험→생활사건→신념 제거→반응", "초기 경험→신념 제거→생활사건→무조건반응→자동적 사고"], 0, "초기 경험으로 형성된 신념은 관련 생활사건에서 활성화되어 자동적 사고와 부정적 반응을 낳을 수 있다.", "중"],
      ["vq_ch07_005", "vis_ch07_03", "label", ["overgen"], "한두 사례로 광범위한 결론을 내리는 물음표 인지오류는?", ["과잉일반화", "개인화", "이분법적 사고", "선택적 추상화"], 0, "과잉일반화는 소수의 사건을 근거로 지나치게 일반적인 결론을 내리는 오류이다.", "중"],
      ["vq_ch07_006", "vis_ch07_03", "modelIdentification", [], "자동적 사고와 인지적 오류 개념으로 인지치료를 창시한 인물은?", ["Beck", "Ellis", "Jung", "Glasser"], 0, "인지치료와 인지모델은 Aaron Beck이 발전시켰다.", "하"],
      ["vq_ch07_007", "vis_ch07_03", "errorDetection", [], "다음 중 이 도식의 인지적 오류 유형이 아닌 것은?", ["자의적 추론", "선택적 추상화", "개인화", "무조건적 긍정적 존중"], 3, "무조건적 긍정적 존중은 인간중심치료의 개념으로 인지오류가 아니다.", "중"],
      ["vq_ch07_008", "vis_ch07_01", "interpretation", [], "같은 상황에서 사람마다 정서가 다른 이유를 인지모델로 설명하면?", ["상황 자체가 아니라 그에 대한 자동적 사고가 정서를 매개하기 때문", "상황이 정서를 직접 결정하기 때문", "정서는 생리반응과 무관하기 때문", "핵심신념은 존재하지 않기 때문"], 0, "인지모델에서는 상황의 해석(자동적 사고)이 정서·행동·생리반응을 좌우한다.", "상"]
    ],
    8: [
      ["vq_ch08_001", "vis_ch08_01", "label", ["conditions"], "경험을 왜곡한 자기개념과 불일치로 이어질 수 있는 물음표는?", ["가치의 조건", "무조건적 긍정적 존중", "자기실현 경향성", "공감적 이해"], 0, "타인의 사랑과 인정을 얻기 위한 가치의 조건을 내면화하면 실제 경험을 부인하거나 왜곡할 수 있다.", "중"],
      ["vq_ch08_002", "vis_ch08_01", "interpretation", [], "무조건적 긍정적 존중이 적응을 돕는 경로는?", ["경험에 열린 자기개념과 일치를 촉진한다.", "모든 경험을 가치조건에 맞게 왜곡한다.", "내담자의 선택을 치료자가 대신한다.", "불일치를 의도적으로 증가시킨다."], 0, "무조건적 존중은 자신의 경험을 있는 그대로 받아들이고 자기개념과 경험의 일치를 높이는 데 기여한다.", "중"],
      ["vq_ch08_003", "vis_ch08_02", "label", ["defense"], "자기표현 증가 뒤 경험에 대한 개방성을 높이는 물음표 변화는?", ["방어 감소", "가치조건 강화", "자기부정 증가", "외적 평가 의존"], 0, "자기를 더 잘 표현하면 방어가 줄고 경험에 대한 개방성이 커지는 긍정적 순환이 일어난다.", "하"],
      ["vq_ch08_004", "vis_ch08_02", "sequence", [], "긍정적 변화의 순서로 가장 적절한 것은?", ["자기인식→자기수용→자기표현→방어 감소→경험에 대한 개방성", "자기수용→방어 증가→자기표현 감소→개방성 감소→자기인식", "자기표현→가치조건 강화→방어 증가→자기수용→개방성", "개방성→자기부정→방어 증가→자기표현→자기인식"], 0, "교재의 순환은 자기인식, 자기수용, 자기표현, 방어 감소, 경험에 대한 개방성 증가로 이어진다.", "중"],
      ["vq_ch08_005", "vis_ch08_03", "label", ["empathy"], "일치성·무조건적 긍정적 존중과 함께 제시되는 물음표 핵심조건은?", ["공감적 이해", "해석", "직면", "논박"], 0, "로저스의 세 가지 핵심조건은 일치성, 무조건적 긍정적 존중, 공감적 이해이다.", "하"],
      ["vq_ch08_006", "vis_ch08_03", "modelIdentification", [], "치료의 세 가지 핵심조건(일치성·무조건적 존중·공감)을 제시한 인물은?", ["Rogers", "Freud", "Ellis", "Yalom"], 0, "치료의 핵심조건은 Carl Rogers의 인간중심치료에서 제시되었다.", "하"],
      ["vq_ch08_007", "vis_ch08_03", "relationship", [], "치료의 핵심조건에 대한 설명으로 옳은 것은?", ["일치성·무조건적 긍정적 존중·공감적 이해가 변화를 촉진한다", "해석과 논박이 핵심조건이다", "조건적 존중이 핵심조건이다", "진단이 핵심조건이다"], 0, "세 가지 핵심조건이 갖추어질 때 내담자의 성장이 촉진된다.", "중"],
      ["vq_ch08_008", "vis_ch08_01", "interpretation", [], "가치의 조건이 부적응을 초래하는 경로로 가장 적절한 것은?", ["인정을 얻기 위해 실제 경험을 부인·왜곡하여 자기개념과 경험이 불일치하기 때문", "가치의 조건이 유기체적 경험을 강화하기 때문", "무조건적 존중이 왜곡을 낳기 때문", "일치가 부적응을 낳기 때문"], 0, "가치의 조건을 내면화하면 경험을 왜곡·부인하게 되어 불일치가 커진다.", "상"]
    ],
    9: [
      ["vq_ch09_001", "vis_ch09_01", "label", ["mitwelt"], "타인과의 관계 속에서 살아가는 세계는?", ["주변세계", "공존세계", "고유세계", "좋은 세계"], 1, "공존세계는 다른 인간들과 관계를 맺고 함께 살아가는 차원을 뜻한다.", "하"],
      ["vq_ch09_002", "vis_ch09_01", "errorDetection", [], "세 가지 세계의 연결로 옳지 않은 것은?", ["주변세계—자연·생물학적 환경", "공존세계—타인과의 관계", "고유세계—자기 자신과의 관계", "고유세계—조건 자극과 반응의 결합"], 3, "조건 자극과 반응의 결합은 행동치료의 학습 개념이며 고유세계의 의미가 아니다.", "중"],
      ["vq_ch09_003", "vis_ch09_02", "label", ["freedom"], "선택의 근거를 스스로 만들고 그 결과에 책임져야 함과 관련된 관심은?", ["죽음", "자유와 책임", "실존적 고립", "무의미"], 1, "실존적 자유는 정해진 구조가 없는 상황에서 선택하고 그 선택에 책임지는 문제를 포함한다.", "중"],
      ["vq_ch09_004", "vis_ch09_02", "modelIdentification", [], "도식의 네 항목을 궁극적 관심으로 제시한 실존치료자는?", ["Yalom", "Skinner", "Rogers", "Beck"], 0, "Yalom은 죽음, 자유, 고립, 무의미를 인간이 직면하는 네 가지 궁극적 관심으로 제시했다.", "하"],
      ["vq_ch09_005", "vis_ch09_03", "label", ["attitudinal"], "창조적·경험적 가치와 함께 프랭클이 제시한 물음표 가치는?", ["태도적 가치", "조건적 가치", "쾌락적 가치", "도구적 가치"], 0, "프랭클은 창조적·경험적·태도적 가치를 통해 삶의 의미를 실현한다고 보았다.", "중"],
      ["vq_ch09_006", "vis_ch09_03", "modelIdentification", [], "삶의 의미와 세 가지 가치(창조·경험·태도)를 강조한 의미치료 창시자는?", ["Frankl", "Yalom", "Perls", "Beck"], 0, "의미치료(로고테라피)는 Viktor Frankl이 창시했다.", "중"],
      ["vq_ch09_007", "vis_ch09_03", "interpretation", [], "바꿀 수 없는 고통 속에서도 의미를 실현할 수 있다고 보는 근거는?", ["고통에 대해 어떤 태도를 취할지 선택하는 태도적 가치를 통해서", "고통을 완전히 제거함으로써", "창조적 가치만이 의미를 주기 때문", "의미는 외부에서 주어지기 때문"], 0, "변화시킬 수 없는 운명에 대해 취하는 태도(태도적 가치)로도 의미를 실현할 수 있다.", "상"],
      ["vq_ch09_008", "vis_ch09_01", "relationship", [], "실존적 존재의 세 가지 세계에 대한 설명으로 옳은 것은?", ["주변·공존·고유세계는 인간 존재가 동시에 관계 맺는 차원이다", "셋 중 하나만 실재한다", "고유세계는 자연환경을 뜻한다", "공존세계는 자기 자신과의 관계다"], 0, "인간은 주변세계·공존세계·고유세계와 동시에 관계 맺으며 존재한다.", "중"]
    ],
    10: [
      ["vq_ch10_001", "vis_ch10_01", "label", ["figure"], "현재의 두드러진 욕구가 조직되어 주의의 중심이 된 것은?", ["전경", "배경", "무의식", "강화계획"], 0, "게슈탈트치료에서 현재 가장 중요한 욕구와 관련된 경험은 전경으로 떠오른다.", "하"],
      ["vq_ch10_002", "vis_ch10_01", "relationship", [], "전경과 배경에 대한 설명으로 가장 적절한 것은?", ["욕구에 따라 전경과 배경은 역동적으로 바뀔 수 있다.", "전경은 항상 같은 내용으로 고정된다.", "배경은 경험에서 완전히 제거된 영역이다.", "전경 형성은 접촉과 무관하다."], 0, "현재의 욕구가 달라지면 새로운 게슈탈트가 전경으로 떠오르고 이전 전경은 배경으로 물러난다.", "중"],
      ["vq_ch10_003", "vis_ch10_02", "label", ["energy"], "알아차림 다음에 행동을 준비하며 힘이 모이는 단계는?", ["에너지 동원", "완결·물러남", "배경", "투사"], 0, "욕구를 알아차리면 이를 충족하기 위한 에너지가 동원되고 행동으로 이어진다.", "하"],
      ["vq_ch10_004", "vis_ch10_02", "sequence", [], "알아차림-접촉 주기의 흐름으로 옳은 것은?", ["배경→감각→알아차림→에너지 동원→행동→접촉→완결", "알아차림→배경→접촉→감각→행동→완결", "접촉→행동→감각→에너지 동원→배경→알아차림", "배경→행동→감각→접촉→알아차림→에너지 동원"], 0, "배경에서 감각이 떠오르고 이를 알아차린 뒤 에너지를 동원해 행동하고 접촉하여 게슈탈트를 완결한다.", "중"],
      ["vq_ch10_005", "vis_ch10_03", "label", ["confluence"], "자신과 타인의 경계를 구분하지 못하는 물음표 접촉경계 장애는?", ["융합", "내사", "투사", "반전"], 0, "융합은 자신과 타인의 경계를 구분하지 못하고 차이를 회피하는 접촉경계 장애이다.", "중"],
      ["vq_ch10_006", "vis_ch10_03", "modelIdentification", [], "전경-배경과 접촉경계 장애 개념을 제시한 게슈탈트 치료 창시자는?", ["Perls", "Rogers", "Ellis", "Bowen"], 0, "게슈탈트 치료는 Fritz Perls가 창시했다.", "하"],
      ["vq_ch10_007", "vis_ch10_03", "errorDetection", [], "다음 중 접촉경계 장애에 해당하지 않는 것은?", ["내사", "투사", "반전", "자유연상"], 3, "자유연상은 정신분석의 기법이며 접촉경계 장애가 아니다.", "중"],
      ["vq_ch10_008", "vis_ch10_02", "interpretation", [], "미해결 과제가 현재 적응을 방해한다고 보는 이유로 가장 적절한 것은?", ["완결되지 못한 게슈탈트가 전경으로 계속 떠올라 지금-여기의 접촉을 방해하기 때문", "과거는 현재와 전혀 무관하기 때문", "배경이 사라지기 때문", "접촉은 항상 자동으로 완결되기 때문"], 0, "완결되지 않은 게슈탈트(미해결 과제)는 반복적으로 전경화되어 현재의 알아차림과 접촉을 방해한다.", "상"]
    ],
    11: [
      ["vq_ch11_001", "vis_ch11_01", "label", ["comparison"], "좋은 세계와 지각된 세계의 차이를 확인하는 곳은?", ["비교장소", "전의식", "접촉경계", "가족투사과정"], 0, "비교장소에서는 원하는 좋은 세계의 그림과 현재 지각된 세계를 비교한다.", "하"],
      ["vq_ch11_002", "vis_ch11_01", "interpretation", [], "선택이론에서 전체행동이 시작되는 이유로 가장 적절한 것은?", ["원하는 것과 지각된 현실의 차이를 줄이기 위해", "무의식적 갈등을 완전히 억압하기 위해", "조건 자극을 무조건 자극으로 바꾸기 위해", "가족의 세대 간 경계를 없애기 위해"], 0, "좋은 세계와 지각된 현실 사이의 차이가 행동체계를 작동시켜 전체행동을 선택하게 한다.", "중"],
      ["vq_ch11_003", "vis_ch11_02", "label", ["thinking"], "전체행동 자동차에서 비교적 직접 선택할 수 있는 앞바퀴의 한 요소는?", ["생각하기", "느끼기", "생리적 반응", "기본욕구"], 0, "행동하기와 생각하기는 앞바퀴로 비유되며 느끼기와 생리적 반응보다 직접 통제하기 쉽다.", "하"],
      ["vq_ch11_004", "vis_ch11_02", "errorDetection", [], "전체행동의 네 요소에 포함되지 않는 것은?", ["행동하기", "생각하기", "느끼기", "꿈 해석하기"], 3, "전체행동은 행동하기, 생각하기, 느끼기, 생리적 반응의 네 요소로 이루어진다.", "하"],
      ["vq_ch11_005", "vis_ch11_03", "label", ["power"], "생존·사랑과 함께 성취·인정과 관련된 물음표 기본욕구는?", ["힘", "자유", "즐거움", "소속"], 0, "글래서의 다섯 기본욕구는 생존, 사랑과 소속, 힘, 자유, 즐거움이다.", "중"],
      ["vq_ch11_006", "vis_ch11_03", "modelIdentification", [], "선택이론과 다섯 가지 기본욕구를 제시한 현실치료 창시자는?", ["Glasser", "Perls", "Adler", "Frankl"], 0, "현실치료와 선택이론은 William Glasser가 제시했다.", "하"],
      ["vq_ch11_007", "vis_ch11_03", "errorDetection", [], "다음 중 선택이론의 기본욕구가 아닌 것은?", ["생존", "사랑과 소속", "자유", "무조건적 존중"], 3, "무조건적 존중은 인간중심치료의 개념으로 선택이론의 기본욕구가 아니다.", "중"],
      ["vq_ch11_008", "vis_ch11_01", "interpretation", [], "선택이론에서 전체행동을 '선택'이라 부르는 이유로 가장 적절한 것은?", ["행동하기·생각하기를 통해 느낌·생리까지 간접적으로 조절하며 스스로 선택하기 때문", "환경이 행동을 전적으로 결정하기 때문", "느끼기를 직접 통제하기 때문", "행동은 무의식이 결정하기 때문"], 0, "직접 통제가 쉬운 행동·사고를 바꿈으로써 느낌·생리반응까지 조절하는 선택이 가능하다.", "상"]
    ],
    12: [
      ["vq_ch12_001", "vis_ch12_01", "label", ["clearChild"], "연결과 자율성의 균형을 허용하는 경계 안의 물음표 하위체계는?", ["자녀 하위체계", "집단 무의식", "비교장소", "초자아"], 0, "가족은 부모·자녀 등 하위체계로 구성되며 명확한 경계는 적절한 교류와 자율성을 함께 허용한다.", "하"],
      ["vq_ch12_002", "vis_ch12_01", "relationship", [], "가족 경계에 관한 설명으로 가장 적절한 것은?", ["명확한 경계는 교류와 자율성의 균형을 돕는다.", "경직된 경계는 과잉 관여를 뜻한다.", "모호한 경계는 단절과 고립만을 뜻한다.", "건강한 가족에는 하위체계가 존재하지 않는다."], 0, "명확한 경계는 하위체계의 정체성을 유지하면서 필요한 상호작용이 이루어지게 한다.", "중"],
      ["vq_ch12_003", "vis_ch12_02", "label", ["child"], "부부갈등이 제3자에게 우회될 때 희생양이 되기 쉬운 물음표 인물은?", ["자녀", "치료자", "조부모만", "교사"], 0, "부부가 갈등을 직접 다루지 못하고 자녀의 문제에 초점을 맞추면 자녀가 희생양이 될 수 있다.", "하"],
      ["vq_ch12_004", "vis_ch12_02", "relationship", [], "도식의 역기능을 줄이는 방향으로 가장 적절한 것은?", ["부부가 갈등을 직접 다루고 세대 간 경계를 분명히 한다.", "자녀에게 부부관계의 책임을 맡긴다.", "부부가 자녀를 통해서만 대화한다.", "부모-자녀 경계를 완전히 없앤다."], 0, "부부 하위체계 안에서 갈등을 다루고 자녀를 삼각관계에서 벗어나게 하는 것이 중요하다.", "상"],
      ["vq_ch12_005", "vis_ch12_03", "label", ["triangle"], "두 사람 사이의 긴장에 제3자가 끌려드는 물음표 개념은?", ["삼각관계", "자기분화", "페르소나", "전경"], 0, "삼각관계는 두 사람의 불안정한 관계에 제3자가 끌어들여지는 현상이다.", "중"],
      ["vq_ch12_006", "vis_ch12_03", "modelIdentification", [], "자기분화·삼각관계 등 다세대 가족치료를 제시한 인물은?", ["Bowen", "Minuchin", "Satir", "Haley"], 0, "다세대(가족체계) 가족치료는 Murray Bowen이 제시했다.", "중"],
      ["vq_ch12_007", "vis_ch12_03", "relationship", [], "보웬 이론에 대한 설명으로 옳은 것은?", ["자기분화가 낮을수록 삼각관계에 얽히기 쉽다", "자기분화는 가족과 무관하다", "삼각관계는 언제나 건강하다", "가족투사과정은 존재하지 않는다"], 0, "자기분화 수준이 낮으면 불안 속에서 삼각관계와 투사과정에 취약해진다.", "중"],
      ["vq_ch12_008", "vis_ch12_02", "interpretation", [], "자녀가 '희생양'이 되는 삼각관계의 역기능을 줄이는 방향으로 가장 적절한 것은?", ["부부가 갈등을 직접 다루고 세대 간 경계를 분명히 하여 자녀를 삼각관계에서 분리한다", "자녀에게 부부 문제 해결을 맡긴다", "부부가 자녀를 통해서만 소통한다", "부모-자녀 경계를 완전히 없앤다"], 0, "부부 하위체계에서 갈등을 직접 다루고 경계를 분명히 해 자녀를 삼각관계에서 벗어나게 한다.", "상"]
    ],
    13: [
      ["vq_ch13_001", "vis_ch13_01", "label", ["decentering"], "생각을 사실 그 자체가 아니라 하나의 정신적 사건으로 보는 과정은?", ["탈중심화", "융합", "억압", "전이"], 0, "탈중심화는 생각과 감정을 곧바로 사실이나 자기 자신과 동일시하지 않고 관찰하는 태도이다.", "중"],
      ["vq_ch13_002", "vis_ch13_01", "relationship", [], "마음챙김이 유연한 선택을 돕는 경로로 가장 적절한 것은?", ["현재 경험을 비판단적으로 관찰하고 수용하여 자동반응을 줄인다.", "불편한 생각을 모두 제거한다.", "과거 원인을 지적으로 해석하는 데만 집중한다.", "타인이 정한 가치조건을 강화한다."], 0, "마음챙김은 현재 경험을 있는 그대로 알아차리고 수용함으로써 자동적인 반응에서 벗어날 여지를 만든다.", "중"],
      ["vq_ch13_003", "vis_ch13_02", "label", ["values"], "삶에서 중요하게 여기는 방향을 명료화하는 ACT 과정은?", ["가치", "인지적 융합", "경험회피", "처벌"], 0, "ACT에서 가치는 삶이 향할 방향을 선택하도록 돕고 전념행동의 기준이 된다.", "하"],
      ["vq_ch13_004", "vis_ch13_02", "errorDetection", [], "ACT의 심리적 유연성 과정에 포함되지 않는 것은?", ["수용", "인지적 탈융합", "전념행동", "비합리적 신념의 논박"], 3, "비합리적 신념의 논박은 REBT의 핵심기법이며 ACT의 여섯 핵심과정에는 포함되지 않는다.", "중"],
      ["vq_ch13_005", "vis_ch13_03", "label", ["botleft"], "개인·내면(좌상), 개인·외면(우상), 집단·외면(우하)과 함께 있는 물음표 상한은?", ["집단·내면 '우리(We)'", "개인 무의식", "전경", "조건반응"], 0, "윌버의 4상한은 개인/집단과 내면/외면의 두 축으로 나뉘며, 좌하 상한이 집단·내면(우리)이다.", "중"],
      ["vq_ch13_006", "vis_ch13_03", "modelIdentification", [], "4상한(AQAL)의 통합심리학을 제시한 인물은?", ["Wilber", "Freud", "Rogers", "Ellis"], 0, "통합심리학과 AQAL 모델은 Ken Wilber가 제시했다.", "중"],
      ["vq_ch13_007", "vis_ch13_03", "relationship", [], "윌버의 4상한에 대한 설명으로 옳은 것은?", ["내면-외면과 개인-집단의 두 축으로 인간을 통합적으로 조망한다", "오직 개인의 행동만 설명한다", "무의식만을 다룬다", "네 상한은 서로 무관하다"], 0, "4상한은 내면/외면·개인/집단의 조합으로 인간 경험을 통합적으로 설명한다.", "중"],
      ["vq_ch13_008", "vis_ch13_01", "interpretation", [], "마음챙김이 기존 서양 심리치료의 한계를 보완한다고 보는 핵심 이유는?", ["경험의 '내용'을 바꾸기보다 경험을 대하는 '태도'(수용·탈중심화)를 변화시키기 때문", "모든 부정적 생각을 제거하기 때문", "과거 원인 분석에만 집중하기 때문", "치료자가 답을 정해주기 때문"], 0, "마음챙김은 경험의 내용 조작이 아니라 경험을 대하는 수용적·탈중심적 태도의 변화를 지향한다.", "상"]
    ],
    14: [
      ["vq_ch14_001", "vis_ch14_01", "label", ["hope"], "네 공통요인이 함께 회복시키는 물음표는?", ["희망과 사기", "조건반응", "집단 무의식", "가치의 조건"], 0, "Frank는 신뢰관계, 치유적 장면, 설명체계, 치료절차가 희망과 사기를 회복시킨다고 보았다.", "중"],
      ["vq_ch14_002", "vis_ch14_01", "interpretation", [], "공통요인 관점에 가장 가까운 설명은?", ["서로 다른 치료에도 효과에 기여하는 공유 요소가 있다.", "모든 치료는 같은 기법만 사용한다.", "치료적 관계는 효과와 무관하다.", "치료이론은 오직 한 종류만 타당하다."], 0, "공통요인 관점은 여러 치료가 공유하는 관계, 기대, 설명, 절차 등이 효과에 기여한다고 본다.", "중"],
      ["vq_ch14_003", "vis_ch14_02", "label", ["assimilative"], "하나의 주된 이론 틀을 유지하면서 다른 접근의 기법을 흡수하는 통합은?", ["동화적 통합", "기법적 절충", "공통요인 접근", "이론적 통합"], 0, "동화적 통합은 한 이론을 기본 틀로 삼고 다른 접근의 개념이나 기법을 선택적으로 받아들인다.", "중"],
      ["vq_ch14_004", "vis_ch14_02", "errorDetection", [], "통합 접근의 연결로 옳지 않은 것은?", ["공통요인—치료들이 공유하는 효과요인 탐색", "기법적 절충—이론 통합 없이 유용한 기법 선택", "동화적 통합—주된 이론에 다른 기법 흡수", "이론적 통합—모든 이론과 기법을 무작위로 혼합"], 3, "이론적 통합은 무작위 혼합이 아니라 여러 이론의 개념을 일관된 새 체계로 결합하려는 접근이다.", "상"],
      ["vq_ch14_005", "vis_ch14_03", "label", ["m"], "관계·노출 다음, 귀인 이전의 물음표 공통요인은?", ["숙달", "전이", "소거", "페르소나"], 0, "REMA 모델은 관계·노출·숙달·귀인의 네 공통요인으로 이루어진다.", "중"],
      ["vq_ch14_006", "vis_ch14_03", "sequence", [], "REMA 공통요인 모델의 흐름으로 가장 적절한 것은?", ["관계→노출→숙달→귀인→지속적 변화", "귀인→관계→노출→숙달", "노출→관계→귀인→숙달", "숙달→귀인→관계→노출"], 0, "치료관계 속 노출이 대처의 숙달로 이어지고, 이를 자기 역량으로 귀인할 때 변화가 지속된다.", "중"],
      ["vq_ch14_007", "vis_ch14_01", "interpretation", [], "도도새 판결이 시사하는 바로 가장 적절한 것은?", ["치료 유형 간 효과 차이는 작고 공통요인의 기여가 크다는 점", "특정 한 치료가 항상 우월하다는 점", "심리치료는 효과가 없다는 점", "공통요인은 존재하지 않는다는 점"], 0, "여러 치료의 효과 차이는 크지 않으며 공통요인이 성과에 크게 기여한다.", "상"],
      ["vq_ch14_008", "vis_ch14_03", "interpretation", [], "REMA 모델에서 '귀인'이 중요한 이유로 가장 적절한 것은?", ["개선을 자신의 노력·역량으로 귀인할 때 변화가 지속되기 때문", "귀인은 관계보다 먼저 오기 때문", "귀인이 노출을 대체하기 때문", "귀인은 효과와 무관하기 때문"], 0, "내담자가 성과를 자기 역량으로 귀인할 때 치료적 변화가 유지된다.", "중"]
    ]
  };

  const visualById = new Map(visualModels.map((visual) => [visual.id, visual]));

  const visualQuestions = Object.entries(rawVisualQuestions).flatMap(([chapter, rows]) =>
    rows.map((row) => {
      const [id, visualId, type, hiddenNodeIds, prompt, choices, answerIndex, explanation, difficulty] = row;
      return Object.freeze({
        id,
        chapter: Number(chapter),
        chapterTitle: chapterTitles[Number(chapter)],
        visualId,
        type,
        typeLabel: visualQuestionTypes[type],
        hiddenNodeIds: Object.freeze([...hiddenNodeIds]),
        prompt,
        choices: Object.freeze([...choices]),
        answerIndex,
        answer: choices[answerIndex],
        explanation,
        difficulty
      });
    })
  );

  const questionById = new Map(visualQuestions.map((question) => [question.id, question]));

  const palette = {
    blue: ["#eaf3ff", "#2563eb"], teal: ["#e7f8f4", "#0f766e"], purple: ["#f2edff", "#7c3aed"],
    rose: ["#fff0f3", "#e11d48"], amber: ["#fff7df", "#b45309"], navy: ["#e8edf8", "#1e3a8a"],
    sky: ["#f3f8ff", "#93c5fd"], mint: ["#f0fdf9", "#6ee7b7"], lavender: ["#f8f5ff", "#c4b5fd"],
    neutral: ["#f8fafc", "#cbd5e1"]
  };

  function escapeXml(value) {
    return String(value)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/\"/g, "&quot;")
      .replace(/'/g, "&apos;");
  }

  function textLines(label, maxChars = 16) {
    const explicit = String(label).split("\n");
    const lines = [];
    explicit.forEach((part) => {
      if (part.length <= maxChars) {
        lines.push(part);
        return;
      }
      let current = "";
      part.split(/\s+/).forEach((word) => {
        if (!current) current = word;
        else if ((current + " " + word).length <= maxChars) current += " " + word;
        else {
          lines.push(current);
          current = word;
        }
      });
      if (current) lines.push(current);
    });
    return lines;
  }

  function renderText(label, cx, cy, maxChars = 16, fontSize = 15, weight = 650) {
    const lines = textLines(label, maxChars);
    const lineHeight = fontSize + 5;
    const firstY = cy - ((lines.length - 1) * lineHeight) / 2;
    return `<text x="${cx}" y="${firstY}" text-anchor="middle" dominant-baseline="middle" font-family="Pretendard, Apple SD Gothic Neo, Malgun Gothic, sans-serif" font-size="${fontSize}" font-weight="${weight}" fill="#172033">${lines.map((line, i) => `<tspan x="${cx}" dy="${i === 0 ? 0 : lineHeight}">${escapeXml(line)}</tspan>`).join("")}</text>`;
  }

  function anchorPoints(from, to) {
    const acx = from.x + from.w / 2;
    const acy = from.y + from.h / 2;
    const bcx = to.x + to.w / 2;
    const bcy = to.y + to.h / 2;
    const dx = bcx - acx || 0.001;
    const dy = bcy - acy || 0.001;
    const startScale = Math.min((from.w / 2) / Math.abs(dx), (from.h / 2) / Math.abs(dy));
    const endScale = Math.min((to.w / 2) / Math.abs(dx), (to.h / 2) / Math.abs(dy));
    return {
      x1: acx + dx * startScale,
      y1: acy + dy * startScale,
      x2: bcx - dx * endScale,
      y2: bcy - dy * endScale
    };
  }

  function renderLink(link, nodeMap, markerIds) {
    const from = nodeMap.get(link.from);
    const to = nodeMap.get(link.to);
    if (!from || !to) return "";
    const p = anchorPoints(from, to);
    const midX = (p.x1 + p.x2) / 2;
    const midY = (p.y1 + p.y2) / 2;
    const both = link.kind === "both";
    const dashed = link.kind === "dashed";
    const thick = link.kind === "thick";
    const conflict = link.kind === "conflict";
    const loop = link.kind === "loop";
    let line;
    if (loop) {
      const curveY = Math.min(p.y1, p.y2) - 115;
      line = `<path d="M ${p.x1} ${p.y1} Q ${midX} ${curveY} ${p.x2} ${p.y2}" fill="none" stroke="#64748b" stroke-width="2.5" marker-end="url(#${markerIds.arrow})"/>`;
    } else if (conflict) {
      const points = [];
      const segments = 12;
      for (let i = 0; i <= segments; i += 1) {
        const t = i / segments;
        const x = p.x1 + (p.x2 - p.x1) * t;
        const y = p.y1 + (p.y2 - p.y1) * t + (i % 2 ? 7 : -7);
        points.push(`${x},${y}`);
      }
      line = `<polyline points="${points.join(" ")}" fill="none" stroke="#e11d48" stroke-width="3"/>`;
    } else {
      line = `<line x1="${p.x1}" y1="${p.y1}" x2="${p.x2}" y2="${p.y2}" stroke="#64748b" stroke-width="${thick ? 6 : 2.5}" ${dashed ? 'stroke-dasharray="9 7"' : ""} marker-end="url(#${markerIds.arrow})" ${both ? `marker-start="url(#${markerIds.arrowStart})"` : ""}/>`;
    }
    const label = link.label
      ? `<rect x="${midX - Math.max(30, link.label.length * 6.5)}" y="${midY - 13}" width="${Math.max(60, link.label.length * 13)}" height="26" rx="13" fill="#ffffff" opacity="0.94"/><text x="${midX}" y="${midY + 1}" text-anchor="middle" dominant-baseline="middle" font-family="Pretendard, Apple SD Gothic Neo, Malgun Gothic, sans-serif" font-size="12.5" font-weight="600" fill="#475569">${escapeXml(link.label)}</text>`
      : "";
    return line + label;
  }

  let renderSequence = 0;

  function renderVisual(visualId, options = {}) {
    const visual = typeof visualId === "string" ? visualById.get(visualId) : visualId;
    if (!visual) throw new Error(`존재하지 않는 시각 모델입니다: ${visualId}`);
    renderSequence += 1;
    const idPrefix = `ptv-${visual.id}-${renderSequence}`;
    const markerIds = { arrow: `${idPrefix}-arrow`, arrowStart: `${idPrefix}-arrow-start` };
    const shadowId = `${idPrefix}-shadow`;
    const hidden = new Set(options.hiddenNodeIds || []);
    const nodeMap = new Map(visual.nodes.map((node) => [node.id, node]));
    const groups = (visual.groups || []).map((group) => {
      const [fill, stroke] = palette[group.tone] || palette.neutral;
      return `<g><rect x="${group.x}" y="${group.y}" width="${group.w}" height="${group.h}" rx="20" fill="${fill}" stroke="${stroke}" stroke-width="1.5" stroke-dasharray="7 5"/><text x="${group.x + 16}" y="${group.y + 25}" font-family="Pretendard, Apple SD Gothic Neo, Malgun Gothic, sans-serif" font-size="13" font-weight="700" fill="#475569">${escapeXml(group.label)}</text></g>`;
    }).join("");
    const links = (visual.links || []).map((link) => renderLink(link, nodeMap, markerIds)).join("");
    const nodes = visual.nodes.map((node) => {
      const [fill, stroke] = palette[node.tone] || palette.blue;
      const isHidden = hidden.has(node.id);
      const label = isHidden ? "?" : node.label;
      const maxChars = Math.max(8, Math.floor(node.w / 11));
      return `<g data-node-id="${escapeXml(node.id)}"><rect x="${node.x}" y="${node.y}" width="${node.w}" height="${node.h}" rx="16" fill="${isHidden ? "#fff7ed" : fill}" stroke="${isHidden ? "#f97316" : stroke}" stroke-width="${isHidden ? 3 : 2}" ${isHidden ? 'stroke-dasharray="8 5"' : ""}/>${renderText(label, node.x + node.w / 2, node.y + node.h / 2, maxChars, isHidden ? 28 : 15, isHidden ? 800 : 650)}</g>`;
    }).join("");
    return `<svg xmlns="http://www.w3.org/2000/svg" role="img" aria-label="${escapeXml(visual.title)}" viewBox="0 0 ${visual.width} ${visual.height}" width="100%" preserveAspectRatio="xMidYMid meet"><title>${escapeXml(visual.title)}</title><defs><marker id="${markerIds.arrow}" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M 0 0 L 10 5 L 0 10 z" fill="#64748b"/></marker><marker id="${markerIds.arrowStart}" viewBox="0 0 10 10" refX="2" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M 10 0 L 0 5 L 10 10 z" fill="#64748b"/></marker><filter id="${shadowId}" x="-10%" y="-10%" width="120%" height="130%"><feDropShadow dx="0" dy="2" stdDeviation="3" flood-color="#0f172a" flood-opacity="0.08"/></filter></defs><rect width="100%" height="100%" rx="22" fill="#ffffff"/><g filter="url(#${shadowId})">${groups}</g><g>${links}</g><g filter="url(#${shadowId})">${nodes}</g></svg>`;
  }

  function shuffle(array, rng = Math.random) {
    const result = [...array];
    for (let i = result.length - 1; i > 0; i -= 1) {
      const j = Math.floor(rng() * (i + 1));
      [result[i], result[j]] = [result[j], result[i]];
    }
    return result;
  }

  function getVisualById(id) {
    return visualById.get(id) || null;
  }

  function getVisualsByChapter(chapter) {
    return visualModels.filter((visual) => visual.chapter === Number(chapter));
  }

  function resolveRelatedConcepts(visualOrId, conceptDB) {
    const visual = typeof visualOrId === "string" ? visualById.get(visualOrId) : visualOrId;
    if (!visual) throw new Error(`존재하지 않는 시각 모델입니다: ${visualOrId}`);
    if (!conceptDB) throw new Error("psychotherapyConceptDB 모듈을 전달해야 합니다.");
    const chapterConcepts = typeof conceptDB.getConceptsByChapter === "function"
      ? conceptDB.getConceptsByChapter(visual.chapter)
      : (conceptDB.concepts || []).filter((concept) => concept.chapter === visual.chapter);
    const byTerm = new Map(chapterConcepts.map((concept) => [concept.term, concept]));
    return visual.relatedTerms.map((term) => byTerm.get(term)).filter(Boolean);
  }

  function getVisualQuestionById(id) {
    return questionById.get(id) || null;
  }

  function getVisualQuestionsByChapter(chapter, options = {}) {
    const { type, difficulty } = options;
    return visualQuestions.filter((question) =>
      question.chapter === Number(chapter) &&
      (!type || question.type === type) &&
      (!difficulty || question.difficulty === difficulty)
    );
  }

  function materializeVisualQuestion(questionOrId, options = {}) {
    const question = typeof questionOrId === "string" ? questionById.get(questionOrId) : questionOrId;
    if (!question) throw new Error(`존재하지 않는 시각 문항입니다: ${questionOrId}`);
    const shouldShuffle = options.shuffleChoices !== false;
    const rng = options.rng || Math.random;
    const choicePairs = question.choices.map((text, originalIndex) => ({ text, originalIndex }));
    const arranged = shouldShuffle ? shuffle(choicePairs, rng) : choicePairs;
    const answerIndex = arranged.findIndex((choice) => choice.originalIndex === question.answerIndex);
    return {
      ...question,
      choices: arranged.map((choice) => choice.text),
      answerIndex,
      answer: arranged[answerIndex].text,
      visual: getVisualById(question.visualId),
      svg: renderVisual(question.visualId, { hiddenNodeIds: question.hiddenNodeIds })
    };
  }

  function getRandomVisualQuestions(count = 10, options = {}) {
    const { chapters, type, difficulty, rng = Math.random } = options;
    const chapterSet = chapters == null
      ? null
      : new Set((Array.isArray(chapters) ? chapters : [chapters]).map(Number));
    const pool = visualQuestions.filter((question) =>
      (!chapterSet || chapterSet.has(question.chapter)) &&
      (!type || question.type === type) &&
      (!difficulty || question.difficulty === difficulty)
    );
    return shuffle(pool, rng).slice(0, Math.max(0, Number(count) || 0));
  }

  function createVisualQuizSet(options = {}) {
    const {
      count = 10,
      chapters,
      type,
      difficulty,
      shuffleChoices = true,
      rng = Math.random
    } = options;
    return getRandomVisualQuestions(count, { chapters, type, difficulty, rng })
      .map((question) => materializeVisualQuestion(question, { shuffleChoices, rng }));
  }

  function createVisualCardDeck(options = {}) {
    const {
      chapter = null,
      type,
      difficulty,
      order = "sequential",
      rng = Math.random
    } = options;
    let selected = chapter == null
      ? visualQuestions.filter((question) => (!type || question.type === type) && (!difficulty || question.difficulty === difficulty))
      : getVisualQuestionsByChapter(chapter, { type, difficulty });
    if (order === "random") selected = shuffle(selected, rng);
    else if (order !== "sequential") throw new RangeError(`지원하지 않는 순서입니다: ${order}`);
    return selected.map((question) => {
      const item = materializeVisualQuestion(question, { shuffleChoices: false, rng });
      return {
        id: `card_${question.id}`,
        questionId: question.id,
        chapter: question.chapter,
        chapterTitle: question.chapterTitle,
        front: { svg: item.svg, prompt: item.prompt, choices: item.choices },
        back: { answer: item.answer, explanation: item.explanation }
      };
    });
  }

  function createMixedQuizSet(conceptDB, options = {}) {
    if (!conceptDB || typeof conceptDB.createQuizSet !== "function") {
      throw new Error("psychotherapyConceptDB 모듈을 첫 번째 인수로 전달해야 합니다.");
    }
    const {
      chapter = null,
      count = 10,
      visualRatio = 0.4,
      direction = "mixed",
      difficulty = null,
      visualType,
      shuffleChoices = true,
      rng = Math.random
    } = options;
    const amount = Math.max(0, Math.floor(Number(count)));
    const ratio = Math.min(1, Math.max(0, Number(visualRatio)));
    const availableVisuals = getRandomVisualQuestions(visualQuestions.length, {
      chapters: chapter,
      type: visualType,
      difficulty,
      rng
    });
    const visualAmount = Math.min(Math.round(amount * ratio), availableVisuals.length);
    const conceptAmount = Math.max(0, amount - visualAmount);
    const conceptQuestions = conceptDB.createQuizSet({
      chapter,
      count: conceptAmount,
      direction,
      order: "random",
      difficulty,
      rng
    }).map((question) => ({ ...question, questionKind: "concept" }));
    const diagramQuestions = availableVisuals.slice(0, visualAmount).map((question) => ({
      ...materializeVisualQuestion(question, { shuffleChoices, rng }),
      questionKind: "visual"
    }));
    return shuffle([...conceptQuestions, ...diagramQuestions], rng);
  }

  function getVisualChapterSummary() {
    return Object.keys(chapterTitles).map(Number).map((chapter) => {
      const chapterQuestions = getVisualQuestionsByChapter(chapter);
      return {
        chapter,
        title: chapterTitles[chapter],
        visualCount: getVisualsByChapter(chapter).length,
        questionCount: chapterQuestions.length,
        typeCounts: chapterQuestions.reduce((acc, question) => {
          acc[question.type] = (acc[question.type] || 0) + 1;
          return acc;
        }, {})
      };
    });
  }

  function validateVisualDB() {
    const errors = [];
    const visualIds = new Set();
    visualModels.forEach((visual) => {
      if (visualIds.has(visual.id)) errors.push(`중복 시각 모델 ID: ${visual.id}`);
      visualIds.add(visual.id);
      const nodeIds = new Set(visual.nodes.map((node) => node.id));
      if (nodeIds.size !== visual.nodes.length) errors.push(`중복 노드 ID: ${visual.id}`);
      (visual.links || []).forEach((link) => {
        if (!nodeIds.has(link.from) || !nodeIds.has(link.to)) errors.push(`잘못된 연결: ${visual.id} ${link.from}->${link.to}`);
      });
    });
    const questionIds = new Set();
    visualQuestions.forEach((question) => {
      if (questionIds.has(question.id)) errors.push(`중복 문항 ID: ${question.id}`);
      questionIds.add(question.id);
      const visual = visualById.get(question.visualId);
      if (!visual) errors.push(`없는 시각 모델 참조: ${question.id}`);
      if (question.choices.length !== 4) errors.push(`선택지가 4개가 아님: ${question.id}`);
      if (question.answerIndex < 0 || question.answerIndex >= question.choices.length) errors.push(`정답 인덱스 오류: ${question.id}`);
      if (visual) {
        const nodeIds = new Set(visual.nodes.map((node) => node.id));
        question.hiddenNodeIds.forEach((id) => {
          if (!nodeIds.has(id)) errors.push(`없는 숨김 노드: ${question.id} ${id}`);
        });
      }
    });
    Object.keys(chapterTitles).map(Number).forEach((chapter) => {
      if (getVisualsByChapter(chapter).length !== 3) errors.push(`${chapter}장 시각 모델 수 불균형`);
      if (getVisualQuestionsByChapter(chapter).length !== 8) errors.push(`${chapter}장 문항 수 불균형`);
    });
    return { valid: errors.length === 0, errors };
  }

  return Object.freeze({
    chapterTitles: Object.freeze({ ...chapterTitles }),
    visualQuestionTypes: Object.freeze({ ...visualQuestionTypes }),
    visualModels: Object.freeze(visualModels),
    rawVisualQuestions: Object.freeze(rawVisualQuestions),
    visualQuestions: Object.freeze(visualQuestions),
    renderVisual,
    getVisualById,
    getVisualsByChapter,
    resolveRelatedConcepts,
    getVisualQuestionById,
    getVisualQuestionsByChapter,
    materializeVisualQuestion,
    getRandomVisualQuestions,
    createVisualQuizSet,
    createVisualCardDeck,
    createMixedQuizSet,
    getVisualChapterSummary,
    validateVisualDB,
    shuffle
  });
});
