# 남은 작업 메모 (Claude가 직접 진행 — 2026-12-08)

원장 지시: 만드는 작업은 Claude가 한다. GPT는 GitHub Pages 열기와 사이트 등록만 한다(`HANDOVER-GPT.md`). 아래 4절(사이트 등록) 중 GPT 몫은 그쪽으로 옮겼다.


## 0. 두 저장소 구조

| 저장소 | 역할 | 브랜치 |
|---|---|---|
| `docssam1/geometry-plus` | 화면: 첫 화면·과정표·학습지·교과 연결 | `main`에 직접 커밋·푸시 |
| `docssam1/lete-on` | 영상·판서 엔진, 문제은행, 독쌤 음성 | 작업은 `claude/geometry-plus-179667193724288` 또는 새 브랜치, **배포하려면 `main`에도 올린다**(배포 주소가 main이다) |

- 판서(논증) 파일: lete-on `fields-classic/question-bank/course2-proofs/gp.js` (책 열쇠 `gp`).
- 영상 화면: `…/concept-film/proof-film.html?book=gp&id=<판서 id>`.
- 새 저장소 과정표 `course.js`가 영상을 절대 주소(`https://lete-on.gfieldacademy.net/…`)로 부른다. 영상을 새로 만들면 `course.js`의 항목을 `N(...)` → `F("제목", "gp/<id>", "중1")`로 바꾼다.
- 어떤 저장소든 **라이선스 교재 원문·정답을 git에 넣지 않는다**. 문제는 문제은행 생성기가 새로 만든다. 정답 값은 커밋 메시지·공개 파일에 쓰지 않는다.
- 새 html을 만들면 `<head>`에 `guard.js` 줄을 넣는다.
- 커밋 메시지·PR 본문에 모델 이름을 쓰지 않는다. PR은 원장이 시킬 때만 만든다.

## 1. 지금 상태 (2026-12-09)

- **보이는 범위(원장 2026-12-09 「너무 대상을 넓게 할 필요 없다」)**: 탈레스(점·선·면과 선의 종류 1편 + 사고력 세기 8편) · 유클리드(STEP 2 작도와 합동 20편) · 오일러(STEP 5 삼각형의 오심 6편). 나머지 단계(BASIC 2, STEP 1·3·4·6)는 `course.js`의 `HIDDEN`으로 화면에서만 뺐다 — 자료는 그대로, 이름을 빼면 다시 나온다.
- **한 편의 흐름(`learn.html`)**: 3D 보기 → 판서(레테온 `proof.html&embed=1`) → 필기(작도 교재 쪽) 또는 개념 노트(작도가 없는 편) → 학습지. 영상이 끝나면 저절로 판서로 넘어간다. 단계 화면의 「▶ 시작하기」가 이 흐름으로 들어간다. 영상이 여럿인 편은 `films: [...]`(3D·판서를 영상마다 차례로).
- **학습지**: 탈레스는 없다(`none: true`). 작도 편은 「작도 순서」 학습지(`gp-order-*`, 그림에는 주어진 것만 — 완성선·길이 숫자 없음). 「작도란」 「작도할 수 없는 각」은 학습지 없음. 난이도(더 쉽게·보통·더 어렵게)와 「새 문제로 더 풀기」.
- **교재 쪽(`textbook.html?k=`)**: 작도 편 = 4쪽(표지·개념 정리·따라 그리기·비교해 보기, 데이터 `notes/s2-N.js`), 개념 노트 = 3쪽(표지·개념 정리·써 보기, `conceptOnly`, `notes/basic1-1.js`·`notes/count-N.js`). PDF는 `pdf/<키>.pdf` — 데이터를 고치면 다시 만든다.
- **디자인**: 흰 종이 + 푸른 결 + 여러 색(교재 쪽·학습지 같은 결). 따라 그리기 칸은 흐린 모눈 + 흐린 점선 길잡이(완성 도형은 진하게 찍지 않는다), 「혼자 해 봐요」는 다른 모양(돌리거나 뒤집기).
- **메인**: 맨 위 장면 = 작도(수직이등분선) → 도형의 개수(삼각형 13개) · 아래 네 칸 = 3D 보기·판서 강의·필기·학습지 움직이는 장면(만드는 스크립트는 세션 산출물 — 다시 만들면 `index.html` 안 SVG를 바꾼다).
- **로그인**: 나중에(원장 2026-12-09 「지금은 풀어」). `login.html`·`auth.js`·`gate.js`는 남겨 두었다 — 다시 켜려면 learn·sheet·textbook html 머리에 `gate.js` 줄을 넣는다. 카카오톡 상담문의 단추는 켜져 있다.
- **말 고르기(원장)**: 「격자」 대신 「칸으로 나눈 삼각형·직사각형」, 삼각형 크기는 「1개짜리·4개짜리·9개짜리」, 「같은 크기의 각 만들기」, 화면 글은 「이유」(음성은 「까닭」으로 읽음), 안내성 문구·광고 문구를 지어 넣지 않는다.
- **번호와 안내(2026-12-23)**: 교재 동그라미 번호 = 편 번호(`textbook.js stepNo`, 학습지·과정표와 같음), 표지 오른쪽은 「필기 교재」/「개념 노트」. 레벨 번호는 보이는 레벨 차례대로 계산(`course.js LEVELS` — 숨긴 레벨 때문에 건너뛰지 않음). 「먼저 알아야 할 것」(`need`)에는 단계 번호를 쓰지 않고 배운 내용 이름으로.
- **STEP 번호(원장 2026-12-23 「STEP 번호 다시 매겨」)**: 화면·교재의 STEP 번호는 보이는 단계 차례대로 `course.js`의 `label`이 매긴다 — 지금 STEP 1 = 작도와 합동(id `s2`), STEP 2 = 삼각형의 오심(`s5`), STEP 3 = 원(`s6`). 안쪽 id·주소·파일 이름(`s2-1.pdf`)과 이 문서·`HANDOVER-STEP5.md`의 옛 STEP 번호는 id 번호로 읽는다. 화면 글에 STEP 번호를 손으로 쓰지 않는다. 단계를 새로 보이게 하면 번호가 바뀌므로 `pdf/`를 다시 만든다. 영상 머리(lete-on `gp*.js` unit)에는 번호 없이 단원 이름만.
- **휴대폰(2026-12-23)**: 공부 화면 머리줄 두 줄(폭 820px 이하), 교재 쪽은 폭 800px 이하 화면에서만 한 줄로 다시 흐름(`textbook.css` 맨 끝, 인쇄·PDF에는 안 걸림), 학습지 단추 한 줄.
- 검사: `node check.mjs` (lete-on이 옆 폴더 `../lete-on`). 독쌤 음성(`fcf-gp-`) 빠진 줄 0.

## 2. 해야 할 일

### A. 영상(판서) 11편 — 먼저 목록을 원장에게 확인받는다
남은 편(course.js에서 `N(...)`로 남은 것):
- STEP 3: 넓이가 같은 삼각형으로 바꾸기 / 길이 √2·√3·√5인 선분 그리기
- STEP 4: 선분을 셋·다섯으로 똑같이 나누기 / 2배로 닮은 도형 그리기
- STEP 5: 외심 / 내심 / 수심 / 방심과 오일러 직선
- STEP 6: 원의 중심 찾기 / 원 밖의 점에서 접선 긋기 / 정육각형·정사각형을 원에 그리기

만드는 법(반드시 따른다):
1. lete-on `.claude/skills/geometry-construction-proof/SKILL.md`를 먼저 읽는다. 컴퍼스가 막대에서 길이를 재어 옮기고 필요한 호만 긋는다. 점은 모두 원과 원의 교점(`circInt`)으로 계산하고, `mustC`로 말한 관계(같은 길이·같은 각)가 그림과 어긋나면 오류가 나게 한다.
2. 본보기: `gp.js`의 STEP 2 작도 8편(`CONSTRUCT` 배열: copy-segment, copy-angle, triangle-sas, triangle-asa, perpendicular-on-line, perpendicular-from-point, parallel-line, special-angles).
3. 편마다 `morph: true`(「다른 모양으로」가 과정이 보이게 변함), 장면마다 주장(line) + 이유(why). 기호는 `[[seg:ㄱㄴ]]` `[[ray:ㄱㄴ]]` `[[line:ㄱㄴ]]` 토큰. 직선 이름은 필기체 `ℓ`. 점 이름은 ㄱㄴㄷ…(ㅁ이 12처럼 보이지 않게 `plainNames`가 반듯한 글꼴로 바꿔 준다).
4. 말투: 아이에게 「~해요」체, 용어는 처음 한 번 뜻을 한 문장으로, 「이유」(화면) — 독쌤이 읽는 말은 `sayOld`가 「까닭」으로 바꾸므로 대사에서 신경 쓰지 않는다. 빗금 분수(3/4) 금지. AI 말투 걷어내기는 `.claude/skills/korean-humanizer/SKILL.md`.
5. 정해진 순서와 이름을 바꾸지 않는다. 시계각·움직임과 대칭 단계는 넣지 않는다.
6. 확인: 장면마다·「다른 모양으로」 여러 번 화면을 찍어 본다(Playwright 가능). 점 이름이 선·호에 겹치면 고친다(`skills/gfield-geometry-layout-validator`).
7. 캐시 꼬리표: `proof.js` BOOKS의 `gp.v`, `course2-deck.js`·`concept-film/proof-film-script.js`의 PROOF_TAGS `gp`, 바뀐 모듈의 `?v=`를 모두 같은 새 값으로 올린다. 꼬리표를 올리는 스크립트가 상관없는 파일까지 바꾸면 되돌리고 필요한 파일만 올린다.

### B. 학습지 — 연결 없는 25편
- `problems.js`에서 `types`가 빈 편에 문제은행 유형을 이어 준다. 유형 이름은 문제은행 그대로(원장: 「정확하게 유형명 표시」). 문제은행에 맞는 유형이 없으면 `gp-generators.js`에 전용 생성기를 만들고 답을 독립적으로 다시 계산하는 검사를 붙인다.
- 그림은 검사기를 거친다: `node skills/gfield-geometry-layout-validator/scripts/audit-svg-layout.js …` 충돌 0.
- 학습지 본문은 흑백, 문제 글 명조, 정답은 「정답 보기」에서만(`gfield-textbook-design` 스킬).

### C. 「필기하며 정리」 화면 (아직 없음)
각 편의 두 번째 걸음. 원장 지시: 「이제 필기하며 정리해 볼까요?」 — 종이 질감 + 연필 스케치(줄 공책 바탕, 흑연 선 두 번 겹쳐 긋기와 손 떨림, 손글씨 Gaegu, 색 칠·형광 없이 연필 하나). 아이가 직접 그리고, 작도하고, 이유를 쓴다. 먼저 STEP 2 한 편(예: 선분의 수직이등분선)으로 시안을 만들어 원장에게 보인 뒤 넓힌다.

### D. 대표 문제 풀이
학습지 뒤에 대표 문제 한 문제를 손으로 풀게 하고, 틀리면 같은 유형 유사문제를 푼다. 정답은 서버 비공개 규칙을 따른다(공개 파일 금지).

### E. 이미 만든 영상 47편 손보기
앞에서 만든 47편 중 morph 없는 것, 기호 표기(선분·반직선·직선)가 옛 방식인 것을 같은 기준으로 고친다. 고치면 대사가 바뀌므로 음성을 다시 녹음한다(아래 3절).

## 3. 독쌤 음성 녹음 (판서를 만들거나 고칠 때마다)
1. `node fields-classic/question-bank/tools/concept-film/export-voice.mjs` — 대사 목록 갱신(`data/voice/concept-film.voice.json`).
2. 러너: `gh api -X POST repos/docssam1/lete-on/actions/workflows/omnivoice-docssam-deck.yml/dispatches -f ref=main -f 'inputs[prefix]=fcf-gp-'` (CPU, 편 8개에 약 1시간 반). 끝나면 결과는 브랜치 `docssam-voice-candidate`의 `candidate/docssam/*.mp3`.
3. 새 mp3 중 `science-lab/audio/docssam/`에 없는 것만 복사 → `python3 scripts/omnivoice-docssam.py --manifest-only` → `python3 scripts/check-docssam-voice.py` 에서 `fcf-gp-` 빠진 줄 0 확인 → 커밋·푸시. 받아쓰기 검사를 통과한 파일만 쓴다.
4. 규칙: 독쌤 말 읽기는 `geo-notation.js`의 `sayOld`(이유 → 까닭)·`concept-film/proof-film-script.js toSpoken`(ℓ → 엘). 지오메트리 Plus(`gp`)는 새로 녹음한 「이유」를 그대로 읽는다(`toSpoken(text, book === "gp")`). 글이 바뀌면 파일 이름의 해시가 바뀌어 다시 녹음해야 한다.

## 4. 사이트 등록 (원장이 해야 하는 것 + GPT가 할 것)

### 원장이 직접 (GPT·Claude는 설정 화면에 접근할 수 없다)
1. GitHub `docssam1/geometry-plus` → Settings → Pages → Source: `Deploy from a branch`, Branch: `main` / `/ (root)` → Save. 주소는 `https://docssam1.github.io/geometry-plus/`.
2. (선택) 전용 주소: Pages의 Custom domain에 원하는 주소를 넣고 DNS CNAME을 `docssam1.github.io`로. 정해지면 알려 달라.
3. lete-on 쪽 CORS: 새 사이트가 lete-on 배포 주소의 영상·모듈을 절대 주소로 불러온다. GitHub Pages는 기본으로 `Access-Control-Allow-Origin: *`를 주므로 따로 설정할 것은 없다. 열었을 때 영상이 안 불러지면 알려 달라.

### GPT가 할 것 (Pages가 켜진 뒤)
1. 배포 주소에서 열어 확인: 첫 화면 → 레벨 → 단계 → 영상 재생 → 학습지(`sheet.html?k=s1:1`) → 정답 보기 → 인쇄. 콘솔 에러 0.
2. 첫 화면 `<head>`에 `<meta name="description">`, Open Graph(`og:title`·`og:description`·`og:image` = 지필드 로고 또는 대표 이미지), `canonical`을 넣는다. 제목은 「Geometry Plus · 지필드 기하 학습」 그대로.
3. 입구 연결: lete-on 대문(`fields-classic/question-bank/home.html`) 등 학생·학부모가 들어오는 곳에 「지오메트리 Plus」 링크를 넣을지는 원장에게 묻고, 넣으라 하면 `home.js`에 새 카드(주소는 위 Pages 주소)를 더한다. 대문 카드 수·순서는 원장이 정한다 — 마음대로 넣지 않는다.
4. 오래된 `lete-on/geometry-plus/` 폴더(옛 사본)는 **원장이 지우라고 할 때만** 지운다. 그전에는 건드리지 않는다(영상 링크 `course.js`는 이미 새 저장소가 원본).
5. 로그인·승인번호 잠금 여부는 원장이 정한다. 지금은 잠금 없음(누구나 열림).

## 5. 했던 실수 (되풀이하지 말 것)
- 목록을 확인받기 전에 만들었다가 지적받았다 → **목록 먼저, 승인 뒤 제작**.
- 진행값 k를 도형에 직접 곱해 정수가 아닌 값이 나옴(평행사변형 「7 × 3 = 22」) → `morph: true`는 정수 끝값을 반올림하는 `mixParams`를 쓴다.
- ㅁ이 손글씨에서 숫자 12처럼 보임 → 점 이름은 반듯한 글꼴(`plainNames`).
- 새 변수·이름에 ′(프라임)를 쓰면 손글씨로 그려짐 → 다른 자음을 쓴다(ㅇ′ 대신 ㅈ).
- 카메라를 움직이거나 3D 종이 SVG로 되돌리지 않는다. 영상은 평평한 판.
- 캐시 꼬리표를 안 올려 옛 파일이 보임 → 3절 7번.
- 커밋 전에 `node check.mjs` 와 영상 화면 확인을 한다. 한 번에 한 가지씩 커밋한다.

## 결정 기록
- 2026-12-08 원장: 작도를 직접 그려 보는 것은 「필기하며 정리」 화면에서 따라 그린다. 학습지의 작도 편은 컴퍼스로 그리게 하지 않고, 작도한 결과에서 값을 구하거나 작도 순서를 고르는 문제로 낸다.
- 2026-12-08 원장: 사회공헌용 무료 방학 기하 프로그램. 아이들은 태블릿이 아니라 **교재(PDF)를 내려받아 인쇄한 종이에 필기하고 문제를 푼다.** 화면에서 연필로 그리는 방식(`note.html`)이 아니라 「필기 영상(종이 질감 연필 판서, 컴퍼스 바늘 자리 표시) + 인쇄 교재·학습지」가 목표. `note.html`은 시안으로만 두고 방향이 정해지면 정리한다.
- 2026-12-08 원장: 영상·음성 호스팅(GitHub Pages 월 100GB·사이트 1GB 권장 한도)은 **나중에** Cloudflare R2로 옮긴다. 지금은 그대로. 참가자가 천 명을 넘길 것 같으면 시작 전에 옮긴다.
