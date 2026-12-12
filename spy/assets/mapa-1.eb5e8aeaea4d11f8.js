
// ---- 01-veneza.js
// 01 · Baile de Máscaras: terraço de um palazzo gótico no Grande Canal, Veneza, noite de carnaval.
// O sniper está no campanário do outro lado do canal. Todo mundo de máscara: identificar alguém pelo rosto é impossível,
// então o sniper precisa ler roupas, gestos e as mudanças que as missões deixam no cenário.
Object.assign(MIRA_CENARIOS[0], {
  id: 'veneza',
  nome: 'Baile de Máscaras',
  lugar: 'Palazzo no Grande Canal, Veneza',
  hora: 'noite de carnaval',
  resumo: 'Loggia gótica, quarteto de cordas, lustre de Murano sobre a pista, banca de máscaras e gôndolas atracadas. Quase ninguém mostra o rosto.',
  sniper: { pos: [-4, 15.5, 44], desc: 'campanário de San Vidal, do outro lado do canal' },
  niveis: [{ nome: 'terraço do palazzo', y: 0, x0: -14.5, x1: 14.5, z0: -10, z1: 13.4 }],
  convidados: 28,
  inicio: [1.5, 7.5, 0],
  // cores de luz e neblina em valores lineares (o motor não converte): lua azulada por trás do palazzo (a fachada fica na sombra), sombra quase preta, poças quentes dos lampiões
  ambiente: {
    ceu: ['#070b1e', '#16224a', '#34305a', '#7a4a52'], neblina: [0x0a0a1e, 50, 175], hemi: [0x203083, 0x050302, 0.45],
    sol: [0x6783ff, 0.6, -14, 20, -24], preenche: [0xff6720, 0.18], exposicao: 1.0, bloom: 0.75,
  },
  // o que os convidados fazem parados em cada tipo de vaga (anims do jogo: 22 mãos para trás, 23 braços cruzados, 24 esfregando as mãos, 25 reverência)
  rotinas: { view: [22, 22, 23, 0] },
  guardaRoupa: {
    ternos: [[0x1b1b1f, 'casaca preta'], [0x5b2232, 'casaca bordô'], [0x1f2a44, 'casaca azul-noite'], [0xece6da, 'casaca marfim'], [0x2f4a3a, 'casaca verde-garrafa'], [0x4a3a6a, 'casaca violeta']],
    vestidos: [[0x8a1020, 'vestido carmim'], [0xd9b77a, 'vestido dourado'], [0x1b1b22, 'vestido preto'], [0x2e5fa8, 'vestido azul-real'], [0x6b3f8c, 'vestido púrpura'], [0xf1ece2, 'vestido de cetim branco'], [0x1f8a78, 'vestido verde-laguna']],
    longo: 0.85, tacas: ['coupe', 'wine', 'coupe'], drinks: [0xff7a2a, 0xf2c14e, 0xffd9a0, 0xb3122e],
    extra(o, r) {
      const mc = [0xd9a441, 0xc9ced6, 0xf1ece2, 0x16161a, 0x8a1020][Math.floor(r() * 5)];
      if (!o.dress) o.tails = true;
      if (r() < 0.82) { o.mask = r() < 0.2 ? 'domino' : 'venetian'; o.maskColor = mc; o.maskFeather = [0xf6f3ec, 0x16161a, 0x8a1020, 0xd9a441][Math.floor(r() * 4)]; o.name += mc === 0xd9a441 ? ', máscara dourada' : mc === 0xc9ced6 ? ', máscara prateada' : mc === 0x16161a ? ', máscara negra' : mc === 0x8a1020 ? ', máscara vermelha' : ', máscara branca'; }
      if (!o.dress && r() < 0.3) { o.hat = 'tricorn'; o.hatColor = 0x16161a; o.name += ', tricórnio'; }
      if (r() < 0.18) { o.cape = [0x16161a, 0x5b2232, 0x1f2a44][Math.floor(r() * 3)]; o.name += ', capa'; }
      if (o.dress && r() < 0.25) { o.propL = 'fan'; o.propColor = [0x16161a, 0xd9a441, 0x8a1020][Math.floor(r() * 3)]; o.clutch = false; o.name += ', leque'; }
      // figurantes da casa: gondoleiros e garçons de libré (qualquer convidado pode ser sorteado, o agente também)
      if (!o.dress) { const f = r(); if (f < 0.07) { Object.assign(o, { tails: false, tee: true, main: 0xf6f3ec, pants: 0x16161a, shirt: 0xf6f3ec, tie: 0xf6f3ec, bow: false, pocket: 0, stripes: f < 0.035 ? 0x1f2a6a : 0x8a1020, hat: 'boater', hatColor: 0xe9d79a, hatBand: 0xc8322f, scarf: 0xc8322f, cape: 0 }); o.name = 'gondoleiro de camisa listrada' + (o.stripes === 0x8a1020 ? ' de vermelho' : ' de azul') + (o.mask ? ', de máscara' : '') + (o.beard ? ', de barba' : ''); } else if (f < 0.13) { Object.assign(o, { tails: true, main: 0x5b2232, pants: 0x16161a, shirt: 0xf6f3ec, tie: 0xd9a441, bow: true, pocket: 0, gloves: 0xf6f3ec, prop: 'tray', trayUp: true, glass: false, hat: false, cape: 0 }); o.name = 'garçom de libré bordô e bandeja' + (o.mask ? ', de máscara' : '') + (o.beard ? ', de barba' : ''); } }
    },
  },
  elenco: [
    { x: 4.6, z: -8.6, rot: 0.15, anim: 7, fala: 'Em Veneza, quem mostra o rosto já perdeu.', outfit: { dress: true, gown: true, satin: true, main: 0x8a1020, skin: 0, hair: 0x1a1411, hairStyle: 'bun', necklace: true, earring: true, accent: 0xd9a441, hat: 'tiara', mask: 'venetian', maskColor: 0xd9a441, maskFeather: 0x16161a, propL: 'fan', propColor: 0x16161a, name: 'Contessa Ludovica, de vestido carmim e leque negro' } },
    { x: -1.3, z: -3.9, rot: 0.6, anim: 0, fala: 'Não há cura para a curiosidade.', outfit: { dress: false, tails: true, main: 0x16161a, pants: 0x16161a, shirt: 0x2a2a30, tie: 0x16161a, skin: 1, hair: 0x1a1411, mask: 'plague', hat: 'top', hatColor: 0x16161a, hatBand: 0x16161a, cape: 0x16161a, gloves: 0x16161a, prop: 'cane', name: 'Dottore della Peste, de bico branco e capa preta' } },
    { x: 11.6, z: 11.4, rot: -1.4, anim: 19, y: 0.05, fala: 'Gôndola não tem pressa, signore.', outfit: { dress: false, tee: true, main: 0xf6f3ec, pants: 0x16161a, shirt: 0xf6f3ec, tie: 0x8b1e2d, skin: 2, hair: 0x3b2a1e, stripes: 0x1f2a6a, hat: 'boater', hatBand: 0xc8322f, scarf: 0xc8322f, prop: 'oar', name: 'gondoleiro Beppe, de camisa listrada e chapéu de palha' } },
    { x: -10.9, z: 2.7, rot: 0.9, anim: 13, y: 0.3, fala: 'Vivaldi, de novo? Sempre Vivaldi.', outfit: { dress: true, gown: true, satin: true, main: 0x1f8a78, skin: 1, hair: 0x8a3a22, hairStyle: 'long', earring: true, mask: 'domino', maskColor: 0x16161a, prop: 'violin', name: 'violinista Chiara, de vestido verde-laguna' } },
    { x: -9.2, z: 3.5, rot: -2.3, anim: 14, y: 0.3, fala: 'Mais piano, mais piano!', outfit: { dress: false, tails: true, main: 0x16161a, pants: 0x16161a, shirt: 0xf6f3ec, tie: 0xf6f3ec, bow: true, skin: 0, hair: 0xa9a9a9, hairStyle: 'quiff', glasses: 'monocle', prop: 'baton', name: 'maestro Arrigo, de fraque e monóculo' } },
    { x: -12.6, z: -3.6, rot: 1.57, anim: 10, fala: 'Spritz com Aperol ou com Select?', outfit: { dress: false, vestOnly: true, main: 0x6b1e2a, pants: 0x16161a, shirt: 0xf6f3ec, tie: 0x16161a, bow: true, skin: 3, hair: 0x1a1411, hairStyle: 'short', beard: true, stripes: 0xd9a441, prop: 'shaker', name: 'barman Toni, de colete listrado' } },
    { x: 6.0, z: 3.6, rot: 2.2, anim: 3, fala: 'Ninguém dança como o Arlequim!', outfit: { dress: false, zipJacket: true, harlequin: true, main: 0xc8322f, pants: 0x2e5fa8, shirt: 0xe9c33b, tie: 0x2c7a4b, skin: 2, hair: 0x1a1411, mask: 'domino', maskColor: 0x16161a, hat: 'tricorn', hatColor: 0x2c7a4b, stripes: 0xe9c33b, name: 'Arlequim, de remendos coloridos' } },
    { x: 12.4, z: -1.8, rot: -2.4, anim: 18, fala: 'Um sorriso, signora! Ah, a máscara.', outfit: { dress: false, vestOnly: true, main: 0x8a7a5a, pants: 0x3a3a30, shirt: 0xf0ead8, tie: 0x5a4a30, skin: 4, hair: 0x1a1411, hairStyle: 'short', glasses: 'round', hat: 'beret', hatColor: 0x2a2a30, prop: 'camera', name: 'fotógrafo da revista, de colete cáqui e boina' } },
  ],
  missoes: [
    { k: 'poco', label: 'Deixar o bilhete no poço', where: 'poço de pedra, no centro', s: [0.0, -0.6], l: [0.0, -2.0] },
    { k: 'torre', label: 'Trocar a taça do topo da torre de champanhe', where: 'bufê, na frente', s: [-2.3, 4.4], l: [-2.3, 5.4] },
    { k: 'mascara', label: 'Trocar a máscara dourada da banca', where: 'banca de máscaras, à direita', s: [11.5, -2.9], l: [11.5, -4.3] },
    { k: 'gondola', label: 'Esconder o mapa na gôndola', where: 'píer das gôndolas', s: [8.0, 11.0], l: [9.6, 11.0] },
    { k: 'leao', label: 'Fotografar o leão alado', where: 'coluna na beira do canal', s: [-2.95, 8.6], l: [-4.0, 8.75] },
    { k: 'lustre', label: 'Afrouxar o lustre de Murano', where: 'pista de dança, pilar do arco', s: [1.7, 1.2], l: [1.0, 1.2] },
    { k: 'partitura', label: 'Trocar a partitura do quarteto', where: 'palco do quarteto', s: [-7.1, 2.4], l: [-8.6, 2.4] },
    { k: 'aperol', label: 'Marcar a garrafa de Aperol', where: 'bacaro, balcão', s: [-10.2, -1.2], l: [-11.2, -2.2] },
    { k: 'relogio', label: 'Adiantar o relógio da loggia', where: 'loggia, à direita', s: [9.4, -8.2], l: [9.4, -9.4] },
  ],
  build(K) {
    const T = K.T, M = K.M, R = K.r;
    // ------------------------------------------------------------ materiais e texturas
    const marbleW = K.mat(0xeee8dc, { roughness: 0.35, metalness: 0.02 }), marbleR = K.mat(0xc98f86, { roughness: 0.4 }), istria = K.mat(0xe3dccb, { roughness: 0.7 });
    const plaster = K.mat(0xd29a72, { roughness: 0.9 }), plasterDark = K.mat(0xa86a48, { roughness: 0.9 });
    const gilt = K.metal(0xd4a34a, 0.25), velvet = K.mat(0x6b1020, { roughness: 0.9 }), oakDark = K.mat(0x3a2414, { roughness: 0.6 });
    const floorTex = K.canvasTex(1024, 1024, (g, w, h) => {
      const n = 8, s = w / n;
      for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) {
        const pink = (i + j) % 2; const v = 230 + (R() * 14 - 7);
        g.fillStyle = pink ? `rgb(${v - 60},${v - 130},${v - 128})` : `rgb(${v - 12},${v - 20},${v - 34})`; g.fillRect(i * s, j * s, s, s);
        for (let k = 0; k < 18; k++) { g.strokeStyle = pink ? 'rgba(120,50,50,.12)' : 'rgba(140,130,120,.13)'; g.lineWidth = 1 + R() * 1.5; g.beginPath(); const x = i * s + R() * s, y = j * s + R() * s; g.moveTo(x, y); g.bezierCurveTo(x + R() * 60 - 30, y + R() * 60 - 30, x + R() * 80 - 40, y + R() * 80 - 40, x + R() * 120 - 60, y + R() * 120 - 60); g.stroke(); }
      }
      g.strokeStyle = 'rgba(90,70,60,.5)'; g.lineWidth = 2; for (let k = 0; k <= n; k++) { g.beginPath(); g.moveTo(k * s, 0); g.lineTo(k * s, h); g.stroke(); g.beginPath(); g.moveTo(0, k * s); g.lineTo(w, k * s); g.stroke(); }
      K.grain(g, w, h, 10);
    }, [4, 3.2]);
    floorTex.rotation = Math.PI / 4; floorTex.center.set(0.5, 0.5);
    K.floor(-14.5, -10, 14.5, 9.8, floorTex, { m: { relief: 0.35, roughness: 0.32, metalness: 0.05, envMapIntensity: 0.6 } });
    // borda de pedra da Ístria ao redor do piso
    K.add(MIRA_BEVELED_PANEL(T,29.4,.060,.50,.015),istria,0,.029,9.6,{cast:false})
      .name='Soleira de pedra chanfrada junto ao canal';

    const stoneMolding = K.mat(0xdcd1b9, { roughness: 0.72 });
    const roofShadow = K.mat(0x784537, { roughness: 0.89 });
    const archMolding = (half, stem, rise, width, depth) => {
      const outer = half + width, sh = new T.Shape();
      sh.moveTo(-outer, 0); sh.lineTo(-outer, stem);
      sh.quadraticCurveTo(-outer, stem + rise * 0.70, 0, stem + rise + width);
      sh.quadraticCurveTo(outer, stem + rise * 0.70, outer, stem); sh.lineTo(outer, 0);
      sh.lineTo(half, 0); sh.lineTo(half, stem);
      sh.quadraticCurveTo(half, stem + rise * 0.70, 0, stem + rise);
      sh.quadraticCurveTo(-half, stem + rise * 0.70, -half, stem); sh.lineTo(-half, 0);
      sh.closePath();
      return new T.ExtrudeGeometry(sh, { depth, bevelEnabled: false, curveSegments: 6 });
    };
    const palace = K.group();
    palace.name = 'Palazzo e loggia';

    // ------------------------------------------------------------ canal, água, fondamenta do outro lado
    const waterTex = K.canvasTex(512, 512, (g, w, h) => {
      g.fillStyle = '#0d2a33'; g.fillRect(0, 0, w, h);
      for (let k = 0; k < 900; k++) { const x = R() * w, y = R() * h, l = 6 + R() * 26; g.strokeStyle = `rgba(${120 + R() * 80},${170 + R() * 60},${170 + R() * 50},${0.05 + R() * 0.12})`; g.lineWidth = 1 + R() * 1.6; g.beginPath(); g.moveTo(x, y); g.quadraticCurveTo(x + l / 2, y - 2, x + l, y); g.stroke(); }
    }, [14, 8]);
    const lagoon = K.group();
    lagoon.name = 'Água e margem do canal';
    const waterRelief = MIRA_SURFACE_NORMAL(T, waterTex);
    const wave = new T.Vector2(0.21, 0.42);
    const waterMat = new T.MeshStandardMaterial({
      color: 0x2b6269, map: waterTex, normalMap: waterRelief, normalScale: wave,
      roughness: 0.16, metalness: 0.33, envMapIntensity: 1.1, emissive: 0x08242a, emissiveIntensity: 0.6
    });
    K.add(new T.PlaneGeometry(220, 80).rotateX(-Math.PI / 2), waterMat, 0, -0.65, 49.8, { parent: lagoon, cast: false });
    K.tick((dt, t) => {
      waterTex.offset.set(Math.sin(t * 0.07) * 0.05, t * 0.01);
      waterRelief.offset.set(Math.sin(t * 0.13) * 0.08 + t * 0.003, -t * 0.007);
    });
    // reflexos de luz na água (manchas aditivas)
    for (let k = 0; k < 14; k++) K.pool(-14 + k * 2.2 + R(), 13 + R() * 14, 0.6 + R() * 1.2, 0xffa850, 0.22, -0.62);
    // Muro com cantaria acima da faixa escurecida pela água.
    // As fiadas salientes deixam a linha úmida e o capeamento visíveis desde o canal.
    const coping=K.mat(0xd1bda2,{roughness:.86});
    const wetStone=K.vcol({roughness:.91});
    K.add(MIRA_BEVELED_PANEL(T,60,.90,.455,.024),K.mat(0x7c7568,{roughness:.95}),
      0,-.2,10.027,{parent:lagoon,cast:false}).name='Corpo contínuo do muro da margem';
    const courses=[];
    for(let row=0;row<3;row++) {
      const y=[-.515,-.199,.096][row],height=[.247,.361,.212][row];
      for(let i=0;i<59;i++){
        const center=-29.44+i*1.014+(row%2?.356:0);
        if(center>29.65)continue;
        const width=Math.min(.995,2*(29.99-Math.abs(center)));
        const c=row===0?(i%3?0x696d58:0x60624e):(i%3?0xb7aa90:0xc3b79f);
        courses.push([MIRA_BEVELED_PANEL(T,width,height,.075,.010)
          .translate(center,y,10.273+(i%3)*.002),c]);
      }
    }
    K.merge(courses,wetStone,{parent:lagoon,cast:false}).name='Três fiadas de cantaria com faixa úmida';
    K.add(MIRA_BEVELED_PANEL(T,59.8,.074,.215,.015),coping,0,.195,10.20,{parent:lagoon,cast:false})
      .name='Borda boleada do capeamento do canal';
    // margem oposta: palazzi com janelas acesas, longe o bastante para não tapar a câmera isométrica
    const palTex = (base, seed) => K.canvasTex(256, 512, (g, w, h) => {
      g.fillStyle = base; g.fillRect(0, 0, w, h);
      for (let f = 0; f < 4; f++) for (let b = 0; b < 4; b++) {
        const x = 18 + b * 58, y = 40 + f * 115, lit = R() < 0.6; g.fillStyle = lit ? '#ffc070' : '#1c1a22';
        g.beginPath(); g.moveTo(x, y + 60); g.lineTo(x, y + 22); g.quadraticCurveTo(x, y, x + 18, y - 8); g.quadraticCurveTo(x + 36, y, x + 36, y + 22); g.lineTo(x + 36, y + 60); g.fill();
        g.fillStyle = 'rgba(240,230,210,.8)'; g.fillRect(x - 4, y + 60, 44, 5);
      }
      g.fillStyle = 'rgba(0,0,0,.25)'; g.fillRect(0, h - 40, w, 40);
    });
    const opp = [['#c98a6a', 13], ['#e0c49a', 16], ['#a85a4a', 12], ['#d9b48a', 15], ['#b87a5a', 14], ['#e8d2b0', 13], ['#9a6a5a', 17], ['#cf9a7a', 12], ['#dcb890', 15]];
    const farPalaces = K.group();
    farPalaces.name = 'Palazzi da margem oposta';
    let ox = -46;
    opp.forEach(([c, top], k) => {
      const w = 9 + R() * 3, tex = palTex(c, k), x = ox + w / 2;
      const facade = K.texMat(tex, { relief: 0.15, emissiveMap: K.luzesDe(tex), emissive: 0xffffff,
        emissiveIntensity: 0.74, roughness: 0.9 });
      K.add(new T.BoxGeometry(w, top, 9), facade, x, top / 2 - 0.6, 50, { parent: farPalaces, cast: false });
      const eave = K.mat(k % 2 ? 0x995744 : 0x80483b, { roughness: 0.83 });
      K.box(w + 0.4, 0.22, 9.4, eave, x, top - 0.49, 50, { parent: farPalaces, cast: false });
      const roof = new T.CylinderGeometry(0.01, 1, 1.7 + (k % 3) * 0.35, 4).rotateY(Math.PI / 4);
      roof.scale((w + 0.65) / Math.sqrt(2), 1, 9.55 / Math.sqrt(2));
      K.add(roof, eave, x, top + 0.47, 50, { parent: farPalaces, cast: false });
      const frameGeo = archMolding(w * 0.0703, top * 0.0742, top * 0.061, 0.10, 0.061);
      const frames = [];
      for (let f = 0; f < 4; f++) {
        const y = top - 0.6 - (100 + f * 115) * top / 512;
        for (let bay = 0; bay < 4; bay++) frames.push([ox + (46 + bay * 58) / 256 * w, y, 45.47, Math.PI]);
        K.box(w + 0.13, 0.10, 0.12, roofShadow, x, y - 0.14, 45.45, { parent: farPalaces, cast: false });
      }
      K.inst(frameGeo, stoneMolding, frames, { parent: farPalaces, cast: false });
      for (const offset of [-0.46, 0.46]) K.box(0.18, 1.02, 0.18, roofShadow, x + w * offset,
        top + 0.33, 48.8, { parent: farPalaces, cast: false });
      ox += w + 0.3;
    });
    // Campanário com arcos do sino, platibanda e pináculo de cobre.
    { const g = K.group(-4, -0.6, 47);
      g.name = 'Campanário no canal';
      const brick = K.mat(0x98503b, { roughness: 0.91 });
      const copper = K.mat(0x42675c, { roughness: 0.62, metalness: 0.44 });
      const gap = K.mat(0x211927, { roughness: 0.95 });
      K.box(4.2, 16, 4.2, brick, 0, 8, 0, { parent: g, cast: false });
      for (const y of [1.16, 4.43, 8.0, 12.1, 15.88]) K.box(4.29, 0.124, 4.29, roofShadow, 0, y, 0, { parent: g, cast: false });
      for (let side = 0; side < 4; side++) {
        const face = K.group(0, 0, 0, side * Math.PI / 2, g);
        for (const x of [-1.78,1.78]) K.box(0.20, 14.5, 0.071, brick, x, 7.85, 2.104, { parent: face, cast: false });
        K.box(3.92, 2.58, 0.13, gap, 0, 17.57, 2.12, { parent: face, cast: false });
        const window = archMolding(0.395, 1.24, 0.49, 0.12, 0.12);
        for (const x of [-1.31,0,1.31]) K.add(window, stoneMolding, x, 16.51, 2.19, { parent: face, cast: false });
      }
      K.box(4.67, 0.25, 4.67, istria, 0, 16.26, 0, { parent: g, cast: false });
      K.box(4.84, 0.24, 4.84, istria, 0, 18.97, 0, { parent: g, cast: false });
      K.box(3.95, 0.29, 3.95, copper, 0, 19.15, 0, { parent: g, cast: false });
      K.cone(3.1, 5, copper, 0, 21.63, 0, { parent: g, cast: false }, 4).rotation.y = Math.PI / 4;
      K.sphere(0.257, gilt, 0, 24.22, 0, { parent: g, cast: false }, 10, 6);
      K.cyl(0.026, 0.026, 0.73, gilt, 0, 24.52, 0, { parent: g, cast: false }, 7);
      K.halo(-4, 16.4, 44.8, 0.4, 0xff4134, 1.2);
    }
    // palazzi vizinhos nas laterais (fecham o diorama)
    const sideTex = (c) => palTex(c, 0);
    // perto da festa só construções baixas (a câmera gira e não pode ser tapada); os palazzi altos ficam mais longe
    [[-1, 0x9a5a4a, '#b87a5a', 13], [1, 0x8a5a3a, '#d9b48a', 11]].forEach(([sd, roof, c, hgt]) => {
      const t=sideTex(c),fm=K.texMat(t,{relief:.20,emissiveMap:K.luzesDe(t),
        emissive:0xffffff,emissiveIntensity:.8,roughness:.90});
      const neighbor=K.group(sd*32,0,-2);
      neighbor.name=sd<0?'Palazzo vizinho poente':'Palazzo vizinho nascente';
      K.add(new T.BoxGeometry(12,hgt,24,2,4,4),fm,0,hgt/2-.6,0,{parent:neighbor,cast:false})
        .name='Fachadas texturizadas com reboco e alvenaria';
      const eave=K.mat(roof,{roughness:.87});
      for(const [y,w,h,d] of [[hgt-.559,12.08,.12,24.08],[hgt-.446,12.25,.125,24.25],
        [hgt-.315,12.43,.151,24.43]]){
        K.add(MIRA_BEVELED_PANEL(T,w,h,d,.024),eave,0,y,0,{parent:neighbor,cast:false})
          .name='Cornija em três níveis';
      }
      const stone=K.vcol({roughness:.84});
      const facade=K.group(-sd*6.00,0,0,-sd*Math.PI/2,neighbor);
      facade.name='Fachada lateral voltada para a festa';
      const trim=[],windows=[];
      const ogive=archMolding(24*18/256,hgt*.075,hgt*.061,.10,.084);
      for(let f=0;f<4;f++){
        const y=hgt-.6-(100+f*115)*hgt/512;
        for(let bay=0;bay<4;bay++)windows.push([-12+(36+bay*58)*24/256,y,.001]);
        trim.push([MIRA_BEVELED_PANEL(T,24.06,.081,.143,.013)
          .translate(0,y-.162,.033),0xb68c6c]);
      }
      for(const x of [-11.83,11.83]){
        for(let row=0;row<15;row++){
          const y=-.58+(row+.5)*(hgt-.05)/15;
          trim.push([MIRA_BEVELED_PANEL(T,row%2?.34:.49,(hgt-.15)/15,.144,.012)
            .translate(x,y,.042),row%2?0xc8a787:0xb8916f]);
        }
      }
      K.inst(ogive,stoneMolding,windows,{parent:facade,cast:false}).name='Dezesseis molduras de janela ogival';
      K.merge(trim,stone,{parent:facade,cast:false}).name='Soleiras e cunhais alternados';
      // casa de barcos baixa com telhado de telha, colada no terraço
      const bt = K.canvasTex(256, 64, (g, w, h) => { g.fillStyle = c; g.fillRect(0, 0, w, h); for (let k = 0; k < 4; k++) { g.fillStyle = '#2a1e18'; g.beginPath(); g.moveTo(14 + k * 62, h); g.lineTo(14 + k * 62, 26); g.quadraticCurveTo(14 + k * 62, 8, 34 + k * 62, 8); g.quadraticCurveTo(54 + k * 62, 8, 54 + k * 62, 26); g.lineTo(54 + k * 62, h); g.fill(); } });
      const sideHouse = K.group(sd * 20.2,0,-1);
      sideHouse.name = 'Casa de barcos';
      const wall = K.texMat(bt,{relief:0.22,roughness:0.88});
      const oldRoof = K.mat(roof,{roughness:0.84});
      K.add(new T.BoxGeometry(10,3,20),[wall,wall,oldRoof,oldRoof,wall,wall],0,0.9,0,{parent:sideHouse,cast:false});
      const roofG = new T.CylinderGeometry(0.01,6,1.6,4,1).rotateY(Math.PI/4);
      roofG.scale(1.22,1,2.43);
      const terra = K.mat(0xa4563b,{roughness:0.82});
      K.add(roofG,terra,0,3.2,0,{parent:sideHouse,cast:false});
      K.box(10.3,0.116,20.4,roofShadow,0,2.532,0,{parent:sideHouse,cast:false});
      const arch = archMolding(1.56, 1.779, 0.841, 0.134, 0.077);
      const gateZ = Array.from({ length: 4 }, (_, i) => -sd * (10 - (34 + i * 62) * 20 / 256));
      for (const z of gateZ) {
        K.add(arch,stoneMolding,-sd*4.998,-0.59,z,{parent:sideHouse,cast:false,ry:-sd*Math.PI/2});
        K.box(0.09,0.112,3.39,stoneMolding,-sd*5.036,-0.565,z,{parent:sideHouse,cast:false});
      }
      for (let k=0;k<4;k++) {
        const x=-sd*(3.2-k*2.2), z=(k%2)*4;
        K.cyl(0.14,0.19,0.72,terra,x,3.44,z,{parent:sideHouse,cast:false},8);
        K.cyl(0.19,0.17,0.10,roofShadow,x,3.82,z,{parent:sideHouse,cast:false},8);
      }
      // O piso da casa de barcos termina no muro do canal.
      K.add(new T.PlaneGeometry(10, 22.25).rotateX(-Math.PI / 2), K.mat(0x7a6a5a, { roughness: 0.95 }), sd * 20.2, -0.58, -0.875, { cast: false });
    });
    // Paline com pintura helicoidal e argolas de amarração.
    const palinaTexture = color => K.canvasTex(64, 128, (ctx, w, h) => {
      ctx.fillStyle = '#ece5d7';
      ctx.fillRect(0, 0, w, h);
      ctx.fillStyle = color;
      const turn = h / 3;
      for (let k = -1; k <= 3; k++) {
        const y = k * turn;
        ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(w, y + turn);
        ctx.lineTo(w, y + turn * 1.51); ctx.lineTo(0, y + turn * 0.51); ctx.fill();
      }
      ctx.fillStyle = 'rgba(63,45,32,.33)';
      ctx.fillRect(0, h - 8, w, 8);
    });
    const palinaMats = ['#253f7c', '#a52830'].map(color => K.texMat(palinaTexture(color), { roughness: 0.79 }));
    const palinaCap = new T.LatheGeometry([[0, 0], [0.13, 0], [0.14, 0.03], [0.13, 0.095], [0.084, 0.16], [0, 0.18]].map(([r, y]) => new T.Vector2(r, y)), 12);
    const tieRing = new T.TorusGeometry(0.093, 0.023, 5, 10);
    const palina = (x, z, mat) => {
      const g = K.group(x, -0.65, z);
      g.name = 'Palina de amarração';
      K.cyl(0.097, 0.127, 3, mat, 0, 1.5, 0, { parent: g }, 12);
      K.add(palinaCap, gilt, 0, 2.97, 0, { parent: g });
      K.cyl(0.112, 0.118, 0.13, K.iron, 0, 0.91, 0, { parent: g }, 10);
      K.add(tieRing, K.iron, 0, 0.9, -0.134, { parent: g });
    };
    [[-12, 12.5], [-11.2, 12.9], [3.2, 12.6], [13.5, 12.8], [14.3, 12.4]].forEach(([x, z], k) => palina(x, z, palinaMats[k % 2]));

    // Píer com tábuas independentes, travessas e cabeças dos pregos.
    const pier = K.group(7, -0.02, 10);
    pier.name = 'Píer das gôndolas';
    const plank = K.mat(0x735137, { roughness: 0.86 }), plankDark = K.mat(0x61452f, { roughness: 0.92 });
    const pierPlank = MIRA_BEVELED_PANEL(T, 3.08, 0.073, 0.36, 0.015);
    const nail = new T.CylinderGeometry(0.027, 0.029, 0.009, 5);
    for (let k = 0; k < 9; k++) {
      const z = k * 0.4;
      K.add(pierPlank, k % 3 ? plank : plankDark, 0, 0, z, { parent: pier, cast: false });
      for (const x of [-1.36, 1.36]) K.add(nail, K.iron, x, 0.042, z + 0.085, { parent: pier, cast: false });
    }
    for (const x of [-1.4, 1.4]) {
      K.box(0.16, 0.17, 3.65, oakDark, x, -0.11, 1.58, { parent: pier, cast: false });
      for (const z of [0.4, 3.2]) K.cyl(0.11, 0.15, 1.3, oakDark, x, -0.28, z, { parent: pier }, 8);
    }
    K.col(-14.5, 9.8, 5.45, 13.4); K.col(8.55, 9.8, 14.5, 13.4);

    // Seções do casco da popa à proa. O eixo deslocado ao longo do casco dá a curva assimétrica da gôndola.
    const stations = [
      [-5.49, 0.62, 0.024, 0.12, -0.035], [-4.82, 0.57, 0.23, 0.20, -0.045],
      [-3.95, 0.53, 0.41, 0.32, -0.035], [-2.74, 0.52, 0.63, 0.39, 0.018],
      [-1.35, 0.51, 0.67, 0.43, 0.063], [0, 0.51, 0.68, 0.46, 0.079],
      [1.35, 0.54, 0.63, 0.44, 0.056], [2.65, 0.60, 0.53, 0.38, 0.019],
      [3.8, 0.69, 0.35, 0.29, -0.05], [4.72, 0.81, 0.18, 0.19, -0.095],
      [5.29, 0.94, 0.023, 0.09, -0.073],
    ];
    const gondolaHull = (inside = false) => {
      const sides = 10, vertices = [], indices = [];
      stations.forEach(([x, y, w, depth, z], row) => {
        for (let i = 0; i <= sides; i++) {
          const angle = i * Math.PI / sides;
          vertices.push(x, y - Math.sin(angle) * (depth - (inside ? 0.036 : 0)),
            z + Math.cos(angle) * (inside ? w * 0.965 : w));
          if (row && i) {
            const a = (row - 1) * (sides + 1) + i - 1, b = a + 1, c = a + sides + 1, d = c + 1;
            indices.push(...(inside ? [a, c, b, b, c, d] : [a, b, c, b, d, c]));
          }
        }
      });
      const geometry = new T.BufferGeometry();
      geometry.setAttribute('position', new T.Float32BufferAttribute(vertices, 3));
      geometry.setIndex(indices);
      geometry.computeVertexNormals();
      return geometry;
    };
    const lacquer = K.mat(0x0e141c, { roughness: 0.31, metalness: 0.43 });
    const gunwale = K.mat(0x252830, { roughness: 0.34, metalness: 0.2 });
    const floorboard = K.mat(0x8d573b, { roughness: 0.77 });
    const hull = gondolaHull(), liner = gondolaHull(true);
    const rails = [-1, 1].map(side => new T.TubeGeometry(new T.CatmullRomCurve3(
      stations.map(([x, y, w, , z]) => new T.Vector3(x, y, z + side * w))), 24, 0.043, 5, false));
    const prowOutline = new T.Shape();
    prowOutline.moveTo(-0.34, -0.24); prowOutline.quadraticCurveTo(-0.06, -0.2, -0.045, 0.1);
    prowOutline.quadraticCurveTo(-0.06, 0.33, -0.26, 0.43); prowOutline.lineTo(-0.57, 0.49);
    prowOutline.quadraticCurveTo(-0.29, 0.61, -0.08, 0.51);
    prowOutline.quadraticCurveTo(0.2, 0.39, 0.104, 0.08);
    prowOutline.quadraticCurveTo(0.05, -0.19, -0.22, -0.28); prowOutline.closePath();
    const ferro = new T.ExtrudeGeometry(prowOutline, { depth: 0.065, bevelEnabled: false, curveSegments: 6 }).translate(0, 0, -0.0325);
    const gondola = (x, z, ry, lanternC) => {
      const g = K.group(x, -0.55, z, ry);
      g.name = 'Gôndola atracada';
      K.add(hull, lacquer, 0, 0, 0, { parent: g }).name = 'Casco assimétrico';
      K.add(liner, oakDark, 0, 0, 0, { parent: g, cast: false });
      for (const rail of rails) K.add(rail, gunwale, 0, 0, 0, { parent: g, cast: false });
      for (let i = 0; i < 11; i++) {
        const xx = -3.7 + i * 0.69, width = 0.97 - Math.abs(xx) * 0.123;
        K.box(0.655, 0.043, width, i % 3 ? floorboard : oakDark, xx, 0.32 + Math.abs(xx) * 0.028, 0.04, { parent: g });
      }
      K.add(K.rbox(1.2, 0.27, 0.81, 0.065), velvet, -0.8, 0.58, 0, { parent: g });
      const backrest = K.add(K.rbox(0.2, 0.52, 0.83, 0.058), velvet, -1.41, 0.73, 0, { parent: g });
      backrest.rotation.z = 0.14;
      for (const side of [-1, 1]) {
        const arm = K.add(tieRing, gilt, -0.83, 0.79, side * 0.42, { parent: g, cast: false });
        arm.scale.setScalar(1.29);
        K.box(0.84, 0.052, 0.064, gunwale, -0.91, 0.71, side * 0.445, { parent: g });
      }
      const fe = K.group(5.1, 0.97, -0.07, 0, g);
      K.add(ferro, K.silver, 0, 0, 0, { parent: fe });
      for (let k = 0; k < 6; k++) K.box(0.22 + k * 0.020, 0.032, 0.067, K.silver, -0.105, 0.27 - k * 0.076, 0, { parent: fe });
      K.box(0.28, 0.20, 0.29, oakDark, 3, 0.58, 0.25, { parent: g });
      const lantern = K.group(1.5, 1, 0.5, 0, g);
      lantern.name = 'Lanterna da missão';
      const lan = K.add(K.rbox(0.168, 0.23, 0.168, 0.024), K.glow(lanternC, 2), 0, 0, 0, { parent: lantern, cast: false });
      for (const xx of [-0.074, 0.074]) for (const zz of [-0.074, 0.074])
        K.box(0.018, 0.24, 0.018, K.iron, xx, 0, zz, { parent: lantern, cast: false });
      K.cyl(0.061, 0.143, 0.08, K.iron, 0, 0.146, 0, { parent: lantern }, 4).rotation.y = Math.PI / 4;
      K.box(0.184, 0.032, 0.184, K.iron, 0, -0.122, 0, { parent: lantern, cast: false });
      K.cyl(0.023, 0.031, 0.39, K.iron, 0, -0.311, 0, { parent: lantern }, 6);
      return { g, lan };
    };
    const gMain = gondola(13.95, 11.0, Math.PI, 0xffb050);
    // A proa fica junto à borda do píer, com a lanterna acima do ponto da missão.
    gMain.lan.parent.position.set(4.05, 1.1, -0.08);
    gMain.g.name = 'Gôndola da missão';
    gondola(-8.5, 12.0, 0.08, 0xffb050);
    const gonLight = K.plight(9.9, 0.6, 11.08, 0xffb050, 0.8, 4);
    K.tick((dt, t) => {
      gMain.g.position.y = -0.55 + Math.sin(t * 1.1) * 0.03;
      gMain.g.rotation.set(0, Math.PI, Math.sin(t * 0.8) * 0.015, 'YXZ');
    });
    K.tell('gondola', (live) => { gMain.lan.material = K.glow(0x40ff80, 2.2); gonLight.color.set(0x40ff80); if (live) K.anim(1.2, (e) => { gonLight.intensity = 0.8 + Math.sin(e * 30) * 0.6; }); }, () => { gMain.lan.material = K.glow(0xffb050, 2); gonLight.color.set(0xffb050); gonLight.intensity = 0.8; });

    // ------------------------------------------------------------ palazzo: fachada gótica + loggia em arcos
    const facTex = K.canvasTex(1024, 512, (g, w, h) => {
      g.fillStyle = '#c48a66'; g.fillRect(0, 0, w, h);
      for (let k = 0; k < 3000; k++) { g.fillStyle = `rgba(${150 + R() * 60},${90 + R() * 40},${60 + R() * 30},${R() * 0.08})`; g.fillRect(R() * w, R() * h, 2 + R() * 8, 2 + R() * 8); }
      // janelas góticas em trifora no piano nobile
      const win = (x, y, ww, hh, lit) => { g.fillStyle = '#efe6d4'; g.fillRect(x - 6, y - 6, ww + 12, hh + 12); g.fillStyle = lit ? '#ffcf86' : '#24202a'; g.beginPath(); g.moveTo(x, y + hh); g.lineTo(x, y + hh * 0.35); g.quadraticCurveTo(x, y + hh * 0.1, x + ww / 2, y); g.quadraticCurveTo(x + ww, y + hh * 0.1, x + ww, y + hh * 0.35); g.lineTo(x + ww, y + hh); g.fill(); g.strokeStyle = '#efe6d4'; g.lineWidth = 3; g.beginPath(); g.moveTo(x + ww / 2, y + 8); g.lineTo(x + ww / 2, y + hh); g.stroke(); };
      for (let k = 0; k < 9; k++) win(40 + k * 108, 70, 52, 120, R() < 0.75);
      for (let k = 0; k < 9; k++) win(52 + k * 108, 300, 30, 80, R() < 0.5);
      g.fillStyle = '#efe6d4'; g.fillRect(0, 222, w, 10); g.fillRect(0, 440, w, 14);
    });
    const facM = K.texMat(facTex, { relief: 0.24, emissiveMap: K.luzesDe(facTex), emissive: 0xffffff,
      emissiveIntensity: 0.8, roughness: 0.87 });
    K.add(new T.BoxGeometry(31, 8.2, 0.6), facM, 0, 8.6, -10.3, { parent: palace, cast: false });
    const lowerPlaster=K.canvasTex(512,192,(c,w,h)=>{
      const rng=K.rng(3307);
      const wash=c.createLinearGradient(0,0,0,h);
      wash.addColorStop(0,'#d4a37e');wash.addColorStop(.72,'#c18c69');wash.addColorStop(1,'#967c6e');
      c.fillStyle=wash;c.fillRect(0,0,w,h);
      K.manchas(c,w,h,rng,350,['92,63,51','245,212,174'],3,23,.13);
      for(let i=0;i<3200;i++){
        c.fillStyle=i%2?'rgba(61,39,28,.08)':'rgba(255,231,187,.18)';
        c.fillRect(rng()*w,rng()*h,1.4,1.9);
      }
    },[3,1]);
    const lowerPanel=MIRA_BEVELED_PANEL(T,31,4.60,.60,.010);
    const p=lowerPanel.attributes.position,uv=lowerPanel.attributes.uv;
    for(let i=0;i<p.count;i++)uv.setXY(i,(p.getX(i)+15.5)/31,(p.getY(i)+2.30)/4.60);
    K.add(lowerPanel,K.texMat(lowerPlaster,{relief:.28,roughness:.89}),0,2.3,-10.3,
      {parent:palace,cast:false}).name='Parede de reboco veneziano da loggia';
    const upperMullion = archMolding(0.788, 1.245, 0.678, 0.098, 0.07);
    const smallMullion = archMolding(0.455, 0.833, 0.459, 0.078, 0.06);
    for (let i=0;i<9;i++) {
      const largeX = -15.5 + (66 + i * 108) * 31 / 1024;
      const smallX = -15.5 + (67 + i * 108) * 31 / 1024;
      K.add(upperMullion, stoneMolding, largeX, 9.655, -9.994, { parent: palace, cast: false });
      K.add(smallMullion, stoneMolding, smallX, 6.614, -9.994, { parent: palace, cast: false });
      for (const [x, y, w] of [[largeX,9.64,1.79],[smallX,6.60,1.08]]) {
        K.box(w, 0.064, 0.20, istria, x, y, -9.94, { parent: palace, cast: false });
        K.box(0.048, y > 9 ? 1.67 : 1.13, 0.072, stoneMolding, x, y + (y > 9 ? 0.84 : 0.565), -9.925,
          { parent: palace, cast: false });
      }
    }
    K.box(31.15,0.14,0.12,stoneMolding,0,9.11,-9.96,{parent:palace,cast:false});
    K.box(31.15,0.15,0.12,stoneMolding,0,5.53,-9.96,{parent:palace,cast:false});
    for (const [width,height,depth,y,mat] of [[31.25,0.13,0.84,12.65,roofShadow],[31.38,0.17,0.96,12.79,plasterDark],
      [31.5,0.12,1.05,12.92,roofShadow]]) K.box(width,height,depth,mat,0,y,-10.26,{parent:palace,cast:false});
    const baluster = new T.LatheGeometry([[0,0],[0.064,0],[0.064,0.056],[0.032,0.143],[0.055,0.186],
      [0.069,0.255],[0.053,0.327],[0.036,0.407],[0.063,0.501],[0.063,0.52],[0,0.52]]
      .map(([r,y])=>new T.Vector2(r,y)),7);
    const balcony = K.group(0, 4.7, -6.68, 0, palace);
    balcony.name = 'Balcão do piano nobile';
    const shelf=MIRA_BEVELED_PANEL(T,29.4,.296,3.8,.031);
    shelf.computeBoundingBox();
    const bounds=shelf.boundingBox.getSize(new T.Vector3());
    shelf.scale(29.4/bounds.x,.296/bounds.y,3.8/bounds.z);
    K.add(shelf,istria,0,-.148,-1.82,{parent:balcony}).name='Laje chanfrada do balcão';
    const corbels=[],seams=[];
    for(let i=0;i<18;i++){
      const x=-13.6+i*1.60;
      const bracket=MIRA_BEVELED_PANEL(T,.27,.174,.53,.033).rotateX(.16);
      corbels.push([bracket.translate(x,-.317,-.172),i%2?0xc6b796:0xcfc0a6]);
      seams.push([MIRA_BEVELED_PANEL(T,.012,.119,.023,.004).translate(x+.72,-.156,.086),0xa79a84]);
    }
    K.merge(corbels,K.vcol({roughness:.81}),{parent:balcony,cast:false}).name='Dezoito mísulas sob o balcão';
    K.merge(seams,K.vcol({roughness:.93}),{parent:balcony,cast:false}).name='Frestas nos blocos de borda';
    K.box(29.4,0.073,0.20,stoneMolding,0,-0.017,0.021,{parent:balcony,cast:false});
    const bal = [];
    for (let x=-14.2;x<=14.2;x+=0.32) bal.push([x,0,0]);
    K.inst(baluster,istria,bal,{parent:balcony});
    K.box(29.4,0.065,0.21,stoneMolding,0,0.521,0,{parent:balcony});
    K.box(29.4,0.083,0.27,istria,0,0.587,0,{parent:balcony});
    // Arcada com nove vãos independentes. A soleira e os volumes de navegação
    // continuam no mesmo lugar em cada tramo.
    {
      const arcadia=K.group(0,0,0,0,palace);
      arcadia.name='Arcada gótica vazada da loggia';
      const vaultStone=K.vcol({roughness:.77});
      const masonry=[],footings=[],capitals=[],tesserae=[];
      const profilePanel=(w,h,d,r)=>MIRA_BEVELED_PANEL(T,w,h,d,r);
      const stoneColors=[0xded2bc,0xe4d6be,0xd7cab3];
      const archProfile=new T.Shape();
      archProfile.moveTo(-1.60,0);
      archProfile.lineTo(-1.25,0);archProfile.lineTo(-1.25,2.70);
      archProfile.quadraticCurveTo(-1.25,3.60,0,3.95);
      archProfile.quadraticCurveTo(1.25,3.60,1.25,2.70);
      archProfile.lineTo(1.25,0);archProfile.lineTo(1.60,0);
      archProfile.lineTo(1.60,4.40);archProfile.lineTo(-1.60,4.40);
      archProfile.closePath();
      const archCore=new T.ExtrudeGeometry(archProfile,{depth:.45,bevelEnabled:false,curveSegments:12});
      for(let k=0;k<9;k++){
        const cx=-12.8+k*3.2;
        masonry.push([archCore.clone().translate(cx,0,-6.95),stoneColors[k%3]]);
        const rear=archMolding(1.25,2.7,1.25,.075,.058).translate(cx,0,-7.004);
        tesserae.push([rear,0xc1aa89]);
      }
      for(const x of [-14.55,14.55])masonry.push([new T.BoxGeometry(.30,4.4,.45).translate(x,2.20,-6.725),0xd7cbb9]);
      for(let k=0;k<10;k++){
        const x=-14.4+k*3.2;
        K.col(x-.2,-6.95,x+.2,-6.5);
        const front=-6.718;
        for(const [w,h,d,y,tone] of [
          [.485,.051,.586,.049,0x9d8b70],[.459,.105,.559,.125,0xd9cbb1],
          [.416,.049,.515,.192,0xc3af90],[.373,.042,.480,.231,0xeadebd]
        ])footings.push([profilePanel(w,h,d,.014).translate(x,y,front),tone]);
        for(const [w,h,d,y,tone] of [
          [.319,.043,.438,2.506,0xbdab8d],[.403,.068,.531,2.552,0xdfcfad],
          [.491,.084,.587,2.623,0xe1d6bd],[.533,.045,.612,2.696,0xc5b295]
        ])capitals.push([profilePanel(w,h,d,.017).translate(x,y,front),tone]);
        for(const y of [2.582,2.627,2.666]){
          const depth=.052+(y-2.582)*.8;
          tesserae.push([profilePanel(.287,.009,depth,.003).translate(x,y,-6.414),0xa99780]);
        }
      }
      K.merge(masonry,vaultStone,{parent:arcadia}).name='Nove vãos e pilares de cantaria';
      K.merge(footings,vaultStone,{parent:arcadia}).name='Dez plintos com molduras escalonadas';
      K.merge(capitals,vaultStone,{parent:arcadia}).name='Dez capitéis chanfrados';
      K.merge(tesserae,vaultStone,{parent:arcadia,cast:false}).name='Molduras de intradorso e frisos de capitel';
      K.col(-14.5,-6.95,-14,-6.5);K.col(14,-6.95,14.5,-6.5);
    }
    const archColumns = new T.LatheGeometry([[0, 0], [0.22, 0], [0.22, 0.16],
      [0.157, 0.21], [0.132, 0.29], [0.145, 2.55], [0.21, 2.62], [0.24, 2.72], [0, 2.72]]
      .map(([r, y]) => new T.Vector2(r, y)), 8);
    const loggiaTrim = archMolding(1.245, 2.7, 1.25, 0.11, 0.052);
    for (let i = 0; i < 9; i++) {
      const x = -12.8 + i * 3.2;
      K.add(loggiaTrim, stoneMolding, x, 0, -6.504, { parent: palace });
      K.box(0.22, 0.19, 0.083, istria, x, 4.012, -6.451, { parent: palace, cast: false });
    }
    for (let i = 0; i < 10; i++) K.add(archColumns, stoneMolding, -14.4 + i * 3.2, 0, -6.53,
      { parent: palace, cast: false });
    K.box(29.4, 0.086, 0.31, stoneMolding, 0, 4.39, -6.49, { parent: palace });
    // Teto de madeira sob a varanda. As molduras formam rebaixos visíveis de baixo.
    {
      const roof=K.group(0,0,0,0,palace);
      roof.name='Teto de caixotões da loggia';
      const dark=K.mat(0x432b22,{roughness:.83});
      const oak=K.vcol({roughness:.72});
      K.add(MIRA_BEVELED_PANEL(T,29.40,.10,3.40,.018),dark,0,4.38,-8.60,{parent:roof,cast:false})
        .name='Base de carvalho com borda boleada';
      const coffers=[],bands=[],centers=[];
      for(let i=0;i<18;i++){
        const x=-13.7+i*1.6;
        coffers.push([MIRA_BEVELED_PANEL(T,.14,.123,3.32,.019).translate(x,4.309,-8.60),0x6c472c]);
        for(const z of [-9.38,-7.82]){
          const cx=x+.78;
          const lo=4.314,hi=4.335;
          coffers.push([MIRA_BEVELED_PANEL(T,1.47,.071,.079,.009).translate(cx,lo,z-.62),0x714a2f],
            [MIRA_BEVELED_PANEL(T,1.47,.071,.079,.009).translate(cx,lo,z+.62),0x714a2f],
            [MIRA_BEVELED_PANEL(T,.053,.046,1.18,.007).translate(cx-.676,hi,z),0x8a5b37],
            [MIRA_BEVELED_PANEL(T,.053,.046,1.18,.007).translate(cx+.676,hi,z),0x8a5b37],
            [MIRA_BEVELED_PANEL(T,1.29,.033,1.13,.016).translate(cx,4.343,z),0x57372a]);
          centers.push([cx,4.317,z,i%2?Math.PI/4:0]);
        }
        bands.push([MIRA_BEVELED_PANEL(T,1.49,.034,.080,.010).translate(x+.78,4.285,-8.60),0xb98a50]);
      }
      for(const z of [-6.94,-9.98])coffers.push([MIRA_BEVELED_PANEL(T,29.4,.088,.119,.014)
        .translate(0,4.287,z),0x6f4930]);
      K.merge(coffers,oak,{parent:roof,cast:false}).name='Trinta e seis caixotões rebaixados';
      K.merge(bands,oak,{parent:roof,cast:false}).name='Frisos de latão sob as travessas';
      K.inst(new T.CylinderGeometry(.117,.141,.032,8),K.metal(0xad7d45,.52),centers,{parent:roof,cast:false})
        .name='Medalhões dos caixotões';

      const carpetMap=K.canvasTex(768,128,(c,w,h)=>{
        const rng=K.rng(2054);
        c.fillStyle='#6c2e38';c.fillRect(0,0,w,h);
        for(let i=0;i<9000;i++){
          const x=rng()*w,y=rng()*h;
          c.fillStyle=i%2?'rgba(219,158,130,.18)':'rgba(31,16,29,.22)';
          c.fillRect(x,y,2.8,.8);
        }
        for(const y of [8,h-14]){
          c.fillStyle='#a87f55';c.fillRect(0,y,w,5);
          c.fillStyle='#43202b';c.fillRect(0,y+1,w,2);
        }
        for(let x=26;x<w;x+=52)for(const y of [23,h-23]){
          c.fillStyle='rgba(203,159,97,.69)';c.beginPath();
          c.moveTo(x,y-5);c.lineTo(x+8,y);c.lineTo(x,y+5);c.lineTo(x-8,y);c.closePath();c.fill();
        }
      },[4,1]);
      const runner=new T.PlaneGeometry(29.4,3.50,48,12).rotateX(-Math.PI/2);
      const pos=runner.attributes.position;
      for(let i=0;i<pos.count;i++){
        const x=pos.getX(i),z=pos.getZ(i);
        const curl=Math.max(0,(Math.abs(z)-1.56)/.19);
        pos.setY(i,.022+.0012*Math.cos(x*8.3)+curl*.006);
      }
      runner.computeVertexNormals();
      K.add(runner,K.texMat(carpetMap,{roughness:.96,relief:.22}),0,0,-8.5,{parent:palace,cast:false})
        .name='Passadeira tecida com ourelas e bordas levantadas';
    }
    // Retratos pintados sobre tela emoldurada, com molduras escalonadas.
    const portraitFrame = MIRA_BEVELED_PANEL(T, 1.29, 1.68, 0.072, 0.036);
    const portrait = (x, hue, kind) => {
      const g = K.group(x, 2.40, -9.94, 0, palace);
      g.name = 'Retrato da loggia';
      K.add(portraitFrame, K.metal(0x846039, 0.5), 0, 0, 0, { parent: g });
      const inner = MIRA_BEVELED_PANEL(T, 1.17, 1.56, 0.04, 0.021);
      K.add(inner, K.metal(0xad8747, 0.44), 0, 0, 0.043, { parent: g });
      const canvas = K.canvasTex(128, 176, (c, w, h) => {
        const backdrop = c.createRadialGradient(47,48,12,63,83,108);
        backdrop.addColorStop(0,`hsl(${hue},24%,30%)`); backdrop.addColorStop(1,'#1e1715');
        c.fillStyle = backdrop; c.fillRect(0,0,w,h);
        const paint = (color, draw) => { c.fillStyle=color; c.beginPath(); draw(); c.fill(); };
        const jacket = c.createLinearGradient(19,137,109,140);
        jacket.addColorStop(0,`hsl(${hue},38%,19%)`); jacket.addColorStop(0.42,`hsl(${hue},44%,35%)`);
        jacket.addColorStop(1,`hsl(${hue},43%,16%)`);
        paint(jacket,() => {
          c.moveTo(10,176); c.bezierCurveTo(13,135,22,119,52,111); c.lineTo(75,112);
          c.bezierCurveTo(103,123,116,144,118,176); c.closePath();
        });
        paint('#9c6649',()=>c.ellipse(65,100,12,20,-0.08,0,Math.PI*2));
        const face = c.createLinearGradient(43,76,88,85);
        face.addColorStop(0,'#e1ad7b'); face.addColorStop(0.57,'#ca9367'); face.addColorStop(1,'#834c38');
        paint(face,()=>c.ellipse(62,76,21,30,-0.13,0,Math.PI*2));
        paint(kind % 2 ? '#3b271b' : '#615344',() => {
          c.moveTo(40,84); c.bezierCurveTo(30,50,52,39,64,45);
          c.bezierCurveTo(87,48,89,65,80,85); c.lineTo(75,64); c.quadraticCurveTo(62,65,52,59); c.closePath();
        });
        paint('#cfa282', () => { c.moveTo(62,74); c.lineTo(57,88); c.lineTo(66,86); c.closePath(); });
        paint('#432e29', () => { c.ellipse(51,76,3.4,1.3,-0.12,0,Math.PI*2); c.ellipse(70,76,3.5,1.3,0,0,Math.PI*2); });
        paint('#854738',()=>c.ellipse(61,95,5.2,1.3,0.09,0,Math.PI*2));
        paint('#d8ca9e',()=> {
          c.moveTo(40,119); c.lineTo(52,110); c.lineTo(65,130); c.lineTo(75,110); c.lineTo(88,119);
          c.lineTo(72,142); c.lineTo(64,132); c.lineTo(53,139); c.closePath();
        });
        if (kind % 2) paint('#914e36',()=> {
          c.moveTo(29,54); c.bezierCurveTo(40,33,64,28,85,50); c.quadraticCurveTo(69,46,29,54); c.closePath();
        });
        c.fillStyle='#a78145';
        for (let i=0;i<5;i++) { c.beginPath(); c.arc(66 + i * 1.35, 137 + i * 7.2, 1.6,0,Math.PI*2); c.fill(); }
        const rng = K.rng(123 + kind);
        for (let i=0;i<1500;i++) {
          c.fillStyle=i%2?'rgba(14,9,7,.045)':'rgba(242,206,158,.035)';
          c.fillRect(rng()*w,rng()*h,1+rng()*2,1.3);
        }
      });
      K.add(new T.PlaneGeometry(1.092, 1.475), K.texMat(canvas, { relief:0.11, roughness: 0.87 }),
        0,0,0.065,{parent:g,cast:false});
      K.box(0.037,0.29,0.022,oakDark,0,0.974,0.013,{parent:g,cast:false});
    };
    [-11.2,-4.8,1.6,8.0,12.8].forEach((x,k)=>portrait(x,k*60+10,k));
    const candleholder = (x,y,z, { arms = 3, height = 1.7, radius = 0.18, material = gilt, wall = false } = {}) => {
      const g=K.group(x,y,z);
      g.name=wall?'Arandela da loggia':'Candelabro veneziano';
      const params={parent:g,cast:false};
      if (wall) {
        K.add(MIRA_BEVELED_PANEL(T,0.128,0.289,0.06,0.036),material,0,-0.06,-0.115,params);
        K.box(0.035,0.034,0.132,material,0,height-0.057,-0.059,params);
      } else {
        K.lathe([[0,0],[0.19,0],[0.199,0.023],[0.168,0.054],[0.12,0.069],[0.098,0.091],
          [0.065,0.12],[0.043,0.19],[0,0.196]],material,0,0,0,{parent:g},10);
        K.lathe([[0.051,0.1],[0.038,0.19],[0.027,height*0.44],[0.033,height*0.5],[0.023,height*0.78],
          [0.049,height-0.033],[0.026,height+0.012]],material,0,0,0,{parent:g},8);
      }
      const curvedArm=new T.TubeGeometry(new T.CatmullRomCurve3([
        new T.Vector3(0,height-0.08,0),new T.Vector3(radius*0.38,height-0.127,0),
        new T.Vector3(radius*0.83,height-0.08,0),new T.Vector3(radius,height+0.007,0),
      ]),7,wall?0.012:0.016,5,false);
      const cup=new T.LatheGeometry([[0,0],[.017,0],[.018,.013],[.032,.024],
        [.036,.031],[.035,.039],[.030,.039],[.027,.033],[.015,.031],[0,.031]]
        .map(p=>new T.Vector2(...p)),10);
      for(let i=0;i<arms;i++) {
        const angle=arms===3?(i===2?Math.PI:0):Math.PI*2*i/arms;
        const central=arms===3 && i===1;
        if (!central) K.add(curvedArm,material,0,0,0,{...params,ry:-angle});
        const xx=central?0:radius*Math.cos(angle);
        const zz=arms===3?0:radius*Math.sin(angle);
        K.add(cup,material,xx,height+0.004,zz,params);
        const h=wall?0.12:0.157+((i%3)-1)*0.016;
        K.lathe([[0,0],[.017,0],[.018,.012],[.016,h-.012],[.014,h],
          [.011,h],[.008,h-.006],[0,h-.008]],M.candle,xx,height+.033,zz,params,9)
          .name='Vela com poço de fusão';
        K.cyl(.0018,.002,.015,K.mat(0x43332a),xx,height+.037+h,zz,params,6)
          .name='Pavio aparente do candelabro';
        const flame=K.flame(0,0,0,wall?0.013:0.016,0xffc675,g);
        flame.position.set(xx,height+0.041+h,zz);
      }
    };
    for(const x of [-8,-1.6,4.8,11.2]) candleholder(x,2.742,-9.78,{height:0.03,radius:0.148,wall:true});
    // sofás de veludo, mesa de cartas e o trono da contessa
    K.sofa(-6.0, -9.2, 2.4, 0, { cloth: velvet, pillow: 0xd9a441 }); K.col(-7.2, -9.65, -4.8, -8.8);
    [-6.7, -5.3].forEach(x => K.slot(x, -9.05, x, -7, 'sit'));
    K.sofa(-1.4, -9.2, 2.4, 0, { cloth: K.mat(0x1f3a3a, { roughness: 0.9 }), pillow: 0xc8322f }); K.col(-2.6, -9.65, -0.2, -8.8);
    [-2.1, -0.7].forEach(x => K.slot(x, -9.05, x, -7, 'sit'));
    { // Marchetaria, baeta e cadeiras da mesa de cartas.
      const cx=-10.6,cz=-8.4;
      const table=K.group(cx,0,cz);
      table.name='Mesa de cartas de nogueira e baeta';
      const walnut=K.mat(0x623623,{roughness:.53,emissive:0x692017,emissiveIntensity:.22});
      const darkWood=K.mat(0x3b261f,{roughness:.65});
      const brass=K.mat(0xc88d4f,{roughness:.46,metalness:.45,
        emissive:0xa55b29,emissiveIntensity:.20});
      const baize=K.mat(0x2e6953,{roughness:.96,emissive:0x244a3c,emissiveIntensity:.22});
      const lathe=(contour,material,name,radial=24,parent=table)=>{
        const mesh=K.lathe(contour,material,0,0,0,{parent},radial);
        mesh.name=name;
        return mesh;
      };
      lathe([[0,.693],[.517,.693],[.554,.716],[.585,.723],[.609,.734],[.620,.745],
        [.619,.775],[.611,.786],[.558,.786],[.548,.779],[.543,.753],[0,.753]],
        walnut,'Aro torneado com rebaixo para a baeta',48);
      lathe([[0,.754],[.541,.754],[.546,.764],[.547,.779],[0,.779]],
        baize,'Superfície de baeta encaixada',48).receiveShadow=true;
      for(const radius of [.563,.601]){
        K.torus(radius,.0029,brass,0,.786,0,{rx:-Math.PI/2,parent:table,cast:false},5,48)
          .name='Filete de latão incrustado';
      }
      lathe([[0,0],[.157,0],[.174,.012],[.172,.038],[.145,.055],[.101,.085],
        [.086,.134],[.120,.205],[.128,.242],[.112,.278],[.080,.328],[.059,.456],
        [.066,.554],[.087,.601],[.131,.642],[.147,.682],[.130,.698],[0,.698]],
        darkWood,'Pedestal de nogueira com colarins e base');
      const foot=new T.CatmullRomCurve3([
        new T.Vector3(0,.176,.103),new T.Vector3(0,.148,.183),
        new T.Vector3(0,.070,.241),new T.Vector3(0,.031,.354),new T.Vector3(0,.029,.407),
      ]);
      const footBody=new T.TubeGeometry(foot,13,.031,7,false);
      footBody.scale(1.42,1,1);
      const feet=Array.from({length:4},(_,i)=>[0,0,0,i*Math.PI/2]);
      K.inst(footBody,walnut,feet,{parent:table}).name='Quatro pés curvos ligados ao pedestal';
      const pad=MIRA_BEVELED_PANEL(T,.064,.022,.057,.006);
      pad.computeBoundingBox();
      const toes=feet.map(p=>[Math.sin(p[3])*.401,-pad.boundingBox.min.y,Math.cos(p[3])*.401,p[3]]);
      K.inst(pad,brass,toes,{parent:table})
        .name='Sapatas de latão apoiadas no piso';
      const faces=[['A','♥'],['K','♠'],['7','♦'],['J','♣'],['9','♠'],['Q','♥']];
      const deck=K.canvasTex(512,256,(g,w,h)=>{
        g.fillStyle='#ede5ce';g.fillRect(0,0,w,h);
        for(const [i,[rank,suit]] of faces.entries()){
          const x=(i%4)*128,y=Math.floor(i/4)*128;
          g.strokeStyle='#9d5d44';g.lineWidth=2;g.strokeRect(x+7,y+7,114,114);
          g.fillStyle=suit==='♥'||suit==='♦'?'#9e2d34':'#302b3e';
          g.font='bold 26px Georgia';g.fillText(rank,x+15,y+33);
          g.font='53px Georgia';g.textAlign='center';g.fillText(suit,x+64,y+84);
          g.save();g.translate(x+112,y+111);g.rotate(Math.PI);
          g.font='bold 26px Georgia';g.textAlign='left';g.fillText(rank,0,0);g.restore();
          g.textAlign='left';
        }
      });
      const ink=K.texMat(deck,{roughness:.82,emissive:0xe7d9bc,emissiveIntensity:.19});
      const paper=K.mat(0xefe3cb,{roughness:.89,emissive:0x98715b,emissiveIntensity:.20});
      const cardBase=MIRA_BEVELED_PANEL(T,.057,.002,.084,.0015);
      cardBase.computeBoundingBox();
      const spread=[[.074,.089,.18],[-.230,.016,-.41],[.212,.172,.67],
        [.265,-.146,-.28],[-.260,.195,1.04],[.082,-.193,.48]];
      for(const [i,[x,z,angle]] of spread.entries()){
        const card=K.group(x,.779-cardBase.boundingBox.min.y,z,angle,table);
        card.name='Carta de baeta '+faces[i].join('');
        K.add(cardBase,paper,0,0,0,{parent:card,cast:false});
        const face=new T.PlaneGeometry(.053,.080).rotateX(-Math.PI/2);
        const uv=face.attributes.uv;
        for(let j=0;j<uv.count;j++){
          const u=(i%4*128+4+uv.getX(j)*120)/512;
          const v=1-(Math.floor(i/4)*128+4+(1-uv.getY(j))*120)/256;
          uv.setXY(j,u,v);
        }
        K.add(face,ink,0,cardBase.boundingBox.max.y+.0003,0,{parent:card,cast:false});
      }
      const chipFinish=K.vcol({roughness:.65,emissive:0xb17d67,emissiveIntensity:.20});
      for(const [i,[color,n]] of [[0xa9384c,4],[0x416888,5],[0xd4b891,7]].entries()){
        const fluted=new T.CylinderGeometry(.027,.027,.006,20);
        const chip=[[fluted,color]];
        for(let j=0;j<5;j++){
          const a=j*Math.PI*2/5;
          chip.push([K.at(new T.BoxGeometry(.012,.0055,.005),.025*Math.cos(a),0,.025*Math.sin(a),-a),0xe0cdbc]);
        }
        chip.push([new T.TorusGeometry(.017,.0015,4,15).rotateX(-Math.PI/2).translate(0,.00315,0),0xe0cdbc]);
        const stack=Array.from({length:n},(_,j)=>[-.197+i*.084+(j%3-1)*.0025,.782+j*.0064,-.118,j*.24]);
        K.inst(K.juntar(chip),chipFinish,stack,{parent:table,cast:false}).name='Pilha de fichas frisadas '+(i+1);
      }
      const chairFrame=K.vcol({roughness:.51,emissive:0x9c522f,emissiveIntensity:.24});
      const frame=[];
      for(const side of [-1,1]){
        for(const end of [-1,1]){
          const leg=new T.CatmullRomCurve3([
            new T.Vector3(side*.186,0,end*.178),
            new T.Vector3(side*.193,.115,end*.191),
            new T.Vector3(side*.167,.340,end*.172),
            new T.Vector3(side*.176,.438,end*.170),
          ]);
          frame.push([new T.TubeGeometry(leg,8,.018,6,false),0x9a6138]);
          frame.push([new T.SphereGeometry(.022,6,4).scale(.91,.55,.91)
            .translate(side*.186,.012,end*.178),0xd19a57]);
        }
        const upright=new T.CatmullRomCurve3([
          new T.Vector3(side*.176,.412,-.17),new T.Vector3(side*.173,.580,-.194),
          new T.Vector3(side*.158,.814,-.227),new T.Vector3(side*.179,.930,-.232),
        ]);
        frame.push([new T.TubeGeometry(upright,9,.0185,6,false),0xb77a45]);
        frame.push([new T.SphereGeometry(.023,8,5).translate(side*.179,.930,-.232),0xc4854a]);
      }
      for(const y of [.600,.881]){
        const crest=new T.CatmullRomCurve3([
          new T.Vector3(-.178,y,-.225),new T.Vector3(-.079,y+.036,-.226),
          new T.Vector3(.079,y+.036,-.226),new T.Vector3(.178,y,-.225),
        ]);
        frame.push([new T.TubeGeometry(crest,11,.018,6,false),0xb17041]);
      }
      for(const x of [-.071,0,.071]){
        const spindle=new T.LatheGeometry([[.01,0],[.009,.055],[.015,.141],[.013,.171],[.009,.300]]
          .map(([r,y])=>new T.Vector2(r,y)),8);
        frame.push([spindle.translate(x,.620,-.225),0xb77a45]);
      }
      frame.push([MIRA_BEVELED_PANEL(T,.387,.059,.386,.015).translate(0,.418,.002),0x835036]);
      const chairWood=K.juntar(frame);
      const upholstery=MIRA_BEVELED_PANEL(T,.387,.053,.388,.023);
      for(let k=0;k<4;k++){
        const a=k*Math.PI/2+.4,dx=Math.cos(a),dz=Math.sin(a);
        const seat=K.group(cx+dx*.95,0,cz+dz*.95,Math.atan2(-dx,-dz));
        seat.name='Cadeira da mesa de cartas '+(k+1);
        K.add(chairWood,chairFrame,0,0,0,{parent:seat}).name='Estrutura vazada com bilros torneados';
        K.add(upholstery,velvet,0,.463,0,{parent:seat}).name='Assento estofado de veludo';
        K.slot(cx+dx*.9,cz+dz*.9,cx,cz,'cards');
      }
      K.colR(cx,cz,.5);
    }
    { // Trono da contessa
      const g = K.group(4.6,0,-8.75,0.15);
      g.name = 'Trono da contessa';
      const seat = MIRA_BEVELED_PANEL(T,0.81,0.18,0.69,0.062);
      const crest = new T.Shape();
      crest.moveTo(-0.436,0);crest.lineTo(0.436,0);crest.lineTo(0.438,1.12);
      crest.quadraticCurveTo(0.396,1.34,0.255,1.36);crest.quadraticCurveTo(0.10,1.31,0,1.49);
      crest.quadraticCurveTo(-0.10,1.31,-0.255,1.36);crest.quadraticCurveTo(-0.396,1.34,-0.438,1.12);crest.closePath();
      const back = new T.ExtrudeGeometry(crest,{depth:0.072,bevelEnabled:true,bevelSize:0.021,
        bevelThickness:0.016,bevelSegments:1,curveSegments:6}).translate(0,0,-0.036);
      K.add(back,gilt,0,0.38,-0.392,{parent:g});
      K.add(back,K.mat(0x8d2338,{roughness:0.88}),0,0.424,-0.301,{parent:g,s:[0.86,0.875,0.72]});
      K.add(seat,velvet,0,0.468,-0.028,{parent:g});
      K.add(MIRA_BEVELED_PANEL(T,0.89,0.085,0.74,0.045),gilt,0,0.36,-0.03,{parent:g});
      const button=new T.SphereGeometry(0.024,7,5).scale(1,1,0.46);
      for (let j=0;j<4;j++) for (const x of (j%2 ? [-0.19,0.19] : [-0.277,0,0.277]))
        K.add(button,velvet,x,0.65+j*0.199,-0.263,{parent:g,cast:false});
      const leg=new T.LatheGeometry([[0,0],[0.037,0],[0.047,0.038],[0.04,0.077],[0.026,0.13],[0.036,0.24],
        [0.041,0.322],[0,0.334]].map(([r,y])=>new T.Vector2(r,y)),8);
      for(const x of [-0.38,0.38]) for(const z of [-0.31,0.27]) K.add(leg,gilt,x,0.01,z,{parent:g});
      for(const x of [-0.42,0.42]) {
        K.cyl(0.036,0.042,0.24,gilt,x,0.545,0.21,{parent:g},8);
        K.add(MIRA_BEVELED_PANEL(T,0.102,0.077,0.66,0.03),gilt,x,0.67,-0.045,{parent:g});
        K.add(MIRA_BEVELED_PANEL(T,0.073,0.046,0.42,0.022),velvet,x,0.725,-0.034,{parent:g});
      }
      K.sphere(0.064,gilt,0,1.87,-0.392,{parent:g},10,6);
      K.col(4.1,-9.2,5.1,-8.3);
      K.plant(3.2,-9.4,'topiary',{pot:K.mat(0x1f3a5a,{roughness:0.3})});
      K.plant(6.0,-9.4,'topiary',{pot:K.mat(0x1f3a5a,{roughness:0.3})});
    }
    // Caixa de nogueira com cornija curva, mostrador esmaltado e portas do pêndulo.
    const clockG = K.group(9.4, 0, -9.55);
    clockG.name = 'Relógio da loggia';
    const clockWood = K.mat(0x59331c, { roughness: 0.42 });
    const clockTrim = K.mat(0x8e562c, { roughness: 0.49 });
    const clockBack = K.mat(0x2a1b15, { roughness: 0.75 });
    const clockFace = K.canvasTex(256, 256, (c, w, h) => {
      c.fillStyle = '#e9dfc5'; c.fillRect(0, 0, w, h);
      c.translate(w / 2, h / 2);
      c.strokeStyle = '#745334'; c.lineWidth = 2.4;
      for (const r of [81, 117]) { c.beginPath(); c.arc(0, 0, r, 0, Math.PI * 2); c.stroke(); }
      c.fillStyle = '#34231b'; c.font = 'bold 19px Georgia'; c.textAlign = 'center'; c.textBaseline = 'middle';
      const romans = ['XII', 'I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII', 'IX', 'X', 'XI'];
      for (let i = 0; i < 60; i++) {
        const a = i * Math.PI / 30, s = Math.sin(a), k = -Math.cos(a), major = i % 5 === 0;
        c.lineWidth = major ? 2.9 : 1.2;
        c.beginPath(); c.moveTo(s * 113, k * 113); c.lineTo(s * (major ? 105 : 109), k * (major ? 105 : 109)); c.stroke();
        if (major) c.fillText(romans[i / 5], s * 96, k * 96);
      }
      c.font = 'italic 16px Georgia'; c.fillText('Venezia', 0, 46);
    });
    for (const [w, h, d, y] of [[0.76, 0.08, 0.44, 0.04], [0.7, 0.10, 0.40, 0.13], [0.67, 0.08, 0.38, 1.53]]) {
      K.add(MIRA_BEVELED_PANEL(T, w, h, d, 0.023), clockTrim, 0, y, 0, { parent: clockG });
    }
    for (const side of [-1, 1]) {
      K.box(0.10, 1.39, 0.37, clockWood, side * 0.277, 0.83, 0, { parent: clockG });
      K.box(0.021, 1.36, 0.022, K.brass, side * 0.252, 0.85, 0.201, { parent: clockG, cast: false });
    }
    K.box(0.49, 1.37, 0.05, clockBack, 0, 0.85, -0.159, { parent: clockG });
    K.add(MIRA_BEVELED_PANEL(T, 0.51, 0.31, 0.023, 0.023), clockWood, 0, 0.335, 0.19, { parent: clockG });
    K.add(MIRA_BEVELED_PANEL(T, 0.37, 0.19, 0.018, 0.025), clockTrim, 0, 0.335, 0.206, { parent: clockG });
    const glazing = K.mat(0xdce6e7, { metalness: 0, roughness: 0.13, transparent: true, opacity: 0.20, depthWrite: false });
    K.box(0.496, 1.008, 0.006, glazing, 0, 1.01, 0.195, { parent: clockG, cast: false });
    for (const y of [0.505, 1.49]) K.box(0.515, 0.026, 0.029, clockTrim, 0, y, 0.20, { parent: clockG });
    K.sphere(0.018, K.brass, 0.215, 0.882, 0.214, { parent: clockG }, 6, 4);
    const bonnet = new T.Shape();
    bonnet.moveTo(-0.38, 0); bonnet.lineTo(0.38, 0); bonnet.lineTo(0.38, 0.63);
    bonnet.quadraticCurveTo(0.31, 0.79, 0.15, 0.80); bonnet.quadraticCurveTo(0, 0.81, 0, 0.98);
    bonnet.quadraticCurveTo(0, 0.81, -0.15, 0.80); bonnet.quadraticCurveTo(-0.31, 0.79, -0.38, 0.63);
    bonnet.closePath();
    const crown = new T.ExtrudeGeometry(bonnet, { depth: 0.38, bevelEnabled: true,
      bevelSize: 0.019, bevelThickness: 0.019, bevelSegments: 1, curveSegments: 5 }).translate(0, 0, -0.19);
    K.add(crown, clockWood, 0, 1.55, 0, { parent: clockG });
    K.add(MIRA_BEVELED_PANEL(T, 0.84, 0.074, 0.44, 0.023), clockTrim, 0, 1.57, 0, { parent: clockG });
    K.lathe([[0, 0], [0.04, 0], [0.048, 0.03], [0.035, 0.068], [0, 0.10]], gilt, 0, 2.535, 0, { parent: clockG }, 10);
    K.add(new T.CircleGeometry(0.257, 32), K.texMat(clockFace, { roughness: 0.57 }), 0, 1.95, 0.211, { parent: clockG, cast: false });
    K.torus(0.268, 0.016, gilt, 0, 1.95, 0.215, { parent: clockG }, 6, 24);
    const clockHand = (length, width, z, name) => {
      const hand = new T.Shape();
      hand.moveTo(-width * 0.56, -0.032); hand.lineTo(width * 0.56, -0.032);
      hand.lineTo(width * 0.39, length * 0.63); hand.lineTo(width * 0.73, length * 0.70);
      hand.lineTo(0, length); hand.lineTo(-width * 0.73, length * 0.70);
      hand.lineTo(-width * 0.39, length * 0.63); hand.closePath();
      const mesh = K.add(new T.ExtrudeGeometry(hand, { depth: 0.008, bevelEnabled: false }),
        K.mat(0x20323b, { metalness: 0.74, roughness: 0.28 }), 0, 1.95, z, { parent: clockG });
      mesh.name = name;
      return mesh;
    };
    const hHour = clockHand(0.15, 0.023, 0.225, 'Ponteiro das horas');
    const hMin = clockHand(0.215, 0.016, 0.234, 'Ponteiro dos minutos');
    K.sphere(0.02, K.brass, 0, 1.95, 0.247, { parent: clockG }, 8, 5);
    const pend = K.group(0, 1.49, 0.138, 0, clockG);
    pend.name = 'Pêndulo do relógio';
    K.cyl(0.008, 0.008, 0.66, K.brass, 0, -0.33, 0, { parent: pend }, 6);
    K.lathe([[0, -0.017], [0.065, -0.017], [0.084, -0.007], [0.086, 0.005], [0.063, 0.018], [0, 0.025]],
      gilt, 0, -0.66, 0, { parent: pend, rx: Math.PI / 2 }, 16);
    K.col(9.0, -9.8, 9.8, -9.3);
    let clockOff = 0;
    const setClock = () => {
      hHour.rotation.z = -(10 + clockOff) / 12 * Math.PI * 2;
      hMin.rotation.z = -((10 + clockOff) % 1) * Math.PI * 2 - Math.PI * 0.6;
    };
    K.tick((dt, t) => { pend.rotation.z = Math.sin(t * 3.1) * 0.18; });
    K.tell('relogio', (live) => {
      if (live) K.anim(1.5, e => { clockOff = 2 * e; setClock(); });
      else { clockOff = 2; setClock(); }
    }, () => { clockOff = 0; setClock(); });
    // vista: gente encostada nos arcos olhando a festa
    [-11.2, -4.8, 1.6, 8.0].forEach(x => K.slot(x, -7.4, x, -4, 'talk'));

    // Bacaro com balcão de nogueira, tampo de pedra e prateleiras de garrafas.
    { const cx=-12.1;
      const counter=K.group(cx+.95,0,-2.9);
      counter.name='Balcão do bacaro de nogueira e pedra';
      const frame=K.mat(0x573527,{roughness:.63,emissive:0x692d1c,emissiveIntensity:.24});
      const reliefWood=K.mat(0x874f35,{roughness:.63,emissive:0x642d1f,emissiveIntensity:.26});
      const moulding=K.mat(0x513025,{roughness:.65,emissive:0x4e2118,emissiveIntensity:.30});
      const metal=K.mat(0xb68757,{roughness:.49,metalness:.39,
        emissive:0x9b5c32,emissiveIntensity:.25});
      const veneer=K.canvasTex(256,512,(g,w,h)=>{
        const rng=K.rng(611);
        g.fillStyle='#9b6647';g.fillRect(0,0,w,h);
        for(let i=0;i<255;i++){
          const x=rng()*w,phase=rng()*6.28,width=.2+rng()*1.8;
          g.beginPath();
          for(let y=0;y<=h;y+=12){
            const xx=x+width*(2.4*Math.sin(y*.037+phase)+Math.cos(y*.087+phase));
            if(y===0)g.moveTo(xx,y);else g.lineTo(xx,y);
          }
          g.strokeStyle=i%3?'rgba(101,47,26,.20)':'rgba(223,181,133,.32)';
          g.lineWidth=width;g.stroke();
        }
      });
      const inlayWood=K.texMat(veneer,{color:0xd9aa89,roughness:.65,relief:.23,
        emissive:0x723b25,emissiveIntensity:.30});
      const stone=K.mat(0x2e3332,{roughness:.28,metalness:.09,
        emissive:0x424840,emissiveIntensity:.24});
      const panel=(w,h,d,r)=>MIRA_BEVELED_PANEL(T,w,h,d,r);
      K.add(panel(.962,1.060,4.318,.036),frame,0,.551,0,{parent:counter})
        .name='Caixa de nogueira do balcão';
      K.add(panel(1.091,.031,4.528,.035),moulding,0,1.081,0,{parent:counter})
        .name='Borda inferior do tampo';
      const counterSurface=1.16;
      const countertop=panel(1.121,.040,4.570,.029);
      countertop.computeBoundingBox();
      K.add(countertop,stone,0,counterSurface-countertop.boundingBox.max.y,0,{parent:counter})
        .name='Tampo de pedra com aresta boleada';
      K.add(panel(1.036,.089,4.383,.029),moulding,0,.055,0,{parent:counter})
        .name='Rodapé moldurado do balcão';
      const panels=Array.from({length:6},(_,i)=>[.496,.589,(i-2.5)*.704]);
      K.inst(panel(.640,.746,.028,.023).rotateY(Math.PI/2),moulding,panels,{parent:counter})
        .name='Seis molduras de almofada do frontal';
      K.inst(panel(.588,.679,.014,.015).rotateY(Math.PI/2),reliefWood,
        panels.map(([x,y,z])=>[x+.014,y,z]),{parent:counter}).name='Chanfros em volta das almofadas';
      K.inst(panel(.534,.613,.012,.015).rotateY(Math.PI/2),inlayWood,
        panels.map(([x,y,z])=>[x+.021,y,z]),{parent:counter}).name='Seis almofadas de nogueira com veios';
      const diamond=new T.BoxGeometry(.007,.133,.133).rotateX(Math.PI/4);
      K.inst(diamond,metal,panels.map(([x,y,z])=>[x+.030,y,z]),
        {parent:counter,cast:false}).name='Marchetaria de losangos de latão';
      K.inst(diamond,reliefWood,panels.map(([x,y,z])=>[x+.033,y,z,0,[1,.78,.78]]),
        {parent:counter,cast:false}).name='Miolo de madeira dos losangos';
      const bead=new T.SphereGeometry(.018,9,5).scale(.32,1,1);
      K.inst(bead,metal,panels.map(([x,y,z])=>[x+.039,y,z]),{parent:counter,cast:false})
        .name='Botões redondos de latão';
      K.add(new T.CylinderGeometry(.014,.014,4.20,10).rotateX(Math.PI/2),metal,
        .529,.159,0,{parent:counter,cast:false}).name='Descanso de pés em latão';
      K.inst(new T.CylinderGeometry(.022,.022,.046,8).rotateZ(Math.PI/2),metal,
        [-1.906,0,1.906].map(z=>[.512,.159,z]),{parent:counter,cast:false})
        .name='Três suportes do descanso de pés';
      K.col(cx+.4,-5.15,cx+1.5,-.65);

      const shelves=K.group(-14.05,0,-2.9);
      shelves.name='Estante do bacaro';
      K.add(panel(.354,2.536,4.546,.026),frame,-.254,1.300,0,{parent:shelves})
        .name='Fundo de madeira encaixado entre os montantes';
      const backing=Array.from({length:18},(_,i)=>[-.071,1.309,(i-8.5)*.248]);
      K.inst(panel(.035,2.39,.238,.009),inlayWood,backing,{parent:shelves,cast:false})
        .name='Dezoito tábuas com juntas da estante';
      const posts=[-2.22,0,2.22].map(z=>[-.050,1.37,z]);
      K.inst(panel(.237,2.42,.074,.021),reliefWood,posts,{parent:shelves})
        .name='Três montantes de madeira com quinas moldadas';
      K.add(panel(.382,.071,4.579,.028),moulding,.004,2.613,0,{parent:shelves})
        .name='Cornija em madeira acima da estante';
      K.add(panel(.410,.040,4.599,.026),reliefWood,-.006,2.664,0,{parent:shelves})
        .name='Remate superior da cornija';
      K.add(new T.BoxGeometry(.024,.018,4.35),K.glow(0xffb060,2.35),.171,2.564,0,
        {parent:shelves,cast:false}).name='Friso luminoso sob a cornija';
      const rows=[1.25,1.75,2.25];
      K.inst(panel(.402,.035,4.378,.009),frame,rows.map(y=>[-.065,y,0]),{parent:shelves})
        .name='Prateleiras onde assentam as garrafas';
      K.inst(panel(.024,.043,4.411,.009),reliefWood,rows.map(y=>[.139,y,0]),
        {parent:shelves,cast:false}).name='Três bordos moldurados das prateleiras';

      const palettes=[0xc97a44,0x528066,0x895456,0xc5a26f,0xad7c38];
      const bottleFinish=K.mat(0xffffff,{roughness:.23,metalness:.11,
        emissive:0x936a4a,emissiveIntensity:.13});
      const sealFinish=K.mat(0xffffff,{roughness:.52,metalness:.13,
        emissive:0x5f3731,emissiveIntensity:.21});
      const labelTex=K.canvasTex(256,256,(g,w,h)=>{
        g.fillStyle='#e4c391';g.fillRect(0,0,w,h);
        for(const [i,[title,subtitle,color]] of [
          ['AMARO','VENEZIA','#562d2c'],['VERMUT','ROSSO','#71302b'],['ROSOLIO','DI LAGUNA','#31534c'],
        ].entries()){
          const y=i*64;
          g.strokeStyle=color;g.lineWidth=2;g.strokeRect(11,y+5,w-22,54);
          g.fillStyle=color;g.textAlign='center';g.font='bold 30px Georgia';g.fillText(title,w/2,y+31);
          g.font='bold 13px Georgia';g.fillText(subtitle,w/2,y+49);
        }
      });
      const labelFinish=K.texMat(labelTex,{roughness:.84,
        emissive:0x9b7c5c,emissiveIntensity:.29});
      const types=[
        {r:.041,neck:.014,top:.268,y:.104,h:.071,color:0x95553d,contour:[[0,.004],[.028,.003],[.037,0],
          [.041,.011],[.040,.024],[.040,.151],[.038,.170],[.029,.189],[.015,.210],[.014,.257],[.016,.263],[.015,.268],[0,.268]]},
        {r:.043,neck:.014,top:.222,y:.091,h:.065,color:0x9b503c,contour:[[0,.005],[.035,.003],[.041,0],
          [.043,.014],[.042,.029],[.042,.132],[.037,.152],[.023,.167],[.014,.184],[.014,.209],[.016,.218],[.015,.222],[0,.222]]},
        {r:.033,neck:.012,top:.296,y:.128,h:.081,color:0x77815a,contour:[[0,.004],[.027,.003],[.031,0],
          [.033,.012],[.032,.026],[.032,.205],[.025,.227],[.018,.244],[.011,.258],[.011,.286],[.013,.291],[.013,.296],[0,.296]]},
      ];
      const shade=new T.Color();
      for(const [i,bottle] of types.entries()){
        const spots=[],positions=[],colors=[];
        for(const [level,y] of rows.entries())for(let j=0;j<18;j++){
          if((j+level*2)%types.length!==i)continue;
          const dx=.016*Math.cos(j*2.3+level),z=-2.09+j*.24;
          spots.push([dx,y+.022,z]);positions.push([dx,y+.022,z,Math.sin(j*2.1+level)*.16]);
          colors.push(palettes[(j*3+level)%palettes.length]);
        }
        const body=new T.LatheGeometry(bottle.contour.map(([r,y])=>new T.Vector2(r,y)),13);
        const glass=K.inst(body,bottleFinish,spots,{parent:shelves,cast:false});
        glass.name='Garrafas de vidro da prateleira, perfil '+(i+1);
        colors.forEach((c,k)=>glass.setColorAt(k,shade.set(c)));
        glass.instanceColor.needsUpdate=true;
        const seal=new T.CylinderGeometry(bottle.neck+.002,bottle.neck+.003,.019,9)
          .translate(0,bottle.top-.003,0);
        const caps=K.inst(seal,sealFinish,spots,{parent:shelves,cast:false});
        caps.name='Lacres das garrafas, perfil '+(i+1);
        spots.forEach((_,k)=>caps.setColorAt(k,shade.set(k%4===0?0xd6aa7a:bottle.color)));
        caps.instanceColor.needsUpdate=true;
        const paper=new T.CylinderGeometry(bottle.r+.001,bottle.r+.001,bottle.h,10,1,true,
          Math.PI/2-.985,1.97).translate(0,bottle.y,0);
        const uv=paper.attributes.uv;
        for(let j=0;j<uv.count;j++)uv.setY(j,1-(i*64+2+(1-uv.getY(j))*60)/256);
        K.inst(paper,labelFinish,positions,{parent:shelves,cast:false}).name='Rótulos curvos, perfil '+(i+1);
      }
      const plaque=K.group(-14.2,3.05,-2.9,0,shelves.parent);
      plaque.name='Moldura do letreiro do bacaro';
      K.add(panel(.083,.900,2.602,.047),moulding,0,0,0,{parent:plaque});
      K.add(panel(.028,.780,2.488,.031),metal,.051,0,0,{parent:plaque});
      K.add(panel(.021,.700,2.389,.026),oakDark,.067,0,0,{parent:plaque});
      // Garrafa com vidro, líquido, lacre e rótulo no balcão.
      const aperitif = K.group(cx + 0.85, 1.16, -2.2);
      aperitif.name = 'Garrafa do bacaro';
      const apGlass = K.mat(0xffbc87, { transparent: true, opacity: 0.38, roughness: 0.13, depthWrite: false });
      const apOrange = K.mat(0xe75816, { roughness: 0.24, emissive: 0xd44208, emissiveIntensity: 0.37 });
      const ap = K.lathe([[0, 0.014], [0.047, 0.014], [0.058, 0.031], [0.058, 0.186],
        [0.050, 0.229], [0.033, 0.263], [0.019, 0.280], [0.018, 0.31], [0, 0.31]],
        apOrange, 0, 0, 0, { parent: aperitif, cast: false }, 12);
      ap.name = 'Líquido do aperitivo';
      K.lathe([[0, 0], [0.056, 0], [0.065, 0.02], [0.064, 0.193], [0.058, 0.229],
        [0.044, 0.253], [0.023, 0.281], [0.022, 0.351], [0.018, 0.352], [0.017, 0.25], [0, 0.23]],
        apGlass, 0, 0, 0, { parent: aperitif, cast: false }, 12);
      const apCap = K.mat(0xc12224, { metalness: 0.42, roughness: 0.37 });
      K.cyl(0.024, 0.024, 0.048, apCap, 0, 0.355, 0, { parent: aperitif, cast: false }, 12);
      K.cyl(0.025, 0.025, 0.006, K.brass, 0, 0.334, 0, { parent: aperitif, cast: false }, 12);
      K.add(new T.CylinderGeometry(0.065, 0.065, 0.09, 10, 1, true, -1.04, 2.08),
        K.texMat(K.canvasTex(128, 96, (c, w, h) => {
          c.fillStyle = '#efd9a4'; c.fillRect(0, 0, w, h);
          c.strokeStyle = '#b64a28'; c.lineWidth = 2; c.strokeRect(4, 4, w - 8, h - 8);
          c.fillStyle = '#9e321a'; c.textAlign = 'center'; c.font = 'bold 23px Georgia'; c.fillText('APEROL', 64, 52);
          c.font = '11px Georgia'; c.fillText('APERITIVO', 64, 70);
        }), { roughness: 0.66 }), 0, 0.137, 0, { parent: aperitif, cast: false, ry: 0.72 });
      const service=K.group();
      service.name='Serviço de spritz e crostini';
      const spritz=K.mat(0xdb772b,{roughness:.27,emissive:0xe76522,emissiveIntensity:.39});
      const glass=K.mat(0xffe3c3,{roughness:.14,transparent:true,opacity:.32,depthWrite:false});
      const glint=K.mat(0xffecd6,{roughness:.20,transparent:true,opacity:.58,depthWrite:false});
      const iceFinish=K.mat(0xffd9b3,{roughness:.37,emissive:0xf3bf8b,emissiveIntensity:.17});
      const crust=K.vcol({roughness:.92,emissive:0xa2643e,emissiveIntensity:.27});
      const porcelain=K.mat(0xe3d6ac,{roughness:.44,emissive:0xcdb388,emissiveIntensity:.24});
      const foodFinish=K.vcol({roughness:.81,emissive:0xa36243,emissiveIntensity:.32});
      const mould=(contour,sides)=>new T.LatheGeometry(contour.map(p=>new T.Vector2(...p)),sides);
      const plate=mould([[0,0],[.057,0],[.064,.002],[.070,.007],[.094,.012],
        [.106,.020],[.111,.025],[.108,.029],[.100,.030],[.087,.023],[.067,.015],[0,.014]],24);
      const plateBand=new T.TorusGeometry(.101,.0015,4,28).rotateX(-Math.PI/2).translate(0,.028,0);
      const breadBody=K.juntar([
        [mould([[0,0],[.021,0],[.031,.004],[.035,.010],[.034,.017],[.029,.022],[0,.022]],13)
          .scale(1,1,.77),0xb78149],
        [mould([[0,.021],[.025,.021],[.029,.023],[.026,.025],[0,.026]],13).scale(1,1,.78),0xe2ac65],
      ]);
      const plates=[],bread=[],toppings=[];
      for(let i=0;i<5;i++){
        const x=cx+.9,z=-4.6+i*.33;
        plates.push([x,counterSurface,z]);
        for(let j=0;j<3;j++){
          const a=j*2.12+i,px=x+Math.sin(a)*.049,pz=z+Math.cos(a)*.049;
          bread.push([px,1.174,pz,a]);
          for(const side of [-1,1]){
            const fill=new T.IcosahedronGeometry(.019,1).scale(.87,.37,.59)
              .rotateY(a+side*.4).translate(px+side*.010,1.202,pz+side*.006);
            toppings.push([fill,[0x9d4540,0x4e6232,0xd2ab57][(i+j)%3]]);
          }
          toppings.push([new T.IcosahedronGeometry(.010,0).scale(.38,.23,1)
            .rotateY(a+.39).translate(px,1.207,pz),0x66834a]);
        }
      }
      K.inst(plate,porcelain,plates,{parent:service,cast:false}).name='Cinco pires de porcelana torneados';
      K.inst(plateBand,metal,plates,{parent:service,cast:false}).name='Filetes dos cinco pires';
      K.inst(breadBody,crust,bread,{parent:service,cast:false}).name='Quinze crostini com crosta e miolo';
      K.merge(toppings,foodFinish,{parent:service,cast:false}).name='Tomate, ervas e cobertura dos crostini';

      const tumbler=mould([[0,0],[.028,0],[.034,.004],[.036,.010],[.043,.074],[.046,.094],
        [.046,.104],[.043,.107],[.040,.104],[.040,.095],[.036,.070],[.029,.017],[0,.015]],18);
      const lip=new T.TorusGeometry(.0432,.0019,5,20).rotateX(-Math.PI/2).translate(0,.104,0);
      const pour=mould([[0,.016],[.028,.016],[.032,.032],[.037,.068],[.037,.077],
        [.035,.080],[0,.079]],18);
      const orange=new T.CylinderGeometry(.023,.023,.006,14,1,false,0,Math.PI).rotateX(Math.PI/2);
      const center=new T.CylinderGeometry(.0198,.0198,.0066,14,1,false,0,Math.PI).rotateX(Math.PI/2);
      const citrus=K.juntar([[orange,0xf3a944],[center,0xffc86c],
        [new T.SphereGeometry(.0041,6,4).scale(.66,1,.80).translate(0,.001,.004),0xf3dd9a]]);
      const garnishFinish=K.vcol({roughness:.68,emissive:0xb36f46,emissiveIntensity:.28});
      const cube=panel(.020,.022,.018,.004);
      const cubes=[],drinks=[],wedges=[];
      for(let i=0;i<4;i++){
        const x=cx+1.28,z=-3.9+i*.5;
        drinks.push([x,counterSurface,z]);
        wedges.push([x+.032,1.248,z+.010,i*.28,1,.49]);
        cubes.push([x+.013,1.247,z-.009,i*.3,1,.24,-.23],[x-.011,1.240,z+.011,-i*.42,1,.39,.27]);
      }
      K.inst(pour,spritz,drinks,{parent:service,cast:false}).name='Bebida e menisco dos quatro spritz';
      const tumblers=K.inst(tumbler,glass,drinks,{parent:service,cast:false});
      tumblers.name='Quatro copos de vidro com paredes internas';tumblers.renderOrder=4;
      const lips=K.inst(lip,glint,drinks,{parent:service,cast:false});
      lips.name='Bordas altas dos copos';lips.renderOrder=5;
      K.inst(cube,iceFinish,cubes,{parent:service,cast:false}).name='Oito cubos de gelo partidos';
      K.inst(citrus,garnishFinish,wedges,{parent:service,cast:false}).name='Quatro meias-luas de laranja';
      K.sign('BACARO', 2.2, 0.55, -14.105, 3.08, -2.9, { ry: Math.PI / 2, neon: true, color: '#ffcf86', font: 'Georgia, serif', size: 92, k: 2.0 });
      K.plight(-12.5, 2.4, -2.9, 0xffad5c, 2.0, 7);
      const apLight = K.plight(cx + 0.85, 1.5, -2.2, 0xff5a10, 0, 2.5);
      K.tell('aperol', (live) => {
        ap.material = K.glow(0xff7a2a, 2.4);
        apLight.intensity = 0.9;
        if (live) K.anim(1, e => aperitif.scale.setScalar(1 + Math.sin(e * 18) * 0.06));
      }, () => { ap.material = apOrange; apLight.intensity = 0; aperitif.scale.setScalar(1); });
      [-4.6, -3.7, -2.8, -1.9, -1.1].forEach(z => K.slot(cx + 1.95, z, cx + 1, z, 'bar'));
      const stoolStem=new T.LatheGeometry([[0,0],[.106,0],[.143,.006],[.149,.018],
        [.147,.030],[.129,.048],[.079,.064],[.052,.087],[.044,.119],[.035,.145],
        [.032,.259],[.038,.269],[.038,.279],[.032,.288],[.032,.529],[.043,.548],
        [.048,.576],[.041,.607],[.065,.651],[.079,.669],[.076,.684],[0,.685]]
        .map(p=>new T.Vector2(...p)),18);
      const cushion=new T.LatheGeometry([[0,0],[.149,0],[.170,.008],[.181,.019],
        [.185,.033],[.181,.048],[.169,.061],[.138,.071],[.079,.074],[0,.075]]
        .map(p=>new T.Vector2(...p)),24);
      const piping=new T.TorusGeometry(.183,.0042,5,24).rotateX(-Math.PI/2).translate(0,.032,0);
      const trim=K.mat(0x9e463f,{roughness:.89,emissive:0x6d2627,emissiveIntensity:.32});
      const pedal=new T.CylinderGeometry(.009,.010,.093,8).rotateZ(Math.PI/2).translate(.074,.263,0);
      for(const z of [-4.6,-3.7,-2.8,-1.9]){
        const stool=K.group(cx+1.75,0,z+.45);
        stool.name='Banqueta do bacaro';
        K.add(stoolStem,K.brass,0,0,0,{parent:stool}).name='Base e fuste torneados em latão';
        K.add(cushion,velvet,0,.680,0,{parent:stool}).name='Assento convexo de veludo';
        K.add(piping,trim,0,.680,0,{parent:stool,cast:false}).name='Vivo costurado no assento';
        K.torus(.113,.012,K.brass,0,.263,0,{parent:stool,rx:Math.PI/2},5,16)
          .name='Aro de apoio para os pés';
        K.inst(pedal,K.brass,[0,2.094,4.188].map(angle=>[0,0,0,angle]),
          {parent:stool,cast:false}).name='Três raios de união do aro';
      }
    }

    // ------------------------------------------------------------ palco do quarteto (esquerda)
    { const px = -10.2, pz = 2.8;
      const riser=K.group(px,0,pz);
      riser.name='Tablado do quarteto';
      K.add(MIRA_BEVELED_PANEL(T,5.0,.30,3.40,.029),oakDark,0,.15,0,{parent:riser})
        .name='Base chanfrada de nogueira';
      const apron=[];
      for(const side of [-1,1]){
        for(let j=0;j<8;j++){
          const x=-2.16+j*.617;
          apron.push([MIRA_BEVELED_PANEL(T,.596,.188,.036,.012)
            .translate(x,.152,side*1.692),j%2?0x724a32:0x5f3b2b]);
        }
      }
      K.merge(apron,K.vcol({roughness:.71}),{parent:riser,cast:false})
        .name='Saia de madeira do palco em painéis';
      const velvetRug=K.mat(0x702735,{roughness:.96});
      const carpet=MIRA_BEVELED_PANEL(T,5.09,.036,3.50,.017);
      K.add(carpet,velvetRug,0,.310,0,{parent:riser,cast:false}).name='Tapete do quarteto com borda arredondada';
      K.merge([
        [MIRA_BEVELED_PANEL(T,4.91,.012,.025,.004).translate(0,.329,-1.684),0xb19061],
        [MIRA_BEVELED_PANEL(T,4.91,.012,.025,.004).translate(0,.329,1.684),0xb19061],
        [MIRA_BEVELED_PANEL(T,.024,.012,3.34,.003).translate(-2.435,.329,0),0xb19061],
        [MIRA_BEVELED_PANEL(T,.024,.012,3.34,.003).translate(2.435,.329,0),0xb19061]
      ],K.vcol({roughness:.89}),{parent:riser,cast:false}).name='Galeria de linha dourada do tapete';
      K.col(px - 2.5, pz - 1.7, px + 2.5, pz + 1.7);
      // cadeiras, estantes de partitura, violoncelo apoiado
      [[-11.8, 3.5], [-10.4, 3.9], [-12.4, 2.0]].forEach(([x, z]) => K.chair(x, z, 0.5, { y: 0.3, seat: velvet, frame: oakDark }));
      const scorePaper = K.canvasTex(256, 160, (c, w, h) => {
        c.fillStyle = '#eee0bb'; c.fillRect(0, 0, w, h);
        c.fillStyle = '#2c2523'; c.font = 'bold 15px Georgia'; c.textAlign = 'center';
        c.fillText('VIVALDI', w / 2, 22);
        c.strokeStyle = '#413631'; c.lineWidth = 1.6;
        for (let row = 0; row < 3; row++) {
          const y = 42 + row * 38;
          for (let line = 0; line < 5; line++) {
            c.beginPath(); c.moveTo(16, y + line * 4); c.lineTo(w - 16, y + line * 4); c.stroke();
          }
          for (let n = 0; n < 14; n++) {
            const x = 23 + n * 15, yn = y + ((n * 7 + row * 3) % 10) * 2;
            c.beginPath(); c.ellipse(x, yn, 3.4, 2.4, -0.34, 0, Math.PI * 2); c.fill();
            c.beginPath(); c.moveTo(x + 2, yn); c.lineTo(x + 2, yn - 12); c.stroke();
          }
        }
      });
      const scoreMat = K.texMat(scorePaper, { roughness: 0.83, side: T.DoubleSide });
      const movedScoreMat = K.texMat(scorePaper, { color: 0xf08083, roughness: 0.83, side: T.DoubleSide });
      const deskGeo = MIRA_BEVELED_PANEL(T, 0.45, 0.31, 0.019, 0.023);
      const paperGeo = (() => {
        const geo = new T.PlaneGeometry(0.402, 0.28, 8, 3);
        const pos = geo.attributes.position;
        for (let i = 0; i < pos.count; i++) {
          const x = pos.getX(i) / 0.2, y = pos.getY(i) / 0.14;
          pos.setZ(i, 0.016 * Math.abs(x) ** 3 * (0.45 + 0.55 * y ** 2));
        }
        geo.computeVertexNormals();
        return geo;
      })();
      const stand = (x, z, ry) => {
        const g = K.group(x, 0.3, z, ry);
        g.name = 'Estante de partitura';
        K.cyl(0.012, 0.018, 0.99, K.iron, 0, 0.504, 0, { parent: g }, 7);
        K.cyl(0.022, 0.022, 0.055, K.brass, 0, 0.54, 0, { parent: g }, 7);
        for (let i = 0; i < 3; i++) {
          const a = i * Math.PI * 2 / 3;
          K.box(0.028, 0.021, 0.26, K.iron, Math.sin(a) * 0.12, 0.035, Math.cos(a) * 0.12, { parent: g, ry: a });
        }
        const desk = K.group(0, 1.08, 0, 0, g);
        desk.rotation.x = -0.4;
        K.add(deskGeo, K.iron, 0, 0, 0, { parent: desk });
        K.box(0.438, 0.023, 0.052, K.iron, 0, -0.153, 0.017, { parent: desk });
        const sheet = K.add(paperGeo, scoreMat, 0, 0.008, 0.014, { parent: desk, cast: false });
        sheet.name = 'Papel da partitura';
        return sheet;
      };
      const sheet = stand(-8.6, 2.4, -1.3);
      sheet.parent.parent.name = 'Partitura do quarteto';
      stand(-11.2, 2.2, 0.4); stand(-12.0, 3.2, 0.9);
      // Violoncelo com bojo contínuo, cavalete, cravelhas e estante própria.
      const cel = K.group(-12.1, 0.33, 3.8, 0.5);
      cel.name = 'Violoncelo do quarteto';
      const wood = K.mat(0x8c3e21, { metalness: 0.08, roughness: 0.38 });
      const ebony = K.mat(0x2c201b, { roughness: 0.51 });
      const scale = new T.Shape();
      scale.moveTo(0,0.825);
      scale.bezierCurveTo(0.162,0.825,0.213,0.731,0.161,0.609);
      scale.bezierCurveTo(0.121,0.536,0.093,0.513,0.141,0.444);
      scale.bezierCurveTo(0.210,0.368,0.251,0.334,0.213,0.247);
      scale.bezierCurveTo(0.181,0.144,0.076,0.115,0,0.116);
      scale.bezierCurveTo(-0.076,0.115,-0.181,0.144,-0.213,0.247);
      scale.bezierCurveTo(-0.251,0.334,-0.210,0.368,-0.141,0.444);
      scale.bezierCurveTo(-0.093,0.513,-0.121,0.536,-0.161,0.609);
      scale.bezierCurveTo(-0.213,0.731,-0.162,0.825,0,0.825); scale.closePath();
      const celloBody = new T.ExtrudeGeometry(scale,{depth:0.119,bevelEnabled:true,bevelSize:0.017,
        bevelThickness:0.016,bevelSegments:1,curveSegments:7}).translate(0,0,-0.0595);
      K.add(celloBody,wood,0,0,0,{parent:cel});
      for (const ry of [0,Math.PI/2]) K.box(0.42,0.025,0.047,K.iron,0,0.014,-0.065,{parent:cel,ry});
      K.cyl(0.014,0.016,0.97,K.iron,0,0.502,-0.16,{parent:cel},7);
      K.box(0.088,0.041,0.16,K.iron,0,0.11,-0.04,{parent:cel});
      K.box(0.075,0.029,0.14,K.iron,0,0.989,-0.08,{parent:cel});
      K.cyl(0.006,0.006,0.145,K.iron,0,0.072,0,{parent:cel},5);
      K.add(MIRA_BEVELED_PANEL(T,0.067,0.644,0.039,0.011),ebony,0,0.971,0.073,{parent:cel,rx:0.04});
      K.box(0.06,0.207,0.064,wood,0,1.35,0.002,{parent:cel});
      K.torus(0.037,0.012,wood,0,1.46,0.001,{parent:cel,ry:Math.PI/2},6,12);
      for (let i=0;i<4;i++) K.cyl(0.015,0.010,0.064,ebony,0,1.287+i*0.035,0.004,
        {parent:cel,rz:Math.PI/2},6);
      K.add(MIRA_BEVELED_PANEL(T,0.088,0.036,0.037,0.013),K.mat(0xc9a471,{roughness:0.8}),
        0,0.432,0.093,{parent:cel});
      K.add(MIRA_BEVELED_PANEL(T,0.063,0.114,0.027,0.014),ebony,0,0.215,0.091,{parent:cel});
      for (const x of [-0.014,-0.0046,0.0046,0.014])
        K.box(0.002,1.080,0.002,K.mat(0xcac0a6),x,0.787,0.110,{parent:cel,cast:false});
      for (const sign of [-1,1]) {
        const fs = new T.CatmullRomCurve3([new T.Vector3(sign*0.102,0.475,0.077),new T.Vector3(sign*0.115,0.441,0.077),
          new T.Vector3(sign*0.091,0.404,0.077),new T.Vector3(sign*0.080,0.382,0.077)]);
        K.add(new T.TubeGeometry(fs,6,0.0045,5,false),ebony,0,0,0,{parent:cel,cast:false});
      }

      // Harpa com pescoço curvo e cordas presas nas duas extremidades.
      const hp = K.group(-7.95,0.3,3.9,-0.6);
      hp.name = 'Harpa do quarteto';
      const harpWood = K.mat(0xaa7542,{roughness:0.48,metalness:0.16});
      K.add(MIRA_BEVELED_PANEL(T,0.83,0.081,0.238,0.032),harpWood,0.351,0.043,0,{parent:hp});
      K.lathe([[0,0],[0.062,0],[0.057,0.066],[0.041,0.122],[0.041,1.58],[0.068,1.65],
        [0.045,1.697],[0,1.697]],gilt,0,0.072,0,{parent:hp},10);
      const beam = new T.Shape();
      beam.moveTo(0.010,1.721);
      beam.quadraticCurveTo(0.208,1.822,0.35,1.671);
      beam.quadraticCurveTo(0.61,1.475,0.757,1.449);
      beam.lineTo(0.775,1.355);
      beam.quadraticCurveTo(0.58,1.383,0.325,1.558);
      beam.quadraticCurveTo(0.201,1.699,0.010,1.641); beam.closePath();
      const neck = new T.ExtrudeGeometry(beam,{depth:0.08,bevelEnabled:true,bevelSize:0.012,
        bevelThickness:0.012,bevelSegments:1,curveSegments:8}).translate(0,0,-0.04);
      K.add(neck,harpWood,0,0,0,{parent:hp});
      const soundboard = new T.Shape();
      soundboard.moveTo(0.672,0.097); soundboard.lineTo(0.797,0.093);
      soundboard.quadraticCurveTo(0.635,0.62,0.31,1.665);
      soundboard.lineTo(0.242,1.648); soundboard.quadraticCurveTo(0.459,0.77,0.672,0.097); soundboard.closePath();
      const plank = new T.ExtrudeGeometry(soundboard,{depth:0.107,bevelEnabled:true,bevelSize:0.016,
        bevelThickness:0.016,bevelSegments:1,curveSegments:6}).translate(0,0,-0.0535);
      K.add(plank,gilt,0,0,0,{parent:hp});
      for (let i=0;i<11;i++) {
        const t=i/10,x=0.254+0.48*t,y0=1.68-1.63*t,y1=1.69-0.318*t,ylo=Math.max(0.1,y0-0.055);
        const strings = K.mat(i%4===0?0xb66e47:0xe4d3a8,{roughness:0.54});
        K.box(0.0032,y1-ylo,0.0032,strings,x,(y1+ylo)/2,0.026,{parent:hp,cast:false});
      }
      for(const [x,z] of [[-12.4,1.4],[-8,1.4]]) candleholder(x,0.3,z,{arms:5,height:1.57,radius:0.16});
      K.plight(-10.2, 2.4, 2.4, 0xffb870, 1.6, 7);
      K.tell('partitura', (live) => {
        sheet.material = movedScoreMat;
        if (live) K.anim(0.8, e => { sheet.rotation.y = Math.sin(e * Math.PI) * 1.2; });
      }, () => { sheet.material = scoreMat; sheet.rotation.y = 0; });
      // plateia em pé na frente do palco
      [[-11.5, 5.2], [-10, 5.4], [-8.5, 5.2], [-7.2, 4.6]].forEach(([x, z]) => K.slot(x, z, -10.2, 2.8, 'view'));
    }

    // Poço em pedra lavrada, com interior rebaixado e balde de aduelas.
    const bucket = (() => {
      const g = K.group(0, 0, -2);
      g.name = 'Poço veneziano';
      const stone = K.canvasTex(128, 128, (ctx, w, h) => {
        const random = K.rng(427);
        ctx.fillStyle = '#d7c9ae'; ctx.fillRect(0, 0, w, h);
        for (let i = 0; i < 195; i++) {
          ctx.fillStyle = i % 3 ? 'rgba(85,66,48,.09)' : 'rgba(255,246,221,.25)';
          ctx.beginPath();
          ctx.ellipse(random() * w, random() * h, 1 + random() * 6, 0.3 + random() * 1.1, 0.27, 0, Math.PI * 2);
          ctx.fill();
        }
        ctx.strokeStyle = 'rgba(82,69,51,.30)'; ctx.lineWidth = 1.1;
        for (let i = 0; i < 8; i++) {
          const x = (i + 0.5) * w / 8;
          ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, h); ctx.stroke();
        }
      }, [1, 1]);
      const carved = K.texMat(stone, { relief: 0.39, roughness: 0.77 });
      const wellStone = K.mat(0xd2c0a3, { roughness: 0.83 });
      const wornStone = K.mat(0xc3af90, { roughness: 0.89 });
      K.lathe([[0, 0], [1.055, 0], [1.079, 0.032], [1.03, 0.105], [0.952, 0.128],
        [0.83, 0.134], [0.811, 0.201], [0, 0.201]], carved, 0, 0, 0, { parent: g }, 8);
      K.lathe([[0.74, 0.19], [0.81, 0.23], [0.774, 0.31], [0.735, 0.49],
        [0.734, 0.79], [0.762, 0.975], [0.791, 1.04]], carved, 0, 0, 0, { parent: g }, 8);
      K.lathe([[0.75, 1.013], [0.797, 1.032], [0.833, 1.087], [0.83, 1.148],
        [0.799, 1.182], [0.60, 1.182], [0.562, 1.14], [0.552, 0.884],
        [0.52, 0.744], [0, 0.744]], wellStone, 0, 0, 0, { parent: g }, 8);
      K.add(new T.CircleGeometry(0.547, 16).rotateX(-Math.PI / 2),
        K.mat(0x183437, { roughness: 0.24, metalness: 0.26 }), 0, 0.755, 0, { parent: g, cast: false });
      const reliefFrame = new T.TorusGeometry(0.175, 0.025, 5, 16);
      const petal = new T.SphereGeometry(0.068, 6, 4).scale(0.6, 1.05, 0.27);
      for (let k = 0; k < 4; k++) {
        const angle = k * Math.PI / 2 + Math.PI / 8;
        const crest = K.group(Math.cos(angle) * 0.696, 0.64, Math.sin(angle) * 0.696, Math.PI / 2 - angle, g);
        K.cyl(0.177, 0.177, 0.026, wornStone, 0, 0, 0.016, { parent: crest, rx: Math.PI / 2 }, 12);
        K.add(reliefFrame, wellStone, 0, 0, 0.031, { parent: crest });
        for (let i = 0; i < 4; i++) {
          const turn = i * Math.PI / 2;
          K.add(petal, wellStone, Math.sin(turn) * 0.067, Math.cos(turn) * 0.067, 0.042,
            { parent: crest, rz: -turn });
        }
        K.sphere(0.038, wornStone, 0, 0, 0.061, { parent: crest }, 7, 4);
      }
      for (const sign of [-1, 1]) {
        const x = sign * 0.62;
        K.cyl(0.021, 0.038, 1.45, K.iron, x, 1.885, 0, { parent: g }, 6);
        K.cyl(0.063, 0.048, 0.067, K.iron, x, 1.19, 0, { parent: g }, 8);
        K.add(new T.TorusGeometry(0.13, 0.014, 5, 12, Math.PI * 1.7), K.iron,
          sign * 0.477, 2.43, 0, { parent: g, rz: -sign * 0.62 });
      }
      K.add(new T.TorusGeometry(0.62, 0.028, 6, 24, Math.PI), K.iron, 0, 2.59, 0, { parent: g });
      K.cyl(0.084, 0.084, 0.061, K.iron, 0, 2.965, 0, { parent: g, rx: Math.PI / 2 }, 10);
      K.torus(0.071, 0.014, K.brass, 0, 2.965, 0.032, { parent: g });
      const rope = K.cyl(0.008, 0.008, 1, K.mat(0xa98a55, { roughness: 0.95 }), 0, 2.4, 0,
        { parent: g, cast: false }, 5);
      const b = K.group(0, 1.85, 0, 0, g);
      b.name = 'Balde do poço';
      K.lathe([[0, -0.095], [0.094, -0.095], [0.101, -0.071], [0.126, 0.105],
        [0.106, 0.105], [0.085, -0.069], [0, -0.069]], K.mat(0x8f6039, { roughness: 0.81 }),
        0, 0, 0, { parent: b }, 9);
      for (const [r, y] of [[0.115, 0.072], [0.097, -0.058]]) K.add(
        new T.TorusGeometry(r, 0.012, 5, 10).rotateX(Math.PI / 2), K.iron, 0, y, 0, { parent: b });
      K.add(new T.TorusGeometry(0.125, 0.009, 5, 10, Math.PI), K.iron, 0, 0.092, 0, { parent: b });
      K.colR(0, -2, 0.85);
      return { b, rope };
    })();
    const setBucket = (y) => { bucket.b.position.y = y; bucket.rope.scale.y = (2.95 - y) / 1; bucket.rope.position.y = (2.95 + y) / 2; };
    setBucket(1.85);
    K.tell('poco', (live) => { if (live) K.anim(1.6, e => setBucket(1.85 - e * 0.95)); else setBucket(0.9); }, () => setBucket(1.85));
    K.ringSlots(0, -2.0, 6, 1.5, 'talk', 0, 0.9);

    // ------------------------------------------------------------ pista de dança com arco dourado e lustre de Murano
    {
      const onyx = K.mat(0x342a2b,{roughness:0.46,metalness:0.08});
      const medallion = K.canvasTex(512,512,(c,w,h) => {
        c.fillStyle='#e8d6ba'; c.fillRect(0,0,w,h);
        c.translate(w/2,h/2);
        for (let i=0;i<16;i++) {
          c.save(); c.rotate(i*Math.PI/8);
          c.fillStyle=i%2?'#43252b':'#a47a54';
          c.beginPath(); c.moveTo(0,0);c.lineTo(28,212);c.quadraticCurveTo(1,233,-28,212);c.closePath();c.fill();
          c.strokeStyle='#e1bd85'; c.globalAlpha=0.42;c.lineWidth=1.4;c.stroke();
          c.restore();
        }
        c.fillStyle='#c9a06c'; c.beginPath();c.arc(0,0,41,0,Math.PI*2);c.fill();
        for (const [radius,color,width] of [[37,'#4d2f32',2.5],[217,'#5e3734',2.7],[232,'#ad7a4d',3],[241,'#473031',9]]) {
          c.strokeStyle=color; c.lineWidth=width; c.beginPath(); c.arc(0,0,radius,0,Math.PI*2); c.stroke();
        }
        const rng=K.rng(223);
        c.strokeStyle='rgba(87,63,52,.17)'; c.lineWidth=0.8;
        for (let i=0;i<70;i++) {
          const x=(rng()-0.5)*496,y=(rng()-0.5)*496;
          c.beginPath();c.moveTo(x,y);c.bezierCurveTo(x+27,y-33,x+69,y-26,x+105,y-66);c.stroke();
        }
      });
      K.add(new T.CircleGeometry(3.0,64).rotateX(-Math.PI/2),K.texMat(medallion,{
        relief:0.12,roughness:0.46,metalness:0.04,envMapIntensity:0.49
      }),5.0,0.015,2.6,{cast:false});
      K.add(new T.RingGeometry(2.935,3.025,64).rotateX(-Math.PI/2),onyx,5.0,0.017,2.6,{cast:false});
      for (let i=0;i<4;i++) for (let j=0;j<4;j++) {
        const x=3.2+i*1.2,z=0.9+j*1.15;
        if (Math.hypot(x-5,z-2.6)<2.6) K.slot(x,z,5.0,2.6,'dance');
      }
    }
    const arch = K.group(5.0, 0, 2.6);
    arch.name = 'Arco da pista de dança';
    const archGold = K.mat(0xa57b3c, { roughness: 0.42, metalness: 0.67 });
    for (const sign of [-1,1]) {
      const x=sign*4;
      K.lathe([[0,0],[0.226,0],[0.227,0.075],[0.179,0.16],[0.167,0.24],[0.11,0.31],[0.103,0.4],
        [0.089,0.76],[0.079,3.76],[0.117,4.30],[0.122,4.40],[0.094,4.58],[0,4.61]],
        archGold,x,0,0,{parent:arch},12);
      for (const [radius,y] of [[0.113,0.41],[0.090,3.74],[0.120,4.3]]) K.torus(radius,0.012,gilt,x,y,0,
        {parent:arch,rx:Math.PI/2},5,12);
      K.colR(5.0+x,2.6,0.22);
    }
    K.add(new T.TorusGeometry(4.0,0.079,7,44,Math.PI),archGold,0,4.6,0,{parent:arch,s:[1,0.35,1]});
    K.add(new T.TorusGeometry(3.94,0.021,5,42,Math.PI),gilt,0,4.583,0.057,{parent:arch,s:[1,0.35,1],cast:false});
    // fios de luz em leque partindo do topo do arco
    for (let k = 0; k < 8; k++) { const a = k / 7 * Math.PI; K.bulbs([5.0, 6.0, 2.6], [5.0 + Math.cos(a) * 6.5, 3.0, 2.6 + Math.sin(a) * 6.5 * 0.9], 9, 0.5, 0xffd08a, 3.0); }
    const chand = K.group(5.0, 4.55, 2.6);
    chand.name = 'Lustre de Murano';
    const glassC = [0xe05e8d, 0x71c6e4, 0xf3c965, 0x75cfa6, 0xf1e5da];
    const coloredGlass = glassC.map(color => K.mat(color, {
      transparent: true, opacity: 0.58, roughness: 0.16, depthWrite: false,
      emissive: color, emissiveIntensity: 0.38, envMapIntensity: 0.89
    }));
    const milkGlass = K.mat(0xf4e6d1, { transparent: true, opacity: 0.67, roughness: 0.19,
      depthWrite: false, emissive: 0xdbc9ae, emissiveIntensity: 0.53 });
    K.cyl(0.017, 0.017, 2.06, gilt, 0, 0.45, 0, { parent: chand, cast: false }, 6);
    K.lathe([[0, -0.04], [0.095, -0.04], [0.124, 0.0], [0.07, 0.09],
      [0.042, 0.15], [0.058, 0.21], [0, 0.23]], gilt, 0, -0.59, 0, { parent: chand, cast: false }, 12);
    K.lathe([[0, -0.31], [0.105, -0.27], [0.167, -0.19], [0.18, -0.09], [0.142, 0.02],
      [0.075, 0.11], [0.052, 0.27], [0.091, 0.38], [0.076, 0.43], [0, 0.45]],
      milkGlass, 0, -1.05, 0, { parent: chand, cast: false }, 16);
    K.lathe([[0, -0.15], [0.042, -0.12], [0.07, -0.046], [0.078, 0], [0.09, 0.022], [0, 0.028]],
      coloredGlass[0], 0, -1.41, 0, { parent: chand, cast: false }, 8);
    const muranoArm = new T.TubeGeometry(new T.CatmullRomCurve3([
      new T.Vector3(0.105, 0.015, 0), new T.Vector3(0.25, -0.084, 0),
      new T.Vector3(0.449, -0.196, 0), new T.Vector3(0.61, -0.127, 0),
      new T.Vector3(0.709, 0.034, 0), new T.Vector3(0.718, 0.098, 0),
    ]), 13, 0.021, 6, false);
    const cup = new T.LatheGeometry([[0.011, -0.05], [0.037, -0.034], [0.064, 0],
      [0.065, 0.023], [0.056, 0.026], [0.046, 0.012], [0, -0.018]].map(([r, y]) => new T.Vector2(r, y)), 9);
    const drop = new T.LatheGeometry([[0, -0.088], [0.035, -0.041], [0.040, 0.004],
      [0.022, 0.042], [0, 0.072]].map(([r, y]) => new T.Vector2(r, y)), 6);
    const stem = new T.CylinderGeometry(0.005, 0.005, 0.14, 5);
    for (let k = 0; k < 10; k++) {
      const arm = K.group(0, -1.03, 0, k * Math.PI / 5, chand);
      const glass = coloredGlass[k % glassC.length];
      K.add(muranoArm, glass, 0, 0, 0, { parent: arm, cast: false });
      K.add(cup, glass, 0.718, 0.13, 0, { parent: arm, cast: false });
      K.add(stem, gilt, 0.49, -0.27, 0, { parent: arm, cast: false });
      K.add(drop, coloredGlass[(k + 2) % glassC.length], 0.49, -0.389, 0,
        { parent: arm, cast: false, s: [0.86, k % 2 ? 1 : 1.18, 0.86] });
      K.cyl(0.021, 0.022, 0.076, M.candle, 0.718, 0.153, 0, { parent: arm, cast: false }, 6);
      K.flame(0, 0, 0, 0.018, 0xffca7b, arm).position.set(0.718, 0.195, 0);
    }
    const chLight = K.plight(5.0, 3.0, 2.6, 0xffc890, 2.4, 10);
    K.pool(5.0, 2.6, 3.4, 0xffb070, 0.45);
    let chSwing = 0;
    K.tick((dt, t) => { chand.rotation.z = Math.sin(t * 1.3) * 0.02 * (1 + chSwing * 6); chand.rotation.x = Math.cos(t * 1.1) * 0.015 * (1 + chSwing * 4); });
    K.tell('lustre', (live) => { chSwing = 1; chand.rotation.y = 0.4; chLight.intensity = 1.2; chLight.color.set(0xffa070); if (live) K.anim(1.6, e => { chLight.intensity = Math.sin(e * 40) > 0 ? 2.4 : 0.4; }); }, () => { chSwing = 0; chand.rotation.y = 0; chLight.intensity = 2.4; chLight.color.set(0xffc890); });

    // ------------------------------------------------------------ bufê com cicchetti, bolo e torre de champanhe
    { const bx = -5.2, bz = 5.6;
      const buffet = K.group(bx + 0.32, 0, bz);
      buffet.name = 'Mesa do bufê';
      const runs = [-1, 1];
      const tableCloth = K.mat(0xe6ddca, { roughness: 0.88 });
      const clothEdge = K.mat(0x8b303d, { roughness: 0.91 });
      const pleat = new T.PlaneGeometry(6.53, 0.74, 48, 5);
      const pleatPos = pleat.attributes.position;
      for (let i = 0; i < pleatPos.count; i++) {
        const x = pleatPos.getX(i), y = pleatPos.getY(i), t = (0.37 - y) / 0.74;
        pleatPos.setZ(i, (0.017 + 0.029 * t) * Math.cos(x * 22.7 + t * 0.28));
        pleatPos.setY(i, y + (t ** 5) * (0.013 + 0.013 * Math.cos(x * 22.7)));
      }
      pleat.computeVertexNormals();
      K.box(6.45, 0.70, 1.03, tableCloth, 0, 0.365, 0, { parent: buffet });
      K.add(MIRA_BEVELED_PANEL(T, 6.53, 0.054, 1.105, 0.026), tableCloth, 0, 0.784, 0, { parent: buffet });
      for (const side of runs) {
        K.add(pleat, tableCloth, 0, 0.39, side * 0.543, { parent: buffet, ry: side < 0 ? Math.PI : 0 });
        K.box(6.52, 0.051, 0.024, clothEdge, 0, 0.728, side * 0.556, { parent: buffet, cast: false });
      }
      K.col(bx - 2.85, bz - 0.55, bx + 3.56, bz + 0.55);
      const trayGeo=new T.LatheGeometry([[0,0],[0.156,0],[0.179,0.008],[0.195,0.019],
        [0.203,0.025],[0.194,0.033],[0.177,0.019],[0,0.013]].map(([r,y])=>new T.Vector2(r,y)),14);
      const glaze = [0xe2ad5f,0x73382c,0xd28798,0xb9a970,0xe4cb9c].map(c=>K.mat(c,{roughness:0.64}));
      const sweet = new T.SphereGeometry(1,8,5).scale(0.035,0.026,0.032);
      for(let k=0;k<6;k++) {
        const x=bx-2.5+k*0.62,z=bz+0.05;
        K.add(trayGeo,K.silver,x,0.81,z,{cast:false});
        for(let j=0;j<7;j++) {
          const dx=Math.cos(j*1.73)*0.113,dz=Math.sin(j*1.73)*0.11;
          K.add(sweet,glaze[(j+k)%glaze.length],x+dx,0.847,z+dz,{cast:false});
          if((j+k)%2===1) K.add(sweet,M.white,x+dx,0.870,z+dz,{cast:false,s:[0.46,0.35,0.45]});
        }
      }
      const cake=K.group(bx-1.6,0.812,bz-0.255);
      cake.name='Bolo do baile';
      const icing=K.mat(0xeee1c0,{roughness:0.77}), berry=K.mat(0x98384b,{roughness:0.63});
      K.add(trayGeo,K.silver,0,0,0,{parent:cake,s:[1.57,0.9,1.57]});
      let cakeY=0.024;
      for(const [r,h] of [[0.28,0.162],[0.204,0.137],[0.131,0.102]]) {
        K.lathe([[0,0],[r*0.97,0],[r,0.015],[r,h*0.87],[r*0.965,h],[0,h]],icing,0,cakeY,0,{parent:cake},20);
        const band=new T.TorusGeometry(r*0.969,0.009,5,20).rotateX(Math.PI/2);
        K.add(band,berry,0,cakeY+h*0.17,0,{parent:cake,cast:false});
        for(let k=0;k<8;k++){
          const a=k*Math.PI/4;
          K.add(sweet,glaze[2],r*0.74*Math.sin(a),cakeY+h-0.005,r*0.74*Math.cos(a),
            {parent:cake,cast:false,s:[0.5,0.55,0.5]});
        }
        cakeY+=h;
      }
      K.add(sweet,berry,0,cakeY+0.026,0,{parent:cake,s:[1.06,1.16,1.05]});
      candleholder(bx+0.3,0.812,bz-0.2,{height:0.41,radius:0.13,material:K.silver});
      // Trinta taças nas quatro fileiras e a taça da missão no topo.
      const tower = K.group(-2.3, 0.84, 5.4);
      tower.name = 'Torre de champanhe';
      const tw = [];
      for (let layer = 0; layer < 4; layer++) {
        const n = 4 - layer;
        for (let i = 0; i < n; i++) for (let j = 0; j < n; j++)
          tw.push([(i - (n - 1) / 2) * 0.109, layer * 0.096, (j - (n - 1) / 2) * 0.109]);
      }
      const coupeGeo = new T.LatheGeometry([[0, 0], [0.029, 0], [0.029, 0.006], [0.006, 0.010],
        [0.006, 0.053], [0.024, 0.061], [0.043, 0.076], [0.051, 0.103],
        [0.046, 0.103], [0.039, 0.079], [0.020, 0.066], [0, 0.063]].map(([r, y]) => new T.Vector2(r, y)), 9);
      const champagneGeo = new T.CylinderGeometry(0.041, 0.022, 0.021, 9).translate(0, 0.079, 0);
      const coupeGlass = K.mat(0xffefc9, { transparent: true, opacity: 0.39, roughness: 0.19, depthWrite: false });
      const champ = K.mat(0xe7a742, { emissive: 0xd3862a, emissiveIntensity: 0.51, roughness: 0.20 });
      const cherry = K.mat(0xd12038, { emissive: 0xca1434, emissiveIntensity: 0.6, roughness: 0.20 });
      K.inst(coupeGeo, coupeGlass, tw, { cast: false, parent: tower }).name = 'Taças da pilha';
      K.inst(champagneGeo, champ, tw, { cast: false, parent: tower });
      const topCoupe = K.group(0, 0.384, 0, 0, tower);
      topCoupe.name = 'Taça do topo';
      K.add(coupeGeo, coupeGlass, 0, 0, 0, { parent: topCoupe, cast: false });
      const topDrink = K.add(champagneGeo, champ, 0, 0, 0, { parent: topCoupe, cast: false });
      topDrink.name = 'Líquido da taça do topo';
      K.add(MIRA_BEVELED_PANEL(T, 0.57, 0.038, 0.57, 0.044), K.silver, 0, -0.02, 0, { parent: tower, cast: false });
      const trayBorder = K.metal(0xc4a375, 0.33);
      for (const side of [-1, 1]) {
        K.box(0.49, 0.021, 0.022, trayBorder, 0, 0, side * 0.262, { parent: tower, cast: false });
        K.box(0.022, 0.021, 0.49, trayBorder, side * 0.262, 0, 0, { parent: tower, cast: false });
      }
      for (let k = 0; k < 3; k++) {
        const x = -0.45 - k * 0.071, z = -0.29 - k * 0.067;
        K.lathe([[0, 0], [0.039, 0], [0.043, 0.023], [0.043, 0.193], [0.029, 0.233],
          [0.015, 0.278], [0.015, 0.329], [0, 0.329]], K.mat(0x263f25, { roughness: 0.36, metalness: 0.16 }),
          x, -0.019, z, { parent: tower, cast: false }, 8);
        K.cyl(0.016, 0.017, 0.066, K.brass, x, 0.283, z, { parent: tower, cast: false }, 8);
        K.cyl(0.044, 0.044, 0.065, K.mat(0xd4c4a2, { roughness: 0.76 }),
          x, 0.1, z, { parent: tower, cast: false }, 8);
      }
      const bucketSil = K.metal(0xc4c4c3, 0.27);
      K.lathe([[0, 0], [0.097, 0], [0.106, 0.018], [0.132, 0.20], [0.139, 0.216],
        [0.130, 0.222], [0.118, 0.204], [0.095, 0.042], [0, 0.042]], bucketSil,
        0.45, -0.02, -0.3, { parent: tower }, 12);
      for (const sign of [-1, 1]) K.torus(0.034, 0.007, K.brass, 0.45 + sign * 0.134, 0.139, -0.3,
        { parent: tower, ry: Math.PI / 2 }, 5, 8);
      K.plight(-4.0, 1.8, 5.0, 0xffc07a, 1.2, 6);
      K.tell('torre', (live) => {
        topDrink.material = cherry;
        if (live) K.anim(0.9, e => topCoupe.scale.setScalar(1 + Math.sin(e * Math.PI) * 0.48));
      }, () => { topDrink.material = champ; topCoupe.scale.setScalar(1); });
      [-7.2, -6.0, -4.8, -3.6].forEach(x => K.slot(x, bz - 1.0, x, bz, 'bar'));
    }

    // Banca com toldo ondulado e máscaras modeladas com os olhos vazados.
    { const sx = 11.6, sz = -4.9;
      const g = K.group(sx, 0, sz);
      g.name = 'Banca de máscaras';
      const cabinet = K.mat(0x563326, { roughness: 0.7 });
      const trim = K.metal(0x9b6a3e, 0.55);
      K.box(2.8, 0.9, 0.8, cabinet, 0, 0.45, 0.2, { parent: g });
      K.add(MIRA_BEVELED_PANEL(T, 2.89, 0.05, 0.9, 0.028), velvet, 0, 0.925, 0.2, { parent: g });
      for (const x of [-0.915, 0, 0.915]) {
        K.add(MIRA_BEVELED_PANEL(T, 0.82, 0.61, 0.043, 0.038), oakDark, x, 0.455, 0.604, { parent: g });
        K.box(0.712, 0.019, 0.021, trim, x, 0.73, 0.637, { parent: g, cast: false });
      }
      for (const sign of [-1, 1]) {
        K.box(0.08, 2.66, 0.08, cabinet, sign * 1.4, 1.33, -0.15, { parent: g });
        K.box(0.04, 1.38, 0.02, trim, sign * 1.37, 1.75, -0.119, { parent: g, cast: false });
      }
      const awningTex = K.canvasTex(256, 64, (c, w, h) => {
        for (let i = 0; i < 8; i++) {
          c.fillStyle = i % 2 ? '#ecdac2' : '#8a1828'; c.fillRect(i * 32, 0, 32, h);
        }
        c.fillStyle = '#bf9148'; c.fillRect(0, h - 7, w, 2); c.fillRect(0, h - 2, w, 2);
      });
      const awning = new T.PlaneGeometry(3.0, 1.0, 32, 6);
      const awPos = awning.attributes.position;
      for (let i = 0; i < awPos.count; i++) {
        const x = awPos.getX(i), y = awPos.getY(i), amount = 0.017 + 0.016 * (0.5 - y);
        awPos.setZ(i, Math.cos(x * 20.944) * amount);
        awPos.setY(i, y - 0.04 * (0.5 - y) ** 4 * (1 + Math.cos(x * 16.755)));
      }
      awning.computeVertexNormals();
      K.add(awning, K.texMat(awningTex, { side: T.DoubleSide, roughness: 0.91 }), 0, 2.63, 0.30, { parent: g, rx: -1.16 });
      K.box(2.7, 1.5, 0.06, K.mat(0x242126, { roughness: 0.93 }), 0, 1.75, -0.2, { parent: g });
      for (const y of [1.03, 2.49]) K.box(2.74, 0.04, 0.06, trim, 0, y, -0.158, { parent: g });
      const maskGeometry = (variant) => {
        const mask = new T.Shape();
        const horn = [0.083, 0.128, 0.091, 0.115][variant];
        const jaw = [0.035, 0.047, 0.108, 0.067][variant];
        mask.moveTo(0, 0.066);
        mask.bezierCurveTo(0.064, horn, 0.123, horn, 0.163, horn);
        mask.bezierCurveTo(0.167, 0.035, 0.155, -0.017, 0.101, -0.042);
        mask.quadraticCurveTo(0.045, -0.032, 0, -jaw);
        mask.quadraticCurveTo(-0.045, -0.032, -0.101, -0.042);
        mask.bezierCurveTo(-0.155, -0.017, -0.167, 0.035, -0.163, horn);
        mask.bezierCurveTo(-0.123, horn, -0.064, horn, 0, 0.066);
        for (const side of [-1, 1]) {
          const hole = new T.Path();
          hole.absellipse(side * 0.074, 0.027, 0.041, 0.018, 0, Math.PI * 2, true, side * 0.19);
          mask.holes.push(hole);
        }
        const geo = new T.ExtrudeGeometry(mask, { depth: 0.015, bevelEnabled: false, curveSegments: 5 });
        const pos = geo.attributes.position;
        for (let i = 0; i < pos.count; i++) {
          const x = pos.getX(i), y = pos.getY(i);
          pos.setZ(i, pos.getZ(i) + 0.035 * (1 - (x / 0.168) ** 2) + 0.020 * Math.exp(-((x / 0.034) ** 2)) * (0.5 - y));
        }
        geo.computeVertexNormals();
        return geo;
      };
      const masks = Array.from({ length: 4 }, (_, i) => maskGeometry(i));
      const featherShape = new T.Shape();
      featherShape.moveTo(0, 0); featherShape.quadraticCurveTo(0.053, 0.078, 0.071, 0.24);
      featherShape.quadraticCurveTo(0.108, 0.164, 0.078, 0.091);
      featherShape.quadraticCurveTo(0.049, 0.048, 0, 0);
      const feather = new T.ShapeGeometry(featherShape, 5);
      const featherMats = [0xead7b0, 0x732335, 0x284c62].map(c => K.mat(c, { side: T.DoubleSide, roughness: 0.92 }));
      const mcol = [0xd9a441, 0xc9ced6, 0xf1ece2, 0x8a1020, 0x1f3a8a, 0x2c7a4b, 0x16161a, 0xd9a441, 0x6b3f8c, 0xf1ece2, 0xc8322f, 0xd9a441];
      const enamel = color => K.mat(color, { metalness: color === 0xd9a441 || color === 0xc9ced6 ? 0.78 : 0.12, roughness: 0.31 });
      let gold = null;
      mcol.forEach((color, i) => {
        const frame = K.group(-1.1 + (i % 6) * 0.44, 2.013 - Math.floor(i / 6) * 0.597, -0.133, 0, g);
        const shell = K.add(masks[i % 4], enamel(color), 0, 0, 0, { parent: frame, cast: false });
        if (i === 7) { gold = shell; frame.name = 'Máscara dourada de missão'; shell.name = 'Corpo da máscara dourada'; }
        if (i % 3 !== 2) {
          for (let f = 0; f < 2; f++) K.add(feather, featherMats[(i + f) % 3], 0.094 + f * 0.029, 0.04, 0.016,
            { parent: frame, cast: false, rz: -0.18 - f * 0.36, s: [1, 0.84 + f * 0.12, 1] });
        }
        if (i % 4 === 1) K.add(new T.OctahedronGeometry(0.024), K.metal(mcol[(i + 4) % 12], 0.31),
          0, 0.049, 0.054, { parent: frame, cast: false });
      });
      for (let i = 0; i < 5; i++) K.add(masks[i % 4], enamel(mcol[(i * 5) % 12]),
        -1.0 + i * 0.5, 0.956, 0.35, { parent: g, cast: false, rx: -Math.PI / 2, rz: i * 0.24 });
      K.col(sx - 1.45, sz - 0.3, sx + 1.45, sz + 0.62);
      K.halo(sx, 2.35, sz + 0.6, 0.9, 0xffc070, 0.35);
      K.plight(sx, 2.3, sz + 1.3, 0xffcf96, 1.0, 5);
      const goldMat = gold.material, hinge = gold.parent;
      K.tell('mascara', (live) => {
        gold.material = K.mat(0x16161a, { metalness: 0.2, roughness: 0.37 });
        if (live) K.anim(1, e => { hinge.rotation.x = Math.sin(e * Math.PI * 4) * 0.4; });
      }, () => { gold.material = goldMat; hinge.rotation.x = 0; });
      [[10.4, -3.3], [12.8, -3.3]].forEach(([x, z]) => K.slot(x, z, x, sz, 'view'));
    }
    // Coluna do leão de São Marcos, com bronze patinado, penas e livro aberto.
    { const cx = -4.0, cz = 8.75;
      const monument = K.group(cx, 0, cz);
      monument.name = 'Coluna de São Marcos';
      const warmStone = K.mat(0xcbbda5, { roughness: 0.79 });
      K.add(MIRA_BEVELED_PANEL(T, 0.9, 0.49, 0.9, 0.045), istria, 0, 0.25, 0, { parent: monument });
      K.lathe([[0, 0], [0.34, 0], [0.34, 0.055], [0.319, 0.09], [0.321, 0.16],
        [0.287, 0.20], [0.276, 0.36], [0.255, 1.25], [0.24, 2.75], [0.251, 3.22],
        [0.271, 3.30], [0.29, 3.36], [0.341, 3.40], [0.372, 3.49], [0, 3.49]],
        warmStone, 0, 0.5, 0, { parent: monument }, 18);
      for (const [radius, y] of [[0.324, 0.671], [0.276, 3.82], [0.335, 3.94]]) K.torus(radius, 0.012,
        istria, 0, y, 0, { parent: monument, rx: Math.PI / 2 }, 5, 18);
      K.add(MIRA_BEVELED_PANEL(T, 0.9, 0.18, 0.70, 0.056), istria, 0, 4.08, 0, { parent: monument });
      const lg = K.group(0, 4.17, 0, Math.PI, monument);
      lg.name = 'Leão alado de São Marcos';
      const bronze = K.mat(0x927849, { metalness: 0.66, roughness: 0.49 });
      const patina = K.mat(0x626450, { metalness: 0.57, roughness: 0.56 });
      const goldBronze = K.mat(0x9d7843, { metalness: 0.72, roughness: 0.44 });
      const oval = (x, y, z, sx, sy, sz, mat, seg = 12) =>
        K.add(new T.SphereGeometry(1, seg, 7).scale(sx, sy, sz), mat, x, y, z, { parent: lg });
      oval(-0.052, 0.295, 0, 0.405, 0.181, 0.188, bronze);
      oval(0.245, 0.369, 0, 0.16, 0.228, 0.173, bronze);
      oval(0.345, 0.498, 0, 0.122, 0.218, 0.179, patina);
      oval(0.462, 0.514, 0, 0.134, 0.125, 0.103, bronze);
      oval(0.554, 0.474, 0, 0.09, 0.062, 0.076, goldBronze, 8);
      oval(0.602, 0.502, 0, 0.026, 0.025, 0.051, patina, 8);
      const feather = (x, y, z, length, width, lean, pitch) =>
        K.add(new T.SphereGeometry(1, 7, 5).scale(width, length, 0.020),
          x < -0.3 ? patina : bronze, x, y, z, { parent: lg, rz: lean, rx: pitch });
      K.plight(cx - 1.38, 4.88, cz + 1.48, 0xffd6a7, 1.12, 3.8);
      const eyeM = K.mat(0x261c12, { roughness: 0.43 }), lionEyes = [];
      for (const sign of [-1, 1]) {
        const z = sign * 0.109;
        oval(0.426, 0.620, sign * 0.088, 0.053, 0.054, 0.026, goldBronze, 8).rotation.x = sign * 0.24;
        for (let i = 0; i < 4; i++) {
          const a = (i + 1) * Math.PI / 5;
          oval(0.306 - Math.sin(a) * 0.031, 0.535 + Math.cos(a) * 0.156, sign * (0.141 + Math.sin(a) * 0.024),
            0.091, 0.056, 0.030, i % 2 ? bronze : goldBronze, 8).rotation.z = -0.2 * i;
        }
        const eye = K.sphere(0.020, eyeM, 0.533, 0.545, sign * 0.072, { parent: lg, cast: false }, 8, 5);
        eye.name = 'Olho do leão';
        lionEyes.push(eye);
        oval(-0.29, 0.239, z, 0.16, 0.125, 0.079, bronze, 8);
        for (const x of [-0.24, 0.22]) {
          K.cyl(0.048, 0.040, 0.221, bronze, x + (sign > 0 ? 0.015 : -0.007), 0.169, z,
            { parent: lg, rz: x < 0 ? -0.21 : 0.10 }, 8);
          oval(x + 0.036, 0.048, z, 0.073, 0.039, 0.057, goldBronze, 8);
        }
        const root = oval(-0.054, 0.535, sign * 0.18, 0.15, 0.27, 0.046, patina, 10);
        root.rotation.set(sign * 0.58, 0, 0.59);
        for (let i = 0; i < 8; i++) {
          const length = 0.117 + 0.021 * i;
          feather(-0.063 - 0.039 * i, 0.585 + 0.038 * i, sign * (0.178 + 0.041 * i),
            length, 0.048 - 0.002 * i, 0.61 + 0.066 * i, sign * (0.44 + 0.05 * i));
        }
        for (let i = 0; i < 4; i++) feather(-0.055 - 0.072 * i, 0.667 + 0.068 * i,
          sign * (0.243 + 0.046 * i), 0.105, 0.045, 0.54, sign * 0.61);
      }
      const tailCurve = new T.CatmullRomCurve3([
        new T.Vector3(-0.36, 0.36, 0), new T.Vector3(-0.53, 0.42, -0.022),
        new T.Vector3(-0.61, 0.51, -0.12), new T.Vector3(-0.56, 0.61, -0.19),
        new T.Vector3(-0.46, 0.63, -0.22),
      ]);
      K.add(new T.TubeGeometry(tailCurve, 12, 0.020, 6, false), bronze, 0, 0, 0, { parent: lg });
      oval(-0.46, 0.632, -0.224, 0.051, 0.028, 0.026, patina, 8);
      const book = K.group(0.41, 0.167, 0, Math.PI / 2, lg);
      book.name = 'Livro do leão';
      K.box(0.27, 0.22, 0.031, patina, 0, 0, 0, { parent: book });
      for (const sign of [-1, 1]) {
        K.add(MIRA_BEVELED_PANEL(T, 0.126, 0.197, 0.022, 0.014), K.mat(0xd9c69b, { roughness: 0.75 }),
          sign * 0.064, 0.002, 0.021, { parent: book, ry: sign * 0.13 });
        for (let i = 0; i < 3; i++) K.box(0.067, 0.003, 0.003, patina,
          sign * 0.065, 0.048 - i * 0.035, 0.035, { parent: book, cast: false });
      }
      K.colR(cx, cz, 0.5);
      K.spot(cx + 1.5, 0.2, cz - 1.5, cx, 4.4, cz, 0xffd8a0, 2.2, 8, 0.4);
      K.tell('leao', (live) => {
        lionEyes.forEach(eye => { eye.material = K.glow(0xff3030, 4); });
        if (live) K.anim(1.2, e => lionEyes.forEach(eye => eye.scale.setScalar(1 + Math.sin(e * 25) * 0.6)));
      }, () => lionEyes.forEach(eye => { eye.material = eyeM; eye.scale.setScalar(1); }));
    }
    // Balaustrada da margem com fuste torneado, corrimãos e pilaretes de cantaria.
    { const rail = K.group(0,0,9.65);
      rail.name = 'Balaustrada do canal';
      const entries = [];
      for (let x=-14.3;x<=5.2;x+=0.3) if (Math.abs(x+4)>0.55) entries.push([x,0,0,0,[1,1.115,1]]);
      for (let x=8.8;x<=14.3;x+=0.3) entries.push([x,0,0,0,[1,1.115,1]]);
      K.inst(baluster,istria,entries,{parent:rail});
      for (const [width, x] of [[19.4,-4.6],[5.6,11.6]]) {
        K.box(width,0.07,0.24,stoneMolding,x,0.026,0,{parent:rail});
        K.box(width,0.08,0.25,stoneMolding,x,0.594,0,{parent:rail});
        K.box(width,0.067,0.282,istria,x,0.652,0,{parent:rail});
      }
      const postCap = MIRA_BEVELED_PANEL(T,0.411,0.09,0.407,0.036);
      for (const x of [-14.3,-9,5.4,8.6,14.3]) {
        K.box(0.283,0.66,0.287,stoneMolding,x,0.348,0,{parent:rail});
        K.add(postCap,istria,x,0.064,0,{parent:rail});
        K.add(postCap,istria,x,0.738,0,{parent:rail});
        K.box(0.192,0.42,0.029,istria,x,0.372,0.146,{parent:rail,cast:false});
      }
      K.col(-14.5,9.45,5.55,9.85); K.col(8.45,9.45,14.5,9.85);
      [-12,-7.2,-1.2,3.0,10.4,12.8].forEach(x => K.slot(x,9.0,x,14,'view'));
    }
    // lanternas venezianas em postes (ferro + vidro âmbar)
    for (const [x, z] of [[-13.6, 8.6], [5.0, 8.6], [9.0, 8.6], [13.6, 8.6], [-13.6, -5.6], [13.6, -6.0]]) K.lamppost(x, z, { h: 2.9, color: 0xffb060, i: 0.9, d: 6 });
    for (const [x,z] of [[-6.5,-5.4],[6.5,-5.4],[-1.2,8.4]]) {
      candleholder(x,0,z,{radius:0.17});
      K.colR(x,z,0.2);
      K.pool(x,z,1.2,0xffb060,0.3);
    }
    // mesas altas com toalha, velas e flores
    for (const [x, z, n] of [[-6.2, 1.2, 4], [-2.8, 2.2, 4], [10.8, 1.8, 4], [12.0, 6.4, 3], [-11.4, 7.2, 4], [1.0, 6.2, 4], [-7.8, -2.6, 3], [7.6, -2.6, 4]]) K.table(x, z, { r: 0.42, h: 1.05, flower: R() < 0.5 ? 0xc8322f : 0xf6f3ec, slots: n });
    // vasos com ciprestes e topiarias ao longo das laterais
    for (const [x, z, k] of [[-14.0, -6.0, 'cypress'], [-14.0, 6.0, 'cypress'], [14.0, 4.0, 'cypress'], [14.0, -6.4, 'cypress'], [-8.6, 8.8, 'topiary'], [1.6, 8.8, 'topiary'], [14.0, 8.8, 'topiary']]) K.plant(x, z, k, { pot: K.mat(0xd8cfc0, { roughness: 0.7 }), s: k === 'cypress' ? 1.2 : 1 });
    // Papel dobrado e fitas de carnaval espalhados pelo terraço.
    {
      const colors=[0xe85a86,0xffcd57,0x4fae9e,0xcda148,0xf3e8d2];
      const scrap=new T.PlaneGeometry(0.043,0.042,2,1).rotateX(-Math.PI/2);
      const pos=scrap.attributes.position;
      for(let i=0;i<pos.count;i++) pos.setY(i,Math.abs(pos.getX(i))*0.42);
      scrap.computeVertexNormals();
      const ribbon=new T.PlaneGeometry(0.087,0.023,6,1).rotateX(-Math.PI/2);
      const strip=ribbon.attributes.position;
      for(let i=0;i<strip.count;i++) {
        const w=(strip.getX(i)+0.0435)/0.087;
        strip.setY(i,Math.sin(w*Math.PI)**2*0.013);
        strip.setZ(i,strip.getZ(i)+Math.sin(w*Math.PI*1.8)*0.015);
      }
      ribbon.computeVertexNormals();
      for(const color of colors) {
        const squares=[],strips=[],material=K.mat(color,{roughness:0.82,side:T.DoubleSide});
        for(let k=0;k<90;k++) {
          const particle=[-14+R()*28,0.019,-6+R()*15.5,R()*6,1];
          (k%6===0?strips:squares).push(particle);
        }
        K.inst(scrap,material,squares,{cast:false});
        K.inst(ribbon,material,strips,{cast:false});
      }
    }
    // gente na beira da pista e conversa geral (vagas extras)
    [[3.0, 6.4], [7.4, 6.2], [9.4, 3.0], [-0.6, 3.6], [-4.6, 3.2], [8.2, -0.6], [2.6, -4.6], [-4.2, -3.6]].forEach(([x, z]) => K.slot(x, z, x + (R() - 0.5), z + (R() - 0.5), 'talk'));
    [[-1.8, -6.0], [-0.6, -6.0], [10.6, -7.6], [11.8, -7.6]].forEach(([x, z]) => K.slot(x, z, x, -9, 'talk'));

    // ------------------------------------------------------------ luz principal
    K.plight(0, 3.2, -1.0, 0xffc07a, 1.4, 8);
    K.plight(-4.5, 3.0, -8.4, 0xffb070, 1.5, 9); K.plight(6.0, 3.0, -8.4, 0xffb070, 1.5, 9);
    K.plight(11.0, 2.2, 6.5, 0xffa860, 0.9, 6);
    K.pool(0, -2.0, 2.2, 0xffb070, 0.3); K.pool(-4.6, 5.6, 2.4, 0xffc080, 0.3);
    // ------------------------------------------------------------ pombos no pé do leão: ciscam e levantam voo quando alguém chega
    K.pombos({ x: -2.5, z: 7.5, r: 0.8, n: 11, alerta: 1.4, voo: 5.5, tam: 1.25, cor: 0x585c66 });
    // ------------------------------------------------------------ gôndola de passeio atravessando o canal, gondoleiro remando
    // passa no meio do canal (a faixa que se vê por cima do peitoril), baixa demais para tapar alguém: ali a linha do sniper
    // até a cabeça de quem está na festa passa a ~5 m de altura
    {
      const gp = gondola(0, 0, 0, 0xffb050);
      gp.g.name = 'gondola-passeio';
      const gd = K.group(-3.25, 0.54, 0.195, 0, gp.g);
      K.box(0.53, 0.071, 0.66, floorboard, -3.25, 0.506, 0.045, { parent: gp.g });
      gd.name = 'Gondoleiro do passeio';
      const stripeTex = K.canvasTex(64,128,(c,w,h)=>{
        for(let i=0;i<10;i++){ c.fillStyle=i%2?'#eee8d9':'#263952';c.fillRect(0,i*h/10,w,h/10); }
      },[1,1]);
      const shirt = K.texMat(stripeTex,{roughness:0.87});
      const pants = K.mat(0x25242c,{roughness:0.88}), shoes = K.mat(0x232024,{roughness:0.67});
      const skin = K.mat(0xbc8663,{roughness:0.81}), hair = K.mat(0x493328,{roughness:0.88});
      for(const side of [-1,1]) {
        K.cyl(0.061,0.051,0.75,pants,0,0.42,side*0.093,{parent:gd,rz:side*0.04},8);
        K.add(MIRA_BEVELED_PANEL(T,0.201,0.071,0.12,0.025),shoes,-0.031,0.049,side*0.093,{parent:gd});
      }
      const torso = K.group(0,0.82,0,0,gd);
      const body = new T.LatheGeometry([[0,0],[0.132,0],[0.144,0.116],[0.152,0.279],
        [0.169,0.478],[0.137,0.543],[0.081,0.579],[0,0.579]].map(([r,y])=>new T.Vector2(r,y)),12).scale(0.89,1,1.05);
      K.add(body,shirt,0,0,0,{parent:torso});
      K.cyl(0.058,0.067,0.095,skin,-0.016,0.607,0,{parent:torso},8);
      K.add(new T.SphereGeometry(1,10,7).scale(0.091,0.125,0.091),skin,-0.024,0.74,0,{parent:torso});
      K.add(new T.SphereGeometry(1,9,6).scale(0.088,0.094,0.089),hair,-0.006,0.767,0,{parent:torso});
      K.add(new T.SphereGeometry(1,7,5).scale(0.037,0.030,0.022),skin,-0.111,0.735,0,{parent:torso});
      const straw = K.mat(0xd8b880,{roughness:0.96});
      K.lathe([[0,0],[0.198,0],[0.202,0.012],[0.119,0.02],[0.115,0.097],
        [0.101,0.109],[0,0.109]],straw,-0.025,0.834,0,{parent:torso},14);
      K.cyl(0.118,0.121,0.035,K.mat(0xa12f3e,{roughness:0.91}),-0.025,0.874,0,{parent:torso},14);
      const shoulders = [];
      for (const side of [-1,1]) {
        const upper = K.group(-0.02,0.458,side*0.168,0,torso);
        K.add(new T.CylinderGeometry(0.049,0.059,0.25,8).translate(0,-0.125,0),shirt,0,0,0,{parent:upper});
        const fore = K.group(0,-0.25,0,0,upper);
        K.add(new T.CylinderGeometry(0.035,0.046,0.23,8).translate(0,-0.115,0),shirt,0,0,0,{parent:fore});
        K.add(new T.SphereGeometry(1,7,5).scale(0.038,0.054,0.036),skin,0,-0.236,0,{parent:fore});
        fore.name = side < 0 ? 'Antebraço esquerdo do gondoleiro' : 'Antebraço direito do gondoleiro';
        shoulders.push({ upper, fore, side });
      }
      // Remo e forcola ficam no mesmo suporte e usam o movimento da gôndola.
      const fo = K.group(-3.7, 1.28, 0.49, 0, gp.g);
      fo.name = 'Forcola da gôndola';
      const fork = new T.Shape();
      fork.moveTo(-0.035,-0.774);fork.lineTo(0.037,-0.774);fork.quadraticCurveTo(0.027,-0.18,0.086,-0.06);
      fork.quadraticCurveTo(0.112,0.018,0.019,0.076);fork.lineTo(0.010,0.034);
      fork.quadraticCurveTo(0.053,-0.001,0.020,-0.056);fork.lineTo(-0.041,-0.096);fork.closePath();
      K.add(new T.ExtrudeGeometry(fork,{depth:0.076,bevelEnabled:false,curveSegments:5}).translate(0,0,-0.038),oakDark,0,0,0,{parent:fo});
      const oar = K.group(0,0.05,0,0,fo);
      oar.name = 'Remo da gôndola';
      const oarWood=K.mat(0xb4804b,{roughness:0.72});
      K.cyl(0.026,0.018,3.6,oarWood,-1.1,0,0,{parent:oar,rz:Math.PI/2},7);
      const blade=new T.Shape();
      blade.moveTo(-0.31,0);blade.quadraticCurveTo(-0.117,0.091,0.047,0.067);
      blade.lineTo(0.255,0.029);blade.lineTo(0.267,-0.029);blade.quadraticCurveTo(0.082,-0.079,-0.248,-0.064);blade.closePath();
      K.add(new T.ExtrudeGeometry(blade,{depth:0.018,bevelEnabled:false,curveSegments:5}).rotateX(-Math.PI/2),
        oarWood,-2.75,0.01,0,{parent:oar});
      const down = new T.Vector3(0, -1, 0), grip = new T.Vector3();
      const reach = new T.Vector3(), bend = new T.Vector3(), elbow = new T.Vector3(), inverse = new T.Quaternion();
      const upperLength = 0.25, foreLength = 0.235;
      const placeHand = ({ upper, fore, side }) => {
        oar.localToWorld(grip.set(side < 0 ? 0.65 : 0.39, 0, 0));
        torso.worldToLocal(grip);
        reach.copy(grip).sub(upper.position);
        const length = T.MathUtils.clamp(reach.length(), 0.085, upperLength + foreLength - 0.006);
        reach.normalize();
        bend.set(0, -1, side * 0.31);
        bend.addScaledVector(reach, -bend.dot(reach)).normalize();
        const along = (upperLength ** 2 - foreLength ** 2 + length ** 2) / (2 * length);
        elbow.copy(reach).multiplyScalar(along).addScaledVector(bend, Math.sqrt(upperLength ** 2 - along ** 2));
        upper.quaternion.setFromUnitVectors(down, grip.copy(elbow).normalize());
        inverse.copy(upper.quaternion).invert();
        reach.multiplyScalar(length).sub(elbow).applyQuaternion(inverse).normalize();
        fore.quaternion.setFromUnitVectors(down, reach);
      };
      const ida = 92, pausa = 14, ciclo = 2 * (ida + pausa);
      K.tick((dt, t) => {
        const u = t % ciclo, volta = u >= ida + pausa, v = volta ? u - ida - pausa : u, andando = v < ida, f = Math.min(1, v / ida), x = volta ? 42 - 84 * f : -42 + 84 * f;
        gp.g.position.set(x, -0.55 + Math.sin(t * 1.3) * 0.025, volta ? 16.3 : 15.8); gp.g.rotation.set(Math.sin(t * 0.9) * 0.012, volta ? Math.PI : 0, 0, 'YXZ');
        const stroke = andando ? Math.sin(t * 1.6) : 0;
        oar.rotation.set(0, 0.57 + stroke * 0.19, 0.43 + Math.max(0, stroke) * 0.18);
        torso.rotation.z = 0.05 + stroke * 0.12;
        oar.updateWorldMatrix(true, false);
        torso.updateWorldMatrix(true, false);
        for (const arm of shoulders) placeHand(arm);
      });
    }
    // ------------------------------------------------------------ ambiente vivo: fogos sobre a laguna, atrás do palazzo, e brilho das lanternas no canal
    K.fireworks({ x0: -24, x1: 24, y: 12.5, dy: 4, z: -44, dz: 10, raio: 4.5, tam: 0.6, cada: 2.4, n: 3, cores: [0xffc860, 0xff4a6a, 0x7ad8ff, 0xf6f1e8] });
    K.glints({ x0: -16, x1: 16, z0: 14.2, z1: 36, y0: -0.6, n: 90, cor: [0xffb060, 0xffd090, 0xff9040], tam: 0.16 });
    // menos reflexo da sala neutra: à noite o palazzo fica no azul da lua e só acende onde há luz
    K.reflexo(0.3);
    // velas, lampiões e fogo oscilando um pouco
    K.tremular({ amp: 0.1 });
  },
  // ninho do sniper: janela do campanário de San Vidal. Peitoril de pedra da Ístria gasto (musgo, iniciais riscadas,
  // marcas de pombo), pilares de tijolo com capitel, a corda do sino e gerânios espiando por cima da borda
  ninho(K, g) {
    const T = K.T, N = K.ninhoPecas(g, { roughness: 0.85 }), stone = 0xb8ad98, brick = 0x8a4030, brickD = 0x6a3022;
    N.tampo(stone, { x0: -2.7, x1: 2.7, z0: -1.3, z1: -0.4, seed: 11, draw: (c, w, h, R) => {
      c.fillStyle = '#b9ae98'; c.fillRect(0, 0, w, h);
      for (let k = 0; k < 260; k++) { c.fillStyle = `rgba(${R() < 0.5 ? '90,80,64' : '230,224,210'},${0.05 + R() * 0.1})`; c.beginPath(); c.ellipse(R() * w, R() * h, 4 + R() * 30, 2 + R() * 8, R() * 3, 0, 7); c.fill(); }
      c.strokeStyle = 'rgba(80,72,60,.35)'; c.lineWidth = 1.2; for (let k = 0; k < 9; k++) { c.beginPath(); let x = R() * w, y = R() * h; c.moveTo(x, y); for (let j = 0; j < 6; j++) { x += (R() - 0.3) * 50; y += (R() - 0.5) * 18; c.lineTo(x, y); } c.stroke(); }
      for (const x of [w * 0.12, w * 0.36, w * 0.64, w * 0.88]) { c.fillStyle = 'rgba(40,34,26,.55)'; c.fillRect(x, 0, 2, h); } // juntas entre os blocos
      c.fillStyle = 'rgba(70,96,40,.55)'; for (let k = 0; k < 22; k++) c.fillRect(w * 0.36 - 3 + R() * 6, R() * h, 2 + R() * 3, 2 + R() * 4);
      c.fillStyle = 'rgba(250,250,240,.75)'; for (let k = 0; k < 14; k++) { c.beginPath(); c.arc(R() * w, R() * h, 2 + R() * 4, 0, 7); c.fill(); }
      c.fillStyle = 'rgba(255,255,245,.35)'; c.fillRect(0, 0, w, 6); c.fillStyle = 'rgba(40,34,26,.25)'; c.fillRect(0, h - 5, w, 5);
      c.save(); c.translate(w * 0.3, h * 0.55); c.rotate(-0.06); c.strokeStyle = 'rgba(60,52,40,.6)'; c.lineWidth = 2; c.font = '28px Georgia, serif'; c.strokeText('G ♥ L  1797', 0, 0); c.restore();
      K.grain(c, w, h, 14);
    } });
    N.box(5.4, 3.6, 0.9, brick, 0, -2.81, -0.95).box(5.6, 0.14, 1.0, stone, 0, -0.98, -1.1);
    for (let k = 0; k < 7; k++) N.box(5.4, 0.015, 0.02, brickD, 0, -1.25 - k * 0.24, -1.405);
    const windowFrame = K.group(0, 0, 0, 0, g);
    windowFrame.name = 'Cantaria do campanário';
    const stoneMat = K.mat(0xb8ad98, { roughness: 0.78 });
    const darkStone = K.mat(0x8e806e, { roughness: 0.89 });
    const glazing = K.mat(brick, { roughness: 0.93 });
    const sillEdge = MIRA_BEVELED_PANEL(T, 5.53, 0.09, 0.22, 0.032);
    K.add(sillEdge, stoneMat, 0, -1.01, -1.39, { parent: windowFrame });
    K.box(5.42, 0.034, 0.24, darkStone, 0, -1.061, -1.37, { parent: windowFrame });
    for (const sign of [-1, 1]) {
      const x = sign * 2.32;
      K.box(0.71, 2.06, 0.76, glazing, x, 0.245, -0.89, { parent: windowFrame });
      for (let row = 0; row < 10; row++) {
        const y = -0.706 + row * 0.199;
        const offset = row % 2 ? 0.08 : -0.065;
        for (const [dx, width, variant] of [[-0.164 + offset, 0.271, 0], [0.155 + offset, 0.321, 1]]) {
          const paint = (row + variant + (sign > 0 ? 1 : 0)) % 4;
          const color = [0x994835, 0x864434, 0x9f5240, 0x815041][paint];
          K.box(width, 0.181, 0.039, K.mat(color, { roughness: 0.91 }),
            x + dx, y, -0.491, { parent: windowFrame, cast: false });
        }
      }
      for (const [y, w, h, d] of [[-0.751, 0.86, 0.09, 0.84], [1.307, 0.84, 0.10, 0.82],
        [1.398, 0.91, 0.108, 0.86], [1.462, 0.95, 0.049, 0.879]]) {
        K.add(MIRA_BEVELED_PANEL(T, w,h,d,0.029), stoneMat, x,y,-0.844,{parent:windowFrame});
      }
    }
    const bellCord = K.group(1.95, 0.35, -0.75, 0, windowFrame);
    bellCord.name = 'Corda do sino';
    const cord = new T.CatmullRomCurve3([new T.Vector3(0, 1, 0), new T.Vector3(-0.019, 0.2, 0.013),
      new T.Vector3(0.014, -0.67, -0.008), new T.Vector3(0.01, -1.0, 0)]);
    K.add(new T.TubeGeometry(cord, 16, 0.019, 6, false), K.mat(0xb79a66, { roughness: 0.98 }),
      0,0,0,{parent:bellCord});
    K.torus(0.054,0.012,K.mat(0x9b7d4b,{roughness:0.92}),0.005,-0.986,0,{parent:bellCord},5,10);
    K.lathe([[0, -0.038], [0.023, -0.038], [0.032, -0.018], [0.031, 0.019], [0, 0.035]],
      K.mat(0xa68e5a,{roughness:0.96}),0.007,-0.926,0,{parent:bellCord},7);

    const planter = K.group(-1.35, -1.057, -1.74, 0, windowFrame);
    planter.name = 'Floreira de gerânios';
    const planterWood = K.mat(0x68412b,{roughness:0.83});
    K.add(MIRA_BEVELED_PANEL(T,1.0,0.16,0.24,0.035),planterWood,0,0,0,{parent:planter});
    K.box(0.9,0.019,0.19,K.mat(0x2e211a,{roughness:0.98}),0,0.087,0,{parent:planter});
    const leaf = new T.SphereGeometry(1,6,4).scale(0.052,0.018,0.033);
    const blossom = new T.SphereGeometry(1,6,4).scale(0.025,0.022,0.023);
    const random = K.rng(71);
    for (let i=0;i<12;i++) {
      const x=-0.415+i*0.075, z=(random()-0.5)*0.17, h=0.048+random()*0.034;
      K.cyl(0.004,0.006,h,K.mat(0x3c5e31,{roughness:0.92}),x,0.079+h*0.5,z,{parent:planter},5);
      for (const side of [-1,1]) K.add(leaf,K.mat(side<0?0x527644:0x3b5d32,{roughness:0.83}),
        x+side*0.024,0.126+h*0.21,z+side*0.02,{parent:planter,ry:side*0.8,rz:side*0.43});
      if (i%3!==1) for (let petal=0;petal<5;petal++) {
        const a=petal*Math.PI*0.4;
        K.add(blossom,K.mat(petal%2?0xb82c44:0xd13d53,{roughness:0.83}),
          x+Math.cos(a)*0.018,0.09+h+Math.sin(a)*0.014,z+Math.sin(a)*0.019,{parent:planter});
      }
    }
    N.fim();
  },
});
