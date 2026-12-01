/* =========================================================
 *  12채널 CCTV 감시 시스템 (CCTV) — 이상현상 감시 및 대응
 * ========================================================= */
window.CCTV = (() => {
  const CHANNELS = [
    { id: 'cam01', code: 'CAM 01', name: '학교 정문', img: 'assets/img/cctv/gate.jpg' },
    { id: 'cam02', code: 'CAM 02', name: '1층 복도', img: 'assets/img/cctv/corridor.jpg' },
    { id: 'cam03', code: 'CAM 03', name: '2층 복도', img: 'assets/img/cctv/corridor.jpg' },
    { id: 'cam04', code: 'CAM 04', name: '3층 복도', img: 'assets/img/cctv/corridor.jpg' },
    { id: 'cam05', code: 'CAM 05', name: '4층 복도', img: 'assets/img/cctv/corridor.jpg' },
    { id: 'cam06', code: 'CAM 06', name: '음악실', img: 'assets/img/cctv/music.jpg' },
    { id: 'cam07', code: 'CAM 07', name: '과학실', img: 'assets/img/cctv/science.jpg' },
    { id: 'cam08', code: 'CAM 08', name: '체육관', img: 'assets/img/cctv/gym.jpg' },
    { id: 'cam09', code: 'CAM 09', name: '운동장', img: null },
    { id: 'cam10', code: 'CAM 10', name: '계단', img: 'assets/img/cctv/stairs.jpg' },
    { id: 'cam11', code: 'CAM 11', name: '지하 창고', img: null },
    { id: 'cam12', code: 'CAM 12', name: '후문', img: 'assets/img/cctv/gate.jpg' }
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
    const label = cam.code + ' ' + cam.name;
    return `<svg viewBox="0 0 640 360" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="xMidYMid slice">
      <rect width="640" height="360" fill="#09120e"/>
      <polygon points="80,360 220,120 420,120 560,360" fill="#101d17" stroke="#1e3529" stroke-width="2"/>
      <rect x="220" y="60" width="200" height="120" fill="#070e0b" stroke="#1e3529" stroke-width="2"/>
      <line x1="0" y1="240" x2="640" y2="240" stroke="#15261e" stroke-dasharray="6 6"/>
      <text x="320" y="190" text-anchor="middle" fill="#2c5940" font-family="monospace" font-size="18">${label}</text>
    </svg>`;
  }

  function anomalyOverlayHTML(anom) {
    if (!anom) return '';
    if (anom.visual === 'figure') {
      return `<div style="position:absolute;inset:0;display:flex;align-items:center;justify-content:center;">
        <svg viewBox="0 0 200 120" style="width:48%;height:78%;opacity:.88">
          <ellipse cx="100" cy="34" rx="11" ry="13" fill="#030504"/>
          <path d="M84 50 Q100 44 116 50 L122 115 L78 115 Z" fill="#030504"/>
          <circle cx="96" cy="32" r="1.4" fill="#d1fae5"/><circle cx="104" cy="32" r="1.4" fill="#d1fae5"/>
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
        wrap.innerHTML = `<img src="${cam.img}" alt="${cam.name}" onerror="this.style.display='none'">`;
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
