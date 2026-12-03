
// ---- personagens.js
// Mira na Cobertura: acessórios extras dos personagens (chapéus, máscaras, aventais, objetos nas mãos).
// O makeChar do jogo chama, no fim: if (window.MIRA_VESTIR) MIRA_VESTIR(T, o, B, m, mat, glow, headG);
// Tudo fica preso aos ossos do rig Mixamo, em centímetros (o rig é escalado para metros pelo makeChar).
// Campos novos do outfit (todos opcionais):
//   hat: 'top' | 'bowler' | 'fedora' | 'tricorn' | 'boater' | 'beret' | 'chef' | 'cap' | 'beanie' | 'fez' | 'cowboy' | 'veil' | 'tiara' | 'feathers' | 'turban' | 'kasa' | 'hardhat' | 'flower'
//   hatColor, hatBand, mask: 'venetian' | 'domino' | 'plague' | 'kitsune' | 'ski', maskColor, glasses: 'sun' | 'round' | 'monocle' | 'goggles'
//   apron, scarf, sash, cape, gloves, stripes (cores), coat (casaco longo, cor), skirt (saia rodada, cor), lei (colar de flores, cor)
//   trayUp: bandeja nivelada na palma (garçom de braço erguido); prop (mão direita) e propL (mão esquerda): 'tray' | 'camera' | 'violin' | 'fan' | 'bouquet' | 'clipboard' | 'umbrella' | 'oar' | 'binoculars' | 'teapot' | 'cane'
//     | 'mic' | 'torch' | 'book' | 'baton' | 'shaker' | 'lantern' | 'cigar' | 'flute' | 'tablet' | 'radio' | 'ski' | 'pole' | 'broom' | 'tambourine' | 'whistle' | 'map' | 'magnifier' | 'gavel' | 'skewer' | 'scroll'
(function () {
  const G = {};
  // perfil girado ([raio, y] em cm) e achatado na profundidade, como o lathe do makeChar
  function lathe(T, pts, sz) { const g = new T.LatheGeometry(pts.slice().reverse().map(([r, y]) => new T.Vector2(r, y)), 18); g.scale(1, 1, sz); return g; }
  function profile(T, rings, segments = 12, depth = 1) {
    return new T.LatheGeometry(rings.map(([r, y]) => new T.Vector2(r, y)), segments).scale(1, 1, depth);
  }
  function sculpt(geometry, deform) {
    const p = geometry.attributes.position;
    for (let i = 0; i < p.count; i++) p.setXYZ(i, ...deform(p.getX(i), p.getY(i), p.getZ(i)));
    geometry.computeVertexNormals();
    return geometry;
  }
  function panel(T, rows, columns, position) {
    const vertices = [], triangles = [];
    for (let i = 0; i <= rows; i++) for (let j = 0; j <= columns; j++) {
      vertices.push(...position(i / rows, 2 * j / columns - 1));
      if (!(i && j)) continue;
      const bottomRight = i * (columns + 1) + j, topRight = bottomRight - columns - 1;
      triangles.push(topRight - 1, bottomRight - 1, topRight, topRight, bottomRight - 1, bottomRight);
    }
    const geometry = new T.BufferGeometry();
    geometry.setAttribute('position', new T.Float32BufferAttribute(vertices, 3));
    geometry.setIndex(triangles);
    geometry.computeVertexNormals();
    return geometry;
  }
  function tracedOutline(T, points) {
    const shape = new T.Shape();
    shape.moveTo(...points[0]);
    for (const point of points.slice(1)) shape.lineTo(...point);
    shape.closePath();
    return shape;
  }
  function eyeShell(T, full) {
    const outline = full
      ? [[-10.5, 4.8], [-7.9, 8.5], [-3.9, 9.4], [0, 8.4], [3.9, 9.4], [7.9, 8.5], [10.5, 4.8], [9.8, -1.5], [6.8, -5.1], [0, -7.6], [-6.8, -5.1], [-9.8, -1.5]]
      : [[-10.5, 0.7], [-7.3, 3.55], [-4.6, 3.9], [0, 2.0], [4.6, 3.9], [7.3, 3.55], [10.5, 0.7], [7.8, -3.24], [4.0, -4.6], [0, -2.85], [-4.0, -4.6], [-7.8, -3.24]];
    const shape = tracedOutline(T, outline);
    for (const sign of [-1, 1]) {
      const eye = new T.Path();
      eye.absellipse(sign * 3.8, full ? 1.25 : -1.28, 2.55, 1.62, 0, 2 * Math.PI, false, sign * 0.14);
      shape.holes.push(eye);
    }
    return sculpt(new T.ShapeGeometry(shape, 8), (x, y) => [x, y, 12.12 - 0.037 * x * x - 0.018 * y * y]);
  }
  function geos(T) {
    if (G.ok) return G;
    // um pedaço de cone na frente do corpo (meia abertura a, em radianos), achatado como o tronco; topo no y 0
    const arc = (rt, rb, h, a, sz) => sculpt(
      new T.CylinderGeometry(rt, rb, h, 12, 3, true, -a, 2 * a).scale(1, 1, sz).translate(0, -h / 2, 0),
      (x, y, z) => [x, y + Math.pow(Math.abs(x) / rb, 2) * 1.4 * (-y / h),
        z + Math.cos(8 * Math.atan2(x, z)) * (0.22 - y / h * 0.76)]);
    const cyl = (rt, rb, h, s = 14) => new T.CylinderGeometry(rt, rb, h, s);
    const latheLocal = (rings, segments, depth) => profile(T, rings, segments, depth);
    const shape = (points, thickness) => new T.ExtrudeGeometry(tracedOutline(T, points), {
      depth: thickness, bevelEnabled: false
    }).translate(0, 0, -thickness / 2);
    const hatBrim = (radius, sides, lift, depth) => sculpt(
      latheLocal([[0, -0.52], [radius - 0.9, -0.52], [radius, 0], [radius - 0.8, 0.55], [0, 0.55]], sides, depth),
      (x, y, z) => [x, y + lift(x, z), z]);
    const crease = (geometry, amplitude, leaves, radius) => sculpt(geometry, (x, y, z) => {
      const r = Math.min(1, Math.hypot(x, z) / radius);
      const wave = 1 + amplitude * r * Math.cos(leaves * Math.atan2(x, z) + y * 0.11);
      return [x * wave, y, z * wave];
    });
    const sashCloth = (width,depth,height) => panel(T,8,24,(t,u)=>{
      const angle=u*Math.PI, x=Math.sin(angle), z=Math.cos(angle);
      const hem=(t===0||t===1)?-.31:0;
      const ridge=.23*Math.sin(t*5*Math.PI+angle*2.3)+.145*Math.cos(t*12+angle*6);
      const folds=ridge*(.72+.28*Math.cos(angle*2));
      return [x*(width+hem+folds), (t-.5)*height+.38*Math.sin(angle*2)+.27*z,
        z*(depth+hem+folds)+.16];
    });
    const sashLoop = side => sculpt(new T.SphereGeometry(1,12,8),(x,y,z)=>{
      const t=.5*(x+1);
      return [side*(.38+6.61*t),side*y*(.49+2.54*t)+t*(.72+side*.43),
        z*(.54+1.34*t)-t*1.18];
    });
    Object.assign(G, {      ok: true,
      brim: hatBrim(17, 18, (x, z) => -0.35 * (x * x + z * z) / (17 * 17), 0.94),
      crownTall: latheLocal([[0, -8.5], [11.2, -8.5], [11, -7.5], [10.2, 5.8], [10.55, 7.6], [9.75, 8.5], [0, 8.5]], 16, 0.94),
      crownLow: latheLocal([[0, -4.5], [11.6, -4.5], [11.1, -3.6], [11, 3.6], [10.25, 4.44], [0, 4.44]], 16, 0.92),
      bowler: latheLocal([[0, 0], [11.95, 0], [11.9, 1.75], [11.25, 4.5], [9.58, 7.2], [6.3, 9.3], [0, 10.1]], 16, 0.92),
      fedoraCrown: sculpt(latheLocal([[0, -5], [11.4, -5], [10.9, -3.8], [9.65, 3.6], [8.85, 5], [0, 5]], 16, 0.9),
        (x, y, z) => [x * (y > 1 && z > 2 ? 0.89 : 1), y - Math.max(0, y - 0.5) * Math.exp(-x * x / 18) * 0.53, z]),
      band: latheLocal([[11.55, -1.2], [11.71, -1.05], [11.71, 1.05], [11.55, 1.2]], 16, 0.96),
      tricorn: hatBrim(17.4, 15, (x, z) => {
        const radius = Math.hypot(x, z), angle = Math.atan2(x, z);
        return Math.pow(radius / 17.4, 4) * (3.9 + 2.8 * Math.cos(angle * 3));
      }, 0.94),
      beret: crease(latheLocal([[0, -2.8], [10.9, -2.8], [13.3, -1.4], [13.6, 0.3],
        [12.5, 2.5], [8, 4.1], [0, 4.4]], 16, 0.91), 0.035, 6, 13),
      chef: crease(latheLocal([[0, -9.6], [10.9, -9.6], [10.9, -3.5], [12.1, 1.7], [13.2, 9.4]], 18, 0.92), 0.06, 9, 13),
      chefTop: crease(latheLocal([[13.1, -1.2], [13.9, 0.8], [13.2, 3.2], [10.2, 5.4], [0, 6.5]], 18, 0.94), 0.06, 9, 13),
      capTop: latheLocal([[0, -3.5], [11.6, -3.5], [12.3, -2.5], [12.5, 1.25], [11.7, 3.25], [0, 3.5]], 16, 0.96),
      visor: sculpt(new T.CylinderGeometry(8, 8, 0.72, 12, 1, false, -Math.PI / 2, Math.PI),
        (x, y, z) => [x, y - 1.2 * Math.pow(x / 8, 2) - z * 0.065, z]),
      beanie: crease(new T.SphereGeometry(12.4, 16, 8, 0, Math.PI * 2, 0, Math.PI * 0.55), 0.046, 8, 12),
      pom: crease(new T.SphereGeometry(3.5, 9, 7), 0.13, 4, 3.5),
      fez: latheLocal([[0, -6], [10.5, -6], [10.5, -5.25], [8.8, 4.95], [8.25, 6], [0, 6]], 14, 0.96),
      tassel: latheLocal([[0, -4.8], [0.92, -4.8], [0.46, -2.3], [0.34, 4.4], [0, 4.4]], 6),
      cowboyBrim: hatBrim(21, 18, (x, z) => 3.8 * Math.pow(Math.abs(x) / 21, 3) - Math.max(0, z) * 0.055, 0.8),
      veil: panel(T, 9, 20, (v, u) => {
        const angle = u * (1.31 - 0.17 * v);
        const r = 10.8 + 11.4 * v + (0.4 + 0.9 * v) * Math.cos(u * 20 + v * 1.4);
        return [Math.sin(angle) * r, 32 - v * 67 + v * Math.cos(u * 8) * 1.07, -r * Math.cos(angle) - 2.3 * v];
      }),
      tiara: new T.TorusGeometry(10.5, 0.72, 4, 16, Math.PI),
      feather: panel(T, 11, 4, (v, u) => {
        const radius = Math.pow(Math.sin(Math.PI * v), 0.6) * 3.25;
        const rib = (Math.round(v * 11) % 2 ? 1 : 0.8) * radius;
        return [rib * u + 2.5 * v * v, (v - 0.5) * 33, 1.9 * v * v - Math.abs(u) * radius * 0.23];
      }),
      turban: crease(new T.TorusGeometry(9.8, 4.65, 7, 18).rotateX(Math.PI / 2), 0.065, 8, 14.2),
      turbanSetting: latheLocal([[1.31,-.44],[1.75,-.37],[1.94,-.17],[1.88,.24],[1.62,.41],[1.33,.39]], 12, .91)
        .rotateX(Math.PI / 2).scale(.94,1.09,1),
      turbanStone: latheLocal([[0,-.16],[1.38,-.16],[1.62,.06],[1.38,.53],[.89,.91],[.61,1.02],[0,1.02]], 10, .96)
        .rotateX(Math.PI / 2).scale(.91,1.15,1),
      kasa: latheLocal([[23.8, -5.5], [24.1, -4.72], [22.3, -4.48], [16.8, -1.9], [9.8, 1.67], [1.65, 4.77], [0, 5.6]], 18, 0.95),
      hard: sculpt(new T.SphereGeometry(12.8, 14, 8, 0, Math.PI * 2, 0, Math.PI / 2),
        (x, y, z) => [x * 0.95, y + 1.25 * Math.exp(-x * x / 5) * y / 12.8, z * 1.025]),
      hardBrim: hatBrim(14.5, 16, (x, z) => -0.10 * Math.max(0, z), 0.98),
      flower: crease(new T.SphereGeometry(3, 8, 6).scale(1, 0.87, 0.58), 0.10, 5, 3),
      mask: eyeShell(T, false), maskFull: eyeShell(T, true),
      beak: latheLocal([[3.6, 0], [3.4, 3.5], [2.9, 7.5], [1.8, 13.0], [0.25, 17.2], [0, 18]], 9, 0.92).rotateX(Math.PI / 2),
      snout: latheLocal([[4.5, 0], [3.82, 2.2], [2.6, 5.6], [1.2, 8.5], [0, 9]], 7, 0.85).rotateX(Math.PI / 2),
      ear: new T.ConeGeometry(3, 7, 5).scale(1, 1, 0.56),
      lens: cyl(2.58, 2.58, 0.5, 12), monocle: new T.TorusGeometry(2.64, 0.36, 4, 12),
      bridge: MIRA_BEVELED_PANEL(T, 3, 0.65, 0.64, 0.18),
      temple: MIRA_BEVELED_PANEL(T, 0.62, 0.68, 10.1, 0.22),
      goggle: MIRA_BEVELED_PANEL(T, 19.2, 5.7, 2.5, 1.1),
      gogglesLens: MIRA_BEVELED_PANEL(T, 16.9, 4.6, 0.7, 0.7),
      gem: new T.OctahedronGeometry(1.35),
      clasp: new T.IcosahedronGeometry(0.84, 0),
      pocket: MIRA_BEVELED_PANEL(T, 8.8, 6.2, 0.88, 0.58),
      liner: new T.BoxGeometry(6.7, 0.53, 0.6),
      // aventais, faixa, casaco e saia seguem o corpo: o tronco do terno é 0,62 tão fundo quanto largo, o do vestido 0,66 e a
      // saia longa 0,82 (lathe do makeChar); peças redondas ou chapadas saíam do corpo na frente, atrás ou nos lados
      apron: { suit: arc(15.9, 19, 48, 0.9, 0.64), dress: arc(15, 21, 48, 0.85, 0.84) }, apronBib: { suit: arc(17.5, 17.2, 18, 0.55, 0.64), dress: arc(15.2, 14.6, 18, 0.62, 0.68) }, scarf: new T.TorusGeometry(7, 2.6, 6, 14), scarfTail: panel(T, 8, 4, (v, u) => [u * (2.55 + v * 0.2), 10.9 - 22 * v,
        0.86 * Math.cos(u * 1.9 + v * 7) + 1.05 * v]),
      sash: { suit: sashCloth(15.51,9.60,6.2), dress: sashCloth(13.8,8.93,6.2),
        robe: sashCloth(15.61,9.66,6.9), obi: sashCloth(15.60,9.67,8.12) },
      sashLoops: [-1,1].map(sashLoop),
      sashKnot: MIRA_BEVELED_PANEL(T,2.87,3.26,2.29,.58),
      cape: panel(T, 10, 24, (v, u) => {
        const side = Math.abs(u), shoulder = 16.3 + 13.0 * v;
        return [u * shoulder, -v * 88 + (4 * (1 - v) + 6.3 * v) * side,
          -8.9 + 7.5 * side * (1 - v) - v * 11.5 + Math.cos(u * 21 + v) * (0.46 + v * 2.65)];
      }),
      coat: {
        suit: crease(lathe(T, [[16.2, 4], [17.2, -2], [19.4, -14], [22, -34], [24.4, -54], [25, -58]], 0.76), 0.035, 7, 25),
        dress: crease(lathe(T, [[14.9, 6], [16, 0], [18.6, -14], [20.8, -34], [21.6, -52], [22.4, -58]], 0.84), 0.039, 7, 22.4)
      },
      skirt: {
        suit: crease(lathe(T, [[16.2, 4], [16.6, -2], [24, -18], [33, -38], [40, -58]], 0.7), 0.052, 7, 40),
        dress: crease(lathe(T, [[14.4, 8], [15.4, 0], [24, -18], [33, -38], [40, -58]], 0.84), 0.052, 7, 40)
      },
      stripe: latheLocal([[14.7, -0.83], [15.45, -0.66], [15.63, -0.15], [15.6, 0.45], [15.38, 0.72], [14.7, 0.81]], 18), glove: new T.SphereGeometry(5, 9, 6).scale(1.04, 0.78, 0.89), lei: new T.TorusGeometry(9, 0.47, 4, 16),
      tray: cyl(15, 15, 1, 18), trayGlass: latheLocal([[0, 0], [1.6, 0], [1.42, 0.31], [0.42, 0.45], [0.40, 1.66],
        [1.16, 1.97], [1.48, 3.15], [1.73, 4.95], [1.51, 4.95]], 8),
      camBody: MIRA_BEVELED_PANEL(T, 11.7, 7.7, 5.7, 0.56), camLens: cyl(3, 3.4, 7, 10),
      violin: shape([[-3.5, 10.5], [-5.4, 9], [-5.82, 6], [-4.55, 3.2], [-3.56, 1.7],
        [-4.42, -1.7], [-6.7, -4.24], [-6.8, -7.85], [-4.9, -10.35], [0, -11.1],
        [4.9, -10.35], [6.8, -7.85], [6.7, -4.24], [4.42, -1.7], [3.56, 1.7], [4.55, 3.2], [5.82, 6], [5.4, 9], [3.5, 10.5]], 4.25), neck: new T.BoxGeometry(2, 22, 1.5), bow: new T.BoxGeometry(0.6, 50, 0.6),
      fan: (() => { const g = new T.CircleGeometry(16, 12, 0, Math.PI * 0.9); return g; })(), stem: cyl(0.5, 0.5, 26, 5), bloom: crease(new T.SphereGeometry(3.2, 8, 6).scale(1, 0.81, 0.93), 0.13, 5, 3.2), wrap: new T.CylinderGeometry(4.8, 1.25, 10.9, 5, 1, true),
      board: MIRA_BEVELED_PANEL(T, 15.8, 21.8, 1.2, 0.44), umbTop: sculpt(latheLocal([[60, -9], [58.8, -8.45], [41, -0.60], [22, 5.5], [0, 9.0]], 24),
        (x, y, z) => [x, y - Math.pow(Math.hypot(x, z) / 60, 3) * (1 - Math.cos(Math.atan2(x, z) * 8)) * 0.66, z]), umbPole: cyl(0.7, 0.7, 90, 6),
      oarShaft: cyl(1.2, 1.2, 260, 6), oarBlade: shape([[-1.9, 23], [-4.04, 16], [-5.95, -12], [-5.45, -20], [-3.4, -22.5],
        [3.4, -22.5], [5.45, -20], [5.95, -12], [4.04, 16], [1.9, 23]], 1.5), binoc: cyl(2.4, 2.8, 10, 10), teapot: (() => { const g = new T.SphereGeometry(7, 12, 8); g.scale(1, 0.85, 1); return g; })(),
      spout: cyl(0.8, 1.6, 10, 6), cane: cyl(1, 1, 85, 6), mic: new T.SphereGeometry(3, 8, 6), micStick: cyl(1.2, 1.6, 16, 8), torch: latheLocal([[0, -14], [2.3, -14], [2.05, -11.2], [1.6, 10.4], [1.8, 14], [0, 14]], 8),
      flame: latheLocal([[0, 0], [3.35, 0.2], [3.78, 2.15], [2.6, 4.35], [1.25, 5.9], [0, 8.5]], 8).rotateZ(-0.16),
      book: new T.BoxGeometry(14, 19, 3.5), baton: cyl(0.4, 0.6, 32, 5), shaker: cyl(3.4, 3, 16, 10), lantern: new T.BoxGeometry(10, 13, 10), cigar: cyl(0.9, 0.9, 11, 6),
      flute: cyl(1, 1, 55, 6), tablet: MIRA_BEVELED_PANEL(T, 15.9, 21.9, 1.24, 0.86), radio: MIRA_BEVELED_PANEL(T, 4.9, 13.8, 3.5, 0.36), antenna: cyl(0.4, 0.4, 10, 4), ski: sculpt(shape([[-2.35, -85], [2.35, -85], [3.46, -61], [3.47, 21], [4.05, 61],
        [3.72, 78], [2.46, 85], [-2.46, 85], [-3.72, 78], [-4.05, 61], [-3.47, 21], [-3.46, -61]], 1.45),
        (x, y, z) => [x, y, z + Math.pow(Math.max(0, y - 59) / 26, 2) * 4.5]),
      pole: cyl(0.6, 0.6, 115, 5), tambourine: new T.TorusGeometry(10, 2, 6, 16), map: panel(T, 3, 12, (v, u) => [15 * u, 11 - 22 * v, 0.36 * Math.cos(u * 12)]),
      magRing: latheLocal([[4.35,-.31],[4.55,-.60],[5.18,-.60],[5.56,-.41],[5.66,-.20],
        [5.66,.20],[5.56,.41],[5.18,.60],[4.55,.60],[4.35,.31],[4.35,-.31]],24).rotateX(Math.PI/2),
      magLens: latheLocal([[0,-.43],[1.7,-.40],[3.2,-.31],[4.13,-.22],[4.57,-.15],
        [4.57,.15],[4.13,.22],[3.2,.31],[1.7,.40],[0,.43]],24).rotateX(Math.PI/2),
      magGrip: latheLocal([[0,-4.61],[.61,-4.61],[.84,-4.43],[.92,-4.16],[.81,-3.58],
        [.96,-2.18],[.98,.41],[.84,2.32],[.74,3.15],[.78,4.01],[.64,4.31],[0,4.31]],12),
      magCollar: latheLocal([[0,-.9],[.83,-.9],[1.06,-.77],[1.06,-.46],[.92,-.32],[.92,.37],
        [1.10,.49],[1.10,.74],[.91,.87],[0,.87]],14),
      gavel: latheLocal([[0, -5.4], [2.9, -5.4], [2.94, -4.65], [2.13, -3.4], [1.84, 0],
        [2.13, 3.4], [2.94, 4.65], [2.9, 5.4], [0, 5.4]], 10),
      whistle: MIRA_BEVELED_PANEL(T, 2.3, 2.1, 5.0, 0.4), skewer: cyl(0.3, 0.3, 26, 4), scroll: cyl(2.2, 2.2, 20, 8),
    });
    return G;
  }

  // Oud com tampo perfurado, caixa em aduelas e seis ordens de cordas.
  function buildOud(T, B, m, mat) {
    const g = new T.Group();
    g.name = 'Oud com caixa abaulada';
    g.position.set(-10.5, -21, 26.2);
    g.rotation.set(.08, -.08, -1.22);
    B.Spine2.add(g);
    const body = mat(0x915d3e, { roughness: .48, emissive: 0x72503b, emissiveIntensity: .35 });
    const stave = mat(0x8e5939, { roughness: .47, vertexColors: true, emissive: 0x62504b, emissiveIntensity: .28 });
    const edge = mat(0x63443b, { roughness: .59 });
    const spruce = mat(0xc19366, { roughness: .56, emissive: 0x816344, emissiveIntensity: .28 });
    const ink = mat(0x744b39, { roughness: .64, side: T.DoubleSide });
    const bone = mat(0xdac59b, { roughness: .65, emissive: 0x847355, emissiveIntensity: .22 });
    const wire = mat(0xbda984, { metalness: .19, roughness: .55, emissive: 0x887257, emissiveIntensity: .27 });
    const add = (name, geometry, material, x = 0, y = 0, z = 0, parent = g) => {
      const item = m(geometry, material, x, y, z, parent);
      item.name = name;
      item.userData.rigid = true;
      return item;
    };
    const profile = [[-25,0,.14],[-24,5.7,3.4],[-22,10.3,6.3],[-18,14.6,10.3],
      [-13,17.1,13.8],[-7,17.6,15.2],[-1,16.2,14.2],[5,13.0,11.6],
      [10,9.0,8.0],[14,5.7,4.6],[17,3.55,2.35],[18.2,2.5,1.00],[18.45,0,.12]];
    const curve = new T.CatmullRomCurve3(profile.map(([y,r,d])=>new T.Vector3(y,r,d)));
    const rows = 30, staves = 15, side = staves * 3, samples = curve.getSpacedPoints(rows);
    const positions = [], indices = [], colors = [], tint = new T.Color();
    const ribs = [0xb18b69,0xcf9b76,0x9b7359];
    for (let j = 0; j <= rows; j++) {
      const {x:y,y:r,z:depth}=samples[j];
      for (let i = 0; i <= side; i++) {
        const a = Math.PI * i / side;
        positions.push(r*Math.cos(a), y, -Math.max(.1,depth)*Math.sin(a)-.24);
        const shade = i % 3 === 0 && i > 0 && i < side ? 0x6e4c3d : ribs[Math.floor(i/3) % 3];
        tint.setHex(shade).toArray(colors, (j*(side+1)+i)*3);
        if (j===rows || i===side) continue;
        const k = j*(side+1)+i;
        indices.push(k,k+1,k+side+1,k+1,k+side+2,k+side+1);
      }
    }
    const back = new T.BufferGeometry();
    back.setAttribute('position',new T.Float32BufferAttribute(positions,3));
    back.setAttribute('color',new T.Float32BufferAttribute(colors,3));
    back.setIndex(indices);back.computeVertexNormals();
    add('Caixa abaulada com quinze aduelas de madeira',back,stave);
    const outline=samples.map(v=>[v.y,v.x]);
    const face = new T.Shape([...outline,...outline.slice(1,-1).reverse().map(([x,y])=>[-x,y])]
      .map(([x,y])=>new T.Vector2(x,y)));
    const opening=[{x:0,y:1.6,r:4.17},{x:-6.2,y:7.4,r:1.72},{x:6.2,y:7.4,r:1.72}];
    for(const {x,y,r} of opening){
      const hole=new T.Path();
      hole.absarc(x,y,r,0,2*Math.PI,true);face.holes.push(hole);
    }
    add('Tampo de madeira com três aberturas',
      new T.ExtrudeGeometry(face,{depth:.58,bevelEnabled:false,curveSegments:16}),spruce,0,0,-.24);
    const belt = new T.CatmullRomCurve3(outline.concat(outline.slice(1,-1).reverse().map(([x,y])=>[-x,y]))
      .map(([x,y])=>new T.Vector3(x,y,.075)),true);
    add('Contorno escuro embutido no tampo',new T.TubeGeometry(belt,70,.21,5,true),edge);
    for (const [i,{x,y,r}] of opening.entries()) {
      const grille = new T.Shape();
      grille.absarc(0,0,r+.56,0,Math.PI*2,false);
      const cut = new T.Path();cut.absarc(0,0,r-.24,0,Math.PI*2,true);grille.holes.push(cut);
      const rosette=add('Moldura vazada da roseta '+(i+1),new T.ShapeGeometry(grille,29),edge,x,y,.48);
      add('Anel incrustado da roseta',new T.TorusGeometry(r+.235,.105,5,29),bone,0,0,.045,rosette);
      const spokes=i?8:12;
      const weave=new T.Shape();
      const dots=Array.from({length:spokes*4},(_,j)=>{
        const a=j*Math.PI/(spokes*2),f=j%4===0?1:j%2?.62:.40;
        return new T.Vector2(Math.cos(a)*(r-.14)*f, Math.sin(a)*(r-.14)*f);
      });
      weave.moveTo(dots[0].x,dots[0].y);
      dots.slice(1).forEach(v=>weave.lineTo(v.x,v.y));weave.closePath();
      const center=new T.Path();center.absarc(0,0,r*.23,0,Math.PI*2,true);weave.holes.push(center);
      add('Roseta vazada em estrela',new T.ShapeGeometry(weave,17),bone,0,0,-.32,rosette);
    }
    add('Bloco da ponte de cordas',MIRA_BEVELED_PANEL(T,12.2,2.0,1.22,.26),edge,0,-16.8,.60);
    add('Topo polido da ponte',MIRA_BEVELED_PANEL(T,10.87,.44,.39,.10),bone,0,-16.75,1.20);
    add('Braço curto sem trastes',MIRA_BEVELED_PANEL(T,5.55,23.8,3.30,.66),body,0,22.3,-1.38);
    add('Espelho escuro do braço',MIRA_BEVELED_PANEL(T,5.34,23.6,.48,.21),edge,0,22.1,.33);
    add('Pestana de marfim',MIRA_BEVELED_PANEL(T,5.70,.75,.58,.17),bone,0,34.4,.54);
    const pegbox = new T.Group();
    pegbox.name='Cravelhal inclinado';
    pegbox.position.set(0,34.35,-.18);pegbox.rotation.x=-.72;g.add(pegbox);
    add('Dorso do cravelhal',MIRA_BEVELED_PANEL(T,4.9,14.9,.96,.41),body,0,6.9,-1.64,pegbox);
    for(const x of [-1.98,1.98])add('Parede lateral do cravelhal',
      MIRA_BEVELED_PANEL(T,1.05,14.6,1.93,.35),body,x,6.9,-.65,pegbox);
    add('Arremate do cravelhal',MIRA_BEVELED_PANEL(T,5.2,1.24,1.84,.31),edge,0,14.2,-.62,pegbox);
    const runs = [];
    for(let i=0;i<11;i++){
      const side=i%2?1:-1,y=1.34+Math.floor(i/2)*2.21;
      const shaft=new T.CylinderGeometry(.23,.31,2.3,8).rotateZ(Math.PI/2);
      add('Eixo da cravelha '+(i+1),shaft,edge,side*2.08,y,-.55,pegbox);
      add('Cabeça da cravelha '+(i+1),new T.SphereGeometry(.64,8,5).scale(.58,1.26,1),
        body,side*3.15,y,-.55,pegbox);
      const x=(i-5)*.81,xx=x*.43;
      runs.push([i,x,xx]);
    }
    const rod=(a,b,r,segments=6)=>{
      const start=new T.Vector3(...a),end=new T.Vector3(...b);
      const d=end.sub(start),len=d.length();
      return new T.CylinderGeometry(r,r,len,segments).rotateX(Math.PI/2)
        .applyMatrix4(new T.Matrix4().makeRotationFromQuaternion(new T.Quaternion()
          .setFromUnitVectors(new T.Vector3(0,0,1),d.normalize())))
        .translate(...start.addScaledVector(d,len*.5).toArray());
    };
    for(const [i,x,xx] of runs){
      add('Corda vibrante do oud '+(i+1),rod([x,-16.76,1.45],[xx,34.4,1.03],i<4?.086:.073),wire);
      const tail=pegbox.localToWorld(new T.Vector3((i%2?1:-1)*1.42,1.34+Math.floor(i/2)*2.21,-.18));
      const end=g.worldToLocal(tail).toArray();
      add('Trecho da corda no cravelhal',rod([xx,34.35,1.02],end,.060),wire);
    }
    const pluck=new T.Object3D();
    pluck.name='Ponto de toque das cordas do oud';g.add(pluck);
    const fret=new T.Object3D();
    fret.name='Ponto de contato no braço do oud';g.add(fret);
    g.userData.contacts={pluck,fret};
    return g;
  }

  function poseOud(T, B, oud, t, weight) {
    const {pluck,fret}=oud.userData.contacts;
    pluck.position.set(.7+3.5*Math.sin(t*11.1)+1.1*Math.sin(t*17.4),-5.25,
      1.42+1.00*Math.sin(t*11.1)**2);
    fret.position.set(.24,28.6+2.15*Math.sin(t*2.6)+.43*Math.sin(t*6.2),1.12);
    oud.updateWorldMatrix(true,false);
    const toShoulder=new T.Matrix4();
    const handSide = (side, contact, sign) => {
      const arm=B[side+'Arm'],fore=B[side+'ForeArm'],hand=B[side+'Hand'];
      arm.parent.updateWorldMatrix(true,false);
      toShoulder.copy(arm.parent.matrixWorld).invert().multiply(oud.matrixWorld);
      const tip=contact.position.clone().applyMatrix4(toShoulder);
      const axis=sign>0?new T.Vector3(-1.66,2.71,-.59):new T.Vector3(-3,-.56,.65);
      const x=axis.transformDirection(toShoulder);
      const normal=new T.Vector3(0,0,1).transformDirection(toShoulder);
      const z=new T.Vector3().crossVectors(x,normal).normalize();
      const y=new T.Vector3().crossVectors(z,x).normalize();
      const handRot=new T.Quaternion().setFromRotationMatrix(new T.Matrix4().makeBasis(x,y,z));
      // Centro da ponta do dedo médio, no espaço do osso da mão.
      const fingertip=new T.Vector3(sign*13.7,-2.75,-.86).applyQuaternion(handRot);
      const wrist=tip.clone().sub(fingertip);
      const l1=fore.position.length(),l2=hand.position.length();
      const line=wrist.clone().sub(arm.position),reach=Math.min(line.length(),l1+l2-.2);
      line.normalize();
      const elbowHint=sign>0?new T.Vector3(22,23,-4):new T.Vector3(-29,-16,5);
      const plane=elbowHint.applyMatrix4(toShoulder).sub(arm.position);
      plane.addScaledVector(line,-plane.dot(line)).normalize();
      const along=(l1*l1+reach*reach-l2*l2)/(2*reach);
      const elbow=line.clone().multiplyScalar(along)
        .addScaledVector(plane,Math.sqrt(Math.max(0,l1*l1-along*along)));
      const first=new T.Quaternion().setFromUnitVectors(fore.position.clone().normalize(),elbow.clone().normalize());
      const foreDir=line.multiplyScalar(reach).sub(elbow).applyQuaternion(first.clone().invert()).normalize();
      const second=new T.Quaternion().setFromUnitVectors(hand.position.clone().normalize(),foreDir);
      const wristLocal=first.clone().multiply(second).invert().multiply(handRot);
      arm.quaternion.slerp(first,weight);
      fore.quaternion.slerp(second,weight);
      hand.quaternion.slerp(wristLocal,weight);
    };
    handSide('Left',fret,1);
    handSide('Right',pluck,-1);
  }

  function hand(T, kind, B, side, m, mat, glow, o) {
    if (kind === 'oud') return buildOud(T, B, m, mat);
    const parent = side === 'R' ? B.RightHand : B.LeftHand;
    const g = new T.Group();
    g.name = 'Item ' + kind;
    g.position.set(side === 'R' ? -7 : 7, -2, 3);
    parent.add(g);
    const dark = mat(0x16161a, { roughness: 0.35, metalness: 0.3 });
    const wood = mat(0x65412a, { roughness: 0.59 });
    const brass = mat(0xd9a441, { metalness: 0.80, roughness: 0.30 });
    const silver = mat(0xc9ced6, { metalness: 0.75, roughness: 0.27 });
    const paper = mat(0xeee2c6, { roughness: 0.90 });
    const optic = mat(0x294452, { metalness: 0.55, roughness: 0.16 });
    const c = o.propColor || 0xc8322f;
    const part = (geo, material, x, y, z, node = g) => m(geo, material, x, y, z, node);
    const box = (w, h, d, material, x, y, z, node = g) =>
      part(new T.BoxGeometry(w, h, d), material, x, y, z, node);
    const tube = (top, bottom, height, material, x, y, z, node = g, sides = 8) =>
      part(new T.CylinderGeometry(top, bottom, height, sides), material, x, y, z, node);
    const ring = (radius, thickness, material, x, y, z, node = g) =>
      part(new T.TorusGeometry(radius, thickness, 4, 12), material, x, y, z, node);
    const sphere = (radius, material, x, y, z, node = g) =>
      part(new T.SphereGeometry(radius, 8, 5), material, x, y, z, node);

    switch (kind) {
      case 'tray': {
        const tray = part(G.tray, silver, 0, 2, 10);
        if (o.trayUp) tray.rotation.x = Math.PI / 2;
        ring(14.4, 0.52, silver, 0, 0.75, 0, tray).rotation.x = Math.PI / 2;
        const glass = mat(0xf2c14e, { emissive: 0xf2c14e, emissiveIntensity: 0.19, roughness: 0.24 });
        for (let i = 0; i < 4; i++) part(G.trayGlass, glass, Math.cos(i * 1.6) * 8,
          0.53, Math.sin(i * 1.6) * 8, tray);
        break;
      }
      case 'camera': {
        const body = part(G.camBody, dark, 0, 0, 6);
        part(G.camLens, dark, 0, 0, 6, body).rotation.x = Math.PI / 2;
        ring(3.0, 0.45, silver, 0, 0, 9.6, body);
        tube(2.62, 2.62, 0.5, optic, 0, 0, 9.5, body).rotation.x = Math.PI / 2;
        box(3.1, 1.6, 0.30, optic, 3.6, 2.38, 3.05, body);
        tube(1.02, 1.10, 0.48, brass, -3.9, 4.3, -0.6, body);
        break;
      }
      case 'violin': {
        const body = part(G.violin, mat(0x97502d, { roughness: 0.40 }), 0, 4, 10);
        body.rotation.set(0.4, 0, 1.2);
        part(G.neck, dark, 0, 16, 1.5, body);
        box(4.4, 1.2, 0.72, paper, 0, -0.6, 2.92, body);
        for (const x of [-0.75, -0.25, 0.25, 0.75]) box(0.085, 25, 0.085, silver, x, 5.5, 3.28, body);
        for (const sign of [-1, 1]) box(2.1, 0.38, 0.38, dark, sign * 1.5, 25.5 + sign, 1.6, body);
        break;
      }
      case 'fan': {
        const blade = part(G.fan, mat(c, { side: T.DoubleSide, roughness: 0.66 }), 0, 4, 4);
        blade.rotation.z = 0.2;
        for (let i = 0; i <= 6; i++) {
          const a = i * Math.PI * 0.9 / 6;
          box(0.35, 14.4, 0.24, wood, Math.cos(a) * 7.2, Math.sin(a) * 7.2, 0.17, blade).rotation.z = a - Math.PI / 2;
        }
        sphere(0.65, brass, 0, 0, 0.44, blade);
        break;
      }
      case 'bouquet': {
        part(G.stem, mat(0x386945), 0, 0, 4).rotation.x = 0.2;
        for (let i = 0; i < 7; i++) {
          const x = Math.cos(i) * 4, y = 14 + (i % 3) * 2, z = 4 + Math.sin(i) * 4;
          part(G.bloom, mat(i % 2 ? 0xfff4ea : c), x, y, z);
          sphere(0.76, brass, x, y + 0.85, z + 1.5);
        }
        part(G.wrap, paper, 0, 6.2, 4.2).rotation.x = 0.14;
        ring(2.3, 0.44, mat(c), 0, 3.15, 4).rotation.x = Math.PI / 2;
        break;
      }
      case 'clipboard': {
        const board = part(G.board, wood, 0, 4, 6); board.rotation.x = -0.8;
        box(13.4, 18.1, 0.17, paper, 0, -0.5, 0.7, board);
        box(6, 1.6, 0.75, silver, 0, 8.3, 0.95, board);
        for (let i = 0; i < 4; i++) box(i === 3 ? 6.0 : 9.3, 0.20, 0.08, dark, -0.7, 4 - i * 2.9, 0.84, board);
        break;
      }
      case 'tablet': {
        const tablet = part(G.tablet, dark, 0, 4, 6); tablet.rotation.x = -0.9;
        part(new T.PlaneGeometry(13.7, 18.7), glow(0x779fc8, 1.09), 0, 0, 0.7, tablet);
        box(11.2, 1.85, 0.08, mat(0x335467), 0, 7.35, 0.74, tablet);
        for (const y of [-2, 0.4, 2.8]) box(7.3, 0.31, 0.08, paper, -0.7, y, 0.76, tablet);
        sphere(0.34, silver, 0, -10.0, 0.67, tablet);
        break;
      }
      case 'umbrella': {
        part(G.umbPole, wood, 0, 40, 0);
        const fabric = part(G.umbTop, mat(c, { side: T.DoubleSide, roughness: 0.74 }), 0, 85, 0);
        for (let i = 0; i < 8; i++) {
          const a = i * Math.PI / 4;
          const bar = box(0.64, 60.5, 0.70, dark, Math.cos(a) * 29, -2.7, Math.sin(a) * 29, fabric);
          bar.quaternion.setFromUnitVectors(new T.Vector3(0, 1, 0),
            new T.Vector3(Math.cos(a) * 59, -14.5, Math.sin(a) * 59).normalize());
        }
        tube(0.9, 1.3, 4.8, brass, 0, 96, 0);
        break;
      }
      case 'oar': {
        const shaft = part(G.oarShaft, wood, 0, 0, 0); shaft.rotation.z = 0.3;
        part(G.oarBlade, wood, 0, -140, 0, shaft);
        tube(1.6, 1.6, 18, dark, 0, 118, 0, shaft);
        box(8.0, 3.2, 0.36, brass, 0, -153, 0.92, shaft);
        break;
      }
      case 'binoculars':
        for (const side of [-1, 1]) {
          const barrel = part(G.binoc, dark, side * 3, 0, 6);
          barrel.rotation.x = Math.PI / 2;
          ring(2.55, 0.42, brass, side * 3, 0, 10.9);
          tube(2.23, 2.23, 0.44, optic, side * 3, 0, 10.95).rotation.x = Math.PI / 2;
        }
        box(3.2, 2.2, 3, dark, 0, 0, 5.25);
        break;
      case 'teapot':
        part(G.teapot, silver, 0, -2, 8);
        part(G.spout, silver, 8, 0, 8).rotation.z = -0.8;
        ring(3.45, 0.58, wood, -6.8, -2, 8);
        tube(3.7, 4.8, 1.05, silver, 0, 3.65, 8);
        sphere(0.88, wood, 0, 4.55, 8);
        break;
      case 'cane':
        part(G.cane, dark, 0, -40, 3);
        sphere(2, brass, 0, 2, 3);
        tube(1.18, 1.18, 2.4, brass, 0, -82, 3);
        ring(1.0, 0.24, brass, 0, -3.0, 3).rotation.x = Math.PI / 2;
        break;
      case 'mic':
        part(G.micStick, dark, 0, 2, 4);
        part(G.mic, silver, 0, 11, 4);
        ring(2.75, 0.25, dark, 0, 10.76, 4).rotation.x = Math.PI / 2;
        tube(0.85, 0.85, 2.0, brass, 0, -6, 4);
        break;
      case 'torch':
        part(G.torch, wood, 0, 6, 4);
        tube(2.05, 2.05, 3.3, dark, 0, 18.3, 4);
        part(G.flame, glow(0xff8b30, 2.0), 0, 21, 4);
        part(G.flame, glow(0xffe490, 1.8), 0.25, 20.5, 4.7).scale.set(0.47, 0.59, 0.47);
        break;
      case 'book': {
        const pages = part(G.book, paper, 0, 2, 6); pages.rotation.x = -0.4;
        const cover = mat(c, { roughness: 0.65 });
        for (const z of [-1.76, 1.76]) box(14.8, 19.8, 0.48, cover, 0, 0, z, pages);
        box(0.8, 19.8, 3.9, cover, -7.1, 0, 0, pages);
        box(7.7, 0.38, 0.12, brass, 1, 4.5, 2.05, pages);
        break;
      }
      case 'scroll':
        part(G.scroll, paper, 0, 2, 6).rotation.z = Math.PI / 2;
        for (const x of [-10.05, 10.05]) tube(2.05, 2.05, 0.45, wood, x, 2, 6).rotation.z = Math.PI / 2;
        tube(2.25, 2.25, 1.1, mat(c), 0, 2, 6).rotation.z = Math.PI / 2;
        break;
      case 'baton': {
        const body = part(G.baton, paper, 0, 14, 4);
        body.rotation.x = 0.5;
        tube(0.80, 0.91, 6.2, wood, 0, -12.0, 0, body);
        break;
      }
      case 'shaker':
        part(G.shaker, silver, 0, 4, 4);
        tube(2.35, 3.26, 3.35, silver, 0, 13.6, 4);
        tube(1.98, 2.34, 1.5, brass, 0, 15.9, 4);
        break;
      case 'lantern': {
        const color = o.propColor || 0xffb050;
        tube(0.38, 0.45, 10, dark, 0, -4, 4);
        part(G.lantern, glow(color, 1.43), 0, -14, 4);
        box(10.3, 0.92, 10.3, dark, 0, -20.1, 4);
        tube(2.4, 6.4, 3.0, dark, 0, -6.3, 4, g, 4).rotation.y = Math.PI / 4;
        for (const x of [-4.3, 4.3]) for (const z of [-0.3, 8.3]) box(0.64, 12.15, 0.64, brass, x, -14, z);
        break;
      }
      case 'cigar': {
        const body = part(G.cigar, wood, -2, 0, 5); body.rotation.z = Math.PI / 2;
        tube(0.96, 0.96, 1.55, brass, 0, -1.4, 0, body);
        sphere(0.83, glow(0xff5020, 1.75), -7.6, 0, 5);
        break;
      }
      case 'flute': {
        const body = part(G.flute, silver, 0, 0, 6); body.rotation.z = Math.PI / 2;
        for (let i = 0; i < 5; i++) sphere(0.47, dark, 0, -16 + i * 5.5, 0.88, body).scale.set(0.85, 1, 0.35);
        tube(1.10, 1.1, 1.0, brass, 0, 25.5, 0, body);
        break;
      }
      case 'radio': {
        const body = part(G.radio, dark, 0, 4, 4);
        part(G.antenna, dark, 1.5, 15, 4);
        box(2.6, 2.55, 0.32, optic, 0, 3.0, 1.8, body);
        for (let i = 0; i < 3; i++) box(2.55, 0.30, 0.12, silver, 0, -0.6 - i * 0.65, 1.82, body);
        sphere(0.64, brass, -1.45, 7.1, 0.65, body);
        break;
      }
      case 'ski':
        for (const x of [0, 9]) {
          const ski = part(G.ski, mat(c, { roughness: 0.48 }), x, 30, 0);
          box(3.5, 8.4, 1.25, dark, 0, -1.0, 1.34, ski);
          box(1.2, 60, 0.18, paper, -2.1, 40, 0.95, ski);
        }
        break;
      case 'pole': {
        const shaft = part(G.pole, silver, 0, -50, 2);
        tube(0.97, 1.05, 9.0, dark, 0, 50.2, 0, shaft);
        ring(2.85, 0.44, dark, 0, -47.2, 0, shaft).rotation.x = Math.PI / 2;
        break;
      }
      case 'broom': {
        G.broom ||= MIRA_VASSOURA(T).map(({ name, geometry, color, roughness }) =>
          ({ name, geometry: geometry.scale(100, 100, 100).translate(0, -99, 2), color, roughness }));
        g.rotation.z = side === 'R' ? -.10 : .10;
        for (const { name, geometry, color, roughness } of G.broom)
          part(geometry, mat(color, { roughness }), 0, 0, 0).name = name;
        break;
      }
      case 'tambourine': {
        const frame = part(G.tambourine, wood, 0, 4, 6); frame.rotation.y = Math.PI / 2;
        for (let i = 0; i < 8; i++) {
          const a = i * Math.PI / 4;
          for (const z of [-0.75, 0.75]) tube(1.15, 1.15, 0.38, silver, Math.cos(a) * 9.25,
            Math.sin(a) * 9.25, z, frame, 8).rotation.x = Math.PI / 2;
        }
        break;
      }
      case 'whistle':
        part(G.whistle, silver, 0, 0, 4);
        box(1.55, 0.32, 1.77, dark, 0, 1.18, 3.25);
        ring(0.95, 0.26, brass, 0, 0.1, 6.4).rotation.x = Math.PI / 2;
        break;
      case 'map': {
        const map = part(G.map, mat(0xe9dcb8, { side: T.DoubleSide, roughness: 0.9 }), 0, 6, 10);
        map.rotation.x = -1.0;
        for (const x of [-8, 0, 8]) box(0.28, 20.1, 0.35, mat(0xa9a27b), x, 0, 0.08, map);
        for (const [x, y, a] of [[-5, 3.1, 0.25], [2.3, 1.0, -0.52], [8.1, -2.1, 0.45]]) {
          box(8.2, 0.54, 0.37, mat(0x71896b), x, y, 0.21, map).rotation.z = a;
        }
        sphere(0.80, mat(0xaf463d), 8.6, -2.5, 0.27, map).scale.z = 0.28;
        break;
      }
      case 'magnifier':
        part(G.magRing, brass, 0, 10, 4).name='Moldura de latão da lupa';
        part(G.magLens, mat(0xcde3ed, { transparent: true, opacity: .31, depthWrite: false,
          roughness: .15, metalness: .08 }),0,10,4).name='Lente convexa da lupa';
        part(G.magGrip, wood, 0, 1.18, 4).name='Empunhadura torneada da lupa';
        part(G.magCollar, brass, 0, 4.82, 4).name='Virola da lupa';
        break;
      case 'gavel': {
        const head = part(G.gavel, wood, 0, 10, 4); head.rotation.z = Math.PI / 2;
        for (const y of [-4.9, 4.9]) tube(2.8, 2.8, 1.05, brass, 0, y, 0, head);
        tube(0.72, 0.91, 12, wood, 0, 4, 4);
        break;
      }
      case 'skewer':
        part(G.skewer, wood, 0, 6, 6).rotation.x = 0.8;
        for (let i = 0; i < 4; i++) {
          const bite = new T.IcosahedronGeometry(1.63, 0).scale(1.12, 0.8, 1).rotateY(i * 0.8);
          part(bite, mat(i % 2 ? 0x8a4a22 : 0xc8322f, { roughness: 0.73 }), 0, 10 + i * 2.5, 9 + i * 2);
        }
        break;
    }
    return g;
  }

  window.MIRA_VESTIR = function (T, o, B, m, mat, glow, headG) {
    if (!o) return;
    geos(T);
    if (!headG) { headG = new T.Group(); headG.position.set(0, 9.5, 1.5); B.Head.add(headG); }
    const hc = mat(o.hatColor ?? 0x1b1b1f, { roughness: 0.6 }), band = mat(o.hatBand ?? 0x8b1e2d, { roughness: 0.5 });
    switch (o.hat) {
      case 'top': m(G.brim, hc, 0, 9, -1, headG); m(G.crownTall, hc, 0, 18, -1, headG); m(G.band, band, 0, 11.5, -1, headG); break;
      case 'bowler': m(G.bowler, hc, 0, 8, -1, headG); m(G.brim, hc, 0, 8, -1, headG).scale.set(0.82, 1, 0.82); break;
      case 'fedora': { m(G.brim, hc, 0, 9, -1, headG).rotation.x = -0.08; m(G.fedoraCrown, hc, 0, 14, -1, headG); m(G.band, band, 0, 10.5, -1, headG).scale.set(0.95, 1, 0.9); break; }
      case 'tricorn': m(G.tricorn, hc, 0, 11, -1, headG); m(G.crownLow, hc, 0, 13, -1, headG); break;
      case 'boater': m(G.brim, mat(o.hatColor ?? 0xe9d79a, { roughness: 0.8 }), 0, 9.5, -1, headG); m(G.crownLow, mat(o.hatColor ?? 0xe9d79a, { roughness: 0.8 }), 0, 14, -1, headG); m(G.band, band, 0, 12, -1, headG).scale.set(0.95, 1, 0.95); break;
      case 'beret': {
        const b = m(G.beret, hc, 1.5, 11, -2, headG); b.rotation.z = 0.25;
        m(G.clasp, hc, -0.45, 4.45, -0.05, b).scale.set(0.60, 1, 0.60);
        break;
      }
      case 'chef': m(G.chef, mat(0xffffff, { roughness: 0.8 }), 0, 16, -1, headG); m(G.chefTop, mat(0xffffff, { roughness: 0.8 }), 0, 26, -1, headG); break;
      case 'cap': m(G.capTop, hc, 0, 12, -1, headG); m(G.visor, dark(mat), 0, 9, 4, headG); m(G.band, band, 0, 10, -1, headG).scale.set(1.02, 0.6, 1.02); break;
      case 'beanie': m(G.beanie, hc, 0, 2.5, -1, headG); m(G.pom, band, 0, 15, -1, headG); break;
      case 'gnawaCap': {
        const outline = [[11.8, 0], [12.3, 0.85], [12.0, 3.3], [10.4, 7.5], [7.4, 10.3], [3.8, 11.3], [0, 11.7]];
        const cap = m(new T.LatheGeometry(outline.map(p => new T.Vector2(...p)), 22).scale(1, 1, .92), hc, 0, 6.15, -1, headG);
        cap.name = 'Touca do músico com búzios';
        const stitch = m(new T.TorusGeometry(12.02, .32, 5, 24).rotateX(Math.PI / 2).scale(1, 1, .92), band, 0, 1.4, 0, cap);
        stitch.name = 'Filete bordado da touca';
        const ivory = mat(0xe7d4ad, { roughness: .65 });
        for (let i = 0; i < 12; i++) {
          const a = i*Math.PI/6;
          const shell = m(new T.SphereGeometry(.77, 7, 5).scale(.72, 1.17, .46),
            ivory, Math.sin(a)*11.76, 3.2, Math.cos(a)*10.91, cap);
          shell.name = 'Búzio na touca';
          shell.rotation.set(0, a, .31);
        }
        m(G.pom, band, 0, 11.7, -.8, cap).scale.setScalar(.49);
        break;
      }
      case 'fez': m(G.fez, mat(o.hatColor ?? 0xa8172a, { roughness: 0.7 }), 0, 13, -1, headG); m(G.tassel, mat(0x16161a), 5, 15, -1, headG).rotation.z = 0.5; break;
      case 'cowboy': m(G.cowboyBrim, hc, 0, 10, -1, headG); m(G.fedoraCrown, hc, 0, 15, -1, headG); break;
      case 'veil': { const dk = o.hatColor != null && o.hatColor < 0x808080; m(G.veil, mat(o.hatColor ?? 0xffffff, { transparent: true, opacity: dk ? 0.82 : 0.55, side: T.DoubleSide, roughness: 0.9 }), 0, -24, -4, headG); m(G.tiara, dk ? mat(0x16161a, { metalness: 0.6, roughness: 0.3 }) : mat(0xe8e8f0, { metalness: 0.9, roughness: 0.2 }), 0, 9, 0, headG).rotation.x = -0.3; break; }
      case 'tiara': m(G.tiara, mat(0xe8e8f0, { metalness: 0.9, roughness: 0.15 }), 0, 9, 0, headG).rotation.x = -0.3; break;
      case 'feathers': { const cs = [o.hatColor ?? 0xff3d7f, 0xffd23f, 0x2ec4b6, 0xff6b2c, 0x9b5de5]; for (let i = 0; i < 9; i++) { const a = -1.2 + i * 0.3; const f = m(G.feather, mat(cs[i % cs.length], { side: T.DoubleSide, roughness: 0.76, emissive: cs[i % cs.length], emissiveIntensity: 0.35 }), Math.sin(a) * 14, 22 + Math.cos(a) * 6, -4, headG); f.rotation.z = -a * 0.8; } m(G.band, mat(0xd9a441, { metalness: 0.8, roughness: 0.3 }), 0, 8, -1, headG); break; }
      case 'turban': {
        m(G.turban, hc, 0, 9, -1, headG).name = 'Faixa dobrada do turbante';
        m(G.crownLow, hc, 0, 11, -1, headG).name = 'Copa de tecido do turbante';
        const gold = mat(0xb68b48, { metalness: .72, roughness: .34 });
        m(G.turbanSetting, gold, 0, 11, 13.61, headG).name = 'Engaste do turbante';
        const garnet = mat(0xaf292d, { metalness: .34, roughness: .18 });
        m(G.turbanStone, garnet, 0, 11, 13.92, headG).name = 'Pedra lapidada do turbante';
        break;
      }
      case 'kasa': m(G.kasa, mat(o.hatColor ?? 0xc9a36a, { roughness: 0.9 }), 0, 15, -1, headG); break;
      case 'hardhat': m(G.hard, mat(o.hatColor ?? 0xf2c14e, { roughness: 0.4 }), 0, 7, -1, headG); m(G.hardBrim, mat(o.hatColor ?? 0xf2c14e, { roughness: 0.4 }), 0, 7, 1, headG); break;
      case 'flower': for (let i = 0; i < 5; i++) m(G.flower, mat(i ? (o.hatColor ?? 0xff5d8f) : 0xffd23f), 9 + Math.cos(i * 1.25) * (i ? 3 : 0), 6 + Math.sin(i * 1.25) * (i ? 3 : 0), 2, headG); break;
    }
    if (o.hat === 'tiara' || o.hat === 'veil') {
      const metal = mat(o.hatColor != null && o.hatColor < 0x808080 ? 0x6b6477 : 0xe3d1a5,
        { metalness: 0.67, roughness: 0.31 });
      for (const x of [-4.6, 0, 4.6]) {
        const gem = m(G.gem, metal, x, 10.7 - Math.abs(x) * 0.31, 8.9 - Math.abs(x) * 0.29, headG);
        gem.scale.set(0.91, x ? 0.63 : 1.05, 0.62);
      }
    }
    const mc = mat(o.maskColor ?? 0xd9a441, { metalness: o.maskColor ? 0.2 : 0.7, roughness: 0.3 });
    switch (o.mask) {
      case 'venetian': { m(G.mask, mc, 0, 2.6, 0.7, headG); for (let i = 0; i < 3; i++) { const f = m(G.feather, mat(o.maskFeather ?? 0xf6f3ec, { side: T.DoubleSide, roughness: 0.8 }), 6 + i * 2.5, 10 + i, 2, headG); f.rotation.z = -0.4 - i * 0.25; f.scale.setScalar(0.7); } break; }
      case 'domino': m(G.mask, mat(o.maskColor ?? 0x16161a, { roughness: 0.4 }), 0, 2.6, 0.6, headG).scale.set(1, 0.7, 1); break;
      case 'plague': m(G.maskFull, mat(o.maskColor ?? 0xf1ece2, { roughness: 0.5 }), 0, 0, 0.6, headG); m(G.beak, mat(o.maskColor ?? 0xf1ece2, { roughness: 0.5 }), 0, -2, 10, headG).rotation.x = 0.35; break;
      case 'kitsune': { m(G.maskFull, mat(0xffffff, { roughness: 0.5 }), 0, 0, 0.6, headG); m(G.snout, mat(0xffffff, { roughness: 0.5 }), 0, -1.5, 11, headG); for (const s of [-1, 1]) { m(G.ear, mat(0xffffff), s * 6, 12, 3, headG).rotation.z = -s * 0.3; m(new T.BoxGeometry(4, 0.8, 0.5), mat(0xc8322f), s * 4, 2.5, 11.6, headG).rotation.z = s * 0.4; } break; }
      case 'ski': {
        const fabric = mat(o.maskColor ?? 0x16161a, { roughness: 0.89, side: T.DoubleSide });
        m(G.maskFull, fabric, 0, 0, 0.91, headG);
        m(G.bridge, fabric, 0, -5.05, 12.0, headG).scale.set(1.66, 0.86, 0.7);
        break;
      }
    }
    const eyewear = mat(0x292b34, { metalness: 0.50, roughness: 0.36 });
    switch (o.glasses) {
      case 'sun':
      case 'round': {
        const tint = o.glasses === 'sun' ? mat(0x182734, { roughness: 0.18, metalness: 0.45 })
          : mat(0xdde8f0, { transparent: true, opacity: 0.33, roughness: 0.09 });
        for (const sign of [-1, 1]) {
          const x = sign * 3.9;
          m(G.lens, tint, x, 1.4, 11.6, headG).rotation.x = Math.PI / 2;
          m(G.monocle, eyewear, x, 1.4, 11.9, headG);
          m(G.temple, eyewear, sign * 7.02, 1.7, 5.5, headG).rotation.y = -sign * 0.14;
        }
        m(G.bridge, eyewear, 0, 2.2, 11.6, headG);
        break;
      }
      case 'monocle': {
        const gold = mat(0xd9a441, { metalness: 0.78, roughness: 0.25 });
        m(G.monocle, gold, 3.9, 1.3, 11.7, headG);
        m(G.lens, mat(0xdde8f0, { transparent: true, opacity: 0.27, roughness: 0.08 }),
          3.9, 1.3, 11.62, headG).rotation.x = Math.PI / 2;
        for (let i = 0; i < 4; i++) m(G.clasp, gold, 5.7 - i * 0.35, -1.0 - i * 1.11, 11.1 - i * 0.78, headG)
          .scale.set(0.31, 0.67, 0.31);
        break;
      }
      case 'goggles': {
        const depth = o.mask === 'ski' ? 0.48 : 0;
        m(G.goggle, eyewear, 0, 2, 9.9 + depth, headG);
        m(G.gogglesLens, mat(o.maskColor ?? 0xff9a3c,
          { roughness: 0.15, metalness: 0.43, emissive: 0x332111, emissiveIntensity: 0.29 }), 0, 2.15, 11.38 + depth, headG);
        for (const sign of [-1, 1]) m(G.temple, eyewear, sign * 9.1, 2.25, 4.7, headG)
          .scale.set(1.2, 2.6, 0.93);
        break;
      }
    }
    const fit = o.dress ? 'dress' : 'suit', bw = o.bw || 1;
    if (o.apron) {
      const apron = mat(o.apron, { roughness: 0.85, side: T.DoubleSide });
      const stitching = mat(new T.Color(o.apron).multiplyScalar(0.78).getHex(), { roughness: 0.91 });
      m(G.apron[fit], apron, 0, 12, 0, B.Hips).scale.x = bw;
      m(G.apronBib[fit], apron, 0, 15, 2.37, B.Spine2).scale.x = bw;
      const pocket = m(G.pocket, stitching, 1.1 * bw, -3.25, o.dress ? 15.9 : 11.9, B.Hips);
      pocket.rotation.x = -0.07;
      m(G.liner, apron, 0, 2.32, 0.49, pocket);
    }
    if (o.scarf) {
      const fabric = mat(o.scarf, { roughness: 0.91, side: T.DoubleSide });
      m(G.scarf, fabric, 0, 4, 1, B.Neck).rotation.x = Math.PI / 2;
      m(G.scarfTail, fabric, 4, 10, 13, B.Spine2).rotation.z = 0.15;
      m(G.scarfTail, fabric, 0.7, 12, 12.72, B.Spine2).rotation.set(0.08, 0.23, -0.30);
    }
    if (o.sash) {
      const kind = o.robe === 'cross' ? 'obi' : o.robe ? 'robe' : fit;
      const sm = mat(o.sash, { roughness: kind === 'obi' ? .76 : .65, side: T.DoubleSide });
      const band = m(G.sash[kind], sm, 0, 4, 0, B.Spine);
      band.name = kind === 'obi' ? 'Obi com dobras e bainhas' : 'Faixa de tecido com dobras e bainhas';
      band.scale.x = bw;
      const back = kind === 'dress' ? -9.69 : -10.28;
      for (const geometry of G.sashLoops) {
        m(geometry, sm, 0, 4.1, back, B.Spine).name = 'Laçada da faixa';
      }
      const folded = mat(new T.Color(o.sash).multiplyScalar(.87).getHex(), { roughness: .73 });
      m(G.sashKnot, folded, 0, 4.05, back-.84, B.Spine).name = 'Nó da faixa';
    }
    if (o.cape) m(G.cape, mat(o.cape, { side: T.DoubleSide, roughness: 0.7 }), 0, 22, -4, B.Spine2);
    if (o.coat) m(G.coat[fit], mat(o.coat, { side: T.DoubleSide, roughness: 0.8 }), 0, 0, 0, B.Hips).scale.x = bw;
    if (o.skirt) m(G.skirt[fit], mat(o.skirt, { side: T.DoubleSide, roughness: 0.75 }), 0, 0, 0, B.Hips).scale.x = bw;
    if (o.lei) {
      const petals = mat(o.lei, { roughness: 0.79 });
      const middle = mat(0xf0c683, { roughness: 0.80 });
      const thread = m(G.lei, petals, 0, 16, 5, B.Spine2);
      thread.rotation.x = Math.PI / 2 + 0.4;
      for (let i = 0; i < 9; i++) {
        const a = i * Math.PI * 2 / 9;
        m(G.flower, i % 3 ? petals : middle, Math.cos(a) * 9, Math.sin(a) * 9, 0, thread)
          .scale.setScalar(0.69);
      }
    }
    if (o.stripes) {
      const widths = [14.6, 15.2, 16.2, 17.2];
      const ink = mat(o.stripes, { roughness: .70 });
      for (let i = o.sash ? 1 : 0; i < widths.length; i++) {
        const k = (widths[i] + .4) / 15.2;
        const stripe = m(G.stripe, ink, 0, 6 + i*7, 0, B.Spine);
        stripe.name = 'Listra do figurino';
        stripe.scale.set(k*bw,1.4,k*.62);
      }
    }
    if (o.gloves) for (const s of ['Left', 'Right']) {
      const sign = s === 'Left' ? 1 : -1;
      if (B[s + 'Hand'].getObjectByName('Mão com dedos e palma')) continue;
      const leather = mat(o.gloves, { roughness: 0.68 });
      m(G.glove, leather, sign * 5, 0, 0, B[s + 'Hand']).scale.set(1.28, 0.83, 0.91);
      const cuff = m(G.monocle, leather, sign * 0.7, 0.12, 0, B[s + 'Hand']);
      cuff.rotation.y = Math.PI / 2;
      cuff.scale.set(1.13, 1.06, 1.4);
    }
    if (o.prop2) hand(T, o.prop2, B, 'R', m, mat, glow, o);
    if (o.propL) hand(T, o.propL, B, 'L', m, mat, glow, o);
  };
  function dark(mat) { return mat(0x16161a, { roughness: 0.35 }); }
  // props da mão direita que o jogo original não conhece passam por aqui (o jogo trata 'can', 'sax', 'brush')
  window.MIRA_VESTIR.props = ['tray', 'camera', 'violin', 'oud', 'fan', 'bouquet', 'clipboard', 'umbrella', 'oar', 'binoculars', 'teapot', 'cane', 'mic', 'torch', 'book', 'baton', 'shaker', 'lantern', 'cigar', 'flute', 'tablet', 'radio', 'ski', 'pole', 'broom', 'tambourine', 'whistle', 'map', 'magnifier', 'gavel', 'skewer', 'scroll'];
  // a mão direita usa o campo prop do jogo; se for um dos nossos, desenha aqui
  const base = window.MIRA_VESTIR;
  window.MIRA_VESTIR = function (T, o, B, m, mat, glow, headG) {
    base(T, o, B, m, mat, glow, headG);
    if (o && o.prop && base.props.includes(o.prop)) hand(T, o.prop, B, 'R', m, mat, glow, o);
  };
  window.MIRA_VESTIR.props = base.props;
  window.MIRA_VESTIR.poseOud = poseOud;
})();
