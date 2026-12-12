
// ---- 06-carnaval.js
// 06 · Bloco em Santa Teresa: um bloco de carnaval desce a ladeira do bonde no fim de tarde, Rio de Janeiro.
// Dois níveis: a rua de paralelepípedos com os trilhos e o bondinho amarelo parado (nível 0) e o largo do mirante (nível 1),
// ligados por uma escadaria de azulejos no estilo Selarón. O sniper está na torre da igrejinha no morro em frente.
// Todo mundo fantasiado, confete no ar: o sniper precisa ler fantasias, gestos e as mudanças que as missões deixam na rua.
const CARNAVAL_ESCADA = { x: -3.8, frente: -6.6, comprimento: 3.8, degraus: 14, entrada: -5.8, saida: -10.9 };
const CARNAVAL_OLHO = [-4, 15, 50];
const CARNAVAL_SINEIRA = { tampo: -.79, frente: -1.29, fundo: 2.40 };

// Agrupa malhas estáticas com o mesmo material para reduzir as chamadas de desenho.
function carnavalFundirEstaticos(T, root, aparte) {
  root.updateMatrixWorld(true);
  const inverse=new T.Matrix4().copy(root.matrixWorld).invert();
  const buckets=new Map();
  const attributes={position:3,normal:3,uv:2};
  root.traverse(mesh=>{
    if(!mesh.isMesh||mesh.isInstancedMesh||Array.isArray(mesh.material)||mesh.renderOrder)return;
    for(let part=mesh;part&&part!==root;part=part.parent){
      if(part===aparte||part.userData.dyn||!part.visible)return;
    }
    const {material,geometry,castShadow,receiveShadow}=mesh;
    if(material.transparent||material.blending!==T.NormalBlending)return;
    if(Object.keys(geometry.attributes).sort().join(',')!=='normal,position,uv'||geometry.morphAttributes.position)return;
    const key=material.uuid+'|'+castShadow+'|'+receiveShadow;
    if(!buckets.has(key))buckets.set(key,{material,castShadow,receiveShadow,meshes:[]});
    buckets.get(key).meshes.push(mesh);
  });
  for(const {material,castShadow,receiveShadow,meshes} of buckets.values()){
    if(meshes.length<2)continue;
    const parts=meshes.map(mesh=>{
      const transform=new T.Matrix4().multiplyMatrices(inverse,mesh.matrixWorld);
      const geometry=mesh.geometry.index?mesh.geometry.toNonIndexed():mesh.geometry.clone();
      geometry.applyMatrix4(transform);
      if(transform.determinant()<0){
        for(const [name,size] of Object.entries(attributes)){
          const data=geometry.attributes[name].array;
          for(let i=0;i<data.length;i+=size*3)for(let j=0;j<size;j++){
            const swapped=data[i+size+j];
            data[i+size+j]=data[i+size*2+j];data[i+size*2+j]=swapped;
          }
        }
      }
      return geometry;
    });
    const geometry=new T.BufferGeometry();
    for(const [name,size] of Object.entries(attributes)){
      const data=new Float32Array(parts.reduce((sum,part)=>sum+part.attributes[name].array.length,0));
      let offset=0;
      for(const part of parts){
        const source=part.attributes[name].array;
        data.set(source,offset);offset+=source.length;
      }
      geometry.setAttribute(name,new T.BufferAttribute(data,size));
    }
    const combined=new T.Mesh(geometry,material);
    combined.castShadow=castShadow;combined.receiveShadow=receiveShadow;
    root.add(combined);
    for(const mesh of meshes)mesh.parent.remove(mesh);
  }
}
Object.assign(MIRA_CENARIOS[5], {
  id: 'carnaval',
  nome: 'Bloco em Santa Teresa',
  lugar: 'Ladeira do bonde, Santa Teresa, Rio de Janeiro',
  hora: 'fim de tarde de carnaval',
  resumo: 'O bloco desce a ladeira de paralelepípedos: bateria, carro de som, bondinho amarelo parado nos trilhos, churrasquinho na brasa e a escadaria de azulejos subindo até o mirante sobre a Baía de Guanabara. Confete pra todo lado.',
  sniper: { pos: CARNAVAL_OLHO, desc: 'torre da igrejinha no morro em frente, entre os sinos' },
  niveis: [
    { nome: 'ladeira do bonde', y: 0, x0: -14.5, x1: 14.5, z0: -6.4, z1: 10 },
    { nome: 'largo do mirante', y: 2.8, x0: -9.2, x1: 9.2, z0: -12.6, z1: -7.1 },
  ],
  escadas: (() => {
    const { x, frente, comprimento, degraus, entrada, saida } = CARNAVAL_ESCADA;
    const percurso = entrada - saida;
    const inicio = (entrada - frente - comprimento / (2 * degraus)) / percurso;
    return [{ de: 0, para: 1, a: [x, entrada], b: [x, saida], subida: [inicio, inicio + comprimento / percurso], rotulo: 'escadaria de azulejos' }];
  })(),
  convidados: 28,
  inicio: [0.4, 6.4, 0],
  ambiente: {
    ceu: ['#3d4f93', '#8a6fae', '#ee8f78', '#ffcf8f'], neblina: [0xeab08e, 90, 430], hemi: [0xa8b4e8, 0x6a4a34, 0.42],
    sol: [0xffa868, 1.25, -20, 15, 17], preenche: [0xff9070, 0.22], exposicao: 0.88, bloom: 0.32, semReflexo: true,
  },
  // o que os convidados fazem parados em cada tipo de vaga (anims do jogo: 22 mãos para trás, 23 braços cruzados, 24 esfregando as mãos, 25 reverência)
  rotinas: { view: [3, 3, 0], talk: [4, 3, 3] },
  guardaRoupa: {
    ternos: [[0xc8322f, 'camisa vermelha do bloco'], [0x1f9a6a, 'abadá verde do bloco'], [0xffd23f, 'abadá amarelo'], [0xf6f3ec, 'camisa branca'], [0x2e5fa8, 'camisa azul'], [0xff5da2, 'camisa rosa-choque'], [0x6b3f8c, 'camisa roxa'], [0xff7a2a, 'camisa laranja']],
    vestidos: [[0xff3d7f, 'vestido rosa de paetê'], [0xffd23f, 'vestido amarelo de chita'], [0x2ec4b6, 'vestido turquesa'], [0xc8322f, 'vestido vermelho de bolinha'], [0xf6f3ec, 'vestido branco'], [0x9b5de5, 'vestido lilás'], [0x1f9a6a, 'vestido verde do bloco']],
    vestidoChance: 0.48, longo: 0.12, taca: 0.55, tacas: ['tumbler', 'tumbler', 'tumbler', 'wine'], drinks: [0xf2c14e, 0xf2c14e, 0xc8e070, 0xffd9a0, 0xff7a2a],
    extra(o, r) {
      const pk = (a) => a[Math.floor(r() * a.length)], q = r();
      // a bloco is T-shirts (abadás), shorts or jeans and sneakers, not suits; the costumes below go on top
      if (!o.dress) { o.tee = true; const k = Math.floor(q * 997) % 5; o.shorts = k < 3; o.pants = [0x2a4a7a, 0xd8c8a0, 0x1b1b1f, 0x3a5a8a, 0xf6f3ec][k]; o.shoe = [0xf2f2ee, 0x1b1b1f, 0xc8322f][k % 3]; o.shoeStyle = 'sneaker'; o.bow = false; o.pocket = 0; o.vest = 0; o.watch = k === 4 ? 'steel' : false; }
      if (q < 0.12) { o.main = 0xf6f3ec; o.pants = o.dress ? o.pants : 0xf6f3ec; if (!o.dress) o.stripes = 0x1f3a8a; o.hat = 'cap'; o.hatColor = 0xf6f3ec; o.hatBand = 0x1f3a8a; o.name = o.dress ? 'fantasia de marinheira, quepe branco' : 'fantasia de marinheiro, camisa listrada'; if (!o.dress) o.shorts = false; }
      else if (q < 0.21) { o.hat = 'tricorn'; o.hatColor = 0x16161a; o.mask = o.dress ? 'domino' : 'eyepatch'; o.maskColor = 0x16161a; o.sash = 0xc8322f; if (!o.dress) { o.main = 0x1b1b1f; o.stripes = 0xf6f3ec; } o.name = o.dress ? 'fantasia de pirata, faixa vermelha' : 'fantasia de pirata, tapa-olho e tricórnio'; }
      else if (q < 0.33) { o.lei = pk([0xff5d8f, 0xffd23f, 0xff7a2a, 0xf6f3ec, 0x9b5de5]); o.hat = 'boater'; o.hatColor = 0xe9d79a; o.hatBand = pk([0xc8322f, 0x1f9a6a, 0xff5d8f]); o.name += ', fantasia de havaiano, colar de flores'; }
      else if (q < 0.43) { o.hat = 'feathers'; o.hatColor = pk([0xff3d7f, 0x2ec4b6, 0xffd23f, 0x9b5de5]); o.name += ', cocar de plumas'; }
      else if (q < 0.51) { o.glasses = 'sun'; o.earring = true; o.accent = 0xd9a441; o.name += ', óculos escuros e glitter'; }
      else if (q < 0.59) { o.hat = 'boater'; o.hatColor = 0xe2c98a; o.hatBand = 0x8b1e2d; o.name += ', chapéu de palha'; }
      else if (q < 0.65) { o.hat = 'flower'; o.hatColor = pk([0xff5d8f, 0xffd23f, 0xff7a2a]); o.name += ', flor no cabelo'; }
      else if (q < 0.70) { o.hat = 'tiara'; o.mask = 'domino'; o.maskColor = pk([0xff3d7f, 0xd9a441, 0x2ec4b6]); o.name += ', máscara colorida e tiara'; }
      else if (q < 0.74) { o.hat = 'cowboy'; o.hatColor = 0x8a5a2a; o.scarf = 0xc8322f; o.name += ', fantasia de caubói'; }
      else if (q < 0.77) { o.hat = 'chef'; o.apron = 0xf6f3ec; o.name += ', fantasia de cozinheiro'; }
      else if (q < 0.80) { o.hat = 'turban'; o.hatColor = pk([0xffd23f, 0xff5d8f]); o.name += ', turbante de baiana'; }
      if (r() < 0.16) { o.lei = o.lei || pk([0xff5d8f, 0xffd23f, 0xf6f3ec]); if (!/colar/.test(o.name)) o.name += ', colar de flores'; }
      if (o.dress && r() < 0.18) { o.propL = 'fan'; o.propColor = pk([0xff3d7f, 0xffd23f, 0x2ec4b6]); o.clutch = false; o.name += ', leque'; }
      else if (!o.dress && r() < 0.1) { o.propL = 'tambourine'; o.name += ', pandeiro'; }
    },
  },
  elenco: [
    { x: 1.0, z: 2.1, rot: 0.9, anim: 3, fala: 'Cortejo bonito é o que nunca deixa a bandeira tocar o chão.', outfit: { dress: false, tails: true, epaulets: 0xd9a441, main: 0xf6f3ec, pants: 0xf6f3ec, shirt: 0xe8c25a, tie: 0xd9a441, bow: true, gloves: 0xffffff, skin: 4, hair: 0x1a1411, hairStyle: 'short', hat: 'tricorn', hatColor: 0xf6f3ec, hatBand: 0xd9a441, stripes: 0xd9a441, propL: 'fan', propColor: 0xd9a441, accent: 0xd9a441, name: 'mestre-sala Seu Jorjão, de casaca branca bordada a ouro e bicorne' } },
    { x: 2.7, z: 2.8, rot: -2.2, anim: 3, fala: 'Essa bandeira já subiu essa ladeira quarenta carnavais.', outfit: { dress: true, gown: true, satin: true, skirtStyle: 'flared', main: 0x1f9a6a, skirt: 0x1f9a6a, accent: 0xd9a441, necklace: true, earring: true, gloves: 0xffffff, skin: 5, hair: 0x1a1411, hairStyle: 'bun', hat: 'tiara', prop: 'umbrella', propColor: 0xffd23f, name: 'porta-bandeira Dona Celeste, de saia rodada verde e o pavilhão amarelo do bloco' } },
    { x: -1.9, z: 3.7, rot: 0.3, anim: 3, fala: 'Samba no pé não se ensina, se herda!', outfit: { dress: true, gown: false, satin: true, sequin: true, main: 0xffd23f, accent: 0xff3d7f, necklace: true, earring: true, shoe: 0xd9a441, skin: 3, hair: 0x2a1a12, hairStyle: 'long', hat: 'feathers', hatColor: 0xff3d7f, name: 'passista Jéssica, de cocar de plumas e paetê dourado' } },
    { x: -6.3, z: -1.0, rot: 0.4, anim: 14, fala: 'Tamborim é o tempero: sem ele o samba fica sem sal.', outfit: { dress: false, camisa: true, openCollar: true, main: 0x1f9a6a, pants: 0xf6f3ec, shirt: 0xffd23f, tie: 0x1f9a6a, skin: 2, hair: 0x1a1411, beard: true, hat: 'fedora', hatColor: 0xf6f3ec, hatBand: 0x1f9a6a, prop: 'baton', propL: 'tambourine', name: 'ritmista Dudu do Tamborim, de camisa verde da bateria e panamá' } },
    { x: 2.25, z: -5.35, rot: 0.7, anim: 10, fala: 'Limão, cachaça e gelo. Açúcar é a gosto do freguês.', outfit: { dress: false, tee: true, main: 0xf2efe8, pants: 0x3a4a6a, shirt: 0xf2efe8, tie: 0xf2efe8, skin: 4, hair: 0xa9a9a9, beard: true, apron: 0x2c9a4b, hat: 'cap', hatColor: 0xffd23f, hatBand: 0x2c9a4b, prop: 'shaker', name: 'Seu Valdir da caipirinha, de avental verde e boné amarelo' } },
    { x: 7.9, z: 1.9, rot: -0.6, anim: 3, fala: 'Bloco passa, eu passo junto. E a ladeira fica um brinco!', outfit: { dress: false, zipJacket: true, shoeStyle: 'boot', main: 0xff6a1a, pants: 0xff6a1a, shirt: 0xff6a1a, tie: 0xff6a1a, stripes: 0xdfeaea, skin: 5, hair: 0x1a1411, hat: 'cap', hatColor: 0xff6a1a, hatBand: 0xdfeaea, gloves: 0xf2c14e, prop: 'broom', name: 'gari Tião Vassoura, de uniforme laranja, sambando' } },
    { x: -9.0, z: 8.9, rot: 2.6, anim: 18, fala: 'Is this the line for the… cai-pi-ri-nha?', outfit: { dress: false, camisa: true, openCollar: true, shoeStyle: 'sneaker', main: 0x2ec4b6, pants: 0xd8c8a0, shirt: 0xff7a2a, tie: 0xffd23f, skin: 0xf09a86, hair: 0xd9b46a, hairStyle: 'short', glasses: 'sun', hat: 'boater', hatColor: 0xe9d79a, hatBand: 0x2e5fa8, lei: 0xff5d8f, prop: 'camera', name: 'turista gringo Kevin, vermelho de sol, de camisa florida, colar havaiano e câmera' } },
    { x: 4.3, z: 7.45, rot: 0.5, anim: 13, fala: 'O bonde para, mas o samba não.', outfit: { dress: false, main: 0xf6f3ec, pants: 0xf6f3ec, shirt: 0xc8322f, tie: 0x16161a, skin: 4, hair: 0xa9a9a9, beard: true, hat: 'fedora', hatColor: 0xf6f3ec, hatBand: 0x16161a, prop: 'cavaco', pocket: 0xc8322f, name: 'Mestre Zé do Cavaco, de terno branco, encostado no estribo do bonde' } },
  ],
  missoes: [
    { k: 'estandarte', label: 'Trocar o estandarte do bloco', where: 'mastro ao lado da bateria', s: [1.7, -1.7], l: [0.9, -2.6] },
    { k: 'freio', label: 'Soltar o freio do bonde', where: 'bondinho amarelo, cabine da frente', s: [13.75, 5.7], l: [12.6, 5.7] },
    { k: 'som', label: 'Cortar o fio do carro de som', where: 'cabo do trio, junto ao poste da esquerda', s: [-9.2, -5.0], l: [-10.0, -5.4] },
    { k: 'surdo', label: 'Trocar o surdo de marcação', where: 'bateria, fileira de trás', s: [-5.6, -4.3], l: [-5.6, -3.3] },
    { k: 'fita', label: 'Amarrar as fitas no azulejo', where: 'alto da escadaria Selarón, no mirante', s: [-6.0, -8.7], l: [-5.3, -8.7], lv: 1 },
    { k: 'brasa', label: 'Apagar a brasa do churrasquinho', where: 'carrinho de churrasquinho, à direita', s: [11.4, -1.85], l: [11.4, -3.0] },
    { k: 'placa', label: 'Virar a placa da caipirinha', where: 'barraca de caipirinha, encostada no muro', s: [7.15, -4.2], l: [6.75, -5.0] },
    { k: 'pipa', label: 'Soltar a pipa do mirante', where: 'guarda-corpo do mirante, à direita', s: [7.3, -11.9], l: [7.3, -12.8], lv: 1 },
    { k: 'grafite', label: 'Assinar o grafite do muro', where: 'muro grafitado, à esquerda da escadaria', s: [-7.0, -5.65], l: [-7.0, -6.6] },
  ],
  build(K) {
    const T = K.T, M = K.M, R = K.r, root = K.root, L1 = 2.8;
    // ------------------------------------------------------------ utilidades
    const rr = (g, x, y, w, h, r) => { g.beginPath(); g.moveTo(x + r, y); g.arcTo(x + w, y, x + w, y + h, r); g.arcTo(x + w, y + h, x, y + h, r); g.arcTo(x, y + h, x, y, r); g.arcTo(x, y, x + w, y, r); g.closePath(); };
    const cat = (a, b, sag, n = 20) => { const p = []; for (let i = 0; i <= n; i++) { const u = i / n; p.push(new T.Vector3(a[0] + (b[0] - a[0]) * u, a[1] + (b[1] - a[1]) * u - Math.sin(u * Math.PI) * sag, a[2] + (b[2] - a[2]) * u)); } return p; };
    const wireM = new T.LineBasicMaterial({ color: 0x141416 });
    const wire = (a, b, sag, m = wireM, parent = root) => { const l = new T.Line(new T.BufferGeometry().setFromPoints(cat(a, b, sag)), m); parent.add(l); return l; };
    const tube = (pts, r, m, o = {}) => K.add(new T.TubeGeometry(new T.CatmullRomCurve3(pts.map(p => new T.Vector3(p[0], p[1], p[2]))), o.seg || 48, r, o.rs || 5, false), m, 0, 0, 0, { cast: o.cast !== false, parent: o.parent });
    const D = (o) => { o.userData.dyn = 1; return o; };
    const css = (c) => '#' + new T.Color(c).getHexString();
    const wood = K.mat(0x7a4a26, { roughness: 0.65 }), woodDark = K.mat(0x4a2e18, { roughness: 0.7 }), darkM = K.mat(0x1d1d20, { roughness: 0.55, metalness: 0.4 });
    const plaster = K.mat(0xe2c79a, { roughness: 0.9 }), stoneM = K.mat(0xb9ab94, { roughness: 0.9 }), concrete = K.mat(0xa8a49c, { roughness: 0.95 });
    const redM = K.mat(0xb8262a, { roughness: 0.5 }), steel = K.metal(0x9a9ea6, 0.35);
    const whiteP = K.mat(0xf3efe6, { roughness: 0.6 });

    // ------------------------------------------------------------ texturas
    const cobTex = (rep) => K.canvasTex(1024, 1024, (g, w, h) => {
      g.fillStyle = '#584e47'; g.fillRect(0, 0, w, h);
      const rows = 22, rh = h / rows;
      for (let j = 0; j < rows; j++) { let x = -(j % 2) * 22 - R() * 10; while (x < w) { const bw = 34 + R() * 22, v = 122 + R() * 51, wm = R() * 20; g.fillStyle = `rgb(${v + wm | 0},${v + wm * 0.55 | 0},${v - 6 | 0})`; rr(g, x + 3, j * rh + 3, bw - 6, rh - 6, 8); g.fill(); g.fillStyle = 'rgba(255,240,220,.09)'; rr(g, x + 6, j * rh + 4, bw - 12, (rh - 6) * 0.38, 5); g.fill(); x += bw; } }
      for (let k = 0; k < 40; k++) { g.fillStyle = 'rgba(40,60,30,.25)'; g.fillRect(R() * w, R() * h, 2 + R() * 30, 2); }
      K.grain(g, w, h, 16);
    }, rep);
    const calcTex = (rep, kind) => K.canvasTex(512, 512, (g, w, h) => {
      g.fillStyle = '#6a645a'; g.fillRect(0, 0, w, h); const s = 11;
      for (let y = 0; y < h; y += s) for (let x = 0; x < w; x += s) {
        const cx = x + s / 2, cy = y + s / 2; let dark;
        if (kind === 'onda') dark = Math.abs(((cy + Math.sin(cx / w * Math.PI * 4) * 46 + 512) % 128) - 64) < 20;
        else { const dx = (cx % 128) - 64, dy = (cy % 128) - 64, a = Math.atan2(dy, dx), rad = Math.hypot(dx, dy); dark = (rad < 48 && Math.cos(a * 4) > 0.2 && rad > 14) || rad < 7; }
        const v = dark ? 38 + R() * 26 : 214 + R() * 32;
        g.fillStyle = dark ? `rgb(${v | 0},${v | 0},${v + 4 | 0})` : `rgb(${v | 0},${v - 7 | 0},${v - 18 | 0})`;
        g.fillRect(x + 1 + R() * 1.5, y + 1 + R() * 1.5, s - 2.6, s - 2.6);
      }
      K.grain(g, w, h, 10);
    }, rep);
    const mosaic = (w, h, cell, pal, rep) => K.canvasTex(w, h, (g, W, H) => {
      g.fillStyle = '#d9d2c4'; g.fillRect(0, 0, W, H);
      for (let y = 0; y < H; y += cell) for (let x = 0; x < W; x += cell) {
        const c = pal[Math.floor(R() * pal.length)], q = R(), j = 1.5 + R();
        g.fillStyle = c; g.fillRect(x + j, y + j, cell - 2 * j, cell - 2 * j);
        if (q < 0.1) { g.fillStyle = '#f6f3ec'; g.beginPath(); g.arc(x + cell / 2, y + cell / 2, cell * 0.3, 0, 7); g.fill(); g.fillStyle = pal[Math.floor(R() * pal.length)]; g.beginPath(); g.arc(x + cell / 2, y + cell / 2, cell * 0.15, 0, 7); g.fill(); }
        else if (q < 0.17) { g.fillStyle = '#f2efe6'; g.fillRect(x + j, y + j, cell - 2 * j, cell - 2 * j); g.strokeStyle = '#2a4aa8'; g.lineWidth = Math.max(1.5, cell / 14); g.beginPath(); g.moveTo(x + cell / 2, y + 3); g.lineTo(x + cell - 3, y + cell / 2); g.lineTo(x + cell / 2, y + cell - 3); g.lineTo(x + 3, y + cell / 2); g.closePath(); g.stroke(); g.beginPath(); g.arc(x + cell / 2, y + cell / 2, cell * 0.12, 0, 7); g.stroke(); }
        else if (q < 0.21) { g.fillStyle = '#1f9a4a'; g.fillRect(x + j, y + j, cell - 2 * j, cell - 2 * j); g.fillStyle = '#ffd23f'; g.beginPath(); g.moveTo(x + cell / 2, y + 4); g.lineTo(x + cell - 4, y + cell / 2); g.lineTo(x + cell / 2, y + cell - 4); g.lineTo(x + 4, y + cell / 2); g.fill(); g.fillStyle = '#2a4aa8'; g.beginPath(); g.arc(x + cell / 2, y + cell / 2, cell * 0.16, 0, 7); g.fill(); }
        else if (q < 0.24) { g.fillStyle = '#1a1a1a'; g.font = `700 ${cell * 0.32 | 0}px sans-serif`; g.textAlign = 'center'; g.fillText(['RIO', 'LAPA', 'AMOR', 'BRASIL', '1990'][Math.floor(R() * 5)], x + cell / 2, y + cell * 0.6); }
        g.fillStyle = 'rgba(255,255,255,.2)'; g.fillRect(x + j + 1, y + j + 1, cell - 2 * j - 4, Math.max(2, cell * 0.08));
      }
      K.grain(g, W, H, 10);
    }, rep);
    const selaronRed = ['#c8202a', '#d42a2a', '#b81e28', '#e03a2a', '#c8202a', '#a8182a', '#ffd23f', '#1f9a4a', '#2a4aa8', '#f2efe6'];
    const selaronMix = ['#c8202a', '#ffd23f', '#1f9a4a', '#2a4aa8', '#f2efe6', '#ff7a2a', '#e84a8a', '#c8202a', '#3ab0d8'];
    const winPath = (g, arch, x, y, w, h) => { g.beginPath(); if (arch) { g.moveTo(x, y + h); g.lineTo(x, y + w / 2); g.arc(x + w / 2, y + w / 2, w / 2, Math.PI, 0); g.lineTo(x + w, y + h); } else g.rect(x, y, w, h); g.closePath(); };

    // ------------------------------------------------------------ rua, via do bonde e calçadas
    const pass = K.group(); pass.name = 'Pavimento da ladeira';
    const rod = (a, b, r, end = r, sides = 7) => {
      const p = new T.Vector3(...a), q = new T.Vector3(...b), axis = q.clone().sub(p);
      const orient = new T.Quaternion().setFromUnitVectors(new T.Vector3(0, 1, 0), axis.clone().normalize());
      return new T.CylinderGeometry(end, r, axis.length(), sides)
        .applyMatrix4(new T.Matrix4().makeRotationFromQuaternion(orient)).translate(...p.addScaledVector(axis, .5).toArray());
    };
    const plankGeo = (w, h, d, r = .012) => MIRA_BEVELED_PANEL(T, w, h, d, r);
    const activeLimit = 16.20, trackZ = 5.7, trackCenters = [5.2, 6.2];
    const stoneMap = cobTex([22.5, 3.25]);
    const setts = K.texMat(stoneMap, { relief:.40,roughness:.86,emissiveMap:stoneMap,emissive:0xa59084,emissiveIntensity:.25 });
    const remapFloor = (mesh, a, b, c, d, u0, u1, v0, v1) => {
      const uv = mesh.geometry.attributes.uv;
      for (let i = 0; i < uv.count; i++) uv.setXY(i,
        ((a + uv.getX(i) * (c - a)) - u0) / (u1 - u0),
        (v1 - (d - uv.getY(i) * (d - b))) / (v1 - v0));
    };
    const apron = K.group(0, 0, 0, 0, pass); apron.name = 'Paralelepípedos da rua';
    for (const [a, b] of [[-45, -activeLimit], [activeLimit, 45]]) {
      const m = K.floor(a, -4.60, b, 8.40, setts, { parent: apron, y: -.008 });
      m.name = 'Continuação texturizada da rua';
      remapFloor(m, a, -4.6, b, 8.4, -45, 45, -4.6, 8.4);
    }
    const grout = K.mat(0x5f5550, { roughness: .96 });
    K.floor(-activeLimit, -4.60, activeLimit, 8.40, grout, { parent: apron, y: -.032 }).name = 'Rejunte escavado entre as pedras';
    const stoneColors = [0x8a8077, 0xa09585, 0x96887a, 0x807c75, 0xa09890, 0x79736e];
    const streetMat = K.vcol({ roughness: .82, metalness: .037, emissive: 0x3d3430, emissiveIntensity: .14 });
    const neutral = new T.Color();
    // Um anel vertical e uma face superior chanfrada, com tamanhos e tons próprios.
    const tileBatch = (list, parent, name, bevel = true) => {
      const positions = [], colors = [], faces = [];
      for (const { x, y, z, w, d, hue, offset } of list) {
        const hw = w * .5, hd = d * .5, cut = Math.min(hw, hd) * .30;
        const contour = bevel
          ? [[-hw+cut,-hd],[hw-cut,-hd],[hw,-hd+cut],[hw,hd-cut],[hw-cut,hd],[-hw+cut,hd],[-hw,hd-cut],[-hw,-hd+cut]]
          : [[-hw,-hd],[hw,-hd],[hw,hd],[-hw,hd]];
        const n = contour.length, base = positions.length / 3;
        neutral.set(hue);
        for (let row = 0; row < 2; row++) {
          const taper = row ? .91 : 1, power = row ? 1.06 : .80;
          for (const [u, v] of contour) {
            positions.push(x + u * taper + v * offset, y + (row ? .011 + u * offset * .08 : -.018), z + v * taper);
            colors.push(neutral.r * power, neutral.g * power, neutral.b * power);
          }
        }
        for (let i = 0; i < n; i++) {
          const j = (i + 1) % n, a = base + i, b = base + j;
          faces.push(a, a+n, b, b, a+n, b+n);
        }
        for (let i = 1; i < n - 1; i++) faces.push(base+n, base+n+i+1, base+n+i);
      }
      const geometry = new T.BufferGeometry();
      geometry.setAttribute('position', new T.Float32BufferAttribute(positions, 3));
      geometry.setAttribute('color', new T.Float32BufferAttribute(colors, 3));
      geometry.setIndex(faces); geometry.computeVertexNormals();
      const mesh = K.add(geometry, streetMat, 0, 0, 0, { parent, cast: false });
      mesh.name = name; mesh.userData.count = list.length; mesh.raycast = () => {};
      return mesh;
    };
    const drains = [[-6.5, -4.3], [9.5, -4.3], [-12, 8.1]], coverPos = [-1.2, 1];
    const buried = (x, z, w, d) => drains.some(([a,b]) => Math.abs(x-a) < w*.5+.415 && Math.abs(z-b) < d*.5+.154)
      || Math.hypot(Math.max(0, Math.abs(x-coverPos[0])-w*.45), Math.max(0, Math.abs(z-coverPos[1])-d*.45)) < .338;
    const rngRoad = K.rng(4801), lane = [[-4.53,5.10],[5.30,6.10],[6.30,8.33]];
    for (const [zone,[a,b]] of lane.entries()) {
      const stones = [], rows = Math.ceil((b-a)/.241), d = (b-a)/rows;
      for (let i = 0; i < rows; i++) {
        const z = a + (i + .5) * d;
        let x = -activeLimit + (i%2)*-.173;
        while (x < activeLimit - .039) {
          const width = .333 + rngRoad()*.137, xa = Math.max(x,-activeLimit), xb = Math.min(x+width,activeLimit);
          const w = xb-xa-.018, m = (xa+xb)/2, offset = (rngRoad()-.5)*.12;
          const hue = stoneColors[Math.floor(rngRoad()*stoneColors.length)], tone = rngRoad();
          if (w > .085 && !buried(m,z,w,d-.018)) stones.push({x:m,y:.006+tone*.004,z,w,d:d-.017,hue,offset});
          x += width;
        }
      }
      tileBatch(stones, apron, ['Pedras antes da via','Pedras entre os trilhos','Pedras junto à calçada da frente'][zone]);
    }
    const railway = K.group(0,0,0,0,pass); railway.name = 'Via de trilhos embutidos';
    const railTop = .053, railM = K.mat(0x54575c, { roughness:.57, metalness:.62 });
    const polished = K.mat(0xaaa5a0, { roughness:.39, metalness:.60, emissive:0x554a3d, emissiveIntensity:.15 });
    const oxide = K.mat(0x69544a, { roughness:.85, metalness:.45 });
    const railHousing = K.mat(0x3d3837,{roughness:.84,metalness:.29});
    const railProfile = (outline, length) => new T.ExtrudeGeometry(new T.Shape(outline.map(p => new T.Vector2(...p))), {
      depth:length, bevelEnabled:false
    }).rotateY(Math.PI/2).translate(-length*.5,0,0);
    const web = [[-.099,-.038],[.096,-.038],[.096,-.012],[.052,-.010],[.035,.029],[.038,.047],
      [.016,.048],[.014,.009],[-.038,.009],[-.041,.040],[-.063,.040],[-.067,-.011],[-.099,-.014]];
    for (const [i,z] of trackCenters.entries()) {
      const rail = K.group(0,0,z,0,railway); rail.name = 'Trilho com canal ' + (i+1);
      K.add(railProfile(web,90),railM,0,0,0,{parent:rail,cast:false}).name = 'Perfil de aço com vão para o friso';
      K.add(plankGeo(90,.012,.156,.003),railHousing,0,-.025,0,{parent:rail,cast:false});
      K.add(plankGeo(90,.010,.031,.003),polished,0,railTop-.005,-.026,{parent:rail,cast:false}).name = 'Cabeça polida do trilho';
      K.add(plankGeo(90,.009,.025,.002),oxide,0,.039,.053,{parent:rail,cast:false}).name = 'Guarda do sulco';
      const bolts=[],joiners=[];
      for(let x=-44.1;x<44.5;x+=.91) for(const side of [-1,1])
        bolts.push([x,.021,side*.081,Math.PI*.17*side,1]);
      for(let x=-42;x<=42;x+=5.25) joiners.push([x,.016,.063]);
      K.inst(new T.CylinderGeometry(.012,.015,.015,6),railM,bolts,{parent:rail,cast:false}).name='Fixações da via';
      K.inst(plankGeo(.144,.022,.040,.005),oxide,joiners,{parent:rail,cast:false}).name='Talas nas emendas';
    }

    const sidewalks = K.group(0,0,0,0,pass); sidewalks.name = 'Calçadas em pedra portuguesa';
    for(const [i,[a,b,repeat]] of [[-6.62,-4.60,1],[8.40,10.10,.85]].entries()){
      const pavement = K.group(0,0,0,0,sidewalks);
      pavement.name = i ? 'Calçada da mureta' : 'Calçada junto ao arrimo';
      const tex = calcTex([22,repeat],'onda');
      const mat = K.texMat(tex,{relief:.30,roughness:.87});
      for(const [min,max] of [[-45,-activeLimit],[activeLimit,45]]){
        const m=K.floor(min,a,max,b,mat,{parent:pavement,y:.060});
        m.name='Continuação da calçada';
        remapFloor(m,min,a,max,b,-45,45,a,b);
      }
      K.floor(-activeLimit,a,activeLimit,b,grout,{parent:pavement,y:.022}).name='Base das pedras portuguesas';
      const tiles=[],rng=K.rng(4809+i),rows=Math.ceil((b-a)/.145),cols=224;
      for(let row=0;row<rows;row++)for(let col=0;col<cols;col++){
        const unit=(b-a)/rows,span=2*activeLimit/cols;
        const z=a+(row+.5)*unit,x=-activeLimit+(col+.5)*span;
        const shape=z-(a+b)*.5+.28*Math.sin(x*1.58+i*.31);
        const dark=Math.abs(shape-.49)<.14||Math.abs(shape+.48)<.14;
        const shade=dark?[0x403b40,0x514c49,0x4c494b]:[0xd8cab4,0xc7bca9,0xbbb3a6];
        tiles.push({x,y:.045+rng()*.007,z,w:span-.009-rng()*.008,d:unit-.009,hue:shade[Math.floor(rng()*3)],offset:(rng()-.5)*.18});
      }
      tileBatch(tiles,pavement,'Ondas de pedras claras e escuras',false);
      const border=[],z=i?8.4:-4.6;
      for(let x=-44.63,j=0;x<45;x+=.73,j++){
        const g=plankGeo(.703,.116,.148,.011).translate(x,.027,z);
        border.push([g,[0xb4a898,0xc4b6a4,0xa3988b][j%3]]);
      }
      K.merge(border,streetMat,{parent:pavement,cast:false}).name='Fiada de meios-fios chanfrados';
    }
    const wallFront=K.group(0,0,10.28,0,pass);wallFront.name='Mureta da frente da ladeira';
    const mortarSkin=K.canvasTex(256,128,(g,w,h)=>{
      const rng=K.rng(7331);
      const tone=g.createLinearGradient(0,0,0,h);
      tone.addColorStop(0,'#d3b695');tone.addColorStop(.55,'#d1ad89');tone.addColorStop(1,'#b3977d');
      g.fillStyle=tone;g.fillRect(0,0,w,h);
      for(let i=0;i<1700;i++){
        g.fillStyle=i%3?'rgba(109,79,61,.12)':'rgba(245,222,189,.20)';
        g.fillRect(rng()*w,rng()*h,1+rng()*3,.65+rng()*2);
      }
      for(let i=0;i<12;i++){
        const x=rng()*w,y=h*(.67+rng()*.22);
        g.strokeStyle='rgba(124,98,77,.22)';g.lineWidth=.8;
        g.beginPath();g.moveTo(x,h);g.lineTo(x+2,y+3);g.lineTo(x-1,y);g.stroke();
      }
    },[23,1]);
    const painted=K.texMat(mortarSkin,{roughness:.92,relief:.24,
      emissive:0x8b6551,emissiveIntensity:.12});
    K.box(90,.75,.32,painted,0,.40,0,{parent:wallFront}).name='Corpo de reboco com umidade junto à base';
    const coping=[],baseCourses=[],pilasters=[];
    for(let i=0;i<90;i++){
      const x=-44.5+i;
      coping.push([plankGeo(.986,.082,.425,.021).translate(x,.807,0),
        [0xc9bba4,0xd8c8af,0xc1b09a][(i*7)%3]]);
      for(const side of [-1,1]){
        baseCourses.push([plankGeo(.973,.126,.068,.012).translate(x,.092,side*.149),
          [0x9c8c79,0xab9a86,0xae9a85,0xb3a291][(i+side+1)%4]]);
        if(i%4===1)pilasters.push(
          [plankGeo(.192,.563,.049,.013).translate(x+.43,.431,side*.153),0xbd9c7e],
          [plankGeo(.242,.088,.069,.010).translate(x+.43,.687,side*.159),0xc6ac93]);
      }
    }
    K.merge(coping,streetMat,{parent:wallFront,cast:false}).name='Capeamento de pedra em peças';
    K.merge(baseCourses,streetMat,{parent:wallFront,cast:false}).name='Fiada de rodapé nas duas faces da mureta';
    K.merge(pilasters,streetMat,{parent:wallFront,cast:false}).name='Pilastras rasas com remates';
    for(const z of [-.174,.174])
      K.box(90,.054,.046,stoneM,0,.728,z,{parent:wallFront,cast:false}).name='Friso sob o capeamento';
    // Alvenaria, drenos e vegetação que descem da mureta para a encosta.
    const vineTube=(points,r,n=8)=>new T.TubeGeometry(new T.CatmullRomCurve3(
      points.map(p=>new T.Vector3(...p))),n,r,5,false);
    const vineBark=K.vcol({roughness:.89,emissive:0x695047,emissiveIntensity:.12});
    const plantLeaf=(w,h,d)=>{
      const s=new T.Shape();
      s.moveTo(0,0);s.quadraticCurveTo(-w*.54,h*.05,-w*.48,h*.34);
      s.quadraticCurveTo(-w*.46,h*.74,0,h);
      s.quadraticCurveTo(w*.48,h*.67,w*.49,h*.31);
      s.quadraticCurveTo(w*.47,h*.05,0,0);
      const g=new T.ShapeGeometry(s,3),p=g.attributes.position;
      for(let i=0;i<p.count;i++){
        const x=p.getX(i),y=p.getY(i);
        p.setZ(i,d*Math.sin(Math.PI*y/h)-Math.abs(x)*.23);
      }
      g.computeVertexNormals();
      return g;
    };
    const ivyLeaf=plantLeaf(.143,.211,.027);
    const bract=plantLeaf(.078,.106,.021);
    const flowerHead=[];
    for(let j=0;j<3;j++){
      const a=j*Math.PI*2/3;
      const leaf=bract.clone().rotateX(.66).rotateZ(a).translate(0,.002,.006);
      const spark=new T.CylinderGeometry(.0062,.0039,.027,6).rotateX(Math.PI/2)
        .translate(Math.sin(a)*.014,Math.cos(a)*.014,.019);
      flowerHead.push([leaf,[0xff91bf,0xe35492,0xed619f][j]],[spark,0xffe5b5]);
    }
    const blossom=K.juntar(flowerHead);
    const bractMat=K.vcol({side:T.DoubleSide,roughness:.79,emissive:0x852854,emissiveIntensity:.28});
    const vineLeaf=K.mat(0x668459,{side:T.DoubleSide,roughness:.82,
      emissive:0x586e38,emissiveIntensity:.20});
    {
      const wall=K.group(0,0,0,0,pass);wall.name='Arrimo da encosta abaixo da mureta';
      // O reverso de taipa e argamassa fica junto da laje da rua.
      const pedra=K.canvasTex(512,256,(g,w,h)=>{
        g.fillStyle='#3a3428';g.fillRect(0,0,w,h);
        let y=0;while(y<h){const rh=26+R()*30;let x=-R()*40;while(x<w){
          const rw=40+R()*70,v=110+R()*50;
          g.fillStyle=`rgb(${v},${v-10},${v-28})`;g.fillRect(x+2,y+2,rw-4,rh-4);x+=rw;
        }y+=rh;}
        for(let k=0;k<40;k++){
          const x=R()*w,l=30+R()*120,gr=g.createLinearGradient(0,0,0,l);
          gr.addColorStop(0,'rgba(60,90,40,.7)');gr.addColorStop(1,'rgba(60,90,40,0)');
          g.fillStyle=gr;g.save();g.translate(x,0);g.fillRect(0,0,6+R()*16,l);g.restore();
        }
        K.grain(g,w,h,18);
      },[18,1.2]);
      const mortar=K.texMat(pedra,{roughness:.96,relief:.18,emissive:0x615447,emissiveIntensity:.19});
      const stone=K.vcol({roughness:.90,emissive:0x554d45,emissiveIntensity:.20});
      const growth=K.vcol({roughness:.94,emissive:0x596446,emissiveIntensity:.16});
      const backing=(a,b,l,h)=>{
        const o=K.box(b-a,h-l,.345,mortar,(a+b)*.5,(l+h)*.5,10.572,{parent:wall,cast:false});
        o.name='Miolo sólido de argamassa do arrimo';
      };
      const pitch=.462,top=.048,drainRow=2,drainY=top-(drainRow+.5)*pitch;
      const outlets=Array.from({length:12},(_,i)=>-41.75+i*7.60);
      const aroundDrain=(x,y,stem=x)=>{
        const center=outlets[T.MathUtils.clamp(Math.round((x+41.75)/7.60),0,outlets.length-1)];
        const distance=Math.abs(x-center);
        if(distance>.46)return x;
        const level=1-T.MathUtils.smoothstep(Math.abs(y-drainY),.22,.50);
        const force=1-T.MathUtils.smoothstep(distance,.22,.46);
        const side=Math.sign((Math.abs(stem-center)<.4?stem:x)-center)||1;
        return T.MathUtils.lerp(x,center+side*.411,level*force);
      };
      backing(-45,45,drainY+.15,top);
      backing(-45,45,-5.95,drainY-.15);
      let edge=-45;
      for(const x of outlets){
        backing(edge,x-.26,drainY-.15,drainY+.15);
        edge=x+.26;
      }
      backing(edge,45,drainY-.15,drainY+.15);
      const ring=new T.Shape();
      const poly=(shape,p)=>{
        shape.moveTo(...p[0]);for(const v of p.slice(1))shape.lineTo(...v);shape.closePath();
      };
      poly(ring,[[-.225,-.197],[.228,-.197],[.241,.182],[.183,.208],[-.201,.204],[-.239,.150]]);
      const opening=new T.Path();
      poly(opening,[[-.098,-.068],[-.092,.045],[-.059,.075],[.061,.075],[.098,.046],[.100,-.068]]);
      ring.holes.push(opening);
      const frame=new T.ExtrudeGeometry(ring,{depth:.159,bevelEnabled:true,
        bevelThickness:.015,bevelSize:.012,bevelSegments:1,curveSegments:1});
      const damp=K.mat(0x302d28,{roughness:.92});
      const lime=K.mat(0x7b6d59,{roughness:.96});
      for(const [i,x] of outlets.entries()){
        const drain=K.group(x,drainY,10.694,0,wall);
        drain.name='Dreno recuado de cantaria '+(i+1);
        const fit={parent:drain,cast:false};
        K.add(frame,lime,0,0,0,fit).name='Moldura vazada do dreno';
        K.box(.202,.153,.021,damp,0,0,-.204,fit).name='Fundo escuro do dreno';
        K.add(plankGeo(.191,.026,.253,.006).rotateX(.10),lime,0,-.082,.023,fit)
          .name='Peitoril inclinado do dreno';
      }
      const tones=[0x918476,0xa3907e,0x827e72,0x9e9386,0x7d7467,0x9d8a72];
      const rng=K.rng(28193),lots=Array.from({length:9},()=>[]);
      const addCourse=(row,a,b)=>{
        let x=a,first=true;
        while(x<b-.055){
          const distance=b-x,proposed=(first?.58:.68)+rng()*.62;
          const width=distance-proposed>.31?proposed:distance;
          first=false;
          const h=.415+rng()*.024,z=10.746+rng()*.023;
          // A encosta cobre as fiadas inferiores. O chanfro fica na parte exposta.
          const block=row<5?plankGeo(width-.043,h,.162,.035):new T.BoxGeometry(width-.026,h,.162);
          const v=block.attributes.position;
          const skew=(rng()-.5)*.041;
          for(let i=0;i<v.count;i++){
            const px=v.getX(i),py=v.getY(i);
            v.setXYZ(i,px+py*skew,py+Math.sin(px*7.1+row)*.006,v.getZ(i)+.017*Math.cos(px*4.8+py*2));
          }
          block.computeVertexNormals();
          const cx=x+width*.5;
          block.translate(cx,top-(row+.5)*pitch+(rng()-.5)*.009,z);
          const shade=tones[(row+Math.floor(rng()*tones.length))%tones.length];
          lots[Math.min(lots.length-1,Math.floor((cx+45)/10))].push([block,shade]);
          x+=width;
        }
      };
      for(let row=0;row<13;row++){
        if(row!==drainRow){addCourse(row,-45,45);continue;}
        let start=-45;
        for(const center of outlets){
          addCourse(row,start,center-.257);
          start=center+.257;
        }
        addCourse(row,start,45);
      }
      for(const [i,pieces] of lots.entries()){
        const mesh=K.merge(pieces,stone,{parent:wall,cast:false});
        mesh.name='Fiadas salientes do arrimo · trecho '+(i+1);
        mesh.userData.stones=pieces.length;
      }
      const stains=[];
      for(const x of outlets)for(let i=0;i<6;i++){
        const y=drainY-.11-i*.057,z=10.852+(i%2)*.012;
        const pebble=new T.IcosahedronGeometry(.055,0)
          .scale(.78+i*.09,.45,.21).translate(x+Math.sin(i*1.8+x)*.051,y,z);
        stains.push([pebble,[0x636d49,0x74764f,0x62634b][i%3]]);
      }
      K.merge(stains,growth,{parent:wall,cast:false}).name='Musgo nos veios de água dos drenos';

      const ivy=K.group(0,0,0,0,wall);ivy.name='Trepadeiras pendentes do arrimo';
      const twigs=[],foliage=[[],[],[]];
      const ivyM=K.mat(0xffffff,{side:T.DoubleSide,roughness:.84,
        emissive:0x4f6e38,emissiveIntensity:.19});
      const greens=[0x527a42,0x638952,0x38643c];
      for(let x=-40;x<40;x+=.9+R()*2.4){
        const len=.6+R()*2.6;
        const stem=y=>[aroundDrain(x+Math.sin(y*2.85+x)*.084*Math.min(1,Math.abs(y)*2),.035+y,x),
          .035+y,10.818+.035*Math.abs(Math.sin(y*4))];
        twigs.push([vineTube([[x,.075,10.38],[x,.076,10.64],stem(-.08),stem(-len*.48),stem(-len)],.013,12),0x635541]);
        for(let y=0;y>-len;y-=.13){
          const color=(R()*3)|0,dx=(R()-.5)*.3,depth=R(),yaw=(R()-.5)*.8,scale=.7+R()*.6,roll=(R()-.5)*1.2;
          const a=stem(y),b=[aroundDrain(a[0]+dx,a[1]-.047,x),a[1]-.047,a[2]+.044+.053*depth];
          twigs.push([rod(a,b,.0033,.0028,5),0x687252]);
          foliage[color].push([b[0],b[1],b[2],yaw,scale,.18*(depth-.5),Math.PI+roll+dx*2]);
        }
      }
      K.merge(twigs,vineBark,{parent:ivy,cast:false}).name='Caules lenhosos e pecíolos da trepadeira';
      const leaves=foliage.flat(),leafColors=foliage.flatMap((rows,i)=>rows.map(()=>greens[i]));
      if(leaves.length){
        const lot=K.inst(ivyLeaf,ivyM,leaves,{parent:ivy,cast:false});
        lot.name='Folhas curvas e pontiagudas do arrimo';
        const tint=new T.Color();leafColors.forEach((c,i)=>lot.setColorAt(i,tint.set(c)));
        lot.instanceColor.needsUpdate=true;
      }
      const garden=K.group(0,0,0,0,wall);garden.name='Buganvílias floridas abaixo da ladeira';
      const sprouts=new Map(),blooms=[],sprays=[],leafPairs=[];
      for(let k=0;k<160;k++){
        const x=-30+R()*60;
        if(Math.sin(x*.4)<.4)continue;
        const y=-R()*1.2,z=10.86+R()*.04,yaw=R()*6,scale=.5+R()*.5;
        const key=Math.floor(x/1.6)*1.6+.8;
        if(!sprouts.has(key)){
          const main=t=>[aroundDrain(key+.131*Math.sin(t*3.31+key)*t,.055-t,key),.055-t,10.831+.081*t];
          sprouts.set(key,main);
          sprays.push([vineTube([[key,.090,10.36],[key,.088,10.66],main(.11),main(.61),main(1.37)],.017,10),0x6a5141]);
        }
        const a=sprouts.get(key)(.026-y*.81),b=[aroundDrain(x,y,key),y,z+.088];
        sprays.push([vineTube([a,[(a[0]+b[0])*.5,(a[1]+b[1])*.5+.024,b[2]-.036],b],.0054,5),0x667344]);
        blooms.push([b[0],b[1],b[2],yaw*.12,.54+.62*scale,.21*Math.cos(yaw),yaw]);
        leafPairs.push([b[0],b[1],b[2]-.009,yaw*.12,scale*.83,.19,yaw-.91]);
      }
      K.merge(sprays,vineBark,{parent:garden,cast:false}).name='Ramos de buganvília ligados ao topo';
      K.inst(ivyLeaf,vineLeaf,leafPairs,{parent:garden,cast:false}).name='Folhas da buganvília do arrimo';
      K.inst(blossom,bractMat,blooms,{parent:garden,cast:false}).name='Brácteas magenta com três flores claras';
    }
    const drainage = K.group(0,0,0,0,pass); drainage.name = 'Bueiros e tampão de inspeção';
    const castIron = K.mat(0x454146,{roughness:.76,metalness:.42});
    const rusted = K.mat(0x655752,{roughness:.82,metalness:.38});
    const hollow = K.mat(0x201a1b,{roughness:.96});
    for(const [i,[x,z]] of drains.entries()){
      const grate=K.group(x,.012,z,0,drainage); grate.name='Grade vazada de drenagem '+(i+1);
      const o={parent:grate,cast:false};
      K.box(.807,.011,.314,hollow,0,-.030,0,o).name='Fundo rebaixado da caixa';
      for(const s of [-1,1]){
        K.add(plankGeo(.846,.044,.054,.010),rusted,0,.009,s*.144,o);
        K.add(plankGeo(.059,.046,.289,.009),castIron,s*.402,.009,0,o);
      }
      for(let j=0;j<7;j++){
        const bar=K.add(plankGeo(.037,.032,.264,.007),castIron,(j-3)*.104,.006,0,o);
        bar.name='Travessa da grade '+(j+1);
      }
      K.box(.759,.019,.019,rusted,0,-.001,0,o);
      for(const x of [-.381,.381])for(const oz of [-.129,.129])
        K.cyl(.009,.009,.009,railM,x,.031,oz,o,7);
    }
    const cover=K.group(coverPos[0],.014,coverPos[1],0,drainage);cover.name='Tampão circular em ferro fundido';
    const cov={parent:cover,cast:false};
    K.lathe([[0,-.022],[.328,-.022],[.338,-.007],[.335,.016],[.307,.022],[.292,.013],[0,.013]],
      rusted,0,0,0,cov,26);
    K.cyl(.288,.293,.017,castIron,0,.015,0,cov,28);
    K.torus(.261,.007,rusted,0,.026,0,{...cov,rx:Math.PI/2},5,26);
    const emboss=[];
    for(let x=-.208;x<=.208;x+=.082)for(let z=-.208;z<=.208;z+=.082)if(Math.hypot(x,z)<.224)
      emboss.push([plankGeo(.041,.007,.040,.005).rotateY(.36).translate(x,.029,z),0x6b625c]);
    K.merge(emboss,streetMat,{parent:cover,cast:false}).name='Relevo antiderrapante do tampão';
    const rimPaving=[];
    for(let i=0;i<14;i++){
      const a=i*Math.PI/7+.015,b=(i+1)*Math.PI/7-.015;
      const outline=[[a,.351],[b,.351],[b,.460],[a,.435]]
        .map(([angle,r])=>new T.Vector2(r*Math.cos(angle),r*Math.sin(angle)));
      const stone=new T.ExtrudeGeometry(new T.Shape(outline),{
        depth:.020,bevelEnabled:true,bevelSegments:1,bevelSize:.004,bevelThickness:.004,curveSegments:1
      }).rotateX(-Math.PI/2).translate(0,-.020-(i%3)*.002,0);
      rimPaving.push([stone,[0x8e7e72,0x988d81,0x817971][i%3]]);
    }
    K.merge(rimPaving,streetMat,{parent:cover,cast:false}).name='Pedras recortadas no contorno do tampão';

    // ------------------------------------------------------------ muro de arrimo + largo do mirante (nível 1) + escadaria Selarón
    const terrace = K.group(); terrace.name = 'Arrimo e largo da escadaria';
    const stair = K.group(0, 0, 0, 0, terrace); stair.name = 'Escadaria de mosaico do bloco';
    const stairRng = K.rng(661982);
    const wallM = K.mat(0xd8b88a, { roughness: 0.92 });
    const beds = [[4.1, 6.2, -7.25, -9.7], [11.7, 6.2, 3.45, -9.7], [2.8, 2.4, -3.8, -11.6]];
    for (const [w, d, x, z] of beds)
      K.box(w, L1 - .027, d, wallM, x, (L1 - .027) / 2, z, { parent: terrace, cast: false });
    const lv1Tex = calcTex([2, 3], 'rosa');
    const lv1TexB = calcTex([5.7, 3], 'rosa');
    const pavement = K.group(0, 0, 0, 0, terrace); pavement.name = 'Calçada portuguesa do largo';
    const stoneChip = plankGeo(.91, .91, .36, .11).rotateX(-Math.PI / 2);
    const groutPaving = K.mat(0x6a6053, { roughness: .96 });
    for (let j = 0; j < beds.length; j++) {
      const [w, d, x, z] = beds[j], cols = Math.round(w / .141), rows = Math.round(d / .141), stones = [], colors = [];
      const dx = w / cols, dz = d / rows;
      K.floor(x - w / 2, z - d / 2, x + w / 2, z + d / 2, groutPaving, { parent: pavement, y: L1 - .022 });
      const painted = j === 1 ? lv1TexB : lv1Tex, pixels = painted.image.getContext('2d').getImageData(0, 0, 512, 512).data;
      for (let r = 0; r < rows; r++) for (let c = 0; c < cols; c++) {
        const X = x - w / 2 + (c + .5) * dx, Z = z - d / 2 + (r + .5) * dz;
        const px = Math.round(((X + 12.8) / 5.20 % 1) * 511), pz = Math.round(((Z + 14.0) / 5.20 % 1) * 511);
        let dark = 0;
        for (const u of [-4, 0, 4]) for (const v of [-4, 0, 4])
          if (pixels[(((pz + v + 512) % 512) * 512 + (px + u + 512) % 512) * 4] < 100) dark++;
        const onyx = dark >= 3;
        stones.push([X + (stairRng() - .5) * .010, L1 - .012 + stairRng() * .004, Z + (stairRng() - .5) * .010,
          (stairRng() - .5) * .12, [dx * (.949 + stairRng() * .062), .073, dz * (.949 + stairRng() * .062)]]);
        colors.push(new T.Color(onyx ? 0x494947 : 0xd3c7ae).multiplyScalar(.86 + stairRng() * .19));
      }
      const field = K.inst(stoneChip, K.mat(0xffffff, { roughness: .93, metalness: 0 }), stones, { parent: pavement, cast: false });
      field.name = 'Pedras calcárias e basálticas';
      colors.forEach((c, i) => field.setColorAt(i, c));
    }
    const glazes = K.mat(0xffffff, { roughness: .40, metalness: .02, envMapIntensity: .60 });
    const tileGeo = new T.BoxGeometry(1, 1, 1);
    const blueGlaze = K.mat(0x24558a, { roughness: .35 });
    const creamGlaze = K.mat(0xf9e7bd, { roughness: .39 });
    const tileGrout = K.mat(0x938072, { roughness: .92 });
    const reds = [0x8d2432, 0xaa2f33, 0xbb382d, 0xd04732, 0xe17149, 0xa83844, 0xe48655];
    const festa = [0xeeaa31, 0x3173a9, 0x316e58, 0xb73b3b, 0x6f3465, 0xddd1b6, 0x418d8e, 0xe26c34, 0x243960];
    // Coordenadas locais no plano da face da alvenaria. A rotação do grupo orienta o revestimento.
    const ceramic = (name, parent, x, y, z, ry, w, h, cols, rows, palette, patterned = true, rx = 0) => {
      const surface = K.group(x, y, z, ry, parent); surface.rotation.x = rx; surface.name = name;
      const chips = [], colors = [], stamps = [], centers = [];
      const dx = w / cols, dy = h / rows;
      for (let row = 0; row < rows; row++) for (let col = 0; col < cols; col++) {
        const u = (col + .5) * dx - w / 2 + (stairRng() - .5) * .009;
        const v = (row + .5) * dy - h / 2 + (stairRng() - .5) * .008;
        const lift = .010 + stairRng() * .005;
        const decorated = patterned && (col * 7 + row * 13) % 17 === 3;
        chips.push([u, v, lift, 0, [dx - .010, dy - .010, .019], 0, (stairRng() - .5) * .070]);
        const color = decorated ? 0xe9dbb7 : K.pick(palette, stairRng);
        colors.push(new T.Color(color).multiplyScalar(.89 + stairRng() * .18));
        if (decorated) {
          const s = Math.min(dx, dy);
          stamps.push([u, v, lift + .011, 0, [s * .52, s * .52, 1], 0, Math.PI / 4]);
          centers.push([u, v, lift + .014, 0, [s * .27, s * .27, 1]]);
        }
      }
      const tiles = K.inst(tileGeo, glazes, chips, { parent: surface, cast: false });
      tiles.name = 'Peças individuais de cerâmica esmaltada';
      colors.forEach((c, i) => tiles.setColorAt(i, c));
      if (stamps.length) {
        K.inst(new T.PlaneGeometry(1, 1), blueGlaze, stamps, { parent: surface, cast: false });
        K.inst(new T.CircleGeometry(.5, 8), creamGlaze, centers, { parent: surface, cast: false });
      }
      return surface;
    };
    const capTex = mosaic(512, 32, 16, selaronMix, [6, 1]);
    const parapet = K.group(0, 0, 0, 0, terrace); parapet.name = 'Parapeito frontal com capeamento cerâmico';
    const capM = K.texMat(capTex, { color: 0xb7a395, roughness: .87 });
    for (const [x0, x1] of [[-9.3, -5.2], [-2.4, 9.3]]) {
      const w = x1 - x0, x = (x0 + x1) / 2, face = { parent: parapet, cast: false };
      K.box(w, .9, .24, wallM, x, L1 + .45, -6.74, face);
      K.add(plankGeo(w + .04, .32, .066, .014).rotateX(-Math.PI / 2), capM, x, L1 + .922, -6.74, face);
      ceramic('Capa de duas fileiras', parapet, x, L1 + .956, -6.74, 0, w + .025, .31, Math.round(w / .16), 2, festa, true, -Math.PI / 2);
      ceramic('Faixa esmaltada frontal', parapet, x, L1 + .824, -6.616, 0, w, .13, Math.round(w / .14), 1, reds);
      K.add(plankGeo(w, .085, .062, .009), stoneM, x, L1 + .055, -6.606, face);
    }
    // faixa do bloco pendurada no parapeito
    const faixaTex = K.canvasTex(1024, 128, (g, w, h) => {
      g.fillStyle = '#f6f1e2'; g.fillRect(0, 0, w, h); g.fillStyle = '#1f9a6a'; g.fillRect(0, 0, w, 16); g.fillRect(0, h - 16, w, 16);
      g.font = '900 64px Impact, "Arial Black", sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.lineWidth = 6; g.strokeStyle = '#1f9a6a'; g.strokeText('BLOCO LADEIRA ACIMA · DESDE 1987', w / 2, h / 2 + 3); g.fillStyle = '#ffd23f'; g.fillText('BLOCO LADEIRA ACIMA · DESDE 1987', w / 2, h / 2 + 3);
      for (let k = 0; k < 30; k++) { g.fillStyle = ['#ff3d7f', '#2ec4b6', '#ffd23f'][k % 3]; g.beginPath(); g.arc(R() * w, 8 + R() * 6, 3, 0, 7); g.fill(); }
    });
    {
      const banner = K.group(3.6, L1 + .45, -6.51, 0, parapet); banner.name = 'Faixa amarrada do Bloco Ladeira Acima';
      const canvas = new T.PlaneGeometry(7.6, .77, 38, 7);
      const cloth = (x, v) => [
        x,
        .385 - v * .77 - Math.sin((x + 3.8) / 7.6 * Math.PI) * (.045 + v * .038),
        (.025 + v * .033) * Math.sin(x * 4.9 + v * 1.8) + .019 * Math.cos(x * 9.4 - v * .8),
      ];
      const p = canvas.attributes.position;
      for (let i = 0; i < p.count; i++) p.setXYZ(i, ...cloth(p.getX(i), .5 - p.getY(i) / .77));
      canvas.computeVertexNormals();
      K.add(canvas, K.texMat(faixaTex, { side: T.DoubleSide, roughness: .90 }), 0, 0, 0, { parent: banner, cast: false });
      const cord = K.mat(0xcfb97d, { roughness: .93 }), hem = K.mat(0x287656, { roughness: .95 });
      for (const v of [0, 1])
        tube(Array.from({ length: 39 }, (_, j) => cloth(-3.8 + j / 5, v)), .008, hem, { parent: banner, seg: 62, rs: 4, cast: false });
      for (const s of [-1, 1]) {
        const [x, y, z] = cloth(s * 3.77, .043);
        K.torus(.023, .006, K.brass, x, y, z + .009, { parent: banner, cast: false }, 5, 12);
        tube([[x, y, z + .011], [x + s * .08, .46, -.011], [x + s * .10, .50, -.19]], .012, cord, { parent: banner, seg: 8, cast: false });
        K.torus(.029, .009, cord, x + s * .092, .45, -.008, { parent: banner, ry: s * .66, cast: false }, 5, 10);
      }
    }
    // Quatorze espelhos com cerâmica e pisos de pedra com nariz arredondado.
    {
      const { degraus: n, comprimento, frente: z0, x: x0 } = CARNAVAL_ESCADA;
      const run = comprimento / n, rise = L1 / n, w = 2.8;
      const riserTex = mosaic(512, 512, 24, selaronMix), treadTex = mosaic(512, 64, 20, selaronRed, [1, 1]);
      const riserM = K.texMat(riserTex, { color: 0x80746c, roughness: .86 });
      const treadM = K.mat(0x8b8174, { roughness: .88 });
      const belt = K.texMat(treadTex, { color: 0xa3978e, roughness: .57 });
      const nosing = K.mat(0xb6a595, { roughness: .75 });
      const stepBody = { parent: stair, cast: false };
      for (let i = 0; i < n; i++) {
        const z = z0 - run * i, top = rise * (i + 1), y = top - .117;
        K.box(w, top - .048, run, wallM, x0, (top - .048) / 2, z - run / 2, stepBody);
        const skim = new T.PlaneGeometry(w, .168);
        const uv = skim.attributes.uv;
        for (let k = 0; k < uv.count; k++) uv.setY(k, (i + uv.getY(k)) / n);
        K.add(skim, riserM, x0, y, z + .005, stepBody);
        ceramic('Espelho do degrau ' + (i + 1), stair, x0, y, z + .009, 0, w - .018, .158, 22, 2, i % 4 === 1 ? [...festa, ...reds] : festa);
        K.add(plankGeo(w - .018, run - .004, .036, .014).rotateX(-Math.PI / 2), treadM, x0, top - .019, z - run / 2, stepBody).name = 'Piso de granito do degrau ' + (i + 1);
        K.add(plankGeo(w - .012, .028, .036, .008), nosing, x0, top - .017, z + .016, stepBody);
        if (i % 3 === 0) K.add(new T.PlaneGeometry(w - .09, .022).rotateX(-Math.PI / 2), belt, x0, top + .004, z - .044, stepBody);
      }
      const sideTex = mosaic(512, 512, 22, selaronRed);
      const sideM = K.texMat(sideTex, { color: 0x906e68, roughness: .9 });
      const sideCapM = K.texMat(mosaic(256, 512, 22, selaronMix), { color: 0xb6a091, roughness: .73 });
      for (const [x, inner, ry] of [[-5.31, -5.192, Math.PI / 2], [-2.29, -2.408, -Math.PI / 2]]) {
        K.box(.22, .90, 3.9, tileGrout, x, L1 + .45, -8.55, stepBody);
        K.add(new T.PlaneGeometry(3.85, L1 + .9), sideM, inner, (L1 + .9) / 2, -8.5, { ...stepBody, ry });
        ceramic('Painel vermelho da lateral', stair, inner, (L1 + .9) / 2, -8.50, ry, 3.82, L1 + .88, 27, 25, reds);
        ceramic('Friso voltado para o largo', stair, x + (x < x0 ? -.113 : .113), L1 + .45, -8.55, -ry, 3.86, .87, 27, 6, reds);
        K.add(plankGeo(.27, 3.91, .060, .012).rotateX(-Math.PI / 2), sideCapM, x, L1 + .93, -8.55, stepBody);
        ceramic('Capa da mureta lateral', stair, x, L1 + .962, -8.55, 0, .251, 3.89, 2, 28, festa, true, -Math.PI / 2);
      }
      const pilM = K.texMat(mosaic(128, 512, 20, selaronMix), { color: 0x82736b, roughness: .88 });
      for (const x of [-5.35, -2.25]) {
        const pier = K.group(x, 0, -6.62, 0, stair); pier.name = 'Pilastra com pináculo de cerâmica';
        const h = L1 + 1.1, o = { parent: pier, cast: false };
        K.box(.32, h, .32, pilM, 0, h / 2, 0, o);
        for (const [u, v, a] of [[0, .162, 0], [.162, 0, Math.PI / 2], [0, -.162, Math.PI], [-.162, 0, -Math.PI / 2]])
          ceramic('Cerâmica da pilastra', pier, u, h * .5, v, a, .32, h - .16, 3, 26, festa);
        K.add(plankGeo(.398, .398, .11, .025).rotateX(-Math.PI / 2), stoneM, 0, .09, 0, o);
        K.add(plankGeo(.412, .412, .090, .030).rotateX(-Math.PI / 2), stoneM, 0, h - .02, 0, o);
        K.lathe([[0, 0], [.101, 0], [.118, .027], [.098, .057], [.070, .083], [.116, .115], [.130, .175], [.126, .220], [.092, .269], [.040, .288], [0, .295]], creamGlaze, 0, h + .025, 0, o, 16);
        K.torus(.113, .012, blueGlaze, 0, h + .151, 0, { ...o, rx: -Math.PI / 2 }, 6, 18);
      }
      K.col(-5.6, -6.4, -5.1, -6.3); K.col(-2.5, -6.4, -2.0, -6.3);
      const handrail = K.group(x0 + 1.05, 0, z0, 0, stair); handrail.name = 'Corrimão lateral com sapatas';
      const iron = { parent: handrail, cast: false };
      const railY = z => 1.02 - z * .72;
      tube([[0, .92, .12], [0, railY(0), 0], [0, railY(-1.9), -1.9], [0, railY(-3.84), -3.84], [0, 3.79, -3.99]], .029, K.iron, { ...iron, seg: 42, rs: 8 });
      for (const z of [0.07, -.73, -1.57, -2.39, -3.24, -3.85]) {
        const base = rise * T.MathUtils.clamp(1 + Math.floor(-z / run), 0, n);
        const top = railY(z), height = top - base;
        K.add(plankGeo(.136, .116, .013, .012).rotateX(-Math.PI / 2), K.iron, 0, base + .009, z, iron);
        K.cyl(.019, .027, height, K.iron, 0, base + height / 2, z, iron, 8);
        K.cyl(.030, .030, .028, K.iron, 0, top - .066, z, iron, 8);
        for (const x of [-.044, .044]) K.cyl(.010, .010, .014, steel, x, base + .021, z, iron, 6);
      }
      const plaque = K.group(-5.156, 2.2, -7.2, Math.PI / 2, stair); plaque.name = 'Placa esmaltada Escadaria do Bloco';
      const po = { parent: plaque, cast: false };
      K.add(plankGeo(1.24, .38, .034, .035), blueGlaze, 0, 0, .006, po);
      K.add(plankGeo(1.169, .309, .023, .027), creamGlaze, 0, 0, .027, po);
      K.sign('Escadaria do Bloco', 1.09, .255, 0, 0, .043, { parent: plaque, color: '#234c84', size: 60, font: 'Georgia, serif' });
      for (const x of [-.55, .55]) for (const y of [-.12, .12])
        K.cyl(.014, .014, .010, K.brass, x, y, .041, { ...po, rx: Math.PI / 2 }, 8);
      K.col(-5.45, -10.45, -2.15, -7.0, 1);
    }
    // Reboco contínuo do arrimo. As três pinturas e a pista usam o mesmo perfil da superfície.
    const muralWall = K.group(0, 0, 0, 0, terrace); muralWall.name = 'Arrimo rebocado com três murais';
    const stucco = K.canvasTex(256, 256, (g, w, h) => {
      g.fillStyle = '#c0a88b'; g.fillRect(0, 0, w, h);
      for (let i = 0; i < 3600; i++) {
        g.fillStyle = i % 3 === 0 ? 'rgba(112,76,62,.19)' : 'rgba(251,237,211,.26)';
        g.fillRect(stairRng() * w, stairRng() * h, .7 + stairRng() * 4, .6 + stairRng() * 3);
      }
    }, [3, 2]);
    const stuccoM = K.texMat(stucco, { roughness: .96, relief: .26 });
    const muralRelief = (x, y) => .0046 * Math.sin(x * 12 + y * 4.2) + .0031 * Math.sin(x * 25 - y * 14) + .0036 * Math.cos(y * 17 + x * 2);
    const paintSurface = (name, w, h, cx, cy, lift, material) => {
      const g = new T.PlaneGeometry(w, h, Math.ceil(w * 11), Math.ceil(h * 10));
      const p = g.attributes.position;
      for (let i = 0; i < p.count; i++) p.setZ(i, muralRelief(p.getX(i) + cx, p.getY(i) + cy));
      g.computeVertexNormals();
      const mesh = K.add(g, material, cx, cy, -6.572 + lift, { parent: muralWall, cast: false });
      mesh.name = name;
      return mesh;
    };
    const mortarBase = K.mat(0x776b60, { roughness: .95 });
    const footstones = [0x8b8174, 0x9e8d78, 0xb09d87, 0x827a6f];
    const stones = [];
    for (const [min, max] of [[-9.3, -5.2], [-2.4, 9.3]]) {
      const w = max - min, x = (min + max) / 2;
      paintSurface('Reboco ondulado aplicado sobre alvenaria', w, L1, x, L1 / 2, 0, stuccoM);
      K.box(w, .22, .091, mortarBase, x, .11, -6.61, { parent: muralWall, cast: false });
      K.add(plankGeo(w, .082, .091, .010), stoneM, x, L1 - .024, -6.595, { parent: muralWall, cast: false });
      for (let u = min + .015; u < max - .015;) {
        const left = max - .012 - u, span = .28 + stairRng() * .35;
        const length = left - span > .21 ? span : left;
        const g = plankGeo(length - .012, .176 + stairRng() * .024, .053, .015)
          .rotateZ((stairRng() - .5) * .042).translate(u + length / 2, .105, -6.536 + stairRng() * .011);
        stones.push([g, K.pick(footstones, stairRng)]);
        u += length;
      }
    }
    K.merge(stones, K.vcol({ roughness: .93 }), { parent: muralWall, cast: false }).name = 'Soco de pedra em blocos irregulares';
    const muralInk = map => K.texMat(map, { roughness: .93, normalMap: stuccoM.normalMap, normalScale: new T.Vector2(.19, .19) });
    const grafA = K.canvasTex(512, 352, (g, w, h) => { // retrato com flores
      g.fillStyle = '#2a7ab0'; g.fillRect(0, 0, w, h); const gr = g.createRadialGradient(250, 170, 20, 250, 170, 260); gr.addColorStop(0, '#ffd23f'); gr.addColorStop(1, 'rgba(255,90,60,0)'); g.fillStyle = gr; g.fillRect(0, 0, w, h);
      g.fillStyle = '#5a3020'; g.beginPath(); g.ellipse(250, 180, 70, 92, 0, 0, 7); g.fill(); g.fillStyle = '#1a1010'; g.beginPath(); g.ellipse(250, 110, 110, 70, 0, Math.PI, 0); g.fill();
      g.fillStyle = '#ff3d7f'; g.beginPath(); g.ellipse(250, 70, 120, 40, 0, 0, 7); g.fill(); for (let k = 0; k < 9; k++) { g.fillStyle = ['#ffd23f', '#2ec4b6', '#ff7a2a'][k % 3]; g.beginPath(); g.arc(150 + k * 25, 60 + Math.sin(k) * 14, 14, 0, 7); g.fill(); }
      g.fillStyle = '#f6f3ec'; for (const s of [-1, 1]) { g.beginPath(); g.ellipse(250 + s * 28, 170, 14, 8, 0, 0, 7); g.fill(); } g.fillStyle = '#1a1010'; for (const s of [-1, 1]) { g.beginPath(); g.arc(250 + s * 28, 170, 5, 0, 7); g.fill(); }
      g.fillStyle = '#c8202a'; g.beginPath(); g.ellipse(250, 228, 22, 9, 0, 0, 7); g.fill();
      for (let k = 0; k < 14; k++) { const x = R() * w, y = 220 + R() * 130; g.fillStyle = ['#ff3d7f', '#ffd23f', '#f6f3ec', '#2ec4b6'][k % 4]; for (let p = 0; p < 5; p++) { g.beginPath(); g.ellipse(x + Math.cos(p * 1.26) * 12, y + Math.sin(p * 1.26) * 12, 10, 5, p * 1.26, 0, 7); g.fill(); } g.fillStyle = '#3a7a2a'; g.fillRect(x - 2, y + 12, 4, 30); }
      g.font = 'italic 700 34px Georgia, serif'; g.fillStyle = '#f6f3ec'; g.fillText('Iemanjá', 360, 330); K.grain(g, w, h, 18);
    });
    paintSurface('Mural de Iemanjá', 3.93, 2.53, -7.25, 1.45, .017, muralInk(grafA));
    const grafB = K.canvasTex(1024, 512, (g, w, h) => { // letras CARNAVAL em bolha
      g.fillStyle = '#e8d8b8'; g.fillRect(0, 0, w, h); const gr = g.createLinearGradient(0, 0, w, h); gr.addColorStop(0, '#3a1a6a'); gr.addColorStop(1, '#0a6a7a'); g.fillStyle = gr; rr(g, 10, 30, w - 20, h - 60, 40); g.fill();
      for (let k = 0; k < 60; k++) { g.fillStyle = `rgba(255,255,255,${R() * 0.6})`; const x = R() * w, y = R() * h; g.beginPath(); g.moveTo(x, y - 8); g.lineTo(x + 3, y); g.lineTo(x, y + 8); g.lineTo(x - 3, y); g.fill(); }
      g.font = '900 190px Impact, "Arial Black", sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.lineJoin = 'round';
      g.lineWidth = 34; g.strokeStyle = '#111'; g.strokeText('CARNAVAL', w / 2, h / 2 + 10); g.lineWidth = 18; g.strokeStyle = '#f6f3ec'; g.strokeText('CARNAVAL', w / 2, h / 2 + 10);
      const fg = g.createLinearGradient(0, h / 2 - 90, 0, h / 2 + 90); fg.addColorStop(0, '#ffd23f'); fg.addColorStop(0.5, '#ff7a2a'); fg.addColorStop(1, '#ff3d7f'); g.fillStyle = fg; g.fillText('CARNAVAL', w / 2, h / 2 + 10);
      g.font = '700 46px "Comic Sans MS", cursive'; g.fillStyle = '#2ec4b6'; g.fillText('é pra quem sobe a ladeira', w / 2, h - 70);
      for (let k = 0; k < 8; k++) { g.strokeStyle = '#ffd23f'; g.lineWidth = 3; g.beginPath(); g.moveTo(80 + k * 120, 70); g.lineTo(80 + k * 120 + 10, 50); g.stroke(); } K.grain(g, w, h, 14);
    });
    paintSurface('Mural Carnaval é pra quem sobe a ladeira', 5.1, 2.43, .25, 1.46, .017, muralInk(grafB));
    const grafC = K.canvasTex(256, 352, (g, w, h) => { // tucano entre folhas
      g.fillStyle = '#1f6a4a'; g.fillRect(0, 0, w, h); for (let k = 0; k < 18; k++) { g.fillStyle = ['#2c9a4b', '#5bbf4a', '#145a3a'][k % 3]; g.beginPath(); g.ellipse(R() * w, R() * h, 50, 16, R() * 3, 0, 7); g.fill(); }
      g.fillStyle = '#111'; g.beginPath(); g.ellipse(120, 200, 50, 80, 0.2, 0, 7); g.fill(); g.fillStyle = '#f6f3ec'; g.beginPath(); g.ellipse(132, 150, 30, 28, 0, 0, 7); g.fill();
      const bk = g.createLinearGradient(140, 120, 240, 160); bk.addColorStop(0, '#ffd23f'); bk.addColorStop(1, '#ff5a1a'); g.fillStyle = bk; g.beginPath(); g.moveTo(140, 130); g.quadraticCurveTo(230, 120, 250, 160); g.quadraticCurveTo(200, 165, 140, 160); g.fill();
      g.fillStyle = '#2ec4b6'; g.beginPath(); g.arc(135, 140, 9, 0, 7); g.fill(); g.fillStyle = '#111'; g.beginPath(); g.arc(135, 140, 4, 0, 7); g.fill(); K.grain(g, w, h, 18);
    });
    paintSurface('Mural do tucano', 2.4, 2.48, 8.05, 1.46, .017, muralInk(grafC));
    // missão: tag novo em rosa-neon por cima do retrato
    const tagTex = K.canvasTex(512, 256, (g, w, h) => {
      g.font = '900 150px Impact, "Arial Black", sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.lineJoin = 'round';
      g.lineWidth = 26; g.strokeStyle = '#120a1a'; g.strokeText('XIS!', w / 2, h / 2); g.fillStyle = '#ff2fd0'; g.fillText('XIS!', w / 2, h / 2);
      g.strokeStyle = '#3affd0'; g.lineWidth = 8; g.beginPath(); g.moveTo(40, 210); g.quadraticCurveTo(250, 250, 470, 200); g.stroke();
      for (let k = 0; k < 40; k++) { g.fillStyle = '#ff2fd0'; g.fillRect(60 + R() * 400, 200 + R() * 50, 3, 3 + R() * 18); }
    });
    const tagM = new T.MeshBasicMaterial({ map: tagTex, transparent: true, opacity: 0, toneMapped: false, color: new T.Color(0xffffff).multiplyScalar(1.17), depthWrite: false });
    const tag = D(paintSurface('Assinatura XIS aderente ao reboco', 2.4, 1.2, -7.0, 1.55, .035, tagM));
    tag.visible = false;
    const sprayCan = D(K.group(-6.6, 0, -6.2, .22, muralWall)); sprayCan.name = 'Lata de tinta do grafite com válvula';
    const canParts = { parent: sprayCan, cast: false };
    const lacquer = K.mat(0xd91a92, { metalness: .27, roughness: .30 });
    K.lathe([[0, .012], [.032, .004], [.042, .009], [.043, .027], [.043, .182], [.040, .198], [.019, .214], [.008, .214]], lacquer, 0, 0, 0, canParts, 20);
    for (const y of [.014, .199]) K.torus(y < .1 ? .041 : .036, .0036, K.silver, 0, y, 0, { ...canParts, rx: -Math.PI / 2 }, 5, 20);
    const label = K.canvasTex(128, 128, (g, w, h) => {
      g.fillStyle = '#322334'; g.fillRect(0, 0, w, h);
      g.fillStyle = '#f3e6cf'; g.fillRect(0, 17, w, 75);
      g.fillStyle = '#aa196d'; g.font = '900 23px sans-serif'; g.textAlign = 'center'; g.fillText('TINTA', 64, 47);
      g.font = '700 15px sans-serif'; g.fillText('MAGENTA', 64, 70);
      g.fillStyle = '#e841a0'; g.fillRect(0, 101, w, 12);
    });
    K.add(new T.CylinderGeometry(.0435, .0435, .137, 20, 1, true, -.81, 1.62), K.texMat(label, { roughness: .44 }), 0, .104, 0, canParts);
    K.lathe([[0, 0], [.016, 0], [.015, .009], [.012, .019], [.012, .027], [0, .027]], whiteP, 0, .209, 0, canParts, 12);
    K.cyl(.005, .005, .006, M.black, 0, .229, .011, { ...canParts, rx: Math.PI / 2 }, 8);
    const setGrafite = amount => {
      tag.visible = amount > 0;
      tagM.opacity = amount;
    };
    let grafiteRun = 0;
    sprayCan.visible = false;
    K.tell('grafite', live => {
      const run = ++grafiteRun;
      sprayCan.visible = true;
      setGrafite(live ? 0 : 1);
      if (live) K.anim(2.2, e => { if (run === grafiteRun) setGrafite(e); });
    }, () => {
      grafiteRun++;
      setGrafite(0);
      sprayCan.visible = false;
    });
    // Cinco primaveras crescem sobre o capeamento e descem junto aos murais.
    {
      const plants=K.group(0,0,0,0,terrace);plants.name='Primaveras no muro da escadaria';
      for(const [i,[cx,n]] of [[-8.7,26],[-6.2,14],[2.4,22],[6.6,18],[9.0,20]].entries()){
        const plant=K.group(0,0,0,0,plants);plant.name='Primavera sobre o muro '+(i+1);
        const fit={parent:plant,cast:false};
        const wood=[],green=[],flowers=[];
        const branch=(col,depth)=>{
          const x=T.MathUtils.clamp(cx+(col-1)*.385,-9.215,9.217);
          const curl=Math.sin(depth*2.6+i*.8+col)*.107*Math.min(1,depth*2);
          return [x+curl,L1+.946-depth,-6.540+.046*Math.sin(depth*2.1+col*.21)];
        };
        for(let col=0;col<3;col++){
          const [x]=branch(col,0);
          wood.push([vineTube([[x,L1+.39,-6.922],[x,L1+.958,-6.91],
            [x,L1+1.005,-6.753],branch(col,.027),branch(col,.68),branch(col,1.84)],.018-col*.0024,18),0x705746]);
        }
        for(let k=0;k<n;k++){
          const rawX=cx+(R()-.5)*1.6,depth=Math.pow(R(),1.6)*1.9,
            front=R(),yaw=R()*6,scale=.09+R()*.08;
          const x=T.MathUtils.clamp(rawX,-9.32,9.30);
          const isMural=i<2&&x>-8.32&&x<-5.68;
          const y=Math.max(L1+.95-depth,isMural?2.27:1.78);
          const coversBanner=x>-.16&&x<7.43&&y>2.79&&y<3.66;
          const z=coversBanner?-6.517:-6.462+front*.088;
          const col=T.MathUtils.clamp(Math.round((x-cx)/.385)+1,0,2);
          const a=branch(col,L1+.946-y+.051);
          const tip=[x,y,z];
          const curve=vineTube([a,[(a[0]+x)*.5,y-.035,z-.045],tip],.0048,5);
          wood.push([curve,k%3===0?0x6b7345:0x7a7950]);
          const size=.44+scale*3.5;
          flowers.push([x,y,z,(yaw-.5)*.125,size,.31*Math.sin(yaw),yaw]);
          for(const side of [-1,1]){
            const mid=[x+side*.066,y-.021-side*.032,z-.007];
            wood.push([rod(tip,mid,.0029,.0022,5),0x65784d]);
            green.push([mid[0],mid[1],mid[2],.16*Math.sin(yaw),size*.80,
              .20+side*.14,Math.PI+side*(.97+.65*Math.sin(yaw))]);
          }
        }
        K.merge(wood,vineBark,fit).name='Ramos presos ao capeamento e pecíolos';
        K.inst(ivyLeaf,vineLeaf,green,fit).name='Folhas com nervura curva da primavera';
        K.inst(blossom,bractMat,flowers,fit).name='Cachos de brácteas com flores claras';
      }
    }

    // ------------------------------------------------------------ casarões e casas térreas
    const casario = K.group(); casario.name = 'Casario da Ladeira Acima';
    const casasRng = K.rng(602301);
    const telha = K.mat(0xffffff, { roughness: .9, metalness: 0, envMapIntensity: .19 });
    const barro = [0xad553a, 0xa04a36, 0xbb633f, 0x984431, 0xc4724b, 0x9b513b, 0xad6249];
    const ferragem = K.mat(0x242627, { roughness: .65, metalness: .47 });
    const caixilhoEscuro = K.mat(0x473f37, { roughness: .85 });
    const granito = K.mat(0xa49a8a, { roughness: .90 });
    const fundoVao = K.mat(0x2d292b, { roughness: .96 });
    const vidroEscuro = K.mat(0x304e5c, { roughness: .23, envMapIntensity: .63 });
    const vidroQuente = K.mat(0xfbb980, { roughness: .46, emissive: 0xdd7131, emissiveIntensity: .34 });
    const boxPart = (g, m, parent, x = 0, y = 0, z = 0) => K.add(g, m, x, y, z, { parent, cast: false });
    const slatGeometry = new T.BoxGeometry(1, .030, .062);
    const slatsByPaint = new Map();

    const contornoVao = (path, x, base, w, h, arco) => {
      const r = w / 2, topo = base + h;
      path.moveTo(x - r, base);
      path.lineTo(x + r, base);
      if (arco) {
        path.lineTo(x + r, topo - r);
        path.absarc(x, topo - r, r, 0, Math.PI, false);
      } else {
        path.lineTo(x + r, topo);
        path.lineTo(x - r, topo);
      }
      path.closePath();
      return path;
    };
    const paredeComVaos = (parent, w, h, material, openings) => {
      const shell = new T.Shape();
      shell.moveTo(-w / 2, 0); shell.lineTo(w / 2, 0);
      shell.lineTo(w / 2, h); shell.lineTo(-w / 2, h); shell.closePath();
      for (const { x, y, w, h, arch } of openings) shell.holes.push(contornoVao(new T.Path(), x, y, w, h, arch));
      const geo = new T.ExtrudeGeometry(shell, { depth: .23, bevelEnabled: false, curveSegments: 9 }).translate(0, 0, -.23);
      const uv = geo.attributes.uv, p = geo.attributes.position;
      for (let i = 0; i < uv.count; i++) uv.setXY(i, (p.getX(i) + w / 2) / w, p.getY(i) / h);
      K.add(geo, material, 0, 0, 0, { parent }).name = 'Alvenaria vazada em toda a espessura';
    };
    const molduraVao = (parent, w, h, arch, rim, depth, z, m) => {
      const outline = contornoVao(new T.Shape(), 0, -rim, w + 2 * rim, h + 2 * rim, arch);
      outline.holes.push(contornoVao(new T.Path(), 0, 0, w, h, arch));
      return boxPart(new T.ExtrudeGeometry(outline, {
        depth, bevelSize: .006, bevelThickness: .006, bevelSegments: 1, curveSegments: 10,
      }), m, parent, 0, 0, z);
    };
    const aberturaCasarao = (parent, trim, shut, doorM, mark, desc) => {
      const { x, y, w, h, arch, type, open, lit } = desc;
      const g = K.group(x, y, 0, 0, parent);
      g.name = type === 'portal' ? 'Portal de madeira com bandeira' : type === 'balcao' ? 'Porta-janela da sacada' : 'Janela com esquadria e peitoril';
      const o = { parent: g, cast: false };
      const sill = h - (arch ? w / 2 : .24);
      const plain = (rw, rh, d, m, X, Y, Z) => K.box(rw, rh, d, m, X, Y, Z, o);
      const back = contornoVao(new T.Shape(), 0, .006, w - .012, h - .012, arch);
      boxPart(new T.ShapeGeometry(back, 12), fundoVao, g, 0, 0, -.29).name = 'Rebaixo interno do vão';
      molduraVao(g, w, h, arch, mark ? .119 : .085, .065, -.014, trim).name = 'Moldura externa em relevo';
      molduraVao(g, w, h, arch, .024, .035, .058, trim).name = 'Bocel da moldura';
      const frame = molduraVao(g, w - .089, h - .071, arch, .037, .054, -.167, caixilhoEscuro);
      frame.position.y = .040; frame.name = 'Aro interno da esquadria';
      boxPart(plankGeo(w + .23, .075, .30, .015), granito, g, 0, -.045, -.005).name = 'Peitoril saliente';
      if (arch) {
        const transom = new T.Shape(), r = w / 2 - .046, a = sill + .017;
        transom.moveTo(-r, a); transom.lineTo(r, a); transom.absarc(0, a, r, 0, Math.PI, false); transom.closePath();
        boxPart(new T.ShapeGeometry(transom, 12), lit ? vidroQuente : vidroEscuro, g, 0, 0, -.166).name = 'Vidro da bandeira em arco';
        plain(w - .075, .043, .043, caixilhoEscuro, 0, sill + .012, -.132);
        for (const t of [.25, .5, .75]) {
          const a = t * Math.PI;
          boxPart(rod([0, sill + .026, -.137], [Math.cos(a) * r * .95, sill + .020 + Math.sin(a) * r * .96, -.137], .012, .011, 5), caixilhoEscuro, g);
        }
        if (mark) {
          const key = plankGeo(.123, .153, .058, .012);
          boxPart(key, granito, g, 0, h + .073, .096);
          for (const s of [-1, 1]) plain(.148, .058, .132, trim, s * (w / 2 + .073), sill + .003, .027);
        }
      } else {
        plain(w - .091, .183, .018, lit ? vidroQuente : vidroEscuro, 0, sill + .096, -.173);
        plain(w - .073, .036, .040, caixilhoEscuro, 0, sill - .007, -.139);
        plain(.027, .186, .038, caixilhoEscuro, 0, sill + .091, -.14);
        if (mark) boxPart(plankGeo(w + .27, .057, .157, .010), trim, g, 0, h + .125, .027);
      }
      const leafW = w * .445, leafH = sill - .072;
      if (open && type !== 'portal') {
        for (const sign of [-1, 1]) for (let row = 0; row < 3; row++)
          plain(leafW - .027, leafH / 3 - .025, .022, lit ? vidroQuente : vidroEscuro,
            sign * leafW / 2, .045 + leafH * (row + .5) / 3, -.205);
        plain(.03, leafH, .05, caixilhoEscuro, 0, .047 + leafH / 2, -.177);
      }
      for (const s of [-1, 1]) {
        const hinge = K.group(s * (w / 2 - .050), .039, open && type !== 'portal' ? -.071 : -.130, 0, g);
        hinge.rotation.y = open && type !== 'portal' ? s * (1.54 + (s === 1 ? .27 : .04)) : 0;
        hinge.name = open && type !== 'portal' ? 'Folha aberta no gonzo' : 'Folha encaixada no batente';
        const leaf = K.group(s * -.487 * leafW, 0, 0, 0, hinge);
        const lo = { parent: leaf, cast: false };
        const m = type === 'portal' ? doorM : shut;
        const piece = (a, b, c, X, Y, Z, mat = m) => K.box(a, b, c, mat, X, Y, Z, lo);
        piece(leafW, leafH, .042, 0, leafH / 2, 0, type === 'portal' ? m : caixilhoEscuro);
        for (const v of [-1, 1]) piece(.052, leafH, .044, v * (leafW / 2 - .024), leafH / 2, .024);
        for (const v of [.026, leafH * .46, leafH - .026]) piece(leafW - .077, .061, .050, 0, v, .032);
        if (type === 'portal') {
          for (const [v, len] of [[.265, .32], [.719, .40]]) {
            boxPart(plankGeo(leafW - .135, leafH * len, .029, .016), m, leaf, 0, leafH * v, .069);
            boxPart(plankGeo(leafW - .186, leafH * len - .066, .009, .010), trim, leaf, 0, leafH * v, .088);
            boxPart(plankGeo(leafW - .199, leafH * len - .078, .008, .012), m, leaf, 0, leafH * v, .097);
          }
          K.cyl(.011, .011, .035, K.brass, s * (leafW / 2 - .058), leafH * .54, .073, { ...lo, rx: Math.PI / 2 }, 8);
          K.sphere(.023, K.brass, s * (leafW / 2 - .058), leafH * .54, .095, lo, 8, 5);
          for (const y of [.21, leafH - .26]) piece(.084, .036, .02, -s * (leafW / 2 - .031), y, .055, ferragem);
        } else {
          const slats = [];
          const count = Math.round(leafH / .10);
          for (let i = 1; i < count; i++) {
            const y = leafH * i / count;
            if (Math.abs(y - leafH * .46) > .044) slats.push([0, y, .028, 0, [leafW - .089, 1, 1], -.53]);
          }
          if (window.__noBatch) {
            K.inst(slatGeometry, shut, slats, lo).name = 'Lâminas inclinadas da veneziana';
          } else {
            const entries = slatsByPaint.get(shut) || [];
            entries.push({ leaf, slats });
            slatsByPaint.set(shut, entries);
          }
          const latch = s * (leafW / 2 - .052);
          piece(.028, .095, .022, latch, leafH * .52, .062, ferragem);
          piece(.048, .017, .025, latch, leafH * .52, .080, K.brass);
        }
      }
      if (type === 'janela' && desc.grille) {
        const bars = Array.from({ length: 7 }, (_, i) => [(i / 6 - .5) * (w - .11), sill * .49, .099]);
        K.inst(new T.CylinderGeometry(.012, .012, sill - .078, 6), ferragem, bars, o).name = 'Grade de proteção em ferro';
        for (const n of [.20, .565, .87]) plain(w + .025, .021, .035, ferragem, 0, n * sill, .104);
      }
      return g;
    };

    const telhaGeo = (() => {
      const points = [], uvs = [], faces = [];
      for (const y of [0, 1]) for (const v of [0, 1]) for (let i = 0; i <= 5; i++) {
        const u = i / 5, curve = Math.sin(u * Math.PI) * .62;
        points.push((u - .5) * (v ? 1 : .81), curve + y * .17 + v * .105, v - .5);
        uvs.push(u, v);
      }
      for (let i = 0; i < 5; i++) {
        const a = i + 12, b = i + 18;
        faces.push(a, b, a + 1, a + 1, b, b + 1);
        faces.push(i, i + 1, a, i + 1, a + 1, a);
      }
      faces.push(0, 6, 12, 12, 6, 18, 5, 17, 11, 17, 23, 11);
      const g = new T.BufferGeometry();
      g.setAttribute('position', new T.Float32BufferAttribute(points, 3));
      g.setAttribute('uv', new T.Float32BufferAttribute(uvs, 2));
      g.setIndex(faces); g.computeVertexNormals();
      return g;
    })();
    const telhadoCasarao = (home, w, d, h, height, roofTex, trim) => {
      const ridgeW = Math.max(w, d), span = Math.min(w, d);
      const roof = K.group(0, h + .12, -d / 2, w >= d ? 0 : Math.PI / 2, home);
      roof.name = 'Telhado de quatro águas com telhas de barro';
      const e = ridgeW / 2 + .22, s = span / 2 + .23;
      const ridge = Math.max(.37, (ridgeW - span) / 2 + .28);
      const LF = [-e, 0, s], RF = [e, 0, s], RB = [e, 0, -s], LB = [-e, 0, -s];
      const L = [-ridge, height, 0], Rg = [ridge, height, 0];
      const faces = [[LF, RF, Rg, L], [RF, RB, Rg, Rg], [RB, LB, L, Rg], [LB, LF, L, L]];
      const under = K.texMat(roofTex, { color: 0xb88570, roughness: .95, side: T.DoubleSide });
      const pieces = [], colors = [];
      const put = (p, q, width, rise, len) => {
        pieces.push(new T.Matrix4().compose(p, q, new T.Vector3(width, rise, len)));
        colors.push(new T.Color(K.pick(barro, casasRng)).multiplyScalar(.93 + casasRng() * .12));
      };
      for (const face of faces) {
        const [a, b, c, d] = face.map(p => new T.Vector3(...p));
        const p = a.clone().lerp(b, .5), q = d.clone().lerp(c, .5), slope = q.clone().sub(p);
        const along = b.clone().sub(a).normalize(), up = along.clone().cross(slope).normalize();
        const facing = slope.clone().normalize().negate();
        const orient = new T.Quaternion().setFromRotationMatrix(new T.Matrix4().makeBasis(along, up, facing));
        const triangular = face[2] === face[3];
        const g = new T.BufferGeometry();
        g.setAttribute('position', new T.Float32BufferAttribute((triangular ? face.slice(0, 3) : face).flat(), 3));
        g.setAttribute('uv', new T.Float32BufferAttribute(triangular ? [0, 0, 1, 0, .5, 1] : [0, 0, 1, 0, 1, 1, 0, 1], 2));
        g.setIndex(triangular ? [0, 1, 2] : [0, 1, 3, 3, 1, 2]);
        g.computeVertexNormals();
        K.add(g, under, 0, 0, 0, { parent: roof }).name = 'Água contínua sob a telha';
        boxPart(rod(a.toArray(), b.toArray(), .058, .058, 6), trim, roof, 0, -.064, 0);
        const courses = Math.ceil(slope.length() / .338);
        for (let row = 0; row < courses; row++) {
          const v = (row + .47) / courses, left = a.clone().lerp(d, v), right = b.clone().lerp(c, v);
          const across = left.distanceTo(right), cols = Math.max(1, Math.round(across / .284)), width = across / cols;
          for (let col = 0; col < cols; col++) {
            const p = left.clone().lerp(right, (col + .5) / cols).addScaledVector(up, .015 + casasRng() * .013);
            put(p, orient, width * .97, .096, slope.length() / courses * 1.29);
          }
        }
      }
      const tiles = new T.InstancedMesh(telhaGeo, telha, pieces.length);
      tiles.name = 'Telhas curvas em fiadas sobrepostas';
      tiles.receiveShadow = true;
      pieces.forEach((m, i) => { tiles.setMatrixAt(i, m); tiles.setColorAt(i, colors[i]); });
      roof.add(tiles);
      const ridgeM = K.mat(0xad5a3b, { roughness: .91 });
      const caps = [];
      for (const [p, q] of [[L, Rg], [LF, L], [LB, L], [RF, Rg], [RB, Rg]]) {
        const a = new T.Vector3(...p).add(new T.Vector3(0, .070, 0));
        const b = new T.Vector3(...q).add(new T.Vector3(0, .070, 0));
        const count = Math.ceil(a.distanceTo(b) / .38);
        for (let i = 0; i < count; i++) {
          const l = a.clone().lerp(b, i / count), r = a.clone().lerp(b, (i + 1.016) / count);
          caps.push([rod(l.toArray(), r.toArray(), .081, .077, 7), K.pick(barro, casasRng)]);
        }
      }
      K.merge(caps, K.vcol({ roughness: .87 }), { parent: roof, cast: false }).name = 'Cumeeira e espigões em cerâmica';
      const vent = K.group(ridge * .55, height - .17, -.47, 0, roof); vent.name = 'Chaminé de alvenaria';
      const vo = { parent: vent, cast: false };
      K.box(.345, .66, .31, ridgeM, 0, .37, 0, vo);
      K.box(.411, .068, .385, granito, 0, .692, 0, vo);
      for (const x of [-.147, .147]) for (const z of [-.127, .127])
        K.box(.063, .108, .058, ridgeM, x, .771, z, vo);
      K.add(plankGeo(.47, .44, .061, .025).rotateX(-Math.PI / 2), ridgeM, 0, .846, 0, vo);
      return roof;
    };

    const varandaCasarao = (home, x, y, w, flower, variant) => {
      const g = K.group(x, y, .05, 0, home); g.name = 'Sacada com gradil de ferro';
      const o = { parent: g, cast: false };
      const floorW = w + .33, half = floorW / 2, z = .555;
      K.add(plankGeo(floorW, .58, .097, .017).rotateX(-Math.PI / 2), granito, 0, -.019, .25, o);
      K.add(plankGeo(floorW + .033, .615, .044, .020).rotateX(-Math.PI / 2), creamGlaze, 0, -.069, .25, o);
      for (const s of [-1, 1]) {
        const x = s * half * .66;
        boxPart(rod([x, -.29, -.011], [x, -.093, .49], .041, .036, 7), granito, g);
        K.box(.105, .26, .094, granito, x, -.204, .036, o);
      }
      const spindles = [], front = Math.round(floorW / .113), h = .82;
      for (let i = 0; i <= front; i++) spindles.push([i * floorW / front - half, .46, z]);
      for (const s of [-1, 1]) for (let i = 1; i <= 4; i++) spindles.push([s * half, .46, z - i * .117]);
      K.inst(new T.CylinderGeometry(.011, .014, h, 6), ferragem, spindles, o).name = 'Balaústres do guarda-corpo';
      for (const y of [.075, .87]) {
        K.box(floorW + .065, .031, .041, ferragem, 0, y, z, o);
        for (const s of [-1, 1]) K.box(.035, .032, .54, ferragem, s * half, y, .28, o);
      }
      const ornaments = [];
      for (let i = 0; i < Math.round(floorW / .30); i++) {
        const cx = (i - (Math.round(floorW / .30) - 1) / 2) * .30;
        for (const s of [-1, 1]) {
          const pts = Array.from({ length: 15 }, (_, k) => {
            const u = k / 14, a = u * (1.5 * Math.PI);
            return new T.Vector3(cx + s * (.046 + Math.sin(a) * (.077 - u * .036)), .46 + s * ((1 - u) * .24 - Math.cos(a) * .08), z + .012);
          });
          ornaments.push([new T.TubeGeometry(new T.CatmullRomCurve3(pts), 10, .010, 4, false), 0x292b2d]);
        }
      }
      K.merge(ornaments, K.vcol({ roughness: .71, metalness: .37 }), { parent: g, cast: false }).name = 'Volutas forjadas';
      for (const s of [-1, 1]) {
        K.cyl(.021, .023, .88, ferragem, s * half, .46, z, o, 8);
        K.sphere(.025, K.brass, s * half, .89, z, o, 8, 5);
      }
      if (flower) {
        const x = -half + .205;
        K.lathe([[0, 0], [.073, 0], [.084, .045], [.115, .158], [.125, .176], [.124, .196], [.107, .196], [.101, .162], [.08, .047]], M.terracotta, x, .041, .36, o, 13);
        K.cyl(.105, .068, .034, M.soil, x, .209, .36, o, 12);
        const greenery = K.mat(0x456845, { roughness: .81 });
        for (let i = 0; i < 6; i++) {
          const angle = i * 2.40 + variant, r = .05 + (i % 3) * .026;
          const X = x + Math.cos(angle) * r, Z = .36 + Math.sin(angle) * r;
          const Y = .28 + (i % 4) * .047;
          boxPart(rod([x, .22, .36], [X, Y, Z], .007, .004, 5), greenery, g);
          K.add(new T.SphereGeometry(.049, 6, 4).scale(1.1, .32, .55), greenery, (X + x) / 2, Y - .049, (Z + .36) / 2, { ...o, ry: angle });
          for (let k = 0; k < 4; k++) {
            const a = k * Math.PI / 2;
            K.add(new T.SphereGeometry(.026, 5, 4).scale(1, .58, 1), K.mat([0xc9475d, 0xe07787, 0xf0c26d][variant % 3]), X + Math.cos(a) * .020, Y, Z + Math.sin(a) * .020, o);
          }
          K.sphere(.013, creamGlaze, X, Y + .009, Z, o, 5, 4);
        }
      }
      return g;
    };

    const bandeiraCasarao = (parent, map, phase) => {
      const rig = D(K.group(0, .015, .17, 0, parent)); rig.name = 'Bandeira de sacada com adriça';
      const flag = K.group(.47, .30, .32, -.18, rig);
      const cloth = new T.PlaneGeometry(.82, .52, 16, 8).translate(.41, -.26, 0);
      const p = cloth.attributes.position, uv = cloth.attributes.uv;
      const m = K.texMat(map, { side: T.DoubleSide, roughness: .89 });
      K.add(cloth, m, 0, 1.02, 0, { parent: flag, cast: false }).name = 'Tecido da bandeira';
      const pole = { parent: flag, cast: false };
      K.cyl(.017, .024, 1.04, ferragem, 0, .52, 0, pole, 8);
      K.sphere(.036, K.brass, 0, 1.07, 0, pole, 8, 6);
      K.cyl(.017, .017, .106, K.brass, 0, .25, 0, pole, 8);
      for (const y of [.53, 1.007])
        K.torus(.021, .004, creamGlaze, .007, y, 0, { ...pole, rx: Math.PI / 2 }, 5, 11);
      const animate = t => {
        for (let i = 0; i < p.count; i++) {
          const u = uv.getX(i), v = 1 - uv.getY(i), wave = t * 2.2 + phase - u * 5.4;
          p.setXYZ(i, u * .82 - u * u * .053 * (1 + Math.cos(wave)), -v * .52 - u * .072 + u * u * .043 * Math.cos(wave + v), u * (.074 * Math.sin(wave) + .043 * Math.sin(wave * 1.57 + v)));
        }
        p.needsUpdate = true; cloth.computeVertexNormals();
      };
      animate(0);
      K.tick((dt, t) => animate(t));
    };
    const bead = (tint, w, h, d, parent, x, y, z) =>
      boxPart(plankGeo(w, h, d, Math.min(.030, h * .18)), tint, parent, x, y, z);
    const plateCasario = (text, parent, w, h, x, y, z, small = false) => {
      const g = K.group(x, y, z, 0, parent); g.name = 'Placa esmaltada ' + text;
      bead(creamGlaze, w, h, .026, g, 0, 0, 0);
      bead(small ? creamGlaze : blueGlaze, w - .030, h - .035, .014, g, 0, 0, .018);
      K.sign(text, w - .078, h - .060, 0, .002, .029, {
        parent: g, color: small ? '#285686' : '#f5edd8', size: small ? 83 : 46,
        font: small ? 'Georgia, serif' : 'Arial, sans-serif', w: small ? 256 : 640, h: small ? 132 : 128,
      });
      for (const u of [-1, 1])
        K.cyl(.010, .010, .010, K.brass, u * (w / 2 - .031), 0, .025, { parent: g, rx: Math.PI / 2, cast: false }, 7);
      return g;
    };

    const casas = [];
    const casarao = (x0, x1, zf, depth, h, o) => {
      const w = x1 - x0, cx = (x0 + x1) / 2, { floors, bays } = o, fh = h / floors;
      const home = K.group(cx, 0, zf, 0, casario); home.name = o.nome;
      casas.push(home);
      const tex = K.canvasTex(512, Math.round(512 * h / w), (g, W, H) => {
        g.fillStyle = o.base; g.fillRect(0, 0, W, H);
        for (let k = 0; k < 1500; k++) {
          g.fillStyle = R() < .5 ? 'rgba(49,31,23,.055)' : 'rgba(255,246,218,.062)';
          g.fillRect(R() * W, R() * H, 2 + R() * 10, 2 + R() * 10);
        }
        for (let k = 0; k < 6; k++) {
          g.fillStyle = 'rgba(110,81,65,.15)'; g.beginPath();
          g.ellipse(R() * W, H * .5 + R() * H * .5, 8 + R() * 26, 5 + R() * 14, R(), 0, 2 * Math.PI);
          g.fill();
        }
        const patina = g.createLinearGradient(0, H * .71, 0, H);
        patina.addColorStop(0, 'rgba(63,49,32,0)'); patina.addColorStop(1, 'rgba(63,49,32,.33)');
        g.fillStyle = patina; g.fillRect(0, H * .71, W, H * .29);
        for (let i = 0; i < 3300; i++) {
          g.fillStyle = i % 2 ? 'rgba(60,44,36,.10)' : 'rgba(255,251,234,.21)';
          g.fillRect(casasRng() * W, casasRng() * H, 1 + casasRng() * 1.8, 1 + casasRng() * 2.1);
        }
      });
      const plasterM = K.texMat(tex, { roughness: .93, relief: .13, emissiveMap: tex, emissive: 0xd6b88d, emissiveIntensity: .12 });
      const trim = K.mat(new T.Color(o.trim).getHex(), { roughness: .78 });
      const shadeTrim = K.mat(new T.Color(o.trim).multiplyScalar(.70).getHex(), { roughness: .86 });
      const shutters = K.mat(new T.Color(o.shut).getHex(), { roughness: .65 });
      const door = K.mat(new T.Color(o.doorC || '#724730').getHex(), { roughness: .59 });
      const front = K.group(0, 0, 0, 0, home); front.name = 'Fachada voltada para a ladeira';
      const plan = [];
      for (let j = floors - 1; j >= 0; j--) for (let b = 0; b < bays; b++) {
        const portal = j === 0 && b === o.door;
        const open = !portal && R() < .35, lit = open && R() < .60;
        const y = j === 0 ? (portal ? .126 : .57) : (j + .167) * fh;
        const top = (j + (portal ? .85 : .805)) * fh;
        plan.push({ x: ((b + .5) / bays - .5) * w, y, w: w / bays * (portal ? .48 : .425), h: top - y, arch: !j || o.arch,
          type: portal ? 'portal' : j ? 'balcao' : 'janela', open, lit, grille: j === 0 });
      }
      const face = (side, width, openings, principal) => {
        paredeComVaos(side, width, h, plasterM, openings);
        for (const opening of openings) aberturaCasarao(side, trim, shutters, door, principal && floors > 1, opening);
        for (const x of [-width / 2 + .14, width / 2 - .14]) {
          bead(shadeTrim, .24, h - .31, .09, side, x, h * .5, .024);
          const count = Math.round(h / .34);
          for (let i = 1; i < count; i++)
            bead(i % 4 ? trim : shadeTrim, i % 2 ? .268 : .223, h / count - .012, .081, side, x, .071 + h * (i - .47) / count, .077);
        }
        for (let j = 1; j < floors; j++) {
          const y = j * fh;
          bead(shadeTrim, width + .04, .128, .153, side, 0, y - .020, .058);
          bead(trim, width + .085, .067, .193, side, 0, y + .060, .063);
        }
        bead(shadeTrim, width + .075, .197, .17, side, 0, h - .178, .040);
        bead(trim, width + .20, .074, .22, side, 0, h - .074, .077);
        bead(trim, width + .228, .049, .25, side, 0, h + .005, .077);
        if (principal && floors > 1) {
          const corbels = [];
          const n = Math.round(width / .35);
          for (let i = 1; i < n; i++) corbels.push([(i / n - .5) * width, h - .202, .123, 0, 1, .24]);
          K.inst(new T.BoxGeometry(.079, .138, .086), trim, corbels, { parent: side, cast: false }).name = 'Dentículos do beiral';
        }
        const plinth = [];
        for (let at = -width / 2 + .006; at < width / 2 - .014;) {
          const left = width / 2 - at - .006, span = .32 + casasRng() * .33;
          const tileW = left - span < .26 ? left : span;
          plinth.push([plankGeo(tileW - .008, .112, .103, .018).translate(at + tileW / 2, .059, .043),
            K.pick([0x8c8071, 0x9f9080, 0xb1a28b, 0xa79d8b], casasRng)]);
          at += tileW;
        }
        K.merge(plinth, K.vcol({ roughness: .96 }), { parent: side, cast: false }).name = 'Soco de pedra aparelhada';
        if (!principal) {
          const x = width / 2 - .49, d = K.group(0, 0, 0, 0, side);
          d.name = 'Condutor de água com abraçadeiras';
          tube([[x - .18, h - .06, .224], [x, h - .27, .19], [x, h - .44, .151], [x, .32, .151], [x + .039, .15, .32]], .030, ferragem, { parent: d, seg: 20, rs: 7, cast: false });
          for (let y = .7; y < h - .28; y += 1.15)
            K.torus(.034, .005, granito, x, y, .149, { parent: d, rx: Math.PI / 2, cast: false }, 5, 11);
        }
      };
      face(front, w, plan, true);
      for (const [label, x, z, a, width] of [
        ['Lateral esquerda com vãos', -w / 2, -depth / 2, -Math.PI / 2, depth],
        ['Lateral direita com vãos', w / 2, -depth / 2, Math.PI / 2, depth],
        ['Fachada de fundos com vãos', 0, -depth, Math.PI, w],
      ]) {
        const side = K.group(x, 0, z, a, home); side.name = label;
        const openings = [];
        for (let j = 0; j < floors; j++) for (const s of [-1, 1]) {
          const windowW = Math.min(1.06, width * .15), y = (j + .25) * fh;
          const open = casasRng() < .33;
          openings.push({ x: s * width * .237, y, w: windowW, h: .50 * fh, arch: j === 0 || !!o.arch,
            type: 'janela', open, lit: open && casasRng() < .42, grille: j === 0 });
        }
        face(side, width, openings, false);
      }
      if (o.azulejo) {
        for (const panel of [front, ...home.children.filter(g => /Lateral/.test(g.name))]) {
          const width = panel === front ? w : depth;
          const band = K.group(0, .297, .048, 0, panel); band.name = 'Faixa de azulejos azul e marfim';
          const placements = [], colors = [];
          const count = Math.round(width / .139);
          for (let j = 0; j < 2; j++) for (let i = 0; i < count; i++) {
            const x = (i + .5) * width / count - width / 2;
            if (panel === front && plan.some(p => p.type === 'portal' && Math.abs(x - p.x) < p.w / 2 + .10)) continue;
            placements.push([x, (j - .5) * .133, .013, 0, [width / count - .006, .126, .026]]);
            colors.push(new T.Color((i + j) % 2 ? 0x285992 : 0xf0e4ce));
          }
          const tiles = K.inst(tileGeo, glazes, placements, { parent: band, cast: false });
          tiles.name = 'Azulejos quadrados da fachada';
          colors.forEach((c, i) => tiles.setColorAt(i, c));
        }
      }
      if (o.numero) {
        const portal = plan.find(p => p.type === 'portal');
        plateCasario(o.numero, front, .284, .197, portal.x - portal.w / 2 - .25, 1.56, .06, true);
      }
      bead(plasterM, w + .05, .40, .156, front, 0, h + .22, -.065);
      bead(shadeTrim, w + .17, .070, .23, front, 0, h + .417, -.028);
      bead(trim, w + .19, .041, .264, front, 0, h + .465, -.028);
      const count = o.urns + 1;
      for (let k = 0; k < count; k++) {
        const x = (k / (count - 1) - .5) * (w - .30), p = K.group(x, h + .486, -.024, 0, front);
        p.name = 'Urna de arremate da platibanda';
        bead(trim, .248, .061, .242, p, 0, .029, 0);
        K.lathe([[0, .06], [.111, .06], [.119, .092], [.073, .153], [.123, .234], [.111, .319], [.061, .354], [.057, .387], [.083, .402], [.084, .433], [.068, .435], [.066, .393]], trim, 0, 0, 0, { parent: p, cast: false }, 14);
        for (const s of [-1, 1]) tube([[s * .104, .292, 0], [s * .151, .264, 0], [s * .147, .207, 0], [s * .092, .165, 0]], .012, trim, { parent: p, seg: 9, rs: 5, cast: false });
      }
      const roofTex = K.canvasTex(256, 256, (g, W, H) => {
        g.fillStyle = '#8a3f24'; g.fillRect(0, 0, W, H);
        for (let y = 0; y < H; y += 16) for (let x = -(y / 16 % 2) * 12; x < W; x += 24) {
          g.fillStyle = `rgb(${150 + R() * 40 | 0},${70 + R() * 25 | 0},${40 + R() * 15 | 0})`;
          g.beginPath(); g.ellipse(x + 12, y + 10, 11, 9, 0, 0, Math.PI); g.fill();
        }
        K.grain(g, W, H, 14);
      }, [3, 3]);
      telhadoCasarao(home, w, depth, h, o.roofH || 1.6, roofTex, trim);
      for (let j = 1; j < floors; j++) for (let b = 0; b < bays; b++) {
        const x = ((b + .5) / bays - .5) * w;
        const balcony = varandaCasarao(home, x, (j + .16) * fh, w / bays * .425, R() < .7, b + j + casas.length);
        if (o.flag && b === 1 && j === floors - 1) bandeiraCasarao(balcony, o.flag, casas.length);
      }
      return home;
    };
    const flagBR = K.canvasTex(192, 128, (g, w, h) => {
      g.fillStyle = '#248849'; g.fillRect(0, 0, w, h);
      g.fillStyle = '#eecb42'; g.beginPath(); g.moveTo(w / 2, 11); g.lineTo(w - 15, h / 2); g.lineTo(w / 2, h - 11); g.lineTo(15, h / 2); g.closePath(); g.fill();
      g.fillStyle = '#264c91'; g.beginPath(); g.arc(w / 2, h / 2, 29, 0, 7); g.fill();
      g.save(); g.beginPath(); g.arc(w / 2, h / 2, 29, 0, 7); g.clip();
      g.strokeStyle = '#f6f3ec'; g.lineWidth = 6; g.beginPath(); g.arc(w / 2 - 6, h / 2 + 41, 43, -2.5, -0.59); g.stroke(); g.restore();
      g.fillStyle = '#f6f3ec'; for (const [x, y] of [[86,72],[108,78],[99,62],[82,82],[100,85],[112,58],[77,65]]) {
        g.beginPath(); g.arc(x, y, 1.5, 0, 7); g.fill();
      }
    });
    const flagBloco = K.canvasTex(192, 128, (g, w, h) => {
      g.fillStyle = '#1f9a6a'; g.fillRect(0, 0, w, h);
      g.strokeStyle = '#f2cc52'; g.lineWidth = 4; g.strokeRect(9, 9, w - 18, h - 18);
      g.fillStyle = '#ffd23f'; g.font = '900 46px Impact, sans-serif'; g.textAlign = 'center'; g.fillText('L.A.', w / 2, h / 2 + 14);
    });
    const casaAmarela = casarao(-15.0, -9.4, -6.62, 8, 6.8, { nome: 'Sobrado amarelo 214', base: '#e9b94b', trim: '#f6f0de', shut: '#315b45', floors: 2, bays: 3, door: 1, azulejo: true, numero: '214', flag: flagBR, urns: 2 });
    const casaAzul = casarao(9.4, 15.0, -6.62, 8, 6.8, { nome: 'Sobrado azul 230', base: '#548db4', trim: '#f1e8d5', shut: '#d8cab3', floors: 2, bays: 3, door: 0, arch: true, numero: '230', flag: flagBloco, doorC: '#31526b', urns: 2 });
    const casaRosa = casarao(-22.6, -15.2, -6.62, 6, 3.3, { nome: 'Casa térrea rosa', base: '#d88da0', trim: '#f2e5d8', shut: '#355c7d', floors: 1, bays: 3, door: 1, urns: 3, roofH: 1.3 });
    const casaVerde = casarao(15.2, 22.6, -6.62, 6, 3.3, { nome: 'Casa térrea verde', base: '#a8ba78', trim: '#f0e7ce', shut: '#7d4938', floors: 1, bays: 3, door: 2, urns: 3, roofH: 1.3, azulejo: true });
    casarao(-34, -23.0, -6.62, 9, 9.6, { nome: 'Casarão terracota de três pisos', base: '#ce7956', trim: '#efdbc6', shut: '#3b644d', floors: 3, bays: 4, door: 2, urns: 4 });
    casarao(23.0, 34, -6.62, 9, 8.8, { nome: 'Casarão lilás de três pisos', base: '#ac8cbb', trim: '#f0e6db', shut: '#4d4a6e', floors: 3, bays: 4, door: 1, urns: 4, arch: true });
    if (slatsByPaint.size) {
      casario.updateWorldMatrix(true, true);
      const worldToCasario = new T.Matrix4().copy(casario.matrixWorld).invert();
      const base = new T.Matrix4(), matrix = new T.Matrix4(), local = new T.Object3D();
      for (const [paint, entries] of slatsByPaint) {
        const batch = new T.InstancedMesh(slatGeometry, paint, entries.reduce((n, entry) => n + entry.slats.length, 0));
        batch.name = 'Lâminas inclinadas da veneziana';
        batch.receiveShadow = true;
        let i = 0;
        for (const { leaf, slats } of entries) {
          base.multiplyMatrices(worldToCasario, leaf.matrixWorld);
          for (const [x, y, z, ry, scale, rx] of slats) {
            local.position.set(x, y, z); local.rotation.set(rx, ry, 0); local.scale.set(...scale);
            local.updateMatrix();
            batch.setMatrixAt(i++, matrix.multiplyMatrices(base, local.matrix));
          }
        }
        casario.add(batch);
      }
    }
    K.col(-14.5, -6.4, -9.4, -6.3); K.col(9.4, -6.4, 14.5, -6.3);

    plateCasario('LARGO DOS GUIMARÃES', casaAzul, 1.18, .276, -1.84, 3.178, .097);
    const lampiaoCasarao = (home, x, y) => {
      const lamp = K.group(x, y, 0, 0, home); lamp.name = 'Lampião de parede com vidro facetado';
      bead(ferragem, .154, .254, .062, lamp, 0, .075, .04);
      tube([[0, .061, .071], [0, .024, .262], [0, .108, .409], [0, .275, .438]], .022, ferragem, { parent: lamp, seg: 17, rs: 8, cast: false });
      const top = [[-.112, -.112], [.112, -.112], [.112, .112], [-.112, .112]];
      const bottom = top.map(p => p.map(a => a * .69));
      const glassM = K.mat(0xfed8a2, { transparent: true, opacity: .48, side: T.DoubleSide, roughness: .16, depthWrite: false, emissive: 0xe8994e, emissiveIntensity: .40 });
      const frame = { parent: lamp, cast: false };
      const points = [];
      for (let i = 0; i < 4; i++) {
        const j = (i + 1) % 4;
        const a = [top[i][0], .145, .467 + top[i][1]], b = [top[j][0], .145, .467 + top[j][1]];
        const c = [bottom[i][0], -.149, .467 + bottom[i][1]], d = [bottom[j][0], -.149, .467 + bottom[j][1]];
        points.push(...a, ...c, ...b, ...b, ...c, ...d);
        for (const [p, q] of [[a, b], [a, c], [c, d]]) boxPart(rod(p, q, .011, .011, 6), ferragem, lamp);
      }
      const glass = new T.BufferGeometry();
      glass.setAttribute('position', new T.Float32BufferAttribute(points, 3)); glass.computeVertexNormals();
      K.add(glass, glassM, 0, 0, 0, frame);
      K.add(new T.CylinderGeometry(.056, .195, .118, 4).rotateY(Math.PI / 4), ferragem, 0, .206, .467, frame);
      K.cyl(.023, .045, .056, ferragem, 0, .276, .467, frame, 8);
      K.sphere(.030, K.brass, 0, .316, .467, frame, 8, 6);
      K.cyl(.111, .045, .066, ferragem, 0, -.181, .467, frame, 4).rotation.y = Math.PI / 4;
      K.cyl(.024, .025, .122, creamGlaze, 0, -.091, .467, frame, 8);
      K.add(new T.SphereGeometry(.025, 9, 6).scale(.66, 1.47, .66), K.glow(0xffbc73, 2.3), 0, -.009, .467, frame);
      K.halo(0, -.013, .479, .54, 0xffaf63, .42, lamp);
    };
    for (const [home, x, y] of [[casaAmarela, -.83, 3.14], [casaAzul, .91, 3.11], [casaRosa, -1.08, 2.46], [casaVerde, 1.06, 2.42]])
      lampiaoCasarao(home, x, y);
    for (const [home, x, y] of [[casaAmarela, -1.4, 5.68], [casaAzul, -1.4, 5.72], [casaAzul, 1.4, 2.66]]) {
      const fern = K.group(x, y, .34, 0, home); fern.name = 'Samambaia em vaso suspenso';
      const o = { parent: fern, cast: false };
      K.plant(0, 0, 'fern', { s: .61, col: false, parent: fern, pot: M.terracotta });
      for (let i = 0; i < 3; i++) {
        const a = i * 2 * Math.PI / 3, X = Math.sin(a) * .161, Z = Math.cos(a) * .161;
        tube([[X, .258, Z], [X * .62, .482, Z * .65], [0, .714, -.022]], .008, ferragem, { parent: fern, seg: 7, rs: 5, cast: false });
      }
      tube([[0, .74, -.30], [0, .82, -.073], [0, .775, .024], [0, .717, -.022]], .017, ferragem, { parent: fern, seg: 14, rs: 6, cast: false });
      K.torus(.023, .005, ferragem, 0, .737, -.022, { ...o, ry: Math.PI / 2 }, 6, 13);
      bead(ferragem, .058, .18, .031, fern, 0, .728, -.304);
    }
    {
      const balcony = casaAmarela.children.filter(o => o.name === 'Sacada com gradil de ferro')[1];
      const cat = D(K.group(.20, .031, .31, -.26, balcony)); cat.name = 'Gato sentado na sacada amarela';
      const fur = K.mat(0x29292a, { roughness: .92 });
      const lightFur = K.mat(0x4e4741, { roughness: .88 });
      const eye = K.mat(0xc99b4f, { roughness: .31, emissive: 0x896d41, emissiveIntensity: .27 });
      const baby = { parent: cat, cast: false };
      const oval = (parent, mat, x, y, z, sx, sy, sz) =>
        boxPart(new T.SphereGeometry(1, 14, 10).scale(sx, sy, sz), mat, parent, x, y, z);
      const body = oval(cat, fur, 0, .132, -.027, .097, .132, .123);
      oval(cat, lightFur, 0, .173, .04, .061, .098, .073);
      const head = K.group(0, .259, .027, 0, cat); head.name = 'Cabeça do gato com olhos e vibrissas';
      oval(head, fur, 0, 0, .012, .084, .068, .069);
      for (const s of [-1, 1]) {
        K.add(new T.ConeGeometry(.043, .089, 4).scale(.76, 1, .45), fur, s * .052, .076, -.007, { parent: head, rz: -s * .30, cast: false });
        oval(head, lightFur, s * .051, .073, .010, .018, .026, .010);
        oval(head, eye, s * .035, .007, .067, .016, .011, .009);
        oval(head, fundoVao, s * .035, .007, .074, .004, .010, .0025);
        oval(head, lightFur, s * .016, -.027, .064, .029, .018, .025);
        oval(cat, fur, s * .044, .034, .063, .039, .030, .067);
        for (const y of [-.031, -.043]) tube([[s * .029, -.026, .079], [s * .073, y, .088], [s * .105, y - .010, .093]], .00095, creamGlaze, { parent: head, seg: 5, rs: 4, cast: false });
      }
      K.add(new T.SphereGeometry(.013, 8, 6).scale(1, .63, .60), K.mat(0x925c52, { roughness: .62 }), 0, -.021, .087, { ...baby, parent: head });
      const tail = K.group(.050, .047, -.088, 0, cat); tail.name = 'Cauda curvada do gato';
      tube([[0, 0, 0], [.082, .027, -.064], [.138, .052, -.051], [.163, .063, .045], [.140, .083, .086]], .018, fur, { parent: tail, seg: 18, rs: 7, cast: false });
      K.tick((dt, t) => {
        body.scale.y = 1 + Math.sin(t * 3.15) * .024;
        head.rotation.y = Math.sin(t * .78) * .24;
        tail.rotation.y = Math.sin(t * 1.7) * .29;
      });
    }

    // ------------------------------------------------------------ poste, fiação cenográfica e conexões do carro de som
    const posteX = -9.6, posteZ = -5.95;
    const soundPole = K.group(posteX, 0, posteZ); soundPole.name = 'Poste da Ladeira com fiação e caixa de luz';
    const cabM = K.mat(0x1a2025, { roughness: .74 });
    const cableMetal = K.mat(0x555b61, { roughness: .63, metalness: .43 });
    const utilitySteel = K.mat(0x778084, { roughness: .55, metalness: .42 });
    const markingYellow = K.mat(0xe9ba3b, { roughness: .52 });
    const equip = (parent, sx, sy, sz, material, x, y, z) => K.box(sx, sy, sz, material, x, y, z, { parent, cast: false });
    const wireBetween = (parent, a, b, sag, radius, material, detail = 22) =>
      K.add(new T.TubeGeometry(new T.CatmullRomCurve3(cat(a, b, sag, 13)), detail, radius, 4, false),
        material, 0, 0, 0, { parent, cast: false });
    const poleLocal = { parent: soundPole, cast: false };
    K.colR(posteX, posteZ, .2);
    K.lathe([[0, 0], [.179, 0], [.187, .15], [.168, .24], [.156, 1.45], [.125, 5.10], [.104, 8.57], [.089, 8.60], [0, 8.60]],
      K.mat(0x9c9890, { roughness: .96 }), 0, 0, 0, { parent: soundPole }, 12).name = 'Fuste de concreto afunilado';
    K.cyl(.213, .244, .099, granito, 0, .048, 0, poleLocal, 12);
    for (const [y, w] of [[8.1, 1.8], [7.3, 1.4]]) {
      const cross = K.group(0, y, 0, 0, soundPole); cross.name = 'Cruzeta com isoladores esmaltados';
      equip(cross, w, .104, .174, utilitySteel, 0, 0, 0);
      equip(cross, w + .034, .033, .208, cableMetal, 0, -.043, 0);
      for (const s of [-1, 1]) {
        equip(cross, .087, .113, .14, cableMetal, s * (w / 2 - .034), 0, 0);
        K.add(rod([s * .065, -.29, .025], [s * w * .35, -.054, .025], .022, .022, 6),
          utilitySteel, 0, 0, 0, { parent: cross, cast: false });
      }
      const hold = { parent: cross, cast: false };
      for (let k = 0; k < 3; k++) {
        const x = (k - 1) * (w - .30) / 2;
        K.cyl(.018, .018, .162, ferragem, x, .121, 0, hold, 8);
        K.lathe([[.020, 0], [.068, .006], [.071, .022], [.045, .037], [.031, .048], [.058, .054], [.061, .072], [.037, .085], [.029, .102], [.044, .117], [.023, .141]],
          creamGlaze, x, .054, 0, hold, 10);
        K.torus(.031, .008, cableMetal, x, .192, 0, { ...hold, rx: Math.PI / 2 }, 5, 12);
      }
    }
    const traf = K.group(.327, 6.02, -.11, 0, soundPole); traf.name = 'Transformador cenográfico com aletas';
    const to = { parent: traf, cast: false };
    K.lathe([[0, 0], [.222, 0], [.247, .045], [.247, .355], [.247, .773], [.222, .811], [0, .811]], utilitySteel, 0, 0, 0, to, 16);
    for (const y of [.076, .753]) K.torus(.246, .017, cableMetal, 0, y, 0, { ...to, rx: Math.PI / 2 }, 6, 20);
    for (let j = 0; j < 10; j++) {
      const a = (j / 9 - .5) * 2.45;
      K.add(plankGeo(.123, .549, .023, .012), utilitySteel, Math.sin(a) * .249, .396, Math.cos(a) * .249, { ...to, ry: a + Math.PI / 2 });
    }
    for (const s of [-1, 1]) {
      K.box(.206, .049, .355, cableMetal, -.202, .35 + s * .264, 0, to);
      K.cyl(.078, .078, .047, cableMetal, s * .13, .804, 0, to, 10);
      K.lathe([[.027, 0], [.056, .020], [.049, .039], [.026, .056], [.048, .078], [.047, .102], [.023, .129]],
        creamGlaze, s * .13, .82, 0, to, 9);
    }
    K.torus(.143, .019, utilitySteel, 0, 6.36, 0, { ...poleLocal, rx: Math.PI / 2 }, 6, 18);
    const junction = K.group(.052, 2.08, .205, 0, soundPole); junction.name = 'Caixa de luz do cenário';
    bead(utilitySteel, .338, .461, .194, junction, 0, 0, 0);
    bead(cableMetal, .365, .053, .223, junction, 0, .229, .007);
    bead(K.mat(0x626e6d, { roughness: .69 }), .278, .375, .026, junction, 0, -.009, .106);
    for (const y of [-.149, .137]) for (const x of [-.127, .127])
      K.cyl(.012, .012, .016, K.brass, x, y, .123, { parent: junction, cast: false, rx: Math.PI / 2 }, 8);
    K.cyl(.047, .053, .111, cableMetal, 0, -.253, -.025, { parent: junction, cast: false }, 10);
    K.cyl(.052, .052, .071, cableMetal, 0, .267, -.042, { parent: junction, cast: false }, 10);
    plateCasario('R. Alm. Alexandrino', soundPole, 1.22, .247, 0, 3.09, .229);
    equip(soundPole, .036, .270, .104, ferragem, 0, 2.995, .168);

    const worldPost = p => [p[0] + posteX, p[1], p[2] + posteZ];
    const tops = [[-.75,8.293,0], [0,8.293,0], [.75,8.293,0], [-.55,7.493,0], [.55,7.493,0]];
    const lines = K.group(0, 0, 0, 0, soundPole); lines.name = 'Rede aérea com curvas suspensas';
    const lineParts = [];
    for (const [b, s] of [[[-12.2,6.2,-6.6],.3], [[-30,7.6,-6.6],1.2], [[10.6,6.0,-6.6],1.6],
      [[-12,5.2,9.6],1.4], [[-4,5.2,9.6],1.6], [[-9.6,7.4,-22],1.0], [[2,6.8,-6.6],1.2]]) {
      for (let k = 0; k < 3; k++) {
        const a = tops[(k + Math.floor(R() * 5)) % 5];
        const end = [b[0] - posteX + (R() - .5) * .30, b[1] - k * .12, b[2] - posteZ];
        const curve = new T.CatmullRomCurve3(cat(a, end, s + k * .15, 12));
        lineParts.push([new T.TubeGeometry(curve, 35, .010 + k * .0014, 4, false), k === 2 ? 0x272829 : 0x13171b]);
      }
    }
    for (let k = 0; k < 14; k++) {
      const a = tops[k % 5], b = [(R() - .5) * 1.6, 6.6 + R() * 1.2, (R() - .5) * .6], sag = .30 + R() * .6;
      lineParts.push([new T.TubeGeometry(new T.CatmullRomCurve3(cat(a, b, sag, 9)), 15, .010, 4, false), 0x222425]);
    }
    K.merge(lineParts, K.vcol({ roughness: .8 }), { parent: lines, cast: false }).name = 'Feixes curvos da rede aérea';
    for (const [x, y, z, r] of [[-.21, 6.95, .156, .304], [.359, 7.68, .131, .198]]) {
      const coil = K.group(x, y, z, 0, soundPole); coil.name = 'Reserva de cabo em espiras';
      const pts = Array.from({ length: 38 }, (_, i) => {
        const a = i / 37 * 6 * Math.PI;
        return [Math.sin(a) * r * .85, Math.cos(a) * r, i / 37 * .095];
      });
      tube(pts, .019, cabM, { parent: coil, cast: false, seg: 65, rs: 6 });
      for (const s of [-1, 1]) equip(coil, .058, .047, .143, cableMetal, s * r * .85, 0, .047);
    }
    const sneakerWire = K.group(0, 0, 0, 0, soundPole); sneakerWire.name = 'Par de tênis suspenso no fio';
    wireBetween(sneakerWire, [.54,7.493,0], [3.55,7.35,-.65], .63, .014, cabM);
    for (const s of [-1, 1]) {
      const x = 2.29 + s * .082, y = 6.33 - s * .023, z = -.38;
      const shoe = K.group(x, y, z, s * .24, sneakerWire); shoe.rotation.z = -s * .14;
      const so = { parent: shoe, cast: false };
      const heel = K.mat(s === 1 ? 0xc5c7bb : 0xe7ded0, { roughness: .88 });
      bead(K.mat(0xab4244, { roughness: .88 }), .111, .039, .296, shoe, 0, -.030, .015);
      K.add(plankGeo(.099, .275, .029, .021).rotateX(-Math.PI / 2), creamGlaze, 0, -.005, .016, so);
      K.add(new T.SphereGeometry(1, 10, 7).scale(.053,.044,.128), heel, 0, .024, .027, so);
      K.add(new T.SphereGeometry(1, 10, 7).scale(.044,.027,.062), cabM, 0, .060, -.065, so);
      for (const s of [-1, 1]) {
        for (const [Z, Y] of [[-.024,.047],[.007,.059],[.035,.059]])
          K.torus(.007, .002, K.brass, s * .029, Y, Z, { ...so, rx: Math.PI / 2 }, 5, 8);
        for (let i = 0; i < 3; i++) tube([[s*.027,.057,i*.025-.025], [0,.066,i*.025-.012], [-s*.027,.058,i*.025+.004]], .0038, creamGlaze, { parent: shoe, seg: 6, rs: 4, cast: false });
      }
      tube([[x,y+.067,z-.032], [x-s*.024,6.52,z+.05], [x+s*.015,6.67,z-.011], [x,6.73,z-.006]], .007, creamGlaze,
        { parent: sneakerWire, seg: 12, rs: 4, cast: false });
    }

    const joint = [-10.45, .102, -5.0];
    const cableStart = [-12.39, .847, -3.454];
    const cableBase = K.group(); cableBase.name = 'Cabo de palco entre o trio e o poste';
    const bridge = D(K.group(...joint, 0, cableBase)); bridge.name = 'Emenda amarela removida na missão';
    const joinedA = [joint[0] - .090, joint[1], joint[2] + .078];
    const joinedB = [joint[0] + .090, joint[1], joint[2] - .078];
    const looseA = [joinedA[0] - .241, .104, joinedA[2] + .176];
    const fixedCable = tube([joinedB, [-10.056,.104,-5.342],[-9.78,.121,-5.575],[-9.58,.338,-5.70],worldPost([.055,1.803,.18])],
      .029, cabM, { parent: cableBase, cast: false, seg: 42, rs: 8 });
    fixedCable.name = 'Trecho fixo que chega à caixa cenográfica';
    const makeLead = end => new T.TubeGeometry(new T.CatmullRomCurve3(
      [cableStart,[-12.251,.191,-3.66],[-12.07,.102,-3.94],[-11.51,.109,-4.26],[-11.05,.105,-4.53],end].map(p => new T.Vector3(...p))),
    48, .029, 8, false);
    const leadGeometry = makeLead(joinedA), separatedGeometry = makeLead(looseA);
    leadGeometry.morphAttributes.position = [separatedGeometry.attributes.position];
    leadGeometry.morphAttributes.normal = [separatedGeometry.attributes.normal];
    const leadM = cabM.clone();
    leadM.morphTargets = true;
    leadM.morphNormals = true;
    const lead = D(K.add(leadGeometry, leadM, 0, 0, 0, { parent: cableBase, cast: false }));
    lead.name = 'Cabo do caminhão preso à tomada de palco';
    const connector = (name, at, a, parent, color, len) => {
      const v = new T.Vector3(...a).normalize(), q = new T.Quaternion().setFromUnitVectors(new T.Vector3(0, 1, 0), v);
      const g = K.group(...at, 0, parent); g.name = name; g.quaternion.copy(q);
      const o = { parent: g, cast: false };
      K.lathe([[.029,-len/2], [.042,-len*.46], [.047,-len*.31], [.047,len*.37], [.040,len*.47], [.038,len/2]], color, 0, 0, 0, o, 13);
      for (const y of [-len * .24, len * .16]) K.torus(.045,.006,cableMetal,0,y,0,{ ...o, rx: Math.PI/2 },5,14);
      K.cyl(.036,.038,.018,ferragem,0,len/2,0,o,11);
      K.cyl(.024,.024,.021,markingYellow,0,len/2+.007,0,o,11);
      return g;
    };
    const axisLead = [.77,0,-.64];
    const freePlug = D(connector('Ponta móvel do cabo cenográfico', joinedA, axisLead, cableBase, cableMetal, .112));
    connector('Ponta fixa do cabo cenográfico', joinedB, [-.77,0,.64], cableBase, cableMetal, .112);
    connector('Capa estriada da emenda', [0,0,0], axisLead, bridge, markingYellow, .256).scale.set(1.34,1,1.34);

    // ------------------------------------------------------------ carro de som do bloco
    const gTrio = K.group(-12.0, 0, -2.4); gTrio.name = 'Carro de som SOM NA LADEIRA';
    const truckPaint = K.mat(0xe7e7e0, { roughness: .45, metalness: .13 });
    const truckBlue = K.mat(0x285f8b, { roughness: .45, metalness: .13 });
    const truckDark = K.mat(0x242b32, { roughness: .71, metalness: .28 });
    const tireM = K.mat(0x1b1f20, { roughness: .96 });
    const tireTread = K.mat(0x292b2a, { roughness: .94 });
    const chassis = K.group(0, 0, 0, 0, gTrio); chassis.name = 'Chassi, suspensão e eixos';
    for (const z of [-.54,.54]) equip(chassis,4.22,.129,.124,truckDark,.02,.61,z);
    for (const x of [-1.35,-.58,.28,1.35,2.08]) equip(chassis,.107,.097,1.22,truckDark,x,.61,0);
    for (const x of [-1.35,1.35]) {
      K.cyl(.070,.070,1.812,cableMetal,x,.377,0,{ parent: chassis, cast: false, rx: Math.PI/2 },12);
      K.add(new T.SphereGeometry(1,10,7).scale(.13,.102,.14),truckDark,x,.377,0,{ parent: chassis,cast:false });
      for (const z of [-.613,.613]) {
        tube([[x-.33,.541,z],[x,.459,z],[x+.33,.532,z]],.034,cableMetal,{ parent: chassis,cast:false,seg:10,rs:6 });
        K.add(rod([x-.1,.405,z],[x+.146,.616,z],.039,.023,8),utilitySteel,0,0,0,{ parent:chassis,cast:false });
      }
    }
    for (const x of [-1.35, 1.35]) for (const s of [-1,1]) {
      const wheel = K.group(x,.376,s*.922,0,chassis); wheel.name = 'Roda com pneu, banda e cubo';
      const wo = { parent: wheel, cast: false, rx: Math.PI / 2 };
      K.lathe([[.188,-.102],[.227,-.123],[.297,-.138],[.347,-.115],[.371,-.080],[.372,.078],[.346,.115],
        [.303,.134],[.237,.124],[.184,.105],[.183,-.104]],tireM,0,0,0,wo,32);
      const treads = [];
      for (let k = 0; k < 28; k++) {
        const a = k * Math.PI / 14;
        for (const lane of [-1,1]) treads.push([Math.sin(a)*.370,Math.cos(a)*.370,lane*.058,0,1,0,-a+lane*.09]);
      }
      K.inst(new T.BoxGeometry(.057,.015,.059),tireTread,treads,{ parent:wheel,cast:false }).name = 'Sulcos alternados na banda do pneu';
      const hub = K.group(0,0,s*.110,s<0?Math.PI:0,wheel); hub.name = 'Cubo de aço com oito porcas';
      const ho = {parent:hub,cast:false,rx:Math.PI/2};
      K.lathe([[0,-.023],[.132,-.023],[.149,-.004],[.175,-.016],[.187,0],[.185,.032],[.165,.047],[.146,.028],[.128,.012],[.060,.029],[.054,.056],[0,.064]],
        utilitySteel,0,0,0,ho,24);
      K.torus(.141,.009,truckDark,0,0,.032,{ parent:hub,cast:false },6,22);
      for (let k=0;k<8;k++){
        const a=k*Math.PI/4;
        K.cyl(.012,.015,.021,cableMetal,Math.sin(a)*.090,Math.cos(a)*.090,.037,ho,6);
      }
    }

    const cab = K.group(0,0,0,0,gTrio); cab.name = 'Cabine branca e azul com interior aparente';
    const cabMesh = (positions, material, parent = cab) => {
      const geo = new T.BufferGeometry();
      geo.setAttribute('position', new T.Float32BufferAttribute(positions.flat(),3));
      geo.setIndex([0,1,2,0,2,3]); geo.computeVertexNormals();
      return K.add(geo,material,0,0,0,{parent,cast:false});
    };
    const cabWhiteDouble = truckPaint.clone(); cabWhiteDouble.side = T.DoubleSide;
    const cabGlass = new T.MeshStandardMaterial({ color:0x9fc4c8, transparent:true, opacity:.35, roughness:.19,
      metalness:.05, side:T.DoubleSide, depthWrite:false, envMapIntensity:.5 });
    const glassSeal = K.mat(0x313d43,{roughness:.74});
    const along = (a,b,r,m,parent=cab,n=8) => K.add(rod(a,b,r,r,n),m,0,0,0,{parent,cast:false});
    const lowerCab = K.group(0,0,0,0,cab); lowerCab.name = 'Carroceria e para-lamas recortados';
    equip(lowerCab,1.43,.132,1.77,truckDark,1.525,.748,0);
    equip(lowerCab,.324,.621,1.722,truckPaint,2.083,1.131,0);
    equip(lowerCab,.074,.612,1.740,truckPaint,.854,1.125,0);
    equip(lowerCab,1.06,.123,1.570,truckDark,1.390,.874,0);
    const wing = new T.Shape();
    wing.moveTo(.784,.747); wing.lineTo(1.018,.747); wing.lineTo(1.018,.519);
    wing.absarc(1.35,.444,.366,2.935,.207,true);
    wing.lineTo(1.71,.746); wing.lineTo(2.232,.746); wing.lineTo(2.263,1.438);
    wing.lineTo(.808,1.438); wing.closePath();
    const wingGeo = new T.ExtrudeGeometry(wing,{depth:.103,bevelThickness:.012,bevelSize:.012,bevelSegments:1,curveSegments:12});
    for (const s of [-1,1]) {
      const doorPaint = K.add(wingGeo,truckPaint,0,0,s*.88-.051,{parent:lowerCab,cast:false});
      doorPaint.name = 'Guarda-lamas recortado em volta da roda';
      equip(lowerCab,1.403,.114,.054,truckBlue,1.519,1.153,s*.946);
      for(const x of [.868,2.124]) equip(lowerCab,.023,.270,.009,cableMetal,x,1.288,s*.978);
      const threshold = [[1.036,.701,s*.991],[1.20,.844,s*.991],[1.48,.845,s*.991],[1.646,.704,s*.991]];
      tube(threshold,.028,truckBlue,{ parent:lowerCab,cast:false,seg:14,rs:6 });
      equip(lowerCab,.343,.046,.142,cableMetal,.937,.654,s*.925);
      const stepPads = Array.from({length:6},(_,i)=>[.80+i*.055,.681,s*.925]);
      K.inst(new T.BoxGeometry(.019,.012,.133),truckDark,stepPads,{parent:lowerCab,cast:false});
      equip(lowerCab,.158,.043,.028,ferragem,1.080,1.357,s*.987);
      equip(lowerCab,.117,.017,.024,utilitySteel,1.077,1.361,s*1.004);
      const panel = [[.850,1.465,s*.932],[2.153,1.465,s*.932],[2.068,2.113,s*.871],[.915,2.113,s*.871]];
      cabMesh(panel,cabGlass).name = 'Vidro lateral com cabine visível';
      for(let i=0;i<4;i++)along(panel[i],panel[(i+1)%4],.035,truckPaint);
      along([1.235,1.467,s*.928],[1.234,2.117,s*.874],.025,glassSeal);
      const mirror = K.group(2.06,1.874,s*1.123,0,cab); mirror.name = 'Retrovisor dobrado com suporte';
      along([-.04,-.174,-s*.189],[.031,-.077,0],.018,ferragem,mirror);
      along([.016,.12,-s*.175],[.031,.062,0],.016,ferragem,mirror);
      bead(ferragem,.215,.240,.054,mirror,0,0,0);
      bead(K.mat(0x8aa3a7,{roughness:.26,metalness:.57}),.183,.206,.008,mirror,0,0,-s*.032);
    }
    const roofCab = K.group(1.502,2.167,0,0,cab); roofCab.name = 'Teto abaulado da cabine';
    K.add(plankGeo(1.276,1.802,.129,.092).rotateX(-Math.PI/2),truckPaint,0,0,0,{parent:roofCab});
    const screenCorners = [[2.161,1.478,-.904],[2.161,1.478,.904],[2.076,2.114,.864],[2.076,2.114,-.864]];
    cabMesh(screenCorners,cabGlass).name = 'Para-brisa inclinado';
    screenCorners.forEach((p,i)=>along(p,screenCorners[(i+1)%4],.043,truckPaint));
    along([2.163,1.484,0],[2.076,2.115,0],.018,glassSeal);
    for(const s of [-1,1]){
      along([2.202,1.511,s*.367],[2.181,1.712,s*.513],.015,truckDark);
      along([2.190,1.647,s*.417],[2.190,1.718,s*.720],.014,ferragem);
    }
    const backCab = [[.839,1.465,-.904],[.917,2.113,-.864],[.917,2.113,.864],[.839,1.465,.904]];
    cabMesh(backCab,cabWhiteDouble);
    const grille = K.group(2.258,1.116,0,Math.PI/2,cab); grille.name = 'Grade frontal, luzes e placa do caminhão';
    bead(truckBlue,1.852,.492,.083,grille,0,.02,-.001);
    bead(truckDark,.985,.345,.069,grille,0,0,.048);
    const vents = Array.from({length:9},(_,i)=>[0,(i-4)*.034,.096]);
    K.inst(new T.BoxGeometry(.876,.012,.021),utilitySteel,vents,{parent:grille,cast:false});
    K.sphere(.044,K.brass,0,.004,.109,{parent:grille,cast:false},10,6);
    for(const s of [-1,1]) {
      bead(cableMetal,.327,.224,.078,grille,s*.663,.002,.045);
      bead(K.mat(0xffe7b5,{roughness:.40,emissive:0xffaf67,emissiveIntensity:.38}),.231,.148,.025,grille,s*.655,.032,.097);
      bead(K.mat(0xd68b33,{roughness:.44,emissive:0xa45626,emissiveIntensity:.29}),.064,.129,.041,grille,s*.796,.017,.093);
      for(let k=0;k<6;k++)equip(grille,.008,.113,.006,creamGlaze,s*.655+(k-2.5)*.032,.03,.111);
    }
    bead(utilitySteel,1.81,.117,.145,grille,0,-.325,.022);
    bead(cableMetal,.281,.056,.120,grille,0,-.390,.008);
    plateCasario('LA-1987',grille,.343,.137,0,-.249,.087,true);
    const cabinSeats = K.group(1.007,.884,0,Math.PI/2,cab); cabinSeats.name = 'Banco, painel e volante do motorista';
    const seatCloth = K.mat(0x434e50,{roughness:.91});
    K.add(plankGeo(1.48,.437,.119,.040).rotateX(-Math.PI/2),seatCloth,0,.220,0,{parent:cabinSeats,cast:false});
    K.add(plankGeo(1.49,.478,.140,.048).rotateX(-.16),seatCloth,0,.472,-.202,{parent:cabinSeats,cast:false});
    for(let i=0;i<11;i++)equip(cabinSeats,.012,.347,.017,cableMetal,(i-5)*.129,.474,-.118);
    bead(truckDark,1.667,.175,.218,cabinSeats,0,.480,1.003);
    bead(cableMetal,.400,.126,.078,cabinSeats,-.419,.554,.882);
    for(const x of [-.51,-.397,-.308]) K.cyl(.034,.035,.013,creamGlaze,x,.558,.837,{parent:cabinSeats,cast:false,rx:Math.PI/2},9);
    along([-.417,.530,.87],[-.419,.703,.55],.026,steel,cabinSeats);
    K.torus(.132,.017,ferragem,-.419,.709,.53,{parent:cabinSeats,cast:false,rx:-.57},7,21);
    for(const s of [-1,1]) along([-.419,.707,.53],[-.419+s*.117,.742,.507],.012,cableMetal,cabinSeats);
    along([.056,.136,.513],[.042,.357,.459],.013,cableMetal,cabinSeats);
    K.sphere(.026,truckDark,.042,.357,.459,{parent:cabinSeats,cast:false},8,6);

    const deck = K.group(0,0,0,0,gTrio); deck.name = 'Palco com carroceria, corrimão e escada';
    const deckDark = K.mat(0x3b403f,{roughness:.89});
    const deckWood = K.mat(0x5e5346,{roughness:.83});
    const stageGreen = K.mat(0x235c49,{roughness:.58,metalness:.14});
    const stageTrim = K.mat(0xd9b347,{roughness:.57});
    const dp = {parent:deck,cast:false};
    K.add(plankGeo(3.09,1.970,.122,.038).rotateX(-Math.PI/2),truckDark,-.698,.806,0,dp);
    const boards = [];
    for(let i=0;i<12;i++)boards.push([-.696,.873,(i-5.5)*.158,0,1,0,0]);
    K.inst(plankGeo(2.967,.151,.038,.013).rotateX(-Math.PI/2),deckWood,boards,dp).name = 'Tábuas individuais da plataforma';
    for(const s of [-1,1]){
      equip(deck,2.98,.159,.074,stageGreen,-.697,.781,s*.967);
      equip(deck,2.89,.031,.087,stageTrim,-.697,.842,s*.980);
      for(const x of [-1.99,-1.36,-.74,-.12,.55]){
        K.cyl(.024,.029,.471,cableMetal,x,1.145,s*.889,dp,8);
        K.cyl(.041,.041,.021,stageTrim,x,.916,s*.889,dp,8);
      }
      tube([[-2.174,1.376,s*.891],[-1.42,1.376,s*.891],[-.71,1.376,s*.891],[.051,1.376,s*.891],[.761,1.376,s*.891]],.023,cableMetal,{ ...dp,seg:12,rs:7 });
    }
    const ladder = K.group(-2.220,0,.536,0,deck); ladder.name = 'Escada traseira da plataforma';
    for(const s of [-1,1])along([-.211,.14,s*.207],[.085,.890,s*.207],.031,utilitySteel,ladder);
    for(let i=0;i<3;i++){
      const y=.227+i*.227,x=-.17+i*.088;
      equip(ladder,.146,.055,.433,truckDark,x,y,0);
      for(let k=0;k<6;k++)equip(ladder,.113,.010,.023,utilitySteel,x,y+.032,(k-2.5)*.068);
    }
    equip(ladder,.153,.082,.541,stageGreen,.037,.764,0);
    for(const s of [-1,1])bead(K.mat(0x9e313c,{roughness:.37,emissive:0x762029,emissiveIntensity:.22}),.103,.107,.044,deck,-2.233,.752,s*.728).rotation.y = -Math.PI / 2;
    const truckInlet = connector('Tomada cenográfica da carroceria',[-.39,.847,-1.054],[0,0,1],deck,cableMetal,.134);
    bead(utilitySteel,.188,.172,.052,truckInlet,0,.040,0).rotation.x = Math.PI / 2;
    K.col(-14.3,-3.45,-9.7,-1.35);

    const cabinets = K.group(0,0,0,0,gTrio); cabinets.name = 'Oito caixas de som com cones móveis';
    const speakerCase = K.mat(0x262929,{roughness:.91});
    const speakerBaffle = K.mat(0x161c20,{roughness:.84});
    const speakerRubber = K.mat(0x1d2021,{roughness:.94});
    const diaphragmM = K.mat(0x3c4445,{roughness:.64,metalness:.11});
    const speakerCap = K.mat(0x565d5d,{roughness:.47,metalness:.21});
    const speakerEdge = K.mat(0x8b8a64,{roughness:.53,metalness:.38});
    const cones = [];
    const speaker = (x,y,z,ry,w,h,depth,r) => {
      const box = K.group(x,y,z,ry,cabinets);
      box.name = 'Caixa com bocal recortado e diafragma';
      const o = {parent:box,cast:false}, rim = .031;
      const rear = -depth/2, front = depth/2;
      for(const s of [-1,1]) {
        equip(box,rim,h,depth,speakerCase,s*(w-rim)/2,0,0);
        equip(box,w-rim*2,rim,depth,speakerCase,0,s*(h-rim)/2,0);
      }
      equip(box,w-rim,h-rim,.040,speakerCase,0,0,rear);
      const shape = contornoVao(new T.Shape(),0,-h/2,w,h,false);
      const hole = new T.Path(); hole.absarc(0,0,r+.016,0,2*Math.PI,false);
      shape.holes.push(hole);
      K.add(new T.ExtrudeGeometry(shape,{depth:.029,bevelEnabled:false,curveSegments:10}),speakerBaffle,0,0,front-.030,o).name = 'Painel com abertura circular';
      const speakerAxis = { ...o,rx:Math.PI/2 };
      K.lathe([[r-.031,-.021],[r-.021,.002],[r-.006,.019],[r+.009,.021],[r+.026,.012],[r+.025,-.012]],
        speakerRubber,0,0,front,speakerAxis,24).name = 'Suspensão do diafragma';
      K.torus(r+.022,.012,speakerEdge,0,0,front+.012,o,7,28);
      const moving = D(K.group(0,0,front,0,box)); moving.name = 'Cone e calota que vibram';
      cones.push({moving,rest:front});
      const membrane = {parent:moving,cast:false,rx:Math.PI/2};
      K.lathe([[r-.018,.002],[r*.78,-.028],[r*.55,-.053],[r*.39,-.064],[r*.23,-.071],[0,-.071]],
        diaphragmM,0,0,0,membrane,26);
      K.add(new T.SphereGeometry(1,16,9).scale(r*.30,r*.30,.052),speakerCap,0,0,-.053,{parent:moving,cast:false});
      for(let i=0;i<8;i++){
        const a=Math.PI*i/4;
        K.cyl(.008,.009,.015,cableMetal,Math.sin(a)*(r+.039),Math.cos(a)*(r+.039),front+.018,speakerAxis,6);
      }
      for(const s of [-1,1]){
        equip(box,.02,.125,.054,ferragem,s*(w/2-.016),.046,front-.080);
        equip(box,.112,.025,.023,utilitySteel,s*(w/2-.059),h/2-.035,front+.005);
      }
      bead(speakerCase,w*.38,.054,.015,box,0,-h/2+.044,front+.012);
      equip(box,w*.23,.014,.016,truckDark,0,-h/2+.044,front+.024);
      return box;
    };
    for(let i=0;i<3;i++)for(let j=0;j<2;j++)
      speaker(-1.848+i*.743,1.262+j*.704,-.430,0,.704,.671,.556,.247);
    for(let j=0;j<2;j++)
      speaker(-1.848,1.262+j*.704,-.830,Math.PI,.663,.672,.230,.231);
    const straps = K.group(0,0,0,0,cabinets); straps.name = 'Cintas e travas das pilhas de caixas';
    for(const x of [-2.115,-.111]){
      equip(straps,.046,1.348,.039,stageTrim,x,1.612,-.554);
      equip(straps,.044,.036,.603,stageTrim,x,2.294,-.418);
      bead(cableMetal,.064,.092,.038,straps,x,1.846,-.121);
    }

    const dj = K.group(.351,0,.463,0,gTrio); dj.name = 'Mesa do DJ com controladora e notebook';
    for(const x of [-.349,.349]){
      along([x,.876,-.161],[x,1.709,-.154],.028,cableMetal,dj);
      along([x,.876,.182],[x,1.709,.177],.028,cableMetal,dj);
      along([x,.997,-.159],[x,1.634,.149],.017,utilitySteel,dj);
    }
    K.add(plankGeo(.857,.455,.061,.027).rotateX(-Math.PI/2),deckDark,0,1.707,0,{parent:dj,cast:false});
    const controller = K.group(-.015,1.774,.054,0,dj); controller.name = 'Controladora com dois discos, faders e botões';
    K.add(plankGeo(.691,.293,.046,.019).rotateX(-Math.PI/2),truckDark,0,0,0,{parent:controller,cast:false});
    const ctl = {parent:controller,cast:false};
    const djLive = K.glow(0x9be3c6,1.05), djScreen = K.glow(0x85bbc2,.83);
    for(const s of [-1,1]){
      K.cyl(.078,.083,.017,utilitySteel,s*.221,.032,-.030,ctl,22);
      K.cyl(.065,.065,.008,speakerRubber,s*.221,.042,-.030,ctl,23);
      K.torus(.048,.005,cableMetal,s*.221,.047,-.030,{...ctl,rx:-Math.PI/2},5,20);
      K.cyl(.015,.015,.006,djLive,s*.221,.048,-.030,ctl,12);
    }
    for(let i=0;i<5;i++){
      const x=(i-2)*.043;
      equip(controller,.012,.006,.102,cabM,x,.027,-.020);
      equip(controller,.024,.015,.027,creamGlaze,x,.040,-.055+(i%3)*.032);
      K.cyl(.013,.016,.021,cableMetal,x,.042,.076,ctl,9);
    }
    const pads = [];
    for(const s of [-1,1])for(let i=0;i<5;i++)pads.push([s*(.146+i*.030),.031,.088]);
    K.inst(new T.BoxGeometry(.021,.014,.026),djLive,pads,ctl).name = 'Pads iluminados';
    const laptop = K.group(-.020,1.753,-.134,0,dj); laptop.name = 'Notebook aberto no suporte';
    K.add(plankGeo(.313,.222,.028,.014).rotateX(-Math.PI/2),cableMetal,0,.031,0,{parent:laptop,cast:false});
    for(let i=0;i<4;i++)equip(laptop,.252,.005,.015,truckDark,0,.049,-.065+i*.025);
    const screen = K.group(0,.049,-.108,0,laptop); screen.rotation.x=-.26;
    bead(truckDark,.310,.225,.019,screen,0,.112,0);
    bead(djScreen,.267,.178,.006,screen,0,.110,.013);
    const meters = [];
    for(let i=0;i<13;i++)meters.push([(i-6)*.016,.071+(.016+(i*7%11)*.004)/2,.019,0,[1,.57+(i*7%11)*.14,1]]);
    K.inst(new T.BoxGeometry(.009,.030,.006),djLive,meters,{parent:screen,cast:false}).name = 'Medidores da tela';
    tube([[-.364,1.734,.007],[-.407,1.603,-.115],[-.418,1.135,-.109],[-.422,.895,-.010]],.013,cabM,{parent:dj,cast:false,seg:18,rs:5});

    const gantry = K.group(0,0,0,0,gTrio); gantry.name = 'Cobertura com treliças, faixas e LED';
    const go = {parent:gantry,cast:false};
    for(const x of [-2.149,.749])for(const z of [-.878,.878]){
      K.cyl(.036,.041,2.312,utilitySteel,x,2.039,z,go,9);
      K.cyl(.065,.065,.037,truckDark,x,.913,z,go,9);
      K.cyl(.062,.062,.036,stageTrim,x,3.040,z,go,9);
      along([x,2.957,z],[x*.89-.13,2.824,z],.020,cableMetal,gantry);
    }
    for(const z of [-.878,.878]){
      along([-2.196,3.107,z],[.801,3.107,z],.024,utilitySteel,gantry);
      along([-2.196,2.989,z],[.801,2.989,z],.018,cableMetal,gantry);
      for(let i=0;i<12;i++){
        const x=-2.185+i*.245;
        along([x, i%2 ? 3.095 : 3.005,z],[x+.246,i%2 ? 3.005 : 3.095,z],.012,utilitySteel,gantry,5);
      }
    }
    for(const x of [-2.080,-1.38,-.67,.03,.720])
      tube([[x,3.112,-.923],[x,3.214,0],[x,3.112,.923]],.028,utilitySteel,{ ...go,seg:12,rs:6 });
    const coverCloth = new T.PlaneGeometry(3.15,1.984,24,12).rotateX(-Math.PI/2);
    const fabricP = coverCloth.attributes.position;
    for(let i=0;i<fabricP.count;i++){
      const x=fabricP.getX(i),z=fabricP.getZ(i);
      fabricP.setY(i,.112*(1-(z/.992)**2)-.012*Math.sin(x*10)**2);
    }
    coverCloth.computeVertexNormals();
    const roofFabric = K.mat(0x28342e,{roughness:.93,side:T.DoubleSide});
    K.add(coverCloth,roofFabric,-.706,3.128,0,{parent:gantry}).name = 'Lona abaulada sobre a treliça';
    const banTex = K.canvasTex(768,132,(gg,w,h)=>{
      gg.fillStyle='#226647';gg.fillRect(0,0,w,h);
      gg.fillStyle='#0e3e36';gg.fillRect(0,0,w,14);gg.fillRect(0,h-14,w,14);
      gg.strokeStyle='#d7a83e';gg.lineWidth=3;gg.strokeRect(8,6,w-16,h-12);
      for(let x=23;x<w-10;x+=32){
        gg.fillStyle=x%3===0 ? '#efd271' : '#ca7582';
        gg.beginPath();gg.arc(x,15,2.7,0,2*Math.PI);gg.fill();
        gg.beginPath();gg.arc(x,h-16,2.7,0,2*Math.PI);gg.fill();
      }
      gg.font='900 68px Impact,"Arial Black",sans-serif';
      gg.textAlign='center';gg.textBaseline='middle';
      gg.lineWidth=8;gg.strokeStyle='#284130';gg.strokeText('SOM NA LADEIRA',w/2,h/2+5);
      gg.fillStyle='#f2cd5a';gg.fillText('SOM NA LADEIRA',w/2,h/2+5);
    });
    const bannerM = K.texMat(banTex,{roughness:.86});
    const bannerBack = K.mat(0x224a3b,{side:T.BackSide,roughness:.91});
    for(const [x,z,width,ry] of [[-.700,1.004,3.05,0],[-.700,-1.004,3.05,Math.PI],[.870,0,1.91,Math.PI/2],[-2.273,0,1.91,-Math.PI/2]]){
      const pennant = K.group(x,2.865,z,ry,gantry); pennant.name = 'Faixa de lona SOM NA LADEIRA';
      const geo=new T.PlaneGeometry(width,.393,20,4), p=geo.attributes.position;
      for(let i=0;i<p.count;i++){
        const u=p.getX(i),v=.5-p.getY(i)/.393;
        p.setY(i,p.getY(i)-v*.021*Math.sin((u/width+.5)*Math.PI));
        p.setZ(i,(.006+v*.017)*Math.sin(u*9+v*2));
      }
      geo.computeVertexNormals();
      K.add(geo,bannerM,0,0,0,{parent:pennant,cast:false});
      K.add(geo,bannerBack,0,0,-.002,{parent:pennant,cast:false});
      for(const x of [-width*.443,0,width*.443]){
        K.torus(.021,.005,K.brass,x,.165,.013,{parent:pennant,cast:false},5,12);
        tube([[x,.168,.027],[x,.211,.038],[x,.242,-.063]],.008,creamGlaze,{parent:pennant,cast:false,seg:7,rs:5});
      }
    }
    const ledMats = [];
    for (const [x,z,width,ry] of [[-.697,.990,3.058,0],[-.697,-.990,3.058,Math.PI],[.846,0,1.979,Math.PI/2],[-2.238,0,1.979,-Math.PI/2]]){
      const bar = K.group(x,3.117,z,ry,gantry); bar.name = 'Calha de LED com diodos separados';
      bead(truckDark,width,.075,.073,bar,0,0,0);
      const mat=K.glow(0xed73a7,1.8); ledMats.push(mat);
      const n=Math.round(width/.081), dots=[];
      for(let k=0;k<n;k++)dots.push([((k+.5)/n-.5)*width,.002,.043]);
      K.inst(new T.BoxGeometry(.064,.034,.021),mat,dots,{parent:bar,cast:false}).name = 'Fileira luminosa de diodos';
    }

    const somLight = K.plight(-11.5,2.6,-.6,0xff3d7f,1.6,9); somLight.name = 'Luz dinâmica do palco do trio';
    const wash = K.pool(-10.8,.2,2.6,0xff4fb0,.35); wash.name = 'Reflexo do trio no pavimento';
    const effect = D(K.group(...joint,0,cableBase)); effect.name = 'Clarão brevemente visível na emenda';
    const flash = K.halo(0,.045,.014,.46,0xbfe4ff,0,effect);
    const flashMat=K.glow(0xb3e5ff,3.8);
    const sparkParts = [];
    for(let j=0;j<5;j++){
      const a=j*2.4,dx=Math.sin(a),dz=Math.cos(a);
      const pts=[[0,.011,0],[dx*.038,.092+j*.010,dz*.055],[dx*.157,.12+j*.027,dz*.097],[dx*.201,.105+j*.041,dz*.148]];
      sparkParts.push([new T.TubeGeometry(new T.CatmullRomCurve3(pts.map(p=>new T.Vector3(...p))),10,.0075,4,false),0xc8edff]);
    }
    K.merge(sparkParts,flashMat,{parent:effect,cast:false}).name='Faíscas estilizadas';
    effect.visible = false;

    const pA = new T.Vector3(...joinedA), pB = new T.Vector3(...looseA);
    function setSoundCable(amount) {
      lead.morphTargetInfluences[0]=amount;
      freePlug.position.copy(pA).lerp(pB,amount);
    }
    let somOn=true, soundRun=0, lastTrioTime=0;
    const setSoundDrive = t => {
      if(!somOn){
        ledMats.forEach(m=>m.color.set(0x39252b));
        djLive.color.set(0x292d2c); djScreen.color.set(0x24282c);
        somLight.intensity=0; wash.visible=false;
        cones.forEach(({moving,rest})=>{moving.position.z=rest;});
        return;
      }
      const hue=(t*.12+.87)%1;
      ledMats.forEach((m,i)=>m.color.setHSL((hue+i*.123)%1,.93,.56).multiplyScalar(2.15));
      djLive.color.setHSL((hue+.42)%1,.65,.55).multiplyScalar(1.24); djScreen.color.set(0x89bfcb);
      somLight.color.setHSL(hue,.81,.60); somLight.intensity=1.6; wash.visible=true;
      cones.forEach(({moving,rest},i)=>{
        const beat=Math.pow(Math.max(0,Math.sin(t*Math.PI*2*2.1-i*.12)),4);
        moving.position.z=rest+beat*.031;
      });
    };
    const setSoundFlash = amount => {
      effect.visible=amount>0;
      flash.material.color.set(0xbfe4ff).multiplyScalar(amount*3.2);
      flashMat.color.set(0xc1efff).multiplyScalar(amount*4.4);
    };
    setSoundDrive(0);
    K.tick((dt,t)=>{lastTrioTime=t;if(somOn)setSoundDrive(t);});
    K.tell('som',live=>{
      const run=++soundRun;
      somOn=false; bridge.visible=false;
      setSoundDrive(lastTrioTime); setSoundCable(live ? 0 : 1); setSoundFlash(live ? 1 : 0);
      if(live)K.anim(1.25,(e,u,t)=>{
        if(run!==soundRun)return;
        setSoundCable(Math.min(1,e*2.4));
        setSoundFlash(u<.87 ? (1-u)**2 * Math.pow(Math.max(0,Math.cos(t*38)),3) : 0);
      });
    },()=>{
      soundRun++; somOn=true; bridge.visible=true;
      setSoundCable(0); setSoundFlash(0); setSoundDrive(lastTrioTime);
    });

    // ------------------------------------------------------------ bateria do bloco
    const bateria = K.group(); bateria.name = 'Bateria de surdos, caixas e repiniques';
    const verde = 0x1f9a6a, rosa = 0xff3d7f, ouro = 0xd9a441;
    const drumRng = K.rng(197802);
    const ironDrum = K.mat(0x4c5150, { roughness: .62, metalness: .62 });
    const rimDrum = K.mat(0xa4aca7, { roughness: .40, metalness: .70 });
    const headDrum = K.mat(0xf2e0c0, { roughness: .78 });
    const snareHead = K.mat(0xe4e8de, { roughness: .72 });
    const rubberDrum = K.mat(0x252929, { roughness: .91 });
    const woodDrum = K.mat(0xd5ac72, { roughness: .73 });
    const newFitting = (name, geometry, material) => ({ name, geometry, material, groups: [] });
    const hoopClips = newFitting('Ganchos que prendem os aros', new T.BoxGeometry(.026, .029, .024), ironDrum);
    const tensionScrews = newFitting('Cabeças dos parafusos de tensão', new T.CylinderGeometry(.010, .010, .017, 6), rimDrum);
    const tensionRods = newFitting('Tirantes externos de afinação', new T.CylinderGeometry(.007, .007, 1, 7), rimDrum);
    const shallowLugs = newFitting('Canecas dos tirantes', new T.BoxGeometry(.021, .052, .032), ironDrum);
    const deepLugs = newFitting('Canecas dos tirantes', new T.BoxGeometry(.021, .084, .032), ironDrum);
    const instrumentLabels = new Map();
    const placeFittings = (type, parent, pieces, moving) => {
      if (moving || window.__noBatch) {
        K.inst(type.geometry, type.material, pieces, { parent, cast: false }).name = type.name;
      } else type.groups.push({ parent, pieces });
    };
    const railDrum = (parent, a, b, r, color, tip = r) =>
      K.add(rod(a, b, r, tip, 7), color, 0, 0, 0, { parent, cast: false });
    const curveHandle = (parent, r, y, a, m) => {
      const rad = r + .022;
      const at = (w, v, lift = 0) => [Math.sin(a + w) * (rad + lift), y + v, Math.cos(a + w) * (rad + lift)];
      tube([at(-.20, 0), at(-.15, -.043, .025), at(0, -.052, .041), at(.15, -.043, .025), at(.20, 0)],
        .009, m, { parent, cast: false, seg: 13, rs: 6 });
    };
    const drum = (kind, x, z, r, h, c1, c2, o = {}) => {
      const item = K.group(x, 0, z, o.ry ?? (R() - .5) * .6, bateria);
      item.name = o.mark ? 'Surdo de marcação da missão' : kind;
      const pi = Math.PI, y0 = o.y0 ?? .55;
      const stand = K.group(0, 0, 0, 0, item); stand.name = 'Suporte com pés de borracha';
      const so = { parent: stand, cast: false };
      const snare = kind === 'Caixa de guerra', repinique = kind === 'Repinique';
      const radialSegments = o.mark ? 34 : snare || repinique ? 20 : 24;
      const radius = snare ? .226 : r * .83;
      if (snare) {
        K.cyl(.018, .023, y0 - .092, ironDrum, 0, y0 * .5, 0, so, 9);
        for (const y of [.17, .415, y0 - .113]) {
          K.cyl(.032, .032, .043, rimDrum, 0, y, 0, so, 10);
          railDrum(stand, [0, y, 0], [.043, y, .029], .008, ironDrum);
        }
        for (let i = 0; i < 3; i++) {
          const a = i * pi * 2 / 3 + .32, A = Math.sin(a), B = Math.cos(a);
          railDrum(stand, [A * .028, .295, B * .028], [A * radius, .055, B * radius], .014, ironDrum);
          railDrum(stand, [A * .033, .493, B * .033], [A * radius * .69, .143, B * radius * .69], .0075, rimDrum);
        }
      } else {
        for (let i = 0; i < 3; i++) {
          const a = i * pi * 2 / 3 + .32, A = Math.sin(a), B = Math.cos(a);
          railDrum(stand, [A * radius, .048, B * radius], [A * r * .66, y0 + .039, B * r * .66], .014, ironDrum);
          railDrum(stand, [A * r * .34, .386, B * r * .34], [A * (r + .008), y0 + .029, B * (r + .008)], .009, rimDrum);
          K.cyl(.023, .029, .055, rimDrum, A * radius * .90, .222, B * radius * .90, so, 9);
        }
      }
      for (let i = 0; i < 3; i++) {
        const a = i * pi * 2 / 3 + .32, A = Math.sin(a), B = Math.cos(a);
        K.cyl(.018, .024, .066, rubberDrum, A * radius, .039, B * radius, so, 9);
        const cr = r - .027;
        railDrum(stand, [A * .012, y0 - .069, B * .012], [A * cr, y0 - .012, B * cr], .013, ironDrum);
        K.cyl(.025, .028, .041, rubberDrum, A * cr, y0 + .002, B * cr, so, 8);
      }
      const instrument = K.group(0, y0 + .021, 0, 0, item); instrument.name = 'Casco e ferragens do instrumento';
      const io = { parent: instrument, cast: false };
      const bodyM = K.mat(c1, { metalness: snare ? .61 : .30, roughness: snare ? .46 : .53 });
      const stripeM = K.mat(c2, { metalness: .13, roughness: .56 });
      const shell = K.lathe([[r - .013, .012], [r, .023], [r + .0018, .043], [r + .0018, h - .044], [r, h - .020],
        [r - .013, h - .009], [r - .020, h - .022], [r - .018, .027], [r - .013, .012]], bodyM, 0, 0, 0, io, radialSegments);
      shell.name = 'Casco oco com bordas de apoio';
      const stripe = K.add(new T.CylinderGeometry(r + .004, r + .004, snare ? h * .22 : h * .35, radialSegments, 1, true),
        stripeM, 0, h * .50, 0, io);
      stripe.name = 'Faixa colorida do casco';
      for (const s of [-1, 1]) {
        const y = s > 0 ? h : 0;
        const rim = K.lathe([[r - .022, -.016], [r + .004, -.016], [r + .019, -.013], [r + .024, -.006],
          [r + .023, .010], [r + .014, .019], [r - .015, .019], [r - .024, .011], [r - .021, .004], [r - .022, -.016]],
        rimDrum, 0, y, 0, io, radialSegments);
        rim.name = s > 0 ? 'Aro superior de afinação' : 'Aro inferior de afinação';
        K.lathe([[r + .009, .0198], [r + .004, .0205], [r - .006, .0198]], ironDrum, 0, y, 0, io, radialSegments);
      }
      const skin = new T.CircleGeometry(r - .014, radialSegments).rotateX(-pi / 2);
      const head = K.add(skin, o.headM || (snare || repinique ? snareHead : headDrum), 0, h + .012, 0, io);
      head.name = 'Pele superior dentro do aro';
      K.add(skin.clone().rotateX(pi), snare ? snareHead : headDrum, 0, -.010, 0, io).name = 'Pele inferior';
      const heads = [], barrels = [], screws = [], count = o.mark ? 10 : snare ? 8 : repinique ? 6 : 8;
      for (let k = 0; k < count; k++) {
        const a = (k + .5) / count * pi * 2, A = Math.sin(a), B = Math.cos(a), d = r + .026;
        for (const y of [.014, h - .014]) {
          heads.push([A * d, y, B * d, a]);
          screws.push([A * d, y + (y < .02 ? -.016 : .016), B * d, a]);
        }
        barrels.push([A * (d + .008), h / 2, B * (d + .008), a]);
      }
      placeFittings(hoopClips, instrument, heads, o.mark);
      placeFittings(tensionScrews, instrument, screws, o.mark);
      placeFittings(tensionRods, instrument, barrels.map(([x, y, z, a]) => [x, y, z, a, [1, h - .037, 1]]), o.mark);
      const lugs = barrels.map(([x, y, z, a]) => [x * .98, y, z * .98, a]);
      placeFittings(snare ? shallowLugs : deepLugs, instrument, lugs, o.mark);
      if (snare) {
        const wires = [];
        for (let i = 0; i < 12; i++) {
          const k = (i - 5.5) * .008;
          const points = Array.from({ length: 13 }, (_, j) =>
            new T.Vector3(k + Math.sin(j * 2.40) * .0016, -.015 - Math.cos(j * 2.40) * .0017, (j / 12 - .5) * r * 1.66));
          wires.push([new T.TubeGeometry(new T.CatmullRomCurve3(points), 12, .0019, 3, false), 0xa7a78e]);
        }
        const snares = K.group(0, 0, 0, 0, instrument); snares.name = 'Esteira de doze fios e automática lateral';
        K.merge(wires, K.vcol({ roughness: .46, metalness: .39 }), { parent: snares, cast: false });
        for (const z of [-r * .83, r * .83]) equip(snares, .104, .010, .025, ironDrum, 0, -.015, z);
        bead(ironDrum, .081, .092, .037, snares, 0, .063, r + .015);
        railDrum(snares, [.026, .041, r + .049], [.047, .116, r + .073], .008, rimDrum);
        K.sphere(.012, rubberDrum, .047, .116, r + .073, { parent: snares, cast: false }, 7, 5);
      } else {
        curveHandle(instrument, r, h * .532, .92, ironDrum);
        curveHandle(instrument, r, h * .532, -2.2, ironDrum);
        if (repinique) {
          const strap = K.group(0, 0, 0, 0, instrument); strap.name = 'Correia dobrada de tecido';
          const geo = new T.PlaneGeometry(.42, .07, 14, 1), p = geo.attributes.position;
          for (let i = 0; i < p.count; i++) {
            const u = p.getX(i) / .42 + .5, v = p.getY(i);
            p.setXYZ(i, Math.sin((u - .5) * 1.53) * (r + .026), h - .044 - Math.sin(u * pi) * .205 + v,
              Math.cos((u - .5) * 1.53) * (r + .037) + Math.sin(u * pi) * .029);
          }
          geo.computeVertexNormals();
          K.add(geo, K.mat(0x624b32, { roughness: .95, side: T.DoubleSide }), 0, 0, 0, { parent: strap, cast: false });
          for (const s of [-1, 1]) K.torus(.018, .004, rimDrum, s * r * .718, h - .045, r * .754, { parent: strap, cast: false }, 6, 12);
        }
      }
      const badgeM = K.mat(o.mark ? 0xf3cb66 : 0xca9e50, { roughness: .50, metalness: .31 });
      const badge = K.group(0, h * .50, r + .021, 0, instrument); badge.name = 'Plaqueta frontal do instrumento';
      const face = bead(badgeM, r * 1.17, snare ? .070 : .102, .033, badge, 0, 0, 0);
      let legend;
      if (o.mark) legend = K.sign('MARCAÇÃO', r * 1.05, .078, 0, 0, .020,
        { parent: badge, color: '#232d28', font: 'Arial Black, sans-serif', size: 69, w: 512, h: 104 });
      else {
        const line = snare ? 'CAIXA' : repinique ? 'REPINIQUE' : 'L. A.';
        if (!instrumentLabels.has(line)) {
          const map = K.signTex(line, { color: '#393027', font: 'Arial Black, sans-serif', size: 72, w: 416, h: 100 });
          instrumentLabels.set(line, new T.MeshStandardMaterial({ map, transparent: true, roughness: .60 }));
        }
        K.add(new T.PlaneGeometry(r * 1.08, snare ? .049 : .065), instrumentLabels.get(line), 0, 0, .021, { parent: badge, cast: false });
      }
      for (const s of [-1, 1]) K.cyl(.008, .008, .009, rimDrum, s * r * .519, 0, .019, { parent: badge, rx: pi / 2, cast: false }, 7);
      if (o.sticks) {
        const sticks = K.group(0, h + .045, .006, 0, instrument); sticks.name = snare ? 'Par de baquetas de madeira' : 'Par de macetas com feltro';
        for (const s of [-1, 1]) {
          const length = Math.min(r * 1.74, .507) / 2, z = .005 + s * .037, y = snare ? .012 : .025;
          railDrum(sticks, [-length, y, z - s * length * .40], [length * .94, y + s * .006, z + s * length * .40], snare ? .0085 : .013, woodDrum, snare ? .0055 : .009);
          const end = snare ? .010 : .040;
          K.add(new T.SphereGeometry(1, 10, 7).scale(end, end * .77, end * .76), snare ? woodDrum : (s < 0 ? headDrum : rubberDrum),
            length * .94, y + s * .006, z + s * length * .40, { parent: sticks, cast: false });
          if (!snare) railDrum(sticks, [-length, y, z - s * length * .40], [-length * .53, y + s * .001, z - s * length * .24], .014, rubberDrum);
        }
      }
      K.colR(x, z, r * .9);
      return { item, instrument, shell, stripe, head, face, legend };
    };
    drum('Surdo', -8.3, -3.2, .30, .55, verde, rosa, { sticks: true });
    drum('Surdo', -7.0, -3.25, .30, .55, rosa, verde, { sticks: true });
    drum('Surdo', -2.2, -3.2, .30, .55, verde, rosa, { sticks: true });
    drum('Surdo', -.9, -3.25, .28, .50, ouro, verde, { sticks: true });
    for (const [x, z] of [[-8, -2], [-6.6, -2.05], [-5.2, -2], [-2.4, -2], [-1, -2.05]])
      drum('Caixa de guerra', x, z, .19, .18, 0xc9ced6, verde, { y0: .75, sticks: true });
    for (const [x, z] of [[-7.4, -.9], [-1.6, -.9]])
      drum('Repinique', x, z, .17, .42, verde, ouro, { y0: .60 });
    const starTex = (bg, fg, ring) => K.canvasTex(512, 512, (g, w, h) => {
      const c = w / 2, q = g.createRadialGradient(c * .87, c * .81, 8, c, c, c);
      q.addColorStop(0, bg); q.addColorStop(.89, bg); q.addColorStop(1, '#b49465');
      g.fillStyle = q; g.fillRect(0, 0, w, h);
      for (let i = 0; i < 2250; i++) {
        g.fillStyle = i % 2 ? 'rgba(94,65,55,.08)' : 'rgba(255,246,219,.20)';
        g.fillRect(drumRng() * w, drumRng() * h, 1 + drumRng() * 4, 1 + drumRng() * 2);
      }
      g.beginPath(); g.arc(c, c, c * .89, 0, Math.PI * 2); g.lineWidth = 18; g.strokeStyle = ring; g.stroke();
      g.beginPath(); g.arc(c, c, c * .817, 0, Math.PI * 2); g.lineWidth = 4; g.strokeStyle = fg; g.stroke();
      g.fillStyle = fg; g.beginPath();
      for (let k = 0; k < 10; k++) {
        const a = -Math.PI / 2 + k * Math.PI / 5, r = k % 2 ? 75 : 173;
        g[k === 0 ? 'moveTo' : 'lineTo'](c + Math.cos(a) * r, c + Math.sin(a) * r);
      }
      g.closePath(); g.fill();
      g.lineWidth = 4; g.strokeStyle = '#f3ead2'; g.stroke();
      g.fillStyle = ring;
      for (const x of [c - 163, c + 163]) {
        g.beginPath(); g.arc(x, c, 10, 0, Math.PI * 2); g.fill();
      }
    });
    const headA = K.texMat(starTex('#f2e5cc', '#197453', '#d12d78'), { roughness: .73 });
    const headB = K.texMat(starTex('#ffd23f', '#c8202a', '#2a4aa8'), { roughness: .66, emissive: 0x6a4a00, emissiveIntensity: .29 });
    const marc = drum('Surdo', -5.6, -3.3, .36, .62, verde, rosa, { headM: headA, ry: 0, sticks: true, mark: true });
    D(marc.item);
    if (!window.__noBatch) {
      bateria.updateWorldMatrix(true, true);
      const inverse = new T.Matrix4().copy(bateria.matrixWorld).invert();
      const base = new T.Matrix4(), matrix = new T.Matrix4(), local = new T.Object3D();
      for (const fitting of [hoopClips, tensionScrews, tensionRods, shallowLugs, deepLugs]) {
        const count = fitting.groups.reduce((n, group) => n + group.pieces.length, 0);
        const mesh = new T.InstancedMesh(fitting.geometry, fitting.material, count);
        mesh.name = fitting.name;
        mesh.receiveShadow = true;
        let i = 0;
        for (const { parent, pieces } of fitting.groups) {
          base.multiplyMatrices(inverse, parent.matrixWorld);
          for (const [x, y, z, yaw, scale] of pieces) {
            local.position.set(x, y, z);
            local.rotation.y = yaw;
            if (scale) local.scale.set(...scale); else local.scale.setScalar(1);
            local.updateMatrix();
            mesh.setMatrixAt(i++, matrix.multiplyMatrices(base, local.matrix));
          }
        }
        bateria.add(mesh);
      }
    }
    const originalDrum = [marc.shell.material, marc.stripe.material, headA, marc.face.material, marc.legend.material.map];
    const replacementDrum = [
      K.mat(0xc8202a, { metalness: .31, roughness: .47 }),
      K.mat(0x2a4aa8, { metalness: .22, roughness: .55 }),
      headB,
      K.mat(0xf7ce50, { roughness: .51, metalness: .27 }),
      K.signTex('ESTRELA', { color: '#393027', font: 'Arial Black, sans-serif', size: 74, w: 512, h: 104 }),
    ];
    const markedRestY = marc.instrument.position.y;
    let drumRun = 0;
    const drumFinish = (parts, rise = 0, twist = 0) => {
      [marc.shell.material, marc.stripe.material, marc.head.material, marc.face.material, marc.legend.material.map] = parts;
      marc.instrument.position.y = markedRestY + rise;
      marc.instrument.rotation.y = twist;
    };
    K.tell('surdo', live => {
      const run = ++drumRun;
      if (!live) { drumFinish(replacementDrum); return; }
      drumFinish(originalDrum);
      K.anim(1.2, (e, u) => {
        if (run !== drumRun) return;
        if (u === 1) { drumFinish(replacementDrum); return; }
        drumFinish(u < .46 ? originalDrum : replacementDrum, Math.sin(u * Math.PI) * .25, e * Math.PI * 2);
      });
    }, () => { drumRun++; drumFinish(originalDrum); });

    const coneOrange = K.mat(0xe75e25, { roughness: .68 });
    const coneStripe = K.mat(0xf7e9d7, { roughness: .46, emissive: 0xd6b99e, emissiveIntensity: .10 });
    for (const [x, z, a] of [[-9, -.4, .16], [-.3, -.4, -.08], [-9, -3.9, .24]]) {
      const cone = K.group(x, 0, z, a, bateria); cone.name = 'Cone de trânsito com faixas refletivas';
      K.add(plankGeo(.32, .32, .041, .035).rotateX(-Math.PI / 2), rubberDrum, 0, .023, 0, { parent: cone, cast: false });
      K.add(plankGeo(.285, .285, .031, .024).rotateX(-Math.PI / 2), coneOrange, 0, .051, 0, { parent: cone, cast: false });
      K.lathe([[.147, .056], [.133, .084], [.101, .156], [.070, .285], [.036, .435], [.030, .450], [.023, .453], [.021, .441], [.024, .432]],
        coneOrange, 0, 0, 0, { parent: cone, cast: false }, 24);
      K.lathe([[.091, .205], [.080, .252]], coneStripe, 0, 0, 0, { parent: cone, cast: false }, 24);
      K.lathe([[.064, .325], [.056, .358]], coneStripe, 0, 0, 0, { parent: cone, cast: false }, 24);
      K.colR(x, z, .16);
    }
    const pet = K.mat(0xb8d9dc, { transparent: true, opacity: .39, roughness: .38, side: T.DoubleSide, depthWrite: false });
    const water = K.mat(0x85bace, { transparent: true, opacity: .43, roughness: .32, depthWrite: false });
    const bottleCap = K.mat(0x246982, { roughness: .62 });
    const bottleLabel = K.texMat(K.canvasTex(192, 64, (g,w,h)=>{
      g.fillStyle='#477b94';g.fillRect(0,0,w,h);g.fillStyle='#d9ebe7';g.fillRect(0,14,w,36);
      g.fillStyle='#336d84';g.font='900 26px Arial, sans-serif';g.textAlign='center';g.fillText('ÁGUA',w/2,42);
    }), { roughness: .68 });
    for (const [x,z,yaw] of [[-8.6,-3.75,.4],[-7.6,-3.8,-.8],[-1.6,-3.7,.3],[-6.2,-.55,-.3]]) {
      const bottle=K.group(x,.025,z,yaw,bateria); bottle.name='Garrafa com tampa e nível de água';
      const bo={parent:bottle,cast:false};
      K.lathe([[0,.015],[.026,.001],[.036,.014],[.034,.029],[.032,.041],[.036,.050],[.033,.063],[.036,.073],[.036,.142],
        [.034,.151],[.035,.167],[.031,.181],[.016,.202],[.015,.219],[.013,.222]],pet,0,0,0,bo,14);
      K.lathe([[0,.015],[.030,.015],[.031,.081],[.031,.114],[0,.114]],water,0,0,0,bo,14);
      K.add(new T.CylinderGeometry(.0365,.0365,.064,16,1,true,-Math.PI*.73,Math.PI*1.46),bottleLabel,0,.112,0,bo);
      K.cyl(.018,.017,.022,bottleCap,0,.222,0,bo,14);
      const ribs=[];
      for(let i=0;i<14;i++){
        const theta=i*Math.PI/7; ribs.push([Math.sin(theta)*.0178,.222,Math.cos(theta)*.0178,theta]);
      }
      K.inst(new T.BoxGeometry(.0032,.017,.0045),bottleCap,ribs,bo);
    }

    // ------------------------------------------------------------ pavilhões do bloco e mastro
    const bannerTex = (bg, shade, fg, l1, l2, l3, ring, tram) => K.canvasTex(576, 768, (g, w, h) => {
      const gradient = g.createLinearGradient(0, 0, w, h);
      gradient.addColorStop(0, shade); gradient.addColorStop(.52, bg); gradient.addColorStop(1, shade);
      g.fillStyle = gradient; g.fillRect(0, 0, w, h);
      for (let y = 1; y < h; y += 4) {
        g.fillStyle = 'rgba(255,247,216,.075)'; g.fillRect(0, y, w, 1);
      }
      for (let x = 1; x < w; x += 4) {
        g.fillStyle = 'rgba(41,22,33,.10)'; g.fillRect(x, 0, 1, h);
      }
      g.strokeStyle = fg; g.lineWidth = 5; g.strokeRect(21, 23, w - 42, h - 46);
      g.lineWidth = 2.2; g.setLineDash([8, 3]); g.strokeRect(39, 40, w - 78, h - 81); g.setLineDash([]);
      g.fillStyle = fg; g.textAlign = 'center';
      const letter = (str, y, font) => {
        g.font = font; g.lineJoin = 'round'; g.lineWidth = 5.2; g.strokeStyle = shade;
        g.strokeText(str, w / 2, y, w - 111);
        g.fillText(str, w / 2, y, w - 111);
      };
      letter(l1, 142, '900 60px Georgia, serif');
      letter(l2, 595, '900 87px Impact, "Arial Black", sans-serif');
      letter(l3, 683, '900 74px Impact, "Arial Black", sans-serif');
      const cy = 341, cx = w / 2;
      g.fillStyle = shade; g.beginPath(); g.arc(cx, cy, 146, 0, 7); g.fill();
      for (const [r, lineW, color] of [[153, 6, ring], [143, 3, fg], [125, 2, fg]]) {
        g.strokeStyle = color; g.lineWidth = lineW; g.beginPath(); g.arc(cx, cy, r, 0, 7); g.stroke();
      }
      g.fillStyle = fg;
      if (tram) {
        rr(g, cx - 101, cy - 54, 202, 103, 19); g.fill();
        g.fillStyle = shade;
        for (let k = 0; k < 5; k++) { rr(g, cx - 86 + k * 35, cy - 35, 28, 38, 6); g.fill(); }
        g.fillStyle = ring;
        rr(g, cx - 95, cy + 15, 190, 10, 4); g.fill();
        g.fillStyle = shade;
        for (const s of [-1, 1]) { g.beginPath(); g.arc(cx + s * 60, cy + 52, 19, 0, 7); g.fill(); }
        g.fillStyle = fg;
        for (const s of [-1, 1]) { g.beginPath(); g.arc(cx + s * 60, cy + 52, 9, 0, 7); g.fill(); }
        g.strokeStyle = fg; g.lineWidth = 7; g.lineCap = 'round'; g.beginPath();
        g.moveTo(cx, cy - 56); g.lineTo(cx + 49, cy - 96); g.lineTo(cx + 91, cy - 96); g.stroke();
        g.lineWidth = 3; g.beginPath(); g.moveTo(cx - 95, cy + 83); g.lineTo(cx + 99, cy + 83); g.stroke();
      } else {
        g.beginPath();
        for (let k = 0; k < 10; k++) {
          const a = -Math.PI / 2 + k * Math.PI / 5, r = k % 2 ? 44 : 101;
          g[k === 0 ? 'moveTo' : 'lineTo'](cx + Math.cos(a) * r, cy + Math.sin(a) * r);
        }
        g.closePath(); g.fill();
        g.strokeStyle = ring; g.lineWidth = 5.5; g.stroke();
      }
      g.fillStyle = ring;
      for (let k = 0; k < 24; k++) {
        const x = 65 + R() * (w - 130), y = 451 + R() * 60;
        g.beginPath(); g.arc(x, y, 2.6, 0, 7); g.fill();
      }
      for (const s of [-1, 1]) {
        const x0 = cx + s * 178;
        g.strokeStyle = fg; g.lineWidth = 3.2; g.beginPath();
        g.moveTo(x0 - s * 14, 449); g.quadraticCurveTo(x0 + s * 48, 351, x0 + s * 15, 235); g.stroke();
        g.fillStyle = fg;
        for (let k = 0; k < 7; k++) {
          const x = x0 + s * (14 + Math.sin(k / 6 * Math.PI) * 30), y = 260 + k * 25;
          g.beginPath(); g.ellipse(x + (k % 2 ? -8 : 8), y, 14, 5, (k % 2 ? -1 : 1) * s * .68, 0, 7); g.fill();
        }
      }
    });
    const banA = bannerTex('#218255', '#12472f', '#ffdb64', 'G.R.B.C.', 'LADEIRA', 'ACIMA', '#ff649a', true);
    const banB = bannerTex('#7d429e', '#462167', '#ffc074', 'BLOCO DOS', 'ESCORREGA', 'MAS NÃO CAI', '#f4e9d8', false);
    const reverseBanner = tex => {
      const back = tex.clone(); back.wrapS = T.RepeatWrapping;
      back.repeat.x = -1; back.offset.x = 1; back.needsUpdate = true;
      return back;
    };
    const banners = [[banA, reverseBanner(banA)], [banB, reverseBanner(banB)]];
    const est = K.group(.9, 0, -2.6); est.name = 'Estandarte do Bloco Ladeira Acima';
    const bronze = K.mat(0x9b703a, { roughness: .49, metalness: .54 });
    const brassPole = K.mat(0xc49351, { roughness: .46, metalness: .56 });
    const estBase = K.group(0, 0, 0, 0, est); estBase.name = 'Pedestal, varão e floreio do estandarte';
    const eo = { parent: estBase, cast: false };
    K.lathe([[0, 0],[.290,0],[.317,.034],[.313,.065],[.278,.102],[.264,.153],[.202,.180],[.110,.216],[.068,.204],[0,.204]],
      ironDrum, 0, 0, 0, eo, 24);
    for (const [r,y] of [[.291,.067],[.213,.167]]) K.torus(r,.011,bronze,0,y,0,{...eo,rx:-Math.PI/2},6,24);
    const anchorScrews=[];
    for(let i=0;i<6;i++){
      const a=i*Math.PI/3;anchorScrews.push([Math.cos(a)*.247,.116,Math.sin(a)*.247]);
    }
    K.inst(new T.CylinderGeometry(.014,.014,.018,6),brassPole,anchorScrews,eo);
    K.lathe([[.045,.185],[.059,.220],[.052,.309],[.036,.373],[.033,1.63],[.029,2.65],[.026,3.594],[.037,3.637]],
      brassPole,0,0,0,eo,18);
    for(const y of [.255,.332,1.55,1.62,2.699,3.602])K.torus(y<.4?.051:y>3?.029:.034,.008,bronze,0,y,0,{...eo,rx:-Math.PI/2},5,16);
    const pin = K.group(0,3.598,0,0,estBase); pin.name = 'Pináculo dourado modelado';
    K.lathe([[.032,0],[.051,.026],[.050,.055],[.032,.093],[.057,.139],[.044,.202],[.019,.243],[.005,.273],[0,.280]],
      brassPole,0,0,0,{parent:pin,cast:false},18);
    for(const s of [-1,1])
      tube([[s*.021,.078,0],[s*.066,.120,0],[s*.082,.171,0],[s*.048,.208,0]],.009,bronze,{parent:pin,cast:false,seg:14,rs:6});

    const arm = D(K.group(0,3.31,0,0,est)); arm.name = 'Travessa e pavilhão móvel';
    const ao = { parent: arm, cast: false };
    railDrum(arm,[-.77,0,.041],[.77,0,.041],.0185,brassPole);
    K.cyl(.050,.048,.075,bronze,0,-.009,0,ao,12);
    for (const s of [-1,1]) {
      K.sphere(.044,brassPole,s*.771,0,.041,ao,12,8);
      K.torus(.025,.006,bronze,s*.729,0,.041,{...ao,ry:Math.PI/2},6,15);
      tube([[s*.712,.007,.032],[s*.49,.183,.023],[s*.186,.301,.010],[0,.326,0]],.010,bronze,{...ao,seg:16,rs:6});
    }
    const bannerOffset = .092, clothW = 1.411;
    const clothPoint = (dest, u, v, t, swirl) => {
      const x = (u - .5) * clothW, taper = 1 - Math.abs(u * 2 - 1), flex = v * v;
      dest.set(x + flex * (.021 * Math.sin(t * 2.5 + 5 * u) + swirl * .042 * Math.sin(u * 6)),
        -.082 - v * 1.783 - Math.pow(v, 4) * (.124 * taper + .014 * Math.sin(t * 2 - 7 * u)),
        bannerOffset + v * (.045 * Math.sin(6.4 * u + v * 4.8 - t * 1.9) + .030 * Math.cos(t * 2.7 - u * 11 + v * 3.1) + .043 * taper * taper * taper)
          + flex * swirl * (.13 + .043 * Math.sin(8 * u - t * 6)));
      return dest;
    };
    for(const x of [-.648,-.325,0,.325,.648]){
      tube([[x,-.099,.092],[x,-.041,.106],[x,.033,.065],[x,.031,.022],[x,-.047,.022],[x,-.095,.087]],
        .012,brassPole,{parent:arm,cast:false,seg:15,rs:7});
    }
    const clothCols = 24, clothRows = 21;
    const fabric = new T.PlaneGeometry(clothW,1.92,clothCols,clothRows);
    fabric.boundingSphere = new T.Sphere(new T.Vector3(0,-1.0,.04),1.26);
    const faceMaterials = [T.FrontSide,T.BackSide].map((side,i) => new T.MeshStandardMaterial({
      map:banners[0][i],roughness:.72,metalness:.057,side,emissive:0xffffff,emissiveMap:banners[0][i],emissiveIntensity:.16,
    }));
    for (const [i,m] of faceMaterials.entries())
      K.add(fabric,m,0,0,0,ao).name = i === 0 ? 'Frente bordada do estandarte' : 'Verso legível do estandarte';
    const trimThread = new T.MeshStandardMaterial({color:0xe9b944,roughness:.54,metalness:.29});
    const embroidery = K.group(0,0,0,0,arm); embroidery.name='Galões, paetês e franjas presos ao tecido';
    const bars=[], addTrim = (u0,v0,u1,v1)=>bars.push([u0,v0,u1,v1]);
    for(let i=0;i<25;i++){
      const v=i/25;
      for(const u of [.020,.980]) addTrim(u,v,u,(i+1)/25);
    }
    for(let i=0;i<40;i++)
      for(const v of [.016,.992]) addTrim(i/40,v,(i+1)/40,v);
    const braid = new T.InstancedMesh(new T.CylinderGeometry(.010,.010,1,5),trimThread,bars.length);
    braid.name='Galão contínuo nas quatro bordas';
    embroidery.add(braid);
    const fringeN=45, fringe = new T.InstancedMesh(new T.CylinderGeometry(.0045,.0075,1,5),trimThread,fringeN);
    fringe.name='Quarenta e cinco fios da franja';
    embroidery.add(fringe);
    const gems = new T.InstancedMesh(new T.IcosahedronGeometry(.010,0).scale(1,1,.44),trimThread,76);
    gems.name='Paetês nas duas faces do medalhão';
    embroidery.add(gems);
    const uAxis = new T.Vector3(0,1,0), a=new T.Vector3(), b=new T.Vector3(), d=new T.Vector3();
    const origin = new T.Vector3(), scale = new T.Vector3(), q = new T.Quaternion(), matrix = new T.Matrix4();
    const identity = new T.Quaternion(), threadScale = new T.Vector3(1,1,1);
    const segment = (mesh,i) => {
      d.subVectors(b,a); const span=d.length();
      q.setFromUnitVectors(uAxis,d.multiplyScalar(1/span));
      scale.set(1,span+.0019,1); origin.copy(a).lerp(b,.5);
      mesh.setMatrixAt(i,matrix.compose(origin,q,scale));
    };
    const fabricNormal = fabric.attributes.normal;
    const fabricAcross = new T.Vector3(), fabricUp = new T.Vector3();
    const stride = clothCols + 1;
    const updateBannerNormals = position => {
      for (let i = 0; i < position.count; i++) {
        const col = i % stride, row = Math.floor(i / stride);
        a.fromBufferAttribute(position, col === clothCols ? i : i + 1);
        b.fromBufferAttribute(position, col === 0 ? i : i - 1);
        fabricAcross.subVectors(a,b);
        a.fromBufferAttribute(position, row === 0 ? i : i - stride);
        b.fromBufferAttribute(position, row === clothRows ? i : i + stride);
        fabricUp.subVectors(a,b);
        d.crossVectors(fabricAcross,fabricUp).normalize();
        fabricNormal.setXYZ(i,d.x,d.y,d.z);
      }
      fabricNormal.needsUpdate = true;
    };
    const weaveBanner = (t, swirl) => {
      const p=fabric.attributes.position, uv=fabric.attributes.uv;
      for(let i=0;i<p.count;i++){
        clothPoint(a,uv.getX(i),1-uv.getY(i),t,swirl);
        p.setXYZ(i,a.x,a.y,a.z);
      }
      p.needsUpdate = true; updateBannerNormals(p);
      bars.forEach(([u0,v0,u1,v1],i)=>{
        clothPoint(a,u0,v0,t,swirl);clothPoint(b,u1,v1,t,swirl);
        segment(braid,i);
      });
      braid.instanceMatrix.needsUpdate=true;
      for(let i=0;i<fringeN;i++){
        const u=(i+.5)/fringeN, phase=t*3.2+i*.53, length=.105+(i%4)*.011+(1-Math.abs(2*u-1))*.032;
        clothPoint(a,u,.995,t,swirl);
        b.copy(a);
        b.x+=.015*Math.sin(phase);
        b.y-=length;
        b.z+=.013*Math.cos(phase)+swirl*.034+.011*Math.sin(phase*.82);
        segment(fringe,i);
      }
      fringe.instanceMatrix.needsUpdate=true;
      for(let i=0;i<38;i++){
        const phi=i/38*Math.PI*2;
        clothPoint(a,.50+Math.cos(phi)*.265,.444+Math.sin(phi)*.198,t,swirl);
        for(const s of [-1,1]){
          b.copy(a);b.z+=s*.013;
          gems.setMatrixAt(i*2+(s+1)/2,matrix.compose(b,identity,threadScale));
        }
      }
      gems.instanceMatrix.needsUpdate=true;
    };
    let flagRun=0, flagState=0, spinPhase=0, flutter=0, flagTime=0;
    const setFlag = state => {
      if(state===flagState) return;
      flagState=state;
      faceMaterials.forEach((m,i)=>{
        m.map=banners[state][i]; m.emissiveMap=m.map; m.needsUpdate=true;
      });
      trimThread.color.setHex(state ? 0xf0a451 : 0xe9b944);
    };
    const poseFlag = () => {
      arm.rotation.y = Math.sin(flagTime*.71)*.154+spinPhase;
      weaveBanner(flagTime,flutter);
    };
    poseFlag();
    K.tick((dt,t)=>{flagTime=t;poseFlag();});
    const settleFlag = state => {
      setFlag(state);spinPhase=0;flutter=0;poseFlag();
    };
    K.tell('estandarte',live=>{
      const run=++flagRun;
      if(!live){settleFlag(1);return;}
      settleFlag(0);
      K.anim(1.4,(e,u)=>{
        if(run!==flagRun)return;
        if(u===1){settleFlag(1);return;}
        spinPhase=e*Math.PI*4;
        flutter=Math.sin(u*Math.PI);
        if(e>=.375)setFlag(1);
      });
    },()=>{flagRun++;settleFlag(0);});
    K.colR(.9,-2.6,.3);

    // ------------------------------------------------------------ barraca de caipirinha e isopores
    {
      const feira = K.group(); feira.name = 'Barracas e mesas da ladeira';
      const feiraRng = K.rng(150682);
      const feiraGreen = K.mat(0x246346, { roughness: .76 });
      const feiraGold = K.mat(0xd7a741, { roughness: .68 });
      const feiraCanvas = K.mat(0xd7ad57, { roughness: .95, side: T.DoubleSide });
      const feiraWood = K.mat(0x784d2a, { roughness: .92 });
      const feiraMetal = K.mat(0x647279, { roughness: .49, metalness: .49 });
      const feiraSteel = K.mat(0x9ca8a5, { roughness: .47, metalness: .62 });
      const stemGreen = K.mat(0x4f663a, { roughness: .90 });
      const clothIce = K.mat(0xa0c4d0, { roughness: .33, transparent: true, opacity: .66, depthWrite: false });
      const tableGlass = K.mat(0xc3ddd0, { roughness: .18, transparent: true, opacity: .42, depthWrite: false, side: T.DoubleSide });
      const roundedTable = (parent, m, w, d, thickness, edge, x, y, z) =>
        K.add(plankGeo(w,d,thickness,edge).rotateX(-Math.PI/2), m, x,y,z, { parent, cast:false });
      const marketRod = (parent,a,b,r,m,end=r) => K.add(rod(a,b,r,end,7),m,0,0,0,{parent,cast:false});
      const objectShell = (profile,n=16) => new T.LatheGeometry(profile.map(([r,y])=>new T.Vector2(r,y)),n);
      const iceGeo = plankGeo(.93,.86,.80,.12);
      const glassBody = objectShell([[0,0],[.029,0],[.032,.008],[.037,.095],[.040,.103],[.040,.108],[.036,.108],[.034,.101],[.029,.012],[0,.012]],14);
      const drinkBody = objectShell([[0,.013],[.027,.013],[.035,.076],[.034,.080],[0,.080]],14);
      const citrusDrink = K.mat(0x92a95d, { roughness:.39, transparent:true, opacity:.67, depthWrite:false });
      const amberDrink = K.mat(0xd38738, { roughness:.29, transparent:true, opacity:.76, depthWrite:false });
      const pulp = K.mat(0xd8d997, { roughness:.81 });
      const limePeel = K.mat(0x5a8e33, { roughness:.66 });
      const limeDark = K.mat(0x498334, { roughness:.73 });
      const limePart = new T.SphereGeometry(1,10,7).scale(1.12,.90,.93);
      const limeSlice = (parent,x,y,z,angle,flat=false) => {
        const g=K.group(x,y,z,angle,parent); g.name='Fatia de limão com gomos';
        if(flat)g.rotation.x=-Math.PI/2;
        const o={parent:g,cast:false,rx:Math.PI/2};
        K.cyl(.039,.040,.012,limePeel,0,0,0,o,14);
        K.cyl(.034,.034,.009,pulp,0,0,.004,o,14);
        const details=[];
        for(let k=0;k<7;k++){
          const a=k*Math.PI*2/7;
          details.push([rod([0,0,.009],[Math.sin(a)*.031,Math.cos(a)*.031,.009],.0011,.0010,4),0xece8b3]);
        }
        K.merge(details,K.vcol({roughness:.8}),{parent:g,cast:false});
        return g;
      };
      const marketCup=(parent,x,y,z,lemon=false)=>{
        const cup=K.group(x,y,z,0,parent); cup.name=lemon?'Copo com limão, gelo e líquido':'Copo com cerveja e espuma';
        const o={parent:cup,cast:false};
        K.add(glassBody,tableGlass,0,0,0,o);
        K.add(drinkBody,lemon?citrusDrink:amberDrink,0,0,0,o);
        if(lemon){
          K.add(iceGeo,clothIce,-.009,.080,.010,{...o,s:.029,rx:.35,ry:.38,rz:.41});
          K.add(iceGeo,clothIce,.012,.081,-.013,{...o,s:.024,rx:-.41,ry:-.36});
          limeSlice(cup,.030,.098,.001,-.21);
        } else {
          K.cyl(.035,.034,.012,K.mat(0xe9d7ad,{roughness:.74}),0,.081,0,o,12);
        }
        return cup;
      };
      const makeLabel=(head,sub,bg,fg)=>K.texMat(K.canvasTex(192,80,(ctx,w,h)=>{
        ctx.fillStyle=bg;ctx.fillRect(0,0,w,h);
        ctx.strokeStyle=fg;ctx.lineWidth=2;ctx.strokeRect(5,5,w-10,h-10);
        ctx.font='900 23px Georgia, serif';ctx.textAlign='center';ctx.fillStyle=fg;ctx.fillText(head,w/2,35,w-16);
        ctx.font='700 15px sans-serif';ctx.fillText(sub,w/2,61,w-16);
      }),{roughness:.73});
      const labelsFeira=[
        makeLabel('CACHAÇA','DE ALAMBIQUE','#ede1b9','#5f4228'),
        makeLabel('MARACUJÁ','DA BARRACA','#f3d278','#6a4a26'),
        makeLabel('CERVEJA','600 mL','#ebd7ad','#944242'),
      ];
      const bottleProfile=objectShell([[0,0],[.032,0],[.038,.017],[.038,.159],[.035,.176],[.021,.201],[.013,.220],[.013,.256],[.017,.259],[.017,.265],[.011,.265],[0,.262]],14);
      const bottleTag=new T.CylinderGeometry(.0388,.0388,.068,10,1,true,-1.17,2.34);
      const beerGlass=K.mat(0x674626,{roughness:.31,metalness:.16});
      const amberGlass=K.mat(0xb78b49,{roughness:.32,metalness:.06});
      const bottledGreen=K.mat(0x5a7954,{roughness:.34,metalness:.06});
      const bottledClear=K.mat(0xb6b994,{roughness:.32,metalness:.07});
      const capTin=K.mat(0xa6a9a0,{roughness:.43,metalness:.58});
      const marketBottle=(parent,x,y,z,h,yaw,variant)=>{
        const bottle=K.group(x,y,z,yaw,parent);
        bottle.name=variant===2?'Garrafa âmbar de cerveja':'Garrafa com rótulo e tampa';
        bottle.scale.set(1,h/.279,1);
        const o={parent:bottle,cast:false};
        K.add(bottleProfile,[bottledClear,amberGlass,beerGlass,bottledGreen][variant],0,0,0,o);
        K.add(bottleTag,labelsFeira[variant===3?0:variant],0,.097,0,o);
        K.cyl(.016,.017,.020,variant===2?feiraGold:capTin,0,.268,0,o,10);
        K.torus(.0159,.0024,capTin,0,.276,0,{...o,rx:-Math.PI/2},4,10);
        return bottle;
      };

      const bx=4.7,bz=-5.6;
      const barraca=K.group(bx,0,bz,0,feira); barraca.name='Barraca de caipirinha com toldo listrado';
      const trestle=K.group(0,0,0,0,barraca); trestle.name='Estrutura de madeira e balcão';
      const shelf=K.group(0,0,0,0,barraca); shelf.name='Prateleiras com garrafas e frutas penduradas';
      for(const x of [-1.75,1.75])for(const z of [-.75,.90]){
        const h=z>0?2.21:2.65;
        equip(trestle,.089,h,.091,feiraWood,x,h/2,z);
        equip(trestle,.131,.081,.134,feiraMetal,x,.065,z);
        equip(trestle,.116,.096,.118,feiraMetal,x,h-.093,z);
        for(const y of [.193,h-.09])K.cyl(.014,.014,.019,feiraSteel,x,y,z+.055,{parent:trestle,cast:false,rx:Math.PI/2},6);
        marketRod(trestle,[x,.735,z],[x*.74,.967,z],.026,feiraWood);
      }
      for(const z of [-.75,.90])equip(trestle,3.57,.081,.077,feiraWood,0,z>0?2.178:2.608,z);
      for(const x of [-1.72,1.72])marketRod(trestle,[x,2.619,-.79],[x,2.194,1.13],.038,feiraWood);
      for(const x of [-1.51,1.51])for(const z of [.36,.82])equip(trestle,.068,1,.061,feiraWood,x,.53,z);
      for(let i=0;i<18;i++){
        const x=(i-8.5)*.181;
        bead(i%3===0?feiraWood:woodDark,.167,.879,.037,trestle,x,.53,.864);
      }
      roundedTable(trestle,creamGlaze,3.62,.702,.057,.031,0,1.029,.60);
      roundedTable(trestle,feiraGreen,3.52,.646,.029,.023,0,.996,.60);
      for(const y of [1.50,1.95]){
        roundedTable(shelf,feiraWood,3.37,.492,.043,.016,0,y,-.55);
        equip(shelf,3.35,.027,.034,feiraGreen,0,y+.036,-.767);
        for(const x of [-1.40,-.47,.47,1.40])
          marketRod(shelf,[x,y-.164,-.746],[x,y-.036,-.332],.018,feiraWood);
      }
      const frontTex=K.canvasTex(768,218,(ctx,w,h)=>{
        ctx.fillStyle='#20563c';ctx.fillRect(0,0,w,h);
        ctx.strokeStyle='#e2b649';ctx.lineWidth=4;ctx.strokeRect(10,12,w-20,h-24);
        ctx.fillStyle='#d2ab44';ctx.fillRect(16,165,w-32,37);
        for(let i=0;i<18;i++){
          const x=18+i*42;ctx.fillStyle=i%2?'#2e7652':'#f3df9d';
          ctx.beginPath();ctx.moveTo(x,200);ctx.lineTo(x+21,174);ctx.lineTo(x+42,200);ctx.fill();
        }
        ctx.font='900 90px Impact, "Arial Black", sans-serif';ctx.textAlign='center';ctx.fillStyle='#fcdd78';
        ctx.fillText('CAIPIRINHA',w/2,130,w-204);
        for(const x of [89,w-89]){
          ctx.fillStyle='#a6c65a';ctx.beginPath();ctx.arc(x,96,42,0,7);ctx.fill();
          ctx.strokeStyle='#e5ecc3';ctx.lineWidth=4;ctx.beginPath();ctx.arc(x,96,34,0,7);ctx.stroke();
          for(let k=0;k<7;k++){
            const a=k*2*Math.PI/7;ctx.beginPath();ctx.moveTo(x,96);ctx.lineTo(x+Math.cos(a)*34,96+Math.sin(a)*34);ctx.stroke();
          }
        }
      });
      const apronFeira=K.group(0,.535,.910,0,trestle); apronFeira.name='Pano do balcão CAIPIRINHA';
      const frontGeo=new T.PlaneGeometry(3.39,.881,38,9), frontPts=frontGeo.attributes.position;
      for(let i=0;i<frontPts.count;i++){
        const x=frontPts.getX(i),y=frontPts.getY(i),v=.5-y/.881;
        frontPts.setXYZ(i,x,y-v*.044*Math.sin((x+1.695)/3.39*Math.PI),.025+.010*Math.sin(x*17)+.013*v*Math.sin(x*12+1.4));
      }
      frontGeo.computeVertexNormals();
      K.add(frontGeo,K.texMat(frontTex,{side:T.DoubleSide,roughness:.89}),0,0,0,{parent:apronFeira,cast:false});
      for(const y of [-.442,.443])marketRod(apronFeira,[-1.694,y,.025],[1.694,y,.025],.008,feiraGold);

      const canopy=K.group(0,0,0,0,barraca); canopy.name='Toldo com costuras, franjas e lâmpadas';
      const awn=K.canvasTex(512,256,(g,w,h)=>{
        for(let k=0;k<10;k++){g.fillStyle=k%2?'#f6f3ec':'#2c9a4b';g.fillRect(k*w/10,0,w/10,h);}
        K.grain(g,w,h,10);
      });
      const sail=(x,u)=>[x,2.661-u*.477-Math.sin(u*Math.PI)*(.094+.011*Math.sin(x*10)**2),-.855+u*2.012];
      const cover=new T.PlaneGeometry(3.92,2.012,40,12), cp=cover.attributes.position,cuv=cover.attributes.uv;
      for(let i=0;i<cp.count;i++)cp.setXYZ(i,...sail(cp.getX(i),1-cuv.getY(i)));
      cover.computeVertexNormals();
      K.add(cover,K.texMat(awn,{side:T.DoubleSide,roughness:.91}),0,0,0,{parent:canopy});
      for(let i=0;i<=10;i++){
        const x=(i-5)*.392;
        tube(Array.from({length:10},(_,k)=>sail(x,k/9)),.0058,creamGlaze,{parent:canopy,seg:15,rs:4,cast:false});
      }
      const fringe=[];
      for(let i=0;i<20;i++){
        const x=-1.86+i*.196, g=new T.PlaneGeometry(.174,.177,2,3),p=g.attributes.position;
        for(let j=0;j<p.count;j++){
          const v=.5-p.getY(j)/.177;
          p.setXYZ(j,x+p.getX(j)*(1-.30*v),2.173-v*.146-.028*v*Math.cos(Math.PI*p.getX(j)/.174),1.163+v*.037*Math.sin(i*1.22));
        }
        g.computeVertexNormals();
        fringe.push([g,i%2?0xe2b33e:0xf8e1a5]);
      }
      K.merge(fringe,K.vcol({roughness:.89,side:T.DoubleSide}),{parent:canopy,cast:false}).name='Franja costurada de vinte peças';
      tube([[-1.91,2.158,1.185],[-.96,2.065,1.185],[0,2.046,1.185],[.96,2.087,1.185],[1.91,2.157,1.185]],.009,woodDark,{parent:canopy,seg:24,rs:5,cast:false});
      const bulbs=[];
      for(let i=1;i<12;i++){const u=i/12;bulbs.push([-1.90+3.8*u,2.158-Math.sin(u*Math.PI)*.108,1.186]);}
      K.inst(new T.CylinderGeometry(.027,.025,.030,7),feiraMetal,bulbs,{parent:canopy,cast:false});
      K.inst(new T.SphereGeometry(.044,9,6).scale(.76,1,.76),K.glow(0xffdb99,2.45),bulbs.map(([x,y,z])=>[x,y-.050,z]),{parent:canopy,cast:false});
      const produce=K.group(0,0,0,0,barraca); produce.name='Limões, copos e utensílios da caipirinha';
      const basket=K.group(-1.15,1.058,.55,0,produce); basket.name='Cesto trançado de limões';
      const basketM=K.mat(0xac8044,{roughness:.95});
      K.lathe([[0,.012],[.133,.012],[.152,.018],[.181,.056],[.215,.093],[.217,.108],[.200,.112],[.197,.095],[.150,.033],[0,.033]],basketM,0,0,0,{parent:basket,cast:false},20);
      K.torus(.213,.014,feiraWood,0,.101,0,{parent:basket,cast:false,rx:-Math.PI/2},6,24);
      const weaves=[];
      for(let i=0;i<6;i++){
        const y=.036+i*.011,val=.159+i*.009;
        weaves.push([new T.TorusGeometry(val,.0048,4,21).rotateX(-Math.PI/2).translate(0,y,0),i%2?0xb6814a:0xcb9854]);
      }
      for(let i=0;i<28;i++){
        const t=i*2*Math.PI/28;
        weaves.push([rod([Math.cos(t)*.148,.028,Math.sin(t)*.148],[Math.cos(t+.084)*.208,.094,Math.sin(t+.084)*.208],.0043,.0040,4),0x895c35]);
      }
      K.merge(weaves,K.vcol({roughness:.96}),{parent:basket,cast:false});
      const limes=[];
      for(let k=0;k<40;k++){
        const a=R()*2*Math.PI,r=R()*.168,layer=R(),scale=.035+R()*.011;
        limes.push([Math.cos(a)*r,.074+layer*.093,Math.sin(a)*r*.83,a,scale,.22,.17]);
      }
      for(const [i,m] of [limePeel,limeDark].entries())
        K.inst(limePart,m,limes.filter((_,j)=>j%2===i),{parent:basket,cast:false}).name='Limões modelados individualmente';
      for(let k=0;k<10;k++)marketCup(produce,-.55+(k%5)*.138,1.059,.50+Math.floor(k/5)*.162,true);
      for(let i=0;i<5;i++)marketBottle(produce,.40+i*.100,1.058,.446,.22+R()*.12,(i-2)*.083,[0,1,0,3,1][i]);
      const sugar=K.group(1.105,1.059,.455,0,produce); sugar.name='Pote de açúcar com tampa e colher';
      const sugarTin=K.mat(0xd9d7c5,{roughness:.67});
      K.lathe([[0,0],[.064,0],[.072,.008],[.072,.156],[.065,.170],[0,.170]],sugarTin,0,0,0,{parent:sugar,cast:false},16);
      K.cyl(.073,.074,.025,feiraGreen,0,.171,0,{parent:sugar,cast:false},16);
      K.sphere(.015,feiraGold,0,.195,0,{parent:sugar,cast:false},8,5);
      K.sign('AÇÚCAR',.136,.051,0,.097,.074,{parent:sugar,bg:'#f5f0de',color:'#835230',size:68,w:256,h:88});
      const mortar=K.group(1.00,1.060,.744,0,produce); mortar.name='Pilão de madeira com macerador';
      K.lathe([[0,0],[.049,0],[.052,.013],[.055,.059],[.069,.090],[.065,.100],[.054,.101],[.051,.080],[.041,.031],[0,.025]],
        feiraWood,0,0,0,{parent:mortar,cast:false},16);
      marketRod(mortar,[-.027,.049,0],[.049,.216,-.020],.019,feiraWood,.016);
      K.add(new T.SphereGeometry(.018,9,6),feiraWood,.049,.216,-.020,{parent:mortar,cast:false});
      const iceTray=K.group(1.48,1.058,.639,0,produce); iceTray.name='Bandeja vazada com gelo e pegador';
      const trayBlue=K.mat(0x3b718f,{roughness:.60});
      equip(iceTray,.393,.017,.285,trayBlue,0,.017,0);
      for(const x of [-.185,.185])equip(iceTray,.020,.092,.281,trayBlue,x,.061,0);
      for(const z of [-.133,.133])equip(iceTray,.376,.092,.020,trayBlue,0,.061,z);
      const iceParts=[];
      for(let i=0;i<14;i++)iceParts.push([-.155+R()*.31,.079,-.101+R()*.201,R()*3,.043,.23,.37]);
      K.inst(iceGeo,clothIce,iceParts,{parent:iceTray,cast:false});
      for(const s of [-1,1])marketRod(iceTray,[-.10,.091,s*.025],[.14,.141,s*.049],.008,feiraSteel);
      for(const [y,count,start,spacing] of [[1.523,28,-1.55,.11],[1.973,20,-1.55,.155]]){
        for(let i=0;i<count;i++)marketBottle(shelf,start+i*spacing,y,-.546,.22+R()*.12,(i%5-2)*.11,y>1.8?i%2:i%4);
      }
      const fruits=K.group(0,0,0,0,barraca); fruits.name='Seis amarras com frutas penduradas';
      const bananaMat=K.mat(0xd4aa43,{roughness:.73}), orangeMat=K.mat(0xc67e3a,{roughness:.74});
      for(let i=0;i<6;i++){
        const x=-1.50+i*.60;
        const hanger=K.group(x,1.856,.59,0,fruits);
        tube([[0,.020,0],[-.011,.163,.014],[.023,.431,-.031],[.008,.463,-.054]],.0064,creamGlaze,{parent:hanger,cast:false,seg:13,rs:4});
        if(i%2){
          for(let j=0;j<5;j++){
            const a=j*Math.PI*2/5,u=Math.cos(a),v=Math.sin(a);
            tube([[u*.019,-.014,v*.018],[u*.052,-.090,v*.049],[u*.068,-.171,v*.066],[u*.112,-.194,v*.104]],
              .020,bananaMat,{parent:hanger,cast:false,seg:10,rs:6});
            K.sphere(.012,feiraWood,u*.112,-.194,v*.104,{parent:hanger,cast:false},7,4);
          }
        }else{
          K.add(limePart,orangeMat,0,-.068,0,{parent:hanger,cast:false,s:.072});
          marketRod(hanger,[0,.007,0],[.014,-.031,.006],.008,stemGreen);
        }
      }

      const menuTex=K.canvasTex(320,432,(g,w,h)=>{
        g.fillStyle='#24372e';g.fillRect(0,0,w,h);
        g.strokeStyle='#b9c8a4';g.lineWidth=2;g.strokeRect(10,10,w-20,h-20);
        g.fillStyle='#eadfc3';g.textAlign='center';g.font='900 36px Georgia, serif';g.fillText('HOJE TEM',w/2,59);
        g.strokeStyle='#b7be92';g.beginPath();g.moveTo(32,84);g.lineTo(w-32,84);g.stroke();
        g.font='700 27px sans-serif';
        [['Caipirinha','15'],['Caipiroska','18'],['Maracujá','15'],['Sacolé','5'],['Água','4']].forEach(([name,value],i)=>{
          g.fillStyle=['#fae28c','#b9ddbf','#efb36c','#e1a4a1','#eadfc7'][i];
          g.textAlign='left';g.fillText(name,27,132+i*53);
          g.textAlign='right';g.fillText('R$'+value,w-25,132+i*53);
        });
      });
      const menu=K.group(2.4,0,-4.4,.3,feira); menu.name='Cavalete com cardápio de giz';
      for(const s of [-1,1]){
        const face=K.group(0,.407,s*.103,s===1?0:Math.PI,menu); face.rotation.x=-.236;
        bead(feiraWood,.513,.737,.042,face,0,0,0);
        K.add(new T.PlaneGeometry(.457,.676),K.texMat(menuTex,{roughness:.94}),0,0,.027,{parent:face,cast:false});
        for(const x of [-.223,.223])equip(face,.042,.816,.056,feiraWood,x,-.061,.007);
      }
      for(const x of [-.214,.214]){
        K.cyl(.021,.021,.092,feiraMetal,x,.752,0,{parent:menu,cast:false,rz:Math.PI/2},8);
        marketRod(menu,[x,.205,-.151],[x,.214,.157],.011,feiraMetal);
      }
      K.colR(2.4,-4.4,.25);
      const signFace=(warning)=>K.canvasTex(528,296,(g,w,h)=>{
        const fg=warning?'#fff0d1':'#f9dc72',bg=warning?'#bd2631':'#2c8a4b';
        g.fillStyle=bg;g.fillRect(0,0,w,h);
        g.strokeStyle=warning?'#ffe389':'#fbefd2';g.lineWidth=9;g.strokeRect(17,17,w-34,h-34);
        g.strokeStyle=fg;g.lineWidth=2;g.strokeRect(32,32,w-64,h-64);
        g.fillStyle=fg;g.textAlign='center';g.font='900 83px Impact, "Arial Black", sans-serif';
        g.fillText(warning?'ACABOU':'CAIPIRINHA',w/2,127,w-86);
        g.font='900 82px Impact, "Arial Black", sans-serif';g.fillStyle='#fff1d9';
        g.fillText(warning?'O LIMÃO!':'R$ 15',w/2,235,w-90);
      });
      const signRig=K.group(bx+2.05,0,bz+.15,0,feira); signRig.name='Poste e suporte da placa de caipirinha';
      equip(signRig,.073,2.93,.070,feiraWood,0,1.465,0);
      equip(signRig,.095,.102,.099,feiraMetal,0,.060,0);
      marketRod(signRig,[0,2.899,.002],[.36,2.899,.45],.035,feiraWood);
      marketRod(signRig,[0,2.516,.047],[.324,2.873,.410],.026,feiraWood);
      const pivotX=.36,pivotZ=.45;
      marketRod(signRig,[pivotX,2.897,pivotZ],[pivotX,2.699,pivotZ],.013,feiraMetal);
      K.torus(.032,.009,feiraSteel,pivotX,2.755,pivotZ,{parent:signRig,cast:false},6,13);
      K.cyl(.026,.029,.058,feiraGold,pivotX,2.694,pivotZ,{parent:signRig,cast:false},10);
      const plaq=D(K.group(pivotX,2.669,pivotZ,0,signRig)); plaq.name='Placa giratória com duas faces';
      const board=K.group(0,-.309,0,0,plaq);board.name='Placa CAIPIRINHA e ACABOU O LIMÃO';
      const panelWidth=.872,panelHeight=.474;
      bead(woodDark,panelWidth,panelHeight,.061,board,0,0,0);
      for(const s of [-1,1]){
        const side=K.group(0,0,s*.039,s>0?0:Math.PI,board);
        side.name=s>0?'Face com preço da caipirinha':'Face vermelha ACABOU O LIMÃO';
        const tex=signFace(s<0);
        K.add(new T.PlaneGeometry(panelWidth-.052,panelHeight-.051),
          K.texMat(tex,{roughness:.71,emissive:0xffffff,emissiveMap:tex,emissiveIntensity:s<0?.17:.08}),
          0,0,0,{parent:side,cast:false});
        for(const x of [-.393,.393])for(const y of [-.188,.188])
          K.cyl(.010,.010,.014,feiraGold,x,y,.003,{parent:side,cast:false,rx:Math.PI/2},6);
      }
      for(const x of [-.292,.292]){
        tube([[0,.016,0],[x*.55,-.030,0],[x,-.080,0],[x,-.109,0]],.008,feiraMetal,{parent:plaq,cast:false,seg:12,rs:6});
        K.torus(.021,.006,feiraGold,x,-.103,0,{parent:plaq,cast:false},5,12);
      }
      const signNeutral=()=>{plaq.rotation.y=0;plaq.rotation.z=0;};
      let signRun=0;
      K.tell('placa',live=>{
        const run=++signRun;
        if(!live){plaq.rotation.y=Math.PI;plaq.rotation.z=0;return;}
        signNeutral();
        K.anim(1.6,(e,u)=>{
          if(run!==signRun)return;
          if(u===1){plaq.rotation.set(0,Math.PI,0);return;}
          plaq.rotation.y=e*Math.PI+Math.sin(u*Math.PI*3)*.20*(1-u);
          plaq.rotation.z=Math.sin(u*Math.PI*2)*.099*(1-u);
        });
      },()=>{signRun++;signNeutral();});
      K.colR(bx+2.05,bz+.15,.12);
      K.col(bx-1.85,-6.4,bx+1.85,bz+.92);
      K.pool(bx,bz+1.4,1.8,0xffd9a0,.30);
      [-1.2,-.4,.4,1.2].forEach(dx=>K.slot(bx+dx,bz+1.45,bx+dx,bz,'bar'));

      const cold=K.group(0,0,0,0,feira); cold.name='Isopores abertos e engradados';
      const coldWhite=K.mat(0xdedbd1,{roughness:.93}), coldInset=K.mat(0xb6babc,{roughness:.86});
      const canShape=objectShell([[0,-.056],[.026,-.056],[.033,-.050],[.033,.041],[.030,.051],[.024,.055],[0,.055]],12);
      const chiller=(x,z,color)=>{
        const ch=K.group(x,0,z,(R()-.5)*.3,cold); ch.name='Isopor de cerveja com tampa articulada';
        const capColor=K.mat(color,{roughness:.69});
        roundedTable(ch,coldWhite,.746,.476,.055,.036,0,.037,0);
        for(const x of [-.351,.351])bead(coldWhite,.048,.418,.477,ch,x,.255,0);
        for(const z of [-.216,.216])bead(coldWhite,.710,.42,.050,ch,0,.255,z);
        roundedTable(ch,coldInset,.676,.398,.027,.019,0,.300,0);
        for(const z of [-.233,.233]){
          equip(ch,.755,.057,.035,coldWhite,0,.460,z);
          equip(ch,.725,.040,.031,coldInset,0,.113,z);
        }
        for(const x of [-.361,.361]){
          equip(ch,.036,.056,.445,coldWhite,x,.460,0);
          for(const z of [-.147,0,.147])equip(ch,.018,.271,.031,coldInset,x*1.05,.275,z);
          tube([[x*1.02,.341,-.087],[x*1.15,.367,-.058],[x*1.15,.367,.058],[x*1.02,.341,.087]],.012,feiraMetal,
            {parent:ch,cast:false,seg:8,rs:5});
        }
        const lid=K.group(0,.468,-.230,0,ch); lid.name='Tampa com dobradiças';
        lid.rotation.x=-1.15;
        roundedTable(lid,capColor,.761,.474,.062,.035,0,.015,.224);
        roundedTable(lid,coldInset,.683,.398,.017,.030,0,-.012,.224);
        for(const x of [-.245,.245]){
          K.cyl(.021,.023,.119,feiraMetal,x,.470,-.236,{parent:ch,cast:false,rz:Math.PI/2},8);
          equip(lid,.108,.029,.074,feiraMetal,x,.019,.012);
        }
        const cans=[];
        for(let i=0;i<12;i++){
          const X=-.276+i%6*.109,Z=-.083+Math.floor(i/6)*.150;
          cans.push([X,.369,Z,0]);
        }
        for(const [i,mat] of [K.metal(0xac3e44,.35),K.metal(0xc5a24b,.40)].entries())
          K.inst(canShape,mat,cans.slice(i*6,i*6+6),{parent:ch,cast:false}).name='Latas com ombro e fundo recuado';
        K.inst(new T.CylinderGeometry(.027,.027,.008,12),capTin,cans.map(([x,y,z])=>[x,y+.055,z]),{parent:ch,cast:false});
        K.inst(new T.TorusGeometry(.010,.0023,5,9).rotateX(-Math.PI/2),feiraMetal,cans.map(([x,y,z])=>[x,y+.061,z]),{parent:ch,cast:false});
        const shards=[];
        for(let i=0;i<18;i++){
          const bx=(R()-.5)*.66,bz=(R()-.5)*.39,yaw=R()*3;
          shards.push([bx,.337+(i%3)*.018,bz,yaw,.050,.33,-.42]);
        }
        K.inst(iceGeo,clothIce,shards,{parent:ch,cast:false}).name='Gelo irregular entre as latas';
      };
      chiller(7.60,-5.70,0x315f8d);chiller(8.55,-5.75,0xa9413b);
      const crate=(x,y,z,a,col)=>{
        const c=K.group(x,y,z,a,cold); c.name='Engradado de plástico vazado';
        const dark=K.mat(col,{roughness:.76});
        roundedTable(c,dark,.598,.397,.043,.025,0,.025,0);
        for(const x of [-.280,.280])for(const z of [-.180,.180])
          equip(c,.062,.331,.055,dark,x,.175,z);
        for(const z of [-.181,.181]){
          for(const h of [.077,.299])equip(c,.572,.045,.052,dark,0,h,z);
          for(let i=0;i<7;i++)equip(c,.024,.191,.019,dark,(i-3)*.063,.180,z);
        }
        for(const x of [-.283,.283]){
          for(const y of [.078,.297])equip(c,.044,.047,.337,dark,x,y,0);
          for(const z of [-.117,0,.117])equip(c,.017,.177,.024,dark,x,.181,z);
        }
      };
      crate(8.60,.008,-6.296,0,0xaf3b39);crate(8.550,.338,-6.287,.07,0xc9a545);
      const offer=K.group(8.10,.34,-5.410,-.04,cold);offer.name='Placa CERVEJA GELADA';
      bead(feiraWood,1.263,.216,.030,offer,0,0,0);
      K.sign('CERVEJA GELADA 3 × R$10',1.176,.166,0,0,.021,{parent:offer,bg:'#ddc59c',color:'#543723',size:42,w:630,h:100,font:'Georgia, serif'});
      K.col(7.15,-6.4,9.0,-5.4);
      K.slot(8.1,-4.75,8.1,-5.7,'bar');

      // ------------------------------------------------------------ churrasquinho e mesa de serviço
      const cx=11.4,cz=-3;
      const grillCart=K.group(cx,0,cz,0,feira); grillCart.name='Carrinho de churrasquinho com braseiro';
      const grillFrame=K.group(0,0,0,0,grillCart); grillFrame.name='Chassi, rodas e cuba de aço';
      const cartSteel=K.mat(0x77736a,{roughness:.69,metalness:.48}), emberTray=K.mat(0x393330,{roughness:.94});
      const skidRubber=K.mat(0x262729,{roughness:.92});
      for(const x of [-.540,.540])for(const z of [-.205,.205]){
        marketRod(grillFrame,[x*1.11,x<0?.221:.059,z*1.18],[x,.834,z],.020,feiraMetal,.024);
        marketRod(grillFrame,[x,.308,z*1.1],[-x*.79,.670,z],.011,cartSteel);
        if(x>0)K.cyl(.028,.036,.049,skidRubber,x*1.11,.047,z*1.18,{parent:grillFrame,cast:false},8);
      }
      const wheels=K.group(-.601,.146,0,0,grillFrame); wheels.name='Eixo com duas rodas e cubos';
      marketRod(wheels,[0,0,-.307],[0,0,.307],.021,feiraSteel);
      for(const s of [-1,1]){
        const wheel=K.group(0,0,s*.278,s<0?Math.PI:0,wheels);
        const o={parent:wheel,cast:false,rx:Math.PI/2};
        K.lathe([[.061,-.032],[.100,-.039],[.124,-.026],[.131,-.012],[.131,.017],[.120,.034],[.099,.037],[.058,.026],[.058,-.032]],
          skidRubber,0,0,0,o,18);
        K.cyl(.065,.066,.061,cartSteel,0,0,0,o,14);
        K.cyl(.033,.037,.026,feiraSteel,0,0,.035,o,10);
        for(let i=0;i<5;i++){
          const a=i*Math.PI*2/5;
          marketRod(wheel,[Math.cos(a)*.031,Math.sin(a)*.031,.037],[Math.cos(a)*.088,Math.sin(a)*.088,.036],.009,feiraMetal);
        }
      }
      tube([[.59,.891,-.180],[.776,.83,-.180],[.830,.80,0],[.776,.83,.180],[.59,.891,.180]],.025,feiraSteel,
        {parent:grillFrame,cast:false,seg:18,rs:7});
      const chamber=K.group(0,0,0,0,grillFrame); chamber.name='Cuba vazada e bordas dobradas';
      roundedTable(chamber,emberTray,1.312,.525,.050,.025,0,.855,0);
      for(const z of [-.247,.247]){
        equip(chamber,1.296,.186,.028,cartSteel,0,.947,z);
        equip(chamber,1.312,.027,.048,feiraSteel,0,1.037,z);
        equip(chamber,1.279,.045,.038,emberTray,0,.880,z);
      }
      for(const x of [-.638,.638]){
        equip(chamber,.027,.182,.489,cartSteel,x,.947,0);
        equip(chamber,.052,.025,.516,feiraSteel,x,1.038,0);
      }
      for(let i=0;i<11;i++){
        const x=(i-5)*.095;
        bead(emberTray,.045,.012,.004,chamber,x,.908,.264);
      }
      const vents=K.group(0,.957,.273,0,chamber);vents.name='Placa CHURRASQUINHO R$10';
      bead(creamGlaze,1.097,.152,.021,vents,0,-.298,0);
      K.sign('CHURRASQUINHO R$10',1.025,.115,0,-.298,.014,{parent:vents,bg:'#eee0c1',color:'#a44835',size:52,w:672,h:96,font:'Georgia, serif'});
      const grate=K.group(0,0,0,0,grillCart); grate.name='Grelha vazada com barras redondas';
      for(const z of [-.229,.229])marketRod(grate,[-.616,1.057,z],[.616,1.057,z],.013,feiraSteel);
      for(const x of [-.595,.595])marketRod(grate,[x,1.057,-.229],[x,1.057,.229],.013,feiraSteel);
      const grillBars=Array.from({length:17},(_,i)=>[(i-8)*.071,1.062,0,0,1,Math.PI/2]);
      K.inst(new T.CylinderGeometry(.0056,.0056,.451,6),feiraSteel,grillBars,{parent:grate,cast:false}).name='Dezessete barras da grelha';
      const firebed=D(K.group(0,0,0,0,grillCart)); firebed.name='Carvões e brasas sob a grelha';
      const coalGeo=new T.IcosahedronGeometry(1,0).scale(1.14,.72,.91);
      const coals=[],glowing=[];
      for(let i=0;i<70;i++){
        const x=(R()-.5)*1.15,y=.916+R()*.041,z=(R()-.5)*.397,yaw=R()*3,s=.029+R()*.030;
        coals.push([x,y,z,yaw,s,.32*(i%3),.36*(i%4)]);
        if(i%3===1)glowing.push([x+.013,y+.011,z+.013,yaw,s*.78,.43,.28]);
      }
      const warmCoal=K.mat(0x322826,{roughness:.96});
      const coldCoal=K.mat(0x322f2d,{roughness:.96});
      const coalMesh=K.inst(coalGeo,warmCoal,coals,{parent:firebed,cast:false});coalMesh.name='Setenta pedaços de carvão';
      const coalGlow=K.glow(0xf36e35,1.95);
      const embers=K.inst(coalGeo,coalGlow,glowing,{parent:firebed,cast:false});embers.name='Pontos de brasa sob o carvão';
      const ashTraces=[];
      for(let i=0;i<48;i++){
        const x=(feiraRng()-.5)*1.14,z=(feiraRng()-.5)*.410,y=.894+feiraRng()*.033;
        ashTraces.push([x,y,z,feiraRng()*6,.016+feiraRng()*.009]);
      }
      K.inst(new T.IcosahedronGeometry(1,0),K.mat(0x6d6459,{roughness:1}),ashTraces,{parent:firebed,cast:false});
      const skewerRack=K.group(0,0,0,0,grillCart); skewerRack.name='Nove espetinhos com cinco tipos de recheio';
      const skewerKinds=['Carne','Frango','Coração','Queijo coalho','Linguiça'];
      const foodTrays=[0x8b523f,0xca8953,0x773f33,0xecc483,0xab503c].map(c=>K.mat(c,{roughness:.79}));
      const foodChar=K.mat(0x67402f,{roughness:.88});
      const bareWood=K.mat(0xceac66,{roughness:.92});
      for(let i=0;i<9;i++){
        const food=i%5,x=(i-4)*.129,skewer=K.group(x,1.081,.007,(feiraRng()-.5)*.09,skewerRack);
        skewer.name='Espetinho de '+skewerKinds[food].toLowerCase();
        marketRod(skewer,[0,.012,.332],[0,.022,-.258],.0047,bareWood,.0018);
        for(let j=0;j<4;j++){
          const z=-.139+j*.069;
          const chunk=food===3?plankGeo(.066,.048,.064,.006):
            food===4?new T.CylinderGeometry(.031,.031,.059,8).rotateX(Math.PI/2):
            new T.DodecahedronGeometry(1,0).scale(.042,.034,food===2?.027:.037);
          K.add(chunk,foodTrays[food],0,.030,z,{parent:skewer,cast:false,ry:(j-.7)*.17,rx:food===3?0:(j-.7)*.18});
          for(const u of [-1,1])marketRod(skewer,[u*.008-.024,.052,z-.026],[u*.008+.022,.054,z+.016],.0027,foodChar);
        }
      }
      const umbrella=K.group(.40,0,-.30,0,grillCart); umbrella.name='Guarda-sol com gomos e varetas';
      marketRod(umbrella,[0,.112,0],[0,2.722,0],.025,feiraMetal,.020);
      K.lathe([[0,0],[.139,0],[.153,.021],[.127,.061],[.046,.102],[0,.105]],cartSteel,0,0,0,{parent:umbrella,cast:false},16);
      K.cyl(.042,.043,.075,feiraSteel,0,2.21,0,{parent:umbrella,cast:false},9);
      const shadeParts=[],umbrellaColors=[0xd05270,0xe1b943,0x338d82,0xe9d9b8],ribMat=K.mat(0x989c86,{roughness:.77});
      const shadePoint=(t,u)=>{
        const c=Math.cos(t),s=Math.sin(t),r=u*1.21;
        return [c*r,2.753-(.281*u+.158*u*u),s*r];
      };
      for(let i=0;i<8;i++){
        const a=i*Math.PI/4,b=(i+1)*Math.PI/4,n=7,m=7,P=[],I=[];
        for(let j=0;j<=n;j++)for(let k=0;k<=m;k++){
          const u=Math.max(.003,j/n),v=k/m,t=a+(b-a)*v;
          const p=shadePoint(t,u);p[1]-=u*u*.037*Math.sin(v*Math.PI);
          P.push(...p);
        }
        for(let j=0;j<n;j++)for(let k=0;k<m;k++){
          const p=j*(m+1)+k,q=p+m+1;
          I.push(p,q,p+1,p+1,q,q+1);
        }
        const geometry=new T.BufferGeometry();
        geometry.setAttribute('position',new T.Float32BufferAttribute(P,3));geometry.setIndex(I);geometry.computeVertexNormals();
        shadeParts.push([geometry,umbrellaColors[i%4]]);
        tube([shadePoint(a,.018),shadePoint(a,.41),shadePoint(a,.77),shadePoint(a,1)],
          .012,ribMat,{parent:umbrella,cast:false,seg:11,rs:5});
        marketRod(umbrella,[0,2.224,0],shadePoint(a,.72),.008,feiraMetal);
        const scallop=[];
        for(let j=0;j<=8;j++){
          const v=j/8,k=a+(b-a)*v,p=shadePoint(k,1);
          p[1]-=.037*Math.sin(v*Math.PI);
          scallop.push(p);
        }
        tube(scallop,.010,creamGlaze,{parent:umbrella,cast:false,seg:9,rs:5});
      }
      K.merge(shadeParts,K.vcol({side:T.DoubleSide,roughness:.91}),{parent:umbrella,cast:false}).name='Oito gomos de lona';
      K.sphere(.036,creamGlaze,0,2.759,0,{parent:umbrella,cast:false},9,7);
      const service=K.group(1.03,0,.05,0,grillCart);service.name='Mesa de serviço com farofa e vinagrete';
      roundedTable(service,creamGlaze,.568,.391,.049,.033,0,.744,0);
      for(const x of [-.223,.223])for(const z of [-.148,.148]){
        marketRod(service,[x*1.08,.051,z*1.12],[x,.732,z],.016,feiraMetal);
        K.cyl(.018,.019,.036,skidRubber,x*1.08,.048,z*1.12,{parent:service,cast:false},8);
      }
      for(const p of [[-.129,0xbfa074],[.119,0xaa5441]]){
        const bowl=K.group(p[0],.772,0,0,service);
        bowl.name=p[0]<0?'Tigela de farofa':'Tigela de vinagrete';
        const bowlM=p[0]<0?creamGlaze:feiraGreen;
        K.lathe([[0,0],[.065,0],[.075,.014],[.090,.066],[.089,.074],[.081,.074],[.076,.057],[.065,.011],[0,.011]],bowlM,0,0,0,{parent:bowl,cast:false},16);
        K.cyl(.075,.066,.022,K.mat(p[1],{roughness:.85}),0,.056,0,{parent:bowl,cast:false},16);
        const garnish=[];
        for(let i=0;i<22;i++){
          const a=feiraRng()*Math.PI*2,r=Math.sqrt(feiraRng())*.070;
          garnish.push([Math.sin(a)*r,.066+feiraRng()*.010,Math.cos(a)*r,a,.009+feiraRng()*.005,.36,.13]);
        }
        K.inst(iceGeo,p[0]<0?feiraGold:limeDark,garnish,{parent:bowl,cast:false});
        marketRod(bowl,[-.009,.071,.016],[.070,.147,-.056],.0065,feiraSteel);
      }
      const fan=K.group(-.768,.958,.152,.36,grillCart);fan.name='Abano de palha trançado';
      fan.rotation.x=-.19;fan.rotation.z=.22;
      K.add(new T.SphereGeometry(1,14,9).scale(.174,.144,.009),feiraCanvas,0,.066,0,{parent:fan,cast:false});
      const stitches=[];
      for(let j=0;j<9;j++){
        const v=(j-4)*.025,r=.168*Math.sqrt(1-(v/.144)**2);
        stitches.push([rod([-r,.066+v,.012],[r,.066+v,.012],.0023,.0023,4),j%2?0x976f3a:0xb88c45]);
      }
      for(let j=0;j<11;j++){
        const x=(j-5)*.027,r=.138*Math.sqrt(1-(x/.174)**2);
        stitches.push([rod([x,.066-r,.013],[x,.066+r,.013],.0018,.0018,4),0xa77b34]);
      }
      K.merge(stitches,K.vcol({roughness:.92}),{parent:fan,cast:false});
      marketRod(fan,[0,-.215,0],[0,.043,0],.013,feiraWood,.010);
      K.col(cx-.75,cz-.35,cx+1.3,cz+.32);
      K.slot(cx-.9,cz+.95,cx,cz,'bar');K.slot(cx+1,cz+.95,cx,cz,'bar');

      const glowL=K.plight(cx,1.48,cz+.40,0xff7b32,1.30,5);glowL.name='Luz do braseiro';
      const glowOnStone=K.pool(cx,cz+.20,1.39,0xff702f,.41,.052);glowOnStone.name='Reflexo quente nas pedras';
      const smokeMap=K.canvasTex(96,96,(g,w,h)=>{
        for(const [x,y,r,a] of [[.51,.51,.46,.44],[.36,.50,.34,.36],[.62,.57,.32,.33],[.54,.38,.34,.40],[.44,.61,.26,.27]]){
          const f=g.createRadialGradient(x*w,y*h,0,x*w,y*h,r*w);
          f.addColorStop(0,'rgba(255,255,255,'+a+')');f.addColorStop(.55,'rgba(255,255,255,'+(a*.49)+')');f.addColorStop(1,'rgba(255,255,255,0)');
          g.fillStyle=f;g.fillRect(0,0,w,h);
        }
      });
      const plume=K.group(0,0,0,0,grillCart);plume.name='Fumaça que vira vapor ao apagar';
      const smoke=[];
      for(let k=0;k<10;k++){
        const s=new T.Sprite(new T.SpriteMaterial({map:smokeMap,color:0x89827b,opacity:.0,transparent:true,depthWrite:false}));
        const dx=(R()-.5)*.8;plume.add(s);
        smoke.push({s,phase:k/10,dx});
      }
      const bucket=D(K.group(cx+.85,0,cz+.65,0,feira));bucket.name='Balde azul oco com alça';
      const blueBucket=K.mat(0x477ca2,{roughness:.62,metalness:.09});
      const bucketWet=K.mat(0x729a9f,{roughness:.26,transparent:true,opacity:.68,depthWrite:false,side:T.DoubleSide});
      const bo={parent:bucket,cast:false};
      K.lathe([[0,.019],[.094,.019],[.103,.025],[.110,.042],[.134,.229],[.139,.247],[.137,.259],[.129,.260],[.123,.250],[.120,.225],[.098,.045],[0,.045]],blueBucket,0,0,0,bo,18);
      K.torus(.135,.008,feiraSteel,0,.253,0,{...bo,rx:-Math.PI/2},5,20);
      for(const x of [-.129,.129]){
        K.torus(.028,.007,feiraMetal,x,.195,0,{...bo,ry:Math.PI/2},5,12);
        K.cyl(.015,.016,.016,feiraSteel,x,.196,0,{...bo,rz:Math.PI/2},8);
      }
      tube([[-.128,.195,0],[-.151,.116,.081],[-.104,.077,.143],[0,.062,.164],[.104,.077,.143],[.151,.116,.081],[.128,.195,0]],
        .0072,feiraMetal,{parent:bucket,cast:false,seg:21,rs:5});
      tube([[-.037,.064,.160],[0,.061,.165],[.037,.064,.160]],.014,skidRubber,{parent:bucket,cast:false,seg:8,rs:6});
      const waterInside=K.add(new T.CircleGeometry(.104,18).rotateX(-Math.PI/2),bucketWet,0,.084,0,bo);
      waterInside.name='Líquido residual dentro do balde';
      const wetGround=D(K.group(cx+.46,.051,cz+.72,0,feira));wetGround.name='Poça irregular nas pedras';
      const poolSurface=new T.Shape();
      for(let i=0;i<29;i++){
        const a=i*Math.PI*2/29,f=.89+.115*Math.sin(a*3+.3)+.077*Math.cos(a*5);
        poolSurface[i?'lineTo':'moveTo'](Math.cos(a)*.53*f,Math.sin(a)*.325*f);
      }
      poolSurface.closePath();
      const wetM=K.mat(0x485e64,{roughness:.21,metalness:.21,transparent:true,opacity:.60,depthWrite:false});
      K.add(new T.ShapeGeometry(poolSurface,16).rotateX(-Math.PI/2),wetM,0,0,0,{parent:wetGround,cast:false}).name='Superfície de água';
      const wetGlint=K.mat(0x9ebac1,{roughness:.26,transparent:true,opacity:.44,depthWrite:false});
      for(const [x,z,r,s] of [[.14,.073,.112,.57],[-.201,-.049,.130,.54],[.274,-.071,.082,.45]]){
        K.add(new T.RingGeometry(r-.007,r,24,1,.15,Math.PI*1.04).rotateX(-Math.PI/2).scale(1,1,s),
          wetGlint,x,.001,z,{parent:wetGround,cast:false});
      }
      const pour=D(K.group(0,0,0,0,feira));pour.name='Respingos transitórios junto ao balde';
      const splashParts=[];
      for(let i=0;i<11;i++){
        const a=i*Math.PI*2/11,r=.103+(i%4)*.044;
        splashParts.push([Math.cos(a)*r,.063+(i%4)*.037,Math.sin(a)*r,a,[.013,.031,.013],.21*i,.67*a]);
      }
      K.inst(new T.SphereGeometry(1,7,5),bucketWet,splashParts,{parent:pour,cast:false});
      pour.position.set(cx+.57,.041,cz+.68);
      let grillRun=0,heat=true,steamLevel=0,grillTime=0;
      const drawSmoke=t=>{
        const strength=heat?.31:(.31+steamLevel*.62);
        const climb=heat?2.43:2.91+steamLevel*.60;
        const drift=heat?1.89:2.62;
        for(const {s,phase,dx} of smoke){
          const u=(t*.25+phase)%1;
          s.position.set(dx*(.28+u*.55)+u*.62+.103*Math.sin(t*1.6+phase*11)*u,
            1.112+u*climb,.04+u*drift+.17*u*Math.sin(t*.8+phase*8));
          s.scale.setScalar(.162+u*(1.51+steamLevel*.32));
          s.material.opacity=strength*(1-u)**1.15*Math.min(1,u*7);
          s.material.color.setHex(heat?0x88827d:0xedeeea);
        }
      };
      const setGrill=(on,waterProgress=0,steam=0)=>{
        heat=on;
        coalMesh.material=on?warmCoal:coldCoal;
        embers.visible=on;glowOnStone.visible=on;glowL.intensity=on?1.30:0;
        bucket.visible=!on;
        bucket.rotation.z=waterProgress*1.39;
        bucket.rotation.x=waterProgress*.12;
        bucket.position.y=.017+waterProgress*.136;
        waterInside.visible=waterProgress<.74;
        wetGround.visible=!on&&waterProgress>.045;
        wetGround.scale.set(.05+.95*waterProgress,1,.10+.90*waterProgress);
        pour.visible=!on&&waterProgress>.08&&waterProgress<.94;
        pour.scale.setScalar(.70+waterProgress*.47);
        steamLevel=steam;
        drawSmoke(grillTime);
      };
      setGrill(true);
      K.tick((dt,t)=>{
        grillTime=t;drawSmoke(t);
        if(heat){
          glowL.intensity=1.14+Math.sin(t*8.8)*.18+Math.sin(t*16.3)*.064;
          coalGlow.color.setHex(0xf36e35).multiplyScalar(1.42+Math.sin(t*9.7)*.31);
        }
      });
      K.tell('brasa',live=>{
        const run=++grillRun;
        if(!live){setGrill(false,1,.34);return;}
        setGrill(false,0,0);
        K.anim(2.5,(e,u)=>{
          if(run!==grillRun)return;
          if(u===1){setGrill(false,1,.34);return;}
          const q=Math.min(1,e*2.30);
          setGrill(false,q,.34*q+Math.sin(q*Math.PI)*.81);
        });
      },()=>{grillRun++;setGrill(true);});

      // ------------------------------------------------------------ mesas e cadeiras de plástico
      const terraceDining=K.group(0,0,0,0,feira);terraceDining.name='Três conjuntos de mesas de plástico';
      const chairPlastic=(parent,x,z,ry,m)=>{
        const chair=K.group(x,0,z,ry,parent);chair.name='Cadeira plástica com encosto vazado';
        roundedTable(chair,m,.418,.393,.041,.043,0,.435,-.007);
        for(const s of [-1,1]){
          const ax=s*.182;
          marketRod(chair,[s*.224,.039,.183],[ax,.414,.155],.020,m,.026);
          marketRod(chair,[s*.226,.039,-.218],[ax,.417,-.171],.022,m,.027);
          marketRod(chair,[ax,.406,-.171],[s*.204,.827,-.244],.022,m,.028);
          tube([[ax,.582,-.201],[s*.208,.586,-.102],[s*.219,.587,.085],[s*.217,.540,.158],[s*.197,.451,.164]],
            .019,m,{parent:chair,cast:false,seg:11,rs:6});
          for(const z of [-.218,.183])
            K.cyl(.026,.026,.019,m,s*.225,.036,z,{parent:chair,cast:false},7);
        }
        const back=K.group(0,.668,-.218,0,chair);back.name='Cinco ripas e travessa do encosto';
        back.rotation.x=-.15;
        bead(m,.418,.068,.046,back,0,.161,-.009);
        bead(m,.379,.045,.034,back,0,-.161,0);
        for(let j=0;j<5;j++){
          const x=(j-2)*.075;
          bead(m,.046,.291,.035,back,x,-.005,-.013*(1-Math.abs(j-2)/2));
        }
        return chair;
      };
      const tableMat=K.mat(0xd6a638,{roughness:.62,metalness:.018});
      for(const [x,z,c,yaw] of [[9.50,.50,0xe7ddc7,0],[12.60,.90,0xaa3c3c,.08],[10.90,2.90,0xe7ddc7,-.04]]){
        const setting=K.group(x,0,z,0,terraceDining);setting.name='Mesa com copos, garrafas e prato';
        const table=K.group(0,0,0,yaw,setting);table.name='Tampo e pés moldados da mesa';
        roundedTable(table,tableMat,.741,.741,.061,.048,0,.724,0);
        roundedTable(table,tableMat,.699,.699,.049,.033,0,.680,0);
        for(const x of [-.303,.303])for(const z of [-.303,.303]){
          marketRod(table,[x*1.115,.049,z*1.115],[x,.678,z],.023,tableMat,.035);
          K.cyl(.029,.031,.021,tableMat,x*1.115,.043,z*1.115,{parent:table,cast:false},8);
        }
        for(const s of [-1,1]){
          marketRod(table,[s*.306,.207,-.322],[s*.304,.251,.321],.016,tableMat);
          marketRod(table,[-.321,.244,s*.303],[.321,.221,s*.304],.014,tableMat);
        }
        marketBottle(table,-.121,.757,.049,.309,-.05,2);
        marketBottle(table,.142,.757,-.095,.298,.32,2);
        for(let k=0;k<3;k++){
          const a=k*2.10-.60;
          marketCup(table,Math.sin(a)*.222,.757,Math.cos(a)*.219,false);
        }
        const plate=K.group(.04,.758,.226,0,table);plate.name='Prato com espetinhos e guardanapo';
        K.lathe([[0,.003],[.079,.003],[.096,.011],[.112,.026],[.106,.033],[.095,.020],[.078,.014],[0,.014]],creamGlaze,0,0,0,{parent:plate,cast:false},20);
        K.torus(.100,.0035,feiraGreen,0,.024,0,{parent:plate,cast:false,rx:-Math.PI/2},4,18);
        for(let k=0;k<3;k++){
          const Z=(k-1)*.042;
          marketRod(plate,[-.093,.033,Z],[.082,.036,Z+.01],.0037,bareWood);
          for(let i=0;i<4;i++)K.add(new T.IcosahedronGeometry(.018,0).scale(1.12,.61,.87),foodTrays[(k+i)%5],-.041+i*.026,.040,Z+.009,{parent:plate,cast:false});
        }
        roundedTable(table,creamGlaze,.111,.108,.010,.012,.232,.765,-.239);
        K.colR(x,z,.38);
        const chairMat=K.mat(c,{roughness:.57});
        for(let i=0;i<(z>2?3:4);i++){
          const a=i*Math.PI/2+.2,px=x+Math.cos(a)*.62,pz=z+Math.sin(a)*.62;
          chairPlastic(setting,px-x,pz-z,Math.atan2(x-px,z-pz),chairMat);
          K.slot(px,pz,x,z,'sit');
        }
      }
    }

    // ------------------------------------------------------------ cachorro e material de limpeza da ladeira
    {
      const sidewalkDetails=K.group();sidewalkDetails.name='Cachorro e limpeza da ladeira';
      const shapeProfile=(points,n=16)=>new T.LatheGeometry(points.map(([r,y])=>new T.Vector2(r,y)),n);
      const panel=(g,w,h,d,m,x,y,z,r=.012)=>K.add(plankGeo(w,h,d,r),m,x,y,z,{parent:g,cast:false});
      const support=(g,a,b,r,material,r2=r,n=7)=>K.add(rod(a,b,r,r2,n),material,0,0,0,{parent:g,cast:false});
      const lampBlack=K.mat(0x282727,{roughness:.83});
      const darker=K.mat(0x1c2020,{roughness:.49,metalness:.24});
      const agedSteel=K.mat(0x848478,{roughness:.52,metalness:.59});

      const dog=K.group(13.6,.064,9.3,-.5,sidewalkDetails);dog.name='Caramelo deitado na calçada';
      const ribs=D(K.group(0,.018,0,0,dog));ribs.name='Tórax com respiração lenta';
      const skull=D(K.group(.264,.229,.005,0,dog));skull.name='Cabeça com orelhas caídas';
      const coat=K.vcol({roughness:.92,metalness:0});
      const amber=new T.Color(0xbf793b),backFur=new T.Color(0x9a512b),cream=new T.Color(0xe5b57e);
      const muzzle=K.mat(0xd9a372,{roughness:.88,metalness:0});
      const earColor=K.vcol({roughness:.89,metalness:0,side:T.DoubleSide});
      const snoutBlack=K.mat(0x3b2a29,{roughness:.46});
      const iris=K.mat(0x713d22,{roughness:.30});
      const noseSheen=K.mat(0x54352b,{roughness:.48});
      const coal=K.mat(0x251d1d,{roughness:.69});
      const eyeShine=K.mat(0xf6dfbd,{roughness:.34});
      const toe=K.mat(0xc58448,{roughness:.85});
      const spot=K.mat(0xa76d41,{roughness:.94});
      const bodyForm=(points,n=20,sides=18,face=false)=>{
        const center=new T.CatmullRomCurve3(points.map(([x,y,z])=>new T.Vector3(x,y,z)),false,'catmullrom',.44);
        const widths=new T.CatmullRomCurve3(points.map(([x,y,z,ry,rz],i)=>new T.Vector3(i,ry,rz)),false,'catmullrom',.44);
        const pos=[], tint=[], idx=[], hue=new T.Color();
        for(let j=0;j<=n;j++){
          const u=j/n,p=center.getPoint(u),w=widths.getPoint(u);
          for(let i=0;i<sides;i++){
            const angle=i/sides*Math.PI*2, up=Math.cos(angle), side=Math.sin(angle);
            const folds=1+.014*Math.sin(angle*6.4+u*10)+.022*Math.cos(angle*4-u*15)*Math.sin(Math.PI*u);
            const y=p.y+up*Math.max(.001,w.y)*folds,z=p.z+side*Math.max(.001,w.z)*folds;
            pos.push(p.x,y,z);
            const brow=face ? .82+.16*Math.sin((u+.07)*3.1) : .77+.21*Math.sin(u*3.3+.17);
            hue.copy(amber).lerp(backFur,Math.max(0,up)*brow*.72).lerp(cream,Math.pow(Math.max(0,-up),2)*.80);
            hue.multiplyScalar(.96+.034*Math.sin(angle*7-u*23)).toArray(tint,tint.length);
            if(j<n){
              const a=j*sides+i,b=j*sides+(i+1)%sides;
              idx.push(a,b,a+sides,b,b+sides,a+sides);
            }
          }
        }
        for(let i=1;i<sides-1;i++){
          const last=n*sides;idx.push(0,i+1,i,last,last+i,last+i+1);
        }
        const g=new T.BufferGeometry();
        g.setAttribute('position',new T.Float32BufferAttribute(pos,3));g.setAttribute('color',new T.Float32BufferAttribute(tint,3));
        g.setIndex(idx);g.computeVertexNormals();return g;
      };
      K.add(bodyForm([
        [-.362,.121,-.005,.008,.009],[-.317,.145,-.012,.106,.115],[-.196,.148,-.013,.135,.153],
        [-.075,.150,.002,.126,.134],[.077,.154,.023,.141,.147],[.207,.172,.016,.142,.144],
        [.291,.181,.015,.102,.089],[.328,.187,.015,.009,.009]
      ]),coat,0,0,0,{parent:ribs}).name='Dorso, peito e flancos esculpidos';
      K.add(bodyForm([
        [-.122,-.038,.006,.066,.077],[-.047,.008,.003,.111,.106],
        [.039,.024,.002,.122,.108],[.115,.015,.002,.102,.089],
        [.166,-.014,.004,.061,.071],[.233,-.031,.003,.054,.062],[.273,-.029,0,.036,.047],[.295,-.024,0,.003,.005]
      ],22,18,true),coat,0,0,0,{parent:skull}).name='Crânio e focinho afilado';
      const ellipsoid=(g,name,material,scale,x,y,z,segments=13,rings=8)=>{
        const mesh=K.add(new T.SphereGeometry(1,segments,rings).scale(...scale),material,x,y,z,{parent:g,cast:false});
        if(name)mesh.name=name;
        return mesh;
      };
      const under=ellipsoid(skull,'Queixo claro',muzzle,[.101,.031,.063],.204,-.065,.004);
      under.rotation.z=-.04;
      for(const s of [-1,1]){
        ellipsoid(skull,'Almofada do focinho',muzzle,[.082,.042,.047],.221,-.039,s*.026);
        tube([[.283,-.060,s*.031],[.234,-.067,s*.050],[.191,-.059,s*.055],[.142,-.050,s*.077]],
          .0029,coal,{parent:skull,cast:false,seg:9,rs:5});
        for(let i=0;i<4;i++)ellipsoid(skull,'',spot,[.0034,.0034,.0016],.217+(.022*(i%2)),-.018-(i>1?.021:0),s*(.063-(i%2)*.004),7,4);
      }
      ellipsoid(skull,'Trufa arredondada',snoutBlack,[.036,.037,.052],.291,-.019,.002);
      for(const s of [-1,1]){
        const groove=ellipsoid(skull,'Narina',coal,[.008,.009,.014],.319,-.018,s*.022,10,6);
        groove.rotation.y=s*.28;
      }
      ellipsoid(skull,'Plano superior da trufa',noseSheen,[.017,.006,.028],.308,.004,0,9,5);

      const earRoots=[], lids=[];
      for(const s of [-1,1]){
        const ear=D(K.group(.019,.083,s*.077,0,skull));ear.name=s>0?'Orelha direita dobrada':'Orelha esquerda dobrada';
        const positions=[],tint=[],faces=[], rows=12, sides=10;
        const outside=new T.Color(s>0?0xa86238:0xb66c3c),inner=new T.Color(0xae7562),pigment=new T.Color();
        for(let row=0;row<=rows;row++){
          const u=row/rows,w=.051*Math.pow(Math.max(.006,Math.sin(Math.PI*(.13+.87*u))),.86);
          const fold=.061*Math.sin(u*Math.PI*.77),x=.018+u*.047+Math.sin(Math.PI*u)*.021;
          const y=.067*Math.sin(u*Math.PI*1.21)-u*u*(s>0?.136:.114), z=s*(fold+u*.046);
          for(let i=0;i<sides;i++){
            const a=i/sides*Math.PI*2,lip=.005+Math.sin(Math.PI*u)*.006;
            positions.push(x+Math.cos(a)*w,y+Math.sin(a)*lip,z+s*Math.sin(a)*lip*.48);
            pigment.copy(outside).lerp(inner,Math.pow(Math.max(0,Math.sin(a)),2)*.87);
            pigment.toArray(tint,tint.length);
            if(row<rows){
              const k=row*sides+i,l=row*sides+(i+1)%sides;
              faces.push(k,l,k+sides,l,l+sides,k+sides);
            }
          }
        }
        for(let i=1;i<sides-1;i++)faces.push(0,i+1,i,rows*sides,rows*sides+i,rows*sides+i+1);
        const mesh=new T.BufferGeometry();
        mesh.setAttribute('position',new T.Float32BufferAttribute(positions,3));
        mesh.setAttribute('color',new T.Float32BufferAttribute(tint,3));mesh.setIndex(faces);mesh.computeVertexNormals();
        K.add(mesh,earColor,0,0,0,{parent:ear,cast:false});
        earRoots.push(ear);

        const orbit=K.group(.128,.026,s*.075,0,skull);
        orbit.name=s>0?'Olho direito':'Olho esquerdo';
        orbit.rotation.y=s>0?.43:Math.PI-.43;
        ellipsoid(orbit,'Contorno palpebral',coal,[.032,.020,.009],0,0,0,12,8);
        const lens=D(K.group(0,0,0,0,orbit));lens.name='Abertura da pálpebra';
        ellipsoid(lens,'Íris castanha',iris,[.020,.014,.009],.006,.000,.007,13,8);
        ellipsoid(lens,'Pupila',coal,[.011,.012,.008],.013,.000,.012,11,7);
        ellipsoid(lens,'Brilho úmido do olho',eyeShine,[.005,.004,.002],.007,.007,.019,8,5);
        const rim=ellipsoid(orbit,'Sobrancelha de pelo',muzzle,[.038,.009,.009],-.006,.024,-.004,10,6);
        rim.rotation.z=.09;
        lids.push(lens);
      }

      const paws=K.group(0,0,0,0,dog);paws.name='Quatro patas dobradas com dedos';
      const legFur=K.mat(0xbd7c43,{roughness:.86});
      for(const s of [-1,1]){
        const frontZ=s*.116,backZ=s*.105;
        const wrist=[s>0?.453:.412,.039,frontZ+.027];
        tube([[.173,.141,s*.118],[.228,.078,frontZ],[.316,.042,frontZ+.015],wrist],.039,
          legFur,{parent:paws,cast:false,seg:10,rs:8});
        ellipsoid(paws,'Pata dianteira',muzzle,[.065,.035,.052],wrist[0]+.017,.037,wrist[2]);
        const haunch=ellipsoid(paws,'Coxa dobrada',legFur,[.128,.094,.081],-.251,.099,backZ);
        haunch.rotation.z=-.26;
        tube([[-.284,.115,backZ],[-.300,.060,backZ+s*.031],[-.231,.031,backZ+s*.052],[-.159,.030,backZ+s*.064]],
          .034,legFur,{parent:paws,cast:false,seg:9,rs:8});
        ellipsoid(paws,'Pata traseira',muzzle,[.061,.029,.047],-.163,.031,backZ+s*.064);
        for(let i=0;i<4;i++){
          const offset=(i-1.5)*.019, bulge=.010*(1-Math.abs(i-1.5)*.30);
          ellipsoid(paws,'',toe,[.025,.018,.013],wrist[0]+.052+bulge,.032,wrist[2]+offset,8,6);
          ellipsoid(paws,'',toe,[.023,.015,.013],-.118+bulge,.027,backZ+s*.064+offset,8,6);
        }
      }
      const tail=D(K.group(-.307,.113,-.051,0,dog));tail.name='Cauda curvada junto ao corpo';
      const curledTail=new T.CatmullRomCurve3([
        [0,0,0],[-.098,-.035,-.046],[-.177,-.059,-.111],[-.203,-.075,-.193],[-.149,-.077,-.244],[-.073,-.076,-.225],[-.055,-.069,-.170]
      ].map(p=>new T.Vector3(...p)));
      const tailPos=[],tailColors=[],tailFaces=[],center=Array.from({length:21},(_,i)=>curledTail.getPoint(i/20));
      const tailTone=new T.Color();
      for(const [i,point] of center.entries()){
        const tangent=curledTail.getTangent(i/20), n=new T.Vector3(0,1,0).cross(tangent).normalize(), b=tangent.clone().cross(n);
        const rad=.048*Math.pow(1-i/21,.86), up=point.clone();
        for(let j=0;j<8;j++){
          const a=j*Math.PI/4,vertex=up.clone().addScaledVector(n,Math.cos(a)*rad).addScaledVector(b,Math.sin(a)*rad*.91);
          tailPos.push(...vertex.toArray());
          tailTone.copy(amber).lerp(backFur,(.5+.5*Math.sin(a))*.67+.22*i/20).toArray(tailColors,tailColors.length);
          if(i<20){const A=i*8+j,B=i*8+(j+1)%8;tailFaces.push(A,B,A+8,B,B+8,A+8);}
        }
      }
      for(let i=1;i<7;i++)tailFaces.push(0,i+1,i,160,160+i,161+i);
      const tailGeo=new T.BufferGeometry();
      tailGeo.setAttribute('position',new T.Float32BufferAttribute(tailPos,3));
      tailGeo.setAttribute('color',new T.Float32BufferAttribute(tailColors,3));tailGeo.setIndex(tailFaces);tailGeo.computeVertexNormals();
      K.add(tailGeo,coat,0,0,0,{parent:tail,cast:false});
      const breath=(t)=>{
        const phase=t*2.26+.47, wave=Math.sin(phase);
        ribs.scale.set(1,1+.035*wave,1+.026*wave);
        skull.position.y=.229+.004*wave;skull.rotation.z=.014*Math.sin(phase-.42);
        const slow=Math.max(0,Math.sin(t*1.19-.72));
        const blink=1-.86*Math.pow(slow,71);
        lids.forEach(eye=>{eye.scale.y=blink;});
        earRoots.forEach((ear,i)=>{ear.rotation.x=(i?1:-1)*(.026*Math.sin(t*2.3+.3)+.071*Math.pow(slow,28));});
        tail.rotation.y=.058*Math.sin(t*1.67+.42);
      };
      breath(0);K.tick((dt,t)=>breath(t));
      K.colR(13.6,9.3,.35);

      const cart=K.group(9.3,.026,-4.35,-.2,sidewalkDetails);cart.name='Carrinho laranja de limpeza urbana';
      const orange=K.mat(0xf66a23,{roughness:.42,metalness:.08,emissive:0xaf471b,emissiveIntensity:.16});
      const darkOrange=K.mat(0x8c4628,{roughness:.68,metalness:.18});
      const galvanized=K.mat(0x9fa6a3,{roughness:.41,metalness:.69});
      const rubber=K.mat(0x252426,{roughness:.88});
      const liner=K.mat(0x373339,{roughness:.44,metalness:.04,side:T.DoubleSide});
      const stamped=K.mat(0xb9ae8b,{roughness:.57,metalness:.47});
      const plastic=K.mat(0x37383a,{roughness:.58,metalness:.13});
      const bin=K.group(0,0,0,0,cart);bin.name='Contentor moldado com interior aberto';
      K.add(shapeProfile([
        [0,.25],[.223,.25],[.256,.282],[.264,.344],[.281,.55],[.305,.763],[.323,.843],
        [.339,.859],[.342,.888],[.326,.902],[.308,.9],[.302,.852],[.281,.70],[.244,.39],[.228,.299],[0,.299]
      ],26),orange,0,0,0,{parent:bin,cast:false}).name='Parede dupla e rebordo moldado';
      const lining=shapeProfile([[0,.307],[.217,.307],[.230,.398],[.269,.704],[.290,.845],
        [.302,.882],[.321,.894],[.327,.888],[.327,.872]],26);
      const linerPoints=lining.attributes.position;
      for(let i=0;i<linerPoints.count;i++){
        const x=linerPoints.getX(i),y=linerPoints.getY(i),z=linerPoints.getZ(i);
        if(y<.34||y>.879)continue;
        const fold=1+.022*Math.sin(15*Math.atan2(z,x)+8*y);
        linerPoints.setXYZ(i,x*fold,y,z*fold);
      }
      lining.computeVertexNormals();
      K.add(lining,liner,0,0,0,{parent:bin,cast:false}).name='Saco interno dobrado sob a borda';
      for(const [y,r] of [[.336,.260],[.835,.320],[.879,.338]]){
        K.add(new T.TorusGeometry(r,.012,6,26).rotateX(Math.PI/2),y<.4?darkOrange:orange,0,y,0,{parent:bin,cast:false});
      }
      for(let i=0;i<12;i++){
        const a=(i+.5)*Math.PI/6,c=Math.cos(a),s=Math.sin(a);
        support(bin,[c*.262,.357,s*.262],[c*.313,.815,s*.313],.013,darkOrange,.011,5);
      }
      const badge=K.group(0,.620,.309,0,bin);badge.name='Placa branca COMLURB';
      panel(badge,.377,.123,.030,darkOrange,0,0,0,.011);
      K.sign('COMLURB',.346,.101,0,.004,.017,{parent:badge,bg:'#e76118',color:'#fff1d4',size:56,w:300,h:82,font:'Arial, sans-serif'});
      for(const x of [-.15,.15])K.cyl(.008,.008,.008,galvanized,x,-.041,.020,{parent:badge,rx:Math.PI/2,cast:false},5);
      for (const sign of [-1,1]){
        const side=K.group(sign*.287,.492,.055,sign*Math.PI/2,bin);
        for(const k of [-1,0,1])panel(side,.055,.024,.007,k%2?whiteP:orange,k*.060,0,.004,.003);
      }
      const contents=K.group(0,0,0,0,bin);contents.name='Resíduos visíveis dentro do contentor';
      const scraps=[0xbfa882,0xd4baa0,0xb94d44,0xd4c98d,0x6b9288];
      for(let i=0;i<9;i++){
        const a=i*2.39,r=.05+.025*(i%5),x=r*Math.cos(a),z=r*Math.sin(a);
        const g=new T.IcosahedronGeometry(.068,0).scale(.92,.42,1.17);
        K.add(g,K.mat(scraps[i%5],{roughness:.87}),x,.437+(i%4)*.022,z,{parent:contents,ry:a,rz:.21*(i%4),cast:false});
      }
      const pivot=K.group(0,.893,-.293,0,cart);pivot.name='Tampa entreaberta com dobradiças';
      const lidHinge=K.group(0,0,0,0,pivot);lidHinge.rotation.x=-.54;
      const cover=K.group(0,0,.286,0,lidHinge);cover.name='Tampa moldada com puxador';
      K.add(shapeProfile([[0,-.017],[.291,-.017],[.326,-.010],[.346,.006],[.336,.027],[.300,.032],[.186,.045],[0,.046]],24),
        plastic,0,0,0,{parent:cover,cast:false});
      K.add(new T.TorusGeometry(.308,.009,5,24).rotateX(Math.PI/2),rubber,0,.006,0,{parent:cover,cast:false});
      tube([[-.077,.045,.046],[-.071,.086,.045],[0,.096,.044],[.069,.085,.045],[.077,.045,.046]],.012,
        darkOrange,{parent:cover,cast:false,seg:8,rs:7});
      for(const x of [-.122,.122]){
        K.cyl(.018,.017,.089,agedSteel,x,0,0,{parent:pivot,rz:Math.PI/2,cast:false},10);
        panel(pivot,.066,.092,.031,plastic,x,-.038,-.003,.007);
        panel(lidHinge,.065,.023,.105,plastic,x,.005,.047,.007);
      }

      const frame=K.group(0,0,0,0,cart);frame.name='Estrutura tubular com eixo e descanso';
      support(frame,[-.418,.161,0],[.418,.161,0],.026,agedSteel,.026,10);
      for(const s of [-1,1]){
        const x=s*.236;
        tube([[x,.299,.269],[x,.247,.258],[x,.234,.035],[x,.274,-.305],[x,.583,-.424],[x,1.12,-.568],[s*.177,1.215,-.574]],
          .021,galvanized,{parent:frame,cast:false,seg:22,rs:7});
        support(frame,[x,.263,.224],[x,.033,.212],.019,agedSteel,.016,7);
        panel(frame,.084,.032,.128,rubber,x,.021,.22,.012);
        for(const [y,z] of [[.335,-.278],[.68,-.339],[.847,-.441]]){
          panel(frame,.077,.036,.073,darker,x,y,z,.008);
          K.cyl(.013,.014,.012,K.brass,x+s*.031,y+.009,z+.013,{parent:frame,cast:false},6);
        }
      }
      support(frame,[-.193,1.215,-.574],[.193,1.215,-.574],.023,galvanized,.023,9);
      K.cyl(.031,.031,.318,rubber,0,1.215,-.574,{parent:frame,rz:Math.PI/2,cast:false},11).name='Empunhadura da alça';
      for(let i=0;i<15;i++){
        K.add(new T.TorusGeometry(.031,.0028,4,12).rotateY(Math.PI/2),darker,(i-7)*.020,1.215,-.574,{parent:frame,cast:false});
      }
      for(const s of [-1,1]){
        const wheel=K.group(s*.349,.161,0,s*Math.PI/2,cart);wheel.name='Roda de borracha '+(s<0?'esquerda':'direita');
        const tor=new T.TorusGeometry(.115,.045,8,24).scale(1,1,.75);
        K.add(tor,rubber,0,0,0,{parent:wheel,cast:false});
        K.add(new T.TorusGeometry(.087,.012,6,20),agedSteel,0,0,.028,{parent:wheel,cast:false});
        K.cyl(.083,.082,.042,plastic,0,0,0,{parent:wheel,rx:Math.PI/2,cast:false},16);
        K.cyl(.041,.040,.039,galvanized,0,0,.031,{parent:wheel,rx:Math.PI/2,cast:false},12);
        K.cyl(.019,.022,.022,K.brass,0,0,.060,{parent:wheel,rx:Math.PI/2,cast:false},8);
        const treads=[];
        for(let i=0;i<24;i++){
          const a=i*Math.PI/12;
          treads.push([.158*Math.sin(a),.158*Math.cos(a),0,0,1,.27*(-1)**i,-a]);
        }
        K.inst(plankGeo(.017,.008,.060,.003),lampBlack,treads,{parent:wheel,cast:false}).name='Frisos do pneu';
      }

      const broom=K.group(.388,.009,-.178,0,cart);broom.name='Vassoura presa à lateral do carrinho';
      broom.rotation.set(-.125,.12,.05);
      for(const {name,geometry,color,roughness} of MIRA_VASSOURA(T)) {
        K.add(geometry,K.mat(color,{roughness}),0,0,0,{parent:broom,cast:false}).name=name;
      }
      for(const [y,z] of [[.272,-.219],[.704,-.271]]){
        support(frame,[.249,y,z],[.368,y,z],.010,agedSteel,.010,6);
        K.add(new T.TorusGeometry(.024,.005,5,11).rotateX(Math.PI/2),darker,.366,y,z,{parent:frame,cast:false});
      }
      const dustpan=K.group(-.369,.284,.152,-.10,cart);dustpan.name='Pá com lâmina côncava e cabo curto';
      dustpan.rotation.z=-.11;
      const shovelMaterial=K.mat(0x3e4949,{roughness:.49,metalness:.28,side:T.DoubleSide});
      const shovel=new T.BufferGeometry();
      shovel.setAttribute('position',new T.Float32BufferAttribute([
        -.143,0,.096,.143,0,.096,-.122,-.007,-.099,.122,-.007,-.099,
        -.137,.044,-.102,.137,.044,-.102,-.158,.035,.079,.158,.035,.079,
      ],3));
      shovel.setIndex([0,2,1,1,2,3,2,4,3,3,4,5,0,6,4,0,4,2,1,3,5,1,5,7]);shovel.computeVertexNormals();
      K.add(shovel,shovelMaterial,0,0,0,{parent:dustpan,cast:false});
      support(dustpan,[-.144,.004,.100],[.144,.004,.100],.007,rubber);
      tube([[0,.040,-.101],[-.014,.157,-.15],[-.044,.403,-.20],[-.067,.553,-.221]],.012,
        stamped,{parent:dustpan,cast:false,seg:10,rs:7});
      support(dustpan,[-.050,.40,-.20],[-.074,.553,-.224],.020,plastic,.020,9);
      K.col(8.85,-4.75,9.75,-3.95);

      const bags=K.group(0,0,0,0,sidewalkDetails);bags.name='Três sacos de coleta amarrados';
      const plasticBag=K.vcol({roughness:.49,metalness:.09,envMapIntensity:.38,emissive:0x2b2527,emissiveIntensity:.1});
      const darks=[0x252329,0x353132,0x413a3f,0x282b2e].map(color=>new T.Color(color));
      const bagProfiles=[
        [14.1,-5.9,.98,1.03,.86,.74],[13.6,-6.0,1.01,.94,.89,-.13],[-14.1,-5.9,1.03,1.09,.87,1.27]
      ];
      const bagForm=i=>{
        const points=[[.009,.004],[.149,.007],[.221,.045],[.254,.103],[.264,.188],
          [.251,.271],[.226,.343],[.190,.395],[.137,.44],[.078,.459],[.033,.481],[.020,.509]];
        const radius=new T.CatmullRomCurve3(points.map(([r,y],j)=>new T.Vector3(r,y,j)),false,'catmullrom',.48);
        const pos=[],colors=[],indices=[],sides=34,rows=23,shade=new T.Color();
        const levels=Array.from({length:rows+1},(_,j)=>radius.getPoint(j/rows));
        for(let j=0;j<=rows;j++){
          const v=j/rows, {x:r,y}=levels[j];
          for(let k=0;k<sides;k++){
            const a=k/sides*Math.PI*2, wrinkle=Math.sin(a*7+i+v*6), crumple=Math.sin(a*12-v*12+i*1.3);
            const ridge=.83+Math.abs(wrinkle)*.10+crumple*.039+Math.sin(a*3.0+v*14+i)*.075;
            const ox=.028*Math.sin(v*5.2+i)*v,oz=.023*Math.cos(v*5.7+i)*v;
            pos.push(ox+r*ridge*Math.cos(a),y+.014*Math.sin(a*6+v*11)*Math.sin(Math.PI*v),oz+r*ridge*Math.sin(a));
            shade.copy(darks[i%2]).lerp(darks[2],.48*Math.max(0,wrinkle)).lerp(darks[3],.40*Math.abs(crumple)).toArray(colors,colors.length);
            if(j<rows){
              const a=j*sides+k, b=j*sides+(k+1)%sides;
              indices.push(a,a+sides,b,b,a+sides,b+sides);
            }
          }
        }
        for(let j=1;j<sides-1;j++)indices.push(0,j,j+1,rows*sides,rows*sides+j+1,rows*sides+j);
        const g=new T.BufferGeometry();
        g.setAttribute('position',new T.Float32BufferAttribute(pos,3));g.setAttribute('color',new T.Float32BufferAttribute(colors,3));g.setIndex(indices);g.computeVertexNormals();
        return {g,lip:[.028*Math.sin(5.2+i),.507,.023*Math.cos(5.7+i)]};
      };
      const knotMaterial=K.mat(0x484149,{roughness:.53,metalness:.08});
      for(const [i,[x,z,sx,sy,sz,yaw]] of bagProfiles.entries()){
        const bag=K.group(x,.064,z,yaw,bags);bag.scale.set(sx,sy,sz);bag.name='Saco com pregas '+(i+1);
        const {g,lip}=bagForm(i);
        K.add(g,plasticBag,0,0,0,{parent:bag,cast:false});
        const knot=K.group(lip[0],lip[1],lip[2],0,bag);knot.name='Nó de plástico torcido';
        ellipsoid(knot,'',knotMaterial,[.045,.024,.028],.006,-.003,0,11,6);
        K.add(new T.TorusGeometry(.027,.009,5,12).rotateX(Math.PI/2),darker,0,-.011,0,{parent:knot,cast:false});
        for(const side of [-1,1]){
          const loop=new T.BufferGeometry();
          loop.setAttribute('position',new T.Float32BufferAttribute([
            0,0,0,side*.024,.026,.015,side*.076,.071,-.009,side*.054,.025,-.020,side*.082,.035,-.012,
            side*.026,.009,.017,side*.044,.036,-.006,side*.027,.015,-.013
          ],3));
          loop.setIndex([0,1,7,1,2,6,1,6,7,2,3,6,3,4,6,4,5,6,5,0,7,5,7,6]);loop.computeVertexNormals();
          K.add(loop,K.mat(0x403a40,{side:T.DoubleSide,roughness:.44,metalness:.10}),0,0,0,{parent:knot,cast:false});
        }
      }
      K.colR(13.85,-5.95,.42);K.colR(-14.1,-5.9,.3);

      const streetCans=K.group(0,0,0,0,sidewalkDetails);streetCans.name='Quarenta latas de alumínio na ladeira';
      const brushed=K.vcol({roughness:.43,metalness:.62,emissive:0x3c393a,emissiveIntensity:.14});
      const creaseCans=(geo,kind)=>{
        const p=geo.attributes.position;
        for(let i=0;i<p.count;i++){
          const x=p.getX(i),y=p.getY(i),z=p.getZ(i),uv=(y+.058)/.116,a=Math.atan2(z,x);
          const impact=Math.pow(Math.max(0,Math.cos(a+.62+uv*2.6)),2.4);
          const middle=Math.sin(Math.PI*T.MathUtils.clamp(uv,0,1));
          const buckle=kind<=1?.03*(kind+1):kind===2?.28:.46;
          const ripple=1-buckle*impact*middle+.058*kind*Math.sin(a*4+uv*17)*middle;
          p.setXYZ(i,x*ripple+y*.035*kind,y*(1-kind*.044)-middle*.010*(kind%2),z*ripple*(1-kind*.093)+middle*.007*kind);
        }
        geo.computeVertexNormals();return geo;
      };
      const canShape=kind=>{
        const brand=[0xd24745,0x8d9ca4,0x2b836a,0xd4a135][kind],accent=[0xffe0bd,0x52788b,0xb6d8aa,0xffedab][kind];
        const colored = [];
        const skin=shapeProfile([
          [.023,-.061],[.028,-.058],[.029,-.053],[.032,-.042],[.032,.031],[.030,.044],[.025,.054],[.027,.058],
          [.026,.061],[.023,.061],[.021,.056],[.020,.050],[.024,.041],[.026,.031],[.026,-.044],[.022,-.054],[0,-.054]
        ],18);
        colored.push([creaseCans(skin,kind),brand]);
        for(const [y,r] of [[.058,.0257],[-.057,.0266]]){
          const rim=new T.TorusGeometry(r,.0021,5,18).rotateX(Math.PI/2).translate(0,y,0);
          colored.push([creaseCans(rim,kind),0xc0c1bc]);
        }

        const makeDisc=(rad,y,hole=false)=>{
          const sh=new T.Shape();sh.absarc(0,0,rad,0,2*Math.PI,false);
          if(hole){
            const cut=new T.Path();cut.absellipse(.008,-.002,.0088,.006,.17,2*Math.PI+.17,true,.36);sh.holes.push(cut);
          }
          return new T.ShapeGeometry(sh,11).rotateX(-Math.PI/2).translate(0,y,0);
        };
        colored.push([creaseCans(makeDisc(.024,.055,true),kind),0xb4b4ab]);
        colored.push([creaseCans(makeDisc(.021,.034),kind),0x3f3a38]);
        colored.push([creaseCans(makeDisc(.024,-.058),kind),0xa4a5a0]);
        const tab=new T.TorusGeometry(.007,.0017,5,14).scale(1.42,.74,1).rotateX(-Math.PI/2).translate(-.007,.058,.001);
        colored.push([creaseCans(tab,kind),0xd3d1c2]);
        colored.push([creaseCans(new T.SphereGeometry(.0026,7,5).scale(1,.48,1).translate(-.003,.059,.001),kind),0xe4deca]);
        for(let stripe=0;stripe<2;stripe++){
          const band=new T.CylinderGeometry(.0328,.0328,stripe?.006:.016,18,1,true).translate(0,stripe?.002:-.021,0);
          colored.push([creaseCans(band,kind),accent]);
        }
        const mark=new T.CylinderGeometry(.0331,.0331,.016,4,1,true,.13,.7).rotateZ(.08).translate(0,.015,0);
        colored.push([creaseCans(mark,kind),accent]);
        return K.juntar(colored);
      };
      const canTypes=['Latas inteiras com lingueta','Latas com amassado leve','Latas vincadas no centro','Latas achatadas com rebaixo'];
      const designs=canTypes.map((name,i)=>({name,geometry:canShape(i),items:[]}));
      const orientation=new T.Euler(), canTurn=new T.Matrix4(), vertex=new T.Vector3();
      const surface=z=>{
        if(Math.abs(z+4.6)<.070 || Math.abs(z-8.4)<.070)return .085;
        if(z< -4.6 || z>8.4)return .063;
        if(trackCenters.some(track=>Math.abs(track-.026-z)<.017))return .053;
        return .021;
      };
      for(let i=0;i<40;i++){
        const x=-14+R()*28,z=-6+R()*15.5,yaw=R()*6,tilt=.10*Math.sin(i*2.27);
        const {geometry,items}=designs[i%designs.length], points=geometry.attributes.position;
        canTurn.makeRotationFromEuler(orientation.set(Math.PI/2,yaw,tilt));
        let supportY=-Infinity;
        for(let k=0;k<points.count;k++){
          vertex.fromBufferAttribute(points,k).applyMatrix4(canTurn);
          supportY=Math.max(supportY,surface(z+vertex.z)-vertex.y);
        }
        items.push([x,supportY+.0015,z,yaw,1,Math.PI/2,tilt]);
      }
      for(const {name,geometry,items} of designs){
        K.inst(geometry,brushed,items,{parent:streetCans,cast:false}).name=name;
      }
    }

    // ------------------------------------------------------------ bondinho número 10
    const startX=8.8,travel=.90,carY=.08;
    const bonde=D(K.group(startX,carY,trackZ)); bonde.name='Bondinho número 10';
    // Maquete aberta, com amarelo e azul nas superfícies maiores.
    const paint=K.mat(0xe8b333,{roughness:.51,metalness:.13});
    const goldTrim=K.mat(0xffcc57,{roughness:.51,metalness:.18});
    const enamel=K.mat(0x294862,{roughness:.53,metalness:.16});
    const underPaint=K.mat(0x2c3036,{roughness:.68,metalness:.34});
    const ironOn=K.mat(0x494247,{roughness:.60,metalness:.52});
    const wheelSteel=K.mat(0x989084,{roughness:.36,metalness:.85});
    const warmBrass=K.mat(0xbc914e,{roughness:.47,metalness:.59});
    const carWood=K.vcol({roughness:.77,metalness:.04});
    const bodyM=K.vcol({roughness:.56,metalness:.14});
    const attach=(parent)=>({parent,cast:false});
    const shoe=(parts,w,h,d,x,y,z,c,bevel=.012)=>
      parts.push([plankGeo(w,h,d,bevel).translate(x,y,z),c]);
    const lance=(parts,a,b,r,end,c,sides=7)=>parts.push([rod(a,b,r,end,sides),c]);
    const rimProfile = new T.LatheGeometry([
      [0,-.049],[.201,-.049],[.261,-.047],[.281,-.040],[.285,-.013],[.287,.018],
      [.301,.028],[.303,.043],[.291,.052],[.243,.051],[.215,.042],[0,.042]
    ].map(p=>new T.Vector2(...p)),20).rotateX(Math.PI/2);
    const ringProfile = new T.LatheGeometry([
      [.261,-.038],[.283,-.035],[.287,-.004],[.288,.018],[.283,.024],[.265,.024]
    ].map(p=>new T.Vector2(...p)),20).rotateX(Math.PI/2);
    const wheels = [], axleSpan=.552,wheelRadius=.287,wheelHeight=railTop+wheelRadius-carY;
    const gear = K.group(0,0,0,0,bonde);gear.name='Rodagem e duas estruturas de apoio';
    for(const x of [-2.56,2.56]){
      const truck=K.group(x,0,0,0,gear);truck.name=x<0?'Truque traseiro':'Truque dianteiro';
      const u=attach(truck),beams=[];
      shoe(beams,1.68,.178,.51,0,.49,0,0x34363c);
      shoe(beams,.41,.264,1.32,0,.48,0,0x303238);
      for(const s of [-1,1]){
        shoe(beams,1.57,.161,.165,0,.419,s*.429,0x49434a);
        shoe(beams,.81,.097,.18,0,.585,s*.363,0x4e4543);
        for (const gx of [-.48,.48]){
          lance(beams,[gx,.405,s*.448],[gx*.68,.580,s*.366],.045,.037,0x6e6561);
          K.cyl(.067,.067,.148,ironOn,gx,.525,s*.374,{...u},10);
          for(let r=0;r<4;r++)K.torus(.071,.007,ironOn,gx,.477+.022*r,s*.374,{...u,rx:Math.PI/2},5,10);
        }
      }
      K.merge(beams,bodyM,{parent:truck,cast:false}).name='Longarinas e travessas do truque';
      for(const dx of [-axleSpan,axleSpan]){
        K.cyl(.057,.057,1.21,ironOn,dx,wheelHeight,-.026,{...u,rx:Math.PI/2},10);
        for(const s of [-1,1]){
          const wheel=D(K.group(dx,wheelHeight,s*.5-.026,0,truck));
          wheel.name='Roda de aço com friso';wheels.push(wheel);
          const o=attach(wheel);
          K.add(rimProfile,underPaint,0,0,0,o);
          K.add(ringProfile,wheelSteel,0,0,0,o).name='Banda de rodagem';
          K.torus(.203,.014,ironOn,0,0,s*.054,o,5,18);
          K.cyl(.078,.080,.087,ironOn,0,0,s*.052,{...o,rx:Math.PI/2},13);
          K.cyl(.042,.053,.034,warmBrass,0,0,s*.108,{...o,rx:Math.PI/2},12);
          const spokes=[];
          for(let i=0;i<8;i++){
            const a=i*Math.PI/4,ux=Math.cos(a),uy=Math.sin(a);
            lance(spokes,[ux*.069,uy*.069,s*.061],[ux*.208,uy*.208,s*.056],.016,.020,0x81726b,6);
          }
          K.merge(spokes,bodyM,{parent:wheel,cast:false});
        }
      }
    }

    const baseCar = K.group(0,0,0,0,bonde);baseCar.name='Estrado, saias e estribos do bonde';
    const groundDeck=attach(baseCar),framing=[],boardBeams=[];
    K.add(plankGeo(7.98,.145,2.006,.034),woodDark,0,.694,0,groundDeck).name='Base de madeira';
    for(let i=0;i<18;i++){
      const x=(i-8.5)*.438;
      shoe(boardBeams,.420,.030,1.984,x,.778,0,[0x976e50,0x8a6048,0xa27b58][(i*7)%3]);
    }
    K.merge(boardBeams,carWood,{parent:baseCar,cast:false}).name='Tablado com dezoito tábuas';
    const skirt=K.group(0,0,0,0,bonde);skirt.name='Painéis amarelos e filetes azuis';
    for(const s of [-1,1]){
      const z=s*1.008,x0=-3.96;
      K.add(plankGeo(7.82,.380,.093,.026),paint,0,.696,z,attach(skirt));
      for(let i=0;i<8;i++){
        const x=(i-3.5)*.933;
        const inset=plankGeo(.838,.219,.030,.019);
        K.add(inset,goldTrim,x,.711,s*1.060,attach(skirt));
      }
      shoe(framing,8.03,.073,.088,0,.563,s*1.055,0x2a475e);
      shoe(framing,7.91,.052,.082,0,.861,s*1.056,0xe8aa30);
      shoe(framing,7.97,.030,.039,0,.608,s*1.096,0xc88437);
      shoe(framing,7.44,.071,.280,0,.323,s*1.174,0x664a3e);
      for(const d of [-.073,0,.073])
        shoe(framing,7.31,.015,.040,0,.366,s*1.174+d,0x9d7652);
      for(let i=0;i<7;i++){
        const x=x0+.62+i*1.104;
        lance(framing,[x,.316,s*1.267],[x,.548,s*.923],.026,.030,0x52463d);
      }
      K.sign('10',.392,.244,2.555*s,.735,s*1.080,{parent:skirt,ry:s>0?0:Math.PI,
        bg:'#edb43c',color:'#663530',size:102,font:'Impact, sans-serif',roughness:.62});
    }
    for(const s of [-1,1]){
      const x=s*4.012;
      shoe(framing,.242,.094,1.89,x,.669,0,0x444148,.022);
      shoe(framing,.237,.067,1.66,x+s*.051,.604,0,0x685750,.016);
      for(const z of [-.317,.317])lance(framing,[x,.652,z],[x-s*.397,.460,z],.040,.049,0x49404a);
    }
    K.merge(framing,bodyM,{parent:baseCar,cast:false}).name='Acabamentos e apoios dos estribos';

    const seats = K.group(0,0,0,0,bonde);seats.name='Salão aberto com oito bancos';
    const benchWood=[];
    for(let row=0;row<4;row++){
      shoe(benchWood,.096,.048,1.77,(row-1.5)*.107,1.209,0,
        [0xa8744a,0x98623e,0xb07d51,0xa57246][row],.009);
    }
    for(let row=0;row<3;row++){
      const y=1.413+row*.125,x=-.199-row*.015;
      shoe(benchWood,.045,.090,1.77,x,y,0,row%2?0x9b6442:0xaa764e,.010);
    }
    for(const z of [-.759,.759]){
      lance(benchWood,[.096,.788,z],[.136,1.183,z],.031,.027,0x725241);
      lance(benchWood,[-.138,.788,z],[-.245,1.721,z],.032,.028,0x725241);
      shoe(benchWood,.379,.063,.085,-.046,1.135,z,0x694a3c);
    }
    const seatPositions=Array.from({length:8},(_,i)=>[-3.134+i*.893,0,0]);
    K.inst(K.juntar(benchWood),carWood,seatPositions,{parent:seats,cast:false}).name='Bancos ripados de madeira';
    const sides=K.group(0,0,0,0,bonde);sides.name='Montantes laterais e alças de latão';
    const uprights=[],grips=[];
    for(const s of [-1,1])for(let i=0;i<=8;i++){
      const x=-3.64+i*.91,z=s*1.015;
      shoe(uprights,.072,1.850,.088,x,1.791,z,0xe2ac39,.018);
      shoe(uprights,.085,.052,.100,x,.891,z,0x876942);
      shoe(uprights,.095,.061,.108,x,2.703,z,0xd89832);
      if(i===0||i===8){
        lance(uprights,[x,.993,z+s*.052],[x,2.605,z+s*.052],.021,.019,0xa68a64);
      }else{
        grips.push([rod([x-.165,2.692,z-s*.056],[x-.165,2.562,z-s*.056],.009,.009,6),0x847256]);
        grips.push([new T.TorusGeometry(.054,.009,5,12)
          .scale(1,.78,1).translate(x-.165,2.512,z-s*.056),0xbda273]);
      }
    }
    K.merge(uprights,bodyM,{parent:sides,cast:false});
    K.merge(grips,bodyM,{parent:sides,cast:false});

    const topCar=K.group(0,0,0,0,bonde);topCar.name='Cobertura curva e armação interna';
    const canopyY=(x,z)=>3.156-.20*(z/1.176)**2-.067*(Math.abs(x)/4.17)**6;
    const shell=()=>{
      const xyz=[],uv=[],faces=[],segments=22,across=14;
      for(let i=0;i<=segments;i++){
        const x=(i/segments-.5)*8.39;
        for(let j=0;j<=across;j++){
          const u=j/across,z=(u-.5)*2.35;
          const width=1-.071*(Math.abs(x)/4.2)**7;
          xyz.push(x,canopyY(x,z),z*width);uv.push(i/segments,u);
        }
      }
      for(let i=0;i<segments;i++)for(let j=0;j<across;j++){
        const a=i*(across+1)+j,b=a+across+1;
        faces.push(a,a+1,b,b,a+1,b+1);
      }
      const g=new T.BufferGeometry();
      g.setAttribute('position',new T.Float32BufferAttribute(xyz,3));
      g.setAttribute('uv',new T.Float32BufferAttribute(uv,2));g.setIndex(faces);g.computeVertexNormals();
      return g;
    };
    const roofTex=K.canvasTex(256,128,(ctx,w,h)=>{
      const rng=K.rng(4842);
      ctx.fillStyle='#cfc2ab';ctx.fillRect(0,0,w,h);
      for(let i=0;i<1170;i++){
        const v=77+Math.floor(rng()*102);
        ctx.fillStyle=`rgba(${v},${v*.92},${v*.78},.20)`;
        ctx.fillRect(rng()*w,rng()*h,1+rng()*12,.50+rng()*1.59);
      }
      for(let x=13;x<w;x+=26){
        ctx.fillStyle='rgba(92,74,57,.19)';ctx.fillRect(x,0,1.1,h);
      }
    });
    const roofM=K.texMat(roofTex,{roughness:.83,relief:.27,side:T.DoubleSide,emissive:0x564b44,emissiveIntensity:.14});
    K.add(shell(),roofM,0,0,0,attach(topCar)).name='Teto arqueado de lona pintada';
    const cornices=[];
    for(const s of [-1,1]){
      const edge=Array.from({length:24},(_,i)=>{
        const x=(i/23-.5)*8.33,z=s*1.168;
        return [x,canopyY(x,z)-.035,z*(1-.071*(Math.abs(x)/4.2)**7)];
      });
      tube(edge,.048,enamel,{parent:topCar,cast:false,seg:28,rs:8});
      const rail=edge.map(([x,y,z])=>[x,y-.089,z*.951]);
      tube(rail,.025,paint,{parent:topCar,cast:false,seg:28,rs:6});
      lance(cornices,[-3.80,2.866,s*.987],[3.80,2.866,s*.987],.035,.035,0x9c7754);
    }
    for(let i=0;i<11;i++){
      const x=(i-5)*.759;
      const arch=[-1.03,-.70,-.36,0,.36,.70,1.03].map(z=>[x,canopyY(x,z)-.065,z]);
      tube(arch,.023,wood,{parent:topCar,cast:false,seg:10,rs:5});
    }
    for(let i=0;i<4;i++){
      const x=(i-1.5)*1.80;
      K.cyl(.106,.106,.038,underPaint,x,2.975,0,attach(topCar),12);
      K.lathe([[0,0],[.060,0],[.084,.042],[.061,.086],[0,.086]],
        K.mat(0xffdaac,{roughness:.54,emissive:0xffba72,emissiveIntensity:.83}),x,2.950,0,
        {...attach(topCar),rx:Math.PI},12);
    }
    K.merge(cornices,carWood,{parent:topCar,cast:false});

    const cabGroup = K.group(0,0,0,0,bonde);cabGroup.name='Duas cabeceiras e cabines do bonde';
    const windowGlass=new T.MeshStandardMaterial({color:0xb4c9d0,roughness:.22,metalness:.04,
      opacity:.30,transparent:true,depthWrite:false,side:T.DoubleSide});
    const polishedGlass=new T.MeshStandardMaterial({color:0xf5d5a2,roughness:.26,metalness:.13,
      opacity:.29,transparent:true,depthWrite:false,side:T.DoubleSide});
    const neutralLight=K.glow(0xffd79e,.53);
    const workLight=K.glow(0xffedbf,2.9),stopLight=K.glow(0xff413d,2.8);
    const tinyStop=K.glow(0xff2b32,2.0);
    const markerOff=K.mat(0x632e23,{roughness:.37,metalness:.14});
    const lamps=[],markers=[],lensShell=new T.SphereGeometry(.128,20,12).scale(1,1,.39);
    for(const s of [-1,1]){
      const cab=K.group(s*3.987,0,0,s*Math.PI/2,cabGroup);
      cab.name=s>0?'Cabine dianteira do bondinho':'Cabine traseira do bondinho';
      const o=attach(cab);
      K.add(plankGeo(1.969,.850,.181,.053),paint,0,1.285,0,o).name='Frente amarela arredondada';
      K.add(plankGeo(1.881,.129,.083,.018),enamel,0,.936,.106,o);
      K.add(plankGeo(1.872,.041,.040,.010),goldTrim,0,1.083,.112,o);
      K.add(plankGeo(1.947,.088,.121,.021),enamel,0,1.733,.080,o);
      K.add(plankGeo(1.888,.101,.092,.018),paint,0,2.652,.045,o);
      for(const p of [-1,1]){
        const side=K.group(p*.480,2.183,.032,0,cab);side.name='Para-brisa separado '+(p<0?'esquerdo':'direito');
        const o=attach(side),frame=[];
        K.add(plankGeo(.810,.824,.022,.043),windowGlass,0,0,.023,o);
        for(const q of [-1,1]){
          shoe(frame,.058,.879,.062,q*.416,0,.035,0x967047,.012);
          shoe(frame,.866,.063,.067,0,q*.432,.035,0xb88949,.014);
        }
        K.merge(frame,bodyM,{parent:side,cast:false});
        if(s>0){
          K.add(rod([p*.057,-.380,.091],[-p*.085,-.146,.092],.009,.007,7),ironOn,0,0,0,o);
          K.add(rod([-p*.148,-.186,.093],[-p*.068,-.134,.093],.009,.009,6),ironOn,0,0,0,o);
        }
        const trim=K.group(p*.887,1.236,.120,0,cab);
        for(const y of [-.12,.12])K.sphere(.020,warmBrass,0,y,0,{...attach(trim),s:[.74,1,.45]},8,6);
        K.add(rod([p*.938,1.013,-.020],[p*.967,1.577,-.146],.018,.016,7),warmBrass,0,0,0,o);
      }
      K.add(plankGeo(.081,.919,.108,.012),paint,0,2.19,.073,o);
      const sign=K.group(0,2.800,.099,0,cab);sign.name='Letreiro Santa Teresa';
      K.add(plankGeo(1.568,.273,.121,.031),underPaint,0,0,0,attach(sign));
      K.sign('SANTA TERESA',1.423,.179,0,0,.067,{parent:sign,bg:'#213244',color:'#ffe0a4',
        font:'Arial, sans-serif',size:53,w:512,h:92,neon:true,k:1.30});
      K.sign('10',.269,.212,.673,1.274,.108,{parent:cab,bg:'#eab539',color:'#4b3330',
        font:'Impact, sans-serif',size:93,w:128,h:104});
      const f=K.group(0,1.490,.117,0,cab);f.name=s>0?'Farol branco da frente':'Farol vermelho de cauda';
      const p=attach(f);
      K.lathe([[0,0],[.132,0],[.163,.038],[.159,.098],[.139,.120],[.122,.121],[.113,.069],[0,.067]],
        underPaint,0,0,0,{...p,rx:Math.PI/2},22);
      K.torus(.143,.010,warmBrass,0,0,.111,p,7,24);
      const core=K.add(lensShell,neutralLight,0,0,.094,p);core.name='Núcleo luminoso do farol';
      K.add(lensShell,polishedGlass,0,0,.116,p).scale.setScalar(.965);
      for(const offset of [-.060,-.030,.030,.060]){
        const span=Math.sqrt(.116*.116-offset*offset);
        K.add(rod([-span,offset,.153],[span,offset,.153],.0022,.0022,5),polishedGlass,0,0,0,p);
      }
      const halo=K.halo(0,0,.155,.56,s>0?0xffe7a5:0xff383d,0,f);
      halo.name='Halo do farol do bonde';
      lamps.push({s,core,halo});
      if(s<0){
        for(const side of [-1,1]){
          const mark=K.group(-3.94,1.501,side*1.039,side>0?-.38:Math.PI+.38,bonde);
          mark.name=side>0?'Lanterna traseira voltada para o posto':'Lanterna traseira lateral';
          const u=attach(mark);
          K.add(plankGeo(.166,.203,.091,.028),underPaint,0,0,0,u);
          const lamp=K.add(plankGeo(.109,.133,.031,.020),markerOff,0,0,.058,u);
          lamp.name='Lente vermelha de posição';
          const glow=K.halo(0,0,.075,.27,0xff2f36,0,mark);
          markers.push({lamp,glow});
        }
      }
    }
    const controlGroup=K.group(3.610,.786,0,0,bonde);
    controlGroup.name='Comando e volante do freio';
    const u=attach(controlGroup);
    K.add(plankGeo(.286,.703,.287,.024),ironOn,-.034,.372,-.555,u);
    K.add(plankGeo(.328,.089,.315,.018),underPaint,-.034,.731,-.555,u);
    K.cyl(.027,.037,.168,warmBrass,-.047,.841,-.582,u,9);
    K.add(rod([-.063,.916,-.564],[.141,1.016,-.495],.016,.013,8),warmBrass,0,0,0,u);
    K.sphere(.031,woodDark,.142,1.016,-.495,u,10,6);
    K.cyl(.044,.050,.093,ironOn,.028,.056,.545,u,11);
    K.cyl(.038,.040,.936,ironOn,.029,.513,.546,u,10);
    K.cyl(.065,.071,.102,underPaint,.029,.843,.546,u,12);
    const handwheel=D(K.group(.029,1.080,.546,0,controlGroup));handwheel.name='Volante giratório do freio';
    const hand=attach(handwheel);
    const wheelPaint=K.mat(0x9d3b31,{roughness:.53,metalness:.29});
    K.torus(.200,.024,wheelPaint,0,0,0,{...hand,rx:Math.PI/2},8,26);
    K.cyl(.059,.068,.043,warmBrass,0,0,0,hand,14);
    for(let i=0;i<4;i++){
      const a=i*Math.PI/2+.21;
      K.add(rod([0,-.004,0],[.184*Math.cos(a),0,.184*Math.sin(a)],.014,.012,7),wheelPaint,0,0,0,hand);
    }
    K.cyl(.022,.019,.096,warmBrass,.179,.047,.096,hand,9);
    K.cyl(.030,.030,.074,woodDark,.179,.089,.096,hand,9);
    const bell=D(K.group(3.497,2.776,.036,0,bonde));bell.name='Sino de latão com badalo';
    const bellMat=K.mat(0xaa793b,{roughness:.48,metalness:.63,side:T.DoubleSide});
    K.lathe([[0,0],[.052,0],[.067,-.045],[.082,-.108],[.115,-.161],[.142,-.183],
      [.144,-.195],[.126,-.197],[.105,-.179],[.091,-.157],[.067,-.096],[.052,-.038],[0,-.031]],
      bellMat,0,0,0,attach(bell),22);
    K.add(rod([0,-.028,0],[0,-.206,0],.012,.008,8),ironOn,0,0,0,attach(bell));
    K.sphere(.028,warmBrass,0,-.205,0,attach(bell),12,8);
    K.torus(.038,.009,warmBrass,0,.012,0,attach(bell),5,12);
    K.cyl(.027,.027,.124,ironOn,3.497,2.840,.036,attach(bonde),10);
    const foot=K.group(-3.50,.787,0,Math.PI,bonde);foot.name='Comando da cabine traseira';
    K.add(plankGeo(.268,.656,.254,.022),ironOn,.063,.327,-.550,attach(foot));
    K.add(plankGeo(.288,.078,.287,.014),underPaint,.063,.673,-.550,attach(foot));
    K.add(rod([.078,.718,-.551],[.198,.842,-.609],.017,.012,7),warmBrass,0,0,0,attach(foot));
    K.sphere(.027,woodDark,.201,.848,-.609,attach(foot),9,6);

    const garland=K.group(0,0,0,0,bonde);garland.name='Dezoito bandeirinhas do bondinho';
    const flags=[];
    const fY=x=>2.737-.093*Math.max(0,1-(x/4.06)**2);
    const strand=Array.from({length:18},(_,i)=>[(i/17-.5)*8.12,fY((i/17-.5)*8.12),1.148]);
    tube(strand,.008,K.mat(0xb29373,{roughness:.92}),{parent:garland,cast:false,seg:34,rs:5});
    for(let i=0;i<18;i++){
      const x=-3.956+i*.462,y=fY(x),length=.127+(i%4)*.018;
      const points=[
        x-.069,y,1.148,x+.068,y,1.148,x-.046,y-.072,1.168,
        x+.043,y-.075,1.171,x+(i%3-1)*.033,y-length,1.192
      ];
      const pennant=new T.BufferGeometry();
      pennant.setAttribute('position',new T.Float32BufferAttribute(points,3));
      pennant.setIndex([0,2,1,1,2,3,2,4,3]);pennant.computeVertexNormals();
      flags.push([pennant,[0xd84f78,0x5297a1,0xecca5b,0xb067b2,0x52a67e,0xe48154][i%6]]);
    }
    K.merge(flags,K.vcol({roughness:.92,side:T.DoubleSide,emissive:0x423139,emissiveIntensity:.25}),
      {parent:garland,cast:false}).name='Papel dobrado em seis cores';

    const wireY=x=>4.9-.05*Math.sin((x+45)/90*Math.PI);
    const collector=K.group(0,0,0,0,bonde);collector.name='Haste e coletor do fio aéreo';
    const poleBase=new T.Vector3(-2.740,3.218,0);
    K.add(plankGeo(.436,.092,.316,.020),ironOn,poleBase.x,3.178,0,attach(collector));
    K.cyl(.086,.105,.134,underPaint,poleBase.x,3.282,0,attach(collector),13);
    const pole=D(K.group(...poleBase.toArray(),0,collector));pole.name='Articulação do coletor';
    K.cyl(.027,.038,1.0,underPaint,0,.50,0,attach(pole),10);
    K.cyl(.013,.018,.88,ironOn,0,.51,.048,attach(pole),8);
    for(const q of [.16,.74])K.torus(.033,.006,warmBrass,0,q,0,{...attach(pole),rx:Math.PI/2},5,13);
    const head=D(K.group(0,0,0,0,collector));head.name='Sapata de contato do coletor';
    K.add(plankGeo(.307,.057,.122,.018),underPaint,0,-.044,0,attach(head));
    K.add(plankGeo(.268,.050,.047,.011),warmBrass,0,-.026,0,attach(head));
    K.sphere(.045,ironOn,0,-.066,0,{...attach(head),s:[1.0,.72,1.0]},10,7);
    const worldHead=new T.Vector3(),poleAxis=new T.Vector3(),up=new T.Vector3(0,1,0);
    const updateCollector=()=>{
      const x=bonde.position.x-4.49;
      worldHead.set(x,wireY(x)-.014,trackZ);
      bonde.updateWorldMatrix(true,false);
      head.position.copy(bonde.worldToLocal(worldHead));
      head.rotation.z=-bonde.rotation.z;
      poleAxis.copy(head.position).sub(poleBase);
      pole.scale.y=poleAxis.length()-.053;
      pole.quaternion.setFromUnitVectors(up,poleAxis.normalize());
    };

    const lightPatch=(x,color,scaleX,scaleZ)=>{
      const spot=K.pool(x,trackZ,.83,color,0,.071);
      spot.name='Reflexo do farol na rua';
      spot.scale.set(scaleX,1,scaleZ);spot.raycast=()=>{};
      return spot;
    };
    const warmPatch=lightPatch(startX+4.57,0xffe2a6,2.07,1.09);
    const redPatch=lightPatch(startX-4.55,0xff392e,1.63,.87);
    const patchWarm=new T.Color(0xffd089),patchRed=new T.Color(0xff332f);
    let brakeVersion=0,travelled=0;
    const brakePose=(move,progress,on,u)=>{
      travelled=move;bonde.position.x=startX-move;
      for(const wheel of wheels)wheel.rotation.z=move/wheelRadius;
      handwheel.rotation.y=progress*9;
      bell.rotation.z=.24*Math.sin(u*36)*(1-u);
      warmPatch.position.x=bonde.position.x+4.57;
      redPatch.position.x=bonde.position.x-4.55;
      for(const {s,core,halo} of lamps){
        core.material=on?(s>0?workLight:stopLight):neutralLight;
        halo.material.color.set(s>0?0xffe4ac:0xff333f).multiplyScalar(on?(s>0?.58:.72):0);
      }
      for(const {lamp,glow} of markers){
        lamp.material=on?tinyStop:markerOff;
        glow.material.color.set(0xff262c).multiplyScalar(on?.80:0);
      }
      warmPatch.material.color.copy(patchWarm).multiplyScalar(on?.39:0);
      redPatch.material.color.copy(patchRed).multiplyScalar(on?.43:0);
      updateCollector();
    };
    K.col(4.3,4.35,13.25,7.05);
    K.tick((dt,t)=>{
      bonde.rotation.z=Math.sin(t*.9+travelled*.65)*.0017;
      updateCollector();
    });
    K.tell('freio',live=>{
      const take=++brakeVersion;
      if(!live){brakePose(travel,1,true,1);return;}
      brakePose(0,0,false,0);
      K.anim(2.4,(e,u)=>{
        if(take===brakeVersion)brakePose(travel*e,e,u>.2,u);
      });
    },()=>{
      brakeVersion++;brakePose(0,0,false,0);
    });
    brakePose(0,0,false,0);

    // ------------------------------------------------------------ postes com rede aérea e lampiões
    const network=K.group();network.name='Rede aérea e postes da ladeira';
    const postPaint=K.mat(0x43564d,{roughness:.66,metalness:.39});
    const oxidized=K.mat(0x74645c,{roughness:.73,metalness:.44});
    const enamelInsulator=K.mat(0xc2ae9d,{roughness:.49,metalness:.064});
    const hoods=K.mat(0x515b51,{roughness:.68,metalness:.26});
    const lampMilk=new T.MeshStandardMaterial({color:0xffddb0,emissive:0xffb467,emissiveIntensity:1.24,
      opacity:.8,transparent:true,roughness:.58,depthWrite:false,side:T.DoubleSide});
    for(const [i,x] of [-12,-4,4,12].entries()){
      const g=K.group(x,0,9.62,0,network);g.name='Poste de ferro da ladeira '+(i+1);
      const o=attach(g);
      K.lathe([[0,0],[.158,0],[.170,.083],[.124,.111],[.119,.454],[.137,.478],[.105,.541],[0,.541]],
        postPaint,0,0,0,o,14).name='Base de ferro fundido';
      K.lathe([[0,.45],[.090,.45],[.082,.92],[.074,2.43],[.069,4.10],[.059,5.186],[.045,5.291],[0,5.302]],
        postPaint,0,0,0,o,12).name='Coluna afilada';
      for(const y of [.136,.418,.602,3.715,4.886])
        K.torus(y<.7?.112:.072,.009,oxidized,0,y,0,{...o,rx:Math.PI/2},6,14);
      for(const s of [-1,1])K.sphere(.019,oxidized,s*.115,.095,.031,{...o,s:[1,.77,1]},8,6);
      const beam=K.add(rod([0,5.073,.016],[0,4.964,trackZ-9.62],.040,.028,8),postPaint,0,0,0,o);
      beam.name='Braço sobre os trilhos';
      K.add(rod([0,4.348,-.030],[0,5.007,-2.11],.022,.018,7),postPaint,0,0,0,o);
      K.add(rod([0,5.128,-.051],[0,4.976,-3.51],.011,.009,6),oxidized,0,0,0,o);
      const pointZ=trackZ-9.62;
      K.cyl(.026,.026,.138,oxidized,0,wireY(x)+.076,pointZ,o,8);
      for(let j=0;j<3;j++)
        K.cyl(.047-j*.006,.040-j*.006,.023,enamelInsulator,0,wireY(x)+.087+j*.027,pointZ,o,11);
      const lamp=K.group(0,3.41,-.374,0,g);lamp.name='Lampião com armação e vidro';
      const parts=attach(lamp);
      tube([[0,.030,.374],[0,.349,.288],[0,.448,.066],[0,.330,-.008]],.033,postPaint,
        {parent:lamp,cast:false,seg:15,rs:6});
      K.lathe([[0,-.244],[.083,-.244],[.120,-.219],[.105,-.176]],
        hoods,0,0,0,parts,11);
      K.lathe([[.107,-.177],[.155,.124],[.149,.140]],lampMilk,0,0,0,parts,6);
      for(let j=0;j<6;j++){
        const a=j*Math.PI/3,ux=Math.cos(a),uz=Math.sin(a);
        K.add(rod([ux*.108,-.179,uz*.108],[ux*.153,.130,uz*.153],.013,.010,6),
          hoods,0,0,0,parts);
      }
      K.lathe([[.134,.132],[.166,.145],[.168,.164],[.103,.242],[.030,.266],[0,.270]],hoods,0,0,0,parts,12);
      K.halo(0,-.019,0,.46,0xffbb76,.43,lamp);
      K.pool(x,9.05,1.25,0xffbf76,.24);
      K.colR(x,9.62,.16);
    }
    const catenary=Array.from({length:31},(_,i)=>{
      const x=-45+i*3;return [x,wireY(x),trackZ];
    });
    tube(catenary,.011,ironOn,{parent:network,cast:false,seg:32,rs:5}).name='Fio aéreo com flecha';

    // ------------------------------------------------------------ largo do mirante (nível 1)
    const kiteAnchor = new T.Vector3(7.3, L1 + 1.18, -12.71);
    {
      const outlook = K.group(0, L1, 0); outlook.name = 'Equipamentos do mirante de Santa Teresa';
      const profile = (points, segments = 16) => new T.LatheGeometry(points.map(([r, y]) => new T.Vector2(r, y)), segments);
      const panel = (g, dimensions, material, x, y, z, r = .012) =>
        K.add(plankGeo(...dimensions, r), material, x, y, z, { parent: g, cast: false });
      const railZ = -12.78;
      const railing = K.group(0, 0, railZ, 0, outlook); railing.name = 'Guarda-corpo de ferro forjado';
      const weld = K.mat(0x334441, { roughness: .55, metalness: .46 });
      const castIron = K.mat(0x253335, { roughness: .57, metalness: .35 });
      const wornMetal = K.mat(0x585c4d, { roughness: .60, metalness: .44 });
      const stoneBeds = [-8.64, -7.40, -6.16, -4.92, -3.68, -2.44, -1.20, .04, 1.28, 2.52, 3.76, 5, 6.24, 7.48, 8.72];
      panel(railing,[18.78,.236,.424],stoneM,0,-.112,-.064,.032);
      const capBlocks = K.inst(plankGeo(1.214,.093,.41,.023),K.mat(0xffffff,{ roughness:.91 }),stoneBeds.map(x=>[x,.015,-.064]),{parent:railing,cast:false});
      capBlocks.name = 'Quinze pedras chanfradas no respaldo';
      const capTones = [0xc1a98b,0xae9781,0xb8a795,0xc9b69a,0xb29f86];
      stoneBeds.forEach((_,i)=>capBlocks.setColorAt(i,new T.Color(capTones[i%capTones.length])));
      for (const [y,w,h] of [[.185,.054,.05],[.833,.047,.036],[1.028,.095,.065]]) {
        panel(railing,[18.50,h,w],castIron,0,y,0,.012).name = 'Travessa contínua de ferro';
      }
      const postXs = Array.from({length:9},(_,i)=>-9.2+i*2.3);
      for (const x of postXs) {
        const post = K.group(x,0,0,0,railing); post.name = 'Pilar com placa de chumbamento e pináculo';
        panel(post,[.215,.027,.238],castIron,0,.075,0,.01);
        panel(post,[.153,.108,.148],weld,0,.135,0,.014);
        panel(post,[.113,.939,.119],castIron,0,.590,0,.013);
        for (const y of [.23,.805,.973]) panel(post,[.145,.044,.137],weld,0,y,0,.008);
        for (const dx of [-.071,.071]) for (const dz of [-.085,.085])
          K.cyl(.013,.016,.016,wornMetal,dx,.094,dz,{parent:post,cast:false},6);
        K.add(profile([[0,0],[.067,0],[.067,.024],[.044,.052],[.057,.077],[.050,.117],[.027,.145],[0,.159]],10),
          K.brass,0,1.053,0,{parent:post,cast:false});
      }
      const spindleCenters = [], medallions = [], collars = [];
      for (const x of postXs.slice(0,-1)) {
        for (let j=1;j<10;j++) {
          const u=x+j*.23;
          spindleCenters.push([u,.555,0,Math.PI/4]);
          collars.push([u,.259,0],[u,.759,0],[u,.894,0]);
        }
        medallions.push([x+.575,.548,0],[x+1.725,.548,0]);
      }
      K.inst(plankGeo(.031,.81,.031,.004),castIron,spindleCenters,{parent:railing,cast:false}).name='Setenta e duas lanças de ferro';
      K.inst(new T.CylinderGeometry(.026,.026,.036,6),weld,collars,{parent:railing,cast:false}).name='Anéis dos balaústres';
      const scrollPoints = (direction) => {
        const points=[];
        for (let i=0;i<=15;i++) {
          const t=i/15,a=-.8+t*Math.PI*1.68,r=.102*(1-t)+.019;
          points.push(new T.Vector3(direction*(.031+Math.cos(a)*r),Math.sin(a)*r*1.61,0));
        }
        return points;
      };
      for (const direction of [-1,1]) {
        const curve=new T.CatmullRomCurve3(scrollPoints(direction));
        K.inst(new T.TubeGeometry(curve,15,.012,5,false),weld,medallions,{parent:railing,cast:false}).name='Volutas dos medalhões';
      }
      for (const side of [-1,1]) {
        K.inst(rod([0,-.041,0],[side*.117,.060,0],.009),weld,medallions,{parent:railing,cast:false});
        K.inst(rod([0,.041,0],[side*.117,-.063,0],.009),weld,medallions,{parent:railing,cast:false});
      }
      K.inst(new T.OctahedronGeometry(.036,0).scale(1,1.47,.53),wornMetal,medallions,{parent:railing,cast:false});

      const tileBacking = K.texMat(mosaic(512,64,16,selaronMix,[2,1]),{roughness:.68});
      const benchBase = K.mat(0xa39075,{roughness:.91});
      for (const [i,x] of [-7.6,-.9,2.7].entries()) {
        const bench=K.group(x,0,-11.9,0,outlook); bench.name='Banco de azulejos '+(i+1);
        for (const dx of [-.62,.62]) {
          panel(bench,[.37,.07,.455],stoneM,dx,.040,0,.024);
          panel(bench,[.28,.283,.361],benchBase,dx,.216,0,.025);
          panel(bench,[.34,.073,.44],concrete,dx,.369,0,.018);
          for (const z of [-.184,.184]) panel(bench,[.193,.174,.014],stoneM,dx,.22,z,.013);
        }
        panel(bench,[1.87,.09,.556],tileGrout,0,.418,0,.017);
        panel(bench,[1.78,.009,.474],tileBacking,0,.463,0,.004);
        ceramic('Tesselas do assento',bench,0,.463,0,0,1.78,.466,24,6,i===1?reds:festa,true,-Math.PI/2);
        for (const side of [-1,1]) {
          ceramic('Faixa cerâmica lateral',bench,0,.421,side*.280,side===1?0:Math.PI,1.81,.063,25,1,i===1?reds:festa,false);
          ceramic('Extremidade de azulejos',bench,side*.934,.421,0,side*Math.PI/2,.48,.063,7,1,festa,false);
        }
        K.col(x-.9,-12.1,x+.9,-11.7,1);
        for (const offset of [-.45,.45]) K.slot(x+offset,-11.85,x+offset,-14,'sit',1);
      }

      const viewer = K.group(.8,0,-12.25,Math.PI,outlook); viewer.name = 'Binóculo panorâmico de moedas';
      const enamel = K.mat(0x2b6288,{roughness:.36,metalness:.42});
      const enamelDark = K.mat(0x1d4058,{roughness:.49,metalness:.39});
      const blackRubber = K.mat(0x191d22,{roughness:.79});
      const objective = K.mat(0x255f73,{roughness:.09,metalness:.46,emissive:0x123c51,emissiveIntensity:.22});
      const eyepiece = K.mat(0x4a4261,{roughness:.14,metalness:.39,emissive:0x30233d,emissiveIntensity:.14});
      K.add(profile([[0,0],[.156,0],[.173,.033],[.166,.057],[.12,.074],[.102,.137],[.090,.162],
        [.076,.25],[.065,.98],[.089,1.05],[.089,1.083],[.069,1.09],[0,1.09]]),
        enamel,0,0,0,{parent:viewer,cast:false}).name='Base torneada em aço esmaltado';
      for (const y of [.117,.176,.98,1.043]) K.cyl(.092,.092,.022,enamelDark,0,y,0,{parent:viewer,cast:false},14);
      for (let i=0;i<4;i++) {
        const a=i*Math.PI*.5+.78;
        K.cyl(.017,.021,.02,steel,.129*Math.cos(a),.058,.129*Math.sin(a),{parent:viewer,cast:false},6);
      }
      for(const s of [-1,1]) {
        const xx=s*.152;
        K.add(rod([s*.050,1.026,0],[xx,1.177,0],.028,.033,9),enamel,0,0,0,{parent:viewer,cast:false});
        K.cyl(.035,.035,.022,steel,xx+s*.022,1.177,0,{parent:viewer,rz:Math.PI/2,cast:false},12);
        K.cyl(.017,.017,.027,enamelDark,xx+s*.033,1.177,0,{parent:viewer,rz:Math.PI/2,cast:false},8);
      }
      const head=K.group(0,1.245,.005,0,viewer); head.rotation.x=-.057;
      head.name='Cabeçote com dois pares de lentes recuadas';
      panel(head,[.304,.175,.20],enamel,0,0,0,.046);
      panel(head,[.146,.075,.013],enamelDark,0,-.019,-.102,.011);
      const barrel=profile([[0,0],[.054,0],[.072,.034],[.081,.124],[.086,.147],[.084,.173],
        [.072,.173],[.069,.151],[.066,.127],[0,.115]]).rotateX(Math.PI/2);
      const lip=profile([[.059,0],[.072,0],[.074,.008],[.071,.022],[.059,.022],[.056,.012],[.059,0]],16).rotateX(Math.PI/2);
      for (const s of [-1,1]) {
        const x=s*.089;
        K.add(barrel,enamel,x,.014,.055,{parent:head,cast:false});
        K.add(lip,castIron,x,.014,.203,{parent:head,cast:false});
        K.add(new T.SphereGeometry(.062,16,8).scale(1,1,.23),objective,x,.014,.185,{parent:head,cast:false}).name='Lente objetiva azul';
        K.add(lip,blackRubber,x,.018,-.101,{parent:head,ry:Math.PI,cast:false});
        K.add(new T.SphereGeometry(.049,14,7).scale(1,1,.21),eyepiece,x,.018,-.104,{parent:head,cast:false}).name='Lente ocular violeta';
        K.box(.0018,.022,.0018,steel,x+.037,.044,.197,{parent:head,rz:.53,cast:false});
      }
      const meter=K.group(0,.919,-.059,Math.PI,viewer); meter.name='Moedeiro com fenda e inscrição';
      panel(meter,[.094,.159,.033],enamel,0,0,0,.016);
      panel(meter,[.072,.096,.018],steel,0,.029,.02,.009);
      panel(meter,[.042,.014,.010],blackRubber,0,.040,.033,.003);
      K.sign('VISTA',.064,.034,0,-.032,.028,{parent:meter,bg:'#325e79',color:'#f9edd7',size:68,font:'sans-serif'});
      K.colR(.8,-12.25,.15,1);
      K.slot(.8,-11.7,.8,-14,'view',1);

      const popcornCart=K.group(3.8,0,-8.6,.2,outlook); popcornCart.name='Carrinho de pipoca listrado';
      const cartRed=K.mat(0xb92f38,{roughness:.38,metalness:.18});
      const cartWhite=K.mat(0xf2dfbd,{roughness:.45});
      const trolleyMetal=K.mat(0x9f9c8f,{roughness:.39,metalness:.62});
      const brassRed=K.mat(0x7b2725,{roughness:.53,metalness:.24});
      const glass=K.mat(0xa6e2df,{roughness:.14,opacity:.24,transparent:true,depthWrite:false,side:T.DoubleSide,metalness:.1});
      const rubber=K.mat(0x242326,{roughness:.96});
      panel(popcornCart,[.91,.596,.548],cartRed,0,.646,0,.034);
      for (const y of [.355,.956,1.003]) panel(popcornCart,[.959,.041,.597],y>.97?trolleyMetal:brassRed,0,y,0,.012);
      for (const s of [-1,1]) {
        for (let i=0;i<5;i++) panel(popcornCart,[.086,.44,.011],cartWhite,(i-2)*.170,.647,s*.280,.003);
        for (let i=0;i<3;i++) panel(popcornCart,[.011,.44,.078],cartWhite,s*.46,.647,(i-1)*.160,.003);
        for (const dx of [-.421,.421]) K.box(.032,.551,.027,brassRed,dx,.645,s*.292,{parent:popcornCart,cast:false});
        K.add(rod([s*.384,.331,.192],[s*.384,.082,.237],.017),trolleyMetal,0,0,0,{parent:popcornCart,cast:false});
        panel(popcornCart,[.075,.036,.083],rubber,s*.384,.058,.237,.009);
      }
      K.cyl(.032,.032,1.11,trolleyMetal,0,.218,-.074,{parent:popcornCart,rz:Math.PI/2,cast:false},8);
      const treads = [];
      for (const s of [-1,1]) {
        const wheel=K.group(s*.501,.218,-.074,s*Math.PI/2,popcornCart); wheel.name='Roda raiada com pneu';
        K.add(new T.TorusGeometry(.168,.038,7,24),rubber,0,0,0,{parent:wheel,cast:false});
        K.add(new T.TorusGeometry(.138,.014,6,24),trolleyMetal,0,0,.008,{parent:wheel,cast:false});
        for (let i=0;i<8;i++) {
          const a=i*Math.PI/4;
          K.add(rod([Math.cos(a)*.033,Math.sin(a)*.033,.019],[Math.cos(a)*.139,Math.sin(a)*.139,.005],.007),
            trolleyMetal,0,0,0,{parent:wheel,cast:false});
        }
        K.cyl(.039,.045,.058,brassRed,0,0,.013,{parent:wheel,rx:Math.PI/2,cast:false},12);
        K.cyl(.023,.023,.025,steel,0,0,.051,{parent:wheel,rx:Math.PI/2,cast:false},8);
        treads.length=0;
        for(let i=0;i<24;i++) {
          const a=i*Math.PI/12;
          treads.push([Math.sin(a)*.205,Math.cos(a)*.205,0,0,1,0,-a]);
        }
        K.inst(new T.BoxGeometry(.018,.008,.047),rubber,treads,{parent:wheel,cast:false});
      }
      tube([[-.31,.84,.27],[-.31,.87,.47],[-.24,.883,.51],[.24,.883,.51],[.31,.87,.47],[.31,.84,.27]],
        .014,trolleyMetal,{parent:popcornCart,cast:false,seg:13,rs:6}).name='Alça de condução';
      const cabinet=K.group(0,0,0,0,popcornCart); cabinet.name='Vitrine ventilada com panela e pipoca';
      panel(cabinet,[.757,.036,.493],trolleyMetal,0,1.027,0);
      panel(cabinet,[.747,.049,.486],cartRed,0,1.506,0);
      for (const s of [-1,1]) {
        for (const dx of [-.345,.345]) K.box(.031,.46,.031,trolleyMetal,dx,1.265,s*.22,{parent:cabinet,cast:false});
        K.add(new T.PlaneGeometry(.663,.433),glass,0,1.265,s*.221,{parent:cabinet,cast:false});
        K.add(new T.PlaneGeometry(.411,.433),glass,s*.346,1.265,0,{parent:cabinet,ry:Math.PI/2,cast:false});
        panel(cabinet,[.69,.014,.019],trolleyMetal,0,1.125,s*.222,.004);
      }
      panel(cabinet,[.65,.035,.397],trolleyMetal,0,1.063,0,.01);
      for (const s of [-1,1]) {
        panel(cabinet,[.031,.062,.028],brassRed,-.349,1.22+s*.112,.228,.008);
        panel(cabinet,[.104,.013,.025],steel,s*.083,1.32,.231,.005);
      }
      const kernels=[], kernelColors=[];
      for(let i=0;i<60;i++) {
        const x=(R()-.5)*.581, h=R(), z=(R()-.5)*.351;
        const pile=Math.max(0,1-Math.hypot(x/.31,z/.2));
        kernels.push([x,1.088+h*.122*pile,z,i*.89,[.025,.019,.021],i*.51]);
        kernelColors.push(new T.Color([0xffe8a2,0xffdb76,0xfaf0c4,0xfff6d1,0xd59a51][i%5]));
      }
      const kernelShape=new T.IcosahedronGeometry(1,1);
      const kP=kernelShape.attributes.position;
      for(let i=0;i<kP.count;i++) {
        const x=kP.getX(i),y=kP.getY(i),z=kP.getZ(i),bulge=1+.16*Math.cos(4*x+3*y)*Math.cos(5*z);
        kP.setXYZ(i,x*bulge,y*bulge,z*bulge);
      }
      kernelShape.computeVertexNormals();
      const pile=K.inst(kernelShape,K.mat(0xffffff,{roughness:.82}),kernels,{parent:cabinet,cast:false});
      pile.name='Sessenta grãos individuais de pipoca';
      kernelColors.forEach((c,i)=>pile.setColorAt(i,c));
      const kettle=K.group(-.132,1.281,-.059,0,cabinet); kettle.name='Panela basculante suspensa';
      K.add(profile([[0,0],[.077,0],[.106,.023],[.124,.076],[.13,.088],[.116,.088],[.105,.05],[.075,.027],[0,.027]],14),
        trolleyMetal,0,0,0,{parent:kettle,cast:false});
      K.cyl(.128,.118,.013,trolleyMetal,0,.103,0,{parent:kettle,rz:-.09,cast:false},14);
      K.sphere(.024,brassRed,0,.124,0,{parent:kettle,cast:false},8,6);
      K.add(rod([.113,.064,0],[.219,.12,.078],.011),trolleyMetal,0,0,0,{parent:kettle,cast:false});
      K.add(rod([.194,.107,.060],[.239,.13,.098],.019),brassRed,0,0,0,{parent:kettle,cast:false});
      K.add(rod([-.090,.041,-.03],[-.205,.185,-.114],.015),trolleyMetal,0,0,0,{parent:kettle,cast:false});
      const scoop=K.group(.20,1.09,.097,.49,cabinet); scoop.name='Pá de servir';
      K.add(new T.CylinderGeometry(.047,.037,.089,12,1,true,0,Math.PI).rotateX(Math.PI/2),
        K.mat(0xa9a9a2,{roughness:.40,metalness:.49,side:T.DoubleSide}),0,.019,.005,{parent:scoop,ry:Math.PI,cast:false});
      K.add(rod([0,.022,-.015],[0,.039,-.099],.009),brassRed,0,0,0,{parent:scoop,cast:false});
      const sign=K.group(0,1.615,.267,0,popcornCart); sign.name='Letreiro esmaltado PIPOCA';
      panel(sign,[.65,.157,.047],brassRed,0,0,0,.023);
      K.sign('PIPOCA',.6,.130,0,0,.025,{parent:sign,bg:'#ffd65f',color:'#ab2834',size:83,font:'Impact, sans-serif'});

      const shade=K.group(.265,0,-.17,0,popcornCart); shade.name='Guarda-sol de lona com oito gomos';
      K.cyl(.014,.021,1.43,trolleyMetal,0,1.644,0,{parent:shade,cast:false},8);
      for(const y of [1.011,1.459,2.118]) K.cyl(.026,.026,.041,brassRed,0,y,0,{parent:shade,cast:false},8);
      const canopyColors=[0xf6b73d,0xe85a46].map(color=>K.mat(color,{roughness:.84,side:T.DoubleSide}));
      const canopyPoint=(j,u,r)=>{
        const a=(j+u)*Math.PI/4;
        const radius=(.615+.025*Math.sin(Math.PI*u))*r;
        return [Math.cos(a)*radius,2.554-.286*Math.pow(r,1.5)+.052*r*Math.sin(Math.PI*u),Math.sin(a)*radius];
      };
      for (let j=0;j<8;j++) {
        const p=[], idx=[], edge=[];
        for (let r=0;r<=5;r++) for(let i=0;i<=5;i++) {
          p.push(...canopyPoint(j,i/5,Math.max(.004,r/5)));
          if(r&&i) {
            const a=r*6+i;
            idx.push(a,a-1,a-7,a,a-7,a-6);
          }
          if(r===5) edge.push(canopyPoint(j,i/5,1));
        }
        const geometry=new T.BufferGeometry();
        geometry.setAttribute('position',new T.Float32BufferAttribute(p,3)); geometry.setIndex(idx); geometry.computeVertexNormals();
        K.add(geometry,canopyColors[j%2],0,0,0,{parent:shade,cast:false});
        tube(edge,.008,cartWhite,{parent:shade,cast:false,seg:7,rs:5});
        tube([canopyPoint(j,0,.04),canopyPoint(j,0,.35),canopyPoint(j,0,.72),canopyPoint(j,0,1)],
          .008,trolleyMetal,{parent:shade,cast:false,seg:7,rs:5});
        const lip=[];
        for(let i=0;i<6;i++) {
          const [x,y,z]=edge[i], drop=.034+.039*Math.sin(i*Math.PI/5);
          lip.push(x,y,z,x,y-drop,z);
        }
        const apron=new T.BufferGeometry();
        apron.setAttribute('position',new T.Float32BufferAttribute(lip,3));
        apron.setIndex([0,1,2,2,1,3,2,3,4,4,3,5,4,5,6,6,5,7,6,7,8,8,7,9,8,9,10,10,9,11]);
        apron.computeVertexNormals();
        K.add(apron,canopyColors[(j+1)%2],0,0,0,{parent:shade,cast:false});
      }
      K.sphere(.031,brassRed,0,2.558,0,{parent:shade,cast:false},10,6);
      K.col(3.3,-9,4.3,-8.2,1);

      for (const [i,[x,z]] of [[-8.4,-9.7],[1.4,-8.0]].entries()) {
        const lamp=K.lamppost(x,z,{y:L1,h:3,lv:1,light:false});
        lamp.name='Lampião de quatro faces '+(i+1);
        lamp.position.y=0;
        outlook.add(lamp);
        panel(lamp,[.30,.081,.30],stoneM,0,.032,0,.018);
        panel(lamp,[.233,.026,.233],castIron,0,.086,0,.012);
        for(const dx of [-.08,.08]) for(const dz of [-.08,.08])
          K.cyl(.012,.014,.012,weld,dx,.104,dz,{parent:lamp,cast:false},6);
        for(const y of [.15,.274,2.815,2.958])
          K.cyl(y>2?.062:.092,y>2?.06:.089,.018,weld,0,y,0,{parent:lamp,cast:false},8);
        for(const s of [-1,1]) {
          K.box(.215,.016,.012,castIron,0,3.13,s*.112,{parent:lamp,cast:false});
          K.box(.012,.016,.215,castIron,s*.112,3.13,0,{parent:lamp,cast:false});
        }
        K.add(profile([[0,0],[.036,0],[.036,.031],[.022,.043],[.031,.066],[.017,.089],[0,.109]],8),
          K.brass,0,3.415,0,{parent:lamp,cast:false});
      }

      const potMat=K.mat(0xcfba9b,{roughness:.83});
      const potTrim=K.mat(0x978366,{roughness:.83});
      const planterProfile=profile([[0,0],[.151,0],[.175,.027],[.171,.062],[.185,.083],[.197,.177],
        [.218,.283],[.253,.328],[.281,.332],[.288,.369],[.278,.401],[.250,.404],[.239,.364],[.228,.319]],14);
      const foliageMat=K.vcol({side:T.DoubleSide,roughness:.74});
      const leaf=new T.BufferGeometry();
      leaf.setAttribute('position',new T.Float32BufferAttribute([
        0,0,0,-.46,.32,.06,0,.37,.22,.46,.32,.06,-.32,.69,.05,0,.72,.17,.32,.69,.05,0,1,-.16
      ],3)); leaf.setIndex([0,2,1,0,3,2,1,2,4,2,5,4,2,6,5,2,3,6,4,5,7,5,6,7]); leaf.computeVertexNormals();
      const leaves=[0x2b5940,0x3e794b,0x426e3b,0x518048,0x69964e,0x405d38];
      for (const [i,[x,z]] of [[-8.7,-12.2],[8.7,-12.2],[-1.6,-12.3],[5.2,-12.3]].entries()) {
        const pot=K.group(x,0,z,6*R(),outlook); pot.name='Floreira canelada '+(i+1);
        K.add(planterProfile,potMat,0,0,0,{parent:pot,cast:false});
        for (const [radius,y] of [[.182,.065],[.269,.340],[.276,.376]]) {
          K.add(new T.TorusGeometry(radius,.0065,5,20).rotateX(Math.PI/2),potTrim,0,y,0,{parent:pot,cast:false});
        }
        K.cyl(.238,.232,.031,M.soil,0,.354,0,{parent:pot,cast:false},14);
        const ribs=[];
        for(let j=0;j<14;j++) {
          const a=j*Math.PI/7,b=[Math.cos(a),Math.sin(a)];
          ribs.push([rod([b[0]*.184,.095,b[1]*.184],[b[0]*.220,.293,b[1]*.220],.008,.012,5),j%2?0xb2a389:0xd4bea0]);
        }
        K.merge(ribs,K.vcol({roughness:.86}),{parent:pot,cast:false}).name='Caneluras moldadas';
        const branchParts=[], blades=[], blossoms=[], centers=[];
        for (let j=0;j<5;j++) {
          const radius=.2+R()*.08, cx=(R()-.5)*.225, cy=.55+R()*.18, cz=(R()-.5)*.225;
          const angle=j*2.4;
          const branch=new T.Vector3(cx+Math.cos(angle)*radius*.47,cy,cz+Math.sin(angle)*radius*.47);
          branchParts.push([rod([0,.358,0],branch.toArray(),.010,.004,5),0x555139]);
          for (let k=0;k<11;k++) {
            const a=angle+k*2.39, t=.36+.056*k;
            const pt=new T.Vector3(Math.cos(a)*.031,0,Math.sin(a)*.031).addScaledVector(branch,t);
            pt.y+=(1-t)*.356;
            const geo=leaf.clone().scale(.059+.029*(k%3),.104+.020*(k%4),.07);
            geo.applyMatrix4(new T.Matrix4().makeRotationFromEuler(new T.Euler(-.72-(k%4)*.16,a,-.20+(k%3)*.18,'YXZ')));
            blades.push([geo.translate(...pt.toArray()),leaves[(k+j*3)%leaves.length]]);
          }
          const a=angle+.7;
          for(let k=0;k<5;k++) {
            const t=a+k*Math.PI*.4;
            blossoms.push([branch.x+.025*Math.cos(t),branch.y+.016,branch.z+.025*Math.sin(t),-t,[.031,.015,.019]]);
          }
          centers.push([branch.x,branch.y+.024,branch.z,0,.013]);
        }
        K.merge(branchParts,foliageMat,{parent:pot,cast:false});
        K.merge(blades,foliageMat,{parent:pot,cast:false}).name='Cinquenta e cinco folhas com nervura elevada';
        const budShape=new T.IcosahedronGeometry(1,0);
        K.inst(budShape,K.mat(i%2?0xf19b76:0xcd6792,{roughness:.73}),blossoms,{parent:pot,cast:false});
        K.inst(budShape,K.mat(0xf7c464,{roughness:.78}),centers,{parent:pot,cast:false});
        K.colR(x,z,.27,1);
      }

      const bamboo=K.mat(0xb5a068,{roughness:.83});
      const bambooEnd=K.mat(0x88764c,{roughness:.86});
      const cordage=K.mat(0xb6a483,{roughness:.90});
      for(const [i,x] of [-7.5,-.8,6].entries()) {
        const mast=K.group(x,0,-7.3,0,outlook); mast.name='Mastro de bambu amarrado '+(i+1);
        panel(mast,[.183,.052,.183],stoneM,0,.022,0,.019);
        K.cyl(.060,.070,.183,weld,0,.119,0,{parent:mast,cast:false},9);
        for(let j=0;j<5;j++) {
          const lo=.153+j*.665, bottom=.052-j*.0034, top=bottom-.0032;
          const stemGeometry=new T.CylinderGeometry(top,bottom,.68,9,1,j===4);
          K.add(stemGeometry,bamboo,0,lo+.334,0,{parent:mast,cast:false});
          K.cyl(top+.006,top+.004,.028,bambooEnd,0,lo+.656,0,{parent:mast,cast:false},9);
        }
        K.add(profile([[0,0],[.034,0],[.033,.127],[.025,.128],[.025,.013],[0,.013]],9),
          bambooEnd,0,3.375,0,{parent:mast,cast:false}).name='Boca oca do colmo';
        for(const y of [.226,2.731,3.267,3.352]) {
          const wraps=[];
          for(let j=0;j<3;j++) wraps.push([0,y+j*.011,0]);
          K.inst(new T.TorusGeometry(y<1?.052:.041,.008,5,12).rotateX(Math.PI/2),cordage,wraps,{parent:mast,cast:false});
          tube([[0,y,.041],[.038,y+.047,.061],[.050,y+.011,.064],[.016,y-.043,.061]],
            .0065,cordage,{parent:mast,cast:false,seg:6,rs:5});
        }
        K.colR(x,-7.3,.1,1);
      }
    }
    // ------------------------------------------------------------ palmeiras-imperiais e mangueiras
    const grove=K.group();grove.name='Árvores de Santa Teresa';
    const bark=K.vcol({roughness:.91,metalness:0});
    const liveLeaf=K.vcol({side:T.DoubleSide,roughness:.79,metalness:0,emissive:0x243526,emissiveIntensity:.25});
    const flowerLeaf=K.vcol({side:T.DoubleSide,roughness:.82,emissive:0x322e24,emissiveIntensity:.22});
    const spruce=new T.Color(0x305838), leek=new T.Color(0x628646), sap=new T.Color(0x9bac60);
    const Z_AXIS=new T.Vector3(0,0,1);
    const Y_AXIS=new T.Vector3(0,1,0);
    const vec=([x,y,z])=>new T.Vector3(x,y,z);
    // Seção orgânica de um ramo. Os raios e as tonalidades variam ao longo do mesmo eixo.
    const woodyTube=(waypoints,radii,steps,sides,paint)=>{
      const curve=new T.CatmullRomCurve3(waypoints.map(vec),false,'catmullrom',.47);
      const frames=curve.computeFrenetFrames(steps,false);
      const vertices=[],indices=[],colors=[],col=new T.Color();
      const point=new T.Vector3();
      for(let i=0;i<=steps;i++){
        const u=i/steps, mid=curve.getPointAt(u), rr=u*(radii.length-1), lo=Math.min(radii.length-2,Math.floor(rr));
        const radius=T.MathUtils.lerp(radii[lo],radii[lo+1],rr-lo);
        for(let j=0;j<sides;j++){
          const phase=j/sides*Math.PI*2;
          const crease=1+.091*Math.sin(5*phase+u*6)+.048*Math.cos(9*phase-u*8.1);
          const r=radius*crease;
          point.copy(mid).addScaledVector(frames.normals[i],r*Math.cos(phase)).addScaledVector(frames.binormals[i],r*Math.sin(phase));
          vertices.push(...point.toArray());
          paint(u,phase,col).toArray(colors,colors.length);
          const a=i*sides+j,b=i*sides+(j+1)%sides;
          if(i<steps)indices.push(a,b,a+sides,b,b+sides,a+sides);
        }
      }
      for(let k=1;k<sides-1;k++)indices.push(0,k+1,k,steps*sides,steps*sides+k,steps*sides+k+1);
      const g=new T.BufferGeometry();
      g.setAttribute('position',new T.Float32BufferAttribute(vertices,3));
      g.setAttribute('color',new T.Float32BufferAttribute(colors,3));g.setIndex(indices);g.computeVertexNormals();
      return g;
    };
    const leafBlade=(width,length,bow,tears=false)=>{
      const profiles=tears?[0,.17,.27,.31,.40,.52,.55,.64,.73,.78,.89,1]:[0,.24,.52,.77,1];
      const pts=[],ind=[];
      for(const [i,t] of profiles.entries()){
        const span=Math.pow(Math.max(.007,Math.sin(t*Math.PI)),.79)*width*.5;
        const dip=Math.sin(t*Math.PI)*bow-(t*t)*bow*.79;
        const splitA=tears&&(i===2||i===5||i===8)?.48:1;
        const splitB=tears&&(i===3||i===6||i===9)?.52:1;
        pts.push(-span*splitA,dip-.14*span,t*length,0,dip+.22*span,t*length,span*splitB,dip-.16*span,t*length);
        if(i){
          const a=(i-1)*3,b=i*3;
          ind.push(a,b,a+1,a+1,b,b+1,a+1,b+1,a+2,a+2,b+1,b+2);
        }
      }
      const geo=new T.BufferGeometry();geo.setAttribute('position',new T.Float32BufferAttribute(pts,3));
      geo.setIndex(ind);geo.computeVertexNormals();return geo;
    };
    const liftLeaf=(shape,from,toward,sx,sy,sz,roll=0)=>{
      const forward=toward.clone().normalize(), side=new T.Vector3().crossVectors(Y_AXIS,forward);
      if(side.lengthSq()<.0001)side.crossVectors(Z_AXIS,forward);
      side.normalize().applyAxisAngle(forward,roll);
      const normal=forward.clone().cross(side).normalize();
      const m=new T.Matrix4().makeBasis(side.multiplyScalar(sx),normal.multiplyScalar(sy),forward.multiplyScalar(sz)).setPosition(from);
      return shape.clone().applyMatrix4(m);
    };
    const paleBark=new T.Color(0x9b9a85), trunkScar=new T.Color(0x6d7565), warmBark=new T.Color(0x6e503d), deepBark=new T.Color(0x514136);
    const radial=(x,y,z,angle)=>new T.Vector3(Math.cos(angle)*x,y,Math.sin(angle)*z);
    const palmLeaf=leafBlade(.105,.86,.115);
    const leafTint=[0x497642,0x618c42,0x7e9d4f,0x3e663c,0x749248,0x567d3d];
    let palmsMade=0;
    const palm=(x,z,y0,h,lean=0,burial=.4)=>{
      const rngAngle=R()*6;
      const i=++palmsMade,random=K.rng(7140+i*287);
      const g=K.group(x,y0,z,rngAngle,grove);g.name='Palmeira-imperial '+i;
      const drift=-Math.sin(lean)*h*.87;
      const stepCount=Math.ceil((h+burial)*9.2);
      const trunk=woodyTube([
        [0,-burial,0],[.009,.56,.024],[drift*.17,h*.29,.038],[drift*.47,h*.59,.096],[drift,h,-.028]
      ],[.345,.228,.205,.196,.202,.172],stepCount,11,(u,a,c)=>{
        const band=Math.pow(.5+.5*Math.cos(u*stepCount*.91),11);
        return c.copy(paleBark).lerp(trunkScar,band*.78).multiplyScalar(.91+.10*Math.sin(a*6+u*26)+.05*Math.cos(a*2-u*8.4));
      });
      K.add(trunk,bark,0,0,0,{parent:g,cast:false}).name='Estipe cinza anelado';
      const tendril=K.group(drift,h,-.028,0,g);tendril.name='Bainha verde no topo do estipe';
      const top=woodyTube([[0,-.09,0],[.02,.25,0],[.024,.57,-.017],[.045,.85,.009]],
        [.182,.213,.203,.181,.132],18,14,(u,a,c)=>c.copy(spruce).lerp(sap,.29+u*.32+Math.sin(a*6.7)*.11));
      K.add(top,liveLeaf,0,0,0,{parent:tendril,cast:false});
      const clusters=[];
      for(let k=0;k<3;k++){
        const a=k*Math.PI*2/3+.4;
        const hook=radial(.32,.298,.32,a);
        const florets=[];
        for(let j=0;j<14;j++){
          const p=hook.clone().add(radial(.09+.066*random(),-.15*random(),.09+.065*random(),j*2.39));
          florets.push([p.x,p.y,p.z,random()*6,[.032,.046,.031]]);
        }
        for(const [px,py,pz] of florets)clusters.push([new T.SphereGeometry(.03,5,4).scale(.88,1.37,.88).translate(px,py,pz),k%2?0x8e873c:0xb2a054]);
        clusters.push([rod([.07*Math.cos(a),.46,.07*Math.sin(a)],hook.toArray(),.012,.008,5),0xa0a25d]);
      }
      K.merge(clusters,liveLeaf,{parent:tendril,cast:false}).name='Três cachos de frutos pequenos';
      const frondsByLevel=[];
      for(let belt=0;belt<3;belt++){
        const crown=D(K.group(.022,.62,0,0,tendril));
        crown.name=['Folhas pendentes','Folhas arqueadas','Folhas novas eretas'][belt];
        const fronds=[], bases=[];
        const count=[5,4,3][belt];
        for(let j=0;j<count;j++){
          const a=(j+.38*belt)*Math.PI*2/count+.43,iSize=.91+random()*.18;
          const dist=[3.08,2.85,1.78][belt]*iSize;
          // As folhas baixas descem depois do arco e as mais novas se abrem para cima.
          const topHeight=[.59,1.27,1.81][belt], fall=[-.92,.03,1.03][belt];
          const start=radial(.07,belt*.053,.07,a),controls=[
            start,radial(dist*.18,topHeight*.72,dist*.18,a),
            radial(dist*.46,topHeight,dist*.46,a),radial(dist*.78,topHeight*.55+fall*.45,dist*.78,a),
            radial(dist,fall,dist,a)
          ];
          const rachis=new T.CatmullRomCurve3(controls);
          const stem=new T.TubeGeometry(rachis,13,.017,5,false);
          fronds.push([stem,0x9bac50]);
          bases.push([woodRod(start,rachis.getPoint(.13),.026),0x879649]);
          const pairs=belt===2?12:16;
          for(let k=0;k<pairs;k++){
            const u=.18+k/(pairs-1)*.79,mid=rachis.getPoint(u),tangent=rachis.getTangent(u);
            const side=new T.Vector3().crossVectors(Y_AXIS,tangent).normalize();
            const width=Math.pow(Math.sin(u*Math.PI),.65)*(.84+random()*.24)*(belt===2?.84:1);
            for(const s of [-1,1]){
              const reach=tangent.clone().multiplyScalar(.58+.12*u).addScaledVector(side,s*(.77-.34*u));
              reach.y-=(.19+.42*u)*(belt===2?.55:1);
              const geo=liftLeaf(palmLeaf,mid,reach,.81+random()*.34,.93,width,s*(.13+u*.52));
              fronds.push([geo,leafTint[(j+k*3+(s<0?1:0)+belt+i)%leafTint.length]]);
            }
          }
        }
        K.merge(fronds,liveLeaf,{parent:crown,cast:false}).name='Ráquis e folíolos destacados';
        K.merge(bases,liveLeaf,{parent:crown,cast:false}).name='Pecíolos junto à bainha';
        frondsByLevel.push(crown);
      }
      const pose=t=>frondsByLevel.forEach((branch,k)=>{
        const bend=Math.sin(t*1.64+i*.73-k*.68),
          wave=Math.sin(t*.93+i*.45+k*.57);
        branch.rotation.set((.017+.005*k)*bend,.013*wave,.019*wave+.013*bend);
      });
      pose(0);K.tick((dt,t)=>pose(t));
      return g;
    };
    function woodRod(p,q,r){return rod(p.toArray(),q.toArray(),r,r*.61,6);}
    palm(-8.6,-13.3,L1-1.5,10.5,0,4);palm(8.9,-13.4,L1-1.5,9.5,.05,4);
    palm(-27,14.5,-6,9,-.25,3.3);palm(28,15,-7,9.5,.22,2.3);

    const mangoLeaf=leafBlade(.126,.47,.056);
    const mangoFruit=(()=>{
      const geo=new T.SphereGeometry(1,10,8),p=geo.attributes.position;
      for(let i=0;i<p.count;i++){
        const x=p.getX(i),y=p.getY(i),z=p.getZ(i);
        const lower=1+.18*y;
        p.setXYZ(i,x*.094*lower+.031*(1-y*y),y*.137,z*.084*lower);
      }
      geo.computeVertexNormals();return geo;
    })();
    const mangoPaint=(u,a,c)=>c.copy(warmBark).lerp(deepBark,Math.pow(.5+.5*Math.sin(a*6.3+u*9.9),3)*.78).multiplyScalar(.9+Math.cos(a*2+u*18)*.13);
    const mangoColors=[0x43693b,0x365f37,0x608440,0x4c743b,0x3f6b45,0x5d874c,0x7e8d4d,0x99794b];
    const mangoOrchard=[];
    const mangueira=(x,z,y0,scale,burial)=>{
      const tree=mangoOrchard.length+1,rand=K.rng(8921+tree*117);
      const g=K.group(x,y0,z,0,grove);g.name='Mangueira '+tree;g.scale.setScalar(scale);
      mangoOrchard.push(g);
      K.add(woodyTube([[0,-burial,0],[.035,.57,-.068],[-.071,1.46,-.021],[.10,2.45,.02],[.25,3.69,.14]],
        [.58,.465,.353,.284,.185],34,12,mangoPaint),bark,0,0,0,{parent:g,cast:false}).name='Tronco fendido de casca rugosa';
      const crown=D(K.group(.10,2.40,.03,0,g));crown.name='Galhos altos, folhas e cachos';
      const rootParts=[], limbs=[], sprigs=[], foliage=[], fruit=[];
      const shoots=[];
      for(let j=0;j<22;j++){
        const a=R()*6.28,d=R()*2.6, rise=4+R()*2.4-d*.30,yaw=R()*3,span=1.3+R()*.9;
        shoots.push({a,d,rise,yaw,span});
      }
      for(let j=0;j<5;j++){
        const a=j*Math.PI*2/5+rand()*.71;
        const heel=radial(.84+rand()*.24,-.16,.76,a);
        const p0=new T.Vector3(.032,.32,0),p1=heel.clone().multiplyScalar(.63);p1.y=.061;
        rootParts.push([woodRod(p0,p1,.143),0x6f5039],[woodRod(p1,heel,.073),0x584936]);
        const eye=radial(1.07,.73+j%2*.26,1.05,a),fork=radial(1.75,1.64+rand()*.49,1.69,a);
        const tip=radial(2.43,2.53+rand()*.38,2.26,a+.18);
        const main=woodyTube([[0,-.31-j*.063,0],eye.toArray(),fork.toArray(),tip.toArray()],
          [.227,.185,.136,.059,.014],14,8,mangoPaint);
        K.add(main,bark,0,0,0,{parent:crown,cast:false}).name='Ramo principal '+(j+1);
        limbs.push({eye,fork,tip});
      }
      K.merge(rootParts,bark,{parent:g,cast:false}).name='Raízes radiais';
      const offset=new T.Vector3(.10,2.40,.03);
      for(const [j,{a,d,rise,yaw,span}] of shoots.entries()){
        const end=radial(d*.94+.41,rise-.12,d*.94+.41,a).sub(offset);
        const nearest=limbs.reduce((one,item)=>end.distanceToSquared(item.fork)<end.distanceToSquared(one.fork)?item:one);
        const base=nearest.eye.clone().lerp(nearest.fork,d/3.8).lerp(nearest.tip,.20);
        const middle=base.clone().lerp(end,.56);middle.y+=.14+rand()*.13;
        sprigs.push([new T.TubeGeometry(new T.CatmullRomCurve3([base,middle,end]),6,.032,5,false),0x706047]);
        const spanX=span*.53,spanZ=span*.58;
        const foliageCount=tree<=2?55:37;
        for(let k=0;k<foliageCount;k++){
          const v=rand(),phi=k*2.39996+yaw,r=spanX*Math.sqrt(1-Math.pow(2*v-1,2));
          const point=end.clone().add(new T.Vector3(r*Math.cos(phi),.56*(2*v-1)+rand()*.18,r*spanZ/spanX*Math.sin(phi)));
          const direction=radial(.88,-.25-rand()*.67,.88,phi+.27*Math.sin(yaw+k));
          const len=.70+rand()*.68;
          const geo=liftLeaf(mangoLeaf,point,direction,.88+rand()*.47,1,len,1.2*(rand()-.5));
          foliage.push([geo,mangoColors[(k+3*j+tree)%mangoColors.length]]);
        }
      }
      K.merge(sprigs,bark,{parent:crown,cast:false}).name='Ramos secundários da copa';
      K.merge(foliage,liveLeaf,{parent:crown,cast:false}).name='Folhas lanceoladas com vinco';
      for(let j=0;j<16;j++){
        const a=R()*6.28,rise=3.6+R()*1.5;
        const pool=shoots.map((s,k)=>[Math.atan2(Math.sin(s.a-a),Math.cos(s.a-a)),s,k]);
        const [,shoot]=pool.reduce((p,q)=>Math.abs(q[0])<Math.abs(p[0])?q:p);
        const radialSize=shoot.d*.83+.38;
        const stemTop=radial(radialSize,Math.max(shoot.rise-.25,rise),radialSize,shoot.a).sub(offset);
        const growth=.13+rand()*.17;
        const tip=stemTop.clone().add(new T.Vector3(.045*Math.sin(j),-growth,.039*Math.cos(j)));
        fruit.push([woodRod(stemTop,tip,.008),0x7f833d]);
        fruit.push([mangoFruit.clone().rotateZ(.33*Math.sin(j)).translate(tip.x,tip.y-.106,tip.z),
          [0xc18a4b,0x9ba45c,0xd2a54d,0x8c9b50,0xbf7850][(j+tree)%5]]);
      }
      K.merge(fruit,flowerLeaf,{parent:crown,cast:false}).name='Dezesseis mangas ovais com pedúnculo';
      const wind=t=>crown.rotation.set(.009*Math.sin(t*1.42+tree),0,.013*Math.sin(t*1.04+tree*.51));
      wind(0);K.tick((dt,t)=>wind(t));
      return g;
    };
    mangueira(4,-16,-3,1.05,.6);mangueira(-13.5,-16.5,-1,.90,2.60);mangueira(-27,-15,0,1,3.15);
    mangueira(28,-14,0,1.1,2.25);mangueira(-25,15,-6,1.10,3.05);mangueira(26,16,-7,1,2.2);

    // As árvores pequenas têm mudas com copa e tronco no mesmo lote e pares de cores por espécie.
    const treeQuad=new T.IcosahedronGeometry(1,0);
    const treeLobe=new T.SphereGeometry(1,7,4);
    const standLeaf=leafBlade(.22,.36,.034);
    const petalDisk=new T.BufferGeometry();
    {
      const points=[0,-.025,0],indices=[];
      for(let j=0;j<15;j++){
        const a=j/15*Math.PI*2,r=j%3===0?.64:1;
        points.push(Math.cos(a)*r,j%3===0?0:.17,Math.sin(a)*r);
        indices.push(0,(j+1)%15+1,j+1);
      }
      petalDisk.setAttribute('position',new T.Float32BufferAttribute(points,3));
      petalDisk.setIndex(indices);petalDisk.computeVertexNormals();
    }
    const paintGrove=(species)=>{
      const rand=K.rng(7148+species*111), foliage=[], branches=[], blooms=[];
      const barkColors=[0x68553d,0x554c35,0x655643,0x5e4e3f,0x5c493b];
      const woody=barkColors[species];
      const greens=[
        [0x456743,0x487f48,0x2f5135,0x6e9154],[0x48693a,0x69944e,0x315f41,0x597f42],
        [0x4b733a,0x658851,0x3d6246,0x7a9455],[0x435c33,0x697f4b,0x737345,0x567444],
        [0x436b3c,0x628752,0x466c43,0x758d58]
      ][species];
      const blossomColors=species===3?[0xe3ba48,0xf3cb59,0xb18438,0xffdc7a]:[0x8e57ab,0xb472c2,0x854287,0xd693c6];
      branches.push([rod([0,-.064,0],[.018,.85,.027],.087,.049,7),woody]);
      const stemCount=species===3?5:6, height=1.89, edge=species===3?1.16:species===4?.91:1.04;
      for(let j=0;j<stemCount;j++){
        const a=j*Math.PI*2/stemCount+.68*species,reach=edge*(.57+rand()*.24);
        const shoulder=radial(reach*.47,.78+rand()*.24,reach*.47,a);
        const end=radial(reach,1.28+rand()*.33,reach,a+rand()*.18);
        branches.push([woodRod(new T.Vector3(.018,.59,.027),shoulder,.052),woody]);
        branches.push([woodRod(shoulder,end,.030),woody]);
        const bloom=species>=3;
        const primary=treeLobe.clone().scale(.52,.34+(j%3)*.085,.52).rotateY(a).translate(end.x,end.y,end.z);
        const secondary=treeQuad.clone().scale(.365,.285,.32).translate(end.x*.91+.20*Math.cos(a+.58),end.y+.19,end.z*.91+.20*Math.sin(a+.58));
        foliage.push([primary,greens[j%4]],[secondary,greens[(j+1)%4]]);
        for(let q=0;q<4;q++){
          const leafAngle=a+(q-1.5)*1.13, v=(q%2)*.24-.08;
          const pt=end.clone().add(radial(.34,v,.35,leafAngle));
          const tip=radial(.83,-.30+q*.23,.83,leafAngle);
          foliage.push([liftLeaf(standLeaf,pt,tip,.68+.11*q,.80,1+.09*(q%3),q*.16),greens[(q+j+1)%4]]);
        }
        if(bloom){
          const tips=species===3?5:6;
          for(let q=0;q<tips;q++){
            const angle=a+q*2.39;
            const position=end.clone().add(radial(.36+rand()*.18,.43+rand()*.16,.36+rand()*.18,angle));
            branches.push([woodRod(end,position,.009),woody]);
            const spread=.131+rand()*.081;
            const geom=petalDisk.clone().scale(spread,spread*.53,spread*.97)
              .rotateX(.42+(q%3)*.67).rotateY(angle).translate(...position.toArray());
            blooms.push([geom,blossomColors[q%blossomColors.length]]);
            if(q%2===0){
              const side=petalDisk.clone().scale(spread*.67,spread*.4,spread*.59)
                .rotateX(1.06).rotateY(angle+1.37)
                .translate(position.x+.095,position.y+.052,position.z-.077);
              blooms.push([side,blossomColors[(q+1)%blossomColors.length]]);
            }
          }
        }
      }
      foliage.push([treeLobe.clone().scale(.66,.445,.64).translate(.052,height-.31,-.033),greens[1]]);
      foliage.push([treeQuad.clone().scale(.42,.31,.45).translate(.19,height-.13,.17),greens[3]]);
      return { foliage:K.juntar([...branches,...foliage]), blooms:blooms.length?K.juntar(blooms):null };
    };
    const treeFamilies=['Mata de folhas escuras','Mata de folhas claras','Mata de copa aberta','Ipês-amarelos','Quaresmeiras'];
    const woodland=treeFamilies.map((name,i)=>({name,...paintGrove(i)}));
    const plantBatches=(template,material,items,parent,name)=>{
      const cells=new Map();
      for(const row of items){
        const id=Math.floor(row[0]/21)+','+Math.floor(row[2]/14);
        if(!cells.has(id))cells.set(id,[]);
        cells.get(id).push(row);
      }
      template.computeBoundingBox();
      template.computeBoundingSphere();
      const instanceRadius=template.boundingSphere.radius+template.boundingSphere.center.length();
      const dummy=new T.Object3D(), bounds=new T.Box3();
      for(const [id,list] of cells){
        const area=new T.Box3();
        for(const [x,y,z,yaw,scale,pitch,roll] of list){
          dummy.position.set(x,y,z);dummy.rotation.set(pitch||0,yaw||0,roll||0);
          if(Array.isArray(scale))dummy.scale.set(...scale);
          else dummy.scale.setScalar(scale??1);
          dummy.updateMatrix();
          area.union(bounds.copy(template.boundingBox).applyMatrix4(dummy.matrix));
        }
        const center=area.getCenter(new T.Vector3()), radius=.5*area.getSize(new T.Vector3()).length();
        const geo=template.clone();
        // Nesta versão do Three.js a esfera da geometria também é usada ao testar cada instância.
        // O centro fica na origem local e o raio contém tanto a peça quanto o lote.
        geo.boundingSphere=new T.Sphere(new T.Vector3(),Math.max(instanceRadius,radius));
        const relative=list.map(([x,y,z,...tail])=>[x-center.x,y-center.y,z-center.z,...tail]);
        const mesh=K.inst(geo,material,relative,{parent,cast:false});
        mesh.position.copy(center);mesh.name=name+' '+id;
        mesh.frustumCulled=true;
      }
    };
    const forestParts=(stands,parent)=>{
      for(const [i,items] of stands.entries()){
        const {name,foliage,blooms}=woodland[i];
        if(!items.length)continue;
        const g=K.group(0,0,0,0,parent);g.name=name;
        plantBatches(foliage,liveLeaf,items,g,'Troncos bifurcados e copa');
        if(blooms)plantBatches(blooms,flowerLeaf,items,g,'Cachos de flores');
      }
    };
    const terrainPoint=(x,z,meshes,fallback)=>{
      const ray=new T.Raycaster(new T.Vector3(x,38,z),new T.Vector3(0,-1,0),0,100);
      return ray.intersectObjects(meshes,false)[0]?.point.y??fallback;
    };
    const outsideHouses=(x,z,homes,clearance,minZ,maxZ)=>{
      const free=(a,b)=>homes.every(o=>Math.abs(a-o.x)>o.hw+clearance||Math.abs(b-o.z)>o.hd+clearance);
      if(free(x,z))return [x,z];
      for(let width=.65;width<=9.1;width+=.65)for(let k=0;k<14;k++){
        const a=k*Math.PI/7+.4*width;
        const nx=x+width*Math.cos(a),nz=z+width*Math.sin(a);
        if(nz>=minZ&&nz<=maxZ&&free(nx,nz))return [nx,nz];
      }
      return [x,z];
    };
    const bananaMaterial=K.vcol({side:T.DoubleSide,roughness:.72,metalness:0,emissive:0x364520,emissiveIntensity:.24});
    const bananaBlade=leafBlade(.75,1.76,.28,true);
    const bananaSpray=(()=>{
      const parts=[],center=[];
      const p=bananaBlade.attributes.position,rows=p.count/3;
      for(let i=0;i<p.count;i++){
        const z=p.getZ(i),t=z/1.76,y=p.getY(i);
        p.setY(i,y+.82*Math.sin(t*Math.PI*.85)-.49*t*t);
      }
      bananaBlade.computeVertexNormals();
      parts.push([bananaBlade.clone(),0x588943]);
      for(let i=0;i<rows;i++){
        const from=new T.Vector3().fromBufferAttribute(p,3*i+1);
        from.y+=.004;
        center.push(from);
        if(i===0||i===rows-1)continue;
        for(const j of [0,2]){
          const edge=new T.Vector3().fromBufferAttribute(p,3*i+j).lerp(from,.12);
          edge.y+=.005;
          parts.push([woodRod(from,edge,.0035),i%2?0x6f9750:0x799c52]);
        }
      }
      const vein=new T.TubeGeometry(new T.CatmullRomCurve3(center),18,.008,5,false);
      parts.push([vein,0x9aae63]);
      return K.juntar(parts);
    })();
    const bananaTrunks=woodyTube([[0,-.064,0],[.019,.36,-.008],[-.041,.74,.016],[.027,1,.027]],
      [.155,.139,.111,.084,.057],14,8,(u,a,c)=>c.copy(leek).lerp(warmBark,.21+.28*Math.pow(Math.sin(a*2+u*15),4)));

    // ------------------------------------------------------------ missão: fitas no azulejo (alto da escadaria)
    {
      const ribbonShrine = K.group(-5.17, L1 + .88, -8.7, 0, stair); ribbonShrine.name = 'Azulejo votivo e fitas da escadaria';
      const plaqueTex = K.canvasTex(256, 256, (g, w, h) => {
        g.fillStyle = '#eee4ca'; g.fillRect(0, 0, w, h);
        g.strokeStyle = '#2c588d'; g.lineWidth = 9; g.strokeRect(14, 14, w - 28, h - 28);
        g.lineWidth = 4; g.strokeRect(27, 27, w - 54, h - 54);
        g.save(); g.translate(128, 128);
        for (let i = 0; i < 8; i++) {
          g.rotate(Math.PI / 4);
          g.fillStyle = i % 2 ? '#347792' : '#244f82';
          g.beginPath(); g.moveTo(0, -14); g.quadraticCurveTo(-27, -37, 0, -74); g.quadraticCurveTo(27, -37, 0, -14); g.fill();
        }
        g.fillStyle = '#ca7e38'; g.beginPath(); g.arc(0, 0, 16, 0, 2 * Math.PI); g.fill();
        g.restore();
      });
      const plaqueM = K.texMat(plaqueTex, { roughness: .36, relief: .23 });
      const fixtures = { parent: ribbonShrine, cast: false };
      for (const s of [-1, 1]) {
        const x = s === 1 ? .020 : -.280, ry = s * Math.PI / 2;
        K.add(plankGeo(.375, .335, .025, .023), blueGlaze, x, -.024, 0, { ...fixtures, ry });
        K.add(new T.PlaneGeometry(.326, .286), plaqueM, x + s * .016, -.024, 0, { ...fixtures, ry });
      }
      K.add(rod([-.28, .041, 0], [.106, .041, 0], .017, .015, 10), K.brass, 0, 0, 0, fixtures);
      const weave = K.canvasTex(64, 128, (g, w, h) => {
        g.fillStyle = '#eee8e0'; g.fillRect(0, 0, w, h);
        for (let y = 0; y < h; y += 6) {
          g.fillStyle = 'rgba(100,84,76,.115)'; g.fillRect(0, y, w, 2);
          g.fillStyle = '#fff9eb'; g.fillRect(4, y + 1, 3, 3); g.fillRect(w - 7, y + 1, 3, 3);
        }
        for (let x = 0; x < w; x += 4) { g.fillStyle = 'rgba(121,112,103,.10)'; g.fillRect(x, 0, 1, h); }
      });
      const ribbonGeometry = (width, length, index, motion = 0) => {
        const geo = new T.PlaneGeometry(1, 1, 3, 14);
        const update = (len, t) => {
          const p = geo.attributes.position, uv = geo.attributes.uv;
          for (let i = 0; i < p.count; i++) {
            const u = uv.getX(i) - .5, v = 1 - uv.getY(i), wave = t * 2.4 - v * 6 + index * 1.9;
            const twist = .39 * Math.sin(4.1 * v + index * .67) + Math.sin(wave) * motion * v;
            const w = width * (.36 + .64 * Math.min(1, v * 11)) * (1 - .12 * v);
            p.setXYZ(i,
              v * v * motion * (.25 + Math.sin(wave) * .105) + u * w * Math.cos(twist),
              -v * length * len + v * v * motion * (.039 * Math.cos(wave) + Math.abs(u) * .044),
              v * motion * (.10 * (index - 1) + Math.cos(wave) * v * .094) + u * w * Math.sin(twist));
          }
          p.needsUpdate = true; geo.computeVertexNormals(); geo.computeBoundingSphere();
        };
        update(1, 0);
        return { geo, update };
      };
      const existing = [], staples = [];
      const faded = [0xb43d46, 0xdcbc3d, 0x28699a, 0xf1e7ce, 0x388c62, 0xd6794c];
      for (let k = 0; k < 22; k++) {
        const y = L1 + .75 - R() * .15, length = .4 * (.6 + R() * .5), z = -7.1 - k * .15;
        const geo = ribbonGeometry(.047, length, k).geo.rotateY(Math.PI / 3).translate(-5.152, y, z);
        existing.push([geo, faded[k % faded.length]]);
        staples.push([-5.161, y, z, Math.PI / 2]);
      }
      K.merge(existing, K.vcol({ side: T.DoubleSide, roughness: .9 }), { parent: stair, cast: false }).name = 'Vinte e duas fitas votivas desbotadas';
      K.inst(new T.TorusGeometry(.018, .004, 5, 9), K.brass, staples, { parent: stair, cast: false });
      const tails = [], tied = D(K.group(0, 0, 0, 0, ribbonShrine)); tied.name = 'Três fitas de missão com nós';
      [0xffdf43, 0x41d69c, 0xfff4da].forEach((c, i) => {
        const x = .10 + .020 * i, z = (i - 1) * .115;
        const cloth = K.texMat(weave, { color: c, roughness: .81, side: T.DoubleSide, emissive: c, emissiveIntensity: .24 });
        tube([[.073, .043, .015], [x, .080, z * .61], [x + .033, .045, z], [x + .011, .001, z]], .013, cloth, { parent: tied, seg: 12, rs: 6, cast: false });
        K.torus(.022, .009, cloth, x + .010, .008, z, { parent: tied, ry: Math.PI / 4, cast: false }, 6, 14);
        const { geo, update } = ribbonGeometry(.134, 2.54 - i * .16, i, 1);
        K.add(geo, cloth, x + .011, .001, z, { parent: tied, cast: false }).name = 'Ponta tecida da fita ' + (i + 1);
        tails.push(update);
      });
      tied.visible = false;
      let fitaLen = 1, fitaRun = 0, ribbonTime = 0;
      const shapeRibbons = () => tails.forEach(update => update(fitaLen, ribbonTime));
      K.tick((dt, t) => {
        ribbonTime = t;
        if (tied.visible) shapeRibbons();
      });
      K.tell('fita', live => {
        const run = ++fitaRun;
        tied.visible = true;
        fitaLen = live ? .05 : 1;
        shapeRibbons();
        if (live) K.anim(1.8, e => { if (run === fitaRun) fitaLen = .05 + e * .95; });
      }, () => {
        fitaRun++;
        tied.visible = false;
        fitaLen = 1;
        shapeRibbons();
      });
    }
    // ------------------------------------------------------------ missão: a pipa do mirante
    {
      const station=K.group(7.3,L1,-12.71); station.name='Estação da pipa com carretel e guia';
      const metal=K.mat(0x354641,{roughness:.56,metalness:.43});
      const spoolWood=K.mat(0xa1673b,{roughness:.72});
      const flax=K.mat(0xdfc99c,{roughness:.89,emissive:0x5d4b30,emissiveIntensity:.22});
      const cotton=K.mat(0xf5e4bd,{roughness:.84,emissive:0xb09976,emissiveIntensity:.35});
      const reed=K.mat(0xb59256,{roughness:.82,emissive:0x6a4e28,emissiveIntensity:.18});
      const hem=K.mat(0x992a66,{roughness:.78,emissive:0x8d244d,emissiveIntensity:.28});
      const pink=K.mat(0xff3894,{side:T.DoubleSide,roughness:.75,emissive:0xff2588,emissiveIntensity:.48});
      const yellow=K.mat(0xffd53e,{side:T.DoubleSide,roughness:.78,emissive:0xffca24,emissiveIntensity:.49});
      const turquoise=K.mat(0x31c4bc,{side:T.DoubleSide,roughness:.73,emissive:0x29afa6,emissiveIntensity:.44});
      const hardware=(a,b,r,m,g)=>K.add(rod(a,b,r),m,0,0,0,{parent:g,cast:false});
      K.add(plankGeo(.465,.081,.389,.024),metal,0,.979,.105,{parent:station,cast:false});
      K.add(plankGeo(.432,.042,.313,.012),spoolWood,0,1.038,.15,{parent:station,cast:false});
      for (const x of [-.180,.180]) {
        K.add(plankGeo(.053,.165,.265,.011),metal,x,1.061,.115,{parent:station,cast:false});
        for (const z of [.051,.238]) K.cyl(.018,.021,.012,K.brass,x,1.067,z,{parent:station,cast:false},6);
        hardware([x,.995,.279],[x,.829,-.064],.013,metal,station);
      }
      hardware([-.14,1.062,.083],[0,1.163,0],.012,metal,station);
      hardware([.14,1.062,.083],[0,1.163,0],.012,metal,station);
      K.add(new T.TorusGeometry(.034,.008,6,12),K.brass,0,1.18,0,{parent:station,cast:false});
      const spool=D(K.group(0,1.174,.175,0,station)); spool.name='Carretel de madeira com manivela';
      K.cyl(.057,.057,.254,flax,0,0,0,{parent:spool,rz:Math.PI/2,cast:false},12);
      const wraps=[];
      for(let i=0;i<25;i++) wraps.push([(i-12)*.0098,0,0]);
      K.inst(new T.TorusGeometry(.0575,.0041,5,12).rotateY(Math.PI/2),cotton,wraps,{parent:spool,cast:false});
      for(const s of [-1,1]) {
        K.cyl(.086,.081,.021,spoolWood,s*.132,0,0,{parent:spool,rz:Math.PI/2,cast:false},12);
        K.cyl(.048,.049,.023,metal,s*.145,0,0,{parent:spool,rz:Math.PI/2,cast:false},10);
      }
      hardware([.155,0,0],[.174,-.083,0],.010,metal,spool);
      hardware([.174,-.083,0],[.207,-.083,0],.012,spoolWood,spool);
      tube([[0,1.226,.177],[0,1.210,.10],[0,1.18,0]],.005,cotton,{parent:station,cast:false,seg:6,rs:5});

      const kite=D(K.group(8.02,9.11,-15.3)); kite.name='Pipa de quatro panos em voo';
      const center=new T.Vector3(0,.10,.122);
      const perimeter=[
        new T.Vector3(0,.755,.012),
        new T.Vector3(.68,.162,-.02),
        new T.Vector3(0,-.80,-.006),
        new T.Vector3(-.68,.162,-.02)
      ];
      const sailFace=(from,to)=> {
        const n=6,positions=[],indices=[],seam=[];
        for(let row=0;row<=n;row++) for(let col=0;col<=row;col++) {
          const u=col/n,v=(row-col)/n, belly=.11*Math.sin(Math.PI*(u+v))*Math.sin(Math.PI*.5+u-v);
          const p=center.clone().multiplyScalar(1-u-v).addScaledVector(from,u).addScaledVector(to,v);
          p.z+=belly;
          positions.push(...p.toArray());
          const i=row*(row+1)/2+col;
          if(row&&col<row) indices.push(i,i+1,i-row);
          if(row>1&&col>0&&col<row) indices.push(i,i-row,i-row-1);
          if(col===row) seam.push(p.toArray());
        }
        const g=new T.BufferGeometry();
        g.setAttribute('position',new T.Float32BufferAttribute(positions,3)); g.setIndex(indices); g.computeVertexNormals();
        return {g,seam};
      };
      const panels=perimeter.map((from,i)=>sailFace(from,perimeter[(i+1)%4]));
      for(const [i,{g,seam}] of panels.entries()) {
        K.add(g,i%2?pink:yellow,0,0,0,{parent:kite,cast:false}).name='Gomo curvo do papel '+(i+1);
        const a=perimeter[i],b=perimeter[(i+1)%4];
        hardware(a.toArray(),b.toArray(),.011,hem,kite);
        tube(seam.map(([x,y,z])=>[x,y,z+.007]),.006,flax,{parent:kite,cast:false,seg:8,rs:5});
      }
      tube([[0,.777,-.007],[0,.49,.041],[0,.10,.109],[0,-.32,.085],[0,-.821,-.029]],
        .012,reed,{parent:kite,cast:false,seg:13,rs:6}).name='Vareta longitudinal de bambu';
      tube([[-.699,.162,-.022],[-.42,.162,.066],[0,.162,.110],[.42,.162,.066],[.699,.162,-.022]],
        .012,reed,{parent:kite,cast:false,seg:12,rs:6}).name='Vareta transversal arqueada';
      const rosette=new T.SphereGeometry(.113,14,7).scale(1,1,.15);
      for(const z of [.112,.151]) K.add(rosette,turquoise,0,.101,z,{parent:kite,cast:false}).name='Reforço turquesa da cruz';
      const bridle=new T.Vector3(-.089,-.091,.334);
      tube([[0,.384,.138],[-.031,.107,.277],bridle.toArray(),[-.04,-.288,.230],[0,-.428,.127]],.0057,flax,
        {parent:kite,cast:false,seg:16,rs:5}).name='Cabresto da pipa';
      K.sphere(.018,cotton,...bridle.toArray(),{parent:kite,cast:false},7,5);

      const tailRoot=D(K.group(0,0,0,0,kite)); tailRoot.name='Rabiola com nove laços';
      const tailBows=[];
      const wing=new T.BufferGeometry();
      wing.setAttribute('position',new T.Float32BufferAttribute([
        0,-.014,0,.073,-.043,.015,.126,-.041,-.011,.112,.009,-.018,.137,.055,.022,.068,.032,.029,0,.013,0,.052,-.002,.034
      ],3));
      wing.setIndex([0,1,7,1,2,3,1,3,7,3,4,5,3,5,7,5,6,7,6,0,7]); wing.computeVertexNormals();
      const mirrorWing=wing.clone().rotateY(Math.PI);
      for(let k=0;k<9;k++) {
        const bow=K.group(0,0,0,0,tailRoot); bow.name='Laço de papel dobrado '+(k+1);
        const m=k%3===2?turquoise:k%2?pink:yellow;
        for(const shape of [wing,mirrorWing]) K.add(shape,m,0,0,0,{parent:bow,cast:false});
        K.add(new T.SphereGeometry(.026,7,5).scale(.81,.68,1),flax,0,0,0,{parent:bow,cast:false});
        bow.scale.setScalar(1-k*.042);
        tailBows.push(bow);
      }

      // As duas linhas têm seção circular. Os mesmos vértices são atualizados durante o voo.
      const makeCord=(name,parent,steps,radius) => {
        const sides=5, g=new T.BufferGeometry(), indices=[];
        const rings=(steps+1)*(sides+1)*3;
        const position=new T.BufferAttribute(new Float32Array(rings),3).setUsage(T.DynamicDrawUsage);
        const normal=new T.BufferAttribute(new Float32Array(rings),3).setUsage(T.DynamicDrawUsage);
        g.setAttribute('position',position); g.setAttribute('normal',normal);
        for(let i=0;i<steps;i++) for(let j=0;j<sides;j++) {
          const a=i*(sides+1)+j,b=a+sides+1;
          indices.push(a,b,a+1,a+1,b,b+1);
        }
        g.setIndex(indices);
        const mesh=K.add(g,cotton,0,0,0,{parent,cast:false}); mesh.name=name; mesh.frustumCulled=false;
        const points=Array.from({length:steps+1},()=>new T.Vector3());
        const tangent=new T.Vector3(), side=new T.Vector3(), radial=new T.Vector3(), out=new T.Vector3();
        const reference=new T.Vector3(0,0,1);
        const section=Array.from({length:sides+1},(_,i)=>[Math.cos(i/sides*2*Math.PI),Math.sin(i/sides*2*Math.PI)]);
        const shape=sample=>{
          points.forEach((p,i)=>sample(i/steps,p));
          for(let i=0;i<=steps;i++) {
            tangent.subVectors(points[Math.min(i+1,steps)],points[Math.max(0,i-1)]).normalize();
            side.crossVectors(tangent,reference).normalize();
            radial.crossVectors(side,tangent);
            for(let j=0;j<=sides;j++) {
              const [c,s]=section[j], at=i*(sides+1)+j;
              out.copy(side).multiplyScalar(c).addScaledVector(radial,s);
              normal.setXYZ(at,out.x,out.y,out.z);
              out.multiplyScalar(radius).add(points[i]);
              position.setXYZ(at,out.x,out.y,out.z);
            }
          }
          position.needsUpdate=normal.needsUpdate=true;
        };
        return {mesh,shape};
      };
      const tailCord=makeCord('Linha de algodão da rabiola',tailRoot,24,.0075);
      const skyCord=makeCord('Linha que sai do carretel',root,22,.013);
      D(skyCord.mesh);

      const folded=D(K.group(0,0,0,0,station)); folded.name='Pipa dobrada junto ao carretel';
      const stash=K.group(.022,1.109,.335,-.21,folded); stash.rotation.x=-1.39;
      const foldedPanel=new T.BufferGeometry();
      foldedPanel.setAttribute('position',new T.Float32BufferAttribute([
        -.22,-.156,0,.21,-.147,.011,.138,.132,.012,-.168,.113,-.009,-.021,.017,.033
      ],3));
      foldedPanel.setIndex([0,1,4,1,2,4,2,3,4,3,0,4]); foldedPanel.computeVertexNormals();
      for(const [i,m] of [yellow,pink,turquoise].entries()) {
        K.add(foldedPanel,m,-i*.043,.012*i,-i*.018,{parent:stash,rz:i*.19,cast:false});
      }
      hardware([-.23,-.14,.031],[.208,-.08,.041],.009,reed,stash);
      hardware([-.21,.104,.029],[.197,.071,.041],.009,reed,stash);
      tube([[-.067,-.158,.029],[-.019,-.07,.057],[-.008,.046,.07],[.011,.124,.04]],
        .006,cotton,{parent:stash,cast:false,seg:8,rs:5});
      K.add(new T.TorusGeometry(.063,.011,6,16).rotateX(Math.PI/2),cotton,.249,1.083,.162,{parent:folded,cast:false});

      const target=new T.Vector3(8.02,9.11,-15.3), lineEnd=new T.Vector3();
      const bowTangent=new T.Vector3(), bowUp=new T.Vector3(0,1,0);
      let travel=0, revision=0, windTime=0;
      const pose=(t)=>{
        kite.position.lerpVectors(kiteAnchor,target,travel);
        kite.position.x+=Math.sin(t*.93)*.37*travel+.25*Math.sin(travel*Math.PI);
        kite.position.y+=.20*Math.sin(t*1.67)*travel+.44*Math.sin(travel*Math.PI);
        kite.position.z+=.15*Math.cos(t*1.12)*travel;
        kite.rotation.set(
          -.69*(1-travel)+(.085+.083*Math.sin(t*1.4))*travel,
          -.39*(1-travel)-.15*travel+.14*Math.cos(t*1.07)*travel,
          -.43*(1-travel)+.20*Math.sin(t*1.28)*travel,'YXZ');
        kite.scale.setScalar(.32+.68*travel);
        kite.updateMatrixWorld(true);
        lineEnd.copy(bridle).applyMatrix4(kite.matrixWorld);
        const sag=(.08+.34*travel)*Math.min(1,travel*4);
        skyCord.shape((u,p)=>{
          p.lerpVectors(kiteAnchor,lineEnd,u);
          const arc=Math.sin(Math.PI*u);
          p.y-=arc*sag;
          p.x+=arc*.086*travel*Math.sin(t*1.19+u*2.2);
        });
        const tailPoint=(u,p)=>{
          const phase=t*2.55-u*5.55;
          p.set(Math.sin(phase)*u*.43+.12*u*u,-.809-u*1.92,.028+u*.2+Math.sin(phase+1.6)*u*.21);
        };
        tailCord.shape(tailPoint);
        for (const [i,bow] of tailBows.entries()) {
          const u=(i+1)/10, phase=t*2.55-u*5.55;
          tailPoint(u,bow.position);
          tailPoint(u-.008,bowTangent);
          bowTangent.sub(bow.position).normalize();
          bow.quaternion.setFromUnitVectors(bowUp,bowTangent);
          bow.rotateY(Math.sin(phase+1.2)*.41);
        }
      };
      const setFlying=flying=>{
        kite.visible=skyCord.mesh.visible=flying;
        folded.visible=!flying;
      };
      setFlying(false);
      K.tick((dt,t)=>{ windTime=t; if(kite.visible)pose(t); });
      K.tell('pipa',live=>{
        const token=++revision;
        travel=live?0:1;
        spool.rotation.x=0;
        setFlying(true);
        pose(windTime);
        if(live)K.anim(2.6,e=>{
          if(token!==revision)return;
          travel=e;
          spool.rotation.x=-e*Math.PI*12;
        });
      },()=>{
        revision++;
        travel=0;
        spool.rotation.x=0;
        setFlying(false);
      });
    }

    // ------------------------------------------------------------ bandeirinhas cruzando a rua (tremulam) + serpentinas
    {
      const party = K.group(); party.name = 'Decoração de papel do bloco';
      const overhead = K.group(0, 0, 0, 0, party); overhead.name = 'Varais de bandeirinhas';
      const paper = K.vcol({ roughness: .82, side: T.DoubleSide, emissive: 0x27201c, emissiveIntensity: .14 });
      const colors = [0xf43f79,0xffd74c,0x2fc9bd,0xf7793a,0xa467dc,0x5bc867,0xf5e8cb];
      const fiber = K.mat(0xd0ba93, { roughness: .92, metalness: .03 });
      const knotTone = K.mat(0x8f7456, { roughness: .95 });
      const hardware = K.mat(0x464d42, { roughness: .58, metalness: .48 });
      const shade = K.rng(66165);
      const groundY = (x, z) => {
        const { x: stairX, frente, comprimento, degraus } = CARNAVAL_ESCADA;
        if (Math.abs(x - stairX) < 1.25 && z >= frente - comprimento && z <= frente) {
          return L1 / degraus * Math.max(1, Math.min(degraus, Math.ceil((frente - z) / (comprimento / degraus)))) + .027;
        }
        if (Math.abs(x) <= 9.3 && z >= -12.79 && z <= -7.13) return L1 + .032;
        if (z < -4.65 || z > 8.45) return .065;
        if (Math.abs(z + 4.60) <= .073 || Math.abs(z - 8.40) <= .073) return .086;
        if (trackCenters.some(track => Math.abs(z - track + .026) < .023)) return .055;
        return .023;
      };

      // Grelha fechada dos dois lados e nas bordas do papel. A face vira no vinco com a rajada.
      const paperShell = (rows, columns, sample, tones) => {
        const stride = columns + 1, layer = (rows + 1) * stride;
        const indices = [], tint = new Float32Array(2 * layer * 3);
        const geometry = new T.BufferGeometry();
        const positions = new T.Float32BufferAttribute(2 * layer * 3, 3);
        geometry.setAttribute('position', positions);
        geometry.setAttribute('color', new T.BufferAttribute(tint, 3));
        const quad = (a, b, c, d) => indices.push(a, b, c, a, c, d);
        for (let row = 0; row <= rows; row++) for (let col = 0; col <= columns; col++) {
          const i = row * stride + col;
          for (let side = 0; side < 2; side++) {
            const color = tones(col / columns, row / rows, side);
            color.toArray(tint, (i + side * layer) * 3);
          }
          if (row < rows && col < columns) {
            quad(i, i + stride, i + stride + 1, i + 1);
            quad(layer + i, layer + i + 1, layer + i + stride + 1, layer + i + stride);
          }
          if (row < rows && col === 0) quad(i, layer + i, layer + i + stride, i + stride);
          if (row < rows && col === columns) quad(i, i + stride, layer + i + stride, layer + i);
          if (col < columns && row === 0) quad(i, i + 1, layer + i + 1, layer + i);
          if (col < columns && row === rows) quad(i, layer + i, layer + i + 1, i + 1);
        }
        geometry.setIndex(indices);
        const offset = new T.Vector3(), point = new T.Vector3();
        const update = (t) => {
          for (let row = 0; row <= rows; row++) for (let col = 0; col <= columns; col++) {
            const i = row * stride + col;
            sample(col / columns, row / rows, t, point, offset);
            positions.setXYZ(i, point.x + offset.x, point.y + offset.y, point.z + offset.z);
            positions.setXYZ(i + layer, point.x - offset.x, point.y - offset.y, point.z - offset.z);
          }
          positions.needsUpdate = true;
          geometry.computeVertexNormals();
          geometry.computeBoundingBox(); geometry.computeBoundingSphere();
        };
        update(0);
        return { geometry, update };
      };
      const span = (a, b, slack) => {
        const sample = u => new T.Vector3(
          T.MathUtils.lerp(a[0], b[0], u),
          T.MathUtils.lerp(a[1], b[1], u) - Math.sin(Math.PI * u) * slack,
          T.MathUtils.lerp(a[2], b[2], u)
        );
        const vector = u => new T.Vector3(b[0] - a[0], b[1] - a[1] - Math.PI * slack * Math.cos(Math.PI * u), b[2] - a[2]).normalize();
        return { sample, vector };
      };
      const back = [[-12.2,5.8,-6.5],[-7.5,L1+3.45,-7.3],[-.8,L1+3.45,-7.3],[6,L1+3.45,-7.3],[12.2,5.8,-6.5]];
      const front = [[-12,5.15,9.62],[-4,5.15,9.62],[4,5.15,9.62],[12,5.15,9.62]];
      const lookouts = [
        [[-7.5,L1+3.3,-7.3],[-9.6,L1+2,-12.7]],
        [[6,L1+3.3,-7.3],[8.9,L1+2.2,-12.7]],
        [[-.8,L1+3.3,-7.3],[1.2,L1+2.4,-12.7]],
      ];
      const ropes = [];
      const addRope = (a, b, sag, type, oldEnd = b) => ropes.push({ a, b, sag, type, oldEnd });
      for (const [b,f] of [[0,0],[1,0],[1,1],[2,1],[2,2],[3,2],[3,3],[4,3]]) addRope(back[b],front[f],.75,'Rua');
      for (let i=0;i<back.length-1;i++) addRope(back[i],back[i+1],.45,'Fachadas');
      for (let i=0;i<front.length-1;i++) addRope(front[i],front[i+1],.5,'Calçada');
      for (const [i,[a,b]] of lookouts.entries()) {
        const land = i === 0 ? [-9.438,b[1],b[2]] : b;
        addRope(a,land,.30,'Mirante',b);
      }

      const fasteners = K.group(0,0,0,0,overhead); fasteners.name = 'Abraçadeiras e olhais dos varais';
      const eye = new T.TorusGeometry(.045,.009,6,12);
      const connect = (name, p, wall = false) => {
        const [x,y,z]=p, g=K.group(x,y,z,0,fasteners); g.name=name;
        const o={parent:g,cast:false};
        if(wall){
          K.add(plankGeo(.127,.116,.027,.012),hardware,0,0,0,o);
          for(const side of [-1,1])K.cyl(.012,.015,.012,K.brass,side*.041,0,.021,{...o,rx:Math.PI/2},6);
        }else{
          K.add(new T.TorusGeometry(.063,.009,6,12).rotateX(Math.PI/2),hardware,0,0,0,o);
          K.box(.038,.069,.025,knotTone,0,.011,.055,o);
        }
        const ring=K.add(eye,hardware,0,0,0,o);ring.rotation.y=wall?0:.61;
        return g;
      };
      for(const p of [back[0],back[4]])connect('Olhal sobre a fachada do sobrado',p,true);
      for(const p of front)connect('Abraçadeira no poste de ferro',p);
      for(const p of back.slice(1,4))connect('Amarra no mastro de bambu',p);
      for(const [i,[a,b]] of lookouts.entries()){
        connect('Amarra do varal transversal',a);
        if(i===0){
          connect('Olhal no retorno lateral do sobrado',[-9.446,b[1],b[2]],true).rotation.y=Math.PI/2;
        }else{
          const [x,y,z]=b, post=K.group(x,0,z,0,fasteners);post.name='Haste presa ao guarda-corpo';
          K.cyl(.024,.031,y-L1-.826,hardware,0,(y+L1+.826)/2,0,{parent:post,cast:false},9);
          for(const h of [L1+.869,L1+1.026])K.box(.083,.043,.115,hardware,0,h,-.029,{parent:post,cast:false});
          K.sphere(.032,K.brass,0,y+.035,0,{parent:post,cast:false},9,6);
          connect('Olhal na haste do mirante',b);
        }
      }

      const flags = [], tieMatrix = new T.Matrix4(), ties = [];
      const flyers = [[], [], []];
      for(const [i,{a,b,sag,type,oldEnd}] of ropes.entries()){
        const group=K.group(0,0,0,0,overhead);group.name=type+' · varal '+(i+1);
        const {sample,vector}=span(a,b,sag);
        const length=new T.Vector3(...a).distanceTo(new T.Vector3(...oldEnd));
        const divisions=Math.floor(length/.42);
        const points=Array.from({length:13},(_,j)=>sample(j/12).toArray());
        tube(points,.0095,fiber,{parent:group,cast:false,seg:Math.max(10,Math.ceil(length*1.15)),rs:5}).name='Corda com flecha';
        for(let j=1;j<divisions;j++){
          const u=j/divisions, kind=(i+j*2)%flyers.length;
          const p=sample(u), xAxis=vector(u);
          const zAxis=new T.Vector3(-xAxis.z,0,xAxis.x).normalize(), yAxis=zAxis.clone().cross(xAxis);
          const entry={p,xAxis,yAxis,zAxis,phase:R()*6,scale:.84+shade()*.31,
            c:colors[(j+flags.length*3)%colors.length]};
          flags.push(entry);flyers[kind].push(entry);
          for(const s of [-1,1]){
            const knot=p.clone().addScaledVector(xAxis,.092*s*entry.scale).addScaledVector(zAxis,.002);
            ties.push(tieMatrix.makeBasis(xAxis,yAxis,zAxis).setPosition(knot).clone());
          }
        }
      }
      const attachments = K.inst(new T.TorusGeometry(.014,.004,4,7).rotateY(Math.PI/2),knotTone,
        ties.map(()=>[0,0,0]),{parent:overhead,cast:false});
      attachments.name='Dois nós de fixação por bandeirinha';
      ties.forEach((m,i)=>attachments.setMatrixAt(i,m));
      attachments.instanceMatrix.needsUpdate=true;

      const tones = [new T.Color(.79,.79,.79),new T.Color(.94,.94,.94),new T.Color(.61,.61,.61),new T.Color(1,1,1)];
      const flagNames=['Ponta triangular','Recorte de duas pontas','Recorte assimétrico'];
      const flagBatches = flyers.map((items,kind)=>{
        const shell=paperShell(5,4,(col,v,t,p,n)=>{
          const u=2*col-1;
          const size=kind===0?1-.94*v:kind===1?1-.085*v:1-.25*v;
          const bottom=kind===1?.30-.105*(1-Math.abs(u)):kind===2?.275+.052*u:.31;
          const phase=t*4.2+kind*1.82, bend=v*v*.066*Math.sin(phase-3.7*v);
          const creases=.011*Math.sin(Math.PI*2*col+v*2)*Math.sin(Math.PI*v);
          const hem=.009*Math.max(0,1-5*v);
          p.set(.13*u*size,-bottom*v,-.004+bend+creases+hem);
          n.set(0,0,v===0?.0038:.0019);
        },(u,v,s)=>v===0?tones[2]:v<.3?tones[3]:s?tones[0]:tones[1]);
        const mesh=D(new T.InstancedMesh(shell.geometry,paper,items.length));overhead.add(mesh);
        mesh.name='Bandeirinhas · '+flagNames[kind];mesh.frustumCulled=false;
        mesh.instanceMatrix.setUsage(T.DynamicDrawUsage);
        items.forEach(({c,scale},i)=>mesh.setColorAt(i,new T.Color(c).multiplyScalar(.85+(scale-.84)*.75)));
        return {mesh,items,update:shell.update};
      });
      const m=new T.Matrix4(), ay=new T.Vector3(), az=new T.Vector3(), unit=new T.Vector3();
      const swayFlags = t => {
        for(const {mesh,items,update} of flagBatches){
          update(t);
          for(let i=0;i<items.length;i++){
            const {p,xAxis,yAxis,zAxis,phase,scale}=items[i];
            const gust=.16+.24*Math.sin(t*2.55-p.x*.38+p.z*.16)+.22*Math.sin(t*4.5+phase);
            const sa=Math.sin(gust),ca=Math.cos(gust);
            ay.copy(yAxis).multiplyScalar(ca*scale).addScaledVector(zAxis,sa*scale);
            az.copy(zAxis).multiplyScalar(ca*scale).addScaledVector(yAxis,-sa*scale);
            m.makeBasis(unit.copy(xAxis).multiplyScalar(scale),ay,az).setPosition(p);
            mesh.setMatrixAt(i,m);
          }
          mesh.instanceMatrix.needsUpdate=true;
        }
      };

      const hanging=K.group(0,0,0,0,party);hanging.name='Serpentinas presas aos varais';
      const curls=K.group(0,0,0,0,party);curls.name='Serpentinas enroladas no piso';
      const ribbons=[0xf53d86,0xffd54c,0x2ec4b6,0xff7232,0x9a5ae0,0x54ca69];
      const suspended=[[],[],[],[]];
      for(let i=0;i<16;i++){
        const flag=flags[Math.floor(R()*flags.length)];
        const reach=.8+R()*1.6;
        const size=Math.min(reach,flag.p.y-groundY(flag.p.x,flag.p.z)-1.88);
        suspended[i%suspended.length].push({ p:flag.p, yaw:i*2.39, size:Math.max(.5,size), c:ribbons[i%ribbons.length]});
      }
      const ribbonBatches=suspended.map((items,kind)=>{
        const shape=paperShell(24,1,(edge,u,t,p,n)=>{
          const lag=t*3.2+kind*1.78-u*6.2;
          const roll=u*(14+kind)+.82*Math.sin(lag)*u, sn=Math.sin(roll),cs=Math.cos(roll);
          const radius=.051*u+.065*Math.sin(Math.PI*u);
          const width=(2*edge-1)*(.020-.009*u);
          p.set(Math.sin(lag)*.23*u*u+(cs-1)*radius+width*cs,-u,Math.cos(lag*.76)*.20*u*u+sn*(radius+width));
          n.set(-sn*.0018,0,cs*.0018);
        },(u,v,s)=>s?tones[0]:tones[3]);
        const mesh=D(new T.InstancedMesh(shape.geometry,paper,items.length));hanging.add(mesh);
        mesh.name='Fitas helicoidais suspensas '+(kind+1);mesh.frustumCulled=false;
        items.forEach(({p,yaw,size,c},i)=>{
          m.makeRotationY(yaw).scale(unit.set(1,size,1)).setPosition(p);
          mesh.setMatrixAt(i,m);mesh.setColorAt(i,new T.Color(c));
        });
        const knotGeo=new T.TorusGeometry(.019,.005,5,8).rotateY(Math.PI/2);
        K.inst(knotGeo,knotTone,items.map(({p,yaw})=>[p.x,p.y,p.z,yaw]),{parent:hanging,cast:false});
        return shape;
      });
      const floorRibbons = [];
      for(let i=0;i<26;i++){
        const x=-14+R()*28,z=-4.4+R()*12.6,start=R()*6;
        const tone=new T.Color(ribbons[i%ribbons.length]);
        const shape=paperShell(18,1,(edge,u,t,p,n)=>{
          const a=start+u*(5.3+i%4*.93), nx=Math.cos(a), nz=Math.sin(a);
          const radius=u*(.24+i%5*.082), turn=(2*edge-1)*(.025-.010*u), lift=.010+.04*Math.pow(Math.sin(Math.PI*u),2);
          const xx=x+nx*(radius+turn*Math.cos(a*.87)),zz=z+nz*(radius+turn*Math.cos(a*.87));
          p.set(xx,groundY(xx,zz)+lift+turn*Math.sin(a*.87),zz);n.set(0,.0015,0);
        },(u,v,s)=>tone.clone().multiplyScalar(s?.76:1));
        floorRibbons.push(shape.geometry);
      }
      for(let first=0;first<floorRibbons.length;first+=7){
        const parts=floorRibbons.slice(first,first+7);
        const positions=[], normals=[], tint=[], indices=[];
        for(const g of parts){
          const index=positions.length/3;
          positions.push(...g.attributes.position.array);normals.push(...g.attributes.normal.array);tint.push(...g.attributes.color.array);
          for(const j of g.index.array)indices.push(index+j);
          g.dispose();
        }
        const geometry=new T.BufferGeometry();
        geometry.setAttribute('position',new T.Float32BufferAttribute(positions,3));
        geometry.setAttribute('normal',new T.Float32BufferAttribute(normals,3));
        geometry.setAttribute('color',new T.Float32BufferAttribute(tint,3));
        geometry.setIndex(indices);
        const mesh=K.add(geometry,paper,0,0,0,{parent:curls,cast:false});
        mesh.userData.count=parts.length;mesh.name='Espirais de papel achatadas '+(first/7+1);
      }

      const confettiGround=K.group(0,0,0,0,party);confettiGround.name='Papel picado assentado';
      const confettiAir=K.group(0,0,0,0,party);confettiAir.name='Chuva de confetes';
      const confettiShapes=[
        new T.Shape([[-.025,-.018],[.024,-.020],[.023,.018],[-.020,.020]].map(v=>new T.Vector2(...v))),
        new T.Shape([[-.015,-.027],[.013,-.027],[.014,.026],[-.013,.020]].map(v=>new T.Vector2(...v))),
        new T.Shape(Array.from({length:7},(_,i)=>new T.Vector2(.023*Math.cos(i*Math.PI*2/7),.020*Math.sin(i*Math.PI*2/7)))),
      ];
      const chip=confettiShapes.map((s,i)=>{
        const geo=new T.ExtrudeGeometry(s,{depth:.0019,steps:1,bevelEnabled:false});
        const p=geo.attributes.position, tint=[];
        for(let j=0;j<p.count;j++){
          const x=p.getX(j), y=p.getY(j), z=p.getZ(j);
          const fold=.008*(x/.025)**2+.004*Math.sin((x+y)*70+i)+z;
          p.setXYZ(j,x,y,fold);
          const face=z>0?.96:.65;tint.push(face,face,face);
        }
        geo.setAttribute('color',new T.Float32BufferAttribute(tint,3));
        geo.computeVertexNormals();return geo;
      });
      const confettiColors=[colors[0],colors[1],colors[2],colors[4],colors[5],colors[6],colors[3]];
      const strewn=[[],[],[]], painted=[[],[],[]];
      const scatter=(x,z,yaw,s,col,i)=>{
        const kind=i%chip.length;
        strewn[kind].push([x,groundY(x,z)+.002,z,yaw,s,-Math.PI/2]);
        painted[kind].push(new T.Color(col).multiplyScalar(.7+.31*shade()));
      };
      for(let j=0;j<confettiColors.length;j++){
        const color=confettiColors[j];
        for(let i=0;i<170;i++){
          const x=-14.5+R()*29,tone=R(),z=-6.5+R()*16.6,yaw=R()*6,s=.8+R()*.6;
          scatter(x,z,yaw,s*(.89+tone*.17),color,i+j);
        }
        for(let i=0;i<36;i++){
          const x=-9+R()*18,z=-12.6+R()*5.4,yaw=R()*6;
          scatter(x,z,yaw,1,color,i+j+1);
        }
      }
      strewn.forEach((items,i)=>{
        const mesh=K.inst(chip[i],paper,items,{parent:confettiGround,cast:false});
        mesh.name='Confete no piso · '+(i+1);
        painted[i].forEach((c,j)=>mesh.setColorAt(j,c));
      });
      const falling=[[],[],[]];
      for(let i=0;i<280;i++){
        const x=-14+R()*28,y=R()*6,z=-12+R()*22,speed=.3+R()*.4,phase=R()*6,spin=2+R()*4;
        falling[i%falling.length].push({index:i,x,y,z,speed,phase,spin,scale:.76+shade()*.47});
      }
      // Consome as mesmas reposições iniciais, em ordem, para preservar a semente da paisagem.
      const recycle=falling.flat().sort((a,b)=>a.index-b.index);
      for(const f of recycle){
        if(f.y < (f.z<-7&&Math.abs(f.x)<9.2?L1:0)+.05){f.y=6.5;f.x=-14+R()*28;}
        f.y=Math.max(f.y,groundY(f.x,f.z)+.07);
      }
      const airBatches=falling.map((items,i)=>{
        const mesh=D(new T.InstancedMesh(chip[i],paper,items.length));confettiAir.add(mesh);
        mesh.name='Confete em queda · '+(i+1);mesh.frustumCulled=false;mesh.instanceMatrix.setUsage(T.DynamicDrawUsage);
        items.forEach((f,j)=>mesh.setColorAt(j,new T.Color(confettiColors[f.index%confettiColors.length])));
        return mesh;
      });
      const turn = new T.Object3D(), gustRng=K.rng(1889);
      const animatePaper=(dt,t)=>{
        swayFlags(t);
        ribbonBatches.forEach(({update})=>update(t));
        for(const [kind,items] of falling.entries()){
          const mesh=airBatches[kind];
          for(let i=0;i<items.length;i++){
            const f=items[i], phase=f.phase;
            let x=f.x+.28*Math.sin(t*1.26+phase)+.11*Math.sin(t*2.28+f.z*.24);
            let z=f.z+.19*Math.cos(t*.92+phase);
            f.y-=dt*(f.speed+.095*Math.sin(t*3.4+phase));
            if(f.y<groundY(x,z)+.047){
              f.x=-13.9+gustRng()*27.8;f.z=-11.8+gustRng()*21.7;f.y=6.15+gustRng()*.48;
              x=f.x;z=f.z;
            }
            turn.position.set(x,f.y,z);
            turn.rotation.set(t*f.spin+phase,t*f.spin*.63,.68*Math.sin(t*1.53+phase));
            turn.scale.setScalar(f.scale);
            turn.updateMatrix();mesh.setMatrixAt(i,turn.matrix);
          }
          mesh.instanceMatrix.needsUpdate=true;
        }
      };
      animatePaper(0,0);
      K.tick(animatePaper);
    }

    // ------------------------------------------------------------ vagas (gente)
    { const cast = [[1.0, 2.1], [2.7, 2.8], [-1.9, 3.7], [7.9, 1.9], [-6.3, -1.0]], far = (x, z) => cast.every(([a, b]) => Math.hypot(a - x, b - z) > 0.85);
      for (const x of [-3, -1.6, -0.2, 1.2, 2.6, 4.0, 5.4, 6.8]) for (const z of [0.4, 1.5, 2.6, 3.7]) if (far(x, z)) K.slot(x, z, x, z + 1, 'dance');
      for (const x of [-9.4, -8.0, -6.6, -5.2]) for (const z of [0.7, 2.1]) if (far(x, z)) K.slot(x, z, -11.5, -1.5, 'dance');
      [[-7.65, -2.6], [-5.95, -2.6], [-1.6, -2.6]].forEach(([x, z]) => K.slot(x, z, x, z + 1, 'dance'));
      [[-12.5, 6.5], [-6.5, 6.8], [-1.0, 7.0], [1.8, 8.2], [-3.0, 9.0], [8.0, 8.4], [11.0, 8.6], [-10.5, 4.6], [-7.5, 4.2], [-12.6, 1.0], [12.9, -4.8], [-1.2, -5.2], [1.6, -5.4], [-13.2, -5.0], [13.4, 3.4]].forEach(([x, z]) => K.slot(x, z, x + (R() - 0.5) * 2, z + (R() - 0.5) * 2, 'talk'));
      [-13, -6.5, -2, 2.5, 7.5, 10.0].forEach(x => K.slot(x, 9.45, x, 14, 'view'));
      K.slot(-2.6, -5.4, -2.6, 0, 'selfie'); K.slot(-5.0, -5.4, -5.0, 0, 'selfie'); K.slot(-11.6, 8.9, -11.6, 0, 'selfie');
      // largo do mirante
      [-8.6, -6.6, 0.0, 2.6, 4.6, 7.4, 8.6].forEach(x => K.slot(x, -7.6, x, 0, 'view', 1));
      [-6.1, -4.4, -2.8, 3.9, 8.0].forEach(x => K.slot(x, -12.2, x, -20, 'view', 1));
      [[-7.0, -10.2], [-1.0, -9.6], [5.8, -9.6], [1.5, -10.3]].forEach(([x, z]) => K.slot(x, z, x + 0.5, z + 0.5, 'talk', 1));
      K.slot(-3.8, -11.9, -3.8, 0, 'selfie', 1); K.slot(8.2, -9.4, 8.2, 0, 'selfie', 1);
      [[-7.2, -8.8], [6.4, -8.8], [7.6, -10.4]].forEach(([x, z]) => K.slot(x, z, x, z + 1, 'dance', 1));
    }

    // ------------------------------------------------------------ encostas e casario de Santa Teresa
    const landscape=K.group();landscape.name='Paisagem de Santa Teresa e Guanabara';
    const atmosphere=K.group(0,0,0,0,landscape);atmosphere.name='Baía e relevos do horizonte';
    const ridgeNoise=(x,z)=>.43*Math.sin(x*.193+z*.128)+.28*Math.cos(x*.075-z*.28)+.16*Math.sin(x*.48+z*.395);
    const groundPalette=[0x334d30,0x68684a,0x627749,0x8d7c5b].map(c=>new T.Color(c));
    const coloredGround=(geo,describe)=>{
      const p=geo.attributes.position,col=[],color=new T.Color();
      for(let i=0;i<p.count;i++){
        const x=p.getX(i),z=p.getZ(i),n=ridgeNoise(x,z);
        const [y,earth]=describe(x,z,n);
        p.setY(i,y);
        color.copy(groundPalette[0]).lerp(groundPalette[2],.41+n*.32).lerp(groundPalette[3],earth)
          .lerp(groundPalette[1],Math.max(0,.17+.31*Math.sin(x*.047+z*.143))).toArray(col,col.length);
      }
      geo.setAttribute('color',new T.Float32BufferAttribute(col,3));geo.computeVertexNormals();
      return geo;
    };
    const suburbMat=K.vcol({roughness:.89,emissive:0x5a504a,emissiveIntensity:.13});
    const warmWindows=new T.MeshBasicMaterial({vertexColors:true,toneMapped:false});
    const earthMat=K.vcol({roughness:.97,emissive:0x253527,emissiveIntensity:.20});
    const unitBox=new T.BoxGeometry(1,1,1);
    const homeBand=(shape,w,h,d,x,y,z)=>shape.clone().scale(w,h,d).translate(x,y,z);
    const masonryBox=(w,h,d,x,y,z)=>homeBand(unitBox,w,h,d,x,y,z);
    const faceUnit=new T.PlaneGeometry(1,1);
    const wallFace=(w,h,x,y,z,yaw=0)=>faceUnit.clone().scale(w,h,1).rotateY(yaw).translate(x,y,z);
    const tileRoof=[0xa14f34,0xb46645,0x904837,0xbc7857,0x8e5847];
    const litWindows=[0xf4bb76,0xffd394,0xce955b,0xf6c480,0xe1ae83];
    const facadeColors=[0xe1bd7b,0xd59284,0x83a5b1,0xd4c7a7,0xa0b581,0xbc8265,0xad89ae,0xd7d4bc,0xd69691,0x81a5a2];
    const freePlot=([x,z,w,d,yaw],existing,pad)=>existing.every(h=>
      Math.abs(x-h.x)>(w*.5+h.hw+pad)||Math.abs(z-h.z)>(d*.5+h.hd+pad));
    const arrangeHome=({x,z,w,d,yaw},homes,sides)=>{
      const cosine=Math.abs(Math.cos(yaw)),sine=Math.abs(Math.sin(yaw)),hw=(w*cosine+d*sine)*.5,hd=(d*cosine+w*sine)*.5;
      for(let ring=0;ring<=21;ring++){
        const n=ring?14:1;
        for(let k=0;k<n;k++){
          const a=k*Math.PI*2/n+ring*.6,tx=x+ring*.73*Math.cos(a),tz=z+ring*.73*Math.sin(a);
          if(Math.abs(tx)>sides[0]||tz<sides[1]||tz>sides[2])continue;
          if(freePlot([tx,tz,hw*2,hd*2],homes,.19))return {x:tx,z:tz,hw,hd};
        }
      }
      return null;
    };
    const roofShell=(w,d,hh,hip)=>{
      const each=hip?w*.27:w*.5;
      const pos=[-w*.5,0,-d*.5,w*.5,0,-d*.5,w*.5,0,d*.5,-w*.5,0,d*.5,-each,hh,0,each,hh,0];
      const roof=new T.BufferGeometry();
      roof.setAttribute('position',new T.Float32BufferAttribute(pos,3));
      roof.setIndex([0,4,5,0,5,1,1,5,2,2,5,4,2,4,3,3,4,0]);
      roof.computeVertexNormals();return roof;
    };
    const buildHouse=(data,opts)=>{
      const {w,d,h,tone,k,cistern,yaw,roofTone,lamps}=data, {street,parts,windows}=opts;
      const p=street.x, q=street.z, terrain=opts.terrain;
      const raw=terrainPoint(p,q,terrain,data.floor),corners=[];
      for(const a of [-1,1])for(const b of [-1,1])corners.push(terrainPoint(p+a*street.hw*.88,q+b*street.hd*.88,terrain,raw));
      const cap=Math.max(raw,...corners)+.055, sole=Math.min(raw,...corners)-.16;
      const model=new T.Matrix4().makeRotationY(yaw).setPosition(p,cap,q);
      const pigment=new T.Color(tone),trim=pigment.clone().lerp(new T.Color(0xd8c6a5),.45).getHex();
      const sill=pigment.clone().multiplyScalar(.59).getHex();
      const patch=(g,c,set=parts)=>set.push([g.applyMatrix4(model),c]);
      const piece=(sx,sy,sz,x,y,z,c)=>patch(masonryBox(sx,sy,sz,x,y,z),c);
      piece(w+.08,cap-sole+.01,d+.11,0,(sole-cap)/2,0,0x8c8067);
      piece(w,h,d,0,h/2,0,tone);
      piece(w+.039,.106,d+.042,0,.083,0,sill);
      piece(w+.145,.102,d+.132,0,h-.075,0,trim);
      for(const u of [-1,1])for(const v of [-1,1]){
        piece(.108,h-.22,.088,u*(w*.5-.042),h*.5,v*(d*.5+.008),trim);
      }
      const floors=Math.min(3,Math.max(1,Math.round(h/2.31))),per=h/floors;
      const framePanel=(side,x,y,width,height,lit,door=false)=>{
        const front=d*.5*side, toneIndex=Math.abs(k+Math.round(x*20))%litWindows.length;
        const color=lit?litWindows[toneIndex]:0x5d5153;
        const face=(w,h,x,y,z,c,set=parts)=>patch(wallFace(w,h,x,y,front+side*z,side<0?Math.PI:0),c,set);
        face(width+.125,height+.108,x,y,.045,sill);
        face(width+.085,height+.064,x,y,.071,trim);
        face(width,height,x,y,.078,color,windows);
        piece(width+.16,.084,.175,x,y-height*.5-.008,front+side*.103,sill);
        if(door){
          face(.05,height-.068,x,y,.086,0x554037);
        }else{
          face(.033,height-.032,x,y,.085,sill);
          if((k+side)%3===0)face(width,.033,x,y+.004,.087,sill);
          if(k%4<=1&&width>.46){
            for(const a of [-1,1])face(.125,height+.016,x+a*(width*.5+.085),y,.095,k%2?0x4d7269:0x7a6352);
          }
        }
      };
      for(let floor=0;floor<floors;floor++){
        const y=floor*per+per*.62;
        for(const s of [-1,1])for(const v of [-1,1]){
          const width=Math.min(.71,w*.16),height=Math.min(.91,per*.39);
          framePanel(s,v*w*.25,y,width,height,lamps[(v+1)/2]&&(floor>0||k%3===0));
        }
        if(floor>0&&k%5===0){
          piece(w*.62,.106,.34,0,floor*per+.12,d*.5+.15,trim);
          piece(w*.62,.039,.039,0,floor*per+.48,d*.5+.29,0x6f655c);
          for(const x of [-.276,-.138,0,.138,.276])piece(.034,.31,.039,x*w,floor*per+.29,d*.5+.29,0x6f655c);
        }
      }
      framePanel(1,0,.76,Math.min(.71,w*.172),1.43,k%7===0,true);
      for(const s of [-1,1]){
        const z=d*.15*(k%2?1:-1),y=h*.56;
        piece(.046,.864,.641,s*(w*.5+.027),y,z,trim);
        patch(wallFace(.478,.703,s*(w*.5+.064),y,z,s*Math.PI/2),k%5===1?0xd6a978:0x5c5760,windows);
      }
      const flat=k%8===0, roofH=.59+w*.103+(k%4)*.045;
      if(flat){
        piece(w+.23,.175,d+.25,0,h+.02,0,0x867a70);
        for(const side of [-1,1]){
          piece(w+.24,.39,.135,0,h+.20,side*(d*.5+.066),trim);
          piece(.145,.39,d,side*(w*.5+.052),h+.20,0,trim);
        }
      }else{
        patch(roofShell(w+.36,d+.44,roofH,k%3!==1).translate(0,h+.035,0),roofTone);
        piece(w*(k%3===1?1.053:.66),.085,.128,0,h+roofH+.048,0,tileRoof[(k+2)%5]);
        for(const side of [-1,1]){
          piece(w+.373,.077,.096,0,h+.059,side*(d*.5+.192),sill);
          for(let i=1;i<=4;i++){
            const u=i/5,slant=faceUnit.clone().scale((w+.32)*(1-u*.32),.067,1)
              .rotateX(-Math.PI/2-side*Math.atan2(roofH,d*.5+.19))
              .translate(0,h+.084+roofH*u,side*(d*.5+.204)*(1-u));
            patch(slant,tileRoof[(k+i)%5]);
          }
        }
      }
      if(cistern){
        patch(new T.CylinderGeometry(.268,.303,.342,9).translate(w*.20,h+(flat?.31:roofH*.57)+.206,-d*.176),0x44647b);
        patch(new T.CylinderGeometry(.30,.288,.061,9).translate(w*.20,h+(flat?.31:roofH*.57)+.395,-d*.176),0x75919f);
      }else if(k%4===2){
        piece(.31,.62,.28,w*.26,h+roofH*.53+.18,-d*.16,0x996e5a);
        piece(.38,.079,.36,w*.26,h+roofH*.53+.49,-d*.16,trim);
      }
      opts.details.push({x:p,z:q,hw:street.hw,hd:street.hd,floor:cap,sole,roof:cap+h+(flat?.39:roofH),definedHeight:h});
    };
    const settleDistrict=(name,specs,terrain,limits,rotation)=>{
      const g=K.group(0,0,0,0,landscape);g.name=name;
      const homes=[], bins=new Map();
      for(const item of specs){
        const d={...item,yaw:rotation+item.yaw};
        const slot=arrangeHome(d,homes,limits);
        if(!slot)continue;
        homes.push(slot);
        const key=Math.floor(slot.x/24)+','+Math.floor(slot.z/17);
        if(!bins.has(key))bins.set(key,{parts:[],windows:[],details:[]});
        buildHouse(d,{...bins.get(key),street:slot,terrain});
      }
      for(const [span,{parts,windows,details}] of bins){
        const lot=K.group(0,0,0,0,g);lot.name='Quarteirão '+span;
        lot.userData.houses=details;
        K.merge(parts,suburbMat,{parent:lot,cast:false}).name='Casas, telhas, molduras e fundações';
        K.merge(windows,warmWindows,{parent:lot,cast:false}).name='Vidros e janelas acesas';
      }
      return homes;
    };

    const wall=K.group(0,L1,-13.25,0,landscape);wall.name='Arrimo de pedra atrás do mirante';
    const blocks=[],capBlocks=[],stoneTones=[0x93816a,0x85775d,0xa6947b,0xaf9e7e,0x7b705d];
    const earthRng=K.rng(11720);
    const base=K.mat(0x726757,{roughness:.96});
    K.box(18.84,6.78,.480,base,0,-3.53,.035,{parent:wall,cast:false})
      .name='Alvenaria do arrimo do mirante';
    for(let row=0;row<16;row++){
      const y=-6.75+row*.413;
      let x=-9.39;
      while(x<9.38){
        const w=Math.min(9.4-x,.54+earthRng()*.65);
        const geo=plankGeo(Math.max(.045,w-.018),.385,.116,.049)
          .translate(x+w*.5,y,.265+(earthRng()-.5)*.047);
        blocks.push([geo,stoneTones[(row+Math.floor(earthRng()*10))%stoneTones.length]]);
        x+=w;
      }
    }
    for(let i=0;i<19;i++)capBlocks.push([plankGeo(.978,.183,.701,.045).translate(-8.92+i*.99,-.206,0),stoneTones[(i+2)%5]]);
    K.merge(blocks,earthMat,{parent:wall,cast:false}).name='Fiadas de pedra irregulares';
    K.merge(capBlocks,suburbMat,{parent:wall,cast:false}).name='Capeamento de cantaria';
    const backStones=[],backRng=K.rng(636492),outlets=[-6.70,-2.20,2.25,6.60],drainRow=13;
    const makeRearLine=(row,a,b)=>{
      let x=a;
      while(x<b-.045){
        const proposed=.461+backRng()*.689,left=b-x;
        const width=left-proposed>.212?proposed:left;
        const stoneWidth=Math.max(.035,width-.025),height=.367+backRng()*.025;
        const geo=row>=8?plankGeo(stoneWidth,height,.168,.031):new T.BoxGeometry(stoneWidth,height,.168);
        geo.rotateZ((backRng()-.5)*.019)
          .translate(x+width/2,-6.75+row*.413,-.275+(backRng()-.5)*.038);
        backStones.push([geo,stoneTones[(row+Math.floor(backRng()*4))%stoneTones.length]]);
        x+=width;
      }
    };
    for(let row=0;row<16;row++){
      if(row!==drainRow){makeRearLine(row,-9.4,9.4);continue;}
      let edge=-9.4;
      for(const x of outlets){makeRearLine(row,edge,x-.235);edge=x+.235;}
      makeRearLine(row,edge,9.4);
    }
    K.merge(backStones,earthMat,{parent:wall,cast:false}).name='Cantaria aparente na face voltada ao vale';
    const throat=new T.Shape([[-.221,-.184],[.221,-.184],[.222,.155],[.162,.194],
      [-.161,.194],[-.226,.161]].map(p=>new T.Vector2(...p)));
    throat.holes.push(new T.Path([[-.098,-.078],[.099,-.078],[.095,.054],[.058,.090],
      [-.066,.084],[-.095,.047]].map(p=>new T.Vector2(...p))));
    const frame=new T.ExtrudeGeometry(throat,{depth:.152,bevelEnabled:true,
      bevelThickness:.012,bevelSize:.010,bevelSegments:1,curveSegments:1});
    const rim=K.mat(0xa89a87,{roughness:.94}),inner=K.mat(0x494235,{roughness:.94});
    for(const [i,x] of outlets.entries()){
      const drain=K.group(x,-6.75+drainRow*.413,-.213,Math.PI,wall);
      drain.name='Saída de água do arrimo do mirante '+(i+1);
      const fit={parent:drain,cast:false};
      K.add(frame,rim,0,0,0,fit).name='Cantoneira vazada do dreno do mirante';
      K.box(.198,.168,.015,inner,0,0,-.006,fit).name='Rebaixo escuro do dreno do mirante';
      K.add(plankGeo(.212,.034,.193,.007).rotateX(.095),rim,0,-.092,.078,fit)
        .name='Peitoril do dreno do mirante';
    }

    const rearJitter=Array.from({length:341},()=>R()-.5);
    const rearGround=(x,z,n)=>{
      const a=T.MathUtils.clamp((x+110)/220*30,0,29.9999),b=T.MathUtils.clamp((-z-13)/51*10,0,9.9999);
      const i=Math.floor(a),j=Math.floor(b);
      const n0=T.MathUtils.lerp(rearJitter[j*31+i],rearJitter[j*31+i+1],a-i);
      const n1=T.MathUtils.lerp(rearJitter[(j+1)*31+i],rearJitter[(j+1)*31+i+1],a-i);
      const slope=-.65+(z+13)*.505;
      const texture=T.MathUtils.lerp(n0,n1,b-j)*1.18+n*.64;
      return [slope+texture,Math.max(0,.235+.30*Math.sin(x*.09+z*.13))];
    };
    const rearHillGeometry=coloredGround(new T.PlaneGeometry(220,53,62,28).rotateX(-Math.PI/2).translate(0,0,-38.6),rearGround);
    const rearHill=K.add(rearHillGeometry,earthMat,0,0,0,{parent:landscape,cast:false});
    rearHill.name='Solo inclinado sob a vegetação do mirante';
    rearHill.updateMatrixWorld(true);
    {
      const plots=[];
      for(let k=0;k<120;k++){
        const x=(R()-.5)*120,s=.08+R()*.85;
        if(Math.abs(x)<13&&s<.2)continue;
        const z=-16-s*44,w=2.5+R()*4,h=2.4+R()*4.5,d=2.5+R()*3,col=Math.floor(R()*facadeColors.length);
        const roofTone=R()<.5?tileRoof[(k+col)%5]:tileRoof[(k+col+2)%5],cistern=R()<.6;
        const lamps=[R()<.45,R()<.45];
        plots.push({x,z,w,h,d,yaw:.15*Math.sin(k*4.1+.3),floor:-3.2-s*25,k,tone:facadeColors[col],roofTone,cistern,lamps});
      }
      const homes=settleDistrict('Casario da encosta atrás do mirante',plots,[rearHill],[66,-61,-17.7],0);
      const backGarden=K.group(0,0,0,0,grove);backGarden.name='Bosque atrás do mirante';
      const stands=[[],[],[],[],[]];
      for(let k=0;k<160;k++){
        const x=(R()-.5)*140,s=R(),z=-15-s*44,yaw=R()*3,scale=1.2+R()*2.2;
        const [tx,tz]=outsideHouses(x,z,homes,.29,-58.6,-14.9);
        const ground=terrainPoint(tx,tz,[rearHill],-3.2-s*25);
        const column=scale*(.88+.154*Math.sin(k+.71));
        stands[k%3].push([tx,ground-.025,tz,yaw,[scale,scale*.90,column]]);
      }
      forestParts(stands,backGarden);
    }

    // ------------------------------------------------------------ prédios do baixo da cidade, litoral e baía
    const distant=K.group(0,0,0,0,atmosphere);distant.name='Cidade baixa junto à enseada';
    const distanceMat=new T.MeshBasicMaterial({vertexColors:true,fog:false,toneMapped:false});
    const horizonBlue=new T.Color(0xb48787), blueBath=new T.Color(0x7382a1);
    const shadedDistance=(mesh,amount,scale=1)=>{
      const {position,normal,color}=mesh.geometry.attributes;
      const n=new T.Vector3(),light=new T.Vector3(-.61,.65,.51).normalize(),tint=new T.Color();
      for(let i=0;i<position.count;i++){
        n.fromBufferAttribute(normal,i);
        const lit=.55+Math.max(0,n.dot(light))*.42+Math.max(0,n.y)*.12;
        tint.fromBufferAttribute(color,i).multiplyScalar(lit*scale).lerp(horizonBlue,amount).convertSRGBToLinear();
        color.setXYZ(i,tint.r,tint.g,tint.b);
      }
      return mesh;
    };
    {
      const buildings=[],windows=[];
      const tones=[0xcdb5a0,0xc9b6a0,0x8f9aab,0xc6bd9d,0xb69585,0x9fa6ae,0xb59b8d];
      for(let k=0;k<90;k++){
        const x=-120+R()*240,z=-62-R()*30,w=4+R()*8,h=4+R()*26;
        const d=w*(.63+.18*Math.sin(k*12.17)),y=-28.10,tone=tones[k%tones.length];
        const b=(a,b,c,i,j,l,f)=>buildings.push([masonryBox(a,b,c,x+i,y+j,z+l),f]);
        b(w,h,d,0,h*.5,0,tone);
        b(w+.19,.23,d+.22,0,h+.102,0,0xa89c96);
        b(w*(k%3?.37:.65),.97+(k%3)*.44,d*.39,w*.13,h+.46,d*.12,tones[(k+3)%tones.length]);
        if(k%6===0){
          b(w*.12,2.5,d*.12,-w*.24,h+1.32,d*.07,0xa39d9a);
          b(w*.28,.093,.11,-w*.24,h+2.31,d*.07,0x7f7f8e);
        }
        const floors=Math.max(1,Math.floor(h/2.79));
        for(let j=0;j<floors;j++){
          const levelY=1.02+(j+.15)*(h-1.4)/floors;
          if((k+j)%6===0)b(w+.06,.131,d+.12,0,levelY-.67,0,0x8d8891);
          for(let i=0;i<3;i++){
            const tone=(k*19+j*7+i*13)%13<6?0xe4b383:0x545f73;
            const xx=w*(i-1)*.252;
            windows.push([wallFace(w*.147,.53+(j%3)*.22,x+xx,y+levelY,z+d*.5+.029),tone]);
          }
        }
      }
      shadedDistance(K.merge(buildings,distanceMat,{parent:distant,cast:false}),.26).name='Noventa edifícios escalonados';
      shadedDistance(K.merge(windows,distanceMat,{parent:distant,cast:false}),.23,1.07).name='Pavimentos, faixas de vidro e janelas';
    }
    const shoreMesh=(shore,land,segments)=>{
      const vertices=[],colors=[],faces=[];
      const dark=new T.Color(0x354e49), sand=new T.Color(0xb69d77), edge=new T.Color(0x62827d), tint=new T.Color();
      for(let u=0;u<=segments;u++){
        const a=u/segments;
        const [x,y,z]=shore(a),[lx,ly,lz]=land(a);
        for(const [i,part] of [[0,[x,y-.075,z]],[1,[x,y+.085,z+1.55]],[2,[lx,ly,lz]]]){
          vertices.push(...part);
          tint.copy(i===0?edge:i===1?sand:dark).multiplyScalar(.88+.13*Math.sin(a*47+i*.45)).convertSRGBToLinear().toArray(colors,colors.length);
        }
        if(u){
          const k=u*3;faces.push(k-3,k-2,k,k,k-2,k+1,k-2,k-1,k+1,k+1,k-1,k+2);
        }
      }
      const geo=new T.BufferGeometry();
      geo.setAttribute('position',new T.Float32BufferAttribute(vertices,3));
      geo.setAttribute('color',new T.Float32BufferAttribute(colors,3));geo.setIndex(faces);geo.computeVertexNormals();return geo;
    };
    const coastMat=new T.MeshBasicMaterial({vertexColors:true,fog:false,toneMapped:false,side:T.DoubleSide});
    const shoreline=u=>[-157+u*312,-28.43,-99+4.8*Math.cos(u*8.4)+1.7*Math.cos(u*32.2)];
    K.add(shoreMesh(shoreline,u=>[-157+u*312,-27.94,-55],128),coastMat,0,0,0,
      {parent:distant,cast:false}).name='Linha da praia e solo da cidade';
    for(const [x,z,d] of [[-76,-106,10],[2,-106,9.5],[71,-104,13]]){
      K.add(masonryBox(3.4,.22,d,0,0,0),K.mat(0x746e60,{roughness:.97}),x,-28.23,z,{parent:distant,cast:false});
    }

    const ocean=K.group(0,0,0,0,atmosphere);ocean.name='Água e embarcações de Guanabara';
    const waterHeight=-28.51;
    const tide=(x,z,t)=>.103*Math.sin(.117*x+.089*z+.97*t)+.063*Math.cos(.182*x-.091*z-1.24*t);
    const ripples=K.canvasTex(512,512,(ctx,w,h)=>{
      ctx.fillStyle='#c2d1e1';ctx.fillRect(0,0,w,h);
      for(let i=0;i<900;i++){
        const tint=[R(),R(),R()],opacity=R(),weight=R(),x=R()*w,y=R()*h,length=R();
        ctx.strokeStyle=i%4?
          'rgba(246,224,212,'+(.085+opacity*.21)+')':'rgba(93,122,150,'+(.06+opacity*.18)+')';
        ctx.lineWidth=.6+weight*1.8;
        const l=6+length*31;
        ctx.beginPath();ctx.moveTo(x,y);
        ctx.quadraticCurveTo(x+l*.54,y+.54+tint[0]*2.2,x+l,y+(tint[1]-tint[2])*2.9);ctx.stroke();
      }
    },[47,34]);
    const seaGeo=new T.PlaneGeometry(1260,875,54,42).rotateX(-Math.PI/2).translate(0,0,-469);
    const sp=seaGeo.attributes.position, seaColors=[],seaTint=new T.Color();
    const nearWater=new T.Color(0x426982), blueWater=new T.Color(0x4f718d), evening=new T.Color(0xbc8fa4);
    for(let i=0;i<sp.count;i++){
      const x=sp.getX(i),z=sp.getZ(i);
      const fade=T.MathUtils.clamp((-z-70)/620,0,1),
        reflection=Math.exp(-Math.pow((x-35)/(30+24*fade),2))*(.14+fade*.41);
      seaTint.copy(nearWater).lerp(blueWater,fade).lerp(evening,Math.max(reflection,fade*.43));
      seaTint.lerp(blueBath,.08*Math.max(0,Math.sin(x*.04-z*.035)));
      seaTint.convertSRGBToLinear().toArray(seaColors,seaColors.length);
    }
    seaGeo.setAttribute('color',new T.Float32BufferAttribute(seaColors,3));
    const clock={value:0};
    const bayMaterial=new T.MeshBasicMaterial({vertexColors:true,map:ripples,fog:false,toneMapped:false});
    bayMaterial.onBeforeCompile=shader=>{
      shader.uniforms.bayClock=clock;
      shader.vertexShader='uniform float bayClock;\nvarying vec2 baySurface;\n'+shader.vertexShader.replace('#include <begin_vertex>',
        '#include <begin_vertex>\nbaySurface=position.xz;\ntransformed.y += .103*sin(.117*position.x+.089*position.z+.97*bayClock)+.063*cos(.182*position.x-.091*position.z-1.24*bayClock);');
      shader.fragmentShader='uniform float bayClock;\nvarying vec2 baySurface;\n'+shader.fragmentShader.replace('#include <map_fragment>',
        '#include <map_fragment>\nfloat shimmer = sin(baySurface.x*.41+baySurface.y*.86+bayClock*.84)*cos(baySurface.x*.16-baySurface.y*.55-bayClock*.77);\ndiffuseColor.rgb += vec3(.065,.083,.110)*smoothstep(.78,.99,shimmer);');
    };
    const sea=D(K.add(seaGeo,bayMaterial,0,waterHeight,0,{parent:ocean,cast:false}));
    sea.name='Malha de água com ondulação';
    // Na baía distante, o chão da mira usa o nível médio. As ondulações são desenhadas na GPU.
    const surfacePlane=new T.Plane(new T.Vector3(0,1,0),-waterHeight);
    const laserPoint=new T.Vector3();
    sea.raycast=(raycaster,intersections)=>{
      if(raycaster.ray.direction.y>=0||!raycaster.ray.intersectPlane(surfacePlane,laserPoint))return;
      if(Math.abs(laserPoint.x)>630||Math.abs(laserPoint.z+469)>437.5)return;
      const distance=raycaster.ray.origin.distanceTo(laserPoint);
      if(distance>=raycaster.near&&distance<=raycaster.far)
        intersections.push({distance,point:laserPoint.clone(),object:sea});
    };
    const boatDeck=K.mat(0xe7dfc7,{roughness:.72});
    const marineIron=K.mat(0x4c6570,{roughness:.43,metalness:.30});
    const sailMat=K.mat(0xf0e5d0,{side:T.DoubleSide,roughness:.88,emissive:0xcebcaa,emissiveIntensity:.45});
    const sailWarm=K.mat(0xd5ae86,{side:T.DoubleSide,roughness:.87,emissive:0xbe9678,emissiveIntensity:.37});
    const wake=new T.MeshBasicMaterial({vertexColors:true,transparent:true,opacity:.48,depthWrite:false,
      side:T.DoubleSide,blending:T.AdditiveBlending,toneMapped:false});
    const hullShape=(l,b)=>{
      const rings=[[.01,-.34],[.57,-.32],[.90,-.183],[1,.29],[.98,.37]];
      const pts=[],tri=[];
      const contour=[[-.27,-.51],[.27,-.51],[.45,-.35],[.50,.02],[.38,.26],[.21,.44],[0,.62],[-.21,.44],[-.38,.26],[-.50,.02],[-.45,-.35]];
      const n=contour.length;
      for(const [s,y] of rings)for(const [x,z] of contour)pts.push(x*b*s,y,z*l*(.58+.42*s));
      for(let k=0;k<rings.length-1;k++)for(let i=0;i<n;i++){
        const a=k*n+i,b=k*n+(i+1)%n;
        tri.push(a,a+n,b,b,a+n,b+n);
      }
      const rim=(rings.length-1)*n;
      for(let i=1;i+1<n;i++)tri.push(0,i,i+1,rim,rim+i+1,rim+i);
      const geo=new T.BufferGeometry();
      geo.setAttribute('position',new T.Float32BufferAttribute(pts,3));
      geo.setIndex(tri);geo.computeVertexNormals();return geo;
    };
    const makeSail=(l,h,z,reverse)=>{
      const geo=new T.BufferGeometry(),pos=[],idx=[],rows=7;
      for(let j=0;j<=rows;j++){
        const r=j/rows;
        for(let i=0;i<=2;i++){
          const v=i/2,span=l*(1-r*.96)*v,
            dome=(.10+.12*(1-r))*Math.sin(v*Math.PI)*Math.sin(Math.PI*(.07+r*.90));
          pos.push(dome+.035*r,h*r-.18*v*v*(1-r),z+span*(reverse?-1:1));
          if(j&&i){const k=j*3+i;idx.push(k-4,k-3,k,k-4,k,k-1);}
        }
      }
      geo.setAttribute('position',new T.Float32BufferAttribute(pos,3));geo.setIndex(idx);geo.computeVertexNormals();return geo;
    };
    const buildBoat=(j,x,z,yaw,l)=>{
      const boat=D(K.group(x,waterHeight,z,yaw,ocean));boat.name=(j%2?'Veleiro ':'Lancha ')+(j+1);
      const deckY=.36,width=j%2?1.34:1.65;
      const vessel=K.mat([0x356375,0x697971,0x754a4c,0xb99465,0x527789,0xa07855,0x607a8e][j],{roughness:.59});
      K.add(hullShape(l,width),vessel,0,0,0,{parent:boat,cast:false}).name='Casco afilado, convés e espelho de popa';
      K.add(hullShape(l*.94,width*.91).scale(1,.16,1),boatDeck,0,.309,.012,{parent:boat,cast:false});
      K.box(width*.65,.111,l*.43,marineIron,0,deckY+.036,-l*.15,{parent:boat,cast:false});
      for(const side of [-1,1]){
        const edge=side*width*.423;
        tube([[edge,deckY+.02,-l*.44],[edge*.99,deckY+.03,-l*.18],[edge*.92,deckY+.04,l*.17],
          [edge*.48,deckY+.04,l*.39],[0,deckY+.04,l*.53]],.028,boatDeck,{parent:boat,seg:9,rs:5,cast:false});
      }
      if(j%2){
        K.cyl(.035,.056,4.38,boatDeck,0,2.56,l*.067,{parent:boat,cast:false},8);
        K.add(makeSail(l*.55,3.8,0,true),sailMat,0,deckY+.32,l*.057,{parent:boat,cast:false}).name='Vela mestra enfunada';
        K.add(makeSail(l*.33,2.76,0,false),sailWarm,0,.565,l*.090,{parent:boat,cast:false}).name='Vela de proa';
        K.add(rod([0,deckY+.43,l*.058],[0,deckY+.34,-l*.50],.035,.028,7),marineIron,0,0,0,{parent:boat,cast:false});
        for(const s of [-1,1])K.add(rod([0,deckY+4.04,l*.067],[s*.50,deckY,l*.13],.015,.014,5),marineIron,0,0,0,
          {parent:boat,cast:false});
      }else{
        K.add(plankGeo(width*.66,.82,l*.38,.098),boatDeck,0,deckY+.40,l*.052,{parent:boat,cast:false}).name='Cabine com teto arredondado';
        for(const side of [-1,1]){
          const f=K.add(plankGeo(.039,.246,l*.115,.015),marineIron,side*width*.334,deckY+.525,l*.12,{parent:boat,cast:false});
          f.name='Vidro de bordo';
        }
        K.box(width*.53,.23,.052,marineIron,0,deckY+.54,l*.246,{parent:boat,cast:false});
        K.box(width*.38,.27,.25,vessel,0,deckY+.08,-l*.49,{parent:boat,cast:false});
        K.cyl(.023,.041,.58,boatDeck,0,deckY+1.024,-l*.067,{parent:boat,cast:false},6);
      }
      const trail=D(K.group(0,0,0,0,ocean));trail.name='Esteira da embarcação '+(j+1);
      for(const dir of [-1,1]){
        const shape=new T.BufferGeometry(),p=[],ix=[],ink=[];
        for(let k=0;k<=11;k++){
          const u=k/11,px=dir*(.12+1.10*u+.33*Math.sin(u*2.1)),pz=-l*.45-u*(2.65+l*.60);
          const width=.015+.058*Math.sin(Math.PI*u), sheen=.19+(.47+.14*Math.sin(u*19))*(1-u);
          p.push(px-width,.088+.012*Math.cos(u*9),pz,px+width,.099+.011*Math.sin(u*12),pz);
          ink.push(sheen*.77,sheen*.88,sheen,sheen*.77,sheen*.88,sheen);
          if(k){const a=k*2;ix.push(a-2,a,a-1,a,a+1,a-1);}
        }
        shape.setAttribute('position',new T.Float32BufferAttribute(p,3));
        shape.setAttribute('color',new T.Float32BufferAttribute(ink,3));shape.setIndex(ix);shape.computeVertexNormals();
        K.add(shape,wake,0,0,0,{parent:trail,cast:false});
      }
      const speed=.021+j*.002,wander=6.5+j*1.4,swell=wander*.47,dir=vec([Math.sin(yaw),0,Math.cos(yaw)]);
      const cross=new T.Vector3(dir.z,0,-dir.x);
      const center=new T.Vector3(x,0,z),point=new T.Vector3(),tangent=new T.Vector3();
      const orbit=(angle,origin,out)=>out.copy(origin).addScaledVector(dir,wander*Math.sin(angle)).addScaledVector(cross,swell*Math.cos(angle));
      const move=t=>{
        const phase=t*speed+j*.59;
        orbit(phase,center,point);
        tangent.copy(dir).multiplyScalar(wander*Math.cos(phase)).addScaledVector(cross,-swell*Math.sin(phase));
        const seaY=waterHeight+tide(point.x,point.z,t),heading=Math.atan2(tangent.x,tangent.z);
        boat.position.set(point.x,seaY,point.z);
        boat.rotation.set(.024*Math.sin(t*1.19+j),heading,.043*Math.sin(t*.97+j),'YXZ');
        trail.position.copy(boat.position);trail.rotation.y=heading;
        trail.scale.z=.55+.45*tangent.length()/wander;
      };
      const settle=(onLand,reserved)=>{
        const berth=wander+l*.67+1;
        const candidate=new T.Vector3(),sample=new T.Vector3();
        for(let ring=0;ring<=18;ring++){
          const n=ring?14:1;
          for(let i=0;i<n;i++){
            const a=i*Math.PI*2/n+j*.44,dx=ring*4.3*Math.cos(a),dz=ring*4.3*Math.sin(a);
            candidate.set(x+dx,0,z+dz);
            if(candidate.z>-115||reserved.some(({point,radius})=>point.distanceTo(candidate)<berth+radius))continue;
            let blocked=false;
            for(let k=0;k<24;k++){
              orbit(k*Math.PI/12,candidate,sample);
              if(onLand(sample.x,sample.z,l*.67+1)){blocked=true;break;}
            }
            if(!blocked){
              center.copy(candidate);
              reserved.push({point:center.clone(),radius:berth});
              boat.userData.orbit={center:center.toArray(),direction:dir.toArray(),wander,swell,speed,phase:j*.59,berth};
              return;
            }
          }
        }
      };
      return {move,settle};
    };
    const boats=Array.from({length:7},(_,j)=>buildBoat(j,-60+R()*140,-120-R()*200,R()*6,3+R()*3));
    const animateBay=t=>{
      clock.value=t;ripples.offset.set(t*.004,Math.sin(t*.081)*.033);boats.forEach(({move})=>move(t));
    };
    animateBay(0);K.tick((dt,t)=>animateBay(t));
    // ------------------------------------------------------------ morros, teleférico e Corcovado
    const highlands=K.group(0,0,0,0,atmosphere);highlands.name='Relevos ao redor da baía';
    const granite=[0xa3898d,0x625365].map(c=>new T.Color(c));
    const Atlantic=[0x58764b,0x294534].map(c=>new T.Color(c));
    const lighting=new T.Vector3(-.62,.67,.43).normalize();
    const hill=({name,x,z,base=waterHeight-.6,height,rx,rz,profile,haze=.19,wood=.34,tilt=.0,twist=.0,steps=24,sides=44})=>{
      const radial=[],ys=[],faces=[],colors=[];
      const contour=new T.CatmullRomCurve3(profile.map(([age,radius],i)=>new T.Vector3(age,radius,i)),false,'catmullrom',.45);
      for(let j=0;j<=steps;j++){
        const [u,r]=contour.getPoint(j/steps).toArray();
        ys.push(u);
        for(let i=0;i<sides;i++){
          const a=i/sides*Math.PI*2,p=a+twist*u;
          const n=.08*Math.sin(a*5+u*8)+.045*Math.cos(a*11-u*19)+.028*Math.cos(a*17+u*12);
          const fold=1+n*(.78+Math.sin(Math.PI*u)*.8);
          const ridge=Math.sin(a*3+twist)*Math.sin(Math.PI*u)*.036;
          radial.push(x+rx*(r*Math.cos(p)*fold+tilt*u*u),base+height*(u+ridge),z+rz*(r*Math.sin(p)*fold+.035*u*u));
          if(j<steps){const a=j*sides+i,b=j*sides+(i+1)%sides;faces.push(a,a+sides,b,b,a+sides,b+sides);}
        }
      }
      const top=steps*sides;for(let i=1;i+1<sides;i++)faces.push(top,top+i+1,top+i);
      const geo=new T.BufferGeometry();
      geo.setAttribute('position',new T.Float32BufferAttribute(radial,3));
      geo.setIndex(faces);geo.computeVertexNormals();
      const normal=geo.attributes.normal, n=new T.Vector3(),t=new T.Color(),rock=new T.Color(),soil=new T.Color();
      for(let j=0;j<=steps;j++)for(let i=0;i<sides;i++){
        const a=i/sides*Math.PI*2,u=ys[j],row=j*sides+i;
        n.fromBufferAttribute(normal,row);
        const sun=.27+.59*Math.max(0,n.dot(lighting))+.13*Math.max(0,n.y);
        const exposed=T.MathUtils.smoothstep(u+Math.sin(a*7+u*13)*.059+Math.cos(a*4)*.08,wood-.10,wood+.14);
        const seam=.88+.15*Math.sin(a*3+u*7)+.10*Math.cos(a*15+u*35);
        rock.copy(granite[1]).lerp(granite[0],sun).multiplyScalar(seam);
        soil.copy(Atlantic[1]).lerp(Atlantic[0],sun).multiplyScalar(.91+.14*Math.sin(a*9+u*15));
        t.copy(soil).lerp(rock,exposed).lerp(horizonBlue,haze).convertSRGBToLinear().toArray(colors,colors.length);
      }
      geo.setAttribute('color',new T.Float32BufferAttribute(colors,3));
      const o=K.add(geo,distanceMat,0,0,0,{parent:highlands,cast:false});o.name=name;o.updateMatrixWorld(true);return o;
    };
    const lowProfile=[[0,.86],[.11,1],[.25,.96],[.45,.82],[.64,.63],[.81,.4],[.93,.21],[1,.034]];
    const sugar=hill({name:'Pão de Açúcar em granito',x:62,z:-240,rx:35,rz:32,height:92,wood:.47,tilt:.17,twist:.11,
      profile:[[0,1],[.13,1],[.27,.83],[.43,.69],[.61,.62],[.77,.45],[.91,.30],[.98,.17],[1,.026]]});
    const urca=hill({name:'Morro da Urca',x:22,z:-203,rx:34,rz:28,height:49,wood:.61,tilt:.12,twist:-.12,
      profile:[[0,1],[.16,1],[.35,.88],[.64,.70],[.82,.55],[.94,.32],[.99,.22],[1,.082]]});
    const praia=hill({name:'Pontal da Praia Vermelha',x:-18,z:-164,rx:24,rz:14,height:5.8,wood:.85,haze:.17,profile:lowProfile,steps:12,sides:31});
    for(const [i,[x,z,rx,h]] of [[-170,-480,111,54],[-56,-510,92,73],[58,-483,85,49],[183,-475,139,68]].entries()){
      hill({name:'Crista de Niterói '+(i+1),x,z,rx,rz:44+i*4,height:h,haze:.56,wood:.73,tilt:(i-1.5)*.09,
        profile:lowProfile,steps:15,sides:34});
    }
    hill({name:'Encosta verde a oeste da baía',x:-97,z:-102,rx:64,rz:53,height:74,wood:.78,tilt:-.18,profile:lowProfile});
    hill({name:'Encosta verde a leste da baía',x:123,z:-88,rx:68,rz:50,height:67,wood:.84,tilt:.13,profile:lowProfile});
    hill({name:'Esporão a oeste de Santa Teresa',x:-81,z:-10,base:-23,rx:47,rz:69,height:44,wood:.84,tilt:-.12,profile:lowProfile});
    hill({name:'Esporão a leste de Santa Teresa',x:78,z:4,base:-25,rx:47,rz:68,height:42,wood:.85,tilt:.16,profile:lowProfile});
    const corcovado=hill({name:'Corcovado',x:-163,z:-181,rx:66,rz:61,height:72,wood:.73,tilt:.18,twist:-.19,haze:.20,
      profile:[[0,.96],[.12,1],[.28,.91],[.44,.72],[.60,.56],[.77,.51],[.89,.31],[.96,.21],[1,.055]]});
    const crownX=-163+66*.18,crownZ=-181+61*.035;
    const summitAt=(x,z,peaks,fallback)=>{
      const ray=new T.Raycaster(new T.Vector3(x,165,z),new T.Vector3(0,-1,0),0,249);
      return ray.intersectObjects(peaks,false)[0]?.point.y??fallback;
    };
    const islands=highlands.children.filter(o=>o.isMesh).map(o=>({mesh:o,bounds:new T.Box3().setFromObject(o)}));
    const navigationAreas=[];
    for(const motion of boats){
      motion.settle((x,z,padding)=>{
        for(const [dx,dz] of [[0,0],[padding,0],[-padding,0],[0,padding],[0,-padding]]){
          const px=x+dx,pz=z+dz;
          const close=islands.filter(({bounds:{min,max}})=>px>=min.x&&px<=max.x&&pz>=min.z&&pz<=max.z).map(group=>group.mesh);
          if(close.length&&summitAt(px,pz,close,waterHeight-.7)>waterHeight-.22)return true;
        }
        return false;
      },navigationAreas);
    }
    animateBay(0);
    const peak=summitAt(crownX,crownZ,[corcovado],41.5);
    const cr=K.group(crownX,peak-.24,crownZ,.28,highlands);cr.name='Cristo Redentor no Corcovado';
    const soap=new T.MeshBasicMaterial({color:new T.Color(0xe3dfd6).convertSRGBToLinear(),fog:false,toneMapped:false});
    const soapShade=new T.MeshBasicMaterial({color:new T.Color(0xb1a6a3).convertSRGBToLinear(),fog:false,toneMapped:false});
    const plinth=new T.MeshBasicMaterial({color:new T.Color(0xb09c96).convertSRGBToLinear(),fog:false,toneMapped:false});
    for(const [w,h,d,y] of [[6.0,.26,5,.115],[4.9,.19,4,.343],[2.53,1.25,2.27,.93],[2.89,.18,2.61,1.61],[2.16,.113,1.96,1.75]]){
      K.add(plankGeo(w,h,d,.082),plinth,0,y,0,{parent:cr,cast:false}).name='Base de degraus e pedestal';
    }
    const statue=K.group(0,1.80,0,0,cr);statue.name='Estátua com túnica e braços abertos';
    const robe=new T.LatheGeometry([[.66,0],[.68,.12],[.61,.58],[.54,1.72],[.49,2.79],[.53,3.64],[.61,4.14],
      [.48,4.59],[.26,4.66],[.18,4.82],[0,4.82]].map(([r,y])=>new T.Vector2(r,y)),15).scale(1,1,.68);
    const cloth=robe.attributes.position;
    for(let i=0;i<cloth.count;i++){
      const x=cloth.getX(i),y=cloth.getY(i),z=cloth.getZ(i),a=Math.atan2(z,x),
        crease=.045*Math.sin(a*8+y*.82)+.037*Math.cos(a*4-y*.68);
      cloth.setXYZ(i,x*(1+crease),y,z*(1+crease)+.045*Math.sin(y*.67));
    }
    robe.computeVertexNormals();
    K.add(robe,soap,0,0,0,{parent:statue,cast:false}).name='Túnica esculpida';
    for(const x of [-.22,.22]){
      K.add(plankGeo(.44,.17,.62,.065),soap,x,.036,.147,{parent:statue,cast:false});
    }
    const bust=new T.SphereGeometry(.433,16,10).scale(.73,1.151,.77);
    K.add(bust,soap,0,5.085,.038,{parent:statue,cast:false}).name='Cabeça em pedra';
    K.add(new T.SphereGeometry(.209,11,6).scale(.83,.92,1),soapShade,0,4.86,.190,{parent:statue,cast:false});
    const relief=new T.MeshBasicMaterial({color:new T.Color(0xc6bcb3).convertSRGBToLinear(),fog:false,toneMapped:false});
    for(const [i,x] of [-.45,-.29,-.11,.13,.31,.46].entries()){
      const fold=[[x*1.33,.12,.326],[x*1.14,.96,.389],[x*.97,1.87,.349],[x*.85,2.89,.299],
        [x*.91,3.67,.327],[x,4.21,.298]];
      tube(fold,.034+(i%3)*.008,i%2?relief:soap,{parent:statue,seg:12,rs:5,cast:false});
    }
    K.add(plankGeo(.118,.182,.134,.035),soap,0,5.083,.330,{parent:statue,cast:false}).name='Nariz em relevo';
    K.add(new T.SphereGeometry(.326,12,7,0,Math.PI*2,0,1.54).scale(.99,.94,1.03),relief,0,5.209,.034,
      {parent:statue,cast:false}).name='Contorno do cabelo';
    for(const sign of [-1,1]){
      const armPath=[[sign*.23,4.38,.015],[sign*.96,4.44,.012],[sign*1.79,4.49,.04],[sign*2.65,4.55,.075]];
      const arm=woodyTube(armPath,[.346,.32,.254,.166],11,11,(u,a,col)=>col.setHex(0xe5dfd5));
      K.add(arm,soap,0,0,0,{parent:statue,cast:false}).name=sign<0?'Manga esquerda':'Manga direita';
      K.add(new T.SphereGeometry(.189,10,8).scale(1.72,.73,.82),soap,sign*2.81,4.563,.093,{parent:statue,cast:false});
    }

    const upperLink=K.group(0,0,0,0,atmosphere);upperLink.name='Teleférico da Praia Vermelha ao Pão de Açúcar';
    const cable=K.mat(0x7d777f,{roughness:.57,metalness:.55,emissive:0x655e67,emissiveIntensity:.22});
    const terminal=K.mat(0xd1b8a6,{roughness:.74,emissive:0x958378,emissiveIntensity:.25});
    const fascia=K.mat(0x67565d,{roughness:.77,emissive:0x564751,emissiveIntensity:.21});
    const windowGlow=K.mat(0xf9c27e,{roughness:.38,emissive:0xf0a85b,emissiveIntensity:.76});
    const cabinGlass=K.mat(0xd6ad8d,{roughness:.22,metalness:.33,emissive:0x947170,emissiveIntensity:.46});
    const anchor=(name,x,z,mesh)=>{
      const y=summitAt(x,z,[mesh],waterHeight),g=K.group(x,y,z,0,upperLink);g.name=name;
      K.add(plankGeo(6.1,.63,5.9,.16),fascia,0,.016,0,{parent:g,cast:false});
      K.add(plankGeo(5.46,1.88,4.65,.18),terminal,0,1.04,0,{parent:g,cast:false});
      K.add(plankGeo(5.85,.196,5.19,.14),fascia,0,2.106,0,{parent:g,cast:false});
      for(const sign of [-1,1]){
        for(let i=0;i<4;i++){
          K.box(.76,.64,.111,windowGlow,(i-1.5)*1.08,1.22,sign*2.32,{parent:g,cast:false});
          K.box(.049,.675,.157,fascia,(i-1.5)*1.08,1.22,sign*2.38,{parent:g,cast:false});
        }
        for(const s of [-1,1]){
          K.box(.192,1.04,.192,cable,s*2.63,2.56,sign*1.76,{parent:g,cast:false});
          K.cyl(.092,.092,4.56,cable,s*2.63,3.04,0,{parent:g,rx:Math.PI/2,cast:false},7);
        }
      }
      for(const s of [-1,1])K.cyl(.088,.088,5.18,cable,0,3.04,s*1.76,{parent:g,rz:Math.PI/2,cast:false},7);
      return new T.Vector3(x,y+3.04,z);
    };
    const stations=[
      anchor('Estação da Praia Vermelha',-18,-164,praia),
      anchor('Estação do Morro da Urca',24.5,-201.57,urca),
      anchor('Estação do Pão de Açúcar',68,-238.92,sugar)
    ];
    const carriage=(name,section)=>{
      const pivot=D(K.group(0,0,0,0,section));pivot.name=name;
      const shell=K.group(0,-1.39,0,0,pivot);
      const body=K.mat(0x9a6d68,{roughness:.43,metalness:.22,emissive:0x674e53,emissiveIntensity:.26});
      for(const [r,y,h,m] of [[1.16,.994,.234,terminal],[1.18,-.58,.216,terminal],[1.05,-.742,.127,body]]){
        K.add(new T.CylinderGeometry(r*.97,r,h,8).scale(.89,1,1.15),m,0,y,0,{parent:shell,cast:false});
      }
      for(let i=0;i<8;i++){
        const a=i*Math.PI/4,b=(i+.5)*Math.PI/4;
        K.box(.079,1.36,.091,body,1.077*Math.sin(a)*.89,.196,1.077*Math.cos(a)*1.15,{parent:shell,ry:a,cast:false});
        K.box(.70,1.17,.045,cabinGlass,1.04*Math.sin(b)*.89,.199,1.04*Math.cos(b)*1.15,{parent:shell,ry:b,cast:false});
        K.box(.68,.147,.084,windowGlow,1.057*Math.sin(b)*.89,.22,1.057*Math.cos(b)*1.15,{parent:shell,ry:b,cast:false});
      }
      K.add(rod([0,0,0],[0,-.52,0],.065,.067,7),cable,0,0,0,{parent:pivot,cast:false});
      for(const side of [-1,1]){
        K.cyl(.130,.130,.109,cable,0,0,side*.183,{parent:pivot,rz:Math.PI/2,cast:false},10);
      }
      return pivot;
    };
    const routes=[];
    for(let run=0;run<2;run++){
      const section=K.group(0,0,0,0,upperLink);section.name=run?'Trecho Urca — Pão de Açúcar':'Trecho Praia Vermelha — Urca';
      const from=stations[run],to=stations[run+1],side=new T.Vector3().subVectors(to,from);
      side.y=0;side.normalize().cross(new T.Vector3(0,1,0));
      const center=.55,peaks=[praia,urca,sugar];
      const sag=run?.59:.73;
      const sagAt=u=>Math.sin(Math.PI*(u<center?u/center:(1-u)/(1-center)))*sag;
      const weight=u=>u<center?u/center:(1-u)/(1-center);
      let rise=0;
      for(let j=1;j<39;j++){
        const u=j/39,c=from.clone().lerp(to,u);
        for(const n of [-1,1]){
          const pos=c.clone().addScaledVector(side,n*1.21);
          const ground=summitAt(pos.x,pos.z,peaks,waterHeight);
          const demand=ground+2.53+sagAt(u)-pos.y;
          if(demand>0)rise=Math.max(rise,demand/weight(u));
        }
      }
      const yAt=(u,span)=>{
        const p=from.clone().lerp(to,u).addScaledVector(side,span);
        p.y+=rise*weight(u)-sagAt(u);
        return p;
      };
      if(rise>.20){
        const mid=yAt(center,0),y=summitAt(mid.x,mid.z,peaks,waterHeight);
        const frame=K.group(mid.x,y,mid.z,0,section);frame.name='Torre de apoio aos cabos';
        const h=mid.y-y;
        for(const sign of [-1,1]){
          K.add(rod([(side.x*.71)*sign,0,(side.z*.71)*sign],[(side.x*.47)*sign,h,(side.z*.47)*sign],.127,.08,8),
            cable,0,0,0,{parent:frame,cast:false});
          K.add(rod([(side.x*.68)*sign,h*.29,(side.z*.68)*sign],[-(side.x*.52)*sign,h*.68,-(side.z*.52)*sign],.045,.03,6),
            cable,0,0,0,{parent:frame,cast:false});
        }
        K.add(rod([-side.x*1.56,h, -side.z*1.56],[side.x*1.56,h,side.z*1.56],.072,.072,8),cable,0,0,0,
          {parent:frame,cast:false});
      }
      for(let n=0;n<2;n++){
        const lane=n===0?-1.21:1.21;
        const samples=Array.from({length:25},(_,i)=>yAt(i/24,lane));
        const track=new T.CatmullRomCurve3(samples);
        const g=new T.TubeGeometry(track,48,.034,5,false);
        K.add(g,cable,0,0,0,{parent:section,cast:false}).name='Cabo com perfil de sustentação';
        const gondola=carriage('Cabine panorâmica '+(run*2+n+1),section);
        const horizontal=new T.Vector3().subVectors(to,from);
        const direction=Math.atan2(horizontal.x,horizontal.z);
        gondola.userData.route={from:from.toArray(),to:to.toArray(),lane,side:side.toArray(),sag,run,index:n,rise,center};
        routes.push(t=>{
          const period=69+run*8,cycle=((t+10+run*7)%period+period)%period/period;
          const f=(1-Math.cos(Math.PI*2*cycle))*.5*(1-2*.03)+.03;
          const u=n===0?f:1-f;
          // As cabines usam cordas paralelas, com contrapeso na direção oposta.
          gondola.position.copy(track.getPoint(u));
          gondola.rotation.set(.043*Math.sin(t*.57+n),direction,.045*Math.sin(t*.75+run+n),'YXZ');
        });
      }
    }
    const animateCable=t=>routes.forEach(pose=>pose(t));
    animateCable(0);K.tick((dt,t)=>animateCable(t));


    // ------------------------------------------------------------ pipas decorativas da encosta
    {
      const fleet=K.group();fleet.name='Seis pipas sobre a encosta';
      const thread=K.mat(0xd5c6a3,{roughness:.92,emissive:0x5a4e36,emissiveIntensity:.19});
      const spar=K.mat(0xb88b55,{roughness:.86,emissive:0x523a2a,emissiveIntensity:.15});
      const sailMaterial=K.vcol({side:T.DoubleSide,roughness:.72,emissive:0x54474f,emissiveIntensity:.40,metalness:0});
      const tailMaterial=K.vcol({side:T.DoubleSide,roughness:.81,emissive:0x4e4a37,emissiveIntensity:.33});
      const winds=K.rng(616);
      const cord = (name,parent,segments,radius) => {
        const geo=new T.BufferGeometry(), faces=[];
        const pos=new T.Float32BufferAttribute((segments+1)*4*3,3);geo.setAttribute('position',pos);
        for(let i=0;i<segments;i++)for(let j=0;j<4;j++){
          const a=i*4+j,b=i*4+(j+1)%4;
          faces.push(a,b,b+4,a,b+4,a+4);
        }
        geo.setIndex(faces);
        const mesh=D(K.add(geo,thread,0,0,0,{parent,cast:false}));mesh.name=name;mesh.frustumCulled=false;
        const points=Array.from({length:segments+1},()=>new T.Vector3());
        const a=new T.Vector3(),b=new T.Vector3(),tangent=new T.Vector3(),axis=new T.Vector3(1,0,0),vertex=new T.Vector3();
        return (sample)=>{
          points.forEach((p,i)=>sample(i/segments,p));
          for(const [i,p] of points.entries()){
            tangent.subVectors(points[Math.min(i+1,segments)],points[Math.max(i-1,0)]).normalize();
            a.crossVectors(axis,tangent).normalize().multiplyScalar(radius);
            b.crossVectors(tangent,a);
            for(let j=0;j<4;j++){
              vertex.copy(p).addScaledVector(j%2?b:a,j<2?1:-1);
              pos.setXYZ(i*4+j,vertex.x,vertex.y,vertex.z);
            }
          }
          pos.needsUpdate=true;geo.computeVertexNormals();
        };
      };
      const designs=[
        [[-34,15,-38],[0xec443a,0xffd45b,0xf83c59,0xfe8748]],
        [[-24,19,-58],[0xffd14f,0xfd8261,0xeeb336,0xffe393]],
        [[-44,12,-64],[0x4b81d2,0x75c6e9,0x305cab,0xa5c7ed]],
        [[30,16,-42],[0x4cbd65,0xbbe95d,0x3c9f78,0x6edda9]],
        [[42,13,-60],[0xf18746,0xf4c25b,0xec633d,0xffab53]],
        [[22,20,-70],[0xbc55c8,0xf46fa6,0x9e4dcc,0xe596ef]],
      ];
      const ambientKites = designs.map(([[x,y,z],palette],i)=>{
        const g=D(K.group(x,y,z,0,fleet));g.name='Pipa decorativa '+(i+1);
        const tips=[[0,.78,.015],[.585+i%3*.037,.045,-.026],[0,-.914,.012],[-.585-i%3*.037,.045,-.026]];
        const sails=[];
        for(let p=0;p<4;p++){
          const [ax,ay,az]=tips[p], [bx,by,bz]=tips[(p+1)%4];
          const b=new T.BufferGeometry();
          b.setAttribute('position',new T.Float32BufferAttribute([
            0,.066,.145, ax,ay,az, bx,by,bz, ax*.48,.033+ay*.48,.158, bx*.48,.033+by*.48,.158,
            (ax+bx)*.5,(ay+by)*.5,(az+bz)*.5
          ],3));
          b.setIndex([0,3,4,3,1,5,3,5,4,4,5,2]);b.computeVertexNormals();
          sails.push([b,palette[p]]);
        }
        K.merge(sails,sailMaterial,{parent:g,cast:false}).name='Quatro painéis de papel arqueado';
        tube([tips[0],[0,.46,.08],[0,.06,.137],[0,-.40,.087],tips[2]],.009,spar,{parent:g,cast:false,seg:9,rs:5});
        tube([tips[3],[-.31,.045,.08],[0,.045,.135],[.31,.045,.08],tips[1]],.009,spar,{parent:g,cast:false,seg:9,rs:5});
        for(let j=0;j<4;j++)K.add(rod(tips[j],tips[(j+1)%4],.007,.007,5),thread,0,0,0,{parent:g,cast:false});
        const tie=new T.Vector3(-.04,-.09,.209);
        tube([[0,.32,.133],tie.toArray(),[0,-.34,.10]],.007,thread,{parent:g,cast:false,seg:7,rs:5});
        const tail=cord('Rabiola de cordão',g,16,.009);
        const tether=cord('Linha da encosta '+(i+1),fleet,13,.010);
        const triangles=[], tailMesh=new T.BufferGeometry(), n=9;
        const strips=new T.Float32BufferAttribute(n*7*3,3),colors=new T.Float32BufferAttribute(n*7*3,3);
        tailMesh.setAttribute('position',strips);tailMesh.setAttribute('color',colors);
        const hue=new T.Color();
        for(let j=0;j<n;j++){
          const p=j*7;
          triangles.push(p,p+1,p+2,p,p+2,p+3,p,p+4,p+5,p,p+5,p+6);
          hue.set(palette[j%4]);
          for(let l=0;l<7;l++)colors.setXYZ(p+l,hue.r,hue.g,hue.b);
        }
        tailMesh.setIndex(triangles);
        const bands=D(K.add(tailMesh,tailMaterial,0,0,0,{parent:g,cast:false}));
        bands.name='Nove fitas dobradas na rabiola';bands.frustumCulled=false;
        const lineEnd=new T.Vector3(), lineStart=new T.Vector3(x*1.25,-6,z+16);
        const tailSpot=new T.Vector3();
        const phase=winds()*6.28,period=30+winds()*40;
        return t=>{
          const clock=(t+phase*5)%period, loop=clock<2.4?clock*Math.PI*2/2.4:0;
          g.position.set(x+Math.sin(t*.4+phase)*1.6,y+Math.sin(t*.7+phase)*.9-(loop?Math.sin(loop)*2.2:0),z+Math.sin(t*.6+phase)*.4);
          g.rotation.set(Math.sin(t*1.3+phase)*.15,Math.sin(t*.5+phase)*.30,Math.sin(t*.9+phase)*.25+loop);
          g.updateMatrixWorld(true);
          const ribbonPath=(u,p)=>p.set(Math.sin(t*3.5+phase-u*6.4)*.34*u,-.914-u*2.35,.013+Math.sin(t*1.9+phase-u*4.2)*.16*u);
          tail(ribbonPath);
          for(let j=0;j<n;j++){
            const u=(j+1)/(n+1);
            ribbonPath(u,tailSpot);
            const {x,y,z}=tailSpot,k=.116-u*.036, f=Math.sin(t*3.7+phase-u*5)*.068;
            const p=j*7;
            strips.setXYZ(p,x,y,z);
            strips.setXYZ(p+1,x-k,y+.035,z-f);
            strips.setXYZ(p+2,x-k*.78,y-.013,z-f*.72+.03);
            strips.setXYZ(p+3,x-k*.95,y-.048,z-f);
            strips.setXYZ(p+4,x+k,y+.042,z+f);
            strips.setXYZ(p+5,x+k*.82,y-.014,z+f*.65+.03);
            strips.setXYZ(p+6,x+k*.98,y-.042,z+f);
          }
          strips.needsUpdate=true;tailMesh.computeVertexNormals();
          lineEnd.copy(tie).applyMatrix4(g.matrixWorld);
          tether((u,p)=>{
            p.lerpVectors(lineStart,lineEnd,u);
            p.y-=Math.sin(u*Math.PI)*1.72;
            p.x+=Math.sin(u*Math.PI)*Math.sin(t*.8+phase)*.33;
          });
        };
      });
      const fly=t=>ambientKites.forEach(update=>update(t));
      fly(0);K.tick((dt,t)=>fly(t));
    }
    // ------------------------------------------------------------ vale e casario à frente da ladeira
    const valley=(x,z,n)=>{
      const base=z<16.25?T.MathUtils.lerp(-1.63,-8.91,T.MathUtils.smoothstep(z,11.42,16.25)):-9;
      const fade=T.MathUtils.smoothstep(z,10.6,18.4), color=.09+.28*Math.max(0,Math.sin(x*.118+z*.21));
      return [base+(n*.55+Math.sin(x*.31)*.102)*fade,color];
    };
    const valleyBaseGeo=coloredGround(new T.PlaneGeometry(400,53.75,72,30).rotateX(-Math.PI/2).translate(0,0,43.125),valley);
    const valleyBase=K.add(valleyBaseGeo,earthMat,0,0,0,{parent:landscape,cast:false});
    valleyBase.name='Solo baixo entre a ladeira e a igreja';
    const mato=K.canvasTex(256,256,(g,w,h)=>{
      const tint=['#405832','#31482a','#5a6640','#59603c'];
      g.fillStyle='#4d5f3b';g.fillRect(0,0,w,h);
      for(let k=0;k<500;k++){
        g.fillStyle=tint[(R()*4)|0];g.beginPath();
        g.ellipse(R()*w,R()*h,4+R()*12,3+R()*7,R()*6,0,7);g.fill();
      }
    },[50,1.6]);
    const valleySlopeGeo=coloredGround(new T.PlaneGeometry(400,5.95,101,13).rotateX(-Math.PI/2).translate(0,0,13.275),valley);
    const valleySlope=K.add(valleySlopeGeo,K.texMat(mato,{vertexColors:true,roughness:.95,emissive:0x65734e,emissiveIntensity:.11}),0,0,0,
      {parent:landscape,cast:false});
    valleySlope.name='Rampa verde abaixo da mureta';
    valleyBase.updateMatrixWorld(true);valleySlope.updateMatrixWorld(true);
    {
      const plots=[],terrain=[valleySlope,valleyBase];
      for(let k=0;k<70;k++){
        const x=(R()-.5)*110,z=14+R()*26,w=3+R()*4,h=2.5+R()*2.5;
        const y=z<17?-9+(17-z)*.9-2:-9;
        if(y+h>-3.5)continue;
        const yaw=(R()-.5)*.26,slant=R();
        plots.push({x,z,w,h,d:w*.8,yaw,floor:y,k:k+120,
          tone:facadeColors[(k+4)%facadeColors.length],roofTone:tileRoof[(k+(slant>.5?3:1))%5],
          lamps:[k%3!==1,k%5===1],cistern:k%6===2});
      }
      const homes=settleDistrict('Casario entre a ladeira e a igreja',plots,terrain,[65,16.4,43.2],Math.PI);
      const fronts=K.group(0,0,0,0,grove);fronts.name='Mata florida do vale';
      const baseline=z=>z<17?-9+(17-z)*.9:-9;
      const tr=[[],[],[],[],[]];
      for(let k=0;k<190;k++){
        const x=(R()-.5)*130,z=12.5+R()*34,base=baseline(z),s=1.2+R()*2;
        if(base+s*1.4>-1)continue;
        const r=R(),species=r<.07?3:r<.12?4:k%3===2?2:k%2;
        const yaw=R()*3,form=.75+R()*.3;
        const [tx,tz]=outsideHouses(x,z,homes,.32,12.48,46.6);
        const rootY=terrainPoint(tx,tz,terrain,base)-.045;
        const oldTip=base+s*(.8+form),desiredTop=Math.max(rootY+.34,Math.min(-.30,oldTip+.42));
        tr[species].push([tx,rootY,tz,yaw,[s,(desiredTop-rootY)/2.1,s*.91]]);
      }
      forestParts(tr,fronts);
      const bananas=K.group(0,0,0,0,grove);bananas.name='Bananeiras abaixo da mureta';
      const stalks=[],leaves=[];
      for(let k=0;k<46;k++){
        const x=(R()-.5)*80,z=11.3+R()*2.4,base=baseline(z),h=1.2+R()*.8;
        if(base+h+1.2>-1.2)continue;
        const terrainY=terrainPoint(x,z,terrain,base),height=Math.min(h,1.30-terrainY),y=terrainY-.025;
        stalks.push([x,y,z,k*2.39,[1,height,1]]);
        for(let j=0;j<5;j++){
          const a=j*1.26+R()*.5,fs=.8+R()*.4;
          const yLeaf=y+height-.085;
          leaves.push([x+.029*Math.sin(a),yLeaf,z+.028*Math.cos(a),a,[fs,fs,fs],.15+(j%3)*.10]);
        }
      }
      plantBatches(bananaTrunks,bark,stalks,bananas,'Pseudocaules com bainhas sobrepostas');
      plantBatches(bananaSpray,bananaMaterial,leaves,bananas,'Lâminas largas rasgadas junto às nervuras');
    }
    // ------------------------------------------------------------ morro e adro da igreja
    const foundationY=5.45, hillCenter=new T.Vector3(-2,0,63.7);
    const churchGround=(x,z,r)=>{
      const edge=Math.hypot(Math.max(0,Math.abs(x-.2)-8.4),Math.max(0,Math.abs(z-56.1)-8.5));
      const terrace=T.MathUtils.smoothstep(edge,.35,5.9);
      const ridge=ridgeNoise(x,z)*(.38+.28*r);
      const slope=-9.56+17.34*Math.pow(Math.max(0,1-r*r),1.45)+ridge*(1-r*.78);
      const surface=T.MathUtils.lerp(foundationY-.085,slope,terrace);
      const side=T.MathUtils.smoothstep(Math.abs(x-2.18),2.05,5.6);
      const approach=foundationY-.12-Math.max(0,50.22-Math.max(45.25,z))*.255;
      return z<50.22?Math.min(surface,approach+side*3.05):surface;
    };
    const churchHillGeometry=(()=>{
      const position=[],color=[],index=[],hues=[0x486744,0x6e7850,0x827a5f,0x3b593e].map(c=>new T.Color(c));
      const c=new T.Color(),rings=27,radial=72;
      for(let j=0;j<=rings;j++){
        const r=Math.max(.002,j/rings);
        for(let i=0;i<radial;i++){
          const a=i*Math.PI*2/radial,edge=1+.065*Math.sin(5*a)+.042*Math.cos(9*a);
          const x=hillCenter.x+r*34.5*Math.cos(a)*edge,z=hillCenter.z+r*35.6*Math.sin(a)*edge;
          const y=churchGround(x,z,r);
          position.push(x,y,z);
          c.copy(hues[3]).lerp(hues[0],.50+.44*Math.sin(a*8+r*13)).lerp(hues[1],.24+.22*Math.sin(x*.23-z*.43))
            .lerp(hues[2],Math.pow(.5+.5*Math.cos(a*6.1+r*10.4),9)*r*.77).toArray(color,color.length);
          if(j<rings){
            const first=j*radial+i,next=j*radial+(i+1)%radial;
            index.push(first,next,first+radial,next,next+radial,first+radial);
          }
        }
      }
      for(let i=1;i+1<radial;i++)index.push(0,i+1,i);
      const mesh=new T.BufferGeometry();
      mesh.setAttribute('position',new T.Float32BufferAttribute(position,3));
      mesh.setAttribute('color',new T.Float32BufferAttribute(color,3));
      mesh.setIndex(index);mesh.computeVertexNormals();return mesh;
    })();
    const churchHill=K.add(churchHillGeometry,earthMat,0,0,0,{parent:landscape,cast:false});
    churchHill.name='Morro sob as palmeiras da igreja';churchHill.updateMatrixWorld(true);

    const church=K.group(...CARNAVAL_OLHO,0,landscape);church.name='Igreja no morro de Santa Teresa';
    const churchFloor=foundationY-CARNAVAL_OLHO[1];
    const stoneChurch=K.mat(0xcbb898,{roughness:.86,emissive:0x8e826e,emissiveIntensity:.18});
    const limeChurch=K.mat(0xeddfc1,{roughness:.81,emissive:0xa88f6d,emissiveIntensity:.23});
    const limeInside=K.mat(0xd8c69d,{roughness:.89,emissive:0x9c775c,emissiveIntensity:.36});
    const ochreChurch=K.mat(0xd7ab63,{roughness:.78,emissive:0xa08765,emissiveIntensity:.23});
    const darkerStone=K.mat(0x92826a,{roughness:.95,emissive:0x6f5e53,emissiveIntensity:.16});
    const blueChurch=K.mat(0x35567b,{roughness:.65,emissive:0x394f69,emissiveIntensity:.31});
    const churchOak=K.mat(0x654731,{roughness:.78,emissive:0x5b3d2d,emissiveIntensity:.3});
    const boxChurch=(parent,w,h,d,x,y,z,m,r=.025)=>K.add(plankGeo(w,h,d,r),m,x,y,z,{parent,cast:false});
    const churchPart=(name,x=0,y=0,z=0,parent=church)=>{
      const group=K.group(x,y,z,0,parent);group.name=name;return group;
    };
    const chapelRay=xz=>terrainPoint(xz[0]+CARNAVAL_OLHO[0],xz[1]+CARNAVAL_OLHO[2],[churchHill],foundationY-.12)-CARNAVAL_OLHO[1];
    const adro=churchPart('Adro, escadaria e fundações',3.14,churchFloor,5.16);
    const paving=[
      [13.5,16.35,2.83,.44,0x8c7c64],[12.97,15.89,2.94,.30,0xa99a7e],[12.54,15.45,3.02,.22,0xbbac8d]
    ];
    for(const [w,d,z,h,c] of paving)boxChurch(adro,w,h,d,.16,-h*.52,z,K.mat(c,{roughness:.94}),.07);
    const churchPavement=churchPart('Lajotas do adro com junta de argamassa',0,0,0,adro);
    const paverOutline=new T.Shape([[-.23,-.265],[.23,-.265],[.253,-.242],[.253,.242],[.23,.265],
      [-.23,.265],[-.253,.242],[-.253,-.242]].map(pair=>new T.Vector2(...pair)));
    const paver=new T.ExtrudeGeometry(paverOutline,{depth:.062,bevelEnabled:false}).rotateX(-Math.PI*.5);
    for(let row=0;row<28;row+=7){
      const tiles=[];
      for(let i=0;i<23;i++)for(let j=row;j<row+7;j++){
        const shade=(i*19+j*9)%13;
        tiles.push([paver.clone().translate(-5.85+i*.526,-.035,-4.367+j*.548),
          [0xb9a78c,0xc6b79b,0xaf9e83,0xbcab96,0x9c8f7d][shade%5]]);
      }
      K.merge(tiles,suburbMat,{parent:churchPavement,cast:false});
    }
    paver.dispose();
    {
      const stair=churchPart('Dez degraus de acesso ao adro',6.18,churchFloor,.27);
      const lastStepZ=.27-.19-9.5*.298;
      const approach=chapelRay([6.18,lastStepZ]), rise=Math.max(.63,churchFloor-approach-.025);
      const landing=boxChurch(stair,3.66,.22,2.37,0,-.12,1.11,stoneChurch,.049);
      landing.name='Patamar da entrada';
      const parts=[];
      for(let i=0;i<10;i++){
        const y=-rise*(i+1)/10, z=-.19-(i+.5)*.298;
        const stone=plankGeo(3.06,Math.max(.16,rise/10+.065),.384,.042).translate(0,y-.074,z);
        parts.push([stone,i%3===0?0xb7a58c:0xaa9a83]);
      }
      K.merge(parts,suburbMat,{parent:stair,cast:false}).name='Degraus com bocel';
      for(const s of [-1,1]){
        const start=[s*1.79,.35,.06],end=[s*1.79,-rise+.28,-3.193];
        const a=new T.Vector3(...start),b=new T.Vector3(...end),d=b.clone().sub(a);
        boxChurch(stair,.356,.455,d.length(),s*1.79,(a.y+b.y)/2,(a.z+b.z)/2,darkerStone,.041).rotation.x=Math.atan2(-d.y,d.z);
        for(const [y,z] of [[.28,.006],[-rise+.25,-3.05]]){
          boxChurch(stair,.425,.54,.427,s*1.79,y-.18,z,stoneChurch,.036);
          boxChurch(stair,.478,.073,.480,s*1.79,y+.10,z,ochreChurch,.021);
        }
      }
    }

    // As camadas da torre encontram a mesma cota e as mesmas quinas da sineira construída no posto.
    const tower=churchPart('Fuste, cimalha e cobertura da torre',0,0,0);
    const towerBase=churchFloor-.335, towerTop=CARNAVAL_SINEIRA.tampo-.13;
    const towerHeight=towerTop-towerBase, towerDepth=CARNAVAL_SINEIRA.fundo-CARNAVAL_SINEIRA.frente;
    const towerZ=(CARNAVAL_SINEIRA.fundo+CARNAVAL_SINEIRA.frente)/2;
    boxChurch(tower,5.54,towerHeight,towerDepth,0,(towerTop+towerBase)/2,towerZ,limeChurch,.04);
    boxChurch(tower,5.87,.42,towerDepth+.25,0,towerBase+.15,towerZ,darkerStone,.046);
    for(const x of [-2.54,2.54])for(const z of [CARNAVAL_SINEIRA.frente+.105,CARNAVAL_SINEIRA.fundo-.115]){
      boxChurch(tower,.387,towerHeight-.44,.267,x,towerBase+towerHeight*.50,z,ochreChurch,.026);
      for(const y of [towerBase+.42,towerTop-.43]){
        boxChurch(tower,.500,.204,.380,x,y,z,stoneChurch,.025);
      }
    }
    for(const [y,h,w,d,m] of [
      [towerTop-.48,.24,5.69,towerDepth+.17,ochreChurch],
      [towerTop-.25,.15,5.81,towerDepth+.29,stoneChurch],
      [towerTop-.066,.218,5.98,towerDepth+.50,ochreChurch]
    ])boxChurch(tower,w,h,d,0,y,towerZ,m,.031);
    const towerSlit=churchPart('Janelas estreitas do fuste',0,0,CARNAVAL_SINEIRA.frente-.021,tower);
    const narrowWindow=(x,y,w,h,parent=towerSlit)=>{
      boxChurch(parent,w+.198,h+.18,.093,x,y,-.029,stoneChurch,.024);
      boxChurch(parent,w,h,.044,x,y,-.083,blueChurch,.019);
      for(const z of [-.34,-.11,.12,.35])boxChurch(parent,w*.87,.048,.071,x,y+z*h,-.123,churchOak,.008);
      boxChurch(parent,w+.278,.11,.24,x,y-h*.5-.072,-.046,ochreChurch,.021);
    };
    narrowWindow(0,-6.65,.54,1.13);
    narrowWindow(0,-3.82,.78,1.61);
    for(const y of [-5.13,-2.25]){
      boxChurch(tower,5.61,.083,towerDepth+.034,0,y,towerZ,stoneChurch,.008);
    }
    const towerRoof=churchPart('Cobertura piramidal azul, cumeeiras e cruz da torre',0,0,towerZ,tower);
    for(const [y,w,h,d,m] of [[2.64,5.77,.21,towerDepth+.42,stoneChurch],[2.806,5.94,.138,towerDepth+.64,ochreChurch],
      [2.96,5.55,.172,towerDepth+.28,blueChurch]])boxChurch(towerRoof,w,h,d,0,y,0,m,.034);
    {
      const positions=[],indices=[],colors=[],steps=17,around=32;
      const css=new T.Color(),tiles=[0x3b5679,0x405a7d,0x486482,0x334b6b].map(c=>new T.Color(c));
      const footprint=a=>1/Math.max(Math.abs(Math.cos(a)),Math.abs(Math.sin(a)));
      for(let j=0;j<=steps;j++){
        const t=j/steps, taper=Math.max(.037,Math.pow(1-t,.83)*(.95+.061*Math.sin(Math.PI*t)));
        for(let i=0;i<around;i++){
          const a=i*Math.PI*2/around,base=footprint(a)*taper,corrugation=(i%4===0?.026:0)*(1-t);
          positions.push(Math.cos(a)*(2.86*base+corrugation),3.014+t*2.64+(j%2?.015:0),Math.sin(a)*((towerDepth*.5+.255)*base+corrugation));
          css.copy(tiles[(j*3+Math.floor(i/3))%tiles.length]).multiplyScalar(.94+.09*Math.cos(j*.8+i*1.7)).toArray(colors,colors.length);
          if(j<steps){
            const row=j*around, next=row+(i+1)%around;
            indices.push(row+i,row+i+around,next,next,row+i+around,next+around);
          }
        }
      }
      const mesh=new T.BufferGeometry();mesh.setAttribute('position',new T.Float32BufferAttribute(positions,3));
      mesh.setAttribute('color',new T.Float32BufferAttribute(colors,3));mesh.setIndex(indices);mesh.computeVertexNormals();
      K.add(mesh,suburbMat,0,0,0,{parent:towerRoof,cast:false}).name='Telhas azuis escalonadas';
      for(const s of [-1,1])for(const t of [-1,1]){
        tube([[s*2.69,3.058,t*(towerDepth*.5+.205)],[s*1.85,3.90,t*1.52],[s*.81,4.94,t*.64],[s*.14,5.61,t*.097]],
          .040,blueChurch,{parent:towerRoof,cast:false,seg:13,rs:6});
      }
      K.lathe([[0,0],[.155,0],[.145,.082],[.091,.217],[.073,.29],[0,.30]],stoneChurch,0,5.594,0,{parent:towerRoof,cast:false},12);
      boxChurch(towerRoof,.077,.807,.071,0,6.192,0,K.brass,.012);
      boxChurch(towerRoof,.524,.083,.081,0,6.338,0,K.brass,.012);
      K.sphere(.063,K.brass,0,6.609,0,{parent:towerRoof,cast:false},10,6);
    }

    const archOutline=(x,y,w,h,steps=15)=>{
      const rad=w*.5,spring=y+h-rad;
      return [new T.Vector2(x-rad,y),new T.Vector2(x+rad,y),
        ...Array.from({length:steps+1},(_,i)=>new T.Vector2(x+rad*Math.cos(i*Math.PI/steps),spring+rad*Math.sin(i*Math.PI/steps)))];
    };
    const shellPanel=(outside,holes,depth)=>{
      const shape=new T.Shape(outside);
      for(const hole of holes)shape.holes.push(new T.Path(hole.slice().reverse()));
      return new T.ExtrudeGeometry(shape,{depth,bevelEnabled:false,curveSegments:1}).translate(0,0,-depth*.5);
    };
    const flatRect=(x0,y0,x1,y1)=>[[x0,y0],[x1,y0],[x1,y1],[x0,y1]].map(v=>new T.Vector2(...v));
    const placeWall=(g,name,outer,holes,depth,mat=limeChurch)=>{
      const m=K.add(shellPanel(outer,holes,depth),mat,0,0,0,{parent:g,cast:false});m.name=name;return m;
    };
    const stoneArch=(g,x,y,w,h,girth,depth,stone,trim)=>{
      const rad=w*.5,spring=y+h-rad;
      for(let j=0;j<13;j++){
        const a=Math.PI*j/13+.022,b=Math.PI*(j+1)/13-.022,ri=rad+.025,ro=rad+girth;
        const pts=[[ri,a],[ro,a],[ro,b],[ri,b]].map(([r,t])=>new T.Vector2(x+r*Math.cos(t),spring+r*Math.sin(t)));
        K.add(shellPanel(pts,[],depth),j===6?trim:stone,0,0,.258,{parent:g,cast:false});
      }
      const jambs=Math.max(2,Math.round((spring-y)/.286));
      for(const s of [-1,1])for(let j=0;j<jambs;j++){
        const h1=(spring-y)/jambs;
        boxChurch(g,girth-.015,h1-.024,depth,x+s*(rad+girth*.5),y+(j+.5)*h1,.258,j%4===1?trim:stone,.019);
      }
    };
    const nave=churchPart('Nave com frontão, portal e capela-mor',6.12,churchFloor,2.07);
    const facade=churchPart('Fachada voltada para a ladeira',0,0,.0,nave);facade.rotation.y=Math.PI;
    const mainDoor=archOutline(0,.16,1.72,3.06), small=[archOutline(-2.672,2.10,.91,1.67),archOutline(2.672,2.10,.91,1.67)];
    const circle=Array.from({length:30},(_,i)=>new T.Vector2(.692*Math.cos(i*Math.PI*2/30),5.31+.692*Math.sin(i*Math.PI*2/30)));
    placeWall(facade,'Fachada com portal e três vãos vazados',flatRect(-4.09,0,4.09,6.44),[mainDoor,...small,circle],.472);
    for(const [x,w,y,h] of [[0,1.72,.16,3.06],[-2.672,.91,2.1,1.67],[2.672,.91,2.1,1.67]]){
      const eye=churchPart(x===0?'Portal em arco de cantaria':'Janela arqueada da fachada',0,0,0,facade);
      stoneArch(eye,x,y,w,h,x===0?.218:.132,x===0?.272:.192,stoneChurch,ochreChurch);
    }
    for(const x of [-3.79,3.79]){
      boxChurch(facade,.415,5.57,.213,x,3.149,.327,ochreChurch,.033);
      boxChurch(facade,.664,.269,.375,x,5.986,.340,stoneChurch,.037);
      boxChurch(facade,.709,.289,.407,x,.448,.329,darkerStone,.033);
    }
    const oculus=churchPart('Óculo radial com aro de cantaria',0,5.31,.27,facade);
    K.torus(.738,.088,stoneChurch,0,0,0,{parent:oculus,cast:false},7,28);
    K.torus(.631,.031,blueChurch,0,0,.015,{parent:oculus,cast:false},5,25);
    const glass=K.mat(0xf1c394,{transparent:true,opacity:.81,roughness:.31,metalness:.08,side:T.DoubleSide,
      emissive:0xe79949,emissiveIntensity:.56});
    const blueGlass=K.mat(0x698ca4,{transparent:true,opacity:.77,roughness:.34,side:T.DoubleSide,
      emissive:0x3f6e91,emissiveIntensity:.33});
    K.add(new T.CircleGeometry(.628,28),glass,0,0,-.108,{parent:oculus,cast:false});
    for(let i=0;i<8;i++){
      const a=i*Math.PI/4;
      K.add(rod([0,0,-.072],[.628*Math.cos(a),.628*Math.sin(a),-.072],.020,.016,7),blueChurch,0,0,0,{parent:oculus,cast:false});
    }
    K.torus(.211,.024,blueChurch,0,0,-.056,{parent:oculus,cast:false},5,21);
    for(const x of [-2.672,2.672]){
      K.add(new T.ShapeGeometry(new T.Shape(archOutline(x,2.135,.844,1.567))),blueGlass,0,0,-.099,
        {parent:facade,cast:false});
      boxChurch(facade,.038,1.495,.039,x,2.91,-.046,blueChurch,.008);
      boxChurch(facade,.835,.034,.049,x,2.954,-.030,blueChurch,.010);
      boxChurch(facade,1.34,.105,.422,x,2.025,.221,stoneChurch,.026);
    }
    for(const s of [-1,1]){
      const x=s*.834, door=churchPart(s<0?'Folha esquerda do portal':'Folha direita do portal',x,.169,-.098,facade);
      door.rotation.y=-s*.89;
      boxChurch(door,.794,2.47,.096,-s*.393,1.24,0,churchOak,.029);
      for(let i=0;i<5;i++)boxChurch(door,.107,2.393,.036,-s*(.073+i*.157),1.21,.044,
        i%2?churchOak:darkerStone,.008);
      for(const y of [.31,1.24,2.138]){
        boxChurch(door,.793,.071,.043,-s*.394,y,.066,blueChurch,.011);
        for(const u of [.11,.63])K.sphere(.021,K.brass,-s*u,y,.093,{parent:door,cast:false},7,5);
      }
      K.torus(.073,.009,K.brass,-s*.643,1.14,.098,{parent:door,cast:false},5,13);
    }
    for(const [y,w,h,m] of [[6.159,8.34,.222,stoneChurch],[6.373,8.64,.196,ochreChurch],[6.528,8.76,.096,stoneChurch]]){
      boxChurch(facade,w,h,.427,0,y,.163,m,.035);
    }
    {
      const tympanum=[[-4.32,6.55],[4.32,6.55],[3.85,6.72],[3.23,7.00],[2.63,7.38],[1.66,7.85],
        [.89,8.22],[0,8.48],[-.89,8.22],[-1.66,7.85],[-2.63,7.38],[-3.23,7],[-3.85,6.72]].map(p=>new T.Vector2(...p));
      const pediment=churchPart('Frontão moldurado com cartela',0,0,0,facade);
      placeWall(pediment,'Painel do frontão',tympanum,[],.394,limeChurch);
      const outline=tympanum.slice(1).map(p=>[p.x,p.y,.252]);
      tube(outline,.055,ochreChurch,{parent:pediment,cast:false,seg:36,rs:5});
      K.torus(.251,.048,stoneChurch,0,7.337,.255,{parent:pediment,cast:false},6,17);
      K.add(new T.SphereGeometry(.171,12,7).scale(1,.96,.31),blueChurch,0,7.337,.236,{parent:pediment,cast:false});
      for(const x of [-3.65,3.65]){
        K.lathe([[0,0],[.171,0],[.159,.093],[.105,.177],[.128,.295],[.051,.397],[0,.456]],
          stoneChurch,x,6.557,.11,{parent:pediment,cast:false},13);
      }
      boxChurch(pediment,.079,.572,.075,0,8.703,.11,K.brass,.014);
      boxChurch(pediment,.393,.084,.076,0,8.786,.11,K.brass,.014);
    }
    const naveLength=12.18, naveWidth=4.09;
    for(const s of [-1,1]){
      const wall=churchPart(s<0?'Lateral do campanário':'Lateral voltada para o vale',s*naveWidth,0,naveLength*.5,nave);
      wall.rotation.y=s*Math.PI*.5;
      const windows=[-3.78,.03,3.78];
      const openings=windows.map(x=>archOutline(x,2.60,1.12,2.09));
      placeWall(wall,'Alvenaria lateral com três vãos',flatRect(-6.11,0,6.11,6.51),openings,.40);
      for(const x of windows){
        const pane=churchPart('Janela lateral com vidro âmbar e azul',x,0,0,wall);
        stoneArch(pane,0,2.60,1.12,2.09,.169,.169,stoneChurch,ochreChurch);
        K.add(new T.ShapeGeometry(new T.Shape(archOutline(0,2.617,1.085,2.038))),glass,0,0,.033,{parent:pane,cast:false});
        for(const x1 of [-.345,-.105,.105,.345]){
          const y=4.043+Math.sqrt(.51**2-x1*x1);
          boxChurch(pane,.027,y-2.619,.039,x1,(y+2.619)*.5,.057,blueChurch,.006);
        }
        for(const y of [3.165,3.731,4.09])boxChurch(pane,1.078,.034,.039,0,y,.063,blueChurch,.006);
        for(const dx of [-.225,.225])for(const dy of [3.45,3.90]){
          const diamond=new T.Shape([[0,-.145],[.106,0],[0,.145],[-.106,0]].map(v=>new T.Vector2(...v)));
          K.add(new T.ShapeGeometry(diamond),blueGlass,dx,dy,.078,{parent:pane,cast:false});
        }
        boxChurch(pane,1.52,.145,.50,0,2.52,.136,stoneChurch,.033);
      }
      for(const x of [-5.83,-1.91,1.96,5.83]){
        boxChurch(wall,.49,5.55,.34,x,3.10,.26,ochreChurch,.034);
        boxChurch(wall,.64,.258,.48,x,5.905,.27,stoneChurch,.030);
        boxChurch(wall,.71,.300,.52,x,.37,.27,darkerStone,.031);
      }
      for(const [y,h,d,m] of [[.21,.27,.25,darkerStone],[6.24,.233,.33,ochreChurch],[6.47,.143,.404,stoneChurch]]){
        boxChurch(wall,12.30,h,d,0,y,.199,m,.034);
      }
    }
    const back=churchPart('Parede do fundo e sacristia',0,0,naveLength,nave);
    const backOutline=[[-4.15,0],[4.15,0],[4.15,6.55],[0,8.47],[-4.15,6.55]].map(v=>new T.Vector2(...v));
    placeWall(back,'Empena posterior com janela',backOutline,[archOutline(0,5.12,1.09,1.60)],.55,limeChurch);
    stoneArch(back,0,5.12,1.09,1.60,.166,.18,stoneChurch,ochreChurch);
    K.add(new T.ShapeGeometry(new T.Shape(archOutline(0,5.155,1.033,1.525))),blueGlass,0,0,.045,{parent:back,cast:false});
    for(const x of [-3.83,3.83])boxChurch(back,.42,6.35,.36,x,3.19,.357,ochreChurch,.04);
    boxChurch(back,8.39,.21,.37,0,.29,.303,stoneChurch,.035);

    const naveRoof=churchPart('Cobertura da nave com telhas de barro e madeiramento',0,0,0,nave);
    const eave=4.45, ridge=8.41, eaveHeight=6.464;
    const slopeDrop=(ridge-eaveHeight)/eave;
    const roofTiles=[],tilePalette=[0x91604d,0xa9765e,0xad6f53,0x936551,0x875541,0xa36e59];
    for(const s of [-1,1]){
      const roofWidth=Math.hypot(eave,ridge-eaveHeight);
      K.add(plankGeo(roofWidth,.16,12.59,.027),churchOak,s*eave*.50,(ridge+eaveHeight)*.50-.056,6.11,
        {parent:naveRoof,rz:-s*Math.atan(slopeDrop),cast:false});
      for(let i=0;i<11;i++)for(let j=0;j<26;j++){
        const xStart=.413*i,xEnd=Math.min(eave+.017,xStart+.484);
        const zStart=-.224+j*.487+(i%2?.027:0),zEnd=zStart+.474;
        const geometry=new T.BufferGeometry();
        const p=[];
        for(const x of [xStart,xEnd])for(let k=0;k<5;k++){
          const u=k/4;
          p.push(s*x,ridge-x*slopeDrop+.031+.082*Math.sin(Math.PI*u),T.MathUtils.lerp(zStart,zEnd,u));
        }
        const idx=[];
        for(let k=0;k<4;k++){
          if(s>0)idx.push(k,k+1,k+5,k+1,k+6,k+5);
          else idx.push(k,k+5,k+1,k+1,k+5,k+6);
        }
        geometry.setAttribute('position',new T.Float32BufferAttribute(p,3));geometry.setIndex(idx);geometry.computeVertexNormals();
        roofTiles.push([geometry,tilePalette[(i*17+j*7+(s===1?3:0))%tilePalette.length]]);
      }
      boxChurch(naveRoof,.177,.218,12.67,s*eave,eaveHeight-.125,6.11,blueChurch,.023);
      for(const z of [1.08,3.11,5.13,7.15,9.17,11.22]){
        K.add(rod([s*4.01,6.27,z],[0,8.13,z],.105,.10,5),churchOak,0,0,0,{parent:naveRoof,cast:false});
        for(const x of [1.53,3.03]){
          boxChurch(naveRoof,.106,.13,12.09,x*s,ridge-x*slopeDrop-.28,6.11,churchOak,.012);
        }
      }
    }
    K.merge(roofTiles,suburbMat,{parent:naveRoof,cast:false}).name='Telhas cerâmicas com sobreposição e nervura';
    for(let i=0;i<25;i++){
      const z=-.21+i*.526;
      K.add(new T.CylinderGeometry(.134,.139,.566,9,1,false,0,Math.PI).rotateZ(Math.PI*.5).rotateY(Math.PI*.5),
        K.mat(tilePalette[i%tilePalette.length],{roughness:.84}),0,ridge+.074,z,{parent:naveRoof,cast:false});
    }

    const interior=churchPart('Interior da nave',0,0,0,nave);
    boxChurch(interior,7.83,.221,11.84,0,.053,6.16,stoneChurch,.037);
    const floorTiles=[];
    for(let row=0;row<26;row++)for(let col=0;col<17;col++){
      const x=-3.63+col*.454,z=.449+row*.444;
      const palette=Math.abs(x)<=.47?[0xb99c77,0xc7b794,0xab9375]:[0xa38e75,0xb0a187,0xc1ae8f,0xa59984];
      floorTiles.push([new T.BoxGeometry(.440,.035,.430).translate(x,.172,z),palette[(row*11+col*13)%palette.length]]);
    }
    K.merge(floorTiles,suburbMat,{parent:interior,cast:false}).name='Ladrilhos de cantaria e faixa do corredor';
    boxChurch(interior,1.58,.123,.43,0,.105,.068,darkerStone,.019);
    for(const s of [-1,1]){
      boxChurch(interior,.17,.42,11.42,s*3.883,.32,6.16,blueChurch,.026);
      for(const z of [3.45,6.24,9.08]){
        boxChurch(interior,.062,1.06,.73,s*3.872,2.41,z,churchOak,.018);
        boxChurch(interior,.072,.856,.528,s*3.838,2.41,z,ochreChurch,.015);
        boxChurch(interior,.034,.586,.366,s*3.790,2.435,z,limeInside,.013);
        boxChurch(interior,.042,.296,.035,s*3.763,2.471,z,churchOak,.007);
        boxChurch(interior,.045,.037,.176,s*3.763,2.509,z,churchOak,.007);
      }
    }
    for(const z of [1.08,3.11,5.13,7.15,9.17,11.22]){
      boxChurch(interior,8.02,.192,.198,0,6.35,z,churchOak,.020);
      K.add(rod([0,6.37,z],[0,8.11,z],.065,.065,7),churchOak,0,0,0,{parent:interior,cast:false});
      for(const s of [-1,1])K.add(rod([s*1.84,6.42,z],[0,7.61,z],.057,.057,7),churchOak,0,0,0,{parent:interior,cast:false});
    }
    for(const s of [-1,1])for(let i=0;i<6;i++){
      const pew=churchPart('Banco de madeira '+(s<0?i+1:i+7),s*2.29,.188,2.03+i*1.11,interior);
      boxChurch(pew,2.18,.115,.485,0,.442,0,churchOak,.022);
      K.add(plankGeo(2.18,.34,.080,.024),churchOak,0,.709,-.245,{parent:pew,rx:-.13,cast:false});
      boxChurch(pew,2.23,.090,.110,0,.891,-.275,ochreChurch,.019);
      for(const x of [-1.038,1.038]){
        const end=[[0,0],[.408,0],[.408,.12],[.316,.168],[.295,.48],[.223,.56],[.074,.555],[0,.46]].map(v=>new T.Vector2(...v));
        K.add(shellPanel(end,[],.135),churchOak,x,0,-.13,{parent:pew,ry:Math.PI*.5,cast:false});
        boxChurch(pew,.184,.09,.49,x,.058,-.003,churchOak,.015);
      }
    }
    const chancel=churchPart('Capela-mor com degraus, altar e retábulo',0,0,10.30,interior);
    boxChurch(chancel,7.03,.191,3.12,0,.285,.29,darkerStone,.044);
    boxChurch(chancel,6.28,.24,2.72,0,.48,.52,stoneChurch,.053);
    boxChurch(chancel,3.18,.171,1.096,0,.67,.33,churchOak,.027);
    boxChurch(chancel,2.76,1.024,.736,0,1.167,.36,churchOak,.046);
    boxChurch(chancel,3.13,.158,1.006,0,1.747,.36,limeInside,.037);
    boxChurch(chancel,1.89,.691,.024,0,1.189,-.009,ochreChurch,.027);
    boxChurch(chancel,1.68,.537,.034,0,1.189,-.041,blueChurch,.019);
    const niche=churchPart('Nicho do retábulo',0,0,1.31,chancel);niche.rotation.y=Math.PI;
    boxChurch(niche,4.46,.331,.48,0,1.895,0,churchOak,.026);
    placeWall(niche,'Moldura vazada do retábulo',flatRect(-1.54,1.98,1.54,5.09),[archOutline(0,2.27,1.49,2.35)],.23,ochreChurch);
    K.add(new T.ShapeGeometry(new T.Shape(archOutline(0,2.27,1.52,2.39))),blueChurch,0,0,-.128,{parent:niche,cast:false});
    stoneArch(niche,0,2.27,1.49,2.35,.225,.135,limeInside,ochreChurch);
    for(const s of [-1,1]){
      const x=s*1.53;
      K.lathe([[.188,0],[.19,.159],[.147,.219],[.101,.301],[.135,.58],[.113,2.47],[.162,2.61],[.197,2.75]],
        ochreChurch,x,2.02,.182,{parent:niche,cast:false},17);
      boxChurch(niche,.54,.18,.488,x,4.873,.183,churchOak,.019);
    }
    boxChurch(niche,4.06,.175,.543,0,5.12,.10,limeInside,.029);
    boxChurch(niche,.126,1.31,.094,0,3.60,.011,ochreChurch,.016);
    boxChurch(niche,.694,.117,.099,0,3.908,.018,ochreChurch,.016);
    const wax=K.mat(0xeed4a0,{roughness:.71,emissive:0xaf712b,emissiveIntensity:.22});
    const flame=K.glow(0xffb458,1.65);
    for(const s of [-1,1])for(let i=0;i<3;i++){
      const x=s*(.84+i*.23),z=.135+(i%2)*.16,h=.15+(2-i)*.049;
      K.cyl(.052,.065,.041,K.brass,x,1.834,z,{parent:chancel,cast:false},11);
      K.cyl(.029,.033,h,wax,x,1.851+h*.5,z,{parent:chancel,cast:false},11);
      K.add(new T.SphereGeometry(.032,10,7).scale(.56,1.32,.56),flame,x,1.865+h,z,{parent:chancel,cast:false});
    }
    for(const [x,z] of [[-9,47],[8,46],[12,52]]){
      const ground=terrainPoint(x,z,[churchHill],1.9);
      palm(x,z,ground,10-ground,(R()-.5)*.3,.42);
    }
    if(!window.__noBatch){
      carnavalFundirEstaticos(T,church);
      carnavalFundirEstaticos(T,root,church);
    }
  },
  // Sineira construída no mesmo referencial do peitoril e da câmera do posto.
  ninho(K, g) {
    g.name='Posto na torre da igreja';
    const T=K.T,{tampo,frente,fundo}=CARNAVAL_SINEIRA;
    const half=2.77,innerZ=(frente+fundo)*.5,wallHeight=2.545;
    const wall=K.mat(0xe0cda4,{roughness:.83,emissive:0xa38967,emissiveIntensity:.25});
    const limestone=K.mat(0xc4af8c,{roughness:.86,emissive:0x958267,emissiveIntensity:.29});
    const cut=K.mat(0xd4a962,{roughness:.83,emissive:0x997b59,emissiveIntensity:.30});
    const mortar=K.mat(0x9b8c78,{roughness:.92,emissive:0x877660,emissiveIntensity:.27});
    const slate=K.mat(0x6b7781,{roughness:.79,emissive:0x59636c,emissiveIntensity:.27});
    const timber=K.mat(0x563e2c,{roughness:.86,emissive:0x604a34,emissiveIntensity:.27});
    const strap=K.metal(0x242b30,.60);
    const base=(name,x=0,y=0,z=0,parent=g)=>{
      const part=K.group(x,y,z,0,parent);part.name=name;return part;
    };
    const panel=(parent,w,h,d,x,y,z,m,c=.018)=>K.add(MIRA_BEVELED_PANEL(T,w,h,d,c),m,x,y,z,{parent,cast:false});
    const xy=p=>new T.Vector2(...p);
    const molding=(parent,shape,depth,m,z=0)=>K.add(
      new T.ExtrudeGeometry(new T.Shape(shape.map(xy)),{depth,bevelEnabled:false,curveSegments:1}).translate(0,0,-depth*.5),
      m,0,0,z,{parent,cast:false});
    const beam=(name,parts,parent,mat)=>{const item=K.merge(parts,mat,{parent,cast:false});item.name=name;return item;};
    const strokes=K.vcol({roughness:.83,emissive:0x665a49,emissiveIntensity:.25});

    const sill=base('Peitoril com lajes de ardósia e azulejos');
    const support=K.box(5.57,.114,.972,slate,0,tampo-.058,frente+.49,{parent:sill,cast:false});
    support.name='Apoio contínuo do peitoril';
    const slabs=[];
    for(let i=0;i<10;i++){
      const x=-2.493+i*.554;
      slabs.push([MIRA_BEVELED_PANEL(T,.546,.063,.949,.012).translate(x,tampo-.0375,frente+.491),
        [0x7a7f7e,0x87908b,0x748081,0x8b8d80][(i*3)%4]]);
    }
    beam('Dez lajes com juntas e borda chanfrada',slabs,sill,strokes);
    panel(sill,5.55,.40,.742,0,-1.047,frente+.405,wall,.023);
    panel(sill,5.73,.075,.901,0,-1.135,frente+.447,cut,.020);
    panel(sill,5.61,.048,.870,0,-.893,frente+.447,limestone,.014);
    const rows=[],patterns=[];
    for(let i=0;i<23;i++){
      const x=(i-11)*.236,y=-1.011;
      rows.push([MIRA_BEVELED_PANEL(T,.225,.216,.020,.009).translate(x,y,frente+.784),
        [0xc8c7b6,0xe2dccc,0xe5ddc1,0xd5cec0][i%4]]);
      const pigment=i%5===2?0x42627b:0x2b506a;
      for(let j=0;j<4;j++){
        const petal=new T.CircleGeometry(.041,7).scale(.63,1.18,1).translate(0,.046,0).rotateZ(j*Math.PI*.5);
        patterns.push([petal.translate(x,y,frente+.795),pigment]);
      }
      patterns.push([new T.CircleGeometry(.019,9).translate(x,y,frente+.797),0x355c7a]);
    }
    beam('Faixa de azulejos esmaltados',rows,sill,strokes);
    beam('Rosetas azuis da faixa de azulejos',patterns,sill,strokes);
    const chips=[];
    for(const [x,y] of [[-2.51,-.935],[-2.28,-1.069],[-1.95,-.888],[1.486,-1.111],[2.239,-.92],[2.587,-1.1]]){
      for(let i=0;i<3;i++){
        const geom=MIRA_BEVELED_PANEL(T,.067+i*.011,.034,.013,.006);
        chips.push([geom.rotateZ((i-1)*.12).translate(x+(i-1)*.053,y+(i%2)*.023,frente+.809),
          [0xa7684c,0x8e593f,0x956647][i]]);
      }
    }
    beam('Marcas de tijolo exposto e reboco gasto',chips,sill,strokes);

    const gallery=base('Galeria abobadada do campanário',0,0,1.65);
    const archPoints=(halfWidth,spring,rise,rim=0)=>Array.from({length:21},(_,i)=>{
      const a=Math.PI-i*Math.PI/20;
      return [(halfWidth+rim)*Math.cos(a),spring+(rise+rim)*Math.sin(a)];
    });
    const arcade=(name,x,z,ry,width,halfWidth,spring,rise,bottom)=>{
      const part=base(name,x,0,z,gallery);part.rotation.y=ry;
      const arch=archPoints(halfWidth,spring,rise);
      const border=[[-width,bottom],[-halfWidth,bottom],...arch,[halfWidth,bottom],[width,bottom],
        [width,wallHeight],[-width,wallHeight]];
      molding(part,border,.384,wall);
      const carved=[],accents=[0xc7b48e,0xd7c29e,0xad9571,0xd0b994];
      for(let i=0;i<16;i++){
        const a=Math.PI-i*Math.PI/16-.012,b=Math.PI-(i+1)*Math.PI/16+.012;
        const points=[[a,0],[a,.149],[b,.149],[b,0]].map(([t,d])=>[(halfWidth+d)*Math.cos(t),spring+(rise+d)*Math.sin(t)]);
        const geom=new T.ExtrudeGeometry(new T.Shape(points.map(xy)),{depth:.065,bevelEnabled:false});
        carved.push([geom.translate(0,0,.167),accents[i===7||i===8?1:i%4]]);
      }
      beam('Cantaria radial em torno do arco',carved,part,strokes);
      for(const x of [-1,1]){
        const count=Math.max(1,Math.round((spring-bottom)/.42));
        for(let i=0;i<count;i++){
          const h=(spring-bottom)/count;
          panel(part,.139,h-.015,.098,x*(halfWidth+.073),bottom+(i+.5)*h,.176,i%3?limestone:cut,.009);
        }
      }
      return part;
    };
    arcade('Arco aberto voltado para a ladeira',0,frente+.202,0,half,2.030,1.49,.778,tampo-.127);
    arcade('Arco da traseira da torre',0,fundo-.195,0,half,1.452,.82,1.14,-.911);
    for(const s of [-1,1]){
      const side=arcade(s<0?'Arco lateral junto ao morro':'Arco lateral junto à nave',s*(half-.191),innerZ,
        -s*Math.PI*.5,(fundo-frente)*.5-.198,.81,1.04,1.10,-.905);
      panel(side,2.01,.093,.117,0,-.68,.11,cut,.022);
      for(const z of [frente+.202,fundo-.2]){
        panel(gallery,.344,3.25,.320,s*2.590,.751,z,cut,.023);
        panel(gallery,.429,.103,.467,s*2.590,2.367,z,limestone,.019);
      }
    }
    const frontPiers=base('Jambas de cantaria nas laterais da abertura');
    for(const side of [-1,1]){
      const x=side*2.52;
      panel(frontPiers,.39,1.99,.42,x,.19,-.94,wall,.024);
      panel(frontPiers,.46,.099,.47,x,-.727,-.94,cut,.017);
      panel(frontPiers,.482,.105,.48,x,1.16,-.94,limestone,.018);
    }
    const deck=base('Piso de serviço da sineira');
    panel(deck,5.47,.137,3.28,0,-.950,.58,mortar,.024);
    const planks=[];
    for(let i=0;i<9;i++){
      const x=(i-4)*.504;
      planks.push([MIRA_BEVELED_PANEL(T,.487,.049,2.333,.010).translate(x,-.874,.919),
        [0x817565,0x8c7c69,0x8b7f6b,0x7d7162][i%4]]);
    }
    beam('Piso de tábuas de acesso aos sinos',planks,deck,strokes);
    for(const z of [-.91,.63,2.06]){
      panel(gallery,5.19,.191,.207,0,2.415,z,timber,.018);
    }
    panel(gallery,5.24,.093,3.24,0,2.559,innerZ,timber,.017);

    const bronze=K.mat(0x937444,{metalness:.64,roughness:.43,emissive:0x6c4c2c,emissiveIntensity:.43,side:T.DoubleSide});
    const ring=K.mat(0xb69252,{metalness:.55,roughness:.40,emissive:0x72512c,emissiveIntensity:.36});
    const verdigris=K.mat(0x587069,{metalness:.42,roughness:.66,emissive:0x455950,emissiveIntensity:.24});
    const bells=[];
    for(const [s,scale] of [[-1,1],[1,.878]]){
      const bellBay=base(s<0?'Sino maior e montagem':'Sino menor e montagem',s*2.39,1.155,-.697);
      panel(bellBay,1.017,.168,.223,0,.247,0,timber,.022);
      panel(bellBay,.104,.082,1.262,0,.246,.575,timber,.018);
      for(const x of [-.442,.442]){
        panel(bellBay,.105,.241,.301,x,.066,0,strap,.013);
        panel(bellBay,.149,.084,.282,x,.273,0,cut,.012);
      }
      K.add(new T.CylinderGeometry(.052,.052,.944,12,1).rotateZ(Math.PI*.5),strap,0,0,0,
        {parent:bellBay,cast:false}).name='Eixo transversal da campana';
      const swung=base('Campana no eixo',0,0,0,bellBay);swung.userData.dyn=1;
      const bell=base('Campana oca de bronze',0,-.16,0,swung);
      bell.scale.setScalar(scale);
      const section=[
        [.443,-.720],[.449,-.694],[.422,-.653],[.386,-.620],[.325,-.539],[.287,-.454],[.255,-.254],[.235,-.176],
        [.194,-.093],[.143,-.048],[.111,-.036],[.109,.019],[.055,.040],[.018,.040],[.011,-.065],[.071,-.086],
        [.111,-.095],[.158,-.115],[.185,-.160],[.204,-.234],[.220,-.325],[.243,-.475],[.284,-.566],[.329,-.631],
        [.385,-.680],[.394,-.715],[.415,-.731],[.443,-.720]
      ];
      const metal=K.lathe(section,bronze,0,0,0,{parent:bell,cast:false},36);metal.name='Corpo vazado, saia e borda do sino';
      for(const [r,y,rad,m] of [[.441,-.697,.012,ring],[.388,-.617,.008,ring],[.306,-.503,.008,verdigris],[.255,-.245,.008,ring]]){
        K.add(new T.TorusGeometry(r,rad,6,34).rotateX(Math.PI*.5),m,0,y,0,{parent:bell,cast:false});
      }
      K.add(new T.TorusGeometry(.087,.031,8,17),bronze,0,.082,0,{parent:bell,cast:false}).name='Argola de suspensão';
      panel(swung,.076,.21,.096,0,-.018,0,strap,.012);
      const clapper=base('Pêndulo do badalo',0,-.131,0,bell);
      K.cyl(.020,.026,.607,strap,0,-.299,0,{parent:clapper,cast:false},12);
      K.sphere(.065,bronze,0,-.635,0,{parent:clapper,cast:false},13,9);
      bells.push([swung,clapper]);
    }
    K.tick((dt,t)=>bells.forEach(([swung,clapper],i)=>{
      const phase=t*.74+i*1.73;
      swung.rotation.x=Math.sin(phase)*.119;
      clapper.rotation.x=-.16*Math.sin(phase-.60);
    }));

    const hardware=base('Cordas, ferragens e lanterna de serviço');
    const hemp=K.mat(0x947350,{roughness:.93,emissive:0x765c42,emissiveIntensity:.47});
    for(const s of [-1,1]){
      const x=s*2.36;
      const path=[new T.Vector3(x,2.47,.64),new T.Vector3(x+s*.047,1.97,.72),
        new T.Vector3(x+s*.08,1.42,.44),new T.Vector3(x+s*.13,.68,-.11),
        new T.Vector3(x+s*.084,-.265,.27)];
      K.add(new T.TubeGeometry(new T.CatmullRomCurve3(path),15,.021,7,false),hemp,0,0,0,{parent:hardware,cast:false});
      for(let i=0;i<5;i++){
        K.torus(.092+i*.008,.016,hemp,x,-.17+i*.034,.312,{parent:hardware,ry:Math.PI*.5,cast:false},6,13);
      }
      panel(hardware,.20,.232,.092,x,-.066,.415,timber,.011);
    }
    const lamp=base('Lanterna de serviço com armação e vidro',2.26,.531,1.69,hardware);
    panel(lamp,.041,.442,.166,.275,.272,0,strap,.009);
    K.add(new T.CylinderGeometry(.025,.025,.276,9).rotateZ(Math.PI*.5),strap,.144,.351,0,{parent:lamp,cast:false});
    const lampGlass=K.mat(0xf1c780,{transparent:true,opacity:.68,roughness:.36,emissive:0xdd8631,emissiveIntensity:.61});
    const wick=K.glow(0xffa94e,1.10);
    K.cyl(.21,.164,.096,strap,0,-.154,0,{parent:lamp,cast:false},8);
    K.cyl(.106,.215,.13,strap,0,.206,0,{parent:lamp,cast:false},8);
    K.cyl(.166,.179,.279,lampGlass,0,.018,0,{parent:lamp,cast:false},8);
    for(let i=0;i<8;i++){
      const a=i*Math.PI*.25;
      K.cyl(.011,.011,.309,strap,.177*Math.cos(a),.019,.177*Math.sin(a),{parent:lamp,cast:false},6);
    }
    K.torus(.073,.015,strap,0,.307,0,{parent:lamp,cast:false},7,14);
    K.add(new T.SphereGeometry(.052,10,7).scale(.60,1.35,.60),wick,0,-.004,0,{parent:lamp,cast:false});

    const confetti=[];
    const scraps=[0xcb5067,0xdeb457,0x61a7a0,0x826ba0,0xc4855e];
    for(let i=0;i<31;i++){
      const s=i%2?-1:1,x=s*(1.851+(i*11%19)*.043),z=frente+.076+(i*13%26)*.030;
      const geom=new T.BoxGeometry(.031+(i%4)*.006,.004,.023+(i%3)*.006).rotateY(i*.89).translate(x,tampo+.006,z);
      confetti.push([geom,scraps[(i*3)%5]]);
    }
    beam('Papel picado do bloco nas pontas do peitoril',confetti,sill,strokes);
    if (!window.__noBatch) carnavalFundirEstaticos(T, g);
  },
});
