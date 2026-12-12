
// ---- 04-museu.js
// 04 · Gala no Museu: jantar de gala e leilão beneficente no Salão dos Gigantes de um museu de história natural, à noite.
// O sniper está no telhado do Edifício Aurora, do outro lado da avenida, mirando pelo janelão aberto da fachada.
// T-rex no centro, baleia azul suspensa por cabos, vitrines de gemas e do meteorito, elefante empalhado,
// escadaria dupla até o mezanino com a galeria de fósseis e a tribuna do leiloeiro diante do telão.
Object.assign(MIRA_CENARIOS[3], {
  id: 'museu',
  nome: 'Gala no Museu',
  lugar: 'Salão dos Gigantes, Museu de História Natural',
  hora: 'noite de gala beneficente',
  resumo: 'Jantar black-tie aos pés de um T-rex, baleia azul pendurada sobre as mesas, gemas e um meteorito sob vitrines, e um leilão de fósseis comandado do mezanino diante do telão.',
  sniper: { pos: [2, 18.2, 45.2], desc: 'telhado do Edifício Aurora, do outro lado da avenida, pelo janelão aberto da fachada' },
  niveis: [
    { nome: 'Salão dos Gigantes', y: 0, x0: -14.5, x1: 14.5, z0: -8.0, z1: 10.0 },
    { nome: 'mezanino da galeria de fósseis', y: 3.6, x0: -13, x1: 13, z0: -11.4, z1: -6.6 },
  ],
  escadas: [
    { de: 0, para: 1, a: [-9.15, -7.3], b: [-2.6, -7.5], rotulo: 'escadaria oeste ao mezanino' },
    { de: 0, para: 1, a: [9.15, -7.3], b: [2.6, -7.5], rotulo: 'escadaria leste ao mezanino' },
  ],
  convidados: 28,
  inicio: [9.0, 9.4, 0],
  // cores de luz e neblina em valores lineares (o motor não converte; antes eram 0x0f1428, 0x8ea4d6/0x3a2c22, 0xa8b8ff e 0xffb070 lidos como lineares,
  // que saíam desbotados): noite de verdade, sombra no azul do céu, luz quente só onde há lâmpada
  ambiente: {
    ceu: ['#04060d', '#0a1126', '#18224a', '#3a3358'], neblina: [0x010205, 60, 180], hemi: [0x455fab, 0x0b0604, 0.5],
    sol: [0x647aff, 0.75, -14, 26, 18], preenche: [0xff6f29, 0.26], exposicao: 0.86, bloom: 0.7,
  },
  // o que os convidados fazem parados em cada tipo de vaga (anims do jogo: 22 mãos para trás, 23 braços cruzados, 24 esfregando as mãos, 25 reverência)
  rotinas: { view: [22, 22, 23, 0], talk: [4, 4, 4, 22] },
  guardaRoupa: {
    ternos: [[0x15151a, 'smoking preto'], [0x1a2238, 'smoking azul-meia-noite'], [0xece6da, 'dinner jacket marfim'], [0x2a1f2e, 'smoking ameixa'], [0x101014, 'fraque preto'], [0x3a1e24, 'smoking de veludo bordô']],
    vestidos: [[0x0f0f14, 'longo preto'], [0xb8a27a, 'vestido champanhe'], [0x7a1022, 'vestido rubi'], [0x1d2f6b, 'vestido safira'], [0xcfc8d8, 'vestido prata'], [0x5a2a6a, 'vestido ametista'], [0xe8dcc8, 'vestido marfim']],
    vestidoChance: 0.5, longo: 0.92, tacas: ['coupe', 'coupe', 'wine', 'tumbler'], drinks: [0xf2d27a, 0xf6e7b0, 0x8a1020, 0xd98a2a],
    extra(o, r) {
      if (!o.dress) {
        if (/^fraque/.test(o.name)) o.tails = true;
        o.bow = r() < 0.8; o.tie = r() < 0.85 ? 0x101014 : 0x8a1020; o.shirt = 0xf6f3ec; if (r() < 0.5) o.pocket = 0xf6f3ec;
        if (r() < 0.12) { o.prop = 'cane'; o.name += ', bengala'; }
        else if (r() < 0.12) { o.scarf = 0xf6f3ec; o.name += ', cachecol de seda branco'; }
        if (r() < 0.07) { o.glasses = 'monocle'; o.name += ', monóculo'; }
      } else {
        if (r() < 0.35) { o.gloves = r() < 0.6 ? 0xf6f3ec : 0x101014; o.name += o.gloves === 0xf6f3ec ? ', luvas de ópera brancas' : ', luvas de ópera pretas'; }
        if (r() < 0.16) { o.cape = 0xf0ece4; o.name += ', estola de pele'; }
        if (r() < 0.18) { o.propL = 'fan'; o.propColor = [0x101014, 0xd9a441, 0xf6f3ec][Math.floor(r() * 3)]; o.clutch = false; o.name += ', leque'; }
        if (r() < 0.4) { o.necklace = 'pearls'; o.name += ', colar de pérolas'; }
      }
      if (!o.propL && r() < 0.14) { o.propL = 'book'; o.propColor = 0x1a2238; o.name += ', catálogo do leilão'; }
      // garçons da gala, de jaqueta branca e bandeja (qualquer convidado pode ser sorteado, o agente também)
      if (!o.dress && r() < 0.1) { Object.assign(o, { tails: false, main: 0xf6f3ec, pants: 0x101014, shirt: 0xf6f3ec, tie: 0x101014, bow: true, gloves: 0xf6f3ec, prop: 'tray', trayUp: true, glass: false, pocket: 0, scarf: 0, glasses: false }); o.name = 'garçom de jaqueta branca e bandeja' + (o.beard ? ', de barba' : ''); }
    },
  },
  elenco: [
    { x: -10.3, z: -5.0, rot: -2.46, anim: 4, fala: 'A Estrela de Bengala tem 563 quilates. Não encoste no vidro.', outfit: { dress: true, gown: false, main: 0x1d3a5a, skin: 1, hair: 0x9a9a9a, hairStyle: 'bob', glasses: 'round', prop: 'tablet', earring: true, accent: 0xd9a441, shoe: 0x101014, name: 'curadora Dra. Helena Vasconcelos, de óculos redondos e tablet' } },
    { x: 0, z: -7.55, lv: 1, rot: 0, anim: 14, fala: 'Dou-lhe uma, dou-lhe duas…', outfit: { dress: false, tails: true, vest: 0xcfd2da, main: 0x101014, pants: 0x55555e, shirt: 0xf6f3ec, tie: 0xb8b8c0, skin: 0, hair: 0xd8d8d8, hairStyle: 'quiff', pocket: 0xf6f3ec, gloves: 0xf6f3ec, prop: 'gavel', name: 'leiloeiro Augusto Bellini, de fraque e martelo' } },
    { x: -9.9, z: 1.6, rot: 1.2, anim: 0, fala: 'Central, aqui é o Marcão. Meteorito sem novidade.', outfit: { dress: false, bw: 1.08, h: 1.03, main: 0x0c0c0e, pants: 0x0c0c0e, shirt: 0xf6f3ec, tie: 0x0c0c0e, skin: 4, hair: 0x1a1411, hairStyle: 'short', glasses: 'sun', prop: 'radio', name: 'segurança Marcão, de terno preto, óculos escuros e rádio' } },
    { x: -6.1, z: 1.4, rot: 1.57, anim: 2, fala: 'Repare na vértebra caudal 31: ainda tem marca de dente.', outfit: { dress: false, vestOnly: true, main: 0xa8915a, pants: 0x5a4a32, shirt: 0xe8e0cc, tie: 0x6b3a1a, bow: true, skin: 2, hair: 0x9a9a9a, hairStyle: 'short', beard: true, hat: 'fedora', hatColor: 0x8a7a5a, hatBand: 0x3a2a1a, prop: 'magnifier', name: 'paleontólogo Prof. Tavares, de colete cáqui, chapéu e lupa' } },
    { x: 7.6, z: -3.0, rot: -1.9, anim: 6, fala: 'Dois milhões. E nem pisquem.', outfit: { dress: true, gown: true, satin: true, main: 0x0f7a52, skin: 0, hair: 0x3b2a1e, hairStyle: 'bun', necklace: true, earring: true, accent: 0xe8e8f0, hat: 'tiara', gloves: 0xf6f3ec, shoe: 0xd9a441, name: 'mecenas Dona Beatriz Ferraz, de vestido esmeralda e tiara' } },
    { x: -4.4, z: 3.9, rot: 1.2, anim: 10, fala: 'Champanhe, senhor? É safra do ano do meteorito.', outfit: { dress: false, main: 0xf6f3ec, pants: 0x101014, shirt: 0xf6f3ec, tie: 0x101014, bow: true, skin: 3, hair: 0x1a1411, hairStyle: 'short', gloves: 0xf6f3ec, prop: 'tray', name: 'garçom Severino, de jaqueta branca e bandeja' } },
    { x: -5.9, z: -10.0, lv: 1, rot: Math.PI, anim: 14, fala: 'Cento e cinquenta milhões de anos e ainda pega poeira.', outfit: { dress: false, camisa: true, main: 0x4a4a46, pants: 0x3a3a36, shirt: 0xd8d0c0, tie: 0x6a3a22, skin: 1, hair: 0x6b4a2b, hairStyle: 'short', beard: true, apron: 0x7a6a50, glasses: 'goggles', maskColor: 0x9fc0d0, hat: 'beret', hatColor: 0x2a2a30, prop: 'brush', name: 'restaurador Ícaro, de avental e pincel' } },
    { x: -8.9, z: 7.0, rot: -2.05, anim: 4, fala: 'Tenho dois desses em casa. Empalhados por mim.', outfit: { dress: false, tails: true, beardStyle: 'waxed', main: 0x3a1e4a, pants: 0x1a1a1e, shirt: 0xf6f3ec, tie: 0xd9a441, bow: true, skin: 0, hair: 0xa9a9a9, hairStyle: 'quiff', beard: true, glasses: 'monocle', hat: 'top', hatColor: 0x16161a, hatBand: 0x6b3f8c, gloves: 0xf6f3ec, prop: 'cane', name: 'colecionador Barão von Hoff, de monóculo, cartola e bengala' } },
  ],
  missoes: [
    { k: 'gema', label: 'Trocar a Estrela de Bengala por uma réplica', where: 'vitrine das gemas, fundo à esquerda', s: [-11.6, -5.5], l: [-11.6, -6.6] },
    { k: 'rastreador', label: 'Colar o rastreador no crânio do T-rex', where: 'pedestal do T-rex, lado da cabeça', s: [4.0, 3.75], l: [3.8, 1.4] },
    { k: 'telao', label: 'Mexer no lance do telão', where: 'mesa de projeção, mezanino', s: [5.4, -9.9], l: [5.4, -10.9], lv: 1 },
    { k: 'baleia', label: 'Soltar um cabo da baleia', where: 'guincho na balaustrada do mezanino', s: [-7.4, -8.6], l: [-7.4, -8.05], lv: 1 },
    { k: 'meteorito', label: 'Apagar a luz da vitrine do meteorito', where: 'vitrine do meteorito, à esquerda', s: [-10.1, -0.8], l: [-11.8, -0.8] },
    { k: 'catalogo', label: 'Trocar o catálogo do leilão', where: 'púlpito dos catálogos, na entrada', s: [1.0, 8.55], l: [1.0, 9.35] },
    { k: 'elefante', label: 'Esconder o microfilme na tromba do elefante', where: 'elefante empalhado, frente à esquerda', s: [-9.1, 5.6], l: [-10.4, 5.6] },
    { k: 'magnum', label: 'Trocar a magnum de 1907 do bar', where: 'bar de champanhe, à direita', s: [11.5, -1.0], l: [12.6, -1.0] },
    { k: 'casaco', label: 'Trocar o casaco de vison no guarda-volumes', where: 'guarda-volumes, fundo à direita', s: [11.0, -5.1], l: [11.0, -6.9] },
  ],
  build(K) {
    const T = K.T, M = K.M, R = K.r;
    // ------------------------------------------------------------ materiais e texturas
    const marble = K.mat(0xeee8dc, { roughness: 0.32, metalness: 0.02 }), marbleV = K.mat(0xd9d0c0, { roughness: 0.4 }), granite = K.mat(0x1c1e22, { roughness: 0.3, metalness: 0.15 });
    const gilt = K.metal(0xd4a34a, 0.25), velvet = K.mat(0x3c0610, { roughness: 0.95, envMapIntensity: 0.1 }), oakDark = K.mat(0x3a2414, { roughness: 0.55 }), lacquer = K.mat(0x121216, { roughness: 0.2, metalness: 0.2 });
    const ivory = K.mat(0xefe6cc, { roughness: 0.5 }), brassD = K.metal(0x9a7a3a, 0.4);
    const floorTex = K.canvasTex(1024, 1024, (g, w, h) => {
      const n = 8, s = w / n;
      for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) {
        const dk = (i + j) % 2, v = R() * 10 - 5;
        g.fillStyle = dk ? `rgb(${30 + v},${44 + v},${40 + v})` : `rgb(${206 + v},${194 + v},${172 + v})`; g.fillRect(i * s, j * s, s, s);
        for (let k = 0; k < 14; k++) { g.strokeStyle = dk ? 'rgba(160,190,170,.14)' : 'rgba(120,110,100,.14)'; g.lineWidth = 0.8 + R() * 1.6; g.beginPath(); const x = i * s + R() * s, y = j * s + R() * s; g.moveTo(x, y); g.bezierCurveTo(x + R() * 50 - 25, y + R() * 50 - 25, x + R() * 70 - 35, y + R() * 70 - 35, x + R() * 110 - 55, y + R() * 110 - 55); g.stroke(); }
      }
      g.strokeStyle = 'rgba(190,150,70,.55)'; g.lineWidth = 3; for (let k = 0; k <= n; k++) { g.beginPath(); g.moveTo(k * s, 0); g.lineTo(k * s, h); g.stroke(); g.beginPath(); g.moveTo(0, k * s); g.lineTo(w, k * s); g.stroke(); }
      K.grain(g, w, h, 8);
    }, [3, 1.85]);
    floorTex.rotation = Math.PI / 4; floorTex.center.set(0.5, 0.5);
    const marbleSurface = 0.024;
    K.floor(-14.8, -8.1, 14.8, 10.0, floorTex, { y: marbleSurface,
      m: { relief: 0.25, roughness: 0.22, metalness: 0.06, envMapIntensity: 0.7 } }).name='Piso de mármore do salão';
    const stoneTex = K.canvasTex(512, 512, (g, w, h) => {
      g.fillStyle = '#cdbd9e'; g.fillRect(0, 0, w, h);
      for (let k = 0; k < 2500; k++) { g.fillStyle = `rgba(${170 + R() * 50},${160 + R() * 40},${130 + R() * 40},${R() * 0.09})`; g.fillRect(R() * w, R() * h, 2 + R() * 7, 2 + R() * 7); }
      g.strokeStyle = 'rgba(120,100,80,.35)'; g.lineWidth = 2;
      for (let r = 0; r < 8; r++) { g.beginPath(); g.moveTo(0, r * 64); g.lineTo(w, r * 64); g.stroke(); for (let c = 0; c < 4; c++) { const x = c * 128 + (r % 2) * 64; g.beginPath(); g.moveTo(x, r * 64); g.lineTo(x, r * 64 + 64); g.stroke(); } }
      K.grain(g, w, h, 6);
    }, [0.25, 0.25]);
    const stoneM = K.texMat(stoneTex, { roughness: 0.8 });
    const stoneBox = (w, h, d, x, y, z) => { const t = stoneTex.clone(); t.needsUpdate = true; t.repeat.set(w / 4, h / 4); return K.box(w, h, d, K.texMat(t, { roughness: 0.8 }), x, y, z); };

    // ------------------------------------------------------------ helpers de ossos (geometria fundida com cor por vértice)
    const UP = new T.Vector3(0, 1, 0), v3 = (a) => new T.Vector3(a[0], a[1], a[2]);
    const boneG = (a, b, r, r2) => { const A = v3(a), B = v3(b), d = B.clone().sub(A), L = Math.max(0.001, d.length()); const g = new T.CylinderGeometry(r2 ?? r * 0.8, r, L, 6); g.translate(0, L / 2, 0); g.applyMatrix4(new T.Matrix4().makeRotationFromQuaternion(new T.Quaternion().setFromUnitVectors(UP, d.normalize()))); g.translate(A.x, A.y, A.z); return g; };
    const B1 = 0xb89868, B2 = 0x9e7e52, B3 = 0x7a5e3a, DK = 0x2a2016;
    const boneMat = K.vcol({ roughness: 0.82 }), rodMat = K.vcol({ roughness: 0.35, metalness: 0.8 });

    // Geometria de seção variável para ossos, presas e peças curvas.
    const fossilSweep = (points, profile, steps = 12, sides = 7) => {
      const curve = new T.CatmullRomCurve3(points.map(v3));
      const frames = curve.computeFrenetFrames(steps, false);
      const positions = [], uv = [], indices = [];
      const direction = new T.Vector3();
      for (let i = 0; i <= steps; i++) {
        const u = i / steps, p = curve.getPointAt(u);
        const j = Math.min(profile.length - 2, Math.floor(u * (profile.length - 1)));
        const t = u * (profile.length - 1) - j;
        const [rx, ry] = profile[j].map((v, k) => T.MathUtils.lerp(v, profile[j + 1][k], t));
        for (let q = 0; q <= sides; q++) {
          const a = q / sides * Math.PI * 2;
          direction.copy(p)
            .addScaledVector(frames.normals[i], Math.cos(a) * rx)
            .addScaledVector(frames.binormals[i], Math.sin(a) * ry);
          positions.push(...direction.toArray());
          uv.push(q / sides, u);
          if (i < steps && q < sides) {
            const base = i * (sides + 1) + q, next = base + sides + 1;
            indices.push(base, base + 1, next, base + 1, next + 1, next);
          }
        }
      }
      const geometry = new T.BufferGeometry();
      geometry.setAttribute('position', new T.Float32BufferAttribute(positions, 3));
      geometry.setAttribute('uv', new T.Float32BufferAttribute(uv, 2));
      geometry.setIndex(indices);
      geometry.computeVertexNormals();
      const normals = geometry.attributes.normal, seam = new T.Vector3();
      for (let i = 0; i <= steps; i++) {
        const first = i * (sides + 1), last = first + sides;
        seam.fromBufferAttribute(normals, first).add(direction.fromBufferAttribute(normals, last)).normalize();
        normals.setXYZ(first, seam.x, seam.y, seam.z);
        normals.setXYZ(last, seam.x, seam.y, seam.z);
      }
      return geometry;
    };
    const boneCurve = (points, radii, steps, sides = 7) =>
      fossilSweep(points, radii.map(r => Array.isArray(r) ? r : [r, r]), steps, sides);
    const fossilPlate = (outline, openings, thickness, lift = 0.016) => {
      const path = (tracer, vertices) => {
        const toward = (a, b) => a.map((v, k) => T.MathUtils.lerp(v, b[k], 0.27));
        for (let i = 0; i < vertices.length; i++) {
          const point = vertices[i];
          const before = toward(point, vertices[(i + vertices.length - 1) % vertices.length]);
          const after = toward(point, vertices[(i + 1) % vertices.length]);
          if (i === 0) tracer.moveTo(...before);
          else tracer.lineTo(...before);
          tracer.quadraticCurveTo(...point, ...after);
        }
        tracer.closePath();
        return tracer;
      };
      const shape = path(new T.Shape(), outline);
      for (const hole of openings) shape.holes.push(path(new T.Path(), hole));
      return new T.ExtrudeGeometry(shape, {
        depth: thickness, bevelEnabled: true, bevelThickness: lift, bevelSize: lift, bevelSegments: 1, steps: 1, curveSegments: 3,
      }).translate(0, 0, -thickness * 0.5);
    };
    const museumPanel = (w, h, d, r) => MIRA_BEVELED_PANEL(T, w, h, d, r);
    const fossilIvory = 0xd8c5a2;

    const theropod = (ox, oy, oz, scale, rods) => {
      const model = K.group(ox, oy, oz);
      model.name = rods ? 'Esqueleto do T. rex' : 'Esqueleto do velociraptor';
      model.scale.setScalar(scale);
      const body = [], skull = [], jaw = [], teeth = [], mounts = [];
      const curve = (list, points, radii, count, color = B1, sides = 7) =>
        list.push([boneCurve(points, radii, count, sides), color]);
      const joint = (p, width, height, depth, c) =>
        body.push([new T.SphereGeometry(1, 9, 6).scale(width, height, depth).translate(...p), c]);
      const spine = new T.CatmullRomCurve3([
        [-5.12, 0.8, 0], [-4.45, 1.21, 0], [-3.08, 1.96, 0], [-1.58, 2.44, 0],
        [-0.49, 2.62, 0], [0.48, 2.55, 0], [1.47, 2.36, 0], [2.19, 2.52, 0], [2.98, 3.20, 0],
      ].map(v3));
      const vertebra = new T.LatheGeometry([[0, -0.11], [0.092, -0.11], [0.098, -0.075], [0.078, -0.037],
        [0.079, 0.039], [0.095, 0.080], [0.081, 0.103], [0, 0.103]].map(p => new T.Vector2(...p)), 8);
      const q = new T.Quaternion(), rotation = new T.Matrix4();
      const dorsal = new T.Vector3();
      for (let i = 0; i < 43; i++) {
        const u = i / 42, p = spine.getPointAt(u), tangent = spine.getTangentAt(u);
        dorsal.set(-tangent.y, tangent.x, 0).normalize();
        const size = p.x < -0.73 ? 0.26 + 0.75 * (p.x + 5.12) / 4.39 : 1 - 0.3 * (p.x + 0.73) / 3.71;
        q.setFromUnitVectors(UP, tangent);
        rotation.makeRotationFromQuaternion(q);
        body.push([vertebra.clone().scale(size, 0.98, size).applyMatrix4(rotation).translate(...p.toArray()),
          i % 3 === 0 ? B2 : fossilIvory]);
        const top = p.clone().addScaledVector(dorsal, (p.x < -1 ? 0.215 : 0.37) * size).addScaledVector(tangent, -0.073);
        body.push([boneG(p.toArray(), top.toArray(), 0.061 * size, 0.014 * size), B2]);
        if (p.x < -1.38) {
          const bottom = p.clone().addScaledVector(dorsal, -0.24 * size).addScaledVector(tangent, -0.079);
          body.push([boneG(p.toArray(), bottom.toArray(), 0.031 * size, 0.008 * size), B3]);
        }
        if (p.x > -0.9 && p.x < 1.51) for (const side of [-1, 1])
          body.push([boneG(p.toArray(), [p.x - 0.04, p.y - 0.012, side * 0.178], 0.033, 0.016), B2]);
      }
      for (let i = 0; i < 11; i++) {
        const t = i / 10, x = -0.68 + 0.20 * i, y = 2.61 - 0.23 * t;
        const length = 0.65 + 0.39 * Math.sin((i + 1) * Math.PI / 12);
        for (const side of [-1, 1]) {
          curve(body, [[x, y - 0.032, side * 0.115], [x + 0.045, y - 0.285 * length, side * 0.44 * length],
            [x + 0.19, y - 0.78 * length, side * 0.598 * length],
            [x + 0.31, y - 1.26 * length, side * 0.378 * length],
            [x + 0.37, y - 1.48 * length, side * 0.11]], [0.038, 0.035, 0.028, 0.025, 0.012],
            9, i % 2 ? B1 : fossilIvory, 5);
        }
      }
      for (let i = 0; i < 7; i++) {
        const x = -0.24 + i * 0.25, y = 1.05 - 0.14 * Math.sin(i * Math.PI / 6);
        curve(body, [[x, y, -0.37], [x + 0.135, y - 0.078, 0], [x, y, 0.37]], [0.013, 0.022, 0.012], 5, B3, 5);
      }
      for (const side of [-1, 1]) {
        const hip = [[-1.22, 2.43], [-1.0, 2.65], [-0.53, 2.77], [0.07, 2.59],
          [0.29, 2.39], [-0.08, 2.24], [-0.58, 2.16], [-0.99, 2.25]];
        body.push([fossilPlate(hip, [[[-0.68, 2.51], [-0.42, 2.56], [-0.32, 2.43],
          [-0.5, 2.34], [-0.68, 2.4]]], 0.10, 0.026).translate(0, 0, side * 0.29), B2]);
        curve(body, [[-0.43, 2.37, side * 0.23], [-0.24, 1.86, side * 0.18],
          [0.01, 1.27, side * 0.091]], [0.069, 0.064, 0.051], 7, B2);
        curve(body, [[-0.91, 2.39, side * 0.25], [-1.06, 2.03, side * 0.16],
          [-1.33, 1.71, side * 0.062]], [0.058, 0.052, 0.029], 7, B2);
        const knee = side > 0 ? [0.24, 1.32, 0.43] : [-0.03, 1.28, -0.46];
        const ankle = side > 0 ? [-0.24, 0.32, 0.44] : [-0.72, 0.32, -0.44];
        const foot = side > 0 ? [0.30, 0.075, 0.46] : [-0.39, 0.075, -0.47];
        const socket = [-0.62, 2.40, side * 0.42];
        joint(socket, 0.171, 0.156, 0.132, fossilIvory);
        curve(body, [socket, [-0.30, 1.89, side * 0.47], knee],
          [[0.13, 0.115], [0.095, 0.101], [0.125, 0.12]], 10, B1);
        joint(knee, 0.129, 0.111, 0.123, fossilIvory);
        curve(body, [knee, [(knee[0] + ankle[0]) * 0.5 + 0.043, 0.82, side * 0.49], ankle],
          [[0.095, 0.113], [0.072, 0.075], [0.084, 0.078]], 9, fossilIvory);
        curve(body, [[knee[0] - 0.128, knee[1] - 0.087, side * 0.39],
          [ankle[0] + 0.084, 0.45, side * 0.36]], [0.046, 0.024], 5, B3);
        joint(ankle, 0.088, 0.094, 0.106, B2);
        curve(body, [ankle, foot], [0.064, 0.062, 0.065], 5, B1);
        for (const [i,dz] of [-0.153, 0, 0.151].entries()) {
          const tip = [foot[0] + (i === 1 ? 0.52 : 0.393), 0.04, foot[2] + dz];
          curve(body, [foot, [foot[0] + 0.17, 0.077, foot[2] + dz * 0.43], tip], [0.057, 0.043, 0.031], 6, fossilIvory);
          if (!rods && i === 0) {
            curve(body, [tip, [tip[0] + 0.11, 0.18, tip[2]], [tip[0] + 0.245, 0.205, tip[2]],
              [tip[0] + 0.323, 0.095, tip[2]]], [0.035, 0.051, 0.027, 0.002], 9, DK);
          } else {
            curve(body, [tip, [tip[0] + 0.079, 0.043, tip[2]], [tip[0] + 0.16, 0.014, tip[2]]], [0.029, 0.016, 0.002], 5, DK);
          }
        }
        const elbow = [1.51, 1.88, side * 0.435], wrist = [rods ? 1.92 : 2.25, rods ? 1.62 : 1.51, side * 0.389];
        curve(body, [[1.11, 2.34, side * 0.24], [1.29, 2.08, side * 0.33], elbow], [0.062, 0.052, 0.050], 8, B1);
        curve(body, [elbow, [1.65, 1.69, side * 0.41], wrist], [0.042, 0.032, 0.034], 6, fossilIvory);
        for (const d of rods ? [-0.047, 0.05] : [-0.078, 0, 0.075])
          curve(body, [wrist, [wrist[0] + 0.134, wrist[1] - 0.03, side * 0.39 + d],
            [wrist[0] + 0.219, wrist[1] - 0.13, side * 0.396 + d]], [0.023, 0.017, 0.004], 5, B3);
      }

      const crown = [[2.83,3.01],[2.82,3.24],[2.96,3.50],[3.21,3.61],[3.43,3.54],[3.58,3.48],
        [3.93,3.43],[4.25,3.37],[4.42,3.26],[4.46,3.13],[4.37,3.01],[4.04,2.97],
        [3.75,2.95],[3.43,2.98],[3.24,2.95],[3.05,2.94],[2.90,2.89]];
      const apertures = [
        [[2.97,3.15],[3.017,3.30],[3.135,3.36],[3.239,3.31],[3.253,3.186],[3.184,3.081],[3.045,3.074]],
        [[3.39,3.145],[3.47,3.293],[3.638,3.332],[3.807,3.291],[3.83,3.174],[3.723,3.086],[3.555,3.071]],
        [[4.03,3.144],[4.103,3.249],[4.247,3.263],[4.34,3.198],[4.304,3.121],[4.168,3.097]],
      ];
      const lower = [[2.86,2.91],[3.04,2.94],[3.27,2.65],[3.58,2.59],[3.96,2.60],[4.26,2.66],[4.43,2.71],
        [4.39,2.57],[4.10,2.475],[3.70,2.462],[3.31,2.512],[3.05,2.643]];
      const jawOpening = [[[3.20,2.655],[3.37,2.588],[3.59,2.558],[3.61,2.527],[3.39,2.529],[3.29,2.568]]];
      for (const side of [-1, 1]) {
        const shell = fossilPlate(crown, apertures, 0.066, 0.018).translate(0, 0, side * 0.162);
        skull.push([shell, side > 0 ? fossilIvory : B1]);
        const mandible = fossilPlate(lower, jawOpening, 0.085, 0.022).translate(0, 0, side * 0.169);
        jaw.push([mandible, B1]);
        curve(skull, [[2.86,3.17,side*0.123],[3.064,3.526,side*0.155],[3.504,3.51,side*0.159],
          [4.208,3.36,side*0.146],[4.422,3.242,side*0.109]], [0.073,0.079,0.058,0.051,0.032], 15, B2);
        curve(skull, [[2.89,2.99,side*0.134],[3.343,3.002,side*0.167],[3.908,2.977,side*0.154],
          [4.444,3.088,side*0.099]], [0.034,0.044,0.038,0.022], 13, fossilIvory);
        for (let i = 0; i < 14; i++) {
          const x = 3.17 + i * 0.085, z = side * (0.169 - (i / 14) ** 3 * 0.071);
          const y = 2.979 + 0.076 * (i / 14) ** 3, len = 0.075 + 0.085 * Math.sin((i + 1) * Math.PI / 15);
          curve(teeth, [[x,y,z],[x-0.011,y-len*0.48,z],[x-0.043,y-len,z]], [0.025,0.017,0.002], 5, 0xe8d9b4, 6);
        }
        for (let i = 0; i < 11; i++) {
          const x = 3.36 + i * 0.091, z = side * (0.174 - (i / 11) ** 3 * 0.065);
          const y = 2.633 + 0.085 * (i / 11) ** 2, len = 0.067 + Math.sin((i + 1) * Math.PI / 12) * 0.073;
          curve(teeth, [[x,y,z],[x-0.009,y+len*0.52,z],[x-0.032,y+len,z]], [0.022,0.015,0.002], 5, fossilIvory, 6);
        }
      }
      for (const [x,y,r] of [[2.96,3.28,0.087],[3.268,3.529,0.101],[3.984,3.418,0.058],[4.394,3.247,0.050]])
        curve(skull, [[x,y,-0.163],[x+0.032,y+0.025,0],[x,y,0.163]], [r*0.62,r,r*0.62], 7, B2);
      curve(jaw, [[4.383,2.622,-0.16],[4.418,2.649,0],[4.383,2.622,0.16]], [0.04,0.061,0.04], 8, B1);
      for (const [x,y] of [[-0.52,2.59],[1.04,2.44],[-2.78,2.055],[2.46,2.745]]) {
        mounts.push([boneG([x,0,0],[x,y-0.071,0],0.022,0.018),0x555255]);
        mounts.push([new T.CylinderGeometry(0.047,0.064,0.022,9).translate(x,0.012,0),0x655b55]);
      }
      if (!rods) {
        const adapt = new T.Matrix4().makeScale(0.94, 0.74, 0.81);
        adapt.setPosition(0.20, 0.82, 0);
        for (const [geo] of [...skull, ...jaw, ...teeth]) geo.applyMatrix4(adapt);
      }
      const mountOpt = { parent: model, cast: false };
      if (rods) K.merge(mounts, rodMat, mountOpt).name = 'Hastes de montagem do T. rex';
      const main = K.merge(body, boneMat, { parent: model });
      main.name = rods ? 'Ossos do corpo do T. rex' : 'Ossos do velociraptor';
      K.merge(skull, boneMat, { parent: model }).name = rods ? 'Crânio vazado do T. rex' : 'Crânio do velociraptor';
      K.merge(jaw, boneMat, { parent: model }).name = rods ? 'Mandíbula do T. rex' : 'Mandíbula do velociraptor';
      K.merge(teeth, boneMat, mountOpt).name = rods ? 'Dentes do T. rex' : 'Dentes do velociraptor';
      return model;
    };

    // ------------------------------------------------------------ pódio, escadaria externa e parapeitos
    const stoneEdge = K.mat(0xc6b59b, { roughness: 0.63 });
    const stoneShadow = K.mat(0x80746a, { roughness: 0.83 });
    const masonry = (group, w, h, d, m, x, y, z, corner = 0.035) =>
      K.add(museumPanel(w, h, d, corner), m, x, y, z, { parent: group, cast: false });
    {
      const base = K.group(0,0,0);
      base.name = 'Pódio de pedra do Museu';
      masonry(base,29.76,0.63,22.17,stoneShadow,0,-0.533,-1.07,0.092);
      masonry(base,29.82,0.13,22.27,stoneEdge,0,-0.108,-1.078,0.038);
      masonry(base,29.77,0.063,22.12,marbleV,0,-0.055,-1.095,0.032);
      const stairs = K.group(0,0,0,0,base);
      stairs.name = 'Escadaria da entrada do Museu';
      for (let i = 0; i < 3; i++) {
        const xSpan = 29.78 + i * 0.54, z = 10.23 + i * 0.49, y = -0.302 - i * 0.298;
        masonry(stairs,xSpan,0.254,0.505,stoneEdge,0,y+0.129,z,0.022).name='Espelho da entrada '+(i+1);
        masonry(stairs,xSpan+0.057,0.051,0.534,marbleV,0,y+0.27,z,0.019).name='Pisada da entrada '+(i+1);
      }
      for (const side of [-1,1]) {
        const fence=K.group(side*15.05,0,0.95,0,base);
        fence.name=side < 0 ? 'Parapeito oeste do Museu' : 'Parapeito leste do Museu';
        masonry(fence,0.618,0.128,18.48,stoneShadow,0,0.087,0,0.033);
        masonry(fence,0.51,0.99,18.13,stoneM,0,0.568,0,0.035);
        masonry(fence,0.62,0.147,18.41,stoneEdge,0,1.039,0,0.038);
        masonry(fence,0.69,0.071,18.44,marbleV,0,1.138,0,0.026);
        for (const z of [-7.45,-3.45,0.55,4.55,8.55]) {
          const post=K.group(0,0,z,0,fence);
          post.name='Pilastra lateral com urna';
          masonry(post,0.923,0.106,0.912,stoneShadow,0,0.062,0,0.035);
          masonry(post,0.828,1.72,0.817,stoneEdge,0,0.975,0,0.055);
          masonry(post,0.053,1.066,0.452,marbleV,-side*0.427,1.075,0,0.026);
          masonry(post,0.917,0.079,0.882,brassD,0,1.865,0,0.03);
          masonry(post,0.891,0.089,0.883,marbleV,0,1.925,0,0.039);
          K.lathe([[0,0],[0.151,0],[0.163,0.021],[0.122,0.077],[0.147,0.126],[0.215,0.174],
            [0.225,0.247],[0.199,0.321],[0.169,0.351],[0.185,0.383],[0.197,0.413],
            [0.166,0.413],[0.151,0.36],[0.127,0.3],[0,0.267]], marbleV,0,1.979,0,{parent:post,cast:false},19);
          for (const s of [-1,1])
            K.add(boneCurve([[s*0.154,2.128,0],[s*0.261,2.172,0],[s*0.242,2.279,0],[s*0.183,2.314,0]],
              [0.02,0.025,0.017],10,7),stoneEdge,0,0,0,{parent:post,cast:false});
        }
      }
    }

    // ------------------------------------------------------------ fachada posterior, caixilhos e abóbada
    {
      const facade=K.group(0,0,0);
      facade.name='Fachada do Salão dos Gigantes';
      const arch=(path,x,floor,spring,r)=>{
        path.moveTo(x-r,floor);path.lineTo(x+r,floor);path.lineTo(x+r,spring);
        path.absarc(x,spring,r,0,Math.PI,false);
        path.lineTo(x-r,floor);path.closePath();return path;
      };
      const openingCenters=[-9.4,9.4], wall=new T.Shape();
      wall.moveTo(-15.2,0);wall.lineTo(15.2,0);wall.lineTo(15.2,12.2);wall.lineTo(-15.2,12.2);wall.closePath();
      for(const x of openingCenters)wall.holes.push(arch(new T.Path(),x,5,9.6,1.7));
      const rearWall=K.add(new T.ExtrudeGeometry(wall,{depth:0.60,bevelEnabled:false,curveSegments:28}),
        stoneM,0,0,-12.2,{parent:facade,cast:false});
      rearWall.name='Alvenaria com arcos vazados';
      const frameMat=K.mat(0x343a45,{roughness:0.43,metalness:0.54});
      const paneMat=K.mat(0x527294,{roughness:0.20,metalness:0.20,transparent:true,opacity:0.46,
        depthWrite:false,side:T.DoubleSide,emissive:0x192841,emissiveIntensity:0.32});
      const rowAngles=18, ornaments=[];
      for(const [index,x] of openingCenters.entries()){
        const frame=K.group(x,0,-11.546,0,facade);
        frame.name=index===0?'Janelão oeste do Museu':'Janelão leste do Museu';
        const glass=K.add(new T.ShapeGeometry(arch(new T.Shape(),0,5.01,9.6,1.61),22),paneMat,
          0,0,-0.140,{parent:frame,cast:false});
        glass.name='Vidro arqueado de ' + (index===0?'oeste':'leste');
        for(const side of [-1,1]){
          masonry(frame,0.265,4.606,0.391,stoneEdge,side*1.723,7.298,0.016,0.052);
          masonry(frame,0.067,4.578,0.092,gilt,side*1.561,7.302,0.166,0.018);
          for(const y of [5.132,9.602])
            masonry(frame,0.40,0.124,0.443,marbleV,side*1.736,y,0.018,0.036);
        }
        masonry(frame,3.987,0.202,0.437,stoneEdge,0,4.901,0.082,0.054);
        masonry(frame,3.827,0.079,0.422,marbleV,0,5.002,0.088,0.029);
        masonry(frame,3.349,0.089,0.101,frameMat,0,9.566,-0.064,0.019);
        for(const y of [5.09,6.203,7.322,8.438]){
          masonry(frame,3.244,0.070,0.094,frameMat,0,y,-0.048,0.016);
        }
        for(const gx of [-1.073,-0.536,0,0.536,1.073]){
          const max=9.60+Math.sqrt(1.61**2-gx**2);
          masonry(frame,0.064,max-5.09,0.087,frameMat,gx,(max+5.09)/2,-0.053,0.02);
        }
        for(let i=1;i<7;i++){
          const a=i*Math.PI/7;
          const from=[Math.cos(a)*0.12,9.57+Math.sin(a)*0.12,-0.033];
          const to=[Math.cos(a)*1.607,9.57+Math.sin(a)*1.607,-0.033];
          K.add(boneG(from,to,0.018,0.022),frameMat,0,0,0,{parent:frame,cast:false});
        }
        K.add(new T.TorusGeometry(0.37,0.023,7,25,Math.PI),brassD,0,9.58,-0.039,{parent:frame,cast:false});
        const blocks=[];
        for(let i=0;i<rowAngles;i++){
          const a=(i+0.065)*Math.PI/rowAngles,b=(i+0.935)*Math.PI/rowAngles;
          const outer=1.947+(i===8||i===9?0.066:0);
          const points=[...Array.from({length:4},(_,k)=>{
            const x=a+(b-a)*k/3;return [Math.cos(x)*outer,9.6+Math.sin(x)*outer];
          }),...Array.from({length:4},(_,k)=>{
            const x=b+(a-b)*k/3;return [Math.cos(x)*1.63,9.6+Math.sin(x)*1.63];
          })];
          blocks.push([fossilPlate(points,[],0.244,0.010),[0xc3b394,0xcdbd9f,0xb6a489][i%3]]);
        }
        K.merge(blocks,K.vcol({roughness:0.71}),{parent:frame,cast:false}).position.z=0.003;
        K.add(new T.TorusGeometry(1.671,0.041,7,48,Math.PI),
          gilt,0,9.6,0.151,{parent:frame,cast:false});
      }
      for(const x of [-12.9,-6,6,12.9]){
        const pilaster=K.group(x,0,-11.53,0,facade);
        pilaster.name='Pilastra aparelhada da fachada';
        masonry(pilaster,0.922,7.407,0.29,marbleV,0,7.931,0.004,0.032);
        masonry(pilaster,0.54,6.86,0.047,stoneEdge,0,7.89,0.160,0.026);
        masonry(pilaster,1.11,0.205,0.424,marbleV,0,4.391,0.034,0.047);
        masonry(pilaster,1.113,0.141,0.417,brassD,0,11.523,0.062,0.036);
        masonry(pilaster,1.168,0.162,0.477,stoneEdge,0,11.683,0.078,0.037);
      }
      masonry(facade,30.39,0.17,0.343,stoneEdge,0,4.505,-11.440,0.043);
      masonry(facade,30.40,0.119,0.386,marbleV,0,4.581,-11.411,0.041);
      masonry(facade,30.51,0.160,0.51,stoneEdge,0,11.905,-11.42,0.035);
      masonry(facade,30.55,0.232,0.545,marbleV,0,12.204,-11.425,0.041);
      masonry(facade,30.65,0.078,0.584,brassD,0,12.105,-11.421,0.031);
      for(let i=0;i<60;i++)
        ornaments.push([museumPanel(0.218,0.108,0.107,0.023).translate(-14.79+i*0.501,11.989,-11.18),0xbca98b]);
      K.merge(ornaments,K.vcol({roughness:0.65}),{parent:facade,cast:false}).name='Dentículos da fachada';
      const title=K.group(0,11.42,-11.42,0,facade);
      title.name='Inscrição do Museu';
      masonry(title,11.43,0.57,0.159,stoneEdge,0,0,-0.065,0.045);
      masonry(title,11.21,0.394,0.056,stoneShadow,0,0,0.012,0.028);
      K.sign('MVSEVM · HISTORIAE · NATVRALIS',10.98,0.37,0,0,0.047,{parent:title,color:'#eecc88',size:53,w:1024,h:82});

      const roof=K.group(0,0,0);
      roof.name='Abóbada de ferro e vidro';
      const rimY=12.4, reach=15, rise=4.5, front=-7.60, rear=-12.03;
      const point=(u,z,radius=0)=>[Math.cos(Math.PI*u)*(reach+radius),rimY+Math.sin(Math.PI*u)*(rise+radius),z];
      const glassMat=K.mat(0x7296ac,{roughness:0.15,metalness:0.28,transparent:true,opacity:0.24,
        side:T.DoubleSide,depthWrite:false,emissive:0x101d2a,emissiveIntensity:0.38});
      const ribs=[], braces=[], cerco=[];
      const archZ=[rear,-10.60,-9.09,front];
      archZ.forEach((z,i)=>{
        const vertices=Array.from({length:45},(_,k)=>point(k/44,z));
        ribs.push([boneCurve(vertices,[0.062,0.062],61,7),i===0||i===3?0x333943:0x454851]);
      });
      const panes=new T.BufferGeometry(), verts=[], uv=[], ix=[];
      const divisions=22;
      for(let x=0;x<divisions;x++)for(let z=0;z<3;z++){
        const u0=(x+0.028)/divisions,u1=(x+0.972)/divisions;
        const z0=archZ[z]+0.052,z1=archZ[z+1]-0.052;
        const n=verts.length/3;
        for(let k=0;k<=3;k++){
          const u=T.MathUtils.lerp(u0,u1,k/3);
          verts.push(...point(u,z0,0.019),...point(u,z1,0.019));
          uv.push(u,0,u,1);
          if(k<3){
            const a=n+k*2;
            ix.push(a,a+1,a+2,a+2,a+1,a+3);
          }
        }
      }
      panes.setAttribute('position',new T.Float32BufferAttribute(verts,3));
      panes.setAttribute('uv',new T.Float32BufferAttribute(uv,2));panes.setIndex(ix);panes.computeVertexNormals();
      K.add(panes,glassMat,0,0,0,{parent:roof,cast:false}).name='66 painéis da cobertura';
      for(let i=0;i<=divisions;i++){
        const u=i/divisions;
        braces.push([boneG(point(u,rear),point(u,front),i%2?0.032:0.045,i%2?0.032:0.045),i%2?0x424751:0x333943]);
      }
      for(const [i,z] of archZ.entries())for(let j=0;j<=divisions;j+=2){
        const p=point(j/divisions,z,0.021);
        cerco.push([new T.SphereGeometry(0.077,6,4).scale(0.95,0.65,0.89).translate(...p),i%2?0x817467:0x655d55]);
      }
      K.merge(ribs,rodMat,{parent:roof,cast:false}).name='Quatro arcos da abóbada';
      K.merge(braces,rodMat,{parent:roof,cast:false}).name='Travessas da cobertura';
      K.merge(cerco,rodMat,{parent:roof,cast:false}).name='Uniões rebitadas da cobertura';
      for(const s of [-1,1]){
        masonry(roof,0.202,0.124,4.67,frameMat,s*14.99,12.36,(rear+front)/2,0.044);
        masonry(roof,0.245,0.063,4.62,brassD,s*14.99,12.294,(rear+front)/2,0.026);
      }
    }

    // ------------------------------------------------------------ colunas de mármore e entablamento
    {
      const colonnade=K.group(0,0,0);
      colonnade.name='Colunata de mármore';
      const shaftProfile=[[0.397,0.77],[0.392,1.0],[0.385,3.0],[0.372,6.4],[0.354,9.5],[0.349,11.14]];
      const shaft=new T.LatheGeometry(shaftProfile.map(p=>new T.Vector2(...p)),112);
      const pos=shaft.attributes.position;
      for(let i=0;i<pos.count;i++){
        const x=pos.getX(i),y=pos.getY(i),z=pos.getZ(i),a=Math.atan2(x,z);
        const groove=0.045*(1-Math.cos(a*16))*(0.97+Math.sin((y-0.7)/11*Math.PI)*0.034);
        pos.setXYZ(i,x*(1-groove),y,z*(1-groove));
      }
      shaft.computeVertexNormals();
      for(const [i,x] of [-14.3,-10.4,10.4,14.3].entries()){
        const column=K.group(x,0,-7.6,0,colonnade);
        column.name='Coluna canelada '+(i+1);
        masonry(column,1.11,0.151,1.09,stoneShadow,0,0.085,0,0.045);
        masonry(column,1.05,0.304,1.028,stoneEdge,0,0.264,0,0.064);
        masonry(column,1.13,0.072,1.125,marble,0,0.435,0,0.038);
        K.lathe([[0,0],[0.50,0],[0.512,0.059],[0.485,0.119],[0.418,0.161],[0.411,0.224],[0.383,0.273]],
          marble,0,0.477,0,{parent:column,cast:false},31);
        K.add(shaft,marbleV,0,0,0,{parent:column});
        const head=K.group(0,11.07,0,0,column);
        head.name='Capitel com volutas '+(i+1);
        K.lathe([[0.341,0],[0.366,0.031],[0.373,0.087],[0.399,0.134],[0.463,0.22],
          [0.481,0.29],[0.474,0.331],[0,0.331]], stoneEdge,0,0,0,{parent:head},30);
        K.lathe([[0.354,0.04],[0.368,0.072],[0.368,0.093],[0.359,0.105]],brassD,0,0,0,{parent:head},30);
        const scrolls=[];
        for(let turn=0;turn<4;turn++)for(const side of [-1,1]){
          const angle=turn*Math.PI/2;
          const spiral=Array.from({length:17},(_,j)=>{
            const u=j/16,a=j*0.586,r=0.012+u*0.091;
            return [side*0.279+Math.cos(a)*r,0.255+Math.sin(a)*r,0.413+u*0.019];
          });
          scrolls.push([boneCurve(spiral,[0.017,0.026,0.021],22,6).rotateY(angle),0xb49e7b]);
        }
        K.merge(scrolls,K.vcol({roughness:0.54}),{parent:head,cast:false});
        masonry(head,1.019,0.108,1.011,marble,0,0.399,0,0.042);
        masonry(head,1.21,0.069,1.185,brassD,0,0.479,0,0.024);
        masonry(head,1.228,0.129,1.181,marbleV,0,0.556,0,0.039);
        K.colR(x,-7.6,0.45);
      }
      const cornice=K.group(0,0,-7.60,0,colonnade);
      cornice.name='Entablamento com friso de pedra';
      masonry(cornice,29.82,0.23,0.869,marbleV,0,11.784,0,0.046);
      masonry(cornice,29.90,0.078,0.927,brassD,0,11.923,0,0.020);
      masonry(cornice,29.76,0.26,0.841,stoneEdge,0,12.080,0,0.035);
      masonry(cornice,30.0,0.104,0.989,marbleV,0,12.307,0,0.043);
      masonry(cornice,30.10,0.081,1.034,marble,0,12.389,0,0.028);
      const dental=[];
      for(let i=0;i<52;i++)for(const side of [-1,1])
        dental.push([museumPanel(0.25,0.087,0.077,0.019).translate(-14.70+i*0.574,12.232,side*0.454),side>0?0xcab698:0xb2a68f]);
      K.merge(dental,K.vcol({roughness:0.68}),{parent:cornice,cast:false});
    }
    {
      const bannerTex=K.canvasTex(256,768,(ctx,w,h)=>{
        ctx.fillStyle='#751326';ctx.fillRect(0,0,w,h);
        for(let x=0;x<w;x+=3){
          ctx.fillStyle=x%9===0?'rgba(251,216,180,.053)':'rgba(31,11,20,.092)';
          ctx.fillRect(x,0,1,h);
        }
        ctx.strokeStyle='#b38446';ctx.lineWidth=4;
        ctx.strokeRect(16,18,w-32,h-95);
        ctx.strokeRect(23,25,w-46,h-108);
        ctx.fillStyle='#e4b664';ctx.textAlign='center';ctx.font='700 45px Georgia';
        [...'GALA'].forEach((letter,i)=>ctx.fillText(letter,w/2,331+72*i));
        ctx.strokeStyle='#d3a156';ctx.lineWidth=5;
        ctx.beginPath();
        for(let j=0;j<=130;j++){
          const a=j/130*15.3,r=2.4+j/130*0.24*216;
          const x=w/2+Math.cos(a)*r,y=170+Math.sin(a)*r;
          if(j===0)ctx.moveTo(x,y);else ctx.lineTo(x,y);
        }
        ctx.stroke();
        ctx.strokeStyle='#9c5f3a';ctx.lineWidth=3;ctx.beginPath();
        ctx.ellipse(w/2,170,65,68,0,0,Math.PI*2);ctx.stroke();
      });
      const cloth=K.texMat(bannerTex,{relief:0.12,roughness:0.91,side:T.DoubleSide});
      for(const [i,x] of [-12.35,12.35].entries()){
        const banner=K.group(x,9.36,-7.25);
        banner.name=i===0?'Estandarte oeste da gala':'Estandarte leste da gala';
        const mesh=new T.PlaneGeometry(1.43,4.80,30,26),p=mesh.attributes.position;
        for(let j=0;j<p.count;j++){
          const px=p.getX(j),py=p.getY(j),distance=1-(py+2.4)/4.8;
          const tail=Math.min(1,Math.max(0,(distance-0.82)/0.18));
          p.setXYZ(j,px,py+tail*Math.abs(px)*0.34,
            Math.sin(px*24+py*1.13)*0.042*(0.16+distance*0.84)+Math.cos(py*1.16)*0.013);
        }
        mesh.computeVertexNormals();
        K.add(mesh,cloth,0,0,0,{parent:banner,cast:false});
        K.cyl(0.023,0.023,1.57,brassD,0,2.408,0,{parent:banner,rz:Math.PI/2,cast:false},9);
        for(const side of [-1,1]){
          K.sphere(0.043,gilt,side*0.799,2.408,0,{parent:banner,cast:false},9,6);
          K.add(boneG([side*0.599,2.401,0],[side*0.599,2.594,-0.065],0.008,0.009),
            brassD,0,0,0,{parent:banner,cast:false});
        }
      }
    }

    // ------------------------------------------------------------ mezanino, balaustrada e escadaria dupla
    const MY=3.6;
    {
      const mezz=K.group(0,0,0);
      mezz.name='Mezanino do Museu';
      masonry(mezz,29.54,0.276,3.731,marbleV,0,MY-0.145,-9.9,0.028);
      masonry(mezz,5.164,0.284,1.494,marbleV,0,MY-0.149,-7.3,0.028);
      const parq=K.canvasTex(512,512,(ctx,w,h)=>{
        const rng=K.rng(496);
        for(let y=0;y<4;y++)for(let i=0;i<16;i++){
          const x=i*32,v=87+rng()*22, height=128;
          ctx.fillStyle=`rgb(${v+36},${v},${v-22})`;ctx.fillRect(x,y*height,32,height);
          for(let j=0;j<13;j++){
            const xx=x+1+rng()*30,k=rng()*8-4;
            ctx.strokeStyle=j%3===0?'rgba(203,143,93,.25)':'rgba(57,34,24,.17)';
            ctx.lineWidth=0.55+rng()*0.88;ctx.beginPath();ctx.moveTo(xx,y*height);
            ctx.bezierCurveTo(xx+k,y*height+37,xx-k,y*height+94,xx+1,(y+1)*height);ctx.stroke();
          }
          ctx.lineWidth=1.4;ctx.strokeStyle='rgba(51,25,21,.55)';ctx.strokeRect(x,y*height,32,height);
        }
      },[7,1]);
      K.floor(-14.8,-11.6,14.8,-8.0,parq,{y:MY+0.005,parent:mezz,m:{relief:0.32,roughness:0.47}}).name='Parquet do mezanino';
      const carpet=K.mat(0x601525,{roughness:0.86});
      const runnerBase=K.mat(0x371421,{roughness:0.92});
      K.add(new T.PlaneGeometry(5.19,1.398).rotateX(-Math.PI/2),carpet,0,MY+0.008,-7.30,
        {parent:mezz,cast:false}).name='Passadeira do patamar';
      for(const z of [-7.90,-6.70])
        masonry(mezz,5.15,0.014,0.032,brassD,0,MY+0.012,z,0.006);
      masonry(mezz,29.60,0.169,0.148,marbleV,0,MY-0.215,-8.004,0.022);
      masonry(mezz,29.65,0.065,0.190,brassD,0,MY-0.138,-7.968,0.019);
      const wall=stoneBox(29.58,MY-0.3,0.20,0,(MY-0.3)/2,-8.18);
      wall.name='Parede sob o mezanino';
      mezz.add(wall);
      const baluster= new T.LatheGeometry([[0,0],[0.069,0],[0.069,0.047],[0.056,0.07],
        [0.037,0.134],[0.031,0.19],[0.044,0.274],[0.058,0.351],[0.049,0.436],
        [0.031,0.499],[0.027,0.623],[0.040,0.665],[0.054,0.687],[0.054,0.735],[0,0.735]]
        .map(p=>new T.Vector2(...p)),10);
      const rails=K.group(0,0,0,0,mezz);
      rails.name='Balaustradas do mezanino';
      const fixed=[];
      for(let x=-14.6;x<=14.6;x+=0.3)if(Math.abs(x)>3.27)fixed.push([x,MY,-8.0]);
      for(let i=0;i<7;i++)for(const side of [-1,1])fixed.push([side*(0.69+i*0.294),MY,-6.62]);
      for(const side of [-1,1])for(let z=-11.4;z<=-8.1;z+=0.3)fixed.push([side*14.7,MY,z]);
      K.inst(baluster,marbleV,fixed,{parent:rails,cast:false}).name='Balaústres fixos do mezanino';
      for(const side of [-1,1]){
        masonry(rails,11.48,0.100,0.188,marble,side*9.0,MY+0.778,-8.0,0.029);
        masonry(rails,11.47,0.025,0.194,brassD,side*9.0,MY+0.719,-8.0,0.012);
        masonry(rails,1.91,0.092,0.201,marble,side*1.62,MY+0.778,-6.62,0.027);
        masonry(rails,1.90,0.026,0.211,brassD,side*1.62,MY+0.724,-6.62,0.010);
        masonry(rails,0.126,0.103,3.43,marble,side*14.7,MY+0.778,-9.751,0.026);
        masonry(rails,0.134,0.025,3.45,brassD,side*14.7,MY+0.725,-9.749,0.012);
      }
      const nosing=new T.CylinderGeometry(0.011,0.011,0.916,8).rotateX(Math.PI/2);
      const count=18, foot=9.15, landing=2.60, run=(foot-landing)/count, rise=MY/count;
      const treadGeo=museumPanel(run-0.016,0.055,1.402,0.016);
      treadGeo.computeBoundingBox();
      for(const side of [-1,1]){
        const stairs=K.group(0,0,0,0,mezz);
        stairs.name=side<0?'Escada oeste do mezanino':'Escada leste do mezanino';
        // O link de subida e as caixas registradas abaixo definem a passagem.
        stairs.userData.noCol=true;
        const supports=[], carpets=[], caps=[], posts=[];
        for(let i=0;i<count;i++){
          const x=side*(foot-(i+0.5)*run), y=(i+0.5)*rise;
          supports.push([x,(y-0.031)/2,-7.302,0,[run-0.002,y-0.031,1.384]]);
          K.add(treadGeo,marble,x,y-treadGeo.boundingBox.max.y,-7.301,{parent:stairs,cast:false})
            .name='Pisada '+String(i+1).padStart(2,'0');
          carpets.push([x,y+0.006,-7.302,0,[run-0.002,0.011,0.91]]);
          caps.push([x+side*(run/2-0.029),y+0.021,-7.302]);
          posts.push([x,y,-6.665]);
        }
        K.inst(new T.BoxGeometry(1,1,1),stoneEdge,supports,{parent:stairs,cast:false}).name='Pedra dos espelhos';
        K.inst(new T.BoxGeometry(1,1,1),carpet,carpets,{parent:stairs,cast:false}).name='Passadeira dos dezoito degraus';
        K.inst(nosing,gilt,caps,{parent:stairs,cast:false}).name='Varetas de latão da passadeira';
        K.inst(baluster,marbleV,posts,{parent:stairs,cast:false}).name='Balaústres do lance';
        for(const [y,r,m] of [[0.77,0.050,marble],[0.714,0.016,brassD]]){
          const points=[[side*foot,y,-6.666],[side*(foot-run/2),rise/2+y,-6.666],
            [side*(landing+run/2),MY-rise/2+y,-6.666],[side*landing,MY+y,-6.666]];
          K.add(boneCurve(points,[[r*1.5,r*0.68],[r*1.5,r*0.68]],20,7),m,0,0,0,{parent:stairs,cast:false});
        }
        const apron=[[side*foot,0.012],[side*foot,0.110],[side*landing,MY],[side*landing,MY-0.18]];
        K.add(fossilPlate(apron,[],0.084,0.011),runnerBase,0,0,-6.576,{parent:stairs,cast:false});
        for(const [x,y] of [[side*(foot+0.032),0],[side*(landing-0.032),MY]]){
          masonry(stairs,0.454,0.106,0.445,stoneEdge,x,y+0.063,-6.657,0.037);
          masonry(stairs,0.351,0.799,0.339,marbleV,x,y+0.501,-6.657,0.036);
          masonry(stairs,0.444,0.069,0.436,marble,x,y+0.918,-6.657,0.035);
          K.cyl(0.098,0.127,0.072,brassD,x,y+0.972,-6.657,{parent:stairs,cast:false},12);
          K.sphere(0.114,gilt,x,y+1.075,-6.657,{parent:stairs,cast:false},15,9);
        }
      }
    }
    K.col(-8.7,-8.1,-3.2,-6.5);K.col(3.2,-8.1,8.7,-6.5);K.col(-3.2,-8.1,3.2,-6.5);
    K.col(-13,-8.0,-3.2,-6.6,1);K.col(3.2,-8.0,13,-6.6,1);
    // tribuna do leiloeiro na frente do patamar
    const lecternWood = K.mat(0x3c231c, { roughness: 0.48 });
    const lecternInset = K.mat(0x251713, { roughness: 0.65 });
    const tabletop = (group, width, depth, height, material = lecternWood) =>
      K.add(museumPanel(width, 0.046, depth, 0.022), material, 0, height, 0, { parent: group });
    const stageMaterial = K.texMat(K.canvasTex(256, 128, (g, w, h) => {
      const rng = K.rng(442);
      g.fillStyle = '#621c31'; g.fillRect(0, 0, w, h);
      const pixels = g.getImageData(0, 0, w, h);
      for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
        const i = (x + y * w) * 4, grain = (rng() - 0.5) * 15 + (x % 4 === 0 ? 5 : 0);
        pixels.data[i] += grain; pixels.data[i + 1] += grain * 0.48; pixels.data[i + 2] += grain * 0.64;
      }
      g.putImageData(pixels, 0, 0);
    }, [3, 2]), { relief: 0.16, roughness: 0.96, envMapIntensity: 0.14, emissive: 0x280711, emissiveIntensity: 0.17 });
    {
      const lectern = K.group(0, MY, -6.9);
      lectern.name = 'Tribuna do leiloeiro';
      K.add(museumPanel(1.28, 0.094, 0.66, 0.052), lecternWood, 0, 0.059, 0, { parent: lectern });
      K.add(museumPanel(1.17, 1.03, 0.54, 0.063), lecternWood, 0, 0.616, 0, { parent: lectern });
      K.add(museumPanel(1.01, 0.82, 0.031, 0.047), brassD, 0, 0.63, 0.28, { parent: lectern });
      K.add(museumPanel(0.93, 0.74, 0.027, 0.026), lecternInset, 0, 0.63, 0.296, { parent: lectern });
      for (const x of [-0.51, 0.51]) {
        K.add(museumPanel(0.053, 0.92, 0.036, 0.018), brassD, x, 0.64, 0.302, { parent: lectern });
        for (const y of [0.18, 1.105])
          K.add(museumPanel(0.106, 0.069, 0.057, 0.02), gilt, x, y, 0.3, { parent: lectern });
      }
      const medallion = K.group(0, 0.65, 0.31, 0, lectern);
      medallion.name = 'Medalhão de amonite da tribuna';
      K.cyl(0.247, 0.247, 0.033, brassD, 0, 0, 0, { parent: medallion, rx: Math.PI / 2 }, 24);
      K.torus(0.213, 0.011, gilt, 0, 0, 0.023, { parent: medallion }, 5, 24);
      const spiral = Array.from({ length: 28 }, (_, i) => {
        const a = i * 0.52, r = 0.011 + i / 27 * 0.144;
        return [Math.cos(a) * r, Math.sin(a) * r, 0.031];
      });
      K.add(boneCurve(spiral, [0.009, 0.009, 0.015], 40, 5), gilt, 0, 0, 0, { parent: medallion, cast: false });
      K.sign('LEILÃO', 0.67, 0.16, 0, 0.319, 0.317,
        { parent: lectern, color: '#e1bc71', size: 55, w: 384, h: 76 });
      const desk = K.group(0, 1.174, -0.061, 0, lectern);
      desk.rotation.x = 0.16;
      tabletop(desk, 1.32, 0.64, 0, lecternWood);
      K.add(museumPanel(1.34, 0.037, 0.064, 0.014), brassD, 0, 0.013, -0.303, { parent: desk });
      K.add(museumPanel(1.14, 0.019, 0.472, 0.012), lecternInset, 0, 0.025, 0.006, { parent: desk });
      const mic = K.group(0.30, 0.03, -0.10, 0, desk);
      mic.name = 'Microfone da tribuna';
      K.cyl(0.067, 0.077, 0.023, K.iron, 0, 0.012, 0, { parent: mic }, 12);
      K.add(boneCurve([[0,0.022,0],[0,0.165,0.008],[0.015,0.27,0.058],[0.04,0.307,0.10]],
        [0.012,0.010,0.008], 18, 7), K.iron, 0, 0, 0, { parent: mic });
      K.add(new T.SphereGeometry(1, 12, 8).scale(0.028,0.033,0.042), M.black,
        0.042, 0.316, 0.109, { parent: mic });
      K.cyl(0.075, 0.081, 0.033, lecternWood, -0.30, 0.043, -0.068, { parent: desk }, 12);
      K.cyl(0.057, 0.057, 0.009, brassD, -0.30, 0.062, -0.068, { parent: desk }, 12);
      K.col(-0.65, -7.2, 0.65, -6.6, 1);
    }
    {
      const curtain = K.group(0, 0, -6.533);
      curtain.name = 'Cortina plissada do palco';
      const folds = (x0, width, top, bottom, period, drop) => {
        const columns = Math.ceil(width / period * 8), rows = 11;
        const positions = [], uv = [], indices = [];
        for (let j = 0; j <= rows; j++) {
          const u = j / rows;
          for (let i = 0; i <= columns; i++) {
            const v = i / columns, x = x0 + width * v;
            const phase = (x - x0) * 2 * Math.PI / period + 0.2 * Math.sin(u * 12 + x);
            const slack = Math.sin(v * Math.PI);
            positions.push(x + Math.sin(phase) * 0.026 * u,
              T.MathUtils.lerp(bottom - drop * slack, top, u),
              0.017 + Math.sin(phase) * (0.035 + 0.039 * (1 - u)) + drop * slack * 0.39);
            uv.push(v * width * 0.49, u);
            if (i < columns && j < rows) {
              const a = i + j * (columns + 1), b = a + columns + 1;
              indices.push(a, a + 1, b, a + 1, b + 1, b);
            }
          }
        }
        const geo = new T.BufferGeometry();
        geo.setAttribute('position', new T.Float32BufferAttribute(positions, 3));
        geo.setAttribute('uv', new T.Float32BufferAttribute(uv, 2));
        geo.setIndex(indices);
        geo.computeVertexNormals();
        return geo;
      };
      for (const s of [-1, 1]) {
        K.add(folds(s < 0 ? -3.2 : -0.031, 3.231, 3.265, 0.311, 0.229, 0.08), stageMaterial,
          0, 0, 0, { parent: curtain }).name = s < 0 ? 'Pano esquerdo' : 'Pano direito';
      }
      const fringeMat = K.mat(0xb5813e, { roughness: 0.87, metalness: 0.19 });
      for (let i = 0; i < 3; i++) {
        const x = -3.2 + i * 2.13;
        K.add(folds(x, 2.17, 3.24, 2.996, 0.197, 0.16), stageMaterial, 0, 0, 0.104, { parent: curtain });
        const fringe = Array.from({ length: 13 }, (_, j) => {
          const u = j / 12, slack = Math.sin(u * Math.PI);
          return [x + u * 2.17, 2.996 - slack * 0.16, 0.217 + slack * 0.025];
        });
        K.add(boneCurve(fringe, [0.016,0.019,0.016], 24, 6), fringeMat, 0, 0, 0, { parent: curtain, cast: false });
      }
      K.add(museumPanel(6.49, 0.119, 0.155, 0.037), brassD, 0, 3.3, 0.079, { parent: curtain });
    }

    // ------------------------------------------------------------ telão do leilão
    const telTex = K.canvasTex(1024, 512, () => { });
    let bid = 1250000, hacked = false, telFlash = 0, projectionStatus;
    const drawTel = () => {
      const g = telTex.image.getContext('2d'), w = 1024, h = 512;
      const gr = g.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, hacked ? '#4a0008' : '#0a1430'); gr.addColorStop(1, hacked ? '#1a0004' : '#121e44'); g.fillStyle = gr; g.fillRect(0, 0, w, h);
      g.strokeStyle = hacked ? '#ff3040' : '#d9a441'; g.lineWidth = 8; g.strokeRect(14, 14, w - 28, h - 28);
      g.fillStyle = 'rgba(255,255,255,.06)'; g.fillRect(40, 60, 380, 380);
      g.strokeStyle = 'rgba(233,205,149,.25)'; g.lineWidth = 2;
      for (let x = 60; x < 410; x += 27) { g.beginPath(); g.moveTo(x,75); g.lineTo(x,426); g.stroke(); }
      for (let y = 75; y < 430; y += 27) { g.beginPath(); g.moveTo(60,y); g.lineTo(408,y); g.stroke(); }
      g.fillStyle = '#e5c796'; g.beginPath(); g.moveTo(80,226);
      g.bezierCurveTo(58,142,153,113,206,148); g.bezierCurveTo(243,167,237,194,288,203);
      g.quadraticCurveTo(343,207,369,243); g.lineTo(351,269); g.lineTo(312,253);
      g.lineTo(269,266); g.lineTo(220,251); g.bezierCurveTo(163,284,124,291,84,253); g.closePath();
      g.moveTo(133,211); g.bezierCurveTo(121,231,139,251,169,239); g.bezierCurveTo(193,224,187,195,158,194);
      g.quadraticCurveTo(135,194,133,211); g.closePath();
      g.moveTo(247,222); g.bezierCurveTo(218,218,221,242,242,249); g.quadraticCurveTo(268,242,247,222); g.closePath();
      g.fill('evenodd');
      g.fillStyle = '#f5d5a1'; g.beginPath(); g.moveTo(299,252); g.quadraticCurveTo(293,328,254,360);
      g.quadraticCurveTo(275,300,269,261); g.closePath(); g.fill();
      g.strokeStyle = '#c6a778'; g.lineWidth = 14;
      g.beginPath(); g.moveTo(108,257); g.bezierCurveTo(125,337,198,342,270,308); g.stroke();
      g.fillStyle = '#d8b888'; g.font = '700 15px Arial'; g.textAlign = 'left'; g.fillText('27 / EXPOSIÇÃO', 70, 402);
      g.textAlign = 'left'; g.fillStyle = hacked ? '#ffb0b8' : '#d9a441'; g.font = '700 46px Georgia'; g.fillText('LOTE 27', 470, 100);
      g.fillStyle = '#f3ecdc'; g.font = 'italic 34px Georgia'; g.fillText('Crânio de Smilodon fatalis', 470, 150); g.font = '24px Georgia'; g.fillText('Pleistoceno · Lagoa Santa, MG', 470, 188);
      g.fillStyle = hacked ? '#ff6070' : '#9fc0ff'; g.font = '700 28px Arial'; g.fillText(hacked ? 'LANCE CONFIRMADO' : 'LANCE ATUAL', 470, 262);
      g.fillStyle = hacked ? '#ff2a3a' : '#ffffff'; g.font = '700 84px Arial'; g.fillText('R$ ' + (hacked ? 9900000 : bid).toLocaleString('pt-BR'), 460, 350, 510);
      g.fillStyle = '#c8c0b0'; g.font = '26px Arial'; g.fillText(hacked ? 'PALETA 007 · ARREMATADO' : 'paleta 1' + (bid / 50000 % 40 + 10), 470, 400);
      g.fillStyle = hacked ? '#ff3040' : '#d9a441'; g.fillRect(14, h - 62, w - 28, 48); g.fillStyle = '#101014'; g.font = '700 24px Arial'; g.fillText('GALA BENEFICENTE · MUSEU DE HISTÓRIA NATURAL · RENDA REVERTIDA À PESQUISA', 40, h - 30, w - 80);
      telTex.needsUpdate = true;
    };
    drawTel();
    const telMat = new T.MeshBasicMaterial({ map: telTex, toneMapped: false, color: new T.Color(1.15, 1.15, 1.15) });
    {
      const screen = K.group(0, 7.0, -11.43);
      screen.name = 'Telão do leilão';
      K.add(museumPanel(7.80, 3.99, 0.184, 0.084), lecternInset, 0, 0, -0.060, { parent: screen });
      K.add(new T.PlaneGeometry(7.4, 3.7), telMat, 0, 0, 0.036, { parent: screen, cast: false }).name = 'Imagem do telão';
      for (const side of [-1,1]) {
        K.add(museumPanel(7.72,0.104,0.13,0.037),brassD,0,side*1.907,0.057,{parent:screen});
        K.add(museumPanel(0.105,3.75,0.13,0.028),brassD,side*3.77,0,0.057,{parent:screen});
        for(const y of [-1.78,1.78])
          K.cyl(0.026,0.026,0.013,gilt,side*3.77,y,0.134,{parent:screen,rx:Math.PI/2},6);
      }
      K.add(new T.TorusGeometry(3.95, 0.075, 6, 34, Math.PI), brassD, 0, 1.963, 0.03,
        { parent: screen, cast: false, s: [1, 0.5, 1] });
    }
    K.halo(0, 7.0, -11.2, 4.6, 0x6f8fff, 0.22);
    const telLight = K.plight(0, 6.0, -9.3, 0x9fb8ff, 1.2, 9);
    let bidT = 0;
    K.tick(dt => {
      if (hacked) {
        telFlash += dt;
        const pulse = Math.sin(telFlash * (telFlash < 1.2 ? 31 : 6));
        telMat.color.setScalar(pulse > 0 ? 1.35 : telFlash < 1.2 ? 0.57 : 0.88);
        return;
      }
      if ((bidT += dt) >= 3.5) {
        bidT = 0;
        bid = bid >= 2000000 ? 1250000 : bid + 50000;
        drawTel();
      }
    });
    K.tell('telao', live => {
      hacked = true;
      telFlash = live ? 0 : 1.2;
      drawTel();
      telLight.color.set(0xff3040);
      projectionStatus?.(true);
    }, () => {
      hacked = false;
      drawTel();
      telMat.color.setScalar(1.15);
      telLight.color.set(0x9fb8ff);
      projectionStatus?.(false);
    });

    // ------------------------------------------------------------ galeria de fósseis (mezanino)
    const galleryStone = K.mat(0xa38b65, { roughness: 0.86 });
    const galleryFossil = K.vcol({ roughness: 0.73 });
    const mountToWall = (group, offset) => {
      for (const x of [-offset, offset]) {
        K.add(museumPanel(0.116, 0.39, 0.46, 0.034), K.iron, x, 0, -0.22, { parent: group });
        K.add(museumPanel(0.158, 0.47, 0.04, 0.022), brassD, x, 0, -0.022, { parent: group });
      }
    };
    const fossilSlab = (name, x, y, z, outline, thickness) => {
      const group = K.group(x, y, z);
      group.name = name;
      mountToWall(group, 1.06);
      K.add(fossilPlate(outline, [], thickness, 0.033), galleryStone, 0, 0, 0, { parent: group });
      return group;
    };
    const ammonite = (group, radius, turn, label) => {
      const shell = K.group(0, 0, 0, turn, group);
      shell.name = label;
      const end = 6.46 * Math.PI, wallSize = radius > 0.2;
      const section = u => {
        const a = u * end - 0.37, r = radius * 0.775 * Math.exp((u - 1) * 1.95);
        return [Math.cos(a) * r, Math.sin(a) * r, 0.012];
      };
      const coil = Array.from({ length: 66 }, (_, i) => section(i / 65));
      const profile = Array.from({ length: 9 }, (_, i) => {
        const radiusAt = Math.hypot(...section(i / 8).slice(0, 2));
        return [radiusAt * 0.162 + radius * 0.02, radiusAt * 0.285 + radius * 0.037];
      });
      const spiral = [[fossilSweep(coil, profile, wallSize ? 124 : 56, wallSize ? 8 : 6), 0x99754e]];
      const ribs = wallSize ? 48 : 20;
      for (let i = 1; i <= ribs; i++) {
        const u = i / (ribs + 1), p = section(u), a = u * end - 0.37;
        const r = Math.hypot(p[0], p[1]), width = r * 0.285 + radius * 0.037;
        const height = r * 0.162 + radius * 0.02;
        const points = [-0.88, -0.63, 0, 0.61, 0.88].map((offset, j) => [
          p[0] + Math.cos(a) * offset * width - Math.sin(a) * width * 0.31 * Math.sin(j * Math.PI / 4),
          p[1] + Math.sin(a) * offset * width + Math.cos(a) * width * 0.31 * Math.sin(j * Math.PI / 4),
          p[2] + height * (0.21 + 0.83 * Math.sin(j * Math.PI / 4)),
        ]);
        spiral.push([boneCurve(points, [width * 0.048, width * 0.102, width * 0.048], wallSize ? 6 : 4, wallSize ? 5 : 4),
          i % 5 === 0 ? 0xa98b62 : 0xbc9870]);
      }
      K.merge(spiral, galleryFossil, { parent: shell });
      return shell;
    };
    {
      const ich = fossilSlab('Laje do ictiossauro', -5.75, 6.31, -11.22,
        [[-1.72,-0.59],[-1.67,0.54],[-1.24,0.68],[-0.61,0.64],[-0.14,0.73],[0.43,0.70],[1.38,0.63],
          [1.67,0.36],[1.75,-0.30],[1.47,-0.64],[0.71,-0.69],[0.08,-0.64],[-0.82,-0.71],[-1.45,-0.65]], 0.135);
      const bones = [], flecks = [];
      const rib = (points, r, color, segments = 7) => bones.push([boneCurve(points, r, segments, 6), color]);
      const z = 0.096, inner = 0x5d432e, ochre = 0x8d6238, bone = 0xaf875a;
      const back = x => Math.sin(x * 2.55 + 0.18) * 0.14 + 0.079;
      for (let i = 0; i < 39; i++) {
        const x = -1.46 + i * 0.063, y = back(x), r = 0.019 + Math.sin(i * Math.PI / 49) * 0.027;
        bones.push([new T.CylinderGeometry(r, r * 0.95, 0.049, 7).rotateZ(-Math.PI / 2).translate(x, y, z),
          i % 3 === 0 ? inner : ochre]);
        if (i > 8 && i < 33) {
          const d = 0.11 + 0.21 * Math.sin((i - 8) * Math.PI / 26);
          rib([[x, y, z], [x + 0.049, y - d * 0.44, z + 0.014], [x + 0.088, y - d * 0.90, z + 0.01],
            [x + 0.151, y - d, z]], [0.011, 0.015, 0.005], bone);
        }
      }
      for (const side of [-1, 1]) {
        rib([[-1.23, back(-1.23), z], [-1.36, back(-1.31) + side * 0.17, z + 0.006],
          [-1.53, back(-1.37) + side * 0.33, z]], [0.016, 0.012, 0.003], ochre);
      }
      for (const x of [-0.8, 0.61]) {
        const y = back(x) - 0.11;
        rib([[x,y,z],[x-0.03,y-0.15,z],[x-0.12,y-0.21,z]], [0.017,0.033,0.019], inner);
        for (let i = 0; i < 5; i++) {
          const dx = i * 0.035 - 0.08;
          for (let j = 0; j < 4; j++) {
            bones.push([new T.SphereGeometry(1, 6, 4).scale(0.011 - j * 0.0015, 0.019 - j * 0.002, 0.009)
              .translate(x - 0.076 + dx - j * 0.019, y - 0.212 - j * 0.036 - 0.016 * Math.sin(i), z + 0.004), ochre]);
          }
        }
      }
      const eyeSocket = [[[1.06,0.169],[1.135,0.215],[1.21,0.177],[1.203,0.111],[1.117,0.09],[1.066,0.12]]];
      bones.push([fossilPlate([[0.924,0.102],[0.961,0.203],[1.088,0.268],[1.225,0.225],[1.296,0.156],
        [1.59,0.128],[1.58,0.091],[1.27,0.069],[1.049,0.021]], eyeSocket, 0.035, 0.009).translate(0, 0, z + 0.009), inner]);
      rib([[1.0,0.081,z],[1.19,0.006,z+0.01],[1.47,0.047,z],[1.58,0.096,z]], [0.039,0.037,0.009], ochre);
      for (let i = 0; i < 10; i++) {
        const x = 1.214 + 0.033 * i;
        rib([[x,0.10,z+0.018],[x-0.009,0.079,z+0.02],[x-0.017,0.069,z+0.02]], [0.008,0.005,0.001], bone, 4);
      }
      const rand = K.rng(883);
      for (let i = 0; i < 62; i++) {
        const x = (rand() - 0.5) * 3, y = (rand() - 0.5) * 1.18;
        const size = 0.008 + rand() * 0.032;
        flecks.push([new T.DodecahedronGeometry(1, 0).scale(size * 1.67, size, size * 0.26)
          .rotateZ(rand() * 6).translate(x, y, 0.077), i % 5 === 0 ? 0xb69b6f : 0x817055]);
      }
      K.merge(bones, galleryFossil, { parent: ich }).name = 'Ictiossauro em relevo';
      K.merge(flecks, galleryFossil, { parent: ich, cast: false });
      K.add(museumPanel(1.96, 0.243, 0.045, 0.022), brassD, 0, -0.825, 0.059, { parent: ich });
      K.sign('Ichthyosaurus · Jurássico', 1.88, 0.18, 0, -0.825, 0.087,
        { parent: ich, color: '#f3e0b8', bg: '#32251a', size: 40, w: 640, h: 64 });
      const am = K.group(5.75, 6.37, -11.21);
      am.name = 'Amonite de parede';
      mountToWall(am, 0.72);
      K.add(museumPanel(1.96, 1.83, 0.108, 0.085), oakDark, 0, 0, 0, { parent: am });
      K.add(museumPanel(1.78, 1.67, 0.076, 0.09), galleryStone, 0, 0, 0.046, { parent: am });
      const specimen = K.group(0.02, -0.04, 0.108, 0, am);
      ammonite(specimen, 0.79, 0, 'Espiral e nervuras da amonite');
      K.sign('Amonite · Cretáceo', 1.6, 0.2, 0, -0.97, 0.064,
        { parent: am, color: '#f3e0b8', bg: '#32251a', size: 46, w: 512, h: 64 });
    }
    const trilobite = (w, h) => {
      const parts = [], tone = 0x63513e, ridge = 0x916e48;
      const body = fossilSweep([[0,-h*0.49,0],[0,-h*0.26,0],[0,-h*0.06,0],[0,h*0.24,0],[0,h*0.49,0]],
        [[0.002, 0.002], [w*0.44, w*0.16], [w*0.50, w*0.19], [w*0.49, w*0.24], [w*0.13,w*0.085]], 13, 12);
      parts.push([body, tone]);
      for (let i = 0; i < 10; i++) {
        const y = h * (0.18 - i * 0.069), s = 1 - (i / 10) ** 2 * 0.74;
        for (const side of [-1, 1]) parts.push([boneCurve([[0,y,w*0.22],
          [side*w*0.22*s,y-h*0.014,w*0.205*s],[side*w*0.44*s,y-h*0.04,w*0.037]],
        [w*0.023,w*0.056,w*0.014], 6, 5), i % 3 ? ridge : 0x7d654b]);
      }
      for (const side of [-1, 1]) parts.push([new T.SphereGeometry(1, 8, 5).scale(w*0.098,h*0.127,w*0.088)
        .translate(side*w*0.255, h*0.299, w*0.164), 0x443729]);
      return K.juntar(parts);
    };
    const lowCase = (x, kind) => {
      const g = K.group(x, MY, -11.0);
      const isAmmonite = kind === 'am';
      g.name = isAmmonite ? 'Vitrine das amonites' : 'Vitrine dos trilobitas';
      const part = (w, h, d, r, m, dx, y, z) => K.add(museumPanel(w,h,d,r), m, dx,y,z, { parent: g });
      part(1.81,0.097,0.713,0.053,lacquer,0,0.057,0);
      part(1.72,0.715,0.644,0.06,lacquer,0,0.439,0);
      part(1.86,0.069,0.755,0.031,brassD,0,0.841,0);
      part(1.71,0.028,0.59,0.013,K.mat(0x1d322d,{roughness:0.91}),0,0.886,0);
      const pane = K.mat(0xaed6dc, { roughness: 0.19, transparent: true, opacity: 0.115, depthWrite: false, side: T.DoubleSide });
      K.add(new T.PlaneGeometry(1.72,0.62).rotateX(-Math.PI/2),pane,0,1.247,0,{parent:g,cast:false});
      for (const side of [-1,1]) {
        K.add(new T.PlaneGeometry(1.72,0.36),pane,0,1.066,side*0.309,{parent:g,cast:false});
        K.add(new T.PlaneGeometry(0.62,0.36).rotateY(Math.PI/2),pane,side*0.86,1.066,0,{parent:g,cast:false});
        part(1.73,0.026,0.035,0.011,brassD,0,1.248,side*0.308);
        part(0.034,0.027,0.621,0.009,brassD,side*0.856,1.248,0);
        for (const z of [-0.308,0.308]) part(0.026,0.364,0.025,0.009,lacquer,side*0.855,1.067,z);
      }
      const caption = isAmmonite ? 'AMONITES' : 'TRILOBITAS';
      part(0.65,0.115,0.026,0.012,brassD,0,0.65,0.329);
      K.sign(caption,0.62,0.096,0,0.65,0.349,{parent:g,bg:'#202923',color:'#e8d3a5',size:48,w:256,h:64});
      for (let i = 0; i < 6; i++) {
        const dx = -0.66 + i * 0.264, z = i % 2 ? 0.066 : -0.077;
        const lifted = K.group(dx, 0.926, z, (i % 2 ? -1 : 1) * (0.16 + i * 0.091), g);
        K.add(new T.DodecahedronGeometry(1,0).scale(0.104,0.047,0.115), galleryStone, 0, 0, 0, { parent: lifted });
        const fossil = K.group(0,0.043,0,0,lifted);
        fossil.rotation.x = -Math.PI * 0.38;
        if (isAmmonite) ammonite(fossil, 0.074 + (i * 17 % 5) * 0.006, 0, 'Amonite ' + (i + 1));
        else K.add(trilobite(0.089 + (i * 13 % 5) * 0.008, 0.126 + (i * 7 % 4) * 0.015),
          galleryFossil, 0, 0, 0, { parent: fossil }).name = 'Trilobita ' + (i + 1);
      }
      part(1.63,0.018,0.021,0.007,K.glow(0xffe9ba,1.6),0,1.227,-0.289);
      K.pool(x, -10.6, 0.9, 0xffe0b0, 0.25, MY + 0.02);
      K.col(x - 0.95, -11.4, x + 0.95, -10.6, 1);
    };
    lowCase(-8.8, 'am');
    lowCase(8.8, 'tri');
    {
      const base = K.group(-11.6, MY, -10.3);
      base.name = 'Pedestal do velociraptor';
      K.add(museumPanel(1.89,0.225,0.88,0.042), granite, 0,0.114,0,{parent:base});
      K.add(museumPanel(1.92,0.032,0.92,0.015), brassD, 0,0.25,0,{parent:base});
      K.add(museumPanel(1.86,0.054,0.86,0.021), galleryStone, 0,0.271,0,{parent:base});
      K.sign('Velociraptor', 1.0,0.16,0,0.151,0.461,{parent:base,color:'#dfc87e',size:50,w:512,h:80,bg:'#171e1a'});
      theropod(-11.9, MY + 0.3, -10.3, 0.3, false);
      K.col(-12.6, -10.8, -10.6, -9.8, 1);
    }
    {
      const g = K.group(11.6, MY, -10.0, -0.5);
      g.name = 'Crânio de tricerátops';
      K.add(museumPanel(1.46,0.745,1.27,0.077), granite,0,0.386,0,{parent:g});
      K.add(museumPanel(1.54,0.047,1.33,0.023), brassD,0,0.767,0,{parent:g,cast:false});
      K.add(museumPanel(1.50,0.047,1.26,0.021), galleryStone,0,0.804,0,{parent:g});
      const parts = [];
      const rim = [[-0.63,-0.41],[-0.81,-0.18],[-0.83,0.18],[-0.74,0.49],[-0.56,0.76],[-0.32,0.87],[-0.12,0.83],
        [0,0.74],[0.13,0.83],[0.39,0.85],[0.63,0.72],[0.79,0.49],[0.84,0.18],[0.76,-0.16],[0.62,-0.39],[0.25,-0.52],[-0.22,-0.52]];
      const frill = fossilPlate(rim, [], 0.09, 0.024);
      const vertices = frill.attributes.position;
      for (let i = 0; i < vertices.count; i++) {
        const x = vertices.getX(i);
        vertices.setZ(i, vertices.getZ(i) + 0.19 * x * x + 0.023 * Math.cos(x * 22));
      }
      frill.computeVertexNormals();
      parts.push([frill.rotateX(-0.3).translate(0, 1.23, -0.33), 0xa5845b]);
      for (const side of [-1, 1]) for (let i = 0; i < 4; i++) {
        const x = (0.16 + i * 0.193) * side, y = 0.67 - Math.abs(x) ** 1.9 * 0.46;
        parts.push([boneCurve([[x * 0.34,1.39,-0.205],[x * 0.67,1.49 + y * 0.41,-0.24 - y * 0.15],
          [x,1.25 + y,-0.253 - y * 0.29 + x * x * 0.19]],[0.014,0.032,0.005],8,6),i % 2 ? B2 : B1]);
      }
      for (let i = 1; i <= 11; i++) {
        const a = 0.06 + i * Math.PI / 12;
        const x = 0.825 * Math.cos(a), y = 0.81 * Math.sin(a);
        parts.push([boneCurve([[x,1.206+y,-0.29-y*0.29],[x*1.048,1.242+y*1.049,-0.29-y*0.32],
          [x*1.098,1.242+y*1.103,-0.29-y*0.41]],[0.068,0.041,0.012],6,7), B2]);
      }
      const cheeks = [[0,1.22,-0.42],[0,1.23,-0.14],[0,1.18,0.22],[0,1.05,0.51],[0,1.035,0.71]];
      parts.push([fossilSweep(cheeks, [[0.025,0.052],[0.35,0.33],[0.26,0.31],[0.16,0.15],[0.056,0.06]],17,14), fossilIvory]);
      for (const side of [-1,1]) {
        const cheekBone = [[side*0.27,1.22,0.12],[side*0.35,1.13,0.33],[side*0.16,0.97,0.57]];
        parts.push([boneCurve(cheekBone,[0.073,0.089,0.043],10,8),B2]);
        const horn = [[side*0.23,1.38,0.087],[side*0.29,1.57,0.26],[side*0.31,1.72,0.51],[side*0.29,1.76,0.73]];
        parts.push([boneCurve(horn, [0.111,0.093,0.05,0.003],18,11),fossilIvory]);
      }
      parts.push([boneCurve([[0,1.155,0.49],[0,1.294,0.556],[0,1.374,0.604]],[0.081,0.051,0.003],9,9),fossilIvory]);
      parts.push([boneCurve([[0,1.051,0.59],[0,1.026,0.747],[0,0.952,0.798]],[0.107,0.084,0.010],10,9),B3]);
      K.merge(parts, galleryFossil, {parent:g}).name = 'Franja óssea, chifres e bico';
      K.sign('Triceratops',0.96,0.157,0,0.43,0.651,{parent:g,color:'#dfc87e',size:51,w:256,h:64,bg:'#161a1c'});
      K.col(10.6, -10.8, 12.6, -9.2, 1);
    }
    {
      const group = K.group(9.6,8.6,-9.6);
      group.name = 'Esqueleto do pterossauro';
      const bones = [], rods = [];
      const bone = (a, radii, count = 7, color = fossilIvory) => bones.push([boneCurve(a,radii,count,6),color]);
      bone([[0,-0.051,-0.53],[0,0.044,-0.12],[0,0.072,0.26],[0,0.361,0.83]], [0.03,0.076,0.087,0.034],14);
      bone([[0,0.375,0.57],[0,0.454,0.89],[0,0.409,1.45],[0,0.358,1.99]], [0.036,0.097,0.06,0.003],16);
      bone([[0,0.394,0.86],[0,0.52,0.64],[0,0.66,0.24]], [0.081,0.057,0.002],10,B2);
      bone([[0,0.355,0.84],[0,0.307,1.39],[0,0.355,1.94]], [0.025,0.032,0.002],11,B2);
      for (const side of [-1,1]) {
        const elbow = [side*0.64,0.145,-0.14], wrist = [side*1.29,0.171,0.203];
        bone([[side*0.11,0.041,0.13],[side*0.36,0.071,-0.066],elbow], [0.069,0.053,0.051]);
        bone([elbow,[side*0.97,0.152,0.019],wrist],[0.048,0.041,0.041]);
        bone([[side*0.66,0.133,-0.167],[side*0.963,0.138,0.074],[side*1.26,0.161,0.241]], [0.031,0.026,0.028],7,B2);
        const finger = [wrist,[side*1.873,0.152,0.091],[side*2.357,0.075,-0.05],[side*2.756,0.009,-0.222],[side*3.045,-0.041,-0.38]];
        for (let i = 0; i < 4; i++) {
          const radius = 0.043 - i * 0.008;
          bone([finger[i],finger[i+1]],[radius,radius*0.76,i === 3 ? 0.003 : radius*0.68],7,i%2 ? B2 : fossilIvory);
        }
        for (let i = 0; i < 3; i++) {
          const x = side * (1.237 + i * 0.08);
          bone([[x,0.158,0.236],[x+side*0.08,0.116,0.389],[x+side*0.058,0.05,0.459]],[0.018,0.012,0.003],7,B2);
        }
        for (let i = 0; i < 6; i++) {
          const z = -0.31 + i * 0.086;
          bone([[0,0.062,z],[side*(0.139+i*0.015),-0.075,z+0.027],[side*0.066,-0.207,z+0.11]],[0.022,0.016,0.004],7,B2);
        }
        bone([[0,-0.051,-0.39],[side*0.241,-0.23,-0.59],[side*0.308,-0.508,-0.69]], [0.044,0.031,0.018]);
        bone([[side*0.308,-0.508,-0.69],[side*0.37,-0.551,-0.604],[side*0.38,-0.551,-0.474]], [0.028,0.018,0.004],6,B2);
        rods.push([boneG([side*1.29,0.171,0.203],[side*1.76,5.0,-1.0],0.008,0.008),0x596064]);
      }
      K.merge(bones,galleryFossil,{parent:group}).name = 'Ossos, bico e asas do pterossauro';
      K.merge(rods,rodMat,{parent:group,cast:false}).name = 'Cabos do pterossauro';
    }
    // restaurador: cavalete com o arqueoptérix e carrinho de ferramentas
    {
      const area = K.group(-6.0, MY, -10.75);
      area.name = 'Bancada de restauração';
      const easel = K.group(0,0,0,0,area);
      easel.name = 'Cavalete de restauração';
      for(const side of [-1,1]){
        K.add(boneCurve([[side*0.37,0.031,0.219],[side*0.302,0.79,0.101],[side*0.179,1.64,-0.062]],
          [[0.040,0.031],[0.036,0.033],[0.024,0.028]],10,6),lecternWood,0,0,0,{parent:easel});
        K.cyl(0.020,0.020,0.011,brassD,side*0.30,0.778,0.15,{parent:easel,rx:Math.PI/2},8);
      }
      K.add(boneCurve([[0,0.032,-0.38],[0,0.85,-0.238],[0,1.50,-0.064]],[0.037,0.030,0.026],9,6),
        lecternWood,0,0,0,{parent:easel});
      K.add(museumPanel(0.855,0.058,0.186,0.019),lecternWood,0,0.795,0.104,{parent:easel});
      K.add(museumPanel(0.866,0.045,0.035,0.014),brassD,0,0.813,0.203,{parent:easel});
      const slab = K.group(0,1.111,0.108,0,easel);
      slab.name = 'Laje do arqueoptérix';
      slab.rotation.x = -0.114;
      K.add(fossilPlate([[-0.395,-0.244],[-0.416,0.124],[-0.31,0.274],[-0.125,0.278],[0.054,0.299],[0.268,0.278],
        [0.394,0.211],[0.414,0.034],[0.384,-0.219],[0.256,-0.281],[-0.015,-0.259],[-0.265,-0.289]],[],0.05,0.02),
      galleryStone,0,0,0,{parent:slab});
      const fossil = [], imprints = [];
      const line=(points,r,hewn=false)=>{
        const geo=boneCurve(points,r,hewn?6:8,5);
        (hewn?imprints:fossil).push([geo,hewn?0x9c815a:0x64452f]);
      };
      const center = new T.CatmullRomCurve3([[-0.22,-0.204,0.035],[-0.147,-0.122,0.037],[-0.049,-0.039,0.034],
        [0.029,0.029,0.037],[0.058,0.119,0.035],[0.105,0.174,0.035]].map(v3));
      for(let i=0;i<16;i++){
        const p=center.getPointAt(i/15), size=0.0034+0.0024*Math.sin(i*Math.PI/18);
        fossil.push([new T.SphereGeometry(size,6,4).scale(1.21,1.52,0.58).translate(...p.toArray()),i%3===0?0x855e37:0x685038]);
        if(i>6&&i<12)for(const side of [-1,1])line([[p.x,p.y,0.038],
          [p.x+side*0.037,p.y-0.015,0.043],[p.x+side*0.027,p.y-0.039,0.034]],[0.003,0.004,0.0014]);
      }
      fossil.push([fossilPlate([[0.092,0.168],[0.108,0.209],[0.147,0.218],[0.176,0.199],[0.190,0.168],[0.148,0.168],[0.109,0.156]],
        [[[0.127,0.181],[0.133,0.199],[0.151,0.196],[0.154,0.183]]],0.01,0.003).translate(0,0,0.036),0x77543a]);
      for(const side of [-1,1]){
        const arm=[side*0.087,0.106,0.039], wrist=[side*0.188,0.145,0.039];
        line([[0.012,0.036,0.037],arm,wrist],[0.006,0.0065,0.004]);
        line([[arm[0]*0.94,arm[1]-0.018,0.033],[side*0.148,0.132,0.046],wrist],[0.004,0.004,0.003]);
        line([wrist,[side*0.227,0.162,0.039],[side*0.259,0.184,0.034]],[0.004,0.003,0.001]);
        for(let i=0;i<10;i++){
          const fraction=i/9, x=side*(0.074+fraction*0.172), y=0.101+0.077*fraction;
          line([[x,y,0.034],[x+side*(0.017+fraction*0.025),y-0.035,0.042],
            [x+side*(0.052+fraction*0.033),y-0.092+fraction*0.022,0.034]],[0.0012,0.0028,0.0012],true);
        }
        line([[-0.045,-0.035,0.039],[-0.052+side*0.071,-0.124,0.042],
          [-0.097+side*0.091,-0.184,0.037]],[0.005,0.005,0.002]);
      }
      K.merge(imprints,galleryFossil,{parent:slab,cast:false}).position.z = 0.014;
      const relief = K.merge(fossil,galleryFossil,{parent:slab});
      relief.position.z = 0.014;
      relief.name='Arqueoptérix em relevo';
      const trolley=K.group(0.643,0,-0.135,0,area);
      trolley.name='Carrinho de ferramentas do restaurador';
      const enamel=K.mat(0x6f2928,{roughness:0.46,metalness:0.35});
      for(const y of [0.182,0.659]){
        K.add(museumPanel(0.607,0.042,0.396,0.024),enamel,0,y,0,{parent:trolley});
        for(const side of [-1,1]){
          K.box(0.601,0.059,0.027,enamel,0,y+0.026,side*0.19,{parent:trolley});
          K.box(0.028,0.059,0.352,enamel,side*0.284,y+0.026,0,{parent:trolley});
        }
      }
      for(const x of [-0.258,0.258])for(const z of [-0.157,0.157]){
        K.cyl(0.017,0.019,0.568,K.iron,x,0.395,z,{parent:trolley},8);
        K.cyl(0.026,0.026,0.053,K.iron,x,0.125,z,{parent:trolley},9);
        K.cyl(0.051,0.051,0.031,M.black,x,0.054,z,{parent:trolley,rz:Math.PI/2},11);
        K.cyl(0.018,0.018,0.036,brassD,x,0.054,z,{parent:trolley,rz:Math.PI/2},8);
      }
      K.add(boneCurve([[0.285,0.654,-0.139],[0.35,0.756,-0.13],[0.382,0.772,0],
        [0.35,0.756,0.13],[0.285,0.654,0.139]],[0.015,0.019,0.015],13,8),K.iron,0,0,0,{parent:trolley});
      K.add(museumPanel(0.27,0.11,0.217,0.023),lecternWood,0.035,0.26,0.039,{parent:trolley});
      K.box(0.258,0.014,0.206,brassD,0.035,0.319,0.039,{parent:trolley});
      const tools=K.group(0,0.692,0,0,trolley);
      tools.name='Pincéis e ferramentas de restauração';
      const fibers=K.mat(0x827058,{roughness:0.95});
      for(let i=0;i<4;i++){
        const brush=K.group(-0.209+i*0.076,0.012,0.022,0.12*Math.sin(i*2.4),tools);
        K.cyl(0.008+i*0.001,0.007,0.134,lecternWood,0,0,-0.02,{parent:brush,rx:Math.PI/2},7);
        K.cyl(0.013,0.010,0.030,brassD,0,0,0.058,{parent:brush,rx:Math.PI/2},8);
        K.add(boneCurve([[0,0,0.072],[0,0,0.091],[0,0,0.116]],
          [[0.014,0.011],[0.017,0.011],[0.004,0.004]],6,7),fibers,0,0,0,{parent:brush});
      }
      K.lathe([[0,0],[0.042,0],[0.047,0.026],[0.037,0.104],[0.031,0.108],[0.03,0.056],[0,0.055]],
        K.mat(0x324d67,{roughness:0.39}),0.212,0.0,-0.074,{parent:tools},15);
      K.spot(-6.0,MY+2.6,-9.6,-6.0,MY+1.0,-10.75,0xfff2dc,1.2,6,0.45);
      K.col(-6.6,-11.4,-5.2,-10.5,1);
    }

    // mesas de lances por telefone e de registro, atrás da tribuna
    for (const sx of [-1, 1]) {
      const x = sx * 2.0, phoneDesk = sx < 0;
      const desk = K.group(x, MY, -10.30);
      desk.name = phoneDesk ? 'Mesa de lances por telefone' : 'Mesa de registro de lances';
      tabletop(desk, 1.62, 0.61, 0.742, lecternWood);
      K.add(museumPanel(1.53,0.017,0.544,0.008),lecternInset,0,0.765,0,{parent:desk});
      for(const side of [-1,1]) for(const z of [-0.245,0.245]){
        K.add(museumPanel(0.065,0.702,0.064,0.014),lecternWood,side*0.703,0.355,z,{parent:desk});
        K.add(museumPanel(0.079,0.038,0.077,0.016),brassD,side*0.703,0.028,z,{parent:desk});
      }
      K.add(museumPanel(1.58,0.462,0.049,0.023),stageMaterial,0,0.49,0.277,{parent:desk});
      K.add(museumPanel(1.34,0.128,0.024,0.012),brassD,0,0.52,0.306,{parent:desk});
      K.sign(phoneDesk?'LANCES POR TELEFONE':'REGISTRO DE LANCES',1.286,0.103,0,0.519,0.322,
        {parent:desk,bg:'#2d1922',color:'#e8c782',size:37,w:612,h:64});
      for (const dx of [-0.4,0.4]) {
        const prop = K.group(dx, 0.779,-0.014, dx * 0.25,desk);
        const black = K.mat(0x252630,{roughness:0.42,metalness:0.04});
        if (phoneDesk) {
          prop.name = dx<0?'Telefone de lances esquerdo':'Telefone de lances direito';
          K.add(museumPanel(0.209,0.062,0.156,0.020),black,0,0.033,0,{parent:prop});
          K.add(museumPanel(0.087,0.012,0.097,0.010),K.iron,0.043,0.066,0.012,{parent:prop});
          const buttons=[];
          for(let j=0;j<4;j++)for(let i=0;i<3;i++)
            buttons.push([new T.BoxGeometry(0.017,0.008,0.016).translate(0.019+i*0.025,0.078,-0.02+j*0.022),
              (i+j)%4===0?0xb7a786:0x636672]);
          K.merge(buttons,K.vcol({roughness:0.76}),{parent:prop,cast:false});
          const phone = [[-0.065,0.077,-0.073],[-0.066,0.104,-0.025],[-0.066,0.105,0.024],[-0.065,0.076,0.075]];
          K.add(boneCurve(phone,[0.036,0.024,0.025,0.035],14,8),black,0,0,0,{parent:prop});
          const cord=Array.from({length:15},(_,i)=>{
            const a=i*Math.PI/2;
            return [-0.065-i*0.0059,0.056-i*0.0018+0.010*Math.cos(a),0.069+i*0.003+0.010*Math.sin(a)];
          });
          K.add(boneCurve(cord,[0.0045,0.0045],44,4),M.black,0,0,0,{parent:prop,cast:false});
        }else{
          prop.name = dx<0?'Prancheta de registro':'Pasta de lances';
          K.add(museumPanel(0.267,0.026,0.196,0.011),K.mat(dx<0?0x67554b:0x343b53),0,0.015,0,{parent:prop});
          K.add(museumPanel(0.23,0.012,0.166,0.005),ivory,0,0.032,0.003,{parent:prop});
          const rows=[];
          for(let i=0;i<6;i++)rows.push([new T.PlaneGeometry(0.163-(i%3)*0.019,0.003)
            .rotateX(-Math.PI/2).translate(-0.012,0.039,-0.054+i*0.019),0x726658]);
          K.merge(rows,K.vcol({roughness:0.87}),{parent:prop,cast:false});
          K.add(museumPanel(0.088,0.009,0.023,0.005),brassD,0,0.04,0.080,{parent:prop,cast:false});
          K.add(boneCurve([[0.107,0.057,-0.051],[0.109,0.059,-0.003],[0.125,0.057,0.072]],
            [0.002,0.006,0.005],6,6),black,0,0,0,{parent:prop,cast:false});
        }
        K.chair(x+dx,-10.95,0,{y:MY,seat:velvet,frame:gilt});
        K.slot(x+dx,-10.92,x+dx,-9,'sit',1);
      }
      K.col(x-0.85,-10.6,x+0.85,-10.0,1);
    }

    // mesa de projeção do telão (missão)
    {
      const desk = K.group(5.4,MY,-10.9);
      desk.name = 'Mesa de projeção do leilão';
      const parent = {parent:desk};
      const steel = K.mat(0x292d36,{roughness:0.48,metalness:0.41});
      const dark = K.mat(0x141820,{roughness:0.68,metalness:0.22});
      tabletop(desk,1.606,0.69,0.766,dark);
      for (const side of [-1,1]) {
        K.add(museumPanel(0.108,0.714,0.578,0.025),steel,side*0.717,0.382,0,parent);
        for (const z of [-0.231,0.23]) K.box(0.143,0.036,0.094,dark,side*0.717,0.022,z,parent);
      }
      K.add(museumPanel(1.36,0.291,0.036,0.017),dark,0,0.547,-0.265,parent);
      const keyboard = K.group(-0.375,0.794,0.034,0,desk);
      keyboard.name = 'Notebook da projeção';
      K.add(museumPanel(0.524,0.036,0.343,0.015),steel,0,0.018,0,{parent:keyboard});
      K.add(museumPanel(0.132,0.007,0.084,0.003),K.iron,0,0.037,0.104,{parent:keyboard,cast:false});
      const keys = [];
      for (let y=0;y<4;y++) for(let x=0;x<11;x++){
        const cap = 0.033 + (x===10?0.004:0);
        keys.push([new T.BoxGeometry(cap,0.007,0.026).translate(-0.216+x*0.042,0.047,-0.112+y*0.037),
          (x+y*3)%13===0?0x79838e:0x444851]);
      }
      K.merge(keys,K.vcol({roughness:0.72}),{parent:keyboard,cast:false}).name='Teclado do notebook';
      const monitor = K.group(0,0.033,-0.166,0,keyboard);
      monitor.rotation.x = -0.24;
      for (const x of [-0.175,0.175])
        K.cyl(0.014,0.014,0.099,K.iron,x,0.005,0.003,{parent:monitor,rz:Math.PI/2},9);
      K.add(museumPanel(0.524,0.31,0.031,0.012),dark,0,0.158,0,{parent:monitor});
      const display = K.canvasTex(384,224,()=>{});
      const paintConsole = compromised => {
        const ctx = display.image.getContext('2d'), w = 384, h = 224;
        ctx.fillStyle = compromised ? '#321524' : '#131d2d'; ctx.fillRect(0,0,w,h);
        ctx.fillStyle = compromised ? '#bd4158' : '#356c9e'; ctx.fillRect(0,0,w,42);
        ctx.fillStyle='#f0eddc';ctx.font='700 19px Arial';ctx.fillText('CONTROLE DO LEILÃO',19,27);
        ctx.font='16px Arial';ctx.fillText('LOTE 27   /   SMILODON',19,76);
        ctx.fillStyle=compromised?'#ffb1b1':'#8bd99e';ctx.font='700 24px Arial';ctx.fillText(compromised?'LANCE ALTERADO':'SINAL ESTÁVEL',19,117);
        for(let i=0;i<12;i++){
          ctx.fillStyle=compromised?'#bd526c':i%3===0?'#78bf96':'#355b7b';
          const height=9+(i*13%29);
          ctx.fillRect(21+i*13,204-height,8,height);
        }
        ctx.fillStyle='#a9b4cb';ctx.font='14px Arial';ctx.fillText('PROJEÇÃO  A / 1',231,198);
        display.needsUpdate=true;
      };
      paintConsole(false);
      K.add(new T.PlaneGeometry(0.488,0.274),new T.MeshBasicMaterial({map:display,toneMapped:false}),
        0,0.16,0.018,{parent:monitor,cast:false}).name='Tela do notebook de projeção';
      const mixer = K.group(0.245,0.793,0.132,0,desk);
      mixer.name = 'Console de projeção';
      K.add(museumPanel(0.631,0.07,0.257,0.021),steel,0,0.035,0,{parent:mixer});
      const idle = K.glow(0x6ed4a8,1.45), alert = K.glow(0xff4c70,1.62);
      const lamps = [], faders = [];
      for (let i=0;i<7;i++) {
        const x=-0.242+i*0.068;
        K.box(0.016,0.009,0.112,M.black,x,0.083,0.024,{parent:mixer,cast:false});
        const fader=K.add(museumPanel(0.035,0.016,0.031,0.005),dark,x,0.094,-0.012+0.035*Math.sin(i*3.1),{parent:mixer});
        fader.name='Canal de projeção '+(i+1);
        faders.push({mesh:fader,normal:fader.position.z});
        const led=K.cyl(0.011,0.011,0.007,idle,x,0.087,-0.078,{parent:mixer,cast:false},8);
        led.name='LED do console '+(i+1);
        lamps.push(led);
      }
      for(const z of [-0.055,0.022,0.085]){
        K.cyl(0.025,0.028,0.018,dark,0.239,0.094,z,{parent:mixer},10);
        K.box(0.009,0.004,0.013,gilt,0.239,0.105,z+0.007,{parent:mixer,cast:false});
      }
      const projector = K.group(0.449,0.792,-0.192,0,desk);
      projector.name = 'Projetor do leilão';
      for(const x of [-0.143,0.143])for(const z of [-0.073,0.073])
        K.cyl(0.026,0.031,0.031,M.black,x,0.015,z,{parent:projector},8);
      K.add(museumPanel(0.416,0.108,0.211,0.022),dark,0,0.075,0,{parent:projector});
      K.add(museumPanel(0.383,0.022,0.181,0.01),steel,0,0.133,0,{parent:projector});
      for(let i=0;i<6;i++)
        K.box(0.121,0.005,0.009,M.black,0.09,0.148,-0.066+i*0.025,{parent:projector,cast:false});
      K.cyl(0.046,0.047,0.021,steel,-0.112,0.075,-0.111,{parent:projector,rx:Math.PI/2},12);
      K.cyl(0.031,0.031,0.014,K.glow(0xb5cbff,1.75),-0.112,0.075,-0.125,{parent:projector,rx:Math.PI/2,cast:false},12);
      projectionStatus = compromised => {
        paintConsole(compromised);
        lamps.forEach(led=>{led.material=compromised?alert:idle;});
        faders.forEach(({mesh,normal},i)=>{mesh.position.z=compromised?0.071-i*0.008:normal;});
      };
      K.tick((dt,t)=>{lamps.forEach((led,i)=>{led.visible=Math.sin(t*(3+i*0.65)+i)>(hacked?0.20:-0.65);});});
      K.col(4.5,-11.4,6.3,-10.5,1);
    }

    // bancos da galeria
    {
      const upholstery=K.texMat(K.canvasTex(192,96,(ctx,w,h)=>{
        const grain=K.rng(322);
        ctx.fillStyle='#193c35';ctx.fillRect(0,0,w,h);
        for(let y=0;y<h;y+=3){
          ctx.fillStyle=y%6===0?'rgba(180,172,110,.20)':'rgba(1,27,24,.18)';
          ctx.fillRect(0,y,w,1);
        }
        for(let i=0;i<580;i++){
          ctx.fillStyle=i%2?'rgba(151,177,142,.15)':'rgba(0,18,18,.15)';
          ctx.fillRect(grain()*w,grain()*h,1+grain()*4,1);
        }
      },[4,2]),{roughness:0.90,relief:0.24});
      const benchFrame=K.mat(0x302321,{roughness:0.52,metalness:0.1});
      for(const [i,x] of [-8.8,8.8].entries()){
        const bench=K.group(x,MY,-9.2);
        bench.name=i===0?'Banco oeste da galeria':'Banco leste da galeria';
        for(const side of [-1,1]){
          const support=K.group(side*0.645,0,0,0,bench);
          const profile=[[-0.207,0.015],[0.207,0.015],[0.199,0.083],[0.153,0.115],[0.119,0.31],
            [0.155,0.342],[-0.156,0.342],[-0.119,0.308],[-0.156,0.114],[-0.201,0.081]];
          const hole=[[-0.068,0.103],[0.068,0.103],[0.065,0.268],[-0.063,0.268]];
          K.add(fossilPlate(profile,[hole],0.065,0.010).rotateY(Math.PI/2),brassD,0,0,0,{parent:support});
          K.add(museumPanel(0.134,0.045,0.431,0.018),benchFrame,0,0.026,0,{parent:support});
        }
        K.add(museumPanel(1.604,0.076,0.492,0.033),benchFrame,0,0.352,0,{parent:bench});
        const deck=K.group(0,0.395,0,0,bench);
        deck.name='Assento de tecido verde do banco '+(i+1);
        for(const side of [-1,1]){
          K.add(K.rbox(0.778,0.114,0.482,0.043),upholstery,side*0.391,0.054,0,{parent:deck});
          for(const z of [-0.216,0.216])
            K.add(boneCurve([[side*0.391-0.342,0.061,z],[side*0.391-0.285,0.114,z],
              [side*0.391+0.282,0.114,z],[side*0.391+0.342,0.061,z]],
            [0.0045,0.0045],11,5),brassD,0,0,0,{parent:deck,cast:false});
        }
        K.col(x-0.8,-9.45,x+0.8,-8.95,1);
        [-0.4,0.4].forEach(dx=>K.slot(x+dx,-9.2,x+dx,-6,'sit',1));
      }
    }

    K.plight(-8.0, MY + 2.6, -9.4, 0xffd8a0, 1.3, 9); K.plight(8.0, MY + 2.6, -9.4, 0xffd8a0, 1.3, 9);
    // vagas do mezanino: gente debruçada na balaustrada e conversando
    [-12.2, -10.7, -5.0, -4.0, 4.0, 5.2, 6.6, 10.9, 12.3].forEach(x => K.slot(x, -8.45, x, -4, 'view', 1));
    [[-3.6, -9.4, -2.6, -9.6], [-2.6, -9.6, -3.6, -9.4], [3.0, -9.3, 4.0, -9.5], [4.0, -9.5, 3.0, -9.3], [-12.0, -11.0, -11.4, -11.0], [11.0, -11.0, 12.0, -11.0]].forEach(([x, z, a, b]) => K.slot(x, z, a, b, 'talk', 1));

    // ------------------------------------------------------------ baleia azul suspensa
    const whale = K.group(0.5, 8.8, -2.0);
    whale.name = 'Esqueleto da baleia-azul';
    {
      const spine = [], ribs = [], skull = [], forelimbs = [], mounts = [];
      const pale = 0xe1cfa6, ochre = 0xb9a37f;
      const sweep = (list, points, radii, steps, color = pale, sides = 7) =>
        list.push([boneCurve(points, radii, steps, sides), color]);
      const center = new T.CatmullRomCurve3([
        [-8.0, 0.33, 0], [-6.15, 0.19, 0], [-4.12, -0.028, 0], [-1.43, -0.12, 0],
        [1.1, -0.03, 0], [3.51, 0.075, 0], [4.91, 0.17, 0],
      ].map(v3));
      const vertebra = new T.LatheGeometry([
        [0, -0.14], [0.141, -0.14], [0.172, -0.104], [0.132, 0.006],
        [0.169, 0.108], [0.125, 0.143], [0, 0.143],
      ].map(p => new T.Vector2(...p)), 9);
      const rotation = new T.Matrix4(), q = new T.Quaternion();
      for (let i = 0; i < 53; i++) {
        const fraction = i / 52, point = center.getPointAt(fraction), tangent = center.getTangentAt(fraction);
        const size = 0.35 + 0.65 * Math.min(1, fraction * 1.3);
        rotation.makeRotationFromQuaternion(q.setFromUnitVectors(UP, tangent));
        spine.push([vertebra.clone().scale(size, 0.76 + size * 0.18, size)
          .applyMatrix4(rotation).translate(...point.toArray()), i % 4 === 0 ? ochre : pale]);
        const [x, y, z] = point.toArray();
        if (i > 3) spine.push([boneG([x, y, z], [x - 0.1, y + 0.41 * size, 0], 0.063 * size, 0.015 * size), ochre]);
        if (i > 8) for (const side of [-1, 1])
          spine.push([boneG([x, y, z], [x - 0.058, y + 0.04, side * 0.374 * size], 0.045 * size, 0.018 * size), pale]);
        if (i > 8 && i < 28) spine.push([boneG([x, y, z], [x - 0.093, y - 0.325 * size, 0], 0.043 * size, 0.012 * size), ochre]);
      }
      for (let i = 0; i < 13; i++) {
        const x = 0.47 + i * 0.322, y = -0.057 + i * 0.010;
        const size = 0.54 + 0.49 * Math.sin((i + 1) * Math.PI / 14);
        for (const side of [-1, 1]) {
          sweep(ribs, [[x, y, side * 0.264], [x + 0.026, y - 0.25 * size, side * 0.69 * size],
            [x + 0.082, y - 0.67 * size, side * 1.035 * size], [x + 0.207, y - 1.2 * size, side * 0.967 * size],
            [x + 0.29, y - 1.52 * size, side * 0.56 * size]], [0.059, 0.057, 0.047, 0.034, 0.017],
          11, i % 4 === 0 ? ochre : pale);
        }
      }
      sweep(ribs, [[2.73, -1.3, 0], [3.21, -1.46, 0], [3.77, -1.23, 0]], [[0.016, 0.068], [0.052, 0.137], [0.022, 0.078]], 9, ochre);
      sweep(skull, [[4.54, 0.2, 0], [4.93, 0.24, 0], [5.33, 0.25, 0], [5.85, 0.23, 0], [6.22, 0.12, 0]],
        [[0.025, 0.082], [0.34, 0.51], [0.38, 0.57], [0.23, 0.33], [0.008, 0.042]], 14, pale, 12);
      for (const side of [-1, 1]) {
        sweep(skull, [[5.05, 0.29, side * 0.34], [5.77, 0.34, side * 0.42], [6.5, 0.36, side * 0.34],
          [7.28, 0.31, side * 0.24], [8.02, 0.23, side * 0.15], [8.30, 0.18, side * 0.03]],
        [[0.16, 0.24], [0.17, 0.34], [0.134, 0.28], [0.103, 0.21], [0.059, 0.128], [0.012, 0.02]], 22, pale, 11);
        sweep(skull, [[4.85, 0.13, side * 0.37], [5.27, 0.08, side * 0.76], [5.87, 0.10, side * 0.79], [6.34, 0.21, side * 0.53]],
          [0.075, 0.118, 0.096, 0.025], 12, ochre, 8);
        sweep(skull, [[4.98, -0.18, side * 0.61], [5.49, -0.45, side * 0.91], [6.4, -0.5, side * 0.82],
          [7.25, -0.46, side * 0.66], [8.02, -0.33, side * 0.33], [8.31, -0.18, side * 0.13]],
        [0.115, 0.178, 0.142, 0.111, 0.066, 0.035], 22, pale, 10);
        sweep(forelimbs, [[3.35, 0.015, side * 0.44], [3.61, -0.32, side * 0.62], [4.08, -0.69, side * 0.95]],
          [[0.027, 0.07], [0.104, 0.29], [0.061, 0.096]], 10, pale, 9);
        sweep(forelimbs, [[4.05, -0.66, side * 0.94], [4.25, -1.06, side * 1.19], [4.56, -1.27, side * 1.43]],
          [0.106, 0.154, 0.086], 9, ochre);
        for (const offset of [0, 0.14]) sweep(forelimbs, [[4.47 + offset, -1.21, side * 1.39], [4.75 + offset, -1.44, side * 1.63], [5.02 + offset, -1.56, side * 1.81]],
          [0.063, 0.077, 0.039], 8, pale);
        for (let digit = 0; digit < 5; digit++) {
          const root = [4.9 + digit * 0.076, -1.53 + digit * 0.026, side * (1.74 + digit * 0.039)];
          const extent = 0.41 + 0.34 * Math.sin((digit + 1) * Math.PI / 6);
          for (let segment = 0; segment < 4; segment++) {
            const point = u => [root[0] + extent * u, root[1] - u * (0.18 - digit * 0.025), root[2] + side * u * (0.64 - digit * 0.045)];
            const radius = 0.031 - segment * 0.005;
            sweep(forelimbs, [point(segment / 4), point((segment + .48) / 4), point((segment + .85) / 4)],
              [radius * 0.85, radius, radius * 0.73], 3, segment % 3 === 0 ? ochre : pale, 6);
          }
        }
        sweep(forelimbs, [[-1.99, -0.31, side * 0.12], [-1.71, -0.5, side * 0.24], [-1.16, -0.56, side * 0.36]],
          [0.014, 0.067, 0.027], 7, ochre);
      }
      K.merge(spine, boneMat, { parent: whale }).name = 'Coluna da baleia';
      K.merge(ribs, boneMat, { parent: whale }).name = 'Costelas da baleia';
      K.merge(skull, boneMat, { parent: whale }).name = 'Crânio e mandíbulas da baleia';
      K.merge(forelimbs, boneMat, { parent: whale }).name = 'Escápulas e nadadeiras da baleia';
      for (const [x, y] of [[-5.2, 0.31], [-1.3, 0.14], [2.58, 0.26], [5.26, 0.59], [-7.72, 0.39]]) {
        const bracket = new T.TorusGeometry(x > 4 ? 0.13 : 0.091, 0.022, 6, 13).rotateY(Math.PI / 2).translate(x, y - 0.063, 0);
        mounts.push([bracket, 0x5e635d]);
      }
      K.merge(mounts, rodMat, { parent: whale, cast: false }).name = 'Fixadores na ossada da baleia';
    }
    const suspension = K.group(0, 0, 0);
    suspension.name = 'Suspensão da baleia-azul';
    K.add(museumPanel(13.12, 0.083, 0.093, 0.025), K.iron, 0, 13.61, -10.6, { parent: suspension, cast: false });
    for (const x of [-6.24, -3.25, -0.05, 3.3, 6.18]) {
      const vaultY = 12.4 + Math.sqrt(1 - (x / 15) ** 2) * 4.5;
      K.add(boneG([x,13.63,-10.6], [x,vaultY,-10.6], 0.022, 0.022), K.iron,
        0, 0, 0, { parent: suspension, cast: false });
    }
    const makeCable = (label, body, fixed, radius) => {
      const mesh = K.add(new T.CylinderGeometry(radius, radius, 1, 6), K.iron, 0, 0, 0, { parent: suspension, cast: false });
      mesh.name = label;
      return { mesh, body: v3(body), fixed: v3(fixed) };
    };
    const supports = [
      [[-5.20, 0.31, 0], [-6.24, 13.6, -10.6]],
      [[-1.30, 0.14, 0], [-1.42, 13.6, -10.6]],
      [[2.58, 0.26, 0], [2.93, 13.6, -10.6]],
      [[5.26, 0.59, 0], [6.18, 13.6, -10.6]],
    ];
    const lines = supports.map(([body, fixed], index) => makeCable('Cabo de suspensão ' + (index + 1), body, fixed, 0.014));
    const wCable = makeCable('Cabo liberado no guincho', [-7.72, 0.39, 0], [-7.4, MY + 1.09, -7.88], 0.017);
    lines.push(wCable);
    const winchDrum = (() => {
      const group = K.group(-7.4, MY + 0.82, -8.05);
      group.name = 'Guincho do mezanino';
      const burgundy = K.mat(0x703831, { roughness: 0.48, metalness: 0.39 });
      const greased = K.mat(0x252e30, { roughness: 0.43, metalness: 0.76 });
      K.add(museumPanel(0.58, 0.074, 0.42, 0.045), greased, 0, 0.048, -0.034, { parent: group });
      K.add(museumPanel(0.40, 0.112, 0.26, 0.042), burgundy, 0, 0.133, -0.025, { parent: group });
      for (const x of [-0.224, 0.224]) {
        K.add(museumPanel(0.077, 0.306, 0.29, 0.036), burgundy, x, 0.213, 0.089, { parent: group });
        for (const z of [-0.18, 0.12]) K.cyl(0.034, 0.034, 0.025, gilt, x, 0.106, z, { parent: group }, 6);
      }
      for (const z of [-0.193, 0.164])
        K.add(museumPanel(0.335, 0.14, 0.047, 0.019), greased, 0, -0.052, z, { parent: group });
      const drum = K.group(0, 0.27, 0.17, 0, group);
      drum.name = 'Carretel do guincho';
      K.cyl(0.102, 0.102, 0.39, greased, 0, 0, 0, { parent: drum, rz: Math.PI / 2 }, 14);
      for (const x of [-0.176, 0.176]) K.cyl(0.135, 0.135, 0.029, gilt, x, 0, 0, { parent: drum, rz: Math.PI / 2 }, 14);
      const winding = Array.from({ length: 39 }, (_, i) => {
        const a = i * (Math.PI / 2);
        return [-0.16 + 0.32 * i / 38, Math.cos(a) * 0.11, Math.sin(a) * 0.11];
      });
      K.add(boneCurve(winding, [0.011, 0.011], 114, 4), K.iron, 0, 0, 0, { parent: drum });
      K.cyl(0.033, 0.033, 0.14, K.iron, 0.267, 0, 0, { parent: drum, rz: Math.PI / 2 }, 9);
      K.add(boneCurve([[0.3, 0, 0], [0.319, 0.063, 0.093], [0.38, 0.12, 0.15]], [0.024, 0.022, 0.022], 8), gilt, 0, 0, 0, { parent: drum });
      K.cyl(0.034, 0.034, 0.1, oakDark, 0.423, 0.12, 0.15, { parent: drum, rz: Math.PI / 2 }, 8);
      K.sign('GUINCHO', 0.282, 0.074, 0, 0.14, -0.162, { parent: group, ry: Math.PI, color: '#edd297', size: 34, w: 192, h: 64 });
      return drum;
    })();
    const cableEnd = new T.Vector3(), cableAxis = new T.Vector3();
    const moveWhale = t => {
      whale.rotation.y = Math.sin(t * 0.25) * 0.015 * (1 + wSwing * 3);
      whale.rotation.x = Math.sin(t * 0.6) * 0.01 * (1 + wSwing * 5);
      whale.rotation.z = wTilt + Math.sin(t * 0.9) * 0.012 * wSwing;
      whale.updateMatrix();
      for (const { mesh, body, fixed } of lines) {
        cableEnd.copy(body).applyMatrix4(whale.matrix);
        cableAxis.subVectors(fixed, cableEnd);
        mesh.scale.y = cableAxis.length();
        mesh.position.copy(cableEnd).lerp(fixed, 0.5);
        mesh.quaternion.setFromUnitVectors(UP, cableAxis.normalize());
      }
    };
    let wSwing = 0, wTilt = 0, whaleTake = 0;
    moveWhale(0);
    K.tick((dt, t) => moveWhale(t));
    K.tell('baleia', live => {
      const take = ++whaleTake;
      wCable.mesh.visible = false;
      wSwing = 1;
      if (live) K.anim(2.0, e => {
        if (take !== whaleTake) return;
        wTilt = 0.12 * e + Math.sin(e * 14) * 0.03 * (1 - e);
        winchDrum.rotation.x = e * Math.PI * 1.5;
      });
      else {
        winchDrum.rotation.x = Math.PI * 1.5;
        wTilt = 0.12;
        moveWhale(0);
      }
    }, () => {
      whaleTake++;
      wCable.mesh.visible = true;
      wSwing = 0;
      wTilt = winchDrum.rotation.x = 0;
      moveWhale(0);
    });

    // ------------------------------------------------------------ T-rex no pedestal
    {
      const pedestal = K.group(0, 0, 1.4);
      pedestal.name = 'Pedestal do T. rex';
      const parts = { parent: pedestal }, trim = { parent: pedestal, cast: false };
      K.add(museumPanel(10.61, 0.084, 2.99, 0.04), brassD, 0, 0.044, 0, parts);
      K.add(museumPanel(10.4, 0.438, 2.79, 0.095), granite, 0, 0.281, 0, parts);
      for (const z of [-1.385, 1.385])
        K.add(museumPanel(10.47, 0.074, 0.11, 0.032), gilt, 0, 0.55, z, trim);
      for (const x of [-5.17, 5.17])
        K.add(museumPanel(0.11, 0.074, 2.71, 0.032), gilt, x, 0.55, 0, trim);
      const grit = K.rng(6124);
      const rock = K.canvasTex(512, 128, (g, w, h) => {
        g.fillStyle = '#504638'; g.fillRect(0, 0, w, h);
        for (let i = 0; i < 1080; i++) {
          const x = grit() * w, y = grit() * h, a = grit() * Math.PI, v = 50 + grit() * 63;
          g.fillStyle = `rgba(${v + 23},${v + 9},${v - 6},.74)`;
          g.beginPath(); g.ellipse(x, y, 0.75 + grit() * 10, 0.7 + grit() * 4.3, a * 0.45, 0, 2 * Math.PI); g.fill();
        }
        for (let i = 0; i < 11; i++) {
          const y = 8 + i * 11;
          g.strokeStyle = i % 2 === 0 ? 'rgba(194,162,113,.25)' : 'rgba(33,25,18,.6)';
          g.lineWidth = i % 2 === 0 ? 1 : 2.2;
          g.beginPath(); g.moveTo(-12, y);
          for (let x = 0; x < w + 30; x += 22) g.lineTo(x, y + 3.4 * Math.sin(x * 0.022 + i * 0.34) + grit() * 2.8);
          g.stroke();
        }
      });
      K.add(new T.PlaneGeometry(10.27, 2.64).rotateX(-Math.PI / 2), K.texMat(rock, { relief: 0.56, roughness: 0.95 }),
        0, 0.592, 0, trim);
      const strata = [];
      for (let i = 0; i < 27; i++) {
        const x = -4.85 + i * (9.7 / 26), z = (i % 2 ? -1 : 1) * (0.88 + grit() * 0.25);
        const g = new T.DodecahedronGeometry(1, 0).scale(0.085 + grit() * 0.16, 0.035 + grit() * 0.06, 0.073 + grit() * 0.075)
          .rotateY(grit() * Math.PI).translate(x, 0.597, z);
        strata.push([g, i % 4 === 0 ? 0xa48760 : 0x685039]);
      }
      K.merge(strata, K.vcol({ roughness: 0.94 }), trim).name = 'Fragmentos de rocha';
      K.add(museumPanel(4.82, 0.351, 0.044, 0.018), brassD, 0, 0.291, 1.403, trim);
      K.add(museumPanel(4.66, 0.283, 0.026, 0.013), lacquer, 0, 0.291, 1.43, trim);
      K.sign('TYRANNOSAURUS REX · 66 MILHÕES DE ANOS', 4.46, 0.269, 0, 0.289, 1.45,
        { parent: pedestal, color: '#f3cf84', size: 44, w: 1024, h: 72 });
      for (const x of [-2.32, 2.32]) for (const y of [0.18, 0.40])
        K.cyl(0.024, 0.025, 0.019, gilt, x, y, 1.452, { parent: pedestal, rx: Math.PI / 2 }, 7);
      theropod(0, 0.59, 1.4, 1, true);
      K.col(-5.7, -0.5, 5.7, 3.3);
    }
    const trk = K.group(3.415, 4.019, 1.624);
    trk.name = 'Rastreador no crânio';
    trk.rotation.z = -0.22;
    K.add(museumPanel(0.153, 0.09, 0.057, 0.014), M.black, 0, 0, 0, { parent: trk, cast: false });
    K.add(museumPanel(0.103, 0.061, 0.016, 0.008), K.mat(0x404e4d, { roughness: 0.33, metalness: 0.34 }),
      0, 0, 0.03, { parent: trk, cast: false });
    K.add(boneCurve([[-0.053, 0.017, 0.032], [-0.072, 0.049, 0.034], [-0.096, 0.053, 0.035]],
      [0.009, 0.009, 0.006], 5), K.iron, 0, 0, 0, { parent: trk, cast: false });
    const trkLens = K.sphere(0.018, K.glow(0xff5133, 2.0), 0.026, 0.004, 0.041, { parent: trk, cast: false }, 8, 6);
    trkLens.name = 'LED do rastreador';
    const trkLed = K.halo(3.44, 4.02, 1.674, 0.29, 0xff2020, 2.2);
    trkLed.name = 'Brilho do rastreador';
    trk.visible = trkLens.visible = trkLed.visible = false;
    let trkOn = false, trackerTake = 0;
    K.tick((dt, t) => { if (trkOn) trkLens.visible = trkLed.visible = Math.sin(t * 9) > 0; });
    K.tell('rastreador', live => {
      const take = ++trackerTake;
      trkOn = trk.visible = trkLens.visible = trkLed.visible = true;
      if (live) K.anim(0.8, e => {
        if (take === trackerTake) trkLed.scale.setScalar(0.64 * (1 + (1 - e) * 2));
      });
      else trkLed.scale.setScalar(0.64);
    }, () => {
      trackerTake++;
      trkOn = trk.visible = trkLens.visible = trkLed.visible = false;
    });
    K.spot(0, 10, 7.5, 0, 2.2, 1.4, 0xfff0d8, 2.2, 26, 0.42);
    K.pool(0, 1.4, 4.2, 0xffe0b0, 0.12);
    // Pegadas em bronze embutidas na rota até o pedestal.
    {
      const trail=K.group(0,0,0);
      trail.name='Trilha de pegadas em bronze';
      const outline=[[-0.184,-0.28],[-0.207,-0.145],[-0.165,-0.061],[-0.239,0.072],[-0.351,0.251],
        [-0.364,0.342],[-0.321,0.331],[-0.203,0.247],[-0.088,0.094],[-0.071,0.185],[-0.058,0.337],
        [-0.024,0.441],[0.008,0.472],[0.041,0.407],[0.067,0.283],[0.053,0.148],[0.089,0.077],
        [0.177,0.205],[0.286,0.273],[0.322,0.249],[0.274,0.144],[0.213,0.045],[0.153,-0.051],
        [0.16,-0.152],[0.097,-0.266],[-0.014,-0.301]];
      const veins=[
        [[-0.093,-0.182],[-0.091,-0.159],[0.099,-0.149],[0.095,-0.167]],
        [[-0.167,0.048],[-0.14,0.05],[-0.207,0.13],[-0.219,0.125]],
        [[-0.011,0.14],[0.009,0.148],[0.021,0.273],[0.002,0.261]],
        [[0.132,0.016],[0.152,0.022],[0.217,0.103],[0.193,0.097]],
      ];
      const stampMat=K.vcol({roughness:0.56,metalness:0.34});
      const mold=points=>fossilPlate(points,[],0.004,0.004).rotateX(-Math.PI/2).scale(0.84,1,0.89);
      for(let i=0;i<7;i++){
        const x=4.8+i*0.85+(i%2)*0.1,z=3.9+i*0.6+(i%2?0.3:-0.3);
        const group=K.group(x,marbleSurface+0.003,z,-2.22+(i%2?0.13:-0.15),trail);
        group.name='Pegada de bronze '+(i+1);
        const pieces=[
          [mold(outline),0xaa764e],
          [mold(outline.map(([x,y])=>[x*0.929,y*0.929])).translate(0,0.003,0),0x634332]
        ];
        for(const line of veins)
          pieces.push([mold(line).translate(0,0.0065,0),0xaa764e]);
        K.merge(pieces,stampMat,{parent:group,cast:false});
      }
    }

    // ------------------------------------------------------------ cordões de veludo
    const barriers=K.group(0,0,0);
    barriers.name='Balizadores e cordões internos';
    barriers.userData.noCol=true;
    const cordFabric=K.texMat(K.canvasTex(192,96,(ctx,w,h)=>{
      ctx.fillStyle='#7f1228';ctx.fillRect(0,0,w,h);
      for(let x=-w;x<w*2;x+=9){
        ctx.strokeStyle='rgba(218,131,119,.23)';ctx.lineWidth=1.5;
        ctx.beginPath();ctx.moveTo(x,0);ctx.lineTo(x-38,h);ctx.stroke();
        ctx.strokeStyle='rgba(37,5,19,.35)';ctx.lineWidth=2;
        ctx.beginPath();ctx.moveTo(x+3,0);ctx.lineTo(x-35,h);ctx.stroke();
      }
    },[2,8]),{roughness:0.84,relief:0.22});
    const postTemplate=new T.LatheGeometry([[0,0],[0.124,0],[0.146,0.015],[0.151,0.028],[0.143,0.043],
      [0.104,0.058],[0.053,0.083],[0.033,0.108],[0.026,0.178],[0.023,0.753],[0.029,0.824],
      [0.044,0.850],[0.045,0.883],[0.033,0.914],[0,0.914]].map(p=>new T.Vector2(...p)),17);
    const ropeLine=(points,closed,name)=>{
      const group=K.group(0,0,0,0,barriers);
      group.name=name;
      for(const [i,[x,z]] of points.entries()){
        const post=K.group(x,0,z,0,group);
        post.name='Pedestal de latão '+(i+1);
        K.add(postTemplate,brassD,0,0,0,{parent:post,cast:false});
        K.torus(0.032,0.007,gilt,0,0.868,0,{parent:post,rx:Math.PI/2,cast:false},6,16);
        K.add(new T.SphereGeometry(0.043,12,8).scale(0.88,1,0.88),gilt,
          0,0.914,0,{parent:post,cast:false});
        if(!closed&&i===points.length-1)continue;
        const [endX,endZ]=points[(i+1)%points.length];
        const length=Math.hypot(endX-x,endZ-z),ux=(endX-x)/length,uz=(endZ-z)/length;
        const point=(t,y)=>[x+(endX-x)*t,y,z+(endZ-z)*t], slack=Math.min(0.196,0.094+length*0.035);
        const start=[x+ux*0.033,0.866,z+uz*0.033],end=[endX-ux*0.033,0.866,endZ-uz*0.033];
        const cord=K.add(boneCurve([start,point(0.22,0.866-slack*0.71),point(0.51,0.866-slack),
          point(0.79,0.866-slack*0.73),end],[0.015,0.021,0.022,0.021,0.015],18,8),
        cordFabric,0,0,0,{parent:group,cast:false});
        cord.name='Cordão com terminais '+(i+1);
        for(const [p,s] of [[start,1],[end,-1]]){
          const tip=[p[0]+s*ux*0.063,p[1]-0.031,p[2]+s*uz*0.063];
          K.add(boneG(p,tip,0.019,0.022),gilt,0,0,0,{parent:group,cast:false});
        }
      }
      return group;
    };
    const rectPts=(x0,z0,x1,z1,step)=>{
      const nx=Math.max(1,Math.round((x1-x0)/step)),nz=Math.max(1,Math.round((z1-z0)/step));
      const points=[];
      for(let i=0;i<nx;i++)points.push([x0+(x1-x0)*i/nx,z0]);
      for(let i=0;i<nz;i++)points.push([x1,z0+(z1-z0)*i/nz]);
      for(let i=0;i<nx;i++)points.push([x1-(x1-x0)*i/nx,z1]);
      for(let i=0;i<nz;i++)points.push([x0,z1-(z1-z0)*i/nz]);
      return points;
    };
    ropeLine(rectPts(-5.55,-0.4,5.55,3.2,2.2),true,'Barreira do T. rex');

    // ------------------------------------------------------------ palco do leilão (lote em exposição) e plateia de lances
    {
      const stage = K.group(0, 0, -5.6);
      stage.name = 'Palco do lote 27';
      const edge = (w, h, d, r, m, y, z = 0) => K.add(museumPanel(w,h,d,r),m,0,y,z,{parent:stage});
      edge(6.25,0.103,1.83,0.046,lecternInset,0.059);
      edge(6.20,0.225,1.77,0.058,lecternWood,0.181);
      edge(6.26,0.056,1.843,0.022,brassD,0.310);
      edge(6.21,0.042,1.815,0.017,stageMaterial,0.349);
      for (let i = 0; i < 7; i++) {
        const x = -2.68 + i * 0.895;
        K.add(museumPanel(0.79,0.118,0.027,0.020),lecternInset,x,0.192,0.893,{parent:stage,cast:false});
      }
      const step = K.group(0, 0, 0.986, 0, stage);
      step.name = 'Degrau do palco';
      K.add(museumPanel(2.18,0.147,0.357,0.042),lecternWood,0,0.081,0,{parent:step});
      K.add(museumPanel(2.16,0.033,0.356,0.016),stageMaterial,0,0.16,0,{parent:step});
      K.box(2.13,0.018,0.022,brassD,0,0.145,0.18,{parent:step,cast:false});
      const pedestal = K.group(0, 0.37, 0, 0, stage);
      pedestal.name = 'Vitrine giratória do lote 27';
      K.lathe([[0,0],[0.64,0],[0.71,0.03],[0.71,0.071],[0.62,0.107],[0.56,0.116],[0,0.116]],
        brassD,0,0,0,{parent:pedestal},32);
      K.lathe([[0,0],[0.43,0],[0.47,0.064],[0.39,0.122],[0.326,0.235],[0.30,0.516],
        [0.327,0.813],[0.408,0.875],[0.412,0.927],[0,0.927]], lecternInset,0,0.116,0,{parent:pedestal},29);
      for (const [r,y] of [[0.462,0.181],[0.386,0.957],[0.416,1.042]])
        K.torus(r,0.012,brassD,0,y,0,{parent:pedestal,rx:Math.PI/2},6,29);
      K.cyl(0.401,0.414,0.043,velvet,0,1.056,0,{parent:pedestal},29);
      const turn = K.group(0,1.066,0,0,pedestal);
      turn.name = 'Estrado giratório do Smilodon';
      K.cyl(0.365,0.374,0.029,lecternWood,0,0.023,0,{parent:turn},29);
      const arm = (a, b) => K.add(boneCurve([a,[a[0]*0.92,0.106,a[2]*0.9],b],[0.018,0.021,0.017],7,6),
        K.iron,0,0,0,{parent:turn});
      arm([-0.18,0.025,-0.135],[-0.145,0.188,-0.069]);
      arm([-0.18,0.025,0.135],[-0.145,0.188,0.069]);
      arm([0.153,0.025,0],[0.138,0.163,0]);
      const skull = K.group(0,0.008,0,0,turn);
      skull.name = 'Crânio de Smilodon do lote 27';
      const pieces = [], BONE = 0xd6c3a2;
      const bone = (pts,r,steps,color=BONE,sides=8) => pieces.push([boneCurve(pts,r,steps,sides),color]);
      const crown = [[-0.255,0.20],[-0.268,0.274],[-0.229,0.328],[-0.132,0.365],[-0.04,0.36],
        [0.049,0.331],[0.111,0.291],[0.201,0.276],[0.256,0.229],[0.244,0.178],[0.152,0.181],
        [0.079,0.218],[0.02,0.201],[-0.084,0.186],[-0.19,0.182]];
      const cavities = [[[-0.191,0.267],[-0.155,0.304],[-0.081,0.310],[-0.045,0.274],[-0.075,0.223],[-0.15,0.222]],
        [[0.018,0.268],[0.053,0.295],[0.096,0.273],[0.111,0.237],[0.062,0.225],[0.024,0.241]],
        [[0.169,0.224],[0.194,0.246],[0.224,0.227],[0.231,0.202],[0.194,0.199]]];
      for (const side of [-1,1]) {
        pieces.push([fossilPlate(crown,cavities,0.035,0.009).translate(0,0,side*0.061),BONE]);
        bone([[-0.247,0.243,side*0.073],[-0.17,0.159,side*0.113],[-0.057,0.167,side*0.117],
          [0.094,0.199,side*0.075]], [0.022,0.024,0.025,0.017],13,0xa77c55);
        bone([[0.165,0.218,side*0.067],[0.192,0.158,side*0.081],[0.177,0.074,side*0.087],
          [0.142,0.026,side*0.081]], [0.025,0.024,0.016,0.0018],14,0xf1e2c7);
        for (let i = 0; i < 6; i++) {
          const x = -0.103 + i*0.041, z = side*(0.076+i*0.0009);
          bone([[x,0.184,z],[x+0.005,0.162,z],[x-0.005,0.147,z]], [0.013,0.011,0.002],5,0xe5d0a9,5);
        }
        bone([[-0.219,0.174,side*0.068],[-0.155,0.098,side*0.091],[-0.035,0.083,side*0.086],
          [0.125,0.105,side*0.046]], [0.023,0.027,0.021,0.012],14,0xb39873);
      }
      for (const [x,y,d] of [[-0.163,0.316,0.047],[-0.026,0.329,0.035],[0.205,0.239,0.024]])
        bone([[x,y,-0.069],[x,y+d,0],[x,y,0.069]],[d*0.67,d,d*0.67],9,BONE);
      K.merge(pieces,boneMat,{parent:skull});
      const dome = K.add(new T.SphereGeometry(0.409,26,13,0,Math.PI*2,0,Math.PI/2).scale(1,1.17,1),
        K.mat(0xc7e0eb,{metalness:0.08,roughness:0.06,opacity:0.16,transparent:true,depthWrite:false}),
        0,1.074,0,{parent:pedestal,cast:false});
      dome.name = 'Redoma do Smilodon';
      K.tick(dt => { turn.rotation.y = (turn.rotation.y + dt * 0.42) % (Math.PI * 2); });
      const sign = K.group(-2.1, 0.37, 0.10, 0.3, stage);
      sign.name = 'Cavalete do lote 27';
      for (const s of [-1,1])
        K.add(boneCurve([[s*0.36,0,0.134],[s*0.31,0.83,0.048],[s*0.24,1.62,-0.052]],[0.028,0.026,0.022],9,5),
          brassD,0,0,0,{parent:sign});
      K.add(boneCurve([[0,0,-0.352],[0,0.74,-0.246],[0,1.45,-0.044]],[0.027,0.024,0.018],8,5),
        brassD,0,0,0,{parent:sign});
      K.add(museumPanel(0.75,0.959,0.069,0.035),brassD,0,1.10,0.114,{parent:sign,rx:-0.086});
      const number = K.sign('LOTE 27',0.677,0.865,0,1.10,0.158,{parent:sign,bg:'#1e1820',color:'#e8c98c',size:64,w:360,h:192});
      number.rotation.x = -0.086;
      for (const s of [-1,1]) {
        const spot = K.group(s * 2.78,0.37,-0.62,-s*0.64,stage);
        spot.name = s === 1 ? 'Refletor direito do palco' : 'Refletor esquerdo do palco';
        K.cyl(0.124,0.141,0.046,K.iron,0,0.028,0,{parent:spot},14);
        K.cyl(0.021,0.031,1.66,K.iron,0,0.852,0,{parent:spot},10);
        K.cyl(0.039,0.039,0.083,brassD,0,1.1,0,{parent:spot},10);
        const lamp = K.group(0,1.725,0.053,0,spot);
        lamp.rotation.x = -0.25;
        K.add(museumPanel(0.273,0.217,0.218,0.037),M.black,0,0,0,{parent:lamp});
        K.cyl(0.115,0.111,0.056,brassD,0,0,0.111,{parent:lamp,rx:Math.PI/2},15);
        K.cyl(0.086,0.086,0.014,K.glow(0xffedc2,1.7),0,0,0.145,{parent:lamp,rx:Math.PI/2,cast:false},15);
        for (const x of [-0.144,0.144])
          K.box(0.035,0.132,0.033,K.iron,x,0,0,{parent:lamp,cast:false});
      }
      K.spot(0, 7.5, -2.5, 0, 0.9, -5.6, 0xfff0d8, 2.6, 14, 0.38);
      K.pool(0, -5.6, 1.6, 0xffe8c0, 0.45, 0.39);
      K.col(-3.1, -6.5, 3.1, -4.7);
      ropeLine([[-3.4,-4.4],[-1.2,-4.4]],false,'Cordão oeste do palco');
      ropeLine([[1.2,-4.4],[3.4,-4.4]],false,'Cordão leste do palco');
      [[-4.0,-4.6],[4.0,-4.6],[-1.0,-3.9],[1.0,-3.9]].forEach(([x,z])=>K.slot(x,z,0,-5.6,'view'));
    }

    // Tapete e vinte cadeiras da plateia.
    {
      const seating=K.group(0,0,-2.95);
      seating.name='Plateia do leilão';
      const rug=K.group(0,0,0,0,seating);
      rug.name='Tapete tecido com medalhão de amonite';
      const carpet=K.canvasTex(1024,208,(ctx,w,h)=>{
        const rng=K.rng(537);
        ctx.fillStyle='#591322';ctx.fillRect(0,0,w,h);
        const fibers=ctx.getImageData(0,0,w,h);
        for(let i=0;i<fibers.data.length;i+=4){
          const delta=(rng()-0.5)*13+(i/4%4===0?8:0);
          fibers.data[i]+=delta;fibers.data[i+1]+=delta*.48;fibers.data[i+2]+=delta*.73;
        }
        ctx.putImageData(fibers,0,0);
        ctx.strokeStyle='#b98449';ctx.lineWidth=8;ctx.strokeRect(14,12,w-28,h-24);
        ctx.strokeStyle='#d6a564';ctx.lineWidth=2;ctx.strokeRect(26,25,w-52,h-50);
        for(const y of [43,h-43])for(let x=48;x<w-38;x+=35){
          ctx.fillStyle='rgba(211,159,87,.26)';ctx.beginPath();
          ctx.moveTo(x-7,y);ctx.lineTo(x,y-5);ctx.lineTo(x+7,y);ctx.lineTo(x,y+6);ctx.closePath();ctx.fill();
        }
        ctx.fillStyle='#69202f';
        ctx.beginPath();ctx.ellipse(w/2,h/2,68,74,0,0,Math.PI*2);ctx.fill();ctx.stroke();
        ctx.beginPath();ctx.ellipse(w/2,h/2,57,63,0,0,Math.PI*2);ctx.stroke();
        ctx.strokeStyle='#e5af5f';ctx.lineWidth=4;ctx.beginPath();
        for(let i=0;i<142;i++){
          const t=i/141,a=t*17.4,r=2+t*48,x=w/2+Math.cos(a)*r,y=h/2+Math.sin(a)*r;
          if(i===0)ctx.moveTo(x,y);else ctx.lineTo(x,y);
        }
        ctx.stroke();
      });
      const under=K.mat(0x281321,{roughness:0.97});
      K.add(museumPanel(14.97,0.009,2.88,0.007),under,0,0.006,0,{parent:rug,cast:false});
      const rugSurface=new T.PlaneGeometry(14.97,2.89,64,14).rotateX(-Math.PI/2),pos=rugSurface.attributes.position;
      for(let i=0;i<pos.count;i++){
        const x=pos.getX(i),z=pos.getZ(i),rim=Math.abs(z)/1.445;
        pos.setY(i,0.013+0.005*Math.sin(x*3.2)*rim**5+0.003*rim**9);
      }
      rugSurface.computeVertexNormals();
      K.add(rugSurface,K.texMat(carpet,{roughness:0.94,relief:0.24}),0,0,0,{parent:rug,cast:false});
      const fringe=[];
      for(const side of [-1,1])for(let i=0;i<23;i++){
        const z=-1.337+i*0.121;
        fringe.push([boneCurve([[side*7.454,0.015,z],[side*7.525,0.016,z+0.010*Math.sin(i*2)],
          [side*(7.568+(i%3)*0.011),0.008,z+0.018]], [0.006,0.007,0.003],4,4),i%3===0?0xc99f62:0x936840]);
      }
      K.merge(fringe,K.vcol({roughness:0.85}),{parent:rug,cast:false}).name='Franjas do tapete';
      const seat=new T.CylinderGeometry(0.207,0.196,0.057,14).scale(0.96,1,1.08);
      const backShape=[[-0.192,0.465],[-0.198,0.775],[-0.169,0.929],[-0.081,0.976],
        [0.085,0.976],[0.171,0.929],[0.198,0.774],[0.192,0.465],[0.147,0.463],
        [0.147,0.754],[0.139,0.878],[0.083,0.925],[-0.083,0.925],[-0.139,0.878],[-0.147,0.754],[-0.147,0.463]];
      const back=fossilPlate(backShape,[],0.034,0.011);
      const darkWood=K.mat(0x3d2821,{roughness:0.57});
      const crest=new T.LatheGeometry([[0,0],[0.076,0],[0.086,0.013],[0.08,0.024],[0,0.028]]
        .map(p=>new T.Vector2(...p)),15).rotateX(Math.PI/2);
      for(const side of [-1,1])for(let row=0;row<2;row++)for(let i=0;i<5;i++){
        const x=side*(2.6+i),z=-3.5+row;
        const chair=K.group(x,0,z+2.95,Math.PI,seating);
        chair.name='Cadeira da plateia '+(side<0?'oeste ':'leste ')+(row*5+i+1);
        K.add(seat,stageMaterial,0,0.46,0,{parent:chair});
        K.add(museumPanel(0.389,0.055,0.403,0.026),darkWood,0,0.412,0,{parent:chair});
        K.add(back,brassD,0,0,-0.209,{parent:chair,rx:-0.08});
        K.add(crest,brassD,0,0.79,-0.232,{parent:chair,cast:false});
        for(const s of [-1,1]){
          K.add(boneCurve([[s*0.144,0.488,-0.239],[s*0.084,0.647,-0.247],
            [s*0.012,0.764,-0.261],[s*0.076,0.875,-0.272]],
          [0.013,0.010,0.013],10,6),brassD,0,0,0,{parent:chair,cast:false});
          for(const f of [-1,1]){
            K.add(boneG([s*0.177,0.027,f*0.18],[s*0.159,0.416,f*0.164],0.013,0.024),
              darkWood,0,0,0,{parent:chair});
            K.cyl(0.017,0.015,0.026,brassD,s*0.177,0.019,f*0.18,{parent:chair,cast:false},7);
          }
        }
        if((i+row)%2===0)K.slot(x,z,x,z-1,'sit');
      }
    }

    // Câmeras da plateia e da praça.
    const photoHousing=K.mat(0x24242e,{roughness:0.63,metalness:0.31});
    const photoGlass=K.mat(0x293d69,{roughness:0.12,metalness:0.47,emissive:0x293d69,emissiveIntensity:0.10});
    const flashOn=K.glow(0xf6ebde,3.1), flashOff=K.mat(0xd3c3aa,{roughness:0.55});
    const photoRig=(label,x,y,z,lensY,target,period,phase)=>{
      const rig=K.group(x,y,z,Math.atan2(target[0]-x,target[1]-z));
      rig.name=label;
      rig.userData.noCol=true;
      const tripod=K.group(0,0,0,0,rig);
      tripod.name='Tripé de '+label.toLowerCase();
      const headY=lensY-0.188;
      K.cyl(0.022,0.028,headY*0.39,K.iron,0,headY*0.78,0,{parent:tripod,cast:false},8);
      for(let i=0;i<3;i++){
        const a=0.33+i*Math.PI*2/3,dx=Math.cos(a),dz=Math.sin(a),foot=[dx*0.199,0.025,dz*0.201];
        K.add(boneCurve([[dx*0.037,headY*.86,dz*.037],[dx*.094,headY*.57,dz*.101],foot],
          [.015,.013,.009],7,6),photoHousing,0,0,0,{parent:tripod,cast:false});
        K.sphere(.021,K.iron,foot[0],.022,foot[2],{parent:tripod,cast:false},6,5);
      }
      K.add(museumPanel(.18,.055,.14,.018),brassD,0,headY,0,{parent:tripod,cast:false});
      const camera=K.group(0,headY+.083,0,0,rig);
      camera.name='Corpo, objetiva e flash de '+label.toLowerCase();
      K.add(museumPanel(.231,.138,.109,.023),photoHousing,0,0,0,{parent:camera});
      K.add(museumPanel(.084,.121,.033,.016),K.iron,.085,0,.054,{parent:camera,cast:false});
      K.cyl(.052,.054,.135,photoHousing,-.012,.002,.106,{parent:camera,rx:Math.PI/2,cast:false},17);
      for(const z of [.105,.152,.175])K.torus(.052,.006,brassD,-.012,.002,z,{parent:camera,cast:false},5,16);
      K.cyl(.041,.046,.012,photoGlass,-.012,.002,.184,{parent:camera,rx:Math.PI/2,cast:false},14);
      K.add(museumPanel(.105,.047,.084,.013),photoHousing,-.038,.094,.023,{parent:camera,cast:false});
      const lamp=K.add(museumPanel(.082,.025,.009,.006),flashOff,-.038,.097,.071,{parent:camera,cast:false});
      lamp.name='Emissor de '+label.toLowerCase();
      lamp.renderOrder=1;
      const glint=K.halo(-.038,.097,.089,0.36,0xffefd8,1.0,camera);
      glint.name='Flash de '+label.toLowerCase();
      glint.visible=false;
      K.tick((dt,t)=>{
        const u=(((t+phase)%period)+period)%period,burst=u<.079;
        lamp.material=burst?flashOn:flashOff;
        glint.visible=burst;
        glint.material.opacity=burst?1-u/.079:0;
      });
    };
    [[-4.60,1.7,-3.95],[4.80,1.7,-1.95],[-6.80,1.6,-1.0],[6.60,1.6,-4.42]].forEach(([x,y,z],i)=>
      photoRig('Câmera interna '+(i+1),x,0,z,y,[0,-5.55],3.7+i*.41,.356+i*.708));

    // ------------------------------------------------------------ vitrines de gemas (fundo à esquerda)
    const displayGlass = K.mat(0xb4d4e6, {
      roughness: 0.075, metalness: 0.04, transparent: true, opacity: 0.14, depthWrite: false, side: T.DoubleSide,
    });
    const insideGlass = K.mat(0x211e26, { roughness: 0.83 });
    const displayWood = K.mat(0x241b20, { roughness: 0.53, metalness: 0.08 });
    const showcase = (group, width, depth, floor, ceiling, frame, lights = false) => {
      const h = ceiling - floor, mid = floor + h / 2, edge = frame, glass = [];
      for (const s of [-1, 1]) {
        glass.push(K.add(new T.PlaneGeometry(width, h), displayGlass,
          0, mid, s * depth / 2, { parent: group, cast: false }));
        glass.push(K.add(new T.PlaneGeometry(depth, h).rotateY(Math.PI / 2), displayGlass,
          s * width / 2, mid, 0, { parent: group, cast: false }));
        for (const y of [floor + edge / 2, ceiling - edge / 2]) {
          K.box(width + edge, edge, edge, brassD, 0, y, s * depth / 2, { parent: group });
          K.box(edge, edge, depth + edge, brassD, s * width / 2, y, 0, { parent: group });
        }
        for (const t of [-1, 1]) {
          K.box(edge, h, edge, brassD, s * width / 2, mid, t * depth / 2, { parent: group, cast: false });
          K.cyl(edge * 0.35, edge * 0.35, 0.008, gilt, s * width / 2, ceiling, t * depth / 2, { parent: group }, 6);
        }
      }
      glass.push(K.add(new T.PlaneGeometry(width, depth).rotateX(-Math.PI / 2), displayGlass,
        0, ceiling - edge * 0.35, 0, { parent: group, cast: false }));
      glass.forEach((pane, i) => { pane.name = 'Vidro expositivo ' + (i + 1); });
      if (!lights) return [];
      const source = K.glow(0xffefd3, 1.8), strips = [];
      for (const s of [-1, 1]) {
        const y = ceiling - edge * 1.10;
        strips.push(K.box(width - 0.09, 0.013, 0.021, source, 0, y, s * (depth / 2 - 0.039), { parent: group, cast: false }));
        strips.push(K.box(0.021, 0.013, depth - 0.1, source, s * (width / 2 - 0.039), y, 0, { parent: group, cast: false }));
      }
      strips.forEach((strip, i) => { strip.name = 'Luz interna da vitrine ' + (i + 1); });
      return strips;
    };
    const exhibitCaption = (group, w, h, x, y, z, text, ry = 0) => {
      const plate = K.group(x, y, z, ry, group);
      K.add(museumPanel(w, h, 0.028, 0.015), brassD, 0, 0, 0, { parent: plate });
      K.sign(text, w - 0.035, h - 0.029, 0, 0, 0.019,
        { parent: plate, bg: '#222127', color: '#f3d9a1', size: 36, w: 768, h: 72 });
      for (const s of [-1, 1])
        K.cyl(0.013, 0.013, 0.008, gilt, s * (w / 2 - 0.026), 0, 0.021, { parent: plate, rx: Math.PI / 2 }, 6);
      return plate;
    };
    const cutGem = (sides, width, depth, height, palette, offset = 0) => {
      const positions = [], colors = [];
      const table = [], shoulder = [], girdle = [], pavilion = [];
      for (let i = 0; i < sides; i++) {
        const a = offset + i / sides * Math.PI * 2;
        const ring = (r, y, drift = 0) => [Math.cos(a + drift) * width * r, y * height, Math.sin(a + drift) * depth * r];
        table.push(ring(0.59, 0.40, Math.PI / sides));
        shoulder.push(ring(0.88, 0.23, Math.PI / sides));
        girdle.push(ring(1, 0.02));
        pavilion.push(ring(0.83, -0.2));
      }
      const c = new T.Color();
      const normal = new T.Vector3(), first = new T.Vector3(), second = new T.Vector3(), center = new T.Vector3();
      const face = (a, b, d, color) => {
        first.fromArray(b).sub(center.fromArray(a));
        second.fromArray(d).sub(center);
        normal.crossVectors(first, second);
        center.fromArray(a).multiplyScalar(3).add(first).add(second);
        positions.push(...a, ...(normal.dot(center) > 0 ? b : d), ...(normal.dot(center) > 0 ? d : b));
        c.setHex(palette[color % palette.length]);
        for (let i = 0; i < 3; i++) colors.push(c.r, c.g, c.b);
      };
      for (let i = 0; i < sides; i++) {
        const n = (i + 1) % sides, prev = (i + sides - 1) % sides;
        face([0, height * 0.4, 0], table[n], table[i], 0);
        face(table[i], table[n], shoulder[i], 1);
        face(shoulder[i], table[n], shoulder[n], i + 2);
        face(shoulder[i], girdle[i], girdle[n], i + 1);
        face(shoulder[i], shoulder[n], girdle[n], i + 4);
        face(girdle[i], pavilion[i], girdle[n], i + 3);
        face(girdle[i], pavilion[prev], pavilion[i], i + 2);
        face(pavilion[i], [0, -height * 0.58, 0], pavilion[n], i + 1);
      }
      const geo = new T.BufferGeometry();
      geo.setAttribute('position', new T.Float32BufferAttribute(positions, 3));
      geo.setAttribute('color', new T.Float32BufferAttribute(colors, 3));
      geo.computeVertexNormals();
      return geo;
    };
    const gemstoneMat = K.vcol({ roughness: 0.24, metalness: 0.42, emissive: 0x182543, emissiveIntensity: 0.20 });
    const gemCase = (x, z, label, specimen) => {
      const large = specimen === 0, width = large ? 0.83 : 0.60;
      const g = K.group(x, 0, z);
      g.name = 'Vitrine de ' + label;
      K.add(museumPanel(width + 0.11, 0.08, width + 0.10, 0.037), brassD, 0, 0.052, 0, { parent: g });
      K.add(museumPanel(width + 0.042, 0.87, width + 0.045, 0.055), displayWood, 0, 0.539, 0, { parent: g });
      K.add(museumPanel(width + 0.109, 0.074, width + 0.10, 0.034), brassD, 0, 0.997, 0, { parent: g });
      K.add(museumPanel(width - 0.024, 0.046, width - 0.024, 0.021), velvet, 0, 1.053, 0, { parent: g });
      showcase(g, width - 0.012, width - 0.012, 1.035, large ? 1.83 : 1.59, 0.023);
      exhibitCaption(g, width + 0.02, 0.123, 0, 0.641, width / 2 + 0.039, label.toUpperCase());
      K.lathe([[0,0],[0.17,0],[0.19,0.025],[0.14,0.068],[0.142,0.081],[0,0.081]], brassD, 0, 1.077, 0, { parent: g }, 22);
      K.lathe([[0,0],[0.125,0],[0.142,0.024],[0.119,0.052],[0,0.052]], insideGlass, 0, 1.155, 0, { parent: g }, 20);
      const mount = K.group(0, 1.207, 0, 0, g);
      mount.name = 'Berço giratório de ' + label;
      K.colR(x, z, large ? 0.494 : 0.38);
      K.pool(x, z, large ? 0.91 : 0.7, [0x2a5cff, 0x20d070, 0xa040ff, 0xf0f4ff][specimen], 0.29);
      if (!large) {
        const variants = [
          { sides: 8, w: 0.127, d: 0.083, h: 0.121, palette: [0x73c594,0x28a36b,0x247a49,0x1f533e,0x92d8b1] },
          { sides: 12, w: 0.118, d: 0.101, h: 0.142, palette: [0x9e73c4,0xbe98e4,0x57387c,0x72449d,0x865ad1] },
          { sides: 9, w: 0.113, d: 0.113, h: 0.158, palette: [0xe0edf2,0xffffff,0x93acc3,0x6b798d,0xc4deef] },
        ];
        const gem = variants[specimen - 1];
        K.add(cutGem(gem.sides, gem.w, gem.d, gem.h, gem.palette, specimen * 0.13), gemstoneMat,
          0, gem.h * 0.58, 0, { parent: mount, cast: false, ry: specimen * 0.18 }).name = label;
        return mount;
      }
      const blue = K.group(0, 0, 0, 0, mount);
      blue.name = 'Safira Estrela de Bengala';
      const sapphire = K.mat(0x153f83, {
        roughness: 0.145, metalness: 0.27, emissive: 0x1b57c1, emissiveIntensity: 0.43, envMapIntensity: 0.85,
      });
      const profile = [[0,0],[0.112,0],[0.176,0.022],[0.191,0.068],[0.175,0.109],
        [0.137,0.146],[0.083,0.17],[0.032,0.184],[0,0.187]];
      K.lathe(profile, sapphire, 0, 0, 0, { parent: blue, s: [0.87, 1, 1.12] }, 34);
      const shine = K.mat(0xb4d1ff, { roughness: 0.35, emissive: 0x6ca9ff, emissiveIntensity: 0.55 });
      for (let i = 0; i < 6; i++) {
        const a = Math.PI / 6 + Math.PI / 3 * i;
        const point = (r, y) => [Math.cos(a) * r * 0.87, y, Math.sin(a) * r * 1.12];
        K.add(boneCurve([point(0.003, 0.189), point(0.045, 0.183), point(0.099, 0.165),
          point(i % 2 ? 0.132 : 0.15, i % 2 ? 0.15 : 0.137)], [0.009, 0.007, 0.004, 0.0007], 8, 5),
        shine, 0, 0, 0, { parent: blue, cast: false });
      }
      const red = K.group(0, 0, 0, 0, mount);
      red.name = 'Réplica de Bengala';
      K.add(cutGem(10, 0.175, 0.19, 0.227, [0xff8588, 0xf64653, 0xae1130, 0xd92357, 0x790f35]), gemstoneMat,
        0, 0.132, 0, { parent: red, cast: false });
      red.visible = false;
      const halo = K.halo(x, 1.34, z, 0.53, 0x376deb, 0.59);
      return { mount, blue, red, halo };
    };
    const star = gemCase(-11.6, -6.6, 'Estrela de Bengala', 0);
    const gemsSmall = [gemCase(-13.8, -7.0, 'Esmeralda', 1), gemCase(-13.8, -4.6, 'Ametista', 2), gemCase(-12.0, -3.6, 'Cristal de rocha', 3)];
    const gemLight = K.plight(-12.2, 2.2, -5.6, 0x7fa0ff, 1.4, 7);
    let gemSpin = 0.6, gemTake = 0;
    K.tick(dt => {
      star.mount.rotation.y += dt * gemSpin;
      gemsSmall.forEach((mount, i) => { mount.rotation.y += dt * (0.4 + i * 0.15); });
    });
    K.tell('gema', live => {
      const take = ++gemTake;
      star.blue.visible = false;
      star.red.visible = true;
      star.halo.material.color.set(0xff2030).multiplyScalar(0.84);
      gemLight.color.set(0xff3040);
      gemSpin = live ? 8 : 1;
      if (live) K.anim(1.6, e => { if (take === gemTake) gemSpin = 8 - 7 * e; });
    }, () => {
      gemTake++;
      star.blue.visible = true;
      star.red.visible = false;
      star.mount.rotation.y = 0;
      star.halo.material.color.set(0x376deb).multiplyScalar(0.59);
      gemLight.color.set(0x7fa0ff);
      gemSpin = 0.6;
    });
    {
      const minerals = K.group(-11.9, 1.56, -7.79);
      minerals.name = 'Coleção mineral da parede';
      K.add(museumPanel(3.4, 1.56, 0.25, 0.062), displayWood, 0, 0, 0, { parent: minerals });
      K.add(museumPanel(3.2, 1.36, 0.073, 0.031), insideGlass, 0, 0, 0.135, { parent: minerals });
      for (const y of [-0.59, 0.06, 0.68])
        K.add(museumPanel(3.19, 0.055, 0.31, 0.022), brassD, 0, y, 0.18, { parent: minerals });
      for (const x of [-1.59, 0, 1.59])
        K.add(museumPanel(0.031, 1.34, 0.25, 0.014), brassD, x, 0.035, 0.234, { parent: minerals });
      K.add(new T.PlaneGeometry(3.16, 1.269), displayGlass, 0, 0.04, 0.355, { parent: minerals, cast: false });
      const colors = [0x7cabc8,0xba9ae0,0xdca95d,0x75bc92,0xd89283,0xc5cbe0];
      const rand = K.rng(698);
      for (let i = 0; i < 14; i++) {
        const x = -1.35 + (i % 7) * 0.450, y = i < 7 ? -0.548 : 0.103;
        const parts = [[new T.DodecahedronGeometry(1,0).scale(0.157,0.045,0.091).translate(0,0.016,0), 0x514740]];
        for (let j = 0; j < 5; j++) {
          const height = 0.085 + rand() * 0.198, r = 0.021 + rand() * 0.018;
          const g = new T.LatheGeometry([[0,0],[r,0],[r,height*0.74],[r*0.53,height*0.94],[0,height]]
            .map(p => new T.Vector2(...p)), 5 + (i % 2));
          g.rotateZ((j - 2) * 0.26).rotateY(rand() * 2.4)
            .translate((j - 2) * 0.039, 0.037, 0.008 + (rand() - 0.5) * 0.078);
          parts.push([g, colors[(i + (j === 4 ? 1 : 0)) % colors.length]]);
        }
        const cluster = K.group(x, y, 0.235, 0, minerals);
        cluster.name = 'Amostra mineral ' + (i + 1);
        K.merge(parts, gemstoneMat, { parent: cluster, cast: false });
        K.box(0.128, 0.014, 0.009, gilt, x, y - 0.013, 0.349, { parent: minerals, cast: false });
      }
      for (const y of [0.03, 0.651]) K.box(3.09, 0.011, 0.022, K.glow(0xffe1ba, 1.1), 0, y, 0.206, { parent: minerals, cast: false });
      exhibitCaption(minerals, 2.2, 0.22, 0, 0.98, 0.112, 'GEMAS E METEORITOS');
    }
    [[-13.7, -5.8, -13.8, -7.0], [-12.0, -2.8, -12.0, -3.6], [-10.4, -6.7, -11.6, -6.6]]
      .forEach(([x, z, a, b]) => K.slot(x, z, a, b, 'view'));

    // ------------------------------------------------------------ vitrine do meteorito
    {
      const cx = -11.8, cz = -0.8, g = K.group(cx, 0, cz);
      g.name = 'Vitrine do meteorito de Bendegó';
      K.add(museumPanel(1.97, 0.081, 1.92, 0.034), brassD, 0, 0.052, 0, { parent: g });
      K.add(museumPanel(1.87, 0.653, 1.85, 0.064), displayWood, 0, 0.386, 0, { parent: g });
      K.add(museumPanel(1.96, 0.072, 1.96, 0.033), brassD, 0, 0.72, 0, { parent: g });
      K.add(museumPanel(1.71, 0.037, 1.7, 0.017), insideGlass, 0, 0.759, 0, { parent: g });
      for (const x of [-0.65, 0.65]) for (const z of [-0.64, 0.64])
        K.add(museumPanel(0.145, 0.07, 0.142, 0.031), lacquer, x, 0.044, z, { parent: g });
      const strips = showcase(g, 1.72, 1.72, 0.75, 2.18, 0.043, true);
      exhibitCaption(g, 1.56, 0.151, 0, 0.42, 0.945, 'METEORITO DE BENDEGÓ · FRAGMENTO');
      const stand = K.group(0, 0.769, 0, 0, g);
      stand.name = 'Berço do meteorito';
      K.lathe([[0,0],[0.33,0],[0.35,0.026],[0.306,0.056],[0.26,0.083],[0,0.083]], brassD, 0, 0, 0, { parent: stand }, 24);
      const stone = new T.IcosahedronGeometry(1, 13), pa = stone.attributes.position;
      const tint = [], shade = new T.Color(), rust = new T.Color(0x806650), n = new T.Vector3(), dents = [];
      const rand = K.rng(4871);
      for (let i = 0; i < 22; i++) {
        const theta = rand() * Math.PI * 2, y = rand() * 2 - 1, r = Math.sqrt(1 - y * y);
        dents.push({ direction: new T.Vector3(r * Math.cos(theta), y, r * Math.sin(theta)),
          depth: 0.042 + rand() * 0.093, spread: 0.020 + rand() * 0.071 });
      }
      for (let i = 0; i < pa.count; i++) {
        n.fromBufferAttribute(pa, i).normalize();
        const { x, y, z } = n;
        let hollow = 0;
        for (const dent of dents) {
          const u = (1 - n.dot(dent.direction)) / dent.spread;
          hollow += dent.depth * Math.exp(-u * u * 1.9);
        }
        const noise = Math.sin(x * 15 + y * 12 + z * 13) * Math.cos(z * 23 - y * 7 + x * 5);
        const shape = 0.97 + 0.14 * Math.sin(x * 4 - z * 3) * Math.cos(y * 3 + z * 3)
          + 0.07 * Math.sin(y * 9 - z * 6) + 0.022 * noise - hollow;
        pa.setXYZ(i, x * shape * 0.54, y * shape * 0.365, z * shape * 0.39);
        const t = T.MathUtils.clamp(0.34 + 0.30 * Math.sin(x * 12 + y * 10) * Math.cos(z * 13) - hollow * 1.03 + noise * 0.13, 0, 1);
        shade.setHex(0x302722).lerp(rust, t);
        tint.push(shade.r, shade.g, shade.b);
      }
      stone.setAttribute('color', new T.Float32BufferAttribute(tint, 3));
      stone.computeVertexNormals();
      const rock = K.add(stone, K.vcol({ roughness: 0.76, metalness: 0.33 }), 0, 1.238, 0, { parent: g, ry: 0.48, rz: 0.23 });
      rock.name = 'Fragmento de Bendegó';
      g.updateWorldMatrix(true, true);
      const supportRay = new T.Raycaster();
      for (const [i, a] of [0.45, 2.53, 4.61].entries()) {
        const dx = Math.cos(a), dz = Math.sin(a);
        supportRay.set(stand.localToWorld(new T.Vector3(dx * 0.237, -0.12, dz * 0.237)), UP);
        const hit = supportRay.intersectObject(rock)[0];
        if (!hit) continue;
        const contact = stand.worldToLocal(hit.point).toArray();
        const foot = [dx * 0.29, 0.04, dz * 0.29];
        const elbow = [dx * 0.312, contact[1] * 0.67, dz * 0.312];
        const saddle = [contact[0], contact[1] - 0.008, contact[2]];
        K.add(boneCurve([foot, elbow, saddle], [0.038, 0.029, 0.024], 12, 8),
          brassD, 0, 0, 0, { parent: stand }).name = 'Apoio do meteorito ' + (i + 1);
        K.add(new T.SphereGeometry(0.027, 9, 6).scale(1.24, 0.72, 1.24), K.iron,
          saddle[0], saddle[1], saddle[2], { parent: stand, cast: false });
      }
      const power = K.group(0.956, 0.48, 0.02, Math.PI / 2, g);
      power.name = 'Interruptor da vitrine de Bendegó';
      K.add(museumPanel(0.153, 0.196, 0.056, 0.021), lacquer, 0, 0, 0, { parent: power });
      K.add(museumPanel(0.093, 0.129, 0.022, 0.014), K.iron, 0, 0, 0.036, { parent: power });
      const rocker = K.add(museumPanel(0.051, 0.05, 0.023, 0.009), brassD, 0, -0.026, 0.059, { parent: power, rx: -0.22 });
      rocker.name = 'Tecla da vitrine de Bendegó';
      const on = K.glow(0x7bff94, 1.8), off = K.glow(0xff422f, 2.1);
      const status = K.sphere(0.013, on, 0, 0.045, 0.057, { parent: power, cast: false }, 8, 5);
      status.name = 'Indicador da vitrine de Bendegó';
      const halo = K.halo(cx, 1.55, cz, 1.14, 0xfff0d0, 0.34);
      const pool = K.pool(cx, cz, 1.8, 0xfff0d0, 0.45);
      const spot = K.spot(cx + 0.5, 4.2, cz + 1.2, cx, 1.1, cz, 0xfff4e0, 3.0, 8, 0.4);
      spot.name = 'Refletor do meteorito';
      const setDisplayLight = enabled => {
        strips.forEach(s => { s.visible = enabled; });
        halo.visible = pool.visible = enabled;
        spot.intensity = enabled ? 3 : 0;
      };
      let take = 0;
      K.tell('meteorito', live => {
        const active = ++take;
        status.material = off;
        const update = (e, u) => {
          if (active !== take) return;
          rocker.rotation.x = -0.22 + 0.44 * Math.min(1, u * 3);
          setDisplayLight(u < 1 && Math.sin(u * 42 + 0.8) > -0.26);
        };
        if (live) K.anim(1.2, update);
        else update(1, 1);
      }, () => {
        take++;
        status.material = on;
        rocker.rotation.x = -0.22;
        setDisplayLight(true);
      });
      K.col(-12.9, -1.9, -10.7, 0.3);
      ropeLine([[-13.2,.55],[-12.0,.75],[-10.8,.55]],false,'Barreira do meteorito');
      [[-11.8, 0.95, -11.8, -0.8], [-13.0, 0.95, -11.8, -0.8]].forEach(([x, z, a, b]) => K.slot(x, z, a, b, 'view'));
    }

    // ------------------------------------------------------------ elefante empalhado
    {
      const eg = K.group(-11.7, 0.35, 5.6);
      eg.name = 'Elefante da exposição';
      const base = K.group(0, 0, 0, 0, eg);
      base.name = 'Pedestal do elefante';
      const basePart = (w, h, d, r, m, y) => K.add(museumPanel(w, h, d, r), m, 0, y, 0, { parent: base });
      basePart(4.14, 0.093, 2.94, 0.042, oakDark, -0.306);
      basePart(4.01, 0.249, 2.78, 0.053, oakDark, -0.184);
      basePart(4.13, 0.031, 2.88, 0.014, brassD, -0.067);
      basePart(4.09, 0.12, 2.83, 0.05, K.mat(0x464038, { roughness: 0.84 }), -0.052);
      for (const z of [-1.396, 1.396]) for (const x of [-1.31, 1.31])
        K.add(museumPanel(0.79, 0.16, 0.018, 0.008), K.mat(0x523c2a, { roughness: 0.47 }), x, -0.187, z, { parent: base, cast: false });
      K.add(museumPanel(1.94, 0.195, 0.031, 0.011), brassD, 0.18, -0.17, 1.406, { parent: base });
      K.sign('LOXODONTA AFRICANA', 1.8, 0.147, 0.18, -0.17, 1.425, { parent: base, color: '#f0d712', bg: '#32231a', size: 48, w: 512, h: 64 });
      const grain = K.rng(4218);
      const sk = K.canvasTex(256, 256, (g, w, h) => {
        g.fillStyle = '#82766b';
        g.fillRect(0, 0, w, h);
        for (let i = 0; i < 360; i++) {
          const x = grain() * w, y = grain() * h, span = 6 + 22 * grain(), wave = grain() * 7 - 3.5;
          for (const dx of [-w, 0, w]) {
            g.lineWidth = 0.45 + 1.08 * grain();
            g.strokeStyle = 'rgba(48,39,35,.37)';
            g.beginPath(); g.moveTo(x + dx, y);
            g.quadraticCurveTo(x + dx + span * 0.43, y + wave, x + dx + span, y - wave * 0.39); g.stroke();
            g.strokeStyle = 'rgba(175,155,133,.21)';
            g.beginPath(); g.moveTo(x + dx, y + 1.1);
            g.quadraticCurveTo(x + dx + span * 0.43, y + wave + 1.1, x + dx + span, y - wave * 0.39 + 1.1); g.stroke();
          }
        }
        K.grain(g, w, h, 12);
      }, [2.2, 2.2]);
      const skin = K.texMat(sk, { roughness: 0.92, relief: 0.19 });
      const earSkin = K.texMat(sk, { color: 0xba9d96, roughness: 0.92, relief: 0.13 });
      const nail = K.mat(0x9c8a71, { roughness: 0.67 }), eye = K.mat(0x201715, { roughness: 0.38 });
      const hair = K.mat(0x402e26, { roughness: 0.91 });
      const animal = K.group(0, 0, 0, 0, eg);
      animal.name = 'Pele, presas e pés do elefante';
      const add = (geo, material) => K.add(geo, material, 0, 0, 0, { parent: animal });
      add(fossilSweep([[-1.55, 1.91, 0], [-1.21, 1.82, 0], [-0.46, 1.86, 0], [0.39, 1.98, 0], [1.14, 1.96, 0], [1.49, 2.09, 0]],
        [[0.008, 0.013], [0.69, 0.79], [0.81, 0.99], [0.82, 0.92], [0.69, 0.71], [0.15, 0.20]], 23, 24), skin).name = 'Torso e cernelha';
      add(fossilSweep([[0.87, 2.25, 0], [1.23, 2.38, 0], [1.66, 2.34, 0], [1.97, 2.19, 0], [2.082, 2.08, 0]],
        [[0.23, 0.29], [0.49, 0.65], [0.46, 0.59], [0.33, 0.43], [0.08, 0.10]], 18, 20), skin).name = 'Cabeça e face';
      for (const side of [-1, 1]) {
        for (const [toeX, hipX, lean, toeZ] of [[0.92, 0.72, 0.12 * side, 0.46], [-1.02, -0.84, -0.095 * side, 0.53]]) {
          const z = side * toeZ;
          add(fossilSweep([[hipX, 1.68, z * 0.77], [hipX + lean, 1.31, z * 0.96], [toeX - 0.086, 0.78, z],
            [toeX - 0.046, 0.35, z], [toeX, 0.14, z], [toeX + 0.013, 0.055, z], [toeX + 0.013, -0.003, z]],
          [[0.195, 0.235], [0.303, 0.315], [0.242, 0.268], [0.209, 0.236], [0.218, 0.245], [0.259, 0.271], [0.263, 0.281]],
          18, 15), skin);
          for (let i = -2; i <= 2; i++) {
            const x = toeX + 0.242 - 0.020 * i * i;
            add(new T.SphereGeometry(1, 9, 6).scale(0.049, 0.057, 0.039).translate(x, 0.059, z + i * 0.081), nail);
          }
        }
        const pinna = fossilPlate([[0.89,2.47],[0.99,2.72],[1.21,2.85],[1.47,2.77],[1.53,2.54],[1.47,2.31],
          [1.34,1.88],[1.15,1.64],[0.93,1.67],[0.68,1.97],[0.67,2.23]], [], 0.034, 0.015);
        const p = pinna.attributes.position, uv = pinna.attributes.uv;
        for (let i = 0; i < p.count; i++) {
          const x = p.getX(i), y = p.getY(i);
          const spread = T.MathUtils.clamp((1.49 - x) / 0.88, 0, 1);
          p.setZ(i, side * (0.37 + spread * (0.34 + 0.45 * Math.sin((y - 1.50) * 2.2))) + p.getZ(i));
          uv.setXY(i, (x - 0.67) * 0.95, (y - 1.64) * 0.65);
        }
        pinna.computeVertexNormals();
        add(pinna, earSkin).name = 'Orelha esculpida';
        add(boneCurve([[1.48, 2.64, side * 0.42], [1.28, 2.50, side * 0.58], [1.09, 2.24, side * 0.78], [0.99, 1.89, side * 0.73]],
          [0.065, 0.068, 0.04, 0.011], 12, 8), skin);
        add(new T.SphereGeometry(1, 12, 8).scale(0.084, 0.051, 0.040)
          .rotateY(side * 0.38).translate(1.76, 2.469, side * 0.425), eye);
        add(boneCurve([[1.68, 2.472, side * 0.42], [1.748, 2.506, side * 0.456], [1.835, 2.478, side * 0.413]],
          [0.022, 0.035, 0.019], 9, 7), skin);
        add(boneCurve([[1.86, 1.94, side * 0.298], [2.02, 1.71, side * 0.355], [2.23, 1.53, side * 0.378],
          [2.48, 1.49, side * 0.345], [2.66, 1.57, side * 0.303]],
        [0.115, 0.103, 0.076, 0.043, 0.003], 22, 11), ivory).name = 'Presa curva';
      }
      add(boneCurve([[-1.48, 1.98, 0.03], [-1.67, 1.63, 0.06], [-1.68, 1.27, 0.16], [-1.55, 0.97, 0.22], [-1.49, 0.83, 0.15]],
        [0.082, 0.072, 0.051, 0.037, 0.019], 16, 8), skin);
      add(boneCurve([[-1.55, 0.99, 0.20], [-1.49, 0.83, 0.15], [-1.53, 0.71, 0.105]], [0.031, 0.075, 0.008], 7, 6), hair);

      const trunkProfile = [[0.204, 0.226], [0.175, 0.197], [0.136, 0.149], [0.098, 0.108], [0.066, 0.073], [0.061, 0.067], [0.013, 0.019]];
      const rest = fossilSweep([[1.93, 2.16, 0], [2.062, 2.04, 0], [2.154, 1.77, 0.007], [2.18, 1.39, 0.022],
        [2.149, 0.99, 0.051], [2.205, 0.60, 0.075], [2.338, 0.478, 0.083], [2.382, 0.493, 0.084]], trunkProfile, 30, 14);
      const curled = fossilSweep([[1.93, 2.16, 0], [2.062, 2.04, 0], [2.151, 1.77, 0.009], [2.194, 1.42, 0.038],
        [2.309, 1.13, 0.092], [2.520, 1.086, 0.121], [2.658, 1.252, 0.098], [2.624, 1.375, 0.077]], trunkProfile, 30, 14);
      curled.attributes.position.name = curled.attributes.normal.name = 'Enrolada';
      rest.morphAttributes.position = [curled.attributes.position];
      rest.morphAttributes.normal = [curled.attributes.normal];
      const trunkMaterial = skin.clone();
      trunkMaterial.morphTargets = trunkMaterial.morphNormals = true;
      const trunk = add(rest, trunkMaterial);
      trunk.name = 'Tromba animada do elefante';
      const setTrunk = weight => { trunk.morphTargetInfluences[0] = weight; };
      let trunkTake = 0;
      K.tell('elefante', live => {
        const take = ++trunkTake;
        if (live) K.anim(1.8, weight => {
          if (take === trunkTake) setTrunk(weight);
        });
        else setTrunk(1);
      }, () => {
        trunkTake++;
        setTrunk(0);
      });

      K.spot(-8.6, 3.2, 8.6, -11.7, 1.8, 5.6, 0xffe6c0, 2.4, 12, 0.5);
      K.pool(-11.7, 5.6, 2.4, 0xffd8a0, 0.25);
      K.col(-13.9, 3.4, -9.6, 7.8);
      ropeLine([[-9.5,3.3],[-9.5,5.55],[-9.5,7.85],[-11.6,7.85],[-13.8,7.85]],false,'Barreira do elefante');
    }
    [[-11.0, 8.45, -11.7, 5.6], [-12.7, 8.45, -11.7, 5.6], [-9.0, 3.0, -11.7, 5.6]]
      .forEach(([x, z, a, b]) => K.slot(x, z, a, b, 'view'));

    // ------------------------------------------------------------ mesas redondas do jantar
    const latheProfile = (points, sides) => new T.LatheGeometry(points.map(p => new T.Vector2(...p)), sides);
    const coupe = latheProfile([[0,0],[0.037,0],[0.042,0.004],[0.040,0.007],[0.013,0.010],[0.006,0.017],
      [0.006,0.056],[0.010,0.060],[0.022,0.066],[0.039,0.076],[0.052,0.094],[0.055,0.107],
      [0.0517,0.107],[0.048,0.095],[0.036,0.081],[0.020,0.071],[0,0.066]], 13);
    const champagne = latheProfile([[0,0.068],[0.016,0.070],[0.030,0.077],[0.046,0.092],[0.046,0.094],[0,0.094]], 13);
    const crystal = K.mat(0xc4dcea,{roughness:0.095,metalness:0.10,envMapIntensity:1.17,
      transparent:true,opacity:0.30,depthWrite:false,side:T.DoubleSide});
    const drink = K.mat(0xc99540,{roughness:0.24,metalness:0.04,emissive:0xe2a653,emissiveIntensity:0.17});
    const porcelain = latheProfile([[0,0],[0.074,0],[0.084,0.006],[0.098,0.006],[0.121,0.018],[0.122,0.024],
      [0.111,0.024],[0.092,0.014],[0,0.014]], 24);
    const chargerMesh = latheProfile([[0,0],[0.13,0],[0.148,0.007],[0.153,0.013],[0.151,0.016],
      [0.139,0.017],[0.12,0.008],[0,0.008]], 24);
    const plateTrim = latheProfile([[0.112,0.0248],[0.113,0.026],[0.115,0.0265],[0.116,0.026],[0.116,0.0248]], 24);
    const stemMetal = K.mat(0xbfc4cc,{roughness:0.33,metalness:0.68});
    const fork = (() => {
      const pieces = [[boneCurve([[0,0.005,-0.087],[0,0.008,-0.042],[0,0.004,0.004],[0,0.007,0.034]],
        [[0.008,0.003],[0.007,0.003],[0.004,0.002],[0.012,0.003]],10,6),0xd2d7dd]];
      for(let i=0;i<4;i++){
        const x=(i-1.5)*0.007;
        pieces.push([boneCurve([[x,0.006,0.025],[x*1.07,0.004,0.047],[x,0.012,0.074]],
          [[0.0028,0.0023],[0.0024,0.0021],[0.0012,0.001]],7,5),0xb6c2ca]);
      }
      return K.juntar(pieces);
    })();
    const knife = (() => {
      const blade = fossilPlate([[-0.005,-0.007],[-0.006,0.059],[-0.002,0.083],[0.005,0.085],
        [0.014,0.071],[0.017,0.052],[0.014,0.01],[0.008,-0.007]], [],0.003,0.0012)
        .rotateX(Math.PI/2).translate(0,0.005,0.054);
      const handle = boneCurve([[0,0.006,-0.096],[0,0.008,-0.065],[0,0.005,-0.021],[0,0.006,0.010]],
        [[0.004,0.003],[0.0085,0.003],[0.0082,0.003],[0.006,0.003]],9,7);
      return K.juntar([[blade,0xbccad7],[handle,0xdee6e9]]);
    })();
    const napkin = (() => {
      const geo = new T.PlaneGeometry(0.112,0.103,18,15).rotateX(-Math.PI/2);
      const p = geo.attributes.position, rng = K.rng(327);
      const colors = [];
      for(let i=0;i<p.count;i++){
        const x=p.getX(i), z=p.getZ(i), u=x/0.056, v=z/0.0515;
        const fold=0.046*Math.max(0,1-Math.abs(u+v*0.42))*(0.51+0.48*Math.sin((v+1)*Math.PI/2));
        p.setXYZ(i,x*(0.96+v*0.19)+0.011*v,0.005+fold+Math.abs(Math.sin((u+v*.23)*9.7))*0.005,z);
        const weave=0.66+0.28*(1-Math.abs(u))+rng()*0.03;
        colors.push(weave*0.51,weave*0.055,weave*0.10);
      }
      geo.setAttribute('color',new T.Float32BufferAttribute(colors,3));geo.computeVertexNormals();
      return geo;
    })();
    const napkinMat=K.vcol({roughness:0.92,side:T.DoubleSide});
    const clothMat=K.texMat(K.canvasTex(128,128,(g,w,h)=>{
      g.fillStyle='#ebe2ce';g.fillRect(0,0,w,h);
      for(let y=0;y<h;y+=4){
        g.fillStyle=y%8===0?'rgba(90,66,46,.18)':'rgba(255,249,232,.70)';
        g.fillRect(0,y,w,1);
        g.fillRect(y,0,1,h);
      }
    },[12,2]),{roughness:0.94,relief:0.18});
    const dinnerCloth = (() => {
      const g = latheProfile([[0.881,0.024],[0.883,0.038],[0.868,0.153],[0.844,0.347],
        [0.808,0.562],[0.798,0.732],[0.799,0.769],[0.788,0.784]], 129);
      const p=g.attributes.position;
      for(let i=0;i<p.count;i++){
        const x=p.getX(i),y=p.getY(i),z=p.getZ(i),a=Math.atan2(x,z);
        const drape=1+(1-y/0.79)*(0.032*Math.cos(a*17)+0.011*Math.cos(a*34+0.32));
        const hem=(1-y/0.79)**4*(0.012+0.010*Math.sin(a*17+0.13));
        p.setXYZ(i,x*drape,y+hem,z*drape);
      }
      g.computeVertexNormals();return g;
    })();
    const candleBody=latheProfile([[0,0],[0.014,0],[0.016,0.009],[0.015,0.126],[0.013,0.137],
      [0.011,0.136],[0.009,0.129],[0,0.13]],11);
    const rosePetal = (() => {
      const geo=new T.PlaneGeometry(0.038,0.04,5,5);
      const pos=geo.attributes.position;
      for(let i=0;i<pos.count;i++){
        const x=pos.getX(i),y=pos.getY(i)+0.02,u=y/0.04;
        pos.setXYZ(i,x*(Math.sin(u*2.36)*0.75+0.19),y,0.005+u*u*0.029-(x/0.019)**2*u*0.006);
      }
      geo.computeVertexNormals();
      return geo;
    })();
    const tables=[[-6.4,5.4,0xc8322f],[-3.0,8.0,0xf6f3ec],[0.8,5.4,0xd9a441],[4.6,8.0,0xf6f3ec],[7.6,5.0,0xc8322f]];
    tables.forEach(([cx,cz,tone],ti)=>{
      const table=K.table(cx,cz,{r:0.8,h:0.759,topRadius:0.814,top:stageMaterial,cloth:false,glasses:0,candle:false});
      table.name='Mesa da gala '+(ti+1);
      K.add(dinnerCloth,clothMat,0,0,0,{parent:table});
      K.add(latheProfile([[0.787,0.781],[0.800,0.781],[0.804,0.784],[0.799,0.79],[0.785,0.789]],99),
        brassD,0,0,0,{parent:table,cast:false});
      const center=K.group(0,0.779,0,0,table);
      center.name='Candelabro da mesa '+(ti+1);
      K.lathe([[0,0],[0.079,0],[0.091,0.015],[0.074,0.029],[0.035,0.043],[0.018,0.086],
        [0.014,0.232],[0.026,0.277],[0.021,0.309],[0,0.309]],stemMetal,0,0,0,{parent:center},19);
      for(const a of [0.14,2.235,4.33]){
        const x=Math.cos(a),z=Math.sin(a),r=0.147;
        K.add(boneCurve([[x*0.012,0.178,z*0.012],[x*0.071,0.15,z*0.071],
          [x*0.128,0.218,z*0.128],[x*r,0.329,z*r]],[0.016,0.0115,0.013,0.009],13,7),
          stemMetal,0,0,0,{parent:center});
        K.lathe([[0,0],[0.014,0],[0.027,0.012],[0.028,0.017],[0.016,0.024],[0.013,0.041],[0,0.042]],
          stemMetal,x*r,0.306,z*r,{parent:center},13);
        K.add(candleBody,M.candle,x*r,0.337,z*r,{parent:center,cast:false});
        K.cyl(0.0026,0.0029,0.013,K.iron,x*r,0.473,z*r,{parent:center,cast:false},5);
        K.flame(cx+x*r,1.263,cz+z*r,0.016);
      }
      const flowers=K.group(-0.213,0.78,0.102,0,table);
      flowers.name='Flores e vaso da mesa '+(ti+1);
      K.lathe([[0,0],[0.046,0],[0.055,0.012],[0.052,0.045],[0.030,0.107],[0.034,0.132],
        [0.04,0.137],[0.036,0.141],[0.029,0.131],[0.026,0.101],[0.029,0.028],[0,0.021]],
        K.mat(0x3d6257,{roughness:0.31,metalness:0.15}),0,0,0,{parent:flowers},16);
      const bouquet=[];
      for (let i=0;i<5;i++){
        const a=i*2.4,dx=Math.cos(a)*0.057,dz=Math.sin(a)*0.065,h=0.188+(i%3)*0.019;
        bouquet.push([boneCurve([[0,0.068,0],[dx*0.4,0.136,dz*0.4],[dx,h,dz]],[0.003,0.003,0.002],7,5),0x42553a]);
        const palette=new T.Color(tone), shade=palette.clone().multiplyScalar(0.68);
        for(let j=0;j<8;j++){
          const layer=j<4?0.83:0.57;
          const petal=rosePetal.clone().scale(layer,layer,layer)
            .rotateY(j*Math.PI/2+(j<4?0.22:0.8)).translate(dx,h-0.003,dz);
          bouquet.push([petal,j<4?palette:shade]);
        }
      }
      K.merge(bouquet,K.vcol({roughness:0.82,side:T.DoubleSide}),{parent:flowers,cast:false});
      const servings=K.group(0,0,0,0,table);
      servings.name='Louça e talheres da mesa '+(ti+1);
      const plate=[],gold=[],rims=[],forks=[],knives=[],cups=[],folds=[];
      for(let k=0;k<6;k++){
        const a=k*Math.PI/3+0.3,dx=Math.cos(a),dz=Math.sin(a),px=-dz,pz=dx;
        const x=dx*0.55,z=dz*0.55,ry=Math.atan2(-dx,-dz);
        gold.push([x,0.778,z]);plate.push([x,0.785,z]);rims.push([x,0.785,z]);
        forks.push([x+px*0.168,0.784,z+pz*0.168,ry]);knives.push([x-px*0.168,0.784,z-pz*0.168,ry]);
        cups.push([dx*0.449-px*0.157,0.778,dz*0.449-pz*0.157]);folds.push([x,0.803,z,ry]);
        const chx=cx+dx*1.15,chz=cz+dz*1.15;
        const seat=K.chair(chx,chz,ry,{seat:clothMat,frame:brassD,back:lecternWood});
        seat.name='Cadeira do jantar '+(ti+1)+'.'+(k+1);
        K.add(museumPanel(0.325,0.336,0.024,0.019),stageMaterial,0,0.754,-0.153,{parent:seat,rx:-0.085,cast:false});
        for(const side of [-1,1])K.sphere(0.013,gilt,side*0.162,0.930,-0.17,{parent:seat,cast:false},6,5);
        if(k!==ti%6)K.slot(chx,chz,cx,cz,'sit');
      }
      const o={parent:servings,cast:false};
      K.inst(chargerMesh,gilt,gold,o).name='Sousplats de latão';
      K.inst(porcelain,ivory,plate,o).name='Pratos de porcelana';
      K.inst(plateTrim,brassD,rims,o).name='Filetes dos pratos';
      const silverWare=K.vcol({roughness:0.32,metalness:0.77});
      K.inst(fork,silverWare,forks,o).name='Garfos com quatro dentes';
      K.inst(knife,silverWare,knives,o).name='Facas do jantar';
      K.inst(coupe,crystal,cups,o).name='Taças do jantar';
      K.inst(champagne,drink,cups,o).name='Champanhe nas taças do jantar';
      K.inst(napkin,napkinMat,folds,o).name='Guardanapos de tecido dobrado';
      K.pool(cx,cz,1.6,0xffb060,0.28);
    });
    K.plight(0.5,3.4,6.6,0xffc080,1.6,15);

    // ------------------------------------------------------------ púlpito dos catálogos (entrada)
    {
      const entry = K.group(1.0, 0, 9.35);
      entry.name = 'Púlpito dos catálogos do leilão';
      const panel = (parent, w,h,d,r,m,x,y,z) => K.add(museumPanel(w,h,d,r),m,x,y,z,{parent});
      K.lathe([[0,0],[0.29,0],[0.329,0.022],[0.329,0.054],[0.279,0.079],[0.22,0.088],[0,0.09]],
        lecternWood,0,0.003,0,{parent:entry},24);
      K.lathe([[0,0],[0.13,0],[0.135,0.038],[0.091,0.112],[0.081,0.212],[0.063,0.5],[0.066,0.71],
        [0.113,0.799],[0.11,0.869],[0,0.869]],lecternWood,0,0.074,0,{parent:entry},20);
      for (const [r,y] of [[0.116,0.143],[0.073,0.621],[0.097,0.878]])
        K.torus(r,0.008,brassD,0,y,0,{parent:entry,rx:Math.PI/2},6,20);
      const tray = K.group(0,1.012,0,0,entry);
      tray.name = 'Bandeja do catálogo';
      tray.rotation.x = -0.378;
      const traySurface = K.group(0,0,0,Math.PI,tray);
      K.box(0.106,0.116,0.168,brassD,0,0.955,0,{parent:entry});
      panel(traySurface,0.723,0.048,0.541,0.022,lecternWood,0,0,0);
      panel(traySurface,0.657,0.016,0.458,0.009,lecternInset,0,0.024,0);
      panel(traySurface,0.672,0.038,0.037,0.012,brassD,0,0.037,0.245);
      const book = K.group(0,0.044,-0.003,0,traySurface);
      book.name = 'Catálogo aberto do lote 27';
      const binding = K.mat(0x202e44,{roughness:0.73});
      const swapped = K.mat(0x8f1e33,{roughness:0.60,emissive:0x560713,emissiveIntensity:0.17});
      const paperEdge = K.texMat(K.canvasTex(128,64,(g,w,h)=>{
        g.fillStyle='#cbba96';g.fillRect(0,0,w,h);
        for(let y=3;y<h;y+=4){
          g.fillStyle=y%3===0?'#f9e8b8':'#92806c';g.fillRect(0,y,w,y%3===0?2:1);
        }
      }),{roughness:0.94,relief:0.19});
      const covers = [], pages = [];
      const print = (left, altered)=>K.texMat(K.canvasTex(384,512,(g,w,h)=>{
        g.fillStyle=altered?'#f2d1c5':'#f1e6cc';g.fillRect(0,0,w,h);
        g.strokeStyle=altered?'#98364a':'#af884a';g.lineWidth=3;g.strokeRect(23,22,w-46,h-45);
        g.fillStyle=altered?'#8d1d36':'#20283a';
        g.font='700 30px Georgia';
        g.fillText(left?'CATÁLOGO':'LOTE 27',43,75);
        g.font='21px Georgia';
        g.fillText(left?'Gala beneficente':'Smilodon fatalis',43,115);
        if(left){
          g.fillRect(43,140,w-86,2);
          g.font='17px Georgia';
          for(const [i,line] of (altered?['Segunda via do catálogo','Registro de lotes','Cópia atualizada']:['Museu de História Natural','Salão dos Gigantes','Lotes e condições']).entries())
            g.fillText(line,43,187+i*34);
          for(let y=301;y<=405;y+=22){
            g.fillStyle='rgba(67,51,44,.33)';g.fillRect(43,y,w-103+(y%3)*8,2);
          }
        }else{
          g.fillStyle=altered?'#692235':'#283148';g.fillRect(43,142,w-86,216);
          g.strokeStyle='#dfc39a';g.lineWidth=7;g.beginPath();
          g.moveTo(78,256);g.bezierCurveTo(77,186,183,171,229,218);g.lineTo(288,233);
          g.lineTo(267,271);g.lineTo(183,256);g.lineTo(127,269);g.closePath();g.stroke();
          g.beginPath();g.moveTo(252,266);g.quadraticCurveTo(248,316,220,330);
          g.lineTo(218,272);g.stroke();
          g.fillStyle=altered?'#8d1d36':'#473224';g.font='700 19px Georgia';g.fillText(altered?'LANCE REVISADO':'LOTE EM EXPOSIÇÃO',43,416);
        }
        g.fillStyle='rgba(45,26,20,.19)';
        const edge=g.createLinearGradient(left?w:0,0,left?w-64:64,0);
        edge.addColorStop(0,'rgba(45,26,20,.26)');edge.addColorStop(1,'rgba(45,26,20,0)');
        g.fillStyle=edge;g.fillRect(0,0,w,h);
      }),{roughness:0.93});
      const pageMat = [false,true].map(active=>[print(true,active),print(false,active)]);
      const leafGeometry = side => {
        const mesh = new T.PlaneGeometry(0.285,0.39,11,6).rotateX(-Math.PI/2);
        const p = mesh.attributes.position;
        for(let i=0;i<p.count;i++){
          const x=p.getX(i)+side*0.144,z=p.getZ(i);
          const u=Math.abs(x)/0.288;
          p.setXYZ(i,x,0.026+(Math.sin(u*Math.PI)*0.014)+u*u*0.004+(z/0.195)**4*0.003,z);
        }
        mesh.computeVertexNormals();
        return mesh;
      };
      for(const side of [-1,1]){
        covers.push(panel(book,0.302,0.013,0.414,0.006,binding,side*0.146,-0.004,0));
        panel(book,0.288,0.021,0.396,0.009,paperEdge,side*0.145,0.009,0);
        const index=side===-1?0:1;
        const leaf=K.add(leafGeometry(side),pageMat[0][index],0,0,0,{parent:book,cast:false});
        leaf.name=side===-1?'Página esquerda do catálogo':'Página direita do catálogo';
        pages.push(leaf);
      }
      const spine=K.add(boneCurve([[0,-0.001,-0.218],[0,-0.003,0],[0,-0.001,0.218]],
        [0.011,0.011,0.011],12,7),binding,0,0,0,{parent:book});
      spine.name='Lombada do catálogo aberto';
      const stack = K.group(-0.75,0,0,0,entry);
      stack.name = 'Pilha de catálogos';
      panel(stack,0.521,0.089,0.416,0.036,lecternWood,0,0.056,0);
      panel(stack,0.463,0.687,0.362,0.050,lecternInset,0,0.421,0);
      panel(stack,0.521,0.06,0.423,0.025,brassD,0,0.778,0);
      for(let i=0;i<8;i++){
        const issue=K.group(0.014*Math.sin(i*2.31),0.822+i*0.025,0.011*Math.cos(i*1.56),Math.PI+0.14*Math.sin(i),stack);
        issue.name='Exemplar '+(i+1);
        covers.push(panel(issue,0.257,0.007,0.338,0.004,binding,0,-0.009,0));
        panel(issue,0.250,0.017,0.323,0.005,paperEdge,0,0,0.002);
        covers.push(panel(issue,0.26,0.006,0.338,0.004,binding,0,0.010,0));
        covers.push(panel(issue,0.013,0.021,0.34,0.004,binding,-0.126,0,0));
        if(i===7){
          const label=K.sign('CATÁLOGO',0.213,0.125,0,0.015,-0.03,
            {parent:issue,color:'#f0ce87',size:37,w:384,h:96});
          label.rotation.x=-Math.PI/2;
        }
      }
      covers.push(spine);
      const lamp=K.lamppost(1.60,9.5,{h:1.4,light:false,color:0xffd090,mat:gilt});
      if(lamp?.isObject3D)lamp.name='Luminária dos catálogos';
      K.colR(1.0,9.35,0.35);
      K.col(0.0,9.1,0.5,9.6);
      let take=0;
      const rest=-0.378;
      const setEdition = changed => {
        covers.forEach(piece=>{piece.material=changed?swapped:binding;});
        pages.forEach((leaf,i)=>{leaf.material=pageMat[changed?1:0][i];});
      };
      K.tell('catalogo',live=>{
        const active=++take;
        setEdition(true);
        if(live)K.anim(0.8,e=>{
          if(active===take)tray.rotation.x=rest-Math.sin(e*Math.PI)*0.36;
        });
      },()=>{
        take++;
        setEdition(false);
        tray.rotation.x=rest;
      });
    }

    // ------------------------------------------------------------ bar de champanhe (direita)
    {
      const bar = K.group(12.7,0,-0.9,-Math.PI/2);
      bar.name='Bar de champanhe';
      const panel=(home,w,h,d,r,m,x,y,z)=>K.add(museumPanel(w,h,d,r),m,x,y,z,{parent:home});
      const barWood=K.mat(0x30211e,{roughness:0.56});
      const barStone=K.texMat(K.canvasTex(384,96,(g,w,h)=>{
        const rng=K.rng(227);
        g.fillStyle='#d4c5a9';g.fillRect(0,0,w,h);
        for(let i=0;i<24;i++){
          const y=rng()*h,amp=6+rng()*21;
          g.strokeStyle=i%5===0?'rgba(101,73,58,.19)':'rgba(240,228,206,.29)';
          g.lineWidth=0.35+rng()*2.1;g.beginPath();g.moveTo(-8,y);
          for(let x=0;x<=w+12;x+=16)g.lineTo(x,y+Math.sin(x/54+i)*amp+Math.cos(x/18+i*3)*amp*0.2);
          g.stroke();
        }
      }),{roughness:0.29,relief:0.12});
      const counter=K.group(0,0,0,0,bar);
      counter.name='Balcão de champanhe';
      panel(counter,6.64,0.083,0.817,0.035,brassD,0,0.051,0);
      panel(counter,6.57,0.834,0.764,0.055,barWood,0,0.538,0);
      panel(counter,6.68,0.051,0.857,0.026,gilt,0,0.986,0);
      const countertop=panel(counter,6.78,0.089,0.945,0.039,barStone,0,1.06,0);
      countertop.name='Tampo do balcão de champanhe';
      countertop.geometry.computeBoundingBox();
      const counterY=countertop.position.y+countertop.geometry.boundingBox.max.y;
      for(let i=0;i<12;i++){
        const x=-3.01+i*0.546;
        panel(counter,0.48,0.673,0.039,0.017,lecternInset,x,0.543,0.385);
        panel(counter,0.433,0.625,0.028,0.016,barWood,x,0.543,0.406);
        panel(counter,0.040,0.541,0.036,0.018,brassD,x,0.543,0.434);
      }
      for(const x of [-3.20,-1.53,0,1.53,3.20]){
        K.add(boneCurve([[x,0.20,0.422],[x,0.17,0.508],[x,0.181,0.576]],
          [0.016,0.022,0.019],7,7),brassD,0,0,0,{parent:counter});
      }
      K.cyl(0.019,0.019,6.57,gilt,0,0.181,0.576,{parent:counter,rz:Math.PI/2},11);
      K.col(12.0,-4.4,14.8,2.5);

      const shelf=K.group(0,0,-1.86,0,bar);
      shelf.name='Estante do bar com 60 garrafas';
      const mirror=K.mat(0x778998,{metalness:0.82,roughness:0.17,envMapIntensity:0.95});
      panel(shelf,6.64,2.78,0.112,0.076,barWood,0,1.405,-0.092);
      panel(shelf,6.25,1.75,0.018,0.022,mirror,0,1.869,-0.025);
      for(const x of [-3.25,-1.7,0,1.7,3.25])
        panel(shelf,0.071,2.745,0.335,0.031,brassD,x,1.399,0.081);
      const aged=K.mat(0x244a37,{roughness:0.24,metalness:0.21,emissive:0x14381f,emissiveIntensity:0.18});
      const almond=K.mat(0x65602a,{roughness:0.26,metalness:0.22,emissive:0x433310,emissiveIntensity:0.13});
      const wine=K.mat(0x473230,{roughness:0.21,metalness:0.20,emissive:0x37151a,emissiveIntensity:0.16});
      const shelfBottles=[aged,almond,wine];
      const vesselProfile=[[0,0.009],[0.021,0.007],[0.042,0],[0.048,0.005],[0.050,0.027],
        [0.050,0.191],[0.046,0.234],[0.029,0.261],[0.018,0.282],[0.016,0.326],[0.019,0.331],[0.019,0.341],[0,0.344]];
      const shelfBottle=latheProfile(vesselProfile,11);
      const shelfLabel=latheProfile([[0.051,0.073],[0.051,0.147]],11);
      const shelfFoil=latheProfile([[0.016,0.281],[0.019,0.287],[0.019,0.329],[0.021,0.333],[0.021,0.344],[0,0.345]],10);
      const labelMats=[K.mat(0xceb782,{roughness:0.82}),K.mat(0x9f7984,{roughness:0.82}),K.mat(0xbfcab8,{roughness:0.82})];
      for(const [row,y] of [1.274,1.818,2.358].entries()){
        panel(shelf,6.40,0.061,0.372,0.02,barWood,0,y,0.12);
        panel(shelf,6.42,0.033,0.042,0.018,gilt,0,y+0.009,0.317);
        K.box(6.22,0.017,0.023,K.glow(0xffdba7,1.68),0,y-0.037,0.267,{parent:shelf,cast:false});
        const coords=Array.from({length:20},(_,k)=>[-3.05+k*0.321,y+0.034,0.169,0,0.86+((k+row*3)%5)*0.055]);
        for(let m=0;m<3;m++){
          const group=coords.filter((_,k)=>(k+row)%3===m), options={parent:shelf,cast:false};
          K.inst(shelfBottle,shelfBottles[m],group,options).name='Garrafas de estoque '+(row+1)+'.'+(m+1);
          K.inst(shelfLabel,labelMats[m],group,options).name='Rótulos de estoque';
          K.inst(shelfFoil,m===1?K.iron:brassD,group,options).name='Cápsulas de estoque';
        }
      }
      panel(shelf,6.62,0.111,0.414,0.034,brassD,0,2.823,0.121);
      const marquee=K.group(0,3.177,0.109,0,shelf);
      marquee.name='Letreiro do champanhe';
      panel(marquee,3.08,0.61,0.105,0.063,lecternInset,0,0,0);
      panel(marquee,2.91,0.496,0.036,0.052,brassD,0,0,0.059);
      panel(marquee,2.80,0.405,0.024,0.038,barWood,0,0,0.077);
      K.sign('CHAMPAGNE',2.62,0.34,0,0,0.094,
        {parent:marquee,neon:true,color:'#ffdb9e',font:'Georgia, serif',size:75,k:1.23,w:768,h:104});

      const tower=K.group(12.65,counterY,1.6);
      tower.name='Torre de 55 taças';
      const settings=[];
      for(let row=0;row<5;row++){
        const count=5-row;
        for(let i=0;i<count;i++)for(let j=0;j<count;j++)
          settings.push([(i-(count-1)/2)*0.111,0.012+row*0.107,(j-(count-1)/2)*0.111,i%2*0.24]);
      }
      const platter=panel(tower,0.568,0.021,0.569,0.024,stemMetal,0,0.009,0);
      platter.geometry.computeBoundingBox();
      for(const item of settings)item[1]+=platter.position.y+platter.geometry.boundingBox.max.y-0.012;
      K.inst(coupe,crystal,settings,{parent:tower,cast:false}).name='Vidro das taças da torre';
      K.inst(champagne,drink,settings,{parent:tower,cast:false}).name='Líquido das taças da torre';
      K.halo(12.65,1.5,1.6,0.50,0xffc985,0.23);

      const iceMat=K.mat(0xbad9e3,{roughness:0.17,metalness:0.14,transparent:true,opacity:0.72,depthWrite:false});
      const bucket=(name,x,z,size)=>{
        const group=K.group(x,counterY,z);
        group.name=name;
        group.scale.setScalar(size);
        K.lathe([[0,0],[0.091,0],[0.105,0.012],[0.111,0.034],[0.138,0.188],[0.145,0.218],
          [0.138,0.229],[0.126,0.228],[0.123,0.208],[0.098,0.034],[0,0.028]],stemMetal,0,0,0,{parent:group},25);
        K.torus(0.134,0.006,brassD,0,0.216,0,{parent:group,rx:Math.PI/2},6,26);
        for(const side of [-1,1]){
          K.add(boneCurve([[side*0.126,0.164,-0.037],[side*0.179,0.145,-0.026],[side*0.181,0.117,0.021],
            [side*0.125,0.157,0.041]],[0.009,0.009,0.009],11,7),stemMetal,0,0,0,{parent:group});
        }
        const rng=K.rng(Math.floor((z+9)*183));
        for(let i=0;i<9;i++){
          const a=i*2.399+0.42, r=0.087+rng()*0.019;
          const ice=K.add(museumPanel(0.043+rng()*0.023,0.035+rng()*0.018,0.043,0.010),iceMat,
            Math.cos(a)*r,0.19+rng()*0.016,Math.sin(a)*r,{parent:group,cast:false});
          ice.rotation.set(rng()*0.8-0.4,rng()*6,rng()*0.6-0.3);
        }
        return group;
      };
      for(const [i,z] of [-3.6,-2.2,0.3].entries()){
        const group=bucket('Balde de gelo '+(i+1),12.65,z,0.79);
        const bottle=K.group(0,0.05,0.02,0,group);
        bottle.rotation.z=(i-0.95)*0.18;
        K.add(shelfBottle,shelfBottles[i],0,0,0,{parent:bottle,s:1.13,cast:false});
        K.add(shelfFoil,brassD,0,0,0,{parent:bottle,s:1.13,cast:false});
        K.add(shelfLabel,labelMats[i],0,0,0,{parent:bottle,s:1.13,cast:false});
      }
      const glassTray=K.group(0,0,0);
      glassTray.name='Taças servidas no balcão';
      const glasses=Array.from({length:12},(_,k)=>[12.37+(k%2)*0.095,counterY,-3.9+k*0.42]);
      glasses[7][0]=12.34;
      glasses[7][2]=-0.87;
      K.inst(coupe,crystal,glasses,{parent:glassTray,cast:false});
      K.inst(champagne,drink,glasses,{parent:glassTray,cast:false});
      bucket('Balde da magnum',12.6,-1.0,1.16);
      const magnumY=counterY+0.035;
      const magnum=K.group(12.6,magnumY,-1);
      magnum.name='Conjunto móvel da magnum';
      const champagneProfile=[[0,0.025],[0.057,0.022],[0.092,0],[0.103,0.015],[0.104,0.057],
        [0.103,0.329],[0.095,0.385],[0.067,0.431],[0.039,0.462],[0.029,0.492],[0.029,0.562],
        [0.036,0.576],[0.036,0.592],[0,0.592]];
      const magModel=(altered)=>{
        const b=K.group(0,0,0,0,magnum);
        b.name=altered?'Magnum substituta':'Magnum de 1907';
        const material=altered?K.mat(0x58411e,{roughness:0.23,metalness:0.54,emissive:0xb37e26,emissiveIntensity:0.33}):aged;
        K.lathe(champagneProfile,material,0,0,0,{parent:b},26);
        K.lathe([[0.029,0.473],[0.037,0.478],[0.036,0.530],[0.038,0.568],[0.04,0.577],[0.04,0.597],[0,0.597]],
          altered?K.mat(0x8a2c32,{roughness:0.32,metalness:0.55}):gilt,0,0,0,{parent:b},24);
        K.lathe([[0.105,0.252],[0.105,0.355]],altered?K.mat(0xb5824c,{roughness:0.77}):ivory,0,0,0,{parent:b},26);
        const label=K.signTex(altered?'RÉPLICA':'1907',{bg:altered?'#bc8a4c':'#efe3ba',
          color:altered?'#6e1b2c':'#382229',size:47,w:244,h:80});
        K.add(new T.CylinderGeometry(0.106,0.106,0.059,18,1,true,1.5*Math.PI-0.72,1.44),
          K.texMat(label,{roughness:0.84}),0,0.302,0,{parent:b,cast:false}).name=altered?'Rótulo da magnum substituta':'Rótulo 1907';
        K.torus(0.037,0.003,altered?brassD:K.iron,0,0.553,0,{parent:b,rx:Math.PI/2},5,18);
        return b;
      };
      const original=magModel(false), substitute=magModel(true);
      substitute.visible=false;
      const flash=K.halo(0,0.36,0,0.40,0xffcc68,1.12,magnum);
      flash.name='Brilho da magnum substituta';
      flash.visible=false;
      K.plight(11.8,2.4,-1.0,0xffc890,1.5,8);
      for(const z of [-3.7,-2.7,-1.9,-0.1,0.8,1.8]) K.slot(11.55,z,12.6,z,'bar');
      for(const [i,z] of [-3.2,-2.3,0.4,1.3].entries()){
        const stool=K.group(11.75,0,z);
        stool.name='Banqueta do champanhe '+(i+1);
        K.lathe([[0,0],[0.151,0],[0.169,0.015],[0.147,0.032],[0.052,0.055],[0.027,0.075],
          [0.026,0.622],[0.043,0.676],[0.089,0.694],[0,0.695]],brassD,0,0,0,{parent:stool},21);
        K.lathe([[0,0],[0.129,0],[0.158,0.01],[0.171,0.022],[0.178,0.046],[0.16,0.064],[0,0.07]],
          stageMaterial,0,0.699,0,{parent:stool},22);
        K.torus(0.137,0.009,gilt,0,0.296,0,{parent:stool,rx:Math.PI/2},6,22);
        for(const a of [0,2.094,4.188])
          K.add(boneG([0,0.28,0],[Math.cos(a)*0.131,0.296,Math.sin(a)*0.131],0.008,0.007),brassD,0,0,0,{parent:stool});
      }
      let take=0;
      K.tell('magnum',live=>{
        const active=++take;
        original.visible=false;
        substitute.visible=flash.visible=true;
        magnum.rotation.y=0;
        magnum.position.y=magnumY;
        if(live)K.anim(1.2,e=>{
          if(active!==take)return;
          magnum.rotation.y=e*2*Math.PI;
          magnum.position.y=magnumY+Math.sin(e*Math.PI)*0.218;
        });
      },()=>{
        take++;
        original.visible=true;
        substitute.visible=flash.visible=false;
        magnum.rotation.y=0;
        magnum.position.y=magnumY;
      });
    }

    // ------------------------------------------------------------ guarda-volumes (fundo à direita)
    {
      const area=K.group(12.3,0,-5.9);
      area.name='Guarda-volumes da gala';
      const panel=(g,w,h,d,r,m,x,y,z)=>K.add(museumPanel(w,h,d,r),m,x,y,z,{parent:g});
      const counter=K.group(0,0,0,0,area);
      counter.name='Balcão do guarda-volumes';
      panel(counter,4.26,0.071,0.64,0.029,brassD,0,0.047,0);
      panel(counter,4.18,0.912,0.592,0.053,lecternWood,0,0.534,0);
      panel(counter,4.3,0.047,0.656,0.019,brassD,0,0.999,0);
      panel(counter,4.32,0.068,0.695,0.031,marble,0,1.053,0);
      for(const x of [-1.59,-0.53,0.53,1.59]){
        panel(counter,0.96,0.674,0.034,0.034,brassD,x,0.535,0.302);
        panel(counter,0.903,0.622,0.023,0.03,lecternInset,x,0.535,0.320);
      }
      const bell=K.group(-1,1.095,0.10,0,counter);
      bell.name='Campainha de atendimento';
      K.lathe([[0,0],[0.072,0],[0.079,0.013],[0.077,0.023],[0.059,0.033],[0.058,0.046],[0,0.046]],
        K.iron,0,0,0,{parent:bell},20);
      K.lathe([[0.047,0.028],[0.063,0.028],[0.066,0.038],[0.059,0.057],
        [0.041,0.081],[0.021,0.09],[0.010,0.090],[0,0.088]],gilt,0,0,0,{parent:bell},22);
      K.cyl(0.007,0.007,0.025,K.iron,0,0.099,0,{parent:bell},7);
      K.lathe([[0,0],[0.016,0],[0.018,0.007],[0.014,0.015],[0,0.015]],stemMetal,0,0.109,0,{parent:bell},11);
      const tickets=K.group(0.48,1.097,0.132,0,counter);
      tickets.name='Fichas numeradas do guarda-volumes';
      for(let i=0;i<6;i++){
        const tag=K.group(i*0.098,0.013+(i%2)*0.003,0.061*Math.sin(i*2.1),0.12*Math.sin(i*1.77),tickets);
        panel(tag,0.077,0.009,0.063,0.014,i%2?brassD:velvet,0,0,0);
        K.torus(0.013,0.0029,gilt,-0.033,0.008,0,{parent:tag,rx:Math.PI/2},5,10);
        const number=K.sign(String(41+i),0.043,0.038,0.011,0.008,0,
          {parent:tag,color:'#eedcb5',size:38,w:96,h:76});
        number.rotation.x=-Math.PI/2;
      }
      const coatTexture=K.canvasTex(128,128,(g,w,h)=>{
        const rng=K.rng(1662);
        g.fillStyle='#bdb6a7';g.fillRect(0,0,w,h);
        for(let i=0;i<780;i++){
          const x=rng()*w,y=rng()*h,len=2.1+rng()*4.0;
          g.strokeStyle=i%3===0?'rgba(59,51,52,.29)':'rgba(246,228,218,.32)';
          g.lineWidth=0.44+rng()*0.45;g.beginPath();g.moveTo(x,y);
          g.quadraticCurveTo(x+0.34,y+len*0.54,x+(rng()-0.5)*2.6,y+len);g.stroke();
        }
      },[3,2]);
      const material=(color,red=false)=>K.texMat(coatTexture,{color,roughness:0.94,relief:0.42,
        emissive:red?0x501019:0x000000,emissiveIntensity:red?0.24:0.0});
      const clothMats=[0x292a32,0x8a6a48,0x28374f,0x6b2536,0x625b58,0xa9a090,0x3a4239].map(c=>material(c));
      const fixture=(label,pivot,width)=>{
        const hook=K.group(0,0,0,0,pivot);
        hook.name=label;
        K.add(boneCurve([[0,-0.146,0],[0,-0.098,0],[0.041,-0.040,0],[0.043,0.010,0],
          [0.015,0.035,0],[-0.026,0.024,0],[-0.039,-0.012,0]],
          [0.0062,0.0062],20,6),brassD,0,0,0,{parent:hook,cast:false});
        K.add(boneCurve([[-width,-0.216,0],[-width*0.54,-0.171,0],[0,-0.130,0],
          [width*0.54,-0.17,0],[width,-0.216,0]],[0.014,0.018,0.014],14,6),lecternWood,0,0,0,{parent:hook,cast:false});
        return hook;
      };
      const coatGeometry = (trim, height=1)=>{
        const top=[[0,-0.151,0],[0,-0.226,0],[0,-0.417,0.008],[0,-0.66,0.001],[0,-0.99*height,0.013]];
        const profile=[[0.025,0.063],[0.055,0.175],[0.059,0.153],[0.071,0.159],[0.061,0.177]];
        const garment=fossilSweep(top,profile,16,16), pos=garment.attributes.position;
        for(let i=0;i<pos.count;i++){
          const x=pos.getX(i),y=pos.getY(i),z=pos.getZ(i);
          const u=Math.PI+Math.atan2(x,z);
          pos.setXYZ(i,x*(1+Math.cos(u*5+y*2.2)*0.035),y,z+(y+0.27)**2*Math.sin(u*6)*0.016);
        }
        garment.computeVertexNormals();
        const shape=[garment];
        for(const side of [-1,1]){
          const z0=side>0?0.004:-0.008;
          shape.push(fossilSweep([[side*0.117,-0.214,z0],[side*0.161,-0.29,z0],[side*0.196,-0.44,z0+0.008],
            [side*0.204,-0.633,z0+0.029],[side*0.190,-0.736,z0+0.047]],
          [[0.043,0.051],[0.052,0.054],[0.048,0.043],[0.035,0.035],[0.028,0.033]],13,10));
          shape.push(fossilPlate([[side*0.026,-0.161],[side*0.107,-0.206],[side*0.12,-0.249],[side*0.064,-0.352],
            [side*0.026,-0.395],[side*0.045,-0.265],[side*0.018,-0.219]],[],0.02,0.009).translate(0,0,0.054));
        }
        if(trim){
          const cuff=[];
          for (const side of [-1,1])
            cuff.push(boneCurve([[side*0.174,-0.712,0.067],[side*0.194,-0.719,0.084],[side*0.215,-0.724,0.066]],
              [0.008,0.011,0.008],8,6));
          return {shape,cuff};
        }
        return {shape};
      };
      const standardCoats=[coatGeometry(false,0.94),coatGeometry(false,1.05),coatGeometry(false,1.17)];
      const dress=(group,style,cloth,contrast)=>{
        for(const geo of style.shape)K.add(geo,cloth,0,0,0,{parent:group,cast:false});
        if(!style.cuff)return;
        for(const geo of style.cuff)K.add(geo,contrast,0,0,0,{parent:group,cast:false});
        for(let i=0;i<4;i++)
          K.sphere(0.0093,contrast,0.018,-0.413-i*0.096,0.071+i*0.003,{parent:group,cast:false},7,5);
        for(const side of [-1,1])
          K.add(boneCurve([[side*0.062,-0.604,0.073],[side*0.099,-0.582,0.063],[side*0.131,-0.559,0.058]],
            [0.007,0.008,0.004],7,6),contrast,0,0,0,{parent:group,cast:false});
      };
      for(const [row,z] of [-7.45,-6.85].entries()){
        const rail=K.group(12.35,0,z);
        rail.name=row===0?'Arara de casacos traseira':'Arara de casacos dianteira';
        for(const x of [-1.85,1.85]){
          panel(rail,0.164,0.049,0.44,0.023,lecternInset,x,0.028,0);
          K.cyl(0.021,0.032,1.78,brassD,x,0.914,0,{parent:rail},11);
          K.sphere(0.033,gilt,x,1.819,0,{parent:rail},9,6);
        }
        K.cyl(0.018,0.018,3.7,gilt,0,1.80,0,{parent:rail,rz:Math.PI/2},12);
        K.cyl(0.013,0.013,3.70,brassD,0,0.28,0,{parent:rail,rz:Math.PI/2},8);
        for(let i=0;i<12;i++){
          if(row===1&&i===1)continue;
          const pivot=K.group(-1.60+i*0.29,1.801,0,Math.PI/2+Math.sin(i*1.78+row)*0.11,rail);
          dress(pivot,standardCoats[(i+row)%3],clothMats[(i*3+row)%clothMats.length],null);
          fixture('Cabide '+(row+1)+'.'+(i+1),pivot,0.151);
        }
      }
      const swing=K.group(11.04,1.80,-6.85);
      swing.name='Cabide articulado do casaco da missão';
      const facing=K.group(0,0,0,1.04,swing);
      fixture('Gancho do casaco da missão',facing,0.156);
      const original=K.group(0,0,0,0,facing);
      original.name='Casaco de vison original';
      dress(original,coatGeometry(true,1.08),material(0xe0cbb1),K.mat(0x887764,{roughness:0.85}));
      const replacement=K.group(0,0,0,0,facing);
      replacement.name='Casaco substituto';
      dress(replacement,coatGeometry(true,1.19),material(0xd04555,true),brassD);
      replacement.visible=false;
      const plaque=K.group(12.3,2.64,-7.94);
      plaque.name='Letreiro do guarda-volumes';
      panel(plaque,2.67,0.433,0.079,0.041,brassD,0,0,0);
      panel(plaque,2.57,0.356,0.041,0.033,lecternInset,0,0,0.046);
      K.sign('GUARDA-VOLUMES',2.42,0.293,0,0,0.073,
        {parent:plaque,color:'#e8c585',size:59,w:768,h:104});
      K.pool(12.3,-6.4,2.2,0xffd8a0,0.35);
      K.halo(12.3,2.4,-7.2,1.0,0xffd8a0,0.25);
      K.plight(12.22,2.72,-6.42,0xffdab6,0.79,4.8);
      K.col(10.0,-8.1,14.6,-5.6);
      [12.3,13.5].forEach(x=>K.slot(x,-5.15,x,-5.9,'bar'));
      let take=0;
      K.tell('casaco',live=>{
        const active=++take;
        original.visible=false;replacement.visible=true;
        swing.rotation.x=0;
        if(live)K.anim(1.5,e=>{if(active===take)swing.rotation.x=Math.sin(e*19)*0.34*(1-e);});
      },()=>{
        take++;
        original.visible=true;replacement.visible=false;
        swing.rotation.x=0;
      });
    }

    // ------------------------------------------------------------ piano de cauda, harpa e contrabaixo (frente à direita)
    {
      const instruments=K.group(0,0,0);
      instruments.name='Instrumentos da gala';
      const woodFrame=K.mat(0x4a2719,{roughness:0.39,metalness:0.06});
      const soundWood=K.texMat(K.canvasTex(128,256,(g,w,h)=>{
        g.fillStyle='#8a593a';g.fillRect(0,0,w,h);
        const rng=K.rng(927);
        for(let i=0;i<78;i++){
          const x=rng()*w;
          g.strokeStyle=i%4?'rgba(83,37,21,.28)':'rgba(236,174,105,.39)';
          g.lineWidth=0.4+1.23*rng();g.beginPath();g.moveTo(x,-10);
          g.bezierCurveTo(x+4,h*0.28,x-6,h*0.72,x+2,h+10);g.stroke();
        }
      },[2,1]),{roughness:0.35,relief:0.19});
      const ebony=K.mat(0x181516,{roughness:0.45});
      const brightBone=K.mat(0xece4ce,{roughness:0.38});
      const piano=K.group(12.2,0,6.9,0,instruments);
      piano.name='Piano de cauda';
      const pianoContour=(shape,scale=1,shift=0)=>{
        const point=(x,y)=>[shift+scale*x,scale*y];
        shape.moveTo(...point(-0.899,-0.709));
        shape.lineTo(...point(-0.90,0.611));
        shape.quadraticCurveTo(...point(-0.909,0.744),...point(-0.771,0.746));
        shape.lineTo(...point(0.047,0.721));
        shape.bezierCurveTo(...point(0.437,0.714),...point(0.503,0.268),...point(0.688,0.149));
        shape.bezierCurveTo(...point(0.934,0.007),...point(1.117,-0.051),...point(1.114,-0.272));
        shape.bezierCurveTo(...point(1.112,-0.531),...point(0.946,-0.678),...point(0.735,-0.714));
        shape.closePath();
        return shape;
      };
      const pianoCase=pianoContour(new T.Shape());
      pianoCase.holes.push(pianoContour(new T.Path(),0.88,0.028));
      const shell=K.add(new T.ExtrudeGeometry(pianoCase,{depth:0.265,bevelEnabled:true,bevelSize:0.012,bevelThickness:0.015,
        bevelSegments:1,curveSegments:9}).rotateX(-Math.PI/2),lacquer,0,0.664,0,{parent:piano});
      shell.name='Aro vazado do piano';
      K.add(new T.ShapeGeometry(pianoContour(new T.Shape(),0.925,0.012),9).rotateX(-Math.PI/2),soundWood,
        0,0.691,0,{parent:piano});
      const insides=K.group(0,0.0,0,0,piano);
      insides.name='Cordas, ponte e cravelhas do piano';
      const stringGeo=[], pins=[];
      for(let i=0;i<32;i++){
        const z=-0.565+i*0.036, y=0.777+0.012*(i%4)/3;
        const end=0.84-0.37*((z-0.20)**2)/0.65;
        const start=-0.769+(i%3)*0.026;
        stringGeo.push([boneG([start,y,z],[end,y-0.039,z*0.67+0.075],i<9?0.003:0.0018,i<9?0.003:0.0018),i<9?0xb99160:0xe1c887]);
        pins.push([new T.CylinderGeometry(0.009,0.010,0.021,5).translate(start,y+0.002,z),0xad9d85]);
      }
      K.merge(stringGeo,K.vcol({roughness:0.42,metalness:0.64}),{parent:insides,cast:false});
      K.merge(pins,K.vcol({roughness:0.51,metalness:0.55}),{parent:insides,cast:false});
      K.add(boneCurve([[0.54,0.735,-0.47],[0.65,0.735,-0.115],[0.79,0.727,0.159],[0.81,0.72,0.472]],
        [0.031,0.026,0.025],13,7),woodFrame,0,0,0,{parent:insides});
      K.add(boneCurve([[-0.76,0.772,-0.561],[-0.75,0.775,0],[-0.75,0.772,0.568]],[0.012,0.013,0.012],13,5),
        velvet,0,0,0,{parent:insides});
      const lid=K.group(0,0.955,0.714,0,piano);
      lid.name='Tampa apoiada do piano';
      lid.rotation.x=0.44;
      K.add(new T.ExtrudeGeometry(pianoContour(new T.Shape()),{depth:0.024,bevelEnabled:true,bevelThickness:0.007,
        bevelSize:0.012,bevelSegments:1,curveSegments:9}).rotateX(-Math.PI/2).translate(0,0,-0.714),
        lacquer,0,0,0,{parent:lid});
      lid.updateMatrix();
      const propTop=new T.Vector3(0.367,-0.008,-0.932).applyMatrix4(lid.matrix).toArray();
      K.add(boneG([0.378,0.832,-0.213],propTop,0.015,0.013),brassD,0,0,0,{parent:piano}).name='Haste de apoio da tampa';
      for(const x of [-0.432,0.476])K.cyl(0.012,0.012,0.123,brassD,x,0.959,0.714,{parent:piano,rz:Math.PI/2},9);

      const keyboard=K.group(-0.992,0.803,0,0,piano);
      keyboard.name='Teclado de 88 teclas';
      K.add(museumPanel(0.266,0.103,1.537,0.031),lacquer,0,-0.054,0,{parent:keyboard});
      const white=[],black=[],step=0.0261;
      let count=0;
      for(let i=0;i<88;i++){
        const note=(i+9)%12;
        if([1,3,6,8,10].includes(note))black.push([0.059,0.041,-0.666+(count-0.5)*step]);
        else white.push([-0.016,0.012,-0.666+(count++)*step]);
      }
      K.inst(new T.BoxGeometry(0.249,0.026,step-0.0011),brightBone,white,{parent:keyboard,cast:false}).name='52 teclas claras';
      K.inst(museumPanel(0.120,0.027,0.014,0.003),ebony,black,{parent:keyboard,cast:false}).name='36 teclas escuras';
      for(const z of [-0.719,0.719])
        K.add(museumPanel(0.271,0.077,0.087,0.022),lacquer,-0.016,0.014,z,{parent:keyboard});
      const stand=K.group(-0.824,0.971,0,0,piano);
      stand.name='Suporte de partituras';
      K.add(museumPanel(0.035,0.215,0.568,0.017),ebony,0,0.092,0,{parent:stand,rz:-0.19});
      K.add(museumPanel(0.091,0.022,0.567,0.008),brassD,-0.027,0.004,0,{parent:stand});
      const score=K.canvasTex(384,200,(g,w,h)=>{
        g.fillStyle='#f0ddba';g.fillRect(0,0,w,h);g.fillStyle='#806840';g.fillRect(w/2-2,0,4,h);
        g.fillStyle='#412b24';g.font='700 18px Georgia';g.fillText('GALA NO MUSEU',23,28);
        for(const x of [19,210])for(let staff=0;staff<3;staff++){
          const y=52+staff*44;
          for(let line=0;line<5;line++)g.fillRect(x,y+line*4,152,1);
          for(let j=0;j<8;j++){
            const yy=y+((j*13+staff*7)%22),xx=x+11+j*16;
            g.beginPath();g.ellipse(xx,yy,4,2,0,0,Math.PI*2);g.fill();g.fillRect(xx+3,yy-12,1,12);
          }
        }
      });
      const sheet=K.add(new T.PlaneGeometry(0.502,0.196),K.texMat(score,{roughness:0.92}),
        -0.029,0.104,0,{parent:stand,ry:-Math.PI/2,cast:false});
      sheet.rotation.set(0,-Math.PI/2,0.19);
      for(const [x,z] of [[-0.788,-0.589],[-0.788,0.571],[0.771,0.363]]){
        K.lathe([[0,0],[0.046,0],[0.050,0.053],[0.044,0.12],[0.052,0.43],[0.072,0.603],
          [0.072,0.661],[0,0.661]],lacquer,x,0,z,{parent:piano},14);
        K.cyl(0.049,0.050,0.034,brassD,x,0.044,z,{parent:piano},12);
      }
      const pedals=K.group(-0.703,0,0,0,piano);
      pedals.name='Lira e pedais do piano';
      for(const z of [-0.10,0.10])
        K.add(boneCurve([[0.017,0.069,z],[0.052,0.263,z*1.28],[0.023,0.656,z*1.19]],
          [0.026,0.022,0.026],13,7),lacquer,0,0,0,{parent:pedals});
      K.add(museumPanel(0.174,0.119,0.25,0.022),lacquer,0,0.091,0,{parent:pedals});
      for(const z of [-0.069,0,0.069])
        K.add(museumPanel(0.114,0.025,0.038,0.013),gilt,-0.112,0.064,z,{parent:pedals,rz:0.13});
      const bench=K.group(10.85,0,6.9,0,instruments);
      bench.name='Banco do piano';
      K.add(K.rbox(0.382,0.105,0.831,0.033),K.mat(0x241d20,{roughness:0.71}),0,0.478,0,{parent:bench});
      K.add(museumPanel(0.337,0.07,0.757,0.023),ebony,0,0.416,0,{parent:bench});
      for(const x of [-0.129,0.129])for(const z of [-0.31,0.31])
        K.add(boneCurve([[x*1.12,0.015,z*1.07],[x,0.21,z],[x,0.434,z]],[0.024,0.022,0.035],9,6),
          lacquer,0,0,0,{parent:bench});
      for(const z of [-0.37,0.37])
        K.cyl(0.023,0.023,0.035,brassD,0,0.412,z,{parent:bench,rx:Math.PI/2},9);
      K.slot(10.75,6.9,12.2,6.9,'piano');

      const harp=K.group(13.8,0,8.7,-2.2,instruments);
      harp.name='Harpa da gala';
      K.add(museumPanel(0.546,0.074,0.393,0.058),woodFrame,-0.085,0.041,0,{parent:harp});
      K.add(museumPanel(0.495,0.029,0.342,0.024),brassD,-0.085,0.082,0,{parent:harp});
      const neck=u=>[-0.365+0.966*u,1.685-0.471*u+0.197*Math.sin(u*Math.PI)+0.119*Math.sin(u*Math.PI*2),0];
      const arc=Array.from({length:22},(_,i)=>neck(i/21));
      const neckMesh=K.add(boneCurve(arc,[[0.047,0.061],[0.044,0.053],[0.034,0.044],[0.045,0.071]],38,10),
        woodFrame,0,0,0,{parent:harp});
      K.add(boneCurve([[ -0.311,0.105,0],[-0.315,0.173,0],[-0.338,0.842,0],[-0.362,1.619,0],neck(0)],
        [0.053,0.058,0.039,0.041,0.05],22,11),brassD,0,0,0,{parent:harp});
      const soundboard=K.add(fossilSweep([[-0.270,0.114,0],[-0.149,0.293,0],[0.092,0.521,0],
        [0.383,0.833,0],[0.54,1.103,0],[0.604,1.212,0]],
      [[0.13,0.110],[0.15,0.119],[0.123,0.099],[0.094,0.068],[0.052,0.040],[0.039,0.036]],28,14),
      soundWood,0,0,0,{parent:harp});
      soundboard.name='Caixa de ressonância da harpa';
      K.add(boneCurve([[0.506,1.078,0],[0.565,1.177,0],[0.605,1.215,0],[0.555,1.255,0]],
        [0.043,0.050,0.051,0.038],13,11),woodFrame,0,0,0,{parent:harp});
      K.add(new T.SphereGeometry(0.018,9,6).scale(1,1,0.34),brassD,
        0.582,1.187,0.043,{parent:harp,cast:false});
      const harpStrings=[], harpPins=[], stringRay=new T.Raycaster();
      harp.updateWorldMatrix(true,true);
      const stringEnd=(mesh,x,z,y,up)=>{
        stringRay.set(harp.localToWorld(new T.Vector3(x,y,z)),new T.Vector3(0,up,0));
        const hit=stringRay.intersectObject(mesh)[0];
        return hit?harp.worldToLocal(hit.point).toArray():null;
      };
      for(let i=0;i<28;i++){
        const u=0.104+i*0.028,head=neck(u),x=head[0]-0.047;
        const z=0.017-(1-u)*0.008;
        const tail=stringEnd(soundboard,x,z,2.2,-1);
        const top=stringEnd(neckMesh,head[0],z,0.45,1);
        if(!tail||!top)continue;
        const hue=i%7===0?0xa73544:i%7===4?0x6870b0:0xe0cfac;
        harpStrings.push([boneG(tail,top,i<6?0.0023:0.0018,i<6?0.0023:0.0018),hue]);
        harpPins.push([new T.CylinderGeometry(0.006,0.008,0.021,6).rotateX(Math.PI/2)
          .translate(top[0],top[1]+0.022,top[2]-0.003),0xb99458]);
      }
      K.merge(harpStrings,K.vcol({roughness:0.48,metalness:0.41}),{parent:harp,cast:false}).name='28 cordas da harpa';
      K.merge(harpPins,K.vcol({roughness:0.48,metalness:0.67}),{parent:harp,cast:false});

      const bass=K.group(13.9,0,5.0,0,instruments);
      bass.name='Contrabaixo da gala';
      const bassFacing=K.group(0,0,0,-1.04,bass);
      bassFacing.scale.setScalar(1.10);
      const outline=[[-0.023,0.118],[-0.161,0.148],[-0.225,0.221],[-0.225,0.349],[-0.188,0.408],[-0.132,0.452],
        [-0.128,0.507],[-0.177,0.569],[-0.175,0.644],[-0.115,0.704],[-0.067,0.726],[0,0.749],
        [0.071,0.725],[0.117,0.703],[0.175,0.643],[0.177,0.573],[0.13,0.505],[0.136,0.455],
        [0.194,0.408],[0.227,0.342],[0.225,0.22],[0.165,0.146],[0.037,0.12]];
      const holes=[-1,1].map(s=>[[s*0.083,0.545],[s*0.087,0.508],[s*0.064,0.447],[s*0.058,0.406],
        [s*0.081,0.388],[s*0.091,0.419],[s*0.104,0.454],[s*0.126,0.503],[s*0.130,0.548],[s*0.108,0.565]]);
      const inner=outline.map(([x,y])=>[x*0.87,0.43+(y-0.43)*0.91]);
      K.add(fossilPlate(outline,[inner],0.118,0.011),woodFrame,0,0,-0.009,{parent:bassFacing});
      K.add(fossilPlate(outline,[],0.021,0.008),woodFrame,0,0,-0.077,{parent:bassFacing});
      K.add(fossilPlate(outline,holes,0.022,0.005),soundWood,0,0,0.079,{parent:bassFacing}).name='Tampo e efes do contrabaixo';
      for(const side of [-1,1])
        K.add(boneCurve([[-0.012,0.123,side*0.059],[-0.178,0.171,side*0.059],[-0.214,0.284,side*0.057],
          [-0.175,0.404,side*0.057],[-0.121,0.486,side*0.055],[-0.172,0.614,side*0.059],
          [-0.122,0.693,side*0.053],[0,0.74,side*0.046],[0.122,0.693,side*0.053],[0.172,0.614,side*0.059],
          [0.121,0.486,side*0.055],[0.175,0.404,side*0.057],[0.214,0.284,side*0.057],
          [0.178,0.171,side*0.059],[0.012,0.123,side*0.059]],[0.008,0.008],46,5),
          woodFrame,0,0,0,{parent:bassFacing,cast:false});
      K.add(boneCurve([[0,0.67,0.003],[0,0.911,0.020],[0,1.16,0.005],[0,1.367,-0.023]],
        [[0.055,0.051],[0.033,0.034],[0.026,0.027],[0.034,0.037]],20,10),woodFrame,0,0,0,{parent:bassFacing});
      K.add(boneCurve([[0,0.636,0.091],[0,0.875,0.078],[0,1.135,0.053],[0,1.297,0.039]],
        [[0.022,0.041],[0.014,0.032],[0.010,0.024],[0.010,0.019]],20,9),ebony,0,0,0,{parent:bassFacing});
      const scroll=Array.from({length:24},(_,i)=>{
        const a=i/23*4.21*Math.PI,r=0.004+i/23*0.048;
        return [0,1.386+Math.cos(a)*r,-0.025+Math.sin(a)*r];
      });
      K.add(boneCurve(scroll,[0.009,0.012,0.016],32,8),woodFrame,0,0,0,{parent:bassFacing});
      for(const side of [-1,1])for(const y of [1.306,1.348])
        K.cyl(0.013,0.013,0.069,brassD,side*0.028,y,-0.019,{parent:bassFacing,rz:Math.PI/2},9);
      const bridgeOutline=[[-0.066,0.341],[-0.068,0.369],[-0.048,0.398],[-0.028,0.407],[0,0.409],[0.029,0.406],
        [0.051,0.395],[0.068,0.369],[0.065,0.340],[0.040,0.348],[0.027,0.372],[-0.027,0.373],[-0.039,0.349]];
      K.add(fossilPlate(bridgeOutline,[],0.032,0.007),ivory,0,0,0.105,{parent:bassFacing}).name='Cavalete do contrabaixo';
      K.add(boneCurve([[0,0.145,0.078],[0,0.203,0.117],[0,0.279,0.131]],
        [[0.011,0.017],[0.013,0.031],[0.011,0.035]],10,8),ebony,0,0,0,{parent:bassFacing});
      for(let i=0;i<4;i++){
        const x=(i-1.5)*0.017;
        K.add(boneCurve([[x,0.276,0.14],[x,0.410,0.139],[x*0.39,1.284,0.066],[x*0.40,1.341,0.021]],
          [0.0021-i*0.00024,0.0018-i*0.00019],13,5),stemMetal,0,0,0,{parent:bassFacing,cast:false});
      }
      K.cyl(0.011,0.011,0.156,K.iron,0,0.081,0,{parent:bassFacing},8);
      K.sphere(0.018,M.black,0,0.015,0,{parent:bassFacing},9,6);
      K.col(11.25,6.1,13.4,7.7);K.colR(13.8,8.7,0.35);K.colR(13.9,5.0,0.35);
      K.plight(11.4,2.6,6.6,0xffc890,1.2,7);K.pool(12,6.9,2,0xffc080,0.3);
      [[10,8.7,11.8,6.9],[10.2,5,11.8,6.9]].forEach(([x,z,a,b])=>K.slot(x,z,a,b,'view'));
    }

    // ------------------------------------------------------------ plantas e vasos do salão
    {
      const galleryPlants=K.group(0,0,0);
      galleryPlants.name='Vasos e palmeiras do salão';
      const clayTex=K.canvasTex(192,192,(ctx,w,h)=>{
        ctx.fillStyle='#b9af9f';ctx.fillRect(0,0,w,h);
        const rng=K.rng(458);
        for(let i=0;i<1170;i++){
          const x=rng()*w,y=rng()*h;
          ctx.fillStyle=i%3?'rgba(107,90,76,.13)':'rgba(233,221,202,.23)';
          ctx.fillRect(x,y,1+rng()*4,1+rng()*2);
        }
        for(const y of [34,42,151]){ctx.fillStyle='rgba(116,92,73,.12)';ctx.fillRect(0,y,w,1.2);}
      },[3,1]);
      const clay=K.texMat(clayTex,{roughness:0.62,relief:0.21});
      const matteLeaf=K.vcol({roughness:0.87,side:T.DoubleSide});
      const bark=K.mat(0x695140,{roughness:0.94});
      const leaf=(root,mid,tip,width)=>{
        const pos=[],ix=[],curve=new T.QuadraticBezierCurve3(v3(root),v3(mid),v3(tip));
        const side=new T.Vector3(tip[2]-root[2],0,-(tip[0]-root[0])).normalize();
        for(let j=0;j<=4;j++){
          const t=j/4,p=curve.getPoint(t),w=0.0004+width*Math.sin(Math.PI*t)**0.82;
          pos.push(...p.clone().addScaledVector(side,w).toArray(),p.x,p.y+w*0.44,p.z,
            ...p.clone().addScaledVector(side,-w).toArray());
          if(j<4){
            const a=j*3;
            ix.push(a,a+1,a+3,a+1,a+4,a+3,a+1,a+2,a+4,a+2,a+5,a+4);
          }
        }
        const g=new T.BufferGeometry();
        g.setAttribute('position',new T.Float32BufferAttribute(pos,3));
        g.setIndex(ix);g.computeVertexNormals();return g;
      };
      const palette=[0x436840,0x577748,0x3c6644,0x63844d,0x4c754a,0x33593c];
      const rng=K.rng(2097);
      for(const [index,[x,z]] of [[-14,9.3],[14,9.4],[-14,2.2],[14.1,3.5],[-9.2,-2.6]].entries()){
        const palm=K.group(x,0,z,0.36+index*0.56,galleryPlants);
        palm.name='Palmeira de salão '+(index+1);
        K.lathe([[0,0],[0.21,0],[0.228,0.036],[0.244,0.109],[0.286,0.376],[0.314,0.478],
          [0.319,0.503],[0.301,0.515],[0.283,0.511],[0.276,0.48],[0.268,0.423],
          [0.192,0.075],[0,0.065]],clay,0,0,0,{parent:palm},26).name='Vaso cerâmico oco '+(index+1);
        K.cyl(0.269,0.26,0.029,M.soil,0,0.433,0,{parent:palm,cast:false},23);
        for(const y of [0.038,0.478])
          K.torus(y<0.1?0.224:0.308,0.008,brassD,0,y,0,{parent:palm,rx:Math.PI/2,cast:false},6,22);
        const stemPoints=[[0,0.446,0],[-0.07,0.83,0.011],[-0.052,1.28,0.028],[0.028,1.82,0.044]];
        K.add(boneCurve(stemPoints,[0.075,0.058,0.050,0.035],18,9),bark,0,0,0,{parent:palm});
        const collar=[];
        const trunk=new T.CatmullRomCurve3(stemPoints.map(v3));
        for(let i=0;i<12;i++){
          const t=i/12,p=trunk.getPoint(t),r=0.076-0.034*t;
          collar.push([new T.TorusGeometry(r,0.005,5,12).rotateX(Math.PI/2).rotateZ(0.07*Math.sin(i))
            .translate(p.x,p.y,p.z),i%2?0x83705a:0x634f3d]);
        }
        K.merge(collar,K.vcol({roughness:0.89}),{parent:palm,cast:false});
        const fronds=[], veins=[];
        for(let k=0;k<8;k++){
          const theta=k*Math.PI/4+(rng()-.5)*0.25,L=0.71+rng()*0.46,h=0.19+rng()*0.24;
          const dx=Math.cos(theta),dz=Math.sin(theta),x0=0.027,z0=0.044;
          const frond=new T.CatmullRomCurve3([[x0,1.784,z0],[x0+dx*L*0.28,1.865+h,z0+dz*L*.28],
            [x0+dx*L*.72,1.813+h*0.73,z0+dz*L*.72],[x0+dx*L,1.63+h*.28,z0+dz*L]].map(v3));
          const curve=Array.from({length:13},(_,j)=>frond.getPoint(j/12).toArray());
          veins.push([boneCurve(curve,[.014,.009,.004,.0011],15,6),0x536a42]);
          for(let j=0;j<10;j++){
            const t=0.145+j*.081,root=frond.getPoint(t),along=0.056+(1-t)*0.106,span=0.045+0.148*Math.sin(t*Math.PI)**0.85;
            for(const side of [-1,1]){
              const zSide=dx*span*side,xSide=-dz*span*side;
              const mid=[root.x+dx*along*.54+xSide*.61,root.y+0.017,root.z+dz*along*.54+zSide*.61];
              const tip=[root.x+dx*along+xSide,root.y-0.049-(1-t)*0.025,root.z+dz*along+zSide];
              fronds.push([leaf(root.toArray(),mid,tip,0.012+0.025*Math.sin(t*Math.PI)),palette[(k+2*j+side+6)%6]]);
            }
          }
          const near=frond.getPoint(.9),tip=frond.getPoint(1);
          fronds.push([leaf(near.toArray(),near.clone().lerp(tip,.57).toArray(),tip.toArray(),0.025),palette[k%6]]);
        }
        K.merge(fronds,matteLeaf,{parent:palm}).name='Folíolos da palmeira '+(index+1);
        K.merge(veins,matteLeaf,{parent:palm,cast:false});
        K.colR(x,z,0.345);
      }
      for(const [i,x] of [-3.6,3.6].entries()){
        const urn=K.group(x,0,-6.8,0,galleryPlants);
        urn.name=i===0?'Vaso de patamar oeste':'Vaso de patamar leste';
        K.lathe([[0,0],[0.212,0],[0.228,0.039],[0.231,0.071],[0.209,0.116],[0.239,0.27],
          [0.279,0.42],[0.319,0.48],[0.332,0.523],[0.305,0.544],[0.279,0.538],
          [0.269,0.501],[0.248,0.433],[0.226,0.133],[0,0.12]],brassD,0,0,0,{parent:urn},25);
        K.cyl(0.255,0.233,0.016,M.soil,0,0.450,0,{parent:urn,cast:false},17);
        const shoots=[];
        for(let j=0;j<11;j++){
          const a=j*2.4,dx=Math.cos(a),dz=Math.sin(a),r=0.139+rng()*.136,h=0.13+rng()*.28;
          shoots.push([leaf([dx*.03,.449,dz*.03],[dx*r*.57,.625+h*.5,dz*r*.57],[dx*r,.532+h,dz*r],.039),
            palette[j%6]]);
        }
        K.merge(shoots,matteLeaf,{parent:urn,cast:false}).name='Folhagem do vaso '+(i+1);
      }
    }

    // vagas: T-rex, selfies, conversas
    [[-2.4, 3.8, -2.4, 1.4], [-0.6, 3.8, -0.6, 1.4], [6.2, 1.4, 3, 1.4], [-6.2, 2.9, -3, 1.4], [-1.8, -1.0, -1.8, 1.4], [1.8, -1.0, 1.8, 1.4], [4.6, -1.0, 4.6, 1.4], [-4.6, -1.0, -4.6, 1.4]].forEach(([x, z, a, b]) => K.slot(x, z, a, b, 'view'));
    K.slot(2.3, 3.85, 2.3, 5, 'selfie'); K.slot(-10.0, 3.0, -9.0, 2.6, 'selfie');
    K.ringSlots(0, -2.9, 3, 0.7, 'talk'); K.ringSlots(8.6, -0.6, 3, 0.7, 'talk'); K.ringSlots(-8.2, -1.7, 3, 0.7, 'talk', 0, 1.0); K.ringSlots(-6.6, 8.9, 3, 0.65, 'talk', 0, 0.2); K.ringSlots(9.4, 2.9, 2, 0.6, 'talk');
    [[7.2, 9.4, 8.0, 9.4], [8.0, 9.4, 7.2, 9.4], [-8.0, -6.0, -8.0, -5.2], [-8.0, -5.2, -8.0, -6.0], [8.6, -5.6, 9.4, -5.6], [9.4, -5.6, 8.6, -5.6]].forEach(([x, z, a, b]) => K.slot(x, z, a, b, 'talk'));

    // ------------------------------------------------------------ praça, avenida e carros
    {
      const plaza=K.group(0,0,0);
      plaza.name='Praça e avenida do Museu';
      const texture=(seed,base,detail,repeat)=>K.canvasTex(256,256,(ctx,w,h)=>{
        const rng=K.rng(seed);
        ctx.fillStyle=base;ctx.fillRect(0,0,w,h);
        for(let i=0;i<2600;i++){
          const a=rng()*0.35;
          ctx.fillStyle=`rgba(${i%2?detail:'14,17,23'},${a})`;
          ctx.fillRect(rng()*w,rng()*h,1+rng()*3,1+rng()*3);
        }
        if(seed===892){
          ctx.strokeStyle='rgba(21,19,20,.66)';ctx.lineWidth=1.4;
          for(let i=0;i<=8;i++){
            ctx.beginPath();ctx.moveTo(0,i*32);ctx.lineTo(w,i*32);ctx.stroke();
            for(let x=(i%2)*16;x<w;x+=32){
              ctx.beginPath();ctx.moveTo(x,i*32);ctx.lineTo(x,(i+1)*32);ctx.stroke();
            }
          }
        }
      },repeat);
      const paving=texture(892,'#50494a','111,102,99',[60,60]);
      const road=texture(487,'#28292f','91,91,98',[30,2]);
      K.add(new T.PlaneGeometry(240,240).rotateX(-Math.PI/2),K.texMat(paving,{roughness:0.93,relief:0.38}),
        0,-0.922,0,{parent:plaza,cast:false}).name='Calçamento da praça';
      K.add(new T.PlaneGeometry(240,9).rotateX(-Math.PI/2),K.texMat(road,{roughness:0.74,relief:0.20}),
        0,-0.901,24,{parent:plaza,cast:false}).name='Asfalto da avenida';
      const painted=K.mat(0xc9c3b4,{roughness:0.87});
      const divisions=[];
      for(let x=-100;x<100;x+=4)divisions.push([x,-0.898,24]);
      K.inst(new T.PlaneGeometry(2.02,0.137).rotateX(-Math.PI/2),painted,divisions,
        {parent:plaza,cast:false}).name='Faixa de centro da avenida';
      for(const z of [19.49,28.51]){
        const curb=K.group(0,0,z,0,plaza);
        curb.name=z<20?'Meio-fio do Museu':'Meio-fio do Edifício Aurora';
        const stones=Array.from({length:103},(_,i)=>[-119.1+i*2.337,-0.859,0]);
        K.inst(museumPanel(2.308,0.095,0.247,0.024),stoneEdge,stones,{parent:curb,cast:false});
        K.add(new T.PlaneGeometry(240,0.073).rotateX(-Math.PI/2),painted,0,-0.899,z<20?0.23:-0.23,
          {parent:curb,cast:false});
      }
      const entrance=K.group(0,0,0,0,plaza);
      entrance.name='Passadeira vermelha da entrada';
      const runner=K.mat(0x611523,{roughness:0.93});
      const piping=K.mat(0xa97846,{roughness:0.74});
      for(let i=0;i<3;i++){
        const z=10.23+i*0.49,y=-0.302-i*0.298;
        K.box(2.4,0.016,0.520,runner,0,y+0.308,z,{parent:entrance,cast:false});
        if(i<2)K.box(2.4,0.295,0.019,runner,0,y+0.151,z+0.265,{parent:entrance,cast:false});
        for(const x of [-1.158,1.158])K.box(0.031,0.009,0.507,piping,x,y+0.318,z,{parent:entrance,cast:false});
      }
      K.add(new T.PlaneGeometry(2.40,7.71).rotateX(-Math.PI/2),runner,0,-0.912,15.33,
        {parent:entrance,cast:false});
      for(const x of [-1.155,1.155])K.box(0.030,0.010,7.71,piping,x,-0.908,15.33,{parent:entrance,cast:false});
      const velvetRopes=[];
      for(const side of [-1,1])for(let i=0;i<4;i++){
        const x=side*1.58,z=12.2+i*2.2;
        const post=K.group(x,-0.918,z,0,entrance);
        post.name='Balizador externo';
        K.lathe([[0,0],[0.121,0],[0.139,0.021],[0.13,0.046],[0.079,0.057],[0.043,0.08],
          [0.029,0.121],[0.023,0.812],[0.032,0.865],[0.042,0.897],[0,0.897]],
          brassD,0,0,0,{parent:post,cast:false},13);
        K.sphere(0.039,gilt,0,0.903,0,{parent:post,cast:false},9,5);
        if(i<3)velvetRopes.push([boneCurve([[x,-0.088,z],[x,-0.299,z+0.697],
          [x,-0.299,z+1.503],[x,-0.088,z+2.2]],[0.019,0.024,0.019],12,6),0x6d1726]);
      }
      K.merge(velvetRopes,K.vcol({roughness:0.94}),{parent:entrance,cast:false}).name='Cordões de veludo da entrada';

      const glass=K.mat(0x252e3d,{metalness:0.58,roughness:0.15,envMapIntensity:1.28});
      const rubber=K.mat(0x19191c,{roughness:0.89});
      const chrome=K.mat(0xa3a3a4,{roughness:0.22,metalness:0.81});
      const rearLamp=K.glow(0xa92939,1.41), headlamp=K.glow(0xffd297,1.7);
      const wheelMesh=new T.LatheGeometry([[0,0],[0.293,0],[0.312,0.025],[0.319,0.053],[0.319,0.147],
        [0.309,0.171],[0.275,0.183],[0.199,0.182],[0.185,0.158],[0.187,0.027],[0.2,0.0],[0,0]]
        .map(p=>new T.Vector2(...p)),21).rotateX(Math.PI/2).translate(0,0,-0.091);
      const makeCar=(label,x,z,heading,length,color,taxi=false)=>{
        const vehicle=K.group(x,-0.9,z,heading,plaza);
        vehicle.name=label;
        const paint=K.mat(color,{metalness:0.49,roughness:0.22,envMapIntensity:0.93});
        const black=K.mat(0x1a2028,{metalness:0.22,roughness:0.65});
        const half=length/2,axle=length*(taxi?0.313:0.333),outer=0.805;
        const panel=(w,h,d,r,m,px,py,pz)=>masonry(vehicle,w,h,d,m,px,py,pz,r);
        panel(length-0.72,0.137,1.469,0.072,black,0,0.314,0);
        panel(length-0.38,0.16,1.418,0.067,paint,0,0.588,0);
        for(const s of [-1,1]){
          const bottom=Array.from({length:49},(_,i)=>{
            const px=-half+0.09+i/48*(length-0.18),dx=Math.min(Math.abs(px-axle),Math.abs(px+axle));
            const y=dx<0.352?0.298+Math.sqrt(0.353**2-dx**2):0.275;
            return [px,y];
          });
          const outline=[...bottom,[half-0.09,0.581],[half-0.231,0.668],[half-0.63,0.673],
            [-half+0.34,0.673],[-half+0.115,0.578]];
          K.add(fossilPlate(outline,[],0.075,0.014),paint,0,0,s*outer,{parent:vehicle,cast:false});
          panel(length-0.64,0.035,0.019,0.007,chrome,0,0.638,s*0.846);
        }
        const cab=K.group(-0.138,0,0,0,vehicle);
        cab.name='Cabine de '+label.toLowerCase();
        const aw=length*(taxi?0.255:0.272);
        masonry(cab,aw*1.72,0.092,1.48,paint,0,1.164,0,0.063);
        const windows=[[-aw,0.674],[-aw*0.819,1.11],[aw*0.667,1.11],[aw,0.676]];
        for(const side of [-1,1]){
          K.add(fossilPlate(windows,[],0.021,0.012),glass,0,0,side*0.723,{parent:cab,cast:false});
          const pillars=taxi?[-0.05,0.65]:[-0.54,0.05,0.52];
          for(const p of pillars){
            const at=p*aw;
            masonry(cab,0.045,0.48,0.041,paint,at,0.891,side*0.731,0.014);
            masonry(vehicle,0.105,0.021,0.023,chrome,at+0.106,0.606,side*0.852,0.008);
            masonry(vehicle,0.009,0.23,0.016,black,at-0.12,0.49,side*0.851,0.004);
          }
          const rearEdge=[-aw*0.818,1.123,side*0.729], frontEdge=[aw*0.674,1.122,side*0.731];
          K.add(boneG(rearEdge,frontEdge,0.015,0.015),chrome,0,0,0,{parent:cab,cast:false});
          K.add(boneG([-aw,0.674,side*0.736],rearEdge,0.013,0.015),chrome,0,0,0,{parent:cab,cast:false});
          K.add(boneG(frontEdge,[aw,0.676,side*0.735],0.015,0.013),
          chrome,0,0,0,{parent:cab,cast:false});
        }
        for(const [px,tilt] of [[-aw*0.91,0.38],[aw*0.84,-0.44]]){
          const screen=K.add(museumPanel(0.020,0.465,1.43,0.012),glass,px,0.897,0,{parent:cab,cast:false});
          screen.rotation.z=tilt;
        }
        const frontStart=-0.138+aw*0.78,frontEnd=half-0.155;
        const rearStart=-half+0.155,rearEnd=-0.138-aw*0.83;
        panel(frontEnd-frontStart,0.13,1.57,0.078,paint,(frontStart+frontEnd)/2,0.642,0);
        panel(rearEnd-rearStart,0.105,1.57,0.083,paint,(rearStart+rearEnd)/2,0.612,0);
        const nose=half-0.027;
        panel(0.064,0.177,0.644,0.031,chrome,nose,0.536,0);
        panel(0.068,0.130,0.562,0.021,black,nose+0.015,0.540,0);
        const bars=[];
        for(let i=-7;i<=7;i++)bars.push([new T.BoxGeometry(0.017,0.107,0.015).translate(nose+0.061,0.543,i*0.033),0xb6b2a8]);
        K.merge(bars,K.vcol({roughness:0.32,metalness:0.68}),{parent:vehicle,cast:false});
        panel(0.104,0.049,1.61,0.026,chrome,half-0.022,0.386,0);
        panel(0.098,0.058,1.59,0.029,chrome,-half+0.036,0.379,0);
        for(const side of [-1,1]){
          panel(0.054,0.114,0.288,0.024,chrome,half-0.080,0.575,side*0.565);
          panel(0.049,0.074,0.221,0.016,headlamp,half-0.048,0.575,side*0.565);
          panel(0.045,0.111,0.148,0.029,rearLamp,-half+0.057,0.543,side*0.658);
          panel(0.137,0.070,0.050,0.019,paint,aw*0.63,0.852,side*0.873);
        }
        const number=K.group(-half-0.016,0.465,0,-Math.PI/2,vehicle);
        K.add(museumPanel(0.26,0.101,0.016,0.012),black,0,0,0,{parent:number,cast:false});
        K.sign(taxi?'TÁXI':'AURORA',0.230,0.069,0,0,0.011,
          {parent:number,bg:'#243038',color:'#d5d8d1',size:36,w:256,h:58});
        const wheels=[];
        for(const px of [-axle,axle])for(const side of [-1,1]){
          const wheel=K.group(px,0.319,0.772*side,0,vehicle);
          wheel.name='Roda '+(wheels.length+1)+' de '+label.toLowerCase();
          K.add(wheelMesh,rubber,0,0,0,{parent:wheel,cast:false});
          K.cyl(0.199,0.199,0.034,chrome,0,0,side*0.080,{parent:wheel,rx:Math.PI/2,cast:false},16);
          K.cyl(0.163,0.163,0.037,black,0,0,side*0.092,{parent:wheel,rx:Math.PI/2,cast:false},16);
          const rim=[];
          for(let i=0;i<8;i++){
            const a=i*Math.PI/4;
            rim.push([new T.BoxGeometry(0.133,0.022,0.019).translate(0.081,0,side*0.109).rotateZ(a),0xa2a8af]);
          }
          K.merge(rim,rodMat,{parent:wheel,cast:false});
          K.cyl(0.056,0.055,0.040,chrome,0,0,side*0.113,{parent:wheel,rx:Math.PI/2,cast:false},12);
          wheels.push(wheel);
        }
        if(taxi){
          panel(0.51,0.081,0.178,0.038,chrome,-0.11,1.245,0);
          panel(0.408,0.086,0.130,0.027,K.glow(0xffcd62,1.25),-0.11,1.31,0);
          for(const side of [-1,1])K.sign('TÁXI',0.291,0.058,-0.11,1.313,side*0.074,
            {parent:vehicle,color:'#50321b',size:40,w:256,h:58,ry:side<0?Math.PI:0});
        }
        return {vehicle,wheels};
      };
      makeCar('Limusine da gala',5.5,20.6,0,6.4,0x1a1920);
      makeCar('Sedã dos convidados',-9,20.8,0,4.6,0x263450);
      const taxi=makeCar('Táxi da avenida',0,26,Math.PI,4.4,0xd0a637,true);
      K.tick((dt,t)=>{
        const traveled=(t*9)%140;
        taxi.vehicle.position.x=70-traveled;
        for(const wheel of taxi.wheels)wheel.rotation.z=-traveled/0.319;
      });
    }
    [[-3.2,14],[3.4,13.2],[-2.8,17]].forEach(([x,z],i)=>
      photoRig('Câmera externa '+(i+1),x,-.908,z,1.708,[0,11.5],3.18+i*.65,.62+i*.73));
    for (const x of [-12, -4.5, 4.5, 12]) K.lamppost(x, 29.5, { y: -0.9, h: 3.2, light: false, color: 0xffd090 });
    // ------------------------------------------------------------ jardins laterais
    {
      const gardens=K.group(0,0,0);
      gardens.name='Jardins laterais do Museu';
      const leafMat=K.vcol({roughness:0.96}), bark=K.mat(0x47382b,{roughness:0.92});
      const turf=K.mat(0x223328,{roughness:0.96});
      const rng=K.rng(748);
      for(const side of [-1,1]){
        const path=K.group(side*19,-0.919,0,0,gardens);
        path.name=side<0?'Jardim lateral oeste':'Jardim lateral leste';
        for (let i=0;i<7;i++){
          const z=-10+i*3.2, box=K.group(0,0,z,0,path);
          box.name='Canteiro de sebe '+(i+1);
          masonry(box,1.06,0.087,2.75,stoneShadow,0,0.048,0,0.030);
          masonry(box,0.951,0.035,2.66,turf,0,0.096,0,0.024);
          const leaves=[];
          for(let j=0;j<13;j++){
            const height=0.41+rng()*0.16,radius=0.252+rng()*0.11;
            leaves.push([new T.IcosahedronGeometry(1,1).scale(radius,height,radius*1.24)
              .rotateY(rng()*6.2).translate((rng()-0.5)*0.21,0.435,-1.13+0.192*j),[0x34553c,0x284932,0x3f5c3c][j%3]]);
          }
          K.merge(leaves,leafMat,{parent:box,cast:false});
        }
        for(const z of [-6,2,10]){
          const lamp=K.lamppost(side*17.2,z,{y:-0.9,h:3.0,light:false,color:0xffc070,parent:gardens});
          lamp.name='Lampião do jardim';
        }
        for(const [i,z] of [-14,-4,6,16].entries()){
          const tree=K.group(side*27,-0.9,z,i*0.72+side*0.25,gardens);
          tree.name='Árvore da alameda '+(i+1);
          const wood=boneCurve([[0,0,0],[0.035,0.91,-0.061],[-0.086,1.98,-0.024],[-0.017,3.13,0.044]],
            [0.26,0.189,0.133,0.054],19,9);
          K.add(wood,bark,0,0,0,{parent:tree,cast:false});
          const crown=[];
          for(let j=0;j<7;j++){
            const a=j*2.4,dx=Math.cos(a),dz=Math.sin(a),r=0.94+rng()*0.64,y=3.7+rng()*0.78;
            K.add(boneCurve([[0.01,1.91,-0.019],[dx*0.5,2.68,dz*0.48],[dx*r*0.82,y-0.25,dz*r*0.82]],
              [0.116,0.073,0.022],9,6),bark,0,0,0,{parent:tree,cast:false});
            const leaf=1.13+rng()*0.40;
            crown.push([new T.IcosahedronGeometry(1,1).scale(leaf,leaf*0.87,leaf*0.91).rotateY(rng()*6)
              .translate(dx*r*0.91,y,dz*r*0.91),[0x304d36,0x293d31,0x3b543b][(j+i)%3]]);
          }
          crown.push([new T.IcosahedronGeometry(1,1).scale(1.34,1.10,1.28).translate(-0.13,4.72,0.16),0x38523d]);
          K.merge(crown,leafMat,{parent:tree,cast:false});
        }
      }
    }
    // ------------------------------------------------------------ Edifício Aurora e terraço
    {
      const aurora=K.group(2,-0.9,50);
      aurora.name='Edifício Aurora';
      K.facade(16,17.2,10,0,0,{parent:aurora,floors:12,bays:7,lit:0.50,wall:'#38343a',glow:0.46});
      const stone=K.mat(0x71675d,{roughness:0.71});
      const trim=K.mat(0x938171,{roughness:0.63});
      const tar=K.mat(0x494147,{roughness:0.91});
      const zFront=-5.0;
      for(const x of [-7.56,-4.59,-1.68,1.68,4.59,7.56]){
        const patch=x<0?-1:1;
        masonry(aurora,0.265,16.18,0.244,stone,x,8.12,zFront,0.044);
        for(const dx of [-0.09,0.09])
          masonry(aurora,0.053,14.56,0.106,trim,x+dx,8.72,zFront-0.15,0.017);
        masonry(aurora,0.50,0.290,0.383,brassD,x,14.91,zFront-0.055,0.044);
        masonry(aurora,0.521,0.242,0.396,stone,x,16.545,zFront-0.067,0.046);
        if(Math.abs(x)>7)for(const sideZ of [2.38,4.54])
          masonry(aurora,0.218,15.56,0.207,stone,x+patch*0.45,7.88,sideZ,0.033);
      }
      for(const [y,depth] of [[0.319,0.35],[1.18,0.238],[14.84,0.233],[16.98,0.321],[17.29,0.29]])
        masonry(aurora,16.34,0.124,depth,trim,0,y,zFront-0.04,0.029);
      const roof=K.group(0,17.27,0,0,aurora);
      roof.name='Terraço do Aurora';
      masonry(roof,16.42,0.194,10.46,tar,0,-0.04,0,0.045);
      for(const x of [-4,-2,0,2,4])masonry(roof,0.031,0.012,9.9,stone,x,0.054,0,0.006);
      for(const x of [-8.0,8.0])masonry(roof,0.224,0.512,10.2,stone,x,0.299,0,0.041);
      masonry(roof,16.31,0.448,0.234,stone,0,0.25,-4.992,0.048);
      masonry(roof,16.36,0.103,0.36,trim,0,0.519,-4.985,0.030);
      for(let i=0;i<10;i++)masonry(roof,0.12,0.362,0.027,trim,-7.5+i*1.665,0.263,-5.127,0.014);
      const tank=K.group(-5,0.06,1.93,0,roof);
      tank.name='Reservatório do Edifício Aurora';
      const tankSteel=K.mat(0x56514d,{roughness:0.68,metalness:0.42});
      const support=K.mat(0x333237,{roughness:0.72,metalness:0.53});
      for(const a of [0.785,2.356,3.927,5.498]){
        const x=Math.cos(a)*0.92,z=Math.sin(a)*0.92;
        const leg=K.cyl(0.053,0.067,0.84,support,x,0.432,z,{parent:tank,cast:false},9);
        leg.rotation.z=-Math.cos(a)*0.071;
        masonry(tank,0.178,0.041,0.176,trim,x,0.029,z,0.019);
      }
      K.lathe([[0,0],[0.994,0],[1.065,0.13],[1.074,0.85],[1.047,1.542],[1.03,1.595],
        [0.865,1.718],[0.16,1.96],[0,1.979]],tankSteel,0,0.623,0,{parent:tank,cast:false},28);
      for(const y of [0.783,1.09,1.71,2.17])
        K.torus(1.062,0.019,trim,0,y,0,{parent:tank,rx:Math.PI/2,cast:false},5,28);
      for(const x of [-0.176,0.176])
        K.cyl(0.024,0.024,2.34,support,x,1.19,-1.012,{parent:tank,cast:false},7);
      const ladder=[];
      for(let i=0;i<9;i++)ladder.push([new T.CylinderGeometry(0.012,0.012,0.34,6).rotateZ(Math.PI/2)
        .translate(0,0.237+i*0.238,-1.018),0x918675]);
      K.merge(ladder,rodMat,{parent:tank,cast:false}).name='Escada do reservatório';
      const antenna=K.group(5,0.06,1.16,0,roof);
      antenna.name='Antena com baliza do Aurora';
      masonry(antenna,0.476,0.144,0.476,support,0,0.08,0,0.052);
      K.cyl(0.026,0.046,5.85,K.iron,0,2.996,0,{parent:antenna,cast:false},9);
      const stays=[];
      for(const a of [0.3,2.394,4.489]){
        const tip=[Math.cos(a)*1.06,0.075,Math.sin(a)*1.06];
        stays.push([boneG(tip,[0,3.307,0],0.008,0.008),0x695f54]);
      }
      for(const y of [1.35,3.5,4.55]){
        stays.push([boneG([-0.52,y,0],[0.52,y,0],0.014,0.014),0x544b47]);
        stays.push([boneG([0,y,-0.47],[0,y,0.47],0.012,0.012),0x544b47]);
      }
      K.merge(stays,rodMat,{parent:antenna,cast:false});
      K.lathe([[0,0],[0.066,0],[0.071,0.042],[0.061,0.087],[0.039,0.101],[0,0.102]],
        K.mat(0x621c2b,{roughness:0.39}),0,5.891,0,{parent:antenna,cast:false},13);
      const beacon=K.sphere(0.043,K.glow(0xff3528,2.16),0,5.943,0,{parent:antenna,cast:false},10,7);
      const glow=K.halo(0,5.94,0,0.42,0xff3024,0.79,antenna);
      beacon.name='Baliza superior do Aurora';
      K.tick((dt,t)=>{beacon.visible=glow.visible=(t%1.54)<0.43;});
      const lettering=K.group(0,16.13,zFront-0.225,Math.PI,aurora);
      lettering.name='Letreiro do Edifício Aurora';
      masonry(lettering,7.95,0.601,0.064,brassD,0,0,0,0.041);
      masonry(lettering,7.73,0.487,0.043,tar,0,0,0.044,0.037);
      K.sign('EDIFÍCIO AURORA',7.59,0.42,0,0,0.080,
        {parent:lettering,neon:true,color:'#b6d8e6',size:64,k:1.19,w:768,h:100});
    }
    // ------------------------------------------------------------ quarteirões de fundo e catedral
    {
      const district=K.group(0,0,0);
      district.name='Quarteirões em volta do Museu';
      const city=[[-24,48,14,22],[-40,46,12,30],[24,49,12,26],[40,47,14,20],[-14,52,9,15],[16,53,8,18],
        [-38,20,10,26],[-42,-6,12,34],[-38,-30,12,28],[38,22,10,22],[42,-4,12,38],[36,-28,12,30],
        [-26,-42,12,40],[-10,-46,14,30],[6,-44,12,46],[22,-42,12,34],[-34,-58,14,24],[34,-58,14,28]];
      city.forEach(([x,z,w,h],i)=>{
        const building=K.group(x,-0.9,z,0,district),depth=w*0.8;
        building.name='Edifício do quarteirão '+(i+1);
        const masonryColor=[0x303743,0x44404a,0x2a3346,0x4f4649][i%4];
        const wall=K.mat(masonryColor,{roughness:0.88,metalness:0.04});
        K.facade(w,h,depth,0,0,{parent:building,floors:Math.round(h/2.4),bays:Math.round(w/2),
          lit:0.35+R()*0.25,wall:['#232838','#2a2a36','#1e2430','#30303a'][i%4],glow:0.47});
        masonry(building,w+0.39,0.41,depth+0.36,wall,0,h-0.042,0,0.090);
        const lines=[];
        for(let floor=1;floor<Math.floor(h/2.45);floor+=i%3===0?2:3){
          const y=floor*h/Math.round(h/2.4);
          for(const side of [-1,1]){
            lines.push([new T.BoxGeometry(w+0.046,0.067,0.090).translate(0,y,side*depth/2),masonryColor]);
            lines.push([new T.BoxGeometry(0.091,0.067,depth+0.076).translate(side*w/2,y,0),masonryColor]);
          }
        }
        for(const side of [-1,1])for(const s of [-1,1])
          lines.push([new T.BoxGeometry(0.156,h-0.25,0.157).translate(side*(w/2-0.043),h/2,s*(depth/2-0.037)),masonryColor]);
        K.merge(lines,K.vcol({roughness:0.83}),{parent:building,cast:false});
        if(i%3===0){
          masonry(building,w*0.50,0.62,depth*0.44,wall,-w*0.049,h+0.388,depth*0.046,0.12);
          masonry(building,w*0.34,0.23,depth*0.24,wall,-w*0.034,h+0.769,depth*0.046,0.069);
          K.halo(0,h+0.96,0,0.26,0xff4a43,0.91,building);
        }else{
          masonry(building,w*0.35,0.42,depth*0.39,wall,w*0.14,h+0.42,-depth*0.16,0.10);
        }
      });
      const church=K.group(-20,-0.9,-36,0,district);
      church.name='Catedral da praça';
      const soot=K.mat(0x57525a,{roughness:0.88}), churchStone=K.mat(0x6b6872,{roughness:0.84});
      const roof=K.mat(0x284448,{roughness:0.59,metalness:0.29});
      const warm=K.mat(0x705134,{roughness:0.65,emissive:0xdf8043,emissiveIntensity:0.32});
      masonry(church,10.21,0.40,8.34,soot,0,0.22,0,0.09);
      masonry(church,9.98,13.4,7.9,churchStone,0,6.9,0,0.12);
      masonry(church,10.28,0.51,8.3,soot,0,13.78,0,0.09);
      for(const side of [-1,1]){
        masonry(church,0.92,10.1,0.5,soot,side*3.96,6.59,3.99,0.065);
        masonry(church,0.92,10.1,0.5,soot,side*2.05,6.59,3.99,0.065);
      }
      const frame=[[-0.62,-1.36],[0.62,-1.36],[0.62,0.74],[0.51,1.13],[0.26,1.37],
        [0,1.45],[-0.26,1.37],[-0.51,1.13],[-0.62,0.74]];
      const aperture=frame.map(([x,y])=>[x*0.72,y*0.758]);
      for(const x of [-3.05,0,3.05]){
        K.add(fossilPlate(frame,[aperture],0.174,0.027),soot,x,9.19,4.01,{parent:church,cast:false});
        K.add(fossilPlate(aperture,[],0.044,0.011),warm,x,9.19,4.017,{parent:church,cast:false});
        K.box(0.044,2.13,0.051,soot,x,9.17,4.052,{parent:church,cast:false});
      }
      K.add(fossilPlate([[-4.98,0],[4.98,0],[0,1.92]],[],0.37,0.032),soot,0,13.94,3.94,{parent:church,cast:false});
      K.lathe([[0,0],[3.742,0],[3.76,0.191],[3.62,0.468],[3.44,0.683],[3.42,3.94]],
        churchStone,0,13.96,0,{parent:church,cast:false},24);
      K.cyl(3.53,3.55,0.21,soot,0,17.96,0,{parent:church,cast:false},28);
      const dome=K.add(new T.SphereGeometry(3.46,28,14,0,Math.PI*2,0,Math.PI/2).scale(1,0.99,1),
        roof,0,18.05,0,{parent:church,cast:false});
      dome.name='Cúpula nervurada da catedral';
      const ribs=[];
      for(let i=0;i<12;i++){
        const a=i*Math.PI/6;
        const points=Array.from({length:13},(_,j)=>{
          const angle=j/12*Math.PI/2;
          return [Math.cos(a)*Math.cos(angle)*3.462,18.06+3.433*Math.sin(angle),Math.sin(a)*Math.cos(angle)*3.462];
        });
        ribs.push([boneCurve(points,[0.103,0.047],21,6),0x416065]);
      }
      K.merge(ribs,K.vcol({roughness:0.66}),{parent:church,cast:false});
      K.lathe([[0,0],[0.401,0],[0.401,0.103],[0.254,0.174],[0.230,0.49],[0.29,0.58],[0,0.69]],
        soot,0,21.39,0,{parent:church,cast:false},15);
      K.box(0.10,0.84,0.10,brassD,0,22.39,0,{parent:church,cast:false});
      K.box(0.54,0.094,0.108,brassD,0,22.51,0,{parent:church,cast:false});
      K.halo(0,21.25,4.0,4.5,0xffbd83,0.105,church);
    }
    // Lua, holofotes da gala, segurança da vitrine e poeira nos fachos.
    {
      const moon=K.group(-40,60,-112);
      moon.name='Lua com relevo de crateras';
      const surface=K.canvasTex(512,256,(ctx,w,h)=>{
        const rng=K.rng(342),raster=ctx.createImageData(w,h);
        for(let y=0;y<h;y++)for(let x=0;x<w;x++){
          const longitude=x/w*Math.PI*2, latitude=y/h*Math.PI;
          const value=185+22*Math.sin(longitude*2+latitude*3)*Math.cos(latitude*2.4)
            +13*Math.cos(longitude*3.9-latitude*5.1)*Math.sin(latitude*3.4)+(rng()-.5)*10;
          const i=4*(x+y*w);
          raster.data[i]=value;raster.data[i+1]=value*.975;raster.data[i+2]=value*.906;raster.data[i+3]=255;
        }
        ctx.putImageData(raster,0,0);
        for(let i=0;i<61;i++){
          const x=rng()*w,y=20+rng()*(h-40),r=1.4+rng()**2*30;
          for(const px of [x-w,x,x+w]){
            const g=ctx.createRadialGradient(px-r*.21,y+r*.15,0,px,y,r);
            g.addColorStop(0,'rgba(58,57,58,.23)');g.addColorStop(.62,'rgba(101,94,86,.25)');
            g.addColorStop(.86,'rgba(226,209,169,.31)');g.addColorStop(1,'rgba(221,201,157,0)');
            ctx.fillStyle=g;ctx.fillRect(px-r,y-r,r*2,r*2);
          }
        }
      });
      surface.wrapS=T.RepeatWrapping;
      K.add(new T.SphereGeometry(3.2,31,21),K.texMat(surface,{
        emissive:0xffe5b7,emissiveMap:surface,emissiveIntensity:.86,roughness:.88,relief:.19,
      }),0,0,0,{parent:moon,cast:false}).rotation.set(-.24,1.79,0);
      K.halo(0,0,0,8.8,0xaabbea,.36,moon);
    }

    const beamMaterial=(color,strength,farFade)=>new T.ShaderMaterial({
      uniforms:{hue:{value:new T.Color(color)},strength:{value:strength},farFade:{value:farFade}},
      vertexShader:`
        varying vec2 axisUv;
        varying float facing;
        void main() {
          vec4 p = modelViewMatrix * vec4(position,1.0);
          axisUv = uv;
          facing = abs(dot(normalize(normalMatrix * normal),normalize(-p.xyz)));
          gl_Position = projectionMatrix * p;
        }
      `,
      fragmentShader:`
        uniform vec3 hue;
        uniform float strength;
        uniform float farFade;
        varying vec2 axisUv;
        varying float facing;
        void main() {
          float edge = smoothstep(0.03,0.81,facing);
          float reach = 1.0-smoothstep(farFade,1.0,axisUv.y);
          float start = smoothstep(0.0,0.035,axisUv.y);
          gl_FragColor = vec4(hue, strength * edge * reach * start);
        }
      `,
      transparent:true,depthWrite:false,side:T.DoubleSide,blending:T.AdditiveBlending,toneMapped:false,
    });
    const lightVolume=(label,parent,geo,material,x,y,z,rz=0)=>{
      const beam=K.add(geo,material,x,y,z,{parent,cast:false,recv:false,rz});
      beam.name=label;
      beam.renderOrder=2;
      beam.userData.noCol=true;
      beam.raycast=()=>{};
      return beam;
    };

    // Torres, motores de giro e fachos atrás do Museu.
    {
      const lighting=K.group(0,0,0);
      lighting.name='Torres de iluminação da gala';
      const mount=K.mat(0x3d3f48,{roughness:.53,metalness:.42});
      const hull=K.mat(0x33343c,{roughness:.58,metalness:.30});
      const lampGlow=K.glow(0xffe7b9,1.60);
      const fachoMat=beamMaterial(0xffead1,0.145,0.58);
      const fachoGeo=new T.CylinderGeometry(2.94,.26,83,22,3,true).translate(0,41.5,0);
      for(const [i,side] of [-1,1].entries()){
        const tower=K.group(side*8.5,-.913,-17,0,lighting);
        tower.name=i===0?'Torre oeste dos holofotes':'Torre leste dos holofotes';
        masonry(tower,1.51,.124,1.49,stoneShadow,0,.078,0,.07);
        const frames=[];
        for(const x of [-1,1])for(const z of [-1,1])
          frames.push([boneG([x*.607,.13,z*.607],[x*.344,9.60,z*.344],.036,.026),0x5c565d]);
        for(const edge of [-.607,.607]){
          frames.push([boneG([edge,.163,-.607],[edge,.163,.607],.033,.033),0x60585b]);
          frames.push([boneG([-.607,.163,edge],[.607,.163,edge],.033,.033),0x60585b]);
        }
        for(let rise=1;rise<=6;rise++){
          const y=(rise-1)*1.53+.2,y1=y+1.53,r=.607-.263*(y/9.6),r1=.607-.263*(y1/9.6);
          for(const side of [-1,1]){
            frames.push([boneG([side*r,y,-r],[side*r1,y1,r1],.022,.020),0x4e4b54]);
            frames.push([boneG([-r,y,side*r],[r1,y1,side*r1],.022,.020),0x4e4b54]);
          }
        }
        K.merge(frames,rodMat,{parent:tower,cast:false}).name='Treliça de sustentação '+(i+1);
        masonry(tower,1.01,.12,1.04,mount,0,9.62,0,.045);
        const bearing=K.cyl(.255,.274,.16,hull,0,9.754,0,{parent:tower,cast:false},20);
        bearing.name='Base giratória do holofote '+(i+1);
        const head=K.group(0,9.87,0,0,tower);
        head.name='Cabeça articulada do holofote '+(i+1);
        K.lathe([[0,0],[.229,0],[.247,.042],[.253,.139],[.239,.31],[.283,.376],[.282,.445],[.25,.447],[.239,.42]],
          hull,0,0,0,{parent:head,cast:false},23);
        for(const y of [.11,.17,.232,.291,.393])
          K.torus(y>.39?.278:.25,.0075,mount,0,y,0,{parent:head,rx:Math.PI/2,cast:false},5,22);
        const lens=K.cyl(.242,.24,.017,lampGlow,0,.435,0,{parent:head,cast:false},22);
        lens.name='Lente do holofote '+(i+1);
        const volume=K.group(0,.445,0,0,head);
        volume.name='Facho de gala '+(i+1);
        volume.userData.noCol=true;
        lightVolume('Volume de luz '+(i+1),volume,fachoGeo,fachoMat,0,0,0);
        K.halo(0,.436,0,.65,0xffedc4,.46,head);
        K.tick((dt,t)=>{
          const phase=i===0?2.6:0,a=1.1+Math.sin(t*.19+phase)*.83,tilt=.26+Math.sin(t*.31+phase)*.102;
          head.rotation.set(0,side>0?a:Math.PI-a,0);
          head.rotateZ(-tilt);
        });
      }
    }

    // Dispositivo cenográfico da vitrine.
    {
      const security=K.group(-11.6,0,-6.035);
      security.name='Scanner da Estrela de Bengala';
      security.userData.noCol=true;
      const black=K.mat(0x20212b,{roughness:.61,metalness:.37});
      K.lathe([[0,0],[.119,0],[.139,.015],[.13,.034],[.101,.066],[.078,.113],[0,.113]],
        black,0,0,0,{parent:security,cast:false},17);
      K.torus(.111,.007,brassD,0,.040,0,{parent:security,rx:Math.PI/2,cast:false},6,18);
      const scan=K.group(0,.151,0,0,security);
      scan.name='Cabeça giratória do scanner';
      K.add(museumPanel(.182,.076,.157,.027),black,0,0,0,{parent:scan,cast:false});
      K.add(museumPanel(.127,.034,.021,.010),K.iron,0,.009,.085,{parent:scan,cast:false});
      const beams=K.group(0,.015,.105,0,scan);
      beams.name='Leque de seis feixes';
      beams.userData.noCol=true;
      const broad=beamMaterial(0xff1633,.29,.45),line=beamMaterial(0xff3c51,.51,.64);
      const glow=K.glow(0xff364c,1.52),extent=2.28;
      const scanBeam=new T.CylinderGeometry(.019,.003,extent,10,2,true).translate(0,extent/2,0);
      const pencil=new T.CylinderGeometry(.0052,.0037,extent*.97,8,1,true).translate(0,extent*.97/2,0);
      for(let i=0;i<6;i++){
        const emitter=K.group((i-2.5)*.017,0,0,-Math.PI/2+(i-2.5)*.35,beams);
        K.cyl(.007,.007,.009,glow,0,0,-.003,{parent:emitter,rx:Math.PI/2,cast:false},8);
        lightVolume('Feixe vermelho '+(i+1),emitter,scanBeam,broad,0,0,0,-Math.PI/2);
        lightVolume('Núcleo do feixe '+(i+1),emitter,pencil,line,0,0,0,-Math.PI/2);
      }
      const alarm=K.group(-9.9,2.43,-8.025);
      alarm.name='Sinalizador de parede da vitrine';
      K.add(museumPanel(.258,.184,.111,.026),black,0,0,0,{parent:alarm,cast:false});
      for(const x of [-.09,.09])K.cyl(.013,.013,.014,brassD,x,.044,.063,{parent:alarm,rx:Math.PI/2,cast:false},7);
      K.lathe([[0,0],[.071,0],[.094,.025],[.091,.044],[.067,.059],[0,.057]],
        black,0,-.044,.106,{parent:alarm,cast:false},16);
      const resting=K.mat(0x692034,{roughness:.23,metalness:.23,emissive:0x451327,emissiveIntensity:.15});
      const active=K.glow(0xff344c,2.1);
      const lamp=K.lathe([[0,0],[.066,0],[.068,.053],[.055,.085],[.031,.109],[0,.112]],
        resting,0,.012,.106,{parent:alarm,cast:false},18);
      lamp.name='Lente de alarme da vitrine';
      lamp.renderOrder=1;
      const halo=K.halo(0,.069,.199,.66,0xff2040,.86,alarm);
      halo.name='Pulso do alarme';
      halo.visible=false;
      let expires=-Infinity,poll=0,clock=0;
      K.tick((dt,t)=>{
        if(t<clock){expires=-Infinity;poll=t;}
        clock=t;
        if(t>=poll){
          poll=t+.30;
          if(t>=expires&&K.perto(-11.6,-6.6,1.5))expires=t+4;
        }
        const triggered=t<expires,pulse=triggered&&Math.sin(t*14)>0;
        scan.rotation.y=.79*Math.sin(t*.51);
        broad.uniforms.strength.value=triggered?.67:.29;
        line.uniforms.strength.value=triggered?.83:.51;
        lamp.material=pulse?active:resting;
        halo.visible=pulse;
      });
    }

    // Partículas no interior dos dois cones de luz.
    {
      const groups=[
        { from:[0,10,7.5],to:[0,2.2,1.4],n:44,start:.26,end:.92,radius:.92 },
        { from:[0,7.5,-2.5],to:[0,.9,-5.6],n:26,start:.26,end:.85,radius:.57 },
      ];
      const rng=K.rng(491),seeds=[],positions=new Float32Array(70*3),radii=[],phases=[];
      for(const {from,to,n,start,end,radius} of groups){
        const origin=v3(from),direction=v3(to).sub(origin),right=new T.Vector3().crossVectors(direction,UP).normalize();
        const normal=new T.Vector3().crossVectors(direction,right).normalize();
        for(let i=0;i<n;i++){
          seeds.push({origin,direction,right,normal,start,end,phase:rng(),speed:.012+rng()*.022,a:rng()*2*Math.PI,dist:Math.sqrt(rng())*radius});
          radii.push(.018+rng()*.032);
          phases.push(rng()*2*Math.PI);
        }
      }
      const geometry=new T.BufferGeometry();
      geometry.setAttribute('position',new T.BufferAttribute(positions,3).setUsage(T.DynamicDrawUsage));
      geometry.setAttribute('moteSize',new T.Float32BufferAttribute(radii,1));
      geometry.setAttribute('motePhase',new T.Float32BufferAttribute(phases,1));
      const material=new T.ShaderMaterial({
        uniforms:{seconds:{value:0},pixelHeight:{value:720},cameraScale:{value:1},ortho:{value:0}},
        vertexShader:`
          uniform float seconds;
          uniform float pixelHeight;
          uniform float cameraScale;
          uniform float ortho;
          attribute float moteSize;
          attribute float motePhase;
          varying float pulse;
          void main() {
            vec4 p = modelViewMatrix * vec4(position,1.0);
            gl_Position = projectionMatrix * p;
            float depthScale = mix(max(0.8,-p.z),1.0,ortho);
            gl_PointSize = clamp(moteSize * pixelHeight * cameraScale / depthScale,1.0,8.0);
            pulse = 0.33 + 0.46 * pow(0.5 + 0.5 * sin(seconds*1.6+motePhase),2.0);
          }
        `,
        fragmentShader:`
          varying float pulse;
          void main() {
            float r = length(gl_PointCoord - vec2(0.5)) * 2.0;
            gl_FragColor = vec4(vec3(1.0,0.81,0.54),pulse*(1.0-smoothstep(0.07,1.0,r)));
          }
        `,
        transparent:true,depthWrite:false,blending:T.AdditiveBlending,toneMapped:false,
      });
      const motes=new T.Points(geometry,material);
      motes.name='Poeira nos fachos do salão';
      motes.userData.noCol=true;
      motes.raycast=()=>{};
      motes.frustumCulled=false;
      const viewport=new T.Vector2();
      motes.onBeforeRender=(renderer,scene,camera)=>{
        material.uniforms.pixelHeight.value=renderer.getDrawingBufferSize(viewport).y*.5;
        material.uniforms.cameraScale.value=camera.projectionMatrix.elements[5];
        material.uniforms.ortho.value=camera.isOrthographicCamera?1:0;
      };
      K.root.add(motes);
      const p=new T.Vector3();
      const update=(dt,t)=>{
        material.uniforms.seconds.value=t;
        seeds.forEach((m,i)=>{
          const age=m.phase+t*m.speed,u=T.MathUtils.lerp(m.start,m.end,age-Math.floor(age));
          const a=m.a+t*.11, r=m.dist*(.43+u*.61);
          p.copy(m.origin).addScaledVector(m.direction,u)
            .addScaledVector(m.right,Math.cos(a)*r).addScaledVector(m.normal,Math.sin(a)*r);
          positions[i*3]=p.x;positions[i*3+1]=p.y;positions[i*3+2]=p.z;
        });
        geometry.attributes.position.needsUpdate=true;
      };
      update(0,0);
      K.tick(update);
    }

    // menos reflexo da sala neutra: à noite a sombra fica no azul do céu e só acende onde há luz
    K.reflexo(0.3);
  },
  // Ninho no parapeito art déco do Edifício Aurora.
  ninho(K,g) {
    const T=K.T, N=K.ninhoPecas(g,{roughness:0.63}), concrete=0xd2c5ac;
    g.name='Posto do Edifício Aurora';
    const brass=0xbd934f, shadow=0x696063;
    const panel=(w,h,d,r,c,x,y,z)=>N.geo(MIRA_BEVELED_PANEL(T,w,h,d,r),c,x,y,z);
    N.tampo(concrete,{x0:-2.7,x1:2.7,z0:-1.3,z1:-0.4,h:0.149,seed:41,mat:{relief:0.24},draw:(ctx,w,h,R)=>{
      ctx.fillStyle='#bfb8a7';ctx.fillRect(0,0,w,h);
      const chips=['91,85,83','230,223,209','129,75,60','78,86,101','172,157,134'];
      for(let i=0;i<2300;i++){
        ctx.fillStyle=`rgba(${chips[(R()*chips.length)|0]},${0.28+R()*0.50})`;
        const x=R()*w,y=R()*h,r=0.7+R()*3.2;
        ctx.beginPath();ctx.moveTo(x-r,y+r/3);ctx.lineTo(x,y-r);ctx.lineTo(x+r*1.22,y+0.2);
        ctx.lineTo(x+r*0.74,y+r*0.88);ctx.closePath();ctx.fill();
      }
      K.manchas(ctx,w,h,R,35,['78,75,62'],5,24,0.11);
    }});
    panel(5.59,0.061,0.938,0.025,brass,0,-0.916,-0.858);
    panel(5.49,0.137,0.918,0.017,concrete,0,-1.013,-0.870);
    panel(5.31,0.089,0.836,0.014,shadow,0,-1.119,-0.896);
    panel(5.37,3.2,0.874,0.035,concrete,0,-2.715,-0.948);
    panel(5.11,0.409,0.092,0.021,shadow,0,-1.413,-0.496);
    const line=(a,b,r,color)=>{
      const A=new T.Vector3(...a),B=new T.Vector3(...b),d=B.clone().sub(A),len=d.length(),center=A.clone().lerp(B,0.5);
      const geom=new T.CylinderGeometry(r,r,len,6);
      const rotation=new T.Quaternion().setFromUnitVectors(new T.Vector3(0,1,0),d.normalize());
      geom.applyMatrix4(new T.Matrix4().makeRotationFromQuaternion(rotation));
      N.geo(geom,color,center.x,center.y,center.z);
    };
    for(let i=0;i<24;i++){
      const a=-2.62+i*0.219,b=a+0.219;
      if(Math.abs(a+0.108)<0.44)continue;
      line([a,-0.794,i%2?-1.108:-0.933],[b,-0.794,i%2?-0.933:-1.108],0.0063,brass);
    }
    for(const z of [-1.231,-0.499])line([-2.63,-0.794,z],[2.63,-0.794,z],0.0055,brass);
    const pillars=[];
    for(const side of [-1,1]){
      const x=side*2.30;
      panel(0.897,0.941,0.826,0.039,concrete,x,-0.281,-0.866);
      panel(0.937,0.072,0.847,0.021,brass,x,0.167,-0.866);
      panel(0.686,0.518,0.708,0.048,0xc2b59f,x,0.441,-0.866);
      panel(0.716,0.051,0.737,0.025,brass,x,0.693,-0.866);
      panel(0.493,0.401,0.553,0.047,concrete,x,0.890,-0.866);
      panel(0.506,0.088,0.57,0.025,shadow,x,1.102,-0.866);
      panel(0.434,0.082,0.493,0.024,concrete,x,1.165,-0.866);
      for(const dx of [-0.273,-0.137,0,0.137,0.273])
        panel(0.036,0.724,0.041,0.011,0xb8a994,x+dx,-0.274,-0.439);
      pillars.push(x);
    }
    N.cyl(0.056,0.073,0.079,shadow,pillars[0],1.24,-0.86,10);
    N.cyl(0.018,0.022,0.181,0x45424a,pillars[0],1.365,-0.86,8);
    N.cyl(0.009,0.012,0.062,brass,pillars[0],1.454,-0.86,7);
    const frieze=N.fim();
    frieze.name='Granilite, filetes e pilares do posto';
    K.add(MIRA_BEVELED_PANEL(T,0.78,0.020,0.208,0.026),K.mat(0x423238,{roughness:0.69}),
      0,-0.812,-1.01,{parent:g,cast:false});
    const engraving=K.sign('AURORA · MCMXXXI',0.70,0.14,0,-0.788,-1.012,
      {parent:g,color:'#deba75',size:49,w:624,h:100,bg:'#40333a'});
    engraving.rotation.x=-Math.PI/2;
    const red=K.sphere(0.045,K.glow(0xff3530,2.58),pillars[0],1.450,-0.86,{parent:g,cast:false},10,8);
    red.name='Baliza do parapeito do Aurora';
    K.tick((dt,t)=>{red.visible=(t%1.6)<0.5;});
  },

});
