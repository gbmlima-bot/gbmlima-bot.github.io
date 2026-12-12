
// ---- personagens.js
// Mira na Cobertura: acessórios extras dos personagens (chapéus, máscaras, aventais, casacos, instrumentos e objetos nas mãos).
// O makeChar do jogo chama, no fim: if (window.MIRA_VESTIR) MIRA_VESTIR(T, o, B, m, mat, glow, headG, root);
// Tudo fica preso aos ossos do rig Mixamo, em centímetros (o rig é escalado para metros pelo makeChar).
(function () {
  const G = {};
  function lathe(T, pts, sz, seg = 18) {
    const ordered = pts[0][1] > pts[pts.length - 1][1] ? pts.slice().reverse() : pts;
    const g = new T.LatheGeometry(ordered.map(([r, y]) => new T.Vector2(r, y)), seg);
    if (sz !== undefined && sz !== 1) g.scale(1, 1, sz);
    return g;
  }
  function profile(T, rings, segments = 14, depth = 1) {
    const ordered = rings[0][1] > rings[rings.length - 1][1] ? rings.slice().reverse() : rings;
    return new T.LatheGeometry(ordered.map(([r, y]) => new T.Vector2(r, y)), segments).scale(1, 1, depth);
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
      ? [[-10.6, 5.0], [-8.0, 8.7], [-4.0, 9.6], [0, 8.6], [4.0, 9.6], [8.0, 8.7], [10.6, 5.0], [9.9, -1.6], [6.9, -5.3], [0, -7.8], [-6.9, -5.3], [-9.9, -1.6]]
      : [[-10.6, 0.9], [-7.5, 3.8], [-4.6, 4.1], [0, 2.2], [4.6, 4.1], [7.5, 3.8], [10.6, 0.9], [8.0, -3.2], [4.1, -4.6], [0, -2.7], [-4.1, -4.6], [-8.0, -3.2]];
    const shape = tracedOutline(T, outline);
    for (const sign of [-1, 1]) {
      const eye = new T.Path();
      eye.absellipse(sign * 3.75, full ? 1.25 : -1.18, 2.42, 1.48, 0, 2 * Math.PI, false, sign * 0.14);
      shape.holes.push(eye);
    }
    return sculpt(new T.ShapeGeometry(shape, 10), (x, y) => [x, y, 12.22 - 0.036 * x * x - 0.018 * y * y]);
  }
  function bevelBox(T, w, h, d, r = 0.25) {
    if (typeof MIRA_BEVELED_PANEL === 'function') return MIRA_BEVELED_PANEL(T, w, h, d, Math.min(r, w * 0.45, h * 0.45, d * 0.45));
    return new T.BoxGeometry(w, h, d);
  }
  function rodBetween(T, a, b, r, segments = 6) {
    const start = new T.Vector3(...a), end = new T.Vector3(...b);
    const d = end.clone().sub(start), len = d.length();
    return new T.CylinderGeometry(r, r, len, segments).rotateX(Math.PI / 2)
      .applyMatrix4(new T.Matrix4().makeRotationFromQuaternion(new T.Quaternion()
        .setFromUnitVectors(new T.Vector3(0, 0, 1), d.normalize())))
      .translate(...start.addScaledVector(d, len * 0.5).toArray());
  }

  function geos(T) {
    if (G.ok) return G;
    const cyl = (rt, rb, h, s = 14) => new T.CylinderGeometry(rt, rb, h, s);
    const latheLocal = (rings, segments, depth) => profile(T, rings, segments, depth);
    const shape = (points, thickness) => new T.ExtrudeGeometry(tracedOutline(T, points), {
      depth: thickness, bevelEnabled: false
    }).translate(0, 0, -thickness / 2);
    const hatBrim = (radius, sides, lift, depth) => sculpt(
      latheLocal([[0, -0.55], [radius - 0.85, -0.55], [radius, 0], [radius - 0.75, 0.58], [0, 0.58]], sides, depth),
      (x, y, z) => [x, y + lift(x, z), z]);
    const crease = (geometry, amplitude, leaves, radius) => sculpt(geometry, (x, y, z) => {
      const r = Math.min(1, Math.hypot(x, z) / radius);
      const wave = 1 + amplitude * r * Math.cos(leaves * Math.atan2(x, z) + y * 0.11);
      return [x * wave, y, z * wave];
    });
    const arc = (rt, rb, h, a, sz, zPush = 0) => sculpt(
      new T.CylinderGeometry(rt, rb, h, 16, 5, true, -a, 2 * a).scale(1, 1, sz).translate(0, -h / 2, zPush),
      (x, y, z) => [x, y + Math.pow(Math.abs(x) / rb, 2) * 1.1 * (-y / h),
        z + Math.cos(7 * Math.atan2(x, z)) * (0.18 - y / h * 0.55)]);
    const sashCloth = (width, depth, height) => panel(T, 8, 24, (t, u) => {
      const angle = u * Math.PI, x = Math.sin(angle), z = Math.cos(angle);
      const hem = (t === 0 || t === 1) ? -0.31 : 0;
      const ridge = 0.23 * Math.sin(t * 5 * Math.PI + angle * 2.3) + 0.145 * Math.cos(t * 12 + angle * 6);
      const folds = ridge * (0.72 + 0.28 * Math.cos(angle * 2));
      return [x * (width + hem + folds), (t - 0.5) * height + 0.38 * Math.sin(angle * 2) + 0.27 * z,
        z * (depth + hem + folds) + 0.16];
    });
    const sashLoop = side => sculpt(new T.SphereGeometry(1, 12, 8), (x, y, z) => {
      const t = 0.5 * (x + 1);
      return [side * (0.38 + 6.61 * t), side * y * (0.49 + 2.54 * t) + t * (0.72 + side * 0.43),
        z * (0.54 + 1.34 * t) - t * 1.18];
    });
    // Cache unit primitives so hand() and MIRA_VESTIR never allocate per-character geometries
    const unitBox = new T.BoxGeometry(1, 1, 1);
    const unitCyl8 = new T.CylinderGeometry(1, 1, 1, 8);
    const unitCyl12 = new T.CylinderGeometry(1, 1, 1, 12);
    const unitSphere8 = new T.SphereGeometry(1, 9, 7);
    const unitTorus12 = new T.TorusGeometry(1, 0.18, 5, 14);

    // Gnawa cap geometries cached
    const gnawaOutline = [[11.8, 0], [12.3, 0.85], [12.0, 3.3], [10.4, 7.5], [7.4, 10.3], [3.8, 11.3], [0, 11.7]];
    const gnawaCap = new T.LatheGeometry(gnawaOutline.map(p => new T.Vector2(...p)), 22).scale(1, 1, 0.92);
    const gnawaStitch = new T.TorusGeometry(12.02, 0.32, 5, 24).rotateX(Math.PI / 2).scale(1, 1, 0.92);
    const gnawaShell = new T.SphereGeometry(0.77, 7, 5).scale(0.72, 1.17, 0.46);

    // Hachimaki twisted headband
    const hachimaki = sculpt(new T.TorusGeometry(11.15, 1.15, 7, 24).rotateX(Math.PI / 2).scale(0.98, 1, 1.03),
      (x, y, z) => {
        const a = Math.atan2(x, z);
        return [x, y + 0.18 * Math.sin(a * 10), z];
      });
    const hachiTail = panel(T, 6, 4, (v, u) => [u * (1.1 + v * 0.55), -v * 9.5, -0.4 - v * 2.8 + 0.35 * Math.sin(v * 5)]);

    // Draped neck scarf (replaces floating torus)
    const scarfWrap = panel(T, 7, 24, (v, u) => {
      const a = u * Math.PI, sx = Math.sin(a), cz = Math.cos(a);
      const rX = 7.4 + 1.45 * v + 0.45 * Math.sin(v * Math.PI), rZ = 7.1 + 1.55 * v + 0.55 * Math.max(0, cz);
      const fold = 0.32 * Math.sin(v * 9 + a * 3);
      return [sx * (rX + fold), 5.4 - v * 5.6 - 1.5 * Math.max(0, cz), cz * (rZ + fold) + 0.55];
    });

    // Neck loop strap for aprons
    const apronNeckLoop = panel(T, 2, 18, (v, u) => {
      const a = (u * 0.82) * Math.PI, sx = Math.sin(a), cz = -Math.cos(a);
      const w = 1.05 * (v - 0.5);
      return [sx * (7.2 + w), 16.8 + 3.2 * Math.max(0, cz) - 2.6 * (1 - Math.abs(u)), cz * (6.8 + w) - 0.8];
    });
    const apronTie = panel(T, 2, 22, (v, u) => {
      const a = u * Math.PI, sx = Math.sin(a), cz = Math.cos(a);
      return [sx * 15.8, (v - 0.5) * 2.1, cz * 10.2];
    });

    // Cavaquinho (small 4-string Brazilian guitar)
    const cavacoBody = shape([
      [0, 9.2], [-3.4, 8.7], [-5.2, 6.4], [-4.8, 3.3], [-3.9, 1.1],
      [-5.6, -2.0], [-7.2, -5.6], [-6.8, -9.4], [-4.2, -11.6], [0, -12.1],
      [4.2, -11.6], [6.8, -9.4], [7.2, -5.6], [5.6, -2.0],
      [3.9, 1.1], [4.8, 3.3], [5.2, 6.4], [3.4, 8.7]
    ], 3.8);

    // Accordion bellows & cases
    const accBellows = panel(T, 14, 16, (v, u) => {
      const a = u * Math.PI, pleat = (Math.round(v * 14) % 2 ? 1 : 0.84);
      const w = 8.4 * pleat, d = 5.6 * pleat;
      return [(v - 0.5) * 15.0, Math.sin(a) * w, Math.cos(a) * d];
    });

    // Eyepatch for carnival pirate
    const eyepatch = sculpt(new T.CircleGeometry(2.45, 12).scale(1.12, 0.88, 1), (x, y) => [x, y, 0.35 * (1 - (x * x + y * y) / 9)]);
    const eyepatchStrap = new T.TorusGeometry(11.1, 0.28, 5, 24).rotateX(Math.PI / 2).scale(0.95, 1, 1.03);

    Object.assign(G, {
      ok: true,
      unitBox, unitCyl8, unitCyl12, unitSphere8, unitTorus12,
      brim: hatBrim(16.6, 20, (x, z) => 0.55 * Math.pow(Math.abs(x) / 16.6, 2.4) - 0.28 * (z * z) / (16.6 * 16.6), 0.94),
      crownTall: latheLocal([[0, -7.8], [11.0, -7.8], [10.8, -6.2], [10.1, 3.5], [10.65, 7.6], [9.95, 8.4], [0, 8.4]], 18, 0.94),
      crownLow: latheLocal([[0, -4.2], [11.4, -4.2], [11.0, -3.2], [10.9, 3.5], [10.15, 4.4], [0, 4.4]], 18, 0.93),
      bowler: latheLocal([[0, 0], [11.75, 0], [11.7, 1.8], [11.1, 4.6], [9.45, 7.2], [6.2, 9.2], [0, 9.9]], 18, 0.93),
      fedoraCrown: sculpt(latheLocal([[0, -4.8], [11.3, -4.8], [10.8, -3.5], [9.55, 3.6], [8.75, 5.0], [0, 5.0]], 18, 0.91),
        (x, y, z) => [x * (y > 0.8 && z > 1.8 ? 0.87 : 1), y - Math.max(0, y - 0.4) * Math.exp(-x * x / 16) * 0.58, z]),
      band: latheLocal([[11.35, -1.15], [11.55, -1.0], [11.55, 1.0], [11.35, 1.15]], 18, 0.95),
      tricorn: hatBrim(17.2, 18, (x, z) => {
        const radius = Math.hypot(x, z), angle = Math.atan2(x, z);
        return Math.pow(radius / 17.2, 3.6) * (4.1 + 2.9 * Math.cos(angle * 3));
      }, 0.94),
      beret: crease(latheLocal([[0, -2.6], [10.8, -2.6], [13.4, -1.2], [13.8, 0.4],
        [12.4, 2.6], [7.8, 4.1], [0, 4.4]], 18, 0.92), 0.038, 6, 13.5),
      chef: crease(latheLocal([[0, -8.8], [10.8, -8.8], [10.85, -3.2], [12.0, 1.8], [13.1, 9.0]], 20, 0.93), 0.062, 11, 13),
      chefTop: crease(latheLocal([[13.0, -1.2], [13.9, 0.9], [13.2, 3.3], [10.2, 5.4], [0, 6.4]], 20, 0.94), 0.065, 11, 13),
      chefBand: latheLocal([[10.75, -2.2], [11.05, -2.0], [11.05, 2.0], [10.75, 2.2]], 18, 0.94),
      capTop: sculpt(latheLocal([[0, -3.2], [11.3, -3.2], [11.9, -1.8], [12.6, 1.6], [11.8, 3.3], [0, 3.6]], 18, 0.96),
        (x, y, z) => [x, y + (y > 0 ? 0.65 * (z / 12.6) : 0), z + (y > 0.5 ? 0.55 : 0)]),
      visor: sculpt(new T.CylinderGeometry(8.4, 8.4, 0.68, 14, 1, false, -Math.PI * 0.48, Math.PI * 0.96),
        (x, y, z) => [x, y - 1.35 * Math.pow(x / 8.4, 2) - z * 0.08, z]),
      beanie: crease(new T.SphereGeometry(12.0, 18, 10, 0, Math.PI * 2, 0, Math.PI * 0.56), 0.045, 10, 12),
      beanieCuff: crease(new T.TorusGeometry(11.1, 1.35, 7, 20).rotateX(Math.PI / 2).scale(0.98, 1, 0.98), 0.04, 12, 12),
      pom: crease(new T.SphereGeometry(3.3, 10, 8), 0.14, 5, 3.3),
      gnawaCap, gnawaStitch, gnawaShell,
      hachimaki, hachiTail,
      fez: latheLocal([[0, -5.8], [10.4, -5.8], [10.4, -5.0], [8.85, 4.9], [8.3, 5.9], [0, 5.9]], 16, 0.96),
      tassel: latheLocal([[0, -5.2], [1.0, -5.2], [0.52, -2.3], [0.32, 4.4], [0, 4.4]], 7),
      cowboyBrim: hatBrim(20.5, 20, (x, z) => 3.9 * Math.pow(Math.abs(x) / 20.5, 2.8) - Math.max(0, z) * 0.06, 0.82),
      veil: panel(T, 10, 22, (v, u) => {
        const angle = u * (1.28 - 0.15 * v);
        const r = 10.9 + 11.6 * v + (0.45 + 0.95 * v) * Math.cos(u * 20 + v * 1.6);
        return [Math.sin(angle) * r, 32 - v * 66 + v * Math.cos(u * 8) * 1.1, -r * Math.cos(angle) - 2.4 * v];
      }),
      tiara: new T.TorusGeometry(10.4, 0.68, 5, 18, Math.PI),
      feather: panel(T, 11, 4, (v, u) => {
        const radius = Math.pow(Math.sin(Math.PI * v), 0.6) * 3.3;
        const rib = (Math.round(v * 11) % 2 ? 1 : 0.82) * radius;
        return [rib * u + 2.4 * v * v, (v - 0.5) * 32, 1.8 * v * v - Math.abs(u) * radius * 0.22];
      }),
      turban: crease(new T.TorusGeometry(9.6, 4.4, 8, 20).rotateX(Math.PI / 2), 0.065, 8, 14.0),
      turbanSetting: latheLocal([[1.31, -0.44], [1.75, -0.37], [1.94, -0.17], [1.88, 0.24], [1.62, 0.41], [1.33, 0.39]], 12, 0.91)
        .rotateX(Math.PI / 2).scale(0.94, 1.09, 1),
      turbanStone: latheLocal([[0, -0.16], [1.38, -0.16], [1.62, 0.06], [1.38, 0.53], [0.89, 0.91], [0.61, 1.02], [0, 1.02]], 10, 0.96)
        .rotateX(Math.PI / 2).scale(0.91, 1.15, 1),
      kasa: latheLocal([[23.5, -5.2], [23.8, -4.5], [22.0, -4.2], [16.5, -1.7], [9.6, 1.8], [1.6, 4.8], [0, 5.6]], 20, 0.96),
      hard: sculpt(new T.SphereGeometry(12.5, 16, 9, 0, Math.PI * 2, 0, Math.PI / 2),
        (x, y, z) => [x * 0.95, y + 1.3 * Math.exp(-x * x / 5) * y / 12.5, z * 1.03]),
      hardBrim: hatBrim(14.3, 18, (x, z) => -0.11 * Math.max(0, z), 0.98),
      flower: crease(new T.SphereGeometry(2.85, 9, 7).scale(1, 0.88, 0.56), 0.12, 5, 2.85),
      mask: eyeShell(T, false), maskFull: eyeShell(T, true),
      eyepatch, eyepatchStrap,
      plagueLens: sculpt(new T.SphereGeometry(2.35, 12, 8, 0, Math.PI * 2, 0, Math.PI * 0.48).rotateX(Math.PI / 2),
        (x, y, z) => [x * 1.06, y * 0.82, z * 0.55]),
      plagueRim: new T.TorusGeometry(2.35, 0.34, 5, 14).scale(1.06, 0.82, 1),
      beak: latheLocal([[3.7, 0], [3.45, 3.6], [2.85, 7.8], [1.75, 13.2], [0.28, 17.2], [0, 18.0]], 10, 0.92).rotateX(Math.PI / 2),
      snout: latheLocal([[4.4, 0], [3.75, 2.2], [2.55, 5.6], [1.15, 8.4], [0, 8.9]], 8, 0.85).rotateX(Math.PI / 2),
      ear: new T.ConeGeometry(2.9, 6.8, 6).scale(1, 1, 0.54),
      kitsuneMark: bevelBox(T, 3.8, 0.68, 0.45, 0.18),
      lens: cyl(2.55, 2.55, 0.48, 14), monocle: new T.TorusGeometry(2.62, 0.34, 5, 14),
      bridge: bevelBox(T, 3.0, 0.62, 0.62, 0.18),
      temple: bevelBox(T, 0.58, 0.64, 10.2, 0.2),
      goggle: bevelBox(T, 19.0, 5.5, 2.4, 1.05),
      gogglesLens: bevelBox(T, 16.7, 4.4, 0.7, 0.68),
      goggleStrap: new T.TorusGeometry(11.35, 0.55, 5, 22).rotateX(Math.PI / 2).scale(0.96, 1.8, 1.02),
      gem: new T.OctahedronGeometry(1.32),
      clasp: new T.IcosahedronGeometry(0.82, 0),
      pocket: bevelBox(T, 8.6, 6.0, 0.75, 0.45),
      liner: bevelBox(T, 6.6, 0.52, 0.55, 0.15),
      apron: { suit: arc(16.6, 19.6, 46, 0.86, 0.66, 0.65), dress: arc(15.2, 26.8, 42, 0.68, 0.82, 1.35),
        robe: arc(16.8, 25.4, 46, 0.72, 0.80, 1.35) },
      apronBib: { suit: arc(17.8, 17.5, 18.5, 0.52, 0.64, 0.75), dress: arc(15.6, 15.1, 18.5, 0.56, 0.69, 0.75) },
      apronNeckLoop, apronTie,
      scarfWrap,
      scarfTail: panel(T, 9, 5, (v, u) => [u * (2.45 + v * 0.35), 11.2 - 21.5 * v,
        0.72 * Math.cos(u * 2.0 + v * 6.5) + 1.35 * v]),
      sash: { suit: sashCloth(15.9, 9.95, 6.2), dress: sashCloth(14.1, 9.2, 6.2),
        robe: sashCloth(15.95, 9.95, 6.9), obi: sashCloth(15.95, 9.98, 8.2) },
      sashLoops: [-1, 1].map(sashLoop),
      sashKnot: bevelBox(T, 2.9, 3.3, 2.3, 0.58),
      cape: panel(T, 12, 26, (v, u) => {
        const side = Math.abs(u), shoulder = 16.8 + 13.5 * v;
        const wrap = (1 - v) * Math.cos(u * Math.PI * 0.5) * 2.5;
        return [u * shoulder, -v * 86 + (4.2 * (1 - v) + 5.8 * v) * side,
          -9.4 + 7.2 * side * (1 - v) - v * 10.5 - wrap + Math.cos(u * 19 + v) * (0.42 + v * 2.3)];
      }),
      capeCollar: new T.TorusGeometry(6.8, 1.05, 6, 16, Math.PI * 1.35).rotateX(Math.PI / 2).rotateZ(Math.PI * 0.825),
      epaulet: bevelBox(T, 7.2, 1.15, 4.2, 0.42),
      epauletFringe: bevelBox(T, 1.3, 1.9, 4.4, 0.35),
      suspenderFront: panel(T, 8, 2, (v, u) => [u * 1.05, 37.5 - v * 39.0, 9.35 + 0.55 * Math.sin(v * Math.PI) - v * 0.35]),
      suspenderBack: panel(T, 8, 2, (v, u) => [u * 1.05, 37.5 - v * 39.0, -9.15 - 0.35 * Math.sin(v * Math.PI) + v * 0.3]),
      suspenderBar: bevelBox(T, 11.4, 1.8, 0.7, 0.25),
      watchChain: new T.TorusGeometry(5.2, 0.26, 5, 16, Math.PI * 0.88),
      ruffCollar: crease(new T.TorusGeometry(6.6, 1.85, 7, 24).rotateX(Math.PI / 2), 0.22, 14, 8.2),
      harlequinDiamond: shape([[0, 3.6], [2.4, 0], [0, -3.6], [-2.4, 0]], 0.35),
      stripe: latheLocal([[14.9, -0.82], [15.85, -0.65], [16.05, -0.15], [16.02, 0.45], [15.8, 0.72], [14.9, 0.81]], 20),
      gloveCuff: new T.TorusGeometry(3.45, 0.62, 6, 14).rotateY(Math.PI / 2).scale(1.06, 1.0, 1.14),
      lei: new T.TorusGeometry(9.2, 0.52, 5, 18),
      // Props geometries
      tray: cyl(14.8, 14.2, 0.9, 22),
      trayRim: new T.TorusGeometry(14.6, 0.55, 5, 22).rotateX(Math.PI / 2),
      trayGlass: latheLocal([[0, 0], [1.65, 0], [1.45, 0.32], [0.42, 0.48], [0.40, 1.85],
        [1.18, 2.2], [1.55, 3.5], [1.78, 5.4], [1.55, 5.4]], 10),
      camBody: bevelBox(T, 11.4, 7.6, 5.4, 0.62),
      camGrip: bevelBox(T, 2.8, 7.4, 6.4, 0.55),
      camPrism: bevelBox(T, 4.8, 2.4, 4.4, 0.45),
      camLens: cyl(2.95, 3.35, 6.6, 14),
      violin: shape([[-3.5, 10.5], [-5.4, 9], [-5.82, 6], [-4.55, 3.2], [-3.56, 1.7],
        [-4.42, -1.7], [-6.7, -4.24], [-6.8, -7.85], [-4.9, -10.35], [0, -11.1],
        [4.9, -10.35], [6.8, -7.85], [6.7, -4.24], [4.42, -1.7], [3.56, 1.7], [4.55, 3.2], [5.82, 6], [5.4, 9], [3.5, 10.5]], 3.6),
      violinNeck: bevelBox(T, 1.75, 17.5, 1.35, 0.3),
      violinScroll: new T.TorusGeometry(1.15, 0.55, 5, 10, Math.PI * 1.65),
      bowStick: cyl(0.24, 0.32, 48, 6),
      bowHair: bevelBox(T, 0.14, 44, 0.42, 0.05),
      cavacoBody,
      accBellows,
      accTreble: bevelBox(T, 4.2, 17.6, 12.2, 0.65),
      accBass: bevelBox(T, 3.8, 16.4, 11.4, 0.65),
      accKeys: bevelBox(T, 1.2, 14.8, 2.2, 0.2),
      fan: new T.CircleGeometry(15.5, 14, 0.08, Math.PI * 0.84),
      stem: cyl(0.42, 0.55, 22, 6),
      bloom: crease(new T.SphereGeometry(3.1, 9, 7).scale(1, 0.82, 0.92), 0.14, 5, 3.1),
      wrap: new T.CylinderGeometry(5.2, 1.3, 12.5, 8, 1, true),
      board: bevelBox(T, 15.4, 21.2, 1.1, 0.44),
      umbTop: sculpt(latheLocal([[52, -7.5], [50.8, -7.0], [36, -0.4], [19, 4.8], [0, 8.2]], 24),
        (x, y, z) => [x, y - Math.pow(Math.hypot(x, z) / 52, 3) * (1 - Math.cos(Math.atan2(x, z) * 8)) * 0.72, z]),
      umbPole: cyl(0.68, 0.68, 86, 8),
      umbHandle: new T.TorusGeometry(2.4, 0.62, 5, 10, Math.PI),
      oarShaft: cyl(1.15, 1.15, 215, 8),
      oarBlade: shape([[-1.9, 22], [-4.1, 15], [-6.1, -12], [-5.5, -20], [-3.4, -22.5],
        [3.4, -22.5], [5.5, -20], [6.1, -12], [4.1, 15], [1.9, 22]], 1.4),
      binoc: cyl(2.35, 2.85, 10.2, 12),
      teapot: latheLocal([[0, -5.5], [4.2, -5.5], [6.8, -2.6], [7.1, 1.2], [5.4, 4.6], [3.6, 5.6], [0, 5.6]], 14),
      spout: new T.TubeGeometry(new T.CatmullRomCurve3([
        new T.Vector3(4.8, -1.2, 0), new T.Vector3(8.6, 1.4, 0), new T.Vector3(10.8, 5.4, 0)
      ]), 8, 0.85, 7, false),
      cane: cyl(0.92, 0.68, 86, 8),
      caneCrook: new T.TorusGeometry(2.6, 0.88, 6, 12, Math.PI),
      mic: new T.SphereGeometry(2.85, 10, 8),
      micStick: cyl(1.15, 1.55, 15.5, 10),
      torch: latheLocal([[0, -13], [2.1, -13], [1.9, -10], [1.55, 10], [2.2, 13.5], [0, 13.5]], 10),
      flame: latheLocal([[0, 0], [3.2, 0.2], [3.65, 2.1], [2.5, 4.3], [1.2, 5.8], [0, 8.4]], 9).rotateZ(-0.14),
      book: bevelBox(T, 13.8, 18.6, 3.4, 0.35),
      baton: cyl(0.32, 0.58, 30, 6),
      shaker: latheLocal([[0, -7.5], [2.85, -7.5], [3.55, 2.2], [3.4, 3.2], [2.45, 6.2], [1.85, 6.6], [1.85, 8.2], [0, 8.2]], 12),
      lanternGlass: latheLocal([[0, -5.8], [3.8, -5.8], [4.9, -1.5], [4.9, 2.5], [3.6, 5.8], [0, 5.8]], 8),
      lanternRoof: cyl(1.2, 5.6, 3.4, 8),
      lanternBase: cyl(4.4, 4.0, 1.4, 8),
      lanternBail: new T.TorusGeometry(3.8, 0.36, 5, 12, Math.PI),
      cigar: cyl(0.82, 0.86, 10.5, 8),
      flute: cyl(0.88, 0.88, 52, 8),
      tablet: bevelBox(T, 15.2, 21.0, 1.15, 0.78),
      tabletScreen: new T.PlaneGeometry(13.2, 18.2),
      radio: bevelBox(T, 5.0, 13.2, 3.4, 0.42),
      antenna: cyl(0.35, 0.45, 11, 5),
      ski: sculpt(shape([[-2.35, -82], [2.35, -82], [3.45, -58], [3.46, 20], [4.0, 58],
        [3.7, 75], [2.4, 82], [-2.4, 82], [-3.7, 75], [-4.0, 58], [-3.46, 20], [-3.45, -58]], 1.4),
        (x, y, z) => [x, y, z + Math.pow(Math.max(0, y - 56) / 26, 2) * 4.5]),
      pole: cyl(0.58, 0.48, 108, 7),
      tambourine: new T.TorusGeometry(9.5, 1.65, 6, 18),
      tambHead: cyl(9.2, 9.2, 0.35, 18),
      map: panel(T, 3, 12, (v, u) => [14.5 * u, 10.5 - 21 * v, 0.42 * Math.cos(u * 12)]),
      magRing: latheLocal([[4.35, -0.31], [4.55, -0.60], [5.18, -0.60], [5.56, -0.41], [5.66, -0.20],
        [5.66, 0.20], [5.56, 0.41], [5.18, 0.60], [4.55, 0.60], [4.35, 0.31], [4.35, -0.31]], 24).rotateX(Math.PI / 2),
      magLens: latheLocal([[0, -0.43], [1.7, -0.40], [3.2, -0.31], [4.13, -0.22], [4.57, -0.15],
        [4.57, 0.15], [4.13, 0.22], [3.2, 0.31], [1.7, 0.40], [0, 0.43]], 24).rotateX(Math.PI / 2),
      magGrip: latheLocal([[0, -4.61], [0.61, -4.61], [0.84, -4.43], [0.92, -4.16], [0.81, -3.58],
        [0.96, -2.18], [0.98, 0.41], [0.84, 2.32], [0.74, 3.15], [0.78, 4.01], [0.64, 4.31], [0, 4.31]], 12),
      magCollar: latheLocal([[0, -0.9], [0.83, -0.9], [1.06, -0.77], [1.06, -0.46], [0.92, -0.32], [0.92, 0.37],
        [1.10, 0.49], [1.10, 0.74], [0.91, 0.87], [0, 0.87]], 14),
      gavel: latheLocal([[0, -5.2], [2.85, -5.2], [2.9, -4.5], [2.1, -3.3], [1.82, 0],
        [2.1, 3.3], [2.9, 4.5], [2.85, 5.2], [0, 5.2]], 12),
      whistle: bevelBox(T, 2.2, 2.1, 4.8, 0.42),
      skewer: cyl(0.28, 0.28, 24, 5),
      skewerBite: new T.IcosahedronGeometry(1.58, 0),
      scroll: cyl(2.1, 2.1, 19, 10),
    });
    return G;
  }

  // Shared 2-bone analytical IK helper for instruments & two-handed actions
  function solveHandIK(T, B, side, refNode, localTarget, axisVec, normalVec, elbowVec, weight, fingerOffset) {
    const sign = side === 'Left' ? 1 : -1;
    const arm = B[side + 'Arm'], fore = B[side + 'ForeArm'], hand = B[side + 'Hand'];
    if (!arm || !fore || !hand) return;
    arm.parent.updateWorldMatrix(true, false);
    const toShoulder = new T.Matrix4().copy(arm.parent.matrixWorld).invert().multiply(refNode.matrixWorld);
    const tip = localTarget.clone().applyMatrix4(toShoulder);
    const x = axisVec.clone().transformDirection(toShoulder).normalize();
    const normal = normalVec.clone().transformDirection(toShoulder);
    const z = new T.Vector3().crossVectors(x, normal).normalize();
    const y = new T.Vector3().crossVectors(z, x).normalize();
    const handRot = new T.Quaternion().setFromRotationMatrix(new T.Matrix4().makeBasis(x, y, z));
    const grip = (fingerOffset || new T.Vector3(sign * 10.5, -2.1, -0.4)).clone().applyQuaternion(handRot);
    const wrist = tip.sub(grip);
    const l1 = fore.position.length(), l2 = hand.position.length();
    const line = wrist.clone().sub(arm.position), reach = Math.min(line.length(), l1 + l2 - 0.25);
    if (reach < 1e-3) return;
    line.normalize();
    const plane = elbowVec.clone().applyMatrix4(toShoulder).sub(arm.position);
    plane.addScaledVector(line, -plane.dot(line));
    if (plane.lengthSq() < 1e-5) plane.set(0, -1, 0);
    plane.normalize();
    const along = (l1 * l1 + reach * reach - l2 * l2) / (2 * reach);
    const elbow = line.clone().multiplyScalar(along)
      .addScaledVector(plane, Math.sqrt(Math.max(0, l1 * l1 - along * along)));
    const first = new T.Quaternion().setFromUnitVectors(fore.position.clone().normalize(), elbow.clone().normalize());
    const foreDir = line.multiplyScalar(reach).sub(elbow).applyQuaternion(first.clone().invert()).normalize();
    const second = new T.Quaternion().setFromUnitVectors(hand.position.clone().normalize(), foreDir);
    const wristLocal = first.clone().multiply(second).invert().multiply(handRot);
    arm.quaternion.slerp(first, weight);
    fore.quaternion.slerp(second, weight);
    hand.quaternion.slerp(wristLocal, weight);
  }

  // Oud com tampo perfurado, caixa em aduelas e seis ordens de cordas.
  function buildOud(T, B, m, mat) {
    const g = new T.Group();
    g.name = 'Oud com caixa abaulada';
    g.position.set(-10.5, -21, 26.2);
    g.rotation.set(0.08, -0.08, -1.22);
    B.Spine2.add(g);
    const body = mat(0x915d3e, { roughness: 0.48, emissive: 0x72503b, emissiveIntensity: 0.35 });
    const stave = mat(0x8e5939, { roughness: 0.47, vertexColors: true, emissive: 0x62504b, emissiveIntensity: 0.28 });
    const edge = mat(0x63443b, { roughness: 0.59 });
    const spruce = mat(0xc19366, { roughness: 0.56, emissive: 0x816344, emissiveIntensity: 0.28 });
    const bone = mat(0xdac59b, { roughness: 0.65, emissive: 0x847355, emissiveIntensity: 0.22 });
    const wire = mat(0xbda984, { metalness: 0.19, roughness: 0.55, emissive: 0x887257, emissiveIntensity: 0.27 });
    const add = (name, geometry, material, x = 0, y = 0, z = 0, parent = g) => {
      const item = m(geometry, material, x, y, z, parent);
      item.name = name;
      item.userData.rigid = true;
      return item;
    };
    const prof = [[-25, 0, 0.14], [-24, 5.7, 3.4], [-22, 10.3, 6.3], [-18, 14.6, 10.3],
      [-13, 17.1, 13.8], [-7, 17.6, 15.2], [-1, 16.2, 14.2], [5, 13.0, 11.6],
      [10, 9.0, 8.0], [14, 5.7, 4.6], [17, 3.55, 2.35], [18.2, 2.5, 1.00], [18.45, 0, 0.12]];
    const curve = new T.CatmullRomCurve3(prof.map(([y, r, d]) => new T.Vector3(y, r, d)));
    const rows = 30, staves = 15, side = staves * 3, samples = curve.getSpacedPoints(rows);
    const positions = [], indices = [], colors = [], tint = new T.Color();
    const ribs = [0xb18b69, 0xcf9b76, 0x9b7359];
    for (let j = 0; j <= rows; j++) {
      const { x: y, y: r, z: depth } = samples[j];
      for (let i = 0; i <= side; i++) {
        const a = Math.PI * i / side;
        positions.push(r * Math.cos(a), y, -Math.max(0.1, depth) * Math.sin(a) - 0.24);
        const shade = i % 3 === 0 && i > 0 && i < side ? 0x6e4c3d : ribs[Math.floor(i / 3) % 3];
        tint.setHex(shade).toArray(colors, (j * (side + 1) + i) * 3);
        if (j === rows || i === side) continue;
        const k = j * (side + 1) + i;
        indices.push(k, k + 1, k + side + 1, k + 1, k + side + 2, k + side + 1);
      }
    }
    const back = new T.BufferGeometry();
    back.setAttribute('position', new T.Float32BufferAttribute(positions, 3));
    back.setAttribute('color', new T.Float32BufferAttribute(colors, 3));
    back.setIndex(indices); back.computeVertexNormals();
    add('Caixa abaulada com quinze aduelas de madeira', back, stave);
    const outline = samples.map(v => [v.y, v.x]);
    const face = new T.Shape([...outline, ...outline.slice(1, -1).reverse().map(([x, y]) => [-x, y])]
      .map(([x, y]) => new T.Vector2(x, y)));
    const opening = [{ x: 0, y: 1.6, r: 4.17 }, { x: -6.2, y: 7.4, r: 1.72 }, { x: 6.2, y: 7.4, r: 1.72 }];
    for (const { x, y, r } of opening) {
      const hole = new T.Path();
      hole.absarc(x, y, r, 0, 2 * Math.PI, true); face.holes.push(hole);
    }
    add('Tampo de madeira com três aberturas',
      new T.ExtrudeGeometry(face, { depth: 0.58, bevelEnabled: false, curveSegments: 16 }), spruce, 0, 0, -0.24);
    const belt = new T.CatmullRomCurve3(outline.concat(outline.slice(1, -1).reverse().map(([x, y]) => [-x, y]))
      .map(([x, y]) => new T.Vector3(x, y, 0.075)), true);
    add('Contorno escuro embutido no tampo', new T.TubeGeometry(belt, 70, 0.21, 5, true), edge);
    for (const [i, { x, y, r }] of opening.entries()) {
      const grille = new T.Shape();
      grille.absarc(0, 0, r + 0.56, 0, Math.PI * 2, false);
      const cut = new T.Path(); cut.absarc(0, 0, r - 0.24, 0, Math.PI * 2, true); grille.holes.push(cut);
      const rosette = add('Moldura vazada da roseta ' + (i + 1), new T.ShapeGeometry(grille, 29), edge, x, y, 0.48);
      add('Anel incrustado da roseta', new T.TorusGeometry(r + 0.235, 0.105, 5, 29), bone, 0, 0, 0.045, rosette);
      const spokes = i ? 8 : 12;
      const weave = new T.Shape();
      const dots = Array.from({ length: spokes * 4 }, (_, j) => {
        const a = j * Math.PI / (spokes * 2), f = j % 4 === 0 ? 1 : j % 2 ? 0.62 : 0.40;
        return new T.Vector2(Math.cos(a) * (r - 0.14) * f, Math.sin(a) * (r - 0.14) * f);
      });
      weave.moveTo(dots[0].x, dots[0].y);
      dots.slice(1).forEach(v => weave.lineTo(v.x, v.y)); weave.closePath();
      const center = new T.Path(); center.absarc(0, 0, r * 0.23, 0, Math.PI * 2, true); weave.holes.push(center);
      add('Roseta vazada em estrela', new T.ShapeGeometry(weave, 17), bone, 0, 0, -0.32, rosette);
    }
    add('Bloco da ponte de cordas', bevelBox(T, 12.2, 2.0, 1.22, 0.26), edge, 0, -16.8, 0.60);
    add('Topo polido da ponte', bevelBox(T, 10.87, 0.44, 0.39, 0.10), bone, 0, -16.75, 1.20);
    add('Braço curto sem trastes', bevelBox(T, 5.55, 23.8, 3.30, 0.66), body, 0, 22.3, -1.38);
    add('Espelho escuro do braço', bevelBox(T, 5.34, 23.6, 0.48, 0.21), edge, 0, 22.1, 0.33);
    add('Pestana de marfim', bevelBox(T, 5.70, 0.75, 0.58, 0.17), bone, 0, 34.4, 0.54);
    const pegbox = new T.Group();
    pegbox.name = 'Cravelhal inclinado';
    pegbox.position.set(0, 34.35, -0.18); pegbox.rotation.x = -0.72; g.add(pegbox);
    add('Dorso do cravelhal', bevelBox(T, 4.9, 14.9, 0.96, 0.41), body, 0, 6.9, -1.64, pegbox);
    for (const x of [-1.98, 1.98]) add('Parede lateral do cravelhal',
      bevelBox(T, 1.05, 14.6, 1.93, 0.35), body, x, 6.9, -0.65, pegbox);
    add('Arremate do cravelhal', bevelBox(T, 5.2, 1.24, 1.84, 0.31), edge, 0, 14.2, -0.62, pegbox);
    const runs = [];
    for (let i = 0; i < 11; i++) {
      const s = i % 2 ? 1 : -1, y = 1.34 + Math.floor(i / 2) * 2.21;
      const shaft = new T.CylinderGeometry(0.23, 0.31, 2.3, 8).rotateZ(Math.PI / 2);
      add('Eixo da cravelha ' + (i + 1), shaft, edge, s * 2.08, y, -0.55, pegbox);
      add('Cabeça da cravelha ' + (i + 1), new T.SphereGeometry(0.64, 8, 5).scale(0.58, 1.26, 1),
        body, s * 3.15, y, -0.55, pegbox);
      const x = (i - 5) * 0.81, xx = x * 0.43;
      runs.push([i, x, xx]);
    }
    for (const [i, x, xx] of runs) {
      add('Corda vibrante do oud ' + (i + 1), rodBetween(T, [x, -16.76, 1.45], [xx, 34.4, 1.03], i < 4 ? 0.086 : 0.073), wire);
      const tail = pegbox.localToWorld(new T.Vector3((i % 2 ? 1 : -1) * 1.42, 1.34 + Math.floor(i / 2) * 2.21, -0.18));
      const end = g.worldToLocal(tail).toArray();
      add('Trecho da corda no cravelhal', rodBetween(T, [xx, 34.35, 1.02], end, 0.060), wire);
    }
    const pluck = new T.Object3D(); pluck.name = 'Ponto de toque das cordas do oud'; g.add(pluck);
    const fret = new T.Object3D(); fret.name = 'Ponto de contato no braço do oud'; g.add(fret);
    g.userData.contacts = { pluck, fret };
    return g;
  }

  function poseOud(T, B, oud, t, weight) {
    const { pluck, fret } = oud.userData.contacts;
    pluck.position.set(0.7 + 3.5 * Math.sin(t * 11.1) + 1.1 * Math.sin(t * 17.4), -5.25,
      1.42 + 1.00 * Math.sin(t * 11.1) ** 2);
    fret.position.set(0.24, 28.6 + 2.15 * Math.sin(t * 2.6) + 0.43 * Math.sin(t * 6.2), 1.12);
    oud.updateWorldMatrix(true, false);
    solveHandIK(T, B, 'Left', oud, fret.position, new T.Vector3(-1.66, 2.71, -0.59), new T.Vector3(0, 0, 1),
      new T.Vector3(22, 23, -4), weight, new T.Vector3(13.7, -2.75, -0.86));
    solveHandIK(T, B, 'Right', oud, pluck.position, new T.Vector3(-3, -0.56, 0.65), new T.Vector3(0, 0, 1),
      new T.Vector3(-29, -16, 5), weight, new T.Vector3(-13.7, -2.75, -0.86));
  }

  function buildCavaco(T, B, m, mat) {
    const g = new T.Group();
    g.name = 'Cavaquinho com roseta';
    g.position.set(-4.5, -9.5, 15.5);
    g.rotation.set(0.12, -0.18, -1.18);
    B.Spine2.add(g);
    const cedar = mat(0xb8743a, { roughness: 0.44 });
    const backWood = mat(0x6e3d20, { roughness: 0.50 });
    const ebony = mat(0x1f1916, { roughness: 0.55 });
    const bone = mat(0xede2c8, { roughness: 0.6 });
    const silver = mat(0xcfd4dc, { metalness: 0.78, roughness: 0.28 });
    const add = (geo, material, x = 0, y = 0, z = 0, parent = g) => {
      const it = m(geo, material, x, y, z, parent);
      it.userData.rigid = true;
      return it;
    };
    add(G.cavacoBody, cedar, 0, 0, 0);
    add(G.unitCyl12, ebony, 0, 2.2, 1.92).scale.set(2.35, 0.18, 2.35);
    add(G.unitTorus12, bone, 0, 2.2, 1.98).scale.set(2.7, 2.7, 0.6);
    add(G.violinNeck, backWood, 0, 17.2, 0.35);
    add(G.unitBox, ebony, 0, 16.5, 1.25).scale.set(1.65, 16.5, 0.32);
    add(G.unitBox, bone, 0, -5.8, 2.05).scale.set(5.2, 0.85, 0.55);
    add(G.unitBox, backWood, 0, 27.6, 0.15).scale.set(2.6, 5.4, 0.9);
    for (let i = 0; i < 4; i++) {
      const x = (i - 1.5) * 0.42;
      add(G.unitBox, silver, x, 9.5, 2.22).scale.set(0.08, 30.5, 0.08);
      const sx = i < 2 ? -1.8 : 1.8, py = 26.2 + (i % 2) * 2.4;
      add(G.unitSphere8, silver, sx, py, 0.15).scale.set(0.55, 0.38, 0.38);
    }
    return g;
  }

  function poseCavaco(T, B, cavaco, t, weight) {
    cavaco.updateWorldMatrix(true, false);
    const strum = Math.sin(t * 13.5) * 2.6 + Math.sin(t * 27.0) * 0.7;
    const fret = 15.5 + Math.sin(t * 2.2) * 2.2;
    solveHandIK(T, B, 'Left', cavaco, new T.Vector3(0.2, fret, 1.5),
      new T.Vector3(-1.4, 2.2, -0.5), new T.Vector3(0, 0, 1), new T.Vector3(18, 18, -6), weight);
    solveHandIK(T, B, 'Right', cavaco, new T.Vector3(strum, 1.8, 2.8),
      new T.Vector3(-2.6, -0.5, 0.6), new T.Vector3(0, 0, 1), new T.Vector3(-24, -14, 6), weight);
  }

  function buildViolinMounted(T, B, m, mat) {
    const g = new T.Group();
    g.name = 'Violino apoiado';
    // Tucked on left collarbone: +Y neck forward-left, +Z strings facing up-right
    g.position.set(5.4, 13.6, 8.8);
    const yAxis = new T.Vector3(0.46, -0.08, 0.88).normalize();
    const zAxis = new T.Vector3(-0.30, 0.94, 0.16).normalize();
    const xAxis = new T.Vector3().crossVectors(yAxis, zAxis).normalize();
    zAxis.crossVectors(xAxis, yAxis).normalize();
    g.quaternion.setFromRotationMatrix(new T.Matrix4().makeBasis(xAxis, yAxis, zAxis));
    B.Spine2.add(g);
    const spruce = mat(0xa6582c, { roughness: 0.38 });
    const ebony = mat(0x18161a, { roughness: 0.42 });
    const maple = mat(0xd8ba92, { roughness: 0.55 });
    const silver = mat(0xd2d7df, { metalness: 0.8, roughness: 0.25 });
    const add = (geo, material, x = 0, y = 0, z = 0) => {
      const it = m(geo, material, x, y, z, g);
      it.userData.rigid = true;
      return it;
    };
    add(G.violin, spruce, 0, 0, 0);
    add(G.violinNeck, maple, 0, 17.0, 0.6);
    add(G.unitBox, ebony, 0, 14.5, 1.65).scale.set(1.55, 16.0, 0.35);
    add(G.violinScroll, maple, 0, 26.2, 0.55).rotation.y = Math.PI / 2;
    add(G.unitBox, maple, 0, -2.0, 2.15).scale.set(3.8, 0.7, 0.95);
    add(G.unitBox, ebony, 0, -7.2, 2.05).scale.set(1.8, 5.6, 0.45);
    add(G.unitSphere8, ebony, -2.6, -8.6, 2.1).scale.set(2.2, 1.8, 0.55);
    for (const x of [-0.6, -0.2, 0.2, 0.6]) add(G.unitBox, silver, x, 7.2, 2.42).scale.set(0.08, 26.5, 0.08);
    // Bow in RightHand (+Z thumb axis extends across strings)
    const bowG = new T.Group();
    bowG.name = 'Arco do violino';
    bowG.position.set(-6.2, -1.6, 0.8);
    B.RightHand.add(bowG);
    const stick = m(G.bowStick, spruce, 0, 0, 20, bowG);
    stick.rotation.x = Math.PI / 2; stick.userData.rigid = true;
    const hair = m(G.bowHair, mat(0xf5efe2, { roughness: 0.75 }), 0, -0.75, 21, bowG);
    hair.rotation.x = Math.PI / 2; hair.userData.rigid = true;
    const frog = m(G.unitBox, ebony, 0, -0.45, -1.5, bowG);
    frog.scale.set(0.65, 1.2, 3.2); frog.userData.rigid = true;
    g.userData.bow = bowG;
    return g;
  }

  function poseViolin(T, B, violin, t, weight) {
    violin.updateWorldMatrix(true, false);
    const vibrato = Math.sin(t * 7.5) * 0.55;
    const stroke = Math.sin(t * 3.4) * 7.5;
    solveHandIK(T, B, 'Left', violin, new T.Vector3(0.4, 16.5 + vibrato, 1.4),
      new T.Vector3(-0.5, 2.2, -1.0), new T.Vector3(0, 0, 1), new T.Vector3(14, -14, -10), weight);
    // Right hand holds frog at -X so +Z bow hair glides perpendicularly across strings at (0, -0.5, 3.1)
    solveHandIK(T, B, 'Right', violin, new T.Vector3(-18.5 - stroke, -0.5, 3.4),
      new T.Vector3(-0.18, 0.25, 1.0), new T.Vector3(0, -1, 0), new T.Vector3(-26, -12, -8), weight);
  }

  function buildAccordion(T, B, m, mat) {
    const g = new T.Group();
    g.name = 'Acordeão com fole';
    g.position.set(0, -1.5, 14.8);
    B.Spine2.add(g);
    const red = mat(0x9e1b24, { roughness: 0.36, metalness: 0.12 });
    const ivory = mat(0xf4eee0, { roughness: 0.35 });
    const bellowsMat = mat(0x282428, { roughness: 0.78 });
    const silver = mat(0xd4d9e2, { metalness: 0.82, roughness: 0.25 });
    const ebony = mat(0x16161a, { roughness: 0.35 });
    const bellows = m(G.accBellows, bellowsMat, 0, 0, 0, g);
    bellows.name = 'Fole sanfonado';
    const treble = m(G.accTreble, red, -9.2, 0, 0.6, g);
    treble.name = 'Caixa do teclado do acordeão';
    m(G.accKeys, ivory, -2.1, 0, 2.2, treble);
    for (let i = -4; i <= 4; i++) if (i % 2) m(G.unitBox, ebony, -2.55, i * 1.4, 2.85, treble).scale.set(0.55, 0.55, 1.35);
    m(G.unitBox, silver, 0.6, 0, 6.2, treble).scale.set(2.8, 15.2, 0.35);
    const bass = m(G.accBass, red, 9.0, 0, 0.4, g);
    bass.name = 'Caixa dos baixos do acordeão';
    for (let r = -2; r <= 2; r++) for (let c = 0; c < 2; c++) {
      m(G.unitSphere8, ivory, 1.95 + c * 0.5, r * 2.3, 2.2 + c * 1.2, bass).scale.setScalar(0.45);
    }
    g.userData.parts = { bellows, treble, bass };
    return g;
  }

  function poseAccordion(T, B, acc, t, weight) {
    const breath = Math.sin(t * 2.8);
    const { bellows, treble, bass } = acc.userData.parts;
    bellows.scale.x = 1 + breath * 0.22;
    treble.position.x = -9.2 - breath * 1.65;
    bass.position.x = 9.0 + breath * 1.65;
    bass.rotation.y = -breath * 0.14;
    acc.updateWorldMatrix(true, false);
    solveHandIK(T, B, 'Right', acc, new T.Vector3(treble.position.x - 2.4, Math.sin(t * 6.4) * 3.2, 3.2),
      new T.Vector3(0.4, 2.2, -1.2), new T.Vector3(-1, 0, 0.5), new T.Vector3(-28, -6, 10), weight);
    solveHandIK(T, B, 'Left', acc, new T.Vector3(bass.position.x + 2.2, Math.cos(t * 4.2) * 1.8, 2.6),
      new T.Vector3(-0.4, 2.2, -1.2), new T.Vector3(1, 0, 0.5), new T.Vector3(28, -6, 10), weight);
  }

  function poseSax(T, B, sax, t, weight) {
    sax.updateWorldMatrix(true, false);
    const sway = Math.sin(t * 2.1);
    solveHandIK(T, B, 'Left', sax, new T.Vector3(1.5, 6.5 + sway * 0.6, 1.8),
      new T.Vector3(-1.2, 1.8, -1.2), new T.Vector3(1, 0, 0.6), new T.Vector3(24, -8, 12), weight);
    solveHandIK(T, B, 'Right', sax, new T.Vector3(-1.4, -5.5 - sway * 0.6, 2.4),
      new T.Vector3(-1.8, 1.2, -1.0), new T.Vector3(-1, 0, 0.6), new T.Vector3(-25, -12, 10), weight);
  }

  function hand(T, kind, B, side, m, mat, glow, o, bag) {
    if (kind === 'oud') return buildOud(T, B, m, mat);
    if (kind === 'cavaco') return buildCavaco(T, B, m, mat);
    if (kind === 'violin' && side === 'R') return buildViolinMounted(T, B, m, mat);
    if (kind === 'accordion') return buildAccordion(T, B, m, mat);
    const parent = side === 'R' ? B.RightHand : B.LeftHand;
    const sX = side === 'R' ? -1 : 1;
    const g = new T.Group();
    g.name = 'Item ' + kind;
    // Gripped center inside the palm/fingers of B.RightHand (-X) or B.LeftHand (+X)
    g.position.set(sX * 6.2, -1.6, 0.6);
    parent.add(g);
    const dark = mat(0x16161a, { roughness: 0.35, metalness: 0.3 });
    const wood = mat(0x65412a, { roughness: 0.58 });
    const brass = mat(0xd9a441, { metalness: 0.82, roughness: 0.28 });
    const silver = mat(0xcfd4dc, { metalness: 0.78, roughness: 0.25 });
    const paper = mat(0xeee2c6, { roughness: 0.88 });
    const optic = mat(0x223b4a, { metalness: 0.6, roughness: 0.14 });
    const c = o.propColor || 0xc8322f;
    const part = (geo, material, x = 0, y = 0, z = 0, node = g) => m(geo, material, x, y, z, node);
    const box = (w, h, d, material, x = 0, y = 0, z = 0, node = g) => {
      const it = part(G.unitBox, material, x, y, z, node);
      it.scale.set(w, h, d);
      return it;
    };
    const tube = (r, height, material, x = 0, y = 0, z = 0, node = g) => {
      const it = part(G.unitCyl8, material, x, y, z, node);
      it.scale.set(r, height, r);
      return it;
    };
    const ring = (radius, material, x = 0, y = 0, z = 0, node = g) => {
      const it = part(G.unitTorus12, material, x, y, z, node);
      it.scale.setScalar(radius);
      return it;
    };
    const sphere = (radius, material, x = 0, y = 0, z = 0, node = g) => {
      const it = part(G.unitSphere8, material, x, y, z, node);
      it.scale.setScalar(radius);
      return it;
    };

    // Helper: orient a +Y-built tool so its top points out the thumb side (+Z) of the fist!
    const thumbAxis = (tiltX = 0) => {
      const holder = new T.Group();
      holder.rotation.set(Math.PI / 2, 0, -sX * tiltX);
      g.add(holder);
      return holder;
    };

    switch (kind) {
      case 'tray': {
        // World-level silver tray kept upright by animChar (zero sideways shield bug!)
        g.position.set(sX * 8.2, -1.8, 2.2);
        const tray = part(G.tray, silver, 0, 1.2, 0);
        part(G.trayRim, silver, 0, 1.65, 0);
        const glass = mat(0xf2c14e, { emissive: 0xf2c14e, emissiveIntensity: 0.18, roughness: 0.22 });
        const stemGlass = mat(0xdcebf7, { roughness: 0.16, metalness: 0.15 });
        for (let i = 0; i < 4; i++) {
          const a = i * Math.PI * 0.5 + 0.4;
          part(G.trayGlass, i % 2 ? glass : stemGlass, Math.cos(a) * 7.2, 1.65, Math.sin(a) * 7.2);
        }
        tray.name = 'Bandeja nivelada';
        if (bag) bag.upright.push({ node: g, hand: parent, mode: 'level' });
        break;
      }
      case 'lantern': {
        g.position.set(sX * 6.8, -1.5, 2.2);
        const color = o.propColor || 0xffb050;
        const bail = part(G.lanternBail, brass, 0, -3.8, 0);
        bail.rotation.z = 0;
        part(G.lanternRoof, dark, 0, -6.2, 0);
        part(G.lanternGlass, glow(color, 1.48), 0, -12.2, 0);
        part(G.lanternBase, dark, 0, -18.2, 0);
        for (let i = 0; i < 4; i++) {
          const a = i * Math.PI * 0.5 + Math.PI * 0.25;
          box(0.48, 11.6, 0.48, brass, Math.cos(a) * 4.2, -12.2, Math.sin(a) * 4.2);
        }
        if (bag) bag.upright.push({ node: g, hand: parent, mode: 'hang' });
        break;
      }
      case 'cane': {
        g.position.set(sX * 6.4, -1.4, 1.8);
        part(G.cane, dark, 0, -43.5, 0);
        const crook = part(G.caneCrook, brass, -2.6, 0.2, 0);
        crook.rotation.y = 0;
        tube(0.96, 2.8, brass, 0, -85.5, 0);
        ring(1.05, brass, 0, -3.2, 0).rotation.x = Math.PI / 2;
        if (bag) bag.upright.push({ node: g, hand: parent, mode: 'cane' });
        break;
      }
      case 'umbrella': {
        g.position.set(sX * 6.4, -1.4, 1.6);
        part(G.umbPole, wood, 0, 36, 0);
        part(G.umbHandle, brass, 2.4, -7.2, 0).rotation.z = Math.PI;
        const fabric = part(G.umbTop, mat(c, { side: T.DoubleSide, roughness: 0.72 }), 0, 76, 0);
        for (let i = 0; i < 8; i++) {
          const a = i * Math.PI / 4;
          const bar = box(0.55, 52.5, 0.55, dark, Math.cos(a) * 25, -2.4, Math.sin(a) * 25, fabric);
          bar.quaternion.setFromUnitVectors(new T.Vector3(0, 1, 0),
            new T.Vector3(Math.cos(a) * 51, -12.5, Math.sin(a) * 51).normalize());
        }
        tube(0.95, 4.5, brass, 0, 86, 0);
        if (bag) bag.upright.push({ node: g, hand: parent, mode: 'umbrella' });
        break;
      }
      case 'pole': {
        g.position.set(sX * 6.4, -1.5, 1.5);
        part(G.pole, silver, 0, -36, 0);
        tube(1.05, 9.5, dark, 0, 14, 0);
        ring(2.7, dark, 0, -84, 0).rotation.x = Math.PI / 2;
        if (bag) bag.upright.push({ node: g, hand: parent, mode: 'cane' });
        break;
      }
      case 'oar': {
        g.position.set(sX * 6.2, -1.5, 1.6);
        const h = new T.Group(); h.rotation.set(0.18, 0, sX * 0.20); g.add(h);
        part(G.oarShaft, wood, 0, 46, 0, h);
        part(G.oarBlade, wood, 0, -70, 0, h);
        tube(1.5, 16, dark, 0, 148, 0, h);
        box(7.8, 2.8, 1.6, brass, 0, -91, 0, h);
        if (bag) bag.upright.push({ node: g, hand: parent, mode: 'cane' });
        break;
      }
      case 'broom': {
        G.broom ||= MIRA_VASSOURA(T).map(({ name, geometry, color, roughness }) =>
          ({ name, geometry: geometry.clone().scale(100, 100, 100).translate(0, -88, 0), color, roughness }));
        g.position.set(sX * 6.2, -1.5, 1.6);
        const h = new T.Group(); h.rotation.set(0.22, 0, sX * 0.28); g.add(h);
        for (const { name, geometry, color, roughness } of G.broom)
          part(geometry, mat(color, { roughness }), 0, 0, 0, h).name = name;
        if (bag) bag.upright.push({ node: g, hand: parent, mode: 'cane' });
        break;
      }
      case 'teapot': {
        g.position.set(sX * 6.8, -1.8, 2.2);
        part(G.teapot, silver, 0, -4.5, 0);
        part(G.spout, silver, 0, -4.5, 0);
        ring(3.2, wood, -6.2, -3.8, 0);
        tube(3.2, 1.2, silver, 0, 1.4, 0);
        sphere(1.05, brass, 0, 2.6, 0);
        if (bag) bag.upright.push({ node: g, hand: parent, mode: 'hang' });
        break;
      }
      case 'camera': {
        const h = thumbAxis(0);
        const body = part(G.camBody, dark, 0, 2.2, 3.2, h);
        part(G.camGrip, dark, sX * -4.6, -0.1, 0.6, body);
        part(G.camPrism, dark, 0, 4.4, -0.2, body);
        part(G.camLens, dark, 0, -0.2, 5.4, body).rotation.x = Math.PI / 2;
        ring(3.05, silver, 0, -0.2, 8.7, body);
        tube(2.6, 0.45, optic, 0, -0.2, 8.65, body).rotation.x = Math.PI / 2;
        box(3.0, 1.5, 0.35, optic, 3.4, 2.2, -2.75, body);
        tube(0.95, 0.85, brass, -3.8, 4.1, 0.8, body);
        break;
      }
      case 'binoculars': {
        const h = thumbAxis(0);
        for (const s of [-1, 1]) {
          part(G.binoc, dark, s * 3.0, 1.8, 4.2, h).rotation.x = Math.PI / 2;
          ring(2.65, brass, s * 3.0, 1.8, 9.2, h);
          tube(2.3, 0.45, optic, s * 3.0, 1.8, 9.25, h).rotation.x = Math.PI / 2;
        }
        box(3.4, 2.1, 3.2, dark, 0, 1.8, 3.5, h);
        break;
      }
      case 'fan': {
        const h = thumbAxis(0.25);
        const blade = part(G.fan, mat(c, { side: T.DoubleSide, roughness: 0.62 }), 0, 2.5, 1.2, h);
        blade.rotation.z = -Math.PI * 0.42;
        for (let i = 0; i <= 7; i++) {
          const a = 0.08 + i * Math.PI * 0.84 / 7;
          const rib = box(0.34, 14.8, 0.26, wood, Math.cos(a) * 7.4, Math.sin(a) * 7.4, 0.16, blade);
          rib.rotation.z = a - Math.PI / 2;
        }
        sphere(0.72, brass, 0, 0, 0.35, blade);
        break;
      }
      case 'bouquet': {
        const h = thumbAxis(0.18);
        part(G.stem, mat(0x356842), 0, 2.0, 0.5, h);
        part(G.wrap, paper, 0, 7.8, 0.5, h);
        ring(2.35, mat(c), 0, 3.8, 0.5, h).rotation.x = Math.PI / 2;
        for (let i = 0; i < 7; i++) {
          const a = i * 0.9, r = i === 0 ? 0 : 3.8;
          const x = Math.cos(a) * r, y = 14.5 + (i % 3) * 1.4, z = 0.5 + Math.sin(a) * r;
          part(G.bloom, mat(i % 2 ? 0xfff3ea : c), x, y, z, h);
          sphere(0.72, brass, x, y + 1.1, z, h);
        }
        break;
      }
      case 'clipboard': {
        const h = thumbAxis(0.35);
        const board = part(G.board, wood, sX * -3.5, 6.5, -2.5, h);
        board.rotation.set(-0.55, sX * 0.35, 0);
        box(13.2, 18.0, 0.22, paper, 0, -0.5, 0.68, board);
        box(5.8, 1.6, 0.78, silver, 0, 8.3, 0.88, board);
        for (let i = 0; i < 4; i++) box(i === 3 ? 6.0 : 9.4, 0.24, 0.1, dark, -0.6, 4.2 - i * 2.9, 0.84, board);
        break;
      }
      case 'tablet': {
        const h = thumbAxis(0.35);
        const tablet = part(G.tablet, dark, sX * -3.2, 6.2, -2.2, h);
        tablet.rotation.set(-0.58, sX * 0.32, 0);
        part(G.tabletScreen, glow(0x7ca6d0, 1.05), 0, 0, 0.64, tablet);
        box(10.8, 1.8, 0.1, mat(0x325368), 0, 7.1, 0.7, tablet);
        for (const y of [-2.2, 0.4, 3.0]) box(7.4, 0.32, 0.1, paper, -0.8, y, 0.72, tablet);
        sphere(0.36, silver, 0, -9.6, 0.65, tablet);
        break;
      }
      case 'book': {
        const h = thumbAxis(0.32);
        const pages = part(G.book, paper, sX * -2.8, 5.5, -1.6, h);
        pages.rotation.set(-0.48, sX * 0.28, 0);
        const cover = mat(c, { roughness: 0.62 });
        for (const z of [-1.72, 1.72]) box(14.4, 19.2, 0.48, cover, 0, 0, z, pages);
        box(0.85, 19.2, 3.85, cover, -6.95, 0, 0, pages);
        box(7.6, 0.42, 0.15, brass, 0.8, 4.4, 2.02, pages);
        break;
      }
      case 'scroll': {
        const h = thumbAxis(0.1);
        part(G.scroll, paper, 0, 2.0, 0.5, h);
        for (const y of [-9.6, 9.6]) tube(2.35, 0.65, wood, 0, y, 0.5, h);
        tube(2.25, 1.2, mat(c), 0, 0, 0.5, h);
        break;
      }
      case 'mic': {
        const h = thumbAxis(0.15);
        part(G.micStick, dark, 0, 2.5, 0, h);
        part(G.mic, silver, 0, 11.2, 0, h);
        ring(2.85, dark, 0, 11.0, 0, h).rotation.x = Math.PI / 2;
        tube(0.85, 2.0, brass, 0, -5.8, 0, h);
        break;
      }
      case 'torch': {
        const h = thumbAxis(0.12);
        part(G.torch, wood, 0, 5.5, 0, h);
        tube(2.25, 3.2, dark, 0, 17.5, 0, h);
        part(G.flame, glow(0xff8b30, 2.0), 0, 20.2, 0, h);
        part(G.flame, glow(0xffe490, 1.8), 0.2, 19.8, 0.6, h).scale.set(0.48, 0.6, 0.48);
        break;
      }
      case 'baton': {
        const h = thumbAxis(0.45);
        const body = part(G.baton, paper, 0, 13.5, 0, h);
        tube(0.88, 6.4, wood, 0, -12.0, 0, body);
        break;
      }
      case 'shaker': {
        const h = thumbAxis(0.1);
        part(G.shaker, silver, 0, 1.5, 0, h);
        ring(3.55, brass, 0, 4.2, 0, h).rotation.x = Math.PI / 2;
        break;
      }
      case 'cigar': {
        const h = thumbAxis(0.5);
        part(G.cigar, wood, 0, 4.2, 1.2, h);
        tube(0.92, 1.6, brass, 0, 1.8, 1.2, h);
        sphere(0.84, glow(0xff5422, 1.75), 0, 9.5, 1.2, h);
        break;
      }
      case 'flute': {
        const h = thumbAxis(0.2);
        const body = part(G.flute, silver, 0, 14, 0, h);
        for (let i = 0; i < 6; i++) sphere(0.48, brass, 0, -12 + i * 4.8, 0.88, body).scale.set(0.85, 1, 0.4);
        tube(1.05, 1.2, brass, 0, -24.5, 0, body);
        break;
      }
      case 'radio': {
        const h = thumbAxis(0.1);
        const body = part(G.radio, dark, 0, 3.2, 0.6, h);
        part(G.antenna, dark, 1.4, 14.8, 0.6, h);
        box(3.2, 2.6, 0.35, optic, 0, 2.8, 1.75, body);
        for (let i = 0; i < 3; i++) box(3.0, 0.32, 0.14, silver, 0, -0.8 - i * 0.72, 1.78, body);
        sphere(0.65, brass, -1.4, 6.9, 0.4, body);
        break;
      }
      case 'ski': {
        const h = thumbAxis(0.08);
        for (const x of [-2.2, 2.6]) {
          const ski = part(G.ski, mat(c, { roughness: 0.44 }), x, 12, -1.5, h);
          box(3.5, 8.4, 1.3, dark, 0, -1.0, 1.35, ski);
          box(1.2, 58, 0.2, paper, -2.0, 38, 0.95, ski);
        }
        break;
      }
      case 'tambourine': {
        const h = thumbAxis(0.2);
        const frame = part(G.tambourine, wood, 0, 7.5, 1.2, h);
        part(G.tambHead, paper, 0, 0, 0, frame).rotation.x = Math.PI / 2;
        for (let i = 0; i < 8; i++) {
          const a = i * Math.PI / 4;
          for (const z of [-0.72, 0.72]) {
            const j = tube(1.12, 0.36, brass, Math.cos(a) * 9.3, Math.sin(a) * 9.3, z, frame);
            j.rotation.x = Math.PI / 2;
          }
        }
        break;
      }
      case 'whistle': {
        const h = thumbAxis(0.35);
        part(G.whistle, silver, 0, 2.6, 1.4, h);
        box(1.5, 0.35, 1.8, dark, 0, 3.75, 0.8, h);
        ring(0.95, brass, 0, 0.2, 1.4, h);
        break;
      }
      case 'map': {
        const h = thumbAxis(0.35);
        const mp = part(G.map, mat(0xe9dcb8, { side: T.DoubleSide, roughness: 0.88 }), sX * -3.0, 6.8, -2.2, h);
        mp.rotation.set(-0.62, sX * 0.25, 0);
        for (const x of [-7.5, 0, 7.5]) box(0.28, 19.6, 0.32, mat(0xa9a27b), x, 0, 0.08, mp);
        for (const [x, y, a] of [[-4.8, 3.0, 0.25], [2.2, 1.0, -0.52], [7.8, -2.0, 0.45]]) {
          box(8.0, 0.52, 0.35, mat(0x6e8868), x, y, 0.2, mp).rotation.z = a;
        }
        sphere(0.78, mat(0xaf463d), 8.2, -2.4, 0.26, mp).scale.z = 0.3;
        break;
      }
      case 'magnifier': {
        const h = thumbAxis(0.22);
        part(G.magRing, brass, 0, 10.2, 0, h).name = 'Moldura de latão da lupa';
        part(G.magLens, mat(0xcde3ed, { transparent: true, opacity: 0.32, depthWrite: false,
          roughness: 0.14, metalness: 0.08 }), 0, 10.2, 0, h).name = 'Lente convexa da lupa';
        part(G.magGrip, wood, 0, 1.2, 0, h).name = 'Empunhadura torneada da lupa';
        part(G.magCollar, brass, 0, 4.85, 0, h).name = 'Virola da lupa';
        break;
      }
      case 'gavel': {
        const h = thumbAxis(0.22);
        const head = part(G.gavel, wood, 0, 11.2, 0, h);
        head.rotation.z = Math.PI / 2;
        for (const y of [-4.7, 4.7]) tube(2.85, 1.05, brass, 0, y, 0, head);
        tube(0.82, 12.5, wood, 0, 4.2, 0, h);
        break;
      }
      case 'skewer': {
        const h = thumbAxis(0.38);
        part(G.skewer, wood, 0, 10.5, 0, h);
        for (let i = 0; i < 4; i++) {
          const bite = part(G.skewerBite, mat(i % 2 ? 0x8e4c24 : 0xc8322f, { roughness: 0.72 }), 0, 13.5 + i * 2.9, 0, h);
          bite.scale.set(1.12, 0.82, 1);
          bite.rotation.y = i * 0.85;
        }
        break;
      }
    }
    return g;
  }

  function dark(mat) { return mat(0x16161a, { roughness: 0.35 }); }

  function vestirImpl(T, o, B, m, mat, glow, headG, root) {
    if (!o) return null;
    geos(T);
    const bag = { upright: [], instruments: {} };
    if (root) root.userData.vestir = bag;
    if (!headG) { headG = new T.Group(); headG.position.set(0, 9.5, 1.5); B.Head.add(headG); }
    const hc = mat(o.hatColor ?? 0x1b1b1f, { roughness: 0.58 }), band = mat(o.hatBand ?? 0x8b1e2d, { roughness: 0.48 });

    switch (o.hat) {
      case 'top': {
        m(G.brim, hc, 0, 8.4, -0.8, headG);
        m(G.crownTall, hc, 0, 16.6, -0.8, headG);
        m(G.band, band, 0, 10.6, -0.8, headG);
        break;
      }
      case 'bowler': {
        m(G.bowler, hc, 0, 7.6, -0.8, headG);
        m(G.brim, hc, 0, 7.8, -0.8, headG).scale.set(0.82, 1.1, 0.82);
        m(G.band, band, 0, 9.1, -0.8, headG).scale.set(0.99, 0.85, 0.97);
        break;
      }
      case 'fedora': {
        m(G.brim, hc, 0, 8.5, -0.8, headG).rotation.x = -0.07;
        m(G.fedoraCrown, hc, 0, 13.4, -0.8, headG);
        m(G.band, band, 0, 10.0, -0.8, headG).scale.set(0.95, 1, 0.91);
        if (o.tyrolean) {
          const f = m(G.feather, mat(0xf6f3ec, { side: T.DoubleSide, roughness: 0.78 }), -10.8, 14.5, -1.2, headG);
          f.scale.set(0.45, 0.38, 0.45);
          f.rotation.set(-0.15, 0, 0.28);
        }
        break;
      }
      case 'tricorn': {
        m(G.tricorn, hc, 0, 10.4, -0.8, headG);
        m(G.crownLow, hc, 0, 12.2, -0.8, headG);
        if (o.hatBand) m(G.band, band, 0, 9.8, -0.8, headG).scale.set(0.96, 0.75, 0.96);
        break;
      }
      case 'boater': {
        const straw = mat(o.hatColor ?? 0xe9d79a, { roughness: 0.78 });
        m(G.brim, straw, 0, 9.0, -0.8, headG);
        m(G.crownLow, straw, 0, 13.2, -0.8, headG);
        m(G.band, band, 0, 11.2, -0.8, headG).scale.set(0.95, 1, 0.95);
        break;
      }
      case 'beret': {
        const b = m(G.beret, hc, 1.4, 10.4, -1.6, headG);
        b.rotation.set(-0.06, 0, 0.24);
        m(G.clasp, hc, -0.45, 4.45, -0.05, b).scale.set(0.58, 1, 0.58);
        break;
      }
      case 'chef': {
        const white = mat(0xfbfaf6, { roughness: 0.78 });
        m(G.chefBand, white, 0, 9.4, -0.8, headG);
        m(G.chef, white, 0, 16.2, -0.8, headG);
        m(G.chefTop, white, 0, 25.4, -0.8, headG);
        break;
      }
      case 'cap': {
        m(G.capTop, hc, 0, 11.2, -0.8, headG);
        m(G.visor, dark(mat), 0, 8.6, 4.2, headG);
        m(G.band, band, 0, 9.4, -0.8, headG).scale.set(1.01, 0.65, 1.01);
        if (o.epaulets || o.pocketWatch) {
          m(G.gem, mat(0xd9a441, { metalness: 0.85, roughness: 0.25 }), 0, 11.8, 11.2, headG).scale.set(1.1, 0.9, 0.45);
        }
        break;
      }
      case 'beanie': {
        m(G.beanie, hc, 0, 2.4, -0.8, headG);
        m(G.beanieCuff, o.hatBand ? band : hc, 0, 6.2, -0.8, headG);
        m(G.pom, o.hatBand ? band : hc, 0, 14.8, -0.8, headG);
        break;
      }
      case 'hachimaki': {
        m(G.hachimaki, hc, 0, 7.6, -0.5, headG).name = 'Faixa torcida hachimaki';
        const knot = m(G.clasp, hc, 4.2, 7.4, -11.4, headG);
        knot.scale.set(1.6, 1.3, 1.2);
        const t1 = m(G.hachiTail, hc, 5.2, 7.2, -11.6, headG); t1.rotation.z = 0.35;
        const t2 = m(G.hachiTail, hc, 3.6, 7.0, -11.6, headG); t2.rotation.z = -0.22;
        break;
      }
      case 'gnawaCap': {
        const cap = m(G.gnawaCap, hc, 0, 6.15, -1, headG);
        cap.name = 'Touca do músico com búzios';
        const stitch = m(G.gnawaStitch, band, 0, 1.4, 0, cap);
        stitch.name = 'Filete bordado da touca';
        const ivory = mat(0xe7d4ad, { roughness: 0.65 });
        for (let i = 0; i < 12; i++) {
          const a = i * Math.PI / 6;
          const shell = m(G.gnawaShell, ivory, Math.sin(a) * 11.76, 3.2, Math.cos(a) * 10.91, cap);
          shell.name = 'Búzio na touca';
          shell.rotation.set(0, a, 0.31);
        }
        m(G.pom, band, 0, 11.7, -0.8, cap).scale.setScalar(0.49);
        break;
      }
      case 'fez': {
        m(G.fez, mat(o.hatColor ?? 0xa8172a, { roughness: 0.68 }), 0, 12.4, -0.8, headG);
        m(G.tassel, mat(0x16161a, { roughness: 0.45 }), 5.2, 14.2, -0.8, headG).rotation.z = 0.48;
        break;
      }
      case 'cowboy': {
        m(G.cowboyBrim, hc, 0, 9.4, -0.8, headG);
        m(G.fedoraCrown, hc, 0, 14.2, -0.8, headG);
        m(G.band, band, 0, 10.6, -0.8, headG).scale.set(0.95, 0.8, 0.9);
        break;
      }
      case 'veil': {
        const dk = o.hatColor != null && o.hatColor < 0x808080;
        m(G.veil, mat(o.hatColor ?? 0xffffff, { transparent: true, opacity: dk ? 0.82 : 0.54, side: T.DoubleSide, roughness: 0.9 }), 0, -23.5, -3.8, headG);
        m(G.tiara, dk ? mat(0x16161a, { metalness: 0.65, roughness: 0.28 }) : mat(0xe8e8f0, { metalness: 0.9, roughness: 0.18 }), 0, 8.8, 0, headG).rotation.x = -0.28;
        break;
      }
      case 'tiara': {
        m(G.tiara, mat(0xe8e8f0, { metalness: 0.92, roughness: 0.14 }), 0, 8.8, 0, headG).rotation.x = -0.28;
        break;
      }
      case 'feathers': {
        const cs = [o.hatColor ?? 0xff3d7f, 0xffd23f, 0x2ec4b6, 0xff6b2c, 0x9b5de5];
        for (let i = 0; i < 9; i++) {
          const a = -1.15 + i * 0.29;
          const f = m(G.feather, mat(cs[i % cs.length], { side: T.DoubleSide, roughness: 0.74, emissive: cs[i % cs.length], emissiveIntensity: 0.28 }),
            Math.sin(a) * 13.5, 21.5 + Math.cos(a) * 6, -3.5, headG);
          f.rotation.z = -a * 0.8;
        }
        m(G.band, mat(0xd9a441, { metalness: 0.84, roughness: 0.26 }), 0, 8.0, -0.8, headG);
        break;
      }
      case 'turban': {
        m(G.turban, hc, 0, 8.6, -0.8, headG).name = 'Faixa dobrada do turbante';
        m(G.crownLow, hc, 0, 10.8, -0.8, headG).name = 'Copa de tecido do turbante';
        if (o.turbanGem !== false && !o.apron && o.robe !== 'cross') {
          const gold = mat(0xb68b48, { metalness: 0.76, roughness: 0.3 });
          m(G.turbanSetting, gold, 0, 10.6, 13.4, headG).name = 'Engaste do turbante';
          const garnet = mat(0xaf292d, { metalness: 0.34, roughness: 0.18 });
          m(G.turbanStone, garnet, 0, 10.6, 13.7, headG).name = 'Pedra lapidada do turbante';
        }
        break;
      }
      case 'kasa': {
        m(G.kasa, mat(o.hatColor ?? 0xc9a36a, { roughness: 0.88, side: T.DoubleSide }), 0, 14.5, -0.8, headG);
        break;
      }
      case 'hardhat': {
        const hm = mat(o.hatColor ?? 0xf2c14e, { roughness: 0.38 });
        m(G.hard, hm, 0, 6.8, -0.8, headG);
        m(G.hardBrim, hm, 0, 6.8, 1.0, headG);
        break;
      }
      case 'flower': {
        for (let i = 0; i < 5; i++) {
          const fl = m(G.flower, mat(i ? (o.hatColor ?? 0xff5d8f) : 0xffd23f, { roughness: 0.72 }),
            9.2 + Math.cos(i * 1.25) * (i ? 2.8 : 0), 5.8 + Math.sin(i * 1.25) * (i ? 2.8 : 0), 2.2, headG);
          if (!i) fl.scale.setScalar(0.68);
        }
        break;
      }
    }
    if (o.hat === 'tiara' || o.hat === 'veil') {
      const metal = mat(o.hatColor != null && o.hatColor < 0x808080 ? 0x6b6477 : 0xe8d8b0,
        { metalness: 0.75, roughness: 0.24 });
      for (const x of [-4.6, -2.3, 0, 2.3, 4.6]) {
        const gem = m(G.gem, metal, x, 10.5 - Math.abs(x) * 0.28, 8.95 - Math.abs(x) * 0.28, headG);
        const s = x === 0 ? 1.08 : Math.abs(x) < 3 ? 0.78 : 0.62;
        gem.scale.set(0.88 * s, s, 0.58 * s);
      }
    }

    const mc = mat(o.maskColor ?? 0xd9a441, { metalness: o.maskColor ? 0.22 : 0.72, roughness: 0.28 });
    switch (o.mask) {
      case 'venetian': {
        m(G.mask, mc, 0, 2.5, 0.75, headG);
        for (let i = 0; i < 3; i++) {
          const f = m(G.feather, mat(o.maskFeather ?? 0xf6f3ec, { side: T.DoubleSide, roughness: 0.78 }),
            6.2 + i * 2.3, 10.2 + i, 2.0, headG);
          f.rotation.z = -0.42 - i * 0.24;
          f.scale.setScalar(0.68);
        }
        break;
      }
      case 'domino': {
        m(G.mask, mat(o.maskColor ?? 0x16161a, { roughness: 0.38 }), 0, 2.5, 0.72, headG).scale.set(1, 0.74, 1);
        break;
      }
      case 'eyepatch': {
        const patchMat = mat(o.maskColor ?? 0x16161a, { roughness: 0.45 });
        m(G.eyepatch, patchMat, 3.75, 1.35, 11.45, headG).rotation.y = 0.26;
        m(G.eyepatchStrap, patchMat, 0, 2.2, -0.5, headG).rotation.z = -0.22;
        break;
      }
      case 'plague': {
        const boneMask = mat(o.maskColor ?? 0xf1ece2, { roughness: 0.48 });
        const brassRim = mat(0xb88b3a, { metalness: 0.78, roughness: 0.28 });
        const darkLens = mat(0x0b0e14, { metalness: 0.68, roughness: 0.12 });
        m(G.maskFull, boneMask, 0, 0, 0.72, headG);
        m(G.beak, boneMask, 0, -1.8, 9.8, headG).rotation.x = 0.34;
        for (const s of [-1, 1]) {
          m(G.plagueLens, darkLens, s * 3.75, 1.25, 11.15, headG).rotation.y = s * 0.16;
          m(G.plagueRim, brassRim, s * 3.75, 1.25, 11.55, headG).rotation.y = s * 0.16;
        }
        break;
      }
      case 'kitsune': {
        const white = mat(0xfaf8f2, { roughness: 0.46 });
        const vermilion = mat(0xc8322f, { roughness: 0.52 });
        const ink = mat(0x18161a, { roughness: 0.35 });
        m(G.maskFull, white, 0, 0, 0.72, headG);
        m(G.snout, white, 0, -1.5, 10.8, headG);
        m(G.clasp, ink, 0, -1.4, 19.6, headG).scale.set(1.1, 0.85, 0.9);
        for (const s of [-1, 1]) {
          m(G.ear, white, s * 6.0, 12.0, 2.8, headG).rotation.z = -s * 0.28;
          m(G.ear, vermilion, s * 5.9, 11.6, 3.25, headG).scale.set(0.58, 0.65, 0.55);
          m(G.kitsuneMark, vermilion, s * 4.1, 2.7, 11.7, headG).rotation.z = s * 0.36;
          m(G.plagueLens, ink, s * 3.75, 1.25, 11.0, headG).scale.set(0.95, 0.58, 0.45);
        }
        break;
      }
      case 'ski': {
        const fabric = mat(o.maskColor ?? 0x16161a, { roughness: 0.88, side: T.DoubleSide });
        m(G.maskFull, fabric, 0, 0, 0.92, headG);
        m(G.bridge, fabric, 0, -5.0, 12.0, headG).scale.set(1.65, 0.88, 0.72);
        break;
      }
    }

    const eyewear = mat(0x262832, { metalness: 0.55, roughness: 0.32 });
    switch (o.glasses) {
      case 'sun':
      case 'round': {
        const tint = o.glasses === 'sun'
          ? mat(0x121d28, { roughness: 0.14, metalness: 0.55 })
          : mat(0xdde8f0, { transparent: true, opacity: 0.32, roughness: 0.08, depthWrite: false });
        const rimMat = o.glasses === 'round' ? mat(0xb89448, { metalness: 0.76, roughness: 0.26 }) : eyewear;
        for (const sign of [-1, 1]) {
          const x = sign * 3.85;
          m(G.lens, tint, x, 1.35, 11.65, headG).rotation.x = Math.PI / 2;
          m(G.monocle, rimMat, x, 1.35, 11.9, headG);
          m(G.temple, rimMat, sign * 7.0, 1.65, 5.5, headG).rotation.y = -sign * 0.14;
        }
        m(G.bridge, rimMat, 0, 2.05, 11.75, headG);
        break;
      }
      case 'monocle': {
        const gold = mat(0xd9a441, { metalness: 0.82, roughness: 0.22 });
        m(G.monocle, gold, 3.85, 1.3, 11.8, headG);
        m(G.lens, mat(0xdde8f0, { transparent: true, opacity: 0.27, roughness: 0.08, depthWrite: false }),
          3.85, 1.3, 11.72, headG).rotation.x = Math.PI / 2;
        for (let i = 0; i < 4; i++) {
          m(G.clasp, gold, 5.65 - i * 0.34, -0.95 - i * 1.12, 11.15 - i * 0.76, headG)
            .scale.set(0.3, 0.65, 0.3);
        }
        break;
      }
      case 'goggles': {
        const depth = o.mask === 'ski' ? 0.5 : 0;
        const onBrow = o.hat === 'beanie' && !o.mask ? 3.8 : 0;
        m(G.goggle, eyewear, 0, 2.0 + onBrow, 9.9 + depth - onBrow * 0.12, headG);
        m(G.gogglesLens, mat(o.maskColor ?? 0xff9a3c,
          { roughness: 0.14, metalness: 0.48, emissive: 0x332111, emissiveIntensity: 0.28 }),
          0, 2.12 + onBrow, 11.36 + depth - onBrow * 0.12, headG);
        m(G.goggleStrap, eyewear, 0, 2.1 + onBrow, -0.4, headG);
        break;
      }
    }

    const fit = o.dress ? 'dress' : 'suit', bw = o.bw || 1;
    if (o.apron) {
      const apronFit = o.dress ? 'dress' : o.robeLong ? 'robe' : 'suit';
      const apron = mat(o.apron, { roughness: 0.84, side: T.DoubleSide });
      const stitching = mat(new T.Color(o.apron).multiplyScalar(0.76).getHex(), { roughness: 0.9 });
      const low = m(G.apron[apronFit], apron, 0, 11.5, 0.45, B.Hips);
      low.scale.x = bw;
      low.userData.skirt = true;
      low.userData.apronSkirt = true;
      low.userData.skirtKind = (o.gown || o.robeLong) ? 'long' : o.skirtFlare ? 'flared' : o.dress ? 'short' : '';
      const bib = m(G.apronBib[fit], apron, 0, 15.2, 2.85, B.Spine2);
      bib.scale.x = bw;
      m(G.apronNeckLoop, stitching, 0, 0, 0, B.Spine2).scale.x = bw;
      m(G.apronTie, stitching, 0, 2.2, 0.2, B.Spine).scale.x = bw;
      const pz = apronFit === 'dress' ? 18.0 : apronFit === 'robe' ? 17.5 : 12.8;
      const pocket = m(G.pocket, stitching, 1.1 * bw, -3.4, pz, B.Hips);
      pocket.rotation.x = apronFit === 'suit' ? -0.07 : -0.18;
      m(G.liner, apron, 0, 2.3, 0.46, pocket);
    }
    if (o.scarf) {
      const fabric = mat(o.scarf, { roughness: 0.88, side: T.DoubleSide });
      const zClear = o.apron ? 2.8 : o.coat ? 1.6 : 0.6;
      m(G.scarfWrap, fabric, 0, 0.5, 0.2, B.Neck);
      m(G.scarfTail, fabric, 3.6, 10.6, 12.8 + zClear, B.Spine2).rotation.set(-0.08, 0.08, 0.14);
      m(G.scarfTail, fabric, 0.4, 12.2, 13.15 + zClear, B.Spine2).rotation.set(-0.06, 0.22, -0.24);
    }
    if (o.sash) {
      const kind = o.robe === 'cross' ? 'obi' : o.robe ? 'robe' : fit;
      const sm = mat(o.sash, { roughness: kind === 'obi' ? 0.74 : 0.62, side: T.DoubleSide });
      const bandM = m(G.sash[kind], sm, 0, 4.0, 0, B.Spine);
      bandM.name = kind === 'obi' ? 'Obi com dobras e bainhas' : 'Faixa de tecido com dobras e bainhas';
      bandM.scale.x = bw;
      const back = kind === 'dress' ? -9.85 : -10.55;
      for (const geometry of G.sashLoops) {
        m(geometry, sm, 0, 4.1, back, B.Spine).name = 'Laçada da faixa';
      }
      const folded = mat(new T.Color(o.sash).multiplyScalar(0.86).getHex(), { roughness: 0.72 });
      m(G.sashKnot, folded, 0, 4.05, back - 0.85, B.Spine).name = 'Nó da faixa';
    }
    if (o.cape) {
      const capeM = mat(o.cape, { side: T.DoubleSide, roughness: 0.68 });
      const cp = m(G.cape, capeM, 0, 21.5, -3.6, B.Spine2);
      cp.scale.x = bw;
      m(G.capeCollar, capeM, 0, 17.5, -0.2, B.Spine2);
      m(G.clasp, mat(0xd9a441, { metalness: 0.85, roughness: 0.25 }), 0, 15.8, 7.6, B.Spine2).scale.set(1.1, 1.1, 0.55);
    }
    if (o.epaulets) {
      const gold = mat(o.epaulets, { metalness: 0.82, roughness: 0.28 });
      for (const s of [-1, 1]) {
        const ep = m(G.epaulet, gold, s * 13.6 * bw, 13.2, -2.4, B.Spine2);
        ep.rotation.z = -s * 0.16;
        m(G.epauletFringe, gold, s * 3.5, -0.45, 0, ep);
      }
    }
    if (o.suspenders) {
      const leather = mat(o.suspenders, { roughness: 0.62 });
      const brass = mat(0xd9a441, { metalness: 0.8, roughness: 0.28 });
      for (const s of [-1, 1]) {
        m(G.suspenderFront, leather, s * 5.6 * bw, -4, 0.35, B.Spine).userData.fabricTorso = true;
        m(G.suspenderBack, leather, s * 5.4 * bw, -4, -0.35, B.Spine).userData.fabricTorso = true;
        m(G.unitBox, brass, s * 5.6 * bw, 10.5, 9.6, B.Spine).scale.set(2.3, 1.4, 0.6);
      }
      m(G.suspenderBar, leather, 0, 19.5, 9.85, B.Spine).userData.fabricTorso = true;
      m(G.flower, mat(0xf6f3ec, { roughness: 0.7 }), 0, 19.5, 10.35, B.Spine).scale.setScalar(0.52);
    }
    if (o.boutonniere) {
      m(G.flower, mat(o.boutonniere, { roughness: 0.65 }), 6.8 * bw, 13.8, 9.6, B.Spine2).scale.setScalar(0.55);
      m(G.unitBox, mat(0x2f6a3a, { roughness: 0.7 }), 6.8 * bw, 12.1, 9.4, B.Spine2).scale.set(0.45, 2.2, 0.3);
    }
    if (o.pocketWatch) {
      const gold = mat(0xd9a441, { metalness: 0.88, roughness: 0.22 });
      const ch = m(G.watchChain, gold, 4.8 * bw, 5.2, 9.75, B.Spine);
      ch.rotation.z = -Math.PI * 0.92;
      ch.scale.set(1.05, 0.72, 1);
    }
    if (o.harlequin) {
      const ruff = mat(0xf6f3ec, { roughness: 0.78 });
      m(G.ruffCollar, ruff, 0, 2.2, 0.2, B.Neck);
      const cols = [0xe9c33b, 0x2e5fa8, 0x2c7a4b];
      const spots = [[-5.2, 24, 9.5, 0], [5.2, 24, 9.5, 1], [0, 16.5, 9.65, 2], [-5.4, 9.5, 9.45, 1], [5.4, 9.5, 9.45, 0]];
      for (const [x, y, z, ci] of spots) {
        const d = m(G.harlequinDiamond, mat(cols[ci], { roughness: 0.65 }), x * bw, y, z, B.Spine);
        d.userData.fabricTorso = true;
      }
    }
    if (o.lei) {
      const petals = mat(o.lei, { roughness: 0.78 });
      const middle = mat(0xf0c683, { roughness: 0.8 });
      const thread = m(G.lei, petals, 0, 15.8, 4.8, B.Spine2);
      thread.rotation.x = Math.PI / 2 + 0.38;
      for (let i = 0; i < 9; i++) {
        const a = i * Math.PI * 2 / 9;
        m(G.flower, i % 3 ? petals : middle, Math.cos(a) * 9.2, Math.sin(a) * 9.2, 0, thread)
          .scale.setScalar(0.68);
      }
    }
    if (o.stripes && !o.harlequin) {
      const widths = [15.0, 15.6, 16.5, 17.4];
      const ink = mat(o.stripes, { roughness: 0.68 });
      for (let i = o.sash ? 1 : 0; i < widths.length; i++) {
        const k = (widths[i] + 0.5) / 15.2;
        const stripe = m(G.stripe, ink, 0, 5.5 + i * 6.8, 0, B.Spine);
        stripe.name = 'Listra do figurino';
        stripe.scale.set(k * bw, 1.35, k * 0.64);
        stripe.userData.fabricTorso = true;
      }
    }
    if (o.gloves && !(o.dress && !o.robe)) {
      for (const s of ['Left', 'Right']) {
        const sign = s === 'Left' ? 1 : -1;
        const leather = mat(o.gloves, { roughness: 0.62 });
        m(G.gloveCuff, leather, sign * 0.6, 0.05, 0, B[s + 'Hand']);
        if (!B[s + 'Hand'].getObjectByName('Mão com dedos e palma')) {
          m(G.unitSphere8, leather, sign * 5, 0, 0, B[s + 'Hand']).scale.set(6.4, 4.1, 4.5);
        }
      }
    }
    // Fallback coat/skirt ONLY for legacy rig-base.js preview when makeChar hasn't built tailored skinned coat/skirt
    if (o.coat && !root?.userData?.tailoredCoat && !B.Spine.getObjectByName('Sobretudo sob medida')) {
      const cm = mat(o.coat, { side: T.DoubleSide, roughness: 0.78 });
      m(G.apron[fit], cm, 0, 8, -0.5, B.Hips).scale.set(bw, 1.05, -1.05);
    }

    if (o.prop2) hand(T, o.prop2, B, 'R', m, mat, glow, o, bag);
    if (o.propL) {
      const resL = hand(T, o.propL, B, 'L', m, mat, glow, o, bag);
      if (o.propL === 'oud') bag.instruments.oud = resL;
    }
    if (o.prop && vestirProps.includes(o.prop)) {
      const resR = hand(T, o.prop, B, 'R', m, mat, glow, o, bag);
      if (o.prop === 'oud') bag.instruments.oud = resR;
      if (o.prop === 'violin') bag.instruments.violin = resR;
      if (o.prop === 'cavaco') bag.instruments.cavaco = resR;
      if (o.prop === 'accordion') bag.instruments.accordion = resR;
    }
    return bag;
  }

  const vestirProps = [
    'tray', 'camera', 'violin', 'cavaco', 'accordion', 'oud', 'fan', 'bouquet', 'clipboard', 'umbrella',
    'oar', 'binoculars', 'teapot', 'cane', 'mic', 'torch', 'book', 'baton', 'shaker', 'lantern', 'cigar',
    'flute', 'tablet', 'radio', 'ski', 'pole', 'broom', 'tambourine', 'whistle', 'map', 'magnifier',
    'gavel', 'skewer', 'scroll'
  ];

  window.MIRA_VESTIR = vestirImpl;
  window.MIRA_VESTIR.props = vestirProps;
  window.MIRA_VESTIR.poseOud = poseOud;
  window.MIRA_VESTIR.poseViolin = poseViolin;
  window.MIRA_VESTIR.poseCavaco = poseCavaco;
  window.MIRA_VESTIR.poseAccordion = poseAccordion;
  window.MIRA_VESTIR.poseSax = poseSax;
  window.MIRA_VESTIR.solveHandIK = solveHandIK;
})();
