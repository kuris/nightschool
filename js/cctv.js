/* =========================================================
 *  12채널 CCTV 감시 시스템 (CCTV) — 이상현상 감시 및 대응
 * ========================================================= */
window.CCTV = (() => {
  const CHANNELS = [
    { id: 'cam01', code: 'CAM 01', name: '학교 정문', img: 'assets/img/cctv/gate.jpg' },
    { id: 'cam02', code: 'CAM 02', name: '1층 복도', img: 'assets/img/cctv/corridor.jpg' },
    { id: 'cam03', code: 'CAM 03', name: '2층 복도', img: 'assets/img/cctv/corridor_2f.jpg' },
    { id: 'cam04', code: 'CAM 04', name: '3층 복도', img: 'assets/img/cctv/corridor_3f.jpg' },
    { id: 'cam05', code: 'CAM 05', name: '4층 복도', img: 'assets/img/cctv/corridor_4f.jpg' },
    { id: 'cam06', code: 'CAM 06', name: '음악실', img: 'assets/img/cctv/music.jpg' },
    { id: 'cam07', code: 'CAM 07', name: '과학실', img: 'assets/img/cctv/science.jpg' },
    { id: 'cam08', code: 'CAM 08', name: '체육관', img: 'assets/img/cctv/gym.jpg' },
    { id: 'cam09', code: 'CAM 09', name: '운동장', img: 'assets/img/cctv/playground.jpg' },
    { id: 'cam10', code: 'CAM 10', name: '계단', img: 'assets/img/cctv/stairs.jpg' },
    { id: 'cam11', code: 'CAM 11', name: '지하 창고', img: 'assets/img/cctv/basement.jpg' },
    { id: 'cam12', code: 'CAM 12', name: '후문', img: 'assets/img/cctv/backgate.jpg' }
  ];

  let currentCam = 'cam01';
  let powerOn = true;
  let activeAnomalies = {}; // camId -> anomalyObj
  let resolvedIds = new Set();
  let missedIds = new Set();
  let lockedCams = new Set();
  let onResolveCb = null;
  let onPowerOffCb = null;
  let clockInterval = null;
  let currentDateStr = '2003-11-03';
  let currentHourMin = '22:00';

  const $ = s => document.querySelector(s);

  function svgFallback(cam) {
    if (cam.id === 'cam09') {
      // CAM 09: 운동장 (축구 골대, 국기 게양대, 본관 건물 실루엣, 트랙, 빗줄기)
      return `<svg viewBox="0 0 640 360" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="xMidYMid slice">
        <defs>
          <radialGradient id="fg09" cx="50%" cy="35%" r="75%">
            <stop offset="0%" stop-color="#1e3829"/><stop offset="60%" stop-color="#0b1711"/><stop offset="100%" stop-color="#030705"/>
          </radialGradient>
        </defs>
        <rect width="640" height="360" fill="url(#fg09)"/>
        <!-- 밤하늘 및 구름 -->
        <rect width="640" height="175" fill="#07100b" opacity=".75"/>
        <!-- 본관 건물 실루엣 -->
        <rect x="60" y="92" width="520" height="84" fill="#0e1c14" stroke="#223d2e" stroke-width="1.5"/>
        <rect x="295" y="74" width="50" height="18" fill="#0e1c14" stroke="#223d2e"/>
        <!-- 교실 창문 그리드 -->
        <g fill="#152b1f" stroke="#254735" stroke-width="1">
          <rect x="85" y="106" width="28" height="16"/><rect x="125" y="106" width="28" height="16"/><rect x="165" y="106" width="28" height="16"/>
          <rect x="205" y="106" width="28" height="16"/><rect x="245" y="106" width="28" height="16"/>
          <rect x="365" y="106" width="28" height="16"/><rect x="405" y="106" width="28" height="16"/><rect x="445" y="106" width="28" height="16"/>
          <rect x="485" y="106" width="28" height="16"/><rect x="525" y="106" width="28" height="16"/>
          <rect x="85" y="136" width="28" height="16"/><rect x="125" y="136" width="28" height="16"/><rect x="165" y="136" width="28" height="16"/>
          <rect x="205" y="136" width="28" height="16" fill="#2c5940"/><rect x="245" y="136" width="28" height="16"/>
          <rect x="365" y="136" width="28" height="16"/><rect x="405" y="136" width="28" height="16"/><rect x="445" y="136" width="28" height="16"/>
          <rect x="485" y="136" width="28" height="16"/><rect x="525" y="136" width="28" height="16"/>
        </g>
        <!-- 구령대 & 국기 게양대 -->
        <rect x="280" y="160" width="80" height="18" fill="#13261c" stroke="#2a4d3a"/>
        <line x1="320" y1="30" x2="320" y2="160" stroke="#3c6e52" stroke-width="2.5"/>
        <polygon points="320,34 348,40 320,48" fill="#274a37"/>
        <!-- 운동장 트랙 원근 -->
        <ellipse cx="320" cy="310" rx="340" ry="110" fill="none" stroke="#1e3a2b" stroke-width="18"/>
        <ellipse cx="320" cy="310" rx="340" ry="110" fill="none" stroke="#2b543e" stroke-width="1.5" stroke-dasharray="10 8"/>
        <!-- 좌측 축구 골대 -->
        <path d="M90 250 L90 198 L175 198 L175 250" fill="none" stroke="#477a5e" stroke-width="3"/>
        <path d="M90 198 L72 212 L72 256 L90 250 M175 198 L158 212 L158 256 L175 250 M72 212 L158 212" fill="none" stroke="#2f5741" stroke-width="1.2"/>
        <!-- 가로등 불빛 -->
        <circle cx="560" cy="65" r="42" fill="#4ade80" opacity=".08"/>
        <circle cx="560" cy="65" r="6" fill="#a7f3d0" opacity=".65"/>
        <line x1="560" y1="65" x2="560" y2="215" stroke="#2c4f3b" stroke-width="3"/>
      </svg>`;
    }
    if (cam.id === 'cam11') {
      // CAM 11: 지하 창고 (콘크리트 기둥, 천장 배관, 쌓아둔 낡은 책걸상, 철망 문, 알전구)
      return `<svg viewBox="0 0 640 360" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="xMidYMid slice">
        <defs>
          <radialGradient id="fg11" cx="50%" cy="22%" r="72%">
            <stop offset="0%" stop-color="#223b2d"/><stop offset="55%" stop-color="#0b1510"/><stop offset="100%" stop-color="#030605"/>
          </radialGradient>
        </defs>
        <rect width="640" height="360" fill="url(#fg11)"/>
        <!-- 원근 벽/바닥/천장 -->
        <polygon points="0,0 175,92 175,260 0,360" fill="#0c1712" stroke="#1b3025" stroke-width="1.5"/>
        <polygon points="640,0 465,92 465,260 640,360" fill="#0b1510" stroke="#1b3025" stroke-width="1.5"/>
        <rect x="175" y="92" width="290" height="168" fill="#08100c" stroke="#1f382b" stroke-width="1.5"/>
        <!-- 천장 보일러 배관 -->
        <line x1="0" y1="32" x2="640" y2="32" stroke="#254233" stroke-width="8"/>
        <line x1="0" y1="48" x2="640" y2="48" stroke="#1a3025" stroke-width="5"/>
        <line x1="200" y1="32" x2="200" y2="92" stroke="#213b2d" stroke-width="4"/>
        <line x1="440" y1="32" x2="440" y2="92" stroke="#213b2d" stroke-width="4"/>
        <!-- 안쪽 철제 창고 문 -->
        <rect x="275" y="118" width="90" height="142" fill="#050a07" stroke="#2d523e" stroke-width="2.5"/>
        <line x1="275" y1="154" x2="365" y2="154" stroke="#213d2e" stroke-width="1.5"/>
        <line x1="275" y1="190" x2="365" y2="190" stroke="#213d2e" stroke-width="1.5"/>
        <line x1="275" y1="226" x2="365" y2="226" stroke="#213d2e" stroke-width="1.5"/>
        <circle cx="352" cy="192" r="3" fill="#4ade80" opacity=".5"/>
        <!-- 쌓아둔 폐기 책걸상 실루엣 (좌) -->
        <g fill="#122119" stroke="#284737" stroke-width="1.5">
          <rect x="42" y="210" width="84" height="10"/><line x1="50" y1="220" x2="50" y2="286"/><line x1="118" y1="220" x2="118" y2="286"/>
          <rect x="58" y="168" width="76" height="9" transform="rotate(-6 96 172)"/>
          <line x1="66" y1="178" x2="62" y2="212"/><line x1="126" y1="174" x2="122" y2="210"/>
          <rect x="135" y="228" width="60" height="48" fill="#0e1b14"/>
        </g>
        <!-- 보일러 탱크 & 캐비닛 (우) -->
        <rect x="492" y="138" width="82" height="146" fill="#101f17" stroke="#294a38" stroke-width="1.5"/>
        <line x1="533" y1="138" x2="533" y2="284" stroke="#213b2d" stroke-width="1.5"/>
        <rect x="442" y="215" width="42" height="58" fill="#0d1812" stroke="#234030"/>
        <!-- 천장 알전구 & 희미한 빛 -->
        <line x1="320" y1="0" x2="320" y2="68" stroke="#2e5440" stroke-width="2"/>
        <circle cx="320" cy="72" r="5" fill="#bbf7d0" opacity=".7"/>
        <circle cx="320" cy="72" r="56" fill="#4ade80" opacity=".06"/>
      </svg>`;
    }
    const label = cam.code + ' ' + cam.name;
    return `<svg viewBox="0 0 640 360" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="xMidYMid slice">
      <rect width="640" height="360" fill="#09120e"/>
      <text x="320" y="190" text-anchor="middle" fill="#2c5940" font-family="monospace" font-size="18">${label}</text>
    </svg>`;
  }

  function anomalyOverlayHTML(anom) {
    if (!anom) return '';
    if (anom.visual === 'figure') {
      return `<div class="cctv-ghost-wrap">
        <svg class="cctv-ghost-svg" viewBox="0 0 240 220" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <filter id="ghostBlur" x="-20%" y="-20%" width="140%" height="140%">
              <feGaussianBlur stdDeviation="1.6"/>
            </filter>
            <linearGradient id="ghostFade" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stop-color="#050806" stop-opacity="0.92"/>
              <stop offset="68%" stop-color="#060a08" stop-opacity="0.78"/>
              <stop offset="100%" stop-color="#060a08" stop-opacity="0"/>
            </linearGradient>
          </defs>
          <!-- 바닥 그림자 -->
          <ellipse cx="120" cy="204" rx="44" ry="8" fill="#020403" opacity="0.55" filter="url(#ghostBlur)"/>
          <!-- 비틀린 고개 · 긴 머리카락 · 구부정한 교복 실루엣 -->
          <g filter="url(#ghostBlur)">
            <path d="M104 42 C96 48 92 66 95 86 L99 88 C99 74 102 62 108 56 Z" fill="url(#ghostFade)"/>
            <path d="M134 40 C143 48 147 68 143 92 L138 92 C140 74 137 60 130 54 Z" fill="url(#ghostFade)"/>
            <!-- 머리 (약간 왼쪽으로 꺾인 각도) -->
            <ellipse cx="118" cy="48" rx="14" ry="17" transform="rotate(-11 118 48)" fill="#050807"/>
            <!-- 흐트러진 앞머리/머리카락 가닥 -->
            <path d="M104 46 Q102 68 97 96 M110 38 Q106 62 103 88 M128 38 Q134 64 139 94 M133 48 Q138 72 142 102" stroke="#040705" stroke-width="2.4" fill="none" stroke-linecap="round"/>
            <!-- 목 & 구부정한 어깨 · 축 늘어진 팔 · 치마/외투 밑단 -->
            <path d="M112 63 L124 63 L127 74 L145 84 C153 96 154 132 150 158 L143 156 C144 134 143 112 138 98 L139 148 L145 202 L93 202 L99 148 L100 98 C94 114 93 136 94 158 L87 159 C84 132 86 96 94 84 L110 74 Z" fill="url(#ghostFade)"/>
          </g>
          <!-- 어둠 속 희미한 안광 -->
          <g opacity="0.48" filter="url(#ghostBlur)">
            <ellipse cx="112" cy="47" rx="1.5" ry="1.0" fill="#bbf7d0"/>
            <ellipse cx="122" cy="45" rx="1.5" ry="1.0" fill="#bbf7d0"/>
          </g>
        </svg>
      </div>`;
    }
    if (anom.visual === 'dutyroom') {
      return `<div style="position:absolute;inset:0;background:radial-gradient(circle, rgba(184,41,47,.25), rgba(0,0,0,.78));display:flex;flex-direction:column;align-items:center;justify-content:center;color:#fca5a5;font-family:monospace;font-size:13px;">
        <div>[경고] 당직실 내부가 비춰지고 있습니다</div>
        <div style="font-size:11px;opacity:.8;margin-top:4px">즉시 모니터 전원을 끄십시오</div>
      </div>`;
    }
    if (anom.visual === 'stairs') {
      return `<div style="position:absolute;bottom:18%;left:50%;transform:translateX(-50%);background:rgba(153,27,27,.8);color:#fff;padding:3px 9px;font-family:monospace;font-size:11px;border:1px solid #f87171;">계단 수 불일치: 13단 감지</div>`;
    }
    return `<div style="position:absolute;inset:0;background:radial-gradient(circle, rgba(74,222,128,.14), transparent 70%);"></div>`;
  }

  function init(callbacks = {}) {
    onResolveCb = callbacks.onResolve || null;
    onPowerOffCb = callbacks.onPowerOff || null;

    const chBox = $('#cctv-channels');
    if (chBox && !chBox.children.length) {
      CHANNELS.forEach(c => {
        const b = document.createElement('button');
        b.className = 'cam-btn';
        b.dataset.cam = c.id;
        b.textContent = c.code;
        b.title = c.name;
        b.addEventListener('click', () => selectCam(c.id));
        chBox.appendChild(b);
      });
    }

    $('#btn-cctv-record')?.addEventListener('click', recordCurrentAnomaly);
    $('#btn-cctv-power')?.addEventListener('click', togglePower);
    $('#btn-cctv-lock')?.addEventListener('click', lockCurrentCam);
    $('#btn-cctv-map')?.addEventListener('click', openMapModal);

    clearInterval(clockInterval);
    clockInterval = setInterval(updateTimestamp, 1000);
  }

  function resetForDay(dateStr, timeStr) {
    currentDateStr = dateStr || '2003-11-03';
    currentHourMin = timeStr || '22:00';
    powerOn = true;
    activeAnomalies = {};
    resolvedIds = new Set();
    missedIds = new Set();
    lockedCams = new Set();
    currentCam = 'cam01';
    const log = $('#cctv-log');
    if (log) log.innerHTML = '<div>[SYSTEM] 12채널 CCTV 감시 가동 중...</div>';
    render();
  }

  function setTime(dateStr, timeStr) {
    if (dateStr) currentDateStr = dateStr;
    if (timeStr) currentHourMin = timeStr;
    updateTimestamp();
  }

  function updateTimestamp() {
    const ts = $('#cctv-timestamp');
    if (!ts) return;
    const anom = activeAnomalies[currentCam];
    if (anom && anom.wrongTime) {
      ts.textContent = `1993-11-03 02:13:00`;
      ts.style.color = '#f87171';
    } else {
      const sec = String(new Date().getSeconds()).padStart(2, '0');
      ts.textContent = `${currentDateStr} ${currentHourMin}:${sec}`;
      ts.style.color = '';
    }
  }

  function selectCam(camId) {
    Sound.resume();
    Sound.cctvSwitch();
    currentCam = camId;
    render();
  }

  function togglePower() {
    Sound.resume();
    Sound.cctvSwitch();
    powerOn = !powerOn;
    const offEl = $('#cctv-off-overlay');
    if (offEl) offEl.hidden = powerOn;

    // 당직실 내부 CCTV 이상현상 대응
    if (!powerOn) {
      Object.keys(activeAnomalies).forEach(cid => {
        const a = activeAnomalies[cid];
        if (a && a.counter === 'poweroff') {
          resolveAnomaly(cid, '모니터 전원을 즉시 차단하여 시선을 끊었다.');
          if (onPowerOffCb) onPowerOffCb(a);
        }
      });
    }
    render();
  }

  function triggerAnomaly(anom) {
    if (!anom || !anom.cam) return;
    activeAnomalies[anom.cam] = anom;
    addLog(`⚠ [${anom.cam.toUpperCase()}] 이상 신호 감지: ${anom.hint || '화면 확인 필요'}`);
    updateBadges();
    render();
  }

  function resolveAnomaly(camId, msg) {
    const a = activeAnomalies[camId];
    if (!a) return;
    delete activeAnomalies[camId];
    resolvedIds.add(a.id);
    addLog(`✓ [${camId.toUpperCase()}] 대응 완료 — ${msg}`);
    updateBadges();
    render();
    if (onResolveCb) onResolveCb(a);
  }

  function recordCurrentAnomaly() {
    Sound.resume();
    if (!powerOn) { addLog('모니터 전원이 꺼져 있어 기록할 수 없습니다.'); return; }
    const a = activeAnomalies[currentCam];
    if (!a) {
      Sound.click();
      addLog(`[${currentCam.toUpperCase()}] 특이사항 없음.`);
      return;
    }
    if (a.counter === 'poweroff') {
      Sound.wrong();
      addLog(`⚠ 수칙 위반! 당직실 내부가 보일 때는 기록하지 말고 즉시 모니터를 꺼야 합니다!`);
      return;
    }
    Sound.good();
    resolveAnomaly(currentCam, `이상현상(${a.title})을 당직일지에 기록했다.`);
  }

  function lockCurrentCam() {
    Sound.resume();
    Sound.cardClack();
    lockedCams.add(currentCam);
    const a = activeAnomalies[currentCam];
    if (a && a.counter === 'lock') {
      Sound.good();
      resolveAnomaly(currentCam, `해당 구역 방화 셔터를 잠갔다.`);
    } else {
      addLog(`🔒 [${currentCam.toUpperCase()}] 구역 셔터 잠금 상태 전환.`);
    }
  }

  function addLog(txt) {
    const log = $('#cctv-log');
    if (!log) return;
    const d = document.createElement('div');
    d.textContent = txt;
    log.prepend(d);
  }

  function updateBadges() {
    const count = Object.keys(activeAnomalies).length;
    const badge = $('#badge-cctv');
    if (badge) {
      badge.hidden = count === 0;
      badge.textContent = String(count);
    }
  }

  function render() {
    const cam = CHANNELS.find(c => c.id === currentCam) || CHANNELS[0];
    const anom = activeAnomalies[currentCam];

    const lbl = $('#cctv-cam-label');
    if (lbl) lbl.textContent = anom && anom.overrideLabel ? anom.overrideLabel : `${cam.code} : ${cam.name}`;

    const st = $('#cctv-status');
    if (st) {
      st.textContent = anom ? 'ANOMALY DETECTED' : (lockedCams.has(currentCam) ? 'LOCKED' : 'NORMAL');
      st.style.color = anom ? '#f87171' : '#4ade80';
    }

    const wrap = $('#cctv-img-wrap');
    if (wrap) {
      if (cam.img) {
        const fx = {
          cam03: 'transform:scaleX(-1) scale(1.06);filter:grayscale(.8) sepia(.2) hue-rotate(90deg) contrast(1.3) brightness(.84);',
          cam04: 'transform:scale(1.12);transform-origin:60% 45%;filter:grayscale(.85) sepia(.25) hue-rotate(80deg) contrast(1.38) brightness(.75);',
          cam05: 'transform:scaleX(-1) scale(1.15);transform-origin:35% 50%;filter:grayscale(.9) hue-rotate(110deg) contrast(1.45) brightness(.68);',
          cam12: 'transform:scaleX(-1) scale(1.08);filter:grayscale(.82) sepia(.22) hue-rotate(85deg) contrast(1.32) brightness(.78);'
        }[cam.id] || '';
        wrap.innerHTML = `<img src="${cam.img}" alt="${cam.name}" style="${fx}" onerror="this.style.display='none'">`;
      } else {
        wrap.innerHTML = svgFallback(cam);
      }
    }

    const aLayer = $('#cctv-anomaly-layer');
    if (aLayer) aLayer.innerHTML = anomalyOverlayHTML(anom);

    const offEl = $('#cctv-off-overlay');
    if (offEl) offEl.hidden = powerOn;

    document.querySelectorAll('.cam-btn').forEach(b => {
      const cid = b.dataset.cam;
      b.classList.toggle('active', cid === currentCam);
      b.classList.toggle('has-alert', !!activeAnomalies[cid]);
    });
    updateTimestamp();
    updateBadges();
  }

  function openMapModal() {
    if (!window.openGameModal) return;
    window.openGameModal(`<h2>🗺 세화고등학교 야간 배치도 (2003)</h2>
      <p style="font-size:.85rem;opacity:.75">본교 본관은 <b>지상 4층, 지하 1층</b> 구조입니다. 5층은 존재하지 않습니다.</p>
      <div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;font-size:.84rem;background:rgba(0,0,0,.06);padding:12px;border-radius:4px;">
        <div><b>4층</b>: CAM 05 (4층 복도) · 미술실</div>
        <div><b>3층</b>: CAM 04 (3층 복도) · 3학년 교실</div>
        <div><b>2층</b>: CAM 03 (2층 복도) · CAM 06 (음악실) · CAM 07 (과학실)</div>
        <div><b>1층</b>: CAM 02 (1층 복도) · 당직실 · 교무실(201) · 보건실(108)</div>
        <div><b>외부</b>: CAM 01 (정문) · CAM 08 (체육관) · CAM 09 (운동장) · CAM 12 (후문)</div>
        <div><b>지하/계단</b>: CAM 10 (중앙 계단 12단) · CAM 11 (지하 창고)</div>
      </div>`);
  }

  function getActiveCount() { return Object.keys(activeAnomalies).length; }
  function getResolvedCount() { return resolvedIds.size; }
  function getChannelInfo(camId) { return CHANNELS.find(c => c.id === camId); }

  return {
    init, resetForDay, setTime, selectCam, togglePower,
    triggerAnomaly, recordCurrentAnomaly, getActiveCount, getResolvedCount,
    getChannelInfo, CHANNELS
  };
})();
