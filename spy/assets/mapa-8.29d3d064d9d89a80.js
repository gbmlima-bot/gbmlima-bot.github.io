
// ---- 08-paris.js
// 08 · Desfile em Paris: terraço de cobertura de um prédio haussmanniano, noite de desfile de alta-costura.
// Passarela espelhada no meio, primeira fila de cadeiras douradas, pódio dos fotógrafos, backstage aberto, bar de champanhe.
// Em volta, só telhados de zinco, chaminés de terracota e, lá longe, a Torre Eiffel cintilando. O sniper está atrás de uma
// chaminé no telhado do prédio do outro lado do bulevar.
Object.assign(MIRA_CENARIOS[7], {
  id: 'paris',
  nome: 'Desfile em Paris',
  lugar: 'Cobertura haussmanniana no 8º arrondissement, Paris',
  hora: 'noite de desfile de alta-costura',
  resumo: 'Passarela espelhada sob os spots, primeira fila de cadeiras douradas, flashes no pódio da imprensa, backstage aberto com araras e espelhos de camarim, torres de macarons e a Torre Eiffel cintilando atrás dos telhados de zinco.',
  sniper: { pos: [3.2, 11.6, 46.4], desc: 'atrás de uma chaminé, no telhado do prédio do outro lado do bulevar' },
  niveis: [
    { nome: 'terraço da cobertura', y: 0, x0: -14.5, x1: 14.5, z0: -10, z1: 9.8 },
    { nome: 'passarela', y: 0.5, x0: -1.05, x1: 1.05, z0: -9.4, z1: 5.0 },
  ],
  escadas: [{ de: 0, para: 1, a: [-1.95, -8.3], b: [-0.3, -8.3], rotulo: 'passarela' }],
  convidados: 28,
  inicio: [-8.8, 2.4, 0],
  // cores de luz e neblina em valores lineares (o motor não converte; antes eram 0x1a1d38, 0x8ea0d8/0x2a2430, 0x9fb0ff e 0xffb0b8 lidos como lineares,
  // que saíam desbotados): noite de verdade, sombra no azul do céu, luz quente só onde há lâmpada
  ambiente: {
    ceu: ['#060a1c', '#121b40', '#2b2f5e', '#6a4a72'], neblina: [0x03030a, 75, 330], hemi: [0x5f69a1, 0x060408, 0.5],
    sol: [0x93a1de, 0.75, -18, 24, 20], preenche: [0xff6f7a, 0.2], exposicao: 0.95, bloom: 0.8,
  },
  // o que os convidados fazem parados em cada tipo de vaga (anims do jogo: 22 mãos para trás, 23 braços cruzados, 24 esfregando as mãos, 25 reverência)
  rotinas: { view: [23, 22, 0] },
  guardaRoupa: {
    ternos: [[0x16161a, 'terno preto'], [0xf2efe8, 'terno branco'], [0x2a2a30, 'terno grafite'], [0x1f2a44, 'smoking azul-noite'], [0xb08a5a, 'terno caramelo'], [0x4a1a26, 'smoking de veludo bordô'], [0x16161a, 'smoking preto']],
    vestidos: [[0x16161a, 'vestido preto'], [0xf4f1ea, 'vestido branco'], [0xb0102a, 'vestido vermelho'], [0xe8d6b0, 'vestido champanhe'], [0xc9ced6, 'vestido prateado'], [0x1f5a48, 'vestido esmeralda'], [0xf2c4cc, 'vestido rosa-pó'], [0x16161a, 'tubinho preto']],
    vestidoChance: 0.55, longo: 0.6, tacas: ['coupe', 'coupe', 'wine'], drinks: [0xf2d070, 0xf6e0a0, 0xf4b6c2, 0xf2d070],
    extra(o, r) {
      if (r() < 0.36) { o.glasses = 'sun'; o.name += ', óculos escuros'; }
      if (o.dress) {
        const h = r();
        if (h < 0.16) { o.hat = 'fedora'; o.hatColor = r() < 0.6 ? 0x16161a : 0xf2efe8; o.hatBand = 0x16161a; o.name += ', chapéu de abas'; }
        else if (h < 0.3) { o.hat = 'feathers'; o.hatColor = [0x16161a, 0xf2efe8, 0xb0102a][Math.floor(r() * 3)]; o.name += ', fascinator de plumas'; }
        if (r() < 0.22) { o.gloves = r() < 0.7 ? 0x16161a : 0xf2efe8; o.name += o.gloves === 0x16161a ? ', luvas pretas' : ', luvas brancas'; }
        if (r() < 0.18) { o.propL = 'fan'; o.propColor = [0x16161a, 0xf2efe8, 0xd9a441][Math.floor(r() * 3)]; o.clutch = false; o.name += ', leque'; }
        if (r() < 0.12) { o.cape = [0x16161a, 0xf2efe8, 0xb0102a][Math.floor(r() * 3)]; o.name += ', capa'; }
      } else {
        const h = r();
        if (h < 0.14) { o.hat = 'beret'; o.hatColor = 0x16161a; o.name += ', boina'; }
        else if (h < 0.26) { o.hat = 'fedora'; o.hatColor = r() < 0.5 ? 0x16161a : 0x8a7a68; o.hatBand = 0x16161a; o.name += ', fedora'; }
        else if (h < 0.3) { o.hat = 'top'; o.hatColor = 0x16161a; o.hatBand = 0x16161a; o.name += ', cartola'; }
        if (r() < 0.22) { o.coat = [0x16161a, 0xb08a5a, 0x6b6e75, 0xf2efe8][Math.floor(r() * 4)]; o.name += ', sobretudo longo'; }
        if (r() < 0.2) { o.scarf = [0xf2efe8, 0x16161a, 0xb0102a, 0xd9a441][Math.floor(r() * 4)]; o.name += ', echarpe'; }
      }
      // garçons de bistrô, de colete preto e avental comprido (qualquer convidado pode ser sorteado, o agente também)
      if (!o.dress && r() < 0.1) { Object.assign(o, { vestOnly: true, main: 0x16161a, pants: 0x16161a, shirt: 0xf6f3ec, tie: 0x16161a, bow: true, apron: 0xf6f3ec, prop: 'tray', trayUp: true, glass: false, hat: false, glasses: false, scarf: 0, pocket: 0 }); o.name = 'garçom de bistrô, de colete preto e avental branco' + (o.beard ? ', de barba' : ''); }
    },
  },
  elenco: [
    { x: -3.3, z: -7.9, rot: 1.57, anim: 14, fala: 'Menos é mais. E mais é Lumière!', outfit: { dress: false, knit: true, main: 0x16161a, pants: 0x16161a, shirt: 0xf6f3ec, tie: 0x16161a, skin: 1, hair: 0xa9a9a9, hairStyle: 'quiff', beard: true, glasses: 'sun', hat: 'beret', hatColor: 0x16161a, scarf: 0xc8102e, gloves: 0x16161a, prop: 'cane', name: 'estilista Gaspard Vionnet, de óculos escuros, cachecol vermelho e boina' } },
    { x: 0, z: 4.3, lv: 1, rot: 0, anim: 0, fala: 'Não sorrio. Está no contrato.', outfit: { dress: true, gown: true, satin: true, main: 0xb0102a, skirt: 0xb0102a, skin: 3, hair: 0x1a1411, hairStyle: 'bun', necklace: true, earring: true, accent: 0xd9a441, shoe: 0x16161a, gloves: 0x16161a, hat: 'feathers', hatColor: 0x16161a, name: 'modelo Anouk, de vestido escultural carmim no fim da passarela' } },
    { x: 1.75, z: -0.8, rot: -1.57, anim: 7, fala: 'Três looks. Um só vale a capa.', outfit: { dress: true, gown: false, robe: 'round', fittedSleeves: true, main: 0x16161a, skin: 0, hair: 0xe8dcc0, hairStyle: 'bun', glasses: 'round', earring: true, necklace: true, accent: 0xc9ced6, prop: 'tablet', name: 'editora Margaux, de óculos, coque platinado e tablet' } },
    { x: -0.7, z: 6.6, rot: 3.14, anim: 18, fala: 'Ici! Ici! Olha pra cá!', outfit: { dress: false, zipJacket: true, shoeStyle: 'boot', main: 0x2a2420, pants: 0x16161a, shirt: 0x3a3a40, tie: 0x2a2420, skin: 2, hair: 0x3b2a1e, hairStyle: 'short', beard: true, hat: 'cap', hatColor: 0x16161a, prop: 'camera', name: 'fotógrafo Ruben, de jaqueta de couro, boné e câmera' } },
    { x: -9.1, z: -4.3, rot: 2.28, anim: 2, fala: 'Fique parada, chérie, é só o contorno.', outfit: { dress: false, camisa: true, openCollar: true, main: 0xf6f3ec, pants: 0x16161a, shirt: 0xf6f3ec, tie: 0xf2b8c6, skin: 4, hair: 0xd9b46a, hairStyle: 'quiff', apron: 0xf2b8c6, earring: true, prop: 'baton', name: 'maquiador Lou, de avental rosa e pincel na mão' } },
    { x: -10.2, z: 4.8, rot: 0, anim: 0, fala: 'Seu nome não está na lista.', outfit: { dress: false, bw: 1.12, h: 1.04, main: 0x101012, pants: 0x101012, shirt: 0x16161a, tie: 0x16161a, skin: 5, hair: 0x1a1411, hairStyle: 'short', beard: true, glasses: 'sun', prop: 'radio', name: 'segurança Bastien, grandão, de terno preto e rádio' } },
    { x: -1.75, z: 0.7, rot: 1.57, anim: 7, fala: 'Já vi coleção melhor em 1987.', outfit: { dress: true, gown: true, satin: true, robe: 'round', fittedSleeves: true, main: 0x4a2a5a, skin: 1, hair: 0x8a3a22, hairStyle: 'bob', necklace: true, earring: true, accent: 0xd9a441, hat: 'fedora', hatColor: 0x16161a, hatBand: 0xd9a441, glasses: 'sun', propL: 'fan', propColor: 0x16161a, name: 'crítica Hortense Dubois, de chapéu de abas e leque' } },
    { x: -9.2, z: 7.2, rot: -1.57, anim: 10, fala: '(finge estar preso numa caixa invisível)', outfit: { dress: false, tee: true, mime: true, main: 0xf6f3ec, pants: 0x16161a, shirt: 0xf6f3ec, tie: 0x16161a, skin: 0xf4f0ec, hair: 0x1a1411, hairStyle: 'short', stripes: 0x16161a, hat: 'beret', hatColor: 0x16161a, gloves: 0xf6f3ec, scarf: 0xc8102e, name: 'mímico Marcel, de listras, boina e luvas brancas' } },
  ],
  missoes: [
    { k: 'vestido', label: 'Trocar o vestido da arara', where: 'backstage, arara de roupas', s: [-11.6, -5.7], l: [-11.6, -6.6] },
    { k: 'spot', label: 'Desviar o spot da passarela', where: 'torre de luz, fim da passarela', s: [3.4, 6.1], l: [3.4, 5.3] },
    { k: 'cartao', label: 'Trocar o cartão do lugar na primeira fila', where: 'primeira fila, à direita', s: [3.3, 2.2], l: [1.75, 2.2], apoios: [[1.62, .5305, 2.14]] },
    { k: 'macaron', label: 'Esconder o microfilme no macaron', where: 'torre de macarons, perto do bar', s: [5.0, -3.55], l: [5.0, -4.6] },
    { k: 'claraboia', label: 'Abrir a claraboia', where: 'claraboia de vidro, à direita', s: [7.2, 2.8], l: [7.2, 1.6], apoios: [[6.99, .004, 2.75], [7.41, .004, 2.81]] },
    { k: 'filme', label: 'Trocar o filme da câmera do tripé', where: 'pódio dos fotógrafos', s: [2.3, 7.3], l: [2.3, 8.5] },
    { k: 'letreiro', label: 'Desligar o letreiro da grife', where: 'quadro de força atrás do painel', s: [5.6, -9.0], l: [5.6, -9.75] },
    { k: 'manequim', label: 'Pôr a echarpe vermelha no manequim', where: 'backstage, manequins', s: [-12.7, -3.8], l: [-13.7, -3.8] },
    { k: 'lenco', label: 'Amarrar o lenço de seda na grade', where: 'grade da frente, à direita', s: [11.0, 9.1], l: [11.0, 9.9] },
  ],
  build(K) {
    const T = K.T, M = K.M, R = K.r;
    const STREET = -22;
    // ------------------------------------------------------------ helpers locais
    // prisma de um retângulo embaixo para outro em cima: [cx, cz, w, d, y]
    const pr = (b, t) => { const g = new T.BoxGeometry(1, 1, 1), p = g.attributes.position; for (let i = 0; i < p.count; i++) { const r = p.getY(i) > 0 ? t : b; p.setXYZ(i, r[0] + p.getX(i) * r[2], r[4], r[1] + p.getZ(i) * r[3]); } g.computeVertexNormals(); return g; };
    const mergeGeos = (list) => { const gs = list.map(g => g.index ? g.toNonIndexed() : g); let n = 0; gs.forEach(g => n += g.attributes.position.count); const pos = new Float32Array(n * 3), nor = new Float32Array(n * 3), uv = new Float32Array(n * 2); let k = 0; gs.forEach(g => { pos.set(g.attributes.position.array, k * 3); nor.set(g.attributes.normal.array, k * 3); if (g.attributes.uv) uv.set(g.attributes.uv.array, k * 2); k += g.attributes.position.count; }); const o = new T.BufferGeometry(); o.setAttribute('position', new T.BufferAttribute(pos, 3)); o.setAttribute('normal', new T.BufferAttribute(nor, 3)); o.setAttribute('uv', new T.BufferAttribute(uv, 2)); return o; };
    const dyn = (...a) => a.forEach(o => { o.userData.dyn = true; });

    // ------------------------------------------------------------ materiais e texturas
    const stone = K.mat(0xe4dac6, { roughness: 0.85 }), stoneD = K.mat(0xcbbfa6, { roughness: 0.9 }), cornM = K.mat(0xd8ccb2, { roughness: 0.85 });
    const lacquer = K.mat(0x0c0c10, { roughness: 0.18, metalness: 0.3 });
    const velvetR = K.mat(0x7a0f1e, { roughness: 0.9 }), velvetP = K.mat(0xd88aa0, { roughness: 0.9 }), ironM = K.metal(0x1d1f24, 0.5), gold = K.gold, silver = K.silver;
    const zincTex = (base, rep) => K.canvasTex(256, 128, (g, w, h) => { g.fillStyle = base; g.fillRect(0, 0, w, h); for (let x = 0; x < w; x += 16) { g.fillStyle = 'rgba(255,255,255,.037)'; g.fillRect(x, 0, 2, h); g.fillStyle = 'rgba(0,0,0,.089)'; g.fillRect(x + 2, 0, 1, h); } for (let k = 0; k < 300; k++) { g.fillStyle = `rgba(${R() < 0.5 ? '255,255,255' : '0,0,0'},${R() * 0.06})`; g.fillRect(R() * w, R() * h, 4, 2); } }, rep);
    const zinc = new T.MeshLambertMaterial({ map: zincTex('#5f6b7a', [5, 1]) }), zincTop = new T.MeshLambertMaterial({ map: zincTex('#6e7b8a', [4, 2]) }), lamb = (c) => new T.MeshLambertMaterial({ color: c }), cornL = lamb(0xd8ccb2);
    const haussTex = (wall, seed, rep) => {
      const rr = K.rng(seed), lit = [], shop = [];
      for (let i = 0; i < 40; i++) lit.push(rr() < 0.42 ? (rr() < 0.35 ? '#ffe4b8' : '#ffbf6a') : null);
      for (let i = 0; i < 5; i++) shop.push(['#7a1f2a', '#1f4a3a', '#1f2a44', '#3a2a1a'][Math.floor(rr() * 4)]);
      const draw = (em) => (g, w, h) => {
        g.fillStyle = em ? '#000' : wall; g.fillRect(0, 0, w, h);
        if (!em) { for (let y = 0; y < h; y += 12) { g.fillStyle = 'rgba(0,0,0,.05)'; g.fillRect(0, y, w, 1); } for (let k = 0; k < 300; k++) { g.fillStyle = `rgba(0,0,0,${R() * 0.05})`; g.fillRect(R() * w, R() * h, 3, 3); } }
        const floors = [[22, 50], [96, 56], [172, 56], [250, 62], [338, 46]];
        floors.forEach(([y, wh], f) => { for (let b = 0; b < 5; b++) { const x = 16 + b * 48, c = lit[f * 5 + b];
          if (em) { if (c) { g.fillStyle = c; g.fillRect(x, y, 24, wh); } continue; }
          g.fillStyle = '#f1e9d6'; g.fillRect(x - 4, y - 5, 32, wh + 8);
          g.fillStyle = c || '#282c3b'; g.fillRect(x, y, 24, wh);
          if(c){g.fillStyle='rgba(102,71,70,.43)';g.fillRect(x,y,3,wh);g.fillRect(x+21,y,3,wh);}
          g.fillStyle = 'rgba(212,202,192,.41)'; g.fillRect(x + 11, y, 2, wh); g.fillRect(x, y + wh * 0.38, 24, 2);
          if (f === 1 || f === 2) { g.fillStyle = '#e2d6bc'; g.fillRect(x - 6, y - 13, 36, 6); }
          if (f === 1 || f === 2 || f === 4) { g.fillStyle = '#16161a'; g.fillRect(x - 2, y + wh - 13, 28, 2); for (let k = 0; k < 7; k++) g.fillRect(x - 1 + k * 4.4, y + wh - 13, 1.5, 12); } } });
        if (!em) for (const y of [22 + 50, 250 + 62]) { g.fillStyle = '#f1e9d6'; g.fillRect(0, y + 2, w, 6); g.fillStyle = '#16161a'; g.fillRect(0, y - 15, w, 3); for (let x = 0; x < w; x += 5) g.fillRect(x, y - 15, 1.6, 16); for (let x = 0; x < w; x += 20) { g.beginPath(); g.arc(x + 10, y - 7, 4, 0, 7); g.lineWidth = 1.2; g.strokeStyle = '#16161a'; g.stroke(); } }
        for (let b = 0; b < 5; b++) { const x = 8 + b * 48, lt = lit[25 + b];
          if (em) { if (lt) { g.fillStyle = '#ffcf80'; g.fillRect(x, 430, 40, 72); } continue; }
          g.fillStyle = shop[b]; g.fillRect(x - 2, 410, 44, 16); g.fillStyle = lt ? '#ffd79a' : '#22252e'; g.fillRect(x, 430, 40, 76); }
        if (!em) { g.fillStyle = '#f1e9d6'; g.fillRect(0, 398, w, 8); g.fillRect(0, 0, w, 8); g.fillStyle = 'rgba(0,0,0,.18)'; g.fillRect(0, 8, w, 3); }
      };
      const map = K.canvasTex(256, 512, draw(false), rep), em = K.canvasTex(256, 512, draw(true), rep);
      return new T.MeshLambertMaterial({ map, emissiveMap: em, emissive: 0xffffff, emissiveIntensity: 0.68 });
    };
    const HM = [haussTex('#c2b69c', 11), haussTex('#cdc3ae', 23), haussTex('#b8aa8a', 37), haussTex('#c0b29a', 51)];

    // ------------------------------------------------------------ piso de pedra e tapete da plateia
    const floorTex = K.canvasTex(1024, 1024, (g, w, h) => {
      const n = 8, s = w / n;
      for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) { const v = 196 + R() * 16; g.fillStyle = `rgb(${v},${v - 8},${v - 22})`; g.fillRect(i * s, j * s, s, s); for (let k = 0; k < 40; k++) { g.fillStyle = `rgba(${R() < 0.5 ? '120,100,80' : '255,250,240'},${R() * 0.1})`; g.beginPath(); g.arc(i * s + R() * s, j * s + R() * s, 1 + R() * 3, 0, 7); g.fill(); } }
      g.strokeStyle = 'rgba(90,80,70,.45)'; g.lineWidth = 3; for (let k = 0; k <= n; k++) { g.beginPath(); g.moveTo(k * s, 0); g.lineTo(k * s, h); g.stroke(); g.beginPath(); g.moveTo(0, k * s); g.lineTo(w, k * s); g.stroke(); }
      K.grain(g, w, h, 8);
    }, [3.7, 2.5]);
    K.floor(-14.8, -10.2, 14.8, 10.1, floorTex, { m: { relief: 0.38, roughness: 0.6, envMapIntensity: 0.5 } });
    {
      const width=6.8,length=15.6,base=-2;
      const wool=K.canvasTex(512,Math.round(512*length/width),(g,w,h)=>{
        g.fillStyle='#28262e';g.fillRect(0,0,w,h);
        // Mantém o sorteio do cenário e dispensa textura externa.
        for(let k=0;k<3000;k++){
          g.fillStyle=`rgba(223,217,224,${R()*.067})`;
          g.fillRect(R()*w,R()*h,1.45,3.1);
        }
        for(let y=2;y<h;y+=3){
          g.fillStyle=y%2?'rgba(219,190,161,.065)':'rgba(8,7,14,.19)';
          g.fillRect(0,y,w,1);
        }
        for(const [i,stroke] of [[7,'#342b39'],[12,'#c2a36b'],[18,'#6b5444'],[22,'#a38350']]){
          g.strokeStyle=stroke;g.lineWidth=2.8;
          g.strokeRect(i,i,w-2*i,h-2*i);
        }
      });
      const runner=new T.PlaneGeometry(width,length,34,72).rotateX(-Math.PI/2);
      const q=runner.attributes.position;
      const profile=(x,z)=>{
        const u=Math.abs(x)/(width/2),v=Math.abs(z)/(length/2);
        return .018-.011*Math.max(0,(Math.max(u,v)-.940)/.060)+.0014*Math.cos(z*8.1+x*23);
      };
      for(let i=0;i<q.count;i++)q.setY(i,profile(q.getX(i),q.getZ(i)));
      runner.computeVertexNormals();
      const group=K.group(0,0,base);
      group.name='Passadeira de lã da plateia';
      K.add(runner,K.texMat(wool,{roughness:.98,relief:.26}),0,0,0,{parent:group,cast:false})
        .name='Malha de pelo com ourelas em quatro tons';
      const hem=[];
      for(const [half,other,zAxis] of [[width*.496,length*.489,false],[length*.496,width*.489,true]]){
        for(const side of [-1,1]){
          const points=Array.from({length:28},(_,i)=>{
            const reach=(i/27*2-1)*other;
            const x=zAxis?reach:half*side,z=zAxis?half*side:reach;
            return new T.Vector3(x,profile(x,z)+.0015,z);
          });
          hem.push([new T.TubeGeometry(new T.CatmullRomCurve3(points),27,.0042,4,false),0x564333]);
        }
      }
      K.merge(hem,K.vcol({roughness:.96}),{parent:group,cast:false}).name='Costura debruada da passadeira';
    }
    // Borracha de proteção do camarim e fita de marcação para os figurinos.
    {
      const floor=K.group(-9.85,.012,-6.5);
      floor.name='Forração de borracha do camarim';
      const rubber=K.canvasTex(1024,768,(g,w,h)=>{
        const rng=K.rng(63370);
        g.fillStyle='#292632';g.fillRect(0,0,w,h);
        for(let i=0;i<7300;i++){
          const x=rng()*w,y=rng()*h,k=.07+.14*rng();
          g.fillStyle=i%2?`rgba(139,122,142,${k})`:`rgba(14,10,20,${k})`;
          g.fillRect(x,y,.5+rng()*3.0,.4+rng()*2);
        }
        for(let col=1;col<8;col++){
          const x=col*w/8;
          g.fillStyle='rgba(19,15,26,.61)';g.fillRect(x-1,0,2,h);
          g.fillStyle='rgba(139,127,147,.28)';g.fillRect(x+1,0,1,h);
          for(let scuff=0;scuff<12;scuff++){
            const y=rng()*h;
            g.fillStyle='rgba(177,157,169,.10)';g.fillRect(x-37+rng()*60,y,3+rng()*24,.78);
          }
        }
        g.fillStyle='#ba758b';g.font='700 38px Arial';g.fillText('LOOKS 01–24',58,h-47);
        g.strokeStyle='rgba(208,167,183,.48)';g.lineWidth=2.5;
        g.beginPath();g.moveTo(63,h-35);g.lineTo(267,h-35);g.stroke();
      });
      K.add(new T.PlaneGeometry(9.3,7).rotateX(-Math.PI*.5),K.texMat(rubber,{roughness:.91,relief:.21,
        emissive:0x454050,emissiveIntensity:.23}),0,0,0,{parent:floor,cast:false}).name='Manta de borracha com juntas e desgaste';
      const tape=[];
      for(let i=0;i<9;i++){
        const x=(40+R()*432)/512*9.3-4.65,z=(40+R()*305)/385*7-3.5,angle=R()*3;
        const length=.191+(i%3)*.022;
        tape.push([MIRA_BEVELED_PANEL(T,length,.004,.027,.002).rotateY(angle).translate(x,.003,z),0xdeb75d]);
        tape.push([MIRA_BEVELED_PANEL(T,length*.96,.004,.026,.002).rotateY(angle+Math.PI*.5)
          .translate(x,.006,z),0xc7a053]);
      }
      K.merge(tape,K.vcol({roughness:.86,emissive:0x7d5234,emissiveIntensity:.37}),
        {parent:floor,cast:false}).name='Nove cruzes de fita sobre a borracha';
    }

    // Cantaria, vãos e ferro das fachadas voltadas para a cobertura e o bulevar.
    const limestone=K.vcol({roughness:.89,emissive:0x665d54,emissiveIntensity:.34});
    const cityIron=K.vcol({roughness:.57,metalness:.36,emissive:0x3f414c,emissiveIntensity:.39});
    const cityGlass=K.vcol({roughness:.37,emissive:0xb18554,emissiveIntensity:.32,metalness:.12});
    const cutStone=[0xbab09b,0xc5b9a2,0xcbbfa9,0xb5a794,0xd0c6b2,0xbfb19b];
    const masonryColor=i=>cutStone[((i%cutStone.length)+cutStone.length)%cutStone.length];
    const cityBox=(parent,w,h,d,x,y,z,mat,edge=.028)=>K.add(
      MIRA_BEVELED_PANEL(T,w,h,d,edge),mat,x,y,z,{parent,cast:false});
    const cityPart=(name,x=0,y=0,z=0,parent=K.root)=>{
      const group=K.group(x,y,z,0,parent);group.name=name;return group;
    };
    const cityMesh=(parent,name,parts,material)=>{
      const mesh=K.merge(parts,material,{parent,cast:false});mesh.name=name;return mesh;
    };
    const cityBeam=(start,end,width,depth)=>{
      const a=start.isVector3?start:new T.Vector3(...start),b=end.isVector3?end:new T.Vector3(...end);
      const direction=b.clone().sub(a),rotation=new T.Quaternion().setFromUnitVectors(new T.Vector3(0,1,0),
        direction.clone().normalize());
      return new T.BoxGeometry(width,direction.length(),depth).applyMatrix4(new T.Matrix4().makeRotationFromQuaternion(rotation)).translate(
        (a.x+b.x)*.5,(a.y+b.y)*.5,(a.z+b.z)*.5);
    };
    const cityTrim=(w,h,d,x,y,z,color,edge=.027)=>[
      MIRA_BEVELED_PANEL(T,w,h,d,edge).translate(x,y,z),color];
    const cityArch=(w,h)=>{
      const shape=new T.Shape(),half=w*.5,rise=Math.min(w*.42,h*.36);
      shape.moveTo(-half,0);shape.lineTo(half,0);shape.lineTo(half,h-rise);
      shape.quadraticCurveTo(half*.89,h,0,h);
      shape.quadraticCurveTo(-half*.89,h,-half,h-rise);shape.closePath();
      return shape;
    };
    const panesMaterial=K.vcol({roughness:.44,emissive:0x78573f,emissiveIntensity:.82,metalness:.21});
    const facades=cityPart('Fachadas haussmannianas próximas');
    const facade=(name,x,top,z,width,height,bays,rotate,seed)=>{
      const wall=cityPart(name,x,top,z,facades), stonework=[],frames=[],balcony=[],panes=[],signs=[];
      wall.rotation.y=rotate;
      const pitch=width/bays,floorHeight=height/6;
      const rng=K.rng(seed),box=(arr,w,h,d,x,y,z,color)=>arr.push([new T.BoxGeometry(w,h,d).translate(x,y,z),color]);
      for(let line=1;line<=6;line++){
        const y=-line*floorHeight;
        stonework.push(cityTrim(width+.14,.12,.21,0,y+.22,.064,masonryColor(line),.024));
        stonework.push(cityTrim(width+.14,.075,.25,0,y+.34,.092,masonryColor(line+2),.016));
      }
      for(let row=0;row<5;row++){
        const yBase=-(row+1)*floorHeight+.54;
        const tall=floorHeight*(row===4?.54:.58),winWidth=pitch*(row===4?.45:.49);
        for(let i=0;i<bays;i++){
          const pos=(i-(bays-1)*.5)*pitch,x=pos;
          const open=rng()<.44,shade=open?[0xe8ae72,0xd79464,0xf5c78d][(i+row)%3]:0x2a2c3d;
          const arched=row===3||row===4;
          if(arched){
            const frame=new T.ExtrudeGeometry(cityArch(winWidth+.37,tall+.24),{depth:.20,bevelEnabled:false});
            stonework.push([frame.translate(x,yBase-.06,.043),masonryColor(row+i+2)]);
            panes.push([new T.ExtrudeGeometry(cityArch(winWidth,tall),{depth:.021,bevelEnabled:false})
              .translate(x,yBase+.025,.249),shade]);
          }else{
            stonework.push(cityTrim(winWidth+.39,tall+.25,.227,x,yBase+tall*.5,.101,masonryColor(row+i),.025));
            box(panes,winWidth,tall,.028,x,yBase+tall*.5,.242,shade);
          }
          if(open){
            box(frames,.07+winWidth*.08,tall*.87,.019,x+winWidth*.42,yBase+tall*.44,.272,0xb39679);
          }
          box(frames,.045,tall*.94,.040,x,yBase+tall*.470,.284,0x80756b);
          box(frames,winWidth*.985,.050,.040,x,yBase+tall*.462,.284,0xa19380);
          stonework.push(cityTrim(winWidth+.49,.135,.34,x,yBase-.08,.142,masonryColor(i+row+1),.028));
          if(!arched){
            stonework.push(cityTrim(winWidth+.41,.102,.35,x,yBase+tall+.156,.137,masonryColor(row+i+2),.026));
          }
          if(row===1||row===2){
            const r=winWidth*.5+.105;
            for(let bar=0;bar<=5;bar++){
              box(balcony,.034,.67,.033,x-r+bar*r*.4,yBase+.35,.469,0x484750);
            }
            box(balcony,winWidth+.25,.070,.054,x,yBase+.69,.467,0x59545a);
            stonework.push(cityTrim(winWidth+.51,.12,.44,x,yBase-.15,.204,masonryColor(row+i),.023));
          }
        }
      }
      for(const row of [0,3]){
        const y=-row*floorHeight-floorHeight+.405;
        stonework.push(cityTrim(width+.34,.218,.81,0,y,.39,masonryColor(row),.048));
        for(let i=0;i<bays;i++){
          const center=(i-(bays-1)*.5)*pitch;
          for(const s of [-1,1]){
            stonework.push(cityTrim(.155,.42,.50,center+s*pitch*.29,y-.29,.25,masonryColor(i+row),.037));
          }
          const r=Math.min(.21,pitch*.10);
          const ring=new T.TorusGeometry(r,.021,5,12).scale(1,1.42,1);
          balcony.push([ring.translate(center,y+.53,.758),0x56525b]);
        }
        const bars=Math.floor(width/.205);
        for(let i=0;i<=bars;i++){
          const x=(i/bars-.5)*(width-.018),heavy=i%17===0;
          box(balcony,heavy?.056:.030,.81,heavy?.065:.036,x,y+.465,.753,heavy?0x615d62:0x4a4650);
        }
        box(balcony,width+.14,.070,.096,0,y+.87,.753,0x625d64);
        box(balcony,width+.13,.046,.065,0,y+.207,.753,0x4f4a56);
      }
      const shopY=-height+.08,brand=['ATELIER','PASSAGE','GALERIE','CAFÉ','LIBRAIRIE','MERCERIE'];
      for(let i=0;i<bays;i++){
        const x=(i-(bays-1)*.5)*pitch,w=pitch*.73,h=floorHeight*.65;
        const stonePortal=new T.ExtrudeGeometry(cityArch(w+.30,h+.30),{depth:.23,bevelEnabled:false});
        stonework.push([stonePortal.translate(x,shopY,.018),masonryColor(i+1)]);
        panes.push([new T.ExtrudeGeometry(cityArch(w,h),{depth:.020,bevelEnabled:false})
          .translate(x,shopY+.035,.256),i%4<2?0xc39060:0x3d3947]);
        box(frames,.065,h*.91,.050,x,shopY+h*.455,.296,0x6a534d);
        box(frames,w,.074,.050,x,shopY+h*.58,.296,0x786159);
        box(signs,w+.16,.38,.13,x,shopY+h+.48,.235,[0x635148,0x423942,0x524958][i%3]);
        if(i%Math.max(1,Math.floor(bays/5))===0){
          const mark=K.sign(brand[(i+seed)%6],w*.91,.29,x,shopY+h+.482,.312,{parent:wall,
            bg:['#55443d','#4c424d','#45414d'][i%3],color:'#ead0ac',size:47,font:'Georgia, serif'});
          mark.name='Plaqueta de comércio';mark.material.emissive.setHex(0x44352a);mark.material.emissiveIntensity=.64;
        }
      }
      cityMesh(wall,'Molduras de cantaria e modilhões',stonework,limestone);
      cityMesh(wall,'Esquadrias e montantes das vitrines',frames,cityIron);
      cityMesh(wall,'Vidros e cortinas dos apartamentos',panes,panesMaterial);
      cityMesh(wall,'Balcões corridos de ferro trabalhado',balcony,cityIron);
      cityMesh(wall,'Caixas dos letreiros comerciais',signs,limestone);
      return wall;
    };

    {
      const shell=cityPart('Edifício do desfile com cornija esculpida');
      const background=haussTex('#e0d4bc',77,[3,1]);
      const matte=K.mat(0xa99a83,{roughness:.93,emissive:0x625445,emissiveIntensity:.43});
      K.add(new T.BoxGeometry(30.4,21.95,20.6),[matte,matte,matte,background,matte,background],
        0,-11.025,-.1,{parent:shell,cast:false}).name='Corpo de pedra do edifício';
      facade('Fachada principal do desfile',0,-.05,10.209,30.35,21.95,10,0,77);
      facade('Fachada leste do desfile',15.209,-.05,-.1,20.57,21.95,7,Math.PI*.5,78);
      facade('Fachada oeste do desfile',-15.209,-.05,-.1,20.57,21.95,7,-Math.PI*.5,79);
      const corn=[];
      for(const [w,h,d,y,r] of [[30.63,.104,20.83,-.616,.027],[30.78,.21,21.0,-.435,.064],
        [30.93,.145,21.15,-.239,.037],[30.82,.11,20.94,-.111,.02]]){
        cityBox(shell,w,h,d,0,y,-.10,cornM,r);
      }
      for(let i=0;i<51;i++){
        const x=(i-25)*.594;
        corn.push(cityTrim(.21,.25,.32,x,-.590,10.339,masonryColor(i),.036));
      }
      cityMesh(shell,'Cinquenta e um modilhões sob a cornija',corn,limestone);
    }

    // Platibanda e painéis de ferro com volutas.
    {
      const guards=cityPart('Platibanda da cobertura e gradil de ferro');
      const segments=[[-14.85,10,14.85,10],[-14.95,-10.2,-14.95,9.9],
        [14.95,-10.2,14.95,9.9],[-5.2,-10.25,6.4,-10.25]];
      for(const [i,[x0,z0,x1,z1]] of segments.entries()){
        const length=Math.hypot(x1-x0,z1-z0),g=cityPart('Gradil segmentado '+(i+1),(x0+x1)*.5,0,(z0+z1)*.5,guards);
        g.rotation.y=Math.atan2(z0-z1,x1-x0);
        const stonePieces=[],decor=[],metals=[];
        cityBox(g,length,.414,.33,0,.208,0,stoneD,.044).name='Base contínua de cantaria';
        const spans=Math.ceil(length/.762),pitch=length/spans;
        for(let bay=0;bay<spans;bay++){
          const x=(bay-(spans-1)*.5)*pitch,r=pitch*.183;
          stonePieces.push(cityTrim(pitch-.017,.097,.396,x,.458,0,masonryColor(bay+i),.025));
          for(const k of [-.40,-.23,0,.23,.40]){
            const heavy=k===0&&bay%4===0;
            metals.push(cityTrim(heavy?.056:.027,heavy?.641:.552,.029,x+k*pitch,.813,0,0x434550,.006));
          }
          for(const side of [-1,1]){
            const path=[];
            for(let k=0;k<=14;k++){
              const a=k/14*Math.PI*1.55,radius=r*(1-.61*k/14);
              path.push(new T.Vector3(x+side*(.130+Math.cos(a)*radius),.831+Math.sin(a)*radius,.002));
            }
            const geo=new T.TubeGeometry(new T.CatmullRomCurve3(path),14,.012,5);
            decor.push([geo,bay%4===0?0x67616b:0x54555e]);
          }
          if(bay%4===0){
            metals.push([new T.SphereGeometry(.040,7,5).translate(x,1.168,0),0xad8c59]);
          }
        }
        cityMesh(g,'Capas de pedra com juntas de assentamento',stonePieces,limestone);
        cityMesh(g,'Hastes e remates de ferro',metals,cityIron);
        cityMesh(g,'Volutas do gradil',decor,cityIron);
        cityBox(g,length,.042,.068,0,1.122,0,ironM,.011);
        cityBox(g,length,.040,.060,0,.561,0,ironM,.008);
      }
    }

    // Mansardas, lucarnas, chaminés e bulevar.
    const district=cityPart('Quarteirões e telhados de Paris');
    const roofMetal=K.vcol({roughness:.69,metalness:.30,emissive:0x4a516b,emissiveIntensity:.32});
    const stackMaterial=K.vcol({roughness:.95,emissive:0x61504a,emissiveIntensity:.31});
    const terracotta=K.mat(0xa67051,{roughness:.89,emissive:0x674537,emissiveIntensity:.37});
    const darkLining=K.mat(0x23242f,{roughness:.89,emissive:0x35333f,emissiveIntensity:.27});
    const unitMansard=mergeGeos([pr([0,0,1,1,0],[0,0,.84,.82,.78]),pr([0,0,.84,.82,.78],[0,0,.5,.42,1])]);
    const instBody=HM.map(()=>[]),instMan=[],instCorn=[],nearRoofs=[],smokeSources=[];
    const roofOn=(w,d,mh,x,z)=>{
      const a=Math.abs(x)*2/w,b=Math.abs(z)*2/d;
      if(a>1||b>1)return 0;
      const lower=Math.min((1-a)/.16,(1-b)/.18);
      if(lower<1)return lower*.78*mh;
      return (.78+.22*Math.min(1,(.84-a)/.34,(.82-b)/.4))*mh;
    };
    const roofSeams=(levels,counts,width=.0013)=>{
      const panels=[];
      for(const [index,[a,b]] of levels.slice(0,-1).map((a,index)=>[a,levels[index+1]]).entries()){
        const [w1,d1,y1,cz1=0]=a,[w2,d2,y2,cz2=0]=b;
        for(const side of [-1,1]){
          for(let i=0;i<=counts[0];i++){
            const u=i/counts[0]-.5;
            panels.push([cityBeam([w1*u,y1+.008,cz1+side*d1*.5],[w2*u,y2+.008,cz2+side*d2*.5],
              width,.0024),[0x484d5f,0x596072,0x525a6a][(i+index)%3]]);
          }
          for(let i=1;i<counts[1];i++){
            const u=i/counts[1]-.5;
            panels.push([cityBeam([side*w1*.5,y1+.008,cz1+d1*u],[side*w2*.5,y2+.008,cz2+d2*u],
              width,.0024),i%3?0x596072:0x4f5667]);
          }
        }
      }
      return panels;
    };
    const dorms=cityPart('Lucarnas com guarnição e vidros');
    const dormStone=[],dormCaps=[],dormIron=[],dormGlass=[];
    const dormBase=MIRA_BEVELED_PANEL(T,.80,.84,1.12,.049);
    const windowEdge=MIRA_BEVELED_PANEL(T,.57,.69,.068,.031);
    const windowPane=MIRA_BEVELED_PANEL(T,.45,.56,.027,.019);
    const sill=MIRA_BEVELED_PANEL(T,.73,.083,.174,.027);
    const midRail=new T.BoxGeometry(.452,.031,.045),centreRail=new T.BoxGeometry(.034,.57,.044);
    const dormer=(x,y,z,angle,lit,style)=>{
      const take=(list,source,color)=>list.push([source.rotateY(angle).translate(x,y,z),color]);
      take(dormStone,dormBase.clone().translate(0,-.04,-.215),masonryColor(style+2));
      take(dormStone,windowEdge.clone().translate(0,-.036,.365),masonryColor(style));
      take(dormStone,sill.clone().translate(0,-.398,.398),masonryColor(style+3));
      take(dormGlass,windowPane.clone().translate(0,-.042,.410),lit?0xf8c483:0x363748);
      take(dormIron,midRail.clone().translate(0,-.05,.437),lit?0x816e5e:0x575865);
      take(dormIron,centreRail.clone().translate(0,-.05,.437),lit?0x8a7666:0x62646f);
      for(const s of [-1,1]){
        const top=MIRA_BEVELED_PANEL(T,.552,.076,1.285,.020).rotateZ(-s*.53).translate(s*.229,.475,-.18);
        take(dormCaps,top,iColor(s,style));
      }
      const crest=cityArch(.79,.303);
      take(dormStone,new T.ExtrudeGeometry(crest,{depth:.108,bevelEnabled:false}).translate(0,.346,.332),
        masonryColor(style+4));
    };
    const iColor=(side,style)=>[0x626b81,0x717d90,0x565d76][(style+(side>0?1:0))%3];
    const chimneys=cityPart('Chaminés de alvenaria e potes de terracota'),stackParts=[],pots=[];
    const chimney=(x,z,h,len,base,across,smoke=false)=>{
      const shade=R()<.5?0xb88775:0xb4a69a,w=across?len:.55,d=across?.55:len;
      stackParts.push(cityTrim(w,h,d,x,base+h*.5,z,shade,.038));
      stackParts.push(cityTrim(w+.12,.14,d+.11,x,base+h,z,0xc3b4a6,.031));
      stackParts.push(cityTrim(w+.035,.094,d+.04,x,base+h-.171,z,0xa99b93,.019));
      if(smoke){
        for(let row=1;row<=Math.floor((h-.25)/.169);row++){
          const y=base+row*.169;
          stackParts.push([new T.BoxGeometry(w+.006,.011,d+.006).translate(x,y,z),0x7a645d]);
        }
      }
      const n=Math.max(1,Math.round(len/.3));
      for(let k=0;k<n;k++){
        const u=(k+.5)/n-.5,s=.8+R()*.5;
        const pipe=[x+(across?u*len:0),base+h+.064,z+(across?0:u*len),0,s];
        pots.push(pipe);
        if(smoke&&k===Math.floor(n*.5))smokeSources.push([pipe[0],pipe[1]+.422*s,pipe[2]]);
      }
    };
    const block=(cx,cz,w,d,top,v,o={})=>{
      const height=top-STREET,mh=o.mh||3,base=top+.27;
      if(o.close){
        const tinted=K.mat(v===0?0xa89681:0xa89887,{roughness:.93,emissive:0x645543,emissiveIntensity:.42});
        K.add(new T.BoxGeometry(w,height,d),[HM[v],HM[v],tinted,tinted,tinted,HM[v]],
          cx,STREET+height*.5,cz,{parent:district,cast:false}).name='Edifício vizinho em cantaria '+o.close;
        facade('Fachada vizinha do lado '+o.close,cx,top,cz+d*.5+.009,w-.045,height,Math.round(w/2.6),0,115+v);
      }else{
        instBody[v].push([cx,STREET+height*.5,cz,0,[w,height,d]]);
      }
      instCorn.push([cx,top+.12,cz,0,[w+.4,.30,d+.4]]);
      const item=[cx,base,cz,0,[w,mh,d]];
      instMan.push(item);
      if(o.dorm){
        nearRoofs.push(item);
        for(const side of o.dorm){
          const across=side==='f'||side==='b',length=across?w:d,n=Math.max(1,Math.floor((length-1.5)/2.4));
          const angle={f:0,b:Math.PI,r:Math.PI*.5,l:-Math.PI*.5}[side];
          for(let k=0;k<n;k++){
            const along=((k+.5)/n-.5)*length,off=(across?d:w)*.5-.62;
            const x=across?along:off*Math.sign(Math.sin(angle)),z=across?off*Math.sign(Math.cos(angle)):along;
            const y=base+roofOn(w,d,mh,x,z)+.47;
            dormer(cx+x,y,cz+z,angle,R()<.5,(k+v)%3);
          }
        }
      }
      if(o.chim!==false){
        const count=o.nc||2;
        for(let k=0;k<count;k++){
          const offset=(k%2?1:-1)*(w*.5-.3),z=(R()-.5)*d*.5;
          const h=(o.ch||2.2)*(.7+R()*.4),len=.9+R()*.9;
          const y=base+roofOn(w,d,mh,offset,z)-.1;
          chimney(cx+offset,cz+z,h+base+mh*.6-y,len,y,false);
        }
      }
    };
    block(-23,-1.15,15.6,22.7,-2.2,0,{mh:3.2,dorm:['f','r','b'],nc:0,close:'oeste'});
    block(22.6,-1.15,15,22.7,-1.7,2,{mh:3.1,dorm:['f','l','b'],nc:0,close:'leste'});
    for(const z of [-8,-2,4.5]){
      const hWest=1.6+R()*.8;
      const west=-1.93+roofOn(15.6,22.7,3.2,7.6,z+1.15)-.16;
      chimney(-15.4,z,hWest+.6-west,1.6,west,false,z!==-2);
      const hEast=1.4+R()*.9;
      const east=-1.43+roofOn(15,22.7,3.1,-7.20,z+2.65)-.16;
      chimney(15.4,z+1.5,hEast+.9-east,1.5,east,false,z!==-2);
    }
    {
      const glazings=cityPart('Quatro claraboias das mansardas vizinhas');
      const stained=K.mat(0x7995b4,{roughness:.24,metalness:.19,emissive:0xce9666,
        emissiveIntensity:.54,transparent:true,opacity:.85,depthWrite:false});
      for(const [x,y,z,w,d] of [[-22.5,.95,-5,2,3],[-24.5,.95,3.5,2,2.4],[22,1.4,-6,2.2,2.6],[23.4,1.4,2.5,1.8,3.2]]){
        const skylight=cityPart('Claraboia em duas águas',x,y,z,glazings),ridge=.45;
        cityBox(skylight,w+.16,.19,d+.15,0,-.045,0,ironM,.028);
        const run=Math.hypot(w*.5,ridge),slope=Math.atan2(ridge,w*.5);
        for(const s of [-1,1]){
          const pane=K.add(new T.PlaneGeometry(run,d).rotateX(-Math.PI*.5).rotateZ(-s*slope),stained,
            s*w*.25,ridge*.5,0,{parent:skylight,cast:false});
          pane.material.side=T.DoubleSide;
          for(const zz of [-d*.5,-d*.166,d*.166,d*.5]){
            cityBox(skylight,run+.031,.051,.047,s*w*.25,ridge*.5+.035,zz,ironM,.009).rotation.z=-s*slope;
          }
          cityBox(skylight,.057,.052,d+.06,s*w*.5,.033,0,ironM,.009);
        }
        cityBox(skylight,.088,.059,d+.08,0,ridge+.029,0,ironM,.015);
      }
    }
    let bx=-46;
    while(bx<46){
      const w=10+R()*4;
      block(bx+w*.5,-22.5,w,13,-2.6+R()*1.8,Math.floor(R()*4),{mh:2.8+R()*.6,dorm:['f'],nc:2,ch:2});
      bx+=w+.2;
    }
    bx=-60;
    while(bx<60){
      const w=11+R()*5;
      block(bx+w*.5,-38,w,14,-1+R()*2.5,Math.floor(R()*4),{mh:3+R(),dorm:['f'],nc:2});
      bx+=w+.3;
    }
    for(const s of [-1,1])for(let z=-12;z<30;z+=14){
      const w=12+R()*3;
      block(s*(31.5+w*.5),z+6,w,13,-.5+R()*2.5,Math.floor(R()*4),{mh:3.2,dorm:['f',s>0?'l':'r'],nc:2});
    }
    for(let z=-56;z> -215;z-=18+R()*5)for(let x=-130-z*.2;x<130-z*.2;x+=14+R()*7){
      if(x> -70&&x< -14&&z< -112&&z> -168)continue;
      block(x,z,11+R()*4,12,-2+R()*4.5,Math.floor(R()*4),{mh:2.6+R()*1.2,chim:R()<.5,nc:1});
    }
    {
      const opposite=cityPart('Fileira haussmanniana em frente ao desfile');
      const background=haussTex('#d6caae',91,[8,1]);
      const matte=K.mat(0xb1a691,{roughness:.94,emissive:0x706252,emissiveIntensity:.34});
      K.add(new T.BoxGeometry(84,30.4,12),[background,background,matte,background,background,matte],0,STREET+15.2,51,
        {parent:opposite,cast:false}).name='Corpo de pedra do bulevar';
      facade('Fachada voltada para o bulevar',0,8.4,44.991,83.95,30.4,25,Math.PI,91);
      cityBox(opposite,84.4,.35,12.4,0,8.55,51,cornL,.040);
      K.add(pr([0,51,84,12,8.6],[0,51,81,9.2,11]),zinc,0,0,0,{parent:opposite,cast:false});
      K.add(pr([0,51,81,9.2,11],[0,51,76,5,11.5]),zincTop,0,0,0,{parent:opposite,cast:false});
      const seamSet=roofSeams([[1,1,0],[81/84,9.2/12,.80],[76/84,5/12,1]],[127,5],.00030);
      const seamGeo=K.juntar(seamSet).scale(84,2.9,12).translate(0,8.6,51);
      K.add(seamGeo,roofMetal,0,0,0,{parent:opposite,cast:false}).name='Juntas de zinco no telhado oposto';
      for(let x=-38;x<38;x+=2.6){
        if(Math.abs(x-3.2)>2.4)dormer(x,9.68,45.5,Math.PI,R()<.55,Math.abs(Math.round(x))%3);
      }
      for(const x of [-30,-18,-8,16,27])chimney(x,49.5,2,1.8,11,true);
      // Chaminés no telhado do lado oposto e o respiro ao lado do posto.
      chimney(7.42,48.9,1.81,1.6,10.99,false);
    }
    cityMesh(dorms,'Peitoris, frontões e pedra das lucarnas',dormStone,limestone);
    cityMesh(dorms,'Coberturas nas lucarnas',dormCaps,roofMetal);
    cityMesh(dorms,'Caixilhos das lucarnas',dormIron,cityIron);
    cityMesh(dorms,'Vidros quentes e escuros das lucarnas',dormGlass,cityGlass);
    cityMesh(chimneys,'Pilastras e coroamentos de chaminé',stackParts,stackMaterial);
    const pipeProfile=[[.106,0],[.118,.023],[.111,.067],[.082,.363],[.092,.388],
      [.094,.413],[.088,.427],[.066,.427],[.065,.392],[.065,.316]];
    const pipeGeometry=new T.LatheGeometry(pipeProfile.map(p=>new T.Vector2(...p)),11);
    K.inst(pipeGeometry,terracotta,pots,{parent:chimneys,cast:false}).name='Potes de terracota de boca vazada';
    K.inst(new T.CircleGeometry(.069,10).rotateX(-Math.PI*.5).translate(0,.317,0),darkLining,pots,
      {parent:chimneys,cast:false}).name='Interior dos dutos de fumaça';
    HM.forEach((mat,i)=>K.inst(new T.BoxGeometry(1,1,1),mat,instBody[i],{parent:district,cast:false})
      .name='Edifícios distantes, cantaria '+(i+1));
    const ledge=[];
    for(const [width,height,depth,y,tint] of [
      [.944,.243,.944,-.354,0xada18b],[.974,.237,.974,-.117,0xd1c4af],
      [.998,.327,.998,.134,0xd9cfbc],[.970,.208,.970,.388,0xe7ddc9]
    ]){
      ledge.push([new T.BoxGeometry(width,height,depth).translate(0,y,0),tint]);
    }
    K.inst(K.juntar(ledge),K.vcol({roughness:.88}),instCorn,{parent:district,cast:false})
      .name='Cornijas escalonadas dos quarteirões';
    K.inst(unitMansard,zinc,instMan,{parent:district,cast:false}).name='Mansardas dos quarteirões';
    const roofDetail=K.juntar(roofSeams([[1,1,0],[.84,.82,.78],[.50,.42,1]],[19,13]));
    K.inst(roofDetail,roofMetal,nearRoofs,{parent:district,cast:false}).name='Frisos de zinco nas mansardas próximas';

    {
      const boulevard=cityPart('Bulevar arborizado abaixo da cobertura'),markings=[],curbs=[],lamps=[],trees=[];
      const asphalt=K.mat(0x272734,{roughness:.98,emissive:0x37313c,emissiveIntensity:.33});
      K.add(new T.PlaneGeometry(520,465).rotateX(-Math.PI*.5),K.mat(0x23232d,{roughness:1,
        emissive:0x302c38,emissiveIntensity:.28}),0,STREET-.015,-89,
        {parent:boulevard,cast:false}).name='Solo sob as ruas e os quarteirões';
      K.add(new T.PlaneGeometry(188,42).rotateX(-Math.PI*.5),asphalt,0,STREET,28,
        {parent:boulevard,cast:false}).name='Pavimento do bulevar';
      for(const [z,w] of [[12.3,5.1],[42.1,4.5]]){
        cityBox(boulevard,164,.19,w,0,STREET+.10,z,stoneD,.04);
        const edge=z<28?z+w*.5:z-w*.5;
        for(let i=0;i<108;i++){
          curbs.push(cityTrim(1.47,.20,.28,(i-53.5)*1.49,STREET+.115,edge,masonryColor(i),.023));
        }
      }
      for(let i=-17;i<=17;i++){
        markings.push([new T.PlaneGeometry(2.16,.09).rotateX(-Math.PI*.5).translate(i*4.5,STREET+.011,28),0x979292]);
      }
      for(const x of [-32.1,39.5])for(let i=0;i<13;i++){
        markings.push([new T.PlaneGeometry(3.08,.41).rotateX(-Math.PI*.5).translate(x,STREET+.012,17.14+i*1.60),
          0xb6a79b]);
      }
      cityMesh(boulevard,'Meios-fios de pedra peça a peça',curbs,limestone);
      cityMesh(boulevard,'Faixas interrompidas e travessias',markings,K.vcol({roughness:.96,
        emissive:0x4f4b4d,emissiveIntensity:.33}));
      for(let x=-40;x<=40;x+=6.5){
        trees.push([x+R(),-13-R(),14.6,R()*6,1.1+R()*.3]);
        trees.push([x+3+R(),-10.8-R(),42.5,R()*6,1.6+R()*.4]);
        lamps.push([x+3.2,STREET+.20,15.6]);
      }
      const leaves=[],trunks=[];
      const rng=K.rng(221947);
      for(const [x,y,z,yaw,scale] of trees){
        const foot=[x,STREET+.16,z],fork=[x+.23*Math.cos(yaw),y-scale*.75,z+.28*Math.sin(yaw)];
        trunks.push([cityBeam(foot,fork,.22*scale,.22*scale),0x605448]);
        for(let j=0;j<6;j++){
          const angle=yaw+j*Math.PI*2/6,r=.45+rng()*.68;
          const crown=[x+Math.cos(angle)*r*scale,y+(rng()-.4)*scale,z+Math.sin(angle)*r*scale];
          trunks.push([cityBeam(fork,crown,.094*scale,.094*scale),0x6e5e51]);
          leaves.push([new T.IcosahedronGeometry(1,1).scale(scale*(.70+rng()*.44),scale*(.47+rng()*.51),scale*.83)
            .rotateY(angle).translate(...crown),[0x425446,0x4c5d49,0x536554,0x3d4c43][j%4]]);
        }
      }
      cityMesh(boulevard,'Troncos e ramificações dos plátanos',trunks,stackMaterial);
      cityMesh(boulevard,'Copas irregulares dos dois alinhamentos de plátanos',leaves,K.vcol({roughness:.98,
        emissive:0x304131,emissiveIntensity:.40}));
      const postGeo=new T.LatheGeometry([[0,0],[.172,0],[.175,.135],[.109,.166],[.098,.51],
        [.062,.61],[.046,3.59],[.080,3.63],[.083,3.78]].map(p=>new T.Vector2(...p)),10);
      K.inst(postGeo,ironM,lamps,{parent:boulevard,cast:false}).name='Postes de ferro fundido';
      const shade=new T.CylinderGeometry(.079,.192,.18,6).translate(0,4.274,0);
      K.inst(shade,ironM,lamps,{parent:boulevard,cast:false}).name='Chapéus das lanternas do bulevar';
      K.inst(new T.CylinderGeometry(.145,.108,.43,6).translate(0,4.005,0),K.glow(0xf8bd83,1.38),
        lamps,{parent:boulevard,cast:false}).name='Vidros das lanternas do bulevar';
    }

    // Marcos do horizonte, com treliça em volume e cúpulas construídas por fiadas.
    const tower=cityPart('Torre Eiffel de ferro treliçado',-40,STREET,-140);
    tower.scale.setScalar(75/324);
    {
      const iron=[],crossbars=[],rivets=[],lights=[];
      const frame=[[0,51.8,10.6],[15,46.3,10.0],[29,39.5,8.8],[42,33.7,7.7],[57,28.45,7.0],
        [72,23.9,6.4],[88,19.6,5.9],[102,16.6,5.45],[115,14,5.1],
        [131,11.7,4.75],[149,9.5,4.40],[168,7.55,4.08],[188,5.95,3.77],[208,4.53,3.47],
        [228,3.38,3.06],[247,2.44,2.65],[264,1.79,2.20],[278,1.26,1.76]];
      const warmIron=[0x85674b,0x99724b,0x765b46],ironDetails=K.vcol({roughness:.62,metalness:.36,
        emissive:0xc27b36,emissiveIntensity:.76,envMapIntensity:.22});
      const ironBraceMat=K.vcol({roughness:.64,metalness:.26,emissive:0x9a602d,emissiveIntensity:.82});
      const glowingRail=K.vcol({roughness:.37,emissive:0xaf762e,emissiveIntensity:.92});
      const platformMetal=K.mat(0xae7750,{roughness:.64,metalness:.38,emissive:0xaa6327,emissiveIntensity:.68});
      const corners=[[-1,-1],[1,-1],[1,1],[-1,1]];
      const faceAt=(data,signX,signZ,index,spread=1)=>{
        const [y,offset,radius]=data,[u,v]=corners[index];
        return new T.Vector3(signX*offset+u*radius*spread,y,signZ*offset+v*radius*spread);
      };
      const rod=(batch,a,b,thickness,color)=>batch.push([cityBeam(a,b,thickness,thickness),color]);
      for(const [leg,[signX,signZ]] of corners.entries()){
        const root=cityPart('Pilar treliçado '+(leg+1),0,0,0,tower),posts=[],braces=[];
        for(let level=0;level<frame.length-1;level++){
          const low=frame[level],high=frame[level+1],y=(low[0]+high[0])*.5;
          const mid=low.map((n,i)=>(n+high[i])*.5);
          const thickness=T.MathUtils.lerp(1.36,.44,y/278);
          for(let face=0;face<4;face++){
            const next=(face+1)%4,A=faceAt(low,signX,signZ,face),B=faceAt(low,signX,signZ,next);
            const C=faceAt(high,signX,signZ,face),D=faceAt(high,signX,signZ,next);
            const midA=faceAt(mid,signX,signZ,face),midB=faceAt(mid,signX,signZ,next);
            rod(posts,A,C,thickness*1.13,warmIron[(face+leg)%3]);
            rod(braces,A,B,thickness*.59,0x98714c);rod(braces,midA,midB,thickness*.35,0x8c6247);
            rod(braces,A,midB,thickness*.55,0x916747);rod(braces,B,midA,thickness*.55,0x7f5b43);
            rod(braces,midA,D,thickness*.53,0x835e44);rod(braces,midB,C,thickness*.53,0x916d49);
            if(level<10){
              const p=A.clone().lerp(B,.5);
              rivets.push([new T.SphereGeometry(thickness*.52,5,4).translate(p.x,p.y,p.z),0xb38958]);
            }
          }
        }
        cityMesh(root,'Quatro montantes de ferro',posts,ironDetails);
        cityMesh(root,'Diagonais e travessas do pilar',braces,ironBraceMat);
        const center=new T.Vector3(signX*51.8,0,signZ*51.8);
        const foot=cityPart('Sapata de cantaria '+(leg+1),center.x,0,center.z,tower);
        cityBox(foot,28,3.4,28,0,1.7,0,stoneD,1.15);
        cityBox(foot,24.7,1.25,24.7,0,3.84,0,cornM,.58);
        cityBox(foot,22.4,.53,22.4,0,4.66,0,platformMetal,.17);
      }
      const towerSides=cityPart('Arcos inferiores e ligações dos pilares',0,0,0,tower);
      for(const side of [0,1,2,3]){
        const angle=side*Math.PI*.5,c=Math.cos(angle),s=Math.sin(angle);
        const local=(x,y,z)=>new T.Vector3(x*c+z*s,y,z*c-x*s);
        const archPath=[];
        for(let j=0;j<=18;j++){
          const u=j/18*Math.PI,x=-39*Math.cos(u);
          archPath.push(local(x,13+38*Math.sin(u),44-14*Math.sin(u)));
        }
        for(let j=1;j<archPath.length;j++){
          const a=archPath[j-1],b=archPath[j],up=new T.Vector3(0,2.45,0);
          rod(iron,a,b,1.42,0xaf7e4b);
          rod(iron,a.clone().add(up),b.clone().add(up),.76,0x997144);
          rod(crossbars,a,b.clone().add(up),.48,0x8f6847);
        }
        for(let row=3;row<frame.length-1;row++){
          const [low,c0,h0]=frame[row],[high,c1,h1]=frame[row+1];
          const x0=c0-h0,x1=c1-h1,z0=c0+h0,z1=c1+h1;
          const width=T.MathUtils.lerp(.91,.34,low/278);
          const a=local(-x0,low,z0),b=local(x0,low,z0),d=local(x1,high,z1),e=local(-x1,high,z1);
          rod(crossbars,a,b,width,row%3===0?0x815d44:0xa5784d);
          rod(crossbars,a,d,width*.61,0x8d6345);
          rod(crossbars,b,e,width*.61,0x9b6d4a);
        }
      }
      cityMesh(towerSides,'Arcos curvos de sustentação visual',iron,ironDetails);
      cityMesh(towerSides,'Travamento das quatro faces',crossbars,ironBraceMat);
      cityMesh(tower,'Rebites nas ligações de ferro',rivets,ironDetails);

      const glazing=K.mat(0x735238,{roughness:.45,emissive:0xd59246,emissiveIntensity:1.45});
      for(const [i,[y,width,deckHeight]] of [[57,75,4.0],[115,39,4.55],[276.5,14.3,5.4]].entries()){
        const landing=cityPart('Plataforma panorâmica '+(i+1),0,y,0,tower),balustrade=[],warmWindows=[];
        cityBox(landing,width,deckHeight*.37,width,0,.04,0,platformMetal,.74);
        cityBox(landing,width*.92,deckHeight*.56,width*.92,0,deckHeight*.46,0,platformMetal,.36);
        cityBox(landing,width*1.025,.60,width*1.025,0,deckHeight*.75,0,platformMetal,.24);
        const count=[22,14,7][i], spacing=width*.91/count,radius=width*.48;
        for(const angle of [0,Math.PI*.5,Math.PI,Math.PI*1.5]){
          const c=Math.cos(angle),s=Math.sin(angle),orient=(x,z)=>[x*c+z*s,z*c-x*s];
          for(let j=0;j<count;j++){
            const x=(j-(count-1)*.5)*spacing;
            const post=orient(x,radius+.65);
            balustrade.push([new T.BoxGeometry(.37,1.7,.31).rotateY(angle).translate(post[0],deckHeight*.75+.79,post[1]),0xad8157]);
            const windowCenter=orient(x,width*.464);
            warmWindows.push([new T.BoxGeometry(spacing*.74,deckHeight*.36,.38).rotateY(angle)
              .translate(windowCenter[0],deckHeight*.43,windowCenter[1]),j%6===2?0x706054:0xc5a36c]);
            const lamp=orient(x,radius+.8);
            lights.push([new T.SphereGeometry(.65,6,4).translate(lamp[0],y+deckHeight*.77,lamp[1]),0xd39b62]);
          }
          const [x,z]=orient(0,radius+.65);
          balustrade.push([new T.BoxGeometry(width*.991,.34,.40).rotateY(angle).translate(x,deckHeight*.75+1.58,z),0xc29869]);
        }
        cityMesh(landing,'Gradil de segurança da plataforma',balustrade,ironDetails);
        cityMesh(landing,'Galeria de janelas iluminadas',warmWindows,glowingRail);
      }
      cityMesh(tower,'Pontos dourados fixos nas plataformas',lights,glowingRail);
      const summit=cityPart('Cúpula técnica e antena da torre',0,279.3,0,tower);
      cityBox(summit,8.4,7.8,8.4,0,3.82,0,glazing,.67);
      K.cyl(2.3,5.50,4.9,platformMetal,0,9.08,0,{parent:summit,cast:false},10);
      K.cyl(1.4,1.9,7.2,platformMetal,0,14.6,0,{parent:summit,cast:false},9);
      for(let i=0;i<4;i++){
        K.cyl(.52,.71,8.7,platformMetal,0,21+i*6.18,0,{parent:summit,cast:false},8);
        K.cyl(.95,1.09,.32,glazing,0,21+i*6.18,0,{parent:summit,cast:false},8);
      }
      K.sphere(.64,K.glow(0xd97368,1.25),0,44.0,0,{parent:summit,cast:false},8,6);
      const beacon=cityPart('Farol giratório no topo da Torre Eiffel',0,290.4,0,tower);
      dyn(beacon);
      const beamGeo=new T.BufferGeometry(),beamPositions=[],beamUV=[],beamIndices=[],axes=12;
      const lengths=[0,18,58,110,172,240,292];
      for(const [i,x] of lengths.entries())for(let j=0;j<=axes;j++){
        const a=j/axes*2*Math.PI,r=1.1+x*.032;
        beamPositions.push(x,Math.cos(a)*r,Math.sin(a)*r);beamUV.push(x/292,j/axes);
        if(i<lengths.length-1&&j<axes){
          const p=i*(axes+1)+j,q=p+axes+1;beamIndices.push(p,q,p+1,p+1,q,q+1);
        }
      }
      beamGeo.setAttribute('position',new T.Float32BufferAttribute(beamPositions,3));
      beamGeo.setAttribute('uv',new T.Float32BufferAttribute(beamUV,2));beamGeo.setIndex(beamIndices);
      beamGeo.computeVertexNormals();
      const beamFade=K.canvasTex(256,32,(ctx,w,h)=>{
        const fade=ctx.createLinearGradient(0,0,w,0);
        fade.addColorStop(0,'rgba(255,232,188,.74)');fade.addColorStop(.16,'rgba(255,231,198,.40)');
        fade.addColorStop(.62,'rgba(218,223,255,.14)');fade.addColorStop(1,'rgba(218,223,255,0)');
        ctx.fillStyle=fade;ctx.fillRect(0,0,w,h);
      });
      const haze=new T.MeshBasicMaterial({map:beamFade,transparent:true,opacity:.52,side:T.DoubleSide,
        blending:T.AdditiveBlending,depthWrite:false,toneMapped:false});
      const projector=K.mat(0x9f9a95,{metalness:.58,roughness:.54,emissive:0x625a55,emissiveIntensity:.38});
      for(const angle of [0,Math.PI]){
        const arm=cityPart('Projetor do farol',0,0,0,beacon);arm.rotation.y=angle;
        K.cyl(1.2,1.4,2.7,projector,1.6,0,0,{parent:arm,rz:-Math.PI*.5,cast:false},12);
        K.add(new T.CircleGeometry(1,14).rotateY(Math.PI*.5),K.glow(0xffeed3,1.51),2.97,0,0,{parent:arm,cast:false});
        K.add(beamGeo,haze,2.96,0,0,{parent:arm,rz:.027,cast:false}).name='Facho com dissipação na névoa';
      }
      K.halo(0,290.4,0,6.2,0xffddac,.65,tower);
      const positions=new Float32Array(2700),colors=new Float32Array(2700),phases=[];
      for(let i=0;i<900;i++){
        const row=Math.floor(R()*(frame.length-1)),u=R(),face=Math.floor(R()*4),side=R();
        const [sx,sz]=corners[i%4];
        const [a,b]=[frame[row],frame[row+1]];
        const edge0=faceAt(a,sx,sz,face,1.035).lerp(faceAt(b,sx,sz,face,1.035),u);
        const next=(face+1)%4;
        const edge1=faceAt(a,sx,sz,next,1.035).lerp(faceAt(b,sx,sz,next,1.035),u);
        edge0.lerp(edge1,side*.22+.39).toArray(positions,i*3);
        phases.push((u+side*.51+i*.173)%1);
      }
      const sparkleGeometry=new T.BufferGeometry();
      sparkleGeometry.setAttribute('position',new T.BufferAttribute(positions,3));
      sparkleGeometry.setAttribute('color',new T.BufferAttribute(colors,3).setUsage(T.DynamicDrawUsage));
      const sparkle=new T.Points(sparkleGeometry,new T.PointsMaterial({size:3.4,sizeAttenuation:false,
        map:K.radialTex,vertexColors:true,transparent:true,blending:T.AdditiveBlending,depthWrite:false,toneMapped:false}));
      sparkle.name='Novecentos pontos de cintilação na estrutura';
      tower.add(sparkle);
      const updateSparkles=t=>{
        const on=t%26<9;sparkle.visible=on;
        if(!on)return;
        for(const [i,p] of phases.entries()){
          const pulse=Math.max(0,Math.sin((p+t*(2.08+(i%7)*.21))*Math.PI*2));
          const power=pulse**22*(1.08+p*.48);
          colors[3*i]=power*.95;colors[3*i+1]=power*.98;colors[3*i+2]=power;
        }
        sparkleGeometry.attributes.color.needsUpdate=true;
      };
      K.tick((dt,t)=>{beacon.rotation.y=t*.51;updateSparkles(t);});
    }

    {
      const basilica=cityPart('Basílica do Sacré-Cœur em Montmartre',75,STREET,-235);
      const cream=K.vcol({roughness:.88,emissive:0x968674,emissiveIntensity:.61});
      const cap=K.mat(0xbfbebc,{roughness:.83,emissive:0x938477,emissiveIntensity:.52});
      const shadow=K.mat(0x423b47,{roughness:.89,emissive:0x403437,emissiveIntensity:.54});
      const light=K.mat(0xb68e60,{roughness:.52,emissive:0xe9ab6e,emissiveIntensity:.65});
      const hill=new T.SphereGeometry(60,30,16,0,Math.PI*2,0,Math.PI/2).scale(1.32,.403,.90);
      const p=hill.attributes.position,heights=[];
      for(let i=0;i<p.count;i++){
        const x=p.getX(i),z=p.getZ(i),y=p.getY(i);
        p.setY(i,y<4?y:y+1.32*Math.sin(x*.067)*Math.cos(z*.124));
        heights.push(new T.Color(0x29362f).lerp(new T.Color(0x495348),.36+.28*Math.sin(x*.093+z*.047)));
      }
      hill.setAttribute('color',new T.Float32BufferAttribute(heights.flatMap(c=>c.toArray()),3));hill.computeVertexNormals();
      K.add(hill,K.vcol({roughness:1,emissive:0x3b4445,emissiveIntensity:.32}),0,0,0,{parent:basilica,cast:false})
        .name='Encosta de Montmartre';
      const details=[],windows=[],walls=[];
      const marble=[0xc4b6a6,0xcac2b7,0xb8ada0,0xd4c9b9];
      const block=(batch,w,h,d,x,y,z,i=0)=>batch.push([MIRA_BEVELED_PANEL(T,w,h,d,Math.min(.19,h*.13,d*.09))
        .translate(x,y,z),marble[i%4]]);
      block(walls,27,13.7,35.4,0,30.95,-1,1);
      block(walls,28.7,1.23,37.4,0,36.96,-1,0);
      block(walls,18.5,4.4,22.2,0,39.0,-2,2);
      block(walls,29.2,.91,34.1,0,24.53,0,3);
      block(walls,9.1,26.5,8.4,.10,39.0,-22,0);
      block(walls,10.3,1.24,9.25,.10,51.6,-22,1);
      block(walls,10.1,1.08,9.05,.10,48.2,-22,2);
      const stair=cityPart('Escadaria e patamares de Montmartre',0,0,0,basilica),terrace=[];
      for(let i=0;i<13;i++)block(terrace,21+.75*(12-i),.71,2.25,0,16.46+i*.61,46-i*2.13,i);
      block(terrace,29,1.41,8.5,0,23.9,20.7,2);
      for(const s of [-1,1])block(terrace,9,1.19,9.4,s*16.3,23.4,18,2);
      cityMesh(stair,'Degraus e muretas de pedra',terrace,cream);
      const facade=cityPart('Pórtico de três arcos',0,0,0,basilica),columns=[],arches=[];
      for(const x of [-11,-4.35,4.35,11]){
        columns.push([new T.CylinderGeometry(.89,1.07,8.62,12).translate(x,29.08,18.19),0xd4cabc]);
        block(columns,2.4,.81,2.85,x,24.75,18.19,1);
        block(columns,2.20,.63,2.50,x,33.36,18.19,0);
      }
      for(const [i,[x,r]] of [[-7.72,2.37],[0,3.23],[7.72,2.37]].entries()){
        const ring=new T.TorusGeometry(r,.45,7,16,Math.PI).scale(1,1.12,1);
        arches.push([ring.translate(x,32.58,18.7),marble[(i+1)%4]]);
        const shape=new T.Shape();
        shape.moveTo(-r,0);shape.lineTo(r,0);shape.lineTo(r,5.7);
        for(let j=0;j<=14;j++){const a=j*Math.PI/14;shape.lineTo(Math.cos(a)*r,5.7+Math.sin(a)*r*1.12);}
        shape.closePath();
        K.add(new T.ExtrudeGeometry(shape,{depth:.63,bevelEnabled:false}),shadow,x,26.8,16.77,{parent:facade,cast:false});
      }
      cityMesh(facade,'Colunas e bases do pórtico',columns,cream);
      cityMesh(facade,'Arquivoltas do pórtico',arches,cream);
      for(const s of [-1,1])for(let i=0;i<6;i++){
        const z=-14+i*5.52;
        block(details,.85,10,.89,s*13.6,30.42,z,i);
        windows.push([new T.BoxGeometry(.24,3.39,1.84).translate(s*13.57,32.67,z+2.1),0xffd689]);
        windows.push([new T.SphereGeometry(.91,10,6).scale(.23,.98,1).translate(s*13.57,34.43,z+2.1),0xffd990]);
      }
      cityMesh(basilica,'Corpo da basílica e campanário',walls,cream);
      cityMesh(basilica,'Pilastres nas laterais',details,cream);
      cityMesh(basilica,'Janelas laterais de arco',windows,K.vcol({roughness:.53,emissive:0x6e523e,emissiveIntensity:.72}));
      const dome=(name,x,y,z,r,height)=>{
        const g=cityPart(name,x,y,z,basilica),drum=[],trim=[];
        const profile=[[r,0],[r+.16,.45],[r,1.05],[r*.98,height*.36],[r*1.025,height*.40],
          [r*.953,height*.51],[r*.834,height*.66],[r*.670,height*.78],[r*.447,height*.90],[r*.189,height*.983],[0,height]];
        K.lathe(profile,cap,0,0,0,{parent:g,cast:false},32).name='Cúpula em perfil ogival';
        for(let i=0;i<12;i++){
          const a=i*Math.PI*2/12,c=Math.cos(a),s=Math.sin(a),base=r*1.028;
          trim.push([new T.BoxGeometry(r*.13,height*.287,.27).rotateY(-a+Math.PI*.5)
            .translate(base*c,height*.18,base*s),marble[i%4]]);
          drum.push([new T.BoxGeometry(r*.123,height*.205,.18).rotateY(-a+Math.PI*.5)
            .translate((base+.08)*Math.cos(a+.212),height*.185,(base+.08)*Math.sin(a+.212)),i%3===0?0xc0a07e:0x605254]);
        }
        cityMesh(g,'Pilastras entre as janelas do tambor',trim,cream);
        cityMesh(g,'Janelas no tambor da cúpula',drum,K.vcol({roughness:.63,emissive:0x725a4a,emissiveIntensity:.5}));
        K.cyl(r*.09,r*.135,height*.12,cap,0,height*1.033,0,{parent:g,cast:false},10);
        K.torus(r*.969,.16,light,0,height*.374,0,{parent:g,rx:Math.PI*.5,cast:false},6,32);
        K.box(.28,height*.14,.35,cap,0,height*1.145,0,{parent:g,cast:false});
        K.box(r*.175,.27,.35,cap,0,height*1.164,0,{parent:g,cast:false});
        return g;
      };
      dome('Cúpula central',0,39.86,0,7.03,19.62);
      for(const [i,[x,z]] of [[-10.13,12.08],[10.13,12.08],[-10.13,-12.08],[10.13,-12.08]].entries()){
        dome('Cúpula lateral '+(i+1),x,36.96,z,2.96,9.36);
      }
      dome('Cúpula do campanário',.10,52.05,-22,4.11,9.37);
    }

    {
      const moonMap=K.canvasTex(256,128,(ctx,w,h)=>{
        const rng=K.rng(291437);
        ctx.fillStyle='#c5cedb';ctx.fillRect(0,0,w,h);
        for(let i=0;i<73;i++){
          const x=rng()*w,y=rng()*h,r=1.7+rng()**2*17.0;
          ctx.fillStyle=i%4===0?'rgba(101,114,131,.24)':'rgba(149,164,184,.32)';
          ctx.beginPath();ctx.ellipse(x,y,r,r*(.55+rng()*.41),rng()*5,0,Math.PI*2);ctx.fill();
          ctx.strokeStyle='rgba(227,235,242,.33)';ctx.lineWidth=1.0;
          ctx.beginPath();ctx.ellipse(x+.50,y-.40,r,r*.69,0,3.1,5.1);ctx.stroke();
        }
      });
      const moon=K.add(new T.SphereGeometry(5.5,26,18),new T.MeshBasicMaterial({map:moonMap,color:0xf2eefe,fog:false}),
        -132,82,-268,{cast:false,ry:.58});
      moon.name='Lua sobre os telhados com mares e crateras';
      const moonHalo=K.halo(-132,82,-268,14.3,0x879cc0,.21);
      moonHalo.material.fog=false;
    }

    const stageBrass=K.mat(0xb18a5a,{roughness:.42,metalness:.66,emissive:0x6f5141,emissiveIntensity:.29});
    const stageBlack=K.mat(0x252431,{roughness:.50,metalness:.36,emissive:0x252333,emissiveIntensity:.28});
    const graphite=K.vcol({roughness:.56,metalness:.31,emissive:0x3f3946,emissiveIntensity:.26});
    const brushedGold=K.vcol({roughness:.39,metalness:.57,emissive:0x8c6c45,emissiveIntensity:.33});
    const inlay=K.mat(0xdecbb0,{roughness:.73,emissive:0x98846c,emissiveIntensity:.32});
    const stageFittings=K.mat(0xa2a1a9,{roughness:.46,metalness:.63,emissive:0x525460,emissiveIntensity:.36});
    const cord=(points,r,steps=28,sides=6)=>new T.TubeGeometry(
      new T.CatmullRomCurve3(points.map(p=>new T.Vector3(...p))),steps,r,sides);
    const stageCue=(key,duration,paint)=>{
      let version=0;
      K.tell(key,live=>{
        const ticket=++version;
        if(!live){paint(true,1,1);return;}
        paint(true,0,0);
        K.anim(duration,(e,u)=>{if(ticket===version)paint(true,e,u);});
      },()=>{version++;paint(false,0,0);});
    };
    const floorCentre=-2.25;
    const runway=cityPart('Passarela modular Lumière',0,0,floorCentre);
    {
      const surfaceTex=K.canvasTex(256,512,(g,w,h)=>{
        g.fillStyle='#24242e';g.fillRect(0,0,w,h);
        const seed=K.rng(80792);
        for(let i=0;i<430;i++){
          const x=seed()*w,z=seed()*h,length=8+seed()*124;
          g.fillStyle=i%3?'rgba(227,222,214,.018)':'rgba(8,7,12,.045)';
          g.fillRect(x,z,.65,length);
        }
        for(const at of [.083,.91]){
          const g1=g.createLinearGradient(0,0,w,0);
          g1.addColorStop(0,'rgba(224,233,250,0)');
          g1.addColorStop(at,'rgba(224,233,250,.10)');
          g1.addColorStop(Math.min(.997,at+.034),'rgba(224,233,250,0)');
          g1.addColorStop(1,'rgba(224,233,250,0)');
          g.fillStyle=g1;g.fillRect(0,0,w,h);
        }
      },[1,1]);
      const coat=K.texMat(surfaceTex,{roughness:.115,relief:.07,metalness:.69,envMapIntensity:1.55,
        emissive:0x242431,emissiveIntensity:.22});
      cityBox(runway,2.195,.466,14.689,0,.234,0,stageBlack,.035).name='Base de treliça revestida em laca';
      const stageJoins=[],inlays=[],heads=[],lights=[],house=[];
      for(let i=0;i<14;i++){
        const z=(i-6.5)*1.045;
        const sheet=cityBox(runway,2.072,.042,1.038,0,.483,z,coat,.008);
        sheet.name='Painel de laca polida '+(i+1);
        stageJoins.push(cityTrim(2.067,.003,.008,0,.488,z-.523,0x2b2a34,.001));
        for(const s of [-1,1]){
          stageJoins.push(cityTrim(.027,.036,1.039,s*1.042,.484,z,0x987449,.005));
          house.push(cityTrim(.058,.054,1.037,s*1.086,.475,z,0x393640,.008));
          house.push(cityTrim(.032,.045,1.037,s*1.093,.102,z,0x37323c,.006));
          lights.push(cityTrim(.022,.004,1.028,s*1.088,.504,z,0xffedc6,.001));
          for(const at of [-.346,.346]){
            heads.push([new T.CylinderGeometry(.011,.011,.005,7).translate(s*1.062,.508,z+at),0xcbac7d]);
          }
          const edge=new T.BoxGeometry(.008,.007,.951).translate(s*1.113,.109,z);
          inlays.push([edge,0xc9985d]);
        }
      }
      cityMesh(runway,'Juntas finas e perfis de latão',stageJoins,brushedGold);
      cityMesh(runway,'Canais de alumínio das fitas de luz',house,graphite);
      cityMesh(runway,'Cabeças dos parafusos nas bordas',heads,brushedGold);
      cityMesh(runway,'Fitas de LED com cobertura leitosa',lights,new T.MeshBasicMaterial({vertexColors:true}));
      cityMesh(runway,'Filetes laterais acesos',inlays,K.vcol({roughness:.55,emissive:0xffa95c,emissiveIntensity:.54}));
      const lip=cityBox(runway,2.19,.166,.048,0,.332,7.327,stageBlack,.013);
      lip.name='Travessa frontal com quinas boleadas';
      const marker=cityPart('Marcação de pose em fita de latão',0,.508,6.55,runway);
      for(let i=0;i<4;i++){
        const angle=Math.PI*.25+i*Math.PI*.5;
        cityBox(marker,.195,.003,.038,Math.cos(angle)*.121,0,Math.sin(angle)*.121,stageBrass,.001).rotation.y=-angle;
      }
      for(const z of [-7,-4,-1,2]){
        const highlight=K.pool(0,z,.8,0xffe5c8,.26,.51);
        highlight.scale.set(1.31,1,.67);
      }
      K.col(-1.15,-9.6,1.15,5.1);
      const stair=cityPart('Dois degraus da passarela com frisos antiderrapantes',-1.54,0,-8.3),rubber=[];
      for(const [i,dx] of [-.21,.21].entries()){
        const height=(i+1)*.17;
        cityBox(stair,.413,height,.90,dx,height*.5,0,lacquer,.027);
        cityBox(stair,.41,.014,.878,dx,height+.005,0,stageBlack,.003);
        cityBox(stair,.025,.022,.899,dx-.202,height+.002,0,stageBrass,.004);
        for(let strip=0;strip<7;strip++){
          rubber.push(cityTrim(.014,.008,.817,dx+(strip-3)*.048,height+.012,0,0x565362,.002));
        }
      }
      cityMesh(stair,'Sulcos nos degraus',rubber,graphite);
    }

    const portal=cityPart('Portal de alta-costura Lumière',0,0,-9.75);
    {
      const canvas=K.canvasTex(512,256,(g,w,h)=>{
        const rng=K.rng(42630);
        g.fillStyle='#ddd0bd';g.fillRect(0,0,w,h);
        for(let i=0;i<690;i++){
          const x=rng()*w,y=rng()*h;
          g.fillStyle=i%4?'rgba(253,243,217,.15)':'rgba(96,70,60,.09)';
          g.fillRect(x,y,1+rng()*16,.75);
        }
        g.strokeStyle='rgba(101,75,58,.18)';g.strokeRect(11,11,w-22,h-22);
        g.strokeStyle='rgba(248,234,217,.55)';g.strokeRect(17,17,w-34,h-34);
        K.grain(g,w,h,5);
      });
      const satinPaper=K.texMat(canvas,{roughness:.68,relief:.19,emissive:0x8a7d73,emissiveIntensity:.23});
      const plating=[],cornices=[],couplers=[];
      for(const s of [-1,1]){
        cityBox(portal,3.836,4.8,.286,s*3.076,2.40,0,inlay,.032).castShadow=true;
        cityBox(portal,3.800,.165,.084,s*3.078,.103,.174,stageBrass,.025);
        for(let col=0;col<3;col++){
          const x=s*(1.89+col*1.195);
          const facade=cityBox(portal,1.139,4.299,.029,x,2.388,.152,satinPaper,.012);
          facade.name='Painel acetinado da grife';
          cornices.push(cityTrim(.018,4.383,.017,x-.582,2.389,.172,0xd0b087,.004));
          cornices.push(cityTrim(.018,4.383,.017,x+.582,2.389,.172,0xd0b087,.004));
          for(const yy of [.288,4.49]){
            cornices.push(cityTrim(1.169,.017,.019,x,yy,.170,0xc6a77b,.004));
          }
        }
        const side=s*1.184;
        plating.push(cityTrim(.106,3.195,.369,side,1.597,.019,0xab815c,.018));
        plating.push(cityTrim(.183,.191,.278,side,.104,.138,0xbc956c,.029));
        plating.push(cityTrim(.191,.098,.286,side,3.153,.105,0xcba980,.021));
        couplers.push(cityTrim(.071,.738,.105,s*3.14,5.062,.062,0x48434b,.015));
      }
      cityBox(portal,2.31,1.70,.28,0,3.95,0,inlay,.028).castShadow=true;
      cityBox(portal,10.08,.104,.363,0,4.856,0,stageBrass,.023);
      cityBox(portal,9.98,.049,.390,0,4.922,0,stageBlack,.009);
      cityMesh(portal,'Guarnições com base e capitel',plating,brushedGold);
      cityMesh(portal,'Filetes dos painéis de seda',cornices,brushedGold);
      cityMesh(portal,'Suportes do letreiro na cornija',couplers,graphite);
      K.col(-5,-10,-1.15,-9.55);K.col(1.15,-10,5,-9.55);

      const velvet=K.mat(0x211b2b,{roughness:.97,side:T.DoubleSide,
        emissive:0x31273b,emissiveIntensity:.32});
      const hanging=cityPart('Cortina de veludo do acesso',0,0,-.09,portal);
      for(const side of [-1,1]){
        const sheet=new T.PlaneGeometry(1.115,3.075,44,19),p=sheet.attributes.position;
        for(let i=0;i<p.count;i++){
          const u=p.getX(i)/1.115+.5,v=p.getY(i)/3.075+.5;
          const edge=Math.pow(1-u,2)*Math.sin(Math.PI*v)*.126;
          const x=side*(.025+u*1.104+edge);
          const y=v*3.071+.021+Math.pow(1-v,5)*.015*Math.cos(u*25);
          const z=.063*Math.sin(u*Math.PI*15+.50*v)+.025*Math.cos(u*32-v*.69);
          p.setXYZ(i,x,y,z);
        }
        sheet.computeVertexNormals();
        K.add(sheet,velvet,0,0,0,{parent:hanging,cast:false}).name='Pano plissado '+(side<0?'esquerdo':'direito');
      }
      K.cyl(.019,.019,2.32,stageBrass,0,3.108,-.03,{parent:hanging,rz:Math.PI*.5,cast:false},12);
      const seals=cityPart('Medalhão dourado da grife',0,3.611,.182,portal);
      K.cyl(.333,.333,.026,inlay,0,0,0,{parent:seals,rx:Math.PI*.5,cast:false},40);
      K.torus(.334,.021,stageBrass,0,0,.014,{parent:seals,cast:false},6,42);
      const monogram=K.sign('L',.51,.51,0,.008,.033,{color:'#906943',size:104,w:128,h:128,parent:seals,font:'Georgia, serif'});
      monogram.name='Monograma em medalhão de latão';
      K.sign('PARIS · HAUTE COUTURE · AUTOMNE',5.64,.30,0,4.642,.170,
        {parent:portal,color:'#514239',font:'Georgia, serif',size:39,weight:400,w:1024,h:64});
      K.halo(0,1.92,-9.69,1.17,0xffc5a2,.22);

      const sign=cityPart('Letreiro volumétrico Lumière',0,5.51,.099,portal),strokes=[];
      cityBox(sign,7.37,1.18,.122,0,0,0,stageBlack,.060).name='Caixa de laca do letreiro';
      for(const y of [-.524,.524])cityBox(sign,7.13,.019,.018,0,y,.076,stageBrass,.006);
      for(const s of [-1,1]){
        cityBox(sign,.019,1.049,.018,s*3.566,0,.076,stageBrass,.006);
        for(let i=0;i<4;i++){
          cityBox(sign,.601-i*.091,.022,.025,s*(3.06+i*.026),(i-1.5)*.080,.085,stageBrass,.004);
        }
      }
      const glyphs=[
        [[[0,1],[0,0],[.71,0]]],
        [[[0,1],[0,.275],[.035,.137],[.15,.035],[.28,0],[.54,0],[.68,.048],[.783,.17],[.814,.28],[.814,1]]],
        [[[0,0],[0,1],[.47,.37],[.91,1],[.91,0]]],
        [[ [.36,0],[.36,1] ],[[.079,0],[.644,0]],[[.091,1],[.628,1]]],
        [[[.75,1],[0,1],[0,0],[.75,0]],[[0,.54],[.61,.54]],[[.31,1.22],[.165,1.36]]],
        [[[0,0],[0,1],[.50,1],[.64,.955],[.746,.858],[.779,.745],[.744,.625],[.635,.527],[.51,.495],[0,.495]],
          [[.437,.497],[.81,0]]],
        [[[.75,1],[0,1],[0,0],[.75,0]],[[0,.54],[.61,.54]]],
      ];
      for(const [i,paths] of glyphs.entries()){
        for(const path of paths)for(let j=1;j<path.length;j++){
          const at=([x,y])=>[(i-3)*.685+(x-.385)*.64,(y-.53)*.580,.103];
          strokes.push([cityBeam(at(path[j-1]),at(path[j]),.028,.031),0xfcf0dc]);
        }
      }
      const letters=cityMesh(sign,'Letras de acrílico com luz interna',strokes,K.glow(0xffead5,2.05));
      const lettersLit=letters.material,lettersDim=K.mat(0x8d7968,{roughness:.54,emissive:0x5f4d46,emissiveIntensity:.16});
      dyn(letters);
      const glow=K.halo(0,5.51,-9.49,3.17,0xffefd4,.27);
      const wash=K.plight(0,3.2,-7.6,0xffeedb,1.53,9);
      {
        const fuse=cityPart('Quadro de força da grife',5.6,0,-9.8);
        cityBox(fuse,.438,.073,.283,0,.052,.013,stageBlack,.032);
        cityBox(fuse,.134,.99,.151,0,.554,.016,stageFittings,.019);
        cityBox(fuse,.605,.819,.245,0,1.309,.006,stageFittings,.057).name='Gabinete com borda dobrada';
        cityBox(fuse,.534,.742,.032,0,1.308,.144,stageBlack,.032).name='Porta montada sobre a junta';
        cityBox(fuse,.376,.254,.031,0,1.471,.164,stageBlack,.024);
        cityBox(fuse,.205,.230,.044,-.102,1.250,.171,stageFittings,.025);
        const switcher=cityPart('Alavanca da chave geral',-.105,1.236,.196,fuse);
        K.cyl(.034,.034,.067,stageFittings,0,0,0,{parent:switcher,rx:Math.PI*.5,cast:false},10);
        cityBox(switcher,.060,.149,.046,0,.064,.025,K.mat(0xa54647,{roughness:.5}),.021);
        dyn(switcher);
        const lampRim=K.cyl(.044,.044,.020,stageBrass,.161,1.427,.186,{parent:fuse,rx:Math.PI*.5,cast:false},16);
        lampRim.name='Soquete do piloto';
        const ready=K.glow(0x65e9a1,1.81),cut=K.glow(0xf64b55,2.02);
        const stateLed=K.sphere(.034,ready,.161,1.428,.199,{parent:fuse,cast:false},12,8);
        stateLed.scale.z=.38;dyn(stateLed);stateLed.name='Piloto do quadro de força';
        const face=K.sign('SECTIONNEUR',.339,.090,0,1.601,.176,{parent:fuse,bg:'#372f35',color:'#efd6ad',size:31,w:240,h:64});
        face.name='Plaqueta da chave geral';
        for(const y of [1.094,1.567]){
          cityBox(fuse,.061,.083,.071,-.286,y,.143,stageBrass,.010);
        }
        for(let i=0;i<4;i++){
          const x=(i-1.5)*.087;
          K.cyl(.025,.026,.049,stageBrass,x,.908,.014-i*.01,{parent:fuse,cast:false},9);
          K.add(cord([[x,.897,.014-i*.01],[x,.801,-.027],[x-.044,.639,-.056],
            [x-.055,.31,-.065],[x-.055,.091,-.080]],.013,17),stageBlack,0,0,0,{parent:fuse,cast:false});
        }
        K.col(5.25,-10,5.95,-9.6);
        stageCue('letreiro',1.4,(active,progress,u)=>{
          switcher.rotation.z=active?2.39*progress:0;
          stateLed.material=active&&u>.11?cut:ready;
          const on=!active||(u<.86&&(u<.17||Math.sin(73*u)>-.24));
          letters.material=on?lettersLit:lettersDim;
          glow.visible=on;
          wash.intensity=on?1.53:.59;
        });
      }

      const vaseMat=K.mat(0xbab4aa,{roughness:.47,emissive:0x88736a,emissiveIntensity:.24,metalness:.19});
      const foliage=K.vcol({roughness:.87,side:T.DoubleSide,emissive:0x394a42,emissiveIntensity:.33});
      const petals=K.vcol({roughness:.83,side:T.DoubleSide,emissive:0xa5928d,emissiveIntensity:.29});
      for(const x of [-4.4,4.4]){
        const bouquet=cityPart('Hortênsias brancas em vaso estriado',x,0,-9.2),twigs=[],blossoms=[],ribs=[];
        K.lathe([[0,0],[.176,.005],[.201,.045],[.207,.236],[.254,.497],[.300,.775],
          [.325,.858],[.320,.889],[.297,.889],[.288,.853],[.274,.75],[.208,.326],[.167,.061],[0,.056]],
          vaseMat,0,0,0,{parent:bouquet,cast:false},28);
        K.cyl(.287,.289,.033,stageBlack,0,.796,0,{parent:bouquet,cast:false},23);
        for(let i=0;i<20;i++){
          const a=i*Math.PI/10,polar=r=>[r*Math.cos(a),r*Math.sin(a)];
          const [u,v]=polar(.211),[u1,v1]=polar(.262),[u2,v2]=polar(.304);
          ribs.push([cord([[u,.206,v],[u1,.531,v1],[u2,.811,v2]],.007,9),0xc2b5aa]);
        }
        cityMesh(bouquet,'Estrias verticais na cerâmica',ribs,K.vcol({roughness:.56,emissive:0x7e6f65,emissiveIntensity:.23}));
        for(let i=0;i<9;i++){
          const radius=.16+R()*.046,px=(R()-.5)*.50,py=1.052+R()*.35,pz=(R()-.5)*.40;
          twigs.push([cityBeam([px*.22,.797,pz*.20],[px,py,pz],.014,.017),0x626a50]);
          for(const a of [i*2.4,i*2.4+1.25]){
            const g=new T.SphereGeometry(1,7,4).scale(.076,.011,.143).rotateX(-.34).rotateY(a)
              .translate(px+Math.sin(a)*.091,.96+(i%3)*.081,pz+Math.cos(a)*.087);
            twigs.push([g,0x48614a]);
          }
          for(let n=0;n<17;n++){
            const v=(n+.45)/16.9,a=n*2.4,spread=radius*Math.sqrt(v);
            const cx=px+Math.sin(a)*spread,cz=pz+Math.cos(a)*spread,cy=py+.024+.143*Math.sqrt(1-v);
            for(let k=0;k<4;k++){
              const q=k*Math.PI*.5+a;
              blossoms.push([new T.SphereGeometry(1,6,4).scale(.029,.009,.039).rotateY(q)
                .translate(cx+Math.sin(q)*.032,cy+(k%2)*.005,cz+Math.cos(q)*.033),
                [0xded5ce,0xe9e1d8,0xc8ced6][(i+n+k)%3]]);
            }
          }
        }
        cityMesh(bouquet,'Ramos e folhas da hortênsia',twigs,foliage);
        cityMesh(bouquet,'Flores brancas com quatro pétalas',blossoms,petals);
        K.colR(x,-9.2,.38);
      }
    }

    // Primeira fila, encostos torneados e credenciais reservadas.
    {
      const audience=cityPart('Plateia de cadeiras Chiavari'),chairFrames=[],chairs=[],seatPiping=[];
      const wool=K.mat(0xd2c3b2,{roughness:.91,emissive:0x8b7d74,emissiveIntensity:.31});
      const oldGold=[0xb88b59,0xc2965e,0xcaa371,0xd6ad7a,0xb38b60];
      const rail=(p,q,r,index)=>chairFrames.push([cityBeam(p,q,r,r),oldGold[index%5]]);
      const turned=(a,b,profile,color)=>{
        const start=new T.Vector3(...a),end=new T.Vector3(...b),axis=end.clone().sub(start);
        const q=new T.Quaternion().setFromUnitVectors(new T.Vector3(0,1,0),axis.clone().normalize());
        const geo=new T.LatheGeometry(profile.map(([r,t])=>new T.Vector2(r,t*axis.length())),9);
        chairFrames.push([geo.applyMatrix4(new T.Matrix4().makeRotationFromQuaternion(q)).translate(...start.toArray()),color]);
      };
      const turning=[[.012,0],[.013,.12],[.015,.25],[.013,.45],[.018,.62],[.015,.69],
        [.012,.84],[.019,.91],[.019,1]];
      for(const side of [-1,1]){
        for(const depth of [-1,1]){
          const x=side*.185,z=depth*.173;
          turned([x*1.065,.002,z*1.09],[x,.443,z],turning,oldGold[(side+depth+4)%5]);
        }
        turned([side*.18,.431,-.176],[side*.193,1.034,-.235],
          [[.018,0],[.013,.15],[.019,.24],[.014,.35],[.013,.46],[.017,.74],[.017,.94],[.020,.973],[.015,1]],oldGold[2]);
        rail([side*.185,.225,-.186],[side*.185,.225,.183],.024,2);
        rail([side*.181,.438,-.175],[side*.181,.438,.177],.042,2);
        rail([-.184,.235,side*.185],[.184,.235,side*.185],.022,side+2);
        rail([-.184,.440,side*.176],[.184,.440,side*.176],.046,side+3);
      }
      for(const [i,y] of [.682,.872,.994].entries()){
        const z=-.175-(y-.44)*.112;
        const cross=cord([[-.187,y,z],[-.086,y+.031,z+.009],[0,y+.038,z+.013],
          [.086,y+.031,z+.009],[.187,y,z]],i===2?.014:.011,15,7);
        chairFrames.push([cross,oldGold[i+1]]);
      }
      for(const [i,x] of [-.126,-.063,0,.063,.126].entries()){
        turned([x,.706,-.204],[x,.902,-.224],[[.007,0],[.008,.23],[.005,.40],
          [.009,.61],[.010,.78],[.007,1]],oldGold[(i+1)%5]);
      }
      const cushion=MIRA_BEVELED_PANEL(T,.393,.062,.379,.035).translate(0,.478,.005);
      for(const side of [-1,1]){
        seatPiping.push([cord([[-.168,.484,side*.180],[-.118,.485,side*.187],[0,.486,side*.188],
          [.118,.485,side*.187],[.168,.484,side*.177]],.005,16,6),0xe5d2b5]);
        seatPiping.push([cord([[side*.189,.485,-.153],[side*.195,.482,-.082],
          [side*.197,.483,0],[side*.193,.484,.096],[side*.179,.483,.171]],.005,16,6),0xdaccba]);
      }
      const paper=K.mat(0xe3d7c8,{roughness:.88,emissive:0xab9379,emissiveIntensity:.29});
      const redPaper=K.mat(0xd63951,{roughness:.79,emissive:0x8f1938,emissiveIntensity:.48});
      const cardFaceTex=K.canvasTex(256,128,(g,w,h)=>{
        g.fillStyle='#e4d4b9';g.fillRect(0,0,w,h);
        g.strokeStyle='#987749';g.lineWidth=4;g.strokeRect(10,10,w-20,h-20);
        g.fillStyle='#614e44';g.font='bold 32px Georgia';g.textAlign='center';g.fillText('RÉSERVÉ',w*.5,h*.57);
        g.strokeStyle='#ab8c5a';g.beginPath();g.moveTo(70,81);g.lineTo(186,81);g.stroke();
      });
      const cardFace=K.texMat(cardFaceTex,{roughness:.83,emissive:0x997952,emissiveIntensity:.30});
      const cards=[],cardBase=[],seatZ=k=>-6.8+k*.75;
      for(const side of [-1,1]){
        for(const rx of [1.75,2.55])for(let k=0;k<15;k++){
          const x=side*rx,z=seatZ(k),ry=side>0?-Math.PI/2:Math.PI/2;
          chairs.push([x,0,z,ry]);
          if(rx===1.75&&!(side>0&&k===12)){
            const yaw=ry+R()*.4-.2;cards.push([x,.560,z,yaw]);
            cardBase.push([x,.539,z,yaw]);
          }
        }
        K.col(side*1.5,-7.1,side*2.85,4);
        const r1=side>0?[0,2,4,6,10,14]:[0,2,4,6,8,12,14],r2=[1,3,5,7,9,11,13];
        r1.forEach(k=>K.slot(side*1.75,seatZ(k),0,seatZ(k),'sit'));
        r2.forEach(k=>K.slot(side*2.55,seatZ(k),0,seatZ(k),'sit'));
      }
      K.inst(K.juntar(chairFrames),brushedGold,chairs,{parent:audience,cast:false}).name='Sessenta estruturas torneadas';
      K.inst(cushion,wool,chairs,{parent:audience,cast:false}).name='Almofadas chanfradas da plateia';
      K.inst(K.juntar(seatPiping),limestone,chairs,{parent:audience,cast:false}).name='Vivos nas costuras dos assentos';
      const folded=MIRA_BEVELED_PANEL(T,.126,.064,.014,.004).rotateX(-.39);
      K.inst(folded,paper,cardBase,{parent:audience,cast:false}).name='Bases dobradas dos cartões';
      K.inst(new T.PlaneGeometry(.119,.057).rotateX(-.39),cardFace,cards,{parent:audience,cast:false}).name='Cartões reservados com filete dourado';

      const place=cityPart('Lugar reservado da missão',1.75,0,2.2,audience);
      place.rotation.y=-Math.PI/2;
      const invitation=cityPart('Cartão do assento reservado',0,.557,.028,place);dyn(invitation);
      cityBox(invitation,.121,.021,.074,0,-.034,-.021,paper,.006);
      const frame=cityBox(invitation,.123,.075,.013,0,0,0,paper,.005);
      frame.rotation.x=-.32;
      const face=K.add(new T.PlaneGeometry(.111,.063).rotateX(-.32),cardFace,0,0,.009,{parent:invitation,cast:false});
      face.name='Cartão com nome voltado para a passarela';
      const seals=cityPart('Selo em relevo do cartão',0,.003,.016,invitation);
      K.cyl(.014,.014,.006,stageBrass,0,0,0,{parent:seals,rx:Math.PI*.5,cast:false},12);
      seals.visible=false;
      const bow=cityPart('Laço vermelho amarrado no encosto',0,.952,-.249,place);dyn(bow);
      const red=K.mat(0xb42445,{roughness:.49,metalness:.14,side:T.DoubleSide,
        emissive:0xa41738,emissiveIntensity:.54});
      const satinRim=K.mat(0xe14e69,{roughness:.37,emissive:0x932441,emissiveIntensity:.39});
      const ribbon=(name,g,b,x,y,z,yaw)=>{
        const mesh=K.add(g,b,x,y,z,{parent:bow,ry:yaw,cast:false});mesh.name=name;return mesh;
      };
      for(const s of [-1,1]){
        const outer=new T.Shape();
        outer.moveTo(0,-.027);outer.bezierCurveTo(s*.094,-.093,s*.241,-.076,s*.236,.043);
        outer.bezierCurveTo(s*.227,.127,s*.118,.117,0,.036);outer.closePath();
        const hole=new T.Path();
        hole.moveTo(s*.054,.001);hole.bezierCurveTo(s*.120,.068,s*.190,.088,s*.203,.042);
        hole.bezierCurveTo(s*.212,-.021,s*.127,-.031,s*.054,.001);hole.closePath();outer.holes.push(hole);
        ribbon('Alça oca do laço',new T.ExtrudeGeometry(outer,{depth:.025,bevelEnabled:true,
          bevelThickness:.008,bevelSize:.007,bevelSegments:1,curveSegments:10}),red,0,0,-.019,s*.40);
        const tail=new T.PlaneGeometry(.082,.272,5,12),p=tail.attributes.position;
        for(let i=0;i<p.count;i++){
          const x=p.getX(i),t=T.MathUtils.clamp(p.getY(i)/.272+.5,0,1);
          p.setXYZ(i,s*(.023+Math.pow(t,1.25)*.111)+x,-t*.272+Math.max(0,t-.82)*(.06-Math.abs(x)),.031*Math.sin(t*7+s*.20));
        }
        tail.computeVertexNormals();
        ribbon('Ponta ondulada da fita',tail,red,0,-.033,-.012,0);
      }
      cityBox(bow,.099,.098,.077,0,0,0,satinRim,.027).name='Nó acetinado central';
      stageCue('cartao',.77,(active,e)=>{
        bow.visible=active;
        bow.scale.setScalar(active?.35+.65*e:1);
        invitation.scale.setScalar(active?1+1.16*e:1);
        frame.material=active?redPaper:paper;
        face.material=active?redPaper:cardFace;
        seals.visible=active;
      });
    }

    // Torres, projetores articulados e cordões de lâmpadas.
    {
      const fixtures=cityPart('Iluminação do desfile');
      const aluminium=K.vcol({roughness:.48,metalness:.62,emissive:0x737482,emissiveIntensity:.37});
      const gusset=K.mat(0xa5a4af,{roughness:.47,metalness:.58,emissive:0x606173,emissiveIntensity:.41});
      const fixtureTones=[0xe6ddd8,0xafaeb6,0xc2bdbb];
      const rigNodes=[[-3.4,5.3],[3.4,5.3],[-3,-9],[3,-9]];
      const trussFrame=[],trussFasteners=[],module=new T.CylinderGeometry(.026,.026,4.554,8,1,true);
      const corners=[[-.136,-.136],[.136,-.136],[.136,.136],[-.136,.136]];
      for(const [i,[x,z]] of corners.entries()){
        trussFrame.push([module.clone().translate(x,2.29,z),fixtureTones[i%3]]);
        for(const y of [.066,1.159,2.304,3.448,4.581]){
          trussFasteners.push([new T.CylinderGeometry(.036,.036,.063,8).translate(x,y,z),0x9c969a]);
        }
        for(let j=0;j<8;j++){
          const y=.194+j*.545,[ax,az]=corners[(i+1)%4],flip=(j+i)%2===0;
          trussFrame.push([cityBeam([x,y,z],[ax,y,az],.014,.017),0xaaa6af]);
          trussFrame.push([cityBeam([x,y+(flip?0:.042),z],[ax,y+.53-(flip?.074:0),az],.013,.014),0xc2bec1]);
        }
      }
      const positions=rigNodes.map(([x,z])=>[x,0,z]);
      K.inst(K.juntar(trussFrame),aluminium,positions,{parent:fixtures,cast:false}).name='Treliças de quatro faces nas quatro torres';
      K.inst(K.juntar(trussFasteners),aluminium,positions,{parent:fixtures,cast:false}).name='Luvas nas juntas das torres';
      for(const [i,[x,z]] of rigNodes.entries()){
        const truss=cityPart('Torre de luz '+(i+1),x,0,z,fixtures),hardware=[];
        for(const y of [.055,4.558]){
          cityBox(truss,y>1?.375:.588,.074,y>1?.375:.588,0,y,0,stageBlack,.019);
        }
        for(const s of [-1,1])for(const t of [-1,1]){
          hardware.push([new T.CylinderGeometry(.028,.028,.027,7).translate(s*.216,.103,t*.210),0xa8a4a9]);
        }
        const standX=x<0?.15:-.15,standZ=z>0?-.15:.15;
        cityBox(truss,.042,.505,.046,standX,4.787,standZ,stageFittings,.008);
        for(const y of [4.70,5.01]){
          cityBox(truss,.122,.034,.167,standX,y,standZ,stageFittings,.006);
        }
        cityMesh(truss,'Parafusos e porcas da sapata',hardware,aluminium);
        const cable=cord([[-.177,.084,.108],[-.17,.75,.135],[-.15,1.49,.168],[-.160,2.56,.175],
          [-.181,3.45,.154],[-.185,4.35,.133],[-.163,4.560,.135]],.011,32);
        K.add(cable,stageBlack,0,0,0,{parent:truss,cast:false}).name='Cabo fixado à torre';
        const ties=[];
        for(const y of [.55,1.15,1.81,2.40,3.02,3.64,4.22]){
          ties.push([new T.TorusGeometry(.047,.006,4,10).rotateX(Math.PI/2).translate(-.148,y,.144),0x797282]);
        }
        cityMesh(truss,'Abraçadeiras no cabo da torre',ties,aluminium);
        K.colR(x,z,.3);
      }

      const warm=0xffecd4,changed=0xfa43c3,warmLens=K.glow(0xffedcf,1.94);
      const roseLens=K.glow(0xfd5acb,2.0);
      const fixtureBody=K.mat(0x4a444e,{roughness:.56,metalness:.49,emissive:0x49424d,emissiveIntensity:.39});
      const ceramic=K.mat(0x8a7c79,{roughness:.59,metalness:.34,emissive:0x645859,emissiveIntensity:.35});
      const lensHousing=new T.LatheGeometry([[.103,-.193],[.125,-.164],[.131,-.070],
        [.132,.004],[.111,.040],[.110,.174],[.147,.214],[.155,.226],[.155,.254],
        [.138,.262],[.126,.240],[.117,.198],[.104,.173]].map(v=>new T.Vector2(...v)),24).rotateX(Math.PI/2);
      const louvers=[];
      for(let i=0;i<11;i++){
        const g=new T.BoxGeometry(.166,.014,.025).rotateX(.34).translate(0,-.079+i*.016,-.170);
        louvers.push([g,0x73737e]);
      }
      const cooling=K.juntar(louvers);
      const beamTexture=K.canvasTex(48,128,(g,w,h)=>{
        const grad=g.createLinearGradient(0,h,0,0);
        grad.addColorStop(0,'rgba(255,255,255,.55)');grad.addColorStop(.34,'rgba(255,255,255,.24)');
        grad.addColorStop(.81,'rgba(255,255,255,.082)');grad.addColorStop(1,'rgba(255,255,255,0)');
        g.fillStyle=grad;g.fillRect(0,0,w,h);
      });
      const beamGeo=new T.CylinderGeometry(1,.09,1,22,1,true).rotateX(Math.PI/2).translate(0,0,.5);
      const makeSpot=(name,x,y,z,tx,ty,tz,beam)=>{
        const rig=cityPart(name,x,y,z,fixtures),yoke=cityPart('Garfo de inclinação',0,0,0,rig);
        const head=cityPart('Corpo articulado e tubo de lente',0,0,0,yoke);
        K.add(cord([[-.159,.031,0],[-.166,.160,0],[-.110,.221,0],[.11,.221,0],[.166,.160,0],[.159,.031,0]],
          .017,25),gusset,0,0,0,{parent:yoke,cast:false});
        cityBox(rig,.096,.078,.126,0,.260,0,stageBlack,.013).name='Grampo preso à treliça';
        for(const s of [-1,1]){
          K.cyl(.030,.029,.038,ceramic,s*.159,0,0,{parent:yoke,rz:Math.PI*.5,cast:false},10);
        }
        K.add(lensHousing,fixtureBody,0,0,0,{parent:head,cast:false});
        K.add(cooling,aluminium,0,0,0,{parent:head,cast:false}).name='Aletas de ventilação traseiras';
        for(const s of [-1,1]){
          const adjust=cityBox(head,.070,.033,.063,s*.131,.019,.082,ceramic,.008);
          adjust.rotation.z=s*.23;
        }
        const glazed=K.sphere(.130,warmLens,0,0,.224,{parent:head,cast:false},20,9);
        glazed.scale.z=.18;glazed.name='Lente convexa com anel de foco';
        K.torus(.140,.011,ceramic,0,0,.250,{parent:head,cast:false},6,24);
        const ray=beam?K.add(beamGeo,new T.MeshBasicMaterial({map:beamTexture,color:warm,
          transparent:true,opacity:.29,side:T.DoubleSide,blending:T.AdditiveBlending,
          depthWrite:false,toneMapped:false}),0,0,.259,{parent:head,cast:false}):null;
        if(ray)ray.name='Halo do feixe com queda gradual';
        const dir=new T.Vector3(),vertical=new T.Vector3(0,1,0),horizontal=new T.Vector3(1,0,0);
        const point=(a,b,c,hot)=>{
          dir.set(a-x,b-y,c-z);
          rig.quaternion.setFromAxisAngle(vertical,Math.atan2(dir.x,dir.z));
          head.quaternion.setFromAxisAngle(horizontal,-Math.atan2(dir.y,Math.hypot(dir.x,dir.z)));
          glazed.material=hot?roseLens:warmLens;
          if(ray){
            const distance=dir.length();
            ray.scale.setScalar(.52+distance*.022);ray.scale.z=distance-.259;
            ray.material.color.set(hot?changed:warm);
            ray.material.opacity=hot?.45:.22;
          }
        };
        point(tx,ty,tz,false);
        return {rig,point};
      };
      makeSpot('Projetor esquerdo sobre a imprensa',-3.25,4.75,5.15,0,.5,-2.5,true);
      makeSpot('Projetor auxiliar da imprensa',-3.25,4.44,5.15,0,.5,1.5,false);
      makeSpot('Projetor traseiro esquerdo',-2.85,4.75,-8.85,0,.5,2,false);
      makeSpot('Projetor traseiro direito',2.85,4.75,-8.85,0,.5,2,false);
      makeSpot('Projetor de recorte do portal',2.85,4.44,-8.85,0,1.5,-1,false);
      makeSpot('Projetor auxiliar do lado direito',3.25,4.44,5.15,0,.5,0,false);
      K.spot(-3.25,4.75,5.15,0,.5,-2.5,warm,3.05,18,.32);
      const hero=makeSpot('Projetor móvel da missão',3.25,4.75,5.15,0,.5,4.3,true);
      dyn(hero.rig);
      const lamp=K.spot(3.25,4.75,5.15,0,.5,4.3,warm,3.5,15,.22);
      lamp.name='Luz real do projetor móvel';
      const pool=K.pool(0,4.3,.85,warm,.63,.529);
      pool.name='Projeção de cor no piso';
      stageCue('spot',1.2,(active,e)=>{
        const x=4.6*e,z=4.3-2*e;
        const y=.5*(1-T.MathUtils.smoothstep(x,1.035,1.236));
        hero.point(x,y,z,active);
        lamp.color.set(active?changed:warm);
        lamp.target.position.set(x,y,z);lamp.target.updateMatrixWorld();
        pool.position.set(x,y+.026,z);
        pool.material.color.set(active?changed:warm).multiplyScalar(active?1.18:.63);
      });

      const strings=cityPart('Cordões luminosos com soquetes',0,0,0,fixtures);
      const holders=[],bulbs=[];
      const catenary=(a,b,count,sag)=>{
        const pos=u=>[T.MathUtils.lerp(a[0],b[0],u),T.MathUtils.lerp(a[1],b[1],u)-Math.sin(u*Math.PI)*sag,
          T.MathUtils.lerp(a[2],b[2],u)];
        const line=cord(Array.from({length:15},(_,i)=>pos(i/14)),.011,42,6);
        K.add(line,stageBlack,0,0,0,{parent:strings,cast:false}).name='Cabo suspenso entre apoios';
        for(let i=1;i<count;i++){
          const [x,y,z]=pos(i/count);
          holders.push([x,y-.019,z,0]);
          bulbs.push([x,y-.065,z,0]);
        }
      };
      for(const s of [-1,1]){
        catenary([s*3,4.58,-9],[s*3.4,4.58,5.3],28,.70);
        for(const [x,y,z,a,b,n] of [[s*9.5,3.2,8.2,[s*3.4,4.58,5.3],.50,14],
          [s*9,3,-2.2,[s*3,4.58,-9],.60,14]]){
          catenary(a,[x,y,z],n,b);
          cityBox(strings,.21,.025,.21,x,.020,z,stageBlack,.010);
          K.cyl(.018,.023,y,stageBlack,x,y*.5,z,{parent:strings,cast:false},8);
          K.sphere(.032,stageBrass,x,y,z,{parent:strings,cast:false},8,6);
        }
      }
      catenary([-3,4.58,-9],[3,4.58,-9],16,.25);
      K.inst(new T.CylinderGeometry(.024,.025,.043,7),stageBlack,holders,{parent:strings,cast:false})
        .name='Soquetes sob os cordões';
      const bulb=new T.LatheGeometry([[0,-.036],[.022,-.033],[.033,-.020],[.033,-.005],
        [.025,.012],[.016,.023],[.016,.030]].map(p=>new T.Vector2(...p)),10);
      K.inst(bulb,K.glow(0xffddb4,1.73),bulbs,{parent:strings,cast:false}).name='Lâmpadas de vidro dos cordões';
    }

    // Tribuna da imprensa, câmeras, tripés e difusor.
    const press=cityPart('Tribuna dos fotógrafos de moda');
    {
      const rubber=K.vcol({roughness:.95,emissive:0x444047,emissiveIntensity:.28});
      const decking=K.mat(0x44404b,{roughness:.82,emissive:0x3e3b46,emissiveIntensity:.36});
      const cameraBlack=K.mat(0x292833,{roughness:.57,metalness:.44,emissive:0x34323c,emissiveIntensity:.49});
      const matteGlass=K.mat(0x586677,{roughness:.14,metalness:.26,emissive:0x37475f,emissiveIntensity:.54});
      const viewfinder=K.mat(0x8d7889,{roughness:.33,metalness:.27,emissive:0x402f4e,emissiveIntensity:.44});
      const leather=K.mat(0x4d414f,{roughness:.86,emissive:0x3c343f,emissiveIntensity:.31});
      const stageRows=[];
      cityBox(press,6.40,.323,1.40,0,.166,8.65,stageBlack,.027).name='Estrado inferior com bordas boleadas';
      cityBox(press,6.39,.042,1.384,0,.330,8.65,decking,.015).name='Cobertura antiderrapante do estrado';
      cityBox(press,6.36,.333,.443,0,.517,9.124,stageBlack,.024).name='Patamar posterior elevado';
      cityBox(press,6.35,.047,.441,0,.678,9.124,decking,.013);
      for(const [y,z,w] of [[.353,8.65,1.376],[.702,9.124,.421]]){
        for(let i=0;i<18;i++){
          stageRows.push(cityTrim(.347,.004,w,(i-8.5)*.351,y,z,i%2?0x59535d:0x504b55,.001));
        }
      }
      cityMesh(press,'Placas de borracha nas duas alturas',stageRows,rubber);
      for(const [y,z] of [[.294,7.956],[.638,8.899]]){
        cityBox(press,6.38,.024,.032,0,y,z,stageBrass,.007);
      }
      for(const x of [-2.91,-1.96,-.98,0,.98,1.96,2.91]){
        cityBox(press,.177,.057,.056,x,.118,7.948,stageFittings,.012);
      }
      const plaque=cityPart('Placa de credenciamento PRESSE',0,.189,7.931,press);
      plaque.rotation.y=Math.PI;
      cityBox(plaque,1.36,.214,.066,0,0,0,stageBrass,.024);
      K.sign('PRESSE',1.301,.168,0,0,.038,{parent:plaque,color:'#f4e6c6',bg:'#26242a',
        size:55,w:400,h:90,font:'Georgia, serif'});
      K.col(-3.2,7.95,3.2,9.4);

      const legMetal=K.mat(0x646672,{roughness:.58,metalness:.54,emissive:0x535365,emissiveIntensity:.32});
      const controlTint=K.mat(0x9a7e69,{roughness:.63,metalness:.45,emissive:0x5a4a4b,emissiveIntensity:.43});
      const cylinderBetween=(parent,p,q,r0,r1,material)=>{
        const a=new T.Vector3(...p),b=new T.Vector3(...q),d=b.clone().sub(a);
        const orientation=new T.Quaternion().setFromUnitVectors(new T.Vector3(0,1,0),d.clone().normalize());
        const solid=new T.CylinderGeometry(r1,r0,d.length(),8)
          .applyMatrix4(new T.Matrix4().makeRotationFromQuaternion(orientation));
        return K.add(solid,material,...a.lerp(b,.5).toArray(),{parent,cast:false});
      };
      const makeStand=(name,x,y,z,spread,height,parent)=>{
        const mount=cityPart(name,x,y,z,parent);
        for(let i=0;i<3;i++){
          const a=i*Math.PI*2/3+.38,c=Math.cos(a),s=Math.sin(a);
          const joint=t=>[c*(spread*(1-t)+.049*t),.035+t*(height-.035),s*(spread*(1-t)+.049*t)];
          cylinderBetween(mount,joint(0),joint(.43),.012,.016,legMetal).name='Segmento telescópico inferior';
          cylinderBetween(mount,joint(.37),joint(1),.018,.023,cameraBlack).name='Segmento reforçado superior';
          const lock=joint(.43);
          cityBox(mount,.051,.055,.058,lock[0],lock[1],lock[2],controlTint,.011).rotation.y=-a;
          const [fx,fy,fz]=joint(0);
          cityBox(mount,.046,.049,.054,fx,fy-.009,fz,cameraBlack,.013).name='Sapata de borracha do tripé';
          cylinderBetween(mount,[0,height*.63,0],joint(.56),.006,.009,legMetal);
        }
        K.cyl(.033,.045,.216,legMetal,0,height-.046,0,{parent:mount,cast:false},12);
        K.cyl(.071,.076,.041,cameraBlack,0,height+.056,0,{parent:mount,cast:false},14);
        return mount;
      };
      const lensRidges=[];
      for(let i=0;i<29;i++){
        const a=i*Math.PI*2/29;
        lensRidges.push([new T.BoxGeometry(.005,.010,.057).rotateZ(a)
          .translate(-Math.sin(a)*.070,Math.cos(a)*.070,.160),0x72707c]);
      }
      const focusRing=K.juntar(lensRidges);
      const lensBody=new T.LatheGeometry([[.056,.069],[.057,.100],[.065,.110],[.067,.189],
        [.077,.200],[.083,.240],[.083,.258],[.075,.267],[.065,.264],[.060,.233]]
        .map(p=>new T.Vector2(...p)),28).rotateX(Math.PI*.5);
      const camera=(index,x,wide,mission)=>{
        const standHeight=mission ? 1.05 : 1.24;
        const foot=makeStand('Tripé fotográfico '+index,x,.356,8.56,.278,standHeight,press);
        const yaw=cityPart('Articulação horizontal',0,standHeight+.066,0,foot);
        const hinge=cityPart('Cabeça inclinável da câmera',0,.065,0,yaw);
        yaw.rotation.y=Math.PI+(x*.037);
        const camera=cityPart(mission?'Câmera da missão do filme':'Câmera dos fotógrafos '+index,0,.061,.014,hinge);
        if(mission)dyn(hinge);
        K.cyl(.079,.089,.074,cameraBlack,0,.016,0,{parent:yaw,cast:false},14);
        cityBox(yaw,.161,.042,.142,0,.058,0,stageFittings,.014).name='Placa de engate rápido';
        cityBox(yaw,.082,.024,.060,.105,.041,.031,controlTint,.010);
        cylinderBetween(yaw,[-.051,.025,-.050],[-.224,.024,-.089],.008,.011,legMetal);
        cityBox(camera,wide?.201:.223,.135,.115,0,.019,0,cameraBlack,.024).name='Corpo da câmera com punho';
        cityBox(camera,.068,.133,.118,.097,.016,.009,leather,.021);
        cityBox(camera,.119,.051,.078,-.019,.086,-.014,cameraBlack,.014).name='Prisma do visor';
        cityBox(camera,.058,.025,.019,-.021,.088,-.059,viewfinder,.007);
        cityBox(camera,.117,.060,.009,-.024,.007,-.062,matteGlass,.008).name='Janela traseira da câmera';
        K.cyl(.023,.023,.020,stageFittings,.079,.092,.018,{parent:camera,cast:false},12).name='Disco superior de modos';
        K.cyl(.014,.014,.015,controlTint,.103,.080,.038,{parent:camera,cast:false},9);
        const tube=cityPart('Objetiva com vidro e anéis',-.016,.015,.014,camera);
        tube.scale.z=wide?.78:1.08;
        K.add(lensBody,cameraBlack,0,0,0,{parent:tube,cast:false}).name='Barril com boca rebaixada';
        K.add(focusRing,graphite,0,0,0,{parent:tube,cast:false}).name='Relevos do anel de foco';
        K.torus(.075,.005,controlTint,0,0,.256,{parent:tube,cast:false},6,30);
        K.add(new T.SphereGeometry(.065,18,8).scale(1,1,.21),matteGlass,0,0,.238,
          {parent:tube,cast:false}).name='Elemento óptico convexo';
        K.add(new T.SphereGeometry(.016,9,6).scale(1,.41,.16),viewfinder,-.031,.019,.249,{parent:tube,cast:false});
        const cable=cord([[.123,.043,-.016],[.154,-.060,-.004],[.156,-.188,.023],[.089,-.257,.054]],
          .005,13,5);
        K.add(cable,leather,0,0,0,{parent:camera,cast:false}).name='Fita próxima ao corpo da câmera';
        return {hinge,camera};
      };
      [-2.4,-1.2,0,1.2].forEach((x,i)=>camera(i+1,x,i%2!==0,false));
      const marked=camera(5,2.3,false,true);
      const flashStand=makeStand('Tripé de iluminação com sapatas',2.92,.356,8.712,.173,1.53,press);
      flashStand.rotation.y=.18;
      const flashHead=cityPart('Softbox octogonal da missão',0,1.638,0,flashStand);
      flashHead.rotation.set(.19,Math.PI+.28,0);
      dyn(flashHead);
      const rim=.394,faceZ=.267;
      const cloth=K.vcol({side:T.DoubleSide,roughness:.97,emissive:0x615461,emissiveIntensity:.31});
      const reflector=K.vcol({side:T.DoubleSide,roughness:.69,metalness:.18,emissive:0x666479,emissiveIntensity:.53});
      const silk=T.MathUtils.degToRad(22.5), outer=[],inner=[],ribs=[];
      const corner=(i,r,z)=>[Math.cos(i*Math.PI/4+silk)*r,Math.sin(i*Math.PI/4+silk)*r,z];
      for(let i=0;i<8;i++){
        const a=corner(i,.118,-.067),b=corner(i+1,.118,-.067),c=corner(i+1,rim,faceZ),d=corner(i,rim,faceZ);
        const patch=new T.BufferGeometry().setFromPoints([a,b,c,d].map(p=>new T.Vector3(...p)));
        patch.setIndex([0,1,2,0,2,3]);patch.computeVertexNormals();
        outer.push([patch,i%2?0x403a4b:0x4c4353]);
        inner.push([patch.clone().scale(.975,.975,1).translate(0,0,.005),i%2?0x9d99ab:0xb7aeb4]);
        const strip=cityBeam(d,corner(i+1,rim,faceZ),.030,.021);
        ribs.push([strip,0x736778]);
        ribs.push([cityBeam(a,d,.014,.014),0x5e5360]);
      }
      cityMesh(flashHead,'Oito painéis tensionados do softbox',outer,cloth);
      cityMesh(flashHead,'Revestimento refletor interno',inner,reflector);
      cityMesh(flashHead,'Varetas e anel frontal',ribs,graphite);
      const clean=K.mat(0xd7c8d0,{roughness:.88,emissive:0xc6b8b6,emissiveIntensity:.42,side:T.DoubleSide});
      const hot=K.mat(0xd04452,{roughness:.65,emissive:0xf83446,emissiveIntensity:1.18,side:T.DoubleSide});
      const diffuser=K.add(new T.CircleGeometry(rim*.972,8).rotateZ(silk),clean,0,0,faceZ+.005,
        {parent:flashHead,cast:false});
      diffuser.name='Difusor de tecido tensionado';
      const rear=cityPart('Seletor traseiro do flash',0,0,-.105,flashHead);
      cityBox(rear,.185,.122,.094,0,0,-.031,cameraBlack,.023);
      const red=K.glow(0xf63650,1.45),off=K.mat(0x665161,{roughness:.66,emissive:0x543346,emissiveIntensity:.37});
      const status=K.add(new T.CylinderGeometry(.106,.106,.014,8).rotateX(Math.PI*.5),
        off,0,0,-.081,{parent:rear,cast:false});status.name='Indicador do flash voltado para o bulevar';
      const rearHalo=K.halo(2.92,2.02,8.834,.332,0xf9364c,0);
      const exposed=K.glow(0x9bcbe8,1.03),dry=K.mat(0x333340,{roughness:.30});
      const cameraIndicator=cityBox(marked.camera,.074,.035,.012,-.022,-.002,-.068,dry,.009);
      cameraIndicator.name='Visor traseiro de estado do filme';
      stageCue('filme',1.2,(active,e,u)=>{
        diffuser.material=active?hot:clean;
        status.material=active?red:off;
        marked.hinge.rotation.x=active?-.49*e:0;
        cameraIndicator.material=active?exposed:dry;
        const flicker=u<.91?.51+.42*Math.sin(u*47)**2:.65;
        rearHalo.material.color.set(0xf9364c).multiplyScalar(active?flicker:0);
        rearHalo.visible=active;
      });
      [[-2.6,6.9],[-1.7,7.3],[.3,7.2],[1.3,6.7],[-1.6,6],[.9,7.6]].forEach(([x,z])=>K.slot(x,z,x*.3,3.5,'selfie'));
      const flashes=[[-2.6,8.9],[-1.7,9.1],[-.7,7.2],[.3,7.8],[1.3,7.4],[-2.4,8.7],[0,8.7],[1.2,8.7],[-1.2,8.7]]
        .map(([x,z])=>{
          const halo=K.halo(x,1.75+(z>8.2?.25:0),z-.15,.39,0xeef4ff,0);
          halo.visible=false;
          return {halo,delay:R()*3,phase:0};
        });
      const flashPool=K.pool(0,4.3,1.43,0xeef4ff,0,.539);
      let nextBurst=18;
      K.tick(dt=>{
        nextBurst-=dt;
        if(nextBurst<0){
          nextBurst=25+R()*25;
          flashes.forEach((f,i)=>{f.delay=i*.07+R()*.15;});
          assustaveis.forEach(f=>f.assustar());
        }
        let burst=0;
        for(const f of flashes){
          f.delay-=dt;
          if(f.delay<0){f.delay=.4+R()*3.2;f.phase=.12;}
          f.phase=Math.max(0,f.phase-dt);
          f.halo.visible=f.phase>0;
          if(!f.halo.visible)continue;
          const power=Math.sqrt(f.phase/.12);
          f.halo.material.color.set(0xeaedff).multiplyScalar(1.36*power);
          burst=Math.max(burst,power);
        }
        flashPool.material.color.set(0xececff).multiplyScalar(burst*.36);
      });
      K.plight(0,2.8,7.2,0xffe7d4,1.05,7);
    }

    // Camarim e ateliê da grife.
    {
      const back=cityPart('Camarim e ateliê Lumière');
      const lacquerCream=K.mat(0xcfc3b6,{roughness:.66,emissive:0x958677,emissiveIntensity:.29});
      const ivory=K.mat(0xdcd2c9,{roughness:.49,metalness:.10,emissive:0x8d7f77,emissiveIntensity:.27});
      const brass=K.mat(0xb98e64,{metalness:.57,roughness:.46,emissive:0x755543,emissiveIntensity:.36});
      const smokeNickel=K.mat(0x828492,{roughness:.44,metalness:.58,emissive:0x566073,emissiveIntensity:.37});
      const upholstery=K.mat(0xb08096,{roughness:.97,emissive:0x824f66,emissiveIntensity:.35});
      const velvetInk=K.mat(0x30283a,{roughness:.97,side:T.DoubleSide,emissive:0x4d3b50,emissiveIntensity:.31});
      const detail=K.vcol({roughness:.62,metalness:.27,emissive:0x50434b,emissiveIntensity:.34});
      const brassDetails=K.vcol({roughness:.51,metalness:.38,emissive:0xa1785d,emissiveIntensity:.31});
      const varnishedOak=K.mat(0x795542,{roughness:.72,metalness:.035,emissive:0x654236,emissiveIntensity:.36});
      const painted=K.texMat(K.canvasTex(256,128,(g,w,h)=>{
        const rng=K.rng(27180);
        g.fillStyle='#aba096';g.fillRect(0,0,w,h);
        for(let i=0;i<190;i++){
          const y=rng()*h;
          g.lineWidth=.45+rng()*.54;g.strokeStyle=i%2?'rgba(69,42,37,.15)':'rgba(244,225,202,.22)';
          g.beginPath();g.moveTo(-6,y);g.bezierCurveTo(w*.42,y-2,w*.62,y+3,w+4,y);g.stroke();
        }
      }),{roughness:.68,relief:.23,emissive:0xa39a8c,emissiveIntensity:.21});
      const tubeBetween=(parent,from,to,r0,r1,material,sides=9)=>{
        const a=new T.Vector3(...from),b=new T.Vector3(...to),d=b.clone().sub(a);
        const rot=new T.Quaternion().setFromUnitVectors(new T.Vector3(0,1,0),d.clone().normalize());
        const g=new T.CylinderGeometry(r1,r0,d.length(),sides).applyMatrix4(new T.Matrix4().makeRotationFromQuaternion(rot));
        return K.add(g,material,...a.lerp(b,.5).toArray(),{parent,cast:false});
      };
      const atLathe=(parent,name,profile,mat,x,y,z,segments=22)=>{
        const mesh=K.lathe(profile,mat,x,y,z,{parent,cast:false},segments);mesh.name=name;return mesh;
      };

      cityBox(back,9.37,2.984,.196,-9.897,1.503,-10.055,lacquerCream,.027).name='Parede modular do camarim';
      const wall=[];
      for(let i=0;i<8;i++){
        const x=-14.01+i*1.17;
        wall.push(cityTrim(1.14,2.746,.013,x,1.505,-9.947,[0xd1c5b8,0xcbc0b6,0xd9cdbe][i%3],.004));
        wall.push(cityTrim(.019,2.864,.030,x-.582,1.478,-9.934,0x9a8d86,.004));
      }
      cityMesh(back,'Painéis e juntas verticais da parede',wall,limestone);
      cityBox(back,9.38,.093,.078,-9.896,.051,-9.917,varnishedOak,.018);
      cityBox(back,9.37,.062,.072,-9.895,2.985,-9.934,brass,.012);

      const board=cityPart('Quadro da coleção Lumière',-5.97,2.10,-9.915,back);
      cityBox(board,2.32,1.273,.057,0,0,0,varnishedOak,.034);
      cityBox(board,2.254,1.198,.019,0,0,.034,brass,.010);
      const boardArt=K.canvasTex(768,384,(g,w,h)=>{
        g.fillStyle='#cbbca9';g.fillRect(0,0,w,h);
        g.fillStyle='#43353a';g.font='bold 37px Georgia';g.fillText('Collection Lumière',34,45);
        g.font='24px Georgia';g.fillText('Automne · 24 looks',34,76);
        const shades=['#9f4054','#474252','#b8a486','#d18fa3','#526c60','#785576','#776372','#a65b61'];
        for(let i=0;i<24;i++){
          const x=36+(i%8)*87,y=96+Math.floor(i/8)*91;
          g.fillStyle='#f1e4d4';g.fillRect(x,y,74,77);
          g.save();g.translate(x+38,y+14);g.scale(.81,.83);
          g.fillStyle='#b88574';g.beginPath();g.arc(0,-2,4.5,0,Math.PI*2);g.fill();
          g.fillStyle=shades[i%shades.length];g.beginPath();g.moveTo(-9,7);g.lineTo(12,7);
          g.lineTo(8,22);g.lineTo(12+i%4*4,52);g.quadraticCurveTo(0,60,-13-i%5*3,52);
          g.lineTo(-7,20);g.closePath();g.fill();
          g.strokeStyle='#835f60';g.lineWidth=.75;g.beginPath();g.moveTo(-3,55);g.lineTo(-3,63);g.moveTo(4,55);
          g.lineTo(4,63);g.stroke();g.restore();
          g.fillStyle='#8b685a';g.font='12px Georgia';g.fillText(String(i+1).padStart(2,'0'),x+6,y+70);
        }
      });
      K.add(new T.PlaneGeometry(2.204,1.148),K.texMat(boardArt,{roughness:.93,emissive:0x7e6b62,
        emissiveIntensity:.28}),0,0,.046,{parent:board,cast:false}).name='Vinte e quatro esboços impressos de figurino';

      const unit=cityPart('Quatro penteadeiras de camarim',0,0,0,back),bulbRows=[],socketRows=[];
      const pit=K.mat(0x2f303b,{metalness:.41,roughness:.53,emissive:0x68616c,emissiveIntensity:.22});
      const mirrorMap=K.canvasTex(128,128,(g,w,h)=>{
        const grad=g.createLinearGradient(0,0,w,h);
        grad.addColorStop(0,'#a0a5b2');grad.addColorStop(.36,'#61687d');
        grad.addColorStop(.54,'#8a92a3');grad.addColorStop(.62,'#6a7084');grad.addColorStop(1,'#383d51');
        g.fillStyle=grad;g.fillRect(0,0,w,h);
        g.fillStyle='rgba(241,238,245,.06)';g.fillRect(93,0,11,h);g.fillRect(25,0,8,h);
      });
      const mirrorPlate=K.texMat(mirrorMap,{roughness:.14,metalness:.42,envMapIntensity:1.24,
        emissive:0x515669,emissiveIntensity:.30});
      const brushWood=K.mat(0x75585d,{roughness:.65,metalness:.07,emissive:0x5b424c,emissiveIntensity:.32});
      const bristle=K.mat(0x4a343f,{roughness:1,emissive:0x614451,emissiveIntensity:.38});
      const cosmeticMats=[
        K.mat(0xb77a90,{roughness:.49,metalness:.14,emissive:0x7a4b64,emissiveIntensity:.32}),
        K.mat(0xc8a884,{roughness:.36,metalness:.14,emissive:0x88624f,emissiveIntensity:.31}),
        K.mat(0x706072,{roughness:.41,metalness:.24,emissive:0x49384f,emissiveIntensity:.36}),
        K.mat(0xa25c67,{roughness:.38,metalness:.22,emissive:0x7e475c,emissiveIntensity:.35}),
      ];
      const paletteTones=[0x7e354c,0xbc8090,0x935c49,0x66536f,0xb88755,0xca927f];
      for(const [i,x] of [-13.2,-11.4,-9.6,-7.8].entries()){
        const vanity=cityPart('Penteadeira '+(i+1),x,0,-9.57,unit);
        cityBox(vanity,1.485,.063,.618,0,.759,.013,painted,.025).name='Tampo arredondado de madeira';
        cityBox(vanity,1.463,.039,.055,0,.729,.328,brass,.010);
        for(const s of [-1,1]){
          cityBox(vanity,.288,.652,.530,s*.584,.353,.016,lacquerCream,.019);
          cityBox(vanity,.257,.031,.423,s*.587,.038,.023,pit,.011);
          for(const y of [.301,.534]){
            cityBox(vanity,.248,.191,.025,s*.581,y,.287,ivory,.012).name='Frente de gaveta encaixada';
            K.add(cord([[s*.58-.067,y+.022,.302],[s*.58-.041,y+.008,.326],
              [s*.58+.041,y+.008,.326],[s*.58+.065,y+.022,.302]],.007,13),brass,0,0,0,{parent:vanity,cast:false});
          }
        }
        cityBox(vanity,.862,.147,.509,0,.659,-.007,lacquerCream,.014).name='Travessa alta com vão para as pernas';
        cityBox(vanity,.753,.079,.026,0,.657,.259,ivory,.011);
        const mirrorGroup=cityPart('Espelho com moldura e lâmpadas',0,1.568,-.299,vanity);
        cityBox(mirrorGroup,1.225,1.301,.067,0,0,0,pit,.065);
        cityBox(mirrorGroup,1.068,1.146,.033,0,-.009,.039,brass,.049);
        cityBox(mirrorGroup,1.018,1.098,.024,0,-.009,.060,mirrorPlate,.044).name='Vidro prateado chanfrado';
        for(let k=0;k<6;k++)for(const side of [-1,1]){
          const pin=[x+side*.578,1.065+k*.192,-9.797];
          socketRows.push(pin);bulbRows.push([pin[0],pin[1],pin[2]+.035]);
        }
        for(let k=0;k<5;k++){
          const pin=[x+(k-2)*.208,2.175,-9.797];
          socketRows.push(pin);bulbRows.push([pin[0],pin[1],pin[2]+.035]);
        }
        const cosmetics=cityPart('Estojo de maquiagem '+(i+1),0,.796,.061,vanity);
        const cup=cityPart('Copo com cinco pincéis',-.502,0,-.092,cosmetics);
        atLathe(cup,'Copo vazado de metal',[[0,0],[.037,0],[.044,.008],[.045,.088],[.043,.105],
          [.037,.105],[.035,.096],[.034,.013],[0,.012]],pit,0,0,0,18);
        for(let k=0;k<5;k++){
          const angle=(k-2)*.163,xx=(k-2)*.015,top=.185+(k%3)*.017;
          const start=[xx*.37,.015,0],end=[xx+.11*Math.sin(angle),top,.016*Math.cos(k)];
          tubeBetween(cup,start,end,.0045,.0057,brushWood,7).name='Cabo torneado do pincel';
          const root=tubeBetween(cup,[end[0]-.002,end[1]-.031,end[2]],end,.007,.008,brass,8);
          root.name='Virola do pincel';
          K.sphere(.014+(k%2)*.003,bristle,end[0],end[1]+.018,end[2],{parent:cup,cast:false},9,6)
            .scale.set(.94,1.60,.69);
        }
        const glassSet=cityPart('Frascos com tampas rosqueadas',-.119,0,-.098,cosmetics);
        for(let k=0;k<4;k++){
          const x=(k-1.5)*.094,h=.067+(k%2)*.037,r=.022+(k%2)*.002;
          atLathe(glassSet,'Frasco de cosmético '+(k+1),[[0,0],[r*.77,.002],[r,.011],[r,h*.75],
            [r*.76,h*.88],[r*.56,h],[0,h]],cosmeticMats[(i+k)%4],x,0,(k%2)*.025,15);
          K.cyl(r*.63,r*.68,.026,brass,x,h+.007,(k%2)*.025,{parent:glassSet,cast:false},13);
          K.torus(r*.70,.0025,ivory,x,h-.006,(k%2)*.025,{parent:glassSet,rx:Math.PI*.5,cast:false},4,14);
          const label=cityBox(glassSet,.021,.022,.004,x,h*.49,(k%2)*.025+r*.96,ivory,.003);
          label.name='Rótulo em relevo no frasco';
        }
        const palette=cityPart('Paleta aberta de seis cores',.362,0,.038,cosmetics);
        palette.rotation.y=-.24+i*.09;
        cityBox(palette,.219,.022,.159,0,.014,0,pit,.013);
        cityBox(palette,.200,.010,.140,0,.028,0,brass,.008);
        const lid=cityPart('Tampa na dobradiça',0,.028,-.080,palette);
        lid.rotation.x=.29;
        cityBox(lid,.219,.159,.012,0,.076,0,pit,.013);
        cityBox(lid,.184,.125,.006,0,.076,.008,mirrorPlate,.008);
        for(let k=0;k<6;k++){
          const x=(k%3-1)*.060,z=(Math.floor(k/3)-.5)*.063;
          K.cyl(.022,.022,.012,smokeNickel,x,.027,z,{parent:palette,cast:false},11);
          K.cyl(.0185,.0185,.007,K.mat(paletteTones[k],{roughness:.91}),x,.035,z,{parent:palette,cast:false},12);
        }
        const seat=cityPart('Cadeira de veludo diante da penteadeira',x,0,-8.85,back);
        seat.rotation.y=Math.PI;
        const supports=[];
        for(const side of [-1,1]){
          for(const depth of [-1,1]){
            supports.push([cityBeam([side*.219,.004,depth*.228],[side*.173,.463,depth*.178],.034,.037),0x5b4342]);
          }
          supports.push([cityBeam([side*.174,.426,-.181],[side*.178,.873,-.210],.028,.032),0x745450]);
          supports.push([cityBeam([side*.185,.208,-.180],[side*.197,.208,.188],.025,.028),0x624950]);
        }
        cityMesh(seat,'Pernas abertas e travessas da cadeira',supports,detail);
        cityBox(seat,.415,.063,.424,0,.461,.012,upholstery,.041);
        cityBox(seat,.407,.402,.073,0,.744,-.200,upholstery,.044).rotation.x=-.087;
        K.slot(x,-8.85,x,-9.6,'sit');
      }
      const socketGeometry=new T.CylinderGeometry(.031,.035,.030,9).rotateX(Math.PI*.5);
      K.inst(socketGeometry,brass,socketRows,{parent:unit,cast:false}).name='Soquetes dos espelhos de camarim';
      K.inst(new T.SphereGeometry(.037,11,8).scale(1,1,.89),K.glow(0xffeed6,1.96),bulbRows,
        {parent:unit,cast:false}).name='Sessenta e oito globos leitosos';
      K.col(-14.1,-10,-7,-9.25);

      const dryer=cityPart('Secador com bocal e cabo enrolado',-10.52,.793,-9.402,back);
      dryer.rotation.y=-.30;
      atLathe(dryer,'Carcaça ventilada do secador',[[.025,-.115],[.054,-.095],[.059,-.040],
        [.055,.031],[.046,.085],[.038,.128],[.029,.130],[.026,.106]],cosmeticMats[0],0,.075,0,20).rotation.x=Math.PI*.5;
      K.cyl(.023,.023,.005,pit,0,.075,.129,{parent:dryer,rx:Math.PI*.5,cast:false},15);
      const grip=cityBox(dryer,.042,.064,.056,0,.026,-.035,velvetInk,.012);
      grip.rotation.x=.31;
      const wire=cord([[0,.008,-.052],[.046,.009,-.141],[.129,.009,-.126],[.156,.012,-.067],
        [.121,.011,-.032],[.068,.007,-.073],[.112,.007,-.129],[.196,.008,-.092]],.004,24,5);
      K.add(wire,pit,0,0,0,{parent:dryer,cast:false});
      cityBox(dryer,.038,.019,.030,.199,.011,-.089,pit,.005);

      // Araras com cabides curvos e roupas com bainhas, costuras e pregas.
      const apparel=cityPart('Araras de figurinos do desfile',0,0,0,back);
      const textile=K.canvasTex(96,96,(g,w,h)=>{
        g.fillStyle='#d3c8c6';g.fillRect(0,0,w,h);
        for(let i=0;i<w;i+=3){
          g.fillStyle=i%2?'rgba(62,47,56,.079)':'rgba(245,225,214,.12)';
          g.fillRect(i,0,1,h);g.fillRect(0,i,w,1);
        }
      },[3,4]);
      const silk=(color,satin=false,signal=false)=>K.texMat(textile,{color,roughness:satin?.36:.86,
        metalness:satin?.12:0,side:T.DoubleSide,relief:satin?.071:.16,emissive:signal?0x9c213e:color,
        emissiveIntensity:signal?.62:.24});
      const threadGold=K.mat(0xaba087,{roughness:.73,emissive:0x8c7461,emissiveIntensity:.35});
      const woven=[0x34434c,0xd6c7bd,0xae4a64,0xb39b71,0x47685f,0xc296ae,0x46475b,0x8e99aa,0x7c6586,0xb29b62];
      const tire=K.mat(0x3c3943,{roughness:.89,emissive:0x514653,emissiveIntensity:.32});
      const rack=(name,x0,x1,z)=>{
        const r=cityPart(name,(x0+x1)/2,0,z,apparel),span=(x1-x0)/2;
        tubeBetween(r,[-span,1.68,0],[span,1.68,0],.019,.019,smokeNickel,12).name='Barra tubular da arara';
        for(const side of [-1,1]){
          const x=side*span;
          tubeBetween(r,[x,.095,0],[x,1.696,0],.026,.023,smokeNickel,13);
          for(const yy of [.108,1.38,1.672]){
            K.cyl(.034,.034,.036,brass,x,yy,0,{parent:r,cast:false},10);
          }
          cityBox(r,.076,.051,.579,x,.091,0,smokeNickel,.011);
          for(const s of [-1,1]){
            const wheel=cityPart('Rodízio com garfo e eixo',x,.043,s*.245,r);
            wheel.rotation.y=s*.31;
            K.cyl(.035,.035,.035,tire,0,0,0,{parent:wheel,rz:Math.PI*.5,cast:false},14);
            K.cyl(.012,.012,.058,smokeNickel,0,0,0,{parent:wheel,rz:Math.PI*.5,cast:false},10);
            for(const t of [-1,1]){
              cityBox(wheel,.009,.060,.057,t*.026,.019,0,smokeNickel,.003);
            }
          }
        }
        K.col(x0-.1,z-.32,x1+.1,z+.32);
      };
      rack('Arara oeste em metal escovado',-13,-10.2,-6.6);
      rack('Arara leste em metal escovado',-9,-6.4,-6.6);
      const patterns=[
        [[0,.284,.099],[.08,.271,.093],[.28,.211,.076],[.48,.147,.079],
          [.59,.101,.068],[.73,.127,.079],[.86,.145,.087],[1,.114,.064]],
        [[0,.185,.088],[.12,.178,.082],[.32,.164,.076],[.50,.127,.078],
          [.62,.109,.067],[.74,.135,.079],[.87,.169,.085],[1,.153,.075]],
        [[0,.250,.110],[.17,.220,.100],[.40,.175,.093],[.55,.118,.076],
          [.67,.106,.074],[.80,.151,.097],[.93,.174,.096],[1,.155,.071]],
      ];
      const profileAt=(pattern,t)=>{
        const level=Math.min(pattern.length-2,Math.max(0,pattern.findIndex(p=>p[0]>=t)-1));
        const [a,b]=[pattern[level],pattern[level+1]];
        const lerp=(x,y)=>T.MathUtils.lerp(x,y,T.MathUtils.clamp((t-a[0])/(b[0]-a[0]),0,1));
        return [lerp(a[1],b[1]),lerp(a[2],b[2])];
      };
      const gown=(pattern,length,index)=>{
        const bottom=1.526-length,sides=44,tall=28;
        const vertex=(t,a,side=1)=>{
          const [w,d]=profileAt(pattern,t);
          const grain=(1-t)**1.68;
          const wave=(Math.sin(a*(index===1?7:10)+t*.87)*.10+Math.sin(a*4-t*.73)*.061)*grain;
          const hem=(.026+.022*Math.sin(a*9+.8)+.012*Math.cos(a*6))*(1-t)**9;
          const front=Math.max(0,Math.sin(a)),neck=.091*Math.max(0,(t-.84)/.16)**1.6*front**2.9;
          const drift=Math.sin(t*Math.PI-.4)*.023*(index-1);
          return [(w*(1+wave)*Math.cos(a)+drift)*side,bottom+t*length+hem-neck,
            side*d*(1+wave)*Math.sin(a)];
        };
        const cut=(start,stop,vertical)=>{
          const positions=[],uv=[],index=[];
          for(let row=0;row<=vertical;row++)for(let i=0;i<=sides;i++){
            const f=row/vertical,t=T.MathUtils.lerp(start,stop,f),a=i/sides*2*Math.PI;
            positions.push(...vertex(t,a));uv.push(i/sides,f);
            if(row<vertical&&i<sides){
              const v=row*(sides+1)+i,n=v+sides+1;
              index.push(v,n,v+1,v+1,n,n+1);
            }
          }
          const mesh=new T.BufferGeometry();
          mesh.setAttribute('position',new T.Float32BufferAttribute(positions,3));
          mesh.setAttribute('uv',new T.Float32BufferAttribute(uv,2));
          mesh.setIndex(index);mesh.computeVertexNormals();
          return mesh;
        };
        const stitch=(a,start,end)=>cord(Array.from({length:12},(_,i)=>{
          const t=T.MathUtils.lerp(start,end,i/11);return vertex(t,a,1.006);
        }),.0021,22,5);
        return {vertex,body:cut(0,1,tall),belt:cut(.565,.598,2),stitch};
      };
      function hang(x,z,color,len,satin,index,hero=false){
        const item=cityPart(hero?'Vestido da missão na arara':'Figurino suspenso '+(index+1),x,0,z,apparel);
        const hook=cord([[0,1.597,.005],[0,1.647,.009],[0,1.685,-.036],[0,1.735,-.020],
          [0,1.743,.022],[0,1.707,.053],[0,1.680,.047]],.0063,26,7);
        K.add(hook,smokeNickel,0,0,0,{parent:item,cast:false}).name='Gancho metálico sobre a barra';
        const hanger=cord([[-.210,1.536,.004],[-.154,1.548,.006],[-.034,1.602,.007],
          [.035,1.602,.006],[.151,1.549,.006],[.210,1.536,.004]],.0114,27,7);
        K.add(hanger,varnishedOak,0,0,0,{parent:item,cast:false}).name='Cabide de madeira curvo';
        const garment=cityPart('Roupa presa ao cabide',0,0,0,item);
        const mode=hero?0:index%3,cloth=gown(patterns[mode],len,mode),material=silk(color,satin);
        const lining=K.add(cloth.body,material,0,0,0,{parent:garment,cast:false});
        lining.name='Tecido com pregas e decote aberto';
        const seam=hero?K.mat(0xb8a28b,{roughness:.84,emissive:0x8c7367,emissiveIntensity:.35}):threadGold;
        for(const side of [-1,1]){
          const a=side===1?.90:2.24;
          K.add(cloth.stitch(a,.08,.90),seam,0,0,0,{parent:garment,cast:false});
          if(mode!==1){
            const x=side*(mode===0?.104:.127);
            const arch=cord([[x,1.460,.061],[x,1.538,.033],[x,1.567,0],[x,1.529,-.043],[x,1.478,-.064]],
              mode===0?.011:.017,21,6);
            K.add(arch,material,0,0,0,{parent:garment,cast:false}).name='Alça curva apoiada no cabide';
          }
        }
        let belt=null;
        if(mode===0||mode===2){
          belt=K.add(cloth.belt,mode===0?seam:material,0,0,0,{parent:garment,cast:false});
          belt.scale.set(1.018,1,1.023);
          belt.name='Faixa de cintura com relevo';
        }
        if(mode===1){
          for(const side of [-1,1]){
            tubeBetween(garment,[side*.133,1.503,0],[side*.194,1.144,.002],.027,.065,material,12);
          }
        }
        if(hero){
          item.rotation.y=.38;
          dyn(item);
        }
        return {item,lining,material,garment,belt};
      }
      const dressPositions=[-12.85,-12.60,-12.35,-12.10,-11.60,-11.09,-10.84,-10.59,-10.34];
      for(const [k,x] of dressPositions.entries()){
        if(k===4)continue;
        const piece=hang(x,-6.6,woven[k],.80+R()*.50,R()<.50,k);
        piece.item.rotation.y=Math.PI*.5+(R()-.5)*.16;
      }
      const featured=hang(-11.6,-6.6,0xe5d7cc,1.30,true,9,true);
      for(let i=0;i<8;i++){
        const piece=hang(-8.8+i*.32,-6.6,woven[(i+4)%10],.70+R()*.60,R()<.50,i+10);
        piece.item.rotation.y=Math.PI*.5+(R()-.5)*.16;
      }
      const crimson=silk(0xcb3a5c,true,true),darkSatin=K.mat(0x872951,{roughness:.42,emissive:0x9a264b,emissiveIntensity:.52});
      const sash=featured.belt.material,axisY=new T.Vector3(0,1,0);
      const straps=featured.garment.children.filter(o=>o.name==='Alça curva apoiada no cabide');
      let swing=0,movement=0;
      stageCue('vestido',1.0,(active,e,u)=>{
        const switched=active&&u>.05;
        featured.lining.material=switched?crimson:featured.material;
        for(const strap of straps){
          strap.material=switched?crimson:featured.material;
        }
        featured.belt.material=switched?darkSatin:sash;
        swing=switched?1:0;movement=active?Math.sin(e*Math.PI):0;
      });
      K.tick((dt,time)=>{
        const yaw=.38+Math.sin(time*.9)*.062+swing*Math.sin(time*3.7)*(.192+movement*.093);
        featured.item.quaternion.setFromAxisAngle(axisY,yaw);
        featured.garment.rotation.z=swing*Math.sin(time*3.2)*.029;
      });

      // Manequins com torso costurado, vestido e echarpe em tecido.
      const dummies=cityPart('Três manequins de alfaiate',0,0,0,back);
      const dummy=(name,z,shade,dress,variant)=>{
        const g=cityPart(name,-13.7,0,z,dummies);
        g.rotation.y=Math.PI*.5;
        const feet=[],timber=[0x946447,0xa77956,0x865c47];
        for(let i=0;i<3;i++){
          const a=.5+i*2*Math.PI/3,x=Math.cos(a),z=Math.sin(a);
          feet.push([cord([[x*.029,.243,z*.029],[x*.077,.145,z*.077],[x*.181,.063,z*.181],[x*.235,.038,z*.235]],
            .022,16,8),timber[i]]);
          feet.push([new T.CylinderGeometry(.032,.035,.019,10).translate(x*.219,.019,z*.219),timber[i]]);
        }
        cityMesh(g,'Pés curvos de madeira do manequim',feet,K.vcol({roughness:.72,emissive:0x744d3a,emissiveIntensity:.34}));
        atLathe(g,'Eixo telescópico do manequim',[[.038,0],[.042,.039],[.038,.171],[.026,.226],[.025,.276],
          [.023,.658],[.036,.689],[.033,.725],[.014,.918]],brass,0,.020,0,18);
        K.cyl(.010,.010,.089,smokeNickel,.055,.718,0,{parent:g,rz:Math.PI*.5,cast:false},9);
        const form=silk(shade);
        const formCut=[[0,0],[.115,0],[.148,.046],[.163,.131],[.137,.250],[.113,.322],[.131,.407],
          [.161,.481],[.166,.530],[.148,.594],[.115,.637],[.055,.670],[.049,.729],[0,.730]];
        const torso=atLathe(g,'Torso de alfaiate encapado',formCut,form,0,.94,0,32);
        torso.scale.z=.73;
        const line=cord([[0,.974,.085],[0,1.051,.112],[0,1.213,.088],[0,1.291,.096],
          [0,1.427,.123],[0,1.516,.120],[0,1.588,.083],[0,1.643,.039]],.0038,33,5);
        K.add(line,threadGold,0,0,0,{parent:g,cast:false}).name='Costura central do corpo de prova';
        atLathe(g,'Arremate torneado no pescoço',[[0,0],[.049,0],[.050,.019],[.038,.031],
          [.033,.051],[.031,.072],[.017,.089],[0,.091]],varnishedOak,0,1.669,0,18);
        const shell=gown(patterns[variant],.984,variant),cloth=silk(dress,true);
        for(const geometry of [shell.body,shell.belt]){
          const points=geometry.attributes.position;
          for(let i=0;i<points.count;i++){
            const y=points.getY(i)+.006-.94,after=formCut.findIndex(p=>p[1]>y);
            if(y<0||after<1)continue;
            const [r0,y0]=formCut[after-1],[r1,y1]=formCut[after];
            const radius=T.MathUtils.lerp(r0,r1,(y-y0)/(y1-y0));
            const x=points.getX(i),z=points.getZ(i);
            const adjust=Math.max(1,(radius+.008)/Math.hypot(x,z/.73));
            points.setXYZ(i,x*adjust,points.getY(i),z*adjust);
          }
          geometry.computeVertexNormals();
        }
        K.add(shell.body,cloth,0,.006,0,{parent:g,cast:false})
          .name='Vestido de prova com pregas';
        for(const x of [-.104,.104]){
          K.add(cord([[x,1.467,.071],[x,1.536,.042],[x,1.584,0],[x,1.505,-.068]],.010,18),
            cloth,0,0,0,{parent:g,cast:false});
        }
        const lineColors=[0xd1c2a4,0xa78d72,0xc0a287];
        for(let i=0;i<5;i++){
          K.sphere(.0058,brass,.020,1.31+i*.044,.109+(i%3)*.005,{parent:g,cast:false},7,5)
            .scale.set(1,1,.54);
        }
        const stageBelt=silk(lineColors[variant],true);
        K.add(shell.belt,stageBelt,0,.006,0,{parent:g,cast:false}).scale.set(1.026,1,1.028);
        K.colR(-13.7,z,.3);
        return g;
      };
      dummy('Manequim com vestido grafite',-5.2,0xc3b09a,0x42404e,1);
      const target=dummy('Manequim da missão da echarpe',-3.8,0xcdbfa9,0xe6d9d0,0);
      dyn(target);
      dummy('Manequim com vestido vinho',-2.4,0x65515d,0x8b3d59,2);
      const drape=cityPart('Echarpe carmim da missão',0,1.608,.010,target);
      const scarlet=silk(0xb53553,true,true),scarfEdge=K.mat(0xd5768b,{roughness:.72,emissive:0xa93d64,emissiveIntensity:.50});
      const drapeRing=[];
      for(let row=0;row<4;row++){
        const y=-.022+row*.020;
        const ring=Array.from({length:27},(_,i)=>{
          const a=2*Math.PI*i/27;
          return [.069*Math.cos(a),y+.012*Math.sin(a*2+row*.71),.059*Math.sin(a)];
        });
        const loop=new T.CatmullRomCurve3(ring.map(p=>new T.Vector3(...p)),true);
        drapeRing.push([new T.TubeGeometry(loop,30,.012,6,true),[0xb33658,0xd24b6b][row%2]]);
      }
      cityMesh(drape,'Quatro dobras da echarpe em torno do pescoço',drapeRing,
        K.vcol({roughness:.48,emissive:0x9a2851,emissiveIntensity:.54}));
      K.add(new T.SphereGeometry(.054,13,9).scale(1.07,.62,.69),scarlet,.016,-.036,.067,
        {parent:drape,cast:false}).name='Nó de tecido da echarpe';
      for(const side of [-1,1]){
        const cloth=new T.PlaneGeometry(side<0?.106:.089,side<0?.463:.398,8,18);
        const span=cloth.parameters.height,p=cloth.attributes.position;
        const point=(u,v)=>{
          const swinging=.035*Math.sin(v*6.4+side*.53)*Math.sin(v*1.47);
          return [side*(.011+.110*v+v*v*.031)+u*(.69+.36*v),
            -.046-v*span+Math.max(0,v-.85)*(.07-Math.abs(u)),
            .073+.038*Math.sin(v*2.97)+.015*Math.sin(40*u+v*8)+swinging];
        };
        for(let i=0;i<p.count;i++){
          const u=p.getX(i),v=T.MathUtils.clamp(.5-p.getY(i)/span,0,1);
          p.setXYZ(i,...point(u,v));
        }
        cloth.computeVertexNormals();
        const tail=K.add(cloth,scarlet,0,0,0,{parent:drape,cast:false});
        tail.name='Ponta de seda plissada '+(side<0?'longa':'curta');
        const ribbonEdge=cloth.parameters.width*.47;
        K.add(cord(Array.from({length:12},(_,i)=>point(ribbonEdge,i/11)),.0036,24,5),
          scarfEdge,0,0,0,{parent:drape,cast:false});
        const silkFringe=[];
        for(let k=0;k<9;k++){
          const u=(k-4)*ribbonEdge*.220,q=point(u,1);
          silkFringe.push([cityBeam(q,[q[0]+.001*k-.004,q[1]-.018-.005*Math.sin(k*3),q[2]-.001],
            .0022,.0022),k%2?0xc56380:0xd0889b]);
        }
        cityMesh(drape,'Franja da ponta de seda',silkFringe,
          K.vcol({roughness:.77,emissive:0x963b62,emissiveIntensity:.43}));
      }
      const hat=cityPart('Chapéu cloche revelado com a echarpe',.015,1.767,0,target);
      hat.rotation.z=-.13;
      atLathe(hat,'Copa e aba de feltro com interior',[[.043,-.017],[.160,-.014],[.164,-.003],
        [.150,.014],[.124,.018],[.094,.039],[.089,.089],[.073,.118],[.029,.137],
        [0,.138],[0,.107],[.065,.098],[.071,.041],[.059,.019]],velvetInk,0,0,0,27);
      K.torus(.091,.008,scarfEdge,0,.043,0,{parent:hat,rx:Math.PI*.5,cast:false},7,25);
      stageCue('manequim',1.14,(active,e,u)=>{
        drape.visible=hat.visible=active&&u>.12;
        const yaw=active?Math.PI*.5-e*(Math.PI*.5-.20):Math.PI*.5;
        target.quaternion.setFromAxisAngle(axisY,yaw);
        drape.scale.setScalar(active?.73+.27*e:1);
        hat.scale.setScalar(active?.79+.21*e:1);
      });

      // Vaporizador, cadeira de maquiagem e carrinho.
      {
        const tools=cityPart('Equipamentos de preparação dos figurinos',0,0,0,back);
        const steam=cityPart('Vaporizador vertical com mangueira',-9.6,0,-5.8,tools);
        const porcelain=K.mat(0xc4b8bb,{roughness:.50,metalness:.19,emissive:0x736973,emissiveIntensity:.37});
        const reservoir=K.mat(0x8293a7,{roughness:.31,metalness:.09,transparent:true,opacity:.74,depthWrite:false,
          emissive:0x414c62,emissiveIntensity:.39});
        cityBox(steam,.322,.136,.331,0,.099,.001,pit,.052).name='Base com para-choque de borracha';
        cityBox(steam,.292,.176,.287,0,.218,.001,porcelain,.045);
        cityBox(steam,.184,.148,.156,.014,.258,-.052,reservoir,.033).name='Reservatório fumê destacável';
        cityBox(steam,.181,.029,.154,.013,.345,-.053,porcelain,.020);
        for(const [i,[x,z]] of [[-.108,-.128],[.108,-.128],[-.101,.122],[.101,.122]].entries()){
          K.cyl(.029,.029,.025,tire,x,.032,z,{parent:steam,rz:Math.PI*.5,cast:false,ry:i%2*.21},11);
        }
        const dial=K.cyl(.029,.028,.019,brass,0,.203,.152,{parent:steam,rx:Math.PI*.5,cast:false},15);
        dial.name='Seletor de vapor da base';
        K.sphere(.009,K.glow(0xe5a9be,1.06),.068,.196,.159,{parent:steam,cast:false},9,6);
        for(const [a,b,r] of [[.284,.831,.019],[.831,1.29,.015],[1.29,1.693,.0115]]){
          tubeBetween(steam,[0,a,-.10],[0,b,-.10],r,r,smokeNickel).name='Segmento do mastro do vaporizador';
          K.cyl(r+.008,r+.007,.034,pit,0,b,-.10,{parent:steam,cast:false},10);
        }
        K.add(cord([[-.158,1.642,-.072],[-.106,1.667,-.087],[0,1.703,-.1],
          [.106,1.667,-.087],[.158,1.642,-.072]],.015,19),porcelain,0,0,0,{parent:steam,cast:false});
        const head=cityPart('Cabeçote do vaporizador no suporte',.110,1.579,-.043,steam);
        head.rotation.z=-.24;
        cityBox(head,.128,.057,.114,0,.044,0,porcelain,.026);
        cityBox(head,.118,.041,.039,0,.058,.061,smokeNickel,.014);
        cityBox(head,.052,.103,.045,0,-.028,-.025,pit,.015);
        for(let i=0;i<5;i++){
          K.cyl(.0055,.006,.004,pit,(i-2)*.019,.058,.081,{parent:head,rx:Math.PI*.5,cast:false},8);
        }
        K.add(cord([[.061,.283,.100],[.186,.448,.136],[.217,.631,.121],[.197,.860,.083],
          [.181,1.082,.079],[.170,1.365,.029],[.129,1.525,-.063]],.0138,42,8),
          tire,0,0,0,{parent:steam,cast:false}).name='Mangueira contínua até o cabeçote';
        K.colR(-9.6,-5.8,.18);

        const chair=cityPart('Cadeira alta dobrável de maquiagem',-8.4,0,-4.9,tools);
        const rods=[],stitches=[],woodTones=[0x674b48,0x775656,0x5b4246];
        for(const side of [-1,1]){
          const x=side*.234;
          rods.push([cityBeam([x,.036,-.222],[x,.702,.185],.042,.041),woodTones[0]]);
          rods.push([cityBeam([x,.035,.206],[x,.716,-.192],.042,.042),woodTones[1]]);
          rods.push([cityBeam([x,.666,-.193],[x,.979,-.216],.030,.037),woodTones[1]]);
          rods.push([cityBeam([x,.674,.181],[x,.770,.162],.035,.035),woodTones[2]]);
          rods.push([MIRA_BEVELED_PANEL(T,.069,.048,.457,.013).translate(x,.781,-.009),woodTones[0]]);
          K.cyl(.036,.036,.027,brass,x,.355,-.024,{parent:chair,rz:Math.PI*.5,cast:false},11);
          for(const z of [-.216,.201]){
            cityBox(chair,.056,.032,.064,x,.029,z,pit,.013);
          }
        }
        rods.push([new T.BoxGeometry(.487,.041,.093).translate(0,.218,.207),woodTones[2]]);
        cityMesh(chair,'Pernas em X e pedaleira da cadeira alta',rods,detail);
        cityBox(chair,.489,.055,.397,0,.622,-.001,velvetInk,.022).name='Assento de lona tensionada';
        const backrest=new T.PlaneGeometry(.491,.237,19,13),p=backrest.attributes.position;
        for(let i=0;i<p.count;i++){
          const x=p.getX(i),y=p.getY(i);
          p.setXYZ(i,x,y,-.029*(1-(x/.246)**2)+.005*Math.cos(x*39+y*2));
        }
        backrest.computeVertexNormals();
        K.add(backrest,velvetInk,0,.911,-.208,{parent:chair,cast:false}).name='Encosto em lona tensionada';
        for(const y of [.802,1.017]){
          stitches.push([cord([[-.239,y,-.206],[-.120,y,-.227],[0,y,-.233],[.120,y,-.227],[.239,y,-.206]],
            .0041,23,5),0x936c7a]);
        }
        cityMesh(chair,'Costura no encosto da cadeira alta',stitches,detail);
        K.sign('LUMIÈRE',.327,.079,0,.902,-.232,{parent:chair,color:'#ecdbc1',size:43,w:256,h:64,
          font:'Georgia, serif'});
        K.slot(-8.4,-4.85,-8.4,-3.5,'sit');

        const trolley=cityPart('Carrinho de maquiagem com duas bandejas',-7.5,0,-4.4,tools);
        for(const y of [.437,.813]){
          cityBox(trolley,.477,.036,.363,0,y,0,smokeNickel,.020).name='Bandeja de aço com borda enrolada';
          cityBox(trolley,.440,.018,.334,0,y+.018,0,velvetInk,.008);
          for(const side of [-1,1]){
            cityBox(trolley,.479,.036,.028,0,y+.029,side*.171,ivory,.008);
            cityBox(trolley,.026,.037,.355,side*.230,y+.029,0,ivory,.008);
          }
        }
        for(const a of [-.220,.220])for(const b of [-.156,.156]){
          tubeBetween(trolley,[a,.061,b],[a,.836,b],.014,.013,smokeNickel,10);
          K.cyl(.032,.032,.023,tire,a,.034,b,{parent:trolley,rz:Math.PI*.5,cast:false},12);
          K.cyl(.009,.009,.039,brass,a,.034,b,{parent:trolley,rz:Math.PI*.5,cast:false},9);
        }
        cityBox(trolley,.285,.029,.031,0,.887,-.175,brass,.008);
        for(let i=0;i<8;i++){
          const h=.031+R()*.050,x=-.180+(i%4)*.121,z=-.103+Math.floor(i/4)*.141;
          const tin=cityPart('Estojo de cosmético da bandeja '+(i+1),x,.837,z,trolley);
          cityBox(tin,.058,h,.051,0,h*.5,0,cosmeticMats[i%4],.012);
          cityBox(tin,.062,.014,.057,0,h+.005,0,i%2?brass:ivory,.007);
          cityBox(tin,.031,.017,.003,0,h*.48,.028,ivory,.003);
        }
        K.colR(-7.5,-4.4,.3);
      }

      // Sapateira, caixas de chapéu e biombo dobrável.
      {
        const shelf=cityPart('Sapateira com quinze pares',-14.25,0,-7.9,back);
        cityBox(shelf,.051,.89,1.386,-.182,.457,0,painted,.019);
        for(const z of [-.689,.689]){
          cityBox(shelf,.385,.884,.043,0,.450,z,varnishedOak,.016);
        }
        for(const y of [.029,.30,.60,.90]){
          cityBox(shelf,.397,.033,1.382,0,y,0,painted,.013);
          cityBox(shelf,.034,.033,1.379,.182,y,0,brass,.009);
        }
        const shoes=[0xb34b62,0x42414c,0xbd9c73,0xbf8aa1,0x99a0b2]
          .map(color=>K.mat(color,{roughness:.48,metalness:.23,emissive:color,emissiveIntensity:.25}));
        const outline=[[-.038,-.113],[.034,-.113],[.043,-.065],[.038,-.013],[.048,.042],
          [.041,.086],[.024,.120],[-.026,.121],[-.046,.079],[-.051,.037],[-.046,-.022],[-.045,-.075]];
        const shapeFor=points=>{
          const path=new T.Shape(points.map(([x,z])=>new T.Vector2(x,-z)));
          path.closePath();return path;
        };
        const fashionSole=shapeFor(outline);
        const openUpper=shapeFor(outline);
        const cut=Array.from({length:15},(_,i)=>{
          const a=i*Math.PI*2/15;
          return new T.Vector2(Math.cos(a)*.031,-(-.030+Math.sin(a)*.064));
        });
        const opening=new T.Path(cut);opening.closePath();openUpper.holes.push(opening);
        const soleGeom=new T.ExtrudeGeometry(fashionSole,{depth:.012,bevelEnabled:true,bevelThickness:.004,
          bevelSize:.004,bevelSegments:1}).rotateX(-Math.PI*.5);
        const upperGeom=new T.ExtrudeGeometry(openUpper,{depth:.029,bevelEnabled:true,bevelThickness:.008,
          bevelSize:.005,bevelSegments:1,curveSegments:9}).rotateX(-Math.PI*.5);
        for(let row=0;row<3;row++)for(let i=0;i<5;i++){
          const pair=cityPart('Par de sapatos '+(row*5+i+1),.023,.321+row*.300,-.507+i*.252,shelf);
          pair.rotation.y=Math.PI*.5+.12*Math.sin(row*5+i);
          for(const side of [-1,1]){
            const x=side*.058;
            const g=cityPart(side<0?'Sapato esquerdo':'Sapato direito',x,0,0,pair);
            const j=(i+row)%5,origin=.022+row*.008;
            K.add(soleGeom,tire,0,origin,0,{parent:g,cast:false}).name='Sola boleada';
            K.add(upperGeom,shoes[j],0,origin+.015,0,{parent:g,cast:false}).name='Cabedal com abertura e biqueira';
            K.cyl(.023,.014,origin,tire,0,origin*.5,-.081,{parent:g,cast:false},10);
            K.cyl(.038,.034,origin*.60,tire,0,origin*.30,.071,{parent:g,cast:false},12);
            const buckle=cityBox(g,.044,.014,.022,0,origin+.050,.047,brass,.004);
            buckle.name='Fivela no peito do sapato';
          }
        }
        K.col(-14.5,-8.65,-14,-7.15);

        const packageStack=cityPart('Quatro caixas de chapéu empilhadas',-6.4,0,-9.5,back);
        for(let i=0;i<4;i++){
          const r=.24-i*.030,clothColor=i%2?0x534350:0xad748f;
          const hatBox=cityPart('Caixa de chapéu '+(i+1),0,i*.219,0,packageStack);
          hatBox.rotation.y=i*.27;
          const pattern=K.canvasTex(128,64,(g,w,h)=>{
            g.fillStyle=new T.Color(clothColor).getStyle();g.fillRect(0,0,w,h);
            for(let k=0;k<16;k++){
              g.fillStyle=k%2?'rgba(238,214,198,.30)':'rgba(75,54,66,.25)';
              g.fillRect(k*8,0,k%2?3:1,h);
            }
          });
          const finish=K.texMat(pattern,{roughness:.91,envMapIntensity:.09,emissive:clothColor,emissiveIntensity:.22});
          atLathe(hatBox,'Caixa revestida com base em ressalto',[[0,0],[r-.016,0],[r,.014],[r,.206],
            [r-.014,.207],[r-.014,.018],[0,.018]],finish,0,0,0,25);
          atLathe(hatBox,'Tampa sobreposta e chanfrada',[[0,.194],[r-.011,.195],[r+.007,.200],[r+.010,.216],
            [r+.005,.224],[0,.228]],i%2?pit:varnishedOak,0,0,0,25);
          K.add(cord([[-.058,.112,r-.002],[-.046,.086,r+.029],[0,.071,r+.044],
            [.047,.088,r+.029],[.059,.112,r-.002]],.006,18),brass,0,0,0,{parent:hatBox,cast:false});
          cityBox(hatBox,.071,.043,.009,0,.144,r+.002,ivory,.006);
        }
        K.colR(-6.4,-9.5,.3);

        const screen=cityPart('Biombo articulado de três folhas',-5.30,0,-8.58,back);
        const cloth=K.mat(0x9b8297,{roughness:.94,side:T.DoubleSide,emissive:0x665068,emissiveIntensity:.38});
        for(let j=0;j<3;j++){
          const s=j%2===0?1:-1,z=(j-1)*.719;
          const panel=cityPart('Folha de madeira e tecido '+(j+1),j%2===0?-.019:.081,.024,z,screen);
          panel.rotation.y=Math.PI*.5+s*.139;
          const xside=.341;
          for(const x of [-xside,xside]){
            cityBox(panel,.062,1.945,.065,x,.982,0,varnishedOak,.014);
            cityBox(panel,.079,.058,.098,x,.032,0,pit,.011);
          }
          for(const y of [.176,1.872]){
            cityBox(panel,.674,.061,.041,0,y,0,varnishedOak,.012);
          }
          const fabric=new T.PlaneGeometry(.608,1.644,30,17),p=fabric.attributes.position;
          for(let i=0;i<p.count;i++){
            const x=p.getX(i),y=p.getY(i);
            const end=Math.max(0,1-(x/.304)**2)*Math.max(0,1-(y/.822)**2);
            p.setXYZ(i,x,y,.013*end*Math.sin(x*154)+.011*Math.sin(x*17)*end);
          }
          fabric.computeVertexNormals();
          K.add(fabric,cloth,0,1.023,0,{parent:panel,cast:false}).name='Tecido franzido do biombo';
          for(const y of [.227,1.820]){
            K.add(cord([[-.304,y,0],[-.15,y-.002,.006],[0,y,.008],[.15,y-.002,.006],[.304,y,0]],
              .004,17),brass,0,0,0,{parent:panel,cast:false});
          }
        }
        for(const z of [-.366,.357])for(const y of [.448,1.642]){
          K.cyl(.014,.014,.125,smokeNickel,.026,y,z,{parent:screen,cast:false},10).name='Pino da dobradiça do biombo';
          cityBox(screen,.078,.086,.025,.033,y,z,brass,.005);
        }
        K.col(-5.45,-9.7,-5.1,-7.15);
      }

      // Bancada de costura e ferramentas de trabalho.
      {
        const atelier=cityPart('Bancada de costura do ateliê',-7,0,-3.3,back);
        const iron=K.mat(0x4a454f,{roughness:.55,metalness:.46,emissive:0x473b4c,emissiveIntensity:.38});
        cityBox(atelier,1.994,.069,.91,0,.866,0,painted,.029).name='Tampo chanfrado do ateliê';
        cityBox(atelier,1.959,.021,.050,0,.853,.445,brass,.011);
        for(const s of [-1,1]){
          for(const z of [-.395,.395]){
            tubeBetween(atelier,[s*.941,.024,z],[s*.907,.85,z*.938],.025,.025,iron,10);
          }
          const brace=cityBeam([s*.929,.319,-.386],[s*.929,.319,.384],.026,.028);
          K.add(brace,iron,0,0,0,{parent:atelier,cast:false});
        }
        cityBox(atelier,1.835,.063,.062,0,.728,-.347,varnishedOak,.018);
        cityBox(atelier,.480,.106,.512,.638,.782,.105,ivory,.018).name='Gaveta de aviamentos sob a bancada';
        cityBox(atelier,.441,.090,.034,.638,.787,.372,varnishedOak,.010);
        cityBox(atelier,.149,.021,.038,.638,.796,.391,brass,.008);

        const fabrics=cityPart('Rolos de tecido com borda caída',-.575,.905,.099,atelier);
        const rolls=[0x822c50,0xab7489,0x4c4653,0xc7ab80];
        for(let i=0;i<rolls.length;i++){
          const roll=cityPart('Rolo de tecido '+(i+1),(i%2)*.164,.064+(i>1?.124:0),(i%2)*-.073-.027*i,fabrics);
          roll.rotation.y=.09-(i%2)*.15;
          const tone=silk(rolls[i]);
          const r=.049+i*.004,width=.579-i*.035;
          atLathe(roll,'Tecido enrolado no tubo interno',[[.017,-width/2],[r-.006,-width/2],
            [r,-width/2+.018],[r,width/2-.019],[r-.003,width/2],[.015,width/2]],
            tone,0,0,0,24).rotation.z=Math.PI*.5;
          K.cyl(.017,.017,width+.022,varnishedOak,0,0,0,{parent:roll,rz:Math.PI*.5,cast:false},14);
          for(const side of [-1,1]){
            for(const y of [.021,r-.013]){
              K.torus(y,.0018,tone,side*width*.5,0,0,{parent:roll,ry:Math.PI*.5,cast:false},4,22);
            }
          }
          const sheet=new T.PlaneGeometry(width*.95,.158,14,8),attr=sheet.attributes.position;
          for(let k=0;k<attr.count;k++){
            const x=attr.getX(k),v=T.MathUtils.clamp(.5-attr.getY(k)/.158,0,1);
            attr.setXYZ(k,x,r*.52-.062*v+.006*Math.sin(x*22+v*7),r*.71+v*.147);
          }
          sheet.computeVertexNormals();
          K.add(sheet,tone,0,0,0,{parent:roll,cast:false}).name='Ponta de tecido fora do rolo';
        }

        const machine=cityPart('Máquina de costura com braço aberto',.612,.901,-.147,atelier);
        machine.rotation.y=-.11;
        const enamel=K.mat(0xc1b8ab,{roughness:.40,metalness:.23,emissive:0x756c68,emissiveIntensity:.36});
        const finishMat=K.mat(0x636273,{roughness:.47,metalness:.55,emissive:0x544953,emissiveIntensity:.43});
        cityBox(machine,.574,.037,.280,0,.025,0,finishMat,.018).name='Base da máquina com quatro apoios';
        for(const x of [-.223,.223])for(const z of [-.104,.104]){
          cityBox(machine,.057,.013,.049,x,.006,z,pit,.008).name='Apoio de borracha da máquina';
        }
        cityBox(machine,.554,.034,.261,0,.056,0,enamel,.019).name='Plataforma plana de costura';
        const outline=new T.Shape();
        outline.moveTo(-.244,.242);outline.quadraticCurveTo(-.270,.293,-.232,.326);
        outline.quadraticCurveTo(-.198,.350,-.158,.351);outline.lineTo(.164,.341);
        outline.quadraticCurveTo(.259,.331,.260,.243);outline.lineTo(.247,.074);outline.lineTo(.132,.073);
        outline.lineTo(.133,.225);outline.quadraticCurveTo(.129,.254,.095,.254);
        outline.lineTo(-.146,.253);outline.lineTo(-.150,.214);outline.lineTo(-.218,.211);outline.closePath();
        const shell=new T.ExtrudeGeometry(outline,{depth:.155,bevelEnabled:true,bevelSize:.012,
          bevelThickness:.016,bevelSegments:2,curveSegments:10}).translate(0,0,-.081);
        K.add(shell,enamel,0,0,0,{parent:machine,cast:false}).name='Carcaça esmaltada em arco';
        cityBox(machine,.228,.006,.164,-.120,.075,.006,smokeNickel,.004).name='Chapa metálica sob a agulha';
        cityBox(machine,.068,.006,.066,-.201,.096,.014,finishMat,.003).name='Sapata do calcador';
        for(let i=0;i<6;i++){
          cityBox(machine,.004,.003,.043,-.140-i*.008,.080,-.029,iron,.001);
        }
        tubeBetween(machine,[-.192,.231,.017],[-.192,.109,.017],.008,.007,smokeNickel,10);
        tubeBetween(machine,[-.202,.151,.015],[-.202,.099,.015],.0024,.0014,smokeNickel,8).name='Agulha sobre a chapa';
        tubeBetween(machine,[-.169,.179,.020],[-.169,.096,.020],.005,.005,smokeNickel,8);
        const wheel=cityPart('Volante lateral com raios',.266,.219,0,machine);
        K.torus(.065,.011,finishMat,0,0,0,{parent:wheel,ry:Math.PI*.5,cast:false},7,32);
        K.cyl(.025,.025,.043,smokeNickel,0,0,0,{parent:wheel,rz:Math.PI*.5,cast:false},13);
        for(let i=0;i<6;i++){
          const a=i*Math.PI/3;
          tubeBetween(wheel,[0,.023*Math.cos(a),.023*Math.sin(a)],
            [0,.056*Math.cos(a),.056*Math.sin(a)],.006,.006,finishMat,7);
        }
        K.cyl(.007,.007,.080,smokeNickel,.065,.370,-.034,{parent:machine,cast:false},10);
        const spoolMat=silk(0x9f4a67,true);
        K.cyl(.025,.026,.046,spoolMat,.065,.383,-.034,{parent:machine,cast:false},15);
        for(const y of [.358,.407]){
          K.cyl(.032,.032,.006,varnishedOak,.065,y,-.034,{parent:machine,cast:false},17);
        }
        K.add(cord([[.066,.398,-.014],[-.017,.376,.025],[-.154,.319,.089],[-.172,.261,.097],
          [-.192,.208,.039],[-.202,.121,.015]],.0017,24,5),spoolMat,0,0,0,{parent:machine,cast:false}).name='Fio entre carretel e agulha';
        for(const [x,y] of [[.179,.246],[.171,.177]]){
          K.cyl(.026,.025,.014,finishMat,x,y,.087,{parent:machine,rx:Math.PI*.5,cast:false},14);
        }
        K.sign('LUMIÈRE',.226,.046,-.049,.301,.091,{parent:machine,color:'#685356',size:45,w:256,h:64});

        const scissors=cityPart('Tesoura de alfaiate com duas lâminas',-.081,.919,.340,atelier);
        scissors.rotation.y=-.43;
        for(const side of [-1,1]){
          const loop=new T.TorusGeometry(.032,.0065,6,18).scale(side>0?1.18:.94,1.38,1)
            .rotateX(Math.PI*.5);
          K.add(loop,brass,side*.026,0,-.053,{parent:scissors,cast:false});
          const cuttingEdge=new T.Shape([
            new T.Vector2(side*.018,.011),new T.Vector2(-side*.012,.146),
            new T.Vector2(-side*.022,.174),new T.Vector2(-side*.019,.041),new T.Vector2(side*.018,.011),
          ]);
          K.add(new T.ExtrudeGeometry(cuttingEdge,{depth:.003,bevelEnabled:false}).rotateX(Math.PI*.5),
            smokeNickel,0,.003,.016,{parent:scissors,cast:false}).name='Lâmina chanfrada da tesoura';
        }
        K.cyl(.012,.012,.006,brass,0,.006,0,{parent:scissors,cast:false},10);
        const pincushion=cityPart('Almofada de alfinetes com base',-.331,.904,.305,atelier);
        K.cyl(.046,.049,.019,brass,0,.012,0,{parent:pincushion,cast:false},15);
        const top=K.sphere(.047,cosmeticMats[3],0,.031,0,{parent:pincushion,cast:false},14,9);
        top.scale.set(1,.58,1);
        for(let i=0;i<7;i++){
          const a=i*2.39,x=Math.cos(a)*.027,z=Math.sin(a)*.027;
          tubeBetween(pincushion,[x,.050,z],[x*1.31,.081+(i%2)*.010,z*1.33],.0012,.0012,smokeNickel,6);
          K.sphere(.0049,i%2?ivory:brass,x*1.31,.082+(i%2)*.010,z*1.33,{parent:pincushion,cast:false},6,5);
        }
        K.col(-8.05,-3.8,-5.95,-2.8);
      }

      K.plight(-9.6,2.60,-7,0xffe2ca,1.38,9);
      const string=cityPart('Cordão de luz do camarim',0,0,0,back),tiny=[];
      const line=Array.from({length:25},(_,i)=>{
        const u=i/24;
        if(i>0&&i<24)tiny.push([-14.3+u*8.7,2.861-Math.sin(Math.PI*u)*.20,-9.60]);
        return [-14.3+u*8.7,2.9-Math.sin(Math.PI*u)*.20,-9.60];
      });
      K.add(cord(line,.0074,40,5),pit,0,0,0,{parent:string,cast:false});
      K.inst(new T.SphereGeometry(.023,8,5),K.glow(0xfff0d7,1.63),tiny,{parent:string,cast:false});
      [[-12.2,-7.6],[-10.6,-7.7],[-8.8,-7.6],[-12.2,-5.4],[-10.6,-4.4],[-7,-5.4],[-12,-2.6],[-5.9,-5.2]]
        .forEach(([x,z])=>K.slot(x,z,x+(R()-.5)*2,z+(R()-.5)*2,'talk'));
    }

    // Bar Lumière, balcão art déco e serviço de champanhe.
    {
      const bar=cityPart('Bar de champanhe Lumière');
      const shell=K.mat(0x37323d,{roughness:.59,metalness:.27,emissive:0x453345,emissiveIntensity:.35});
      const portoro=K.vcol({roughness:.65,metalness:.22,emissive:0x493743,emissiveIntensity:.32});
      const deco=K.vcol({roughness:.48,metalness:.59,emissive:0x9a704b,emissiveIntensity:.38});
      const brassBar=K.mat(0xb78658,{roughness:.45,metalness:.59,emissive:0x7c503d,emissiveIntensity:.37});
      const warm=K.mat(0xc2a189,{roughness:.74,emissive:0x9a6b56,emissiveIntensity:.33});
      const trayMetal=K.mat(0x8f8d9c,{roughness:.41,metalness:.61,emissive:0x4b4a63,emissiveIntensity:.32});
      const mouth=(parent,name,points,mat,x=0,y=0,z=0,segments=26)=>{
        const mesh=K.lathe(points,mat,x,y,z,{parent,cast:false},segments);mesh.name=name;return mesh;
      };
      const hatch=(parent,name,w,h,d,x,y,z,mat,edge=.023)=>{
        const mesh=cityBox(parent,w,h,d,x,y,z,mat,edge);mesh.name=name;return mesh;
      };
      const agedMirror=K.texMat(K.canvasTex(256,128,(g,w,h)=>{
        const gradient=g.createLinearGradient(0,0,w,h*.63);
        gradient.addColorStop(0,'#676079');gradient.addColorStop(.37,'#49445c');
        gradient.addColorStop(.64,'#777188');gradient.addColorStop(1,'#40374c');
        g.fillStyle=gradient;g.fillRect(0,0,w,h);
        for(const x of [12,84,164,218]){
          g.fillStyle='rgba(207,184,193,.13)';g.fillRect(x,0,3,h);
        }
      }),{roughness:.24,metalness:.42,emissive:0x4b3c55,emissiveIntensity:.39,envMapIntensity:.96});
      const back=cityPart('Estante espelhada com noventa garrafas',10.4,0,-9.95,bar);
      hatch(back,'Corpo em laca da estante',7.985,2.576,.277,0,1.287,-.059,shell,.035);
      const frame=[],glassBack=[],design=[];
      for(let i=0;i<5;i++){
        const x=(i-2)*1.531;
        glassBack.push(cityTrim(1.475,1.853,.027,x,1.172,.091,0x9b8c99,.014));
        frame.push(cityTrim(.031,1.864,.057,x-.758,1.188,.131,0xc3966d,.008));
      }
      for(const s of [-1,1]){
        for(let step=0;step<3;step++){
          frame.push(cityTrim(.051+step*.031,2.496-step*.127,.053,s*(3.894-step*.063),
            1.256,.141+step*.015,0xb78155+step*0x070b0d,.011));
        }
      }
      for(const y of [.219,.55,1.15,1.75,2.091]){
        frame.push(cityTrim(7.686,.046,.384,0,y,.221,0xa77551,.012));
        if(y>.5&&y<1.8){
          design.push(cityTrim(7.580,.014,.030,0,y-.030,.373,0xe1ac79,.003));
          hatch(back,'Superfície de prateleira',7.61,.023,.357,0,y+.010,.226,shell,.005);
        }
      }
      cityMesh(back,'Aros escalonados e estrutura das prateleiras',frame,deco);
      for(const [g] of glassBack){
        const data=g.attributes.position,uv=g.attributes.uv;
        for(let i=0;i<data.count;i++){
          const slot=Math.round(data.getX(i)/1.531)*1.531;
          uv.setXY(i,.5+(data.getX(i)-slot)/1.5,(data.getY(i)-.245)/1.853);
        }
        K.add(g,agedMirror,0,0,0,{parent:back,cast:false}).name='Placa prateada entre as prateleiras';
      }
      cityMesh(back,'Filetes iluminados sob as prateleiras',design,
        K.vcol({roughness:.63,emissive:0xbd8758,emissiveIntensity:.74}));
      const plaque=cityPart('Placa Champagne da estante',0,2.335,.162,back);
      hatch(plaque,'Caixilho da placa Champagne',3.576,.463,.091,0,0,0,brassBar,.052);
      hatch(plaque,'Vidro escuro da placa Champagne',3.494,.384,.036,0,0,.045,shell,.030);
      K.sign('CHAMPAGNE',3.344,.342,0,0,.069,{parent:plaque,neon:true,color:'#ffd5ca',
        font:'Georgia, serif',weight:700,size:52,w:576,h:90,k:1.53});
      for(const s of [-1,1]){
        for(let i=0;i<3;i++){
          hatch(plaque,'Aplique radial de latão',.265-i*.034,.019,.027,s*(1.52+.031*i),-.048+i*.042,.072,brassBar,.004);
        }
      }

      // Corpo, contrarrótulo, cápsula metálica e colar nas garrafas.
      const bottleGlass=[
        K.mat(0x394f47,{roughness:.37,metalness:.27,emissive:0x253c35,emissiveIntensity:.53}),
        K.mat(0x5e5141,{roughness:.32,metalness:.23,emissive:0x4b3a36,emissiveIntensity:.43}),
        K.mat(0x485451,{roughness:.34,metalness:.28,emissive:0x3b4a45,emissiveIntensity:.45}),
      ];
      const bottleCut=[[0,.012],[.032,.008],[.041,.003],[.045,.013],[.045,.151],[.044,.184],[.040,.207],
        [.032,.228],[.023,.253],[.018,.279],[.018,.316],[.022,.322],[.022,.334],[.017,.341],
        [.011,.337],[.012,.294],[0,.290]];
      const revolve=(section,n)=>new T.LatheGeometry(section.map(p=>new T.Vector2(...p)),n);
      const bottleShape=revolve(bottleCut,20);
      const foil=new T.LatheGeometry([[.018,.269],[.020,.282],[.019,.306],[.023,.324],
        [.023,.339],[.019,.346],[0,.346]].map(p=>new T.Vector2(...p)),15);
      const collar=new T.CylinderGeometry(.0198,.0206,.027,14,1,true).translate(0,.261,0);
      const paperCylinder=new T.CylinderGeometry(.0458,.0458,.080,15,1,true,-.793,1.586).translate(0,.114,0);
      const labels=[
        {name:'LUMIÈRE',line:'BRUT',paper:'#dfc2a1',ink:'#543d47',band:'#a37360'},
        {name:'LUMIÈRE',line:'ROSÉ',paper:'#d9acac',ink:'#644253',band:'#a27483'},
        {name:'LUMIÈRE',line:'RÉSERVE',paper:'#d4c0a4',ink:'#594b45',band:'#9d8968'},
      ].map(label=>{
        const image=K.canvasTex(192,144,(g,w,h)=>{
          g.fillStyle=label.paper;g.fillRect(0,0,w,h);
          g.strokeStyle=label.band;g.lineWidth=4;g.strokeRect(7,8,w-14,h-16);
          g.fillStyle=label.ink;g.textAlign='center';g.font='bold 23px Georgia';g.fillText(label.name,w*.5,69);
          g.font='18px Georgia';g.fillText(label.line,w*.5,106);
          g.beginPath();g.arc(w*.5,32,10,0,Math.PI*2);g.stroke();
        });
        return K.texMat(image,{roughness:.81,emissive:0xa28372,emissiveIntensity:.31});
      });
      const bottleGroups=Array.from({length:3},()=>[]);
      for(const [row,y] of [.55,1.15,1.75].entries()){
        for(let k=0;k<30;k++){
          const x=6.8+k*.245+R()*.03-10.4,angle=(R()-.5)*.79;
          bottleGroups[(row+k)%3].push([x,y+.020,.235,angle]);
        }
      }
      for(const [i,positions] of bottleGroups.entries()){
        K.inst(bottleShape,bottleGlass[i],positions,{parent:back,cast:false}).name='Garrafas de vidro nas prateleiras '+(i+1);
        K.inst(foil,i===1?warm:brassBar,positions,{parent:back,cast:false}).name='Cápsulas no gargalo '+(i+1);
        K.inst(collar,trayMetal,positions,{parent:back,cast:false}).name='Colares metálicos das garrafas '+(i+1);
        K.inst(paperCylinder,labels[i],positions,{parent:back,cast:false}).name='Rótulos curvos das garrafas '+(i+1);
      }

      const counter=cityPart('Balcão art déco com mármore',10.2,0,-7.6,bar);
      hatch(counter,'Estrutura curva em laca',6.389,1.042,.694,0,.523,0,shell,.042);
      hatch(counter,'Rodapé recuado',6.146,.103,.661,0,.065,.009,stageBlack,.024);
      const bars=[],relief=[],medallions=[];
      for(let i=0;i<8;i++){
        const x=(i-3.5)*.783,z=.358;
        relief.push(cityTrim(.726,.804,.036,x,.534,z,0x46404c+(i%2?0x080806:0),.014));
        for(let j=0;j<6;j++){
          bars.push(cityTrim(.018,.708,.012,x+(j-2.5)*.119,.515,z+.021,
            [0x897165,0xa77a5c,0xc39471][(i+j)%3],.003));
        }
        const p0=[x,.289,z+.038],p1=[x+.287,.522,z+.038],
          p2=[x,.753,z+.038],p3=[x-.287,.522,z+.038];
        for(const [a,b] of [[p0,p1],[p1,p2],[p2,p3],[p3,p0]]){
          medallions.push([cityBeam(a,b,.011,.010),0xb48462]);
        }
      }
      for(const y of [.166,.925]){
        bars.push(cityTrim(6.348,.030,.028,0,y,.365,0xc08d65,.008));
      }
      cityMesh(counter,'Oito painéis em relevo',relief,portoro);
      cityMesh(counter,'Nervuras e filetes verticais de latão',bars,deco);
      cityMesh(counter,'Losangos metálicos do balcão',medallions,deco);
      const marbleMap=K.canvasTex(512,256,(g,w,h)=>{
        g.fillStyle='#e2cec5';g.fillRect(0,0,w,h);
        const seed=K.rng(64029);
        for(let i=0;i<35;i++){
          const x=seed()*w,y=seed()*h,dy=(seed()-.37)*78+29;
          for(let branch=0;branch<3;branch++){
            const spread=branch*(i%2?1.75:2.45);
            g.strokeStyle=branch?'rgba(156,129,145,.077)':'rgba(126,96,123,.27)';
            g.lineWidth=branch?.62+seed()*.82:.78+seed()*1.57;
            g.beginPath();g.moveTo(x-170,y+spread);
            g.bezierCurveTo(x-78,y+dy*.368+spread*2,x+43,y-dy*.42-spread,x+150,y+dy*.93+spread);g.stroke();
          }
        }
        for(let i=0;i<1230;i++){
          const s=seed()*.15;
          g.fillStyle=`rgba(254,242,236,${s})`;g.fillRect(seed()*w,seed()*h,1+seed()*4,1);
        }
      });
      const topGeometry=MIRA_BEVELED_PANEL(T,6.5,.052,.796,.019);
      const p=topGeometry.attributes.position,uv=topGeometry.attributes.uv;
      for(let i=0;i<p.count;i++)uv.setXY(i,p.getX(i)/6.51+.5,p.getZ(i)/.798+.5);
      const topMaterial=K.texMat(marbleMap,{roughness:.28,metalness:.07,relief:.105,
        emissive:0x8d736d,emissiveIntensity:.24});
      const top=K.add(topGeometry,topMaterial,0,1.075,0,{parent:counter,cast:false});
      top.name='Tampo de mármore com veios em relevo';
      topGeometry.computeBoundingBox();
      const tableHeight=top.position.y+topGeometry.boundingBox.max.y;
      K.col(6.9,-8,13.5,-7.2);

      // Taças encaixadas em cinco camadas.
      const coupes=cityPart('Torre de cinquenta e cinco taças',8.2,tableHeight,-7.6,bar);
      const cupGlass=K.mat(0xc6c6dc,{roughness:.19,transparent:true,opacity:.45,depthWrite:false,
        metalness:.12,emissive:0x9a8791,emissiveIntensity:.28});
      const edgeGlass=K.mat(0xddced1,{roughness:.25,transparent:true,opacity:.66,depthWrite:false,
        metalness:.16,emissive:0xb0999e,emissiveIntensity:.45});
      const vin=K.mat(0xe9b86f,{roughness:.20,transparent:true,opacity:.69,depthWrite:false,
        emissive:0xc78645,emissiveIntensity:.56,metalness:.13});
      const bases=revolve([[0,0],[.036,0],[.039,.004],[.036,.007],[.009,.009],[.005,.012],
        [.0045,.037],[.007,.055],[.011,.060],[0,.060]],18);
      const bowl=revolve([[0,.058],[.013,.059],[.024,.067],[.038,.084],[.047,.099],
        [.052,.109],[.053,.111],[.049,.111],[.045,.100],[.036,.086],[.024,.071],[.007,.063],[0,.062]],24);
      const champagne=revolve([[0,.064],[.012,.065],[.025,.072],[.035,.086],[.044,.096],
        [.044,.098],[.039,.099],[0,.099]],22);
      const foots=[],spots=[],rimGeo=new T.TorusGeometry(.051,.0015,5,24)
        .rotateX(Math.PI*.5).translate(0,.110,0);
      for(let level=0;level<5;level++){
        const n=5-level,y=level*.110;
        for(let i=0;i<n;i++)for(let j=0;j<n;j++){
          const x=(i-(n-1)*.5)*.112,z=(j-(n-1)*.5)*.112;
          foots.push([x,y,z,0]);
          for(let k=0;k<(level===4?6:3);k++){
            const a=i*.7+j*.9+k*2.4,r=.004+(k%3)*.008;
            spots.push([x+Math.cos(a)*r,y+.082+k*.0021,z+Math.sin(a)*r,0,.7+k%3*.13]);
          }
        }
      }
      K.inst(bases,edgeGlass,foots,{parent:coupes,cast:false}).name='Bases e hastes das taças';
      K.inst(bowl,cupGlass,foots,{parent:coupes,cast:false}).name='Copas de vidro com interior vazado';
      K.inst(champagne,vin,foots,{parent:coupes,cast:false}).name='Champanhe na copa das taças';
      K.inst(rimGeo,edgeGlass,foots,{parent:coupes,cast:false}).name='Bordos polidos das taças';
      K.inst(new T.SphereGeometry(.0019,7,5),K.glow(0xf8d3ac,1.17),spots,
        {parent:coupes,cast:false}).name='Bolhas no champanhe das taças';

      // Baldes com cubos, puxadores e garrafas inclinadas.
      const ice=K.vcol({roughness:.25,transparent:true,opacity:.66,depthWrite:false,
        emissive:0x63849d,emissiveIntensity:.35,metalness:.16});
      const pewter=K.mat(0xb4a7ad,{roughness:.38,metalness:.58,emissive:0x69636f,emissiveIntensity:.36});
      for(const [i,x] of [9.5,12.40].entries()){
        const vessel=cityPart('Balde de gelo '+(i+1),x,tableHeight,-7.6,bar);
        mouth(vessel,'Balde abaulado vazado',[[0,0],[.104,0],[.113,.017],[.113,.041],
          [.127,.094],[.145,.206],[.149,.222],[.147,.231],[.137,.236],[.132,.230],
          [.134,.215],[.116,.104],[.102,.035],[0,.028]],pewter,0,0,0,30);
        for(const [y,r] of [[.045,.113],[.093,.126],[.206,.145]]){
          K.torus(r,.0038,brassBar,0,y,0,{parent:vessel,rx:Math.PI*.5,cast:false},6,28);
        }
        for(const side of [-1,1]){
          const clasp=hatch(vessel,'Placa de fixação do puxador',.028,.055,.053,side*.143,.160,0,trayMetal,.008);
          clasp.rotation.z=-side*.115;
          K.add(cord([[side*.146,.181,-.025],[side*.181,.174,-.022],
            [side*.194,.157,0],[side*.181,.134,.023],[side*.144,.136,.026]],.0086,19,6),brassBar,0,0,0,
            {parent:vessel,cast:false}).name='Puxador curvo preso ao balde';
        }
        const rng=K.rng(790+i*97);
        const shards=[];
        for(let k=0;k<13;k++){
          const a=k*2.399,r=.107*Math.sqrt((k+.6)/13);
          const g=MIRA_BEVELED_PANEL(T,.033+rng()*.014,.028+rng()*.017,.034+rng()*.018,.008)
            .rotateX((rng()-.5)*.67).rotateY(rng()*6);
          shards.push([g.translate(Math.cos(a)*r,.175+(k%3)*.009,Math.sin(a)*r),0xb6cfdf]);
        }
        cityMesh(vessel,'Treze cubos de gelo chanfrados',shards,ice);
        for(const side of [-1,1]){
          const bottle=cityPart('Garrafa refrigerada no balde',side*.047,.061,side*.015,vessel);
          bottle.rotation.z=-side*.274;bottle.rotation.x=side*.08;
          K.add(bottleShape,bottleGlass[(i+(side+1)/2)%3],0,0,0,{parent:bottle,cast:false});
          K.add(foil,brassBar,0,0,0,{parent:bottle,cast:false});
          K.add(paperCylinder,labels[i],0,0,0,{parent:bottle,cast:false});
          for(let j=0;j<4;j++){
            const a=j*Math.PI*.5,x=Math.cos(a),z=Math.sin(a);
            K.add(cord([[x*.020,.289,z*.020],[x*.022,.314,z*.022],[x*.022,.333,z*.022],
              [x*.017,.342,z*.017]],.0017,12,5),trayMetal,0,0,0,{parent:bottle,cast:false}).name='Arame sobre a cápsula';
          }
        }
      }

      // Macarons com biscoito abaulado, pés rugosos e recheio separado.
      const pastries=cityPart('Expositores de macarons',0,0,0,bar);
      const colors=[0xc990a5,0x94b9a7,0xaba2c4,0xc7af79,0xd1b5a3,0xba657f];
      const biscuit=K.canvasTex(96,64,(g,w,h)=>{
        const rng=K.rng(531293);
        g.fillStyle='#e3d8d2';g.fillRect(0,0,w,h);
        for(let i=0;i<660;i++){
          const alpha=.06+rng()*.22,x=rng()*w,y=rng()*h;
          g.fillStyle=i%3===0?`rgba(104,76,93,${alpha})`:`rgba(246,231,217,${alpha})`;
          g.fillRect(x,y,.65+rng()*1.5,.46+rng()*1.5);
        }
      },[2,1]);
      const outerCrumb=K.vcol({roughness:.94,emissive:0x8b6d73,emissiveIntensity:.28});
      const cream=K.mat(0xd6bfa9,{roughness:.92,emissive:0x997c73,emissiveIntensity:.31});
      const biscuitSide=new T.LatheGeometry([[0,.029],[.006,.030],[.014,.0302],[.024,.0287],
        [.031,.025],[.036,.020],[.038,.016],[.0374,.012],[.034,.010],[.026,.009],[0,.009]]
        .slice().reverse().map(p=>new T.Vector2(...p)),26);
      const upper=biscuitSide,lower=upper.clone().rotateX(Math.PI);
      const filling=revolve([[0,-.010],[.031,-.010],[.034,-.007],[.0348,0],[.034,.007],
        [.031,.010],[0,.010]],24);
      const crumbMaterial=colors.map(color=>K.texMat(biscuit,{color,roughness:.89,
        relief:.22,emissive:color,emissiveIntensity:.34}));
      const rings=[];
      for(const side of [-1,1]){
        for(let i=0;i<32;i++){
          const a=i*Math.PI*2/32+.053*side;
          const grit=new T.IcosahedronGeometry(.0031,0).scale(1.15,.69,.87);
          rings.push([grit.translate(Math.cos(a)*.0358,side*(.012+.002*Math.sin(a*13)),Math.sin(a)*.0358),
            i%3?0xe3c4b5:0xd0b0a4]);
        }
      }
      const ringGeo=K.juntar(rings);
      const macaronTower=(name,x,y,z,h,r0,scale,hero)=>{
        const stand=cityPart(name,x,y,z,pastries),groups=colors.map(()=>[]),all=[];
        const rows=Math.round(h/(.075*scale)),step=.075*scale;
        const china=K.mat(0xd3bcb5,{roughness:.45,metalness:.16,emissive:0x84747e,emissiveIntensity:.36});
        if(hero){
          mouth(stand,'Pedestal com pé e haste torneados',[[0,-.946],[.213,-.945],[.237,-.932],
            [.241,-.896],[.208,-.869],[.143,-.822],[.098,-.716],[.072,-.606],[.067,-.302],
            [.093,-.212],[.153,-.117],[.151,-.073],[0,-.073]],shell,0,0,0,30);
          for(const [y,r] of [[-.878,.214],[-.609,.074],[-.129,.149]]){
            K.torus(r,.0052,brassBar,0,y,0,{parent:stand,rx:Math.PI*.5,cast:false},7,28);
          }
        }
        const rim=hero?.481:r0+.074;
        mouth(stand,'Prato chanfrado com rebaixo',[[0,-.072],[rim*.68,-.073],[rim*.792,-.057],
          [rim*.972,-.048],[rim,-.023],[rim-.007,-.013],[rim-.019,-.024],[rim*.838,-.033],[0,-.032]],
          china,0,0,0,40);
        K.torus(rim-.008,.0043,brassBar,0,-.024,0,{parent:stand,rx:Math.PI*.5,cast:false},6,38);
        for(let row=0;row<rows;row++){
          const r=r0*(1-row/(rows+1.4));
          const n=Math.max(3,Math.floor(Math.PI*2*r/(.076*scale))),height=row*step;
          for(let col=0;col<n;col++){
            const a=col/n*2*Math.PI+row*.273;
            const item=[Math.cos(a)*r,height,Math.sin(a)*r,-a,scale,0,-Math.PI*.5+.124];
            all.push(item);
            groups[(col+2*row+(hero?0:2))%colors.length].push(item);
          }
        }
        for(const [i,positions] of groups.entries()){
          K.inst(upper,crumbMaterial[i],positions,{parent:stand,cast:false}).name='Cascas superiores '+(i+1);
          K.inst(lower,crumbMaterial[i],positions,{parent:stand,cast:false}).name='Cascas inferiores '+(i+1);
        }
        K.inst(ringGeo,outerCrumb,all,{parent:stand,cast:false}).name='Pés irregulares dos macarons';
        K.inst(filling,cream,all,{parent:stand,cast:false}).name='Recheios entre as cascas';
        mouth(stand,'Suporte cônico interno do expositor',[[0,-.032],[r0-.023*scale,-.031],
          [r0-.020*scale,0],[r0*.77,step*3],[r0*.15,(rows-1)*step],[.016,(rows-1)*step+.028],
          [0,(rows-1)*step+.031]],warm,0,0,0,24);
      };
      macaronTower('Torre de macarons oeste do balcão',10.575,tableHeight+.073,-7.595,.397,.126,.8,false);
      macaronTower('Torre de macarons central do balcão',11.196,tableHeight+.073,-7.595,.51,.148,.8,false);
      macaronTower('Torre de macarons leste do balcão',11.825,tableHeight+.073,-7.595,.363,.117,.8,false);
      const mx=5,mz=-4.6;
      macaronTower('Torre de macarons da missão',mx,.944,mz,1.056,.333,1,true);
      K.colR(mx,mz,.5);

      const crown=cityPart('Macaron que guarda o microfilme',mx,2.071,mz,pastries);
      dyn(crown);
      crown.scale.setScalar(3.33);
      const original=K.texMat(biscuit,{color:0xcf6284,roughness:.87,relief:.19,
        emissive:0xba6683,emissiveIntensity:.40});
      const altered=K.texMat(biscuit,{color:0x54bf91,roughness:.64,relief:.19,
        emissive:0x32956c,emissiveIntensity:.94});
      const cap=cityPart('Tampa com folha de ouro',0,.010,-.034,crown);
      const capCrust=K.add(upper,original,0,-.010,.034,{parent:cap,cast:false});
      capCrust.name='Casca superior móvel do macaron';
      K.cyl(.0036,.0036,.040,brassBar,0,.010,-.034,{parent:crown,rz:Math.PI*.5,cast:false},12)
        .name='Eixo oculto no macaron de exposição';
      for(const x of [-.012,.012]){
        K.add(cord([[x,-.020,-.026],[x,-.010,-.039],[x,.004,-.039],[x,.010,-.034]],
          .0023,13,6),brassBar,0,0,0,{parent:crown,cast:false});
        K.add(cord([[x,0,0],[x,-.003,.009],[x,.001,.018]],.0020,11,6),brassBar,
          0,0,0,{parent:cap,cast:false});
      }
      const baseCrust=K.add(lower,original,0,0,0,{parent:crown,cast:false});
      baseCrust.name='Casca inferior do macaron da missão';
      const butterCream=K.add(filling,cream,0,0,0,{parent:crown,cast:false});
      butterCream.name='Recheio cremoso do macaron da missão';
      const leaf=new T.PlaneGeometry(.024,.018,6,5).rotateX(-Math.PI*.5);
      const a=leaf.attributes.position;
      for(let i=0;i<a.count;i++){
        const x=a.getX(i),z=a.getZ(i);
        a.setXYZ(i,x+.0023*Math.sin(z*490),.0041*Math.sin(x*688+z*390)+.0013*Math.cos(z*730),z);
      }
      leaf.computeVertexNormals();
      const leafGold=K.mat(0xceb579,{roughness:.49,metalness:.62,side:T.DoubleSide,
        emissive:0x927857,emissiveIntensity:.38});
      K.add(leaf,leafGold,.006,.021,.036,{parent:cap,ry:.44,cast:false}).name='Folha dourada com dobras';
      const film=cityPart('Cartucho do microfilme revelado',0,.012,.018,crown);
      film.rotation.y=.26;
      const ink=K.mat(0x30313c,{roughness:.51,metalness:.35,emissive:0x513f4d,emissiveIntensity:.39});
      K.cyl(.0073,.0077,.023,ink,0,0,0,{parent:film,rz:Math.PI*.5,cast:false},15);
      for(const x of [-.012,.012]){
        K.cyl(.0065,.0065,.004,trayMetal,x,0,0,{parent:film,rz:Math.PI*.5,cast:false},13);
      }
      hatch(film,'Faixa do cartucho do microfilme',.010,.006,.006,.001,.006,.001,brassBar,.001);
      const glint=K.halo(mx,2.093,mz+.046,.29,0x60e8a0,0);
      stageCue('macaron',1.40,(active,e,u)=>{
        const signal=active&&u>.10;
        crown.position.y=2.071+(active?.016*Math.sin(Math.PI*e):0);
        crown.rotation.z=active?.245*Math.sin(e*Math.PI*2)*Math.sin(e*Math.PI)+.129*e:0;
        cap.rotation.x=signal?-.864*e:0;
        capCrust.material=baseCrust.material=signal?altered:original;
        butterCream.scale.y=signal?.80:1;
        film.visible=signal;
        glint.visible=signal;
        glint.material.color.set(0x60e8a0).multiplyScalar(signal?.37+.25*e:0);
      });
      K.tick((dt,t)=>{
        if(glint.visible){
          const y=2.101+Math.sin(t*4.8)*.016;
          glint.position.y=y;
          glint.scale.setScalar(.54+Math.sin(t*5)*.075);
        }
      });
      [[7.4,-6.6],[8.4,-6.6],[9.4,-6.6],[10.4,-6.6],[11.4,-6.6],[12.4,-6.6]]
        .forEach(([x,z])=>K.slot(x,z,x,-7.6,'bar'));
      K.plight(10.2,2.4,-6.2,0xffd2ba,1.48,8);
      K.halo(10.4,2.335,-9.68,1.17,0xffbeae,.21);
    }

    // Claraboia com poço de luz, folhas de vidro e braços telescópicos.
    {
      const cx=7.2,cz=1.2;
      const roof=cityPart('Claraboia de ferro e vidro');
      roof.position.set(cx,0,cz);
      const paint=K.mat(0x534956,{roughness:.49,metalness:.52,emissive:0x4f3f54,emissiveIntensity:.35});
      const seal=K.mat(0x302c39,{roughness:.89,emissive:0x413545,emissiveIntensity:.28});
      const lead=K.mat(0x857583,{roughness:.43,metalness:.58,emissive:0x67586a,emissiveIntensity:.4});
      const brassPin=K.mat(0xc19569,{roughness:.42,metalness:.59,emissive:0xa07a52,emissiveIntensity:.39});
      const lining=K.mat(0x594b58,{roughness:.84,emissive:0x4f3a51,emissiveIntensity:.38});
      const adobe=K.vcol({roughness:.89,emissive:0x806875,emissiveIntensity:.35});
      const well=cityPart('Poço de luz cercado por pedra',0,0,0,roof);
      const blocks=[],stoneTones=[0xb1a093,0xa99a93,0xbaaba4,0xa1908f];
      for(const s of [-1,1]){
        cityBox(well,2.554,.391,.170,0,.197,s*.932,lining,.024);
        cityBox(well,.173,.393,1.831,s*1.211,.197,0,lining,.022);
        for(let i=0;i<6;i++){
          for(let j=0;j<2;j++){
            const x=(i-2.5)*.424;
            blocks.push(cityTrim(.414,.173,.032,x,.109+j*.182,s*1.018,stoneTones[(i+j)%4],.012));
          }
        }
        for(let i=0;i<5;i++){
          for(let j=0;j<2;j++){
            blocks.push(cityTrim(.032,.173,.370,s*1.302,.109+j*.182,(i-2)*.382,
              stoneTones[(i+j+1)%4],.012));
          }
        }
        cityBox(well,2.742,.064,.220,0,.411,s*.932,stoneD,.017).name='Capeamento longitudinal da base';
        cityBox(well,.219,.062,1.681,s*1.218,.413,0,stoneD,.015);
      }
      cityMesh(well,'Duas fiadas de cantaria com juntas',blocks,adobe);
      cityBox(well,2.250,.027,1.660,0,.024,0,stageBlack,.013).name='Fundo do poço de luz';
      const glowMesh=K.mat(0xc29d7f,{roughness:.91,emissive:0xd28762,emissiveIntensity:.13});
      cityBox(well,1.638,.014,1.194,0,.046,.064,glowMesh,.013).name='Superfície interna iluminada';
      const darkDiffuser=K.mat(0x746065,{roughness:.66,emissive:0x624652,emissiveIntensity:.22});
      const warmDiffuser=K.mat(0xeac08b,{roughness:.61,emissive:0xe29451,emissiveIntensity:1.12});
      const lightBars=[];
      for(const side of [-1,1]){
        cityBox(well,.607,.091,.071,side*.638,.200,-.741,lining,.016);
        const lamp=cityBox(well,.498,.046,.018,side*.638,.202,-.694,darkDiffuser,.009);
        lamp.name='Vidro difusor do poço de luz';dyn(lamp);lightBars.push(lamp);
      }

      const rise=.664,run=.962,slope=Math.atan2(rise,run),span=Math.hypot(rise,run),ridge=1.107;
      const axis=new T.Vector3(1,0,0);
      const glass=K.mat(0x99acc9,{transparent:true,opacity:.37,depthWrite:false,side:T.DoubleSide,
        roughness:.17,metalness:.19,emissive:0x70708b,emissiveIntensity:.31});
      const bevelGlass=K.mat(0xb7bbcf,{transparent:true,opacity:.46,depthWrite:false,side:T.DoubleSide,
        roughness:.24,metalness:.16,emissive:0x74728b,emissiveIntensity:.38});
      const sash=cityPart('Folha móvel da claraboia sobre a dobradiça',0,ridge,0,roof);
      dyn(sash);
      const fixed=cityPart('Água traseira fixa',0,ridge,0,roof);
      const frames=[];
      for(const [sign,root] of [[1,sash],[-1,fixed]]){
        const frame=cityPart(sign===1?'Caixilho dianteiro com guarnições':'Caixilho traseiro com guarnições',0,0,0,root);
        frame.rotation.x=sign*slope;
        frames.push(frame);
        const ridgeBeam=cityBox(frame,2.468,.044,.062,0,-.002,sign*.030,paint,.008);
        ridgeBeam.name='Travessa alinhada à cumeeira';
        cityBox(frame,2.471,.051,.076,0,-.001,sign*(span-.022),paint,.010).name='Travessa ao longo da borda';
        cityBox(frame,2.462,.018,.047,0,-.031,sign*(span-.039),seal,.007).name='Junta compressível da folha';
        const rails=[],rims=[];
        for(let i=0;i<=5;i++){
          const x=(i-2.5)*.480;
          rails.push(cityTrim(i===0||i===5?.066:.036,.047,span-.051,x,0,sign*span*.50,0x766476,.007));
          rims.push(cityTrim(i===0||i===5?.039:.020,.012,span-.068,x,.025,sign*span*.50,0xa18a9d,.004));
          if(i===5)continue;
          const center=x+.24;
          const pane=cityBox(frame,.447,.010,span-.117,center,-.004,sign*(span*.50+.010),glass,.004);
          pane.name='Vidro com espessura '+(i+1);
          const glimmer=new T.PlaneGeometry(.015,span-.204).rotateX(-Math.PI*.5);
          K.add(glimmer,bevelGlass,center-.214,.004,sign*span*.51,{parent:frame,cast:false})
            .name='Reflexo na borda polida do vidro';
        }
        cityMesh(frame,'Montantes soldados do caixilho',rails,K.vcol({roughness:.49,metalness:.50,
          emissive:0x69596e,emissiveIntensity:.41}));
        cityMesh(frame,'Perfis de vedação sobre o vidro',rims,K.vcol({roughness:.65,metalness:.29,
          emissive:0x695164,emissiveIntensity:.40}));
        if(sign===1){
          const y=.019,z=span-.126;
          K.add(cord([[-.088,y,z],[ -.074,y+.042,z],[0,y+.050,z],[.074,y+.041,z],[.088,y,z]],.010,18,7),
            brassPin,0,0,0,{parent:frame,cast:false}).name='Puxador da folha de vidro';
          for(const x of [-.089,.089])cityBox(frame,.041,.022,.038,x,y,z,lead,.007);
        }
      }

      const pipe=cityPart('Dobradiça da cumeeira com eixo contínuo',0,ridge,0,roof);
      K.cyl(.023,.024,2.590,lead,0,.003,-.006,{parent:pipe,rz:Math.PI*.5,cast:false},15)
        .name='Eixo contínuo de aço';
      for(const x of [-1.105,-.55,0,.55,1.105]){
        K.cyl(.036,.036,.108,brassPin,x,.003,-.006,{parent:pipe,rz:Math.PI*.5,cast:false},13)
          .name='Luva da dobradiça';
        cityBox(pipe,.083,.031,.104,x,-.029,-.066,paint,.007);
      }
      for(const x of [-1.276,1.276]){
        K.sphere(.029,lead,x,.003,-.006,{parent:pipe,cast:false},9,7);
      }

      const mechanical=cityPart('Dois braços telescópicos da claraboia',0,0,0,roof);
      dyn(mechanical);
      const up=new T.Vector3(0,1,0),ends=[];
      for(const side of [-1,1]){
        const x=side*1.008;
        const anchor=new T.Vector3(x,.423,.753);
        const child=cityPart(side===1?'Braço dianteiro direito':'Braço dianteiro esquerdo',0,0,0,mechanical);
        cityBox(mechanical,.102,.064,.099,x,.402,.752,lead,.012).name='Sapata fixa do braço';
        const make=(name,r,mat)=>{
          const tube=K.cyl(r,r,1,mat,0,0,0,{parent:child,cast:false},12);
          tube.name=name;return tube;
        };
        const outside=make('Camisa do braço telescópico',.018,paint);
        const shaft=make('Haste telescópica polida',.01051,brassPin);
        const baseJoint=K.cyl(.028,.028,.035,lead,0,0,0,{parent:child,rz:Math.PI*.5,cast:false},10);
        const movingJoint=K.cyl(.026,.026,.035,lead,0,0,0,{parent:child,rz:Math.PI*.5,cast:false},10);
        const attach=cityBox(frames[0],.088,.034,.071,x,-.032,.849,paint,.008);
        attach.name='Sapata móvel do braço';
        ends.push({x,anchor,outside,shaft,baseJoint,movingJoint});
      }
      const delta=new T.Vector3(),study=new T.Vector3(),targetPoint=new T.Vector3();
      const brace=(mesh,from,to)=>{
        delta.copy(to).sub(from);
        mesh.position.copy(from).lerp(to,.5);
        mesh.scale.y=delta.length();
        mesh.quaternion.setFromUnitVectors(up,delta.normalize());
      };
      const light=K.plight(cx,.48,cz+.49,0xffa75b,0,4.3);
      const spill=K.pool(cx,cz+1.22,1.4,0xfeb66e,0,.028);
      spill.name='Faixa de luz quente à frente da claraboia';
      spill.scale.set(2.50,1,2.18);
      const glow=K.halo(cx,.64,cz+.55,.92,0xfeba76,0);
      glow.name='Brilho do poço aberto';
      stageCue('claraboia',1.5,(active,e)=>{
        const angle=active?-.969*e:0;
        sash.quaternion.setFromAxisAngle(axis,angle);
        for(const {x,anchor,outside,shaft,baseJoint,movingJoint} of ends){
          const follow=targetPoint.set(x,-.032,.849).applyAxisAngle(axis,slope+angle);
          follow.y+=ridge;
          study.copy(anchor).lerp(follow,.625);
          brace(outside,anchor,study);
          study.copy(anchor).lerp(follow,.542);
          brace(shaft,study,follow);
          movingJoint.position.copy(follow);baseJoint.position.copy(anchor);
        }
        light.intensity=1.34*e;
        glow.visible=e>.01;
        glow.material.color.set(0xffc194).multiplyScalar(e*.49);
        spill.material.color.set(0xfeb66e).multiplyScalar(e*.64);
        glowMesh.emissiveIntensity=.13+.54*e;
        for(const glass of lightBars)glass.material=e>.16?warmDiffuser:darkDiffuser;
      });
      K.col(cx-1.35,cz-1.05,cx+1.35,cz+1.05);
      for(const [x,z] of [[5.4,.2],[5.4,2.3],[9,.2],[9,2.3]])K.slot(x,z,cx,cz,'talk');
    }

    const terraceContacts=[];
    let contactSource;

    // Parede de fotos Lumière, tela tensionada e iluminação de retrato.
    {
      const wall=cityPart('Parede de fotos Lumière',14.05,0,3.0);
      wall.rotation.y=-Math.PI/2;
      const frame=cityPart('Caixilho desmontável do painel de fotos',0,0,0,wall);
      const blackened=K.mat(0x272532,{roughness:.46,metalness:.61,emissive:0x252532,emissiveIntensity:.28});
      const banner=K.canvasTex(1024,512,(g,w,h)=>{
        g.fillStyle='#e8ddd0';g.fillRect(0,0,w,h);
        const weave=K.rng(41981);
        for(let i=0;i<4800;i++){
          const light=i%3===0;
          g.fillStyle=light?'rgba(255,253,240,.13)':'rgba(87,58,63,.043)';
          g.fillRect(weave()*w,weave()*h,3,1);
        }
        for(const inset of [14,23]){
          g.strokeStyle=inset===14?'#8c603b':'#c4a373';g.lineWidth=inset===14?2.6:1.4;
          g.strokeRect(inset,inset,w-2*inset,h-2*inset);
        }
        g.textAlign='center';g.textBaseline='middle';
        for(let row=0;row<5;row++)for(let col=0;col<7;col++){
          const x=89+col*141,y=64+row*96;
          if((row+col)%2){
            g.font='bold 26px Georgia';g.fillStyle='#352b34';g.fillText('LUMIÈRE',x,y-2);
            g.font='10px Georgia';g.fillStyle='#775442';g.fillText('P A R I S',x,y+23);
          }else{
            g.strokeStyle='#a77545';g.lineWidth=2.1;g.beginPath();g.arc(x,y,22,0,2*Math.PI);g.stroke();
            g.font='italic 37px Georgia';g.fillStyle='#94633f';g.fillText('L',x,y+3);
            for(const dx of [-35,35]){
              g.beginPath();g.moveTo(x+dx-6,y);g.lineTo(x+dx+6,y);g.stroke();
            }
          }
        }
      });
      const canvas=K.texMat(banner,{roughness:.91,emissive:0xa98269,emissiveIntensity:.16});
      const textile=new T.PlaneGeometry(4.74,2.382,38,16);
      const vertices=textile.attributes.position;
      for(let i=0;i<vertices.count;i++){
        const x=vertices.getX(i),y=vertices.getY(i);
        const edge=Math.max(Math.abs(x)/2.37,Math.abs(y)/1.191);
        vertices.setZ(i,.022*(1-edge)*Math.sin(x*6.7+y*2.3)+.007*Math.pow(edge,3)*Math.cos(x*3.5-y*4.2));
      }
      textile.computeVertexNormals();
      K.add(textile,canvas,0,1.322,.168,{parent:wall,cast:false}).name='Tela Lumière com trama e tensão nas bordas';
      cityBox(frame,4.87,2.48,.094,0,1.322,.084,stageBlack,.024);
      terraceContacts.push([14.05,.014,3,0,[.63,1,5.18]]);
      for(const y of [.122,2.524]){
        cityBox(frame,4.997,.10,.214,0,y,.046,blackened,.024);
        cityBox(frame,4.843,.025,.029,0,y+(y<1?.048:-.048),.161,stageBrass,.005);
      }
      for(const side of [-1,1]){
        const x=side*2.443;
        cityBox(frame,.098,2.466,.218,x,1.322,.046,blackened,.027);
        cityBox(frame,.024,2.424,.037,x-side*.043,1.322,.160,stageBrass,.006);
        cityBox(frame,.412,.049,.609,x-side*.060,.025,-.049,blackened,.019);
        K.add(cityBeam([x,.135,-.228],[x,.657,.036],.038,.035),stageFittings,0,0,0,{parent:frame,cast:false});
        for(const y of [.176,.635,1.286,1.938,2.460]){
          K.cyl(.019,.019,.016,stageBrass,x,y,.170,{parent:frame,rx:Math.PI/2,cast:false},9);
          K.cyl(.010,.010,.012,blackened,x,y,.180,{parent:frame,rx:Math.PI/2,cast:false},7);
        }
      }
      K.col(13.8,.4,14.5,5.6);
      const carpet=cityPart('Passadeira carmim da parede de fotos',13.1,0,3.0);
      const runner=K.canvasTex(128,384,(g,w,h)=>{
        g.fillStyle='#7e172e';g.fillRect(0,0,w,h);
        for(let y=0;y<h;y+=3){
          g.fillStyle=y%6?'rgba(20,3,13,.13)':'rgba(255,183,153,.085)';g.fillRect(0,y,w,1);
        }
        for(const x of [6,w-7]){
          g.fillStyle='#b07459';g.fillRect(x,4,1.5,h-8);
        }
      });
      cityBox(carpet,1.60,.013,5.20,0,.012,0,velvetR,.005);
      K.add(new T.PlaneGeometry(1.576,5.176).rotateX(-Math.PI/2),K.texMat(runner,{roughness:1}),
        0,.023,0,{parent:carpet,cast:false}).name='Trama com filete dourado da passadeira';
      const postProfile=new T.LatheGeometry([[0,0],[.117,0],[.137,.009],[.139,.024],[.125,.043],[.114,.052],
        [.075,.054],[.064,.066],[.040,.082],[.027,.107],[.021,.156],[.019,.81],[.027,.843],
        [.035,.859],[.036,.900],[.028,.921],[.024,.946],[0,.946]].map(p=>new T.Vector2(...p)),16);
      const post=(x,z,side)=>{
        const g=cityPart('Balizador de latão da passadeira',x,0,z);
        K.add(postProfile,stageBrass,0,0,0,{parent:g,cast:false});
        K.sphere(.041,stageBrass,0,.951,0,{parent:g,cast:false},12,8);
        K.add(new T.TorusGeometry(.030,.006,6,14),stageFittings,.042,.875,0,{parent:g,cast:false});
        K.add(cord([[.045,.875,0],[.37,.750,0],[.99,.743,0],[1.627,.865,0]],.025,24,9),
          velvetR,0,0,0,{parent:g,cast:false}).name='Corda de veludo do limite lateral';
        for(const p of [[.088,.858],[1.591,.855]])K.cyl(.027,.024,.066,stageBrass,p[0],p[1],0,
          {parent:g,rz:Math.PI/2+side*.12,cast:false},10);
        K.colR(x,z,.12);
      };
      post(12.3,.6,-1);post(12.3,5.4,1);
      const portrait=cityPart('Iluminador circular e tripé de retrato',12,0,6.2);
      portrait.rotation.y=.64;
      contactSource=K.blob(0,0,.64,.64,.47,portrait);
      contactSource.name='Sombra de contato do tripé';
      const hardware={parent:portrait,cast:false};
      const tripod=[];
      for(let i=0;i<3;i++){
        const a=.43+i*Math.PI*2/3,x=Math.cos(a),z=Math.sin(a);
        tripod.push([cityBeam([x*.052,.402,z*.052],[x*.236,.040,z*.236],.036,.030),0x3b3945],
          [cityBeam([x*.025,.223,z*.025],[x*.180,.139,z*.180],.016,.017),0x605967]);
        const foot=cityBox(portrait,.076,.031,.046,x*.225,.020,z*.225,stageBlack,.013);
        foot.rotation.y=-a;
      }
      cityMesh(portrait,'Três pernas e travessas do tripé de retrato',tripod,graphite);
      K.cyl(.029,.034,1.02,blackened,0,.543,0,hardware,12);
      K.cyl(.020,.020,.579,stageFittings,0,1.285,0,hardware,12);
      for(const y of [.402,.990,1.035,1.548])K.cyl(.040,.038,.049,blackened,0,y,0,hardware,12);
      cityBox(portrait,.194,.045,.088,0,1.423,.027,stageBlack,.012);
      for(const x of [-.072,.072])cityBox(portrait,.037,.120,.057,x,1.476,.034,blackened,.012);
      K.cyl(.035,.027,.057,stageBrass,.083,1.424,.007,{...hardware,rz:Math.PI/2},13);
      K.add(new T.TorusGeometry(.253,.038,9,48),blackened,0,1.677,-.018,hardware).name='Carcaça do anel luminoso';
      K.add(new T.TorusGeometry(.252,.022,8,48),K.glow(0xffece2,1.7),0,1.677,.020,hardware)
        .name='Difusor circular de retrato';
      K.cyl(.013,.015,.122,stageFittings,0,1.568,.012,hardware,10);
      const phone=cityPart('Telefone fixado para retratos',0,1.658,.018,portrait);
      cityBox(phone,.101,.190,.019,0,0,0,stageFittings,.008);
      cityBox(phone,.094,.181,.009,0,0,.012,stageBlack,.008);
      cityBox(phone,.088,.165,.002,0,-.005,.018,K.glow(0x536786,.35),.001);
      for(const x of [-.063,.063])cityBox(phone,.033,.056,.039,x,-.025,.001,blackened,.009);
      K.add(cord([[.002,1.568,-.014],[.090,1.458,-.059],[.028,1.182,-.046],
        [.018,.865,-.062],[.042,.358,-.045],[.094,.085,-.015],[.155,.043,-.087]],.004,29,5),
        stageBlack,0,0,0,hardware).name='Cabo de alimentação preso ao tripé';
      K.colR(12,6.2,.2);
      [[12.9,1.5],[12.9,3.0],[12.9,4.5]].forEach(([x,z])=>K.slot(x,z,x-1,z,'selfie'));
    }

    // Lounge, estofados com vivo e mesa baixa de cantaria.
    {
      const lounge=cityPart('Lounge de veludo e mesa baixa',8,0,7.2);
      const weave=K.canvasTex(128,128,(g,w,h)=>{
        g.fillStyle='#8080ff';g.fillRect(0,0,w,h);
        const fibre=K.rng(85267);
        for(let i=0;i<2400;i++){
          const shade=104+Math.floor(fibre()*48);
          g.fillStyle=`rgb(${shade},${270-shade},254)`;
          g.fillRect(fibre()*w,fibre()*h,1+fibre()*2,1);
        }
      },[3,3]);
      weave.encoding=T.LinearEncoding;
      const cloth=color=>K.mat(color,{roughness:.91,emissive:color,emissiveIntensity:.17,normalMap:weave,
        normalScale:new T.Vector2(.38,.38)});
      const garnet=cloth(0x6f1634),plum=cloth(0x28243a),carmine=cloth(0xa54357),violet=cloth(0x594c6b);
      const honey=cloth(0xb68753),pearl=cloth(0xc89ca1);
      const walnut=K.mat(0x442d2b,{roughness:.56,emissive:0x462b2e,emissiveIntensity:.25});
      const roundPiping=(w,h,r,radius,axis)=>{
        const points=[];
        for(let corner=0;corner<4;corner++){
          const start=corner*Math.PI/2;
          const x=(corner===0||corner===3?1:-1)*(w*.5-r);
          const y=(corner<2?1:-1)*(h*.5-r);
          for(let step=0;step<=4;step++){
            const angle=start+step*Math.PI/8;
            const a=x+Math.cos(angle)*r,b=y+Math.sin(angle)*r;
            points.push(axis==='xz'?new T.Vector3(a,0,b):new T.Vector3(a,b,0));
          }
        }
        return new T.TubeGeometry(new T.CatmullRomCurve3(points,true,'centripetal'),42,radius,6,true);
      };
      const bunFoot=new T.LatheGeometry([[0,0],[.039,0],[.047,.008],[.047,.028],
        [.039,.039],[.033,.047],[.032,.104],[.045,.119],[0,.119]].map(p=>new T.Vector2(...p)),14);
      const sofa=(name,z,angle,body,edge,small)=>{
        const g=cityPart(name,0,0,z,lounge);
        g.rotation.y=angle;
        const purled={parent:g,cast:false};
        const soft=(w,h,d,r,x,y,z,m,opts={})=>K.add(K.rbox(w,h,d,r),m,x,y,z,{...purled,...opts});
        const seats=cityPart('Três almofadas de assento com vivo',0,0,0,g);
        const backs=cityPart('Encosto com seis gomos de veludo',0,0,-.293,g);
        for(const x of [-1.002,1.002])for(const z of [-.282,.282]){
          const base=z>0?.022:0;
          const foot=K.add(bunFoot,stageBrass,x,base,z,purled);
          foot.name='Pé torneado que apoia o sofá';
          foot.scale.y=(.119-base)/.119;
          K.cyl(.044,.046,.012,stageBlack,x,base+.010,z,purled,13);
        }
        cityBox(g,2.287,.059,.717,0,.148,0,walnut,.019);
        soft(2.24,.154,.714,.056,0,.247,0,body).name='Estrutura revestida do sofá';
        cityBox(g,2.258,.019,.021,0,.164,.376,stageBrass,.006);
        cityBox(g,2.224,.015,.043,0,.236,-.348,walnut,.005);
        for(const x of [-1.082,1.082]){
          const arm=cityPart('Braço estofado com debrum',x,.407,.009,g);
          soft(.150,.321,.711,.052,0,0,0,body,{parent:arm});
          K.add(roundPiping(.141,.662,.055,.006,'xz'),edge,0,.090,0,{parent:arm,cast:false});
          K.add(roundPiping(.133,.259,.037,.006,'xy'),edge,0,0,.360,{parent:arm,cast:false});
          K.cyl(.012,.012,.007,stageBrass,0,-.034,.363,{parent:arm,rx:Math.PI/2,cast:false},8);
        }
        soft(2.178,.494,.170,.074,0,.552,0,body,{parent:backs,rx:-.090});
        for(let i=0;i<6;i++){
          const x=(i-2.5)*.342;
          soft(.311,.399,.114,.067,x,.572,.094,body,{parent:backs,rx:-.090});
          K.add(roundPiping(.291,.371,.047,.0049,'xy'),edge,x,.572,.153,
            {parent:backs,rx:-.090,cast:false});
        }
        for(let i=0;i<3;i++){
          const x=(i-1)*.636;
          soft(.595,.092,.563,.029,x,.372,.079,body,{parent:seats});
          K.add(roundPiping(.606,.565,.064,.006,'xz'),edge,x,.370,.079,{parent:seats,cast:false});
          const pillow=cityPart('Almofada decorativa com vivo',x,.532,-.168,g);
          pillow.rotation.set(-.235,0,i===1?-.081:i===0?.175:-.175);
          soft(.320,.295,.131,.054,0,0,0,i===1?edge:small,{parent:pillow});
          K.add(roundPiping(.334,.306,.057,.0057,'xy'),i===1?body:edge,0,0,.016,{parent:pillow,cast:false});
          for(const dx of [-.105,.105]){
            const thread=new T.TorusGeometry(.009,.0019,4,8);
            K.add(thread,i===1?body:edge,dx,0,.066,{parent:pillow,cast:false});
          }
        }
      };
      sofa('Sofá carmim com encosto em gomos',1.4,Math.PI,garnet,carmine,honey);
      K.col(6.8,8.2,9.2,9.05);
      [7.4,8.6].forEach(x=>K.slot(x,8.55,x,7,'sit'));
      sofa('Sofá ameixa com encosto em gomos',-1.4,0,plum,violet,pearl);
      K.col(6.8,5.4,9.2,6.25);
      [7.4,8.6].forEach(x=>K.slot(x,5.85,x,7,'sit'));
      const rug=K.canvasTex(384,384,(g,w,h)=>{
        g.fillStyle='#55434b';g.fillRect(0,0,w,h);
        const thread=K.rng(16871);
        for(let i=0;i<3800;i++){
          g.fillStyle=i%3?'rgba(20,13,22,.07)':'rgba(231,185,150,.09)';
          g.fillRect(thread()*w,thread()*h,3,1);
        }
        for(const inset of [13,19,30]){
          g.strokeStyle=inset===19?'#9c6c62':'#75545a';g.lineWidth=inset===30?1:2;
          g.strokeRect(inset,inset,w-inset*2,h-inset*2);
        }
        for(const y of [42,h-42])for(let x=44;x<w-35;x+=25){
          g.strokeStyle='#ad7b6b';g.lineWidth=1;
          g.beginPath();g.moveTo(x-6,y);g.lineTo(x,y-5);g.lineTo(x+6,y);g.lineTo(x,y+5);g.closePath();g.stroke();
        }
      });
      cityBox(lounge,2.41,.010,2.67,0,.012,0,plum,.004);
      K.add(new T.PlaneGeometry(2.388,2.644).rotateX(-Math.PI/2),K.texMat(rug,{roughness:1}),
        0,.022,0,{parent:lounge,cast:false}).name='Tapete tramado do lounge';

      for(const z of [5.8,8.6])terraceContacts.push([8,.024,z,0,[2.56,1,1.18]]);
      terraceContacts.push([8,.024,7.2,0,[.84,1,.82]]);
      const table=cityPart('Mesa baixa de mármore e latão',0,0,0,lounge);
      const marbleMap=K.canvasTex(256,256,(g,w,h)=>{
        g.fillStyle='#d2bfc2';g.fillRect(0,0,w,h);
        const rng=K.rng(19016);
        for(let j=0;j<41;j++){
          const y=rng()*h,d=rng()*54;
          g.strokeStyle=j%4?'rgba(113,77,96,.095)':'rgba(251,237,234,.45)';
          g.lineWidth=j%4?.5+rng()*3:2+rng()*8;
          g.beginPath();g.moveTo(-5,y);g.bezierCurveTo(78,y-d,157,y+35,w+5,y-d);g.stroke();
        }
      });
      const marble=K.texMat(marbleMap,{roughness:.36,emissive:0x8e7982,emissiveIntensity:.21});
      const profile=(points,segments=32)=>new T.LatheGeometry(points.map(p=>new T.Vector2(...p)),segments);
      const under={parent:table,cast:false};
      K.add(profile([[0,0],[.243,0],[.263,.012],[.265,.025],[.244,.047],[.188,.058],
        [.141,.077],[.113,.109],[.109,.208],[.112,.341],[.164,.382],[.220,.395],[0,.395]]),
        stageBrass,0,0,0,under).name='Pedestal torneado da mesa baixa';
      K.add(profile([[.421,.391],[.443,.394],[.450,.402],[.449,.421],[.440,.430],[.427,.430]]),
        stageBrass,0,0,0,under).name='Aro de latão do tampo';
      K.cyl(.434,.430,.026,marble,0,.417,0,under,40).name='Disco de mármore do tampo';
      for(let i=0;i<12;i++){
        const a=i*Math.PI/6;
        K.add(cityBeam([.108*Math.cos(a),.094,.108*Math.sin(a)],
          [.107*Math.cos(a),.349,.107*Math.sin(a)],.010,.013),stageFittings,0,0,0,under);
      }
      K.colR(8,7.2,.4);
      const candles=cityPart('Três velas acesas em copos de vidro',0,.430,0,table);
      const tinted=K.mat(0xd3a680,{transparent:true,opacity:.45,depthWrite:false,roughness:.28,side:T.DoubleSide});
      const wax=K.mat(0xd1a67f,{roughness:.74,emissive:0xa0673d,emissiveIntensity:.23});
      const amber=K.glow(0xf6ab57,1.05),heart=K.glow(0xffebc8,1.48);
      const lights=[];
      for(const [x,z,h] of [[-.229,-.095,.093],[-.065,-.118,.076],[-.133,.067,.113]]){
        const g=cityPart('Vela votiva com pavio e chama',x,0,z,candles);
        const o={parent:g,cast:false};
        K.add(profile([[0,.002],[.033,.002],[.039,.010],[.043,h],[.040,h+.003],[.036,h],
          [.032,.013],[0,.013]],18),tinted,0,0,0,o).name='Vidro vazado da vela votiva';
        K.cyl(.033,.033,h*.58,wax,0,.008+h*.29,0,o,17);
        K.cyl(.0016,.002,.020,stageBlack,0,h*.58+.015,0,o,6);
        const flame=cityPart('Chama protegida do vento',0,h*.58+.019,0,g);
        K.add(new T.SphereGeometry(1,9,7).scale(.010,.020,.010).translate(0,.013,0),
          amber,0,0,0,{parent:flame,cast:false});
        K.add(new T.SphereGeometry(1,7,5).scale(.004,.011,.005).translate(0,.006,0),
          heart,0,0,.004,{parent:flame,cast:false});
        dyn(flame);lights.push(flame);
      }
      K.tick((dt,t)=>lights.forEach((f,i)=>{
        f.scale.set(1+.08*Math.sin(t*5.9+i),1+.12*Math.sin(t*10.7+i*2),1);
        f.rotation.z=.11*Math.sin(t*7.2+i);
      }));
      const vase=cityPart('Vaso com lavanda seca da mesa',.224,.430,.092,table);
      const vaseGlass=K.mat(0x9bb0a2,{roughness:.29,metalness:.22,emissive:0x546c6a,emissiveIntensity:.28});
      const stalk=K.mat(0x71865b,{roughness:.91}),flower=K.mat(0x9370b5,{roughness:.90,
        emissive:0x463054,emissiveIntensity:.27});
      K.add(profile([[0,0],[.065,0],[.072,.010],[.077,.030],[.064,.089],[.041,.126],[.036,.147],
        [.042,.160],[.041,.169],[.033,.168],[.029,.147],[.035,.125],[.056,.074],[.062,.023],[0,.016]],18),
        vaseGlass,0,0,0,{parent:vase,cast:false}).name='Gargalo aberto do vaso';
      for(let i=0;i<7;i++){
        const a=i*2.399963,dx=Math.cos(a)*(.046+i*.004),dz=Math.sin(a)*(.043+i*.003);
        const tip=.24+i*.012;
        K.add(cord([[0,.084,0],[dx*.20,.151,dz*.15],[dx*.62,tip*.86,dz*.60],[dx,tip,dz]],.0026,12,5),
          stalk,0,0,0,{parent:vase,cast:false});
        for(let j=0;j<5;j++){
          const theta=j*2.1+i,x=dx+Math.cos(theta)*.008,z=dz+Math.sin(theta)*.008;
          K.add(new T.SphereGeometry(1,6,5).scale(.006,.011,.007),flower,x,tip+.004+j*.009,z,
            {parent:vase,cast:false,rz:.18*Math.cos(theta)});
        }
      }
      [[10.2,7.4],[10.6,6.2],[5.6,7.6],[5.2,6.4]].forEach(([x,z])=>K.slot(x,z,8,7.2,'talk'));
    }

    // Aquecedores radiantes de terraço com carcaças e refletores.
    {
      const heaters=cityPart('Quatro aquecedores radiantes de terraço');
      const steel=K.mat(0x918991,{roughness:.42,metalness:.71,emissive:0x5d5158,emissiveIntensity:.32});
      const charcoal=K.mat(0x33313c,{roughness:.64,metalness:.50});
      const inner=K.vcol({roughness:.55,metalness:.52,emissive:0x522e35,emissiveIntensity:.34});
      const warm=K.glow(0xf36d42,1.5),bright=K.glow(0xffca81,1.08);
      const flameSets=[];
      const lathe=(p,n)=>new T.LatheGeometry(p.map(q=>new T.Vector2(...q)),n);
      const cabinet=lathe([[0,0],[.215,0],[.248,.017],[.250,.041],[.231,.065],[.220,.092],
        [.211,.146],[.211,.552],[.203,.586],[.179,.612],[.090,.642],[.073,.656],[0,.656]],24);
      const umbrella=lathe([[.015,2.350],[.090,2.343],[.240,2.309],[.392,2.271],
        [.512,2.218],[.527,2.211],[.535,2.221],[.526,2.233],[.512,2.234],[.392,2.287],
        [.24,2.324],[.090,2.358],[.015,2.364]],40);
      for(const [i,[x,z]] of [[-6.2,2.4],[4.6,-1.8],[11.2,0],[-7.6,-1.6]].entries()){
        const g=cityPart('Aquecedor de terraço '+(i+1),x,0,z,heaters);
        const o={parent:g,cast:false};
        K.add(cabinet,charcoal,0,0,0,o).name='Gabinete arredondado sobre a base';
        K.cyl(.217,.218,.028,steel,0,.103,0,o,24);
        K.cyl(.038,.044,1.298,steel,0,1.291,0,o,14).name='Coluna metálica';
        for(const y of [.642,.853,1.924])K.cyl(.051,.051,.047,stageFittings,0,y,0,o,14);
        cityBox(g,.154,.304,.022,0,.348,.208,stageBlack,.011).name='Painel de serviço do aquecedor';
        cityBox(g,.111,.240,.014,0,.348,.220,charcoal,.013);
        K.cyl(.017,.016,.012,stageBrass,.031,.415,.230,{...o,rx:Math.PI/2},11);
        for(const xx of [-.044,.044])for(const yy of [.244,.451])K.cyl(.005,.005,.007,stageFittings,xx,yy,.229,
          {...o,rx:Math.PI/2},7);
        K.cyl(.126,.069,.095,steel,0,1.970,0,o,20);
        K.cyl(.133,.133,.034,steel,0,2.024,0,o,20);
        K.cyl(.135,.133,.037,steel,0,2.183,0,o,20);
        const screen=[],supports=[];
        for(let r=0;r<24;r++){
          const a=r*Math.PI/12;
          const x=Math.sin(a)*.127,z=Math.cos(a)*.127;
          screen.push([new T.BoxGeometry(.013,.149,.011).rotateY(a).translate(x,2.104,z),0x625563]);
          for(const y of [2.065,2.105,2.145]){
            const start=[x,y,z],end=[Math.sin(a+.262)*.127,y,Math.cos(a+.262)*.127];
            screen.push([cityBeam(start,end,.008,.008),0x544957]);
          }
        }
        cityMesh(g,'Grelha vazada em torno do emissor',screen,inner);
        K.add(umbrella,steel,0,0,0,o).name='Refletor duplo com borda rebatida';
        for(let j=0;j<6;j++){
          const a=j*Math.PI/3,s=Math.sin(a),c=Math.cos(a);
          supports.push([cityBeam([s*.051,2.192,c*.051],[s*.276,2.301,c*.276],.019,.021),0xb49b91]);
          K.cyl(.013,.013,.016,stageFittings,s*.31,2.311,c*.31,o,9);
        }
        cityMesh(g,'Costelas e suportes radiais do refletor',supports,inner);
        K.cyl(.046,.058,.053,stageBrass,0,2.374,0,o,14);
        const emitter=cityPart('Núcleo radiante visível pela grelha',0,2.054,0,g);
        K.cyl(.080,.086,.082,warm,0,.048,0,{parent:emitter,cast:false},14);
        for(let j=0;j<9;j++){
          const a=j*Math.PI*2/9;
          K.add(new T.SphereGeometry(1,7,5).scale(.022,.065,.019).translate(
            Math.sin(a)*.072,.058+Math.sin(2*a)*.009,Math.cos(a)*.072),bright,0,0,0,{parent:emitter,cast:false});
        }
        dyn(emitter);flameSets.push(emitter);
        terraceContacts.push([x,.014,z,0,[.67,1,.67]]);
        K.pool(x,z,1.4,0xff8040,.25);
        K.colR(x,z,.3);
      }
      K.tick((dt,t)=>flameSets.forEach((emitter,i)=>{
        emitter.scale.y=.94+Math.sin(t*6.2+i)*.055+Math.sin(t*10.4+i*4)*.024;
      }));
    }

    // Floreiras abertas de pedra, folhagem lanceolada e espigas de lavanda.
    {
      const garden=cityPart('Cinco floreiras de lavanda');
      const terracotta=K.mat(0x827375,{roughness:.89,emissive:0x60535b,emissiveIntensity:.17});
      const soil=K.mat(0x453632,{roughness:.98});
      const stoneFace=K.vcol({roughness:.78,emissive:0x6d6262,emissiveIntensity:.26});
      const foliage=K.vcol({roughness:.93,emissive:0x455543,emissiveIntensity:.30,side:T.DoubleSide});
      const blooms=K.vcol({roughness:.83,emissive:0x66468b,emissiveIntensity:.39,side:T.DoubleSide});
      const leaf=(width,length)=>{
        const shape=new T.BufferGeometry();
        shape.setAttribute('position',new T.Float32BufferAttribute([
          0,0,0,-width*.50,length*.46,.004,0,length*.44,.011,width*.50,length*.46,.004,0,length,-.009
        ],3));
        shape.setIndex([0,2,1,0,3,2,1,2,4,2,3,4]);shape.computeVertexNormals();
        return shape;
      };
      const plants=Array.from({length:3},()=>[]);
      const leafColours=[0x607660,0x798a6f,0x8a9a7c,0x58705d];
      const flowerColours=[0x60458e,0x8565ad,0x9f82c3,0xb498ce,0x7255a2];
      const plantTemplates=plants.map((_,kind)=>{
        const leaves=[[new T.CylinderGeometry(.0028,.0041,.433,5,1,true).translate(0,.2165,0),0x7d8b67]];
        for(let n=0;n<13;n++){
          const y=.044+n*.014;
          const a=n*2.39996+kind*.85;
          const front=.010+n*.001;
          const branch=leaf(.018-n*.00065,.107-n*.0031)
            .rotateX(1.19).rotateY(a).translate(Math.sin(a)*front*.23,y,Math.cos(a)*front*.23);
          leaves.push([branch,leafColours[(n+kind)%4]]);
        }
        const flowers=[];
        for(let row=0;row<5;row++){
          const y=.298+row*.028,spread=.019-row*.0021;
          for(let j=0;j<4;j++){
            const a=j*Math.PI*.5+row*.39+kind*.29;
            const x=Math.sin(a)*spread,z=Math.cos(a)*spread;
            const bud=row<3?new T.OctahedronGeometry(1,0):new T.IcosahedronGeometry(1,0);
            flowers.push([bud.scale(.0085,.0125,.0088).translate(x,y,z),
              flowerColours[(row+j+kind)%5]]);
            flowers.push([leaf(.015,.026).rotateX(1.03).rotateY(a).translate(x,y+.004,z),
              flowerColours[(row+j+kind+2)%5]]);
          }
        }
        return [K.juntar(leaves),K.juntar(flowers)];
      });
      const planter=(x0,x1,z0,z1,index)=>{
        const cx=(x0+x1)*.5,cz=(z0+z1)*.5,w=x1-x0,d=z1-z0;
        const g=cityPart('Floreira aberta de pedra '+(index+1),cx,0,cz,garden);
        const masonry=[];
        cityBox(g,w-.045,.091,d-.027,0,.050,0,terracotta,.015).name='Soco e fundo drenante da floreira';
        for(const side of [-1,1]){
          masonry.push(cityTrim(w,.293,.048,0,.234,side*(d*.5-.029),masonryColor(index),.011),
            cityTrim(w,.052,.061,0,.408,side*(d*.5-.029),masonryColor(index+2),.013),
            cityTrim(.050,.293,d-.087,side*(w*.5-.031),.234,0,masonryColor(index+1),.011),
            cityTrim(.059,.052,d-.097,side*(w*.5-.029),.408,0,masonryColor(index+3),.011));
        }
        const flutes=Math.round(w/.119);
        for(let i=0;i<flutes;i++){
          const x=((i+.5)/flutes-.5)*(w-.124);
          for(const side of [-1,1])masonry.push(cityTrim(.043,.235,.019,x,.222,side*(d*.5-.010),
            masonryColor(index+i),.008));
        }
        cityMesh(g,'Paredes, caneluras e borda de pedra',masonry,stoneFace);
        terraceContacts.push([cx,.014,cz,0,[w+.33,1,d+.32]]);
        const bed=new T.PlaneGeometry(w-.106,d-.109,Math.ceil(w*10),8).rotateX(-Math.PI/2);
        const pos=bed.attributes.position;
        for(let i=0;i<pos.count;i++)pos.setY(i,.006*Math.cos(pos.getX(i)*29)*Math.sin(pos.getZ(i)*34));
        bed.computeVertexNormals();
        K.add(bed,soil,0,.369,0,{parent:g,cast:false}).name='Terra rebaixada dentro da floreira';
        const n=Math.round(w*d*60);
        for(let i=0;i<n;i++){
          const x=x0+.08+R()*(w-.16),z=z0+.08+R()*(d-.16),height=.25+R()*.2;
          const angleX=(R()-.5)*.3,angleZ=(R()-.5)*.3,seedX=R(),seedZ=R(),size=.8+R()*.4;
          const type=i%3;
          plants[type].push([x,.365,z,(seedX+seedZ)*Math.PI,[size,height/.365,size],angleX,angleZ]);
        }
        K.col(x0,z0,x1,z1);
      };
      [[-8.6,-4.4,9.2,9.75],[4.0,6.2,9.2,9.75],[12.0,14.4,9.2,9.75],
        [14.0,14.5,-3.4,-1.0],[-14.5,-14.0,5.0,7.2]].forEach(([a,b,c,d],i)=>planter(a,b,c,d,i));
      for(const [i,[leaves,flowers]] of plantTemplates.entries()){
        K.inst(leaves,foliage,plants[i],{parent:garden,cast:false}).name='Hastes e folhas de lavanda '+(i+1);
        K.inst(flowers,blooms,plants[i],{parent:garden,cast:false}).name='Espigas com flores de lavanda '+(i+1);
      }
    }

    // Lenço de seda amarrado à barra do gradil.
    {
      const silk=cityPart('Lenço carmim amarrado ao gradil',11,1.122,10);
      silk.visible=false;dyn(silk);
      const brocade=K.canvasTex(256,768,(g,w,h)=>{
        g.fillStyle='#a51435';g.fillRect(0,0,w,h);
        const grain=K.rng(60329);
        for(let i=0;i<5600;i++){
          g.fillStyle=i%3?'rgba(44,7,47,.13)':'rgba(248,124,148,.22)';
          g.fillRect(grain()*w,grain()*h,1,2+grain()*4);
        }
        const frame=(inset,color,line)=>{
          g.strokeStyle=color;g.lineWidth=line;
          g.strokeRect(inset,inset,w-inset*2,h-inset*2);
        };
        frame(4,'#5e0e32',5);frame(12,'#dc9865',4);frame(20,'#c65e65',2);
        for(let y=58;y<h-39;y+=75)for(const x of [84,172]){
          const row=y+(x===84?0:23);
          g.strokeStyle='#d06968';g.lineWidth=2;g.beginPath();
          g.moveTo(x,row-23);g.quadraticCurveTo(x+8,row-7,x+22,row);
          g.quadraticCurveTo(x+8,row+7,x,row+23);g.quadraticCurveTo(x-8,row+7,x-22,row);
          g.quadraticCurveTo(x-8,row-7,x,row-23);g.stroke();
          g.fillStyle='#e0a36e';g.beginPath();g.ellipse(x,row,2.7,5,0,0,2*Math.PI);g.fill();
        }
      });
      const cloth=K.texMat(brocade,{color:0xffffff,roughness:.48,metalness:.12,
        emissive:0x981d3c,emissiveIntensity:.50,side:T.DoubleSide});
      const shade=K.texMat(brocade,{color:0xf59fab,roughness:.53,
        emissive:0x85213c,emissiveIntensity:.30,side:T.DoubleSide});
      const selvedge=K.mat(0xb0545d,{roughness:.62,side:T.DoubleSide,emissive:0xa02c42,emissiveIntensity:.46});
      const stitching=K.mat(0xd9a471,{roughness:.73,side:T.DoubleSide,emissive:0xa86745,emissiveIntensity:.28});
      const tie={parent:silk,cast:false};
      const wrap=new T.PlaneGeometry(.113,.318,8,26),strap=wrap.attributes.position;
      for(let i=0;i<strap.count;i++){
        const x=strap.getX(i),u=.5-strap.getY(i)/.318;
        const a=.47+u*2*Math.PI;
        const rounded=Math.pow(Math.abs(Math.cos(a)),5)+Math.pow(Math.abs(Math.sin(a)),5);
        const radial=Math.pow(rounded,-.2);
        strap.setXYZ(i,x+.025*Math.sin(a),Math.sin(a)*radial*(.029+.002*Math.cos(83*x)),
          Math.cos(a)*radial*(.044+.002*Math.cos(83*x)));
      }
      wrap.computeVertexNormals();
      K.add(wrap,shade,0,0,0,tie).name='Volta do lenço em torno da barra';
      const knot=cityPart('Nó de seda na face externa',0,-.018,.052,silk);
      for(const [i,x] of [-.039,0,.041].entries()){
        const twist=new T.SphereGeometry(1,14,9).scale(.063-i*.005,.045,.040).rotateZ(i*.44-.36);
        K.add(twist,i===1?cloth:shade,x,i===1?.012:0,0,{parent:knot,cast:false});
      }
      K.add(cord([[-.065,.014,.028],[-.019,.047,.025],[.043,.022,.035],[.07,-.008,.015]],.004,18,6),
        selvedge,0,0,0,{parent:knot,cast:false}).name='Vivo da dobra do nó';

      const panels=[
        {name:'Ponta longa de seda com jacquard',w:.445,h:.937,side:-1,material:cloth},
        {name:'Ponta curta de seda com jacquard',w:.292,h:.654,side:1,material:shade}
      ].map(({name,w,h,side,material})=>{
        const geometry=new T.PlaneGeometry(w,h,14,35);
        const pos=geometry.attributes.position;
        const uv=geometry.attributes.uv;
        const mesh=K.add(geometry,material,0,0,0,tie);
        mesh.name=name;
        mesh.frustumCulled=false;
        const hem=new T.PlaneGeometry(w,.013,14,1),hemPos=hem.attributes.position;
        const hemMesh=K.add(hem,selvedge,0,0,0,tie);
        hemMesh.name='Bainha inferior enrolada';hemMesh.frustumCulled=false;
        const seam=new T.PlaneGeometry(w,.0036,14,1),seamPos=seam.attributes.position;
        const seamMesh=K.add(seam,stitching,0,0,0,tie);
        seamMesh.name='Costura dourada da bainha';seamMesh.frustumCulled=false;
        return {mesh,pos,uv,hem,hemPos,seam,seamPos,w,h,side};
      });
      let unfurl=0,wind=0;
      const sample=(p,u,v)=>{
        const {w,h,side}=p,spread=(u-.5)*w,atKnot=Math.exp(-v*12);
        const phase=wind*3.7-v*9+side*.88;
        const swing=Math.sin(phase)*.087*v+Math.cos(wind*2.1+side)*.061*v;
        const x=side*(.045+.104*v)+spread*(1-.79*atKnot)+swing;
        const y=-.053-h*v*Math.max(.012,unfurl)+.094*(u-.5)*v+
          .023*Math.cos(phase+u*4)*v;
        const z=.062+.245*(1-Math.exp(-v*4.9))+.060*Math.sin(phase+u*3.75)*v+
          .025*Math.sin(u*12+v*7)*(1-atKnot)+side*.011*v;
        return [x,y,z];
      };
      const paint=()=>{
        for(const p of panels){
          for(let i=0;i<p.pos.count;i++)p.pos.setXYZ(i,...sample(p,p.uv.getX(i),1-p.uv.getY(i)));
          p.pos.needsUpdate=true;p.mesh.geometry.computeVertexNormals();
          for(const [surface,attribute,depth,z] of [[p.hem,p.hemPos,.014,.0019],[p.seam,p.seamPos,.004,.0033]]){
            for(let i=0;i<attribute.count;i++){
              const [x,y,d]=sample(p,(i%15)/14,i<15?1-depth:1);
              attribute.setXYZ(i,x,y,d+z);
            }
            attribute.needsUpdate=true;surface.computeVertexNormals();
          }
        }
      };
      K.tick((dt,t)=>{
        wind=t;
        if(silk.visible)paint();
      });
      stageCue('lenco',.96,(active,e)=>{
        unfurl=e;
        silk.visible=active&&e>.025;
        if(silk.visible&&e===1)paint();
      });
      [[-12.0,9.1],[-3.8,9.2],[9.4,9.2],[13.4,8.6]].forEach(([x,z])=>K.slot(x,z,x,14,'view'));
    }

    // Edícula da escada, portal de cantaria, esquadria e cobertura de zinco.
    {
      const entry=cityPart('Edícula da escada da cobertura',-13.4,0,8.7);
      entry.rotation.y=Math.PI/2;
      const stonework=cityPart('Cantaria da edícula',0,0,0,entry);
      const door=cityPart('Porta dupla envidraçada da recepção',0,0,.902,entry);
      const roof=cityPart('Telhado de zinco da edícula',0,0,0,entry);
      const warmStone=K.vcol({roughness:.83,emissive:0x8c725e,emissiveIntensity:.30});
      const darkBronze=K.mat(0x342a2c,{metalness:.56,roughness:.43,emissive:0x51313c,emissiveIntensity:.26});
      const oakDoor=K.mat(0x352e39,{metalness:.19,roughness:.62,emissive:0x483440,emissiveIntensity:.38});
      const paleGreen=K.mat(0x3b4c52,{metalness:.59,roughness:.52,emissive:0x383a42,emissiveIntensity:.28});
      const zink=K.vcol({roughness:.60,metalness:.40,emissive:0x546075,emissiveIntensity:.29});
      const glass=K.mat(0xf6d49b,{transparent:true,opacity:.40,roughness:.37,side:T.DoubleSide,depthWrite:false,
        emissive:0xdc9259,emissiveIntensity:.49});
      const trim=[],wall=[];
      for(const s of [-1,1]){
        for(let i=0;i<10;i++){
          const y=.239+i*.198;
          const frontWidth=.332+(i%2?.019:-.013);
          wall.push(cityTrim(frontWidth,.192,.160,s*(.902-frontWidth*.50),y,.908,masonryColor(i+2),.012));
          const span=.619;
          for(let j=0;j<3;j++){
            const length=span+(j===2?.015:0);
            wall.push(cityTrim(.140,.192,length,s*.887,y,(j-1)*span,masonryColor(i+j+s+4),.012));
          }
          trim.push(cityTrim(.149,.190,.171,s*.872,y,.970,masonryColor(4-i),.019));
        }
        trim.push(cityTrim(.269,.147,1.918,s*.811,.079,0,0xaa998c,.021),
          cityTrim(.176,.074,1.923,s*.878,.182,0,0xd0bcaa,.015));
        for(const y of [.879,1.759]){
          trim.push(cityTrim(.156,.045,1.807,s*.892,y,0,0xc3b6ab,.009));
        }
        cityBox(stonework,.091,.483,.587,s*.955,1.358,.103,stoneD,.018);
        const louvers=[];
        for(let j=0;j<7;j++){
          const y=1.192+j*.054;
          louvers.push([new T.BoxGeometry(.035,.023,.466).rotateZ(s*.26).translate(s*.998,y,.103),0x61606a]);
        }
        cityMesh(stonework,'Grelha lateral de ventilação',louvers,cityIron);
      }
      for(let i=0;i<10;i++)for(let j=0;j<3;j++){
        wall.push(cityTrim(.603,.192,.134,(j-1)*.607,.239+i*.198,-.917,masonryColor(i+j+2),.009));
      }
      wall.push(cityTrim(1.892,.179,1.977,0,2.224,0,0xc1ad9a,.015));
      for(const [y,w,h,d] of [[2.289,1.953,.089,2.011],[2.355,2.060,.049,2.113],[2.396,2.083,.039,2.149]]){
        trim.push(cityTrim(w,h,d,0,y,0,0xcabaad,.016));
      }
      const threshold=cityBox(stonework,1.350,.081,.457,0,.043,1.009,stoneD,.022);
      threshold.name='Soleira com chanfros na entrada';
      trim.push(cityTrim(1.30,.017,.071,0,.091,1.177,0xd6c2a8,.006));
      const archBase=1.693,innerWidth=.565,innerRise=.306;
      const spandrel=new T.Shape();
      spandrel.moveTo(-.743,archBase);
      spandrel.lineTo(-.743,2.177);spandrel.lineTo(.743,2.177);
      spandrel.lineTo(.743,archBase);spandrel.lineTo(innerWidth,archBase);
      for(let i=1;i<=24;i++){
        const a=i*Math.PI/24;
        spandrel.lineTo(Math.cos(a)*innerWidth,archBase+Math.sin(a)*innerRise);
      }
      spandrel.closePath();
      K.add(new T.ExtrudeGeometry(spandrel,{depth:.106,bevelEnabled:false}),
        stoneD,0,0,.886,{parent:stonework,cast:false}).name='Enchimento de cantaria ao redor do arco';
      const archStones=[];
      for(let i=0;i<11;i++){
        const a=i*Math.PI/11+.011,b=(i+1)*Math.PI/11-.011;
        const inner=(angle)=>[Math.cos(angle)*innerWidth,archBase+Math.sin(angle)*innerRise];
        const outer=(angle)=>[Math.cos(angle)*.704,archBase+Math.sin(angle)*.455];
        const shape=new T.Shape();
        shape.moveTo(...inner(a));
        for(let k=1;k<=4;k++)shape.lineTo(...inner(a+(b-a)*k/4));
        for(let k=4;k>=0;k--)shape.lineTo(...outer(a+(b-a)*k/4));
        shape.closePath();
        const geo=new T.ExtrudeGeometry(shape,{depth:.108,bevelEnabled:true,bevelThickness:.007,
          bevelSize:.004,bevelSegments:1});
        archStones.push([geo.translate(0,0,.936),masonryColor(i+1)]);
      }
      cityMesh(stonework,'Onze aduelas do arco da entrada',archStones,warmStone);
      for(const x of [-.622,.622]){
        trim.push(cityTrim(.141,1.48,.144,x,.937,.982,0xb9a58e,.019),
          cityTrim(.194,.083,.184,x,1.687,.990,0xcaaf94,.016),
          cityTrim(.187,.112,.171,x,.179,.992,0xc2aa92,.013));
      }
      cityMesh(stonework,'Blocos aparelhados e fiadas da fachada',wall,warmStone);
      cityMesh(stonework,'Cornijas, soco e pilastras de cantaria',trim,warmStone);
      const archInner=[];
      for(let i=0;i<=22;i++){
        const a=i*Math.PI/22;
        archInner.push([Math.cos(a)*.553,archBase+Math.sin(a)*.295,.088]);
      }
      K.add(cord(archInner,.027,22,8),darkBronze,0,0,0,{parent:door,cast:false}).name='Caixilho curvo da bandeira da porta';
      const fan=new T.Shape();
      fan.moveTo(.550,archBase);
      for(let i=1;i<=22;i++){
        const a=i*Math.PI/22;fan.lineTo(Math.cos(a)*.550,archBase+Math.sin(a)*.291);
      }
      fan.closePath();
      const doorPanes=[new T.ShapeGeometry(fan).translate(0,0,.072)];
      const fanBars=[];
      for(let i=1;i<=5;i++){
        const a=i*Math.PI/6;
        fanBars.push([cityBeam([0,archBase+.022,.089],[Math.cos(a)*.539,archBase+Math.sin(a)*.283,.089],
          .013,.023),0x4d3d47]);
      }
      cityMesh(door,'Leque de bronze sobre a porta',fanBars,cityIron);
      for(const side of [-1,1]){
        const leaf=cityPart('Folha de porta '+(side<0?'esquerda':'direita'),side*.279,0,.078,door);
        cityBox(leaf,.540,.569,.057,0,.377,0,oakDoor,.013);
        cityBox(leaf,.399,.369,.018,0,.367,.036,darkBronze,.016);
        cityBox(leaf,.347,.311,.030,0,.368,.049,oakDoor,.017);
        for(const x of [-.247,.247])cityBox(leaf,.048,1.591,.079,x,.883,0,darkBronze,.011);
        for(const y of [.114,.669,1.152,1.661])cityBox(leaf,.534,.044,.077,0,y,0,darkBronze,.010);
        for(const y of [.910,1.404]){
          doorPanes.push(new T.PlaneGeometry(.451,.447).translate(side*.279,y,.099));
          cityBox(leaf,.017,.451,.032,0,y,.032,darkBronze,.005);
        }
        for(const y of [.354,1.321])K.cyl(.022,.022,.106,stageBrass,side*.244,y,.042,{parent:leaf,cast:false},12);
        K.add(cord([[-side*.158,.706,.053],[-side*.158,.721,.103],[-side*.158,.816,.104],[-side*.158,.835,.052]],
          .011,16,7),stageBrass,0,0,0,{parent:leaf,cast:false}).name='Puxador de latão da folha';
      }
      K.add(mergeGeos(doorPanes),glass,0,0,0,{parent:door,cast:false}).name='Cinco vidraças âmbar da porta';
      const interior=cityPart('Interior visível pelo vidro da entrada',0,0,0,entry);
      const inward=K.mat(0x5f443b,{emissive:0xb87c4a,emissiveIntensity:.33,roughness:.88});
      cityBox(interior,1.654,.065,1.618,0,.048,-.02,stoneD,.011);
      cityBox(interior,1.594,2.026,.079,0,1.073,-.773,inward,.008);
      for(const x of [-.697,.697]){
        K.add(cord([[x,1.07,.634],[x,1.01,.308],[x,.85,-.176],[x,.77,-.596]],.020,12,7),
          stageBrass,0,0,0,{parent:interior,cast:false});
        for(const z of [-.48,.37])K.cyl(.018,.02,.270,stageBrass,x,.794,z,{parent:interior,cast:false},8);
      }
      for(let step=0;step<3;step++){
        cityBox(interior,1.41,.060+step*.08,.251,0,.099+step*.039,-.265-step*.207,stoneD,.015);
      }
      cityBox(interior,.267,.169,.034,0,1.883,-.715,darkBronze,.012);
      K.cyl(.074,.074,.028,K.glow(0xffb77a,1.47),0,1.879,-.682,
        {parent:interior,rx:Math.PI/2,cast:false},14);
      const sign=cityPart('Placa esmaltada ENTRÉE',0,2.170,1.026,entry);
      cityBox(sign,.797,.164,.038,0,0,0,darkBronze,.019);
      cityBox(sign,.753,.128,.023,0,0,.021,stageBrass,.013);
      K.sign('ENTRÉE',.717,.104,0,0,.035,{parent:sign,bg:'#302731',color:'#f1d9ad',w:512,h:80,
        font:'Georgia, serif',size:57});
      for(const x of [-.348,.348])K.cyl(.006,.006,.008,stageBrass,x,0,.042,{parent:sign,rx:Math.PI/2,cast:false},8);

      const eave=2.421,ridge=2.943;
      const roofPoints=[
        [[-1.047,eave,1.102],[1.047,eave,1.102],[-.511,ridge,0],[.511,ridge,0]],
        [[1.047,eave,-1.102],[-1.047,eave,-1.102],[.511,ridge,0],[-.511,ridge,0]],
        [[1.047,eave,1.102],[1.047,eave,-1.102],[.511,ridge,0],[.511,ridge,0]],
        [[-1.047,eave,-1.102],[-1.047,eave,1.102],[-.511,ridge,0],[-.511,ridge,0]]
      ];
      const zincPanels=[],flashings=[],rails=[];
      const v=(p)=>new T.Vector3(...p);
      for(const [face,[a,b,c,d]] of roofPoints.entries()){
        const tiles=face<2?9:6;
        const start=v(a),end=v(b),topStart=v(c),topEnd=v(d);
        const p=(u,up)=>start.clone().lerp(end,u).lerp(topStart.clone().lerp(topEnd,u),up);
        for(let i=0;i<tiles;i++){
          const t=i/tiles,u=(i+.998)/tiles;
          const A=p(t,0),B=p(u,0),C=p(t,1),D=p(u,1);
          const plate=new T.BufferGeometry();
          plate.setAttribute('position',new T.Float32BufferAttribute([...A.toArray(),...B.toArray(),...C.toArray(),...D.toArray()],3));
          plate.setIndex(face<2?[0,1,2,2,1,3]:[0,1,2]);
          plate.computeVertexNormals();
          zincPanels.push([plate,[0x5c677e,0x677388,0x606c83,0x727b8c][(i+face*2)%4]]);
          const low=p(t,.004);low.y+=.008;
          const high=p(t,1);high.y+=.011;
          rails.push([cityBeam(low,high,.018,.019),i%2?0x7d889a:0x68768c]);
        }
        flashings.push([cityBeam(v(a),v(b),.045,.055),0x5a5d6c],
          [cityBeam(v(a),v(c),.025,.032),0x868c9c]);
      }
      flashings.push([cityBeam([-.550,ridge+.008,0],[.550,ridge+.008,0],.047,.042),0x778697]);
      cityMesh(roof,'Trinta chapas de zinco do telhado',zincPanels,zink);
      cityMesh(roof,'Juntas agrafadas nas águas do telhado',rails,zink);
      cityMesh(roof,'Cumeeira, rincões e pingadeiras',flashings,zink);
      const gutterMat=K.mat(0x787589,{roughness:.49,metalness:.61,side:T.DoubleSide,emissive:0x5d5b72,emissiveIntensity:.20});
      for(const z of [-1.103,1.103]){
        const trough=new T.CylinderGeometry(.037,.038,2.103,14,1,true,0,Math.PI).rotateZ(-Math.PI/2);
        K.add(trough,gutterMat,0,2.414,z,{parent:roof,cast:false}).name='Calha semicircular aberta';
        for(let i=0;i<5;i++){
          const x=(i-2)*.477;
          K.add(new T.TorusGeometry(.039,.004,5,12,Math.PI),stageFittings,x,2.416,z,
            {parent:roof,ry:Math.PI/2,rz:Math.PI,cast:false});
        }
      }
      K.add(cord([[-.940,2.421,-1.102],[-.957,2.337,-1.037],[-.981,2.232,-.952],
        [-.972,1.292,-.921],[-.972,.273,-.921],[-.906,.111,-1.054]],.028,26,9),
        gutterMat,0,0,0,{parent:roof,cast:false}).name='Condutor de água com joelhos';
      for(const y of [.46,.98,1.65,2.165])K.cyl(.036,.036,.036,stageFittings,-.974,y,-.923,
        {parent:roof,cast:false},10);
      const mast=cityPart('Mastro e ferragens da bandeira',-.435,0,-.129,roof);
      K.cyl(.029,.062,.083,darkBronze,0,2.913,0,{parent:mast,cast:false},14);
      K.cyl(.013,.018,.784,stageFittings,0,3.301,0,{parent:mast,cast:false},14);
      K.sphere(.033,stageBrass,0,3.716,0,{parent:mast,cast:false},12,8);
      for(const y of [3.659,3.195]){
        K.cyl(.021,.021,.022,stageBrass,0,y,0,{parent:mast,cast:false},12);
        K.add(new T.TorusGeometry(.014,.003,6,9),stageBrass,.021,y,0,{parent:mast,cast:false});
      }
      const flag=cityPart('Bandeira francesa com orla costurada',.027,3.660,0,mast);
      dyn(flag);
      const texture=K.canvasTex(384,256,(g,w,h)=>{
        for(const [i,color] of ['#283f83','#efe7d9','#aa2635'].entries()){
          g.fillStyle=color;g.fillRect(i*w/3,0,w/3,h);
        }
        for(let y=0;y<h;y+=3){
          g.fillStyle=y%6?'rgba(255,255,255,.052)':'rgba(18,15,28,.070)';g.fillRect(0,y,w,1);
        }
        for(const y of [4,h-5]){
          g.fillStyle='rgba(248,230,207,.38)';g.fillRect(0,y,w,1);
        }
        g.fillStyle='#d5c8b7';g.fillRect(0,0,5,h);
      });
      const flagGeo=new T.PlaneGeometry(.795,.465,20,12);
      const positions=flagGeo.attributes.position,uv=flagGeo.attributes.uv;
      const flagMesh=K.add(flagGeo,K.texMat(texture,{roughness:.74,side:T.DoubleSide,
        emissive:0x191827,emissiveIntensity:.45}),0,0,0,{parent:flag,cast:false});
      flagMesh.name='Pano tricolor preso ao mastro';flagMesh.frustumCulled=false;
      const wave=(t)=>{
        for(let i=0;i<positions.count;i++){
          const u=uv.getX(i),v=1-uv.getY(i);
          const phase=t*4.55-u*9.18-v*1.05;
          const x=.795*u-(.049+.022*Math.cos(phase))*u*u;
          const y=-.465*v-(.069+.043*Math.cos(phase+v))*.82*u*u+.024*Math.sin(t*3.1+v*7)*u;
          const z=(.082*Math.sin(phase)+.033*Math.sin(phase*1.49+v*4.2))*u+.064*u*u;
          positions.setXYZ(i,x,y,z);
        }
        positions.needsUpdate=true;flagGeo.computeVertexNormals();
      };
      wave(0);
      K.tick((dt,t)=>wave(t));
      terraceContacts.push([-13.4,.014,8.7,0,[2.64,1,2.52]]);
      K.col(-14.5,7.7,-12.35,9.8);
      K.halo(-12.3,1.2,8.7,1.0,0xffc87a,.25);
    }

    // Corredor de veludo e púlpito de credenciamento.
    {
      const reception=cityPart('Corredor de entrada e credenciamento');
      const lane=cityPart('Passadeira de boas-vindas da entrada',-11,0,7.113,reception);
      const carpet=K.canvasTex(160,576,(g,w,h)=>{
        g.fillStyle='#65182f';g.fillRect(0,0,w,h);
        const thread=K.rng(20241);
        for(let i=0;i<3900;i++){
          g.fillStyle=i%3?'rgba(16,6,27,.09)':'rgba(239,158,113,.13)';
          g.fillRect(thread()*w,thread()*h,2.2,1);
        }
        for(const [inset,style] of [[6,'#d09665'],[11,'#a65653'],[17,'#80374b']]){
          g.strokeStyle=style;g.lineWidth=inset===6?1.8:1.2;
          g.strokeRect(inset,inset,w-2*inset,h-2*inset);
        }
        for(const y of [35,h-35])for(let x=31;x<w-26;x+=19){
          g.strokeStyle='#c38963';g.beginPath();g.moveTo(x-5,y);g.lineTo(x,y-7);
          g.lineTo(x+5,y);g.lineTo(x,y+7);g.closePath();g.stroke();
        }
      });
      cityBox(lane,1.071,.012,3.63,0,.011,0,velvetR,.004);
      K.add(new T.PlaneGeometry(1.052,3.612).rotateX(-Math.PI/2),K.texMat(carpet,{roughness:.97,
        emissive:0x6e2b43,emissiveIntensity:.19}),0,.022,0,{parent:lane,cast:false}).name='Tecido dourado nas bordas da passadeira';
      const rail=cityPart('Oito balizadores e seis cordas de veludo',0,0,0,reception);
      const body=new T.LatheGeometry([[0,0],[.096,0],[.120,.005],[.129,.013],[.129,.026],
        [.123,.035],[.101,.043],[.099,.049],[.072,.053],[.060,.064],[.047,.088],[.028,.119],
        [.024,.169],[.023,.808],[.032,.850],[.041,.872],[.037,.905],[.028,.932],
        [.027,.960],[0,.960]].map(p=>new T.Vector2(...p)),16);
      const baseMat=K.mat(0x514449,{roughness:.58,metalness:.59,emissive:0x52404a,emissiveIntensity:.29});
      for(const [row,x] of [-11.7,-10.3].entries())for(const [pos,z] of [5.6,6.6,7.6,8.6].entries()){
        const post=cityPart('Balizador torneado da fila '+(row*4+pos+1),x,0,z,rail);
        const o={parent:post,cast:false};
        K.add(body,stageBrass,0,0,0,o);
        K.cyl(.126,.118,.013,baseMat,0,.007,0,o,16);
        K.cyl(.034,.034,.020,stageFittings,0,.848,0,o,10);
        K.sphere(.043,stageBrass,0,.961,0,o,12,8);
        for(const side of pos===0?[1]:pos===3?[-1]:[-1,1]){
          K.add(new T.TorusGeometry(.022,.004,6,11),stageBrass,0,.871,side*.046,{...o,ry:Math.PI/2});
        }
        K.colR(x,z,.1);
      }
      const ropeTex=K.canvasTex(256,64,(g,w,h)=>{
        g.fillStyle='#7c2439';g.fillRect(0,0,w,h);
        g.lineWidth=1;
        for(let j=-h;j<w;j+=5){
          g.strokeStyle=j%2?'rgba(244,144,115,.19)':'rgba(41,12,31,.23)';
          g.beginPath();g.moveTo(j,0);g.lineTo(j+h*.63,h);g.stroke();
        }
      },[3,1]);
      const rope=K.texMat(ropeTex,{roughness:.88,emissive:0x763047,emissiveIntensity:.28});
      for(const x of [-11.7,-10.3])for(const z of [5.6,6.6,7.6]){
        const length=cityPart('Segmento de veludo com ganchos presos',x,0,z,rail);
        K.add(cord([[0,.861,.065],[0,.797,.177],[.012,.724,.353],[.016,.706,.50],
          [.011,.726,.647],[0,.799,.823],[0,.861,.935]],.022,27,9),rope,0,0,0,
          {parent:length,cast:false}).name='Corda de veludo trançada';
        for(const side of [-1,1]){
          const zz=.5+side*.409;
          K.cyl(.023,.022,.078,stageBrass,0,.839,zz,{parent:length,rx:side*.925,cast:false},12);
          K.add(new T.TorusGeometry(.018,.0044,6,11),stageFittings,0,.861,.5+side*.443,
            {parent:length,ry:Math.PI/2,cast:false});
        }
      }
      [6.0,6.8,7.6,8.35].forEach(z=>K.slot(-11.0,z,-11.0,z-1,'talk'));
      K.pool(-11,7,2.2,0xffc890,.30);
      const stand=cityPart('Púlpito de credenciamento em nogueira',-12.2,0,4.9,reception);
      stand.rotation.y=Math.PI/2;
      const wood=K.mat(0x44333b,{roughness:.58,metalness:.16,emissive:0x492a39,emissiveIntensity:.30});
      const plinth=K.mat(0x282735,{roughness:.54,metalness:.39,emissive:0x3b2d3c,emissiveIntensity:.28});
      cityBox(stand,.510,.044,.426,0,.025,0,plinth,.021);
      cityBox(stand,.464,.023,.388,0,.057,0,stageBrass,.010);
      cityBox(stand,.393,.907,.307,0,.516,0,wood,.029);
      const rails=[];
      for(const x of [-.188,.188])for(const z of [-.139,.139]){
        rails.push(cityTrim(.028,.871,.032,x,.513,z,0xb48c68,.007));
      }
      for(const y of [.122,.937]){
        rails.push(cityTrim(.427,.039,.024,0,y,.157,0xaf8465,.008),
          cityTrim(.026,.039,.354,-.199,y,0,0x8f6f5a,.008),
          cityTrim(.026,.039,.354,.199,y,0,0x9b735c,.008));
      }
      cityMesh(stand,'Cantos de latão e travessas do púlpito',rails,brushedGold);
      cityBox(stand,.270,.640,.025,0,.511,.160,plinth,.021);
      cityBox(stand,.203,.549,.019,0,.509,.178,wood,.019);
      for(const side of [-1,1]){
        K.add(cord([[0,.67,.189],[side*.058,.613,.189],[0,.557,.189],[side*.058,.496,.189],
          [0,.442,.189]],.006,19,6),stageBrass,0,0,0,{parent:stand,cast:false});
      }
      const tray=cityPart('Tampo inclinado do credenciamento',0,1.046,.011,stand);
      tray.rotation.x=.2;
      cityBox(tray,.544,.055,.463,0,0,0,plinth,.019);
      cityBox(tray,.506,.018,.435,0,.039,0,wood,.009);
      cityBox(tray,.508,.034,.022,0,.062,.216,stageBrass,.005);
      for(const x of [-.254,.254])cityBox(tray,.014,.013,.421,x,.044,0,stageBrass,.004);
      const roster=cityPart('Prancheta com lista de convidados',-.079,.050,-.006,tray);
      roster.rotation.y=-.041;
      const paper=K.canvasTex(256,384,(g,w,h)=>{
        g.fillStyle='#e5d6c4';g.fillRect(0,0,w,h);
        g.textAlign='center';g.fillStyle='#3d2632';g.font='bold 26px Georgia';g.fillText('LUMIÈRE',w/2,48);
        g.font='13px Georgia';g.fillText('LISTE DES INVITÉS',w/2,71);
        g.strokeStyle='#aa8460';g.strokeRect(12,14,w-24,h-28);
        const names=['A. Bérard','M. Duval','G. Faure','C. Laurent','J. Moreau','L. Rey','A. Vidal'];
        for(const [i,name] of names.entries()){
          const y=113+i*33;
          g.strokeStyle='#c2a491';g.beginPath();g.moveTo(23,y+7);g.lineTo(w-25,y+7);g.stroke();
          g.textAlign='left';g.font='16px Georgia';g.fillStyle='#514148';g.fillText(name,28,y);
          g.strokeStyle='#754e5c';g.strokeRect(w-51,y-12,10,10);
          if(i<3){g.beginPath();g.moveTo(w-50,y-6);g.lineTo(w-46,y-3);g.lineTo(w-38,y-14);g.stroke();}
        }
      });
      cityBox(roster,.236,.014,.344,0,.009,0,plinth,.007);
      cityBox(roster,.215,.003,.327,0,.019,0,M.white,.002);
      K.add(new T.PlaneGeometry(.206,.317).rotateX(-Math.PI/2),K.texMat(paper,{roughness:.91}),
        0,.023,0,{parent:roster,cast:false}).name='Folha impressa de entradas';
      cityBox(roster,.096,.025,.039,0,.034,-.158,stageFittings,.008);
      K.add(new T.TorusGeometry(.027,.004,6,12,Math.PI),stageBrass,0,.046,-.158,
        {parent:roster,rx:-Math.PI/2,cast:false});
      const pen=cityPart('Caneta de metal e clipe de bolso',.082,.063,.071,tray);
      pen.rotation.y=-.26;
      K.cyl(.0065,.0065,.15,stageBlack,0,0,0,{parent:pen,rx:Math.PI/2,cast:false},10);
      K.cyl(.0015,.0063,.030,stageBrass,0,0,.085,{parent:pen,rx:Math.PI/2,cast:false},9);
      cityBox(pen,.006,.003,.037,0,.007,-.052,stageBrass,.001);
      const passes=cityPart('Três credenciais e leitor no púlpito',.160,.051,-.061,tray);
      cityBox(passes,.108,.024,.171,0,.014,0,stageBlack,.010);
      cityBox(passes,.070,.004,.112,0,.029,-.005,K.glow(0x6f897b,.24),.003);
      for(let i=0;i<3;i++){
        const card=cityBox(passes,.068,.005,.105,-.005+i*.011,.006+i*.006,.14-i*.013,
          i===2?inlay:stageFittings,.005);
        card.rotation.y=(i-1)*.15;
      }
      K.colR(-12.2,4.9,.3);
      terraceContacts.push([-12.2,.014,4.9,0,[.73,1,.68]]);
    }

    // Candeeiros de ferro com lanternas hexagonais individuais.
    {
      const lights=cityPart('Quatro candeeiros art nouveau do terraço');
      const iron=K.mat(0x30343d,{metalness:.63,roughness:.55,emissive:0x4c4657,emissiveIntensity:.27});
      const ironDetail=K.vcol({metalness:.57,roughness:.54,emissive:0x454153,emissiveIntensity:.31});
      const opal=K.mat(0xf4cf8d,{transparent:true,opacity:.42,depthWrite:false,roughness:.42,
        side:T.DoubleSide,emissive:0xedba73,emissiveIntensity:.65});
      const lathe=(p,segs)=>new T.LatheGeometry(p.map(q=>new T.Vector2(...q)),segs);
      const pedestal=lathe([[0,0],[.118,0],[.135,.009],[.136,.041],[.113,.054],[.107,.093],
        [.084,.126],[.082,.218],[.070,.263],[.061,.304],[.066,.327],[.057,.360],[.043,.379],
        [.038,.860],[.032,2.661],[.044,2.706],[.061,2.745],[.055,2.775],[.042,2.811],[0,2.813]],14);
      const lid=lathe([[.165,3.153],[.177,3.162],[.182,3.175],[.170,3.188],[.142,3.211],
        [.104,3.245],[.064,3.259],[.040,3.276],[.029,3.309],[.022,3.328],[0,3.335]],6);
      const tube=lathe([[0,2.833],[.104,2.833],[.112,2.847],[.110,2.865],[.084,2.887],
        [.077,2.913],[0,2.913]],12);
      const lightMat=K.glow(0xffe1a1,1.26),lanternPanes=[];
      for(const [i,[x,z]] of [[-14,4.2],[14,-4.6],[14,6.6],[-14,-2.8]].entries()){
        const lamp=cityPart('Candeeiro parisiense '+(i+1),x,0,z,lights);
        const o={parent:lamp,cast:false};
        K.add(pedestal,iron,0,0,0,o).name='Fuste e pedestal em ferro fundido';
        K.add(lid,iron,0,0,0,o).name='Chapéu hexagonal e remate da lanterna';
        K.add(tube,iron,0,0,0,o).name='Engaste inferior do lampião';
        K.cyl(.030,.028,.073,stageBrass,0,2.914,0,o,10);
        K.add(new T.SphereGeometry(1,11,7).scale(.045,.082,.044),lightMat,0,3.006,0,o)
          .name='Bulbo interno do lampião';
        const metal=[];
        const xyz=(r,y,a)=>[r*Math.sin(a),y,r*Math.cos(a)];
        for(let j=0;j<6;j++){
          const a=j*Math.PI/3,b=(j+1)*Math.PI/3;
          const p=xyz(.084,2.891,a),q=xyz(.084,2.891,b);
          const u=xyz(.151,3.157,a),v=xyz(.151,3.157,b);
          const pane=new T.BufferGeometry();
          pane.setAttribute('position',new T.Float32BufferAttribute([...p,...q,...u,...v],3));
          pane.setIndex([0,1,2,2,1,3]);pane.computeVertexNormals();
          lanternPanes.push(pane.translate(x,0,z));
          metal.push([cityBeam(p,u,.018,.018),0x716472],[cityBeam(p,q,.018,.018),0x534853],
            [cityBeam(u,v,.021,.016),0x756570]);
          const arm=[xyz(.042,2.722,a),xyz(.131,2.750,a),xyz(.108,2.815,a),xyz(.057,2.842,a)];
          metal.push([cord(arm,.012,12,6),j%2?0x5f5060:0x4f4b59]);
          const slot=xyz(.086,.156,a);
          metal.push([cityBeam(xyz(.096,.065,a),slot,.020,.013),0x615760]);
        }
        cityMesh(lamp,'Armação, volutas e nervuras do candeeiro',metal,ironDetail);
        K.pool(x,z,1.8,0xffd090,.35);
        K.colR(x,z,.15);
        terraceContacts.push([x,.014,z,0,[.42,1,.42]]);
      }
      K.add(mergeGeos(lanternPanes),opal,0,0,0,{parent:lights,cast:false})
        .name='Vinte e quatro vidraças dos candeeiros';
    }

    // Cabine do DJ, dois toca-discos e pista modular.
    {
      const music=cityPart('Área do DJ com pista de dança');
      const booth=cityPart('Cabine de DJ em laca e latão',-13.2,0,.8,music);
      booth.rotation.y=Math.PI/2;
      const ebony=K.mat(0x292638,{roughness:.54,metalness:.32,emissive:0x3a2c49,emissiveIntensity:.37});
      const grip=K.mat(0x302d3b,{roughness:.76,emissive:0x281f39,emissiveIntensity:.24});
      const chrome=K.mat(0x99909f,{roughness:.50,metalness:.66,emissive:0x4d4359,emissiveIntensity:.32});
      const blackVinyl=K.mat(0x202031,{roughness:.30,metalness:.22,emissive:0x302534,emissiveIntensity:.23});
      const groove=K.mat(0x605061,{roughness:.38,metalness:.40,emissive:0x402e49,emissiveIntensity:.28});
      const backlit=K.mat(0x302437,{roughness:.54,metalness:.32});
      const djDeck={parent:booth,cast:false};
      cityBox(booth,1.997,.074,.740,0,.041,0,ebony,.019);
      cityBox(booth,1.934,.858,.746,0,.500,0,ebony,.036);
      cityBox(booth,2.060,.063,.816,0,.966,0,grip,.016);
      cityBox(booth,1.981,.031,.760,0,.993,0,ebony,.011);
      for(const y of [.105,.901]){
        cityBox(booth,1.978,.025,.035,0,y,.394,stageBrass,.008);
      }
      for(const x of [-.936,.936]){
        cityBox(booth,.028,.798,.039,x,.508,.396,stageBrass,.008);
        for(const z of [-.29,.29])K.cyl(.042,.039,.062,stageFittings,x,.031,z,djDeck,12);
      }
      const face=cityPart('Mostrador com dez barras e oitenta segmentos',0,.495,.400,booth);
      const darkPanel=K.mat(0x282033,{roughness:.35,metalness:.35,emissive:0x3a283e,emissiveIntensity:.31});
      cityBox(face,1.713,.643,.043,0,0,0,stageBrass,.028);
      cityBox(face,1.646,.584,.035,0,0,.028,darkPanel,.019);
      const cells=[];
      for(let col=0;col<10;col++)for(let row=0;row<8;row++){
        cells.push([(col-4.5)*.150,.054*(row-3.5),.050,0,1]);
      }
      const cellLights=K.inst(new T.BoxGeometry(.111,.041,.013),new T.MeshBasicMaterial({toneMapped:false}),
        cells,{parent:face,cast:false});
      cellLights.name='Segmentos do equalizador animado';
      cellLights.frustumCulled=false;
      const activeColours=[0x8968e8,0x62c3df,0xd45ea6].map(c=>new T.Color(c));
      const dim=new T.Color(0x261d34),levels=new Int8Array(10).fill(-1);
      const levelsAt=t=>{
        for(let col=0;col<10;col++){
          const height=2+Math.floor(6*Math.abs(Math.sin(t*4.7+col*1.17)*Math.sin(t*2.33-col*.91)));
          if(levels[col]===height)continue;
          levels[col]=height;
          for(let row=0;row<8;row++)cellLights.setColorAt(col*8+row,row<height?activeColours[col%3]:dim);
          cellLights.instanceColor.needsUpdate=true;
        }
      };
      levelsAt(0);
      const cover=K.mat(0x967998,{roughness:.34,metalness:.32,side:T.DoubleSide,transparent:true,
        opacity:.105,depthWrite:false});
      cityBox(face,1.537,.476,.009,0,0,.075,cover,.004);
      const djMark=cityPart('Placa Lumière sobre o equalizador',0,.354,.029,face);
      cityBox(djMark,.357,.060,.024,0,0,0,stageBrass,.008);
      K.sign('LUMIÈRE  /  SON',.313,.039,0,0,.016,{parent:djMark,color:'#f1d1b7',bg:'#332134',
        w:384,h:56,size:33,font:'Georgia, serif'});
      for(const x of [-.822,.822]){
        for(const y of [-.252,.263])K.cyl(.009,.009,.008,stageFittings,x,y,.032,{parent:face,rx:Math.PI/2,cast:false},9);
      }
      const vinylLabels=['NUIT','LUMIÈRE'].map((label,i)=>K.canvasTex(128,128,(g,w,h)=>{
        g.fillStyle=i?'#5a4779':'#713550';g.fillRect(0,0,w,h);
        g.strokeStyle='#d1a585';g.lineWidth=3;
        for(const r of [46,53]){
          g.beginPath();g.arc(w/2,h/2,r,0,Math.PI*2);g.stroke();
        }
        g.fillStyle='#efccaa';g.font='bold 14px Georgia';g.textAlign='center';g.fillText(label,w/2,82);
        g.fillStyle='#d1a585';g.font='8px Georgia';g.fillText(i?'FACE B':'FACE A',w/2,98);
        g.fillStyle='#594757';g.fillRect(w/2-6,h/2-21,12,4);
      }));
      const decks=[];
      for(const [i,x] of [-.609,.609].entries()){
        const deck=cityPart('Toca-discos '+(i+1)+' com braço de leitura',x,1.010,.013,booth);
        const o={parent:deck,cast:false};
        cityBox(deck,.509,.063,.510,0,.031,0,grip,.016);
        cityBox(deck,.482,.011,.479,0,.065,0,stageBlack,.010);
        cityBox(deck,.461,.014,.014,0,.058,.245,stageFittings,.004);
        const platter=cityPart('Prato do toca-discos com borda estroboscópica',-.039,.066,-.016,deck);
        const q={parent:platter,cast:false};
        K.cyl(.163,.164,.022,chrome,0,.012,0,q,40);
        K.cyl(.160,.161,.012,blackVinyl,0,.026,0,q,40);
        const marks=[];
        for(let row=0;row<2;row++)for(let j=0;j<36;j++){
          const a=(j+(row?.48:0))*Math.PI/18;
          marks.push([Math.sin(a)*.163,.008+row*.010,Math.cos(a)*.163,a,1]);
        }
        K.inst(new T.BoxGeometry(.0073,.0032,.0025),stageBlack,marks,q).name='Setenta e duas marcas do prato';
        const disk=cityPart('Vinil giratório '+(i+1),0,.031,0,platter);
        dyn(disk);decks.push(disk);
        const moving={parent:disk,cast:false};
        K.cyl(.153,.153,.008,blackVinyl,0,.004,0,moving,48);
        const grooves=[];
        for(const r of [.073,.090,.114,.131,.143,.150]){
          grooves.push([new T.TorusGeometry(r,.00068,4,38).rotateX(-Math.PI/2).translate(0,.0084,0),0x635269]);
        }
        cityMesh(disk,'Sulcos circulares dos discos de vinil',grooves,graphite);
        K.add(new T.CircleGeometry(.058,34).rotateX(-Math.PI/2),
          K.texMat(vinylLabels[i],{roughness:.79,emissive:0x6b4158,emissiveIntensity:.55}),0,.0091,0,moving)
          .name='Rótulo do vinil';
        cityBox(disk,.038,.0018,.007,0,.009,.093,stageFittings,.001);
        K.cyl(.0033,.004,.024,chrome,-.039,.102,-.016,o,10);
        const arm=cityPart('Braço em S com contrapeso e agulha',0,0,0,deck);
        const pa={parent:arm,cast:false};
        K.cyl(.034,.038,.054,stageFittings,.178,.100,-.169,pa,16);
        K.cyl(.025,.026,.041,chrome,.178,.127,-.169,pa,14);
        K.cyl(.016,.018,.067,ebony,.178,.145,-.212,{...pa,rx:Math.PI/2},12);
        K.add(cord([[.178,.147,-.201],[.174,.146,-.139],[.166,.143,-.046],
          [.105,.137,.014],[.065,.126,.048]],.0065,25,7),chrome,0,0,0,pa).name='Tubo do braço de leitura';
        const head=cityBox(arm,.036,.020,.057,.050,.122,.071,grip,.009);head.rotation.y=-.39;
        cityBox(arm,.025,.013,.029,.049,.110,.074,stageBrass,.004);
        K.cyl(.0014,.002,.006,stageFittings,.045,.107,.079,pa,6).name='Agulha perto do sulco do disco';
        for(const x of [-.203,.208]){
          cityBox(deck,.050,.022,.046,x,.082,.194,chrome,.008);
          K.cyl(.009,.009,.003,K.glow(i?0xe98aab:0xa492ef,.65),x,.096,.194,o,10);
        }
        cityBox(deck,.017,.012,.166,.208,.078,.042,stageBlack,.004);
        cityBox(deck,.039,.016,.034,.208,.087,.054,stageFittings,.005);
      }

      const mixer=cityPart('Mixer de quatro canais e crossfader',0,1.013,.054,booth);
      cityBox(mixer,.426,.056,.444,0,.027,0,grip,.012);
      cityBox(mixer,.396,.012,.413,0,.062,0,stageFittings,.007);
      cityBox(mixer,.383,.006,.400,0,.070,0,backlit,.004);
      const knobLights=K.glow(0xa88ed6,.58),p={parent:mixer,cast:false};
      for(let channel=0;channel<4;channel++){
        const x=(channel-1.5)*.076;
        for(let row=0;row<3;row++){
          const z=-.151+row*.050;
          K.cyl(.014,.016,.023,row===0?stageFittings:stageBlack,x,.083,z,p,10);
          cityBox(mixer,.005,.002,.012,x,.095,z+.003,row===0?stageBrass:inlay,.001);
        }
        cityBox(mixer,.013,.006,.134,x,.073,.077,stageBlack,.002);
        cityBox(mixer,.043,.018,.025,x,.082,.062+channel*.020,chrome,.006);
        K.cyl(.007,.008,.005,knobLights,x,.077,.154,p,9);
      }
      cityBox(mixer,.216,.005,.014,0,.076,.179,stageBlack,.002);
      cityBox(mixer,.029,.017,.036,.024,.084,.179,stageFittings,.005);
      for(let j=0;j<7;j++){
        const led=j<5?K.glow(0x7ed7a7,.68):knobLights;
        cityBox(mixer,.011,.005,.013,.168,.077,-.119+j*.028,led,.001);
      }
      const headphones=cityPart('Fone de ouvido com cabo na cabine',0,1.006,-.285,booth);
      const hp={parent:headphones,cast:false};
      K.add(cord([[-.139,.039,.004],[-.105,.090,-.073],[0,.104,-.085],
        [.104,.094,-.075],[.139,.040,.003]],.015,24,7),chrome,0,0,0,hp);
      K.add(cord([[-.138,.042,.008],[-.106,.081,-.064],[0,.092,-.071],
        [.106,.082,-.065],[.138,.042,.008]],.019,24,8),stageBlack,0,0,0,hp);
      for(const x of [-.116,.116]){
        K.cyl(.043,.043,.028,stageBlack,x,.043,.031,{...hp,rz:Math.PI/2},18);
        K.add(new T.TorusGeometry(.036,.008,6,16),grip,x+Math.sign(x)*-.017,.043,.031,
          {...hp,ry:Math.PI/2});
      }
      K.add(cord([[.128,.028,.043],[.168,.024,.081],[.214,.021,.058],[.183,.018,.009],
        [.231,.015,-.040],[.231,-.021,-.104]],.0035,27,5),stageBlack,0,0,0,hp).name='Cabo do fone';
      K.tick((dt,t)=>{
        decks.forEach((disk,i)=>{disk.rotation.y=t*(i?3.54:3.5)+i*.73;});
        levelsAt(t);
      });
      K.col(-13.7,-.3,-12.7,1.9);
      terraceContacts.push([-13.2,.014,.8,0,[1.01,1,2.30]]);

      const cabinetMat=K.mat(0x26252f,{roughness:.85,emissive:0x342a41,emissiveIntensity:.31});
      const coneMat=K.mat(0x494454,{roughness:.84,emissive:0x443951,emissiveIntensity:.37});
      const darkHardware=K.mat(0x37343d,{roughness:.64,metalness:.29});
      const faceplate=K.mat(0x21212b,{roughness:.73,emissive:0x241f30,emissiveIntensity:.36});
      const lathe=(p,n)=>new T.LatheGeometry(p.map(x=>new T.Vector2(...x)),n);
      for(const [i,z] of [-1.5,3.1].entries()){
        const cab=cityPart('Caixa acústica de duas vias '+(i+1),-13.6,0,z,music);
        cab.rotation.y=Math.PI/2;
        const s={parent:cab,cast:false};
        K.cyl(.032,.038,.535,stageFittings,0,.282,0,s,12);
        K.cyl(.044,.043,.054,ebony,0,.359,0,s,12);
        const tripod=[];
        for(let j=0;j<3;j++){
          const a=j*Math.PI*2/3+.31,x=Math.cos(a),z=Math.sin(a);
          tripod.push([cityBeam([x*.029,.300,z*.029],[x*.224,.034,z*.224],.036,.030),0x555060],
            [cityBeam([x*.021,.190,z*.021],[x*.160,.097,z*.160],.017,.019),0x6c6170]);
          cityBox(cab,.066,.046,.057,x*.224,.024,z*.224,ebony,.014).rotation.y=-a;
        }
        cityMesh(cab,'Tripé com três pés e travessas',tripod,graphite);
        const shell=cityPart('Gabinete chanfrado com alças e conectores',0,.533,0,cab);
        cityBox(shell,.493,1.014,.455,0,.500,0,cabinetMat,.025);
        cityBox(shell,.446,.940,.027,0,.500,.230,faceplate,.012);
        for(const x of [-.227,.227]){
          cityBox(shell,.035,.179,.035,x,.535,-.049,stageBlack,.008);
          cityBox(shell,.018,.112,.019,x*1.08,.53,-.047,chrome,.006);
        }
        for(const y of [.084,.912]){
          cityBox(shell,.434,.040,.035,0,y,.235,darkHardware,.010);
          for(const x of [-.196,.196])K.cyl(.010,.010,.008,stageFittings,x,y,.255,
            {parent:shell,rx:Math.PI/2,cast:false},9);
        }
        for(const [name,r,y] of [['Grave',.161,.333],['Agudo',.076,.744]]){
          const driver=cityPart(name+' com cone e suspensão',0,y,.244,shell);
          const o={parent:driver,rx:Math.PI/2,cast:false};
          K.add(new T.TorusGeometry(r,.014,8,27),darkHardware,0,0,0,{parent:driver,cast:false});
          K.add(lathe([[r*.96,0],[r*.80,.006],[r*.37,.027],[r*.23,.041],[0,.050]],28),
            coneMat,0,0,.004,o);
          K.add(new T.SphereGeometry(r*.26,12,8).scale(1,1,.42),faceplate,0,0,.046,
            {parent:driver,cast:false});
        }
        for(const x of [-.088,.088]){
          cityBox(shell,.139,.031,.008,x,.116,.259,stageBlack,.005);
        }
        const ribs=[];
        for(let i=0;i<14;i++){
          ribs.push(cityTrim(.009,.745,.012,(i-6.5)*.027,.482,.294,0x535060,.002));
        }
        cityMesh(shell,'Grelha frontal aberta da caixa',ribs,graphite);
        cityBox(shell,.147,.199,.024,0,.252,-.231,stageFittings,.008);
        for(const x of [-.036,.036])K.cyl(.015,.015,.025,stageBlack,x,.267,-.246,
          {parent:shell,rx:Math.PI/2,cast:false},12);
        K.add(cord([[0,.796,-.242],[.037,.672,-.255],[.049,.453,-.168],[.018,.254,-.016],
          [.038,.102,-.034],[.075,.032,-.096],[.101,.025,-.248]],.005,30,6),
          stageBlack,0,0,0,s).name='Cabo saindo do conector traseiro';
        K.colR(-13.6,z,.3);
        terraceContacts.push([-13.6,.014,z,0,[.62,1,.64]]);
      }
      for(const target of [-1.5,3.1]){
        K.add(cord([[-13.85,.031,target-.102],[-13.99,.022,target*.76+.22],
          [-14.12,.021,(target+.8)*.5],[-13.90,.022,.82],[-13.59,.021,.79]],.006,29,6),
          stageBlack,0,0,0,{parent:music,cast:false}).name='Cabo fino no piso atrás da cabine';
      }

      const dance=cityPart('Trinta e seis módulos da pista de dança',-10.6,0,.8,music);
      const modules=[],joints=[];
      for(let x=0;x<6;x++)for(let z=0;z<6;z++){
        const colour=(x+z)%2?0x4d3a59:0x2f2c44;
        modules.push(cityTrim(.513,.012,.485,(x-2.5)*.532,.021,(z-2.5)*.498,colour,.004));
      }
      for(const x of [-1.602,1.602])joints.push(cityTrim(.032,.015,3.02,x,.024,0,0x94798b,.005));
      for(const z of [-1.498,1.498])joints.push(cityTrim(3.2,.015,.027,0,.024,z,0x94798b,.005));
      const tileMat=K.vcol({roughness:.52,metalness:.12,emissive:0x432e53,emissiveIntensity:.25});
      cityMesh(dance,'Painéis alternados da pista',modules,tileMat);
      cityMesh(dance,'Perfis baixos do contorno da pista',joints,graphite);
      const pulse=[];
      for(const s of [-1,1])for(let j=0;j<6;j++)pulse.push([(j-2.5)*.532,.032,s*1.487,0,1]);
      K.inst(new T.BoxGeometry(.181,.010,.019),K.glow(0xaf62aa,.61),pulse,
        {parent:dance,cast:false}).name='Marcadores de LED embutidos no perímetro';
      for(let i=0;i<3;i++)for(let j=0;j<2;j++)K.slot(-11.6+i*1.0,.2+j*1.2,-13,.8,'dance');
      K.pool(-10.6,.8,1.8,0xff3cc8,.22,.042);
    }

    // Mesas de coquetel com toalhas drapeadas, taças, velas e hortênsias.
    {
      const service=cityPart('Nove mesas altas de serviço de coquetel');
      const settings=[[-6.4,-1],[-8.6,4.4],[-4.4,4.4],[7.6,-3.4],[10.4,-4],
        [12.6,-2.4],[10.4,3.6],[-4.4,-5],[4.4,2.6]];
      const tablePlacements=settings.map(([x,z],i)=>[x,0,z,(i%3)*.41,1]);
      const drinkPlacements=[],vasePlacements=[],candlePlacements=[];
      const tableTop=1.072;
      const polar=(angle,radius,height)=>[Math.cos(angle)*radius,height,Math.sin(angle)*radius];
      const lathe=(profile,sections=24)=>new T.LatheGeometry(profile.map(v=>new T.Vector2(...v)),sections);
      const instance=(name,geometry,material,placements)=>{
        const mesh=K.inst(geometry,material,placements,{parent:service,cast:false});
        mesh.name=name;return mesh;
      };
      for(const [i,[x,,z,yaw]] of tablePlacements.entries()){
        K.colR(x,z,.32);K.ringSlots(x,z,3,.7,'talk');
        terraceContacts.push([x,.014,z,0,[1.16,1,1.13]]);
        for(let s=0;s<3;s++){
          const a=s*2.1+.6+yaw;
          drinkPlacements.push([x+Math.cos(a)*.265,tableTop,z+Math.sin(a)*.265,a,1]);
        }
        vasePlacements.push([x-.082,tableTop,z+.053,(i%4)*.68,1]);
        candlePlacements.push([x+.097,tableTop,z-.025,0,1]);
      }
      const folds=new T.BufferGeometry(),vertices=[],uvs=[],indices=[],colors=[];
      const levels=[[.046,.505,.025],[.067,.513,.029],[.105,.482,.026],[.208,.458,.027],
        [.352,.434,.024],[.518,.409,.021],[.675,.391,.021],[.730,.384,.023],
        [.780,.395,.020],[.876,.414,.016],[.980,.423,.011],[1.034,.421,.008],[1.055,.397,.004]];
      const around=56;
      for(const [row,[y,base,depth]] of levels.entries()){
        for(let j=0;j<=around;j++){
          const a=j/around*Math.PI*2;
          const spiral=a*13+y*.88;
          const ripple=Math.cos(spiral)+.21*Math.sin(a*7+y*3);
          const radius=base+depth*ripple;
          const h=y+(row<3?.012*Math.cos(a*13+.4)*(1-row*.22):.001*Math.sin(spiral));
          vertices.push(...polar(a,radius,h));uvs.push(j/around,row/(levels.length-1));
          const c=new T.Color(0x343044).multiplyScalar(.84+.16*Math.max(0,ripple)+.073*Math.sin(a*3));
          colors.push(...c.toArray());
          if(row>0&&j<around){
            const last=(row-1)*(around+1)+j,next=row*(around+1)+j;
            indices.push(last,next,last+1,last+1,next,next+1);
          }
        }
      }
      folds.setAttribute('position',new T.Float32BufferAttribute(vertices,3));
      folds.setAttribute('uv',new T.Float32BufferAttribute(uvs,2));
      folds.setAttribute('color',new T.Float32BufferAttribute(colors,3));
      folds.setIndex(indices);folds.computeVertexNormals();
      const cloth=K.vcol({roughness:.91,side:T.DoubleSide,emissive:0x392b46,emissiveIntensity:.27});
      instance('Toalhas com treze pregas e bainha ondulada',folds,cloth,tablePlacements);
      const brass=K.mat(0xa98365,{roughness:.44,metalness:.62,emissive:0x654b48,emissiveIntensity:.30});
      const stoneMap=K.canvasTex(256,256,(g,w,h)=>{
        g.fillStyle='#d7c4c2';g.fillRect(0,0,w,h);
        const grain=K.rng(51086);
        for(let i=0;i<45;i++){
          const y=grain()*h,bend=grain()*135-50;
          g.strokeStyle=i%4?'rgba(107,74,89,.19)':'rgba(247,222,206,.50)';
          g.lineWidth=i%4?.45+grain()*1.4:1+grain()*5;
          g.beginPath();g.moveTo(-8,y);g.bezierCurveTo(w*.18,y-bend,w*.55,y+bend,w+8,y-bend*.34);g.stroke();
        }
      });
      const stoneMat=K.texMat(stoneMap,{roughness:.37,emissive:0x786275,emissiveIntensity:.22});
      instance('Tampos circulares de mármore',new T.CylinderGeometry(.408,.403,.027,36).translate(0,tableTop-.0135,0),
        stoneMat,tablePlacements);
      const band=lathe([[.414,1.037],[.426,1.044],[.428,1.055],[.418,1.064],[.408,1.064],
        [.410,1.055],[.409,1.045],[.414,1.037]],36);
      instance('Frisos de latão sob o mármore',band,brass,tablePlacements);
      const pedestal=lathe([[0,0],[.234,0],[.247,.010],[.241,.031],[.199,.051],[.103,.064],
        [.068,.101],[.065,.871],[.114,1.007],[.199,1.031],[0,1.035]],18);
      instance('Bases torneadas sob as toalhas',pedestal,stageBlack,tablePlacements);
      const braid=new T.BufferGeometry(),cordPoints=[],cordFaces=[];
      for(const [row,y] of [.716,.723,.738,.745].entries()){
        const [y0,r0,d0]=levels[y<.730?6:7],[y1,r1,d1]=levels[y<.730?7:8];
        const t=(y-y0)/(y1-y0);
        for(let j=0;j<=around;j++){
          const a=j/around*Math.PI*2,pattern=Math.cos(a*13+y*.88)+.21*Math.sin(a*7+y*3);
          const standOff=row===0||row===3?.003:.008;
          cordPoints.push(...polar(a,r0+(r1-r0)*t+(d0+(d1-d0)*t)*pattern+standOff,y));
          if(row>0&&j<around){
            const lower=(row-1)*(around+1)+j,upper=lower+around+1;
            cordFaces.push(lower,upper,lower+1,lower+1,upper,upper+1);
          }
        }
      }
      braid.setAttribute('position',new T.Float32BufferAttribute(cordPoints,3));
      braid.setIndex(cordFaces);braid.computeVertexNormals();
      instance('Cintas das toalhas de coquetel',braid,stageBrass,tablePlacements);

      const glass=K.mat(0xc3bcdc,{transparent:true,opacity:.42,depthWrite:false,side:T.DoubleSide,
        roughness:.25,metalness:.08});
      const burgundy=K.mat(0x5c414e,{roughness:.76,emissive:0x552e40,emissiveIntensity:.25});
      const glassEdge=K.mat(0xa99fbf,{roughness:.32,metalness:.43});
      const velvetDisk=lathe([[0,0],[.042,0],[.044,.003],[.044,.005],[.042,.007],[0,.007]],18);
      instance('Vinte e sete porta-copos de couro',velvetDisk,burgundy,drinkPlacements);
      const goblet=lathe([[0,.008],[.032,.008],[.037,.011],[.038,.014],[.032,.016],[.009,.017],
        [.005,.023],[.005,.062],[.011,.067],[.027,.076],[.044,.087],[.054,.101],[.055,.108],
        [.052,.109],[.050,.102],[.041,.092],[.026,.082],[.012,.076],[0,.075]],22);
      instance('Vinte e sete taças coupe com interior vazado',goblet,glass,drinkPlacements);
      const lips=lathe([[.052,.107],[.055,.107],[.055,.109],[.052,.110],[.051,.108],[.052,.107]],22);
      instance('Bordas polidas das taças de coquetel',lips,glassEdge,drinkPlacements);
      const drinkGeometry=lathe([[0,.077],[.019,.077],[.030,.083],[.044,.093],
        [.046,.096],[.044,.097],[0,.097]],22);
      const drink=instance('Champanhe e rosé nas taças',drinkGeometry,
        K.mat(0xffffff,{roughness:.37,metalness:.10,emissive:0x946258,emissiveIntensity:.27}),drinkPlacements);
      for(let i=0;i<drink.count;i++)drink.setColorAt(i,new T.Color(i%4===1?0xdd8a87:0xdac18a));
      drink.instanceColor.needsUpdate=true;

      const vaseGeo=lathe([[0,.002],[.058,.002],[.063,.009],[.061,.020],[.048,.046],[.036,.066],
        [.038,.086],[.049,.101],[.047,.111],[.039,.111],[.036,.103],[.031,.086],
        [.031,.069],[.046,.033],[.048,.014],[0,.014]],20);
      const vase=K.mat(0x7c8d9b,{roughness:.36,metalness:.3,emissive:0x4f5268,emissiveIntensity:.31});
      instance('Vasos de cerâmica com gargalo aberto',vaseGeo,vase,vasePlacements);
      const foliage=[],petals=[];
      const flowerCenters=[[-.057,.161,.011],[.050,.184,-.012],[.002,.219,.008]];
      for(const [i,[x,y,z]] of flowerCenters.entries()){
        const end=[x,y,z];
        foliage.push([cord([[0,.054,0],[x*.20,.105,z*.21],[x*.75,y*.86,z*.76],end],.0034,10,5),0x5e784f]);
        for(let side=-1;side<=1;side+=2){
          const leaf=new T.BufferGeometry();
          leaf.setAttribute('position',new T.Float32BufferAttribute([
            0,0,0,.023*side,.018,.009,.031*side,.027,-.003,.057*side,.041,.004,.031*side,.022,-.016
          ],3));
          leaf.setIndex([0,1,2,1,3,2,2,3,4,2,4,0]);leaf.computeVertexNormals();
          foliage.push([leaf.rotateY(i*1.6).translate(x*.55,y*.68,z*.53),i===1?0x789165:0x5f8061]);
        }
        for(let j=0;j<12;j++){
          const angle=j*2.399963+i*.7,spread=.039*Math.sqrt(j/12);
          const centre=[x+Math.sin(angle)*spread,y+.028*Math.sqrt(1-j/13),z+Math.cos(angle)*spread];
          for(let k=0;k<4;k++){
            const petal=new T.BufferGeometry();
            petal.setAttribute('position',new T.Float32BufferAttribute([
              0,0,0,.006,.002,.007,0,.003,.013,-.006,.002,.007,0,.005,.007
            ],3));
            petal.setIndex([0,4,1,1,4,2,2,4,3,3,4,0]);petal.computeVertexNormals();
            const palette=[0xbfa5d0,0xac8ac1,0x816baa,0xd0b5dd,0x9675b1];
            petals.push([petal.rotateX(.18+spread*9).rotateY(angle+k*Math.PI/2)
              .translate(...centre),palette[(j+k+i*2)%5]]);
          }
        }
      }
      instance('Caules e folhas das hortênsias',K.juntar(foliage),
        K.vcol({roughness:.87,side:T.DoubleSide}),vasePlacements);
      instance('Hortênsias em floretes de quatro pétalas',K.juntar(petals),
        K.vcol({roughness:.83,emissive:0x684b7e,emissiveIntensity:.26,side:T.DoubleSide}),vasePlacements);
      const candleGlass=K.mat(0xb49686,{transparent:true,opacity:.41,depthWrite:false,side:T.DoubleSide,
        roughness:.47,emissive:0xb87042,emissiveIntensity:.25});
      const diffuser=lathe([[0,.001],[.034,.001],[.040,.010],[.044,.102],[.040,.106],
        [.037,.101],[.032,.012],[0,.012]],19);
      instance('Copos de vidro fosco das velas',diffuser,candleGlass,candlePlacements);
      const wax=lathe([[0,.012],[.033,.012],[.035,.052],[.030,.061],[0,.061]],16);
      instance('Cera, borda derretida e pavios',K.juntar([[wax,0xd7ab83],
        [new T.CylinderGeometry(.0018,.002,.018,6).translate(0,.068,0),0x514047]]),
        K.vcol({roughness:.86,emissive:0x784c40,emissiveIntensity:.28}),candlePlacements);
      const flameShape=lathe([[0,.071],[.006,.074],[.008,.080],[.006,.089],[.003,.096],[0,.105]],9);
      flameShape.translate(0,-.071,0);
      const flames=instance('Chamas protegidas nos copos',flameShape,K.glow(0xffd393,1.34),candlePlacements);
      flames.frustumCulled=false;
      const frame=new T.Object3D();
      const animate=t=>{
        for(const [i,[x,y,z]] of candlePlacements.entries()){
          frame.position.set(x,y+.071,z);
          frame.rotation.z=.17*Math.sin(t*6.9+i*2.43);
          frame.scale.set(1+.11*Math.sin(t*7.2+i),.93+.15*Math.sin(t*9.87+i*.81),1);
          frame.updateMatrix();flames.setMatrixAt(i,frame.matrix);
        }
        flames.instanceMatrix.needsUpdate=true;
      };
      animate(0);K.tick((dt,t)=>animate(t));
    }

    const contactShadows=K.inst(contactSource.geometry,contactSource.material,terraceContacts,{cast:false});
    contactShadows.name='Sombras de contato do mobiliário e das floreiras';
    contactShadows.renderOrder=contactSource.renderOrder;

    [[-4.2, -2.4], [-4.0, 0.6], [-4.3, 2.4], [4.0, -6.4], [4.2, -3.0], [4.2, 0.2], [4.6, 4.4], [-5.6, 5.6], [-7.4, 6.2], [-3.9, -7.6], [6.6, -5.2], [9.0, -5.4], [-9.6, 2.8], [-8.0, -0.4], [12.0, 1.4], [-2.4, 5.8], [2.4, 5.8]].forEach(([x, z]) => K.slot(x, z, x + (R() - 0.5) * 2, z + (R() - 0.5) * 2, 'talk'));
    // passarela: modelos em pose
    [-6.6, -4.2, -1.8, 0.6].forEach(z => K.slot(0, z, 0, z + 5, 'view', 1));

    // Fumaça presa à boca dos dutos mais próximos.
    const puffs=[];
    for(const [x,y,z] of smokeSources)for(let i=0;i<4;i++){
      const sprite=new T.Sprite(new T.SpriteMaterial({map:K.radialTex,color:0x8a90a8,transparent:true,
        opacity:.24,depthWrite:false}));
      sprite.name='Vapor levado pelo vento nas chaminés';
      K.root.add(sprite);
      puffs.push({sprite,x,y,z,start:i/4});
    }
    K.tick((dt,time)=>{
      for(const {sprite,x,y,z,start} of puffs){
        const age=(time*.16+start)%1;
        sprite.position.set(x+age*1.19,y+age*1.97,z-age*.54);
        sprite.scale.setScalar(.24+age*1.46);
        sprite.material.opacity=.22*Math.sin(age*Math.PI);
      }
    });
    // Pombos na borda exterior da platibanda, com decolagem por aproximação ou por flashes.
    const bandosP=[
      [-14.95,-6,'z',1.1,5,-.145],[14.95,2.4,'z',.9,4,.145],
      [9.2,10,'x',1,4,.145],[-12.6,10,'x',1,5,.145]
    ].map(([x,z,eixo,r,n,lado])=>K.pombos({x,z,y:.515,eixo,r,lado,larg:.017,n,
      alerta:1,voo:4.5,tam:.95,cor:0x626a7a}));
    const assustaveis=[bandosP[2],bandosP[3]];

    // Gato do telhado vizinho. As patas acompanham a água do telhado e a cauda se dobra continuamente.
    {
      const x=19.15, roofHeight=(px,pz)=>-1.43+roofOn(15,22.7,3.1,px-22.6,pz+1.15);
      const cat=cityPart('Gato tigrado no telhado vizinho',x,roofHeight(x,-1),-1);
      cat.scale.setScalar(1.16);dyn(cat);
      const matte=K.vcol({roughness:.91,emissive:0x655656,emissiveIntensity:.21});
      const fur=K.mat(0x675256,{roughness:.92,emissive:0x58464c,emissiveIntensity:.28});
      const stripe=K.mat(0x463c45,{roughness:.88,emissive:0x483341,emissiveIntensity:.24});
      const cream=K.mat(0xc2a69a,{roughness:.92,emissive:0x947d76,emissiveIntensity:.22});
      const rose=K.mat(0x986e78,{roughness:.83,emissive:0x78505f,emissiveIntensity:.30});
      const pupil=K.mat(0x221d29,{roughness:.52});
      const eye=K.mat(0xb6af67,{roughness:.43,emissive:0xa09c4e,emissiveIntensity:.62});
      const body=cityPart('Tronco, peito e lombo do gato',0,.237,0,cat);
      const ellipse=(width,height,depth,x,y,z,segments=12,rings=8)=>
        new T.SphereGeometry(1,segments,rings).scale(width,height,depth).translate(x,y,z);
      const torso=new T.BufferGeometry(),coatVertices=[],coatUVs=[],coatFaces=[];
      const spine=[
        [-.234,.003,.009,.010],[-.215,.040,.043,.009],[-.187,.065,.062,.006],
        [-.151,.074,.077,.001],[-.102,.077,.071,.006],[-.053,.069,.066,.006],
        [.002,.063,.069,.003],[.047,.068,.080,.002],[.092,.076,.090,.005],
        [.134,.069,.081,.013],[.180,.055,.067,.031],[.214,.046,.052,.044],
        [.238,.027,.035,.049],[.252,.006,.013,.054]
      ];
      const trunkRows=3*(spine.length-1),trunkRing=28;
      const spineAt=(row,key)=>{
        const i=Math.min(spine.length-2,Math.floor(row/3)),t=row/3-i;
        const [a,b,c,d]=[Math.max(0,i-1),i,i+1,Math.min(spine.length-1,i+2)].map(j=>spine[j][key]);
        return .5*(2*b+(c-a)*t+(2*a-5*b+4*c-d)*t*t+(3*b-a-3*c+d)*t*t*t);
      };
      for(let row=0;row<=trunkRows;row++){
        const z=spineAt(row,0),radius=spineAt(row,1),height=spineAt(row,2),mid=spineAt(row,3);
        for(let j=0;j<=trunkRing;j++){
          const a=-Math.PI*.5+j/trunkRing*Math.PI*2;
          coatVertices.push(Math.cos(a)*radius,mid+Math.sin(a)*height,z);
          coatUVs.push(j/trunkRing,row/trunkRows);
          if(row>0&&j<trunkRing){
            const k=(row-1)*(trunkRing+1)+j,l=k+trunkRing+1;
            coatFaces.push(k,k+1,l,k+1,l+1,l);
          }
        }
      }
      torso.setAttribute('position',new T.Float32BufferAttribute(coatVertices,3));
      torso.setAttribute('uv',new T.Float32BufferAttribute(coatUVs,2));
      torso.setIndex(coatFaces);torso.computeVertexNormals();
      const tabby=K.canvasTex(512,512,(g,w,h)=>{
        const coat=g.createLinearGradient(0,0,w,0);
        [[0,'#b5a095'],[.16,'#947d76'],[.34,'#77636a'],[.50,'#60515d'],
          [.66,'#79656b'],[.84,'#9f857d'],[1,'#b5a095']].forEach(([u,color])=>coat.addColorStop(u,color));
        g.fillStyle=coat;g.fillRect(0,0,w,h);
        const thread=K.rng(81652);
        for(let f=0;f<8700;f++){
          g.fillStyle=f%3?'rgba(52,37,51,.12)':'rgba(213,179,162,.14)';
          g.fillRect(thread()*w,thread()*h,1,2+thread()*4);
        }
        g.lineCap='round';g.lineJoin='round';
        for(let i=0;i<7;i++){
          const y=h*(.25+.096*i);
          g.strokeStyle=i%2?'#52434f':'#584852';g.lineWidth=13-i%3*2;
          g.beginPath();
          g.moveTo(w*.15,y+19);g.bezierCurveTo(w*.27,y+22,w*.36,y-17,w*.50,y-10);
          g.bezierCurveTo(w*.62,y-3,w*.72,y+24,w*.85,y+10);g.stroke();
        }
        g.fillStyle='rgba(240,206,185,.17)';
        for(const u of [.06,.94]){
          g.beginPath();g.ellipse(u*w,h*.15,w*.083,h*.115,0,0,2*Math.PI);g.fill();
        }
      });
      K.add(torso,K.texMat(tabby,{roughness:.89,emissive:0x78656b,emissiveIntensity:.25}),
        0,0,0,{parent:body,cast:false}).name='Malha contínua do dorso, peito e quadril';
      K.blob(0,-.014,.30,.49,.62,cat).position.y=.001;
      const head=cityPart('Cabeça articulada com focinho, olhos e bigodes',0,.075,.200,body);
      const furShape=[
        [ellipse(.063,.055,.061,0,.023,.009,15,10),0x847179],
        [ellipse(.064,.041,.047,0,-.002,.023,14,9),0x877478],
        [ellipse(.045,.027,.033,0,-.024,.051,12,8),0xbea298],
        [ellipse(.036,.023,.029,0,-.010,.063,12,8),0xd0b7aa]
      ];
      cityMesh(head,'Crânio, bochechas e queixo claro',furShape,matte);
      const hi={parent:head,cast:false};
      const snout=ellipse(.015,.010,.012,0,.006,.085,12,7);
      K.add(snout,rose,0,0,0,hi).name='Nariz rosado';
      K.add(cord([[0,-.001,.092],[0,-.011,.090],[.016,-.017,.083]],.0025,9,5),stripe,0,0,0,hi);
      K.add(cord([[0,-.011,.090],[-.016,-.017,.083]],.0024,6,5),stripe,0,0,0,hi);
      const tongue=K.add(ellipse(.009,.004,.014,0,0,0,8,5),rose,0,-.026,.100,hi);
      tongue.name='Língua durante a limpeza da pata';tongue.visible=false;
      const ears=[];
      for(const side of [-1,1]){
        const ear=cityPart('Orelha do gato '+(side<0?'esquerda':'direita'),side*.035,.058,-.015,head);
        ear.rotation.z=-side*.19;
        const shape=new T.Shape();
        shape.moveTo(-.026,-.008);shape.quadraticCurveTo(-.023,.021,-.009,.048);
        shape.quadraticCurveTo(-.004,.060,.003,.054);shape.quadraticCurveTo(.028,.032,.030,-.005);
        shape.quadraticCurveTo(.004,-.018,-.026,-.008);shape.closePath();
        const innerShape=new T.Shape();
        innerShape.moveTo(-.017,-.003);innerShape.quadraticCurveTo(-.014,.021,-.003,.043);
        innerShape.quadraticCurveTo(.007,.047,.021,.002);innerShape.quadraticCurveTo(.005,-.008,-.017,-.003);
        const rim=new T.ExtrudeGeometry(shape,{depth:.008,bevelEnabled:true,bevelThickness:.004,
          bevelSize:.004,bevelSegments:1,curveSegments:6});
        K.add(rim,fur,0,0,0,{parent:ear,cast:false});
        K.add(new T.ShapeGeometry(innerShape,6),rose,0,0,.013,{parent:ear,cast:false});
        ears.push(ear);
        const socket=cityPart('Olho verde com pupila vertical',side*.036,.027,.063,head);
        socket.rotation.y=side*.24;
        const ey={parent:socket,cast:false};
        K.add(ellipse(.017,.011,.007,0,0,0,12,8),stripe,0,0,0,ey);
        K.add(ellipse(.014,.009,.006,0,0,.003,12,8),eye,0,0,0,ey);
        K.add(ellipse(.0042,.0084,.0027,0,0,.008,8,7),pupil,0,0,0,ey);
        K.add(ellipse(.0024,.0024,.002,.0035,.0035,.009,6,5),cream,0,0,0,ey);
        const whiskers=[];
        for(let j=0;j<4;j++){
          const d=j-1.5;
          whiskers.push([cord([[side*.026,-.009-d*.006,.079],[side*.057,-.007-d*.010,.080+d*.005],
            [side*(.091+.003*(j%2)),.003-d*.012,.066+d*.012]],.0011,10,4),0xd1bcbc]);
        }
        for(let i=0;i<2;i++){
          whiskers.push([cord([[side*.031,.047,.051],[side*.048,.065,.045-i*.008],
            [side*.062,.080+i*.006,.032]],.0009,8,4),0xb6aaa8]);
        }
        cityMesh(head,'Bigodes das bochechas e das sobrancelhas',whiskers,matte);
        const faceMarks=[];
        for(let j=0;j<3;j++){
          const z=.027+j*.011;
          faceMarks.push([cord([[side*.011,.071-j*.005,z],[side*.032,.063-j*.005,z+.006],
            [side*.053,.045-j*.004,z+.008]],.0033,8,4),0x53434c]);
        }
        cityMesh(head,'Marcas tigradas da testa',faceMarks,matte);
      }

      const upper=new T.LatheGeometry([[0,0],[.025,0],[.027,.17],[.021,.42],[.016,.75],[.015,1],[0,1]]
        .map(a=>new T.Vector2(...a)),9);
      const lower=new T.LatheGeometry([[0,0],[.015,0],[.017,.160],[.013,.58],[.011,.92],[0,1]]
        .map(a=>new T.Vector2(...a)),9);
      const limbs=[];
      for(const hind of [false,true])for(const side of [-1,1]){
        const leg=cityPart((hind?'Pata traseira ':'Pata dianteira ')+(side<0?'esquerda':'direita'),0,0,0,cat);
        const up=K.add(upper,fur,0,0,0,{parent:leg,cast:false});
        const low=K.add(lower,hind?stripe:fur,0,0,0,{parent:leg,cast:false});
        const joint=K.sphere(.0163,hind?stripe:fur,0,0,0,{parent:leg,cast:false},9,6);
        const foot=cityPart('Pé com quatro dedos modelados',0,0,0,leg);
        const footParts=[[ellipse(.021,.016,.032,0,0,.005,11,8),0xb59b91]];
        for(let d=0;d<4;d++){
          const px=(d-1.5)*.009;
          footParts.push([ellipse(.0068,.007,.012,px,-.004,.022-Math.abs(px)*.22,7,5),
            d%2?0xbaa298:0xcbaca3]);
        }
        cityMesh(foot,'Almofada do pé e dedos',footParts,matte);
        limbs.push({hind,side,up,low,joint,foot});
      }
      const start=new T.Vector3(),end=new T.Vector3(),knee=new T.Vector3(),step=new T.Vector3();
      const delta=new T.Vector3(),upAxis=new T.Vector3(0,1,0);
      const pointSegment=(mesh,a,b)=>{
        delta.subVectors(b,a);
        mesh.position.copy(a);
        mesh.scale.y=delta.length();
        mesh.quaternion.setFromUnitVectors(upAxis,delta.normalize());
      };
      const poseLeg=(leg,hip,foot)=>{
        const bend=foot.clone().sub(hip),distance=Math.max(.002,bend.length());
        bend.multiplyScalar(1/distance);
        const a=leg.hind?.116:.109,b=leg.hind?.139:.131;
        const middle=Math.min(a*.999,Math.max(-a*.999,(a*a-b*b+distance*distance)/(2*distance)));
        const height=Math.sqrt(a*a-middle*middle);
        knee.copy(hip).addScaledVector(bend,middle);
        const side=leg.hind?-1:1;
        knee.y-=bend.z*height*side;
        knee.z+=bend.y*height*side;
        pointSegment(leg.up,hip,knee);
        pointSegment(leg.low,knee,foot);
        leg.joint.position.copy(knee);
        leg.foot.position.copy(foot);
      };

      const tail=cityPart('Cauda contínua com anéis de pelagem',0,.032,-.202,body);
      const rings=19,sides=9,vertices=[],colors=[],faces=[];
      for(let u=0;u<=rings;u++){
        const tint=new T.Color(u===rings||u%5===3||u%5===4?0x51434d:0x90777a);
        for(let j=0;j<=sides;j++){
          vertices.push(0,0,0);colors.push(...tint.toArray());
          if(u&&j<sides){
            const k=(u-1)*(sides+1)+j;
            faces.push(k,k+1,k+sides+1,k+1,k+sides+2,k+sides+1);
          }
        }
      }
      const tailGeo=new T.BufferGeometry();
      tailGeo.setAttribute('position',new T.Float32BufferAttribute(vertices,3));
      tailGeo.setAttribute('color',new T.Float32BufferAttribute(colors,3));tailGeo.setIndex(faces);
      const tailMesh=K.add(tailGeo,matte,0,0,0,{parent:tail,cast:false});
      tailMesh.frustumCulled=false;
      const position=tailGeo.attributes.position;
      const tailCenter=(u,t,sit,alarm,out)=>{
        const curl=sit?.168:alarm?.059:.077;
        out.set((.090*Math.sin(t*(alarm?4.2:1.68)-u*2.57)+ (sit?.104:0))*u*u,
          (curl*u+(.095+.022*Math.cos(t*2-u*4))*u*u)*Math.sin(u*1.37)+.018*u,
          -.312*u+(sit?.123:0)*u*u);
        return out;
      };
      const lateral=new T.Vector3(),tangent=new T.Vector3(),vertical=new T.Vector3(),centre=new T.Vector3();
      const setTail=(t,sit,alarm)=>{
        for(let i=0;i<=rings;i++){
          const u=i/rings;
          tailCenter(u,t,sit,alarm,centre);
          tailCenter(Math.min(1,u+.018),t,sit,alarm,end);
          tailCenter(Math.max(0,u-.018),t,sit,alarm,start);
          tangent.subVectors(end,start).normalize();
          lateral.crossVectors(upAxis,tangent).normalize();
          vertical.crossVectors(tangent,lateral);
          const radius=i===rings?.0016:.021*(1-.52*u);
          for(let j=0;j<=sides;j++){
            const a=j/sides*Math.PI*2;
            step.copy(centre).addScaledVector(lateral,Math.cos(a)*radius).addScaledVector(vertical,Math.sin(a)*radius);
            position.setXYZ(i*(sides+1)+j,step.x,step.y,step.z);
          }
        }
        position.needsUpdate=true;tailGeo.computeVertexNormals();
      };

      const rand=K.rng(8808),minimum=-5.3,maximum=3.1,stride=.202,stance=.65;
      let z=-1,direction=1,mode='anda',remaining=6,distanceWalked=0;
      const catScale=cat.scale.x;
      const gaitPhases=[0,.50,.77,.27];
      const animate=(dt,t)=>{
        dt=Math.min(dt,.1);
        const alarm=K.bandos.some(fl=>fl.voando());
        if(!alarm){
          remaining-=dt;
          if(mode==='anda'){
            const before=z;
            z=Math.max(minimum,Math.min(maximum,z+.32*dt*direction));
            distanceWalked+=Math.abs(z-before);
            if((direction>0?z>=maximum:z<=minimum)||remaining<=0){
              mode='senta';remaining=5+rand()*7;
            }
          }else if(remaining<=0){
            remaining=8+rand()*8;
            if(rand()<.50||z>=maximum-.2||z<=minimum+.2)direction=z>(minimum+maximum)*.5?-1:1;
            mode='anda';
          }
        }
        const walking=mode==='anda'&&!alarm,sitting=mode==='senta'&&!alarm;
        const groom=sitting&&t%9<2.2;
        cat.position.set(x,roofHeight(x,z)+.003,z);
        cat.rotation.y=direction>0?0:Math.PI;
        const distance=distanceWalked/(stride*catScale),phase=distance*Math.PI*2;
        body.position.y=alarm?.175:sitting?.192:.234+(walking?.008*Math.cos(phase*2):0);
        body.position.z=sitting?-.046:0;
        body.rotation.x=alarm?-.046:sitting?-.44:.015*Math.sin(phase);
        const side=direction>0?-1:1;
        head.position.y=groom?.044:.075;head.position.z=groom?.222:.200;
        tongue.visible=groom&&Math.sin(t*10.4)>.10;
        head.rotation.set(alarm?-.72:groom?1.08+.105*Math.sin(t*10.4):sitting?.15:.035*Math.sin(phase),
          alarm?side*.56*Math.sin(t*.85):groom?.33:sitting?side*.78+.24*Math.sin(t*.66):.055*Math.sin(phase*.5),0);
        for(const [i,ear] of ears.entries())ear.rotation.y=(i?1:-1)*(alarm?.31:.08*Math.sin(t*2.3+i));
        for(const [i,leg] of limbs.entries()){
          const px=leg.side*(leg.hind?.054:.052),pz=leg.hind?-.146:.127;
          start.set(px,leg.hind?.006:-.015,pz).applyEuler(body.rotation).add(body.position);
          let y=.0165,dz=leg.hind?-.155:.137;
          if(walking){
            const p=(distance+gaitPhases[i])%1;
            if(p<stance)dz+=stride*(stance*.5-p);
            else{
              const v=(p-stance)/(1-stance);
              dz+=stride*stance*(v*v*(3-2*v)-.5);
              y+=Math.sin(v*Math.PI)*.044;
            }
          }else if(sitting){
            dz=leg.hind?-.167:.156;
            if(groom&&i===1){
              y+=.238+.012*Math.sin(t*7.5);
              dz+=.044;
            }
          }else dz+=leg.hind?-.027:.018;
          const platform=roofHeight(x+direction*px*catScale,z+direction*dz*catScale);
          end.set(px,y+(platform-roofHeight(x,z))/catScale,dz);
          poseLeg(leg,start,end);
        }
        setTail(t,sitting,alarm);
      };
      animate(0,0);K.tick(animate);
    }


    // ------------------------------------------------------------ junta as peças estáticas por material (menos draw calls; o WebGL por software agradece)
    if(!window.__noBatch){ const root = K.root; root.updateMatrixWorld(true); const inv = new T.Matrix4().copy(root.matrixWorld).invert(), groups = new Map(), flames = new Set(K.flames);
      root.traverse(o => {
        if (!o.isMesh || o.isInstancedMesh || !o.geometry || !o.geometry.attributes.normal) return;
        for (let q = o; q; q = q.parent) if (q.userData.dyn || !q.visible) return;
        const m = o.material; if (Array.isArray(m) || m.transparent || m.blending !== T.NormalBlending || flames.has(o)) return;
        let key = m.uuid; if (m.isMeshBasicMaterial && !m.map && !m.vertexColors) key = 'b' + m.color.getHexString() + m.toneMapped;
        key += (o.castShadow ? 'c' : '') + (o.receiveShadow ? 'r' : '') + (o.renderOrder || 0);
        if (!groups.has(key)) groups.set(key, { m, list: [] }); groups.get(key).list.push(o);
      });
      const mtx = new T.Matrix4();
      groups.forEach(({ m, list }) => {
        if (list.length < 2) return;
        const uv = list.every(o => o.geometry.attributes.uv), col = !!m.vertexColors;
        const gs = list.map(o => { let g = o.geometry.index ? o.geometry.toNonIndexed() : o.geometry.clone(); mtx.multiplyMatrices(inv, o.matrixWorld); g.applyMatrix4(mtx); return g; });
        let n = 0; gs.forEach(g => n += g.attributes.position.count);
        const pos = new Float32Array(n * 3), nor = new Float32Array(n * 3), uvs = uv ? new Float32Array(n * 2) : null, cs = col ? new Float32Array(n * 3) : null; let k = 0;
        gs.forEach(g => { pos.set(g.attributes.position.array, k * 3); nor.set(g.attributes.normal.array, k * 3); if (uv) uvs.set(g.attributes.uv.array, k * 2); if (col) cs.set(g.attributes.color.array, k * 3); k += g.attributes.position.count; g.dispose(); });
        const out = new T.BufferGeometry(); out.setAttribute('position', new T.BufferAttribute(pos, 3)); out.setAttribute('normal', new T.BufferAttribute(nor, 3)); if (uv) out.setAttribute('uv', new T.BufferAttribute(uvs, 2)); if (col) out.setAttribute('color', new T.BufferAttribute(cs, 3));
        const me = new T.Mesh(out, m); me.castShadow = list[0].castShadow; me.receiveShadow = list[0].receiveShadow; me.renderOrder = list[0].renderOrder; root.add(me);
        list.forEach(o => o.parent.remove(o));
      });
    }
    // ------------------------------------------------------------ luz geral
    K.plight(-7.0, 3.0, 1.0, 0xffd2a8, 1.2, 9);
    K.plight(6.8, 3.0, 3.6, 0xffd2a8, 1.2, 9);
    K.pool(-7.0, 1.0, 3.0, 0xffb880, 0.2); K.pool(6.8, 3.6, 3.0, 0xffb880, 0.2);
    // menos reflexo da sala neutra: à noite a sombra fica no azul do céu e só acende onde há luz
    K.reflexo(0.3);
  },
  // Posto sobre a mansarda do outro lado do bulevar.
  ninho(K,g) {
    const T=K.T;
    const nest=K.group(0,0,0,0,g);nest.name='Posto de zinco e alvenaria de Paris';
    const part=(name,x=0,y=0,z=0,parent=nest)=>{
      const group=K.group(x,y,z,0,parent);group.name=name;return group;
    };
    const merge=(name,parts,material,parent=nest)=>{
      const mesh=K.merge(parts,material,{parent,cast:false});mesh.name=name;return mesh;
    };
    const panel=(parent,w,h,d,x,y,z,material,bevel=.018)=>K.add(
      MIRA_BEVELED_PANEL(T,w,h,d,bevel),material,x,y,z,{parent,cast:false});
    const stock=(w,h,d,x,y,z,tone,r=.016)=>[MIRA_BEVELED_PANEL(T,w,h,d,r).translate(x,y,z),tone];
    const steel=K.vcol({roughness:.64,metalness:.44,emissive:0x50576d,emissiveIntensity:.36});
    const steelBase=K.mat(0x535967,{roughness:.62,metalness:.46,emissive:0x3b4356,emissiveIntensity:.44});
    const limestone=K.mat(0xa49586,{roughness:.92,emissive:0x645a53,emissiveIntensity:.40});
    const slurry=K.mat(0x67504d,{roughness:.98,emissive:0x4d3b39,emissiveIntensity:.38});
    const brick=K.vcol({roughness:.91,emissive:0x6f534a,emissiveIntensity:.38});
    const earthenware=K.mat(0xa96c51,{roughness:.79,emissive:0x71493a,emissiveIntensity:.38});
    const metal=K.mat(0x595768,{roughness:.66,metalness:.59,emissive:0x555969,emissiveIntensity:.38});
    const surface=part('Chapas de zinco dobradas do mirante'),panels=[],joints=[],screws=[];
    const patina=K.canvasTex(256,256,(ctx,w,h)=>{
      const rng=K.rng(17935);
      ctx.fillStyle='#8994a4';ctx.fillRect(0,0,w,h);
      for(let i=0;i<255;i++){
        const x=rng()*w,z=rng()*h,rx=3+rng()*35;
        ctx.fillStyle=i%4?'rgba(64,73,92,.17)':'rgba(154,113,96,.22)';
        ctx.beginPath();ctx.ellipse(x,z,rx,2+rng()*12,rng()*.3,0,Math.PI*2);ctx.fill();
      }
      for(let i=0;i<100;i++){
        const x=rng()*w,y=rng()*h;
        ctx.fillStyle='rgba(234,239,249,.17)';ctx.fillRect(x,y,1+rng()*17,.8);
      }
      K.grain(ctx,w,h,12);
    });
    const sheetMat=K.texMat(patina,{color:0xb6c0d0,vertexColors:true,roughness:.63,metalness:.25,
      relief:.33,emissive:0x475168,emissiveIntensity:.43});
    const colors=[0x8c96a8,0x9a9fb0,0x9899a2,0x8690a0,0x9d9fa8];
    panel(surface,5.56,.203,1.537,0,-.925,-.516,steelBase,.030);
    for(let i=0;i<12;i++){
      const x=(i-5.5)*.455;
      panels.push(stock(.446,.057,1.552,x,-.825,-.517,colors[i%5],.011));
      joints.push(stock(.024,.049,1.553,x-.227,-.817,-.515,0x7e899f,.007));
      joints.push(stock(.017,.014,1.544,x-.225,-.800,-.520,i%3?0x9299ad:0xa5a6ae,.005));
      for(const z of [-1.253,-.503,.208]){
        screws.push([new T.CylinderGeometry(.012,.016,.006,6).translate(x-.176,-.795,z),0x6b6470]);
      }
    }
    const covering=K.juntar(panels),positions=covering.attributes.position,uv=[];
    for(let i=0;i<positions.count;i++)uv.push(positions.getX(i)*.71,positions.getZ(i)*.82);
    covering.setAttribute('uv',new T.Float32BufferAttribute(uv,2));
    K.add(covering,sheetMat,0,0,0,{parent:surface,cast:false}).name='Doze chapas com pátina e riscos';
    merge('Juntas elevadas com dobra superior',joints,steel,surface);
    merge('Parafusos nos grampos das chapas',screws,steel,surface);

    const gutter=part('Calha de zinco com suportes'),trough=new T.Shape();
    trough.moveTo(-.154,.105);trough.quadraticCurveTo(-.137,-.102,0,-.118);
    trough.quadraticCurveTo(.128,-.129,.151,.105);trough.lineTo(.130,.105);
    trough.quadraticCurveTo(.104,-.094,0,-.093);trough.quadraticCurveTo(-.115,-.083,-.132,.104);trough.closePath();
    K.add(new T.ExtrudeGeometry(trough,{depth:5.65,bevelEnabled:false,curveSegments:12})
      .rotateY(-Math.PI*.5),steelBase,2.825,-.962,-1.564,{parent:gutter,cast:false}).name='Calha aberta de ponta a ponta';
    const brackets=[];
    for(let i=0;i<9;i++){
      const x=(i-4)*.621;
      brackets.push(stock(.049,.051,.39,x,-.998,-1.412,0x655e67,.009));
      const strap=new T.TorusGeometry(.151,.009,5,14,Math.PI).rotateX(Math.PI).rotateY(-Math.PI*.5);
      brackets.push([strap.translate(x,-.861,-1.563),0x676977]);
    }
    merge('Nove suportes da calha',brackets,steel,gutter);

    const stack=part('Chaminé de tijolo com três dutos',2.49,0,-.037),rows=[];
    panel(stack,1.14,1.84,.91,0,.123,0,slurry,.027);
    for(let row=0;row<15;row++){
      const y=-.731+row*.119;
      for(const s of [-1,1]){
        const ends=row%2?[-.584,-.446,-.158,.133,.420,.584]:[-.584,-.311,-.012,.276,.584];
        for(let j=0;j<ends.length-1;j++){
          const a=ends[j],b=ends[j+1];
          rows.push(stock(b-a-.013,.105,.049,(a+b)*.5,y,s*.467,
            [0xa27062,0xab7867,0x925f58,0xb08273][(j+row)%4],.009));
        }
        for(let j=0;j<3;j++){
          const z=(j-1)*.299;
          rows.push(stock(.058,.105,.288,s*.562,y,z,(j+row)%5===3?0xb18170:0xa47363,.008));
        }
      }
    }
    merge('Quinze fiadas de tijolo com juntas',rows,brick,stack);
    panel(stack,1.30,.112,1.09,0,1.056,0,limestone,.026);
    panel(stack,1.23,.065,1.02,0,1.129,0,limestone,.018);
    for(const [i,x] of [-.35,0,.35].entries()){
      const h=i===1?.287:.347;
      const profile=[[.102,0],[.107,.034],[.078,h*.72],[.086,h*.87],[.088,h],
        [.067,h],[.061,h*.88],[.061,h*.37],[0,h*.37]];
      K.lathe(profile,earthenware,x,1.149,0,{parent:stack,cast:false},16).name='Pote de terracota vazado '+(i+1);
    }
    const antenna=part('Antena antiga com cabo e isoladores',-2.30,-.772,-.450);
    const stick=(a,b,r,material)=>{
      const start=new T.Vector3(...a),end=new T.Vector3(...b),axis=end.clone().sub(start);
      const angle=new T.Quaternion().setFromUnitVectors(new T.Vector3(0,1,0),axis.clone().normalize());
      const g=new T.CylinderGeometry(r,r,axis.length(),8)
        .applyMatrix4(new T.Matrix4().makeRotationFromQuaternion(angle));
      return K.add(g,material,...start.lerp(end,.5).toArray(),{parent:antenna,cast:false});
    };
    panel(antenna,.212,.053,.178,0,.016,0,steelBase,.018);
    stick([0,.04,0],[0,1.96,0],.020,metal);
    stick([-.403,1.63,-.10],[.428,1.63,.112],.010,metal);
    stick([-.332,1.795,-.085],[.357,1.795,.095],.010,metal);
    for(const t of [-.32,-.21,-.11,.09,.19,.29]){
      stick([t,1.632,t*.253-.15],[t,1.632,t*.253+.15],.008,metal);
      K.sphere(.022,limestone,t,1.797,t*.24,{parent:antenna,cast:false},7,5);
    }
    const cord=new T.CatmullRomCurve3([[.05,1.80,0],[.135,1.46,-.01],[.13,.87,.105],
      [.095,.26,.14],[.21,.05,.24],[.42,.035,.29]].map(a=>new T.Vector3(...a)));
    K.add(new T.TubeGeometry(cord,28,.010,6),steelBase,0,0,0,{parent:antenna,cast:false}).name='Cabo ao longo do mastro';
    K.particles({x0:2.46,x1:2.54,z0:-.07,z1:.01,y0:1.430,y1:1.483,n:10,
      cor:0xa9a1b2,tam:.156,vel:.067,modo:'paira',opacity:.28,parent:nest});
  },
});
