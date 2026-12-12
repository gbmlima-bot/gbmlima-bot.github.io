
(() => {
'use strict';
const T = THREE;
const $ = s => document.querySelector(s);
const PERF = { enabled: new URLSearchParams(location.search).has('perf'), last: {}, measure(name, fn) {
  if (!this.enabled) return fn(); const t = performance.now(); try { return fn(); } finally { this.last[name] = performance.now() - t; }
} };
let qualityStorage = null; try { qualityStorage = window.localStorage; } catch (_) {}
const quality = new MIRA_QUALITY.Quality(qualityStorage, () => applyQuality());
const yieldUI = () => new Promise(resolve => setTimeout(resolve, 0));
const ensureMapAssets = id => window.MIRA_ASSETS ? window.MIRA_ASSETS.ensureMapAssets(id) : Promise.resolve();
let preparing = false, prepareToken = 0, worldToken = 0, readyMapId = -1, lastMapFailure = null;
async function prepareMap(id) {
  if (preparing) return false;
  preparing = true; const token = ++prepareToken;
  quality.reset(performance.now());
  const loading = $('#loading'); if (loading) { loading.hidden = false; loading.textContent = L10N('Preparando cenário…'); }
  try { await ensureMapAssets(id); await yieldUI(); if (token !== prepareToken) return false;
    if (!environmentPrepared) { if (loading) loading.textContent = L10N('Preparando iluminação…'); await yieldUI(); PERF.measure('environment', ensureEnvironment); await yieldUI(); if (token !== prepareToken) return false; }
    let mapMs = 0; worldToken = token; const stages = mapStages(id);
    while (true) { const t = performance.now(), step = stages.next(); mapMs += performance.now() - t; if (step.done) break; if (token !== prepareToken) { stages.return(); if (worldToken === token) readyMapId = -1; return false; } if (loading) loading.textContent = L10N(step.value); await yieldUI(); }
    if (PERF.enabled) PERF.last.map = mapMs;
    await yieldUI(); return token === prepareToken;
  } catch (e) { if (token !== prepareToken) return false; readyMapId = -1; SCEN.id = -1; lastMapFailure = { id, at: performance.now() }; console.error('map load', e); toast('Não foi possível carregar o cenário. Tente de novo.', 'bad'); return false; }
  finally { if (token === prepareToken) { preparing = false; if (loading) loading.hidden = true; quality.reset(performance.now()); } }
}


// ---------------------------------------------------------------- constants
// round rules the host can draw in multiplayer: 'apagao' the lights fail once for BLACKOUT_T s, 'duas' two bullets and a
// 3-minute round, 'dupla' the agent must also stand beside an accomplice for PAIR_T s (counts as one of the 4 missions)
const RULES = {
  apagao: { nome: 'Apagão', txt: 'Uma vez na rodada as luzes caem por 10 s. O sniper fica quase cego; quem está na festa ainda enxerga perto.' },
  duas: { nome: 'Duas balas e 3 minutos', txt: 'O sniper tem duas balas, mas a rodada dura só 3 minutos. Errar o primeiro tiro derruba alguém e o jogo segue.' },
  dupla: { nome: 'Missão em dupla', txt: 'Uma das 4 missões do agente é encostar num cúmplice por 3 s, lado a lado. Só o agente vê quem são os cúmplices.' },
};
const BLACKOUT_T = 10, PAIR_T = 3, PAIR_D = 1.1;
const OT_T = 30; // overtime: when the clock runs out with the agent one mission short, 30 more seconds for both sides
const NPC_N = 30, ROUND_T = 300, BRIEF_T = 15, NEED = 4, MS_N = 6, IR = 1.4, P_SPEED = 1.5, RAD = 0.28;
const SNIPER_POS = new T.Vector3(0, 27, 46);
// the wide (unscoped) view is fitted so the whole stepped tower is on screen: all six levels, bottom party to the top deck
// envelope of the stepped tower: each level's front edge at floor height and its back edge with the tallest props on it
const SCENE_BOX = { x0: -15.6, x1: 15.6, h: 7, top: 9.5 };
function scenePts() {
  const P = []; const B = SCENE_BOX;
  LEVELS.forEach((L, i) => { const x0 = L.x0 === undefined ? B.x0 : L.x0, x1 = L.x1 === undefined ? B.x1 : L.x1; const zf = Math.max(L.z0, L.z1), zb = Math.min(L.z0, L.z1);
    for (const x of [x0, x1]) { P.push([x, L.y, zf + 1]); P.push([x, L.y + (i === LEVELS.length - 1 ? B.top : B.h), zb - 1.5]); } });
  return P;
}
const WIDE_AIM = new T.Vector3(0, 10, -30); let WIDE_ELEV = -0.3;
function fitWide(a) {
  const P = SNIPER_POS; let eMin = 9, eMax = -9, hMax = 0;
  for (const [x, y, z] of scenePts()) {
    const dz = P.z - z, e = Math.atan2(y - P.y, dz), h = Math.atan2(Math.abs(x - P.x), dz);
    eMin = Math.min(eMin, e); eMax = Math.max(eMax, e); hMax = Math.max(hMax, h);
  }
  const vNeed = (eMax - eMin) * 1.06, hNeed = 2 * Math.atan(Math.tan(hMax * 1.06) / a);
  const fov = Math.max(vNeed, hNeed) * 180 / Math.PI;
  wide.fov = Math.min(100, Math.max(30, fov));
  // centre the tower; on tall (portrait) screens, where the view is much taller than the tower, keep it in the upper part above the HUD
  const f = T.MathUtils.degToRad(wide.fov); WIDE_ELEV = a < 1 ? Math.min((eMin + eMax) / 2, eMax + f * 0.22 - f / 2) : (eMin + eMax) / 2;
  const d = 60; WIDE_AIM.set(P.x, P.y + Math.sin(WIDE_ELEV) * d, P.z - Math.cos(WIDE_ELEV) * d);
}
const DOOR_OUT = [7, -2.2], DOOR_IN = [7, -3.9];
const inOffice = (x, z) => x > 5 && z < -3;
// six levels, each DH higher than the one below, stepping back from the sniper: the party roof (0), the upper deck on the
// penthouse (1), then the zen garden (2), the casino (3), the helipad and gallery (4) and the hot tub + open-air cinema (5).
// Neighbouring levels are joined by a spiral stair ("link"), alternating sides so the climb zigzags.
const DH = 4.6;
const SCENARIOS = window.MIRA_CENARIOS || [];
let LEVELS = [
  { name: 'festa', y: 0, z0: -9.65, z1: 9.5 },
  { name: 'terraço', y: DH, z0: -21.3, z1: -9.25 },
  { name: 'jardim zen', y: DH * 2, z0: -35.0, z1: -22.6 },
  { name: 'cassino', y: DH * 3, z0: -48.5, z1: -36.1 },
  { name: 'heliponto', y: DH * 4, z0: -62.0, z1: -49.6 },
  { name: 'topo', y: DH * 5, z0: -75.5, z1: -63.1 },
];
LEVELS.forEach(L => { L.x0 = -14.5; L.x1 = 14.5; });
let LV_N = LEVELS.length;
const mkLink = (lo, cx, cz) => ({ lo, cx, cz, r: 1.05, turns: 1.5, base: [cx, cz + 2.55], top: [cx, cz - 4.1] });
let LINKS = [
  { lo: 0, cx: -13.0, cz: -7.2, r: 1.05, turns: 1.5, base: [-13.0, -5.55], top: [-13.0, -10.2] },
  mkLink(1, -6.6, -19.1), mkLink(2, 12.0, -32.6), mkLink(3, -12.0, -46.1), mkLink(4, 12.0, -59.6),
];
// waypoints to pass on the way to a stair's base (and, reversed, when leaving it), where furniture is in the way
LINKS[1].via = [[-6.0, -10.5]]; LINKS[4].via = [[12.0, -52.5]];
const STAIR = LINKS[0];
const LINK_LEN = 13.2;
const LVY = lv => (LEVELS[lv || 0] || LEVELS[0]).y;
const lvOfY = y => { let b = 0, bd = 1e9; for (let i = 0; i < LEVELS.length; i++) { const d = Math.abs(LEVELS[i].y - y); if (d < bd) { bd = d; b = i; } } return b; };
// position along a stair link, s = 0 at the base (lower level) and 1 at the top (upper level)
function linkPos(s, li = 0) {
  const L = LINKS[li] || LINKS[0], y0 = LVY(L.lo), a = 0.06, b = 0.94;
  // Straight stairs can have flat landings before and after the run of steps.
  if (L.kind === 'ramp') {
    const y1 = LVY(L.lo + 1), [begin, end] = L.ascent;
    const u = Math.max(0, Math.min(1, (s - begin) / (end - begin)));
    return { x: L.base[0] + (L.top[0] - L.base[0]) * s, y: y0 + (y1 - y0) * u, z: L.base[1] + (L.top[1] - L.base[1]) * s };
  }
  if (s <= a) { const u = s / a; return { x: L.cx, y: y0, z: L.base[1] + (L.cz + L.r - L.base[1]) * u }; }
  if (s >= b) { const u = (s - b) / (1 - b); return { x: L.cx, y: y0 + DH, z: L.cz - L.r + (L.top[1] - (L.cz - L.r)) * u }; }
  const u = (s - a) / (b - a), th = Math.PI / 2 + Math.PI * 2 * L.turns * u;
  return { x: L.cx + Math.cos(th) * L.r, y: y0 + DH * u, z: L.cz + Math.sin(th) * L.r };
}
function regionOf(x, z, lv) { return lv >= 1 || SCEN.id ? 'L' + lv : inOffice(x, z) ? 'office' : 'main'; }
// the stair to take from level lv going up (dir 1) or down (dir -1): the one whose end is closest
function linkFor(lv, dir, x, z) { let best = -1, bd = 1e9; LINKS.forEach((L, i) => { if (dir > 0 ? L.lo !== lv : L.lo + 1 !== lv) return; const e = dir > 0 ? L.base : L.top; const d = Math.hypot(e[0] - x, e[1] - z); if (d < bd) { bd = d; best = i; } }); return best; }
// the stair end the mover is standing at: { li, dir } or null
function nearStair(x, z, lv) {
  for (let li = 0; li < LINKS.length; li++) {
    const L = LINKS[li];
    if (L.lo === lv && Math.hypot(x - L.base[0], z - L.base[1]) < 1.1) return { li, dir: 1 };
    if (L.lo + 1 === lv && Math.hypot(x - L.top[0], z - L.top[1]) < 1.1) return { li, dir: -1 };
  }
  return null;
}

// ---------------------------------------------------------------- missions
// A mission is one of several things the agent can do to a real object (a "prop") in the scene. Every prop has a stand
// point `s`, a look point `l`, a level and a list of acts; each act is a label plus the micro interaction (`fx`) the sniper
// can spot afterwards: something appears, moves, tips over, changes colour, goes dark... Hundreds of missions come out of
// a few dozen props, and every round draws a handful of them on three neighbouring levels.
let PROPS = [], MISSIONS = [];
const SP = (item, at, o = {}) => Object.assign({ k: 'spawn', item, at }, o);
const TI = (h, c, e) => ({ k: 'tint', h, c, e });
const RO = (h, ax, a) => ({ k: 'rot', h, ax, a });
const MV = (h, d3) => ({ k: 'move', h, d3 });
const HI = h => ({ k: 'hide', h });
const OFF = h => ({ k: 'off', h });
const GL = (h, c, i = 3) => ({ k: 'glow', h, c, i });
const LI = (h, i, c) => ({ k: 'light', h, i, c });
const SC = (h, s) => ({ k: 'scale', h, s });
const LEG = n => ({ k: 'legacy', n });
// the 21 original missions keep their bespoke tells (see legacyTell)
const LEGACY = [
  { k: 'maleta', label: 'Trocar a maleta', where: 'escritório de vidro', s: [9.2, -5.6], l: [9.2, -6.75] },
  { k: 'quadro', label: 'Fotografar o quadro', where: 'escritório de vidro', s: [11.8, -8.9], l: [11.8, -9.9] },
  { k: 'cofre', label: 'Abrir o cofre da estante', where: 'escritório de vidro', s: [13.3, -6.3], l: [14.2, -6.3] },
  { k: 'luminaria', label: 'Plantar escuta na luminária', where: 'lounge', s: [-13.0, 2.5], l: [-13.9, 2.1] },
  { k: 'barman', label: 'Passar a senha ao barman', where: 'bar', s: [-7.5, -5.8], l: [-7.5, -8.3] },
  { k: 'estatueta', label: 'Trocar a estatueta', where: 'perto da pista', s: [11.5, 4.1], l: [11.5, 5] },
  { k: 'vaso', label: 'Pegar o microfilme no vaso', where: 'perto do parapeito', s: [-1.9, 8.9], l: [-3.5, 9] },
  { k: 'brinde', label: 'Brindar com o anfitrião', where: 'centro da festa', s: [1.5, -3.0], l: [1.5, -4.0] },
  { k: 'telescopio', label: 'Fotografar pelo telescópio', where: 'terraço, na beirada', s: [12.2, -10.7], l: [12.2, -9.7], lv: 1 },
  { k: 'cooler', label: 'Esconder o chip no cooler', where: 'terraço, fogueira', s: [-7.0, -14.1], l: [-7.9, -14.1], lv: 1 },
  { k: 'piscina', label: 'Jogar o reagente na piscina', where: 'terraço, piscina', s: [0, -14.5], l: [0, -15.6], lv: 1 },
  { k: 'letreiro', label: 'Religar o letreiro', where: 'terraço, no fundo', s: [6.5, -20.3], l: [6.5, -21.3], lv: 1 },
  { k: 'muda', label: 'Trocar a muda no jardim', where: 'terraço, jardim', s: [11.2, -17.6], l: [12.2, -17.6], lv: 1 },
  { k: 'bonsai', label: 'Esconder o microfilme no bonsai', where: 'jardim zen (2º), pedestal', s: [-1.0, -25.0], l: [-1.0, -26.1], lv: 2 },
  { k: 'koi', label: 'Soltar a cápsula no lago das carpas', where: 'jardim zen (2º), lago', s: [5.2, -27.9], l: [5.2, -29.5], lv: 2 },
  { k: 'fichas', label: 'Trocar as fichas no caixa', where: 'cassino (3º), caixa', s: [11.8, -40.5], l: [13.3, -40.5], lv: 3 },
  { k: 'roleta', label: 'Viciar a roleta', where: 'cassino (3º), roleta', s: [-2.6, -41.6], l: [-1.0, -41.6], lv: 3 },
  { k: 'helicoptero', label: 'Pôr o rastreador no helicóptero', where: 'heliponto (4º)', s: [8.0, -53.2], l: [8.0, -54.5], lv: 4 },
  { k: 'escultura', label: 'Trocar a escultura da galeria', where: 'galeria (4º), à esquerda', s: [-9.6, -52.6], l: [-9.6, -53.8], lv: 4 },
  { k: 'projetor', label: 'Trocar o rolo do projetor', where: 'topo (5º), cinema', s: [6.0, -67.8], l: [5.0, -67.8], lv: 5 },
  { k: 'antena', label: 'Sabotar a antena', where: 'topo (5º), mastro', s: [-12.0, -72.9], l: [-12.0, -74.3], lv: 5 },
];
// register a prop: acts = [[label, fx], ...]
function defProp(list, key, where, lv, s, l, acts) { list.push({ key, where, lv, s, l, acts }); }
// the small things anyone can leave on a surface, given the surface height and a spot on it
function leaveActs(y, x, z, what = 'na mesa', o = {}) {
  const r = o.r || 0.12, ry = o.ry || 0.4;
  return [
    ['Deixar um bilhete ' + what, SP('note', [x + r, y, z + r * 0.6], { ry })],
    ['Deixar uma moeda marcada ' + what, SP('coin', [x - r, y, z - r * 0.5])],
  ];
}
function tableActs(x, z, y, flameH, glassH, name) {
  const acts = [
    ['Apagar a vela da ' + name, OFF(flameH)],
    ['Trocar a vela da ' + name + ' por uma azul', GL(flameH, 0x60a0ff, 3.5)],
    ...leaveActs(y, x, z, 'na ' + name),
  ];
  if (glassH) acts.push(['Derrubar a taça da ' + name, [RO(glassH, 'x', 1.5), MV(glassH, [0, -0.03, 0.06])]]);
  else acts.push(['Derramar um drinque na ' + name, SP('puddle', [x - 0.1, y + 0.002, z + 0.1], { c: 0xd94040, s: 0.9 })]);
  return acts;
}
function plantActs(key, x, z, potH, what) {
  return [
    ['Esconder a chave no vaso ' + what, SP('key', [x + 0.12, potH, z + 0.1], { ry: 0.7 })],
    ['Enterrar o chip no vaso ' + what, SP('chip', [x - 0.14, potH, z - 0.06])],
    ['Prender um bilhete no vaso ' + what, SP('note', [x, potH, z + 0.14], { ry: 0.2 })],
    ['Regar o vaso ' + what + ' com o reagente', TI('plants|' + key + '|children|0', 0x9a86ff)],
  ];
}
function buildMap0Missions() {
  const P = []; const F = k => LEVELS[k].z1 + 0.6;
  const D = (key, where, lv, s, l, acts) => defProp(P, key, where, lv, s, l, acts);
  const LG = k => LEGACY[k];
  const legacy = (n, extra) => { const m = LEGACY[n]; D(m.k, m.where, m.lv || 0, m.s, m.l, [[m.label, m.k === 'brinde' ? { k: 'host' } : LEG(n)], ...extra]); };
  // ---- level 0: the party
  legacy(0, [
    ['Deixar um envelope na mesa do escritório', SP('envelope', [9.0, 0.8, -6.5], { ry: 0.3 })],
    ['Copiar os arquivos do laptop', [GL('laptopScreen', 0x40ff80, 1.6), SP('usb', [8.85, 0.8, -6.75])]],
    ['Apagar a luminária da mesa', [TI('desklamp', 0x15161a, 0x000000), HI('deskPool')]],
    ['Virar a cadeira do escritório', RO('officeChair', 'y', 1.1)],
    ['Deixar um charuto no escritório', SP('cigar', [9.5, 0.8, -6.4])],
  ]);
  legacy(1, [
    ['Trocar o quadro por uma cópia', TI('pic', 0x8fb0ff)],
    ['Esconder um microfilme atrás do quadro', [RO('painting', 'z', -0.1), SP('sticker', [11.3, 1.38, -9.885], { c: 0xffffff, face: 'z' })]],
    ['Marcar o quadro com giz', SP('mark', [12.20, 1.5, -9.891], { face: 'z', s: 0.35 })],
    ['Apagar a luz do quadro', HI('paintPool')],
  ]);
  legacy(2, [
    ['Trocar o livro vermelho da estante', SP('book', [14.1, 1.33, -5.6], { c: 0xc8322f })],
    ['Deixar um bilhete entre os livros', SP('note', [14.04, 1.88, -6.6], { face: 'x', s: 0.9 })],
    ['Pôr uma câmera na estante', SP('chip', [14.07, 2.435, -6.75], { ry: Math.PI / 2 })],
    ['Colar a combinação sob a prateleira', SP('sticker', [14.039, 0.754, -6.75], { c: 0xffd27a, face: 'x' })],
  ]);
  legacy(3, [
    ['Apagar a luminária do lounge', [TI('lampShade', 0x3a3a3e, 0x000000), LI('lampLight', 0), HI('lampPool')]],
    ['Trocar a lâmpada por uma vermelha', [TI('lampShade', 0xffc0c0, 0xff3030), LI('lampLight', 1.4, 0xff4040), TI('lampPoolM', 0xff5050)]],
    ['Deixar uma rosa na luminária', SP('rose', [-13.755, 0.064, 2.165], { ry: 0.6 })],
    ['Inclinar a luminária', RO('lampMesh', 'z', 0.35)],
  ]);
  legacy(4, [
    ['Trocar a garrafa do balcão', SP('bottle', [-8.3, 1.125, -6.72], { c: 0x55ff8a })],
    ['Deixar uma gorjeta marcada no balcão', SP('coin', [-6.95, 1.13, -6.62])],
    ['Derrubar a taça vermelha do balcão', [RO('barRedGlass', 'x', 1.5), MV('barRedGlass', [0, -0.03, 0.07])]],
    ['Pôr algo no drinque amarelo', TI('barGlass|1', 0x55ff8a, 0x20c050)],
    ['Apagar a luz do balcão', HI('barStrip')],
    ['Deixar um bilhete no balcão', SP('note', [-5.4, 1.13, -6.7], { ry: 0.5 })],
  ]);
  legacy(5, [
    ['Girar a estatueta', RO('statue', 'y', 0.9)],
    ['Colar um microponto na base da estatueta', SP('sticker', [11.50, 0.70, 5.379], { c: 0xffffff, face: 'z' })],
    ['Deixar uma moeda na base da estatueta', SP('coin', [11.72, 1.009, 4.78])],
    ['Apagar o spot da estatueta', HI('statuePool')],
    ['Cobrir a estatueta com um guardanapo', { k: 'vis', h: 'statueCloth' }],
  ]);
  legacy(6, [
    ['Enterrar um chip no vaso da palmeira', SP('chip', [-3.35, 0.8, 9.1])],
    ['Regar a palmeira com o reagente', TI('plants|-3.5,9|children|0', 0x9a86ff)],
    ['Deixar uma flor no vaso da palmeira', SP('rose', [-3.6, 0.8, 8.85], { ry: 1.2 })],
    ['Derramar água junto à palmeira', SP('puddle', [-3.5, 0.014, 8.0], { c: 0x5a8ad8, s: 1.3 })],
  ]);
  legacy(7, [
    ['Entregar o cartão ao anfitrião', { k: 'host' }],
    ['Pedir uma foto com o anfitrião', { k: 'host' }],
    ['Sussurrar a senha ao anfitrião', { k: 'host' }],
  ]);
  D('sofa', 'lounge, sofá', 0, [-10, 7.1], [-10, 8.1], [
    ['Esconder um envelope no sofá', SP('envelope', [-9.4, 0.47, 8.0], { ry: 0.2 })],
    ['Trocar a almofada amarela do sofá', TI('cush|0', 0xc8322f)],
    ['Deixar o celular no sofá', SP('phone', [-10.6, 0.47, 7.95], { ry: -0.3 })],
    ['Derrubar uma almofada do sofá', [RO('cush|1', 'x', 1.4), MV('cush|1', [0, -0.5, -0.75])]],
    ['Colar um grampo no braço do sofá', SP('sticker', [-8.06, 0.629, 8.1], { c: 0x15161a, face: 'up', s: 0.8 })],
  ]);
  D('mesaCentro', 'lounge, mesa de centro', 0, [-9.0, 4.0], [-10, 5], [
    ['Apagar as velas da mesa de centro', OFF('ctFlames')],
    ['Trocar o balde de gelo', TI('iceBucket', 0xd9a441)],
    ['Deixar um charuto na bandeja', SP('cigar', [-10.2, 0.482, 4.75])],
    ['Levar o livro da mesa de centro', HI(['ctBook1', 'ctBook2'])],
    ['Pôr algo na champanhe da mesa de centro', TI('ctBottle', 0x55ff8a, 0x20c050)],
    ['Deixar o anel na mesa de centro', SP('ring', [-9.6, 0.46, 5.3])],
  ]);
  D('dj', 'cabine do DJ', 0, [6.5, 7.2], [6.5, 8.3], [
    ['Trocar o pendrive do DJ', [SP('usb', [6.50, 1.039, 8.05]), GL('djLed1', 0x40ff80, 2.4)]],
    ['Apagar as luzes da cabine do DJ', HI(['djLed1', 'djLed2'])],
    ['Deixar um bilhete no toca-discos', SP('note', [6.20, 1.092, 8.206], { ry: 0.3, s: 0.8 })],
    ['Arranhar o disco do DJ', [GL('djDisk|0', 0xc8322f, 1.4), RO('djDisk|0', 'y', 1.0)]],
    ['Virar a caixa de som do DJ', RO('djSpeaker|0', 'y', 0.6)],
  ]);
  const TN = ['mesa alta perto do bar', 'mesa alta do centro', 'mesa alta perto do escritório', 'mesa alta perto do lounge', 'mesa alta perto da estatueta', 'mesa alta no canto da pista', 'mesa alta ao lado do tapete', 'mesa alta atrás da pista', 'mesa alta na beirada esquerda'];
  TABLES.forEach(([x, z], i) => { if (i === 9) return; D('mesa' + i, TN[i], 0, [x, z + 0.82], [x, z], tableActs(x, z, 1.085, 'tFlame|' + i, i % 2 ? 'tGlass|' + i : null, 'mesa alta')); });
  D('oliveira', 'oliveira perto do bar', 0, [-1.6, -8.1], [-1.6, -9.3], plantActs('-1.6,-9.3', -1.6, -9.3, 0.8, 'da oliveira'));
  D('monstera1', 'planta no meio da festa', 0, [-0.5, 5.3], [-0.5, 4.2], plantActs('-0.5,4.2', -0.5, 4.2, 0.8, 'da planta'));
  D('monstera2', 'planta ao lado do DJ', 0, [8.6, 8.0], [8.6, 9.1], plantActs('8.6,9.1', 8.6, 9.1, 0.8, 'da planta'));
  D('ripas', 'torre de ripas ao lado do bar', 0, [-2.7, -6.9], [-2.7, -8.7], [
    ['Esconder o pacote atrás das ripas', SP('envelope', [-2.0, 0.02, -7.5], { ry: 0.9, s: 1.2 })],
    ['Marcar a torre de ripas com giz', SP('mark', [-2.648, 1.3, -7.421], { face: 'z', s: 0.3 })],
    ['Prender o transmissor nas ripas', SP('chip', [-2.544, 1.0, -7.421], { ry: Math.PI / 2 })],
  ]);
  // ---- level 1: the terrace
  legacy(8, [
    ['Trocar a lente do telescópio', GL('teleLens', 0xff4040, 1.2)],
    ['Deixar um bilhete no tripé do telescópio', SP('note', [12.5, 0.02, -9.5], { ry: 0.4 })],
    ['Tampar o telescópio com um pano', { k: 'vis', h: 'teleCover' }],
    ['Girar o telescópio para o mastro', RO('teleHead', 'y', 1.3)],
  ]);
  legacy(9, [
    ['Trocar as garrafas do cooler', SP('bottle', [-7.9, 0.546, -14.0], { c: 0x55ff8a })],
    ['Deixar um bilhete no cooler', SP('note', [-7.75, 0.546, -14.15], { ry: 0.3 })],
    ['Pintar o cooler de vermelho', TI('coolerBody', 0xc8322f)],
    ['Esconder a chave sob o cooler', SP('key', [-7.45, 0.02, -14.0], { ry: 0.5 })],
  ]);
  legacy(10, [
    ['Soltar o flamingo da piscina', MV('FLOATS|0', [-2.4, 0, 1.6])],
    ['Apagar as luzes da piscina', [LI('poolLight', 0), HI('poolPool'), TI('waterMat', 0x163a48, 0x061a20)]],
    ['Deixar uma taça na borda da piscina', SP('glass', [0.6, 0.154, -15.1], { c: 0xf2c14e })],
    ['Jogar uma moeda na piscina', SP('coin', [0.3, 0.013, -16.3])],
  ]);
  legacy(11, [
    ['Apagar o letreiro inteiro', [HI(['neon', 'neonDead']), LI('neonLight', 0)]],
    ['Trocar o fusível do letreiro por um falso', GL('breakerLamp', 0x60a0ff, 3)],
    ['Pichar o parapeito sob o letreiro', SP('mark', [7.3, 0.7, -21.58], { face: 'z', s: 0.4 })],
    ['Deixar um bilhete no quadro de força', SP('note', [6.50, 0.570, -21.453], { face: 'z', s: 0.8 })],
  ]);
  legacy(12, [
    ['Esconder a cápsula no vaso de barro', SP('chip', [12.95, 0.989, -17.75])],
    ['Levar o regador da bancada', HI(['canBody', 'canSpout'])],
    ['Trocar a terra dos vasos da bancada', TI('potSoil', 0x4040a0)],
    ['Deixar as luvas na bancada', SP('glove', [12.30, 0.842, -17.4], { ry: 0.5 })],
  ]);
  D('limoeiro', 'terraço, limoeiro', 1, [12.6, -19.7], [13.4, -19.0], [
    ['Derrubar limões do limoeiro', SP('lemons', [13.0, 0.02, -19.6])],
    ['Pendurar o transmissor no limoeiro', SP('chip', [13.1, 1.3, -18.6], { ry: Math.PI / 2 })],
    ['Esconder a carta no vaso do limoeiro', SP('envelope', [13.2, 0.572, -18.7], { ry: 0.3 })],
    ['Amarrar uma fita no limoeiro', SP('ribbon', [13.55, 1.4, -18.75])],
  ]);
  D('fogueira', 'terraço, fogueira', 1, [-10.2, -14.9], [-10.2, -16.6], [
    ['Jogar o pó na fogueira', GL('FIRE', 0x40ff80, 5)],
    ['Apagar a fogueira', [HI('FIRE'), LI('fireLight', 0), HI('firePool')]],
    ['Esconder a chave sob a almofada da fogueira', SP('key', [-8.828, 0.477, -15.075], { ry: 0.4 })],
    ['Deixar um bilhete no banco da fogueira', SP('note', [-11.85, 0.477, -15.55], { ry: -0.5 })],
    ['Deixar a garrafa junto à fogueira', SP('bottle', [-9.2, 0.02, -15.4], { c: 0x3e6b3a })],
  ]);
  D('piano', 'terraço, piano', 1, [-8.0, -11.5], [-9.5, -11.9], [
    ['Esconder a partitura no piano', SP('note', [-9.25, 1.045, -11.282], { ry: 0.3, s: 1.3 })],
    ['Apagar as velas do candelabro', OFF('pianoFlames')],
    ['Deixar um charuto no piano', SP('cigar', [-9.9, 1.044, -11.290], { ry: 0.5 })],
    ['Fechar a tampa do piano', [RO('pianoLid', 'z', -0.55), HI(['pianoProp', 'pianoRack'])]],
    ['Trocar o castiçal do piano', TI('pianoCandle', 0xc9ced6)],
  ]);
  D('carrinho', 'terraço, carrinho de bar', 1, [9.0, -14.4], [9.0, -13.3], [
    ['Trocar a garrafa do carrinho de bar', SP('bottle', [8.9, 0.878, -13.0], { c: 0x55ff8a })],
    ['Deixar uma moeda no carrinho de bar', SP('coin', [9.3, 0.87, -13.5])],
    ['Derrubar o balde de gelo do carrinho', [RO('cartBucket', 'x', 1.4), MV('cartBucket', [0, -0.08, 0.12])]],
    ['Levar o champanhe do carrinho', HI('cartChamp')],
    ['Deixar um bilhete no carrinho de bar', SP('note', [9.52, 0.877, -13.36], { ry: 0.4 })],
  ]);
  D('espreguicadeiras', 'terraço, espreguiçadeiras', 1, [0.0, -10.6], [0.0, -12.5], [
    ['Trocar a toalha amarela da espreguiçadeira', TI('towels|0', 0xc8322f)],
    ['Deixar um bilhete na espreguiçadeira', SP('note', [1.2, 0.45, -13.0], { ry: 0.2 })],
    ['Esconder a chave sob a toalha azul', SP('key', [-1.0, 0.450, -12.69], { ry: 0.3 })],
    ['Virar uma espreguiçadeira', RO('loungers|2', 'y', 0.55)],
    ['Deixar os óculos escuros na espreguiçadeira', SP('glasses', [3.6, 0.508, -12.9], { ry: 0.4 })],
    ['Derramar o protetor solar no deck', SP('puddle', [2.4, 0.014, -11.5], { c: 0xfff4e0, s: 0.8 })],
  ]);
  D('mesaLateral', 'terraço, mesa lateral da piscina', 1, [2.4, -11.4], [2.4, -12.3], [
    ['Trocar o drinque da mesa lateral', TI('sideDrink|1', 0x55ff8a, 0x20c050)],
    ['Deixar um bilhete na mesa lateral', SP('note', [2.3, 0.485, -12.4], { ry: 0.6, s: 0.8 })],
    ['Deixar uma moeda na mesa lateral', SP('coin', [2.55, 0.485, -12.2])],
  ]);
  D('caixaDagua', 'terraço, caixa d\'água', 1, [-11.5, -19.3], [-13.0, -19.9], [
    ['Esconder o pacote atrás da caixa d\'água', SP('envelope', [-12.0, 0.02, -19.1], { ry: 0.8, s: 1.2 })],
    ['Trocar a luz da caixa d\'água', GL('wtLight', 0x40ff80, 4)],
    ['Pichar a caixa d\'água', SP('mark', [-12.416, 1.255, -19.053], { face: 'z', s: 0.35 })],
    ['Prender a antena na caixa d\'água', SP('chip', [-12.34, 1.407, -19.050], { face: 'z', ry: Math.PI / 2 })],
  ]);
  D('oliveiraDeck', 'terraço, oliveira junto ao parapeito', 1, [-8.1, -20.5], [-6.4, -21.0], plantActs('-6.4,-21', -6.4, -21.0, 0.8, 'da oliveira'));
  D('monsteraDeck', 'terraço, planta ao lado do carrinho', 1, [13.6, -13.7], [13.6, -12.6], plantActs('13.6,-12.6', 13.6, -12.6, 0.8, 'da planta'));
  const DN = ['mesa alta perto da piscina', 'mesa alta no canto do terraço', 'mesa alta entre o piano e a piscina'];
  // a primeira mesa tem um guarda-sol entre ela e o sniper: ali se fica de lado
  DECK_TABLES.forEach(([x, z], i) => D('deckMesa' + i, 'terraço, ' + DN[i], 1, i === 0 ? [x + 0.82, z] : [x, z + 0.82], [x, z], [...tableActs(x, z, 1.085, 'dFlame|' + i, null, 'mesa alta'), ['Deixar uma taça na mesa alta', SP('glass', [x + 0.17, 1.085, z - 0.1], { c: 0x9be0c0 })]]));
  // ---- level 2: the zen garden
  legacy(13, [
    ['Deixar um bilhete no pedestal do bonsai', SP('note', [-0.65, 0.713, -25.75], { ry: 0.4 })],
    ['Podar o bonsai', RO('bonsaiTrunk', 'z', 0.4)],
    ['Trocar a pedra do pedestal por uma dourada', TI('bonsaiPot', 0xd9a441)],
    ['Esconder a cápsula entre as raízes do bonsai', SP('chip', [-0.8, 0.939, -26.3])],
  ]);
  legacy(14, [
    ['Alimentar as carpas com o pó', TI('koiFeed', 0x15151a)],
    ['Jogar uma moeda no lago das carpas', SP('coin', [5.6, 0.195, -29.9])],
    ['Trocar a luz da lanterna de pedra', GL('stoneLamp|0', 0x40ff80, 1.6)],
    ['Deixar um bilhete na pedra do lago', SP('note', [4.02, 0.296, -28.69], { ry: 0.5 })],
  ]);
  D('estufa', 'jardim zen (2º), estufa', 2, [-9.0, -29.1], [-10.4, -30.2], [
    ['Trocar a muda da estufa', SP('rose', [-9.4, 0.54, -30.2], { ry: 0.3 })],
    ['Regar a estufa com o reagente', TI('ghBush', 0x9a86ff)],
    ['Esconder a cápsula no canteiro da estufa', SP('chip', [-8.6, 0.52, -30.2])],
    ['Levar o regador da estufa', HI('ghCan')],
    ['Apagar as lâmpadas da estufa', [HI('ghLamps'), LI('ghLights', 0)]],
    ['Deixar um bilhete no canteiro da estufa', SP('note', [-9.8, 0.52, -28.0], { ry: 0.2 })],
  ]);
  D('areia', 'jardim zen (2º), jardim de areia', 2, [0.5, -30.9], [0.5, -33.2], [
    ['Riscar um símbolo na areia', SP('mark', [-0.3, 0.035, -32.2], { face: 'up', s: 0.6 })],
    ['Mover a pedra do jardim de areia', MV('zenRocks|0', [0.8, 0, 0.4])],
    ['Enterrar a cápsula na areia', SP('chip', [1.0, 0.03, -32.0])],
    ['Deixar uma pedra nova na areia', SP('stone', [2.6, 0.03, -32.6])],
    ['Esconder a carta sob a pedra da areia', SP('envelope', [-1.3, 0.035, -33.2], { ry: 0.4 })],
  ]);
  D('cha', 'jardim zen (2º), balcão de chá', 2, [-10.4, -24.7], [-10.4, -23.5], [
    ['Trocar o chá da chaleira', TI('kettle', 0x2f8a4a, 0x104020)],
    ['Deixar um bilhete sob a xícara', SP('note', [-10.63, 1.067, -23.73], { ry: 0.3, s: 0.8 })],
    ['Pôr algo na xícara de chá', TI('teaCups|0', 0x9a4fd8, 0x5a2aa0)],
    ['Apagar a luz do balcão de chá', HI('teaStrip')],
    ['Deixar uma moeda no balcão de chá', SP('coin', [-11.6, 1.062, -23.4])],
    ['Derrubar uma xícara do balcão', [RO('teaCups|4', 'x', 1.5), MV('teaCups|4', [0, -0.03, 0.07])]],
  ]);
  D('yoga', 'jardim zen (2º), deck de yoga', 2, [8.0, -25.7], [10.0, -25.7], [
    ['Trocar o tapete azul de yoga', TI('yogaMats|0', 0xc8322f)],
    ['Deixar um bilhete no tapete de yoga', SP('note', [9.18, 0.078, -25.13], { ry: -0.4 })],
    ['Esconder a chave sob o tapete de yoga', SP('key', [11.36, 0.052, -24.585], { ry: -0.4 })],
    ['Deixar a garrafa d\'água no deck de yoga', SP('bottle', [9.2, 0.052, -23.6], { c: 0x6ac8c8 })],
    ['Enrolar um tapete de yoga', { k: 'rollMat', h: 'yogaMats|2' }],
  ]);
  D('vasoFundo2', 'jardim zen (2º), vaso do fundo', 2, [7.6, -32.5], [7.6, -34.5], plantActs('7.6,-34.5', 7.6, -34.5, 0.786, 'do fundo do jardim'));
  for (const [x, z, nm] of [[-3.6, -28.6, 'mesa alta à esquerda'], [1.6, -28.4, 'mesa alta perto do lago']]) D('ht2_' + x, 'jardim zen (2º), ' + nm, 2, [x, z + 0.82], [x, z], [
    ['Apagar a vela da ' + nm, OFF('ht|' + x + ',' + z + '|f')], ['Trocar a vela da ' + nm + ' por uma azul', GL('ht|' + x + ',' + z + '|f', 0x60a0ff, 3.5)],
    ['Derrubar a vela da ' + nm, [RO('ht|' + x + ',' + z + '|c', 'x', 1.5), OFF('ht|' + x + ',' + z + '|f')]], ...leaveActs(1.105, x, z, 'na ' + nm)]);
  // ---- level 3: the casino
  legacy(15, [
    ['Deixar um bilhete no caixa', SP('note', [13.2, 1.115, -41.3], { ry: 0.3 })],
    ['Levar uma pilha de fichas do caixa', HI(['cashChips|0', 'cashChips|1'])],
    ['Trocar a placa do caixa', GL('cashSign', 0xff4040, 1.2)],
    ['Deixar uma moeda falsa no caixa', SP('coin', [13.2, 1.115, -39.8])],
    ['Esconder a cápsula sob o balcão do caixa', SP('chip', [12.85, 0.02, -40.2], { ry: 0.3 })],
  ]);
  legacy(16, [
    ['Trocar a bola da roleta', TI('rBall', 0xff3030, 0x800000)],
    ['Apostar as fichas marcadas', SP('chips', [0.9, 0.96, -41.2])],
    ['Deixar um bilhete sob o feltro da roleta', SP('note', [-0.2, 0.96, -41.0], { ry: 0.6, s: 0.8 })],
    ['Apagar o lustre da roleta', OFF('chand')],
    ['Derrubar as fichas da roleta', [RO('rChips|0', 'x', 1.5), MV('rChips|0', [0.1, 0, 0.1]), MV('rChips|1', [0.15, 0, -0.05])]],
  ]);
  for (const [x, z, t, nm] of [[-8.4, -40.4, 0, 'mesa de pôquer da esquerda'], [8.4, -40.8, 1, 'mesa de pôquer da direita']]) D('poker' + t, 'cassino (3º), ' + nm, 3, [x + 0.6, z + 1.5], [x, z], [
    ['Marcar as cartas da ' + nm, TI('pokerCards|' + (t * 4), 0xffe08a)],
    ['Trocar o baralho da ' + nm, SP('card', [x - 0.35, 0.885, z + 0.3], { ry: 0.3 })],
    ['Esconder a cápsula sob a ' + nm, SP('chip', [x + 0.5, 0.02, z + 0.9])],
    ['Deixar fichas marcadas na ' + nm, SP('chips', [x + 0.25, 0.885, z - 0.45])],
    ['Deixar um bilhete na ' + nm, SP('note', [x - 0.1, 0.885, z + 0.6], { ry: -0.4 })],
    ['Virar uma cadeira da ' + nm, RO('pokerChairs|' + (t * 4 + 1), 'y', 0.8)],
  ]);
  const SN = ['vermelho', 'azul', 'dourado', 'verde', 'roxo'];
  for (let i = 0; i < 5; i++) { const x = -7.2 + i * 1.3, z = F(3) - 12.9, nm = 'caça-níquel ' + SN[i]; D('slot' + i, 'cassino (3º), ' + nm, 3, [x, z + 1.1], [x, z], [
    ['Travar a alavanca do ' + nm, RO('slotLever|' + i, 'z', -1.2)],
    ['Trocar o painel do ' + nm, GL('slotWin|' + i, 0xff4040, 2.2)],
    ['Deixar uma moeda na bandeja do ' + nm, SP('coin', [x, 0.95, z + 0.34])],
    ['Colar um bilhete no ' + nm, SP('note', [x - 0.25, 1.7, z + 0.31], { face: 'z', s: 0.8 })],
    ['Desligar o ' + nm, [HI('slotWin|' + i), TI(['slotReel|' + (i * 3), 'slotReel|' + (i * 3 + 1), 'slotReel|' + (i * 3 + 2)], 0x202024, 0x000000)]],
  ]); }
  D('uisque', 'cassino (3º), bar de uísque', 3, [-12.0, -40.8], [-13.4, -40.8], [
    ['Trocar a garrafa de uísque', SP('bottle', [-13.4, 1.11, -41.6], { c: 0x55ff8a })],
    ['Deixar uma moeda no bar de uísque', SP('coin', [-13.3, 1.11, -40.0])],
    ['Apagar a luz das prateleiras de uísque', HI(['wStrip1', 'wStrip2'])],
    ['Esconder o bilhete sob o copo de uísque', SP('note', [-13.5, 1.11, -39.3], { ry: 0.4, s: 0.8 })],
    ['Pôr algo no copo de uísque', SP('glass', [-13.3, 1.11, -40.7], { c: 0x55ff8a })],
    ['Quebrar uma garrafa no bar de uísque', SP('puddle', [-12.6, 0.014, -41.0], { c: 0xd98a3a, s: 1.1 })],
  ]);
  D('palco', 'cassino (3º), palco do saxofonista', 3, [10.4, -45.4], [12.2, -46.6], [
    ['Apagar o holofote do palco', [HI('spotGlow'), LI('stageLight', 0)]],
    ['Deixar um bilhete no pedestal do microfone', SP('note', [12.9, 0.02, -46.0], { ry: 0.3 })],
    ['Trocar a cor do holofote do palco', [GL('spotGlow', 0xff4040, 5), LI('stageLight', 1.6, 0xff5050)]],
    ['Esconder a cápsula no tapete do palco', SP('chip', [11.4, 0.02, -47.4])],
    ['Deixar uma rosa no palco', SP('rose', [11.6, 0.02, -45.8], { ry: 0.8 })],
  ]);
  D('vasoSlots', 'cassino (3º), vaso ao lado dos caça-níqueis', 3, [3.5, F(3) - 11.7], [3.5, F(3) - 12.9], plantActs('3.5,' + (F(3) - 12.9), 3.5, F(3) - 12.9, 0.8, 'ao lado dos caça-níqueis'));
  for (const [x, z, nm] of [[-3.6, -37.9, 'mesa alta perto do bar de uísque'], [4.4, -37.6, 'mesa alta perto do caixa']]) D('ht3_' + x, 'cassino (3º), ' + nm, 3, [x, z + 0.82], [x, z], [
    ['Apagar a vela da ' + nm, OFF('ht|' + x + ',' + z + '|f')], ['Trocar a vela da ' + nm + ' por uma azul', GL('ht|' + x + ',' + z + '|f', 0x60a0ff, 3.5)],
    ['Derrubar a vela da ' + nm, [RO('ht|' + x + ',' + z + '|c', 'x', 1.5), OFF('ht|' + x + ',' + z + '|f')]], ...leaveActs(1.105, x, z, 'na ' + nm)]);
  // ---- level 4: the helipad
  legacy(17, [
    ['Abrir a porta do helicóptero', RO('heliDoor', 'y', 1.2)],
    ['Trocar a luz de cauda do helicóptero', GL('heliLight', 0x40ff80, 4)],
    ['Deixar um bilhete na cabine do helicóptero', SP('note', [8.5, 0.98, -54.9], { face: 'x', s: 0.8 })],
    ['Pôr o pacote no esqui do helicóptero', SP('envelope', [8.55, 0.11, -55.5], { ry: 0.1 })],
    ['Marcar o esqui do helicóptero', SP('mark', [8.56, 0.112, -55.49], { face: 'up', s: 0.2 })],
  ]);
  legacy(18, [
    ['Trocar a escultura vermelha por prata', TI('sc0', 0xc9ced6)],
    ['Virar a escultura azul', RO('sc2', 'x', 1.2)],
    ['Deixar um bilhete no pedestal da escultura', SP('note', [-9.25, 1.1, -53.5], { ry: 0.4 })],
    ['Apagar o spot da galeria', HI('plinthLights|1')],
    ['Colar um microponto no pedestal da escultura', SP('sticker', [-9.6, 0.6, -53.431], { c: 0xffffff, face: 'z' })],
  ]);
  D('cavalete', 'galeria (4º), cavalete da pintora', 4, [-10.3, -55.5], [-11.45, -56.5], [
    ['Trocar a tela do cavalete', TI('canvas', 0xff6060)],
    ['Deixar um bilhete no cavalete', SP('note', [-11.352, 0.939, -56.286], { ry: -0.6, s: 0.8 })],
    ['Deixar a paleta no chão junto ao cavalete', SP('palette', [-10.6, 0.02, -55.9])],
    ['Assinar a tela do cavalete', SP('mark', [-11.485, 1.07, -56.288], { face: 'z', ry: -0.6, rx: -0.1, s: 0.12, c: 0xc8322f })],
    ['Esconder a cápsula atrás do cavalete', SP('chip', [-11.8, 0.02, -56.9])],
  ]);
  D('xadrez', 'heliponto (4º), xadrez gigante', 4, [0.4, -54.9], [0.4, -57.0], [
    ['Mover o rei branco', MV('chess|1', [0.4, 0, 0.4])],
    ['Derrubar a rainha preta', [RO('chess|9', 'x', 1.5), MV('chess|9', [0, 0.1, 0.25])]],
    ['Trocar um peão por um dourado', TI('chess|3|children', 0xd9a441)],
    ['Esconder a cápsula sob o tabuleiro', SP('chip', [-1.3, 0.03, -55.3])],
    ['Deixar um bilhete no banquinho do xadrez', SP('note', [2.9, 0.495, -57.0], { ry: 0.4, s: 0.8 })],
    ['Deixar uma peça nova no tabuleiro', SP('stone', [1.6, 0.035, -56.6], { c: 0xd9a441 })],
  ]);
  D('galoes', 'heliponto (4º), galões de combustível', 4, [-7.4, -60.3], [-7.4, -61.5], [
    ['Trocar o galão de combustível', TI('jerry|0', 0x2e5fa8)],
    ['Levar a caixa de ferramentas', HI('toolChest')],
    ['Esconder o pacote atrás dos galões', SP('envelope', [-6.3, 0.02, -61.3], { ry: 0.6 })],
    ['Pôr um bilhete na caixa de ferramentas', SP('note', [-8.1, 0.512, -61.43], { ry: 0.3 })],
    ['Marcar o galão de combustível', SP('mark', [-6.45, 0.3, -61.39], { face: 'z', s: 0.15 })],
  ]);
  D('biruta', 'heliponto (4º), biruta', 4, [12.8, F(4) - 11.8], [13.9, F(4) - 12.9], [
    ['Trocar a biruta', TI('windsock', 0x40c060)],
    ['Amarrar uma fita no mastro da biruta', SP('ribbon', [13.9, 1.5, F(4) - 12.872])],
    ['Deixar um bilhete no mastro da biruta', SP('note', [13.6, 0.02, F(4) - 12.4], { ry: 0.5 })],
  ]);
  D('bancoMirante', 'heliponto (4º), banco do mirante', 4, [-2.0, F(4) - 2.0], [-2.0, F(4) - 0.9], [
    ['Esconder o envelope sob o banco do mirante', SP('envelope', [-2.0, 0.02, F(4) - 0.9], { ry: 0.2 })],
    ['Deixar um bilhete no banco do mirante', SP('note', [-1.2, 0.495, F(4) - 0.85], { ry: 0.3 })],
    ['Deixar os óculos escuros no banco do mirante', SP('glasses', [-2.8, 0.495, F(4) - 0.9], { ry: 0.4 })],
    ['Marcar o banco do mirante', SP('mark', [-2.0, 0.495, F(4) - 0.95], { face: 'up', s: 0.25 })],
  ]);
  D('vasoXadrez', 'heliponto (4º), vaso ao lado do tabuleiro', 4, [-4.4, F(4) - 11.6], [-4.4, F(4) - 12.8], plantActs('-4.4,' + (F(4) - 12.8), -4.4, F(4) - 12.8, 0.8, 'ao lado do tabuleiro'));
  for (const [x, z, nm] of [[-2.6, -52.0, 'mesa alta perto da galeria'], [3.4, -61.2, 'mesa alta no fundo do heliponto']]) D('ht4_' + x, 'heliponto (4º), ' + nm, 4, [x, z + 0.82], [x, z], [
    ['Apagar a vela da ' + nm, OFF('ht|' + x + ',' + z + '|f')], ['Trocar a vela da ' + nm + ' por uma azul', GL('ht|' + x + ',' + z + '|f', 0x60a0ff, 3.5)],
    ['Derrubar a vela da ' + nm, [RO('ht|' + x + ',' + z + '|c', 'x', 1.5), OFF('ht|' + x + ',' + z + '|f')]], ...leaveActs(1.105, x, z, 'na ' + nm)]);
  // ---- level 5: the top
  legacy(19, [
    ['Apagar o projetor', [HI('projGlow'), { k: 'screen', c: 0.15 }]],
    ['Trocar a lente do projetor', TI('projLens', 0xff3030, 0x800000)],
    ['Deixar um bilhete no projetor', SP('note', [5.2, 1.537, -67.6], { ry: 0.3, s: 0.8 })],
    ['Virar o projetor para o lado', RO('projBody', 'y', 0.6)],
    ['Esconder a cápsula no pedestal do projetor', SP('chip', [5.218, 0.021, -67.679])],
  ]);
  legacy(20, [
    ['Trocar o farol do mastro por azul', { k: 'beacon', c: 0x4060ff }],
    ['Pôr um bilhete na caixa de força do mastro', SP('note', [-10.5, 0.516, -74.1], { ry: 0.4 })],
    ['Prender o transmissor no mastro', SP('chip', [-11.649, 1.2, -73.98], { face: 'x' })],
    ['Apagar as luzes do painel do mastro', HI('mastPanel')],
    ['Marcar o mastro', SP('mark', [-12.289, 1.0, -73.919], { face: 'z', s: 0.2 })],
  ]);
  D('jacuzzi', 'topo (5º), jacuzzi', 5, [-8.2, -64.5], [-8.2, -66.8], [
    ['Jogar o corante na jacuzzi', [TI('tubMat', 0x9a4fd8, 0x5a2aa0), LI('tubLight', 0.5, 0xb070ff), TI('tubPoolM', 0xa060ff)]],
    ['Apagar a luz da jacuzzi', [LI('tubLight', 0), HI('tubPool'), TI('tubMat', 0x1a4050, 0x061a20)]],
    ['Deixar uma taça na borda da jacuzzi', SP('glass', [-6.608, 0.938, -67.716], { c: 0xf2c14e })],
    ['Trocar as toalhas da jacuzzi', TI(['tubTowel1', 'tubTowel2'], 0xc8322f)],
    ['Esconder a chave sob as toalhas da jacuzzi', SP('key', [-5.767, 0.448, -66.266], { ry: 0.4 })],
    ['Pôr algo nos drinques da bandeja', TI('tubGlass', 0x55ff8a, 0x20c050)],
  ]);
  D('pipoca', 'topo (5º), carrinho de pipoca', 5, [-13.0, -65.9], [-13.0, -64.6], [
    ['Trocar a pipoca por caramelada', TI('popcorn', 0xff8a4a)],
    ['Deixar uma moeda no carrinho de pipoca', SP('coin', [-12.4, 1.072, -65.05])],
    ['Apagar a luz do carrinho de pipoca', HI('popLamp')],
    ['Deixar um bilhete no carrinho de pipoca', SP('note', [-13.5, 1.072, -65.05], { ry: 0.3, s: 0.8 })],
    ['Levar um saco de pipoca', SP('bag', [-12.3, 0.02, -65.5], { c: 0xc8322f })],
  ]);
  D('pufes', 'topo (5º), pufes do cinema', 5, [2.7, -69.1], [2.7, -70.4], [
    ['Trocar o pufe vermelho por um preto', TI('beans|0', 0x15151a)],
    ['Esconder o envelope no pufe', SP('envelope', [3.8, 0.545, -70.2], { ry: 0.3 })],
    ['Deixar um bilhete no pufe', SP('note', [1.6, 0.573, -70.1], { ry: -0.3 })],
    ['Furar um pufe', SC('beans|1', [1.1, 0.22, 1.25])],
    ['Deixar os óculos escuros no pufe', SP('glasses', [6.0, 0.545, -70.2], { ry: 0.5 })],
  ]);
  D('sofaTopo', 'topo (5º), sofá do mirante', 5, [-4.6, -63.6], [-4.6, -64.9], [
    ['Esconder o envelope no sofá do mirante', SP('envelope', [-4.0, 0.45, -64.8], { ry: 0.2 })],
    ['Trocar o assento do sofá do mirante', TI('sofa5|0', 0x8a1f2a)],
    ['Deixar o celular no sofá do mirante', SP('phone', [-5.3, 0.45, -64.85], { ry: 0.4 })],
    ['Deixar um bilhete no sofá do mirante', SP('note', [-4.6, 0.45, -64.7], { ry: 0.3 })],
  ]);
  D('tela', 'topo (5º), tela do cinema', 5, [5.0, F(5) - 11.3], [5.0, F(5) - 12.9], [
    ['Pichar a tela do cinema', SP('mark', [3.0, 1.6, F(5) - 12.881], { face: 'z', s: 1.0 })],
    ['Esconder o pacote atrás da tela', SP('envelope', [0.6, 0.02, F(5) - 12.6], { ry: 0.3, s: 1.2 })],
    ['Apagar a luz da tela', [LI('screenLight', 0), { k: 'screen', c: 0.15 }]],
  ]);
  D('vasoTela', 'topo (5º), vaso perto da tela', 5, [-0.6, F(5) - 11.1], [-0.6, F(5) - 12.3], plantActs('-0.6,' + (F(5) - 13.5 + 1.2), -0.6, F(5) - 12.3, 0.8, 'perto da tela'));
  for (const [x, z, nm] of [[1.0, -65.6, 'mesa alta perto da jacuzzi'], [-2.2, -70.6, 'mesa alta perto do cinema']]) D('ht5_' + x, 'topo (5º), ' + nm, 5, [x, z + 0.82], [x, z], [
    ['Apagar a vela da ' + nm, OFF('ht|' + x + ',' + z + '|f')], ['Trocar a vela da ' + nm + ' por uma azul', GL('ht|' + x + ',' + z + '|f', 0x60a0ff, 3.5)],
    ['Derrubar a vela da ' + nm, [RO('ht|' + x + ',' + z + '|c', 'x', 1.5), OFF('ht|' + x + ',' + z + '|f')]], ...leaveActs(1.105, x, z, 'na ' + nm)]);
  return P;
}
// How a mission is done: a gesture (the animation everyone sees) and how long it takes. Read from the verb of the label,
// so photographing pulls out the phone, a toast raises the glass and passing a word is a chat. Guests of the computer who
// stop at an object use the same gesture and the same span, so the gesture alone never gives the agent away.
const GESTURES = {
  mexer: { anim: 2, d: [3.2, 6.0] }, // swap, hide, switch off, tip over... (long enough to cover the challenges)
  largar: { anim: 2, d: [2.0, 3.0] }, // leave or drop something small on a surface at hand height
  agachar: { anim: 21, d: [2.2, 3.2] }, // kneel to leave something on the floor (or tip over something down there)
  marcar: { anim: 14, d: [2.6, 5.0] }, // chalk, stick, write
  foto: { anim: 18, d: [2.4, 4.5] }, // phone out: photograph, copy
  brinde: { anim: 6, d: [3.0, 4.4] }, // glass up: toast, spill, spike a drink
  conversa: { anim: 4, d: [4.0, 5.6] }, // a word with someone
  regar: { anim: 19, d: [3.0, 4.2] }, // water or feed
};
const GESTURE_RX = [
  ['foto', /^(fotografar|copiar|filmar|escanear|gravar|clonar)\b/],
  ['brinde', /^(brindar|batizar|derramar|envenenar)\b|^(trocar|derrubar|pôr algo|levar)\b.*\b(taças?|copos?|canecas?|garrafas?|drinques?|caipirinhas?|champanhe|xícaras?|chá|bule|chaleira)(?=\s|$)/],
  ['conversa', /^(passar|sussurrar|entregar|cochichar|pedir|subornar|sinalizar)\b/],
  ['regar', /^(regar|alimentar)\b/],
  ['marcar', /^(marcar|colar|pichar|riscar|pintar|assinar|arranhar|prender|escrever)\b/],
  ['largar', /^(deixar|largar|esquecer|soltar|jogar|enterrar)\b/],
];
// does the act leave something on the floor? (an item spawned at most 25 cm above the level, or "no chão" in the label)
const onFloor = (label, fx) => /no chão/.test(String(label).toLowerCase()) || [].concat(fx || []).some(f => f && f.k === 'spawn' && f.at && f.at[1] < 0.25);
function gestureOf(label, fx) {
  if (fx && fx.k === 'host') return 'brinde';
  const l = String(label).toLowerCase();
  let g = 'mexer';
  for (const [k, rx] of GESTURE_RX) if (rx.test(l)) { g = k; break; }
  // leaving something on the floor (or anything the label places "no chão") is done kneeling
  return (g === 'largar' && onFloor(label, fx)) || (g === 'mexer' && /no chão/.test(l)) ? 'agachar' : g;
}
// how long mission o takes for whoever does it: a draw inside its gesture's span (u in [0, 1))
const actDur = (o, u) => { const d = GESTURES[MISSIONS[o].g].d; return d[0] + (d[1] - d[0]) * u; };
// the local player's span is fixed per round and mission, so it is never the same few seconds every time
const playerActDur = (o, rd) => actDur(o, mulberry32(((rd || 1) * 7919 + o * 104729) >>> 0)());
// The small challenge a player faces while doing an act (only they see it; guests of the computer just take the time):
//   seq    press the arrows shown, in order; a wrong one undoes a step (combinations, swaps, wiring)
//   ponto  press E when the needle crosses the band, twice; a miss costs a hit (locks, reels, a steady mark)
//   calma  hold still: the bar only fills while the sniper's laser is away from you (a photo, a phone)
//   segurar  just wait (quick drops, a toast, a word with someone)
// The challenge is drawn per round and mission, so the same mission plays differently from one round to the next.
// each gesture has more than one challenge, so the same act does not always ask for the same thing from one round to the next:
// seq = arrows in order, ponto = needle in the band, calma = steady hand (only with the laser away), girar = turn by
// alternating left and right, pulso = press on the beat a few times in a row, segurar = just hold on
const CHALLENGES = { mexer: ['seq', 'ponto', 'girar'], foto: ['calma', 'ponto'], marcar: ['ponto', 'seq', 'pulso'], largar: ['segurar', 'calma'], agachar: ['segurar', 'calma'], brinde: ['segurar', 'pulso'], conversa: ['segurar', 'pulso'], regar: ['segurar', 'girar'] };
const ARROWS = ['←', '↑', '→', '↓'], ARROW_KEYS = { arrowleft: 0, a: 0, arrowup: 1, w: 1, arrowright: 2, d: 2, arrowdown: 3, s: 3 };
const LASER_NEAR = 3; // metres: the laser this close to you makes your hands shake
// accomplices score on their own for drawing the sniper: a point per `laser` seconds with the laser on them (within `near`
// metres, at body height) and per `mark` seconds in the sniper's notebook, up to `max` a round; and once a round they can
// turn a fake mission into a distraction the sniper's radio hears like a real one. Robot accomplices use theirs on a fake
// fake mission after `botAfter` seconds of play (with chance `botP` at each, 1 = the first one)
const LURE = { near: 1.2, laser: 10, mark: 20, max: 2, botAfter: 25, botP: 1 };
const lurePts = u => u ? Math.min(LURE.max, Math.floor(u[0] / LURE.laser) + Math.floor(u[1] / LURE.mark)) : 0;
// the challenges with the face of each place: in the extra scenarios, an act whose label matches asks (most rounds)
// for that place's version of one of the five kinds, with its own title and pace; the other rounds keep the gesture's
// usual challenge, so the same act still varies. p: len = arrows in a sequence, n = turns, need/per = beats and their
// period, need/sp/w = needle hits, speed and band width
const THEMES = {
  veneza: [
    [/gôndola|píer/i, 'pulso', 'Reme no ritmo da gôndola', { per: 1.1, need: 4 }],
    [/relógio/i, 'girar', 'Gire os ponteiros', { n: 10 }],
    [/quarteto|partitura/i, 'pulso', 'Vire a página no compasso', { per: 0.85 }],
    [/lustre|murano/i, 'calma', 'Vidro de Murano: mão firme'],
    [/máscara/i, 'seq', 'Combine as máscaras', { len: 4 }],
    [/champanhe|drinque|aperol/i, 'calma', 'Sem derrubar a torre de taças'],
    [/leão/i, 'ponto', 'Enquadre o leão alado', { w: 0.17 }]],
  iate: [
    [/amarra|cunho|bandeira|mastro/i, 'girar', 'Enrole o cabo', { n: 10 }],
    [/radar|timão|comando/i, 'seq', 'Sequência do painel', { len: 5 }],
    [/holofote/i, 'ponto', 'Mire o facho', { w: 0.16 }],
    [/dj|disco/i, 'pulso', 'Na batida da DJ', { per: 0.7, need: 4 }],
    [/guarda-sol/i, 'girar', 'Gire a manivela do guarda-sol'],
    [/balde|garrafa|taça/i, 'calma', 'Sem balançar com o mar'],
    [/sushi|hashi/i, 'ponto', 'Pegue com o hashi', { sp: 3.2 }]],
  toscana: [
    [/taça|garrafa|safra|adega/i, 'calma', 'Sirva sem derramar'],
    [/torneira|tonel/i, 'girar', 'Abra a torneira devagar', { n: 10 }],
    [/cata-vento/i, 'girar', 'Gire o cata-vento'],
    [/bolo/i, 'calma', 'Mão firme no bolo'],
    [/fita|alianças/i, 'ponto', 'Corte na marca', { w: 0.16 }],
    [/pomba|gaiola/i, 'calma', 'Sem assustar a pomba'],
    [/freio|carroça/i, 'girar', 'Solte a manivela do freio'],
    [/mapa de mesas|cavalete/i, 'seq', 'Ache o lugar no mapa de mesas', { len: 4 }]],
  museu: [
    [/vitrine|gemas|estrela/i, 'seq', 'Código da vitrine', { len: 5 }],
    [/rastreador|crânio/i, 'ponto', 'Encaixe o rastreador', { w: 0.16 }],
    [/telão|lance|projeção/i, 'seq', 'Lance no teclado', { len: 4 }],
    [/cabo|guincho|baleia/i, 'girar', 'Gire o guincho', { n: 10 }],
    [/meteorito|luz/i, 'ponto', 'Corte a luz no instante certo'],
    [/magnum|champanhe/i, 'calma', 'Garrafa de 1907: mão firme'],
    [/púlpito|catálogo/i, 'pulso', 'No ritmo do martelo do leiloeiro', { per: 0.9 }]],
  kyoto: [
    [/sino/i, 'pulso', 'Toque o sino no tempo', { per: 1.25 }],
    [/omikuji|amarrar|árvore/i, 'girar', 'Dê o nó'],
    [/tiro ao alvo|shateki/i, 'ponto', 'Mire a rolha', { w: 0.15, sp: 3.0 }],
    [/peixe|pescaria/i, 'ponto', 'Pegue o peixe com o puçá', { sp: 3.2 }],
    [/lanterna|riacho/i, 'calma', 'Sem apagar a chama'],
    [/polvo|takoyaki/i, 'girar', 'Vire as bolinhas de takoyaki', { n: 8 }],
    [/omamori|amuletos|máscara/i, 'seq', 'Na ordem dos amuletos', { len: 4 }]],
  carnaval: [
    [/surdo|bateria/i, 'pulso', 'No ritmo do surdo', { per: 0.75, need: 4 }],
    [/estandarte|fitas/i, 'girar', 'Enrole as fitas'],
    [/bonde/i, 'girar', 'Solte o freio do bonde', { n: 10 }],
    [/pipa/i, 'ponto', 'Solte na rajada de vento'],
    [/grafite|muro/i, 'seq', 'Desenhe a assinatura', { len: 5 }],
    [/caipirinha/i, 'pulso', 'Macere no ritmo', { per: 0.8 }],
    [/churrasquinho|brasa|copo/i, 'calma', 'Sem se queimar'],
    [/carro de som|fio/i, 'ponto', 'Corte o fio certo', { w: 0.16 }]],
  alpes: [
    [/esqui/i, 'seq', 'Combinação do cadeado do rack', { len: 4 }],
    [/trenó|lanterna/i, 'calma', 'Mãos geladas: firmes'],
    [/rádio/i, 'ponto', 'Sintonize a frequência', { w: 0.15 }],
    [/lareira|fogueira/i, 'pulso', 'Atice o fogo no ritmo', { per: 0.9 }],
    [/holofote|gôndola/i, 'seq', 'Pisque o sinal em código', { len: 5 }],
    [/glühwein|caldeirão|caneca/i, 'girar', 'Mexa o caldeirão', { n: 10 }],
    [/jacuzzi|aquecedor/i, 'girar', 'Gire o registro'],
    [/boneco de neve/i, 'calma', 'Sem desmontar o boneco']],
  paris: [
    [/câmera|filme|fotógrafo|pódio/i, 'ponto', 'Foque a lente', { w: 0.16 }],
    [/spot|torre de luz/i, 'ponto', 'Aponte o spot'],
    [/macaron/i, 'calma', 'Sem derrubar a torre de macarons'],
    [/claraboia/i, 'girar', 'Gire a manivela da claraboia', { n: 10 }],
    [/letreiro|força/i, 'seq', 'Disjuntores na ordem', { len: 5 }],
    [/lenço|echarpe|vestido|arara|manequim/i, 'girar', 'Dê o laço'],
    [/primeira fila|cadeira/i, 'pulso', 'Entre os flashes', { per: 0.95 }]],
  marrakech: [
    [/chá|bule/i, 'calma', 'Sirva o chá do alto sem derramar'],
    [/tapete/i, 'seq', 'Ache o padrão do tapete', { len: 4 }],
    [/porta|portão|destrancar/i, 'seq', 'Gire a fechadura na ordem', { len: 5 }],
    [/incensário/i, 'calma', 'Sem espalhar a brasa'],
    [/páprica|especiarias/i, 'ponto', 'Empurre no ponto certo'],
    [/fonte/i, 'girar', 'Gire a torneira da fonte'],
    [/tajine|jantar/i, 'calma', 'Tampa quente: devagar'],
    [/lanterna|arco/i, 'pulso', 'Entre as sombras da lanterna', { per: 1.0 }]],
  expresso: [
    [/relógio/i, 'girar', 'Dê corda no relógio', { n: 12 }],
    [/sinal/i, 'ponto', 'Puxe a alavanca no ponto'],
    [/válvula|vapor|locomotiva/i, 'girar', 'Feche a válvula', { n: 10 }],
    [/palhetas|painel/i, 'seq', 'Letras do destino', { len: 5 }],
    [/mala|baú|etiqueta|bagagem/i, 'seq', 'Segredo do cadeado', { len: 4 }],
    [/jornal|banca/i, 'calma', 'Disfarce atrás do jornal'],
    [/abajur|mesa 3/i, 'calma', 'Sem balançar com o vagão'],
    [/istambul|placa/i, 'pulso', 'No balanço dos trilhos', { per: 1.0 }]]
};
const themeOf = o => { const sc = SCEN.sc && THEMES[SCEN.sc.id]; return sc && MISSIONS[o] ? sc.find(t => t[0].test(MISSIONS[o].label)) : null; };
function makeChallenge(o, rd) {
  const seed = ((rd || 1) * 31337 + o * 7907) >>> 0, r = mulberry32(seed), opts = CHALLENGES[MISSIONS[o].g] || ['segurar'];
  let k = opts[Math.floor(r() * opts.length)];
  // the place's version, three rounds in four (its own draw, so the usual challenge of other acts is unchanged)
  const th = themeOf(o), useTh = th && mulberry32(seed ^ 0x5bd1e995)() < 0.75, p = useTh ? th[3] || {} : {};
  if (useTh) k = th[1];
  const ch = k === 'seq' ? { k, keys: Array.from({ length: p.len || 3 + (r() < 0.5 ? 1 : 0) }, () => Math.floor(r() * 4)), i: 0, err: 0 }
    : k === 'ponto' ? { k, need: p.need || 2, hits: 0, ph: r() * 6.28, sp: p.sp || 2.2 + r() * 1.4, c: 0.3 + r() * 0.4, w: p.w || 0.2, miss: 0 }
    : k === 'calma' ? { k, p: 0, near: false }
    : k === 'girar' ? { k, n: p.n || 6 + (r() < 0.5 ? 2 : 0), i: 0, last: -1, err: 0 }
    : k === 'pulso' ? { k, need: p.need || 3, hits: 0, per: p.per || 0.75 + r() * 0.35, ph: r(), w: 0.26, miss: 0, lb: -1 }
    : { k };
  if (useTh) ch.tt = th[2];
  return ch;
}
// where the needle of a `ponto` challenge is (0..1) after t seconds
const needleAt = (ch, t) => 0.5 + 0.5 * Math.sin(ch.ph + t * ch.sp);
// where a `pulso` challenge is in its beat (0 just after a beat, 1 on the next one)
const beatAt = (ch, t) => (t / ch.per + ch.ph) % 1;
// how long a robot player takes on an act: the same challenge a person gets, solved at a person's pace and with a
// person's slips (a wrong arrow, a missed needle, a shaky hand), and never quicker than the gesture's span
function botActTime(o, rd, rng) {
  const ch = makeChallenge(o, rd), d = actDur(o, rng()); let t = d;
  if (ch.k === 'seq') { t = 0.6; for (let i = 0; i < ch.keys.length; i++) t += 0.45 + rng() * 0.4 + (rng() < 0.15 ? 1.0 : 0); }
  else if (ch.k === 'ponto') { const per = Math.PI * 2 / ch.sp; t = 0.5; for (let h = 0; h < ch.need; h++) { t += per * (0.3 + rng() * 0.7); while (rng() < 0.25) t += per * 0.6; } }
  else if (ch.k === 'calma') t = d * (1 + rng() * 0.8);
  else if (ch.k === 'girar') { t = 0.5; for (let i = 0; i < ch.n; i++) t += 0.22 + rng() * 0.15 + (rng() < 0.08 ? 0.6 : 0); }
  else if (ch.k === 'pulso') { t = 0.5 + ch.per; for (let h = 0; h < ch.need; h++) { t += ch.per; if (rng() < 0.2) { h = -1; t += ch.per; } if (t > 30) break; } }
  return Math.max(t, GESTURES[MISSIONS[o].g].d[0]) + 0.2;
}
// how far the challenge is (0..1); the act ends when it is complete and a minimum time has passed
function challengeProgress(a) {
  const ch = a.ch;
  if (ch.k === 'seq') return ch.i / ch.keys.length;
  if (ch.k === 'ponto') return ch.hits / ch.need;
  if (ch.k === 'calma') return ch.p;
  if (ch.k === 'girar') return ch.i / ch.n;
  if (ch.k === 'pulso') return ch.hits / ch.need;
  return Math.min(1, a.t / a.d);
}
// flatten props into the mission list (each act is a mission; `p` points back at its prop)
// the pose anyone takes for act o (its gesture's animation; 21 = kneeling to leave something on the floor)
const actAnimFor = o => MISSIONS[o] ? MISSIONS[o].ga : 2;
// the "working at an object" poses (fiddling and kneeling), held in place instead of walking
const ACT_ANIM = new Set([2, 21]);
function setMissions(props) {
  PROPS = props; MISSIONS = [];
  PROPS.forEach((P, pi) => { P.ms = []; for (const [label, fx] of P.acts) { const g = gestureOf(label, fx); P.ms.push(MISSIONS.length); MISSIONS.push({ k: P.key, label, where: P.where, s: P.s, l: P.l, lv: P.lv, p: pi, fx, host: fx && fx.k === 'host', g, ga: GESTURES[g].anim }); } });
}
const WHY = {
  agent: 'O sniper acertou o agente infiltrado.',
  acc: 'O sniper gastou o tiro num cúmplice.',
  npc: 'O sniper acertou um convidado inocente. Bônus de humilhação: cada convidado ganha 2 pontos.',
  missions: 'O agente cumpriu 4 missões sem ser pego.',
  'time-marked': 'O tempo acabou, mas o sniper tinha marcado o agente como suspeito principal.',
  time: 'O tempo acabou antes de o agente cumprir as 4 missões.',
  overtime: 'A prorrogação acabou antes da última missão do agente.',
  left: 'O sniper saiu da sala.',
};

// people with a job on the upper levels: they stand where they are and hold a pose (and a prop)
let STATICS = [
  { x: -10.8, z: -27.6, lv: 2, rot: 2.2, anim: 19, outfit: { dress: false, camisa: true, apron: 0x3d5c28, shoeStyle: 'boot', main: 0xdfd8c4, pants: 0x4a4a40, shirt: 0xf0ead8, tie: 0x5a6e3a, skin: 2, hair: 0x6b4a2b, hairStyle: 'short', prop: 'can', name: 'jardineiro de avental verde' } },
  { x: 0.0, z: -43.2, lv: 3, rot: 0, anim: 4, outfit: { dress: false, vestOnly: true, main: 0x7a1f2a, pants: 0x141418, shirt: 0xf6f3ec, tie: 0x111111, bow: true, skin: 1, hair: 0x1a1411, hairStyle: 'quiff', name: 'crupiê de colete vinho' } },
  { x: 12.2, z: -46.6, lv: 3, rot: -0.8, anim: 13, outfit: { dress: false, glasses: 'sun', hat: 'fedora', hatColor: 0x16161a, hatBand: 0x2a2a30, main: 0x1b1b22, pants: 0x1b1b22, shirt: 0x2a2a30, tie: 0x2a2a30, skin: 4, hair: 0x1a1411, hairStyle: 'short', beard: true, prop: 'sax', name: 'saxofonista de preto' } },
  { x: -11.0, z: -57.2, lv: 4, rot: -0.6, anim: 14, outfit: { dress: true, gown: false, dirndl: true, apron: 0x2e5fa8, main: 0xf2ede2, skirt: 0x263246, shirt: 0xf6f3ec, tie: 0x111111, skin: 0, hair: 0x8a3a22, hairStyle: 'bun', shoe: 0x1b1b1f, accent: 0xd9a441, prop: 'brush', name: 'pintora de avental azul' } },
  { x: 5.0, z: -57.9, lv: 4, rot: 0.9, anim: 18, outfit: { dress: false, epaulets: 0xd9a441, hat: 'cap', hatColor: 0x1e2636, hatBand: 0xd9a441, main: 0x1e2636, pants: 0x1e2636, shirt: 0xffffff, tie: 0x111111, skin: 3, hair: 0x3b2a1e, hairStyle: 'short', glass: false, name: 'piloto de uniforme' } },
];

// ---------------------------------------------------------------- rng
function mulberry32(a) { return function () { a |= 0; a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
function shuffle(arr, rng) { for (let i = arr.length - 1; i > 0; i--) { const j = Math.floor(rng() * (i + 1)); [arr[i], arr[j]] = [arr[j], arr[i]]; } return arr; }
const rnd = mulberry32((Date.now() ^ (Math.random() * 1e9)) >>> 0);
const pick = (a, r = rnd) => a[Math.floor(r() * a.length)];

// ---------------------------------------------------------------- collision world
const COLS = [];
const col = (x0, z0, x1, z1, lv = 0) => COLS.push({ x0, z0, x1, z1, lv });
const colR = (x, z, r, lv = 0) => col(x - r, z - r, x + r, z + r, lv);
function blocked(x, z, r = RAD, lv = 0) {
  const L = LEVELS[lv] || LEVELS[0];
  if (x < L.x0 || x > L.x1 || z < L.z0 || z > L.z1) return true;
  if (!NAV.ready) navBuild();
  const N = NAV.lv[lv]; if (!N) return false;
  const i = Math.round((x - N.x0) / NAV.cell), j = Math.round((z - N.z0) / NAV.cell);
  return i < 0 || j < 0 || i >= N.nx || j >= N.nz || !!N.g[j * N.nx + i];
}
// Check each part of the step so even a delayed frame cannot jump over a blocked cell.
// A mover starting in a seat can still leave it and collides normally as soon as it reaches free space.
function moveC(e, vx, vz, dt) {
  const lv = e.lv || 0, L = LEVELS[lv] || LEVELS[0];
  const steps = Math.max(1, Math.ceil(Math.max(Math.abs(vx), Math.abs(vz)) * dt / (NAV.cell / 2)));
  const dx = vx * dt / steps, dz = vz * dt / steps;
  let inside = blocked(e.x, e.z, RAD, lv);
  const ok = (x, z) => {
    if (x < L.x0 || x > L.x1 || z < L.z0 || z > L.z1) return false;
    const solid = blocked(x, z, RAD, lv);
    if (!solid) inside = false;
    return inside || !solid;
  };
  for (let i = 0; i < steps; i++) {
    if (dx && ok(e.x + dx, e.z)) e.x += dx;
    if (dz && ok(e.x, e.z + dz)) e.z += dz;
  }
}
// waypoints are [x, z]; { link: +1, li } climbs stair li, { link: -1, li } comes down it
function routeMacro(fx, fz, flv, tx, tz, tlv) {
  const a = regionOf(fx, fz, flv), b = regionOf(tx, tz, tlv);
  if (a === b) return [[tx, tz]];
  const p = []; let cx = fx, cz = fz;
  if (a === 'office') { p.push(DOOR_IN, DOOR_OUT); cx = DOOR_OUT[0]; cz = DOOR_OUT[1]; }
  for (let lv = flv; lv < tlv; lv++) { const li = linkFor(lv, 1, cx, cz); if (li < 0) break; const L = LINKS[li]; if (lv > flv || !nearStair(fx, fz, flv)) p.push(...(L.via || [])); p.push(L.base, { link: 1, li }); cx = L.top[0]; cz = L.top[1]; }
  for (let lv = flv; lv > tlv; lv--) { const li = linkFor(lv, -1, cx, cz); if (li < 0) break; const L = LINKS[li]; p.push(L.top, { link: -1, li }, ...(L.via || []).slice().reverse()); cx = L.base[0]; cz = L.base[1]; }
  if (b === 'office') p.push(DOOR_OUT, DOOR_IN);
  p.push([tx, tz]); return p;
}
function route(fx, fz, flv, tx, tz, tlv) {
  if (!NAV.ready) navBuild();
  const out = []; let cx = fx, cz = fz, lv = flv;
  for (const w of routeMacro(fx, fz, flv, tx, tz, tlv)) {
    if (w.link) { const L = LINKS[w.li], end = w.link > 0 ? L.top : L.base; out.push(w); cx = end[0]; cz = end[1]; lv = L.lo + (w.link > 0 ? 1 : 0); continue; }
    out.push(...navPath(cx, cz, w[0], w[1], lv)); cx = w[0]; cz = w[1];
  }
  return out;
}

// ---------------------------------------------------------------- navigation grid
// Built once from the scenery itself: every solid mesh between ankle and chest height becomes a collision box, the boxes are
// rasterised (grown by the body radius) into a grid per level, and walkers plan A* paths on it that are then pulled straight.
const NAV = { cell: 0.2, lv: [], ready: false, auto: 0, tris: 0 };
function navBuild() {
  NAV.ready = true;
  const c = NAV.cell, R = RAD + 0.02;
  for (let lv = 0; lv < LV_N; lv++) {
    const L = LEVELS[lv], x0 = L.x0, z0 = L.z0, nx = Math.ceil((L.x1 - L.x0) / c) + 1, nz = Math.ceil((L.z1 - L.z0) / c) + 1;
    NAV.lv[lv] = { x0, z0, nx, nz, g: new Uint8Array(nx * nz), raw: new Uint8Array(nx * nz) };
  }
  const bb = new T.Box3(), v = [new T.Vector3(), new T.Vector3(), new T.Vector3()];
  const mark = (N, x, z) => { const i = Math.round((x - N.x0) / c), j = Math.round((z - N.z0) / c); if (i >= 0 && j >= 0 && i < N.nx && j < N.nz) N.raw[j * N.nx + i] = 1; };
  // fill the cells a world-space triangle covers (cell centres inside it, or within half a cell of an edge)
  const tri = (N, a, b, d) => {
    const minx = Math.min(a.x, b.x, d.x), maxx = Math.max(a.x, b.x, d.x), minz = Math.min(a.z, b.z, d.z), maxz = Math.max(a.z, b.z, d.z);
    const i0 = Math.max(0, Math.floor((minx - N.x0) / c)), i1 = Math.min(N.nx - 1, Math.ceil((maxx - N.x0) / c)), j0 = Math.max(0, Math.floor((minz - N.z0) / c)), j1 = Math.min(N.nz - 1, Math.ceil((maxz - N.z0) / c));
    const hc = c * 0.5;
    const segD = (px, pz, ax, az, bx, bz) => { const dx = bx - ax, dz = bz - az, l2 = dx * dx + dz * dz; let t = l2 > 0 ? ((px - ax) * dx + (pz - az) * dz) / l2 : 0; t = Math.max(0, Math.min(1, t)); return Math.hypot(px - (ax + dx * t), pz - (az + dz * t)); };
    for (let j = j0; j <= j1; j++) for (let i = i0; i <= i1; i++) {
      if (N.raw[j * N.nx + i]) continue;
      const px = N.x0 + i * c, pz = N.z0 + j * c;
      const s1 = (b.x - a.x) * (pz - a.z) - (b.z - a.z) * (px - a.x), s2 = (d.x - b.x) * (pz - b.z) - (d.z - b.z) * (px - b.x), s3 = (a.x - d.x) * (pz - d.z) - (a.z - d.z) * (px - d.x);
      const inside = (s1 >= 0 && s2 >= 0 && s3 >= 0) || (s1 <= 0 && s2 <= 0 && s3 <= 0);
      if (inside || segD(px, pz, a.x, a.z, b.x, b.z) < hc || segD(px, pz, b.x, b.z, d.x, d.z) < hc || segD(px, pz, d.x, d.z, a.x, a.z) < hc) N.raw[j * N.nx + i] = 1;
    }
  };
  scene.updateMatrixWorld(true);
  scene.traverseVisible(o => {
    if (!o.isMesh || o.isInstancedMesh || o.userData.eid !== undefined || o.userData.noCol) return;
    for (let p = o.parent; p; p = p.parent) if (p.userData.noCol) return;
    const gt = o.geometry.type; if (gt === 'PlaneGeometry' || gt === 'RingGeometry' || gt === 'CircleGeometry') return;
    bb.setFromObject(o); if (!isFinite(bb.min.x) || !isFinite(bb.max.x)) return;
    const sx = bb.max.x - bb.min.x, sz = bb.max.z - bb.min.z, sy = bb.max.y - bb.min.y;
    if ((sx > 16 && sz > 5) || sy < 0.1) return;
    const lv = lvOfY(bb.min.y); if (lv < 0 || lv >= LV_N) return;
    // only things standing on the floor count; in the extra scenarios (levels close together, big statues) hanging parts are left out
    const fy = LVY(lv); if (bb.min.y - fy > (SCEN.id ? 0.6 : 1.25) || bb.max.y - fy < 0.22 || bb.min.y - fy < -0.3) return;
    const L = LEVELS[lv]; if (bb.max.x < L.x0 + 0.1 || bb.min.x > L.x1 - 0.1) return;
    if (bb.max.z < L.z0 - 0.3 || bb.min.z > L.z1 + 0.3) return;
    const N = NAV.lv[lv], pos = o.geometry.attributes.position, idx = o.geometry.index, n = idx ? idx.count : pos.count;
    if (!pos) return;
    NAV.auto++;
    const yLo = fy + 0.22, yHi = fy + 1.25;
    for (let k = 0; k + 2 < n; k += 3) {
      for (let m = 0; m < 3; m++) { const vi = idx ? idx.getX(k + m) : k + m; v[m].fromBufferAttribute(pos, vi).applyMatrix4(o.matrixWorld); }
      const ymin = Math.min(v[0].y, v[1].y, v[2].y), ymax = Math.max(v[0].y, v[1].y, v[2].y);
      if (ymax < yLo || ymin > yHi) continue;
      NAV.tris++; tri(N, v[0], v[1], v[2]);
    }
  });
  // hand-placed boxes, then grow everything by the body radius; the outer edge is a wall too
  for (let lv = 0; lv < LV_N; lv++) {
    const N = NAV.lv[lv], L = LEVELS[lv], nx = N.nx, nz = N.nz;
    for (const b of COLS) {
      if (b.lv !== lv) continue;
      const i0 = Math.max(0, Math.ceil((b.x0 - N.x0) / c)), i1 = Math.min(nx - 1, Math.floor((b.x1 - N.x0) / c)), j0 = Math.max(0, Math.ceil((b.z0 - N.z0) / c)), j1 = Math.min(nz - 1, Math.floor((b.z1 - N.z0) / c));
      for (let j = j0; j <= j1; j++) for (let i = i0; i <= i1; i++) N.raw[j * nx + i] = 1;
    }
    const kr = Math.ceil(R / c), K = []; for (let dj = -kr; dj <= kr; dj++) for (let di = -kr; di <= kr; di++) if (Math.hypot(di * c, dj * c) <= R) K.push([di, dj]);
    for (let j = 0; j < nz; j++) for (let i = 0; i < nx; i++) {
      if (!N.raw[j * nx + i]) continue;
      for (const [di, dj] of K) { const ii = i + di, jj = j + dj; if (ii >= 0 && jj >= 0 && ii < nx && jj < nz) N.g[jj * nx + ii] = 1; }
    }
    for (let j = 0; j < nz; j++) for (let i = 0; i < nx; i++) { const x = N.x0 + i * c, z = N.z0 + j * c; if (x < L.x0 + R || x > L.x1 - R || z < L.z0 + R || z > L.z1 - R) N.g[j * nx + i] = 1; }
  }
  pullStands();
}
// a stand point that ended up inside furniture moves to the nearest walkable spot; the object slot and the ring follow
function pullStands() {
  PROPS.forEach((p, i) => {
    if (!blocked(p.s[0], p.s[1], RAD, p.lv)) return;
    const nf = navFree(p.s[0], p.s[1], p.lv); if (Math.hypot(nf[0] - p.s[0], nf[1] - p.s[1]) > 1.2) return;
    p.s = nf; for (const o of p.ms) MISSIONS[o].s = nf;
    for (const sl of SLOTS) if (sl.type === 'obj' && sl.obj === i) { sl.x = nf[0]; sl.z = nf[1]; sl.rot = Math.atan2(p.l[0] - nf[0], p.l[1] - nf[1]); }
    if (RINGS[i]) RINGS[i].position.set(nf[0], LVY(p.lv) + 0.03, nf[1]);
  });
}
const navCell = (N, x, z) => [Math.max(0, Math.min(N.nx - 1, Math.round((x - N.x0) / NAV.cell))), Math.max(0, Math.min(N.nz - 1, Math.round((z - N.z0) / NAV.cell)))];
const navFreeCell = (N, i, j) => i >= 0 && j >= 0 && i < N.nx && j < N.nz && !N.g[j * N.nx + i];
function navNearest(N, i, j, maxR = 16) {
  if (navFreeCell(N, i, j)) return [i, j];
  for (let r = 1; r <= maxR; r++) {
    let best = null, bd = 1e9;
    for (let dj = -r; dj <= r; dj++) for (let di = -r; di <= r; di++) { if (Math.max(Math.abs(di), Math.abs(dj)) !== r || !navFreeCell(N, i + di, j + dj)) continue; const d = di * di + dj * dj; if (d < bd) { bd = d; best = [i + di, j + dj]; } }
    if (best) return best;
  }
  return null;
}
// nearest walkable point to (x, z) on a level, for clicks that land on furniture
function navFree(x, z, lv) {
  if (!NAV.ready) navBuild();
  const N = NAV.lv[lv]; if (!N) return [x, z];
  const [i, j] = navCell(N, x, z); const n = navNearest(N, i, j); if (!n) return [x, z];
  return (n[0] === i && n[1] === j) ? [x, z] : [N.x0 + n[0] * NAV.cell, N.z0 + n[1] * NAV.cell];
}
function navSight(N, a, b) {
  const d = Math.hypot(b[0] - a[0], b[1] - a[1]), n = Math.max(1, Math.ceil(d / 0.1));
  for (let k = 0; k <= n; k++) { const x = a[0] + (b[0] - a[0]) * k / n, z = a[1] + (b[1] - a[1]) * k / n; const i = Math.round((x - N.x0) / NAV.cell), j = Math.round((z - N.z0) / NAV.cell); if (!navFreeCell(N, i, j)) return false; }
  return true;
}
// A* on the level grid from (x0, z0) to (x1, z1); returns waypoints [x, z] ending at the exact target
function navPath(x0, z0, x1, z1, lv) {
  const N = NAV.lv[lv]; if (!N) return [[x1, z1]];
  const c = NAV.cell, sC = navNearest(N, ...navCell(N, x0, z0)), tC = navNearest(N, ...navCell(N, x1, z1));
  if (!sC || !tC) return [[x1, z1]];
  if (navSight(N, [x0, z0], [x1, z1])) return [[x1, z1]];
  const nx = N.nx, n = nx * N.nz, s = sC[1] * nx + sC[0], t = tC[1] * nx + tC[0];
  const gS = new Float32Array(n).fill(1e9), fS = new Float32Array(n), par = new Int32Array(n).fill(-1), closed = new Uint8Array(n);
  const heap = []; const push = (k) => { heap.push(k); let i = heap.length - 1; while (i > 0) { const p = (i - 1) >> 1; if (fS[heap[p]] <= fS[heap[i]]) break; [heap[p], heap[i]] = [heap[i], heap[p]]; i = p; } };
  const pop = () => { const top = heap[0], last = heap.pop(); if (heap.length) { heap[0] = last; let i = 0; for (;;) { const l = i * 2 + 1, r = l + 1; let m = i; if (l < heap.length && fS[heap[l]] < fS[heap[m]]) m = l; if (r < heap.length && fS[heap[r]] < fS[heap[m]]) m = r; if (m === i) break; [heap[m], heap[i]] = [heap[i], heap[m]]; i = m; } } return top; };
  const h = (k) => { const dx = Math.abs((k % nx) - tC[0]), dz = Math.abs(Math.floor(k / nx) - tC[1]); return Math.max(dx, dz) + 0.4142 * Math.min(dx, dz); };
  gS[s] = 0; fS[s] = h(s); push(s);
  let found = false, it = 0;
  while (heap.length && it++ < 400000) {
    const k = pop(); if (k === t) { found = true; break; } if (closed[k]) continue; closed[k] = 1;
    const i = k % nx, j = (k - i) / nx;
    for (let dj = -1; dj <= 1; dj++) for (let di = -1; di <= 1; di++) {
      if (!di && !dj) continue; const ni = i + di, nj = j + dj; if (!navFreeCell(N, ni, nj)) continue;
      if (di && dj && (!navFreeCell(N, i + di, j) || !navFreeCell(N, i, j + dj))) continue; // no corner cutting
      const nk = nj * nx + ni; if (closed[nk]) continue;
      const ng = gS[k] + (di && dj ? 1.4142 : 1);
      if (ng < gS[nk]) { gS[nk] = ng; fS[nk] = ng + h(nk); par[nk] = k; push(nk); }
    }
  }
  if (!found) return [[x1, z1]];
  const cells = []; for (let k = t; k >= 0; k = par[k]) cells.push(k); cells.reverse();
  const W = k => [N.x0 + (k % nx) * c, N.z0 + Math.floor(k / nx) * c];
  // pull the string: keep the farthest cell visible from the last kept point
  const out = []; let a = [x0, z0], i = 0;
  while (i < cells.length) { let j = cells.length - 1; while (j > i && !navSight(N, a, W(cells[j]))) j--; a = W(cells[j]); out.push(a); i = j + 1; }
  const last = out[out.length - 1];
  if (Math.hypot(last[0] - x1, last[1] - z1) > 0.05) { if (out.length > 1 && navSight(N, out[out.length - 2], [x1, z1])) out.pop(); out.push([x1, z1]); }
  return out;
}

// ---------------------------------------------------------------- slots where guests hang out
const TABLES = [[-6, -3.2], [-1.2, -0.8], [3.2, -7], [-8.5, 1.0], [10.5, 0.8], [12.3, 7.5], [-5.5, 4.6], [1.0, 8.2], [-12.0, -2.4], [11.6, -4.6]];
const DECK_TABLES = [[6.3, -14.6], [-12.6, -12.4], [-6.8, -11.2]];
// what a slot type makes you do: anim id, how long guests stay, how often a guest picks it on a level that offers it
const SEAT_ANIM = { sit: 7, lie: 8, piano: 9, yoga: 11, cards: 12, tub: 15, bean: 16, chess: 17, selfie: 18, slot: 20, dance: 3 };
const SEAT_LABEL = { sit: 'Sentar', lie: 'Deitar na espreguiçadeira', piano: 'Tocar piano', yoga: 'Fazer yoga', cards: 'Jogar cartas', tub: 'Entrar na jacuzzi', bean: 'Deitar no pufe', chess: 'Jogar xadrez', selfie: 'Tirar uma selfie', slot: 'Jogar no caça-níqueis' };
const SLOT_STAY = { dance: 8, sit: 14, lie: 14, piano: 16, yoga: 18, cards: 22, tub: 22, bean: 20, chess: 24, selfie: 5, slot: 10 };
const SLOT_W = { talk: 5, dance: 3, bar: 2.5, view: 2, sit: 1.5, lie: 1, piano: 0.3, yoga: 2, cards: 2.5, tub: 2, bean: 2, chess: 1.2, selfie: 1, slot: 2 };
const SLOTS = [];
// what guests do standing at a spot, by kind of spot: each scenario's rotinas (anims 22-25 and the usual ones); the rooftop's here
const ROTINAS0 = { view: [22, 23, 0, 0] };
const rotinasFor = type => ((SCEN.id ? SCEN.sc && SCEN.sc.rotinas : ROTINAS0) || {})[type];
// a player left standing does what a guest at the nearest spot would (chat, or the scenario's routine at a view)
function idleAnimAt(x, z, lv) {
  let best = null, bd = 1.3; for (const s of SLOTS) { if (s.lv !== lv || (s.type !== 'view' && s.type !== 'talk')) continue; const d = Math.hypot(s.x - x, s.z - z); if (d < bd) { bd = d; best = s; } }
  const ro = best && best.type === 'view' ? rotinasFor('view') || [0] : rotinasFor('talk') || [4];
  return ro[Math.floor(Math.random() * ro.length)];
}
let RINGS = []; // mission rings on the floor (built once the scene exists, see buildRings)
function addSlot(x, z, fx, fz, type, obj = -1, lv = 0) { SLOTS.push({ x, z, rot: Math.atan2(fx - x, fz - z), type, obj, lv }); }
TABLES.forEach(([cx, cz], ti) => {
  const n = ti === 9 ? 3 : 4;
  for (let i = 0; i < n; i++) { const a = i * Math.PI * 2 / n + 0.4; addSlot(cx + Math.cos(a) * 0.85, cz + Math.sin(a) * 0.85, cx, cz, 'talk'); }
});
[-10.4, -9.3, -8.3, -6.6, -5.6, -4.6].forEach(x => addSlot(x, -5.8, x, -7, 'bar'));
for (const x of [1.9, 3.2, 4.5, 5.8, 7.1]) for (const z of [1.9, 3.2, 4.5, 5.8]) addSlot(x, z, 4.5, 4, 'dance');
[[-11.2, 6.9], [-9, 6.9], [-12.6, 4.0], [-12.6, 5.6], [-8.5, 4.2], [-10, 3.4]].forEach(([x, z]) => addSlot(x, z, -10, 5, 'talk'));
addSlot(0.5, -3.4, 1.5, -4, 'talk'); addSlot(2.5, -3.4, 1.5, -4, 'talk');
addSlot(-7.5, 9.0, -7.5, 12, 'view'); addSlot(5, 9.0, 5, 12, 'view'); addSlot(14.0, 1.5, 17, 1.5, 'view'); addSlot(-14.0, -1.0, -17, -1, 'view');
// seats on the lounge sofas (facing the way the sofa faces)
[-11.3, -10.3, -9.3, -8.3].forEach(x => addSlot(x, 8.0, x, 12, 'sit'));
[3.7, 4.7, 5.7].forEach(z => addSlot(-13.85, z, -10, z, 'sit'));
addSlot(-7.2, 6.6, -9.0, 7.6, 'sit');
// upper deck
DECK_TABLES.forEach(([cx, cz], ti) => { const n = ti === 2 ? 3 : 4; for (let i = 0; i < n; i++) { const a = i * Math.PI * 2 / n + 0.9; addSlot(cx + Math.cos(a) * 0.85, cz + Math.sin(a) * 0.85, cx, cz, 'talk', -1, 1); } });
[-3.6, -1.2, 1.2, 3.6].forEach(x => addSlot(x, -12.5, x, -16, 'lie', -1, 1));
for (let i = 0; i < 3; i++) { const a = i * Math.PI * 2 / 3 + Math.PI / 6; for (const d of [-0.5, 0.5]) { const t = a + d * 0.3; addSlot(-10.2 + Math.cos(t) * 1.95, -16.6 + Math.sin(t) * 1.95, -10.2, -16.6, 'sit', -1, 1); } }
[-11.2, -4.5, 4.5, 9.5].forEach(x => addSlot(x, -9.75, x, -6, 'view', -1, 1));
addSlot(-6.4, -15.6, 0, -17.9, 'view', -1, 1); addSlot(5.6, -16.4, 0, -16.4, 'view', -1, 1);
[8.0, 9.0, 10.0].forEach(x => addSlot(x, -12.0, x, -13.5, 'bar', -1, 1));
addSlot(-9.5, -10.55, -9.5, -12, 'piano', -1, 1);
setMissions(buildMap0Missions());
PROPS.forEach((p, i) => addSlot(p.s[0], p.s[1], p.l[0], p.l[1], 'obj', i, p.lv));
// seat heights matched to the furniture (hips above the floor) and seat spots pulled to the front edge of deep benches
for (const s of SLOTS) {
  if (s.type === 'sit' && s.lv === 0) s.hy = 0.52;
  if (s.type === 'sit' && s.lv === 1 && Math.hypot(s.x + 10.2, s.z + 16.6) < 2.3) { const a = Math.atan2(s.z + 16.6, s.x + 10.2); s.x = -10.2 + Math.cos(a) * 1.76; s.z = -16.6 + Math.sin(a) * 1.76; s.hy = 0.67; }
  if (s.type === 'cards' || s.type === 'chess' || s.type === 'piano') s.hy = 0.56;
}

// ---------------------------------------------------------------- outfits
const SUITS = [[0x1f2a44, 'terno azul-marinho'], [0x7f848c, 'terno cinza'], [0x1b1b1f, 'terno preto'], [0xece6da, 'smoking branco'], [0x5a4330, 'terno marrom'], [0x2f4a3a, 'terno verde-escuro'], [0x3b4f7a, 'terno azul'], [0xa89f8c, 'terno bege'], [0x5b2232, 'paletó bordô']];
const DRESSES = [[0xc8322f, 'vestido vermelho'], [0xe9c33b, 'vestido amarelo'], [0x1f8a78, 'vestido verde-água'], [0x2c7a4b, 'vestido verde'], [0x1b1b22, 'vestido preto'], [0xd9b77a, 'vestido dourado'], [0x6b3f8c, 'vestido roxo'], [0x2e5fa8, 'vestido azul'], [0xe7a3a9, 'vestido rosa'], [0xf1ece2, 'vestido branco']];
const SKIN = [0xf3d0b0, 0xe6b48f, 0xcf946c, 0xa36d4b, 0x7a4e33, 0x5a3725];
const HAIR = [[0x1a1411, ''], [0x3b2a1e, ''], [0x6b4a2b, ''], [0xd9b46a, ', cabelo loiro'], [0xa9a9a9, ', cabelo grisalho'], [0x8a3a22, ', cabelo ruivo']];
const TIES = [0x8b1e2d, 0x1e3a8b, 0x111111, 0xc9a227, 0x2c6e49, 0x6b3f8c];
// height and build vary by guest (from their own little random stream, so the rest of the outfit is unchanged);
// the fixed cast keeps h = 1, bw = 1 since their poses are placed by hand
function outfitFor(seed, id, st) {
  const o = outfitFor0(seed, id, st);
  const free = o.h === undefined;
  if (free) { const r = mulberry32((seed * 3571 + id * 2659 + 17) >>> 0); o.h = o.dress ? 0.94 + r() * 0.07 : 0.97 + r() * 0.08; o.bw = 0.94 + r() * 0.12; }
  // the face, from a seed of its own so outfits stay as they were: brows, nose, lipstick and blush, beard style,
  // and for the random guests (not the scripted ones) a few more hairstyles
  if (o.browW === undefined) {
    const r = mulberry32((seed * 7919 + id * 4241 + 29) >>> 0);
    o.browW = 0.7 + r() * 0.7; o.browT = -0.16 + r() * 0.3; o.nose = 0.85 + r() * 0.35;
    if (o.dress) { o.lipC = pick([0x9b3a3a, 0xb0203a, 0x7a2a48, 0xb8706a, 0xc85a78], r); o.blush = r() < 0.45; }
    else { const k = r(); o.beardStyle = o.beard ? (k < 0.5 ? 'full' : k < 0.75 ? 'goatee' : 'mustache') : k < 0.1 ? 'mustache' : ''; }
    const h = r();
    if (free && !o.hat) {
      if (!o.dress && o.hairStyle === 'short') { if (h < 0.15) o.hairStyle = 'bald'; else if (h < 0.27) o.hairStyle = 'curly'; }
      else if (o.dress && (o.hairStyle === 'long' || o.hairStyle === 'wavy') && h < 0.25) { o.hairStyle = 'curly'; o.bangs = false; }
    }
    o.eyeC = pick([0x4a2c18, 0x3a2412, 0x6b4a22, 0x2f5a7a, 0x4a6a3a, 0x5a5040], r);
  }
  // Independente do papel e do sorteio de roupas. O elenco fixo mantém altura e corpo.
  const face = mulberry32((seed * 6737 + id * 3067 + 51) >>> 0);
  o.headProportions = [.94 + face() * .12, .97 + face() * .06, .95 + face() * .10];
  o.faceForm = (o.dress ? 0 : 2) + Math.floor(face() * 2);
  return o;
}
function outfitFor0(seed, id, st) {
  const base = { satin: false, accent: 0xd9a441, shoe: 0x1b1b1f, necklace: false, earring: false, clutch: false, beard: false, bow: false, pocket: 0, glass: false, drink: 0xf2c14e, gown: false };
  if (st && id === st.bm) return Object.assign(base, { dress: false, vestOnly: true, apron: 0x18181e, main: 0x24242c, pants: 0x141418, shirt: 0xf4f1ea, tie: 0x8b1e2d, bow: true, skin: SKIN[3], hair: 0x1a1411, hairStyle: 'short', prop: 'shaker', name: 'barman' });
  if (st && id === st.ho) return Object.assign(base, { dress: false, boutonniere: 0xc8322f, main: 0xf3ede0, pants: 0x1b1b1f, shirt: 0xffffff, tie: 0x111111, bow: true, skin: SKIN[1], hair: 0xa9a9a9, hairStyle: 'quiff', glass: 'coupe', drink: 0xffe2a0, pocket: 0xc8322f, name: 'anfitrião de smoking branco' });
  if (st && st.sx) { const k = st.sx.indexOf(id); if (k >= 0 && STATICS[k]) { const o = Object.assign({ shirt: 0xf6f3ec, tie: 0x111111, hairStyle: 'short', hair: 0x1a1411, h: 1, bw: 1 }, base, STATICS[k].outfit); o.skin = typeof o.skin === 'number' && o.skin < 10 ? SKIN[o.skin] : (o.skin ?? SKIN[1]); return o; } }
  const r = mulberry32((seed * 7919 + id * 104729) >>> 0); r(); r();
  if (SCEN.id) {
    // the scenario's wardrobe (see guardaRoupa in each scenario): its suits, dresses, glasses and extras such as masks and hats
    const gr = (SCEN.sc && SCEN.sc.guardaRoupa) || {};
    const dress = r() < (gr.vestidoChance ?? 0.5);
    const [main, nm] = pick(dress ? (gr.vestidos || DRESSES) : (gr.ternos || SUITS), r);
    const [hair, hn] = pick(HAIR, r);
    const o = Object.assign(base, { dress, main, skin: pick(SKIN, r), hair, shirt: 0xf6f3ec, tie: pick(TIES, r) });
    if (dress) { o.gown = r() < (gr.longo ?? 0.55); o.satin = r() < 0.5; o.hairStyle = pick(['long', 'long', 'bun', 'bob', 'bun'], r); o.accent = pick([0xd9a441, 0xc9ced6, 0x1b1b1f], r); o.shoe = pick([0x1b1b1f, 0xd9a441, main], r); o.necklace = r() < 0.45; o.earring = r() < 0.7; o.clutch = r() < 0.4; }
    else { o.pants = r() < 0.75 ? main : 0x1b1b1f; o.hairStyle = pick(['short', 'quiff'], r); o.beard = r() < 0.25; o.bow = r() < 0.35; o.pocket = r() < 0.4 ? pick([0xf6f3ec, 0xc8322f, 0xd9a441], r) : 0; }
    o.glass = r() < (gr.taca ?? 0.6) ? pick(gr.tacas || ['wine', 'coupe', 'tumbler'], r) : false;
    o.drink = pick(gr.drinks || DRINKS, r);
    o.name = nm + hn;
    if (gr.extra) { try { gr.extra(o, r); } catch (e) { } }
    return o;
  }
  const dress = r() < 0.5;
  const [main, nm] = pick(dress ? DRESSES : SUITS, r);
  const [hair, hn] = pick(HAIR, r);
  const o = Object.assign(base, { dress, main, skin: pick(SKIN, r), hair, shirt: 0xf6f3ec, tie: pick(TIES, r) });
  if (dress) {
    o.gown = r() < 0.55; o.satin = r() < 0.5; o.sequin = r() < 0.3; if (o.sequin) o.satin = false;
    o.hairStyle = pick(['long', 'wavy', 'bun', 'bob', 'ponytail', 'long', 'bun', 'wavy'], r); o.bangs = o.hairStyle !== 'bun' && r() < 0.45;
    o.accent = pick([0xd9a441, 0xc9ced6, 0x1b1b1f], r); o.shoe = pick([0x1b1b1f, 0xd9a441, main], r);
    o.necklace = r() < 0.45; o.earring = r() < 0.7; o.clutch = r() < 0.4; o.bracelet = r() < 0.5 ? (r() < 0.5 ? 'L' : 'R') : false; o.sunglasses = r() < 0.15;
  } else {
    o.pants = r() < 0.75 ? main : 0x1b1b1f; o.hairStyle = pick(['short', 'quiff', 'side', 'short', 'quiff', 'side'], r);
    o.beard = r() < 0.25; o.bow = main === 0xece6da || (main === 0x1b1b1f && r() < 0.5);
    if (main === 0x1b1b1f && r() < 0.3) o.shirt = 0x2a2a30;
    o.pocket = r() < 0.4 ? pick([0xf6f3ec, 0xc8322f, 0xd9a441], r) : 0;
    o.vest = r() < 0.3 ? pick([0x2a2a30, 0x5b2232, 0x8a8f99, new T.Color(main).multiplyScalar(0.6).getHex()], r) : 0;
    o.watch = r() < 0.55 ? (r() < 0.5 ? 'gold' : 'steel') : false; o.sunglasses = r() < 0.3;
  }
  o.glass = r() < 0.6 ? pick(['wine', 'coupe', 'tumbler'], r) : false;
  o.drink = pick(DRINKS, r);
  o.name = nm + hn;
  return o;
}

// ---------------------------------------------------------------- simulation (runs on the host / solo)
class Sim {
  constructor(o) {
    this.seed = o.seed >>> 0; this.round = o.round || 1;
    this.ru = RULES[o.rule] ? o.rule : null; this.rt = this.ru === 'duas' ? 180 : ROUND_T; this.bl = this.ru === 'duas' ? 2 : 1; this.sh1 = null; this.pd = 0; this.pt = 0;
    this.ap = this.ru === 'apagao' ? Math.round(60 + mulberry32(this.seed ^ 0x2545f491)() * (this.rt - 120)) : -1; // the second of play the lights fail
    this.demo = !!o.demo; this.map = o.map ?? SCEN.id; this.night = !!o.night; this.lg = [];
    const rng = this.rng = mulberry32(this.seed);
    this.ph = this.demo ? 'demo' : 'brief'; this.t = this.demo ? 0 : BRIEF_T; this.time = 0;
    this.slots = SLOTS.map(s => ({ ...s, busy: -1 }));
    const guests = o.guests || [];
    // as many guests as the map asks for, as long as there are spots for everybody to stand
    const freeN = SLOTS.filter(s => s.type !== 'obj').length;
    const nN = Math.max(4, Math.min(SCEN.id ? (SCEN.sc.convidados || 28) : NPC_N, freeN - guests.length - 4));
    const total = nN + 2 + STATICS.length + guests.length;
    const ids = shuffle([...Array(total).keys()], rng);
    this.ents = new Array(total);
    let k = 0;
    const mk = (id, extra) => (this.ents[id] = Object.assign({ id, x: 0, z: 0, y: 0, lv: 0, lk: null, rot: 0, anim: 0, dead: false, kind: 'npc', role: 'npc', peer: null, speed: 1.25 + rng() * 0.3, st: 'idle', timer: rng() * 4, path: [], slot: -1, obj: -1, ov: 0, prog: 0, stuck: 0, lastD: 1e9, todo: [], waitFor: -1 }, extra));
    this.bm = ids[k++]; this.ho = ids[k++];
    if (SCEN.id) {
      // in the extra scenarios the barman and the host stand at two talk spots of the ground level
      const picks = []; this.slots.forEach((s, i) => { if (s.type === 'talk' && s.lv === 0 && picks.length < 2) picks.push(i); });
      [this.bm, this.ho].forEach((id, n) => { const si = picks[n]; if (si === undefined) { mk(id, { x: 0, z: 0, rot: 0, kind: 'static', anim: 4 }); return; } const s = this.slots[si]; s.busy = id; mk(id, { x: s.x, z: s.z, lv: s.lv, y: LVY(s.lv), rot: s.rot, kind: 'static', anim: 4, slot: si }); });
    } else {
      mk(this.bm, { x: -7.5, z: -8.4, rot: 0, kind: 'static', anim: 4 });
      mk(this.ho, { x: 1.5, z: -4.0, rot: 0, kind: 'static', anim: 4 });
    }
    this.sx = STATICS.map(d => { const id = ids[k++]; mk(id, { x: d.x, z: d.z, lv: d.lv, y: LVY(d.lv) + (d.y || 0), rot: d.rot, kind: 'static', anim: d.anim }); return id; });
    this.pm = {}; this.rl = {}; this.nm = {};
    // the agent's missions sit on three neighbouring levels, so the round is about moving between floors, not crossing all six
    const b0 = Math.floor(rng() * Math.max(1, LV_N - 2));
    // one act per prop, so the six missions of a round are spread over different objects
    this.ms = []; { const used = new Set(); let order = shuffle(MISSIONS.map((_, i) => i).filter(i => MISSIONS[i].lv >= b0 && MISSIONS[i].lv <= b0 + 2), rng);
      if (SCEN.id) { const nat = order.filter(i => MISSIONS[i].fx && MISSIONS[i].fx.k === 'scen'), gen = order.filter(i => !(MISSIONS[i].fx && MISSIONS[i].fx.k === 'scen')); order = nat.slice(0, 4).concat(gen, nat.slice(4)); }
      for (const i of order) { const p = MISSIONS[i].p; if (used.has(p)) continue; used.add(p); this.ms.push(i); if (this.ms.length >= MS_N) break; } }
    // one mission of the round needs a parcel fetched first from another object (fetching it leaves no trace)
    this.ts = null; this.got = false;
    if (this.ms.length) {
      const o = this.ms[Math.floor(rng() * this.ms.length)], m = MISSIONS[o], used = new Set(this.ms.map(i => MISSIONS[i].p));
      const far = PROPS.map((_, i) => i).filter(i => !used.has(i) && Math.abs(PROPS[i].lv - m.lv) <= 1 && Math.hypot(PROPS[i].s[0] - m.s[0], PROPS[i].s[1] - m.s[1]) > 5);
      const cands = far.length ? far : PROPS.map((_, i) => i).filter(i => !used.has(i) && Math.abs(PROPS[i].lv - m.lv) <= 1);
      if (cands.length) this.ts = [o, pick(cands, rng)];
    }
    this.agentId = -1;
    for (const g of guests) {
      const id = ids[k++];
      mk(id, { kind: g.bot ? 'bot' : 'player', role: g.role === 'a' ? 'agent' : 'acc', peer: g.peer || null, speed: g.bot ? 1.3 + rng() * 0.25 : P_SPEED });
      if (g.role === 'a') this.agentId = id;
      if (g.peer) { this.pm[g.peer] = id; this.rl[g.peer] = g.role; this.nm[g.peer] = g.name || 'Jogador'; }
      if (g.bot) this.ents[id].todo = g.role === 'a' ? shuffle(this.ms.slice(), rng) : [];
    }
    while (k < total) mk(ids[k++]);
    this.sniper = o.sniper || null;
    if (this.sniper && this.sniper.peer) { this.rl[this.sniper.peer] = 's'; this.nm[this.sniper.peer] = this.sniper.name || 'Sniper'; }
    // spawn on free non-object slots
    const free = shuffle(this.slots.map((s, i) => i).filter(i => this.slots[i].type !== 'obj'), rng);
    for (const e of this.ents) {
      if (e.kind === 'static') continue;
      // players start on the two lower levels, where the stair up is easy to find
      let si = -1;
      if (e.kind === 'player') { const j = free.findIndex(i => this.slots[i].lv <= 1 && this.slots[i].type === 'talk'); si = j >= 0 ? free.splice(j, 1)[0] : free.pop(); }
      else si = free.pop();
      const s = this.slots[si];
      e.x = s.x; e.z = s.z; e.lv = s.lv; e.y = LVY(s.lv); e.rot = s.rot; e.slot = si; s.busy = e.id; this.arrive(e, true);
      if (e.kind === 'player') { s.busy = -1; e.slot = -1; e.anim = 0; }
    }
    this.dn = []; this.tells = []; this.tq = []; this.sh = null; this.w = null; this.why = null; this.mk = []; this.ot = 0;
    this.lu = {}; this.dz = []; this.laser = null; // accomplices: seconds under the laser and in the notebook, who used the distraction
    this.sc = o.sc || {};
    this.near = PROPS.map(() => new Map());
    // the object spot of each prop, so a guest standing there can make way for a player who comes close
    this.propSlot = PROPS.map((_, i) => this.slots.findIndex(s => s.type === 'obj' && s.obj === i)); this.yieldT = 0;
    this.ai = this.sniper && this.sniper.ai ? new AISniper(this) : null;
    this._st = null;
  }
  arrive(e, initial) {
    const s = this.slots[e.slot];
    e.trot = s.type === 'dance' ? this.rng() * Math.PI * 2 : s.rot;
    if (initial) e.rot = e.trot;
    if (s.type === 'obj' && !initial) {
      e.st = 'act'; e.obj = e.wantM >= 0 && MISSIONS[e.wantM].p === s.obj ? e.wantM : PROPS[s.obj].ms[Math.floor(this.rng() * PROPS[s.obj].ms.length)]; e.anim = MISSIONS[e.obj].ga;
      // everyone (bots, guests, the players) takes a span drawn from the gesture of the act
      e.timer = e.kind === 'bot' ? botActTime(e.obj, this.round, this.rng) : actDur(e.obj, this.rng());
      return;
    }
    e.st = 'idle'; e.obj = -1;
    e.timer = (SLOT_STAY[s.type] || 6) + this.rng() * 14 + (initial ? this.rng() * 6 : 0);
    // a robot agent mingles a little between missions, like a person would, but not for half a minute
    if (e.kind === 'bot' && e.role === 'agent' && !initial) e.timer = Math.min(e.timer, e.waitFor >= 0 ? 3 + this.rng() * 4 : 4 + this.rng() * 8);
    e.anim = s.type === 'talk' ? 4 : s.type === 'bar' ? (this.rng() < 0.5 ? 6 : 4) : (SEAT_ANIM[s.type] ?? 0);
    const ro = s.type !== 'bar' && rotinasFor(s.type); if (ro && (e.anim === 0 || e.anim === 4)) e.anim = ro[Math.floor(this.rng() * ro.length)];
  }
  pickNext(e) {
    const rng = this.rng;
    let want = -1;
    if (e.kind === 'bot' && this.ph === 'play') {
      if (e.role === 'agent') {
        // the delivery of the two-step mission waits for the parcel: aim for the parcel first
        const fetchFirst = o => this.ts && !this.got && o === this.ts[0] ? PROPS[this.ts[1]].ms[0] : o;
        // like a person with the list in hand: mostly the closest pending mission (a floor away counts as a long walk),
        // now and then another one, so a human sniper in training cannot read the route
        const nearest = os => os.reduce((b, o) => { const m = MISSIONS[o], c = Math.hypot(m.s[0] - e.x, m.s[1] - e.z) + 8 * Math.abs(m.lv - e.lv); return c < b[1] ? [o, c] : b; }, [os[0], 1e9])[0];
        if (e.waitFor >= 0 && (e.todo.includes(e.waitFor) || (this.ts && !this.got && MISSIONS[e.waitFor].p === this.ts[1]))) want = fetchFirst(e.waitFor); else if (e.todo.length && rng() < 0.8) want = fetchFirst(rng() < 0.75 ? nearest(e.todo.map(fetchFirst)) : e.todo[Math.floor(rng() * e.todo.length)]); e.waitFor = -1;
      }
      else if (rng() < 0.4) want = Math.floor(rng() * MISSIONS.length);
    } else if (rng() < 0.20) want = Math.floor(rng() * MISSIONS.length); // guests browse and touch objects often enough that the agent blends right in
    let si = -1;
    e.wantM = -1;
    if (want >= 0) {
      const i = this.slots.findIndex(s => s.type === 'obj' && s.obj === MISSIONS[want].p);
      if (i >= 0 && this.slots[i].busy < 0) { si = i; e.wantM = want; }
      // someone is at the object: a robot agent does something else for a moment and comes back to it, instead of giving up
      // (hanging around the object would give it away)
      else if (i >= 0 && e.kind === 'bot' && e.role === 'agent') e.waitFor = want;
    }
    if (si < 0) {
      // mostly stay on the current level (and do whatever this level offers) so the stairs do not jam
      const sameLv = rng() < 0.82;
      let cands = [];
      if (sameLv) {
        const here = this.slots.filter(s => s.lv === e.lv && s.busy < 0 && s.type !== 'obj');
        const types = [...new Set(here.map(s => s.type))]; const w = types.map(t => SLOT_W[t] || 1); const tot = w.reduce((a, b) => a + b, 0);
        let r = rng() * tot, type = types[0]; for (let i = 0; i < types.length; i++) { r -= w[i]; if (r <= 0) { type = types[i]; break; } }
        this.slots.forEach((s, i) => { if (s.type === type && s.busy < 0 && s.lv === e.lv) cands.push(i); });
      } else {
        const r = rng(); const type = r < 0.3 ? 'talk' : r < 0.42 ? 'dance' : r < 0.52 ? 'bar' : r < 0.6 ? 'view' : r < 0.66 ? 'sit' : r < 0.7 ? 'lie' : r < 0.74 ? 'yoga' : r < 0.8 ? 'cards' : r < 0.85 ? 'tub' : r < 0.9 ? 'bean' : r < 0.94 ? 'chess' : r < 0.98 ? 'slot' : 'selfie';
        this.slots.forEach((s, i) => { if (s.type === type && s.busy < 0 && Math.abs(s.lv - e.lv) <= 2) cands.push(i); });
      }
      if (!cands.length) this.slots.forEach((s, i) => { if (s.type === 'talk' && s.busy < 0 && s.lv === e.lv) cands.push(i); });
      if (!cands.length) { e.timer = 2; return; }
      let best = -1, bd = 1e9;
      for (let n = 0; n < 3; n++) { const i = pick(cands, rng); const s = this.slots[i]; const d = Math.hypot(s.x - e.x, s.z - e.z) + (s.lv !== e.lv ? 12 : 0) + rng() * 6; if (d < bd) { bd = d; best = i; } }
      si = best;
    }
    if (e.slot >= 0 && this.slots[e.slot].busy === e.id) this.slots[e.slot].busy = -1;
    e.slot = si; this.slots[si].busy = e.id;
    const s = this.slots[si];
    e.path = route(e.x, e.z, e.lv, s.x, s.z, s.lv); e.st = 'walk'; e.anim = 1; e.stuck = 0; e.lastD = 1e9; e.rerouted = false;
  }
  // A guest of the computer at an object finishes the gesture and leaves within a few seconds when any player (or robot
  // player) comes close, so the object is free again; every player gets this, not just the agent, so it gives nothing away.
  makeWay() {
    for (const p of this.ents) {
      if (p.dead || (p.kind !== 'player' && p.kind !== 'bot') || p.lk) continue;
      PROPS.forEach((m, pi) => {
        const si = this.propSlot[pi]; if (si < 0) return;
        const sl = this.slots[si]; if (sl.busy < 0 || sl.busy === p.id || Math.abs(p.y - LVY(m.lv)) > 0.5 || Math.hypot(p.x - sl.x, p.z - sl.z) > 2.2) return;
        const g = this.ents[sl.busy]; if (!g || g.kind !== 'npc') return;
        if (g.st === 'act') g.timer = Math.min(g.timer, 0.8 + this.rng() * 1.7);
        else if (g.st === 'idle' && g.slot === si) g.timer = Math.min(g.timer, 0.4);
      });
    }
  }
  // is the entrance of stair li free for someone starting in direction dir?
  stairFree(li, dir, me) {
    for (const o of this.ents) if (o !== me && o.lk && o.lk.li === li && ((dir > 0 && o.lk.s < 0.1) || (dir < 0 && o.lk.s > 0.9))) return false;
    return true;
  }
  // advance an entity along its stair; returns true while still on it
  stepLink(e, speed, dt) {
    const l = e.lk; l.s += l.dir * speed * dt / ((LINKS[l.li] && LINKS[l.li].len) || LINK_LEN);
    const done = l.dir > 0 ? l.s >= 1 : l.s <= 0;
    const s = Math.max(0, Math.min(1, l.s)), p = linkPos(s, l.li), q = linkPos(Math.max(0, Math.min(1, s + l.dir * 0.01)), l.li);
    e.x = p.x; e.y = p.y; e.z = p.z; e.rot = lerpAngle(e.rot, Math.atan2(q.x - p.x, q.z - p.z), 1 - Math.exp(-dt * 12)); e.anim = 1;
    if (done) { e.lv = LINKS[l.li].lo + (l.dir > 0 ? 1 : 0); e.y = LVY(e.lv); e.lk = null; }
    return !done;
  }
  stepAI(e, dt) {
    if (e.dead) return;
    if (e.ov > 0) { e.ov -= dt; if (e.ov <= 0) e.anim = e.ovA !== undefined ? e.ovA : e.kind === 'static' ? 4 : e.anim === 6 ? 4 : e.anim; e.ovA = e.ov > 0 ? e.ovA : undefined; }
    if (e.kind === 'static') return;
    if (e.st === 'climb') {
      if (!this.stepLink(e, e.speed * 1.15, dt)) { e.st = 'walk'; e.stuck = 0; e.lastD = 1e9; const g = this.slots[e.slot]; if (!e.path.length) this.pickNext(e); else if (g && !e.path.some(w => w.link)) e.path = route(e.x, e.z, e.lv, g.x, g.z, g.lv); }
      return;
    }
    if (e.st === 'walk') {
      const wp = e.path[0];
      if (!wp) { this.pickNext(e); return; }
      if (wp.link) {
        if (!this.stairFree(wp.li, wp.link, e)) { e.anim = 0; e.stuck += dt; if (e.stuck > 8) { e.path.shift(); e.stuck = 0; } return; }
        e.path.shift(); e.st = 'climb'; e.lk = { dir: wp.link, s: wp.link > 0 ? 0 : 1, li: wp.li }; e.anim = 1; return;
      }
      const dx = wp[0] - e.x, dz = wp[1] - e.z, d = Math.hypot(dx, dz), last = e.path.length === 1 || !!(e.path[1] && e.path[1].link);
      if (d < 0.12) { e.path.shift(); if (!e.path.length) { e.x = wp[0]; e.z = wp[1]; this.arrive(e); } return; }
      const sp = e.speed * (last && d < 0.7 ? Math.max(0.5, d / 0.7) : 1);
      const vx = dx / d * sp, vz = dz / d * sp;
      // Seats and stairs have a final approach that intentionally enters their geometry.
      const goalS = this.slots[e.slot], stair = e.path[1]?.link;
      const dl = goalS?.type === 'tub' && !stair ? 2.0 : 0.9;
      if (last && d < dl && (stair || SEAT_LABEL[goalS?.type])) { e.x += vx * dt; e.z += vz * dt; } else moveC(e, vx, vz, dt);
      e.rot = lerpAngle(e.rot, Math.atan2(vx, vz), 1 - Math.exp(-dt * 10));
      e.stuck += dt;
      if (e.stuck > 1.5) {
        if (d > e.lastD - 0.15) {
          const goal = this.slots[e.slot];
          if (goal && !e.rerouted) { e.rerouted = true; e.path = route(e.x, e.z, e.lv, goal.x, goal.z, goal.lv); }
          else if (e.path.length > 1 && !e.path[1].link) e.path.shift(); else this.pickNext(e);
        }
        e.lastD = d; e.stuck = 0;
      }
    } else if (e.st === 'act') {
      if (e.trot !== undefined) e.rot = lerpAngle(e.rot, e.trot, 1 - Math.exp(-dt * 7));
      e.timer -= dt;
      if (e.timer <= 0) {
        if (e.kind === 'bot') {
          if (e.role === 'agent') { this.completeAct(e.id, e.obj); e.todo = e.todo.filter(o => o !== e.obj); }
          else if (e.obj >= 0) this.completeAct(e.id, e.obj);
        }
        const ro = rotinasFor('view') || [0, 4];
        e.st = 'idle'; e.anim = ro[Math.floor(this.rng() * ro.length)]; e.timer = 1.4 + this.rng() * 2.8;
      }
    } else {
      if (e.trot !== undefined) e.rot = lerpAngle(e.rot, e.trot, 1 - Math.exp(-dt * 7));
      // now and then a guest standing about performs a brief micro-interaction (checking their phone, raising a glass, fiddling
      // at a table, or dipping to adjust a shoe): the exact poses used at mission objects, so posture alone never betrays the agent
      if (e.ov <= 0 && (e.anim === 0 || e.anim === 4 || e.anim === 22 || e.anim === 23) && this.ph !== 'reveal' && this.rng() < dt * 0.042) {
        const r = this.rng(); e.ovA = e.anim;
        e.anim = r < 0.34 ? 2 : r < 0.60 ? 18 : r < 0.82 ? 6 : 21;
        e.ov = 2.0 + this.rng() * 1.8;
      }
      e.timer -= dt;
      if (e.timer <= 0 && e.ov <= 0) this.pickNext(e);
    }
  }
  setPlayer(id, x, z, rot, anim, y = 0) {
    const e = this.ents[id]; if (!e || e.dead || e.kind !== 'player') return;
    e.x = x; e.z = z; e.y = y; e.lv = lvOfY(y); e.rot = rot; e.anim = anim;
  }
  logAct(e, obj, real, fetch, fake) {
    if (this.lg.length < 40 && (e.kind === 'player' || e.kind === 'bot') && MISSIONS[obj]) this.lg.push([Math.round(this.rt - this.t), e.id, obj, real ? 1 : fetch ? 2 : fake ? 3 : 0]);
  }
  // an accomplice's distraction: the radio hears another change at the same object, a moment later, like a real mission
  // (a change no mission of the agent's makes, and not one already heard). Once a round per accomplice
  distract(e, obj) {
    if (this.dz.includes(e.id)) return -1;
    const heard = o => this.ms.includes(o) || this.tells.includes(o) || this.tq.some(q => q.obj === o);
    const pool = PROPS[MISSIONS[obj].p].ms.filter(o => !heard(o)); if (!pool.length) return -1;
    const o = pool.includes(obj) ? obj : pool[Math.floor(this.rng() * pool.length)];
    this.dz.push(e.id); this.tq.push({ obj: o, at: this.time + 0.8 + this.rng() * 4.5 }); this._st = null;
    return o;
  }
  completeAct(id, obj, d) {
    const e = this.ents[id];
    if (e && !e.dead && this.ph === 'play' && e.role === 'acc' && MISSIONS[obj]) {
      const m = MISSIONS[obj];
      if (Math.hypot(e.x - m.s[0], e.z - m.s[1]) <= IR + 0.8 && Math.abs(e.y - LVY(m.lv)) <= 0.5) {
        const want = d || (e.kind === 'bot' && this.rt - this.t > LURE.botAfter && !this.dz.includes(id) && this.rng() < LURE.botP);
        const o = want ? this.distract(e, obj) : -1;
        this.logAct(e, o >= 0 ? o : obj, false, false, o >= 0);
      }
    }
    if (!e || e.dead || this.ph !== 'play' || e.role !== 'agent') return;
    const m = MISSIONS[obj]; if (!m || Math.hypot(e.x - m.s[0], e.z - m.s[1]) > IR + 0.8 || Math.abs(e.y - LVY(m.lv)) > 0.5) return;
    if (this.ts && !this.got && m.p === this.ts[1]) { this.got = true; this.logAct(e, obj, false, true); return; }
    if (this.ts && obj === this.ts[0] && !this.got) { this.logAct(e, obj, false); return; }
    if (!this.ms.includes(obj) || this.dn.includes(obj)) { this.logAct(e, obj, false); return; }
    this.logAct(e, obj, true);
    this.dn.push(obj);
    this.tq.push({ obj, at: this.time + 0.8 + this.rng() * 4.5 });
    if (this.prog() >= NEED) this.end('g', 'missions');
  }
  // missions that count: with the pair rule, 3 at objects plus the contact with an accomplice
  prog() { return this.ru === 'dupla' ? Math.min(this.dn.length, NEED - 1) + this.pd : this.dn.length; }
  shoot(id) {
    if (this.ph !== 'play' || this.sh) return;
    const e = this.ents[id]; if (!e || e.dead) return;
    const t = Math.round(this.rt - this.t); e.dead = true; e.anim = 5; e.st = 'dead';
    // the room reacts to the shot: those standing close duck for a moment, everyone near turns to look
    for (const o of this.ents) {
      if (o.dead || o.kind === 'player' || Math.abs((o.y || 0) - (e.y || 0)) > 0.5 || ![0, 1, 3, 4, 6, 22, 23, 24, 25].includes(o.anim)) continue;
      const d = Math.hypot(o.x - e.x, o.z - e.z); if (d > 9) continue;
      if (o.kind !== 'static') { if (o.st === 'walk') { o.st = 'idle'; o.path = []; } o.timer = Math.max(o.timer || 0, 5 + this.rng() * 3); o.trot = Math.atan2(e.x - o.x, e.z - o.z); }
      if (d < 4.5) { o.ovA = o.anim === 1 ? 0 : o.anim; o.anim = 21; o.ov = 1.6 + this.rng() * 1.6; } else if (o.anim === 1 || o.anim === 3) o.anim = 0;
    }
    const why = e.role === 'agent' ? 'agent' : e.role === 'acc' ? 'acc' : 'npc';
    // a miss with a bullet left: that person drops and the round goes on
    if (why !== 'agent' && this.bl > 1) { this.bl--; this.sh1 = { e: id, t, why }; this._st = null; return; }
    this.sh = { e: id, t }; this.bl = 0;
    this.end(why === 'agent' ? 's' : 'g', why);
  }
  end(w, why) {
    if (this.ph === 'reveal') return;
    this.ph = 'reveal'; this.w = w; this.why = why; this.t = 0;
    for (const [peer, r] of Object.entries(this.rl)) {
      if ((w === 's' && r === 's') || (w === 'g' && r !== 's')) this.sc[peer] = (this.sc[peer] || 0) + (why === 'npc' ? 2 : 1);
      if (r === 'c') { const n = lurePts(this.lu[this.pm[peer]]); if (n) this.sc[peer] = (this.sc[peer] || 0) + n; }
    }
  }
  tick(dt) {
    if (this.map !== SCEN.id) return; // the scene is still being swapped
    this.time += dt; this._st = null;
    if (this.ph === 'brief') { this.t -= dt; if (this.t <= 0) { this.ph = 'play'; this.t = this.rt; } }
    else if (this.ph === 'play') {
      this.t -= dt;
      // out of time the sniper wins (doing nothing never wins the agent the round); an agent one mission short gets one overtime
      if (this.t <= 0) { if (!this.ot && this.prog() >= NEED - 1) { this.ot = 1; this.t = OT_T; } else { this.t = 0; this.end('s', this.ot ? 'overtime' : 'time'); } }
    }
    for (const e of this.ents) if (e.kind !== 'player') this.stepAI(e, dt);
    if (this.ph === 'play' && (this.yieldT -= dt) <= 0) { this.yieldT = 0.5; this.makeWay(); }
    // keep people from overlapping
    const E = this.ents;
    for (let i = 0; i < E.length; i++) for (let j = i + 1; j < E.length; j++) {
      const a = E[i], b = E[j]; if (a.dead || b.dead || a.lk || b.lk || Math.abs(a.y - b.y) > 0.5) continue;
      const dx = b.x - a.x, dz = b.z - a.z, d2 = dx * dx + dz * dz;
      if (d2 < 0.42 && d2 > 1e-6) {
        const d = Math.sqrt(d2), push = (0.65 - d) * 0.5 * Math.min(1, dt * 8), nx = dx / d * push, nz = dz / d * push;
        if ((a.kind === 'npc' || a.kind === 'bot') && a.st !== 'idle') { if (!blocked(a.x - nx, a.z - nz, RAD, a.lv)) { a.x -= nx; a.z -= nz; } }
        if ((b.kind === 'npc' || b.kind === 'bot') && b.st !== 'idle') { if (!blocked(b.x + nx, b.z + nz, RAD, b.lv)) { b.x += nx; b.z += nz; } }
      }
    }
    if (this.ph === 'play') {
      PROPS.forEach((m, i) => { for (const e of E) if (!e.dead && Math.abs(e.y - LVY(m.lv)) < 0.5 && Math.hypot(e.x - m.s[0], e.z - m.s[1]) < 2.2) this.near[i].set(e.id, this.time); });
      for (let i = this.tq.length - 1; i >= 0; i--) {
        const q = this.tq[i];
        if (q.at <= this.time) {
          this.tq.splice(i, 1); this.tells.push(q.obj);
          if (MISSIONS[q.obj].host) { const h = E[this.ho]; h.anim = 6; h.ov = 2.6; }
          if (this.ai) this.ai.onTell(q.obj);
        }
      }
      if (this.ai) this.ai.update(dt);
      // the pair rule: the agent stands beside a living accomplice for PAIR_T s in a row
      if (this.ru === 'dupla' && !this.pd) {
        const a = E[this.agentId], near = a && !a.dead && E.some(e => e.role === 'acc' && !e.dead && Math.abs(e.y - a.y) < 0.5 && Math.hypot(e.x - a.x, e.z - a.z) < PAIR_D);
        this.pt = near ? this.pt + dt : 0;
        if (this.pt >= PAIR_T) { this.pd = 1; if (this.prog() >= NEED) this.end('g', 'missions'); }
      }
      // accomplices drawing the sniper: time with the laser on them and time in the notebook
      const L = this.ai ? this.ai.aim : this.laser;
      for (const e of E) {
        if (e.role !== 'acc' || e.dead) continue;
        const u = this.lu[e.id] || (this.lu[e.id] = [0, 0]);
        if (L && Math.abs(L.y - (e.y + 1.1)) < 1.4 && Math.hypot(L.x - e.x, L.z - e.z) < LURE.near) u[0] += dt;
        if (this.mk.includes(e.id)) u[1] += dt;
      }
      this.track(dt);
    }
  }
  // for the reveal's replay: the agent's path (a point every 2 s) and each time the laser landed on the agent.
  // Only the host's sim tracks; the reveal broadcast carries it.
  track(dt) {
    if (this.demo) return;
    this.tr = this.tr || []; this.lp = this.lp || []; this.trT = (this.trT || 0) - dt;
    const ag = this.ents[this.agentId];
    if (ag && this.trT <= 0 && this.tr.length < 480) { this.trT = 2; this.tr.push(Math.round(ag.x * 10), Math.round(ag.z * 10), ag.lv | 0); }
    const aim = this.ai ? this.ai.aim : this.laser; if (!aim) { this.onAg = false; return; }
    const on = e => e && !e.dead && Math.hypot(aim.x - e.x, aim.z - e.z) < 0.8 && aim.y > e.y + 0.3 && aim.y < e.y + 2.1;
    const now = on(ag), el = ROUND_T - this.t;
    if (now && !this.onAg && this.lp.length < 30 && el - (this.lpT ?? -9) > 2.5) { this.lpT = el; this.lp.push([Math.round(el), Math.round(ag.x * 10), Math.round(ag.z * 10), ag.lv | 0]); }
    this.onAg = now;
  }
  state() {
    if (this._st) return this._st;
    return (this._st = {
      ph: this.ph, rd: this.round, sd: this.seed, tl: this.t,
      ents: this.ents.map(e => ({ id: e.id, x: e.x, y: e.y, z: e.z, rot: e.rot, anim: e.dead ? 5 : e.anim })),
      pm: this.pm, rl: this.rl, nm: this.nm, ms: this.ms, dn: this.dn, tells: this.tells,
      sh: this.sh, w: this.w, why: this.why, sc: this.sc, mk: this.mk, bm: this.bm, ho: this.ho, ot: this.ot,
      ag: this.agentId, aim: this.ai ? this.ai.aim : null, sx: this.sx, mp: this.map, nt: this.night ? 1 : 0, lg: this.lg, ts: this.ts, tg: this.got ? 1 : 0,
      ru: this.ru, rt: this.rt, bl: this.bl, ap: this.ap, pd: this.pd, sh1: this.sh1,
      lu: Object.fromEntries(Object.entries(this.lu).map(([k, u]) => [k, [Math.floor(u[0]), Math.floor(u[1])]])), dz: this.dz,
      tr: this.tr || [], lp: this.lp || [],
    });
  }
}

// knobs of the computer sniper (solo training): suspicion from an area on the radio, from making out the exact object,
// and per second of a mission gesture; how far back it remembers who was at an object; when it makes the object out
// th scales how sure it must be before shooting; `map` adjusts th or gest per map (0 = rooftop, 1..10 = the extra
// scenarios) so the robot agent wins 40-55% everywhere in t10.js (crowded maps make gestures noisier, sparse ones easier)
const AI_SNIPER = { area: 0.8, exact: 0.8, gest: 0.02, win: 9, idWin: 20, idT: [5, 12], th: 1,
  map: { 0: { th: 1.85 }, 1: { th: 1.23 }, 2: { th: 1.39 }, 3: { th: 1.35 }, 4: { th: 1.36 }, 5: { th: 1.09 }, 6: { th: 1.28 },
    7: { th: 1.48 }, 8: { th: 1 }, 9: { th: 1.38 }, 10: { th: 1.18 } } };
const aiMap = () => AI_SNIPER.map[SCEN.id] || {};
const GESTURE_ANIMS = new Set(Object.values(GESTURES).map(g => g.anim));
class AISniper {
  constructor(sim) { this.s = sim; this.sus = new Float32Array(sim.ents.length); this.tgt = -1; this.aim = new T.Vector3(0, 1.4, 0); this.lock = 0; this.scan = 0; this.shot = false; }
  // like the player, the computer hears only the area on the radio: everyone seen at any object of that area lately is a
  // suspect; a few seconds later it makes out the exact object (as the player does by zooming in) and narrows it down
  onTell(obj) {
    const s = this.s, now = s.time, key = areaKey(obj), list = new Set();
    PROPS.forEach((P, pi) => { if (areaKey(P.ms[0]) !== key) return; for (const [id, t] of s.near[pi]) if (now - t < AI_SNIPER.win) list.add(id); });
    this.addSus(list, AI_SNIPER.area);
    (this.later = this.later || []).push({ at: now + AI_SNIPER.idT[0] + s.rng() * (AI_SNIPER.idT[1] - AI_SNIPER.idT[0]), p: MISSIONS[obj].p });
  }
  addSus(ids, k) {
    const E = this.s.ents, live = [...ids].filter(id => !E[id].dead && E[id].kind !== 'static'), inc = k / Math.sqrt(Math.max(1, live.length));
    for (const id of live) this.sus[id] += inc;
  }
  update(dt) {
    const s = this.s, E = s.ents;
    if (this.later) for (let i = this.later.length - 1; i >= 0; i--) { const q = this.later[i]; if (s.time < q.at) continue; this.later.splice(i, 1);
      const ids = []; for (const [id, t] of s.near[q.p]) if (s.time - t < AI_SNIPER.idWin) ids.push(id); this.addSus(ids, AI_SNIPER.exact); }
    let best = -1, bv = 0, second = 0;
    for (const e of E) {
      if (e.dead || e.kind === 'static') continue;
      this.sus[e.id] *= Math.exp(-dt / 120);
      // a gesture is a tell only when it is done at an object (as a mission is): dancing or waving on a crowded floor is not
      if (e.st === 'act' && GESTURE_ANIMS.has(e.anim)) this.sus[e.id] += dt * (aiMap().gest ?? AI_SNIPER.gest);
      const v = this.sus[e.id];
      if (v > bv) { second = bv; bv = v; best = e.id; } else if (v > second) second = v;
    }
    if (bv > 0.35) { if (this.tgt !== best) { this.tgt = best; this.lock = 0; } }
    else { this.scan -= dt; if (this.scan <= 0 || this.tgt < 0) { this.scan = 2.5 + s.rng() * 2.5; this.tgt = pick(E.filter(e => !e.dead && e.kind !== 'static'), s.rng).id; this.lock = 0; } }
    this.lock += dt;
    const e = E[this.tgt];
    if (e) this.aim.lerp((this.aimVector || (this.aimVector = new T.Vector3())).set(e.x, e.y + 1.45, e.z), 1 - Math.exp(-dt * 2.5));
    s.mk = bv > 0.35 ? [best] : [];
    const u = (s.dn.length >= 3 ? 0.65 : 1) * AI_SNIPER.th * (aiMap().th || 1);
    if (!this.shot && bv > 0.35 && this.tgt === best && this.lock > 2.5 && bv > 2.6 * u && bv - second > 1.0 * u) { this.shot = true; s.shoot(best); } // no last-second guess: time running out is the sniper's win
  }
}
function lerpAngle(a, b, t) { let d = ((b - a + Math.PI) % (Math.PI * 2) + Math.PI * 2) % (Math.PI * 2) - Math.PI; return a + d * t; }

// ---------------------------------------------------------------- renderer + scene
const canvas = $('#c'); canvas.style.opacity = '0';
const renderer = new T.WebGLRenderer({ canvas, antialias: false, powerPreference: 'high-performance' });
renderer.debug.checkShaderErrors = /dbg/.test(location.search); // the per-program error check stalls the GPU on every new shader
renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, quality.snapshot().dpr));
renderer.outputEncoding = T.sRGBEncoding;
renderer.toneMapping = T.ACESFilmicToneMapping;
renderer.toneMappingExposure = 1.05;
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = T.PCFSoftShadowMap;
// textures seen at a slant (floors, decks, roofs from the sniper's nest) stay sharp instead of shimmering
T.Texture.DEFAULT_ANISOTROPY = Math.min(8, renderer.capabilities.getMaxAnisotropy());
const scene = new T.Scene();
scene.fog = new T.Fog(0x1a2238, 70, 190);
// r128 still evaluates the full BRDF for every point light even outside its finite range. The rooftop has 34 lights
// across six floors: a zero-irradiance light contributes exactly zero, so skip that work, preserving every lit pixel.
T.ShaderChunk.lights_fragment_begin = T.ShaderChunk.lights_fragment_begin.replace(/RE_Direct\( directLight, geometry, material, reflectedLight \);/g,
  'if ( directLight.visible ) { RE_Direct( directLight, geometry, material, reflectedLight ); }');

function canvasTex(w, h, draw, rep) {
  const c = document.createElement('canvas'); c.width = w; c.height = h; draw(c.getContext('2d', { willReadFrequently: true }), w, h);
  const t = new T.CanvasTexture(c); t.encoding = T.sRGBEncoding; t.anisotropy = T.Texture.DEFAULT_ANISOTROPY;
  if (rep) { t.wrapS = t.wrapT = T.RepeatWrapping; t.repeat.set(rep[0], rep[1]); }
  return t;
}
scene.background = canvasTex(4, 256, (g, w, h) => {
  const gr = g.createLinearGradient(0, 0, 0, h);
  gr.addColorStop(0, '#0e1630'); gr.addColorStop(0.55, '#2a3558'); gr.addColorStop(0.8, '#7a5a6a'); gr.addColorStop(1, '#c98a5a');
  g.fillStyle = gr; g.fillRect(0, 0, w, h);
});

const MATS = new Map();
// handles to the bits of scenery that missions change (filled while the scene is built; see fxApply)
const H = { barGlass: [], cush: [], ctFlames: [], djDisk: [], djSpeaker: [], tFlame: [], tGlass: [], dFlame: [], plants: {}, towels: [], loungers: [], sideDrink: [], potSoil: [], pianoFlames: [], stoneLamp: [], zenRocks: [], teaCups: [], yogaMats: [], ht: {}, ghLamps: [], ghLights: [], cashChips: [], rChips: [], chand: [], pokerCards: [], pokerChairs: [], slotLever: [], slotWin: [], slotReel: [], plinthLights: [], chess: [], jerry: [], beans: [], sofa5: [], mastPanel: [], tubGlass: [] };
const ROOT_BASE = { levels: LEVELS, links: LINKS, statics: STATICS, cols: COLS.slice(), slots: SLOTS.slice(), props: PROPS, pos: SNIPER_POS.clone() };
const SCEN = { id: -1, K: null, root: null };
function mat(color, o = {}) {
  const key = color + JSON.stringify(o);
  if (!MATS.has(key)) MATS.set(key, new T.MeshStandardMaterial(Object.assign({ color, roughness: 0.75, metalness: 0.05, envMapIntensity: 0.3 }, o)));
  return MATS.get(key);
}
function add(geo, m, x, y, z, o = {}) {
  const mesh = new T.Mesh(geo, m); mesh.position.set(x, y, z);
  mesh.castShadow = o.cast !== false; mesh.receiveShadow = true;
  if (o.ry) mesh.rotation.y = o.ry;
  (o.parent || scene).add(mesh);
  if (o.occ) OCCLUDERS.push(mesh);
  return mesh;
}
const OCCLUDERS = [];
const box = (w, h, d, m, x, y, z, o) => add(new T.BoxGeometry(w, h, d), m, x, y, z, o);
const cyl = (rt, rb, h, m, x, y, z, o, seg = 10) => add(new T.CylinderGeometry(rt, rb, h, seg), m, x, y, z, o);

// ---------------------------------------------------------------- environment + lights
const glassClear = new T.MeshStandardMaterial({ color: 0xe8f2ff, roughness: 0.05, metalness: 0, transparent: true, opacity: 0.45, envMapIntensity: 1.2 });
let envTex = null, envTarget = null, environmentPrepared = false;
function ensureEnvironment() {
  if (environmentPrepared) return; environmentPrepared = true;
  let pm = null, room = null;
  try {
    if (T.RoomEnvironment) { pm = new T.PMREMGenerator(renderer); room = new T.RoomEnvironment(); envTarget = pm.fromScene(room, 0.04); scene.environment = envTex = envTarget.texture; }
  } catch (e) { envTex = null; console.warn('Environment reflections unavailable', e); }
  finally {
    if (pm) { try { pm.dispose(); } catch (_) {} }
    if (room) { const geometries = new Set(), materials = new Set(); room.traverse(o => { if (o.geometry) geometries.add(o.geometry); if (o.material) materials.add(o.material); }); for (const g of geometries) g.dispose(); for (const m of materials) m.dispose(); }
  }
}
// the rooftop's light (linear colours; applyAmbient(null) sets the same when coming back from a scenario)
const hemi = new T.HemisphereLight(0x455fab, 0x1a0f09, envTex ? 0.3 : 0.6); scene.add(hemi);
const sun = new T.DirectionalLight(0xff7a30, 2.0);
sun.position.set(-30, 14, 6); sun.castShadow = true;
Object.assign(sun.shadow.camera, { left: -60, right: 60, top: 95, bottom: -40, near: 1, far: 200 });
const LOWEND = matchMedia('(pointer: coarse)').matches || Math.min(screen.width, screen.height) < 700;
sun.shadow.mapSize.setScalar(quality.snapshot().shadow);
sun.shadow.bias = -0.0005; sun.shadow.normalBias = 0.025;
scene.add(sun);
const fill = new T.DirectionalLight(0x364ca1, 0.45); fill.position.set(18, 14, -10); scene.add(fill);
const groundEffects = MIRA_GROUND_EFFECTS(T, canvasTex);

const blobMat = groundEffects.shadowMaterial(0.55);

function glow(color, k) { return new T.MeshBasicMaterial({ color: new T.Color(color).multiplyScalar(k), toneMapped: false }); }

function mergeGeos(list) {
  let n = 0; const parts = list.map(([g, c]) => { const gg = g.index ? g.toNonIndexed() : g; n += gg.attributes.position.count; return [gg, c]; });
  const pos = new Float32Array(n * 3), nor = new Float32Array(n * 3), col = new Float32Array(n * 3); let o = 0;
  for (const [g, c] of parts) {
    const cc = new T.Color(c); pos.set(g.attributes.position.array, o * 3); nor.set(g.attributes.normal.array, o * 3);
    for (let i = 0; i < g.attributes.position.count; i++) { col[(o + i) * 3] = cc.r; col[(o + i) * 3 + 1] = cc.g; col[(o + i) * 3 + 2] = cc.b; }
    o += g.attributes.position.count;
  }
  const out = new T.BufferGeometry(); out.setAttribute('position', new T.BufferAttribute(pos, 3)); out.setAttribute('normal', new T.BufferAttribute(nor, 3)); out.setAttribute('color', new T.BufferAttribute(col, 3));
  return out;
}

const vcol = (o = {}) => new T.MeshStandardMaterial(Object.assign({ vertexColors: true, roughness: 0.7, envMapIntensity: 0.4 }, o));

const walnut = mat(0x5e3b22, { roughness: 0.55 });

function rbox(w, h, d, r) { const s = new T.Shape(); const x = -w / 2, y = -h / 2; s.moveTo(x + r, y); s.lineTo(x + w - r, y); s.quadraticCurveTo(x + w, y, x + w, y + r); s.lineTo(x + w, y + h - r); s.quadraticCurveTo(x + w, y + h, x + w - r, y + h); s.lineTo(x + r, y + h); s.quadraticCurveTo(x, y + h, x, y + h - r); s.lineTo(x, y + r); s.quadraticCurveTo(x, y, x + r, y); const g = new T.ExtrudeGeometry(s, { depth: d - r * 2, bevelEnabled: true, bevelSize: r * 0.8, bevelThickness: r, bevelSegments: 2, curveSegments: 4 }); g.translate(0, 0, -(d - r * 2) / 2); return g; }

const groundGroup=(name,x,y,z,parent=scene)=>{
  const group=new T.Group();
  group.name=name;group.position.set(x,y,z);parent.add(group);return group;
};

const groundPanel=(w,h,d,r)=>MIRA_BEVELED_PANEL(T,w,h,d,r);

const groundTurn=(profile,n)=>new T.LatheGeometry(profile.map(p=>new T.Vector2(...p)),n);

const groundTube=(points,r,n=8,sides=6)=>
  new T.TubeGeometry(new T.CatmullRomCurve3(points.map(p=>new T.Vector3(...p))),n,r,sides);

const groundShell=(w,h,d,r)=>groundTurn([[0,0],[w*0.33,0],[w*0.46,h*0.12],[w*0.48,h*0.52],
  [w*0.5,h],[w*0.43,h],[w*0.42,h*0.65],[w*0.32,h*0.23],[0,h*0.19]],r).scale(1,1,d/w);

// A Cobertura é construída sob demanda, como os outros cenários.
let
  COAST0, SKY0, FLAMES, tellDrink, lampShade, lampLight, lampPool, PLANTS, vaseCrown, briefcase,
  painting, safeDoor, statue, goldM, silverM, st1, st2, st3, causticTex, waterMat, poolLight,
  poolPool, poolFloatMotion, FIRE, fireLight, coolerLid, teleHead, TELE_REST, TELE_AIM, seedMesh,
  bloomMesh, neonMat, neonDead, breakerLamp, FLOORS, BAR_ZONES, KOI, KOI_TAILS, STEAM, MAST_LIGHTS,
  wheelSpin, rotorSpin, updateHelipadCloth, updateTubSurface, updateCinemaReels, bonsaiGreen,
  bonsaiRed, pondMat, pondLight, pondPool, wheel, cashLamp, tailRotor, heliLight, rotor, goldSc,
  blackSc, sculpture, screenMat, screenLight, beaconMat, beacon, filmFrame, drawFilm, MAP0K,
  MAP0_OBJS;
FLOORS = []; BAR_ZONES = [];
let rooftopReady = false;
function buildRooftop() {
  if (rooftopReady) return;
  ({
    COAST0, SKY0, FLAMES, tellDrink, lampShade, lampLight, lampPool, PLANTS, vaseCrown, briefcase,
    painting, safeDoor, statue, goldM, silverM, st1, st2, st3, causticTex, waterMat, poolLight,
    poolPool, poolFloatMotion, FIRE, fireLight, coolerLid, teleHead, TELE_REST, TELE_AIM, seedMesh,
    bloomMesh, neonMat, neonDead, breakerLamp, FLOORS, BAR_ZONES, KOI, KOI_TAILS, STEAM, MAST_LIGHTS,
    wheelSpin, rotorSpin, updateHelipadCloth, updateTubSurface, updateCinemaReels, bonsaiGreen,
    bonsaiRed, pondMat, pondLight, pondPool, wheel, cashLamp, tailRotor, heliLight, rotor, goldSc,
    blackSc, sculpture, screenMat, screenLight, beaconMat, beacon, filmFrame, drawFilm, MAP0K,
    MAP0_OBJS
  } = window.MIRA_ROOFTOP_BUILD({
    T, DH, LEVELS, LV_N, LINKS, LVY, linkPos, mulberry32, pick, col, colR, TABLES, DECK_TABLES,
    addSlot, scene, canvasTex, H, mat, add, OCCLUDERS, box, cyl, groundEffects, blobMat, glow,
    mergeGeos, vcol, walnut, rbox, groundGroup, groundPanel, groundTurn, groundTube, groundShell
  }));
  rooftopReady = true;
}

const NEST = groundGroup('Equipamento compartilhado dos postos', ...SNIPER_POS.toArray());
NEST.userData.noCol = true;
const NEST_FX = { pigeons: [], flash: null, flashT: 0, scare: 0 };
const NEST_BASE = groundGroup('Peitoril de reserva', 0, 0, 0, NEST);
{
  const hard = vcol({ roughness: .53, metalness: .16, envMapIntensity: .19 });
  const matte = vcol({ roughness: .87, metalness: .04 });
  const glass = mat(0x75a9b0, { roughness: .2, metalness: .34, emissive: 0x233e53, emissiveIntensity: .34 });
  const group = (name, x, y, z) => groundGroup(name, x, y, z, NEST);
  const mesh = (parent, name, geometry, material, x=0, y=0, z=0) => {
    const object = new T.Mesh(geometry, material);
    object.name = name; object.position.set(x,y,z); object.userData.noCol = true;
    parent.add(object);
    return object;
  };
  const join = (parent, name, parts, material=matte) => mesh(parent, name, mergeGeos(parts),material);
  const panel = (w,h,d,r) => {
    const geometry = groundPanel(w,h,d,r);
    geometry.computeBoundingBox();
    const size = geometry.boundingBox.getSize(new T.Vector3());
    return geometry.scale(w/size.x,h/size.y,d/size.z);
  };
  const oval = (x,y,z,w,h,d,seg=12) =>
    new T.SphereGeometry(1,seg,8).scale(w,h,d).translate(x,y,z);
  const segment = (from,to,rad,end=rad) => {
    const a = new T.Vector3(...from), b = new T.Vector3(...to);
    const axis=b.clone().sub(a);
    const geometry=new T.CylinderGeometry(end,rad,axis.length(),8);
    const q=new T.Quaternion().setFromUnitVectors(new T.Vector3(0,1,0),axis.normalize());
    return geometry.applyMatrix4(new T.Matrix4().makeRotationFromQuaternion(q))
      .translate(...a.lerp(b,.5).toArray());
  };
  const concrete = canvasTex(128,128,(c,w,h)=>{
    const rand=mulberry32(371);
    c.fillStyle='#918c80';c.fillRect(0,0,w,h);
    for(let i=0;i<900;i++){
      const x=rand()*w,y=rand()*h;
      c.fillStyle=i%3?'rgba(54,52,48,.19)':'rgba(232,224,194,.24)';
      const r=.4+rand()*1.35;
      c.fillRect(x,y,r,r*.7);
    }
  },[3,2]);
  mesh(NEST_BASE,'Laje de concreto com grão e borda de desgaste',
    panel(3.6,.50,.50,.014),
    mat(0xf1e5cb,{map:concrete,normalMap:MIRA_SURFACE_NORMAL(T,concrete),roughness:.94}),0,-1.08,-1);
  mesh(NEST_BASE,'Arremate chanfrado do peitoril',panel(3.6,.04,.54,.012),mat(0x837e72),0,-.81,-1);
  const padding=groundGroup('Bolsa de apoio em lona',-1,-.72,-1,NEST_BASE);
  padding.rotation.y=.20;
  const bag=panel(.50,.16,.30,.056);
  const bagPos=bag.attributes.position;
  for(let i=0;i<bagPos.count;i++){
    const x=bagPos.getX(i),y=bagPos.getY(i),z=bagPos.getZ(i);
    const fold=.008*Math.cos(x*44+z*18);
    bagPos.setXYZ(i,x,y+fold*(1-Math.abs(x)*4),z);
  }
  bag.computeVertexNormals();
  const hem=groundTube([[-.216,-.013,.074],[-.17,-.016,.143],[0,-.019,.148],
    [.187,-.012,.141],[.225,-.003,.065]],.0035,13,5);
  join(padding,'Lona dobrada e costura da bolsa',[[bag,0x58604f],[hem,0x989781]]);

  // Silhueta do acessório fictício em primeiro plano. O pivô e o recuo visual são do jogo.
  const optic=group('Carcaça e luneta do sniper',.72,-.62,-.4);
  optic.rotation.set(-.12,-.06,0);
  NEST_FX.worldRifle=optic;
  const tube=(profile,n=16)=>groundTurn(profile,n).rotateX(Math.PI/2);
  const shell=[
    [panel(.087,.103,.45,.021).translate(0,.00,.055),0x2a3641],
    [panel(.069,.068,.29,.017).translate(0,.02,.345),0x272e39],
    [panel(.073,.076,.051,.016).translate(0,.02,.48),0x273139],
    [tube([[0,-1.462],[.022,-1.46],[.027,-1.429],[.024,-1.377],[.017,-1.333],
      [.021,-.305],[.029,-.207],[0,-.191]]).translate(0,.028,0),0x263641],
    [panel(.028,.047,.145,.008).translate(0,-.077,-.096),0x303641],
    [panel(.071,.042,.18,.014).translate(0,.046,.006),0x26343d]
  ];
  for(const sx of [-1,1]){
    shell.push([panel(.009,.034,.19,.006).translate(sx*.043,.018,.077),0x576675]);
    shell.push([segment([sx*.036,.005,-.704],[sx*.144,-.077,-.737],.007,.005),0x586671]);
    shell.push([oval(sx*.144,-.077,-.737,.016,.009,.021),0x282f36]);
  }
  join(optic,'Carcaça grafite chanfrada e apoios',shell,hard);
  join(optic,'Luneta com proteção e anéis acetinados',[
    [tube([[0,-.316],[.037,-.315],[.044,-.295],[.044,-.233],[.032,-.197],
      [.027,-.135],[.027,.113],[.034,.142],[.040,.163],[.039,.189],[0,.19]])
      .translate(0,.118,0),0x2a3443],
    [tube([[.040,-.288],[.045,-.280],[.045,-.267],[.039,-.260]])
      .translate(0,.118,0),0x515f6b],
    [tube([[.032,.147],[.041,.153],[.041,.172],[.037,.181]])
      .translate(0,.118,0),0x65737d],
    [oval(0,.145,-.006,.022,.028,.026),0x414e5d]
  ],hard);
  mesh(optic,'Vidro curvo da luneta',oval(0,.118,-.317,.034,.035,.008),glass);

  const flashGeometry = new T.BufferGeometry();
  const flashPoints = [], flashColors = [];
  const hot=new T.Color(0xffecae), edge=new T.Color(0xfa792e).multiplyScalar(.78);
  for(let i=0;i<7;i++){
    const a=i*Math.PI*2/7, r=.051+(.016*(i%3));
    const dx=Math.cos(a)*r,dy=Math.sin(a)*r;
    const tip=-.095-(i%3)*.032;
    flashPoints.push(0,0,.021,dx,dy,tip,-dy*.23,dx*.23,-.027);
    flashColors.push(...hot.toArray(),...edge.toArray(),...hot.toArray());
  }
  flashGeometry.setAttribute('position',new T.Float32BufferAttribute(flashPoints,3));
  flashGeometry.setAttribute('color',new T.Float32BufferAttribute(flashColors,3));
  NEST_FX.worldFlash=mesh(optic,'Flare radial do primeiro plano',flashGeometry,
    new T.MeshBasicMaterial({vertexColors:true,side:T.DoubleSide,depthWrite:false,
      transparent:true,blending:T.AdditiveBlending,toneMapped:false}),0,.03,-1.458);
  NEST_FX.worldFlash.visible=false;
  NEST_FX.worldBrass=join(NEST,'Estojo cenográfico com metal gasto',[
    [groundTurn([[0,-.024],[.005,-.024],[.008,-.021],[.007,-.016],[.007,-.006],
      [.009,.001],[.008,.023],[.005,.023],[.005,.017],[0,.013]],13),0xa27941],
    [groundTurn([[.006,-.023],[.009,-.022],[.009,-.019],[.007,-.018]],13),0x675338]
  ],hard);
  NEST_FX.worldBrass.visible=false;

  const spot=group('Monóculo de observação',-.95,-.79,-.88);
  const opticProfile=[[.031,-.192],[.048,-.191],[.053,-.17],[.050,-.131],[.038,-.099],
    [.035,.057],[.041,.082],[.039,.110],[.029,.121],[.027,.157],[.020,.162]];
  const tripod=[
    [tube(opticProfile).rotateX(.092).translate(0,.143,-.045),0x39434d],
    [tube([[.046,-.179],[.054,-.177],[.054,-.161],[.047,-.158]])
      .rotateX(.092).translate(0,.143,-.045),0x79848c],
    [oval(0,.086,-.028,.031,.025,.033),0x596571]
  ];
  for(const [x,z] of [[-.101,-.082],[.104,-.070],[.004,.110]]){
    tripod.push([segment([0,.087,-.025],[x,.010,z],.008,.005),0x74818a]);
    tripod.push([oval(x,.008,z,.015,.008,.017),0x30373b]);
  }
  join(spot,'Corpo rugoso e tripé com sapatas',tripod,hard);
  mesh(spot,'Objetiva com reflexo frio',oval(0,.159,-.223,.040,.040,.009),glass);

  const thermos=group('Garrafa térmica verde',-1.25,-.79,-1);
  const flask=groundTurn([[0,0],[.037,0],[.042,.014],[.044,.193],[.042,.224],
    [.032,.237],[.032,.248],[0,.248]],20);
  const cap=groundTurn([[0,.235],[.038,.235],[.045,.242],[.045,.278],
    [.039,.286],[0,.286]],20);
  const flaskParts=[[flask,0x476e59],[cap,0x303937],
    [groundTurn([[.040,.018],[.044,.027],[.044,.033],[.041,.038]],20),0x456253]];
  for(let i=0;i<16;i++){
    const a=i*Math.PI/8;
    flaskParts.push([panel(.004,.022,.004,.0015).rotateY(-a)
      .translate(Math.cos(a)*.044,.257,Math.sin(a)*.044),0x525952]);
  }
  join(thermos,'Corpo esmaltado e tampa com ranhuras',flaskParts,hard);
  const mug=group('Caneca de esmalte',-1.08,-.79,-.95);
  join(mug,'Caneca vazada com alça e filete azul',[
    [groundShell(.086,.082,.087,18),0xece1c8],
    [groundTurn([[.040,.076],[.044,.078],[.044,.082],[.040,.084],[.036,.083]],18),0x537a8a],
    [groundTube([[.036,.064,0],[.069,.065,0],[.080,.048,0],[.071,.030,0],[.037,.023,0]],
      .0063,12,7),0xf0e8d5]
  ],hard);

  const radio=group('Rádio de campo',.92,-.79,-1);
  const radioParts=[
    [panel(.104,.166,.060,.009).translate(0,.083,0),0x333e46],
    [panel(.085,.106,.009,.007).translate(0,.077,.029),0x47515a],
    [panel(.060,.025,.004,.004).translate(0,.123,.034),0x7f9387],
    [groundTurn([[0,.166],[.012,.166],[.013,.179],[.011,.188],[0,.188]],12)
      .translate(-.028,0,0),0x242e34],
    [segment([.031,.155,-.007],[.048,.368,-.029],.004,.002),0x70777c],
    [oval(.048,.365,-.029,.004,.007,.004),0x333b45]
  ];
  for(let i=0;i<6;i++)radioParts.push([panel(.052-i*.001,.004,.003,.001)
    .translate(0,.080-i*.007,.035),0x293238]);
  join(radio,'Caixa de rádio, grade e antena',radioParts,hard);
  const diodeColor=new T.Color(0xff4131);
  NEST_FX.led=mesh(radio,'LED do rádio',oval(0,0,0,.0048,.0048,.0027,8),
    new T.MeshBasicMaterial({color:diodeColor,toneMapped:false}),.025,.105,.036);
  NEST_FX.ledColor=diodeColor;

  const notebook=group('Caderno de observação aberto',.54,-.79,-.94);
  notebook.rotation.y=-.28;
  join(notebook,'Capa gasta, blocos de papel e dobra central',[
    [panel(.227,.013,.166,.008).translate(0,.007,0),0x65574a],
    [panel(.104,.010,.145,.007).rotateZ(.070).translate(-.054,.015,0),0xd6c2a0],
    [panel(.104,.010,.145,.007).rotateZ(-.070).translate(.054,.015,0),0xe6d3ac]
  ]);
  const paper=canvasTex(160,128,(c,w,h)=>{
    c.fillStyle='#e7d5af';c.fillRect(0,0,w,h);
    c.strokeStyle='#9e9a80';c.lineWidth=1;
    for(let y=23;y<h-9;y+=14){c.beginPath();c.moveTo(8,y);c.lineTo(w-9,y);c.stroke();}
    c.strokeStyle='#735849';c.lineWidth=1.5;
    for(const [i,x] of [13,25,21,9,29].entries()){
      const y=30+i*14;
      c.beginPath();c.moveTo(x,y);c.lineTo(x+18,y-2);c.lineTo(x+26,y+2);
      c.lineTo(x+47+i*6,y-1);c.stroke();
    }
  });
  const paperMat=mat(0xffffff,{map:paper,roughness:.94});
  for(const side of [-1,1]){
    mesh(notebook,'Pauta e marcas manuscritas',
      new T.PlaneGeometry(.094,.135).rotateX(-Math.PI/2).rotateZ(-side*.070),
      paperMat,side*.054,.0204,0);
  }
  const pencil=group('Lápis de anotação',.376,-.786,-.88);
  pencil.rotation.y=-.22;
  join(pencil,'Lápis com madeira na ponta e virola',[
    [tube([[0,-.072],[.004,-.065],[.004,.058],[0,.058]],6),0xb76643],
    [tube([[0,-.075],[.0038,-.065],[0,-.065]],6),0xb29e83],
    [tube([[0,-.075],[.0017,-.071],[0,-.071]],6),0x504842],
    [tube([[0,.055],[.0045,.055],[.0045,.065],[0,.065]],8),0x7f858b],
    [oval(0,0,.066,.004,.004,.005),0xa76d61]
  ],hard);

  const birdParts=MIRA_PIGEON_PARTS(T,mergeGeos,0x66707f);
  const plumage=vcol({side:T.DoubleSide,envMapIntensity:.27,roughness:.86});
  for(const [x,z,yaw] of [[1.35,-.97,.6],[-1.55,-1.02,-.4]]){
    const bird=group('Pombo no peitoril',x,-.79,z);
    bird.rotation.y=yaw;bird.scale.setScalar(.62);
    mesh(bird,'Corpo, peito e cauda de penas',birdParts.body,plumage);
    const head=mesh(bird,'Cabeça com bico e olhos',birdParts.head,plumage,0,.183,.091);
    const feet=[],wings=[];
    for(const [i,side] of [-1,1].entries()){
      feet.push(mesh(bird,'Pé com quatro dedos',birdParts.feet,plumage,side*.026,.002,-.011));
      feet[i].rotation.y=side*.12;
      const wing=mesh(bird,side<0?'Asa esquerda':'Asa direita',birdParts.wings[i],plumage);
      wing.position.set(side*.039,.135,.024);
      wing.rotation.set(.065,side*1.29,-side*.39);
      wing.scale.setScalar(.57);
      wings.push(wing);
    }
    NEST_FX.pigeons.push({g:bird,head,feet,wings,home:bird.position.clone(),
      yaw,vx:(Math.random()-.5)*2,t:0,ph:Math.random()*6});
  }
}
// A scenario can theme the sniper's nest with sc.ninho(K, g): it builds into g, a group at the sniper's eye
// (origin = eye, -z toward the party, +x to the right, +y up, metres, no rotation). The ledge and pigeons stay in world
// space; the supported rifle/hands are a separate camera-local foreground. Surface top: y = -0.79 over x -1.8..1.8,
// z -1.25..-0.75. To keep the view clear: nothing above y = -0.79 between x -1.8 and 1.8, nothing in front of
// z = -1.3 above y = -0.85; side pieces beyond |x| 1.8 may rise to y = 1.5 at z >= -1.3. The nest is not a scope
// target, does not collide and is disposed when the map changes.
let NINHO = null;
function buildNinho(sc, K) {
  if (NINHO) { scene.remove(NINHO); disposeTree(NINHO); NINHO = null; }
  NEST_BASE.visible = true;
  if (!sc || typeof sc.ninho !== 'function' || !K) return;
  const g = new T.Group(); g.position.copy(SNIPER_POS); g.userData.noCol = true;
  try { sc.ninho(K, g); } catch (e) { console.error('ninho', sc.id, e); disposeTree(g); return; }
  g.traverse(o => { o.userData.noCol = true; if (o.isMesh) { o.castShadow = false; o.receiveShadow = false; } });
  scene.add(g); NINHO = g; NEST_BASE.visible = false;
}
// the rooftop's own nest (fonte/cenarios/src/00-cobertura.js, K.ninho), built at start and whenever the rooftop opens again
function buildNinho0() { buildNinho(MAP0K && MAP0K.ninho ? { id: 0, ninho: MAP0K.ninho } : null, MAP0K); }
function stepNest(dt, t) {
  const blink = Math.sin(t * 2.2) > .7 ? 2.8 : .18;
  NEST_FX.led.material.color.copy(NEST_FX.ledColor).multiplyScalar(blink);
  if (NEST_FX.flashT > 0) {
    NEST_FX.flashT = Math.max(0,NEST_FX.flashT-dt);
    const phase = NEST_FX.flashT / .09;
    NEST_FX.flash.visible = phase > 0;
    NEST_FX.flash.scale.setScalar(.62+.61*(1-phase));
    NEST_FX.flash.material.opacity = Math.min(1,phase*1.7);
  }
  for (const p of NEST_FX.pigeons) {
    const inFlight = NEST_FX.scare > 0;
    p.t = inFlight ? p.t + dt : 0;
    const spread = T.MathUtils.smoothstep(p.t,.025,.41);
    const flutter = Math.sin(t*32+p.ph);
    const launch = inFlight ? T.MathUtils.smoothstep(p.t,0,.33) : 0;
    if(inFlight){
      p.g.position.x += p.vx*dt;
      p.g.position.y += dt*1.6*launch;
      p.g.position.z -= dt*1.2*launch;
    }else p.g.position.copy(p.home);
    const flightHeading = Math.atan2(p.vx,-1.2);
    const turn = Math.atan2(Math.sin(flightHeading-p.yaw),Math.cos(flightHeading-p.yaw));
    const peck = inFlight ? 0 : Math.max(0, Math.sin(t*2.7+p.ph))**8;
    p.g.rotation.set(-.14*spread,p.yaw+turn*spread+Math.sin(t*.72+p.ph)*.08*(1-spread),0);
    p.g.visible = p.t < 6;
    p.head.position.set(0,.183-.047*peck,.091+.034*peck);
    p.head.rotation.set(peck*.55,.08*Math.sin(t*1.5+p.ph)*(1-spread),0);
    for(const [i,side] of [-1,1].entries()){
      const wing=p.wings[i],foot=p.feet[i];
      wing.position.set(side*.039,.135+.006*spread,.024-.046*spread);
      wing.rotation.set(.065,side*1.29*(1-spread),side*(-.39+spread*(.57+.81*flutter)));
      wing.scale.setScalar(.57+.43*spread);
      foot.position.set(side*.026,.002+.064*spread,-.011-.061*spread);
      foot.rotation.x=.69*spread;
    }
  }
  if (NEST_FX.scare > 0) NEST_FX.scare -= dt;
  const c = NEST_FX.case, b = NEST_FX.brass;
  if (c) {
    c.vy -= 9.8 * dt; c.p.addScaledVector(c.v.set(c.vx, c.vy, c.vz), dt); c.rx += c.spin * dt;
    if (c.p.y < -.43 && c.vy < 0) { // Peitoril no espaço da câmera.
      c.p.y = -.43; if (c.hits < 3 && c.vy < -0.4) { sndTink(c.hits++); c.vy *= -0.35; c.vx *= 0.6; c.vz *= 0.6; c.spin *= 0.5; } else { c.vy = 0; c.vx *= Math.exp(-dt * 4); c.vz *= Math.exp(-dt * 4); c.spin = c.vx * 25; }
    }
    b.position.copy(c.p); b.rotation.set(Math.PI / 2, 0, c.rx); b.visible = true;
  } else b.visible = false;
}
// Camera-local foreground: a complete supported rifle and two hands. It never joins collision/shot targets.
// Framing is expressed in vertical half-screen units, independent of each map's observation FOV.
function makeSniperView(stage) {
  const view = new T.Group(); view.name = 'sniper-observation'; view.userData.noCol = true; view.visible = false; stage.add(view);
  const rifle = new T.Group(); rifle.name = 'supported-rifle'; view.add(rifle); NEST_FX.rifle = rifle;
  const steel = [], glass = [], rig = [];
  const c = { body: 0x26353e, edge: 0x485c65, black: 0x0c1318, bronze: 0x786344, glove: 0x171d20, panel: 0x20292d, sleeve: 0x29353f, seam: 0x414a4e };
  const put = (list, geo, color, x = 0, y = 0, z = 0, rx = 0, ry = 0, rz = 0) => {
    geo.applyMatrix4(new T.Matrix4().compose(new T.Vector3(x, y, z), new T.Quaternion().setFromEuler(new T.Euler(rx, ry, rz)), new T.Vector3(1, 1, 1))); list.push([geo, color]);
  };
  const oval = (list, color, radii, p, rotation = [0, 0, 0], resolution = 20) => put(list, new T.SphereGeometry(1, resolution, Math.max(8, resolution / 2)).scale(...radii), color, ...p, ...rotation);
  const box = (list, color, w, h, d, x, y, z, rx = 0, ry = 0, rz = 0) => {
    const r = Math.min(w, h, d) * .18, shape = new T.Shape();
    shape.moveTo(-w / 2 + r, -h / 2); shape.lineTo(w / 2 - r, -h / 2); shape.quadraticCurveTo(w / 2, -h / 2, w / 2, -h / 2 + r);
    shape.lineTo(w / 2, h / 2 - r); shape.quadraticCurveTo(w / 2, h / 2, w / 2 - r, h / 2);
    shape.lineTo(-w / 2 + r, h / 2); shape.quadraticCurveTo(-w / 2, h / 2, -w / 2, h / 2 - r);
    shape.lineTo(-w / 2, -h / 2 + r); shape.quadraticCurveTo(-w / 2, -h / 2, -w / 2 + r, -h / 2);
    const geo = new T.ExtrudeGeometry(shape, { depth: d, bevelEnabled: true, bevelSegments: 2, bevelSize: r * .25, bevelThickness: r * .25, curveSegments: 3, steps: 1 }); geo.translate(0, 0, -d / 2);
    put(list, geo, color, x, y, z, rx, ry, rz);
  };
  const profile = (list, color, points, width, bevel = .008) => {
    const shape = new T.Shape(); points.forEach(([z, y], i) => i ? shape.lineTo(-z, y) : shape.moveTo(-z, y)); shape.closePath();
    const geo = new T.ExtrudeGeometry(shape, { depth: width, bevelEnabled: true, bevelSegments: 2, bevelSize: bevel, bevelThickness: bevel, steps: 1 });
    geo.translate(0, 0, -width / 2); geo.rotateY(Math.PI / 2); put(list, geo, color);
  };
  const tube = (list, color, radius, length, x, y, z, segments = 20) => put(list, new T.CylinderGeometry(radius, radius, length, segments), color, x, y, z, Math.PI / 2);
  // Tapered curved surfaces give fingers, wrists and sleeves their own silhouette instead of stretching cylinders.
  const loft = (list, color, points, radii, lengthSegments = 14, radialSegments = 10, folds = 0, roundTip = false) => {
    const curve = new T.CatmullRomCurve3(points.map(p => new T.Vector3(...p)), false, 'centripetal');
    const frames = curve.computeFrenetFrames(lengthSegments, false), positions = [], indices = [];
    const v = new T.Vector3();
    for (let i = 0; i <= lengthSegments; i++) {
      const t = i / lengthSegments, center = curve.getPointAt(t), at = t * (radii.length - 1), k = Math.min(radii.length - 2, Math.floor(at)), f = at - k;
      const a = T.MathUtils.lerp(radii[k][0], radii[k + 1][0], f), b = T.MathUtils.lerp(radii[k][1], radii[k + 1][1], f);
      for (let j = 0; j <= radialSegments; j++) {
        const angle = j / radialSegments * Math.PI * 2;
        const end = roundTip ? Math.sqrt(Math.max(.002, 1 - T.MathUtils.smoothstep(t, .82, 1) ** 2)) : 1;
        const ripple = end * (1 + folds * Math.sin(t * 37 + Math.sin(angle * 2) * 1.8) * Math.sin(Math.PI * t) ** 2);
        v.copy(center).addScaledVector(frames.normals[i], Math.cos(angle) * a * ripple).addScaledVector(frames.binormals[i], Math.sin(angle) * b * ripple); positions.push(v.x, v.y, v.z);
        if (i < lengthSegments && j < radialSegments) { const p = i * (radialSegments + 1) + j, q = p + radialSegments + 1; indices.push(p, p + 1, q, q, p + 1, q + 1); }
      }
    }
    for (const end of [0, lengthSegments]) { const center = curve.getPointAt(end ? 1 : 0), index = positions.length / 3; positions.push(center.x, center.y, center.z); for (let j = 0; j < radialSegments; j++) { const a = end * (radialSegments + 1) + j; if (end) indices.push(index, a, a + 1); else indices.push(index, a + 1, a); } }
    const geo = new T.BufferGeometry(); geo.setAttribute('position', new T.Float32BufferAttribute(positions, 3)); geo.setIndex(indices); geo.computeVertexNormals();
    // Average the duplicated seam normals, keeping the fabric highlights continuous around the arm.
    const normal = geo.attributes.normal, n = new T.Vector3();
    for (let i = 0; i <= lengthSegments; i++) { const a = i * (radialSegments + 1), b = a + radialSegments; n.fromBufferAttribute(normal, a).add(v.fromBufferAttribute(normal, b)).normalize(); normal.setXYZ(a, n.x, n.y, n.z); normal.setXYZ(b, n.x, n.y, n.z); }
    put(list, geo, color);
  };
  const batch = (parts, material, parent, name) => {
    const colors = material.isMeshStandardMaterial ? parts.map(([g, color]) => [g, new T.Color(color).convertSRGBToLinear()]) : parts;
    const mesh = new T.Mesh(mergeGeos(colors), material); mesh.name = name; mesh.userData.noCol = true; mesh.renderOrder = 800; mesh.frustumCulled = false; parent.add(mesh);
    for (const [geo] of parts) geo.dispose(); return mesh;
  };
  const metalMat = new T.MeshStandardMaterial({ vertexColors: true, roughness: .43, metalness: .35, envMapIntensity: .65, emissive: 0x05080b, emissiveIntensity: .08 });
  const clothMat = new T.MeshStandardMaterial({ vertexColors: true, roughness: .88, metalness: 0, envMapIntensity: .2 });
  // Sculpted chassis and cheek stock; the side profiles replace the previous rectangular slabs.
  profile(steel, c.body, [[.29,.065],[-.18,.065],[-.28,.005],[-.78,.005],[-.84,-.035],[-.80,-.075],[-.26,-.075],[-.13,-.14],[.015,-.14],[.075,-.075],[.29,-.07]], .14);
  tube(steel, c.edge, .057, .44, 0, .065, .035);
  profile(steel, c.black, [[.24,.025],[.40,.02],[.50,-.035],[.77,-.035],[.83,-.09],[.82,-.22],[.72,-.24],[.64,-.14],[.35,-.11],[.23,-.07]], .12);
  box(steel, c.body, .145,.075,.23, 0,.015,.62, -.05);
  box(steel, c.black, .15,.21,.042, 0,-.12,.835, -.10);
  profile(steel, c.black, [[.11,-.07],[.19,-.075],[.24,-.23],[.20,-.29],[.14,-.275],[.10,-.14]], .075, .012);
  box(steel, c.body, .085,.11,.14, 0,-.135,-.09, -.09);
  box(steel, c.black, .13,.017,.50, 0,.137,-.025);
  for (let i = 0; i < 11; i++) box(steel, c.edge, .15,.014,.016, 0,.15,-.29+i*.047);
  for (let i = 0; i < 5; i++) box(steel, c.black, .006,.024,.047, .077,-.022,-.32-i*.085);
  tube(steel, c.edge, .022,.49, 0,.019,-1.01);
  tube(steel, c.black, .037,.15, 0,.019,-1.32);
  tube(steel, c.edge, .038,.012, 0,.019,-1.392);
  const collar = (color, r, length, z) => put(steel, new T.LatheGeometry([[r-.008,-length/2],[r,-length/2],[r,length/2],[r-.008,length/2],[r-.008,-length/2]].map(p=>new T.Vector2(...p)),28),color,0,.30,z,Math.PI/2);
  // Open, smoothly tapered optic body with narrow metal trim and a recessed lens, not solid cylinder end caps.
  const optic = [[.107,-.50],[.107,-.46],[.064,-.34],[.061,-.27],[.061,.13],[.075,.20],[.083,.25],[.083,.37],[.088,.385],[.088,.406]];
  put(steel, new T.LatheGeometry(optic.map(([r,z])=>new T.Vector2(r,z)), 28), c.body, 0,.30,0,Math.PI/2);
  for (const z of [-.23,.12]) {
    box(steel, c.black, .082,.09,.054, 0,.192,z);
    collar(c.black,.071,.052,z);
    for (const sx of [-1,1]) oval(steel,c.edge,[.008,.008,.008],[sx*.073,.30,z],[],10);
  }
  collar(c.black,.086,.018,.367);
  collar(c.bronze,.088,.006,.392);
  collar(c.edge,.108,.008,-.499);
  for (let i=0;i<20;i++) { const a=i*Math.PI/10; put(steel,new T.CylinderGeometry(.0017,.0017,.025,5),c.edge,Math.cos(a)*.087,.30+Math.sin(a)*.087,.365,Math.PI/2); }
  put(steel,new T.CylinderGeometry(.033,.033,.043,20),c.black,0,.376,-.04);
  put(steel,new T.CylinderGeometry(.026,.026,.048,20),c.black,.078,.30,-.04,0,0,Math.PI/2);
  put(steel,new T.CylinderGeometry(.024,.024,.003,16),c.edge,.103,.30,-.04,0,0,Math.PI/2);
  put(glass,new T.CircleGeometry(.081,28),0x02060b,0,.30,.407);
  put(glass,new T.CircleGeometry(.101,28),0x02060b,0,.30,-.504,0,Math.PI);
  put(glass,new T.CircleGeometry(.040,24).scale(1,.35,1),0x081623,-.024,.329,.408,0,0,-.3);
  put(glass,new T.RingGeometry(.070,.072,28,1,.35,1.5),0x1c3345,0,.30,.409);
  // Bolt handle, trigger guard and fasteners stay readable as small curved details.
  loft(steel,c.edge,[[.055,.075,.07],[.10,.05,.075],[.14,.01,.10]],[[.008,.008],[.009,.009],[.01,.01]],6,8);
  oval(steel,c.black,[.022,.022,.026],[.15,.006,.103],[],16);
  loft(steel,c.body,[[0,-.095,.06],[0,-.16,.05],[0,-.175,.14],[0,-.13,.19]],[[.009,.009],[.009,.009],[.009,.009],[.009,.009]],10,8);
  for (const z of [-.17,.20]) put(steel,new T.CylinderGeometry(.009,.009,.005,12),c.edge,.082,-.018,z,0,0,Math.PI/2);
  // Articulated bipod with rubber soles. The oversized bag is gone; only the two feet touch the ledge.
  tube(rig,c.black,.035,.075,0,-.09,-.70,16);
  for (const sx of [-1,1]) {
    loft(rig,c.edge,[[sx*.06,-.075,-.72],[sx*.13,-.24,-.75],[sx*.22,-.422,-.78]],[[.014,.014],[.012,.012],[.010,.010]],6,10);
    tube(rig,c.black,.019,.047,sx*.13,-.24,-.75,12);
    oval(rig,c.black,[.050,.014,.045],[sx*.22,-.438,-.78],[],16);
  }
  // Tactile matte gloves & sleeves: left support hand cradles the forend naturally; right hand firmly wraps the pistol grip.
  const hands = [];
  const gCol = 0x1b2026, gTrim = 0x262e36, sCol = 0x25303b, cCol = 0x14181e;
  // Left support hand cradling the forend (z = -0.34..-0.54, x = ±0.07, y = -0.075..+0.005):
  // Smooth continuous palm loft transitioning directly into the wrist (no bloated oval blobs).
  loft(hands, gCol, [
    [-.102, -.130, -.280],
    [-.078, -.108, -.352],
    [-.036, -.097, -.424],
    [.014, -.095, -.488]
  ], [[.050, .034], [.058, .031], [.062, .025], [.050, .019]], 14, 14, 0, true);
  // Left thumb: emerges smoothly from the palm web with a gentle natural joint bend along the left cheek of the forend.
  loft(hands, gCol, [
    [-.080, -.106, -.340],
    [-.093, -.072, -.388],
    [-.090, -.044, -.446],
    [-.082, -.032, -.502]
  ], [[.026, .021], [.021, .018], [.017, .015], [.013, .012]], 14, 10, 0, true);
  // Left fingers (index, middle, ring, pinky): curl smoothly from under the palm up the far (+x) side of the forend.
  for (let i = 0; i < 4; i++) {
    const z = -.505 + i * .034, r = i === 3 ? .0125 : .015, lift = i === 3 ? -.024 : i === 2 ? -.012 : -.004;
    loft(hands, gCol, [
      [.018, -.095, z],
      [.066, -.090, z],
      [.085, -.054, z],
      [.081, lift, z]
    ], [[r, r * .92], [r * .95, r * .88], [r * .85, r * .82], [r * .68, r * .68]], 12, 10, 0, true);
  }
  // Subtle leather knuckle reinforcement band along the outer side of the left palm.
  loft(hands, gTrim, [[-.085, -.095, -.372], [-.070, -.099, -.442], [-.040, -.099, -.495]], [[.012, .008], [.013, .008], [.010, .006]], 8, 8, 0, true);
  // Left cuff and natural-volume bent jacket forearm curving down-left toward the shoulder.
  loft(hands, cCol, [[-.102, -.130, -.280], [-.136, -.162, -.222]], [[.056, .042], [.062, .048]], 5, 14, .012);
  loft(hands, sCol, [
    [-.130, -.156, -.232],
    [-.285, -.282, -.025],
    [-.560, -.495, .240],
    [-1.02, -.900, .560],
    [-1.60, -1.58, .860]
  ], [[.064, .050], [.084, .066], [.112, .088], [.148, .112], [.192, .140]], 24, 16, .04);

  // Right firing hand wrapping firmly around the pistol grip (x = ±0.0375, z = 0.10..0.24, y = -0.07..-0.28):
  // Smooth palm snug against the right side of the grip.
  loft(hands, gCol, [
    [.086, -.218, .275],
    [.066, -.186, .225],
    [.056, -.152, .185],
    [.052, -.120, .155]
  ], [[.046, .034], [.050, .028], [.048, .024], [.036, .019]], 12, 14, 0, true);
  // Three gripping fingers wrapping snugly around the front face of the pistol grip (visible on the -x side).
  for (let i = 0; i < 3; i++) {
    const y = -.154 - i * .034, zf = .094 + i * .011, r = i === 2 ? .0125 : .0145;
    loft(hands, gCol, [
      [.054, y, .178 + i * .006],
      [.056, y, zf + .022],
      [.012, y - .004, zf - .006],
      [-.044, y - .008, zf + .014]
    ], [[r, r * .92], [r * .95, r * .88], [r * .86, r * .82], [r * .70, r * .68]], 12, 10, 0, true);
  }
  // Right index finger resting cleanly along the trigger guard / side of receiver.
  loft(hands, gCol, [
    [.054, -.116, .182],
    [.055, -.115, .122],
    [.044, -.120, .076],
    [.020, -.124, .058]
  ], [[.015, .014], [.014, .013], [.0125, .012], [.010, .010]], 12, 10, 0, true);
  // Right thumb wrapping naturally over the grip web onto the camera-facing (-x) side.
  loft(hands, gCol, [
    [.054, -.112, .225],
    [.018, -.088, .212],
    [-.040, -.092, .182],
    [-.050, -.104, .142]
  ], [[.020, .018], [.018, .016], [.015, .014], [.012, .012]], 12, 10, 0, true);
  // Right cuff and matching-volume jacket forearm extending down-right.
  loft(hands, cCol, [[.086, -.218, .275], [.122, -.268, .330]], [[.054, .042], [.060, .048]], 5, 14, .012);
  loft(hands, sCol, [
    [.116, -.258, .320],
    [.210, -.395, .455],
    [.365, -.635, .690],
    [.610, -1.05, .950],
    [.940, -1.66, 1.18]
  ], [[.064, .050], [.084, .066], [.112, .088], [.148, .112], [.192, .140]], 24, 16, .04);

  const opticGlassMat = new T.MeshStandardMaterial({ vertexColors: true, roughness: .06, metalness: .28, envMapIntensity: 1.5, emissive: 0x061924, emissiveIntensity: .25 });
  batch(steel,metalMat,rifle,'rifle-body-and-optic');
  batch(glass,opticGlassMat,rifle,'optic-glass');
  batch(rig,metalMat,view,'bipod');
  batch(hands,clothMat,rifle,'hands-and-sleeves');
  const flash = NEST_FX.worldFlash.clone(false);
  flash.position.set(0,.019,-1.43); flash.renderOrder = 810; rifle.add(flash); NEST_FX.flash = flash;
  const brass = NEST_FX.worldBrass.clone(false);
  brass.renderOrder = 810; view.add(brass); NEST_FX.brass = brass;
  view.traverse(o=>{o.userData.noCol=true;if(o.isMesh){o.castShadow=false;o.receiveShadow=false;}}); return view;
}
function poseSniperView(dt, now) {
  const aspect = wide.aspect, half = Math.tan(T.MathUtils.degToRad(wide.fov / 2)) * 2.4;
  // Portrait gets a smaller foreground and a little more horizontal room for the hotel.
  const size = aspect < 1 ? .55 : 1, reduced = RM.matches, r = NEST_FX.rifle;
  const t = now * .001;
  // Organic 2-harmonic breathing modulated by breath-hold / recovery
  const breathAmp = reduced ? 0 : (snip.hold && snip.gasp <= 0 ? .22 : snip.gasp > 0 ? 1.8 : 1);
  const breath = breathAmp * (Math.sin(t * 1.45) * .0055 + Math.sin(t * 2.9 + .8) * .0018);
  const breathRoll = breathAmp * Math.cos(t * 1.45) * .0045;
  // Smooth damped settle when lowering the rifle out of the scope back onto the bipod
  snip.unscopeT = Math.max(0, (snip.unscopeT || 0) - dt * 4.2);
  const settle = reduced ? 0 : snip.unscopeT * snip.unscopeT;
  SNIPER_VIEW.position.set(
    half * aspect * (aspect < 1 ? .50 : .69) - settle * half * .14,
    -half * (aspect < 1 ? .46 : .63) + (reduced ? 0 : breath * half * 1.4) + settle * half * .16,
    -2.4 + settle * .14
  );
  SNIPER_VIEW.scale.setScalar(half * size);
  SNIPER_VIEW.rotation.set(.04 + breath - settle * .06, .42 - settle * .12, -.025 + breathRoll);
  const follow = reduced ? 1 : 1 - Math.exp(-dt * 7.5);
  const targetYaw = -T.MathUtils.clamp(snip.yaw, -.8, .8) * .072;
  const targetPitch = T.MathUtils.clamp(snip.pitch - WIDE_ELEV, -.5, .5) * .055;
  const prevY = r.rotation.y;
  r.rotation.y += (targetYaw - r.rotation.y) * follow;
  r.rotation.x += (targetPitch - (r.userData.baseX || 0)) * follow;
  r.userData.baseX = r.rotation.x;
  // Subtle weight cant (roll) as the rifle pans across the parapet, plus punchy recoil & bolt-cycle jolt
  const panVel = dt > 1e-4 ? T.MathUtils.clamp((r.rotation.y - prevY) / dt, -.6, .6) : 0;
  const kick = reduced ? 0 : snip.kick;
  let boltJolt = 0;
  if (!reduced && snip.boltT > 0) {
    snip.boltT = Math.max(0, snip.boltT - dt);
    const bp = 1 - snip.boltT / .75; // 0..1 over 750ms after shot
    if (bp > .42 && bp < .92) boltJolt = Math.sin((bp - .42) / .5 * Math.PI);
  }
  r.rotation.x = r.userData.baseX + kick * .085 - boltJolt * .018;
  r.rotation.z += (panVel * .09 - kick * .04 + boltJolt * .055 - r.rotation.z) * (reduced ? 1 : 1 - Math.exp(-dt * 10));
  r.position.z = kick * .11 - boltJolt * .015;
  r.position.y = kick * .014;
}

// mission rings (only shown to guests)
// Os perfis dos marcadores compartilham os mesmos limites de clique e de interação.
function floorMarkerGeometry(draw) {
  const positions = [], colors = [], indices = [];
  const band = (segments, sweep, rows, offset = 0) => {
    for (let i = 0; i < segments; i++) {
      const center = offset + i * 360 / segments;
      const steps = Math.max(2, Math.ceil(sweep / 7.5));
      const base = positions.length / 3, stride = rows.length;
      for (let j = 0; j <= steps; j++) {
        const angle = T.MathUtils.degToRad(center + sweep * (j / steps - 0.5));
        const edge = segments === 1 && sweep === 360 ? 1 : j === 0 || j === steps ? 0 : 1;
        for (const [radius, light, alpha] of rows) {
          positions.push(radius * Math.cos(angle), radius * Math.sin(angle), 0);
          colors.push(light, light, light, alpha * edge);
        }
      }
      for (let j = 0; j < steps; j++) for (let k = 0; k < stride - 1; k++) {
        const a = base + j * stride + k, b = a + stride;
        indices.push(a, a + 1, b, a + 1, b + 1, b);
      }
    }
  };
  const stroke = (inner, outer) => {
    const width = outer - inner;
    return [
      [inner, 0, 0], [inner + width * 0.09, 0.013, 0.97], [inner + width * 0.23, 0.013, 0.97],
      [inner + width * 0.31, 0.79, 0.96], [inner + width * 0.69, 1, 1],
      [inner + width * 0.76, 0.014, 0.94], [inner + width * 0.91, 0.014, 0.94], [outer, 0, 0]
    ];
  };
  const hairline = (inner, outer, light = 0.90, alpha = 0.8) => [
    [inner, 0, 0], [(inner + outer) / 2, light, alpha], [outer, 0, 0]
  ];
  draw(band, stroke, hairline);
  const geometry = new T.BufferGeometry();
  geometry.setAttribute('position', new T.Float32BufferAttribute(positions, 3));
  geometry.setAttribute('color', new T.Float32BufferAttribute(colors, 4));
  geometry.setIndex(indices);
  geometry.computeVertexNormals();
  return geometry;
}
const FLOOR_MARKERS = {
  mission: [ 'Marcador de missão', 0xeeb758, (band, stroke, line) => {
    band(4, 64, stroke(0.35, 0.496), 45);
    band(4, 18, line(0.414, 0.496, 1, 0.96));
  }],
  self: [ 'Indicador do jogador', 0xf3f9ff, (band, stroke, line) => {
    band(2, 138, stroke(0.31, 0.447), 90);
    band(2, 23, line(0.335, 0.434, 1, 1));
  }],
  contact: [ 'Marcador de cúmplice', 0xf2be57, (band, stroke, line) => {
    band(2, 147, stroke(0.365, 0.48));
    band(2, 108, line(0.327, 0.367, 0.91, 0.78));
  }],
  agent: [ 'Revelação do agente', 0xffc76c, (band, stroke, line) => {
    band(4, 79, stroke(0.410, 0.584), 45);
    band(4, 25, line(0.552, 0.618, 1, 1));
  }],
  verdict: [ 'Revelação do alvo', 0xff5a55, (band, stroke, line) => {
    band(8, 29, stroke(0.472, 0.617), 22.5);
    band(4, 57, line(0.389, 0.45, 0.86, 0.63), 45);
  }],
  ripple: [ 'Pulso de destino', 0xffffff, (band, stroke, line) => {
    band(1, 360, line(0.217, 0.302, 1, 1));
    band(1, 360, line(0.156, 0.214, 0.72, 0.57));
  }],
};
const floorMarkerGeometries = new Map();
function floorMarker(kind, opacity = 0) {
  const [name, color, profile] = FLOOR_MARKERS[kind];
  let geometry = floorMarkerGeometries.get(kind);
  if (!geometry) {
    geometry = floorMarkerGeometry(profile);
    floorMarkerGeometries.set(kind, geometry);
  }
  const mesh = new T.Mesh(geometry, new T.MeshBasicMaterial({
    color, vertexColors: true, transparent: true, opacity, depthWrite: false, toneMapped: false
  }));
  mesh.name = name;
  mesh.userData.floorMarker = kind;
  mesh.userData.noCol = true;
  mesh.rotation.x = -Math.PI / 2;
  mesh.renderOrder = 3;
  mesh.visible = false;
  scene.add(mesh);
  return mesh;
}
function buildRings() {
  for (const marker of RINGS) {
    scene.remove(marker);
    marker.material.dispose();
  }
  RINGS = PROPS.map(m => {
    const marker = floorMarker('mission');
    marker.position.set(m.s[0], LVY(m.lv) + 0.03, m.s[1]);
    return marker;
  });
}
const meRing = floorMarker('self', 0.85);
// "VOCÊ ▾" over the player's own head for the first seconds of each round (and while the guest tutorial runs); only this screen draws it
const meTag = new T.Sprite(new T.SpriteMaterial({
  transparent: true, alphaTest: .005, depthTest: false, depthWrite: false, toneMapped: false
}));
meTag.name = 'Identificação do próprio jogador';
meTag.scale.set(2.0, 1.0, 1); meTag.renderOrder = 999; meTag.visible = false; meTag.userData.noCol = true; scene.add(meTag);
function drawMeTag(text) {
  const c = document.createElement('canvas'); c.width = 256; c.height = 128; const g = c.getContext('2d');
  g.font = '800 60px "Saira Condensed","Arial Narrow",sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle';
  const w = Math.min(231, Math.max(130, g.measureText(text).width + 40));
  const left = 128 - w / 2, right = left + w;
  g.beginPath(); g.moveTo(left + 14, 15); g.lineTo(right - 14, 15);
  g.quadraticCurveTo(right, 15, right, 29); g.lineTo(right, 68);
  g.quadraticCurveTo(right, 83, right - 14, 83); g.lineTo(143, 83);
  g.lineTo(128, 108); g.lineTo(113, 83); g.lineTo(left + 14, 83);
  g.quadraticCurveTo(left, 83, left, 68); g.lineTo(left, 29);
  g.quadraticCurveTo(left, 15, left + 14, 15); g.closePath();
  g.fillStyle = '#19150e'; g.shadowColor = 'rgba(0,0,0,.8)'; g.shadowBlur = 9; g.fill(); g.shadowBlur = 0;
  g.lineJoin = 'round'; g.strokeStyle = '#edbb57'; g.lineWidth = 3; g.stroke();
  g.fillStyle = '#ffe0a0'; g.fillText(text, 128, 48, w - 27);
  const tx = new T.CanvasTexture(c); tx.encoding = T.sRGBEncoding; tx.anisotropy = T.Texture.DEFAULT_ANISOTROPY;
  if (meTag.material.map) meTag.material.map.dispose(); meTag.material.map = tx; meTag.material.needsUpdate = true;
}
const L10N = s => window.MIRA_IDIOMA ? window.MIRA_IDIOMA.t(s) : s; // text that is not on the page (canvas, share sheet) goes through the translation by hand
drawMeTag(L10N('VOCÊ')); if (document.fonts) document.fonts.ready.then(() => drawMeTag(L10N('VOCÊ')));
const agentRing = floorMarker('agent', 0.95);
const shotRing = floorMarker('verdict', 0.9);

// O efeito indica a localização da mira no espaço de jogo.
const laser = new T.Group();
laser.name = 'Feixe de mira com núcleo e dispersão';
laser.userData.noCol = true;
const aimRed = (color, opacity) => new T.MeshBasicMaterial({
  color, transparent:true, opacity, depthWrite:false, blending:T.AdditiveBlending, toneMapped:false
});
const laserAxis = new T.Vector3(0, 1, 0), laserSpan = new T.Vector3();
for (const [radius,color,opacity] of [[.009,0xff5941,.72],[.024,0xee282d,.18]]) {
  const beam = new T.Mesh(new T.CylinderGeometry(radius,radius,1,7,1,true),aimRed(color,opacity));
  beam.userData.noCol=true; beam.renderOrder=4;
  laser.add(beam);
}
laser.visible=false;scene.add(laser);
const laserDot = new T.Group();
laserDot.name='Ponto de mira com halo';
laserDot.userData.noCol=true;
const dot=new T.Mesh(new T.IcosahedronGeometry(.047,1),aimRed(0xff795d,.95));
dot.userData.noCol=true;dot.renderOrder=5;laserDot.add(dot);
const dotGlow=canvasTex(64,64,(g,w,h)=>{
  const blend=g.createRadialGradient(w/2,h/2,0,w/2,h/2,w/2);
  blend.addColorStop(0,'rgba(255,232,207,.92)');
  blend.addColorStop(.27,'rgba(255,173,143,.49)');
  blend.addColorStop(.58,'rgba(248,89,71,.14)');
  blend.addColorStop(1,'rgba(246,64,56,0)');
  g.fillStyle=blend;g.fillRect(0,0,w,h);
});
const aimHalo=new T.Sprite(new T.SpriteMaterial({
  map:dotGlow,color:0xff544a,transparent:true,opacity:.66,blending:T.AdditiveBlending,depthWrite:false,toneMapped:false
}));
aimHalo.name='Halo vermelho do ponto de mira';
aimHalo.scale.set(.235,.235,1);aimHalo.renderOrder=5;aimHalo.userData.noCol=true;laserDot.add(aimHalo);
laserDot.visible=false;scene.add(laserDot);
function showAim(aim) {
  laser.visible=laserDot.visible=!!aim;
  if(!aim)return;
  laserSpan.subVectors(aim,SNIPER_POS);
  const length=laserSpan.length();
  laser.visible=length>.005;
  if(laser.visible){
    laser.position.copy(SNIPER_POS).lerp(aim,.5);
    laser.quaternion.setFromUnitVectors(laserAxis,laserSpan.divideScalar(length));
    laser.scale.y=length;
  }
  laserDot.position.copy(aim);
}

// world props reset / tells
function resetProps() {
  if (SCEN.id || !rooftopReady) { if (SCEN.K) for (const t of Object.values(SCEN.K.tells)) t.reset?.(); FX.length = 0; undoFx(); for (const k in SPAWNED) SPAWNED[k].visible = false; return; }
  if (SCEN.K) for (const k in SCEN.K.tells) { try { SCEN.K.tells[k].reset && SCEN.K.tells[k].reset(); } catch (e) { } }
  briefcase.material = mat(0x7a4a24); painting.rotation.z = 0; safeDoor.rotation.y = 0;
  lampShade.color.set(0xfff0d0); lampShade.emissive.set(0xffc070); lampLight.color.set(0xffc070); lampLight.intensity = 1.4; lampPool.material.color.set(0xffb060).multiplyScalar(0.5);
  tellDrink.visible = false; statue.rotation.y = 0; [st1, st2, st3].forEach(m => m.material = goldM);
  teleHead.rotation.x = TELE_REST[0]; teleHead.rotation.y = TELE_REST[1]; coolerLid.rotation.x = 0;
  waterMat.color.set(0x2aa6c0); waterMat.emissive.set(0x0f7a90); poolLight.color.set(0x5fe0ff); poolPool.material.color.set(0x40d0e0).multiplyScalar(0.3);
  breakerLamp.material = glow(0xff3030, 3); seedMesh.visible = true; bloomMesh.visible = false;
  bonsaiGreen.visible = true; bonsaiRed.visible = false; pondSet(0); cashLamp.material = glow(0x40ff80, 3); cashLamp.visible = true; wheelSpin = 0; rotorSpin = 0;
  sculpture.material = goldSc; sculpture.rotation.y = 0; sculpture.scale.set(1, 1, 1); filmBroken = false; antennaCut = false;
  beaconMat.color.set(0xff3030).multiplyScalar(5); MAST_LIGHTS.forEach(m => m.visible = true);
  FX.length = 0; undoFx(); neonDead.visible = false;
  for (const k in SPAWNED) SPAWNED[k].visible = false;
}
let filmBroken = false, antennaCut = false;
const pondA = [new T.Color(0x1f6f6a), new T.Color(0x0b3a38), new T.Color(0x5fe0d0), new T.Color(0x40d0c0)], pondB = [new T.Color(0xd88a2a), new T.Color(0x6a3a08), new T.Color(0xffa040), new T.Color(0xffa040)];
function pondSet(k) { pondMat.color.copy(pondA[0]).lerp(pondB[0], k); pondMat.emissive.copy(pondA[1]).lerp(pondB[1], k); pondLight.color.copy(pondA[2]).lerp(pondB[2], k); pondPool.material.color.copy(pondA[3]).lerp(pondB[3], k).multiplyScalar(0.25); }
const FX = [];
// ---------------------------------------------------------------- mission effects
// Small items the agent can leave behind. Built on first use, cached per mission, hidden again at the next round.
const SPAWNED = {};
const ITEM_M = {};
const im = (c, o) => { const k = c + JSON.stringify(o || {}); if (!ITEM_M[k]) ITEM_M[k] = mat(c, o); return ITEM_M[k]; };
let cachedPaperItems;
function paperItemMaterials() {
  if(cachedPaperItems)return cachedPaperItems;
  const surface=(note)=>canvasTex(256, 192, (g,w,h)=>{
    const rng=mulberry32(note?678:980);
    const wash=g.createLinearGradient(0,0,w,h);
    wash.addColorStop(0,note?'#ede4d3':'#dfcca4');
    wash.addColorStop(.57,note?'#fff5e0':'#eee0bd');
    wash.addColorStop(1,note?'#dbcba8':'#d9c2a0');
    g.fillStyle=wash;g.fillRect(0,0,w,h);
    for(let i=0;i<1550;i++){
      const x=rng()*w,y=rng()*h;
      g.fillStyle=i%3?'rgba(122,98,67,.10)':'rgba(251,240,213,.23)';
      g.fillRect(x,y,.6+rng()*2.9,.4+rng()*1.25);
    }
    if(note){
      g.lineCap='round';g.strokeStyle='rgba(40,66,88,.88)';
      for(let i=0;i<4;i++){
        const rowY=54+i*25;
        for(let x=35;x<213-i%2*38;x+=13+rng()*8){
          g.lineWidth=1.4+rng()*1.4;g.beginPath();g.moveTo(x,rowY+rng()*2);
          g.bezierCurveTo(x+4,rowY-6+rng()*7,x+7,rowY+5,x+10,rowY-1+rng()*4);g.stroke();
        }
      }
      g.fillStyle='rgba(145,123,85,.22)';g.fillRect(1,94,w-2,2);
      g.fillStyle='rgba(255,244,216,.36)';g.fillRect(1,96,w-2,2);
      g.strokeStyle='rgba(175,69,64,.57)';g.lineWidth=1.3;g.strokeRect(28,39,27,12);
    }else{
      g.strokeStyle='rgba(124,96,65,.34)';g.lineWidth=1.8;
      g.beginPath();g.moveTo(6,h-12);g.lineTo(w/2,h*.52);g.lineTo(w-6,h-12);g.stroke();
      g.fillStyle='rgba(136,109,76,.2)';g.fillRect(5,h-10,w-10,1);
    }
  });
  cachedPaperItems={
    note:new T.MeshStandardMaterial({map:surface(true),roughness:.91,side:T.DoubleSide}),
    envelope:new T.MeshStandardMaterial({map:surface(false),roughness:.91})
  };
  return cachedPaperItems;
}

function makeItem(kind, c) {
  const g = new T.Group();
  const addPart = (geo, material, x = 0, y = 0, z = 0) => {
    const mesh = new T.Mesh(geo, material);
    mesh.position.set(x, y, z);
    mesh.castShadow = mesh.receiveShadow = true;
    g.add(mesh);
    return mesh;
  };
  const boxPart = (w, h, d, material, x, y, z) => addPart(new T.BoxGeometry(w, h, d), material, x, y, z);
  const rounded = (w, h, d, r, material, x, y, z) =>
    addPart(MIRA_BEVELED_PANEL(T, w, h, d, r), material, x, y, z);
  const roundPart = (top, bottom, h, material, x, y, z, seg = 10) =>
    addPart(new T.CylinderGeometry(top, bottom, h, seg), material, x, y, z);
  const profile = (rings, material, x, y, z, segments = 10) =>
    addPart(new T.LatheGeometry(rings.map(([radius, height]) => new T.Vector2(radius, height)), segments), material, x, y, z);
  const flat = (outline, material, x, y, z) => {
    const shape = new T.Shape();
    shape.moveTo(...outline[0]);
    for (const point of outline.slice(1)) shape.lineTo(...point);
    shape.closePath();
    const mesh = addPart(new T.ShapeGeometry(shape).rotateX(-Math.PI / 2), material, x, y, z);
    mesh.castShadow = false;
    return mesh;
  };
  const paper = im(0xf6f1e8, { roughness: 0.9 });
  const dark = im(0x15161a, { roughness: 0.42 });
  const gold = im(0xd9a441, { metalness: 0.85, roughness: 0.3 });
  const silver = im(0xc4cbd2, { metalness: 0.72, roughness: 0.31 });
  const red = im(0xb72e39, { roughness: 0.6 });
  const ink = im(0x45515d, { roughness: 0.85 });
  const flatBand = (radius, tube, material, x, y, z) =>
    addPart(new T.TorusGeometry(radius, tube, 4, 14).rotateX(Math.PI / 2), material, x, y, z);
  switch (kind) {
    case 'note': {
      const noteMat = paperItemMaterials().note;
      const base = new T.PlaneGeometry(.120,.090,12,8).rotateX(-Math.PI/2);
      const v=base.getAttribute('position');
      const foldAt=(x,z)=>.0026+.0017*Math.abs(z/.045)-.00065*Math.cos(x/.06*Math.PI*2)
        +.0067*T.MathUtils.smoothstep(x,.033,.060)*T.MathUtils.smoothstep(z,.013,.044);
      for(let i=0;i<v.count;i++){
        const x=v.getX(i),z=v.getZ(i);
        const bend=T.MathUtils.smoothstep(z,.019,.045);
        v.setXYZ(i,x-.0024*bend*T.MathUtils.smoothstep(x,.039,.060),foldAt(x,z),z);
      }
      base.computeVertexNormals();
      addPart(base,noteMat).name='Papel dobrado, com vinco e tinta';
      addPart(MIRA_BEVELED_PANEL(T,.115,.085,.0020,.0038).rotateX(-Math.PI/2),
        im(0xd9cbb0,{roughness:.91}),0,.00108,-.001).name='Segunda folha rente à mesa';
      const dogear=new T.BufferGeometry();
      dogear.setAttribute('position',new T.Float32BufferAttribute([
        .033,.0042,.036, .057,.0109,.043, .054,.0055,.017
      ],3));
      dogear.computeVertexNormals();
      addPart(dogear,im(0xd7c1a0,{roughness:.85,side:T.DoubleSide})).name='Dobra levantada na ponta';
      break;
    }
    case 'envelope': {
      const envelope=paperItemMaterials().envelope;
      addPart(MIRA_BEVELED_PANEL(T,.157,.107,.0088,.0048).rotateX(-Math.PI/2),
        im(0xe4d4b1,{roughness:.89}),0,.0045,0).name='Corpo de papel com margens dobradas';
      const face=new T.PlaneGeometry(.148,.100).rotateX(-Math.PI/2);
      addPart(face,envelope,0,.0091,0).name='Papel texturizado da face superior';
      flat([[-.072,-.044],[.072,-.044],[0,.020]],im(0xcfb48a,{roughness:.92}),0,.0098,0)
        .name='Vinco triangular da aba';
      flat([[-.068,-.041],[.068,-.041],[0,.016]],paper,0,.0103,0).name='Aba de fechamento';
      const wax=profile([[0,0],[.0089,0],[.0125,.0006],[.0132,.0022],[.0118,.0044],
        [.0095,.0051],[.0064,.0045],[0,.0045]],red,0,.0104,-.014,14);
      wax.name='Selo de cera com borda irregular';
      flatBand(.0074,.0008,im(0xdb6757),0,.0153,-.014).name='Gravação circular do selo';
      const sign=flat([[.0039,0],[0,.0036],[-.0039,0],[0,-.0036]],
        im(0xc05c50,{roughness:.66}),0,.0151,-.014);
      sign.name='Losango em relevo na cera';
      break;
    }
    case 'chip': {
      rounded(0.048, 0.014, 0.033, 0.002, dark, 0, 0.008, 0);
      for (let i = 0; i < 4; i++) for (const sign of [-1, 1]) {
        boxPart(0.002, 0.0015, 0.008, gold, -0.014 + i * 0.008, 0.015, sign * 0.014);
      }
      const led = addPart(new T.SphereGeometry(0.005, 6, 4), glow(0x40ff80, 4), 0.016, 0.018, 0);
      FLAMES.push(led);
      break;
    }
    case 'coin':
      roundPart(0.030, 0.030, 0.004, gold, 0, 0.002, 0, 16);
      flatBand(0.024, 0.0014, im(0xf0c873, { metalness: 0.75, roughness: 0.33 }), 0, 0.0045, 0);
      flat([[0, 0.013], [0.008, 0], [0, -0.013], [-0.008, 0]], im(0xa57435, { metalness: 0.56 }), 0, 0.005, 0);
      break;
    case 'chips':
      [[0, 0, 0xd9a441], [0.06, 0.02, 0xb8252a], [-0.05, 0.04, 0x2e5fa8]].forEach(([x, z, color], i) => {
        const h = 0.03 + i * 0.015, material = im(color, { roughness: 0.4 });
        roundPart(0.055, 0.055, h, material, x, h / 2, z, 14);
        flatBand(0.037, 0.002, paper, x, h + 0.0006, z);
        roundPart(0.031, 0.031, 0.005, im(0x25262b), x, h * 0.52, z, 12).scale.set(1.77, 1, 1.77);
      });
      break;
    case 'rose': {
      const leaf = im(0x3f7d44, { roughness: 0.84, side: T.DoubleSide });
      const stem = roundPart(0.0033, 0.0044, 0.20, im(0x315739), 0, 0.006, 0, 6);
      stem.rotation.z = Math.PI / 2;
      flat([[0, 0], [-0.024, 0.008], [-0.057, 0.026], [-0.028, 0.030]], leaf, 0.005, 0.010, 0);
      flat([[0, 0], [0.008, -0.019], [0.036, -0.031], [0.028, -0.009]], leaf, 0.008, 0.012, 0);
      for (let i = 0; i < 5; i++) {
        const a = i * Math.PI * 2 / 5;
        const petal = new T.SphereGeometry(0.018, 6, 4).scale(1, 0.57, 0.79).rotateY(a);
        addPart(petal, i % 2 ? im(0xe04b56) : red, 0.106 + Math.cos(a) * 0.013, 0.022, Math.sin(a) * 0.013);
      }
      addPart(new T.IcosahedronGeometry(0.013, 1), im(0x972236), 0.109, 0.031, 0.001);
      break;
    }
    case 'key':
      flatBand(0.013, 0.0036, gold, -0.015, 0.0032, 0);
      boxPart(0.048, 0.004, 0.010, gold, 0.021, 0.003, 0);
      boxPart(0.012, 0.005, 0.014, gold, 0.039, 0.0028, -0.0045);
      boxPart(0.004, 0.005, 0.010, gold, 0.027, 0.0028, -0.005);
      break;
    case 'cigar':
      profile([[0, -0.055], [0.0053, -0.055], [0.0071, -0.045], [0.007, 0.046], [0.0053, 0.055], [0, 0.055]],
        im(0x714631, { roughness: 0.82 }), 0, 0.007, 0, 8).rotation.z = Math.PI / 2;
      roundPart(0.0076, 0.0076, 0.012, gold, 0.028, 0.007, 0, 8).rotation.z = Math.PI / 2;
      roundPart(0.0078, 0.0078, 0.004, red, 0.028, 0.007, 0, 8).rotation.z = Math.PI / 2;
      break;
    case 'card':
      for (let i = 0; i < 3; i++) {
        const card = rounded(0.082, 0.003, 0.054, 0.002, paper, i * 0.012, 0.0015 + i * 0.003, i * 0.004);
        card.rotation.y = i * 0.25;
      }
      boxPart(0.065, 0.001, 0.034, im(0x274b64), 0.024, 0.0105, 0.008).rotation.y = 0.5;
      flat([[0, 0.012], [0.011, 0], [0, -0.012], [-0.011, 0]], paper, 0.024, 0.0115, 0.008).rotation.y = 0.5;
      break;
    case 'glass': {
      const liquid = c || 0xd94040;
      profile([[0, 0], [0.024, 0], [0.024, 0.005], [0.004, 0.009], [0.004, 0.057], [0.023, 0.069],
        [0.032, 0.091], [0.034, 0.130], [0.030, 0.130]], glassClear, 0, 0, 0);
      roundPart(0.028, 0.017, 0.036, im(liquid, { emissive: liquid, emissiveIntensity: 0.25, roughness: 0.24 }), 0, 0.088, 0);
      break;
    }
    case 'bottle': {
      const tone = c || 0x3e6b3a;
      const body = im(tone, { roughness: 0.19, metalness: 0.1, emissive: tone, emissiveIntensity: 0.35, transparent: true, opacity: 0.92 });
      profile([[0, 0], [0.043, 0], [0.049, 0.017], [0.047, 0.237], [0.037, 0.269], [0.023, 0.286],
        [0.016, 0.319], [0.016, 0.38], [0, 0.38]], body, 0, 0, 0, 12);
      const cap=profile([[0,0],[.0155,0],[.0180,.0025],[.0180,.016],
        [.0171,.019],[.0142,.020],[0,.020]],gold,0,.379,0,18);
      cap.name='Tampa torneada de latão';
      const ribs=[],rib=new T.BoxGeometry(.0014,.010,.0017);
      for(let i=0;i<18;i++){
        const a=2*Math.PI*i/18;
        ribs.push([rib.clone().rotateY(a).translate(Math.sin(a)*.0177,.390,Math.cos(a)*.0177),0xe0b47a]);
      }
      addPart(mergeGeos(ribs),vcol({roughness:.39,metalness:.70})).name='Dezoito estrias da tampa';
      const label = new T.CylinderGeometry(0.048, 0.049, 0.065, 10, 1, true);
      addPart(label, im(0xdfd0a6, { roughness: 0.82 }), 0, 0.135, 0);
      break;
    }
    case 'sticker': {
      const material = new T.MeshBasicMaterial({ color: new T.Color(c || 0xffffff).multiplyScalar(1.6), toneMapped: false, side: T.DoubleSide });
      const mark = addPart(new T.CircleGeometry(0.030, 14), material);
      mark.castShadow = false;
      const icon = addPart(new T.RingGeometry(0.0145, 0.0185, 4).rotateZ(Math.PI / 4),
        new T.MeshBasicMaterial({ color: 0x27333c, side: T.DoubleSide }), 0, 0, 0.0006);
      icon.castShadow = false;
      break;
    }
    case 'mark': {
      const tex = canvasTex(128, 128, ctx => {
        ctx.strokeStyle = c ? '#' + new T.Color(c).getHexString() : '#f6f1e8';
        ctx.lineCap = 'round';
        ctx.lineWidth = 8;
        ctx.beginPath(); ctx.moveTo(23, 26); ctx.bezierCurveTo(47, 44, 79, 79, 101, 102);
        ctx.moveTo(103, 27); ctx.bezierCurveTo(89, 43, 58, 74, 25, 104); ctx.stroke();
        ctx.lineWidth = 6;
        ctx.beginPath(); ctx.ellipse(64, 64, 51, 48, 0.14, 0.13, 6.12); ctx.stroke();
        ctx.lineWidth = 2; ctx.globalAlpha = 0.42;
        ctx.beginPath(); ctx.ellipse(65, 64, 54, 50, 0.14, 0.4, 5.65); ctx.stroke();
      });
      addPart(new T.PlaneGeometry(1, 1), new T.MeshBasicMaterial({
        map: tex, transparent: true, toneMapped: false, side: T.DoubleSide, depthWrite: false,
      })).castShadow = false;
      break;
    }
    case 'glove': {
      const leather = im(0x292c34, { roughness: 0.78 });
      rounded(0.077, 0.017, 0.102, 0.008, leather, 0, 0.012, -0.018);
      for (let i = 0; i < 4; i++) {
        const len = [0.046, 0.056, 0.051, 0.038][i];
        rounded(0.014, 0.014, len, 0.0035, leather, -0.029 + i * 0.019, 0.012, 0.044 + len / 2).rotation.y = (i - 1.5) * 0.1;
      }
      rounded(0.017, 0.017, 0.049, 0.004, leather, 0.046, 0.015, 0.008).rotation.y = 0.73;
      boxPart(0.074, 0.004, 0.016, im(0x444853), 0, 0.021, -0.055);
      break;
    }
    case 'glasses': {
      const lens = im(0x23394a, { roughness: 0.16, metalness: 0.32, transparent: true, opacity: 0.84 });
      for (const sign of [-1, 1]) {
        const x = sign * 0.034;
        rounded(0.053, 0.034, 0.006, 0.0025, dark, x, 0.018, -0.012);
        rounded(0.045, 0.027, 0.003, 0.0012, lens, x, 0.018, -0.008);
        boxPart(0.006, 0.006, 0.074, dark, sign * 0.049, 0.008, 0.022).rotation.y = -sign * 0.48;
      }
      boxPart(0.019, 0.007, 0.005, dark, 0, 0.021, -0.013);
      break;
    }
    case 'phone':
      rounded(0.068, 0.008, 0.136, 0.003, dark, 0, 0.004, 0);
      addPart(new T.PlaneGeometry(0.059, 0.108).rotateX(-Math.PI / 2), glow(0xa0d4fa, 1.16), 0, 0.0104, 0.004).castShadow = false;
      boxPart(0.016, 0.001, 0.003, im(0x222b38), 0, 0.011, -0.055);
      boxPart(0.037, 0.001, 0.009, im(0xf7faff), 0, 0.011, 0.045);
      break;
    case 'ring':
      addPart(new T.TorusGeometry(0.014, 0.0035, 6, 16), gold, 0, 0.014, 0);
      roundPart(0.006, 0.004, 0.003, gold, 0, 0.029, 0, 8);
      addPart(new T.OctahedronGeometry(0.0063), im(0xcce5ff, { roughness: 0.1, metalness: 0.23 }), 0, 0.034, 0);
      break;
    case 'puddle': {
      const geo = new T.CircleGeometry(0.22, 24);
      const points = geo.attributes.position;
      for (let i = 1; i < points.count; i++) {
        const x = points.getX(i), z = points.getY(i), a = Math.atan2(z, x);
        const radius = 0.94 + 0.12 * Math.cos(3 * a + 0.2) + 0.095 * Math.sin(5 * a);
        points.setXY(i, x * radius, z * radius * 0.83);
      }
      const spill = addPart(geo.rotateX(-Math.PI / 2), new T.MeshStandardMaterial({
        color: c || 0xd94040, transparent: true, opacity: 0.70, roughness: 0.09, metalness: 0.21, depthWrite: false,
      }));
      spill.castShadow = false; spill.renderOrder = 2;
      break;
    }
    case 'lemons': {
      const lemon = new T.SphereGeometry(0.054, 10, 7).scale(1.19, 0.93, 0.90);
      const pos = lemon.attributes.position;
      for (let i = 0; i < pos.count; i++) {
        const x = pos.getX(i), ratio = Math.abs(x) / 0.0643;
        pos.setX(i, x * (1 + Math.pow(ratio, 3) * 0.12));
      }
      lemon.computeVertexNormals();
      [[0, 0], [0.11, 0.05], [0.04, -0.1]].forEach(([x, z], i) => {
        addPart(lemon, im(i === 1 ? 0xe2b942 : 0xf2d040, { roughness: 0.73 }), x, 0.05, z).rotation.y = i * 0.85;
      });
      break;
    }
    case 'ribbon': {
      const geo = new T.PlaneGeometry(0.027, 0.29, 1, 9).translate(0, -0.145, 0);
      const p = geo.attributes.position;
      for (let i = 0; i < p.count; i++) p.setZ(i, Math.sin(p.getY(i) * 34) * 0.023);
      geo.computeVertexNormals();
      addPart(geo, im(0xc8322f, { roughness: 0.61, side: T.DoubleSide }));
      for (const sign of [-1, 1]) {
        const loop = new T.TorusGeometry(0.027, 0.0055, 5, 10).scale(1.13, 0.53, 0.9).rotateZ(sign * 0.38);
        addPart(loop, red, sign * 0.027, 0.003, 0.003);
      }
      break;
    }
    case 'stone': {
      const stone = new T.DodecahedronGeometry(0.111, 0).scale(1.02, 0.72, 0.91);
      const p = stone.attributes.position;
      for (let i = 0; i < p.count; i++) {
        const x = p.getX(i), y = p.getY(i), z = p.getZ(i);
        const erosion = 1 + 0.092 * Math.sin(53 * x + 31 * y + 25 * z);
        p.setXYZ(i, x * erosion, y * erosion, z * erosion);
      }
      stone.computeVertexNormals();
      addPart(stone, im(c || 0x3a3a3e, { roughness: 0.96 }), 0, 0.077, 0).rotation.y = 0.3;
      break;
    }
    case 'book': {
      const cover = im(c || 0xc8322f, { roughness: 0.67 });
      boxPart(0.022, 0.247, 0.155, paper, 0, 0.13, 0);
      for (const sign of [-1, 1]) boxPart(0.0042, 0.26, 0.17, cover, sign * 0.012, 0.13, 0);
      boxPart(0.026, 0.257, 0.010, cover, 0, 0.13, -0.077);
      boxPart(0.0014, 0.006, 0.094, gold, 0.0145, 0.148, 0);
      boxPart(0.0014, 0.004, 0.074, gold, 0.0145, 0.134, 0);
      break;
    }
    case 'usb':
      rounded(0.017, 0.008, 0.035, 0.002, red, 0, 0.004, -0.008);
      boxPart(0.013, 0.005, 0.018, silver, 0, 0.004, 0.016);
      for (const x of [-0.0034, 0.0034]) boxPart(0.0028, 0.0009, 0.004, dark, x, 0.007, 0.018);
      break;
    case 'palette': {
      const board = new T.CylinderGeometry(0.105, 0.105, 0.008, 14).scale(1.12, 1, 0.75);
      addPart(board, im(0xd8c8a0, { roughness: 0.9 }), 0, 0.004, 0);
      const colors = [0xc8322f, 0xe9c33b, 0x2e5fa8, 0x3f8a3a, 0xf6f0e0];
      colors.forEach((tone, i) => {
        const a = i * 1.24, paint = new T.SphereGeometry(0.016, 7, 5).scale(1.15, 0.36, 0.82).rotateY(a);
        addPart(paint, im(tone, { roughness: 0.4 }), Math.cos(a) * 0.069, 0.010, Math.sin(a) * 0.045);
      });
      break;
    }
    case 'bag': {
      const body = new T.CylinderGeometry(0.072, 0.052, 0.147, 4, 1, true).rotateY(Math.PI / 4).scale(1, 1, 0.65);
      addPart(body, im(c || 0xc8322f, { roughness: 0.78, side: T.DoubleSide }), 0, 0.076, 0);
      for (let i = 0; i < 3; i++) boxPart(0.013, 0.143, 0.0009, paper, (i - 1) * 0.026, 0.077, 0.028).rotation.x = -0.062;
      for (let i = 0; i < 7; i++) {
        const kernel = new T.IcosahedronGeometry(0.017, 0).scale(1, 0.82, 1).rotateY(i);
        addPart(kernel, im(i % 3 ? 0xfff4d0 : 0xf2c14e, { roughness: 0.9 }),
          -0.029 + (i % 3) * 0.028, 0.149 + (i % 2) * 0.017, -0.014 + Math.floor(i / 3) * 0.014);
      }
      break;
    }
    default:
      rounded(0.078, 0.078, 0.078, 0.005, dark, 0, 0.04, 0);
  }
  g.userData.noCol = true;
  return g;
}
// handles into the scene: 'name', 'name|index', 'name|key|children|0'... or an array of those; globals are resolved from H
function resolveH(h) {
  if (!h) return [];
  if (Array.isArray(h)) return h.flatMap(resolveH);
  if (typeof h !== 'string') return [h];
  const parts = h.split('|'); let o = H[parts[0]];
  for (let i = 1; i < parts.length && o !== undefined; i++) o = o[parts[i]];
  if (o === undefined || o === null) return [];
  return Array.isArray(o) ? o.filter(Boolean) : (o.isObject3D || o.isMaterial || o.isLight) ? [o] : Object.values(o).filter(x => x && (x.isObject3D || x.isMaterial));
}
const UNDO = [];
function matOf(o) { if (o.isMaterial) return o; if (!o.userData.ownMat) { o.material = o.material.clone(); o.userData.ownMat = true; } return o.material; }
function fxTween(live, d, fn) { if (live) FX.push({ k: 'g', t: 0, d, fn }); else fn(1); }
function fxApply(fx, m, live) {
  if (!fx) return;
  if (Array.isArray(fx)) { fx.forEach(f => fxApply(f, m, live)); return; }
  const y0 = LVY(m.lv), hs = resolveH(fx.h);
  switch (fx.k) {
    case 'legacy': legacyTell(fx.n, live); break;
    case 'host': break; // the host raises his glass (handled by the simulation)
    case 'spawn': {
      const key = m.k + '#' + MISSIONS.indexOf(m); let o = SPAWNED[key];
      if (!o) {
        o = makeItem(fx.item, fx.c); o.position.set(fx.at[0], y0 + fx.at[1], fx.at[2]);
        // flat things lie on a surface unless told to face a wall (z / x); vertical things (marks, stickers) face +z unless told to lie flat
        const vert = fx.item === 'mark' || fx.item === 'sticker', face = fx.face || (vert ? 'z' : 'up');
        if (fx.ry) o.rotateY(fx.ry); if (fx.rx) o.rotateX(fx.rx); if (face === 'x') o.rotateY(Math.PI / 2);
        if (vert) { if (face === 'up') o.rotateX(-Math.PI / 2); } else if (face !== 'up') o.rotateX(-Math.PI / 2);
        scene.add(o); SPAWNED[key] = o;
      }
      o.visible = true; const s = fx.s || 1;
      fxTween(live, 0.5, u => o.scale.setScalar(s * (0.02 + 0.98 * u)));
      UNDO.push(() => { o.visible = false; });
    } break;
    case 'hide': for (const o of hs) { const v = o.visible, s0 = o.scale.clone(); UNDO.push(() => { o.visible = v; o.scale.copy(s0); }); fxTween(live, 0.45, u => { o.scale.copy(s0).multiplyScalar(Math.max(0.001, 1 - u)); if (u >= 1) o.visible = false; }); } break;
    case 'off': for (const o of hs) { const v = o.visible; UNDO.push(() => { o.visible = v; }); fxTween(live, 0.9, u => { o.visible = u >= 1 ? false : (Math.sin(u * 42) > -0.2 && u < 0.8); }); } break;
    case 'vis': for (const o of hs) { const v = o.visible; UNDO.push(() => { o.visible = v; }); o.visible = true; } break;
    case 'tint': for (const o of hs) { const mt = matOf(o); if (!mt.color) continue; const c0 = mt.color.clone(), c1 = new T.Color(fx.c); const e0 = mt.emissive ? mt.emissive.clone() : null, e1 = mt.emissive && fx.e !== undefined ? new T.Color(fx.e) : null; UNDO.push(() => { mt.color.copy(c0); if (e0) mt.emissive.copy(e0); }); fxTween(live, 0.9, u => { mt.color.copy(c0).lerp(c1, u); if (e1) mt.emissive.copy(e0).lerp(e1, u); }); } break;
    case 'glow': for (const o of hs) { const mt = o.isMaterial ? o : o.material; const c0 = mt.color.clone(), c1 = new T.Color(fx.c).multiplyScalar(fx.i == null ? 3 : fx.i); UNDO.push(() => { mt.color.copy(c0); }); fxTween(live, 0.7, u => mt.color.copy(c0).lerp(c1, u)); } break;
    case 'rot': for (const o of hs) { const a0 = o.rotation[fx.ax], a1 = a0 + fx.a; UNDO.push(() => { o.rotation[fx.ax] = a0; }); fxTween(live, 0.8, u => { o.rotation[fx.ax] = a0 + (a1 - a0) * u; }); } break;
    case 'move': for (const o of hs) { const p0 = o.position.clone(); UNDO.push(() => { o.position.copy(p0); }); fxTween(live, 0.8, u => o.position.set(p0.x + fx.d3[0] * u, p0.y + fx.d3[1] * u, p0.z + fx.d3[2] * u)); } break;
    case 'rollMat': for (const o of hs) {
      const amounts=o.morphTargetInfluences;
      if(!amounts)continue;
      const initial=amounts[0];
      UNDO.push(()=>{amounts[0]=initial;});
      fxTween(live,0.86,u=>{amounts[0]=initial+(1-initial)*u;});
    } break;
    case 'scale': for (const o of hs) { const s0 = o.scale.clone(); UNDO.push(() => { o.scale.copy(s0); }); fxTween(live, 0.8, u => o.scale.set(s0.x + (fx.s[0] - s0.x) * u, s0.y + (fx.s[1] - s0.y) * u, s0.z + (fx.s[2] - s0.z) * u)); } break;
    case 'light': for (const L of hs) { const i0 = L.intensity, i1 = fx.i == null ? i0 : fx.i, c0 = L.color.clone(), c1 = fx.c !== undefined ? new T.Color(fx.c) : c0; UNDO.push(() => { L.intensity = i0; L.color.copy(c0); }); fxTween(live, 0.8, u => { L.intensity = i0 + (i1 - i0) * u; L.color.copy(c0).lerp(c1, u); }); } break;
    case 'screen': { const c0 = screenMat.color.clone(); UNDO.push(() => screenMat.color.copy(c0)); fxTween(live, 0.6, u => screenMat.color.copy(c0).multiplyScalar(1 - (1 - fx.c) * u)); } break;
    case 'beacon': { const c0 = beaconMat.color.clone(); UNDO.push(() => beaconMat.color.copy(c0)); beaconMat.color.set(fx.c).multiplyScalar(5); } break;
    case 'scen': { const t = SCEN.K && SCEN.K.tells[fx.key]; if (t) { t.tell(live); UNDO.push(() => { try { t.reset && t.reset(); } catch (e) { } }); } } break;
  }
}
function undoFx() { while (UNDO.length) { try { UNDO.pop()(); } catch (e) { } } }
function applyTell(obj, live) { const m = MISSIONS[obj]; if (m) fxApply(m.fx, m, live); }
function legacyTell(obj, live) {
  if (obj === 0) briefcase.material = mat(0x1b1b1f);
  if (obj === 1) painting.rotation.z = 0.12;
  if (obj === 2) safeDoor.rotation.y = -1.13;
  if (obj === 3) { if (live) FX.push({ k: 'flicker', t: 0, d: 1.6 }); lampShade.color.set(0xd8ecff); lampShade.emissive.set(0x9ec8ff); lampLight.color.set(0x9ec8ff); lampPool.material.color.set(0x9ec8ff).multiplyScalar(0.5); }
  if (obj === 4) tellDrink.visible = true;
  if (obj === 5) { statue.rotation.y = Math.PI / 2; [st1, st2, st3].forEach(m => m.material = silverM); }
  if (obj === 6 && live) FX.push({ k: 'shake', t: 0, d: 2.2 });
  if (obj === 8) { if (live) FX.push({ k: 'tele', t: 0, d: 1.8 }); else { teleHead.rotation.x = TELE_AIM[0]; teleHead.rotation.y = TELE_AIM[1]; } }
  if (obj === 9) { if (live) FX.push({ k: 'lid', t: 0, d: 0.7 }); else coolerLid.rotation.x = -1.5; }
  if (obj === 10) { if (live) FX.push({ k: 'water', t: 0, d: 2.5 }); else { waterMat.color.set(0x9a4fd8); waterMat.emissive.set(0x5a2aa0); poolLight.color.set(0xb070ff); poolPool.material.color.set(0xa060ff).multiplyScalar(0.3); } }
  if (obj === 11) { neonDead.visible = true; breakerLamp.material = glow(0x40ff80, 3); if (live) FX.push({ k: 'neon', t: 0, d: 1.4 }); }
  if (obj === 12) { seedMesh.visible = false; bloomMesh.visible = true; if (live) { bloomMesh.scale.setScalar(0.01); FX.push({ k: 'bloom', t: 0, d: 1.2 }); } else bloomMesh.scale.setScalar(1); }
  if (obj === 13) { bonsaiGreen.visible = false; bonsaiRed.visible = true; if (live) { bonsaiRed.scale.setScalar(0.3); FX.push({ k: 'bonsai', t: 0, d: 1.4 }); } else bonsaiRed.scale.setScalar(1); }
  if (obj === 14) { if (live) FX.push({ k: 'pond', t: 0, d: 2.5 }); else pondSet(1); }
  if (obj === 15) { cashLamp.material = glow(0xff3030, 3); if (live) FX.push({ k: 'cash', t: 0, d: 1.6 }); }
  if (obj === 16) wheelSpin = 1;
  if (obj === 17) rotorSpin = 1;
  if (obj === 18) { sculpture.material = blackSc; if (live) FX.push({ k: 'sculpt', t: 0, d: 1.6 }); else { sculpture.rotation.y = 0.8; sculpture.scale.set(1, 1.4, 1); } }
  if (obj === 19) filmBroken = true;
  if (obj === 20) { antennaCut = true; beaconMat.color.set(0x40ff80).multiplyScalar(5); MAST_LIGHTS.forEach(m => m.visible = false); if (live) FX.push({ k: 'mast', t: 0, d: 1.2 }); }
}
const violet = new T.Color(0x9a4fd8), violetE = new T.Color(0x5a2aa0), teal = new T.Color(0x2aa6c0), tealE = new T.Color(0x0f7a90);
function stepFX(dt) {
  for (let i = FX.length - 1; i >= 0; i--) {
    const f = FX[i]; f.t += dt; const u = Math.min(1, f.t / f.d), ease = u * u * (3 - 2 * u);
    if (f.k === 'g') f.fn(ease, u);
    if (f.k === 'flicker') lampLight.intensity = Math.sin(f.t * 40) > 0.2 ? 1.4 : 0.05;
    if (f.k === 'shake') vaseCrown.rotation.z = Math.sin(f.t * 30) * 0.12 * (1 - f.t / f.d);
    if (f.k === 'tele') { teleHead.rotation.x = TELE_REST[0] + (TELE_AIM[0] - TELE_REST[0]) * ease; teleHead.rotation.y = TELE_REST[1] + (TELE_AIM[1] - TELE_REST[1]) * ease; }
    if (f.k === 'lid') coolerLid.rotation.x = -1.5 * ease;
    if (f.k === 'water') { waterMat.color.copy(teal).lerp(violet, ease); waterMat.emissive.copy(tealE).lerp(violetE, ease); poolLight.color.copy(new T.Color(0x5fe0ff)).lerp(new T.Color(0xb070ff), ease); poolPool.material.color.copy(new T.Color(0x40d0e0)).lerp(new T.Color(0xa060ff), ease).multiplyScalar(0.3); }
    if (f.k === 'neon') neonDead.visible = Math.sin(f.t * 35) > -0.3 || u > 0.8;
    if (f.k === 'bloom') bloomMesh.scale.setScalar(0.01 + 0.99 * ease);
    if (f.k === 'bonsai') bonsaiRed.scale.setScalar(0.3 + 0.7 * ease);
    if (f.k === 'pond') pondSet(ease);
    if (f.k === 'cash') cashLamp.visible = Math.sin(f.t * 30) > 0 || u > 0.9;
    if (f.k === 'sculpt') { sculpture.rotation.y = 0.8 * ease; sculpture.scale.set(1, 1 + 0.4 * ease, 1); }
    if (f.k === 'mast') MAST_LIGHTS.forEach((m, i) => m.visible = u < (i + 1) / MAST_LIGHTS.length ? true : false);
    if (f.t >= f.d) { if (f.k === 'flicker') lampLight.intensity = 1.4; if (f.k === 'shake') vaseCrown.rotation.z = 0; if (f.k === 'neon') neonDead.visible = true; if (f.k === 'cash') cashLamp.visible = true; if (f.k === 'mast') MAST_LIGHTS.forEach(m => m.visible = false); FX.splice(i, 1); }
  }
  if (SCEN.id || !rooftopReady) return;
  const tt = performance.now() / 1000;
  FLAMES.forEach((f, i) => { const k = 0.85 + Math.sin(tt * 11 + i * 1.7) * 0.08 + Math.sin(tt * 23 + i) * 0.06; f.scale.set(k, k * 1.25, k); });
  FIRE.forEach((f, i) => { const p = f.userData.ph; const k = 0.7 + Math.sin(tt * 9 + p) * 0.2 + Math.sin(tt * 17 + p * 2) * 0.12; f.scale.set(k, k * (1.1 + Math.sin(tt * 13 + p) * 0.35), k); f.rotation.z = Math.sin(tt * 7 + p) * 0.12; f.position.y = 0.62 + Math.sin(tt * 11 + p) * 0.04; });
  if (!SCEN.id) {
    COAST0.setTime(tt);
    if (MAP0K) MAP0K.update(dt, tt);
  }
  fireLight.intensity=FIRE.some(flame=>flame.visible)&&H.firePool.visible
    ?1.6+Math.sin(tt*12.3)*0.25+Math.sin(tt*31)*0.15:0;
  causticTex.offset.set(Math.sin(tt * 0.11) * 0.08, tt * 0.012); waterMat.emissiveIntensity = 0.45 + Math.sin(tt * 1.7) * 0.1;
  poolFloatMotion.forEach((f,i)=>{
    f.position.set(Math.sin(tt*0.23+i*2)*0.28,Math.sin(tt*1.3+i)*0.014,Math.cos(tt*0.17+i)*0.19);
    f.rotation.set(Math.sin(tt*1.06+i)*0.041,tt*0.057+i,Math.cos(tt*1.16+i)*0.048,'YXZ');
  });
  H.wtLight.visible=Math.sin(tt*2.2)>-0.2;
  neonMat.opacity = Math.random() < 0.03 ? 0.6 : 1;
  // upper levels: koi circling, steam over the hot tub, the roulette wheel, the helicopter rotor, the beacon and the film
  KOI.forEach((fish,i) => {
    const d=fish.userData, a=tt*d.sp+d.ph;
    fish.position.set(Math.cos(a)*d.r,d.baseY+Math.sin(tt*2+d.ph)*0.009,Math.sin(a)*d.r);
    fish.rotation.y=-a;
    KOI_TAILS[i].rotation.y=Math.sin(tt*6.3+d.ph)*0.37;
  });
  wheel.rotation.y += dt * (wheelSpin ? 9 : 0.25);
  rotor.rotation.y += dt * (rotorSpin ? 26 : 0.5); tailRotor.rotation.x += dt * (rotorSpin ? 40 : 1.2); heliLight.visible = rotorSpin ? Math.sin(tt * 14) > 0 : Math.sin(tt * 1.5) > -0.6;
  beacon.visible = antennaCut ? true : Math.sin(tt * 2.5) > -0.2;
  if(!SCEN.id){
    if(updateHelipadCloth)updateHelipadCloth(tt);
    if(updateTubSurface)updateTubSurface(tt);
    if(updateCinemaReels)updateCinemaReels(tt);
    STEAM.forEach(s=>{
      const d=s.userData,u=(tt*0.25+d.ph)%1;
      s.position.set(d.bx+Math.sin(tt*0.7+d.ph)*0.15,0.85+u*1.42,d.bz+0.16*u);
      s.material.opacity=0.18*(1-u);s.scale.setScalar(0.58+u*1.14);
    });
    const fr=Math.floor(tt*8)*2+Number(filmBroken);
    if(fr!==filmFrame){filmFrame=fr;drawFilm(tt,filmBroken);}
    screenLight.color.set(filmBroken?0xff5040:0x9fb8ff);
  }
  PLANTS.forEach((p, i) => { if (p !== vaseCrown || !FX.some(f => f.k === 'shake')) p.rotation.x = Math.sin(tt * 0.8 + i) * 0.02; });
}

// ---------------------------------------------------------------- characters
// A real Mixamo skeleton (rest pose + motion-capture clips taken from the three.js example rigs Xbot and
// "Samba Dancing") drives low-poly rigid pieces hung on each bone, so elbows, knees and spines bend naturally.
// RIG is injected below as JSON: bones in cm (T-pose, identity rotations) and clips resampled at 12 fps.
const RIG = {"bones":[{"n":"Hips","p":null,"pos":[0,103.991,2.076],"q":[0,0,0,1],"wp":[0,1.0399,0.0208]},{"n":"Spine","p":"Hips","pos":[0,10.182,0.132],"q":[0,0,0,1],"wp":[0,1.1417,0.0221]},{"n":"Spine1","p":"Spine","pos":[0,10.083,-1.001],"q":[0,0,0,1],"wp":[0,1.2426,0.0121]},{"n":"Spine2","p":"Spine1","pos":[0,9.1,-1.373],"q":[0,0,0,1],"wp":[0,1.3336,-0.0017]},{"n":"Neck","p":"Spine2","pos":[0,16.672,-2.516],"q":[0,0,0,1],"wp":[0,1.5003,-0.0268]},{"n":"Head","p":"Neck","pos":[0,9.618,1.685],"q":[0,0,0,1],"wp":[0,1.5965,-0.01]},{"n":"LeftShoulder","p":"Spine2","pos":[4.57,10.946,-2.628],"q":[0,0,0,1],"wp":[0.0457,1.443,-0.0279]},{"n":"LeftArm","p":"LeftShoulder","pos":[10.592,-0.525,-2.232],"q":[0,0,0,1],"wp":[0.1516,1.4378,-0.0503]},{"n":"LeftForeArm","p":"LeftArm","pos":[27.842,0,0],"q":[0,0,0,1],"wp":[0.43,1.4378,-0.0503]},{"n":"LeftHand","p":"LeftForeArm","pos":[28.329,0,0],"q":[0,0,0,1],"wp":[0.7133,1.4378,-0.0503]},{"n":"RightShoulder","p":"Spine2","pos":[-4.57,10.946,-2.628],"q":[0,0,0,1],"wp":[-0.0457,1.443,-0.0279]},{"n":"RightArm","p":"RightShoulder","pos":[-10.593,-0.525,-2.232],"q":[0,0,0,1],"wp":[-0.1516,1.4378,-0.0503]},{"n":"RightForeArm","p":"RightArm","pos":[-27.842,0,0],"q":[0,0,0,1],"wp":[-0.43,1.4378,-0.0503]},{"n":"RightHand","p":"RightForeArm","pos":[-28.329,0,0],"q":[0,0,0,1],"wp":[-0.7133,1.4378,-0.0503]},{"n":"LeftUpLeg","p":"Hips","pos":[8.208,-6.752,-1.6],"q":[0,0,0,1],"wp":[0.0821,0.9724,0.0048]},{"n":"LeftLeg","p":"LeftUpLeg","pos":[0,-44.37,0.285],"q":[0,0,0,1],"wp":[0.0821,0.5287,0.0076]},{"n":"LeftFoot","p":"LeftLeg","pos":[0,-44.428,-2.982],"q":[0,0,0,1],"wp":[0.0821,0.0844,-0.0222]},{"n":"LeftToeBase","p":"LeftFoot","pos":[0,-8.729,10.711],"q":[0,0,0,1],"wp":[0.0821,-0.0029,0.0849]},{"n":"RightUpLeg","p":"Hips","pos":[-8.208,-6.752,-1.6],"q":[0,0,0,1],"wp":[-0.0821,0.9724,0.0048]},{"n":"RightLeg","p":"RightUpLeg","pos":[0,-44.371,0.286],"q":[0,0,0,1],"wp":[-0.0821,0.5287,0.0076]},{"n":"RightFoot","p":"RightLeg","pos":[0,-44.428,-2.984],"q":[0,0,0,1],"wp":[-0.0821,0.0844,-0.0222]},{"n":"RightToeBase","p":"RightFoot","pos":[0,-8.729,10.711],"q":[0,0,0,1],"wp":[-0.0821,-0.0029,0.0849]}]}; RIG.clips = window.MIRA_RIG_CLIPS = {};
const RS = 0.0105; // cm -> m; guests end up about 1.75 m tall
const DRINKS = [0xd94040, 0xf2c14e, 0xffd9a0, 0x9be0c0, 0xb3122e];
const BONES = RIG.bones.map(b => b.n);
const QT = new T.Quaternion(), QT2 = new T.Quaternion();
// sample a clip's local rotation for one bone at time t (seconds) into q
function sampleQ(clip, bone, t, q, pingpong) {
  const a = clip.q[bone]; if (!a) return false;
  const n = clip.n, d = clip.dur;
  let f;
  if (n <= 2 || d <= 0) f = 0;
  else if (pingpong) { let tt = t % (2 * d); if (tt < 0) tt += 2 * d; if (tt > d) tt = 2 * d - tt; f = tt / d * (n - 1); }
  else { let tt = t % d; if (tt < 0) tt += d; f = tt / d * (n - 1); }
  const i0 = Math.min(n - 1, Math.floor(f)), i1 = Math.min(n - 1, i0 + 1), k = f - i0;
  q.set(a[i0 * 4], a[i0 * 4 + 1], a[i0 * 4 + 2], a[i0 * 4 + 3]);
  if (k > 0 && i1 !== i0) { QT2.set(a[i1 * 4], a[i1 * 4 + 1], a[i1 * 4 + 2], a[i1 * 4 + 3]); q.slerp(QT2, k); }
  return true;
}
function sampleHipsY(clip, t, pingpong) {
  const a = clip.hips; if (!a || !a.length) return 103;
  const n = clip.n, d = clip.dur; let f;
  if (n <= 2 || d <= 0) f = 0; else if (pingpong) { let tt = t % (2 * d); if (tt > d) tt = 2 * d - tt; f = tt / d * (n - 1); } else { let tt = t % d; f = tt / d * (n - 1); }
  const i0 = Math.min(n - 1, Math.floor(f)), i1 = Math.min(n - 1, i0 + 1), k = f - i0;
  return a[i0 * 3 + 1] * (1 - k) + a[i1 * 3 + 1] * k;
}
const EU = new T.Euler();
const E = (x, y, z) => new T.Quaternion().setFromEuler(EU.set(x, y, z, 'XYZ'));
// Malhas compartilhadas em centímetros, no espaço local do rig.
function skinSurface(rows, columns, sample, loop = false) {
  const positions = [], indices = [];
  const width = loop ? columns : columns + 1;
  for (let j = 0; j <= rows; j++) for (let i = 0; i < width; i++) {
    positions.push(...sample(j / rows, i / columns, j, i));
    if (j === rows || (!loop && i === columns)) continue;
    const a = j * width + i, b = j * width + (i + 1) % width;
    indices.push(a, a + width, b, b, a + width, b + width);
  }
  const geometry = new T.BufferGeometry();
  geometry.setAttribute('position', new T.Float32BufferAttribute(positions, 3));
  geometry.setIndex(indices);
  geometry.computeVertexNormals();
  return geometry;
}
function skinSweep(sections, sides = 8) {
  const section = (t, u, j) => {
    const [x, y, z, depth, width] = sections[j];
    const a = -u * Math.PI * 2;
    return [x, y + depth * Math.cos(a), z + width * Math.sin(a)];
  };
  return skinSurface(sections.length - 1, sides, section, true);
}
// Cada anel guarda a altura, os raios transversal e frontal, o desvio e o relevo da face.
function anatomyProfile(rings, axis = 'y', sides = 12) {
  const face = axis === '-y' ? -1 : 1;
  const shape = skinSurface(rings.length - 1, sides, (t, u, j) => {
    const [y, width, depth, drift = 0, relief = 0] = rings[j];
    const angle = u * Math.PI * 2;
    const side = Math.cos(angle), front = Math.sin(angle);
    return [width * side, y, drift + depth * front + face * relief * Math.max(0, face * front) ** 4];
  }, true);
  if (axis === 'x') shape.rotateZ(-Math.PI / 2);
  if (axis === '-x') shape.rotateZ(Math.PI / 2);
  if (axis === '-y') shape.rotateX(Math.PI);
  return shape;
}
const upperArmRings = [
  [-6.8,.12,.12], [-5.27,3.58,3.75], [-3.37,4.86,4.86], [0,5.05,5.1],
  [5.2,4.42,4.66,.13,.31],
  [10.2,3.98,4.42,.39,.25], [16.4,3.72,3.90,.22,.22], [22.4,3.32,3.58,.06,.12],
  [27.8,3.42,3.50,-.06,.19],
];
const forearmRings = [
  [-2.65,.025,.025], [-1.62,2.37,2.38], [0,3.41,3.49], [4.4,3.70,3.88,-.16,.19],
  [8.7,3.50,3.78,-.30,.27], [14,3.18,3.48,-.19,.23], [20.6,2.58,3.04,-.08,.16],
  [28.3,2.50,2.65], [30.05,1.68,1.81], [30.64,.025,.025],
];
const thighRings = [
  [-4.1,.025,.025], [-2.8,4.72,4.55], [0,6.63,6.49], [7.35,6.50,7.12,-.29],
  [14.4,6.44,6.74,-.49], [24.4,5.88,6.05,-.32], [35,4.99,5.23,-.18],
];
const calfRings = [
  [-3.86,.025,.025], [-2.96,3.03,3.25,-.16,.11], [0,4.42,4.37,-.11,.31],
  [3.06,4.47,4.58,.13,.25], [8.5,4.64,4.98,.45,.19], [14.4,4.36,5.06,.60,.22],
  [21.2,3.90,4.55,.60,.28], [29,3.19,3.71,.46,.23], [36.4,2.78,3.07,.91,.14],
  [44.4,2.78,2.90,2.24], [46.13,1.93,1.93,2.35], [46.98,.025,.025,2.35],
];
const ankleRings = [
  [25.5,.25,.25,.50], [29,3.12,3.62,.46,.20], [36.4,2.76,3.05,.91,.14],
  [44.4,2.76,2.88,2.24], [46.13,1.93,1.93,2.35], [46.98,.025,.025,2.35],
];
const continueProfile = (rings, offset, skip) => rings.slice(skip).map(([y,...shape]) => [y + offset,...shape]);
function tagHandPart(geometry, fn) {
  const g = geometry.index ? geometry.toNonIndexed() : geometry;
  if (!g.attributes.normal) g.computeVertexNormals();
  const pos = g.attributes.position, arr = new Float32Array(pos.count);
  for (let i = 0; i < pos.count; i++) arr[i] = fn(pos.getX(i), pos.getY(i), pos.getZ(i));
  g.setAttribute('handPart', new T.BufferAttribute(arr, 1));
  return g;
}
function joinHandGeos(list, side) {
  let n = 0; for (const g of list) n += g.attributes.position.count;
  const pos = new Float32Array(n * 3), nor = new Float32Array(n * 3), hp = new Float32Array(n);
  let o = 0;
  for (const g of list) {
    pos.set(g.attributes.position.array, o * 3);
    nor.set(g.attributes.normal.array, o * 3);
    hp.set(g.attributes.handPart.array, o);
    o += g.attributes.position.count;
  }
  const out = new T.BufferGeometry();
  out.setAttribute('position', new T.BufferAttribute(pos, 3));
  out.setAttribute('normal', new T.BufferAttribute(nor, 3));
  out.setAttribute('uv', new T.BufferAttribute(new Float32Array(n * 2), 2));
  out.setAttribute('handPart', new T.BufferAttribute(hp, 1));
  if (side < 0) { out.scale(-1, 1, 1); flipWinding(out); }
  return out;
}
function handGeo(side) {
  const palm = tagHandPart(skinSweep([
    [-2.55, 0, 0, .04, .07], [-1.65, -.03, 0, 1.05, 2.24],
    [-.12, 0, .08, 1.43, 2.56], [2.3, .09, .17, 1.68, 3.36],
    [4.74, .04, .05, 1.64, 3.62], [7.11, -.12, -.03, 1.44, 3.43],
    [8.46, -.27, -.11, 1.15, 2.88], [8.94, -.34, -.10, 0.12, 1.83],
  ], 10), () => 0);
  const flesh = [palm], nails = [];
  const digits = [
    [-2.57, 5.21, .70, -.40, .41], [-.89, 6.07, .76, .03, .16],
    [.84, 5.76, .74, .07, -.10], [2.49, 4.78, .65, .31, -.53],
  ];
  const thumb = [3.56, 4.74, 1.01, 1.37, -4.55];
  const nail = (x, y, z, w, squeeze, slope, partVal) => {
    const n = faceLens(w, squeeze, .16, 7).rotateX(-Math.PI / 2)
      .rotateZ(slope).translate(x, y, z);
    nails.push(tagHandPart(n, () => partVal));
  };
  for (const [z, l, r, splay, step] of digits) {
    const x = 7.72 + step, bend = .349 + r * .064, end = x + l * .895;
    const endY = -.25 - l * bend;
    flesh.push(tagHandPart(skinSweep([
      [x - .63, -.16, z * .92, r * .86, r * .86],
      [x + .22, -.19, z, r * 1.08, r * 1.04],
      [x + l * .39, -.30 - l * .12, z + splay * .35, r * .91, r * .84],
      [x + l * .63, -.29 - l * .28, z + splay * .7, r * .85, r * .79],
      [end - .29, endY + .16, z + splay, r * .67, r * .71],
      [end + .19, endY - .035, z + splay, r * .46, r * .49],
      [end + .40, endY - .088, z + splay, .035, .05],
    ], 7), px => Math.max(.02, T.MathUtils.smoothstep(px, x - .45, x + l * .42))));
    nail(end - .36, endY + r * .68 + .13, z + splay, .60 + r * .18, r * .55, -.48, 1);
  }
  const [z, l, r, out, shift] = thumb, start = 7.72 + shift;
  flesh.push(tagHandPart(skinSweep([
    [start - 1.24, -.15, z - .68, .63, .73],
    [start, -.30, z - .17, r, r * .99],
    [start + l * .35, -.53, z + out * .59, r * .91, r * .84],
    [start + l * .63, -.81, z + out * .94, r * .73, r * .72],
    [start + l * .77, -1.08, z + out * 1.08, r * .51, r * .53],
    [start + l * .86, -1.16, z + out * 1.12, .05, .055],
  ], 8), (px, _, pz) => -Math.max(.02, T.MathUtils.smoothstep((px - start) + (pz - z) * .6, -.35, l * .45))));
  nail(start + l * .68, -.35, z + out, .80, .43, -.38, -1);
  return { shell: joinHandGeos(flesh, side), nails: joinHandGeos(nails, side) };
}
function handBlend(mesh, handBone, boneIx) {
  const partAttr = mesh.geometry.attributes.handPart;
  if (!partAttr) return null;
  const fore = handBone.parent && boneIx.has(handBone.parent) ? boneIx.get(handBone.parent) : undefined;
  const finObj = handBone.children.find(c => c.name.endsWith('Fingers'));
  const thObj = handBone.children.find(c => c.name.endsWith('Thumb'));
  const iFin = finObj ? boneIx.get(finObj) : undefined;
  const iTh = thObj ? boneIx.get(thObj) : undefined;
  const sign = handBone.name.startsWith('Left') ? 1 : -1;
  return (pos, i, si, sw, k) => {
    const hp = partAttr.getX(i), x = sign * pos.getX(i);
    const wFore = fore !== undefined && hp === 0 ? .44 * (1 - T.MathUtils.smoothstep(x, -2.4, 2.5)) : 0;
    const wFin = hp > 0 && iFin !== undefined ? hp : 0;
    const wTh = hp < 0 && iTh !== undefined ? -hp : 0;
    si[k + 1] = fore ?? 0; sw[k + 1] = wFore;
    si[k + 2] = wFin > 0 ? iFin : (iTh ?? 0); sw[k + 2] = wFin > 0 ? wFin : wTh;
    sw[k] = Math.max(0, 1 - wFore - wFin - wTh);
  };
}
// Adaptado do modelo canônico do MediaPipe (Apache-2.0, ver fonte/MediaPipe-LICENSE.txt).
// Coordenadas em milímetros × 100, sem UV. Triângulos separados por região anatômica.
const FACE_MESH = {
  xyz: [
    0,-3406,5980,0,-1127,7476,0,-2089,6058,-464,955,6634,0,-463,7587,0,366,7243,0,2473,5789,-4253,2578,3280,0,4019,5285,0,4886,5385,
    0,8262,4482,0,-3707,5865,0,-3918,5569,0,-3994,5219,0,-4542,5405,0,-4746,5529,0,-5020,5601,0,-5365,5535,0,-6150,5071,0,-1501,7112,
    -416,-1466,6448,-7088,5435,100,-2629,2036,3848,-3198,1986,3797,-3775,2039,3646,-4466,2423,3155,-2164,2190,3852,-3208,3224,4116,-2674,3205,4092,-3745,3165,3972,
    -4161,3059,3720,-5062,1934,2776,-2267,-7426,4390,-4446,2664,3173,-7215,2263,73,-5800,2350,2204,-2845,-721,4433,-711,-3329,5877,-606,-3925,5445,-1432,-3501,5496,
    -1915,-3803,5029,-1131,-3974,5190,-1564,-4083,4842,-2650,-5004,4188,-427,-1094,7361,-496,-476,7440,-5253,3882,3363,-1719,975,4558,-1609,-943,5814,-1651,-611,5581,
    -4766,-702,3535,-478,296,7101,-3735,4508,4550,-4589,4302,4048,-6279,6615,1426,-1221,4142,5106,-2193,3100,4001,-3103,-4353,4096,-6720,-4789,-1745,-1194,-1307,5738,
    -730,-1594,5833,-2456,-4343,4284,-2205,-4305,4162,-4986,4802,3752,-1592,-1258,5457,-2645,4525,4922,-2760,5101,5016,-3524,8006,3729,-5600,5715,2724,-3064,6566,4530,
    -5721,4255,2831,-6374,4786,1592,-673,-3688,5738,-1263,-3788,5418,-1733,-3953,5001,-1044,-1465,5662,-2321,-4329,4258,-2057,-4478,4521,-2153,-4276,4038,-947,-1035,6512,
    -1469,-4036,4605,-1024,-3990,4927,-533,-3993,5138,-770,-6095,4986,-700,-5292,5448,-670,-4950,5510,-631,-4695,5449,-583,-4518,5340,-1537,-4423,4745,-1616,-4476,4814,
    -1729,-4619,4854,-1839,-4829,4824,-2368,-3106,4868,-7542,-1049,-2431,0,-1724,6601,-1827,-4400,4399,-1930,-4412,4497,-597,-2014,5866,-1406,-1714,5241,-662,-1819,5864,
    -2342,572,4294,-3327,105,4114,-1726,-919,5273,-5133,7486,2660,-4539,6320,3683,-3987,5109,4466,-2170,-5440,4456,-1396,5012,5316,-1620,6599,4921,-1891,8236,4275,
    -4196,2235,3375,-5733,1412,2432,-1860,2356,3843,-4989,3075,3084,-1303,1416,4831,-1306,-673,6416,-6465,937,1690,-5259,946,2974,-4432,722,3523,-3301,862,3873,
    -2430,1131,4039,-1821,1468,4224,-563,2308,5567,-6338,-529,1881,-5588,3208,2688,-243,-1463,7071,-1611,339,4895,-7743,2365,-2005,-1391,1851,4449,-1786,-978,4850,
    -4671,2664,3084,-1334,-284,6097,-7271,-2891,-2252,-1856,2585,3758,-923,73,6672,-5001,-6135,1893,-5085,-7179,715,-7159,-812,-72,-5843,-5248,924,-6847,3663,725,
    -2413,-8259,4119,-180,-1690,6573,-2104,-164,4566,-6408,2236,1561,-3670,2360,3635,-3177,2294,3776,-2196,-4598,4480,-6235,-1944,1664,-1293,-9296,4094,-3211,-8533,2802,
    -4069,-7993,1925,0,6545,5027,0,-9403,4264,-2724,2316,3777,-2288,2399,3698,-1998,2497,3689,-6130,3399,2039,-2288,2887,3775,-2724,2962,3872,-3177,2964,3877,
    -3670,2928,3724,-4018,2857,3483,-7556,4107,-992,-4018,2484,3441,0,-2522,5932,-1776,-2684,5213,-1222,-1182,5952,-731,-2537,5815,0,3271,5236,-4135,-6997,2672,
    -3312,-7661,3383,-1314,-8640,4702,-5941,-6224,-631,-1998,2744,3744,-901,1237,5754,0,-8765,4891,-2309,-8974,3609,-6954,-2440,-131,-1099,-4459,5121,-1181,-4580,5190,
    -1256,-4788,5237,-1325,-5107,5205,-1546,-5819,4758,-1954,-4184,4432,-2118,-4137,4555,-2285,-4051,4582,-2850,-3666,4485,-5279,-2239,2861,-947,1908,5197,-1314,3105,4231,
    -1780,2860,3882,-1845,-4099,4247,-5436,-4030,2110,-766,3182,4861,-1939,-6614,4521,0,1059,6775,-517,1584,6148,0,1728,6317,-1247,230,5681,0,-7942,5181,
    0,-6991,5153,-998,-6931,4980,-3289,-5383,3796,-2312,-1566,4590,-2680,-6112,4096,-3833,-1537,4138,-2962,-2274,4441,-4387,-2683,3644,-1217,-7834,4969,-1542,-137,5201,
    -3878,-6042,3311,-3084,-6810,3814,-3747,-4504,3726,-6094,-3206,1473,-4589,-4729,2983,-6583,-3941,70,-3493,-3196,4130,-1256,802,5308,-1126,-934,6539,-1443,-1143,5905,
    -923,-529,7003,-1755,3529,4328,-2633,3714,4365,-3388,3722,4309,-4076,3675,4076,-4623,3475,3646,-5172,2536,2671,-7297,763,-49,-4707,1651,3110,-4072,1477,3477,
    -3270,1471,3732,-2528,1617,3865,-1971,1859,3962,-1580,2098,4085,-7664,673,-2436,-1397,-1340,5630,-885,659,6233,-767,-968,7078,-460,-1334,6787,-749,-1068,6798,
    -1236,-1586,5480,-387,-1410,6958,-320,-1608,6509,-1640,2556,3864,-1256,2467,4204,-1031,2383,4616,-4253,2772,3315,-4530,2910,3340,464,955,6634,4253,2578,3280,
    416,-1466,6448,7088,5435,100,2629,2036,3848,3198,1986,3797,3775,2039,3646,4466,2423,3155,2164,2190,3852,3208,3224,4116,2674,3205,4092,3745,3165,3972,
    4161,3059,3720,5062,1934,2776,2267,-7426,4390,4446,2664,3173,7215,2263,73,5800,2350,2204,2845,-721,4433,711,-3329,5877,606,-3925,5445,1432,-3501,5496,
    1915,-3803,5029,1131,-3974,5190,1564,-4083,4842,2650,-5004,4188,427,-1094,7361,496,-476,7440,5253,3882,3363,1719,975,4558,1609,-943,5814,1651,-611,5581,
    4766,-702,3535,478,296,7101,3735,4508,4550,4589,4302,4048,6279,6615,1426,1221,4142,5106,2193,3100,4001,3103,-4353,4096,6720,-4789,-1745,1194,-1307,5738,
    730,-1594,5833,2456,-4343,4284,2205,-4305,4162,4986,4802,3752,1592,-1258,5457,2645,4525,4922,2760,5101,5016,3524,8006,3729,5600,5715,2724,3064,6566,4530,
    5721,4255,2831,6374,4786,1592,673,-3688,5738,1263,-3788,5418,1733,-3953,5001,1044,-1465,5662,2321,-4329,4258,2057,-4478,4521,2153,-4276,4038,947,-1035,6512,
    1469,-4036,4605,1024,-3990,4927,533,-3993,5138,770,-6095,4986,700,-5292,5448,670,-4950,5510,631,-4695,5449,583,-4518,5340,1537,-4423,4745,1616,-4476,4814,
    1729,-4619,4854,1839,-4829,4824,2368,-3106,4868,7542,-1049,-2431,1827,-4400,4399,1930,-4412,4497,597,-2014,5866,1406,-1714,5241,662,-1819,5864,2342,572,4294,
    3327,105,4114,1726,-919,5273,5133,7486,2660,4539,6320,3683,3987,5109,4466,2170,-5440,4456,1396,5012,5316,1620,6599,4921,1891,8236,4275,4196,2235,3375,
    5733,1412,2432,1860,2356,3843,4989,3075,3084,1303,1416,4831,1306,-673,6416,6465,937,1690,5259,946,2974,4432,722,3523,3301,862,3873,2430,1131,4039,
    1821,1468,4224,563,2308,5567,6338,-529,1881,5588,3208,2688,243,-1463,7071,1611,339,4895,7743,2365,-2005,1391,1851,4449,1786,-978,4850,4671,2664,3084,
    1334,-284,6097,7271,-2891,-2252,1856,2585,3758,923,73,6672,5001,-6135,1893,5085,-7179,715,7159,-812,-72,5843,-5248,924,6847,3663,725,2413,-8259,4119,
    180,-1690,6573,2104,-164,4566,6408,2236,1561,3670,2360,3635,3177,2294,3776,2196,-4598,4480,6235,-1944,1664,1293,-9296,4094,3211,-8533,2802,4069,-7993,1925,
    2724,2316,3777,2288,2399,3698,1998,2497,3689,6130,3399,2039,2288,2887,3775,2724,2962,3872,3177,2964,3877,3670,2928,3724,4018,2857,3483,7556,4107,-992,
    4018,2484,3441,1776,-2684,5213,1222,-1182,5952,731,-2537,5815,4135,-6997,2672,3312,-7661,3383,1314,-8640,4702,5941,-6224,-631,1998,2744,3744,901,1237,5754,
    2309,-8974,3609,6954,-2440,-131,1099,-4459,5121,1181,-4580,5190,1256,-4788,5237,1325,-5107,5205,1546,-5819,4758,1954,-4184,4432,2118,-4137,4555,2285,-4051,4582,
    2850,-3666,4485,5279,-2239,2861,947,1908,5197,1314,3105,4231,1780,2860,3882,1845,-4099,4247,5436,-4030,2110,766,3182,4861,1939,-6614,4521,517,1584,6148,
    1247,230,5681,998,-6931,4980,3289,-5383,3796,2312,-1566,4590,2680,-6112,4096,3833,-1537,4138,2962,-2274,4441,4387,-2683,3644,1217,-7834,4969,1542,-137,5201,
    3878,-6042,3311,3084,-6810,3814,3747,-4504,3726,6094,-3206,1473,4589,-4729,2983,6583,-3941,70,3493,-3196,4130,1256,802,5308,1126,-934,6539,1443,-1143,5905,
    923,-529,7003,1755,3529,4328,2633,3714,4365,3388,3722,4309,4076,3675,4076,4623,3475,3646,5172,2536,2671,7297,763,-49,4707,1651,3110,4072,1477,3477,
    3270,1471,3732,2528,1617,3865,1971,1859,3962,1580,2098,4085,7664,673,-2436,1397,-1340,5630,885,659,6233,767,-968,7078,460,-1334,6787,749,-1068,6798,
    1236,-1586,5480,387,-1410,6958,320,-1608,6509,1640,2556,3864,1256,2467,4204,1031,2383,4616,4253,2772,3315,4530,2910,3340,
  ],
  eye: [
    173,155,133,246,33,7,382,398,362,263,466,249,381,384,382,154,155,157,398,382,384,173,157,155,388,390,466,161,246,163,
    249,466,390,7,163,246,374,386,380,145,153,159,385,380,386,158,159,153,387,373,388,160,161,144,390,388,373,163,144,161,
    386,374,387,159,160,145,373,387,374,144,145,160,380,385,381,153,154,158,384,381,385,157,158,154,
  ],
  mouth: [
    308,415,324,78,95,191,14,317,13,14,13,87,312,13,317,82,87,13,317,402,312,87,82,178,311,312,402,81,178,82,
    402,318,311,178,81,88,310,311,318,80,88,81,318,324,310,88,80,95,415,310,324,191,95,80,
  ],
  skin: [
    356,389,264,127,34,162,368,264,389,139,162,34,349,451,350,120,121,231,452,350,451,232,231,121,357,343,350,128,121,114,
    277,350,343,47,114,121,350,452,357,121,128,232,453,357,452,233,232,128,299,333,297,69,67,104,332,297,333,103,104,67,
    175,152,396,175,171,152,377,396,152,148,152,171,280,347,330,50,101,118,348,330,347,119,118,101,9,336,151,9,151,107,
    337,151,336,108,107,151,344,278,360,115,131,48,279,360,278,49,48,131,262,431,418,32,194,211,424,418,431,204,211,194,
    322,270,410,92,186,40,409,410,270,185,40,186,347,449,348,118,119,229,450,348,449,230,229,119,434,432,430,214,210,212,
    422,430,432,202,212,210,313,314,18,83,18,84,17,18,314,17,84,18,259,387,260,29,30,160,388,260,387,161,160,30,
    286,414,384,56,157,190,398,384,414,173,190,157,418,424,406,194,182,204,335,406,424,106,204,182,367,416,364,138,135,192,
    434,364,416,214,192,135,391,423,327,165,98,203,358,327,423,129,203,98,298,301,284,68,54,71,251,284,301,21,71,54,
    4,275,5,4,5,45,281,5,275,51,45,5,254,373,253,24,23,144,374,253,373,145,144,23,280,425,411,50,187,205,
    427,411,425,207,205,187,421,313,200,201,200,83,18,200,313,18,83,200,335,321,406,106,182,91,405,406,321,181,91,182,
    425,266,426,205,206,36,423,426,266,203,36,206,369,396,400,140,176,171,377,400,396,148,171,176,391,269,322,165,92,39,
    270,322,269,40,39,92,417,465,413,193,189,245,464,413,465,244,245,189,257,258,386,27,159,28,385,386,258,158,28,159,
    260,388,467,30,247,161,466,467,388,246,161,247,248,456,419,3,196,236,399,419,456,174,236,196,333,298,332,104,103,68,
    284,332,298,54,68,103,285,8,417,55,193,8,168,417,8,168,8,193,340,261,346,111,117,31,448,346,261,228,31,117,
    285,417,441,55,221,193,413,441,417,189,193,221,327,460,326,98,97,240,328,326,460,99,240,97,277,355,329,47,100,126,
    371,329,355,142,126,100,309,392,438,79,218,166,439,438,392,219,166,218,381,382,256,154,26,155,341,256,382,112,155,26,
    360,279,420,131,198,49,429,420,279,209,49,198,365,364,379,136,150,135,394,379,364,169,135,150,355,277,437,126,217,47,
    343,437,277,114,47,217,443,444,282,223,52,224,283,282,444,53,224,52,281,275,363,51,134,45,440,363,275,220,45,134,
    431,262,395,211,170,32,369,395,262,140,32,170,337,299,338,108,109,69,297,338,299,67,69,109,335,273,321,106,91,43,
    375,321,273,146,43,91,348,450,349,119,120,230,451,349,450,231,230,120,467,359,342,247,113,130,446,342,359,226,130,113,
    282,283,334,52,105,53,293,334,283,63,53,105,250,458,462,20,242,238,461,462,458,241,238,242,276,353,300,46,70,124,
    383,300,353,156,124,70,283,276,293,53,63,46,300,293,276,70,46,63,447,264,345,227,116,34,372,345,264,143,34,116,
    352,345,346,123,117,116,340,346,345,111,116,117,1,19,274,1,44,19,354,274,19,125,19,44,248,281,456,3,236,51,
    363,456,281,134,51,236,425,426,427,205,207,206,436,427,426,216,206,207,380,381,252,153,22,154,256,252,381,26,154,22,
    391,393,269,165,39,167,267,269,393,37,167,39,199,428,200,199,200,208,421,200,428,201,208,200,330,329,266,101,36,100,
    371,266,329,142,100,36,422,432,273,202,43,212,287,273,432,57,212,43,290,250,328,60,99,20,462,328,250,242,20,99,
    258,286,385,28,158,56,384,385,286,157,56,158,342,446,353,113,124,226,265,353,446,35,226,124,257,386,259,27,29,159,
    387,259,386,160,159,29,430,422,431,210,211,202,424,431,422,204,202,211,445,342,276,225,46,113,353,276,342,124,113,46,
    424,422,335,204,106,202,273,335,422,43,202,106,366,447,352,137,123,227,345,352,447,116,227,123,371,358,266,142,36,129,
    423,266,358,203,129,36,327,294,460,98,240,64,455,460,294,235,64,240,294,331,278,64,48,102,279,278,331,49,102,48,
    427,436,434,207,214,216,432,434,436,212,216,214,394,430,395,169,170,210,431,395,430,211,210,170,395,369,378,170,149,140,
    400,378,369,176,140,149,296,334,299,66,69,105,333,299,334,104,105,69,417,168,351,193,122,168,6,351,168,6,168,122,
    280,411,352,50,123,187,376,352,411,147,187,123,285,295,336,55,107,65,296,336,295,66,65,107,330,348,329,101,100,119,
    349,329,348,120,119,100,334,293,333,105,104,63,298,333,293,68,63,104,323,454,366,93,137,234,447,366,454,227,234,137,
    429,279,358,209,129,49,331,358,279,102,49,129,8,285,9,8,9,55,336,9,285,107,55,9,329,349,277,100,47,120,
    350,277,349,121,120,47,252,253,380,22,153,23,374,380,253,145,23,153,351,6,419,122,196,6,197,419,6,197,6,196,
    397,367,365,172,136,138,364,365,367,135,138,136,288,435,397,58,172,215,367,397,435,138,215,172,438,439,344,218,115,219,
    278,344,439,48,219,115,5,281,195,5,195,51,248,195,281,3,51,195,273,287,375,43,146,57,291,375,287,61,57,146,
    396,428,175,171,175,208,199,175,428,199,208,175,444,445,283,224,53,225,276,283,445,46,225,53,254,339,373,24,144,110,
    390,373,339,163,110,144,295,282,296,65,66,52,334,296,282,105,52,66,346,448,347,117,118,228,449,347,448,229,228,118,
    454,356,447,234,227,127,264,447,356,34,127,227,336,296,337,107,108,66,299,337,296,69,66,108,151,337,10,151,10,108,
    338,10,337,109,108,10,278,439,294,48,64,219,455,294,439,235,219,64,358,371,429,129,209,142,355,429,371,126,142,209,
    345,372,340,116,111,143,265,340,372,35,143,111,352,346,280,123,50,117,347,280,346,118,117,50,295,442,282,65,52,222,
    443,282,442,223,222,52,19,94,354,19,125,94,370,354,94,141,94,125,295,285,442,65,222,55,441,442,285,221,55,222,
    419,197,248,196,3,197,195,248,197,195,197,3,359,263,255,130,25,33,249,255,263,7,33,25,275,274,440,45,220,44,
    457,440,274,237,44,220,300,383,301,70,71,156,368,301,383,139,156,71,417,351,465,193,245,122,412,465,351,188,122,245,
    466,263,467,246,247,33,359,467,263,130,33,247,389,251,368,162,139,21,301,368,251,71,21,139,379,394,378,150,149,169,
    395,378,394,170,169,149,351,419,412,122,188,196,399,412,419,174,196,188,426,322,436,206,216,92,410,436,322,186,92,216,
    393,326,164,167,164,97,2,164,326,2,97,164,354,370,461,125,241,141,462,461,370,242,141,241,0,267,164,0,164,37,
    393,164,267,167,37,164,293,300,298,63,68,70,301,298,300,71,70,68,340,265,261,111,31,35,446,261,265,226,35,31,
    280,330,425,50,205,101,266,425,330,36,101,205,423,391,426,203,206,165,322,426,391,92,165,206,429,355,420,209,198,126,
    437,420,355,217,126,198,391,327,393,165,167,98,326,393,327,97,98,167,457,438,440,237,220,218,344,440,438,115,218,220,
    382,362,341,155,112,133,463,341,362,243,133,112,457,461,459,237,239,241,458,459,461,238,241,239,434,430,364,214,135,210,
    394,364,430,169,210,135,414,463,398,190,173,243,362,398,463,133,243,173,262,428,369,32,140,208,396,369,428,171,208,140,
    457,274,461,237,241,44,354,461,274,125,44,241,313,406,314,83,84,182,405,314,406,181,182,84,418,406,421,194,201,182,
    313,421,406,83,182,201,366,401,323,137,93,177,361,323,401,132,177,93,410,409,287,186,57,185,291,287,409,61,185,57,
    436,410,432,216,212,186,287,432,410,57,186,212,434,416,427,214,207,192,411,427,416,187,192,207,264,368,372,34,143,139,
    383,372,368,156,139,143,457,459,438,237,218,239,309,438,459,79,239,218,352,376,366,123,137,147,401,366,376,177,147,137,
    4,1,275,4,45,1,274,275,1,44,1,45,428,262,421,208,201,32,418,421,262,194,32,201,327,358,294,98,64,129,
    331,294,358,102,129,64,367,435,416,138,192,215,433,416,435,213,215,192,455,439,289,235,59,219,392,289,439,166,219,59,
    328,462,326,99,97,242,370,326,462,141,242,97,326,370,2,97,2,141,94,2,370,94,141,2,460,455,305,240,75,235,
    289,305,455,59,235,75,448,339,449,228,229,110,254,449,339,24,110,229,261,446,255,31,25,226,359,255,446,130,226,25,
    449,254,450,229,230,24,253,450,254,23,24,230,450,253,451,230,231,23,252,451,253,22,23,231,451,252,452,231,232,22,
    256,452,252,26,22,232,256,341,452,26,232,112,453,452,341,233,112,232,413,464,414,189,190,244,463,414,464,243,244,190,
    441,413,286,221,56,189,414,286,413,190,189,56,441,286,442,221,222,56,258,442,286,28,56,222,442,258,443,222,223,28,
    257,443,258,27,28,223,444,443,259,224,29,223,257,259,443,27,223,29,259,260,444,29,224,30,445,444,260,225,30,224,
    260,467,445,30,225,247,342,445,467,113,247,225,250,309,458,20,238,79,459,458,309,239,79,238,290,305,392,60,166,75,
    289,392,305,59,75,166,460,305,328,240,99,75,290,328,305,60,75,99,376,433,401,147,177,213,435,401,433,215,213,177,
    250,290,309,20,79,60,392,309,290,166,60,79,411,416,376,187,147,192,433,376,416,213,192,147,341,463,453,112,233,243,
    464,453,463,244,243,233,453,464,357,233,128,244,465,357,464,245,244,128,412,343,465,188,245,114,357,465,343,128,114,245,
    437,343,399,217,174,114,412,399,343,188,114,174,363,440,360,134,131,220,344,360,440,115,220,131,456,420,399,236,174,198,
    437,399,420,217,198,174,456,363,420,236,198,134,360,420,363,131,134,198,361,401,288,132,58,177,435,288,401,215,177,58,
    353,265,383,124,156,35,372,383,265,143,35,156,255,249,339,25,110,7,390,339,249,163,7,110,261,255,448,31,228,25,
    339,448,255,110,25,228,
  ],
  lip: [
    267,0,302,37,72,0,11,302,0,11,0,72,267,302,269,37,39,72,303,269,302,73,72,39,269,303,270,39,40,73,
    304,270,303,74,73,40,304,408,270,74,40,184,409,270,408,185,184,40,272,310,407,42,183,80,415,407,310,191,80,183,
    307,375,306,77,76,146,291,306,375,61,146,76,320,321,307,90,77,91,375,307,321,146,91,77,405,321,404,181,180,91,
    320,404,321,90,91,180,17,314,16,17,16,84,315,16,314,85,84,16,325,292,324,96,95,62,308,324,292,78,62,95,
    306,292,307,76,77,62,325,307,292,96,62,77,302,268,303,72,73,38,271,303,268,41,38,73,303,271,304,73,74,41,
    272,304,271,42,41,74,304,272,408,74,184,42,407,408,272,183,42,184,319,320,325,89,96,90,307,325,320,77,90,96,
    404,320,403,180,179,90,319,403,320,89,90,179,16,315,15,16,15,85,316,15,315,86,85,15,15,316,14,15,14,86,
    317,14,316,87,86,14,402,403,318,178,88,179,319,318,403,89,179,88,324,318,325,95,96,88,319,325,318,89,88,96,
    271,311,272,41,42,81,310,272,311,80,81,42,268,312,271,38,41,82,311,271,312,81,82,41,407,415,292,183,62,191,
    308,292,415,78,191,62,11,12,302,11,72,12,268,302,12,38,12,72,12,13,268,12,38,13,312,268,13,82,13,38,
    316,403,317,86,87,179,402,317,403,178,179,87,315,404,316,85,86,180,403,316,404,179,180,86,314,405,315,84,85,181,
    404,315,405,180,181,85,408,407,306,184,76,183,292,306,407,62,183,76,408,306,409,184,185,76,291,409,306,61,76,185,
  ],
};
// A borda do rosto fecha em anéis até a nuca. A mandíbula termina adiante
// do pescoço, enquanto as têmporas passam por trás das orelhas.
const faceContour = [10,109,67,103,54,21,162,127,234,93,132,58,172,136,150,149,176,148,
  152,377,400,378,379,365,397,288,361,323,454,356,389,251,284,332,297,338];
const upperLids = [33,246,161,160,159,158,157,173,133,263,466,388,387,386,385,384,398,362];
const lowerLids = [33,7,163,144,145,153,154,155,133,263,249,390,373,374,380,381,382,362];
const lowerLip = new Set([146,91,181,84,17,77,90,180,85,16,96,89,179,86,15,95,88,178,87,14,
  375,321,405,314,307,320,404,315,325,319,403,316,324,318,402,317]);
const facialShapes = new Map();
function facialGeometry(o) {
  const form = o.faceForm ?? (o.dress ? 0 : 2);
  const nose = o.mask || o.glasses === 'goggles' ? -2 : T.MathUtils.clamp(Math.round(((o.nose || 1) - 1) * 6), -1, 1);
  const key = form + ':' + nose + ':' + !!o.blush;
  if (facialShapes.has(key)) return facialShapes.get(key);
  const points = [], movements = [];
  const { smoothstep: smooth, lerp } = T.MathUtils;
  const jaw = [-.062,.052,.117,-.012][form], fullness = [1.06, .88, .78, .96][form];
  for (let i = 0; i < FACE_MESH.xyz.length; i += 3) {
    const j = i / 3;
    let x = FACE_MESH.xyz[i] * .00118, y = FACE_MESH.xyz[i+1] * .00114 - 1.78, z = FACE_MESH.xyz[i+2] * .00110 + 5.33;
    const ax = Math.abs(x);
    const lower = smooth(-y, 3, 10);
    const cheeks = Math.exp(-((ax-5.45)**2)/5 - ((y+1.14)**2)/7);
    z += [.48,.19,-.06,.22][form] * cheeks;
    x *= 1 + [.03,-.025,.016,-.02][form] * cheeks;
    const nasal = smooth(z, 11.3, 13.5) * (1 - smooth(y, -.5, 3));
    x *= 1 + jaw * lower + (nose * .072 - .075) * nasal;
    x *= 1 + [.06,-.055,.045,-.025][form] * (1-smooth(ax,2.7,5)) * (1-smooth(Math.abs(y+6.63),1.04,2.1));
    y += (form < 2 ? .57 : .33) * smooth(-y, 1, 4.3);
    z -= (form < 2 ? .94 : .5) * nasal;
    const arc = 1 - smooth(Math.abs(y + 6.3), .48, 1.6);
    y -= (form < 2 ? .57 : .33) * arc * .34;
    z += nose * .39 * nasal + lower * jaw * 3;
    // Feche o espaço entre os lábios na pose neutra e preserve os cantos.
    const lip = (1 - smooth(ax, .41, 2.52)) * (1 - smooth(Math.abs(y + 6.3), .5, 1.7));
    y += lip * ((lowerLip.has(j) ? .32 : -.245) + (y + 6.65) * (fullness - 1));
    y += .29 * smooth(ax, .6, 2.7) * (1 - smooth(ax, 3, 4.2)) * (1 - smooth(Math.abs(y+6.55), .3, 1.35));
    const lid = upperLids.indexOf(j);
    const eye = (1 - smooth(Math.abs(ax - 3.73), 1.12, 1.85)) * (1 - smooth(Math.abs(y - 1.2), .44, 1.2));
    y += .20 * (y - 1.2) * eye;
    z += .13 * eye;
    const open = lid < 0 ? 0 : (FACE_MESH.xyz[i+1] - FACE_MESH.xyz[lowerLids[lid]*3+1]) * .00114 * (1 + .2 * eye);
    const jawWeight = (lowerLip.has(j) ? 1 : smooth(-y, 6.95, 8.2)) * smooth(z, 1.5, 9.8) * (1 - .45 * smooth(ax, 1, 4));
    const browWeight = .38 * smooth(y, 1.9, 3.3) * (1 - smooth(y, 3.9, 5.9)) * smooth(ax, .3, 2) * smooth(z, 6.3, 9);
    points.push([x,y,z]);
    movements.push([jawWeight, open, browWeight]);
  }
  // O contorno interno fecha sobre uma única curva, sem sobrepor triângulos.
  const upper = [191,80,81,82,13,312,311,310,415];
  const lower = [95,88,178,87,14,317,402,318,324];
  upper.forEach((id,i) => {
    const a = points[id], b = points[lower[i]], y=(a[1]+b[1])*.5;
    a[1]=y+.055; b[1]=y-.055;
  });
  const skin = FACE_MESH.skin.slice();
  let prev = faceContour;
  for (const [radius, top, bottom, depth, keep] of [
    [9.63,11.8,-11.75,1.75,.84], [9.76,12.6,-10.6,.01,.64],
    [9.44,12.65,-9.64,-2.64,.41], [8.5,11.75,-8.15,-6.0,.19],
    [6.72,10,-6.12,-8.57,.07], [4.12,7.6,-3.7,-10.3,0], [.01,1.51,1.49,-11.22,0],
  ]) {
    const ring = faceContour.map((id,i) => {
      const [x,y,z] = points[id], a = i * Math.PI / 18, c = Math.cos(a);
      const xx = -Math.sin(a) * radius * (1 - .18 * Math.max(0,-c));
      const yy = 1.50 + (c > 0 ? top - 1.50 : 1.50 - bottom) * c;
      const zz = depth + keep * (z - 3.4);
      movements.push([movements[id][0] * keep,0,0]);
      return points.push([lerp(xx,x,keep),lerp(yy,y,keep*.57),zz]) - 1;
    });
    for (let i=0; i<36; i++) {
      const n=(i+1)%36;
      skin.push(prev[n],prev[i],ring[i],prev[n],ring[i],ring[n]);
    }
    prev = ring;
  }
  // Compartilhar normais nas bordas evita emendas entre a boca e a pele.
  const base = new T.BufferGeometry();
  base.setAttribute('position', new T.Float32BufferAttribute(points.flat(),3));
  base.setIndex(skin.concat(FACE_MESH.lip,FACE_MESH.eye,FACE_MESH.mouth));
  base.computeVertexNormals();
  const normal = base.attributes.normal;
  function region(idx, tone) {
    const local = new Map(), pos = [], norms = [], weights = [], colors = [];
    const g = new T.BufferGeometry();
    g.setIndex(idx.map(i => {
      if (!local.has(i)) {
        local.set(i, local.size);
        pos.push(...points[i]); weights.push(...movements[i]);
        norms.push(normal.getX(i), normal.getY(i), normal.getZ(i));
        if (tone) colors.push(...tone(...points[i]));
      }
      return local.get(i);
    }));
    g.setAttribute('position',new T.Float32BufferAttribute(pos,3));
    g.setAttribute('normal',new T.Float32BufferAttribute(norms,3));
    g.setAttribute('expression',new T.Float32BufferAttribute(weights,3));
    if (tone) g.setAttribute('color',new T.Float32BufferAttribute(colors,3));
    return g;
  }
  const lashes = skinSurface(1,8,(v,u,j,i) => {
    const [x,y,z] = points[upperLids[i]];
    return [x,y+(1-v)*.15*Math.sin(u*Math.PI),z+.064];
  });
  const lashWeights = Array.from({length:18},(_,i)=>movements[upperLids[i%9]]);
  lashes.setAttribute('expression',new T.Float32BufferAttribute(lashWeights.flat(),3));
  const result = {
    skin: region(skin,(x,y,z) => skinTones(x,y,z,o.blush)),
    lips: region(FACE_MESH.lip, (x,y) => {
      const value = .73 + .24 * smooth(-y,6.6,7.22) - .18 * smooth(Math.abs(x),1.5,3);
      return [value,value,value];
    }),
    whites: region(FACE_MESH.eye), mouth: region(FACE_MESH.mouth), lashes,
  };
  facialShapes.set(key,result);
  return result;
}
function expressionBlend(g, head, boneIx) {
  const w = g.attributes.expression;
  const jaw = boneIx.get(head.children.find(b => b.name === 'Jaw'));
  const lid = boneIx.get(head.children.find(b => b.name === 'Lids'));
  const brow = boneIx.get(head.children.find(b => b.name === 'Brows'));
  return (_,i,si,sw,k) => {
    si[k+1]=jaw; si[k+2]=lid; si[k+3]=brow;
    sw[k+1]=w.getX(i); sw[k+2]=w.getY(i); sw[k+3]=w.getZ(i);
    sw[k]=1-sw[k+1]-sw[k+2]-sw[k+3];
  };
}
// Cor local compartilhada pelas malhas. O agrupamento do personagem incorpora
// esses tons à cor do material sem criar uma textura ou passagem por pessoa.
function withCharacterTones(geo, tone) {
  const points = geo.attributes.position;
  const colors = new Float32Array(points.count * 3);
  for (let i = 0; i < points.count; i++) {
    colors.set(tone(points.getX(i), points.getY(i), points.getZ(i)), i * 3);
  }
  geo.setAttribute('color', new T.BufferAttribute(colors, 3));
  return geo;
}
function skinTones(x, y, z, makeup) {
  const front = T.MathUtils.smoothstep(z, 0, 7);
  const cheek = Math.exp(-((Math.abs(x) - 5.7) ** 2) / 8 - ((y + 2.1) ** 2) / 7);
  const socket = Math.exp(-((Math.abs(x) - 3.7) ** 2) / 7 - ((y - 1.5) ** 2) / 3.6);
  const temple = Math.exp(-((Math.abs(x) - 8.2) ** 2) / 3 - ((y - 4.5) ** 2) / 9);
  const warm = front * cheek * (makeup ? .20 : .095);
  const nostril = Math.exp(-((Math.abs(x)-.94)**2)/.29 - ((y+3.68)**2)/.08);
  const shade = front * (.14 * socket + .10 * temple + .48 * nostril);
  const lower = .13 * T.MathUtils.smoothstep(-y, 7, 12);
  return [1 + .55 * warm - shade - lower, 1 - .58 * warm - shade - lower,
    1 - .42 * warm - .68 * shade - .85 * lower];
}
function hairTones(x, y, z) {
  const sweep = Math.atan2(x, z + .8) * 11 + y * .67;
  const lift = .064 * Math.sin(sweep) + .040 * Math.cos(sweep * 1.9 + z * .5);
  const light = T.MathUtils.smoothstep(y, -18, 13);
  const value = .76 + .19 * light + lift;
  return [value * 1.035, value, value * .97];
}
function fabricTones(geo) {
  return withCharacterTones(geo, (x, y, z) => {
    const fold = Math.sin(x * .47 + z * .25 + Math.sin(y * .22)) *
      Math.sin(y * .31 + Math.sin(z * .42));
    const grain = Math.cos(x * 1.21 - y * .49 + z * .58);
    const tone = .97 + .046 * fold + .015 * grain;
    return [tone, tone, tone];
  });
}
function earGeometry(side) {
  const ear = skinSurface(6, 12, (v, u) => {
    const a = -side * u * Math.PI * 2, r = Math.max(.015, Math.sin(Math.PI * .5 * v));
    const z = Math.cos(a) * (1.43 + .29 * Math.sin(a)) * r - .34 * Math.sin(a) * r;
    const y = Math.sin(a) * 2.51 * r - .10 * r;
    const rim = .67 * Math.exp(-((v - .77) ** 2) / .043);
    const lobe = .40 * Math.exp(-((y + 1.76) ** 2) / .62 - (z * z) / .85);
    return [side * (-.36 + .83 * (1 - v) + rim + lobe), y, z];
  }, true);
  const tragus = new T.SphereGeometry(1, 7, 5).scale(.53, .69, .51)
    .translate(side * .36, -.46, 1.01);
  const base = new T.SphereGeometry(1,9,7).scale(.94,2.31,1.37)
    .translate(-side*.63,-.18,-.09);
  return withCharacterTones(joinGeos([ear, tragus, base]), (x, y, z) => {
    const hollow = Math.exp(-(y * y) / 1.4 - (z * z) / .9);
    return [1 + .075 * hollow, 1 - .16 * hollow, 1 - .12 * hollow];
  });
}
function faceLens(w, h, lift, sides) {
  return skinSurface(2, sides, (v, u) => {
    const a = u * Math.PI * 2;
    const r = .008 + v * .992;
    return [Math.cos(a) * w * r, Math.sin(a) * h * r, lift * Math.sqrt(1 - v * v)];
  }, true);
}
function browGeometry() {
  return skinSurface(3, 12, (v,u) => {
    const x = 1.52 + 4.98*u, arc = Math.sin(Math.PI*u);
    const y = .01 - .34*u + .67*arc - .18*u*u + (.5-v)*(.13+.69*arc**.56)*(1.22-.68*u);
    const z = 11.51 - .045*x*x - .045*x - .76*u**5 + .09*Math.sin(v*Math.PI);
    return [x,y,z];
  });
}
// Recorte a barba na malha do próprio convidado. A mandíbula mantém os
// mesmos pesos da pele inclusive durante a fala.
function fittedBeard(face, style) {
  if (face[style]) return face[style];
  const g = face.skin, p = g.attributes.position, n = g.attributes.normal;
  const w = g.attributes.expression, tri = g.index.array;
  const pos = [], normals = [], tones = [], expression = [];
  function vertex(i) {
    const x = p.getX(i), y = p.getY(i), z = p.getZ(i);
    const dx = Math.abs(x);
    const upper = style === 'full' ? -7.85 + 7.6*(dx/9)**1.68 : -7.88 - .16*dx;
    const distance = Math.min(upper-y, z-1.92, style==='full' ? 9.42-dx : 2.24-dx);
    return [distance,x,y,z,n.getX(i),n.getY(i),n.getZ(i),w.getX(i)];
  }
  const verts = Array.from({length:p.count},(_,i)=>vertex(i));
  function push([d,x,y,z,nx,ny,nz,jaw]) {
    const ridge = .5+.5*Math.sin(x*5.62+y*.81);
    const amount = T.MathUtils.smoothstep(d,0,1.36);
    const h = .10+amount*(.36+.11*ridge);
    pos.push(x+nx*h,y+ny*h,z+nz*h);
    normals.push(nx,ny,nz);
    expression.push(jaw,0,0);
    const tone = .72+.24*ridge+.16*amount;
    tones.push(tone,tone,tone);
  }
  for (let i=0; i<tri.length; i+=3) {
    const patch = [];
    for (let j=0; j<3; j++) {
      const a = verts[tri[i+j]], b = verts[tri[i+(j+1)%3]];
      if (a[0]>=0) patch.push(a);
      if ((a[0]>=0)!==(b[0]>=0)) {
        const t = a[0]/(a[0]-b[0]);
        patch.push(a.map((v,k)=>T.MathUtils.lerp(v,b[k],t)));
      }
    }
    for (let j=2; j<patch.length; j++) { push(patch[0]); push(patch[j-1]); push(patch[j]); }
  }
  const result = new T.BufferGeometry();
  result.setAttribute('position',new T.Float32BufferAttribute(pos,3));
  result.setAttribute('normal',new T.Float32BufferAttribute(normals,3));
  result.setAttribute('expression',new T.Float32BufferAttribute(expression,3));
  result.setAttribute('color',new T.Float32BufferAttribute(tones,3));
  face[style] = result;
  return result;
}
function beardGeometry(kind) {
  return skinSurface(7, 22, (v, u) => {
    const d = 2 * u - 1, ad = Math.abs(d), arc = Math.max(.01, 1 - d ** 2);
    let x, y, height;
    if (kind === 'waxed') {
      x = d * 4.15;
      const curlUp = Math.max(0, ad - .58) ** 2 * 4.8;
      const top = -4.31 - 1.05 * ad ** 1.2 + curlUp + .30 * Math.exp(-((ad - .26) ** 2) / .035);
      y = top - v * (.88 - .64 * ad);
      height = .18 + .42 * Math.sin(v * Math.PI) * (1 - .45 * ad) + (ad > .72 ? .32 * (ad - .72) : 0);
    } else {
      x = d * 3.18;
      const top = -4.35 - 1.19 * ad ** 1.37 + .28 * Math.exp(-((ad - .31) ** 2) / .04);
      y = top - v * (.84 - .51 * ad);
      height = .15 + .36 * arc * Math.sin(v * Math.PI);
    }
    return [x, y, 12.18 - .218*x*x + height + .07 * Math.sin(u * 110) * Math.sin(v * Math.PI)];
  });
}
// Linha da testa, costeletas e nuca seguem a mesma malha da coroa.
function scalpGeometry(style, underHat = false) {
  const tuft = !underHat && (style === 'quiff' || style === 'side'), curly = !underHat && style === 'curly';
  const tie = style === 'bun' || style === 'ponytail';
  const bald = style === 'bald';
  const columns = curly ? 48 : 44;
  const crown = (v,u) => {
    const a = bald ? .99 + u * (2 * Math.PI - 1.98) : u * 2 * Math.PI;
    const front = Math.cos(a);
    const eyebrow = Math.max(0, front), temple = Math.exp(-((Math.abs(Math.sin(a)) - .88) ** 2) / .07);
    const edge = style === 'bald' ? -7.5 + 11.5 * Math.max(front, 0) :
      1.30 + 5.46 * eyebrow ** 1.68 - 5.55 * Math.max(0, -front) - .86 * temple
      + .42 * Math.sin(a * 3.0) * (tuft ? 1 : .37);
    const cy = 1.56, h = underHat ? 10.75 : 12.15;
    const min = style === 'bald' ? .73 + .54 * eyebrow : .007;
    const theta = T.MathUtils.lerp(min, Math.acos(T.MathUtils.clamp((edge - cy) / 12.15, -.95, .95)), v);
    const arc = Math.sin(theta), frontLift = Math.max(0, front) ** (style === 'side' ? 2.5 : 1.5);
    const crest = tuft ? frontLift * Math.sin(Math.PI * v) ** 1.16 * (style === 'side' ?
      1.65 + 1.1 * Math.sin(a + .44) : 2.23) : 0;
    const curls = curly ? .62 + .54 * Math.sin(a * 12 + v * 22) * Math.sin(a * 5 - v * 13) +
      .39 * Math.cos(a * 17 - v * 17) : 0;
    const grooves = (.12 + .14 * v) * Math.sin(a * (tie ? 12 : 14) + v * (tuft ? 6 : 3)) * arc;
    const fade = style === 'bald' ? Math.sin(v * Math.PI) : Math.sin(theta);
    const crownTuck = underHat ? 1 - .11 * T.MathUtils.smoothstep(Math.cos(theta), .15, .85) : 1;
    const extent = ((style === 'bald' ? 10.5 : 11.27) * arc + (curls + grooves) * fade) * crownTuck;
    const y = cy + h * Math.cos(theta) + crest + curls * .44 * arc;
    const tuck = T.MathUtils.smoothstep(v,.92,1);
    const inset = (bald ? 1.1 : 1.40) * tuck;
    return [Math.sin(a) * (.93 * extent + .21 * crest - inset), y - .32*tuck,
      Math.cos(a) * (extent * 1.11 + .57 * crest - inset) - .47 + eyebrow ** 2 * v ** 3 * .88];
  };
  const cap = skinSurface(13,columns,crown,!bald);
  if (bald || underHat) return cap;
  // Mechas em relevo com pontas afiladas e uma risca lateral.
  const pieces = [cap];
  const parted = ['side','long','wavy','bob'].includes(style);
  for (let i=-5; i<=5; i++) {
    const start = (i+.21)*.24, side = start > 0 ? 1 : -1;
    pieces.push(skinSurface(7,3,(v,u) => {
      const t = .19 + .81*v;
      const flow = parted ? start*t + .27*(1-t) : start + (tuft ? .50 : .22)*(1-t);
      const wave = Math.sin(Math.PI*v);
      const a = flow + (u-.5)*(.025 + .29*wave**.5);
      const [x,y,z] = crown(t,a/(2*Math.PI));
      const h = (.51*Math.sin(Math.PI*u) - .14)*wave - .048;
      return [x+h*Math.sin(a)*t,y+h*(1-t),z+h*Math.cos(a)*t];
    }));
  }
  return joinGeos(pieces);
}
function drapedHair(style, underHat = false) {
  const short = style === 'bob', waves = style === 'wavy';
  const sample = (v, u, thickness = 0) => {
    const angle = .73 + (Math.PI * 2 - 1.46) * u + .048*Math.sin(v*6.2+u*11);
    const side = Math.abs(Math.sin(angle));
    const front = 1 - T.MathUtils.smoothstep(Math.min(u, 1 - u), 0, .19);
    const flow = angle * 12 + 2.7 * v + Math.sin(v * 7);
    const locks = (.20 + .67 * v) * (Math.sin(flow) + .26 * Math.sin(flow * 2 + .7));
    const faceTip = short ? -11.6 : -19.6;
    const backTip = short ? -13.7 : -30.7;
    const tip = T.MathUtils.lerp(backTip, faceTip, front) + side * 1.16 * Math.sin(angle * 8 + .2)
      + .72 * Math.sin(angle*17) + 1.65 * Math.cos(angle * 4);
    const upper = (underHat ? 2.4 : 5.75) - 2.58 * Math.max(0, -Math.cos(angle));
    const y = T.MathUtils.lerp(upper, tip, v);
    const curl = Math.pow(v, 6) * (short ? .97 : .65 + front * .82);
    const radius = (underHat && v < .28 ? 10.10 : 10.98) - 1.48*(1-T.MathUtils.smoothstep(v,0,.18)) + v * (short ? .86 : 2.38)
      + locks + (waves ? .95 : .20) * Math.sin(v * 11 + angle * 4) * v - curl - thickness;
    return [
      Math.sin(angle) * radius + (waves ? .55 : .17) * Math.sin(v * 9 + angle) * v,
      y,
      Math.cos(angle) * radius * 1.01 - .36 - 1.74 * v,
    ];
  };
  const rows = short ? 9 : 12, columns = 32;
  const shell = skinSurface(rows, columns, (v, u) => sample(v, u));
  // Close the visible front edges and the hem. The roots remain under the scalp.
  const left = skinSurface(rows, 2, (v, u) => sample(v, 0, .62 * u));
  const right = skinSurface(rows, 2, (v, u) => sample(v, 1, .62 * (1 - u)));
  const hem = skinSurface(2, columns, (v, u) => sample(1, u, .70 * v));
  const lining = skinSurface(rows, columns, (v, u) => sample(v, 1 - u, .64));
  const pieces = [shell,left,right,hem,lining];
  for (const side of [-1,1]) {
    for (let i=0; i<3; i++) {
      pieces.push(skinSurface(rows,3,(v,u) => {
        const wave = Math.sin(v*Math.PI);
        const a = .027*i + side*(.5-u)*(.001+.041*wave) + .028*(1-v)**2;
        const [x,y,z] = sample(.018 + v*(.85+.045*i),side<0 ? a : 1-a);
        const h = Math.sin(u*Math.PI)*wave;
        return [x-side*(.54*h-.06), y + .52*i*wave, z+(.9+.51*i)*wave+.48*h-.23];
      }));
    }
  }
  return joinGeos(pieces);
}
function hairBun(pony, low = false) {
  const geo = new T.SphereGeometry(1, 16, 10), pos = geo.attributes.position;
  for (let i = 0; i < pos.count; i++) {
    const x = pos.getX(i), y = pos.getY(i), z = pos.getZ(i);
    const ribbon = 1 + .055 * Math.sin(Math.atan2(x, z) * 9 + y * 6.4);
    pos.setXYZ(i, x * (low ? 4.4 : 5.0) * ribbon, (low ? 1.2 : pony ? 5.24 : 8.16) + y * (low ? 3.8 : 4.52),
      (low ? -11.4 : pony ? -10.9 : -10.3) + z * (low ? 4.4 : 5.04) * ribbon);
  }
  geo.computeVertexNormals();
  return geo;
}
function tailGeometry(low = false) {
  const dy = low ? -3.4 : 0;
  const profile = [
    [0, 5 + dy, -12.1, 2.15, 2.10], [-.5, 2.7 + dy, -15.7, 3.05, 2.50],
    [-.71, -.8 + dy, -17.2, 3.36, 2.79], [-.26, -6.4 + dy, -17.4, 3.08, 2.64],
    [.55, -12.2 + dy, -16.7, 2.54, 2.29], [1.01, -17.2 + dy, -16.8, 1.82, 1.77],
    [.52, -21.6 + dy, -18.1, .91, .79], [-.16, -23.1 + dy, -19.4, .10, .19],
  ];
  return skinSurface(profile.length - 1, 12, (v, u, j) => {
    const [x, y, z, sx, sz] = profile[j], a = u * 2 * Math.PI, strand = 1 + .09 * Math.sin(a * 6 + v * 6);
    return [x + sx * Math.sin(a) * strand, y + .54 * v ** 5 * Math.cos(a * 4 - 1), z + sz * Math.cos(a) * strand];
  }, true);
}
function bangsGeometry() {
  return skinSurface(6, 23, (v, u) => {
    const q = u * 2 - 1, x = q * 7.38;
    const tip = 4.42 + Math.sin(q * 9 + .6) * .48 + .77 * q + .68 * Math.abs(q) ** 3;
    const start = 9.23 - 2.32 * Math.abs(q) ** 2;
    const y = T.MathUtils.lerp(start, tip, v);
    const z = 10.98 - .056*x*x - .35*Math.max(0,y-6) + .63 + .32 * Math.sin(v * Math.PI) + .15 * Math.sin(u * 73 + v * 2.4);
    return [x, y, z];
  });
}
function haircutGeometries(underHat = false) {
  return Object.fromEntries(['short', 'quiff', 'side', 'curly', 'bald', 'bun', 'ponytail', 'bob', 'long', 'wavy']
    .map(style => {
      const pieces = [scalpGeometry(style, underHat)];
      if (style === 'bun' || style === 'ponytail') pieces.push(hairBun(style === 'ponytail', underHat));
      if (style === 'ponytail') pieces.push(tailGeometry(underHat));
      if (style === 'bob' || style === 'long' || style === 'wavy') pieces.push(drapedHair(style, underHat));
      return [style, withCharacterTones(pieces.length === 1 ? pieces[0] : joinGeos(pieces), hairTones)];
    }));
}
function joinGeos(list) {
  const gs = list.map(g => g.index ? g.toNonIndexed() : g); let n = 0; for (const g of gs) n += g.attributes.position.count;
  const pos = new Float32Array(n * 3), nor = new Float32Array(n * 3); let o = 0;
  for (const g of gs) { if (!g.attributes.normal) g.computeVertexNormals(); pos.set(g.attributes.position.array, o * 3); nor.set(g.attributes.normal.array, o * 3); o += g.attributes.position.count; }
  const out = new T.BufferGeometry(); out.setAttribute('position', new T.BufferAttribute(pos, 3)); out.setAttribute('normal', new T.BufferAttribute(nor, 3)); out.setAttribute('uv', new T.BufferAttribute(new Float32Array(n * 2), 2)); return out;
}
// Malhas não indexadas. A orientação muda junto com todos os atributos,
// inclusive o peso dos dedos da mão espelhada.
function flipWinding(g) {
  for (const attr of Object.values(g.attributes)) {
    const a = attr.array, n = attr.itemSize;
    for (let i=n; i<a.length; i+=3*n) {
      for (let j=i; j<i+n; j++) {
        const temp = a[j];
        a[j] = a[j+n];
        a[j+n] = temp;
      }
    }
  }
}
// Calçados em anéis elípticos, com bico, peito do pé e traseira no mesmo volume.
function shoeProfile(rings, sides = 10) {
  const positions = [], indices = [];
  for (const [z, width, low, high] of rings) {
    for (let j = 0; j < sides; j++) {
      const angle = j * 2 * Math.PI / sides;
      positions.push(Math.sin(angle) * width, low + (high - low) * (0.5 + 0.5 * Math.cos(angle)), z);
    }
  }
  for (let i = 0; i < rings.length - 1; i++) for (let j = 0; j < sides; j++) {
    const a = i * sides + j, b = i * sides + (j + 1) % sides, c = a + sides, d = b + sides;
    indices.push(a, c, b, b, c, d);
  }
  const end = (rings.length - 1) * sides;
  for (let j = 1; j < sides - 1; j++) indices.push(0, j, j + 1, end, end + j + 1, end + j);
  const geometry = new T.BufferGeometry();
  geometry.setAttribute('position', new T.Float32BufferAttribute(positions, 3));
  geometry.setIndex(indices);
  geometry.computeVertexNormals();
  return geometry;
}
function accessoryShape(outline, depth) {
  const shape = new T.Shape();
  shape.moveTo(...outline[0]);
  for (const point of outline.slice(1)) shape.lineTo(...point);
  shape.closePath();
  return new T.ExtrudeGeometry(shape, { depth, bevelEnabled: false }).translate(0, 0, -depth / 2);
}
// Perfis em centímetros no espaço dos ossos. Cada anel dá a largura, a profundidade e a posição da costura.
const topProfiles = {
  suit: [[40.8, 5.14, 4.75, -4.12], [39.6, 10.9, 6.2, -2.23], [36.5, 17.2, 8.0, -0.8],
    [31, 17.9, 8.57, -.24], [23, 16.4, 8.78, .08], [15, 15.2, 8.42, .16], [7, 14.7, 8.53, .20],
    [-.5, 15.25, 8.85, .18], [-7.2, 15.86, 9.52, .08], [-13.8, 16.22, 9.54, -.04], [-15.2, 16.62, 9.61, -.09]],
  shirt: [[40.3, 5.27, 4.81, -4.17], [39.5, 10.5, 6.3, -2.36], [36.7, 16.6, 8.42, -.96],
    [31.1, 17.55, 8.57, -.4], [24, 16.08, 8.62, .10], [17, 14.95, 8.40, .27],
    [10, 14.2, 8.41, .17], [4.2, 14.8, 8.6, .08], [-1.7, 14.78, 8.48, -.04], [-3.5, 14.42, 8.28, -.03]],
  tee: [[40.2, 5.40, 4.91, -4.31], [38.9, 10.35, 6.22, -2.21], [36.3, 16.95, 8.31, -.84],
    [30.5, 17.10, 8.76, -.46], [23, 15.91, 8.66, -.15], [16, 15.14, 8.52, .1],
    [9.0, 14.55, 8.55, .1], [2.7, 14.96, 8.69, 0], [-1.4, 14.92, 8.82, -.13], [-3.9, 14.62, 8.73, -.12]],
  knit: [[40.3, 5.31, 4.94, -4.17], [39, 10.67, 6.35, -2.29], [36.0, 17.15, 8.34, -.9],
    [30.6, 17.55, 8.81, -.36], [24, 16.47, 8.67, -.07], [16.2, 15.81, 8.79, .16],
    [8.5, 15.55, 8.81, .11], [1.4, 15.66, 8.97, .07], [-1.3, 15.22, 8.68, -.07], [-4.6, 14.8, 8.52, -.12]],
  robe: [[40.65, 5.40, 4.91, -4.11], [39, 11.17, 6.51, -2.35], [35.2, 17.15, 8.54, -.59],
    [28.9, 17.32, 9.17, -.27], [22.4, 16.37, 9.36, -.1], [14.2, 15.41, 8.97, .11],
    [7.3, 14.65, 8.61, .16], [.7, 14.50, 8.49, .10], [-3.8, 15.03, 8.67, 0], [-5.0, 14.91, 8.55, 0]],
  bodice: [[36.7, 3.95, 3.13, -1.17], [35.8, 8.35, 5.36, -1.0], [33.4, 13.05, 7.26, -.52],
    [28.4, 14.9, 9.24, -.23], [23.6, 14.45, 9.22, .10], [18.9, 13.48, 8.47, .24],
    [12.9, 12.2, 7.65, .12], [8.5, 12.28, 7.43, .11], [3.9, 13.13, 8.0, .06], [-1.20, 13.73, 8.58, .00]],
};
function topPoint(style, row, angle) {
  const [y, w, d, z] = row;
  const sin = Math.sin(angle), cos = Math.cos(angle);
  const fold = style === 'knit' ? .17 : style === 'suit' ? .10 : .29;
  const wrinkle = fold * Math.sin(angle * 7 + y * .30) * Math.exp(-((y - 10) ** 2) / 190)
    + .10 * Math.sin(4 * angle) * Math.sin(y * .26);
  return [sin * (w + wrinkle), y, z + cos * (d + wrinkle)];
}
function topGeometry(style) {
  const rows = topProfiles[style];
  return fabricTones(skinSurface(rows.length - 1, 24, (_, u, j) => topPoint(style, rows[j], u * Math.PI * 2), true));
}
function topFront(style, x, y) {
  const rows = topProfiles[style];
  let j = rows.findIndex(row => row[0] <= y);
  if(j < 0) j = rows.length - 1;
  j = Math.max(1, j);
  const a = rows[j - 1], b = rows[j];
  const blend = T.MathUtils.clamp((y - a[0]) / (b[0] - a[0]), 0, 1);
  const row = a.map((n, i) => T.MathUtils.lerp(n, b[i], blend));
  const angle = Math.asin(T.MathUtils.clamp(x / row[1], -.98, .98));
  // A interseção é com o mesmo polígono de 24 lados usado na malha do tronco.
  const step = Math.PI / 12;
  const q = Math.floor(angle / step) * step;
  const start = topPoint(style, row, q), end = topPoint(style, row, q + step);
  return T.MathUtils.lerp(start[2], end[2], T.MathUtils.clamp((x - start[0]) / (end[0] - start[0]), 0, 1));
}
function topPatch(style, rows, lift = .23, columns = 8, side = 1) {
  // Cada linha tem altura e as duas bordas da peça (lapela, viés ou abertura).
  const surface = skinSurface(rows.length - 1, columns, (v, u, i) => {
    const [y, a, b] = rows[i];
    const x = side * T.MathUtils.lerp(a, b, side > 0 ? u : 1 - u);
    const rounded = Math.sin(u * Math.PI) * .16;
    return [x, y, topFront(style, x, y) + lift + rounded];
  });
  return surface;
}
function topBand(style, top, bottom, ribCount) {
  const rows = topProfiles[style];
  return skinSurface(3, ribCount ? 48 : 24, (v, u) => {
    const y = T.MathUtils.lerp(top, bottom, v);
    const a = u * Math.PI * 2, ex = .12 + (ribCount ? .27 * (.5 + .5 * Math.cos(a * ribCount)) : .15);
    const low = rows.at(-1), high = rows.at(-2);
    const k = T.MathUtils.clamp((y - low[0]) / (high[0] - low[0]), 0, 1);
    const [, w, d, z] = low.map((a, i) => T.MathUtils.lerp(a, high[i], k));
    return [Math.sin(a) * (w + ex), y, z + Math.cos(a) * (d + ex)];
  }, true);
}
function fabricTube(profile, side, ribs = 0) {
  return skinSurface(profile.length - 1, ribs ? 14 : 12, (_, u, i) => {
    const [d, width, depth, lift = 0] = profile[i], a = u * Math.PI * 2;
    const wave = .14 * Math.cos(4 * a + d * .12) * Math.min(1, width);
    const seam = .18 * Math.pow(Math.abs(Math.sin(a)), 14) * Math.min(1, width);
    const rib = ribs && d > 50 ? .18 * Math.cos(7 * a) : 0;
    return [side * d, Math.cos(a) * (width + wave + rib) + lift,
      -side * Math.sin(a) * (depth + seam + rib)];
  }, true);
}
const legProfiles = {
  slacks: [[.9,7.92,7.4], [7.1,8.08,7.42], [16.2,7.91,7.2],
    [25,7.40,6.85],[36,6.75,6.48],[42,6.57,6.45,.19],[45.4,6.36,6.67,.51],
    [49.2,6.42,6.25],[59,6.38,5.82],[71,5.47,5.17],[82,4.76,4.82],
    [87,4.79,4.86],[89.2,4.66,4.68],[89.4,4.10,4.25],[88.3,4.06,4.20]],
  shorts: [[1.2,8.03,7.6],[7.3,8.19,7.79],[16,8.01,7.15],[23,7.63,6.58],
    [33,7.20,6.39],[38.1,7.06,6.30],[39.3,7.18,6.37],[41.2,7.12,6.30],
    [41.5,6.73,6.03],[40.2,6.70,6.00]],
};
// As duas pernas usam o mesmo arco de entrepernas. A transição do cós à barra pertence a uma só malha.
function trousersGeometry(profile) {
  const sides = 16, half = sides / 2, positions = [], indices = [], sideWeights = [];
  const vertex = (x, y, z, side = 0) => {
    const index = positions.length / 3;
    positions.push(x, y, z); sideWeights.push(side);
    return index;
  };
  const bridge = (a, b) => {
    for (let j = 0; j < sides; j++) {
      const next = (j + 1) % sides;
      indices.push(a[j], b[j], a[next], a[next], b[j], b[next]);
    }
  };
  const waistProfile = [[4.40,13.54,8.15],[3.83,14.18,8.44],[1.21,14.26,8.44],
    [-.73,14.73,8.69],[-3.9,15.62,8.93],[-5.2,16.0,8.91]];
  let waist;
  for (const [y,w,d] of waistProfile) {
    const ring = Array.from({length:sides}, (_,i) => {
      const a = i * 2 * Math.PI / sides;
      const x = w * Math.sin(a), z = d * Math.cos(a);
      return vertex(x, y - .63 * Math.abs(Math.sin(a)), z);
    });
    if (waist) bridge(waist, ring);
    waist = ring;
  }
  const crotch = [waist[0]];
  for (let j = 1; j < half; j++) {
    const t = j / half, a = t * Math.PI;
    crotch.push(vertex(0, -5.2 - 12.01 * Math.sin(a), 8.91 * Math.cos(a)));
  }
  crotch.push(waist[half]);
  for (const side of [1, -1]) {
    let last = Array.from({length:sides}, (_,i) => {
      if (side > 0) return i <= half ? waist[i] : crotch[sides - i];
      return i >= half || i === 0 ? waist[i] : crotch[i];
    });
    for (const [j,[d,w,h,bulge=0]] of profile.entries()) {
      const leg = Array.from({length:sides}, (_,i) => {
        const a = i * 2 * Math.PI / sides, c = Math.cos(a), s = Math.sin(a);
        const seam = .14 * Math.cos(4*a + d*.11) + .17*Math.pow(Math.abs(s),12);
        const pleat = .39 * Math.pow(Math.max(0,c),18);
        const drift = d < 44.37 ? d*.0064 : .285-(d-44.37)*.067;
        const drop = Math.pow(Math.max(0, -side*s),1.22) * Math.max(0, 2-j) * 3.60;
        const inner = side * Math.max(.28, side * (8.208*side + s*(w+seam)));
        return vertex(inner, -d - 6.752 - drop, -1.6 + drift + c*(h+pleat) + bulge, side);
      });
      bridge(last,leg); last=leg;
    }
  }
  const geometry = new T.BufferGeometry();
  geometry.setAttribute('position', new T.Float32BufferAttribute(positions, 3));
  geometry.setAttribute('trouserSide', new T.Int8BufferAttribute(sideWeights, 1));
  geometry.setIndex(indices);
  geometry.computeVertexNormals();
  return geometry;
}
function trousersBlend(mesh, hips, boneIx) {
  const prefix = side => side > 0 ? 'Left' : 'Right';
  const limb = side => {
    const s = prefix(side);
    const up = hips.children.find(o=>o.name===s+'UpLeg');
    const knee = up.children.find(o=>o.name===s+'Leg');
    const foot = knee.children.find(o=>o.name===s+'Foot');
    return {up:boneIx.get(up), knee:boneIx.get(knee), foot:boneIx.get(foot),
      low:-up.position.y, mid:knee.position.length(), end:knee.position.length()+foot.position.length()};
  };
  const left=limb(1), right=limb(-1), sides=mesh.geometry.attributes.trouserSide;
  return (pos,i,si,sw,k)=>{
    const side = sides.getX(i), y = -pos.getY(i);
    if(side===0){
      const bend = .58 * T.MathUtils.smoothstep(y, 2.5, 18);
      const spread = T.MathUtils.smoothstep(pos.getX(i), -7, 7);
      si[k+1]=left.up; sw[k+1]=bend*spread;
      si[k+2]=right.up; sw[k+2]=bend*(1-spread);
      sw[k]=1-bend;
      return;
    }
    const leg=side>0?left:right, depth=y-leg.low;
    const attached=T.MathUtils.smoothstep(depth,-3,15);
    const knee=T.MathUtils.smoothstep(depth,leg.mid-10.4,leg.mid+10.4);
    const cuff=.4*T.MathUtils.smoothstep(depth,leg.end-5.2,leg.end+.85);
    si[k+1]=leg.up;sw[k+1]=attached*(1-knee);
    si[k+2]=leg.knee;sw[k+2]=attached*knee-cuff;
    si[k+3]=leg.foot;sw[k+3]=cuff;
    sw[k]=1-attached;
  };
}
const sleeveProfiles = {
  suit: [[-5.1, .2, .22], [-4.64, 3.02, 3.1], [-3.4, 4.87, 4.75], [-1.72, 5.88, 5.51], [1.8, 6.38, 5.65, .35], [7.8, 5.77, 5.2],
    [15.6, 5.22, 4.89], [23, 4.97, 4.81], [27.8, 4.97, 5.11], [31.9, 4.82, 4.81], [38.4, 4.58, 4.60],
    [47.6, 4.19, 4.15], [53.4, 3.85, 3.89], [54.7, 3.83, 3.87], [54.9, 3.55, 3.60], [54.1, 3.46, 3.53]],
  coat: [[-4.7, 3.7, 3.8], [-2.5, 6.32, 6.05], [1.8, 6.92, 6.18, .35], [8.0, 6.32, 5.72],
    [16.0, 5.78, 5.44], [23.2, 5.52, 5.34], [28.0, 5.52, 5.62], [32.2, 5.36, 5.34], [39.0, 5.12, 5.10],
    [47.6, 4.78, 4.72], [52.6, 4.56, 4.54], [53.5, 4.52, 4.50], [53.7, 4.02, 4.02]],
  furCoat: [[-4.8, 3.9, 4.0], [-2.4, 6.45, 6.18], [2.0, 7.05, 6.35, .32], [8.4, 6.45, 5.92],
    [16.6, 5.98, 5.65], [24.2, 5.72, 5.52], [28.2, 5.75, 5.76], [33.0, 5.65, 5.55], [41.0, 5.52, 5.42],
    [48.2, 5.48, 5.38], [49.2, 6.25, 6.12], [53.8, 6.32, 6.18], [54.4, 5.45, 5.35], [53.6, 4.25, 4.18]],
  rolled: [[-4.5, 3.0, 3.3], [-1.8, 5.68, 5.03], [2, 6.07, 5.47], [9.2, 5.63, 5.26],
    [19, 5.14, 4.99], [24.9, 5.35, 5.06], [27.8, 5.08, 4.93], [30.1, 5.11, 4.61],
    [33.0, 4.88, 4.55], [33.6, 5.08, 4.72], [34.9, 5.02, 4.72], [35.2, 4.56, 4.35], [34.4, 4.45, 4.19]],
  tee: [[-4.3, 3.3, 3.7], [-2.4, 5.54, 5.18], [1.6, 6.62, 5.56, .26], [6.3, 6.03, 5.41],
    [10.9, 5.66, 5.11], [13.9, 5.37, 4.71], [15.1, 5.53, 4.85], [15.7, 5.39, 4.7], [15.8, 4.82, 4.24]],
  puff: [[-4.3, 3.5, 3.7], [-2.0, 6.15, 5.85], [2.4, 7.25, 6.85, .55], [7.2, 7.10, 6.72, .45],
    [11.4, 6.15, 5.85], [13.2, 4.85, 4.65], [14.4, 4.92, 4.72], [14.7, 4.42, 4.28]],
  opera: [[18.2, 4.12, 4.25], [22.4, 3.85, 4.02], [27.8, 3.92, 4.05], [32.2, 4.05, 4.18],
    [36.5, 3.85, 4.08], [42.0, 3.48, 3.74], [48.4, 2.92, 3.30], [55.2, 2.76, 2.92], [56.2, 2.60, 2.74]],
  knit: [[-4.7, 3.7, 3.67], [-1.9, 5.91, 5.46], [2.0, 6.77, 5.92, .31], [8.4, 6.31, 5.67],
    [16, 5.81, 5.2], [24.0, 5.56, 5.04], [28.0, 5.56, 5.26], [32, 5.41, 5.03], [39.5, 5.00, 4.89],
    [48, 4.69, 4.45], [51.9, 4.57, 4.34], [52.6, 4.05, 3.9], [55.5, 3.93, 3.8], [55.8, 3.49, 3.43]],
  bell: [[-4.7, 3.7, 3.67], [-1.9, 5.8, 5.37], [2.0, 6.24, 5.72], [8.4, 5.7, 5.22],
    [17, 5.31, 5.19], [24.1, 5.44, 5.43], [28.7, 5.72, 5.66], [35.5, 6.25, 6.13],
    [42, 7.16, 6.61, -.23], [49.9, 8.19, 7.43, -.65], [52.4, 8.61, 7.65, -.79],
    [52.8, 8.29, 7.33, -.79], [51.8, 7.86, 7.11, -.72]],
  fitted: [[-4.6, 3.3, 3.42], [-2.6, 5.73, 5.42], [1.8, 6.23, 5.6], [8.4, 5.7, 5.3],
    [16.6, 5.3, 4.99], [24.2, 4.99, 4.76], [28.0, 4.99, 5.03], [31.9, 4.77, 4.75],
    [38.4, 4.54, 4.57], [46.5, 4.20, 4.18], [52.1, 4.09, 4.13],
    [54.7, 4.05, 4.02], [55.0, 3.65, 3.69], [54.21, 3.54, 3.56]],
};
function limbBlend(bone, boneIx, leg = false) {
  const child = bone.children.find(c => c.name === JOINT_DOWN[bone.name]);
  const distal = child?.children.find(c => c.name === JOINT_DOWN[child.name]);
  if(!child || !boneIx.has(child)) return null;
  const root = bone.parent, length = child.position.length();
  const guard = 8.15, end = length + (distal?.position.length() || 0);
  const sign = bone.name.startsWith('Left') ? 1 : -1;
  const ip = boneIx.get(root), ic = boneIx.get(child), id = boneIx.get(distal);
  return (pos, i, si, sw, k) => {
    const d = leg ? -pos.getY(i) : sign * pos.getX(i);
    const base = ip === undefined ? 0 : .38 * (1 - T.MathUtils.smoothstep(d, -3, 4.6));
    const next = T.MathUtils.smoothstep(d, length - guard, length + guard);
    const last = id === undefined ? 0 : .40 * T.MathUtils.smoothstep(d, end - 5.55, end + .85);
    si[k + 1] = ip ?? ic; sw[k + 1] = base;
    si[k + 2] = ic; sw[k + 2] = (1 - base) * next - last;
    si[k + 3] = id ?? ic; sw[k + 3] = last;
    sw[k] = (1 - base) * (1 - next);
  };
}
function dressChestBlend(spine, boneIx) {
  const neck = spine.children.find(bone => bone.name === 'Neck');
  const head = neck.children.find(bone => bone.name === 'Head');
  const base = neck.position.y, top = base + head.position.y;
  const neckIndex = boneIx.get(neck), headIndex = boneIx.get(head);
  return (pos, i, si, sw, k) => {
    const y = pos.getY(i);
    const upper = T.MathUtils.smoothstep(y,base-2.65,base+3.1);
    const skull = .95 * T.MathUtils.smoothstep(y,top-3.1,top+3.8);
    si[k+1] = neckIndex; sw[k+1] = upper-skull;
    si[k+2] = headIndex; sw[k+2] = skull;
    sw[k] = 1-upper;
  };
}
function fabricTorsoBlend(o, bone, boneIx) {
  const lower = bone.parent;
  if (!boneIx.has(lower)) return null;
  const upper1 = bone.children.find(b => b.name === 'Spine1');
  const upper2 = upper1?.children.find(b => b.name === 'Spine2');
  const under = boneIx.get(lower), middle = boneIx.get(upper1), shoulder = boneIx.get(upper2);
  return (pos, i, si, sw, k) => {
    const y = pos.getY(i) + o.position.y;
    const hip = .94 * (1 - T.MathUtils.smoothstep(y, -15.3, 2.5));
    const spine = T.MathUtils.smoothstep(y, 2.4, 15.1);
    const chest = T.MathUtils.smoothstep(y, 13.8, 25);
    si[k + 1] = under; sw[k + 1] = hip;
    si[k + 2] = middle; sw[k + 2] = spine * (1 - chest);
    si[k + 3] = shoulder; sw[k + 3] = spine * chest;
    sw[k] = 1 - hip - spine;
  };
}
const leftRight = factory => ({ L: factory(1), R: factory(-1) });
const fabricTops = Object.fromEntries(Object.keys(topProfiles).map(key => [key, topGeometry(key)]));
const fabricSleeves = Object.fromEntries(Object.entries(sleeveProfiles).map(([key, p]) =>
  [key, leftRight(side => fabricTones(fabricTube(p, side, key === 'knit')))]));
const fabricLegs = Object.fromEntries(Object.entries(legProfiles).map(([key, p]) => [key, fabricTones(trousersGeometry(p))]));
const panelPair = (style, rows, z) => joinGeos([-1, 1].map(side => topPatch(style, rows, z, 4, side)));
const waistcoatShell = (() => {
  const rows = topProfiles.shirt;
  return skinSurface(rows.length - 1, 24, (_, u, j) => {
    const [y, w, d, z] = rows[j];
    const a = u * Math.PI * 2, sin = Math.sin(a), cos = Math.cos(a);
    const vCut = y > 21 && cos > .45 ? -Math.max(0, y - 21) * .28 * (cos - .45) : 0;
    const armCut = y > 24 && Math.abs(sin) > .68 ? -Math.max(0, y - 24) * .35 * (Math.abs(sin) - .68) : 0;
    const tip = j === rows.length - 1 && cos > .35 ? -2.8 * Math.sin(Math.abs(a) * 2.2) : 0;
    return [sin * (w + .38 + armCut), y + vCut + tip, z + cos * (d + .38)];
  }, true);
})();
const tailoring = {
  necktie: topPatch('suit', [[40.47,-1.88,1.88],[39.6,-1.85,1.85],[36.5,-1.62,1.62],[34.6,-1.03,1.03],
    [30,-1.22,1.22],[23,-1.62,1.62],[15.2,-1.55,1.55],[12.5,-.16,.16]],1.15,5),
  shirt: topPatch('suit', [[40.8,-4.62,4.62],[40.4,-5.09,5.09],[39.6,-5.88,5.88],[36.5,-6.82,6.82],[34,-7.25,7.25],[31,-6.38,6.38],[26,-5.12,5.12],
    [19,-3.33,3.33],[11.3,-1.26,1.26],[7.2,-.08,.08]], .43),
  lapels: panelPair('suit', [[39.39,4.52,6.78],[36.5,5.18,9.78],[34.7,6.07,10.24],[32.6,5.73,8.32],
    [28.4,4.39,8.42],[23.6,3.25,6.19],[17.0,2.22,4.09],[11.9,1.05,2.20],[7.8,.08,.20]], .89),
  pocketFlaps: panelPair('suit', [[1.8,7.4,13.6],[0.1,7.5,13.8],[-1.1,7.5,13.7]], .42),
  points: panelPair('suit',[[39.4,2.03,5.12],[37.0,1.46,6.22],[34.1,2.66,6.51],[31.7,4.88,5.10]],.72),
  shirtPoints: panelPair('shirt',[[39.36,1.93,4.86],[37.1,1.17,5.15],[34.62,2.45,5.78],[32.24,3.95,4.22]],.55),
  shirtNeck: topPatch('shirt',[[39.4,-3.49,3.49],[37.2,-3.03,3.03],[34.7,-1.84,1.84],[32.8,-.23,.23]],.25),
  openNeck: topPatch('shirt',[[39.4,-3.85,3.85],[35.5,-3.15,3.15],[30.5,-1.65,1.65],[26.8,-.15,.15]],.28),
  shirtPlacket: topPatch('shirt',[[34.2,-.81,.81],[31,-.83,.83],[22,-.83,.83],
    [12.6,-.86,.86],[4.1,-.9,.9],[-2.5,-.90,.90]],.31,4),
  zipPlacket: topPatch('knit',[[38.6,-.55,.55],[30,-.55,.55],[18,-.55,.55],[6,-.55,.55],[-3.8,-.55,.55]],.38,3),
  romanCollar: topPatch('robe',[[40.1,-1.85,1.85],[38.4,-1.85,1.85]],.55,3),
  chefPanel: topPatch('suit',[[37.5,-5.8,5.8],[26,-5.8,5.8],[12,-5.6,5.6],[-4,-5.4,5.4]],.38,5),
  waistcoat: waistcoatShell,
  robeCross: joinGeos([
    topPatch('robe',[[39.4,2.2,4.27],[34.6,4.16,6.26],[30.3,3.8,5.87],
      [25.5,2.0,4.22],[21.7,.41,2.52],[19.5,-.37,1.26]],.34,5,-1),
    topPatch('robe',[[39.4,2.12,4.45],[35.6,4.05,6.12],[30.2,3.92,6.11],
      [24.2,1.77,4.25],[20.6,-.54,1.84],[17.7,-2.28,-.32],
      [13.2,-4.57,-2.96],[8.1,-6.35,-4.70]],.55,5),
  ]),
  welt: topPatch('suit',[[25.5,9,13.0],[24.5,8.8,13.05],[23.72,8.69,12.9]],.51,4),
  handkerchief: topPatch('suit',[[27.3,10.84,11.19],[26.25,9.16,12.85],[25.09,9.16,12.85]],.37,5),
  teeBand: topBand('tee',-.7,-3.53,0),
  knitBand: topBand('knit',-1.15,-4.31,24),
};
const CG = {
  bareArm: leftRight(side => anatomyProfile(
    [...upperArmRings, ...continueProfile(forearmRings,27.84,3)], side > 0 ? 'x' : '-x')),
  upperArm: leftRight(side => anatomyProfile(upperArmRings, side > 0 ? 'x' : '-x')),
  bareFore: leftRight(side => anatomyProfile(forearmRings,side > 0 ? 'x' : '-x')),
  bareLeg: anatomyProfile([...thighRings,[40.5,4.66,4.66,-.24,.17],
    ...continueProfile(calfRings,44.37,2)], '-y'),
  bareShin: anatomyProfile(calfRings, '-y'),
  ankleLeg: anatomyProfile(ankleRings, '-y'),
  shoe: shoeProfile([[-8.0, 2.9, -6.8, -1.2], [-6.4, 4.18, -7.0, 0.25], [-1.8, 4.62, -7.05, 0.42],
    [5.2, 4.88, -7.1, -0.72], [12.6, 4.52, -7.1, -2.0], [16.4, 2.78, -6.95, -2.95], [17.3, 0.65, -6.45, -4.3]]),
  shoeLaces: joinGeos([[1.4, .02, 2.75], [3.2, -.27, 2.95], [5, -.56, 3.15]]
    .map(([z, crest, span], i) => {
      const skew = i % 2 ? -.32 : .32;
      const path = new T.CatmullRomCurve3([
        new T.Vector3(-span, crest - .7, z - skew),
        new T.Vector3(0, crest, z),
        new T.Vector3(span, crest - .7, z + skew),
      ]);
      return new T.TubeGeometry(path, 5, .20, 5, false);
    })),
  heel: shoeProfile([[-6, 1.6, -3.3, -1.2], [-4.9, 3.05, -4.1, -0.8], [0, 3.55, -5.4, -1.7],
    [7.5, 3.8, -7.1, -3], [12.7, 2.9, -7.45, -4.1], [14.1, 0.55, -7.05, -5.4]], 8),
  heelBlock: new T.CylinderGeometry(1.46, 0.95, 5.7, 7).scale(1, 1, 0.82).translate(0, -5.65, -4.45),
  footArch: shoeProfile([[-5.4, 2.55, -2.2, 0.8], [-1.2, 2.95, -3.6, -0.2], [4.8, 3.15, -5.4, -1.9], [9.2, 2.55, -6.4, -3.3]], 8),
  neck: anatomyProfile([
    [-3.35,4.77,4.38,-.18], [-1.38,4.82,4.58,-.12], [1.30,4.69,4.43,-.05],
    [3.75,4.40,4.31,.06,.18],
    [6.56,4.50,4.65,.08,.22], [8.22,4.84,4.87,-.09,.10], [9.90,5.11,4.94,-.09],
    [12.42,5.03,4.98,.38], [14.62,4.66,4.82,.6], [15.45,.025,.025],
  ]),
  earring: new T.TorusGeometry(0.82, 0.22, 5, 10).scale(0.85, 1.3, 1),
  tie: accessoryShape([[-1.6, 0], [1.6, 0], [1.18, -3.1], [2.15, -17.7],
    [0, -23], [-2.15, -17.7], [-1.18, -3.1]], 1.25),
  bow: accessoryShape([[-5.4, -2.7], [-5.8, 2.45], [-1.25, 1.1], [1.25, 1.1],
    [5.8, 2.45], [5.4, -2.7], [1.15, -1.03], [-1.15, -1.03]], 1.55),
  button: new T.SphereGeometry(1.05, 7, 5).scale(1, 1, .55),
  belt: new T.CylinderGeometry(14, 14, 3.5, 16).scale(1, 1, 0.68), // as deep as the bodice at the waist
  dressChest: anatomyProfile([
    [7.2,14.15,6.85,-.48], [9.87,15.42,7.22,-.53], [11.4,15.57,7.05,-.75],
    [12.5,15.04,6.42,-.92], [13.55,13.86,5.88,-1.18], [14.55,10.15,5.12,-1.62],
    [15.65,7.25,4.62,-2.13], [16.84,5.42,4.48,-2.44], [18.3,4.53,4.43,-2.56],
    [20.42,4.40,4.31,-2.46,.18], [23.23,4.50,4.65,-2.44,.22],
    [24.89,4.84,4.87,-2.61,.10], [26.57,5.11,4.94,-2.61], [29.1,5.03,4.98,-2.14], [31.3,4.66,4.82,-1.92], [32.1,.025,.025,-1.92],
  ], 'y', 20),
  clutch: rbox(3.05, 8.65, 16, 0.5),
  shadow: groundEffects.footprint.clone().scale(0.9, 1, 0.9),
};
// tailored shapes: lathe profiles ([radius, y] in cm) squashed front-to-back, so jackets taper to the waist and gowns flare
const lathe = (pts, sz = 0.62, seg = 16) => { if (pts[0][1] > pts[pts.length - 1][1]) pts = pts.slice().reverse(); const g = new T.LatheGeometry(pts.map(([r, y]) => new T.Vector2(r, y)), seg); g.scale(1, 1, sz); return g; };
CG.shirtCuff = leftRight(side => fabricTube([
  [53.4,3.48,3.52],[54.4,3.74,3.79],[55.7,3.68,3.73],[55.95,3.37,3.38]
], side));
CG.sole = joinGeos([
  shoeProfile([[-8.1, 3.05, -8.1, -6.65], [-6.36, 4.38, -8.1, -6.65],
    [5.5, 5.06, -7.85, -6.65], [13.5, 4.55, -7.85, -6.65], [16.9, 2.64, -7.75, -6.55], [17.45, 0.65, -7.0, -6.55]], 8),
  shoeProfile([[-8.1, 3.0, -8.55, -7.8], [-2.2, 4.3, -8.55, -7.8], [-1.8, 4.2, -8.5, -7.8]], 8),
]);
CG.neckband = lathe([[4.73,-.72],[5.15,-.72],[5.63,-.38],[5.66,.38],[5.39,.67],[4.57,.67]],.92,18).rotateX(-Math.PI / 2);
CG.lens = accessoryShape([[-1.52, 1.43], [1.66, 1.43], [2.2, 0.93], [1.82, -1.0],
  [0.99, -1.36], [-1.28, -1.24], [-2.10, -0.50], [-2.20, 0.90]], 0.82);
const strapPath = [[9.7,7.1],[11.42,6.35],[12.62,4.37],[13.70,2.12],
  [14.42,-.18],[14.47,-2.02],[14.07,-3.84],[12.95,-5.48],[11.28,-6.66],[9.53,-7.37]];
CG.strap = skinSurface(strapPath.length - 1, 6, (t,u,j) => {
  const [y,z] = strapPath[j], a = u * Math.PI * 2;
  const before = strapPath[Math.max(0,j-1)], after = strapPath[Math.min(strapPath.length-1,j+1)];
  const dy = after[0]-before[0], dz = after[1]-before[1], len = Math.hypot(dy,dz);
  const thickness = .18 * Math.sin(a) / len;
  return [.62 * Math.cos(a), y-dz*thickness, z+dy*thickness];
}, true);
CG.bridge = accessoryShape([[-1.98,-.12],[-1.67,.49],[-.91,.80],[0,.88],[.91,.80],
  [1.67,.49],[1.98,-.12],[1.40,-.16],[.87,.28],[0,.42],[-.87,.28],[-1.40,-.16]], .57);
const glassesArm = [
  [5.93,-.02,11.71,.025,.025], [6.09,.02,11.23,.33,.35], [6.48,.09,10.66,.27,.37],
  [7.45,.20,9.84,.25,.33], [8.61,.21,8.13,.235,.30], [9.30,.19,5.43,.22,.28],
  [9.72,.09,2.33,.27,.34], [9.76,-.36,.50,.30,.41], [9.57,-.94,-1.70,.28,.31],
  [9.32,-1.43,-2.39,.025,.025],
];
CG.temples = [-1,1].map(side => skinSurface(glassesArm.length - 1, 8, (t, u, j) => {
  const [x,y,z,width,height] = glassesArm[j], angle = u * Math.PI * 2;
  return [side * x + width * Math.cos(angle), y + height * Math.sin(angle), z];
}, true));
CG.hinge = rbox(.48,.75,.91,.16);
function necklaceGeometry(pearls = false) {
  const curve = new T.CatmullRomCurve3([
    [0,12.42,8.84],[2.4,13.44,7.83],[4.74,14.55,5.14],[5.52,15.77,1.31],
    [4.37,16.99,-4.99],[0,17.62,-7.23],[-4.37,16.99,-4.99],[-5.52,15.77,1.31],
    [-4.74,14.55,5.14],[-2.4,13.44,7.83],
  ].map(point => new T.Vector3(...point)), true);
  const axis = new T.Vector3(1,0,0);
  const link = pearls ? new T.SphereGeometry(.57,7,4) : new T.TorusGeometry(.46,.14,4,7).scale(1.56,1,1);
  const count = pearls ? 39 : 29;
  const pose = new T.Matrix4(), rotation = new T.Quaternion();
  const links = Array.from({length:count}, (_, i) => {
    const t = i / count;
    const point = curve.getPointAt(t), direction = curve.getTangentAt(t);
    rotation.setFromUnitVectors(axis,direction);
    pose.makeRotationFromQuaternion(rotation).setPosition(point);
    return link.clone().rotateX(i % 2 ? 1.05 : -.30).applyMatrix4(pose);
  });
  const geometry = joinGeos(links);
  links.forEach(part => part.dispose());
  link.dispose();
  return geometry;
}
CG.necklace = necklaceGeometry();
CG.pearls = necklaceGeometry(true);
CG.pendantMount = accessoryShape([[0,1.67],[.48,1.24],[.91,.64],[1.14,.10],[.92,-.70],
  [.43,-1.23],[0,-1.38],[-.43,-1.23],[-.92,-.70],[-1.14,.10],[-.91,.64],[-.48,1.24]], .44);
CG.pendantStone = faceLens(.68,.91,.37,8).translate(0,-.14,.22);
CG.watchBand = new T.TorusGeometry(4.9, 0.7, 5, 12).scale(1, 1, 1.85);
CG.watchCase = lathe([[0, -0.66], [2.15, -0.66], [2.45, -0.42], [2.45, 0.39], [2.21, 0.62], [0, 0.62]], 1, 12);
CG.watchDial = new T.CylinderGeometry(1.97, 1.97, 0.12, 12);
CG.watchHand = new T.BoxGeometry(0.18, 0.09, 1.36).translate(0, 0, 0.44);
CG.bracelet = new T.TorusGeometry(4.3, 0.56, 5, 14).scale(1, 1, 1.22);
CG.braceletClasp = rbox(1.66, 1.2, 2.16, 0.25);
CG.clutchFlap = accessoryShape([[-7.05, 3.22], [7.05, 3.22], [6.15, -0.5], [0, -2.06], [-6.15, -0.5]], 0.49).rotateY(Math.PI / 2);
CG.clutchClasp = rbox(0.58, 1.18, 2.36, 0.25);

CG.drinkGlass = {
  wine: lathe([[0, -1.75], [2.36, -1.75], [2.43, -1.49], [0.46, -1.12], [0.42, 2.74],
    [1.83, 3.12], [2.98, 4.29], [3.6, 6.72], [3.26, 9.12], [3.06, 9.12], [3.38, 6.78],
    [2.8, 4.52], [1.57, 3.47], [0, 3.47]], 1, 12),
  coupe: lathe([[0, -1.75], [2.39, -1.75], [2.42, -1.48], [0.51, -1.12], [0.54, 2.76],
    [1.8, 3.38], [3.3, 4.46], [4.6, 6.55], [4.39, 6.55], [3.13, 4.68], [1.64, 3.72], [0, 3.65]], 1, 12),
  tumbler: lathe([[0, -0.75], [2.78, -0.75], [3.06, -0.48], [3.37, 6.8], [3.15, 6.8],
    [2.83, 0.15], [2.61, -0.2], [0, -0.2]], 1, 12)
};
CG.drinkFill = {
  wine: lathe([[0, 3.58], [1.53, 3.58], [2.73, 4.68], [3.17, 6.15], [3.02, 6.19], [0, 6.19]], 1, 12),
  coupe: lathe([[0, 3.76], [1.61, 3.76], [3.05, 4.76], [3.62, 5.56], [3.45, 5.6], [0, 5.6]], 1, 12),
  tumbler: lathe([[0, 0], [2.76, 0], [3.04, 5.16], [2.88, 5.2], [0, 5.2]], 1, 12)
};
const charGlass = new T.MeshStandardMaterial({ color: 0xe6f2ff, roughness: 0.13, transparent: true, opacity: 0.36, depthWrite: false });
CG.phone = rbox(2.75, 5.22, 0.62, 0.34);
CG.phoneScreen = rbox(2.28, 4.6, 0.08, 0.23);
CG.phoneCamera = new T.CylinderGeometry(0.28, 0.28, 0.14, 8).rotateX(Math.PI / 2);
CG.phoneSpeaker = rbox(0.67, 0.16, 0.065, 0.045);

CG.canBody = lathe([[0, -4.6], [4.95, -4.6], [5.45, -4.09], [5.29, -2.5],
  [5.02, 3.8], [4.68, 4.55], [3.05, 4.55], [2.72, 3.96], [2.72, 3.38], [0, 3.26]], 1, 12);
CG.canSpout = new T.CylinderGeometry(0.75, 1.2, 13, 8);
CG.canRose = lathe([[0, -0.65], [0.9, -0.65], [1.83, -0.07], [2.4, 0.52], [2.08, 0.74], [0, 0.74]], 1, 10);
CG.canHandle = new T.TorusGeometry(3.74, 0.58, 5, 10, Math.PI * 1.5);
const curvedTube = (points, segments, radius) => new T.TubeGeometry(new T.CatmullRomCurve3(points.map(p => new T.Vector3(...p))), segments, radius, 6, false);
CG.saxBody = lathe([[0, -15.2], [2.23, -15.2], [2.15, -10.7], [1.86, 2.5], [1.39, 14], [0, 14]], 1, 9);
CG.saxBow = curvedTube([[0, -14.6, 0], [0, -19.2, 0.65], [0, -21, 2.8], [0, -18.5, 5.14]], 8, 2.02);
CG.saxBell = lathe([[2.06, -5], [2.22, -2], [2.96, 1], [4.17, 3.2], [5.56, 4.82], [5.85, 5.12],
  [5.48, 5.24], [5.07, 4.71], [3.76, 3.04], [2.37, 0.6], [1.72, -4.9]], 1, 12);
CG.saxNeck = curvedTube([[0, 13.85, 0], [0, 17.4, -0.68], [-0.45, 19.4, -3.7], [-1.04, 19.52, -6.0]], 8, 1.05);
CG.saxMouthpiece = curvedTube([[-0.51, 19.39, -4.83], [-1.11, 19.53, -6.02], [-1.39, 19.67, -7.65]], 5, 0.85);
CG.saxKey = new T.SphereGeometry(0.79, 6, 4).scale(0.64, 0.85, 1);
CG.brushHandle = lathe([[0, -7.6], [0.42, -7.45], [0.49, -5.4], [0.68, 3.3], [0.56, 5.8], [0, 6.1]], 1, 7);
CG.brushFerrule = new T.CylinderGeometry(0.94, 0.57, 2.35, 8).scale(1, 1, 0.64);
CG.brushBristle = lathe([[0, -0.9], [0.96, -0.9], [1, 0.7], [0.93, 1.9], [0.35, 2.4], [0, 2.44]], 0.63, 8);
CG.paint = new T.SphereGeometry(1.45, 8, 5).scale(1, 0.35, 0.78);
CG.palette = (() => {
  const shape = new T.Shape();
  shape.moveTo(7.1, 2.7); shape.bezierCurveTo(9.7, -0.6, 5.6, -6.31, 0.56, -6.7);
  shape.bezierCurveTo(-4.2, -7.2, -8.7, -4.4, -8.8, -0.18);
  shape.bezierCurveTo(-9.1, 3.55, -5, 6.72, -0.43, 6.06);
  shape.bezierCurveTo(2.1, 5.69, 0.82, 2.28, 3.35, 2.41);
  shape.quadraticCurveTo(5.43, 2.63, 7.1, 2.7);
  const thumb = new T.Path();
  thumb.absellipse(4.43, 0.18, 1.63, 1.26, 0, Math.PI * 2, true);
  shape.holes.push(thumb);
  return new T.ExtrudeGeometry(shape, { depth: 0.51, bevelEnabled: true, bevelSize: 0.16,
    bevelThickness: 0.15, bevelSegments: 1, curveSegments: 6 }).rotateX(-Math.PI / 2).translate(0, -0.25, 0);
})();
// A barra retorna para dentro em vez de terminar numa face única.
function skirtStanding(kind) {
  const rings = [[10.2,13.6,10.35],[5.0,14.95,11.85],[-6,16.2,13.2],
    [-20,17.8,14.6],[-36,19.8,16.3],[-52,22.1,18.2],
    [-67,24.6,19.8],[-83,28.4,22.2],[-97.8,34.4,27.4]];
  if (kind === 'short') rings.splice(3, 6, [-19,18.4,15.6], [-32,21.8,18.2], [-44,25.8,20.8], [-50.8,28.2,22.4]);
  if (kind === 'flared') rings.splice(3, 6, [-18,19.5,16.6], [-31,25.2,21.2], [-43,31.6,26.4], [-49.5,35.4,29.5]);
  if (kind === 'robe') rings.splice(3, 6, [-24,16.9,13.9], [-49,18.7,15.4], [-72,19.9,16.3], [-96,21.6,17.4]);
  const [y, w, d] = rings.at(-1);
  rings.push([y-.30,w-.45,d-.42],[y+1.14,w-.83,d-.76]);
  return skinSurface(rings.length - 1, 28, (v, u, j) => {
    const [y,w,d] = rings[j], a = u * Math.PI * 2;
    const f = Math.min(1, Math.max(0, (6 - y) / 45));
    const amp = kind === 'robe' ? .47 : kind === 'flared' ? 1.45 : .97;
    const pleat = f * (amp * Math.sin(7 * a + v * .75) + .36 * Math.sin(11 * a - v * 1.49));
    const hem = f * f * ( .87 * Math.cos(5 * a + .16) + .32 * Math.sin(9 * a));
    return [Math.sin(a) * (w + pleat), y + hem, Math.cos(a) * (d + pleat) - .12 * f];
  }, true);
}
function skirtSeated(kind) {
  const rings = [
    [9.4,-.4,14.1,10.2,0], [2.7,0.4,15.6,11.3,.22],
    [-4.8,4.6,17.4,13.2,.56], [-8.8,15.2,18.9,14.8,1.18],
    [-9.8,29.8,19.6,12.4,1.38], [-11.8,40.2,20.2,12.2,1.0],
    [-16.9,44.4,20.3,12.3,.54], [-24.2,46.8,20.7,12.6,.24],
    [-38.2,46.6,22.0,13.0,.075], [-54.5,46.6,23.2,13.3,.047],
  ];
  if (kind === 'short' || kind === 'flared') {
    const flare = kind === 'flared' ? 3.2 : 0;
    rings.splice(6, 4, [-14.2,41.8,20.4 + flare,12.2,.65], [-19.2,42.6,21.0 + flare * 1.3,12.8,.40]);
  }
  if (kind === 'robe') for (const ring of rings.slice(1,6)) { ring[0] += 2.2; ring[2] += 1.29; ring[3] += .8; }
  const [y,z,x,r,t] = rings.at(-1);
  rings.push([y-.29,z,x-.36,r-.37,t],[y+.89,z,x-.81,r-.79,t]);
  return skinSurface(rings.length - 1, 28, (v, u, j) => {
    const [cy,cz,rx,rr,tilt] = rings[j], a = u * 2 * Math.PI, front = Math.cos(a);
    const fold = 1 + (.011 + .050 * v) * Math.cos(7 * a - .8 * v);
    const bump = .39 * Math.cos(a * 9 + .65) * v;
    const seatBack = front < 0 && j >= 2 && j <= 4 ? front * (6.2 - j * .8) : 0;
    return [rx * Math.sin(a) * fold, cy + rr * front * Math.sin(tilt) * fold + bump,
      cz + rr * front * Math.cos(tilt) * fold + seatBack];
  }, true);
}
function skirtKneeling(kind) {
  // O joelho esquerdo está à frente, e o direito apoia no chão com o pé voltado para trás.
  const rings = [[9.4,9.4,13.9,10.2,-10.2,0],[4.0,.4,15.4,15.5,-13.6,.4],
    [3.1,-10.2,17.8,25.5,-20.2,1.6],[1.8,-19.5,20.4,35.8,-27.2,2.0],
    [-6.8,-33.5,23.2,44.8,-36.2,2.6],[-19.2,-46.0,24.8,45.2,-42.5,1.9],
    [-35.8,-52.8,26.0,44.6,-44.8,.6],[-52.9,-54.1,26.8,43.8,-44.2,-.6]];
  if (kind === 'short' || kind === 'flared') rings.splice(5, 3, [-14.2,-39.5,23.8 + (kind === 'flared' ? 2.5 : 0),44.2,-34.2,1.6]);
  if (kind === 'robe') for (const ring of rings.slice(5)) ring[2] -= 1.4;
  const r = rings.at(-1);
  rings.push([r[0]-.23,r[1]-.20,r[2]-.38,r[3]-.39,r[4]+.39,r[5]],
    [r[0]+.88,r[1]+.72,r[2]-.72,r[3]-.79,r[4]+.79,r[5]]);
  return skinSurface(rings.length - 1, 30, (v, u, j) => {
    const [yf,yb,w,zf,zb,cx] = rings[j], a = u * Math.PI * 2;
    const sine = Math.sin(a), front = Math.cos(a), q = .5 + .5 * front;
    const z = .5 * (zf + zb) + front * .5 * (zf - zb);
    const fold = v * (.95 * Math.sin(7 * a + .9 * v) + .38 * Math.sin(12 * a - v));
    const leftKnee = Math.max(0, sine) * Math.max(0, front);
    const y = T.MathUtils.lerp(yb, yf, q) + leftKnee * Math.sin(v * Math.PI) * 2.6 + fold * .55;
    return [cx + sine * (w + fold), y, z + front * fold];
  }, true);
}
const garmentSkirts = Object.fromEntries(['long','short','flared','robe'].map(kind => [
  kind, { standing: skirtStanding(kind), sitting: skirtSeated(kind), kneeling: skirtKneeling(kind) }
]));
// Tailored open-front coats and cutaway swallowtail coats skinned across Hips & UpLegs
function openCoatTorso(style, padW, padD, openRad) {
  const rows = topProfiles[style];
  return skinSurface(rows.length - 1, 22, (_, u, j) => {
    const [y, w, d, z] = rows[j];
    const a = openRad + u * (Math.PI * 2 - 2 * openRad);
    const fold = .16 * Math.sin(a * 5 + y * .18);
    return [Math.sin(a) * (w + padW + fold), y, z + Math.cos(a) * (d + padD + fold)];
  });
}
function openCoatSkirt(rings, openRad, vent = true) {
  return skinSurface(rings.length - 1, 24, (v, u, j) => {
    const [y, w, d, z = 0] = rings[j];
    const a = openRad + u * (Math.PI * 2 - 2 * openRad);
    const backSplit = vent && v > .35 ? .45 * Math.exp(-((Math.abs(a - Math.PI)) ** 2) / .04) * (v - .35) : 0;
    const fold = v * .45 * Math.sin(a * 6 + v * 1.4);
    return [Math.sin(a) * (w + fold), y, z + Math.cos(a) * (d + fold) - backSplit];
  });
}
CG.coatTails = joinGeos([-1, 1].map(side => skinSurface(6, 9, (v, u) => {
  const a0 = T.MathUtils.lerp(.42 * Math.PI, .68 * Math.PI, v ** .85);
  const a1 = .975 * Math.PI;
  const a = side * T.MathUtils.lerp(a0, a1, side > 0 ? u : 1 - u);
  const y = T.MathUtils.lerp(2.2, -49.5, v) + 2.2 * Math.sin(u * Math.PI) * v;
  const w = 16.5 + v * 1.8, d = 9.8 + v * 2.1;
  return [Math.sin(a) * w, y, Math.cos(a) * d - v * 1.1];
})));
CG.overcoatTorso = openCoatTorso('suit', 1.05, 1.05, .36);
CG.overcoatLapels = panelPair('suit', [[38.2,5.0,9.4],[34.2,5.6,11.6],[29.5,5.2,9.8],[22.0,4.8,8.4],[12.0,4.5,7.2],[-4.0,4.4,6.8]], 1.48);
CG.overcoatSkirt = openCoatSkirt([[6.8,17.6,10.7,-.1],[0,18.0,11.0,-.1],[-14,18.9,11.8,-.2],[-30,20.0,12.8,-.3],[-47,21.2,13.8,-.4]], .35, true);
CG.ladyCoatTorso = openCoatTorso('robe', 1.35, 1.25, .40);
CG.shawlCollar = joinGeos([
  panelPair('robe', [[39.8,4.2,8.6],[35.2,4.8,10.4],[28.5,5.1,9.8],[20.0,5.2,8.6],[10.0,5.2,7.6]], 1.68),
  skinSurface(3, 14, (v, u) => {
    const a = .62 * Math.PI + u * .76 * Math.PI;
    const rW = 6.8 + v * 1.6, rD = 6.2 + v * 1.4;
    return [Math.sin(a) * rW, 40.6 - v * 2.6, -2.6 + Math.cos(a) * rD];
  }),
]);
CG.ladyCoatSkirt = openCoatSkirt([[8.2,16.8,13.2,-0.4],[1.0,18.4,15.2,-1.0],[-14,21.4,18.6,-1.8],[-30,24.6,22.2,-2.6],[-45,27.6,25.2,-3.2]], .38, false);
function coatBlend(o, hips, boneIx) {
  const toHips = new T.Matrix4().copy(hips.matrixWorld).invert().multiply(o.matrixWorld), v = new T.Vector3();
  const il = boneIx.get(hips.children.find(c => c.name === 'LeftUpLeg'));
  const ir = boneIx.get(hips.children.find(c => c.name === 'RightUpLeg'));
  const isLady = o.geometry === CG.ladyCoatSkirt;
  return (pos, i, si, sw, k) => {
    v.fromBufferAttribute(pos, i).applyMatrix4(toHips);
    const f = isLady ? .82 * T.MathUtils.smoothstep(-v.y, -2, 52) : .92 * T.MathUtils.smoothstep(-v.y, -2, 18);
    const l = f * T.MathUtils.smoothstep(v.x, -4.5, 4.5), r = f - l;
    si[k + 1] = il; sw[k + 1] = l; si[k + 2] = ir; sw[k + 2] = r; sw[k] = 1 - f;
  };
}
// Cultural & role footwear geometries
CG.boot = shoeProfile([[-8.0, 3.2, -7.2, 6.2], [-5.8, 4.35, -7.2, 6.4], [-1.5, 4.72, -7.2, 5.8],
  [3.5, 4.95, -7.2, 0.2], [11.8, 4.68, -7.2, -1.6], [16.2, 3.05, -7.0, -2.8], [17.2, 0.85, -6.5, -4.2]], 10);
CG.skateBlade = joinGeos([
  rbox(0.36, 1.4, 19.6, 0.08).translate(0, -8.55, 4.6),
  rbox(0.55, 1.8, 1.8, 0.15).translate(0, -7.6, -3.5),
  rbox(0.55, 1.8, 1.8, 0.15).translate(0, -7.6, 10.5),
]);
CG.babouche = shoeProfile([[-7.6, 2.6, -7.5, -3.2], [-4.5, 4.1, -7.6, -1.2], [2.5, 4.65, -7.6, -1.0],
  [10.8, 4.15, -7.5, -2.4], [15.8, 2.1, -7.1, -3.6], [18.6, 0.45, -5.6, -3.8]], 9);
CG.tabi = shoeProfile([[-7.2, 2.7, -6.0, 1.8], [-2.0, 3.9, -6.1, 1.4], [6.0, 4.35, -6.1, -1.2],
  [13.2, 3.95, -6.1, -2.6], [15.8, 2.2, -5.9, -3.6]], 9);
CG.getaWood = joinGeos([
  rbox(8.4, 1.4, 23.6, 0.35).translate(0, -6.7, 4.2),
  rbox(7.8, 1.9, 2.2, 0.2).translate(0, -8.1, -1.8),
  rbox(7.8, 1.9, 2.2, 0.2).translate(0, -8.1, 9.8),
]);
CG.getaStrap = new T.TorusGeometry(3.8, 0.58, 5, 12, Math.PI).rotateX(-0.35).translate(0, -5.8, 7.5);
CG.hand = { L: handGeo(1), R: handGeo(-1) };
CG.ears = [-1, 1].map(earGeometry);
CG.brow = browGeometry();
CG.browLeft = CG.brow.toNonIndexed().scale(-1, 1, 1); flipWinding(CG.browLeft);
CG.iris = withCharacterTones(faceLens(.723, .692, .22, 18), (x, y) => {
  const radius = Math.hypot(x / .723, y / .692);
  const angle = Math.atan2(y, x);
  const ring = T.MathUtils.smoothstep(radius, .55, 1);
  const value = 1.02 - .44 * ring + .12 * Math.sin(7 * angle) * (1 - ring);
  return [value * 1.05, value, value * .90];
});
CG.pupil = faceLens(.321, .321, .11, 10);
CG.eyeGlint = faceLens(.144, .129, .074, 6);
CG.fringe = bangsGeometry();
CG.haircuts = haircutGeometries(false);
CG.hatHaircuts = haircutGeometries(true);
CG.beards = Object.fromEntries(['mustache', 'waxed'].map(kind => [kind, beardGeometry(kind)]));
// how a character walks, fixed per character (the same for players and guests): 0 arms swinging, 1 hands in the pockets
// (trousers only), 2 hands behind the back; a free hand is needed, so a prop or clutch keeps the arms swinging
function walkStyle(o, id) {
  if (o.prop || o.propL || o.clutch) return 0;
  const k = ((id + 1) * 2654435761 >>> 0) % 20;
  return !o.dress && !o.robeLong && k < 5 ? 1 : k >= 17 ? 2 : 0;
}
const noPick = () => { };
const FITTED_HATS = new Set(['top', 'bowler', 'fedora', 'tricorn', 'boater', 'beret', 'chef', 'cap', 'beanie', 'gnawaCap', 'fez', 'cowboy', 'turban', 'kasa', 'hardhat']);
function makeChar(o, id) {
  const root = new T.Group(); const rig = new T.Group(); const hs = o.h || 1, bw = o.bw || 1; rig.scale.setScalar(RS * hs); root.add(rig);
  const B = {}; for (const b of RIG.bones) { const ob = new T.Object3D(); ob.name = b.n; ob.position.fromArray(b.pos); B[b.n] = ob; (b.p ? B[b.p] : rig).add(ob); }
  for (const s of ['Left', 'Right']) {
    const sg = s === 'Left' ? 1 : -1;
    const fin = new T.Object3D(); fin.name = s + 'Fingers'; fin.position.set(sg * 7.55, -.18, 0); B[s + 'Hand'].add(fin); B[fin.name] = fin;
    const th = new T.Object3D(); th.name = s + 'Thumb'; th.position.set(sg * 3.15, -.24, 3.35); B[s + 'Hand'].add(th); B[th.name] = th;
  }
  if (o.headProportions) B.Head.scale.fromArray(o.headProportions);
  B.Head.scale.x *= .925; B.Head.scale.y *= .975;
  const m = (geo, mm, x, y, z, parent, cast = false) => {
    const tones = !!geo.attributes.color;
    // Keep the debug/unbatched view faithful, too.
    const source = tones && window.__noBatch ? characterToneMaterial(mm) : mm;
    const mesh = new T.Mesh(geo, source);
    mesh.position.set(x, y, z);
    mesh.castShadow = cast;
    mesh.userData.eid = id;
    mesh.userData.characterTones = tones;
    parent.add(mesh);
    return mesh;
  };
  let gownStand = null, gownSit = null, gownKnee = null;
  const skin = mat(o.skin, { roughness: 0.58 }), hair = mat(o.hair, { roughness: 0.54 });
  const cloth = o.sequin ? mat(o.main, { roughness: .32, metalness: .62, emissive: o.main, emissiveIntensity: .10 })
    : mat(o.main, { roughness: o.knit ? .90 : o.tee ? .84 : o.satin ? .52 : .79, metalness: o.satin ? .06 : .015, envMapIntensity: o.satin ? .34 : .22 });
  const gold = mat(0xe2c26a, { metalness: 0.9, roughness: 0.25 });
  const silverMat = mat(0xd2d7df, { metalness: 0.85, roughness: 0.24 });
  const dark = mat(0x16161a, { roughness: 0.32, metalness: 0.18 }), pants = mat(o.pants || o.main, { roughness: 0.75 }), shirt = mat(o.shirt, { roughness: 0.6 });
  const sh = new T.Mesh(CG.shadow, blobMat); sh.position.y = 0.012; sh.renderOrder = 1; root.add(sh);
  const garment = (geo, material, name, bone, x = 0, y = 0, z = 0, cast = false) => {
    const mesh = m(geo, material, x, y, z, bone, cast);
    mesh.name = name;
    return mesh;
  };
  const sleevePart = (geo, material, name, bone) => {
    const me = garment(geo, material, name, bone); me.userData.sleeve = true; return me;
  };
  const frontStyle = o.robe ? 'robe' : o.dress ? 'bodice' : o.tee ? 'tee' : (o.knit || o.zipJacket) ? 'knit' : (o.camisa || o.vestOnly) ? 'shirt' : 'suit';
  const topOffset = o.dress ? -3 : -4;
  const topPart = (geo, material, name, x = 0, y = 0, z = 0, cast = false) => {
    const mesh = garment(geo, material, name, B.Spine, x * bw, topOffset + y, z, cast);
    mesh.scale.x = bw;
    mesh.userData.fabricTorso = true;
    return mesh;
  };
  const shoeHex = o.shoe ?? 0x16161a, shoeStyle = o.shoeStyle || (o.shorts ? 'sneaker' : '');
  for (const side of ['Left', 'Right']) {
    const upper = B[side + 'UpLeg'], knee = B[side + 'Leg'], foot = B[side + 'Foot'];
    if (o.dress) {
      if (o.gown) {
        garment(CG.ankleLeg, skin, 'Tornozelo sob vestido longo', knee);
      } else {
        const leg = garment(CG.bareLeg, skin, 'Perna contínua da coxa ao tornozelo', upper);
        leg.userData.skinLeg = true;
      }
    } else if (o.shorts) {
      garment(CG.bareShin, skin, 'Joelho, panturrilha e tornozelo', knee);
    }
    if (shoeStyle === 'geta') {
      m(CG.tabi, mat(0xf7f5ef, { roughness: .75 }), 0, 0, 0, foot);
      m(CG.getaWood, mat(0x5c3a21, { roughness: .55 }), 0, 0, 0, foot);
      m(CG.getaStrap, mat(o.sash || o.collar || 0xb8262a, { roughness: .65 }), 0, 0, 0, foot);
    } else if (shoeStyle === 'babouche') {
      m(CG.babouche, mat(shoeHex, { roughness: .48 }), 0, 0, 0, foot);
      m(CG.sole, mat(0x6e4726, { roughness: .78 }), 0, .4, 0, foot).scale.set(.92, .65, .96);
    } else if (shoeStyle === 'skate') {
      m(CG.boot, mat(shoeHex, { roughness: .42 }), 0, 0, 0, foot);
      m(CG.sole, mat(0x4a3222, { roughness: .65 }), 0, 0, 0, foot);
      m(CG.skateBlade, silverMat, 0, 0, 0, foot);
    } else if (shoeStyle === 'boot') {
      m(CG.boot, mat(shoeHex, { roughness: .52 }), 0, 0, 0, foot);
      m(CG.sole, mat(0x111115, { roughness: .82 }), 0, 0, 0, foot);
    } else if (o.dress) {
      m(CG.footArch, skin, 0, 0, 0, foot);
      const heel = mat(shoeHex, { roughness: .28, metalness: .22 });
      m(CG.heel, heel, 0, 0, 0, foot); m(CG.heelBlock, heel, 0, 0, 0, foot);
    } else if (shoeStyle === 'sneaker') {
      const snk = shoeHex === 0x1b1b1f ? 0xf2f2ee : shoeHex;
      m(CG.shoe, mat(snk, { roughness: .58 }), 0, 0, 0, foot);
      m(CG.sole, mat(0xf6f3ec, { roughness: .8 }), 0, 0, 0, foot);
      m(CG.shoeLaces, mat(0xe3ded3, { roughness: .92 }), 0, 0, 0, foot).name = 'Cadarços de algodão';
    } else {
      m(CG.shoe, mat(shoeHex, { roughness: .32, metalness: .16 }), 0, 0, 0, foot);
      m(CG.sole, mat(0x0d0d10, { roughness: .65 }), 0, 0, 0, foot);
      const cord = new T.Color(shoeHex).lerp(new T.Color(0xa18e7a), .23).getHex();
      m(CG.shoeLaces, mat(cord, { roughness: .85 }), 0, 0, 0, foot).name = 'Cadarços encerados';
    }
  }
  const topNames = { bodice: 'Corpete com pences', robe: 'Tronco do robe', tee: 'Camiseta de malha',
    knit: 'Tronco de malha', shirt: 'Camisa com carcela', suit: 'Paletó contínuo da gola à barra' };
  topPart(fabricTops[frontStyle], o.vestOnly ? shirt : cloth, topNames[frontStyle], 0, 0, 0, true);
  if (!o.dress && !o.robeLong) {
    const legs = garment(o.shorts ? fabricLegs.shorts : fabricLegs.slacks, pants,
      o.shorts ? 'Bermuda com barra dobrada' : 'Calça com vinco contínuo', B.Hips, 0, 0, 0, true);
    legs.userData.trousers = true;
  }
  const skirtKind = o.dress ? (o.gown ? 'long' : o.skirtStyle === 'flared' ? 'flared' : 'short') : o.robe && o.robeLong ? 'robe' : null;
  if (skirtKind) {
    const sHex = o.skirt || o.main;
    const skirtMat = o.sequin ? mat(sHex, { roughness: .32, metalness: .62, emissive: sHex, emissiveIntensity: .10, side: T.DoubleSide })
      : mat(sHex, { roughness: o.satin ? .52 : .79, metalness: o.satin ? .06 : .015, envMapIntensity: o.satin ? .34 : .22, side: T.DoubleSide });
    const shape = garmentSkirts[skirtKind];
    gownStand = garment(shape.standing, skirtMat, 'Saia em pé', B.Hips, 0, -2, 0, true);
    gownStand.scale.x = bw;
    gownStand.userData.skirt = true;
    gownStand.userData.skirtKind = skirtKind;
    gownSit = new T.Group(); gownSit.name = 'Caimento sentado'; gownSit.position.y = -2;
    gownSit.visible = false; B.Hips.add(gownSit);
    const seated = garment(shape.sitting, skirtMat, 'Saia acompanhando o colo', gownSit, 0, 0, 0, true);
    seated.scale.x = bw; seated.raycast = noPick;
    const kneeling = garment(shape.kneeling, skirtMat, 'Saia apoiada sobre os joelhos', B.Hips, 0, -2, 0, true);
    kneeling.scale.x = bw; kneeling.visible = false; kneeling.raycast = noPick;
    gownKnee = kneeling;
  }
  if (o.dress) {
    if (!o.robe) {
      m(CG.belt, mat(o.accent, { metalness: .48, roughness: .41 }), 0, -3, 0, B.Spine).scale.x = bw;
      if (!o.dirndl) {
        const chest = garment(CG.dressChest, skin, 'Colo com transição para os ombros', B.Spine2);
        chest.scale.x = bw;
        chest.userData.dressChest = true;
        for (const side of [-1, 1]) {
          garment(CG.strap, cloth, 'Alça acompanhando o ombro', B.Spine2, side * 8.6 * bw);
        }
      } else {
        garment(CG.neck, skin, 'Pescoço sob blusa', B.Neck);
      }
    }
    if (o.necklace === 'pearls') {
      const pearl = mat(0xffe8cb, { metalness: .14, roughness: .24 });
      garment(CG.pearls, pearl, 'Colar de pérolas', B.Spine2);
    } else if (o.necklace) {
      const silver = o.accent === 0xc9ced6;
      const jewelry = silver ? mat(0xd8e4f0, { metalness: .9, roughness: .25 }) : gold;
      garment(CG.necklace, jewelry, 'Corrente com elos alternados', B.Spine2);
      garment(CG.pendantMount, jewelry, 'Aro do pingente', B.Spine2, 0, 11.17, 9.08);
      const stone = mat(silver ? 0x8cc9e4 : 0xf0be68, { metalness: .25, roughness: .18 });
      garment(CG.pendantStone, stone, 'Pedra do pingente', B.Spine2, 0, 11.17, 9.08);
    }
  }
  const neckBand = (material, level = .16) => {
    const band = garment(CG.neckband, material, 'Viés da gola', B.Neck, 0, level, .3);
    band.rotation.x = Math.PI / 2;
    return band;
  };
  if (o.robe) {
    const collar = mat(o.collar ?? new T.Color(o.main).multiplyScalar(.55).getHex(), { roughness: .66 });
    if (o.robe === 'cross') topPart(tailoring.robeCross, collar, 'Gola transpassada');
    if (o.robe === 'cassock') {
      neckBand(cloth, 1.05).scale.set(1.04, 1.04, 1.65);
      topPart(tailoring.romanCollar, mat(0xfaf8f2, { roughness: .45 }), 'Colarinho romano');
      for (const y of [32, 25, 18, 11, 4]) topPart(CG.button, dark, 'Botão da batina', 0, y, topFront('robe', 0, y) + .42);
    } else neckBand(collar);
  } else if (o.dirndl) {
    topPart(tailoring.shirtNeck, shirt, 'Blusa sob o corpete');
    neckBand(shirt, .25);
  } else if (o.zipJacket) {
    topPart(tailoring.shirtNeck, shirt, 'Gola interna da jaqueta');
    topPart(tailoring.zipPlacket, silverMat, 'Fecho frontal da jaqueta');
    neckBand(cloth, 1.15).scale.set(1.08, 1.06, 1.85);
  } else if (o.knit || o.tee) {
    topPart(o.knit ? tailoring.knitBand : tailoring.teeBand, cloth, o.knit ? 'Barra canelada' : 'Bainha da camiseta');
    if (o.knit) neckBand(cloth, 1.3).scale.set(1.10, 1.08, 2.15);
    else neckBand(cloth).scale.set(1, 1, .78);
  } else if (o.vestOnly) {
    topPart(tailoring.shirtPoints, shirt, 'Pontas da gola da camisa');
    topPart(tailoring.shirtPlacket, shirt, 'Carcela da camisa');
    neckBand(shirt);
    topPart(tailoring.waistcoat, cloth, 'Colete de alfaiataria', 0, 0, 0, true);
    if (o.bow) topPart(CG.bow, mat(o.tie), 'Gravata-borboleta', 0, 35.67, topFront('shirt', 0, 35.67) + 1.45);
    else topPart(CG.tie, mat(o.tie, { roughness: .49 }), 'Gravata social', 0, 36.17, 10.15);
    for (const y of [17, 11, 5, -1]) topPart(CG.button, dark, 'Botão do colete', 0, y, topFront('shirt', 0, y) + .82);
  } else if (o.camisa) {
    topPart(o.openCollar ? tailoring.openNeck : tailoring.shirtNeck, skin, 'Abertura da gola da camisa');
    topPart(tailoring.shirtPoints, cloth, 'Pontas da gola da camisa');
    topPart(tailoring.shirtPlacket, cloth, 'Carcela da camisa');
    neckBand(cloth);
    for (const y of (o.openCollar ? [20, 13, 6, -.5] : [27, 20, 13, 6, -.5]))
      topPart(CG.button, shirt, 'Botão da carcela', 0, y, topFront('shirt', 0, y) + .68);
  } else if (o.chefCoat) {
    topPart(tailoring.chefPanel, cloth, 'Traspasse de dólmã');
    neckBand(cloth, 1.1).scale.set(1.05, 1.05, 1.8);
    for (const x of [-3.6, 3.6]) for (const y of [28, 20, 12, 4])
      topPart(CG.button, dark, 'Botão do dólmã', x, y, topFront('suit', x, y) + .75);
  } else if (!o.dress) {
    topPart(tailoring.shirt, o.vest ? mat(o.vest, { roughness: .56 }) : shirt, 'Peitilho sob o paletó');
    topPart(tailoring.points, shirt, 'Pontas da gola social');
    neckBand(shirt);
    const lapel = mat(new T.Color(o.main).multiplyScalar(o.main > 0xd00000 ? .87 : .69).getHex(), { roughness: .52 });
    topPart(tailoring.lapels, lapel, 'Lapelas com entalhe');
    if (!o.tails) topPart(tailoring.pocketFlaps, lapel, 'Abas dos bolsos');
    if (o.bow) topPart(CG.bow, mat(o.tie), 'Gravata-borboleta', 0, 35.67, topFront('suit', 0, 35.67) + 1.48);
    else if (!o.openCollar) topPart(tailoring.necktie, mat(o.tie, { roughness: .49 }), 'Gravata social');
    for (const y of [12.63, 5.83]) topPart(CG.button, dark, 'Botão do paletó', 0, y, topFront('suit', 0, y) + .46);
    if (o.pocket) {
      topPart(tailoring.handkerchief, mat(o.pocket), 'Lenço do bolso');
      topPart(tailoring.welt, lapel, 'Vivo do bolso');
    }
  }
  // Tailored cutaway swallowtails and open-front coats
  if (o.tails && !o.dress) {
    const tailMat = mat(o.main, { roughness: o.satin ? .42 : .72, side: T.DoubleSide });
    const tails = garment(CG.coatTails, tailMat, 'Abas traseiras do fraque', B.Hips, 0, 0, 0, true);
    tails.scale.x = bw; tails.userData.coatSkirt = true;
  }
  const hasOvercoat = !!o.coat && !o.robeLong;
  const coatMat = hasOvercoat ? mat(o.coat, { roughness: o.furCoat ? .92 : .78, side: T.DoubleSide }) : null;
  if (hasOvercoat) {
    if (o.dress) {
      topPart(CG.ladyCoatTorso, coatMat, 'Casaco feminino sob medida', 0, 0, 0, true);
      const collarMat = mat(new T.Color(o.coat).multiplyScalar(o.furCoat ? .96 : .84).getHex(), { roughness: .90, side: T.DoubleSide });
      topPart(CG.shawlCollar, collarMat, 'Gola xale felpuda', 0, 0, 0, false);
      const cSkirt = garment(CG.ladyCoatSkirt, coatMat, 'Barra do casaco feminino', B.Hips, 0, -2, 0, true);
      cSkirt.scale.x = bw; cSkirt.userData.coatSkirt = true;
    } else {
      topPart(CG.overcoatTorso, coatMat, 'Sobretudo sob medida', 0, 0, 0, true);
      const cLapel = mat(new T.Color(o.coat).multiplyScalar(.80).getHex(), { roughness: .72, side: T.DoubleSide });
      topPart(CG.overcoatLapels, cLapel, 'Lapelas do sobretudo', 0, 0, 0, false);
      const cSkirt = garment(CG.overcoatSkirt, coatMat, 'Aba aberta do sobretudo', B.Hips, 0, 0, 0, true);
      cSkirt.scale.x = bw; cSkirt.userData.coatSkirt = true;
    }
  }
  if (!o.dress || o.robe) garment(CG.neck, skin, 'Pescoço com relevo da nuca e garganta', B.Neck);
  // O centro do rosto e os pontos de encaixe dos acessórios continuam no osso Head.
  const headG = new T.Group(); headG.name = 'Estrutura do rosto';
  headG.position.set(0, 9.5, 1.5); B.Head.add(headG);
  const brows = new T.Object3D(); brows.name = 'Brows'; brows.position.copy(headG.position);
  B.Head.add(brows); B.Brows = brows;
  const lids = new T.Object3D(); lids.name = 'Lids'; lids.position.copy(headG.position); lids.position.y += 2.65;
  B.Head.add(lids); B.Lids = lids;
  const jaw = new T.Object3D(); jaw.name = 'Jaw'; jaw.position.copy(headG.position);
  B.Head.add(jaw); B.Jaw = jaw;
  const face = facialGeometry(o);
  const lipColor = o.lipC || new T.Color(o.skin).lerp(new T.Color(0x8b393b), o.dress ? .68 : .33).getHex();
  const lips = mat(lipColor, { roughness: .53 });
  const browColor = new T.Color(o.hair).multiplyScalar(.38).lerp(new T.Color(0x34241e),.26);
  const lash = mat(0x392321, { roughness: .72 });
  const catchlight = mat(0xf4ede0, { roughness: .25 });
  const irisTone = mat(o.eyeC || 0x3a2a1a, { roughness: .42 });
  const pupilTone = mat(0x18120e, { roughness: .26 });
  m(face.skin, skin, 0, 0, 0, headG, true).name = 'Rosto e crânio';
  m(face.whites, mat(0xb9b2a9, {roughness:.49}), 0,0,0,headG).name = 'Escleras';
  m(face.mouth, mat(0x351517, { roughness: .85 }), 0,0,0,headG).name = 'Interior da boca';
  m(face.lips, lips, 0,0,0,headG).name = 'Lábios articulados';
  for (const s of [-1,1]) {
    const eyeB = new T.Object3D(); eyeB.name = s < 0 ? 'EyeR' : 'EyeL';
    eyeB.position.set(s*3.70, 10.72, 1.5 + 8.39); B.Head.add(eyeB); B[eyeB.name] = eyeB;
    m(CG.ears[s<0 ? 0 : 1], skin, s*9.29, -.94, 1.45, headG).name = 'Orelha com hélice e trago';
    m(CG.iris, irisTone, 0, .015, 1.32, eyeB).scale.set(.88,.74,.88);
    m(CG.pupil, pupilTone, 0, .015, 1.48, eyeB).scale.set(.87,.87,.80);
    m(CG.eyeGlint, catchlight, -.13, .18, 1.55, eyeB).scale.setScalar(.67);
    m(face.lashes,lash,0,0,0,headG).scale.x = -s;
    const brow = m(s<0 ? CG.browLeft : CG.brow, mat(browColor.getHex(),{roughness:.75}), 0, 3.03, 0, brows);
    brow.name = 'Sobrancelha';
    brow.rotation.z = s * (o.browT || 0) * .32;
    brow.scale.y = (o.browW || 1) * (o.dress ? .82 : 1);
    if (o.earring) m(CG.earring, gold, s*9.46, -4.02, 1.29, headG);
  }
  if (o.sunglasses) {
    const lm = mat(0x0f0f14, { roughness: 0.15, metalness: 0.6 });
    const frame = mat(0x252631, { roughness: .31, metalness: .47 });
    const hinge = mat(0xa59376, { roughness: .28, metalness: .78 });
    for (const [i, side] of [-1, 1].entries()) {
      garment(CG.lens, lm, 'Lente escura', headG, side * 3.9, 1.3, 11.6);
      garment(CG.temples[i], frame, 'Haste curva dos óculos', headG, 0, 1.5, 0);
      garment(CG.hinge, hinge, 'Dobradiça dos óculos', headG, side * 6.10, 1.52, 11.39);
    }
    garment(CG.bridge, frame, 'Ponte arqueada dos óculos', headG, 0, 1.51, 11.5);
  }
  const hairPool = FITTED_HATS.has(o.hat) ? CG.hatHaircuts : CG.haircuts;
  const haircut = hairPool[o.hairStyle] || hairPool.short;
  m(haircut, mat(o.hair, { roughness: .63, envMapIntensity: .24 }), 0, 0, 0, headG).name = 'Cabelo · ' + (o.hairStyle || 'short');
  if (o.bangs && !FITTED_HATS.has(o.hat)) m(CG.fringe, hair, 0, 0, 0, headG).name = 'Franja com mechas';
  const bs = o.beardStyle ?? (o.beard ? 'full' : '');
  if (bs === 'full' || bs === 'goatee') {
    m(fittedBeard(face,bs), hair, 0,0,0,headG).name = 'Barba · ' + bs;
    m(CG.beards.mustache, hair, 0,0,0,headG).name = 'Bigode esculpido';
  } else if (CG.beards[bs]) m(CG.beards[bs], hair, 0,0,0,headG).name = 'Bigode · ' + bs;
  // O mesmo tubo envolve ombro, cotovelo e antebraço nas mangas cobertas.
  let glass = null, clutch = null;
  for (const s of ['Left', 'Right']) {
    const k = s[0], arm = B[s + 'Arm'], fore = B[s + 'ForeArm'];
    const sleeve = hasOvercoat ? (o.dress ? 'furCoat' : 'coat')
      : o.robe ? (o.fittedSleeves ? 'fitted' : 'bell')
      : o.dress ? (o.dirndl ? 'puff' : null)
      : (o.camisa || o.vestOnly) ? 'rolled' : o.tee ? 'tee' : (o.knit || o.zipJacket) ? 'knit' : 'suit';
    if (sleeve) {
      const style = { suit: 'Manga do paletó', coat: 'Manga do sobretudo', furCoat: 'Manga com punho de pele',
        rolled: 'Manga dobrada da camisa', tee: 'Manga curta com bainha', puff: 'Manga bufante',
        knit: 'Manga de malha com punho', bell: 'Manga larga com retorno', fitted: 'Manga ajustada do robe' };
      const slvMat = hasOvercoat ? coatMat : o.dirndl ? shirt : o.vestOnly ? shirt : cloth;
      sleevePart(fabricSleeves[sleeve][k], slvMat, style[sleeve], arm);
      if (sleeve === 'suit' || sleeve === 'coat') sleevePart(CG.shirtCuff[k], shirt, 'Punho da camisa sob o paletó', arm);
    }
    const handTint = o.gloves ? mat(o.gloves, { roughness: .62 }) : skin;
    if (!sleeve || sleeve === 'tee' || sleeve === 'puff') {
      const hasOpera = o.dress && !o.robe && o.gloves;
      sleevePart((hasOpera ? CG.upperArm : CG.bareArm)[k], skin, 'Braço contínuo do ombro ao punho', arm);
      if (hasOpera) sleevePart(fabricSleeves.opera[k], handTint, 'Luva longa de ópera', arm);
    } else if (sleeve === 'rolled') {
      garment(CG.bareFore[k], skin, 'Antebraço com cotovelo sob o punho dobrado', fore);
    }
    const handBone = B[s + 'Hand'], hand = CG.hand[k];
    const shell = m(hand.shell, handTint, 0, 0, 0, handBone);
    shell.name = 'Mão com dedos e palma'; shell.userData.handMesh = true;
    if (!o.gloves) {
      const tint = new T.Color(o.skin).lerp(new T.Color(0xf5c2ab), o.dress ? .31 : .20);
      const nails = m(hand.nails, mat(tint.getHex(), { roughness: .48 }), 0, 0, 0, handBone);
      nails.name = 'Cinco unhas da mão'; nails.userData.handMesh = true;
    }
    if (s === 'Left' && o.watch && !hasOvercoat) {
      const forearm = B.LeftForeArm;
      const strap = mat(o.watch === 'gold' ? 0x49301e : 0x17181e, { roughness: 0.57 });
      const metal = o.watch === 'gold' ? gold : mat(0xd0d4da, { metalness: 0.87, roughness: 0.29 });
      m(CG.watchBand, strap, 25.2, 0, 0, forearm).rotation.y = Math.PI / 2;
      m(CG.watchCase, metal, 25.2, 4.75, 0, forearm);
      m(CG.watchDial, mat(0x222b3a, { roughness: 0.33 }), 25.2, 5.41, 0, forearm);
      m(CG.watchHand, metal, 25.2, 5.51, 0, forearm).rotation.y = -0.85;
      m(CG.watchHand, metal, 25.2, 5.51, 0, forearm).rotation.y = 1.75;
    }
    if (o.bracelet && ((o.bracelet === 'L') === (s === 'Left')) && !hasOvercoat) {
      const forearm = B[s + 'ForeArm'], x = s === 'Left' ? 24.5 : -24.5;
      m(CG.bracelet, gold, x, 0, 0, forearm).rotation.y = Math.PI / 2;
      m(CG.braceletClasp, gold, x, 4.43, 0, forearm);
    }
    if (s === 'Right' && o.glass) {
      glass = new T.Group();
      glass.name = 'Taça';
      glass.position.set(-7, -2, 3); B.RightHand.add(glass);
      const kind = o.glass === 'wine' || o.glass === 'coupe' ? o.glass : 'tumbler';
      const drink = mat(o.drink, { emissive: o.drink, emissiveIntensity: 0.18, roughness: 0.25 });
      const shellG = m(CG.drinkGlass[kind], charGlass, 0, 0, 0, glass);
      shellG.castShadow = false;
      m(CG.drinkFill[kind], drink, 0, 0, 0, glass);
    }
    if (s === 'Left' && o.clutch) {
      const leather = mat(o.accent, { metalness: 0.35, roughness: 0.44 });
      clutch = m(CG.clutch, leather, 8, -3, 3, B.LeftHand);
      m(CG.clutchFlap, leather, 1.6, 0.04, 0, clutch);
      m(CG.clutchClasp, gold, 1.86, -1.1, 0, clutch);
    }
  }
  const phoneCase = mat(0x20252c, { roughness: 0.31, metalness: 0.48 });
  const phone = m(CG.phone, phoneCase, -5, -1, 4.5, B.RightHand);
  phone.name = 'Celular';
  phone.visible = false;
  m(CG.phoneScreen, glow(0x9edefb, 0.92), 0, 0, 0.29, phone);
  m(CG.phoneSpeaker, phoneCase, 0, 1.91, 0.37, phone);
  m(CG.phoneCamera, mat(0x081622, { roughness: 0.17, metalness: 0.66 }), -0.72, 1.82, -0.32, phone);
  if (o.prop === 'can') {
    const enamel = mat(0x7d9260, { metalness: 0.43, roughness: 0.36 });
    const edge = mat(0x485c3a, { metalness: 0.53, roughness: 0.33 });
    const can = m(CG.canBody, enamel, -7, -9, 2, B.RightHand);
    can.name = 'Regador';
    const spout = m(CG.canSpout, enamel, 7, 3, 0, can);
    spout.rotation.z = -1;
    m(CG.canRose, edge, 0, 6.63, 0, spout);
    m(CG.canHandle, edge, -4.4, 1, 0, can).rotation.z = Math.PI / 2;
  }
  let sax = null;
  if (o.prop === 'sax') {
    const brass = mat(0xd9a441, { metalness: 0.87, roughness: 0.27 });
    sax = new T.Group();
    sax.name = 'Saxofone';
    sax.position.set(-2.0, -2.5, 17.0); sax.rotation.set(0.12, 0, -0.14); B.Spine2.add(sax);
    const sAdd = (geo, mt, x, y, z) => { const it = m(geo, mt, x, y, z, sax); it.userData.rigid = true; return it; };
    sAdd(CG.saxBody, brass, 0, 0, 0);
    sAdd(CG.saxBow, brass, 0, 0, 0);
    sAdd(CG.saxBell, brass, 0, -15.2, 7.17).rotation.x = 0.55;
    sAdd(CG.saxNeck, brass, 0, 0, 0);
    sAdd(CG.saxMouthpiece, mat(0x202026, { roughness: 0.39 }), 0, 0, 0);
    const pearl = mat(0xf6f1e8, { metalness: 0.21, roughness: 0.26 });
    for (let i = 0; i < 6; i++) sAdd(CG.saxKey, pearl, 1.41 + i * 0.107, 10 - i * 3.5, 1.35);
  }
  if (o.prop === 'brush') {
    const brush = m(CG.brushHandle, walnut, -7, -1, 4, B.RightHand);
    brush.name = 'Pincel';
    brush.rotation.x = Math.PI / 2;
    m(CG.brushFerrule, mat(0x9ca2ab, { metalness: 0.86, roughness: 0.31 }), 0, 6.06, 0, brush);
    m(CG.brushBristle, mat(0x9d4532, { roughness: 0.84 }), 0, 7.89, 0, brush);
    const palette = m(CG.palette, mat(0xc8a977, { roughness: 0.77 }), 9, -2, 2, B.LeftHand);
    palette.name = 'Paleta';
    const colors = [0xc8322f, 0x2e5fa8, 0xe9c33b, 0x3f8a3a, 0xf6f1e8];
    const spots = [[-5.35, -2.8], [-5.94, 0.45], [-4.52, 3.42], [-1.48, 4.68], [1.33, 4.18]];
    spots.forEach(([x, z], i) => m(CG.paint, mat(colors[i], { roughness: 0.69 }), x, 0.35, z, palette));
  }
  root.userData.tailoredCoat = true;
  if (window.MIRA_VESTIR) { try { MIRA_VESTIR(T, o, B, m, mat, glow, headG, root); } catch (e) { console.warn('vestir', e); } }
  const vestir = root.userData.vestir || { upright: [], instruments: {} };
  if (sax) vestir.instruments.sax = sax;
  const keepNodes = [glass, clutch, phone, sh, gownStand, gownSit, gownKnee,
    vestir.instruments.accordion, ...vestir.upright.map(u => u.node)];
  batchChar(root, B, keepNodes);
  root.userData = {
    parts: B, rig, bones: B, id, ph: Math.random() * 10, glass, clutch, phone,
    oud: vestir.instruments.oud || null, instruments: vestir.instruments, upright: vestir.upright,
    prop: o.prop || null, propL: o.propL || null, hasCamera: o.prop === 'camera', mime: !!o.mime,
    hasWatch: !!o.watch && !hasOvercoat, hasGlasses: !!(o.sunglasses || o.glasses), hasNecklace: !!o.necklace, dress: !!o.dress,
    gownStand, gownSit, gownKnee, skirtPose: 'standing', tray: o.prop === 'tray',
    hs, walk: walkStyle(o, id), x: 0, z: 0, rot: 0, init: false, shadow: sh,
    clip: 'idle', ct: Math.random() * 3, prev: null, blend: 1, ovr: {},
    ry: 0, rx: 0, instBlend: 0, hipsY: 103
  };
  return root;
}
const CLIP_PP = { samba: true };
const Q_IDENT = new T.Quaternion();
// desired overrides per anim: bone -> local rotation (rest frames are the world axes: arms along ±x, legs -y, face +z)
const SIT_LEGS = () => [['LeftUpLeg', E(-1.5, 0, 0.08)], ['RightUpLeg', E(-1.5, 0, -0.08)], ['LeftLeg', E(1.5, 0, 0)], ['RightLeg', E(1.5, 0, 0)], ['LeftFoot', E(0.05, 0, 0)], ['RightFoot', E(0.05, 0, 0)]];
const CLAV = (s, swing, out) => {
  const L = s === 'Left' ? 1 : -1;
  const lift = Math.max(0, (out - 0.45) * 0.14 + Math.max(0, swing - 0.65) * 0.08);
  const prot = Math.max(0, (swing - 0.35) * 0.11);
  return [s + 'Shoulder', E(0, -L * prot, L * lift)];
};
// like ARM, with the upper arm twisted (positive turns the bend in towards the body)
const ARM2 = (s, swing, out, bend, tw) => { const L = s === 'Left' ? 1 : -1; return [CLAV(s, swing, out), [s + 'Arm', E(-swing, L * tw, -L * (Math.PI / 2 - out))], [s + 'ForeArm', E(0, -L * bend, 0)]]; };
const ARM = (s, swing, out, bend) => { const L = s === 'Left' ? 1 : -1; return [CLAV(s, swing, out), [s + 'Arm', E(-swing, 0, -L * (Math.PI / 2 - out))], [s + 'ForeArm', E(0, -L * bend, 0)]]; };
const HAND_CURL = (s, curl, th = curl * 0.72) => {
  const L = s === 'Left' ? 1 : -1;
  return [[s + 'Fingers', E(0, 0, -L * curl)], [s + 'Thumb', E(th, L * Math.max(0, th) * 0.38, 0)]];
};
// a waiter carries the tray up at chest height, palm under it, whenever the right hand is free
const TRAY_HOLD = new Set([0, 1, 4, 6, 10, 22, 23, 24, 25]);
const PROP_IDLE = new Set([0, 4, 22, 25]);
function overridesFor(anim, u, t) {
  let o = overridesFor0(anim, u, t);
  if (anim === 5) return o;
  const clearArm = s => { const a = s + 'Arm', f = s + 'ForeArm', c = s + 'Shoulder'; o = o.filter(([b]) => b !== a && b !== f && b !== c); };
  if (u.tray && TRAY_HOLD.has(anim)) {
    clearArm('Right');
    o.push(...ARM('Right', 0.32, 0.30, 1.55), ['RightHand', E(-1.28, 0, -0.16)], ...HAND_CURL('Right', 0.14, 0.12));
  } else if (u.prop === 'umbrella' && TRAY_HOLD.has(anim)) {
    clearArm('Right');
    o.push(...ARM('Right', 0.52, 0.22, 1.48), ...HAND_CURL('Right', 0.74, 0.60));
  } else if ((u.prop === 'lantern' || u.prop === 'teapot') && (PROP_IDLE.has(anim) || anim === 1)) {
    clearArm('Right');
    o.push(...ARM('Right', 0.40, 0.18, u.prop === 'teapot' ? 1.22 : 0.96), ...HAND_CURL('Right', 0.72, 0.58));
  } else if ((u.prop === 'cane' || u.prop === 'pole' || u.prop === 'oar' || u.prop === 'broom') && PROP_IDLE.has(anim)) {
    clearArm('Right');
    o.push(...ARM('Right', 0.22, 0.14, 0.38), ...HAND_CURL('Right', 0.72, 0.58));
  } else if ((u.prop === 'clipboard' || u.prop === 'tablet' || u.prop === 'book' || u.prop === 'map') && (anim === 0 || anim === 22)) {
    clearArm('Right');
    o.push(...ARM('Right', 0.58, 0.18, 1.46), ['RightHand', E(-0.35, 0, 0)], ...HAND_CURL('Right', 0.62, 0.50));
  } else if (u.prop === 'fan' && (anim === 0 || anim === 4 || anim === 25)) {
    clearArm('Right');
    o.push(...ARM('Right', 0.60, 0.20, 1.62 + Math.sin(t * 3.4 + u.ph) * 0.12), ...HAND_CURL('Right', 0.68, 0.54));
  } else if (u.prop === 'bouquet' && PROP_IDLE.has(anim)) {
    clearArm('Right');
    o.push(...ARM('Right', 0.48, 0.14, 1.45), ...HAND_CURL('Right', 0.68, 0.54));
  }
  const has = new Set(o.map(([b]) => b));
  if (!has.has('RightFingers')) {
    const holdR = (u.prop && anim !== 9 && anim !== 11 && anim !== 15) || (u.glass && anim !== 18 && anim !== 15 && anim !== 21);
    o.push(...HAND_CURL('Right', holdR ? (u.glass ? 1.04 : .70) : 0.22 + Math.sin(t * 1.3 + u.ph) * 0.05));
  }
  if (!has.has('LeftFingers')) {
    const holdL = (u.propL || u.clutch || u.prop === 'brush') && anim !== 9 && anim !== 11 && anim !== 15;
    o.push(...HAND_CURL('Left', holdL ? 0.68 : 0.22 + Math.cos(t * 1.1 + u.ph) * 0.05));
  }
  return o;
}
function overridesFor0(anim, u, t) {
  const o = [];
  const s0 = Math.max(0, Math.sin((t + u.ph) * 0.35) - 0.94) / 0.06, sip = s0 * s0 * (3 - 2 * s0);
  if (anim === 5) return o;
  if (anim === 1) {
    // each character has their own way of walking: free arms, hands in the pockets, or hands behind the back
    if (u.walk === 1) { o.push(...ARM('Left', -0.12, 0.2, 0.55)); if (!u.glass) o.push(...ARM('Right', -0.12, 0.2, 0.55)); }
    else if (u.walk === 2) { o.push(...ARM2('Left', -0.35, 0.12, 1.5, -2.2)); if (!u.glass) o.push(...ARM2('Right', -0.35, 0.12, 1.5, -2.2)); o.push(['Head', E(0.05, Math.sin((t + u.ph) * 0.6) * 0.2, 0)]); }
    if (u.glass) o.push(...ARM('Right', 0.25, 0.08, 1.55));
    return o;
  }
  if (anim === 2) {
    // discreet waist-level touch: upright posture, casual glance around, gentle one-hand micro-reach while the other stays natural
    const ph = t + u.ph, env = 0.5 - 0.5 * Math.cos(Math.min(1, ph % 2.9 / 1.45) * Math.PI);
    const fine = Math.sin(ph * 2.6) * 0.035 + Math.sin(ph * 4.3) * 0.015;
    const look = Math.sin(ph * 0.72) * 0.22 + Math.sin(ph * 1.65) * 0.07;
    o.push(['Spine', E(0.04, look * 0.12, 0.018)], ['Spine1', E(0.08 + env * 0.04, -look * 0.08, 0)],
      ['Head', E(0.14 + env * 0.06, look, 0.03 * Math.sin(ph * 0.9))]);
    if (u.glass) {
      // right hand casually holds the drink at chest/waist; left hand slips forward subtly
      o.push(...ARM('Right', 0.44 + sip * 0.5, 0.12, 1.58 + sip * 0.25),
        ...ARM2('Left', 0.52 + env * 0.22 + fine, 0.14, 1.18 - env * 0.14, -0.18),
        ['LeftHand', E(0.22, 0, 0.08)], ...HAND_CURL('Left', 0.34 + fine * 2, 0.26));
    } else {
      o.push(...ARM2('Right', 0.54 + env * 0.22 + fine, 0.13, 1.22 - env * 0.16, -0.20),
        ['RightHand', E(0.24, 0, -0.08)], ...HAND_CURL('Right', 0.36 + fine * 2, 0.28),
        ...ARM('Left', 0.26 + Math.sin(ph * 0.8) * 0.04, 0.13, 0.62));
    }
    return o;
  }
  if (anim === 3) return o;
  if (anim === 6) {
    if (u.prop && u.prop !== 'shaker') {
      // static cast with props (whistle, teapot, book) or alpine singer keep a expressive chest-high gesture
      const w = Math.sin((t + u.ph) * 1.8) * 0.06;
      o.push(...ARM('Right', 1.45 + w, 0.22, 1.48), ['Head', E(-0.08, Math.sin((t + u.ph) * 0.6) * 0.16, 0)], ...HAND_CURL('Right', 0.68, 0.55));
      return o;
    }
    // subtle social toast / bar drink interaction at chest-to-chin height — indistinguishable from a casual sip or bar order
    const ph = t + u.ph, lift = 0.5 + 0.5 * Math.sin(ph * 1.35);
    o.push(['Spine1', E(0.04, 0, 0)],
      ...ARM2('Right', 0.68 + lift * 0.28, 0.14, 1.56 + lift * 0.18, -0.22),
      ...ARM('Left', 0.28, 0.14, 0.78),
      ['Head', E(0.04 - lift * 0.12, Math.sin(ph * 0.65) * 0.18, 0)],
      ...HAND_CURL('Right', 0.66, 0.52));
    return o;
  }
  if (anim === 7 || anim === 9) {
    o.push(...SIT_LEGS());
    if (anim === 9) {
      o.push(...ARM('Left', 0.98 + Math.sin(t * 5.2) * 0.05, 0.22, 1.32 + Math.cos(t * 4.3) * 0.06),
        ...ARM('Right', 0.98 + Math.cos(t * 4.8) * 0.05, 0.22, 1.32 + Math.sin(t * 3.9) * 0.06),
        ['LeftHand', E(1.35, 0, 0.14 + Math.sin(t * 8.5) * 0.08)], ['RightHand', E(1.35, 0, -0.14 + Math.cos(t * 7.8) * 0.08)],
        ...HAND_CURL('Left', 0.34 + Math.sin(t * 11.2) * 0.22, 0.24), ...HAND_CURL('Right', 0.34 + Math.cos(t * 10.4) * 0.22, 0.24),
        ['Head', E(0.24, Math.sin(t * 1.1) * 0.12, Math.sin(t * 1.7) * 0.04)], ['Spine1', E(0.12, 0, Math.sin(t * 1.4) * 0.04)]);
    } else {
      o.push(...ARM('Left', 0.55, 0.12, 1.1), ...(u.glass ? ARM('Right', 0.5 + sip * 0.9, 0.1, 1.6 + sip * 0.5) : ARM('Right', 0.55, 0.12, 1.1)), ['Head', E(sip * -0.12, Math.sin(t * 0.5 + u.ph) * 0.35, 0)]);
    }
    return o;
  }
  if (anim === 8) { o.push(...ARM('Left', 0.1, 0.25, 0.4), ...ARM('Right', 0.1, 0.25, 0.4), ['Head', E(-0.3, 0, 0)], ['LeftUpLeg', E(-0.15, 0, 0.05)], ['RightUpLeg', E(-0.15, 0, -0.05)], ['LeftLeg', E(0.15, 0, 0)], ['RightLeg', E(0.15, 0, 0)]); return o; }
  if (anim === 11) { // yoga: tree pose, warrior arms, then hands together, each held a few seconds
    const ph = Math.floor((t + u.ph) / 7) % 3;
    if (ph === 0) o.push(...ARM('Left', 0.1, 2.85, 0.2), ...ARM('Right', 0.1, 2.85, 0.2), ['RightUpLeg', E(-0.5, 0, -1.1)], ['RightLeg', E(2.0, 0, 0)], ['Head', E(-0.15, 0, 0)]);
    else if (ph === 1) o.push(...ARM('Left', 0.0, Math.PI / 2, 0.05), ...ARM('Right', 0.0, Math.PI / 2, 0.05), ['LeftUpLeg', E(-0.7, 0, 0.15)], ['LeftLeg', E(0.9, 0, 0)], ['RightUpLeg', E(0.45, 0, -0.1)], ['Head', E(0, -0.5, 0)]);
    else o.push(...ARM('Left', 0.72, 0.06, 2.26), ...ARM('Right', 0.72, 0.06, 2.26), ['Head', E(0.22, 0, 0)]);
    o.push(...HAND_CURL('Left', -0.22, -0.14), ...HAND_CURL('Right', -0.22, -0.14));
    return o;
  }
  if (anim === 12) {
    const c = Math.max(0, Math.sin((t + u.ph) * 1.5));
    o.push(...SIT_LEGS(), ...ARM('Left', 0.95, 0.15, 1.3), ...ARM('Right', 0.95 + c * 0.42, 0.15, 1.25 - c * 0.28),
      ['LeftHand', E(1.15, 0, 0.1)], ['RightHand', E(1.15, 0, -0.1)],
      ...HAND_CURL('Left', 0.36 + Math.sin(t * 9.2 + u.ph) * 0.16, 0.28), ...HAND_CURL('Right', 0.36 + Math.cos(t * 8.4 + u.ph) * 0.16, 0.28),
      ['Head', E(0.28, Math.sin(t * 0.7 + u.ph) * 0.2, 0)], ['Spine1', E(0.12, 0, 0)]);
    return o;
  }
  if (anim === 13) {
    if (u.prop === 'flute') {
      o.push(...ARM2('Left', 1.28, 0.25, 2.05, -0.55), ...ARM2('Right', 1.15, 0.48, 1.65, -0.25),
        ['Head', E(0.06, -0.18, 0.06 + Math.sin(t * 2.4 + u.ph) * 0.05)], ['Spine1', E(0.06, 0, Math.sin(t * 2.1 + u.ph) * 0.06)]);
    } else if (u.prop === 'tambourine') {
      const b = Math.sin(t * 7.5 + u.ph) * 0.18;
      o.push(...ARM('Right', 1.05 + b, 0.28, 1.45 - b), ...ARM('Left', 0.98 - b, 0.22, 1.55 + b),
        ['Spine1', E(0.08, 0, Math.sin(t * 3.75 + u.ph) * 0.08)], ['Head', E(0.12, Math.sin(t * 3.75 + u.ph) * 0.12, 0)]);
    } else if (u.prop === 'baton') {
      const b = Math.sin(t * 3.6 + u.ph), b2 = Math.cos(t * 1.8 + u.ph);
      o.push(...ARM('Right', 1.22 + b * 0.28, 0.35 + b2 * 0.22, 1.15 - b * 0.25), ...ARM('Left', 0.95 - b * 0.18, 0.32, 1.35),
        ['Spine1', E(0.06, b2 * 0.08, 0)], ['Head', E(0.08, b2 * 0.16, 0)]);
    } else if (u.prop === 'mic') {
      o.push(...ARM2('Right', 1.25, 0.18, 2.12, -0.35), ...ARM('Left', 0.55 + Math.sin(t * 2.2 + u.ph) * 0.25, 0.35, 1.05),
        ['Head', E(-0.08, Math.sin(t * 1.5 + u.ph) * 0.15, 0)], ['Spine1', E(0.05, 0, Math.sin(t * 2.1 + u.ph) * 0.06)]);
    } else {
      o.push(['Spine1', E(0.10, 0, Math.sin(t * 2.1 + u.ph) * 0.07)], ['Head', E(0.16, 0, Math.sin(t * 2.1 + u.ph) * 0.05)], ...ARM('Right', 0.85, 0.2, 1.7), ...ARM('Left', 0.7, 0.15, 2.0));
    }
    return o;
  }
  if (anim === 14) {
    if (u.prop === 'brush' || u.prop === 'baton' || u.prop === 'mic' || u.prop === 'cane') {
      o.push(...ARM('Right', 1.35 + Math.sin(t * 2.2) * 0.12, 0.25, 0.45 + Math.sin(t * 3.1) * 0.18), ...ARM('Left', 0.6, 0.5, 1.6), ['Head', E(0.05, 0.25 + Math.sin(t * 0.6) * 0.1, 0)]);
      return o;
    }
    // discreet close-in marking/sticking: elbow tucked close to ribs, subtle wrist motion
    const ph = t + u.ph, st = Math.sin(ph * 2.4) * 0.045, st2 = Math.cos(ph * 3.3) * 0.035;
    o.push(['Spine1', E(0.07, 0.04, 0)], ['Head', E(0.13, Math.sin(ph * 0.68) * 0.18, 0)]);
    if (u.glass) {
      o.push(...ARM('Right', 0.44, 0.11, 1.58),
        ...ARM2('Left', 0.70 + st, 0.14, 1.30 + st2, -0.24),
        ['LeftHand', E(0.15, 0, 0.08 + st)], ...HAND_CURL('Left', 0.48, 0.40));
    } else {
      o.push(...ARM2('Right', 0.72 + st, 0.14, 1.32 + st2, -0.24),
        ['RightHand', E(0.15, 0, -0.08 + st)], ...HAND_CURL('Right', 0.48, 0.40),
        ...ARM('Left', 0.30, 0.13, 0.80));
    }
    return o;
  }
  if (anim === 15) { o.push(...SIT_LEGS(), ...ARM('Left', -0.4, 1.0, 0.5), ...ARM('Right', -0.4, 1.0, 0.5), ['Head', E(-0.25, Math.sin(t * 0.4 + u.ph) * 0.3, 0)], ...HAND_CURL('Left', 0.12, 0.1), ...HAND_CURL('Right', 0.12, 0.1)); return o; }
  if (anim === 16 && u.seatHy !== undefined) {
    o.push(...SIT_LEGS(), ...ARM('Left', 0.32, 0.24, 1.18), ...ARM('Right', 0.46, 0.20, 1.26),
      ['Head', E(0.18, Math.sin(t * .51 + u.ph) * .24, 0.04)]);
    return o;
  }
  if (anim === 16) { o.push(...ARM('Left', 0.6, 0.1, 2.1), ...ARM('Right', 0.6, 0.1, 2.1), ['Head', E(-0.2, 0, 0)], ['LeftUpLeg', E(-0.85, 0, 0.12)], ['RightUpLeg', E(-0.85, 0, -0.12)], ['LeftLeg', E(1.15, 0, 0)], ['RightLeg', E(1.15, 0, 0)]); return o; }
  if (anim === 17) {
    const mv = Math.max(0, Math.sin((t + u.ph) * 0.55) - 0.75) * 4;
    o.push(...SIT_LEGS(), ...ARM('Right', 1.15 + mv * 0.12, 0.15, 2.38 - mv * 1.15), ...ARM('Left', 0.6, 0.12, 1.2),
      ...HAND_CURL('Right', 0.52, 0.45), ['Head', E(0.3, Math.sin(t * 0.5 + u.ph) * 0.15, 0.12 * (1 - mv))], ['Spine1', E(0.2 + mv * 0.06, 0, 0)]);
    return o;
  }
  if (anim === 18) {
    if (u.hasCamera || u.prop === 'binoculars') {
      o.push(...ARM2('Right', 1.34, 0.22, 2.04, -0.45), ...ARM2('Left', 1.24, 0.18, 1.94, -0.52),
        ['Head', E(0.04, Math.sin(t * 0.7 + u.ph) * 0.14, 0)], ...HAND_CURL('Right', 0.68, 0.52), ...HAND_CURL('Left', 0.62, 0.48));
    } else {
      // casual chest-level phone check/snap instead of a theatrical arm-in-the-air salute
      const ph = t + u.ph, tilt = Math.sin(ph * 1.1) * 0.035;
      o.push(['Spine1', E(0.06, 0, 0)],
        ...ARM2('Right', 0.68 + tilt, 0.14, 1.54, -0.26),
        ['RightHand', E(0.32, -0.22, -0.08)],
        ['Head', E(0.20, Math.sin(ph * 0.55) * 0.15, 0.04)],
        ...HAND_CURL('Right', 0.58, 0.44));
      if (u.glass) o.push(...ARM('Left', 0.45, 0.12, 1.55));
      else o.push(...ARM('Left', 0.26, 0.12, 0.66));
    }
    return o;
  }
  if (anim === 19) {
    if (u.prop === 'can') {
      const w = 0.5 + Math.sin(t * 0.8) * 0.25;
      o.push(...ARM('Right', 0.7, 0.35, 0.9 + w * 0.3), ...ARM('Left', 0.3, 0.2, 0.6), ['Spine1', E(0.25, 0, 0)], ['Head', E(0.3, 0, 0)]);
      return o;
    }
    // subtle low pour/tend close to the body
    const ph = t + u.ph, w = Math.sin(ph * 1.1) * 0.05;
    o.push(['Spine1', E(0.11, 0, 0)], ['Head', E(0.18, Math.sin(ph * 0.6) * 0.16, 0)]);
    if (u.glass) {
      o.push(...ARM('Right', 0.46, 0.12, 1.56),
        ...ARM2('Left', 0.56 + w, 0.16, 1.12 + w, -0.18), ...HAND_CURL('Left', 0.46, 0.36));
    } else {
      o.push(...ARM2('Right', 0.58 + w, 0.16, 1.14 + w, -0.18), ...HAND_CURL('Right', 0.46, 0.36),
        ...ARM('Left', 0.26, 0.14, 0.65));
    }
    return o;
  }
  if (anim === 20) { const pl = Math.max(0, Math.sin((t + u.ph) * 2)); o.push(...ARM('Right', 1.15 + pl * 0.5, 0.15, 1.0), ...ARM('Left', 0.9, 0.1, 1.1), ['Head', E(0.1, 0, 0)]); return o; }
  if (anim === 21) { // subtle waist-hinge & light knee flex (adjusting a shoe/hem or dropping something low) — casual and clean on all outfits
    const ph = t + u.ph, r = Math.sin(ph * 1.6) * 0.045;
    o.push(['Spine', E(0.30, 0, 0)], ['Spine1', E(0.24, 0, 0)], ['Head', E(0.14, Math.sin(ph * 0.8) * 0.24, 0)],
      ['LeftUpLeg', E(-0.42, 0, 0.05)], ['LeftLeg', E(0.72, 0, 0)], ['LeftFoot', E(-0.28, 0, 0)],
      ['RightUpLeg', E(-0.34, 0, -0.05)], ['RightLeg', E(0.64, 0, 0)], ['RightFoot', E(-0.28, 0, 0)],
      ...ARM2('Right', 0.68 + r, 0.11, 0.42 + r, -0.12), ...ARM('Left', 0.42, 0.15, 0.98));
    return o;
  }
  if (anim === 22) { // hands clasped behind the back, looking at the view or a painting
    o.push(...ARM2('Left', -0.35, 0.12, 1.5, -2.2), ...(u.glass ? ARM('Right', 0.45 + sip * 0.95, 0.12, 1.6 + sip * 0.45) : ARM2('Right', -0.35, 0.12, 1.5, -2.2)), ['Head', E(-0.08 + sip * -0.12, Math.sin((t + u.ph) * 0.3) * 0.3, 0)]); return o;
  }
  if (anim === 23) { // arms folded across the chest, weight on one leg
    o.push(...ARM2('Left', 0.42, 0.24, 1.84, -0.62), ...ARM2('Right', 0.36, 0.22, 1.88, -0.65),
      ...HAND_CURL('Left', 0.32, 0.20), ...HAND_CURL('Right', 0.32, 0.20),
      ['Spine', E(0, 0, 0.035)], ['Head', E(0.05, Math.sin((t + u.ph) * 0.4) * 0.25, 0)]);
    return o;
  }
  if (anim === 24) { // rubbing the hands together against the cold
    const w = Math.sin((t + u.ph) * 7) * 0.08;
    o.push(...ARM2('Left', 0.7 + w, 0.1, 1.42, -0.22), ...ARM2('Right', 0.7 - w, 0.1, 1.42, -0.22),
      ['LeftHand', E(0, 0, 0.10)], ['RightHand', E(0, 0, -0.10)],
      ...HAND_CURL('Left', 0.06, 0.08), ...HAND_CURL('Right', 0.06, 0.08),
      ['Head', E(0.18, 0, 0)], ['Spine1', E(0.08, 0, 0)]);
    return o;
  }
  if (anim === 25) { // a small bow now and then while talking
    const bw = Math.max(0, Math.sin((t + u.ph) * 0.7) - 0.55) * 1.4;
    o.push(['Spine', E(bw * 0.45, 0, 0)], ['Spine1', E(bw * 0.25, 0, 0)], ['Head', E(bw * 0.2, 0, 0)], ...ARM('Left', 0.1, 0.06, 0.15), ...(u.glass ? ARM('Right', 0.45, 0.12, 1.6) : ARM('Right', 0.1, 0.06, 0.15))); return o;
  }
  if (anim === 10) {
    if (u.mime) {
      const mp = Math.sin(t * 1.6 + u.ph);
      o.push(...ARM('Left', 1.18 + mp * 0.14, 0.28, 1.35 - mp * 0.18), ...ARM('Right', 1.18 - mp * 0.14, 0.28, 1.35 + mp * 0.18),
        ['LeftHand', E(1.35, 0, 0.72)], ['RightHand', E(1.35, 0, -0.72)],
        ...HAND_CURL('Left', -0.25, -0.18), ...HAND_CURL('Right', -0.25, -0.18),
        ['Head', E(0.08, mp * 0.22, -mp * 0.12)], ['Spine1', E(0.06, 0, mp * 0.08)]);
    } else if (u.prop === 'shaker') {
      const sh = Math.sin(t * 11 + u.ph) * 0.20;
      o.push(...ARM2('Right', 1.04 + sh, 0.26, 1.42 - sh * 0.25, -0.42), ...ARM2('Left', 0.96 + sh * 0.8, 0.24, 1.38 - sh * 0.2, -0.42),
        ...HAND_CURL('Right', 0.75, 0.60), ...HAND_CURL('Left', 0.70, 0.55),
        ['Head', E(0.06, Math.sin(t * 1.4) * 0.12, sh * 0.15)], ['Spine1', E(0.05, 0, sh * 0.12)]);
    } else if (u.tray) {
      o.push(...ARM2('Left', -0.28, 0.12, 1.45, -2.1), ['Head', E(0.04, Math.sin(t * 0.8 + u.ph) * 0.22, 0)]);
    } else {
      o.push(...ARM('Left', 1.15 + Math.sin(t * 3.1 + u.ph) * 0.06, 0.32, 1.35), ...ARM('Right', 1.15 + Math.cos(t * 2.8 + u.ph) * 0.06, 0.32, 1.35),
        ['LeftHand', E(1.1, 0, 0)], ['RightHand', E(1.1, 0, 0)], ['Head', E(0.2, 0, 0)], ['Spine1', E(0.1, 0, 0)]);
    }
    return o;
  }
  // idle / talk / bar: hold the glass, sip now and then, and weave organic micro-fidgets (watch glance, lapel/necklace touch, contrapposto)
  const ph = t + u.ph, sway = Math.sin(ph * 0.42) * 0.022;
  let headX = sip * -0.12, headY = Math.sin(ph * 0.38) * 0.16;
  o.push(['Spine', E(0, 0, sway)]);
  if (u.glass) o.push(...ARM('Right', 0.45 + sip * 0.82, 0.12, 1.6 + sip * 0.42));
  // occasional natural social micro-fidgets (~2.5s window every ~15s) so standing guests share the exact micro-silhouettes of mission acts
  const cyc = (t + u.ph * 2.3) % 15.5;
  const fw0 = cyc < 2.6 && !u.prop && !u.propL && !u.tray ? Math.sin(cyc / 2.6 * Math.PI) : 0, fw = fw0 * fw0;
  const kind = ((u.id || 0) + Math.floor((t + u.ph * 2.3) / 15.5)) % 3;
  if (anim === 4) {
    const g0 = Math.max(0, Math.sin(ph * 1.15 + Math.sin(ph * 0.47) * 0.6)), g = g0 * g0 * (3 - 2 * g0);
    if (fw > 0.02 && !u.clutch && kind === 0 && u.hasWatch) {
      o.push(...ARM2('Left', 0.56 * fw + 0.35 * (1 - fw), 0.16, 1.68 * fw + 1.0 * (1 - fw), -0.45 * fw), ...HAND_CURL('Left', 0.24, 0.18));
      headX += 0.16 * fw; headY -= 0.10 * fw;
    } else {
      o.push(...ARM2('Left', 0.34 + g * 0.34, 0.16 + g * 0.12, 1.06 + g * 0.24, -0.14), ...HAND_CURL('Left', 0.20 - g * 0.14, 0.14));
    }
    if (!u.glass && !u.prop) {
      const gr = Math.max(0, Math.sin(ph * 0.83 + 1.9));
      o.push(...ARM2('Right', 0.24 + gr * 0.26, 0.13 + gr * 0.08, 0.72 + gr * 0.35, -0.12));
    }
  } else if (fw > 0.02) {
    if (!u.clutch && (u.hasWatch || kind === 0)) {
      // glance at wrist / cuff
      o.push(...ARM2('Left', 0.56 * fw, 0.15, 1.66 * fw + 0.15, -0.44 * fw), ...HAND_CURL('Left', 0.26, 0.18));
      headX += 0.18 * fw; headY -= 0.12 * fw;
    } else if (!u.glass && kind === 1) {
      // touch lapel / collar / necklace
      o.push(...ARM2('Right', 0.64 * fw, 0.14, 1.72 * fw + 0.12, -0.38 * fw), ...HAND_CURL('Right', 0.36, 0.28));
      headX += 0.10 * fw;
    } else if (!u.clutch) {
      // casual waist / table-height hand rest (matches anim 2 silhouette)
      o.push(...ARM2('Left', 0.52 * fw, 0.14, 1.18 * fw + 0.12, -0.18 * fw), ...HAND_CURL('Left', 0.32, 0.24));
      headX += 0.10 * fw;
    }
  }
  o.push(['Head', E(headX, headY, 0)]);
  return o;
}
// O clipe de marcha só tem 12 intervalos. Reconstrua a curva periódica uma
// vez, inclusive a velocidade na costura, e use o amostrador comum no jogo.
let walkSource, walkCycle;
function smoothWalk(clip) {
  if (walkSource === clip) return walkCycle;
  const end = clip.n - 1, samples = end * 5;
  function curve(track, stride) {
    const out = new Float32Array((samples + 1) * stride);
    // Quatérnios opostos descrevem a mesma pose. Mantenha as tangentes
    // no mesmo hemisfério antes de interpolar os componentes.
    const data = track.slice();
    if (stride === 4) {
      for (let i=4; i<data.length; i+=4) {
        let dot = 0;
        for (let k=0; k<4; k++) dot += data[i+k]*data[i+k-4];
        if (dot<0) for (let k=0; k<4; k++) data[i+k]*=-1;
      }
    }
    for (let i=0; i<samples; i++) {
      const frame = Math.floor(i/5), u = (i%5)/5, p = i*stride;
      let len = 0;
      for (let k=0; k<stride; k++) {
        const a = data[((frame+end-1)%end)*stride+k], b = data[frame*stride+k];
        const c = data[((frame+1)%end)*stride+k], d = data[((frame+2)%end)*stride+k];
        out[p+k] = b+.5*u*(c-a+u*(2*a-5*b+4*c-d+u*(3*(b-c)+d-a)));
        len += out[p+k]*out[p+k];
      }
      if (stride===4) {
        const scale = 1/Math.sqrt(len);
        for (let k=0; k<4; k++) out[p+k]*=scale;
      }
    }
    out.set(out.subarray(0,stride),samples*stride);
    return out;
  }
  const q = {};
  for (const name in clip.q) q[name] = curve(clip.q[name],4);
  walkCycle = { ...clip, n:samples+1, hips:curve(clip.hips,3), q };
  walkSource = clip;
  return walkCycle;
}
function bodyBalance(u,B,cl,t,dt,anim,blend) {
  const walk = u.clip === 'walk', wave = (u.ct%cl.dur)/cl.dur;
  const ease = 1-Math.exp(-dt*9);
  const stand = !walk && (anim===0 || anim===4 || anim===25);
  u.restWeight = T.MathUtils.lerp(u.restWeight ?? 0, stand ? 1 : 0, ease);
  const still = u.restWeight, phase = t*.83 + u.ph;
  // O centro lateral do clipe está deslocado 2,85 cm da origem do rig.
  let shift = 0;
  if (walk) {
    const f = wave*(cl.n-1), i = Math.floor(f)*3;
    shift = T.MathUtils.lerp(cl.hips[i],cl.hips[i+3],f%1)-2.85;
  }
  u.baseShift = T.MathUtils.lerp(u.fromShift || 0, shift, blend);
  B.Hips.position.x = u.baseShift;
  const settle = still * Math.sin(phase+.48*Math.sin(phase*.53));
  B.Hips.position.x += .65*settle;
  const delta = u.rot - (u.lastFacing ?? u.rot);
  u.lastFacing = u.rot;
  const turn = walk ? T.MathUtils.clamp(Math.atan2(Math.sin(delta),Math.cos(delta))/Math.max(.001,dt),-3,3) : 0;
  u.turn = T.MathUtils.lerp(u.turn || 0,turn,ease);
  if (anim===5) return;
  const lean = u.turn * .027, gait = walk ? blend*Math.sin(wave*Math.PI*2) : 0;
  QT.setFromEuler(EU.set(0,-.025*settle,-lean+.014*settle,'XYZ')); B.Spine1.quaternion.multiply(QT);
  QT.setFromEuler(EU.set(.007*still*Math.sin(phase*2.2),lean*.54,.011*gait,'XYZ')); B.Spine2.quaternion.multiply(QT);
  QT.setFromEuler(EU.set(.009*settle,lean*1.65,lean*.64-.008*gait,'XYZ')); B.Neck.quaternion.multiply(QT);
}
function animChar(c, anim, t, moving, dt = 0.016, speed = 1.2) {
  const u = c.userData, B = u.bones, rig = u.rig;
  u.shadow.visible = anim !== 5;
  // Capturar a pose-base já mesclada evita saltos quando uma transição
  // é interrompida por outra. Os gestos continuam em uma camada separada.
  const locomotion = anim === 1 || (moving && anim !== 5);
  const speedGoal = locomotion && Number.isFinite(speed) ? Math.max(0, speed) : 0;
  u.strideSpeed = T.MathUtils.lerp(u.strideSpeed ?? speedGoal, speedGoal, 1 - Math.exp(-dt * 10));
  let clip = 'idle', rate = 1;
  if (locomotion) {
    clip = 'walk';
    // O apoio do pé no clipe percorre ~1,71 m/s à escala padrão.
    rate = T.MathUtils.clamp(u.strideSpeed / (1.71 * u.hs), .16, 1.6);
  } else if (anim === 3) clip = 'samba';
  else if (anim === 4 || anim === 25) { clip = (u.ph % 3) < 1 ? 'headShake' : 'agree'; rate = .75; }
  if (!u.basePose) {
    const resting = CLIPS[u.clip];
    u.basePose = BONES.map(bn => {
      const q = new T.Quaternion();
      sampleQ(resting, bn, u.ct, q, CLIP_PP[u.clip]);
      return q;
    });
    u.baseHips = sampleHipsY(resting, u.ct, CLIP_PP[u.clip]);
  }
  if (clip !== u.clip) {
    u.fromPose ||= BONES.map(() => new T.Quaternion());
    for (let i = 0; i < BONES.length; i++) u.fromPose[i].copy(u.basePose[i]);
    u.fromHips = u.baseHips ?? B.Hips.position.y;
    u.fromShift = u.baseShift || 0;
    u.prev = u.clip;
    if (u.clip === 'walk') u.walkPhase = u.ct % CLIPS.walk.dur;
    u.clip = clip;
    u.ct = clip === 'walk' ? (u.walkPhase ?? (u.ph % 1) * CLIPS.walk.dur)
      : (u.ph * .37) % CLIPS[clip].dur;
    u.blend = 0;
  }
  u.ct += dt * rate;
  const duration = u.clip === 'walk' || u.prev === 'walk' ? .24 : .34;
  u.blend = Math.min(1, u.blend + dt / duration);
  const blend = u.blend * u.blend * (3 - 2 * u.blend);
  const cl = u.clip === 'walk' ? smoothWalk(CLIPS.walk) : CLIPS[u.clip], pingpong = CLIP_PP[u.clip];
  for (let i = 0; i < BONES.length; i++) {
    const bn = BONES[i], q = B[bn].quaternion;
    if (!sampleQ(cl, bn, u.ct, q, pingpong)) q.identity();
    if (blend < 1 && u.fromPose) q.slerp(u.fromPose[i], 1 - blend);
    u.basePose[i].copy(q);
  }
  const targetHips = sampleHipsY(cl, u.ct, pingpong);
  u.baseHips = T.MathUtils.lerp(u.fromHips ?? targetHips, targetHips, blend);
  B.Hips.position.y = u.baseHips;
  if (anim !== 5) {
    const br = Math.sin(t * 1.9 + u.ph) * 0.013;
    QT.setFromEuler(EU.set(-br, 0, 0, 'XYZ')); B.Spine1.quaternion.multiply(QT); B.Spine2.quaternion.multiply(QT);
    if (u.clip === 'walk' && B.LeftToeBase && B.RightToeBase) {
      const wp = (u.ct / cl.dur) * Math.PI * 2;
      const toeBend = .24 * blend * T.MathUtils.smoothstep(u.strideSpeed, .12, 1.1);
      QT.setFromEuler(EU.set(-Math.max(0, Math.sin(wp)) * toeBend, 0, 0, 'XYZ')); B.LeftToeBase.quaternion.multiply(QT);
      QT.setFromEuler(EU.set(-Math.max(0, -Math.sin(wp)) * toeBend, 0, 0, 'XYZ')); B.RightToeBase.quaternion.multiply(QT);
    }
  }
  // blinking, brows, eye gaze saccades, and jaw speech
  if (B.Brows) {
    let up = 0; if (anim === 21) up = 0.45; else if (anim === 4 || anim === 6) { const w = Math.sin(t * 2.3 + u.ph * 3); up = w > 0.55 ? (w - 0.55) * 2.4 : w < -0.8 ? -0.4 : 0; }
    u.bu = (u.bu || 0) + (up - (u.bu || 0)) * (1-Math.exp(-dt*8)); B.Brows.position.y = 9.5 + u.bu; B.Brows.position.z = 1.5 - u.bu * .08;
  }
  if (B.Lids) {
    u.blink = (u.blink ?? 1 + (u.ph % 1) * 4) - dt;
    if (u.blink < -.19) u.blink = 2 + Math.random() * 4.5;
    const elapsed = Math.max(0, -u.blink);
    const close = T.MathUtils.smoothstep(elapsed, 0, .065);
    const reopen = 1 - T.MathUtils.smoothstep(elapsed, .079, .188);
    const lid = anim === 5 ? 1 : close * reopen;
    // Desloque também os vértices compartilhados da pele e da esclera.
    B.Lids.position.y = 12.15 - lid;
    B.Lids.position.z = 1.50 + .15 * lid;
    B.EyeL.position.z = B.EyeR.position.z = 9.89 - .50 * lid;
    B.EyeL.scale.y = B.EyeR.scale.y = Math.max(.01,1 - lid);
  }
  if (B.EyeL && B.EyeR) {
    u.gt = (u.gt ?? Math.random() * 2) - dt;
    if (u.gt < 0) { u.gt = 1.6 + Math.random() * 3.0; u.gyaw = (Math.random() - 0.5) * 0.34; u.gpitch = (Math.random() - 0.5) * 0.14; }
    const tyaw = anim === 5 ? 0 : (u.look && u.look.w > 0.05 ? T.MathUtils.clamp(u.look.yaw * 0.35, -0.26, 0.26) : (u.gyaw || 0));
    const tpitch = anim === 5 ? 0 : (u.gpitch || 0);
    const ek = 1 - Math.exp(-dt * 23);
    u.ey = (u.ey || 0) + (tyaw - (u.ey || 0)) * ek; u.ep = (u.ep || 0) + (tpitch - (u.ep || 0)) * ek;
    B.EyeL.rotation.set(u.ep, u.ey, 0); B.EyeR.rotation.set(u.ep, u.ey, 0);
  }
  if (B.Jaw) {
    let jo = 0;
    if (anim === 4 || anim === 6 || (anim === 25 && Math.sin(t * 0.8 + u.ph) > 0) || (anim === 13 && u.prop === 'mic')) {
      const phrase = .5 + .5*Math.sin(t*3.1 + u.ph);
      const syllable = .5 + .5*Math.sin(t*18.2 + 1.3*Math.sin(t*5.3+u.ph) + u.ph);
      jo = phrase * (.10 + .56 * syllable);
    }
    u.jo = (u.jo || 0) + (jo - (u.jo || 0)) * (1 - Math.exp(-dt*23));
    B.Jaw.position.y = 9.5 - u.jo; B.Jaw.position.z = 1.5 - u.jo * 0.18;
  }
  // procedural overrides eased in and out smoothly with critically-damped slerp
  const want = overridesFor(anim, u, t), seen = {};
  const k = 1 - Math.exp(-dt * 6.5), kq = 1 - Math.exp(-dt * 11);
  // O gesto anterior pode ainda estar ativo quando chega uma ordem nova.
  // Faça a troca com aceleração gradual sem atrasar o gesto já em curso.
  if (u.lastAction !== anim) { u.gestureTime = 0; u.lastAction = anim; }
  u.gestureTime += dt;
  const easeGesture = .36 + .64 * T.MathUtils.smoothstep(u.gestureTime,0,.11);
  for (const [bn, q] of want) { if (!B[bn]) continue; let ov = u.ovr[bn]; if (!ov) ov = u.ovr[bn] = { q: q.clone(), w: 0 }; else ov.q.slerp(q, kq * easeGesture); ov.w += (1 - ov.w) * k; seen[bn] = true; }
  for (const bn in u.ovr) { const ov = u.ovr[bn]; if (!seen[bn]) { ov.w += (0 - ov.w) * k; if (ov.w < 0.008) { delete u.ovr[bn]; continue; } } if (B[bn]) { const w = ov.w * ov.w * (3 - 2 * ov.w); B[bn].quaternion.slerp(ov.q, w); } }
  if (u.look && u.look.w > 0.002) { QT.setFromEuler(EU.set(0, u.look.yaw, 0, 'XYZ')); QT2.copy(B.Head.quaternion).multiply(QT); B.Head.quaternion.slerp(QT2, u.look.w * 0.75); QT2.copy(B.Neck.quaternion).multiply(QT); B.Neck.quaternion.slerp(QT2, u.look.w * 0.3); }
  bodyBalance(u,B,cl,t,dt,anim,blend);
  // whole-body placement: sitting drops the hips, lying tilts the rig, dead lies flat
  let ry = 0, rx = 0, rz = 0;
  // (hips sit on the seat whatever the guest's height; the other drops scale with it)
  const hs = u.hs;
  if (anim === 7 || anim === 9 || anim === 12 || anim === 17) ry = (u.seatHy !== undefined ? u.seatHy : 0.56) - 1.08 * hs;
  else if (anim === 15) ry = -0.72 * hs;
  else if (anim === 21) ry = -0.10 * hs;
  else if (anim === 16) {
    if (u.seatHy === undefined) { rx = -1.0; ry = 0.22 * hs; rz = -0.05; }
    else { rx = -.19; ry = u.seatHy - 1.08 * hs * Math.cos(rx); rz = .179 * hs; }
  }
  else if (anim === 8) { rx = -1.2; ry = 0.46 * hs; rz = -0.05; }
  else if (anim === 5) { rx = -Math.PI / 2; ry = 0.12 * hs; }
  u.ry += (ry - u.ry) * k; u.rx += (rx - u.rx) * k;
  u.rz = T.MathUtils.lerp(u.rz ?? 0, rz, k);
  rig.position.set(0, u.ry, u.rz); rig.rotation.x = u.rx;
  if (u.gownSit) {
    const mode = [7, 9, 12, 15, 17].includes(anim) || anim === 16 && u.seatHy !== undefined ? 'sitting' : 'standing';
    if (u.skirtPose !== mode) {
      u.skirtPose = mode;
      const standing = mode === 'standing', sitting = mode === 'sitting', kneeling = mode === 'kneeling';
      (u.gownStand.userData.skin || u.gownStand).visible = standing;
      u.gownStand.raycast = standing ? T.Mesh.prototype.raycast : noPick;
      u.gownSit.visible = sitting;
      u.gownSit.children[0].raycast = sitting ? T.Mesh.prototype.raycast : noPick;
      u.gownKnee.visible = kneeling;
      u.gownKnee.raycast = kneeling ? T.Mesh.prototype.raycast : noPick;
    }
  }
  const inst = u.instruments;
  if (inst && (inst.oud || inst.violin || inst.cavaco || inst.accordion || inst.sax) && anim !== 5) {
    const play = anim === 13 || (inst.accordion && (anim === 10 || anim === 0 || anim === 4)) ? 1 : 0;
    u.instBlend = (u.instBlend || 0) + (play - (u.instBlend || 0)) * k;
    if (u.instBlend > .001 && window.MIRA_VESTIR) {
      if (inst.oud) MIRA_VESTIR.poseOud(T, B, inst.oud, t + u.ph, u.instBlend);
      if (inst.violin) MIRA_VESTIR.poseViolin(T, B, inst.violin, t + u.ph, u.instBlend);
      if (inst.cavaco) MIRA_VESTIR.poseCavaco(T, B, inst.cavaco, t + u.ph, u.instBlend);
      if (inst.accordion) MIRA_VESTIR.poseAccordion(T, B, inst.accordion, anim === 0 ? 0 : t + u.ph, u.instBlend);
      if (inst.sax) MIRA_VESTIR.poseSax(T, B, inst.sax, t + u.ph, u.instBlend);
    }
  }
  if (u.upright && u.upright.length && anim !== 5) {
    c.getWorldQuaternion(QT);
    for (const up of u.upright) {
      up.hand.updateWorldMatrix(true, false);
      up.hand.getWorldQuaternion(QT2);
      up.node.quaternion.copy(QT2.invert().multiply(QT));
      if (up.mode === 'hang') {
        const isTea = up.node.name === 'Item teapot';
        const sw = moving ? Math.sin(t * 5.2 + u.ph) * 0.10 : Math.sin(t * 1.4 + u.ph) * 0.02;
        QT2.setFromEuler(EU.set(sw, isTea ? -Math.PI / 2 : 0, 0, 'XYZ'));
        up.node.quaternion.multiply(QT2);
      } else if (up.mode === 'cane') {
        const isCane = up.node.name === 'Item cane';
        const sw = moving ? Math.sin(u.ct * Math.PI * 2 / CLIPS.walk.dur) * 0.18
          : anim === 19 ? Math.sin(t * 3.2 + u.ph) * 0.22 : anim === 14 ? 0.28 : 0.06;
        QT2.setFromEuler(EU.set(sw, isCane ? -Math.PI / 2 : 0, 0, 'XYZ'));
        up.node.quaternion.multiply(QT2);
      } else if (up.mode === 'umbrella') {
        QT2.setFromEuler(EU.set(-0.10, 0, (up.hand === B.RightHand ? -1 : 1) * 0.08, 'XYZ'));
        up.node.quaternion.multiply(QT2);
      }
      up.node.visible = anim !== 15 && anim !== 8;
    }
  }
  if (u.phone) u.phone.visible = anim === 18 && !u.hasCamera && u.prop !== 'binoculars';
  if (u.glass) u.glass.visible = anim !== 18 && anim !== 15 && anim !== 21;
  // keep the drink upright whatever the hand does
  if (u.glass) { B.RightHand.updateWorldMatrix(true, false); c.getWorldQuaternion(QT); B.RightHand.getWorldQuaternion(QT2); u.glass.quaternion.copy(QT2.invert().multiply(QT)); }
}
const CLIPS = RIG.clips;
const charGroup = new T.Group(); scene.add(charGroup);
let CHARS = [], CHAR_SEED = null;
const CHAR_BY_ID = new Map();
let entityArray = null, entityIndex = new Map();
function entitiesById(st) { if (entityArray !== st.ents) { entityArray = st.ents; entityIndex.clear(); for (const e of st.ents) entityIndex.set(e.id, e); } return entityIndex; }
function buildChars(st) {
  for (const c of CHARS) { charGroup.remove(c); disposeBatched(c); }
  CHARS = st.ents.map(e => { const c = makeChar(outfitFor(st.sd, e.id, st), e.id); charGroup.add(c); return c; });
  CHAR_BY_ID.clear(); st.ents.forEach((e, i) => CHAR_BY_ID.set(e.id, CHARS[i]));
  CHAR_SEED = st.sd;
}

// ---------------------------------------------------------------- maps: the rooftop (0) or one of the extra scenarios (1..n)
// The rooftop is built once and hidden while a scenario is up; a scenario is built from its script into SCEN.root and swaps
// the level list, stairs, obstacles, spots, cast, missions and ambient light. The host picks the map; the id travels in the
// round state (mp) so every player builds the same scene.
let MAP0 = null;
function finishRooftop() {

{ const holder = new T.Group(); holder.name = 'map0-batched'; scene.add(holder); SCEN.batch0 = batchStatic(MAP0.objs.slice(), holder, new Set(OCCLUDERS.concat(MAP0.floors))); MAP0.objs.push(holder);
  // what hides someone from the sniper also stops the shot (as in the scenarios, where every mesh is an occluder): every opaque
  // piece of the rooftop, merged or not, joins OCCLUDERS. Glass, see-through bits and what starts hidden stay out (fonte/cenarios/ferramentas/oclusores.js)
  const inOcc = new Set(OCCLUDERS), floors = new Set(MAP0.floors), seeThrough = m => (Array.isArray(m) ? m : [m]).every(x => !x || (x.transparent && x.opacity < 0.6) || x.visible === false || x.blending !== T.NormalBlending);
  const shownNow = o => { for (let n = o; n; n = n.parent) if (!n.visible) return false; return true; };
  // less of the neutral room's reflection on the rooftop: the shade takes the sky's blue instead of a flat light grey
  { const seen = new Set(); for (const r of MAP0.objs) r.traverse(o => { if (o.isMesh && !o.isSkinnedMesh) (Array.isArray(o.material) ? o.material : [o.material]).forEach(m => { if (m && m.envMapIntensity !== undefined && !seen.has(m)) { seen.add(m); m.envMapIntensity *= 0.35; } }); }); }
  for (const r of MAP0.objs) r.traverse(o => { if (o.isMesh && !o.isSkinnedMesh && shownNow(o) && !inOcc.has(o) && !floors.has(o) && o.userData.eid === undefined && !(o.userData.noCol && o.parent && o.parent.userData.noCol) && !seeThrough(o.material)) OCCLUDERS.push(o); }); }

}
function ensureRooftop() {
  if (rooftopReady) return;
  LEVELS = ROOT_BASE.levels; LV_N = LEVELS.length; LINKS = ROOT_BASE.links; STATICS = ROOT_BASE.statics;
  COLS.length = 0; COLS.push(...ROOT_BASE.cols); SLOTS.length = 0; SLOTS.push(...ROOT_BASE.slots);
  setMissions(ROOT_BASE.props); SNIPER_POS.copy(ROOT_BASE.pos);
  PERF.measure('rooftopBuild', buildRooftop);
  MAP0 = { ...ROOT_BASE, cols: COLS.slice(), slots: SLOTS.slice(), floors: FLOORS.slice(), bars: BAR_ZONES.slice(), objs: MAP0_OBJS };
}

function disposeTree(o) {
  const geometries = new Set(), materials = new Set(), textures = new Set();
  const liveGeometry = new Set(), liveMaterial = new Set(MATS.values()), liveTexture = new Set([envTex, SKY0, scene.background, scene.environment]);
  const collect = (root, gs, ms, ts) => root.traverse(n => {
    if (n.geometry) gs.add(n.geometry);
    for (const m of n.material ? (Array.isArray(n.material) ? n.material : [n.material]) : []) {
      ms.add(m); for (const key of MAPS) if (m[key]) ts.add(m[key]);
    }
  });
  collect(o, geometries, materials, textures);
  // A nest can borrow a material/texture from the map that remains on screen. Only the last owner releases it.
  collect(scene, liveGeometry, liveMaterial, liveTexture);
  for (const material of liveMaterial) for (const key of MAPS) if (material[key]) liveTexture.add(material[key]);
  for (const g of geometries) if (!liveGeometry.has(g)) g.dispose();
  for (const m of materials) if (!liveMaterial.has(m)) m.dispose();
  // Emissive maps (illuminated windows, lanterns, signs), not just colour maps, own GPU allocations too.
  for (const t of textures) if (!liveTexture.has(t)) t.dispose();
}
function skyTex(c) { return canvasTex(4, 256, (g, w, h) => { const gr = g.createLinearGradient(0, 0, 0, h); c.forEach((st, i) => gr.addColorStop(i / (c.length - 1), st)); g.fillStyle = gr; g.fillRect(0, 0, w, h); }); }
function applyAmbient(A) {
  const previousSky = scene.background;
  if (!A) {
    if (SCEN.sky) { SCEN.sky.dispose(); SCEN.sky = null; }
    // light and fog colours are linear values (0x4a4a72 used to be read as linear and came out a pale lavender): a low warm
    // sun from the left with long shadows, the shade in the blue of the sky, the far hills as dark silhouettes on the dusk
    scene.background = SKY0 || scene.background; scene.fog.color.set(0x11112b); scene.fog.near = 110; scene.fog.far = 330;
    hemi.color.set(0x455fab); hemi.groundColor.set(0x1a0f09); hemi.intensity = envTex ? 0.3 : 0.6;
    sun.color.set(0xff7a30); sun.intensity = 2.0; sun.position.set(-30, 14, 6); fill.color.set(0x364ca1); fill.intensity = 0.45;
    scene.environment = envTex; if (bloomPass) bloomPass.strength = 0.55; SCEN.exposure = 1;
    Object.assign(sun.shadow.camera, { left: -60, right: 60, top: 95, bottom: -40 });
  } else {
    if (SCEN.sky && SCEN.sky !== NIGHT.sky) SCEN.sky.dispose();
    scene.background = SCEN.sky = skyTex(A.ceu || ['#0e1630', '#2a3558', '#c98a5a']);
    const nb = A.neblina || [0x1a2238, 70, 190]; scene.fog.color.set(nb[0]); scene.fog.near = nb[1]; scene.fog.far = nb[2];
    const hm = A.hemi || [0x8ea4d6, 0x5a4434, 0.2]; hemi.color.set(hm[0]); hemi.groundColor.set(hm[1]); hemi.intensity = hm[2] * (envTex ? 1 : 2);
    const so = A.sol || [0xffb878, 0.95, -22, 19, 14]; sun.color.set(so[0]); sun.intensity = so[1]; sun.position.set(so[2], so[3], so[4]);
    const fl = A.preenche || [0x7f94d0, 0.35]; fill.color.set(fl[0]); fill.intensity = fl[1];
    scene.environment = A.semReflexo ? null : envTex; if (bloomPass) bloomPass.strength = A.bloom ?? 0.55; SCEN.exposure = A.exposicao ?? 1;
    Object.assign(sun.shadow.camera, { left: -26, right: 26, top: 30, bottom: -30 });
  }
  fitShadowBounds();
}
function fitShadowBounds() {
  // Cropping at 4096² regressed night-map frame time in the pilot. Preserve the original high-profile view.
  if (quality.snapshot().tier === 'high') {
    Object.assign(sun.shadow.camera, SCEN.id === 0 ? { left: -60, right: 60, top: 95, bottom: -40 } : { left: -26, right: 26, top: 30, bottom: -30 });
    sun.shadow.camera.updateProjectionMatrix(); renderer.shadowMap.needsUpdate = true; return;
  }
  sun.updateMatrixWorld(true); sun.target.updateMatrixWorld(true); sun.shadow.updateMatrices(sun);
  const camera = sun.shadow.camera, v = new T.Vector3(); let x0 = Infinity, x1 = -Infinity, y0 = Infinity, y1 = -Infinity;
  for (const p of scenePts()) { v.fromArray(p).applyMatrix4(camera.matrixWorldInverse); x0 = Math.min(x0, v.x); x1 = Math.max(x1, v.x); y0 = Math.min(y0, v.y); y1 = Math.max(y1, v.y); }
  if (Number.isFinite(x0)) Object.assign(camera, { left: x0 - 4, right: x1 + 4, top: y1 + 4, bottom: y0 - 4 });
  camera.updateProjectionMatrix(); renderer.shadowMap.needsUpdate = true;
}
const NIGHT = { on: false, sky: null, lights: [] };
function setNight(on) {
  on = !!on && !SCEN.id;
  if (on === NIGHT.on && !(on && !NIGHT.lights.length)) return;
  NIGHT.on = on; if (MAP0K) MAP0K.noite = on;
  if (!NIGHT.sky) NIGHT.sky = COAST0.nightSky;
  COAST0.setLight(on);
  if (!NIGHT.lights.length) {
    // neon washes over each level (cheap point lights, off by day): magenta, cyan and amber
    const cols = [0xff3fa4, 0x35d8ff, 0xffa24a];
    LEVELS.forEach((L, k) => { for (let i = 0; i < 2; i++) { const pl = new T.PointLight(cols[(k + i) % 3], 0, 14, 2); pl.position.set(i ? L.x1 - 3 : L.x0 + 3, L.y + 2.6, (L.z0 + L.z1) / 2 + (i ? 2 : -2)); pl.visible = false; scene.add(pl); NIGHT.lights.push(pl); } });
  }
  if (!SCEN.id) applyAmbient(null);
  if (on) {
    // linear values too: moonlight from behind the tower's right, the neon washes do the rest
    scene.background = NIGHT.sky; scene.fog.color.set(0x010206); scene.fog.near = 60; scene.fog.far = 240;
    scene.environment = null; hemi.color.set(0x1a2370); hemi.groundColor.set(0x030203); hemi.intensity = 0.55;
    sun.color.set(0x586fff); sun.intensity = 0.45; sun.position.set(18, 26, -10); fill.color.set(0x0d1b8a); fill.intensity = 0.2;
    if (bloomPass) bloomPass.strength = 1.0; SCEN.exposure = 0.85;
  }
  for (const pl of NIGHT.lights) { pl.visible = on; pl.intensity = on ? 2.4 : 0; }
  fitShadowBounds();
}
// a scenario's missions become props: its own visible change, two small things left on the object (SCEN_ACTS below) and
// one left on the floor by it
const SCEN_GEN = [['Deixar um bilhete no chão', 'note'], ['Deixar uma moeda marcada no chão', 'coin'], ['Largar um envelope no chão', 'envelope'], ['Deixar uma rosa no chão', 'rose'], ['Esquecer uma luva no chão', 'glove'], ['Marcar o chão com giz', 'mark'], ['Deixar uma chave no chão', 'key'], ['Largar um charuto no chão', 'cigar'], ['Derrubar uma taça no chão', 'glass'], ['Deixar uma ficha de pôquer no chão', 'chip'], ['Largar uma carta de baralho no chão', 'card'], ['Colar um adesivo no chão', 'sticker']];
// Acts of the extra scenarios that belong to the object itself (instead of "leave something on the floor"):
// two per mission, [label, item]. The item lands on the object's own surface (found when the map loads).
const SCEN_ACTS = {
  veneza: {
    poco: [['Esconder uma chave na borda do poço', 'key'], ['Colar um adesivo no poço', 'sticker']],
    torre: [['Pôr algo numa taça da torre de champanhe', 'glass'], ['Deixar um bilhete no bufê', 'note']],
    mascara: [['Esconder um anel entre as máscaras', 'ring'], ['Deixar um cartão na banca de máscaras', 'card']],
    gondola: [['Esquecer uma luva no píer da gôndola', 'glove'], ['Deixar uma rosa no píer das gôndolas', 'rose']],
    leao: [['Deixar uma moeda marcada aos pés do leão', 'coin'], ['Marcar a coluna do leão com giz', 'mark']],
    lustre: [['Esconder um chip ao pé do pilar do arco', 'chip'], ['Deixar um envelope junto ao pilar', 'envelope']],
    partitura: [['Prender um bilhete na estante do quarteto', 'note'], ['Esconder um pendrive no palco', 'usb']],
    aperol: [['Pôr algo num drinque do bacaro', 'glass'], ['Deixar um charuto no balcão do bacaro', 'cigar']],
    relogio: [['Esconder a chave no chão da loggia', 'key'], ['Colar um adesivo no piso da loggia', 'sticker']],
  },
  iate: {
    balde: [['Pôr algo na taça da mesa de centro', 'glass'], ['Esquecer os óculos na mesa de centro', 'glasses']],
    sushi: [['Esconder um chip na mesa de sushi', 'chip'], ['Deixar um bilhete sob o hashi', 'note']],
    jetski: [['Esconder a chave do jet-ski no convés', 'key'], ['Esquecer uma luva junto ao cunho', 'glove']],
    bandeira: [['Deixar um bilhete ao pé do mastro da popa', 'note'], ['Marcar o convés junto ao mastro com giz', 'mark']],
    piscina: [['Esconder um pendrive no painel da piscina', 'usb'], ['Deixar o celular no painel da piscina', 'phone']],
    guardasol: [['Pôr algo no drinque sob o guarda-sol', 'glass'], ['Deixar uma moeda marcada na mesa do guarda-sol', 'coin']],
    radar: [['Colar um adesivo no painel do timão', 'sticker'], ['Esconder um chip no posto de comando', 'chip']],
    vinil: [['Deixar um envelope na cabine da DJ', 'envelope'], ['Esconder um pendrive entre os discos', 'usb']],
    holofote: [['Deixar uma rosa no guarda-corpo', 'rose'], ['Colar um adesivo no holofote', 'sticker']],
  },
  toscana: {
    alianca: [['Deixar um envelope no altar', 'envelope'], ['Esconder um anel entre as flores do altar', 'ring']],
    fita: [['Prender um bilhete na coluna do arco', 'note'], ['Deixar uma rosa na coluna do arco', 'rose']],
    pomba: [['Esconder uma chave aos pés da gaiola', 'key'], ['Prender um cartão na gaiola', 'card']],
    safra: [['Deixar uma taça na base da vitrine', 'glass'], ['Colar um adesivo na base da vitrine', 'sticker']],
    tonel: [['Esconder um chip no tonel', 'chip'], ['Marcar o tonel com giz', 'mark']],
    cartao: [['Prender um bilhete no cavalete', 'note'], ['Deixar uma moeda marcada no cavalete', 'coin']],
    bolo: [['Deixar uma rosa na mesa do bolo', 'rose'], ['Pôr algo na taça da mesa do bolo', 'glass']],
    catavento: [['Esconder a chave na borda do poço', 'key'], ['Deixar uma moeda marcada no poço', 'coin']],
    carroca: [['Esquecer uma luva na carroça', 'glove'], ['Esconder um envelope no feno', 'envelope']],
  },
  museu: {
    gema: [['Colar um adesivo na vitrine das gemas', 'sticker'], ['Esconder um anel ao pé da vitrine', 'ring']],
    rastreador: [['Deixar um cartão no pedestal do T-rex', 'card'], ['Marcar o pedestal com giz', 'mark']],
    telao: [['Esconder um pendrive na mesa de projeção', 'usb'], ['Deixar o celular na mesa de projeção', 'phone']],
    baleia: [['Esconder um chip no guincho', 'chip'], ['Esquecer uma luva na balaustrada', 'glove']],
    meteorito: [['Deixar um bilhete na vitrine do meteorito', 'note'], ['Colar um adesivo na vitrine do meteorito', 'sticker']],
    catalogo: [['Prender um bilhete no púlpito', 'note'], ['Deixar um envelope entre os catálogos', 'envelope']],
    elefante: [['Esconder uma chave no pedestal do elefante', 'key'], ['Deixar uma moeda marcada no pedestal', 'coin']],
    magnum: [['Pôr algo na taça do bar de champanhe', 'glass'], ['Deixar um charuto no bar de champanhe', 'cigar']],
    casaco: [['Esconder a ficha do guarda-volumes', 'card'], ['Esquecer os óculos no guarda-volumes', 'glasses']],
  },
  kyoto: {
    omamori: [['Esconder uma moeda no balcão de amuletos', 'coin'], ['Prender um bilhete no balcão de amuletos', 'note']],
    lanterna: [['Deixar uma rosa na margem do riacho', 'rose'], ['Esconder uma chave na margem', 'key']],
    alvo: [['Esconder um chip na barraca de shateki', 'chip'], ['Colar um adesivo no balcão do shateki', 'sticker']],
    peixe: [['Deixar uma moeda marcada na pescaria', 'coin'], ['Esquecer o celular na pescaria', 'phone']],
    gongo: [['Prender um bilhete no campanário', 'note'], ['Marcar o pilar do sino com giz', 'mark']],
    omikuji: [['Amarrar um cartão na árvore dos papéis', 'card'], ['Esconder um anel ao pé da árvore', 'ring']],
    toro: [['Deixar um envelope na lanterna de pedra', 'envelope'], ['Esconder a chave na lanterna de pedra', 'key']],
    mascara: [['Esconder um chip entre as máscaras', 'chip'], ['Deixar um bilhete na barraca de máscaras', 'note']],
    takoyaki: [['Deixar uma moeda marcada no balcão do takoyaki', 'coin'], ['Esquecer uma luva na barraca de takoyaki', 'glove']],
  },
  carnaval: {
    estandarte: [['Deixar um bilhete ao pé do estandarte', 'note'], ['Colar um adesivo na base do mastro', 'sticker']],
    freio: [['Esconder uma chave na cabine do bonde', 'key'], ['Deixar um envelope no bonde', 'envelope']],
    som: [['Esconder um chip junto ao poste', 'chip'], ['Marcar o chão junto ao poste com giz', 'mark']],
    surdo: [['Deixar uma moeda marcada no surdo', 'coin'], ['Esquecer uma luva na bateria', 'glove']],
    fita: [['Deixar uma rosa no mirante', 'rose'], ['Prender um cartão no azulejo', 'card']],
    brasa: [['Deixar um charuto no carrinho de churrasquinho', 'cigar'], ['Pôr algo no copo do churrasqueiro', 'glass']],
    placa: [['Esquecer um copo de caipirinha junto à barraca', 'glass'], ['Deixar um bilhete ao pé da barraca de caipirinha', 'note']],
    pipa: [['Esconder uma chave no guarda-corpo do mirante', 'key'], ['Esquecer os óculos no mirante', 'glasses']],
    grafite: [['Marcar o chão junto ao muro com giz', 'mark'], ['Colar um adesivo na calçada do muro grafitado', 'sticker']],
  },
  alpes: {
    esqui: [['Esconder um chip no rack de esquis', 'chip'], ['Esquecer uma luva no rack de esquis', 'glove']],
    treno: [['Deixar um envelope no trenó', 'envelope'], ['Esconder a chave no trenó', 'key']],
    boneco: [['Deixar uma rosa no boneco de neve', 'rose'], ['Deixar uma moeda marcada no boneco de neve', 'coin']],
    jacuzzi: [['Pôr algo na taça da jacuzzi', 'glass'], ['Esquecer os óculos na borda da jacuzzi', 'glasses']],
    radio: [['Colar um adesivo no rádio da patrulha', 'sticker'], ['Deixar um bilhete no posto da patrulha', 'note']],
    lareira: [['Esconder uma chave junto à porta do chalé', 'key'], ['Prender um cartão na porta do chalé', 'card']],
    gondola: [['Esconder um chip no holofote', 'chip'], ['Marcar o holofote com giz', 'mark']],
    gluhwein: [['Pôr algo na caneca de glühwein', 'glass'], ['Deixar um charuto ao lado do caldeirão', 'cigar']],
    fogueira: [['Esquecer uma luva perto da fogueira', 'glove'], ['Deixar um envelope perto da fogueira', 'envelope']],
  },
  paris: {
    vestido: [['Esconder um anel na arara de roupas', 'ring'], ['Prender um bilhete na arara', 'note']],
    spot: [['Colar um adesivo na torre de luz', 'sticker'], ['Esconder um chip na torre de luz', 'chip']],
    cartao: [['Deixar um envelope na cadeira da primeira fila', 'envelope'], ['Esquecer os óculos na primeira fila', 'glasses']],
    macaron: [['Pôr algo na taça perto dos macarons', 'glass'], ['Deixar uma rosa ao lado da torre de macarons', 'rose']],
    claraboia: [['Esconder uma chave junto à claraboia', 'key'], ['Marcar o chão junto à claraboia com giz', 'mark']],
    filme: [['Esconder um pendrive no pódio dos fotógrafos', 'usb'], ['Esquecer o celular no pódio', 'phone']],
    letreiro: [['Colar um adesivo no chão do quadro de força', 'sticker'], ['Deixar um bilhete ao pé do quadro de força', 'note']],
    manequim: [['Deixar uma luva no manequim', 'glove'], ['Esconder um cartão nos manequins', 'card']],
    lenco: [['Deixar uma rosa na grade da frente', 'rose'], ['Deixar uma moeda marcada na grade', 'coin']],
  },
  marrakech: {
    chave: [['Deixar uma moeda marcada na fonte', 'coin'], ['Deixar uma rosa na borda da fonte', 'rose']],
    tapete: [['Deixar um bilhete sob o varal de tapetes', 'note'], ['Esconder um anel sob os tapetes', 'ring']],
    lanterna: [['Esconder uma chave no arco da galeria', 'key'], ['Marcar o arco com giz', 'mark']],
    bule: [['Pôr algo no copo de chá', 'glass'], ['Deixar um envelope no balcão do chá', 'envelope']],
    mapa: [['Esconder um chip na mesa de jantar', 'chip'], ['Deixar um cartão na mesa de jantar', 'card']],
    porta: [['Colar um adesivo na soleira do portão', 'sticker'], ['Deixar um bilhete na soleira do portão', 'note']],
    petalas: [['Esquecer os óculos no parapeito', 'glasses'], ['Deixar uma moeda marcada no parapeito', 'coin']],
    incenso: [['Deixar um charuto junto ao incensário', 'cigar'], ['Esconder a chave junto ao incensário', 'key']],
    paprica: [['Esconder um chip na banca de especiarias', 'chip'], ['Esquecer uma luva na banca de especiarias', 'glove']],
  },
  expresso: {
    mala: [['Prender um cartão na mala', 'card'], ['Esconder um envelope no carrinho de bagagem', 'envelope']],
    relogio: [['Colar um adesivo na coluna do relógio', 'sticker'], ['Esconder uma chave na coluna', 'key']],
    sinal: [['Marcar o sinal com giz', 'mark'], ['Deixar uma moeda marcada junto ao sinal', 'coin']],
    bau: [['Esconder um chip no carrinho de baús', 'chip'], ['Deixar um bilhete sobre o baú', 'note']],
    jornal: [['Deixar uma moeda marcada na banca de jornais', 'coin'], ['Esquecer os óculos na banca', 'glasses']],
    vapor: [['Esconder uma chave na lateral da locomotiva', 'key'], ['Marcar a locomotiva com giz', 'mark']],
    painel: [['Colar um adesivo no chão do painel de partidas', 'sticker'], ['Esconder um pendrive junto ao painel', 'usb']],
    abajur: [['Deixar uma taça na mesa 3', 'glass'], ['Deixar um charuto na mesa 3', 'cigar']],
    placa: [['Deixar uma rosa na passarela', 'rose'], ['Esquecer uma luva na passarela', 'glove']],
  },
};
// where a small item left "on" an object of a scenario lands: the first surface between knee and chest height under the
// object's look point (or a little toward the stand point), else the floor beside it. y is relative to the level.
const surfRay = new T.Raycaster(), surfDown = new T.Vector3(0, -1, 0);
function surfaceSpot(meshes, l, sp, lv, offsetX, offsetZ) {
  const y0 = LVY(lv), dx = sp[0] - l[0], dz = sp[1] - l[1], d = Math.hypot(dx, dz) || 1;
  const nx = -dz / d, nz = dx / d; // sideways
  for (const [f, w] of [[0, 0], [0.15, 0], [-0.15, 0], [0.3, 0], [0, 0.25], [0, -0.25], [-0.3, 0], [0.5, 0], [0.3, 0.3], [0.3, -0.3]]) {
    const x = l[0] + dx / d * f + nx * w + offsetX, z = l[1] + dz / d * f + nz * w + offsetZ;
    surfRay.set(new T.Vector3(x, y0 + 1.5, z), surfDown); surfRay.far = 1.5;
    const hit = surfRay.intersectObjects(meshes, false).find(h => h.object.visible && !h.object.userData.noCol);
    if (hit && hit.point.y - y0 > 0.25) return [x, hit.point.y - y0 + 0.004, z];
  }
  return null;
}
function scenarioProps(sc) {
  const list = [], own = SCEN_ACTS[sc.id] || {}, meshes = [];
  // each mesh's bounding sphere in world space, once, so every object only tests what is around it
  if (SCEN.root) { SCEN.root.updateMatrixWorld(true); SCEN.root.traverseVisible(o => { if (!o.isMesh || o.isInstancedMesh || o.userData.noCol || !o.geometry) return; if (!o.geometry.boundingSphere) o.geometry.computeBoundingSphere(); const bs = o.geometry.boundingSphere, c = bs.center.clone().applyMatrix4(o.matrixWorld); meshes.push({ o, c, r: bs.radius * o.matrixWorld.getMaxScaleOnAxis() }); }); }
  (sc.missoes || []).forEach((m, i) => {
    const sp = m.s, l = m.l, lv = m.lv || 0, dx = l[0] - sp[0], dz = l[1] - sp[1], d = Math.hypot(dx, dz) || 1;
    const px = sp[0] + dx / d * 0.45, pz = sp[1] + dz / d * 0.45;
    const acts = [[m.label, { k: 'scen', key: m.k }]];
    // the object's own acts first: the item goes on the object (or at its foot when it has no surface in reach)
    const near = meshes.filter(q => Math.hypot(q.c.x - l[0], q.c.z - l[1]) < q.r + 1.2).map(q => q.o);
    (own[m.k] || []).slice(0, 2).forEach(([label, item], j) => {
      const a = (i * 3 + j) * 2.1, ox = Math.cos(a), oz = Math.sin(a);
      const surf = m.apoios?.[j] || (near.length ? surfaceSpot(near, l, sp, lv, ox * 0.07, oz * 0.07) : null);
      const at = surf || [px + ox * 0.16, 0.01, pz + oz * 0.16];
      acts.push([label, SP(item, at, { ry: a, face: item === 'mark' || item === 'sticker' ? 'up' : undefined })]);
    });
    for (let j = 0; acts.length < 4; j++) { const g = SCEN_GEN[(i * 3 + j) % SCEN_GEN.length], a = (i * 3 + j) * 2.1; acts.push([g[0], SP(g[1], [px + Math.cos(a) * 0.16, 0.01, pz + Math.sin(a) * 0.16], { ry: a })]); }
    defProp(list, m.k, m.where, lv, sp, l, acts);
    list[list.length - 1].hitRadius = m.hitRadius || 1;
  });
  return list;
}
function* mapStages(id) {
  if (!environmentPrepared) ensureEnvironment();
  id = Math.max(0, Math.min(SCENARIOS.length, id | 0));
  if (id === readyMapId) return;
  if (id && !SCENARIOS[id - 1]?.build) throw Error('Call ensureMapAssets before loadMap');
  readyMapId = -1;
  undoFx(); FX.length = 0; for (const k in SPAWNED) SPAWNED[k].visible = false;
  if (SCEN.root) { scene.remove(SCEN.root); disposeTree(SCEN.root); SCEN.root = null; SCEN.K = null; SCEN.sc = null; SCEN.occ = null; }
  SCEN.id = id;
  // Dynamic detection must run in rooftop mode, after the old scenario has been removed.
  if (!id) ensureRooftop();
  yield 'Preparando cenário…';
  for (const o of (MAP0?.objs || [])) o.visible = id === 0;
  COLS.length = 0; SLOTS.length = 0; FLOORS.length = 0; BAR_ZONES.length = 0;
  if (!id) {
    LEVELS = MAP0.levels; LV_N = LEVELS.length; LINKS = MAP0.links; STATICS = MAP0.statics;
    COLS.push(...MAP0.cols); SLOTS.push(...MAP0.slots); FLOORS.push(...MAP0.floors); BAR_ZONES.push(...MAP0.bars);
    setMissions(MAP0.props); SNIPER_POS.copy(MAP0.pos); SCENE_BOX.top = 9.5;
    applyAmbient(null);
  } else {
    const tb = performance.now(); const sc = SCEN.sc = SCENARIOS[id - 1];
    const root = SCEN.root = new T.Group(); scene.add(root);
    const K = SCEN.K = MIRA_KIT(T, root, 7 + id * 131);
    K.sniperNest = () => null; // the game has its own nest
    K.gente = () => CHARS; // ambient life that reacts to people (pigeons taking off, etc.)
    LEVELS = sc.niveis.map(L => ({ name: L.nome, y: L.y || 0, x0: L.x0 ?? -14.5, x1: L.x1 ?? 14.5, z0: Math.min(L.z0, L.z1), z1: Math.max(L.z0, L.z1) }));
    LV_N = LEVELS.length;
    K.lvGroup = LEVELS.map((L, k) => { if (!k) return root; const g = new T.Group(); g.position.y = L.y; root.add(g); return g; });
    sc.build(K);
    LINKS = (sc.escadas || []).map(e => { const y0 = LVY(e.de), y1 = LVY(e.para); return { lo: Math.min(e.de, e.para), kind: 'ramp', base: e.de < e.para ? e.a : e.b, top: e.de < e.para ? e.b : e.a, ascent: e.subida || [0, 1], len: Math.hypot(e.b[0] - e.a[0], e.b[1] - e.a[1], y1 - y0) * 1.15 }; });
    STATICS = (sc.elenco || []).map(c => ({ x: c.x, z: c.z, lv: c.lv || 0, y: c.y || 0, rot: c.rot || 0, anim: c.anim ?? 0, outfit: c.outfit, fala: c.fala }));
    for (const c of K.cols) COLS.push({ x0: c.x0, z0: c.z0, x1: c.x1, z1: c.z1, lv: c.lv || 0 });
    for (const sl of K.slots) { SLOTS.push({ x: sl.x, z: sl.z, rot: sl.rot, type: sl.type, obj: -1, lv: sl.lv || 0, hy: sl.hy }); if (sl.type === 'bar') BAR_ZONES.push({ x: sl.x, z: sl.z, r: 0.9, lv: sl.lv || 0, rot: sl.rot }); }
    for (const sl of SLOTS) if (sl.hy === undefined && (sl.type === 'cards' || sl.type === 'chess' || sl.type === 'piano')) sl.hy = 0.56;
    setMissions(scenarioProps(sc));
    PROPS.forEach((p, i) => addSlot(p.s[0], p.s[1], p.l[0], p.l[1], 'obj', i, p.lv));
    // an invisible floor per level so clicks and the laser land on the ground
    LEVELS.forEach((L, lv) => { const f = new T.Mesh(new T.PlaneGeometry(L.x1 - L.x0, L.z1 - L.z0), new T.MeshBasicMaterial({ color: 0x000000 })); f.rotation.x = -Math.PI / 2; f.position.set((L.x0 + L.x1) / 2, L.y + 0.005, (L.z0 + L.z1) / 2); f.visible = false; f.userData.lv = lv; f.userData.noCol = true; root.add(f); FLOORS.push(f); });
    // what the scope and the laser can hit: the scenery's meshes (sprites and lines are skipped)
    SNIPER_POS.fromArray(sc.sniper.pos); SCENE_BOX.top = 6.5;
    for (const k in K.tells) { try { K.tells[k].reset && K.tells[k].reset(); } catch (e) { } }
    applyAmbient(sc.ambiente || {}); SCEN.tBuild = Math.round(performance.now() - tb);
  }
  yield 'Preparando navegação…';
  NEST.position.copy(SNIPER_POS);
  if (id) buildNinho(SCEN.sc, SCEN.K); else buildNinho0();
  NAV.auto = 0; NAV.tris = 0;
  const navKey = id + ':' + (window.MIRA_MANIFEST?.version || 'source');
  const cachedNav = NAV_CACHE.get(navKey);
  buildRings();
  if (cachedNav) { NAV.lv = cachedNav; NAV.ready = true; pullStands(); SCEN.tNav = 0; }
  else { const tn = performance.now(); NAV.ready = false; NAV.lv = []; navBuild(); NAV_CACHE.set(navKey, NAV.lv); SCEN.tNav = Math.round(performance.now() - tn); }
  yield 'Preparando detalhes…';
  if (!id && !SCEN.batch0) finishRooftop();
  if (id) {
    SCEN.batch = batchStatic([SCEN.root], SCEN.root, new Set(FLOORS));
    // what the scope and the laser can hit: the scenery's meshes (sprites and lines are skipped)
    // every mesh stops the shot except floors and what the eye sees through (glass, light shafts, additive glows): what
    // doesn't hide someone doesn't shield them either (fonte/cenarios/ferramentas/oclusores.js checks both ways)
    const seeThrough = m => (Array.isArray(m) ? m : [m]).every(x => !x || (x.transparent && x.opacity < 0.6) || x.blending !== T.NormalBlending);
    SCEN.occ = []; SCEN.root.traverse(o => { if (o.isMesh && !FLOORS.includes(o) && !seeThrough(o.material)) SCEN.occ.push(o); });
  }
  resize(); readyMapId = id;
}

// ---------------------------------------------------------------- static batching
// Each map is built from thousands of small meshes, which is pleasant to author but costs one draw call each. Once a map is
// up (and its navigation grid has been rasterised from the individual pieces), we find what never moves by exercising it:
// every mission effect, every scenery animation and a stretch of simulated time. Whatever kept its transform, visibility,
// material and geometry is merged into one mesh per material look (colour goes into vertex colours) and per 4 m cell
// (small cells keep frustum culling and the scope's raycasts cheap). What moves keeps its own mesh, and everything static
// stops recomputing its matrix each frame. Characters get the same treatment: their rigid pieces become a handful of
// skinned meshes on the rig, while the original pieces stay as invisible stand-ins for the scope's raycasts.
const BATCH_CELL = 7;
function loadMap(id) { for (const stage of mapStages(id)) { /* synchronous API for callers with loaded assets */ } }
const NAV_CACHE = new Map();
function exerciseMap(check) {
  const realNow = performance.now.bind(performance); let fake = realNow();
  performance.now = () => fake;
  try {
    for (let k = 0; k < 60; k++) { fake += 370; stepFX(0.05); if (SCEN.K) SCEN.K.update(0.05, fake / 1000); if (k % 6 === 5) check(); }
    for (let i = 0; i < MISSIONS.length; i++) { try { applyTell(i, false); } catch (e) { } }
    check();
    resetProps(); check();
    for (let i = 0; i < MISSIONS.length; i++) { try { applyTell(i, true); } catch (e) { } }
    for (let k = 0; k < 50; k++) { fake += 120; stepFX(0.06); if (SCEN.K) SCEN.K.update(0.06, fake / 1000); if (k % 5 === 4) check(); }
    resetProps(); check();
    for (let k = 0; k < 10; k++) { fake += 400; stepFX(0.05); if (SCEN.K) SCEN.K.update(0.05, fake / 1000); }
    check();
  } finally { performance.now = realNow; }
  FX.length = 0; for (const k in SPAWNED) SPAWNED[k].visible = false;
}
const matSnap = m => m ? [m.color ? m.color.r + ',' + m.color.g + ',' + m.color.b : '', m.emissive ? m.emissive.getHex() : '', m.emissiveIntensity, m.opacity, m.visible, m.map, m.emissiveMap, m.transparent].join('|') : '';
function findDynamic(roots) {
  const objs = []; for (const r of roots) r.traverse(o => objs.push(o));
  const snap = o => [o.position.x, o.position.y, o.position.z, o.quaternion.x, o.quaternion.y, o.quaternion.z, o.quaternion.w, o.scale.x, o.scale.y, o.scale.z, o.visible, o.material || null, o.geometry || null, o.geometry && o.geometry.attributes && o.geometry.attributes.position ? o.geometry.attributes.position.version : 0, o.parent, o.isInstancedMesh ? o.instanceMatrix.version : 0];
  const s0 = objs.map(snap), dyn = new Set();
  const mats = new Set(); for (const o of objs) if (o.material && !Array.isArray(o.material)) mats.add(o.material);
  const m0 = new Map(); for (const m of mats) m0.set(m, matSnap(m));
  const mutated = new Set();
  exerciseMap(() => {
    for (let i = 0; i < objs.length; i++) { if (dyn.has(objs[i])) continue; const a = s0[i], b = snap(objs[i]); for (let k = 0; k < a.length; k++) if (a[k] !== b[k] && !(typeof a[k] === 'number' && Math.abs(a[k] - b[k]) < 1e-6)) { dyn.add(objs[i]); break; } }
    for (const m of mats) if (!mutated.has(m) && matSnap(m) !== m0.get(m)) mutated.add(m);
  });
  // restore anything the exercise left out of place (a reset that does not put a transform back exactly)
  objs.forEach((o, i) => { if (!dyn.has(o)) return; const a = s0[i]; if (a[14] !== o.parent) return; o.position.set(a[0], a[1], a[2]); o.quaternion.set(a[3], a[4], a[5], a[6]); o.scale.set(a[7], a[8], a[9]); o.visible = a[10]; });
  return { dyn, mutated };
}
// materials that differ only by colour share one vertex-coloured material
const MAPS = ['map', 'emissiveMap', 'normalMap', 'roughnessMap', 'metalnessMap', 'alphaMap', 'envMap', 'bumpMap', 'aoMap', 'lightMap'];
const MPROPS = ['type', 'roughness', 'metalness', 'emissiveIntensity', 'opacity', 'transparent', 'side', 'flatShading', 'envMapIntensity', 'toneMapped', 'depthWrite', 'depthTest', 'fog', 'wireframe', 'alphaTest', 'blending', 'polygonOffset', 'polygonOffsetFactor', 'polygonOffsetUnits', 'shadowSide', 'dithering', 'premultipliedAlpha'];
const colorable = m => (m.type === 'MeshStandardMaterial' || m.type === 'MeshBasicMaterial') && !m.vertexColors && !m.skinning && !m.morphTargets && !m.onBeforeCompile.toString().includes('shader') && m.color;
const lookKey = m => MPROPS.map(k => m[k]).join(',') + '|' + (m.emissive ? m.emissive.getHex() : '') + '|' + MAPS.map(k => m[k] ? m[k].uuid : '').join(',');
const usedAttrs = m => { const a = ['position', 'normal']; if (MAPS.some(k => m[k] && k !== 'envMap')) a.push('uv'); if (m.aoMap || m.lightMap) a.push('uv2'); return a; };
// Keep each piece's complete PBR surface in vertex attributes. Skin, cloth, eyes and metal can then share a draw call
// without replacing their roughness, metalness, emission or reflection with a single averaged material.
const SURFACE_PROPS = new Set(['roughness', 'metalness', 'emissiveIntensity', 'envMapIntensity']);
const surfaceKey = m => m.isMeshStandardMaterial
  ? MPROPS.filter(k => !SURFACE_PROPS.has(k)).map(k => m[k]).join(',') + '|' + MAPS.map(k => m[k] ? m[k].uuid : '').join(',')
  : lookKey(m);
function packedSurface(m) {
  m.roughness = m.metalness = m.envMapIntensity = m.emissiveIntensity = 1; m.emissive.setRGB(1, 1, 1);
  m.onBeforeCompile = shader => {
    const vary = 'varying vec3 vSurface; varying vec3 vEmission;\n';
    shader.vertexShader = 'attribute vec3 surface; attribute vec3 emission;\n' + vary + shader.vertexShader;
    shader.vertexShader = shader.vertexShader.replace('#include <begin_vertex>', '#include <begin_vertex>\nvSurface = surface; vEmission = emission;');
    shader.fragmentShader = vary + shader.fragmentShader;
    shader.fragmentShader = shader.fragmentShader.replace('#include <roughnessmap_fragment>', '#include <roughnessmap_fragment>\nroughnessFactor *= vSurface.x;');
    shader.fragmentShader = shader.fragmentShader.replace('#include <metalnessmap_fragment>', '#include <metalnessmap_fragment>\nmetalnessFactor *= vSurface.y;');
    shader.fragmentShader = shader.fragmentShader.replace('vec3 totalEmissiveRadiance = emissive;', 'vec3 totalEmissiveRadiance = emissive * vEmission;');
    shader.fragmentShader = shader.fragmentShader.replace('#include <envmap_physical_pars_fragment>', T.ShaderChunk.envmap_physical_pars_fragment.replace(/\benvMapIntensity\b/g, '(envMapIntensity * vSurface.z)'));
  };
  m.customProgramCacheKey = () => 'mira-packed-surface-v1';
}
function canonMat(cache, m, skin) {
  const key = surfaceKey(m) + (skin ? '|skin' : '');
  let c = cache.get(key); if (c) return c;
  c = m.clone(); c.color.setRGB(1, 1, 1); c.vertexColors = true; if (skin) c.skinning = true; c.userData = { canon: true };
  if (m.isMeshStandardMaterial) packedSurface(c);
  cache.set(key, c); return c;
}
const CHAR_MATS = new Map();
const CHAR_TONE_MATS = new WeakMap();
function characterToneMaterial(material) {
  if (!CHAR_TONE_MATS.has(material)) {
    const variant = material.clone();
    variant.vertexColors = true;
    CHAR_TONE_MATS.set(material, variant);
  }
  return CHAR_TONE_MATS.get(material);
}
// merge meshes into one geometry, positions in the space of `space` (an Object3D) or world; recolor = bake material colours
function mergeMeshes(list, space, names, recolor, skin) {
  const inv = new T.Matrix4(); if (space) inv.copy(space.matrixWorld).invert();
  let nv = 0, ni = 0; for (const it of list) { const g = it.o.geometry; nv += g.attributes.position.count; ni += g.index ? g.index.count : g.attributes.position.count; }
  const out = new T.BufferGeometry(), arrs = {}, sizes = {};
  for (const n of names) { sizes[n] = list[0].o.geometry.attributes[n].itemSize; arrs[n] = new Float32Array(nv * sizes[n]); }
  const col = recolor ? new Float32Array(nv * 3) : null, si = skin ? new Uint16Array(nv * 4) : null, sw = skin ? new Float32Array(nv * 4) : null;
  const surface = recolor && list[0].o.material.isMeshStandardMaterial ? new Float32Array(nv * 3) : null;
  const emission = surface ? new Float32Array(nv * 3) : null;
  const idx = nv > 65535 ? new Uint32Array(ni) : new Uint16Array(ni);
  const M = new T.Matrix4(), N = new T.Matrix3(), v = new T.Vector3(); let vo = 0, io = 0;
  for (const it of list) {
    const o = it.o, g = o.geometry, cnt = g.attributes.position.count;
    M.multiplyMatrices(it.space ? new T.Matrix4().copy(it.space.matrixWorld).invert() : inv, o.matrixWorld); N.getNormalMatrix(M); const flip = M.determinant() < 0;
    for (const n of names) {
      const a = g.attributes[n], d = arrs[n], s = sizes[n];
      if (n === 'position') for (let i = 0; i < cnt; i++) { v.fromBufferAttribute(a, i).applyMatrix4(M); d[(vo + i) * 3] = v.x; d[(vo + i) * 3 + 1] = v.y; d[(vo + i) * 3 + 2] = v.z; }
      else if (n === 'normal') for (let i = 0; i < cnt; i++) { v.fromBufferAttribute(a, i).applyMatrix3(N).normalize(); d[(vo + i) * 3] = v.x; d[(vo + i) * 3 + 1] = v.y; d[(vo + i) * 3 + 2] = v.z; }
      else for (let i = 0; i < cnt; i++) for (let c = 0; c < s; c++) d[(vo + i) * s + c] = a.array[i * s + c];
    }
    if (col) {
      const c = o.material.color, tones = skin && o.userData.characterTones ? g.attributes.color : null;
      for (let i = 0; i < cnt; i++) {
        const k = (vo + i) * 3;
        col[k] = c.r * (tones ? tones.getX(i) : 1);
        col[k + 1] = c.g * (tones ? tones.getY(i) : 1);
        col[k + 2] = c.b * (tones ? tones.getZ(i) : 1);
      }
    }
    if (surface) { const m = o.material; for (let i = vo * 3; i < (vo + cnt) * 3; i += 3) {
      surface[i] = m.roughness; surface[i + 1] = m.metalness; surface[i + 2] = m.envMapIntensity;
      emission[i] = m.emissive.r * m.emissiveIntensity; emission[i + 1] = m.emissive.g * m.emissiveIntensity; emission[i + 2] = m.emissive.b * m.emissiveIntensity;
    } }
    if (si) for (let i = 0; i < cnt; i++) { si[(vo + i) * 4] = it.bone; sw[(vo + i) * 4] = 1; if (it.blend) it.blend(g.attributes.position, i, si, sw, (vo + i) * 4); }
    const n3 = g.index ? g.index.count : cnt;
    for (let t = 0; t < n3; t += 3) for (let c = 0; c < 3; c++) { const k = flip ? (c === 0 ? 0 : 3 - c) : c; idx[io + t + c] = vo + (g.index ? g.index.array[t + k] : t + k); }
    vo += cnt; io += n3;
  }
  for (const n of names) out.setAttribute(n, new T.BufferAttribute(arrs[n], sizes[n]));
  if (col) out.setAttribute('color', new T.BufferAttribute(col, 3));
  if (surface) { out.setAttribute('surface', new T.BufferAttribute(surface, 3)); out.setAttribute('emission', new T.BufferAttribute(emission, 3)); }
  if (si) { out.setAttribute('skinIndex', new T.BufferAttribute(si, 4)); out.setAttribute('skinWeight', new T.BufferAttribute(sw, 4)); }
  out.setIndex(new T.BufferAttribute(idx, 1)); out.computeBoundingSphere(); out.computeBoundingBox(); out.userData.batch = true;
  return out;
}
const mergeable = (o, skip, glass) => o.isMesh && !o.isInstancedMesh && !o.isSkinnedMesh && !Array.isArray(o.material) && o.material && (glass || !o.material.transparent) && o.material.visible !== false && !o.renderOrder && !o.morphTargetInfluences && o.geometry && o.geometry.attributes.position && o.geometry.attributes.normal && !o.geometry.attributes.position.isInterleavedBufferAttribute && o.onBeforeRender === T.Object3D.prototype.onBeforeRender && !(skip && skip.has(o));
const hasAttrs = (g, names) => names.every(n => g.attributes[n] && !g.attributes[n].isInterleavedBufferAttribute);
// how a mesh will be grouped: its look (colour-free when it can be recoloured) and the attributes the merged geometry keeps
function groupSpec(o, mutated) {
  const m = o.material;
  if (colorable(m) && !m.transparent && !(mutated && mutated.has(m))) { const names = usedAttrs(m); if (hasAttrs(o.geometry, names)) return { key: 'L' + surfaceKey(m) + '|' + names.join(','), names, recolor: true }; }
  const names = Object.keys(o.geometry.attributes).sort();
  return { key: 'U' + m.uuid + '|' + names.map(n => n + o.geometry.attributes[n].itemSize).join(','), names, recolor: false };
}
// batch the static scenery under roots; merged meshes go into `holder` (an identity-transform group in world space)
// coplanar faces of different looks that overlap flicker (z-fighting): the smaller of the two pieces is lifted 1 cm off
// the shared plane along its face normal. Only axis-aligned faces are checked; moving pieces are never touched.
const ZF_STEP = 0.01;
function deZfight(roots, isDyn, shown) {
  const A = new T.Vector3(), B = new T.Vector3(), C = new T.Vector3(), N = new T.Vector3(), e1 = new T.Vector3(), e2 = new T.Vector3();
  const buckets = new Map(), metas = [], sz = new T.Vector3(), bb = new T.Box3();
  for (const r of roots) r.traverse(o => {
    if (!o.isMesh || o.isSkinnedMesh || o.isInstancedMesh || o.userData.eid !== undefined || !shown(o)) return;
    const mt = Array.isArray(o.material) ? o.material[0] : o.material, g = o.geometry, P = g && g.attributes.position;
    if (!mt || !P || mt.transparent || mt.depthWrite === false || mt.colorWrite === false || mt.side === T.BackSide || P.count > 6000) return;
    if (mt.polygonOffset && (mt.polygonOffsetFactor || mt.polygonOffsetUnits)) return;
    const I = g.index, col = g.attributes.color, n = I ? I.count : P.count;
    bb.setFromObject(o).getSize(sz);
    const mi = metas.length; metas.push({ o, dyn: isDyn(o), size: sz.x * sz.y * sz.z + 1e-3 * (sz.x * sz.y + sz.y * sz.z + sz.x * sz.z), nudge: new T.Vector3() });
    const look = (mt.color ? mt.color.getHex() : 0) + ':' + (mt.map ? mt.map.id : '') + ':' + (mt.emissive ? mt.emissive.getHex() : '');
    for (let t = 0; t < n; t += 3) {
      const ia = I ? I.getX(t) : t, ib = I ? I.getX(t + 1) : t + 1, ic = I ? I.getX(t + 2) : t + 2;
      A.fromBufferAttribute(P, ia).applyMatrix4(o.matrixWorld); B.fromBufferAttribute(P, ib).applyMatrix4(o.matrixWorld); C.fromBufferAttribute(P, ic).applyMatrix4(o.matrixWorld);
      e1.subVectors(B, A); e2.subVectors(C, A); N.crossVectors(e1, e2); if (N.length() < 0.008) continue; N.normalize();
      let ax = -1; for (let k = 0; k < 3; k++) if (Math.abs(N.getComponent(k)) > 0.999) ax = k;
      if (ax < 0) continue; const sg = N.getComponent(ax) > 0 ? 1 : -1; if (ax === 1 && sg < 0) continue; // undersides are never seen
      const u = (ax + 1) % 3, v = (ax + 2) % 3, off = A.getComponent(ax);
      const tri = [A.getComponent(u), A.getComponent(v), B.getComponent(u), B.getComponent(v), C.getComponent(u), C.getComponent(v)];
      const cc = col ? look + ':' + Math.round(col.getX(ia) * 255) + ',' + Math.round(col.getY(ia) * 255) + ',' + Math.round(col.getZ(ia) * 255) : look;
      const key = ax + ':' + sg + ':' + Math.round(off / 0.004);
      let b = buckets.get(key); if (!b) buckets.set(key, b = []);
      b.push({ mi, tri, off, cc, box: [Math.min(tri[0], tri[2], tri[4]), Math.min(tri[1], tri[3], tri[5]), Math.max(tri[0], tri[2], tri[4]), Math.max(tri[1], tri[3], tri[5])], ax, sg });
    }
  });
  const side = (x1, y1, x2, y2, x3, y3) => (x1 - x3) * (y2 - y3) - (x2 - x3) * (y1 - y3);
  const inTri = (px, py, t) => { const d1 = side(px, py, t[0], t[1], t[2], t[3]), d2 = side(px, py, t[2], t[3], t[4], t[5]), d3 = side(px, py, t[4], t[5], t[0], t[1]); return !((d1 < -1e-9 || d2 < -1e-9 || d3 < -1e-9) && (d1 > 1e-9 || d2 > 1e-9 || d3 > 1e-9)); };
  const done = new Set(); let pairs = 0;
  for (const [key, arr] of buckets) {
    const [ax, sg, k] = key.split(':'); const nb = buckets.get(ax + ':' + sg + ':' + (+k + 1)); const all = nb ? arr.concat(nb) : arr;
    for (let i = 0; i < arr.length; i++) for (let j = i + 1; j < all.length; j++) {
      const a = all[i], b = all[j]; if (a.mi === b.mi || a.cc === b.cc || Math.abs(a.off - b.off) > 0.004) continue;
      const pk = Math.min(a.mi, b.mi) + '-' + Math.max(a.mi, b.mi) + ':' + a.ax + a.sg; if (done.has(pk)) continue;
      const p = a.box, q = b.box, x0 = Math.max(p[0], q[0]), y0 = Math.max(p[1], q[1]), x1 = Math.min(p[2], q[2]), y1 = Math.min(p[3], q[3]);
      if (x1 - x0 < 0.02 || y1 - y0 < 0.02) continue;
      let hit = false; for (let s = 0; s < 9 && !hit; s++) { const px = x0 + (x1 - x0) * ((s % 3) + 0.5) / 3, py = y0 + (y1 - y0) * (((s / 3) | 0) + 0.5) / 3; hit = inTri(px, py, a.tri) && inTri(px, py, b.tri); }
      if (!hit) continue;
      done.add(pk);
      const ma = metas[a.mi], mb = metas[b.mi]; if (ma.dyn && mb.dyn) continue;
      const lift = ma.dyn ? mb : mb.dyn ? ma : ma.size <= mb.size ? ma : mb, lo = lift === ma ? a : b;
      const want = ZF_STEP * lo.sg - (lo.off - (lo === a ? b : a).off); // clear the other face by a full step
      if (Math.abs(want) > Math.abs(lift.nudge.getComponent(lo.ax))) lift.nudge.setComponent(lo.ax, want);
      pairs++;
    }
  }
  let moved = 0; const w = new T.Vector3();
  for (const m of metas) if (m.nudge.lengthSq() > 0) {
    const o = m.o; o.getWorldPosition(w).add(m.nudge); o.parent.worldToLocal(w); o.position.copy(w); o.updateMatrixWorld(true); moved++;
  }
  return { pairs, moved };
}
function batchStatic(roots, holder, skip) {
  const t0 = performance.now(); scene.updateMatrixWorld(true);
  const { dyn, mutated } = findDynamic(roots); scene.updateMatrixWorld(true); const t1 = performance.now();
  const isDyn = o => { for (let p = o; p && p !== scene; p = p.parent) if (dyn.has(p)) return true; return false; };
  const shown = o => { for (let p = o; p && p !== scene; p = p.parent) if (!p.visible) return false; return true; };
  const zf = { pairs: 0, moved: 0, passes: 0 }; // lifting one piece can land it on a third, so repeat until clean
  for (let k = 0; k < (window.__noZf ? 0 : 4); k++) { const r = deZfight(roots, isDyn, shown); zf.passes++; zf.pairs += r.pairs; zf.moved += r.moved; if (!r.pairs) break; }
  if (window.__noBatch) return { zf, ms: [0, 0] }; // test hook: keep the original pieces
  const groups = new Map(), users = new Map(), bs = new T.Sphere(), cache = new Map();
  let n0 = 0, small = 0;
  for (const r of roots) r.traverse(o => {
    if (!o.isMesh) return; n0++;
    if (o.geometry) users.set(o.geometry, (users.get(o.geometry) || 0) + 1);
    if (o.castShadow && o.userData.eid === undefined) { if (!o.geometry.boundingSphere) o.geometry.computeBoundingSphere(); bs.copy(o.geometry.boundingSphere).applyMatrix4(o.matrixWorld); if (bs.radius < 0.18) { o.castShadow = false; small++; } }
    if (!mergeable(o, skip, true) || dyn.has(o) || !shown(o) || o.userData.eid !== undefined) return;
    // the nearest moving ancestor (if any): pieces riding on it are merged in its space and added to it
    let host = null; for (let p = o.parent; p && p !== scene; p = p.parent) if (dyn.has(p)) { host = p; break; }
    if (host) for (let p = o.parent; p !== host; p = p.parent) if (dyn.has(p)) return;
    if (!o.geometry.boundingSphere) o.geometry.computeBoundingSphere(); bs.copy(o.geometry.boundingSphere).applyMatrix4(o.matrixWorld);
    const cell = host ? host.uuid : bs.radius > BATCH_CELL ? 'big' : Math.floor(bs.center.x / BATCH_CELL) + ',' + Math.floor(bs.center.y / 3) + ',' + Math.floor(bs.center.z / BATCH_CELL);
    const sp = groupSpec(o, mutated);
    const key = sp.key + '|' + (o.castShadow ? 1 : 0) + (o.receiveShadow ? 1 : 0) + (o.frustumCulled ? 1 : 0) + '|' + cell;
    if (!groups.has(key)) groups.set(key, { sp, host, list: [] }); groups.get(key).list.push({ o });
  });
  let made = 0, removed = 0;
  for (const { sp, host, list } of groups.values()) {
    if (list.length < 2) continue;
    const o0 = list[0].o, g = mergeMeshes(list, host, sp.names, sp.recolor, false);
    const me = new T.Mesh(g, sp.recolor ? canonMat(cache, o0.material, false) : o0.material); me.castShadow = o0.castShadow; me.receiveShadow = o0.receiveShadow; me.frustumCulled = o0.frustumCulled; me.matrixAutoUpdate = false; me.userData.batch = true; me.userData.noCol = true;
    (host || holder).add(me); made++;
    for (const { o } of list) { o.parent.remove(o); users.set(o.geometry, users.get(o.geometry) - 1); removed++; }
  }
  for (const [g, n] of users) if (n <= 0) g.dispose();
  // static objects stop recomputing their matrices every frame
  let frozen = 0;
  for (const r of roots) r.traverse(o => { if (isDyn(o) || o === holder) return; o.updateMatrix(); o.matrixAutoUpdate = false; frozen++; });
  holder.updateMatrixWorld(true);
  return { zf, meshes: n0, merged: removed, made, dynamic: dyn.size, mutatedMats: mutated.size, frozen, smallCasters: small, ms: [Math.round(t1 - t0), Math.round(performance.now() - t1)] };
}
// a character's rigid pieces become a few skinned meshes (one per look) bound to its rig, one bone per vertex; the pieces
// themselves stay, hidden, for raycasts (props that are shown, hidden or turned stay as they are)
function batchChar(root, B, keep) {
  if (window.__noBatch) return;
  root.updateMatrixWorld(true);
  const extraBones = [B.Lids, B.Brows, B.Jaw, B.EyeL, B.EyeR, B.LeftFingers, B.LeftThumb, B.RightFingers, B.RightThumb];
  const boneList = RIG.bones.map(b => B[b.n]).concat(extraBones).filter(Boolean), boneIx = new Map(boneList.map((b, i) => [b, i])), skip = new Set();
  for (const k of keep) if (k) k.traverse(o => skip.add(o));
  const groups = new Map();
  root.traverse(o => {
    if (!o.isMesh || skip.has(o) || !mergeable(o) || !o.visible) return;
    let b = o.parent; while (b && !boneIx.has(b)) b = b.parent; if (!b) return;
    for (let p = o; p && p !== b; p = p.parent) if (!p.visible) return;
    const sp = groupSpec(o, null), key = sp.key + '|' + (o.castShadow ? 1 : 0);
    if (!groups.has(key)) groups.set(key, { sp, list: [] }); groups.get(key).list.push({ o, space: b, bone: boneIx.get(b) });
  });
  if (!groups.size) return;
  // smooth joints: vertices near a joint along a limb or the spine are shared between the two bones that meet there, so
  // elbows, knees, shoulders and the waist bend as one surface instead of rigid pieces meeting at a crease. That needs the
  // vertices in the character's own space (not each bone's) and real bind inverses.
  const skel = new T.Skeleton(boneList);
  for (const { list } of groups.values()) for (const it of list) { it.space = null; it.blend = jointBlend(it.o, boneList[it.bone], boneIx); }
  const noRay = () => { };
  // a skirt kept out of the batch (the long gown swaps with the seated one): drawn by a skinned copy of its own, while the
  // hidden original still answers the scope's ray; animChar shows and hides the copy through userData.skin
  for (const k of keep) if (k && k.isMesh && k.userData.skirt && boneIx.has(k.parent)) {
    const g = mergeMeshes([{ o: k, space: null, bone: boneIx.get(k.parent), blend: jointBlend(k, k.parent, boneIx) }], root, ['position', 'normal'], false, true);
    g.boundingSphere = new T.Sphere(new T.Vector3(0, 0.6, 0), 1.2);
    const mk = k.material.uuid + '|skin'; let mm = CHAR_MATS.get(mk); if (!mm) { mm = k.material.clone(); mm.skinning = true; CHAR_MATS.set(mk, mm); }
    const sk = new T.SkinnedMesh(g, mm); sk.castShadow = k.castShadow; sk.userData.eid = k.userData.eid; sk.userData.batch = true; sk.raycast = noRay; sk.visible = k.visible;
    root.add(sk); sk.updateMatrixWorld(true); sk.bind(skel, sk.matrixWorld); k.visible = false; k.userData.skin = sk;
  }
  for (const { sp, list } of groups.values()) {
    const o0 = list[0].o, g = mergeMeshes(list, root, sp.names, sp.recolor, true);
    g.boundingSphere = new T.Sphere(new T.Vector3(0, 0.95, 0), 1.45);
    const m = sp.recolor ? canonMat(CHAR_MATS, o0.material, true) : (() => { const k = o0.material.uuid + '|skin'; let c = CHAR_MATS.get(k); if (!c) { c = o0.material.clone(); c.skinning = true; CHAR_MATS.set(k, c); } return c; })();
    const me = new T.SkinnedMesh(g, m); me.castShadow = o0.castShadow; me.receiveShadow = o0.receiveShadow; me.userData.eid = o0.userData.eid; me.userData.batch = true; me.raycast = noRay;
    root.add(me); me.updateMatrixWorld(true); me.bind(skel, me.matrixWorld);
    for (const { o } of list) o.visible = false;
  }
}
// which bones share a joint: a bone blends with its parent at its start and with its one child at its end
const JOINT_UP = { Spine1: 1, Spine2: 1, Neck: 1, LeftArm: 1, RightArm: 1, LeftForeArm: 1, RightForeArm: 1, LeftHand: 1, RightHand: 1, LeftUpLeg: 0.6, RightUpLeg: 0.6, LeftLeg: 1, RightLeg: 1, LeftFoot: 1, RightFoot: 1 };
const JOINT_DOWN = { Hips: 0, Spine: 'Spine1', Spine1: 'Spine2', Neck: 'Head', LeftShoulder: 'LeftArm', RightShoulder: 'RightArm', LeftArm: 'LeftForeArm', RightArm: 'RightForeArm', LeftForeArm: 'LeftHand', RightForeArm: 'RightHand', LeftUpLeg: 'LeftLeg', RightUpLeg: 'RightLeg', LeftLeg: 'LeftFoot', RightLeg: 'RightFoot' };
const JOINT_R = 6; // cm on each side of a joint
// a skirt on the hips: its lower part on each side shares weight with that side's thigh, so it swings with the legs
// (more towards the hem, up to 0.86 on short skirts) instead of the legs coming out through it
function skirtBlend(o, B, boneIx) {
  const toHips = new T.Matrix4().copy(B.Hips.matrixWorld).invert().multiply(o.matrixWorld), v = new T.Vector3(), il = boneIx.get(B.LeftUpLeg), ir = boneIx.get(B.RightUpLeg);
  const ss = (a, b, x) => { const t = Math.min(1, Math.max(0, (x - a) / (b - a))); return t * t * (3 - 2 * t); };
  const sk = o.userData.skirtKind, short = sk === 'short' || sk === 'flared';
  return (pos, i, si, sw, k) => {
    v.fromBufferAttribute(pos, i).applyMatrix4(toHips);
    const f = (short ? 0.94 : 0.82) * ss(2, short ? -34 : -52, v.y), l = f * ss(-4.2, 4.2, v.x), r = f - l;
    si[k + 1] = il; sw[k + 1] = l; si[k + 2] = ir; sw[k + 2] = r; sw[k] = 1 - f;
  };
}
function jointBlend(o, bone, boneIx) {
  if (o.geometry.attributes.expression) return expressionBlend(o.geometry,bone,boneIx);
  if (o.userData.handMesh) return handBlend(o, bone, boneIx);
  if (o.userData.coatSkirt && bone.name === 'Hips') return coatBlend(o, bone, boneIx);
  if (o.userData.trousers) return trousersBlend(o, bone, boneIx);
  if (o.userData.sleeve || o.userData.skinLeg) return limbBlend(bone,boneIx,o.userData.skinLeg);
  if (o.userData.dressChest) return dressChestBlend(bone,boneIx);
  if (o.userData.fabricTorso) return fabricTorsoBlend(o, bone, boneIx);
  if (o.userData.rigid) return null;
  if (o.userData.skirt && bone.name === 'Hips') return skirtBlend(o, { Hips: bone, LeftUpLeg: bone.children.find(c => c.name === 'LeftUpLeg'), RightUpLeg: bone.children.find(c => c.name === 'RightUpLeg') }, boneIx);
  const up = JOINT_UP[bone.name] && bone.parent && boneIx.has(bone.parent) ? bone.parent : null;
  const dn = JOINT_DOWN[bone.name] ? bone.children.find(c => c.name === JOINT_DOWN[bone.name]) : null;
  if (!up && !dn) return null;
  const toBone = new T.Matrix4().copy(bone.matrixWorld).invert().multiply(o.matrixWorld), v = new T.Vector3();
  const dir = (dn || bone.children.find(c => boneIx.has(c)) || { position: new T.Vector3(0, 1, 0) }).position.clone(), L = dir.length(); dir.normalize();
  const ku = (JOINT_UP[bone.name] || 0) * 0.5, iu = up && boneIx.get(up), id = dn && boneIx.get(dn);
  return (pos, i, si, sw, k) => {
    const d = v.fromBufferAttribute(pos, i).applyMatrix4(toBone).dot(dir);
    let wu = up ? Math.min(1, Math.max(0, 0.5 - 0.5 * d / JOINT_R)) * ku * 2 : 0, wd = dn ? Math.min(1, Math.max(0, 0.5 + 0.5 * (d - L) / JOINT_R)) : 0;
    wu = Math.min(wu, 0.5); wd = Math.min(wd, 0.5);
    if (wu > 0) { si[k + 1] = iu; sw[k + 1] = wu; } if (wd > 0) { si[k + 2] = id; sw[k + 2] = wd; }
    sw[k] = 1 - wu - wd;
  };
}
function disposeBatched(o) {
  const skeletons = new Set();
  o.traverse(n => { if (n.isMesh && n.geometry && n.geometry.userData.batch) n.geometry.dispose(); if (n.skeleton) skeletons.add(n.skeleton); });
  // All meshes of a person share one skeleton; its GPU bone texture is owned by that person, not the cached materials.
  for (const s of skeletons) s.dispose();
}

// ---------------------------------------------------------------- cameras
const iso = new T.OrthographicCamera(-10, 10, 10, -10, 0.1, 400);
const isoState = { tx: 0, tz: 0, ty: 0, zoom: 9.5, az: -0.55 };
const wide = new T.PerspectiveCamera(46, 1, 0.5, 500);
const scopeCam = new T.PerspectiveCamera(6, 1, 0.5, 500);
wide.position.copy(SNIPER_POS); scopeCam.position.copy(SNIPER_POS);
// A small foreground scene shares the composer's color/depth buffer: four draws, no extra render target.
const SNIPER_SCENE = new T.Scene(), SNIPER_STAGE = new T.Group(); SNIPER_SCENE.add(SNIPER_STAGE);
const SNIPER_VIEW = makeSniperView(SNIPER_STAGE);
const SNIPER_LIGHTS = {
  amb: new T.AmbientLight(0xb8c8e0, .5),
  key: new T.DirectionalLight(0xffe5ca, 1.7),
  rim: new T.DirectionalLight(0x8ab5ff, .8),
  flash: new T.PointLight(0xffb45a, 0, 5, 1.6),
};
SNIPER_STAGE.add(SNIPER_LIGHTS.amb);
SNIPER_LIGHTS.key.position.set(-2, 3, 2); SNIPER_LIGHTS.key.target = SNIPER_STAGE; SNIPER_STAGE.add(SNIPER_LIGHTS.key);
SNIPER_LIGHTS.rim.position.set(3, 1, -2); SNIPER_LIGHTS.rim.target = SNIPER_STAGE; SNIPER_STAGE.add(SNIPER_LIGHTS.rim);
SNIPER_LIGHTS.flash.position.set(.4, -.3, -3.5); SNIPER_STAGE.add(SNIPER_LIGHTS.flash);
let activeCam = iso;
const MAX_SCENE_PIXELS = 3686400;
function renderPixelRatio(width, height, profile) {
  return Math.min((window.devicePixelRatio || 1) * profile.scale, profile.dpr * profile.scale,
    Math.sqrt(MAX_SCENE_PIXELS / Math.max(1,width*height)));
}
function resize() {
  const w = innerWidth, h = innerHeight, q = quality.snapshot();
  const pixelRatio = renderPixelRatio(w, h, q); if (renderer.getPixelRatio() !== pixelRatio) renderer.setPixelRatio(pixelRatio);
  renderer.setSize(w, h, false);
  const a = w / h;
  { const sh = iso.userData.sh || 0; iso.left = -isoState.zoom * a; iso.right = isoState.zoom * a; iso.top = isoState.zoom * (1 - sh); iso.bottom = -isoState.zoom * (1 + sh); iso.updateProjectionMatrix(); }
  wide.aspect = a; fitWide(a); wide.updateProjectionMatrix();
  scopeCam.aspect = a; scopeCam.updateProjectionMatrix();
  resizePost();
}
addEventListener('resize', resize);
function placeIso(dt, instant) {
  const k = instant ? 1 : 1 - Math.exp(-dt * 4);
  iso.userData.tx = (iso.userData.tx ?? isoState.tx) + (isoState.tx - (iso.userData.tx ?? isoState.tx)) * k;
  iso.userData.tz = (iso.userData.tz ?? isoState.tz) + (isoState.tz - (iso.userData.tz ?? isoState.tz)) * k;
  iso.userData.ty = (iso.userData.ty ?? isoState.ty) + (isoState.ty - (iso.userData.ty ?? isoState.ty)) * k;
  const tx = iso.userData.tx, tz = iso.userData.tz, ty = iso.userData.ty;
  iso.position.set(tx + Math.sin(isoState.az) * 30, ty + 30 * (isoState.elev || 1), tz + Math.cos(isoState.az) * 30);
  iso.lookAt(tx, ty, tz);
  // isoState.sh lifts the subject off the middle of the screen (0 = centred, 0.5 = halfway to the top): the end-of-round card
  // covers the lower half, so the agent is framed in the free space above it
  const sh0 = iso.userData.sh || 0, sh = Math.abs((isoState.sh || 0) - sh0) < 0.002 ? (isoState.sh || 0) : sh0 + ((isoState.sh || 0) - sh0) * k; iso.userData.sh = sh;
  const a = innerWidth / innerHeight;
  if (iso.top !== isoState.zoom * (1 - sh) || iso.right !== isoState.zoom * a) { iso.left = -isoState.zoom * a; iso.right = isoState.zoom * a; iso.top = isoState.zoom * (1 - sh); iso.bottom = -isoState.zoom * (1 + sh); iso.updateProjectionMatrix(); }
}

// ---------------------------------------------------------------- post-processing: bloom, diorama focus, grade, AA
const FinalShader = {
  uniforms: { tDiffuse: { value: null }, res: { value: new T.Vector2(1, 1) }, focus: { value: 0.5 }, tilt: { value: 1 }, blurAll: { value: 0 }, blurSteps: { value: 16 }, exposure: { value: 1.0 }, vig: { value: 0.32 }, time: { value: 0 }, dither: { value: 1 } },
  vertexShader: 'varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }',
  fragmentShader: `
    uniform sampler2D tDiffuse; uniform vec2 res; uniform float focus, tilt, blurAll, blurSteps, exposure, vig, time, dither; varying vec2 vUv;
    vec3 aces(vec3 x){ return clamp((x*(2.51*x+0.03))/(x*(2.43*x+0.59)+0.14), 0.0, 1.0); }
    vec3 toSRGB(vec3 c){ return mix(c*12.92, 1.055*pow(c, vec3(1.0/2.4))-0.055, step(0.0031308, c)); }
    float hash(vec2 p){ return fract(sin(dot(p, vec2(12.9898, 78.233))) * 43758.5453); }
    void main(){
      float d = abs(vUv.y - focus);
      float r = max(smoothstep(0.14, 0.6, d) * tilt, blurAll) * 6.0;
      vec3 col = texture2D(tDiffuse, vUv).rgb;
      if (r > 0.25) {
        vec3 acc = col; float w = 1.0;
        for (int i = 0; i < 16; i++) { float fi = float(i); if (fi >= blurSteps) break; float a = fi * 2.39996; float rr = sqrt((fi + 0.5) / blurSteps) * r; acc += texture2D(tDiffuse, vUv + vec2(cos(a), sin(a)) * rr / res).rgb; w += 1.0; }
        col = acc / w;
      }
      col = aces(col * exposure);
      col = toSRGB(col);
      float l = dot(col, vec3(0.299, 0.587, 0.114));
      col = mix(col, col * vec3(1.05, 1.0, 0.92), smoothstep(0.35, 1.0, l) * 0.55);
      col += vec3(0.0, 0.006, 0.022) * (1.0 - l);
      col = mix(vec3(l), col, 1.06);
      vec2 q = vUv - 0.5; q.x *= res.x / res.y;
      col *= 1.0 - vig * smoothstep(0.35, 1.05, length(q));
      col = clamp(col, 0.0, 1.0);
      float outLuma = dot(col, vec3(0.299, 0.587, 0.114));
      if (dither > 0.5) col += (hash(vUv * res + time) - 0.5) / 255.0;
      gl_FragColor = vec4(col, outLuma);
    }`,
};
let composer = null, renderPass = null, bloomPass = null, finalPass = null, fxaaPass = null, blurPass = null, ldrTarget = null, postMS = 0;
// Blur is sampled before grading. Its target can shrink independently of the scene/HUD.
function makeBlurPass() {
  const uniforms = T.UniformsUtils.clone(FinalShader.uniforms);
  const fragmentShader = FinalShader.fragmentShader.replace('col = aces(col * exposure);', 'gl_FragColor = vec4(col, 1.0); return; col = aces(col * exposure);');
  const material = new T.ShaderMaterial({ uniforms, vertexShader: FinalShader.vertexShader, fragmentShader });
  const target = new T.WebGLRenderTarget(1, 1, { type: composer.renderTarget1.texture.type, depthBuffer: false });
  const quad = new T.FullScreenQuad(material);
  return { enabled: true, needsSwap: false, target, material, uniforms,
    setSize(w, h) { const q = quality.snapshot(); target.setSize(Math.max(1, Math.round(w * q.blur)), Math.max(1, Math.round(h * q.blur))); },
    render(r, write, read) { uniforms.tDiffuse.value = read.texture; r.setRenderTarget(target); quad.render(r); },
    dispose() { target.dispose(); material.dispose(); }
  };
}
// High-quality FXAA 3.11 (preset 29) reading true perceptual luma from FinalShader's alpha channel,
// running after tone-mapping to clean HDR/specular/shadow/diagonal edges even alongside MSAA, with dithering last.
function makeFxaaPass(msaaSamples) {
  const fragmentShader = T.FXAAShader.fragmentShader
    .replace('#define FXAA_QUALITY_PRESET 12', '#define FXAA_QUALITY_PRESET 29')
    .replace('#define FXAA_GREEN_AS_LUMA 1', '#define FXAA_GREEN_AS_LUMA 0')
    .replace('uniform vec2 resolution;', 'uniform vec2 resolution; uniform vec2 res; uniform float subpix; uniform float edgeThreshold; uniform float edgeThresholdMin; uniform float time;')
    .replace(/void main\(\) \{[\s\S]*$/, `float fxaaHash(vec2 p){ return fract(sin(dot(p, vec2(12.9898, 78.233))) * 43758.5453); }
    void main() {
      vec3 c = FxaaPixelShader(
        vUv, vec4(0.0), tDiffuse, tDiffuse, tDiffuse,
        resolution, vec4(0.0), vec4(0.0), vec4(0.0),
        subpix, edgeThreshold, edgeThresholdMin,
        0.0, 0.0, 0.0, vec4(0.0)
      ).rgb;
      c += (fxaaHash(vUv * res + time) - 0.5) / 255.0;
      gl_FragColor = vec4(c, 1.0);
    }`);
  const pass = new T.ShaderPass({
    uniforms: {
      tDiffuse: { value: null },
      resolution: { value: new T.Vector2(1 / 1024, 1 / 512) },
      res: { value: new T.Vector2(1024, 512) },
      subpix: { value: msaaSamples >= 4 ? 0.35 : msaaSamples > 0 ? 0.55 : 0.75 },
      edgeThreshold: { value: 0.125 },
      edgeThresholdMin: { value: 0.0312 },
      time: { value: 0 },
    },
    vertexShader: T.FXAAShader.vertexShader,
    fragmentShader,
  });
  return pass;
}
function setupPost(samples = quality.snapshot().samples) {
  try {
    if (!T.EffectComposer || !T.RenderPass || !T.UnrealBloomPass || !T.ShaderPass) return;
    const q = quality.snapshot(), pr = renderer.getPixelRatio();
    const cw = Math.max(1, Math.floor(innerWidth * pr)), ch = Math.max(1, Math.floor(innerHeight * pr));
    const hdr = renderer.capabilities.isWebGL2 ? renderer.extensions.has('EXT_color_buffer_float') : renderer.extensions.has('EXT_color_buffer_half_float');
    const ro = { type: hdr ? T.HalfFloatType : T.UnsignedByteType, format: T.RGBAFormat, minFilter: T.LinearFilter, magFilter: T.LinearFilter, stencilBuffer: true };
    postMS = renderer.capabilities.isWebGL2 && T.WebGLMultisampleRenderTarget ? Math.min(samples, renderer.capabilities.maxSamples || 0) : 0;
    const rt = postMS ? Object.assign(new T.WebGLMultisampleRenderTarget(cw, ch, ro), { samples: postMS }) : new T.WebGLRenderTarget(cw, ch, ro);
    composer = new T.EffectComposer(renderer, rt);
    renderPass = new T.RenderPass(scene, activeCam);
    bloomPass = new T.UnrealBloomPass(new T.Vector2(1, 1), SCEN.id === 0 && NIGHT.on ? 1 : (SCEN.sc?.ambiente?.bloom ?? .55), .5, 1.5);
    // UnrealBloomPass internally halves its input dimensions. Keep its actual first mip at q.bloom.
    const bloomSize = bloomPass.setSize.bind(bloomPass);
    bloomPass.setSize = (w, h) => bloomSize(Math.max(2, Math.round(w * q.bloom * 2)), Math.max(2, Math.round(h * q.bloom * 2)));
    bloomPass.enabled = q.bloom > 0;
    blurPass = makeBlurPass(); blurPass.enabled = q.blur > 0;
    finalPass = new T.ShaderPass(FinalShader);
    finalPass.material.fragmentShader = q.blur === 1 ? FinalShader.fragmentShader : FinalShader.fragmentShader.replace('uniform sampler2D tDiffuse;', 'uniform sampler2D tDiffuse; uniform sampler2D tBlur; uniform float useBlur;').replace(/if \(r > 0\.25\) \{[\s\S]*?col = acc \/ w;\n      \}/, 'if (r > 0.25 && useBlur > 0.5) col = mix(col, texture2D(tBlur, vUv).rgb, smoothstep(0.25, 1.6, r));');
    finalPass.uniforms.tBlur = { value: blurPass.target.texture }; finalPass.uniforms.useBlur = { value: q.blur > 0 ? 1 : 0 };
    composer.addPass(renderPass);
    composer.addPass({ enabled: true, needsSwap: false, setSize() {}, render(r, write, read) { if (SNIPER_VIEW.visible) renderSniperForeground(r, read); } });
    composer.addPass(bloomPass); composer.addPass(blurPass); composer.addPass(finalPass);
    fxaaPass = null; ldrTarget = null;
    if (T.FXAAShader) {
      ldrTarget = new T.WebGLRenderTarget(cw, ch, { format: T.RGBAFormat, type: T.UnsignedByteType, minFilter: T.LinearFilter, magFilter: T.LinearFilter, depthBuffer: false, stencilBuffer: false });
      const origFinal = finalPass.render.bind(finalPass);
      finalPass.needsSwap = false;
      finalPass.render = (r, write, read, dt, mask) => origFinal(r, ldrTarget, read, dt, mask);
      fxaaPass = makeFxaaPass(postMS);
      const origFxaa = fxaaPass.render.bind(fxaaPass);
      fxaaPass.needsSwap = false;
      fxaaPass.render = (r, write, read, dt, mask) => origFxaa(r, write, ldrTarget, dt, mask);
      composer.addPass(fxaaPass);
    }
    finalPass.uniforms.dither.value = fxaaPass ? 0 : 1;
    renderer.toneMapping = T.NoToneMapping; renderer.outputEncoding = T.LinearEncoding;
    resizePost();
  } catch (e) { console.warn('post off', e); disposePost(); renderer.toneMapping = T.ACESFilmicToneMapping; renderer.outputEncoding = T.sRGBEncoding; }
}
function disposePost() {
  if (!composer) return;
  composer.renderTarget1.dispose(); composer.renderTarget2.dispose();
  if (composer.copyPass?.material) composer.copyPass.material.dispose();
  if (bloomPass) {
    bloomPass.dispose();
    [bloomPass.materialHighPassFilter, bloomPass.compositeMaterial, bloomPass.materialCopy, bloomPass.basic, ...(bloomPass.separableBlurMaterials || [])].forEach(m => m?.dispose());
  }
  blurPass?.dispose(); ldrTarget?.dispose(); ldrTarget = null; finalPass?.material.dispose(); fxaaPass?.material.dispose(); composer = null;
}
function rebuildPost(samples) { disposePost(); setupPost(samples); }
function resizePost() {
  if (!composer) return;
  const pr = renderer.getPixelRatio();
  const cw = Math.max(1, Math.floor(innerWidth * pr)), ch = Math.max(1, Math.floor(innerHeight * pr));
  composer.setPixelRatio(1); composer.setSize(cw, ch);
  if (ldrTarget) ldrTarget.setSize(cw, ch);
  finalPass.uniforms.res.value.set(cw, ch);
  blurPass.uniforms.res.value.copy(finalPass.uniforms.res.value);
  if (fxaaPass) {
    fxaaPass.uniforms.resolution.value.set(1 / cw, 1 / ch);
    fxaaPass.uniforms.res.value.set(cw, ch);
  }
}
function applyQuality() {
  if ($('#qualitySel')) $('#qualitySel').value = quality.mode;
  const q = quality.snapshot();
  renderer.setPixelRatio(renderPixelRatio(innerWidth,innerHeight,q));
  if (sun.shadow.mapSize.x !== q.shadow) { sun.shadow.mapSize.setScalar(q.shadow); if (sun.shadow.map) { sun.shadow.map.dispose(); sun.shadow.map = null; } }
  renderer.shadowMap.autoUpdate = true; renderer.shadowMap.needsUpdate = true;
  fitShadowBounds();
  rebuildPost(q.samples); resize();
}
// Kept for test compatibility. Adaptive decisions use raw RAF timestamps in Quality instead.
const FPS = { t: 0, n: 0, low: 0, lv: 0, f: 0 };
// Pooled 3D ballistic shot effects (supersonic tracer, vapor trail, impact flash/dust, barrel smoke): zero per-shot GPU allocations.
const SHOT_FX = (() => {
  const group = new T.Group(); group.name = 'sniper-shot-fx'; group.userData.noCol = true; scene.add(group);
  const puffTex = canvasTex(64, 64, (g, w, h) => {
    const gr = g.createRadialGradient(w / 2, h / 2, 0, w / 2, h / 2, w / 2);
    gr.addColorStop(0, 'rgba(255,255,255,.95)');
    gr.addColorStop(0.32, 'rgba(240,242,248,.55)');
    gr.addColorStop(0.7, 'rgba(210,216,228,.16)');
    gr.addColorStop(1, 'rgba(200,206,220,0)');
    g.fillStyle = gr; g.fillRect(0, 0, w, h);
  });
  const unitCyl = new T.CylinderGeometry(1, 1, 1, 6, 1, true);
  const tracerMat = new T.MeshBasicMaterial({ color: new T.Color(0xffe69a).multiplyScalar(2.4), transparent: true, opacity: 0, depthWrite: false, blending: T.AdditiveBlending, toneMapped: false });
  const tracer = new T.Mesh(unitCyl, tracerMat); tracer.visible = false; tracer.frustumCulled = false; group.add(tracer);
  const vaporMat = new T.MeshBasicMaterial({ color: 0xf0f5fc, transparent: true, opacity: 0, depthWrite: false, toneMapped: false });
  const vapor = new T.Mesh(unitCyl, vaporMat); vapor.visible = false; vapor.frustumCulled = false; group.add(vapor);
  const flashMat = new T.SpriteMaterial({ map: puffTex, color: new T.Color(0xffd98a).multiplyScalar(2.2), transparent: true, opacity: 0, depthWrite: false, blending: T.AdditiveBlending, toneMapped: false });
  const impactFlash = new T.Sprite(flashMat); impactFlash.visible = false; group.add(impactFlash);
  const puffs = Array.from({ length: 8 }, () => {
    const m = new T.SpriteMaterial({ map: puffTex, color: 0x9c9488, transparent: true, opacity: 0, depthWrite: false });
    const s = new T.Sprite(m); s.visible = false; group.add(s);
    return { s, m, v: new T.Vector3(), life: 0, t: 0, r0: .22, r1: .82 };
  });
  const smokes = Array.from({ length: 6 }, () => {
    const m = new T.SpriteMaterial({ map: puffTex, color: 0xcbd2dc, transparent: true, opacity: 0, depthWrite: false });
    const s = new T.Sprite(m); s.visible = false; group.add(s);
    return { s, m, v: new T.Vector3(), life: 0, t: 0, delay: 0, r0: .08, r1: .55 };
  });
  return {
    group, tracer, tracerMat, vapor, vaporMat, impactFlash, flashMat, puffs, smokes,
    active: false, t: 0, flightT: .055, impactDone: false,
    start: new T.Vector3(), end: new T.Vector3(), dir: new T.Vector3(), dist: 0, wind: 0,
    q: new T.Quaternion(), up: new T.Vector3(0, 1, 0), tmp: new T.Vector3(), right: new T.Vector3(),
  };
})();
function resetShotFX() {
  SHOT_FX.active = false; SHOT_FX.tracer.visible = false; SHOT_FX.vapor.visible = false; SHOT_FX.impactFlash.visible = false;
  for (const p of SHOT_FX.puffs) { p.s.visible = false; p.t = p.life = 0; }
  for (const p of SHOT_FX.smokes) { p.s.visible = false; p.t = p.life = 0; }
}
function spawnShotFX(hitPoint) {
  if (!hitPoint) return;
  const fx = SHOT_FX;
  fx.dir.copy(hitPoint).sub(SNIPER_POS);
  fx.dist = Math.max(1, fx.dir.length());
  fx.dir.divideScalar(fx.dist);
  // Start slightly forward, right and below the eye so the streak emerges naturally from the rifle barrel.
  fx.right.crossVectors(fx.dir, fx.up).normalize();
  fx.start.copy(SNIPER_POS).addScaledVector(fx.dir, 1.8).addScaledVector(fx.right, .12);
  fx.start.y -= .10;
  fx.end.copy(hitPoint);
  fx.dir.copy(fx.end).sub(fx.start);
  fx.dist = Math.max(.5, fx.dir.length());
  fx.dir.divideScalar(fx.dist);
  fx.q.setFromUnitVectors(fx.up, fx.dir);
  fx.flightT = T.MathUtils.clamp(fx.dist / 850, .048, .09);
  fx.t = 0; fx.impactDone = false; fx.active = true; fx.wind = snip.wind || 0;
  fx.tracer.quaternion.copy(fx.q); fx.vapor.quaternion.copy(fx.q);
  // Residual curling smoke puffs from the muzzle in world space
  for (let i = 0; i < fx.smokes.length; i++) {
    const p = fx.smokes[i];
    p.delay = i * .16; p.t = 0; p.life = 1.6 + Math.random() * .9;
    p.r0 = .08 + Math.random() * .04; p.r1 = .45 + Math.random() * .25;
    p.s.position.copy(fx.start).addScaledVector(fx.dir, .15 + i * .06);
    p.v.set(fx.wind * .14 + (Math.random() - .5) * .08, .22 + Math.random() * .14, (Math.random() - .5) * .08);
    p.s.visible = false;
  }
}
function stepShotFX(dt) {
  const fx = SHOT_FX;
  if (!fx.active) return;
  fx.t += dt;
  let any = false;
  // 1. Supersonic tracer streak during flight
  const u = Math.min(1, fx.t / fx.flightT);
  if (fx.t <= fx.flightT + .045) {
    const segLen = Math.min(fx.dist, Math.max(4.5, fx.dist * .34));
    const head = u * fx.dist, tail = Math.max(0, head - segLen);
    const len = Math.max(.2, head - tail);
    fx.tracer.position.copy(fx.start).addScaledVector(fx.dir, (head + tail) * .5);
    fx.tracer.scale.set(.045, len, .045);
    fx.tracerMat.opacity = (1 - Math.max(0, (fx.t - fx.flightT) / .045)) * .95;
    fx.tracer.visible = fx.tracerMat.opacity > .01;
    any = true;
  } else fx.tracer.visible = false;
  // 2. Condensing vapor trail stretching behind the bullet and drifting softly with wind
  const vaporLife = 1.25;
  if (fx.t < vaporLife) {
    const head = Math.min(1, fx.t / fx.flightT) * fx.dist;
    const age = fx.t / vaporLife;
    const rad = .036 + age * .065;
    fx.vapor.position.copy(fx.start).addScaledVector(fx.dir, head * .5);
    fx.vapor.position.x += fx.wind * .08 * fx.t;
    fx.vapor.position.y += .05 * fx.t;
    fx.vapor.scale.set(rad, Math.max(.1, head), rad);
    fx.vaporMat.opacity = Math.min(1, fx.t * 28) * Math.pow(1 - age, 1.5) * .48;
    fx.vapor.visible = fx.vaporMat.opacity > .005;
    any = true;
  } else fx.vapor.visible = false;
  // 3. Timed impact flash + expanding dust/mist puffs cleanly in front of hit.point
  if (!fx.impactDone && fx.t >= fx.flightT) {
    fx.impactDone = true;
    fx.impactFlash.position.copy(fx.end).addScaledVector(fx.dir, -.42);
    for (let i = 0; i < fx.puffs.length; i++) {
      const p = fx.puffs[i], a = (i / fx.puffs.length) * Math.PI * 2 + Math.random() * .5;
      const spd = .75 + Math.random() * 1.1;
      p.t = 0; p.life = .65 + Math.random() * .35;
      p.r0 = .28 + Math.random() * .12; p.r1 = .92 + Math.random() * .38;
      p.s.position.copy(fx.end).addScaledVector(fx.dir, -.42);
      p.v.set(Math.cos(a) * spd + fx.wind * .2, .35 + Math.random() * .5, Math.sin(a) * spd);
      p.s.visible = true;
    }
  }
  const impT = fx.t - fx.flightT;
  if (impT >= 0 && impT < .12) {
    const k = impT / .12;
    fx.impactFlash.scale.setScalar(.65 + k * .95);
    fx.flashMat.opacity = (1 - k) * .95;
    fx.impactFlash.visible = true;
    any = true;
  } else fx.impactFlash.visible = false;
  for (const p of fx.puffs) {
    if (p.life <= 0 || p.t >= p.life) { p.s.visible = false; continue; }
    p.t += dt;
    const k = p.t / p.life;
    if (k >= 1) { p.s.visible = false; continue; }
    p.v.multiplyScalar(Math.exp(-dt * 2.5));
    p.s.position.addScaledVector(p.v, dt);
    p.s.scale.setScalar(T.MathUtils.lerp(p.r0, p.r1, Math.sqrt(k)));
    p.m.opacity = Math.min(1, k * 8) * Math.pow(1 - k, 1.4) * .55;
    p.s.visible = true;
    any = true;
  }
  // 4. Residual barrel smoke plume
  for (const p of fx.smokes) {
    if (p.life <= 0) continue;
    if (fx.t < p.delay) { any = true; continue; }
    p.t += dt;
    const k = p.t / p.life;
    if (k >= 1) { p.s.visible = false; continue; }
    p.s.position.addScaledVector(p.v, dt);
    p.s.scale.setScalar(T.MathUtils.lerp(p.r0, p.r1, k));
    p.m.opacity = Math.min(1, k * 5) * Math.pow(1 - k, 1.6) * .22;
    p.s.visible = true;
    any = true;
  }
  if (!any) fx.active = false;
}
function renderSniperForeground(r, target) {
  SNIPER_STAGE.position.copy(wide.position); SNIPER_STAGE.quaternion.copy(wide.quaternion);
  SNIPER_SCENE.environment = scene.environment;
  // Match foreground rifle/hands lighting to the active scenario, night mode, blackout, and muzzle flash.
  const dark = blackoutAt(currentState()), dim = 1 - dark * .82;
  const night = !SCEN.id && NIGHT.on;
  SNIPER_LIGHTS.amb.color.copy(hemi.color).lerp(hemi.groundColor, .35);
  SNIPER_LIGHTS.amb.intensity = (night ? .45 : Math.max(.35, hemi.intensity * 1.1)) * dim;
  SNIPER_LIGHTS.key.color.copy(sun.color);
  SNIPER_LIGHTS.key.intensity = (night ? .75 : T.MathUtils.clamp(sun.intensity * .85, .75, 1.75)) * dim;
  SNIPER_LIGHTS.rim.color.copy(fill.color);
  SNIPER_LIGHTS.rim.intensity = (night ? .95 : Math.max(.45, fill.intensity * 1.4)) * dim;
  SNIPER_LIGHTS.flash.intensity = NEST_FX.flashT > 0 ? (NEST_FX.flashT / .09) * 4.5 : 0;
  const auto = r.autoClear; r.autoClear = false;
  try { r.setRenderTarget(target); r.clearDepth(); r.render(SNIPER_SCENE, wide); }
  finally { r.autoClear = auto; }
}
function renderFrame(dt, opts) {
  const observing = G.screen === 'game' && G.role === 's';
  SNIPER_VIEW.visible = activeCam === wide && observing && !snip.scoped;
  NEST_FX.worldRifle.visible = !observing;
  if (!composer) { renderer.render(scene, activeCam); if (SNIPER_VIEW.visible) renderSniperForeground(renderer, null); return; }
  renderPass.camera = activeCam;
  const q = quality.snapshot(), u = finalPass.uniforms;
  u.time.value = (u.time.value + 1) % 1000;
  if (fxaaPass) fxaaPass.uniforms.time.value = u.time.value;
  u.tilt.value = q.blur ? opts.tilt : 0; u.blurAll.value = q.blur ? opts.blurAll : 0;
  u.focus.value = opts.focus; u.vig.value = opts.vig; u.exposure.value = opts.exposure;
  for (const name of ['tilt', 'blurAll', 'focus']) blurPass.uniforms[name].value = u[name].value;
  // No blur pass is needed in a scope: both radii are zero.
  blurPass.enabled = q.blur > 0 && q.blur < 1 && (opts.tilt > 0 || opts.blurAll > 0);
  u.useBlur.value = blurPass.enabled ? 1 : 0;
  composer.render(dt);
}

// A conservative LOD: only explicitly non-collidable particle systems. Mesh silhouettes and hit geometry never change.
const DECOR_LOD = []; let decorRoot = null;
function updateDecorativeDetail(dt) {
  const root = SCEN.id === 0 ? MAP0?.objs : SCEN.root ? [SCEN.root] : [];
  if (decorRoot !== (SCEN.root || MAP0)) {
    DECOR_LOD.length = 0; decorRoot = SCEN.root || MAP0;
    for (const r of root || []) r.traverse(o => { if (o.isPoints && o.userData.noCol && o.geometry?.attributes.position) DECOR_LOD.push({ mesh: o, count: o.geometry.attributes.position.count, current: 1 }); });
  }
  const q = quality.snapshot(), zoomed = activeCam === scopeCam;
  const center = tmpV;
  for (const entry of DECOR_LOD) {
    const o = entry.mesh, count = entry.count;
    if (!o.geometry.boundingSphere) o.geometry.computeBoundingSphere();
    const sphere = o.geometry.boundingSphere; center.copy(sphere.center).applyMatrix4(o.matrixWorld).applyMatrix4(activeCam.matrixWorldInverse);
    const radius = sphere.radius * o.matrixWorld.getMaxScaleOnAxis();
    const pixels = activeCam.isPerspectiveCamera ? radius * innerHeight / Math.max(.01, -center.z * Math.tan(T.MathUtils.degToRad(activeCam.fov / 2))) : radius * innerHeight / Math.max(.01, activeCam.top - activeCam.bottom);
    const target = zoomed ? 1 : q.detail + (1 - q.detail) * T.MathUtils.clamp((pixels - 80) / 240, 0, 1);
    o.userData.decorInterval = zoomed || target > .95 ? 0 : target > .6 ? 1 / 30 : 1 / 20;
    if (zoomed) entry.current = 1;
    entry.current += (target - entry.current) * (1 - Math.exp(-dt * 3));
    o.geometry.setDrawRange(0, Math.max(1, Math.round(count * entry.current)));
  }
}

// ---------------------------------------------------------------- audio
let AC = null;
function audio() { if (!AC) { try { AC = new (window.AudioContext || window.webkitAudioContext)(); } catch (e) { AC = null; } } if (AC && AC.state === 'suspended') AC.resume(); return AC; }
function noise(dur, freq, gain) {
  const ac = audio(); if (!ac) return;
  const len = ac.sampleRate * dur, buf = ac.createBuffer(1, len, ac.sampleRate), d = buf.getChannelData(0);
  for (let i = 0; i < len; i++) d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / len, 3);
  const src = ac.createBufferSource(); src.buffer = buf; const f = ac.createBiquadFilter(); f.type = 'lowpass'; f.frequency.value = freq;
  const g = ac.createGain(); g.gain.value = gain; src.connect(f); f.connect(g); g.connect(ac.destination); src.start();
}
function tone(freq, dur, gain = 0.05, type = 'sine') {
  const ac = audio(); if (!ac) return;
  const o = ac.createOscillator(), g = ac.createGain(); o.type = type; o.frequency.value = freq;
  g.gain.setValueAtTime(gain, ac.currentTime); g.gain.exponentialRampToValueAtTime(0.0001, ac.currentTime + dur);
  o.connect(g); g.connect(ac.destination); o.start(); o.stop(ac.currentTime + dur);
}
const sndShot = () => { noise(0.9, 1800, 0.9); noise(0.25, 6000, 0.4); };
const sndScope = () => tone(1400, 0.06, 0.03, 'square');
// the shot rolling back off the buildings (the spent case rings on its own, see stepNest)
const sndEcho = () => { setTimeout(() => noise(0.8, 700, 0.25), 320); setTimeout(() => noise(1.1, 420, 0.12), 760); };
// the verdict behind the scope: a dull settle when the agent drops, a sour falling sting when the shot was wasted
const sndOvertime = () => { tone(523, 0.18, 0.05, 'square'); setTimeout(() => tone(523, 0.18, 0.05, 'square'), 260); setTimeout(() => tone(784, 0.5, 0.05, 'square'), 520); };
const sndHit = () => { tone(110, 0.5, 0.07); setTimeout(() => tone(82, 0.7, 0.06), 180); };
const sndMiss = () => { tone(392, 0.22, 0.05, 'sawtooth'); setTimeout(() => tone(330, 0.24, 0.05, 'sawtooth'), 200); setTimeout(() => tone(233, 0.6, 0.06, 'sawtooth'), 420); };
// air through the nose: a band of noise with its own swell (in rises, out falls, a gasp is two quick rasps)
function breath(dur, freq, gain, shape) {
  const ac = audio(); if (!ac) return;
  const len = Math.floor(ac.sampleRate * dur), buf = ac.createBuffer(1, len, ac.sampleRate), d = buf.getChannelData(0);
  for (let i = 0; i < len; i++) d[i] = (Math.random() * 2 - 1) * shape(i / len);
  const src = ac.createBufferSource(); src.buffer = buf; const f = ac.createBiquadFilter(); f.type = 'bandpass'; f.frequency.value = freq; f.Q.value = 0.8;
  const g = ac.createGain(); g.gain.value = gain; src.connect(f); f.connect(g); g.connect(ac.destination); src.start();
}
const sndInhale = () => breath(0.55, 1100, 0.18, x => Math.sin(Math.PI * Math.min(1, x * 1.3)) * (0.4 + x));
const sndExhale = () => breath(0.8, 700, 0.16, x => Math.pow(1 - x, 1.6) * Math.min(1, x * 8));
const sndGasp = () => { breath(0.3, 1300, 0.22, x => Math.sin(Math.PI * x)); setTimeout(() => breath(0.35, 1000, 0.2, x => Math.sin(Math.PI * x)), 380); };
const sndTink = (k) => { tone(2600 - k * 500, 0.05, 0.03 / (k + 1), 'triangle'); tone(3900 - k * 700, 0.03, 0.015 / (k + 1), 'triangle'); };
const sndBeat = () => { tone(58, 0.12, 0.09); setTimeout(() => tone(52, 0.1, 0.06), 150); };
// the scope going up to the eye: a soft slide and the click of the eyecup; zoom ring detents
const sndScopeIn = () => { noise(0.12, 900, 0.12); setTimeout(() => tone(2400, 0.025, 0.02, 'square'), 90); };
const sndScopeOut = () => noise(0.1, 700, 0.09);
const sndBolt = () => { noise(0.055, 2200, 0.09); tone(1650, 0.03, 0.025, 'triangle'); setTimeout(() => { noise(0.07, 1500, 0.11); tone(980, 0.04, 0.028, 'triangle'); }, 115); setTimeout(() => { noise(0.05, 2600, 0.1); tone(1920, 0.035, 0.03, 'triangle'); }, 245); };
const sndZoom = () => tone(2600, 0.018, 0.012, 'square');
const sndGood = () => { tone(660, 0.15, 0.05); setTimeout(() => tone(990, 0.2, 0.05), 110); };
const AMB = { g: null, f: null };
function ambBuild(ac) {
  const sr = ac.sampleRate, out = ac.createBiquadFilter(); out.type = 'lowpass'; out.frequency.value = 9000; out.Q.value = 0.5;
  const g = ac.createGain(); g.gain.value = 0; out.connect(g); g.connect(ac.destination);
  // crowd murmur: 6 s of brown-ish noise with a slow chatter envelope, through a voice band
  { const len = sr * 6, buf = ac.createBuffer(1, len, sr), d = buf.getChannelData(0); let b = 0;
    for (let i = 0; i < len; i++) { b = b * 0.985 + (Math.random() * 2 - 1) * 0.015; const t = i / sr; d[i] = b * 9 * (0.65 + 0.2 * Math.sin(t * 5.1 + Math.sin(t * 0.9) * 3) + 0.15 * Math.sin(t * 2.3 * Math.PI / 3)); }
    const fadeN = sr * 0.25; for (let i = 0; i < fadeN; i++) { const k = i / fadeN; d[i] *= k; d[len - 1 - i] *= k; }
    const src = ac.createBufferSource(); src.buffer = buf; src.loop = true; const bp = ac.createBiquadFilter(); bp.type = 'bandpass'; bp.frequency.value = 650; bp.Q.value = 0.7;
    const mg = ac.createGain(); mg.gain.value = 0.9; src.connect(bp); bp.connect(mg); mg.connect(out); src.start(); }
  // a soft lounge loop: 4 bars at 112 bpm, kick on the beat, bass and a warm chord pad
  { const bpm = 112, beat = 60 / bpm, len = Math.round(sr * beat * 16), buf = ac.createBuffer(1, len, sr), d = buf.getChannelData(0);
    const prog = [[45, 57, 60, 64], [41, 53, 57, 60], [43, 55, 59, 62], [40, 52, 55, 59]], hz = n => 440 * Math.pow(2, (n - 69) / 12);
    for (let i = 0; i < len; i++) { const t = i / sr, bi = Math.floor(t / beat), tb = t - bi * beat, bar = Math.floor(bi / 4) % 4, ch = prog[bar];
      const kick = Math.sin(2 * Math.PI * (50 * tb + 60 * (1 - Math.exp(-tb * 30)) / 30)) * Math.exp(-tb * 9) * 0.55;
      const bass = Math.sin(2 * Math.PI * hz(ch[0] - 12) * t) * Math.exp(-tb * 2.2) * 0.35;
      let pad = 0; for (let k = 1; k < 4; k++) pad += Math.sin(2 * Math.PI * hz(ch[k]) * t + k) * 0.07; pad *= 0.6 + 0.4 * Math.sin(Math.PI * ((t / (beat * 4)) % 1));
      d[i] = kick + bass + pad; }
    const src = ac.createBufferSource(); src.buffer = buf; src.loop = true; const mg = ac.createGain(); mg.gain.value = 0.32; src.connect(mg); mg.connect(out); src.start(); }
  AMB.g = g; AMB.f = out;
}
// called every frame: louder in the party, distant from the sniper's roof, muffled behind the scope, quiet in the menu
function ambUpdate() {
  if (!AC || AC.state !== 'running') return;
  if (!AMB.g) { try { ambBuild(AC); } catch (e) { AMB.g = { gain: { setTargetAtTime() { } } }; AMB.f = { frequency: { setTargetAtTime() { } } }; return; } }
  const game = G.screen === 'game', sn = G.role === 's';
  const vol = !game ? 0.035 : sn ? (snip.scoped ? 0.05 : 0.07) : 0.11, cut = game && sn ? (snip.scoped ? 420 : 2200) : 9000;
  AMB.g.gain.setTargetAtTime(vol, AC.currentTime, 0.25); AMB.f.frequency.setTargetAtTime(cut, AC.currentTime, 0.12);
}

// ---------------------------------------------------------------- UI helpers
function toast(text, kind = '') {
  const d = document.createElement('div'); d.className = 'card toast ' + kind; d.textContent = text; $('#toasts').appendChild(d);
  setTimeout(() => d.remove(), 4200);
}
const show = (id, v) => { $(id).hidden = !v; };
const fmt = s => { s = Math.max(0, Math.ceil(s)); return Math.floor(s / 60) + ':' + String(s % 60).padStart(2, '0'); };
function esc(s) { const d = document.createElement('div'); d.textContent = s; return d.innerHTML; }
let storedName = ''; try { storedName = localStorage.getItem('mira-nome') || ''; } catch (e) { }
$('#nome').value = storedName;
function myName() { const n = $('#nome').value.trim().slice(0, 16) || 'Convidado'; try { localStorage.setItem('mira-nome', n); } catch (e) { } return n; }

// ---------------------------------------------------------------- game context
const G = {
  screen: 'menu', solo: null, multi: false, isHost: false, sim: null, backdrop: null,
  role: null, myEid: -1, seed: null, rd: 0, lastPh: null, scores: {}, roundNo: 0,
  tellsApplied: 0, dnSeen: 0, hostState: null, hostRaw: null, hostPeer: null, hostGoneAt: 0,
};
const ctrl = { x: 0, z: 0, y: 0, lv: 0, lk: null, rot: 0, anim: 0, path: [], act: null, actSeq: 0, actDone: null, pose: null, keys: new Set(), vx: 0, vz: 0, goal: null, settle: null, stepT: 0 };
const snip = { yaw: 0, pitch: -0.42, scoped: false, zoom: 6, marks: [], shotSent: false, aim: new T.Vector3(), lastPX: null, lastPY: null, breath: 0, hold: false, air: 1, gasp: 0, kick: 0, wind: 0, nbKey: '', radioSeen: 0 };
const ANIM_LABEL = { 0: 'parado', 1: 'andando', 2: 'olhando de perto', 21: 'abaixado', 3: 'dançando', 4: 'conversando', 5: 'caído', 6: 'pedindo um drinque', 7: 'sentado', 8: 'deitado', 9: 'ao piano', 10: 'perto da fogueira', 11: 'fazendo yoga', 12: 'jogando cartas', 13: 'tocando sax', 14: 'pintando', 15: 'na jacuzzi', 16: 'no pufe', 17: 'jogando xadrez', 18: 'olhando o celular', 19: 'regando', 20: 'no caça-níqueis', 22: 'de mãos para trás', 23: 'de braços cruzados', 24: 'esfregando as mãos', 25: 'fazendo reverência' };
function windFor(st) { return st ? (((st.sd % 1000) * 7 + st.rd * 13) % 7) - 3 : 0; }

function newBackdrop() { G.backdrop = new Sim({ seed: (rnd() * 1e9) >>> 0, demo: true }); }

function currentState() {
  if (G.screen === 'game') {
    if (G.sim) return G.sim.state();
    return G.hostState;
  }
  return G.backdrop ? G.backdrop.state() : null;
}

// ---------------------------------------------------------------- network (room capability)
const Net = {
  lobby: null, room: null, code: '', filtered: false, off: null, offDisconnect: null, lastPub: 0, attempt: 0,
  async init() { try { if (window.claude && window.claude.use) this.lobby = await window.claude.use('room'); } catch (e) { this.lobby = null; } return !!this.lobby; },
  async enter(code, host) {
    const attempt = ++this.attempt;
    this.code = code;
    let room, filtered = false;
    try { room = await this.lobby.join('mira-' + code.toLowerCase()); }
    catch (e) {
      if (this.lobby.strictJoin) throw e;
      room = this.lobby;
      filtered = true;
    }
    const checkAttempt = () => {
      if (attempt !== this.attempt) throw Object.assign(new Error('cancelled'), { code: 'cancelled' });
    };
    checkAttempt();
    this.room = room;
    this.filtered = filtered;
    const joined = room.presence({ nm: myName(), host: host ? 1 : 0, j: Date.now(), code: filtered ? code : null, g: null, p: null, act: null, aim: null, mk: null, shot: null });
    if (this.lobby.strictJoin) await joined;
    else await joined.catch(() => { });
    checkAttempt();
    this.off = room.onPeers(() => onPeers());
    this.offDisconnect = room.onDisconnect?.(() => {
      backToMenu();
      toast(L10N('A conexão com a sala caiu. Entre novamente.'), 'bad');
    });
  },
  peers() { if (!this.room) return []; const ps = this.room.peers(); return this.filtered ? ps.filter(p => p.presence && p.presence.code === this.code) : ps.filter(p => p.presence && p.presence.nm); },
  me() { return this.peers().find(p => p.sameTab); },
  set(patch) { if (this.room) this.room.presence(patch).catch(() => { }); },
  async leave() {
    const { room, filtered, off, offDisconnect } = this;
    this.attempt++;
    this.room = null; this.off = null; this.offDisconnect = null;
    try { off?.(); offDisconnect?.(); } catch (e) { }
    try { if (room && !filtered) await room.leave(); else if (room) await room.presence({ code: null, nm: null, g: null, host: null }); } catch (e) { }
  },
};
function hostOf(peers) {
  const hs = peers.filter(p => p.presence.host === 1).sort((a, b) => (a.presence.j || 0) - (b.presence.j || 0));
  return hs[0] || null;
}
function myPeerId() { const m = Net.me(); return m ? m.peer : null; }

function encodeState(st) {
  const e = [];
  for (const x of st.ents) e.push(x.id, Math.round(x.x * 50), Math.round(x.z * 50), Math.round(x.rot * 100), x.anim, Math.round((x.y || 0) * 50));
  const g = { ph: st.ph, rd: st.rd, sd: st.sd, mp: st.mp || 0, nt: st.nt ? 1 : 0, tl: Math.round(st.tl * 10) / 10, e, pm: st.pm, rl: st.rl, nm: st.nm, ms: st.ms, dn: st.dn, te: st.tells, sh: st.sh, w: st.w, why: st.why, sc: st.sc, mk: st.mk, bm: st.bm, ho: st.ho, ot: st.ot ? 1 : 0 };
  if (st.ph === 'reveal') { g.ag = st.ag; g.lg = st.lg; g.tr = st.tr; g.lp = st.lp; }
  g.sx = st.sx; g.ts = st.ts; g.tg = st.tg; g.lu = st.lu; g.dz = st.dz;
  if (st.ru) { g.ru = st.ru; g.rt = st.rt; g.bl = st.bl; g.ap = st.ap; g.pd = st.pd; g.sh1 = st.sh1; }
  return g;
}
function decodeState(g) {
  if (!g || g.ph === 'lobby') return g ? { ph: 'lobby', sc: g.sc || {} } : null;
  const ents = [];
  for (let i = 0; i + 5 < g.e.length; i += 6) ents.push({ id: g.e[i], x: g.e[i + 1] / 50, z: g.e[i + 2] / 50, rot: g.e[i + 3] / 100, anim: g.e[i + 4], y: g.e[i + 5] / 50 });
  ents.sort((a, b) => a.id - b.id);
  return { ph: g.ph, rd: g.rd, sd: g.sd, mp: g.mp || 0, nt: g.nt ? 1 : 0, lg: g.lg || [], tl: g.tl, ents, pm: g.pm || {}, rl: g.rl || {}, nm: g.nm || {}, ms: g.ms || [], dn: g.dn || [], tells: g.te || [], sh: g.sh, w: g.w, why: g.why, sc: g.sc || {}, mk: g.mk || [], bm: g.bm, ho: g.ho, ot: g.ot ? 1 : 0, ag: g.ag ?? -1, aim: null, sx: g.sx || [], ts: g.ts || null, tg: g.tg ? 1 : 0, lu: g.lu || {}, dz: g.dz || [], ru: g.ru || null, rt: g.rt || ROUND_T, bl: g.bl ?? 1, ap: g.ap ?? -1, pd: g.pd || 0, sh1: g.sh1 || null , tr: g.tr || [], lp: g.lp || [] };
}

const hostSeen = { seq: {}, shot: false, at: {}, raw: {} };
// a guest may only move as fast as a person walks (with room for network bursts); anything faster is pulled back
function hostLimitMove(sim, peer, e, x, z, y) {
  const now = performance.now() / 1000, last = hostSeen.at[peer], dt = last ? Math.min(2, Math.max(0.05, now - last)) : 0.5;
  hostSeen.at[peer] = now;
  const dx = x - e.x, dz = z - e.z, d = Math.hypot(dx, dz), mx = P_SPEED * 1.5 * dt + 0.8;
  if (d > mx) { x = e.x + dx / d * mx; z = e.z + dz / d * mx; }
  const dy = y - (e.y || 0), my = 5 * dt + 0.5; if (Math.abs(dy) > my) y = (e.y || 0) + Math.sign(dy) * my;
  return [x, z, y];
}
// the sniper's shot must land near where their scope pointed, on someone the scope can actually see
function hostShotOk(pr, eid) {
  const e = G.sim.ents[eid]; if (!e) return false;
  if (Array.isArray(pr.aim) && pr.aim.length === 3) { const a = new T.Vector3(pr.aim[0] / 20, pr.aim[1] / 20, pr.aim[2] / 20); if (a.distanceTo(new T.Vector3(e.x, (e.y || 0) + 1.1, e.z)) > 4) return false; }
  const occ = SCEN.id ? (SCEN.occ || []) : OCCLUDERS, rc = new T.Raycaster();
  for (const [ox, oy] of [[0, 1.2], [0, 1.6], [0.25, 1.2], [-0.25, 1.2], [0, 0.6]]) {
    const tg = new T.Vector3(e.x + ox, (e.y || 0) + oy, e.z), dir = tg.clone().sub(SNIPER_POS), dist = dir.length(); dir.normalize(); rc.set(SNIPER_POS, dir); rc.far = dist;
    const h = rc.intersectObjects(occ, true)[0]; if (!h || h.distance > dist - 0.4) return true;
  }
  return false;
}
function hostReadPeers() {
  const sim = G.sim; if (!sim) return;
  const ps = Net.peers(); const present = new Set(ps.map(p => p.peer));
  for (const p of ps) {
    if (p.sameTab) continue;
    const pr = p.presence, r = sim.rl[p.peer];
    if (!r) continue;
    if (r === 's') {
      if (Array.isArray(pr.mk)) sim.mk = pr.mk.slice(0, 3).filter(n => Number.isInteger(n));
      if (Array.isArray(pr.aim) && pr.aim.length === 3) sim.laser = { x: pr.aim[0] / 20, y: pr.aim[1] / 20, z: pr.aim[2] / 20 };
      if (pr.shot && pr.shot.rd === sim.round && Number.isInteger(pr.shot.e) && sim.ph === 'play' && hostSeen.shot !== sim.round + ':' + pr.shot.e) { hostSeen.shot = sim.round + ':' + pr.shot.e; if (hostShotOk(pr, pr.shot.e)) sim.shoot(pr.shot.e); else console.warn('shot rejected', pr.shot.e); }
    } else {
      const id = sim.pm[p.peer];
      if (Array.isArray(pr.p) && pr.p.length >= 4) {
        const [x, z, r2, a, yy] = pr.p;
        const XB = LEVELS.reduce((a, L) => [Math.min(a[0], L.x0), Math.max(a[1], L.x1)], [0, 0]), ZB = LEVELS.reduce((a, L) => [Math.min(a[0], L.z0), Math.max(a[1], L.z1)], [0, 0]);
        const y = Math.max(0, Math.min(Math.max(...LEVELS.map(L => L.y)), (yy || 0) / 50));
        const lv = lvOfY(y), onFloor = Math.abs(y - LVY(lv)) < 0.3;
        const zmin = onFloor ? LEVELS[lv].z0 : ZB[0], zmax = onFloor ? LEVELS[lv].z1 : ZB[1];
        const raw = pr.p.join(','), ent = sim.ents[id];
        if (Number.isFinite(x) && Number.isFinite(z) && ent && raw !== hostSeen.raw[p.peer]) {
          hostSeen.raw[p.peer] = raw;
          const [lx, lz, ly] = hostLimitMove(sim, p.peer, ent, Math.max(XB[0], Math.min(XB[1], x / 50)), Math.max(zmin, Math.min(zmax, z / 50)), y);
          sim.setPlayer(id, lx, lz, r2 / 100, [0, 1, 2, 3, 4, 6, 7, 8, 9, 10, 11, 12, 15, 16, 17, 18, 20, 21, 22, 23, 24, 25].includes(a) ? a : 0, ly);
        }
      }
      if (pr.act && pr.act.rd === sim.round && Number.isInteger(pr.act.s) && pr.act.s > (hostSeen.seq[p.peer] || 0)) {
        hostSeen.seq[p.peer] = pr.act.s; sim.completeAct(id, pr.act.o | 0, pr.act.d === 1);
      }
    }
  }
  // people who left mid-round
  for (const [peer, r] of Object.entries(sim.rl)) {
    if (present.has(peer) || peer === myPeerId()) continue;
    if (r === 's') { if (sim.ph === 'play' || sim.ph === 'brief') { sim.ph = 'play'; sim.end('g', 'left'); } }
    else { const e = sim.ents[sim.pm[peer]]; if (e && e.kind === 'player') { e.kind = 'bot'; e.todo = r === 'a' ? sim.ms.filter(o => !sim.dn.includes(o)) : []; sim.pickNext(e); } }
  }
}

function onPeers() {
  const ps = Net.peers();
  const h = hostOf(ps); const me = Net.me();
  G.hostPeer = h ? h.peer : null;
  G.isHost = !!(h && me && h.peer === me.peer);
  renderLobby();
}

function renderLobby() {
  if (G.screen !== 'lobby' && !(G.screen === 'game' && G.multi)) return;
  const ps = Net.peers().slice().sort((a, b) => (a.presence.j || 0) - (b.presence.j || 0));
  const ul = $('#players'); ul.innerHTML = '';
  for (const p of ps) {
    const li = document.createElement('li');
    const n = document.createElement('span'); n.textContent = String(p.presence.nm || 'Convidado').slice(0, 16) + (p.sameTab ? ' (você)' : '');
    const t = document.createElement('span'); t.className = 'tag'; t.textContent = p.peer === G.hostPeer ? 'anfitrião da sala' : (G.scores[p.peer] ? G.scores[p.peer] + ' pts' : '');
    li.append(n, t); ul.appendChild(li);
  }
  const n = ps.length;
  $('#btnStart').hidden = !G.isHost; $('#mapRow').hidden = !G.isHost; $('#ruleRow').hidden = !G.isHost;
  $('#btnStart').disabled = n < 2;
  $('#btnShare').classList.toggle('primary', n < 2 || !G.isHost);
  $('#lobbyMsg').textContent = G.isHost
    ? (n < 2 ? 'Esperando pelo menos mais 1 pessoa. O ideal são 5.' : `${n} na sala. ${n < 5 ? 'Dá para começar; com 5 fica melhor.' : 'Tudo pronto.'}`)
    : (G.hostPeer ? 'Esperando o anfitrião da sala começar.' : 'Procurando a sala…');
}

// ---------------------------------------------------------------- invite link: ?sala=ABCD opens the game straight into that room
// (only on the published site, MIRA_WEB, set by fonte/web/montar.js; inside claude.ai a link cannot carry the room)
const inviteCode = (() => { try { const c = (new URLSearchParams(location.search).get('sala') || '').toUpperCase().replace(/[^A-Z]/g, ''); return c.length === 4 ? c : ''; } catch (e) { return ''; } })();
function inviteUrl(code) { const u = new URL(location.href); u.search = '?sala=' + code; u.hash = ''; return u.toString(); }
function setRoomInUrl(code) { if (!window.MIRA_WEB) return; try { history.replaceState(null, '', code ? '?sala=' + code : location.pathname); } catch (e) { } }
async function shareInvite() {
  const url = inviteUrl(Net.code), text = L10N(`Bora jogar Mira na Cobertura? Entra na minha sala (${Net.code}):`);
  if (navigator.share) { try { await navigator.share({ title: L10N('Mira na Cobertura'), text, url }); return; } catch (e) { if (e && e.name === 'AbortError') return; } }
  window.open('https://wa.me/?text=' + encodeURIComponent(text + ' ' + url), '_blank', 'noopener');
}
async function copyInvite() {
  const url = inviteUrl(Net.code);
  try { await navigator.clipboard.writeText(url); toast('Link copiado. Quem abrir entra direto na sala.'); }
  catch (e) { window.prompt(L10N('Copie o link da sala:'), url); }
}
function showInvite() {
  if (!inviteCode) return;
  $('#invite').hidden = false; $('#inviteCode').textContent = inviteCode; $('#codeIn').value = inviteCode;
  $('#btnInvite').hidden = false; $('#btnInvite').textContent = 'Entrar na sala ' + inviteCode; $('#btnCreate').classList.remove('primary');
}

// ---------------------------------------------------------------- flows
async function createRoom() {
  if (!Net.lobby) return;
  const code = Array.from({ length: 4 }, () => 'ABCDEFGHJKLMNPQRSTUVWXYZ'[Math.floor(rnd() * 24)]).join('');
  await enterRoom(code, true);
}
async function joinRoom() {
  const code = $('#codeIn').value.trim().toUpperCase().replace(/[^A-Z]/g, '');
  if (code.length !== 4) { toast('O código tem 4 letras.', 'bad'); return; }
  await enterRoom(code, false);
}
async function enterRoom(code, host) {
  audio();
  G.multi = true; G.solo = null; G.screen = 'lobby'; G.sim = null; G.scores = {}; G.roundNo = 0; G.hostState = null; G.hostRaw = null;
  $('#lobbyCode').textContent = code; setRoomInUrl(code);
  $('#shareRow').hidden = true;
  $('#btnStart').hidden = true;
  $('#lobbyMsg').textContent = L10N('Conectando à sala…');
  $('#lobbyHint').textContent = window.MIRA_WEB ? 'Mande o link para a turma: quem abrir entra direto nesta sala.' : 'Passe esse código para seus amigos. Eles precisam ter acesso a esta página.';
  show('#menu', false); show('#lobby', true);
  try { await Net.enter(code, host); }
  catch (e) {
    if (e.code === 'cancelled') return;
    const messages = {
      missing: 'Sala não encontrada. Confira o código ou peça um novo convite.',
      full: 'A sala já tem sete jogadores.',
      exists: 'Esse código já está em uso. Crie outra sala.'
    };
    backToMenu();
    toast(L10N(messages[e.code] || 'Não foi possível entrar na sala. Tente de novo.'), 'bad');
    return;
  }
  $('#shareRow').hidden = !window.MIRA_WEB;
  onPeers();
  if (host) Net.set({ g: { ph: 'lobby', sc: {} } });
  setTimeout(() => { if (G.multi && G.screen === 'lobby' && !G.hostPeer) $('#lobbyMsg').textContent = 'Nenhuma sala com esse código. Confira o código ou crie uma sala.'; }, 5000);
  renderLobby();
}
// host migration: the next host rebuilds the round from the last broadcast state (same seed, so nobody's scene resets)
function adoptSim(st) {
  if (!st || !st.ents || (st.mp || 0) !== readyMapId) return null;
  const peers = Object.keys(st.pm || {}), sn = Object.keys(st.rl || {}).find(p => st.rl[p] === 's');
  const guests = peers.map(p => ({ peer: p, name: st.nm[p], role: st.rl[p] === 'a' ? 'a' : 'c' }));
  const sim = new Sim({ seed: st.sd, round: st.rd, guests, sniper: sn ? { peer: sn, name: st.nm[sn] } : null, sc: Object.assign({}, st.sc), map: st.mp || 0, night: !!st.nt, rule: st.ru });
  if (sim.ents.length !== st.ents.length) return null;
  const rng = sim.rng, statics = new Set([st.bm, st.ho, ...(st.sx || [])]);
  sim.slots.forEach(s => { s.busy = -1; });
  for (const x of st.ents) {
    const e = sim.ents[x.id]; if (!e) return null;
    Object.assign(e, { x: x.x, z: x.z, y: x.y || 0, lv: lvOfY(x.y || 0), lk: null, rot: x.rot, trot: x.rot, anim: x.anim, dead: x.anim === 5, kind: statics.has(x.id) ? 'static' : 'npc', role: 'npc', peer: null, path: [], slot: -1, obj: -1, wantM: -1, st: x.anim === 5 ? 'dead' : 'idle', timer: 0.3 + rng() * 3 });
    if (e.kind === 'static') continue;
    // someone standing on a free spot keeps it (and keeps doing what they were doing for a while)
    let best = -1, bd = 0.35; sim.slots.forEach((s, i) => { if (s.busy < 0 && s.lv === e.lv) { const d = Math.hypot(s.x - e.x, s.z - e.z); if (d < bd) { bd = d; best = i; } } });
    if (best >= 0 && e.anim !== 1 && !e.dead) { e.slot = best; sim.slots[best].busy = e.id; e.timer = 2 + rng() * 8; }
  }
  sim.pm = Object.assign({}, st.pm); sim.rl = Object.assign({}, st.rl); sim.nm = Object.assign({}, st.nm); sim.agentId = -1;
  for (const p of peers) { const e = sim.ents[st.pm[p]]; if (!e) return null; Object.assign(e, { kind: 'player', role: st.rl[p] === 'a' ? 'agent' : 'acc', peer: p, speed: P_SPEED, todo: [] }); if (st.rl[p] === 'a') sim.agentId = e.id; }
  Object.assign(sim, { bm: st.bm, ho: st.ho, sx: (st.sx || []).slice(), ms: st.ms.slice(), dn: st.dn.slice(), tells: st.tells.slice(), mk: (st.mk || []).slice(), sh: st.sh || null, w: st.w || null, why: st.why || null, ot: st.ot ? 1 : 0, ph: st.ph, t: st.tl, _st: null });
  // missions done whose tell had not shown yet still show, a moment later
  sim.tq = sim.dn.filter(o => !sim.tells.includes(o)).map(o => ({ obj: o, at: 1 + rng() * 3 }));
  sim.ts = st.ts || null; sim.got = !!st.tg;
  sim.lu = Object.fromEntries(Object.entries(st.lu || {}).map(([k, u]) => [k, u.slice()])); sim.dz = (st.dz || []).slice();
  Object.assign(sim, { bl: st.bl ?? sim.bl, pd: st.pd || 0, sh1: st.sh1 || null });
  return sim;
}
function becomeHost() {
  Net.set({ host: 1 }); G.claimed = true;
  const st = decodeState(G.hostRaw);
  G.isHost = true; hostSeen.seq = {}; hostSeen.raw = {}; hostSeen.at = {};
  for (const p of Net.peers()) if (p.presence && p.presence.act && Number.isInteger(p.presence.act.s)) hostSeen.seq[p.peer] = p.presence.act.s;
  if (!st || st.ph === 'lobby' || G.screen !== 'game') { if (G.screen === 'game') hostToLobby(); else renderLobby(); return; }
  G.scores = Object.assign({}, st.sc); G.roundNo = Math.max(G.roundNo || 0, st.rd || 0);
  let sim = null; try { sim = adoptSim(st); } catch (e) { console.error('adoptSim', e); }
  if (sim) { G.sim = sim; G.hostState = null; toast('O anfitrião saiu. Você assumiu a sala e a rodada continua.'); }
  else { toast('O anfitrião saiu. Você assumiu a sala.'); hostToLobby(); }
}
async function hostStart() {
  if (preparing) return;
  const mc = mapPick(); if (!await prepareMap(mc.id) || !G.multi || !G.isHost) return;
  const ps = Net.peers().slice().sort((a, b) => (a.presence.j || 0) - (b.presence.j || 0));
  if (ps.length < 2) return;
  G.roundNo++;
  const si = (G.roundNo - 1) % ps.length;
  const sn = ps[si], others = ps.filter((_, i) => i !== si);
  const ai = Math.floor(rnd() * others.length);
  const guests = others.map((p, i) => ({ peer: p.peer, name: String(p.presence.nm || 'Convidado').slice(0, 16), role: i === ai ? 'a' : 'c' }));
  hostSeen.seq = {}; hostSeen.raw = {}; hostSeen.at = {};
  setNight(mc.night);
  G.sim = new Sim({ seed: (rnd() * 1e9) >>> 0, round: G.roundNo, guests, sniper: { peer: sn.peer, name: String(sn.presence.nm || 'Sniper').slice(0, 16) }, sc: G.scores, map: SCEN.id, night: mc.night, rule: rulePick() });
  G.screen = 'game'; show('#lobby', false);
}
async function startSolo(kind) {
  audio(); if (preparing) return;
  const mc = mapPick(); if (!await prepareMap(mc.id)) return;
  G.multi = false; G.solo = kind; G.isHost = true; G.screen = 'game'; G.roundNo = (G.roundNo || 0) + 1;
  const name = myName();
  let guests, sniper;
  if (kind === 'sniper') { guests = [{ bot: true, role: 'a' }, { bot: true, role: 'c' }, { bot: true, role: 'c' }]; sniper = { peer: 'local', name }; }
  else { guests = [{ peer: 'local', name, role: 'a' }, { bot: true, role: 'c' }, { bot: true, role: 'c' }]; sniper = { ai: true, name: 'Sniper' }; }
  setNight(mc.night);
  G.sim = new Sim({ seed: (window.__benchmarkSeed ?? ((rnd() * 1e9) >>> 0)), round: G.roundNo, guests, sniper, sc: G.scores, map: SCEN.id, night: mc.night });
  show('#menu', false);
}
function backToMenu() {
  prepareToken++; preparing = false; $('#loading').hidden = true;
  if (G.multi) { Net.leave(); setRoomInUrl(''); }
  Object.assign(G, { screen: 'menu', solo: null, multi: false, isHost: false, sim: null, role: null, myEid: -1, seed: null, lastPh: null, hostState: null, hostRaw: null, roundNo: 0, scores: {}, lastHost: null, claimed: false });
  setScope(false); resetProps(); setNight(false); G.backdrop = null;
  ['#hud', '#brief', '#reveal', '#lobby'].forEach(id => show(id, false)); show('#menu', true);
  $('#labels').innerHTML = '';
}
function hostToLobby() {
  prepareToken++; preparing = false; $('#loading').hidden = true;
  G.sim = null; G.screen = 'lobby'; Net.set({ g: { ph: 'lobby', sc: G.scores } }); resetProps(); setNight(false); G.backdrop = null;
  ['#hud', '#brief', '#reveal'].forEach(id => show(id, false)); show('#lobby', true); setScope(false); renderLobby();
}

// ---------------------------------------------------------------- per-round sync
function syncRound(st) {
  if (readyMapId !== (st.mp || 0) || (window.MIRA_ASSETS && !window.MIRA_ASSETS.ready(st.mp || 0))) { const id = st.mp || 0; if (!preparing && (!lastMapFailure || lastMapFailure.id !== id || performance.now() - lastMapFailure.at > 3000)) prepareMap(id); return false; }
  if (st.sd !== G.seed) {
    G.seed = st.sd; loadMap(st.mp || 0); setNight(!!st.nt && !(st.mp || 0)); PERF.measure('charactersBuild', () => buildChars(st)); resetProps(); G.tellsApplied = 0; G.dnSeen = 0; G.lastPh = null;
    G.role = undefined; G.myEid = -2;
    snip.marks = []; snip.shotSent = false; snip.yaw = 0; snip.pitch = WIDE_ELEV; setScope(false); snip.air = 1; snip.gasp = 0; snip.hold = false; snip.nbKey = ''; snip.radioSeen = 0; snip.tellAt = {}; snip.idd = {}; snip.idT = {}; snip.killcam = false; snip.firedAt = 0; snip.unscopeT = 0; snip.boltT = 0; snip.kickYaw = 0; snip.kickRoll = 0; snip.px = 0; snip.py = 0;
    NEST_FX.scare = 0; NEST_FX.case = null; NEST_FX.flashT = 0; resetShotFX();
    NEST_FX.flash.visible = false; NEST_FX.brass.visible = false;
    stepNest(0, 0);
    ctrl.path = []; ctrl.act = null; ctrl.actDone = null; ctrl.pose = null; ctrl.lk = null; ctrl.dzArm = false;
    isoState.tx = 0; isoState.tz = 0; isoState.ty = 0; isoState.az = -0.55; isoState.zoom = G.screen === 'game' ? 8.5 : 11; placeIso(0, true); resize();
  }
  {
    const me = G.solo ? 'local' : myPeerId();
    const role = (me && st.rl && st.rl[me]) || null, eid = me && st.pm && st.pm[me] !== undefined ? st.pm[me] : -1;
    if (role !== G.role || eid !== G.myEid) {
      G.role = role; G.myEid = eid; G.lastPh = null;
      if (eid >= 0) { const e = st.ents.find(x => x.id === eid); if (e) { ctrl.x = e.x; ctrl.z = e.z; ctrl.y = e.y || 0; ctrl.lv = lvOfY(ctrl.y); ctrl.rot = e.rot; isoState.tx = e.x; isoState.tz = e.z; isoState.ty = ctrl.y; placeIso(0, true); } }
    }
  }
  while (G.tellsApplied < st.tells.length) applyTell(st.tells[G.tellsApplied++], G.screen === 'game');
  if (G.screen !== 'game') return;
  if (st.ph !== G.lastPh) { onPhase(st); G.lastPh = st.ph; }
  if (G.role === 's' && st.ph === 'play') {
    snip.tellAt = snip.tellAt || {};
    while (snip.radioSeen < st.tells.length) { const o = st.tells[snip.radioSeen++]; snip.tellAt[o] = st.tl; toast('📻 Rádio: algo mudou ' + areaOf(o) + '. Enquadre com a luneta para ver o quê.'); }
  } else snip.radioSeen = st.tells.length;
  if (st.ph === 'play' && st.ot && G.otSeen !== st.rd) {
    G.otSeen = st.rd; sndOvertime();
    toast(G.role === 's' ? `⏱ Prorrogação: o agente está a uma missão. Mais ${OT_T} s para achá-lo.` : G.role === 'a' ? `⏱ Prorrogação: ${OT_T} s para a última missão.` : `⏱ Prorrogação: o agente está a uma missão. Mais ${OT_T} s.`, 'bad');
  }
  stepRuleEvents(st);
  if (G.role === 'a' && st.dn.length > G.dnSeen) {
    for (let i = G.dnSeen; i < st.dn.length; i++) toast(`Missão cumprida: ${MISSIONS[st.dn[i]].label} (${st.ru === 'dupla' ? Math.min(i + 1, NEED - 1) + st.pd : i + 1}/${NEED})`, 'good');
    G.dnSeen = st.dn.length; sndGood();
  }
}
function onPhase(st) {
  show('#brief', false); show('#reveal', false); show('#lobby', false);
  if (st.ph === 'brief') { renderBrief(st); show('#brief', true); show('#hud', false); }
  if (st.ph === 'play') { show('#hud', true); renderRoleCard(st); setupControls(); G.tagT = 9; }
  if (st.ph === 'reveal') {
    const fired = snip.firedAt && performance.now() - snip.firedAt < 4000;
    if (st.sh && !fired) { sndShot(); const f = $('#flash'); f.style.opacity = '0.35'; setTimeout(() => f.style.opacity = '0', 90); }
    // the shooter stays behind the scope for a moment to see the shot land before the reveal
    if (st.sh && G.role === 's' && snip.scoped) {
      const sd = st.sd; snip.killcam = true; show('#hud', false);
      // the verdict lands in the scope a beat after the shot, before the reveal says the rest
      const hit = st.why === 'agent', v = $('#scopeVerdict');
      setTimeout(() => { if (G.seed !== sd || !snip.killcam) return; v.className = hit ? 'hit' : 'miss'; v.textContent = hit ? 'Alvo abatido' : st.why === 'acc' ? 'Errou · era cúmplice' : 'Errou · era um convidado'; v.hidden = false; (hit ? sndHit : sndMiss)(); }, 650);
      setTimeout(() => { snip.killcam = false; if (G.seed !== sd || G.screen !== 'game') return; const s2 = currentState(); setScope(false); if (s2 && s2.ph === 'reveal') { renderReveal(s2); show('#reveal', true); } }, 1800);
      return;
    }
    setScope(false); show('#hud', false); renderReveal(st); show('#reveal', true);
  }
}

// ---------------------------------------------------------------- drawn round rules (see RULES)
function progOf(st) { return st.ru === 'dupla' ? Math.min(st.dn.length, NEED - 1) + (st.pd || 0) : st.dn.length; }
// how dark the lights-out is now, 0..1 (a flicker going down and coming back)
function blackoutAt(st) {
  if (!st || st.ru !== 'apagao' || st.ap < 0 || st.ph !== 'play' || st.ot) return 0;
  const e = (st.rt || ROUND_T) - st.tl - st.ap; if (e < 0 || e > BLACKOUT_T + 1) return 0;
  if (e < 0.6) return [0, 1, 0.2, 1][Math.floor(e / 0.15)] ?? 1; // the lights stutter before they go
  return e < BLACKOUT_T ? 1 : 1 - (e - BLACKOUT_T);
}
// what each side hears when a rule does something: the lights fail, a first shot misses, the agent makes contact
function stepRuleEvents(st) {
  if (G.screen !== 'game' || st.ph !== 'play' || !st.ru) return;
  const k = G.seed + ':' + st.rd;
  if (blackoutAt(st) > 0.5 && G.ruleSeen !== k + 'ap') { G.ruleSeen = k + 'ap'; tone(70, 0.4, 0.06, 'square'); toast(G.role === 's' ? 'Apagão! Você não enxerga quase nada por 10 s.' : 'Apagão! As luzes caíram por 10 s. Aproveite.', 'bad'); }
  if (st.sh1 && G.sh1Seen !== k) {
    G.sh1Seen = k; const o = outfitFor(st.sd, st.sh1.e, st);
    if (G.role === 's') {
      snip.shotSent = false; toast(`Errou: era ${st.sh1.why === 'acc' ? 'um cúmplice' : 'um convidado'}. Resta 1 bala.`, 'bad');
      // the same in-scope verdict as a last shot, a beat after the trigger, then it clears so the second bullet has a clean view
      const v = $('#scopeVerdict'), wait = Math.max(0, 650 - (performance.now() - (snip.firedAt || 0)));
      setTimeout(() => { if (G.sh1Seen !== k || snip.shotSent) return; v.className = 'miss'; v.textContent = st.sh1.why === 'acc' ? 'Errou · era cúmplice · resta 1 bala' : 'Errou · era um convidado · resta 1 bala'; v.hidden = !snip.scoped; sndMiss(); setTimeout(() => { if (v.classList.contains('miss') && !snip.shotSent) v.hidden = true; }, 1500); }, wait);
      const b = $('#bulletsN'); if (b) b.parentElement.innerHTML = `${esc(RULES[st.ru].nome)} · <b id="bulletsN">1</b> bala`; }
    else { if (!(snip.firedAt && performance.now() - snip.firedAt < 4000)) sndShot(); toast(`Um tiro! Caiu quem estava de ${o.name}. O sniper ainda tem 1 bala.`, 'bad'); }
  }
  if (st.pd && G.pdSeen !== k) {
    G.pdSeen = k;
    if (G.role === 's') toast('📻 Rádio: o agente fez contato com alguém.', 'bad');
    else if (G.role === 'a') { toast(`Contato feito (${progOf(st)}/${NEED})`, 'good'); sndGood(); const n = $('#pairNote'); if (n) { n.textContent = '✓ contato feito'; n.className = 'muted'; } const c = $('#dnCount'); if (c) c.textContent = progOf(st); }
  }
}
function roleTitle(r) { return r === 's' ? 'Você é o sniper' : r === 'a' ? 'Você é o agente infiltrado' : r === 'c' ? 'Você é cúmplice' : 'Você está assistindo'; }
function renderBrief(st) {
  const r = G.role; let body = '';
  const nGuests = st.ents.length - 2 - (st.sx || []).length - Object.keys(st.pm || {}).length, lvTxt = LV_N === 1 ? 'num único terraço' : `por ${LV_N} andares`;
  const whereTxt = SCEN.id ? `<p class="muted"><b>${esc(SCEN.sc.nome)}</b> · ${esc(SCEN.sc.lugar)}. Você está ${esc(SCEN.sc.sniper.desc || 'no prédio em frente')}.</p>` : '';
  if (r === 's') body = `${whereTxt}<p>De onde está, observe a festa. Os jogadores estão misturados a ${nGuests} convidados comuns espalhados ${lvTxt} e ninguém tem nome sobre a cabeça.</p><p class="muted">O agente precisa cumprir 4 missões. Procure gestos estranhos e objetos que mudam de lugar. O rádio avisa onde algo mudou; enquadre o lugar com zoom para descobrir o quê. Você tem um único tiro. Se o tempo acabar, você vence; com o agente a uma missão, há ${OT_T} s de prorrogação.</p>`;
  else if (r === 'a') body = `${whereTxt}<p>Cumpra 4 destas missões antes que o sniper descubra você:</p><ol>${st.ms.map(o => `<li>${esc(MISSIONS[o].label)} <span class="fl">${esc(floorTag(MISSIONS[o].lv))}</span>${st.ts && st.ts[0] === o ? `<br><small class="muted">↳ antes, pegue a encomenda: ${esc(PROPS[st.ts[1]].where)}</small>` : ''}</li>`).join('')}</ol><p class="muted">Ande como os outros convidados. O laser vermelho mostra para onde o sniper está olhando.</p>`;
  else if (r === 'c') body = `<p>Você não sabe quem é o agente. Seu trabalho é parecer suspeito na hora certa: faça missões falsas nos mesmos objetos para atrair a mira.</p><p class="muted">Você ganha pontos de isca com o laser em você e quando entra no caderno do sniper. Uma vez por rodada, arme o despiste: sua próxima missão falsa faz o rádio do sniper ouvir algo mudar. ${st.ru === 'duas' ? 'Se o sniper gastar o último tiro em você, os convidados vencem. Errar o primeiro tiro derruba alguém e o jogo segue.' : 'Se o sniper atirar em você, os convidados vencem.'} Se o tempo acabar antes das 4 missões, o sniper vence.</p>`;
  else body = `<p>A rodada já começou. Você entra na próxima.</p>`;
  if (st.ru === 'duas') body = body.replace('Você tem um único tiro.', 'Você tem duas balas.');
  const ru = RULES[st.ru], rule = ru ? `<p class="ruleTag"><b>Regra da rodada: ${esc(ru.nome)}.</b> ${esc(ru.txt)}</p>` : '';
  $('#brief').innerHTML = `<div class="eyebrow">Rodada ${st.rd} · começa em instantes</div><h2>${roleTitle(r)}</h2>${rule}${body}`;
}
function missionsByLevel() {
  return `<p class="muted">${MISSIONS.length} missões possíveis em ${PROPS.length} objetos. Cada rodada sorteia ${MS_N}.</p><ul>` + LEVELS.map((L, lv) => { const ps = PROPS.filter(p => p.lv === lv); const n = ps.reduce((a, p) => a + p.ms.length, 0); return ps.length ? `<li><b>${SCEN.id ? L.name[0].toUpperCase() + L.name.slice(1) : lv === 0 ? 'Festa' : lv === 1 ? 'Terraço' : L.name[0].toUpperCase() + L.name.slice(1) + ' (' + lv + 'º)'}</b> <small>· ${n} missões em ${ps.length} objetos: ${ps.slice(0, 7).map(p => esc(p.where.replace(/^[^,]*\(\dº\),\s*/, '').replace(/^terraço,\s*/, ''))).join(' · ')}${ps.length > 7 ? ' …' : ''}</small></li>` : ''; }).join('') + '</ul>';
}
// the floor of a mission, short, as a tag next to it ("Festa", "Cassino 4º", "Convés")
function floorTag(lv) { const L = LEVELS[lv]; if (!L || LV_N === 1) return ''; /* one floor only: the same tag on every line is noise */ if (SCEN.id) return L.name[0].toUpperCase() + L.name.slice(1); return lv === 0 ? 'Festa' : lv === 1 ? 'Terraço' : L.name[0].toUpperCase() + L.name.slice(1) + ' ' + lv + 'º'; }
function missionLi(o, st) { const M = MISSIONS[o]; return `<li data-o="${o}" title="${esc(M.where)}">${esc(M.label)} <span class="fl">${esc(floorTag(M.lv))}</span>${st.ts && st.ts[0] === o ? `<br><small id="tsNote">${fetchNote(st)}</small>` : ''}</li>`; }
function fetchNote(st) { return st.tg ? '✓ encomenda na mão' : '↳ antes, pegue a encomenda: ' + esc(PROPS[st.ts[1]].where); }
function renderRoleCard(st) {
  hudMissionKey = ''; hudProgressKey = '';
  // The sniper's compact phone notebook must not carry over to the agent's mission list on a role change.
  if (G.role !== 's' && $('#roleCard').classList.contains('sniper')) $('#roleCard').classList.remove('min');
  const r = G.role; let h = `<div class="eyebrow">${r === 's' ? 'Sniper' : r === 'a' ? 'Agente infiltrado' : r === 'c' ? 'Cúmplice' : 'Espectador'}</div>`;
  if (r === 'a') h += `<h2><span id="dnCount">${progOf(st)}</span>/${NEED} missões</h2>${st.ru === 'dupla' ? `<p id="pairNote" class="${st.pd ? 'muted' : ''}">${st.pd ? '✓ contato feito' : `Encoste num cúmplice (anel dourado) por ${PAIR_T} s; vale uma missão`}</p>` : ''}<ol id="msList">${st.ms.map(o => missionLi(o, st)).join('')}</ol>`;
  else if (r === 'c') h += `<h2>Atraia a mira</h2><p class="muted">Faça missões falsas em qualquer objeto marcado no chão, em qualquer andar. ${matchMedia('(pointer:coarse)').matches ? '' : '<kbd>G</kbd> arma o despiste.'}</p><div id="lure"></div><details><summary class="muted">Missões possíveis, por andar</summary>${missionsByLevel()}</details>`;
  else if (r === 's') h += `<h2>Encontre o agente</h2>${st.ru ? `<p class="muted" id="ruleNote">${esc(RULES[st.ru].nome)}${st.ru === 'duas' ? ` · <b id="bulletsN">${st.bl}</b> ${st.bl === 1 ? 'bala' : 'balas'}` : ''}</p>` : ''}<div id="notebook"><div class="eyebrow">Caderno de suspeitos</div><ul id="suspectList"></ul><div class="eyebrow">Rádio · o que mudou na festa</div><ul id="radioLog"></ul></div><details><summary class="muted">Missões possíveis, por andar</summary>${missionsByLevel()}</details>`;
  else h += `<p class="muted">Você entra na próxima rodada.</p>`;
  $('#roleCard').innerHTML = h; $('#roleCard').classList.toggle('play', r === 'a' || r === 'c');
  $('#roleCard').classList.toggle('sniper', r === 's');
  if (r === 's' && PHONE_UP.matches) $('#roleCard').classList.add('min');
  G.lureKey = ''; $('#lureBtn').hidden = true;
}
function setupControls() {
  const touch = matchMedia('(pointer:coarse)').matches;
  const s = G.role === 's';
  $('#hints').innerHTML = s
    ? '<kbd>Botão direito</kbd> ou <kbd>Espaço</kbd> luneta · <kbd>Roda</kbd> zoom · <kbd>Shift</kbd> prender a respiração · <kbd>F</kbd> anotar suspeito · <kbd>Clique</kbd> atirar'
    : G.role ? (touch ? 'Toque no chão para andar · toque num objeto, assento ou escada para usar · dois dedos para zoom' : `<kbd>WASD</kbd> ou clique para andar · <kbd>E</kbd> ${LV_N === 1 ? 'interagir, sentar, dançar, conversar' : SCEN.id ? 'interagir, sentar, dançar, subir escadas' : 'interagir, sentar, dançar, subir pelas escadas em caracol'} · <kbd>Roda</kbd> zoom`) : 'Assistindo a rodada';
  $('#scopeBtn').hidden = !(s && touch); $('#zoomBtn').hidden = !(s && touch); $('#markBtn').hidden = !(s && touch); $('#shootBtn').hidden = !(s && touch); $('#breathBtn').hidden = !(s && touch);
  $('#actBtn').hidden = true;
}
function renderReveal(st) {
  const sniperWon = st.w === 's';
  const mine = G.role ? ((G.role === 's') === sniperWon) : null;
  $('#revealEyebrow').textContent = mine === null ? 'Fim da rodada' : mine ? 'Vitória' : 'Derrota';
  $('#revealTitle').textContent = sniperWon ? 'O sniper venceu' : 'Os convidados venceram';
  $('#revealTitle').className = mine ? 'win' : '';
  $('#revealWhy').textContent = WHY[st.why] || '';
  const ag = st.ag;
  let agentName = '';
  for (const [peer, id] of Object.entries(st.pm || {})) if (id === ag) agentName = st.nm[peer];
  const desc = ag >= 0 ? outfitFor(st.sd, ag, st).name : '';
  const shotTxt = st.sh && st.why !== 'agent' && st.ents.find(e => e.id === st.sh.e) ? ` O tiro acertou ${st.why === 'acc' ? 'um cúmplice' : 'um convidado'} de ${outfitFor(st.sd, st.sh.e, st).name}, marcado com o anel vermelho.` : '';
  $('#revealAgent').textContent = ag >= 0 ? `O agente ${agentName ? 'era ' + agentName + ' e ' : ''}estava de ${desc}. Cumpriu ${progOf(st)} de ${NEED} missões.${shotTxt}` : '';
  const sc = $('#scores'); sc.innerHTML = '';
  if (G.multi) for (const [peer, n] of Object.entries(st.nm || {})) { const li = document.createElement('li'); const a = document.createElement('span'); a.textContent = n + (st.rl[peer] === 's' ? ' · sniper' : st.pm[peer] === ag ? ' · agente' : ' · cúmplice'); const b = document.createElement('span'); const lp = st.rl[peer] === 'c' ? lurePts((st.lu || {})[st.pm[peer]]) : 0; b.textContent = (st.sc[peer] || 0) + ' pts' + (lp ? ` (+${lp} de isca)` : ''); li.append(a, b); sc.appendChild(li); }
  $('#btnNext').hidden = G.multi && !G.isHost;
  $('#btnNext').textContent = G.multi ? 'Próxima rodada' : 'Jogar de novo';
  $('#btnMenu').textContent = G.multi && G.isHost ? 'Voltar à sala' : 'Voltar ao menu';
  if (G.multi && !G.isHost) $('#btnMenu').textContent = 'Sair da sala';
  G.scores = Object.assign(G.scores, st.sc || {});
  renderMoments(st);
  renderReplay(st);
  renderPodium(st);
}
// ---------------------------------------------------------------- replay: the agent's path seen from above
// floors as plates (each floor its own shade), the path coloured by floor, a red dot where the laser landed on the agent,
// gold where a real mission was done, the shot as an X.
function renderReplay(st) {
  let box = $('#replay'); if (!box) { box = document.createElement('div'); box.id = 'replay'; box.innerHTML = '<div class="eyebrow">O trajeto do agente</div><canvas width="824" height="340"></canvas><p class="note"></p>'; $('#revealAgent').after(box); }
  const tr = st.tr || []; box.hidden = st.ag < 0 || tr.length < 6;
  if (box.hidden) return;
  const cv = box.querySelector('canvas'), g = cv.getContext('2d'), W = cv.width, H = cv.height;
  // frame what the agent went through (path, missions, the shot) with some room around, not the whole map; a tall frame turns sideways
  const pts = []; for (let i = 0; i < tr.length; i += 3) pts.push([tr[i] / 10, tr[i + 1] / 10]);
  for (const r of (st.lg || []).filter(r => r[1] === st.ag && r[3] === 1)) { const m = MISSIONS[r[2]]; if (m) pts.push(PROPS[m.p].s); }
  const se = st.sh ? st.ents.find(e => e.id === st.sh.e) : null; if (se) pts.push([se.x, se.z]);
  let x0 = Math.min(...pts.map(q => q[0])) - 3, x1 = Math.max(...pts.map(q => q[0])) + 3, z0 = Math.min(...pts.map(q => q[1])) - 3, z1 = Math.max(...pts.map(q => q[1])) + 3;
  const side = z1 - z0 > (x1 - x0) * 1.2, U = side ? [z0, z1, x0, x1] : [x0, x1, z0, z1];
  if (U[1] - U[0] < 14) { const c = (U[0] + U[1]) / 2; U[0] = c - 7; U[1] = c + 7; }
  if (U[3] - U[2] < 8) { const c = (U[2] + U[3]) / 2; U[2] = c - 4; U[3] = c + 4; }
  const k = Math.min((W - 24) / (U[1] - U[0]), (H - 24) / (U[3] - U[2])), ou = (W - (U[1] - U[0]) * k) / 2, ov = (H - (U[3] - U[2]) * k) / 2;
  const P = (x, z) => side ? [ou + (z - U[0]) * k, ov + (U[3] - x) * k] : [ou + (x - U[0]) * k, ov + (z - U[2]) * k];
  const LVC = ['#6f7a8c', '#8a7a5c', '#5c7f8a', '#7c6a8a', '#6a8a6c', '#8a6a6a', '#8a8a5c'];
  const lvCol = lv => LVC[lv % LVC.length];
  g.clearRect(0, 0, W, H);
  LEVELS.forEach((L, i) => { const [a, b] = P(L.x0, L.z0), [c, d] = P(L.x1, L.z1), l = Math.min(a, c), t = Math.min(b, d); g.fillStyle = lvCol(i) + '33'; g.strokeStyle = lvCol(i) + '99'; g.lineWidth = 2; g.fillRect(l, t, Math.abs(c - a), Math.abs(d - b)); g.strokeRect(l, t, Math.abs(c - a), Math.abs(d - b)); });
  // the path, a segment at a time, in the colour of its floor
  g.lineCap = 'round'; g.lineJoin = 'round';
  for (let i = 3; i < tr.length; i += 3) {
    const [a, b] = P(tr[i - 3] / 10, tr[i - 2] / 10), [c, d] = P(tr[i] / 10, tr[i + 1] / 10);
    g.strokeStyle = 'rgba(0,0,0,.55)'; g.lineWidth = 9; g.beginPath(); g.moveTo(a, b); g.lineTo(c, d); g.stroke();
    g.strokeStyle = tr[i + 2] === tr[i - 1] ? '#f3ecdc' : '#d9a441'; g.lineWidth = 5; g.beginPath(); g.moveTo(a, b); g.lineTo(c, d); g.stroke();
  }
  const dot = (x, z, r, fill, line) => { const [a, b] = P(x, z); g.beginPath(); g.arc(a, b, r, 0, Math.PI * 2); g.fillStyle = fill; g.fill(); if (line) { g.strokeStyle = line; g.lineWidth = 3; g.stroke(); } };
  dot(tr[0] / 10, tr[1] / 10, 8, '#f3ecdc', '#0c0f14');
  for (const [, , o, real] of (st.lg || []).filter(r => r[1] === st.ag && r[3] === 1)) { const m = MISSIONS[o]; if (m) { const pp = PROPS[m.p]; dot(pp.s[0], pp.s[1], 11, '#d9a441', '#0c0f14'); } }
  for (const [, x, z] of st.lp || []) dot(x / 10, z / 10, 7, '#ff4134');
  const last = tr.length - 3, [ex, ez] = P(tr[last] / 10, tr[last + 1] / 10);
  const ae = st.ents.find(e => e.id === st.ag), [fx, fz] = ae ? P(ae.x, ae.z) : [ex, ez];
  g.strokeStyle = '#d9a441'; g.lineWidth = 4; g.beginPath(); g.arc(fx, fz, 13, 0, Math.PI * 2); g.stroke();
  if (se) { { const [a, b] = P(se.x, se.z); g.strokeStyle = '#ff4134'; g.lineWidth = 5; g.beginPath(); g.moveTo(a - 10, b - 10); g.lineTo(a + 10, b + 10); g.moveTo(a + 10, b - 10); g.lineTo(a - 10, b + 10); g.stroke(); } }
  let dist = 0; for (let i = 3; i < tr.length; i += 3) dist += Math.hypot(tr[i] - tr[i - 3], tr[i + 1] - tr[i - 2]) / 10;
  const n = (st.lp || []).length, floors = new Set(); for (let i = 2; i < tr.length; i += 3) floors.add(tr[i]);
  box.querySelector('.note').innerHTML = `<b>${n === 0 ? 'O laser nunca pousou nele.' : n === 1 ? 'O laser passou por ele 1 vez.' : `O laser passou por ele ${n} vezes.`}</b> Andou ${Math.round(dist)} m${floors.size > 1 ? ` por ${floors.size} andares` : ''}. <span class="lg"><i class="d s"></i>começo <i class="d g"></i>missão <i class="d r"></i>laser nele${st.sh ? ' <i class="x">✕</i>tiro' : ''}</span>`;
}
// ---------------------------------------------------------------- podium: every 5 rounds with friends, the night so far
const SESSION_N = 5;
const SESS = { seen: new Set(), p: {} };
function sessAdd(st) {
  const key = st.sd + ':' + st.rd; if (SESS.seen.has(key)) return; SESS.seen.add(key);
  for (const [peer, name] of Object.entries(st.nm || {})) {
    const q = SESS.p[peer] = SESS.p[peer] || { name, eye: 0, ghost: 0, ms: 0, bait: 0, rounds: 0 };
    q.name = name; q.rounds++;
    const r = st.rl[peer], ag = st.pm[peer] === st.ag;
    if (r === 's' && st.why === 'agent') q.eye++;
    if (ag) { q.ms += progOf(st); if (st.w === 'g') q.ghost++; }
    if (r !== 's' && !ag) { q.bait += lurePts((st.lu || {})[st.pm[peer]]) + (st.sh && st.pm[peer] === st.sh.e ? 3 : 0); }
  }
}
function renderPodium(st) {
  let box = $('#podium'); if (!box) { box = document.createElement('div'); box.id = 'podium'; $('#scores').after(box); }
  if (!G.multi) { box.hidden = true; return; }
  sessAdd(st);
  const due = st.rd % SESSION_N === 0;
  $('#revealEyebrow').textContent += (st.ru && RULES[st.ru] ? ' · ' + RULES[st.ru].nome : '') + (due ? ' · fim da noite' : ` · rodada ${((st.rd - 1) % SESSION_N) + 1} de ${SESSION_N}`);
  box.hidden = !due; if (!due) return;
  const ps = Object.entries(SESS.p).map(([peer, q]) => Object.assign({ peer, pts: (st.sc || {})[peer] || 0 }, q)).sort((a, b) => b.pts - a.pts);
  const best = (f, min) => { let w = null; for (const q of ps) if (f(q) >= min && (!w || f(q) > f(w))) w = q; return w; };
  const titles = new Map(), give = (q, t) => { if (q && !titles.has(q.peer)) titles.set(q.peer, t); };
  give(best(q => q.eye, 1), 'Olho de águia'); give(best(q => q.ghost * 10 + q.ms, 1), 'Fantasma'); give(best(q => q.bait, 1), 'Melhor isca');
  const medal = ['🥇', '🥈', '🥉'];
  box.innerHTML = `<div class="eyebrow">Pódio da noite</div><ol>${ps.slice(0, 3).map((q, i) => `<li><span class="m">${medal[i]}</span><b>${esc(q.name)}</b> <span class="pts">${q.pts} pts</span>${titles.has(q.peer) ? `<small>${titles.get(q.peer)}</small>` : ''}</li>`).join('')}</ol>` +
    (ps.length > 3 ? `<p class="note">${ps.slice(3).filter(q => titles.has(q.peer)).map(q => `${esc(q.name)}: ${titles.get(q.peer)}`).join(' · ')}</p>` : '');
}
// "repeat the moments each human acted": a timeline of the round, every mission real or fake, then the shot
function renderMoments(st) {
  let box = $('#moments'); if (!box) { box = document.createElement('div'); box.id = 'moments'; $('#scores').before(box); }
  const who = id => { for (const [peer, eid] of Object.entries(st.pm || {})) if (eid === id) return (st.nm || {})[peer] || 'Jogador'; return id === st.ag ? 'Robô agente' : 'Robô cúmplice'; };
  const rows = (st.lg || []).map(([t, id, o, real]) => { const m = MISSIONS[o]; if (!m) return ''; return `<li><b>${fmt(t)}</b> ${esc(who(id))} · ${real === 2 ? 'pegou a encomenda' : real === 3 ? 'despiste' : real ? 'missão real' : 'missão falsa'}${real === 2 ? '' : ': ' + esc(m.label.toLowerCase())} <small>${esc(m.where)}</small></li>`; });
  if (st.sh1) { const o = outfitFor(st.sd, st.sh1.e, st); rows.push(`<li class="shot"><b>${fmt(st.sh1.t)}</b> Primeiro tiro, errado, em quem estava de ${esc(o.name)}</li>`); }
  if (st.sh && st.sh.t !== undefined) { const o = outfitFor(st.sd, st.sh.e, st); rows.push(`<li class="shot"><b>${fmt(st.sh.t)}</b> Tiro em quem estava de ${esc(o.name)}</li>`); }
  box.innerHTML = rows.length ? `<div class="eyebrow">Momentos da rodada</div><ol>${rows.join('')}</ol>` : '';
  box.hidden = !rows.length;
}

// ---------------------------------------------------------------- input
const keyDown = new Set();
addEventListener('keydown', e => {
  if (e.target.tagName === 'INPUT') { if (e.key === 'Enter' && e.target.id === 'codeIn') joinRoom(); else if (e.key === 'Enter' && e.target.id === 'nome' && inviteCode && !$('#btnInvite').hidden) enterRoom(inviteCode, false); return; }
  const k = e.key.toLowerCase(); keyDown.add(k);
  if (G.screen !== 'game') return;
  if (G.role === 's') {
    if (k === ' ') { e.preventDefault(); if (!e.repeat) setScope(!snip.scoped); }
    if (k === 'f') markUnderCrosshair();
    if (k === 'shift' && !e.repeat && snip.gasp <= 0 && snip.air > 0.15) snip.hold = true;
    if (k === 'escape') setScope(false);
  } else if (ctrl.act && challengeKey(k)) e.preventDefault();
  else if (k === 'e') tryAct();
  else if (k === 'g') toggleLure();
  if (['arrowup', 'arrowdown', 'arrowleft', 'arrowright', ' '].includes(k)) e.preventDefault();
});
addEventListener('keyup', e => { keyDown.delete(e.key.toLowerCase()); if (e.key === 'Shift') snip.hold = false; });
addEventListener('blur', () => { keyDown.clear(); snip.hold = false; });
canvas.addEventListener('contextmenu', e => e.preventDefault());
const ray = new T.Raycaster(); const ndc = new T.Vector2();
// fingers on the canvas (sniper, touch): one drags the scope, two pinch the zoom, a short tap on the open view aims there
const TOUCHES = new Map(); let pinch = null, tapAt = null;
const pinchDist = () => { const [a, b] = [...TOUCHES.values()]; return Math.hypot(a.x - b.x, a.y - b.y) || 1; };
function selectGuestTarget(px, py, st) {
  if (ctrl.lk || st.ents.find(e => e.id === G.myEid)?.anim === 5) return;
  const target = pickGuestTarget(px, py, st);
  if (!target) return;
  const { it, lv } = target;
  let tx = it ? it.x : target.x, tz = it ? it.z : target.z;
  if (!it || it.k === 'bar') [tx, tz] = navFree(tx, tz, lv);
  if (ctrl.act) cancelAct();
  Object.assign(ctrl, { pose: null, settle: null, detours: 0, stuck: 0, lastD: 1e9, tlv: lv, goal: it });
  ctrl.path = route(ctrl.x, ctrl.z, ctrl.lv, tx, tz, lv);
  clickRipple(tx, tz, LVY(lv), !!it);
}
canvas.addEventListener('pointerdown', e => {
  if (e.pointerType !== 'mouse') { TOUCHES.set(e.pointerId, { x: e.clientX, y: e.clientY }); if (TOUCHES.size === 2) pinch = { d: pinchDist(), z: snip.zoom, iz: isoState.zoom }; tapAt = TOUCHES.size === 1 ? { x: e.clientX, y: e.clientY, t: performance.now() } : null; }
  canvas.focus(); audio();
  const st = currentState(); if (G.screen !== 'game' || !st) return;
  snip.lastPX = e.clientX; snip.lastPY = e.clientY;
  if (G.role === 's' && st.ph === 'play') {
    if (e.button === 2) { setScope(!snip.scoped); return; }
    if (e.pointerType !== 'mouse') return;
    if (!snip.scoped) { aimFromPointer(e.clientX, e.clientY); setScope(true); } else shoot();
    return;
  }
  if (G.role && G.role !== 's' && st.ph === 'play' && e.button === 0 && e.pointerType === 'mouse') selectGuestTarget(e.clientX, e.clientY, st);
});
const touchUp = e => {
  if (e.pointerType === 'mouse' || !TOUCHES.delete(e.pointerId)) return;
  if (TOUCHES.size < 2) pinch = null;
  if (TOUCHES.size === 1) { const p = [...TOUCHES.values()][0]; snip.lastPX = p.x; snip.lastPY = p.y; } // the finger left behind keeps dragging from where it is
  const st = currentState();
  if (e.type === 'pointerup' && tapAt && G.screen === 'game' && st?.ph === 'play' && Math.hypot(e.clientX - tapAt.x, e.clientY - tapAt.y) < 12 && performance.now() - tapAt.t < 700) {
    if (G.role === 's') { if (!snip.scoped) { aimFromPointer(e.clientX, e.clientY); setScope(true); } }
    else if (G.role) selectGuestTarget(e.clientX, e.clientY, st);
  }
  tapAt = null;
};
canvas.addEventListener('pointerup', touchUp); canvas.addEventListener('pointercancel', touchUp);
canvas.addEventListener('pointermove', e => {
  if (e.pointerType !== 'mouse' && TOUCHES.has(e.pointerId)) {
    TOUCHES.set(e.pointerId, { x: e.clientX, y: e.clientY });
    if (pinch) { // two fingers: zoom with the spread, no aiming
      if (G.role === 's' && snip.scoped) { const z = Math.max(3, Math.min(10, Math.round(pinch.z * pinchDist() / pinch.d))); if (z !== snip.zoom) { snip.zoom = z; $('#zoomTag').textContent = z + '×'; sndZoom(); } }
      else if (G.role !== 's') isoState.zoom = Math.max(5, Math.min(16, pinch.iz * pinch.d / pinchDist())); // the party view: spread to come closer
      return;
    }
    if (!e.isPrimary && TOUCHES.size > 1) return;
  }
  if (G.screen !== 'game' || G.role !== 's') return;
  if (!snip.scoped) { if (e.pointerType === 'mouse') aimFromPointer(e.clientX, e.clientY); }
  else {
    const dx = (snip.lastPX == null ? 0 : e.clientX - snip.lastPX), dy = (snip.lastPY == null ? 0 : e.clientY - snip.lastPY);
    const mx = document.pointerLockElement ? e.movementX : dx, my = document.pointerLockElement ? e.movementY : dy;
    const k = T.MathUtils.degToRad(scopeCam.fov) / innerHeight * (e.pointerType === 'mouse' ? 1 : -1);
    snip.yaw += mx * k; snip.pitch -= my * k; clampAim();
  }
  snip.lastPX = e.clientX; snip.lastPY = e.clientY;
});
canvas.addEventListener('wheel', e => {
  e.preventDefault();
  if (G.role === 's' && snip.scoped) { snip.zoom = Math.max(3, Math.min(10, snip.zoom + (e.deltaY < 0 ? 1 : -1))); $('#zoomTag').textContent = snip.zoom + '×'; sndZoom(); }
  else { isoState.zoom = Math.max(5, Math.min(16, isoState.zoom * (e.deltaY > 0 ? 1.1 : 0.9))); }
}, { passive: false });
$('#scopeBtn').onclick = () => setScope(!snip.scoped);
$('#zoomBtn').onclick = () => { snip.zoom = snip.zoom >= 10 ? 4 : snip.zoom + 2; $('#zoomTag').textContent = snip.zoom + '×'; sndZoom(); };
$('#markBtn').onclick = () => markUnderCrosshair();
{ const bb = $('#breathBtn'); const on = () => { if (snip.gasp <= 0 && snip.air > 0.15) snip.hold = true; }; const off = () => { snip.hold = false; }; bb.addEventListener('pointerdown', on); bb.addEventListener('pointerup', off); bb.addEventListener('pointercancel', off); bb.addEventListener('pointerleave', off); }
$('#shootBtn').onclick = () => { if (!snip.scoped) setScope(true); else shoot(); };
// the mission card folds down to its title with a tap (on a phone it would otherwise cover part of the party)
$('#roleCard').addEventListener('click', e => { if (e.target.closest('details,summary,a,button')) return; $('#roleCard').classList.toggle('min'); });
$('#actBtn').onclick = () => { if (!(ctrl.act && challengeKey('e'))) tryAct(); };
$('#lureBtn').onclick = () => toggleLure();

function clampAim() { snip.yaw = Math.max(-0.75, Math.min(0.75, snip.yaw)); snip.pitch = Math.max(-1.0, Math.min(0.25, snip.pitch)); }
function aimFromPointer(px, py) {
  ndc.set(px / innerWidth * 2 - 1, -(py / innerHeight) * 2 + 1);
  ray.setFromCamera(ndc, wide);
  const d = ray.ray.direction; snip.yaw = Math.atan2(d.x, -d.z); snip.pitch = Math.asin(d.y); clampAim();
}
function setScope(on) {
  if (on && (G.role !== 's' || G.screen !== 'game')) on = false;
  NEST.visible = !on; // O primeiro plano aparece na vista aberta e libera o campo ampliado.
  if (snip.scoped === on) return;
  snip.scoped = on; show('#scope', on); if (!on) { $('#scopeVerdict').hidden = true; snip.unscopeT = 1; } $('#zoomTag').textContent = snip.zoom + '×'; document.body.classList.toggle('scoped', on);
  // coming up to the eye: the ring closes in and the image settles from half the zoom (see updateSniper)
  if (on) { const sc = $('#scope'); sc.classList.remove('opening'); void sc.offsetWidth; sc.classList.add('opening'); snip.zoomCur = Math.max(1.5, snip.zoom * 0.45); snip.px = 0; snip.py = 0; }
  if (G.screen === 'game') (on ? sndScopeIn : sndScopeOut)();
  if (on) { try { const r = canvas.requestPointerLock && matchMedia('(pointer:fine)').matches ? canvas.requestPointerLock() : null; if (r && r.catch) r.catch(() => { }); } catch (e) { } }
  else if (document.pointerLockElement) try { document.exitPointerLock(); } catch (e) { }
}
const occTargets = () => SCEN.id ? CHARS.concat(SCEN.occ || []) : CHARS.concat(OCCLUDERS);
function crosshairHit() {
  ndc.set(0, 0); ray.setFromCamera(ndc, scopeCam);
  const h = ray.intersectObjects(occTargets(), true)[0];
  if (!h) return null;
  if (h.object.userData.eid !== undefined) return { eid: h.object.userData.eid, point: h.point };
  return { eid: -1, point: h.point, blocked: true };
}
function markUnderCrosshair() {
  const st = currentState(); if (!snip.scoped || !st || st.ph !== 'play') return;
  const h = crosshairHit();
  if (!h || h.eid < 0) { toast(h && h.blocked ? 'Algo está na frente.' : 'Ninguém na mira.'); return; }
  const i = snip.marks.indexOf(h.eid);
  if (i >= 0) snip.marks.splice(i, 1); else { snip.marks.push(h.eid); if (snip.marks.length > 3) snip.marks.shift(); }
  sndScope();
  { const o = outfitFor(st.sd, h.eid, st); toast(i >= 0 ? 'Anotação apagada: ' + o.name : 'Anotado no caderno: ' + o.name); }
  if (G.sim) G.sim.mk = snip.marks.slice(); else Net.set({ mk: snip.marks.slice() });
}
function shoot() {
  const st = currentState(); if (!st || st.ph !== 'play' || snip.shotSent) return;
  const h = crosshairHit();
  if (!h || h.eid < 0) { toast(h && h.blocked ? 'Tiro bloqueado: tem algo na frente.' : 'Ninguém na mira. O tiro não foi disparado.', 'bad'); return; }
  // with a second bullet the first one's body is still in the scene: a shot at it would be swallowed and lock the trigger
  if (st.ents.find(e => e.id === h.eid)?.anim === 5) { toast('Essa pessoa já caiu. A bala não foi gasta.', 'bad'); return; }
  $('#scopeVerdict').hidden = true;
  snip.shotSent = true; snip.kick = 1; snip.kickYaw = (Math.random() - .5) * .014; snip.kickRoll = (Math.random() > .5 ? 1 : -1) * (1.2 + Math.random() * .8); snip.boltT = .75;
  NEST_FX.flashT = 0.09; NEST_FX.scare = 8; snip.firedAt = performance.now();
  { const r = NEST_FX.rifle; NEST_FX.case = { p: new T.Vector3(r.position.x + .13, r.position.y + .05, r.position.z + .04), v: new T.Vector3(), vx: 1.1 + Math.random() * 0.4, vy: 1.4, vz: 0.3 - Math.random() * 0.3, spin: 30, rx: 0, hits: 0 }; }
  spawnShotFX(h.point);
  // Optical muzzle glow + subtle rising gunsmoke wisps visible right through the scope lens
  lensFlash('rgba(255,175,85,.42)', .11, 0, .88, 1.05);
  lensFlash('rgba(255,220,165,.15)', .08, 0, 0, 1.2);
  for (let i = 0; i < 5; i++) lensPart('smoke', { x: lensRnd(-.32, .32), y: lensRnd(.62, .95), vx: (snip.wind || 0) * .09 + lensRnd(-.05, .05), vy: lensRnd(-.48, -.28), life: lensRnd(1.2, 2.0), r: lensRnd(.14, .24) });
  const sd = st.sd;
  setTimeout(() => { if (G.seed === sd && G.screen === 'game') sndBolt(); }, 380);
  sndShot(); sndEcho(); { const f = $('#flash'); f.style.opacity = '0.22'; setTimeout(() => f.style.opacity = '0', 55); }
  if (G.sim) G.sim.shoot(h.eid); else Net.set({ shot: { rd: st.rd, e: h.eid } });
}

// guest actions: missions, the stair, and the small things anyone can do (sit, lie down, play, dance, warm up, chat)
function nearestProp(x, z, lv) {
  let best = -1, bd = IR;
  PROPS.forEach((m, i) => { if (m.lv !== lv) return; const d = Math.hypot(x - m.s[0], z - m.s[1]); if (d < bd && navSight(NAV.lv[lv], [x, z], m.s)) { bd = d; best = i; } });
  return best;
}
// which act the local guest does at a prop: the agent's pending mission there, otherwise a decoy chosen per round
function missionAtProp(p, st) {
  // the delivery waits for the parcel: until then its object only offers a decoy
  if (G.role === 'a') { const o = st.ms.find(o => MISSIONS[o].p === p && !st.dn.includes(o) && !(st.ts && o === st.ts[0] && !st.tg)); if (o !== undefined) return o; }
  const ms = PROPS[p].ms, i = ((st.rd || 1) * 7 + p * 3) % ms.length;
  // the decoy must not be the delivery itself (it would look like the real one and then not count)
  return G.role === 'a' && st.ts && !st.tg && ms[i] === st.ts[0] && ms.length > 1 ? ms[(i + 1) % ms.length] : ms[i];
}
const FIRE_AT = [-10.2, -16.6];
// the agent fetching the parcel of the two-step mission
const isFetch = (p, st) => G.role === 'a' && !!st.ts && !st.tg && p === st.ts[1];
const FETCH_LABEL = 'Pegar a encomenda';
function missionInteraction(p, st) {
  const o = missionAtProp(p, st);
  return { k: 'mission', o, label: isFetch(p, st) ? FETCH_LABEL : MISSIONS[o].label };
}
function seatOccupied(s, st) {
  return st.ents.some(e => e.id !== G.myEid && e.anim !== 5 && Math.abs((e.y || 0) - LVY(s.lv)) < 0.5 && Math.hypot(e.x - s.x, e.z - s.z) < 0.45);
}
const seatInteraction = slot => ({ k: 'seat', slot, anim: SEAT_ANIM[slot.type], label: SEAT_LABEL[slot.type] });
function barInteraction(x, z, lv) {
  const bar = BAR_ZONES.find(b => b.lv === lv && Math.hypot(x - b.x, z - b.z) < b.r);
  if (bar) return { k: 'pose', anim: 6, dur: 3.2, rot: bar.rot, label: bar.label || 'Pedir um drinque' };
  if (!SCEN.id && ((lv === 0 && x > -11.2 && x < -3.9 && z > -6.5 && z < -4.6) || (lv === 1 && x > 7.4 && x < 10.6 && z > -12.7 && z < -11.0))) return { k: 'pose', anim: 6, dur: 3.2, rot: Math.PI, label: 'Pedir um drinque' };
  return null;
}
function nearInteraction(st) {
  const x = ctrl.x, z = ctrl.z, lv = ctrl.lv;
  const p = nearestProp(x, z, lv); if (p >= 0) return missionInteraction(p, st);
  const ns = nearStair(x, z, lv);
  if (ns) { const to = lv + ns.dir; return { k: 'stair', dir: ns.dir, li: ns.li, label: (ns.dir > 0 ? 'Subir para ' : 'Descer para ') + (SCEN.id ? LEVELS[to].name : to === 0 ? 'a festa' : to === 1 ? 'o terraço' : 'o ' + LEVELS[to].name + ' (' + to + 'º)') }; }
  let seat = null, sd = 1.3;
  for (const s of SLOTS) {
    if (s.lv !== lv || !SEAT_LABEL[s.type]) continue;
    const d = Math.hypot(x - s.x, z - s.z); if (d >= sd) continue;
    if (seatOccupied(s, st)) continue;
    sd = d; seat = s;
  }
  if (seat) return seatInteraction(seat);
  if (!SCEN.id && lv === 1 && Math.hypot(x - FIRE_AT[0], z - FIRE_AT[1]) < 2.6) return { k: 'pose', anim: 10, rot: Math.atan2(FIRE_AT[0] - x, FIRE_AT[1] - z), label: 'Esquentar as mãos' };
  if ((!SCEN.id && lv === 0 && x > 1 && x < 8 && z > 1 && z < 7) || (SCEN.id && SLOTS.some(s => s.lv === lv && s.type === 'dance' && Math.hypot(s.x - x, s.z - z) < 1.3))) return { k: 'pose', anim: 3, label: 'Dançar' };
  const bar = barInteraction(x, z, lv); if (bar) return bar;
  let other = null, od = 1.5;
  for (const e of st.ents) { if (e.id === G.myEid || e.anim === 5 || Math.abs((e.y || 0) - LVY(lv)) > 0.5) continue; const d = Math.hypot(e.x - x, e.z - z); if (d < od) { od = d; other = e; } }
  if (other) return { k: 'pose', anim: 4, rot: Math.atan2(other.x - x, other.z - z), label: 'Conversar' };
  return null;
}
function startClimb(dir, li = 0, keepGoal = false) { ctrl.lk = { dir, s: dir > 0 ? 0 : 1, li }; ctrl.pose = null; ctrl.settle = null; if (!keepGoal) ctrl.goal = null; ctrl.stuck = 0; ctrl.lastD = 1e9; }
// what a click at (x, z) on level lv is aiming at: a free seat, a mission object, a stair end or the bar; null for plain floor
function interactAt(x, z, lv, st) {
  let best = null, bd = 1.0;
  for (const s of SLOTS) {
    if (s.lv !== lv || !SEAT_LABEL[s.type]) continue;
    const d = Math.hypot(x - s.x, z - s.z); if (d >= bd) continue;
    if (seatOccupied(s, st)) continue;
    bd = d; best = { k: 'seat', x: s.x, z: s.z, slot: s, label: SEAT_LABEL[s.type], dl: s.type === 'tub' ? 2.0 : 0.9 };
  }
  PROPS.forEach((m, i) => { if (m.lv !== lv) return; const d = Math.min(Math.hypot(x - m.l[0], z - m.l[1]), Math.hypot(x - m.s[0], z - m.s[1])); if (d < bd) { bd = d; best = { k: 'mission', x: m.s[0], z: m.s[1], prop: i, label: missionInteraction(i, st).label }; } });
  LINKS.forEach((L, li) => {
    // A nearby stair must not steal a click aimed directly at a mission object or seat.
    if (L.lo === lv) { const d = Math.hypot(x - L.base[0], z - L.base[1]); if (d < (best ? bd : 1.6)) { bd = d; best = { k: 'stair', x: L.base[0], z: L.base[1], li, dir: 1, label: 'Subir' }; } }
    if (L.lo + 1 === lv) { const d = Math.hypot(x - L.top[0], z - L.top[1]); if (d < (best ? bd : 1.6)) { bd = d; best = { k: 'stair', x: L.top[0], z: L.top[1], li, dir: -1, label: 'Descer' }; } }
  });
  if (!best) {
    const bar = barInteraction(x, z, lv); if (bar) best = { k: 'bar', x, z, label: bar.label };
  }
  return best;
}
// A lamp, sign or painting is above the floor: projecting its pixel onto a floor plane moves the target behind it,
// sometimes even outside the map. Pick the visible solid surface first when it belongs to a mission object.
let propTargetCache = null;
function propTargets() {
  if (propTargetCache && propTargetCache.props === PROPS) return propTargetCache;
  const objects = new Map(), materials = new Map(), anchors = PROPS.map(() => []);
  const own = (map, key, pi) => { if (!map.has(key)) map.set(key, new Set()); map.get(key).add(pi); };
  const visit = (fx, pi) => {
    if (Array.isArray(fx)) { fx.forEach(f => visit(f, pi)); return; } if (!fx) return;
    if (fx.h) for (const q of resolveH(fx.h)) {
      if (q.isMaterial) own(materials, q, pi);
      else if (q.isObject3D) q.traverse(o => { if (o.isMesh) own(objects, o, pi); });
    }
    if (fx.k === 'screen') own(materials, screenMat, pi);
    if (fx.k === 'spawn' && fx.at[1] > .15) anchors[pi].push([fx.at[0], LVY(PROPS[pi].lv) + fx.at[1], fx.at[2]]);
  };
  PROPS.forEach((P, pi) => P.acts.forEach(a => visit(a[1], pi)));
  return (propTargetCache = { props: PROPS, objects, materials, anchors });
}
function pickGuestTarget(px, py, st) {
  ndc.set(px / innerWidth * 2 - 1, -(py / innerHeight) * 2 + 1); ray.setFromCamera(ndc, iso);
  const shown = o => { for (let q = o; q; q = q.parent) if (!q.visible) return false; return true; };
  const solid = (SCEN.id ? SCEN.occ || [] : OCCLUDERS).filter(o => shown(o) && !FLOORS.includes(o));
  const surface = ray.intersectObjects(solid, false)[0];
  if (surface) {
    // Assign a surface to the floor beneath it. A terrace floor must not select an object on the floor below.
    let lv = -1, y = -Infinity;
    LEVELS.forEach((L, i) => { const p = surface.point; if (L.y > y && L.y <= p.y + 0.08 && p.x >= L.x0 - 0.1 && p.x <= L.x1 + 0.1 && p.z >= L.z0 - 0.1 && p.z <= L.z1 + 0.1) { lv = i; y = L.y; } });
    const targets = propTargets(), owners = new Set(targets.objects.get(surface.object) || []);
    for (const mat of Array.isArray(surface.object.material) ? surface.object.material : [surface.object.material]) for (const i of targets.materials.get(mat) || []) owners.add(i);
    let pi = -1, best = Infinity;
    // Effects already name the actual mesh/material. Use that ownership for large objects and flat targets such as
    // the cinema screen, the red beanbag or a yoga mat, whose edges can be far from the object's look point.
    for (const i of owners) {
      const P = PROPS[i], d = Math.hypot(surface.point.x - P.l[0], surface.point.z - P.l[1]);
      if ((lv < 0 || P.lv === lv) && d < best) { best = d; pi = i; }
    }
    if (pi >= 0) best = -1;
    PROPS.forEach((P, i) => {
      const dy = surface.point.y - LVY(P.lv), radius = P.hitRadius || 1;
      let d = Math.hypot(surface.point.x - P.l[0], surface.point.z - P.l[1]) / radius;
      for (const a of targets.anchors[i]) if (Math.abs(a[1] - surface.point.y) < 1) d = Math.min(d, Math.hypot(surface.point.x - a[0], surface.point.z - a[2]));
      // Objects beyond a deck (the yacht's jet-ski, for example) can sit below its walking floor.
      if ((lv < 0 || P.lv === lv) && dy > (lv < 0 ? -3 : 0.15) && dy < SCENE_BOX.top && d < 1 && d < best) { best = d; pi = i; }
    });
    if (pi >= 0) {
      const P = PROPS[pi];
      return { x: P.s[0], z: P.s[1], lv: P.lv, it: { k: 'mission', x: P.s[0], z: P.s[1], prop: pi, label: missionInteraction(pi, st).label } };
    }
  }
  const hit = ray.intersectObjects(FLOORS)[0]; if (!hit) return null;
  const x = hit.point.x, z = hit.point.z, lv = hit.object.userData.lv || 0;
  return { x, z, lv, it: interactAt(x, z, lv, st) };
}
function goalInteraction(goal, st) {
  if (ctrl.lv !== ctrl.tlv) return null;
  if (goal.k === 'mission') {
    const P = PROPS[goal.prop];
    if (P && P.lv === ctrl.lv && Math.hypot(P.s[0] - ctrl.x, P.s[1] - ctrl.z) < IR && navSight(NAV.lv[ctrl.lv], [ctrl.x, ctrl.z], P.s)) return missionInteraction(goal.prop, st);
  }
  if (goal.k === 'seat' && !seatOccupied(goal.slot, st)) return seatInteraction(goal.slot);
  if (goal.k === 'stair') return goal;
  if (goal.k === 'bar') return barInteraction(ctrl.x, ctrl.z, ctrl.lv);
  return null;
}
function tryAct(goal = null, st = currentState()) {
  if (!st || st.ph !== 'play' || !G.role || G.role === 's' || ctrl.act || ctrl.lk || st.ents.find(e => e.id === G.myEid)?.anim === 5) return;
  if (ctrl.pose) { ctrl.pose = null; ctrl.settle = null; return; }
  const it = goal ? goalInteraction(goal, st) : nearInteraction(st); if (!it) return;
  ctrl.path = []; ctrl.goal = null;
  if (it.k === 'mission') { ctrl.act = { o: it.o, t: 0, d: playerActDur(it.o, st.rd), ch: makeChallenge(it.o, st.rd), label: it.label, fetch: it.label === FETCH_LABEL }; const m = MISSIONS[it.o]; ctrl.settle = { rot: Math.atan2(m.l[0] - ctrl.x, m.l[1] - ctrl.z) }; return; }
  if (it.k === 'stair') { startClimb(it.dir, it.li); return; }
  // seats and poses are eased into over a few frames instead of snapping
  if (it.k === 'seat') { ctrl.settle = { x: it.slot.x, z: it.slot.z, rot: it.slot.rot }; ctrl.pose = { anim: it.anim, nt: 0 }; return; }
  ctrl.pose = { anim: it.anim, until: it.dur ? performance.now() / 1000 + it.dur : 0 }; if (it.rot !== undefined) ctrl.settle = { rot: it.rot };
}
// a ripple on the floor where the player clicked (gold when it is something to use)
const rippleMesh = floorMarker('ripple');
let rippleT = 9;
function clickRipple(x, z, y, gold) { rippleMesh.position.set(x, y + 0.03, z); rippleMesh.material.color.set(gold ? 0xffd27a : 0xdfe8ff); rippleT = 0; }
function stepRipple(dt) {
  rippleT += dt; const k = rippleT / 0.55;
  rippleMesh.visible = k < 1;
  if (k < 1) { const sc = 0.5 + k * 1.6; rippleMesh.scale.set(sc, sc, 1); rippleMesh.material.opacity = 0.9 * (1 - k) * (1 - k); }
}
const sndStep = () => tone(150 + Math.random() * 30, 0.035, 0.012, 'triangle');
// a key pressed while doing an act: true when the challenge used it
function challengeKey(k) {
  const a = ctrl.act, ch = a && a.ch; if (!ch) return false;
  if (k === 'escape') { cancelAct(); return true; }
  if (ch.k === 'seq' && k in ARROW_KEYS) {
    if (ch.i >= ch.keys.length) return true;
    if (ARROW_KEYS[k] === ch.keys[ch.i]) { ch.i++; ch.err = 0; tone(520 + ch.i * 90, 0.06, 0.03, 'triangle'); }
    else { ch.i = Math.max(0, ch.i - 1); ch.err = 0.35; tone(140, 0.12, 0.04, 'square'); }
    return true;
  }
  if (ch.k === 'ponto' && (k === 'e' || k === ' ' || k === 'enter')) {
    if (ch.hits >= ch.need || ch.miss > 0) return true;
    if (Math.abs(needleAt(ch, a.t) - ch.c) <= ch.w / 2) { ch.hits++; tone(660 + ch.hits * 120, 0.07, 0.03, 'triangle'); }
    else { ch.hits = Math.max(0, ch.hits - 1); ch.miss = 0.45; tone(140, 0.12, 0.04, 'square'); }
    return true;
  }
  if (ch.k === 'girar' && k in ARROW_KEYS) {
    const d = ARROW_KEYS[k]; if (ch.i >= ch.n || (d !== 0 && d !== 2)) return true;
    if (d !== ch.last) { ch.i++; ch.last = d; ch.err = 0; tone(300 + ch.i * 40, 0.05, 0.025, 'triangle'); }
    else { ch.err = 0.3; tone(140, 0.1, 0.03, 'square'); }
    return true;
  }
  if (ch.k === 'pulso' && (k === 'e' || k === ' ' || k === 'enter')) {
    if (ch.hits >= ch.need || ch.miss > 0) return true;
    const f = beatAt(ch, a.t), beat = Math.round(a.t / ch.per + ch.ph);
    if (Math.min(f, 1 - f) <= ch.w / 2 && beat !== ch.lb) { ch.hits++; ch.lb = beat; tone(520 + ch.hits * 130, 0.07, 0.03, 'triangle'); }
    else { ch.hits = 0; ch.miss = 0.45; tone(140, 0.12, 0.04, 'square'); }
    return true;
  }
  return k === 'e'; // E again does not restart the act
}
// the accomplice's distraction is armed first and goes off with the next fake mission they finish
function toggleLure() {
  const st = currentState(); if (G.role !== 'c' || !st || st.ph !== 'play' || (st.dz || []).includes(G.myEid)) return;
  ctrl.dzArm = !ctrl.dzArm; G.lureKey = '';
  toast(ctrl.dzArm ? 'Despiste armado: a próxima missão falsa faz o rádio do sniper ouvir algo mudar.' : 'Despiste guardado para depois.');
}
// the accomplice's own tally, kept up to date on the role card and the touch button
function updateLure(st) {
  if (G.role !== 'c' || st.ph !== 'play') return;
  const u = (st.lu || {})[G.myEid] || [0, 0], used = (st.dz || []).includes(G.myEid), n = lurePts(u);
  const key = u.join(',') + used + !!ctrl.dzArm; if (key === G.lureKey) return; G.lureKey = key;
  const box = $('#lure'); if (box) box.innerHTML = `<div class="eyebrow">Seus pontos de isca · ${n}/${LURE.max}</div><p class="muted">${u[0]} s com o laser em você · ${u[1]} s no caderno do sniper<br><small>1 ponto a cada ${LURE.laser} s na mira ou ${LURE.mark} s no caderno</small></p>`
    + `<button id="lureCardBtn"${used ? ' disabled' : ''}>${used ? 'Despiste usado' : ctrl.dzArm ? 'Despiste armado · desarmar' : 'Armar despiste (1 por rodada)'}</button>`;
  const b = $('#lureCardBtn'); if (b) b.onclick = e => { e.stopPropagation(); toggleLure(); };
  const tb = $('#lureBtn'); tb.hidden = used || !matchMedia('(pointer:coarse)').matches; tb.textContent = ctrl.dzArm ? 'Desarmar' : 'Despiste'; tb.classList.toggle('on', !!ctrl.dzArm);
}
function cancelAct() { if (ctrl.act) { ctrl.act = null; toast('Ação interrompida.'); } }
function stepAct(dt, st) {
  const a = ctrl.act, ch = a.ch; a.t += dt;
  if (ch.err > 0) ch.err -= dt;
  if (ch.miss > 0) ch.miss -= dt;
  if (ch.k === 'calma') {
    const L = laserFor(st); ch.near = !!L && Math.abs(L.y - ctrl.y) < 3 && Math.hypot(L.x - ctrl.x, L.z - ctrl.z) < LASER_NEAR;
    ch.p = Math.max(0, Math.min(1, ch.p + (ch.near ? -0.3 : 1) * dt / a.d));
  }
  // never quicker than the short end of the gesture's span, so no one finishes in a blink
  if (challengeProgress(a) >= 1 && a.t >= GESTURES[MISSIONS[a.o].g].d[0]) finishAct(st);
}
// the challenge drawn in the prompt (rebuilt only when what it shows changes)
let miniKey = '';
function drawMini() {
  const box = $('#mini'), a = ctrl.act, ch = a && a.ch;
  if (!ch || ch.k === 'segurar') { if (!box.hidden) { box.hidden = true; box.innerHTML = ''; miniKey = ''; } return; }
  box.hidden = false;
  const tt = ch.tt ? `<div class="tt">${esc(ch.tt)}</div>` : ''; // the place's version of the challenge names itself
  const touch = matchMedia('(pointer:coarse)').matches;
  if (ch.k === 'seq') {
    const key = 'seq' + a.o + ':' + ch.i + ':' + (ch.err > 0);
    if (key === miniKey) return; miniKey = key;
    box.innerHTML = tt + `<div class="seq${ch.err > 0 ? ' err' : ''}">${ch.keys.map((d, i) => `<b class="${i < ch.i ? 'ok' : i === ch.i ? 'cur' : ''}">${ARROWS[d]}</b>`).join('')}</div>`
      + (touch ? `<div class="pads">${ARROWS.map((s, d) => `<button data-d="${d}">${s}</button>`).join('')}</div><small>Toque nas setas na ordem · tocar no chão desiste</small>` : '<small>setas ou WASD · Esc sai</small>');
    box.querySelectorAll('button[data-d]').forEach(b => b.onclick = () => challengeKey(Object.keys(ARROW_KEYS)[[0, 2, 4, 6][+b.dataset.d]]));
  } else if (ch.k === 'ponto') {
    const key = 'ponto' + a.o;
    if (key !== miniKey) { miniKey = key; box.innerHTML = tt + `<div class="dial"><s style="left:${(ch.c - ch.w / 2) * 100}%;width:${ch.w * 100}%"></s><u></u></div><small></small>`; }
    box.querySelector('u').style.left = (needleAt(ch, a.t) * 100).toFixed(1) + '%';
    box.querySelector('.dial').classList.toggle('miss', ch.miss > 0);
    const tx = `${touch ? 'Toque em Agora' : 'Aperte E'} com o ponteiro na faixa · ${ch.hits}/${ch.need}`; const sm = box.querySelector('small'); if (sm.textContent !== tx) sm.textContent = tx;
  } else if (ch.k === 'calma') {
    const key = 'calma' + a.o + ch.near;
    if (key === miniKey) return; miniKey = key;
    box.innerHTML = tt + (ch.near ? '<small class="warn">A mira está perto: sua mão treme</small>' : '<small>Mão firme: só avança com a mira longe</small>');
  } else if (ch.k === 'girar') {
    const key = 'girar' + a.o + ':' + ch.i + ':' + ch.last + ':' + (ch.err > 0);
    if (key === miniKey) return; miniKey = key;
    const nx = ch.last === 0 ? 2 : ch.last === 2 ? 0 : -1;
    box.innerHTML = tt + `<div class="seq${ch.err > 0 ? ' err' : ''}">${[0, 2].map(d => `<b class="${nx < 0 || nx === d ? 'cur' : ''}">${ARROWS[d]}</b>`).join('')}</div>`
      + (touch ? `<div class="pads">${[0, 2].map(d => `<button data-d="${d}">${ARROWS[d]}</button>`).join('')}</div>` : '') + `<small>Gire: ${ARROWS[0]} e ${ARROWS[2]} alternando · ${ch.i}/${ch.n}</small>`;
    box.querySelectorAll('button[data-d]').forEach(b => b.onclick = () => challengeKey(+b.dataset.d === 0 ? 'arrowleft' : 'arrowright'));
  } else if (ch.k === 'pulso') {
    const key = 'pulso' + a.o;
    if (key !== miniKey) { miniKey = key; box.innerHTML = tt + '<div class="beat"><i></i></div><small></small>'; }
    box.querySelector('i').style.transform = `scale(${(0.15 + 0.85 * beatAt(ch, a.t)).toFixed(3)})`;
    box.querySelector('.beat').classList.toggle('miss', ch.miss > 0);
    const tx = `${touch ? 'Toque em Agora' : 'Aperte E'} quando o círculo encher · ${ch.hits}/${ch.need} seguidas`; const sm = box.querySelector('small'); if (sm.textContent !== tx) sm.textContent = tx;
  }
}
function finishAct(st) {
  const o = ctrl.act.o, fetch = ctrl.act.fetch; ctrl.act = null; ctrl.actSeq++;
  const early = !!st.ts && !st.tg && o === st.ts[0], pending = !early && st.ms.includes(o) && !st.dn.includes(o);
  const d = G.role === 'c' && ctrl.dzArm && !(st.dz || []).includes(G.myEid); ctrl.dzArm = false;
  if (G.sim) G.sim.completeAct(G.myEid, o, d);
  else ctrl.actDone = d ? { o, s: ctrl.actSeq, rd: st.rd, d: 1 } : { o, s: ctrl.actSeq, rd: st.rd };
  if (d) toast('Despiste feito: daqui a pouco o rádio do sniper ouve algo mudar aqui.', 'good');
  else if (G.role === 'c') toast('Missão falsa feita. Se o sniper estiver olhando, ótimo.');
  else if (fetch) toast('Encomenda na mão. Agora entregue: ' + MISSIONS[st.ts[0]].label.toLowerCase() + '.');
  else if (G.role === 'a' && !pending) toast(early || (st.ts && !st.tg && MISSIONS[st.ts[0]].p === MISSIONS[o].p) ? 'Pegue a encomenda antes: ' + PROPS[st.ts[1]].where + '.' : 'Essa não é uma das suas missões pendentes.');
}
const PIANO_NOTES = [392, 440, 494, 587, 659, 784, 659, 587, 494, 440, 523, 587, 659, 523, 440, 392];

// ---------------------------------------------------------------- per-frame local logic
function updateLocal(dt, st) {
  meRing.visible = false; meTag.visible = false;
  if (G.screen !== 'game' || !st || st.ph === 'lobby') return;
  if (G.role && G.role !== 's' && G.myEid >= 0) {
    const dead = st.ents.find(e => e.id === G.myEid)?.anim === 5;
    if (dead || st.ph !== 'play') { ctrl.act = null; ctrl.pose = null; ctrl.settle = null; ctrl.path.length = 0; ctrl.goal = null; ctrl.vx = ctrl.vz = 0; }
    let vx = 0, vz = 0, moving = false;
    const now = performance.now() / 1000;
    if (st.ph === 'play' && !dead) {
      if (ctrl.lk) {
        // riding the spiral stair: input is ignored until the top or bottom
        if (!Sim.prototype.stepLink(ctrl, P_SPEED * 1.35, dt) && ctrl.path.length && !ctrl.path.some(w => w.link)) { const end = ctrl.path[ctrl.path.length - 1]; ctrl.path = route(ctrl.x, ctrl.z, ctrl.lv, end[0], end[1], ctrl.lv); } moving = true;
      } else {
        const fwd = new T.Vector3(); iso.getWorldDirection(fwd); fwd.y = 0; fwd.normalize();
        const right = new T.Vector3(-fwd.z, 0, fwd.x);
        let ix = 0, iz = 0;
        // while typing a sequence or turning, the arrows (and WASD) belong to the challenge; Esc or a click elsewhere walks away
        const typing = ctrl.act && ctrl.act.ch && (ctrl.act.ch.k === 'seq' || ctrl.act.ch.k === 'girar');
        if (!typing) {
          if (keyDown.has('w') || keyDown.has('arrowup')) { ix += fwd.x; iz += fwd.z; }
          if (keyDown.has('s') || keyDown.has('arrowdown')) { ix -= fwd.x; iz -= fwd.z; }
          if (keyDown.has('d') || keyDown.has('arrowright')) { ix += right.x; iz += right.z; }
          if (keyDown.has('a') || keyDown.has('arrowleft')) { ix -= right.x; iz -= right.z; }
        }
        if (ix || iz) { ctrl.path = []; ctrl.goal = null; const l = Math.hypot(ix, iz); vx = ix / l * P_SPEED; vz = iz / l * P_SPEED; }
        else if (ctrl.path.length) {
          const wp = ctrl.path[0];
          if (wp.link) {
            // only step onto the stair from its end; otherwise re-route there first
            const ns = nearStair(ctrl.x, ctrl.z, ctrl.lv);
            if (ns && ns.li === wp.li && ns.dir === wp.link) { ctrl.path.shift(); startClimb(wp.link, wp.li, true); }
            else { const end = ctrl.path[ctrl.path.length - 1]; ctrl.path = route(ctrl.x, ctrl.z, ctrl.lv, end[0], end[1], ctrl.tlv ?? ctrl.lv); }
          }
          else {
            const dx = wp[0] - ctrl.x, dz = wp[1] - ctrl.z, d = Math.hypot(dx, dz), last = ctrl.path.length === 1;
            if (d < 0.12) { ctrl.path.shift(); ctrl.stuck = 0; ctrl.lastD = 1e9; if (!ctrl.path.length && ctrl.goal) { const goal = ctrl.goal; ctrl.goal = null; ctrl.vx = ctrl.vz = 0; tryAct(goal, st); } }
            else {
              const sp = P_SPEED * (last && d < 0.7 ? Math.max(0.45, d / 0.7) : 1);
              vx = dx / d * sp; vz = dz / d * sp;
              // not getting closer (a lounger in the way, say): sidestep around it a few times, then give up
              ctrl.stuck = (ctrl.stuck || 0) + dt;
              if (ctrl.stuck > 0.9) {
                if (d > (ctrl.lastD ?? 1e9) - 0.12) {
                  const px = -dz / d, pz = dx / d; let ins = null;
                  for (const k of [1.4, -1.4, 2.4, -2.4]) { const sx = ctrl.x + px * k, sz = ctrl.z + pz * k; if (!blocked(sx, sz, RAD, ctrl.lv)) { ins = [sx, sz]; break; } }
                  if (ins && (ctrl.detours || 0) < 5) { ctrl.path.unshift(ins); ctrl.detours = (ctrl.detours || 0) + 1; }
                  else if (ctrl.path.length > 1 && !ctrl.path[1].link) ctrl.path.shift(); else { ctrl.path = []; ctrl.goal = null; }
                }
                ctrl.lastD = d; ctrl.stuck = 0;
              }
            }
          }
        }
        // ease the velocity so starts and stops read as weight, not teleports
        const ka = 1 - Math.exp(-dt * (vx || vz ? 11 : 16));
        ctrl.vx += (vx - ctrl.vx) * ka; ctrl.vz += (vz - ctrl.vz) * ka;
        const spd = Math.hypot(ctrl.vx, ctrl.vz);
        if (vx || vz) { if (ctrl.act) cancelAct(); ctrl.pose = null; ctrl.settle = null; }
        if (spd > 0.06) {
          // give other guests a little room
          let ax = 0, az = 0;
          for (const e of st.ents) { if (e.id === G.myEid || e.anim === 5 || Math.abs((e.y || 0) - ctrl.y) > 0.5) continue; const ex = ctrl.x - e.x, ez = ctrl.z - e.z, d = Math.hypot(ex, ez); if (d < 0.7 && d > 1e-3) { const w = (0.7 - d) / 0.7; ax += ex / d * w; az += ez / d * w; } }
          const mvx = ctrl.vx + ax * 0.6, mvz = ctrl.vz + az * 0.6;
          const bx = ctrl.x, bz = ctrl.z;
          const stair = ctrl.path[1]?.link;
          const access = stair || (ctrl.path.length === 1 && (ctrl.goal?.k === 'stair' || ctrl.goal?.k === 'seat'));
          const direct = access && Math.hypot(ctrl.path[0][0] - ctrl.x, ctrl.path[0][1] - ctrl.z) < (stair ? 0.9 : ctrl.goal?.dl || 0.9);
          if (direct) { ctrl.x += mvx * dt; ctrl.z += mvz * dt; } else moveC(ctrl, mvx, mvz, dt);
          if (Math.hypot(ctrl.x - bx, ctrl.z - bz) < 1e-4 && ctrl.path.length && !(vx || vz)) ctrl.path.shift();
          if (vx || vz) ctrl.rot = lerpAngle(ctrl.rot, Math.atan2(vx, vz), 1 - Math.exp(-dt * 12));
          moving = spd > 0.25;
          ctrl.stepT += dt * spd; if (ctrl.stepT > 0.62) { ctrl.stepT = 0; sndStep(); }
        } else { ctrl.vx = ctrl.vz = 0; }
        if (ctrl.settle && !moving) {
          const s = ctrl.settle, ks = 1 - Math.exp(-dt * 9);
          if (s.x !== undefined) { ctrl.x += (s.x - ctrl.x) * ks; ctrl.z += (s.z - ctrl.z) * ks; }
          ctrl.rot = lerpAngle(ctrl.rot, s.rot, ks);
          if ((s.x === undefined || Math.hypot(s.x - ctrl.x, s.z - ctrl.z) < 0.01) && Math.abs(lerpAngle(ctrl.rot, s.rot, 1) - ctrl.rot) < 0.01) { if (s.x !== undefined) { ctrl.x = s.x; ctrl.z = s.z; } ctrl.rot = s.rot; ctrl.settle = null; }
        }
        if (ctrl.act) stepAct(dt, st);
        if (ctrl.pose) {
          if (ctrl.pose.until && now > ctrl.pose.until) ctrl.pose = null;
          else if (ctrl.pose.anim === 9) { ctrl.pose.nt -= dt; if (ctrl.pose.nt <= 0) { ctrl.pose.nt = 0.26 + Math.random() * 0.1; ctrl.pose.ni = ((ctrl.pose.ni || 0) + 1) % PIANO_NOTES.length; tone(PIANO_NOTES[ctrl.pose.ni], 0.35, 0.035, 'triangle'); } }
        }
      }
      ctrl.y = ctrl.lk ? ctrl.y : LVY(ctrl.lv);
    }
    // a player left standing slips into the same chatting stance the guests keep, so standing stock-still is not a tell
    const st0 = ctrl.stillT || 0; ctrl.stillT = dead || moving || ctrl.act || ctrl.pose ? 0 : st0 + dt;
    if (st0 <= 1.6 && ctrl.stillT > 1.6) ctrl.idleA = idleAnimAt(ctrl.x, ctrl.z, ctrl.lv);
    ctrl.anim = dead ? 5 : moving ? 1 : ctrl.act ? MISSIONS[ctrl.act.o].ga : ctrl.pose ? ctrl.pose.anim : ctrl.stillT > 1.6 ? ctrl.idleA ?? 4 : 0;
    if (G.sim && !dead) G.sim.setPlayer(G.myEid, ctrl.x, ctrl.z, ctrl.rot, ctrl.anim, ctrl.y);
    isoState.tx = ctrl.x; isoState.tz = ctrl.z; isoState.ty = ctrl.y;
    stepRipple(dt);
    meRing.visible = !dead; meRing.position.set(ctrl.x, ctrl.y + 0.035, ctrl.z);
    G.tagT = Math.max(0, (G.tagT || 0) - dt);
    const tagA = dead || st.ph !== 'play' ? 0 : GINTRO.on ? 1 : Math.min(1, G.tagT);
    meTag.visible = tagA > 0; meTag.material.opacity = tagA; meTag.position.set(ctrl.x, ctrl.y + 2.75 + Math.sin(performance.now() / 260) * 0.07, ctrl.z);
    // prompt
    const it = st.ph === 'play' && !dead && !ctrl.lk && !ctrl.act ? (ctrl.pose ? { k: 'up', label: ctrl.pose.anim === 3 ? 'Parar de dançar' : [7, 8, 9, 12, 15, 16, 17].includes(ctrl.pose.anim) ? 'Levantar' : 'Parar' } : nearInteraction(st)) : null;
    if (ctrl.act) { show('#prompt', true); $('#promptText').textContent = (ctrl.act.label || MISSIONS[ctrl.act.o].label) + '…'; $('#promptBar').style.width = (challengeProgress(ctrl.act) * 100) + '%'; }
    else if (it) { show('#prompt', true); $('#promptText').innerHTML = matchMedia('(pointer:coarse)').matches ? esc(it.label) : `<kbd>E</kbd> ${esc(it.label)}`; $('#promptBar').style.width = '0%'; }
    else show('#prompt', false);
    drawMini();
    // on touch screens the act button doubles as the "now" of a needle challenge
    const pt = ctrl.act && ctrl.act.ch && (ctrl.act.ch.k === 'ponto' || ctrl.act.ch.k === 'pulso'), bl = pt ? 'Agora' : it && it.label;
    const ab = $('#actBtn'); ab.hidden = !(bl && matchMedia('(pointer:coarse)').matches); if (bl && ab.textContent !== bl) ab.textContent = bl;
    updateLure(st);
  } else { show('#prompt', false); if (ctrl.act) ctrl.act = null; drawMini(); }
}

// the radio only says roughly where something changed (level, side, front or back from the sniper's point of view);
// what changed is identified when the sniper frames that spot in the scope, zoomed in, for a moment
function lvLabel(lv) { const L = LEVELS[lv] || LEVELS[0]; return SCEN.id ? L.name : lv === 0 ? 'festa' : lv === 1 ? 'terraço' : L.name + ' (' + lv + 'º)'; }
function areaBins(o) {
  const m = MISSIONS[o], L = LEVELS[m.lv || 0] || LEVELS[0], q = m.l || m.s;
  const fx = (q[0] - L.x0) / ((L.x1 - L.x0) || 1), fz = (q[1] - L.z0) / ((L.z1 - L.z0) || 1);
  return [m.lv || 0, fx < 0.36 ? 0 : fx > 0.64 ? 2 : 1, fz > 0.5 ? 1 : 0];
}
const areaKey = o => areaBins(o).join(':');
function areaOf(o) {
  const m = MISSIONS[o], b = areaBins(o);
  const side = ['à esquerda', 'no centro', 'à direita'][b[1]], depth = b[2] ? 'perto da frente' : 'mais ao fundo';
  return (LV_N > 1 ? 'em ' + lvLabel(m.lv || 0) + ', ' : '') + side + ', ' + depth;
}
const idV = new T.Vector3();
// can the sniper see any part of the spot (a few points around it, from the floor up)?
function spotVisible(x, y, z) {
  const occ = SCEN.id ? (SCEN.occ || []) : OCCLUDERS, tg = new T.Vector3(), dir = new T.Vector3();
  for (const [ox, oy] of [[0, 0.9], [0, 0.4], [0.45, 0.7], [-0.45, 0.7], [0, 1.4]]) {
    tg.set(x + ox, y + oy, z); const dist = tg.distanceTo(SNIPER_POS); dir.copy(tg).sub(SNIPER_POS).normalize();
    ray.set(SNIPER_POS, dir); ray.far = dist; const h = ray.intersectObjects(occ, true)[0]; ray.far = Infinity;
    if (!h || h.distance > dist - 0.8) return true;
  }
  return false;
}
function scopeIdentify(dt, st) {
  if (!snip.scoped || snip.zoom < 5 || !st.tells.length) return;
  snip.idd = snip.idd || {}; snip.idT = snip.idT || {};
  const R = Math.min(innerWidth * 0.44, innerHeight * 0.44, innerHeight * 0.46) * 0.6;
  for (const o of new Set(st.tells)) {
    if (snip.idd[o]) continue;
    const m = MISSIONS[o], q = m.l || m.s;
    idV.set(q[0], LVY(m.lv || 0) + 0.9, q[1]);
    idV.project(scopeCam);
    const px = idV.x * innerWidth / 2, py = idV.y * innerHeight / 2;
    const seen = idV.z < 1 && Math.hypot(px, py) < R;
    // a spot behind something solid takes longer to make out (a few spots can't be seen from the sniper's roof at all)
    const need = seen && !spotVisible(q[0], LVY(m.lv || 0), q[1]) ? 1600 : 600;
    const now = performance.now(); snip.idT[o] = seen ? (snip.idT[o] || now) : 0;
    if (snip.idT[o] && now - snip.idT[o] > need) { snip.idd[o] = true; snip.nbKey = ''; toast('🔎 Identificado: ' + m.label.toLowerCase() + ' — ' + m.where, 'good'); tone(880, 0.12, 0.03); }
  }
}
// Each nest has its own small life on the lens and in the ear: things that belong to where the sniper is hiding
// (snow on the glass in the Alps, the bell shaking the tower in Venice, steam and the rails trembling at the
// station...). All faint, mostly at the edge of the glass and short, so the guests stay readable; a "shake" is a
// brief, small wobble of the sight, never enough to throw a steady aim. Reduced motion keeps sounds, drops shakes.
const LENS = { cv: null, g: null, size: 0, parts: [], fx: [], shake: 0, shakeF: 9, next: 0, map: -1, drawn: false };
const RM = matchMedia('(prefers-reduced-motion: reduce)');
const lensRnd = (a, b) => a + Math.random() * (b - a);
// a particle spawned at the rim (or anywhere, for things that land on the glass)
function lensPart(kind, o = {}) {
  const a = Math.random() * Math.PI * 2, rim = o.rim ?? 0.8;
  LENS.parts.push(Object.assign({ kind, x: Math.cos(a) * rim * Math.random(), y: Math.sin(a) * rim * Math.random(), vx: 0, vy: 0, t: 0, life: 3, r: 0.01, rot: Math.random() * 6, vr: 0 }, o));
}
const lensFlash = (col, life, x, y, r) => LENS.fx.push({ k: 'flash', col, life, t: 0, x, y, r });
const lensSweep = (col, life, ang = lensRnd(-0.5, 0.5), w = 0.35) => LENS.fx.push({ k: 'sweep', col, life, t: 0, ang, w });
const lensHaze = (col, life) => LENS.fx.push({ k: 'haze', col, life, t: 0 });
const lensShake = (a, f = 9) => { if (!RM.matches) { LENS.shake = Math.max(LENS.shake, a); LENS.shakeF = f; } };
const sndBell = () => { for (const [f, g] of [[196, 0.07], [392, 0.04], [523, 0.025], [784, 0.012]]) tone(f, 3.2, g); };
const sndRotor = () => { for (let i = 0; i < 12; i++) setTimeout(() => tone(46, 0.09, 0.05 * (1 - Math.abs(i - 6) / 7)), i * 115); };
const sndHorn = (f = 98, d = 1.6) => { tone(f, d, 0.035, 'sawtooth'); tone(f * 1.5, d, 0.015, 'sawtooth'); };
const sndChime = () => { tone(2093, 1.4, 0.025, 'triangle'); setTimeout(() => tone(3136, 1.1, 0.014, 'triangle'), 90); };
const sndPop = () => { noise(0.05, 4000, 0.18); setTimeout(() => noise(0.7, 900, 0.06), 70); };
const sndBuzz = () => { tone(180, 0.9, 0.012, 'sawtooth'); setTimeout(() => tone(176, 0.7, 0.01, 'sawtooth'), 400); };
const sndCreak = () => { tone(72, 1.0, 0.03, 'sawtooth'); setTimeout(() => tone(64, 0.8, 0.025, 'sawtooth'), 600); };
const sndWhistle = () => { tone(880, 1.3, 0.025); tone(1108, 1.3, 0.02); };
// per scenario: every = seconds between events, rate = ambient particles per second, ev = the event
const NEST_MOODS = {
  // a helicopter passing: its shadow over the lens by day; at night the scene already sweeps searchlights, so only the rotor
  0: { every: [30, 50], ev() { if (!NIGHT.on) lensSweep('rgba(0,0,0,.14)', 1.4, lensRnd(-0.3, 0.3), 0.3); sndRotor(); } },
  1: { every: [35, 55], ev() { sndBell(); lensShake(0.0011, 11); } }, // San Vidal's bell overhead
  2: { every: [30, 50], ev() { sndHorn(); setTimeout(() => lensSweep('rgba(0,0,0,.16)', 0.6, lensRnd(-1, 1), 0.18), 1500); } }, // a ship's horn; a gull's shadow
  3: { every: [20, 35], ev() { lensPart('bug', { x: -1.1, y: lensRnd(-0.6, 0.6), vx: 0.7, vy: 0, life: 3.2, r: 0.008 }); sndBuzz(); } }, // a fly across the glass
  4: { every: [25, 40], ev() { lensSweep('rgba(255,230,180,.12)', 1.6, lensRnd(1.2, 1.9), 0.4); tone(330, 0.5, 0.012, 'square'); } }, // headlights from the avenue
  5: { every: [30, 50], rate: 0.22, amb: () => lensPart('petal', { x: lensRnd(-1, 0.4), y: -1.05, vx: lensRnd(0.04, 0.14), vy: lensRnd(0.12, 0.2), life: 9, r: 0.012, vr: lensRnd(-2, 2) }), ev: sndChime }, // petals; a fūrin
  6: { every: [8, 18], ev() { const c = ['255,90,90', '255,210,90', '120,200,255', '200,120,255', '120,255,160'][Math.random() * 5 | 0], a = Math.random() * 6; lensFlash(`rgba(${c},.28)`, 1.1, Math.cos(a) * 0.85, Math.sin(a) * 0.85, 0.7); setTimeout(sndPop, 350); } }, // fireworks
  7: { every: [40, 60], rate: 0.55, amb: () => lensPart('snow', { rim: 0.98, life: lensRnd(4, 7), r: lensRnd(0.006, 0.013) }), ev: sndCreak }, // snow on the glass; the cable
  8: { every: [40, 70], rate: 0.1, amb: () => lensPart('smoke', { x: lensRnd(-1, -0.5), y: lensRnd(0.4, 1), vx: lensRnd(0.04, 0.08), vy: -0.05, life: 8, r: 0.18 }), ev() { tone(392, 0.3, 0.01, 'triangle'); setTimeout(() => tone(349, 0.4, 0.01, 'triangle'), 300); } }, // chimney smoke
  9: { every: [25, 40], ev() { lensHaze('rgba(205,160,100,.10)', 2.5); noise(2.2, 500, 0.05); for (let i = 0; i < 22; i++) lensPart('dust', { x: lensRnd(-1.2, -0.8), y: lensRnd(-0.9, 0.9), vx: lensRnd(0.6, 1), vy: lensRnd(-0.05, 0.05), life: 3, r: 0.004 }); } }, // a gust of sand
  10: { every: [35, 55], ev() { sndWhistle(); setTimeout(() => { lensShake(0.0007, 15); noise(3, 260, 0.06); for (let i = 0; i < 5; i++) setTimeout(() => lensPart('smoke', { x: lensRnd(-0.9, 0.9), y: 1.05, vx: lensRnd(-0.05, 0.05), vy: -0.16, life: 5, r: 0.22 }), i * 500); }, 1200); } }, // a train passing under the clock
};
function stepLens(dt, st) {
  if (!LENS.cv) { LENS.cv = $('#lensFx'); LENS.g = LENS.cv.getContext('2d'); }
  const m = NEST_MOODS[SCEN.id] || {};
  if (LENS.map !== SCEN.id) { LENS.map = SCEN.id; LENS.parts = []; LENS.fx = []; LENS.shake = 0; LENS.next = lensRnd(6, 14); }
  const live = st && st.ph === 'play';
  if (live && m.ev) { LENS.next -= dt; if (LENS.next <= 0) { LENS.next = lensRnd(m.every[0], m.every[1]); m.ev(); } }
  if (live && m.amb && Math.random() < m.rate * dt && LENS.parts.length < 24) m.amb();
  LENS.shake *= Math.exp(-dt * 1.8); if (LENS.shake < 1e-5) LENS.shake = 0;
  for (const p of LENS.parts) {
    p.t += dt;
    if (p.kind === 'snow') { p.vx = 0; p.vy = 0; } // lands and melts where it touched
    else if (p.kind === 'bug') { p.vy = Math.sin(p.t * 9) * 0.3; }
    else if (p.kind === 'smoke') p.r += dt * 0.05;
    p.x += p.vx * dt; p.y += p.vy * dt; p.rot += p.vr * dt;
  }
  LENS.parts = LENS.parts.filter(p => p.t < p.life); LENS.fx = LENS.fx.filter(f => (f.t += dt) < f.life);
  // draw only while looking through the glass
  const cv = LENS.cv, g = LENS.g;
  if (!snip.scoped || (!LENS.parts.length && !LENS.fx.length)) { if (LENS.drawn) { g.clearRect(0, 0, cv.width, cv.height); LENS.drawn = false; } return; }
  const px = Math.min(720, Math.round(cv.clientWidth)); if (px && cv.width !== px) { cv.width = cv.height = px; }
  const S = cv.width / 2; g.setTransform(1, 0, 0, 1, 0, 0); g.clearRect(0, 0, cv.width, cv.height); g.setTransform(S, 0, 0, S, S, S); LENS.drawn = true;
  for (const f of LENS.fx) {
    const k = f.t / f.life, a = Math.sin(Math.PI * k);
    g.globalAlpha = a;
    if (f.k === 'flash') { const gr = g.createRadialGradient(f.x, f.y, 0, f.x, f.y, f.r); gr.addColorStop(0, f.col); gr.addColorStop(1, 'rgba(0,0,0,0)'); g.fillStyle = gr; g.fillRect(-1, -1, 2, 2); }
    else if (f.k === 'haze') { g.fillStyle = f.col; g.fillRect(-1, -1, 2, 2); }
    else { const c = Math.cos(f.ang), sn = Math.sin(f.ang), d = -1.4 + 2.8 * k, gr = g.createLinearGradient(c * (d - f.w), sn * (d - f.w), c * (d + f.w), sn * (d + f.w)); gr.addColorStop(0, 'rgba(0,0,0,0)'); gr.addColorStop(0.5, f.col); gr.addColorStop(1, 'rgba(0,0,0,0)'); g.fillStyle = gr; g.fillRect(-1, -1, 2, 2); }
  }
  for (const p of LENS.parts) {
    const k = p.t / p.life; g.globalAlpha = Math.min(1, p.t * 3) * (1 - k * k);
    if (p.kind === 'snow') { g.fillStyle = 'rgba(245,250,255,.85)'; g.beginPath(); g.arc(p.x, p.y, p.r * (1 - 0.5 * k), 0, 7); g.fill(); g.strokeStyle = 'rgba(255,255,255,.35)'; g.lineWidth = 0.003; for (let i = 0; i < 3; i++) { const a = p.rot + i * 1.047; g.beginPath(); g.moveTo(p.x - Math.cos(a) * p.r * 1.8, p.y - Math.sin(a) * p.r * 1.8); g.lineTo(p.x + Math.cos(a) * p.r * 1.8, p.y + Math.sin(a) * p.r * 1.8); g.stroke(); } }
    else if (p.kind === 'petal') { g.save(); g.translate(p.x, p.y); g.rotate(p.rot); g.fillStyle = 'rgba(255,190,205,.8)'; g.beginPath(); g.ellipse(0, 0, p.r * 1.6, p.r * 0.8, 0, 0, 7); g.fill(); g.restore(); }
    else if (p.kind === 'bug') { g.fillStyle = 'rgba(20,20,20,.75)'; g.beginPath(); g.arc(p.x, p.y, p.r, 0, 7); g.fill(); }
    else if (p.kind === 'dust') { g.fillStyle = 'rgba(210,170,110,.7)'; g.fillRect(p.x, p.y, p.r * 2, p.r); }
    else if (p.kind === 'smoke') { const gr = g.createRadialGradient(p.x, p.y, 0, p.x, p.y, p.r); gr.addColorStop(0, 'rgba(225,225,230,.16)'); gr.addColorStop(1, 'rgba(225,225,230,0)'); g.fillStyle = gr; g.fillRect(p.x - p.r, p.y - p.r, p.r * 2, p.r * 2); }
  }
  g.globalAlpha = 1;
}
// The first solo round as sniper opens with a short walk through the four tools, one at a time, each learned by
// doing it (no reading): look through the scope, change the zoom, hold the breath, note a suspect; then one line on
// the radio. It moves on as soon as the player does the thing (or after a while), and "Pular" ends it.
const INTRO = { on: false, i: 0, t: 0, held: 0, z0: 0, m0: 0, doneT: 0, last: 0 };
let introSeen = false; try { introSeen = localStorage.getItem('mira-intro-s') === '1'; } catch (e) { }
const INTRO_STEPS = [
  { btn: 'scopeBtn', txt: (tc) => `Olhe pela luneta: <b>${tc ? 'toque em Luneta' : 'botão direito ou Espaço'}</b>`, ok: () => snip.scoped },
  { btn: 'zoomBtn', txt: (tc) => `Aproxime: <b>${tc ? 'toque em Zoom' : 'gire a roda do mouse'}</b>`, start: () => { INTRO.z0 = snip.zoom; }, ok: () => snip.zoom !== INTRO.z0 },
  { btn: 'breathBtn', txt: (tc) => `Firme a mira: <b>${tc ? 'segure Prender ar' : 'segure Shift'}</b>`, ok: () => INTRO.held > 0.6 },
  { btn: 'markBtn', txt: (tc) => `Anote um suspeito: <b>${tc ? 'mira em alguém e Marcar' : 'mira em alguém e F'}</b>`, start: () => { INTRO.m0 = snip.marks.length; }, ok: () => snip.marks.length !== INTRO.m0 },
  { txt: () => `O <b>rádio</b> diz a área onde algo mudou. Enquadre com zoom para ver o quê. <b>Um tiro só.</b>`, ok: () => INTRO.t > 7 },
];
function introEnd() {
  INTRO.on = false; show('#coach', false); document.querySelectorAll('#touch button.coach').forEach(b => b.classList.remove('coach'));
  introSeen = true; try { localStorage.setItem('mira-intro-s', '1'); } catch (e) { }
}
function introShow() {
  const s = INTRO_STEPS[INTRO.i], tc = matchMedia('(pointer:coarse)').matches;
  INTRO.t = 0; INTRO.held = 0; INTRO.doneT = 0; if (s.start) s.start();
  $('#coach').classList.remove('done'); $('#coachN').textContent = INTRO.i < 4 ? `${INTRO.i + 1}/4` : 'Pronto'; $('#coachText').innerHTML = s.txt(tc);
  document.querySelectorAll('#touch button.coach').forEach(b => b.classList.remove('coach')); if (s.btn) $('#' + s.btn).classList.add('coach');
}
function stepIntro(_, st) {
  // wall-clock time: the steps are about the player's hands, not the (capped) game step
  const now = performance.now(), dt = Math.min(0.5, (now - (INTRO.last || now)) / 1000); INTRO.last = now;
  if (!INTRO.on) {
    if (introSeen || G.solo !== 'sniper' || !st || st.ph !== 'play') return;
    INTRO.on = true; INTRO.i = 0; show('#coach', true); introShow(); return;
  }
  if (!st || st.ph !== 'play' || G.screen !== 'game') { introEnd(); return; }
  const s = INTRO_STEPS[INTRO.i]; INTRO.t += dt; if (snip.hold) INTRO.held += dt;
  if (INTRO.doneT > 0) { INTRO.doneT -= dt; if (INTRO.doneT <= 0) { INTRO.i++; if (INTRO.i >= INTRO_STEPS.length) introEnd(); else introShow(); } return; }
  // done: a short check mark before the next step; a step nobody manages moves on by itself after 25 s
  if (s.ok() || INTRO.t > 25) { if (INTRO.i < 4) { $('#coach').classList.add('done'); $('#coachN').textContent = '✓'; sndScope(); INTRO.doneT = 0.7; } else INTRO.doneT = 0.01; }
}
$('#coachSkip').onclick = () => (GINTRO.on ? gintroEnd() : introEnd());
// on a phone held upright the coach sits under the timer and the mission card moves down below it (--coachH)
if (window.ResizeObserver) new ResizeObserver(() => { const c = $('#coach'), h = c.hidden ? 0 : c.offsetHeight; document.documentElement.style.setProperty('--coachH', h ? h + 6 + 'px' : '0px'); }).observe($('#coach'));
// The first round as agent (and the first as accomplice) opens the same way, learned by doing: walk, find a mission
// object (golden ring), use it, then one line on the laser and on blending in. Solo or with friends, once per role.
const GINTRO = { on: false, role: null, i: 0, t: 0, x0: 0, z0: 0, dn0: 0, doneT: 0, last: 0 };
const gintroSeen = {}; try { gintroSeen.a = localStorage.getItem('mira-intro-a') === '1'; gintroSeen.c = localStorage.getItem('mira-intro-c') === '1'; } catch (e) { }
const GINTRO_STEPS = {
  a: [
    { txt: tc => `Este é <b>você</b>. Ande: <b>${tc ? 'toque no chão' : 'WASD ou clique no chão'}</b>`, start: () => { GINTRO.x0 = ctrl.x; GINTRO.z0 = ctrl.z; }, ok: () => Math.hypot(ctrl.x - GINTRO.x0, ctrl.z - GINTRO.z0) > 2 },
    { txt: () => `Suas missões estão nos objetos com <b>anel dourado</b> no chão. Vá até um deles`, max: 60, ok: st => { const it = nearInteraction(st); return !!(it && it.k === 'mission' && st.ms.includes(it.o)) || !!ctrl.act; } },
    { txt: tc => `Faça a missão: <b>${tc ? 'toque no botão' : 'aperte E'}</b> e complete o desafio`, start: st => { GINTRO.dn0 = st.dn.length; }, max: 45, ok: st => !!ctrl.act || st.dn.length > GINTRO.dn0 },
    { txt: () => `O <b>laser vermelho</b> é o sniper procurando. Entre uma missão e outra, aja como convidado: sente, dance, converse.`, max: 9, ok: () => false },
  ],
  c: [
    { txt: tc => `Este é <b>você</b>. Ande: <b>${tc ? 'toque no chão' : 'WASD ou clique no chão'}</b>`, start: () => { GINTRO.x0 = ctrl.x; GINTRO.z0 = ctrl.z; }, ok: () => Math.hypot(ctrl.x - GINTRO.x0, ctrl.z - GINTRO.z0) > 2 },
    { txt: () => `Você é <b>isca</b>: faça missões falsas nos objetos com anel dourado para atrair a mira do sniper.`, max: 9, ok: () => false },
  ],
};
function gintroEnd() {
  if (GINTRO.on && GINTRO.role) { gintroSeen[GINTRO.role] = true; try { localStorage.setItem('mira-intro-' + GINTRO.role, '1'); } catch (e) { } }
  GINTRO.on = false; show('#coach', false);
}
function gintroShow(st) {
  const steps = GINTRO_STEPS[GINTRO.role], s = steps[GINTRO.i], tc = matchMedia('(pointer:coarse)').matches, n = steps.length - 1;
  GINTRO.t = 0; GINTRO.doneT = 0; if (s.start) s.start(st);
  $('#coach').classList.remove('done'); $('#coachN').textContent = GINTRO.i < n ? `${GINTRO.i + 1}/${n}` : 'Pronto'; $('#coachText').innerHTML = s.txt(tc);
}
function stepGIntro(st) {
  const now = performance.now(), dt = Math.min(0.5, (now - (GINTRO.last || now)) / 1000); GINTRO.last = now;
  const playing = st && st.ph === 'play' && G.screen === 'game' && (G.role === 'a' || G.role === 'c');
  if (!GINTRO.on) {
    if (!playing || gintroSeen[G.role] || window.__noIntro) return;
    GINTRO.on = true; GINTRO.role = G.role; GINTRO.i = 0; show('#coach', true); gintroShow(st); return;
  }
  if (!playing || G.role !== GINTRO.role) { GINTRO.on = false; show('#coach', false); return; } // the round ended: it comes back next time
  const steps = GINTRO_STEPS[GINTRO.role], s = steps[GINTRO.i], n = steps.length - 1; GINTRO.t += dt;
  if (GINTRO.doneT > 0) { GINTRO.doneT -= dt; if (GINTRO.doneT <= 0) { GINTRO.i++; if (GINTRO.i >= steps.length) gintroEnd(); else gintroShow(st); } return; }
  if (s.ok(st) || GINTRO.t > (s.max || 25)) { if (GINTRO.i < n) { $('#coach').classList.add('done'); $('#coachN').textContent = '✓'; sndScope(); GINTRO.doneT = 0.7; } else GINTRO.doneT = 0.01; }
}
function updateSniper(dt, st) {
  if (G.role !== 's' || G.screen !== 'game') { canvas.classList.remove('blur'); return; }
  snip.breath += dt;
  // holding your breath (Shift) steadies the scope for a few seconds; run out and the sight heaves until you recover
  // the decision closing in: the last 30 s, or the radio already counting NEED-1 changes (what the sniper knows too)
  const tens = st && st.ph === 'play' ? Math.max(st.tl < 30 ? 1 - st.tl / 30 : 0, st.tells.length >= NEED - 1 ? 0.45 : 0) : 0;
  snip.tens = tens;
  if (snip.hold && snip.gasp <= 0 && snip.air > 0) { snip.air = Math.max(0, snip.air - dt / (5 - 1.6 * tens)); if (snip.air <= 0) { snip.gasp = 2.6; snip.hold = false; } }
  else { snip.air = Math.min(1, snip.air + dt / (snip.gasp > 0 ? 2.6 : 4)); }
  if (snip.gasp > 0) snip.gasp -= dt;
  if (snip.scoped) {
    if (snip.hold && !snip.wasHold) sndInhale();
    else if (!snip.hold && snip.wasHold) (snip.gasp > 0 ? sndGasp : sndExhale)();
    // the heart is heard while holding the breath, and on its own once the decision closes in, faster as it does
    if (snip.hold || tens > 0.15) { snip.beat = (snip.beat || 0) - dt; if (snip.beat <= 0) { sndBeat(); const sc = $('#scope'); sc.classList.add('beat'); setTimeout(() => sc.classList.remove('beat'), 110); snip.beat = (snip.hold ? 0.62 + snip.air * 0.35 : 1.15) * (1 - 0.4 * tens); } } else snip.beat = 0;
  }
  snip.wasHold = snip.hold;
  if (!snip.hold && snip.air <= 0.001) snip.air = 0.001;
  snip.wind = windFor(st);
  const steady = snip.hold && snip.gasp <= 0 ? 0.12 : snip.gasp > 0 ? 2.4 : 1;
  const sway = snip.scoped ? 0.0016 * steady * (0.55 + snip.zoom / 9) * (1 + 0.35 * tens) : 0;
  snip.kick *= Math.exp(-dt * 6.5);
  // the sight drifts like a body does: a slow breath with uneven ripples on top (frequencies that never line up)
  const wob = (f, ph) => Math.sin(snip.breath * f + ph) + 0.45 * Math.sin(snip.breath * f * 2.31 + ph * 1.7) + 0.2 * Math.sin(snip.breath * f * 4.73 + ph * 2.9);
  const shk = LENS.shake && snip.scoped ? LENS.shake * Math.sin(snip.breath * LENS.shakeF * 6.28) * (0.55 + snip.zoom / 9) : 0;
  const yaw = snip.yaw + shk + wob(0.9, 0) * sway * 0.62 + Math.sin(snip.breath * 0.45 + 1) * sway * 0.5 * snip.wind + snip.kick * (snip.kickYaw || 0);
  const pitch = snip.pitch + shk * 0.6 + wob(1.3, 2) * sway * 0.5 + snip.kick * 0.032 + (tens > 0 && snip.scoped ? Math.sin(snip.breath * 23) * Math.sin(snip.breath * 3.1) * 0.00018 * tens * (0.55 + snip.zoom / 9) : 0);
  const dir = new T.Vector3(Math.sin(yaw) * Math.cos(pitch), Math.sin(pitch), -Math.cos(yaw) * Math.cos(pitch));
  snip.zoomCur = (snip.zoomCur || snip.zoom) + (snip.zoom - (snip.zoomCur || snip.zoom)) * (1 - Math.exp(-dt * 9));
  scopeCam.fov = Math.max(2.5, wide.fov / snip.zoomCur); scopeCam.aspect = innerWidth / innerHeight; scopeCam.updateProjectionMatrix();
  scopeCam.position.copy(SNIPER_POS); scopeCam.lookAt(SNIPER_POS.clone().add(dir));
  wide.position.copy(SNIPER_POS); wide.lookAt(WIDE_AIM);
  activeCam = snip.scoped ? scopeCam : wide;
  // aim point for the laser others see
  ray.set(SNIPER_POS, dir);
  const hit = ray.intersectObjects(occTargets().concat(FLOORS), true)[0];
  snip.aim.copy(hit ? hit.point : SNIPER_POS.clone().addScaledVector(dir, 45));
  stepNest(dt, snip.breath); stepLens(dt, st); stepIntro(dt, st);
  poseSniperView(dt, performance.now());
  if (NEST_FX.flashT > 0) NEST_FX.flash.visible = snip.scoped ? false : NEST_FX.flash.visible;
  // scope readouts: range, who is under the crosshair and what they are doing, wind, breath, optical eye-box parallax
  if (snip.scoped) {
    const sc = $('#scope'), reduced = RM.matches;
    if (sc && !reduced) {
      const dYaw = snip.prevYaw === undefined ? 0 : snip.yaw - snip.prevYaw;
      const dPitch = snip.prevPitch === undefined ? 0 : snip.pitch - snip.prevPitch;
      const tx = T.MathUtils.clamp(-dYaw * 240, -9, 9) + snip.kick * (snip.kickYaw || 0) * 320;
      const ty = T.MathUtils.clamp(dPitch * 240, -9, 9) + snip.kick * 8.5;
      const pk = 1 - Math.exp(-dt * 12);
      snip.px = (snip.px || 0) + (tx - (snip.px || 0)) * pk;
      snip.py = (snip.py || 0) + (ty - (snip.py || 0)) * pk;
      sc.style.setProperty('--px', snip.px.toFixed(2) + 'px');
      sc.style.setProperty('--py', snip.py.toFixed(2) + 'px');
      sc.style.setProperty('--recoil', snip.kick.toFixed(3));
      sc.style.setProperty('--roll', (snip.kick * (snip.kickRoll || 0)).toFixed(2) + 'deg');
      sc.style.setProperty('--glint-x', (28 - T.MathUtils.clamp(snip.yaw, -.75, .75) * 14).toFixed(1) + '%');
      sc.style.setProperty('--glint-y', (22 + T.MathUtils.clamp(snip.pitch - WIDE_ELEV, -.5, .5) * 14).toFixed(1) + '%');
    }
    if (sc) sc.classList.toggle('steady', !!(snip.hold && snip.gasp <= 0));
    snip.prevYaw = snip.yaw; snip.prevPitch = snip.pitch;
    const d = hit ? hit.point.distanceTo(SNIPER_POS) : 0;
    const rt = d ? Math.round(d) + ' m' : '— m'; if ($('#siRange').textContent !== rt) $('#siRange').textContent = rt;
    let tt = '', sus = false;
    if (hit && hit.object.userData.eid !== undefined) { const e = st.ents.find(x => x.id === hit.object.userData.eid); if (e) { const o = outfitFor(st.sd, e.id, st); const marked = snip.marks.includes(e.id); sus = marked; tt = o.name + ' · ' + (ANIM_LABEL[e.anim] || ''); if (marked) tt = (snip.marks[0] === e.id ? '★ ' : '☆ ') + tt; } }
    else if (hit && hit.blocked !== undefined) tt = '';
    if (blackoutAt(st) > 0.5) { tt = ''; sus = false; } // in the dark the scope makes out no one
    const si = $('#siTarget'); if (si.textContent !== tt) si.textContent = tt; si.classList.toggle('sus', sus);
    const w = snip.wind, wt = w === 0 ? 'ar parado' : (Math.abs(w) === 1 ? 'brisa ' : 'ar agitado ') + (w < 0 ? '◀' : '▶'); if ($('#siWind').textContent !== wt) $('#siWind').textContent = wt;
    const br = $('#breath'); br.firstElementChild.style.height = (snip.air * 100).toFixed(0) + '%'; br.classList.toggle('gasp', snip.gasp > 0);
  } else { snip.prevYaw = snip.yaw; snip.prevPitch = snip.pitch; }
  if (st.ph === 'play') scopeIdentify(dt, st);
  updateNotebook(st);
}
// the sniper's notebook: who is marked and what they are doing, plus the radio log of things that changed in the party
function updateNotebook(st) {
  if (G.role !== 's' || st.ph !== 'play') return;
  const sl = $('#suspectList'), rl = $('#radioLog'); if (!sl || !rl) return;
  const key = snip.marks.join(',') + '|' + snip.marks.map(id => { const e = st.ents.find(x => x.id === id); return e ? e.anim + ':' + lvOfY(e.y || 0) : ''; }).join(',') + '|' + st.tells.length + '|' + Object.keys(snip.idd || {}).length;
  if (key === snip.nbKey) return; snip.nbKey = key;
  sl.innerHTML = snip.marks.length ? snip.marks.map((id, i) => { const e = st.ents.find(x => x.id === id); const o = outfitFor(st.sd, id, st); const lv = e ? lvOfY(e.y || 0) : 0; return `<li class="${i === 0 ? 'first' : ''}"><b>${i === 0 ? 'Principal' : 'Suspeito ' + (i + 1)}</b> · ${esc(o.name)}<small>${e ? esc(ANIM_LABEL[e.anim] || '') : ''} · ${esc(lvLabel(lv))}</small></li>`; }).join('') : '<li class="muted">Mire num convidado e ' + (matchMedia('(pointer:coarse)').matches ? 'toque em <b>Marcar</b>' : 'aperte <kbd>F</kbd>') + ' para anotar.</li>';
  const tm = (o) => { const i = st.tells.indexOf(o); return i >= 0 ? '' : ''; };
  rl.innerHTML = st.tells.length ? st.tells.slice().reverse().map(o => `<li><b>${fmt(Math.max(0, (st.rt || ROUND_T) - (snip.tellAt && snip.tellAt[o] !== undefined ? snip.tellAt[o] : st.tl)))}</b>${snip.idd && snip.idd[o] ? `${esc(MISSIONS[o].label)} <span class="muted">· ${esc(MISSIONS[o].where)}</span>` : `Algo mudou <span class="muted">· ${esc(areaOf(o))} · enquadre com zoom</span>`}</li>`).join('') : '<li class="muted">Silêncio no rádio por enquanto.</li>';
}

function laserFor(st) {
  if (!st || G.screen !== 'game' || st.ph !== 'play' || G.role === 's') return null;
  if (st.aim) return st.aim;
  if (G.multi) {
    const sp = Object.keys(st.rl || {}).find(p => st.rl[p] === 's');
    const p = Net.peers().find(x => x.peer === sp);
    const a = p && p.presence.aim;
    if (Array.isArray(a) && a.length === 3) return new T.Vector3(a[0] / 20, a[1] / 20, a[2] / 20);
  }
  return null;
}

// ---------------------------------------------------------------- render
const tmpV = new T.Vector3();
function renderEnts(dt, st) {
  if (!st || !st.ents) return;
  if (st.sd !== CHAR_SEED || CHARS.length !== st.ents.length) buildChars(st);
  const t = performance.now() / 1000, k = 1 - Math.exp(-dt * (G.sim ? 30 : 10));
  for (const e of st.ents) {
    const c = CHAR_BY_ID.get(e.id); if (!c) continue;
    let x = e.x, z = e.z, y = e.y || 0, rot = e.rot, anim = e.anim;
    if (e.id === G.myEid && G.screen === 'game' && G.role && G.role !== 's') { x = ctrl.x; z = ctrl.z; y = ctrl.y; rot = ctrl.rot; anim = anim === 5 ? 5 : ctrl.anim; }
    const u = c.userData;
    if (!u.init) { u.x = x; u.z = z; u.y = y; u.rot = rot; u.init = true; }
    const own = e.id === G.myEid;
    const kk = own ? 1 : k;
    const ox = u.x, oz = u.z;
    u.x += (x - u.x) * kk; u.z += (z - u.z) * kk; u.y = (u.y ?? y) + (y - (u.y ?? y)) * kk; u.rot = lerpAngle(u.rot, rot, own ? 1 : Math.min(k, 1 - Math.exp(-dt * 9)));
    c.position.set(u.x, u.y, u.z); c.rotation.y = u.rot;
    // a guest standing or sitting nearby turns their head to follow the player walking past
    if (!own && G.role && G.role !== 's' && G.screen === 'game' && [0, 4, 6, 7, 12, 15, 17, 20].includes(anim) && Math.abs(ctrl.y - u.y) < 0.5) {
      const dx = ctrl.x - u.x, dz = ctrl.z - u.z, d = Math.hypot(dx, dz);
      let yaw = Math.atan2(dx, dz) - u.rot; yaw = Math.atan2(Math.sin(yaw), Math.cos(yaw));
      const want = d < 3.4 && d > 0.3 && Math.abs(yaw) < 1.35 ? Math.max(-1.0, Math.min(1.0, yaw)) : null;
      u.look = u.look || { yaw: 0, w: 0 };
      const kl = 1 - Math.exp(-dt * 4);
      if (want !== null) { u.look.yaw += (want - u.look.yaw) * kl; u.look.w += (1 - u.look.w) * kl; } else u.look.w += (0 - u.look.w) * kl;
    } else if (u.look) u.look.w += (0 - u.look.w) * (1 - Math.exp(-dt * 4));
    const sp = Math.hypot(u.x - ox, u.z - oz) / Math.max(dt, 1e-3);
    u.motionSpeed = T.MathUtils.lerp(u.motionSpeed ?? 0, sp, 1 - Math.exp(-dt * 14));
    u.walking = anim !== 5 && !ACT_ANIM.has(anim) && u.motionSpeed > (u.walking ? .24 : .46);
    if (anim === 7 || anim === 9 || anim === 12 || anim === 16 || anim === 17) {
      if (u.seatAnim !== anim || Math.hypot(u.x - u.seatX, u.z - u.seatZ) > 0.15) { u.seatAnim = anim; u.seatX = u.x; u.seatZ = u.z; u.seatHy = undefined; let bd = 0.6; for (const sl of SLOTS) { if (sl.lv !== lvOfY(u.y) || SEAT_ANIM[sl.type] !== anim) continue; const d = Math.hypot(sl.x - u.x, sl.z - u.z); if (d < bd) { bd = d; u.seatHy = sl.hy; } } }
    } else u.seatAnim = -1;
    animChar(c, anim, t, u.walking, dt, u.motionSpeed);
  }
  // rings
  const guest = G.screen === 'game' && G.role && G.role !== 's' && st.ph === 'play';
  RINGS.forEach((r, i) => {
    let op = 0;
    if (guest) op = G.role === 'a' ? (st.ms.some(o => MISSIONS[o].p === i && !st.dn.includes(o)) ? 0.75 : 0.0) : 0.4;
    r.material.opacity = op * (0.82 + Math.sin(t * 3 + i) * 0.18); r.visible = op > 0;
  });
  agentRing.visible = false; shotRing.visible = false;
  if (st.ph === 'reveal' && st.sh && st.why !== 'agent') { const c = CHARS[st.ents.findIndex(e => e.id === st.sh.e)]; if (c) { shotRing.visible = true; shotRing.position.set(c.position.x, c.position.y + 0.035, c.position.z); } }
  if (st.ph === 'reveal' && st.ag >= 0) { const c = CHARS[st.ents.findIndex(e => e.id === st.ag)]; if (c) { agentRing.visible = true; agentRing.position.set(c.position.x, c.position.y + 0.04, c.position.z); } }
  // laser
  const aim = laserFor(st);
  showAim(aim);
}
function renderLabels(st) {
  const box = $('#labels'); const want = [];
  if (G.screen === 'game' && st && st.ents) {
    if (G.role === 's' && st.ph === 'play') snip.marks.forEach((id, i) => want.push({ id, text: i === 0 ? 'Suspeito principal' : 'Suspeito ' + (i + 1), cls: i === 0 ? 'mark first' : 'mark' }));
    if (st.ph === 'reveal') {
      for (const [peer, id] of Object.entries(st.pm || {})) want.push({ id, text: st.nm[peer] + (id === st.ag ? ' · agente' : ''), cls: id === st.ag ? 'mark agent' : 'mark name' });
      if (G.solo && st.ag >= 0 && !Object.values(st.pm).includes(st.ag)) want.push({ id: st.ag, text: 'Agente', cls: 'mark agent' });
    }
  }
  while (box.children.length < want.length) box.appendChild(document.createElement('div'));
  while (box.children.length > want.length) box.lastChild.remove();
  want.forEach((w, i) => {
    const el = box.children[i]; const entity = entitiesById(st).get(w.id); const c = CHAR_BY_ID.get(w.id);
    if (!c) { el.hidden = true; return; }
    tmpV.set(c.position.x, c.position.y + (c.userData.parts && entity.anim === 5 ? 0.6 : 2.0), c.position.z).project(activeCam);
    const vis = tmpV.z < 1 && Math.abs(tmpV.x) < 1.1 && Math.abs(tmpV.y) < 1.1;
    el.hidden = !vis; el.className = w.cls; if (el.textContent !== w.text) el.textContent = w.text;
    el.style.left = ((tmpV.x + 1) / 2 * innerWidth) + 'px'; el.style.top = ((1 - tmpV.y) / 2 * innerHeight) + 'px';
  });
}
let lastTimerText = '', hudMissionKey = '', hudProgressKey = '';
const HUD_NODES = {};
function hudNode(id) { return HUD_NODES[id] || (HUD_NODES[id] = document.getElementById(id)); }
// The closing of a round, heard by everyone in the game: a low drone that swells over the last 60 s (and from the
// moment the radio has counted NEED-1 changes), with a clock pulse that quickens; the overtime runs it at full. It cuts to
// silence the instant the round ends, so the shot or the last mission lands on a quiet beat.
const CRESC = { nodes: null, k: 0, pulse: 0 };
function crescNodes(ac) {
  const out = ac.createGain(); out.gain.value = 0; out.connect(ac.destination);
  const lp = ac.createBiquadFilter(); lp.type = 'lowpass'; lp.frequency.value = 220; lp.connect(out);
  const a = ac.createOscillator(), b = ac.createOscillator(); a.type = 'sawtooth'; b.type = 'sine'; a.frequency.value = 55; b.frequency.value = 110.6;
  const gb = ac.createGain(); gb.gain.value = 0.5; a.connect(lp); b.connect(gb); gb.connect(lp); a.start(); b.start();
  return { out, lp, a, b };
}
function stepCrescendo(dt, st) {
  const live = G.screen === 'game' && st && st.ph === 'play';
  const k = live ? (st.ot ? 1 : Math.max(st.tl < 60 ? 1 - st.tl / 60 : 0, st.tells.length >= NEED - 1 ? 0.4 : 0)) : 0;
  if (!CRESC.nodes && k <= 0) return;
  const ac = audio(); if (!ac) return;
  if (!CRESC.nodes) CRESC.nodes = crescNodes(ac);
  const n = CRESC.nodes, now = ac.currentTime;
  // ends cut fast (silence before the verdict); swells come in slowly
  n.out.gain.setTargetAtTime(0.045 * k * k, now, k < CRESC.k ? 0.05 : 0.8);
  n.lp.frequency.setTargetAtTime(180 + 900 * k, now, 0.8); n.a.frequency.setTargetAtTime(55 * (1 + 0.06 * k), now, 1.5);
  CRESC.k = k;
  if (k > 0.05) { CRESC.pulse -= dt; if (CRESC.pulse <= 0) { tone(st.ot ? 1320 : 990, 0.04, 0.012 + 0.02 * k, 'square'); CRESC.pulse = (st.ot ? 0.45 : 1.1) - 0.5 * k * (st.ot ? 0.3 : 1); } } else CRESC.pulse = 0;
}
// the rules on screen: the dark of the lights-out (nearly black for the sniper, dim at the party) and, for the agent under
// the pair rule, a gold ring under each accomplice
const contactRings = [];
function stepRuleView(st) {
  const live = G.screen === 'game' && st && st.ph === 'play', b = live ? blackoutAt(st) : 0, op = (b * (G.role === 's' ? 0.95 : 0.6)).toFixed(3);
  const bo = $('#blackout'); if (bo.style.opacity !== op) bo.style.opacity = op;
  const ids = live && G.role === 'a' && st.ru === 'dupla' && !st.pd ? Object.entries(st.pm || {}).filter(([p]) => st.rl[p] === 'c').map(([, id]) => id) : [];
  while (contactRings.length < ids.length) contactRings.push(floorMarker('contact', 0.8));
  contactRings.forEach((r, i) => {
    const e = i < ids.length && st.ents.find(x => x.id === ids[i]), c = e && CHARS[st.ents.indexOf(e)];
    r.visible = !!(c && e.anim !== 5); if (r.visible) r.position.set(c.position.x, c.position.y + 0.034, c.position.z);
  });
}
function updateHUD(st) {
  if (G.screen !== 'game' || !st || st.ph !== 'play') return;
  const tt = fmt(st.tl); if (tt !== lastTimerText) { $('#timer').textContent = tt; lastTimerText = tt; $('#timer').classList.toggle('low', st.tl < 30); }
  { const tag = st.ot ? 'Prorrogação' : 'Rodada ' + st.rd + (st.ru ? ' · ' + RULES[st.ru].nome : ''); if ($('#roundTag').textContent !== tag) $('#roundTag').textContent = tag; }
  if (G.role === 'a') {
    const missionKey = st.sd + ':' + st.ms.join(',');
    if (missionKey !== hudMissionKey) { const list = $('#msList'); if (list) { list.innerHTML = st.ms.map(o => missionLi(o, st)).join(''); hudMissionKey = missionKey; hudProgressKey = ''; } }
    const dc = $('#dnCount'), pg = String(progOf(st)); if (dc && dc.textContent !== pg) dc.textContent = pg;
    const progressKey = st.dn.join(','); if (progressKey !== hudProgressKey) { document.querySelectorAll('#msList li').forEach(li => li.classList.toggle('done', st.dn.includes(+li.dataset.o))); hudProgressKey = progressKey; }
    const tn = $('#tsNote'); if (tn && st.ts) { const t = fetchNote(st); if (tn.innerHTML !== t) tn.innerHTML = t; }
  }
}

// publish to the room
function publish(now, st) {
  if (!G.multi || !Net.room || now - Net.lastPub < 85) return;
  Net.lastPub = now;
  const patch = {};
  if (G.isHost && G.sim) patch.g = encodeState(G.sim.state());
  if (G.screen === 'game' && st && st.ph === 'play') {
    if (G.role && G.role !== 's' && G.myEid >= 0 && !G.isHost) { patch.p = [Math.round(ctrl.x * 50), Math.round(ctrl.z * 50), Math.round(ctrl.rot * 100), ctrl.anim, Math.round(ctrl.y * 50)]; if (ctrl.actDone) patch.act = ctrl.actDone; }
    if (G.role === 's') { patch.aim = [Math.round(snip.aim.x * 20), Math.round(snip.aim.y * 20), Math.round(snip.aim.z * 20)]; }
  }
  if (Object.keys(patch).length) Net.set(patch);
}
function readHost() {
  if (!G.multi || !Net.room) return;
  const ps = Net.peers(); const h = hostOf(ps);
  G.hostPeer = h ? h.peer : null;
  const me = Net.me(); G.isHost = !!(h && me && h.peer === me.peer);
  if (h) G.claimed = false;
  if (G.isHost) return;
  if (!h) {
    if (G.claimed) { G.isHost = true; return; } // our host flag is still on its way to the others
    if (!G.hostGoneAt) G.hostGoneAt = performance.now(); const gone = (performance.now() - G.hostGoneAt) / 1000;
    // the longest-standing player left takes over the room
    const rest = ps.slice().sort((a, b) => (a.presence.j || 0) - (b.presence.j || 0));
    if (gone > 1.5 && G.lastHost && me && rest[0] && rest[0].peer === me.peer) { G.hostGoneAt = 0; becomeHost(); return; }
    if (gone > 12 && G.hostRaw) { toast('O anfitrião da sala saiu.', 'bad'); backToMenu(); }
    return;
  }
  if (G.hostGoneAt && G.hostPeer !== G.lastHost && G.lastHost) toast((h.presence.nm || 'Outro jogador') + ' assumiu a sala.');
  G.hostGoneAt = 0; G.lastHost = h.peer;
  if (G.sim && !G.solo) G.sim = null; // someone else holds the room (two claimed it at once): theirs wins
  const g = h.presence.g;
  if (g !== G.hostRaw) {
    G.hostRaw = g; const st = decodeState(g);
    if (st && st.ph === 'lobby') {
      Object.assign(G.scores, st.sc);
      if (G.screen === 'game') { G.screen = 'lobby'; G.hostState = null; G.seed = null; ['#hud', '#brief', '#reveal'].forEach(id => show(id, false)); show('#lobby', true); setScope(false); renderLobby(); }
    } else if (st) { G.hostState = st; if (G.screen === 'lobby') { G.screen = 'game'; show('#lobby', false); } }
  }
}

// ---------------------------------------------------------------- main loop
// where the subject sits on screen (isoState.sh, the tilt-shift focus follows): at the end of a round the agent is framed in
// the middle of the free space above the card; on a phone held upright the mission card and the timer take the top of the
// screen, so your own character is framed a little lower
const PHONE_UP = matchMedia('(orientation:portrait) and (max-width:700px)');
function isoLift(st) {
  if (G.screen !== 'game') return 0;
  if (st.ph === 'reveal') {
    const r = $('#reveal'); if (!(st.ag >= 0) || r.hidden) return 0;
    const top = r.getBoundingClientRect().top, H = innerHeight, f = Math.max(0.2, top / 2 / H); // where the agent should sit, from the top
    return Math.max(0, Math.min(0.6, 1 - 2 * f));
  }
  return PHONE_UP.matches && (G.role === 'a' || G.role === 'c') ? -0.3 : 0;
}
const renderOptions = {};
let last = performance.now();
function frame(now) {
  const elapsed = Math.max(0, (now - last) / 1000), dt = Math.min(0.05, elapsed); last = now;
  try {
    if (G.multi) { readHost(); if (!preparing && G.isHost && G.sim) hostReadPeers(); }
    const canvasOpacity = G.screen === 'game' ? '1' : '0'; if (canvas.style.opacity !== canvasOpacity) canvas.style.opacity = canvasOpacity;
    if (preparing || G.screen !== 'game') { quality.reset(now); requestAnimationFrame(frame); return; }
    if (G.sim && G.role === 's' && !G.sim.ai) G.sim.laser = snip.aim; // the host is the sniper
    if (!preparing && G.sim) { if (PERF.enabled) PERF.measure('simulation', () => G.sim.tick(dt)); else G.sim.tick(dt); }
    if (G.backdrop && G.screen !== 'game') G.backdrop.tick(dt);
    const st = currentState();
    if (INTRO.on && !(st && st.ph === 'play' && G.screen === 'game' && G.role === 's')) introEnd(); // the round ended or the player left
    stepCrescendo(dt, st);
    stepGIntro(st);
    if (st && st.ents) {
      if (syncRound(st) === false) { requestAnimationFrame(frame); return; }
      if (PERF.enabled) PERF.measure('controller', () => updateLocal(dt, st)); else updateLocal(dt, st);
      if (G.screen === 'game' && G.role === 's' && st.ph === 'reveal' && !snip.killcam && NEST_FX.case) stepNest(dt, snip.breath += dt); // the case still bounces (and tinks) behind the reveal
      if (G.screen === 'game' && G.role === 's' && (st.ph !== 'reveal' || snip.killcam)) updateSniper(dt, st);
      else {
        canvas.classList.remove('blur'); activeCam = iso;
        if (G.screen !== 'game' && !window.__noOrbit) { isoState.az += dt * 0.04; isoState.tx = Math.sin(now / 9000) * 3; isoState.tz = 0; }
        if (G.screen === 'game' && st.ph === 'reveal' && st.ag >= 0) { const e = st.ents.find(x => x.id === st.ag); if (e) { isoState.tx = e.x; isoState.tz = e.z; isoState.ty = e.y || 0; } }
        isoState.sh = isoLift(st);
        if (G.screen !== 'game') isoState.ty = 0;
        placeIso(dt);
      }
      if (PERF.enabled) PERF.measure('characters', () => renderEnts(dt, st)); else renderEnts(dt, st);
      if (PERF.enabled) PERF.measure('interface', () => { updateHUD(st); stepRuleView(st); renderLabels(st); });
      else { updateHUD(st); stepRuleView(st); renderLabels(st); }
    }
    stepFX(dt); stepShotFX(dt); if (SCEN.K) { try { SCEN.K.update(dt, now / 1000); } catch (e) { } }
    if (PERF.enabled) PERF.measure('effects', () => updateDecorativeDetail(dt)); else updateDecorativeDetail(dt);
    publish(now, st); ambUpdate();
    if (document.hidden) { quality.reset(now); requestAnimationFrame(frame); return; }
    renderOptions.tilt = activeCam === iso ? (G.screen === 'game' ? 1 : 1.15) : 0;
    renderOptions.blurAll = activeCam === wide && G.screen === 'game' && st && st.ph === 'play' ? 0.22 : 0;
    renderOptions.focus = activeCam === iso ? 0.5 + (iso.userData.sh || 0) / 2 : 0.5;
    renderOptions.vig = activeCam === scopeCam ? 0.12 : 0.32;
    renderOptions.exposure = 0.86 * (SCEN.exposure || 1);
    if (PERF.enabled) PERF.measure('render', () => renderFrame(dt, renderOptions)); else renderFrame(dt, renderOptions);
    quality.sample(now, !preparing && !document.hidden && G.screen === 'game');
  } catch (err) { console.error(err); }
  requestAnimationFrame(frame);
}

// ---------------------------------------------------------------- buttons + boot
$('#qualitySel').value = quality.mode; $('#qualitySel').onchange = e => { quality.set(e.target.value); $('#qualityControl').open = false; };
addEventListener('visibilitychange', () => { quality.reset(performance.now()); last = performance.now(); });
$('#btnCreate').onclick = () => createRoom();
$('#btnJoin').onclick = () => joinRoom();
$('#btnInvite').onclick = () => enterRoom(inviteCode, false);
document.querySelectorAll('#langs button').forEach(b => { const I = window.MIRA_IDIOMA; b.classList.toggle('on', (I ? I.lang : 'pt') === b.dataset.lang); b.onclick = () => { if (I && I.lang !== b.dataset.lang) I.set(b.dataset.lang); }; });
$('#btnShare').onclick = () => shareInvite();
$('#btnCopy').onclick = () => copyInvite();
$('#btnSoloS').onclick = () => startSolo('sniper');
$('#btnSoloA').onclick = () => startSolo('agent');
$('#btnStart').onclick = () => { if (G.isHost) hostStart(); };
$('#btnLeave').onclick = () => backToMenu();
$('#btnNext').onclick = () => {
  if (G.multi) { if (G.isHost) { show('#reveal', false); hostStart(); } }
  else { show('#reveal', false); startSolo(G.solo); }
};
$('#btnMenu').onclick = () => { if (G.multi && G.isHost) hostToLobby(); else backToMenu(); };
const mapSels = [$('#mapSel'), $('#mapSelLobby')];
for (const sel of mapSels) {
  const addOpt = (v, t) => { const o = document.createElement('option'); o.value = v; o.textContent = t; sel.appendChild(o); };
  addOpt('0', 'Cobertura · seis andares'); addOpt('n', 'Cobertura à noite · seis andares, luz de neon'); SCENARIOS.forEach((sc, i) => addOpt(String(i + 1), sc.nome + ' · ' + sc.lugar)); addOpt('r', 'Sortear um cenário a cada rodada');
  sel.onchange = () => { for (const s2 of mapSels) s2.value = sel.value; try { localStorage.setItem('mira-mapa', sel.value); } catch (e) { } };
}
try { const v = localStorage.getItem('mira-mapa'); if (v !== null && [...$('#mapSel').options].some(o => o.value === v)) mapSels.forEach(s2 => s2.value = v); } catch (e) { }
function mapChoice() { return mapPick().id; }
// the map for the next round: a scenario id, plus the night flag for the rooftop ('n'); 'r' draws among all of them
// the rule of the next multiplayer round: the one the host chose, or on "surprise" one of them in half the rounds
function rulePick() { const v = $('#ruleSel').value, ks = Object.keys(RULES); if (v === 's') return rnd() < 0.5 ? ks[Math.floor(rnd() * ks.length)] : null; return RULES[v] ? v : null; }
function mapPick() { const v = $('#mapSel').value; if (v === 'n') return { id: 0, night: true }; if (v === 'r') { const k = Math.floor(rnd() * (SCENARIOS.length + 2)); return k > SCENARIOS.length ? { id: 0, night: true } : { id: k, night: false }; } return { id: Math.max(0, Math.min(SCENARIOS.length, +v || 0)), night: false }; }

setupPost();
G.backdrop = null; resize();
$('#loading').hidden = true; show('#menu', true);
requestAnimationFrame(frame);
$('#multiBox').hidden = true; $('#multiOff').hidden = false; $('#multiOff').textContent = 'Conectando ao modo multijogador…';
Net.init().then(ok => {
  $('#multiBox').hidden = !ok; $('#multiOff').hidden = ok;
  // invited by link: whoever already has a name goes straight in; a first-timer types a name and taps the one button
  if (ok && inviteCode && G.screen === 'menu') { showInvite(); if (storedName) setTimeout(() => { if (G.screen === 'menu') enterRoom(inviteCode, false); }, 400); else $('#nome').focus(); }
  if (!ok) $('#multiOff').textContent = 'O modo multijogador não está disponível nesta visualização. Os treinos abaixo funcionam normalmente.';
});
window.__mira = { get readyMapId() { return readyMapId; }, renderOnce: () => renderFrame(0, renderOptions), quality, perf: PERF, ensureMapAssets, prepareMap, SNIPER_VIEW, NEST, NEST_FX, spotVisible, areaOf, makeChar, outfitFor, animChar, get PROPS() { return PROPS; }, get MISSIONS() { return MISSIONS; }, Sim, ROUND_T, GESTURES, renderer, charGroup, mergeable, SNIPER_POS, LVY, loadMap, SCEN, SCENARIOS, get LEVELS() { return LEVELS; }, get LINKS() { return LINKS; }, get STATICS() { return STATICS; }, get FLOORS() { return FLOORS; }, get BAR_ZONES() { return BAR_ZONES; }, mapChoice, wide, fitWide, SCENE_BOX, WIDE_AIM, get RINGS() { return RINGS; }, resolveH, applyTell, resetProps, stepFX, FX, SPAWNED, UNDO, H, OCCLUDERS, updateSniper, scopeCam, crosshairHit, NAV, navPath, navFree, navBuild, navSight, navNearest, navCell, COLS, interactAt, encodeState, iso, isoState, placeIso, updateLocal, CHARS: () => CHARS, G, Net, ctrl, snip, SLOTS, get MISSIONS() { return MISSIONS; }, blocked, DH, linkPos, route, nearInteraction, tryAct, startClimb, applyTell, get bloom() { return bloomPass; }, get fin() { return finalPass; }, get composer() { return composer; }, rebuildPost, get postMS() { return postMS; }, scene, sun, get st() { return currentState(); }, FPS };
// missions: what the tests of the mission area read (kept on its own line so areas do not collide on the line above)
Object.assign(window.__mira, { makeChallenge, missionAtProp, SCEN_ACTS, fxApply, nearInteraction, pickGuestTarget, LINK_LEN, botActTime, challengeProgress, THEMES });
Object.assign(window.__mira, { LURE, lurePts, decodeState, adoptSim, toggleLure });
Object.assign(window.__mira, { maxScenePixels: MAX_SCENE_PIXELS });
Object.assign(window.__mira, { RULES, blackoutAt, progOf, rulePick });
// sniper: what the sniper's tests and the balance tuning read
Object.assign(window.__mira, { AI_SNIPER, LENS, NEST_MOODS, INTRO, CRESC, shoot, setScope, SHOT_FX, spawnShotFX, stepShotFX, SNIPER_LIGHTS });
// characters: what the tests of the character area read
Object.assign(window.__mira, { actAnimFor });
// menu, invite, guest tutorial, reveal: what their tests read
Object.assign(window.__mira, { GINTRO, meTag, floorTag, renderReveal, SESS });
})();
