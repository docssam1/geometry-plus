// 지필드 지오메트리 Plus 과정표(원장 2026-12-07~08 설계). 단계 → 편.
// film: 지금 있는 영상(레테온 그림 논증·3D 작도)의 「권/논증 id」. 없으면 새로 만들 편(준비 중).
// level: 그 내용의 교과 위치(나이가 아니라 내용 기준으로만 표시한다).
const F = (title, film, level, extra = {}) => ({ title, film, level, ...extra });
const N = (title, level, extra = {}) => ({ title, film: null, level, ...extra });

export const TERMS = [
  ["점", "점은 크기가 없고 위치만 나타낸다.", true],
  ["선", "점이 움직인 자리를 선이라고 한다.", true],
  ["면", "선이 움직인 자리를 면이라고 한다.", true],
  ["교점", "선과 선이 만나서 생긴 점을 교점이라고 한다.", true],
  ["선분", "두 점을 곧게 이은 선을 선분이라고 한다.", false],
  ["직선", "양쪽으로 끝없이 늘인 곧은 선을 직선이라고 한다.", false],
  ["반직선", "한 점에서 시작하여 한쪽으로 끝없이 늘인 곧은 선을 반직선이라고 한다.", false],
  ["각", "한 점에서 그은 두 반직선으로 이루어진 도형을 각이라고 한다.", false],
  ["예각", "직각보다 작은 각을 예각이라고 한다.", false],
  ["영역", "선으로 나누어진 한 칸 한 칸을 영역이라고 한다.", false]
];   // [용어, 정의 문장, 원장 확인 여부] — false는 초안

// need(먼저 알아야 할 것)에는 단계 번호를 쓰지 않는다 — 숨긴 단계를 가리키게 된다. 배운 내용의 이름으로 쓴다(2026-12-23).
const ALL_STAGES = [
  { id: "basic1", mark: "BASIC 1", title: "점, 선, 면", lead: "", need: "처음 시작하는 단계", items: [
    // 점·선·면과 선의 종류를 한 편으로(원장 2026-12-09) — 영상·판서는 두 개가 차례로, 그다음 개념 노트
    F("점·선·면과 선의 종류 — 점이 움직이면 선, 끝점으로 정하는 선의 이름", "gp/point-line-plane", "초등", { films: ["gp/point-line-plane", "gp/line-kinds"] })
  ] },
  { id: "count", mark: "COUNT", title: "도형의 개수 세기", lead: "하나씩 늘려 보며 1 + 2 + 3 + …을 찾고, □ × (□ − 1) ÷ 2로 묶는다", need: "점, 선, 면", items: [
    F("교점의 개수 — 선이 늘 때마다 1, 2, 3 …개씩", "gp/intersections", "사고력", { ask: "선 10개가 만나는 교점의 최대 개수" }),
    F("나눈 면(영역)의 개수 — 피자를 자르면", "gp/regions", "사고력", { ask: "피자를 10번 잘랐을 때 조각의 최소·최대" }),
    F("원 위의 점에 그은 선의 개수 — 점을 둘씩 이으면", "c4g/pair-count", "사고력", { ask: "점 100개를 둘씩 이은 선분 · 직선의 최소와 최대" }),
    F("각의 개수 — 반직선이 늘 때마다", "gp/angle-count", "사고력", { ask: "각이 45개면 선은 몇 개 · 크고 작은 예각" }),
    F("삼각형의 개수 ① — 밑변의 선분 하나가 삼각형 하나", "gp/triangles-fan", "사고력"),
    F("삼각형의 개수 ② — 칸으로 나눈 삼각형에서 △와 ▽", "gp/triangles-grid", "사고력"),
    F("사각형의 개수 — 가로 선분 × 세로 선분", "gp/rectangles", "사고력", { ask: "대각선이 있을 때" }),
    F("특정 칸이 들어간 도형의 개수 — 왼쪽·오른쪽·위·아래로 넓히는 가짓수의 곱", "gp/star-cell", "사고력", { ask: "별이 들어간 사각형 3 × 2 × 2 × 2" })
  ] },
  { id: "basic2", mark: "BASIC 2", title: "위치와 도형", lead: "거리와 중점, 위치 관계, 정다각형, 정다면체", need: "점, 선, 면 · 도형의 개수 세기", items: [
    F("두 점 사이의 거리와 중점", "gp/distance-midpoint", "초등"),
    F("두 직선의 위치 관계 — 만나거나, 만나지 않는다", "gp/two-lines-position", "중1"),
    F("점과 직선 사이의 거리 — 수직으로 이은 선분", "gp/point-line-distance", "중1"),
    F("공간에서의 위치 관계 — 꼬인 위치", "gp/skew-lines", "중1"),
    F("정다각형의 한 내각은 어떻게 구할까", "g1/regular-interior", "중1"),
    F("정다각형의 대각선은 몇 개일까", "gp/polygon-diagonals", "중1"),
    F("정다면체는 왜 다섯 가지뿐일까", "gp/platonic-five", "중1"),
    F("정다면체의 면·모서리·꼭짓점", "gp/platonic-counts", "중1")
  ] },
  { id: "s1", mark: "1", title: "각과 평행", lead: "삼각형의 세 각, 외각, 평행선과 각, 다각형과 별 모양의 각", need: "위치와 도형", items: [
    F("삼각형의 세 각을 모으면 왜 180°일까", "g1/triangle-sum", "초4"),
    F("평행선과 만나는 각은 왜 같을까", "g3/parallel-angles", "중1"),
    F("평행선으로 따지면 삼각형의 세 각은 왜 180°일까", "g4/parallel-triangle-sum", "중1"),
    F("평행선 사이에서 꺾인 각은 왜 두 각의 합일까", "g4/zigzag-angle", "중1"),
    F("삼각형의 외각은 왜 두 내각의 합일까", "g3/triangle-exterior", "중1"),
    F("종이 테이프를 접으면 왜 이등변삼각형이 생길까", "g4/tape-fold", "중1"),
    F("다각형의 외각을 모두 더하면 왜 360°일까", "g1/exterior-sum", "중1"),
    F("별 모양의 다섯 꼭지각을 모으면 왜 180°일까", "g2/star-butterfly", "중1"),
    F("정다각별의 꼭지각을 모두 더하면 몇 도일까", "g5/star-tips", "중1"),
    F("나비 모양의 위 두 각과 아래 두 각은 왜 합이 같을까", "g5/butterfly", "중1"),
    F("정사각형 색종이를 접으면 왜 60°·30°·75°·15°가 생길까", "g4/square-equilateral", "중1")
  ] },
  { id: "s2", mark: "2", title: "작도와 합동", lead: "컴퍼스와 자로 그리고, 왜 그렇게 그리면 되는지 합동으로 증명한다", need: "각의 크기 재기 · 삼각형의 세 각의 합 · 평행선", items: [
    F("작도란 — 눈금 없는 자와 컴퍼스로 그리기", "gp/construct-intro", "중1", { build: true }),
    F("같은 길이의 선분 옮기기", "gp/copy-segment", "중1", { build: true }),
    F("같은 크기의 각 만들기", "gp/copy-angle", "중1", { build: true }),
    F("세 변의 길이로 삼각형 작도하기", "g4/construct-sss", "중1", { build: true }),
    F("두 변과 끼인각으로 삼각형 그리기", "gp/triangle-sas", "중1", { build: true }),
    F("한 변과 양 끝 각으로 삼각형 그리기", "gp/triangle-asa", "중1", { build: true }),
    F("삼각형이 하나로 정해지는 조건 — SSS·SAS·ASA", "gp/determine-triangle", "중1", { build: true }),
    F("세 막대로 삼각형을 만들 수 있는 때는 언제일까", "g2/triangle-sticks", "중1"),
    F("선분의 수직이등분선 작도하기", "g4/construct-perpendicular-bisector", "중1", { build: true }),
    F("각의 이등분선 작도하기", "g4/construct-angle-bisector", "중1", { build: true }),
    F("직선 위의 점에서 수선 긋기", "gp/perpendicular-on-line", "중1", { build: true }),
    F("직선 밖의 점에서 수선 내리기", "gp/perpendicular-from-point", "중1", { build: true }),
    F("직선 밖의 점을 지나는 평행선 긋기", "gp/parallel-line", "중1", { build: true }),
    F("60°·30°·90°·45° 각 만들기", "gp/special-angles", "중1", { build: true }),
    F("작도할 수 없는 각 — 20°는 왜 안 될까", "gp/impossible-angles", "중1", { build: true }),
    F("삼각형의 합동 조건과 대응 순서", "gp/congruence-conditions", "중1"),
    F("이등변삼각형의 두 밑각은 왜 같을까", "g1/isosceles-base", "중2"),
    F("두 원으로 만든 삼각형은 왜 정삼각형일까", "g1/two-circles-triangle", "중1", { build: true }),
    F("가운데 점을 이은 도형의 한 변은 왜 반지름과 같을까", "g1/circle-midpoints", "중1"),
    F("한 점에서 원에 그은 두 접선의 길이는 왜 같을까", "c4g/tangent-lengths", "중3")
  ] },
  { id: "s3", mark: "3", title: "넓이와 등적, 피타고라스", lead: "등적변형을 먼저 배우고, 넓이로 피타고라스를 증명해 바로 길이 계산에 쓴다", need: "각과 평행", items: [
    F("평행사변형의 넓이는 왜 밑변 × 높이일까", "g3/parallelogram-area", "초5"),
    F("삼각형의 넓이는 왜 밑변 × 높이 ÷ 2일까", "g4/triangle-area", "초5"),
    F("사다리꼴의 넓이는 왜 (윗변 + 아랫변) × 높이 ÷ 2일까", "g4/trapezoid-area", "초5"),
    F("마름모의 넓이는 왜 두 대각선의 곱 ÷ 2일까", "g4/rhombus-area", "초5"),
    F("대각선이 수직인 사각형의 넓이는 왜 두 대각선의 곱 ÷ 2일까", "g3/perpendicular-diagonals", "초5"),
    F("꼭짓점을 평행선 따라 옮기면 왜 넓이가 그대로일까", "g5/equal-area", "중2"),
    F("넓이가 같은 삼각형으로 바꾸기", "gp/equal-area-triangle", "중2", { build: true }),
    F("사다리꼴의 대각선이 만드는 양옆 두 삼각형은 왜 넓이가 같을까", "c3/trapezoid-diagonals", "중2"),
    F("대각선 위의 점으로 나눈 두 직사각형은 왜 넓이가 같을까", "g4/diagonal-rectangles", "중2"),
    F("계단 모양으로 자르면 왜 정사각형이 될까", "g2/stair-square", "사고력"),
    F("안쪽 정사각형은 왜 전체를 5로 나눈 하나일까", "g2/square-fifth", "사고력"),
    F("점판 위 기울어진 사각형은 왜 정사각형일까", "g1/tilted-square", "중2"),
    F("피타고라스의 정리는 왜 맞을까", "c3/pythagoras-rearrange", "중2"),
    F("30°, 60°, 90° 삼각형의 세 변은 왜 1 : √3 : 2일까", "c4g/special-triangle", "중3"),
    F("삼각자의 짧은 변은 왜 빗변의 반일까", "g4/set-square-half", "중3"),
    F("길이 √2, √3, √5인 선분 그리기", "gp/sqrt-segments", "중3", { build: true })
  ] },
  { id: "s4", mark: "4", title: "닮음과 비", lead: "닮음을 먼저 세우고, 넓이 비·길이 비·무게중심·사영정리를 닮음 하나로 푼다", need: "넓이와 등적, 피타고라스", items: [
    F("닮음비가 2배면 넓이는 왜 4배일까", "g5/similar-area", "중2"),
    F("변의 비로 넓이를 어떻게 구할까", "g5/ratio-twice", "중2"),
    F("밑변이 길면 높이는 왜 그만큼 짧을까", "g5/base-height-inverse", "중2"),
    F("평행선 하나는 왜 길이의 비를 정할까", "g5/pyramid-hourglass", "중2"),
    F("선분을 셋·다섯으로 똑같이 나누기", "gp/divide-segment", "중2", { build: true }),
    F("2배로 닮은 도형 그리기", "gp/double-similar", "중2", { build: true }),
    F("작은 직사각형의 가로와 세로의 비는 어떻게 알까", "g2/ratio-rects", "중2"),
    F("직각삼각형의 사영정리는 왜 성립할까", "c4g/projection-theorem", "중3")
  ] },
  { id: "s5", mark: "5", title: "삼각형의 오심", lead: "작도로 다섯 점을 찾고, 왜 한 점에서 만나는지 증명한다", need: "작도와 합동 · 닮은 도형의 길이의 비", items: [
    F("외심 — 세 변의 수직이등분선과 외접원", "gp/circumcenter", "중2", { build: true }),
    F("내심 — 세 각의 이등분선과 내접원", "gp/incenter", "중2", { build: true }),
    F("내심에서 본 각은 왜 90° + (꼭지각의 반)일까", "c4g/incenter-angle", "중2"),
    F("무게중심은 왜 중선을 2 : 1로 나눌까", "c4g/centroid-ratio", "중2", { build: true }),
    F("수심 — 세 높이는 왜 한 점에서 만날까", "gp/orthocenter", "고등", { build: true }),
    F("방심과 오일러 직선 — 이런 것도 있다", "gp/excenter-euler", "소개")
  ] },
  { id: "s6", mark: "6", title: "원", lead: "원주각을 먼저 배우고, 내접사각형·접선·방멱을 원주각과 닮음으로 푼다", need: "작도와 합동 · 닮은 도형의 길이의 비", items: [
    F("원주각은 왜 중심각의 반일까", "g5/inscribed-angle", "중3"),
    F("지름을 바라보는 원주각은 왜 90°일까", "c3/thales-semicircle", "중3"),
    F("원에 내접하는 사각형의 마주 보는 두 각은 왜 합이 180°일까", "c3/cyclic-quadrilateral", "중3"),
    F("원 안에서 만나는 두 현의 곱은 왜 같을까", "c4g/chord-power", "중3"),
    F("원의 중심 찾기", "gp/circle-center", "중3", { build: true }),
    F("원 밖의 점에서 접선 긋기", "gp/tangent-from-point", "중3", { build: true }),
    F("정육각형·정사각형을 원에 그리기", "gp/inscribed-hexagon-square", "중1", { build: true })
  ] }
];
// 오일러의 심화 원 단원(s6)은 노출하고, BASIC 2·1·3·4단계는 화면에서만 숨긴다.
const HIDDEN = new Set(["basic2", "s1", "s3", "s4"]);
export { ALL_STAGES };
// label: 화면·교재에 쓰는 단계 이름. STEP 번호는 보이는 단계 차례대로 매긴다(원장 2026-12-23 「STEP 번호 다시 매겨」 — 숨긴 단계 때문에 건너뛰지 않게).
// 안쪽 id(s2·s5·s6)와 주소·파일 이름은 그대로다: s2 = STEP 1, s5 = STEP 2, s6 = STEP 3.
const FIXED_LABEL = { basic1: "BASIC 1", count: "COUNT", basic2: "BASIC 2" };
let stepSeq = 0;
export const STAGES = ALL_STAGES.filter((s) => !HIDDEN.has(s.id)).map((s) => ({ ...s, label: FIXED_LABEL[s.id] || `STEP ${++stepSeq}` }));

// 지금은 레테온의 영상을 빌려 연다 — 사이트를 떼어 낼 때 이 주소만 바꾼다
const CUSTOM = { "g4/construct-sss": "sss", "g4/construct-perpendicular-bisector": "pb", "g4/construct-angle-bisector": "ab" };
export const FILM_BASE = "https://lete-on.gfieldacademy.net/fields-classic/question-bank/concept-film/";
export const filmHref = (film) => (CUSTOM[film] ? `${FILM_BASE}${CUSTOM[film]}.html` : `${FILM_BASE}proof-film.html?book=${film.split("/")[0]}&id=${film.split("/")[1]}`);

// 레벨(원장 2026-12-08 「레벨을 구분해 · 베이직이 있으니 단계 만들어 봐」 → 「레벨 이름 멋나게 다시」): 단계 아홉을 네 레벨로 묶고, 이름은 그 레벨 내용을 연 수학자 — 탈레스(처음 따진 도형) · 유클리드(자와 컴퍼스, 평행) · 피타고라스(넓이와 길이) · 오일러(오심을 잇는 오일러 직선). 첫 화면은 레벨 → 단계 → 편.
// 권장 대상은 선행 학습 기준의 어림(원장이 다른 기준을 주면 고친다).
const ALL_LEVELS = [
  { id: "L1", name: "THALES", ko: "탈레스", tag: "도형의 기초와 세기", desc: "점·선·면과 선의 종류, 교점·영역·선·각·삼각형·사각형의 개수 세기", who: "7살 · 초1~3", summary: "초1-3 수준 사고력 과정", stages: ["basic1", "count"], color: "c-orange" },
  { id: "L2", name: "EUCLID", ko: "유클리드", tag: "자와 컴퍼스로 쌓아 올린 기하", desc: "작도와 합동", who: "초4 · 중1 선행", stages: ["s1", "s2"], color: "c-blue" },
  { id: "L3", name: "PYTHAGORAS", ko: "피타고라스", tag: "넓이로 길이를 찾는 법", desc: "넓이와 등적·피타고라스, 닮음과 비", who: "초5~6 · 중2 선행", stages: ["s3", "s4"], color: "c-violet" },
  { id: "L4", name: "EULER", ko: "오일러", tag: "삼각형의 중심과 원을 꿰뚫는 눈", desc: "삼각형의 오심·오일러 직선, 원주각·내접사각형·접선·방멱", who: "중2~3 선행", stages: ["s5", "s6"], color: "c-slate" }
];
export const LEVELS = ALL_LEVELS.map((l) => ({ ...l, stages: l.stages.filter((id) => !HIDDEN.has(id)) })).filter((l) => l.stages.length)
  .map((l, i) => ({ ...l, no: `LEVEL ${String(i + 1).padStart(2, "0")}` }));   // 번호는 보이는 레벨 차례대로(숨긴 레벨 때문에 02 다음이 04가 되지 않게)
export const levelOf = (stageId) => LEVELS.find((l) => l.stages.includes(stageId));
