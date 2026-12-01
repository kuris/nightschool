# 에셋 출처 및 라이선스 기록 (ASSET LICENSES)

모든 에셋은 외부 무단 도용이나 실존 인물 사진 없이 창작·생성되었으며, 별도 유료 API 없이 정적 호스팅이 가능하도록 구성되었습니다.

## 1. AI 생성 이미지 에셋 (`assets/img/`)
2003년 한국 고등학교 야간 당직실 분위기에 맞추어 본 프로젝트 개발 중 직접 생성한 창작 이미지입니다.

| 파일 경로 | 용도 | 생성 방식 |
|---|---|---|
| `assets/img/backgrounds/title.jpg` | 메인 타이틀 당직실 배경 | AI 이미지 생성 (2003 한국 학교 당직실) |
| `assets/img/backgrounds/scene-bg.jpg` | 당직실 방문 창구 및 1층 복도 | AI 이미지 생성 |
| `assets/img/backgrounds/desk.jpg` | 당직실 철제 책상 상판 | AI 이미지 생성 |
| `assets/img/cctv/gate.jpg` | CAM 01 학교 정문 / CAM 12 후문 | AI 이미지 생성 (2003 흑백·녹색 CRT 감성) |
| `assets/img/cctv/corridor.jpg` | CAM 02~05 학교 복도 | AI 이미지 생성 |
| `assets/img/cctv/music.jpg` | CAM 06 음악실 | AI 이미지 생성 |
| `assets/img/cctv/stairs.jpg` | CAM 10 중앙 계단 | AI 이미지 생성 |
| `assets/img/cctv/science.jpg` | CAM 07 과학실 | AI 이미지 생성 |
| `assets/img/cctv/gym.jpg` | CAM 08 체육관 | AI 이미지 생성 |
| `assets/img/portraits/student_m.jpg` | 남학생 기본 초상/학생증 사진 | AI 이미지 생성 (가상 인물) |
| `assets/img/portraits/student_f.jpg` | 여학생 기본 초상/학생증 사진 | AI 이미지 생성 (가상 인물) |
| `assets/img/portraits/teacher_m.jpg` | 남성 교사/교장/직원 기본 초상 | AI 이미지 생성 (가상 인물) |
| `assets/img/portraits/nurse_f.jpg` | 여성 보건교사/학부모 기본 초상 | AI 이미지 생성 (가상 인물) |

> 참고: 추가 이미지 생성 할당량 제한(HTTP 429)으로 인해 운동장·지하창고 CCTV 및 개별 인물 변형은 `js/cctv.js`의 절차적 SVG 뷰어와 `js/portraits.js`의 2003 한국 교복·교직원 SVG 폴백 렌더러 및 CSS 필터(`morph-wonhon`, `morph-ghost`, `morph-anomaly`)로 보완되었습니다.

## 2. 절차적 그래픽 및 오디오
- `js/portraits.js`: 자체 제작 SVG 벡터 초상화 렌더러 (MIT/자체 창작)
- `js/audio.js`: 외부 음원 파일 없이 Web Audio API로 실시간 합성하는 절차적 사운드 엔진 (자체 창작)

## 3. 웹 폰트
- Google Fonts (`Noto Sans KR`, `Noto Serif KR`, `Gowun Batang`, `IBM Plex Mono`) — SIL Open Font License (OFL)
