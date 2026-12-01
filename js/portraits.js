/* =========================================================
 *  절차적 SVG 초상화 — 인간 모습 / 본모습(구미호·원혼·도깨비)
 *  viewBox 0 0 200 240, 머리 중심 (100, 102)
 * ========================================================= */
window.Portraits = (() => {
  let uid = 0;

  function shade(hex, amt) {
    const n = parseInt(hex.slice(1), 16);
    let r = (n >> 16) & 255, g = (n >> 8) & 255, b = n & 255;
    const f = v => Math.max(0, Math.min(255, Math.round(amt < 0 ? v * (1 + amt) : v + (255 - v) * amt)));
    return '#' + [f(r), f(g), f(b)].map(v => v.toString(16).padStart(2, '0')).join('');
  }

  /* ---------- 부위별 ---------- */
  const hairCap = (c) => `<path d="M69 102 C64 64 84 57 100 57 C116 57 136 64 131 102 C127 84 117 75 100 75 C83 75 73 84 69 102Z" fill="${c}"/>`;
  const mangeon = `<path d="M70 89 Q100 73 130 89" stroke="#111" stroke-width="5" fill="none"/>`;

  function hatAndHair(s, L, hair, P) {
    const back = [], front = [];
    switch (s) {
      case 'gat':
        front.push(hairCap(hair), mangeon,
          `<path d="M78 76 L81 33 Q100 27 119 33 L122 76Z" fill="#111114" fill-opacity=".9"/>`,
          `<path d="M84 40 Q100 36 116 40" stroke="#2c2c33" stroke-width="1" fill="none"/>`,
          `<ellipse cx="100" cy="76" rx="66" ry="11" fill="#0d0d10" fill-opacity=".78"/>`,
          `<ellipse cx="100" cy="76" rx="66" ry="11" fill="none" stroke="#2a2a30" stroke-width="1.2"/>`,
          `<path d="M70 82 Q68 140 100 152 Q132 140 130 82" stroke="#4a3520" stroke-width="1.6" stroke-dasharray="1.5 3.5" fill="none"/>`);
        break;
      case 'topknot':
        front.push(hairCap(hair), mangeon,
          `<ellipse cx="100" cy="54" rx="9" ry="11" fill="${hair}"/>`,
          `<path d="M92 50 L108 50" stroke="#c9b27a" stroke-width="2"/>`);
        break;
      case 'paeraengi':
        front.push(hairCap(hair), mangeon,
          `<path d="M76 74 Q78 40 100 38 Q122 40 124 74Z" fill="#a88349"/>`,
          `<path d="M82 60 Q100 54 118 60 M80 67 Q100 61 120 67 M85 50 Q100 45 115 50" stroke="#7c5f30" stroke-width="1" fill="none"/>`,
          `<ellipse cx="100" cy="74" rx="57" ry="10" fill="#b8925a"/>`,
          `<ellipse cx="100" cy="74" rx="57" ry="10" fill="none" stroke="#7c5f30" stroke-width="1"/>`,
          `<g fill="#f6f1e4"><circle cx="128" cy="60" r="6"/><circle cx="134" cy="66" r="5.5"/><circle cx="125" cy="67" r="5"/><circle cx="72" cy="60" r="6"/><circle cx="66" cy="66" r="5.5"/><circle cx="75" cy="67" r="5"/></g>`);
        break;
      case 'towel':
        front.push(hairCap(hair),
          `<ellipse cx="100" cy="56" rx="7" ry="8" fill="${hair}"/>`,
          `<path d="M68 86 Q100 70 132 86 L132 96 Q100 81 68 96Z" fill="#ece5d6"/>`,
          `<path d="M128 88 l12 -4 l-2 10 Z M128 92 l10 8 l-12 0Z" fill="#ddd4c1"/>`);
        break;
      case 'jjok':
      case 'daenggi':
      case 'jokduri': {
        if (s === 'daenggi') {
          back.push(`<path d="M74 112 Q60 160 68 214" stroke="${hair}" stroke-width="13" fill="none" stroke-linecap="round"/>`,
            `<path d="M66 150 l8 4 M65 165 l8 4 M65 180 l8 4 M66 195 l8 4" stroke="${shade(hair, 0.15)}" stroke-width="1.5"/>`,
            `<path d="M62 210 l14 0 l-3 26 l-4 -6 l-4 6Z" fill="#b8292f"/>`);
        } else {
          back.push(`<ellipse cx="100" cy="140" rx="17" ry="10" fill="${hair}"/>`,
            `<path d="M70 140 L130 140" stroke="#d8c48a" stroke-width="3" stroke-linecap="round"/>`);
        }
        front.push(`<path d="M69 108 C62 64 86 59 100 59 C114 59 138 64 131 108 C129 86 118 75 100 77 C82 75 71 86 69 108Z" fill="${hair}"/>`,
          `<path d="M100 60 L100 77" stroke="${shade(hair, 0.25)}" stroke-width="1.4"/>`,
          `<path d="M69 106 Q66 120 74 128 M131 106 Q134 120 126 128" stroke="${hair}" stroke-width="5" fill="none" stroke-linecap="round"/>`);
        if (s === 'jokduri') {
          front.push(`<path d="M84 64 L88 44 L112 44 L116 64Z" fill="#1d1a2b"/>`,
            `<path d="M88 44 L112 44" stroke="#d9b45a" stroke-width="2"/>`,
            `<circle cx="100" cy="52" r="3.5" fill="#d9b45a"/><circle cx="92" cy="56" r="2.2" fill="#38bdf8"/><circle cx="108" cy="56" r="2.2" fill="#b8292f"/>`,
            `<path d="M100 44 L100 34" stroke="#d9b45a" stroke-width="1.5"/><circle cx="100" cy="33" r="2.5" fill="#e88"/>`);
          back.push(`<path d="M128 120 Q150 170 140 236 L154 236 Q160 170 136 116Z" fill="#7a1c22"/>`);
        }
        break;
      }
      case 'headscarf':
        front.push(hairCap(hair),
          `<path d="M65 104 C58 60 84 50 100 50 C116 50 142 60 135 104 C131 82 118 69 100 69 C82 69 69 82 65 104Z" fill="#e6dfcf"/>`,
          `<path d="M76 80 Q100 66 124 80 M72 92 Q100 76 128 92" stroke="#cfc6b1" stroke-width="1.3" fill="none"/>`,
          `<ellipse cx="100" cy="50" rx="11" ry="6" fill="#ddd4bf"/>`);
        break;
      case 'hood':
        front.push(`<path d="M63 110 C56 56 86 49 100 49 C114 49 144 56 137 110 C133 84 119 72 100 72 C81 72 67 84 63 110Z" fill="#232325"/>`,
          `<path d="M69 113 Q100 121 131 113 L130 134 Q100 152 70 134Z" fill="#2b2a2c"/>`,
          `<path d="M74 120 Q100 128 126 120" stroke="#3a393c" stroke-width="1" fill="none"/>`,
          `<path d="M134 84 l16 6 l-6 4 l10 10 l-16 -6Z" fill="#232325"/>`);
        break;
      case 'hunter':
        front.push(hairCap(hair),
          `<path d="M66 88 Q66 42 100 40 Q134 42 134 88Z" fill="#3a2d22"/>`,
          `<path d="M61 90 Q100 73 139 90 L139 100 Q100 85 61 100Z" fill="#6b5236"/>`,
          `<path d="M66 92 l2 -5 M74 89 l2 -5 M82 87 l2 -5 M90 86 l2 -5 M98 85 l2 -5 M106 86 l2 -5 M114 87 l2 -5 M122 89 l2 -5 M130 91 l2 -5" stroke="#8b6c48" stroke-width="1.5"/>`,
          `<path d="M100 40 Q96 30 92 26 M100 40 Q104 30 110 27" stroke="#b8292f" stroke-width="3" fill="none" stroke-linecap="round"/>`);
        break;
      case 'ghost':
        back.push(`<path d="M66 96 C52 150 48 200 40 240 L160 240 C152 200 148 150 134 96Z" fill="${hair}"/>`);
        front.push(`<path d="M68 112 C60 62 86 57 100 57 C114 57 140 62 132 112 C128 86 116 74 100 76 C84 74 72 86 68 112Z" fill="${hair}"/>`,
          `<path d="M78 72 C66 110 72 160 62 210 L72 214 C80 160 76 120 88 80Z" fill="${hair}"/>`,
          `<path d="M120 72 C134 110 130 160 140 210 L130 214 C122 160 124 120 112 80Z" fill="${hair}"/>`,
          `<path d="M96 76 C90 96 92 110 86 124" stroke="${hair}" stroke-width="3" fill="none"/>`);
        break;
      case 'dokkaebi':
        front.push(`<path d="M64 104 L60 70 L72 80 L74 56 L86 70 L92 48 L100 66 L108 48 L114 70 L126 56 L128 80 L140 70 L136 104 C130 84 118 76 100 76 C82 76 70 84 64 104Z" fill="#1e1a17"/>`);
        break;
    }
    return { back: back.join(''), front: front.join('') };
  }

  function eyes(expr, L, P) {
    const ink = '#1b1512';
    const brow = L.hairBrow || (L.age === 'old' ? '#9a958c' : '#1b1512');
    switch (expr) {
      case 'sad':
        return `<ellipse cx="86" cy="105" rx="3.4" ry="2.6" fill="${ink}"/><ellipse cx="114" cy="105" rx="3.4" ry="2.6" fill="${ink}"/>
          <path d="M78 97 Q86 96 93 91 M107 91 Q114 96 122 97" stroke="${brow}" stroke-width="2.6" fill="none" stroke-linecap="round"/>`;
      case 'smile':
        return `<path d="M80 106 Q86 100 92 106 M108 106 Q114 100 120 106" stroke="${ink}" stroke-width="2.6" fill="none" stroke-linecap="round"/>
          <path d="M78 94 Q86 90 93 94 M107 94 Q114 90 122 94" stroke="${brow}" stroke-width="2.6" fill="none" stroke-linecap="round"/>`;
      case 'shifty':
        return `<path d="M79 104 Q86 100 93 104 Q86 107 79 104Z" fill="#f2ead8"/><path d="M107 104 Q114 100 121 104 Q114 107 107 104Z" fill="#f2ead8"/>
          <circle cx="90" cy="104" r="2.4" fill="${ink}"/><circle cx="118" cy="104" r="2.4" fill="${ink}"/>
          <path d="M77 96 L94 100 M106 100 L123 96" stroke="${brow}" stroke-width="3.2" stroke-linecap="round"/>`;
      case 'stern':
        return `<ellipse cx="86" cy="105" rx="3.6" ry="2.4" fill="${ink}"/><ellipse cx="114" cy="105" rx="3.6" ry="2.4" fill="${ink}"/>
          <path d="M76 94 L94 99 M106 99 L124 94" stroke="${brow}" stroke-width="3.6" stroke-linecap="round"/>`;
      case 'fox':
        return `<path d="M78 105 Q86 97 95 103 Q87 108 78 105Z" fill="#f5c542"/><path d="M105 103 Q114 97 122 105 Q113 108 105 103Z" fill="#f5c542"/>
          <ellipse cx="87" cy="104" rx="1.1" ry="3" fill="#111"/><ellipse cx="113" cy="104" rx="1.1" ry="3" fill="#111"/>
          <path d="M77 105 L72 101 M123 105 L128 101" stroke="#b8292f" stroke-width="2" stroke-linecap="round"/>
          <path d="M78 95 Q86 91 93 95 M107 95 Q114 91 122 95" stroke="#2a1c14" stroke-width="2" fill="none" stroke-linecap="round"/>`;
      case 'ghost':
        return `<ellipse cx="86" cy="105" rx="7.5" ry="6" fill="#4a5361" opacity=".55"/><ellipse cx="114" cy="105" rx="7.5" ry="6" fill="#4a5361" opacity=".55"/>
          <ellipse cx="86" cy="105" rx="5" ry="4.4" fill="#0a0a0c"/><ellipse cx="114" cy="105" rx="5" ry="4.4" fill="#0a0a0c"/>
          <circle cx="86" cy="105" r="1.2" fill="#e8e8e8"/><circle cx="114" cy="105" r="1.2" fill="#e8e8e8"/>
          <path d="M85 110 C83 122 88 132 84 148" stroke="#9c0f16" stroke-width="2.6" fill="none" stroke-linecap="round"/>
          <path d="M115 110 C117 120 113 134 117 152" stroke="#9c0f16" stroke-width="2.6" fill="none" stroke-linecap="round"/>
          <circle cx="84" cy="149" r="2" fill="#9c0f16"/><circle cx="117" cy="153" r="2" fill="#9c0f16"/>`;
      case 'dokkaebi':
        return `<circle cx="85" cy="104" r="8" fill="#f7e27a"/><circle cx="115" cy="104" r="8" fill="#f7e27a"/>
          <circle cx="86" cy="105" r="3.5" fill="#111"/><circle cx="114" cy="105" r="3.5" fill="#111"/>
          <path d="M73 92 L96 97 M104 97 L127 92" stroke="#1e1a17" stroke-width="6" stroke-linecap="round"/>`;
      default:
        return `<ellipse cx="86" cy="105" rx="3.6" ry="2.6" fill="${ink}"/><ellipse cx="114" cy="105" rx="3.6" ry="2.6" fill="${ink}"/>
          <path d="M78 96 Q86 92 93 95 M107 95 Q114 92 122 96" stroke="${brow}" stroke-width="2.6" fill="none" stroke-linecap="round"/>`;
    }
  }

  function mouth(expr, L) {
    const f = L.gender === 'f';
    switch (expr) {
      case 'smile': return f ? `<path d="M93 122 Q100 128 107 122 Q100 124 93 122Z" fill="#b8424a"/>` : `<path d="M90 121 Q100 129 110 121" stroke="#7d4234" stroke-width="2.4" fill="none" stroke-linecap="round"/>`;
      case 'sad': return f ? `<path d="M95 125 Q100 122 105 125 Q100 126 95 125Z" fill="#b0525a"/>` : `<path d="M92 126 Q100 120 108 126" stroke="#7d4234" stroke-width="2.2" fill="none" stroke-linecap="round"/>`;
      case 'stern': return `<path d="M91 124 L109 124" stroke="#6d3a2e" stroke-width="2.6" stroke-linecap="round"/>`;
      case 'shifty': return `<path d="M92 124 Q102 124 108 120" stroke="#6d3a2e" stroke-width="2.2" fill="none" stroke-linecap="round"/>`;
      case 'fox': return `<path d="M90 121 Q100 128 110 120" stroke="#9c1a22" stroke-width="2.2" fill="#b8292f" stroke-linecap="round"/><path d="M104 123 l2 5 l2 -5Z" fill="#fff"/>`;
      case 'ghost': return `<path d="M94 126 Q100 128 106 126" stroke="#5f6b78" stroke-width="2" fill="none"/><path d="M97 128 C96 134 98 138 96 144" stroke="#9c0f16" stroke-width="1.6" fill="none"/>`;
      case 'dokkaebi': return `<path d="M80 120 Q100 142 120 120 Z" fill="#3a0d0d"/><path d="M84 122 L116 122 L114 127 L86 127Z" fill="#fff8e0"/>
          <path d="M84 121 l4 -12 l4 12Z M108 121 l4 -12 l4 12Z" fill="#fff8e0"/>`;
      default: return f ? `<path d="M94 123 Q100 126 106 123 Q100 124.5 94 123Z" fill="#b8424a"/>` : `<path d="M92 123 Q100 126 108 123" stroke="#7d4234" stroke-width="2.2" fill="none" stroke-linecap="round"/>`;
    }
  }

  function beard(type, c) {
    switch (type) {
      case 'stubble': return `<path d="M72 112 C74 140 90 150 100 150 C110 150 126 140 128 112 C122 132 112 138 100 138 C88 138 78 132 72 112Z" fill="${c}" opacity=".28"/>`;
      case 'goatee': return `<path d="M88 117 Q100 112 112 117" stroke="${c}" stroke-width="2.4" fill="none"/><path d="M93 132 Q100 162 107 132 Q100 136 93 132Z" fill="${c}"/>`;
      case 'full': return `<path d="M69 108 C68 150 88 170 100 172 C112 170 132 150 131 108 C126 132 116 138 100 136 C84 138 74 132 69 108Z" fill="${c}"/>
          <path d="M86 118 Q100 110 114 118 Q100 116 86 118Z" fill="${c}"/>`;
      default: return '';
    }
  }

  function body(L, cloth, cloth2, skirt, form) {
    const parts = [];
    if (L.gender === 'f') {
      parts.push(`<rect x="22" y="212" width="156" height="30" fill="${skirt || cloth2}"/>`);
      parts.push(`<path d="M24 222 C28 190 56 170 100 166 C144 170 172 190 176 222 Q100 230 24 222Z" fill="${cloth}"/>`);
      parts.push(`<path d="M124 170 Q140 200 150 222" stroke="${shade(cloth, -0.12)}" stroke-width="18" fill="none" opacity=".5"/>`);
      parts.push(`<path d="M80 168 L104 206 M120 168 L98 204" stroke="#f6f2e6" stroke-width="5" fill="none"/>`);
      parts.push(`<path d="M102 204 q8 2 10 10 M102 204 q-2 18 6 34" stroke="${cloth2}" stroke-width="5" fill="none" stroke-linecap="round"/>`);
    } else {
      parts.push(`<path d="M16 240 C20 192 52 170 100 166 C148 170 180 192 184 240Z" fill="${cloth}"/>`);
      parts.push(`<path d="M140 176 Q164 196 172 240 L150 240 Q146 206 128 178Z" fill="${shade(cloth, -0.15)}" opacity=".6"/>`);
      parts.push(`<path d="M78 168 L104 214" stroke="${shade(cloth, -0.25)}" stroke-width="10"/><path d="M122 168 L98 212" stroke="${shade(cloth, -0.2)}" stroke-width="10"/>`);
      parts.push(`<path d="M80 168 L104 212 M120 168 L98 210" stroke="#f3eee0" stroke-width="4" fill="none"/>`);
      if (L.style === 'gat') parts.push(`<path d="M60 220 Q100 230 140 220" stroke="${cloth2}" stroke-width="5" fill="none"/>`);
    }
    if (form === 'wonhon') parts.push(`<path d="M94 196 q4 10 0 22 M110 200 q-3 8 1 16" stroke="#8c1016" stroke-width="2.4" fill="none" opacity=".8"/>`);
    return parts.join('');
  }

  function extrasBack(L, form) {
    const out = [];
    const ex = L.extras || [];
    if (ex.includes('bundle')) out.push(`<rect x="38" y="122" width="124" height="62" rx="16" fill="#8f7752"/><path d="M50 140 L150 140 M54 160 L146 160" stroke="#6e5a3c" stroke-width="2"/>`);
    if (ex.includes('musket')) out.push(`<path d="M150 240 L178 70" stroke="#4a2f1b" stroke-width="9" stroke-linecap="round"/><path d="M164 150 L182 46" stroke="#2a2a2e" stroke-width="4" stroke-linecap="round"/>`);
    if (form === 'dokkaebi') out.push(`<path d="M150 240 L176 120" stroke="#6b4423" stroke-width="16" stroke-linecap="round"/><path d="M170 140 L190 108" stroke="#6b4423" stroke-width="22" stroke-linecap="round"/><g fill="#d9b45a"><circle cx="176" cy="128" r="3"/><circle cx="184" cy="116" r="3"/><circle cx="172" cy="114" r="2.5"/></g>`);
    return out.join('');
  }
  function extrasFront(L) {
    const ex = L.extras || [];
    const out = [];
    if (ex.includes('bundle')) out.push(`<path d="M62 172 L76 240 M138 172 L124 240" stroke="#5e4a33" stroke-width="5"/>`);
    if (ex.includes('basket')) out.push(`<ellipse cx="48" cy="214" rx="36" ry="12" fill="#a07a42"/><path d="M12 214 Q16 240 48 240 Q80 240 84 214" fill="#8a6634"/>
        <path d="M18 222 L78 222 M22 230 L74 230" stroke="#6e4f24" stroke-width="1.5"/>
        <g fill="#f0e9d8"><ellipse cx="34" cy="208" rx="9" ry="5"/><ellipse cx="50" cy="206" rx="9" ry="5"/><ellipse cx="64" cy="209" rx="8" ry="5"/></g>
        <g fill="#c99a5b"><ellipse cx="42" cy="203" rx="7" ry="4"/></g>`);
    return out.join('');
  }

  function tails(id) {
    let s = `<defs><linearGradient id="tail${id}" x1="0" y1="1" x2="0" y2="0"><stop offset="0" stop-color="#e3a758"/><stop offset=".6" stop-color="#f6e2b8"/><stop offset="1" stop-color="#ffffff"/></linearGradient></defs><g opacity=".95">`;
    for (let i = 0; i < 9; i++) {
      const a = -78 + i * 19.5;
      s += `<g transform="translate(100 210) rotate(${a})"><path d="M0 0 C-22 -40 -26 -96 -4 -150 C6 -120 26 -60 0 0Z" fill="url(#tail${id})" stroke="#c9873a" stroke-width="1"/></g>`;
    }
    return s + '</g>';
  }

  /* ---------- 메인 렌더 ---------- */
  function render(look, form) {
    const id = ++uid;
    const L = Object.assign({ skin: '#e8c39e', hair: '#1b1714', cloth: '#d9d2c3', cloth2: '#8b2b2b', style: 'topknot', gender: 'm', age: 'adult', beard: null, expr: 'calm', extras: [] }, look);
    let skin = L.skin, hair = L.hair, style = L.style, cloth = L.cloth, cloth2 = L.cloth2, skirt = L.skirt, expr = L.expr;
    if (L.age === 'old' && !look.hair) hair = '#8f8b84';
    if (form === 'wonhon') { skin = '#dbe4e8'; style = 'ghost'; hair = '#0a0a0c'; cloth = '#f1f1ec'; skirt = '#e2e6e4'; expr = 'ghost'; }
    if (form === 'dokkaebi') { skin = '#c4473b'; style = 'dokkaebi'; expr = 'dokkaebi'; }
    if (form === 'gumiho') { expr = 'fox'; }
    const skinShade = shade(skin, -0.14);
    const hh = hatAndHair(style, L, hair);
    const P = [];

    // 오라
    if (form === 'gumiho') P.push(`<circle cx="100" cy="120" r="96" fill="#fff4d6" opacity=".12"/>`, tails(id));
    if (form === 'wonhon') P.push(`<circle cx="100" cy="120" r="96" fill="#9fc6dc" opacity=".14"/>`);
    if (form === 'dokkaebi') P.push(`<circle cx="100" cy="120" r="96" fill="#38bdf8" opacity=".12"/>`);

    P.push(extrasBack(L, form));
    P.push(hh.back);
    P.push(body(L, cloth, cloth2, skirt, form));
    // 목, 귀, 얼굴
    P.push(`<path d="M86 128 L86 170 Q100 178 114 170 L114 128Z" fill="${skinShade}"/>`);
    P.push(`<ellipse cx="69" cy="107" rx="5" ry="9" fill="${skinShade}"/><ellipse cx="131" cy="107" rx="5" ry="9" fill="${skinShade}"/>`);
    const rx = L.gender === 'f' ? 30 : (form === 'dokkaebi' ? 35 : 32);
    P.push(`<ellipse cx="100" cy="103" rx="${rx}" ry="${L.gender === 'f' ? 36 : 38}" fill="${skin}"/>`);
    P.push(`<path d="M${100 + rx - 6} 90 Q${100 + rx} 110 ${100 + rx - 10} 128" stroke="${skinShade}" stroke-width="6" fill="none" opacity=".5"/>`);
    // 볼터치 / 연지곤지
    if (L.gender === 'f' && form !== 'wonhon') P.push(`<circle cx="82" cy="116" r="6" fill="#e07a7a" opacity=".22"/><circle cx="118" cy="116" r="6" fill="#e07a7a" opacity=".22"/>`);
    if (L.bride && form !== 'wonhon') P.push(`<circle cx="82" cy="116" r="4.5" fill="#c4262e"/><circle cx="118" cy="116" r="4.5" fill="#c4262e"/><circle cx="100" cy="88" r="2.8" fill="#c4262e"/>`);
    // 주름
    if (L.age === 'old') P.push(`<path d="M86 84 Q100 80 114 84 M88 89 Q100 86 112 89" stroke="${shade(skin, -0.25)}" stroke-width="1.2" fill="none"/><path d="M90 114 Q86 122 90 128 M110 114 Q114 122 110 128" stroke="${shade(skin, -0.25)}" stroke-width="1.3" fill="none"/>`);
    P.push(eyes(expr, L));
    P.push(`<path d="M100 106 Q96 116 99 119 Q102 120 105 118" stroke="${shade(skin, -0.3)}" stroke-width="1.8" fill="none" stroke-linecap="round"/>`);
    if (form === 'dokkaebi') P.push(`<ellipse cx="100" cy="116" rx="7" ry="5" fill="${shade(skin, -0.2)}"/>`);
    if (L.beard && form !== 'wonhon') P.push(beard(L.beard, L.age === 'old' ? '#bdb8ae' : '#1b1512'));
    if (!(style === 'hood' && form !== 'wonhon' && form !== 'dokkaebi')) P.push(mouth(expr, L));
    if (L.scar) P.push(`<path d="M112 90 L124 112" stroke="#8b3a34" stroke-width="2.2" stroke-linecap="round"/><path d="M115 96 l4 -2 M118 102 l4 -2 M121 108 l4 -2" stroke="#8b3a34" stroke-width="1.2"/>`);
    P.push(hh.front);
    P.push(extrasFront(L));

    // 본모습 덧그림
    if (form === 'gumiho') {
      P.push(`<path d="M74 74 L64 30 L94 60Z" fill="#f2dcb6" stroke="#d08a3c" stroke-width="2"/><path d="M75 66 L69 40 L87 59Z" fill="#e8a0a0"/>`);
      P.push(`<path d="M126 74 L136 30 L106 60Z" fill="#f2dcb6" stroke="#d08a3c" stroke-width="2"/><path d="M125 66 L131 40 L113 59Z" fill="#e8a0a0"/>`);
    }
    if (form === 'dokkaebi') {
      P.push(`<path d="M80 72 L84 36 L94 70Z" fill="#efe6cc" stroke="#b9a77a" stroke-width="1.5"/><path d="M120 72 L116 36 L106 70Z" fill="#efe6cc" stroke="#b9a77a" stroke-width="1.5"/>`);
    }

    return `<svg viewBox="0 0 200 240" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="xMidYMax meet" aria-hidden="true">${P.join('')}</svg>`;
  }

  return { render };
})();

