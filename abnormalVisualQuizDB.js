/*
 * 현대 이상심리학 — 시각 자료 기반 문제 DB (이상심리 장르)
 *
 * - 『현대 이상심리학(권석만)』의 내용을 바탕으로 재구성
 * - 교재 그림을 복제하지 않고 핵심 관계를 독자적인 SVG 도식으로 표현
 * - 15개 장 × 시각 모델 3개 + 장별 문항 8개 = 총 120문항 (도식 모델 45개)
 * - 엔진 코드는 psychotherapyVisualQuizDB.js와 동일하며 전역은 abnormalVisualDB
 */

(function (root, factory) {
  const api = factory();
  if (typeof module === "object" && module.exports) module.exports = api;
  if (root) root.abnormalVisualDB = api;
})(typeof globalThis !== "undefined" ? globalThis : this, function () {
  "use strict";

  const chapterTitles = {
    1: "이상심리학은 어떤 학문인가",
    2: "이상심리학의 이론적 입장",
    3: "이상행동의 분류와 평가",
    4: "불안장애",
    5: "강박 및 관련 장애",
    6: "외상 및 스트레스 관련 장애",
    7: "해리장애와 신체증상 및 관련 장애",
    8: "우울장애와 양극성 및 관련 장애",
    9: "조현병 스펙트럼 및 기타 정신병적 장애",
    10: "성격장애",
    11: "급식 및 섭식 장애와 수면-각성장애",
    12: "성기능부전과 변태성욕장애",
    13: "물질관련 및 중독 장애",
    14: "신경발달장애와 기타의 정신장애",
    15: "한국인과 이상심리학"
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
    // ===== 1장 =====
    {
      id: "vis_ch01_01", chapter: 1, title: "이상행동의 판별기준",
      source: "교재 1장 이상행동 판별기준의 시각적 재구성",
      relatedTerms: ["적응적 기능의 저하 및 손상", "주관적 불편감과 고통", "문화적 규범의 일탈", "통계적 규준의 일탈"],
      width: 880, height: 430,
      nodes: [
        N("center", "이상행동·정신장애\n판별기준", 340, 180, 200, 74, "navy"),
        N("adapt", "적응 기능의\n저하·손상", 60, 50, 210, 74, "teal"),
        N("distress", "주관적 고통과\n불편감", 610, 50, 210, 74, "blue"),
        N("culture", "문화적 규범의\n일탈", 60, 300, 210, 74, "purple"),
        N("statistic", "통계적 규준의\n일탈", 610, 300, 210, 74, "amber")
      ],
      links: [L("center", "adapt"), L("center", "distress"), L("center", "culture"), L("center", "statistic")]
    },
    {
      id: "vis_ch01_02", chapter: 1, title: "이상심리학의 역사",
      source: "교재 1장 이상심리학의 역사 흐름을 재구성",
      relatedTerms: ["고대의 귀신론", "그리스 시대의 신체적 원인론", "중세의 귀신론", "근대의 인도주의적 치료", "현대 이상심리학의 발전"],
      width: 1180, height: 200,
      nodes: [
        N("ancient", "고대\n귀신론", 20, 64, 200, 72, "purple"),
        N("greek", "그리스\n신체 원인론", 244, 64, 200, 72, "teal"),
        N("medieval", "중세\n귀신론", 468, 64, 200, 72, "rose"),
        N("modern", "근대\n인도주의(Pinel)", 692, 64, 210, 72, "blue"),
        N("contemporary", "현대\n과학적 이상심리학", 926, 64, 234, 72, "navy")
      ],
      links: [L("ancient", "greek"), L("greek", "medieval"), L("medieval", "modern"), L("modern", "contemporary")]
    },
    {
      id: "vis_ch01_03", chapter: 1, title: "이상심리학의 연구 주제",
      source: "교재 1장 이상심리학의 연구주제를 재구성",
      relatedTerms: ["이상행동의 발견과 기술", "이상행동의 원인 규명", "이상행동의 치료와 예방"],
      width: 940, height: 200,
      nodes: [
        N("discover", "이상행동의\n발견과 기술", 30, 64, 200, 72, "teal"),
        N("cause", "이상행동의\n원인 규명", 260, 64, 200, 72, "blue"),
        N("treat", "이상행동의\n치료", 490, 64, 200, 72, "purple"),
        N("prevent", "이상행동의\n예방", 720, 64, 200, 72, "amber")
      ],
      links: [L("discover", "cause"), L("cause", "treat"), L("treat", "prevent")]
    },

    // ===== 2장 =====
    {
      id: "vis_ch02_01", chapter: 2, title: "성격의 삼원구조",
      source: "교재 2장 정신분석적 입장의 성격구조를 재구성",
      relatedTerms: ["원초아", "자아", "초자아"],
      width: 880, height: 420,
      nodes: [
        N("id", "원초아\n쾌락원리", 55, 170, 200, 80, "rose"),
        N("ego", "자아\n현실원리·중재", 340, 170, 200, 80, "blue"),
        N("superego", "초자아\n도덕원리", 625, 170, 200, 80, "purple"),
        N("reality", "외부 현실", 340, 50, 200, 64, "teal"),
        N("behavior", "적응적 행동", 340, 310, 200, 64, "amber")
      ],
      links: [
        L("id", "ego", "욕구"), L("superego", "ego", "금지·이상"),
        L("reality", "ego", "조건"), L("ego", "behavior", "조정")
      ]
    },
    {
      id: "vis_ch02_02", chapter: 2, title: "취약성-스트레스 모델",
      source: "교재 2장 통합적 입장의 취약성-스트레스 모델을 재구성",
      relatedTerms: ["취약성-스트레스 상호작용", "소질(취약성)", "생물심리사회적 모델"],
      width: 860, height: 300,
      nodes: [
        N("vuln", "취약성(소질)", 50, 50, 220, 74, "purple"),
        N("stress", "환경적 스트레스", 50, 180, 220, 74, "amber"),
        N("disorder", "정신장애 발병", 560, 115, 230, 80, "rose")
      ],
      links: [L("vuln", "disorder"), L("stress", "disorder")]
    },
    {
      id: "vis_ch02_03", chapter: 2, title: "이상행동의 이론적 입장",
      source: "교재 2장 이론적 입장 개관을 재구성",
      relatedTerms: ["정신분석적 입장", "행동주의적 입장", "인지적 입장", "생물학적 입장", "통합적 입장"],
      width: 900, height: 460,
      nodes: [
        N("center", "이상행동의\n원인 설명", 350, 190, 200, 80, "navy"),
        N("psy", "정신분석적 입장", 60, 40, 220, 66, "blue"),
        N("beh", "행동주의적 입장", 620, 40, 220, 66, "teal"),
        N("cog", "인지적 입장", 620, 200, 220, 66, "purple"),
        N("bio", "생물학적 입장", 620, 360, 220, 66, "rose"),
        N("int", "통합적 입장", 60, 360, 220, 66, "amber")
      ],
      links: [L("center", "psy"), L("center", "beh"), L("center", "cog"), L("center", "bio"), L("center", "int")]
    },

    // ===== 3장 =====
    {
      id: "vis_ch03_01", chapter: 3, title: "범주적 분류와 차원적 분류",
      source: "교재 3장 분류 방식의 대비를 재구성",
      relatedTerms: ["범주적 분류", "차원적 분류"],
      width: 860, height: 300,
      nodes: [
        N("cls", "이상행동의 분류", 330, 40, 220, 64, "navy"),
        N("categorical", "범주적 분류", 70, 200, 300, 74, "blue"),
        N("dimensional", "차원적 분류", 490, 200, 300, 74, "purple")
      ],
      links: [L("cls", "categorical", "유무 구분"), L("cls", "dimensional", "정도 차원")]
    },
    {
      id: "vis_ch03_02", chapter: 3, title: "정신장애의 평가방법",
      source: "교재 3장 이상행동의 평가방법을 재구성",
      relatedTerms: ["면접법", "행동관찰법", "심리검사법", "심리생리적 측정법", "뇌 영상술"],
      width: 900, height: 460,
      nodes: [
        N("center", "이상행동의\n평가방법", 350, 190, 200, 80, "navy"),
        N("interview", "면접법", 70, 40, 220, 66, "blue"),
        N("observe", "행동관찰법", 620, 40, 220, 66, "teal"),
        N("test", "심리검사법", 620, 200, 220, 66, "purple"),
        N("physio", "심리생리적 측정", 620, 360, 220, 66, "rose"),
        N("brain", "뇌 영상술", 70, 360, 220, 66, "amber")
      ],
      links: [L("center", "interview"), L("center", "observe"), L("center", "test"), L("center", "physio"), L("center", "brain")]
    },
    {
      id: "vis_ch03_03", chapter: 3, title: "심리검사의 유형",
      source: "교재 3장 심리검사법의 분류를 재구성",
      relatedTerms: ["지능검사", "성격검사", "MMPI", "투사적 검사", "신경심리검사"],
      width: 900, height: 420,
      nodes: [
        N("root", "심리검사", 360, 30, 200, 64, "navy"),
        N("intel", "지능검사", 60, 150, 200, 64, "blue"),
        N("person", "성격검사", 360, 150, 200, 64, "purple"),
        N("neuro", "신경심리검사", 660, 150, 200, 64, "teal"),
        N("objective", "객관적 검사\n(MMPI)", 230, 290, 220, 74, "mint"),
        N("projective", "투사적 검사\n(로르샤흐·TAT)", 470, 290, 240, 74, "lavender")
      ],
      links: [L("root", "intel"), L("root", "person"), L("root", "neuro"), L("person", "objective"), L("person", "projective")]
    },

    // ===== 4장 =====
    {
      id: "vis_ch04_01", chapter: 4, title: "공황장애의 인지모델(악순환)",
      source: "교재 4장 공황장애 인지이론의 악순환을 재구성",
      relatedTerms: ["공황발작", "신체감각의 파국적 해석"],
      width: 820, height: 470,
      nodes: [
        N("trigger", "신체감각\n(심장 두근거림 등)", 290, 30, 240, 72, "teal"),
        N("catastrophe", "파국적 해석\n(죽을 것 같다)", 540, 190, 240, 80, "rose"),
        N("anxiety", "불안·공포 급증", 290, 360, 240, 72, "amber"),
        N("amplify", "신체감각 증폭", 30, 190, 240, 72, "purple")
      ],
      links: [L("trigger", "catastrophe"), L("catastrophe", "anxiety"), L("anxiety", "amplify"), L("amplify", "trigger", "", "loop")]
    },
    {
      id: "vis_ch04_02", chapter: 4, title: "이요인 이론(공포의 형성과 유지)",
      source: "교재 4장 불안장애의 이요인 이론을 재구성",
      relatedTerms: ["이요인 이론", "고전적 조건형성", "안전행동"],
      width: 1000, height: 240,
      nodes: [
        N("neutral", "중성 자극", 30, 80, 200, 72, "teal"),
        N("classical", "고전적 조건형성\n→ 공포 형성", 255, 80, 240, 72, "blue"),
        N("avoid", "회피행동", 520, 80, 200, 72, "amber"),
        N("negreinforce", "조작적 조건형성\n(부적 강화)→ 유지", 745, 80, 240, 72, "rose")
      ],
      links: [L("neutral", "classical"), L("classical", "avoid"), L("avoid", "negreinforce")]
    },
    {
      id: "vis_ch04_03", chapter: 4, title: "불안장애의 유형",
      source: "교재 4장 불안장애 하위유형을 재구성",
      relatedTerms: ["범불안장애", "특정공포증", "광장공포증", "사회불안장애", "공황장애", "분리불안장애", "선택적 함구증"],
      width: 940, height: 470,
      nodes: [
        N("center", "불안장애", 380, 195, 200, 80, "navy"),
        N("gad", "범불안장애", 60, 40, 220, 60, "blue"),
        N("specific", "특정공포증", 670, 40, 210, 60, "teal"),
        N("agora", "광장공포증", 700, 150, 210, 60, "purple"),
        N("social", "사회불안장애", 700, 270, 210, 60, "rose"),
        N("panic", "공황장애", 670, 380, 210, 60, "amber"),
        N("separation", "분리불안장애", 60, 380, 220, 60, "mint"),
        N("mutism", "선택적 함구증", 60, 255, 220, 60, "lavender")
      ],
      links: [L("center", "gad"), L("center", "specific"), L("center", "agora"), L("center", "social"), L("center", "panic"), L("center", "separation"), L("center", "mutism")]
    },

    // ===== 5장 =====
    {
      id: "vis_ch05_01", chapter: 5, title: "강박장애의 악순환",
      source: "교재 5장 강박장애의 유지 기제를 재구성",
      relatedTerms: ["강박사고", "강박행동", "강박행동의 부적 강화"],
      width: 820, height: 470,
      nodes: [
        N("intrusive", "침투적 강박사고", 290, 30, 240, 72, "purple"),
        N("anxiety", "불안·고통 증가", 540, 190, 240, 72, "rose"),
        N("compulsion", "강박행동(중화)", 290, 360, 240, 72, "blue"),
        N("relief", "일시적 불안 감소\n→ 강박 강화", 30, 190, 240, 80, "amber")
      ],
      links: [L("intrusive", "anxiety"), L("anxiety", "compulsion"), L("compulsion", "relief"), L("relief", "intrusive", "", "loop")]
    },
    {
      id: "vis_ch05_02", chapter: 5, title: "강박 및 관련 장애의 유형",
      source: "교재 5장 강박 및 관련 장애 하위유형을 재구성",
      relatedTerms: ["강박장애", "신체이형장애", "저장장애", "털뽑기장애", "피부뜯기장애"],
      width: 900, height: 460,
      nodes: [
        N("center", "강박 및\n관련 장애", 350, 190, 200, 80, "navy"),
        N("ocd", "강박장애", 70, 40, 220, 66, "purple"),
        N("bdd", "신체이형장애", 620, 40, 220, 66, "blue"),
        N("hoard", "저장장애", 620, 200, 220, 66, "teal"),
        N("hair", "털뽑기장애", 620, 360, 220, 66, "rose"),
        N("skin", "피부뜯기장애", 70, 360, 220, 66, "amber")
      ],
      links: [L("center", "ocd"), L("center", "bdd"), L("center", "hoard"), L("center", "hair"), L("center", "skin")]
    },
    {
      id: "vis_ch05_03", chapter: 5, title: "노출 및 반응방지(ERP)",
      source: "교재 5장 강박장애의 노출 및 반응방지법을 재구성",
      relatedTerms: ["노출 및 반응방지법", "습관반전훈련"],
      width: 780, height: 220,
      nodes: [
        N("expose", "강박자극에 노출", 40, 74, 220, 74, "blue"),
        N("prevent", "강박행동 금지\n(반응방지)", 290, 74, 240, 74, "amber"),
        N("habituate", "불안의 자연 감소\n(습관화)", 560, 74, 200, 74, "teal")
      ],
      links: [L("expose", "prevent"), L("prevent", "habituate")]
    },

    // ===== 6장 =====
    {
      id: "vis_ch06_01", chapter: 6, title: "PTSD의 네 증상군",
      source: "교재 6장 외상후 스트레스장애의 증상군을 재구성",
      relatedTerms: ["재경험 증상", "회피 증상", "인지와 기분의 부정적 변화", "과각성 증상"],
      width: 880, height: 430,
      nodes: [
        N("center", "외상후\n스트레스장애", 340, 180, 200, 74, "navy"),
        N("reexp", "재경험\n(침습·플래시백)", 60, 50, 210, 74, "rose"),
        N("avoid", "회피", 610, 50, 210, 74, "amber"),
        N("negcog", "인지·기분의\n부정적 변화", 610, 300, 210, 74, "purple"),
        N("arousal", "과각성", 60, 300, 210, 74, "blue")
      ],
      links: [L("center", "reexp"), L("center", "avoid"), L("center", "negcog"), L("center", "arousal")]
    },
    {
      id: "vis_ch06_02", chapter: 6, title: "외상 후 시간 경과와 진단",
      source: "교재 6장 외상 후 증상 지속기간에 따른 진단을 재구성",
      relatedTerms: ["급성 스트레스장애", "외상후 스트레스장애(PTSD)"],
      width: 900, height: 240,
      nodes: [
        N("trauma", "외상 사건", 30, 84, 190, 72, "rose"),
        N("acute", "급성 스트레스장애\n(3일~1개월)", 250, 84, 260, 72, "amber"),
        N("ptsd", "외상후 스트레스장애\n(1개월 이상 지속)", 540, 84, 300, 72, "navy")
      ],
      links: [L("trauma", "acute"), L("acute", "ptsd")]
    },
    {
      id: "vis_ch06_03", chapter: 6, title: "외상 및 스트레스 관련 장애 유형",
      source: "교재 6장 외상 및 스트레스 관련 장애 하위유형을 재구성",
      relatedTerms: ["외상후 스트레스장애(PTSD)", "급성 스트레스장애", "지속성 애도장애", "반응성 애착장애", "탈억제성 사회적 접근장애", "적응장애"],
      width: 940, height: 460,
      nodes: [
        N("center", "외상·스트레스\n관련 장애", 370, 190, 200, 80, "navy"),
        N("ptsd", "외상후 스트레스장애", 60, 40, 240, 60, "rose"),
        N("acute", "급성 스트레스장애", 660, 40, 230, 60, "amber"),
        N("grief", "지속성 애도장애", 690, 150, 230, 60, "purple"),
        N("attach", "반응성 애착장애", 690, 270, 230, 60, "blue"),
        N("disinhib", "탈억제성 사회적 접근장애", 640, 380, 280, 60, "teal"),
        N("adjust", "적응장애", 60, 380, 200, 60, "mint")
      ],
      links: [L("center", "ptsd"), L("center", "acute"), L("center", "grief"), L("center", "attach"), L("center", "disinhib"), L("center", "adjust")]
    },

    // ===== 7장 =====
    {
      id: "vis_ch07_01", chapter: 7, title: "해리장애의 유형",
      source: "교재 7장 해리장애 하위유형을 재구성",
      relatedTerms: ["해리성 정체감장애", "해리성 기억상실증", "이인증/비현실감 장애"],
      width: 880, height: 300,
      nodes: [
        N("center", "해리장애", 340, 115, 200, 74, "navy"),
        N("did", "해리성 정체감장애", 40, 30, 270, 64, "purple"),
        N("amnesia", "해리성 기억상실증\n(둔주 포함)", 560, 30, 280, 74, "blue"),
        N("depers", "이인증/비현실감 장애", 560, 180, 280, 64, "teal")
      ],
      links: [L("center", "did"), L("center", "amnesia"), L("center", "depers")]
    },
    {
      id: "vis_ch07_02", chapter: 7, title: "신체증상 및 관련 장애 유형",
      source: "교재 7장 신체증상 및 관련 장애 하위유형을 재구성",
      relatedTerms: ["신체증상장애", "질병불안장애", "기능성 신경학적 증상장애", "인위성장애"],
      width: 900, height: 430,
      nodes: [
        N("center", "신체증상 및\n관련 장애", 345, 180, 210, 74, "navy"),
        N("somatic", "신체증상장애", 60, 50, 220, 66, "blue"),
        N("illness", "질병불안장애", 620, 50, 220, 66, "teal"),
        N("functional", "기능성 신경학적\n증상장애(전환)", 620, 300, 220, 74, "purple"),
        N("factitious", "인위성장애", 60, 300, 220, 66, "amber")
      ],
      links: [L("center", "somatic"), L("center", "illness"), L("center", "functional"), L("center", "factitious")]
    },
    {
      id: "vis_ch07_03", chapter: 7, title: "신체증상의 일차 이득과 이차 이득",
      source: "교재 7장 신체증상의 정신분석적 이해를 재구성",
      relatedTerms: ["일차 이득", "이차 이득", "신체화"],
      width: 940, height: 240,
      nodes: [
        N("conflict", "무의식적 갈등", 30, 84, 200, 72, "purple"),
        N("symptom", "신체증상", 270, 84, 190, 72, "rose"),
        N("primary", "일차 이득\n(불안 회피)", 500, 20, 220, 80, "teal"),
        N("secondary", "이차 이득\n(관심·책임면제)", 500, 140, 220, 80, "amber")
      ],
      links: [L("conflict", "symptom"), L("symptom", "primary"), L("symptom", "secondary")]
    },

    // ===== 8장 =====
    {
      id: "vis_ch08_01", chapter: 8, title: "Beck의 인지삼제",
      source: "교재 8장 우울의 인지이론(인지삼제)을 재구성",
      relatedTerms: ["우울의 인지삼제", "부정적 자동적 사고"],
      width: 820, height: 300,
      nodes: [
        N("center", "우울의\n인지삼제", 310, 110, 220, 74, "navy"),
        N("self", "자기에 대한\n부정적 관점", 40, 30, 230, 74, "purple"),
        N("world", "세계에 대한\n부정적 관점", 560, 30, 230, 74, "blue"),
        N("future", "미래에 대한\n부정적 관점", 310, 220, 220, 66, "rose")
      ],
      links: [L("center", "self"), L("center", "world"), L("center", "future")]
    },
    {
      id: "vis_ch08_02", chapter: 8, title: "기분장애 스펙트럼",
      source: "교재 8장 우울·양극성 장애의 구분을 재구성",
      relatedTerms: ["제1형 양극성장애", "제2형 양극성장애", "순환감정장애"],
      width: 900, height: 340,
      nodes: [
        N("mania", "조증 삽화", 60, 30, 200, 60, "rose"),
        N("hypomania", "경조증 삽화", 60, 110, 200, 60, "amber"),
        N("depress", "주요우울 삽화", 60, 240, 200, 60, "purple"),
        N("bipolar1", "제1형 양극성장애\n(조증+우울)", 520, 30, 320, 74, "navy"),
        N("bipolar2", "제2형 양극성장애\n(경조증+우울)", 520, 130, 320, 74, "blue"),
        N("cyclo", "순환감정장애\n(경조증+우울, 경미)", 520, 230, 320, 74, "teal")
      ],
      links: [L("mania", "bipolar1"), L("hypomania", "bipolar2"), L("hypomania", "cyclo")]
    },
    {
      id: "vis_ch08_03", chapter: 8, title: "학습된 무기력 모델",
      source: "교재 8장 우울의 행동주의적 설명을 재구성",
      relatedTerms: ["학습된 무기력"],
      width: 900, height: 220,
      nodes: [
        N("uncontrol", "통제 불가능한\n혐오 경험 반복", 30, 74, 240, 74, "rose"),
        N("helpless", "무력감 학습\n(무엇을 해도 소용없다)", 310, 74, 280, 74, "amber"),
        N("depress", "우울·수동성", 630, 74, 220, 74, "purple")
      ],
      links: [L("uncontrol", "helpless"), L("helpless", "depress")]
    },

    // ===== 9장 =====
    {
      id: "vis_ch09_01", chapter: 9, title: "조현병의 양성 증상과 음성 증상",
      source: "교재 9장 조현병 증상의 구분을 재구성",
      relatedTerms: ["양성 증상", "음성 증상", "환각", "망상"],
      width: 900, height: 320,
      nodes: [
        N("center", "조현병의 증상", 350, 30, 200, 60, "navy"),
        N("positive", "양성 증상", 130, 120, 220, 60, "rose"),
        N("negative", "음성 증상", 560, 120, 220, 60, "blue"),
        N("pos_ex", "망상·환각·와해된 언어/행동", 70, 220, 340, 74, "amber"),
        N("neg_ex", "감정 둔마·무의욕·무언어", 500, 220, 340, 74, "teal")
      ],
      links: [L("center", "positive"), L("center", "negative"), L("positive", "pos_ex"), L("negative", "neg_ex")]
    },
    {
      id: "vis_ch09_02", chapter: 9, title: "조현병의 취약성-스트레스와 도파민",
      source: "교재 9장 조현병의 원인론을 재구성",
      relatedTerms: ["조현병의 도파민 가설", "조현병의 취약성-스트레스 모델", "양성 증상"],
      width: 980, height: 240,
      nodes: [
        N("vuln", "취약성\n(유전·신경발달)", 30, 30, 220, 72, "purple"),
        N("stress", "스트레스", 30, 140, 220, 72, "amber"),
        N("dopamine", "도파민 과잉활동", 320, 85, 240, 74, "rose"),
        N("positive", "양성 증상 발현", 620, 85, 300, 74, "navy")
      ],
      links: [L("vuln", "dopamine"), L("stress", "dopamine"), L("dopamine", "positive")]
    },
    {
      id: "vis_ch09_03", chapter: 9, title: "조현병 스펙트럼과 지속기간",
      source: "교재 9장 조현병 스펙트럼 장애의 지속기간 기준을 재구성",
      relatedTerms: ["단기 정신병적 장애", "조현양상장애", "조현병", "망상장애"],
      width: 1000, height: 240,
      nodes: [
        N("brief", "단기 정신병적 장애\n(1일~1개월)", 30, 84, 240, 74, "teal"),
        N("schizophreniform", "조현양상장애\n(1~6개월)", 290, 84, 240, 74, "blue"),
        N("schizophrenia", "조현병\n(6개월 이상)", 550, 84, 240, 74, "navy"),
        N("delusional", "망상장애\n(망상만 지속)", 810, 84, 180, 74, "purple")
      ],
      links: [L("brief", "schizophreniform"), L("schizophreniform", "schizophrenia")]
    },

    // ===== 10장 =====
    {
      id: "vis_ch10_01", chapter: 10, title: "성격장애의 세 군집",
      source: "교재 10장 성격장애의 A·B·C군 분류를 재구성",
      relatedTerms: ["A군 성격장애", "B군 성격장애", "C군 성격장애"],
      width: 960, height: 300,
      nodes: [
        N("clusterA", "A군\n(기이·괴상)", 60, 40, 240, 70, "purple"),
        N("clusterB", "B군\n(극적·감정적)", 360, 40, 240, 70, "rose"),
        N("clusterC", "C군\n(불안·두려움)", 660, 40, 240, 70, "blue"),
        N("aList", "편집성·조현성·조현형", 40, 170, 280, 74, "lavender"),
        N("bList", "반사회성·연극성·자기애성·경계선", 340, 170, 300, 74, "amber"),
        N("cList", "강박성·의존성·회피성", 640, 170, 280, 74, "mint")
      ],
      links: [L("clusterA", "aList"), L("clusterB", "bList"), L("clusterC", "cList")]
    },
    {
      id: "vis_ch10_02", chapter: 10, title: "경계선 성격장애의 분리(splitting)",
      source: "교재 10장 경계선 성격장애의 방어기제를 재구성",
      relatedTerms: ["분리(splitting)", "경계선 성격장애"],
      width: 820, height: 300,
      nodes: [
        N("center", "경계선 성격장애\n분리(splitting)", 290, 110, 260, 80, "rose"),
        N("idealize", "이상화\n(전적으로 좋은 대상)", 30, 30, 240, 74, "teal"),
        N("devalue", "평가절하\n(전적으로 나쁜 대상)", 560, 30, 240, 74, "purple"),
        N("unstable", "불안정한 대인관계", 300, 225, 240, 60, "amber")
      ],
      links: [L("center", "idealize"), L("center", "devalue"), L("center", "unstable")]
    },
    {
      id: "vis_ch10_03", chapter: 10, title: "성격장애의 DSM-5 대안모델",
      source: "교재 10장 성격장애 대안모델을 재구성",
      relatedTerms: ["성격장애의 DSM-5 대안모델", "성격 기능의 손상", "병리적 성격특질"],
      width: 860, height: 240,
      nodes: [
        N("root", "DSM-5 대안모델", 330, 30, 220, 64, "navy"),
        N("funcimpair", "성격 기능의 손상\n(자기·대인관계)", 40, 150, 320, 74, "blue"),
        N("traits", "병리적 성격특질\n(5개 특질)", 500, 150, 320, 74, "purple")
      ],
      links: [L("root", "funcimpair"), L("root", "traits")]
    },

    // ===== 11장 =====
    {
      id: "vis_ch11_01", chapter: 11, title: "섭식장애의 유형",
      source: "교재 11장 급식 및 섭식장애 하위유형을 재구성",
      relatedTerms: ["신경성 식욕부진증", "신경성 폭식증", "폭식장애"],
      width: 900, height: 300,
      nodes: [
        N("center", "급식 및\n섭식장애", 310, 110, 220, 74, "navy"),
        N("anorexia", "신경성 식욕부진증\n(저체중·제한)", 30, 30, 280, 74, "purple"),
        N("bulimia", "신경성 폭식증\n(폭식+제거)", 560, 30, 280, 74, "rose"),
        N("binge", "폭식장애\n(폭식, 제거 없음)", 300, 220, 300, 64, "amber")
      ],
      links: [L("center", "anorexia"), L("center", "bulimia"), L("center", "binge")]
    },
    {
      id: "vis_ch11_02", chapter: 11, title: "폭식-제거의 악순환",
      source: "교재 11장 신경성 폭식증의 유지 기제를 재구성",
      relatedTerms: ["폭식", "제거행동", "폭식의 정서조절 기능"],
      width: 820, height: 470,
      nodes: [
        N("dissatisf", "체형·체중 불만", 290, 30, 240, 66, "purple"),
        N("diet", "엄격한 다이어트", 540, 190, 240, 66, "blue"),
        N("binge", "폭식", 290, 360, 240, 66, "rose"),
        N("purge", "제거·죄책감", 30, 190, 240, 66, "amber")
      ],
      links: [L("dissatisf", "diet"), L("diet", "binge"), L("binge", "purge"), L("purge", "dissatisf", "", "loop")]
    },
    {
      id: "vis_ch11_03", chapter: 11, title: "수면-각성장애의 유형",
      source: "교재 11장 수면-각성장애 하위유형을 재구성",
      relatedTerms: ["불면장애", "과다수면장애", "기면증", "호흡관련 수면장애", "일주기리듬 수면-각성장애", "수면이상증"],
      width: 940, height: 460,
      nodes: [
        N("center", "수면-각성장애", 370, 190, 220, 74, "navy"),
        N("insomnia", "불면장애", 70, 40, 220, 60, "blue"),
        N("hypersomnia", "과다수면장애", 660, 40, 230, 60, "teal"),
        N("narcolepsy", "기면증", 690, 150, 200, 60, "purple"),
        N("breathing", "호흡관련 수면장애", 640, 270, 260, 60, "rose"),
        N("circadian", "일주기리듬 수면장애", 620, 380, 290, 60, "amber"),
        N("parasomnia", "수면이상증(사건수면)", 60, 380, 280, 60, "mint")
      ],
      links: [L("center", "insomnia"), L("center", "hypersomnia"), L("center", "narcolepsy"), L("center", "breathing"), L("center", "circadian"), L("center", "parasomnia")]
    },

    // ===== 12장 =====
    {
      id: "vis_ch12_01", chapter: 12, title: "성반응주기",
      source: "교재 12장 성반응주기를 재구성",
      relatedTerms: ["성반응주기", "극치감", "성반응의 해소기"],
      width: 940, height: 200,
      nodes: [
        N("desire", "욕구기", 30, 64, 200, 72, "teal"),
        N("arousal", "흥분기", 260, 64, 200, 72, "blue"),
        N("orgasm", "절정기", 490, 64, 200, 72, "rose"),
        N("resolution", "해소기", 720, 64, 200, 72, "purple")
      ],
      links: [L("desire", "arousal"), L("arousal", "orgasm"), L("orgasm", "resolution")]
    },
    {
      id: "vis_ch12_02", chapter: 12, title: "수행불안의 악순환",
      source: "교재 12장 성기능부전의 수행불안을 재구성",
      relatedTerms: ["수행불안", "관찰자 역할", "감각집중법"],
      width: 820, height: 470,
      nodes: [
        N("worry", "수행에 대한 걱정", 290, 30, 240, 66, "amber"),
        N("observer", "관찰자 역할\n(자기 관찰·평가)", 540, 190, 240, 80, "purple"),
        N("interfere", "성적 각성 저하", 290, 360, 240, 66, "blue"),
        N("failure", "수행 실패→불안 증가", 30, 190, 240, 80, "rose")
      ],
      links: [L("worry", "observer"), L("observer", "interfere"), L("interfere", "failure"), L("failure", "worry", "", "loop")]
    },
    {
      id: "vis_ch12_03", chapter: 12, title: "변태성욕장애의 유형",
      source: "교재 12장 변태성욕장애 하위유형을 재구성",
      relatedTerms: ["관음장애", "노출장애", "마찰도착장애", "성적 가학장애", "성적 피학장애", "소아성애장애", "물품음란장애", "복장도착장애"],
      width: 960, height: 470,
      nodes: [
        N("center", "변태성욕장애", 390, 195, 200, 74, "navy"),
        N("voyeur", "관음장애", 70, 40, 200, 58, "blue"),
        N("transv", "복장도착장애", 60, 140, 210, 58, "sky"),
        N("fetish", "물품음란장애", 60, 240, 210, 58, "lavender"),
        N("pedo", "소아성애장애", 60, 340, 210, 58, "mint"),
        N("exhib", "노출장애", 700, 40, 200, 58, "teal"),
        N("frott", "마찰도착장애", 710, 140, 210, 58, "purple"),
        N("sadism", "성적 가학장애", 710, 240, 210, 58, "rose"),
        N("masoch", "성적 피학장애", 710, 340, 210, 58, "amber")
      ],
      links: [L("center", "voyeur"), L("center", "transv"), L("center", "fetish"), L("center", "pedo"), L("center", "exhib"), L("center", "frott"), L("center", "sadism"), L("center", "masoch")]
    },

    // ===== 13장 =====
    {
      id: "vis_ch13_01", chapter: 13, title: "물질사용장애의 핵심 개념",
      source: "교재 13장 물질사용장애의 핵심 증상을 재구성",
      relatedTerms: ["내성", "금단", "갈망"],
      width: 860, height: 300,
      nodes: [
        N("center", "물질사용장애", 310, 110, 220, 74, "navy"),
        N("tolerance", "내성", 40, 30, 220, 64, "blue"),
        N("withdrawal", "금단", 560, 30, 220, 64, "rose"),
        N("craving", "갈망", 310, 225, 220, 64, "amber")
      ],
      links: [L("center", "tolerance"), L("center", "withdrawal"), L("center", "craving")]
    },
    {
      id: "vis_ch13_02", chapter: 13, title: "정적 강화와 부적 강화",
      source: "교재 13장 물질사용의 강화 기제를 재구성",
      relatedTerms: ["정적 강화", "부적 강화"],
      width: 900, height: 300,
      nodes: [
        N("use", "물질 사용", 340, 30, 220, 64, "navy"),
        N("pleasure", "쾌감·도취", 40, 160, 340, 74, "amber"),
        N("relief", "금단·불쾌감 회피", 500, 160, 360, 74, "teal")
      ],
      links: [L("use", "pleasure", "정적 강화"), L("use", "relief", "부적 강화")]
    },
    {
      id: "vis_ch13_03", chapter: 13, title: "물질의 분류와 중독",
      source: "교재 13장 물질 분류와 도박장애를 재구성",
      relatedTerms: ["중추신경 억제제", "중추신경 흥분제", "환각제 관련 장애", "도박장애"],
      width: 940, height: 380,
      nodes: [
        N("center", "물질관련 및\n중독 장애", 360, 30, 220, 64, "navy"),
        N("depressant", "중추신경 억제제\n(알코올·아편계)", 40, 150, 270, 74, "blue"),
        N("stimulant", "중추신경 흥분제\n(코카인·암페타민)", 335, 150, 270, 74, "rose"),
        N("halluc", "환각제·흡입제", 640, 150, 260, 74, "purple"),
        N("gambling", "도박장애(비물질)", 340, 270, 240, 64, "amber")
      ],
      links: [L("center", "depressant"), L("center", "stimulant"), L("center", "halluc"), L("center", "gambling")]
    },

    // ===== 14장 =====
    {
      id: "vis_ch14_01", chapter: 14, title: "신경발달장애의 유형",
      source: "교재 14장 신경발달장애 하위유형을 재구성",
      relatedTerms: ["지적발달장애", "의사소통장애", "자폐스펙트럼장애", "주의력결핍 과잉행동장애(ADHD)", "특정학습장애", "운동장애"],
      width: 940, height: 460,
      nodes: [
        N("center", "신경발달장애", 370, 190, 210, 74, "navy"),
        N("intellectual", "지적발달장애", 70, 40, 230, 60, "blue"),
        N("communication", "의사소통장애", 660, 40, 230, 60, "teal"),
        N("autism", "자폐스펙트럼장애", 680, 150, 240, 60, "purple"),
        N("adhd", "주의력결핍 과잉행동장애", 600, 270, 320, 60, "rose"),
        N("learning", "특정학습장애", 690, 380, 230, 60, "amber"),
        N("motor", "운동장애(틱 등)", 60, 380, 240, 60, "mint")
      ],
      links: [L("center", "intellectual"), L("center", "communication"), L("center", "autism"), L("center", "adhd"), L("center", "learning"), L("center", "motor")]
    },
    {
      id: "vis_ch14_02", chapter: 14, title: "파괴적·충동조절 및 품행장애",
      source: "교재 14장 파괴적·충동조절 및 품행장애를 재구성",
      relatedTerms: ["적대적 반항장애", "간헐적 폭발장애", "품행장애", "병적 방화", "병적 도벽"],
      width: 900, height: 460,
      nodes: [
        N("center", "파괴적·충동조절\n및 품행장애", 340, 185, 220, 80, "navy"),
        N("odd", "적대적 반항장애", 60, 40, 240, 64, "amber"),
        N("ied", "간헐적 폭발장애", 620, 40, 240, 64, "rose"),
        N("conduct", "품행장애", 640, 190, 220, 64, "purple"),
        N("pyromania", "병적 방화", 620, 340, 240, 64, "blue"),
        N("kleptomania", "병적 도벽", 60, 340, 240, 64, "teal")
      ],
      links: [L("center", "odd"), L("center", "ied"), L("center", "conduct"), L("center", "pyromania"), L("center", "kleptomania")]
    },
    {
      id: "vis_ch14_03", chapter: 14, title: "신경인지장애",
      source: "교재 14장 신경인지장애의 구분을 재구성",
      relatedTerms: ["주요 신경인지장애", "경도 신경인지장애", "섬망"],
      width: 1000, height: 260,
      nodes: [
        N("root", "신경인지장애", 380, 30, 220, 64, "navy"),
        N("major", "주요 신경인지장애\n(독립성 손상, 치매)", 40, 150, 340, 80, "purple"),
        N("mild", "경도 신경인지장애\n(독립성 유지)", 420, 150, 300, 80, "blue"),
        N("delirium", "섬망\n(급성·변동)", 740, 150, 240, 80, "rose")
      ],
      links: [L("root", "major"), L("root", "mild"), L("root", "delirium")]
    },

    // ===== 15장 =====
    {
      id: "vis_ch15_01", chapter: 15, title: "한국의 문화특수적 증후군",
      source: "교재 15장 한국인의 문화특수적 증후군을 재구성",
      relatedTerms: ["화병", "신병", "문화특수적 증후군"],
      width: 820, height: 280,
      nodes: [
        N("center", "문화특수적\n증후군", 310, 105, 220, 74, "navy"),
        N("hwabyeong", "화병\n(억울·분노 억제)", 30, 30, 250, 74, "rose"),
        N("shinbyeong", "신병\n(무당 입무 전 고통)", 540, 30, 260, 74, "purple"),
        N("culture", "문화적 상대성", 300, 210, 240, 56, "teal")
      ],
      links: [L("center", "hwabyeong"), L("center", "shinbyeong"), L("center", "culture")]
    },
    {
      id: "vis_ch15_02", chapter: 15, title: "한국인의 심리적 특성",
      source: "교재 15장 한국인의 심리적 특성을 재구성",
      relatedTerms: ["정(情)", "한(恨)", "체면", "눈치", "우리성"],
      width: 900, height: 460,
      nodes: [
        N("center", "한국인의\n심리적 특성", 350, 190, 200, 80, "navy"),
        N("jeong", "정(情)", 90, 40, 200, 60, "rose"),
        N("han", "한(恨)", 620, 40, 200, 60, "purple"),
        N("chemyeon", "체면", 640, 200, 200, 60, "blue"),
        N("nunchi", "눈치", 620, 360, 200, 60, "teal"),
        N("woori", "우리성", 90, 360, 200, 60, "amber")
      ],
      links: [L("center", "jeong"), L("center", "han"), L("center", "chemyeon"), L("center", "nunchi"), L("center", "woori")]
    },
    {
      id: "vis_ch15_03", chapter: 15, title: "행복의 두 측면",
      source: "교재 15장 행복과 주관적 안녕을 재구성",
      relatedTerms: ["쾌락적 행복", "자기실현적 행복", "행복(주관적 안녕)"],
      width: 860, height: 260,
      nodes: [
        N("swb", "주관적 안녕(행복)", 320, 30, 240, 64, "navy"),
        N("hedonic", "쾌락적 행복\n(즐거움·고통 회피)", 40, 150, 340, 80, "amber"),
        N("eudaimonic", "자기실현적 행복\n(잠재력·의미)", 480, 150, 340, 80, "teal")
      ],
      links: [L("swb", "hedonic"), L("swb", "eudaimonic")]
    }
  ];

  const rawVisualQuestions = {
    1: [
      ["avq_ch01_001", "vis_ch01_01", "label", ["center"], "이상행동을 판별하는 네 기준을 아우르는 가운데 물음표는?", ["이상행동·정신장애 판별기준", "방어기제", "성반응주기", "전체행동"], 0, "네 가지 기준(적응 저하·주관적 고통·문화 일탈·통계 일탈)으로 이상행동을 판별한다.", "하"],
      ["avq_ch01_002", "vis_ch01_01", "label", ["statistic"], "평균에서 크게 벗어난 드문 특성을 이상으로 보는 물음표 기준은?", ["통계적 규준의 일탈", "적응 기능의 저하", "주관적 고통", "문화적 규범의 일탈"], 0, "통계적 규준의 일탈은 평균에서 크게 벗어난 드문 특성을 이상으로 본다.", "중"],
      ["avq_ch01_003", "vis_ch01_01", "label", ["culture"], "개인이 속한 사회의 규범에서 벗어난 행동을 이상으로 보는 물음표 기준은?", ["문화적 규범의 일탈", "통계적 규준의 일탈", "적응 기능의 손상", "주관적 불편감"], 0, "문화적 규범의 일탈은 사회문화적 규범을 벗어난 행동을 이상으로 본다.", "중"],
      ["avq_ch01_004", "vis_ch01_02", "sequence", [], "이상심리학 역사의 흐름으로 옳은 것은?", ["고대 귀신론→그리스 신체 원인론→중세 귀신론→근대 인도주의→현대 과학", "그리스 신체 원인론→고대 귀신론→현대→중세", "중세 귀신론→고대 귀신론→근대→그리스", "현대→근대→중세→고대 순"], 0, "귀신론과 신체 원인론이 교차하다 근대 인도주의를 거쳐 현대 과학적 이상심리학으로 발전했다.", "중"],
      ["avq_ch01_005", "vis_ch01_02", "modelIdentification", [], "정신병원 수용자의 쇠사슬을 풀고 도덕치료를 도입한 근대의 인도주의 개혁가는?", ["Pinel", "Kraepelin", "Freud", "Watson"], 0, "Pinel은 수용자의 쇠사슬을 풀고 인간적 처우(도덕치료)를 시작했다.", "하"],
      ["avq_ch01_006", "vis_ch01_03", "label", ["cause"], "이상행동을 유발·지속시키는 요인을 밝히는 물음표 연구주제는?", ["이상행동의 원인 규명", "이상행동의 발견과 기술", "이상행동의 예방", "객관적 측정"], 0, "원인 규명은 이상행동을 유발·지속시키는 요인을 과학적으로 밝히는 주제이다.", "중"],
      ["avq_ch01_007", "vis_ch01_03", "errorDetection", [], "이상심리학의 연구주제로 보기 어려운 것은?", ["약물의 화학구조 합성", "이상행동의 발견과 기술", "이상행동의 원인 규명", "이상행동의 치료와 예방"], 0, "약물의 화학구조 합성은 이상심리학의 연구주제가 아니다.", "중"],
      ["avq_ch01_008", "vis_ch01_01", "interpretation", [], "여러 판별기준을 함께 고려해야 하는 이유로 가장 적절한 것은?", ["각 기준마다 한계가 있어 어느 하나만으로는 이상을 규정하기 어렵기 때문", "통계적 기준이 항상 가장 정확하기 때문", "문화는 이상 판단과 무관하기 때문", "고통이 없으면 결코 장애가 아니기 때문"], 0, "각 판별기준은 저마다 한계가 있어 여러 기준을 종합적으로 고려해야 한다.", "상"]
    ],
    2: [
      ["avq_ch02_001", "vis_ch02_01", "label", ["ego"], "원초아·초자아·현실의 요구를 중재하는 물음표 성격구조는?", ["자아", "원초아", "초자아", "페르소나"], 0, "자아는 현실원리에 따라 원초아·초자아·현실의 요구를 조정한다.", "하"],
      ["avq_ch02_002", "vis_ch02_01", "label", ["superego"], "도덕원리에 따라 양심과 이상을 담당하는 물음표 성격구조는?", ["초자아", "자아", "원초아", "전의식"], 0, "초자아는 도덕원리에 따라 양심과 이상을 담당한다.", "중"],
      ["avq_ch02_003", "vis_ch02_01", "relationship", [], "성격 삼원구조에 대한 설명으로 옳은 것은?", ["자아는 원초아·초자아·현실의 요구를 조정한다", "원초아는 도덕원리를 따른다", "초자아는 쾌락원리를 따른다", "자아는 전적으로 무의식에 있다"], 0, "자아는 세 요구를 조정하는 중재자이며, 원초아는 쾌락원리·초자아는 도덕원리를 따른다.", "중"],
      ["avq_ch02_004", "vis_ch02_02", "label", ["disorder"], "취약성과 스트레스가 상호작용한 결과 나타나는 물음표는?", ["정신장애 발병", "방어기제", "고전적 조건형성", "자기실현"], 0, "취약성-스트레스 모델에서는 두 요인의 상호작용으로 정신장애가 발병한다.", "중"],
      ["avq_ch02_005", "vis_ch02_02", "interpretation", [], "취약성-스트레스 모델의 핵심 주장으로 가장 적절한 것은?", ["개인의 취약성과 환경적 스트레스가 함께 작용하여 장애가 발생한다", "장애는 오직 유전으로만 결정된다", "스트레스만 있으면 누구나 같은 장애에 걸린다", "취약성은 장애와 무관하다"], 0, "취약성과 스트레스의 상호작용으로 장애 발생을 설명하는 통합적 모델이다.", "상"],
      ["avq_ch02_006", "vis_ch02_03", "label", ["cog"], "왜곡된 사고와 신념으로 이상행동을 설명하는 물음표 입장은?", ["인지적 입장", "정신분석적 입장", "행동주의적 입장", "생물학적 입장"], 0, "인지적 입장은 왜곡된 사고와 역기능적 신념을 이상행동의 원인으로 본다.", "중"],
      ["avq_ch02_007", "vis_ch02_03", "modelIdentification", [], "무의식적 갈등을 이상행동의 원인으로 보는 이론적 입장은?", ["정신분석적 입장", "행동주의적 입장", "인지적 입장", "생물학적 입장"], 0, "정신분석적 입장은 무의식적 갈등을 이상행동의 핵심 원인으로 본다.", "하"],
      ["avq_ch02_008", "vis_ch02_03", "errorDetection", [], "이상행동을 설명하는 주요 이론적 입장으로 보기 어려운 것은?", ["점성술적 입장", "행동주의적 입장", "인지적 입장", "생물학적 입장"], 0, "점성술적 입장은 과학적 이론적 입장이 아니다.", "하"]
    ],
    3: [
      ["avq_ch03_001", "vis_ch03_01", "label", ["categorical"], "장애의 유무를 질적으로 구분하는 물음표 분류 방식은?", ["범주적 분류", "차원적 분류", "투사적 검사", "역학연구"], 0, "범주적 분류는 장애의 유무를 질적으로 구분한다.", "중"],
      ["avq_ch03_002", "vis_ch03_01", "relationship", [], "범주적 분류와 차원적 분류에 대한 설명으로 옳은 것은?", ["범주적 분류는 장애 유무를, 차원적 분류는 증상의 정도를 본다", "차원적 분류는 장애를 흑백으로 나눈다", "범주적 분류는 증상을 연속선으로 본다", "두 분류는 완전히 동일하다"], 0, "범주적 분류는 유무를, 차원적 분류는 증상의 정도를 연속선상에서 본다.", "중"],
      ["avq_ch03_003", "vis_ch03_02", "label", ["test"], "표준화된 검사로 심리적 특성을 측정하는 물음표 평가방법은?", ["심리검사법", "면접법", "행동관찰법", "뇌 영상술"], 0, "심리검사법은 표준화된 검사로 심리적 특성을 측정한다.", "하"],
      ["avq_ch03_004", "vis_ch03_02", "label", ["interview"], "대화를 통해 정보를 수집하는 물음표 평가방법은?", ["면접법", "심리생리적 측정", "뇌 영상술", "심리검사법"], 0, "면접법은 대화를 통해 내담자의 문제와 상태에 관한 정보를 수집한다.", "하"],
      ["avq_ch03_005", "vis_ch03_03", "label", ["projective"], "모호한 자극에 대한 반응으로 무의식적 특성을 파악하는 물음표 검사는?", ["투사적 검사(로르샤흐·TAT)", "객관적 검사(MMPI)", "지능검사", "신경심리검사"], 0, "투사적 검사는 모호한 자극에 대한 반응으로 무의식적 특성을 파악한다.", "중"],
      ["avq_ch03_006", "vis_ch03_03", "modelIdentification", [], "잉크반점에 대한 반응을 분석하는 대표적 투사검사는?", ["로르샤흐 검사", "MMPI", "웩슬러 지능검사", "MRI"], 0, "로르샤흐 검사는 잉크반점 반응을 분석하는 대표적 투사검사이다.", "중"],
      ["avq_ch03_007", "vis_ch03_02", "errorDetection", [], "정신장애의 평가방법으로 보기 어려운 것은?", ["점(占) 상담", "면접법", "행동관찰법", "심리검사법"], 0, "점 상담은 과학적 평가방법이 아니다.", "하"],
      ["avq_ch03_008", "vis_ch03_01", "interpretation", [], "정신장애 분류의 단점으로 가장 적절한 것은?", ["진단명이 낙인이 되고 개인의 고유성을 간과할 수 있다", "의사소통을 방해한다", "연구를 불가능하게 한다", "치료계획 수립을 막는다"], 0, "분류는 유용하지만 낙인과 개인의 고유성 간과라는 단점이 있다.", "상"]
    ],
    4: [
      ["avq_ch04_001", "vis_ch04_01", "label", ["catastrophe"], "공황의 악순환에서 신체감각을 위험으로 잘못 해석하는 물음표 단계는?", ["파국적 해석", "안전행동", "이완", "점진적 노출"], 0, "공황장애 인지모델은 신체감각의 파국적 해석이 공황을 유발한다고 본다.", "중"],
      ["avq_ch04_002", "vis_ch04_01", "sequence", [], "공황장애 인지모델의 악순환 흐름으로 옳은 것은?", ["신체감각→파국적 해석→불안 급증→신체감각 증폭", "파국적 해석→신체감각→이완→회복", "불안 급증→안전감→신체감각 소거", "신체감각→이완→불안 감소"], 0, "신체감각을 파국적으로 해석하면 불안이 급증하고 신체감각이 증폭되는 악순환이 돈다.", "상"],
      ["avq_ch04_003", "vis_ch04_02", "label", ["negreinforce"], "회피행동이 불안을 낮춰 공포가 유지되게 하는 물음표 과정은?", ["조작적 조건형성(부적 강화)", "고전적 조건형성", "체계적 둔감법", "노출치료"], 0, "회피가 불안을 줄여 주어(부적 강화) 공포가 유지된다.", "상"],
      ["avq_ch04_004", "vis_ch04_02", "sequence", [], "이요인 이론에서 공포의 형성과 유지 순서로 옳은 것은?", ["중성 자극→고전적 조건형성→회피→부적 강화로 유지", "회피→중성 자극→고전적 조건형성", "부적 강화→회피→고전적 조건형성", "고전적 조건형성→소거→공포 강화"], 0, "고전적 조건형성으로 공포가 형성되고 회피의 부적 강화로 유지된다.", "중"],
      ["avq_ch04_005", "vis_ch04_03", "label", ["panic"], "예기치 못한 공황발작이 반복되는 물음표 불안장애는?", ["공황장애", "범불안장애", "선택적 함구증", "분리불안장애"], 0, "공황장애는 예기치 못한 공황발작이 반복되고 예기불안이 동반된다.", "중"],
      ["avq_ch04_006", "vis_ch04_03", "label", ["social"], "타인에게 평가받는 상황을 두려워하는 물음표 불안장애는?", ["사회불안장애", "광장공포증", "특정공포증", "범불안장애"], 0, "사회불안장애는 관찰·평가받는 사회적 상황을 과도하게 두려워한다.", "중"],
      ["avq_ch04_007", "vis_ch04_03", "errorDetection", [], "불안장애에 속하지 않는 것은?", ["강박장애", "공황장애", "사회불안장애", "분리불안장애"], 0, "강박장애는 DSM-5에서 강박 및 관련 장애로 분리되어 불안장애가 아니다.", "중"],
      ["avq_ch04_008", "vis_ch04_01", "interpretation", [], "노출치료가 공황·불안을 감소시키는 이유로 가장 적절한 것은?", ["회피하지 않고 직면함으로써 파국적 예상이 틀렸음을 학습하기 때문", "불안을 즉시 없애 주기 때문", "안전행동을 늘려 주기 때문", "신체감각을 증폭시키기 때문"], 0, "노출은 두려운 자극에 직면하여 파국적 예상이 실제로 일어나지 않음을 학습하게 한다.", "상"]
    ],
    5: [
      ["avq_ch05_001", "vis_ch05_01", "label", ["compulsion"], "불안을 줄이기 위해 반복하는 물음표 행동은?", ["강박행동", "강박사고", "침투사고", "안전기지"], 0, "강박행동은 불안을 줄이기 위해 반복하는 행동이나 심리적 의식이다.", "하"],
      ["avq_ch05_002", "vis_ch05_01", "sequence", [], "강박장애 악순환의 흐름으로 옳은 것은?", ["침투적 강박사고→불안 증가→강박행동→일시적 불안 감소→강박 강화", "강박행동→침투사고→불안 소거", "불안 감소→강박사고→강박행동 중단", "침투사고→이완→불안 소멸"], 0, "침투사고로 불안이 커지고 강박행동으로 잠시 줄어드는 과정이 강박을 강화한다.", "중"],
      ["avq_ch05_003", "vis_ch05_01", "label", ["relief"], "강박행동 뒤 불안이 잠시 줄어 강박이 강화되는 물음표 단계는?", ["일시적 불안 감소(부적 강화)", "팽창된 책임감", "사고-행위 융합", "습관화"], 0, "강박행동 뒤의 일시적 불안 감소가 부적 강화로 작용하여 강박을 유지시킨다.", "상"],
      ["avq_ch05_004", "vis_ch05_02", "label", ["hoard"], "물건을 버리지 못하고 쌓아두는 물음표 장애는?", ["저장장애", "신체이형장애", "털뽑기장애", "강박장애"], 0, "저장장애는 물건을 버리지 못하고 과도하게 쌓아두는 장애이다.", "중"],
      ["avq_ch05_005", "vis_ch05_02", "label", ["bdd"], "외모의 사소한 결함에 과도하게 집착하는 물음표 장애는?", ["신체이형장애", "저장장애", "피부뜯기장애", "강박장애"], 0, "신체이형장애는 외모의 사소한 결함에 과도하게 집착한다.", "중"],
      ["avq_ch05_006", "vis_ch05_03", "modelIdentification", [], "강박자극에 노출시키되 강박행동을 못 하게 하는 강박장애의 대표적 치료는?", ["노출 및 반응방지법", "꿈 분석", "감각집중법", "심상적 노출만 반복"], 0, "노출 및 반응방지법(ERP)은 강박장애의 대표적 인지행동치료이다.", "중"],
      ["avq_ch05_007", "vis_ch05_02", "errorDetection", [], "강박 및 관련 장애에 속하지 않는 것은?", ["공황장애", "강박장애", "저장장애", "털뽑기장애"], 0, "공황장애는 불안장애에 속하며 강박 및 관련 장애가 아니다.", "중"],
      ["avq_ch05_008", "vis_ch05_03", "interpretation", [], "반응방지(강박행동 금지)가 치료에 중요한 이유로 가장 적절한 것은?", ["강박행동 없이도 불안이 저절로 줄어든다는 것을 학습하게 하기 때문", "강박행동을 늘려 안심시키기 때문", "불안을 영원히 없애 주기 때문", "침투사고를 즉시 제거하기 때문"], 0, "반응방지는 강박행동 없이도 불안이 습관화로 감소함을 학습하게 한다.", "상"]
    ],
    6: [
      ["avq_ch06_001", "vis_ch06_01", "label", ["reexp"], "외상 기억이 침습적으로 되살아나는 물음표 증상군은?", ["재경험", "회피", "과각성", "해리"], 0, "재경험은 침습·악몽·플래시백으로 외상이 되살아나는 증상군이다.", "중"],
      ["avq_ch06_002", "vis_ch06_01", "label", ["arousal"], "과도한 경계와 놀람반응을 보이는 물음표 증상군은?", ["과각성", "재경험", "회피", "부정적 인지"], 0, "과각성은 과도한 경계·놀람반응·집중곤란·수면장애로 나타난다.", "중"],
      ["avq_ch06_003", "vis_ch06_02", "label", ["acute"], "외상 후 3일에서 1개월 사이에 진단되는 물음표 장애는?", ["급성 스트레스장애", "외상후 스트레스장애", "적응장애", "지속성 애도장애"], 0, "급성 스트레스장애는 외상 후 3일~1개월 사이에 진단된다.", "중"],
      ["avq_ch06_004", "vis_ch06_02", "sequence", [], "외상 후 증상 지속기간에 따른 진단으로 옳은 것은?", ["외상 사건→(1개월 이내) 급성 스트레스장애→(1개월 이상) PTSD", "PTSD→급성 스트레스장애→외상 사건", "급성 스트레스장애는 1년 이상 지속될 때 진단", "PTSD는 3일 이내에 진단"], 0, "증상이 1개월 이내면 급성 스트레스장애, 1개월 이상 지속되면 PTSD로 진단한다.", "중"],
      ["avq_ch06_005", "vis_ch06_03", "label", ["grief"], "사별 후 애도가 비정상적으로 오래 지속되는 물음표 장애는?", ["지속성 애도장애", "적응장애", "반응성 애착장애", "급성 스트레스장애"], 0, "지속성 애도장애는 사별 후 애도가 비정상적으로 강하고 오래 지속된다.", "중"],
      ["avq_ch06_006", "vis_ch06_03", "label", ["disinhib"], "낯선 사람에게 무분별하게 친밀하게 접근하는 물음표 아동기 장애는?", ["탈억제성 사회적 접근장애", "반응성 애착장애", "분리불안장애", "적응장애"], 0, "탈억제성 사회적 접근장애는 낯선 사람에게 무분별하게 친밀하게 접근한다.", "상"],
      ["avq_ch06_007", "vis_ch06_01", "modelIdentification", [], "재경험·회피·부정적 인지·과각성을 핵심 증상으로 하는 장애는?", ["외상후 스트레스장애", "공황장애", "강박장애", "조현병"], 0, "네 증상군을 핵심으로 하는 장애는 외상후 스트레스장애이다.", "하"],
      ["avq_ch06_008", "vis_ch06_03", "interpretation", [], "반응성 애착장애와 탈억제성 사회적 접근장애가 공유하는 원인으로 가장 적절한 것은?", ["심각한 양육 결핍과 애착 형성 기회의 박탈", "과잉보호적 양육", "유전적 조현병 소인", "고전적 조건형성된 공포"], 0, "두 애착장애는 모두 심각한 양육 결핍과 애착 형성 기회의 박탈에서 비롯된다.", "상"]
    ],
    7: [
      ["avq_ch07_001", "vis_ch07_01", "label", ["did"], "둘 이상의 별개 성격 상태가 번갈아 나타나는 물음표 장애는?", ["해리성 정체감장애", "해리성 기억상실증", "이인증/비현실감 장애", "신체증상장애"], 0, "해리성 정체감장애는 둘 이상의 별개 성격 상태가 번갈아 나타난다.", "중"],
      ["avq_ch07_002", "vis_ch07_01", "label", ["depers"], "자신이나 현실이 낯설고 비현실적으로 느껴지는 물음표 장애는?", ["이인증/비현실감 장애", "해리성 정체감장애", "질병불안장애", "전환장애"], 0, "이인증/비현실감 장애는 자신이나 현실이 낯설게 느껴지는 장애이다.", "중"],
      ["avq_ch07_003", "vis_ch07_01", "modelIdentification", [], "해리장애의 공통된 핵심 특징으로 가장 적절한 것은?", ["의식·기억·정체감의 통합 실패", "외모에 대한 집착", "신체감각의 파국적 해석", "반복적 폭식"], 0, "해리장애는 의식·기억·정체감·지각의 통합이 붕괴되는 것이 공통 특징이다.", "중"],
      ["avq_ch07_004", "vis_ch07_02", "label", ["illness"], "신체증상은 거의 없는데 심각한 병에 걸렸다고 집착하는 물음표 장애는?", ["질병불안장애", "신체증상장애", "인위성장애", "전환장애"], 0, "질병불안장애는 신체증상이 경미하거나 없는데도 심각한 병에 대한 집착과 공포를 보인다.", "중"],
      ["avq_ch07_005", "vis_ch07_02", "label", ["functional"], "신경학적 이상 없이 마비·실명 등이 나타나는 물음표 장애는?", ["기능성 신경학적 증상장애(전환장애)", "질병불안장애", "신체증상장애", "인위성장애"], 0, "기능성 신경학적 증상장애(전환장애)는 신경학적 이상 없이 운동·감각 기능이상을 보인다.", "상"],
      ["avq_ch07_006", "vis_ch07_03", "label", ["primary"], "신체증상으로 무의식적 갈등의 불안을 회피하는 물음표 이득은?", ["일차 이득", "이차 이득", "꾀병", "이인증"], 0, "일차 이득은 신체증상을 통해 무의식적 갈등의 불안을 회피하는 것이다.", "상"],
      ["avq_ch07_007", "vis_ch07_02", "errorDetection", [], "신체증상 및 관련 장애에 속하지 않는 것은?", ["해리성 둔주", "신체증상장애", "질병불안장애", "인위성장애"], 0, "해리성 둔주는 해리장애에 속하며 신체증상 및 관련 장애가 아니다.", "중"],
      ["avq_ch07_008", "vis_ch07_03", "interpretation", [], "인위성장애가 꾀병과 구별되는 점으로 가장 적절한 것은?", ["외적 이득이 아니라 환자 역할 자체가 목적이라는 점", "항상 신체 손상이 동반된다는 점", "증상이 무의식적으로만 나타난다는 점", "반드시 아동에게만 발생한다는 점"], 0, "꾀병은 외적 이득이 뚜렷하지만 인위성장애는 환자 역할 자체가 목적이다.", "상"]
    ],
    8: [
      ["avq_ch08_001", "vis_ch08_01", "label", ["future"], "우울의 인지삼제 중 물음표(아래)에 해당하는 부정적 관점은?", ["미래에 대한 부정적 관점", "자기에 대한 부정적 관점", "세계에 대한 부정적 관점", "타인에 대한 긍정적 관점"], 0, "인지삼제는 자기·세계·미래에 대한 부정적 관점으로 이루어진다.", "중"],
      ["avq_ch08_002", "vis_ch08_01", "modelIdentification", [], "자기·세계·미래에 대한 부정적 관점(인지삼제)을 제시한 인물은?", ["Beck", "Freud", "Glasser", "Pinel"], 0, "우울의 인지삼제는 Aaron Beck이 제시했다.", "중"],
      ["avq_ch08_003", "vis_ch08_02", "label", ["bipolar1"], "적어도 한 번의 조증 삽화가 나타나는 물음표 장애는?", ["제1형 양극성장애", "제2형 양극성장애", "순환감정장애", "지속성 우울장애"], 0, "제1형 양극성장애는 적어도 한 번의 조증 삽화가 나타난다.", "중"],
      ["avq_ch08_004", "vis_ch08_02", "label", ["bipolar2"], "경조증 삽화와 주요우울 삽화가 나타나는 물음표 장애는?", ["제2형 양극성장애", "제1형 양극성장애", "주요우울장애", "순환감정장애"], 0, "제2형 양극성장애는 경조증 삽화와 주요우울 삽화가 나타난다.", "상"],
      ["avq_ch08_005", "vis_ch08_02", "relationship", [], "우울장애와 양극성장애를 구별하는 핵심으로 옳은 것은?", ["조증·경조증 삽화의 유무", "우울 삽화의 유무", "불안 증상의 유무", "환각의 유무"], 0, "조증·경조증 삽화의 유무가 양극성장애와 우울장애를 구별하는 핵심이다.", "중"],
      ["avq_ch08_006", "vis_ch08_03", "label", ["helpless"], "통제 불가능한 경험이 반복되어 학습되는 물음표는?", ["무력감(학습된 무기력)", "사고비약", "조증", "인지삼제"], 0, "통제 불가능한 경험의 반복은 학습된 무기력(무력감)으로 이어진다.", "상"],
      ["avq_ch08_007", "vis_ch08_03", "sequence", [], "학습된 무기력 모델의 흐름으로 옳은 것은?", ["통제 불가능한 경험 반복→무력감 학습→우울·수동성", "우울→무력감→통제 가능", "무력감→통제 경험→활력", "우울→조증→무력감"], 0, "통제 불가능한 경험이 반복되어 무력감을 학습하고 우울·수동성으로 이어진다.", "중"],
      ["avq_ch08_008", "vis_ch08_02", "errorDetection", [], "우울장애에 속하지 않는 것은?", ["제1형 양극성장애", "주요우울장애", "지속성 우울장애", "월경전 불쾌감장애"], 0, "제1형 양극성장애는 양극성 및 관련 장애에 속하며 우울장애가 아니다.", "상"]
    ],
    9: [
      ["avq_ch09_001", "vis_ch09_01", "label", ["positive"], "망상·환각처럼 정상 기능에 부가된 물음표 증상은?", ["양성 증상", "음성 증상", "인지 증상", "긴장증"], 0, "양성 증상은 정상 기능에 부가된 망상·환각·와해된 언어/행동이다.", "중"],
      ["avq_ch09_002", "vis_ch09_01", "label", ["negative"], "감정 둔마·무의욕처럼 정상 기능의 결핍인 물음표 증상은?", ["음성 증상", "양성 증상", "망상", "환각"], 0, "음성 증상은 감정 둔마·무의욕·무언어 등 정상 기능의 결핍이다.", "중"],
      ["avq_ch09_003", "vis_ch09_02", "label", ["dopamine"], "과잉활동이 양성 증상과 관련된다고 보는 물음표 신경전달물질은?", ["도파민", "GABA", "세로토닌", "멜라토닌"], 0, "조현병의 도파민 가설은 도파민 과잉활동을 양성 증상과 관련짓는다.", "중"],
      ["avq_ch09_004", "vis_ch09_02", "interpretation", [], "조현병 양성 증상 발현에 대한 취약성-스트레스 설명으로 옳은 것은?", ["취약성과 스트레스가 함께 도파민 과잉활동을 일으켜 양성 증상이 나타난다", "도파민 부족이 양성 증상을 일으킨다", "스트레스만으로 반드시 조현병이 생긴다", "취약성은 조현병과 무관하다"], 0, "생물학적 취약성과 스트레스가 상호작용하여 도파민 과잉활동과 양성 증상을 낳는다.", "상"],
      ["avq_ch09_005", "vis_ch09_03", "label", ["schizophrenia"], "특징 증상이 6개월 이상 지속되는 물음표 장애는?", ["조현병", "조현양상장애", "단기 정신병적 장애", "망상장애"], 0, "조현병은 장해가 6개월 이상 지속될 때 진단한다.", "중"],
      ["avq_ch09_006", "vis_ch09_03", "label", ["schizophreniform"], "조현병과 같으나 지속기간이 1~6개월인 물음표 장애는?", ["조현양상장애", "단기 정신병적 장애", "조현병", "조현정동장애"], 0, "조현양상장애는 조현병과 증상이 같으나 지속기간이 1~6개월이다.", "상"],
      ["avq_ch09_007", "vis_ch09_01", "errorDetection", [], "조현병의 음성 증상에 해당하지 않는 것은?", ["환각", "감정의 둔마", "무의욕증", "무언어증"], 0, "환각은 양성 증상이며 음성 증상이 아니다.", "중"],
      ["avq_ch09_008", "vis_ch09_02", "interpretation", [], "가족의 표현된 정서(EE)가 높을 때 조현병에 미치는 영향으로 가장 적절한 것은?", ["비난·적대·과잉간섭이 재발 위험을 높인다", "증상을 완전히 없앤다", "도파민을 정상화한다", "유전을 변화시킨다"], 0, "높은 표현된 정서(비난·적대·과잉간섭)는 조현병의 재발 위험을 높인다.", "상"]
    ],
    10: [
      ["avq_ch10_001", "vis_ch10_01", "label", ["clusterB"], "반사회성·연극성·자기애성·경계선을 포함하는 물음표 군집은?", ["B군 성격장애", "A군 성격장애", "C군 성격장애", "신경발달장애"], 0, "B군은 반사회성·연극성·자기애성·경계선으로 극적·감정적 특성을 공유한다.", "중"],
      ["avq_ch10_002", "vis_ch10_01", "label", ["clusterA"], "편집성·조현성·조현형을 포함하는, 기이·괴상함이 특징인 물음표 군집은?", ["A군 성격장애", "B군 성격장애", "C군 성격장애", "기분장애"], 0, "A군은 편집성·조현성·조현형으로 기이·괴상함이 특징이다.", "중"],
      ["avq_ch10_003", "vis_ch10_01", "relationship", [], "성격장애 군집에 대한 설명으로 옳은 것은?", ["A군은 기이·괴상, B군은 극적·감정적, C군은 불안·두려움이 특징이다", "A군은 불안·두려움이 특징이다", "C군은 극적·감정적이 특징이다", "세 군집은 증상이 동일하다"], 0, "A·B·C군은 각각 기이·괴상, 극적·감정적, 불안·두려움의 특성을 공유한다.", "중"],
      ["avq_ch10_004", "vis_ch10_02", "label", ["devalue"], "대상을 전적으로 나쁘게 지각하는 물음표(분리의 한 극단)는?", ["평가절하", "이상화", "자기실현", "승화"], 0, "분리(splitting)는 이상화와 평가절하의 양극단을 오간다.", "상"],
      ["avq_ch10_005", "vis_ch10_02", "modelIdentification", [], "이상화와 평가절하를 오가며 대상을 양극단으로 지각하는 방어기제는?", ["분리(splitting)", "억압", "승화", "합리화"], 0, "경계선 성격장애에서 두드러지는 방어기제는 분리(splitting)이다.", "상"],
      ["avq_ch10_006", "vis_ch10_03", "label", ["traits"], "부정적 정서성·적대·탈억제 등으로 평가하는 물음표 요소는?", ["병리적 성격특질", "성격 기능의 손상", "범주적 진단", "자아동조성"], 0, "대안모델은 성격 기능의 손상과 병리적 성격특질(5개)로 평가한다.", "상"],
      ["avq_ch10_007", "vis_ch10_01", "errorDetection", [], "B군 성격장애에 속하지 않는 것은?", ["편집성 성격장애", "반사회성 성격장애", "경계선 성격장애", "자기애성 성격장애"], 0, "편집성 성격장애는 A군에 속하며 B군이 아니다.", "중"],
      ["avq_ch10_008", "vis_ch10_03", "interpretation", [], "DSM-5 대안모델이 도입된 이유로 가장 적절한 것은?", ["범주적 분류의 장애 간 공존·경계 모호 문제를 차원적으로 보완하기 위해", "성격장애를 더 많이 진단하기 위해", "성격을 무시하기 위해", "치료를 어렵게 하기 위해"], 0, "대안모델은 범주적 분류의 공존·경계 모호 문제를 차원적으로 보완한다.", "상"]
    ],
    11: [
      ["avq_ch11_001", "vis_ch11_01", "label", ["anorexia"], "체중증가를 극심하게 두려워하며 음식을 제한하는 물음표 장애는?", ["신경성 식욕부진증", "신경성 폭식증", "폭식장애", "이식증"], 0, "신경성 식욕부진증은 체중증가를 극심하게 두려워하며 음식을 제한한다.", "중"],
      ["avq_ch11_002", "vis_ch11_01", "label", ["bulimia"], "폭식 후 제거행동을 반복하는 물음표 장애는?", ["신경성 폭식증", "신경성 식욕부진증", "폭식장애", "되새김장애"], 0, "신경성 폭식증은 폭식 후 제거행동을 반복하며 체중은 대체로 정상이다.", "중"],
      ["avq_ch11_003", "vis_ch11_02", "sequence", [], "폭식-제거의 악순환 흐름으로 옳은 것은?", ["체형 불만→엄격한 다이어트→폭식→제거·죄책감→체형 불만", "폭식→다이어트 중단→만족", "제거→폭식→다이어트 없음", "다이어트→만족→폭식 소거"], 0, "체형 불만과 엄격한 다이어트가 폭식과 제거를 부르고 다시 체형 불만으로 순환한다.", "중"],
      ["avq_ch11_004", "vis_ch11_02", "label", ["purge"], "폭식 후 체중증가를 막으려는 물음표 보상행동 단계는?", ["제거(구토·하제 등)", "다이어트", "체형 불만", "습관화"], 0, "제거행동은 폭식 후 구토·하제 등으로 체중증가를 막으려는 보상행동이다.", "상"],
      ["avq_ch11_005", "vis_ch11_03", "label", ["narcolepsy"], "낮에 갑작스러운 수면발작이 반복되는 물음표 장애는?", ["기면증", "불면장애", "과다수면장애", "악몽장애"], 0, "기면증은 낮에 갑작스러운 수면발작이 반복된다.", "중"],
      ["avq_ch11_006", "vis_ch11_03", "label", ["insomnia"], "잠들기·수면유지가 어려운 물음표 장애는?", ["불면장애", "기면증", "호흡관련 수면장애", "일주기리듬 수면장애"], 0, "불면장애는 잠들기나 수면유지의 어려움으로 주간 기능이 손상된다.", "하"],
      ["avq_ch11_007", "vis_ch11_03", "errorDetection", [], "수면이상증(사건수면)에 해당하지 않는 것은?", ["불면장애", "몽유병", "야경증", "악몽장애"], 0, "불면장애는 사건수면(수면이상증)이 아니라 별개의 수면장애이다.", "상"],
      ["avq_ch11_008", "vis_ch11_02", "interpretation", [], "폭식이 반복적으로 유지되는 심리적 기능으로 가장 적절한 것은?", ["부정적 정서를 일시적으로 완화해 주기 때문", "체중을 늘려 주기 때문", "다이어트를 강화하기 때문", "죄책감을 없애 주기 때문"], 0, "폭식은 부정적 정서를 일시적으로 완화하는 정서조절 기능을 하여 유지된다.", "상"]
    ],
    12: [
      ["avq_ch12_001", "vis_ch12_01", "label", ["orgasm"], "성반응주기에서 흥분기 다음, 해소기 이전의 물음표 단계는?", ["절정기", "욕구기", "흥분기", "해소기"], 0, "성반응주기는 욕구기→흥분기→절정기→해소기 순으로 진행된다.", "중"],
      ["avq_ch12_002", "vis_ch12_01", "sequence", [], "성반응주기의 순서로 옳은 것은?", ["욕구기→흥분기→절정기→해소기", "흥분기→욕구기→해소기→절정기", "절정기→욕구기→흥분기→해소기", "해소기→절정기→흥분기→욕구기"], 0, "성반응주기는 욕구·흥분·절정·해소의 네 단계로 이어진다.", "하"],
      ["avq_ch12_003", "vis_ch12_02", "label", ["observer"], "성행위 중 자신을 관찰·평가하여 몰입을 방해하는 물음표는?", ["관찰자 역할", "감각집중법", "해소기", "이완"], 0, "관찰자 역할은 성행위 중 자신을 관찰·평가하여 몰입을 방해한다.", "상"],
      ["avq_ch12_004", "vis_ch12_02", "interpretation", [], "감각집중법이 성기능부전 치료에 도움이 되는 이유로 가장 적절한 것은?", ["수행 압박과 관찰자 역할에서 벗어나 감각에 집중하게 하기 때문", "성적 각성을 억제하기 때문", "수행불안을 강화하기 때문", "성교육을 대체하기 때문"], 0, "감각집중법은 수행 압박을 줄이고 감각에 집중하게 하여 악순환을 끊는다.", "상"],
      ["avq_ch12_005", "vis_ch12_03", "label", ["voyeur"], "눈치채지 못하는 사람을 몰래 관찰하며 흥분하는 물음표 장애는?", ["관음장애", "노출장애", "마찰도착장애", "복장도착장애"], 0, "관음장애는 눈치채지 못하는 사람의 나체·성행위를 몰래 관찰하며 흥분한다.", "중"],
      ["avq_ch12_006", "vis_ch12_03", "label", ["pedo"], "사춘기 이전 아동에 대한 성적 흥분을 특징으로 하는 물음표 장애는?", ["소아성애장애", "물품음란장애", "성적 가학장애", "노출장애"], 0, "소아성애장애는 사춘기 이전 아동에 대한 성적 흥분을 특징으로 한다.", "중"],
      ["avq_ch12_007", "vis_ch12_03", "errorDetection", [], "변태성욕장애의 유형으로 보기 어려운 것은?", ["발기장애", "관음장애", "노출장애", "소아성애장애"], 0, "발기장애는 성기능부전에 속하며 변태성욕장애가 아니다.", "중"],
      ["avq_ch12_008", "vis_ch12_01", "modelIdentification", [], "성반응주기와 성치료 기법(감각집중법)을 제시한 연구자는?", ["Masters와 Johnson", "Freud", "Beck", "Glasser"], 0, "성반응주기와 감각집중법은 Masters와 Johnson이 제시했다.", "중"]
    ],
    13: [
      ["avq_ch13_001", "vis_ch13_01", "label", ["tolerance"], "같은 효과를 얻기 위해 점점 더 많은 양이 필요해지는 물음표 현상은?", ["내성", "금단", "갈망", "해독"], 0, "내성은 같은 효과를 얻기 위해 점점 더 많은 양이 필요해지는 현상이다.", "중"],
      ["avq_ch13_002", "vis_ch13_01", "label", ["withdrawal"], "물질 사용을 중단할 때 나타나는 불쾌한 물음표 증상군은?", ["금단", "내성", "갈망", "중독"], 0, "금단은 물질 사용을 중단·감량할 때 나타나는 불쾌한 증상군이다.", "중"],
      ["avq_ch13_003", "vis_ch13_02", "label", ["relief"], "금단·불쾌감을 회피하려고 물질을 사용하게 되는 물음표(부적 강화)는?", ["금단·불쾌감 회피", "쾌감·도취", "내성", "해독"], 0, "금단·불쾌감의 회피는 물질 사용을 유지시키는 부적 강화로 작용한다.", "상"],
      ["avq_ch13_004", "vis_ch13_02", "relationship", [], "물질사용을 유지시키는 강화에 대한 설명으로 옳은 것은?", ["쾌감은 정적 강화, 금단 회피는 부적 강화로 사용을 유지시킨다", "쾌감은 부적 강화이다", "금단 회피는 처벌이다", "강화는 중독과 무관하다"], 0, "쾌감(정적 강화)과 금단 회피(부적 강화)가 함께 물질 사용을 유지시킨다.", "상"],
      ["avq_ch13_005", "vis_ch13_03", "label", ["gambling"], "물질 없이 행위에 중독되는 물음표 비물질관련 장애는?", ["도박장애", "알코올 사용장애", "환각제 관련 장애", "니코틴 사용장애"], 0, "도박장애는 물질 없이 행위에 중독되는 유일한 비물질관련 장애이다.", "중"],
      ["avq_ch13_006", "vis_ch13_03", "label", ["stimulant"], "코카인·암페타민처럼 각성을 높이는 물음표 물질 분류는?", ["중추신경 흥분제", "중추신경 억제제", "환각제", "아편계"], 0, "중추신경 흥분제는 코카인·암페타민처럼 각성을 높이는 물질이다.", "중"],
      ["avq_ch13_007", "vis_ch13_01", "errorDetection", [], "물질사용장애의 핵심 특징으로 보기 어려운 것은?", ["신체상 왜곡", "내성", "금단", "갈망"], 0, "신체상 왜곡은 섭식장애의 특징이며 물질사용장애의 핵심 특징이 아니다.", "중"],
      ["avq_ch13_008", "vis_ch13_03", "modelIdentification", [], "물질관련 및 중독 장애 범주에 유일하게 포함된 행위중독은?", ["도박장애", "인터넷게임장애", "쇼핑중독", "운동중독"], 0, "DSM-5에서 행위중독으로 공식 포함된 것은 도박장애뿐이다.", "중"]
    ],
    14: [
      ["avq_ch14_001", "vis_ch14_01", "label", ["autism"], "사회적 의사소통 결함과 반복적 행동이 특징인 물음표 장애는?", ["자폐스펙트럼장애", "특정학습장애", "ADHD", "의사소통장애"], 0, "자폐스펙트럼장애는 사회적 의사소통 결함과 제한적·반복적 행동이 특징이다.", "중"],
      ["avq_ch14_002", "vis_ch14_01", "label", ["adhd"], "부주의·과잉행동·충동성이 특징인 물음표 장애는?", ["주의력결핍 과잉행동장애(ADHD)", "자폐스펙트럼장애", "지적발달장애", "틱장애"], 0, "ADHD는 부주의·과잉행동·충동성을 특징으로 한다.", "중"],
      ["avq_ch14_003", "vis_ch14_02", "label", ["conduct"], "타인의 권리와 사회규범을 반복적으로 침해하는 물음표 장애는?", ["품행장애", "적대적 반항장애", "병적 방화", "병적 도벽"], 0, "품행장애는 타인의 권리와 사회규범을 반복적으로 침해한다.", "중"],
      ["avq_ch14_004", "vis_ch14_02", "label", ["odd"], "권위자에 대한 반항·분노·앙심이 특징인 물음표 장애는?", ["적대적 반항장애", "품행장애", "간헐적 폭발장애", "병적 도벽"], 0, "적대적 반항장애는 권위자에 대한 반항·분노·앙심이 특징이다.", "중"],
      ["avq_ch14_005", "vis_ch14_03", "label", ["major"], "인지 저하가 심해 일상 독립성이 손상된 물음표 장애(치매)는?", ["주요 신경인지장애", "경도 신경인지장애", "섬망", "지적발달장애"], 0, "주요 신경인지장애는 인지 저하가 심해 일상 독립성이 손상된 상태(치매)이다.", "중"],
      ["avq_ch14_006", "vis_ch14_03", "relationship", [], "주요 신경인지장애와 경도 신경인지장애의 구별로 옳은 것은?", ["일상생활의 독립성 손상 여부로 구분한다", "발병 연령으로만 구분한다", "환각 유무로 구분한다", "불안 유무로 구분한다"], 0, "두 장애는 인지 저하로 일상 독립성이 손상되었는지 여부로 구분한다.", "상"],
      ["avq_ch14_007", "vis_ch14_01", "errorDetection", [], "신경발달장애에 속하지 않는 것은?", ["섬망", "자폐스펙트럼장애", "ADHD", "특정학습장애"], 0, "섬망은 신경인지장애에 속하며 신경발달장애가 아니다.", "상"],
      ["avq_ch14_008", "vis_ch14_02", "interpretation", [], "품행장애가 성인기에 이어질 수 있는 장애로 가장 적절한 것은?", ["반사회성 성격장애", "자폐스펙트럼장애", "조현병", "섬망"], 0, "아동기의 품행장애는 성인기의 반사회성 성격장애로 이어질 수 있다.", "상"]
    ],
    15: [
      ["avq_ch15_001", "vis_ch15_01", "label", ["hwabyeong"], "억울함과 분노를 억제하여 생기는 물음표 한국 문화특수적 증후군은?", ["화병", "신병", "한(恨)", "눈치"], 0, "화병은 억울함과 분노를 억제하여 생기는 한국의 문화특수적 증후군이다.", "중"],
      ["avq_ch15_002", "vis_ch15_01", "label", ["shinbyeong"], "무당이 되기 전에 겪는 물음표 한국 문화특수적 증후군은?", ["신병", "화병", "우울증", "공황장애"], 0, "신병은 무당이 되기 전에 겪는 한국의 문화특수적 증후군이다.", "중"],
      ["avq_ch15_003", "vis_ch15_02", "label", ["jeong"], "오랜 관계에서 형성되는 끈끈한 애착 정서인 물음표는?", ["정(情)", "한(恨)", "체면", "눈치"], 0, "정(情)은 오랜 관계에서 형성되는 한국인 특유의 끈끈한 애착 정서이다.", "중"],
      ["avq_ch15_004", "vis_ch15_02", "label", ["nunchi"], "상황과 타인의 마음을 살펴 행동을 조절하는 물음표 사회적 기술은?", ["눈치", "체면", "우리성", "정(情)"], 0, "눈치는 상황과 타인의 마음을 살펴 행동을 조절하는 사회적 기술이다.", "중"],
      ["avq_ch15_005", "vis_ch15_03", "label", ["eudaimonic"], "잠재력 실현과 의미에서 오는 물음표 행복은?", ["자기실현적 행복", "쾌락적 행복", "주관적 안녕", "화병"], 0, "자기실현적 행복(유다이모니아)은 잠재력 실현과 의미에서 온다.", "상"],
      ["avq_ch15_006", "vis_ch15_03", "relationship", [], "행복의 두 측면에 대한 설명으로 옳은 것은?", ["쾌락적 행복은 즐거움, 자기실현적 행복은 의미·잠재력 실현과 관련된다", "쾌락적 행복은 의미 추구이다", "자기실현적 행복은 고통 회피이다", "두 행복은 동일하다"], 0, "쾌락적 행복은 즐거움, 자기실현적 행복은 의미·잠재력 실현과 관련된다.", "중"],
      ["avq_ch15_007", "vis_ch15_01", "modelIdentification", [], "이상행동을 문화적 맥락 속에서 이해하려는 접근은?", ["문화심리학적 접근", "정신분석적 접근", "행동주의적 접근", "생물학적 접근"], 0, "문화심리학적 접근은 이상행동을 문화적 맥락 속에서 이해하려 한다.", "중"],
      ["avq_ch15_008", "vis_ch15_02", "interpretation", [], "한국인이 심리적 고통을 신체증상으로 표현하는 경향(신체화)과 관련된 문화적 특성으로 가장 적절한 것은?", ["감정 표현을 절제하고 체면을 중시하는 문화", "개인주의를 강조하는 문화", "고통을 과장해 표현하는 문화", "정서를 억제하지 않는 문화"], 0, "감정 표현을 절제하고 체면을 중시하는 문화가 신체화 경향과 관련된다.", "상"]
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
      .replace(/"/g, "&quot;");
  }

  function textLines(label, maxChars = 16) {
    const lines = [];
    const explicit = String(label).split("\n");
    explicit.forEach((part) => {
      if (part.length <= maxChars) {
        lines.push(part);
        return;
      }
      let current = "";
      part.split(/\s+/).forEach((word) => {
        if (!current) {
          current = word;
        } else if ((current + " " + word).length <= maxChars) {
          current += " " + word;
        } else {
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
    const lineHeight = fontSize + 4;
    const firstY = cy - ((lines.length - 1) * lineHeight) / 2;
    return `<text x="${cx}" y="${firstY}" text-anchor="middle" dominant-baseline="middle" font-family="Pretendard, Apple SD Gothic Neo, Malgun Gothic, sans-serif" font-size="${fontSize}" font-weight="${weight}" fill="#172033">${lines.map((line, i) => `<tspan x="${cx}" dy="${i === 0 ? 0 : lineHeight}">${escapeXml(line)}</tspan>`).join("")}</text>`;
  }

  function anchorPoints(from, to) {
    const fx = from.x + from.w / 2;
    const fy = from.y + from.h / 2;
    const tx = to.x + to.w / 2;
    const ty = to.y + to.h / 2;
    const dx = tx - fx;
    const dy = ty - fy;
    const clamp = (cx, cy, hw, hh) => {
      const scaleX = dx === 0 ? Infinity : hw / Math.abs(dx);
      const scaleY = dy === 0 ? Infinity : hh / Math.abs(dy);
      const scale = Math.min(scaleX, scaleY);
      return [cx + dx * scale, cy + dy * scale];
    };
    const [x1, y1] = clamp(fx, fy, from.w / 2, from.h / 2);
    const [x2, y2] = clamp(tx, ty, to.w / 2, to.h / 2);
    return { x1, y1, x2, y2 };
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
    const idPrefix = `abv-${visual.id}-${renderSequence}`;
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
    if (!conceptDB) throw new Error("abnormalConceptDB 모듈을 전달해야 합니다.");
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
      throw new Error("abnormalConceptDB 모듈을 첫 번째 인수로 전달해야 합니다.");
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
    const visualAmount = Math.min(availableVisuals.length, Math.round(amount * ratio));
    const conceptAmount = Math.max(0, amount - visualAmount);
    const conceptQuestions = conceptDB.createQuizSet({
      chapter,
      count: conceptAmount,
      direction,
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
