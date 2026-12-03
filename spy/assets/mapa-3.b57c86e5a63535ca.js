
// ---- 03-toscana.js
// 03 · Casamento na Toscana: recepção de casamento no pátio de uma villa entre vinhedos do Chianti, na hora dourada.
// O sniper está numa torre de vigia medieval na colina do outro lado do vale. Multidão em linho e tons pastel:
// a noiva é a única de branco; o resto se distingue por chapéus, gravatas-borboleta e pelo que mexe no cenário.
Object.assign(MIRA_CENARIOS[2], {
  id: 'toscana',
  nome: 'Casamento na Toscana',
  lugar: 'Villa entre vinhedos, Chianti, Toscana',
  hora: 'hora dourada, fim de tarde',
  resumo: 'Pérgola de glicínias sobre a mesa do banquete, bolo de cinco andares, arco de flores, adega de tonéis e uma carroça de feno. Ao fundo, ciprestes e uma torre medieval no morro.',
  sniper: { pos: [7, 17.6, 46.9], desc: 'torre de vigia medieval na colina do outro lado do vale' },
  niveis: [{ nome: 'pátio da villa', y: 0, x0: -14.5, x1: 14.5, z0: -10, z1: 10 }],
  convidados: 28,
  inicio: [0, 8.6, 0],
  // cores de luz e neblina em valores lineares (o motor não converte): sol dourado baixo, sombra azulada do céu, bruma lilás ao longe
  ambiente: {
    ceu: ['#5a7aa8', '#a9b2bc', '#f0c88a', '#ffb466', '#ffd8a0'], neblina: [0x937483, 60, 320], hemi: [0x4e67ad, 0x1a1105, 0.5],
    sol: [0xff863e, 2.0, -26, 11, 12], preenche: [0x3043a4, 0.35], exposicao: 0.85, bloom: 0.3,
  },
  // o que os convidados fazem parados em cada tipo de vaga (anims do jogo: 22 mãos para trás, 23 braços cruzados, 24 esfregando as mãos, 25 reverência)
  rotinas: { view: [22, 0, 0] },
  guardaRoupa: {
    ternos: [[0xe8dcc0, 'terno de linho cru'], [0xa9c4da, 'terno azul-claro'], [0xc9b79c, 'terno bege'], [0x9aa58a, 'terno verde-sálvia'], [0x7d8ea0, 'terno cinza-azulado'], [0xd9c8a8, 'terno cor de areia']],
    vestidos: [[0xf0b0b8, 'vestido rosa-claro'], [0x9cc4e6, 'vestido azul-bebê'], [0xc8b0e6, 'vestido lavanda'], [0xf0cc68, 'vestido amarelo-manteiga'], [0xa8d4a0, 'vestido verde-menta'], [0xf2b89c, 'vestido pêssego'], [0xe0a0a8, 'vestido rosa-antigo'], [0xa8d8d0, 'vestido verde-água']],
    vestidoChance: 0.52, longo: 0.55, tacas: ['wine', 'wine', 'coupe'], drinks: [0x7a1020, 0xf2e2a0, 0xf6e7b0, 0x9a1830],
    extra(o, r) {
      const pastel = [0xf2c4c8, 0xb8d4ea, 0xd8c8ea, 0xf4e2a0, 0xc4e0c0, 0xe0a0a8];
      if (!o.dress) {
        if (r() < 0.38) { o.hat = 'boater'; o.hatColor = 0xe6d09a; o.hatBand = pastel[Math.floor(r() * 6)]; o.name += ', chapéu de palha'; }
        if (r() < 0.55) { o.bow = true; o.tie = [0xe0a0a8, 0xa9c4da, 0x9aa58a, 0xf4e2a0, 0x7a1020][Math.floor(r() * 5)]; o.name += ', gravata-borboleta'; }
        o.shirt = r() < 0.3 ? 0xdde8f2 : 0xf6f3ec; o.pocket = r() < 0.4 ? pastel[Math.floor(r() * 6)] : 0;
        if (r() < 0.12) { o.glasses = 'sun'; o.name += ', óculos escuros'; }
      } else {
        const k = r();
        if (k < 0.24) { o.hat = 'boater'; o.hatColor = 0xeedcae; o.hatBand = pastel[Math.floor(r() * 6)]; o.name += ', chapéu de palha'; }
        else if (k < 0.48) { o.hat = 'flower'; o.hatColor = pastel[Math.floor(r() * 6)]; o.name += ', flores no cabelo'; }
        if (r() < 0.16) { o.propL = 'fan'; o.propColor = [0xf6f3ec, 0xe0a0a8, 0xd8c8ea][Math.floor(r() * 3)]; o.clutch = false; o.name += ', leque'; }
        if (r() < 0.12) { o.scarf = pastel[Math.floor(r() * 6)]; o.name += ', echarpe'; }
      }
      // garçons do casamento, de avental de couro e bandeja (qualquer convidado pode ser sorteado, o agente também)
      if (!o.dress && r() < 0.1) { Object.assign(o, { main: 0x3a2a22, pants: 0x1b1b1f, shirt: 0xf6f3ec, tie: 0x5a1020, bow: true, apron: 0x6a4024, prop: 'tray', trayUp: true, glass: false, hat: false, pocket: 0, glasses: false }); o.name = 'garçom de colete marrom, avental de couro e bandeja' + (o.beard ? ', de barba' : ''); }
    },
  },
  elenco: [
    { x: 5.75, z: 3.35, rot: 0.35, anim: 10, fala: 'Se chover no casamento dá sorte. Hoje não precisa.', outfit: { dress: true, gown: true, satin: true, main: 0xfbf8f2, skin: 0, hair: 0x6b4a2b, hairStyle: 'bun', necklace: true, earring: true, accent: 0xe8e2d6, shoe: 0xf6f3ec, hat: 'veil', prop: 'bouquet', propColor: 0xf4a6b8, name: 'a noiva Giulia, de véu longo e buquê de peônias' } },
    { x: 6.5, z: 2.85, rot: -0.35, anim: 4, fala: 'A nonna jurou que eu nunca casaria. Olha ela chorando ali.', outfit: { dress: false, main: 0x8e9298, pants: 0x8e9298, shirt: 0xffffff, tie: 0xc9ced6, skin: 2, hair: 0x1a1411, hairStyle: 'quiff', pocket: 0xffffff, glass: 'wine', drink: 0x7a1020, name: 'o noivo Matteo, de terno cinza e flor branca na lapela' } },
    { x: 10.6, z: -7.55, rot: 0, anim: 0, fala: 'O que Deus uniu, o vinho não separa.', outfit: { dress: false, main: 0x141416, pants: 0x141416, shirt: 0x141416, tie: 0xf6f3ec, coat: 0x141416, scarf: 0xf2ece0, skin: 1, hair: 0xa9a9a9, hairStyle: 'short', glasses: 'round', prop: 'book', propColor: 0x8a1020, name: 'Don Alfonso, o padre, de batina preta e livro vermelho' } },
    { x: -4.75, z: 5.5, rot: 1.15, anim: 7, fala: 'No meu casamento, a festa durou três dias.', outfit: { dress: true, gown: true, main: 0x16161a, skin: 1, hair: 0xdedede, hairStyle: 'bun', necklace: true, earring: true, accent: 0xd9a441, glasses: 'round', propL: 'fan', propColor: 0x16161a, name: 'Nonna Assunta, toda de preto, com leque e óculos' } },
    { x: -8.8, z: -5.7, rot: 0.55, anim: 10, fala: 'Brunello de 1997. Deixe respirar antes de beber.', outfit: { dress: false, main: 0x3a2a22, pants: 0x1b1b1f, shirt: 0xf6f3ec, tie: 0x5a1020, bow: true, apron: 0x6a4024, skin: 3, hair: 0x1a1411, hairStyle: 'short', beard: true, prop: 'tray', name: 'Lorenzo, o sommelier, de avental de couro e bandeja' } },
    { x: -3.95, z: 3.6, rot: 1.45, anim: 10, fala: 'Mais uma tarantella e ninguém fica sentado!', outfit: { dress: false, main: 0x2f4a3a, pants: 0x3a3a30, shirt: 0xf6f3ec, tie: 0x8a1020, stripes: 0x8a1020, skin: 2, hair: 0xa9a9a9, hairStyle: 'short', beard: true, hat: 'beret', hatColor: 0x1b1b1f, scarf: 0xc8322f, name: 'Peppino, o acordeonista, de colete verde e boina' } },
    { x: 7.4, z: 0.75, rot: -0.45, anim: 0, fala: 'O bolo entra em seis minutos. Ninguém encosta no bolo.', outfit: { dress: true, gown: false, main: 0x2c3e5a, skin: 4, hair: 0x1a1411, hairStyle: 'bob', earring: true, accent: 0xc9ced6, prop: 'clipboard', propL: 'radio', name: 'Benedetta, a cerimonialista, de prancheta e rádio' } },
    { x: 3.4, z: 8.2, rot: 2.75, anim: 18, fala: 'Todo mundo dizendo “formaggio”!', outfit: { dress: false, main: 0x6b6e58, pants: 0x3a3a30, shirt: 0xe8e0cc, tie: 0x6b6e58, skin: 5, hair: 0x1a1411, glasses: 'round', hat: 'fedora', hatColor: 0xd8c08a, hatBand: 0x3a2a1a, prop: 'camera', name: 'Ettore, o fotógrafo do casamento, de colete e panamá' } },
  ],
  missoes: [
    { k: 'alianca', label: 'Trocar as alianças no altar', where: 'altar do arco de flores, à direita', s: [10.6, -6.0], l: [10.6, -6.8] },
    { k: 'fita', label: 'Cortar a fita do arco de flores', where: 'coluna esquerda do arco', s: [9.0, -6.5], l: [9.4, -7.4] },
    { k: 'pomba', label: 'Soltar a pomba da gaiola', where: 'gaiola branca ao lado do arco', s: [13.2, -6.3], l: [13.2, -7.3] },
    { k: 'safra', label: 'Trocar a garrafa da safra rara', where: 'adega, vitrine da safra de 1961', s: [-9.3, -7.4], l: [-9.3, -8.3] },
    { k: 'tonel', label: 'Abrir a torneira do tonel', where: 'adega, tonel grande', s: [-12.7, -7.2], l: [-12.7, -8.1] },
    { k: 'cartao', label: 'Trocar o cartão no mapa de mesas', where: 'cavalete na entrada da pérgola', s: [6.0, 0.0], l: [6.0, -0.9] },
    { k: 'bolo', label: 'Trocar o topo do bolo', where: 'mesa do bolo, ao lado da pista', s: [4.2, 2.9], l: [5.0, 2.0] },
    { k: 'catavento', label: 'Girar o cata-vento do poço', where: 'poço de pedra, à esquerda', s: [-8.2, 4.5], l: [-9.6, 3.6] },
    { k: 'carroca', label: 'Soltar o freio da carroça de feno', where: 'carroça, canto da frente à esquerda', s: [-10.2, 8.8], l: [-10.6, 7.8] },
  ],
  build(K) {
    const T = K.T, M = K.M, R = K.r;
    const clamp = (v) => Math.max(0, Math.min(255, Math.round(v)));
    const sh = (hex, l) => { const n = parseInt(hex.slice(1), 16); return `rgb(${clamp((n >> 16) + l)},${clamp(((n >> 8) & 255) + l)},${clamp((n & 255) + l)})`; };
    const hs = (a, b) => { const t = Math.sin(a * 127.1 + b * 311.7) * 43758.5453; return t - Math.floor(t); };

    // ------------------------------------------------------------ materiais e texturas
    const stoneTex = (rep, base = '#d8ae72', mortar = '#b89870') => K.canvasTex(512, 512, (g, w, h) => {
      g.fillStyle = mortar; g.fillRect(0, 0, w, h);
      let y = 0; while (y < h) { const ch = 22 + R() * 24; let x = -R() * 40; while (x < w) { const cw = 38 + R() * 70; g.fillStyle = sh(base, -16 + R() * 30); g.fillRect(x + 2, y + 2, cw - 4, ch - 4); g.fillStyle = 'rgba(255,240,210,.12)'; g.fillRect(x + 3, y + 3, cw - 8, 3); x += cw; } y += ch; }
      for (let k = 0; k < 300; k++) { g.fillStyle = `rgba(90,70,40,${R() * 0.1})`; g.fillRect(R() * w, R() * h, 2 + R() * 6, 2 + R() * 6); }
      K.grain(g, w, h, 16);
    }, rep);
    const honey = K.texMat(stoneTex([6, 2.2]), { relief: 0.29, roughness: 0.92 });
    const honeyS = K.texMat(stoneTex([1.5, 1]), { roughness: 0.92 });
    const honeyD = K.texMat(stoneTex([3, 1], '#b8905c', '#8a7050'), { roughness: 0.95 });
    const travert = K.mat(0xe6d6b8, { roughness: 0.8 }), travertD = K.mat(0xcbb898, { roughness: 0.85 });
    const chestnut = K.mat(0x6a4428, { roughness: 0.75 }), oakDark = K.mat(0x4a3020, { roughness: 0.7 }), oakL = K.mat(0x9a7448, { roughness: 0.65 });
    const terra = K.mat(0xb8643c, { roughness: 0.85 }), straw = K.mat(0xd2ac5c, { roughness: 0.95 });
    const shutterTex = K.canvasTex(64, 128, (g, w, h) => { g.fillStyle = '#4e6e4a'; g.fillRect(0, 0, w, h); for (let y = 6; y < h - 4; y += 7) { g.fillStyle = 'rgba(20,40,20,.45)'; g.fillRect(4, y, w - 8, 2); g.fillStyle = 'rgba(200,230,190,.15)'; g.fillRect(4, y + 2, w - 8, 1); } g.strokeStyle = '#3a5636'; g.lineWidth = 4; g.strokeRect(2, 2, w - 4, h - 4); K.grain(g, w, h, 12); });
    const shutterM = K.texMat(shutterTex, { roughness: 0.7 });
    const winLit = K.mat(0x3a2a1a, { emissive: 0xffb060, emissiveIntensity: 0.55, roughness: 0.2 }), winDark = K.mat(0x2a2622, { roughness: 0.15, metalness: 0.3 });
    const white = K.mat(0xf6f3ec, { roughness: 0.6 }), linen = M.linen;
    const sage=K.mat(0x8a9a72,{roughness:0.85});
    const wineM = K.mat(0x5a0814, { roughness: 0.08, metalness: 0.1, emissive: 0x3a0008, emissiveIntensity: 0.3 });
    const sculptedArch=(radius,rise,width,depth,n,color)=>{
      const stones=[];
      for(let k=0;k<n;k++){
        const a=(k+0.018)*Math.PI/n,b=(k+0.982)*Math.PI/n;
        const outline=new T.Shape();
        for(const [angle,outer,first] of [[a,false,true],[(a+b)*0.5,false,false],[b,false,false],
          [b,true,false],[(a+b)*0.5,true,false],[a,true,false]]){
          const thick=outer?width:0;
          const x=Math.cos(angle)*(radius+thick),y=Math.sin(angle)*(rise+thick*0.82);
          if(first)outline.moveTo(x,y);else outline.lineTo(x,y);
        }
        outline.closePath();
        const stone=new T.ExtrudeGeometry(outline,{depth,bevelEnabled:true,bevelThickness:0.013,
          bevelSize:0.013,bevelSegments:1,curveSegments:1});
        stones.push([stone,new T.Color(color).offsetHSL(0,0,(hs(k,81)-0.46)*0.135)]);
      }
      return K.juntar(stones);
    };
    const combineScenery=(groups,parent,accept)=>{
      const parts=[];
      parent.updateWorldMatrix(true,false);
      const origin=parent.matrixWorld.clone().invert(),local=new T.Matrix4();
      for(const group of groups){
        group.updateWorldMatrix(true,true);
        const meshes=[];
        group.traverse(mesh=>{if(mesh.isMesh&&accept(mesh))meshes.push(mesh);});
        for(const mesh of meshes){
          local.multiplyMatrices(origin,mesh.matrixWorld);
          parts.push([mesh.geometry.clone().applyMatrix4(local),mesh.material.color]);
          mesh.parent.remove(mesh);
        }
      }
      if(parts.length){
        const material=new T.MeshLambertMaterial({vertexColors:true});
        K.merge(parts,material,{parent,cast:false,recv:false});
      }
    };

    const rosette = (radius) => {
      const geometry = new T.BufferGeometry(), vertices = [], faces = [];
      for (let layer = 0; layer < 2; layer++) {
        const petals = layer ? 5 : 7, scale = layer ? 0.68 : 1;
        for (let petal = 0; petal < petals; petal++) {
          const angle = (petal / petals + layer * 0.11) * Math.PI * 2;
          const c = Math.cos(angle), s = Math.sin(angle), first = vertices.length / 3;
          for (const [side,length,depth] of [[0,0.07,0],[0.32,0.54,0.17],[0.19,0.89,0.27],
            [0,1,0.12],[-0.20,0.9,0.26],[-0.32,0.55,0.17],[0,0.64,0.29]]) {
            vertices.push((side*c-length*s)*radius*scale, (side*s+length*c)*radius*scale,
              (depth*scale+layer*0.15)*radius);
          }
          for (let k = 0; k < 6; k++) faces.push(first+6, first+k, first+(k+1)%6);
        }
      }
      geometry.setAttribute('position',new T.Float32BufferAttribute(vertices,3));
      geometry.setIndex(faces);geometry.computeVertexNormals();
      return geometry;
    };
    const foldedLeaf = (length,width) => {
      const geometry=new T.BufferGeometry();
      geometry.setAttribute('position',new T.Float32BufferAttribute([
        -length,0,0, -length*0.12,width,0.014, length,0,0, -length*0.14,-width,0.013, -length*0.18,0,0.031,
      ],3));
      geometry.setIndex([0,4,1,1,4,2,2,4,3,3,4,0]);
      geometry.computeVertexNormals();
      return geometry;
    };

    // ------------------------------------------------------------ chão do pátio: cascalho, lajes de travertino, piso de cotto
    const gravelTex = K.canvasTex(512, 512, (g, w, h) => {
      g.fillStyle = '#b39870'; g.fillRect(0, 0, w, h);
      for (let k = 0; k < 9000; k++) { const v = R(); g.fillStyle = v < 0.3 ? `rgba(222,204,170,${0.5 + R() * 0.5})` : v < 0.6 ? `rgba(150,128,96,${0.4 + R() * 0.5})` : v < 0.8 ? `rgba(206,186,150,.8)` : `rgba(120,104,84,.6)`; const s = 1 + R() * 3.2; g.beginPath(); g.ellipse(R() * w, R() * h, s, s * (0.6 + R() * 0.5), R() * 3, 0, 7); g.fill(); }
      K.grain(g, w, h, 14);
    }, [10, 7]);
    K.floor(-14.7, -10.6, 14.7, 10.6, gravelTex, { m: { relief: 0.38, roughness: 0.97 } });
    const paverTex = K.canvasTex(512, 512, (g, w, h) => {
      g.fillStyle = '#9a8a70'; g.fillRect(0, 0, w, h);
      for (let j = 0; j < 8; j++) { let x = (j % 2) * -40; while (x < w) { const cw = 60 + R() * 50; g.fillStyle = sh('#ddc9a6', -14 + R() * 22); g.fillRect(x + 2, j * 64 + 2, cw - 4, 60); for (let k = 0; k < 6; k++) { g.fillStyle = 'rgba(150,120,90,.25)'; g.fillRect(x + R() * cw, j * 64 + R() * 60, 6 + R() * 10, 1.5); } x += cw; } }
      K.grain(g, w, h, 14);
    }, [5, 3]);
    K.floor(-7.4, -10.6, 5.2, -0.6, paverTex, { y: 0.006, m: { relief: 0.42, roughness: 0.85 } });
    // caminho de lajes que liga a frente ao centro
    const pathSlabs=K.group();
    pathSlabs.name='Caminho de lajes de travertino';
    for(let k=0;k<9;k++){
      const w=.9+R()*.3,d=.6+R()*.2,x=-5.4+(R()-.5)*.3,angle=(R()-.5)*.3;
      const r=.051+(k%3)*.013;
      const profile=new T.Shape([
        [-w/2+r,-d/2], [w/2-r*.78,-d/2+.008], [w/2,-d/2+r],
        [w/2-.005,d/2-r], [w/2-r*1.15,d/2], [-w/2+r*.87,d/2-.006],
        [-w/2,d/2-r*1.3], [-w/2+.010,-d/2+r*.89]
      ].map(v=>new T.Vector2(...v)));
      const flag=new T.ExtrudeGeometry(profile,{depth:.014,bevelEnabled:true,bevelThickness:.004,
        bevelSize:.008,bevelSegments:1,curveSegments:1}).rotateX(-Math.PI/2);
      const point=flag.attributes.position;
      for(let i=0;i<point.count;i++){
        const z=point.getZ(i),u=point.getX(i),normal=point.getY(i);
        point.setY(i,normal+(.0011*Math.cos(z*9.1+u*7+k)+.001*Math.sin(z*22.1+u*18))*Math.max(0,normal/.018));
      }
      flag.computeVertexNormals();
      K.add(flag,k%2?travert:travertD,x,.004,k*1.05,{parent:pathSlabs,ry:angle,cast:false})
        .name='Laje chanfrada '+(k+1);
    }
    const cottoTex = K.canvasTex(256, 256, (g, w, h) => { g.fillStyle = '#7a4a30'; g.fillRect(0, 0, w, h); for (let i = 0; i < 8; i++) for (let j = 0; j < 8; j++) { g.fillStyle = sh('#b0623a', -18 + R() * 26); g.fillRect(i * 32 + 1.5, j * 32 + 1.5, 29, 29); } K.grain(g, w, h, 16); }, [4, 2]);
    const tileFloor=K.group(-11,0,-8.55);
    tileFloor.name='Piso de cotto da adega';
    K.add(new T.BoxGeometry(7.20,.013,4.10),K.texMat(cottoTex,{roughness:.88,relief:.21}),
      0,.007,0,{parent:tileFloor,cast:false}).name='Base de terracota e juntas';
    const tiles=[],stepX=7.2/20,stepZ=4.10/12;
    for(let row=0;row<12;row++){
      for(let col=0;col<21;col++){
        const a=Math.max(0,(col-(row%2)*.5)*stepX),b=Math.min(7.20,(col+1-(row%2)*.5)*stepX);
        if(b-a<.025)continue;
        const clay=new T.Color(0xb36e4d).offsetHSL((hs(col,row+40)-.5)*.025,0,(hs(row,col+3)-.5)*.10);
        tiles.push([MIRA_BEVELED_PANEL(T,b-a-.010,.021,stepZ-.010,.004)
          .translate((a+b)/2-3.6,.011,(row+.5)*stepZ-2.05),clay]);
      }
    }
    K.merge(tiles,K.vcol({roughness:.91}),{parent:tileFloor,cast:false}).name='Peças de cotto em junta alternada';

    // ------------------------------------------------------------ terreno: vale de vinhedos na frente, colinas onduladas, ciprestes
    const H = (x, z) => {
      const ax = Math.abs(x);
      if (ax < 15.4 && z > -11 && z < 10.8) return -0.06;
      let h = 0;
      if (z > 10.6) { const u = Math.min(1, (z - 10.6) / 7); h -= 5.5 * u * u * (3 - 2 * u); }
      h += 12.5 * Math.exp(-((x - 7) ** 2 / 600 + (z - 52) ** 2 / 110));
      if (ax > 24) { const v = Math.min(1, (ax - 24) / 30); h += v * 9 + Math.sin(z * 0.07 + x * 0.04) * 1.8 * v + Math.sin(z * 0.13 - x * 0.09) * 0.9 * v; }
      if (z < -20) { const v = Math.min(1, (-z - 20) / 40); h += v * 15 + Math.sin(x * 0.06) * 2.5 * v + Math.sin(x * 0.17 + 1) * 0.8 * v; }
      if (z > 30) h += Math.sin(x * 0.05 + 2) * 1.5 * Math.min(1, (z - 30) / 20);
      return h;
    };
    let groundAt=H;
    {
      // A malha mantém a resolução do terraço e da estrada. As colinas distantes são mais espaçadas.
      const sampleAxis=sections=>sections.flatMap(([start,end,step],index)=>{
        const divisions=Math.ceil((end-start)/step);
        return Array.from({length:divisions+(index===0?1:0)},(_,i)=>
          start+(end-start)*(i+(index===0?0:1))/divisions);
      });
      const xs=sampleAxis([[-170,-46,7],[-46,46,2],[46,170,7]]);
      const zs=sampleAxis([[-180,-59,7],[-59,63,2],[63,140,7]]);
      const segment=(values,value)=>{
        let lo=0,hi=values.length-1;
        while(hi-lo>1){
          const middle=(lo+hi)>>1;
          if(values[middle]<=value)lo=middle;else hi=middle;
        }
        return lo;
      };
      const heightGrid=zs.map(z=>xs.map(x=>H(x,z)));
      groundAt=(x,z)=>{
        const ix=segment(xs,x),iz=segment(zs,z);
        const u=T.MathUtils.clamp((x-xs[ix])/(xs[ix+1]-xs[ix]),0,1);
        const v=T.MathUtils.clamp((z-zs[iz])/(zs[iz+1]-zs[iz]),0,1);
        const [near,far]=[heightGrid[iz],heightGrid[iz+1]];
        return u+v<=1
          ? near[ix]*(1-u-v)+near[ix+1]*u+far[ix]*v
          : far[ix+1]*(u+v-1)+far[ix]*(1-u)+near[ix+1]*(1-v);
      };
      const geo=new T.PlaneGeometry(1,1,xs.length-1,zs.length-1).rotateX(-Math.PI/2);
      const p = geo.attributes.position, col = new Float32Array(p.count * 3), c = new T.Color();
      const pal = ['#7d8a3e', '#a69a4c', '#c9a659', '#6c7a38', '#8e8a4a', '#b8935a', '#94a050', '#c2b070'];
      for (let i = 0; i < p.count; i++) {
        const column=i%xs.length,row=Math.floor(i/xs.length);
        const x=xs[column],z=zs[row],y=heightGrid[row][column];
        p.setXYZ(i,x,y,z);
        const ax=Math.abs(x);
        let hex;
        if ((ax > 15 && ax < 26 && z < 11 && z > -12)) hex = '#8a8048';
        else if (z > 11 && z < 42 && Math.abs(x - 7) > 6) hex = '#7f7a44';
        else hex = pal[Math.floor(hs(Math.floor((x + 400) / 17), Math.floor((z + 400) / 13)) * pal.length)];
        // a paleta foi pensada como cor de tela: converte para linear (sem isso as colinas saíam cor de palha)
        c.set(hex).convertSRGBToLinear(); const n = (hs(x * 0.7, z * 0.7) - 0.5) * 0.04; c.r += n; c.g += n; c.b += n * 0.6;
        col[i * 3] = c.r; col[i * 3 + 1] = c.g; col[i * 3 + 2] = c.b;
      }
      geo.setAttribute('color', new T.BufferAttribute(col, 3)); geo.computeVertexNormals();
      const landscape=K.add(geo,new T.MeshLambertMaterial({vertexColors:true}),0,0,0,{cast:false,recv:false});
      landscape.name='Colinas do Chianti';
    }
    // muro de arrimo na frente (o pátio fica num terraço sobre o vale)
    K.box(52, 6, 0.6, honeyD, 0, -3, 10.95, { cast: false });
    // estrada branca de terra que desce o vale até a torre
    const road = [[-15.6, 10.9], [-12, 16], [-4, 22], [4, 27], [9, 33], [8, 40], [7, 46]];
    const roadD = (x, z) => { let d = 1e9; for (let i = 0; i < road.length - 1; i++) { const [ax, az] = road[i], [bx, bz] = road[i + 1], vx = bx - ax, vz = bz - az; const u = Math.max(0, Math.min(1, ((x - ax) * vx + (z - az) * vz) / (vx * vx + vz * vz))); d = Math.min(d, Math.hypot(x - ax - vx * u, z - az - vz * u)); } return d; };
    const cypress=new T.LatheGeometry([[0,-0.15],[0.232,-0.15],[0.319,0.73],[0.484,1.05],
      [0.783,2.34],[0.965,3.54],[0.836,5.04],[0.598,6.4],[0.34,7.38],[0.152,8.08],[0,8.42]]
      .map(p=>new T.Vector2(...p)),7);
    {
      const p=cypress.attributes.position;
      for(let i=0;i<p.count;i++){
        const x=p.getX(i),y=p.getY(i),z=p.getZ(i);
        const wave=1+0.10*Math.sin(Math.atan2(z,x)*3+y*0.79);
        p.setXYZ(i,x*wave+Math.sin(y*0.51)*0.08,y,z*wave);
      }
      cypress.computeVertexNormals();
    }
    const plantCypresses=(color,trees)=>{
      const grounded=trees.map(([x,,z,rotation,scale])=>[x,groundAt(x,z)-0.083,z,rotation,scale]);
      const bark=new T.CylinderGeometry(0.087,0.15,1.28,5).translate(0,0.62,0);
      const trunks=K.inst(bark,new T.MeshLambertMaterial({color:0x4e3b25}),grounded,{cast:false});
      const crowns=K.inst(cypress,new T.MeshLambertMaterial({color}),grounded,{cast:false});
      crowns.receiveShadow=trunks.receiveShadow=false;
    };
    {
      const track=new T.CatmullRomCurve3(road.map(([x,z])=>new T.Vector3(x,0,z)));
      const tex=K.canvasTex(256,256,(c,w,h)=>{
        c.fillStyle='#ae9c7c';c.fillRect(0,0,w,h);
        for(const at of [0.26,0.73]){
          const x=at*w,shade=c.createLinearGradient(x-14,0,x+14,0);
          shade.addColorStop(0,'rgba(105,86,61,0)');
          shade.addColorStop(0.5,'rgba(95,74,58,.27)');
          shade.addColorStop(1,'rgba(105,86,61,0)');
          c.fillStyle=shade;c.fillRect(x-14,0,28,h);
        }
        for(let i=0;i<1900;i++){
          const x=hs(i,5)*w,y=hs(i,6)*h,size=0.4+hs(i,7)*1.9;
          c.fillStyle=i%3===0?'rgba(110,93,72,.38)':i%3===1?'rgba(218,206,172,.54)':'rgba(149,125,97,.45)';
          c.fillRect(x,y,size*1.15,size);
        }
      },[1,1]);
      const positions=[],uvs=[],indices=[],colors=[],length=track.getLength();
      const cross=[-1.15,-0.87,-0.5,0,0.5,0.87,1.15];
      const samples=124;
      for(let i=0;i<=samples;i++){
        const u=i/samples,p=track.getPointAt(u),dir=track.getTangentAt(u),width=1.16+0.074*Math.sin(i*0.23);
        for(let j=0;j<cross.length;j++){
          const offset=cross[j]*width,x=p.x+dir.z*offset,z=p.z-dir.x*offset;
          positions.push(x,groundAt(x,z)+0.043+(0.995-Math.abs(cross[j]))*0.025,z);
          uvs.push(j/(cross.length-1),u*length/3.4);
          const edge=Math.abs(cross[j])>1?0.73:0.94;
          colors.push(edge,edge,edge*0.97);
          if(i&&j){
            const k=i*cross.length+j;
            indices.push(k-cross.length-1,k-1,k-cross.length,k-cross.length,k-1,k);
          }
        }
      }
      const geometry=new T.BufferGeometry();
      geometry.setAttribute('position',new T.Float32BufferAttribute(positions,3));
      geometry.setAttribute('uv',new T.Float32BufferAttribute(uvs,2));
      geometry.setAttribute('color',new T.Float32BufferAttribute(colors,3));
      geometry.setIndex(indices);geometry.computeVertexNormals();
      const path=K.add(geometry,new T.MeshLambertMaterial({map:tex,vertexColors:true}),0,0,0,{cast:false,recv:false});
      path.name='Estrada branca do vale';
      const cyp = []; for (let i = 1; i < road.length - 1; i++) for (const s of [-1, 1]) { const [ax, az] = road[i], [bx, bz] = road[i + 1]; for (let u = 0.15; u < 1; u += 0.35) { const x = ax + (bx - ax) * u, z = az + (bz - az) * u, L = Math.hypot(bx - ax, bz - az); const nx = (bz - az) / L * s * 2.4, nz = -(bx - ax) / L * s * 2.4; cyp.push([x + nx, H(x + nx, z + nz) - 0.2, z + nz, 0, 0.55 + R() * 0.15]); } }
      plantCypresses(0x2a4024,cyp);
    }
    // vinhas: fileiras nas laterais (perto, com uvas) e descendo o vale (longe)
    {
      const closeVines=[[],[]],fields=new Map(),posts=[],grapes=[];
      const ridge=[[-1,0.37],[-0.75,0.69],[-0.34,0.93],[0.32,0.94],[0.77,0.7],[1,0.37]];
      const addFieldRow=(x,plants)=>{
        if(plants.length<2)return;
        const key=Math.floor(x/14)+':'+Math.floor(plants[0].z/16);
        if(!fields.has(key))fields.set(key,{position:[],index:[],rgb:[]});
        const {position,index,rgb}=fields.get(key),first=position.length/3,shade=new T.Color();
        plants.forEach(({z,dx,dy,tone},i)=>{
          const ground=groundAt(x,z);
          ridge.forEach(([axis,height],column)=>{
            const s=dx*(0.48+0.037*Math.sin(z*1.9+column));
            position.push(x+axis*s,ground+height*dy+0.079*Math.cos(x+z*2+column),z);
            shade.set(tone===0?0x45652b:0x557334)
              .offsetHSL(0.016*Math.sin(column+z),0,(height-0.75)*0.071);
            rgb.push(shade.r,shade.g,shade.b);
            if(i&&column){
              const q=first+i*ridge.length+column;
              index.push(q-ridge.length-1,q-1,q-ridge.length,q-ridge.length,q-1,q);
            }
          });
        });
      };
      const row=(x,z0,z1,step,near)=>{
        let plants=[];
        for(let z=z0;z<=z1;z+=step){
          if(!near&&roadD(x,z)<2.4){
            addFieldRow(x,plants);
            plants=[];
            continue;
          }
          const tone=R()<0.5?0:1,dx=0.85+R()*0.3,dy=0.85+R()*0.3;
          if(near){
            const y=H(x,z);
            closeVines[tone].push([x,y,z,0,[dx,dy,1]]);
            if(R()<0.85)for(let k=0;k<3;k++)grapes.push([
              x+(R()<0.5?-1:1)*0.27,y+0.55+R()*0.15,z+(R()-0.5),R()*6,0.8+R()*0.5,
            ]);
          }else{
            plants.push({z,dx,dy,tone});
            if(plants.length===10){
              addFieldRow(x,plants);
              plants=plants.slice(-1);
            }
          }
        }
        if(!near)addFieldRow(x,plants);
        posts.push([x,H(x,z0-0.7),z0-0.7],[x,H(x,z1+0.7),z1+0.7]);
      };
      for(let x=16.2;x<=24.5;x+=1.8){row(x,-9.6,10.2,1.25,true);row(-x,-6,10.2,1.25,true);}
      for(let x=-70;x<=70;x+=2)row(x,13,x>-2&&x<16?40:46,1.15,false);
      for(let x=27;x<=66;x+=2.4){row(x,-34,9,1.3,false);row(-x,-34,9,1.3,false);}
      const hedgeGeometry=new T.IcosahedronGeometry(0.5,1),q=hedgeGeometry.attributes.position,v=new T.Vector3();
      for(let i=0;i<q.count;i++){
        v.fromBufferAttribute(q,i);
        const k=1+0.16*Math.sin(v.x*9.1+v.y*7.3)*Math.cos(v.z*8.7-v.y*5.1)+0.064*Math.sin(v.x*31+v.z*27)*Math.sin(v.y*29);
        q.setXYZ(i,v.x*k*0.73,v.y*k*0.92,v.z*k*1.58);
      }
      K.normaisLisas(hedgeGeometry,0.73,0.92,1.58);
      hedgeGeometry.translate(0,0.82,0);
      const vines=K.group(0,0,0);vines.name='Videiras de Chianti';
      const fieldMaterial=new T.MeshLambertMaterial({vertexColors:true});
      for(const {position,index,rgb} of fields.values()){
        const geometry=new T.BufferGeometry();
        geometry.setAttribute('position',new T.Float32BufferAttribute(position,3));
        geometry.setAttribute('color',new T.Float32BufferAttribute(rgb,3));
        geometry.setIndex(index);
        geometry.computeVertexNormals();
        K.add(geometry,fieldMaterial,0,0,0,{parent:vines,cast:false,recv:false});
      }
      for(const [i,color] of [0x3e5c26,0x58762e].entries())
        K.inst(hedgeGeometry,K.mat(color,{roughness:0.9}),closeVines[i],{parent:vines,cast:false});
      const fruit=[[0,0.057,0],[-0.028,0.031,0.014],[0.025,0.025,0.013],[0,0.008,-0.023],
        [-0.013,-0.018,0.01],[0.016,-0.038,-0.012],[0,-0.069,0]];
      const bunch=K.juntar(fruit.map(([x,y,z],i)=>[
        new T.OctahedronGeometry(0.027-i*0.0018).scale(0.91,1.2,0.88).translate(x,y,z),
        [0x59334f,0x3c253c,0x622f55][i%3],
      ]));
      K.inst(bunch,K.vcol({roughness:0.61}),grapes,{parent:vines,cast:false});
      // Duas linhas presas aos postes de cada fileira próxima. Os postes intermediários
      // assentam no terreno amostrado da mesma forma que os postes de cabeceira.
      const cables=[],ties=[];
      for(let px=16.2;px<=24.5;px+=1.8)for(const sign of [-1,1]){
        const x=sign*px,first=sign>0?-10.3:-6.7,last=10.9;
        const mounts=[];
        for(let i=0;i<=4;i++){
          const z=T.MathUtils.lerp(first,last,i/4),y=groundAt(x,z);
          mounts.push([x,y,z]);
          if(i&&i<4)posts.push([x,y,z,0,.92]);
          const factor=i&&i<4?.92:1;
          for(const band of [.807,1.225]){
            ties.push([x,y+band,z,Math.PI/2,1]);
            if(i===0||i===4)ties.push([x,y+band+.018*factor,z,Math.PI/2,1]);
          }
        }
        for(let i=1;i<mounts.length;i++)for(const y of [.807,1.225]){
          const a=new T.Vector3(...mounts[i-1]),b=new T.Vector3(...mounts[i]);
          a.y+=y;b.y+=y;
          const mid=a.clone().lerp(b,.5);mid.y-=.052;
          const path=new T.CatmullRomCurve3([a,mid,b]);
          cables.push([new T.TubeGeometry(path,7,.0054,5,false),0x6d6560]);
        }
      }
      const woodPost=new T.LatheGeometry([[0,-.015],[.054,-.015],[.055,.16],[.048,.31],
        [.046,.89],[.041,1.37],[.035,1.48],[.014,1.525],[0,1.533]]
        .map(p=>new T.Vector2(...p)),7);
      const p=woodPost.attributes.position;
      for(let i=0;i<p.count;i++){
        const x=p.getX(i),y=p.getY(i),z=p.getZ(i);
        p.setXYZ(i,x+.012*Math.sin(y*3.2),y,z+.007*Math.sin(y*4.1));
      }
      woodPost.computeVertexNormals();
      for(const post of posts)post[1]=groundAt(post[0],post[2]);
      K.inst(woodPost,oakDark,posts,{parent:vines,cast:false}).name='Mourões talhados do vinhedo';
      const strands=K.merge(cables,K.vcol({roughness:.67,metalness:.32}),{parent:vines,cast:false});
      const loops=K.inst(new T.TorusGeometry(.047,.0049,4,8).rotateX(Math.PI/2),K.iron,ties,{parent:vines,cast:false});
      strands.name='Arames da espaldeira em duas alturas';loops.name='Abraçadeiras dos mourões';
      strands.renderOrder=1;
      for(const detail of [strands,loops]){detail.userData.noCol=true;detail.raycast=()=>{};}
    }
    // ciprestes (fileiras em estradas, perto de casas e no morro)
    { const list = [];
      const line = (x0, z0, x1, z1, n, s0 = 1) => { for (let k = 0; k <= n; k++) { const u = k / n, x = x0 + (x1 - x0) * u, z = z0 + (z1 - z0) * u; list.push([x, H(x, z) - 0.3, z, R() * 6, s0 * (0.85 + R() * 0.3)]); } };
      line(-30, -6, -78, 40, 16); line(34, -34, 34, 18, 12); line(-26, -26, 30, -26, 16, 1.1); line(-14, 44, -40, 60, 7); line(18, 40, 40, 56, 6);
      for (let k = 0; k < 8; k++) { const a = k * 0.8; list.push([7 + Math.cos(a) * 7.5, H(7 + Math.cos(a) * 7.5, 50 + Math.sin(a) * 5) - 0.3, 50 + Math.sin(a) * 5, 0, 0.8 + R() * 0.3]); }
      for (let k = 0; k < 6; k++) list.push([-40 - k * 3.5, H(-40 - k * 3.5, -36) - 0.3, -36 + (k % 2), 0, 1]);
      plantCypresses(0x2e4428,list);
      // oliveiras soltas nas colinas
      const ol = [], tr = [];
      for (let k = 0; k < 220; k++) { const x = (R() < 0.5 ? -1 : 1) * (28 + R() * 60), z = -60 + R() * 70; const y = H(x, z); ol.push([x, y + 1.9, z, R() * 6, 0.9 + R() * 0.6]); tr.push([x, y, z, 0, 1]); }
      for (let k = 0; k < 60; k++) { const x = -30 + R() * 60, z = -30 - R() * 30; const y = H(x, z); ol.push([x, y + 1.9, z, R() * 6, 0.9 + R() * 0.6]); tr.push([x, y, z, 0, 1]); }
      const oliveCrown=new T.SphereGeometry(1,7,5);
      const crown=oliveCrown.attributes.position;
      for(let i=0;i<crown.count;i++){
        const x=crown.getX(i),y=crown.getY(i),z=crown.getZ(i);
        const lobe=1+0.15*Math.cos(Math.atan2(z,x)*3)*Math.cos(y*2);
        crown.setXYZ(i,x*1.6*lobe,y*0.86,z*1.35*lobe);
      }
      oliveCrown.computeVertexNormals();
      const foliage=K.inst(oliveCrown,new T.MeshLambertMaterial({color:0x54633e}),ol,{cast:false});
      foliage.receiveShadow=false;
      const bark=new T.CylinderGeometry(0.12,0.2,1.8,5).translate(0,0.9,0);
      const trunks=K.inst(bark,new T.MeshLambertMaterial({color:0x544533}),tr,{cast:false});
      trunks.receiveShadow=false;
    }
    // Casas de fazenda e borgo medieval nas colinas
    {
      const village=K.group(0,0,0);
      village.name='Borgo do Chianti';
      const mortar=new T.MeshLambertMaterial({color:0xcab093});
      const dark=new T.MeshLambertMaterial({color:0x3c3931});
      const tile=new T.MeshLambertMaterial({color:0xb06546});
      const wood=new T.MeshLambertMaterial({color:0x625042});
      const house=(x,z,w,d,h,color,ry=0)=>{
        const g=K.group(x,groundAt(x,z)-0.62,z,ry,village);
        const fit={parent:g,cast:false,recv:false};
        K.box(w,h,d,new T.MeshLambertMaterial({color}),0,h/2,0,fit);
        K.box(w+0.15,0.213,d+0.15,mortar,0,0.32,0,fit);
        const ridge=1.49,run=d*0.54;
        const pitch=Math.atan2(ridge,run),length=Math.hypot(ridge,run);
        for(const sign of [-1,1]){
          K.box(w+0.36,0.129,length,tile,0,h+ridge/2,sign*run/2,{...fit,rx:sign*pitch});
          K.box(w+0.4,0.088,0.126,wood,0,h+0.045,sign*run,fit);
        }
        const gable=new T.Shape();
        gable.moveTo(-d*0.52,0);gable.lineTo(d*0.52,0);gable.lineTo(0,ridge);gable.closePath();
        const end=new T.ShapeGeometry(gable).rotateY(Math.PI/2);
        for(const sign of [-1,1]){
          K.add(end.clone().rotateY(sign>0?0:Math.PI),mortar,sign*(w/2-0.01),h,0,fit);
        }
        K.box(0.51,1.12,0.52,mortar,-w*0.29,h+1.17,0.54,fit);
        K.box(0.66,0.14,0.63,tile,-w*0.29,h+1.76,0.54,fit);
        K.box(0.91,1.84,0.044,wood,-w*0.19,1.14,d/2+0.026,fit);
        for(const k of [-1,1]){
          const fx=k*w*0.24,base=h*0.68;
          K.box(0.633,0.786,0.059,dark,fx,base,d/2+0.048,fit);
          K.box(0.81,0.093,0.159,mortar,fx,base-0.455,d/2+0.055,fit);
          K.box(0.039,0.752,0.055,wood,fx,base,d/2+0.091,fit);
          K.box(0.627,0.038,0.05,wood,fx,base+0.16,d/2+0.092,fit);
          K.box(0.227,0.756,0.075,wood,fx+0.421,base,d/2+0.068,fit);
        }
      };
      const houses=[[-52,-44,6,5,6,0xd8b884],[-46,-48,5,6,7,0xc9a070],[-58,-38,7,5,5,0xe0c494],[-40,-44,5,5,8,0xd0a878],
        [-56,-50,6,6,6,0xc49a6a],[-44,-38,4,6,5,0xdcbc8c],[-62,-45,5,5,7,0xd0ac7c],[-50,-54,6,4,6,0xc8a070],
        [48,-12,10,7,6,0xdcbc8c],[54,-6,6,6,9,0xd0aa78],[-60,20,9,6,6,0xe0c494],[60,30,8,6,5,0xd8b884]];
      houses.forEach(([x,z,w,d,h,c],k)=>house(x,z,w,d,h,c,k<8?k*0.3:(k%4-1)*0.29));
      for(const [x,z,w,h,cap] of [[-48,-44,4,20,false],[-36,-50,3.1,16.3,true]]){
        const g=K.group(x,groundAt(x,z)-0.58,z,0,village);
        const fit={parent:g,cast:false,recv:false};
        K.box(w,h,w,honeyS,0,h/2,0,fit);
        for(const [y,d] of [[h*0.29,0.08],[h*0.68,0.1],[h-0.28,0.22]])
          K.box(w+d,0.18,w+d,mortar,0,y,0,fit);
        const slit=new T.Shape();
        slit.moveTo(-0.3,0);slit.lineTo(0.3,0);slit.lineTo(0.3,0.84);slit.absarc(0,0.84,0.3,0,Math.PI,false);slit.closePath();
        for(const a of [0,Math.PI/2,Math.PI,-Math.PI/2]){
          const face=K.group(Math.sin(a)*(w/2+0.012),h-2.4,Math.cos(a)*(w/2+0.012),a,g);
          K.add(new T.ShapeGeometry(slit,8),dark,0,0,0,{parent:face,cast:false,recv:false});
          K.box(0.819,0.124,0.247,mortar,0,-0.058,0.022,{parent:face,cast:false,recv:false});
        }
        if(cap){
          K.cone(w*0.77,2.25,tile,0,h+1.07,0,{...fit,ry:Math.PI/4},4);
        }else{
          const stones=[];
          for(const side of [-1,1])for(let i=-2;i<=2;i++){
            stones.push([i*w/5,h+0.39,side*w*0.46],[side*w*0.46,h+0.39,i*w/5]);
          }
          K.inst(new T.BoxGeometry(0.54,0.77,0.54),mortar,stones,fit).receiveShadow=false;
        }
      }
      // Cada aglomerado distante usa um lote de peças opacas, com cor individual.
      const buildings=village.children.slice();
      for(const select of [g=>g.position.z<-25,g=>g.position.z>=-25&&g.position.x<0,
        g=>g.position.z>=-25&&g.position.x>=0])
        combineScenery(buildings.filter(select),village,mesh=>!mesh.isInstancedMesh&&mesh.material.isMeshLambertMaterial);
    }
    // o sol baixo e o calor do horizonte
    K.halo(-150, 26, -10, 26, 0xffb050, 1.1); K.halo(-150, 26, -10, 7, 0xfff0c0, 2.0);

    // ------------------------------------------------------------ torre de vigia medieval (sniper) no morro em frente
    {
      const x=7,z=49.6,base=groundAt(x,z),tower=K.group(x,0,z);
      tower.name='Torre de vigia do Chianti';
      const fit={parent:tower,cast:false,recv:false};
      const tw=K.texMat(stoneTex([2,6],'#c4a070','#8a7454'),{relief:0.24,roughness:0.95});
      const dress=new T.MeshLambertMaterial({color:0xa99174});
      const dark=new T.MeshLambertMaterial({color:0x211b17});
      K.add(MIRA_BEVELED_PANEL(T,4.36,17.3-base,4.2,0.061),tw,0,(base+17.3)/2-0.34,0,fit);
      for(const [width,height,depth,y] of [[4.68,0.25,4.46,base+0.34],[4.53,0.16,4.37,12.28],
        [4.6,0.18,4.41,16.08],[4.85,0.34,4.64,17.07],[4.91,0.13,4.69,17.31]]){
        K.add(MIRA_BEVELED_PANEL(T,width,height,depth,0.047),dress,0,y,0,fit);
      }
      const corbels=[];
      for(const side of [-1,1])for(let k=-4;k<=4;k++){
        const edge=k*0.482;
        corbels.push([edge,16.73,2.13*side,0,1,0,0],[2.15*side,16.73,edge,Math.PI/2,1,0,0]);
      }
      const support=K.inst(MIRA_BEVELED_PANEL(T,0.196,0.56,0.475,0.071),dress,corbels,fit);
      support.receiveShadow=false;
      for(const side of [-1,1]){
        K.box(4.63,0.42,0.41,tw,0,17.57,side*2.12,fit);
        K.box(0.41,0.42,4.63,tw,side*2.12,17.57,0,fit);
      }
      const merlons=[],caps=[];
      for(const side of [-1,1])for(let k=-2;k<=2;k++){
        const at=k*0.944;
        merlons.push([at,18.06,side*2.12],[side*2.12,18.06,at,Math.PI/2]);
        caps.push([at,18.41,side*2.12],[side*2.12,18.41,at,Math.PI/2]);
      }
      K.inst(MIRA_BEVELED_PANEL(T,0.57,0.68,0.47,0.039),tw,merlons,fit).receiveShadow=false;
      K.inst(MIRA_BEVELED_PANEL(T,0.61,0.085,0.49,0.027),dress,caps,fit).receiveShadow=false;
      const lookout=K.group(0,0,-2.121,0,tower);
      const portal={parent:lookout,cast:false,recv:false};
      const opening=new T.Shape();
      opening.moveTo(-0.6,16.42);opening.lineTo(0.6,16.42);opening.lineTo(0.6,17.71);
      opening.absellipse(0,17.71,0.6,0.48,0,Math.PI,false);
      opening.closePath();
      K.add(new T.ShapeGeometry(opening,12).rotateY(Math.PI),dark,0,0,-0.011,portal);
      K.add(sculptedArch(0.6,0.48,0.134,0.128,11,0xb69b76).rotateY(Math.PI),
        new T.MeshLambertMaterial({vertexColors:true}),0,17.71,0.015,portal);
      for(const side of [-1,1])K.box(0.146,1.307,0.17,dress,side*0.665,17.075,-0.042,portal);
      for(const [dx,y] of [[0,base+3.12],[-0.91,base+5.38],[0.86,base+7.19]]){
        K.box(0.263,0.67,0.043,dark,dx,y-0.14,-0.018,portal);
        K.box(0.33,0.107,0.17,dress,dx,y-0.49,-0.05,portal);
        for(const side of [-1,1])K.box(0.068,0.68,0.097,dress,dx+side*0.161,y-0.14,-0.032,portal);
      }
      // Mísulas e laje abaixo da linha de visão do posto.
      K.add(MIRA_BEVELED_PANEL(T,5.42,0.22,1.53,0.059),dress,0,16.49,-2.716,fit);
      const bracket=new T.Shape();
      bracket.moveTo(-0.47,0.13);bracket.lineTo(0.49,0.13);bracket.lineTo(0.49,-0.77);
      bracket.quadraticCurveTo(0.16,-0.4,-0.01,-0.28);bracket.lineTo(-0.47,-0.19);bracket.closePath();
      const brace=new T.ExtrudeGeometry(bracket,{depth:0.23,bevelEnabled:false,curveSegments:5})
        .rotateY(Math.PI/2).translate(-0.115,0,0);
      for(const nx of [-2.12,-1.41,-0.7,0,0.7,1.41,2.12])
        K.add(brace,dress,nx,16.31,-2.52,fit);
      const mast=K.group(1.57,18.29,1.57,0,tower);
      K.cyl(0.036,0.052,3.38,K.iron,0,1.55,0,{parent:mast,cast:false},8);
      K.lathe([[0,3.2],[0.082,3.2],[0.089,3.278],[0.044,3.34],[0,3.36]],
        K.brass,0,0,0,{parent:mast,cast:false},10);
      const flagTex=K.canvasTex(160,96,(c,w,h)=>{
        c.fillStyle='#e9deca';c.fillRect(0,0,w,h);c.fillStyle='#9e2734';c.fillRect(0,0,w,h/2);
        c.strokeStyle='rgba(239,220,194,.57)';c.lineWidth=2;c.strokeRect(4,3,w-8,h-6);
        c.fillStyle='rgba(64,31,31,.32)';c.fillRect(0,0,7,h);
      });
      const flagGeo=new T.PlaneGeometry(1.72,0.85,16,7).translate(0.86,0,0);
      const flag=K.add(flagGeo,K.texMat(flagTex,{side:T.DoubleSide,roughness:0.88}),0.053,2.72,0,
        {parent:mast,cast:false,recv:false});
      flag.name='Bandeira de tecido da torre';
      const p=flagGeo.attributes.position,rest=p.array.slice();
      let lastFrame=-Infinity;
      K.tick((dt,t)=>{
        if(Math.abs(t-lastFrame)<0.034)return;
        lastFrame=t;
        for(let i=0;i<p.count;i++){
          const u=rest[3*i]/1.72,y=rest[3*i+1];
          p.setXYZ(i,rest[3*i],y-u*u*(0.075+0.025*Math.sin(t*3.2+u*7)),
            u*(Math.sin(t*4.4+u*8+y*2.4)*0.17+0.039*Math.cos(u*16-t*6.3)));
        }
        p.needsUpdate=true;flagGeo.computeVertexNormals();
      });
      K.halo(x,17.5,46.95,0.3,0xff4134,1.0);
    }

    // ------------------------------------------------------------ a villa: fachada de pedra cor de mel, persianas verdes, telhado de telha
    const zF = -10.6;
    const villa=K.group(0,0,0);
    villa.name='Villa do casamento';
    const facade={parent:villa,cast:false,recv:false};
    K.box(34,9.4,8.4,honey,0,4.7,-14.8,facade);
    K.box(34.2,0.9,0.19,honeyD,0,0.45,zF+0.046,facade);
    const eaves=K.group(0,0,0,0,villa);
    for(const [y,h,w,d] of [[0.911,0.062,34.28,0.209],[3.64,0.128,34.24,0.263],[3.755,0.083,34.46,0.346],
      [3.814,0.046,34.28,0.241],[8.99,0.118,34.19,0.32],[9.12,0.105,34.43,0.44],[9.245,0.14,34.72,0.59]]){
      K.box(w,h,d,travert,0,y,zF+0.11,{parent:eaves,cast:false,recv:false});
    }
    const cornersA=[],cornersB=[];
    for(const side of [-1,1])for(let k=0;k<21;k++){
      const x=side*16.78,y=0.375+k*0.422;
      (k%2?cornersA:cornersB).push([x,y,zF-0.004]);
    }
    K.inst(MIRA_BEVELED_PANEL(T,0.59,0.398,0.139,0.028),travertD,cornersA,facade).receiveShadow=false;
    K.inst(MIRA_BEVELED_PANEL(T,0.76,0.398,0.139,0.026),travert,cornersB,facade).receiveShadow=false;
    const brackets=Array.from({length:54},(_,i)=>[-16.68+i*(33.36/53),9.105,zF+0.31,0,1,0,0]);
    K.inst(MIRA_BEVELED_PANEL(T,0.202,0.266,0.284,0.045),travertD,brackets,facade).receiveShadow=false;
    // telhado
    { const tileTex = K.canvasTex(256, 256, (g, w, h) => { g.fillStyle = '#7a3a22'; g.fillRect(0, 0, w, h); for (let j = 0; j < 8; j++) for (let i = 0; i < 16; i++) { const x = i * 16 + (j % 2) * 8, y = j * 32, c = sh('#b8603a', -22 + R() * 30); const gr = g.createLinearGradient(x, 0, x + 16, 0); gr.addColorStop(0, 'rgba(60,20,10,.9)'); gr.addColorStop(0.5, c); gr.addColorStop(1, 'rgba(60,20,10,.9)'); g.fillStyle = gr; g.fillRect(x, y, 16, 30); g.fillStyle = 'rgba(30,10,5,.5)'; g.fillRect(x, y + 28, 16, 4); } K.grain(g, w, h, 12); }, [22, 4]);
      const roof=K.group(0,0,0,0,villa);
      roof.name='Telhado de terracota da villa';
      const mounting={parent:roof,cast:false,recv:false},roofM=K.texMat(tileTex,{relief:0.25,roughness:0.89});
      const angle=Math.atan(3.04/4.6),length=Math.hypot(4.6,3.04);
      const surface=new T.PlaneGeometry(35.06,length,252,3).rotateX(-Math.PI/2);
      const points=surface.attributes.position,uv=surface.attributes.uv;
      for(let i=0;i<points.count;i++){
        const u=uv.getX(i),v=uv.getY(i);
        const corrugation=0.049*Math.max(0,Math.cos(u*63*Math.PI*2))**1.42;
        points.setY(i,0.105+corrugation+0.006*Math.sin(Math.PI*v*3));
      }
      surface.computeVertexNormals();
      for(const side of [-1,1]){
        const z=-14.8+side*2.30;
        K.box(35.10,0.139,length,terra,0,10.82,z,{...mounting,rx:side*angle});
        K.add(surface,roofM,0,10.82,z,{...mounting,rx:side*angle});
        K.box(35.12,0.129,0.16,chestnut,0,9.261,-14.8+side*4.621,mounting);
      }
      const ridge=[];for(let i=0;i<64;i++)ridge.push([-17.31+i*0.549,12.388,-14.8]);
      K.inst(new T.CylinderGeometry(0.139,0.166,0.561,11,1,false,0,Math.PI).rotateZ(Math.PI/2),
        terra,ridge,mounting).receiveShadow=false;
      for(const side of [-1,1]){
        const shape=new T.Shape();shape.moveTo(-4.37,0);shape.lineTo(4.37,0);shape.lineTo(0,2.96);shape.closePath();
        const gable=new T.ExtrudeGeometry(shape,{depth:0.25,bevelEnabled:false}).rotateY(Math.PI/2);
        K.add(gable,honeyS,side*16.84-0.13,9.28,-14.8,mounting);
      }
      for(const [x,z] of [[-6.5,-13.6],[7.5,-16.2]]){
        K.box(0.778,1.92,0.811,honeyS,x,11.96,z,mounting);
        K.add(MIRA_BEVELED_PANEL(T,0.973,0.17,0.997,0.039),travertD,x,12.87,z,mounting);
        const soot=K.mat(0x292119,{roughness:0.97});
        for(const side of [-1,1]){
          K.box(0.123,0.31,0.76,honeyS,x+side*0.35,13.085,z,mounting);
          K.box(0.61,0.083,0.94,terra,x+side*0.259,13.29,z,{...mounting,rz:side*0.355});
        }
        K.box(0.55,0.055,0.628,soot,x,13.012,z,mounting);
      }
      // fumaça da chaminé
      const smoke = []; for (let k = 0; k < 7; k++) smoke.push(K.halo(-6.5, 13.4, -13.6, 0.5, 0xcfc4b8, 0.35));
      K.tick((dt, t) => smoke.forEach((s, k) => { const u = ((t * 0.12 + k / 7) % 1); s.position.set(-6.5 + u * 2.4 + Math.sin(t + k) * 0.2, 13.4 + u * 5, -13.6 + u * 0.8); s.scale.setScalar(0.6 + u * 2.4); s.material.opacity = (1 - u) * 0.6; }));
    }
    // pombal (torre da villa) atrás da adega
    {
      const pombal=K.group(-11.6,0,-14.2,0,villa);
      pombal.name='Pombal da villa';
      const att={parent:pombal,cast:false,recv:false};
      K.box(3.6,14.61,3.6,honey,0,7.3,0,att);
      for(const [width,height,y] of [[3.72,0.12,11.89],[3.87,0.15,12.05],[3.92,0.12,12.2],[4.03,0.2,14.59]])
        K.box(width,height,width,travertD,0,y,0,att);
      for(const x of [-0.93,0,0.93]){
        const opening=new T.Shape();
        opening.moveTo(-0.228,0);opening.lineTo(0.228,0);opening.lineTo(0.228,0.617);
        opening.absellipse(0,0.617,0.228,0.205,0,Math.PI,false);
        opening.closePath();
        K.add(new T.ShapeGeometry(opening,8),K.mat(0x29201d,{roughness:0.99}),x,12.65,1.811,att);
        K.add(sculptedArch(0.228,0.205,0.096,0.088,7,0xb49a77),K.vcol({roughness:0.91}),
          x,13.267,1.785,att);
        K.add(MIRA_BEVELED_PANEL(T,0.66,0.103,0.36,0.035),travert,x,12.63,1.905,att);
      }
      const roofTile=new T.ConeGeometry(3.064,2.166,4);
      K.add(roofTile,K.mat(0xb06545,{roughness:0.9}),0,15.69,0,{...att,ry:Math.PI/4});
      const roofTrim=[];
      for(let i=0;i<7;i++){
        const y=14.68+i*0.26,half=2.17*(1-i*0.125);
        for(const side of [-1,1]){
          roofTrim.push([0,y,side*half,0,[half*2,0.046,0.049]]);
          roofTrim.push([side*half,y,0,Math.PI/2,[half*2,0.046,0.049]]);
        }
      }
      K.inst(new T.BoxGeometry(1,1,1),K.mat(0x8e5138,{roughness:0.9}),roofTrim,att).receiveShadow=false;
      K.lathe([[0,0],[0.13,0],[0.085,0.1],[0.032,0.25],[0.028,0.71],[0.063,0.77],[0.038,0.82],[0,0.83]],
        K.brass,0,16.71,0,att,10);
      const perched=K.juntar([
        [new T.SphereGeometry(0.073,9,6).scale(1.62,0.97,0.93),0x818893],
        [new T.SphereGeometry(0.045,8,6).translate(0.069,0.058,0),0x737988],
        [new T.ConeGeometry(0.011,0.035,5).rotateZ(-Math.PI/2).translate(0.116,0.052,0),0xb7a392],
        [new T.SphereGeometry(0.04,7,5).scale(1.67,0.39,0.63).translate(-0.104,0.013,0),0x545967],
      ]);
      const birds=Array.from({length:4},(_,i)=>[-1.195+i*0.75,12.32,1.98,R()*3,1]);
      K.inst(perched,K.vcol({roughness:0.87}),birds,att).receiveShadow=false;
    }
    // janelas com persianas abertas
    const shutterModel=(w,h)=>{
      const slats=[],boardCount=Math.ceil(h/0.134),spacing=(h-0.128)/boardCount;
      for(let i=0;i<boardCount;i++){
        const piece=new T.PlaneGeometry(w-0.096,spacing*1.04)
          .rotateX(0.69).translate(0,-h/2+0.064+(i+0.5)*spacing,0.022);
        slats.push([piece,[0x48664a,0x526b4d,0x37563b][i%3]]);
      }
      for(const sign of [-1,1]){
        slats.push([new T.BoxGeometry(0.044,h,0.059).translate(sign*(w/2-0.027),0,0.008),0x374c36]);
        slats.push([new T.BoxGeometry(w,0.06,0.063).translate(0,sign*(h/2-0.035),0.009),0x40583d]);
      }
      return K.juntar(slats);
    };
    const shutters=new Map();
    const shutterFrame=K.vcol({roughness:0.78,side:T.DoubleSide});
    const windowBands=[[],[],[],[],[],[]];
    const windowAt=(x,y,w,h,lit,open=1)=>{
      const win=K.group(x,y,zF,0,villa),attach={parent:win,cast:false,recv:false};
      if(x===6&&y===5.6)win.name='Janela com persianas da villa';
      const darkWood=K.mat(0x3d2d23,{roughness:0.82});
      K.box(w+0.046,h+0.041,0.082,darkWood,0,0,0.041,attach);
      const glass=lit?winLit:winDark;
      const dw=(w-0.10)/2,low=h*0.61,high=h*0.29;
      for(const sign of [-1,1]){
        K.box(dw,low,0.035,glass,sign*(dw/2+0.015),-h*0.127,0.09,attach);
        K.box(dw,high,0.035,glass,sign*(dw/2+0.015),h*0.334,0.09,attach);
      }
      K.add(MIRA_BEVELED_PANEL(T,w+0.32,0.122,0.383,0.028),travert,0,-h/2-0.052,0.124,attach);
      K.add(MIRA_BEVELED_PANEL(T,w+0.29,0.132,0.175,0.024),travert,0,h/2+0.082,0.078,attach);
      K.box(0.043,h-0.037,0.066,chestnut,0,0,0.115,attach);
      K.box(w,0.054,0.066,chestnut,0,h*0.17,0.113,attach);
      const leaf=w/2+0.012,key=leaf+':'+h;
      if(!shutters.has(key))shutters.set(key,shutterModel(leaf,h+0.019));
      for(const sign of [-1,1]){
        K.box(0.113,h,0.137,travertD,sign*(w/2+0.063),0,0.058,attach);
        const hinge=K.group(sign*(w/2+0.025),0,0.158,sign*(0.13+open*2.86),win);
        K.box(leaf,h+0.029,0.032,shutterM,-sign*leaf/2,0,-0.019,{parent:hinge,cast:false,recv:false});
        K.add(shutters.get(key),shutterFrame,-sign*leaf/2,0,0.009,{parent:hinge,cast:false,recv:false});
        for(const dy of [-h*0.32,h*0.32]){
          K.cyl(0.013,0.013,0.094,K.iron,0,dy,0.025,{parent:hinge,cast:false},6);
          K.box(0.08,0.017,0.011,K.iron,-sign*0.031,dy,0.05,{parent:hinge,cast:false});
        }
      }
      if(!win.name)windowBands[(x<0?0:3)+(y<3?0:y<7?1:2)].push(win);
    };
    const geran=[],geranL=[];
    [-15,-12,-9,-6,-3,3,6,9,12,15].forEach((x,k)=>{
      if(x>-8)windowAt(x,1.95,1.0,1.8,k%3!==1);
      windowAt(x,5.6,1.0,1.75,(k*7)%3!==0,k===2?0.4:1);
      windowAt(x,8.05,0.6,0.6,k%4===0,0);
      const pot=K.group(x,4.62,zF+0.22,0,villa);
      K.add(MIRA_BEVELED_PANEL(T,1.085,0.202,0.26,0.032),terra,0,0,0,{parent:pot,cast:false});
      K.box(1.03,0.025,0.222,M.soil,0,0.098,0,{parent:pot,cast:false});
      for(const sign of [-1,1]){
        K.box(0.037,0.21,0.233,K.iron,sign*0.39,-0.048,0,{parent:pot,cast:false});
        K.box(0.052,0.21,0.045,K.iron,sign*0.39,-0.15,-0.113,{parent:pot,cast:false});
      }
      for(let i=0;i<7;i++){
        geran.push([x-0.45+i*0.15,4.816+R()*0.055,zF+0.2+(R()-0.5)*0.12,0,0.8+R()*0.5,-0.47,i*0.67]);
        geranL.push([x-0.45+i*0.15,4.745,zF+0.24,R()*6,1,-0.27,i*0.74]);
      }
    });
    K.inst(rosette(0.079),K.mat(0xd53043,{roughness:0.84,side:T.DoubleSide}),geran,facade);
    K.inst(foldedLeaf(0.089,0.043),K.mat(0x597344,{roughness:0.88,side:T.DoubleSide}),geranL,facade);
    for(const band of windowBands) combineScenery(band,villa,mesh=>
      [travert,travertD,chestnut,K.iron].includes(mesh.material));
    // portal de entrada com guirlanda de casamento e sacada
    {
      const portal=K.group(0,0,zF,0,villa);
      portal.name='Portal de casamento da villa';
      const detail={parent:portal,cast:false};
      const arch=K.vcol({roughness:0.84});
      K.add(sculptedArch(1.072,0.58,0.198,0.21,13,0xc5ac86),arch,0,2.65,0.089,detail);
      K.add(sculptedArch(1.28,0.749,0.046,0.044,13,0xd9c5a5),arch,0,2.65,0.294,detail);
      for(const side of [-1,1]){
        K.add(MIRA_BEVELED_PANEL(T,0.256,2.57,0.306,0.037),travertD,side*1.16,1.38,0.163,detail);
        K.box(0.337,0.17,0.387,travert,side*1.16,0.19,0.173,detail);
        K.box(0.31,0.092,0.352,travert,side*1.16,2.614,0.174,detail);
        const shape=new T.Shape();
        shape.moveTo(0.016,0);shape.lineTo(1.065,0);shape.lineTo(1.065,2.493);
        shape.quadraticCurveTo(1.066,3.0,0.016,3.087);shape.closePath();
        const door=new T.ExtrudeGeometry(shape,{depth:0.074,bevelEnabled:true,
          bevelSize:0.012,bevelThickness:0.012,bevelSegments:1,curveSegments:9});
        if(side<0) door.rotateY(Math.PI).translate(0,0,0.075);
        K.add(door,oakDark,0,0.18,0.129,detail);
        const panels=[];
        for(const y of [0.66,1.49,2.26]){
          panels.push([side*0.548,y,0.214]);
          for(const end of [-1,1]){
            K.box(0.64,0.022,0.037,chestnut,side*0.548,y+end*0.22,0.249,detail);
            K.box(0.021,0.44,0.035,chestnut,side*0.548+end*0.32,y,0.249,detail);
          }
        }
        K.inst(MIRA_BEVELED_PANEL(T,0.63,0.433,0.049,0.043),oakL,panels,detail);
        K.torus(0.069,0.01,K.brass,side*0.155,1.358,0.296,detail,6,16);
        K.box(0.065,0.156,0.027,K.iron,side*0.155,1.387,0.256,detail);
        const joints=[];
        for(let j=0;j<5;j++)for(const x of [0.26,0.81])joints.push([side*x,0.348+j*0.484,0.273]);
        K.inst(new T.SphereGeometry(0.014,6,4),K.iron,joints,detail);
      }
      for(const [width,height,z] of [[3.9,0.09,1.016],[3.64,0.166,0.754],[3.28,0.238,0.498]])
        K.add(MIRA_BEVELED_PANEL(T,width,height,0.58,0.045),travertD,0,height/2,z,detail);
      K.col(-1.6, -10, 1.6, -9.75);
      // guirlanda de oliveira e flores brancas no arco do portal
      const gl = [], gw = [];
      const stems=[];
      for(let k=0;k<=30;k++){
        const a=Math.PI*k/30,x=-Math.cos(a)*1.335,y=2.696+Math.sin(a)*0.754;
        gl.push([x,y,0.36,0,0.9+R()*0.4,R()*0.51,a-0.74]);
        stems.push(new T.Vector3(x,y,0.345));
        if(k%2)gw.push([x+(R()-0.5)*0.1,y+(R()-0.5)*0.1,0.427,0,0.9+R()*0.5,0.15,k*0.72]);
      }
      for(const side of [-1,1])for(let k=0;k<12;k++){
        gl.push([side*(1.34+(R()-0.5)*0.1),2.67-k*0.202,0.351,0.25,0.74+R()*0.3,0.16+R()*0.55,k*1.4]);
        if(k%3===0)gw.push([side*1.364,2.64-k*0.2,0.415,0,0.9,0.2,k*0.84]);
      }
      for(const side of [-1,1]){
        const vine=new T.CatmullRomCurve3(Array.from({length:9},(_,i)=>
          new T.Vector3(side*(1.335+Math.sin(i)*0.015),0.412+i*0.286,0.349)));
        K.add(new T.TubeGeometry(vine,16,0.016,5),chestnut,0,0,0,detail);
      }
      K.add(new T.TubeGeometry(new T.CatmullRomCurve3(stems),30,0.015,5),chestnut,0,0,0,detail);
      K.inst(foldedLeaf(0.128,0.047),K.mat(0x75905e,{roughness:0.87,side:T.DoubleSide}),gl,detail);
      K.inst(rosette(0.076),K.mat(0xf0dec6,{roughness:0.88,side:T.DoubleSide}),gw,detail);
      // sacada do primeiro andar
      const balcony=K.group(0,0,0,0,portal);
      balcony.name='Sacada com linho bordado';
      const balconyFit={parent:balcony,cast:false};
      K.add(MIRA_BEVELED_PANEL(T,3.47,0.201,1.13,0.045),travert,0,3.989,0.575,balconyFit);
      K.box(3.42,0.065,1.17,travertD,0,3.872,0.578,balconyFit);
      for(const x of [-1.21,0,1.21])K.add(MIRA_BEVELED_PANEL(T,0.29,0.314,0.544,0.057),travertD,x,3.757,0.225,balconyFit);
      const slats=[];
      for(let i=0;i<19;i++)slats.push([-1.54+i*3.08/18,4.502,1.057]);
      for(const side of [-1,1])for(const z of [0.25,0.52,0.79])slats.push([side*1.62,4.502,z]);
      K.inst(new T.CylinderGeometry(0.012,0.017,0.826,6),K.iron,slats,balconyFit);
      for(const y of [4.112,4.918]){
        K.box(3.325,0.044,0.064,K.iron,0,y,1.057,balconyFit);
        for(const side of [-1,1])K.box(0.064,0.044,1.024,K.iron,side*1.635,y,0.55,balconyFit);
      }
      K.box(1.13,2.16,0.081,chestnut,0,5.2,0.052,balconyFit);
      for(const side of [-1,1]){
        K.box(0.43,1.56,0.025,winLit,side*0.239,5.362,0.102,balconyFit);
        K.box(0.424,0.327,0.041,oakDark,side*0.239,4.346,0.12,balconyFit);
      }
      // lençol de linho pendurado com as iniciais
      const ban = K.canvasTex(256, 320, (g, w, h) => { g.fillStyle = '#f6f1e6'; g.fillRect(0, 0, w, h); g.strokeStyle = '#c9a44a'; g.lineWidth = 6; g.strokeRect(14, 14, w - 28, h - 28); g.fillStyle = '#6a8450'; g.font = 'italic 700 110px Georgia, serif'; g.textAlign = 'center'; g.fillText('G', 80, 170); g.fillText('M', 180, 220); g.font = '700 60px Georgia'; g.fillStyle = '#c9a44a'; g.fillText('&', 128, 190); g.font = '28px Georgia'; g.fillStyle = '#6a8450'; g.fillText('X · X · MMXXVI', 128, 290); });
      const linenGeo=new T.PlaneGeometry(1.38,1.60,22,15);
      const linenBanner=K.add(linenGeo,K.texMat(ban,{side:T.DoubleSide,roughness:0.93,relief:0.10}),
        0,4.11,1.089,balconyFit);
      linenBanner.name='Bandeira de linho dos noivos';
      for(const x of [-0.53,0.53]){
        K.torus(0.043,0.006,K.mat(0xae946c,{roughness:0.93}),x,4.916,1.058,
          {...balconyFit,ry:Math.PI/2},5,14);
      }
      const cloth=linenGeo.attributes.position,initial=cloth.array.slice();
      let lastFrame=-Infinity;
      K.tick((dt,t)=>{
        if(Math.abs(t-lastFrame)<0.034)return;
        lastFrame=t;
        for(let i=0;i<cloth.count;i++){
          const x=initial[i*3],y=initial[i*3+1],u=(0.8-y)/1.6;
          cloth.setXYZ(i,x*(1-0.062*u),y+Math.cos(x*22)*0.026*u*u,
            0.208*T.MathUtils.smoothstep(u,0.045,0.47)+
            (Math.sin(x*17+t*2.2+u*5)*0.045+Math.sin(u*4-t)*0.049)*u);
        }
        cloth.needsUpdate=true;linenGeo.computeVertexNormals();
      });
    }
    // lanternas de ferro na fachada
    {
      const glass=K.mat(0xe9bc83,{roughness:0.24,metalness:0.06,transparent:true,opacity:0.19,
        side:T.DoubleSide,depthWrite:false});
      const hardware=K.juntar([
        [new T.BoxGeometry(0.142,0.275,0.062).translate(0,0.115,-0.39),0x503a2b],
        [new T.BoxGeometry(0.044,0.046,0.46).translate(0,0.205,-0.205),0x33291f],
        [new T.BoxGeometry(0.222,0.035,0.224).translate(0,-0.158,0),0x47382b],
        [new T.ConeGeometry(0.174,0.135,4).rotateY(Math.PI/4).translate(0,0.206,0),0x4a3829],
        ...[-1,1].flatMap(a=>[-1,1].map(b=>[new T.BoxGeometry(0.023,0.342,0.024)
          .translate(a*0.109,0.013,b*0.109),0x422e24])),
      ]);
      const iron=K.vcol({roughness:0.66,metalness:0.39});
      for(const [i,x] of [-4.5,4.5,10.5,13.5].entries()){
        const lamp=K.group(x,2.895,zF+0.427,0,villa);
        if(i===1)lamp.name='Lanterna mural da villa';
        K.add(hardware,iron,0,0,0,{parent:lamp,cast:false});
        K.add(new T.BoxGeometry(0.207,0.302,0.207),glass,0,0.01,0,{parent:lamp,cast:false});
        K.cyl(0.029,0.036,0.044,K.brass,0,-0.119,0,{parent:lamp,cast:false},8);
        K.flame(0,-0.087,0,0.046,0xffb552,lamp);
        K.halo(0,0.004,0.035,0.363,0xffbc63,0.38,lamp);
      }
    }
    // buganvília subindo pela fachada à direita
    {
      const bougainvillea=K.group(0,0,zF);
      bougainvillea.name='Buganvília da villa';
      const pts=[
        [[14.15,0.12,0.24],[13.94,1.12,0.22],[14.07,1.95,0.19],[13.53,2.81,0.24],[14.16,3.74,0.20],[13.75,4.85,0.23]],
        [[14.02,1.2,0.23],[13.04,1.43,0.36],[12.22,1.13,0.25],[11.57,1.64,0.31],[10.83,1.43,0.36]],
        [[13.66,2.54,0.23],[12.38,2.54,0.33],[11.60,2.23,0.35],[10.62,2.5,0.28],[9.46,2.94,0.23]],
        [[14.02,3.62,0.22],[12.96,3.76,0.26],[12.05,4.13,0.23],[10.84,3.88,0.25],[9.75,4.34,0.22]],
        [[12.30,1.17,0.26],[11.73,0.87,0.4],[10.63,0.95,0.36],[9.38,0.89,0.33],[8.5,0.59,0.27]],
        [[10.63,2.5,0.28],[9.57,2.1,0.41],[8.7,1.86,0.36],[7.98,1.43,0.33],[7.35,1.10,0.28]],
      ];
      const branches=pts.map(points=>new T.CatmullRomCurve3(points.map(p=>new T.Vector3(...p))));
      K.merge(branches.map((branch,i)=>[new T.TubeGeometry(branch,18,i?0.016:0.031,6),0x76523a]),
        K.vcol({roughness:0.92}),{parent:bougainvillea,cast:false});
      const greens=[[],[]], blossoms=[[],[]], stems=[];
      for(let k=0;k<260;k++){
        const branch=branches[Math.floor(R()*branches.length)],u=R(),floral=R()<0.55,r=R(),a=R()*Math.PI*2,s=0.68+R()*0.68;
        const start=branch.getPoint(u);
        const tip=start.clone().add(new T.Vector3(Math.cos(a)*(0.07+r*0.185),Math.sin(a)*(0.08+r*0.24),0.08+r*0.13));
        const bend=start.clone().lerp(tip,0.55);
        bend.z-=0.024;
        stems.push([new T.TubeGeometry(new T.QuadraticBezierCurve3(start,bend,tip),3,0.0045,3),0x5c6238]);
        greens[k%2].push([tip.x,tip.y,tip.z,a*0.21,s,Math.cos(a)*0.41,a]);
        if(floral) blossoms[k%2].push([tip.x+0.063*Math.cos(a),tip.y+0.043*Math.sin(a),tip.z+0.038,
          a*0.14,s*0.89,Math.sin(a)*0.21,a]);
      }
      K.merge(stems,K.vcol({roughness:0.93}),{parent:bougainvillea,cast:false});
      const leaf=foldedLeaf(0.154,0.068),flower=rosette(0.091);
      for(let i=0;i<2;i++){
        K.inst(leaf,K.mat(i?0x436635:0x658347,{side:T.DoubleSide,roughness:0.86}),
          greens[i],{parent:bougainvillea,cast:false});
        K.inst(flower,K.mat(i?0xc02b75:0xd7508f,{side:T.DoubleSide,roughness:0.83}),
          blossoms[i],{parent:bougainvillea,cast:false});
      }
    }

    const turned=(profile,segments=12)=>new T.LatheGeometry(profile.map(p=>new T.Vector2(...p)),segments);
    const cellarBottle=turned([[0,0],[0.036,0],[0.043,0.017],[0.043,0.204],[0.026,0.235],
      [0.016,0.26],[0.018,0.319],[0,0.319]],9);
    const wineGlass=turned([[0,0],[0.036,0.001],[0.038,0.007],[0.007,0.014],[0.007,0.075],
      [0.034,0.108],[0.045,0.165],[0.039,0.206],[0.034,0.206],[0.04,0.163],[0.029,0.11],[0,0.093]],10);
    const liquor=new T.CylinderGeometry(0.039,0.027,0.03,10).translate(0,0.135,0);
    const labelGeo=new T.PlaneGeometry(0.067,0.077);
    const reserveLabel=K.texMat(K.signTex('Chianti',{bg:'#e6c99a',color:'#572b20',size:38,w:128,h:128}),{roughness:0.89});
    const tastingGlass=K.mat(0xe5e8e3,{roughness:0.16,transparent:true,opacity:0.3,depthWrite:false});
    const salver=turned([[0,0],[0.138,0],[0.156,0.022],[0.146,0.032],[0.124,0.02],[0,0.018]],14);
    const rackOak=K.mat(0x62432d,{roughness:0.84});
    const etchedWood=K.texMat(K.canvasTex(128,128,(ctx,w,h)=>{
      ctx.fillStyle='#4d3423';ctx.fillRect(0,0,w,h);
      for(let i=0;i<16;i++){
        const x=i*8;
        ctx.fillStyle=sh('#98663e',(hs(i,56)-0.52)*58);
        ctx.fillRect(x+1,0,7,h);
        ctx.strokeStyle='rgba(65,37,21,.41)';ctx.beginPath();ctx.moveTo(x+3,0);
        ctx.bezierCurveTo(x+6,h*0.29,x+1,h*0.61,x+5,h);ctx.stroke();
      }
    }),{roughness:0.8,relief:0.21});
    const crateGeo=(()=>{
      const wood=[];
      for(const [color,y] of [[0xa78257,0.049],[0xb18b60,0.148],[0x99724b,0.247]]){
        for(const d of [-1,1]){
          wood.push([new T.BoxGeometry(0.466,0.091,0.025).translate(0,y,d*0.164),color]);
          wood.push([new T.BoxGeometry(0.024,0.091,0.358).translate(d*0.23,y,0),color]);
        }
      }
      wood.push([new T.BoxGeometry(0.467,0.035,0.35).translate(0,0.017,0),0x88633e]);
      for(const x of [-0.214,0.214])for(const z of [-0.149,0.149])
        wood.push([new T.BoxGeometry(0.036,0.312,0.036).translate(x,0.156,z),0x765639]);
      return K.juntar(wood);
    })();
    const crateMaterial=K.vcol({roughness:0.83});
    // ------------------------------------------------------------ adega (cantina) com arcos, barris e o tonel
    { // parede em arcos
      const cellar=K.group(0,0,0);
      cellar.name='Arcadas da adega';
      const masonry={parent:cellar,cast:false};
      const shp = new T.Shape(); shp.moveTo(-3.6, 0); shp.lineTo(3.6, 0); shp.lineTo(3.6, 3.3); shp.lineTo(-3.6, 3.3); shp.lineTo(-3.6, 0);
      for (const cx of [-1.7, 1.7]) { const hp = new T.Path(), hw = 1.45; hp.moveTo(cx - hw, 0); hp.lineTo(cx + hw, 0); hp.lineTo(cx + hw, 2.1); hp.quadraticCurveTo(cx + hw, 2.85, cx, 2.95); hp.quadraticCurveTo(cx - hw, 2.85, cx - hw, 2.1); hp.lineTo(cx - hw, 0); shp.holes.push(hp); }
      const ag = new T.ExtrudeGeometry(shp, { depth: 0.45, bevelEnabled: false }); ag.translate(-11.0, 0, -6.95);
      const masonryTex=stoneTex([0.45,0.45],'#d0a46a','#a08860');
      const arcM=K.texMat(masonryTex,{relief:0.26,roughness:0.92});
      K.add(ag,arcM,0,0,0,masonry);
      K.col(-14.7, -6.95, -14.15, -6.5); K.col(-11.25, -6.95, -10.75, -6.5); K.col(-7.85, -6.95, -7.2, -6.5);
      const lancet=sculptedArch(1.447,0.842,0.147,0.161,13,0xc9ae8c);
      const voussoir=K.vcol({roughness:0.91});
      for(const cx of [-12.7,-9.3]){
        K.add(lancet,voussoir,cx,2.102,-6.518,masonry);
        for(const side of [-1,1])for(let i=0;i<6;i++){
          K.add(MIRA_BEVELED_PANEL(T,0.174,0.334,0.197,0.021),i%3===0?travert:travertD,
            cx+side*1.534,0.187+i*0.348,-6.418,masonry);
        }
        K.add(MIRA_BEVELED_PANEL(T,0.235,0.23,0.262,0.03),travert,cx,3.012,-6.396,masonry);
      }
      // As laterais têm núcleo contínuo e pedras com juntas nos dois lados.
      const sideStone=K.vcol({roughness:.9});
      for(const [x,w,h,z] of [[-7.4,.40,3.5,3.9],[-14.75,.40,3.4,4.2]]){
        const group=K.group(x,0,-8.60,0,cellar);
        group.name=x>-10?'Parede leste da adega em fiadas':'Parede oeste da adega em fiadas';
        K.add(MIRA_BEVELED_PANEL(T,w-.069,h,z,.014),honeyS,0,h/2,0,{parent:group})
          .name='Núcleo da parede da adega';
        const fills=[];
        for(const face of [-1,1])for(let row=0;row<8;row++){
          const dy=h/8,y=(row+.5)*dy,d=.48+(row%2)*.087,layout=[];
          for(let start=-z/2;start<z/2-.006;){
            const end=Math.min(z/2,start+(layout.length?d:d-(row%2)*.24));
            layout.push([(start+end)/2,end-start]);start=end;
          }
          for(const [j,[center,length]] of layout.entries()){
            const tone=new T.Color(0xc5a481).offsetHSL(0,-.018+(j%3)*.016,(hs(j,row+3)-.53)*.11);
            fills.push([MIRA_BEVELED_PANEL(T,.066,dy-.014,length-.013,.014)
              .translate(face*(w-.050)/2,y,center),tone]);
          }
        }
        K.merge(fills,sideStone,{parent:group,cast:false}).name='Oito fiadas de pedra com juntas';
      }
      K.col(-7.6,-10,-7.2,-6.5);
      // telhado inclinado e caibros
      const tileTex2 = K.canvasTex(128, 128, (g, w, h) => { for (let j = 0; j < 4; j++) for (let i = 0; i < 8; i++) { const x = i * 16 + (j % 2) * 8; const gr = g.createLinearGradient(x, 0, x + 16, 0); gr.addColorStop(0, '#5a2a18'); gr.addColorStop(0.5, sh('#b8603a', -20 + R() * 30)); gr.addColorStop(1, '#5a2a18'); g.fillStyle = gr; g.fillRect(x, j * 32, 16, 30); } }, [8, 2]);
      K.box(7.9,0.16,4.5,K.texMat(tileTex2,{relief:0.26,roughness:0.88}),-11,3.72,-8.55,{...masonry,rx:0.245});
      K.box(7.94,0.158,0.09,chestnut,-11,3.203,-6.372,masonry);
      const rafters=[];
      for(let k=0;k<15;k++)rafters.push([-14.65+k*0.522,3.57,-8.52,0,1,0.245]);
      K.inst(MIRA_BEVELED_PANEL(T,0.104,0.134,4.43,0.016),chestnut,rafters,masonry);
      // Prateleiras e barris pequenos
      const stock=K.group(-14.37,0,-8.51);
      stock.name='Garrafeira da adega';
      const shelf={parent:stock,cast:false};
      K.box(0.054,2.29,2.95,oakDark,-0.266,1.15,0,shelf);
      for(const z of [-1.459,-0.475,0.482,1.459])K.box(0.498,2.327,0.047,rackOak,-0.02,1.164,z,shelf);
      for(let i=0;i<=9;i++)K.box(0.492,0.042,2.966,oakL,-0.014,0.096+i*0.241,0,shelf);
      const vintage=[[],[],[]],caps=[];
      for(let i=0;i<9;i++)for(let j=0;j<14;j++){
        if((i*11+j*7)%29===0)continue;
        const y=0.163+i*0.241,z=-1.353+j*0.203,x=-0.08-hs(i*14+j,92)*0.036;
        vintage[(i+j)%3].push([x,y,z,0,1.03,0,-Math.PI/2]);
        caps.push([x+0.312,y,z,0,1,0,-Math.PI/2]);
      }
      for(const [i,ink] of [0x314432,0x4a4c27,0x3e3c28].entries())
        K.inst(cellarBottle,K.mat(ink,{roughness:0.34,metalness:0.08}),vintage[i],shelf).receiveShadow=false;
      K.inst(new T.CylinderGeometry(0.018,0.019,0.025,7),K.mat(0x7b2933),caps,shelf).receiveShadow=false;
      K.col(-14.7,-10,-14.1,-6.95);
      const barrels=K.group(0,0,0);
      barrels.name='Barris do fundo da adega';
      const stored={parent:barrels,cast:false};
      const stave=turned([[0,-0.352],[0.289,-0.352],[0.32,-0.309],[0.351,-0.167],[0.366,0],
        [0.351,0.167],[0.32,0.309],[0.289,0.352],[0,0.352]],18);
      const bands=K.juntar([[-0.272,0.339],[-0.127,0.368],[0.127,0.368],[0.272,0.339]].map(([z,r])=>[
        new T.TorusGeometry(r,0.017,4,16).translate(0,0,z),0x463b32,
      ]));
      const bList=[],front=[],tags=[];
      for(let i=0;i<4;i++){
        const low=-10.75+i*0.78;
        K.add(MIRA_BEVELED_PANEL(T,0.688,0.098,0.779,0.025),chestnut,low,0.051,-9.55,stored);
        for(let j=0;j<2;j++){
          if(j&&i===3)continue;
          const x=low+j*0.39,y=0.437+j*0.67,z=-9.55;
          bList.push([x,y,z,0,1,Math.PI/2]);
          front.push([x,y,z+0.355,0,1,Math.PI/2]);
          tags.push([x,y+0.145,z+0.37]);
        }
      }
      K.inst(stave,etchedWood,bList,stored);
      K.inst(new T.CylinderGeometry(0.282,0.28,0.025,16),chestnut,front,stored);
      K.inst(new T.BoxGeometry(0.13,0.067,0.012),K.brass,tags,stored);
      K.inst(bands,K.vcol({roughness:0.59,metalness:0.53}),bList.map(p=>p.slice(0,5)),stored);
      K.col(-11.2,-10,-7.6,-9.1);
      // o tonel grande deitado (missão)
      const tx = -12.7, tz = -8.95;
      const barrel=K.group(tx,0,tz);
      barrel.name='Tonel de carvalho 1924';
      const sideTexture=K.canvasTex(256,128,(c,w,h)=>{
        c.fillStyle='#46301c';c.fillRect(0,0,w,h);
        for(let i=0;i<24;i++){
          const x=i*w/24;
          c.fillStyle=sh('#8c633c',(hs(i,44)-0.5)*48);
          c.fillRect(x+1,0,w/24-1,h);
          for(let j=0;j<6;j++){
            const x0=x+2+hs(i+25,j)*(w/24-3);
            c.strokeStyle=j%2?'rgba(51,28,16,.24)':'rgba(226,166,103,.19)';
            c.beginPath();c.moveTo(x0,0);
            c.quadraticCurveTo(x0+(hs(i,j)-0.5)*3,h/2,x0,h);c.stroke();
          }
        }
      });
      const coopering=K.texMat(sideTexture,{relief:0.34,roughness:0.75});
      K.lathe([[0.0,-0.86],[0.774,-0.86],[0.805,-0.837],[0.867,-0.69],[0.936,-0.34],[0.956,0],
        [0.936,0.34],[0.867,0.69],[0.805,0.837],[0.774,0.86],[0,0.86]],
        coopering,0,1.05,0,{parent:barrel,rx:Math.PI/2},36);
      const staveTex = K.canvasTex(256, 256, (g, w, h) => { g.fillStyle = '#8a5a34'; g.fillRect(0, 0, w, h); g.strokeStyle = 'rgba(40,20,10,.5)'; g.lineWidth = 2; for (let k = 0; k < 12; k++) { g.beginPath(); g.moveTo(0, k * 22 + 6); g.lineTo(w, k * 22 + 6); g.stroke(); } g.strokeStyle = '#5a3418'; g.lineWidth = 6; g.beginPath(); g.ellipse(128, 128, 70, 52, 0, 0, 7); g.stroke(); g.fillStyle = '#e8d4a0'; g.font = 'italic 700 40px Georgia'; g.textAlign = 'center'; g.fillText('1924', 128, 142); K.grain(g, w, h, 14); });
      K.add(new T.CircleGeometry(0.76,36),K.texMat(staveTex,{relief:0.14,roughness:0.83}),0,1.05,0.862,
        {parent:barrel,cast:false});
      const rivets=[];
      const ironHoops=K.mat(0x302525,{roughness:0.61,metalness:0.66});
      for (const [z,r,w] of [[-0.763,0.841,0.071],[-0.48,0.918,0.082],[0.48,0.918,0.082],[0.76,0.844,0.071]]) {
        K.lathe([[r-0.019,-w/2],[r+0.011,-w/2],[r+0.02,-w/2+0.011],[r+0.02,w/2-0.011],[r+0.01,w/2],[r-0.019,w/2]],
          ironHoops,0,1.05,z,{parent:barrel,rx:Math.PI/2,cast:false},30);
        for(const a of [0.42,0.5,Math.PI+0.42,Math.PI+0.5])
          rivets.push([Math.sin(a)*(r+0.022),1.05+Math.cos(a)*(r+0.022),z]);
      }
      K.inst(new T.SphereGeometry(0.019,6,4),K.brass,rivets,{parent:barrel,cast:false});
      K.torus(0.785,0.019,chestnut,0,1.05,0.868,{parent:barrel,cast:false},6,36);
      for (const s of [-1,1]) {
        K.add(MIRA_BEVELED_PANEL(T,0.29,0.31,1.55,0.055),chestnut,s*0.61,0.155,0,{parent:barrel});
        K.box(0.07,0.18,1.57,oakL,s*0.74,0.25,0,{parent:barrel,rz:-s*0.17});
      }
      K.lathe([[0,0],[0.095,0],[0.084,0.024],[0.058,0.044],[0.041,0.18],[0,0.18]],K.brass,
        0,0.449,0.838,{parent:barrel,rx:Math.PI/2},12);
      const faucetPath=new T.CatmullRomCurve3([[0,0.45,0.98],[0,0.45,1.106],[0,0.427,1.139],[0,0.379,1.139]]
        .map(p=>new T.Vector3(...p)));
      K.add(new T.TubeGeometry(faucetPath,12,0.033,10),K.brass,0,0,0,{parent:barrel});
      K.torus(0.031,0.007,K.brass,0,0.379,1.139,{parent:barrel,rx:Math.PI/2,cast:false},6,12);
      const tap=K.group(0,0.543,1.044,0,barrel);
      tap.name='Registro da torneira';
      K.cyl(0.025,0.025,0.09,K.brass,0,-0.04,0,{parent:tap,cast:false},8);
      K.add(MIRA_BEVELED_PANEL(T,0.194,0.028,0.043,0.013),K.brass,0,0,0,{parent:tap});
      const catchBowl=K.lathe([[0,0],[0.172,0],[0.198,0.034],[0.231,0.201],[0.23,0.215],
        [0.213,0.218],[0.19,0.068],[0.17,0.038],[0,0.038]],oakL,0,0,1.23,{parent:barrel},20);
      catchBowl.name='Bacia do tonel';
      for(const [r,y] of [[0.205,0.091],[0.224,0.181]]) K.torus(r,0.011,ironHoops,0,y,1.23,
        {parent:barrel,rx:Math.PI/2,cast:false},5,24);
      const stream=K.add(new T.CylinderGeometry(0.012,0.018,0.294,10).translate(0,-0.147,0),
        wineM,0,0.378,1.139,{parent:barrel,cast:false});
      stream.name='Vinho da torneira';stream.visible=false;
      const collected=K.add(new T.CircleGeometry(0.205,24).rotateX(-Math.PI/2),wineM,0,0.07,1.23,
        {parent:barrel,cast:false});
      collected.name='Vinho na bacia';collected.visible=false;
      const overflowShape=new T.CatmullRomCurve3([[0.035,0.206,1.442],[0.044,0.174,1.467],
        [0.047,0.096,1.511],[0.055,0.024,1.551]].map(p=>new T.Vector3(...p)));
      const overflow=K.add(new T.TubeGeometry(overflowShape,12,0.012,6),wineM,0,0,0,{parent:barrel,cast:false});
      overflow.name='Vinho transbordando da bacia';
      const spillShape=new T.Shape();
      for(let i=0;i<40;i++){
        const a=i/40*Math.PI*2,r=0.84+0.13*Math.sin(a*3)+0.07*Math.sin(a*7+1.3);
        spillShape[i?'lineTo':'moveTo'](Math.cos(a)*r,Math.sin(a)*r);
      }
      spillShape.closePath();
      const puddle=K.add(new T.ShapeGeometry(spillShape).rotateX(-Math.PI/2),
        K.mat(0x6a0a18,{roughness:0.125,metalness:0.19,emissive:0x38000b,emissiveIntensity:0.32}),
        0,0.023,1.55,{parent:barrel,cast:false});
      puddle.name='Poça de vinho';
      K.col(tx - 1.0, -10, tx + 1.0, tz + 0.95);
      const setTonel=e=>{
        stream.visible=collected.visible=e>0;
        tap.rotation.y=Math.min(e*4,1)*Math.PI/2;
        collected.position.y=0.069+Math.min(1,e*2)*0.128;
        collected.scale.set(0.89+e*0.1,1,0.89+e*0.1);
        stream.scale.y=(0.378-collected.position.y)/0.294;
        const spill=Math.max(0,e*1.5-0.5);
        overflow.visible=puddle.visible=spill>0;
        puddle.scale.set(0.001+spill*1.15,1,0.001+spill*0.8);
      };
      setTonel(0);
      K.tell('tonel', (live) => { if (live) K.anim(3.0, (e) => setTonel(Math.max(0.02, e))); else setTonel(1); }, () => setTonel(0));
      K.tick((dt, t) => { if (stream.visible) stream.scale.x = stream.scale.z = 1 + Math.sin(t * 30) * 0.2; });
      // vitrine da safra rara (missão)
      const vx = -9.3, vz = -8.3;
      const exhibit=K.group(vx,0,vz);
      exhibit.name='Vitrine da safra de 1961';
      K.add(MIRA_BEVELED_PANEL(T,0.722,0.893,0.612,0.042),oakDark,0,0.462,0,{parent:exhibit});
      K.add(MIRA_BEVELED_PANEL(T,0.77,0.083,0.65,0.025),chestnut,0,0.06,0,{parent:exhibit});
      K.add(MIRA_BEVELED_PANEL(T,0.81,0.061,0.71,0.025),travert,0,0.98,0,{parent:exhibit});
      K.add(MIRA_BEVELED_PANEL(T,0.56,0.55,0.031,0.027),chestnut,0,0.476,0.302,{parent:exhibit,cast:false});
      K.add(MIRA_BEVELED_PANEL(T,0.488,0.476,0.028,0.021),oakDark,0,0.476,0.316,{parent:exhibit,cast:false});
      K.torus(0.027,0.005,K.brass,0.159,0.537,0.334,{parent:exhibit,cast:false},5,12);
      K.lathe([[0,0],[0.206,0],[0.209,0.011],[0.197,0.023],[0.184,0.028],[0,0.028]],
        K.brass,0,1.01,0,{parent:exhibit,cast:false},22);
      const rare=K.group(0,1.038,0,0,exhibit);
      rare.name='Garrafa da safra rara';
      K.lathe([[0,0.014],[0.032,0.007],[0.056,0],[0.063,0.006],[0.067,0.024],[0.066,0.202],
        [0.063,0.224],[0.048,0.248],[0.028,0.263],[0.022,0.278],[0.021,0.34],[0.027,0.346],
        [0.027,0.357],[0.021,0.361],[0,0.361]],
        K.mat(0x202319,{roughness:0.21,metalness:0.22}),0,0,0,{parent:rare,cast:false},22);
      const labelTexture=K.canvasTex(256,256,(c,w,h)=>{
        c.fillStyle='#e9d4a0';c.fillRect(0,0,w,h);
        c.strokeStyle='#795637';c.lineWidth=4;c.strokeRect(12,11,w-24,h-22);
        c.textAlign='center';c.fillStyle='#71392c';c.font='italic 44px Georgia';c.fillText('Riserva',128,87);
        c.font='700 49px Georgia';c.fillText('1961',128,150);
        c.font='24px Georgia';c.fillText('CHIANTI',128,201);
      });
      const labelGeometry=new T.CylinderGeometry(0.0679,0.0681,0.119,18,1,true,
        -Math.PI*0.45,Math.PI*0.9);
      const label=K.add(labelGeometry,K.texMat(labelTexture,{roughness:0.82}),
        0,0.128,0,{parent:rare,cast:false});
      label.name='Rótulo da safra rara';
      const seal=K.lathe([[0.022,0.322],[0.023,0.335],[0.026,0.343],[0.027,0.36],
        [0.023,0.373],[0,0.373]],K.mat(0x9a2939,{roughness:0.48}),0,0,0,{parent:rare,cast:false},14);
      const cloche=K.group(0,1.039,0,0,exhibit);
      cloche.name='Campânula de vidro';
      const clocheGlass=K.mat(0xd4edeb,{roughness:0.06,metalness:0.05,transparent:true,opacity:0.23,
        depthWrite:false,envMapIntensity:0.8,side:T.DoubleSide});
      K.lathe([[0.180,0],[0.184,0.012],[0.183,0.03],[0.178,0.33],[0.164,0.391],
        [0.129,0.435],[0.078,0.459],[0.032,0.466],[0,0.466]],clocheGlass,0,0,0,{parent:cloche,cast:false},26);
      K.torus(0.181,0.006,K.mat(0x9aab98,{roughness:0.28,metalness:0.26}),0,0.008,0,
        {parent:cloche,rx:Math.PI/2,cast:false},5,24);
      K.lathe([[0,0.457],[0.029,0.457],[0.031,0.468],[0.023,0.48],[0.018,0.493],[0.025,0.509],
        [0.02,0.525],[0,0.529]],K.brass,0,0,0,{parent:cloche,cast:false},12);
      K.add(MIRA_BEVELED_PANEL(T,0.218,0.09,0.019,0.011),K.brass,0,0.821,0.331,{parent:exhibit,cast:false});
      K.sign('1961',0.172,0.062,0,0.821,0.345,{parent:exhibit,color:'#302415',size:73});
      K.col(vx - 0.4, vz - 0.35, vx + 0.4, vz + 0.35);
      const spot = K.spot(vx + 0.6, 2.9, vz + 1.6, vx, 1.1, vz, 0xffd8a0, 3.0, 5, 0.35);
      const labelM=label.material,sealM=seal.material;
      K.tell('safra',live=>{
        label.material=K.glow(0x40e070,1.6);seal.material=K.glow(0x40e070,1.4);spot.color.set(0x60ff90);
        const swap=e=>{
          cloche.position.set(e*0.305,1.025+0.014*(1-e)+Math.sin(e*Math.PI)*0.37,-e*0.12);
          rare.rotation.y=e*Math.PI*2;
        };
        if(live)K.anim(1,swap);else swap(1);
      },()=>{
        label.material=labelM;seal.material=sealM;spot.color.set(0xffd8a0);
        cloche.position.set(0,1.039,0);rare.rotation.y=0;
      });
      // Caixotes e garrafões envoltos em vime
      const supplies=K.group(0,0,0);
      supplies.name='Caixotes Chianti e garrafões';
      const crateFits={parent:supplies,cast:false};
      for(const [x,z,n] of [[-8.2,-9.6,3],[-8.2,-8.9,2]])for(let k=0;k<n;k++){
        const crate=K.group(x,k*0.316,z,(R()-0.5)*0.2,supplies);
        K.add(crateGeo,crateMaterial,0,0,0,{parent:crate,cast:false});
        if(k===n-1)for(const dx of [-0.115,0.115]){
          K.add(cellarBottle,K.mat(0x303d29,{roughness:0.29}),dx,0.044,-0.14,{parent:crate,cast:false,rx:Math.PI/2});
        }
        K.sign('CHIANTI',0.38,0.082,0,0.148,0.183,
          {parent:crate,color:'#5a2a14',size:70,w:256,h:64});
      }
      for(const [x,z] of [[-8,-7.6],[-14,-7.3]]){
        const jug=K.group(x,0,z,0,supplies),fit={...crateFits,parent:jug};
        K.lathe([[0,0.015],[0.136,0.015],[0.183,0.044],[0.241,0.153],[0.252,0.298],[0.219,0.421],
          [0.148,0.52],[0.061,0.58],[0.054,0.665],[0.069,0.674],[0,0.674]],
          K.mat(0x52633a,{roughness:0.29,metalness:0.15}),0,0,0,fit,18);
        const weave=[];
        for(const [y,r] of [[0.049,0.177],[0.077,0.202],[0.114,0.222],[0.152,0.244],
          [0.194,0.252],[0.239,0.254],[0.285,0.256],[0.326,0.25]]){
          weave.push([new T.TorusGeometry(r,0.011,4,16).rotateX(Math.PI/2).translate(0,y,0),0xa3824c]);
        }
        K.merge(weave,new T.MeshLambertMaterial({vertexColors:true}),fit);
        const handle=new T.CatmullRomCurve3([[0.049,0.581,0],[0.138,0.62,0],[0.191,0.537,0],[0.185,0.454,0]]
          .map(p=>new T.Vector3(...p)));
        K.add(new T.TubeGeometry(handle,12,0.012,6),straw,0,0,0,fit);
        K.cyl(0.057,0.058,0.06,K.mat(0xab8455),0,0.692,0,fit,10);
      }
      K.col(-8.45,-9.85,-7.6,-8.6);
      const lantern=K.group(-11,2.75,-8.3);
      lantern.name='Lampião suspenso da adega';
      const join={parent:lantern,cast:false};
      for(let i=0;i<6;i++)K.torus(0.028,0.006,K.iron,0,0.21+i*0.086,0,{...join,ry:i%2*Math.PI/2},5,10);
      for(const [r,y,h] of [[0.166,-0.184,0.042],[0.15,0.137,0.028]])K.cyl(r,r,h,K.iron,0,y,0,join,8);
      K.cyl(0.043,0.159,0.105,K.iron,0,0.187,0,join,8);
      for(let k=0;k<6;k++){
        const a=k*Math.PI/3;
        K.cyl(0.011,0.012,0.319,K.iron,Math.cos(a)*0.139,-0.018,Math.sin(a)*0.139,join,5);
      }
      K.add(new T.CylinderGeometry(0.139,0.147,0.298,6,1,true),
        K.mat(0xf6c47b,{transparent:true,depthWrite:false,opacity:0.21,roughness:0.22,side:T.DoubleSide}),0,-0.016,0,join);
      K.flame(0,-0.119,0,0.067,0xffb455,lantern);
      K.halo(0,0.008,0.04,0.49,0xffb15b,0.51,lantern);
      K.plight(-11.0, 2.5, -7.9, 0xffb060, 1.4, 7);
    }
    // Barris de degustação e bar de vinho
    const barrelUp=turned([[0,0],[0.327,0],[0.351,0.026],[0.378,0.113],[0.413,0.326],[0.429,0.51],
      [0.413,0.698],[0.372,0.907],[0.35,0.975],[0.319,0.991],[0,0.991]],18);
    const barrelBands=K.juntar([[0.103,0.372],[0.29,0.412],[0.703,0.411],[0.911,0.373]].map(([y,r])=>[
      new T.TorusGeometry(r,0.017,4,18).rotateX(Math.PI/2).translate(0,y,0),0x40342e,
    ]));
    const ringIron=K.vcol({roughness:0.61,metalness:0.57});
    const upBarrel=(x,z,top=true,parent=K.root)=>{
      const barrel=K.group(x,0,z,0,parent);
      K.add(barrelUp,etchedWood,0,0,0,{parent:barrel});
      K.add(barrelBands,ringIron,0,0,0,{parent:barrel,cast:false});
      K.cyl(0.318,0.319,0.024,rackOak,0,0.989,0,{parent:barrel,cast:false},16);
      if(top)K.lathe([[0,0],[0.47,0],[0.498,0.021],[0.494,0.045],[0.471,0.062],[0,0.062]],
        oakL,0,0.995,0,{parent:barrel},22);
      K.colR(x,z,0.42);
      return barrel;
    };
    const tasting=K.group(0,0,0);
    tasting.name='Barris de degustação';
    for(const [x,z] of [[-12.4,-5.2],[-10.2,-4.7]]){
      const barrel=upBarrel(x,z,true,tasting);
      const sample={parent:barrel,cast:false};
      const glasses=[];
      for(let k=0;k<3;k++){
        const a=k*2.1+0.3;
        glasses.push([Math.cos(a)*0.279,1.058,Math.sin(a)*0.279]);
      }
      K.inst(wineGlass,tastingGlass,glasses,sample).receiveShadow=false;
      K.inst(liquor,wineM,glasses,sample);
      K.add(cellarBottle,K.mat(0x34472c,{roughness:0.24,metalness:0.15}),-0.12,1.058,-0.087,sample);
      K.add(labelGeo,reserveLabel,-0.12,1.18,-0.042,sample);
      K.cyl(0.018,0.019,0.029,K.mat(0x7f3940),-0.12,1.379,-0.087,sample,8);
      K.add(salver,K.mat(0xe6d8b9,{roughness:0.48}),0.117,1.055,-0.124,sample);
      for(let k=0;k<5;k++){
        const y=k*0.98;
        K.add(MIRA_BEVELED_PANEL(T,0.058,0.03,0.039,0.01),
          K.mat([0xe5c480,0x9e4538,0xcaba91][k%3],{roughness:0.83}),0.118+Math.cos(y)*0.063,1.097,-0.121+Math.sin(y)*0.067,
          {...sample,ry:k*0.84});
      }
      K.ringSlots(x,z,3,0.85,'talk',0,0.5);
    }
    {
      const sign=K.group(-7,0,-6.1,-0.4);
      sign.name='Cavalete de giz da cantina';
      const stand={parent:sign,cast:false};
      const chalk=K.canvasTex(256,320,(c,w,h)=>{
        c.fillStyle='#212821';c.fillRect(0,0,w,h);
        c.font='italic 700 40px Georgia';c.textAlign='center';c.fillStyle='#efe3ca';c.fillText('Cantina',128,60);
        c.strokeStyle='#a9a589';c.beginPath();c.moveTo(51,76);c.lineTo(206,76);c.stroke();
        c.font='22px Georgia';
        ['Chianti Classico','Brunello 1997','Vin Santo','Prosecco'].forEach((line,i)=>c.fillText(line,128,115+i*43));
        c.fillStyle='#d49ba0';c.beginPath();c.arc(128,292,6,0,Math.PI*2);c.fill();
      });
      const front=K.group(0,0.887,0.083,0,sign);
      front.rotation.x=-0.16;
      K.add(MIRA_BEVELED_PANEL(T,0.65,0.845,0.041,0.022),oakL,0,0,0,{parent:front,cast:false});
      K.add(new T.PlaneGeometry(0.581,0.775),K.texMat(chalk,{roughness:0.91}),0,0,0.027,{parent:front,cast:false});
      for(const x of [-0.291,0.291])K.box(0.052,1.31,0.052,rackOak,x,0.655,0.039,{...stand,rx:-0.149});
      K.box(0.046,1.16,0.046,rackOak,0,0.58,-0.172,{...stand,rx:0.368});
      K.box(0.599,0.049,0.108,chestnut,0,0.438,0.096,stand);
      K.colR(-7,-6.1,0.25);
    }

    // ------------------------------------------------------------ bar de barris à esquerda (vinho e prosecco)
    {
      const bx=-13.7,bar=K.group(0,0,0);
      bar.name='Bar de vinho e prosecco';
      const serving={parent:bar,cast:false};
      upBarrel(bx,-2.9,false,bar);upBarrel(bx,0.9,false,bar);
      K.add(MIRA_BEVELED_PANEL(T,0.948,0.074,4.61,0.037),chestnut,bx,1.064,-1,{parent:bar});
      K.box(0.061,0.15,4.54,oakDark,bx+0.455,0.988,-1,serving);
      const slats=[];
      for(let i=0;i<24;i++)slats.push([bx+0.334,0.483,-2.262+i*0.109,0,1]);
      K.inst(new T.BoxGeometry(0.061,0.798,0.102),etchedWood,slats,serving);
      K.box(0.072,0.073,2.68,chestnut,bx+0.355,0.162,-1,serving);
      K.box(0.072,0.088,2.68,chestnut,bx+0.355,0.841,-1,serving);
      K.col(bx-0.5,-3.4,bx+0.5,1.4);
      for(let k=0;k<4;k++)for(let j=0;j<2;j++){
        const crate=K.add(crateGeo,crateMaterial,-14.44,j*0.337,-2.8+k,j===1?serving:{parent:bar});
        crate.rotation.y=Math.PI/2+(R()-0.5)*0.1;
        crate.scale.set(1.91,1.05,1.08);
      }
      const shelfBottles=[[],[],[],[],[]];
      for(let k=0;k<18;k++){
        const z=-3.16+k*0.231;
        shelfBottles[k%5].push([-14.435,0.687,z,0,[1,0.69+R()*0.38,1]]);
      }
      for(const [i,c] of [0x26392c,0x2d503b,0xb9a980,0x622735,0x33452a].entries()){
        K.inst(cellarBottle,K.mat(c,{roughness:0.29,metalness:0.11}),shelfBottles[i],serving).receiveShadow=false;
      }
      const bottles=[[],[]],labels=[],wine=[],prosecco=[];
      for(let k=0;k<6;k++){
        const z=-3+k*0.73,x=bx-0.143;
        bottles[k%3===0?1:0].push([x,1.101,z]);
        labels.push([x+0.045,1.218,z,Math.PI/2]);
        wine.push([bx+0.225,1.101,z+0.15]);
        prosecco.push([bx+0.205,1.101,z+0.298]);
      }
      K.inst(cellarBottle,K.mat(0x324631,{roughness:0.22,metalness:0.15}),bottles[0],serving);
      K.inst(cellarBottle,K.mat(0x8eaa62,{roughness:0.27,metalness:0.12}),bottles[1],serving);
      K.inst(labelGeo,reserveLabel,labels,serving);
      K.inst(wineGlass,tastingGlass,[...wine,...prosecco],serving).receiveShadow=false;
      K.inst(liquor,wineM,wine,serving);
      K.inst(liquor,K.mat(0xd8bb69,{roughness:0.33}),prosecco,serving);
      const cooler=K.group(bx-0.057,1.102,0.915,0,bar);
      cooler.name='Balde de gelo do bar';
      const iceFit={parent:cooler,cast:false};
      K.lathe([[0,0],[0.111,0],[0.136,0.039],[0.159,0.224],[0.149,0.237],[0.137,0.219],[0.113,0.049],[0,0.037]],
        K.silver,0,0,0,iceFit,18);
      for(const sign of [-1,1])K.torus(0.044,0.007,K.silver,sign*0.151,0.164,0,{...iceFit,ry:Math.PI/2},5,15);
      const ice=[];
      for(let i=0;i<12;i++){
        const a=i*2.399,r=i%3===0?0.104:0.063;
        ice.push([Math.cos(a)*r,0.16+hs(i,89)*0.045,Math.sin(a)*r,a,0.76+hs(i,98)*0.52,a*0.49,a*0.86]);
      }
      K.inst(MIRA_BEVELED_PANEL(T,0.049,0.039,0.052,0.011),
        K.mat(0xc9e8df,{roughness:0.33,transparent:true,opacity:0.64,depthWrite:false}),ice,iceFit);
      for(let k=0;k<3;k++)K.add(cellarBottle,K.mat(0x334d31,{roughness:0.27}),-0.073+k*0.063,0.061,-0.043+k*0.046,
        {...iceFit,rz:0.26-k*0.26});

      const shade=K.group(0,0,0,0,bar);shade.name='Toldo de linho do bar';
      const rig={parent:shade,cast:false};
      for(const z of [-3.4,1.4]){
        K.lathe([[0,0],[0.095,0],[0.091,0.072],[0.063,0.122],[0.038,0.169],[0.036,2.66],[0.049,2.692],[0,2.695]],
          rackOak,-14.38,0,z,rig,8);
        K.box(1.43,0.052,0.064,K.iron,-13.74,2.604,z,{...rig,rz:-0.253});
        K.box(0.061,0.063,0.62,chestnut,-14.343,2.413,z,{...rig,rz:-0.57});
      }
      const striped=K.canvasTex(128,256,(ctx,w,h)=>{
        ctx.fillStyle='#e8d9bb';ctx.fillRect(0,0,w,h);
        for(let k=0;k<8;k++){
          ctx.fillStyle=k%2?'#a3a481':'#d1bc99';
          ctx.fillRect(0,k*h/8,w,h/16);
        }
        ctx.strokeStyle='rgba(92,77,48,.4)';ctx.strokeRect(2,2,w-4,h-4);
      });
      const linenTop=new T.PlaneGeometry(1.464,5.056,8,28).rotateX(-Math.PI/2),pos=linenTop.attributes.position;
      for(let i=0;i<pos.count;i++){
        const x=pos.getX(i),z=pos.getZ(i),u=x/1.464+0.5;
        pos.setY(i,2.701-u*0.335-Math.sin(u*Math.PI)*(0.037+0.023*Math.cos(z*7.85)));
      }
      linenTop.computeVertexNormals();
      const stripedCloth=K.texMat(striped,{roughness:0.93,side:T.DoubleSide});
      K.add(linenTop,stripedCloth,-13.70,0,-1,rig);
      const valance=new T.PlaneGeometry(5.055,0.168,40,4);
      const edge=valance.attributes.position;
      const uv=valance.attributes.uv;
      for(let i=0;i<edge.count;i++){
        const x=edge.getX(i),y=edge.getY(i),u=uv.getX(i),v=uv.getY(i);
        edge.setXYZ(i,-12.958+0.017*Math.sin(x*17)*v,2.29+y+0.055*Math.cos(x*13)*(1-v),-1+x);
        uv.setXY(i,v,u);
      }
      valance.computeVertexNormals();
      K.add(valance,stripedCloth,0,0,0,rig);
      K.bulbs([-14.35,2.55,-3.4],[-14.35,2.55,1.4],10,0.3,0xffd08a,3.2,shade);
      K.box(0.052,0.352,2.246,oakDark,-14.309,2.247,-1,rig);
      K.sign('VINO · PROSECCO',2.16,0.288,-14.273,2.249,-1,
        {parent:shade,ry:Math.PI/2,color:'#5e4633',size:57,bg:'#f2e6c8',w:640,h:96});
      [-2.6,-1.6,-0.6,0.4].forEach(z=>K.slot(bx+1.2,z,bx,z,'bar'));
      K.pool(-12.7,-1.7,2.5,0xffb870,0.13);
    }

    // ------------------------------------------------------------ pérgola de glicínias sobre a mesa longa do banquete
    const pX = [-6.6, -3.9, -1.2, 1.5, 4.2], pZ = [-5.4, -1.0];
    {
      const pergola=K.group(0,0,0);
      pergola.name='Pérgola de glicínias';
      const support={parent:pergola},ornament={parent:pergola,cast:false};
      const foundations=[],columns=[],capitals=[],pegs=[],vines=[];
      for(const x of pX)for(const z of pZ){
        foundations.push([x,0.12,z]);columns.push([x,1.49,z]);capitals.push([x,2.923,z]);
        for(const offset of [-0.089,0.089])pegs.push([x+offset,3.079,z+0.114]);
        K.colR(x,z,0.18);
        const rootPoints=[];
        for(let i=0;i<=10;i++){
          const a=i*0.93+(x+z)*0.34,y=0.053+i*0.309;
          const extent=0.137+0.026*Math.sin(i*0.6);
          rootPoints.push(new T.Vector3(x+Math.cos(a)*extent,y,z+Math.sin(a)*extent));
        }
        const trunk=new T.CatmullRomCurve3(rootPoints);
        vines.push([new T.TubeGeometry(trunk,22,0.044,6),0x62513d]);
        for(const offset of [-1,1]){
          const fork=new T.CatmullRomCurve3([trunk.getPoint(0.78),new T.Vector3(x+offset*0.31,3.059,z),
            new T.Vector3(x+offset*0.71,3.301,z+offset*0.32),new T.Vector3(x+offset*1.21,3.29,z+offset*0.57)]);
          vines.push([new T.TubeGeometry(fork,11,0.022,5),0x5e503a]);
        }
      }
      K.inst(MIRA_BEVELED_PANEL(T,0.334,0.241,0.334,0.04),travertD,foundations,support);
      K.inst(MIRA_BEVELED_PANEL(T,0.238,2.75,0.232,0.027),honeyS,columns,support);
      K.inst(MIRA_BEVELED_PANEL(T,0.329,0.143,0.318,0.029),travert,capitals,support);
      K.inst(new T.SphereGeometry(0.014,5,4),K.iron,pegs,ornament);
      for(const z of pZ){
        K.add(MIRA_BEVELED_PANEL(T,11.78,0.217,0.218,0.037),chestnut,-1.2,3.084,z,support);
        for(const x of [pX[0],pX[4]])for(const side of [-1,1]){
          K.box(0.545,0.111,0.156,oakL,x+side*0.174,2.926,z,{...ornament,rz:side*0.51});
        }
      }
      const rafterShape=new T.Shape();
      rafterShape.moveTo(-2.74,0.061);rafterShape.lineTo(2.74,0.061);rafterShape.lineTo(2.63,-0.012);
      rafterShape.lineTo(2.41,-0.063);rafterShape.lineTo(-2.41,-0.063);rafterShape.lineTo(-2.63,-0.012);rafterShape.closePath();
      const rafter=new T.ExtrudeGeometry(rafterShape,{depth:0.093,bevelEnabled:false}).rotateY(Math.PI/2)
        .translate(-0.0465,0,0);
      const rafters=[];
      for(let x=-7;x<=4.6;x+=0.6)rafters.push([x,3.245,-3.2]);
      K.inst(rafter,chestnut,rafters,support);
      K.merge(vines,K.vcol({roughness:0.83}),ornament);
      const canopy=[[],[]],topFlowers=[[],[],[]],hanging=[[],[],[]];
      for(let k=0;k<170;k++){
        const x=-7.2+R()*12,z=-5.8+R()*5.2,y=3.32+R()*0.12,a=R()*6,s=0.45+R()*0.45;
        canopy[k%2].push([x,y,z,a,s,Math.PI/2+Math.sin(k)*0.23,a]);
        canopy[(k+1)%2].push([x+0.076,y-0.02,z+0.123,a+1.8,s*0.8,Math.PI/2-0.33,a+1.1]);
        canopy[k%2].push([x-0.104,y-0.055,z-0.099,a+0.62,s*0.69,Math.PI/2+0.67,a-0.66]);
      }
      for(let k=0;k<330;k++){
        const x=-7.3+R()*12.2,z=-5.9+R()*5.4,y=3.36+R()*0.16,a=R()*6;
        const sx=0.8+R()*0.6,sy=0.6+R()*0.4,sz=0.8+R()*0.6;
        topFlowers[k%3].push([x,y,z,a,[sx,sy,sz],Math.PI/2+k%7*0.08,k*0.45]);
      }
      for(let k=0;k<420;k++){
        let x,z;
        if(k<160){x=pX[0]+R()*(pX[4]-pX[0]);z=pZ[R()<0.5?0:1]+(R()-0.5)*0.5;}
        else{x=-7+Math.floor(R()*20)*0.6+(R()-0.5)*0.1;z=-5.6+R()*4.8;}
        const color=Math.floor(R()*3),y=3.2-R()*0.12,a=R()*6;
        const sx=0.9+R()*0.4,sy=0.8+R()*0.8,sz=0.9+R()*0.4;
        hanging[color].push([x,y,z,a,[sx,sy,sz],0.12*Math.sin(k),0.17*Math.cos(k)]);
      }
      const greens=foldedLeaf(0.412,0.133);
      for(const [i,green] of [0x4b623d,0x698452].entries())
        K.inst(greens,K.mat(green,{side:T.DoubleSide,roughness:0.88}),canopy[i],ornament).receiveShadow=false;
      const blossom=new T.BufferGeometry();
      blossom.setAttribute('position',new T.Float32BufferAttribute([
        0,0,0,-0.07,0.037,0,0,0.069,0.046,0.072,0.035,0,0,-0.033,0.035,-0.06,-0.035,0,0.058,-0.034,0,
      ],3));
      blossom.setIndex([0,1,2,0,2,3,0,3,6,0,6,4,0,4,5,0,5,1]);blossom.computeVertexNormals();
      for(const [i,color] of [0x9b78b5,0xb395c9,0x7662a0].entries())
        K.inst(blossom,K.mat(color,{roughness:0.83,side:T.DoubleSide}),topFlowers[i],ornament).receiveShadow=false;
      const flowers=[];
      for(let i=0;i<6;i++){
        const row=1-i/7,angle=i*2.41;
        flowers.push([blossom.clone().scale(row*0.81,row*0.73,row*0.81)
          .rotateZ(angle*0.39).rotateY(angle)
          .translate(Math.cos(angle)*0.040*row,-0.037-i*0.061,Math.sin(angle)*0.043*row),
          [0xd1b1e0,0xae8bc5,0x8565a9][i%3]]);
      }
      const raceme=K.juntar(flowers);
      for(const [i,color] of [0xf2ebff,0xfdf3ff,0xcabbef].entries())
        K.inst(raceme,K.vcol({color,side:T.DoubleSide,roughness:0.84}),hanging[i],ornament).receiveShadow=false;
      // cordões de luz entre os pilares
      for (const z of pZ) K.bulbs([pX[0], 2.95, z], [pX[4], 2.95, z], 24, 0.35);
      for (let k = 0; k < 4; k++) K.bulbs([pX[k], 3.0, pZ[0]], [pX[k + 1], 3.0, pZ[1]], 10, 0.45);
      K.plight(-1.2,2.8,-3.2,0xffc890,1.35,10);
      K.pool(-4.0,-3.2,2.2,0xffc890,0.11,0.02);
      K.pool(1.6,-3.2,2.2,0xffc890,0.11,0.02);
    }
    // a mesa do banquete
    { const x0 = -6.0, x1 = 3.6, cx = (x0 + x1) / 2, cz = -3.2, L = x1 - x0;
      const table=K.group(0,0,0);
      table.name='Mesa longa do banquete';
      const set={parent:table,cast:false};
      K.box(L,0.054,1.206,linen,cx,0.758,cz,{parent:table});
      for(const side of [-1,1])for(const [length,offset,axis] of [[L,0.595,0],[1.19,L/2-0.006,1]]){
        const fabric=new T.PlaneGeometry(length,0.622,Math.ceil(length*10),5);
        const p=fabric.attributes.position,pleats=axis?11:75;
        for(let i=0;i<p.count;i++){
          const x=p.getX(i),v=(0.311-p.getY(i))/0.622;
          const a=(x/length+0.5)*Math.PI*2*pleats;
          const fold=v**0.48*(0.043*Math.sin(a)+0.016*Math.sin(a*0.49+side*2));
          const floored=0.783-v*0.622+Math.cos(a)*0.024*v**6;
          if(axis)p.setXYZ(i,cx+side*(offset+fold),floored,cz+x);
          else p.setXYZ(i,cx+x,floored,cz+side*(offset+fold));
        }
        fabric.computeVertexNormals();
        K.add(fabric,K.mat(0xf3e8d7,{roughness:0.91,side:T.DoubleSide}),0,0,0,set);
      }
      const runner=new T.PlaneGeometry(L+0.49,0.354,64,8).rotateX(-Math.PI/2);
      const cloth=runner.attributes.position;
      for(let i=0;i<cloth.count;i++){
        const x=cloth.getX(i),z=cloth.getZ(i),over=Math.max(0,Math.abs(x)-L*0.495);
        cloth.setXYZ(i,Math.sign(x)*Math.min(Math.abs(x),L*0.5+over*0.24),0.789-over*0.85+0.0028*Math.cos(z*87),z);
      }
      runner.computeVertexNormals();
      K.add(runner,K.mat(0xa5ac8e,{roughness:0.84,side:T.DoubleSide}),cx,0,cz,set);
      K.col(x0 - 0.05, cz - 0.55, x1 + 0.05, cz + 0.55);
      const plates = [], chargers = [], wg = [], wgw = [], forks = [], knives = [], napk = [], cards = [], fol = [], fw = [], fiaschi = [], necks = [], caps = [], bread = [];
      for (let x = x0 + 0.4; x < x1 - 0.2; x += 0.8) for (const s of [-1, 1]) {
        const z = cz + s * 0.38;
        chargers.push([x, 0.792, z]); plates.push([x, 0.8, z]); napk.push([x, 0.81, z, 0.4 * s]);
        forks.push([x - s*0.184, 0.791, z,s>0?0:Math.PI]);
        knives.push([x + s*0.184, 0.791, z,s>0?0:Math.PI]);
        wg.push([x + 0.15, 0.785, z - s * 0.22]); wgw.push([x + 0.15, 0.785, z - s * 0.22]); wg.push([x + 0.27, 0.785, z - s * 0.17]);
        cards.push([x, 0.83, z - s * 0.17, 0]);
      }
      for (let x = x0 + 0.2; x < x1 - 0.1; x += 0.13) { fol.push([x, 0.81, cz + (R() - 0.5) * 0.12, R() * 6, 0.7 + R() * 0.6]); if (R() < 0.45) fw.push([x, 0.86, cz + (R() - 0.5) * 0.14, 0, 0.8 + R() * 0.5]); }
      for (let x = x0 + 0.8; x < x1 - 0.3; x += 1.6) { fiaschi.push([x, 0.79, cz + 0.05]); necks.push([x, 0.79, cz + 0.05]); caps.push([x, 0.79, cz + 0.05]); bread.push([x + 0.6, 0.83, cz - 0.08, R() * 3]); }
      const turn=(rows,n)=>new T.LatheGeometry(rows.map(p=>new T.Vector2(...p)),n);
      K.inst(turn([[0,0],[0.123,0],[0.144,0.005],[0.161,0.015],[0.154,0.019],[0.136,0.012],[0,0.009]],16),
        K.mat(0xb99b66,{roughness:0.46,metalness:0.56}),chargers,set);
      K.inst(turn([[0,0],[0.09,0],[0.113,0.007],[0.135,0.029],[0.132,0.035],[0.112,0.025],
        [0.087,0.013],[0,0.011]],16),white,plates,set);
      const napkin=new T.PlaneGeometry(0.122,0.098,3,10).rotateX(-Math.PI/2),np=napkin.attributes.position;
      for(let i=0;i<np.count;i++){
        const x=np.getX(i),z=np.getZ(i);
        np.setY(i,0.022+0.013*Math.cos(z*129+x*13));
      }
      napkin.computeVertexNormals();
      K.inst(napkin,K.mat(0x8f9d79,{roughness:0.88,side:T.DoubleSide}),napk,set);
      const trident=[
        [new T.BoxGeometry(0.011,0.006,0.121).translate(0,0.009,0.018),0xaeb4b6],
        [new T.BoxGeometry(0.024,0.006,0.024).translate(0,0.009,-0.048),0xd2d3cb],
        ...[-0.009,0,0.009].map(x=>[new T.BoxGeometry(0.0037,0.005,0.043)
          .translate(x,0.009,-0.075),0xd2d3cb]),
      ];
      const knife=[
        [MIRA_BEVELED_PANEL(T,0.021,0.007,0.092,0.005).translate(0,0.011,-0.049),0xd9ddda],
        [MIRA_BEVELED_PANEL(T,0.015,0.01,0.095,0.006).translate(0,0.011,0.042),0x968776],
      ];
      const steel=K.vcol({metalness:0.7,roughness:0.27});
      K.inst(K.juntar(trident),steel,forks,set);K.inst(K.juntar(knife),steel,knives,set);
      const glassGeo=turn([[0,0],[0.034,0.002],[0.036,0.008],[0.008,0.012],[0.007,0.083],[0.031,0.107],
        [0.043,0.15],[0.041,0.206],[0.036,0.218],[0.034,0.218],[0.038,0.204],[0.04,0.15],
        [0.029,0.111],[0,0.096]],9);
      K.inst(glassGeo,K.mat(0xe1e9e7,{transparent:true,depthWrite:false,opacity:0.31,roughness:0.11,
        envMapIntensity:0.75}),wg,set).receiveShadow=false;
      K.inst(new T.CylinderGeometry(0.039,0.032,0.044,9).translate(0,0.138,0),wineM,wgw,set);
      const cardMounts=cards.map(([x,y,z])=>[x,y-.045,z,0,1]);
      const folded=new T.BufferGeometry();
      folded.setAttribute('position',new T.Float32BufferAttribute([
        -.036,0,-.024,.036,0,-.024,-.036,.056,0,.036,.056,0,
        -.036,0,.024,.036,0,.024
      ],3));
      folded.setIndex([0,2,1,1,2,3,2,4,3,3,4,5]);
      folded.computeVertexNormals();
      K.inst(folded,K.mat(0xf4e4bd,{roughness:.92,side:T.DoubleSide}),cardMounts,set)
        .name='Vinte e quatro cartões dobrados de lugar';
      const marks=[];
      for(const [z,y,w] of [[-.014,.023,.039],[-.010,.032,.031],[.014,.023,.039],[.010,.032,.031]]){
        marks.push([new T.PlaneGeometry(w,.0029).rotateX(z>0?-1.18:1.18)
          .translate(0,y,z+Math.sign(z)*.001),0x9a805b]);
      }
      K.inst(K.juntar(marks),K.vcol({side:T.DoubleSide,roughness:.93}),cardMounts,set)
        .name='Filetes impressos nos cartões';
      K.inst(foldedLeaf(0.078,0.035),K.mat(0x798b60,{roughness:0.92,side:T.DoubleSide}),
        fol.map(([x,y,z,a,s])=>[x,y,z,a,s,Math.PI/2-0.23,a]),set);
      K.inst(rosette(0.042),K.mat(0xf6edda,{roughness:0.92,side:T.DoubleSide}),
        fw.map(([x,y,z,a,s],i)=>[x,y,z,a,s,-1.16,i*0.71]),set);
      // fiaschi de Chianti com palha
      const basket=turn([[0,0],[0.072,0],[0.094,0.041],[0.102,0.097],[0.09,0.147],[0.064,0.179],
        [0.044,0.186],[0,0.172]],14);
      K.inst(basket,straw,fiaschi,set);
      const hoops=[];
      for(const [r,y] of [[0.088,0.028],[0.099,0.061],[0.103,0.102],[0.096,0.137],[0.079,0.161]]){
        hoops.push([new T.TorusGeometry(r,0.0038,4,13).rotateX(Math.PI/2).translate(0,y,0),0xc9a569]);
      }
      K.inst(K.juntar(hoops),K.vcol({roughness:0.95}),fiaschi,set);
      K.inst(turn([[0,0.14],[0.064,0.15],[0.053,0.185],[0.038,0.209],[0.024,0.227],
        [0.021,0.354],[0.025,0.366],[0,0.366]],12),K.mat(0x345640,{roughness:0.23,metalness:0.09}),necks,set);
      K.inst(new T.CylinderGeometry(0.025,0.023,0.034,9).translate(0,0.366,0),K.mat(0x9d2934),caps,set);
      const loaf=new T.SphereGeometry(0.083,10,6).scale(1.57,0.64,0.87);
      K.inst(loaf,K.mat(0xbc884c,{roughness:0.92}),bread,set);
      const score=[];
      for(let i=0;i<3;i++)score.push([new T.SphereGeometry(0.016,6,4).scale(0.75,0.28,1.83)
        .rotateY(-0.52).translate((i-1)*0.051,0.047-Math.abs(i-1)*0.009,0),0xe0b67c]);
      K.inst(K.juntar(score),K.vcol({roughness:0.94}),bread,set);
      // Castiçais torneados, tigelas de azeitonas e galheteiros.
      const candles=K.group(0,0,0,0,table);
      candles.name='Castiçais do banquete';
      const candleFit={parent:candles,cast:false};
      const candleBases=[];
      const supportAt=localZ=>{
        const step=.354/8,i=Math.floor((localZ+.177)/step);
        const left=-.177+i*step,t=(localZ-left)/step;
        return .789+.0028*T.MathUtils.lerp(Math.cos(left*87),Math.cos((left+step)*87),t);
      };
      for(let x=x0+.4;x<x1;x+=1.6)candleBases.push([x,supportAt(-.06),cz-.06]);
      const holder=turn([[0,0],[.041,0],[.049,.004],[.047,.012],[.039,.020],[.023,.023],
        [.018,.031],[.020,.050],[.014,.070],[.028,.080],[.031,.092],[.028,.096],
        [.023,.095],[.019,.086],[.016,.070],[0,.070]],18);
      K.inst(holder,K.brass,candleBases,candleFit).name='Seis castiçais de latão com bocal';
      const candleBody=turn([[0,0],[.014,0],[.016,.021],[.015,.097],[.015,.190],[.016,.235],
        [.015,.246],[.012,.246],[.010,.241],[.004,.236],[0,.237]],12);
      const wax=candleBody.attributes.position;
      for(let i=0;i<wax.count;i++){
        const x=wax.getX(i),y=wax.getY(i),z=wax.getZ(i),a=Math.atan2(x,z);
        const drip=.19*Math.max(0,Math.cos(3*a+.8))**6*Math.exp(-(((y-.187)/.043)**2));
        wax.setXYZ(i,x*(1+drip),y,z*(1+drip));
      }
      candleBody.computeVertexNormals();
      const waxRows=candleBases.map(([x,y,z])=>[x,y+.082,z]);
      K.inst(candleBody,M.candle,waxRows,candleFit).name='Seis velas altas com escorrido e cratera';
      const wick=turn([[0,0],[.0018,0],[.0016,.013],[0,.014]],6);
      K.inst(wick,K.iron,waxRows.map(([x,y,z])=>[x,y+.234,z]),candleFit).name='Pavios dos castiçais';
      for(const [x,y,z] of waxRows)K.flame(x,y+.246,z,.014,0xffbb78,candles)
        .name='Chama das velas do banquete';

      const oilService=K.group(0,0,0,0,table);
      oilService.name='Tigelas de azeitonas e galheteiros';
      const oilFit={parent:oilService,cast:false};
      const glazed=K.mat(0xe0cdb0,{roughness:.39,emissive:0xaa947c,emissiveIntensity:.23});
      const earthen=K.mat(0x945a43,{roughness:.66,emissive:0x81533b,emissiveIntensity:.22});
      const oliveMat=K.mat(0xffffff,{roughness:.59,emissive:0x665624,emissiveIntensity:.18});
      const bowl=turn([[0,0],[.046,0],[.054,.004],[.058,.009],[.070,.023],[.083,.042],
        [.082,.050],[.077,.051],[.072,.047],[.069,.036],[.053,.024],[.031,.015],[0,.014]],20);
      const bowlBand=new T.TorusGeometry(.079,.0022,5,24).rotateX(-Math.PI/2).translate(0,.046,0);
      const dishes=[],cruets=[],fruit=[],colors=[];
      for(let x=x0+1.2;x<x1;x+=2.4){
        const base=supportAt(.12);
        dishes.push([x,base,cz+.12]);
        cruets.push([x+.15,supportAt(-.13),cz-.13]);
        for(let k=0;k<8;k++){
          const a=k*2.4,r=k<2?.009:.026+.005*(k%3);
          fruit.push([x+Math.cos(a)*r,base+.025+(k<2?.012:.004),cz+.12+Math.sin(a)*r,
            a,[1,.81,.79],Math.sin(a)*.34,Math.cos(a)*.30]);
          colors.push([0x5d6537,0x707637,0x525035,0x47373a][(k+Math.round(x*5))&3]);
        }
      }
      K.inst(bowl,glazed,dishes,oilFit).name='Quatro tigelas abertas de cerâmica';
      K.inst(bowlBand,earthen,dishes,oilFit).name='Borda vidrada das tigelas';
      const olives=K.inst(new T.SphereGeometry(.014,8,5).scale(1.27,.88,1),oliveMat,fruit,oilFit);
      olives.name='Trinta e duas azeitonas inteiras';
      const oliveTint=new T.Color();
      colors.forEach((color,i)=>olives.setColorAt(i,oliveTint.set(color)));
      olives.instanceColor.needsUpdate=true;
      const carafe=turn([[0,0],[.027,0],[.036,.006],[.041,.021],[.042,.056],[.039,.087],
        [.032,.113],[.018,.133],[.013,.146],[.013,.166],[.017,.168],[.017,.177],
        [.012,.179],[.009,.173],[.009,.149],[.015,.132],[.028,.110],[.035,.086],
        [.039,.056],[.038,.025],[.031,.010],[0,.009]],16);
      const liquid=turn([[0,.009],[.031,.009],[.036,.022],[.038,.052],[.036,.080],
        [.033,.090],[.030,.091],[0,.090]],16);
      const handleCurve=new T.CatmullRomCurve3([
        new T.Vector3(.010,.146,0),new T.Vector3(.038,.143,0),new T.Vector3(.056,.118,0),
        new T.Vector3(.059,.091,0),new T.Vector3(.050,.069,0),new T.Vector3(.037,.053,0),
      ]);
      const handle=new T.TubeGeometry(handleCurve,10,.0049,6,false);
      const glass=K.mat(0xe2ca7a,{roughness:.18,transparent:true,opacity:.38,depthWrite:false});
      const oil=K.mat(0x9b9c41,{roughness:.36,emissive:0x828131,emissiveIntensity:.28});
      K.inst(liquid,oil,cruets,oilFit).name='Azeite e menisco dentro dos galheteiros';
      K.inst(carafe,glass,cruets,oilFit).name='Vidro de parede dupla dos galheteiros';
      K.inst(handle,glass,cruets,oilFit).name='Alças curvas dos galheteiros';
      const stopper=turn([[0,.163],[.008,.163],[.011,.177],[.012,.189],[.010,.194],[0,.194]],12);
      K.inst(stopper,earthen,cruets,oilFit).name='Rolhas encaixadas nos galheteiros';
      // cadeiras de madeira com almofada sálvia + vagas de sentar
      for (let x = x0 + 0.4; x < x1 - 0.2; x += 0.8) for (const s of [-1, 1]) { const z = cz + s * 0.8; K.chair(x, z, s < 0 ? 0 : Math.PI, { seat: K.mat(0xb8c4a6, { roughness: 0.95 }), frame: oakL, back: oakL }); K.slot(x, z, x, cz, 'sit'); }
      // oliveiras em vasos nas pontas da mesa
    }
    const branchMaterial=K.mat(0x6f5943,{roughness:0.89});
    const leafMaterial=[0x526645,0x708354].map(c=>new T.MeshLambertMaterial({color:c,side:T.DoubleSide}));
    const modelBranch=(points,radius,options)=>K.add(new T.TubeGeometry(new T.CatmullRomCurve3(
      points.map(p=>new T.Vector3(...p))),10,radius,5),branchMaterial,0,0,0,options);
    const courtyardPot=turned([[0,0],[0.263,0],[0.277,0.027],[0.328,0.366],[0.348,0.411],
      [0.354,0.479],[0.332,0.493],[0.301,0.477],[0.282,0.119],[0,0.072]],16);
    const terracotta=K.mat(0xb56f4a,{roughness:0.88});
    const soil=K.mat(0x42342c,{roughness:0.97});
    const leafCluster=foldedLeaf(0.102,0.036);
    const addTreeCrown=(tips,parent,spread)=>{
      const leaves=[[],[]];
      const core=new T.SphereGeometry(0.21,8,6).scale(1.17,0.78,0.99);
      const cores=[];
      tips.forEach(([x,y,z],k)=>{
        cores.push([x,y,z,0,spread*(0.86+hs(k,37)*0.28)]);
        for(let i=0;i<13;i++){
          const a=i*2.399+k,t=hs(i+1,k+133)*2-1,r=Math.sqrt(1-t*t)*0.211*spread;
          leaves[i%2].push([x+Math.cos(a)*r,y+t*0.167*spread,z+Math.sin(a)*r,
            a,spread*(0.86+hs(k,i+138)*0.4),t*0.87,a*0.51]);
        }
      });
      K.inst(core,new T.MeshLambertMaterial({color:0x405537}),cores,{parent,cast:false}).receiveShadow=false;
      for(let i=0;i<2;i++)K.inst(leafCluster,leafMaterial[i],leaves[i],{parent,cast:false}).receiveShadow=false;
    };
    const oliveTree=(x,z,s)=>{
      const tree=K.group(x,0,z,R()*6);
      if(x===-7.7)tree.name='Oliveira em vaso';
      tree.scale.setScalar(s);
      const fit={parent:tree,cast:false};
      K.add(courtyardPot,terracotta,0,0,0,{parent:tree});
      K.cyl(0.303,0.297,0.02,soil,0,0.452,0,fit,16);
      K.torus(0.337,0.014,terracotta,0,0.406,0,{...fit,rx:Math.PI/2},5,16);
      modelBranch([[0,0.448,0],[-0.066,0.847,0.018],[0.051,1.159,-0.022],[-0.037,1.455,0.035]],0.055,fit);
      const tips=[];
      for(let i=0;i<6;i++){
        const a=i*2.399,r=0.323+hs(i,86)*0.198,ty=1.41+(i%3)*0.156;
        const x=Math.cos(a)*r,z=Math.sin(a)*r;
        modelBranch([[-0.018,1.0+i%3*0.123,0],[x*0.51,ty-0.186,z*0.56],[x,ty,z]],0.025-i%3*0.003,fit);
        tips.push([x,ty,z]);
      }
      addTreeCrown(tips,tree,1.14);
      K.colR(x,z,0.42*s);
    };
    oliveTree(-7.7,-3.2,1.05);oliveTree(5.3,-3.2,1.05);oliveTree(-6.4,0.6,0.9);oliveTree(4,-0.2,0.85);
    const lemon=(x,z)=>{
      const tree=K.group(x,z<-9?0.09:0,z);
      if(x===1.55)tree.name='Limoeiro em vaso';
      const fit={parent:tree,cast:false};
      K.add(courtyardPot,terracotta,0,0,0,{parent:tree});
      K.cyl(0.303,0.296,0.021,soil,0,0.453,0,fit,14);
      modelBranch([[0,0.45,0],[-0.038,0.826,0.024],[0.028,1.139,-0.025],[0.018,1.342,0.025]],0.035,fit);
      const tops=[];
      for(let i=0;i<6;i++){
        const a=i*2.399,r=0.176+hs(i,75)*0.178;
        const x=Math.cos(a)*r,z=Math.sin(a)*r,ty=1.16+i%3*0.171;
        modelBranch([[0,0.971+i%3*0.065,0],[x*0.61,ty-0.066,z*0.56],[x,ty,z]],0.018,fit);
        tops.push([x,ty,z]);
      }
      addTreeCrown(tops,tree,0.92);
      const citron=turned([[0,-0.061],[0.018,-0.055],[0.043,-0.027],[0.045,0.007],
        [0.034,0.044],[0.016,0.059],[0.009,0.069],[0,0.069]],8);
      const fruit=new T.MeshLambertMaterial({color:0xdfb53b});
      const lemons=[];
      tops.forEach(([x,y,z],i)=>{
        const a=i*2.399;
        lemons.push([x+Math.cos(a)*0.119,y-0.105,z+Math.sin(a)*0.119,a,0.83+hs(i,79)*0.26,0.28*Math.cos(a),0.31*Math.sin(a)]);
      });
      K.inst(citron,fruit,lemons,fit).receiveShadow=false;
      K.colR(x,z,0.32);
    };
    [[-1.55,-9.6],[1.55,-9.6],[-13.9,9.4],[13.9,9.4],[-3.6,9.5],[3.6,9.5]].forEach(([x,z])=>lemon(x,z));
    const lavenderPot=turned([[0,0],[0.138,0],[0.152,0.033],[0.176,0.245],[0.193,0.248],
      [0.198,0.281],[0.18,0.29],[0.164,0.274],[0.141,0.048],[0,0.04]],12);
    const lavenderLeaves=foldedLeaf(0.076,0.016);
    const lavenderStem=new T.CylinderGeometry(0.0035,0.0048,0.429,4).translate(0,0.214,0);
    const buds=[];
    for(let i=0;i<7;i++){
      const a=i*2.399,r=0.013;
      const geometry=new T.OctahedronGeometry(0.02-i*0.0007).scale(1,0.84,0.7)
        .rotateY(a).translate(Math.cos(a)*r,0.376+i*0.014,Math.sin(a)*r);
      buds.push([geometry,[0x8265a7,0xa681c4,0x946eb0][i%3]]);
    }
    const blooms=K.juntar(buds),lavenderMat=new T.MeshLambertMaterial({vertexColors:true});
    const lavender=(x,z)=>{
      const plant=K.group(x,0,z);
      if(x===14&&z===2.4)plant.name='Vaso de lavanda';
      const fit={parent:plant,cast:false};
      K.add(lavenderPot,terracotta,0,0,0,{parent:plant});
      K.cyl(0.163,0.154,0.023,soil,0,0.258,0,fit,12);
      const stems=[],foliage=[];
      for(let k=0;k<26;k++){
        const a=R()*6.28,r=R()*0.17,s=0.8+R()*0.5,px=(R()-0.5)*0.4,pz=(R()-0.5)*0.4;
        const dx=Math.cos(a)*r,dz=Math.sin(a)*r;
        stems.push([dx,0.274,dz,0,[1,s,1],px,pz]);
        foliage.push([dx+pz*0.159,0.274+s*0.18,dz-px*0.159,a,0.78,0.34,pz+0.6]);
      }
      K.inst(lavenderStem,leafMaterial[0],stems,fit).receiveShadow=false;
      K.inst(blooms,lavenderMat,stems,fit).receiveShadow=false;
      K.inst(lavenderLeaves,leafMaterial[1],foliage,fit).receiveShadow=false;
      K.colR(x,z,0.2);
    };
    [[-7.6,-5.6],[5.2,-5.6],[-7.6,-0.8],[-14,3],[-14,5.6],[8.2,9.5],[-8.6,9.5],[14,0.2],[14,2.4]].forEach(([x,z])=>lavender(x,z));

    // ------------------------------------------------------------ bufê de antepasti e mesa de doces junto à fachada
    {
      const makeBuffet=(x,name)=>{
        const table=K.group(x,0,-9.25);
        table.name=name;
        const fit={parent:table,cast:false};
        K.add(MIRA_BEVELED_PANEL(T,3.59,0.057,0.82,0.027),linen,0,0.86,0,{parent:table});
        const fabric=K.mat(0xeee3d1,{roughness:0.92,side:T.DoubleSide});
        const hem=K.mat(0x889775,{roughness:0.88,side:T.DoubleSide});
        for(const [length,offset,axis,sign] of [[3.58,0.401,false,1],[3.58,0.399,false,-1],[0.81,1.783,true,-1],[0.81,1.783,true,1]]){
          const cloth=(height,top,material,rows,lift=0)=>{
            const g=new T.PlaneGeometry(length,height,Math.ceil(length*14),rows),pos=g.attributes.position;
            for(let k=0;k<pos.count;k++){
              const x=pos.getX(k),y=pos.getY(k)+top-height/2,v=1-y/0.828,wave=Math.sin(x*40+sign*0.8);
              const d=offset+lift+Math.max(0,v)*(0.019+0.022*wave);
              if(axis)pos.setXYZ(k,sign*d,y,x);else pos.setXYZ(k,x,y,sign*d);
            }
            g.computeVertexNormals();
            K.add(g,material,0,0,0,fit);
          };
          cloth(0.741,0.833,fabric,5);
          cloth(0.049,0.824,hem,1,0.012);
        }
        K.col(x-1.8,-9.7,x+1.8,-8.8);
        return table;
      };
      const savoury=makeBuffet(-4.6,'Bufê de antepastos');
      const sweets=makeBuffet(4.6,'Mesa de doces toscanos');
      const saltyFit={parent:savoury,cast:false},sweetFit={parent:sweets,cast:false};
      const platter=new T.LatheGeometry([[0,0],[0.121,0],[0.146,0.009],[0.153,0.022],[0.146,0.025],
        [0.122,0.014],[0,0.012]].map(p=>new T.Vector2(...p)),16);
      const ceramic=K.mat(0xf1e3ca,{roughness:0.53});
      const board=MIRA_BEVELED_PANEL(T,0.408,0.036,0.332,0.042);
      const rind=K.mat(0xbc9350,{roughness:0.88,emissive:0xbc9350,emissiveIntensity:0.07});
      const curd=K.mat(0xe8ca81,{roughness:0.82,emissive:0xe8ca81,emissiveIntensity:0.10});
      const cheese=(radius,first,last,thickness)=>{
        const section=new T.Shape();
        section.moveTo(0,0);section.absarc(0,0,radius,first,last,false);section.lineTo(0,0);section.closePath();
        return new T.ExtrudeGeometry(section,{depth:thickness,bevelEnabled:true,bevelSegments:1,
          bevelSize:0.008,bevelThickness:0.008,curveSegments:10}).rotateX(-Math.PI/2);
      };
      const wheels=K.group(-1.41,0.893,-0.051,0,savoury);
      wheels.name='Pecorino cortado';
      const cheeseFit={parent:wheels,cast:false};
      const part=cheese(0.157,0.42,Math.PI*2-0.31,0.116),slice=cheese(0.132,0.01,0.57,0.09);
      for(let k=0;k<3;k++){
        K.add(board,oakL,k*0.48,0,0,cheeseFit);
        K.add(part,[curd,rind],k*0.48-0.032,0.029,-0.018,{...cheeseFit,ry:0.90+k*0.42});
        K.add(slice,[curd,K.mat(0xd1ac63,{roughness:0.82})],k*0.48+0.09,0.028,0.092,{...cheeseFit,ry:-0.69});
      }
      const carving=K.group(0.138,0.905,0.022,0.19,savoury);
      const hamFit={parent:carving,cast:false};
      K.add(MIRA_BEVELED_PANEL(T,0.647,0.054,0.297,0.041),chestnut,0,0,0,hamFit);
      K.box(0.143,0.236,0.129,oakDark,0.207,0.125,0,hamFit);
      for(const [y,radius] of [[0.09,0.089],[0.18,0.061]])
        K.torus(radius,0.014,K.iron,0.216,y,0,{...hamFit,ry:Math.PI/2},5,14);
      const cured=K.mat(0x890f22,{roughness:0.46,emissive:0x890f22,emissiveIntensity:0.10});
      const ham=new T.LatheGeometry([[0,0],[0.077,0],[0.106,0.048],[0.141,0.151],[0.127,0.233],[0.061,0.346],
        [0.041,0.394],[0,0.415]].map(p=>new T.Vector2(...p)),18).rotateZ(-Math.PI/2);
      K.add(ham,K.mat(0xad6844,{roughness:0.79}),-0.275,0.126,0,hamFit);
      K.cyl(0.079,0.078,0.009,K.mat(0xe9b58b),-0.279,0.126,0,{...hamFit,rz:-Math.PI/2},15);
      K.cyl(0.065,0.067,0.009,cured,-0.286,0.126,0,{...hamFit,rz:-Math.PI/2},15);
      const loaves=new T.SphereGeometry(0.081,12,7).scale(1.67,0.687,0.78);
      const crust=K.mat(0xb8753e,{roughness:0.91,emissive:0xb8753e,emissiveIntensity:0.07});
      const flour=K.mat(0xe2c09a,{roughness:0.92});
      for(let k=0;k<5;k++){
        const g=K.group(0.97+(k%2)*0.17,0.922,-0.23+k*0.119,R(),savoury);
        K.add(loaves,crust,0,0,0,{parent:g,cast:false});
        for(const x of [-0.058,0,0.058]) K.add(new T.SphereGeometry(0.016,6,4).scale(0.53,0.22,1.75),
          flour,x,0.053-Math.abs(x)*0.22,0,{parent:g,cast:false,ry:0.42});
      }
      K.add(platter,ceramic,1.57,0.889,0.095,saltyFit);
      const grapes=[[],[]],truss=[];
      for(let k=0;k<27;k++){
        const a=k*2.399,r=0.109*Math.sqrt(k/27);
        grapes[k%2].push([1.568+Math.cos(a)*r,0.916+0.036*(1-r/0.109)+0.009*(k%3),0.095+Math.sin(a)*r,0,0.79+hs(k,77)*0.37]);
      }
      for(const [i,col] of [0x643554,0x452940].entries())K.inst(new T.SphereGeometry(0.025,7,5),K.mat(col,{roughness:0.63}),
        grapes[i],saltyFit);
      for(let k=0;k<4;k++){
        const x=-1+k*0.6,z=0.271;
        K.add(platter,ceramic,x,0.891,z,saltyFit);
        for(let j=0;j<5;j++)truss.push([
          MIRA_BEVELED_PANEL(T,0.061,0.022,0.038,0.007).rotateY(j*1.2).translate(x+Math.cos(j)*0.067,0.919,z+Math.sin(j)*0.066),
          [0x963e36,0xe3c77c,0x5a6434,0xe9dcbb][(j+k)%4],
        ]);
      }
      K.merge(truss,K.vcol({roughness:0.78}),saltyFit);

      const stage=new T.LatheGeometry([[0,0],[0.082,0],[0.093,0.013],[0.024,0.038],[0.018,0.135],[0.164,0.142],
        [0.179,0.155],[0.177,0.168],[0.161,0.158],[0,0.153]].map(p=>new T.Vector2(...p)),16);
      const pastry=K.group(-0.49,0.891,-0.051,0,sweets);
      pastry.name='Cannoli e cantucci';
      const shell=new T.LatheGeometry([[0.015,-0.062],[0.020,-0.062],[0.024,-0.045],[0.023,0.047],[0.019,0.062],
        [0.014,0.061],[0.018,0.044],[0.016,-0.042],[0.015,-0.062]].map(p=>new T.Vector2(...p)),10).rotateZ(Math.PI/2);
      const honeyPastry=K.mat(0xbf8749,{roughness:0.84}),creamPastry=K.mat(0xf1dfb5,{roughness:0.65});
      const pastryFit={parent:pastry,cast:false};
      const cannoli=[],ricotta=[],chips=[],cookies=[];
      for(let tray=0;tray<3;tray++){
        const x=-0.74+tray*0.73,scale=0.81+tray*0.14;
        K.add(stage,ceramic,x,0,0,pastryFit);
        for(let k=0;k<7;k++){
          const a=k*2.399,r=(0.049+k*0.013)*scale,sx=x+Math.cos(a)*r,sz=Math.sin(a)*r;
          if((tray+k)%3===0){
            cookies.push([sx,0.188,sz,a,scale,0,Math.PI/2]);
          } else {
            cannoli.push([sx,0.183,sz,a,scale]);
            for(const sign of [-1,1]){
              const px=sx+sign*Math.cos(a)*0.052*scale,pz=sz-sign*Math.sin(a)*0.052*scale;
              ricotta.push([px,0.183,pz,a,scale]);
              chips.push([px,0.194,pz,a,scale]);
            }
          }
        }
      }
      K.inst(shell,honeyPastry,cannoli,pastryFit);
      K.inst(new T.SphereGeometry(0.017,7,5),creamPastry,ricotta,pastryFit);
      K.inst(new T.OctahedronGeometry(0.0043),K.mat(0x67432b),chips,pastryFit);
      K.inst(MIRA_BEVELED_PANEL(T,0.068,0.091,0.023,0.015),K.mat(0xd8a770),cookies,pastryFit);
      const tart=K.group(1.018,0.893,0.104,0,sweets);
      tart.name='Crostata com treliça';
      const tartFit={parent:tart,cast:false};
      K.add(platter.clone().scale(1.43,1,1.43),ceramic,0,0,0,tartFit);
      K.lathe([[0,0],[0.175,0],[0.191,0.017],[0.18,0.058],[0.164,0.064],[0.159,0.041],[0,0.041]],
        honeyPastry,0,0.022,0,tartFit,18);
      K.cyl(0.162,0.159,0.017,K.mat(0x9a3b36,{roughness:0.45}),0,0.07,0,tartFit,16);
      const pastryStrips=[];
      for(let k=-2;k<=2;k++){
        const z=k*0.054,span=2*Math.sqrt(0.162**2-z*z);
        for(const layer of [0,1]){
          const g=MIRA_BEVELED_PANEL(T,span,0.008,0.018,0.005).translate(0,0.081+0.006*layer,z).rotateY(layer*Math.PI/2+0.47);
          pastryStrips.push([g,layer?0xdfa961:0xc89251]);
        }
      }
      K.merge(pastryStrips,K.vcol({roughness:0.78}),tartFit);
      const cups=[];
      for(let k=0;k<5;k++)cups.push([1.50-k*0.106,0.89,0.293]);
      const cordial=new T.LatheGeometry([[0,0],[0.026,0],[0.009,0.007],[0.007,0.038],[0.028,0.064],[0.028,0.105],
        [0.023,0.101],[0.020,0.069],[0,0.057]].map(p=>new T.Vector2(...p)),10);
      K.inst(cordial,K.glass,cups,sweetFit);
      K.inst(new T.CylinderGeometry(0.021,0.020,0.027,8).translate(0,0.074,0),
        K.mat(0xc58c43,{roughness:0.35}),cups,sweetFit);
      K.lathe([[0,0],[0.053,0],[0.057,0.021],[0.054,0.162],[0.037,0.201],[0.017,0.224],[0.017,0.296],
        [0.023,0.3],[0,0.3]],K.mat(0xbf8247,{roughness:0.21,metalness:0.19}),1.56,0.89,-0.148,sweetFit,13);
      K.cyl(0.018,0.018,0.034,K.mat(0x9e7549),1.56,1.203,-0.148,sweetFit,8);
      [-5.8,-4.6,-3.4,3.4,4.6,5.8].forEach(x=>K.slot(x,-8.25,x,-9.3,'bar'));
      for(const x of [-4.6,4.6])K.pool(x,-8.7,2.1,0xffc080,0.11);
    }

    // ------------------------------------------------------------ cerimônia: arco de flores, altar, cadeiras brancas, gaiola da pomba
    { const ax = 10.6, az = -7.6;
      // colunas e arco
      const arch = K.group(ax,0,az);
      arch.name = 'Arco floral da cerimônia';
      for (const s of [-1, 1]) {
        K.lathe([[0,0],[0.132,0],[0.139,0.045],[0.116,0.096],[0.084,0.13],[0.073,0.165],
          [0.062,1.86],[0.087,1.885],[0.091,1.947],[0.066,2],[0,2]],
          M.white,s*1.2,0,0,{parent:arch},12);
        K.colR(ax+s*1.2,az,0.22);
      }
      for (const [r,thickness,z] of [[1.2,0.052,0],[1.155,0.016,0.04],[1.245,0.014,0.035]])
        K.add(new T.TorusGeometry(r,thickness,5,28,Math.PI),M.white,0,2,z,{parent:arch,cast:thickness>0.02});
      const fP = [], fW = [], fB = [], fG = [];
      const pushF = (x, y, z) => { const r = R(); (r < 0.3 ? fP : r < 0.6 ? fW : r < 0.8 ? fB : fG).push([x + (R() - 0.5) * 0.18, y + (R() - 0.5) * 0.15, z + (R() - 0.5) * 0.25, R() * 6, 0.7 + R() * 0.7]); };
      for (let k = 0; k < 140; k++) { const u = R(), a = Math.PI * u; const dense = Math.abs(u - 0.5) > 0.25 ? 1 : 0.5; if (R() > dense + 0.2) continue; pushF(ax - Math.cos(a) * 1.2, 2.0 + Math.sin(a) * 1.2, az); }
      for (const s of [-1, 1]) for (let k = 0; k < 40; k++) { const y = R() < 0.6 ? 0.2 + R() * 0.7 : 1.4 + R() * 0.6; pushF(ax + s * 1.2, y, az); }
      const fgeo = rosette(0.105);
      for (const [points,base] of [[fP,0xeaa2b7],[fW,0xf9ede0],[fB,0xf3c4bc]]) {
        const material = K.mat(base,{roughness:0.85,side:T.DoubleSide});
        const position = points.map(([x,y,z,a,s],i)=>[x-ax,y,z-az,a*0.13-0.39,s,(i%5-2)*0.16,a]);
        K.inst(fgeo,material,position,{parent:arch,cast:false});
      }
      const leaf=foldedLeaf(0.11,0.043);
      K.inst(leaf,K.mat(0x6a8450,{roughness:0.88,side:T.DoubleSide}),
        fG.map(([x,y,z,a,s])=>[x-ax,y,z-az,a,s,a*0.3,a]),{parent:arch,cast:false});
      // véus de chiffon
      const chiffon = K.mat(0xfff3dd,{opacity:0.48,transparent:true,depthWrite:false,side:T.DoubleSide,roughness:0.88});
      for (const s of [-1,1]) {
        const drape = new T.PlaneGeometry(0.62,2.45,12,18), P=drape.attributes.position;
        for (let i=0;i<P.count;i++) {
          const x=P.getX(i), y=P.getY(i), v=(y+1.225)/2.45;
          P.setXYZ(i,x*(0.42+0.52*v)+s*(1-v)*0.26,y,
            Math.sin(x*36+v*2)*0.042+Math.sin(v*Math.PI)*0.11);
        }
        drape.computeVertexNormals();
        K.add(drape,chiffon,s*1.32,1.5,-0.08,{parent:arch,cast:false});
      }
      // laço de cetim na coluna esquerda (missão: cortar a fita)
      const bow = K.group(ax - 1.2, 1.45, az + 0.14);
      bow.name='Laço de cetim da cerimônia';
      const satin = K.mat(0xf0a2bb,{roughness:0.28,metalness:0.09,side:T.DoubleSide});
      for (const s of [-1,1]) {
        const loop=new T.PlaneGeometry(2,1,20,6), p=loop.attributes.position;
        for(let i=0;i<p.count;i++){
          const u=(p.getX(i)+1)/2,v=p.getY(i),a=u*2*Math.PI;
          p.setXYZ(i,s*(0.025+0.247*Math.sin(u*Math.PI)+v*0.023),0.02+0.102*Math.sin(a)+v*(0.032+0.14*Math.sin(u*Math.PI)),
            0.026+0.063*Math.sin(a)+v*0.051*Math.sin(u*Math.PI));
        }
        loop.computeVertexNormals();
        K.add(loop,satin,0,0,0,{parent:bow,cast:false});
        const tail=new T.PlaneGeometry(1,1,8,18), q=tail.attributes.position;
        for(let i=0;i<q.count;i++){
          const u=q.getX(i),t=0.5-q.getY(i);
          q.setXYZ(i,s*(0.022+t*0.13)+u*(0.072+t*0.041),
            -t*0.705+(t**14)*(1-Math.abs(u)*2)*0.042,
            0.024+Math.sin(t*5+s*0.5)*t*0.103+Math.cos(u*5)*0.028);
        }
        tail.computeVertexNormals();
        K.add(tail,satin,0,0,0,{parent:bow,cast:false});
      }
      K.add(MIRA_BEVELED_PANEL(T,0.104,0.084,0.084,0.027),satin,0,0,0.043,{parent:bow,rz:0.13});
      const bowP = bow.position.clone();
      K.tell('fita', (live) => { const fall = (e) => { bow.position.set(bowP.x + 0.25 * e, bowP.y - 1.38 * e, bowP.z + 0.35 * e); bow.rotation.set(-Math.PI / 2 * e, 0, 0.6 * e); }; if (live) K.anim(1.2, fall); else fall(1); }, () => { bow.position.copy(bowP); bow.rotation.set(0, 0, 0); });
      // Corredor de linho com bainha e pétalas curvas.
      const aisle=K.group(ax,0,-3.9);
      aisle.name='Tapete de linho do corredor';
      const runTex=K.canvasTex(64,512,(g,w,h)=>{
        g.fillStyle='#e7dfcc';g.fillRect(0,0,w,h);
        for(let y=0;y<h;y+=4){
          g.fillStyle=y%8===0?'#eee7d5':'#e3d8c6';g.fillRect(0,y,w,1);
        }
        for(const x of [3,w-7]){
          g.fillStyle='#b4945c';g.fillRect(x,0,4,h);
          g.fillStyle='#f0d6a1';g.fillRect(x+1,0,1,h);
        }
        K.grain(g,w,h,8);
      });
      const fabric=K.texMat(runTex,{roughness:.94,relief:.28,
        polygonOffset:true,polygonOffsetFactor:-1,polygonOffsetUnits:-1});
      const edgeMat=K.mat(0xb89760,{roughness:.87,emissive:0xa77b56,emissiveIntensity:.19});
      const height=(x,z)=>.016+.0022*Math.cos(z*7+x*5)+.0015*Math.sin(x*12+z*4);
      const rug=new T.BoxGeometry(1,.008,5.6,8,1,36),rv=rug.attributes.position;
      for(let i=0;i<rv.count;i++){
        const x=rv.getX(i),z=rv.getZ(i);
        rv.setY(i,rv.getY(i)>0?height(x,z):.0005);
      }
      rug.computeVertexNormals();
      K.add(rug,fabric,0,0,0,{parent:aisle,cast:false}).name='Linho com volume e ondulação rasa';
      const edge=[];
      for(const side of [-1,1]){
        const along=new T.CatmullRomCurve3(Array.from({length:28},(_,i)=>{
          const z=-2.796+i*5.592/27;
          return new T.Vector3(side*.482,height(side*.482,z)+.001,z);
        }));
        edge.push([new T.TubeGeometry(along,54,.0027,5,false),0xc6a276]);
      }
      const stitches=[];
      for(const side of [-1,1])for(let i=0;i<43;i++){
        const x=-.476+i*.952/42,z=side*2.797;
        stitches.push([x,height(x,z)+.001,z,0,1]);
      }
      K.merge(edge,K.vcol({roughness:.89,emissive:0xa77b56,emissiveIntensity:.19}),
        {parent:aisle,cast:false}).name='Dois cordões que fecham a bainha';
      K.inst(new T.BoxGeometry(.003,.0023,.011),edgeMat,stitches,{parent:aisle,cast:false})
        .name='Oitenta e seis pontos nos remates do linho';

      const petal=new T.PlaneGeometry(.051,.064,4,5).rotateX(-Math.PI/2),leaves=petal.attributes.position;
      for(let i=0;i<leaves.count;i++){
        const x=leaves.getX(i),z=leaves.getZ(i),u=(z+.032)/.064,v=x/.0255;
        const spread=.22+.77*Math.sin(Math.PI*(.88*u+.03));
        leaves.setXYZ(i,x*spread,.0015+.006*v*v+.012*u**3-.002*Math.sin(u*Math.PI),z);
      }
      petal.computeVertexNormals();
      const drops=[[],[],[]];
      for(let k=0;k<160;k++){
        const x=(R()-.5)*1.3,z=-2.7+R()*5.4,angle=R()*6;
        const y=Math.abs(x)<=.500?height(x,z):.0008;
        drops[k%3].push([x,y,z,angle,.76+.38*hs(k+1,21)]);
      }
      const petalColors=[0xe49aa4,0xe6b1ad,0xc36578];
      for(const [i,pet] of drops.entries()){
        const finish=K.mat(petalColors[i],{roughness:.83,side:T.DoubleSide,
          emissive:petalColors[i],emissiveIntensity:.16});
        K.inst(petal,finish,pet,{parent:aisle,cast:false}).name='Pétalas curvas da família '+(i+1);
      }
      // altar com toalha, velas e o estojo das alianças (missão)
      const altar = K.group(ax,0,-6.8);
      altar.name='Altar de madeira e linho';
      K.add(MIRA_BEVELED_PANEL(T,0.96,0.052,0.47,0.02),oakL,0,0.814,0,{parent:altar});
      for(const x of [-0.393,0.393]) for(const z of [-0.17,0.17])
        K.lathe([[0,0],[0.039,0],[0.038,0.076],[0.028,0.12],[0.033,0.63],[0.052,0.717],[0.049,0.79],[0,0.79]],
          chestnut,x,0,z,{parent:altar},8);
      const runner=new T.PlaneGeometry(0.55,1.08,12,22), rp=runner.attributes.position;
      for(let i=0;i<rp.count;i++){
        const x=rp.getX(i),s=rp.getY(i),drop=Math.max(0,Math.abs(s)-0.237);
        rp.setXYZ(i,x,0.849-drop,Math.sign(s)*Math.min(0.237,Math.abs(s))+drop*Math.sign(s)*Math.cos(x*35)*0.075);
      }
      runner.computeVertexNormals();
      K.add(runner,K.mat(0xf4e9d5,{side:T.DoubleSide,roughness:0.88}),0,0,0,{parent:altar,cast:false});
      K.col(ax - 0.47, -7.03, ax + 0.47, -6.57);
      const altarFlames = [];
      for (const s of [-1,1]) {
        K.lathe([[0,0],[0.061,0],[0.062,0.012],[0.049,0.026],[0.019,0.038],[0.014,0.122],
          [0.035,0.128],[0.039,0.147],[0.033,0.148],[0.027,0.133],[0,0.131]],K.brass,s*0.334,0.84,-0.05,
          {parent:altar,cast:false},12);
        K.lathe([[0,0],[0.028,0],[0.028,0.213],[0.027,0.218],[0.021,0.215],[0,0.212]],
          M.candle,s*0.334,0.975,-0.05,{parent:altar,cast:false},10);
        K.cyl(0.002,0.002,0.013,K.iron,s*0.334,1.192,-0.05,{parent:altar,cast:false},5);
        altarFlames.push(K.flame(ax+s*0.334,1.196,-6.85,0.019));
      }
      K.add(MIRA_BEVELED_PANEL(T,0.278,0.062,0.211,0.037),linen,0,0.869,0.05,{parent:altar});
      const box=K.group(0,0.9,0.05,0,altar);
      box.name='Estojo de veludo das alianças';
      const velvet=K.mat(0x243c5f,{roughness:0.9});
      const lining=K.mat(0xae777c,{roughness:0.94});
      K.add(MIRA_BEVELED_PANEL(T,0.128,0.048,0.107,0.018),velvet,0,0.023,0,{parent:box});
      for(const z of [-0.027,0.028]){
        K.add(MIRA_BEVELED_PANEL(T,0.106,0.016,0.043,0.011),lining,0,0.053,z,{parent:box,cast:false});
      }
      const lid=K.group(0,0.047,-0.055,0,box);
      lid.name='Tampa articulada do estojo';
      K.add(MIRA_BEVELED_PANEL(T,0.129,0.033,0.109,0.020),velvet,0,0.019,0.054,{parent:lid});
      K.add(MIRA_BEVELED_PANEL(T,0.105,0.006,0.085,0.011),lining,0,0.0005,0.053,{parent:lid,cast:false});
      K.cyl(0.005,0.005,0.087,K.brass,0,0.047,-0.057,{parent:box,rz:Math.PI/2,cast:false},8);
      const rings=[[-0.029,0.022],[0.028,0.017]].map(([x,r],i)=>{
        const ring=K.torus(r,0.0037,K.gold,x,0.07,0.001,{parent:box,rx:0.17,cast:false},6,18);
        ring.name='Aliança '+(i+1);
        return ring;
      });
      const ringHalo = K.halo(ax, 1.05, -6.72, 0.35, 0xff2030, 1.4); ringHalo.visible = false;
      K.tell('alianca', (live) => { rings.forEach(r => r.material = K.iron); ringHalo.visible = true; altarFlames.forEach(f => f.visible = false); if (live) K.anim(0.8, e => lid.rotation.x = -1.9 * e); else lid.rotation.x = -1.9; }, () => { rings.forEach(r => r.material = K.gold); ringHalo.visible = false; altarFlames.forEach(f => f.visible = true); lid.rotation.x = 0; });
      K.plight(ax, 2.6, -6.2, 0xffd0a0, 1.2, 7);
      // Cadeiras dobráveis e lanternas baixas de corredor
      const seating=K.group(0,0,0);
      seating.name='Cadeiras dobráveis da cerimônia';
      const chairParts=[];
      const timber=(w,h,d,x,y,z,color,rx=0)=>chairParts.push([
        new T.BoxGeometry(w,h,d).rotateX(rx).translate(x,y,z),color,
      ]);
      const frameCol=0xe4d5bc,panelCol=0xf7edd9;
      for(const x of [-0.174,0.174]){
        timber(0.033,0.532,0.035,x,0.251,-0.029,frameCol,-0.48);
        timber(0.039,0.500,0.041,x,0.242,0.091,frameCol,0.47);
        timber(0.04,0.56,0.037,x,0.724,0.176,frameCol,0.047);
        timber(0.039,0.059,0.054,x,0.431,0.059,0x9b8e7a,0);
      }
      timber(0.398,0.039,0.024,0,0.174,-0.109,frameCol);
      timber(0.377,0.043,0.033,0,0.331,0.154,frameCol);
      timber(0.409,0.034,0.043,0,0.978,0.186,panelCol);
      timber(0.349,0.101,0.03,0,0.868,0.181,panelCol,0.06);
      timber(0.351,0.09,0.03,0,0.739,0.176,panelCol,0.06);
      timber(0.346,0.074,0.031,0,0.633,0.171,panelCol,0.06);
      timber(0.4,0.032,0.373,0,0.444,-0.015,panelCol,0);
      timber(0.358,0.026,0.32,0,0.468,-0.026,0xd2c6ac);
      const placement=[],bows=[];
      const rowsZ=[-5.3,-4.45,-3.6,-2.75,-1.9],colsX=[7.6,8.3,9,9.7,11.5,12.2,12.9,13.6];
      rowsZ.forEach((z,ri)=>colsX.forEach((x,ci)=>{
        placement.push([x,0,z]);
        if(ci===3||ci===4) bows.push([x+(ci===3?0.164:-0.164),0.819,z+0.205,0,1,0,ci===3?-0.36:0.36]);
        if((ri<2&&ci%2===0)||(ri===3&&(ci===1||ci===6)))K.slot(x,z,x,z-1,'sit');
      }));
      const seat=K.inst(K.juntar(chairParts),new T.MeshLambertMaterial({vertexColors:true}),placement,{parent:seating});
      seat.name='Quarenta cadeiras com dobradiças';
      const ribbon=[];
      for(const side of [-1,1]){
        const flap=new T.SphereGeometry(0.052,7,5).scale(1.37,0.72,0.38).rotateZ(side*0.35).translate(side*0.051,0.014,0);
        ribbon.push([flap,0xd39aa4]);
        const end=new T.PlaneGeometry(0.039,0.133,3,5);
        const p=end.attributes.position;
        for(let i=0;i<p.count;i++){
          const u=p.getX(i),v=0.0665-p.getY(i);
          p.setXYZ(i,side*(0.019+v*0.21)+u,-0.012-v,0.009+Math.sin(v*45)*0.013);
        }
        end.computeVertexNormals();
        ribbon.push([end,0xcd8c99]);
      }
      ribbon.push([new T.SphereGeometry(0.024,7,4).scale(0.87,1,0.69),0xdca8af]);
      K.inst(K.juntar(ribbon),K.vcol({roughness:0.76,side:T.DoubleSide}),bows,{parent:seating,cast:false});
      K.col(7.3,-5.55,10,-1.65);K.col(11.2,-5.55,13.9,-1.65);
      const jars=K.group(0,0,0);
      jars.name='Lanternas suspensas do corredor';
      const jarFit={parent:jars,cast:false};
      const glassJar=turned([[0,0],[0.039,0],[0.047,0.017],[0.043,0.086],[0.038,0.104],[0.041,0.117],
        [0.034,0.117],[0.028,0.098],[0.036,0.018],[0,0.014]],11);
      const bottleGlass=K.mat(0xd4d7bc,{transparent:true,opacity:0.22,roughness:0.24,depthWrite:false,side:T.DoubleSide});
      for(const z of [-5,-3.2,-1.4])for(const side of [-1,1]){
        const x=ax+side*0.58,hook=new T.CatmullRomCurve3([[x,0.029,z],[x,1.24,z],[x-side*0.076,1.375,z],
          [x-side*0.171,1.345,z],[x-side*0.213,1.27,z]].map(p=>new T.Vector3(...p)));
        K.add(new T.TubeGeometry(hook,20,0.008,5),K.iron,0,0,0,jarFit);
        const jarX=x-side*0.204;
        K.add(glassJar,bottleGlass,jarX,1.081,z,jarFit);
        K.torus(0.044,0.005,K.iron,jarX,1.184,z,{...jarFit,rx:Math.PI/2},4,11);
        K.add(new T.TorusGeometry(0.047,0.004,4,10,Math.PI).scale(1,1.73,1),
          K.iron,jarX,1.183,z,jarFit);
        K.cyl(0.022,0.023,0.039,M.candle,jarX,1.115,z,jarFit,8);
        K.flame(jarX,1.135,z,0.014,0xffbf62,jars);
      }
      // sebe de roseiras atrás do arco
      const hedge=K.group(0,0,0);
      hedge.name='Sebe de roseiras da cerimônia';
      const bases=[],hedgeLeaves=[[],[]],roses=[];
      for(let k=0;k<40;k++){
        const x=7.2+R()*7.2,y=0.35+R()*0.3,z=-9.7+R()*0.5,a=R()*6,s=0.8+R()*0.5;
        bases.push([x,y,z,a,[s,s*0.83,s]]);
        for(let j=0;j<13;j++){
          const azimuth=a+j*2.399,r=0.19+0.12*hs(k,j),elevation=(hs(j,k+61)-0.45)*0.39;
          hedgeLeaves[j%2].push([x+Math.cos(azimuth)*r*s,y+elevation*s,z+Math.sin(azimuth)*r*s,
            azimuth/2,s*(0.77+hs(k+4,j)*0.47),Math.sin(azimuth)*0.62,azimuth]);
        }
      }
      K.inst(new T.SphereGeometry(0.286,8,5),K.mat(0x34512f,{roughness:0.94}),bases,{parent:hedge});
      for(let i=0;i<2;i++) K.inst(foldedLeaf(0.124,0.059),
        K.mat(i?0x5c7843:0x4b673b,{roughness:0.87,side:T.DoubleSide}),
        hedgeLeaves[i],{parent:hedge,cast:false});
      for(let k=0;k<70;k++) roses.push([7.2+R()*7.2,0.5+R()*0.45,-9.45+R()*0.35,
        Math.sin(k)*0.53,0.7+R()*0.5,-0.32,hs(k,57)*6.28]);
      K.inst(rosette(0.079),K.mat(0xf6dad3,{roughness:0.89,side:T.DoubleSide}),roses,{parent:hedge,cast:false});
      K.col(7.0, -10, 14.5, -9.3);
      // gaiola branca com a pomba (missão)
      const cx = 13.2, cz = -7.3;
      const cage = K.group(cx, 1.0, cz);
      cage.name='Gaiola da pomba';
      K.lathe([[0,-1],[0.208,-1],[0.216,-0.97],[0.185,-0.93],[0.084,-0.8],[0.07,-0.64],
        [0.073,-0.27],[0.105,-0.22],[0.075,-0.17],[0.082,-0.1],[0.18,-0.049],[0.185,-0.004],[0,-0.004]],
        white,0,0,0,{parent:cage},14);
      K.lathe([[0,-0.012],[0.231,-0.012],[0.252,0.006],[0.252,0.027],[0.238,0.046],[0.224,0.046],
        [0.215,0.019],[0,0.019]],white,0,0,0,{parent:cage},24);
      const wires=[];
      for (let i=0;i<24;i++) {
        const a=i/24*Math.PI*2, x=Math.sin(a), z=Math.cos(a), points=[];
        const doorOpening=z>0.69;
        points.push(new T.Vector3(x*0.226,doorOpening?0.367:0.04,z*0.226));
        for(let k=0;k<=7;k++){
          const s=k/7*Math.PI/2;
          points.push(new T.Vector3(x*0.226*Math.cos(s),0.41+Math.sin(s)*0.223,z*0.226*Math.cos(s)));
        }
        wires.push([new T.TubeGeometry(new T.CatmullRomCurve3(points),12,0.0042,4,false),0xf3e1cd]);
      }
      K.merge(wires,K.vcol({roughness:0.62,metalness:0.22}),{parent:cage,cast:false});
      for(const [r,y] of [[0.225,0.408],[0.218,0.457],[0.174,0.547],[0.036,0.631]])
        K.torus(r,0.006,white,0,y,0,{parent:cage,rx:Math.PI/2,cast:false},5,24);
      K.torus(0.043,0.006,K.brass,0,0.673,0,{parent:cage,cast:false},5,16);
      K.cyl(0.014,0.014,0.359,chestnut,0,0.115,0,{parent:cage,rz:Math.PI/2,cast:false},8);
      const door=K.group(-0.16,0.057,0.164,0,cage);
      door.name='Portinhola da gaiola';
      const doorFrame=[new T.Vector3(0,0,0),new T.Vector3(0.32,0,0),
        new T.Vector3(0.32,0.282,0),new T.Vector3(0.265,0.31,0),
        new T.Vector3(0.055,0.31,0),new T.Vector3(0,0.282,0)];
      K.add(new T.TubeGeometry(new T.CatmullRomCurve3(doorFrame,true,'centripetal'),26,0.0065,5,true),
        white,0,0,0,{parent:door,cast:false});
      for(let k=1;k<=6;k++) K.cyl(0.004,0.004,0.305,white,k*0.32/7,0.152,0,{parent:door,cast:false},5);
      K.box(0.04,0.022,0.012,K.brass,0.295,0.173,0.008,{parent:door,cast:false});
      for(const y of [0.055,0.251]) K.cyl(0.012,0.012,0.04,K.brass,0,y,0,{parent:door,cast:false},7);
      const cageFlowers=Array.from({length:10},(_,i)=>{
        const a=i*0.63;
        return [Math.cos(a)*0.239,0.024,Math.sin(a)*0.239,Math.PI/2-a,0.74,0.46,a];
      });
      K.inst(rosette(0.062),K.mat(0xd99daf,{roughness:0.92,side:T.DoubleSide}),cageFlowers,{parent:cage,cast:false});
      K.colR(cx, cz, 0.3);
      const dove=K.group(cx,1.165,cz);
      dove.name='Pomba branca da cerimônia';
      const dWhite=K.mat(0xffeee1,{roughness:0.68,emissive:0xe8cdd3,emissiveIntensity:0.16});
      const plume=K.mat(0xfbf2df,{roughness:0.77,side:T.DoubleSide});
      K.add(new T.SphereGeometry(0.065,12,8).scale(1.64,1,1),dWhite,0,0.005,0,{parent:dove});
      K.add(new T.SphereGeometry(0.043,10,7).scale(0.91,1.31,0.92),dWhite,0.062,0.043,0,{parent:dove});
      K.sphere(0.036,dWhite,0.103,0.061,0,{parent:dove},10,7);
      K.cone(0.011,0.026,K.mat(0xcd8866),0.146,0.053,0,{parent:dove,rz:-Math.PI/2,cast:false},6);
      for(const side of [-1,1]){
        K.sphere(0.0058,K.iron,0.118,0.071,side*0.029,{parent:dove,cast:false},7,4);
        K.cyl(0.003,0.004,0.055,K.mat(0xc58879),-0.021,-0.039,side*0.025,{parent:dove,cast:false},5);
      }
      const feather=new T.SphereGeometry(1,7,4).scale(0.096,0.008,0.018).translate(-0.064,0,0);
      const tail=Array.from({length:6},(_,i)=>[feather.clone().rotateY((i-2.5)*0.17).translate(-0.076,0.003,0),0xe6dccf]);
      K.merge(tail,K.vcol({roughness:0.78}),{parent:dove,cast:false});
      const wings=[-1,1].map(side=>{
        const wing=K.group(-0.018,0.024,side*0.039,0,dove);
        wing.name=side<0?'Asa esquerda da pomba':'Asa direita da pomba';
        K.add(new T.SphereGeometry(0.059,8,6).scale(1.17,0.32,1.68),plume,-0.017,0.008,side*0.061,{parent:wing,cast:false});
        const quills=[];
        for(let i=0;i<7;i++) {
          const u=i/6, quill=new T.SphereGeometry(1,7,4)
            .scale(0.056-0.016*u,0.007,0.091-0.027*u)
            .rotateY(side*(0.39+u*0.57)).translate(-0.004-u*0.093,-0.014,side*(0.128-u*0.071));
          quills.push([quill,i%2?0xfff2df:0xe8dfd1]);
        }
        K.merge(quills,K.vcol({roughness:0.83}),{parent:wing,cast:false});
        return wing;
      });
      let flying=false,flyT=0;
      const doveGlow=K.halo(0,0,0,0.45,0xfff4e0,0.9,dove);
      doveGlow.visible=false;
      const perch = t => {
        dove.position.set(cx,1.169+Math.abs(Math.sin(t*2))*0.006,cz);
        dove.rotation.set(0,-0.76+Math.sin(t*0.7)*0.38,0);
        dove.scale.setScalar(0.78);
        wings.forEach((w,i)=>w.rotation.set((i?-1:1)*0.19,(i?-1:1)*-1.01,0));
      };
      K.tick((dt,t)=>{
        if(!flying){perch(t);return;}
        flyT+=dt;
        if(flyT<0.34){
          const u=flyT/0.34;
          dove.position.set(cx,1.169+0.125*u,cz+0.46*u);
          dove.rotation.set(0,-Math.PI/2,-0.18*u);
          dove.scale.setScalar(0.78);
          return;
        }
        const flight=flyT-0.34, a=flight*0.75;
        const rise=Math.min(1,flight/2);
        dove.position.set(cx+(ax-cx+Math.cos(a)*3.2)*rise,1.294+rise*(4.43+Math.sin(a*2)*0.28),
          cz+0.46+(-5.0-cz-0.46+Math.sin(a)*2.6)*rise);
        dove.rotation.set(0,-Math.PI/2-a,0.18*rise);
        dove.scale.setScalar(0.78+Math.min(1,flight*3)*1.02);
        wings.forEach((w,i)=>w.rotation.set((i?-1:1)*Math.sin(t*16)*0.92,0,0));
      });
      K.tell('pomba',live=>{
        doveGlow.visible=true;flying=true;flyT=live?0:3;door.rotation.y=-1.56;
      },()=>{
        doveGlow.visible=false;flying=false;flyT=0;door.rotation.y=0;perch(0);
      });
      // cordões de luz sobre a cerimônia
      K.bulbs([ax - 1.2, 2.6, az], [7.2, 2.4, -1.2], 12, 0.4); K.bulbs([ax + 1.2, 2.6, az], [14.2, 2.4, -1.2], 12, 0.4);
      const supportProfile=[[0,0],[.065,0],[.063,.11],[.054,.19],[.054,.72],
        [.052,1.54],[.046,2.23],[.055,2.285],[.055,2.42],[.042,2.48],[0,2.50]];
      const socket=turned(supportProfile,8);
      for(const [x,z] of [[7.2,-1.2],[14.2,-1.2]]){
        const post=K.group(x,0,z);
        post.name='Poste de castanheiro para cordão';
        const fit={parent:post,cast:false};
        K.add(socket,chestnut,0,0,0,fit);
        K.add(MIRA_BEVELED_PANEL(T,.176,.065,.174,.012),travertD,0,.038,0,fit).name='Sapata de pedra';
        for(const y of [.17,2.323])K.torus(.054,.005,K.iron,0,y,0,{...fit,rx:Math.PI/2},4,11);
        K.torus(.032,.005,K.brass,0,2.40,0,fit,5,13).name='Olhal na altura do cabo';
        K.colR(x,z,.12);
      }
      // vagas: quem está em pé atrás das cadeiras e para foto no arco
      [[8.2, -0.9], [9.2, -0.8], [12.2, -0.9], [13.2, -0.8]].forEach(([x, z]) => K.slot(x, z, ax, az, 'talk'));
      K.slot(9.6, -6.6, ax, az, 'selfie');
    }

    // ------------------------------------------------------------ cavalete com o mapa de mesas (missão)
    { const ex = 6.0, ez = -0.9, g = K.group(ex, 0, ez, -0.15);
      g.name='Cavalete dos lugares';
      const mounting={parent:g,cast:false};
      const strut=MIRA_BEVELED_PANEL(T,0.064,1.9,0.064,0.019);
      for(const s of [-1,1]){
        K.add(strut,oakL,s*0.38,0.945,0.05,{...mounting,rz:s*0.25});
        K.box(0.08,0.031,0.083,K.iron,s*0.607,0.026,0.05,mounting);
      }
      K.add(strut,chestnut,0,0.9,-0.159,{...mounting,rx:0.25});
      K.add(MIRA_BEVELED_PANEL(T,0.985,0.055,0.153,0.021),chestnut,0,0.633,0.10,{parent:g});
      K.cyl(0.017,0.017,0.886,K.brass,0,0.654,-0.033,{...mounting,rz:Math.PI/2},7);
      const mapT = K.canvasTex(320, 420, (gg, w, h) => { gg.fillStyle = '#f6f1e4'; gg.fillRect(0, 0, w, h); gg.strokeStyle = '#9aa58a'; gg.lineWidth = 8; gg.strokeRect(10, 10, w - 20, h - 20); gg.fillStyle = '#6a8450'; gg.textAlign = 'center'; gg.font = 'italic 700 42px Georgia'; gg.fillText('Tavoli', w / 2, 66); const nm = ['Chianti', 'Siena', 'Lucca', 'Pisa', 'Arezzo', 'Volterra']; nm.forEach((n, i) => { const x = 30 + (i % 2) * 140, y = 100 + Math.floor(i / 2) * 100; gg.fillStyle = '#efe6d0'; gg.fillRect(x, y, 120, 84); gg.fillStyle = '#6a8450'; gg.font = '700 20px Georgia'; gg.fillText(n, x + 60, y + 22); gg.fillStyle = '#8a7a64'; for (let k = 0; k < 4; k++) gg.fillRect(x + 16, y + 34 + k * 11, 70 + (k * 13) % 20, 3); }); gg.fillStyle = '#e0a0a8'; gg.beginPath(); gg.arc(w / 2, 395, 8, 0, 7); gg.fill(); });
      K.add(MIRA_BEVELED_PANEL(T,0.939,1.182,0.047,0.028),oakL,0,1.255,0.088,{parent:g});
      for(const sign of [-1,1]){
        K.box(0.024,1.153,0.022,chestnut,sign*0.451,1.255,0.114,mounting);
        K.box(0.885,0.025,0.022,chestnut,0,1.255+sign*0.571,0.114,mounting);
        K.box(0.012,1.131,0.011,K.brass,sign*0.429,1.255,0.12,mounting);
      }
      K.add(new T.PlaneGeometry(0.84,1.1),K.texMat(mapT,{roughness:0.9}),0,1.25,0.124,mounting);
      const card=K.group(0.12,0.98,0.146,0,g);
      card.name='Cartão removível do mapa';
      const paper=K.signTex('Arezzo', {color:'#493625',bg:'#f3e6c6',size:55,w:256,h:128});
      const cardFace=K.add(MIRA_BEVELED_PANEL(T,0.254,0.164,0.012,0.012),
        K.mat(0xd8c49b,{roughness:0.85}),0,0,0,{parent:card,cast:false});
      const ink=K.add(new T.PlaneGeometry(0.232,0.143),K.texMat(paper,{roughness:0.94,side:T.DoubleSide}),
        0,0,0.013,{parent:card,cast:false});
      for(const x of [-0.109,0.108]) K.sphere(0.009,K.brass,x,0.064,0.014,{parent:card,cast:false},6,5);
      const decor=rosette(0.074);
      for(let k=0;k<6;k++) K.add(decor,K.mat(k%2?0xf9efdb:0xe8a5aa,{roughness:0.82,side:T.DoubleSide}),
        -0.41+k*0.164,1.825+Math.sin(k*0.62)*0.045,0.118,{...mounting,rx:-0.2,rz:k*0.44});
      K.colR(ex, ez, 0.4);
      const normalPaper=cardFace.material,normalInk=ink.material;
      const marked=K.signTex('Arezzo',{color:'#fff2dd',bg:'#9a2b41',size:55,w:256,h:128});
      const markedInk=new T.MeshBasicMaterial({map:marked,side:T.DoubleSide});
      K.tell('cartao',live=>{
        cardFace.material=K.glow(0xe0283a,1.2);ink.material=markedInk;
        const turn=e=>{
          card.rotation.set(0,e*Math.PI*2,e*0.25);
          card.scale.setScalar(1+e*0.4);
          card.position.z=0.162+Math.sin(e*Math.PI)*0.245;
        };
        if(live)K.anim(0.8,turn);else turn(1);
      },()=>{
        cardFace.material=normalPaper;ink.material=normalInk;card.rotation.set(0,0,0);
        card.scale.setScalar(1);card.position.z=0.146;
      });
    }

    // ------------------------------------------------------------ pista de dança de madeira, postes com luzes, acordeão
    { const woodTex = K.canvasTex(512, 512, (g, w, h) => { for (let j = 0; j < 16; j++) { let x = -R() * 120; while (x < w) { const L = 120 + R() * 160; g.fillStyle = sh('#b07a48', -20 + R() * 30); g.fillRect(x, j * 32, L, 31); g.fillStyle = 'rgba(60,30,10,.35)'; g.fillRect(x, j * 32 + 31, L, 1); g.fillRect(x + L - 1, j * 32, 1, 32); for (let k = 0; k < 5; k++) { g.fillStyle = 'rgba(80,40,20,.15)'; g.fillRect(x, j * 32 + 5 + k * 5, L, 1); } x += L; } } K.grain(g, w, h, 10); }, [2, 1.6]);
      const dance=K.group(0,0,3.9);
      dance.name='Pista de dança em madeira';
      const floor={parent:dance,cast:false};
      K.box(6.0,0.051,4.6,K.texMat(woodTex,{relief:0.24,roughness:0.55,metalness:0.028,envMapIntensity:0.51}),
        0,0.025,0,floor);
      const surround=K.mat(0x593a27,{roughness:0.67,metalness:0.07});
      for(const side of [-1,1]){
        K.add(MIRA_BEVELED_PANEL(T,6.127,0.063,0.087,0.016),surround,0,0.03,side*2.323,floor);
        K.add(MIRA_BEVELED_PANEL(T,0.088,0.063,4.64,0.016),surround,side*3.023,0.03,0,floor);
        for(const [x,z,w,d] of [[side*2.965,0,0.014,4.535],[0,side*2.272,5.929,0.014]])
          K.box(w,0.004,d,K.brass,x,0.053,z,floor);
      }
      for (let i = 0; i < 4; i++) for (let j = 0; j < 3; j++) K.slot(-2.1 + i * 1.4, 2.5 + j * 1.35, 0, 3.9, 'dance');
      const poles = [[-3.3, 1.35], [3.3, 1.35], [-3.3, 6.5], [3.3, 6.5]];
      for(const [x,z] of poles){
        K.lathe([[0,0],[0.218,0],[0.218,0.061],[0.196,0.089],[0.178,0.274],[0.16,0.3],[0,0.3]],
          travertD,x,0,z,{},10);
        K.cyl(0.052,0.076,3.37,chestnut,x,1.913,z,{},8);
        for(const [r,y] of [[0.079,0.32],[0.067,3.452]])K.torus(r,0.017,K.iron,x,y,z,
          {rx:Math.PI/2,cast:false},4,10);
        K.sphere(0.077,K.brass,x,3.587,z,{cast:false},8,5);
        K.colR(x,z,0.16);
      }
      const P = poles.map(([x, z]) => [x, 3.5, z]);
      K.bulbs(P[0], P[1], 16, 0.4); K.bulbs(P[2], P[3], 16, 0.4); K.bulbs(P[0], P[2], 12, 0.35); K.bulbs(P[1], P[3], 12, 0.35); K.bulbs(P[0], P[3], 18, 0.6); K.bulbs(P[1], P[2], 18, 0.6);
      K.bulbs([pX[1], 2.95, pZ[1]], P[0], 12, 0.5); K.bulbs([pX[3], 2.95, pZ[1]], P[1], 12, 0.5);
      K.plight(0, 3.2, 3.9, 0xffd090, 1.5, 9); K.pool(0, 3.9, 3.4, 0xffb070, 0.22);
      // acordeão nas mãos do Peppino (objeto do cenário, o fole respira)
      const acc=K.group(-3.62,1.08,3.62,1.45);
      acc.name='Acordeão de Peppino';
      const accRed=K.mat(0x9d2539,{roughness:0.31,metalness:0.22});
      const keyboard=K.group(0,0,0.171,0,acc),bass=K.group(0,0,-0.171,0,acc);
      keyboard.name='Teclado do acordeão';bass.name='Caixa de baixos do acordeão';
      const caseForm=MIRA_BEVELED_PANEL(T,0.288,0.366,0.083,0.034);
      for(const half of [keyboard,bass]){
        K.add(caseForm,accRed,0,0,0,{parent:half});
        for(const y of [-0.15,0.15])K.box(0.231,0.009,0.087,K.brass,0,y,0,{parent:half,cast:false});
      }
      const fret={parent:keyboard,cast:false};
      K.box(0.174,0.31,0.039,M.black,0.041,0,0.041,fret);
      const keys=[],accidentals=[];
      for(let i=0;i<12;i++){
        keys.push([0.047,-0.143+i*0.026,0.068]);
        if(![0,3,7,10].includes(i))accidentals.push([-0.004,-0.13+i*0.026,0.087]);
      }
      K.inst(MIRA_BEVELED_PANEL(T,0.15,0.022,0.014,0.004),white,keys,fret);
      K.inst(new T.BoxGeometry(0.068,0.009,0.013),M.black,accidentals,fret);
      const button=[];
      for(let i=0;i<6;i++)for(let j=0;j<3;j++)button.push([-0.055+j*0.051,-0.124+i*0.048,-0.049]);
      K.inst(new T.SphereGeometry(0.009,6,4),white,button,{parent:bass,cast:false});
      const grille=[];
      for(let i=0;i<10;i++)grille.push([-0.079+i*0.016,0.018,0.048]);
      K.inst(new T.BoxGeometry(0.006,0.21,0.012),K.brass,grille,{parent:bass,cast:false});
      const bellows=K.group(0,0,0,0,acc);
      bellows.name='Fole articulado do acordeão';
      const bellowsSkin=[];
      for(let i=0;i<11;i++){
        const z=-0.130+i*0.026,d=0.027;
        const fold=new T.BoxGeometry(i%2?0.245:0.262,i%2?0.310:0.327,d).translate(0,0,z);
        bellowsSkin.push([fold,i%2?0x352626:0x574445]);
      }
      K.merge(bellowsSkin,K.vcol({roughness:0.89}),{parent:bellows,cast:false});
      K.tick((dt,t)=>{
        const extend=0.978+Math.sin(t*2.19)*0.117;
        bellows.scale.z=extend;
        keyboard.position.z=0.052+0.118*extend;
        bass.position.z=-0.052-0.118*extend;
      });
      // Cadeira de castanho com palhinha e banquinho de três pernas.
      const chair=K.group(-4.75,0,5.5,1.15);
      chair.name='Cadeira da nonna com assento de palhinha';
      const profile=(p,s)=>new T.LatheGeometry(p.map(v=>new T.Vector2(...v)),s);
      const timber=K.vcol({roughness:.68,emissive:0x8b5a30,emissiveIntensity:.14});
      const rush=K.vcol({roughness:.87,emissive:0x846344,emissiveIntensity:.14});
      const curve=(coords,r,n=9)=>new T.TubeGeometry(
        new T.CatmullRomCurve3(coords.map(p=>new T.Vector3(...p))),n,r,6,false);
      const frame=[];
      for(const x of [-.179,.179]){
        const s=Math.sign(x);
        frame.push([curve([[x,0,.188],[x+s*.007,.090,.187],[x*.96,.312,.165],[x,.455,.173]],.021),0x7d5434]);
        frame.push([curve([[x,0,-.184],[x+s*.013,.210,-.182],[x,.431,-.174],
          [x*.91,.715,-.203],[x*.95,.947,-.228]],.024,13),0x785030]);
        frame.push([new T.CylinderGeometry(.011,.014,.361,9).rotateX(Math.PI/2)
          .translate(x,.236,0),0x96663b]);
        frame.push([new T.SphereGeometry(.025,9,6).translate(x*.95,.946,-.228),0x9b693e]);
      }
      for(const z of [-.157,.157]){
        frame.push([MIRA_BEVELED_PANEL(T,.371,.050,.053,.015).translate(0,.432,z),0x855a37]);
        frame.push([new T.CylinderGeometry(.013,.014,.365,10).rotateZ(Math.PI/2)
          .translate(0,.238,z),0x95663c]);
      }
      for(const x of [-.158,.158])frame.push([
        MIRA_BEVELED_PANEL(T,.051,.043,.356,.014).translate(x,.434,.001),0x9a653e]);
      for(const y of [.661,.824,.916]){
        frame.push([curve([[-.165,y,-.215],[-.084,y+.021,-.221],
          [.074,y+.024,-.224],[.166,y,-.215]],.020,10),0x9d6c42]);
      }
      K.merge(frame,timber,{parent:chair}).name='Travessas e montantes de castanho';
      const seat=K.group(0,.460,0,0,chair);
      seat.name='Trama de palhinha da cadeira';
      const weave=[];
      for(let i=0;i<15;i++){
        const x=(i-7)*.0214;
        for(const turn of [0,Math.PI/2]){
          const strands=Array.from({length:15},(_,j)=>{
            const z=(j-7)*.024,y=.0028*Math.cos((i+j)*Math.PI)+.004*Math.cos(x*8);
            return new T.Vector3(x,y,z);
          });
          weave.push([new T.TubeGeometry(new T.CatmullRomCurve3(strands),25,.0077,5,false)
            .rotateY(turn),i%3===0?0xb39157:i%3===1?0xc7a772:0xa78048]);
        }
      }
      weave.push([MIRA_BEVELED_PANEL(T,.325,.017,.325,.014).translate(0,-.011,0),0x8e6c42]);
      K.merge(weave,rush,{parent:seat,cast:false}).name='Trinta fios cruzados sobre a base';

      const stool=K.group(-5.25,0,6.15);
      stool.name='Banquinho de três pernas da nonna';
      const platform=profile([[0,.425],[.142,.425],[.169,.433],[.180,.447],[.181,.466],
        [.173,.480],[.159,.484],[0,.484]],26);
      K.add(platform,oakL,0,0,0,{parent:stool}).name='Tampo torneado do banquinho';
      const tripod=[];
      for(let i=0;i<3;i++){
        const angle=i*2*Math.PI/3,dx=Math.cos(angle),dz=Math.sin(angle);
        tripod.push([curve([[dx*.142,.022,dz*.142],[dx*.139,.104,dz*.139],
          [dx*.096,.375,dz*.096],[dx*.095,.441,dz*.095]],.021,9),0x8c623c]);
        tripod.push([new T.SphereGeometry(.022,7,5).scale(.94,1,.94)
          .translate(dx*.142,.022,dz*.142),0x725039]);
        const b=angle+2*Math.PI/3;
        tripod.push([curve([[dx*.120,.210,dz*.120],[Math.cos(b)*.120,.21,Math.sin(b)*.120]],.010,4),0xa07044]);
      }
      K.merge(tripod,timber,{parent:stool}).name='Pernas e três travessas do banquinho';
      const jar=K.group(0,.484,0,0,stool);
      jar.name='Copo de vidro com água no banquinho';
      const water=K.mat(0x99c2b9,{roughness:.20,transparent:true,opacity:.68,
        depthWrite:false,emissive:0x658482,emissiveIntensity:.20});
      const glass=K.mat(0xb5d2c4,{roughness:.17,transparent:true,opacity:.34,depthWrite:false});
      const cup=profile([[0,0],[.050,0],[.062,.005],[.071,.024],[.080,.070],[.087,.109],
        [.085,.114],[.080,.113],[.077,.105],[.071,.069],[.064,.030],[.045,.016],[0,.016]],22);
      K.add(cup,glass,0,0,0,{parent:jar,cast:false}).name='Pé maciço e parede dupla do copo';
      const fill=profile([[0,.018],[.046,.018],[.056,.027],[.067,.061],[.067,.069],
        [.063,.072],[0,.071]],18);
      K.add(fill,water,0,0,0,{parent:jar,cast:false}).name='Menisco de água abaixo da borda';
      K.colR(-4.85,5.6,.4);
      // gente em volta da pista
      [[-4.6, 1.6], [4.0, 6.8], [-2.0, 7.2], [0.6, 7.3], [-4.4, 7.4], [4.2, 5.0]].forEach(([x, z]) => K.slot(x, z, 0, 3.9, 'talk'));
    }

    // ------------------------------------------------------------ bolo de casamento de cinco andares (missão)
    { const bx = 5.0, bz = 2.0;
      const cake=K.group(bx,0,bz);
      cake.name='Bolo de cinco andares';
      const table=K.group(0,0,0,0,cake);
      table.name='Mesa do bolo';
      const cloth=new T.CylinderGeometry(0.607,0.731,0.737,80,12,true).translate(0,0.374,0);
      const cp=cloth.attributes.position;
      for(let i=0;i<cp.count;i++){
        const x=cp.getX(i),z=cp.getZ(i),v=T.MathUtils.clamp(cp.getY(i)/0.742,0,1),a=Math.atan2(z,x);
        const dr=(1-v)**0.43*(0.025*Math.sin(a*18)+0.009*Math.cos(a*29+v*4));
        cp.setXYZ(i,x+Math.cos(a)*dr,cp.getY(i)-(1-v)**4*Math.cos(a*18)*0.007,z+Math.sin(a)*dr);
      }
      cloth.computeVertexNormals();
      K.add(cloth,K.mat(0xf2e5d4,{roughness:0.92,side:T.DoubleSide}),0,0,0,{parent:table});
      K.lathe([[0,0.726],[0.603,0.726],[0.623,0.74],[0.623,0.758],[0.608,0.778],[0,0.778]],
        linen,0,0,0,{parent:table},40);
      K.lathe([[0,0.776],[0.359,0.776],[0.385,0.785],[0.387,0.801],[0.377,0.812],
        [0.362,0.814],[0.343,0.807],[0,0.807]],K.silver,0,0,0,{parent:cake},32);
      const tiers = [[0.34, 0.18], [0.28, 0.17], [0.22, 0.16], [0.16, 0.15], [0.11, 0.14]];
      const cakeM=K.mat(0xf3e1c9,{roughness:0.65});
      const icing=K.mat(0xf8f0df,{roughness:0.51});
      const edibleFlower=K.mat(0xeaa0aa,{roughness:0.8,side:T.DoubleSide});
      const pivotY=0.81+0.18+0.17+0.16;
      const upper=K.group(0,pivotY,0,0,cake);
      upper.name='Andares superiores do bolo';
      let tierBase=0.81;
      const flowers=rosette(0.037), garnish=new T.SphereGeometry(0.025,6,4).scale(1.4,0.7,0.28);
      tiers.forEach(([r,h],i)=>{
        const parent=i>=3?upper:cake, y=tierBase-(i>=3?pivotY:0);
        K.lathe([[0,0],[r*0.95,0],[r,0.015],[r*0.997,h-0.023],[r*0.971,h-0.005],
          [r*0.91,h],[0,h]],cakeM,0,y,0,{parent},30);
        const dots=[], blooms=[], leaves=[];
        const count=14+4*(4-i);
        for(let j=0;j<count;j++){
          const a=j/count*Math.PI*2;
          dots.push([Math.cos(a)*r,y+0.018,Math.sin(a)*r,0,1]);
        }
        for(let j=0;j<5;j++){
          const a=i*0.65+j*1.27;
          blooms.push([Math.cos(a)*(r+0.002),y+h*(0.35+0.18*(j%3)),Math.sin(a)*(r+0.002),Math.PI/2-a,0.91-i*0.06]);
          leaves.push([Math.cos(a+0.14)*(r+0.002),y+h*0.33,Math.sin(a+0.14)*(r+0.002),Math.PI/2-a-0.14,0.92,0,0.39]);
        }
        K.inst(new T.SphereGeometry(0.0098,6,4),icing,dots,{parent,cast:false});
        K.inst(flowers,edibleFlower,blooms,{parent,cast:false});
        K.inst(garnish,sage,leaves,{parent,cast:false});
        const piping=[];
        for(let j=0;j<=80;j++){
          const a=j/80*Math.PI*2;
          piping.push(new T.Vector3(Math.cos(a)*(r+0.001),y+h*(0.695+0.137*Math.cos(a*8)),Math.sin(a)*(r+0.001)));
        }
        K.add(new T.TubeGeometry(new T.CatmullRomCurve3(piping.slice(0,-1),true),80,0.0038,4,true),
          icing,0,0,0,{parent,cast:false});
        tierBase+=h;
      });
      // topo: os noivinhos
      const top=tierBase-pivotY;
      const topper=K.group(0,top,0,0,upper);
      topper.name='Noivinhos de porcelana';
      const ceramic=K.mat(0xffecd8,{roughness:0.47});
      const jacket=K.mat(0x55586d,{roughness:0.47});
      const bride=K.group(-0.035,0,0.009,0.16,topper), groom=K.group(0.028,0,0,-0.12,topper);
      K.lathe([[0,0],[0.034,0],[0.032,0.019],[0.026,0.051],[0.014,0.096],[0.022,0.119],
        [0.013,0.127],[0,0.127]],ceramic,0,0,0,{parent:bride,cast:false},12);
      K.sphere(0.019,K.mat(0xdab093),0,0.142,0.002,{parent:bride,cast:false},9,7);
      K.add(new T.SphereGeometry(0.019,10,7,0,Math.PI*2,0,Math.PI*0.58),chestnut,0,0.148,-0.004,{parent:bride,cast:false});
      K.add(new T.SphereGeometry(0.02,7,5).scale(1.03,2.2,0.36),ceramic,-0.005,0.114,-0.017,{parent:bride,cast:false,rx:0.17});
      K.add(flowers,edibleFlower,0.014,0.096,0.024,{parent:bride,cast:false,s:0.48});
      for(const x of [-0.011,0.011]) K.cyl(0.008,0.01,0.063,jacket,x,0.032,0,{parent:groom,cast:false},6);
      K.add(MIRA_BEVELED_PANEL(T,0.053,0.074,0.036,0.011),jacket,0,0.094,0,{parent:groom,cast:false});
      K.add(new T.ConeGeometry(0.009,0.023,3).rotateZ(Math.PI),ceramic,0,0.117,0.019,{parent:groom,cast:false});
      K.sphere(0.019,K.mat(0xb88767),0,0.148,0,{parent:groom,cast:false},9,7);
      K.add(new T.SphereGeometry(0.019,10,7,0,Math.PI*2,0,Math.PI*0.51),oakDark,0,0.153,-0.004,{parent:groom,cast:false});
      const heart=K.group(0,top+0.062,0,0,upper);
      heart.name='Coração do bolo';
      const heartShape=new T.Shape();
      heartShape.moveTo(0,-0.054);heartShape.bezierCurveTo(-0.131,0.028,-0.058,0.086,0,0.041);
      heartShape.bezierCurveTo(0.058,0.086,0.131,0.028,0,-0.054);heartShape.closePath();
      K.add(new T.ExtrudeGeometry(heartShape,{depth:0.023,bevelEnabled:true,bevelSize:0.004,bevelThickness:0.004,
        bevelSegments:1,curveSegments:9}).translate(0,0,-0.011),K.glow(0xe0203a,1.4),0,0,0,{parent:heart,cast:false});
      heart.visible=false;
      // faca, pratinhos e garfos
      const knife=K.group(0.406,0.786,0.192,0.55,table);
      K.add(MIRA_BEVELED_PANEL(T,0.036,0.006,0.177,0.012),K.silver,0,0,-0.071,{parent:knife,cast:false});
      K.add(MIRA_BEVELED_PANEL(T,0.032,0.022,0.093,0.013),ceramic,0,0.004,0.052,{parent:knife,cast:false});
      for(let k=0;k<6;k++) K.lathe([[0,0],[0.064,0],[0.073,0.008],[0.088,0.016],[0.091,0.023],
        [0.085,0.026],[0.074,0.019],[0,0.009]],ceramic,-0.432,0.774+k*0.013,0.204,{parent:table,cast:false},16);
      K.colR(bx, bz, 0.5);
      K.plight(bx, 2.3, bz + 0.6, 0xffe0b0, 0.9, 5);
      const tiltUpper = (e) => { upper.rotation.z = 0.2 * e; upper.position.x = -0.03 * e; };
      K.tell('bolo', (live) => { topper.visible = false; heart.visible = true; if (live) K.anim(1.0, e => { tiltUpper(e); heart.scale.setScalar(0.3 + e * 1.0); }); else { tiltUpper(1); heart.scale.setScalar(1.3); } }, () => { topper.visible = true; heart.visible = false; tiltUpper(0); heart.scale.setScalar(1); });
      K.slot(5.0, 0.95, bx, bz, 'selfie');
    }

    // ------------------------------------------------------------ poço de pedra com cata-vento (missão)
    { const wx = -9.6, wz = 3.6;
      const well = K.group(wx, 0, wz);
      const fitting = { parent: well, cast: false };
      well.name = 'Poço de pedra da villa';
      const masonry = K.texMat(stoneTex([3, 0.65], '#b9aa95', '#857769'), { relief: 0.31, roughness: 0.95 });
      const shaft = K.lathe([[0,0],[0.886,0],[0.902,0.062],[0.884,0.124],[0.841,0.15],[0.826,0.835],
        [0.865,0.859],[0.888,0.902],[0.878,0.951],[0.684,0.951],[0.654,0.821],[0.651,0.245],[0,0.245]],
        masonry, 0, 0, 0, { parent: well }, 24);
      // A altura das fiadas acompanha o fuste, inclusive onde o perfil tem poucas seções.
      const { position: casing, uv: courses } = shaft.geometry.attributes;
      for (let i = 0; i < courses.count; i++) courses.setY(i, casing.getY(i));
      const rim = [], blocks = 16;
      for (let i = 0; i < blocks; i++) {
        const start = i * Math.PI * 2 / blocks + 0.01;
        const end = (i + 1) * Math.PI * 2 / blocks - 0.01;
        const outline = new T.Shape();
        outline.absarc(0, 0, 0.925, start, end, false);
        outline.absarc(0, 0, 0.679, end, start, true);
        outline.closePath();
        const stone = new T.ExtrudeGeometry(outline, {
          depth: 0.076, bevelEnabled: true, bevelSegments: 1, bevelSize: 0.007, bevelThickness: 0.006, curveSegments: 4,
        }).rotateX(-Math.PI / 2).translate(0, 0.933 + hs(i, 22) * 0.009, 0);
        rim.push([stone, new T.Color(0xc4b59c).offsetHSL(0, 0, (hs(i, 23) - 0.5) * 0.13)]);
      }
      K.merge(rim, K.vcol({ roughness: 0.86 }), { parent: well });
      const water = K.add(new T.CircleGeometry(0.657, 24).rotateX(-Math.PI / 2),
        K.mat(0x223b3b, { roughness: 0.17, metalness: 0.16 }), 0, 0.58, 0, fitting);
      water.name = 'Água do poço da villa';
      const ring = new T.MeshBasicMaterial({ color: 0xa1bfa6, transparent: true,
        opacity: 0.18, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -1 });
      const ripple = K.add(new T.RingGeometry(0.275, 0.28, 24).rotateX(-Math.PI / 2), ring, 0, 0.582, 0, fitting);
      ripple.raycast = () => {};
      K.tick((dt,t) => {
        ripple.scale.setScalar(0.7 + (t % 2.6) * 0.42);
        ring.opacity = 0.13 * (1 - (t % 2.6) / 2.6);
      });
      const post = MIRA_BEVELED_PANEL(T,0.171,1.82,0.153,0.031);
      const crosspiece = MIRA_BEVELED_PANEL(T,1.87,0.17,0.209,0.04);
      for (const s of [-1,1]) {
        K.add(post, chestnut, s * 0.785, 1.941, 0, { parent: well });
        K.box(0.19,0.102,0.171,K.iron,s * 0.785,1.085,0,fitting);
        K.box(0.054,0.43,0.098,oakL,s * 0.555,2.732,0,{...fitting,rz:s * 0.84});
        K.cyl(0.086,0.086,0.025,K.iron,s * 0.881,2.35,0,{...fitting,rz:Math.PI/2},10);
        K.cyl(0.024,0.024,0.032,K.brass,s * 0.9,2.35,0,{...fitting,rz:Math.PI/2},7);
      }
      K.add(crosspiece,chestnut,0,2.85,0,{parent:well});
      K.cyl(0.062,0.062,1.59,oakDark,0,2.35,0,{...fitting,rz:Math.PI/2},12);
      const ropeMaterial = K.mat(0xb3915a,{roughness:0.95});
      const wound = [];
      for (let i = 0; i <= 48; i++) {
        const u = i / 48, a = Math.PI * 10 * (u - 1);
        wound.push(new T.Vector3(0.13 * (u - 1),2.35 - Math.cos(a) * 0.07,Math.sin(a) * 0.07));
      }
      K.add(new T.TubeGeometry(new T.CatmullRomCurve3(wound),48,0.012,5),
        ropeMaterial,0,0,0,fitting);
      K.cyl(0.011,0.011,0.877,ropeMaterial,0,1.845,0,fitting,6);
      const bucket = K.group(0,1.06,0,0,well);
      bucket.name = 'Balde de madeira suspenso';
      K.lathe([[0,0],[0.099,0],[0.111,0.019],[0.132,0.18],[0.132,0.19],
        [0.113,0.19],[0.101,0.035],[0,0.029]], oakL,0,0,0,{parent:bucket},12);
      for (const [radius,y] of [[0.107,0.041],[0.13,0.158]])
        K.torus(radius,0.008,K.iron,0,y,0,{parent:bucket,rx:Math.PI/2,cast:false},5,12);
      K.torus(0.119,0.008,K.iron,0,0.231,0,{parent:bucket,cast:false},6,16);
      K.box(0.214,0.049,0.045,K.iron,0.988,2.35,0,fitting);
      K.box(0.033,0.23,0.051,K.iron,1.089,2.259,0,fitting);
      K.lathe([[0,0],[0.035,0],[0.047,0.018],[0.047,0.133],[0.038,0.154],[0,0.155]],
        oakL,1.089,2.06,0,fitting,10);
      // Gerânios em terracota, com terra aparente e pequenos cachos.
      const geraniums=K.group(wx,0,wz);
      geraniums.name='Gerânios do poço';
      const pots=[],dirt=[],stems=[],leaves=[[],[]],flowers=[[],[]];
      for(let k=0;k<4;k++){
        const a=k*Math.PI/2+0.4,x=Math.cos(a)*1.05,z=Math.sin(a)*1.05;
        pots.push([x,0,z,0,1]);dirt.push([x,0.184,z,0,1]);
        for(let i=0;i<5;i++){
          const direction=i*Math.PI*2/5+k*0.8;
          const dx=Math.cos(direction)*0.059,dz=Math.sin(direction)*0.059;
          const height=0.095+hs(k,i+170)*0.045;
          stems.push([x+dx*0.64,0.185+height/2,z+dz*0.64,0,[1,height/0.1,1],dz*4.5,-dx*4.5]);
          leaves[i%2].push([x+dx*1.35,0.242,z+dz*1.35,direction+Math.PI/2,1,-0.74,0.13]);
          for(let j=0;j<5;j++){
            const theta=j*Math.PI*2/5+direction;
            flowers[(i+j)%2].push([x+dx+Math.cos(theta)*0.029,0.188+height+0.013*(j%2),
              z+dz+Math.sin(theta)*0.029,theta,0.83+hs(i+9,j+77)*0.37,-0.86,0]);
          }
        }
      }
      const planted={parent:geraniums,cast:false};
      K.inst(turned([[0,0],[0.09,0],[0.109,0.017],[0.134,0.172],[0.145,0.179],
        [0.145,0.219],[0.128,0.222],[0.119,0.205],[0.112,0.153],[0,0.144]],14),terra,pots,planted);
      K.inst(new T.CylinderGeometry(0.116,0.108,0.011,14),soil,dirt,planted);
      K.inst(new T.CylinderGeometry(0.0046,0.0055,0.1,5),leafMaterial[0],stems,planted);
      const geraniumLeaf=rosette(0.064).scale(1,0.83,1);
      const geraniumFlower=rosette(0.032);
      for(const [i,color] of [0xd8354d,0xff6a72].entries()){
        K.inst(geraniumLeaf,leafMaterial[i],leaves[i],planted).receiveShadow=false;
        K.inst(geraniumFlower,new T.MeshLambertMaterial({color,side:T.DoubleSide}),flowers[i],planted).receiveShadow=false;
      }
      K.colR(wx, wz, 0.95);
      // Mastro com mancais, rosa dos ventos e galo de cobre.
      const compass=K.group(wx,2.934,wz);
      compass.name='Mastro fixo e rosa dos ventos';
      const forged=K.mat(0x3a393b,{roughness:.56,metalness:.58,
        emissive:0x4c4140,emissiveIntensity:.24});
      const letters=K.mat(0x8c6c55,{roughness:.54,metalness:.48,
        emissive:0x725243,emissiveIntensity:.22});
      K.lathe([[0,0],[.066,0],[.069,.019],[.059,.039],[.038,.050],[.023,.069],
        [.020,.181],[.026,.212],[.024,.254],[.020,.279],[.021,.573],
        [.027,.615],[.036,.636],[.036,.678],[.025,.692],[0,.692]],forged,0,0,0,
        {parent:compass,cast:false},15).name='Haste torneada com flange e mancal';
      K.lathe([[.019,.297],[.043,.297],[.053,.306],[.053,.340],[.043,.348],[.019,.348],
        [.019,.297]],K.brass,0,0,0,{parent:compass,cast:false},18)
        .name='Braçadeira de latão dos pontos cardeais';
      const wire=(xy,r=.0055)=>new T.TubeGeometry(new T.CatmullRomCurve3(
        xy.map(([x,y])=>new T.Vector3(x,y,0))),12,r,6,false);
      const initialMeshes={
        L:wire([[-.021,.039],[-.021,-.028],[-.016,-.036],[.031,-.036]]),
        O:new T.TorusGeometry(.031,.0065,6,18).scale(.82,1.19,1),
        S:wire([[.025,.031],[.011,.042],[-.013,.039],[-.027,.026],[-.022,.010],
          [0,.002],[.024,-.013],[.022,-.030],[.005,-.041],[-.021,-.035],[-.027,-.025]]),
        N:K.juntar([
          [new T.CylinderGeometry(.0055,.0055,.076,7).translate(-.024,0,0),0xb18b67],
          [new T.CylinderGeometry(.0055,.0055,.076,7).translate(.024,0,0),0xb18b67],
          [new T.CylinderGeometry(.0055,.0055,.079,7).rotateZ(.59),0xb18b67],
        ]),
      };
      const directions=[[1,0,'L'],[-1,0,'O'],[0,1,'S'],[0,-1,'N']];
      for(const [x,z,label] of directions){
        const a=Math.atan2(x,z);
        const arm=K.group(0,.319,0,a,compass);
        arm.name='Braço forjado · '+label;
        K.lathe([[0,.029],[.014,.029],[.014,.067],[.011,.076],[.008,.109],
          [.008,.225],[.013,.251],[.015,.267],[0,.282]],forged,0,0,0,
          {parent:arm,rx:Math.PI/2,cast:false},12);
        K.add(new T.SphereGeometry(.014,8,5),K.brass,0,0,.284,{parent:arm,cast:false});
        K.box(.087,.008,.025,forged,0,-.029,.300,{parent:arm,ry:-a,cast:false});
        K.cyl(.006,.007,.044,forged,0,-.012,.296,{parent:arm,cast:false},7);
        K.add(initialMeshes[label],letters,0,.012,.300,
          {parent:arm,ry:-a,cast:false}).name='Letra de metal '+label;
      }
      const vane = K.group(wx, 3.62, wz);
      vane.name = 'Cata-vento de cobre';
      const copper = K.metal(0xb8743a,0.35);
      const feather = K.metal(0xdb984e,0.43);
      const pivot = { parent: vane, cast: false };
      const blank = new T.Shape();
      blank.moveTo(-0.064,0.05); blank.lineTo(-0.048,0.114);
      blank.quadraticCurveTo(-0.16,0.107,-0.215,0.199);
      blank.quadraticCurveTo(-0.258,0.293,-0.294,0.307);
      blank.quadraticCurveTo(-0.239,0.363,-0.175,0.321);
      blank.quadraticCurveTo(-0.124,0.298,-0.08,0.23);
      blank.quadraticCurveTo(0.04,0.169,0.083,0.244);
      blank.quadraticCurveTo(0.079,0.353,0.139,0.383);
      blank.quadraticCurveTo(0.183,0.399,0.209,0.365);
      blank.lineTo(0.253,0.351); blank.lineTo(0.205,0.333);
      blank.quadraticCurveTo(0.188,0.315,0.176,0.254);
      blank.quadraticCurveTo(0.175,0.139,0.044,0.114);
      blank.lineTo(0.059,0.053); blank.lineTo(0.021,0.051);
      blank.lineTo(0.008,0.111); blank.lineTo(-0.008,0.111);
      blank.lineTo(-0.036,0.05); blank.closePath();
      const plate = (shape, depth, bevel) => new T.ExtrudeGeometry(shape,{
        depth, bevelEnabled:true, bevelThickness:bevel, bevelSize:bevel, bevelSegments:1, curveSegments:5,
      }).translate(0,0,-depth/2);
      const rooster = K.group(0,0,0,0,vane);
      const bird = { parent: rooster, cast: false };
      rooster.name = 'Galo de cobre repuxado';
      K.add(plate(blank,0.036,0.005),copper,0,0,0,bird);
      const wing = new T.Shape();
      wing.moveTo(0.095,0.234); wing.quadraticCurveTo(0.03,0.275,-0.114,0.219);
      wing.quadraticCurveTo(-0.034,0.128,0.04,0.158);
      wing.quadraticCurveTo(0.093,0.178,0.095,0.234); wing.closePath();
      const wingRelief = plate(wing,0.012,0.005);
      const comb = new T.Shape();
      comb.moveTo(0.112,0.378); comb.quadraticCurveTo(0.09,0.411,0.126,0.431);
      comb.lineTo(0.147,0.407); comb.quadraticCurveTo(0.158,0.444,0.176,0.411);
      comb.quadraticCurveTo(0.214,0.425,0.196,0.374); comb.closePath();
      K.add(plate(comb,0.034,0.004),K.mat(0x9d3729,{roughness:0.66,metalness:0.28}),0,0,0,bird);
      for (const side of [-1,1]) {
        K.add(wingRelief,feather,0,0,side*0.023,bird);
        K.sphere(0.011,K.iron,0.174,0.356,side*0.024,bird,7,4);
      }
      const beam=K.lathe([[0,-.334],[.011,-.334],[.013,-.305],[.009,-.228],
        [.009,.236],[.013,.278],[.012,.331],[0,.344]],copper,0,.025,0,{...pivot,rz:-Math.PI/2},12);
      beam.name='Haste torneada da seta do galo';
      for(const x of [-.049,.033])K.cyl(.009,.012,.029,feather,x,.043,0,pivot,8)
        .name='Grampo de cobre sob o galo';
      const dart=new T.Shape();
      dart.moveTo(.273,.025);dart.lineTo(.316,.074);dart.lineTo(.452,.025);
      dart.lineTo(.320,-.020);dart.lineTo(.273,.025);
      dart.closePath();
      K.add(plate(dart,.024,.0045),copper,0,0,0,pivot).name='Ponta de cobre da seta';
      const fin=new T.Shape();
      fin.moveTo(-.463,.087);fin.lineTo(-.336,.081);fin.lineTo(-.265,.027);
      fin.lineTo(-.327,-.021);fin.lineTo(-.454,-.036);fin.lineTo(-.419,.026);fin.closePath();
      K.add(plate(fin,.018,.0044),copper,0,0,0,pivot).name='Aleta recortada da seta';
      const fine=[];
      for(let i=0;i<4;i++)for(const side of [-1,1]){
        fine.push([new T.CylinderGeometry(.0028,.0028,.100-i*.012,6)
          .rotateZ(-.69+i*.12).translate(-.396+i*.018,.043-i*.011,side*.015),0xc99568]);
      }
      K.merge(fine,K.vcol({roughness:.46,metalness:.55}),pivot).name='Nervuras repuxadas da aleta';
      K.lathe([[0,-.030],[.025,-.030],[.033,-.018],[.034,.024],[.026,.036],[0,.036]],
        feather,0,0,0,pivot,14).name='Cubo giratório sobre o mancal';
      let spin = 0, spinRot = 0;
      K.tick((dt, t) => { if (spin) { spinRot += dt * 9; vane.rotation.y = spinRot; } else vane.rotation.y = 0.6 + Math.sin(t * 0.5) * 0.25 + Math.sin(t * 1.7) * 0.06; });
      K.tell('catavento', (live) => { spin = 1; }, () => { spin = 0; spinRot = 0; });
      K.pool(-9.8,5.5,2.2,0xffc080,0.12);
      K.ringSlots(wx, wz, 3, 1.55, 'talk', 0, 1.9);
    }

    // ------------------------------------------------------------ carroça de feno (missão) e fardos
    { const cx0 = -11.6, cz = 7.45;
      const cart = K.group(cx0, 0, cz);
      cart.name='Carroça de feno dos noivos';
      const boards=[K.mat(0x775135,{roughness:0.84}),K.mat(0x926944,{roughness:0.80}),
        K.mat(0xa17750,{roughness:0.81})];
      const floorBoard=MIRA_BEVELED_PANEL(T,2.7,0.105,0.195,0.018);
      for(let k=0;k<7;k++) K.add(floorBoard,boards[k%3],0,0.724,(k-3)*0.199,{parent:cart});
      const frameBoard=MIRA_BEVELED_PANEL(T,2.65,0.121,0.062,0.018);
      const stake=MIRA_BEVELED_PANEL(T,0.062,0.476,0.066,0.018);
      const bolts=[];
      for(const side of [-1,1]){
        for(let row=0;row<2;row++)K.add(frameBoard,boards[(row+1)%3],0,0.88+row*0.125,side*0.7,{parent:cart});
        for(let k=0;k<6;k++){
          const x=(k-2.5)*0.518;
          K.add(stake,oakDark,x,0.968,side*0.738,{parent:cart,cast:false});
          for(const y of [0.88,1.009])bolts.push([x,y,side*0.774]);
        }
        K.add(MIRA_BEVELED_PANEL(T,0.074,0.26,1.384,0.024),oakL,side*1.333,0.909,0,{parent:cart});
        K.add(MIRA_BEVELED_PANEL(T,1.416,0.098,0.087,0.025),oakDark,1.99,0.603,side*0.235,
          {parent:cart,rz:-0.155});
      }
      K.inst(new T.SphereGeometry(0.015,6,4),K.iron,bolts,{parent:cart,cast:false});
      K.box(0.082,0.084,0.565,oakDark,2.629,0.497,0,{parent:cart});
      K.torus(0.042,0.009,K.iron,2.693,0.475,0,{parent:cart,rx:Math.PI/2,cast:false},5,12);
      for(const x of [-0.85,0.85]) K.cyl(0.049,0.058,1.76,K.iron,x,0.478,0,
        {parent:cart,rx:Math.PI/2,cast:false},10);
      const wheels = [];
      const wheelWood=new T.LatheGeometry([[0.402,-0.029],[0.421,-0.047],[0.46,-0.044],[0.466,-0.031],
        [0.466,0.031],[0.46,0.044],[0.421,0.047],[0.404,0.029],[0.402,-0.029]].map(p=>new T.Vector2(...p)),26)
        .rotateX(Math.PI/2);
      const tread=new T.LatheGeometry([[0.461,-0.049],[0.476,-0.04],[0.478,-0.033],[0.478,0.033],
        [0.476,0.04],[0.461,0.049]].map(p=>new T.Vector2(...p)),26).rotateX(Math.PI/2);
      const spokes=[];
      for(let k=0;k<10;k++){
        const a=k*Math.PI/5;
        const timber=new T.CylinderGeometry(0.014,0.024,0.344,6).translate(0,0.246,0).rotateZ(a);
        spokes.push([timber,k%2?0xa2734b:0x855936]);
      }
      const spokeGeo=K.juntar(spokes);
      const spokeMat=K.vcol({roughness:0.85});
      for(const x of [-0.85,0.85])for(const side of [-1,1]){
        const wheel=K.group(x,0.478,side*0.823,0,cart);
        wheel.name='Roda de madeira '+(wheels.length+1);
        K.add(wheelWood,oakDark,0,0,0,{parent:wheel});
        K.add(tread,K.iron,0,0,0,{parent:wheel,cast:false});
        K.add(spokeGeo,spokeMat,0,0,0,{parent:wheel,cast:false});
        K.lathe([[0,-0.09],[0.073,-0.09],[0.085,-0.061],[0.087,0.04],[0.076,0.081],[0,0.081]],
          boards[1],0,0,0,{parent:wheel,rx:Math.PI/2},14);
        K.cyl(0.046,0.06,0.055,K.iron,0,0,side*0.08,{parent:wheel,rx:Math.PI/2,cast:false},10);
        wheels.push(wheel);
      }
      const hayCloth=K.canvasTex(256,128,(c,w,h)=>{
        c.fillStyle='#a67d39';c.fillRect(0,0,w,h);
        for(let k=0;k<570;k++){
          const x=hs(k,101)*w,y=hs(k,102)*h;
          c.strokeStyle=k%3===0?'#826027':k%3===1?'#dfc481':'#bd9b56';
          c.beginPath();c.moveTo(x,y);
          c.quadraticCurveTo(x+4,y+hs(k,103)*7-3,x+2+hs(k,104)*13,y+hs(k,105)*8-4);
          c.stroke();
        }
      },[1,1]);
      const cutHay=K.texMat(hayCloth,{relief:0.22,roughness:1});
      // Leira de feno contínua. Os fios soltos acompanham a altura do monte.
      const offsets=Array.from({length:7},()=>R()-0.5);
      const hayHeight=(x,z)=>{
        const envelope=Math.max(0,1-(Math.abs(x)/1.31)**5-(Math.abs(z)/0.678)**4);
        const variation=offsets.reduce((a,v,i)=>a+v*Math.exp(-((x+1.05-i*0.34)**2)*10),0);
        return 0.802+envelope*(0.504+variation*0.11+Math.cos(x*6+z*11)*0.019);
      };
      const heap=new T.PlaneGeometry(2.62,1.356,28,16).rotateX(-Math.PI/2);
      const hp=heap.attributes.position;
      for(let i=0;i<hp.count;i++)hp.setY(i,hayHeight(hp.getX(i),hp.getZ(i)));
      heap.computeVertexNormals();
      K.add(heap,cutHay,0,0,0,{parent:cart});
      const straws=[];
      for(let k=0;k<140;k++){
        const x=-1.26+R()*2.52,height=R(),z=(R()-0.5)*1.22,ry=R()*6,rx=(R()-0.5)*2.4,rz=(R()-0.5)*2.4;
        straws.push([x,hayHeight(x,z)+0.035+height*0.025,z,ry,0.31+hs(k,86)*0.68,1.22+rx,0.55+rz]);
      }
      K.inst(new T.CylinderGeometry(0.0027,0.0041,0.235,3),straw,straws,{parent:cart,cast:false});
      // guirlanda e placa "Sposi"
      K.add(MIRA_BEVELED_PANEL(T,0.889,0.262,0.037,0.036),chestnut,0,0.914,0.788,{parent:cart,cast:false});
      K.sign('Just Sposi',0.84,0.218,0,0.913,0.814,
        {parent:cart,color:'#5a3a1a',bg:'#f2e6c8',size:62,w:320,h:110});
      const flowers=rosette(0.064), vine=[];
      for(let k=0;k<17;k++){
        const x=-1.25+k*2.5/16,y=1.14-Math.sin(k/16*Math.PI)*0.105;
        vine.push(new T.Vector3(x,y,0.77));
        if(k%2===0)K.add(flowers,K.mat(k%3?0xf0e2d0:0xeb9eb1,{side:T.DoubleSide,roughness:0.88}),
          x,y,0.779,{parent:cart,cast:false,rz:k*0.58});
      }
      K.add(new T.TubeGeometry(new T.CatmullRomCurve3(vine),18,0.012,5),
        sage,0,0,0,{parent:cart,cast:false});
      // alavanca do freio
      const lever=K.group(1.0,0.754,0.807,0,cart);
      lever.name='Alavanca do freio da carroça';
      const brakeBar=new T.CatmullRomCurve3([new T.Vector3(0,0,0),new T.Vector3(0,0.34,0),
        new T.Vector3(0.045,0.5,0),new T.Vector3(0.076,0.606,0)]);
      K.add(new T.TubeGeometry(brakeBar,12,0.017,8),K.iron,0,0,0,{parent:lever});
      K.lathe([[0,0],[0.027,0],[0.031,0.022],[0.028,0.103],[0.022,0.123],[0,0.123]],
        K.mat(0x8c372f,{roughness:0.65}),0.061,0.545,0,{parent:lever,rz:-0.27},9);
      K.cyl(0.038,0.038,0.093,K.iron,1.0,0.753,0.782,{parent:cart,rx:Math.PI/2,cast:false},9);
      lever.rotation.z=0.3;
      // fardo de feno em cima (cai quando a carroça anda)
      const bale = K.group(cx0 - 0.7, 1.45, cz);
      bale.name='Fardo solto de feno';
      const baleForm=MIRA_BEVELED_PANEL(T,0.92,0.416,0.53,0.061);
      const balePos=baleForm.attributes.position,baleUv=baleForm.attributes.uv;
      for(let i=0;i<baleUv.count;i++)baleUv.setXY(i,balePos.getX(i)+0.5,balePos.getY(i)*0.83+balePos.getZ(i)*0.85+0.5);
      const binding=new T.CatmullRomCurve3([[0,0.215,0.231],[0,0.187,0.274],[0,-0.187,0.274],
        [0,-0.216,0.232],[0,-0.216,-0.232],[0,-0.187,-0.274],[0,0.187,-0.274],[0,0.215,-0.231]]
        .map(p=>new T.Vector3(...p)),true,'catmullrom',0.08);
      const bindingGeo=new T.TubeGeometry(binding,34,0.011,5,true);
      const addBale=parent=>{
        K.add(baleForm,cutHay,0,0,0,{parent});
        for(const x of [-0.238,0.238])K.add(bindingGeo,oakDark,x,0,0,{parent,cast:false});
      };
      addBale(bale);
      K.col(cx0 - 1.45, cz - 0.9, cx0 + 1.45, cz + 0.9);
      const baleTransform=new T.Matrix4();
      const setCart=(e,b)=>{
        cart.position.x=cx0+0.9*e;
        wheels.forEach(w=>w.rotation.z=-0.9*e/0.478);
        lever.rotation.z=0.3-0.9*Math.min(1,e*3);
        bale.rotation.set(0,0.4*b,1.2*b);
        const rotation=baleTransform.makeRotationFromEuler(bale.rotation).elements;
        const groundContact=Math.abs(rotation[1])*0.472+Math.abs(rotation[5])*0.22+Math.abs(rotation[9])*0.282;
        bale.position.set(cx0-0.7-0.9*b,Math.max(1.45-1.09*b*b,groundContact),cz+0.2*b);
      };
      K.tell('carroca', (live) => { if (live) K.anim(2.0, (e, u) => setCart(e, Math.max(0, Math.min(1, (u - 0.3) / 0.5)))); else setCart(1, 1); }, () => setCart(0, 0));
      // fardos para sentar
      for(const [x,z,ry] of [[-7.4,8.9,0.1],[-6,9.1,-0.1],[-12.9,5.4,1.4]]){
        const seat=K.group(x,0.226,z,ry);
        addBale(seat);
        seat.scale.set(1.08,1.08,1.03);
        K.slot(x,z,x,z-2,'sit');
      }
      K.col(-13.25, 4.8, -12.55, 6.0);
      const welcome=upBarrel(-6.6,7.4,false);
      welcome.name='Placa de boas-vindas da Toscana';
      const invitation=K.group(0,1.32,0.025,0,welcome);
      invitation.rotation.x=-0.25;
      const card=K.canvasTex(320,220,(g,w,h)=>{
        g.fillStyle='#efe4c8';g.fillRect(0,0,w,h);
        g.strokeStyle='#8a6a44';g.lineWidth=10;g.strokeRect(5,5,w-10,h-10);
        g.fillStyle='#637949';g.textAlign='center';g.font='italic 700 40px Georgia';g.fillText('Benvenuti',w/2,70);
        g.fillStyle='#5a3a1a';g.font='700 34px Georgia';g.fillText('Giulia & Matteo',w/2,130);
        g.font='22px Georgia';g.fillText('10 · ottobre',w/2,180);
      });
      K.add(MIRA_BEVELED_PANEL(T,0.65,0.446,0.041,0.019),oakDark,0,0,0,{parent:invitation});
      const paper=K.add(new T.PlaneGeometry(0.556,0.352),K.texMat(card),0,0,0.023,{parent:invitation,cast:false});
      paper.name='Convite da placa de boas-vindas';
      for(const x of [-0.3,0.3]) for(const y of [-0.195,0.195])
        K.cyl(0.011,0.011,0.007,K.brass,x,y,0.023,{parent:invitation,rx:Math.PI/2,cast:false},8);
      for(const x of [-0.216,0.216]){
        K.add(MIRA_BEVELED_PANEL(T,0.032,0.255,0.053,0.013),chestnut,x,1.108,-0.043,{parent:welcome,rx:0.24});
        K.box(0.093,0.026,0.192,oakL,x,0.98,0,{parent:welcome,cast:false});
      }
    }

    // ------------------------------------------------------------ mesas de canto (frente à direita), a Vespa dos noivos
    {
      const cocktail=K.group();
      cocktail.name='Mesas altas dos convidados';
      const sageCloth=K.mat(0xb8c4a6,{roughness:0.95});
      const blossoms=rosette(0.045);
      const vase=turned([[0,0],[0.049,0],[0.052,0.021],[0.049,0.077],[0.033,0.113],
        [0.033,0.135],[0.024,0.135],[0.023,0.106],[0.034,0.05],[0,0.017]],12);
      const vaseMat=K.mat(0xb6bda0,{roughness:0.48});
      const stem=new T.CylinderGeometry(0.0035,0.005,0.1,5);
      for(const [x,z] of [[9.4,4.6],[12.6,4],[10.2,7.8],[12.9,7.4],[-9.2,-0.7]]){
        const bloom=R()<0.5?0xf4a6b8:0xfbf8f0;
        const table=K.table(x,z,{r:0.45,topRadius:0.475,h:1.02,cloth:sageCloth,slots:3,glasses:0,parent:cocktail});
        const tabletop={parent:table,cast:false};
        K.add(vase,vaseMat,-0.086,1.045,0.05,tabletop);
        const poses=[],stems=[],glasses=[];
        for(let i=0;i<5;i++){
          const yaw=i*Math.PI*2/5,dx=Math.cos(yaw)*0.044,dz=Math.sin(yaw)*0.044;
          const length=0.093+0.027*(i%2);
          stems.push([-0.086+dx*0.44,1.144+length/2,0.05+dz*0.44,0,[1,length/0.1,1],dz*6,-dx*6]);
          poses.push([-0.086+dx,1.137+length,0.05+dz,yaw,1,-0.83,0.12]);
        }
        for(let i=0;i<3;i++){
          const angle=i*2.1+0.6;
          glasses.push([Math.cos(angle)*0.29,1.042,Math.sin(angle)*0.29,0,0.83]);
        }
        K.inst(stem,leafMaterial[0],stems,tabletop);
        K.inst(blossoms,new T.MeshLambertMaterial({color:bloom,side:T.DoubleSide}),poses,tabletop).receiveShadow=false;
        // Taças separadas para o vidro manter a ordenação de transparência.
        for(const [gx,gy,gz] of glasses)K.add(wineGlass,tastingGlass,gx,gy,gz,{...tabletop,s:0.83});
        K.inst(liquor,wineM,glasses,tabletop).receiveShadow=false;
      }
    }
    {
      const scooter=K.group(7.6,0,8.6,0.5);
      scooter.name='Vespa dos noivos';
      const fit={parent:scooter,cast:false};
      const enamel=K.mat(0xeedbb2,{roughness:0.28,metalness:0.17});
      const darkRubber=K.mat(0x262322,{roughness:0.91});
      const chrome=K.mat(0xb6b4ac,{roughness:0.29,metalness:0.65});
      const saddle=K.mat(0x54362a,{roughness:0.73});
      const pipe=(points,thickness,material,options=fit,segments=11)=>K.add(
        new T.TubeGeometry(new T.CatmullRomCurve3(points.map(p=>new T.Vector3(...p))),segments,thickness,6),
        material,0,0,0,options);
      const rear=new T.Shape();
      rear.moveTo(-0.762,0.368);rear.quadraticCurveTo(-0.748,0.505,-0.596,0.639);
      rear.quadraticCurveTo(-0.422,0.765,-0.205,0.702);rear.quadraticCurveTo(-0.061,0.641,0.006,0.385);
      rear.quadraticCurveTo(0.029,0.33,-0.118,0.318);rear.lineTo(-0.607,0.319);
      rear.quadraticCurveTo(-0.749,0.312,-0.762,0.368);rear.closePath();
      const shell=new T.ExtrudeGeometry(rear,{depth:0.29,bevelEnabled:true,bevelThickness:0.056,
        bevelSize:0.047,bevelSegments:2,curveSegments:8}).translate(0,0,-0.145);
      K.add(shell,enamel,0,0,0,{parent:scooter});
      for(const sign of [-1,1]){
        K.add(new T.SphereGeometry(0.2,14,8).scale(1.35,0.83,0.47),enamel,-0.365,0.492,sign*0.145,fit);
        pipe([[-0.628,0.477,sign*0.196],[-0.557,0.585,sign*0.221],[-0.317,0.639,sign*0.235],
          [-0.146,0.552,sign*0.205]],0.007,chrome,fit,15);
        for(let i=0;i<5;i++)K.box(0.065,0.008,0.015,darkRubber,-0.43+i*0.045,0.475,sign*0.231,
          {...fit,rz:0.18});
      }
      const wheelGeo=new T.TorusGeometry(0.159,0.044,7,22);
      for(const [i,x] of [-0.495,0.467].entries()){
        const wheel=K.group(x,0.205,0,0,scooter);wheel.name=i?'Roda dianteira da Vespa':'Roda traseira da Vespa';
        const wheelFit={parent:wheel,cast:false};
        K.add(wheelGeo,darkRubber,0,0,0,wheelFit);
        K.cyl(0.122,0.122,0.072,chrome,0,0,0,{...wheelFit,rx:Math.PI/2},18);
        for(const z of [-0.048,0.048]){
          K.torus(0.104,0.006,M.black,0,0,z,wheelFit,4,18);
          K.cyl(0.037,0.037,0.03,K.iron,0,0,z,{...wheelFit,rx:Math.PI/2},10);
        }
      }
      const fender=new T.SphereGeometry(0.224,21,7,0,Math.PI*2,0,Math.PI*0.47).scale(1.17,0.91,0.48);
      K.add(fender,enamel,0.467,0.216,0,fit);
      const deck=MIRA_BEVELED_PANEL(T,0.655,0.105,0.319,0.061);
      K.add(deck,enamel,0.059,0.332,0,{parent:scooter});
      for(const z of [-0.086,0,0.086]) K.box(0.419,0.012,0.032,darkRubber,0.081,0.388,z,fit);
      const legShield=new T.PlaneGeometry(0.376,0.578,10,10);
      const skin=legShield.attributes.position;
      for(let i=0;i<skin.count;i++){
        const u=skin.getX(i)/0.188,v=(skin.getY(i)+0.289)/0.578;
        skin.setXYZ(i,0.417-0.177*v-0.052*u*u+0.028*Math.sin(v*4),0.32+0.58*v,
          u*(0.146+Math.sin(v*Math.PI)*0.045));
      }
      legShield.computeVertexNormals();
      K.add(legShield,K.mat(0xeedbb2,{roughness:0.32,metalness:0.16,side:T.DoubleSide}),0,0,0,fit);
      for(const sign of [-1,1]){
        pipe([[0.459,0.209,sign*0.043],[0.342,0.351,sign*0.061],[0.235,0.614,sign*0.071],
          [0.182,0.901,sign*0.052]],0.02,chrome);
        pipe([[0.36,0.355,sign*0.147],[0.30,0.587,sign*0.19],[0.245,0.787,sign*0.172],
          [0.211,0.893,sign*0.146]],0.006,chrome);
      }
      K.add(MIRA_BEVELED_PANEL(T,0.243,0.12,0.293,0.051),enamel,0.257,0.908,0,fit);
      K.cyl(0.064,0.066,0.078,chrome,0.397,0.925,0,{...fit,rz:-Math.PI/2},16);
      K.add(new T.SphereGeometry(0.057,13,7,0,Math.PI*2,0,Math.PI*0.47)
        .scale(1,0.31,1).rotateZ(-Math.PI/2),K.mat(0xffe3ab,{roughness:0.23,emissive:0xe9a974,emissiveIntensity:0.28}),
        0.439,0.925,0,fit);
      pipe([[0.248,0.958,-0.247],[0.27,0.962,-0.139],[0.242,0.923,0],[0.27,0.962,0.139],[0.248,0.958,0.247]],
        0.015,chrome);
      for(const sign of [-1,1]){
        K.cyl(0.024,0.026,0.109,darkRubber,0.249,0.958,sign*0.252,{...fit,rx:Math.PI/2},9);
        pipe([[0.243,0.958,sign*0.152],[0.208,1.06,sign*0.207],[0.191,1.124,sign*0.234]],0.007,chrome);
        K.add(MIRA_BEVELED_PANEL(T,0.036,0.087,0.083,0.02),chrome,0.186,1.132,sign*0.237,fit);
      }
      K.add(MIRA_BEVELED_PANEL(T,0.498,0.104,0.285,0.056),saddle,-0.313,0.727,0,{parent:scooter,rz:-0.042});
      pipe([[-0.547,0.751,0],[-0.495,0.767,0.115],[-0.309,0.761,0.134],[-0.102,0.748,0.089]],
        0.005,K.mat(0xc5a68b));
      K.box(0.027,0.063,0.167,K.mat(0x9a2923,{roughness:0.38}),-0.757,0.524,0,fit);
      K.box(0.023,0.151,0.258,chrome,-0.748,0.425,0,fit);
      K.sign('Just Married',0.233,0.113,-0.763,0.425,0,
        {parent:scooter,ry:-Math.PI/2,color:'#9f2939',size:50,bg:'#f5e8d6',w:320,h:112});
      const strings=K.group(0,0,0,0,scooter);strings.name='Fitas e latas da Vespa';
      for(let i=0;i<4;i++){
        const x=-0.89-i*0.159,z=(i%2?-1:1)*(0.12+i*0.037);
        const ribbon=K.mat(i%2?0xe09aa6:0xd9b998,{roughness:0.89});
        pipe([[-0.742,0.374,(i-1.5)*0.034],[-0.824,0.094,z*0.51],[x+0.114,0.026,z*0.75],[x,0.03,z]],
          0.005,ribbon,{parent:strings,cast:false},10);
        K.lathe([[0,0],[0.035,0],[0.04,0.009],[0.04,0.086],[0.034,0.098],[0,0.098]],chrome,x,0.042,z,
          {parent:strings,rz:-Math.PI/2,cast:false},10);
        K.torus(0.029,0.004,K.mat(0x805d47),x+0.098,0.042,z,
          {parent:strings,ry:Math.PI/2,cast:false},4,12);
      }
      K.colR(7.6,8.6,0.6);
      K.slot(6.8,7.8,7.6,8.6,'selfie');
    }

    // ------------------------------------------------------------ parapeito da frente e muros baixos laterais
    {
      const terrace=K.group(0,0,0);terrace.name='Parapeito do terraço da Toscana';
      const fit={parent:terrace,cast:false};
      const coreStone=K.vcol({roughness:.9});
      const wallFace=(name,x,z,length,h,ry=0)=>{
        const wall=K.group(x,0,z,ry,terrace);wall.name=name;
        K.add(new T.BoxGeometry(length,h,.310),honeyS,0,h/2,0,{parent:wall})
          .name='Núcleo estrutural do parapeito';
        const finish=[];
        for(const side of [-1,1])for(let row=0;row<3;row++){
          const step=.572+(row%2)*.065,increment=h/3;
          for(let left=-length/2,i=0;left<length/2-.015;i++){
            const end=Math.min(length/2,left+(i===0&&row%2?step*.58:step));
            const x=(left+end)/2,wide=end-left-.011;
            if(wide>.011){
              const earth=new T.Color(0xc5a983).offsetHSL(0,0,(hs(i,row+8)-.52)*.105);
              finish.push([MIRA_BEVELED_PANEL(T,wide,increment-.012,.064,.012)
                .translate(x,(row+.5)*increment,.175*side),earth]);
            }
            left=end;
          }
        }
        K.merge(finish,coreStone,{parent:wall,cast:false}).name='Três fiadas aparelhadas dos dois lados';
        return wall;
      };
      wallFace('Mureta frontal de cantaria',0,10.35,29.6,.55);
      K.box(29.77,0.031,0.462,travertD,0,0.551,10.35,fit);
      const caps=[],pier=[],bases=[];
      for(let i=0;i<43;i++)caps.push([-14.59+i*0.694,0.605,10.35,0,0.981+hs(i,7)*0.036]);
      K.inst(MIRA_BEVELED_PANEL(T,0.691,0.074,0.497,0.019),travert,caps,fit);
      const urns=K.group(0,0,0,0,terrace);urns.name='Vasos do parapeito';
      const urnFit={parent:urns,cast:false};
      const pot=turned([[0,0],[0.114,0],[0.139,0.049],[0.143,0.08],[0.193,0.16],[0.225,0.304],
        [0.221,0.384],[0.238,0.411],[0.221,0.437],[0.197,0.431],[0.187,0.166],[0,0.11]],14);
      const bushes=[];
      for(const x of [-14.6,-9.8,-4.9,0,4.9,9.8,14.6]){
        pier.push([x,0.412,10.35]);bases.push([x,0.106,10.35]);
        K.add(MIRA_BEVELED_PANEL(T,0.703,0.092,0.701,0.025),travert,x,0.868,10.35,fit);
        K.add(pot,terracotta,x,0.911,10.35,urnFit);
        K.cyl(0.199,0.19,0.024,soil,x,1.308,10.35,urnFit,12);
        K.cyl(0.019,0.027,0.22,branchMaterial,x,1.431,10.35,urnFit,8);
        bushes.push([x,1.573,10.35],[x+0.093,1.537,10.39],[x-0.087,1.526,10.301]);
      }
      K.inst(MIRA_BEVELED_PANEL(T,0.619,0.818,0.617,0.027),honeyS,pier,fit);
      K.inst(MIRA_BEVELED_PANEL(T,0.648,0.163,0.656,0.029),travertD,bases,fit);
      addTreeCrown(bushes,urns,0.71);
      for(const side of [-1,1]){
        const start=side<0?-6.5:-10.6,len=10.6-start,center=(start+10.6)/2;
        wallFace(side<0?'Mureta poente de cantaria':'Mureta nascente de cantaria',
          side*14.85,center,len,.65,Math.PI/2);
        K.box(0.448,0.061,len,travertD,side*14.85,0.657,center,fit);
        const caps=[],count=Math.ceil(len/0.706);
        for(let i=0;i<count;i++){
          const step=len/count;
          caps.push([side*14.85,0.703,start+(i+0.5)*step,0,[1,1,step/0.71]]);
        }
        K.inst(MIRA_BEVELED_PANEL(T,0.499,0.062,0.713,0.017),travert,caps,fit);
        for(const z of [start+0.198,10.12]){
          K.add(MIRA_BEVELED_PANEL(T,0.502,0.723,0.512,0.023),honeyS,side*14.85,0.364,z,fit);
          K.add(MIRA_BEVELED_PANEL(T,0.552,0.068,0.559,0.023),travert,side*14.85,0.751,z,fit);
        }
      }
      [-12,-7.6,-1.6,1.6,6.4,11.6].forEach(x=>K.slot(x,9.55,x,14,'view'));
      K.slot(14,6,20,6,'view');K.slot(14,-6.2,20,-6.2,'view');
    }
    // vagas de conversa espalhadas
    [[-1.2, 0.1], [1.0, 0.2], [-3.0, -0.1], [2.6, 0.9], [-8.6, -2.6], [-6.4, -7.4], [6.8, -7.4], [8.2, 2.4], [-11.2, 1.8], [10.8, 1.6], [-2.4, 8.6], [-0.4, -7.6]].forEach(([x, z]) => K.slot(x, z, x + (R() - 0.5), z + (R() - 0.5), 'talk'));
    K.slot(-5.6, -7.6, -5.6, -9.3, 'bar');

    // ------------------------------------------------------------ andorinhas e pétalas no pátio
    {
      const flock=K.group();flock.name='Bando de andorinhas';flock.userData.noCol=true;
      const feathers=K.juntar([
        [new T.SphereGeometry(0.037,8,5).scale(0.78,0.7,1.72),0x343c49],
        [new T.SphereGeometry(0.026,7,5).scale(1,0.88,1.05).translate(0,0.004,0.057),0x282f3a],
        [new T.ConeGeometry(0.009,0.024,5).rotateX(Math.PI/2).translate(0,-0.004,0.085),0x7c674f],
        ...[-1,1].map(side=>[new T.ConeGeometry(0.017,0.113,4).rotateX(-Math.PI/2)
          .rotateY(side*0.39).translate(side*0.028,-0.003,-0.093),0x28313f]),
      ]);
      const body=new T.InstancedMesh(feathers,new T.MeshLambertMaterial({vertexColors:true}),9);
      body.name='Corpos de cauda bifurcada';
      const shape=[[0,0,0.031],[0.093,0.007,0.059],[0.208,-0.007,-0.019],[0.31,-0.019,-0.111],
        [0.226,-0.014,-0.083],[0.141,-0.007,-0.062],[0.01,0.004,-0.031],[0.106,0.011,0.012]];
      const wings=[-1,1].map(side=>{
        const geom=new T.BufferGeometry();
        geom.setAttribute('position',new T.Float32BufferAttribute(shape.flatMap(([x,y,z])=>[x*side,y,z]),3));
        const triangles=[];
        for(let i=0;i<7;i++)triangles.push(7,side===1?i:(i+1)%7,side===1?(i+1)%7:i);
        geom.setIndex(triangles);geom.computeVertexNormals();
        const part=new T.InstancedMesh(geom,new T.MeshLambertMaterial({color:0x343a46,side:T.DoubleSide}),9);
        part.name=side===1?'Asas direitas das andorinhas':'Asas esquerdas das andorinhas';
        return part;
      });
      for(const model of [body,...wings]){
        model.frustumCulled=false;model.userData.noCol=true;model.raycast=()=>{};flock.add(model);
      }
      const pose=new T.Object3D(),matrix=new T.Matrix4(),flap=new T.Matrix4();
      K.tick((dt,t)=>{
        for(let i=0;i<9;i++){
          const a=t*(0.35+i*0.03)+i*0.7,r=8+i%3*4,cx=i<5?0:7,cz=i<5?-6:46,cy=i<5?10+i%3:22;
          pose.position.set(cx+Math.cos(a)*r,cy+Math.sin(a*2.3)*1.2,cz+Math.sin(a)*r*0.6);
          pose.rotation.set(0.11*Math.cos(a*2.3),Math.atan2(-Math.sin(a),Math.cos(a)*0.6),0.12+0.09*Math.sin(a+i),'YXZ');
          pose.updateMatrix();
          body.setMatrixAt(i,pose.matrix);
          for(const [j,wing] of wings.entries()){
            matrix.multiplyMatrices(pose.matrix,flap.makeRotationZ((j===0?-1:1)*(0.19+Math.sin(t*14+i)*0.49)));
            wing.setMatrixAt(i,matrix);
          }
        }
        for(const model of [body,...wings])model.instanceMatrix.needsUpdate=true;
      });
      const petals=[[],[]];
      for(let k=0;k<260;k++){
        const x=-3+R()*6,z=1.5+R()*4.8;
        if(R()<0.5)petals[k%2].push([x,0.058,z,R()*6,0.68+hs(k,11)*0.72]);
        else petals[k%2].push([-14+R()*28,0.023,-1+R()*10,R()*6,0.7+hs(k,12)*0.63]);
      }
      const petal=new T.BufferGeometry();
      petal.setAttribute('position',new T.Float32BufferAttribute([
        0,0,0.024,-0.017,0.006,0.003,-0.013,0.01,-0.014,0,0.009,-0.025,
        0.018,0.005,-0.016,0.017,0.007,0.006,0,0.001,-0.003,
      ],3));
      petal.setIndex([0,6,1,1,6,2,2,6,3,3,6,4,4,6,5,5,6,0]);petal.computeVertexNormals();
      const loose=K.group();loose.name='Pétalas espalhadas pelo pátio';loose.userData.noCol=true;
      for(const [i,color] of [0xf3d7cb,0xe6abb5].entries())K.inst(petal,
        new T.MeshLambertMaterial({color,side:T.DoubleSide}),petals[i],{parent:loose,cast:false}).receiveShadow=false;
    }
    K.borboletas({pontos:[[-7.6,-5.6],[5.2,-5.6],[-7.6,-0.8],[8.2,9.5],[-8.6,9.5],[14,2.4]],
      y:0.7,n:4,tam:1.5,cores:[0xf6f2e6,0xf2b630,0xe87a30]});
    // ------------------------------------------------------------ balão de ar quente atrás da villa
    {
      const colors=['#b7473e','#e6b854','#497f9f','#e5d7b8','#af453d','#4e7c62','#c49352','#e5d7b8'];
      const textile=K.canvasTex(512,256,(c,w,h)=>{
        for(let k=0;k<16;k++){
          const x=k*w/16,span=w/16,shade=c.createLinearGradient(x,0,x+span,0);
          shade.addColorStop(0,'#705a48');shade.addColorStop(0.16,colors[k%colors.length]);
          shade.addColorStop(0.81,colors[k%colors.length]);shade.addColorStop(1,'#6f5b4c');
          c.fillStyle=shade;c.fillRect(x,0,span+1,h);
          c.strokeStyle='rgba(240,216,183,.41)';c.beginPath();c.moveTo(x+1,0);c.lineTo(x+1,h);c.stroke();
        }
        c.strokeStyle='rgba(74,55,49,.4)';c.lineWidth=2;
        for(const y of [39,79,123,171,215]){
          c.beginPath();c.moveTo(0,y);c.lineTo(w,y);c.stroke();
        }
        c.fillStyle='#776254';c.fillRect(0,h-13,w,13);
      });
      const envelope=turned([[0.64,-3.53],[0.82,-3.18],[1.39,-2.79],[2.21,-1.71],[2.98,-0.62],
        [3.44,0.51],[3.51,1.61],[3.23,2.66],[2.69,3.39],[1.86,3.9],[0.87,4.18],[0,4.29]],64);
      const pp=envelope.attributes.position,uv=envelope.attributes.uv;
      for(let i=0;i<pp.count;i++){
        const x=pp.getX(i),z=pp.getZ(i),y=pp.getY(i);
        const ridge=1+0.034*Math.cos(uv.getX(i)*16*Math.PI*2)*Math.sin((y+3.54)/7.84*Math.PI);
        pp.setXYZ(i,x*ridge,y,z*ridge);
      }
      envelope.computeVertexNormals();
      const balloon=K.group(0,-40,0);
      balloon.name='Balão do Chianti';
      const fit={parent:balloon,cast:false,recv:false};
      K.add(envelope,new T.MeshLambertMaterial({map:textile,side:T.DoubleSide}),0,5.12,0,fit);
      K.torus(0.678,0.041,chestnut,0,1.594,0,{...fit,rx:Math.PI/2},5,24);
      const basket=K.group(0,0,0,0,balloon);
      basket.name='Cesto de vime do balão';
      const weave=[];
      weave.push([new T.BoxGeometry(1.105,0.101,0.983).translate(0,-0.386,0),0x7d5634]);
      for(const side of [-1,1])for(let j=0;j<9;j++){
        const y=-0.35+j*0.075,w=0.966+j*0.019,d=0.89+j*0.015;
        const c=[0x9b713f,0xb08651,0x916438][j%3];
        weave.push([new T.BoxGeometry(w,0.065,0.048).translate(0,y,side*d/2),c]);
        weave.push([new T.BoxGeometry(0.048,0.065,d).translate(side*w/2,y,0),c]);
      }
      for(const side of [-1,1])for(let j=-5;j<=5;j++){
        weave.push([new T.BoxGeometry(0.026,0.68,0.038).translate(j*0.09,0,side*0.47),0xc29761]);
        weave.push([new T.BoxGeometry(0.038,0.68,0.026).translate(side*0.52,0,j*0.082),0xb0804a]);
      }
      K.merge(weave,new T.MeshLambertMaterial({vertexColors:true}),{parent:basket,cast:false,recv:false});
      for(const side of [-1,1])for(const sign of [-1,1]){
        const cord=new T.LineCurve3(new T.Vector3(side*0.503,0.301,sign*0.447),new T.Vector3(side*0.44,1.604,sign*0.432));
        K.add(new T.TubeGeometry(cord,1,0.016,6),rackOak,0,0,0,fit);
        K.torus(0.055,0.012,K.iron,side*0.505,0.309,sign*0.442,fit,4,11);
      }
      K.cyl(0.125,0.141,0.131,K.iron,0,0.788,0,fit,10);
      const flame=K.lathe([[0,0],[0.084,0],[0.122,0.153],[0.095,0.352],[0.049,0.59],[0,0.72]],
        K.glow(0xffad4f,2.25),0,0.85,0,fit,10);
      flame.name='Chama do balão';
      const glare=K.halo(0,1.23,0,1.49,0xffad58,0.86,balloon);
      K.tick((dt,t)=>{
        const u=t%240/240,k=Math.floor(t/240);
        balloon.position.set(-34+u*22+Math.sin(t*0.05)*1.5,-14+u*70,-70-k%2*8);
        balloon.rotation.set(0.031*Math.sin(t*0.3),t*0.02,0.047*Math.cos(t*0.22));
        const fire=Math.sin(t*0.7)>0.55||t%13<1.2;
        flame.visible=glare.visible=fire;
        if(fire){
          flame.scale.set(1,0.84+Math.sin(t*31)*0.23,1);
          glare.material.opacity=0.75+Math.sin(t*22)*0.19;
        }
      });
    }
    // brilho geral (manchas de luz quente no chão)
    K.pool(-1.2, -3.2, 4.2, 0xffc080, 0.18); K.pool(10.6, -6.2, 2.2, 0xffd0a0, 0.2); K.pool(-9.6, 3.6, 2.2, 0xffb070, 0.15); K.pool(-11.0, -7.8, 2.4, 0xffb060, 0.25);
    // menos reflexo da sala neutra: a sombra pega o azul do céu e o lado do sol fica dourado
    K.reflexo(0.25);
    // velas, lampiões e fogo oscilando um pouco
    K.tremular({ amp: 0.08 });
    // poeira dourada flutuando na luz baixa sobre o pátio
    K.particles({ modo: 'paira', x0: -14, x1: 14, z0: -10, z1: 10, y0: 0.6, y1: 4.5, n: 90, cor: [0xffd890, 0xfff0c8, 0xffc070], tam: 0.03, vel: 0.15, balanco: 0.4, add: true, opacity: 0.5, pisca: 0.7 });
  },
  // ninho do sniper: peitoril e ameias da torre de vigia
  ninho(K,g){
    const T=K.T;
    const lookout=K.group(0,0,0,0,g);
    lookout.name='Peitoril de arenito da torre';
    const N=K.ninhoPecas(lookout,{roughness:0.96});
    const stone=0xb59b77;
    N.tampo(stone,{x0:-2.97,x1:2.74,z0:-1.297,z1:-0.4,h:0.174,seed:31,mat:{relief:0.35},draw:(c,w,h,R)=>{
      c.fillStyle='#7d6b57';c.fillRect(0,0,w,h);
      let x=0;
      while(x<w){
        const blockWidth=60+R()*124;
        let y=-R()*51;
        while(y<h){
          const blockHeight=53+R()*63,base=155+R()*34;
          c.fillStyle=`rgb(${base+16},${base},${base-28})`;
          c.beginPath();c.moveTo(x+4,y+2+R()*3);c.lineTo(x+blockWidth-4,y+3+R()*3);
          c.lineTo(x+blockWidth-4,y+blockHeight-3);
          c.lineTo(x+3+R()*3,y+blockHeight-2-R()*3);c.closePath();c.fill();
          c.strokeStyle='rgba(244,225,195,.24)';c.lineWidth=2;c.stroke();
          y+=blockHeight;
        }
        x+=blockWidth;
      }
      K.manchas(c,w,h,R,145,['94,76,60','211,190,163'],3,24,0.29);
      for(let i=0;i<30;i++){
        c.fillStyle=i%3===0?'rgba(198,138,47,.45)':'rgba(137,147,108,.34)';
        c.beginPath();c.arc(R()*w,R()*h,2+R()*7,0,Math.PI*2);c.fill();
      }
      K.grain(c,w,h,18);
    }});
    N.geo(MIRA_BEVELED_PANEL(T,5.56,0.139,0.463,0.032),0x9d8465,0,-0.941,-1.227)
      .box(5.49,0.125,0.323,0x92795c,0,-1.062,-1.214);
    const R=K.rng(33);
    for(let row=0;row<4;row++)for(let i=0;i<8;i++){
      const x=(i-3.5)*0.684+(row%2-0.5)*0.13,c=new T.Color(0xa18767).offsetHSL(0,0,(R()-0.5)*0.15);
      N.geo(MIRA_BEVELED_PANEL(T,0.669,0.294,0.32,0.035),c,x,-1.274-row*0.31,-1.177);
    }
    const bracket=new T.Shape();
    bracket.moveTo(-0.18,0);bracket.lineTo(0.32,0);bracket.lineTo(0.27,-0.416);
    bracket.lineTo(0.09,-0.36);bracket.quadraticCurveTo(0.03,-0.183,-0.18,-0.141);bracket.closePath();
    const support=new T.ExtrudeGeometry(bracket,{depth:0.17,bevelEnabled:false,curveSegments:5}).rotateY(Math.PI/2);
    for(let x=-2.41;x<2.48;x+=0.525)N.geo(support.clone(),0x8e755a,x,-1.034,-1.432);
    for(const side of [-1,1]){
      const inset=side<0?0.127:0;
      for(let i=0;i<7;i++){
        const y=-0.601+i*0.256;
        for(let j=0;j<2;j++){
          const hue=new T.Color(stone).offsetHSL(0,0,(R()-0.5)*0.11);
          N.geo(MIRA_BEVELED_PANEL(T,0.437,0.25,0.822,0.033),hue,side*(2.135+inset+j*0.454),y,-0.836+i%2*0.037);
        }
      }
      N.geo(MIRA_BEVELED_PANEL(T,0.963,0.153,0.876,0.04),0xbba381,side*(2.394+inset),1.204,-0.817);
    }
    N.fim();

    const ivy=K.group(0,0,0,0,lookout);
    ivy.name='Hera das ameias';
    const vine=new T.CatmullRomCurve3([[1.874,-0.82,-1.01],[1.876,-0.42,-0.92],[1.872,-0.101,-1.09],
      [1.869,0.196,-0.88],[1.876,0.435,-1.01],[1.869,0.775,-0.86],[1.88,1.158,-0.91]].map(p=>new T.Vector3(...p)));
    const ivyFit={parent:ivy,cast:false,recv:false};
    K.add(new T.TubeGeometry(vine,25,0.017,5),K.mat(0x514b31,{roughness:0.95}),0,0,0,ivyFit);
    const leafGeo=new T.BufferGeometry();
    leafGeo.setAttribute('position',new T.Float32BufferAttribute([
      0,-0.075,0, 0.071,-0.034,0, 0.107,0.014,0.012,0.051,0.022,0.006,0,0.115,0.007,
      -0.051,0.022,0.012,-0.095,0.015,0.014,-0.071,-0.035,0.008,0,0.014,0.037,
    ],3));
    leafGeo.setIndex([0,1,8,1,2,8,2,3,8,3,4,8,4,5,8,5,6,8,6,7,8,7,0,8]);
    leafGeo.computeVertexNormals();
    const leaves=[[],[]];
    for(let i=0;i<38;i++){
      const p=vine.getPoint((i+0.35)/38),direction=i%2?1:-1;
      leaves[i%2].push([p.x-0.016,p.y-0.018+R()*0.06,p.z+direction*(0.052+R()*0.041),
        -Math.PI/2,0.57+R()*0.49,R()*0.21,direction*(0.32+R()*0.37)]);
    }
    for(const [i,color] of [0x345b34,0x58794b].entries()){
      K.inst(leafGeo,K.mat(color,{side:T.DoubleSide,roughness:0.93}),leaves[i],ivyFit).receiveShadow=false;
    }

    const lizard=K.group(-1.9,-0.784,-0.953,Math.PI/2,lookout);
    lizard.name='Lagartixa sobre o peitoril';
    const scale=K.mat(0x7f8751,{roughness:0.91}),skin=K.mat(0x606e41,{roughness:0.86}),eyes=K.mat(0x332d1d);
    const reptile={parent:lizard,cast:false,recv:false};
    K.add(new T.SphereGeometry(0.045,10,7).scale(2,0.51,0.82),scale,0,0.031,0,reptile);
    for(const sign of [-1,1])for(const [x,outward] of [[-0.051,-1],[0.057,1]]){
      const shoulder=new T.Vector3(x,0.027,sign*0.023),elbow=new T.Vector3(x+outward*0.034,0.013,sign*0.052);
      const foot=new T.Vector3(x+outward*0.016,0.006,sign*0.069);
      K.add(new T.TubeGeometry(new T.CatmullRomCurve3([shoulder,elbow,foot]),6,0.008,5),skin,0,0,0,reptile);
      for(let i=0;i<3;i++){
        const toe=foot.clone().add(new T.Vector3((i-1)*0.012+outward*0.016,-0.004,sign*0.012));
        K.add(new T.TubeGeometry(new T.LineCurve3(foot,toe),1,0.0026,4),scale,0,0,0,reptile);
      }
    }
    const head=K.group(0.008,0,0,0,lizard);
    head.name='Cabeça da lagartixa';
    K.add(new T.SphereGeometry(0.029,10,7).scale(1.47,0.7,0.89),skin,0.087,0.041,0,{parent:head,cast:false});
    for(const sign of [-1,1]){
      K.sphere(0.0053,eyes,0.102,0.05,sign*0.021,{parent:head,cast:false},7,4);
      K.sphere(0.0019,K.mat(0x9c7945),0.103,0.051,sign*0.025,{parent:head,cast:false},6,4);
    }
    const tailPath=new T.CatmullRomCurve3([[-0.069,0.025,0],[-0.135,0.018,0.018],[-0.196,0.009,0.037],
      [-0.255,0.006,0.047],[-0.309,0.005,0.022]].map(p=>new T.Vector3(...p)));
    const tail=new T.TubeGeometry(tailPath,17,0.014,7),taper=tail.attributes.position;
    for(let i=0;i<taper.count;i++){
      const u=Math.floor(i/8)/17,p=tailPath.getPointAt(u),factor=1-u*0.89;
      taper.setXYZ(i,p.x+(taper.getX(i)-p.x)*factor,p.y+(taper.getY(i)-p.y)*factor,p.z+(taper.getZ(i)-p.z)*factor);
    }
    tail.computeVertexNormals();
    K.add(tail,skin,0,0,0,reptile);
    K.tick((dt,t)=>{head.rotation.y=Math.sin(t*0.71)*0.13;head.rotation.z=Math.cos(t*0.53)*0.065;});
  },
});
