# 테스트 및 검증 보고서 (TEST REPORT)

## 1. JavaScript 구문 및 시나리오 무결성 검증
- **실행 명령:**
  ```bash
  for f in js/*.js; do node --check "$f" || exit 1; done && node tests/validate_scenarios.js
  ```
- **결과:** `PASS`
  - 모든 JS 파일(`audio.js`, `cctv.js`, `game.js`, `phone.js`, `portraits.js`, `rules.js`, `scenarios.js`, `storage.js`) 구문 오류 없음
  - 7일간 스테이지(`DAY 1` ~ `DAY 7`) 검증 통과
  - 방문객 42명 데이터 및 `verdict` 유효성 검증 통과
  - 학교 괴담 도감 30종 및 모든 로어 참조 ID 무결성 통과
  - 멀티 엔딩 6종 검증 통과
  - `assets/img/` 내 모든 매니페스트 및 CCTV 이미지 파일 실존 확인

## 2. 로컬 정적 서버 및 PC/모바일 렌더링 검증
- **실행 명령:** `python3 -m http.server 8123` + Headless Google Chrome
- **검증 항목:**
  - `index.html`, `css/style.css`, `js/game.js`, `assets/img/backgrounds/title.jpg` HTTP 200 정상 응답 확인
  - PC 해상도(`1280x800`) 타이틀 화면 렌더링 확인 (`/tmp/ns_pc.png`)
  - 모바일 해상도(`390x844`) 타이틀 화면 레이아웃 확인 및 CSS 반응형 보정 완료 (`/tmp/ns_mobile.png`)
