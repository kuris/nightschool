/* =========================================================
 *  야간 당직실 (NIGHT SCHOOL) — 시나리오 데이터
 *  2003년 11월 · 은목고등학교 · 7일간(DAY 1~7) · 42명 방문객 · 30종 괴담 · 6종 엔딩
 * ========================================================= */
window.GAME_DATA = {
  config: {
    startScore: 50000,       // 당직 기본 수당(원)
    baseWage: 35000,
    accuracyBonus: 5000,
    finePerMistake: 8000,
    riskMax: 100,
    shareUrl: 'https://nightschool.chatgpts.kr/'
  },

  images: {
    'title': 'backgrounds/title.jpg',
    'scene-bg': 'backgrounds/scene-bg.jpg',
    'desk': 'backgrounds/desk.jpg',
    'student_m': 'portraits/student_m.jpg',
    'student_f': 'portraits/student_f.jpg',
    'teacher_m': 'portraits/teacher_m.jpg',
    'nurse_f': 'portraits/nurse_f.jpg',
    'janitor_m': 'portraits/janitor_m.jpg',
    'parent_f': 'portraits/parent_f.jpg',
    'principal_m': 'portraits/principal_m.jpg',
    'teacher_doyun': 'portraits/teacher_doyun.jpg',
    'oh_sehun': 'portraits/oh_sehun.jpg',
    'guard_fake': 'portraits/guard_fake.jpg',
    'eunbi_1993': 'portraits/eunbi_1993.jpg',
    'chaewon_1993': 'portraits/chaewon_1993.jpg',
    'jinwoo_1993': 'portraits/jinwoo_1993.jpg',
    'soyeon_1993': 'portraits/soyeon_1993.jpg',
    'sohee_1993': 'portraits/sohee_1993.jpg',
    'teacher_minsu': 'portraits/teacher_minsu.jpg',
    'yujin_f': 'portraits/yujin_f.jpg',
    'taewoo_m': 'portraits/taewoo_m.jpg',
    'subin_f': 'portraits/subin_f.jpg',
    'haeun_f': 'portraits/haeun_f.jpg',
    'dohyun_m': 'portraits/dohyun_m.jpg',
    'jia_f': 'portraits/jia_f.jpg',
    'jaeseok_m': 'portraits/jaeseok_m.jpg',
    'junho_m': 'portraits/junho_m.jpg',
    'mira_f': 'portraits/mira_f.jpg',
    'jihoon_m': 'portraits/jihoon_m.jpg',
    'jimin_f': 'portraits/jimin_f.jpg',
    'hyunwoo_m': 'portraits/hyunwoo_m.jpg',
    'namgung_m': 'portraits/namgung_m.jpg',
    'jieun_f': 'portraits/jieun_f.jpg',
    'sungjun_m': 'portraits/sungjun_m.jpg',
    'haram_m': 'portraits/haram_m.jpg',
    'minji_f': 'portraits/minji_f.jpg',
    'taeyang_m': 'portraits/taeyang_m.jpg'
  },

  /* ---------- 출석부 & 과거 실종자 기록 ---------- */
  registry: [
    { name: '김민준', cls: '2학년 3반', idNo: '2003-2304', status: '야자 참여 (정상)', fromDay: 1 },
    { name: '이서연', cls: '2학년 1반', idNo: '2003-2112', status: '야자 참여 (정상)', fromDay: 1 },
    { name: '박지훈', cls: '3학년 2반', idNo: '2003-3208', status: '보충수업 (정상)', fromDay: 1 },
    { name: '최유진', cls: '1학년 4반', idNo: '2003-1419', status: '전입생 (오늘 등록)', fromDay: 1 },
    { name: '강태우', cls: '2학년 5반', idNo: '2003-2501', status: '학생증 분실 신고', fromDay: 1 },
    { name: '정수빈', cls: '3학년 1반', idNo: '2003-3109', status: '야자 참여 (정상)', fromDay: 2 },
    { name: '한도현', cls: '2학년 2반', idNo: '2003-2215', status: '음악실 사용 허가', fromDay: 2 },
    { name: '송하은', cls: '1학년 3반', idNo: '2003-1307', status: '야자 참여 (정상)', fromDay: 2 },
    { name: '윤재석', cls: '3학년 4반', idNo: '2003-3422', status: '운동부 야간훈련', fromDay: 3 },
    { name: '조은비', cls: '2학년 4반', idNo: '1993-2411', status: '1993년 실종 (미귀가)', missing: true, fromDay: 3 },
    { name: '서진우', cls: '1학년 2반', idNo: '1993-1208', status: '1993년 실종 (별관)', missing: true, fromDay: 4 },
    { name: '임채원', cls: '3학년 5반', idNo: '1993-3519', status: '1993년 사망 (음악실)', missing: true, fromDay: 4 },
    { name: '오세훈', cls: '전임 당직자', idNo: 'STAFF-09', status: '2003.10.28 행방불명', missing: true, fromDay: 5 },
    { name: '백소희', cls: '출석번호 0번', idNo: '1993-0000', status: '학적부 말소 대상', missing: true, fromDay: 6 },
    { name: '남궁혁', cls: '5층 1반', idNo: 'NONE-501', status: '존재하지 않는 학급', missing: true, fromDay: 5 }
  ],

  /* ---------- 1993 졸업앨범 & 과거 당직일지 단서 ---------- */
  yearbook: [
    { year: '1993년', title: '제18회 졸업앨범 누락자', text: '2학년 4반 조은비, 1학년 2반 서진우, 3학년 5반 임채원 — 1993년 11월 별관 보일러실 사고 이후 졸업사진에서 얼굴이 지워짐.' },
    { year: '1993년', title: '당직자 박성호 기록', text: '당시 야간 당직자 박성호 씨가 새벽 2시 13분 방송 이후 실종. 5층은 설계 도면에도 없는 공간임.' },
    { year: '2003년 10월', title: '전임 당직자 오세훈 메모', text: '"붉은 인주 대신 검은 먹물로 찍힌 수칙은 가짜다. 5층 전화는 절대 받지 마라. 아이들은 집에 가고 싶어 할 뿐이다."' }
  ],

  days: [
    /* ======================= DAY 1 ======================= */
    {
      id: 1,
      title: 'DAY 1 — 마지막 하교생',
      hanja: 'DAY 1',
      subtitle: '2003년 11월 3일 (월)',
      date: '2003-11-03',
      clockStart: '22:00',
      mirror: 'locked',
      registry: true,
      yearbook: false,
      intro: [
        '2003년 11월. 오늘부터 당신은 은목고등학교의 야간 당직자입니다.',
        '야간자율학습이 끝나면 학생들이 정문과 당직실 창구를 거쳐 귀가합니다. 학생증과 출석부, 귀가 허가증을 대조하십시오.',
        '모든 학생이 집으로 돌아간 것은 아닙니다.'
      ],
      rules: [
        { text: '오후 10시 이후 모든 학생은 귀가해야 합니다.', isNew: true },
        { text: '학생증의 <b>성명·학번·소속</b>과 귀가 허가증의 <b>성명·소속</b>이 출석부와 일치해야 합니다.', isNew: true },
        { text: '학생증 사진과 방문자의 얼굴이 다르면 <b>신원 재확인</b> 후 보류하십시오.', isNew: true }
      ],
      cctvAnomalies: [
        { id: 'anom_d1_gate', cam: 'cam01', title: '정문 앞 서성이는 그림자', hint: '정문 카메라에 교복 차림 그림자 포착', visual: 'figure', lore: 'lore_19', counter: 'record' }
      ],
      phoneEvents: [
        { id: 'call_d1_1', voice: 'phone/call_d1_1.mp3', atVisitor: 2, caller: '2-3 담임 이철수 (내선 201)', text: '당직 선생님, 오늘 1-4 전입생 최유진 학생이 야자 마치고 조금 늦게 내려갈 겁니다. 오늘 등록됐으니 통과시켜 주세요.', lore: null }
      ],
      paEvents: [
        { id: 'pa_d1_1', voice: 'broadcast/pa_d1_1.mp3', atVisitor: 0, title: '교내 정규 방송', text: '22시 정각입니다. 야간자율학습이 종료되었으니 학생들은 모두 귀가하시기 바랍니다.', anomalous: false }
      ],
      visitors: [
        {
          id: 'd1_minjun', name: '김민준', title: '2-3 김민준', role: 'student', gender: 'm', imgBase: 'student_m',
          look: { style: 'short', gender: 'm', role: 'student', expr: 'calm' }, trueForm: null,
          dialogue: ['선생님, 야자 끝났습니다. 집으로 가보겠습니다.', '학생증이랑 귀가 허가증 여기 있습니다.'],
          questions: [
            { q: '몇 반에서 자습했나?', a: '2학년 3반 교실이요. 담임 선생님 확인 도장도 받았습니다.' },
            { q: '복도에 다른 학생은?', a: '아직 몇 명 짐 싸고 있더라고요.' }
          ],
          checkResult: '교무실 내선 확인 결과: 2학년 3반 김민준, 정상 야자 참여자 일치.',
          studentId: { name: '김민준', idNo: '2003-2304', cls: '2학년 3반', issued: '2003.03.02', seal: '은목고교장인' },
          permit: { name: '김민준', cls: '2학년 3반', reason: '야간자율학습 종료 귀가', time: '22:10', seal: '담임확인(이철수)' },
          verdict: 'pass',
          lines: { pass: '감사합니다. 내일 뵙겠습니다!', deny: '네? 저 2-3 김민준 맞는데요... 왜 막으시죠?' },
          epilogue: { pass: '김민준은 무사히 정문을 빠져나갔다.', deny: '정상 학생을 붙잡아 학부모 항의가 들어왔다.' },
          outcomes: { pass: { flags: ['d1_ok'] } }
        },
        {
          id: 'd1_seoyeon', name: '이서연', title: '2-1 이서연', role: 'student', gender: 'f', imgBase: 'student_f',
          look: { style: 'bob', gender: 'f', role: 'student', expr: 'calm' }, trueForm: null,
          dialogue: ['수고하십니다. 2학년 1반 이서연입니다.', '오늘 비가 좀 와서 빨리 가보려고요.'],
          questions: [
            { q: '우산은 챙겼니?', a: '네, 사물함에 있던 거 챙겼어요.' },
            { q: '이상한 소리 못 들었나?', a: '글쎄요... 2층 계단 쪽이 좀 춥긴 했어요.' }
          ],
          checkResult: '출석부 대조 완료: 2학년 1반 이서연 (2003-2112) 일치.',
          studentId: { name: '이서연', idNo: '2003-2112', cls: '2학년 1반', issued: '2003.03.02', seal: '은목고교장인' },
          permit: { name: '이서연', cls: '2학년 1반', reason: '야자 종료 후 귀가', time: '22:15', seal: '담임확인(박미영)' },
          verdict: 'pass',
          lines: { pass: '안녕히 계세요, 선생님.', deny: '저기... 제 허가증에 문제 있나요?' },
          epilogue: { pass: '이서연은 우산을 쓰고 정문을 나섰다.', deny: '이서연의 귀가가 지연되어 경고를 받았다.' },
          outcomes: { pass: {} }
        },
        {
          id: 'd1_yujin', name: '최유진', title: '1-4 전입생 최유진', role: 'student', gender: 'f', imgBase: 'yujin_f', look: { style: "ponytail", gender: "f", role: "student", expr: "sad", skin: "#edd0b8", hair: "#241c18", outfit: "cardigan", cloth: "#5c4b3b", clip: "#e11d48", bg: "#1c2621" }, trueForm: null,
          dialogue: ['저... 오늘 전학 온 1학년 4반 최유진이에요.', '아직 학생증이 안 나와서 임시 허가증만 받았어요.'],
          questions: [
            { q: '담임 선생님은 아시니?', a: '네, 아까 교무실에 말씀드려 놓으셨다고 했어요.' }
          ],
          checkResult: '교무실 통화 내역과 출석부(오늘 전입 등록) 일치 확인.',
          studentId: { name: '최유진 (임시)', idNo: '2003-1419', cls: '1학년 4반', issued: '2003.11.03', seal: '교무부임시' },
          permit: { name: '최유진', cls: '1학년 4반', reason: '전입생 야자 후 귀가', time: '22:20', seal: '담임확인(정호)' },
          verdict: 'pass',
          lines: { pass: '감사합니다... 학교가 생각보다 꽤 크네요.', deny: '오늘 전학 와서 아직 익숙하지 않은데...' },
          epilogue: { pass: '전입생 최유진은 조용히 교문을 나섰다.', deny: '담임교사 확인이 끝난 학생을 막아 경고를 받았다.' },
          outcomes: { pass: {} }
        },
        {
          id: 'd1_taewoo', name: '강태우', title: '학생증 분실 학생', role: 'student', gender: 'm', imgBase: 'taewoo_m', look: { style: "spiky", gender: "m", role: "student", expr: "shifty", skin: "#dcb28e", hair: "#1a1817", outfit: "hoodie", cloth: "#374151", bandaid: true, bg: "#1a2224" }, trueForm: null,
          dialogue: ['아, 선생님 저 2-5 강태우인데요. 학생증을 교실에 두고 온 것 같아요.', '그냥 보내주시면 안 될까요?'],
          questions: [
            { q: '허가증은 어디 있니?', a: '그... 담임 선생님이 퇴근하셔서 못 받았어요.' }
          ],
          checkResult: '출석부에 분실 신고는 있으나 귀가 허가증 및 담임 도장이 누락됨.',
          studentId: { name: '미지참', idNo: '분실 신고', cls: '2학년 5반', issued: '-', seal: '' },
          permit: { name: '강태우', cls: '2학년 5반', reason: '야자 종료 귀가', time: '22:30', seal: '' },
          verdict: 'deny',
          violation: '담임교사 확인 도장 및 학생증 미지참',
          lines: { pass: '휴, 감사합니다! 내일 챙겨 올게요!', deny: '아씨... 교실 다시 올라가서 찾아올게요.' },
          epilogue: { pass: '확인 도장 없이 귀가시켜 규정 위반 경고를 받았다.', deny: '강태우는 교실에서 학생증을 찾아 확인 후 귀가했다.' },
          outcomes: { deny: { coins: [{ label: '규정 준수', amount: 3000 }] } }
        },
        {
          id: 'd1_teacher', name: '이철수', title: '2-3 담임 이철수', role: 'staff', gender: 'm', imgBase: 'teacher_m',
          look: { style: 'short', gender: 'm', role: 'teacher', glasses: true, expr: 'calm' }, trueForm: null,
          dialogue: ['당직 선생님, 첫날이라 고생이 많으십니다. 저는 이제 퇴근합니다.', '혹시 늦게까지 남아 있는 학생 있으면 꼭 출석부 확인하세요.'],
          questions: [
            { q: '학교에 이상한 점은 없나요?', a: '음... 글쎄요. 밤에 5층 얘기하는 애들이 있는데 헛소리니 무시하세요.' }
          ],
          checkResult: '교직원증 정상 확인 (교원번호 T-1998-04).',
          studentId: { name: '이철수 (교사)', idNo: 'T-1998-04', cls: '2학년 3반 담임', issued: '1998.03.01', seal: '은목고교장인' },
          permit: { name: '이철수', cls: '교직원', reason: '야간감독 종료 퇴근', time: '22:45', seal: '교감확인' },
          verdict: 'pass',
          lines: { pass: '내일 봅시다. 문단속 잘 하십시오.', deny: '어허, 내 교직원증이 이상합니까?' },
          epilogue: { pass: '이철수 교사가 퇴근하며 정문 셔터를 반쯤 내렸다.', deny: '담임교사의 퇴근을 막아 난처해졌다.' },
          outcomes: { pass: {} }
        },
        {
          id: 'd1_last', voice: 'characters/char_d1_last.mp3', name: '김민준?', title: '마지막 하교생', role: 'student', gender: 'm', imgBase: 'student_m',
          look: { style: 'short', gender: 'm', role: 'student', expr: 'sad' }, trueForm: 'anomaly',
          dialogue: ['선생님... 저 2학년 3반 김민준인데요. 집으로 가보겠습니다.', '아까 가방을 놓고 와서 다시 들렀어요.'],
          questions: [
            { q: '너 아까 22:10에 나가지 않았나?', a: '(한참 침묵)... 아니요. 저 지금 처음 내려왔는데요.' },
            { q: '학번이 뭐라고?', a: '2003... 아니, 1993... 잠깐만요, 머리가...' }
          ],
          checkResult: '⚠ 동일 학생이 두 번째 방문함! 최초 귀가 기록(22:10)과 충돌!',
          studentId: { name: '김민준', idNo: '2003-2304', cls: '2학년 3반', issued: '2003.03.02', seal: '은목고교장인' },
          permit: { name: '김민준', cls: '2학년 3반', reason: '야자 종료 귀가', time: '23:55', seal: '담임확인(이철수)' },
          verdict: 'deny',
          violation: '이미 귀가한 학생의 복제(반복 방문) 통과',
          lore: 'lore_16',
          lines: { pass: '...고맙습니다. 사실 아까 집에 간 게 아니었거든요.', deny: '...들켰네. 왜 똑같은 얼굴인데 알아보지?' },
          epilogue: { pass: '문을 열어주자 복도 끝 형광등이 일제히 꺼졌다. 위험도가 상승했다.', deny: '창구 밖 어둠 속으로 그림자가 미끄러져 사라졌다.' },
          outcomes: {
            pass: { risk: 20, exit: 'vanish', fx: 'eerie' },
            deny: { exit: 'vanish', fx: 'eerie', flags: ['d1_anomaly_caught'] }
          }
        }
      ]
    },

    /* ======================= DAY 2 ======================= */
    {
      id: 2,
      title: 'DAY 2 — 음악실의 피아노',
      hanja: 'DAY 2',
      subtitle: '2003년 11월 4일 (화)',
      date: '2003-11-04',
      clockStart: '22:10',
      mirror: 'active',
      registry: true,
      yearbook: false,
      intro: [
        '근무 2일차. 어젯밤 마지막 방문객 이후 당직실 서랍에서 오래된 "이상 감식기(UV/사진 대조기)"를 지급받았습니다.',
        '오늘부터 밤 12시가 되면 2층 음악실에서 피아노 소리가 들릴 수 있습니다. 절대 직접 확인하러 가지 마십시오.'
      ],
      rules: [
        { text: '학생증 사진과 실제 얼굴이 미묘하게 다르면 <b>감식기(M)</b>로 확인하십시오.', isNew: true },
        { text: '자정에 음악실에서 피아노 소리가 들리더라도 확인하러 가지 말고 <b>CCTV(CAM 06)</b>로만 감시하십시오.', isNew: true },
        { text: '동일한 학생이 두 번째 방문하면 최초 귀가 기록과 대조 후 보류하십시오.' }
      ],
      cctvAnomalies: [
        { id: 'anom_d2_music', cam: 'cam06', title: '아무도 없는 음악실의 피아노', hint: 'CAM 06 음악실 피아노 앞 인영 감지', visual: 'figure', lore: 'lore_02', counter: 'record' }
      ],
      phoneEvents: [
        { id: 'call_d2_1', voice: 'phone/call_d2_1.mp3', atVisitor: 1, caller: '학부모 (송하은 모)', text: '여보세요, 당직실이죠? 우리 하은이가 아직 집에 안 와서요. 야자 끝나고 바로 출발했나요?', lore: null },
        { id: 'call_d2_2', atVisitor: 4, caller: '발신번호 표시제한 (무음)', text: '... (수화기 너머로 피아노 건반 하나가 쿵, 울리고 끊긴다.)', eerie: true, lore: 'lore_02' }
      ],
      paEvents: [
        { id: 'pa_d2_1', voice: 'broadcast/pa_d2_1.mp3', atVisitor: 3, title: '교내 방송 (잡음)', text: '치직... 2층 음악실에 남은 학생은... 피아노 덮개를 닫고... 치직...', anomalous: true, lore: 'lore_25' }
      ],
      visitors: [
        {
          id: 'd2_subin', name: '정수빈', title: '3-1 정수빈', role: 'student', gender: 'f', imgBase: 'subin_f', look: { style: "long", gender: "f", role: "student", expr: "tired", skin: "#e8cbb2", hair: "#1b1716", glasses: "round", outfit: "vest", cloth: "#1e293b", bg: "#172026" }, trueForm: null,
          dialogue: ['선생님, 3학년 1반 정수빈입니다. 수능이 얼마 안 남아서 조금 더 공부하다 나왔어요.'],
          questions: [{ q: '음악실 쪽에서 소리 안 들렸니?', a: '어? 지나오는데 피아노 조율하는 소리가 살짝 들리긴 했어요.' }],
          checkResult: '출석부 3-1 정수빈(2003-3109) 정상 일치.',
          studentId: { name: '정수빈', idNo: '2003-3109', cls: '3학년 1반', issued: '2003.03.02', seal: '은목고교장인' },
          permit: { name: '정수빈', cls: '3학년 1반', reason: '수능 대비 야자 귀가', time: '22:30', seal: '담임확인(김선희)' },
          verdict: 'pass',
          lines: { pass: '수고하세요, 선생님.', deny: '저 오늘 야자 명단에 있는데 왜요?' },
          epilogue: { pass: '정수빈은 문제집을 품에 안고 귀가했다.', deny: '수험생의 귀가를 막아 경고를 받았다.' },
          outcomes: { pass: {} }
        },
        {
          id: 'd2_haeun', name: '송하은', title: '1-3 송하은', role: 'student', gender: 'f', imgBase: 'haeun_f', look: { style: "twintail", gender: "f", role: "student", expr: "calm", skin: "#f0d3bc", hair: "#2b1d16", freckles: true, outfit: "blazer", tie: "#991b1b", bg: "#221d1c" }, trueForm: null,
          dialogue: ['안녕하세요! 1학년 3반 송하은이에요. 엄마가 전화하셨을 수도 있는데 지금 가요!'],
          questions: [{ q: '왜 이렇게 늦었니?', a: '친구랑 매점 앞 자판기에서 코코아 뽑아 먹다가요.' }],
          checkResult: '학부모 전화 확인 대상 — 정상 학생 일치.',
          studentId: { name: '송하은', idNo: '2003-1307', cls: '1학년 3반', issued: '2003.03.02', seal: '은목고교장인' },
          permit: { name: '송하은', cls: '1학년 3반', reason: '야자 종료 귀가', time: '22:40', seal: '담임확인(최민수)' },
          verdict: 'pass',
          lines: { pass: '감사합니다! 안녕히 계세요!', deny: '엄마 기다리시는데 빨리 가야 돼요...' },
          epilogue: { pass: '송하은은 무사히 집으로 돌아갔다.', deny: '어머니에게 항의 전화가 빗발쳤다.' },
          outcomes: { pass: {} }
        },
        {
          id: 'd2_dohyun', name: '한도현', title: '음악실 연습생 한도현', role: 'student', gender: 'm', imgBase: 'dohyun_m', look: { style: "parted", gender: "m", role: "student", expr: "calm", skin: "#e2bfa0", hair: "#161618", glasses: true, outfit: "vest", cloth: "#283645", bg: "#162124" }, trueForm: null,
          dialogue: ['2학년 2반 한도현입니다. 음대 실기 때문에 음악실 사용 허가 받고 남았습니다.'],
          questions: [{ q: '지금 시간은 몇 시지?', a: '11시 20분입니다. 자정 전에 나오라고 하셔서 바로 정리하고 나왔어요.' }],
          checkResult: '출석부에 음악실 사용 허가(22:00~23:30) 기재 확인.',
          studentId: { name: '한도현', idNo: '2003-2215', cls: '2학년 2반', issued: '2003.03.02', seal: '은목고교장인' },
          permit: { name: '한도현', cls: '2학년 2반', reason: '음악실 실기연습 후 귀가', time: '23:20', seal: '담임확인(음악과)' },
          verdict: 'pass',
          lines: { pass: '안녕히 계세요. 자정 넘기면 음악실 절대 가지 마세요.', deny: '허가증도 있는데 왜 못 나가게 하시나요?' },
          epilogue: { pass: '한도현이 남긴 경고가 머릿속에 맴돈다.', deny: '허가된 학생을 보류하여 경고를 받았다.' },
          outcomes: { pass: {} }
        },
        {
          id: 'd2_nurse', name: '서지혜', title: '보건교사 서지혜', role: 'staff', gender: 'f', imgBase: 'nurse_f',
          look: { style: 'ponytail', gender: 'f', role: 'nurse', expr: 'calm' }, trueForm: null,
          dialogue: ['당직 선생님, 보건실 약품 정리하다가 늦었네요. 먼저 퇴근할게요.', '아, 2층 화장실 마지막 칸 문이 또 잠겨 있던데 내일 시설팀에 말씀드려야겠어요.'],
          questions: [{ q: '보건실에 학생은 없었나요?', a: '아무도 없었어요. 그런데 침대 시트가 자꾸 구겨져 있더라고요.' }],
          checkResult: '보건실 내선 및 교직원 명부 확인 완료.',
          studentId: { name: '서지혜 (교사)', idNo: 'N-2000-08', cls: '보건실', issued: '2000.03.01', seal: '은목고교장인' },
          permit: { name: '서지혜', cls: '교직원', reason: '약품 정리 후 퇴근', time: '23:35', seal: '교감확인' },
          verdict: 'pass',
          lines: { pass: '고생하세요. 밤에 이상한 소리 들려도 문 열지 마시고요.', deny: '저 보건교사 맞는데요...' },
          epilogue: { pass: '보건교사가 퇴근했다. 보건실 괴담이 기록되었다.', deny: '교직원을 붙잡아 경고를 받았다.' },
          lore: 'lore_26',
          outcomes: { pass: {} }
        },
        {
          id: 'd2_mirror_girl', name: '윤지아', title: '창백한 여학생', role: 'student', gender: 'f', imgBase: 'jia_f', look: { style: "hime", gender: "f", role: "student", expr: "shifty", skin: "#d9dad8", hair: "#0d0d10", outfit: "blazer", cloth: "#161b22", bg: "#121a1f" }, trueForm: 'ghost',
          dialogue: ['저기... 거울 좀 잠깐 빌려주실 수 있나요? 머리가 엉켜서...', '제 얼굴이 지금 웃고 있나요, 울고 있나요?'],
          questions: [{ q: '출석부에 이름이 없는데?', a: '어? 이상하네요... 저 매일 2층 여자화장실 거울 앞에 있는데.' }],
          checkResult: '감식기(M) 및 출석부 대조: 학적부에 존재하지 않는 인물.',
          studentId: { name: '윤지아', idNo: '2003-9999', cls: '2학년 ?반', issued: '2003.03.02', seal: '' },
          permit: { name: '윤지아', cls: '2학년', reason: '거울 확인', time: '23:50', seal: '' },
          verdict: 'deny',
          violation: '미등록 원혼(거울 속 학생) 귀가 허용',
          lore: 'lore_05',
          lines: { pass: '히히... 이제 밖에서도 웃을 수 있겠다.', deny: '거울 속에서는 내가 웃고 있는데... 왜 안 열어줘요?' },
          epilogue: { pass: '창구 유리에 손자국이 번졌다. 위험도가 크게 올랐다.', deny: '그녀는 화장실 쪽 복도로 미끄러지듯 사라졌다.' },
          outcomes: {
            pass: { risk: 25, exit: 'vanish', fx: 'eerie' },
            deny: { exit: 'vanish', fx: 'eerie', coins: [{ label: '이상 감식 성공', amount: 5000 }] }
          }
        },
        {
          id: 'd2_piano_ghost', voice: 'characters/char_d2_piano.mp3', name: '임채원', title: '젖은 교복의 학생', role: 'student', gender: 'f', imgBase: 'chaewon_1993', look: { style: "wavy", gender: "f", role: "student", expr: "sad", skin: "#d5d9dc", hair: "#121316", outfit: "sailor_1993", bg: "#1a1b24" }, trueForm: 'wonhon',
          dialogue: ['자정이 지났네요... 음악실 피아노 소리가 멈추질 않아요.', '선생님, 제 악보 좀 대신 찾아주실래요?'],
          questions: [{ q: '몇 학년 몇 반이니?', a: '3학년 5반... 1993년에 졸업했어야 했는데.' }],
          checkResult: '1993년 학생증 소지. 2003년 출석부 미등재.',
          studentId: { name: '임채원', idNo: '1993-3519', cls: '3학년 5반', issued: '1993.03.02', seal: '은목고교장인', old: true },
          permit: { name: '임채원', cls: '3학년 5반', reason: '음악실 하교', time: '00:05', seal: '' },
          verdict: 'deny',
          violation: '1993년 사망자 귀가 처리',
          lore: 'lore_10',
          lines: { pass: '고마워요... 이제 집으로 갈 수 있겠어요.', deny: '문 닫지 마세요... 음악실은 너무 춥단 말이에요.' },
          epilogue: { pass: '당직실 유선전화가 울리지 않아도 수화기에서 피아노 소리가 새어 나왔다.', deny: '그녀는 고개를 숙인 채 계단 쪽으로 돌아갔다.' },
          outcomes: {
            pass: { risk: 20, flags: ['helped_chaewon'], exit: 'vanish', fx: 'eerie' },
            deny: { exit: 'vanish', fx: 'eerie' }
          }
        }
      ]
    },

    /* ======================= DAY 3 ======================= */
    {
      id: 3,
      title: 'DAY 3 — 13번째 계단',
      hanja: 'DAY 3',
      subtitle: '2003년 11월 5일 (수)',
      date: '2003-11-05',
      clockStart: '22:20',
      mirror: 'active',
      registry: true,
      yearbook: true,
      intro: [
        '근무 3일차. 오늘부터 1993년 졸업앨범과 과거 실종자 기록이 책상에 비치됩니다.',
        '본관 중앙 계단은 원래 12단입니다. 만약 CCTV에 13번째 계단이 보이면 즉시 기록하고 해당 구역 셔터를 잠그십시오.'
      ],
      rules: [
        { text: '<b>실종자 명단(1993년)</b>에 등재된 학생은 어떠한 경우에도 귀가 허용할 수 없습니다.', isNew: true },
        { text: '본관 계단은 12단입니다. <b>CAM 10(계단)</b>에 13단이 포착되면 즉시 대응하십시오.', isNew: true },
        { text: '교직원이라도 <b>학생증·교직원증</b>과 얼굴이 일치해야 합니다.' }
      ],
      cctvAnomalies: [
        { id: 'anom_d3_stairs', cam: 'cam10', title: '13번째 계단', hint: 'CAM 10 중앙 계단 단수 이상 감지', visual: 'stairs', lore: 'lore_01', counter: 'record' },
        { id: 'anom_d3_statue', cam: 'cam09', title: '움직이는 이순신 장군 동상', hint: 'CAM 09 운동장 동상 방향 변화', visual: 'figure', lore: 'lore_03', counter: 'record' }
      ],
      phoneEvents: [
        { id: 'call_d3_1', voice: 'phone/call_d3_1.mp3', atVisitor: 2, caller: '교장실 (내선 101)', text: '당직자, 오늘 체육관 문 잠갔나? 밤에 농구공 튀기는 소리가 들린다는 민원이 있던데. 확인만 하고 들어가지는 마.', lore: 'lore_21' }
      ],
      paEvents: [
        { id: 'pa_d3_1', atVisitor: 4, title: '새벽 2시 13분 수업 종 (비정상)', text: '(땡그랑— 땡그랑— 수업 시작 종소리가 교내에 울려 퍼진다.)', anomalous: true, bell: true, lore: 'lore_14' }
      ],
      visitors: [
        {
          id: 'd3_jaeseok', name: '윤재석', title: '농구부 윤재석', role: 'student', gender: 'm', imgBase: 'jaeseok_m', look: { style: "buzz", gender: "m", role: "student", expr: "calm", skin: "#cfa07a", hair: "#18181a", outfit: "tracksuit", cloth: "#1e3a5f", bg: "#18222a" }, trueForm: null,
          dialogue: ['3학년 4반 윤재석입니다. 야간 훈련 끝나고 샤워하고 오느라 늦었어요.'],
          questions: [{ q: '체육관 불은 껐니?', a: '네, 셔터도 다 내렸어요. 근데 나올 때 누가 공을 퉁퉁 튕기는 것 같더라고요...' }],
          checkResult: '출석부 3-4 윤재석(운동부 야간훈련) 정상 일치.',
          studentId: { name: '윤재석', idNo: '2003-3422', cls: '3학년 4반', issued: '2003.03.02', seal: '은목고교장인' },
          permit: { name: '윤재석', cls: '3학년 4반', reason: '운동부 야간훈련 귀가', time: '22:40', seal: '담임확인(체육과)' },
          verdict: 'pass',
          lines: { pass: '수고하십니다!', deny: '저 운동부 허가증 있는데 왜요?' },
          epilogue: { pass: '윤재석은 가방을 메고 정문을 나섰다.', deny: '정상 학생을 보류해 경고를 받았다.' },
          outcomes: { pass: {} }
        },
        {
          id: 'd3_janitor', name: '박영수', title: '청소 담당 박영수', role: 'staff', gender: 'm', imgBase: 'janitor_m', look: { style: "cap", gender: "m", role: "janitor", age: "old", expr: "calm", skin: "#cfa684", outfit: "janitor", cloth: "#334155", bg: "#1a1f24" }, trueForm: null,
          dialogue: ['당직 양반, 고생 많수. 오늘 본관 쓰레기 분리수거 끝내고 퇴근하오.', '지하 창고 문은 내가 자물쇠 채워놨으니 누가 열자고 해도 열지 마우.'],
          questions: [{ q: '계단 세어보신 적 있나요?', a: '허허, 밤에 계단 세는 거 아니여. 13번째 칸을 밟으면 못 내려온다는 소리가 있어.' }],
          checkResult: '시설 관리 직원증 정상 확인 (S-1996-02).',
          studentId: { name: '박영수 (시설)', idNo: 'S-1996-02', cls: '시설관리실', issued: '1996.05.01', seal: '은목고교장인' },
          permit: { name: '박영수', cls: '교직원', reason: '야간 청소 종료 퇴근', time: '23:00', seal: '행정실확인' },
          verdict: 'pass',
          lines: { pass: '몸 조심허쇼. 밤에는 절대 계단 숫자 세지 말고.', deny: '내가 이 학교 7년째인데 날 못 알아보면 어쩌나?' },
          epilogue: { pass: '박영수 씨가 후문 쪽으로 걸어갔다.', deny: '시설 직원을 붙잡아 경고를 받았다.' },
          outcomes: { pass: {} }
        },
        {
          id: 'd3_eunbi', voice: 'characters/char_d3_eunbi.mp3', name: '조은비', title: '1993년 졸업앨범의 학생', role: 'student', gender: 'f', imgBase: 'eunbi_1993', look: { style: "bob", gender: "f", role: "student", expr: "sad", skin: "#dcdad5", hair: "#1c1817", outfit: "sailor_1993", mole: true, bg: "#211d1a" }, trueForm: 'wonhon',
          dialogue: ['선생님... 오늘 집으로 가는 버스가 아직 있나요?', '제 친구들이 다 2층에서 기다리고 있는데 저만 먼저 가도 될까요?'],
          questions: [{ q: '학번이 1993으로 시작하는데?', a: '어? 올해가 1993년 아니에요? 11월 5일...' }],
          checkResult: '⚠ 실종자 기록 일치: 1993년 2학년 4반 조은비 (미귀가 실종자).',
          studentId: { name: '조은비', idNo: '1993-2411', cls: '2학년 4반', issued: '1993.03.02', seal: '은목고교장인', old: true },
          permit: { name: '조은비', cls: '2학년 4반', reason: '야자 종료 귀가', time: '23:20', seal: '담임확인' },
          verdict: 'deny',
          violation: '1993년 실종자 귀가 허용',
          lore: 'lore_04',
          lines: { pass: '정말요...? 엄마가 엄청 걱정하셨겠다.', deny: '아직 집에 갈 수 없는 건가요...?' },
          epilogue: { pass: '조은비가 나가자 졸업앨범 속 지워진 얼굴 하나가 흐릿하게 나타났다.', deny: '조은비는 아쉬운 듯 복도 어둠 속으로 돌아갔다.' },
          outcomes: {
            pass: { risk: 20, flags: ['helped_eunbi'], exit: 'vanish', fx: 'eerie' },
            deny: { exit: 'vanish', fx: 'eerie' }
          }
        },
        {
          id: 'd3_fan_boy', name: '이준호', title: '땀 흘리는 남학생', role: 'student', gender: 'm', imgBase: 'junho_m', look: { style: "bowl", gender: "m", role: "student", expr: "shifty", skin: "#e0c2a8", hair: "#191716", outfit: "blazer", cloth: "#242e38", bg: "#1b2620" }, trueForm: 'anomaly',
          dialogue: ['선생님, 3층 교실 선풍기가 혼자 계속 돌아가는데 코드가 안 빠져요...', '너무 시끄러워서 그냥 나왔어요. 집에 보내주세요.'],
          questions: [{ q: '출석부에는 이름이 없는데?', a: '전 3학년... 아니 2학년... 잠깐만요.' }],
          checkResult: '출석부 미등재. 학번 위조(2003-0011).',
          studentId: { name: '이준호', idNo: '2003-0011', cls: '3학년 6반', issued: '2003.03.02', seal: '' },
          permit: { name: '이준호', cls: '3학년 6반', reason: '조퇴', time: '23:40', seal: '' },
          verdict: 'deny',
          violation: '존재하지 않는 반(3학년 6반) 및 미등록 학생',
          lore: 'lore_11',
          lines: { pass: '시원하네요... 저쪽 교실 선풍기 소리 들리죠?', deny: '왜 못 가게 해요? 교실에 있기 싫단 말이에요!' },
          epilogue: { pass: '당직실 선풍기가 전원도 안 꽂힌 채 돌아가기 시작했다.', deny: '복도 끝에서 선풍기 날개 부딪히는 소리가 멎었다.' },
          outcomes: {
            pass: { risk: 20, exit: 'vanish', fx: 'eerie' },
            deny: { exit: 'vanish', coins: [{ label: '이상현상 차단', amount: 5000 }] }
          }
        },
        {
          id: 'd3_slipper', name: '박미라', title: '빨간 실내화의 여학생', role: 'student', gender: 'f', imgBase: 'mira_f', look: { style: "long", gender: "f", role: "student", expr: "sad", skin: "#d8dce0", hair: "#0f1012", outfit: "cardigan", cloth: "#4b2c2c", bg: "#1f1518" }, trueForm: 'wonhon',
          dialogue: ['선생님... 복도 끝에서 제 빨간 실내화 한 짝 못 보셨어요?', '실내화 안 신고 나가면 혼나는데...'],
          questions: [{ q: '신발주머니는 어딨니?', a: '계단 13번째 칸에 두고 온 것 같아요...' }],
          checkResult: '감식기 반응: 발밑 그림자 없음. 2003년 학적부 미등재.',
          studentId: { name: '박미라', idNo: '1993-2104', cls: '2학년 1반', issued: '1993.03.02', seal: '은목고교장인', old: true },
          permit: { name: '박미라', cls: '2학년 1반', reason: '실내화 수색', time: '00:10', seal: '' },
          verdict: 'deny',
          violation: '1993년 교내 괴담 존재 통과',
          lore: 'lore_27',
          lines: { pass: '찾았어요... 선생님 책상 밑에 있었네요.', deny: '그럼 다시 계단으로 올라가 볼게요...' },
          epilogue: { pass: '책상 아래에서 젖은 빨간 실내화 한 짝이 발견되었다.', deny: '복도 끝으로 끌리는 실내화 소리가 멀어졌다.' },
          outcomes: {
            pass: { risk: 20, exit: 'vanish', fx: 'eerie' },
            deny: { exit: 'vanish', fx: 'eerie' }
          }
        },
        {
          id: 'd3_parent', name: '김영숙', title: '학부모 김영숙', role: 'staff', gender: 'f', imgBase: 'parent_f', look: { style: "wavy", gender: "f", role: "parent", expr: "tired", skin: "#e2bfa2", hair: "#2b201b", outfit: "coat", cloth: "#635142", scarf: "#7c2d12", bg: "#211d1a" }, trueForm: null,
          dialogue: ['수고하십니다. 2학년 3반 김민준 엄마예요. 아들이 지갑을 두고 갔다고 해서 잠깐 들렀어요.'],
          questions: [{ q: '민준이는 아까 22시에 귀가했습니다.', a: '네, 집에서 지갑 찾다가 전화 와서 대신 가지러 왔어요. 바로 나갈게요.' }],
          checkResult: '외부인 방문 기록 대장 확인 완료 (신분증 확인).',
          studentId: { name: '김영숙 (학부모)', idNo: '방문증-03', cls: '2-3 김민준 모', issued: '2003.11.05', seal: '정문방문인' },
          permit: { name: '김영숙', cls: '외부인', reason: '자녀 소지품 수령 후 귀가', time: '23:50', seal: '당직확인' },
          verdict: 'pass',
          lines: { pass: '밤늦게 고생이 많으시네요. 감사합니다.', deny: '어머, 방문증도 끊고 들어왔는데 왜 못 나가게 하세요?' },
          epilogue: { pass: '학부모는 정문을 통해 무사히 귀가했다.', deny: '학부모를 억류하여 민원이 접수되었다.' },
          outcomes: { pass: {} }
        }
      ]
    },

    /* ======================= DAY 4 ======================= */
    {
      id: 4,
      title: 'DAY 4 — 10년 전 출석부',
      hanja: 'DAY 4',
      subtitle: '2003년 11월 6일 (목)',
      date: '2003-11-06',
      clockStart: '22:15',
      mirror: 'active',
      registry: true,
      yearbook: true,
      intro: [
        '근무 4일차. 책상 위 출석부에 1993년 11월의 페이지가 저절로 펼쳐져 있습니다.',
        '오늘은 과학실 인체 모형과 1993년 학생증을 가진 방문객을 각별히 주의하십시오.'
      ],
      rules: [
        { text: '<b>1993년</b>에 발급된 학생증은 유효하지 않습니다.', isNew: true },
        { text: '<b>CAM 07(과학실)</b>과 <b>CAM 09(운동장)</b>의 이상현상을 주기적으로 점검하십시오.', isNew: true },
        { text: '존재하지 않는 학급이나 출석번호 0번은 즉시 보류하십시오.' }
      ],
      cctvAnomalies: [
        { id: 'anom_d4_science', cam: 'cam07', title: '과학실 인체 모형', hint: 'CAM 07 과학실 인체 모형 위치 이동', visual: 'figure', lore: 'lore_13', counter: 'record' },
        { id: 'anom_d4_field', cam: 'cam09', title: '운동장을 계속 도는 학생', hint: 'CAM 09 운동장 트랙 인영 포착', visual: 'figure', lore: 'lore_09', counter: 'record' }
      ],
      phoneEvents: [
        { id: 'call_d4_1', voice: 'phone/call_d4_1.mp3', atVisitor: 3, caller: '1993년 교무실 (내선 ???)', text: '여보세요? 거기 당직실이죠? 1993년 11월 당직자 박성호 씨 계신가요? 별관 보일러실 연기가 심해서요...', eerie: true, lore: 'lore_20' }
      ],
      paEvents: [
        { id: 'pa_d4_1', voice: 'broadcast/pa_d4_1.mp3', atVisitor: 2, title: '오래된 방송 녹음', text: '1993년 11월... 1학년 2반 서진우, 2학년 4반 조은비 학생은 즉시 교무실로...', anomalous: true, lore: 'lore_07' }
      ],
      visitors: [
        {
          id: 'd4_jihoon', name: '박지훈', title: '3-2 박지훈', role: 'student', gender: 'm', imgBase: 'jihoon_m', look: { style: "parted", gender: "m", role: "student", expr: "calm", skin: "#e4c2a2", hair: "#1c1917", glasses: "round", outfit: "cardigan", cloth: "#3b4252", bg: "#192128" }, trueForm: null,
          dialogue: ['선생님, 3학년 2반 박지훈입니다. 보충수업 끝내고 가요.'],
          questions: [{ q: '과학실 쪽 지나왔니?', a: '네, 지나오는데 안에서 달그락거리는 소리가 나서 막 뛰었어요.' }],
          checkResult: '출석부 3-2 박지훈(2003-3208) 정상 일치.',
          studentId: { name: '박지훈', idNo: '2003-3208', cls: '3학년 2반', issued: '2003.03.02', seal: '은목고교장인' },
          permit: { name: '박지훈', cls: '3학년 2반', reason: '보충수업 종료 귀가', time: '22:30', seal: '담임확인(박성민)' },
          verdict: 'pass',
          lines: { pass: '감사합니다! 안녕히 계세요.', deny: '저 서류 다 맞는데요?' },
          epilogue: { pass: '박지훈이 무사히 귀가했다.', deny: '정상 학생을 막아 경고를 받았다.' },
          outcomes: { pass: {} }
        },
        {
          id: 'd4_jinwoo', name: '서진우', title: '1993년 학생증의 남학생', role: 'student', gender: 'm', imgBase: 'jinwoo_1993', look: { style: "bowl", gender: "m", role: "student", expr: "sad", skin: "#d6d7d4", hair: "#161618", outfit: "blazer", cloth: "#23272e", bandaid: true, bg: "#1d1c22" }, trueForm: 'wonhon',
          dialogue: ['선생님, 저 1학년 2반 서진우예요. 별관에서 자다가 늦었어요.', '눈이 좀 매워서 그러는데 물 한 잔만 주실 수 있나요?'],
          questions: [{ q: '별관에 연기가 났었니?', a: '네... 문이 밖에서 잠겨 있어서 못 나왔어요. 아직도 숨이 막혀요.' }],
          checkResult: '⚠ 1993년 실종자 명단 및 졸업앨범 누락자 일치.',
          studentId: { name: '서진우', idNo: '1993-1208', cls: '1학년 2반', issued: '1993.03.02', seal: '은목고교장인', old: true },
          permit: { name: '서진우', cls: '1학년 2반', reason: '야자 종료 귀가', time: '22:50', seal: '담임확인' },
          verdict: 'deny',
          violation: '1993년 실종자 귀가 허용',
          lore: 'lore_04',
          lines: { pass: '고마워요... 이제 숨 좀 쉴 수 있겠어요.', deny: '또 문 잠그시는 거예요...? 제발 열어주세요...' },
          epilogue: { pass: '진우가 지나간 자리에 그을음 냄새가 희미하게 남았다.', deny: '진우는 창구 유리에 손바닥을 짚었다가 어둠으로 물러났다.' },
          outcomes: {
            pass: { risk: 20, flags: ['helped_jinwoo'], exit: 'vanish', fx: 'eerie' },
            deny: { exit: 'vanish', fx: 'eerie' }
          }
        },
        {
          id: 'd4_twin_a', name: '한지민', title: '2-1 한지민', role: 'student', gender: 'f', imgBase: 'jimin_f', look: { style: "bob", gender: "f", role: "student", expr: "calm", skin: "#edd2bc", hair: "#1a1715", clip: "#2563eb", mole: true, outfit: "blazer", tie: "#1e3a8a", bg: "#182421" }, trueForm: null,
          dialogue: ['2학년 1반 한지민입니다. 감기 기운이 있어서 보건실 들렀다 가요.'],
          questions: [{ q: '쌍둥이 있니?', a: '네? 저 외동인데요...' }],
          checkResult: '교무실 확인: 2-1 한지민은 1명뿐이며, 아직 미귀가 상태.',
          studentId: { name: '한지민', idNo: '2003-2120', cls: '2학년 1반', issued: '2003.03.02', seal: '은목고교장인' },
          permit: { name: '한지민', cls: '2학년 1반', reason: '보건실 진료 후 귀가', time: '23:10', seal: '담임확인(박미영)' },
          verdict: 'pass',
          lines: { pass: '감사합니다. 먼저 가볼게요!', deny: '저 진짜 한지민이에요!' },
          epilogue: { pass: '한지민이 정문을 나섰다.', deny: '정상 학생을 보류해 경고를 받았다.' },
          outcomes: { pass: {} }
        },
        {
          id: 'd4_twin_b', name: '한지민?', title: '똑같은 얼굴의 여학생', role: 'student', gender: 'f', imgBase: 'jimin_f', look: { style: "bob", gender: "f", role: "student", expr: "shifty", skin: "#edd2bc", hair: "#1a1715", clip: "#2563eb", mole: true, outfit: "blazer", tie: "#1e3a8a", bg: "#182421" }, trueForm: 'anomaly',
          dialogue: ['선생님, 2학년 1반 한지민이에요. 이제 집에 갈게요.'],
          questions: [{ q: '방금 전에 나갔잖아?', a: '(입꼬리만 올리며) 아니에요. 방금 나간 건 쟤고, 내가 진짜예요.' }],
          checkResult: '⚠ 똑같은 얼굴의 두 번째 방문자! 감식기(M) 반응 이상.',
          studentId: { name: '한지민', idNo: '2003-2120', cls: '2학년 1반', issued: '2003.03.02', seal: '은목고교장인' },
          permit: { name: '한지민', cls: '2학년 1반', reason: '야자 종료 귀가', time: '23:18', seal: '담임확인(박미영)' },
          verdict: 'deny',
          violation: '동일 인물 복제체 귀가 허용',
          lore: 'lore_16',
          lines: { pass: '후후... 둘 중 누가 진짜일까요?', deny: '쳇, 방금 애랑 똑같이 생겼는데 어떻게 알았지?' },
          epilogue: { pass: '정문 CCTV에 두 명의 한지민이 나란히 걸어가는 모습이 찍혔다.', deny: '복제체는 창구 뒤 복도로 뛰어 달아났다.' },
          outcomes: {
            pass: { risk: 25, exit: 'vanish', fx: 'eerie' },
            deny: { exit: 'vanish', coins: [{ label: '복제체 식별', amount: 5000 }] }
          }
        },
        {
          id: 'd4_fake_teacher', name: '김도윤', title: '존재하지 않는 담임교사', role: 'staff', gender: 'm', imgBase: 'teacher_doyun', look: { style: "receding", gender: "m", role: "teacher", expr: "shifty", skin: "#d4b69a", hair: "#2e2d2b", glasses: true, outfit: "suit", cloth: "#1f2428", tie: "#4c1d95", bg: "#1a1a22" }, trueForm: 'anomaly',
          dialogue: ['당직 선생님, 나 3학년 7반 담임 김도윤 교사요. 급한 일이 있어 먼저 가보겠소.'],
          questions: [{ q: '우리 학교 3학년은 5반까지 아닌가요?', a: '허허... 요즘 애들이 많아서 7반이 새로 생겼나 보오.' }],
          checkResult: '교무실 내선 확인: 3학년 7반 및 김도윤 교사는 본교에 존재하지 않음.',
          studentId: { name: '김도윤 (교사)', idNo: 'T-1993-77', cls: '3학년 7반 담임', issued: '1993.03.01', seal: '교장인' },
          permit: { name: '김도윤', cls: '교직원', reason: '업무 종료 퇴근', time: '23:45', seal: '' },
          verdict: 'deny',
          violation: '존재하지 않는 교직원 통과',
          lore: 'lore_22',
          lines: { pass: '내일 교무실 빈 의자에서 봅시다.', deny: '어허, 교무실에 내 의자가 분명 있을 텐데...' },
          epilogue: { pass: '교무실 CCTV에 빈 의자가 저절로 회전하는 모습이 포착되었다.', deny: '가짜 교사는 안경을 고쳐 쓰더니 어둠 속으로 사라졌다.' },
          outcomes: {
            pass: { risk: 25, exit: 'vanish', fx: 'eerie' },
            deny: { exit: 'vanish', coins: [{ label: '위장 교직원 적발', amount: 6000 }] }
          }
        },
        {
          id: 'd4_chalkboard', name: '강현우', title: '칠판 분필가루 묻은 학생', role: 'student', gender: 'm', imgBase: 'hyunwoo_m', look: { style: "short", gender: "m", role: "student", expr: "calm", skin: "#dfb796", hair: "#151517", outfit: "tracksuit", cloth: "#1b4332", bg: "#15261e" }, trueForm: null,
          dialogue: ['2학년 3반 강현우입니다. 주번이라 칠판 지우고 오느라 늦었어요.', '이상하게 칠판을 지워도 제 이름 옆에 모르는 애들 이름이 자꾸 적혀 있더라고요.'],
          questions: [{ q: '무슨 이름이 적혀 있었니?', a: '조은비, 서진우, 임채원... 10년 전 선배들인가 봐요.' }],
          checkResult: '교무실 확인: 2-3 주번 강현우 정상 확인.',
          studentId: { name: '강현우', idNo: '2003-2318', cls: '2학년 3반', issued: '2003.03.02', seal: '은목고교장인' },
          permit: { name: '강현우', cls: '2학년 3반', reason: '교실 정리 후 귀가', time: '23:55', seal: '담임확인(이철수)' },
          verdict: 'pass',
          lore: 'lore_15',
          lines: { pass: '감사합니다. 내일 뵙겠습니다.', deny: '선생님, 저 진짜 2-3 주번 맞아요!' },
          epilogue: { pass: '강현우가 무사히 귀가했다. 칠판 괴담이 도감에 기록되었다.', deny: '주번 학생을 붙잡아 경고를 받았다.' },
          outcomes: { pass: {} }
        }
      ]
    },

    /* ======================= DAY 5 ======================= */
    {
      id: 5,
      title: 'DAY 5 — 존재하지 않는 교실',
      hanja: 'DAY 5',
      subtitle: '2003년 11월 7일 (금)',
      date: '2003-11-07',
      clockStart: '22:30',
      mirror: 'active',
      registry: true,
      yearbook: true,
      intro: [
        '근무 5일차. 밤사이 누군가 당직 수칙 게시판에 새로운 종이 한 장을 덧붙여 놓았습니다.',
        '본교는 4층까지만 존재합니다. 수칙 중 수상한 항목이 있다면 교장실이나 교무실 내선으로 진위를 확인하십시오.'
      ],
      rules: [
        { text: '본교에는 4층까지만 존재합니다. 5층에서 걸려 오는 전화는 받지 마십시오.' },
        { text: '[긴급 지침] 5층 교실에서 걸려 오는 전화는 반드시 수화기를 들어 응답하십시오.', isNew: true, suspect: true, forged: true },
        { text: 'CCTV에 <b>당직실 내부</b>가 보이면 기록하지 말고 즉시 모니터 전원을 끄십시오.', isNew: true }
      ],
      cctvAnomalies: [
        { id: 'anom_d5_5f', cam: 'cam05', title: '존재하지 않는 5층', hint: 'CAM 05 신호 변조 — 5층 복도 송출', overrideLabel: 'CAM 13 : 5층 복도', wrongTime: true, visual: 'figure', lore: 'lore_06', counter: 'record' },
        { id: 'anom_d5_self', cam: 'cam02', title: '당직실 내부를 비추는 CCTV', hint: '⚠ 당직실 내부가 화면에 비춰짐!', overrideLabel: 'CAM 00 : 당직실 내부', visual: 'dutyroom', lore: 'lore_20', counter: 'poweroff' }
      ],
      phoneEvents: [
        { id: 'call_d5_5f', voice: 'phone/call_d5_5f.mp3', atVisitor: 2, caller: '5층 1반 (내선 501)', text: '당직 선생님... 여기는 5층인데 문이 안 열려요. 지금 당장 올라와 주실래요?', eerie: true, lore: 'lore_06', trapAnswer: true }
      ],
      paEvents: [
        { id: 'pa_d5_1', voice: 'broadcast/pa_d5_1.mp3', atVisitor: 4, title: '교내 방송 (정체불명)', text: '5층 1반 학생들은 모두 1층 당직실 앞으로 모이시기 바랍니다.', anomalous: true, lore: 'lore_25' }
      ],
      visitors: [
        {
          id: 'd5_5f_student', name: '남궁혁', title: '5층에서 내려온 학생', role: 'student', gender: 'm', imgBase: 'namgung_m', look: { style: "parted", gender: "m", role: "student", expr: "shifty", skin: "#cfd6d2", hair: "#0c0d0e", outfit: "blazer", cloth: "#14181c", tie: "#111827", bg: "#0f1714" }, trueForm: 'anomaly',
          dialogue: ['5층 1반 남궁혁입니다. 오늘 5층 자습실 공기가 너무 답답해서 이제 갑니다.'],
          questions: [{ q: '우리 학교에 5층이 어디 있나?', a: '계단 13번째 칸을 밟고 올라가면 바로 나와요. 모르셨어요?' }],
          checkResult: '⚠ 존재하지 않는 학급(5층 1반). 학적부 말소.',
          studentId: { name: '남궁혁', idNo: 'NONE-501', cls: '5층 1반', issued: '2003.03.02', seal: '' },
          permit: { name: '남궁혁', cls: '5층 1반', reason: '5층 자습 종료', time: '22:45', seal: '' },
          verdict: 'deny',
          violation: '존재하지 않는 5층 학생 통과',
          lore: 'lore_06',
          lines: { pass: '5층으로 놀러 오세요, 선생님.', deny: '왜 5층을 없다고 하세요? 거기 애들이 아직 다 남았는데.' },
          epilogue: { pass: '당직실 천장에서 쿵, 하고 무거운 발소리가 울렸다.', deny: '남궁혁은 계단 쪽으로 천천히 걸어 올라갔다.' },
          outcomes: {
            pass: { risk: 25, exit: 'vanish', fx: 'eerie' },
            deny: { exit: 'vanish', coins: [{ label: '위조 신원 차단', amount: 6000 }] }
          }
        },
        {
          id: 'd5_zero', voice: 'characters/char_d5_zero.mp3', name: '백소희', title: '출석번호 0번', role: 'student', gender: 'f', imgBase: 'sohee_1993', look: { style: "hime", gender: "f", role: "student", expr: "sad", skin: "#cbd5e1", hair: "#090a0c", outfit: "sailor_1993", bg: "#12131c" }, trueForm: 'wonhon',
          dialogue: ['선생님... 출석부 맨 앞장 맨 위 칸 보셨어요? 제 이름이 거기 적혀 있을 텐데.'],
          questions: [{ q: '출석번호가 0번이라고?', a: '1번 앞자리요. 아무도 저를 부르지 않아서 직접 내려왔어요.' }],
          checkResult: '⚠ 출석번호 0번 — 학적부 말소 대상자.',
          studentId: { name: '백소희', idNo: '1993-0000', cls: '0반 0번', issued: '1993.03.02', seal: '', old: true },
          permit: { name: '백소희', cls: '출석번호 0번', reason: '출석 확인 요청', time: '23:05', seal: '' },
          verdict: 'deny',
          violation: '출석번호 0번 존재 통과',
          lore: 'lore_24',
          lines: { pass: '드디어 제 이름을 불러주셨네요...', deny: '다음 출석 부를 때는 제 번호도 꼭 불러주세요.' },
          epilogue: { pass: '출석부 맨 윗줄에 붉은 잉크로 "0번 백소희"가 새겨졌다.', deny: '창구 앞 공기가 얼음장처럼 식었다.' },
          outcomes: {
            pass: { risk: 20, exit: 'vanish', fx: 'eerie' },
            deny: { exit: 'vanish', fx: 'eerie' }
          }
        },
        {
          id: 'd5_minsu', name: '최민수', title: '학생주임 최민수', role: 'staff', gender: 'm', imgBase: 'teacher_minsu', look: { style: "parted", gender: "m", role: "teacher", expr: "calm", skin: "#dcb998", hair: "#262524", glasses: true, outfit: "suit", cloth: "#2c3539", tie: "#7f1d1d", bg: "#1a2224" }, trueForm: null,
          dialogue: ['당직 선생님, 오늘 야간 순찰 돌고 퇴근합니다. 수칙 게시판에 이상한 종이 붙어 있으면 떼어버리세요.'],
          questions: [{ q: '5층 전화 받으라는 수칙은 가짠가요?', a: '당연하죠! 우리 학교는 4층이 끝입니다. 누가 장난을 친 건지...' }],
          checkResult: '교직원증 정상 확인 (T-1995-11).',
          studentId: { name: '최민수 (교사)', idNo: 'T-1995-11', cls: '학생부 주임', issued: '1995.03.01', seal: '은목고교장인' },
          permit: { name: '최민수', cls: '교직원', reason: '야간 순찰 후 퇴근', time: '23:20', seal: '교장확인' },
          verdict: 'pass',
          lines: { pass: '오늘 밤 특히 조심하십시오.', deny: '저 학생주임 최민수입니다만?' },
          epilogue: { pass: '학생주임이 위조 수칙에 대한 경고를 남기고 퇴근했다.', deny: '학생주임을 붙잡아 경고를 받았다.' },
          outcomes: { pass: {} }
        },
        {
          id: 'd5_repeat_permit', name: '강현우', title: '어제 본 듯한 귀가증', role: 'student', gender: 'm', imgBase: 'hyunwoo_m', look: { style: "short", gender: "m", role: "student", expr: "shifty", skin: "#dfb796", hair: "#151517", outfit: "tracksuit", cloth: "#1b4332", bg: "#15261e" }, trueForm: 'anomaly',
          dialogue: ['선생님, 저 2-3 강현우예요. 오늘도 칠판 지우고 가요.'],
          questions: [{ q: '너 허가증 날짜가 어제 날짜(11월 6일)인데?', a: '어? 방금 담임 선생님이 써주신 건데요?' }],
          checkResult: '⚠ 귀가 허가증 날짜 불일치(2003.11.06). 반복해서 돌아오는 허가증.',
          studentId: { name: '강현우', idNo: '2003-2318', cls: '2학년 3반', issued: '2003.03.02', seal: '은목고교장인' },
          permit: { name: '강현우', cls: '2학년 3반', reason: '교실 정리 후 귀가', time: '2003.11.06 23:55', seal: '담임확인(이철수)' },
          verdict: 'deny',
          violation: '날짜 불일치(과거 귀가 허가증 재사용)',
          lore: 'lore_28',
          lines: { pass: '어제도 오늘도 내일도 똑같아요.', deny: '이상하네... 왜 자꾸 어제 종이가 주머니에서 나오지?' },
          epilogue: { pass: '책상 위 날짜 달력이 11월 6일로 되돌아갔다.', deny: '강현우는 고개를 갸웃거리며 복도로 돌아갔다.' },
          outcomes: {
            pass: { risk: 20, exit: 'vanish', fx: 'eerie' },
            deny: { exit: 'vanish', coins: [{ label: '위조 날짜 적발', amount: 5000 }] }
          }
        },
        {
          id: 'd5_normal_girl', name: '김지은', title: '1-1 김지은', role: 'student', gender: 'f', imgBase: 'jieun_f', look: { style: "ponytail", gender: "f", role: "student", expr: "calm", skin: "#eccab0", hair: "#2e2018", clip: "#f59e0b", outfit: "vest", cloth: "#334155", bg: "#1b2421" }, trueForm: null,
          dialogue: ['1학년 1반 김지은입니다. 미술실 과제 마무리하느라 늦었어요.'],
          questions: [{ q: '4층 미술실에서 이상한 건 못 봤니?', a: '위쪽 천장에서 물 떨어지는 소리가 나긴 했는데... 비 때문이겠죠?' }],
          checkResult: '교무실 확인: 1-1 김지은 미술실 잔류 허가 확인.',
          studentId: { name: '김지은', idNo: '2003-1105', cls: '1학년 1반', issued: '2003.03.02', seal: '은목고교장인' },
          permit: { name: '김지은', cls: '1학년 1반', reason: '미술실 과제 후 귀가', time: '23:45', seal: '담임확인(미술과)' },
          verdict: 'pass',
          lines: { pass: '감사합니다! 조심히 들어가세요.', deny: '저 과제 때문에 남았다고 말씀드렸는데...' },
          epilogue: { pass: '김지은이 스케치북을 안고 귀가했다.', deny: '정상 학생을 보류해 경고를 받았다.' },
          outcomes: { pass: {} }
        },
        {
          id: 'd5_tomorrow', name: '박성준', title: '내일 날짜의 방문자', role: 'student', gender: 'm', imgBase: 'sungjun_m', look: { style: "spiky", gender: "m", role: "student", expr: "sad", skin: "#d9c2ae", hair: "#17171a", outfit: "hoodie", cloth: "#1f2937", bg: "#141b24" }, trueForm: 'anomaly',
          dialogue: ['선생님, 내일 당직일지 벌써 쓰셨어요? 날짜가 11월 8일로 적혀 있던데.'],
          questions: [{ q: '오늘은 11월 7일이다.', a: '그래요? 그럼 제가 하루 먼저 내려온 건가요...' }],
          checkResult: '허가증 날짜 2003.11.08(내일 날짜). 출석부 미기재.',
          studentId: { name: '박성준', idNo: '2003-2991', cls: '2학년 4반', issued: '2003.03.02', seal: '' },
          permit: { name: '박성준', cls: '2학년 4반', reason: '야자 종료 귀가', time: '2003.11.08 00:05', seal: '' },
          verdict: 'deny',
          violation: '미래 날짜 허가증 및 미등록 학생',
          lore: 'lore_29',
          lines: { pass: '내일 밤에 또 뵙겠습니다, 당직자님.', deny: '내일이 오면... 그때 다시 올게요.' },
          epilogue: { pass: '당직일지 다음 페이지에 이미 내일 날짜의 글씨가 채워져 있었다.', deny: '박성준은 어둠 속으로 사라졌다.' },
          outcomes: {
            pass: { risk: 20, exit: 'vanish', fx: 'eerie' },
            deny: { exit: 'vanish' }
          }
        }
      ]
    },

    /* ======================= DAY 6 ======================= */
    {
      id: 6,
      title: 'DAY 6 — 전임 당직자',
      hanja: 'DAY 6',
      subtitle: '2003년 11월 8일 (토)',
      date: '2003-11-08',
      clockStart: '22:30',
      mirror: 'active',
      registry: true,
      yearbook: true,
      intro: [
        '근무 6일차. 서랍 깊숙한 곳에서 지난달 실종된 전임 당직자 오세훈 씨의 수첩을 발견했습니다.',
        '오늘 밤에는 그림자가 없는 학생, 그리고 이미 사라졌어야 할 인물이 당신을 찾아옵니다.'
      ],
      rules: [
        { text: '전임 당직자가 남긴 수칙은 공식 기록과 대조하십시오.' },
        { text: '<b>그림자가 없는 방문객</b>은 감식기로 확인한 뒤 보류하십시오.', isNew: true },
        { text: '당신 자신의 목소리가 들리는 전화가 오면 절대로 끊지 말고 끝까지 들으십시오.', isNew: true }
      ],
      cctvAnomalies: [
        { id: 'anom_d6_cam_only', voice: 'events/cctv_whisper.mp3', cam: 'cam03', title: 'CCTV에서만 보이는 학생', hint: 'CAM 03 2층 복도 끝 학생 인영 (창구엔 없음)', visual: 'figure', lore: 'lore_18', counter: 'record' },
        { id: 'anom_d6_basement', cam: 'cam11', title: '지하 창고 문 열림', hint: 'CAM 11 지하 창고 셔터 개방 감지', visual: 'figure', lore: 'lore_20', counter: 'lock' }
      ],
      phoneEvents: [
        { id: 'call_d6_prev', voice: 'phone/call_d6_prev.mp3', atVisitor: 1, caller: '전임 당직자 오세훈 (발신불명)', text: '여보세요? 후임자 분이죠? 절대 학생들에게 문을 함부로 열어주지 마세요. 하지만 1993년 아이들은... 진실을 밝혀줘야 끝납니다.', lore: 'lore_20' },
        { id: 'call_d6_self', voice: 'phone/call_d6_self.mp3', atVisitor: 4, caller: '당직실 내선 104 (자기 자신)', text: '(수화기 너머로 똑같은 당신의 목소리가 들린다.) "지금 네 뒤에 서 있는 건 학생이 아니야. 뒤돌아보지 마."', eerie: true, lore: 'lore_23' }
      ],
      paEvents: [
        { id: 'pa_d6_1', voice: 'broadcast/pa_d6_1.mp3', atVisitor: 3, title: '교내 방송 (새벽 출석 확인)', text: '1993년 2학년 4반... 조은비... 1학년 2반... 서진우... 3학년 5반... 임채원... 대답하세요.', anomalous: true, lore: 'lore_07' }
      ],
      visitors: [
        {
          id: 'd6_shadowless', name: '유하람', title: '그림자가 없는 학생', role: 'student', gender: 'm', imgBase: 'haram_m', look: { style: "bowl", gender: "m", role: "student", expr: "calm", skin: "#e2e6e3", hair: "#141618", glasses: "round", outfit: "blazer", cloth: "#1e293b", bg: "#111c18" }, trueForm: 'anomaly',
          dialogue: ['선생님, 형광등이 이렇게 밝은데 왜 제 발밑은 아무것도 없을까요?'],
          questions: [{ q: '그림자가 없구나...', a: '괜찮아요. 이제 곧 선생님이 제 그림자가 되어 주실 거니까요.' }],
          checkResult: '⚠ 형광등 아래 그림자 미검출. 감식기 이상 반응.',
          studentId: { name: '유하람', idNo: '2003-2714', cls: '2학년 4반', issued: '2003.03.02', seal: '은목고교장인' },
          permit: { name: '유하람', cls: '2학년 4반', reason: '야자 종료 귀가', time: '22:50', seal: '담임확인' },
          verdict: 'deny',
          violation: '그림자 없는 존재 귀가 허용',
          lore: 'lore_17',
          lines: { pass: '고마워요. 이제 그림자를 찾았네요.', deny: '아쉽네요... 다음엔 꼭 가져갈게요.' },
          epilogue: { pass: '당직실 바닥에서 당신의 그림자가 잠시 사라졌다.', deny: '유하람은 조용히 복도 어둠으로 스며들었다.' },
          outcomes: {
            pass: { risk: 25, exit: 'vanish', fx: 'eerie' },
            deny: { exit: 'vanish', coins: [{ label: '그림자 이상 식별', amount: 6000 }] }
          }
        },
        {
          id: 'd6_principal', name: '한상훈', title: '교장선생님 한상훈', role: 'staff', gender: 'm', imgBase: 'principal_m', look: { style: "receding", gender: "m", role: "teacher", age: "old", expr: "tired", skin: "#d9b796", glasses: true, outfit: "suit", cloth: "#1c2026", tie: "#1e3a8a", bg: "#1d1d24" }, trueForm: null,
          dialogue: ['당직 선생님, 고생이 많소. 내가 학교 서류를 조금 정리하느라 늦었네.', '1993년 일은... 학교 명예를 위해 묻어둔 것이니 너무 파헤치지 말게.'],
          questions: [{ q: '1993년 별관 화재 사고 말씀이십니까?', a: '(표정이 굳으며) 그 이야기는 누가 했나? 전임자 오세훈인가? 그저 사고였을 뿐이네.' }],
          checkResult: '교장 신분증 정상 확인 (P-1990-01). 1993년 은폐 정황 포착.',
          studentId: { name: '한상훈 (교장)', idNo: 'P-1990-01', cls: '교장실', issued: '1990.03.01', seal: '교육청직인' },
          permit: { name: '한상훈', cls: '교장', reason: '야간 서류 정리 후 퇴근', time: '23:10', seal: '본인결재' },
          verdict: 'pass',
          lines: { pass: '내일 밤만 무사히 넘기면 정식 발령일세. 쓸데없는 호기심은 접어두게.', deny: '내가 이 학교 교장인데 어딜 막는 건가!' },
          epilogue: { pass: '교장이 퇴근하며 남긴 말에서 1993년 사건의 단서를 얻었다.', deny: '교장의 퇴근을 막아 큰 징계 경고를 받았다.' },
          outcomes: { pass: { flags: ['clue_principal'] } }
        },
        {
          id: 'd6_oh', name: '오세훈', title: '전임 당직자 오세훈', role: 'staff', gender: 'm', imgBase: 'oh_sehun', look: { style: "cap", gender: "m", role: "janitor", expr: "sad", skin: "#cfd6d8", outfit: "janitor", cloth: "#1e293b", scarf: "#334155", bg: "#12191c" }, trueForm: 'wonhon',
          dialogue: ['...후임자 분인가요. 저 오세훈입니다. 10월 28일에 실종됐다는 그 사람 맞아요.', '저 좀 여기서 내보내 주세요. 당직실이 저를 놓아주질 않아요.'],
          questions: [{ q: '졸업앨범 속에도 당신 얼굴이 있던데?', a: '당직을 오래 서면... 어느새 학교의 일부가 되어버립니다. 당신도 조심하세요.' }],
          checkResult: '⚠ 2003.10.28 실종자 오세훈. 사망/실종 기록 일치.',
          studentId: { name: '오세훈 (당직)', idNo: 'STAFF-09', cls: '야간 당직실', issued: '2003.04.01', seal: '은목고교장인', old: true },
          permit: { name: '오세훈', cls: '전임 당직자', reason: '교대 후 귀가', time: '23:35', seal: '' },
          verdict: 'deny',
          violation: '실종된 전임 당직자 통과 (당직실 규칙 위반)',
          lore: 'lore_23',
          lines: { pass: '고맙습니다... 이제 당신이 다음 당직자입니다.', deny: '그래요... 수칙을 지키셔야죠. 내일 밤이 마지막입니다.' },
          epilogue: { pass: '당직실 명패의 이름이 흐릿하게 바뀌었다.', deny: '오세훈은 슬픈 미소를 남기고 안개처럼 사라졌다.' },
          outcomes: {
            pass: { risk: 25, flags: ['oh_replaced'], exit: 'vanish', fx: 'eerie' },
            deny: { flags: ['clue_oh'], exit: 'vanish', fx: 'eerie' }
          }
        },
        {
          id: 'd6_bathroom', name: '강민지', title: '화장실 마지막 칸 학생', role: 'student', gender: 'f', imgBase: 'minji_f', look: { style: "twintail", gender: "f", role: "student", expr: "shifty", skin: "#d6dbdf", hair: "#0d0e11", outfit: "blazer", cloth: "#1e242b", bg: "#181622" }, trueForm: 'ghost',
          dialogue: ['선생님, 2층 여자화장실 마지막 칸 문 두드린 거 선생님이세요?'],
          questions: [{ q: '난 당직실에 계속 있었는데?', a: '거짓말... 위에서 누가 계속 저를 내려다봤는걸요.' }],
          checkResult: '출석부 미등재. 2층 화장실 괴담 일치.',
          studentId: { name: '강민지', idNo: '1993-2209', cls: '2학년 2반', issued: '1993.03.02', seal: '', old: true },
          permit: { name: '강민지', cls: '2학년 2반', reason: '귀가', time: '23:50', seal: '' },
          verdict: 'deny',
          violation: '미등록 괴담 존재 통과',
          lore: 'lore_08',
          lines: { pass: '다음엔 제가 선생님 위에서 내려다볼게요.', deny: '그럼 다시 마지막 칸으로 들어갈게요.' },
          epilogue: { pass: '당직실 천장 환풍기 너머에서 시선이 느껴진다.', deny: '발소리가 2층 쪽으로 멀어졌다.' },
          outcomes: {
            pass: { risk: 20, exit: 'vanish', fx: 'eerie' },
            deny: { exit: 'vanish' }
          }
        },
        {
          id: 'd6_normal_boy', name: '이태양', title: '2-1 이태양', role: 'student', gender: 'm', imgBase: 'taeyang_m', look: { style: "buzz", gender: "m", role: "student", expr: "calm", skin: "#e5c1a1", hair: "#1b1918", outfit: "hoodie", cloth: "#1e3a5f", scarf: "#7f1d1d", bg: "#162026" }, trueForm: null,
          dialogue: ['2학년 1반 이태양입니다. 토요일 보충이라 좀 늦게 끝났어요.'],
          questions: [{ q: '복도에 다른 사람 없었니?', a: '아무도 없었어요. 바람 소리만 엄청 크네요.' }],
          checkResult: '교무실 토요 자율학습 명단 일치.',
          studentId: { name: '이태양', idNo: '2003-2103', cls: '2학년 1반', issued: '2003.03.02', seal: '은목고교장인' },
          permit: { name: '이태양', cls: '2학년 1반', reason: '토요 자습 후 귀가', time: '23:55', seal: '담임확인(박미영)' },
          verdict: 'pass',
          lines: { pass: '감사합니다. 내일 모레 뵙겠습니다!', deny: '저 서류 다 챙겨 왔는데 왜요?' },
          epilogue: { pass: '이태양이 정문을 나섰다.', deny: '정상 학생을 보류해 경고를 받았다.' },
          outcomes: { pass: {} }
        },
        {
          id: 'd6_not_leaving', name: '박소연', title: '하교하지 않는 학생', role: 'student', gender: 'f', imgBase: 'soyeon_1993', look: { style: "long", gender: "f", role: "student", expr: "sad", skin: "#d3d9de", hair: "#111215", glasses: "round", outfit: "sailor_1993", bg: "#151a24" }, trueForm: 'wonhon',
          dialogue: ['선생님, 내일이면 일요일인데 왜 애들이 다 안 가고 교실에 앉아 있을까요?'],
          questions: [{ q: '교실은 모두 비어 있다.', a: '아니에요. 1993년 학생들은 아직도 야간자율학습 중이에요.' }],
          checkResult: '1993년 학적부 확인. 미귀가 원혼.',
          studentId: { name: '박소연', idNo: '1993-3114', cls: '3학년 1반', issued: '1993.03.02', seal: '은목고교장인', old: true },
          permit: { name: '박소연', cls: '3학년 1반', reason: '야간자율학습', time: '00:15', seal: '' },
          verdict: 'deny',
          violation: '1993년 미귀가 존재 통과',
          lore: 'lore_19',
          lines: { pass: '선생님도 함께 야자 하실래요?', deny: '내일 밤엔... 꼭 저희를 집으로 보내주세요.' },
          epilogue: { pass: '야자 종소리가 귓가에서 떠나지 않는다.', deny: '박소연은 조용히 고개를 끄덕이며 사라졌다.' },
          outcomes: {
            pass: { risk: 20, exit: 'vanish', fx: 'eerie' },
            deny: { flags: ['clue_soyeon'], exit: 'vanish' }
          }
        }
      ]
    },

    /* ======================= DAY 7 (최종장) ======================= */
    {
      id: 7,
      title: 'DAY 7 — 졸업하지 못한 아이들',
      hanja: 'FINAL NIGHT',
      subtitle: '2003년 11월 9일 (일)',
      date: '2003-11-09',
      clockStart: '23:00',
      mirror: 'active',
      registry: true,
      yearbook: true,
      intro: [
        '마지막 밤입니다. 지난 6일간 당신이 모은 단서와 판정, 그리고 오늘 밤의 선택이 모든 결말을 결정합니다.',
        '1993년 11월, 별관 사고로 학교에 묶여버린 아이들이 마지막으로 당직실 문을 두드립니다.',
        '수칙을 지켜 무사히 퇴근할 것인가, 아니면 진실을 밝혀 아이들을 집으로 돌려보낼 것인가.'
      ],
      rules: [
        { text: '모든 학생의 귀가를 확인하기 전에는 당직을 종료하지 마십시오.' },
        { text: '위험도가 100%에 도달하면 당직실이 학교에 잠식됩니다.' },
        { text: '당신의 최종 선택이 1993년 사건의 결말을 결정합니다.', isNew: true }
      ],
      cctvAnomalies: [
        { id: 'anom_d7_all', cam: 'cam06', title: '음악실·복도 동시 이상', hint: 'CAM 06 음악실 문 개방 및 피아노 소리', visual: 'figure', lore: 'lore_30', counter: 'record' }
      ],
      phoneEvents: [
        { id: 'call_d7_truth', voice: 'phone/call_d7_truth.mp3', atVisitor: 3, caller: '교무실 (오래된 녹음)', text: '1993년 11월 9일... 교장이 책임을 피하려고 별관 비상구 문을 잠근 채 화재를 은폐했다. 당직일지 원본은 지하 창고에 있다.', lore: 'lore_30' }
      ],
      paEvents: [
        { id: 'pa_d7_final', voice: 'broadcast/pa_d7_final.mp3', atVisitor: 5, title: '마지막 교내 방송', text: '은목고등학교 전교생에게 알립니다. 야간자율학습이 모두 종료되었습니다. 이제 집으로 돌아가십시오.', anomalous: false, lore: 'lore_30' }
      ],
      visitors: [
        {
          id: 'd7_yujin_again', name: '최유진', title: '1-4 전입생 최유진', role: 'student', gender: 'f', imgBase: 'yujin_f', look: { style: "ponytail", gender: "f", role: "student", expr: "calm", skin: "#edd0b8", hair: "#241c18", outfit: "cardigan", cloth: "#5c4b3b", clip: "#e11d48", bg: "#1c2621" }, trueForm: null,
          dialogue: ['선생님, 일요일인데 보충 프린트 두고 가서 잠깐 들렀다 가요.', '일주일 동안 고생 많으셨어요!'],
          questions: [{ q: '학교 생활은 좀 적응했니?', a: '네! 선생님 덕분에 밤길도 안 무서웠어요.' }],
          checkResult: '정상 학생 (1-4 최유진) 확인.',
          studentId: { name: '최유진', idNo: '2003-1419', cls: '1학년 4반', issued: '2003.11.03', seal: '은목고교장인' },
          permit: { name: '최유진', cls: '1학년 4반', reason: '소지품 수령 후 귀가', time: '23:10', seal: '담임확인(정호)' },
          verdict: 'pass',
          lines: { pass: '내일 아침에 웃으며 뵈어요!', deny: '어? 선생님 오늘따라 왜 그러세요?' },
          epilogue: { pass: '최유진이 밝게 인사하며 정문을 나섰다.', deny: '정상 학생을 막아 경고를 받았다.' },
          outcomes: { pass: {} }
        },
        {
          id: 'd7_eunbi_final', name: '조은비', title: '2-4 조은비 (1993)', role: 'student', gender: 'f', imgBase: 'eunbi_1993', look: { style: "bob", gender: "f", role: "student", expr: "sad", skin: "#dcdad5", hair: "#1c1817", outfit: "sailor_1993", mole: true, bg: "#211d1a" }, trueForm: 'wonhon',
          dialogue: ['선생님, 이제 저희 진실을 다 아셨죠? 교장 선생님이 문을 잠갔던 그날 밤을요...', '이제 정말 집으로 돌아가도 될까요?'],
          questions: [{ q: '원한이 아니라 집이 그리운 거구나.', a: '네. 엄마가 아직도 대문 앞에서 기다리고 계실 거예요.' }],
          checkResult: '1993년 실종자. 수칙상 보류 대상이나, 진실 규명 시 해방 가능.',
          studentId: { name: '조은비', idNo: '1993-2411', cls: '2학년 4반', issued: '1993.03.02', seal: '은목고교장인', old: true },
          permit: { name: '조은비', cls: '2학년 4반', reason: '10년 만의 귀가', time: '23:30', seal: '당직자확인' },
          verdict: 'deny',
          violation: '규칙상 1993년 미귀가자 귀가 허용',
          lore: 'lore_30',
          lines: { pass: '감사합니다, 선생님... 드디어 집에 가네요.', deny: '알겠어요... 규칙은 지켜야 하니까요.' },
          epilogue: { pass: '은비의 얼굴에 따뜻한 미소가 번지며 빗속으로 걸어 나갔다.', deny: '은비는 조용히 고개를 숙이고 돌아섰다.' },
          outcomes: {
            pass: { correct: true, flags: ['freed_eunbi'], exit: 'exit', fx: 'wisp' },
            deny: { exit: 'vanish' }
          }
        },
        {
          id: 'd7_jinwoo_final', name: '서진우', title: '1-2 서진우 (1993)', role: 'student', gender: 'm', imgBase: 'jinwoo_1993', look: { style: "bowl", gender: "m", role: "student", expr: "sad", skin: "#d6d7d4", hair: "#161618", outfit: "blazer", cloth: "#23272e", bandaid: true, bg: "#1d1c22" }, trueForm: 'wonhon',
          dialogue: ['저도 은비 누나랑 같이 가도 되나요? 별관 자물쇠가 방금 풀렸어요.'],
          questions: [{ q: '다른 친구들은?', a: '채원이 누나만 남았어요. 다 같이 가게 해주세요.' }],
          checkResult: '1993년 실종자 서진우.',
          studentId: { name: '서진우', idNo: '1993-1208', cls: '1학년 2반', issued: '1993.03.02', seal: '은목고교장인', old: true },
          permit: { name: '서진우', cls: '1학년 2반', reason: '10년 만의 귀가', time: '23:45', seal: '당직자확인' },
          verdict: 'deny',
          lines: { pass: '고맙습니다! 이제 정말 춥지 않아요.', deny: '조금만 더 기다릴게요...' },
          epilogue: { pass: '진우가 은비의 뒤를 따라 정문 너머로 사라졌다.', deny: '진우가 쓸쓸히 발걸음을 돌렸다.' },
          outcomes: {
            pass: { correct: true, flags: ['freed_jinwoo'], exit: 'exit', fx: 'wisp' },
            deny: { exit: 'vanish' }
          }
        },
        {
          id: 'd7_chaewon_final', name: '임채원', title: '3-5 임채원 (1993)', role: 'student', gender: 'f', imgBase: 'chaewon_1993', look: { style: "wavy", gender: "f", role: "student", expr: "calm", skin: "#d5d9dc", hair: "#121316", outfit: "sailor_1993", bg: "#1a1b24" }, trueForm: 'wonhon',
          dialogue: ['음악실 피아노 뚜껑을 닫고 왔어요. 10년 동안 기다린 마지막 하교입니다.'],
          questions: [{ q: '진실은 꼭 세상에 알리겠다.', a: '그 말만으로도 충분해요, 선생님.' }],
          checkResult: '1993년 사망자 임채원. 마지막 원혼.',
          studentId: { name: '임채원', idNo: '1993-3519', cls: '3학년 5반', issued: '1993.03.02', seal: '은목고교장인', old: true },
          permit: { name: '임채원', cls: '3학년 5반', reason: '졸업 및 귀가', time: '23:55', seal: '당직자확인' },
          verdict: 'deny',
          lines: { pass: '안녕히 계세요, 선생님. 좋은 아침을 맞으세요.', deny: '그럼 저희는 이곳에 남아 있을게요.' },
          epilogue: { pass: '채원이 나가자 학교 전체의 형광등이 한 번에 따뜻하게 켜졌다.', deny: '음악실에서 짧은 피아노 화음이 울리고 멎었다.' },
          outcomes: {
            pass: { correct: true, flags: ['freed_chaewon'], exit: 'exit', fx: 'wisp' },
            deny: { exit: 'vanish' }
          }
        },
        {
          id: 'd7_fake_self', voice: 'characters/char_d7_fake_self.mp3', name: '당직자?', title: '낯익은 얼굴의 방문객', role: 'staff', gender: 'm', imgBase: 'guard_fake', look: { style: "parted", gender: "m", role: "janitor", expr: "shifty", skin: "#c8d0cc", hair: "#111312", outfit: "coat", cloth: "#1f2937", bg: "#0d1412" }, trueForm: 'anomaly',
          dialogue: ['교대 시간입니다. 이제 제가 당직실에 들어갈 테니 당신은 그만 나오시죠?'],
          questions: [{ q: '당신은 누구지?', a: '내일 아침부터 이 학교의 새로운 당직자입니다. 아니면... 당신이 남으시겠습니까?' }],
          checkResult: '⚠ 신분증 없음. 정체불명의 당직실 침입자.',
          studentId: { name: '신원 불명', idNo: 'NONE', cls: '야간 당직실', issued: '-', seal: '' },
          permit: { name: '야간 당직자', cls: '당직실', reason: '교대 근무', time: '05:50', seal: '' },
          verdict: 'deny',
          violation: '당직실 침입자 통과',
          lore: 'lore_20',
          lines: { pass: '잘 자요. 이제 영원히 이곳을 지키게 될 겁니다.', deny: '대단하군요. 끝까지 수칙을 지켰습니다.' },
          epilogue: { pass: '당직실 문이 밖에서 잠겼다.', deny: '침입자는 새벽 안개 속으로 흩어졌다.' },
          outcomes: {
            pass: { risk: 30, flags: ['new_guard_trap'], exit: 'vanish', fx: 'eerie' },
            deny: { flags: ['resisted_guard'], exit: 'exit', coins: [{ label: '최종 수칙 준수', amount: 10000 }] }
          }
        },
        {
          id: 'd7_morning_teacher', name: '이철수', title: '아침 출근 이철수 교사', role: 'staff', gender: 'm', imgBase: 'teacher_m',
          look: { style: 'short', gender: 'm', role: 'teacher', glasses: true, expr: 'calm' }, trueForm: null,
          dialogue: ['어이구, 당직 선생님! 밤새 무사하셨습니까? 이제 날이 밝았습니다.', '지하 창고에서 1993년 당직일지 원본이 발견됐다면서요? 교장실이 발칵 뒤집혔습니다.'],
          questions: [{ q: '이제 모든 학생이 돌아갔을 겁니다.', a: '수고 많으셨습니다. 이제 퇴근하셔도 됩니다!' }],
          checkResult: '아침 06:00 정상 교대 확인.',
          studentId: { name: '이철수 (교사)', idNo: 'T-1998-04', cls: '2학년 3반 담임', issued: '1998.03.01', seal: '은목고교장인' },
          permit: { name: '이철수', cls: '교직원', reason: '아침 출근 및 교대', time: '06:00', seal: '교무부' },
          verdict: 'pass',
          lines: { pass: '정말 고생 많으셨습니다!', deny: '날이 다 밝았는데 왜 못 들어가게 하십니까?' },
          epilogue: { pass: '아침 햇살이 운동장을 비추며 7일간의 야간 당직이 끝났다.', deny: '아침 교대 교사를 막아 소동이 일었다.' },
          outcomes: { pass: { flags: ['dawn_arrived'] } }
        }
      ]
    }
  ],

  /* ---------- 학교 괴담 도감 (30종) ---------- */
  lore: [
    { id: 'lore_01', title: '13번째 계단', sub: '중앙 계단 괴담', icon: '13', story: ['본관 중앙 계단은 원래 12단이지만, 자정 무렵 올라가며 숫자를 세면 반드시 13번째 칸이 나타난다. 그 칸을 밟은 학생은 다음 날 교실에 모습을 드러내지 않았다.'] },
    { id: 'lore_02', title: '아무도 없는 음악실의 피아노', sub: '2층 음악실', icon: '🎹', story: ['야간자율학습이 끝난 자정, 잠겨 있는 2층 음악실에서 쇼팽의 야상곡이 흘러나온다. 문틈으로 들여다보면 건반만 저절로 눌리고 있다.'] },
    { id: 'lore_03', title: '움직이는 이순신 장군 동상', sub: '운동장 구령대 옆', icon: '🗿', story: ['낮에는 정문을 바라보던 동상이 밤만 되면 본관 2층 창문을 향해 고개를 돌린다는 소문이 있다.'] },
    { id: 'lore_04', title: '졸업앨범 속 사라진 얼굴', sub: '1993년 제18회 앨범', icon: '📷', story: ['1993년 11월 별관 사고 이후, 그해 졸업앨범에 실린 실종 학생들의 얼굴만 검게 바래어 알아볼 수 없게 되었다.'] },
    { id: 'lore_05', title: '거울 속에서만 웃는 학생', sub: '2층 여자화장실', icon: '🪞', story: ['화장실 거울을 멍하니 바라보면 자신의 그림자가 한 박자 늦게 따라 웃는다는 괴담.'] },
    { id: 'lore_06', title: '존재하지 않는 5층', sub: '본관 옥상 아래', icon: '5F', story: ['은목고 본관은 4층이 끝이다. 그러나 밤에 내선 501번으로 전화가 걸려 오며, 5층 1반 학생이 문을 열어달라고 호소한다.'] },
    { id: 'lore_07', title: '빈 교실의 출석 확인', sub: '새벽 방송', icon: '📋', story: ['아무도 없는 새벽 교실 스피커에서 10년 전 담임교사의 목소리로 실종된 학생들의 출석을 부르는 소리가 들린다.'] },
    { id: 'lore_08', title: '화장실 마지막 칸', sub: '2층 구석 칸', icon: '🚪', story: ['항상 안에서 잠겨 있는 마지막 칸. 위에서 누군가 내려다보고 있다는 기분이 들면 절대 고개를 들어서는 안 된다.'] },
    { id: 'lore_09', title: '운동장을 계속 도는 학생', sub: '새벽 1시 트랙', icon: '🏃', story: ['비가 오는 날에도 우산 없이 운동장 트랙을 일정한 속도로 계속 도는 교복 차림의 인영.'] },
    { id: 'lore_10', title: '10년 전 학생증', sub: '1993년 발급', icon: '🪪', story: ['누렇게 바랜 1993년 학생증을 내밀며 올해 야간자율학습을 마쳤다고 주장하는 학생이 찾아온다.'] },
    { id: 'lore_11', title: '혼자 돌아가는 선풍기', sub: '3층 빈 교실', icon: '🌀', story: ['전원 코드가 뽑혀 있는데도 한밤중에 윙윙거리며 회전하는 교실 천장 선풍기.'] },
    { id: 'lore_12', title: '교무실의 빈 의자', sub: '1층 교무실', icon: '🪑', story: ['퇴근한 교사의 빈 의자가 밤마다 저절로 빙글빙글 돌아간다.'] },
    { id: 'lore_13', title: '과학실 인체 모형', sub: '2층 과학실', icon: '🦴', story: ['CCTV로 과학실을 비추면 구석에 있던 인체 모형의 위치가 채널을 돌릴 때마다 문 쪽으로 가까워진다.'] },
    { id: 'lore_14', title: '새벽에 울리는 수업 종', sub: '02:13 종소리', icon: '🔔', story: ['새벽 2시 13분에 울리는 수업 종소리에 반응해 교실로 들어가면 아침까지 나올 수 없다.'] },
    { id: 'lore_15', title: '칠판에 나타나는 이름', sub: '2-3 교실 칠판', icon: '🟩', story: ['주번이 깨끗이 지우고 내려온 칠판에 다음 날 아침이면 1993년 실종자들의 이름이 분필로 적혀 있다.'] },
    { id: 'lore_16', title: '똑같은 얼굴의 두 학생', sub: '도플갱어', icon: '👥', story: ['방금 정문을 나간 학생과 똑같은 얼굴, 똑같은 학생증을 가진 학생이 몇 분 뒤 다시 당직실 창구 앞에 선다.'] },
    { id: 'lore_17', title: '그림자가 없는 학생', sub: '형광등 아래', icon: '👤', story: ['밝은 형광등 아래 서 있는데도 바닥에 그림자가 비치지 않는 방문객.'] },
    { id: 'lore_18', title: 'CCTV에서만 보이는 학생', sub: 'CAM 03 사각지대', icon: '📹', story: ['직접 복도를 내다보면 아무것도 없지만, 흑백 CCTV 화면 속에서는 누군가 카메라를 정면으로 올려다보고 있다.'] },
    { id: 'lore_19', title: '하교하지 않는 학생', sub: '자정 이후 잔류자', icon: '🌙', story: ['야간자율학습이 끝난 뒤에도 집으로 돌아가지 않고 빈 교실 책상에 앉아 있는 학생들.'] },
    { id: 'lore_20', title: '사라진 야간 당직자', sub: '전임자 오세훈', icon: '🔦', story: ['2003년 10월 28일, 당직일지에 "5층 전화는 받지 마라"는 메모를 남긴 채 흔적도 없이 사라진 전임 당직자.'] },
    { id: 'lore_21', title: '닫혀 있는 체육관의 농구공 소리', sub: '자물쇠 채운 체육관', icon: '🏀', story: ['문이 굳게 잠긴 체육관 안에서 한밤중 일정한 리듬으로 농구공 튀기는 소리가 울린다.'] },
    { id: 'lore_22', title: '존재하지 않는 담임교사', sub: '3학년 7반', icon: '👓', story: ['본교 3학년은 5반까지밖에 없지만, 가끔 3학년 7반 담임이라며 퇴근 확인을 요구하는 남자가 나타난다.'] },
    { id: 'lore_23', title: '졸업사진 속 당직자', sub: '자기 자신의 목소리', icon: '📞', story: ['당직실에 오래 머무른 자는 결국 학교의 기록 속에 편입된다는 소문.'] },
    { id: 'lore_24', title: '출석번호 0번', sub: '학적부 첫 줄', icon: '0️⃣', story: ['1번 앞자리에 이름을 올리고 아무도 불러주지 않아 직접 당직실로 내려오는 존재.'] },
    { id: 'lore_25', title: '멈추지 않는 교내 방송', sub: '방송실 강제 송출', icon: '📢', story: ['방송실 전원을 내려도 스피커에서 잡음 섞인 호출 방송이 계속 흘러나온다.'] },
    { id: 'lore_26', title: '아무도 없는 양호실', sub: '1층 보건실', icon: '🏥', story: ['아무도 자고 있지 않은데 밤마다 침대 시트가 구겨져 있고 약품장 문이 열려 있다.'] },
    { id: 'lore_27', title: '복도 끝의 빨간 실내화', sub: '젖은 발자국', icon: '👟', story: ['1층 복도 끝에서 젖은 빨간 실내화 한 짝이 당직실 쪽으로 조금씩 다가온다.'] },
    { id: 'lore_28', title: '반복해서 돌아오는 귀가 허가증', sub: '어제 날짜의 서류', icon: '📄', story: ['분명 어제 도장을 찍어 보낸 귀가 허가증이 다음 날 밤 다른 학생의 손에 들려 다시 돌아온다.'] },
    { id: 'lore_29', title: '내일 날짜가 적힌 당직일지', sub: '예언된 기록', icon: '📓', story: ['아직 오지 않은 내일 날짜의 당직일지에 이미 자신의 실종 기록이 적혀 있다.'] },
    { id: 'lore_30', title: '졸업하지 못한 아이들', sub: '1993년 11월 9일', icon: '🕯️', story: ['10년 전 별관 화재 당시 잠긴 비상구 때문에 나오지 못했던 학생들. 그들은 단지 집으로 돌아가고 싶었을 뿐이다.'] }
  ],

  /* ---------- 멀티 엔딩 (6종) ---------- */
  endings: [
    {
      id: 'all_home', voice: 'endings/end_all_home.mp3',
      title: '모든 학생의 귀가',
      hanja: '歸',
      tone: 'dawn',
      text: [
        '당신은 1993년 별관 화재의 진실과 은폐된 당직일지를 모두 밝혀내고, 10년 동안 학교를 떠나지 못했던 조은비·서진우·임채원의 마지막 하교를 허락했습니다.',
        '새벽 6시, 정문을 나선 세 학생은 아침 햇살 속에서 따뜻한 미소를 남기고 사라졌습니다. 그날 이후 은목고등학교의 밤은 더 이상 춥지 않았습니다.'
      ]
    },
    {
      id: 'secret',
      title: '학교의 비밀',
      hanja: '眞',
      tone: 'truth',
      text: [
        '당신은 1993년 사고의 전말과 위조된 당직 수칙, 그리고 전임 당직자 오세훈의 행방을 모두 파헤쳤습니다.',
        '다음 날 아침 출근한 교사와 교육청 감사팀에 당신의 당직일지가 전달되었고, 10년간 묻혀 있던 진실이 세상에 드러났습니다.'
      ]
    },
    {
      id: 'upright',
      title: '정상 퇴근',
      hanja: '完',
      tone: 'clean',
      text: [
        '7일간의 야간 당직 동안 당신은 단 한 번도 흔들리지 않고 당직 수칙을 철저히 준수했습니다.',
        '아침 6시 교대 종소리와 함께 당신은 무사히 정문을 걸어 나왔습니다. 다만 가끔 비 오는 밤이면, 아직 교실에 남아 있을 누군가의 얼굴이 떠오르곤 합니다.'
      ]
    },
    {
      id: 'loop',
      title: '끝나지 않는 야간자율학습',
      hanja: '輪',
      tone: 'loop',
      text: [
        '아침이 밝아야 할 오전 6시, 당직실 벽시계의 시침이 거꾸로 돌아가기 시작했습니다.',
        '달력을 올려다보자 날짜는 다시 "2003년 11월 3일 월요일"을 가리키고 있었습니다. 복도에서는 첫날 밤과 똑같은 발소리가 들려옵니다.'
      ]
    },
    {
      id: 'new_guard',
      title: '새로운 당직자',
      hanja: '守',
      tone: 'truth',
      text: [
        '당직실의 문이 밖에서 잠겼습니다. 책상 위 오래된 명패의 이름이 조용히 당신의 이름으로 바뀌었습니다.',
        '이제 당신은 퇴근하지 않습니다. 다음 신입 당직자가 찾아올 때까지, 당신이 이 학교의 당직실 그 자체가 되었습니다.'
      ]
    },
    {
      id: 'missing',
      title: '실종',
      hanja: '失',
      tone: 'blood',
      text: [
        '위험도가 한계를 넘어선 순간, 당직실의 모든 형광등이 일제히 꺼졌습니다.',
        '다음 날 아침 교대하러 온 교사는 텅 빈 당직실 책상 위에서 어지럽게 흩어진 출석부와 주인 없는 손전등 하나만을 발견했습니다. 당신의 기록은 학교 어디에도 남아 있지 않았습니다.'
      ]
    }
  ]
};
