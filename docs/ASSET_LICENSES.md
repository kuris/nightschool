# 에셋 출처 및 라이선스 기록 (ASSET LICENSES)

모든 에셋은 외부 무단 도용이나 실존 인물 사진 없이 창작·생성되었으며, 별도 유료 API 없이 정적 호스팅이 가능하도록 구성되었습니다.

## 1. AI 생성 이미지 에셋 (`assets/img/`)
2003년 한국 고등학교 야간 당직실 분위기에 맞추어 본 프로젝트 개발 중 직접 생성한 창작 이미지입니다.

| 파일 경로 | 용도 | 생성 방식 |
|---|---|---|
| `assets/img/backgrounds/title.jpg` | 메인 타이틀 당직실 배경 | AI 이미지 생성 (2003 한국 학교 당직실) |
| `assets/img/backgrounds/scene-bg.jpg` | 당직실 방문 창구 및 1층 복도 | AI 이미지 생성 |
| `assets/img/backgrounds/desk.jpg` | 당직실 철제 책상 상판 | AI 이미지 생성 |
| `assets/img/cctv/gate.jpg` | CAM 01 학교 정문 | AI 이미지 생성 (2003 흑백·녹색 CRT 감성) |
| `assets/img/cctv/backgate.jpg` | CAM 12 후문 | AI 이미지 생성 (2003 흑백·녹색 CRT 감성) |
| `assets/img/cctv/corridor.jpg` | CAM 02 1층 복도 | AI 이미지 생성 |
| `assets/img/cctv/corridor_2f.jpg` | CAM 03 2층 복도 | AI 이미지 생성 (Draw Things Z-Image Turbo) |
| `assets/img/cctv/corridor_3f.jpg` | CAM 04 3층 복도 | AI 이미지 생성 (Draw Things Z-Image Turbo) |
| `assets/img/cctv/corridor_4f.jpg` | CAM 05 4층 복도 | AI 이미지 생성 (Draw Things Z-Image Turbo) |
| `assets/img/cctv/music.jpg` | CAM 06 음악실 | AI 이미지 생성 |
| `assets/img/cctv/stairs.jpg` | CAM 10 중앙 계단 | AI 이미지 생성 |
| `assets/img/cctv/science.jpg` | CAM 07 과학실 | AI 이미지 생성 |
| `assets/img/cctv/gym.jpg` | CAM 08 체육관 | AI 이미지 생성 |
| `assets/img/cctv/playground.jpg` | CAM 09 운동장 | AI 이미지 생성 |
| `assets/img/cctv/basement.jpg` | CAM 11 지하 창고 | AI 이미지 생성 |
| `assets/img/portraits/student_m.jpg` | 남학생 기본 초상/학생증 사진 | AI 이미지 생성 (가상 인물) |
| `assets/img/portraits/student_f.jpg` | 여학생 기본 초상/학생증 사진 | AI 이미지 생성 (가상 인물) |
| `assets/img/portraits/teacher_m.jpg` | 남성 교사 기본 초상 | AI 이미지 생성 (가상 인물) |
| `assets/img/portraits/nurse_f.jpg` | 여성 보건교사 기본 초상 | AI 이미지 생성 (가상 인물) |
| `assets/img/portraits/janitor_m.jpg` | 시설관리인 박영수 초상 | AI 이미지 생성 (가상 인물) |
| `assets/img/portraits/parent_f.jpg` | 학부모 김영숙 초상 | AI 이미지 생성 (가상 인물) |
| `assets/img/portraits/principal_m.jpg` | 교장 한상훈 초상 | AI 이미지 생성 (가상 인물) |
| `assets/img/portraits/teacher_doyun.jpg` | 교사 김도윤 초상 | AI 이미지 생성 (가상 인물) |
| `assets/img/portraits/oh_sehun.jpg` | 전임 당직자 오세훈 초상 | AI 이미지 생성 (가상 인물) |
| `assets/img/portraits/guard_fake.jpg` | 낯익은 얼굴의 당직자? 초상 | AI 이미지 생성 (가상 인물) |
| `assets/img/portraits/eunbi_1993.jpg` | 1993년 조은비 초상 | AI 이미지 생성 (가상 인물) |
| `assets/img/portraits/chaewon_1993.jpg` | 1993년 임채원 초상 | AI 이미지 생성 (가상 인물) |
| `assets/img/portraits/jinwoo_1993.jpg` | 1993년 서진우 초상 | AI 이미지 생성 (가상 인물) |
| `assets/img/portraits/soyeon_1993.jpg` | 1993년 박소연 초상 | AI 이미지 생성 (가상 인물) |
| `assets/img/portraits/sohee_1993.jpg` | 1993년 백소희 초상 | AI 이미지 생성 (Draw Things Z-Image Turbo) |
| `assets/img/portraits/teacher_minsu.jpg` | 교사 최민수 초상 | AI 이미지 생성 (Draw Things Z-Image Turbo) |
| `assets/img/portraits/yujin_f.jpg` ~ `taeyang_m.jpg` (18종) | 2003년 재학생 18종 개별 초상 | AI 이미지 생성 (Draw Things Z-Image Turbo) |

> 참고: 모든 42명 방문객 및 12채널 CCTV가 전용 실사 이미지를 사용하며, `js/portraits.js`의 SVG 렌더러 및 `js/cctv.js`의 SVG 뷰어는 이미지 로드 실패 시 폴백으로 유지됩니다.

## 2. 절차적 그래픽 및 오디오 · AI 생성 BGM
- `assets/audio/bgm_title.mp3`, `bgm_night.mp3`, `bgm_ending.mp3`: YuE Studio (`YuE2-3B`)로 생성한 가야금·거문고 기반 전위 국악 공포 BGM 3종
- `assets/audio/voice/**/*.mp3` (22종): `mlx-community/Qwen3-TTS-12Hz-1.7B-VoiceDesign-4bit` (Apache 2.0, Voice Design 방식 — 실존 인물 음성 복제 없음)로 생성한 선택적 한국어 공포 음성 클립
- `js/portraits.js`: 자체 제작 SVG 벡터 초상화 렌더러 (MIT/자체 창작)
- `js/audio.js`: 외부 효과음 의존성 없이 Web Audio API로 실시간 합성하는 절차적 사운드 엔진 + BGM 크로스페이드 컨트롤러 (자체 창작)

## 3. 웹 폰트
- Google Fonts (`Noto Sans KR`, `Noto Serif KR`, `Gowun Batang`, `IBM Plex Mono`) — SIL Open Font License (OFL)
