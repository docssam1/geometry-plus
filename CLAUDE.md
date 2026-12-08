# 지오메트리 Plus (Geometry Plus) — 프로젝트 메모

지필드 기하 학습 사이트. 레테온(lete-on)과 따로 쓰는 사이트다(원장 2026-12-07 「사이트는 레테온이 아니라 따로 분리」).

## 무엇이 어디에 있나

- **이 저장소**: 화면만 — 첫 화면(`index.html` · `home.js` · `gp.css` · `splash.js`), 과정표 데이터(`course.js` 레벨·단계·편, `problems.js` 편마다 문제은행 유형, `curriculum.js` 교과 연결), 학습지(`sheet.html` · `sheet.js`, 전용 생성기 `gp-generators.js`), 글꼴·로고.
- **lete-on 저장소**(`docssam1/lete-on`): 영상·판서 엔진과 문제은행. 지오메트리 Plus 판서(논증) 파일은 `fields-classic/question-bank/course2-proofs/gp.js`(책 열쇠 `gp`), 영상 화면은 `concept-film/proof-film.html?book=gp&id=…`, 문제 생성기·그림은 `generators.js`·`source-data.js`·`bookNN-renderers.js`, 기호는 `geo-notation.js`, 독쌤 음성은 `science-lab/audio/docssam/`.
- 이 사이트는 lete-on 배포 주소(`https://lete-on.gfieldacademy.net/…`)에서 위 파일을 절대 주소로 불러온다. 영상을 고치거나 새로 만들 때는 lete-on을 고치고, 그 캐시 꼬리표(`gp` 꼬리표: lete-on `proof.js` BOOKS · `course2-deck.js` · `concept-film/proof-film-script.js` PROOF_TAGS)를 올린다.

## 지킬 것

- 설계·목록·표기·레벨은 `LIST.md`, 대상·용어·과정은 `DESIGN.md`부터 읽는다.
- 화면 글: 아이에게 「~해요」, 용어는 처음 한 번 뜻을 한 문장으로, 「까닭」 대신 「이유」, 빗금 분수 금지, 선분·반직선·직선은 이름과 기호를 함께.
- 「필기하며 정리」는 종이 결 + 연필 스케치. 영상은 평평한 판(카메라를 크게 움직이지 않는다). 「다른 모양으로」는 과정이 보이게(`morph: true`).
- 새 html에는 `guard.js` 줄을 넣는다.
- 확인: `node check.mjs` (lete-on이 옆 폴더 `../lete-on`에 있어야 한다. 다른 곳이면 `LETEON_DIR=…`).
