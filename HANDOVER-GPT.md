# GPT 지시서 — GitHub Pages 열기와 사이트 등록 (2026-12-08, 원장 지시)

**만드는 작업(영상·학습지·화면·음성)은 GPT가 하지 않는다. Claude가 한다.** GPT는 아래 두 가지만 한다. 코드·콘텐츠 파일을 고치지 않는다(아래 3절의 meta 태그만 예외).

저장소: `docssam1/geometry-plus` (공개, 브랜치 `main`, 루트에 `index.html`). 영상·판서·문제은행은 `docssam1/lete-on`의 배포 주소(`https://lete-on.gfieldacademy.net/…`)에서 절대 주소로 불러온다 — lete-on은 건드리지 않는다.

## 1. GitHub Pages 열기
1. 저장소 Settings → Pages → Build and deployment → Source: **Deploy from a branch**.
2. Branch: **main**, 폴더 **/ (root)** → Save.
3. 1~2분 뒤 주소 확인: `https://docssam1.github.io/geometry-plus/`. 「Your site is live」가 뜨고 Actions의 `pages build and deployment`가 초록이면 끝.
4. 주소가 열리지 않으면: 저장소가 공개(Public)인지, Pages가 같은 계정·조직 정책에서 막혀 있지 않은지 본다. 막혀 있으면 원장에게 알린다(정책을 임의로 바꾸지 않는다).

## 2. 열린 사이트 확인 (읽기만, 고치지 않는다)
배포 주소에서 차례로 눌러 본다. 안 되는 것은 **고치지 말고** 화면·콘솔 에러·주소를 적어 원장에게 보낸다.
- 첫 화면: 인트로(로고 반짝 → Geometry Plus 글자가 통통) 뒤 레벨 4개가 나온다. (다시 보려면 주소 끝에 `?splash=1`)
- 레벨 → 단계 → 편의 영상 버튼: lete-on 영상 화면이 열려 재생·자막·독쌤 음성이 나온다(영상 71편 연결됨).
- 학습지: `…/sheet.html?k=s1:1` 이 열리고 「새 문제」「정답 보기」「인쇄」가 동작한다.
- 브라우저 콘솔에 CORS·404 에러가 없어야 한다(있으면 어느 주소인지 적는다).

## 3. 사이트 등록
1. **meta 태그(이 부분만 직접 고쳐도 된다)**: `index.html`의 `<head>`에 아래를 넣고 `main`에 커밋·푸시.
   ```html
   <meta name="description" content="지필드 기하 학습 — 3D 영상으로 확인하고, 필기하며 정리하고, 학습지로 풀어 보는 점·선·면부터 원까지 82편.">
   <link rel="canonical" href="https://docssam1.github.io/geometry-plus/">
   <meta property="og:type" content="website">
   <meta property="og:title" content="Geometry Plus · 지필드 기하 학습">
   <meta property="og:description" content="점·선·면부터 작도, 넓이, 닮음, 원까지. 3D 영상 + 필기 + 학습지.">
   <meta property="og:url" content="https://docssam1.github.io/geometry-plus/">
   <meta property="og:image" content="https://docssam1.github.io/geometry-plus/gfield-logo.png">
   ```
   `<title>`은 그대로 둔다.
2. **검색 등록(원장 계정이 필요한 것은 원장에게 안내만)**: Google Search Console에서 URL 접두어 `https://docssam1.github.io/geometry-plus/` 등록 → 소유권 확인 후 `sitemap.xml`을 만들어(홈·`sheet.html` 한 줄씩) 루트에 올리고 제출. 소유권 확인에 파일 올리기가 필요하면 그 파일만 루트에 올린다.
3. **전용 주소**: 원장이 원하는 주소를 알려 주면 Pages의 Custom domain에 넣고 DNS CNAME을 `docssam1.github.io`로 안내한다. 주소가 바뀌면 위 canonical·og:url을 같이 바꾼다.
4. **지필드 사이트 입구**에 링크를 다는 일(lete-on 대문 카드)은 원장이 정한 뒤 Claude가 한다. GPT는 건드리지 않는다.

## 4. 지킬 것
- 저장소에 비밀값·교재 원문·정답을 넣지 않는다.
- 커밋은 `main`에 직접, 한 가지씩. PR은 만들지 않는다.
- 끝나면 원장에게 「Pages 주소 / 확인한 것 / 안 되는 것」 세 줄로 알린다.
