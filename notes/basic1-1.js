// basic1:1 점·선·면과 선의 종류 — 개념 노트(작도가 없는 편이라 표지·개념 정리·써 보기 세 쪽, 원장 2026-12-09 「점선면, 선의 종류를 합쳐서 영상과 개념 노트」)
// 정의 문장은 course.js TERMS(원장 확인한 것)를 따른다. 그림은 이 파일에서 새로 그린 것.
const INK = "#1b1815", BLUE = "#2a5ab0", ORANGE = "#f08a24", TEAL = "#14a08c", VIOLET = "#7b52c9";
const t = (x, y, s, c = INK, size = 15, w = 600) => `<text x="${x}" y="${y}" fill="${c}" font-size="${size}" font-weight="${w}" text-anchor="middle" font-family="GP Sans, Pretendard, sans-serif">${s}</text>`;
const dot = (x, y, c = INK, r = 4) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${c}"/>`;
const arrowHead = (x, y, dir, c) => `<path d="M${x - dir * 10} ${y - 6}L${x} ${y}L${x - dir * 10} ${y + 6}" fill="none" stroke="${c}" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>`;

// 표지 그림: 점 → 선 → 면 → 입체
const hero = `<svg viewBox="0 0 420 300" role="img" aria-label="점이 움직이면 선, 선이 움직이면 면, 면이 움직이면 입체">
  ${dot(50, 150, BLUE, 6)}${t(50, 185, "점", BLUE, 15)}
  <path d="M75 150h22" stroke="#9aa3b2" stroke-width="2"/>${arrowHead(97, 150, 1, "#9aa3b2")}
  <line x1="115" y1="150" x2="175" y2="150" stroke="${ORANGE}" stroke-width="4" stroke-linecap="round"/>${dot(115, 150, ORANGE)}${dot(175, 150, ORANGE)}${t(145, 185, "선", ORANGE, 15)}
  <path d="M190 150h22" stroke="#9aa3b2" stroke-width="2"/>${arrowHead(212, 150, 1, "#9aa3b2")}
  <rect x="228" y="120" width="60" height="60" fill="${TEAL}" fill-opacity=".25" stroke="${TEAL}" stroke-width="2.5"/>${t(258, 205, "면", TEAL, 15)}
  <path d="M302 150h22" stroke="#9aa3b2" stroke-width="2"/>${arrowHead(324, 150, 1, "#9aa3b2")}
  <path d="M338 128h44v44h-44z" fill="${VIOLET}" fill-opacity=".18" stroke="${VIOLET}" stroke-width="2.2"/><path d="M338 128l16-14h44l-16 14M382 128l16-14v44l-16 14" fill="${VIOLET}" fill-opacity=".1" stroke="${VIOLET}" stroke-width="2.2" stroke-linejoin="round"/>${t(366, 205, "입체", VIOLET, 15)}
</svg>`;

// 개념 정리 그림: 선분·반직선·직선
const chart = `<svg viewBox="0 0 240 210" role="img" aria-label="선분, 반직선, 직선">
  <line x1="40" y1="40" x2="170" y2="40" stroke="${INK}" stroke-width="2.4"/>${dot(40, 40)}${dot(170, 40)}${t(40, 62, "ㄱ", INK, 13)}${t(170, 62, "ㄴ", INK, 13)}${t(210, 45, "선분", BLUE, 13, 700)}
  <line x1="40" y1="105" x2="195" y2="105" stroke="${INK}" stroke-width="2.4"/>${arrowHead(198, 105, 1, INK)}${dot(40, 105)}${dot(120, 105)}${t(40, 127, "ㄱ", INK, 13)}${t(120, 127, "ㄴ", INK, 13)}${t(222, 95, "반직선", ORANGE, 12, 700)}
  <line x1="15" y1="170" x2="200" y2="170" stroke="${INK}" stroke-width="2.4"/>${arrowHead(12, 170, -1, INK)}${arrowHead(203, 170, 1, INK)}${dot(70, 170)}${dot(150, 170)}${t(70, 192, "ㄱ", INK, 13)}${t(150, 192, "ㄴ", INK, 13)}${t(222, 160, "직선", TEAL, 13, 700)}
</svg>`;

export default {
  note: null,
  extra: {
    conceptOnly: true,
    title: "점·선·면과 선의 종류",
    goal: "점·선·면이 무엇인지 알고, 선분·반직선·직선을 이름과 기호로 구별해요.",
    cover: {
      figTitle: "점이 움직이면 선, 선이 움직이면 면",
      figSub: "점·선·면은 모든 도형의 기본이에요. 선은 끝점의 개수로 선분·반직선·직선으로 나눠요.",
      heroSvg: hero,
      drop: "점",
      lead: "은 크기가 없고 위치만 나타내요. 점이 움직인 자리는 선이 되고, 선이 움직인 자리는 면이 돼요.",
      body: "곧은 선은 끝점이 몇 개인지에 따라 이름이 달라요. 두 끝점이 있으면 선분, 한쪽으로 끝없이 늘이면 반직선, 양쪽으로 끝없이 늘이면 직선이에요. 오늘은 이 셋을 이름과 기호로 구별해 봐요.",
      pre: ["연필 끝으로 종이를 콕 찍고 그대로 쭉 움직이면 무엇이 생길까요?", "선분 ㄱㄴ과 선분 ㄴㄱ은 같은 선분일까요? 반직선 ㄱㄴ과 반직선 ㄴㄱ은요?"],
      chips: ["점", "선", "면", "교점", "선분", "반직선", "직선", "기호 쓰기"],
      noteQ: "곧은 선의 이름은 무엇으로 정할까요?",
      terms: [["교점", "선과 선이 만나서 생긴 점"], ["끝점", "선분이나 반직선이 끝나는 점"]]
    },
    concept: {
      sections: [
        { h: "A", t: "점·선·면", items: ["점은 크기가 없고 {a}만 나타내요.", "점이 움직인 자리는 {b}, 선이 움직인 자리는 {c}이 돼요.", "선과 선이 만나서 생긴 점을 {d}이라고 해요."] },
        { flow: [["점", "위치만", "크기 없음"], ["선", "점이 움직인 자리", "곧은 선·굽은 선"], ["면", "선이 움직인 자리", "평면·곡면"]] },
        { h: "B", t: "선분·반직선·직선", items: ["두 점을 곧게 이은 선은 {e}이에요. 끝점이 2개예요.", "한 점에서 시작하여 한쪽으로 끝없이 늘인 곧은 선은 {f}이에요.", "양쪽으로 끝없이 늘인 곧은 선은 {g}이에요. 끝점이 없어요."] },
        { h: "C", t: "같은 선일까요", items: ["[[seg:ㄱㄴ]]과 [[seg:ㄴㄱ]]은 같아요. [[line:ㄱㄴ]]과 [[line:ㄴㄱ]]도 같아요.", "[[ray:ㄱㄴ]]은 점 ㄱ에서 시작해 점 ㄴ 쪽으로 늘인 선이라 [[ray:ㄴㄱ]]과 {h}요. 시작점과 {i}이 같아야 같은 반직선이에요."] }
      ],
      ans: { a: "위치", b: "선", c: "면", d: "교점", e: "선분", f: "반직선", g: "직선", h: "달라", i: "방향" },
      chartTitle: "끝점의 개수로 정하는 곧은 선의 이름",
      chartSvg: chart,
      chartNotes: ["선분은 두 끝점이 있어 길이를 잴 수 있어요.", "반직선과 직선은 끝없이 늘어나서 길이를 잴 수 없어요.", "두 점을 지나는 직선은 하나뿐이에요."],
      table: { head: ["이름", "끝점", "기호"], rows: [["선분 ㄱㄴ", "2개", "선분 기호(위에 막대)"], ["반직선 ㄱㄴ", "1개 (시작점 ㄱ)", "한쪽 화살표"], ["직선 ㄱㄴ", "없음", "양쪽 화살표"]] },
      plusH: "더 알아보기 · 곧은 선과 굽은 선",
      plusT: "선에는 곧은 선과 굽은 선이 있어요. 선분·반직선·직선은 모두 곧은 선이에요. 원의 둘레처럼 휘어진 선은 굽은 선이고, 굽은 선으로 둘러싸인 면은 평면이 아니라 곡면일 수도 있어요.",
      sideNote: ["기호 읽기", "선분은 글자 위에 막대, 반직선은 시작점 쪽에서 화살표 하나, 직선은 양쪽 화살표예요."]
    },
    // 써 보기 쪽: 미리 찍힌 점에 이어서 그리고 이름·기호를 쓴다
    practice: [
      { ask: "점 ㄱ과 점 ㄴ을 이어 선분 ㄱㄴ을 그어요.", pts: [["ㄱ", 70, 90], ["ㄴ", 230, 60]] },
      { ask: "점 ㄷ에서 시작해 점 ㄹ을 지나는 반직선 ㄷㄹ을 그어요.", pts: [["ㄷ", 60, 120], ["ㄹ", 160, 70]] },
      { ask: "점 ㅁ과 점 ㅂ을 지나는 직선 ㅁㅂ을 그어요.", pts: [["ㅁ", 90, 60], ["ㅂ", 190, 120]] },
      { ask: "세 점 중 두 점을 지나는 직선을 모두 그어요. 몇 개인가요?", pts: [["ㅅ", 70, 120], ["ㅇ", 150, 40], ["ㅈ", 230, 120]] }
    ]
  }
};
