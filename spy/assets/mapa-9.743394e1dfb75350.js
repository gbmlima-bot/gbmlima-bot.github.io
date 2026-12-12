
// ---- 09-marrakech.js
// 09 · Noite no Riad: festa à luz de velas num riad da medina de Marrakech, noite de lua cheia.
// Pátio com fonte de zellige e pétalas de rosa, laranjeiras, galeria de arcos em ferradura, terraço superior com tendas.
// O sniper está no alto do minarete do bairro, do outro lado dos telhados. Djellabas, kaftans e fezes por toda parte:
// é preciso ler cores, objetos e as mudanças que as missões deixam no pátio.
Object.assign(MIRA_CENARIOS[8], {
  id: 'marrakech',
  nome: 'Noite no Riad',
  lugar: 'Riad na medina de Marrakech',
  hora: 'noite de lua cheia',
  resumo: 'Pátio de zellige à luz de velas, fonte com pétalas de rosa, laranjeiras, chá de menta servido do alto, músicos gnawa e um terraço com tendas berberes sob a Koutoubia iluminada.',
  sniper: { pos: [-3, 21.2, 49.3], desc: 'varanda do minarete da mesquita do bairro, do outro lado dos telhados da medina' },
  niveis: [
    { nome: 'pátio do riad', y: 0, x0: -14.5, x1: 14.5, z0: -8.5, z1: 10 },
    { nome: 'terraço superior', y: 3.4, x0: -13.5, x1: 14.3, z0: -12.4, z1: -8.9 },
  ],
  // A rampa termina na soleira em z = -9.2; o último trecho segue reto pelo patamar.
  escadas: [{ de: 0, para: 1, a: [13.4, -2.5], b: [13.4, -9.5], subida: [0, 6.7 / 7], rotulo: 'terraço' }],
  convidados: 28,
  inicio: [-1.6, 3.4, 0],
  ambiente: {
    ceu: ['#050818', '#0e1838', '#23295a', '#5a3e5a'], neblina: [0x141a34, 80, 330], hemi: [0x8ea4d6, 0x4a2a1a, 0.24],
    sol: [0xa8bcff, 0.4, -16, 26, 20], preenche: [0xffa060, 0.24], exposicao: 1.0, bloom: 0.85, semReflexo: true,
  },
  // o que os convidados fazem parados em cada tipo de vaga (anims do jogo: 22 mãos para trás, 23 braços cruzados, 24 esfregando as mãos, 25 reverência)
  rotinas: { view: [22, 0, 0], talk: [4, 4, 4, 25] },
  guardaRoupa: {
    ternos: [[0xf0e6cf, 'djellaba creme'], [0x6a4a32, 'djellaba de lã marrom'], [0x2a3a6a, 'djellaba índigo'], [0x5a6a3a, 'djellaba verde-oliva'], [0x8a8a86, 'djellaba cinza'], [0x3a2a2a, 'djellaba cor de tâmara'], [0x7a1f2a, 'djellaba bordô']],
    vestidos: [[0x0f6a4a, 'kaftan esmeralda'], [0x9a1030, 'kaftan rubi'], [0xe0a020, 'kaftan açafrão'], [0x3a4ad0, 'kaftan azul-majorelle'], [0xb0207a, 'kaftan magenta'], [0x1aa0a0, 'kaftan turquesa'], [0xf2e6c8, 'kaftan marfim bordado'], [0x5a2a7a, 'kaftan ameixa']],
    vestidoChance: 0.48, longo: 0.92, taca: 0.55, tacas: ['tumbler'], drinks: [0xc8962a, 0x9bbf5a, 0xd9a441, 0xb87a30],
    extra(o, r) {
      const pk = (a) => a[Math.floor(r() * a.length)];
      if (!o.dress) {
        o.robe = 'round'; o.robeLong = true; o.pants = o.main; o.shoe = ((o.main ^ o.hair) & 1) ? 0xe9c33b : 0xf0e6cf; o.shoeStyle = 'babouche'; o.bow = false; o.pocket = 0; // djellaba: long robe with sleeves
        const h = r();
        if (h < 0.34) { o.hat = 'fez'; o.hatColor = r() < 0.8 ? 0xa8172a : 0x16161a; o.name += o.hatColor === 0x16161a ? ', fez preto' : ', fez vermelho'; }
        else if (h < 0.54) { o.hat = 'beanie'; o.hatColor = 0xf6f3ec; o.name += ', solidéu branco'; }
        else if (h < 0.72) { o.hat = 'turban'; o.hatColor = pk([0xf0e6cf, 0x1e3a8b, 0xe9a43b, 0x6a1a1a]); o.name += ', turbante'; }
        if (r() < 0.2) { o.sash = 0xd9a441; o.name += ', faixa dourada'; }
        if (r() < 0.3) o.beard = true;
      } else {
        o.robe = 'round'; o.collar = 0xd9a441; // kaftan: sleeves and a gold trimmed neck
        o.accent = 0xd9a441; o.earring = true; o.necklace = r() < 0.75; o.clutch = false; o.shoe = pk([0xd9a441, 0xc9ced6, o.main]); o.shoeStyle = 'babouche';
        if (r() < 0.7) { o.sash = r() < 0.8 ? 0xd9a441 : 0xc9ced6; o.name += o.sash === 0xd9a441 ? ', cinto dourado' : ', cinto prateado'; }
        if (r() < 0.3) { o.scarf = pk([0xf2e6c8, 0xe0a020, 0x1aa0a0, 0xb0207a]); o.name += ', lenço no pescoço'; }
        else if (r() < 0.25) { o.hat = 'turban'; o.hatColor = pk([0xe0a020, 0x9a1030, 0x0f6a4a, 0xf2e6c8]); o.name += ', lenço na cabeça'; }
      }
      // servidores do chá, de fez vermelho e bule (qualquer convidado pode ser sorteado, o agente também)
      if (!o.dress && r() < 0.1) { Object.assign(o, { main: 0xf0e6cf, pants: 0xf0e6cf, shoeStyle: 'babouche', hat: 'fez', hatColor: 0xa8172a, apron: 0x2c6e49, prop: 'teapot', glass: false, glasses: false }); o.name = 'servidor do chá, de fez vermelho, avental verde e bule' + (o.beard ? ', de barba' : ''); }
    },
  },
  elenco: [
    { x: 2.3, z: 2.7, rot: 0.5, anim: 4, fala: 'Bem-vindos ao meu riad. Aqui a noite não tem pressa.', outfit: { dress: false, robe: 'round', robeLong: true, collar: 0xd9a441, shoeStyle: 'babouche', main: 0xf4f1ea, pants: 0xf4f1ea, shirt: 0xf4f1ea, tie: 0xf4f1ea, skin: 3, hair: 0xa9a9a9, hairStyle: 'short', beard: true, hat: 'fez', hatColor: 0xa8172a, shoe: 0xe9c33b, sash: 0xd9a441, name: 'Si Abdellah, o anfitrião, de djellaba branca e fez vermelho' } },
    { x: -3.0, z: -11.75, lv: 1, rot: 0, anim: 7, fala: 'E na noite mil e duas, o sultão percebeu que alguém o observava do minarete…', outfit: { dress: false, robe: 'round', robeLong: true, shoeStyle: 'babouche', main: 0x6a4a2a, pants: 0x6a4a2a, shirt: 0xe8dcc0, tie: 0x6a4a2a, skin: 4, hair: 0xa9a9a9, beard: true, hat: 'turban', hatColor: 0xf0e6cf, scarf: 0xc8962a, prop: 'book', propColor: 0x8a1020, shoe: 0xe9c33b, name: 'Hadj Mbarek, o contador de histórias, de turbante e livro vermelho' } },
    { x: -12.5, z: 7.6, rot: 1.2, anim: 13, fala: 'O oud chora, o guembri responde. E a noite escuta.', outfit: { dress: false, robe: 'round', robeLong: true, fittedSleeves: true, collar: 0xc99b59, shoeStyle: 'babouche', main: 0x1f3a5a, pants: 0x1f3a5a, shirt: 0xf0e6cf, tie: 0x1f3a5a, skin: 5, hair: 0x1a1411, beard: true, hat: 'gnawaCap', hatColor: 0xc8322f, stripes: 0xd9a441, prop: 'oud', shoe: 0xf0e6cf, name: 'Mustapha, tocador de oud, de djellaba índigo e gorro vermelho' } },
    { x: 12.0, z: 6.6, rot: -1.2, anim: 10, fala: 'Cominho, açafrão, ras el hanout… o segredo está na mistura.', outfit: { dress: true, gown: true, robe: 'round', collar: 0xd9a441, shoeStyle: 'babouche', main: 0xb8601e, skin: 4, hair: 0x1a1411, hairStyle: 'bun', hat: 'turban', hatColor: 0xe9a43b, scarf: 0xc8322f, sash: 0xd9a441, necklace: true, earring: true, prop: 'tray', name: 'Lalla Fatima, a vendedora de especiarias, de lenço açafrão e cesto' } },
    { x: 1.0, z: 7.3, rot: 0.2, anim: 3, fala: 'Se o pandeiro parar, alguém aqui está mentindo.', outfit: { dress: true, gown: false, robe: 'round', fittedSleeves: true, collar: 0xd9a441, skirtStyle: 'flared', shoeStyle: 'babouche', main: 0x8a1a6a, skirt: 0xe0307a, sash: 0xd9a441, skin: 2, hair: 0x1a1411, hairStyle: 'long', necklace: true, earring: true, accent: 0xd9a441, prop: 'tambourine', shoe: 0xd9a441, name: 'Yasmina, a dançarina, de saia rodada fúcsia e pandeiro' } },
    { x: -13.75, z: -6.2, rot: 1.57, anim: 6, fala: 'O primeiro copo é amargo como a vida; o terceiro, suave como a morte.', outfit: { dress: false, robe: 'round', robeLong: true, shoeStyle: 'babouche', main: 0xe8dcc0, pants: 0xe8dcc0, shirt: 0xf6f3ec, tie: 0xe8dcc0, skin: 3, hair: 0x1a1411, beard: true, hat: 'beanie', hatColor: 0xf6f3ec, apron: 0x2c6e49, prop: 'teapot', shoe: 0xe9c33b, name: 'Mâalem Driss, o mestre do chá, de solidéu branco e bule de prata' } },
    { x: -13.1, z: 2.5, rot: 0.9, anim: 0, fala: 'Depois da meia-noite, esta porta não abre. Para ninguém.', outfit: { dress: false, robe: 'round', robeLong: true, shoeStyle: 'babouche', main: 0x1a2a5a, pants: 0x16161a, shirt: 0x1a2a5a, tie: 0x1a2a5a, skin: 4, hair: 0x1a1411, beard: true, hat: 'turban', hatColor: 0x1e3a8b, scarf: 0x1e3a8b, sash: 0xc8322f, prop: 'lantern', propColor: 0xffb050, name: 'Brahim, o guarda do portão, de turbante azul e lanterna' } },
    { x: 9.4, z: -11.15, lv: 1, rot: 0.2, anim: 2, fala: 'Este astrolábio é do século XIV. Ou de terça-feira passada.', outfit: { dress: false, main: 0x5a4a3a, pants: 0x3a3028, shirt: 0xe8dcc0, tie: 0x8a3a22, skin: 1, hair: 0xa9a9a9, hairStyle: 'short', hat: 'fedora', hatColor: 0x6a5a40, hatBand: 0x2a1a10, glasses: 'round', prop: 'magnifier', name: 'Monsieur Haddad, o antiquário, de óculos redondos e lupa' } },
  ],
  missoes: [
    { k: 'chave', label: 'Trocar a chave na fonte de zellige', where: 'fonte, no centro do pátio', s: [0, 2.75], l: [0, 0.4] },
    { k: 'tapete', label: 'Marcar o tapete certo', where: 'varal de tapetes, à direita', s: [12.6, 1.1], l: [13.9, 1.1] },
    { k: 'lanterna', label: 'Apagar a lanterna perfurada', where: 'arco central da galeria, no fundo', s: [0, -7.4], l: [0, -8.75] },
    { k: 'bule', label: 'Trocar o bule do mestre do chá', where: 'balcão do chá, à esquerda', s: [-11.75, -4.4], l: [-12.7, -4.95] },
    { k: 'mapa', label: 'Esconder o mapa no tajine', where: 'mesa baixa de jantar, à direita', s: [8.6, -4.55], l: [8.6, -5.8] },
    { k: 'porta', label: 'Destrancar a porta cravejada', where: 'portão do riad, à esquerda', s: [-13.5, 4.2], l: [-14.6, 4.2] },
    { k: 'petalas', label: 'Soltar as pétalas do terraço', where: 'parapeito do terraço superior', s: [-7, -9.5], l: [-7, -8.7], lv: 1 },
    { k: 'incenso', label: 'Acender o incensário de latão', where: 'terraço superior, ao centro', s: [4.0, -10.85], l: [4.0, -12.0], lv: 1 },
    { k: 'paprica', label: 'Derrubar a pirâmide de páprica', where: 'banca de especiarias, à direita', s: [12.2, 8.6], l: [13.6, 8.6] },
  ],
  build(K) {
    const T = K.T, M = K.M, R = K.r, PI = Math.PI, L1 = 3.4;
    const pk = (a) => a[Math.floor(R() * a.length)];
    // ------------------------------------------------------------ materiais
    const plaster = K.mat(0xd99a6c, { roughness: 0.92 }), plasterLt = K.mat(0xecd3ad, { roughness: 0.9 }), terra = K.mat(0xb4613d, { roughness: 0.95 }), terraDk = K.mat(0x8a4429, { roughness: 0.95 });
    const cedar = K.mat(0x6a3e22, { roughness: 0.6 }), cedarDk = K.mat(0x3e2414, { roughness: 0.65 }), marble = K.mat(0xf0e8da, { roughness: 0.3 });
    const brass = K.metal(0xc89a3a, 0.3), copper = K.metal(0xb8693a, 0.35), silver = K.silver, iron = K.iron;
    const greenTile = K.mat(0x1f6a4a, { roughness: 0.25, metalness: 0.1 }), soil = M.soil;
    const leathers = [0xa8642a, 0x8a2a1a, 0xd9a441, 0x3a5a3a, 0xe0cfa8, 0x6a2a4a].map(c => K.mat(c, { roughness: 0.65 }));
    const fabric = (c) => K.mat(c, { roughness: 0.92 });

    // ------------------------------------------------------------ texturas desenhadas à mão
    // zellige: estrelas de 8 pontas, cruzes e losangos, com rejunte e brilho de esmalte
    const zelTex = (pal, n, rep, seed) => K.canvasTex(512, 512, (g, w, h) => {
      const r = K.rng(seed), s = w / n;
      g.fillStyle = pal[5] || '#efe6d2'; g.fillRect(0, 0, w, h);
      const poly = (cx, cy, pts, col) => { g.fillStyle = col; g.beginPath(); pts.forEach(([a, rr], i) => { const x = cx + Math.cos(a) * rr, y = cy + Math.sin(a) * rr; if (i) g.lineTo(x, y); else g.moveTo(x, y); }); g.closePath(); g.fill(); g.strokeStyle = 'rgba(40,28,18,.6)'; g.lineWidth = 2; g.stroke(); };
      const star = (cx, cy, r1, r2, col, rot = 0) => poly(cx, cy, Array.from({ length: 16 }, (_, k) => [rot + k * PI / 8, k % 2 ? r2 : r1]), col);
      for (let i = 0; i <= n; i++) for (let j = 0; j <= n; j++) { star(i * s, j * s, s * 0.36, s * 0.24, (i + j) % 2 ? pal[1] : pal[2]); star(i * s, j * s, s * 0.15, s * 0.1, pal[3], PI / 8); }
      for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) {
        const cx = (i + 0.5) * s, cy = (j + 0.5) * s;
        poly(cx, cy, [[0, s * 0.19], [PI / 2, s * 0.19], [PI, s * 0.19], [PI * 1.5, s * 0.19]], pal[0]);
        for (let k = 0; k < 4; k++) { const a = k * PI / 2 + PI / 4; poly(cx + Math.cos(a) * s * 0.27, cy + Math.sin(a) * s * 0.27, [[a, s * 0.07], [a + PI / 2, s * 0.045], [a + PI, s * 0.07], [a - PI / 2, s * 0.045]], pal[4]); }
      }
      for (let k = 0; k < 500; k++) { g.fillStyle = `rgba(255,255,255,${r() * 0.09})`; g.fillRect(r() * w, r() * h, 3 + r() * 12, 2 + r() * 5); }
    }, rep);
    const PAL_F = ['#1f4f8a', '#1d6a4a', '#f2ead8', '#c8902a', '#1a1a1a'];
    const PAL_D = ['#f2ead8', '#1d6a4a', '#1f4f8a', '#1a1a1a', '#c8902a'];
    const PAL_W = ['#c8902a', '#1a1a1a', '#1d6a4a', '#f2ead8', '#1f4f8a', '#e9dcc0'];
    const zelMat = (pal, rep, seed, o = {}) => K.texMat(zelTex(pal, 4, rep, seed), Object.assign({ roughness: 0.28, metalness: 0.05, envMapIntensity: 0.7 }, o));
    // piso: bejmat (tijolinhos esmaltados) em trama de cesto
    const floorTex = K.canvasTex(1024, 1024, (g, w, h) => {
      const c = 48, n = w / c;
      for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) {
        const hz = (i + j) % 2;
        for (let k = 0; k < 2; k++) {
          const v = R(), col = `rgb(${178 + v * 32 | 0},${108 + v * 24 | 0},${74 + v * 20 | 0})`; g.fillStyle = col;
          if (hz) g.fillRect(i * c + 1, j * c + k * c / 2 + 1, c - 2, c / 2 - 2); else g.fillRect(i * c + k * c / 2 + 1, j * c + 1, c / 2 - 2, c - 2);
        }
      }
      for (let k = 0; k < 2500; k++) { g.fillStyle = `rgba(${R() < 0.5 ? '255,240,220' : '80,40,20'},${R() * 0.07})`; g.fillRect(R() * w, R() * h, 2 + R() * 6, 2 + R() * 6); }
      K.grain(g, w, h, 8);
    }, [9, 6]);
    floorTex.rotation = PI / 4; floorTex.center.set(0.5, 0.5);
    // madeira cravejada das portas
    const doorTex = K.canvasTex(256, 512, (g, w, h) => {
      g.fillStyle = '#5a3418'; g.fillRect(0, 0, w, h);
      for (let x = 0; x < w; x += 32) { g.fillStyle = `rgba(0,0,0,${0.15 + R() * 0.2})`; g.fillRect(x, 0, 3, h); for (let k = 0; k < 14; k++) { g.strokeStyle = `rgba(${R() < 0.5 ? '120,70,30' : '40,20,10'},.35)`; g.beginPath(); const xx = x + 4 + R() * 26; g.moveTo(xx, 0); g.bezierCurveTo(xx + 4, h * 0.3, xx - 4, h * 0.6, xx + 2, h); g.stroke(); } }
      g.strokeStyle = '#b8893a'; g.lineWidth = 10; g.strokeRect(10, 10, w - 20, h - 20); g.lineWidth = 6; g.strokeRect(40, 60, w - 80, h - 140);
      for (let y = 30; y < h; y += 44) for (let x = 26; x < w; x += 51) { const gr = g.createRadialGradient(x - 2, y - 2, 1, x, y, 8); gr.addColorStop(0, '#fff0b0'); gr.addColorStop(0.4, '#d4a04a'); gr.addColorStop(1, '#4a3010'); g.fillStyle = gr; g.beginPath(); g.arc(x, y, 7, 0, 7); g.fill(); }
      g.strokeStyle = '#d4a04a'; g.lineWidth = 5; g.beginPath(); g.arc(w / 2, h * 0.52, 22, 0, 7); g.stroke();
    });
    const doorMat = K.texMat(doorTex, { roughness: 0.55, metalness: 0.15 });
    // Máscara da luz projetada pelos recortes de estrela e losango das lanternas.
    const projTex=K.canvasTex(256,256,(g,w,h)=>{
      const cx=w*.5,cy=h*.5,rng=K.rng(281);
      const warm=g.createRadialGradient(cx,cy,0,cx,cy,w*.485);
      for(const [r,a] of [[0,.47],[.17,.23],[.42,.078],[.74,.035],[1,0]]){
        warm.addColorStop(r,'rgba(255,224,189,'+a+')');
      }
      g.fillStyle=warm;g.fillRect(0,0,w,h);
      for(let ring=1;ring<=8;ring++){
        const slots=8+ring*5,radius=9+ring*13.2,alpha=(1-ring/9.5)**1.19;
        for(let i=0;i<slots;i++){
          const yaw=i*2*PI/slots+ring*.27,rr=radius+2.5*(rng()-.5);
          const x=cx+Math.cos(yaw)*rr,y=cy+Math.sin(yaw)*rr;
          const size=(1.94+ring*.43)*(.83+rng()*.31),star=(i+ring)%4!==0;
          const sides=star?8:4;
          g.beginPath();
          for(let k=0;k<sides;k++){
            const phi=k*2*PI/sides+yaw,outer=(star&&k%2)?size*.40:size;
            const p=x+Math.cos(phi)*outer,q=y+Math.sin(phi)*outer;
            if(k===0)g.moveTo(p,q);else g.lineTo(p,q);
          }
          g.closePath();
          g.fillStyle='rgba(255,236,205,'+(alpha*(.76+rng()*.19))+')';g.fill();
        }
      }
    });
    const projectionDisc=new T.CircleGeometry(.5,40).rotateX(-PI/2);
    const projPool=(x,z,r,color,k,y=.026)=>{
      const material=new T.MeshBasicMaterial({map:projTex,color:new T.Color(color).multiplyScalar(k),
        transparent:true,blending:T.AdditiveBlending,depthWrite:false,toneMapped:false});
      const m=K.add(projectionDisc,material,x,y,z,{s:[r*2,1,r*2],ry:R()*3,cast:false,recv:false});
      m.name='Projeção radial de estrela e losango';m.renderOrder=2;m.userData.noCol=true;
      m.raycast=()=>{};
      return m;
    };
    // tapetes berberes
    const rugDraw = (style, seed) => (g, w, h) => {
      const r = K.rng(seed);
      if (style === 'beni') {
        g.fillStyle = '#ece3cf'; g.fillRect(0, 0, w, h);
        for (let k = 0; k < 4000; k++) { g.fillStyle = `rgba(${200 + r() * 50 | 0},${190 + r() * 45 | 0},${165 + r() * 40 | 0},.6)`; g.fillRect(r() * w, r() * h, 2, 5); }
        g.strokeStyle = '#2b2420'; g.lineWidth = w * 0.022; g.lineJoin = 'round'; const s = w / 3.5;
        for (let k = -h; k < w + h; k += s) for (const sg of [1, -1]) { g.beginPath(); for (let y = 0; y <= h; y += 16) g.lineTo(k + sg * y + (r() - 0.5) * 7, y); g.stroke(); }
      } else if (style === 'kilim') {
        const base = pk(['#9a2a22', '#7a1a1a', '#b8401e']), cols = ['#1a1a2a', '#f0a030', '#efe4cc', '#2a4a8a', '#d86a2a', '#3a6a3a'];
        g.fillStyle = base; g.fillRect(0, 0, w, h); const bh = h / (5 + Math.floor(r() * 4));
        for (let y = bh * 0.4; y < h - bh * 0.6; y += bh) {
          const c1 = cols[Math.floor(r() * cols.length)], c2 = cols[Math.floor(r() * cols.length)];
          g.fillStyle = c1; g.fillRect(0, y, w, bh * 0.14); g.fillRect(0, y + bh * 0.86, w, bh * 0.14);
          const n = 5 + Math.floor(r() * 5), s = w / n;
          for (let k = 0; k < n; k++) { const cx = (k + 0.5) * s, cy = y + bh / 2; g.fillStyle = k % 2 ? c2 : c1; g.beginPath(); g.moveTo(cx, cy - bh * 0.32); g.lineTo(cx + s * 0.42, cy); g.lineTo(cx, cy + bh * 0.32); g.lineTo(cx - s * 0.42, cy); g.fill(); g.fillStyle = base; g.fillRect(cx - 4, cy - 4, 8, 8); }
        }
        g.strokeStyle = '#1a1a2a'; g.lineWidth = 10; g.strokeRect(8, 8, w - 16, h - 16);
      } else if (style === 'azilal') {
        g.fillStyle = '#efe4cc'; g.fillRect(0, 0, w, h); const cols = ['#d23a2a', '#f08a24', '#2a5aa8', '#e85a9a', '#f2c230', '#2a8a6a'];
        for (let k = 0; k < 3000; k++) { g.fillStyle = `rgba(255,255,255,${r() * 0.3})`; g.fillRect(r() * w, r() * h, 2, 4); }
        for (let k = 0; k < 24; k++) { g.save(); g.translate(r() * w, r() * h); g.rotate(r() * 3); g.fillStyle = cols[k % cols.length]; const s = 20 + r() * 60; if (r() < 0.5) g.fillRect(-s / 2, -s / 4, s, s / 2); else { g.beginPath(); g.moveTo(0, -s / 2); g.lineTo(s / 3, 0); g.lineTo(0, s / 2); g.lineTo(-s / 3, 0); g.fill(); } g.restore(); }
        g.strokeStyle = '#1a1a1a'; g.lineWidth = 3; for (let k = 0; k < 7; k++) { g.beginPath(); let x = r() * w, y = r() * h; g.moveTo(x, y); for (let q = 0; q < 6; q++) { x += (r() - 0.5) * 120; y += (r() - 0.3) * 60; g.lineTo(x, y); } g.stroke(); }
      } else {
        for (let y = 0; y < h; y += 7) for (let x = 0; x < w; x += 9) { const zone = Math.floor(x / 90 + Math.sin(y / 40) * 0.6) + Math.floor(y / 70) * 3; const hue = (zone * 67) % 360; g.fillStyle = `hsl(${hue + r() * 20},${55 + r() * 25}%,${40 + r() * 22}%)`; g.fillRect(x + (r() - 0.5) * 3, y, 9, 7); }
      }
      weave(g,w,h,seed);K.grain(g,w,h,9);
    };
    let wovenStamp,wovenNormals;
    const weave=(g,w,h,seed)=>{
      if(!wovenStamp){
        wovenStamp=K.canvasTex(72,66,(brush,width,height)=>{
          const r=K.rng(1799);
          brush.lineWidth=.75;
          for(let y=1;y<height;y+=3){
            brush.strokeStyle=y%2?'rgba(241,229,207,.19)':'rgba(44,28,27,.18)';
            brush.beginPath();
            for(let x=1;x<width;x+=6){
              const yy=y+r()*.7;
              brush.moveTo(x,yy);brush.lineTo(x+3+r()*2,yy);
            }
            brush.stroke();
          }
          brush.strokeStyle='rgba(243,231,205,.11)';
          for(let x=1;x<width;x+=6){
            brush.beginPath();brush.moveTo(x,0);brush.lineTo(x+.85,height);brush.stroke();
          }
        }).image;
      }
      const x=seed%19,y=seed%13;
      g.save();g.translate(x,y);g.fillStyle=g.createPattern(wovenStamp,'repeat');
      g.fillRect(-x,-y,w,h);g.restore();
    };
    const sharedWeaveRelief=()=>{
      if(!wovenNormals){
        const height=K.canvasTex(64,64,(g,w,h)=>{
          g.fillStyle='#777';g.fillRect(0,0,w,h);
          for(let y=0;y<h;y+=8)for(let x=0;x<w;x+=8){
            const horizontal=(x+y)%16===0;
            g.fillStyle='#8b8b8b';
            g.fillRect(x+(horizontal?0:2),y+(horizontal?2:0),horizontal?8:4,horizontal?4:8);
            g.fillStyle='#a1a1a1';
            g.fillRect(x+(horizontal?0:3),y+(horizontal?3:0),horizontal?8:2,horizontal?2:8);
          }
        },[8,10]);
        wovenNormals=MIRA_SURFACE_NORMAL(T,height);
      }
      return wovenNormals;
    };
    const fabricEnds=[0xcebc9d,0xe3d1b1,0xa58d71,0xf1e4cc];
    const strandMat=K.vcol({roughness:.93,emissive:0x65584f,emissiveIntensity:.30});
    const rugSurface=(style,seed,w,h,floor=false)=>{
      const tex=K.canvasTex(w,h,rugDraw(style,seed));
      const finish={roughness:.89,emissive:0x6c5450,emissiveIntensity:.18};
      return floor?K.texMat(tex,{...finish,normalMap:sharedWeaveRelief(),
        normalScale:new T.Vector2(.36,.36),polygonOffset:true,polygonOffsetFactor:-1,polygonOffsetUnits:-2}):
        K.texMat(tex,{...finish,relief:.38});
    };
    const textile=(width,height,hanging)=>{
      const uCount=Math.max(12,Math.round(width*(hanging?11:8)));
      const vCount=hanging?23:Math.max(8,Math.round(height*5));
      const thick=hanging?.014:.006;
      const shape=(u,v)=>{
        const x=(u-.5)*width+.011*Math.sin(v*15+u*11)*Math.abs(2*u-1)**6;
        const y=-v*height+(hanging?.017:.012)*Math.sin(u*19+v*3)*Math.abs(2*v-1)**4;
        const waves=hanging?
          (.038*Math.sin(u*22)+.016*Math.sin(u*10-v*6))*Math.sin(v*2.2)+.009*Math.sin(v*13):
          .0013*Math.sin(v*10+u*8)+.0006*Math.cos(u*18-v*8);
        return [x,y,waves];
      };
      const positions=[],uv=[],faces=[];
      const row=uCount+1,sheet=row*(vCount+1);
      for(const side of [1,-1])for(let j=0;j<=vCount;j++)for(let i=0;i<=uCount;i++){
        const u=i/uCount,v=j/vCount,[x,y,z]=shape(u,v);
        positions.push(x,y,z+side*thick*.5);uv.push(u,1-v);
        if(i===uCount||j===vCount)continue;
        const a=j*row+i+(side>0?0:sheet);
        if(side>0)faces.push(a,a+row,a+1,a+1,a+row,a+row+1);
        else faces.push(a,a+1,a+row,a+1,a+row+1,a+row);
      }
      const border=[];
      for(let i=uCount;i>=0;i--)border.push(i);
      for(let j=1;j<=vCount;j++)border.push(j*row);
      for(let i=1;i<=uCount;i++)border.push(vCount*row+i);
      for(let j=vCount-1;j>=1;j--)border.push(j*row+uCount);
      for(let i=0;i<border.length;i++){
        const a=border[i],b=border[(i+1)%border.length];
        faces.push(a,a+sheet,b,b,a+sheet,b+sheet);
      }
      const cloth=new T.BufferGeometry();
      cloth.setAttribute('position',new T.Float32BufferAttribute(positions,3));
      cloth.setAttribute('uv',new T.Float32BufferAttribute(uv,2));
      cloth.setIndex(faces);cloth.computeVertexNormals();
      const thread=(s,r,segments=6,sides=5)=>new T.TubeGeometry(new T.CatmullRomCurve3(
        s.map(p=>new T.Vector3(...p))),segments,r,sides);
      const hem=[],fringes=[];
      for(const v of [0,1]){
        const seam=Array.from({length:uCount+1},(_,i)=>shape(i/uCount,v));
        hem.push([thread(seam,hanging?.007:.004,uCount),0xb39a79]);
        const count=Math.ceil(width/(hanging?.039:.070));
        for(let i=0;i<count;i++){
          const u=(i+.5)/count,[x,y,z]=shape(u,v);
          const sign=v===0?1:-1,phase=i*1.91+v;
          const length=(hanging?.080:.055)+.022*Math.sin(phase)+.019*Math.cos(phase*2);
          for(let k=0;k<2;k++){
            const drift=(k-.5)*.012;
            fringes.push([thread([[x,y,z],[x+drift,y+sign*length*.40,z+.005],
              [x+drift*2.8+.008*Math.sin(phase),y+sign*length,z+.003*Math.cos(phase)]],
              hanging?.0027:.002,hanging?4:2,hanging?4:3),fabricEnds[(i+k+(v===0?0:1))%4]]);
          }
        }
      }
      const edge=K.juntar(hem),threads=K.juntar(fringes);
      return {cloth,edge,threads,point:shape};
    };
    let rugN=0;
    const rug=(x,z,w,d,style,o={})=>{
      const index=rugN++;
      const model=textile(w,d,false),baseY=o.y??.004*(index%4);
      const group=part('Tapete tecido no piso '+(index+1)+' · '+style,x,.012+baseY,z,o.parent);
      group.rotation.y=o.ry||0;
      const flat=geo=>geo.translate(0,d*.5,0).rotateX(-PI/2);
      const cloth=attach(group,'Tecido com bordas fechadas',flat(model.cloth),
        rugSurface(style,300+index*17,512,Math.round(512*d/w),true));
      attach(group,'Bainhas em cordão',flat(model.edge),strandMat);
      attach(group,'Fios físicos das franjas',flat(model.threads),strandMat);
      return cloth;
    };

    // Taipa com grão mineral e zonas de desgaste entre os vãos.
    const wallSkin=K.canvasTex(384,192,(c,w,h)=>{
      const rand=K.rng(77);
      const blend=c.createLinearGradient(0,0,0,h);
      blend.addColorStop(0,'#b0654e');blend.addColorStop(.53,'#bd785e');blend.addColorStop(1,'#a86452');
      c.fillStyle=blend;c.fillRect(0,0,w,h);
      for(let i=0;i<530;i++){
        const x=rand()*w,y=rand()*h;
        c.fillStyle=i%3?'rgba(72,43,55,.10)':'rgba(249,184,145,.17)';
        c.fillRect(x,y,1+rand()*8,.5+rand()*3);
      }
      for(let i=0;i<67;i++){
        const x=rand()*w,y=rand()*h;
        c.strokeStyle='rgba(87,53,57,'+(.04+rand()*.09)+')';c.lineWidth=1+rand()*2;
        c.beginPath();c.moveTo(x,y);c.lineTo(x+6+rand()*17,y+rand()*1.8);c.stroke();
      }
    },[7,2]);
    const backWallMat=K.texMat(wallSkin,{color:0xbf8f81,roughness:.88,relief:.43,
      emissive:0xa26559,emissiveIntensity:.39});
    // casas da medina: reboco ocre/rosado com janelinhas
    const medTex = (base, seed, lit = 0.25) => K.canvasTex(128, 256, (g, w, h) => {
      const r = K.rng(seed); g.fillStyle = base; g.fillRect(0, 0, w, h);
      for (let k = 0; k < 600; k++) { g.fillStyle = `rgba(${r() < 0.5 ? '255,220,190' : '60,30,20'},${r() * 0.12})`; g.fillRect(r() * w, r() * h, 2 + r() * 6, 2 + r() * 6); }
      for (let j = 0; j < 5; j++) for (let i = 0; i < 3; i++) { if (r() < 0.45) continue; const x = 12 + i * 40 + r() * 6, y = 20 + j * 48, on = r() < lit; g.fillStyle = on ? (r() < 0.5 ? '#ffc070' : '#ffdca0') : '#1a120e'; g.beginPath(); g.moveTo(x, y + 22); g.lineTo(x, y + 7); g.arc(x + 7, y + 7, 7, PI, 0); g.lineTo(x + 14, y + 22); g.fill(); if (r() < 0.4) { g.fillStyle = 'rgba(40,90,60,.9)'; g.fillRect(x - 2, y + 22, 18, 3); } }
    });
    const medMats = [['#9a5a3e', 1], ['#a8704e', 2], ['#8a4a32', 3], ['#b08060', 4], ['#985040', 5], ['#7a4430', 6]].map(([c, s]) => { const t = medTex(c, s); return new T.MeshStandardMaterial({ map: t, emissiveMap: t, emissive: 0xffffff, emissiveIntensity: 0.22, roughness: 0.95 }); });

    // ------------------------------------------------------------ helpers de objetos
    const candleList = [], flameAt = [];
    const candles = (x, z, n = 3, y = 0, spread = 0.1, pool = true) => { for (let k = 0; k < n; k++) { const a = k * 2.4 + R(), d = k ? spread : 0, cx = x + Math.cos(a) * d, cz = z + Math.sin(a) * d, h = 0.08 + R() * 0.2; candleList.push([cx, y, cz, 0, [1, h / 0.2, 1]]); flameAt.push(K.flame(cx, y + h + 0.004, cz, 0.016 + R() * 0.006)); } if (pool) K.pool(x, z, 0.55, 0xffb050, 0.34, y + 0.02); };
    const lanternModels=new Map();
    const lanternModel=(detail)=>{
      if(lanternModels.has(detail))return lanternModels.get(detail);
      const sides=8,half=PI/sides;
      const contour=[[.018,.070],[.055,.105],[.122,.148],[.202,.176],[.270,.167],
        [.339,.126],[.392,.083],[.414,.068]];
      const radius=y=>{
        for(let i=1;i<contour.length;i++){
          const [start,a]=contour[i-1],[end,b]=contour[i];
          if(y<=end)return a+(b-a)*Math.max(0,(y-start)/(end-start));
        }
        return contour.at(-1)[1];
      };
      const layers=[[.047,.119],[.119,.198],[.198,.276],[.276,.348],[.348,.397]];
      const shell=[],hardware=[];
      const lathe=(rows,n=24)=>new T.LatheGeometry(rows.map(p=>new T.Vector2(...p)),n);
      let piercings=0;
      for(let i=0;i<sides;i++){
        const angle=(i+.5)*PI*2/sides;
        for(let row=0;row<layers.length;row++){
          const [low,high]=layers[row],panel=new T.Shape();
          panel.moveTo(-.5,low);panel.lineTo(.5,low);panel.lineTo(.5,high);
          panel.lineTo(-.5,high);panel.closePath();
          const hole=(x,y,rx,ry,star)=>{
            const outline=new T.Path();
            const count=star?16:4;
            for(let j=0;j<count;j++){
              const a=j/count*2*PI,r=star&&j%2?.54:1;
              const p=[x+rx*Math.cos(a)*r,y+ry*Math.sin(a)*r];
              if(j)outline.lineTo(...p);else outline.moveTo(...p);
            }
            outline.closePath();panel.holes.push(outline);piercings++;
          };
          if(detail){
            hole(0,(low+high)*.5,.238,(high-low)*.323,true);
            hole(-.347,low+(high-low)*.61,.067,(high-low)*.123,false);
            hole(.347,low+(high-low)*.39,.067,(high-low)*.123,false);
          }else{
            hole(0,(low+high)*.5,.293,(high-low)*.325,row<4&&row>0);
          }
          const surface=new T.ExtrudeGeometry(panel,{depth:.0039,bevelEnabled:false,curveSegments:1});
          const vertices=surface.attributes.position;
          for(let j=0;j<vertices.count;j++){
            const y=vertices.getY(j),r=radius(y);
            const x=vertices.getX(j)*r*Math.sin(half)*2,z=r*Math.cos(half)+vertices.getZ(j);
            vertices.setXYZ(j,Math.cos(angle)*x+Math.sin(angle)*z,y,-Math.sin(angle)*x+Math.cos(angle)*z);
          }
          surface.computeVertexNormals();
          shell.push([surface,(row+i)%4===0?0xb88749:(row+i)%4===1?0x98653b:0xa97440]);
        }
        const seam=contour.map(([y,r])=>new T.Vector3(Math.sin(i*PI/4)*r,y,Math.cos(i*PI/4)*r));
        hardware.push([new T.TubeGeometry(new T.CatmullRomCurve3(seam),16,.0049,5),0xc79558]);
      }
      for(const y of [.042,.120,.198,.277,.349,.402]){
        const r=radius(y);
        hardware.push([lathe([[r-.004,y-.004],[r+.008,y-.004],[r+.009,y+.004],[r-.004,y+.004]],8),0xbc8a4d]);
      }
      hardware.push([lathe([[0,0],[.078,0],[.083,.008],[.079,.020],[.071,.028],[.059,.037],
        [0,.037]],16),0xb58850]);
      hardware.push([lathe([[.073,.401],[.088,.411],[.107,.419],[.104,.433],[.094,.442],
        [.079,.456],[.053,.505],[.027,.547],[.021,.562],[.019,.591],[0,.598]],24),0xc1955b]);
      hardware.push([new T.SphereGeometry(.025,12,7).scale(1,1.18,1).translate(0,.602,0),0xb7814d]);
      hardware.push([new T.TorusGeometry(.027,.006,6,17).translate(0,.648,0),0xc69a63]);
      const inner=lathe([[0,.06],[.077,.06],[.095,.120],[.128,.183],[.130,.241],[.112,.290],
        [.081,.343],[.058,.383],[0,.389]],22);
      const model={shell:K.juntar(shell),hardware:K.juntar(hardware),inner,piercings};
      lanternModels.set(detail,model);return model;
    };
    const lanternMetal=K.vcol({roughness:.48,metalness:.58,emissive:0x5f3f31,emissiveIntensity:.28});
    const lantern=(x,y,z,s,o={})=>{
      const detail=!!o.detail;
      const model=lanternModel(detail);
      const yaw=R()*3;
      const mount=K.group(x,y,z,0,o.parent);
      mount.name=detail?'Suspensão fixa da lanterna central':'Suporte de lanterna de latão';
      const pivot=K.group(0,.648*s,0,yaw,mount);
      pivot.name=detail?'Pivô móvel da lanterna central':'Argola de articulação da lanterna';
      const g=K.group(0,-.648*s,0,0,pivot);
      g.scale.setScalar(s);
      g.name=detail?'Lanterna principal com perfurações reais':'Lanterna de latão vazada';
      const opts={parent:g,cast:false};
      const body=K.add(model.shell,lanternMetal,0,0,0,opts);
      body.name='Chapas perfuradas em estrela e losango';body.userData.piercings=model.piercings;
      K.add(model.hardware,lanternMetal,0,0,0,opts).name='Nervuras, tampa e argola da lanterna';
      const bodyM=new T.MeshBasicMaterial({color:new T.Color(o.color||0xffb860).multiplyScalar(o.k||2),
        toneMapped:false});
      const emitter=K.add(model.inner,bodyM,0,0,0,opts);
      emitter.name='Difusor interno visível pelos vazados';
      if(o.hang){
        const fittings=[];
        const top=.648*s+o.hang;
        const links=Math.max(2,Math.round(o.hang/.068));
        const pitch=o.hang/links;
        for(let i=0;i<links;i++){
          const chain=new T.TorusGeometry(pitch*.49,.0057,5,12)
            .scale(.65,1.23,1).rotateY(i%2?PI/2:0).translate(0,.648*s+pitch*(i+.50),0);
          fittings.push([chain,0x876242]);
        }
        fittings.push([new T.CylinderGeometry(.052*s,.039*s,.024,14).translate(0,top,0),0xa17954]);
        K.add(K.juntar(fittings),lanternMetal,0,0,0,{parent:mount,cast:false}).name='Corrente e fixação no teto';
      }
      const halo=K.halo(0,.208,0,.45,o.color||0xffb860,o.hk||.5,g);
      return {mount,pivot,g,body,bodyM,halo};
    };

    let teaService;
    const makeTeaService=()=>{
      const base=profile([[0,.009],[.031,.009],[.061,.025],[.079,.048],[.090,.080],
        [.087,.108],[.074,.132],[.056,.148],[.042,.151],[.041,.157],[.035,.157],
        [.034,.147],[.053,.137],[.068,.120],[.076,.097],[.077,.071],[.060,.044],
        [.033,.032],[0,.032]],36);
      const lid=profile([[0,.154],[.039,.154],[.051,.157],[.053,.164],[.047,.172],
        [.034,.185],[.019,.205],[.011,.211],[.008,.214],[0,.214]],32);
      const lip=profile([[0,.207],[.013,.207],[.017,.214],[.012,.220],[.007,.223],
        [.013,.230],[.011,.235],[0,.249]],20);
      const line=pts=>new T.CatmullRomCurve3(pts.map(p=>new T.Vector3(...p)));
      const throat=line([[.069,.075,0],[.104,.082,0],[.129,.105,0],[.157,.154,0],
        [.176,.177,0],[.201,.191,0],[.213,.194,0]]);
      const outer=t=>.0068+.0165*(1-t)**1.55;
      const inner=t=>outer(t)-.00235;
      const pipe=(start,end,steps,radial)=>{
        const positions=[],indices=[],sides=16;
        for(let i=0;i<=steps;i++){
          const t=start+(end-start)*i/steps,p=throat.getPoint(t),v=throat.getTangent(t);
          for(let j=0;j<sides;j++){
            const a=j/sides*2*PI,r=radial(t,i/steps);
            positions.push(p.x-Math.cos(a)*v.y*r,p.y+Math.cos(a)*v.x*r,Math.sin(a)*r);
            if(i===steps)continue;
            const u=i*sides+j,next=i*sides+(j+1)%sides;
            indices.push(u,next,u+sides,next,next+sides,u+sides);
          }
        }
        const geo=new T.BufferGeometry();
        geo.setAttribute('position',new T.Float32BufferAttribute(positions,3));
        geo.setIndex(indices);geo.computeVertexNormals();return geo;
      };
      const spout=K.juntar([
        [pipe(0,1,24,outer),0xffffff],[pipe(1,0,23,inner),0xffffff],
        [pipe(1,1,1,(t,u)=>outer(t)+(inner(t)-outer(t))*u),0xffffff]
      ]);
      const handleRoute=line([[-.045,.148,0],[-.086,.169,0],[-.128,.157,0],
        [-.145,.127,0],[-.142,.097,0],[-.120,.070,0],[-.083,.063,0]]);
      const handle=new T.TubeGeometry(handleRoute,24,.0085,9);
      const trim=[
        [new T.TorusGeometry(.042,.003,8,32).rotateX(-PI/2).translate(0,.155,0),0xc69b59],
        [new T.TorusGeometry(.050,.0025,7,32).rotateX(-PI/2).translate(0,.161,0),0xe3bf81],
        [new T.TorusGeometry(.089,.0021,6,36).rotateX(-PI/2).translate(0,.079,0),0xd8ae6e],
        [new T.TorusGeometry(.088,.0017,5,36).rotateX(-PI/2).translate(0,.098,0),0xc29859],
        [lip,0xe5bc73],
        [new T.BoxGeometry(.018,.012,.023).translate(-.044,.158,0),0xa78356],
        [new T.CylinderGeometry(.004,.004,.030,10).rotateX(PI/2).translate(-.053,.162,0),0xd4b476],
      ];
      const motif=[];
      for(let j=0;j<20;j++){
        const a=j*PI/10,pts=[];
        for(let k=0;k<=16;k++){
          const b=k*PI/8,angle=a+.123*Math.sin(b);
          const y=.116+.0105*Math.cos(b);
          const r=(y<.108?.087+(.108-y)*.107:.087-(y-.108)*13/24)+.0014;
          pts.push(new T.Vector3(Math.cos(angle)*r,y,Math.sin(angle)*r));
        }
        motif.push([new T.TubeGeometry(new T.CatmullRomCurve3(pts),16,.00115,4),j%2?0xc3975f:0xe5bb88]);
      }
      const feet=[];
      for(let i=0;i<3;i++){
        const foot=profile([[0,0],[.014,0],[.016,.003],[.015,.008],[.009,.012],
          [.007,.017],[.011,.024],[0,.025]],13);
        const a=2*PI*i/3;
        feet.push([foot.translate(Math.cos(a)*.052,0,Math.sin(a)*.052),0xcfa975]);
      }
      return {base,lid,spout,handle,trim:K.juntar(trim),motif:K.juntar(motif),feet:K.juntar(feet)};
    };
    const teaSilver=K.mat(0xc9c4b9,{roughness:.34,metalness:.52,envMapIntensity:.65,
      emissive:0x686675,emissiveIntensity:.36});
    const teaTrim=K.vcol({metalness:.66,roughness:.35,emissive:0x49321f,emissiveIntensity:.23});
    const teapot=(x,y,z,s,m,parent,ry)=>{
      teaService??=makeTeaService();
      const g=part('Bule torneado com bico curvo',x,y,z,parent);
      g.rotation.y=ry??R()*6;
      g.scale.setScalar(s);
      const finish=m===silver?teaSilver:m;
      attach(g,'Corpo bojudo com interior oco',teaService.base,finish);
      attach(g,'Tampa abaulada do bule',teaService.lid,finish);
      attach(g,'Bico curvo de parede dupla',teaService.spout,finish);
      attach(g,'Alça arqueada do bule',teaService.handle,finish);
      attach(g,'Frisos, dobradiça e pináculo do bule',teaService.trim,teaTrim);
      attach(g,'Vinte motivos em relevo no bule',teaService.motif,teaTrim);
      attach(g,'Três pés do bule',teaService.feet,teaTrim);
      return g;
    };

    const glassCols = [0x2c8a5a, 0xc8322f, 0x2a5aa8, 0xd9a441, 0x8a2a8a, 0x1aa0a0];
    const glassLists = glassCols.map(() => []);
    const teaGlasses = (x, y, z, n, rr = 0.12) => { for (let k = 0; k < n; k++) { const a = k / n * PI * 2 + R(); glassLists[k % glassCols.length].push([x + Math.cos(a) * rr * (0.4 + R() * 0.6), y, z + Math.sin(a) * rr * (0.4 + R() * 0.6)]); } };
    const trayTex = K.canvasTex(256, 256, (g, w, h) => { const gr = g.createRadialGradient(w / 2, h / 2, 10, w / 2, h / 2, w / 2); gr.addColorStop(0, '#f0c870'); gr.addColorStop(1, '#a87a2a'); g.fillStyle = gr; g.fillRect(0, 0, w, h); g.strokeStyle = 'rgba(80,50,10,.6)'; g.lineWidth = 2; for (let k = 1; k < 8; k++) { g.beginPath(); g.arc(w / 2, h / 2, k * 15, 0, 7); g.stroke(); } g.translate(w / 2, h / 2); for (let k = 0; k < 16; k++) { g.rotate(PI / 8); g.beginPath(); g.moveTo(0, 20); g.bezierCurveTo(20, 50, -20, 80, 0, 110); g.stroke(); } });
    const trayTop = K.texMat(trayTex, { roughness: 0.3, metalness: 0.8 });
    const tableWood=K.vcol({roughness:.57,emissive:0x745140,emissiveIntensity:.28});
    const tableMetal=K.vcol({metalness:.52,roughness:.37,emissive:0x755335,emissiveIntensity:.25});
    const brightTray=K.texMat(trayTex,{roughness:.43,metalness:.47,emissive:0x7a542e,emissiveIntensity:.35});
    const lowTable=(x,z,r=.5,h=.4,o={})=>{
      const g=part('Mesa baixa de cedro com bandeja',x,o.y||0,z);
      g.rotation.y=R()*.6;
      const cedarWork=[];
      for(let i=0;i<4;i++){
        const a=i*PI/2+PI/4;
        const px=Math.cos(a)*r*.573,pz=Math.sin(a)*r*.573;
        cedarWork.push([profile([[0,.009],[.036,.009],[.041,.018],[.038,.035],[.03,.068],
          [.041,.103],[.043,h-.090],[.057,h-.057],[0,h-.057]],16).translate(px,0,pz),
          i%2?0x8d5d3c:0xa26e4b]);
        cedarWork.push([profile([[0,0],[.033,0],[.035,.007],[.028,.022],[0,.022]],12)
          .translate(px,0,pz),0x68432f]);
      }
      for(let i=0;i<4;i++){
        const a=i*PI/2;
        cedarWork.push([MIRA_BEVELED_PANEL(T,r*.855,.079,.061,.014)
          .translate(0,h-.079,r*.432).rotateY(a),0x946343]);
        cedarWork.push([MIRA_BEVELED_PANEL(T,r*.855,.051,.049,.012)
          .translate(0,.098,r*.418).rotateY(a),0x674934]);
        for(let k=0;k<4;k++)cedarWork.push([
          cut(polygon(4,.023,0),.007).translate((k-1.5)*r*.174,h-.078,r*.432+.032)
            .rotateY(a),0xc29464]);
      }
      const warp=K.merge(cedarWork,tableWood,{parent:g,cast:false});
      warp.name='Quatro pés torneados e travessas entalhadas';
      const platter=profile([[0,h-.039],[r*.84,h-.039],[r*.949,h-.028],
        [r*.994,h-.018],[r*1.005,h-.007],[r*1.002,h+.004],[r*.986,h+.011],
        [r*.965,h+.012],[r*.940,h+.008],[r*.919,h+.002]],35);
      attach(g,'Borda e fundo da bandeja da mesa',platter,brass);
      attach(g,'Tampo de latão gravado',new T.CircleGeometry(r*.919,40).rotateX(-PI/2),brightTray,0,h+.002);
      const rivets=[];
      for(let i=0;i<32;i++){
        const a=i*PI/16;
        rivets.push([new T.SphereGeometry(.008,6,4).scale(.69,.52,1)
          .rotateY(-a).translate(Math.cos(a)*r*.977,h+.011,Math.sin(a)*r*.977),0xdcb579]);
      }
      K.merge(rivets,tableMetal,{parent:g,cast:false}).name='Trinta e dois rebites da borda da mesa';
      if(o.col!==false)K.colR(x,z,r*.85,o.lv||0);
      return g;
    };
    const stitchMat=K.vcol({roughness:.95,emissive:0x695335,emissiveIntensity:.27});
    const pouf=(x,z,o={})=>{
      const r=o.r||.27,h=o.h||.30;
      const g=part('Pufe de couro com painéis costurados',x,o.y||0,z);
      g.rotation.y=R()*6;
      const m=o.m||pk(leathers);
      const silhouette=[[0,.006],[.68,.007],[.85,.022],[.942,.044],[1.008,.089],
        [1.026,.135],[1.012,.183],[.973,.249],[.903,.282],[.747,.296],[.471,.303],[0,.305]];
      const shell=profile(silhouette.map(([a,b])=>[a*r,b*h/.30]),36);
      const coord=shell.attributes.position;
      for(let i=0;i<coord.count;i++){
        const x=coord.getX(i),y=coord.getY(i),z=coord.getZ(i);
        const phase=Math.atan2(x,z);
        const bump=.015*Math.cos(phase*8)*Math.sin(y/h*PI)+.006*Math.sin(phase*11+y*19);
        coord.setXYZ(i,x*(1+bump),y,z*(1+bump));
      }
      shell.computeVertexNormals();
      const leather=m.clone();
      leather.emissive.set(0x72504a);leather.emissiveIntensity=.24;
      attach(g,'Gomos abaulados de couro',shell,leather);
      const seams=[];
      for(let i=0;i<8;i++){
        const a=i*PI/4;
        const path=new T.CatmullRomCurve3(silhouette.slice(2,-1).map(([rr,yy])=>
          new T.Vector3(Math.sin(a)*(rr*r+.0047),yy*h/.30+.0018,Math.cos(a)*(rr*r+.0047))));
        seams.push([new T.TubeGeometry(path,10,.0031,4),i%2?0xb88457:0xd2a56d]);
        for(let j=0;j<9;j++){
          const p=path.getPoint((j+.5)/9);
          seams.push([new T.OctahedronGeometry(.0033,0).scale(1.8,.65,1).rotateY(a)
            .translate(p.x,p.y+.0008,p.z),0xe1b982]);
        }
      }
      for(const level of [.064,.149]){
        const radius=r*(level<.1?.965:1.027);
        seams.push([new T.TorusGeometry(radius,.0041,5,36).rotateX(-PI/2)
          .translate(0,level*h/.30,0),0xb78454]);
      }
      K.merge(seams,stitchMat,{parent:g,cast:false}).name='Oito costuras radiais e dois vivos do pufe';
      const embroidered=[];
      for(let j=0;j<8;j++){
        const a=j*PI/4;
        const petal=Array.from({length:14},(_,i)=>{
          const b=i*2*PI/13;
          const rr=r*(.29+.116*Math.cos(b)),aa=a+.121*Math.sin(b);
          return new T.Vector3(Math.cos(aa)*rr,h*(.305-.002*rr/(.471*r))/.30+.0023,Math.sin(aa)*rr);
        });
        embroidered.push([new T.TubeGeometry(new T.CatmullRomCurve3(petal),13,.0025,5),
          j%2?0xcaa270:0xe1bd88]);
      }
      embroidered.push([new T.TorusGeometry(r*.138,.0031,5,18).rotateX(-PI/2)
        .translate(0,h*.305/.30+.0022,0),0xbd9667]);
      K.merge(embroidered,stitchMat,{parent:g,cast:false}).name='Roseta bordada no assento do pufe';
      return g;
    };

    const cushion=(x,y,z,w,d,h,color,o={})=>{
      const pillow=part('Almofada estofada com vivo',x,y,z,o.parent);
      pillow.rotation.set(o.rx||0,o.ry||0,0);
      const radius=Math.min(h,.08)*.45;
      const stuffed=K.rbox(w,h,d,radius);
      const p=stuffed.attributes.position;
      for(let i=0;i<p.count;i++){
        const u=Math.min(1,Math.abs(p.getX(i))*2/w),v=Math.min(1,Math.abs(p.getY(i))*2/h);
        const fullness=(1-u*u)*(1-v*v);
        const fold=.008*Math.sin(u*8+v*3)*(.3+.7*v);
        p.setZ(i,p.getZ(i)*(.91+.116*fullness)+fold);
      }
      stuffed.computeVertexNormals();
      attach(pillow,'Enchimento com volume e dobras do tecido',stuffed,fabric(color),0,0,0,{cast:true});
      stuffed.computeBoundingBox();
      const edge=stuffed.boundingBox.max;
      const w0=edge.x+.0012,h0=edge.y+.0012,rr=radius+(edge.x-w*.5);
      const seam=new T.Path();
      seam.moveTo(-w0+rr,-h0);seam.lineTo(w0-rr,-h0);
      seam.quadraticCurveTo(w0,-h0,w0,-h0+rr);seam.lineTo(w0,h0-rr);
      seam.quadraticCurveTo(w0,h0,w0-rr,h0);seam.lineTo(-w0+rr,h0);
      seam.quadraticCurveTo(-w0,h0,-w0,h0-rr);seam.lineTo(-w0,-h0+rr);
      seam.quadraticCurveTo(-w0,-h0,-w0+rr,-h0);
      const rope=new T.Curve();
      rope.getPoint=(t,target=new T.Vector3())=>{
        const p=seam.getPoint(t);
        return target.set(p.x,p.y,.012);
      };
      const cord=new T.Color(color).lerp(new T.Color(0xe1c39f),.43);
      const stitch=K.mat(cord,{roughness:.82,emissive:0xaf8d83,emissiveIntensity:.26});
      attach(pillow,'Vivo arredondado no perímetro da almofada',
        new T.TubeGeometry(rope,72,.0041,5,true),stitch);
      return pillow;
    };
    const steamList = [];
    const steam = (x, y, z, n = 3, c = 0xffffff, op = 0.22, sc = 0.18, rise = 0.6) => { const out = []; for (let k = 0; k < n; k++) { const s = new T.Sprite(new T.SpriteMaterial({ map: K.radialTex, color: c, transparent: true, opacity: op, depthWrite: false })); s.position.set(x, y, z); s.scale.setScalar(sc); K.root.add(s); const e = { s, x, y, z, ph: k / n, op, sc, rise }; steamList.push(e); out.push(e); } return out; };
    const ceramicWear=K.vcol({roughness:.38,metalness:.13,emissive:0x77554c,emissiveIntensity:.26});
    const stewFood=K.vcol({roughness:.59,emissive:0x6f4933,emissiveIntensity:.24});
    const tiledCircle=(r,u,v,n=12)=>{
      const batch=[];
      for(let j=0;j<n;j++){
        const a=j*2*PI/n,p=new T.Vector3(Math.cos(a)*r,u,Math.sin(a)*r);
        const shape=new T.OctahedronGeometry(v,0).scale(1,.48,.74);
        batch.push([shape.rotateY(-a).translate(p.x,p.y,p.z),j%3?0xe7cda4:0xb38f59]);
      }
      return batch;
    };
    const tajine=(x,y,z,s,color,hero=false)=>{
      const g=part(hero?'Tajine azul da missão':'Tajine de barro do jantar',x,y,z);
      const angle=R()*6;
      g.rotation.y=hero?.39:angle;
      const glaze=K.mat(color,{roughness:.35,metalness:.10,envMapIntensity:.54,
        emissive:color,emissiveIntensity:.27});
      const glazePart=(name,rows,material,n=36,parent=g)=>
        attach(parent,name,profile(rows,n).scale(s,s,s),material);
      glazePart('Pé de barro torneado',[[0,0],[.095,0],[.108,.007],[.105,.020],
        [.128,.025],[0,.025]],terraDk);
      glazePart('Prato raso com paredes internas',[[0,.022],[.104,.022],[.126,.025],
        [.153,.032],[.166,.045],[.174,.060],[.176,.067],[.171,.072],[.164,.070],
        [.164,.060],[.156,.059],[.154,.051],[.142,.045],[.123,.038],[0,.036]],glaze);
      const rings=[
        [new T.TorusGeometry(.173,.0025,6,36).rotateX(-PI/2).translate(0,.059,0),0xd8ad79],
        [new T.TorusGeometry(.156,.0019,5,36).rotateX(-PI/2).translate(0,.050,0),0xe0b47d],
        ...tiledCircle(.168,.055,.0044,24)
      ];
      attach(g,'Filetes e incisões na borda do prato',K.juntar(rings).scale(s,s,s),ceramicWear);
      const broth=profile([[0,.037],[.119,.037],[.134,.040],[.134,.043],[0,.043]],30);
      attach(g,'Caldo com borda de redução',broth.scale(s,s,s),
        K.mat(0x884522,{roughness:.47,emissive:0x663917,emissiveIntensity:.24}));
      const food=[];
      for(let j=0;j<9;j++){
        const a=j*2.39996,r=.088+.030*Math.sin(j*2.26);
        const px=Math.cos(a)*r,pz=Math.sin(a)*r;
        const carrot=new T.SphereGeometry(.019,12,7).scale(1.58,.34,.36)
          .rotateY(-a-.27).translate(px,.049,pz);
        food.push([carrot,[0xd79d3c,0xcb6929,0x9e5530][j%3]]);
      }
      for(let i=0;i<6;i++){
        const a=i*PI/3+.52,r=.109+.011*Math.cos(i*3.31),px=r*Math.cos(a),pz=r*Math.sin(a);
        food.push([new T.SphereGeometry(.012,8,6).scale(1.19,.71,.83).rotateY(-a)
          .translate(px,.056,pz),i%2?0x777f37:0x485125]);
        food.push([new T.SphereGeometry(.003,6,4).scale(1,.5,1)
          .translate(px+.001,.064,pz),0x39452d]);
        const lemon=new T.CylinderGeometry(.021,.021,.006,14,1,false,.18,PI*1.03)
          .rotateY(-a).rotateX(.21).translate(Math.cos(a+.36)*.074,.057,Math.sin(a+.36)*.074);
        food.push([lemon,0xd9b25a]);
      }
      attach(g,'Legumes torneados, azeitonas e limões do tajine',K.juntar(food).scale(s,s,s),stewFood);
      const seated=.060*s;
      const lid=part('Tampa cônica removível do tajine',0,seated,0,g);
      const lidR=.160;
      const lidShell=profile([[lidR,0],[.165,.006],[.163,.012],[.153,.018],
        [.136,.026],[.116,.045],[.093,.070],[.071,.102],[.054,.137],[.040,.171],
        [.027,.196],[.023,.207],[.029,.209],[.035,.214],[.034,.224],[.027,.231],
        [.018,.232],[.015,.228],[.015,.216],[.014,.208],[.020,.198],[.033,.171],
        [.044,.136],[.061,.104],[.082,.071],[.105,.045],[.128,.023],[.143,.014],
        [.149,.008],[.149,.002],[lidR,0]],42);
      const shell=attach(lid,'Casca dupla da tampa com pega rebaixada',lidShell.scale(s,s,s),glaze);
      const lidBands=[
        [new T.TorusGeometry(.161,.0026,6,42).rotateX(-PI/2).translate(0,.014,0),0xf1daae],
        [new T.TorusGeometry(.130,.0023,5,42).rotateX(-PI/2).translate(0,.032,0),0xf0d194],
        [new T.TorusGeometry(.077,.0022,6,36).rotateX(-PI/2).translate(0,.095,0),0xd2aa66],
        [new T.TorusGeometry(.032,.0024,6,26).rotateX(-PI/2).translate(0,.220,0),0xf0d397],
        ...tiledCircle(.095,.073,.0067,20),...tiledCircle(.119,.050,.0044,20)
      ];
      const ornament=attach(lid,'Duas fiadas de esmalte em relevo',K.juntar(lidBands).scale(s,s,s),ceramicWear);
      const tilt=-1.35;
      const restingY=()=>{
        let low=Infinity;
        for(const mesh of [shell,ornament]){
          const p=mesh.geometry.attributes.position;
          for(let i=0;i<p.count;i++)low=Math.min(low,Math.sin(tilt)*p.getX(i)+Math.cos(tilt)*p.getY(i));
        }
        return -low;
      };
      const st=steam(x,y+seated+.232*s,z,3,0xffefdc,.18,.14,.57);
      st.forEach((e,i)=>{e.s.name=(hero?'Vapor do tajine da missão ':'Vapor do tajine ')+(i+1);});
      return {g,lid,st,seated,tilt,restingY};
    };

    const horseshoe = (p, cx, y0, hw, jamb, k = 1.13) => { const r = hw * k, d = Math.sqrt(r * r - hw * hw), yc = y0 + jamb + d, phi = Math.atan2(d, hw); p.moveTo(cx - hw, y0); p.lineTo(cx + hw, y0); p.lineTo(cx + hw, y0 + jamb); p.absarc(cx, yc, r, -phi, PI + phi, false); p.lineTo(cx - hw, y0); return { yc, r, phi, top: yc + r }; };
    const petalLists = [[], [], []];
    const citrusWood=K.vcol({roughness:.87,emissive:0x644e43,emissiveIntensity:.40});
    const citrusGreen=K.mat(0xffffff,{side:T.DoubleSide,roughness:.61,
      emissive:0x3f644b,emissiveIntensity:.36});
    const citrusSkin=K.texMat(K.canvasTex(96,64,(c,w,h)=>{
      const rand=K.rng(1048);
      c.fillStyle='#e69c46';c.fillRect(0,0,w,h);
      for(let i=0;i<330;i++){
        c.fillStyle=i%3?'rgba(180,90,38,.16)':'rgba(251,214,116,.26)';
        c.beginPath();c.arc(rand()*w,rand()*h,.32+rand()*.73,0,PI*2);c.fill();
      }
    }),{roughness:.55,relief:.43,emissive:0xbd692c,emissiveIntensity:.38});
    const orangeMesh=new T.SphereGeometry(1,9,7).scale(.065,.054,.063);
    const bladeMesh=new T.BufferGeometry();
    bladeMesh.setAttribute('position',new T.Float32BufferAttribute([
      0,.001,-.122,-.039,-.009,-.071,0,.013,-.045,.037,-.008,-.067,
      -.052,-.010,.014,0,.019,.035,.052,-.008,.018,-.035,-.003,.076,
      0,.007,.092,.033,-.003,.078,0,-.009,.126,
    ],3));
    bladeMesh.setIndex([0,1,2,0,2,3,1,4,5,1,5,2,2,5,6,2,6,3,
      4,7,8,4,8,5,5,8,9,5,9,6,7,10,8,8,10,9]);bladeMesh.computeVertexNormals();
    const twigMesh=(p,r,segments=8)=>new T.TubeGeometry(new T.CatmullRomCurve3(p),segments,r,5,false);
    const orangeTree=(x,z,y0,s)=>{
      const tree=part('Laranjeira com ramos e frutos presos',x,y0,z);
      tree.scale.setScalar(s);
      const branches=[],crowns=[],fruit=[],fruitStem=[],leaves=[];
      const rootTint=[0x765549,0x8d6855,0x624938];
      const p0=new T.Vector3(0,0,0),fork=new T.Vector3(-.035,1.19,.039);
      const trunk=new T.LatheGeometry([[.106,-.005],[.098,.095],[.080,.151],[.071,.341],
        [.058,.702],[.049,.99],[.043,1.225],[.019,1.420],[0,1.424]].map(v=>new T.Vector2(...v)),11);
      const p=trunk.attributes.position;
      for(let i=0;i<p.count;i++){
        const y=p.getY(i),a=Math.atan2(p.getX(i),p.getZ(i));
        const swell=1+.12*Math.sin(a*7+y*2.1);
        p.setXYZ(i,p.getX(i)*swell-.052*Math.sin(y*1.5),y,p.getZ(i)*swell+.036*Math.sin(y*1.46));
      }
      trunk.computeVertexNormals();
      branches.push([trunk,rootTint[0]]);
      for(let i=0;i<5;i++){
        const a=i*2.39996,r=.20+.01*i;
        const q=new T.Vector3(r*Math.cos(a),-.006,r*Math.sin(a));
        branches.push([twigMesh([q,q.clone().multiplyScalar(.67).setY(.015),p0.clone().setY(.095)],.023,5),rootTint[i%3]]);
      }
      const palette=[0x4d724c,0x608252,0x42684b,0x6e8550];
      const local=K.rng(890+Math.round((x+5)*17+(z+5)*107));
      for(let k=0;k<10;k++){
        // O consumo do gerador geral mantém a distribuição dos objetos vizinhos.
        const cx=R()-.5,cy=1.75+(R()-.35)*.7,cz=R()-.5,spread=.28+R()*.20,color=pk(palette);
        const tip=new T.Vector3(cx*1.12,cy,cz*1.12);
        crowns.push({tip,spread});
        const branchMid=tip.clone().multiplyScalar(.54);branchMid.y=1.37+(k%3)*.11;
        branches.push([twigMesh([fork,branchMid,tip],.019+(k%4)*.004),rootTint[k%3]]);
        for(let n=0;n<25;n++){
          const a=local()*TAU,b=(local()-.5)*2,d=spread*(.22+.80*local());
          const oy=Math.sqrt(1-b*b)*d;
          leaves.push({where:[tip.x+oy*Math.cos(a),tip.y+d*b*.85,tip.z+oy*Math.sin(a),
            -a,.73+.57*local(),(local()-.43)*1.40,(local()-.50)*.75],color:n%4===0?palette[(k+n)%4]:color});
        }
      }
      for(let i=0;i<16;i++){
        const a=R()*TAU,b=(R()-.3)*1.2;
        const {tip,spread}=crowns[(i*7)%crowns.length];
        const hanging=tip.clone().add(new T.Vector3(Math.cos(a)*spread*.66,-.059+b*.08,Math.sin(a)*spread*.66));
        const stemTop=hanging.clone().add(new T.Vector3(0,.077,0));
        fruitStem.push([twigMesh([tip,tip.clone().lerp(stemTop,.55),stemTop,hanging.clone().add(new T.Vector3(0,.041,0))],.0048,5),
          i%2?0x547347:0x777453]);
        fruit.push([...hanging.toArray(),a,.84+.23*local()]);
      }
      K.merge(branches,citrusWood,{parent:tree,cast:false}).name='Tronco nervurado e dez ramos de laranjeira';
      K.merge(fruitStem,citrusWood,{parent:tree,cast:false}).name='Pedúnculos com ligação aos ramos';
      const crownsMesh=K.inst(bladeMesh,citrusGreen,leaves.map(l=>l.where),{parent:tree,cast:false});
      crownsMesh.name='Duzentas e cinquenta folhas de citrino com nervura';
      const tone=new T.Color();
      leaves.forEach((leaf,i)=>crownsMesh.setColorAt(i,tone.set(leaf.color)));
      crownsMesh.instanceColor.needsUpdate=true;
      K.inst(orangeMesh,citrusSkin,fruit,{parent:tree,cast:false}).name='Dezesseis laranjas com casca pontilhada';
      K.blob(x,z,2.2*s,2.2*s,.30);
    };

    // Bejmat do pátio e quatro caminhos de zellige com peças e rejunte.
    K.floor(-14.75, -8.6, 14.75, 10.1, floorTex, { m: { relief: 0.40, roughness: 0.46, metalness: 0.05, envMapIntensity: 0.5 } });
    const FX=0,FZ=.4,TAU=PI*2;
    const part=(name,x=0,y=0,z=0,parent=K.root)=>{
      const group=K.group(x,y,z,0,parent);group.name=name;return group;
    };
    const attach=(parent,name,geometry,material,x=0,y=0,z=0,o={})=>{
      const mesh=K.add(geometry,material,x,y,z,{parent,cast:false,...o});mesh.name=name;return mesh;
    };
    const profile=(rows,n=32)=>new T.LatheGeometry(rows.map(p=>new T.Vector2(...p)),n);
    const shapeOf=points=>new T.Shape(points.map(p=>new T.Vector2(...p)));
    const point=(a,r)=>[Math.cos(a)*r,Math.sin(a)*r];
    const polygon=(n,r,orientation=0)=>Array.from({length:n},(_,i)=>point(i*TAU/n+orientation,r));
    const translate=(points,x,y)=>points.map(p=>[p[0]+x,p[1]+y]);
    const cut=(points,depth)=>new T.ExtrudeGeometry(shapeOf(points),{depth,bevelEnabled:false,curveSegments:1});
    const flowerStar=(r)=>Array.from({length:16},(_,i)=>point(i*PI/8,i%2?r*.545:r));
    const zellige=K.vcol({roughness:.38,metalness:.13,emissive:0x584a4c,emissiveIntensity:.36});
    const palette=[0xa3a79f,0x366872,0x358673,0xc09650,0x415885,0xdac5aa];
    const panelPieces=(w,h)=>{
      const pieces=[];
      const tile=(pts,c,dx=0,dy=0)=>pieces.push([cut(translate(pts,dx,dy),.008),palette[c]]);
      const r=Math.min(w*.30,h*.425);
      const star=shapeOf(flowerStar(r));
      star.holes.push(new T.Path(polygon(8,r*.292,PI/8).map(p=>new T.Vector2(...p))));
      pieces.push([new T.ExtrudeGeometry(star,{depth:.008,bevelEnabled:false,curveSegments:1}),palette[2]]);
      tile(polygon(8,r*.281,PI/8),3);
      for(const sx of [-1,1])for(const sy of [-1,1]){
        tile(polygon(4,h*.124,0),sx===sy?4:1,sx*w*.308,sy*h*.208);
        tile(polygon(4,h*.048,PI/4),5,sx*w*.335,sy*h*.356);
      }
      const innerW=w*.973,innerH=h*.936;
      for(const y of [-innerH*.5,innerH*.5]){
        for(let i=0;i<6;i++){
          pieces.push([new T.BoxGeometry(innerW/6-.007,.021,.009).translate((i-2.5)*innerW/6,y,.004),
            palette[(i+(y<0?1:0))%2?3:4]]);
        }
      }
      for(const x of [-innerW*.5,innerW*.5])pieces.push([
        new T.BoxGeometry(.021,innerH-.014,.009).translate(x,0,.004),palette[1]]);
      return pieces;
    };
    {
      const path=part('Quatro caminhos de zellige do pátio');
      const placements=[];
      const runs=[[2.11,0,12.47,0],[-2.11,0,12.47,PI],[0,2.11,7.50,-PI/2],[0,-2.11,6.77,PI/2]];
      const substrate=[];
      const modules=K.juntar(panelPieces(.69,.81)).rotateX(-PI/2);
      for(const [bx,bz,d,angle] of runs){
        const ux=Math.cos(angle),uz=-Math.sin(angle);
        const cx=bx+ux*d*.5,cz=bz+uz*d*.5;
        substrate.push([new T.BoxGeometry(d,.018,.917).rotateY(angle).translate(cx,.009,FZ+cz),0x453b3c]);
        for(let k=0;k<Math.floor(d/.704);k++){
          const u=k*.704+.35;
          placements.push([bx+ux*u,.018,FZ+bz+uz*u,angle,1]);
        }
        for(const side of [-1,1]){
          const dx=side*.44*Math.sin(angle),dz=side*.44*Math.cos(angle);
          substrate.push([new T.BoxGeometry(d,.011,.024).rotateY(angle).translate(cx+dx,.020,FZ+cz+dz),
            side===1?0x9a7148:0x376256]);
        }
      }
      const strips=K.merge(substrate,K.vcol({roughness:.65,emissive:0x5d493d,emissiveIntensity:.37}),{parent:path,cast:false});
      strips.name='Base e filetes de cerâmica dos caminhos';
      K.inst(modules,zellige,placements,{parent:path,cast:false}).name='Módulos de estrelas e losangos dos caminhos';
    }

    // Fonte octogonal, cubas vazadas, mármore e mosaico cortado.
    const fountain=part('Fonte octogonal do pátio',FX,0,FZ);
    const mixedStone=K.canvasTex(256,256,(g,w,h)=>{
      g.fillStyle='#d3bea6';g.fillRect(0,0,w,h);
      const rng=K.rng(77811);
      for(let i=0;i<56;i++){
        const y=rng()*h,dy=rng()*98-49;
        g.strokeStyle=i%6?'rgba(104,70,62,.115)':'rgba(255,245,213,.39)';
        g.lineWidth=i%6?.5+rng()*2.4:3+rng()*9;
        g.beginPath();g.moveTo(-8,y);g.bezierCurveTo(w*.28,y+dy,w*.63,y-dy,w+8,y+dy*.50);g.stroke();
      }
    },[2,1]);
    const stoneF=K.texMat(mixedStone,{roughness:.41,metalness:.08,emissive:0xa18366,emissiveIntensity:.27});
    const enamel=K.mat(0x377265,{roughness:.4,metalness:.14,emissive:0x3f726c,emissiveIntensity:.26});
    const kiln=K.mat(0x30716f,{roughness:.43,emissive:0x284554,emissiveIntensity:.31});
    const capRotation={ry:PI/8};
    attach(fountain,'Soco octogonal com duas fiadas de pedra',profile([[0,.004],[2.08,.004],[2.145,.018],
      [2.145,.061],[2.095,.075],[2.013,.075],[2.002,.118],[1.904,.130],[0,.13]],8),stoneF,0,0,0,capRotation);
    attach(fountain,'Cuba inferior com fundo e parede interna',profile([[0,.099],[1.84,.099],[1.884,.148],
      [1.865,.411],[1.899,.502],[1.745,.522],[1.688,.486],[1.648,.215],[1.557,.168],[0,.166]],8),
      kiln,0,0,0,capRotation);
    attach(fountain,'Borda facetada de mármore da cuba',profile([[1.748,.487],[1.906,.487],[1.951,.504],
      [1.961,.548],[1.941,.581],[1.893,.593],[1.743,.593],[1.695,.571],[1.684,.534],[1.711,.502],[1.748,.487]],8),
      stoneF,0,0,0,capRotation);
    const face=K.juntar(panelPieces(1.37,.323));
    const baseline=K.juntar(panelPieces(1.421,.062));
    const plaques=[],baseTrim=[],backers=[];
    for(let i=0;i<8;i++){
      const angle=i*PI/4,x=Math.sin(angle),z=Math.cos(angle);
      plaques.push([x*1.764,.322,z*1.764,angle,1]);
      backers.push([x*1.740,.322,z*1.740,angle,1]);
      baseTrim.push([x*1.862,.110,z*1.862,angle,1]);
    }
    K.inst(new T.BoxGeometry(1.396,.342,.048),K.mat(0x564e4a,{roughness:.83,emissive:0x594741,
      emissiveIntensity:.29}),backers,{parent:fountain,cast:false}).name='Rejunte sob os painéis de zellige';
    K.inst(face,zellige,plaques,{parent:fountain,cast:false}).name='Oito painéis de zellige da cuba';
    K.inst(baseline,zellige,baseTrim,{parent:fountain,cast:false}).name='Oito faixas do primeiro degrau';
    attach(fountain,'Coluna torneada com canaletas',profile([[0,.163],[.342,.163],[.365,.218],[.332,.275],
      [.278,.314],[.262,.475],[.183,.556],[.148,.646],[.132,.932],[.149,1.078],
      [.184,1.142],[.252,1.186],[.264,1.227],[0,1.244]],28),stoneF);
    const grooves=[];
    for(let i=0;i<16;i++){
      const a=i*TAU/16;
      const ray=[[.248,.475],[.184,.544],[.150,.623],[.135,.765],[.137,.937],[.152,1.075],[.192,1.146]];
      const curve=new T.CatmullRomCurve3(ray.map(([r,y])=>new T.Vector3(Math.cos(a)*r,y,Math.sin(a)*r)));
      grooves.push([new T.TubeGeometry(curve,13,.009,5),i%3?0xb29b84:0xcbb092]);
    }
    const scallops=K.merge(grooves,K.vcol({roughness:.69,emissive:0x806853,emissiveIntensity:.22}),{parent:fountain,cast:false});
    scallops.name='Dezesseis canaletas da coluna';
    attach(fountain,'Taça de mármore aberta com bordo esmaltado',profile([[.236,1.217],[.339,1.252],
      [.526,1.308],[.631,1.368],[.656,1.402],[.650,1.433],[.626,1.446],[.602,1.438],
      [.572,1.400],[.497,1.370],[.358,1.334],[.183,1.320],[0,1.320]],48),stoneF);
    attach(fountain,'Filete vitrificado da taça superior',profile([[.617,1.381],[.643,1.392],[.654,1.409],
      [.648,1.421],[.626,1.423],[.617,1.413],[.617,1.381]],48),enamel);
    attach(fountain,'Bocal de bronze com orifício aberto',profile([[.122,1.312],[.117,1.350],
      [.081,1.406],[.056,1.533],[.082,1.584],[.086,1.635],[.058,1.667],[.039,1.679],
      [.028,1.676],[.026,1.622],[.024,1.414],[0,1.385]],24),brass);
    K.colR(FX,FZ,1.75);

    // Água rasa com ondas, filetes móveis e corrente de retorno ao redor da coluna.
    const waterTex=K.canvasTex(256,256,(g,w,h)=>{
      g.fillStyle='#8e9d9a';g.fillRect(0,0,w,h);
      for(let k=0;k<500;k++){
        const x=R()*w,y=R()*h,l=6+R()*22,high=150+R()*80,low=190+R()*50,alpha=.08+R()*.22,width=1+R()*1.5;
        g.strokeStyle=`rgba(${high|0},${low|0},235,${alpha})`;g.lineWidth=width;
        g.beginPath();g.moveTo(x,y);g.quadraticCurveTo(x+l/2,y-3,x+l,y);g.stroke();
      }
    },[2,2]);
    const curtainTex=K.canvasTex(64,256,(g,w,h)=>{
      for(let k=0;k<120;k++){
        g.strokeStyle=`rgba(215,245,251,${.15+R()*.5})`;g.lineWidth=1+R();
        const x=R()*w;
        g.beginPath();g.moveTo(x,0);g.lineTo(x+(R()-.5)*3,h);g.stroke();
      }
    },[5,1]);
    const waterMat=K.texMat(waterTex,{color:0x38898a,roughness:.19,metalness:.16,
      emissive:0x236c70,emissiveIntensity:.68,transparent:true,opacity:.72,depthWrite:false,side:T.DoubleSide});
    const film=K.mat(0x86afb3,{emissive:0x5faeb3,emissiveIntensity:.49,roughness:.25,
      transparent:true,opacity:.62,depthWrite:false,side:T.DoubleSide});
    const curtain=K.texMat(curtainTex,{color:0xb8e7e3,emissive:0x70b9b7,emissiveIntensity:.3,
      roughness:.27,transparent:true,opacity:.57,depthWrite:false,side:T.DoubleSide});
    const pond=(name,radius,y,octagonal)=>{
      const samples=64,rings=11,vertices=[],uv=[],indices=[],columns=[];
      const interpolatedRadius=a=>octagonal?radius*Math.cos(PI/8)/Math.cos(((a+PI/8)%(PI/4))-PI/8):radius;
      for(let row=0;row<=rings;row++)for(let j=0;j<=samples;j++){
        const a=j/samples*TAU,r=interpolatedRadius(a)*row/rings;
        const x=Math.cos(a)*r,z=Math.sin(a)*r;
        vertices.push(x,y,z);uv.push(.5+x/(2*radius),.5+z/(2*radius));columns.push([a,r,row===rings]);
        if(row>0&&j<samples){
          const k=(row-1)*(samples+1)+j,l=k+samples+1;
          indices.push(k,k+1,l,k+1,l+1,l);
        }
      }
      const geometry=new T.BufferGeometry();
      geometry.setAttribute('position',new T.Float32BufferAttribute(vertices,3));
      geometry.setAttribute('uv',new T.Float32BufferAttribute(uv,2));
      geometry.setIndex(indices);geometry.computeVertexNormals();
      const mesh=attach(fountain,name,geometry,waterMat);
      mesh.renderOrder=1;
      return {geometry,y,columns};
    };
    const waterLevels=[pond('Água ondulada no reservatório inferior',1.688,.463,true),
      pond('Água ondulada na taça superior',.582,1.405,false)];
    const stream=part('Jato central e regatos da fonte',0,0,0,fountain);
    const jet=attach(stream,'Jato vertical do bocal',profile([[.016,0],[.022,.053],[.024,.132],[.020,.218],
      [.017,.344],[.013,.455],[.011,.525],[0,.554]],12),film,0,1.654,0);
    const drops=[],curves=[];
    for(let i=0;i<8;i++){
      const a=i*TAU/8;
      const pos=[],uv=[],index=[];
      const cols=5,rows=16;
      for(let j=0;j<=rows;j++)for(let k=0;k<=cols;k++){
        pos.push(0,0,0);uv.push((i+k/cols)/8,1-j/rows);
        if(j>0&&k<cols){
          const v=(j-1)*(cols+1)+k,w=v+cols+1;
          index.push(v,w,v+1,v+1,w,w+1);
        }
      }
      const geometry=new T.BufferGeometry();
      geometry.setAttribute('position',new T.Float32BufferAttribute(pos,3));
      geometry.setAttribute('uv',new T.Float32BufferAttribute(uv,2));geometry.setIndex(index);
      const mesh=attach(stream,'Regato curvo que cai no reservatório',geometry,curtain);
      mesh.frustumCulled=false;
      curves.push({geometry,a,rows,cols});
      for(let k=0;k<8;k++)drops.push([0,0,0,0,1]);
    }
    const beads=K.inst(new T.SphereGeometry(.012,6,4).scale(.74,1.9,.74),film,drops,{parent:stream,cast:false});
    beads.name='Sessenta e quatro gotas em queda';beads.frustumCulled=false;beads.renderOrder=3;
    const ripple=attach(stream,'Anéis da queda de água',new T.TorusGeometry(.851,.008,5,52).rotateX(-PI/2),
      film,0,.469,0);
    const floating=part('Pétalas boiando nas duas cubas',0,0,0,fountain);
    const rosePetal=()=>{
      const shape=new T.BufferGeometry();
      const pos=[0,.01,-.043,-.027,.003,-.018,-.042,-.002,.015,-.022,.012,.040,
        .013,.017,.047,.037,.006,.024,.029,-.002,-.005,.013,.008,-.032,0,.003,.006];
      shape.setAttribute('position',new T.Float32BufferAttribute(pos,3));
      shape.setIndex([0,1,8,1,2,8,2,3,8,3,4,8,4,5,8,5,6,8,6,7,8,7,0,8]);shape.computeVertexNormals();
      return shape;
    };
    const petalPlumage=[0xb42d63,0xdf7391,0x9d2454];
    const distributed=[[],[],[]];
    // Sorteio original das posições mantido para as demais peças do cenário.
    for(let k=0;k<150;k++){
      const a=R()*TAU,r=Math.sqrt(R())*1.6;
      if(r<.35)continue;
      const driftRadius=Math.min(r,1.503);
      distributed[k%3].push([Math.cos(a)*driftRadius,.468,Math.sin(a)*driftRadius,R()*6]);
    }
    for(let k=0;k<40;k++){
      const a=R()*TAU,r=.15+R()*.35;
      distributed[k%3].push([Math.cos(a)*r,1.410,Math.sin(a)*r,R()*6,.61]);
    }
    const petalMeshes=[];
    for(const [i,placements] of distributed.entries()){
      const petalMat=K.mat(petalPlumage[i],{roughness:.76,emissive:0x853054,emissiveIntensity:.30,side:T.DoubleSide});
      const petals=K.inst(rosePetal(),petalMat,placements,{parent:floating,cast:false});
      petals.name='Pétalas de rosa curvadas na água';petals.frustumCulled=false;
      petalMeshes.push([petals,placements]);
    }

    const saucers=[];
    for(let k=0;k<8;k++){
      const a=k*PI/4+PI/8,r=1.746;
      const x=Math.cos(a)*r,z=Math.sin(a)*r;
      saucers.push([x,.592,z,0,1]);
      candles(FX+x,FZ+z,1,.608,0,false);
    }
    K.inst(profile([[0,0],[.044,0],[.058,.004],[.061,.013],[.051,.018],[.044,.014],[0,.014]],14),
      brass,saucers,{parent:fountain,cast:false}).name='Oito pires de latão das velas';

    // Pista dourada da chave e transições que podem ser interrompidas.
    const key=part('Chave de bronze revelada na fonte',.83,.505,.77,fountain);
    key.rotation.y=-.34;
    const goldKey=K.mat(0xe6b451,{roughness:.33,metalness:.55,emissive:0xffbb4b,emissiveIntensity:.73});
    attach(key,'Argola aberta da chave',new T.TorusGeometry(.067,.016,8,24).rotateX(-PI/2),goldKey,-.107,.017,0);
    attach(key,'Haste da chave',new T.CylinderGeometry(.017,.017,.250,12).rotateZ(PI/2),goldKey,.058,.017,0);
    for(const [x,w] of [[.144,.040],[.183,.031]]){
      attach(key,'Dente da chave',MIRA_BEVELED_PANEL(T,w,.030,.074,.008),goldKey,x,.016,.023);
    }
    attach(key,'Anel torneado após a argola',new T.TorusGeometry(.022,.006,6,14).rotateY(PI/2),goldKey,-.027,.017,0);
    attach(fountain,'Suporte submerso da pedra da chave',profile([[0,.164],[.130,.164],[.134,.195],
      [.111,.223],[.075,.271],[.074,.408],[.097,.443],[0,.443]],20),stoneF,.83,0,.77);
    attach(fountain,'Apoio da chave junto à água',MIRA_BEVELED_PANEL(T,.443,.051,.186,.020),
      stoneF,.83,.474,.77,{ry:-.34});
    const glint=K.halo(FX+.83,.540,FZ+.77,.34,0xffd060,0);
    glint.name='Reflexo dourado sobre a chave';
    const light=K.plight(FX,.922,FZ,0x40d8c8,1.28,7);
    const pool=K.pool(FX,FZ,3.25,0x30c0b0,.35);
    const droplet=new T.Object3D();
    const cool=new T.Color(0x38898a),warm=new T.Color(0xbc792b);
    const coolGlow=new T.Color(0x236c70),warmGlow=new T.Color(0xef8424);
    const coolLight=new T.Color(0x40d8c8),warmLight=new T.Color(0xffb943);
    let seal=0,revision=0;
    const paint=(p)=>{
      seal=p;
      waterMat.color.copy(cool).lerp(warm,p);
      waterMat.emissive.copy(coolGlow).lerp(warmGlow,p);
      waterMat.emissiveIntensity=.68+.47*p;
      light.color.copy(coolLight).lerp(warmLight,p);
      pool.material.color.copy(light.color).multiplyScalar(.34+.35*p);
      const flow=1-p;
      stream.visible=flow>.012;
      film.opacity=.62*flow;
      curtain.opacity=.57*flow;
      jet.scale.set(1-.72*p,1-.40*p,1-.72*p);
      key.visible=p>.48;glint.visible=p>.48;
      key.position.y=.467+.053*p;
      glint.material.color.set(0xffd060).multiplyScalar(p*.74);
    };
    K.tell('chave',live=>{
      const current=++revision;
      if(!live){paint(1);return;}
      paint(0);
      K.anim(1.4,e=>{if(current===revision)paint(e);});
    },()=>{revision++;paint(0);});
    paint(0);
    const wave=(a,r,t,flow)=>(.64*Math.sin(r*19-t*5.6)+.36*Math.min(1,r/.30)*Math.sin(a*4+t*2.1))*.009*flow;
    const animate=(t)=>{
      const flow=1-seal;
      for(const {geometry,y,columns} of waterLevels){
        const points=geometry.attributes.position;
        for(let i=0;i<points.count;i++){
          const [a,r,edge]=columns[i];
          points.setY(i,y+(edge?0:wave(a,r,t,flow)));
        }
        points.needsUpdate=true;geometry.computeVertexNormals();
      }
      if(stream.visible){
        for(const [i,{geometry,a,rows,cols}] of curves.entries()){
          const points=geometry.attributes.position;
          for(let j=0;j<=rows;j++)for(let k=0;k<=cols;k++){
            const u=j/rows,across=(k/cols-.5)*(.239-.10*u);
            const angle=a+across+.012*Math.sin(t*4+i+u*13)*u;
            const r=.641+.229*u+.021*Math.sin(t*5+u*12+i)*u;
            points.setXYZ(j*(cols+1)+k,Math.cos(angle)*r,1.431-.959*Math.pow(u,1.38),Math.sin(angle)*r);
          }
          points.needsUpdate=true;geometry.computeVertexNormals();
          for(let k=0;k<8;k++){
            const u=(t*.92+k/8+i*.077)%1,angle=a+Math.sin(k*2.4+i)*.102;
            const r=.650+.246*u;
            droplet.position.set(Math.cos(angle)*r,1.42-.942*u*u,Math.sin(angle)*r);
            droplet.scale.setScalar(.48+.44*flow+.15*Math.sin(k*2.7+i));
            droplet.updateMatrix();beads.setMatrixAt(i*8+k,droplet.matrix);
          }
        }
        beads.instanceMatrix.needsUpdate=true;
        ripple.scale.setScalar(1+.036*Math.sin(t*5.6));
      }
      waterTex.offset.set(Math.sin(t*.22)*.025,t*.023);
      curtainTex.offset.y=-t*.91;
      floating.rotation.y=t*.039;
      for(const [mesh,placements] of petalMeshes){
        for(const [i,[x,y,z,yaw,scale=1]] of placements.entries()){
          const a=Math.atan2(z,x)-floating.rotation.y,r=Math.hypot(x,z);
          droplet.position.set(x,y+wave(a,r,t,flow),z);
          droplet.rotation.set(0,yaw,0);droplet.scale.setScalar(scale);
          droplet.updateMatrix();mesh.setMatrixAt(i,droplet.matrix);
        }
        mesh.instanceMatrix.needsUpdate=true;
      }
      droplet.rotation.set(0,0,0);
      light.intensity=(1.28+.57*seal)+Math.sin(t*3)*.11;
    };
    animate(0);K.tick((dt,t)=>animate(t));
    K.ringSlots(FX,FZ,8,2.55,'talk',0,.4);
    K.slot(-1.9,2.6,-4,6,'selfie');K.slot(2.6,-1.2,5,-3,'selfie');

    // Quatro canteiros com paredes espessas, solo rebaixado e rebordo de zellige.
    const bedStone=K.vcol({roughness:.81,emissive:0x8f715e,emissiveIntensity:.37});
    const bedCeramic=K.vcol({roughness:.44,metalness:.08,emissive:0x5c6d66,emissiveIntensity:.35});
    const littleHerbs=[],beddingFlowers=[[],[],[]],flowerCores=[];
    const petalTip=new T.SphereGeometry(1,6,4).scale(.028,.013,.045);
    const gardenSoil=K.mat(0x625047,{roughness:.99,emissive:0x654a49,emissiveIntensity:.25});
    const box=([w,h,d],corner,[x,y,z])=>MIRA_BEVELED_PANEL(T,w,h,d,corner).translate(x,y,z);
    const frameParts=[],ceramicParts=[],panels=[],tileSlots=[];
    for(const side of [-1,1]){
      frameParts.push([box([2.305,.443,.194],.029,[0,.223,side*1.055]),0xba917b],
        [box([.194,.443,1.930],.028,[side*1.055,.223,0]),0xaa8878]);
      ceramicParts.push([box([2.35,.071,.229],.019,[0,.477,side*1.056]),0x6e9a86],
        [box([.229,.071,1.991],.019,[side*1.056,.477,0]),0x608d7e]);
      for(let i=0;i<12;i++){
        const a=-1.036+i*.188;
        tileSlots.push([a,.264,side*1.158,side>0?0:PI],[side*1.158,.264,a,side*PI/2]);
      }
      panels.push([box([2.264,.172,.037],.015,[0,.267,side*1.149]),0x918178],
        [box([.037,.172,2.264],.015,[side*1.149,.267,0]),0x918178]);
      for(const x of [-1.075,1.075]){
        ceramicParts.push([box([.148,.038,.148],.017,[x,.518,side*1.056]),0xdeb791]);
      }
    }
    const edging=K.juntar(frameParts.concat(panels)),capMesh=K.juntar(ceramicParts);
    const flags=K.juntar([
      [new T.BoxGeometry(.179,.129,.018),0x426c63],
      [new T.BoxGeometry(.085,.085,.022).rotateZ(PI/4).translate(0,0,.012),0xe1b88d],
      [new T.BoxGeometry(.030,.030,.023).rotateZ(PI/4).translate(0,0,.018),0x749d85],
    ]);
    const sprigStem=[];
    for(const [bx,bz] of [[-4.6,-3.8],[4.6,-3.8],[-4.6,4.1],[4.6,4.1]]){
      const planter=part('Canteiro quadrado com zellige',bx,0,bz);
      K.add(edging,bedStone,0,0,0,{parent:planter,cast:false}).name='Alvenaria espessa da caixa do canteiro';
      K.add(capMesh,bedCeramic,0,0,0,{parent:planter,cast:false}).name='Rebordo vidrado dos quatro lados';
      K.add(MIRA_BEVELED_PANEL(T,1.993,.042,1.993,.026),gardenSoil,0,.396,0,
        {parent:planter,cast:false}).name='Terra rebaixada visível no canteiro';
      K.inst(flags,bedCeramic,tileSlots,{parent:planter,cast:false}).name='Quarenta e oito pastilhas de zellige por canteiro';
      orangeTree(bx,bz,.416,1.24);
      for(let k=0;k<16;k++){
        const a=R()*TAU,rr=.45+R()*.55,turn=R()*6,scale=.7+R()*.8;
        const x=bx+Math.cos(a)*rr,z=bz+Math.sin(a)*rr;
        for(let j=0;j<3;j++){
          littleHerbs.push([x+.019*Math.cos(a+j),.48+j*.029,z+.025*Math.sin(a+j),
            turn+j*2.40,scale*.67,.36+.18*j]);
        }
      }
      for(let k=0;k<10;k++){
        const a=R()*TAU,r=.60+R()*.40,h=.60+R()*.060,x=bx+Math.cos(a)*r,z=bz+Math.sin(a)*r;
        sprigStem.push([twigMesh([new T.Vector3(x,.418,z),new T.Vector3(x-.014,h-.052,z),
          new T.Vector3(x,h,z)],.0047,5),0x63805a]);
        for(let j=0;j<5;j++){
          const t=j*TAU/5;
          beddingFlowers[k%3].push([x+.032*Math.sin(t),h,z+.032*Math.cos(t),t,1,.12]);
        }
        flowerCores.push([x,h+.011,z]);
      }
      K.col(bx-1.17,bz-1.17,bx+1.17,bz+1.17);
      const lx=bx+(bx<0?1:-1),lz=bz+(bz<0?1:-1);
      lantern(lx,.51,lz,.60,{k:2.2,hk:.4});projPool(lx,lz,1.1,0xffb050,.35);
    }
    K.inst(bladeMesh,K.mat(0x527b54,{side:T.DoubleSide,roughness:.72,emissive:0x50674b,emissiveIntensity:.37}),
      littleHerbs,{cast:false}).name='Cento e noventa e duas folhas de menta nos canteiros';
    K.merge(sprigStem,citrusWood,{cast:false}).name='Quarenta hastes entre os canteiros';
    beddingFlowers.forEach((l,i)=>{
      K.inst(petalTip,K.mat([0xb04d73,0xd7c2ad,0xcf7b9a][i],{roughness:.74,
        emissive:[0x7e384f,0xb4846c,0xa75170][i],emissiveIntensity:.43}),l,{cast:false})
        .name='Pétalas do canteiro, variedade '+(i+1);
    });
    K.inst(new T.SphereGeometry(.015,6,4),K.mat(0xdcb06c,{roughness:.79}),flowerCores,
      {cast:false}).name='Quarenta miolos das flores dos canteiros';
    // Pétalas caídas também têm curvatura e ficam sobre os mosaicos do caminho.
    {
      const lists=[[],[],[]];
      for(let k=0;k<360;k++){
        const a=R()*TAU,r=2.2+Math.pow(R(),1.6)*5.5;
        const x=FX+Math.cos(a)*r,z=FZ+Math.sin(a)*r*.9;
        if(Math.abs(x)>3.3&&Math.abs(x)<5.9&&((z>-5.1&&z<-2.5)||(z>2.8&&z<5.4)))continue;
        const onTile=Math.abs(x)<.47||Math.abs(z-FZ)<.47;
        lists[k%3].push([x,onTile?.028:.013,z,R()*6,k%6*.09+.77]);
      }
      for(const [i,positions] of lists.entries()){
        const mesh=K.inst(rosePetal(),K.mat(petalPlumage[i],{roughness:.79,emissive:0x823350,
          emissiveIntensity:.29,side:T.DoubleSide}),positions,{cast:false});
        mesh.name='Pétalas de rosa sobre o bejmat e o zellige';
      }
    }

    // Galeria de sete arcos. Cantaria, estuque em relevo, zellige e beiral sobre madeira.
    const ARC=[-10.2,-6.8,-3.4,0,3.4,6.8,10.2];
    {
      const gallery=part('Galeria dos sete arcos do riad');
      const carved=K.vcol({roughness:.91,emissive:0x9b7963,emissiveIntensity:.25});
      const tinted=K.vcol({roughness:.52,metalness:.11,emissive:0x5a5946,emissiveIntensity:.28});
      const wood=K.vcol({roughness:.67,emissive:0x68503f,emissiveIntensity:.30});
      const tileM=K.vcol({roughness:.32,metalness:.16,emissive:0x35544d,emissiveIntensity:.36});
      const baseStone=K.mat(0xd1ae8f,{roughness:.87,emissive:0xc3a07f,emissiveIntensity:.30});
      const beam=(points,r,steps=18,sides=5)=>new T.TubeGeometry(
        new T.CatmullRomCurve3(points.map(v=>new T.Vector3(...v))),steps,r,sides);
      const lifted=(parent,name,parts,material)=>{
        const mesh=K.merge(parts,material,{parent,cast:false});
        mesh.name=name;return mesh;
      };
      const front=part('Fachada vazada com sete passagens',0,0,-9,gallery);
      const galleryEnd=12.385; // Passagem aberta entre o último arco e a escada.
      const wall=new T.Shape();
      wall.moveTo(-14.75,0);wall.lineTo(galleryEnd,0);wall.lineTo(galleryEnd,3.23);
      wall.lineTo(-14.75,3.23);wall.closePath();
      let arch;
      for(const x of ARC){
        const opening=new T.Path();
        arch=horseshoe(opening,x,0,.85,1.35);
        wall.holes.push(opening);
      }
      attach(front,'Parede espessa dos arcos',new T.ExtrudeGeometry(wall,{depth:.45,bevelEnabled:false,
        curveSegments:22}),baseStone);
      const {r,yc,phi}=arch;
      const trimZ=-8.513;
      const archSlabs=[];
      const joints=[];
      const limestone=[0xd2b196,0xe0c8aa,0xc5a78f,0xe9cfac];
      const arcPoint=(a,radius)=>[Math.cos(a)*radius,yc+Math.sin(a)*radius];
      for(let j=0;j<17;j++){
        const a=-phi+j*(PI+2*phi)/17+.009,b=-phi+(j+1)*(PI+2*phi)/17-.009;
        const inset=[];
        for(let k=0;k<=4;k++)inset.push(arcPoint(a+(b-a)*k/4,r+.013));
        for(let k=4;k>=0;k--)inset.push(arcPoint(a+(b-a)*k/4,r+(j===8?.218:.186)));
        const shape=cut(inset,.095).translate(0,0,-.043);
        archSlabs.push([shape,limestone[j%4]]);
        const c=(a+b)*.5;
        const speck=point(c,r+.105);
        joints.push([new T.SphereGeometry(.026,8,4).scale(1,.76,.41).translate(speck[0],yc+speck[1],.061),
          j%3?0x987c63:0xa88059]);
      }
      const archPieces=K.juntar(archSlabs);
      const arches=part('Sete arcos de aduelas facetadas',0,0,0,gallery);
      const surrounds=part('Sete molduras de estuque e juntas cerâmicas',0,0,0,gallery);
      const lacquered=[];
      const wallBorders=[];
      const carvedStuds=K.juntar(joints);
      for(const [i,x] of ARC.entries()){
        const archGroup=part('Arco em ferradura '+(i+1),x,0,trimZ,arches);
        attach(archGroup,'Dezessete aduelas com juntas rebaixadas',archPieces,carved);
        attach(archGroup,'Pontos em relevo nas aduelas',carvedStuds,tinted);
        attach(archGroup,'Friso interno de cerâmica verde',new T.TorusGeometry(r+.031,.018,6,33,PI+2*phi)
          .rotateZ(-phi),greenTile,0,yc,.065);
        attach(archGroup,'Filete exterior de latão fosco',new T.TorusGeometry(r+.185,.014,5,36,PI+2*phi)
          .rotateZ(-phi),brass,0,yc,.059);
        const jambs=[];
        for(const s of [-1,1]){
          for(let j=0;j<8;j++){
            jambs.push([MIRA_BEVELED_PANEL(T,.150,.157,.105,.014)
              .translate(s*.927,.103+j*.165,0),limestone[(j+i+(s>0?2:0))%4]]);
          }
          jambs.push([MIRA_BEVELED_PANEL(T,.229,.101,.139,.026).translate(s*.920,.072,.033),0xc3a189]);
          jambs.push([MIRA_BEVELED_PANEL(T,.231,.091,.143,.021).translate(s*.933,1.344,.027),0xd8c6a1]);
          lacquered.push([new T.BoxGeometry(.043,2.583,.049).translate(x+s*1.235,1.589,-8.475),0x34675d],
            [new T.BoxGeometry(.015,2.583,.050).translate(x+s*1.276,1.589,-8.470),0xab8755]);
        }
        lifted(archGroup,'Ombreiras com fiadas, bases e impostas',jambs,carved);
        lacquered.push([new T.BoxGeometry(2.554,.047,.048).translate(x,2.904,-8.479),0x3f7969],
          [new T.BoxGeometry(2.57,.017,.051).translate(x,2.952,-8.474),0xbb925c]);
        for(const s of [-1,1]){
          wallBorders.push([x+s*1.047,2.615,-8.472,s*PI/9,1]);
          wallBorders.push([x+s*.868,2.735,-8.471,0,[.72,.72,1]]);
        }
      }
      lifted(surrounds,'Alfizes em filetes verdes e dourados',lacquered,tinted);
      const rosette=[];
      for(let j=0;j<8;j++){
        const a=j*PI/4;
        const centre=[Math.cos(a)*.07,Math.sin(a)*.07];
        const strip=[];
        for(let k=0;k<=12;k++){
          const b=k*PI/6;
          const u=.048*Math.cos(b),v=.026*Math.sin(b);
          strip.push([centre[0]+u*Math.cos(a)-v*Math.sin(a),centre[1]+u*Math.sin(a)+v*Math.cos(a),.002]);
        }
        rosette.push([beam(strip,.011,14),j%2?0xe0c8a9:0xc4a98c]);
      }
      rosette.push([new T.SphereGeometry(.025,10,5).scale(1,1,.65),0xb48356]);
      K.inst(K.juntar(rosette),carved,wallBorders,{parent:surrounds,cast:false}).name='Rosetas em relevo nos tímpanos';
      const frieze=[];
      for(let j=0;j<88;j++)frieze.push([-14.42+j*.307,3.002,-8.513,0,1]);
      const coil=[];
      for(const sign of [-1,1]){
        const line=[];
        for(let j=0;j<=16;j++){
          const x=-.144+j*.018;
          line.push([x,sign*.042*Math.cos(x/.144*PI),.025+sign*.004]);
        }
        coil.push([beam(line,.0125,16),sign===1?0xc5a987:0xd9bea3]);
      }
      K.inst(K.juntar(coil),carved,frieze,{parent:surrounds,cast:false}).name='Friso contínuo de estuque entrelaçado';

      const dado=part('Rodapés de zellige sob as pilastras',0,0,0,gallery);
      const masonry=[];
      const tiles=[];
      const pierPositions=[[-12.79,3.40],[-8.5,1.48],[-5.1,1.48],[-1.7,1.48],
        [1.7,1.48],[5.1,1.48],[8.5,1.48],[11.90,.94]];
      for(const [x,w] of pierPositions){
        masonry.push([MIRA_BEVELED_PANEL(T,w,.880,.047,.018).translate(x,.476,-8.526),0x786451],
          [MIRA_BEVELED_PANEL(T,w+.043,.051,.084,.012).translate(x,.062,-8.51),0x9b8264],
          [MIRA_BEVELED_PANEL(T,w+.034,.064,.086,.014).translate(x,.937,-8.502),0x3f7766]);
        const n=Math.round(w/.48),pitch=w/n;
        for(let j=0;j<n;j++)for(let k=0;k<2;k++){
          tiles.push([x+(j+.5-n*.5)*pitch,.263+k*.407,-8.495,0,1]);
        }
      }
      lifted(dado,'Bases, rejuntes e coroamento esmaltado dos rodapés',masonry,tinted);
      K.inst(K.juntar(panelPieces(.455,.381)),zellige,tiles,{parent:dado,cast:false}).name='Mosaicos cortados das pilastras';

      const eaves=part('Beiral de cedro com telhas verdes',0,0,0,gallery);
      const timber=[];
      for(let i=0;i<91;i++){
        const x=-14.61+i*.298;
        timber.push([MIRA_BEVELED_PANEL(T,.089,.108,.483,.012).translate(x,3.109,-8.425),i%4?0x73513c:0x8f5f43]);
        timber.push([MIRA_BEVELED_PANEL(T,.068,.121,.200,.017).translate(x,3.052,-8.292),0x5d4233]);
      }
      timber.push([MIRA_BEVELED_PANEL(T,27.03,.087,.341,.016).translate(-1.22,3.178,-8.511),0x634334],
        [MIRA_BEVELED_PANEL(T,27.08,.061,.099,.012).translate(-1.22,3.090,-8.211),0x956341]);
      lifted(eaves,'Apoios de cedro moldado do beiral',timber,wood);
      const tileVertices=[],tileIndices=[],tileSamples=10;
      for(let row=0;row<2;row++)for(let j=0;j<=tileSamples;j++){
        const a=-PI*.5+j/tileSamples*PI;
        tileVertices.push(.106*Math.sin(a),Math.cos(a)*.082-row*.122,row*.319-.1595);
        if(row&&j<tileSamples){
          const k=j,l=tileSamples+1+j;
          tileIndices.push(k,l,k+1,k+1,l,l+1);
        }
      }
      const shingle=new T.BufferGeometry();
      shingle.setAttribute('position',new T.Float32BufferAttribute(tileVertices,3));
      shingle.setIndex(tileIndices);shingle.computeVertexNormals();
      const tileShell=[shingle,shingle.clone().translate(0,-.011,0)];
      const topTile=K.juntar(tileShell.map((geo,i)=>[geo,i?0x39755d:0x578d74]));
      const tilesRoof=[];
      for(let course=0;course<2;course++)for(let j=0;j<117;j++){
        tilesRoof.push([-14.784+j*.232+(course?.012:0),3.295-course*.095,-8.565+course*.259,0,1]);
      }
      const ceramic=tileM.clone();ceramic.side=T.DoubleSide;
      K.inst(topTile,ceramic,tilesRoof,{parent:eaves,cast:false}).name='Duas fiadas de telhas curvas esmaltadas';
      K.bulbs([-14.5,3,-8.3],[-.2,3,-8.3],26,.25,0xffc070,2.4,eaves);
      K.bulbs([.2,3,-8.3],[12.4,3,-8.3],22,.25,0xffc070,2.4,eaves);

      const indoors=part('Interior da galeria com teto de cedro',0,0,0,gallery);
      const bejmat=floorTex.clone();
      bejmat.rotation=0;bejmat.repeat.set(9,.92);bejmat.needsUpdate=true;
      attach(indoors,'Piso de bejmat da galeria',new T.PlaneGeometry(29.4,3).rotateX(-PI/2),
        K.texMat(bejmat,{roughness:.68,emissive:0x664c3b,emissiveIntensity:.22}),0,.007,-10.4);
      const tadelakt=K.canvasTex(640,192,(c,w,h)=>{
        const r=K.rng(15041),wash=c.createLinearGradient(0,0,0,h);
        wash.addColorStop(0,'#dcbd91');wash.addColorStop(.51,'#d9af82');wash.addColorStop(1,'#b88862');
        c.fillStyle=wash;c.fillRect(0,0,w,h);
        K.manchas(c,w,h,r,210,['154,100,69','246,224,181','170,119,79'],13,42,.16);
        for(let i=0;i<2300;i++){
          c.fillStyle=i%2?'rgba(197,137,90,.14)':'rgba(238,214,169,.21)';
          c.fillRect(r()*w,r()*h,1.04+r()*2.4,1.13);
        }
      },[3,1]);
      const backing=MIRA_BEVELED_PANEL(T,29.4,3.2,.20,.018);
      const backP=backing.attributes.position,backUV=backing.attributes.uv;
      for(let i=0;i<backP.count;i++)backUV.setXY(i,(backP.getX(i)+14.7)/29.4,(backP.getY(i)+1.6)/3.2);
      attach(indoors,'Parede polida de tadelakt ao fundo',backing,
        K.texMat(tadelakt,{roughness:.59,relief:.18}),0,1.6,-11.9);
      const topBead=[];
      for(const [y,d] of [[.907,.029],[.944,.018],[2.951,.040]]){
        topBead.push([MIRA_BEVELED_PANEL(T,29.42,.037,d,.006).translate(0,y,-11.767),
          y<1?0xbd9c75:0x9c7555]);
      }
      lifted(indoors,'Arremates de cal ao redor do mosaico',topBead,K.vcol({roughness:.83}));
      const innerDado=[];
      for(let j=0;j<50;j++)for(let k=0;k<2;k++)innerDado.push([-14.44+j*.589,.275+.425*k,-11.789,0,1]);
      K.inst(K.juntar(panelPieces(.561,.404)),zellige,innerDado,{parent:indoors,cast:false})
        .name='Mosaico da parede interior da galeria';
      attach(indoors,'Forro escuro de madeira',new T.BoxGeometry(29.4,.072,3.0),cedarDk,0,3.139,-10.4);
      const ceiling=[];
      for(let j=0;j<33;j++){
        const x=-14.47+j*.91;
        ceiling.push([MIRA_BEVELED_PANEL(T,.121,.145,2.91,.013).translate(x,3.069,-10.398),0x644938]);
      }
      for(const z of [-11.47,-9.31])ceiling.push([new T.BoxGeometry(29.4,.099,.126)
        .translate(0,3.012,z),0x8d6045]);
      lifted(indoors,'Trinta e três travessas do teto',ceiling,wood);
      for(const [index,x] of [-6.8,6.8].entries()){
        const doorGroup=part('Porta de cedro entalhado '+(index+1),x,0,-11.718,indoors);
        attach(doorGroup,'Marco das duas folhas',MIRA_BEVELED_PANEL(T,1.452,2.45,.096,.041),
          cedarDk,0,1.228,0);
        const doorwork=[],nails=[];
        for(const side of [-1,1]){
          const cx=side*.311;
          doorwork.push([MIRA_BEVELED_PANEL(T,.608,2.24,.073,.014).translate(cx,1.16,.066),0x6f492f]);
          for(const y of [.52,1.42,1.97]){
            doorwork.push([MIRA_BEVELED_PANEL(T,.493,.385,.044,.022).translate(cx,y,.113),0x856040],
              [MIRA_BEVELED_PANEL(T,.413,.31,.042,.018).translate(cx,y,.143),0x5c3c2c]);
            doorwork.push([cut(polygon(4,.09,0),.007).translate(cx,y,.169),0xb4844f]);
          }
          for(const dx of [-.250,.250])for(let j=0;j<16;j++){
            nails.push([cx+dx,.169+j*.13,.120,0,1]);
          }
          attach(doorGroup,'Argola de puxar em latão',new T.TorusGeometry(.042,.006,6,20),brass,
            side*.095,1.085,.185);
        }
        lifted(doorGroup,'Painéis, molduras e losangos de cedro',doorwork,wood);
        K.inst(new T.SphereGeometry(.009,6,4),brass,nails,{parent:doorGroup,cast:false}).name='Cravos de latão das portas';
      }
      for(const x of [-10.2,-3.4,3.4,10.2]){
        const niche=part('Nicho de parede com lamparina',x,1.182,-11.747,indoors);
        const outline=new T.Shape();horseshoe(outline,0,0,.313,.484,1.09);
        attach(niche,'Silhueta do nicho em ferradura',new T.ShapeGeometry(outline,14),cedarDk);
        attach(niche,'Soleira em cedro do nicho',MIRA_BEVELED_PANEL(T,.729,.077,.243,.017),cedar,0,.027,.10);
        attach(niche,'Lamparina no nicho',profile([[0,.071],[.084,.071],[.108,.108],[.091,.145],
          [.066,.151],[.037,.207],[0,.232]],19),brass,0,0,.122);
        attach(niche,'Pavio aceso da lamparina',new T.SphereGeometry(.027,9,6).scale(.70,1.42,.70),
          K.glow(0xffc47c,1.32),0,.252,.122);
        K.halo(0,.255,.164,.263,0xff9a55,.67,niche);
      }
      for(const x of [-10.2,-6.8,-3.4,3.4,6.8,10.2]){
        const hanging=lantern(x,2.05,-9.90,.7,{hang:.600,k:1.8,hk:.53,parent:indoors});
        hanging.g.name='Lanterna suspensa da galeria';
        K.pool(x,-9.9,1.0,0xffb050,.45,.012);
      }
      for(const [i,x] of [-8.5,8.5,-1.7,1.7].entries()){
        const seat=part('Banco estofado no interior '+(i+1),x,0,-11.4,indoors);
        attach(seat,'Travessa de cedro do banco',MIRA_BEVELED_PANEL(T,1.631,.107,.615,.033),cedarDk,0,.154,0);
        for(const sx of [-.693,.693])for(const z of [-.216,.216]){
          attach(seat,'Pé torneado do banco',profile([[0,0],[.048,0],[.052,.018],[.044,.062],
            [.032,.107],[.050,.153],[0,.153]],11),cedar,sx,0,z);
        }
        const upholstered=fabric(pk([0x8a1a2a,0x1f3a5a,0x2c5a3a]));
        attach(seat,'Assento com três almofadas',K.rbox(1.585,.188,.548,.048),upholstered,0,.280,0);
        attach(seat,'Encosto revestido do banco',K.rbox(1.598,.390,.157,.051),upholstered,0,.451,-.241,{rx:-.08});
        for(let k=0;k<3;k++){
          const pillow=cushion(-.50+k*.50,.487,-.180,.418,.132,.351,
            pk([0xd9a441,0xc8322f,0x2a5aa8,0xf2ead8]),{rx:-.22,parent:seat});
          pillow.name='Almofada apoiada no encosto';
        }
      }
    }

    // Lanterna da missão. O pavio apaga, e a luz desaparece da fachada e do piso.
    const bigLan=lantern(0,1.25,-8.78,2.1,{hang:.495,k:2.35,hk:.68,color:0xffb050,detail:true});
    const lampPower=1.58;
    const bigLight=K.plight(0,1.6,-8.2,0xffb050,lampPower,9);
    bigLight.name='Luz real da lanterna central';
    const bigProj=projPool(0,-7.2,3,0xffa040,.85,.03);
    bigProj.name='Projeção da lanterna central no piso';
    const bigProjW=new T.Mesh(new T.PlaneGeometry(3.25,2.50),new T.MeshBasicMaterial({
      map:projTex,color:new T.Color(0xffa040).multiplyScalar(.45),transparent:true,
      blending:T.AdditiveBlending,depthWrite:false,toneMapped:false
    }));
    bigProjW.position.set(0,1.464,-11.766);K.root.add(bigProjW);
    bigProjW.name='Projeção da lanterna central na parede';
    const lampColor=new T.Color(0xffb050);
    const faded=new T.Color(0x2c1b18);
    let lampLevel;
    const setLantern=level=>{
      lampLevel=level;
      const on=level>.015;
      bigLan.bodyM.color.copy(faded).lerp(lampColor,level).multiplyScalar(.94+1.60*level);
      bigLan.halo.visible=on;
      bigLan.halo.material.color.copy(lampColor).multiplyScalar(.59*level);
      bigLight.intensity=lampPower*level;
      bigProj.visible=on;bigProjW.visible=on;
      bigProj.material.color.set(0xffa040).multiplyScalar(.85*level);
      bigProjW.material.color.set(0xffa040).multiplyScalar(.48*level);
    };
    let lampVersion=0;
    K.tick((dt,t)=>{
      bigLan.pivot.rotation.y=.28*Math.sin(t*.61);
      bigLan.pivot.rotation.z=.032*Math.sin(t*.93);
      bigProj.rotation.y=bigLan.pivot.rotation.y;
    });
    K.tell('lanterna',live=>{
      const version=++lampVersion;
      if(!live){setLantern(0);return;}
      K.anim(1.20,(e,u)=>{
        if(version!==lampVersion)return;
        const flicker=.38+.62*Math.max(0,Math.cos(u*PI*8.5));
        setLantern(u>.92?0:(1-e)*flicker);
      });
    },()=>{lampVersion++;setLantern(1);});
    setLantern(1);
    [-11.6,-8.5,-5.1,-1.7,1.7,5.1,10.4].forEach(x=>K.slot(x,-7.75,x,-5,'talk'));
    for(const x of [-12,-8.5,-5.1,-1.7,1.7,5.1,8.5,11.8])candles(x,-8.25,3,0,.1);

    const stairTile=(w,h)=>{
      const pieces=[];
      const inlay=(points,x,y,z,color,lip=0)=>{
        const face=new T.ShapeGeometry(shapeOf(points)).translate(x,y,z);
        pieces.push([face,palette[color]]);
        if(!lip)return;
        const positions=[],indices=[];
        for(const [i,[a,b]] of points.entries()){
          positions.push(a+x,b+y,z,a+x,b+y,z-lip);
          const next=(i+1)%points.length;
          indices.push(i*2,i*2+1,next*2,next*2,i*2+1,next*2+1);
        }
        const edge=new T.BufferGeometry();
        edge.setAttribute('position',new T.Float32BufferAttribute(positions,3));
        edge.setIndex(indices);edge.computeVertexNormals();
        pieces.push([edge,palette[color]]);
      };
      const core=Math.min(w*.29,h*.406);
      inlay(flowerStar(core),0,0,.014,2,.007);
      inlay(polygon(8,core*.283,PI/8),0,0,.016,3,.002);
      for(const sx of [-1,1])for(const sy of [-1,1]){
        inlay(polygon(4,h*.118,0),sx*w*.307,sy*h*.207,.012,sx===sy?4:1,.003);
        inlay(polygon(4,h*.048,PI/4),sx*w*.334,sy*h*.350,.012,5);
      }
      const rectangle=(ww,hh)=>[[-ww*.5,-hh*.5],[ww*.5,-hh*.5],[ww*.5,hh*.5],[-ww*.5,hh*.5]];
      for(const sy of [-1,1])for(let i=0;i<6;i++){
        inlay(rectangle(w/6-.009,.015),w/6*(i-2.5),sy*h*.457,.010,(i+(sy<0?1:0))%2?3:4);
      }
      for(const sx of [-1,1])inlay(rectangle(.017,h*.875),sx*w*.486,0,.011,1);
      return K.juntar(pieces);
    };

    // Escadaria entre o pátio e o terraço. As pisadas seguem a rampa do agente.
    const stairLayout={x:13.4,front:-2.5,back:-9.2,width:1.71,count:17};
    {
      const {x,front,back,width,count}=stairLayout;
      const pitch=(front-back)/count,rise=L1/count;
      const g=part('Escadaria revestida do Riad',x,0,front);
      const sandstone=K.vcol({roughness:.84,emissive:0x805d48,emissiveIntensity:.28});
      const pottery=K.vcol({roughness:.39,emissive:0x52493b,emissiveIntensity:.38});
      const cedarwork=K.vcol({roughness:.58,emissive:0x695146,emissiveIntensity:.30});
      const treadColors=[0xc68d68,0xbb7c5a,0xcd9872,0xbf8765,0xd0a07c];
      const base=[],steps=[],edges=[],risers=[],facades=[];
      const depth=pitch+.009;
      const stone=MIRA_BEVELED_PANEL(T,width+.006,.043,depth,.012);
      stone.computeBoundingBox();
      const tileX=width/6;
      for(let i=0;i<count;i++){
        const y=(i+.5)*rise,z=-(i+.5)*pitch;
        base.push([new T.BoxGeometry(width-.024,y,pitch+.005).translate(0,y*.5,z),0xb97d58]);
        steps.push([stone.clone().translate(0,y-stone.boundingBox.max.y,z),treadColors[i%5]]);
        edges.push([MIRA_BEVELED_PANEL(T,width+.026,.037,.068,.008)
          .translate(0,y-.017,z+pitch*.5-.001),i%2?0xb47754:0xd19a72]);
        if(i>0){
          risers.push([new T.BoxGeometry(width+.008,.172,.029)
            .translate(0,y-.102,z+pitch*.5+.010),0x896654]);
          for(let j=0;j<6;j++)facades.push([(j-2.5)*tileX,y-.112,z+pitch*.5+.036,0,1]);
        }
      }
      K.merge(base,sandstone,{parent:g,cast:false}).name='Núcleo de alvenaria dos degraus';
      K.merge(steps,sandstone,{parent:g,cast:false}).name='Dezessete pisadas de pedra chanfrada';
      K.merge(edges,sandstone,{parent:g,cast:false}).name='Dezessete bocéis das pisadas';
      K.merge(risers,sandstone,{parent:g,cast:false}).name='Suportes dos espelhos dos degraus';
      K.inst(stairTile(tileX-.013,.150),zellige,facades,{parent:g,cast:false})
        .name='Noventa e seis módulos dos espelhos';

      const threshold=MIRA_BEVELED_PANEL(T,width+.012,.070,.105,.012);
      threshold.computeBoundingBox();
      attach(g,'Soleira da chegada ao terraço',threshold,plasterLt,
        0,L1-threshold.boundingBox.max.y,back-front+.022);
      const run=front-back,angle=Math.atan2(L1,run),length=Math.hypot(L1,run);
      const flank=(a,b,h)=>cut([[0,0],[-run,0],[-run,L1+h],[0,h]],b)
        .rotateY(-PI/2).translate(a,0,0);
      const cheek=.168;
      const rails=[[-.913,.64],[.952,.56]];
      for(const [i,[side,high]] of rails.entries()){
        attach(g,'Mureta inclinada da escada '+(i+1),flank(side+cheek*.5,cheek,high),plasterLt);
        attach(g,'Coroamento verde da escada '+(i+1),
          MIRA_BEVELED_PANEL(T,.224,.056,length+.02,.012).rotateX(angle),
          greenTile,side,L1*.5+high+.031,-run*.5);
        const cells=[];
        const sideWall=side+(i===0?-1:1)*(cheek*.5+.003);
        for(let j=0;j<16;j++){
          const u=(j+.5)/16;
          cells.push([sideWall,L1*u+high-.191,-run*u,-PI*.5*(i===0?1:-1),1]);
        }
        K.inst(stairTile(.346,.241),zellige,cells,{parent:g,cast:false})
          .name='Zellige encaixado na mureta '+(i+1);
        const fittings=[];
        for(const u of [.055,.22,.39,.56,.73,.90]){
          const y=L1*u+high+.066,z=-run*u;
          fittings.push([MIRA_BEVELED_PANEL(T,.103,.028,.105,.007).translate(side,y,z),0x9e7e56],
            [new T.CylinderGeometry(.018,.026,.275,10).translate(side,y+.151,z),0x825b47],
            [new T.SphereGeometry(.029,10,6).translate(side,y+.278,z),0xb78f60]);
        }
        fittings.push([
          profile([[0,-length*.5],[.036,-length*.5],[.040,-length*.5+.034],
            [.034,-length*.5+.066],[.033,length*.5-.067],[.042,length*.5-.029],
            [.035,length*.5],[0,length*.5]],17).rotateX(-PI/2+angle)
            .translate(side,L1*.5+high+.34,-run*.5),0x70442e]);
        K.merge(fittings,cedarwork,{parent:g,cast:false}).name='Corrimão com sapatas '+(i+1);
      }
      const sills=[];
      for(let i=0;i<4;i++){
        const k=2+i*4,z=front-(k+.5)*pitch,y=(k+.5)*rise;
        sills.push([profile([[0,0],[.049,0],[.058,.007],[.060,.012],
          [.055,.020],[.046,.020],[.040,.012],[0,.011]],18)
          .translate(-.65,y,z-front),0xad8155]);
        candles(x-.65,z,1,y+.012,0,false);
      }
      K.merge(sills,pottery,{parent:g,cast:false}).name='Quatro pires de vela nos degraus';
      K.col(12.5,-8.5,14.5,-3.05);
      lantern(12.55,.72,-2.85,.7,{k:2.2});
      const jars=part('Três jarros sob a escadaria');
      for(let i=0;i<3;i++){
        const glaze=pk([0xb5603a,0x8a4a2a,0x1f6a4a]);
        const jar=part('Jarro de barro com boca aberta '+(i+1),11.3+i*.4,0,-7.9-(i%2)*.3,jars);
        attach(jar,'Corpo torneado do jarro',profile([[0,0],[.105,0],[.119,.020],
          [.166,.082],[.196,.172],[.207,.279],[.194,.398],[.168,.495],[.113,.553],
          [.083,.590],[.084,.630],[.094,.648],[.095,.671],[.088,.682],[.074,.680],
          [.073,.649],[.070,.594],[.100,.536],[.152,.474],[.179,.388],
          [.185,.270],[.175,.153],[.138,.072],[0,.040]],31),
          K.mat(glaze,{roughness:.54,emissive:0x6a483d,emissiveIntensity:.25}));
        const band=[
          [new T.TorusGeometry(.196,.006,6,31).rotateX(-PI/2).translate(0,.211,0),0xc19b70],
          [new T.TorusGeometry(.083,.006,7,25).rotateX(-PI/2).translate(0,.624,0),0xaa7655]
        ];
        for(const s of [-1,1]){
          const path=new T.CatmullRomCurve3([[0,.543,s*.124],[0,.550,s*.188],
            [0,.492,s*.213],[0,.421,s*.202],[0,.411,s*.183]].map(p=>new T.Vector3(...p)));
          band.push([new T.TubeGeometry(path,16,.014,8),0xac795b]);
        }
        K.merge(band,pottery,{parent:jar,cast:false}).name='Dois pegadores e faixas do jarro';
      }
      K.col(11,-8.3,12.3,-7.5);
    }

    // Piso e parapeito com recorte para o último lance da escada.
    { const y=L1, tileTex=K.canvasTex(512,512,(g,w,h)=>{
      const c=32;
      for(let i=0;i<16;i++)for(let j=0;j<16;j++){
        const v=R();
        g.fillStyle=`rgb(${176+v*30|0},${96+v*22|0},${62+v*16|0})`;
        g.fillRect(i*c+1,j*c+1,c-2,c-2);
        if((i+j)%4===0){g.fillStyle='#1d6a4a';g.fillRect(i*c+12,j*c+12,8,8);}
      }
      K.grain(g,w,h,10);
    },[8,2]);
      const terrace=part('Piso e parapeito do terraço superior',0,y,0);
      const tileMat=K.texMat(tileTex,{relief:.27,roughness:.74});
      const deck=[[-14.75,-12.75,12.405,-8.55],[12.405,-12.75,14.75,-9.17],
        [14.32,-9.17,14.75,-8.55]];
      for(const [i,[x0,z0,x1,z1]] of deck.entries()){
        const x=(x0+x1)*.5,z=(z0+z1)*.5,w=x1-x0,d=z1-z0;
        attach(terrace,'Laje do patamar '+(i+1),new T.BoxGeometry(w,.22,d),plaster,x,-.11,z);
        const geom=new T.PlaneGeometry(w,d).rotateX(-PI/2);
        const uv=geom.attributes.uv,p=geom.attributes.position;
        for(let j=0;j<uv.count;j++)uv.setXY(j,(p.getX(j)+x+14.75)/29.5,(-p.getZ(j)-z-8.55)/4.20);
        attach(terrace,'Tijoleira do patamar '+(i+1),geom,tileMat,x,.002,z);
      }
      const limework=K.vcol({roughness:.66,emissive:0x69513d,emissiveIntensity:.28});
      const wallWork=[];
      const trim=[];
      const joints=[];
      const front=-8.68;
      wallWork.push([MIRA_BEVELED_PANEL(T,26.30,.594,.18,.018)
        .translate(-.65,.293,front),0xd5b797]);
      trim.push([MIRA_BEVELED_PANEL(T,26.40,.061,.250,.015)
        .translate(-.65,.620,front),0x39755c]);
      const mosaic=[];
      for(let i=0;i<53;i++){
        const x=-13.52+i*.502;
        mosaic.push([x,.163,front+.104,0,1],[x,.417,front+.104,0,1]);
        if(i%4===0)joints.push([new T.BoxGeometry(.012,.055,.258)
          .translate(x,.620,front),0x685b47]);
      }
      for(const [i,side] of [-13.85,14.55].entries()){
        wallWork.push([MIRA_BEVELED_PANEL(T,.18,.596,4.15,.019)
          .translate(side,.295,-10.675),0xc7a382]);
        trim.push([MIRA_BEVELED_PANEL(T,.249,.056,4.17,.015)
          .translate(side,.621,-10.68),0x3d775c]);
        for(let k=0;k<8;k++){
          mosaic.push([side+(i===0?.102:-.102),.287,-12.49+k*.482,i===0?PI/2:-PI/2,1]);
        }
      }
      K.merge(wallWork,limework,{parent:terrace,cast:false}).name='Paredes baixas de pedra no terraço';
      K.merge(trim.concat(joints),limework,{parent:terrace,cast:false}).name='Coroamento cerâmico com juntas';
      K.inst(stairTile(.485,.229),zellige,mosaic,{parent:terrace,cast:false})
        .name='Cento e vinte e dois módulos de zellige do parapeito';
      const mer=[];
      for(let x=-13.6;x<=12.4;x+=.85)if(Math.abs(x+7)>.41)mer.push([x,.65,front]);
      for(let z=-12.4;z<=-8.9;z+=.85){mer.push([-13.85,.65,z]);mer.push([14.55,.65,z]);}
      const crown=K.juntar([
        [MIRA_BEVELED_PANEL(T,.414,.14,.197,.016).translate(0,.070,0),0xccaf92],
        [MIRA_BEVELED_PANEL(T,.262,.141,.190,.013).translate(0,.206,0),0xdfc4a6],
        [MIRA_BEVELED_PANEL(T,.113,.097,.173,.012).translate(0,.321,0),0xe4c9ad]
      ]);
      K.inst(crown,limework,mer,{parent:terrace,cast:false}).name='Merlões chanfrados do terraço';

      // Parede de taipa com nove nichos, muxarabis vazados e balcão em balanço.
      {
        const back=part('Taipa vazada do fundo do terraço',0,y,-12.75);
        const lime=K.vcol({roughness:.86,emissive:0xb18172,emissiveIntensity:.32});
        const grille=K.vcol({roughness:.68,emissive:0x885847,emissiveIntensity:.41});
        const ceramic=K.vcol({roughness:.44,metalness:.10,emissive:0x5c6c68,emissiveIntensity:.37});
        const darkRoom=K.mat(0x45313b,{roughness:.89,emissive:0x74504a,emissiveIntensity:.31});
        const lightRoom=K.mat(0xba825e,{roughness:.73,emissive:0xffa96c,emissiveIntensity:.91});
        const warmCurtain=K.texMat(K.canvasTex(96,128,(c,w,h)=>{
          c.fillStyle='#ce935f';c.fillRect(0,0,w,h);
          for(let i=0;i<12;i++){
            c.fillStyle=i%2?'rgba(92,47,50,.26)':'rgba(250,175,117,.34)';
            c.fillRect(i*w/12,0,w/22,h);
          }
        }),{roughness:.91,emissive:0xd88f65,emissiveIntensity:.95});
        const beam=(a,b,width,depth)=>{
          const origin=new T.Vector3(...a),vec=new T.Vector3(...b).sub(origin);
          const rotation=new T.Quaternion().setFromUnitVectors(new T.Vector3(0,1,0),vec.clone().normalize());
          return new T.BoxGeometry(width,vec.length(),depth)
            .applyMatrix4(new T.Matrix4().makeRotationFromQuaternion(rotation)).translate(...origin.addScaledVector(vec,.5).toArray());
        };
        const masonryWall=shapeOf([[-14.8,0],[14.8,0],[14.8,6.6],[-14.8,6.6]]);
        const rand=K.rng(77),openings=[];
        for(let i=0;i<9;i++){
          const large=i===4,x=(i-4)*3.27,r=large?1.105:.657,h=large?1.56:1.35,base=large?2.18:2.53;
          const opening=new T.Path(),arch=horseshoe(opening,x,base,r,h,1.055);
          masonryWall.holes.push(opening);
          const lit=rand()<.75;rand();
          openings.push({x,base,r,h,top:arch.top,lit,large});
        }
        const wall=new T.ExtrudeGeometry(masonryWall,{depth:.5,curveSegments:8,bevelEnabled:false}).translate(0,0,-.50);
        const uv=wall.attributes.uv,attr=wall.attributes.position;
        for(let i=0;i<uv.count;i++)uv.setXY(i,attr.getX(i)/29.6+.5,attr.getY(i)/6.6);
        K.add(wall,backWallMat,0,0,0,{parent:back,cast:false}).name='Painel de taipa com nove vãos reais';
        const outside=shapeOf([[-.83,-.10],[.83,-.10],[.83,.031],[-.83,.031]]);
        const sill=K.juntar([
          [new T.ExtrudeGeometry(outside,{depth:.14,bevelEnabled:false}).translate(0,0,-.012),0xe0bc9e],
          [MIRA_BEVELED_PANEL(T,1.687,.048,.172,.013).translate(0,-.006,.072),0x579078],
        ]);
        for(const [i,o] of openings.entries()){
          const frame=part('Vão do terraço '+(i+1),o.x,o.base,0,back);
          const edge=new T.Shape();
          horseshoe(edge,0,-.066,o.r+.131,o.h+.088,1.054);
          const hole=new T.Path();horseshoe(hole,0,0,o.r,o.h,1.055);edge.holes.push(hole);
          K.add(new T.ExtrudeGeometry(edge,{depth:.077,bevelEnabled:true,bevelSize:.012,
            bevelThickness:.012,curveSegments:9,bevelSegments:1}),K.mat(0xc7a194,{roughness:.73,
            emissive:0x9a6960,emissiveIntensity:.31}),0,0,.028,{parent:frame,cast:false})
            .name='Moldura de cal em arco de ferradura';
          K.add(sill,ceramic,0,0,0,{s:[o.large?1.57:1,1,1],parent:frame,cast:false})
            .name='Peitoril de cerâmica e pedra';
          const inside=new T.Shape();const arc=horseshoe(inside,0,-.026,o.r+.034,o.h+.042,1.054);
          K.add(new T.ShapeGeometry(inside,10),o.large?warmCurtain:o.lit?lightRoom:darkRoom,
            0,0,-.379,{parent:frame,cast:false}).name='Fundo recuado do nicho';
          const half=o.r-.034,top=arc.top-.074;
          const clayFill=(x,y)=>{
            if(y<.05||Math.abs(x)>half)return false;
            return y<o.h||x*x+(y-arc.yc)**2<(arc.r-.05)**2;
          };
          const parts=[];
          for(const flip of [-1,1]){
            for(let index=-13;index<=12;index++){
              const intercept=index*.187;
              let start=null,end=null;
              for(let n=0;n<=148;n++){
                const yy=top*n/148,xx=intercept+flip*.69*(yy-top*.48);
                if(clayFill(xx,yy)){start??=[xx,yy,.0];end=[xx,yy,0];}
                else if(start)break;
              }
              if(start&&Math.hypot(start[0]-end[0],start[1]-end[1])>.06){
                parts.push([beam(start,end,.034,.040),flip===1?0x694536:0x7c5037]);
              }
            }
          }
          if(parts.length)K.merge(parts,grille,{parent:frame,cast:false}).name='Ripas diagonais do muxarabi';
        }
        const woodBand=[],tiles=[],merlons=[];
        woodBand.push([MIRA_BEVELED_PANEL(T,29.9,.120,.659,.024).translate(0,6.527,-.102),0x775848]);
        woodBand.push([MIRA_BEVELED_PANEL(T,29.78,.068,.604,.018).translate(0,6.621,-.102),0xd2a58a]);
        for(let i=0;i<56;i++){
          const x=-14.73+i*.532;
          tiles.push([MIRA_BEVELED_PANEL(T,.521,.110,.756,.024).translate(x,6.70,-.099),i%3===0?0x437766:0x4b8069]);
        }
        K.merge(woodBand,lime,{parent:back,cast:false}).name='Cornija de madeira e cal do fundo';
        K.merge(tiles,ceramic,{parent:back,cast:false}).name='Coroamento de 56 telhas vidradas';
        const top=K.juntar([
          [MIRA_BEVELED_PANEL(T,.505,.149,.421,.019).translate(0,.075,0),0xa36e5b],
          [MIRA_BEVELED_PANEL(T,.358,.152,.389,.018).translate(0,.214,0),0xc88b71],
          [MIRA_BEVELED_PANEL(T,.197,.108,.352,.017).translate(0,.337,0),0xd8a087],
          [MIRA_BEVELED_PANEL(T,.218,.033,.366,.010).translate(0,.404,0),0x78937e],
        ]);
        for(let i=0;i<33;i++)merlons.push([-14.4+i*.9,6.75,-.250]);
        K.inst(top,lime,merlons,{parent:back,cast:false}).name='Trinta e três merlões escalonados';
        const balcony=part('Balcão de cedro com muxarabi torneado',0,2.20,.20,back);
        const framing=[];
        for(const [height,thick,depth,tint] of [[0,.145,.833,0x674237],[2.10,.120,.861,0x714a38]]){
          framing.push([MIRA_BEVELED_PANEL(T,3.10,thick,depth,.032).translate(0,height,0),tint],
            [MIRA_BEVELED_PANEL(T,3.20,.040,.901,.014).translate(0,height+thick*.45,.014),0xbb8563]);
        }
        for(const x of [-1.46,-.49,.49,1.46]){
          framing.push([MIRA_BEVELED_PANEL(T,.072,1.981,.086,.014).translate(x,1.053,.381),0x77523e]);
        }
        for(const h of [.17,.679,1.276,1.914]){
          framing.push([beam([-1.46,h,.386],[1.46,h,.386],.045,.051),0xa27657]);
          for(const x of [-1.46,1.46])framing.push([beam([x,h,-.356],[x,h,.386],.037,.045),0x9a674c]);
        }
        const rods=[];
        for(let i=0;i<22;i++)rods.push([-1.398+i*.133,.198,.388,0,1]);
        for(const x of [-1.459,1.459])for(let i=0;i<5;i++)rods.push([x,.199,-.280+i*.133]);
        const carved=new T.LatheGeometry([[.023,0],[.022,.089],[.017,.237],[.032,.318],
          [.036,.359],[.024,.421],[.021,.595],[.031,.672],[.023,.733],[.021,.935],
          [.033,1.005],[.026,1.079],[.019,1.273],[.030,1.366],[.025,1.447],[.022,1.700]]
          .map(([r,v])=>new T.Vector2(r,v)),7);
        K.inst(carved,cedar,rods,{parent:balcony,cast:false}).name='Colunetas abertas do muxarabi do balcão';
        for(const x of [-1.29,-.43,.43,1.29]){
          const brace=new T.CatmullRomCurve3([[x,-.438,-.216],[x,-.355,-.020],[x,-.212,.208],
            [x,-.063,.315]].map(v=>new T.Vector3(...v)));
          framing.push([new T.TubeGeometry(brace,8,.049,6,false),0x805441],
            [MIRA_BEVELED_PANEL(T,.091,.413,.082,.017).translate(x,-.261,-.214),0x7b5546]);
        }
        K.merge(framing,grille,{parent:balcony,cast:false}).name='Vigas, travessas e quatro mísulas do balcão';
      }
      // luzinhas ao longo da parede do fundo
      K.bulbs([-13.5, y + 2.6, -12.7], [-1.9, y + 2.6, -12.7], 18, 0.35, 0xffd08a, 3); K.bulbs([1.9, y + 2.6, -12.7], [14.0, y + 2.6, -12.7], 18, 0.35, 0xffd08a, 3);
    }
    const terraceCord=(points,radius,segments=18,sides=6)=>new T.TubeGeometry(
      new T.CatmullRomCurve3(points.map(point=>new T.Vector3(...point))),segments,radius,sides);
    const terraceJoin=(group,name,pieces,finish)=>{
      const mesh=K.merge(pieces,finish,{parent:group,cast:false});mesh.name=name;return mesh;
    };
    const shelterSheet=(columns,rows,shape)=>{
      const geo=new T.PlaneGeometry(1,1,columns,rows);
      const p=geo.attributes.position;
      const update=at=>{
        for(let j=0;j<=rows;j++)for(let i=0;i<=columns;i++){
          p.setXYZ(j*(columns+1)+i,...at(i/columns,j/rows));
        }
        p.needsUpdate=true;geo.computeVertexNormals();
      };
      update(shape);
      geo.computeBoundingSphere();geo.boundingSphere.radius+=.13;
      return {geo,update};
    };
    const terraceWood=K.vcol({roughness:.62,emissive:0x775544,emissiveIntensity:.31});
    const seamMat=K.vcol({roughness:.92,emissive:0x736355,emissiveIntensity:.32});
    const brassPatina=K.mat(0xb48a53,{roughness:.43,metalness:.54,emissive:0x78503b,emissiveIntensity:.29});
    const stitchedPillow=(parent,name,x,y,z,w,d,h,color,rx=0)=>{
      const g=part(name,x,y,z,parent);
      g.rotation.x=rx;
      const form=K.rbox(w,h,d,.055);
      const v=form.attributes.position;
      for(let i=0;i<v.count;i++){
        const a=v.getX(i),b=v.getY(i),c=v.getZ(i);
        const belly=Math.max(0,1-(2*a/w)**2)*Math.max(0,1-(2*c/d)**2);
        v.setY(i,b+.016*Math.sign(b)*belly);
      }
      form.computeVertexNormals();
      attach(g,'Tecido abaulado da almofada',form,K.mat(color,{roughness:.88,
        emissive:0x6d4d46,emissiveIntensity:.30,normalMap:sharedWeaveRelief(),normalScale:new T.Vector2(.23,.23)}));
      const edge=Array.from({length:33},(_,i)=>{
        const a=i*TAU/32,shape=v=>Math.sign(v)*Math.abs(v)**.42;
        return [w*.506*shape(Math.cos(a)),.009*Math.sin(a*4),d*.504*shape(Math.sin(a))];
      });
      const technique=[[terraceCord(edge,.0062,34),0xb7926d]];
      for(const sx of [-1,1])for(const sz of [-1,1]){
        const base=[sx*w*.476,.002,sz*d*.458];
        for(let i=0;i<5;i++)technique.push([terraceCord([base,
          [base[0]+sx*(.013+i*.003),-.013,base[2]+sz*.014],
          [base[0]+sx*(.025+i*.004),-.030,base[2]+sz*(.023+.004*i)]],.0025,3,3),0xc2a081]);
      }
      terraceJoin(g,'Costura perimetral e quatro borlas',technique,seamMat);
      return g;
    };
    // Tenda de tecido listrado, com a entrada articulada na corda da aba.
    {
      const y=L1,g=part('Tenda de tecido listrado do terraço',-12,y,-11.5);
      const clothTex=K.canvasTex(256,128,(brush,w,h)=>{
        const bands=['#332926','#503d36','#e1c6a4','#403228','#91392e','#614638'];
        for(let k=0;k<16;k++){
          brush.fillStyle=bands[k%bands.length];brush.fillRect(0,k*8,w,8);
          brush.fillStyle='rgba(217,170,129,.34)';brush.fillRect(0,k*8+6,w,1);
        }
        weave(brush,w,h,577);K.grain(brush,w,h,20);
      });
      const fabricMat=K.texMat(clothTex,{side:T.DoubleSide,roughness:.91,
        emissive:0x725240,emissiveIntensity:.25,normalMap:sharedWeaveRelief(),normalScale:new T.Vector2(.31,.31)});
      const roofAt=(side,u,v)=>{
        const spread=(u-.5)*3.10;
        const belly=Math.sin(u*PI)*Math.sin(v*PI);
        return [spread,2.293-1.12*v-.095*belly+.014*Math.sin(u*TAU*6)*belly,
          side*.989*v];
      };
      const ropes=[];
      for(const side of [-1,1]){
        const edge=Array.from({length:19},(_,i)=>roofAt(side,i/18,1));
        const panel=shelterSheet(21,10,(u,v)=>roofAt(side,u,v));
        attach(g,side<0?'Pano traseiro da cobertura da tenda':'Pano frontal da cobertura da tenda',
          panel.geo,fabricMat,0,0,0,{cast:true});
        ropes.push([terraceCord(edge,.011,23),0xcbb18d]);
        for(const u of [0,1]){
          const border=Array.from({length:11},(_,i)=>roofAt(side,u,i/10));
          ropes.push([terraceCord(border,.010,14),0xad906e]);
        }
      }
      const lumber=[];
      for(const x of [-1.456,1.456]){
        lumber.push([profile([[0,0],[.090,0],[.091,.032],[.068,.063],[.040,.114],
          [.040,2.247],[.048,2.280],[.041,2.314],[0,2.315]],14).translate(x,0,0),0x7b523d]);
        for(const side of [-1,1]){
          const point=[x,1.161,side*.983];
          lumber.push([profile([[0,0],[.052,0],[.055,.024],[.039,.057],[.028,1.131],
            [.037,1.169],[0,1.172]],12).translate(x,0,side*.983),0x825b42]);
          const tip=[x+Math.sign(x)*.125,.039,side*1.035];
          ropes.push([terraceCord([point,[x+Math.sign(x)*.071,.535,side*1.023],tip],.007,12),0xcdad83]);
          ropes.push([new T.CylinderGeometry(.020,.017,.057,9).translate(tip[0],.025,tip[2]),0xb1845e]);
          for(let i=0;i<3;i++)ropes.push([new T.TorusGeometry(.034,.0045,5,13).rotateX(PI/2)
            .translate(x,1.129+i*.014,side*.983),0xc3a480]);
        }
      }
      lumber.push([new T.CylinderGeometry(.026,.035,3.166,14).rotateZ(PI/2)
        .translate(0,2.273,0),0x845b3e]);
      for(const side of [-1,1]){
        lumber.push([new T.CylinderGeometry(.018,.020,3.076,11).rotateZ(PI/2)
          .translate(0,1.170,side*.982),0x855e43]);
      }
      terraceJoin(g,'Mastros, cumeeira e travessas da tenda',lumber,terraceWood);
      const curtain=(side,t,u,v)=>{
        const width=.51+.21*(1-v);
        const anchor=(1.480-u*width)*side;
        const fold=Math.sin(u*PI*5)*Math.sin(v*1.42)*.057;
        const flutter=Math.sin(t*1.7+u*3)*Math.sin(u*PI)*Math.sin(v*PI)*.044;
        return [anchor,1.174-v*(.951-.27*u)+.016*Math.sin(u*TAU*2)*v,.991+fold+flutter];
      };
      const flaps=[];
      for(const side of [-1,1]){
        const flap=shelterSheet(14,14,(u,v)=>curtain(side,0,u,v));
        attach(g,side<0?'Aba esquerda de tecido da tenda':'Aba direita de tecido da tenda',flap.geo,fabricMat);
        flaps.push({side,flap});
        for(let i=0;i<10;i++){
          const [x,y,z]=curtain(side,0,(i+.5)/10,0);
          ropes.push([new T.TorusGeometry(.024,.0035,5,10).rotateY(PI/2)
            .translate(x,y,z),0xc7a87d]);
        }
        const hem=Array.from({length:17},(_,i)=>curtain(side,0,i/16,1));
        ropes.push([terraceCord(hem,.008,20),0xc4a47a]);
      }
      const back=shelterSheet(20,9,(u,v)=>[(u-.5)*2.91,1.164-v*.959,
        -.979+.105*Math.sin(u*PI)*Math.sin(v*PI)+.035*Math.sin(u*TAU*6)*v]);
      attach(g,'Forro pendurado atrás da tenda',back.geo,fabricMat);
      terraceJoin(g,'Bainhas, alças e quatro cordas da tenda',ropes,seamMat);
      for(let k=0;k<4;k++)stitchedPillow(g,'Almofada costurada no interior '+(k+1),
        -1+k*.6,.167,-.425,.54,.536,.265,pk([0xc8322f,0xd9a441,0x2a5aa8,0x8a1a6a]));
      rug(-12,-11.3,2.8,1.8,'kilim',{y});
      lantern(0,1.55,0,.6,{parent:g,hang:.337,k:2.2});
      K.tick((dt,t)=>{for(const {side,flap} of flaps)flap.update((u,v)=>curtain(side,t,u,v));});
      K.col(-13.5,-12.4,-10.5,-10.5,1);
      K.slot(-11.1,-10.1,-11.5,-11.4,'talk',1);K.slot(-12.4,-10,-12,-11.4,'talk',1);
    }

    // Dois lugares de repouso, com o estofado inclinado sob a pose deitada.
    {
      const g=part('Sedari de repouso no terraço',-8.70,L1,-12.25);
      const wood=[],seams=[];
      const rise=z=>{
        const t=T.MathUtils.clamp((1.65-z)/2.06,0,1);
        return .385+.625*t*t*(3-2*t);
      };
      const tint=K.mat(0x802735,{roughness:.91,emissive:0x6d403d,emissiveIntensity:.32,
        normalMap:sharedWeaveRelief(),normalScale:new T.Vector2(.29,.29)});
      for(const x of [-.70,.70]){
        for(const a of [-.48,.48])for(const z of [-.323,1.484]){
          const top=rise(z)-.200;
          wood.push([profile([[0,0],[.058,0],[.061,.022],[.050,.053],[.042,top*.62],
            [.052,top-.013],[.045,top],[0,top]],12).translate(x+a,0,z),0x9a6849]);
        }
        const slope=geo=>{
          const p=geo.attributes.position;
          for(let j=0;j<p.count;j++)p.setY(j,p.getY(j)+rise(p.getZ(j)));
          p.needsUpdate=true;geo.computeVertexNormals();
          return geo;
        };
        wood.push([slope(MIRA_BEVELED_PANEL(T,1.197,.107,2.04,.051).translate(0,-.187,.612))
          .translate(x,0,0),0x79513d]);
        const mattress=slope(K.rbox(1.14,.174,2.00,.064).translate(0,-.087,.612));
        attach(g,'Colchão de veludo vinho',mattress,tint,x,0,0);
        const border=Array.from({length:43},(_,i)=>{
          const a=i*TAU/42,coord=v=>Math.sign(v)*Math.abs(v)**.33;
          const z=.612+.99*coord(Math.sin(a));
          return [x+.566*coord(Math.cos(a)),rise(z)-.096,z];
        });
        seams.push([terraceCord(border,.006,44),0xb18c68]);
        for(let k=0;k<5;k++){
          const d=(k-2)*.153,z=1.633;
          wood.push([cut(polygon(4,.020,0),.008).translate(x+d,rise(z)-.195,z),0xba856d]);
        }
      }
      terraceJoin(g,'Estrado de cedro e pés torneados do sedari',wood,terraceWood);
      terraceJoin(g,'Vivo de costura dos dois colchões',seams,seamMat);
      for(let k=0;k<4;k++){
        const color=pk([0xd9a441,0x2a5aa8,0xf2ead8,0x1d6a4a]);
        const x=k<2?-.70:.70;
        if(k%2===0)stitchedPillow(g,'Almofada de encosto '+(k+1),x,.995,-.275,.71,.249,.116,color,.24);
        else stitchedPillow(g,'Almofada de encosto '+(k+1),x+(k<2?-.459:.459),
          .777,.24,.202,.61,.174,color,.44);
      }
      K.slot(-9.4,-10.70,-9.4,-9,'lie',1);K.slot(-8,-10.70,-8,-9,'lie',1);
    }

    // Dossel tensionado sobre os pufes e o banco do contador de histórias.
    {
      const y=L1,cx=-3,cz=-11.75;
      const g=part('Dossel do contador de histórias',cx,y,cz);
      rug(cx,-11,4.6,2.8,'beni',{y});
      const stool=part('Banco do contador de histórias',0,0,0,g);
      const support=[];
      for(let i=0;i<4;i++){
        const a=(i+.5)*PI/2,px=Math.sin(a)*.152,pz=Math.cos(a)*.152;
        support.push([profile([[0,0],[.032,0],[.038,.018],[.032,.039],[.028,.08],
          [.040,.103],[.029,.166],[.038,.433],[.044,.478],[0,.481]],16)
          .translate(px,0,pz),0x9b684b]);
      }
      support.push([profile([[0,.427],[.229,.427],[.254,.446],[.257,.465],
        [.239,.486],[0,.487]],26),0x815035],
        [profile([[.155,.156],[.184,.156],[.189,.181],[.175,.204],[.157,.205]],24),0x78533e]);
      terraceJoin(stool,'Pés e aro torneados do banco',support,terraceWood);
      const seat=profile([[0,.483],[.210,.483],[.244,.492],[.254,.509],
        [.253,.535],[.236,.552],[.190,.560],[0,.560]],29);
      attach(stool,'Assento de veludo do contador',seat,K.mat(0x8e283b,
        {roughness:.91,emissive:0x693635,emissiveIntensity:.31}));
      attach(stool,'Cordão dourado do banco',new T.TorusGeometry(.249,.0052,6,29)
        .rotateX(-PI/2),brassPatina,0,.509,0);
      K.colR(cx,cz-.15,.25,1);
      for(const a of [.35,.95,1.57,2.2,2.8]){
        const px=cx+Math.cos(a)*1.65,pz=cz+Math.sin(a)*1.55;
        const chair=pouf(px,pz,{y,r:.25,h:.55});chair.name='Pufe da plateia do contador';
        K.slot(px,pz,cx,cz,'sit',1);
      }
      const table=part('Mesa do chá do contador',.677,0,-.204,g);
      const stem=profile([[0,0],[.16,0],[.183,.024],[.149,.058],[.092,.123],
        [.100,.188],[.143,.237],[0,.252]],24);
      attach(table,'Pé torneado da mesa do contador',stem,cedar);
      attach(table,'Bandeja de latão do contador',profile([[0,.246],[.227,.246],[.274,.253],
        [.282,.266],[.275,.273],[.262,.272],[.243,.263],[0,.263]],33),brassPatina);
      const drawY=y+.263;
      const pot=teapot(cx+.55,drawY,cz-.30,1.15,silver);
      pot.name='Bule da mesa do contador';
      for(const [k,a] of [.31,1.32,2.22].entries()){
        const angle=a+(R()-.5)*.18,dist=.147+R()*.054,turn=R()*6;
        glassLists[k].push([cx+.677+Math.cos(angle)*dist,drawY,cz-.204+Math.sin(angle)*dist,turn]);
      }
      candles(cx-.7,cz-.4,3,y,.1);candles(cx+1.6,cz-.4,2,y,.1);
      const clothTex=K.canvasTex(256,128,(brush,w,h)=>{
        for(let i=0;i<12;i++){
          brush.fillStyle=i%2?'#edcead':'#ad3c31';brush.fillRect(i*w/12,0,w/12,h);
          brush.fillStyle=i%2?'#dbc0a0':'#9d312a';brush.fillRect(i*w/12,0,2,h);
        }
        weave(brush,w,h,9011);
      });
      const material=K.texMat(clothTex,{side:T.DoubleSide,roughness:.93,
        emissive:0x6b493e,emissiveIntensity:.31,normalMap:sharedWeaveRelief(),normalScale:new T.Vector2(.28,.28)});
      const sailAt=(t,u,v)=>{
        const middle=Math.sin(u*PI)*Math.sin(v*PI);
        const ripple=Math.sin(t*1.57+u*TAU*2+v*4)*middle*.036;
        return [(u-.5)*4.62,2.781-.270*v-.167*middle+ripple,-.926+1.964*v];
      };
      const canopy=shelterSheet(25,13,(u,v)=>sailAt(0,u,v));
      attach(g,'Tecido esticado do dossel',canopy.geo,material,0,0,0,{cast:true});
      const timber=[],edges=[];
      for(const sign of [-1,1]){
        const x=sign*2.3;
        timber.push([profile([[0,0],[.092,0],[.087,.038],[.062,.079],[.042,.123],
          [.039,2.421],[.055,2.490],[.044,2.562],[.034,2.588],[0,2.600]],16)
          .translate(x,0,1.03),0x916447]);
        attach(g,'Ponteira de latão do dossel',profile([[0,0],[.047,0],[.055,.022],[.046,.042],
          [.028,.065],[.016,.081],[0,.097]],16),brassPatina,x,2.581,1.032);
        for(const zz of [-.930,1.032]){
          edges.push([new T.TorusGeometry(.037,.006,6,14).rotateY(PI/2)
            .translate(x,zz<0?2.768:2.513,zz),0xcbad78]);
        }
        K.colR(cx+x,-10.75,.12,1);
      }
      for(const [base,z,r] of [[2.771,-.936,.029],[2.500,1.028,.030]]){
        timber.push([new T.CylinderGeometry(r,r,4.722,16).rotateZ(PI/2)
          .translate(0,base,z),0x815637]);
      }
      for(const x of [-2.18,-.73,.73,2.18]){
        timber.push([MIRA_BEVELED_PANEL(T,.105,.128,.114,.012)
          .translate(x,2.769,-.991),0x91684c]);
      }
      for(const end of [0,1]){
        const line=Array.from({length:33},(_,i)=>sailAt(0,i/32,end));
        edges.push([terraceCord(line,.009,40),0xc3a172]);
      }
      for(let i=0;i<25;i++){
        const [x,h,z]=sailAt(0,(i+.5)/25,1);
        const len=.054+.019*Math.sin(i*2.01);
        edges.push([terraceCord([[x,h,z],[x+.008,h-len*.54,z+.010],
          [x+.013,h-len,z+.018]],.0038,4,4),i%2?0xb08b54:0xd6ad67]);
      }
      terraceJoin(g,'Mastros e travessas do dossel',timber,terraceWood);
      terraceJoin(g,'Cordões, olhais e vinte e cinco franjas do dossel',edges,seamMat);
      for(const x of [-4.3,-3,-1.7]){
        attach(g,'Gancho em latão da lanterna do dossel',
          terraceCord([[x-cx,2.509,1.05],[x-cx,2.525,.997],[x-cx,2.515,.935],[x-cx,2.501,.900]],.007,8,5),
          brassPatina);
        lantern(x,y+1.95,-10.85,.55,{hang:.201,k:2.2});
      }
      K.tick((dt,t)=>canopy.update((u,v)=>sailAt(t,u,v)));
    }

    // Incensário de latão da missão, com cúpula perfurada e brasas sob a tampa.
    {
      const x=4,z=-12,g=part('Incensário de latão do terraço',x,L1,z);
      const metal=K.vcol({metalness:.62,roughness:.43,emissive:0x72533a,emissiveIntensity:.32});
      const walnut=K.vcol({roughness:.69,emissive:0x795741,emissiveIntensity:.29});
      const copperPatina=K.mat(0xaf7451,{metalness:.58,roughness:.43,emissive:0x765042,emissiveIntensity:.31});
      const addParts=(parent,name,list,finish)=>{
        const mesh=K.merge(list,finish,{parent,cast:false});
        mesh.name=name;return mesh;
      };
      const plinth=part('Pedestal de cedro e zellige',0,0,0,g);
      const feet=[];
      for(const px of [-.214,.214])for(const pz of [-.205,.205]){
        feet.push([profile([[0,0],[.04,0],[.051,.009],[.050,.028],[.039,.045],
          [.040,.073],[0,.080]],14).translate(px,0,pz),0x80593e]);
      }
      feet.push([MIRA_BEVELED_PANEL(T,.554,.053,.551,.017).translate(0,.093,0),0x8f6145],
        [MIRA_BEVELED_PANEL(T,.508,.350,.510,.015).translate(0,.286,0),0x70513c],
        [MIRA_BEVELED_PANEL(T,.571,.065,.568,.023).translate(0,.478,0),0xa57953]);
      addParts(plinth,'Caixa, molduras e pés torneados do pedestal',feet,walnut);
      const trims=[];
      for(let f=0;f<4;f++){
        const a=f*PI/2;
        for(const sign of [-1,1]){
          trims.push([new T.BoxGeometry(.013,.303,.020).translate(sign*.218,.284,.257)
            .rotateY(a),0xab7a55]);
          trims.push([new T.BoxGeometry(.446,.014,.019).translate(0,.285+sign*.154,.257)
            .rotateY(a),0xb48968]);
        }
      }
      addParts(plinth,'Filetes de cedro do pedestal',trims,walnut);
      K.inst(K.juntar(panelPieces(.415,.276)),zellige,[[0,.285,.271,0,1],[.271,.285,0,PI/2,1],
        [0,.285,-.271,PI,1],[-.271,.285,0,-PI/2,1]],{parent:plinth,cast:false}).name='Quatro mosaicos em relevo do pedestal';

      const vessel=part('Corpo do incensário e tampa',0,0,0,g);
      const bodySupport=profile([[0,.521],[.123,.521],[.151,.526],[.155,.540],
        [.145,.551],[.109,.560],[.075,.578],[.069,.608],[.081,.638],
        [.128,.667],[.166,.685],[.185,.713],[.194,.757],[.196,.788],[.191,.814],
        [.179,.826],[.170,.821],[.168,.786],[.160,.746],[.131,.713],
        [.091,.696],[0,.694]],41);
      attach(vessel,'Taça de latão com parede interna',bodySupport,copperPatina);
      const rings=[];
      for(const [y,r] of [[.540,.151],[.643,.092],[.704,.177],[.757,.192],[.814,.184]]){
        rings.push([new T.TorusGeometry(r,.007,6,41).rotateX(-PI/2).translate(0,y,0),0xc19764]);
      }
      for(let i=0;i<24;i++){
        const a=i*PI/12;
        const gem=new T.SphereGeometry(.010,7,5).scale(1,1,.70).rotateY(a)
          .translate(.192*Math.sin(a),.776,.192*Math.cos(a));
        rings.push([gem,i%3?0xb68c61:0xd6b27a]);
      }
      addParts(vessel,'Anéis torneados e vinte e quatro botões de latão',rings,metal);

      const facets=10;
      const rows=[[[.813,.184],[.881,.182]],[[.881,.182],[.952,.151]],
        [[.952,.151],[1.016,.111]],[[1.016,.111],[1.081,.062]]];
      const plates=[],ribs=[];
      const pierce=(panel,x,y,sx,sy,points)=>{
        const outline=new T.Path();
        for(let i=0;i<points;i++){
          const a=i*2*PI/points,r=points>4&&i%2?.53:1;
          const u=x+sx*Math.cos(a)*r,v=y+sy*Math.sin(a)*r;
          if(i)outline.lineTo(u,v);else outline.moveTo(u,v);
        }
        outline.closePath();panel.holes.push(outline);
      };
      for(let face=0;face<facets;face++){
        const theta=(face+.5)*2*PI/facets;
        for(const [row,[[bottom,r0],[top,r1]]] of rows.entries()){
          const panel=shapeOf([[-.5,bottom],[.5,bottom],[.5,top],[-.5,top]]);
          pierce(panel,-.109,(top+bottom)*.5,.240,(top-bottom)*.336,12);
          pierce(panel,.315,(top+bottom)*.5,.104,(top-bottom)*.207,4);
          const surface=new T.ExtrudeGeometry(panel,{depth:.004,bevelEnabled:false,curveSegments:1});
          const position=surface.attributes.position;
          for(let i=0;i<position.count;i++){
            const y=position.getY(i),r=r0+(r1-r0)*(y-bottom)/(top-bottom);
            const u=position.getX(i)*r*2*Math.sin(PI/facets);
            const v=r*Math.cos(PI/facets)+position.getZ(i);
            position.setXYZ(i,Math.cos(theta)*u+Math.sin(theta)*v,y,-Math.sin(theta)*u+Math.cos(theta)*v);
          }
          surface.computeVertexNormals();
          plates.push([surface,(row+face)%3?0xb38a5b:0xcb9c65]);
        }
        const angle=face*2*PI/facets;
        const curve=new T.CatmullRomCurve3([rows[0][0],...rows.map(r=>r[1])]
          .map(([y,r])=>new T.Vector3(Math.sin(angle)*r,y,Math.cos(angle)*r)));
        ribs.push([new T.TubeGeometry(curve,14,.0055,6),0xd0ab73]);
      }
      const dome=addParts(vessel,'Cúpula de latão com oitenta recortes abertos',plates,metal);
      dome.userData.piercings=2*facets*rows.length;
      ribs.push([profile([[.068,1.067],[.073,1.077],[.072,1.089],[.049,1.105],
        [.042,1.125],[.043,1.143],[.048,1.148],[.047,1.157],[.035,1.157],
        [.030,1.147],[.028,1.111],[.051,1.081]],28),0xc69b63]);
      ribs.push([new T.TorusGeometry(.037,.006,7,24).rotateX(-PI/2).translate(0,1.147,0),0xdaba84]);
      ribs.push([new T.TorusGeometry(.028,.005,7,19).translate(0,1.165,-.033),0xd4a46b],
        [new T.CylinderGeometry(.020,.020,.099,11).rotateZ(PI/2).translate(0,.817,-.189),0xb48a57]);
      addParts(vessel,'Nervuras, dobradiça e bocal aberto da cúpula',ribs,metal);

      attach(vessel,'Cesto interno de carvão',profile([[0,.740],[.096,.740],
        [.144,.769],[.149,.789],[.145,.793],[.124,.777],[0,.775]],32),iron);
      const crumbs=[],inner=part('Carvões e brasa do incensário',0,0,0,vessel);
      for(let i=0;i<26;i++){
        const phi=i*2.39996,rr=.130*Math.sqrt((i+.5)/26);
        const chunk=new T.IcosahedronGeometry(.018+.005*Math.sin(i*4.3),0)
          .scale(1,.72,.84).rotateY(i*.73).translate(Math.cos(phi)*rr,.796+.006*Math.cos(i*2.07),Math.sin(phi)*rr);
        crumbs.push([chunk,[0x2c2220,0x51403c,0x6c3c2c][i%3]]);
      }
      const cinderMat=K.vcol({roughness:.94,emissive:0xff5120,emissiveIntensity:0});
      addParts(inner,'Vinte e seis pedaços de carvão',crumbs,cinderMat);
      const heartMaterial=new T.MeshBasicMaterial({color:0xff7a35,toneMapped:false});
      const heart=attach(inner,'Brasa visível pelos recortes',profile([[0,.796],[.067,.801],
        [.112,.819],[.123,.857],[.105,.888],[.079,.927],[.052,.964],[0,.968]],24),heartMaterial);
      const halo=K.halo(0,.933,.087,.30,0xff7136,.65,vessel);
      halo.name='Halo do incensário aceso';
      K.col(x-.35,z-.35,x+.35,z+.35,1);
      for(const [i,s] of [-1,1].entries()){
        const jug=part('Vaso de cobre do incensário '+(i+1),s*.70,.002,.069,g);
        attach(jug,'Vaso com borda enrolada e interior',profile([[0,0],[.082,0],[.096,.015],
          [.123,.076],[.150,.156],[.155,.232],[.145,.298],[.108,.360],[.079,.407],
          [.075,.462],[.092,.480],[.099,.492],[.096,.506],[.077,.505],
          [.075,.483],[.066,.458],[.068,.406],[.092,.351],[.131,.291],[.139,.216],
          [.131,.150],[.105,.086],[.065,.038],[0,.034]],30),copperPatina);
        const sidebands=[];
        for(const [y,r] of [[.076,.125],[.233,.156],[.396,.084],[.485,.094]]){
          sidebands.push([new T.TorusGeometry(r,.0044,6,29).rotateX(-PI/2).translate(0,y,0),0xc69969]);
        }
        for(const side of [-1,1]){
          const curve=new T.CatmullRomCurve3([[side*.078,.423,0],[side*.151,.422,0],
            [side*.193,.385,0],[side*.179,.328,0],[side*.139,.280,0]].map(p=>new T.Vector3(...p)));
          sidebands.push([new T.TubeGeometry(curve,14,.010,7),0xae845c]);
        }
        addParts(jug,'Frisos e alças do vaso de cobre',sidebands,metal);
      }
      const smokeTex=K.canvasTex(128,128,(brush,w,h)=>{
        const fog=brush.createRadialGradient(w*.50,h*.48,1,w*.50,h*.48,w*.46);
        fog.addColorStop(0,'rgba(255,255,255,.69)');
        fog.addColorStop(.43,'rgba(255,255,255,.38)');
        fog.addColorStop(1,'rgba(255,255,255,0)');
        brush.fillStyle=fog;brush.fillRect(0,0,w,h);
        const rng=K.rng(709);
        for(let i=0;i<12;i++){
          const cx=(.23+rng()*.54)*w,cy=(.23+rng()*.54)*h,rad=(.15+rng()*.19)*w;
          const whorl=brush.createRadialGradient(cx,cy,0,cx,cy,rad);
          whorl.addColorStop(0,'rgba(225,224,240,.14)');whorl.addColorStop(1,'rgba(225,224,240,0)');
          brush.fillStyle=whorl;brush.fillRect(cx-rad,cy-rad,rad*2,rad*2);
        }
      });
      smokeTex.encoding=T.LinearEncoding;
      const smoke=part('Pluma de fumaça do incensário');
      const clouds=Array.from({length:16},(_,i)=>{
        const cloud=new T.Sprite(new T.SpriteMaterial({map:smokeTex,color:0xe4dedc,
          transparent:true,opacity:0,depthWrite:false,rotation:i*.97,toneMapped:false}));
        cloud.name='Espiral de fumaça '+(i+1);smoke.add(cloud);return cloud;
      });
      const light=K.plight(x,L1+1.31,z+.29,0xffa060,0,6);
      light.name='Luz da brasa do incensário';
      const warmth=new T.Color(0xff7e39);
      let age=0,ignition=0,incenseVersion=0;
      const drawIncense=(dt,t)=>{
        age+=dt;
        const visible=ignition>.014;
        heart.visible=visible;halo.visible=visible;smoke.visible=visible;
        const fire=ignition*(.90+.10*Math.sin(t*11.7));
        heartMaterial.color.copy(warmth).multiplyScalar(fire*2.45);
        cinderMat.emissiveIntensity=.82*fire;
        light.intensity=1.30*fire;
        if(!visible){for(const cloud of clouds)cloud.material.opacity=0;return;}
        halo.material.color.copy(warmth).multiplyScalar(.64*fire);
        for(const [i,cloud] of clouds.entries()){
          const u=(age*.205+i/clouds.length)%1;
          const swirl=t*.91+u*9+i*.15;
          const reveal=Math.min(1,Math.max(0,age*1.66-u*1.44));
          const curve=u*u;
          cloud.position.set(x+.033*Math.cos(i)+Math.sin(swirl)*(.09+.48*curve)+curve*.88,
            L1+1.161+u*4.11,z+.031*Math.sin(i)+Math.cos(swirl)*(.045+.31*curve)+u*.22);
          cloud.scale.set(.19+u*.86,.25+u*1.13,1);
          cloud.material.rotation=.32*Math.sin(swirl)+i*.23;
          cloud.material.opacity=ignition*reveal*Math.sin(u*PI)*(.73-.31*u);
        }
      };
      K.tick(drawIncense);
      K.tell('incenso',live=>{
        const version=++incenseVersion;
        age=live?0:4.3;ignition=live?.07:1;
        if(live)K.anim(1.06,e=>{if(version===incenseVersion)ignition=.07+.93*e;});
        drawIncense(0,0);
      },()=>{incenseVersion++;ignition=0;age=0;drawIncense(0,0);});
      drawIncense(0,0);
    }

    // Exposição do antiquário. Cada peça apoia no forro ou num suporte próprio.
    {
      const y=L1,g=part('Banca do antiquário do terraço',9.4,y,-12.05);
      const gilt=K.vcol({roughness:.42,metalness:.54,emissive:0x6d5038,emissiveIntensity:.32});
      const copperAge=K.mat(0xa27b5e,{roughness:.42,metalness:.55,emissive:0x775341,emissiveIntensity:.31});
      const furniture=part('Mesa expositora de cedro',0,0,0,g);
      const wood=[];
      for(const x of [-1.64,-.55,.55,1.64])for(const z of [-.285,.284]){
        wood.push([MIRA_BEVELED_PANEL(T,.121,.639,.118,.023).translate(x,.321,z),0x79513e],
          [MIRA_BEVELED_PANEL(T,.151,.052,.145,.019).translate(x,.032,z),0x684534]);
      }
      wood.push([MIRA_BEVELED_PANEL(T,3.50,.060,.619,.020).translate(0,.180,0),0x72503c],
        [MIRA_BEVELED_PANEL(T,3.52,.060,.620,.018).translate(0,.633,0),0x795038],
        [MIRA_BEVELED_PANEL(T,3.42,.218,.457,.014).translate(0,.502,-.073),0x503428]);
      for(const x of [-1.11,0,1.11]){
        wood.push([MIRA_BEVELED_PANEL(T,1.02,.181,.071,.016).translate(x,.501,.264),0x9a603f],
          [MIRA_BEVELED_PANEL(T,.88,.109,.017,.010).translate(x,.501,.306),0x7d4d34]);
        attach(furniture,'Argola do gavetão de cedro',new T.TorusGeometry(.041,.006,6,19),
          brassPatina,x,.503,.330);
      }
      terraceJoin(furniture,'Montantes, prateleiras e gavetões de cedro',wood,terraceWood);
      const counter=MIRA_BEVELED_PANEL(T,3.706,.054,.795,.022);
      counter.computeBoundingBox();
      const counterH=.681+counter.boundingBox.max.y;
      attach(furniture,'Tampo chanfrado da banca',counter,cedarDk,0,.681);
      const cloth=K.canvasTex(256,114,(brush,w,h)=>{
        brush.fillStyle='#672635';brush.fillRect(0,0,w,h);
        brush.strokeStyle='#be9068';brush.lineWidth=3;brush.strokeRect(5,5,w-10,h-10);
        brush.lineWidth=1;brush.strokeRect(12,12,w-24,h-24);
        for(let i=0;i<12;i++){
          const x=(i+.5)*w/12;
          brush.beginPath();brush.moveTo(x-5,h-22);brush.lineTo(x,h-28);
          brush.lineTo(x+5,h-22);brush.lineTo(x,h-16);brush.closePath();brush.stroke();
        }
        weave(brush,w,h,605);
      });
      const under=K.texMat(cloth,{side:T.DoubleSide,roughness:.93,emissive:0x693a40,
        emissiveIntensity:.34,polygonOffset:true,polygonOffsetFactor:-1,polygonOffsetUnits:-3,
        normalMap:sharedWeaveRelief(),normalScale:new T.Vector2(.25,.25)});
      const surface=counterH+.003;
      const frontAt=(u,v)=>{
        const roll=Math.max(0,(v-.71)/.29);
        return [(u-.5)*3.63,surface-.129*roll**1.75+.012*Math.sin(u*19)*roll**2,
          -.38+Math.min(1,v/.71)*.779+.019*roll];
      };
      attach(furniture,'Trilho tecido sobre o tampo e a frente',shelterSheet(23,12,frontAt).geo,under);
      const edge=[];
      for(let i=0;i<41;i++){
        const [x,y,z]=frontAt((i+.5)/41,1),d=.028+.009*Math.sin(i*2.33);
        edge.push([terraceCord([[x,y,z],[x+.004,y-d*.55,z+.007],[x+.009,y-d,z+.013]],.0024,3,4),
          i%3?0xc79d73:0xdabb91]);
      }
      terraceJoin(furniture,'Franjas do trilho da banca',edge,seamMat);

      const lampBase=profile([[0,0],[.066,0],[.076,.012],[.074,.028],[.068,.043],
        [.061,.057],[.051,.069],[.044,.077],[.041,.082],[.034,.081],
        [.032,.069],[.048,.057],[.060,.039],[.055,.028],[.039,.019],[0,.017]],29)
        .scale(1.34,1,.78);
      const spout=profile([[.024,0],[.024,.018],[.019,.049],[.015,.080],[.013,.109],
        [.014,.118],[.010,.118],[.008,.109],[.009,.082],[.012,.045],[.017,.011]],21)
        .rotateZ(-PI/2+.24).translate(.077,.043,0);
      const rearHandle=terraceCord([[-.064,.061,0],[-.114,.086,0],[-.149,.069,0],
        [-.151,.041,0],[-.114,.021,0],[-.091,.030,0]],15/1000,17,8);
      const lampFlute=profile([[0,0],[.046,0],[.060,.011],[.056,.016],[.043,.020],[0,.020]],22);
      for(const [i,[x,z,angle,scale]] of [
        [-1.52,.116,-.34,1.00],[-1.22,.237,-.48,.78],
        [-.875,.158,-.17,.94],[-.58,.185,.52,.72]
      ].entries()){
        const lamp=part('Lamparina de óleo '+(i+1),x,surface,z,g);
        lamp.rotation.y=angle;lamp.scale.setScalar(scale);
        const metal=i%2?brassPatina:copperAge;
        attach(lamp,'Reservatório de óleo com parede interna',lampBase,metal);
        attach(lamp,'Bico vazado da lamparina',spout,metal);
        attach(lamp,'Alça curva da lamparina',rearHandle,metal);
        attach(lamp,'Sapata torneada da lamparina',lampFlute,brassPatina);
        attach(lamp,'Pavio dobrado na ponta',terraceCord([[.164,.066,0],[.183,.072,0],
          [.206,.082,.002]],.0047,6,5),cedarDk);
        const beads=[];
        for(let k=0;k<18;k++){
          const a=k*TAU/18;
          beads.push([new T.OctahedronGeometry(.006,0).scale(1,.55,1)
            .translate(Math.cos(a)*.082,.042,Math.sin(a)*.049),k%3?0xc2986b:0xd5ad7c]);
        }
        terraceJoin(lamp,'Faixa martelada da lamparina',beads,gilt);
      }

      const instrument=part('Astrolábio de latão em suporte',.153,surface,.073,g);
      instrument.rotation.y=-.19;
      const cradle=[];
      cradle.push([MIRA_BEVELED_PANEL(T,.318,.041,.233,.020).translate(0,.030,0),0x936449]);
      for(const side of [-1,1]){
        cradle.push([terraceCord([[side*.123,.030,.050],[side*.125,.061,.036],
          [side*.091,.096,.029],[side*.088,.111,.040]],.015,13,7),0x7e5141]);
      }
      cradle.push([terraceCord([[0,.032,-.082],[0,.107,-.065],[0,.232,-.059]],.018,10,7),0x7d5543]);
      terraceJoin(instrument,'Base e três apoios de madeira do astrolábio',cradle,terraceWood);
      const disc=part('Corpo circular do astrolábio',0,.262,0,instrument);
      disc.rotation.x=-.18;
      attach(disc,'Caixa circular de latão',profile([[0,-.024],[.164,-.024],[.182,-.019],
        [.191,-.009],[.196,.004],[.195,.019],[.184,.030],[.160,.027],[0,.023]],41)
        .rotateX(PI/2),brassPatina);
      attach(disc,'Placa de latitude e círculos gravados',new T.CircleGeometry(.170,39),
        K.mat(0x8d7951,{roughness:.50,metalness:.36,emissive:0x65533b,emissiveIntensity:.29}),0,0,.025);
      const scaleMarks=[];
      for(let i=0;i<72;i++){
        const a=i*TAU/72,x=Math.sin(a),y=Math.cos(a),major=i%6===0;
        scaleMarks.push([new T.BoxGeometry(major?.0042:.0026,major?.017:.010,.0021)
          .rotateZ(-a).translate(x*.179,y*.179,.032),major?0x49362a:0x775c40]);
      }
      for(const rr of [.059,.103,.134,.163]){
        scaleMarks.push([new T.TorusGeometry(rr,.0016,4,43).translate(0,0,.027),0x66523a]);
      }
      for(const angle of [-.6,0,.6]){
        const curve=[];for(let j=0;j<=22;j++){
          const a=-PI/2+j*PI/22;
          curve.push([Math.cos(a)*.150*Math.cos(angle),.152*Math.sin(a),.028]);
        }
        scaleMarks.push([terraceCord(curve,.0017,24,4),0xa68e5c]);
      }
      terraceJoin(disc,'Setenta e duas marcas e círculos de latitude',scaleMarks,gilt);
      const rete=part('Rete vazada do astrolábio',0,0,.037,disc);
      const branches=[
        [new T.TorusGeometry(.153,.0037,5,46),0xc6ab7b],
        [new T.TorusGeometry(.108,.0046,6,39).translate(.027,.033,0),0xd9b380],
        [new T.TorusGeometry(.041,.0036,5,29).translate(-.051,-.028,0),0xba9366],
      ];
      for(let i=0;i<6;i++){
        const a=i*TAU/6+.17,r=.109+(i%2)*.028,x=Math.cos(a),h=Math.sin(a);
        const nodes=[[x*.034,h*.034,0],[x*.073-h*.025,h*.073+x*.025,0],
          [x*r-h*.010,h*r+x*.010,0],[x*(r+.012),h*(r+.012),0]];
        branches.push([terraceCord(nodes,.0028,10,5),0xcba774],
          [cut([[0,0],[.009,-.003],[.019,0],[.009,.003]],.004)
            .rotateZ(a).translate(x*r,h*r,0),0xe3be83]);
      }
      terraceJoin(rete,'Anel excêntrico e seis ponteiros de estrela',branches,gilt);
      attach(disc,'Régua dianteira e pino do astrolábio',
        MIRA_BEVELED_PANEL(T,.317,.012,.009,.004).rotateZ(-.28),
        brassPatina,0,0,.049);
      attach(disc,'Alidade traseira',MIRA_BEVELED_PANEL(T,.322,.015,.012,.005).rotateZ(.56),
        brassPatina,0,0,-.030);
      attach(disc,'Eixo de aço do astrolábio',new T.CylinderGeometry(.008,.008,.089,11).rotateX(PI/2),
        iron,0,0,.011);
      attach(disc,'Argola de suspensão do instrumento',new T.TorusGeometry(.031,.0067,8,20),
        brassPatina,0,.224,.009,{ry:.38});
      attach(disc,'Lingueta presa à argola',MIRA_BEVELED_PANEL(T,.055,.044,.017,.008),
        brassPatina,0,.189,-.008);

      const reading=part('Quatro volumes encadernados',.695,surface,-.013,g);
      const leafStock=K.mat(0xcaaf8a,{roughness:.83,emissive:0x8e7155,emissiveIntensity:.26});
      for(let k=0;k<4;k++){
        const book=part('Livro de couro '+(k+1),k*.010,k*.054,0,reading);
        book.rotation.y=-.3+k*.155;
        const color=pk([0x6a1a1a,0x1a3a2a,0x3a2a1a,0x1f2a5a]);
        const leather=K.mat(color,{roughness:.86,emissive:0x614d46,emissiveIntensity:.28});
        for(const y of [.005,.049])attach(book,'Capa de couro com cantos moldados',
          MIRA_BEVELED_PANEL(T,.249,.009,.202,.004),leather,0,y,0);
        attach(book,'Miolo de páginas',MIRA_BEVELED_PANEL(T,.237,.041,.190,.004),
          leafStock,0,.026,0);
        attach(book,'Lombada abaulada',new T.CylinderGeometry(.028,.028,.192,15,1,false,0,PI)
          .rotateX(PI/2).rotateY(PI),leather,-.118,.026,0);
        const fine=[];
        for(const ly of [.013,.023,.032,.040])fine.push([
          new T.BoxGeometry(.228,.0014,.0021).translate(0,ly,.096),0x8d6e54]);
        for(const z of [-.075,-.046,.047,.077])fine.push([
          new T.TorusGeometry(.027,.0022,5,13,PI).rotateY(PI)
            .translate(-.119,.026,z),0xc49a70]);
        const motif=.092;
        for(const z of [-.078,.078])fine.push([new T.BoxGeometry(.200,.0018,.0023)
          .translate(0,.055,z),0xc49163]);
        for(const x of [-.103,.103])fine.push([new T.BoxGeometry(.0023,.0018,.155)
          .translate(x,.055,0),0xc49163]);
        fine.push([new T.TorusGeometry(.043,.0021,5,29).scale(.82,1.2,1).rotateX(PI/2)
          .translate(0,.056,0),0xd2ab75],
          [cut(flowerStar(motif*.29),.0018).rotateX(-PI/2).translate(0,.0554,0),0xc49864]);
        terraceJoin(book,'Pregas, títulos geométricos e filetes do livro',fine,gilt);
      }

      const stationery=part('Pergaminho do expositor',-.268,surface,.209,g);
      stationery.rotation.y=.12;
      const parchment=K.canvasTex(160,100,(brush,w,h)=>{
        brush.fillStyle='#d6b589';brush.fillRect(0,0,w,h);
        brush.strokeStyle='#875a40';brush.lineWidth=1.5;brush.strokeRect(9,8,w-18,h-16);
        for(let i=0;i<6;i++){
          const a=15+i*8,w=(i%3===0?72:94);
          brush.beginPath();brush.moveTo(14,a);brush.lineTo(w,a);brush.stroke();
        }
        brush.beginPath();brush.arc(121,55,16,0,TAU);brush.stroke();
        for(let j=0;j<8;j++){
          const a=j*PI/4;
          brush.beginPath();brush.moveTo(121,55);
          brush.lineTo(121+Math.cos(a)*13,55+Math.sin(a)*13);brush.stroke();
        }
      });
      const chart=shelterSheet(13,7,(u,v)=>[(u-.5)*.304,.004+.020*Math.abs(u*2-1)**10,(v-.5)*.188]);
      attach(stationery,'Folha ondulada com rosa dos ventos',chart.geo,
        K.texMat(parchment,{side:T.DoubleSide,roughness:.92,emissive:0x9b7659,emissiveIntensity:.24}));
      for(const side of [-1,1])attach(stationery,'Borda enrolada da folha',
        new T.CylinderGeometry(.007,.007,.189,13).rotateX(PI/2),leafStock,side*.151,.018,0);

      for(const [i,[x,z]] of [[1.209,.199],[1.475,.251]].entries()){
        const display=part('Bainha decorativa de exposição '+(i+1),x,surface+.018,z,g);
        display.rotation.y=i*.50-.14;
        const route=[[-.124,.008,0],[-.059,.008,.031],[.047,.011,.044],[.110,.008,.012]];
        attach(display,'Estojo curvo com acabamento em prata',terraceCord(route,.021,13,7),
          K.mat(0x9d9fa1,{roughness:.43,metalness:.56,emissive:0x77726d,emissiveIntensity:.30}));
        attach(display,'Cabo entalhado do conjunto',profile([[0,-.040],[.019,-.040],[.022,-.033],
          [.018,-.019],[.016,.019],[.020,.030],[0,.032]],14).rotateZ(PI/2),
          cedarDk,-.151,.009,-.006);
        attach(display,'Aro de latão no encontro dos dois volumes',
          new T.TorusGeometry(.020,.0045,6,17),brassPatina,-.103,.010,.006,{ry:PI/2});
      }

      const caseG=part('Caixa de joias aberta',1.42,surface,-.126,g);
      const caseWood=[
        [MIRA_BEVELED_PANEL(T,.294,.025,.217,.009).translate(0,.015,0),0x966c51],
        [MIRA_BEVELED_PANEL(T,.294,.083,.018,.007).translate(0,.062,-.100),0xa27554],
        [MIRA_BEVELED_PANEL(T,.294,.083,.018,.007).translate(0,.062,.100),0xa27554],
        [MIRA_BEVELED_PANEL(T,.019,.083,.217,.007).translate(-.140,.062,0),0xa27554],
        [MIRA_BEVELED_PANEL(T,.019,.083,.217,.007).translate(.140,.062,0),0xa27554]
      ];
      terraceJoin(caseG,'Caixa com interior e quatro paredes',caseWood,terraceWood);
      attach(caseG,'Forro de veludo da caixa de joias',K.rbox(.253,.018,.173,.007),
        K.mat(0x592337,{roughness:.96,emissive:0x5b3636,emissiveIntensity:.28}),0,.039,0);
      const lid=part('Tampa entreaberta da caixa',0,.109,-.103,caseG);
      lid.rotation.x=-.99;
      attach(lid,'Madeira da tampa chanfrada',MIRA_BEVELED_PANEL(T,.295,.022,.215,.009),
        cedar,0,0,.106);
      attach(lid,'Medalhão esmaltado da tampa',new T.OctahedronGeometry(.033,0).scale(1,.28,.77),
        greenTile,0,.020,.106);
      for(const x of [-.092,.092])attach(caseG,'Dobradiça da caixa de joias',
        new T.CylinderGeometry(.011,.011,.042,12).rotateZ(PI/2),brassPatina,x,.108,-.102);
      const stones=[[.051,-.034,0x4d9274],[-.047,.022,0x2e8cad],[.030,.046,0xa25a75]];
      for(const [x,z,c] of stones)attach(caseG,'Pedra facetada sobre o veludo',
        new T.OctahedronGeometry(.026,0).scale(1,.69,1.10),K.mat(c,{roughness:.31,
          metalness:.12,emissive:c,emissiveIntensity:.24}),x,.061,z);
      attach(caseG,'Fecho de latão sobre a frente',MIRA_BEVELED_PANEL(T,.044,.038,.013,.004),
        brassPatina,0,.081,.116);

      const wall=part('Espelhos e bandejas suspensos na parede',0,0,-.666,g);
      const reflection=K.canvasTex(64,80,(brush,w,h)=>{
        const glow=brush.createLinearGradient(0,h*.8,w,h*.15);
        glow.addColorStop(0,'#585368');glow.addColorStop(.39,'#7c859e');
        glow.addColorStop(.62,'#b5b1b5');glow.addColorStop(1,'#776d70');
        brush.fillStyle=glow;brush.fillRect(0,0,w,h);
        brush.fillStyle='rgba(237,228,218,.28)';
        brush.beginPath();brush.moveTo(w*.35,0);brush.lineTo(w*.65,0);
        brush.lineTo(w*.19,h);brush.lineTo(0,h);brush.fill();
      });
      const silvered=K.texMat(reflection,{roughness:.24,metalness:.33,emissive:0x777a86,emissiveIntensity:.29});
      for(let i=0;i<5;i++){
        const x=-1.60+i*.80,h=1.37+(i%2)*.295;
        const g=part(i%2?'Bandeja cinzelada na parede':'Espelho com moldura de cedro',x,h,0,wall);
        if(i%2){
          attach(g,'Bandeja com borda de latão levantada',profile([[0,.003],[.158,.003],
            [.196,.013],[.209,.029],[.213,.035],[.208,.038],[.193,.029],[.171,.013],[0,.012]],36)
            .rotateX(PI/2),brassPatina);
          const motif=[];
          for(let k=0;k<12;k++){
            const a=k*TAU/12;
            motif.push([cut(polygon(4,.034,0),.0028).rotateZ(a)
              .translate(.106*Math.cos(a),.106*Math.sin(a),.014),k%2?0x9e764f:0xd4a875]);
          }
          motif.push([cut(flowerStar(.065),.0036).translate(0,0,.016),0xb98256]);
          terraceJoin(g,'Estrelas e losangos cinzelados da bandeja',motif,gilt);
        }else{
          attach(g,'Moldura octogonal com dois chanfros',MIRA_BEVELED_PANEL(T,.441,.542,.049,.066),
            cedar);
          attach(g,'Vidro prateado do espelho',MIRA_BEVELED_PANEL(T,.337,.425,.013,.033),
            silvered,0,0,.033);
          const inlay=[];
          for(const sx of [-1,1])for(const sy of [-1,1]){
            inlay.push([cut(polygon(4,.024,0),.004)
              .translate(sx*.172,sy*.206,.035),0xc5996f]);
          }
          terraceJoin(g,'Quatro aplicações de latão da moldura',inlay,gilt);
        }
        attach(g,'Fio em V da suspensão',terraceCord([[-.105,.191,-.006],[0,.324,-.037],
          [.106,.191,-.006]],.0038,13,5),iron);
        attach(g,'Gancho embutido no reboco',new T.TorusGeometry(.020,.004,6,14),
          brassPatina,0,.324,-.034,{ry:PI/2});
      }
      teapot(-1.09,surface,-.196,1.05,copper,g);
      K.col(7.5,-12.45,11.3,-11.6,1);
      K.plight(9.4,y+2,-10.6,0xffb870,1.2,6);
      candles(7.4,-11.3,2,y,.1);
      K.plant(11.9,-12,'palm',{y,lv:1,pot:K.mat(0x1f6a4a,{roughness:.35}),s:1});
      K.slot(8.6,-10.7,8.8,-12,'view',1);K.slot(10.4,-10.6,10,-12,'talk',1);
    }

    // vasos, luzes e vagas do terraço
    // Vasos moldados do terraço, com palmeira, murta e samambaia.
    {
      const y=L1;
      const planterBody=profile([[0,0],[.182,0],[.204,.011],[.210,.034],[.193,.054],[.201,.116],
        [.220,.216],[.256,.342],[.268,.391],[.280,.419],[.281,.442],[.269,.457],
        [.250,.460],[.230,.451],[.224,.424],[.225,.375],[.178,.072],[0,.049]],24);
      const ringSet=K.juntar([
        [new T.TorusGeometry(.201,.0075,5,24).rotateX(PI/2).translate(0,.063,0),0xc18d73],
        [new T.TorusGeometry(.262,.006,5,25).rotateX(PI/2).translate(0,.370,0),0xdeb19a],
        [new T.TorusGeometry(.270,.0059,5,25).rotateX(PI/2).translate(0,.413,0),0xc89579],
      ]);
      const potTrim=K.vcol({roughness:.39,emissive:0x99755e,emissiveIntensity:.34});
      const branchesMat=K.vcol({roughness:.84,emissive:0x635740,emissiveIntensity:.33});
      const leafSurfaces=[
        K.mat(0x6b8c65,{side:T.DoubleSide,roughness:.65,emissive:0x4d6857,emissiveIntensity:.37}),
        K.mat(0x52775f,{side:T.DoubleSide,roughness:.61,emissive:0x435c56,emissiveIntensity:.36}),
        K.mat(0x729069,{side:T.DoubleSide,roughness:.69,emissive:0x516754,emissiveIntensity:.38}),
      ];
      const specs=[
        {kind:'Palmeira',x:-13.1,z:-9.4,scale:.90,pigment:0xad775f},
        {kind:'Murta',x:-6,z:-12.2,scale:1,pigment:0x3e7363},
        {kind:'Samambaia',x:6.2,z:-12.2,scale:1,pigment:0x455c83},
      ];
      for(const [i,item] of specs.entries()){
        const {kind,x,z,scale,pigment}=item;
        const plant=part(kind+' no vaso do terraço',x,L1,z);
        plant.rotation.y=R()*6;plant.scale.setScalar(scale);
        attach(plant,'Vaso de cerâmica com parede dupla',planterBody,K.mat(pigment,{roughness:.34,
          emissive:pigment,emissiveIntensity:.27}));
        attach(plant,'Três nervuras vidradas em volta do vaso',ringSet,potTrim);
        attach(plant,'Solo abaixo da borda do vaso',new T.CylinderGeometry(.224,.222,.024,22),soil,0,.396,0);
        const branches=[],leaves=[];
        const top=kind==='Palmeira'?1.709:.530;
        const branchStart=new T.Vector3(0,.398,0),crown=new T.Vector3(0,top,0);
        if(i===0){
          const trunkPath=[branchStart,new T.Vector3(-.039,.746,.029),new T.Vector3(-.014,1.323,.034),crown];
          branches.push([twigMesh(trunkPath,.061,13),0x907260]);
          const rings=[];
          const trunkCurve=new T.CatmullRomCurve3(trunkPath);
          for(let j=0;j<12;j++){
            const p=trunkCurve.getPoint(j*.081);
            rings.push([...p.toArray(),0,[1,1,1]]);
          }
          K.inst(new T.TorusGeometry(.058,.0075,5,12).rotateX(PI/2),potTrim,rings,{parent:plant,cast:false})
            .name='Doze cicatrizes de frondes no tronco';
        }else if(i===1){
          for(let k=0;k<5;k++){
            const spread=.15+R()*.075,dx=(R()-.5)*.171,height=.626+R()*.207,dz=(R()-.5)*.171;
            const a=k*2.39996,end=new T.Vector3(dx+spread*Math.cos(a),height,dz+spread*Math.sin(a));
            const twig=new T.CatmullRomCurve3([branchStart,new T.Vector3(dx*.5,.517,dz*.56),end]);
            branches.push([new T.TubeGeometry(twig,7,.007,5,false),0x697b58]);
            for(let j=0;j<10;j++){
              const p=twig.getPoint(.30+.07*j),b=a+(j%2===0?.87:-.87);
              leaves.push([p.x+.066*Math.sin(b),p.y+.019,p.z+.066*Math.cos(b),b,
                [.67,.82,.68],.27*Math.cos(b),.12]);
            }
          }
        }
        if(i!==1){
          if(i===2){
            branches.push([twigMesh([branchStart,new T.Vector3(.009,.466,-.014),crown],.018,6),0x617759]);
          }
          const count=i===0?10:9,pairs=i===0?8:7;
          for(let k=0;k<count;k++){
            const a=k*TAU/count,span=(i===0?.79:.52)+.105*Math.sin(k*2.12),rise=i===0?.29:.23;
            const dx=Math.cos(a),dz=Math.sin(a),droop=i===0?.209:.16;
            const f=new T.CatmullRomCurve3([crown,new T.Vector3(dx*span*.32,top+rise*.76,dz*span*.32),
              new T.Vector3(dx*span*.68,top+rise,dz*span*.68),new T.Vector3(dx*span,top+rise-droop,dz*span)]);
            branches.push([new T.TubeGeometry(f,10,i===0?.009:.0055,5,false),0x7d885d]);
            for(let j=0;j<pairs;j++){
              const u=.14+.78*j/pairs,where=f.getPoint(u),width=(1-u*.66)*(i===0?.206:.137);
              for(const side of [-1,1]){
                const b=a+side*1.02;
                leaves.push([where.x+Math.cos(b)*width*.36,where.y-.027,where.z+Math.sin(b)*width*.36,
                  PI/2-b,[i===0?.57:.48,1,width*6],.17+u*.26,side*.20]);
              }
            }
          }
        }
        K.merge(branches,branchesMat,{parent:plant,cast:false}).name='Ramos e hastes ligados ao solo';
        K.inst(bladeMesh,leafSurfaces[i],leaves,{parent:plant,cast:false}).name='Lâminas e folíolos do vaso';
        K.colR(x,z,.30*scale,1);
      }
      K.plight(-3.0, y + 2.3, -10.6, 0xffb060, 1.6, 8);
      for (const x of [-11.6, -9.6, -4.6, -1.0, 1.6, 6.2, 8.8, 11.2]) K.slot(x, -9.35, x, -4, 'view', 1);
      K.slot(1.0, -10.8, 2.0, -11.2, 'talk', 1); K.slot(2.0, -10.3, 1.0, -10.8, 'talk', 1); K.slot(6.4, -10.6, 7.2, -10.2, 'talk', 1); K.slot(7.2, -10.0, 6.4, -10.6, 'talk', 1);
      K.slot(12.2, -10.3, 9, -6, 'selfie', 1);
      for (const x of [-9.0, -5.6, 0.3, 5.4, 11.6]) candles(x, -8.95, 2, y + 0.62, 0.06, false);
    }
    // A bacia gira para fora do parapeito e solta as pétalas uma a uma.
    {
      const x=-7,z=-8.39,baseY=L1+.831;
      const station=part('Conjunto da bacia de pétalas no parapeito',x,baseY,z);
      const copperwork=K.vcol({metalness:.62,roughness:.39,emissive:0x815842,emissiveIntensity:.28});
      const outer=K.mat(0xa97559,{metalness:.62,roughness:.36,emissive:0x7a4e3c,emissiveIntensity:.32});
      const frame=[];
      frame.push([MIRA_BEVELED_PANEL(T,.796,.058,.576,.022).translate(0,-.164,-.190),0x976950],
        [MIRA_BEVELED_PANEL(T,.715,.034,.309,.016).translate(0,-.136,-.14),0xb48963]);
      for(const side of [-1,1]){
        const px=side*.344;
        frame.push([MIRA_BEVELED_PANEL(T,.063,.183,.207,.018).translate(px,-.061,-.026),0x996e52],
          [new T.CylinderGeometry(.043,.043,.098,15).rotateZ(PI/2).translate(px,0,0),0xbd8e62],
          [new T.SphereGeometry(.030,10,6).scale(.52,1,1).translate(side*.397,0,0),0xd5a36a]);
        const bracket=new T.CatmullRomCurve3([[px,-.155,-.308],[px,-.197,-.237],
          [px,-.206,-.120],[px,-.122,-.086],[px,-.019,-.063]].map(p=>new T.Vector3(...p)));
        frame.push([new T.TubeGeometry(bracket,14,.012,7),0x79543d]);
      }
      K.merge(frame,copperwork,{parent:station,cast:false}).name='Berço e eixo fixos de bronze da bacia';
      const tilt=part('Pivô da bacia basculante',0,0,0,station);
      const b=part('Bacia de cobre com interior',0,-.110,-.079,tilt);
      const bowl=profile([[0,0],[.104,0],[.132,.009],[.135,.023],[.151,.035],
        [.210,.064],[.264,.102],[.305,.155],[.331,.202],[.338,.226],
        [.332,.236],[.318,.237],[.314,.222],[.314,.206],[.285,.155],
        [.242,.111],[.183,.071],[.108,.047],[0,.043]],47);
      attach(b,'Cuba torneada com bordo dobrado',bowl,outer);
      const chase=[];
      for(const [y,r] of [[.029,.136],[.099,.262],[.155,.306],[.222,.335]]){
        chase.push([new T.TorusGeometry(r,.0041,6,48).rotateX(-PI/2).translate(0,y,0),0xd1a671]);
      }
      for(let i=0;i<24;i++){
        const a=i*2*PI/24;
        const loop=new T.CatmullRomCurve3(Array.from({length:8},(_,k)=>{
          const phase=k*2*PI/7,t=a+.078*Math.cos(phase);
          const y=.163+.023*Math.sin(phase),r=.312+(y-.163)*.44;
          return new T.Vector3(r*Math.sin(t),y,r*Math.cos(t));
        }));
        chase.push([new T.TubeGeometry(loop,9,.0029,5),i%3?0xc88d62:0xe0ad76]);
      }
      chase.push([new T.CylinderGeometry(.014,.014,.117,11).rotateZ(PI/2)
        .translate(-.306,.110,.079),0xa98760],
        [new T.CylinderGeometry(.014,.014,.117,11).rotateZ(PI/2)
          .translate(.306,.110,.079),0xb78d62]);
      K.merge(chase,copperwork,{parent:b,cast:false}).name='Frisos cinzelados e pinos móveis da bacia';

      const shades=[0xdb3972,0xf27d9e,0xa6224b];
      const petalM=shades.map(color=>K.mat(color,{roughness:.75,side:T.DoubleSide,
        emissive:color,emissiveIntensity:.42}));
      const held=part('Pétalas preenchendo a bacia',0,0,0,b);
      const inside=[[],[],[]];
      for(let i=0;i<60;i++){
        const a=R()*2*PI,r=Math.sqrt(R())*.274,h=R(),yaw=R()*6;
        const y=.081+r*.327+h*.033;
        inside[i%3].push([Math.cos(a)*r,y,Math.sin(a)*r,yaw,.72+.32*h,
          .17*Math.sin(yaw),.16*Math.cos(a)]);
      }
      const fall=part('Nuvem de pétalas do terraço');
      const destinations=[[],[],[]];
      for(let i=0;i<260;i++){
        const a=R()*2*PI,r=Math.pow(R(),.7)*1.7,h=R(),yaw=R()*6;
        const dx=Math.cos(a)*r*1.18,dz=Math.sin(a)*r*.38;
        destinations[i%3].push({endX:x+dx,endZ:-7.4+dz,endY:.019+h*.006,
          angle:a,birth:.090+h*.327,h,yaw});
      }
      const foldedPetal=rosePetal().scale(.86,.92,.89);
      const insideLayers=destinations.map((list,i)=>{
        const pockets=inside[i];
        for(let j=pockets.length;j<list.length;j++){
          const p=list[j],r=.264*Math.sqrt((p.h+.413)%1);
          pockets.push([Math.cos(p.angle)*r,.070+r*.260+p.h*.026,Math.sin(p.angle)*r,
            p.yaw,.67+.32*p.h,.22*Math.sin(p.yaw),.19*Math.cos(p.angle)]);
        }
        const mesh=K.inst(foldedPetal,petalM[i],pockets,{parent:held,cast:false});
        mesh.name='Família de pétalas na bacia '+(i+1);
        const rests=list.map((_,j)=>{
          const place=new T.Matrix4();mesh.getMatrixAt(j,place);return place;
        });
        return {mesh,rests};
      });
      const launched=new T.Matrix4().makeScale(0,0,0);
      const flight=destinations.map((list,i)=>{
        const mesh=K.inst(rosePetal(),petalM[i],list.map(()=>[0,0,0,0,0]),{parent:fall,cast:false});
        mesh.name='Pétalas em voo e no piso '+(i+1);mesh.frustumCulled=false;
        return mesh;
      });
      const pose=new T.Object3D();
      const clamp=value=>Math.min(1,Math.max(0,value));
      const ease=u=>u*u*(3-2*u);
      const renderFall=progress=>{
        const angle=ease(clamp(progress/.49))*1.24;
        tilt.rotation.x=angle;
        held.visible=progress<.42;
        fall.visible=progress>.093;
        for(const [i,list] of destinations.entries()){
          const mesh=flight[i],pocket=insideLayers[i];
          if(held.visible){
            for(const [j,p] of list.entries())pocket.mesh.setMatrixAt(j,progress<p.birth?pocket.rests[j]:launched);
            pocket.mesh.instanceMatrix.needsUpdate=true;
          }
          if(!fall.visible)continue;
          for(const [j,p] of list.entries()){
            const u=clamp((progress-p.birth)/(1-p.birth)),air=Math.sin(u*PI),drift=u**.87;
            const launchTilt=ease(clamp(p.birth/.49))*1.24;
            const cross=.115*Math.cos(p.angle),lip=Math.sqrt(.331**2-cross**2)-.079;
            const lipHeight=.120+.009*Math.sin(p.angle);
            const originX=x+cross,originZ=z+lipHeight*Math.sin(launchTilt)+lip*Math.cos(launchTilt);
            const y=baseY+lipHeight*Math.cos(launchTilt)-lip*Math.sin(launchTilt);
            const depth=u*u*(1.27-.27*u);
            pose.position.set(originX+(p.endX-originX)*drift+air*.14*Math.sin(u*8+p.angle),
              y+(p.endY-y)*depth+air*.11*Math.sin(p.yaw+.6*u),
              originZ+(p.endZ-originZ)*Math.min(1,u**.63)+air*.073*Math.cos(p.angle+u*9));
            pose.rotation.set(Math.sin(p.yaw+u*16)*air*.77,p.yaw+u*(2+4*p.h),
              Math.cos(p.angle+u*11)*air*.73);
            pose.scale.setScalar(ease(clamp(u*18))*(.79+.57*p.h));
            pose.updateMatrix();
            mesh.setMatrixAt(j,pose.matrix);
          }
          mesh.instanceMatrix.needsUpdate=true;
        }
      };
      let petalVersion=0;
      K.tell('petalas',live=>{
        const version=++petalVersion;
        if(!live){renderFall(1);return;}
        renderFall(0);
        K.anim(2.33,(e,u)=>{if(version===petalVersion)renderFall(u);});
      },()=>{petalVersion++;renderFall(0);});
      renderFall(0);
    }

    // Muros do pátio, parapeito de zellige e fachada do beco.
    {
      const stone=K.vcol({roughness:.84,emissive:0x9d7260,emissiveIntensity:.32});
      const glazed=K.vcol({roughness:.40,metalness:.08,emissive:0x526b66,emissiveIntensity:.38});
      const recess=K.mat(0x69524b,{roughness:.90,emissive:0x684b4a,emissiveIntensity:.32});
      const taipa=K.texMat(wallSkin,{color:0xd6b194,roughness:.88,relief:.29,
        emissive:0xb08263,emissiveIntensity:.35});
      const boxAt=(w,h,d,r,x,y,z)=>MIRA_BEVELED_PANEL(T,w,h,d,r).translate(x,y,z);
      const tileBacking=new T.BoxGeometry(.467,.314,.016);
      const kite=[
        [tileBacking,0x5e7470],
        [cut(flowerStar(.094),.008).translate(0,0,.009),0x507f75],
        [cut(polygon(8,.036,PI/8),.009).translate(0,0,.018),0xd3a96a],
        [new T.BoxGeometry(.448,.022,.014).translate(0,-.141,.012),0x4d7889],
        [new T.BoxGeometry(.448,.022,.014).translate(0,.142,.012),0xc5a087],
      ];
      for(const side of [-1,1])for(const y of [-.065,.063]){
        kite.push([cut(polygon(4,.038,0),.008).translate(side*.155,y,.010),
          side*y>0?0xb69e76:0x50807b]);
      }
      const mosaic=K.juntar(kite);
      const capShape=shapeOf([[-.210,.0],[-.217,.017],[-.207,.038],[-.143,.052],[-.060,.062],
        [0,.064],[.060,.062],[.143,.052],[.207,.038],[.217,.017],[.210,0]]);
      const cap=new T.ExtrudeGeometry(capShape,{depth:.53,bevelEnabled:false,curveSegments:1})
        .rotateY(PI/2).translate(-.265,0,0);
      const stepped=K.juntar([
        [boxAt(.408,.112,.320,.016,0,.057,0),0xd8af91],
        [boxAt(.298,.094,.309,.016,0,.151,0),0xc69e83],
        [boxAt(.183,.073,.284,.013,0,.226,0),0xe1bb99],
        [boxAt(.203,.033,.298,.010,0,.278,0),0x679486],
      ]);
      const masonry=(group,length,height,spacing,zHeight)=>{
        attach(group,'Núcleo contínuo de taipa chanfrada',MIRA_BEVELED_PANEL(T,length-.028,height-.028,.300,.028),
          taipa,0,height*.5,0,{cast:true});
        const plinth=[
          [boxAt(length-.026,.116,.347,.025,0,.059,0),0xc2a08c],
          [boxAt(length-.014,.040,.326,.014,0,height-.006,0),0xd2a793],
          [boxAt(length-.062,.341,.038,.012,0,zHeight,.157),0x736768],
        ];
        K.merge(plinth,stone,{parent:group,cast:false}).name='Rodapé de pedra, faixa de assentamento e cornija';
        const capCount=Math.ceil(length/.58),pitch=length/capCount,capRows=[];
        const tileCount=Math.round((length-.114)/spacing),tilePitch=(length-.114)/tileCount,tileRows=[];
        for(let i=0;i<capCount;i++)capRows.push([(i+.5)*pitch-length*.5,height+.017,0,0,[(pitch-.010)/.53,1,1]]);
        for(let i=0;i<tileCount;i++)tileRows.push([(i+.5)*tilePitch-length*.5+.057,zHeight,.178,0,[(tilePitch-.006)/.467,1,1]]);
        const colors=[0x638d79,0x608a76,0x709581,0x5d8274],shade=new T.Color();
        const glazedCap=K.inst(cap,K.mat(0xffffff,{roughness:.43,metalness:.07,
          emissive:0x48645e,emissiveIntensity:.38}),capRows,{parent:group,cast:false});
        glazedCap.name='Cobertura de cerâmica com espigão e juntas';
        capRows.forEach((_,i)=>glazedCap.setColorAt(i,shade.set(colors[i%colors.length])));
        glazedCap.instanceColor.needsUpdate=true;
        K.inst(mosaic,glazed,tileRows,{parent:group,cast:false}).name='Estrelas e losangos do friso de zellige';
      };
      const sides=[
        ['Muro de chegada junto ao portão',-14.85,-8.55,2.95],
        ['Muro curto além do portão',-14.85,5.45,10.10],
        ['Muro lateral leste do pátio',14.85,-3.00,10.10],
      ];
      for(const [name,x,a,b] of sides){
        const group=part(name,x,0,(a+b)*.5),length=b-a;
        group.rotation.y=x<0?PI/2:-PI/2;
        masonry(group,length,1.10,.514,.328);
        const merlons=[];
        for(let i=0;i<23;i++){
          const z=-8.3+i*.8;
          if(z<a+.220||z>b-.220||(z>2.7&&z<5.7))continue;
          merlons.push([(z-(a+b)*.5)*(x<0?-1:1),1.172,0]);
        }
        K.inst(stepped,stone,merlons,{parent:group,cast:false}).name='Merlões laterais de taipa e cerâmica';
      }
      const front=part('Parapeito frontal com remates de cerâmica',0,0,10.25);
      front.rotation.y=PI;
      masonry(front,29.90,.70,.506,.298);
      const frontMerlons=Array.from({length:37},(_,i)=>[-14.4+i*.8,.773,0]);
      K.inst(stepped,stone,frontMerlons,{parent:front,cast:false}).name='Trinta e sete merlões frontais escalonados';

      // Gerânios em vasos vazados, com nervuras nas folhas e inflorescências vermelhas.
      const terracotta=K.mat(0x986052,{roughness:.55,emissive:0xa47863,emissiveIntensity:.36});
      const potBands=K.vcol({roughness:.45,emissive:0x9f775f,emissiveIntensity:.34});
      const leafMat=K.vcol({roughness:.69,side:T.DoubleSide,emissive:0x4a6853,emissiveIntensity:.34});
      const stalkMat=K.vcol({roughness:.84,emissive:0x4f6750,emissiveIntensity:.31});
      const rose=K.mat(0xc45b70,{roughness:.73,emissive:0xaa4465,emissiveIntensity:.42});
      const pale=K.mat(0xdf9a88,{roughness:.73,emissive:0xb06372,emissiveIntensity:.33});
      const potGeom=profile([[0,0],[.113,0],[.126,.011],[.125,.027],[.131,.049],[.147,.137],
        [.174,.207],[.187,.230],[.186,.254],[.175,.267],[.161,.265],[.157,.249],
        [.149,.207],[.119,.055],[0,.042]],24);
      const soilGeom=new T.CylinderGeometry(.155,.146,.020,22);
      const rings=K.juntar([
        [new T.TorusGeometry(.156,.007,5,22).rotateX(PI/2).translate(0,.158,0),0xc19878],
        [new T.TorusGeometry(.166,.007,5,22).rotateX(PI/2).translate(0,.191,0),0xd0a080],
      ]);
      const lobedLeaf=new T.BufferGeometry(),leafPts=[0,.016,0],leafColors=[];
      const tints=[new T.Color(0x58785a),new T.Color(0x6e8f67),new T.Color(0x45674f)];
      leafColors.push(...tints[1].toArray());
      const leafFaces=[];
      for(let i=0;i<24;i++){
        const a=i*TAU/24,r=.103*(.87+.119*Math.cos(6*a)+.022*Math.cos(12*a));
        leafPts.push(r*Math.cos(a),.002+.014*Math.sin(a*3),r*.83*Math.sin(a));
        leafColors.push(...tints[i%4===0?2:0].toArray());
        leafFaces.push(0,(i+1)%24+1,i+1);
      }
      lobedLeaf.setAttribute('position',new T.Float32BufferAttribute(leafPts,3));
      lobedLeaf.setAttribute('color',new T.Float32BufferAttribute(leafColors,3));
      lobedLeaf.setIndex(leafFaces);lobedLeaf.computeVertexNormals();
      const petalGeo=new T.SphereGeometry(1,7,4).scale(.015,.007,.024);
      const seedGeo=new T.SphereGeometry(.0104,6,4);
      for(let p=0;p<9;p++){
        const x=-13+p*3.25,group=part('Gerânio em vaso de barro '+(p+1),x,0,9.75);
        attach(group,'Vaso aberto com parede de barro',potGeom,terracotta);
        attach(group,'Duas cintas em relevo no vaso',rings,potBands);
        attach(group,'Substrato escuro dentro do vaso',soilGeom,soil,0,.223,0);
        const stems=[],leafPlaces=[],petalPlaces=[],buds=[],veins=[];
        for(let k=0;k<5;k++){
          const lx=(R()-.5)*.18,y=.306+R()*.073,lz=(R()-.5)*.18;
          const a=k*2.39996+p*.23,dx=lx+Math.cos(a)*.050,dz=lz+Math.sin(a)*.050;
          const end=new T.Vector3(dx,y,dz),origin=new T.Vector3(.017*Math.cos(a),.218,.017*Math.sin(a));
          stems.push([twigMesh([origin,new T.Vector3(dx*.59,.280,dz*.59),end],.0046,6),0x648054]);
          const scale=.85+.084*(k%3),tilt=.22*Math.cos(a);
          leafPlaces.push([dx,y,dz,a,scale,tilt]);
          for(const side of [-1,1]){
            const turn=a+side*.72,spread=.067+.012*(k%3);
            const lower=new T.Vector3(dx*.61+spread*Math.cos(turn),y-.049-side*.013,
              dz*.61+spread*Math.sin(turn));
            stems.push([twigMesh([origin,new T.Vector3(lower.x*.42,.254,lower.z*.42),lower],.0041,5),
              0x5a7855]);
            leafPlaces.push([...lower.toArray(),turn,scale*.79,tilt*side]);
          }
          const tip=new T.Vector3(Math.sin(a)*.067*scale,.016,Math.cos(a)*.067*scale);
          veins.push([twigMesh([end.clone().setY(y+.017),end.clone().addScaledVector(tip,.55).setY(y+.015),
            end.clone().add(tip).setY(y+.006)],.0017,5),0xa7ac76]);
        }
        for(let k=0;k<4;k++){
          const dx=(R()-.5)*.22,dz=(R()-.5)*.20;
          const a=k*2.39996-p*.54,h=.447+(k%2)*.061;
          const x=dx+.027*Math.cos(a),z=dz+.024*Math.sin(a);
          const top=new T.Vector3(x,h,z),root=new T.Vector3(dx*.29,.216,dz*.29);
          stems.push([twigMesh([root,new T.Vector3(dx*.8,h-.112,dz*.8),top],.0051,7),0x698454]);
          for(let n=0;n<6;n++){
            const c=n*TAU/6+a,r=.020+.010*(n%2);
            petalPlaces.push([x+r*Math.sin(c),h+.015+.009*Math.sin(n*2.4),z+r*Math.cos(c),c,1,.37*Math.sin(c)]);
          }
          buds.push([x,h+.026,z]);
        }
        K.merge(stems,stalkMat,{parent:group,cast:false}).name='Pecíolos e quatro hastes florais';
        K.inst(lobedLeaf,leafMat,leafPlaces,{parent:group,cast:false}).name='Quinze folhas lobadas de gerânio';
        K.merge(veins,stalkMat,{parent:group,cast:false}).name='Nervuras levantadas das folhas';
        K.inst(petalGeo,rose,petalPlaces,{parent:group,cast:false}).name='Pétalas em quatro cachos';
        K.inst(seedGeo,pale,buds,{parent:group,cast:false}).name='Quatro miolos das inflorescências';
        K.colR(x,9.75,.2);
      }
      for(let x=-11.4;x<=12;x+=3.25)candles(x,9.8,3,0,.09);

      const alley=part('Fachada de taipa do beco do riad',0,-4.20,10.45);
      const openings=[
        {x:-11.65,y:1.635,r:.410,jamb:.752},{x:-7.47,y:1.716,r:.410,jamb:.752},
        {x:-3.50,y:1.620,r:.445,jamb:.771},{x:2.40,y:.216,r:.825,jamb:1.63,door:true},
        {x:7.27,y:1.728,r:.410,jamb:.752},{x:11.65,y:1.625,r:.410,jamb:.752},
      ];
      const shape=shapeOf([[-15.20,0],[15.20,0],[15.20,4.20],[-15.20,4.20]]);
      for(const f of openings){
        const cutout=new T.Path();horseshoe(cutout,f.x,f.y,f.r,f.jamb,1.07);shape.holes.push(cutout);
      }
      const wall=new T.ExtrudeGeometry(shape,{depth:.300,bevelEnabled:false,curveSegments:8}).translate(0,0,-.300);
      const skin=wall.attributes.position,uv=wall.attributes.uv;
      for(let i=0;i<uv.count;i++)uv.setXY(i,(skin.getX(i)+15.20)/30.40,skin.getY(i)/4.20);
      attach(alley,'Fachada espessa com seis vãos de ferradura',wall,taipa);
      const trim=[
        [boxAt(30.43,.176,.373,.022,0,4.102,.037),0xc08e77],
        [boxAt(30.49,.072,.424,.015,0,4.184,.046),0xd5a78c],
        [boxAt(30.40,.115,.333,.025,0,.061,.017),0xb58c7a],
      ];
      for(const f of openings){
        const g=part(f.door?'Porta de serviço em ferradura':'Vão de ventilação do beco',f.x,f.y,0,alley);
        const profileOuter=new T.Shape(),voidPath=new T.Path();
        const band=f.door?.173:.115;
        horseshoe(profileOuter,0,-.039,f.r+band,f.jamb+.032,1.068);
        horseshoe(voidPath,0,0,f.r,f.jamb,1.07);profileOuter.holes.push(voidPath);
        attach(g,'Moldura de cal e pedra do vão',new T.ExtrudeGeometry(profileOuter,{depth:.078,
          bevelEnabled:true,bevelSize:.013,bevelThickness:.012,bevelSegments:1,curveSegments:8}),
          plasterLt,0,0,.016);
        const inner=new T.Shape();horseshoe(inner,0,-.037,f.r+.036,f.jamb+.029,1.067);
        attach(g,f.door?'Fundo de cedro da porta recuada':'Fundo escuro do vão de ventilação',
          new T.ShapeGeometry(inner,10),f.door?cedarDk:recess,0,0,-.211);
        if(!f.door){
          const bars=[];
          for(let k=-2;k<=2;k++)bars.push([boxAt(.041,f.jamb+.19,.045,.008,k*.136,.5*f.jamb+.057,-.067),0x785546]);
          bars.push([boxAt(f.r*1.82,.055,.050,.010,0,.500,-.054),0xa17858]);
          K.merge(bars,stone,{parent:g,cast:false}).name='Grade de cinco montantes vazada';
          attach(g,'Pingadeira do vão estreito',MIRA_BEVELED_PANEL(T,2*f.r+.236,.085,.196,.021),greenTile,0,-.055,.059);
        }else{
          const planks=[],studs=[];
          for(let k=0;k<8;k++){
            const x=(k-3.5)*.196;
            planks.push([boxAt(.186,1.527,.055,.012,x,.796,-.191),k%2?0x755345:0x835b43]);
            for(const y of [.231,.712,1.270])studs.push([x,y,-.146]);
          }
          for(const y of [.249,1.197])planks.push([boxAt(1.619,.103,.069,.014,0,y,-.142),0x614a45]);
          K.merge(planks,stone,{parent:g,cast:false}).name='Oito pranchas e duas travessas da porta';
          const upperRadius=f.r*1.057,dy=Math.sqrt(upperRadius**2-f.r**2),
            center=f.jamb+dy,fromAngle=-Math.atan2(dy,f.r);
          const fan=new T.Shape();
          fan.moveTo(-f.r+.020,1.541);fan.lineTo(f.r-.020,1.541);
          fan.absarc(0,center,upperRadius-.025,fromAngle,PI-fromAngle,false);fan.closePath();
          const fanMaterial=K.mat(0x77554f,{roughness:.76,emissive:0x80564e,emissiveIntensity:.30});
          attach(g,'Bandeira curva de cedro acima da porta',new T.ExtrudeGeometry(fan,{depth:.042,
            bevelEnabled:false,curveSegments:11}),fanMaterial,0,0,-.212);
          const fanRibs=[
            [boxAt(1.598,.043,.053,.011,0,1.548,-.153),0x9f755e],
            [new T.TorusGeometry(.646,.012,5,23,PI).translate(0,1.567,-.160),0x9d755f],
          ];
          for(let k=0;k<9;k++){
            const a=.213+k*(PI-.426)/8;
            const r=.661;
            fanRibs.push([twigMesh([new T.Vector3(0,1.567,-.151),
              new T.Vector3(Math.cos(a)*r*.50,1.567+Math.sin(a)*r*.50,-.151),
              new T.Vector3(Math.cos(a)*r,1.567+Math.sin(a)*r,-.151)],.0083,4),0xa67c5e]);
          }
          K.merge(fanRibs,stone,{parent:g,cast:false}).name='Leque entalhado na bandeira de cedro';
          K.inst(new T.CylinderGeometry(.015,.019,.025,7).rotateX(PI/2),brass,studs,{parent:g,cast:false})
            .name='Vinte e quatro rebites da porta de serviço';
          K.torus(.070,.012,brass,.221,1.021,-.094,{parent:g,cast:false},7,16)
            .name='Argola de puxar a porta de serviço';
          attach(g,'Degrau de pedra junto à porta',MIRA_BEVELED_PANEL(T,1.865,.137,.413,.043),plasterLt,0,-.079,.049);
          attach(g,'Degrau inferior apoiado no piso do beco',MIRA_BEVELED_PANEL(T,2.003,.103,.513,.031),
            plasterLt,0,-.189,.142);
          const iron=K.vcol({roughness:.53,metalness:.58,emissive:0x745754,emissiveIntensity:.31});
          const lamp=lanternModel(false);
          for(const side of [-1,1]){
            const x=side*1.184;
            const wallLamp=part('Lanterna fixada ao lado da porta',x,1.34,.268,g);
            wallLamp.scale.setScalar(.565);
            attach(wallLamp,'Cúpula vazada de estrela e losango',lamp.shell,lanternMetal);
            attach(wallLamp,'Nervuras e argola da lanterna do beco',lamp.hardware,lanternMetal);
            attach(wallLamp,'Difusor da lanterna do beco',lamp.inner,K.glow(0xffb679,1.45));
            K.merge([
              [boxAt(.076,.208,.041,.012,x,1.705,.046),0x785742],
              [twigMesh([new T.Vector3(x,1.689,.065),new T.Vector3(x,1.781,.156),
                new T.Vector3(x,1.706,.267)],.012,7),0x9d7353],
            ],iron,{parent:g,cast:false}).name='Mão francesa da lanterna do beco';
          }
        }
      }
      K.merge(trim,stone,{parent:alley,cast:false}).name='Frisos de coroamento e embasamento do beco';
    }
    // Portão cravejado. O ferrolho recua antes de as duas folhas girarem.
    const gate=(()=>{
      const zc=4.2,g=part('Portão cravejado do riad',-14.85,0,zc);
      g.rotation.y=PI/2;
      const stone=K.vcol({roughness:.83,emissive:0x947154,emissiveIntensity:.36});
      const timber=K.vcol({roughness:.63,emissive:0x735039,emissiveIntensity:.27});
      const metal=K.vcol({roughness:.44,metalness:.59,emissive:0x5c4429,emissiveIntensity:.28});
      const green=K.vcol({roughness:.31,metalness:.15,emissive:0x507264,emissiveIntensity:.30});
      const addParts=(parent,name,pieces,finish)=>{
        const mesh=K.merge(pieces,finish,{parent,cast:false});mesh.name=name;return mesh;
      };
      const lining=shapeOf([[-1.35,0],[1.35,0],[1.35,3.25],[-1.35,3.25]]);
      const hole=new T.Path(),inf=horseshoe(hole,0,0,.78,1.75,1.12);
      lining.holes.push(hole);
      const wall=new T.ExtrudeGeometry(lining,{depth:.5,bevelEnabled:false,curveSegments:23});
      attach(g,'Muralha com passagem em ferradura',wall,plasterLt,0,0,-.25,{cast:true});
      const plinth=[];
      const edging=[];
      const chocks=[0xe0bd9c,0xe4c9a6,0xcba27f,0xd7b695];
      const onArch=(a,r)=>[Math.cos(a)*r,inf.yc+Math.sin(a)*r];
      for(let i=0;i<19;i++){
        const a=-inf.phi+i*(PI+2*inf.phi)/19+.009,b=-inf.phi+(i+1)*(PI+2*inf.phi)/19-.009;
        const inner=[],outer=[];
        for(let k=0;k<=4;k++){
          const x=a+k*(b-a)/4;
          inner.push(onArch(x,inf.r+.019));
          outer.unshift(onArch(x,inf.r+(i===9?.205:.169)));
        }
        plinth.push([cut(inner.concat(outer),.102).translate(0,0,.235),chocks[i%4]]);
      }
      for(const sign of [-1,1]){
        for(let i=0;i<9;i++){
          plinth.push([MIRA_BEVELED_PANEL(T,.171,.164,.137,.018)
            .translate(sign*.884,.14+i*.181,.288),chocks[(i+1)%4]]);
        }
        plinth.push([MIRA_BEVELED_PANEL(T,.257,.10,.16,.020).translate(sign*.882,1.746,.287),0xe0bd9f]);
        plinth.push([MIRA_BEVELED_PANEL(T,.318,.118,.195,.025).translate(sign*.884,.077,.284),0xbc9576]);
        edging.push([new T.BoxGeometry(.035,1.62,.030).translate(sign*.777,.907,.325),0x326b58]);
      }
      addParts(g,'Dezenove aduelas com ombreiras de pedra',plinth,stone);
      edging.push([new T.TorusGeometry(inf.r+.026,.018,8,54,PI+2*inf.phi).rotateZ(-inf.phi)
        .translate(0,inf.yc,.333),0x2b7660]);
      addParts(g,'Filete de cerâmica verde no arco',edging,green);
      attach(g,'Borda externa do arco em latão',new T.TorusGeometry(inf.r+.177,.011,6,50,PI+2*inf.phi),
        brass,0,inf.yc,.301,{rz:-inf.phi});
      attach(g,'Soleira chanfrada da entrada',MIRA_BEVELED_PANEL(T,1.576,.047,.642,.018),plasterLt,
        0,.018,-.030);
      const ceramic=[];
      for(let i=0;i<8;i++)ceramic.push([-.96+i*.274,3.26,.266,0,1]);
      for(const sign of [-1,1])for(let i=0;i<3;i++)ceramic.push([sign*1.132,.220+i*.306,.267,0,[1.34,1.32,1]]);
      K.inst(K.juntar(panelPieces(.267,.227)),zellige,ceramic,{parent:g,cast:false}).name='Zellige do portão e das pilastras';
      attach(g,'Cornija chanfrada do portal',MIRA_BEVELED_PANEL(T,2.794,.103,.637,.033),
        greenTile,0,3.387,.018);
      const tymp=new T.Shape();
      tymp.moveTo(-.773,1.756);tymp.lineTo(.773,1.756);
      tymp.absarc(0,inf.yc,inf.r-.022,-inf.phi,PI+inf.phi,false);tymp.closePath();
      const transom=part('Tímpano de cedro do portão',0,0,-.022,g);
      attach(transom,'Painel espesso do tímpano',new T.ExtrudeGeometry(tymp,{depth:.105,
        bevelEnabled:false,curveSegments:24}),cedarDk);
      const carving=[];
      for(const [i,r] of [.29,.243,.175].entries())carving.push([
        cut(flowerStar(r),.012).translate(0,2.393,.12+i*.012),[0x7d5134,0xa27149,0x593a29][i]]);
      for(const [x,y] of [[-.42,2.36],[.42,2.36],[-.52,2.02],[.52,2.02],[0,2.82],[0,1.96]]){
        carving.push([cut(polygon(4,.080,0),.017).translate(x,y,.117),0x91603c],
          [cut(polygon(4,.048,0),.009).translate(x,y,.134),0xc09461]);
      }
      addParts(transom,'Estrela e losangos entalhados no tímpano',carving,timber);
      attach(transom,'Travessa entre o tímpano e as folhas',MIRA_BEVELED_PANEL(T,1.566,.065,.162,.018),
        cedar,0,1.777,.016);

      let bolt;
      const leaves=[-1,1].map(side=>{
        const hinge=part(side<0?'Folha esquerda do portão':'Folha direita do portão',side*.778,0,0,g);
        const boards=[];
        const clavos=[];
        const stains=[0x60402d,0x72492f,0x7e5033,0x6b432b,0x805941,0x6e4530];
        for(let i=0;i<6;i++){
          const px=-side*(.068+i*.124);
          boards.push([MIRA_BEVELED_PANEL(T,.120,1.700,.083,.009).translate(px,.883,0),stains[i]]);
          for(const y of [.147,.480,.817,1.153,1.490,1.628])clavos.push([px,y,.064,0,1]);
        }
        for(const x of [.060,.705])boards.push([MIRA_BEVELED_PANEL(T,.053,1.683,.035,.012)
          .translate(-side*x,.887,.057),0x9b6941]);
        for(const y of [.085,1.687])boards.push([MIRA_BEVELED_PANEL(T,.767,.086,.040,.012)
          .translate(-side*.388,y,.052),0x825639]);
        addParts(hinge,'Tábuas com frisos de cedro',boards,timber);
        const nail=profile([[0,0],[.014,0],[.018,.006],[.014,.013],[.008,.018],[0,.019]],9).rotateX(PI/2);
        K.inst(nail,brass,clavos,{parent:hinge,cast:false}).name='Cravos em relevo da folha';
        const hardware=[];
        for(const y of [.327,1.427]){
          const pin=profile([[0,-.088],[.024,-.088],[.028,-.074],[.024,-.060],
            [.024,.057],[.028,.071],[.015,.085],[0,.089]],13);
          hardware.push([pin.translate(0,y,0),0x59473d],
            [new T.BoxGeometry(.038,.057,.056).translate(-side*.017,y,.025),0x615447]);
          const strap=shapeOf([[.008,y-.037],[.283,y-.031],[.351,y-.007],
            [.287,y+.028],[.007,y+.035]].map(([x,h])=>[-x*side,h]));
          hardware.push([new T.ExtrudeGeometry(strap,{depth:.020,bevelEnabled:false,curveSegments:1})
            .translate(0,0,.048),0x615447]);
          for(const x of [.053,.147,.237])hardware.push([
            new T.SphereGeometry(.012,8,5).scale(1,1,.63).translate(-side*x,y,.070),0x9a7349]);
          attach(g,'Pino fixo no batente',new T.CylinderGeometry(.018,.018,.160,12),iron,side*.778,y,0);
        }
        addParts(hinge,'Dobradiças com tiras e rebites',hardware,metal);
        const handle=part('Aldraba com espelho de latão',-side*.629,1.055,.062,hinge);
        attach(handle,'Espelho de estrela da aldraba',cut(flowerStar(.079),.020),brass);
        attach(handle,'Argola da aldraba',new T.TorusGeometry(.059,.010,8,24),brass,0,-.056,.046,{rx:.23});
        attach(handle,'Olhal da aldraba',new T.TorusGeometry(.021,.006,7,15),brass,0,.004,.035,{ry:PI/2});
        if(side<0){
          bolt=part('Ferrolho deslizante',.687,.837,.104,hinge);
          attach(bolt,'Barra do ferrolho',MIRA_BEVELED_PANEL(T,.256,.027,.035,.008),brass,.041);
          attach(bolt,'Pega do ferrolho',new T.SphereGeometry(.030,12,8).scale(.67,1,.68),brass,-.063,0,.024);
          for(const x of [.558,.714])attach(hinge,'Guia fixa do ferrolho',new T.TorusGeometry(.024,.009,7,15),
            iron,x,.837,.103,{ry:PI/2});
        }else{
          attach(hinge,'Batente do ferrolho',K.rbox(.079,.087,.058,.011),iron,-.715,.837,.088);
          attach(hinge,'Olhal do fecho',new T.TorusGeometry(.022,.008,7,16),brass,-.684,.837,.106,{ry:PI/2});
        }
        return hinge;
      });

      const alley=part('Beco iluminado atrás do portão',0,0,0,g);
      const pave=[];
      for(let i=0;i<9;i++)for(let j=0;j<7;j++){
        pave.push([MIRA_BEVELED_PANEL(T,.248,.039,.247,.010).translate((i-4)*.262+(j%2)*.065,
          -.018,-.24-j*.269),[0xa88064,0x927057,0xb38f70,0x8c6f57][(i+j*3)%4]]);
      }
      addParts(alley,'Sessenta e três pedras do calçamento do beco',pave,stone);
      const alleyPlaster=K.mat(0xb77755,{roughness:.91,emissive:0x704830,emissiveIntensity:.4});
      for(const side of [-1,1]){
        attach(alley,'Parede lateral do beco',new T.BoxGeometry(.215,2.75,2.08),alleyPlaster,side*1.213,1.365,-1.1);
        attach(alley,'Rodapé baixo de pedra do beco',new T.BoxGeometry(.236,.21,2.08),plasterLt,side*1.194,.108,-1.1);
      }
      const glowM=K.mat(0xa26445,{roughness:.89,emissive:0xffaa6c,emissiveIntensity:.10});
      attach(alley,'Parede de reboco iluminada ao fundo',new T.BoxGeometry(2.4,2.73,.129),glowM,0,1.36,-2.13);
      const alleyTiles=[];
      for(let j=0;j<7;j++)alleyTiles.push([-.9+j*.300,.327,-2.056,0,1]);
      K.inst(K.juntar(panelPieces(.293,.303)),zellige,alleyTiles,{parent:alley,cast:false})
        .name='Rodapé de zellige do beco';
      const alcove=part('Nicho cego no fundo do beco',0,.605,-2.045,alley);
      const recess=new T.Shape();
      const alcoveArch=horseshoe(recess,0,0,.394,.389,1.12);
      attach(alcove,'Fundo sombreado do nicho',new T.ShapeGeometry(recess,18),
        K.mat(0x8b674c,{roughness:.92,emissive:0x765037,emissiveIntensity:.26}));
      attach(alcove,'Cornija curva de pedra do nicho',new T.TorusGeometry(alcoveArch.r+.009,
        .035,8,33,PI+2*alcoveArch.phi),plasterLt,0,alcoveArch.yc,.028,{rz:-alcoveArch.phi});
      attach(alcove,'Peitoril de pedra do nicho',MIRA_BEVELED_PANEL(T,.962,.055,.168,.012),
        plasterLt,0,.026,.067);
      attach(alcove,'Ânfora de terracota no peitoril',profile([[0,.053],[.086,.053],
        [.117,.092],[.126,.180],[.093,.281],[.062,.336],[.065,.365],[.049,.370],
        [.048,.335],[.070,.280],[.100,.170],[.078,.075],[0,.075]],24),terraDk,0,0,.082);
      const lanternInside=lantern(0,2.35,-.90,.55,{parent:alley,hang:.40,k:2.2});
      lanternInside.g.name='Lanterna de latão do beco';
      K.col(-14.5,2.95,-13.9,3.35);K.col(-14.5,5.05,-13.9,5.45);
      const light=K.plight(-15.7,2.0,zc,0xffa850,0,6);
      light.name='Luz do beco do portão';
      const spill=K.pool(-14.26,zc,1.322,0xffaf58,.40,.027);
      spill.name='Luz sob o portão destrancado';
      return {leaves,bolt,glowM,light,spill};
    })();
    const setGate=(unlock,open)=>{
      gate.bolt.position.x=.687-unlock*.138;
      gate.leaves[0].rotation.y=-open*1.60;
      gate.leaves[1].rotation.y=open*1.60;
      gate.glowM.emissiveIntensity=.08+open*.26;
      gate.light.intensity=1.34*open;
      gate.spill.visible=open>.01;
      gate.spill.material.color.set(0xffaf58).multiplyScalar(.47*open);
    };
    let gateVersion=0;
    K.tell('porta',live=>{
      const version=++gateVersion;
      if(!live){setGate(1,1);return;}
      K.anim(1.6,(e,u)=>{
        if(version!==gateVersion)return;
        const phase=v=>{const x=Math.min(1,Math.max(0,v));return x*x*(3-2*x);};
        setGate(phase(u/.23),phase((u-.23)/.77));
      });
    },()=>{gateVersion++;setGate(0,0);});
    setGate(0,0);
    K.slot(-12.0,4.6,-14,4.2,'talk');K.slot(-11.6,3.5,-14,4.2,'talk');

    // Balcão do mestre do chá com louça, bandeja e samovar.
    const tea=(()=>{
      const x=-12.7,z0=-7.8,z1=-4.6,zc=(z0+z1)*.5;
      const station=part('Balcão do mestre do chá');
      const wood=K.vcol({roughness:.64,emissive:0x886349,emissiveIntensity:.24});
      const copperwork=K.vcol({roughness:.46,metalness:.67,emissive:0x6f442d,emissiveIntensity:.22});
      const counter=part('Balcão de cedro e zellige',x,0,zc,station);
      const counterWood=[];
      for(const sx of [-1,1])for(const z of [-1.528,-.51,.51,1.528]){
        counterWood.push([MIRA_BEVELED_PANEL(T,.079,.798,.081,.016)
          .translate(sx*.268,.430,z),0x986244]);
      }
      counterWood.push(
        [MIRA_BEVELED_PANEL(T,.618,.061,3.184,.014).translate(0,.118,0),0x5e3c2a],
        [MIRA_BEVELED_PANEL(T,.608,.078,3.185,.014).translate(0,.791,0),0x8f583b],
        [MIRA_BEVELED_PANEL(T,.560,.616,3.087,.021).translate(0,.443,0),0x5d3c2b],
        [MIRA_BEVELED_PANEL(T,.468,.086,3.081,.017).translate(-.045,.058,0),0x472c20]);
      const woodwork=(parent,name,list,finish=wood)=>{
        const mesh=K.merge(list,finish,{parent,cast:false});mesh.name=name;return mesh;
      };
      woodwork(counter,'Estrutura, montantes e travessas do balcão',counterWood);
      const counterPanels=[];
      for(const z of [-1.013,0,1.013]){
        counterPanels.push([MIRA_BEVELED_PANEL(T,.038,.562,.928,.016).translate(.286,.449,z),0x916746],
          [MIRA_BEVELED_PANEL(T,.043,.516,.888,.011).translate(.300,.448,z),0x514237]);
      }
      woodwork(counter,'Molduras dos três painéis do balcão',counterPanels);
      const mosaics=[];
      for(const centre of [-1.013,0,1.013])for(let j=0;j<3;j++)for(let k=0;k<2;k++){
        mosaics.push([.326,.330+k*.242,centre+(j-1)*.282,PI/2,[1.12,1.17,1]]);
      }
      K.inst(K.juntar(panelPieces(.240,.194)),zellige,mosaics,{parent:counter,cast:false})
        .name='Dezoito módulos de zellige no balcão';
      const slab=MIRA_BEVELED_PANEL(T,.714,.056,3.282,.022);
      slab.computeBoundingBox();
      const slabCenter=.867,serviceY=slabCenter+slab.boundingBox.max.y;
      attach(counter,'Tampo chanfrado de mármore do balcão',slab,
        K.mat(0xe3cfb3,{roughness:.36,emissive:0x64594d,emissiveIntensity:.21}),0,slabCenter);
      K.col(x-.32,z0,x+.32,z1);

      const tray=part('Bandeja de latão do serviço',x,serviceY,-6.94,station);
      const traySeat=.0218;
      attach(tray,'Fundo e borda laminada da bandeja',
        profile([[0,.008],[.257,.008],[.286,.011],[.310,.021],[.332,.024],[.334,.032],
          [.329,.036],[.315,.035],[.305,.026],[.286,.021]],38),brass);
      attach(tray,'Base gravada da bandeja',new T.CircleGeometry(.286,40).rotateX(-PI/2),trayTop,0,traySeat,0);
      for(let j=0;j<3;j++){
        const a=j*2*PI/3;
        attach(tray,'Pé torneado da bandeja',
          profile([[0,0],[.024,0],[.030,.004],[.026,.013],[.021,.018],[0,.018]],12),
          brass,Math.cos(a)*.211,0,Math.sin(a)*.211);
      }
      for(const side of [-1,1])attach(tray,'Argola de latão da bandeja',
        new T.TorusGeometry(.042,.007,7,18).scale(1,1.24,1),brass,0,.022,side*.334,{rx:-PI/2});
      for(let j=0;j<14;j++){
        const yaw=(R()-.5)*.095,offset=(R()-.5)*.014,cupTurn=R()*2*PI;
        const outer=j>=5,index=outer?j-5:j,n=outer?9:5;
        const a=2*PI*index/n+(outer?.067:0)+yaw,r=(outer?.232:.121)+offset;
        glassLists[j%glassCols.length].push([x+Math.cos(a)*r,serviceY+traySeat,-6.94+Math.sin(a)*r,cupTurn]);
      }
      teapot(x-.05,serviceY,-6.29,1.4,silver,station);
      teapot(x+.05,serviceY,-5.81,1.2,silver,station);
      const sugar=part('Pão de açúcar sobre o pires',x+.105,serviceY,-7.53,station);
      attach(sugar,'Pires de cerâmica do açúcar',profile([[0,0],[.093,0],[.116,.009],
        [.124,.021],[.115,.026],[.092,.016],[0,.015]],24),marble);
      attach(sugar,'Pão de açúcar facetado',profile([[0,.017],[.068,.017],[.065,.033],
        [.053,.089],[.039,.136],[.021,.185],[.009,.210],[0,.213]],15),
        K.mat(0xf1e7d9,{roughness:.85,emissive:0x998975,emissiveIntensity:.21}));
      const herbs=part('Menta no prato de chá',x+.012,serviceY,-5.37,station);
      attach(herbs,'Prato baixo da menta',profile([[0,0],[.147,0],[.177,.008],[.186,.025],
        [.181,.033],[.169,.032],[.142,.015],[0,.014]],28),greenTile);
      const mint=[];
      const leaf=(length,width)=>{
        const v=new T.Float32BufferAttribute([
          0,0,0,-width*.76,.007,length*.30,-width*.95,.013,length*.56,
          -width*.48,.022,length*.80,0,.041,length,
          width*.48,.022,length*.80,width*.95,.013,length*.56,
          width*.76,.007,length*.30,0,.036,length*.53
        ],3);
        const g=new T.BufferGeometry();g.setAttribute('position',v);
        g.setIndex([0,1,8,1,2,8,2,3,8,3,4,8,4,5,8,5,6,8,6,7,8,7,0,8]);
        g.computeVertexNormals();return g;
      };
      for(let k=0;k<9;k++){
        const px=(R()-.5)*.196,h=.018+R()*.035,pz=(R()-.5)*.193;
        const yaw=k*2.39996;
        const node=new T.Vector3(px,h+.025,pz);
        const twig=new T.Vector3(px*.39,.023,pz*.39);
        const stem=new T.LineCurve3(twig,node);
        mint.push([new T.TubeGeometry(stem,2,.0028,5),0x566f33]);
        for(const side of [-1,1]){
          const a=yaw+side*.67;
          mint.push([leaf(.043+(k%4)*.009,.014+(k%3)*.003).rotateY(a).translate(...node.toArray()),
            [0x447531,0x639749,0x527f45,0x387148][(2*k+(side>0?1:0))%4]]);
        }
      }
      woodwork(herbs,'Dezoito folhas de menta e seus caules',mint,
        K.vcol({side:T.DoubleSide,roughness:.79,emissive:0x496733,emissiveIntensity:.26}));

      const samovar=part('Samovar de cobre e latão',x-.097,serviceY,-7.288,station);
      const boiler=profile([[0,.103],[.088,.103],[.108,.129],[.109,.168],[.086,.213],
        [.122,.241],[.151,.298],[.159,.383],[.149,.459],[.114,.512],
        [.087,.526],[.084,.543],[.073,.543],[.071,.527],[.104,.497],[.134,.444],
        [.145,.383],[.138,.311],[.112,.251],[.070,.226],[0,.226]],34);
      attach(samovar,'Caldeira bojuda de cobre',boiler,K.mat(0xa65f3b,
        {roughness:.42,metalness:.57,emissive:0x6a422c,emissiveIntensity:.32}));
      attach(samovar,'Tampa e chaminé do samovar',
        profile([[0,.535],[.075,.535],[.092,.542],[.081,.557],[.063,.566],[.044,.576],
          [.031,.589],[.029,.628],[.035,.635],[.035,.646],[.024,.646],[.024,.616],[0,.616]],24),copper);
      const brassParts=[];
      for(const [y,r] of [[.119,.096],[.163,.108],[.292,.149],[.458,.148],[.539,.090]]){
        brassParts.push([new T.TorusGeometry(r,.0056,7,34).rotateX(PI/2).translate(0,y,0),0xd3a26b]);
      }
      for(const side of [-1,1]){
        const arc=new T.CatmullRomCurve3([[0,.423,side*.154],[0,.453,side*.192],[0,.426,side*.217],
          [0,.380,side*.219],[0,.358,side*.192],[0,.365,side*.154]].map(v=>new T.Vector3(...v)));
        brassParts.push([new T.TubeGeometry(arc,18,.010,8),0xb38056],
          [new T.SphereGeometry(.018,10,6).scale(.78,1,.58).translate(0,.422,side*.150),0xd2a071],
          [new T.SphereGeometry(.018,10,6).scale(.78,1,.58).translate(0,.365,side*.153),0xd2a071]);
      }
      woodwork(samovar,'Faixas de latão e duas alças do samovar',brassParts,copperwork);
      const hearth=profile([[0,0],[.127,0],[.136,.019],[.131,.056],[.126,.108],
        [.124,.114],[.101,.114],[.100,.033],[0,.033]],30);
      attach(samovar,'Forno baixo com parede interior',hearth,brass);
      attach(samovar,'Portinhola de ferro do braseiro',K.rbox(.032,.073,.113,.010),iron,.126,.058,0);
      attach(samovar,'Puxador do braseiro',new T.TorusGeometry(.018,.004,6,16),copper,.152,.058,0,{ry:PI/2});
      const tap=part('Torneira do samovar',.132,.278,0,samovar);
      const tapCurve=new T.CatmullRomCurve3([[0,0,0],[.042,0,0],[.074,.002,0],
        [.094,-.005,0],[.103,-.026,0]].map(v=>new T.Vector3(...v)));
      attach(tap,'Bico curvo da torneira',new T.TubeGeometry(tapCurve,12,.009,9),brass);
      attach(tap,'Base da válvula',profile([[0,-.013],[.018,-.013],[.020,.001],[.016,.018],
        [.012,.020],[0,.020]],14),brass,.066,.004,0);
      attach(tap,'Registro em T',K.rbox(.011,.011,.068,.004),brass,.066,.036,0);
      K.halo(x-.097,.960,-7.288,.159,0xff510d,.56);
      const vapor=steam(x-.097,1.53,-7.288,3,0xffeed9,.18,.164,.68);
      vapor.forEach((e,i)=>{e.s.name='Vapor da chaminé do samovar '+(i+1);});

      const shelves=part('Estante aberta do serviço de chá',-14.32,0,zc,station);
      const shelfWood=[];
      shelfWood.push([MIRA_BEVELED_PANEL(T,.077,2.125,3.200,.017).translate(-.218,1.062,0),0x523527]);
      for(const z of [-1.566,0,1.566]){
        shelfWood.push([MIRA_BEVELED_PANEL(T,.413,2.125,.062,.015).translate(-.035,1.066,z),0x805338]);
      }
      const shelfBoard=MIRA_BEVELED_PANEL(T,.446,.058,3.197,.013);
      shelfBoard.computeBoundingBox();
      const shelfSurface=shelfBoard.boundingBox.max.y;
      for(const h of [.081,.90,1.35,1.8,2.095]){
        shelfWood.push([shelfBoard.clone().translate(-.018,h,0),0xa16e48],
          [MIRA_BEVELED_PANEL(T,.025,.032,3.193,.007).translate(.204,h-.006,0),0xb58255]);
      }
      woodwork(shelves,'Fundos, prateleiras e montantes de cedro',shelfWood);
      const shelfStiffeners=[];
      for(const y of [.90,1.35,1.8])for(const side of [-1,1]){
        const z=side*1.477;
        shelfStiffeners.push([cut([[-.136,0],[.150,0],[-.104,-.154],[-.136,-.157]],.033)
          .translate(-.026,y-.029,z),0x573829]);
      }
      woodwork(shelves,'Mãos francesas das prateleiras',shelfStiffeners);
      for(const y of [.90,1.35,1.8])for(let j=0;j<10;j++){
        glassLists[j%glassCols.length].push([-14.275,y+shelfSurface,z0+.19+j*.302]);
      }
      for(let k=0;k<4;k++)teapot(-14.28,2.095+shelfSurface,z0+.39+k*.80,1.1,k%2?brass:silver,station);
      for(let k=0;k<4;k++){
        const pz=z0+.27+k*.875;
        const bowl=part('Caçoila de cobre suspensa',-14.159,2.129,pz,station);
        attach(bowl,'Caçoila com fundo e borda enrolada',profile([[0,0],[.060,0],[.079,.021],
          [.106,.056],[.116,.090],[.114,.102],[.106,.103],[.102,.094],[.093,.058],
          [.070,.035],[.045,.019],[0,.019]],21),copper);
        const arch=new T.CatmullRomCurve3([[0,.084,-.105],[0,.192,-.111],[0,.245,0],
          [0,.192,.111],[0,.084,.105]].map(v=>new T.Vector3(...v)));
        attach(bowl,'Alça de arame da caçoila',new T.TubeGeometry(arch,19,.004,6),iron);
        attach(bowl,'Gancho de suspensão',new T.TorusGeometry(.021,.004,6,15,PI*1.55),
          brass,0,.246,.007,{ry:PI/2,rz:-PI/7});
      }
      attach(station,'Moldura da placa do chá',MIRA_BEVELED_PANEL(T,.066,.348,2.893,.020),
        cedarDk,-14.451,2.575,zc);
      K.sign('أتاي بالنعناع',1.26,.246,-14.387,2.580,zc-.793,
        {ry:PI/2,neon:true,color:'#e8bb64',size:61,k:1.12,parent:station})
        .name='Inscrição em árabe do balcão';
      K.sign('CHÁ DE MENTA',1.52,.246,-14.386,2.580,zc+.614,
        {ry:PI/2,neon:true,color:'#b3e3a9',size:48,k:1.10,parent:station})
        .name='Inscrição em português do balcão';
      K.plight(-12.0,2.3,-6.2,0xffb070,1.5,7);

      const originY=serviceY,yaw=.4;
      const big=teapot(x,originY,-4.95,2.6,silver,station,yaw);
      big.name='Bule cerimonial do mestre do chá';
      const warmSteam=steam(x+.52,1.40,-5.15,3,0xfff5df,.20,.159,.37);
      warmSteam.forEach((e,i)=>{e.s.name='Vapor do bico do bule '+(i+1);});
      const halo=K.halo(0,.126,0,.25,0x3a8aff,0,big);
      halo.name='Halo azul do bule de missão';halo.visible=false;
      const moulding=big.children.filter(m=>m.isMesh&&m.material===teaSilver);
      const nozzle=new T.Vector3(.213,.194,0);
      const locateSteam=()=>{
        const p=big.localToWorld(nozzle.clone());
        for(const e of warmSteam){e.x=p.x;e.y=p.y;e.z=p.z;}
      };
      [-7.2,-6.3,-5.4].forEach(z=>K.slot(-11.75,z,-12.7,z,'bar'));
      return {big,halo,moulding,locateSteam,originY,yaw};
    })();
    const blueEnamel=K.mat(0x225ed0,{roughness:.26,metalness:.22,emissive:0x1e4aa5,emissiveIntensity:.62});
    const setTea=(blue,e)=>{
      for(const mesh of tea.moulding)mesh.material=blue?blueEnamel:teaSilver;
      tea.halo.visible=blue;
      tea.halo.material.color.set(0x3a8aff).multiplyScalar(.46);
      tea.big.position.y=tea.originY+Math.sin(e*PI)*.35;
      tea.big.rotation.y=tea.yaw+e*2*PI;
      tea.locateSteam();
    };
    let teaVersion=0;
    K.tell('bule',live=>{
      const version=++teaVersion;
      setTea(true,0);
      if(!live)return;
      K.anim(1.0,e=>{if(version===teaVersion)setTea(true,e);});
    },()=>{teaVersion++;setTea(false,0);});
    setTea(false,0);

    // Bancos junto à parede, com estrado, assentos e encostos ajustados às vagas.
    const wallSedari=(name,x,z,length,segments,color,backColor,stripe)=>{
      const g=part(name,x,0,z),frame=[],trim=[];
      const n=segments;
      for(let i=0;i<n+1;i++){
        const z=(i-n/2)*(length-.14)/n;
        for(const x of [-.322,.342])frame.push([profile([[0,0],[.041,0],[.048,.016],
          [.038,.044],[.033,.101],[.043,.146],[.052,.189],[0,.190]],13)
          .translate(x,0,z),0x936544]);
      }
      frame.push([MIRA_BEVELED_PANEL(T,.819,.119,length,.035).translate(0,.204,0),0x785039],
        [MIRA_BEVELED_PANEL(T,.171,.579,length-.03,.021).translate(-.329,.503,0),0x734936],
        [MIRA_BEVELED_PANEL(T,.091,.061,length-.02,.021).translate(.375,.240,0),0x9a6550],
        [MIRA_BEVELED_PANEL(T,.166,.047,length,.009).translate(-.358,.790,0),0x9c6a43]);
      for(let i=0;i<=n*5;i++){
        const z=(i-n*2.5)*(length-.246)/(n*5.0);
        frame.push([cut(polygon(4,.020,0),.005).rotateY(PI/2).translate(.423,.214,z),
          i%2?0xae7756:0xd2a077]);
      }
      terraceJoin(g,'Estrado, friso e pés torneados do sedari',frame,terraceWood);
      const foam=K.mat(color,{roughness:.88,emissive:0x57495e,emissiveIntensity:.28,
        normalMap:sharedWeaveRelief(),normalScale:new T.Vector2(.23,.23)});
      const textile=stripe?K.texMat(stripe,{roughness:.9,emissive:0x695446,emissiveIntensity:.23,
        normalMap:sharedWeaveRelief(),normalScale:new T.Vector2(.24,.24)}):foam;
      const segment=length/n;
      for(let i=0;i<n;i++){
        const z=(i-(n-1)/2)*segment;
        const piece=K.rbox(.782,.255,segment-.043,.052);
        piece.computeBoundingBox();
        const center=.56-piece.boundingBox.max.y;
        attach(g,'Almofadão de assento '+(i+1),piece,textile,.017,center,z);
        const rim=Array.from({length:33},(_,j)=>{
          const a=j*TAU/32,corner=b=>Math.sign(b)*Math.abs(b)**.40;
          return [.017+.411*corner(Math.cos(a)),center-.073,z+(segment*.493)*corner(Math.sin(a))];
        });
        trim.push([terraceCord(rim,.0049,34),0xca9e74]);
      }
      const back=part('Encosto inteiriço do sedari',-.303,.605,0,g);
      back.rotation.z=.062;
      const cloth=K.mat(backColor,{roughness:.92,emissive:0x655042,emissiveIntensity:.25,
        normalMap:sharedWeaveRelief(),normalScale:new T.Vector2(.31,.31)});
      attach(back,'Estofado de encosto com bordas curvas',K.rbox(.199,.365,length-.035,.051),cloth);
      for(const y of [-.145,.152])trim.push([terraceCord([[-.188,.605+y,-length*.481],
        [-.181,.605+y,-length*.246],[-.179,.605+y,0],[-.181,.605+y,length*.246],
        [-.188,.605+y,length*.481]],.006,24),0xbd916e]);
      terraceJoin(g,'Vivos dos assentos e cordões de encosto',trim,seamMat);
      return g;
    };

    // Salão do pátio, com serviço de chá e mesa de ronda.
    {
      rug(-11.2,-1,4.4,3.4,'kilim',{ry:.05,y:0});
      rug(-11.6,-.6,3,2.2,'azilal',{ry:-.12,y:.009});
      rug(-8.8,.9,2.4,1.8,'beni',{ry:.2});
      const stripe=K.canvasTex(192,112,(brush,w,h)=>{
        const bands=['#79394b','#bb8a54','#334e68','#d1ad86'];
        for(let k=0;k<16;k++){
          brush.fillStyle=bands[k%4];brush.fillRect(0,k*h/16,w,h/16);
          brush.fillStyle=k%2?'#9f7357':'#664040';brush.fillRect(0,k*h/16,w,1);
        }
        weave(brush,w,h,6173);
      });
      const bench=wallSedari('Sedari listrado do salão do pátio',-14.06,-1,4.8,6,0x76414f,0x77363d,stripe);
      for(let k=0;k<6;k++){
        const color=pk([0xd9a441,0x1f3a5a,0xf2e6c8,0x2c6e49,0xc8322f]);
        const pillow=stitchedPillow(bench,'Almofada de encosto do salão '+(k+1),
          -.249,.710,(k-2.5)*.8,.465,.397,.121,color);
        pillow.rotation.set(-PI/2+.25,0,PI/2);
      }
      K.col(-14.5,-3.4,-13.65,1.4);
      [-2.8,-1.6,-.4,.8].forEach(z=>K.slot(-13.85,z,-10,z,'sit'));

      const service=lowTable(-11.6,-1,.5,.4);
      service.name='Mesa de chá e tâmaras do salão';
      const turn=R();
      teapot(-11.545,.402,-1.045,1.06,silver,K.root,.28+turn*.36).name='Bule de chá prateado do salão';
      for(const [i,a] of [-2.93,-1.95,-1.03,-.12,.83].entries()){
        const angle=a+(R()-.5)*.095,dist=.315+R()*.051,turn=R()*TAU;
        glassLists[i].push([-11.6+Math.cos(angle)*dist,.402,-1+Math.sin(angle)*dist,turn]);
      }
      const bowl=part('Taça baixa com seis tâmaras',-11.827,.402,-.833);
      const china=K.mat(0xd7c6a4,{roughness:.41,metalness:.14,emissive:0x76614e,emissiveIntensity:.24});
      attach(bowl,'Taça cerâmica com paredes interna e externa',profile([[0,0],[.047,0],
        [.051,.009],[.045,.019],[.072,.029],[.100,.043],[.108,.061],[.109,.069],
        [.103,.071],[.098,.064],[.089,.049],[.065,.034],[.039,.025],[0,.025]],29),china);
      const inlay=[];
      for(let i=0;i<16;i++){
        const a=i*TAU/16;
        inlay.push([cut(polygon(4,.0086,0),.0024).translate(0,.054,.102).rotateY(a),i%2?0x5b7d78:0x6a5368]);
      }
      terraceJoin(bowl,'Filete pintado no exterior da taça',inlay,seamMat);
      for(let i=0;i<6;i++){
        const shade=pk([0x784a3a,0xa17646,0x8f593d]),da=(R()-.5)*.22,turn=(R()-.5)*.46;
        const angle=i*TAU/6+da,x=.060*Math.cos(angle),z=.060*Math.sin(angle);
        const fruit=new T.SphereGeometry(.030,12,8).scale(1.18,.64,.76);
        const p=fruit.attributes.position;
        for(let j=0;j<p.count;j++){
          const t=Math.atan2(p.getZ(j),p.getY(j)),r=1+.041*Math.cos(t*7+p.getX(j)*120);
          p.setXYZ(j,p.getX(j),p.getY(j)*r,p.getZ(j)*r);
        }
        fruit.computeVertexNormals();
        const date=attach(bowl,'Tâmara inteira com pele franzida '+(i+1),fruit,
          K.mat(shade,{roughness:.61,emissive:0x6f4a39,emissiveIntensity:.22}),x,.053,z,{ry:-angle+turn});
        attach(date,'Cicatriz seca da tâmara',new T.SphereGeometry(.0054,8,5).scale(.6,.74,.96),
          cedarDk,.034,0,0);
      }
      for(const [i,[x,z]] of [[-11.6,-2.2],[-10.4,-1.2],[-11.4,.2],[-12.7,-1.9]].entries()){
        const seat=pouf(x,z,{r:.285,h:.415});
        seat.name='Pufe bordado da mesa do chá '+(i+1);
        const color=seat.getObjectByName('Gomos abaulados de couro').material.color.getHex();
        const back=part('Encosto do pufe de chá '+(i+1),x,0,z);
        back.rotation.y=Math.atan2(-11.6-x,-1-z);
        stitchedPillow(back,'Apoio de lombar em couro',0,.484,-.238,.468,.236,.278,color,-.27);
        K.slot(x,z,-11.6,-1,'bean',0,.422);
      }

      const cx=-8.8,cz=.9,g=part('Mesa de ronda do salão',cx,0,cz);
      const felt=K.canvasTex(128,128,(brush,w,h)=>{
        brush.fillStyle='#315742';brush.fillRect(0,0,w,h);weave(brush,w,h,981);
        brush.lineWidth=2;brush.strokeStyle='#ac986a';brush.beginPath();brush.arc(w/2,h/2,w*.465,0,TAU);brush.stroke();
      });
      const desk=K.texMat(felt,{roughness:.93,normalMap:sharedWeaveRelief(),
        normalScale:new T.Vector2(.23,.23),emissive:0x625740,emissiveIntensity:.25});
      attach(g,'Pedestal torneado da mesa de roda',profile([[0,0],[.181,0],[.195,.017],
        [.175,.052],[.126,.080],[.083,.103],[.064,.158],[.072,.245],[.060,.318],[.078,.474],
        [.101,.560],[.198,.599],[.281,.616],[0,.628]],26),
      K.mat(0x97633d,{roughness:.61,emissive:0x734b39,emissiveIntensity:.29}));
      attach(g,'Aro de latão com degraus e tampo embutido',profile([[0,.614],[.347,.614],
        [.419,.621],[.461,.638],[.477,.654],[.475,.681],[.468,.693],
        [.457,.696],[.448,.686],[.443,.678],[0,.678]],40),brassPatina);
      attach(g,'Feltro com orla costurada',new T.CircleGeometry(.446,48).rotateX(-PI/2),desk,0,.682);
      const rim=[];
      for(let i=0;i<32;i++){
        const a=i*TAU/32;
        rim.push([new T.OctahedronGeometry(.007,0).scale(1,.62,1)
          .translate(.469*Math.cos(a),.672,.469*Math.sin(a)),i%2?0xdebc80:0x997855]);
      }
      terraceJoin(g,'Rebites e losangos do aro da mesa de ronda',rim,seamMat);
      K.colR(cx,cz,.38);

      const cards=part('Baralho ilustrado de ronda',0,.684,0,g);
      const cardShapes=MIRA_BEVELED_PANEL(T,.083,.0034,.124,.003);
      const cartMat=K.mat(0xf0dabc,{roughness:.78,emissive:0x716051,emissiveIntensity:.21});
      const suits=['Ouros','Copas','Espadas','Paus'];
      const icons=(brush,s)=> {
        if(s===0){
          brush.fillStyle='#d9a54d';brush.strokeStyle='#6e452c';brush.lineWidth=1.5;
          brush.beginPath();brush.arc(0,0,10,0,TAU);brush.fill();brush.stroke();
          brush.beginPath();brush.arc(0,0,6,0,TAU);brush.stroke();
        }else if(s===1){
          brush.fillStyle='#a64543';brush.beginPath();brush.moveTo(-10,-7);brush.quadraticCurveTo(-7,2,-3,3);
          brush.lineTo(-2,9);brush.lineTo(-7,10);brush.lineTo(-7,12);brush.lineTo(7,12);
          brush.lineTo(7,10);brush.lineTo(2,9);brush.lineTo(3,3);brush.quadraticCurveTo(7,2,10,-7);
          brush.closePath();brush.fill();
        }else if(s===2){
          brush.fillStyle='#467079';brush.beginPath();brush.moveTo(0,-14);brush.quadraticCurveTo(6,-5,2,6);
          brush.lineTo(6,6);brush.lineTo(6,8);brush.lineTo(2,8);brush.lineTo(1,13);
          brush.lineTo(-1,13);brush.lineTo(-2,8);brush.lineTo(-6,8);brush.lineTo(-6,6);
          brush.lineTo(-2,6);brush.quadraticCurveTo(-6,-5,0,-14);brush.fill();
        }else{
          brush.fillStyle='#61784f';brush.beginPath();brush.moveTo(-5,-13);brush.lineTo(4,-10);
          brush.lineTo(6,-3);brush.lineTo(2,5);brush.lineTo(.6,12);brush.lineTo(-3,11);
          brush.lineTo(-2,2);brush.lineTo(-5,-3);brush.closePath();brush.fill();
        }
      };
      const layouts=[[3,0,-.195,.042,.46],[2,1,-.042,-.119,-.26],[5,2,.116,.023,.68],
        [4,3,-.065,.111,-.43],[1,0,.017,.007,.32],[0,0,.215,-.106,-.27],[0,0,-.170,-.144,.62]];
      const atlas=K.canvasTex(1024,256,(brush,w,h)=>{
        const cell=w/8;
        for(let i=0;i<8;i++){
          const [value,suit]=layouts[Math.min(i,6)];
          brush.save();brush.translate(i*cell,0);
          brush.fillStyle='#ead7b8';brush.fillRect(0,0,cell,h);
          brush.strokeStyle=value?'#6e5245':'#79504e';brush.lineWidth=2.2;
          brush.strokeRect(4,8,cell-8,h-16);
          if(value){
            brush.fillStyle='#67473c';brush.font='bold 17px serif';brush.fillText(value,8,26);
            brush.fillText(value,cell-23,h-14);
            for(let j=0;j<value;j++){
              brush.save();brush.translate(cell/2,(j+1)*h/(value+1));brush.scale(1.34,1.41);
              icons(brush,suit);brush.restore();
            }
          }else{
            brush.fillStyle='#7e4c55';brush.fillRect(8,15,cell-16,h-30);
            brush.strokeStyle='#d5ad82';brush.lineWidth=1.3;
            for(let y=20;y<h-19;y+=18){
              brush.beginPath();brush.moveTo(11,y);brush.lineTo(cell/2,y+9);brush.lineTo(cell-11,y);
              brush.lineTo(cell/2,y-9);brush.closePath();brush.stroke();
            }
          }
          brush.restore();
        }
      });
      const print=K.texMat(atlas,{roughness:.71,emissive:0x635649,emissiveIntensity:.30,
        polygonOffset:true,polygonOffsetFactor:-1,polygonOffsetUnits:-1});
      const cardArt=i=>{
        const face=new T.PlaneGeometry(.079,.120).rotateX(-PI/2);
        const uv=face.attributes.uv;
        for(let j=0;j<uv.count;j++)uv.setX(j,(i+.022+uv.getX(j)*.956)/8);
        return face;
      };
      for(const [i,[value,suit,x,z,angle]] of layouts.entries()){
        const leaf=part(value?value+' de '+suits[suit]:'Carta virada '+(i-4),x,.002,z,cards);
        leaf.rotation.y=angle;
        attach(leaf,'Corpo ligeiramente chanfrado da carta',cardShapes,cartMat);
        attach(leaf,'Impressão do naipe ou do verso',cardArt(i),print,0,.0025);
      }
      const deck=part('Monte de compra com bordas de papel',.163,0,.191,cards);
      deck.rotation.y=.31;
      for(let i=0;i<11;i++)attach(deck,'Borda de papel do monte '+(i+1),cardShapes,
        i%2?cartMat:K.mat(0xc7b08d,{roughness:.77}),Math.sin(i*.75)*.0015,.0035+i*.0027,0);
      attach(deck,'Verso impresso no topo do monte',cardArt(7),print,0,.0332);

      for(let i=0;i<4;i++){
        const a=i*PI/2+.3,x=cx+Math.cos(a)*.85,z=cz+Math.sin(a)*.85;
        const seat=part('Banco de ronda com assento de veludo '+(i+1),x,0,z);
        const legs=[];
        for(let j=0;j<3;j++){
          const a=j*TAU/3+.25,x=.125*Math.cos(a),z=.125*Math.sin(a);
          legs.push([profile([[0,0],[.034,0],[.040,.015],[.033,.029],[.026,.068],
            [.035,.117],[.027,.176],[.035,.452],[.035,.485],[0,.485]],13).translate(x,0,z),0x8d6144]);
        }
        legs.push([new T.TorusGeometry(.132,.016,5,21).rotateX(-PI/2).translate(0,.151,0),0x694637]);
        terraceJoin(seat,'Três pés torneados e aro do banco',legs,terraceWood);
        attach(seat,'Assento bordô com borda costurada',profile([[0,.469],[.179,.469],
          [.198,.486],[.195,.521],[.189,.545],[.166,.560],[0,.560]],25),
        K.mat(0x944550,{roughness:.86,emissive:0x6f3e48,emissiveIntensity:.33}));
        attach(seat,'Cordão dourado em volta do assento',new T.TorusGeometry(.192,.0046,5,26)
          .rotateX(-PI/2),brassPatina,0,.524);
        K.slot(x,z,cx,cz,'cards');
      }
      lantern(-9.6,0,-2.9,1.6,{k:2.3,hk:.7});projPool(-9.6,-2.9,2.2,0xffa850,.55);K.colR(-9.6,-2.9,.3);
      candles(-12.9,.9,3,0,.1);candles(-10.2,1.6,2,0,.1);
      K.plight(-11,2.2,-.6,0xffb070,1.3,7);
      K.plant(-13.9,-3.9,'palm',{s:1.1,pot:K.mat(0x1f6a4a,{roughness:.35})});
      K.plant(-13.9,1.9,'fern',{pot:K.mat(0x1f4f8a,{roughness:.35})});
      [[-9,-1.4],[-7.9,-.6],[-7.6,2.6]].forEach(([x,z])=>K.slot(x,z,x+.6,z+.4,'talk'));
    }

    // Mobiliário e instrumentos da área dos músicos.
    {
      rug(-12,7.7,4.6,3.6,'kilim',{ry:PI/2+.05});
      const bench=wallSedari('Sedari índigo da área dos músicos',-14.055,7.8,3.23,3,0x32516c,0x9d693c);
      for(const z of [6.8,7.8,8.8])K.slot(-13.9,z,-10,z,'sit');
      K.col(-14.5,6.2,-13.65,9.4);
      const brocade=K.vcol({roughness:.87,emissive:0x655142,emissiveIntensity:.31});
      const braid=[];
      for(let i=0;i<31;i++){
        const z=(i-15)*.097,a=z*15;
        braid.push([cut(flowerStar(.023),.004).rotateY(PI/2)
          .rotateX(a*.039).translate(-.119,.695,z),i%2?0xd9b376:0xcea16a]);
      }
      terraceJoin(bench,'Trinta e uma estrelas bordadas no encosto',braid,brocade);

      const playerWall=part('Suportes dos instrumentos em cedro',-14.49,.034,7.07);
      attach(playerWall,'Travessa da parede com encaixes entalhados',
        MIRA_BEVELED_PANEL(T,.092,.106,1.542,.023),cedar,0,1.227,0);
      const metalFinish=K.vcol({metalness:.64,roughness:.49,emissive:0x665052,emissiveIntensity:.29});
      const hardIron=K.mat(0x696267,{metalness:.64,roughness:.49,emissive:0x55474a,emissiveIntensity:.28});
      const woodFinish=K.mat(0x9c6744,{metalness:.05,roughness:.50,emissive:0x73543f,emissiveIntensity:.30});
      const skinFinish=K.mat(0xc9ac83,{roughness:.78,emissive:0x75604a,emissiveIntensity:.29,
        normalMap:sharedWeaveRelief(),normalScale:new T.Vector2(.13,.13)});
      function qraqeb(parent,index,z){
        const cradle=part('Qraqeb articulado de ferro '+(index+1),.103,1.015,z,parent);
        cradle.rotation.set((index-1)*.18,PI/2,(1-index)*.24);
        // Cada folha tem duas conchas estampadas, ligadas por uma cintura.
        for(const side of [-1,1]){
          const hinged=part('Folha dupla do qraqeb',0,0,side*.009,cradle);
          hinged.rotation.x=side*(.12+.053*index);
          const metal=[];
          for(const y of [-.065,.065]){
            const cup=profile([[0,-.018],[.022,-.017],[.043,-.013],[.053,-.002],
              [.056,.002],[.052,.007],[.046,.005],[.039,-.003],[.021,-.009],[0,-.010]],23)
              .rotateX(side*PI/2).scale(1,1.14,1).translate(0,y,0);
            metal.push([cup,side===1?0x625a58:0x554d51]);
            const edge=new T.TorusGeometry(.052,.0029,5,25).scale(1,1.14,1).translate(0,y,side*.003);
            metal.push([edge,0x938178]);
          }
          metal.push([MIRA_BEVELED_PANEL(T,.042,.065,.011,.013),0x6f6265]);
          terraceJoin(hinged,'Conchas côncavas e cintura do qraqeb',metal,metalFinish);
          const loop=terraceCord([[-.013,.002,side*.009],[-.018,.006,side*.035],
            [0,.002,side*.043],[.018,-.002,side*.035],[.013,-.002,side*.009]],.0041,12,6);
          attach(hinged,'Laço de couro para os dedos',loop,K.mat(0x8a674d,{roughness:.80}));
        }
        attach(cradle,'Cinta que articula as duas folhas',terraceCord([
          [-.009,.112,-.008],[-.010,.138,0],[.009,.137,.011],[.009,.112,.008]],.0034,10,6),
          cedar);
        attach(parent,'Gancho de ferro do qraqeb',terraceCord([[.030,1.222,z],
          [.078,1.213,z],[.118,1.172,z],[.119,1.145,z]],.006,10,5),hardIron);
        return cradle;
      }
      for(const [i,z] of [-.471,.029,.529].entries())qraqeb(playerWall,i,z);

      const guembri=part('Guembri de três cordas sobre suporte',-13.42,0,9.50);
      guembri.rotation.y=PI*.64;
      const stand=[];
      for(const s of [-1,1]){
        stand.push([MIRA_BEVELED_PANEL(T,.061,.048,.312,.012).translate(s*.145,.025,.015),0x73523c]);
        stand.push([terraceCord([[s*.146,.042,-.094],[s*.136,.197,-.095],
          [s*.115,.541,-.142]],.027,10,7),0x9e7552]);
        stand.push([terraceCord([[s*.141,.048,.118],[s*.137,.083,.118],
          [s*.105,.107,.112],[s*.092,.107,.084]],.014,9,6),0xa6825b]);
      }
      stand.push([MIRA_BEVELED_PANEL(T,.285,.060,.055,.012).translate(0,.455,-.143),0x76523a]);
      terraceJoin(guembri,'Suporte inclinado com duas sapatas',stand,terraceWood);
      const lute=part('Instrumento guembri com tampo de pele',0,.103,.029,guembri);
      lute.rotation.set(-.265,-.213,.061);
      const outer=[[-.103,.014],[-.112,.092],[-.115,.264],[-.110,.405],[-.091,.463],
        [-.054,.485],[.063,.480],[.099,.452],[.108,.388],[.114,.145],[.102,.036],
        [.075,0],[-.066,0]];
      const hull=shapeOf(outer);
      const inset=outer.map(([x,y])=>new T.Vector2(x*.795,.028+y*.876));
      hull.holes.push(new T.Path(inset));
      attach(lute,'Caixa escavada de madeira com dorso arredondado',
        new T.ExtrudeGeometry(hull,{depth:.128,bevelEnabled:true,bevelThickness:.022,
          bevelSize:.009,bevelSegments:2,curveSegments:2}).translate(0,0,-.149),woodFinish);
      attach(lute,'Fundo escavado da cavidade do guembri',
        new T.ShapeGeometry(shapeOf(outer)),K.mat(0x654730,{roughness:.78,side:T.DoubleSide}),0,0,-.147);
      const rimSkin=shapeOf(outer.map(([x,y])=>[x*.97,.015+y*.96]));
      rimSkin.holes.push(new T.Path(translate([[-.026,-.036],[.026,-.036],[.029,.022],
        [.015,.035],[-.018,.035],[-.027,.019]],0,.108).map(p=>new T.Vector2(...p))));
      attach(lute,'Pele esticada sobre a caixa',new T.ExtrudeGeometry(rimSkin,
        {depth:.008,bevelEnabled:false,curveSegments:2}).translate(0,0,.010),skinFinish);
      const woodwork=[],metalwork=[],stitch=[];
      for(const side of [-1,1])for(let i=0;i<14;i++){
        const y=.045+i*.028,x=side*(.098+.010*Math.sin(i*PI/14));
        metalwork.push([new T.SphereGeometry(.0047,7,5).scale(1,.86,.47)
          .translate(x,y,.020),i%3?0xc4a06c:0xd7ba7b]);
      }
      woodwork.push([profile([[0,0],[.032,0],[.031,.073],[.026,.166],[.023,.643],
        [.027,.785],[.020,.818],[0,.825]],19).translate(0,.393,-.005),0x8f6040],
        [MIRA_BEVELED_PANEL(T,.112,.026,.027,.008).translate(0,.280,.026),0x895d40],
        [MIRA_BEVELED_PANEL(T,.058,.067,.032,.008).translate(0,.103,-.001),0x795942]);
      for(const [i,y] of [1.152,1.082,.907].entries()){
        const x=(i-1)*.008;
        const knot=new T.TorusGeometry(.026,.0046,6,17).rotateX(-PI/2).translate(0,y,-.004);
        stitch.push([knot,i%2?0x955946:0xaf845c]);
        stitch.push([terraceCord([[.018,y,.011],[.029,y+.011,.023],[.018,y+.025,.018]],.0025,8,5),0xd6b888]);
        const line=[[x,.096,.011],[x,.277,.047],[x*.89,y,.028]];
        attach(lute,'Corda de tripa do guembri '+(i+1),terraceCord(line,.00175,19,5),
          K.mat(i%2?0xcab295:0xd9c3a1,{roughness:.8,emissive:0x806544,emissiveIntensity:.28}));
      }
      terraceJoin(lute,'Braço sem trastes, cavalete e ancoragem das cordas',woodwork,terraceWood);
      terraceJoin(lute,'Pregos arredondados na pele',metalwork,tableMetal);
      terraceJoin(lute,'Três amarras de couro de afinação',stitch,seamMat);

      const drum=part('Tambor tbal com pele e cordas tensionadas',-12.62,0,9.26);
      drum.rotation.y=.38;
      attach(drum,'Casco curvo de aduelas',profile([[0,.008],[.171,.008],[.192,.036],
        [.217,.083],[.238,.168],[.253,.312],[.249,.407],[.243,.500],[.230,.501],
        [.219,.420],[.223,.294],[.221,.167],[.199,.087],[.163,.040],[0,.039]],31),woodFinish);
      attach(drum,'Membrana arredondada do tbal',
        profile([[0,.510],[.171,.509],[.219,.506],[.242,.503],[.251,.499],
          [.258,.492],[.258,.476],[.248,.475]].reverse(),33),skinFinish);
      const rope=[],hoops=[];
      for(const [r,y] of [[.201,.080],[.251,.466],[.253,.488]]){
        hoops.push([new T.TorusGeometry(r,.010,7,36).rotateX(-PI/2).translate(0,y,0),
          y>.4?0xb38f62:0x7f5946]);
      }
      for(let i=0;i<14;i++){
        const a=i*TAU/14,b=a+TAU/28;
        const point=(r,y,angle)=>[r*Math.cos(angle),y,r*Math.sin(angle)];
        const foot=point(.201,.082,b);
        const crown=point(.255,.468,a),next=point(.255,.468,a+TAU/14);
        rope.push([terraceCord([crown,point(.257,.323,a+.068),foot,
          point(.257,.323,b+.122),next],.0047,13,5),i%2?0xbdaa83:0xcdb38a]);
        rope.push([new T.TorusGeometry(.012,.0033,5,12).rotateY(-a).translate(...crown),0xba9d72]);
      }
      terraceJoin(drum,'Aros de aperto do casco',hoops,terraceWood);
      terraceJoin(drum,'Catorze amarras em V e seus olhais',rope,seamMat);
      const beaters=part('Par de baquetas apoiadas na pele',0,.521,0,drum);
      for(const [z,a] of [[.078,.29],[-.068,-.41]]){
        const rod=terraceCord([[-.20,.003,z],[-.101,.004,z+.009],
          [.046,.005,z+.015],[.188,.007,z+.044]],.0103,13,6).rotateY(a);
        attach(beaters,'Baqueta curva com ponta polida',rod,woodFinish);
      }

      const rack=part('Prateleira de cedro para os gorros',-13.31,0,9.73);
      const table=[];
      for(const x of [-.352,.352])for(const z of [-.110,.104]){
        table.push([profile([[0,0],[.036,0],[.037,.022],[.026,.054],
          [.025,.165],[.032,.490],[.042,.545],[0,.545]],13).translate(x,0,z),0x9b6d4c]);
      }
      table.push([MIRA_BEVELED_PANEL(T,.869,.069,.343,.021).translate(0,.523,0),0x896044],
        [MIRA_BEVELED_PANEL(T,.744,.035,.221,.011).translate(0,.169,0),0x654631]);
      terraceJoin(rack,'Tampo pequeno, pés e prateleira dos gorros',table,terraceWood);
      const knotMat=K.mat(0x866349,{roughness:.8,emissive:0x765242,emissiveIntensity:.3});
      for(const [i,x] of [-.235,.228].entries()){
        const cap=part('Gorro bordado com búzios '+(i+1),x,.566,0,rack);
        cap.rotation.y=i*.69-.24;
        const capSkin=profile([[.125,0],[.144,.002],[.149,.014],[.143,.055],[.132,.106],
          [.111,.152],[.086,.173],[.050,.189],[0,.196],[0,.181],
          [.052,.170],[.086,.152],[.102,.131],[.122,.101],[.127,.040],[.125,0]],29)
          .scale(1,1,.85);
        attach(cap,'Copa de lã com interior oco',capSkin,K.mat(i?0x992f45:0xbb4757,
          {roughness:.87,emissive:0x764651,emissiveIntensity:.35,
            normalMap:sharedWeaveRelief(),normalScale:new T.Vector2(.31,.31)}));
        const border=[],shells=[];
        for(const y of [.013,.048,.115]){
          const r=y>.1?.128:.142;
          border.push([new T.TorusGeometry(r,.0042,6,35).rotateX(-PI/2).scale(1,1,.85)
            .translate(0,y,0),y>.1?0xad7952:0xd9b478]);
        }
        for(let j=0;j<13;j++){
          const a=j*TAU/13,r=.145,px=Math.sin(a)*r,pz=Math.cos(a)*r*.85;
          const bead=new T.SphereGeometry(.012,9,6,0,TAU,0,PI)
            .scale(.73,1.39,.52).rotateZ(.36).rotateY(a).translate(px,.076,pz);
          shells.push([bead,j%3?0xe6d5aa:0xbfa98b]);
          const slot=terraceCord([[px+.002*Math.cos(a),.067,pz+.005*Math.cos(a)],
            [px+.002*Math.sin(a),.079,pz+.005*Math.cos(a)],
            [px-.002*Math.cos(a),.085,pz+.004*Math.cos(a)]],.0019,5,4);
          shells.push([slot,0x7d604d]);
        }
        terraceJoin(cap,'Três filetes bordados da touca',border,brocade);
        terraceJoin(cap,'Treze conchas com sulco central',shells,brocade);
        const cord=terraceCord([[0,.194,0],[.004,.226,.002],[.026,.213,.028],
          [.044,.185,.055]],.0073,9,6);
        attach(cap,'Cordão preso no alto da touca',cord,knotMat);
      }
      lantern(-11.2,0,9.3,1.3,{k:2.2});projPool(-11.2,9,1.6,0xffa850,.5);K.colR(-11.2,9.3,.25);
      candles(-10.4,6,3,0,.1);
      K.plight(-11.6,2.3,7.8,0xffa860,1.3,7);
      [[-10.4,6.8],[-10,7.9],[-10.3,9]].forEach(([x,z])=>K.slot(x,z,-13,7.8,'view'));
    }

    // Pista de dança, com duas alturas de tecido e quatro lampiões em suportes baixos.
    {
      const dance=part('Pista de dança entre quatro lampiões',1,0,7.4);
      const main=rug(0,0,6.6,3.2,'boucherouite',{parent:dance,y:0});
      const wool=rug(0,0,3.2,2.2,'beni',{parent:dance,ry:.08,y:.022});
      main.parent.name='Boucherouite de tiras de retalho';
      wool.parent.name='Tapete de lã com losangos e pelo curto';
      const fibreFinish=K.mat(0xffffff,{roughness:1,side:T.DoubleSide,emissive:0x836455,emissiveIntensity:.26});
      const fibre=new T.BufferGeometry();
      fibre.setAttribute('position',new T.Float32BufferAttribute([
        -.010,0,0,-.004,.013,.003,.007,0,.004,.007,0,.004,-.004,.013,.003,.006,.012,.008,
        -.002,0,.009,0,.018,.000,.004,0,-.008,.004,0,-.008,0,.018,.000,.005,.014,-.005,
        -.007,0,-.005,.002,.012,.003,.010,0,.009,.010,0,.009,.002,.012,.003,.011,.011,.009,
      ],3));
      fibre.computeVertexNormals();
      const rf=K.rng(5173),colour=new T.Color();
      const tuft=(surface,w,d,cols,rows,base,clip,name)=>{
        const map=surface.material.map.image;
        const data=map.getContext('2d').getImageData(0,0,map.width,map.height).data;
        const tuftAt=[],pigments=[];
        for(let row=0;row<rows;row++)for(let col=0;col<cols;col++){
          const u=(col+.19+rf()*.61)/cols,v=(row+.19+rf()*.61)/rows;
          const x=(u-.5)*(w-.055),z=(v-.5)*(d-.042);
          if(clip(x,z))continue;
          const index=4*(Math.floor((z/d+.5)*map.height)*map.width+Math.floor((x/w+.5)*map.width));
          tuftAt.push([x,.0028,z,rf()*TAU,[.67+rf()*.87,base*(.59+rf()*.61),.72+rf()*.46]]);
          pigments.push([data[index],data[index+1],data[index+2],.83+rf()*.30]);
        }
        const fibers=K.inst(fibre,fibreFinish,tuftAt,{parent:surface.parent,cast:false});
        fibers.name=name;
        pigments.forEach(([r,g,b,shade],i)=>fibers.setColorAt(i,colour
          .setRGB(r/255,g/255,b/255).convertSRGBToLinear().multiplyScalar(shade)));
      };
      const sn=Math.sin(.08),cs=Math.cos(.08);
      tuft(main,6.6,3.2,35,19,.81,(x,z)=>Math.abs(cs*x-sn*z)<1.618&&Math.abs(sn*x+cs*z)<1.17,
        'Tufos de retalho tingidos conforme a trama');
      tuft(wool,3.2,2.2,23,17,1.15,()=>false,'Tufos de lã com três filamentos');
      for(let i=0;i<5;i++)for(let j=0;j<3;j++){
        const x=-1.4+i*1.2,z=6.3+j*1.05;
        if(Math.hypot(x-1.0,z-7.3)<.9)continue;
        K.slot(x,z,1.0,7.4,'dance');
      }
      const feetMat=K.vcol({roughness:.57,metalness:.53,emissive:0x6b4e33,emissiveIntensity:.25});
      const feet=[];
      feet.push([profile([[0,.015],[.147,.015],[.158,.031],[.154,.048],[.107,.055],
        [.099,.071],[.092,.116],[.106,.137],[.127,.150],[.124,.163],[0,.163]],20),0x977250]);
      for(let j=0;j<3;j++){
        const a=j*TAU/3;
        const strut=terraceCord([[0,.112,.089],[0,.078,.144],[0,.038,.162],[0,.020,.191]],.0135,7,5);
        feet.push([strut.rotateY(a),0xc1925a]);
        feet.push([new T.SphereGeometry(.0215,8,6).scale(.94,.55,1.20).translate(0,.012,.194).rotateY(a),0x765638]);
        feet.push([new T.SphereGeometry(.0115,7,5).translate(0,.148,.112).rotateY(a),0xb58e5c]);
      }
      const standGeo=K.juntar(feet);
      for(const [i,[x,z]] of [[-2.8,6.0],[4.8,6.0],[-2.8,9.2],[4.8,9.2]].entries()){
        const post=part('Lampião de chão da dança '+(i+1),x-1,0,z-7.4,dance);
        attach(post,'Pedestal torneado com três pés rebitados',standGeo,feetMat);
        const light=lantern(0,.161,0,1.25,{parent:post,k:2.3,hk:.6});
        const glow=projPool(x,z,1.8,0xffa850,.5);
        glow.name='Luz recortada do lampião '+(i+1);
        glow.rotation.y=light.pivot.rotation.y;
        K.colR(x,z,.22);
      }
      K.plight(1.0,3.0,6.8,0xffb878,1.5,9);
      [[-3.6,7.6],[5.6,7.6],[1.0,5.3]].forEach(([x,z])=>K.slot(x,z,1.0,7.4,'view'));
    }

    // Jantar no pátio. A tampa da missão fica apoiada ao lado do prato.
    {
      const bowlColor=K.mat(0xdac5a2,{roughness:.45,emissive:0x8f7254,emissiveIntensity:.18});
      const cinnamon=K.vcol({roughness:.80,emissive:0x75503e,emissiveIntensity:.25});
      const dish=(name,x,y,z,r,filled)=>{
        const g=part(name,x,y,z);
        attach(g,'Pires de cerâmica com bordo virado',profile([[0,0],[r*.53,0],
          [r*.73,.008],[r*.92,.017],[r,.028],[r*.975,.033],
          [r*.889,.029],[r*.770,.020],[r*.61,.015],[0,.015]],25),bowlColor);
        const snacks=[];
        for(let i=0;i<3;i++){
          const a=i*PI*2/3;
          const bit=new T.SphereGeometry(r*.32,14,7).scale(1,.24,.76).rotateY(a+.37)
            .translate(Math.cos(a)*r*.34,.024,Math.sin(a)*r*.34);
          snacks.push([bit,filled?0xc88c50:0xa6723a]);
          const toast=new T.SphereGeometry(r*.074,7,5).scale(1,.42,.73)
            .translate(Math.cos(a)*r*.39,.029,Math.sin(a)*r*.34);
          snacks.push([toast,filled?0xaf703e:0xac8059]);
        }
        K.merge(snacks,cinnamon,{parent:g,cast:false}).name='Três porções de pão tostado';
        return g;
      };
      rug(9.3,-4.0,5.0,5.4,'kilim',{ry:.04});
      rug(8.6,-5.7,2.6,2.0,'azilal',{ry:.3});
      rug(9.8,-2.0,2.6,2.0,'beni',{ry:-.2});
      const tableHeight=.422;
      const table1=lowTable(8.6,-5.8,.55,.42);
      table1.name='Mesa do tajine azul';
      const taj=tajine(8.6,tableHeight,-5.8,2.1,0x306d99,true);
      taj.g.updateWorldMatrix(true,false);
      for(const [i,angle] of [1.21,1.96,2.70,3.44].entries()){
        const a=angle+(R()-.5)*.08,r=.449+R()*.012,spin=R()*2*PI;
        const p=taj.g.localToWorld(new T.Vector3(Math.cos(a)*r,0,Math.sin(a)*r));
        glassLists[i].push([p.x,tableHeight,p.z,spin]);
      }
      dish('Pires de pão do tajine azul',8.52,tableHeight,-6.244,.059,false);
      for(const [px,pz] of [[7.45,-5.9],[9.75,-5.9],[8.6,-6.95]]){
        pouf(px,pz);K.slot(px,pz,8.6,-5.8,'bean');
      }
      const table2=lowTable(9.8,-2.0,.55,.42);
      table2.name='Mesa dos dois tajines';
      tajine(9.566,tableHeight,-2.139,1.7,0xb5603a);
      tajine(10.0,tableHeight,-1.783,1.3,0x1d6a4a);
      for(const [i,[px,pz]] of [[0,-.437],[-.36,.245],[-.14,.414],[.26,-.31],[.414,-.10]].entries()){
        dish('Pires de pão '+(i+1)+' da mesa dupla',9.8+px,tableHeight,-2+pz,.061,true);
      }
      for(const [px,pz] of [[8.6,-2.0],[11.0,-2.0],[9.8,-.8],[9.8,-3.2]]){
        pouf(px,pz);K.slot(px,pz,9.8,-2.0,'bean');
      }
      K.plight(9.2,2.4,-4.0,0xffb070,1.5,8);
      lantern(11.6,0,-4.6,1.4,{k:2.3,hk:.6});
      projPool(11.6,-4.6,1.9,0xffa850,.5);K.colR(11.6,-4.6,.25);
      candles(7,-3.6,3,0,.1);candles(11.4,-.4,2,0,.1);

      const restX=.432,restZ=.011;
      const stand=part('Suporte de cedro da tampa do tajine',restX+.065,0,restZ,taj.g);
      const foot=MIRA_BEVELED_PANEL(T,.140,.031,.292,.010);
      foot.computeBoundingBox();
      const footPosition=-foot.boundingBox.min.y;
      const standY=footPosition+foot.boundingBox.max.y;
      attach(stand,'Berço de cedro sob a tampa',foot,cedar,0,footPosition);
      for(const edge of [-1,1])attach(stand,'Guia de latão do berço',
        MIRA_BEVELED_PANEL(T,.024,.029,.253,.009),brass,edge*.052,standY+.008);
      const finalY=taj.restingY()+standY;

      const mapGroup=part('Mapa dobrado dentro do tajine',0,.130,-.018,taj.g);
      mapGroup.rotation.y=.29;
      const paperTex=K.canvasTex(512,300,(g,w,h)=>{
        const wash=g.createLinearGradient(0,h,w,0);
        wash.addColorStop(0,'#ddac59');wash.addColorStop(.39,'#f1d692');wash.addColorStop(1,'#f8e2ab');
        g.fillStyle=wash;g.fillRect(0,0,w,h);
        const q=K.rng(1540);
        for(let k=0;k<750;k++){
          g.fillStyle=q()<.6?'rgba(118,65,37,.08)':'rgba(255,245,204,.19)';
          g.fillRect(q()*w,q()*h,1+q()*4,1+q()*6);
        }
        g.strokeStyle='#89543c';g.lineWidth=5;g.strokeRect(17,16,w-34,h-32);
        g.strokeStyle='#a45c38';g.lineWidth=2;g.strokeRect(25,23,w-50,h-46);
        g.strokeStyle='#b28956';g.lineWidth=1.5;
        for(let k=1;k<7;k++){const x=k*w/7;g.beginPath();g.moveTo(x,30);g.lineTo(x,h-30);g.stroke();}
        for(let k=1;k<5;k++){const y=k*h/5;g.beginPath();g.moveTo(34,y);g.lineTo(w-34,y);g.stroke();}
        g.fillStyle='#7f6951';
        for(const [x,y] of [[80,67],[186,57],[313,73],[387,142],[111,188],[220,189],[328,202]]){
          g.fillRect(x,y,28,12);g.fillRect(x+5,y-12,15,12);
        }
        g.lineWidth=7;g.strokeStyle='#94442f';g.lineCap='round';g.setLineDash([13,10]);
        g.beginPath();g.moveTo(98,191);g.bezierCurveTo(189,272,167,133,247,143);
        g.bezierCurveTo(304,141,287,101,338,105);g.lineTo(392,122);g.stroke();
        g.setLineDash([]);g.strokeStyle='#924132';g.lineWidth=9;
        g.beginPath();g.moveTo(379,107);g.lineTo(410,138);g.moveTo(410,107);g.lineTo(379,138);g.stroke();
        g.save();g.translate(104,110);g.fillStyle='#403d4a';
        for(let i=0;i<8;i++){g.rotate(PI/4);g.beginPath();g.moveTo(-4,0);g.lineTo(0,i%2?-20:-30);
          g.lineTo(4,0);g.fill();}
        g.restore();
      });
      const parchment=new T.PlaneGeometry(.432,.259,24,14).rotateX(-PI/2);
      const paper=parchment.attributes.position;
      for(let i=0;i<paper.count;i++){
        const x=paper.getX(i),z=paper.getZ(i);
        const curl=.017*Math.abs(x/.216)**9+.008*Math.cos(z*25+x*26)**2;
        paper.setY(i,.008+curl-.009*z/.1295);
      }
      parchment.computeVertexNormals();
      attach(mapGroup,'Pergaminho ondulado com mapa impresso',parchment,K.texMat(paperTex,
        {roughness:.85,emissive:0xe0bc73,emissiveIntensity:.48,side:T.DoubleSide}));
      for(const sign of [-1,1]){
        const curl=new T.CatmullRomCurve3(Array.from({length:13},(_,i)=>{
          const z=-.1295+i*.259/12;
          return new T.Vector3(sign*.215,.025+.007*Math.cos(z*28)-z*.060,z);
        }));
        attach(mapGroup,'Borda enrolada do pergaminho',new T.TubeGeometry(curl,13,.009,9),
          K.mat(0xdaa768,{roughness:.70,emissive:0xbc8b59,emissiveIntensity:.41}));
      }
      const gleam=K.halo(-.02,.24,.004,.23,0xffebbd,.58,taj.g);
      gleam.name='Halo da pista no tajine';
      let dinnerVersion=0;
      const setDinner=e=>{
        const glide=Math.max(0,(e-.17)/.83);
        taj.lid.position.set(restX*glide,taj.seated+(finalY-taj.seated)*glide+
          .34*Math.sin(e*PI),restZ*glide);
        taj.lid.rotation.z=taj.tilt*glide;
        const reveal=e>.30;
        mapGroup.visible=reveal;gleam.visible=reveal;
        for(const steamPuff of taj.st){
          steamPuff.off=reveal;
          steamPuff.op=.18*(1-Math.min(1,e/.3));
        }
      };
      K.tell('mapa',live=>{
        const version=++dinnerVersion;
        if(!live){setDinner(1);return;}
        K.anim(1.22,e=>{if(version===dinnerVersion)setDinner(e);});
      },()=>{dinnerVersion++;setDinner(0);});
      setDinner(0);
    }

    // Varal com travessa de cedro, suportes articulados e três tapetes de tramas diferentes.
    const rack=(()=>{
      const x=13.95,center=1.1;
      const frame=part('Varal de cedro dos três tapetes',x,0,center);
      const wood=K.vcol({roughness:.63,emissive:0x92603e,emissiveIntensity:.31});
      const rail=[
        [MIRA_BEVELED_PANEL(T,.093,.09,4.244,.022).translate(0,2.452,0),0xa6774c],
        [MIRA_BEVELED_PANEL(T,.073,.036,4.231,.011).translate(0,2.494,0),0x805333]
      ];
      for(const s of [-1,1]){
        const dz=s*2.047;
        rail.push([MIRA_BEVELED_PANEL(T,.255,.085,.324,.029).translate(0,.044,dz),0x75492f],
          [MIRA_BEVELED_PANEL(T,.148,.147,.158,.024).translate(0,.153,dz),0x8c5a38],
          [MIRA_BEVELED_PANEL(T,.123,2.03,.133,.018).translate(0,1.251,dz),0x956444],
          [MIRA_BEVELED_PANEL(T,.165,.093,.165,.029).translate(0,2.329,dz),0xaa7548],
          [MIRA_BEVELED_PANEL(T,.181,.069,.181,.023).translate(0,2.51,dz),0x996745]);
        for(const pair of [-1,1]){
          const diagonal=new T.BoxGeometry(.060,.359,.058).rotateX(pair*.52)
            .translate(0,2.312,dz+pair*.124);
          rail.push([diagonal,0x92694a]);
        }
        attach(frame,'Ponteira torneada de latão',profile([[0,0],[.056,0],[.060,.013],
          [.047,.023],[.036,.035],[.035,.057],[.025,.075],[0,.081]],18),
          brass,0,2.551,dz);
        attach(frame,'Abraçadeira de latão do montante',profile([[.066,0],[.079,0],[.082,.014],
          [.074,.025],[.066,.027]],18),brass,0,2.273,dz);
      }
      K.merge(rail,wood,{parent:frame,cast:false}).name='Montantes chanfrados e travessa do varal';

      const rugs=[['azilal',901,-1.4],['kilim',902,0],['beni',903,1.4]].map(([style,seed,z],i)=>{
        const suspension=part('Suspensão articulada do tapete '+(i+1),0,2.416,z,frame);
        attach(suspension,'Olhal sobre a travessa',new T.TorusGeometry(.061,.0096,8,20),
          brass,0,.041,0);
        const hanger=part('Pivô do tapete '+(i+1)+' · '+style,0,-.060,0,suspension);
        const structure=part('Barra e presilhas de latão',0,0,0,hanger);
        structure.rotation.y=-PI/2;
        attach(structure,'Barra torneada de suspensão',profile([[0,-.663],[.019,-.663],[.026,-.649],
          [.023,-.632],[.013,-.615],[.013,.615],[.023,.632],[.026,.649],[.019,.663],[0,.663]],14)
          .rotateZ(-PI/2),brass,0,.015,0);
        attach(structure,'Elo central do varal',new T.TorusGeometry(.034,.0065,7,18),
          brass,0,.058,0);
        for(const sx of [-.535,-.277,.277,.535]){
          attach(structure,'Presilha sobre o tecido',new T.TorusGeometry(.017,.0047,6,12),
            brass,sx,-.012,.004,{ry:PI/2});
        }
        const model=textile(1.23,1.847,true);
        const panel=part('Tapete suspenso '+style,0,-.013,0,hanger);
        panel.rotation.y=-PI/2;
        const base=rugSurface(style,seed,256,410);
        const cloth=attach(panel,'Trama ondulada do tapete '+style,model.cloth,base,0,0,0,{cast:true});
        attach(panel,'Bainhas de algodão do tapete '+style,model.edge,strandMat);
        attach(panel,'Franjas em fios soltos '+style,model.threads,strandMat);
        return {suspension,hanger,panel,cloth,base,point:model.point};
      });

      const folded=part('Pilha de quatro tapetes dobrados',14.15,0,3.97);
      const foldColors=[0x9a2a22,0xece3cf,0x2a4a8a,0xd86a2a];
      for(let k=0;k<4;k++){
        const group=part('Tapete dobrado '+(k+1),0,.043+.083*k,0,folded);
        group.rotation.y=PI/2+k*.1;
        const color=pk(foldColors);
        const palette=new T.Color(color);
        const w=1.00-k*.020,d=.684-k*.012;
        const pile=[];
        for(let layer=0;layer<3;layer++){
          const finish=palette.clone().multiplyScalar(.72+layer*.17).getHex();
          const geo=MIRA_BEVELED_PANEL(T,w-layer*.007,.022,d-layer*.011,.016);
          geo.translate((layer-1)*.004,(layer-1)*.027,(layer-1)*.005);
          pile.push([geo,finish]);
        }
        const foldedCloth=K.juntar(pile);
        foldedCloth.computeBoundingBox();
        attach(group,'Volume do tecido dobrado',foldedCloth,
          K.vcol({roughness:.95,emissive:0x71584e,emissiveIntensity:.29}));
        const top=K.canvasTex(320,220,(g,ww,hh)=>{
          g.fillStyle='#'+palette.getHexString();g.fillRect(0,0,ww,hh);
          g.strokeStyle='rgba(247,217,175,.62)';g.lineWidth=7;g.strokeRect(16,14,ww-32,hh-28);
          g.lineWidth=2;g.strokeRect(31,29,ww-62,hh-58);
          for(let i=0;i<7;i++){
            const x=ww*.5,y=40+i*23;
            g.beginPath();g.moveTo(x-27,y);g.lineTo(x,y-6);g.lineTo(x+27,y);g.lineTo(x,y+6);g.closePath();g.stroke();
          }
          weave(g,ww,hh,970+k);
        });
        attach(group,'Trama no topo do tecido dobrado',new T.PlaneGeometry(w-.049,d-.054).rotateX(-PI/2),
          K.texMat(top,{roughness:.95,normalMap:sharedWeaveRelief(),normalScale:new T.Vector2(.29,.29),
            emissive:0x745f54,emissiveIntensity:.19,
            transparent:true,depthWrite:false}),.004,foldedCloth.boundingBox.max.y+.0006,.005);
        const seams=[];
        for(const y of [-.027,0,.027])for(const sign of [-1,1]){
          const edge=sign*(d*.5+.006);
          const line=new T.CatmullRomCurve3([[-w*.46,y,edge],[-w*.23,y+.003,edge-.003*sign],
            [0,y-.002,edge],[w*.23,y+.003,edge-.003*sign],[w*.46,y,edge]]
            .map(p=>new T.Vector3(...p)));
          seams.push([new T.TubeGeometry(line,12,.0035,5),k%2?0xb38c68:0xceb595]);
        }
        for(let i=0;i<24;i++){
          const x=(i-11.5)*w/26,angle=i*1.81;
          const course=new T.CatmullRomCurve3([
            [x,.014,-d*.5-.005],[x+.006*Math.sin(angle),-.001,-d*.5-.020],
            [x+.009*Math.sin(angle),-.016,-d*.5-.028-.008*Math.cos(angle)]
          ].map(p=>new T.Vector3(...p)));
          seams.push([new T.TubeGeometry(course,5,.00185,5),fabricEnds[i%fabricEnds.length]]);
        }
        attach(group,'Linhas de dobra das camadas',K.juntar(seams),strandMat);
      }

      const markTex=K.canvasTex(480,720,(g,w,h)=>{
        const gradient=g.createLinearGradient(0,h,w,0);
        gradient.addColorStop(0,'#233689');gradient.addColorStop(.64,'#30499e');gradient.addColorStop(1,'#24387c');
        g.fillStyle=gradient;g.fillRect(0,0,w,h);
        g.strokeStyle='#d9ae53';g.lineWidth=15;g.strokeRect(32,34,w-64,h-68);
        g.lineWidth=4;g.strokeRect(55,58,w-110,h-116);
        for(const y of [99,615])for(let i=0;i<12;i++){
          const x=79+i*29;
          g.save();g.translate(x,y);g.rotate(PI/4);
          g.fillStyle=i%2?'#a27350':'#dbc280';g.fillRect(-7,-7,14,14);
          g.restore();
        }
        g.save();g.translate(w*.5,0);
        g.fillStyle='#f0e5c9';g.strokeStyle='#c69644';g.lineWidth=5;g.lineJoin='round';
        g.beginPath();g.moveTo(0,542);
        g.bezierCurveTo(-31,539,-66,513,-75,475);
        g.bezierCurveTo(-83,436,-133,405,-128,369);
        g.bezierCurveTo(-121,336,-103,345,-78,384);
        g.bezierCurveTo(-78,344,-99,292,-92,251);
        g.bezierCurveTo(-86,219,-61,218,-51,242);
        g.lineTo(-30,321);
        g.bezierCurveTo(-34,284,-36,216,-22,174);
        g.bezierCurveTo(-13,149,13,149,22,174);
        g.bezierCurveTo(36,216,34,284,30,321);
        g.lineTo(51,242);
        g.bezierCurveTo(61,218,86,219,92,251);
        g.bezierCurveTo(99,292,78,344,78,384);
        g.bezierCurveTo(103,345,121,336,128,369);
        g.bezierCurveTo(133,405,83,436,75,475);
        g.bezierCurveTo(66,513,31,539,0,542);g.closePath();g.fill();g.stroke();
        g.fillStyle='#25316d';g.beginPath();g.moveTo(-56,425);
        g.quadraticCurveTo(0,371,56,425);g.quadraticCurveTo(0,479,-56,425);g.fill();
        g.fillStyle='#4a97b4';g.beginPath();g.arc(0,425,24,0,2*PI);g.fill();
        g.fillStyle='#182333';g.beginPath();g.arc(0,425,10,0,2*PI);g.fill();
        g.restore();
        weave(g,w,h,902);
      });
      const mark=K.texMat(markTex,{roughness:.89,relief:.31,emissive:0x3653a9,emissiveIntensity:.35});
      const target=rugs[1];
      const needles=[];
      for(const side of [-1,1])for(const u of [.081,.919]){
        const coord=Array.from({length:30},(_,i)=>{
          const [x,y,z]=target.point(u,.085+i*.83/29);
          return new T.Vector3(x,y,z+side*.008);
        });
        needles.push([new T.TubeGeometry(new T.CatmullRomCurve3(coord),29,.0038,5),0xebc371]);
      }
      const outline=attach(target.panel,'Fios dourados da marca bordada',K.juntar(needles),strandMat);
      outline.visible=false;
      K.col(13.4,-1.0,14.5,3.2);
      K.slot(12.2,-.4,14,-.4,'view');K.slot(12.3,2.6,14,2.6,'view');
      return {rugs,target,mark,outline};
    })();
    K.tick((dt,t)=>{
      for(const [i,piece] of rack.rugs.entries()){
        piece.suspension.rotation.z=.019*Math.sin(t*.79+i*1.51);
        piece.suspension.rotation.x=.011*Math.sin(t*1.07+i*1.17);
      }
    });
    let rugVersion=0;
    const setRug=(marked,turn)=>{
      rack.target.cloth.material=marked?rack.mark:rack.target.base;
      rack.target.hanger.rotation.y=turn;
      rack.outline.visible=marked;
    };
    K.tell('tapete',live=>{
      const version=++rugVersion;
      setRug(true,0);
      if(!live)return;
      K.anim(1.2,(e,u)=>{if(version===rugVersion)setRug(true,u>=1?0:e*2*PI);});
    },()=>{rugVersion++;setRug(false,0);});

    // Tabuleiro marchetado, dois assentos e jogo de peças torneadas.
    {
      const cx=9.4,cz=4.6,g=part('Mesa de xadrez com marchetaria',cx,0,cz);
      const height=.715,width=.077;
      const timber=[
        [MIRA_BEVELED_PANEL(T,.790,.073,.790,.030).translate(0,.659,0),0x66422c],
        [profile([[0,0],[.256,0],[.276,.027],[.260,.056],[.207,.091],[.143,.119],
          [.104,.169],[.088,.207],[.086,.432],[.117,.488],[.167,.525],
          [.190,.561],[.183,.636],[0,.646]],28),0x875637],
        [MIRA_BEVELED_PANEL(T,.360,.027,.314,.018).translate(-.023,.622,.485),0x7e5337],
        [MIRA_BEVELED_PANEL(T,.199,.056,.058,.009).rotateX(.25).translate(-.023,.608,.362),0x674434],
      ];
      const inlays=[];
      for(let side=0;side<4;side++){
        const a=side*PI/2;
        timber.push([MIRA_BEVELED_PANEL(T,.684,.044,.019,.007).translate(0,.683,.386).rotateY(a),0xaa7450]);
        for(let j=0;j<21;j++){
          inlays.push([cut(polygon(4,.0085,0),.002).rotateX(-PI/2)
            .translate((j-10)*.030,.711,.369).rotateY(a),j%2?0xbc8d5e:0xdebc87]);
        }
      }
      terraceJoin(g,'Pedestal de cedro, moldura e apoio lateral',timber,terraceWood);
      terraceJoin(g,'Losangos de marchetaria na moldura',inlays,seamMat);
      const grainedBoard=K.vcol({roughness:.52,emissive:0x715b49,emissiveIntensity:.26});
      const tiles=[],woodTints=[[0xe1c398,0xe9cfa7,0xf0d9b0],[0x513429,0x644336,0x5a392d]];
      for(let file=0;file<8;file++)for(let rank=0;rank<8;rank++){
        const tones=woodTints[(file+rank+1)%2];
        const tile=MIRA_BEVELED_PANEL(T,width-.0011,.010,width-.0011,.0017)
          .translate((rank-3.5)*width,height-.005,(file-3.5)*width);
        tiles.push([tile,tones[(file*7+rank*4)%tones.length]]);
      }
      const grain=K.canvasTex(256,128,(brush,w,h)=>{
        const rng=K.rng(12782);
        brush.fillStyle='#f0e7de';brush.fillRect(0,0,w,h);
        for(let i=0;i<58;i++){
          const y=(i+.5)*h/58,curve=(rng()-.5)*7;
          brush.strokeStyle='rgba(99,63,39,'+(.025+rng()*.11)+')';
          brush.lineWidth=.35+rng()*.64;
          brush.beginPath();brush.moveTo(0,y);
          brush.bezierCurveTo(w*.34,y+curve,w*.61,y-curve,w,y+.2);brush.stroke();
        }
      },[3,3]);
      const boardFinish=K.texMat(grain,{vertexColors:true,roughness:.59,relief:.19,
        emissive:0x624d3d,emissiveIntensity:.24});
      const board=terraceJoin(g,'Sessenta e quatro casas de madeira encaixadas',tiles,boardFinish);
      const p=board.geometry.attributes.position,uv=new Float32Array(p.count*2);
      for(let i=0;i<p.count;i++){
        uv[2*i]=p.getX(i)+.5;uv[2*i+1]=p.getZ(i)+.5+(p.getY(i)-height)*.11;
      }
      board.geometry.setAttribute('uv',new T.BufferAttribute(uv,2));
      const mark=K.canvasTex(512,512,(brush,w,h)=>{
        brush.fillStyle='#c69b67';brush.textAlign='center';brush.textBaseline='middle';brush.font='15px serif';
        for(let i=0;i<8;i++){
          const d=(i+.5)/8*.777+.1115;
          const letter=String.fromCharCode(97+i);
          brush.fillText(letter,.93*w,d*h);
          brush.fillText(i+1,d*w,.067*h);
          for(const [text,x,y] of [[letter,.067*w,d*h],[i+1,d*w,.933*h]]){
            brush.save();brush.translate(x,y);brush.rotate(PI);
            brush.fillText(text,0,0);brush.restore();
          }
        }
      });
      attach(g,'Letras e algarismos da moldura',new T.PlaneGeometry(.796,.796).rotateX(-PI/2),
        K.texMat(mark,{transparent:true,depthWrite:false,alphaTest:.12,roughness:.62}),0,.7167);
      const foot=[[0,0],[.024,0],[.026,.004],[.025,.009],[.019,.014],[.016,.018]];
      const lathePiece=rows=>profile([...foot,...rows],15);
      const orb=(r,x,y,z)=>new T.SphereGeometry(r,11,7).translate(x,y,z);
      const forms={
        'Peão':[lathePiece([[.015,.025],[.010,.044],[.014,.047],[.014,.052],[.011,.054],[0,.057]]),orb(.014,0,.066,0)],
        'Torre':[lathePiece([[.014,.022],[.014,.060],[.020,.064],[.021,.074],[.017,.076],[.015,.070],[0,.069]])],
        'Cavalo':[lathePiece([[.014,.024],[.013,.030],[0,.032]])],
        'Bispo':[lathePiece([[.013,.025],[.011,.044],[.012,.062],[.018,.066],[.018,.072],
          [.012,.075],[.017,.083],[.016,.091],[.010,.102],[.003,.109],[0,.112]])],
        'Dama':[lathePiece([[.014,.025],[.011,.057],[.012,.075],[.018,.078],[.016,.084],
          [.024,.098],[.024,.106],[.013,.107],[0,.095]]),orb(.0067,0,.105,0)],
        'Rei':[lathePiece([[.014,.026],[.011,.059],[.012,.081],[.019,.085],[.018,.095],
          [.022,.103],[.012,.109],[0,.112]]),new T.BoxGeometry(.009,.029,.009).translate(0,.118,0),
          new T.BoxGeometry(.027,.007,.010).translate(0,.121,0)]
      };
      const horse=[[.001,.030],[.018,.030],[.019,.044],[.015,.066],[.009,.087],
        [.005,.108],[-.003,.100],[-.008,.105],[-.010,.090],[-.020,.077],[-.027,.071],
        [-.027,.061],[-.018,.053],[-.003,.060],[-.006,.042]];
      forms.Cavalo.push(cut(horse,.020).translate(0,0,-.010).rotateY(-PI/2));
      for(let i=0;i<6;i++){
        const a=i*TAU/6;
        forms.Torre.push(new T.BoxGeometry(.010,.012,.012).translate(0,.078,.017).rotateY(a));
        forms.Dama.push(orb(.005,0,.108,.020).rotateY(a));
      }
      const fronts=['Torre','Cavalo','Bispo','Dama','Rei','Bispo','Cavalo','Torre'];
      const defense=[{side:0,rank:3,type:'Peão',file:4},{side:1,rank:4,type:'Peão',file:4},
        {side:0,rank:2,type:'Cavalo',file:5},{side:1,rank:5,type:'Cavalo',file:2}];
      const boardMeshes=[new Map(),new Map()];
      for(let file=0;file<8;file++)for(const rank of [0,1,6,7]){
        const grain=R(),side=Number(rank>1),type=rank===1||rank===6?'Peão':fronts[file];
        const move=defense.find(d=>d.side===side&&d.type===type&&d.file===(type==='Cavalo'?file===1?2:5:file));
        const x=((move?.rank??rank)-3.5)*width,z=((move?.file??file)-3.5)*width;
        const color=new T.Color(side?0x593a2d:0xf6dfbc).multiplyScalar(.89+grain*.16);
        const group=boardMeshes[side];
        if(!group.has(type))group.set(type,[]);
        const spin=type==='Cavalo'?(side?PI/2:-PI/2):0;
        for(const shape of forms[type])group.get(type).push([K.at(shape.clone(),x,height,z,spin),color]);
      }
      for(const [side,groups] of boardMeshes.entries()){
        for(const [type,pieces] of groups){
          terraceJoin(g,type+' · '+(side?'madeira escura':'madeira clara'),pieces,grainedBoard);
        }
      }
      for(const side of [-1,1]){
        const seat=part('Banco torneado de xadrez',cx+side*.8,0,cz);
        const legs=[];
        for(let i=0;i<4;i++){
          const a=i*PI/2+PI/4,x=Math.sin(a)*.147,z=Math.cos(a)*.147;
          legs.push([profile([[0,0],[.028,0],[.033,.017],[.026,.029],[.021,.071],
            [.028,.178],[.035,.443],[.033,.482],[0,.484]],13).translate(x,0,z),0x86593c]);
        }
        legs.push([new T.TorusGeometry(.152,.021,7,22).rotateX(-PI/2).translate(0,.156,0),0x684832],
          [profile([[0,.449],[.194,.449],[.209,.464],[.204,.491],[0,.491]],25),0x936441]);
        terraceJoin(seat,'Quatro pernas e aro do banco de xadrez',legs,terraceWood);
        attach(seat,'Assento azul de couro do xadrez',profile([[0,.481],[.186,.481],[.202,.497],
          [.203,.523],[.201,.548],[.167,.560],[0,.560]],26),
        K.mat(0x264a5c,{roughness:.79,emissive:0x505367,emissiveIntensity:.30}));
        K.slot(cx+side*.8,cz,cx,cz,'chess');
      }
      teapot(cx-.052,.635,cz+.48,.7,brass).name='Bule sobre o apoio lateral do xadrez';
      attach(g,'Pires no piso ao lado do apoio',profile([[0,0],[.056,0],[.065,.009],
        [.073,.023],[.067,.027],[.051,.013],[0,.013]],21),brassPatina,-.2,0,.6);
      candles(cx-.2,cz+.6,1,.013,0,false);
      K.colR(cx,cz,.36);
      K.slot(cx,cz+1,cx,cz,'talk');K.slot(cx+.2,cz-1,cx,cz,'talk');
    }

    // Banca de especiarias, com recipientes abertos, cobertura costurada e balança suspensa.
    {
      const z0=5.9,z1=9.6,zc=(z0+z1)*.5;
      const g=part('Banca de especiarias do pátio',13.9,0,zc);
      const display=part('Balcão de cedro e zellige das especiarias',0,0,0,g);
      const frame=[],tiles=[];
      for(const z of [-1.75,-.58,.58,1.75])for(const x of [-.506,.488]){
        frame.push([MIRA_BEVELED_PANEL(T,.115,.753,.098,.020).translate(x,.377,z),0x805238],
          [MIRA_BEVELED_PANEL(T,.143,.055,.137,.021).translate(x,.033,z),0x674331]);
      }
      for(const [y,h] of [[.203,.111],[.715,.095]]){
        frame.push([MIRA_BEVELED_PANEL(T,1.075,h,3.61,.022).translate(0,y,0),0x825238]);
      }
      frame.push([MIRA_BEVELED_PANEL(T,1.20,.053,3.74,.023).translate(0,.815,0),0x67422d]);
      for(const z of [-1.175,0,1.175]){
        frame.push([MIRA_BEVELED_PANEL(T,.065,.441,1.096,.025).translate(-.530,.456,z),0x54404a]);
        for(const [geo,color] of panelPieces(1.03,.355)){
          tiles.push([geo.rotateY(-PI/2).translate(-.571,.455,z),color]);
        }
        for(const x of [-.572,.539])frame.push([
          MIRA_BEVELED_PANEL(T,.033,.031,1.113,.007).translate(x,.678,z),0xb27a4f]);
      }
      terraceJoin(display,'Estrutura encaixada do balcão',frame,terraceWood);
      terraceJoin(display,'Três painéis de zellige na frente do balcão',tiles,zellige);
      const ingredients=[
        ['páprica',0xd24a30],['cúrcuma',0xe0a82c],['cominho',0x8e6541],
        ['ras el hanout',0xc67537],['hena',0x5d7440],['pimenta',0x463326],
        ['gengibre',0xc5935e],['rosas secas',0xad4261]
      ];
      const grainTex=K.canvasTex(128,128,(brush,w,h)=>{
        const rng=K.rng(1803),pixels=brush.createImageData(w,h),data=pixels.data;
        for(let i=0;i<data.length;i+=4){
          const light=207+rng()*47;
          data[i]=light;data[i+1]=light;data[i+2]=light;data[i+3]=255;
        }
        brush.putImageData(pixels,0,0);
      },[3,3]);
      const sandMat=K.texMat(grainTex,{vertexColors:true,roughness:.97,relief:.31,
        emissive:0x844f39,emissiveIntensity:.35});
      const driedPieces=K.vcol({roughness:.94,side:T.DoubleSide,emissive:0x704d40,emissiveIntensity:.30});
      const mound=(radius,height,color,seed,waves=6)=>{
        const rows=9,columns=26,base=new T.PlaneGeometry(1,1,columns,rows);
        const p=base.attributes.position,colors=new Float32Array(p.count*3),rand=K.rng(seed);
        const pigment=new T.Color(color);
        const noise=Array.from({length:rows+1},()=>Array.from({length:columns},()=>[rand(),rand()]));
        for(let j=0;j<=rows;j++)for(let i=0;i<=columns;i++){
          const [relief,tint]=noise[j][i%columns];
          const a=-i/columns*TAU,f=j===rows?1:.0003+.9997*j/rows;
          const r=radius*f*(1+.045*Math.sin(a*waves+seed)*f+.028*Math.cos(a*11));
          const h=Math.pow(1-f,1.09)*height;
          const folded=.029*Math.sin(a*waves+f*3+seed)*Math.sin(f*PI)*height;
          const shift=(1-f)*radius*.075;
          const grit=.012*(relief-.5)*Math.sin(f*PI)*height;
          const n=j*(columns+1)+i;
          p.setXYZ(n,Math.cos(a)*r+shift,h+folded+grit,Math.sin(a)*r);
          pigment.setHex(color).multiplyScalar(.74+tint*.45+.064*Math.cos(a*waves+f*25));
          pigment.toArray(colors,n*3);
        }
        base.setAttribute('color',new T.BufferAttribute(colors,3));
        base.computeVertexNormals();
        const normals=base.attributes.normal,a=new T.Vector3(),b=new T.Vector3();
        for(let j=0;j<=rows;j++){
          const first=j*(columns+1),last=first+columns;
          a.fromBufferAttribute(normals,first).add(b.fromBufferAttribute(normals,last)).normalize();
          normals.setXYZ(first,a.x,a.y,a.z);normals.setXYZ(last,a.x,a.y,a.z);
        }
        return base;
      };
      const coarseFood=(owner,heap,name,seed)=>{
        const seeds=[],rng=K.rng(seed),shape=heap.geometry;
        const {widthSegments:cols,heightSegments:rows}=shape.parameters;
        const {position,normal}=shape.attributes;
        const unit=new T.Vector3(0,1,0),spot=new T.Vector3(),n=new T.Vector3();
        const spin=new T.Quaternion(),orient=new T.Matrix4();
        const petal=name==='rosas secas',pepper=name==='pimenta';
        for(let i=0;i<30;i++){
          const length=.69+rng()*.44,row=2+Math.floor(rng()*(rows-2));
          const j=row*(cols+1)+Math.floor(rng()*cols);
          n.fromBufferAttribute(normal,j).normalize();
          spot.fromBufferAttribute(position,j).addScaledVector(n,.003);
          spin.setFromUnitVectors(unit,n);
          const detail=petal?rosePetal().scale(.62,.53,.56):
            new T.IcosahedronGeometry(pepper?.009:.0071,0).scale(pepper?.91:1.47,.52,.73);
          detail.scale(length,length,length).rotateY(rng()*TAU).applyMatrix4(orient.makeRotationFromQuaternion(spin))
            .translate(spot.x,spot.y+heap.position.y,spot.z);
          const color=petal?0xc06472:pepper?0x6b5041:0xa87846;
          seeds.push([detail,new T.Color(color).multiplyScalar(.76+rng()*.47)]);
        }
        terraceJoin(owner,petal?'Pétalas secas e dobradas':pepper?'Grãos inteiros de pimenta':'Sementes estriadas de cominho',
          seeds,driedPieces);
      };
      let index=0,paprika;
      for(const x of [13.6,14.15])for(let z=6.2;z<9.4;z+=.6){
        const special=x===13.6&&Math.abs(z-8.6)<.1;
        const [name,color]=ingredients[special?0:index%ingredients.length];
        const radius=special?.225:.153,height=special?.484:.18+R()*.13;
        const pigment=pk([0xb56b4e,0x386957,0x31566c]);
        const tray=part(special?'Tigela da páprica da missão':'Tigela esmaltada de '+name,x-13.9,.841,z-zc,g);
        const rz=radius+.019;
        attach(tray,'Tigela com parede interna e pé',profile([[0,0],[rz*.49,0],
          [rz*.54,.014],[rz*.65,.025],[rz*.83,.048],[rz*.975,.078],[rz,.087],
          [rz*.97,.098],[rz*.925,.095],[rz*.914,.079],[rz*.728,.047],[rz*.51,.034],[0,.029]],24),
        K.mat(pigment,{roughness:.39,emissive:0x5b473d,emissiveIntensity:.28}));
        attach(tray,'Filete fino do bordo esmaltado',
          new T.TorusGeometry(rz*.978,.0034,5,24).rotateX(-PI/2),brassPatina,0,.088);
        const heap=attach(tray,special?'Pirâmide de páprica em grãos':'Monte granulado de '+name,
          mound(radius,height,color,120+index),sandMat,0,.085);
        if(special)paprika=heap;
        if(['cominho','pimenta','rosas secas'].includes(name))coarseFood(tray,heap,name,4300+index);
        index++;
      }

      const wickerFinish=K.vcol({roughness:.91,emissive:0x776047,emissiveIntensity:.29});
      const woven=[];
      for(let row=0;row<9;row++){
        const y=.028+row*.029,r=.166+y*.206;
        const line=Array.from({length:43},(_,i)=>{
          const a=i*TAU/42,ripple=r+.005*Math.sin(a*14+row*PI);
          return [Math.cos(a)*ripple,y+.0035*Math.sin(a*14+row*PI),Math.sin(a)*ripple];
        });
        woven.push([terraceCord(line,.0083,44,4),row%2?0xbc8b52:0x947044]);
      }
      for(let i=0;i<14;i++){
        const a=i*TAU/14;
        const line=Array.from({length:10},(_,j)=>{
          const h=.025+j*.029,r=.167+h*.201+.0055*Math.sin(j*PI+i*PI*1.1);
          return [Math.cos(a)*r,h,Math.sin(a)*r];
        });
        woven.push([terraceCord(line,.0055,11,4),0xd0a266]);
      }
      const basketRim=new T.TorusGeometry(.220,.012,7,35).rotateX(-PI/2).translate(0,.293,0);
      woven.push([basketRim,0xc89a63]);
      const baskets=part('Quatro cestos de especiarias no chão',0,0,0,g);
      for(let i=0;i<4;i++){
        const [name,color]=ingredients[i+3],basket=part('Cesto de '+name,-.85,0,6.2+i*.75-zc,baskets);
        attach(basket,'Cuba aberta de fibras',
          profile([[0,0],[.149,0],[.16,.022],[.18,.102],[.200,.203],[.221,.293],
            [.212,.293],[.192,.219],[.173,.127],[.143,.028],[0,.023]],23),
          K.mat(0x8e6540,{roughness:.91,emissive:0x674730,emissiveIntensity:.27}));
        terraceJoin(basket,'Trama tridimensional e borda do cesto',woven,wickerFinish);
        const heap=attach(basket,'Enchimento granulado do cesto',mound(.197,.094,color,405+i,5),sandMat,0,.278);
        if(name==='pimenta')coarseFood(basket,heap,name,4341);
      }
      K.col(12.8,z0,14.5,z1);

      const awning=part('Toldo listrado da banca de especiarias',0,0,0,g);
      const wood=[],ropes=[];
      for(const z of [-1.8,1.8])for(const x of [-.94,.59]){
        const front=x<0,top=front?2.305:2.675;
       wood.push([profile([[0,0],[.073,0],[.075,.037],[.047,.064],[.037,.111],
          [.035,top-.067],[.047,top-.034],[.037,top],[0,top]],14).translate(x,0,z),0x8f6549]);
       wood.push([terraceCord([[x,.613,z],[x*.88,.744,z*.955],[x*.74,.864,z*.912]],.019,8,6),0xa37450]);
      }
      wood.push([
        MIRA_BEVELED_PANEL(T,.041,.044,3.56,.009).translate(.591,2.004,0),0x815941]);
      for(const [x,y] of [[-.945,2.285],[.588,2.655]]){
       wood.push([new T.CylinderGeometry(.027,.031,3.86,14).rotateX(PI/2).translate(x,y,0),0x906448]);
      }
      terraceJoin(awning,'Quatro mastros e travessas do toldo',wood,terraceWood);
      const stripes=K.canvasTex(256,96,(brush,w,h)=>{
        for(let i=0;i<12;i++){
          brush.fillStyle=i%2?'#eee0be':'#28705d';
          brush.fillRect(i*w/12,0,w/12,h);
          brush.fillStyle=i%2?'#ad9575':'#539474';brush.fillRect(i*w/12+.5,0,1.2,h);
        }
        weave(brush,w,h,1933);
      });
      const awningMat=K.texMat(stripes,{side:T.DoubleSide,roughness:.87,
        emissive:0x705743,emissiveIntensity:.29,normalMap:sharedWeaveRelief(),
        normalScale:new T.Vector2(.29,.29)});
      const sail=(u,v,t)=>[
        -.968+1.572*v,
        2.310+.366*v-(.096+.019*Math.cos(u*TAU*8))*Math.sin(v*PI)
          +.021*Math.sin(t*1.35+u*TAU*2.5)*Math.sin(u*PI)*Math.sin(v*PI),
        (u-.5)*3.88
      ];
      const top=shelterSheet(26,9,(u,v)=>sail(u,v,0));
      attach(awning,'Cobertura têxtil presa às travessas',top.geo,awningMat,0,0,0,{cast:true});
      const valance=shelterSheet(48,5,(u,v)=>[
        -.969-.023*v*Math.sin(u*TAU*12),2.311-v*(.153+.036*Math.sin(u*TAU*12)**2),
        (u-.5)*3.88
      ]);
      attach(awning,'Saia ondulada na frente do toldo',valance.geo,awningMat);
      for(const v of [0,1]){
        ropes.push([terraceCord(Array.from({length:25},(_,i)=>sail(i/24,v,0)),.009,28),0xc4a674]);
      }
      for(let i=0;i<13;i++){
        const z=(i/12-.5)*3.63;
        ropes.push([new T.TorusGeometry(.035,.0057,5,14).translate(-.942,2.284,z),0xc49f68]);
      }
      terraceJoin(awning,'Costuras e ilhoses das duas bordas',ropes,seamMat);
      K.tick((dt,t)=>top.update((u,v)=>sail(u,v,t)));

      const sprigs=part('Sete feixes de ervas penduradas',-.9,0,0,g);
      const dryLeaf=(size,yaw,roll)=>{
        const p=new T.BufferGeometry();
        p.setAttribute('position',new T.Float32BufferAttribute([
          0,0,0,-size*.21,-size*.40,.005,0,-size*.44,.012,
          size*.23,-size*.45,.007,0,-size,0
        ],3));
        p.setIndex([0,1,2,0,2,3,1,4,2,2,4,3]);p.computeVertexNormals();
        return p.rotateZ(roll).rotateY(yaw);
      };
      const driedMat=K.vcol({roughness:.94,side:T.DoubleSide,emissive:0x6b5339,emissiveIntensity:.37});
      const drying=[];
      for(let i=0;i<7;i++){
        const z=z0+.3+i*.5-zc,color=pk([0x637040,0x947848,0xa04452,0x526b40]);
        const r=K.rng(717+i);
        drying.push([terraceCord([[-.045,2.297,z],[0,2.204,z],[.023,2.061,z]],.0036,8,4),0xb89a63]);
        for(let s=0;s<8;s++){
          const a=s*TAU/8,h=1.785+r()*.108,w=.037+r()*.04;
          const x=.023+w*Math.cos(a),pz=z+w*Math.sin(a);
          drying.push([terraceCord([[.023,2.057,z],[x,1.946,pz],[x*1.12,h,pz]],.0027,5,4),0x8b7350]);
          for(let l=0;l<4;l++){
            const y=1.995-l*.043-r()*.019;
            drying.push([dryLeaf(.041+r()*.072,a+l*1.57,(r()-.5)*1.7).translate(x,y,pz),
              new T.Color(color).multiplyScalar(.78+r()*.5)]);
          }
        }
        for(let j=0;j<3;j++)drying.push([new T.TorusGeometry(.022+j*.001,.0036,5,12)
          .rotateX(-PI/2).translate(.025,2.04+j*.008,z),0xac815b]);
      }
      terraceJoin(sprigs,'Ramos, folhas e laços de secagem',drying,driedMat);

      const scales=part('Balança de latão com dois pratos suspensos',.279,.842,1.585,g);
      const stand=profile([[0,0],[.095,0],[.102,.011],[.092,.025],[.067,.034],[.047,.046],
        [.029,.065],[.022,.112],[.017,.381],[.029,.409],[.029,.435],[.015,.453],[0,.457]],24);
      attach(scales,'Coluna e pedestal da balança',stand,brassPatina);
      const beam=part('Travessão sobre o fulcro da balança',0,.404,0,scales);
      const beamShape=[[-.267,-.011],[-.235,-.012],[-.170,-.018],[-.079,-.015],[-.016,.008],
        [0,.025],[.016,.008],[.079,-.015],[.170,-.018],[.235,-.012],[.267,-.011],
        [.263,.003],[.219,.005],[.166,.002],[.082,.005],[0,.039],[-.082,.005],[-.166,.002],[-.219,.005],[-.263,.003]];
      attach(beam,'Travessão curvo de seção maciça',cut(beamShape,.012).translate(0,0,-.006),brassPatina);
      attach(beam,'Pino dianteiro da balança',new T.CylinderGeometry(.013,.013,.047,12)
        .rotateX(PI/2),brassPatina,0,.017,.003);
      const chain=[];
      for(const x of [-.254,.254]){
        const pan=part('Prato oco da balança',x,-.163,0,beam);
        attach(pan,'Prato côncavo de parede fina',profile([[0,0],[.035,0],[.060,.006],[.077,.014],
          [.088,.026],[.096,.028],[.098,.032],[.092,.037],[.086,.033],[.076,.020],
          [.054,.010],[.028,.006],[0,.006]],26),brassPatina);
        chain.push([new T.TorusGeometry(.012,.0039,5,13).translate(x,-.008,0),0xb99862]);
        for(let i=0;i<3;i++){
          const a=i*TAU/3,ex=Math.cos(a)*.084,ez=Math.sin(a)*.084;
          chain.push([terraceCord([[x,-.018,0],[x+ex*.42,-.074,ez*.39],
            [x+ex,-.136,ez]],.0029,8,5),0xc1a072]);
          chain.push([new T.TorusGeometry(.0063,.0023,4,9).rotateX(-PI/2)
            .translate(x+ex,-.135,ez),0xc8a978]);
        }
      }
      terraceJoin(beam,'Suspensões em três pontos por prato',chain,tableMetal);
      attach(scales,'Peso de bronze sobre a base',profile([[0,0],[.025,0],[.025,.021],
        [.016,.028],[.012,.039],[0,.040]],16),brassPatina,.074,.022,-.084);
      for(const z of [-1.21,1.21])attach(awning,'Calço que liga a placa à travessa traseira',
        MIRA_BEVELED_PANEL(T,.147,.044,.072,.007),cedar,.654,2.004,z);
      attach(g,'Placa em cedro que sustenta o letreiro',
        MIRA_BEVELED_PANEL(T,.050,.483,2.683,.024),cedarDk,.727,2.00,0);
      const sign=K.sign('ÉPICES  ·  توابل',2.6,.45,.699,2.0,0,
        {parent:g,ry:-PI/2,neon:true,color:'#ffcf86',size:64,k:1.7});
      sign.name='Letreiro francês e árabe das especiarias';
      K.plight(11.8,2.4,7.2,0xffb070,1.4,8);
      lantern(11.4,0,9.4,1.0,{k:2.2});K.colR(11.4,9.4,.2);candles(10.6,9.5,2,0,.1);
      K.slot(11.0,8.4,9,6,'selfie');K.slot(11.2,7.4,13.5,7.4,'view');

      // A pista acompanha os grãos desde o bordo da tigela até o piso.
      const paprikaZ=8.6;
      const spill=part('Páprica derramada da banca',0,0,0);
      const rng=K.rng(8863);
      const grains=[];
      for(let i=0;i<192;i++){
        const a=rng()*TAU,r=Math.sqrt(rng()),s=rng();
        const end=[12.65+Math.sin(a)*r*.77,.016+s*.015,paprikaZ+Math.cos(a)*r*.62];
        grains.push({a,s,end,leave:.06+s*.48});
      }
      const particles=K.inst(new T.DodecahedronGeometry(.012,0).scale(1,.54,.82),
        K.mat(0xe54c25,{roughness:.95,emissive:0x942913,emissiveIntensity:.7}),
        grains.map(()=>[0,0,0,0,0]),{parent:spill,cast:false});
      particles.name='Cento e noventa e dois grãos móveis de páprica';particles.frustumCulled=false;
      const footprint=attach(spill,'Montículo de páprica entre terracotas',mound(.615,.061,0xca4025,506,9)
        .scale(1.22,1,.77),sandMat,12.59,.019,paprikaZ);
      const red=K.pool(12.62,paprikaZ,1.45,0xff4219,.56);
      red.name='Reflexo avermelhado da páprica no piso';
      const dust=Array.from({length:8},(_,i)=>{
        const p=new T.Sprite(new T.SpriteMaterial({map:K.radialTex,color:i%2?0xd54b27:0xe97346,
          opacity:0,transparent:true,depthWrite:false}));
        p.name='Lobo da nuvem de páprica '+(i+1);spill.add(p);return p;
      });
      const stamp=new T.Object3D();
      const clamp=x=>Math.max(0,Math.min(1,x));
      function scatter(progress){
        const shrink=clamp(progress*1.72);
        paprika.scale.set(1+.062*shrink,1-.77*shrink,1+.062*shrink);
        paprika.rotation.z=.11*Math.sin(shrink*PI);
        spill.visible=progress>.001;
        red.visible=progress>.53;
        if(!spill.visible)return;
        const landing=clamp((progress-.49)*2.18);
        footprint.visible=landing>.015;
        footprint.scale.set(.68+.32*landing,landing,.68+.32*landing);
        for(const [i,grain] of grains.entries()){
          const t=clamp((progress-grain.leave)/(1-grain.leave)),air=Math.sin(t*PI);
          const [ex,ey,ez]=grain.end;
          const startZ=paprikaZ+.094*Math.cos(grain.a);
          const startY=.966+.241*grain.s;
          stamp.position.set(13.47+(ex-13.47)*t,ey+(startY-ey)*(1-t*t)+air*.09*Math.sin(grain.a),
            startZ+(ez-startZ)*t+air*.077*Math.sin(grain.a));
          stamp.rotation.set(t*grain.a,t*(2+grain.a),t*.62);
          stamp.scale.setScalar(t>0?.57+grain.s*.88:0);
          stamp.updateMatrix();particles.setMatrixAt(i,stamp.matrix);
        }
        particles.instanceMatrix.needsUpdate=true;
        for(const [i,mist] of dust.entries()){
          const t=clamp((progress-.10-i*.026)/(.66+i*.010)),a=i*2.13;
          mist.position.set(13.52-1.16*t+.12*Math.sin(a),.20+(1-.82*t)*.80+.25*Math.sin(t*PI),
            paprikaZ+.12*Math.cos(a)+.41*t*Math.sin(a));
          mist.scale.setScalar(.22+t*.52);
          mist.material.opacity=Math.sin(t*PI)**1.3*(.31-i*.019);
          mist.visible=mist.material.opacity>.008;
        }
      }
      let version=0;
      K.tell('paprica',live=>{
        const revision=++version;
        if(!live){scatter(1);return;}
        scatter(0);
        K.anim(1.76,(e,u)=>{if(revision===version)scatter(u);});
      },()=>{version++;scatter(0);});
      scatter(0);
    }

    // Espaço da hena com bandeja, tigelas abertas e cones de papel.
    {
      const cx=-8.2,cz=4.7;
      rug(cx,cz,2.2,1.7,'azilal',{ry:.15});
      for(const [i,[x,z]] of [[-8.9,4.4],[-7.5,4.9]].entries()){
        const seat=pouf(x,z,{r:.25,h:.55,m:leathers[i+1]});
        seat.name='Pufe de couro do espaço de hena '+(i+1);
        K.slot(x,z,cx,cz+.6,'sit');
      }
      const table=part('Mesa de hena com utensílios',cx,0,cz+.55);
      const timber=[];
      for(let i=0;i<4;i++){
        const a=i*PI/2+PI/4,x=Math.cos(a)*.174,z=Math.sin(a)*.174;
        timber.push([profile([[0,0],[.030,0],[.036,.019],[.031,.042],[.027,.114],
          [.031,.177],[.035,.281],[.037,.314],[0,.317]],15).translate(x,0,z),0x966444]);
        timber.push([MIRA_BEVELED_PANEL(T,.264,.062,.031,.008).translate(0,.280,.185)
          .rotateY(a+PI/4),0xa97751]);
        timber.push([MIRA_BEVELED_PANEL(T,.229,.026,.027,.005).translate(0,.086,.173)
          .rotateY(a+PI/4),0x74523a]);
      }
      terraceJoin(table,'Pés torneados e avental da mesa de hena',timber,terraceWood);
      attach(table,'Bandeja de latão com bordo dobrado',profile([[0,.309],[.256,.309],
        [.286,.316],[.306,.332],[.312,.345],[.308,.352],[.300,.352],
        [.291,.341],[.277,.332],[0,.332]],39),brassPatina);
      attach(table,'Fundo lavrado da bandeja de hena',
        new T.CircleGeometry(.276,34).rotateX(-PI/2),brightTray,0,.333);
      const bowlColors=[0xc28154,0x6e6558,0x3f6973];
      const pastes=[
        ['Pasta verde de hena',0x667340],['Pigmento castanho',0xa36449],['Pó de preparo',0xd8bc8d]
      ];
      for(const [i,[name,color]] of pastes.entries()){
        const x=-.134+i*.123,z=-.106+.010*Math.sin(i*2);
        const bowl=part('Tigela de preparo '+(i+1),x,.334,z,table);
        attach(bowl,'Tigela cerâmica de lábio pintado',profile([[0,0],[.024,0],
          [.032,.008],[.039,.014],[.047,.026],[.054,.047],[.056,.055],[.052,.058],
          [.047,.054],[.044,.042],[.036,.024],[.024,.012],[0,.011]],22),
        K.mat(bowlColors[i],{roughness:.38,emissive:0x73523e,emissiveIntensity:.23}));
        attach(bowl,name,profile([[0,.047],[.014,.045],[.034,.046],
          [.045,.042],[.046,.022],[0,.021]],20),
        K.mat(color,{roughness:.92,emissive:0x704e38,emissiveIntensity:.20}));
      }
      const paperSeam=K.mat(0xbb9b70,{roughness:.93,emissive:0x694d36,emissiveIntensity:.24});
      const wrappers=[
        ['papel marfim',0xd9c198],['papel verde',0x69805b],['papel vinho',0xb46d58],
        ['papel amarelo',0xd3a872],['papel listrado',0x8d9569]
      ];
      for(const [i,[name,color]] of wrappers.entries()){
        const x=(i-2)*.056,z=.096+.014*Math.cos(i*1.5);
        const roll=part('Cone enrolado de '+name,x,.352,z,table);
        roll.rotation.set(0,-.19+i*.079,0);
        // O cone de papel tem emenda helicoidal e as duas faces da abertura dobrada.
        const paper=profile([[.0008,0],[.005,.038],[.010,.074],[.015,.111],[.016,.130],
          [.014,.130],[.013,.111],[.009,.075],[.005,.040]],14)
          .rotateX(PI/2).translate(0,0,-.055);
        attach(roll,'Papel de parede dupla com boca aberta',paper,
          K.mat(color,{roughness:.91,emissive:0x725640,emissiveIntensity:.31}));
        const hem=Array.from({length:13},(_,j)=>{
          const t=j/12,len=.023+t*.106,a=-.70+j*.34,r=.002+.014*Math.pow(len/.13,.9);
          return [r*Math.cos(a),r*Math.sin(a),len-.055];
        });
        attach(roll,'Emenda do cone de papel',terraceCord(hem,.0013,13,4),paperSeam);
        attach(roll,'Dobra achatada na boca do cone',
          MIRA_BEVELED_PANEL(T,.025,.005,.017,.003),K.mat(0xb58e60),0,.009,.073);
      }
      const rest=part('Pincel de preparo e apoio',.019,.335,.008,table);
      rest.rotation.y=.14;
      attach(rest,'Pincel com cabo, virola e ponta estreita',profile([[0,0],[.004,0],[.004,.014],
        [.0027,.080],[.003,.141],[.005,.149],[.005,.164],[.002,.185],[0,.185]],12)
        .rotateZ(-PI/2).translate(-.10,.008,0),cedar);
      attach(rest,'Apoio chanfrado do pincel',MIRA_BEVELED_PANEL(T,.055,.013,.049,.005),
        brassPatina,0,.007,0);
      K.colR(cx,cz+.55,.28);
      lantern(cx-1,0,cz+1,.9,{k:2.2});projPool(cx-1,cz+1,1.4,0xffa850,.45);

      const plate=part('Placa de hena com cavalete próprio',.033,0,.312,table);
      for(const x of [-.249,.249]){
        attach(plate,'Pé de madeira da placa',terraceCord([[x,0,.04],[x,.338,.010],
          [x,.539,0]],.0125,8,6),cedarDk);
        attach(plate,'Escora traseira do pé',terraceCord([[x,0,-.113],[x,.298,-.045],
          [x,.402,0]],.0105,8,6),cedarDk);
      }
      attach(plate,'Moldura maciça da placa de hena',MIRA_BEVELED_PANEL(T,.574,.231,.031,.028),
        cedar,.0,.522,.011);
      K.sign('حناء',.518,.175,0,.525,.029,
        {parent:plate,neon:false,color:'#683d32',bg:'#e9d8b6',size:70}).name='Inscrição da placa de hena';
    }

    // Braseiro aberto em chapa martelada, carvão em brasa, grelha e espetos.
    {
      const x=10.2,z=1.4,g=part('Braseiro do pátio com espetinhos',x,0,z);
      const metal=K.vcol({roughness:.55,metalness:.57,emissive:0x5d413a,emissiveIntensity:.34});
      const body=[];
      for(const sx of [-1,1])for(const sz of [-1,1]){
        body.push([terraceCord([[.333*sx,.024,.188*sz],[.315*sx,.232,.165*sz],
          [.292*sx,.532,.148*sz],[.294*sx,.603,.158*sz]],.020,8,7),0x554747]);
        body.push([MIRA_BEVELED_PANEL(T,.085,.025,.076,.012)
          .translate(.333*sx,.013,.188*sz),0x4c3c38]);
        body.push([MIRA_BEVELED_PANEL(T,.076,.074,.025,.007)
          .translate(.303*sx,.576,.191*sz),0x64534b]);
      }
      for(const sz of [-1,1]){
        body.push([MIRA_BEVELED_PANEL(T,.653,.025,.029,.008)
          .translate(0,.188,sz*.171),0x57463d]);
        body.push([MIRA_BEVELED_PANEL(T,.765,.021,.027,.007)
          .translate(0,.735,sz*.205),0x695954]);
      }
      for(const sx of [-1,1]){
        body.push([MIRA_BEVELED_PANEL(T,.031,.028,.392,.007)
          .translate(sx*.365,.739,0),0x6c5750]);
        const x=sx*.365;
        body.push([terraceCord([[x,.673,-.117],[x+sx*.050,.680,-.109],
          [x+sx*.080,.690,-.085],[x+sx*.083,.693,.071],
          [x+sx*.055,.685,.101],[x,.676,.109]],.010,13,6),0x79665a]);
      }
      terraceJoin(g,'Pés, travessas, pega lateral e filetes de ferro',body,metal);
      attach(g,'Fundo maciço para o leito de carvão',
        MIRA_BEVELED_PANEL(T,.646,.038,.344,.022),iron,0,.589);
      const rimShape=shapeOf([[-.378,.741],[-.332,.589],[.332,.589],[.378,.741]]);
      for(const x of [-.233,-.117,0,.117,.233]){
        rimShape.holes.push(new T.Path(polygon(10,.020).slice().reverse()
          .map(([a,b])=>new T.Vector2(x+a,.640+b))));
      }
      const apron=new T.ExtrudeGeometry(rimShape,{depth:.017,bevelEnabled:false,curveSegments:1});
      const vents=[];
      for(const side of [-1,1]){
        vents.push([apron.clone().rotateY(side===1?0:PI).translate(0,0,side*.192),0x57453e]);
      }
      const sideProfile=[[-.202,.741],[-.174,.584],[.174,.584],[.202,.741]];
      for(const side of [-1,1]){
        vents.push([cut(sideProfile,.019).rotateY(side*PI/2).translate(side*.341,0,0),0x65554c]);
      }
      terraceJoin(g,'Quatro chapas com dez entradas de ar',vents,metal);
      const ash=[],heat=[];
      const rng=K.rng(2001);
      for(let i=0;i<38;i++){
        const x=(rng()-.5)*.608,z=(rng()-.5)*.302,y=.620+rng()*.023;
        const scale=.021+rng()*.018;
        ash.push([new T.IcosahedronGeometry(scale,0).scale(1.12,.68,.88).rotateY(rng()*TAU)
          .translate(x,y,z),[0x382f2f,0x4d3f3d,0x372a29,0x6e5651][i%4]]);
        if(i%2===0)heat.push([new T.IcosahedronGeometry(scale*.71,0).scale(.76,.60,1)
          .rotateZ(rng()*TAU).translate(x+.008,y+.011,z),i%4?0xcb3d17:0xf05c22]);
      }
      terraceJoin(g,'Trinta e oito carvões com faces quebradas',ash,metal);
      const coalMat=K.vcol({roughness:.97,emissive:0xce3512,emissiveIntensity:.68});
      terraceJoin(g,'Brasas entre o carvão',heat,coalMat);
      const grid=[];
      for(const z of [-.185,-.074,.038,.164])grid.push([
        new T.CylinderGeometry(.006,.006,.705,8).rotateZ(PI/2).translate(0,.741,z),0x75605a]);
      for(let i=0;i<11;i++)grid.push([new T.CylinderGeometry(.0043,.0043,.392,7)
        .rotateX(PI/2).translate((i-5)*.069,.752,0),0x7a706a]);
      terraceJoin(g,'Grelha de onze barras apoiadas em travessas',grid,metal);
      const skewers=part('Sete espetinhos grelhados',0,0,0,g);
      const foodMat=K.vcol({roughness:.82,emissive:0x8a4f3b,emissiveIntensity:.30});
      const food=[],steel=[];
      for(let i=0;i<7;i++){
        const x=(i-3)*.092;
        steel.push([new T.CylinderGeometry(.0025,.0039,.455,6).rotateX(PI/2)
          .translate(x,.767,.033),0xbb9c87]);
        steel.push([new T.TorusGeometry(.014,.0036,6,12).rotateX(-PI/2)
          .scale(.78,1,1.38).translate(x,.767,.271),0xb89880]);
        for(let j=0;j<4;j++){
          const z=(j-1.5)*.074+.019;
          const main=i%3!==1||j%2===1,color=main?
            [0x985636,0x865036,0x8b4e31,0xae6c42][(i+j)%4]:
            [0x928347,0xbf8242][(i+j)%2];
          const bite=new T.IcosahedronGeometry(.034+(rng()-.5)*.007,1)
            .scale(.84,.68,1.07).rotateY(rng()*TAU).rotateZ(.11*Math.sin(j+i));
          food.push([bite.translate(x,.782,z),color]);
          for(let mark=0;mark<3;mark++){
            food.push([new T.IcosahedronGeometry(.0082,0).scale(.66,.26,1)
              .rotateY(rng()*TAU).translate(x+(rng()-.5)*.031,.803,z-.015+mark*.012),0x5c392c]);
          }
        }
      }
      terraceJoin(skewers,'Hastes de metal com anéis na extremidade',steel,metal);
      terraceJoin(skewers,'Pedaços irregulares com marcas da grelha',food,foodMat);
      const halo=K.halo(x,.732,z,.44,0xff621c,.4);
      halo.name='Halo baixo das brasas';
      K.pool(x,z,1.21,0xff6129,.35).name='Reflexo laranja sob o braseiro';
      const smokes=[];
      for(const dx of [-.231,.018,.235]){
        smokes.push(...steam(x+dx,.81,z+.022,3,0xb8a8a2,.22,.18,1.08));
      }
      for(const [i,p] of smokes.entries())p.s.name='Fumaça fina da grelha '+(i+1);
      K.tick((dt,t)=>{
        coalMat.emissiveIntensity=.49+.16*Math.sin(t*6.7)+.09*Math.sin(t*11.3);
        halo.material.opacity=.24+.09*Math.sin(t*4.3);
      });
      K.colR(x,z,.42);K.slot(x-.9,z+.3,x,z,'bar');K.slot(x,z+.85,x,z,'bar');
    }

    // ------------------------------------------------------------ conversa geral pelo pátio
    [[-2.2, -5.6], [2.2, -5.6], [-7.2, -5.2], [6.8, -2.6], [-6.8, 2.2], [6.8, 2.0], [-2.6, -1.0], [3.0, 5.4], [-7.0, 6.4], [7.6, 7.6], [-4.6, 6.6], [6.4, -7.4]].forEach(([x, z]) => K.slot(x, z, x + (R() - 0.5) * 2, z + (R() - 0.5) * 2, 'talk'));
    for (const [x, z] of [[-6.8, -6.6], [6.8, -6.6], [-6.6, 8.6], [7.4, 8.8], [6.6, -0.6], [-6.6, -0.4]]) candles(x, z, 3, 0, 0.1);

    // Corpos de cera com poço de fusão, escorridos e pavios sob as chamas.
    const candleWax=profile([[0,0],[.030,0],[.036,.007],[.036,.064],[.034,.123],
      [.035,.160],[.038,.187],[.037,.198],[.031,.200],[.027,.194],[.025,.188],
      [.016,.184],[0,.182]],12);
    const waxVertices=candleWax.attributes.position;
    for(let i=0;i<waxVertices.count;i++){
      const x=waxVertices.getX(i),y=waxVertices.getY(i),z=waxVertices.getZ(i),a=Math.atan2(x,z);
      const drips=Math.max(0,Math.cos(3*a+.56))**7*Math.exp(-(((y-.135)/.047)**2));
      const stretch=1+.164*drips;
      waxVertices.setXYZ(i,x*stretch,y,z*stretch);
    }
    candleWax.computeVertexNormals();
    const waxFinish=K.mat(0xe1c2ad,{roughness:.81,emissive:0xbd876f,emissiveIntensity:.32});
    K.inst(candleWax,waxFinish,candleList,{cast:false}).name='Velas com borda irregular e poço de cera';
    const wicks=candleList.map(([x,y,z,a,scale])=>[x,y+.198*scale[1],z,a]);
    K.inst(new T.CylinderGeometry(.0038,.0046,.014,6),K.mat(0x392c37,{roughness:.90}),wicks,
      {cast:false}).name='Pavios no centro das velas do riad';
    const localFlame=profile([[0,0],[.290,.084],[.493,.345],[.466,.677],
      [.341,1.018],[.209,1.337],[.094,1.641],[.024,1.91],[0,2.082]],10);
    const flamePoints=localFlame.attributes.position,flameColors=[];
    const hot=new T.Color(0xffefcf),tip=new T.Color(0xff975f),tint=new T.Color();
    for(let i=0;i<flamePoints.count;i++){
      const x=flamePoints.getX(i),y=flamePoints.getY(i),z=flamePoints.getZ(i);
      flamePoints.setXYZ(i,x+.193*(y/2.082)**2,y,z*.831+.057*Math.sin(y*2.3));
      tint.copy(hot).lerp(tip,(y/2.082)**1.4);
      flameColors.push(tint.r,tint.g,tint.b);
    }
    localFlame.setAttribute('color',new T.Float32BufferAttribute(flameColors,3));
    const glowing=new T.MeshBasicMaterial({vertexColors:true,toneMapped:false});
    for(const flame of flameAt){
      flame.geometry=localFlame;flame.material=glowing;flame.name='Chama sobre pavio do riad';
    }
    const teacup=profile([[0,0],[.018,0],[.021,.005],[.022,.010],[.024,.045],
      [.029,.081],[.029,.090],[.027,.093],[.025,.091],[.025,.080],[.021,.045],
      [.019,.012],[.016,.008],[0,.008]],18);
    const cupRims=K.juntar([
      [new T.TorusGeometry(.0273,.00185,5,18).rotateX(-PI/2).translate(0,.086,0),0xdbb472],
      [new T.TorusGeometry(.0241,.0014,5,18).rotateX(-PI/2).translate(0,.046,0),0xb98b53],
      [new T.TorusGeometry(.0214,.0014,5,18).rotateX(-PI/2).translate(0,.015,0),0xbb8e58],
    ]);
    glassLists.forEach((placements,i)=>{
      if(!placements.length)return;
      K.inst(teacup,K.mat(glassCols[i],{transparent:true,opacity:.62,roughness:.19,
        metalness:.04,side:T.DoubleSide,emissive:glassCols[i],emissiveIntensity:.25}),
        placements,{cast:false}).name='Copos cônicos de chá, cor '+(i+1);
    });
    const allCups=glassLists.flat();
    K.inst(cupRims,teaTrim,allCups,{cast:false}).name='Filetes dourados dos copos de chá';
    const teaSurface=profile([[0,.016],[.018,.016],[.020,.044],[.0226,.060],[.0228,.062],
      [.021,.062],[.0188,.0604],[0,.0604]],16);
    K.inst(teaSurface,K.mat(0xab5c20,{roughness:.28,metalness:.04,emissive:0x6f3715,
      emissiveIntensity:.32}),allCups,{cast:false}).name='Chá âmbar com menisco nos copos';

    K.tick((dt, t) => { for (const e of steamList) { const u = (t * 0.35 + e.ph) % 1; e.s.position.set(e.x + Math.sin(u * 6 + e.ph * 9) * 0.05, e.y + u * e.rise, e.z); e.s.scale.setScalar(e.sc * (1 + u * 2)); e.s.material.opacity = e.off ? 0 : e.op * Math.sin(u * PI); } });

    // Casas, terraços e varais em torno do riad.
    const medina=part('Quarteirões da medina em torno do riad');
    const roofM=K.mat(0x5e4035,{roughness:.96,emissive:0x3e2e2f,emissiveIntensity:.24});
    const roofM2=K.mat(0x574039,{roughness:.96,emissive:0x3e2c30,emissiveIntensity:.24});
    const wallStone=K.vcol({roughness:.94,emissive:0x735452,emissiveIntensity:.36});
    const facadeTints=[0xa66b56,0xa5705b,0x985b4f,0xb88770,0xa56253,0x90564a];
    const medWindow=K.mat(0xbc8051,{roughness:.87,emissive:0xe09051,emissiveIntensity:.38});
    const urbanOpening=(x,y,w,h,lobes=0)=>{
      const pts=[[x-w/2,y],[x+w/2,y]];
      for(let i=0;i<=12;i++){
        const a=i*PI/12,r=lobes?1-.078*Math.sin(a*lobes)**2:1;
        pts.push([x+Math.cos(a)*w*.5*r,y+h-w*.5+Math.sin(a)*w*.5*r]);
      }
      return pts;
    };
    const urbanPanel=(rect,holes,depth)=>{
      const s=shapeOf(rect);
      for(const outline of holes)s.holes.push(new T.Path(outline.map(p=>new T.Vector2(...p))));
      return new T.ExtrudeGeometry(s,{depth,bevelEnabled:false,curveSegments:1});
    };
    const urbanRoof=(w,d,thick)=>MIRA_BEVELED_PANEL(T,w,thick,d,Math.min(.054,thick*.23));
    const dishes=[],tanks=[],rims=[],pots=[],bushes=[],clothes=[],medinaRoofs=[];
    const rainChutes=[],roofBands=[],nearTiles=[];
    const facade=(k,span,h,offs,tint,compact)=>{
      const panes=[],walls=[],shade=[];
      const v=K.rng(6391+k);
      const h1=h*.58,openings=[];
      const bays=compact?2:span>6?3:2,portal=!compact&&k%3===0;
      for(let i=0;i<bays;i++){
        const x=(i-(bays-1)*.5)*span*.68/bays+(v()-.5)*.29;
        openings.push([x,h1+(v()-.5)*.21,.49+v()*.22,Math.min(1.02,h*.21)+v()*.12]);
        if(h>6.6&&!compact&&(!portal||Math.abs(x+.14)>.82||h*.275>2.08)){
          openings.push([x,h*.275,.46,.78]);
        }
      }
      if(portal)openings.push([-.14,.07,.93,1.91]);
      const gaps=openings.map(([x,y,w,h])=>urbanOpening(x,y,w,h));
      const rect=[[-span*.5,0],[span*.5,0],[span*.5,h],[-span*.5,h]];
      walls.push([urbanPanel(rect,gaps,.19).translate(0,0,offs-.19),tint]);
      const frameColor=new T.Color(tint).lerp(new T.Color(0xd2ab83),.40);
      for(const [i,[x,y,w,height]] of openings.entries()){
        const door=portal&&i===openings.length-1;
        shade.push([urbanPanel(urbanOpening(x,y+.011,w*.958,height-.017),[],.021)
          .translate(0,0,offs-.162),door?0x684446:0x4c3438]);
        const arch=urbanOpening(x,y-.038,w+.138,height+.137);
        const inset=urbanOpening(x,y-.009,w+.016,height+.021);
        walls.push([urbanPanel(arch,[inset],.091).translate(0,0,offs-.006),frameColor]);
        if(!door){
          walls.push([urbanRoof(w+.21,.231,.092).translate(x,y-.036,offs+.035),frameColor]);
          for(let j=-1;j<=1;j++)walls.push([new T.BoxGeometry(.037,height*.63,.025)
            .translate(x+j*w*.232,y+height*.39,offs-.073),0x70534b]);
          if((i+k)%3===1)panes.push([new T.BoxGeometry(w*.78,height*.62,.018)
            .translate(x,y+height*.37,offs-.120),0xd39b64]);
        }else{
          walls.push([new T.BoxGeometry(.021,height*.74,.029).translate(x,y+height*.395,offs-.119),0x483438]);
          walls.push([new T.BoxGeometry(w*.74,.075,.030).translate(x,y+.24,offs-.096),0x795145]);
        }
      }
      walls.push([urbanRoof(span+.04,.22,.095).translate(0,h-.238,offs+.031),frameColor]);
      for(let i=0;i<9;i++){
        const x=(v()-.5)*span*.84,y=.28+v()*(h-.7);
        if(openings.some(([u,l,w,h])=>Math.abs(x-u)<w*.68&&y>l-.1&&y<l+h+.1))continue;
        walls.push([new T.BoxGeometry(.16+v()*.25,.034+v()*.03,.014)
          .translate(x,y,offs+.005),new T.Color(tint).multiplyScalar(.94+v()*.13)]);
      }
      return {shell:walls.concat(shade),panes};
    };
    const clothMaterial=color=>K.mat(color,{side:T.DoubleSide,roughness:.93,
      emissive:0x805a61,emissiveIntensity:.32});
    const laundryForm=i=>{
      const w=.51-(i%2)*.08,l=.65-(i%2)*.068;
      let geometry;
      if(i===1||i===3){
        geometry=new T.ShapeGeometry(shapeOf([[-w*.42,0],[w*.42,0],[w*.48,-.10],
          [w*.5,-.23],[w*.29,-.31],[w*.25,-l],[-w*.25,-l],
          [-w*.29,-.31],[-w*.5,-.22],[-w*.49,-.11]]));
      }else{
        geometry=new T.PlaneGeometry(w,l,8,5).translate(0,-l*.5,0);
      }
      const p=geometry.attributes.position;
      for(let j=0;j<p.count;j++){
        const x=p.getX(j),y=p.getY(j),a=-y/l;
        p.setXYZ(j,x,y+.028*Math.sin(x*17+i)*a,.124*Math.sin(x*18+i)*a*.60+.037*a*a);
      }
      geometry.computeVertexNormals();return geometry;
    };
    let buildingIndex=0;
    const block=(x0,x1,z0,z1,top,o={})=>{
      const w=x1-x0,d=z1-z0,h=top+4.2,x=(x0+x1)*.5,z=(z0+z1)*.5;
      const m=o.m||pk(medMats),roof=R()<.5?roofM:roofM2;
      const id=++buildingIndex,tint=facadeTints[Math.max(0,medMats.indexOf(m))];
      const near=Math.abs(x)<27&&z>-20&&z<21&&h>3.1;
      const house=part('Casa da medina '+id,x,-4.20,z,medina);
      medinaRoofs.push({x0,x1,z0,z1,top});
      if(near){
        const shell=[],lights=[];
        for(let side=0;side<4;side++){
          const face=facade(id*4+side,side%2?d:w,h,(side%2?w:d)*.5,tint,side===2);
          const turn=side*PI/2;
          for(const [shape,c] of face.shell)shell.push([shape.rotateY(turn),c]);
          for(const [shape,c] of face.panes)lights.push([shape.rotateY(turn),c]);
        }
        terraceJoin(house,'Fachadas com vãos e molduras de adobe',shell,wallStone);
        if(lights.length)terraceJoin(house,'Luz atrás das grades da fachada',lights,medWindow);
        attach(house,'Laje chanfrada do terraço',urbanRoof(w+.045,d+.04,.108),roof,0,h-.044);
        nearTiles.push([x,top+.026,z,0,[w-.235,1,d-.227]]);
      }else{
        attach(house,'Volume de taipa da casa',new T.BoxGeometry(w,h,d),[m,m,roof,roof,m,m],0,h*.5);
        roofBands.push([new T.BoxGeometry(w+.073,.157,d+.078).translate(x,top-.090,z),tint]);
      }
      if(o.rim!==false&&top+.35<(o.max??99)){
        for(const [px,pz,ww,dd] of [[x,z0+.086,w,.166],[x,z1-.086,w,.166],
          [x0+.086,z,.166,d],[x1-.086,z,.166,d]]){
          rims.push([px,top+.16,pz,0,[ww,.32,dd]]);
          roofBands.push([new T.BoxGeometry(ww+.025,.055,dd+.025).translate(px,top+.315,pz),tint]);
        }
      }
      if(near)rainChutes.push([new T.BoxGeometry(.12,.108,.43)
        .translate(x-.30*w,top-.126,z1+.072),0x875c48]);
      if(o.props===false)return;
      if(R()<.6)dishes.push([x0+.6+R()*(w-1.2),top+.005,z0+.6+R()*(d-1.2),R()*6,.8+R()*.4]);
      if(R()<.5)tanks.push([x0+.7+R()*(w-1.4),top+.005,z0+.7+R()*(d-1.4),0,1]);
      if(R()<.6){
        const px=x0+.5+R()*(w-1),pz=z0+.5+R()*(d-1);
        pots.push([px,top,pz]);bushes.push([px,top+.319,pz,R()*6,.8+R()*.5]);
      }
      if(o.laundry&&w>2.5&&d>2.5){
        const ax=x0+.50,bx=x1-.50,zz=z0+.50+R()*(d-1),yy=top+1.1;
        const line=part('Varal de terraço '+(clothes.length/4+1),0,0,0,medina);
        const cord=[],ropeAt=u=>yy-.43*u*(1-u);
        for(const px of [ax,bx]){
          cord.push([profile([[0,0],[.061,0],[.060,.049],[.033,.081],
            [.023,1.052],[.029,1.093],[.013,1.122],[0,1.126]],10)
            .translate(px,top,zz),0x806359]);
        }
        cord.push([terraceCord(Array.from({length:13},(_,i)=>[ax+(bx-ax)*i/12,ropeAt(i/12),zz]),
          .010,14,5),0x977b65]);
        terraceJoin(line,'Mastros torneados e corda tensionada',cord,wallStone);
        for(let i=0;i<4;i++){
          const u=(i+.5)/4,x=ax+(bx-ax)*u,hinge=part('Tecido preso ao varal '+(i+1),x,ropeAt(u),zz,line);
          attach(hinge,'Peça com dobra no caimento',laundryForm(i),
            clothMaterial(pk([0xf2e6c8,0xc8322f,0x2a5aa8,0xe0a020,0x1aa0a0,0xb0207a])));
          const pins=[];
          for(const x of [-.121,.121])pins.push([new T.BoxGeometry(.029,.092,.038).translate(x,.015,.012),0xb89372]);
          terraceJoin(hinge,'Par de pregadores de madeira',pins,wallStone);
          clothes.push(hinge);
        }
      }
      if(o.kiosk){
        const kiosk=part('Acesso de terraço em taipa',x0+1,top,z0+1,medina);
        const geom=[];
        geom.push([urbanRoof(1.50,1.49,.127).translate(0,2.026,0),tint]);
        geom.push([urbanPanel([[-.70,0],[.70,0],[.70,1.97],[-.70,1.97]],
          [urbanOpening(0,.075,.72,1.42)],.145).translate(0,0,.562),tint]);
        geom.push([new T.BoxGeometry(1.38,1.96,1.28).translate(0,.99,-.075),tint]);
        geom.push([urbanRoof(1.038,.495,.153).translate(0,.072,.792),0x906950]);
        terraceJoin(kiosk,'Parede vazada e beiral do acesso ao terraço',geom,wallStone);
        attach(kiosk,'Porta de ripas recuada',urbanPanel(urbanOpening(0,.087,.688,1.386),[],.034),
          doorMat,0,0,.601);
      }
    };
    block(-21.5,-15.1,-13,-4.6,3,{max:3.5,laundry:true});block(-21.5,-15.1,-4.2,2.8,2.2,{max:3.5,laundry:true});block(-21.5,-17,2.8,5.8,1.4,{max:3.5,laundry:true});block(-21.5,-15.1,6.2,12,2.7,{max:3.5,laundry:true});
    block(-26.5,-21.9,-13,-1,.9,{kiosk:true});block(-26.5,-21.9,-.6,12,.4,{kiosk:true});
    block(15.1,21.5,-13,-3.2,3.2,{max:3.5,laundry:true});block(15.1,21.5,-2.8,4.2,2,{max:3.5,laundry:true});block(15.1,21.5,4.6,12,2.6,{max:3.5,laundry:true});
    block(21.9,26.5,-13,2,.6,{kiosk:true});block(21.9,26.5,2.4,12,1.2,{kiosk:true});
    attach(medina,'Pavimento de lajotas do terraço baixo',urbanRoof(4,1.8,.043),roofM,-19.3,1.422,4.3);
    for(const sx of [-1,1])for(let z=-16;z<16;z+=5+R()*2){
      const x0=sx<0?-38+R()*2:27+R()*1.5,x1=sx<0?-27-R()*1.5:37+R()*2;
      block(Math.min(x0,x1),Math.max(x0,x1),z,z+4.6+R()*1.5,5+R()*6,{rim:true});
    }
    for(let z=11;z<46;z+=4.5+R()*2.5)for(let x=-46;x<46;x+=5+R()*3){
      if(Math.abs(x+3)<7&&z>42)continue;
      const far=z>34,top=far?-1+R()*4:-3.4+R()*3.6;
      block(x,x+4+R()*2.5,z,z+3.6+R()*2,Math.min(top,far?3:.4),
        {kiosk:!far&&R()<.15&&top< -1,props:z<30});
    }
    for(let z=-14.5;z> -44;z-=5+R()*3)for(let x=-44;x<44;x+=5.5+R()*3){
      if(x> -46&&x< -34&&z< -30)continue;
      block(x,x+4.5+R()*2.5,z-4-R()*2,z,6+R()*7+(z< -25?2:0),{rim:z> -25,props:z> -20});
    }
    K.inst(new T.BoxGeometry(1,1,1),K.mat(0x9c6957,{roughness:.96,emissive:0x5d4645,emissiveIntensity:.35}),
      rims,{parent:medina,cast:false}).name='Muretas dos terraços da medina';
    terraceJoin(medina,'Coroamentos de taipa e bordas das lajes',roofBands,wallStone);
    terraceJoin(medina,'Bicas de escoamento sob os terraços',rainChutes,wallStone);

    const tileMap=K.canvasTex(256,256,(brush,w,h)=>{
      const r=K.rng(7991),step=32;
      brush.fillStyle='#594540';brush.fillRect(0,0,w,h);
      for(let j=0;j<8;j++)for(let i=-1;i<8;i++){
        const x=i*step+(j%2)*16,z=j*step;
        const color=['#826452','#775b4c','#7c6256','#6f5248','#8c6e5d'][Math.floor(r()*5)];
        brush.fillStyle=color;brush.fillRect(x+1,z+1,step-1.4,step-1.6);
        for(let k=0;k<9;k++){
          brush.fillStyle=k%2?'rgba(205,155,117,.10)':'rgba(54,34,30,.16)';
          brush.fillRect(x+2+r()*(step-5),z+2+r()*(step-5),.8+r()*1.9,.6+r()*.7);
        }
      }
    });
    const bakedTile=K.texMat(tileMap,{roughness:.95,emissive:0x6d4b46,emissiveIntensity:.21});
    K.inst(new T.PlaneGeometry(1,1).rotateX(-PI/2),bakedTile,nearTiles,{parent:medina,cast:false})
      .name='Lajotas desencontradas dos terraços próximos';
    const equipment=part('Equipamentos apoiados nos telhados',0,0,0,medina);
    const bowls=profile([[0,-.094],[.075,-.087],[.158,-.069],[.234,-.038],
      [.301,-.010],[.333,.023],[.335,.030],[.307,.003],[.236,-.025],
      [.158,-.055],[.072,-.073],[0,-.078]],14).rotateX(1.07).translate(0,.55,0);
    const metal=K.vcol({roughness:.58,metalness:.37,emissive:0x645b66,emissiveIntensity:.24});
    const aerial=K.juntar([[bowls,0xa3938a],
      [profile([[0,0],[.134,0],[.139,.024],[.096,.047],[.034,.065],[.025,.538],[0,.544]],10),0x826d66],
      [terraceCord([[0,.473,0],[.010,.512,.161],[.015,.597,.252]],.018,7,5),0x857474],
      [new T.CylinderGeometry(.032,.039,.113,9).rotateX(PI/2).translate(.016,.60,.221),0x555058]]);
    K.inst(aerial,metal,dishes,{parent:equipment,cast:false}).name='Antenas parabólicas com braço receptor';
    const reservoir=K.juntar([[profile([[0,.082],[.264,.082],[.299,.112],[.316,.169],
      [.316,.612],[.304,.688],[.269,.713],[.168,.739],[.155,.752],[.102,.752],[0,.754]],16),0x43667d],
      [profile([[0,0],[.272,0],[.281,.031],[.281,.079],[.273,.104],[0,.106]],12),0x77605d],
      [new T.CylinderGeometry(.117,.127,.041,12).translate(0,.755,0),0x52687a],
      ...[.156,.233,.332,.432,.532,.621].map(y=>[new T.TorusGeometry(.312,.013,4,17)
        .rotateX(-PI/2).translate(0,y,0),0x58758a]),
      [terraceCord([[.278,.152,0],[.368,.116,0],[.375,.021,0]],.014,7,5),0x6f8390]]);
    K.inst(reservoir,metal,tanks,{parent:equipment,cast:false}).name='Reservatórios estriados sobre plintos';
    K.inst(profile([[0,0],[.108,0],[.116,.014],[.129,.072],[.171,.213],[.184,.278],
      [.183,.304],[.167,.306],[.158,.280],[.148,.228],[.096,.042],[0,.038]],15),M.terracotta,pots,
    {parent:equipment,cast:false}).name='Vasos de terracota com paredes internas';
    const leaves=[];
    for(let i=0;i<16;i++){
      const a=i*2.399,r=.12+.091*Math.sin(i*.724)**2,y=.045+.077*(i%7);
      leaves.push([new T.IcosahedronGeometry(.117,0).scale(1,.65,1.31).rotateY(a)
        .translate(Math.cos(a)*r,y,Math.sin(a)*r),[0x465a43,0x565f46,0x535342][i%3]]);
    }
    K.inst(K.juntar(leaves),wallStone,bushes,{parent:equipment,cast:false}).name='Copas irregulares dos vasos de terraço';
    K.tick((dt,t)=>clothes.forEach((c,i)=>{c.rotation.x=.17*Math.sin(t*1.44+i*.37);}));
    attach(medina,'Solo contínuo da medina',new T.PlaneGeometry(1000,980).rotateX(-PI/2),
      K.mat(0x382a27,{roughness:1}),0,-4.24,-73);

    const backBlocks=[],cityRng=K.rng(63149);
    for(const [row,z] of [-49,-63,-78,-93,-108].entries()){
      for(let x=-82+(row%2)*4;x<84;x+=7.2+cityRng()*3.4){
        if(z< -94&&x> -50&&x<14)continue;
        const w=5.6+cityRng()*2.2,d=6.2+cityRng()*3.2,h=3.1+cityRng()*4.1;
        const face=[0x78594c,0x896356,0x6a514b,0x815c52][Math.floor(cityRng()*4)];
        const shade=new T.Color(face).multiplyScalar(.78);
        backBlocks.push([new T.BoxGeometry(w,h,d).translate(x,-4.2+h*.5,z),face],
          [new T.BoxGeometry(w+.095,.145,d+.094).translate(x,-4.2+h,z),shade]);
        if(row<3){
          const e=.51+cityRng()*.62;
          backBlocks.push([new T.BoxGeometry(w*.31,e,d*.37).translate(x-.18*w,-4.2+h+e*.5,z-.21*d),face]);
        }
      }
    }
    terraceJoin(medina,'Quadras baixas ao fundo entre a medina e a Koutoubia',backBlocks,wallStone);

    const grove=part('Seis palmeiras ao redor da medina');
    const palm=(x,z,y,h,index)=>{
      const g=part('Palmeira de copa pinada '+index,x,y,z,grove);
      const bend=[Math.sin(index*2.3)*.79,Math.cos(index*1.1)*.74];
      const trunk=u=>[bend[0]*u*u,h*u,bend[1]*u*u];
      const stem=[[terraceCord(Array.from({length:9},(_,i)=>trunk(i/8)),.151,16,9),0x8d6c53]];
      for(let j=1;j<=16;j++){
        const u=j/17;
        stem.push([new T.TorusGeometry(.151,.022,5,9).rotateX(-PI/2)
          .translate(...trunk(u)),j%2?0x837253:0x705440]);
      }
      terraceJoin(g,'Tronco curvo e cicatrizes do estipe',stem,wallStone);
      const canopy=[];
      for(let i=0;i<11;i++){
        const a=(i*2.399+index*.7)%TAU,reach=2.07+.83*Math.sin(i*1.17)**2,rise=.40+i%3*.26;
        const leaf=u=>[bend[0]+Math.cos(a)*reach*u,h+rise*Math.sin(PI*u)-.63*u*u,
          bend[1]+Math.sin(a)*reach*u];
        canopy.push([terraceCord(Array.from({length:8},(_,j)=>leaf(j/7)),.020,9,4),0x72754e]);
        for(let j=0;j<12;j++){
          const u=(j+2)/15,f=Math.sin(PI*u),v=leaf(u);
          for(const dir of [-1,1]){
            const w=(.11+.49*f)*dir,dx=-Math.sin(a)*w,dz=Math.cos(a)*w;
            const q=leaf(Math.min(1,u+.080));
            const p=[q[0]+dx,q[1]-.16*f,q[2]+dz];
            const mid=[(v[0]+p[0])*.5-.05*Math.cos(a),(v[1]+p[1])*.5+.058,p[2]*.52+v[2]*.48];
            const geo=new T.BufferGeometry();
            geo.setAttribute('position',new T.Float32BufferAttribute([...v,...mid,...p,
              ...v,...p,mid[0]+.10*Math.cos(a),mid[1]-.03,mid[2]+.10*Math.sin(a)],3));
            geo.computeVertexNormals();
            canopy.push([geo,[0x52664f,0x61724f,0x4f614b,0x78815c][(i+j)%4]]);
          }
        }
      }
      terraceJoin(g,'Onze frondes com folíolos e nervuras',canopy,K.vcol({side:T.DoubleSide,
        roughness:.88,emissive:0x4d6755,emissiveIntensity:.40}));
    };
    [[-30,18,9],[31,22,10],[-18,-22,14],[16,-26,15],[-46,-70,12],[-35,-82,13]]
      .forEach(([x,z,h],i)=>palm(x,z,-4.2,h,i+1));

    // Cegonhas-brancas no coroamento de taipa atrás do riad.
    {
      const x=6.5,z=-17.5,y=15.2,rc=K.rng(9091);
      const refuge=part('Ruína de taipa e ninho de cegonhas',x,y,z);
      const earth=K.vcol({roughness:.94,emissive:0x734c3e,emissiveIntensity:.41});
      const timber=K.vcol({roughness:.98,emissive:0x5d4535,emissiveIntensity:.33});
      const ruin=[],crumble=[];
      const grass=K.mat(0x674e37,{emissive:0x4e3a29,emissiveIntensity:.45,roughness:1,side:T.DoubleSide});
      const stone=(a,b,c)=>MIRA_BEVELED_PANEL(T,a,b,c,Math.min(a,b,c)*.16);
      ruin.push([stone(1.33,19.78,1.32).translate(0,-9.78,0),0x7c5243]);
      for(let side=0;side<4;side++){
        const angle=side*PI/2;
        const edge=[[-.755,-19.40],[.755,-19.40],[.745,.096],[.705,.152],[.237,.145],
          [-.129,.092],[-.279,.151],[-.591,.142],[-.743,.096]];
        const sockets=[[-.246,-.74],[.372,-1.65],[-.324,-3.43]].map(([a,b])=>
          [[a-.11,b-.093],[a+.10,b-.084],[a+.10,b+.072],[a-.11,b+.089]]);
        ruin.push([urbanPanel(edge,sockets,.155).translate(0,0,.662).rotateY(angle),
          [0xb17d60,0xb37e61,0xa47361,0xaa785d][side]]);
        for(let row=0;row<10;row++){
          const h=-.68-row*1.87,a=(rc()-.5)*.65;
          ruin.push([stone(1.36+rc()*.18,.025+rc()*.036,.047)
            .translate(a*.07,h,.818).rotateY(angle),row%3?0xab785e:0xbe8c70]);
        }
        for(let i=0;i<9;i++){
          const a=-.61+i*.153,h=.105+rc()*.102;
          if((i+side)%5===1)continue;
          const block=stone(.126+rc()*.047,h,.207+rc()*.097)
            .rotateZ((rc()-.5)*.19).translate(a,.13+h*.48,.659).rotateY(angle);
          crumble.push([block,[0xc09373,0xb37c60,0xa77963,0xc19980][(i+side)%4]]);
        }
      }
      terraceJoin(refuge,'Taipa com juntas e cavidades de andaime',ruin,earth);
      terraceJoin(refuge,'Tijolos quebrados no coroamento',crumble,earth);

      const nest=part('Ninho de ramos entrelaçados',0,.154,0,refuge);
      const cup=profile([[0,.124],[.49,.112],[.69,.165],[.808,.222],[.824,.263],[.792,.272],
        [.734,.221],[.546,.178],[.27,.164],[0,.172]],24);
      attach(nest,'Leito côncavo de palha e terra',cup,grass);
      const branches=[],lining=[],sticks=[0x75583e,0x91775a,0x9b795d,0x5d482f,0x806044];
      for(let j=0;j<72;j++){
        const a=j*2.39996,span=.29+rc()*.37,rad=.69+rc()*.211;
        const curve=Array.from({length:5},(_,i)=>{
          const theta=a+(i/4-.5)*span;
          const r=rad+.039*Math.cos(i*1.84+j*.3)+rc()*.035;
          return [Math.cos(theta)*r,.098+rc()*.261+.025*Math.sin(i*1.68),Math.sin(theta)*r];
        });
        branches.push([terraceCord(curve,.011+rc()*.016,7,5),sticks[j%sticks.length]]);
        if(j%6===0){
          const b=curve[3],end=[b[0]*1.20,b[1]+.09+rc()*.10,b[2]*1.26];
          branches.push([terraceCord([curve[2],b,end],.009+rc()*.006,5,5),sticks[(j+2)%sticks.length]]);
        }
        if(j<65){
          const r=Math.sqrt(rc())*.66,b=a+.32,s=.025+rc()*.072;
          const h=.174+.122*(r/.74)**2;
          lining.push([terraceCord([[r*Math.cos(a),h,r*Math.sin(a)],
            [(r+s)*Math.cos(b),h+.028,(r+s)*Math.sin(b)],
            [(r+s*.8)*Math.cos(b+.20),h+.013,(r+s*.8)*Math.sin(b+.20)]],
          .004+rc()*.003,4,4),[0xb49463,0x91754e,0xc1a47b][j%3]]);
        }
      }
      terraceJoin(nest,'Ramos e forquilhas do cesto',branches,timber);
      terraceJoin(nest,'Forro de palhas sobre a cavidade',lining,timber);

      const feathers=K.vcol({roughness:.89,side:T.DoubleSide,emissive:0xa5968b,emissiveIntensity:.19});
      const bill=K.vcol({roughness:.64,emissive:0x8a3a28,emissiveIntensity:.44});
      const white=0xece6db,offWhite=0xd3d0c1,black=0x29262b;
      const oval=(a,b,c)=>new T.SphereGeometry(1,12,8).scale(a,b,c);
      const layer=(start,end,width,bow=0,side=0)=>{
        const d=new T.Vector3().fromArray(end).sub(new T.Vector3().fromArray(start));
        const across=side?new T.Vector3(0,-d.z,d.y).normalize():new T.Vector3(-d.z,0,d.x).normalize();
        const position=[],indices=[];
        for(const [i,[t,w]] of [[0,.25],[.20,.82],[.47,1],[.75,.91],[.93,.55],[1,.045]].entries()){
          const center=new T.Vector3().fromArray(start).addScaledVector(d,t);
          if(side)center.x+=side*Math.sin(t*PI)*bow;
          else center.y+=Math.sin(t*PI)*bow;
          for(const u of [-1,0,1]){
            const p=center.clone().addScaledVector(across,u*width*w);
            if(side)p.x-=side*Math.abs(u)*width*.17*w;
            else p.y-=Math.abs(u)*width*.17*w;
            position.push(...p.toArray());
          }
          if(i===0)continue;
          for(let j=0;j<2;j++){
            const k=(i-1)*3+j;
            indices.push(k,k+3,k+1,k+1,k+3,k+4);
          }
        }
        const g=new T.BufferGeometry();
        g.setAttribute('position',new T.Float32BufferAttribute(position,3));g.setIndex(indices);
        g.computeVertexNormals();return g;
      };
      const shaft=(points,r=.015)=>terraceCord(points,r,7,5);
      const folded=(side)=>{
        const parts=[[oval(.057,.101,.189).translate(side*.025,.011,-.113),offWhite]];
        for(let i=0;i<9;i++){
          const length=.304+i*.015,px=side*(.074+i*.002),h=.050-i*.012;
          parts.push([layer([px,h,-.172-i*.006],[side*(.051+i*.004),h-.039,-length],.024,.010,side),black]);
        }
        for(let i=0;i<7;i++){
          const h=.077-i*.017;
          parts.push([layer([side*.076,h,-.010-i*.015],[side*(.079+i*.003),h-.035,-.238-i*.011],
            .022,.019,side),i%3?white:offWhite]);
        }
        return parts;
      };
      const neckFinish=K.mat(white,{roughness:.89,emissive:0xa5968b,emissiveIntensity:.19});
      const softNeck=(neck,throat)=>{
        const rings=20,sides=9,row=sides+1,faces=[];
        const coordinates=new Float32Array((rings+1)*row*3),normals=new Float32Array(coordinates.length);
        for(let j=0;j<rings;j++)for(let i=0;i<sides;i++){
          const a=j*row+i;
          faces.push(a,a+row,a+1,a+1,a+row,a+row+1);
        }
        const shape=new T.BufferGeometry();
        const points=new T.BufferAttribute(coordinates,3).setUsage(T.DynamicDrawUsage);
        const radial=new T.BufferAttribute(normals,3).setUsage(T.DynamicDrawUsage);
        shape.setAttribute('position',points);shape.setAttribute('normal',radial);shape.setIndex(faces);
        const mesh=attach(neck,'Pescoço contínuo com duas articulações',shape,neckFinish);
        mesh.frustumCulled=false;
        const circle=Array.from({length:row},(_,i)=>[Math.cos(i*TAU/sides),Math.sin(i*TAU/sides)]);
        const lower=new T.CubicBezierCurve(new T.Vector2(-.071,.012),new T.Vector2(.068,.078),
          new T.Vector2(),new T.Vector2(.243,-.023));
        const upper=new T.CubicBezierCurve(lower.v3,new T.Vector2(),new T.Vector2(),new T.Vector2());
        const axis=new T.Vector2(),center=new T.Vector2(),tangent=new T.Vector2();
        let previousAngle=NaN;
        const update=()=>{
          const a=throat.rotation.x;
          if(a===previousAngle)return;
          previousAngle=a;
          const b=a*.63-.15,cs=Math.cos(a),sn=Math.sin(a);
          axis.set(Math.cos(b),Math.sin(b));
          lower.v2.copy(lower.v3).addScaledVector(axis,-.079);
          upper.v1.copy(lower.v3).addScaledVector(axis,.072);
          upper.v2.set(.163*cs-.007*sn,.163*sn+.007*cs).add(lower.v3);
          upper.v3.set(.222*cs-.037*sn,.222*sn+.037*cs).add(lower.v3);
          for(let j=0;j<=rings;j++){
            const u=j/rings,t=u<.5?u*2:u*2-1;
            const curve=u<.5?lower:upper;
            curve.getPoint(t,center);curve.getTangent(t,tangent);
            const radius=u<.5?.082-.033*T.MathUtils.smoothstep(u,0,.5):.049-.007*(u-.5)*2;
            for(const [i,[cx,cy]] of circle.entries()){
              const k=j*row+i,ny=-tangent.y*cy,nz=tangent.x*cy;
              points.setXYZ(k,radius*cx,center.x+radius*ny,center.y+radius*nz);
              radial.setXYZ(k,cx,ny,nz);
            }
          }
          points.needsUpdate=true;radial.needsUpdate=true;
        };
        update();return update;
      };
      const stork=(name,dx,yaw,flight)=>{
        const bird=part(name,x+dx,y+.333,z-.025);
        bird.rotation.y=yaw;
        bird.scale.setScalar(1.38);
        const body=part('Corpo da cegonha',0,.445,0,bird);
        const trunk=[
          [oval(.168,.166,.320).translate(0,.017,-.035),white],
          [oval(.148,.142,.174).rotateX(-.39).translate(0,.019,.151),0xe8e0d4],
        ];
        for(let i=-3;i<=3;i++)trunk.push([layer([i*.022,.028,-.207],[i*.028,-.047,-.431+Math.abs(i)*.018],
          .024,.010),i%2?0xd2ccbd:white]);
        terraceJoin(body,'Peito, ventre e sete penas da cauda',trunk,feathers);
        const neck=part('Base articulada do pescoço',0,.10,.184,body);
        const throat=part('Articulação alta do pescoço',0,.243,-.023,neck);
        const bendNeck=softNeck(neck,throat);
        const head=part('Cabeça articulada da cegonha',0,.207,.035,throat);
        const details=[[oval(.061,.070,.091).translate(0,.016,.030),white]];
        for(const side of [-1,1]){
          details.push([oval(.012,.019,.023).translate(side*.052,.030,.073),0xb57152],
            [oval(.007,.011,.012).translate(side*.060,.031,.071),0x271e20],
            [oval(.0028,.0033,.0034).translate(side*.065,.035,.075),0xf1c6a0]);
        }
        terraceJoin(head,'Cabeça com dois olhos e pálpebras',details,feathers);
        const mandible=(upper)=>{
          const g=part(upper?'Maxila superior':'Mandíbula móvel',0,upper?.014:-.005,.091,head);
          const shape=profile([[.022,0],[.022,.036],[.017,.092],[.011,.174],[.004,.238],
            [0,upper?.260:.248]],10).scale(1,1,upper?.58:.40).rotateX(PI/2);
          const bits=[[shape,upper?0xc85536:0xa94736]];
          if(upper)for(const side of [-1,1])bits.push([oval(.003,.003,.011)
            .translate(side*.018,.002,.049),0x703b2f]);
          terraceJoin(g,upper?'Bico longo com duas narinas':'Ponta cônica da mandíbula',bits,bill);
          return g;
        };
        mandible(true);
        const jaw=mandible(false);
        const legs=[-1,1].map(side=>{
          const upper=part(side<0?'Perna esquerda da cegonha':'Perna direita da cegonha',side*.069,-.105,.034,body);
          const knee=part('Junta do tarso',0,-.164,-.053,upper);
          const foot=part('Pé com quatro dedos',0,-.175,.017,knee);
          terraceJoin(upper,'Tíbia avermelhada',[[shaft([[0,.035,.020],[0,-.061,-.013],[0,-.164,-.053]],.018),0xad624c]],bill);
          terraceJoin(knee,'Tarso e articulação',[
            [oval(.020,.023,.019),0xa65b49],
            [shaft([[0,.006,0],[0,-.062,-.008],[0,-.175,.017]],.012),0xce7457],
          ],bill);
          const toes=[];
          for(const [i,a] of [-.58,-.03,.52,PI-.38].entries()){
            const len=i===3?.043:.085-i*.009;
            const tx=Math.sin(a)*len,tz=Math.cos(a)*len;
            toes.push([shaft([[0,.008,0],[tx*.55,.002,tz*.58],[tx,-.005,tz]],.006),0xb66b54],
              [shaft([[tx*.89,-.003,tz*.90],[tx*1.15,-.006,tz*1.14],[tx*1.19,-.010,tz*1.19]],.0036),0x674036]);
          }
          terraceJoin(foot,'Dedos separados com unhas',toes,bill);
          return {upper,knee,foot};
        });
        const wings=[-1,1].map(side=>{
          const shoulder=part(side<0?'Ombro esquerdo da cegonha':'Ombro direito da cegonha',side*.128,.051,.088,body);
          const resting=terraceJoin(shoulder,'Asa recolhida com coberturas brancas',folded(side),feathers);
          if(!flight)return {side,shoulder,resting};
          const inner=part('Asa aberta no ombro',0,0,0,shoulder);
          const distal=part('Ponta articulada no punho',side*.642,-.025,-.058,inner);
          const middle=[[layer([0,.028,.036],[side*.70,.005,-.047],.168,.034),white]];
          for(let i=0;i<11;i++){
            const k=.077+i*.052;
            middle.push([layer([side*k,-.021+i*.0029,.050-i*.005],
              [side*(k+.099),-.037+i*.0029,-.279+i*.006],.050,.014),
              i%3?black:0x38343a]);
            middle.push([layer([side*k,.045+i*.0017,.106-i*.008],
              [side*(k+.071),.034+i*.0017,-.129-i*.004],.049,.013),
              i%3?white:offWhite]);
          }
          terraceJoin(inner,'Onze secundárias e coberturas',middle,feathers);
          const tips=[[layer([0,.011,.064],[side*.447,-.018,-.048],.132,.022),white]];
          for(let i=0;i<9;i++){
            const h=i/8,start=side*(.011+h*.291);
            tips.push([layer([start,-.019+i*.0026,.083-h*.138],
              [side*(.493+h*.271),-.034+i*.0026,-.294+h*.321],.033+h*.008,.015),i%3?black:0x353239]);
            tips.push([layer([start,.038+i*.0016,.128-h*.112],
              [side*(.264+h*.214),.026+i*.0016,-.090+h*.052],.036,.011),i%3?white:offWhite]);
          }
          terraceJoin(distal,'Nove primárias abertas em leque',tips,feathers);
          return {side,shoulder,resting,inner,distal};
        });
        return {bird,body,neck,throat,bendNeck,head,jaw,legs,wings,yaw};
      };
      const standing=stork('Cegonha junto ao bordo do ninho',-.28,.66,false);
      const flyer=stork('Cegonha que sobrevoa a medina',.30,2.40,true);
      const home=flyer.bird.position.clone();
      const route=new T.CatmullRomCurve3([
        home.clone(),new T.Vector3(7.80,16.18,-18.45),new T.Vector3(12.30,17.92,-22.95),
        new T.Vector3(15.72,18.15,-33.40),new T.Vector3(11.18,18.53,-44.21),
        new T.Vector3(.79,19.01,-47.09),new T.Vector3(-9.54,18.33,-42.13),
        new T.Vector3(-12.27,17.64,-32.19),new T.Vector3(-6.45,18.68,-24.04),
        new T.Vector3(2.37,17.78,-21.84),new T.Vector3(5.54,16.54,-19.74),home.clone(),
      ]);
      const p=new T.Vector3(),d=new T.Vector3();
      const clamp=n=>T.MathUtils.clamp(n,0,1);
      const ease=n=>T.MathUtils.smoothstep(n,0,1);
      const mixAngle=(a,b,f)=>a+Math.atan2(Math.sin(b-a),Math.cos(b-a))*f;
      const posture=(bird,t,open,clatter,beat,bank,tangent)=>{
        const phase=bird.yaw;
        bird.body.rotation.x=-.31*tangent*open;
        bird.body.rotation.z=bank;
        bird.neck.rotation.x=T.MathUtils.lerp(.08+Math.sin(t*.73+phase)*.097-clatter*1.25,1.23,open);
        bird.throat.rotation.x=T.MathUtils.lerp(.255-clatter*.58,.29,open);
        bird.bendNeck();
        bird.head.rotation.x=T.MathUtils.lerp(-.37-clatter*.64,-1.42,open);
        bird.head.rotation.y=(1-open)*(1-clatter)*Math.sin(t*.43+phase)*.53;
        bird.jaw.rotation.x=.31*clatter*Math.max(0,Math.sin(t*39));
        for(const {upper,knee,foot} of bird.legs){
          upper.rotation.x=T.MathUtils.lerp(0,1.43,open);
          knee.rotation.x=T.MathUtils.lerp(0,.17,open);
          foot.rotation.x=-open*.28;
        }
        const spread=clamp((open-.11)/.89);
        for(const {side,shoulder,resting,inner,distal} of bird.wings){
          shoulder.rotation.z=side*(clatter*.23+beat*spread);
          if(!inner)continue;
          const flying=spread>.025;
          resting.visible=!flying;inner.visible=flying;
          inner.scale.x=.30+.70*spread;
          inner.rotation.y=side*(1-spread)*.86;
          distal.rotation.y=side*(.05+(.64+.14*beat)*(1-spread));
          distal.rotation.z=side*(.063-beat*.30);
        }
      };
      K.tick((dt,t)=>{
        const clatter=(time,offset)=>{
          const f=T.MathUtils.euclideanModulo(time+offset,24)/2.4;
          return f<1?Math.sin(PI*f)**2:0;
        };
        posture(standing,t,0,clatter(t,21),0,0,0);
        const phase=T.MathUtils.euclideanModulo(t,90);
        const fly=clamp((phase-55)/30);
        if(fly<=0||fly>=1){
          flyer.bird.position.copy(home);
          flyer.bird.rotation.y=flyer.yaw;
          posture(flyer,t,0,clatter(t,20.64),0,0,0);
          return;
        }
        const open=ease(Math.min(fly*17,(1-fly)*14));
        const u=ease(fly);
        route.getPointAt(u,p);route.getTangentAt(u,d);
        flyer.bird.position.copy(p);
        flyer.bird.rotation.y=mixAngle(flyer.yaw,Math.atan2(d.x,d.z),open);
        const power=.07+.56*(1-ease(Math.min(fly*4.1,(1-fly)*4.6)))+.10*Math.max(0,Math.sin(t*1.13));
        const beat=Math.sin((phase-55)*10.1)*power;
        posture(flyer,t,open,0,beat,-open*(.115+.088*Math.sin(u*TAU)),d.y);
      });
    }
    // Respiradouros da medina e a fumaça morna sobre os telhados.
    {
      const wisps=K.canvasTex(128,128,(brush,w,h)=>{
        const rng=K.rng(19112);
        for(let i=0;i<19;i++){
          const x=(.26+rng()*.49)*w,y=(.23+rng()*.51)*h,r=(.11+rng()*.21)*h;
          const g=brush.createRadialGradient(x,y,r*.10,x,y,r);
          g.addColorStop(0,'rgba(244,233,232,.16)');
          g.addColorStop(.50,'rgba(231,222,230,.10)');g.addColorStop(1,'rgba(212,209,226,0)');
          brush.fillStyle=g;brush.fillRect(0,0,w,h);
        }
      });
      const moving=[],rf=K.rng(9137);
      const clamp=(x,min,max)=>Math.min(max,Math.max(min,x));
      for(const [i,[sx,sz,sy]] of [[-23,-24,9.5],[15,-33,11]].entries()){
        const fits=medinaRoofs.filter(r=>r.top>5).map(r=>{
          const x=clamp(sx,r.x0+.62,r.x1-.62),z=clamp(sz,r.z0+.62,r.z1-.62);
          return {x,z,y:r.top,score:Math.hypot(x-sx,z-sz)+Math.abs(r.top-sy)*.15};
        }).sort((a,b)=>a.score-b.score);
        const {x,y,z}=fits[0],g=part('Respiradouro dos telhados '+(i+1),x,y,z);
        const chimney=[];
        chimney.push([urbanRoof(.64,.61,.14).translate(0,.07,0),0x8d634e]);
        for(const q of [-1,1]){
          chimney.push([new T.BoxGeometry(.12,.46,.52).translate(q*.206,.323,0),0x9e705a]);
          chimney.push([new T.BoxGeometry(.32,.46,.115).translate(0,.323,q*.210),0x9c6c57]);
          chimney.push([new T.BoxGeometry(.093,.128,.094).translate(q*.20,.608,.20),0xb38c68]);
          chimney.push([new T.BoxGeometry(.093,.128,.094).translate(q*.20,.608,-.20),0xb38c68]);
        }
        chimney.push([urbanRoof(.51,.51,.08).translate(0,.683,0),0x946e60]);
        terraceJoin(g,'Caixa oca, abas e tampa do respiradouro',chimney,wallStone);
        attach(g,'Reflexo brando no interior do respiradouro',new T.PlaneGeometry(.34,.34).rotateX(-PI/2),
          K.mat(0x805037,{roughness:.82,emissive:0xb35839,emissiveIntensity:.66}),0,.145,0);
        const plume=part('Pluma acima do respiradouro '+(i+1),x,y+.73,z);
        for(let j=0;j<10;j++){
          const s=new T.Sprite(new T.SpriteMaterial({map:wisps,transparent:true,opacity:0,depthWrite:false}));
          s.name='Volume suave da fumaça '+(j+1);
          plume.add(s);moving.push({s,phase:j/10+rf()*.035,a:rf()*TAU,i});
        }
      }
      const warm=new T.Color(0xc18a68),cool=new T.Color(0x898797);
      K.tick((dt,t)=>{
        for(const {s,phase,a,i} of moving){
          const u=(t*.052+phase)%1,turn=t*.29+a;
          s.position.set(3.34*u*u+.57*Math.sin(turn)*u,7.89*u,-1.3*u+.42*Math.cos(turn+i)*u);
          s.scale.set(1.07+3.35*u,1.25+3.66*u,1);
          s.material.rotation=.38*Math.sin(turn)+u*.61;
          s.material.opacity=.52*Math.min(1,u*9)*(1-u);
          s.material.color.copy(warm).lerp(cool,Math.min(1,u*2.6));
        }
      });
    }

    // Minarete de bairro e sala baixa na base da torre.
    {
      const x=-3,z=52,g=part('Minarete do bairro com galeria',x,0,z);
      const plasterFinish=K.vcol({roughness:.95,emissive:0x8d6555,emissiveIntensity:.41});
      const carveFinish=K.vcol({roughness:.87,emissive:0xa67b60,emissiveIntensity:.44});
      const tileFinish=K.vcol({roughness:.54,metalness:.13,emissive:0x647b6a,emissiveIntensity:.44});
      const core=K.mat(0x654845,{roughness:.93,emissive:0x593b37,emissiveIntensity:.29});
      const masonry=part('Fuste quadrado da torre de bairro',0,-4.2,0,g);
      const h=24.21;
      attach(masonry,'Núcleo mais escuro atrás dos vãos',new T.BoxGeometry(3.22,h,3.22),core,0,h*.5,0);
      for(let i=0;i<4;i++){
        const side=part('Alçado vazado do minarete '+(i+1),0,0,0,masonry);
        side.rotation.y=i*PI/2;
        const shell=[],carved=[],glazed=[];
        const stoneColor=[0xbb8873,0xbb876b,0xc18c72,0xb1826a][i];
        const r=K.rng(8132+i);
        const openings=[];
        if(i===2)openings.push([0,.031,.94,2.59,0]);
        for(const [tier,y] of [7.02,11.26,16.04,20.71].entries()){
          const f=(tier+i)%3;
          if(f===0)openings.push([0,y,.72,1.43,3]);
          else for(const x of [-.575,.575])openings.push([x,y,.46+(f===1?.09:0),1.24,2]);
        }
        shell.push([urbanPanel([[-2.10,0],[2.10,0],[2.10,h],[-2.10,h]],
          openings.map(p=>urbanOpening(...p)),.26).translate(0,0,1.84),stoneColor]);
        for(const [j,[x,y,w,ht,lobes]] of openings.entries()){
          const outer=urbanOpening(x,y-.034,w+.215,ht+.262,lobes);
          const inner=urbanOpening(x,y-.016,w+.049,ht+.074,lobes);
          carved.push([urbanPanel(outer,[inner],.071).translate(0,0,2.095),0xcfa386]);
          carved.push([urbanRoof(w+.155,.262,.089).translate(x,y-.025,2.175),0xd1ad8f]);
          if(j%3===1){
            for(const dx of [-.115,.115])carved.push([new T.BoxGeometry(.028,ht*.61,.07)
              .translate(x+dx,y+ht*.34,2.025),0xa07863]);
          }
        }
        for(const y of [3.2,6.71,10.88,15.69,20.35,23.64]){
          carved.push([urbanRoof(4.26,.243,.090).translate(0,y,2.088),0xc39a7d]);
        }
        const olive=0x537f72,pale=0xd8bf93;
        for(const y of [9.53,14.44,19.34]){
          for(const x of [-1.17,0,1.17]){
            const motif=[[x-.54,y],[x,y-.66],[x+.54,y],[x,y+.64]];
            const empty=motif.map(([a,b])=>[(a-x)*.78+x,(b-y)*.78+y]);
            carved.push([urbanPanel(motif,[empty],.052).translate(0,0,2.112),0xd6a995]);
            glazed.push([cut(polygon(4,.115,0),.038).translate(x,y,2.11),x===0?olive:pale]);
          }
        }
        for(let j=0;j<16;j++){
          const x=(j-7.5)*.253;
          for(let row=0;row<2;row++){
            glazed.push([new T.BoxGeometry(.243,.139,.065).translate(x,22.65+row*.145,2.139),
              (j+row)%4===1?pale:(j+row)%2?olive:0x806760]);
          }
        }
        for(let j=0;j<52;j++){
          const x=(r()-.5)*3.98,y=.28+r()*(h-.68);
          if(openings.some(([xx,yy,w,hh])=>Math.abs(xx-x)<w*.81&&y>yy-.1&&y<yy+hh+.1))continue;
          shell.push([new T.BoxGeometry(.096+r()*.24,.038+r()*.040,.031)
            .translate(x,y,2.096),new T.Color(stoneColor).multiplyScalar(.89+r()*.22)]);
        }
        terraceJoin(side,'Taipa e arenito com aberturas completas',shell,plasterFinish);
        terraceJoin(side,'Molduras lobuladas, filetes e peitoris',carved,carveFinish);
        terraceJoin(side,'Mosaicos verdes e ocre do fuste',glazed,tileFinish);
      }

      const gallery=part('Galeria exterior com vinte merlões',0,0,0,g);
      const molding=[],merlons=[];
      for(const [w,height,y] of [[4.54,.14,19.75],[4.92,.18,19.96],[5.16,.23,20.13],[5.20,.122,20.303]]){
        molding.push([urbanRoof(w,w,height).translate(0,y,0),height>.2?0xd2a78b:0xb68b78]);
      }
      for(let side=0;side<4;side++){
        const yaw=side*PI/2;
        for(const x of [-1.8,-.9,0,.9,1.8]){
          const m=cut([[-.267,0],[.267,0],[.267,.252],[.173,.252],[.173,.388],
            [.077,.388],[.077,.521],[-.077,.521],[-.077,.388],[-.173,.388],[-.173,.252],[-.267,.252]],.234)
            .translate(x,20.35,2.261).rotateY(yaw);
          merlons.push([m,x===0?0xd4a992:0xc29882]);
        }
        for(const x of [-1.73,-.863,0,.863,1.73]){
          molding.push([cut([[-.17,0],[.17,0],[.216,.167],[.217,.513],[-.217,.513],[-.211,.183]],.51)
            .translate(x,19.21,1.949).rotateY(yaw),0xa77d6f]);
        }
      }
      terraceJoin(gallery,'Cornija, laje e mísulas da galeria',molding,carveFinish);
      terraceJoin(gallery,'Merlões escalonados em arenito',merlons,plasterFinish);

      const upper=part('Lanternim vazado da torre de bairro',0,20.35,0,g);
      attach(upper,'Volume recuado no lanternim',new T.BoxGeometry(1.68,2.97,1.68),core,0,1.485,0);
      for(let i=0;i<4;i++){
        const side=part('Face pequena do lanternim '+(i+1),0,0,0,upper);
        side.rotation.y=i*PI/2;
        const portals=i===2?[[0,.034,.81,2.01,2]]:[[-.408,.92,.42,1.31,3],[.408,.92,.42,1.31,3]];
        const panel=urbanPanel([[-1.18,0],[1.18,0],[1.18,3.064],[-1.18,3.064]],
          portals.map(p=>urbanOpening(...p)),.22).translate(0,0,.96);
        const borders=[[panel,0xc49a7f],
          [urbanRoof(2.41,.193,.117).translate(0,.65,1.213),0xc39a7b],
          [urbanRoof(2.45,.254,.128).translate(0,2.79,1.227),0x648575]];
        for(const [x,y,w,h,n] of portals){
          borders.push([urbanPanel(urbanOpening(x,y-.031,w+.144,h+.194,n),
            [urbanOpening(x,y-.012,w+.055,h+.055,n)],.06).translate(0,0,1.17),0xceae91]);
        }
        terraceJoin(side,'Parede vazada e capa de azulejos do lanternim',borders,carveFinish);
      }
      const finialTop=24.78;
      const hip=part('Cobertura cerâmica em quatro águas',0,23.414,0,g);
      const shingle=[];
      for(let side=0;side<4;side++){
        const yaw=side*PI/2;
        const foot=[[-1.35,0],[1.35,0],[.082,1.36],[-.082,1.36]];
        const p=cut(foot,.086);
        const v=p.attributes.position;
        for(let j=0;j<v.count;j++)v.setZ(j,v.getZ(j)+1.288*(1-v.getY(j)/1.36));
        p.computeVertexNormals();
        shingle.push([p.rotateY(yaw),0x527966]);
        for(let row=0;row<6;row++){
          const y=.088+row*.196,half=1.24*(1-y/1.42),seg=9-row;
          for(let i=0;i<seg;i++){
            const u=(i+.5)/seg*2-1,x=half*u,z=1.322*(1-y/1.36);
            shingle.push([new T.CylinderGeometry(.034,.038,.205,7).rotateX(-.76)
              .translate(x,y,z).rotateY(yaw),[0x638c76,0x587f6d,0x5d8777][(i+row+side)%3]]);
          }
        }
      }
      terraceJoin(hip,'Telhas sobrepostas e leve variação no esmalte',shingle,tileFinish);
      const finial=part('Remate com três esferas de latão',0,finialTop,0,g);
      const brass=K.mat(0xc59b65,{roughness:.42,metalness:.46,
        emissive:0x8c6b49,emissiveIntensity:.37});
      attach(finial,'Pino do remate torneado',profile([[0,0],[.106,0],[.100,.071],[.049,.143],
        [.036,1.41],[.015,1.65],[0,1.672]],13),brass);
      for(const [i,[y,r]] of [[.280,.215],[.843,.168],[1.285,.112]].entries()){
        attach(finial,'Esfera do remate '+(i+1),new T.SphereGeometry(r,12,8).scale(1,1.03,1),brass,0,y,0);
      }

      const hall=part('Sala de oração e arcada sob a torre',10.99,-4.2,4.08,g);
      hall.scale.x=.815;
      const walls=[],roof=[];
      walls.push([new T.BoxGeometry(21.75,4.53,11.71).translate(0,2.265,.17),0xc79b81]);
      const entrance=[[-10.96,0],[10.96,0],[10.96,4.68],[-10.96,4.68]];
      const bays=Array.from({length:7},(_,i)=>[(i-3)*2.58,.078,i===3?1.47:1.21,2.78,i===3?4:2]);
      walls.push([urbanPanel(entrance,bays.map(p=>urbanOpening(...p)),.262).translate(0,0,-6.191),0xd0aa95]);
      for(const [x,y,w,h,n] of bays){
        walls.push([urbanPanel(urbanOpening(0,y-.024,w+.218,h+.254,n),
          [urbanOpening(0,y-.011,w+.048,h+.064,n)],.072).rotateY(PI)
          .translate(x,0,-6.212),0xba8877]);
      }
      const gable=[[-1.82,4.67],[0,5.731],[1.82,4.67],[1.78,4.56],[0,5.61],[-1.78,4.56]];
      for(let i=0;i<5;i++){
        const x=(i-2)*3.98,ridge=cut(gable,12.47).translate(x,0,-6.27);
        roof.push([ridge,i%2?0x537866:0x618677]);
        for(const s of [-1,1])roof.push([new T.CylinderGeometry(.083,.077,12.47,9).rotateX(PI/2)
          .translate(x+s*1.779,4.638,-.038),0x628d78]);
        roof.push([new T.CylinderGeometry(.107,.105,12.56,10).rotateX(PI/2)
          .translate(x,5.681,-.018),0x789587]);
        for(const z of [-6.20,5.98])walls.push([cut([[-1.74,4.55],[0,5.56],[1.74,4.55]],.156)
          .translate(x,0,z),0xbb997d]);
      }
      for(let i=0;i<4;i++){
        const gutter=cut([[-.278,4.632],[-.132,4.574],[.132,4.574],[.278,4.632],
          [.278,4.497],[-.278,4.497]],12.44);
        roof.push([gutter.translate((i-1.5)*3.98,0,-6.25),0x4e7262]);
      }
      for(let i=0;i<4;i++)roof.push([urbanRoof(.43,12.45,.081)
        .translate((i-1.5)*3.98,4.608,-.045),0x78664f]);
      for(let i=0;i<3;i++)walls.push([urbanRoof(20.82+i*.14,1.02+i*.22,.089)
        .translate(0,.079-i*.021,-6.38-i*.144),0xb39480]);
      terraceJoin(hall,'Corpo da sala, sete arcos e escadaria de acesso',walls,plasterFinish);
      terraceJoin(hall,'Telhado de cinco cumeeiras esmaltadas',roof,tileFinish);
      attach(g,'Farolete baixo da galeria exterior',profile([[0,0],[.109,0],[.112,.044],
        [.067,.078],[.071,.107],[.071,.232],[.102,.246],[.033,.346],[0,.346]],12),
        brass,1.995,20.334,-2.301);
      K.halo(x+1.99,20.558,z-2.451,.332,0xff9a51,.40).name='Brilho baixo no flanco da galeria';
      K.halo(x,6,z-3,5.4,0xffb36e,.20).name='Luz no pé do minarete';
    }

    // Koutoubia em perspectiva comprimida, com as quatro faces do minarete distintas.
    {
      const top=46,g=part('Conjunto da Koutoubia na paisagem',-40,-4.2,-110);
      g.rotation.y=.30;
      const tower=part('Minarete almóada da Koutoubia',0,0,0,g);
      const stone=K.vcol({roughness:.95,metalness:.025,
        emissive:0xb67e5d,emissiveIntensity:.47});
      const recess=K.mat(0x72524b,{roughness:.94,emissive:0x815445,emissiveIntensity:.43});
      const frieze=K.vcol({roughness:.63,metalness:.12,emissive:0x776959,emissiveIntensity:.36});
      const stoneTints=[0xcc9b7f,0xc59173,0xce9a7b,0xb88468];
      const layouts=[
        [[0,12.6,1.13,2.42,0],[-1.48,22.33,1.43,3.72,3],[1.48,22.33,1.43,3.72,3],[0,34.1,2.74,4.01,4]],
        [[0,10.4,1.28,2.72,0],[0,21.42,2.3,4.58,2],[-1.56,32.71,1.38,3.17,3],[1.56,32.71,1.38,3.17,3]],
        [[-1.04,12.00,1.03,2.20,0],[1.04,12.00,1.03,2.20,0],[0,26.17,2.60,3.20,3],[0,34.82,2.42,3.43,4]],
        [[0,11.1,1.29,2.71,0],[-1.63,21.88,1.37,3.71,2],[1.63,21.88,1.37,3.71,2],[-1.56,33.61,1.41,3.6,3],[1.56,33.61,1.41,3.6,3]],
      ];
      attach(tower,'Núcleo atrás das aberturas',new T.BoxGeometry(7.87,top,7.87),recess,0,top*.50,0);
      for(const [i,layout] of layouts.entries()){
        const side=part('Face distinta da Koutoubia '+(i+1),0,0,0,tower);
        side.rotation.y=i*PI/2;
        const tint=stoneTints[i],brick=[],trim=[],glaze=[],shadows=[];
        const panels=layout.map(([x,y,w,h,n])=>urbanOpening(x,y,w,h,n));
        brick.push([urbanPanel([[-4.50,0],[4.50,0],[4.50,top],[-4.50,top]],
          panels,.31).translate(0,0,4.189),tint]);
        for(const [x,y,w,h,n] of layout){
          trim.push([urbanPanel(urbanOpening(x,y-.18,w+.59,h+.55,n),
            [urbanOpening(x,y-.041,w+.085,h+.090,n)],.11)
            .translate(0,0,4.484),0xc7a083]);
          trim.push([urbanRoof(w+.48,.42,.144).translate(x,y-.175,4.649),0xd7af8c]);
        }
        for(const y of [6.72,19.06,31.10,41.16,45.67]){
          trim.push([urbanRoof(9.13,.42,.12).translate(0,y,4.477),0xb99275]);
        }
        for(const [j,y] of [15.7+i*.29,28.7-i*.32,39.2].entries()){
          const pattern=j===2?4:3;
          for(let k=0;k<pattern;k++){
            const x=(k-(pattern-1)*.5)*(j===2?1.43:1.70);
            const w=j===2?1.74:2.14,h=j===2?1.52:2.48;
            const outer=urbanOpening(x,y-h*.5,w,h,3+j);
            const inside=urbanOpening(x,y-h*.5+.110,w-.276,h-.252,3+j);
            trim.push([urbanPanel(outer,[inside],.075).translate(0,0,4.526),0xd8b18b]);
            shadows.push([urbanPanel(inside,[],.02).translate(0,0,4.495),0x936e5e]);
            if(j!==2){
              const lo=point(0,.437),shape=[lo,[0,.65],[-lo[0],0],[0,-.65]];
              const inside=shape.map(([x,y])=>[x*.69,y*.69]);
              trim.push([urbanPanel(shape,[inside],.052).translate(x+.59,y-.63,4.528),0xb78d75]);
            }
          }
        }
        const rng=K.rng(96131+i);
        for(let j=0;j<96;j++){
          const x=(rng()-.5)*8.8,y=rng()*top,w=.18+rng()*.33;
          if(layout.some(([a,b,d,h])=>Math.abs(x-a)<d*.63&&y>b-.1&&y<b+h+.1))continue;
          const color=new T.Color(tint).multiplyScalar(.83+rng()*.26);
          brick.push([new T.BoxGeometry(w,.073+rng()*.057,.015).translate(x,y,4.497),color]);
        }
        for(let j=0;j<24;j++){
          const x=(j-11.5)*.366;
          for(let row=0;row<3;row++){
            const color=[0x5b8a80,0x93695b,0x9f9982,0x586e70][(j+row*2+i)%4];
            glaze.push([new T.BoxGeometry(.342,.216,.116).translate(x,43.55+row*.224,4.566),color]);
          }
        }
        terraceJoin(side,'Arenito e vãos próprios da face',brick,stone);
        terraceJoin(side,'Arcos lobulados em relevo, frisos e peitoris',trim,
          K.vcol({roughness:.95,emissive:0xb88c71,emissiveIntensity:.69}));
        terraceJoin(side,'Fundos dos arcos ornamentais cegos',shadows,
          K.vcol({roughness:.96,emissive:0x755349,emissiveIntensity:.42}));
        terraceJoin(side,'Friso esmaltado em três fiadas',glaze,frieze);
      }
      const crown=[];
      for(const [y,w,h] of [[45.97,9.68,.314],[46.23,9.87,.198],[46.44,9.50,.198]]){
        crown.push([urbanRoof(w,w,h).translate(0,y,0),0xcb9a78]);
      }
      for(let face=0;face<4;face++)for(let j=-2;j<=2;j++){
        const x=j*1.66,a=face*PI/2;
        crown.push([cut([[-.485,0],[.485,0],[.485,.44],[.280,.44],[.280,.635],
          [.084,.635],[.084,.809],[-.084,.809],[-.084,.635],[-.280,.635],[-.280,.44],[-.485,.44]],.52)
          .translate(x,46.47,4.087).rotateY(a),0xcda68b]);
      }
      terraceJoin(tower,'Cornija e vinte merlões escalonados',crown,stone);
      const lanternTower=part('Lanternim do minarete com pequenos vãos',0,46.53,0,tower);
      attach(lanternTower,'Núcleo estreito do lanternim',new T.BoxGeometry(3.66,5.17,3.66),recess,0,2.585,0);
      for(let face=0;face<4;face++){
        const k=part('Alçado do lanternim '+(face+1),0,0,0,lanternTower);
        k.rotation.y=face*PI/2;
        terraceJoin(k,'Arcos duplos e faixa da torre superior',[
          [urbanPanel([[-2.31,0],[2.31,0],[2.31,5.62],[-2.31,5.62]],
            [-.73,.73].map(x=>urbanOpening(x,2.15,.90,1.72,3)),.28).translate(0,0,2.031),0xd2a589],
          [urbanRoof(4.68,.29,.084).translate(0,1.71,2.277),0x99765d],
          [urbanRoof(4.72,.28,.10).translate(0,4.26,2.284),0x768a79],
          [urbanRoof(4.79,.45,.224).translate(0,5.45,2.255),0xd4a986],
        ],stone);
      }
      attach(lanternTower,'Base da cobertura quadrangular',urbanRoof(4.77,4.77,.232),
        K.mat(0xcb9b81,{roughness:.91,emissive:0xb67e5d,emissiveIntensity:.43}),0,5.62,0);
      attach(lanternTower,'Cobertura inclinada da torre superior',
        new T.CylinderGeometry(.084,2.23*Math.SQRT2,1.46,4).rotateY(PI/4),
        K.mat(0x788473,{roughness:.87,emissive:0x686d5f,emissiveIntensity:.32}),0,6.421,0);
      const finial=part('Jamur com quatro globos de cobre',0,53.65,0,tower);
      const finis=K.mat(0xc99b69,{metalness:.40,roughness:.37,emissive:0xbc8552,emissiveIntensity:.56});
      attach(finial,'Haste torneada do jamur',profile([[0,0],[.142,0],[.144,.080],[.120,.141],[.056,.22],[.041,2.69],[0,2.72]],16),finis);
      for(const [i,[yy,r]] of [[.51,.40],[1.28,.306],[1.96,.239],[2.45,.158]].entries()){
        attach(finial,'Globo de cobre '+(i+1),new T.SphereGeometry(r,14,8).scale(1,1.06,1),finis,0,yy,0);
        attach(finial,'Espaçador do globo '+(i+1),new T.TorusGeometry(r*.36,.028,5,15).rotateX(-PI/2),finis,0,yy-r*.76,0);
      }

      const hall=part('Salas e pátio ao pé da Koutoubia',22,0,4,g);
      const walls=[],roof=[];
      walls.push([new T.BoxGeometry(36,3.94,19).translate(0,1.97,-.23),0xbc926f]);
      for(let i=0;i<9;i++){
        const x=(i-4)*3.80;
        const side=part('Módulo das águas do telhado '+(i+1),x,0,0,hall);
        const pane=shapeOf([[-1.96,3.916],[0,5.22],[1.96,3.916],[1.91,3.816],[0,5.083],[-1.91,3.816]]);
        roof.push([new T.ExtrudeGeometry(pane,{depth:19.31,bevelEnabled:false}).translate(x,0,-9.75),i%2?0x516d5e:0x607a63]);
        for(const z of [-9.75,9.56]){
          walls.push([cut([[-1.8,3.86],[0,5.10],[1.8,3.86]],.16)
            .translate(x,0,z),0xc89b75]);
        }
        attach(side,'Cumeeira de telha cerâmica',new T.CylinderGeometry(.098,.102,19.47,7).rotateX(PI/2),
          greenTile,0,5.207,-.08);
      }
      const front=part('Galeria do pátio da mesquita',0,0,9.6,hall);
      const arches=Array.from({length:7},(_,i)=>urbanOpening((i-3)*2.82,.19,1.83,2.93));
      walls.push([urbanPanel([[-18.4,0],[18.4,0],[18.4,3.98],[-18.4,3.98]],arches,.25)
        .translate(0,0,9.298),0xcba68a]);
      terraceJoin(front,'Degrau e orla sob a galeria',[
        [urbanRoof(35.9,1.15,.22).translate(0,.076,.279),0xa4836f],
        [urbanRoof(36.8,.66,.14).translate(0,3.91,.104),0xd0a582]],stone);
      terraceJoin(hall,'Arenito dos volumes baixos da mesquita',walls,stone);
      terraceJoin(hall,'Nove águas de telha verde',roof,frieze);
      K.halo(-40,16,-110,23,0xffa463,.125);
      K.halo(-40,48,-110,5.60,0xffd5a2,.19);
    }

    // Alto Atlas em três planos de relevo, com neve seguindo as encostas.
    {
      const ranges=part('Cordilheira contínua do Alto Atlas');
      const peaks=[];
      for(let i=0;i<11;i++){
        const x=-330+i*64+R()*30,h=55+R()*70,r=60+R()*50,z=-300-R()*50;
        peaks.push({x,h,r,z,a:R()*3,b:R()*3});
      }
      const material=new T.MeshBasicMaterial({vertexColors:true,fog:false});
      const clamp=x=>Math.max(0,Math.min(1,x));
      for(const [layer,depth] of [-318,-273,-225].entries()){
        const count=146,rows=11,vertex=[],colors=[],indices=[];
        const rock=new T.Color([0x344569,0x283955,0x202d48][layer]);
        const snow=new T.Color([0x93a4c1,0x798caf,0x526987][layer]);
        const color=new T.Color();
        for(let j=0;j<=rows;j++)for(let i=0;i<=count;i++){
          const u=j/rows,x=(i/count-.5)*880,drift=layer*11;
          const nearest=peaks.reduce((best,p)=>{
            const gap=Math.abs(x-p.x-drift);
            const lift=p.h*Math.pow(Math.max(0,1-gap/(p.r*.96)),.73);
            return lift>best.lift?{lift,p}:best;
          },{lift:0,p:peaks[0]});
          const {p,lift}=nearest;
          const band=Math.sin(PI*u)**1.12;
          const folds=3.8*Math.sin(x*.078+u*9.8+p.a)+2.3*Math.sin(x*.137-u*7.3+p.b)
            +2.1*Math.cos(x*.291+u*11);
          const rise=13+lift*[.96,.60,.31][layer]+7.2*Math.cos(x*.016+layer*.92);
          const y=-9+band*(rise+folds)+(layer===0?2:0)*band*u;
          const z=depth-u*(layer===0?128:74)+band*(p.z+320)*.29+
            8.7*Math.sin(x*.017+layer)*band;
          vertex.push(x,y,z);
          const snowLine=[65,60,64][layer]+5.2*Math.cos(x*.089+u*15)+4.7*Math.sin(x*.208-u*13);
          const accumulation=clamp((y-snowLine)/14.4)*[.94,.68,.49][layer];
          color.copy(rock).lerp(snow,accumulation)
            .multiplyScalar(.84+.16*Math.sin(u*PI)+.067*Math.sin(x*.116+u*20));
          color.toArray(colors,(j*(count+1)+i)*3);
          if(i<count&&j<rows){
            const a=j*(count+1)+i;
            if((i+j)%2)indices.push(a,a+1,a+count+1,a+1,a+count+2,a+count+1);
            else indices.push(a,a+1,a+count+2,a,a+count+2,a+count+1);
          }
        }
        const geom=new T.BufferGeometry();
        geom.setAttribute('position',new T.Float32BufferAttribute(vertex,3));
        geom.setAttribute('color',new T.Float32BufferAttribute(colors,3));
        geom.setIndex(indices);geom.computeVertexNormals();
        attach(ranges,['Cristas nevadas ao fundo','Contrafortes malhados','Serras mais próximas no horizonte'][layer],
          geom,material);
      }
      const lunarMap=K.canvasTex(256,128,(brush,w,h)=>{
        brush.fillStyle='#dcd8d0';brush.fillRect(0,0,w,h);
        const rand=K.rng(29091);
        for(let i=0;i<110;i++){
          const x=rand()*w,y=rand()*h,r=3+rand()*17;
          const dot=brush.createRadialGradient(x,y,r*.18,x,y,r);
          dot.addColorStop(0,i%3?'rgba(122,120,134,.12)':'rgba(242,232,220,.17)');
          dot.addColorStop(1,'rgba(148,144,152,0)');
          brush.fillStyle=dot;brush.fillRect(x-r,y-r,r*2,r*2);
        }
        for(let i=0;i<31;i++){
          const x=rand()*w,y=rand()*h,r=1.2+rand()*4.0;
          brush.fillStyle='rgba(139,135,142,.12)';brush.beginPath();brush.arc(x,y,r,0,TAU);brush.fill();
          brush.strokeStyle='rgba(247,241,224,.22)';brush.lineWidth=.55;
          brush.beginPath();brush.arc(x,y,r,0,PI*.92);brush.stroke();
        }
      });
      const moon=attach(K.root,'Lua com relevo de crateras desenhado',
        new T.SphereGeometry(10,28,18),new T.MeshBasicMaterial({map:lunarMap,fog:false}),120,150,-380);
      moon.rotation.y=.48;moon.renderOrder=-1;
      K.halo(120,150,-380,54,0x9fb2da,.38).name='Auréola fria da lua';
      const stars=[[],[],[]],local=K.rng(519871);
      for(let i=0;i<500;i++){
        const a=R()*TAU,e=.12+R()*1.3,r=380,c=local();
        stars[c<.65?0:c<.94?1:2].push(Math.cos(a)*Math.cos(e)*r,Math.sin(e)*r,
          Math.sin(a)*Math.cos(e)*r-60);
      }
      for(const [i,coords] of stars.entries()){
        const geo=new T.BufferGeometry();
        geo.setAttribute('position',new T.Float32BufferAttribute(coords,3));
        const p=new T.Points(geo,new T.PointsMaterial({color:[0xc3cbe0,0xdee5f3,0xfdebd2][i],
          map:K.radialTex,size:[1.25,1.72,2.35][i],sizeAttenuation:false,fog:false,
          transparent:true,opacity:[.48,.74,.90][i],depthWrite:false}));
        p.name='Estrelas em intensidade '+(i+1);K.root.add(p);
      }
    }

    // peças miúdas não projetam sombra (alivia o mapa de sombras)
    const sc = new T.Vector3();
    K.root.traverse(m => { if (!m.isMesh || !m.castShadow || m.isInstancedMesh) return; m.geometry.computeBoundingSphere(); m.getWorldScale(sc); if (m.geometry.boundingSphere.radius * Math.max(sc.x, sc.y, sc.z) < 0.16) m.castShadow = false; });
    // As mariposas contornam a zona iluminada e se afastam quando a lanterna apaga.
    {
      const flock=part('Mariposas ao redor da lanterna principal');
      const mothFinish=K.vcol({roughness:.85,side:T.DoubleSide,emissive:0xc4804d,emissiveIntensity:.32});
      const shell=[];
      const oval=(x,y,z,a,b,c)=>new T.SphereGeometry(1,8,5).scale(a,b,c).translate(x,y,z);
      shell.push([oval(0,0,-.017,.010,.009,.028),0xa18160],
        [oval(0,0,.010,.013,.011,.018),0xd3ad7a],
        [oval(0,0,.028,.0086,.0082,.011),0xab7858]);
      for(const side of [-1,1]){
        shell.push([oval(side*.0065,.003,.031,.0035,.0034,.004),0x403032]);
        shell.push([terraceCord([[side*.004,.005,.030],[side*.010,.011,.041],
          [side*.017,.015,.050]],.0013,4,4),0xc18e5f]);
      }
      const wing=(side)=>{
        const plates=[];
        const membrane=(name,outline,fringe,base,edge)=>{
          const positions=[],colors=[];
          const hub=(point,y)=>[side*point[0],y,point[1]];
          const face=(a,b,c,pigment)=>{
            positions.push(...a,...b,...c);
            const colour=new T.Color(pigment);
            for(let i=0;i<3;i++)colors.push(colour.r,colour.g,colour.b);
          };
          const anchor=hub([.010,.002],.004);
          for(const [i,p] of outline.entries()){
            const next=outline[(i+1)%outline.length];
            const q=[p[0]*.90+.001,p[1]*.88],r=[next[0]*.90+.001,next[1]*.88];
            const a=hub(p,.001- p[0]*.045),b=hub(next,.001-next[0]*.045);
            const c=hub(q,.003+q[0]*.037),d=hub(r,.003+r[0]*.037);
            face(anchor,c,d,i%3===1?base[1]:base[0]);
            face(c,a,b,i%2?edge[0]:edge[1]);
            face(c,b,d,i%2?edge[0]:edge[1]);
            if(fringe&&i>1&&i<outline.length-1){
              const f=hub([(p[0]+next[0])*.518,(p[1]+next[1])*.521],a[1]-.001);
              face(a,b,f,edge[1]);
            }
          }
          const surface=new T.BufferGeometry();
          surface.name=name;
          surface.setAttribute('position',new T.Float32BufferAttribute(positions,3));
          surface.setAttribute('color',new T.Float32BufferAttribute(colors,3));
          surface.computeVertexNormals();plates.push(surface);
        };
        membrane('Asa posterior',[[0,.006],[.021,.004],[.057,-.006],[.064,-.025],
          [.054,-.041],[.030,-.049],[.011,-.031],[0,-.013]],true,[0x9b5a40,0xab6d50],[0xe0a971,0x7b4b3c]);
        membrane('Asa anterior',[[0,.012],[.032,.024],[.073,.028],[.092,.016],
          [.089,.003],[.067,-.014],[.041,-.018],[.022,-.009],[0,-.005]],true,[0xd29460,0xb98155],[0xa05f47,0xe4ae79]);
        const marks=[
          [new T.SphereGeometry(1,8,4).scale(.010,.0019,.0055).rotateY(-side*.34)
            .translate(side*.055,.006,.010),0x6d4641],
          [new T.SphereGeometry(1,7,4).scale(.0045,.0017,.0025)
            .translate(side*.055,.0075,.010),0xebc093],
        ];
        plates.push(K.juntar(marks));
        const positions=[],normals=[],colors=[];
        for(const plate of plates){
          positions.push(...plate.attributes.position.array);
          normals.push(...plate.attributes.normal.array);
          colors.push(...plate.attributes.color.array);
        }
        const geometry=new T.BufferGeometry();
        geometry.setAttribute('position',new T.Float32BufferAttribute(positions,3));
        geometry.setAttribute('normal',new T.Float32BufferAttribute(normals,3));
        geometry.setAttribute('color',new T.Float32BufferAttribute(colors,3));
        return geometry;
      };
      const entries=Array.from({length:14},()=>[0,0,0,0,1]);
      const body=K.inst(K.juntar(shell),mothFinish,entries,{parent:flock,cast:false});
      body.name='Catorze corpos com olhos e antenas';
      const wings=[-1,1].map(side=>{
        const mesh=K.inst(wing(side),mothFinish,entries,{parent:flock,cast:false});
        mesh.name=side<0?'Asas anteriores e posteriores esquerdas':'Asas anteriores e posteriores direitas';
        return {side,mesh};
      });
      const random=K.rng(93731);
      const flight=entries.map((_,i)=>({
        phase:i*TAU/14+random()*.28,pace:.81+random()*1.02,seed:random()*TAU,
        radius:.49+random()*.28,height:2.17+random()*.43,scale:.61+random()*.40,
        turnover:14+random()*9,side:i%3===0?-1:1,
      }));
      for(const mesh of [body,...wings.map(item=>item.mesh)]){
        mesh.frustumCulled=false;mesh.receiveShadow=false;
        mesh.instanceMatrix.setUsage(T.DynamicDrawUsage);
      }
      const pose=new T.Object3D(),hinge=new T.Object3D(),matrix=new T.Matrix4();
      const swirl=new T.Vector3(),ahead=new T.Vector3();
      let departure=0;
      const track=(m,t,p)=>{
        const a=m.phase+m.side*t*m.pace+.19*Math.sin(t*2.62+m.seed);
        const r=m.radius+.10*Math.sin(t*1.49+m.seed)-.031*Math.cos(t*3.1+m.phase);
        p.set(Math.cos(a)*r*(1+departure*1.35)+departure*.63*Math.sin(m.seed),
          m.height+.107*Math.sin(t*2.25+m.seed)-departure*.22*Math.cos(m.seed),
          -8.19+Math.sin(a)*r*(.54+departure*.39)+departure*(.61+.35*Math.cos(m.seed)));
      };
      const flutter=(dt,t)=>{
        departure+=(1-lampLevel-departure)*(1-Math.exp(-Math.max(0,dt)*1.35));
        for(const [i,m] of flight.entries()){
          track(m,t,swirl);track(m,t+.014,ahead);ahead.sub(swirl);
          pose.position.copy(swirl);
          const bank=.40*Math.sin(t*1.87+m.seed)+m.side*.29*(1-departure);
          pose.rotation.set(-Math.atan2(ahead.y,Math.hypot(ahead.x,ahead.z))*.63,
            Math.atan2(ahead.x,ahead.z),bank,'YXZ');
          pose.scale.setScalar(m.scale);
          pose.updateMatrix();body.setMatrixAt(i,pose.matrix);
          const flap=.12+.83*Math.sin(t*m.turnover*TAU+m.phase);
          for(const {mesh,side} of wings){
            hinge.position.set(side*.007,0,0);
            hinge.rotation.set(.055*Math.sin(t*5+m.seed),side*.13,side*flap);
            hinge.updateMatrix();matrix.multiplyMatrices(pose.matrix,hinge.matrix);
            mesh.setMatrixAt(i,matrix);
          }
        }
        body.instanceMatrix.needsUpdate=true;
        for(const {mesh} of wings)mesh.instanceMatrix.needsUpdate=true;
      };
      flutter(0,0);K.tick(flutter);
    }
    // velas, lampiões e fogo oscilando um pouco
    K.tremular({ amp: 0.12 });
  },
  // Varanda temática, no sistema de coordenadas do olho do sniper.
  ninho(K,g) {
    const T=K.T,pi=Math.PI,tau=pi*2;
    const root=K.group(0,0,0,0,g);
    root.name='Varanda de zellige do minarete';
    const part=(name,parent,x=0,y=0,z=0)=>{
      const o=K.group(x,y,z,0,parent);o.name=name;return o;
    };
    const add=(parent,name,shape,finish,x=0,y=0,z=0)=>{
      const o=K.add(shape,finish,x,y,z,{parent,cast:false});o.name=name;return o;
    };
    const join=(parent,name,pieces,finish)=>{
      const o=K.merge(pieces,finish,{parent,cast:false});o.name=name;return o;
    };
    const panel=(w,h,d,r=.024)=>MIRA_BEVELED_PANEL(T,w,h,d,r);
    const pathOf=points=>new T.Path(points.map(([x,y])=>new T.Vector2(x,y)));
    const plate=(points,depth,holes=[])=>{
      const outline=new T.Shape(points.map(([x,y])=>new T.Vector2(x,y)));
      outline.holes.push(...holes.map(pathOf));
      return new T.ExtrudeGeometry(outline,{depth,bevelEnabled:false,curveSegments:1});
    };
    const polar=(n,r,tilt=0,alternate=1)=>Array.from({length:n},(_,i)=>{
      const a=i*tau/n+tilt,q=i%2?r*alternate:r;
      return [q*Math.cos(a),q*Math.sin(a)];
    });
    const lathe=(p,n=20)=>new T.LatheGeometry(p.map(([r,y])=>new T.Vector2(r,y)),n);
    const cord=(points,r,n=12,s=6)=>new T.TubeGeometry(
      new T.CatmullRomCurve3(points.map(v=>new T.Vector3(...v))),n,r,s);
    const carved=K.vcol({roughness:.83,emissive:0xa18367,emissiveIntensity:.37});
    const ceramic=K.vcol({roughness:.44,metalness:.14,emissive:0x6e8176,emissiveIntensity:.38});
    const brass=K.mat(0xb88f57,{metalness:.52,roughness:.43,emissive:0x8c6548,emissiveIntensity:.35});
    const blackBronze=K.mat(0x96734c,{metalness:.58,roughness:.49,emissive:0x654c39,emissiveIntensity:.35});

    const rail=part('Peitoril que sustenta o equipamento',root);
    const stone=[
      [new T.BoxGeometry(5.39,.108,.858).translate(0,-.855,-.871),0xa69680],
      [panel(5.54,.188,.888,.029).translate(0,-.989,-.883),0xb7967c],
      [panel(5.59,.057,.901,.011).translate(0,-1.120,-.884),0xd1b695],
      [panel(5.49,1.886,.492,.024).translate(0,-2.103,-1.007),0xaa9078],
    ];
    const blocks=[];
    for(const z of [-1.341,-.430]){
      for(let k=0;k<23;k++){
        const x=(k-11)*.238;
        blocks.push([panel(.224,.065,.039,.008).translate(x,-1.167,z),k%3?0xc4a78b:0xa68779]);
      }
    }
    join(rail,'Laje de apoio, corpo de pedra e cornija',stone,carved);
    join(rail,'Friso chanfrado sob o peitoril',blocks,carved);
    add(rail,'Rejunte nivelado do mosaico',
      new T.PlaneGeometry(5.36,.829).rotateX(-pi/2),
      K.mat(0x786f66,{roughness:.95,emissive:0x706252,emissiveIntensity:.37}),0,-.7925,-.870);
    const mix=[0xb7aa91,0xd7cdb1,0x578475,0x4e7889,0xb6905b],top=[];
    const tile=(v,x,z,finish)=>{
      top.push([plate(v,.008).rotateX(-pi/2).translate(x,-.798,z),finish]);
    };
    for(let row=0;row<3;row++)for(let col=0;col<23;col++){
      const x=(col-11)*.226,z=-1.095+row*.224;
      const main=mix[(row+col)%2?2:1],acc=mix[(row*2+col)%4===0?4:3];
      tile(polar(16,.105,0,.595),x,z,main);
      for(const xsgn of [-1,1])for(const zsgn of [-1,1]){
        tile([[.109*xsgn,.110*zsgn],[.040*xsgn,.110*zsgn],[.109*xsgn,.037*zsgn]],x,z,acc);
      }
    }
    for(let j=0;j<32;j++){
      const x=(j-15.5)*.165;
      for(const z of [-1.256,-.486]){
        tile([[-.080,-.023],[.080,-.023],[.080,.023],[-.080,.023]],x,z,
          mix[j%4===1?4:j%3===1?1:2]);
      }
    }
    join(rail,'Estrelas e tesselas de cerâmica com juntas individuais',top,ceramic);
    const borders=[];
    for(const z of [-1.285,-.455])for(const s of [-1,1]){
      borders.push([panel(2.632,.0084,.014,.002).translate(s*1.319,-.7957,z),0xaca692]);
    }
    join(rail,'Duas fitas de esbarro nas bordas do tampo',borders,ceramic);

    for(const side of [-1,1]){
      const post=part('Pilar de zellige '+(side>0?'direito':'esquerdo'),root,side*2.307,0,-.879);
      const layers=[];
      for(const [y,w,h,c] of [[-1.034,.622,.169,0xb4977d],[-.893,.565,.100,0xbb9e84],
        [-.771,.510,.140,0xd1b79c],[.223,.453,1.982,0xac9a82],
        [1.155,.521,.093,0xbaa185],[1.268,.584,.102,0xc0ab8b],
        [1.364,.628,.094,0xc9b196],[1.433,.565,.038,0xb2977e]]){
        layers.push([panel(w,h,w,.019).translate(0,y,0),c]);
      }
      join(post,'Sapata, fuste e capitel de pedra',layers,carved);
      const glazes=[];
      for(let face=0;face<4;face++){
        const angle=face*pi/2;
        for(let v=0;v<12;v++)for(let u=0;u<3;u++){
          const x=(u-1)*.139,y=-.655+v*.148;
          const faceTone=mix[(v%3===1&&u===1)?4:(u+v+side+5)%2?2:3];
          glazes.push([panel(.131,.142,.019,.005).translate(x,y,.238).rotateY(angle),faceTone]);
          if(u===1&&v%3===1)glazes.push([plate(polar(8,.049,0,.61),.004)
            .translate(x,y,.249).rotateY(angle),mix[1]]);
        }
        for(const y of [-.741,1.069])glazes.push([panel(.441,.058,.049,.008)
          .translate(0,y,.240).rotateY(angle),0xb49866]);
      }
      join(post,'Faixas geométricas esmaltadas no fuste',glazes,ceramic);
    }

    const fixture=part('Suporte fixo da lanterna da varanda',root,2.303,1.267,-.605);
    const fix=[
      [panel(.323,.230,.039,.031).translate(0,-.025,-.053),0x8f755a],
      [cord([[0,-.131,-.033],[0,-.053,.002],[-.008,.029,.079],
        [-.018,.023,.151],[-.021,-.024,.151]],.015,14,6),0xb4976d],
      [new T.TorusGeometry(.024,.006,6,17).rotateY(pi/2).translate(-.020,-.035,.147),0xb19063],
    ];
    for(const x of [-.111,.111])for(const y of [-.095,.048]){
      fix.push([new T.SphereGeometry(.016,8,5).scale(1,1,.67).translate(x,y,-.019),0xc4a279]);
    }
    join(fixture,'Placa, arco do braço e gancho rebitado',fix,
      K.vcol({roughness:.45,metalness:.52,emissive:0x7e644a,emissiveIntensity:.27}));
    const pivot=part('Pivô da lanterna suspensa',fixture,-.020,-.052,.147);
    for(let i=0;i<5;i++){
      const link=new T.TorusGeometry(.018,.0033,5,14).scale(.67,1,1);
      link.rotateY(i%2?pi/2:0);
      add(pivot,'Elo da corrente '+(i+1),link,blackBronze,0,-.019-i*.029,0);
    }
    const lantern=part('Lanterna de latão com dezoito recortes',pivot,0,-.378,0);
    const profiles=[];
    for(let i=0;i<6;i++){
      const theta=i*tau/6;
      const outline=[[-.072,-.132],[.072,-.132],[.071,.129],[-.071,.129]];
      const holes=[
        polar(16,.049,pi/2,.60),
        polar(4,.028,0).map(([x,y])=>[x*.67,y+.083]),
        polar(4,.028,0).map(([x,y])=>[x*.67,y-.084]),
      ];
      const lid=plate(outline,.0063,holes).translate(0,0,.119).rotateY(theta);
      profiles.push([lid,i%2?0xaf8a5b:0xc7a372]);
      profiles.push([lathe([[0,-.138],[.009,-.138],[.010,-.121],[.007,.125],
        [.009,.131],[0,.133]],9).translate(-.066,0,.122).rotateY(theta),0xb29564]);
    }
    join(lantern,'Seis chapas com estrelas e losangos vazados',profiles,
      K.vcol({roughness:.46,metalness:.57,emissive:0x886448,emissiveIntensity:.44}));
    add(lantern,'Tampa torneada com argola',lathe([[0,.121],[.145,.121],[.149,.132],
      [.147,.147],[.125,.158],[.093,.175],[.064,.197],[.036,.217],[.021,.220],[0,.221]],28),brass);
    add(lantern,'Argola acima da tampa',new T.TorusGeometry(.023,.0039,5,17),blackBronze,0,.229,0);
    add(lantern,'Base dobrada com bacia de óleo',lathe([[0,-.169],[.062,-.169],[.098,-.160],
      [.128,-.151],[.151,-.137],[.146,-.124],[.125,-.122],[.082,-.134],[.047,-.140],[0,-.137]],28),brass);
    add(lantern,'Bico de suporte do pavio',lathe([[0,-.137],[.036,-.137],[.038,-.122],
      [.023,-.111],[.019,-.100],[.011,-.089],[0,-.089]],14),blackBronze);
    const flame=add(lantern,'Chama em forma de gota',lathe([[0,-.002],[.020,-.001],[.027,.014],
      [.024,.030],[.017,.047],[.009,.064],[.002,.071],[0,.078]],14),K.glow(0xffb563,1.43),0,-.091,0);
    const light=add(lantern,'Centro quente junto ao pavio',new T.SphereGeometry(.013,10,7)
      .scale(.68,1.16,.68),K.glow(0xffe0b1,1.62),0,-.066,0);
    K.tick((dt,t)=>{
      pivot.rotation.x=.055*Math.sin(t*.76+.91);
      pivot.rotation.z=.068*Math.sin(t*.91);
      flame.scale.y=.92+.10*Math.sin(t*7.6)+.058*Math.sin(t*11.4);
      flame.rotation.z=.11*Math.sin(t*6.9);
      light.scale.setScalar(.97+.1*Math.sin(t*9.08));
    });
  },
});
