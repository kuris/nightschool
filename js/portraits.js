/* =========================================================
 *  절차적 SVG 초상화 폴백 — 2003 한국 고등학교 학생 및 교직원
 *  실제 이미지(assets/img/portraits/) 로딩 실패 시 또는 미생성 시 자동 폴백
 * ========================================================= */
window.Portraits = (() => {
  function shade(hex, amt) {
    const n = parseInt(hex.slice(1), 16);
    const r = (n >> 16) & 255, g = (n >> 8) & 255, b = n & 255;
    const f = v => Math.max(0, Math.min(255, Math.round(amt < 0 ? v * (1 + amt) : v + (255 - v) * amt)));
    return '#' + [f(r), f(g), f(b)].map(v => v.toString(16).padStart(2, '0')).join('');
  }

  function hairLayer(style, hair, gender) {
    const back = [], front = [];
    if (style === 'bob') {
      back.push(`<path d="M60 100 C54 140 58 168 68 182 L132 182 C142 168 146 140 140 100Z" fill="${hair}"/>`);
      front.push(`<path d="M64 106 C62 62 84 54 100 54 C116 54 138 62 136 106 C130 82 118 74 100 76 C82 74 70 82 64 106Z" fill="${hair}"/>`);
    } else if (style === 'long') {
      back.push(`<path d="M56 96 C48 150 48 198 44 240 L156 240 C152 198 152 150 144 96Z" fill="${hair}"/>`);
      front.push(`<path d="M65 106 C62 60 85 53 100 53 C115 53 138 60 135 106 C128 80 116 74 100 76 C84 74 72 80 65 106Z" fill="${hair}"/>`);
    } else if (style === 'ponytail') {
      back.push(`<path d="M126 95 Q150 130 144 185" stroke="${hair}" stroke-width="14" fill="none" stroke-linecap="round"/>`);
      front.push(`<path d="M65 104 C62 62 84 54 100 54 C116 54 138 62 135 104 C128 80 116 74 100 75 C84 74 72 80 65 104Z" fill="${hair}"/>`);
    } else if (style === 'cap') {
      front.push(`<path d="M68 96 C66 60 86 52 100 52 C114 52 134 60 132 96Z" fill="#243038"/>`);
      front.push(`<path d="M62 88 Q100 76 138 88 L146 95 Q100 84 58 95Z" fill="#182026"/>`);
    } else {
      // 2003 남학생/교사 단발/스포츠머리
      front.push(`<path d="M66 102 C64 60 84 52 100 52 C116 52 136 60 134 102 C128 80 116 74 100 74 C84 74 72 80 66 102Z" fill="${hair}"/>`);
      if (gender === 'm') {
        front.push(`<path d="M74 74 L82 86 L92 74 L102 86 L112 74 L124 85" stroke="${hair}" stroke-width="4" fill="none" stroke-linecap="round"/>`);
      }
    }
    return { back: back.join(''), front: front.join('') };
  }

  function bodyLayer(L, form) {
    const parts = [];
    const role = L.role || 'student';
    const jacket = L.cloth || (role === 'nurse' ? '#eceff1' : role === 'teacher' ? '#2c3539' : role === 'janitor' ? '#334155' : '#1b263b');
    const shirt = L.shirt || '#f1f5f9';
    const tie = L.tie || (L.gender === 'f' ? '#7f1d1d' : '#1e3a8a');

    if (form === 'ghost' || form === 'wonhon') {
      parts.push(`<path d="M18 240 C24 190 54 168 100 164 C146 168 176 190 182 240Z" fill="#cbd5e1"/>`);
      parts.push(`<path d="M84 166 L100 206 L116 166Z" fill="#94a3b8"/>`);
      return parts.join('');
    }

    parts.push(`<path d="M18 240 C22 192 52 168 100 165 C148 168 178 192 182 240Z" fill="${jacket}"/>`);
    parts.push(`<path d="M82 166 L100 208 L118 166Z" fill="${shirt}"/>`);
    if (role === 'student') {
      if (L.gender === 'f') {
        parts.push(`<path d="M88 176 L100 184 L112 176 L108 192 L100 186 L92 192Z" fill="${tie}"/>`);
      } else {
        parts.push(`<path d="M97 174 L103 174 L105 206 L100 212 L95 206Z" fill="${tie}"/>`);
      }
      // 2003 학교 명찰
      parts.push(`<rect x="122" y="194" width="22" height="9" rx="1.5" fill="#f8fafc" stroke="#475569" stroke-width="1"/>`);
    } else if (role === 'nurse') {
      parts.push(`<path d="M76 166 L86 240 M124 166 L114 240" stroke="#cbd5e1" stroke-width="3" fill="none"/>`);
    }
    return parts.join('');
  }

  function eyesLayer(expr, form) {
    const ink = '#141716';
    if (form === 'ghost' || form === 'wonhon') {
      return `<ellipse cx="85" cy="105" rx="6.5" ry="5" fill="#090b0a"/>
        <ellipse cx="115" cy="105" rx="6.5" ry="5" fill="#090b0a"/>
        <circle cx="85" cy="105" r="1.3" fill="#e2e8f0"/>
        <circle cx="115" cy="105" r="1.3" fill="#e2e8f0"/>
        <path d="M84 111 C82 124 86 135 83 148" stroke="#881337" stroke-width="2.2" fill="none"/>
        <path d="M116 111 C118 124 114 135 117 148" stroke="#881337" stroke-width="2.2" fill="none"/>`;
    }
    if (form === 'anomaly') {
      return `<circle cx="85" cy="105" r="5" fill="#111"/><circle cx="115" cy="105" r="5" fill="#111"/>
        <circle cx="85" cy="105" r="1.8" fill="#4ade80"/><circle cx="115" cy="105" r="1.8" fill="#4ade80"/>
        <path d="M76 96 L93 99 M107 99 L124 96" stroke="#111" stroke-width="2.5"/>`;
    }
    if (expr === 'sad') {
      return `<ellipse cx="85" cy="105" rx="3.4" ry="2.6" fill="${ink}"/><ellipse cx="115" cy="105" rx="3.4" ry="2.6" fill="${ink}"/>
        <path d="M77 97 Q85 96 92 92 M108 92 Q115 96 123 97" stroke="#222" stroke-width="2.2" fill="none"/>`;
    }
    if (expr === 'shifty') {
      return `<ellipse cx="87" cy="105" rx="3.4" ry="2.6" fill="${ink}"/><ellipse cx="117" cy="105" rx="3.4" ry="2.6" fill="${ink}"/>
        <path d="M77 95 L93 98 M107 98 L123 95" stroke="#222" stroke-width="2.4" fill="none"/>`;
    }
    return `<ellipse cx="85" cy="105" rx="3.6" ry="2.8" fill="${ink}"/><ellipse cx="115" cy="105" rx="3.6" ry="2.8" fill="${ink}"/>
      <path d="M77 95 Q85 92 93 95 M107 95 Q115 92 123 95" stroke="#222" stroke-width="2.3" fill="none"/>`;
  }

  function render(look, form) {
    const L = Object.assign({
      skin: '#e6c5a8', hair: '#161618', style: 'short', gender: 'm',
      role: 'student', expr: 'calm', glasses: false
    }, look || {});

    let skin = L.skin;
    let style = L.style;
    if (form === 'ghost' || form === 'wonhon') {
      skin = '#cbd5e1';
      if (L.gender === 'f') style = 'long';
    } else if (form === 'anomaly') {
      skin = '#d1d5db';
    }

    const skinShade = shade(skin, -0.15);
    const hh = hairLayer(style, L.age === 'old' ? '#7a7d7b' : L.hair, L.gender);
    const P = [];

    if (form) {
      P.push(`<circle cx="100" cy="116" r="92" fill="${form === 'anomaly' ? '#4ade80' : '#94a3b8'}" opacity=".12"/>`);
    }
    P.push(hh.back);
    P.push(bodyLayer(L, form));
    P.push(`<path d="M87 128 L87 168 Q100 176 113 168 L113 128Z" fill="${skinShade}"/>`);
    P.push(`<ellipse cx="69" cy="107" rx="5" ry="9" fill="${skinShade}"/><ellipse cx="131" cy="107" rx="5" ry="9" fill="${skinShade}"/>`);
    P.push(`<ellipse cx="100" cy="103" rx="${L.gender === 'f' ? 30 : 32}" ry="37" fill="${skin}"/>`);
    P.push(eyesLayer(L.expr, form));
    P.push(`<path d="M100 106 Q97 116 100 119 Q103 119 105 117" stroke="${shade(skin, -0.28)}" stroke-width="1.8" fill="none"/>`);

    // 입
    if (form === 'anomaly') {
      P.push(`<path d="M88 122 Q100 133 112 122" stroke="#111" stroke-width="2.4" fill="none"/>`);
    } else if (L.expr === 'sad') {
      P.push(`<path d="M93 126 Q100 121 107 126" stroke="#7c473e" stroke-width="2" fill="none"/>`);
    } else {
      P.push(`<path d="M93 124 Q100 126 107 124" stroke="#7c473e" stroke-width="2" fill="none"/>`);
    }

    if (L.glasses) {
      P.push(`<rect x="74" y="98" width="21" height="14" rx="3" fill="none" stroke="#334155" stroke-width="2"/>`);
      P.push(`<rect x="105" y="98" width="21" height="14" rx="3" fill="none" stroke="#334155" stroke-width="2"/>`);
      P.push(`<line x1="95" y1="104" x2="105" y2="104" stroke="#334155" stroke-width="2"/>`);
    }

    P.push(hh.front);
    return `<svg viewBox="0 0 200 240" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="xMidYMax meet" aria-hidden="true">${P.join('')}</svg>`;
  }

  return { render };
})();
