
// ---- 10-expresso.js
// 10 · Expresso Oriente: noite de partida de um trem de luxo de 1934 numa gare art déco.
// Plataforma de pedra com o trem azul-marinho e dourado ao fundo; dois vagões em corte (restaurante e salão) mostram o interior
// como num diorama. Passarela de ferro elevada na frente (nível 1). O sniper está na torre do relógio da fachada, do outro lado dos trilhos.
Object.assign(MIRA_CENARIOS[9], {
  id: 'expresso',
  nome: 'Expresso Oriente',
  lugar: 'Gare do Oriente, plataforma 1',
  hora: 'noite de partida, 1934',
  resumo: 'O expresso de luxo azul e dourado espera o apito: vagão-restaurante com abajures, salão com piano, locomotiva soltando vapor, carregadores, malas e baús. Todo mundo tem um bilhete e um segredo.',
  sniper: { pos: [2, 23.6, 48.6], desc: 'torre do relógio da fachada da estação, do outro lado dos trilhos' },
  niveis: [
    { nome: 'plataforma e vagões', y: 0, x0: -14.5, x1: 14.5, z0: -12.0, z1: 10.0 },
    { nome: 'passarela de ferro', y: 3.6, x0: -13.6, x1: 13.6, z0: 6.6, z1: 9.4 },
  ],
  escadas: [{ de: 0, para: 1, a: [-5.3, 8.75], b: [-13.0, 8.7], rotulo: 'passarela de ferro' }],
  convidados: 28,
  inicio: [1.6, 3.4, 0],
  // cores de luz e neblina em valores lineares (o motor não converte; antes eram 0x121828, 0x8496c8/0x3a2e24, 0xa4b6ff e 0xffb070 lidos como lineares,
  // que saíam desbotados): noite de verdade, sombra no azul do céu, luz quente só onde há lâmpada
  ambiente: {
    ceu: ['#04060d', '#0a1128', '#18203f', '#3a2c3c'], neblina: [0x020205, 60, 175], hemi: [0x3b4e93, 0x0b0704, 0.5],
    sol: [0x5f77ff, 0.8, -16, 26, 22], preenche: [0xff6f29, 0.24], exposicao: 0.9, bloom: 0.7,
  },
  // o que os convidados fazem parados em cada tipo de vaga (anims do jogo: 22 mãos para trás, 23 braços cruzados, 24 esfregando as mãos, 25 reverência)
  rotinas: { view: [22, 23, 0], talk: [4, 4, 4, 23] },
  guardaRoupa: {
    ternos: [[0x2a2c30, 'terno risca de giz grafite'], [0x1b2238, 'terno azul-marinho'], [0x5a4632, 'terno de tweed marrom'], [0xcfc3a6, 'terno de linho bege'], [0x16161a, 'smoking preto'], [0x3d4a3a, 'terno verde-oliva'], [0x6a6a70, 'terno cinza-pombo']],
    vestidos: [[0x7a1424, 'vestido bordô'], [0x1b1b22, 'vestido preto de franjas'], [0xd8c9a8, 'vestido champanhe'], [0x2a4a6a, 'vestido azul-petróleo'], [0x5a2a5a, 'vestido ameixa'], [0xe8e2d6, 'vestido marfim'], [0x2f5a46, 'vestido verde-jade']],
    vestidoChance: 0.45, longo: 0.5, taca: 0.45, tacas: ['coupe', 'coupe', 'tumbler', 'wine'], drinks: [0xf2d070, 0xffd9a0, 0xb3122e, 0xd98a2a],
    extra(o, r) {
      const pk = (a) => a[Math.floor(r() * a.length)];
      if (!o.dress) {
        const h = r();
        if (h < 0.55) { o.hat = 'fedora'; o.hatColor = pk([0x2a2622, 0x4a3a2a, 0x5a5a5e, 0x1b1b1f, 0x6a5a44]); o.hatBand = 0x16161a; o.name += ', chapéu fedora'; }
        else if (h < 0.72) { o.hat = 'bowler'; o.hatColor = 0x16161a; o.name += ', chapéu-coco'; }
        else if (h < 0.8) { o.hat = 'boater'; o.hatBand = pk([0x1b2238, 0x8b1e2d]); o.name += ', chapéu de palha'; }
        if (r() < 0.35) { o.coat = pk([0x3a3a3e, 0x5a4a3a, 0x1f2430, 0x8a7a5a]); o.name += ', sobretudo'; }
        if (r() < 0.12) { o.propL = 'cane'; o.name += ', bengala'; } else if (r() < 0.12) { o.propL = 'book'; o.propColor = 0xeee6d0; o.name += ', jornal dobrado'; }
      } else {
        const h = r();
        if (h < 0.5) { o.hat = 'bowler'; o.hatColor = pk([0x7a1424, 0x1b1b22, 0x2a4a6a, 0xd8c9a8, 0x5a2a5a]); o.name += ', chapéu cloche'; }
        else if (h < 0.62) { o.hat = 'beret'; o.hatColor = pk([0x1b1b22, 0x7a1424]); o.name += ', boina'; }
        if (r() < 0.6) o.hairStyle = 'bob';
        if (r() < 0.4) { o.scarf = pk([0xd9c8a8, 0x8a5a32, 0xf2eee6]); o.name += ', estola de pele'; }
        if (r() < 0.3) { o.gloves = pk([0xf2eee6, 0x16161a]); o.name += ', luvas longas'; }
        if (r() < 0.18) { o.coat = pk([0x3a2a3a, 0x8a7a5a, 0x1f2430]); o.name += ', casaco de lã'; }
      }
      // garçons do vagão-restaurante, de jaqueta branca e bandeja (qualquer convidado pode ser sorteado, o agente também)
      if (!o.dress && r() < 0.12) { Object.assign(o, { main: 0xf2eee6, pants: 0x1b2238, shirt: 0xf6f3ec, tie: 0x16161a, bow: true, prop: 'tray', trayUp: true, glass: false, hat: false, coat: 0, propL: false, pocket: 0 }); o.name = 'garçom do vagão-restaurante, de jaqueta branca e bandeja' + (o.beard ? ', de barba' : ''); }
    },
  },
  elenco: [
    { x: -5.4, z: -8.5, rot: 0.3, anim: 6, fala: 'Senhores passageiros, o Expresso parte às vinte e uma e quarenta. Pontualmente.', outfit: { dress: false, epaulets: 0xd9a441, pocketWatch: true, beardStyle: 'waxed', main: 0x152447, pants: 0x152447, shirt: 0xf6f3ec, tie: 0x152447, skin: 1, hair: 0x6b4a2b, beard: true, hat: 'cap', hatColor: 0x152447, hatBand: 0xd9a441, pocket: 0xd9a441, accent: 0xd9a441, prop: 'whistle', name: 'condutor Maurice, de quepe azul com galão dourado, apito e relógio de bolso' } },
    { x: -4.75, z: -7.55, rot: 1.57, anim: 10, fala: 'Cuidado com esse baú, madame, pesa mais do que parece.', outfit: { dress: false, epaulets: 0xd9a441, zipJacket: true, main: 0x5a0e18, pants: 0x1b1b1f, shirt: 0xf6f3ec, tie: 0x16161a, skin: 4, hair: 0x1a1411, hat: 'cap', hatColor: 0xc8102a, hatBand: 0x16161a, gloves: 0xf2eee6, name: 'carregador Abdel, de quepe vermelho e luvas brancas' } },
    { x: 0.9, z: -4.6, rot: -0.5, anim: 0, fala: 'As pequenas células cinzentas, mon ami, nunca tiram férias.', outfit: { dress: false, beardStyle: 'waxed', pocketWatch: true, vest: 0x3a3c42, main: 0x2a2c30, pants: 0x2a2c30, shirt: 0xf6f3ec, tie: 0x8b1e2d, bow: true, skin: 0, hair: 0x1a1411, beard: true, hat: 'bowler', hatColor: 0x16161a, coat: 0x34343a, pocket: 0xf6f3ec, prop: 'cane', propL: 'magnifier', name: 'detetive belga Hercule, de bigode encerado, chapéu-coco e bengala' } },
    { x: -1.4, z: -6.3, rot: -2.3, anim: 4, fala: 'Em São Petersburgo, os trens esperavam por mim.', outfit: { dress: true, gown: true, satin: true, robe: 'round', fittedSleeves: true, furCoat: true, necklace: 'pearls', main: 0x3a1a4a, skin: 0, hair: 0xd9b46a, hairStyle: 'bun', earring: true, hat: 'tiara', coat: 0xeee6d8, scarf: 0xf6f2ea, gloves: 0xf6f2ea, accent: 0xc9ced6, glass: 'coupe', drink: 0xf2d070, name: 'princesa Natalia Dragomiroff, de casaco de arminho e tiara' } },
    { x: 2.45, z: -10.25, rot: 0.5, anim: 10, fala: 'Linguado ao molho Mornay. E ninguém desce antes da sobremesa.', outfit: { dress: false, chefCoat: true, beardStyle: 'mustache', main: 0xf6f3ec, pants: 0x2a2a2e, shirt: 0xf6f3ec, tie: 0xf6f3ec, skin: 2, hair: 0x3b2a1e, beard: true, hat: 'chef', apron: 0xf6f3ec, scarf: 0xc8322f, prop: 'tray', name: 'chef Auguste, de touca alta e lenço vermelho' } },
    { x: -10.5, z: -1.2, rot: 0.6, anim: 6, fala: 'Extra! Extra! Herdeiro americano desaparece no túnel do Simplon!', outfit: { dress: false, vestOnly: true, main: 0x5a4a3a, pants: 0x3a3028, shirt: 0xe8dcc0, tie: 0x5a4a3a, skin: 2, hair: 0x8a3a22, hat: 'cap', hatColor: 0x6a5a48, hatBand: 0x5a4a3a, scarf: 0x2a4a6a, prop: 'book', propColor: 0xeee6d0, name: 'jornaleiro Pippo, de boné de tweed e pilha de jornais' } },
    { x: 5.3, z: 1.42, rot: 0, anim: 7, fala: 'Meu marido também viajava neste trem. Uma vez.', outfit: { dress: true, gown: true, satin: false, robe: 'round', fittedSleeves: true, necklace: 'pearls', main: 0x111114, skin: 0, hair: 0x1a1411, hairStyle: 'bun', hat: 'veil', hatColor: 0x0c0c10, gloves: 0x111114, accent: 0xf2eee6, clutch: true, name: 'viúva misteriosa, de luto fechado e véu negro' } },
    { x: 7.5, z: -10.4, rot: 0.9, anim: 19, fala: 'Doze atmosferas na caldeira. Ela quer partir.', outfit: { dress: false, zipJacket: true, shoeStyle: 'boot', main: 0x3a4250, pants: 0x3a4250, shirt: 0x5a5a5a, tie: 0x3a4250, skin: 3, hair: 0x3b2a1e, beard: true, hat: 'cap', hatColor: 0x2a3550, hatBand: 0xf2eee6, scarf: 0xc8322f, gloves: 0x2a2622, apron: 0x2a2622, name: 'maquinista Gaston, de macacão sujo de carvão e lenço vermelho' } },
  ],
  missoes: [
    { k: 'mala', label: 'Trocar a mala no carrinho', where: 'carrinho de bagagem, porta do vagão-restaurante', s: [-3.4, -6.55], l: [-3.4, -7.6] },
    { k: 'relogio', label: 'Adiantar o relógio da estação', where: 'manivela na coluna do relógio, sobre o tênder', s: [4.8, -8.25], l: [4.8, -9.15] },
    { k: 'sinal', label: 'Virar o sinal ferroviário', where: 'ponta da plataforma, na frente da locomotiva', s: [13.2, -6.6], l: [14.0, -7.5] },
    { k: 'bau', label: 'Trocar a etiqueta do baú', where: 'carrinho de baús, perto da cabine', s: [7.6, -5.85], l: [7.6, -6.9] },
    { k: 'jornal', label: 'Esconder o bilhete no jornal', where: 'banca de jornais, à esquerda', s: [-11.35, -3.0], l: [-12.4, -3.0] },
    { k: 'vapor', label: 'Fechar a válvula de vapor', where: 'lateral da locomotiva', s: [10.2, -8.6], l: [10.2, -9.45] },
    { k: 'painel', label: 'Mudar o destino no painel de palhetas', where: 'painel de partidas, à direita', s: [9.7, -3.45], l: [9.7, -4.4] },
    { k: 'abajur', label: 'Trocar o abajur da mesa 3', where: 'vagão-restaurante, mesa 3', s: [-0.8, -10.2], l: [-0.8, -11.8], apoios: [[-.8, .7775, -11.53], [-.485, .7775, -11.48]] },
    { k: 'placa', label: 'Virar a placa de Istambul', where: 'passarela de ferro, lado da frente', s: [5.0, 7.45], l: [5.0, 8.1], lv: 1 },
  ],
  build(K) {
    const T = K.T, M = K.M, R = K.r, root = K.root;
    const PI = Math.PI;

    // ------------------------------------------------------------ materiais
    const navy = K.mat(0x152447, { roughness: 0.3, metalness: 0.25 }), navyD = K.mat(0x0d1730, { roughness: 0.4, metalness: 0.2 });
    const gilt = K.metal(0xd4a34a, 0.25), brass = K.brass, iron = K.iron, ironG = K.metal(0x24302c, 0.5);
    const cream = K.mat(0xeadfc6, { roughness: 0.6 }), black = K.mat(0x121216, { roughness: 0.3, metalness: 0.35 });
    const teak = K.mat(0x6a3e20, { roughness: 0.45 }), teakD = K.mat(0x3e2412, { roughness: 0.5 });
    const velvetB = K.mat(0x1f3a6a, { roughness: 0.9 }), velvetR = K.mat(0x4e0c16, { roughness: 0.9 });
    const stoneM = K.mat(0xb6ab98, { roughness: 0.85 }), roofM = K.mat(0x2a2e36, { roughness: 0.55, metalness: 0.3, side: T.DoubleSide });
    const steel = K.metal(0xaab0b8, 0.3);
    const pk = (a) => a[Math.floor(R() * a.length)];
    const UP = new T.Vector3(0, 1, 0);
    const brickTex = (rep, base = [112, 52, 36]) => K.canvasTex(512, 512, (g, w, h) => {
      g.fillStyle = '#3a2c24'; g.fillRect(0, 0, w, h); const bh = 32, bw = 64;
      for (let j = 0; j < h / bh; j++) for (let i = -1; i < w / bw + 1; i++) { const x = i * bw + (j % 2) * bw / 2, v = R(); g.fillStyle = `rgb(${base[0] + v * 40 | 0},${base[1] + v * 22 | 0},${base[2] + v * 14 | 0})`; g.fillRect(x + 2, j * bh + 2, bw - 4, bh - 4); }
      K.grain(g, w, h, 14);
    }, rep);
    const enamel = (text, w = 512, h = 128, bg = '#1b3a8a', fg = '#f4f1e8') => K.canvasTex(w, h, (g) => {
      g.fillStyle = bg; g.fillRect(0, 0, w, h); g.strokeStyle = fg; g.lineWidth = 7; g.strokeRect(10, 10, w - 20, h - 20);
      g.fillStyle = fg; g.font = `700 ${Math.round(h * 0.52)}px Georgia, serif`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(text, w / 2, h / 2 + 4);
      for (let k = 0; k < 7; k++) { g.fillStyle = 'rgba(20,20,24,.75)'; g.beginPath(); g.arc(R() < 0.5 ? R() * 24 : w - R() * 24, R() * h, 2 + R() * 5, 0, 7); g.fill(); }
      g.fillStyle = '#d9d4c4'; for (const [x, y] of [[22, 22], [w - 22, 22], [22, h - 22], [w - 22, h - 22]]) { g.beginPath(); g.arc(x, y, 5, 0, 7); g.fill(); }
    });

    const stationPart=(name,x=0,y=0,z=0,ry=0,parent=root)=>{
      const node=K.group(x,y,z,ry,parent);node.name=name;return node;
    };
    const stationAdd=(parent,name,geometry,finish,x=0,y=0,z=0,options={})=>{
      const node=K.add(geometry,finish,x,y,z,{parent,cast:false,...options});
      node.name=name;return node;
    };
    const stationPanel=(w,h,d,r=.018)=>MIRA_BEVELED_PANEL(T,w,h,d,r);
    const stationLathe=(profile,sides=16)=>new T.LatheGeometry(profile.map(([r,y])=>new T.Vector2(r,y)),sides);
    const stationMerge=(parent,name,parts,finish)=>{
      const node=K.merge(parts,finish,{parent,cast:false});node.name=name;return node;
    };
    const stationRod=(a,b,r,sides=7)=>{
      const origin=new T.Vector3(...a),target=new T.Vector3(...b),axis=target.clone().sub(origin);
      const geometry=new T.CylinderGeometry(r,r,axis.length(),sides);
      const q=new T.Quaternion().setFromUnitVectors(new T.Vector3(0,1,0),axis.normalize());
      return geometry.applyMatrix4(new T.Matrix4().makeRotationFromQuaternion(q))
        .translate(...origin.lerp(target,.5).toArray());
    };
    const trackBase = -.989, railTop = trackBase + .132, gauge = .72;
    const rollingSteel=K.vcol({roughness:.54,metalness:.44,emissive:0x464149,emissiveIntensity:.38});
    const rollingPaint=K.vcol({roughness:.46,metalness:.28,emissive:0x45444c,emissiveIntensity:.30});
    const rollingBrass=K.vcol({roughness:.45,metalness:.48,emissive:0x795031,emissiveIntensity:.34});
    const runningRed=0x9e2d27,runningDark=0x353137;
    const railAxle=(r,length,sides=12)=>new T.CylinderGeometry(r,r,length,sides).rotateX(PI/2);
    const railBar=(r,length,sides=12)=>new T.CylinderGeometry(r,r,length,sides).rotateZ(PI/2);
    const flushBolt=(x,y,z,r=.023,h=.035)=>railAxle(r,h,6).translate(x,y,z);
    const railBumper=(name,parent,x,y,out)=>{
      const bumper=stationPart(name,x,y,0,0,parent);
      const gear=[[stationPanel(.16,.28,2.43,.045),0x8b2e25]];
      for(const z of [-.78,.78]){
        gear.push([railBar(.068,.194).translate(out*.135,0,z),0x575662],
          [railBar(.127,.067,18).translate(out*.229,0,z),0x989da3],
          [new T.SphereGeometry(.119,12,6).scale(.22,1,1).translate(out*.257,0,z),0x687077]);
        for(const y of [-.078,.078])gear.push([railBar(.022,.028,6).translate(out*.093,y,z),0xb39b85]);
      }
      gear.push([railBar(.068,.19).translate(out*.162,-.055,0),0x76655e],
        [new T.TorusGeometry(.052,.014,6,10).rotateX(PI/2).translate(out*.281,-.07,0),0x9c7d5f]);
      return stationMerge(bumper,'Amortecedores, engate e travessa rebitada',gear,rollingSteel);
    };
    const railRoof=(length,span,arch,depth)=>{
      const s=new T.Shape(),outline=[];
      for(let i=0;i<=14;i++){
        const u=2*i/14-1;
        outline.push([span*.5*u,arch*Math.sqrt(Math.max(0,1-u*u))]);
      }
      s.moveTo(...outline[0]);
      for(const point of outline.slice(1))s.lineTo(...point);
      for(const [x,y] of outline.slice().reverse())s.lineTo(x,y-depth);
      s.closePath();
      return new T.ExtrudeGeometry(s,{depth:length,bevelEnabled:false}).rotateY(PI/2).translate(-length*.5,0,0);
    };
    const railWheel=(radius,spokes)=>{
      const wheelWidth=.144;
      const shoe=stationLathe([[radius*.79,-.066],[radius*.93,-.074],[radius*.95,-.088],
        [radius*.987,-.089],[radius,-.066],[radius,.055],[radius*.947,.072],[radius*.79,.072],
        [radius*.79,-.066]],24).rotateX(PI/2);
      const pieces=[[shoe,0x8f9298],[new T.TorusGeometry(radius*.83,.029,6,24),runningRed],
        [railAxle(radius*.235,wheelWidth,16),runningRed],[railAxle(radius*.107,wheelWidth*1.31,12),0xb08f77]];
      if(spokes){
        const beam=stationPanel(.058,radius*.67,.081,.013).translate(0,radius*.51,0);
        for(let i=0;i<spokes;i++) pieces.push([beam.clone().rotateZ(i*2*PI/spokes),runningRed]);
        pieces.push([stationPanel(radius*.48,radius*.34,.067,.06).translate(-radius*.48,0,0),0x70302c]);
      }else{
        pieces.push([railAxle(radius*.82,.078,20),runningDark],
          [new T.TorusGeometry(radius*.63,.015,5,20),0x575461]);
      }
      return K.juntar(pieces);
    };
    const railBogie=(parent,name,x,y,z,spacing,radius)=>{
      const bogie=stationPart(name,x,y,z,0,parent),frame=[];
      const wheel=railWheel(radius,0);
      const positions=[];
      for(const a of [-spacing*.5,spacing*.5]){
        frame.push([railAxle(.068,1.53,10).translate(a,0,0),0x646364]);
        for(const sign of [-1,1]){
          positions.push([a,0,sign*gauge,sign<0?PI:0]);
          frame.push([stationPanel(.22,.22,.095,.023).translate(a,.07,sign*.824),0x666273],
            [flushBolt(a,.082,sign*.88,.036),0xa99283]);
        }
      }
      for(const sign of [-1,1]){
        const side=sign*.831;
        frame.push([stationPanel(spacing+.28,.15,.098,.034).translate(0,.205,side),0x363643],
          [stationPanel(.27,.15,.10,.02).translate(0,.087,side),0x51515f]);
        for(let i=0;i<4;i++){
          const width=.48-i*.055, y=.14-i*.017;
          frame.push([stationPanel(width,.014,.077,.006).translate(0,y,side+sign*.034),0x86828b]);
        }
      }
      K.inst(wheel,rollingSteel,positions,{parent:bogie,cast:false}).name='Rodas com aro de aço e cubo';
      stationMerge(bogie,'Molas em lâminas, caixas de eixo e travessas',frame,rollingSteel);
      return bogie;
    };
    const railLinkGeo=K.juntar([
      [stationPanel(1,.087,.073,.024).translate(.5,0,0),0x9a8d83],
      [stationPanel(.82,.028,.024,.010).translate(.5,0,.041),0xc1b9ab],
      [railAxle(.074,.097,12),0x7d777c],[railAxle(.074,.097,12).translate(1,0,0),0x7d777c],
    ]);
    const drivenAxles=(parent,name,xs,y,radius,spokes,piston)=>{
      const gear=stationPart(name,0,0,0,0,parent);
      const body=railWheel(radius,spokes);
      const back=[];
      const axleSpan=2*gauge;
      for(const x of xs) back.push([railAxle(.068,axleSpan,12).translate(x,y,0),0x62585d]);
      stationMerge(gear,'Eixos transversais entre as rodas motrizes',back,rollingSteel);
      const length=radius*.42;
      const sides=[-1,1].map(sign=>{
        const wheels=xs.map(x=>{
          const wheel=stationPart('Roda motriz com raios',x,y,sign*gauge,0,gear);
          stationAdd(wheel,'Aro, flange, cubo e contrapeso',body,rollingSteel,0,0,0,{ry:sign<0?PI:0});
          stationAdd(wheel,'Pino excêntrico da biela',railAxle(radius*.09,.095,10),brass,length,0,sign*.103);
          return wheel;
        });
        const outer=sign*(gauge+.124);
        const rods=xs.slice(1).map(()=>stationAdd(gear,'Biela de acoplamento',railLinkGeo,rollingSteel,0,0,outer));
        const pistonRod=stationAdd(gear,'Biela entre o pistão e a roda',railLinkGeo,rollingSteel,0,0,outer);
        const slide=stationAdd(gear,'Cursor da haste do pistão',stationPanel(.24,.14,.12,.019),steel,0,0,outer);
        return {sign,wheels,rods,pistonRod,slide};
      });
      const connect=(rod,x0,y0,x1,y1)=>{
        rod.position.x=x0;rod.position.y=y0;
        rod.rotation.z=Math.atan2(y1-y0,x1-x0);
        rod.scale.x=Math.hypot(x1-x0,y1-y0);
      };
      const pose=(angle)=>{
        for(const {sign,wheels,rods,pistonRod,slide} of sides){
          const phase=angle+(sign<0?PI*.5:0);
          const dx=length*Math.cos(phase),dy=length*Math.sin(phase);
          for(const wheel of wheels)wheel.rotation.z=phase;
          for(let i=0;i<rods.length;i++)connect(rods[i],xs[i]+dx,y+dy,xs[i+1]+dx,y+dy);
          const near=piston[0]<xs[0]?xs[0]:xs.at(-1);
          const offset=near+dx-piston[0],reach=Math.abs(near-piston[0]);
          const stroke=offset-Math.sign(offset)*Math.sqrt(Math.max(.025,reach*reach-(y+dy-piston[1])**2));
          slide.position.x=piston[0]+stroke;slide.position.y=piston[1];
          connect(pistonRod,piston[0]+stroke,piston[1],near+dx,y+dy);
        }
      };
      pose(0);
      return pose;
    };

    // ------------------------------------------------------------ piso da plataforma (lajes de pedra) e bordas
    const platTex = K.canvasTex(1024, 1024, (g, w, h) => {
      g.fillStyle = '#5c564e'; g.fillRect(0, 0, w, h); const s = w / 8;
      for (let j = 0; j < 8; j++) for (let i = -1; i < 9; i++) { const x = i * s + (j % 2) * s / 2, v = 84 + R() * 22 - 11; g.fillStyle = `rgb(${v + 10},${v + 4},${v - 6})`; g.fillRect(x + 3, j * s + 3, s - 6, s - 6);
        for (let k = 0; k < 4; k++) { g.fillStyle = `rgba(40,34,28,${R() * 0.12})`; g.beginPath(); g.ellipse(x + R() * s, j * s + R() * s, 6 + R() * 24, 4 + R() * 14, R() * 3, 0, 7); g.fill(); } }
      K.grain(g, w, h, 16);
    }, [3, 2]);
    // Limites físicos das lajes sem cobrir a rua nem as vias dos desvios.
    const edgeX0=-15.04,edgeX1=14.92,platformWidth=edgeX1-edgeX0,platformCenter=(edgeX0+edgeX1)*.5;
    const platform=stationPart('Pavimento e borda de pedra da plataforma');
    const stones=K.floor(edgeX0,-9.35,edgeX1,10,platTex,{parent:platform,m:{
      relief:.47,roughness:.7,metalness:.02,envMapIntensity:.4,
    }});
    stones.name='Lajes da plataforma recortadas no encontro da rampa';
    const pavingPos=stones.geometry.attributes.position,pavingUv=stones.geometry.attributes.uv;
    for(let i=0;i<pavingUv.count;i++){
      pavingUv.setX(i,(pavingPos.getX(i)+platformCenter+24)/48);
    }
    for(const z of [-9.05,9.55])stationAdd(platform,'Faixa de segurança junto à via',
      new T.BoxGeometry(platformWidth,.012,.18),K.mat(0xe8e2d2,{roughness:.60}),
      platformCenter,.006,z);
    const nose=stationPanel(.718,.141,.402,.024);
    const edging=Array.from({length:42},(_,i)=>[edgeX0+(i+.5)*platformWidth/42,-.065,9.835,0,
      [(.98+.016*(i%3))/1.004,1,1]]);
    K.inst(nose,stoneM,edging,{parent:platform,cast:false}).name='Cantaria em blocos na aresta da plataforma';
    stationAdd(platform,'Espelho de alvenaria da plataforma',
      new T.BoxGeometry(platformWidth,1.006,.29),
      K.mat(0x7b6e65,{roughness:.92,emissive:0x544842,emissiveIntensity:.32}),
      platformCenter,-.606,9.994);
    stationAdd(platform,'Junta horizontal do espelho',
      new T.BoxGeometry(platformWidth,.067,.047),
      K.mat(0xa08e7e,{roughness:.92,emissive:0x55483f,emissiveIntensity:.31}),
      platformCenter,-.331,10.156);

    // ------------------------------------------------------------ leito de trilhos (frente e lados) com dormentes e trilhos
    const gravelTex = K.canvasTex(256, 256, (g, w, h) => { g.fillStyle = '#2c2824'; g.fillRect(0, 0, w, h); for (let k = 0; k < 1600; k++) { const v = 40 + R() * 60; g.fillStyle = `rgb(${v},${v - 4},${v - 10})`; g.fillRect(R() * w, R() * h, 2 + R() * 3, 2 + R() * 3); } }, [60, 30]);
    {
      const embankment=stationPart('Leito de brita e terreno da gare');
      const nearTracks=[-10.8,11.6,19.5,24.5,30.5];
      const nearTrack=(x,z)=>Math.min(...nearTracks.map((line,i)=>Math.hypot(
        Math.max(0,Math.abs(x)-(i===0?17.7:40)),z-line)));
      const height=(x,z)=>{
        const rail=nearTrack(x,z);
        const roll=T.MathUtils.smoothstep(rail,1.70,4.60);
        const apron=T.MathUtils.smoothstep(Math.max(Math.abs(x)-16,Math.abs(z-3)-14),0,6);
        const earth=Math.sin(x*.28+z*.59)*.102+Math.cos(x*.41-z*.30)*.084;
        const outer=T.MathUtils.smoothstep(Math.abs(x),40,82)*-.48;
        return -1.1+(roll*apron)*(earth-.17)+outer;
      };
      const columns=Array.from({length:41},(_,i)=>i*5-100);
      const rows=[...new Set([
        -15,...Array.from({length:30},(_,i)=>i*4-11),
        ...nearTracks.flatMap(z=>[z-2.45,z-1.70,z,z+1.70,z+2.45]),
      ].map(z=>Math.round(z*100)/100))].sort((a,b)=>a-b);
      const vertices=[],uv=[],indices=[],colors=[];
      const tint=new T.Color();
      for(const [j,z] of rows.entries())for(const [i,x] of columns.entries()){
        vertices.push(x,height(x,z),z);
        uv.push((x+100)/200,(105-z)/120);
        const side=T.MathUtils.smoothstep(nearTrack(x,z),1.65,5.0);
        tint.setRGB(.90+side*.08,.93-side*.076,.97-side*.16);
        colors.push(...tint.toArray());
        if(i&&j){
          const d=j*columns.length+i,c=d-1,b=d-columns.length,a=b-1;
          indices.push(a,c,b,b,c,d);
        }
      }
      const grade=new T.BufferGeometry();
      grade.setAttribute('position',new T.Float32BufferAttribute(vertices,3));
      grade.setAttribute('uv',new T.Float32BufferAttribute(uv,2));
      grade.setAttribute('color',new T.Float32BufferAttribute(colors,3));
      grade.setIndex(indices);grade.computeVertexNormals();
      const groundMat=new T.MeshLambertMaterial({map:gravelTex,vertexColors:true,
        emissive:0x302923,emissiveIntensity:.16});
      stationAdd(embankment,'Solo ondulado com faixa nivelada sob os trilhos',grade,groundMat,0,0,0);
      const scatter=K.rng(19531);
      const shards=new T.OctahedronGeometry(1,0);
      const p=shards.attributes.position;
      for(let i=0;i<p.count;i++){
        const x=p.getX(i),y=p.getY(i),z=p.getZ(i);
        p.setXYZ(i,x+.29*y,y+.19*z,z-.24*x);
      }
      shards.computeVertexNormals();
      const pebble=[shards,new T.IcosahedronGeometry(1,0)];
      for(const [j,shape] of pebble.entries()){
        const pebbles=[];
        for(const z of nearTracks)for(let i=0;i<64;i++){
          const x=(scatter()-.5)*(z<0?32.8:77.0);
          const rz=z+(i%2?-1:1)*(1.69+scatter()*.69);
          const size=.035+scatter()*.066;
          pebbles.push([x,height(x,rz)+size*.17,rz,scatter()*PI,[size,size*.47,size*.69]]);
        }
        K.inst(shape,K.mat(j?0x6c6257:0x584f47,{roughness:1}),pebbles,{parent:embankment,cast:false})
          .name='Brita irregular nas bordas do lastro';
      }
    }
    // A cabeça, a alma e o patim seguem o mesmo perfil nos dois trilhos.
    const railProfile = new T.Shape();
    const section = [[-.072,0],[.072,0],[.072,.019],[.026,.030],[.017,.048],[.017,.093],
      [.034,.101],[.043,.116],[.037,.132],[-.037,.132],[-.043,.116],[-.034,.101],
      [-.017,.093],[-.017,.048],[-.026,.030],[-.072,.019]];
    railProfile.moveTo(...section[0]);
    for (const point of section.slice(1)) railProfile.lineTo(...point);
    railProfile.closePath();
    const railFinish = K.mat(0x63564e,{metalness:.59,roughness:.75,emissive:0x493c36,emissiveIntensity:.33});
    const railTread = K.mat(0xa8aeba,{metalness:.67,roughness:.29,emissive:0x565b66,emissiveIntensity:.28});
    const railR=K.rng(6088);
    const tieShape=new T.Shape();
    const tieOutline=[[-.104,-.053],[.104,-.053],[.119,-.039],[.119,.038],
      [.104,.053],[-.104,.053],[-.119,.038],[-.119,-.039]];
    tieShape.moveTo(...tieOutline[0]);
    for(const point of tieOutline.slice(1))tieShape.lineTo(...point);
    tieShape.closePath();
    const timberGeo=new T.ExtrudeGeometry(tieShape,{depth:2.39,bevelEnabled:false}).translate(0,0,-1.195);
    const woodPos=timberGeo.attributes.position,woodUV=timberGeo.attributes.uv;
    for(let i=0;i<woodUV.count;i++)woodUV.setXY(i,(woodPos.getX(i)+.119)/.238,(woodPos.getZ(i)+1.195)/2.39);
    const woodInk=K.canvasTex(96,256,(ctx,w,h)=>{
      ctx.fillStyle='#655244';ctx.fillRect(0,0,w,h);
      for(let i=0;i<60;i++){
        const x=railR()*w,y=railR()*h,length=22+railR()*177,drift=(railR()-.5)*8;
        ctx.strokeStyle=i%3===0?'#796354':'#4c3c32';
        ctx.lineWidth=.32+railR()*.94;
        ctx.beginPath();ctx.moveTo(x,y);ctx.bezierCurveTo(x+drift,y+length*.27,x-drift,y+length*.69,x+drift,y+length);
        ctx.stroke();
      }
    });
    const timberMat=K.texMat(woodInk,{roughness:.94,emissive:0x52402b,emissiveIntensity:.30});
    const clampShape=new T.Shape();
    clampShape.moveTo(-.025,0);clampShape.lineTo(.025,0);clampShape.lineTo(.020,.027);
    clampShape.lineTo(-.013,.034);clampShape.closePath();
    const clamp=new T.ExtrudeGeometry(clampShape,{depth:.13,bevelEnabled:false})
      .rotateY(PI/2).translate(-.065,0,0);
    const screwTop=new T.CylinderGeometry(.016,.018,.020,6,1,true);
    const screwFace=new T.CircleGeometry(.016,6).rotateX(-PI/2).translate(0,.01,0);
    const chairs=[],spikes=[];
    for(const z of [-gauge,gauge]){
      chairs.push([new T.BoxGeometry(.20,.024,.266).translate(0,.010,z),0x493e35]);
      for(const side of [-1,1]){
        chairs.push([clamp.clone().rotateY(side<0?PI:0).translate(0,.018,z+side*.078),0x685247]);
        for(const x of [-.062,.062]){
          const y=.025,z0=z+side*.105;
          spikes.push([screwTop.clone().translate(x,y,z0),0x857063],[screwFace.clone().translate(x,y,z0),0x9b8979]);
        }
      }
    }
    const chairGeo=K.juntar(chairs),fastenerGeo=K.juntar([...chairs,...spikes]);
    const chairMat=K.vcol({roughness:.71,metalness:.46,emissive:0x443a35,emissiveIntensity:.23});
    const riprapGeo=new T.OctahedronGeometry(1,0);
    const ballastMat=K.mat(0xc2b5a8,{roughness:1,emissive:0x574c40,emissiveIntensity:.30});
    const track=(z,x0=-40,x1=40)=>{
      const trackRoot=stationPart('Via férrea '+z,0,0,z);
      const mat=new T.Color();
      const firstTie=Math.ceil(x0/.62),endTie=Math.ceil((x1-.032)/.62);
      for(let first=firstTie;first<endTie;first+=32){
        const last=Math.min(first+32,endTie),center=(first+last-1)*.31;
        const section=stationPart('Trecho de dormentes e lastro',center,0,0,0,trackRoot);
        const timber=[],seats=[],rocks=[];
        for(let k=first;k<last;k++){
          const x=k*.62-center,turn=(railR()-.5)*.026;
          timber.push([x,trackBase-.055,0,turn,[.9+railR()*.18,1,.95+railR()*.08]]);
          seats.push([x,trackBase,0]);
          for(let i=0;i<4;i++){
            const z=(i<2?-1:1)*(1.28+railR()*.23);
            rocks.push([x+(railR()-.5)*.53,-1.091,z,railR()*PI,[.055+railR()*.097,.022+railR()*.033,.035+railR()*.08]]);
          }
        }
        // No Three r128, a esfera da geometria é a usada no teste de frustum.
        // Cada lote usa a esfera dos seus dormentes, fixações e pedras.
        const bounds=new T.Sphere(new T.Vector3(0,-1.01,0),Math.hypot((last-first-1)*.31+.43,.14,1.68));
        const batch=(geo,material,instances,name,parent=section)=>{
          const geometry=geo.clone();
          geometry.boundingSphere=bounds;
          const mesh=K.inst(geometry,material,instances,{parent,cast:false});
          mesh.name=name;mesh.frustumCulled=true;
          return mesh;
        };
        const wood=batch(timberGeo,timberMat,timber,'Dormentes de madeira com veios');
        timber.forEach((_,i)=>wood.setColorAt(i,mat.setScalar(.65+railR()*.35)));
        wood.instanceColor.needsUpdate=true;
        const hardware=new T.LOD();
        hardware.name='Detalhe das fixações conforme a ampliação';
        section.add(hardware);
        const fasteners=batch(fastenerGeo,chairMat,seats,'Placas, presilhas e tirafundos dos trilhos',hardware);
        const plates=batch(chairGeo,chairMat,seats,'Placas de apoio vistas de longe',hardware);
        hardware.addLevel(fasteners,0);hardware.addLevel(plates,1);
        const cameraPoint=new T.Vector3();
        hardware.update=(camera)=>{
          // Compare por altura projetada. A aproximação com a luneta deve recuperar os tirafundos.
          cameraPoint.setFromMatrixPosition(hardware.matrixWorld).applyMatrix4(camera.matrixWorldInverse);
          const visibleHeight=camera.isOrthographicCamera
            ? (camera.top-camera.bottom)/camera.zoom
            : 2*Math.max(1,-cameraPoint.z-bounds.radius*.23)*Math.tan(camera.fov*PI/360)/camera.zoom;
          fasteners.visible=visibleHeight<17.3;
          plates.visible=!fasteners.visible;
        };
        const stones=batch(riprapGeo,ballastMat,rocks,'Lastro de pedra britada');
        rocks.forEach((_,i)=>{
          const value=.38+railR()*.36,tonalidade=(railR()-.5)*.07;
          stones.setColorAt(i,mat.setRGB(value+tonalidade,value,value-tonalidade));
        });
        stones.instanceColor.needsUpdate=true;
      }
      const starts=[x0],joints=[];
      for(let x=Math.floor(x0/7.44)*7.44+7.44;x<x1-.12;x+=7.44)if(x>x0+.12)starts.push(x);
      for(let i=0;i<starts.length;i++){
        const start=starts[i]+(i?.009:0),end=(starts[i+1]??x1)-(i===starts.length-1?0:.009);
        const length=end-start;
        const profile=new T.ExtrudeGeometry(railProfile,{depth:length,bevelEnabled:false}).rotateY(PI/2);
        const tread=new T.BoxGeometry(length,.009,.067);
        for(const side of [-gauge,gauge]){
          stationAdd(trackRoot,'Trilho com cabeça, alma e patim',profile,railFinish,start,trackBase,side);
          stationAdd(trackRoot,'Superfície polida de rolamento',tread,railTread,start+length*.5,railTop-.002,side);
          if(i)for(const face of [-1,1]){
            const zJoint=side+face*.038;
            joints.push([stationPanel(.35,.051,.027,.013).translate(start-.009,trackBase+.067,zJoint),0x6e5f53]);
            for(const offset of [-.122,-.049,.049,.122])joints.push([
              new T.CylinderGeometry(.016,.018,.023,6).rotateX(PI/2)
                .translate(start-.009+offset,trackBase+.071,zJoint+face*.019),0xa3886a]);
          }
        }
      }
      if(joints.length)stationMerge(trackRoot,'Talas e parafusos das juntas',joints,K.vcol({
        roughness:.63,metalness:.4,emissive:0x574531,emissiveIntensity:.30}));
    };
    track(11.6); track(19.5); track(24.5); track(30.5);
    track(-10.8,-16,17.7);
    // Plataforma-ilha com blocos de cantaria no encontro das duas vias.
    {
      const island=stationPart('Plataforma-ilha diante da estação',0,0,15.2);
      stationAdd(island,'Embasamento corrido da plataforma-ilha',new T.BoxGeometry(60,1.075,4.2),
        K.mat(0x7a7266,{roughness:.90,emissive:0x51453e,emissiveIntensity:.28}),0,-.548,0);
      K.floor(-30,-2.1,30,2.1,platTex,{parent:island,m:{relief:.38,roughness:.8}}).name='Lajedo da ilha';
      const capGeo=stationPanel(.857,.115,.416,.03);
      for(const side of [-1,1]){
        const caps=Array.from({length:70},(_,i)=>[-30+(i+.5)*60/70,-.065,side*2.075]);
        K.inst(capGeo,stoneM,caps,{parent:island,cast:false}).name='Blocos de borda frente às duas vias';
        stationAdd(island,'Saia de pedra sob os blocos',new T.BoxGeometry(60,.110,.104),
          K.mat(0x9a8c7c,{roughness:.93,emissive:0x5e5148,emissiveIntensity:.29}),0,-.172,side*2.11);
      }
    }

    const railCloud = soot => K.canvasTex(128,128,(ctx,w,h)=>{
      const canvas=ctx.createImageData(w,h), pixels=canvas.data;
      for (let j=0; j<h; j++) for (let i=0; i<w; i++) {
        const x=2*(i+.5)/w-1,y=2*(j+.5)/h-1;
        const edge=T.MathUtils.smoothstep(1-Math.hypot(x,y),0,.45);
        const swirl=Math.sin(x*8.7+y*5.3)*Math.cos(y*10.3-x*4.15);
        const grain=Math.cos(x*23.6-y*17.15+swirl)*Math.sin(y*22.3+x*29.4);
        const broad=Math.exp(-3.9*((x+.26)**2+(y-.13)**2))*.51
          +Math.exp(-5.3*((x-.25)**2+(y+.21)**2))*.64
          +Math.exp(-5.8*((x-.02)**2+(y+.49)**2))*.31;
        const density=broad*edge*(.89+swirl*(soot?.28:.16)+grain*.07);
        const at=(j*w+i)*4;
        const shade=soot ? 220+27*swirl : 247+8*swirl;
        pixels[at]=pixels[at+1]=pixels[at+2]=shade;
        pixels[at+3]=255*T.MathUtils.clamp(density*(soot?1.19:.99),0,1);
      }
      ctx.putImageData(canvas,0,0);
    });
    const railSmoke=railCloud(true), railSteam=railCloud(false);
    const railSpark=K.canvasTex(64,128,(ctx,w,h)=>{
      ctx.save(); ctx.translate(w*.5,h*.44); ctx.scale(.36,1.18);
      const fur=ctx.createRadialGradient(0,0,0,0,0,50);
      fur.addColorStop(0,'rgba(255,255,237,1)');
      fur.addColorStop(.23,'rgba(255,234,190,.92)');
      fur.addColorStop(.55,'rgba(255,164,92,.35)');
      fur.addColorStop(1,'rgba(255,124,58,0)');
      ctx.fillStyle=fur; ctx.fillRect(-50,-50,100,100); ctx.restore();
    });
    const railParticle=(name,map,color,additive=false)=>{
      const sprite=new T.Sprite(new T.SpriteMaterial({map,color,transparent:true,opacity:0,depthWrite:false,
        blending:additive?T.AdditiveBlending:T.NormalBlending,toneMapped:!additive}));
      sprite.name=name; sprite.visible=false; root.add(sprite);
      return sprite;
    };

    // ------------------------------------------------------------ manobra no trilho de trás: uma locomotiva-tanque chega pela direita
    // (o trecho de trilho que o sniper vê à direita da gare), freia soltando faíscas nas rodas, encosta no vagão-dormitório,
    // fica bufando e volta. Tudo atrás dos vagões e à direita da festa. Ciclo de 80 s
    { const rm = K.rng(1010), ZT = -14.6, YT = -0.98, PER = 80, XF = 20.5, XL = 58;
      track(-14.6, 30, 64);
      const loc=stationPart('Locomotiva-tanque de manobra',XL,YT,ZT);
      const driverRadius=.452,driverY=railTop-YT+driverRadius;
      const green=0x344f45, darkGreen=0x263932,ironBlack=0x252229;
      const frame=[
        [stationPanel(7.64,.31,2.33,.055).translate(0,.76,0),ironBlack],
        [stationPanel(5.32,.12,2.50,.038).translate(-.38,1.10,0),0x4b4549],
        [railBar(.774,4.54,28).translate(-.96,1.99,0),green],
        [railBar(.81,.35,28).translate(-3.28,1.99,0),ironBlack],
        [stationLathe([[0,0],[.69,0],[.766,.087],[.693,.15],[.26,.18],[0,.19]],24)
          .rotateZ(PI/2).translate(-3.46,1.99,0),0x373139],
        [stationLathe([[.157,0],[.187,0],[.162,.12],[.127,.51],[.144,.59],[.198,.63],
          [.19,.675],[.111,.675],[.108,.56]],20).translate(-2.88,2.72,0),ironBlack],
        [stationLathe([[0,0],[.32,0],[.285,.07],[.253,.32],[.114,.45],[0,.46]],20)
          .translate(-.64,2.68,0),0xb2834d],
        [stationLathe([[0,0],[.22,0],[.20,.17],[.10,.25],[0,.25]],16).translate(.32,2.70,0),darkGreen],
        [railRoof(2.64,2.56,.31,.066).translate(2.52,3.10,0),0x37333b],
        [stationPanel(2.36,.68,2.27,.05).translate(2.42,1.42,0),darkGreen],
      ];
      const metal=[];
      for(const z of [-1,1]){
        frame.push([stationPanel(4.28,.96,.65,.051).translate(-1.17,1.67,z*.82),green],
          [stationPanel(4.25,.13,.72,.025).translate(-1.17,2.16,z*.82),darkGreen],
          [stationPanel(2.36,.26,.092,.022).translate(2.44,2.89,z*1.11),green]);
        for(const x of [1.34,1.65,2.74,3.50]){
          frame.push([stationPanel(.15,1.20,.091,.021).translate(x,2.265,z*1.11),green]);
        }
        for(const y of [1.22,1.41,2.11]){
          metal.push([stationPanel(4.29,.024,.026,.009).translate(-1.17,y,z*1.159),0x9c8256]);
        }
        for(const x of [-3.19,1.04])for(let i=0;i<7;i++){
          metal.push([flushBolt(x,1.35+i*.102,z*1.17,.022),0x857959]);
        }
        metal.push([stationRod([-3.2,1.03,z*1.14],[1.02,1.03,z*1.14],.022),0x958071],
          [stationRod([3.37,1.36,z*1.18],[3.37,2.66,z*1.18],.022),0xbf9668],
          [railBar(.181,.68,16).translate(-2.75,.83,z*.836),0x5d5051]);
        for(let i=0;i<3;i++)metal.push([stationPanel(.44,.055,.32,.017)
          .translate(3.18,.38+i*.22,z*1.02),0x646269]);
      }
      for(const x of [1.27,3.72]){
        const span=x<2?.90:.92;
        for(const z of [-1,1])frame.push([stationPanel(.091,1.22,.32,.022).translate(x,2.27,z*.94),green]);
        frame.push([stationPanel(.09,.23,2.17,.023).translate(x,2.995,0),green],
          [stationPanel(.09,.22,2.17,.023).translate(x,1.72,0),green],
          [stationPanel(.09,1.10,.14,.023).translate(x,2.34,0),green]);
        for(const z of [-span*.50,span*.50]){
          const pane=new T.MeshStandardMaterial({
            color:0xe9c195,metalness:.08,roughness:.28,transparent:true,opacity:.32,depthWrite:false,
            emissive:0x935c32,emissiveIntensity:.32,side:T.DoubleSide,
          });
          stationAdd(loc,'Vidro da janela frontal da cabine',new T.PlaneGeometry(.76,.91).rotateY(PI/2),pane,x,2.315,z);
        }
      }
      for(const x of [-2.34,-.84,.77]){
        metal.push([new T.TorusGeometry(.769,.020,6,28).rotateY(PI/2).translate(x,1.99,0),0x826b4a]);
      }
      for(let i=0;i<12;i++){
        const a=i*PI/6;
        metal.push([railBar(.028,.032,6).translate(-3.56,1.99+.626*Math.cos(a),.626*Math.sin(a)),0x906b56]);
      }
      metal.push([railBar(.071,.139,12).translate(-3.66,2.01,0),0xc59755],
        [stationRod([-3.72,1.87,-.13],[-3.72,2.10,.092],.018),0xb88a51],
        [stationRod([-3.50,2.03,-.45],[-3.50,1.70,-.56],.018),0x895f45]);
      stationMerge(loc,'Caldeira, caixas de água e cabine aberta',frame,rollingPaint);
      stationMerge(loc,'Aros da caldeira, rebites e estribos',metal,rollingBrass);
      railBumper('Travessa dianteira de manobra',loc,-4.01,.843,-1);
      railBumper('Travessa traseira de manobra',loc,3.91,.843,1);
      const power=drivenAxles(loc,'Bielas dos três eixos da manobra',[-1.87,-.58,.71],driverY,driverRadius,9,[-2.63,driverY]);
      railBogie(loc,'Eixos portantes da cabine',2.46,driverY-.128,0,.70,driverRadius-.128);
      const shell=stationLathe([[0,0],[.095,0],[.133,.035],[.127,.17],[.145,.196],
        [.135,.218],[.104,.218],[.106,.176]],18);
      for(const z of [-.66,.66]){
        const camp=stationPart('Lanterna dianteira com lente',-3.68,1.461,z,-PI/2,loc);
        stationAdd(camp,'Alojamento de latão da lanterna',shell.clone().rotateX(PI/2),brass);
        stationAdd(camp,'Lente facetada dianteira',new T.SphereGeometry(.113,16,8).scale(1,1,.32),
          K.glow(0xffedc1,1.35),0,0,.204);
        K.halo(0,0,.29,.72,0xffe1a9,.76,camp);
      }
      const marker=stationPart('Lanterna traseira vermelha',3.73,1.52,0,PI/2,loc);
      stationAdd(marker,'Alojamento da lanterna traseira',shell.clone().rotateX(PI/2),iron);
      stationAdd(marker,'Lente vermelha da lanterna traseira',new T.SphereGeometry(.111,16,8).scale(1,1,.32),
        K.glow(0xff3e27,1.34),0,0,.206);
      K.halo(0,0,.29,.62,0xff3e27,.65,marker);
      const crew=stationAdd(loc,'Silhueta do operador na cabine',new T.SphereGeometry(.16,12,8).scale(1,1.76,.72),black,2.52,2.14,.06);
      stationAdd(loc,'Janela da cabine iluminando o operador',new T.PlaneGeometry(.86,.93).rotateY(PI),
        K.glow(0xe5a262,.76),2.26,2.29,.44);
      stationAdd(loc,'Boné do operador da manobra',railAxle(.174,.048,12).rotateX(-PI/2),black,2.51,2.39,.06);
      crew.rotation.z=-.08;
      const locPlate=K.sign('612',.48,.22,2.19,1.48,1.17,{parent:loc,bg:'#693c35',color:'#e9bd7f',w:256,h:112,size:76});
      locPlate.name='Plaqueta esmaltada 612';
      // Baforadas no ritmo das rodas e faíscas que alongam no sentido da frenagem.
      const fum = [], fai = []; let acc = 0, chuf = 0;
      for (let k = 0; k < 12; k++) {
        const sp = railParticle('Baforada da locomotiva de manobra',railSmoke,0xb0b2b8);
        fum.push({ sp, age: 9, x: 0, y: 0, z: 0, vx: 0, spin: (k%2 ? 1 : -1)*(.55+k*.059) });
      }
      for (let k = 0; k < 14; k++) {
        const sp = railParticle('Faísca de frenagem da locomotiva',railSpark,
          new T.Color(0xffa040).multiplyScalar(2.4),true);
        fai.push({ sp, life: 0, x: 0, y: 0, z: 0, vx: 0, vy: 0 });
      }
      K.tick((dt, t) => {
        dt = Math.min(dt, 0.1); const c = t % PER; let x, v = 0, freia = false;
        if (c < 16) { const u = c / 16; x = XL + (XF - XL) * (1 - (1 - u) * (1 - u)); v = (XL - XF) * 2 * (1 - u) / 16; freia = u > 0.72; }
        else if (c < 36) x = XF;
        else if (c < 52) { const u = (c - 36) / 16; x = XF + (XL - XF) * u * u; v = (XL - XF) * 2 * u / 16; }
        else x = XL + (t % 1) * 0.001;
        loc.position.x = x; loc.visible = c < 52;
        power((XL-x)/driverRadius);
        // baforadas: mais rápidas quanto mais rápido anda; parada, solta um fio de vapor de vez em quando
        acc += dt * (v > .2 ? .6 + v * .5 : .35);
        if (acc >= 1 && loc.visible) {
          acc=0;
          const f=fum[chuf++%fum.length];
          f.age=0; f.x=x-2.88; f.y=YT+3.41; f.z=ZT; f.vx=(c<16?-1:1)*v*.15;
        }
        for (const f of fum) {
          f.age+=dt;
          const u=f.age/3.2;
          f.sp.visible=u<1;
          if (!f.sp.visible) continue;
          f.x+=(f.vx+.4)*dt; f.y+=1.3*dt*(1-u*.5);
          f.sp.position.set(f.x,f.y,f.z-u*.6);
          const size=.63+u*2.61;
          f.sp.scale.set(size*(.94+.22*u),size*(1.08+.11*u),1);
          f.sp.material.rotation=f.spin*(1+u);
          f.sp.material.opacity=.63*Math.min(1,u*6)*(1-u);
        }
        for (const f of fai) {
          if (f.life>0) {
            f.life-=dt; f.vy-=9*dt; f.x+=f.vx*dt; f.y+=f.vy*dt;
            f.sp.position.set(f.x,f.y,f.z);
            f.sp.material.rotation=Math.atan2(-f.vx,f.vy);
            f.sp.material.opacity=Math.max(0,f.life*3.5);
            f.sp.visible=f.life>0;
          } else if (freia && rm()<dt*22) {
            const wx=[-1.87,-.58,.71][Math.floor(rm()*3)];
            f.life=.2+rm()*.2; f.x=x+wx; f.y=railTop+.08; f.z=ZT+gauge+.093;
            f.vx=-v*.5+(rm()-.5)*2.5; f.vy=.8+rm()*2.2;
            const height=.135+rm()*.12;
            f.sp.scale.set(height*.58,height,1);
          }
        }
      });
    }
    // Quatro vagões fechados estacionados na via distante.
    const cargoWheel=railWheel(.318,0);
    for(const [number,[x,color]] of [[-22,0x664939],[-10,0x575657],[8,0x795040],[20,0x40536a]].entries()){
      const wagon=stationPart('Vagão de carga '+(number+1),x,0,30.5);
      const planks=[[stationPanel(8.91,1.53,2.53,.06).translate(0,.245,0),color],
        [railRoof(9.09,2.65,.245,.065).translate(0,1.04,0),0x3c3941],
        [stationPanel(9.02,.173,2.53,.035).translate(0,-.502,0),runningDark]];
      const bracing=[];
      for(const z of [-1,1]){
        const face=z*1.28;
        for(let row=0;row<8;row++)bracing.push([
          stationPanel(8.86,.017,.023,.004).translate(0,-.362+row*.18,face),0x55484a]);
        for(const p of [-4.1,-2.40,-1.19,1.19,2.40,4.1]){
          bracing.push([stationPanel(.102,1.416,.081,.019).translate(p,.253,face),0x797079]);
        }
        for(const p of [-2.71,2.71]){
          bracing.push([stationRod([p-1.06,-.401,face+z*.034],[p+1.06,.949,face+z*.034],.037),0x837477]);
        }
        bracing.push([stationPanel(2.24,1.466,.081,.035).translate(0,.252,face+z*.074),color],
          [stationPanel(2.52,.064,.087,.024).translate(0,1.008,face+z*.107),0x968d85],
          [stationPanel(2.52,.067,.091,.022).translate(0,-.468,face+z*.107),0x6e6666],
          [stationRod([.81,.043,face+z*.14],[.81,.49,face+z*.14],.025),0xa48765]);
        for(let i=0;i<7;i++)bracing.push([stationPanel(2.14,.014,.024,.005)
          .translate(0,-.326+i*.178,face+z*.122),0x55505b]);
        for(const p of [-1.05,1.05])for(const h of [-.29,.75])bracing.push([
          flushBolt(p,h,face+z*.123,.028),0x9f8d7e]);
        const stamp=K.sign('MARCHANDISES',1.18,.15,2.64,.48,face+z*.038,
          {parent:wagon,ry:z<0?PI:0,size:64,w:512,h:92,color:'#cfb998'});
        stamp.name='Inscrição de carga';
      }
      for(const p of [-3.04,3.04]){
        const under=stationPart('Eixo com suspensão do vagão de carga',p,railTop+.318,0,0,wagon);
        K.inst(cargoWheel,rollingSteel,[[0,0,-gauge,PI],[0,0,gauge]],{parent:under,cast:false}).name='Rodas do vagão de carga';
        stationAdd(under,'Eixo maciço do vagão',railAxle(.061,1.61),iron);
        for(const sign of [-1,1])bracing.push([stationPanel(.27,.19,.12,.024).translate(p,-.41,sign*.826),0x746776]);
      }
      for(const p of [-4.42,4.42])railBumper('Engates da composição de carga',wagon,p,-.32,Math.sign(p));
      stationMerge(wagon,'Costado e teto arqueado do vagão de carga',planks,rollingPaint);
      stationMerge(wagon,'Portas corrediças, diagonais e parafusos',bracing,rollingSteel);
    }

    const gareStone=K.vcol({roughness:.84,emissive:0x66513d,emissiveIntensity:.44});
    const gareMasonry=K.vcol({roughness:.93,emissive:0x55362c,emissiveIntensity:.31});
    const gareIron=K.vcol({roughness:.56,metalness:.42,emissive:0x35404a,emissiveIntensity:.42});
    const gareLine=(a,b,w,d=w)=>{
      const from=new T.Vector3(...a),to=new T.Vector3(...b),axis=to.clone().sub(from);
      const geometry=new T.BoxGeometry(w,axis.length(),d);
      const rotation=new T.Quaternion().setFromUnitVectors(UP,axis.normalize());
      return geometry.applyMatrix4(new T.Matrix4().makeRotationFromQuaternion(rotation))
        .translate(...from.lerp(to,.5).toArray());
    };
    const gareArchShape=(r,h)=>{
      const s=new T.Shape();
      s.moveTo(-r,0);s.lineTo(r,0);s.lineTo(r,h);s.absarc(0,h,r,0,PI,false);s.closePath();
      return s;
    };
    const gareExtrude=(s,d)=>new T.ExtrudeGeometry(s,{depth:d,bevelEnabled:false,curveSegments:22}).translate(0,0,-d*.5);
    const gareArchWall=(pitch,r,h,top,depth)=>{
      const s=new T.Shape();
      s.moveTo(-pitch*.5,h);
      s.lineTo(-r,h);
      for(let i=1;i<=26;i++){
        const a=PI*(1-i/26);
        s.lineTo(r*Math.cos(a),h+r*Math.sin(a));
      }
      s.lineTo(pitch*.5,h);s.lineTo(pitch*.5,top);s.lineTo(-pitch*.5,top);s.closePath();
      return gareExtrude(s,depth);
    };
    const gareArchTrim=(r,h,thickness,depth,pieces,colors)=>{
      const rows=[];
      for(let i=0;i<pieces;i++){
        const from=i*PI/pieces+.009,to=(i+1)*PI/pieces-.009;
        const s=new T.Shape(),outer=r+thickness+(i===Math.floor(pieces/2)?.13:0);
        s.moveTo(r*Math.cos(from),h+r*Math.sin(from));
        for(let j=1;j<=3;j++){
          const a=T.MathUtils.lerp(from,to,j/3);
          s.lineTo(r*Math.cos(a),h+r*Math.sin(a));
        }
        for(let j=3;j>=0;j--){
          const a=T.MathUtils.lerp(from,to,j/3);
          s.lineTo(outer*Math.cos(a),h+outer*Math.sin(a));
        }
        s.closePath();
        rows.push([gareExtrude(s,depth),colors[i%colors.length]]);
      }
      return rows;
    };
    const gareGlass=(color,opacity)=>new T.MeshStandardMaterial({
      color,opacity,transparent:true,side:T.DoubleSide,depthWrite:false,
      roughness:.28,metalness:.07,emissive:0x2e3054,emissiveIntensity:.25,
    });
    const gareWallBand=(w,h,d)=>new T.BoxGeometry(w,h,d);
    const gareGold=K.mat(0xc09759,{roughness:.45,metalness:.43,emissive:0x785334,emissiveIntensity:.30});

    // Fachada de cantaria e torre com abertura livre na direção da plataforma.
    {
      const facade=stationPart('Fachada principal em cantaria',0,0,50,PI);
      const wall=[],mouldings=[],metal=[];
      const bay=stationPart('Arcadas da fachada e portas recuadas',0,0,0,0,facade);
      const bayStone=0x9d795c,pierStone=0xb89a76,r=2.05,h=4.0,pitch=6.37;
      const glass=gareGlass(0xe0c4a0,.19);
      const face=K.canvasTex(160,256,(ctx,w,hh)=>{
        const gr=ctx.createLinearGradient(0,0,0,hh);
        gr.addColorStop(0,'#eab477');gr.addColorStop(.44,'#a4673c');gr.addColorStop(1,'#3c2c32');
        ctx.fillStyle=gr;ctx.fillRect(0,0,w,hh);
      });
      const diffuse=K.texMat(face,{roughness:.86,emissiveMap:face,emissive:0xffffff,emissiveIntensity:.92});
      const dim=K.mat(0x45363b,{roughness:.88,emissive:0x3f2f37,emissiveIntensity:.58});
      const archFace=new T.ShapeGeometry(gareArchShape(r,h-.03),28);
      const positions=archFace.attributes.position,uv=archFace.attributes.uv;
      for(let i=0;i<uv.count;i++)uv.setXY(i,(positions.getX(i)+r)/(2*r),positions.getY(i)/(h+r));
      const head=gareArchWall(pitch,r,h,9.63,.91);
      const archParts=gareArchTrim(2.065,h,.272,.31,19,[0xb49270,0xbe9a76,0xa8876b]);
      const glazing=[],lit=[],unlit=[];
      for(let i=0;i<14;i++){
        const lx=(i-6.5)*pitch;
        const illuminated=R()<.7;
        wall.push([head.clone().translate(lx,.46,-.24),bayStone]);
        const leg=(pitch-2*r)*.5;
        for(const d of [-1,1]){
          wall.push([gareWallBand(leg,h+.015,.91).translate(lx+d*(r+leg*.5),h*.5+.455,-.24),bayStone]);
          for(let row=0;row<8;row++){
            const y=.69+row*.495;
            mouldings.push([stationPanel(.29,.47,.206,.023).translate(lx+d*2.19,y,.332),row%2?pierStone:0xa98965]);
          }
          metal.push([gareWallBand(.086,h+.06,.104).translate(lx+d*1.99,h*.5+.43,-.052),0x534b47],
            [gareWallBand(.058,2.80,.092).translate(lx+d*.81,1.84,-.02),0x594845]);
        }
        for(const [g,color] of archParts)mouldings.push([g.clone().translate(lx,.46,.342),color]);
        mouldings.push([stationPanel(4.48,.20,.50,.037).translate(lx,.453,.23),pierStone]);
        for(const y of [3.19,4.47,5.45])metal.push([
          gareWallBand(y<5?3.98:3.45,.071,.13).translate(lx,y,-.046),0x534a42]);
        for(let k=-2;k<=2;k++){
          const xx=k*.66,end=.46+h+Math.sqrt(r*r-xx*xx);
          metal.push([gareWallBand(.067,end-3.19,.11).translate(lx+xx,(end+3.19)*.5,-.045),0x594941]);
        }
        for(const x of [-.14,.14])metal.push([stationRod([lx+x,1.43,.02],[lx+x,1.73,.02],.030),0xb3986e]);
        for(const x of [-1.24,1.24]){
          metal.push([stationPanel(.66,.70,.072,.035).translate(lx+x,.92,-.015),0x594547]);
        }
        glazing.push([lx,.46,-.116]);
        (illuminated?lit:unlit).push([lx,.46,-.83]);
      }
      for(let i=0;i<=14;i++){
        const x=(i-7)*pitch;
        mouldings.push([stationPanel(.53,8.05,.56,.058).translate(x,4.69,.245),pierStone],
          [stationPanel(.78,.23,.66,.027).translate(x,8.59,.30),0xbda17b],
          [stationPanel(.78,.26,.70,.034).translate(x,.68,.31),0x9d8064]);
        for(let j=0;j<7;j++)mouldings.push([gareWallBand(.57,.016,.048).translate(x,1.18+j*1.01,.53),0x98775d]);
      }
      wall.push([gareWallBand(90,.43,7.88).translate(0,.16,-3.87),0x75655f],
        [gareWallBand(89.55,10.24,.35).translate(0,5.12,-7.86),0x564a4a],
        [gareWallBand(89.7,.34,7.93).translate(0,10.43,-3.81),0x766367]);
      for(const x of [-45,45])wall.push([gareWallBand(.54,10.23,7.89).translate(x,5.11,-3.82),bayStone]);
      for(const [y,h,d,color] of [[.27,.30,.68,0x9f8777],[7.46,.135,.65,0x9e8166],
        [8.70,.14,.71,0xc09b75],[9.89,.18,.66,0xc1a17f],[10.27,.22,.84,0xa38473],[10.59,.19,.93,0xb49e8a],
        [10.81,.24,.71,0x83716c]])mouldings.push([gareWallBand(90.4,h,d).translate(0,y,.23),color]);
      for(let i=0;i<72;i++)mouldings.push([stationPanel(.44,.24,.33,.026)
        .translate(-44.37+i*1.25,10.08,.67),0xb08e73]);
      K.inst(archFace,glass,glazing,{parent:bay,cast:false}).name='Vidraças das arcadas da fachada';
      K.inst(archFace,diffuse,lit,{parent:bay,cast:false}).name='Luz âmbar atrás das portas';
      K.inst(archFace,dim,unlit,{parent:bay,cast:false}).name='Vestíbulos em penumbra';
      stationMerge(bay,'Parede com catorze arcos vazados',wall,gareStone);
      stationMerge(bay,'Aduelas, pilastras e cornijas da fachada',mouldings,gareStone);
      stationMerge(bay,'Caixilhos e portas de ferro da fachada',metal,gareIron);
      const inscription=stationPart('Cartela GARE DO ORIENTE',11.5,9.23,.62,0,facade);
      stationAdd(inscription,'Moldura de cantaria da cartela',stationPanel(15.3,1.04,.39,.16),
        K.mat(0xbba182,{roughness:.82,emissive:0x615043,emissiveIntensity:.42}));
      stationAdd(inscription,'Placa azul da fachada',stationPanel(14.51,.72,.092,.114),navy,0,0,.24);
      K.sign('GARE DO ORIENTE',13.91,.615,0,0,.310,{parent:inscription,font:'Georgia',color:'#ead1a1',
        bg:'#263342',size:73,w:1536,h:100}).name='Letras douradas da gare';

      const tower=stationPart('Torre do relógio da gare',2,0,50,PI);
      const shell=[
        [stationPanel(5.20,22.16,5.20,.11).translate(0,11.08,0),0xb69c7b],
        [gareWallBand(5.18,5.84,1.40).translate(0,25.08,-1.90),0x9e826f],
        [gareWallBand(5.18,2.49,1.05).translate(0,26.91,2.05),0xae937a],
        [gareWallBand(5.15,2.14,1.10).translate(0,23.12,.17),0x4a4249],
      ];
      for(const x of [-2.14,2.14]){
        shell.push([gareWallBand(.92,5.98,3.98).translate(x,25.15,.59),0xa78669],
          [stationPanel(.30,2.23,.43,.032).translate(x*.636,23.45,2.63),0xa8957b]);
      }
      const archRoof=gareArchWall(2.83,1.18,.34,1.72,.62);
      shell.push([archRoof.translate(0,24.14,2.38),0xad9177]);
      const rim=[[stationPanel(3.24,.23,.73,.062).translate(0,22.14,2.48),0xc4a987]];
      rim.push(...gareArchTrim(1.19,.34,.21,.25,13,[0xc2a88b,0xae967f,0xb89b7e])
        .map(([g,c])=>[g.translate(0,24.14,2.767),c]));
      for(const x of [-2.50,2.50])for(const z of [-2.48,2.48]){
        rim.push([stationPanel(.43,27.65,.43,.051).translate(x,13.84,z),0xa68b75]);
        for(let y=.56;y<28;y+=.66)rim.push([gareWallBand(.49,.088,.49).translate(x,y,z),0xb4977d]);
      }
      for(const [y,w,h,c] of [[8.57,5.56,.27,0xc7ad87],[16.58,5.49,.21,0xa2816a],[22.01,5.52,.15,0xb19a87],
        [27.76,5.63,.30,0xb49a80],[28.20,5.90,.40,0xa18974],[28.56,5.34,.21,0xc1aa93],
        [30.75,3.95,.203,0xa89a8d]])rim.push([stationPanel(w,h,w,.055).translate(0,y,0),c]);
      shell.push([stationPanel(3.79,2.16,3.84,.075).translate(0,29.67,0),0x8b7772]);
      for(const x of [-1.91,1.91])for(const z of [-1.89,1.89]){
        rim.push([stationPanel(.31,2.04,.31,.048).translate(x,29.59,z),0xb29b87]);
        rim.push([new T.SphereGeometry(.21,10,7).translate(x,30.89,z),0xb3946d]);
      }
      const crown=[
        [new T.CylinderGeometry(1.42,2.63,1.03,4,1,false,PI/4).translate(0,31.25,0),0x645d62],
        [new T.CylinderGeometry(.43,1.39,1.0,4,1,false,PI/4).translate(0,32.23,0),0x767074],
        [new T.CylinderGeometry(.045,.22,1.24,8).translate(0,33.09,0),0xa68a59],
        [new T.SphereGeometry(.118,12,8).translate(0,33.43,0),0xc39b63],
      ];
      for(const x of [-1.16,1.16]){
        shell.push([stationPanel(.57,5.45,.18,.056).translate(x,17.64,2.635),0x756865]);
        rim.push([stationPanel(.13,5.50,.28,.032).translate(x-.34,17.64,2.689),0xaa927c],
          [stationPanel(.13,5.50,.28,.032).translate(x+.34,17.64,2.689),0xaa927c]);
        for(let y=15.24;y<=20.17;y+=.335)rim.push([gareWallBand(.61,.040,.065).translate(x,y,2.751),0x615358]);
      }
      stationMerge(tower,'Cantaria da torre com janela aberta',shell,gareStone);
      stationMerge(tower,'Quoins, frisos e peitoril da torre',rim,gareStone);
      stationMerge(tower,'Coroamento metálico da torre',crown,rollingSteel);

      // O relógio externo é visível da rua. A missão continua no relógio pendurado na plataforma.
      const clock=stationPart('Relógio externo de quatro mostradores',0,26.56,0,0,tower);
      const dial=K.canvasTex(512,512,(ctx,w,hh)=>{
        const c=w*.5;
        ctx.fillStyle='#e5cca1';ctx.fillRect(0,0,w,hh);
        ctx.strokeStyle='#815e42';ctx.lineWidth=3;
        for(const radius of [197,238]){ctx.beginPath();ctx.arc(c,c,radius,0,2*PI);ctx.stroke();}
        ctx.fillStyle='#493a36';ctx.textAlign='center';ctx.textBaseline='middle';ctx.font='700 35px Georgia';
        ['XII','I','II','III','IV','V','VI','VII','VIII','IX','X','XI'].forEach((m,i)=>{
          const a=i*PI/6;
          ctx.fillText(m,c+176*Math.sin(a),c-176*Math.cos(a));
        });
        for(let i=0;i<60;i++){
          const a=i*2*PI/60;
          ctx.save();ctx.translate(c,c);ctx.rotate(a);ctx.fillRect(-1.6,-230,3.2,i%5?10:19);ctx.restore();
        }
        ctx.font='700 14px Georgia';ctx.fillText('ORIENT EXPRESS',c,c+96);
      });
      const dialMaterial=new T.MeshBasicMaterial({map:dial,color:0xf5e0b9,toneMapped:false});
      const bezel=K.juntar([
        [new T.TorusGeometry(1.346,.096,8,32),0x876c56],
        [new T.TorusGeometry(1.198,.034,6,32).translate(0,0,.047),0xbd9b6f],
        [new T.TorusGeometry(1.484,.064,6,28).translate(0,0,-.076),0xaa947e],
      ]);
      const pointerGeo=(length,w)=>{
        const s=new T.Shape();
        s.moveTo(-w,-.17);s.lineTo(-w*.63,length*.60);s.lineTo(-w*1.25,length*.73);
        s.lineTo(0,length);s.lineTo(w*1.25,length*.73);s.lineTo(w*.63,length*.60);s.lineTo(w,-.17);s.closePath();
        return gareExtrude(s,.054);
      };
      const faces=[];
      for(let i=0;i<4;i++){
        const g=stationPart('Mostrador romano da torre',0,0,0,i*PI/2,clock);
        const disk=stationPart('Caixa circular do relógio',0,0,2.743,0,g);
        stationAdd(disk,'Aro de bronze do relógio',bezel,gareIron);
        stationAdd(disk,'Vidro opalino numerado',new T.CircleGeometry(1.225,48),dialMaterial,0,0,.008);
        const hands=[
          stationAdd(disk,'Ponteiro das horas',pointerGeo(.693,.064),black,0,0,.083),
          stationAdd(disk,'Ponteiro dos minutos',pointerGeo(.952,.047),black,0,0,.111),
        ];
        stationAdd(disk,'Pino central dos ponteiros',new T.SphereGeometry(.078,14,8),gareGold,0,0,.14);
        faces.push(hands);
      }
      const clockTime=(_,time)=>{
        const minutes=21*60+32+time/60;
        for(const [hour,minute] of faces){
          hour.rotation.z=-minutes/720*2*PI;
          minute.rotation.z=-minutes/60*2*PI;
        }
      };
      K.tick(clockTime);clockTime(0,0);
      K.halo(2,21.6,47.1,.35,0xff4134,.81);
    }

    // A disposição das janelas segue a mesma sequência usada pelas vagas do cenário.
    const facadeLights=(bays,floors,chance)=>Array.from({length:bays},()=>
      Array.from({length:floors},()=>R()<chance?(R()<.3?0xffd9a0:0xffc070):0));
    // Quarteirões do entorno com mansardas, cornijas e caixilhos em relevo.
    {
      const cityStone=K.vcol({roughness:.87,emissive:0x4b3b43,emissiveIntensity:.49});
      const cityRoof=K.mat(0x494958,{roughness:.84,emissive:0x383a50,emissiveIntensity:.48});
      const pane=K.juntar([[new T.PlaneGeometry(.666,.69),0xffffff]]);
      const paneFinish=K.vcol({roughness:.42,metalness:.16,emissive:0x3d424e,emissiveIntensity:.39});
      const paneLight=new T.MeshBasicMaterial({vertexColors:true});
      const frame=K.juntar([
        [new T.PlaneGeometry(.090,.82).translate(-.37,0,.100),0x817079],
        [new T.PlaneGeometry(.090,.82).translate(.37,0,.100),0x817079],
        [new T.PlaneGeometry(.82,.085).translate(0,.387,.100),0x76666b],
        [new T.PlaneGeometry(.038,.687).translate(0,0,.10),0x665764],
        [new T.PlaneGeometry(.665,.038).translate(0,-.151,.10),0x665764],
        [new T.BoxGeometry(.97,.095,.224).translate(0,-.379,.066),0xa08579],
      ]);
      const mansard=stationLathe([[.986,0],[1,.052],[.96,.11],[.75,.69],[.61,1.00],[0,1.00]],4)
        .rotateY(PI/4);
      const glassColor=new T.Color();
      const windowBatches=({width,height},geometry,material,instances,parent,name)=>{
        const local=geometry.clone();
        local.boundingSphere=new T.Sphere(new T.Vector3(0,height*.5,0),
          Math.hypot(width*.5,height*.5,.30));
        const mesh=K.inst(local,material,instances,{parent,cast:false});
        mesh.frustumCulled=true;
        mesh.name=name;
        return mesh;
      };
      const cityBuilding=(x,z,w,h,d,bays,floors,brightness,wall)=>{
        const house=stationPart('Quarteirão parisiense com mansarda',x,-1.13,z);
        const roofH=Math.min(2.62,h*.142),wallH=h-roofH;
        const body=K.mat(wall,{roughness:.88,emissive:wall,emissiveIntensity:.57});
        stationAdd(house,'Maciço de alvenaria da cidade',new T.BoxGeometry(w,wallH,d),body,0,wallH*.5,0);
        stationAdd(house,'Mansarda de zinco sobre a cornija',mansard.clone().scale(w*.754,roofH,d*.754),
          cityRoof,0,wallH-.011,0);
        const row=wallH/floors,colors=facadeLights(bays,floors,brightness),ledges=[];
        const limestone=wall==='#3a2e2a'?0x977b6a:0x7c7381;
        for(const [y,trim] of [[.343,.158],[row*1.015,.119],[row*3.004,.087],[wallH-.367,.09],[wallH-.095,.158]]){
          ledges.push([new T.BoxGeometry(w+.22,trim,d+.21).translate(0,y,0),limestone]);
        }
        for(const xx of [-.5,.5])for(const zz of [-.5,.5]){
          ledges.push([new T.BoxGeometry(.208,wallH-.54,.208)
            .translate(xx*w,(wallH+.4)*.5,zz*d),limestone]);
        }
        for(const [a,b,count] of [[.45,.23,2],[-.23,-.12,3]]){
          for(let i=0;i<count;i++){
            const xx= a*(w*.5)+i*.69,zz=b*d;
            ledges.push([stationPanel(.49,.78+i*.086,.58,.024)
              .translate(xx,wallH+roofH*.67,zz),0x71616a],
              [stationPanel(.61,.13,.72,.021).translate(xx,wallH+roofH*.67+.46+i*.043,zz),0x77717d]);
          }
        }
        stationMerge(house,'Cornijas, cunhais e chaminés sobre a mansarda',ledges,cityStone);
        const attic=[];
        for(const sign of [-1,1]){
          const x=w*.221*sign,y=wallH+roofH*.405,z=d*.454;
          attic.push([new T.BoxGeometry(.76,.67,.73).translate(x,y,z-.23),limestone],
            [new T.BoxGeometry(.50,.43,.03).translate(x,y+.04,z+.143),0x55505c],
            [new T.BoxGeometry(.038,.43,.042).translate(x,y+.04,z+.160),limestone],
            [new T.BoxGeometry(.481,.036,.049).translate(x,y+.032,z+.16),limestone]);
          for(const side of [-1,1]){
            attic.push([gareLine([x,y+.613,z+.181],[x+side*.459,y+.255,z+.181],.076,.77),0x625969]);
          }
        }
        stationMerge(house,'Águas-furtadas de duas águas com caixilhos',attic,cityStone);
        // A mesma disposição de janelas do mapa orienta as duas faces visíveis.
        for(const yaw of [0,x<0?PI/2:-PI/2]){
          const across=yaw===0?w:d,sideZ=yaw===0?d:w;
          const face=stationPart('Fachada com caixilharia saliente',Math.sin(yaw)*sideZ*.5,0,
            Math.cos(yaw)*sideZ*.5,yaw,house);
          const frames=[],lit=[],dark=[];
          const bayWidth=across/bays,windowWidth=Math.min(1.35,bayWidth*.67),windowHeight=Math.min(1.16,row*.70);
          const scale=[windowWidth/.97,windowHeight/.81,1];
          for(let col=0;col<bays;col++)for(let floor=0;floor<floors;floor++){
            const xx=(col-(bays-1)*.5)*bayWidth,y=(floor+.575)*row;
            frames.push([xx,y,.036,0,scale]);
            const color=colors[col][floors-1-floor];
            const lights=color?lit:dark;
            lights.push({position:[xx,y,.061,0,scale],color:color?[0xc79778,0xae7656,0xdba782][(col+2*floor)%3]:0x474551});
          }
          const bounds={width:across,height:wallH};
          windowBatches(bounds,frame,cityStone,frames,face,'Peitoris, vergas e travessas das janelas');
          const panes=(entries,finish,name)=>{
            if(!entries.length)return;
            const mesh=windowBatches(bounds,pane,finish,entries.map(e=>e.position),face,name);
            entries.forEach(({color},i)=>mesh.setColorAt(i,glassColor.setHex(color)));
            mesh.instanceColor.needsUpdate=true;
          };
          panes(lit,paneLight,'Vidraças interiores acesas');
          panes(dark,paneFinish,'Vidraças apagadas');
        }
      };
      const shades=['#2a2f3a','#3a2e2a','#2e2a36'];
      for(let k=0;k<4;k++){
        const z=-40+k*10;
        for(const side of [-1,1]){
          const height=14+R()*12,x=side<0?-38-R()*6:40+R()*6;
          cityBuilding(x,z,9,height,8,5,10,.45,pk(shades));
        }
      }
      for(let k=0;k<8;k++)cityBuilding(-42+k*12,-34,12,22+R()*10,8,6,14,.4,shades[k%3]);
    }

    // Alvenaria recortada, aduelas e vitrais industriais com caixilhos de ferro.
    {
      const rear=stationPart('Parede da plataforma com quatro janelões',0,0,-18.2);
      const brickMap=brickTex([20,4.5],[78,36,26]);
      const brickMat=K.texMat(brickMap,{relief:.34,roughness:.91,emissive:0x49281f,emissiveIntensity:.25});
      const brick=(name,geo,x,y,z)=>{
        const p=geo.attributes.position,uv=geo.attributes.uv;
        for(let i=0;i<uv.count;i++)uv.setXY(i,(x+p.getX(i)+32)/64,(y+p.getY(i)+.5)/14);
        return stationAdd(rear,name,geo,brickMat,x,y,z);
      };
      const centers=[-20,-7,7,20],w=3.6,base=3.38,spring=4.50,bayWidth=11.45;
      const masonry=[],frame=[],trim=[],ledges=[];
      const palettes=[0xb98f63,0xb28c70,0xbd9978,0x9d826d];
      const crown=gareArchWall(bayWidth,w,spring,13.5-base,1);
      let left=-32;
      for(const x of centers){
        const start=x-bayWidth*.5,end=x+bayWidth*.5,side=(bayWidth-2*w)*.5;
        brick('Pilarete de tijolo entre os janelões',gareWallBand(start-left,14,1),(start+left)*.5,6.5,0);
        brick('Verga arqueada vazada',crown.clone(),x,base,0);
        brick('Parede sob o peitoril',gareWallBand(bayWidth,base+.5,1),x,(base-.5)*.5,0);
        for(const sign of [-1,1]){
          brick('Parede lateral do arco',gareWallBand(side,spring+.009,1),x+sign*(w+side*.5),base+spring*.5,0);
        }
        left=end;
      }
      brick('Remate de tijolo do extremo',gareWallBand(32-left,14,1),(32+left)*.5,6.5,0);
      const reveal=gareArchTrim(w+.02,spring,.29,.65,18,palettes);
      const inset=gareArchTrim(w-.072,spring,.096,.19,18,[0x49434b,0x625652,0x80705e]);
      const backGlow=new T.MeshBasicMaterial({color:0xb7743e,toneMapped:false});
      const windowGeo=new T.ShapeGeometry(gareArchShape(w+.014,spring),32);
      for(const x of centers){
        const lightBox=stationPart('Janelão com folha de vidro e profundidade',x,base,0,0,rear);
        stationAdd(lightBox,'Fundo iluminado recuado do janelão',windowGeo,backGlow,0,0,-.479);
        for(const [g,c] of reveal)masonry.push([g.clone().translate(x,base,.454),c]);
        for(const [g,c] of inset)frame.push([g.clone().translate(x,base,.303),c]);
        for(const side of [-1,1]){
          masonry.push([stationPanel(.37,spring,.64,.052).translate(x+side*(w+.185),base+spring*.5,.473),0xb6957b]);
          for(let i=0;i<8;i++)masonry.push([gareWallBand(.385,.035,.071)
            .translate(x+side*(w+.185),base+.35+i*.54,.806),0x8f7467]);
          frame.push([gareWallBand(.121,spring,.158).translate(x+side*(w-.018),base+spring*.5,.306),0x625558]);
          trim.push([stationPanel(.53,.234,.74,.032).translate(x+side*(w+.188),base+spring,.513),0xc29b77]);
        }
        const grid=[];
        for(let i=-3;i<=3;i++){
          const width=i===0?.108:.074,xx=i*w/4;
          grid.push([gareWallBand(width,spring+.044,.14).translate(x+xx,base+spring*.5,.345),0x5c4e4c]);
        }
        for(let j=0;j<=5;j++){
          const y=j*spring/5;
          grid.push([gareWallBand(2*w,.091,.14).translate(x,base+y,.345),0x756057]);
        }
        for(let j=1;j<=7;j++){
          const angle=j*PI/8,dx=Math.cos(angle)*w,dy=Math.sin(angle)*w;
          grid.push([gareLine([x,base+spring,.360],[x+dx,base+spring+dy,.360],.079,.11),0x6f544b]);
        }
        grid.push([new T.TorusGeometry(w*.52,.062,6,24,PI).translate(x,base+spring,.363),0x745b50],
          [new T.TorusGeometry(w*.77,.045,6,24,PI).translate(x,base+spring,.363),0x6d5856]);
        stationMerge(rear,'Caixilho radial e montantes de um janelão',grid,gareIron);
        const panePoints=new T.BufferGeometry(), coords=[],colors=[];
        const pane=(corners,color)=>{
          const c=new T.Color(color);
          for(const idx of [0,1,2,0,2,3]){
            coords.push(...corners[idx]);colors.push(c.r,c.g,c.b);
          }
        };
        for(let row=0;row<5;row++)for(let col=0;col<8;col++){
          const xl=-w+col*w/4+.049,xr=xl+w/4-.098, low=row*.9+.052,high=low+.796;
          const z=.207+.016*Math.sin(col*2.2+row+.31);
          pane([[xl,low,z],[xr,low,z],[xr,high,z],[xl,high,z]],
            [0xf4b06d,0xe4a266,0xcb8f64,0xf7c489,0xdba071][(row*11+col*7+(x>0?2:0))%5]);
        }
        for(let k=0;k<24;k++){
          const a=k*PI/24,b=(k+1)*PI/24;
          const q=(angle,radius)=>[Math.cos(angle)*radius,spring+Math.sin(angle)*radius,.201];
          for(const [ri,ro] of [[.04,w*.52],[w*.52,w*.77],[w*.77,w-.032]]){
            pane([q(a,ri),q(a,ro),q(b,ro),q(b,ri)],[0xe6b084,0xd69462,0xf6c38e,0xe7a161][(k+(ro*8|0))%4]);
          }
        }
        panePoints.setAttribute('position',new T.Float32BufferAttribute(coords,3));
        panePoints.setAttribute('color',new T.Float32BufferAttribute(colors,3));
        panePoints.computeVertexNormals();
        stationAdd(lightBox,'Panos de vidro âmbar encaixados',panePoints,
          new T.MeshBasicMaterial({vertexColors:true,side:T.DoubleSide,transparent:true,opacity:.59,depthWrite:false,toneMapped:false}));
        ledges.push([stationPanel(7.78,.22,.94,.064).translate(x,base-.11,.433),0xb49276],
          [stationPanel(7.46,.10,.79,.024).translate(x,base-.238,.442),0x997a65]);
      }
      for(const x of [-27.25,-13.5,0,13.5,27.25]){
        masonry.push([stationPanel(.69,12.31,.39,.063).translate(x,5.75,.536),0xb59276]);
        for(let i=0;i<13;i++)ledges.push([gareWallBand(.725,.023,.056).translate(x,.27+i*.853,.756),0x836c68]);
        trim.push([stationPanel(.91,.31,.59,.064).translate(x,11.99,.55),0x9f836f]);
      }
      for(const [y,h,w,color] of [[2.57,.18,.61,0x926958],[12.49,.27,.80,0xad8970],[12.84,.16,.84,0xc4a788]])trim.push([
        gareWallBand(64,h,w).translate(0,y,.45),color]);
      for(let i=0;i<28;i++){
        const x=-31.1+i*2.3;
        trim.push([stationPanel(.64,.31,.24,.031).translate(x,12.184,.813),0x947368]);
      }
      stationMerge(rear,'Aduelas em relevo e pilastras da parede posterior',masonry,gareStone);
      stationMerge(rear,'Molduras internas dos quatro arcos',frame,gareIron);
      stationMerge(rear,'Peitoris com pingadeira e juntas de cantaria',ledges,gareStone);
      stationMerge(rear,'Cornija e molduras da parede dos trilhos',trim,gareStone);
      const sign=stationPart('Letreiro ESTAÇÃO DO ORIENTE',0,11.63,.93,0,rear);
      stationAdd(sign,'Placa esmaltada da parede posterior',stationPanel(11.44,.86,.20,.103),
        K.mat(0x3d323c,{roughness:.61,emissive:0x482e3b,emissiveIntensity:.42}));
      K.sign('ESTAÇÃO DO ORIENTE',10.62,.67,0,0,.115,{parent:sign,neon:true,color:'#efb982',size:74,k:.96,w:1080,h:102})
        .name='Letreiro dourado da parede posterior';
    }
    // trilho de trás (atrás dos vagões)
    track(-14.6, -30, 30);

    // Cobertura curva montada em ferragem rebitada. Cada lâmina segue o vão entre duas terças.
    {
      const canopy=stationPart('Marquise de ferro e vidro da estação');
      const zF=-9.15,zB=-17.6,yF=8,yB=12.6;
      const line=(x,u)=>[x,yF+(yB-yF)*u+.805*Math.sin(PI*u),zF+(zB-zF)*u];
      const underside=(x,u)=>{
        const pos=line(x,u);
        pos[1]-=.48+1.15*u+.12*Math.sin(PI*u);
        return pos;
      };
      const structure=[],fasteners=[],drains=[];
      const postXs=[-21,-13.2,-3.6,4.8,13.2,21];
      const rolled=0x47515b,paint=0x3d4e51,joint=0x596166,bolt=0xaa8370;
      for(const x of postXs){
        const column=stationPart('Coluna de ferro fundido da marquise',x,0,zF,0,canopy);
        const shaft=stationLathe([[0,0],[.20,0],[.20,.12],[.154,.18],[.151,.61],
          [.126,.76],[.111,1.03],[.113,7.18],[.148,7.39],[.166,7.55],
          [.173,7.59],[.14,7.68],[0,7.68]],16);
        const castings=[[shaft,0x52605c],[stationPanel(.42,.24,.43,.065).translate(0,.13,0),0x524a48],
          [stationPanel(.34,.10,.38,.041).translate(0,7.58,0),0x9c7955]];
        for(const s of [-1,1]){
          const bracket=[[-.02,7.52],[.40,7.53],[.73,7.48],[.82,7.35],[.547,7.37],[.31,7.31],[.15,7.14],[.047,6.86]];
          for(let i=1;i<bracket.length;i++){
            const [ax,ay]=bracket[i-1],[bx,by]=bracket[i];
            castings.push([gareLine([s*ax,ay,0],[s*bx,by,0],.047,.112),0x58605d]);
          }
          for(const xx of [-.13,.13])castings.push([new T.CylinderGeometry(.025,.027,.045,7)
            .translate(xx,.269,s*.149),0x9c8674]);
        }
        stationMerge(column,'Fuste, chumbadores e mãos-francesas',castings,gareIron);
        const gutterPath=[[x,yF+.06,zF+.216],[x,yF-.09,zF+.287],[x,yF-.34,zF+.237],[x,1.03,zF+.248],
          [x,.74,zF+.33],[x,.68,zF+.48]];
        for(let j=1;j<gutterPath.length;j++)drains.push([stationRod(gutterPath[j-1],gutterPath[j],.053,10),0x5a554e]);
        for(const y of [1.11,3.37,5.72,7.05])drains.push([new T.TorusGeometry(.062,.015,5,12)
          .rotateX(PI/2).translate(x,y,zF+.248),0xa07e5e]);
        if(Math.abs(x)<14.5)K.colR(x,zF,.15);
      }
      const beamLo=7.59,beamHi=7.97;
      for(const y of [beamLo,beamHi]){
        structure.push([gareWallBand(52,.092,.255).translate(0,y,zF),rolled],
          [gareWallBand(52,.037,.31).translate(0,y-.029,zF),0x817465]);
      }
      structure.push([gareWallBand(52,.083,.2).translate(0,underside(0,1)[1],zB),rolled],
        [gareWallBand(52,.123,.16).translate(0,yB-.039,zB),rolled]);
      const frontNodes=65;
      for(let k=0;k<frontNodes;k++){
        const dx=-26+52*k/frontNodes,nx=-26+52*(k+1)/frontNodes;
        structure.push([gareLine([dx,beamLo,zF],[nx,beamHi,zF],.037,.076),joint],
          [gareLine([dx,beamHi,zF],[nx,beamLo,zF],.032,.061),paint]);
        for(const y of [beamLo,beamHi])fasteners.push([flushBolt(dx+.04,y,zF+.137,.024,.035),bolt]);
      }
      for(let n=0;n<9;n++){
        const x=-24+n*6;
        const ribs=stationPart('Tesoura curva de ferro '+(n+1),x,0,0,0,canopy);
        const members=[],plates=[];
        for(let j=0;j<10;j++){
          const a=j/10,b=(j+1)/10,t0=line(0,a),t1=line(0,b),b0=underside(0,a),b1=underside(0,b);
          members.push([gareLine(t0,t1,.082,.12),rolled],[gareLine(b0,b1,.063,.111),rolled],
            [gareLine(j%2?t0:b0,j%2?b1:t1,.050,.058),paint],
            [gareLine(t0,b0,.037,.057),joint]);
          for(const [_,y,z] of [t0,b0]){
            plates.push([stationPanel(.084,.126,.116,.017).translate(0,y,z),0x777071]);
            for(const side of [-1,1])plates.push([railBar(.026,.024,6).translate(side*.051,y,z),bolt]);
          }
        }
        stationMerge(ribs,'Banzo, diagonais e montantes da tesoura',members,gareIron);
        stationMerge(ribs,'Chapas de nó e rebites da tesoura',plates,gareIron);
      }
      for(let j=0;j<=10;j++){
        const u=j/10,y=line(0,u)[1],z=line(0,u)[2];
        structure.push([gareWallBand(52,.054,.077).translate(0,y+.035,z),rolled],
          [gareWallBand(52,.038,.119).translate(0,y+.016,z),paint]);
      }
      const glazingBars=[];
      for(let col=0;col<=26;col++){
        const x=-26+col*2;
        for(let j=0;j<10;j++){
          const a=line(x,j/10),b=line(x,(j+1)/10);
          a[1]+=.039;b[1]+=.039;
          glazingBars.push([gareLine(a,b,.053,.062),0x667177]);
        }
      }
      const paneMaterial=new T.MeshStandardMaterial({color:0xd2ddeb,vertexColors:true,roughness:.32,
        metalness:.17,emissive:0x7e96bf,emissiveIntensity:.25,opacity:.235,transparent:true,
        side:T.DoubleSide,depthWrite:false});
      const paneTone=[0x6d81ae,0xa9b6c4,0x7d8baa,0xa4a4ac,0xb6aeb8,0x708aa1];
      for(let bay=0;bay<13;bay++){
        const position=[],colors=[];
        for(let col=0;col<2;col++)for(let j=0;j<10;j++){
          const left=-26+(bay*2+col)*2+.037, right=left+1.926;
          const a=j/10+.006,b=(j+1)/10-.006;
          const shade=new T.Color(paneTone[(bay*3+col*2+j*5)%paneTone.length]);
          const corners=[line(left,a),line(right,a),line(right,b),line(left,b)];
          for(const i of [0,1,2,0,2,3]){
            position.push(corners[i][0],corners[i][1]+.037,corners[i][2]);
            colors.push(shade.r,shade.g,shade.b);
          }
        }
        const g=new T.BufferGeometry();
        g.setAttribute('position',new T.Float32BufferAttribute(position,3));
        g.setAttribute('color',new T.Float32BufferAttribute(colors,3));
        g.computeVertexNormals();
        const glass=stationAdd(canopy,'Vinte vidros da água da cobertura '+(bay+1),g,paneMaterial,0,0,0,{recv:false});
        glass.renderOrder=2;
      }
      stationMerge(canopy,'Vigas treliçadas e terças longitudinais',structure,gareIron);
      stationMerge(canopy,'Rivetes da face da marquise',fasteners,gareIron);
      stationMerge(canopy,'Travessas de encaixe entre os vidros',glazingBars,gareIron);
      drains.push([gareWallBand(52,.094,.236).translate(0,yF+.08,zF+.171),0x807366],
        [gareWallBand(52,.126,.058).translate(0,yF+.106,zF+.264),0x6d6661]);
      stationMerge(canopy,'Calha, descidas e abraçadeiras da marquise',drains,gareIron);
      const shade=stationLathe([[.012,.04],[.188,.04],[.227,.08],[.230,.121],[.181,.146],
        [.121,.205],[.078,.258],[.035,.273]],20);
      for(let x=-11;x<=11;x+=4.4){
        if(Math.abs(x-4.8)<1)continue;
        const lamp=stationPart('Pendente opalino sob a marquise',x,yF-2.44,zF+.05,0,canopy);
        stationAdd(lamp,'Tirante do pendente',stationRod([0,.302,0],[0,2.49,0],.014),ironG);
        stationAdd(lamp,'Cúpula de ferro do pendente',shade,ironG);
        stationAdd(lamp,'Globo de vidro opalino',new T.SphereGeometry(.169,18,12).scale(1,1.12,1),
          K.glow(0xffdfb3,1.45),0,-.041,0);
        stationAdd(lamp,'Aro de latão do pendente',new T.TorusGeometry(.182,.019,6,19).rotateX(PI/2),gareGold,0,.043,0);
        K.halo(0,-.05,0,.75,0xffc080,.27,lamp);
      }
    }

    // ------------------------------------------------------------ emissões da 230-G
    const puffs = Array.from({length:130},()=>railParticle('Partícula de vapor em espera',railSteam,0xffffff));
    const emitters = [];
    const emitter = (name,p,v,rate,life,s0,s1,op,col,soot=false) => {
      const e={name,p,v,rate,life,s0,s1,op,col,soot,on:true,acc:0};
      emitters.push(e);
      return e;
    };
    const chimney = emitter('Fumaça da chaminé da 230-G', [14.15, 4.1, -10.8], [0.5, 1.6, -0.25], 5, 4.2, 0.5, 3.2, 0.55, 0xb8bcc4,true);
    const cock1 = emitter('Vapor do cilindro dianteiro', [14.3, 0.35, -9.35], [0.5, 0.35, 1.6], 9, 2.0, 0.35, 1.9, 0.7, 0xf4f6fa);
    const cock2 = emitter('Vapor do dreno traseiro', [9.0, 0.35, -9.35], [-0.3, 0.3, 1.5], 8, 1.9, 0.35, 1.8, 0.65, 0xf4f6fa);
    const valveJet = emitter('Vapor da válvula lateral', [10.75, 1.05, -9.3], [0.2, 1.6, 0.7], 12, 1.4, 0.2, 1.3, 0.85, 0xffffff);
    const safety = emitter('Alívio da cúpula da caldeira', [11.6, 3.4, -10.8], [0, 1.8, 0], 3, 1.3, 0.15, 0.8, 0.5, 0xffffff);
    K.tick((dt) => {
      for (const e of emitters) {
        if (!e.on) continue;
        e.acc+=dt*e.rate;
        while (e.acc>=1) {
          e.acc-=1;
          const s=puffs.find(p=>!p.visible);
          if (!s) break;
          const life=e.life*(.8+R()*.4);
          s.visible=true; s.name=e.name;
          s.userData={life,age:0,v:[e.v[0]+(R()-.5)*.4,e.v[1]*(.8+R()*.4),e.v[2]+(R()-.5)*.4],
            s0:e.s0,s1:e.s1,op:e.op,soot:e.soot,turn:life*3.83%PI};
          s.material.color.set(e.col);
          s.material.map=e.soot?railSmoke:railSteam;
          s.position.set(e.p[0]+(R()-.5)*.2,e.p[1],e.p[2]+(R()-.5)*.2);
        }
      }
      for (const s of puffs) {
        if (!s.visible) continue;
        const d=s.userData;
        d.age+=dt;
        const u=d.age/d.life;
        if (u>=1) { s.visible=false; s.material.opacity=0; continue; }
        const slow=(1-u*.6)*dt;
        s.position.x+=d.v[0]*slow; s.position.y+=d.v[1]*slow; s.position.z+=d.v[2]*slow;
        const size=d.s0+(d.s1-d.s0)*Math.sqrt(u);
        const stretch=d.soot?1.05:1.26-u*.15;
        s.scale.set(size*(.91+.24*u),size*stretch,1);
        s.material.rotation=d.turn+u*(d.turn>1.6?.87:-.71);
        s.material.opacity=d.op*Math.sin(Math.min(1,u*3)*PI/2)*(1-u)*1.13;
      }
    });

    // Vagões em corte com madeira embutida, janelas vazadas e chapa azul.
    const ZB=-12.1,ZF=-9.45,CAR_H=2.95;
    const carWood=K.vcol({roughness:.68,emissive:0x613b2d,emissiveIntensity:.50});
    const carTextile=K.vcol({roughness:.91,side:T.DoubleSide,emissive:0x543440,emissiveIntensity:.53});
    const carPorcelain=K.mat(0xeae0d0,{roughness:.30,emissive:0x695855,emissiveIntensity:.30});
    const carWindowGlass=gareGlass(0xabbcc9,.22);
    const carReliefGlass=gareGlass(0xf3d9a8,.64);
    const clothFold=(w,h,depth,folds,draw)=>{
      const p=[],uv=[],indices=[];
      for(let row=0;row<=4;row++)for(let col=0;col<=folds*4;col++){
        const t=col/(folds*4),v=row*.25;
        p.push(...draw((t-.5)*w,v*h,depth*Math.cos(t*folds*2*PI),t,v));
        uv.push(t,v);
        if(row&&col){
          const i=p.length/3-1,n=folds*4+1;
          indices.push(i-n-1,i-n,i-1,i-n,i,i-1);
        }
      }
      const geo=new T.BufferGeometry();
      geo.setAttribute('position',new T.Float32BufferAttribute(p,3));
      geo.setAttribute('uv',new T.Float32BufferAttribute(uv,2));
      geo.setIndex(indices);geo.computeVertexNormals();
      return geo;
    };
    const carCurtain=clothFold(.255,1.245,.029,6,(x,y,z,t,v)=>[
      x*(.72+.32*Math.abs(v-.39)*3)+.057*Math.sin(v*PI),y,z-.05*Math.sin(v*PI),
    ]);
    const carRug=(parent,x0,x1,tones)=>{
      const [ground,line,edge]=tones,len=x1-x0;
      const texture=K.canvasTex(512,256,(ctx,w,h)=>{
        ctx.fillStyle=ground;ctx.fillRect(0,0,w,h);
        ctx.fillStyle=edge;ctx.fillRect(0,0,w,17);ctx.fillRect(0,h-17,w,17);
        ctx.strokeStyle=line;ctx.lineWidth=2.2;
        for(const y of [11,19,h-19,h-11]){
          ctx.beginPath();ctx.moveTo(0,y);ctx.lineTo(w,y);ctx.stroke();
        }
        for(let row=0;row<5;row++)for(let col=-1;col<9;col++){
          const x=col*64+(row%2)*32,y=32+row*48;
          ctx.beginPath();ctx.moveTo(x-22,y);ctx.lineTo(x-13,y-5);ctx.lineTo(x,y-19);
          ctx.lineTo(x+13,y-5);ctx.lineTo(x+22,y);
          ctx.lineTo(x+13,y+5);ctx.lineTo(x,y+19);ctx.lineTo(x-13,y+5);ctx.closePath();ctx.stroke();
          ctx.fillStyle=line;ctx.fillRect(x-2,y-5,4,10);ctx.fillRect(x-5,y-2,10,4);
        }
        K.grain(ctx,w,h,8);
      },[Math.max(1,Math.round(len/4)),1]);
      stationAdd(parent,'Piso com tapete geométrico e bordas tecidas',new T.PlaneGeometry(len,2.6).rotateX(-PI/2),
        K.texMat(texture,{roughness:.90,relief:.35,emissive:0x51303b,emissiveIntensity:.22}),
        (x0+x1)*.5,.012,-10.75);
      stationAdd(parent,'Contrapiso de tábuas sobre o chassi',stationPanel(len,.076,2.694,.021),
        teakD,(x0+x1)*.5,-.056,-10.78);
    };
    const carWall=(parent,x0,x1,wins,tones)=>{
      const wall=stationPart('Costado com boiserie e vidro moldado',0,0,ZB,0,parent);
      const len=x1-x0,woodWidth=Math.round(len*110),woodHeight=Math.round(CAR_H*110);
      const woodTex=K.canvasTex(woodWidth,woodHeight,(ctx)=>{
        const gradient=ctx.createLinearGradient(0,0,0,woodHeight);
        gradient.addColorStop(0,tones[0]);gradient.addColorStop(1,tones[1]);
        ctx.fillStyle=gradient;ctx.fillRect(0,0,woodWidth,woodHeight);
        for(let k=0;k<220;k++){
          ctx.strokeStyle=`rgba(32,16,10,${R()*.21})`;
          ctx.lineWidth=1;
          const x=R()*woodWidth;
          ctx.beginPath();ctx.moveTo(x,0);
          ctx.bezierCurveTo(x+8,woodHeight/3,x-8,woodHeight*.62,x+5,woodHeight);ctx.stroke();
        }
      });
      const woodFinish=K.texMat(woodTex,{roughness:.56,metalness:.03,relief:.26,
        emissiveMap:woodTex,emissive:0xffffff,emissiveIntensity:.43});
      const structural=[],trim=[],inlay=[];
      const panel=(left,right,low,high)=>{
        if(right-left<.012)return;
        const w=right-left,h=high-low,x=(left+right)*.5,y=(low+high)*.5;
        const geometry=new T.BoxGeometry(w,h,.087),p=geometry.attributes.position,uv=geometry.attributes.uv;
        for(let i=0;i<p.count;i++)uv.setXY(i,(x+p.getX(i)-x0)/len,(y+p.getY(i))/CAR_H);
        stationAdd(wall,'Painel real de madeira entre os vãos',geometry,woodFinish,x,y,-.015);
        structural.push([new T.BoxGeometry(w,h,.028).translate(x,y,-.071),0x233953]);
      };
      const y0=1.02,y1=2.21,half=.49;
      panel(x0,x1,.0,y0);panel(x0,x1,y1,CAR_H);
      let left=x0;
      for(const x of wins){
        panel(left,x-half,y0,y1);left=x+half;
        const sky=K.canvasTex(112,128,ctx=>{
          const gradient=ctx.createLinearGradient(0,0,0,128);
          gradient.addColorStop(0,'#182640');gradient.addColorStop(1,'#343a54');
          ctx.fillStyle=gradient;ctx.fillRect(0,0,112,128);
          for(let k=0;k<8;k++){
            ctx.fillStyle=R()<.5?'#e3ba79':'#e6d1a1';
            ctx.fillRect(R()*112,(.5+R()*.45)*128,2,2);
          }
        });
        const center=(y0+y1)*.5;
        stationAdd(wall,'Vidraça transparente em janela vazada',new T.PlaneGeometry(.984,1.191),
          carWindowGlass,x,center,.037);
        stationAdd(wall,'Reflexo noturno no fundo do vão',new T.PlaneGeometry(1.045,1.263),
          new T.MeshBasicMaterial({map:sky}),x,center,-.204);
        for(const y of [y0-.025,y1+.025]){
          trim.push([stationPanel(1.125,.075,.096,.018).translate(x,y,.064),0xc09558]);
        }
        for(const s of [-1,1]){
          trim.push([stationPanel(.073,1.223,.093,.020).translate(x+s*.524,center,.064),0xb58a5b],
            [stationRod([x+s*.586,1.46,.125],[x+s*.676,1.47,.125],.011,8),0xc8a26b]);
          const curtain=carCurtain.clone();
          if(s<0)curtain.rotateY(PI);
          stationAdd(wall,'Cortina plissada presa junto à janela',curtain,K.mat(tones[2],{
            side:T.DoubleSide,roughness:.89,emissive:tones[2],emissiveIntensity:.32,
          }),x+s*.495,y0-.036,.097);
          trim.push([new T.SphereGeometry(.026,8,6).scale(.8,1.4,.72)
            .translate(x+s*.6,1.415,.15),0xbd925c]);
        }
        trim.push([new T.BoxGeometry(.993,.041,.061).translate(x,1.963,.061),0x987955],
          [stationPanel(1.30,.089,.156,.025).translate(x,2.295,.101),0x8a503c]);
      }
      panel(left,x1,y0,y1);
      for(const y of [.112,.864,2.455,2.819]){
        trim.push([stationPanel(len,.064,.073,.017).translate((x1+x0)*.5,y,.056),0xaa754d]);
      }
      for(let x=x0+.51;x<x1-.34;x+=.92){
        const beveled=.62,h=.51,y=.49;
        trim.push([new T.BoxGeometry(beveled,.024,.025).translate(x,y+h*.5,.056),0xb28760],
          [new T.BoxGeometry(beveled,.024,.025).translate(x,y-h*.5,.056),0xb28760]);
        for(const s of [-1,1]){
          trim.push([new T.BoxGeometry(.022,h,.026).translate(x+s*beveled*.5,y,.056),0xad7952]);
          inlay.push([gareLine([x,y-.147,.079],[x+s*.114,y,.079],.019,.009),0xe0aa6e],
            [gareLine([x+s*.114,y,.079],[x,y+.147,.079],.019,.009),0xc68f5e]);
        }
      }
      const relief=[];
      for(let i=0;i<=wins.length;i++){
        const a=wins[i-1]??x0,b=wins[i]??x1;
        if(b-a<1.31)continue;
        const x=(a+b)*.5,y=1.628;
        stationAdd(wall,'Placa de vidro fosco com relevo botânico',
          stationPanel(.272,1.02,.048,.022),carReliefGlass,x,y,.072);
        trim.push([stationPanel(.344,1.096,.058,.024).translate(x,y,.052),0x8a633f]);
        for(let j=0;j<5;j++){
          const h=y-.39+j*.158;
          for(const side of [-1,1]){
            const lead=[x,h,.103],tip=[x+.086*side,h+.109,.110];
            relief.push([stationRod(lead,tip,.006,5),0xe4ca9e],
              [new T.SphereGeometry(.027,8,5).scale(.8,1.52,.29)
                .rotateZ(-.65*side).translate(x+.077*side,h+.093,.108),0xe1c79f]);
          }
        }
      }
      stationMerge(wall,'Chapa externa azul em volta das janelas',structural,rollingPaint);
      stationMerge(wall,'Caixilhos, peitoris e ferragens de latão',trim,rollingBrass);
      stationMerge(wall,'Losangos embutidos na boiserie',inlay,carWood);
      stationMerge(wall,'Ramos em relevo no vidro dos painéis',relief,rollingBrass);
    };
    const halfRoof=(parent,x0,x1)=>{
      const roof=stationPart('Meia cobertura curva aberta para a plataforma',0,0,-10.78,0,parent);
      const len=x1-x0,cx=(x0+x1)*.5;
      const section=(t)=>[1.33*Math.cos(t),CAR_H+.50*Math.sin(t)];
      const sh=new T.Shape();
      for(let i=0;i<=14;i++){
        const p=section(i/14*.42*PI);
        if(i===0)sh.moveTo(...p);else sh.lineTo(...p);
      }
      for(let i=14;i>=0;i--){
        const [z,y]=section(i/14*.42*PI);sh.lineTo(z,y-.062);
      }
      sh.closePath();
      stationAdd(roof,'Teto abaulado feito de chapas',new T.ExtrudeGeometry(sh,{
        depth:len,bevelEnabled:false,
      }).rotateY(PI/2).translate(-len*.5,0,0),roofM,cx,0,0,{cast:true});
      const [edge,y]=section(.42*PI),bands=[
        [stationPanel(len,.056,.069,.013).translate(cx,y-.016,-edge),0xc3975c],
        [stationPanel(len,.097,.09,.022).translate(cx,CAR_H, -1.325),0xab7e5a],
      ];
      for(let x=x0+.86;x<x1-.43;x+=1.56){
        for(let i=0;i<6;i++){
          const [a,ay]=section(i/6*.42*PI),[b,by]=section((i+1)/6*.42*PI);
          bands.push([gareLine([x,ay-.054,-a],[x,by-.054,-b],.036,.027),0x946e57]);
        }
        stationAdd(roof,'Painel opalino da luminária de teto',stationPanel(.493,.042,.279,.047),
          carPorcelain,x,3.164,-.761,{rx:-.35});
        stationAdd(roof,'Difusor opalino aceso sob a cobertura',stationPanel(.403,.027,.188,.041),
          K.glow(0xffdcab,1.21),x,3.146,-.752,{rx:-.35});
        bands.push([stationPanel(.554,.057,.342,.038).rotateX(-.35).translate(x,3.196,-.773),0xa17c56]);
      }
      stationMerge(roof,'Nervuras internas e perfil dourado do corte',bands,rollingBrass);
    };
    const frontPanel=(parent,x0,x1,doors,label,serial)=>{
      const front=stationPart('Costado recortado na linha das janelas',0,0,ZF,0,parent);
      const segs=[];let from=x0;
      for(const [a,b] of doors){segs.push([from,a]);from=b;}
      segs.push([from,x1]);
      const body=[],trip=[];
      for(const [a,b] of segs){
        const len=b-a,x=(a+b)*.5;
        if(len<.05)continue;
        body.push([stationPanel(len,.909,.084,.029).translate(x,.455,0),0x243955]);
        for(const [y,h] of [[.126,.025],[.778,.024],[.92,.065]]){
          trip.push([stationPanel(len-.012,h,.032,.009).translate(x,y,.058),0xb88e54]);
        }
        for(let x=a+.18;x<b-.12;x+=.30){
          trip.push([flushBolt(x,.140,.076,.009,.012),0xa47d51]);
        }
        K.col(a,ZF-.12,b,ZF+.08);
      }
      stationMerge(front,'Chapas com almofadas do costado azul',body,rollingPaint);
      stationMerge(front,'Frisos de latão e rebites do costado',trip,rollingBrass);
      const [a,b]=segs.reduce((winner,s)=>s[1]-s[0]>winner[1]-winner[0]?s:winner,segs[0]);
      const plaque=stationPart('Placas douradas do vagão '+serial,(a+b)*.5,.476,.055,0,front);
      K.sign(label,Math.min(4,b-a-.11),.264,0,.028,.01,{parent:plaque,color:'#e2ba76',size:62,w:1024,h:85});
      K.sign('EXPRESSO ORIENTE  ·  '+serial,2.17,.118,0,-.190,.013,
        {parent:plaque,color:'#d9b77f',size:45,w:1024,h:85});
      for(const [a,b] of doors){
        const door=stationPart('Porta aberta com janela transparente',a+.012,0,-.027,1.35,front);
        const frame=[],metal=[];
        for(const [w,h,x,y] of [[.629,1.119,.312,.59],[.629,.261,.312,1.956],
          [.066,.684,.031,1.488],[.067,.684,.6,1.488]]){
          frame.push([stationPanel(w,h,.062,.018).translate(x,y,0),0x344969]);
        }
        for(const y of [1.168,1.812]){
          metal.push([stationPanel(.542,.038,.082,.013).translate(.312,y,.009),0xa78454]);
        }
        for(const x of [.062,.564]){
          metal.push([stationPanel(.037,.632,.063,.012).translate(x,1.491,.013),0xb68e59]);
        }
        metal.push([stationRod([.567,.96,.063],[.468,.96,.063],.018,9),0xd4ab73]);
        for(const y of [.442,1.622]){
          metal.push([new T.CylinderGeometry(.022,.022,.144,9).translate(.025,y,.019),0xb88f64]);
        }
        stationMerge(door,'Folha esmaltada da porta com abertura real',frame,rollingPaint);
        stationMerge(door,'Batentes, dobradiças e maçaneta da porta',metal,rollingBrass);
        stationAdd(door,'Vidro da janela no caixilho da porta',new T.PlaneGeometry(.492,.628),
          carWindowGlass,.312,1.491,.018);
        const steps=[
          [stationPanel(b-a,.063,.336,.026).translate((a+b)*.5,.019,.096),0x9d805d],
          [stationPanel(b-a-.174,.060,.210,.017).translate((a+b)*.5,-.245,.078),0x635b5a],
        ];
        for(let i=0;i<11;i++){
          const x=a+.066+i*(b-a-.132)/10;
          steps.push([new T.BoxGeometry(.019,.010,.264).translate(x,.055,.109),0xc2a375]);
        }
        for(const x of [a+.052,b-.052]){
          steps.push([stationRod([x,.737,.072],[x,1.631,.072],.018,10),0xc5a071]);
          for(const y of [.758,1.612]){
            steps.push([stationRod([x,y,.012],[x,y,.078],.020,8),0xb78a5b]);
          }
        }
        stationMerge(front,'Estribo antiderrapante e pega de latão',steps,rollingBrass);
      }
    };
    const carEnd=(parent,x,solid)=>{
      const end=stationPart('Cabeceira e batentes da passagem',x,0,0,0,parent),pieces=[];
      const add=(h,y,d,z)=>pieces.push([stationPanel(.111,h,d,.023).translate(0,y,z),0x283e60]);
      add(CAR_H,CAR_H*.5,1.55,-11.32);
      if(solid)add(CAR_H,CAR_H*.5,1.10,-10.0);
      else add(.85,CAR_H-.42,1.1,-10.0);
      for(const z of [-12.04,-10.55])pieces.push(
        [stationPanel(.137,CAR_H,.079,.017).translate(0,CAR_H*.5,z),0xa9845e]);
      stationMerge(end,'Cantoneiras de cabeceira',pieces,rollingPaint);
      K.col(x-.08,-12,x+.08,solid?-9.4:-10.55);
    };
    const carUnderframe=(parent,x0,x1)=>{
      const length=x1-x0,mid=(x0+x1)*.5;
      const frame=stationPart('Chassi sob o piso dos passageiros',mid,0,-10.8,0,parent);
      const rails=[
        [stationPanel(length,.173,1.93,.046).translate(0,-.14,0),0x3a353e],
        [stationPanel(length-.245,.111,2.49,.034).translate(0,-.091,0),0x414047],
        [railBar(.098,.727,12).translate(0,-.373,.35),0x6d5763],
        [stationPanel(.79,.303,.431,.039).translate(.649,-.311,-.42),0x625254],
      ];
      for(const side of [-1,1]){
        railBogie(frame,'Bogie de quatro rodas sob o vagão',side*(length*.5-1.57),railTop+.365,0,1.32,.365);
        for(const z of [-.961,.961]){
          rails.push([stationPanel(.293,.212,.098,.029).translate(side*(length*.5-.41),-.194,z),0x766368]);
        }
      }
      stationMerge(frame,'Longarinas, caixa de bateria e reservatório de freio',rails,rollingSteel);
    };

    // Salão Pullman com piano, poltronas de veludo e bar de madeira.
    {
      const x0=-14.3,x1=-6.55;
      const salon=stationPart('Vagão-salão em corte');
      carRug(salon,x0,x1,['#25344d','#b4855a','#394153']);
      carWall(salon,x0,x1,[-12.9,-10.9,-9,-7.4],['#52372b','#7d4d35',0x86384b]);
      halfRoof(salon,x0,x1);carEnd(salon,x0,true);carEnd(salon,x1,false);
      frontPanel(salon,x0,x1,[[-9.3,-8.05]],'VAGÃO-SALÃO','4148');
      carUnderframe(salon,x0,x1);
      K.col(-14.5,-12,x0+.05,-9.3);

      const piano=stationPart('Piano de cauda do vagão-salão',-12.76,0,-11.30,PI,salon);
      const lacquer=K.mat(0x31333f,{roughness:.28,metalness:.27,emissive:0x302230,emissiveIntensity:.41});
      const velvet=K.mat(0x374960,{roughness:.89,emissive:0x34314d,emissiveIntensity:.47});
      const ivory=K.mat(0xe7dbbe,{roughness:.38,emissive:0x7b6053,emissiveIntensity:.38});
      const ebony=K.mat(0x34303e,{roughness:.34,emissive:0x352b38,emissiveIntensity:.36});
      const contour=(shape,scale=1,dx=0)=>{
        const point=(x,z)=>[dx+x*scale,z*scale];
        shape.moveTo(...point(-.905,-.708));shape.lineTo(...point(-.905,.588));
        shape.quadraticCurveTo(...point(-.923,.72),...point(-.807,.732));
        shape.lineTo(...point(.10,.719));
        shape.bezierCurveTo(...point(.43,.699),...point(.55,.351),...point(.728,.17));
        shape.bezierCurveTo(...point(.866,.034),...point(1.103,-.124),...point(1.105,-.338));
        shape.bezierCurveTo(...point(1.108,-.576),...point(.974,-.707),...point(.668,-.713));
        shape.closePath();
        return shape;
      };
      const outline=contour(new T.Shape());
      outline.holes.push(contour(new T.Path(),.88,.012));
      const cast=(shape,depth)=>new T.ExtrudeGeometry(shape,{
        depth,bevelEnabled:true,bevelSize:.010,bevelThickness:.007,bevelSegments:1,curveSegments:9,
      }).rotateX(-PI/2);
      stationAdd(piano,'Aro de madeira do piano com interior aberto',cast(outline,.263),lacquer,0,.692,0);
      stationAdd(piano,'Tábua harmônica de madeira',new T.ShapeGeometry(
        contour(new T.Shape(),.932,.013),9).rotateX(-PI/2),teak,0,.719,0);
      const strings=[];
      for(let i=0;i<36;i++){
        const z=(i-17.5)*.034,y=.780+(i%3)*.006;
        const x0=-.785+(i%3)*.013,x1=.84-.31*(z+.13)**2/.48;
        strings.push([stationRod([x0,y,z],[x1,y-.035,z*.55+.047],i<11?.0028:.0019,5),
          i<11?0xb38655:0xdabb7c],
          [new T.CylinderGeometry(.008,.010,.026,5).translate(x0,y+.004,z),0xa89168]);
      }
      const spine=new T.CatmullRomCurve3([[.62,.738,-.506],[.70,.738,-.281],[.81,.73,.211],
        [.747,.732,.494]].map(point=>new T.Vector3(...point)));
      strings.push([new T.TubeGeometry(spine,13,.028,7,false),0x956f51],
        [stationPanel(.022,.038,1.204,.006).translate(-.756,.771,0),0xaa6b57]);
      stationMerge(piano,'Cordas, cavalete e cravelhas do piano',strings,rollingBrass);
      const lip=stationPart('Tampa apoiada do piano do salão',0,.971,.712,0,piano);
      lip.rotation.x=.44;lip.updateMatrix();
      stationAdd(lip,'Tampa de cauda em madeira laqueada',cast(contour(new T.Shape()),.027),
        lacquer,0,0,-.712);
      const support=new T.Vector3(.324,-.009,-.94).applyMatrix4(lip.matrix).toArray();
      stationAdd(piano,'Haste de apoio conectada à tampa',
        stationRod([.339,.826,-.214],support,.012,10),gareGold);
      const keyboard=stationPart('Teclado de 88 teclas no vagão',-.994,.798,0,0,piano);
      stationAdd(keyboard,'Estrutura laqueada do teclado',stationPanel(.297,.101,1.518,.031),
        lacquer,0,-.048,0);
      const white=[],dark=[],pitch=.0258;
      for(let i=0,diatonic=0;i<88;i++){
        const note=(i+9)%12;
        if([1,3,6,8,10].includes(note))dark.push([.057,.042,-.66+(diatonic-.5)*pitch]);
        else white.push([-.013,.012,-.66+diatonic++*pitch]);
      }
      K.inst(stationPanel(.247,.022,pitch-.0009,.002),ivory,white,
        {parent:keyboard,cast:false}).name='52 teclas de marfim do piano';
      K.inst(stationPanel(.122,.023,.014,.003),ebony,dark,
        {parent:keyboard,cast:false}).name='36 teclas de ébano do piano';
      const stand=stationPart('Partitura aberta no suporte de madeira',-.811,1.008,0,-PI/2,piano);
      stationAdd(stand,'Estante de partitura retangular',stationPanel(.468,.204,.038,.019),lacquer,0,.022,0,{rx:-.23});
      const score=K.canvasTex(400,192,(ctx,w,h)=>{
        ctx.fillStyle='#e4c591';ctx.fillRect(0,0,w,h);
        ctx.fillStyle='#705849';ctx.fillRect(w*.5-2,0,4,h);
        ctx.fillStyle='#563f38';ctx.font='700 16px Georgia';
        ctx.fillText('NOCTURNE',17,27);
        for(const x of [17,218])for(let i=0;i<3;i++){
          const y=48+i*41;
          for(let l=0;l<5;l++)ctx.fillRect(x,y+l*4,163,1.2);
          for(let j=0;j<9;j++){
            const xx=x+9+j*15,yy=y+(j*7+i*3)%15;
            ctx.beginPath();ctx.ellipse(xx,yy,3.5,2.3,-.3,0,PI*2);ctx.fill();
            ctx.fillRect(xx+2,yy-10,1.15,10);
          }
        }
      });
      stationAdd(stand,'Folhas da partitura impressa',new T.PlaneGeometry(.437,.178),
        K.texMat(score,{roughness:.88,emissive:0x68483d,emissiveIntensity:.41}),0,.031,.024,{rx:-.23});
      const footing=[];
      for(const [x,z] of [[-.780,-.576],[-.780,.569],[.790,.377]]){
        footing.push([stationLathe([[0,0],[.062,0],[.062,.037],[.048,.063],[.047,.17],
          [.079,.601],[.073,.698],[0,.698]],14).translate(x,0,z),0x493642],
          [new T.CylinderGeometry(.047,.056,.036,12).translate(x,.023,z),0xa6805e]);
      }
      for(const z of [-.078,0,.078]){
        footing.push([stationPanel(.136,.027,.046,.011).rotateZ(.16).translate(-.78,.067,z),0xc4a16a]);
      }
      footing.push([stationPanel(.145,.119,.251,.025).translate(-.667,.10,0),0x423442],
        [stationRod([-.719,.10,-.086],[-.655,.691,-.117],.026,8),0x443347],
        [stationRod([-.719,.10,.086],[-.655,.691,.117],.026,8),0x443347]);
      stationMerge(piano,'Pés torneados, lira e três pedais',footing,rollingBrass);
      const bench=stationPart('Banco de veludo do piano',-11.3,0,-11.3,0,salon);
      stationAdd(bench,'Almofada abaulada do banco',stationPanel(.341,.091,.663,.029),velvet,0,.491,0);
      stationAdd(bench,'Moldura sob a almofada',stationPanel(.341,.053,.643,.027),lacquer,0,.427,0);
      for(const x of [-.127,.127])for(const z of [-.272,.272]){
        stationAdd(bench,'Perna chanfrada do banco',gareLine([x*1.1,.017,z*1.07],[x,.432,z],.04,.044),lacquer);
      }
      K.col(-13.8,-12,-11.72,-10.55);
      K.slot(-11.3,-11.3,-12.5,-11.3,'piano');

      const cand=stationPart('Candelabro de prata sobre o piano',-12.54,1.02,-11.93,0,salon);
      const wrought=[[
        stationLathe([[0,0],[.078,0],[.074,.021],[.049,.035],[.028,.071],[.019,.169],
          [.025,.228],[.018,.266],[0,.271]],15),0xa5a3ad]];
      for(const x of [-.131,0,.131]){
        if(x){
          const bend=new T.CatmullRomCurve3([[0,.128,0],[x*.65,.139,0],[x,.193,0],[x,.255,0]]
            .map(p=>new T.Vector3(...p)));
          wrought.push([new T.TubeGeometry(bend,10,.013,7),0xaaa0a4]);
        }
        wrought.push([stationLathe([[0,0],[.038,0],[.042,.012],[.038,.026],[.018,.032],[.014,.023]],
          14).translate(x,.254,0),0xb6b3b1]);
        stationAdd(cand,'Vela de cera com ponta irregular',stationLathe([[0,0],[.019,0],[.021,.08],
          [.018,.109],[.012,.119],[0,.107]],12),M.candle,x,.271,0);
        K.flame(x,.404,0,.014,0xffbc72,cand);
      }
      stationMerge(cand,'Haste, braços curvos e três aparadores',wrought,gareIron);

      const club=(x,z,yaw)=>{
        const seat=stationPart('Poltrona de clube com braços curvos',x,0,z,yaw,salon);
        stationAdd(seat,'Assento de veludo em almofada separada',K.rbox(.625,.157,.607,.058),
          velvet,0,.362,.058);
        stationAdd(seat,'Encosto inclinado de veludo',K.rbox(.668,.487,.172,.065),velvet,0,.605,-.272,{rx:-.174});
        const frame=[[stationPanel(.715,.137,.701,.035).translate(0,.20,0),0x533944]];
        for(const s of [-1,1]){
          stationAdd(seat,'Braço estofado com extremidade redonda',K.rbox(.159,.278,.639,.055),
            velvet,s*.330,.457,.027,{rx:.047});
          frame.push([stationLathe([[0,0],[.033,0],[.036,.028],[.024,.059],[.036,.15],[0,.157]],11)
            .translate(s*.281,0,.243),0x614551]);
          frame.push([stationLathe([[0,0],[.033,0],[.036,.028],[.024,.059],[.036,.15],[0,.157]],11)
            .translate(s*.281,0,-.257),0x614551]);
        }
        stationMerge(seat,'Base de madeira e pés torneados da poltrona',frame,carWood);
      };
      club(-10.15,-11.5,.15);club(-8.75,-11.5,-.15);
      K.slot(-10.15,-11.45,-10.15,-9.8,'sit');K.slot(-8.75,-11.45,-8.75,-9.8,'sit');
      const endTable=stationPart('Mesinha redonda do salão',-9.45,0,-11.75,0,salon);
      stationAdd(endTable,'Tampo de nogueira com filete',stationLathe([[0,0],[.254,0],[.264,.011],
        [.264,.028],[.246,.041],[0,.041]],22),teak,0,.554,0);
      stationAdd(endTable,'Pé central com pé tripartido',stationLathe([[0,0],[.149,0],[.152,.037],
        [.103,.097],[.054,.137],[.036,.413],[.057,.528],[.126,.562],[0,.562]],18),gareGold);
      stationAdd(endTable,'Haste do abajur do salão',stationLathe([[0,0],[.057,0],[.054,.03],
        [.027,.045],[.019,.102],[.013,.275],[.039,.284],[0,.29]],15),gareGold,0,.595,-.060);
      stationAdd(endTable,'Cúpula plissada do abajur do salão',
        stationLathe([[.121,0],[.115,.013],[.066,.142],[.057,.149],[.052,.135],[.112,.007]],24),
        K.mat(0xffc68d,{roughness:.78,emissive:0xde8d5a,emissiveIntensity:.85,side:T.DoubleSide}),
        0,.882,-.06);
      K.halo(0,.942,-.06,.39,0xffb070,.37,endTable);
      stationAdd(endTable,'Cinzeiro anelar de metal',stationLathe([[0,0],[.048,0],[.051,.013],
        [.05,.030],[.039,.032],[.039,.014],[0,.014]],17),steel,.117,.598,.094);

      const gram=stationPart('Gramofone de corneta aberta',-8.15,0,-11.78,.3,salon);
      stationAdd(gram,'Caixa de madeira do gramofone',stationPanel(.492,.656,.442,.045),teakD,0,.336,0);
      stationAdd(gram,'Tampa com friso da caixa do gramofone',stationPanel(.565,.076,.491,.037),teak,0,.670,0);
      const gramTrim=[];
      for(const y of [.098,.286,.467,.598]){
        gramTrim.push([stationPanel(.415,.025,.033,.008).translate(0,y,.232),0xb28e61]);
      }
      gramTrim.push([stationPanel(.369,.353,.041,.025).translate(0,.368,.229),0x8b614e]);
      for(let i=0;i<7;i++)gramTrim.push(
        [new T.BoxGeometry(.022,.234,.031).translate((i-3)*.052,.365,.257),0xba9974]);
      stationMerge(gram,'Moldura, frisos e grelha do gramofone',gramTrim,rollingBrass);
      const platter=stationPart('Disco giratório com rótulo e sulcos',0,.726,0,0,gram);
      stationAdd(platter,'Disco de goma-laca',stationLathe([[0,0],[.165,0],[.168,.005],
        [.165,.01],[.052,.012],[.01,.016],[0,.014]],28),ebony);
      const grooves=[];
      for(let i=0;i<12;i++)grooves.push([new T.TorusGeometry(.063+i*.008,.00125,4,24)
        .rotateX(PI/2).translate(0,.013,0),0x534b57]);
      grooves.push([new T.CylinderGeometry(.051,.051,.004,18).translate(0,.017,0),0xa05250],
        [new T.CylinderGeometry(.007,.009,.029,9).translate(0,.025,0),0xd7b083]);
      stationMerge(platter,'Sulcos concêntricos, etiqueta e pino',grooves,rollingBrass);
      K.tick((dt,t)=>{platter.rotation.y=t*3.5;});
      const toneArm=new T.CatmullRomCurve3([[.168,.715,-.145],[.181,.797,-.139],
        [.127,.822,-.074],[.084,.807,.012],[.060,.758,.037]].map(p=>new T.Vector3(...p)));
      stationAdd(gram,'Braço curvo da agulha',new T.TubeGeometry(toneArm,13,.011,8,false),gareGold);
      stationAdd(gram,'Agulha sobre a trilha do disco',gareLine([.061,.766,.037],[.056,.739,.039],.005),
        steel);
      const armTube=new T.CatmullRomCurve3([[.153,.707,-.143],[.166,.84,-.155],
        [.159,.987,-.074],[.135,1.047,.034]].map(p=>new T.Vector3(...p)));
      stationAdd(gram,'Tubo curvo da corneta',new T.TubeGeometry(armTube,15,.022,9,false),gareGold);
      const horn=stationLathe([[.019,0],[.027,0],[.036,.096],[.077,.204],[.121,.279],
        [.181,.350],[.214,.382],[.209,.401],[.192,.402],[.160,.369],[.104,.300],
        [.068,.233],[.028,.109],[.018,.001]],27).rotateX(.978);
      stationAdd(gram,'Corneta em latão com campânula vazada',horn,
        K.mat(0xd0a36d,{roughness:.38,metalness:.53,emissive:0x8c653e,emissiveIntensity:.55,side:T.DoubleSide}),
        .135,1.034,.027);
      K.col(-8.4,-12,-7.9,-11.55);

      const bar=stationPart('Bar do salão com aparador e espelho',-7.35,0,-11.73,0,salon);
      stationAdd(bar,'Corpo de nogueira do aparador',stationPanel(.97,.864,.472,.035),teakD,0,.481,0);
      stationAdd(bar,'Balcão curvo do aparador',stationPanel(1.035,.055,.561,.039),
        lacquer,0,1.008,.009);
      stationAdd(bar,'Moldura do espelho do bar',stationPanel(.963,.879,.087,.055),gareGold,0,1.532,-.261);
      stationAdd(bar,'Vidro do espelho e reflexo escuro',stationPanel(.863,.771,.020,.041),
        K.mat(0x8f888d,{roughness:.17,metalness:.78,emissive:0x595865,emissiveIntensity:.38}),
        0,1.534,-.208);
      const drawer=[];
      for(const x of [-.236,.236]){
        drawer.push([stationPanel(.435,.477,.026,.029).translate(x,.480,.249),0x845943],
          [stationPanel(.406,.156,.033,.027).translate(x,.806,.251),0x825643],
          [stationRod([x-.052,.805,.28],[x+.052,.805,.28],.013,8),0xc69b68],
          [new T.SphereGeometry(.018,8,6).translate(x*.27,.568,.276),0xc9a074]);
      }
      stationMerge(bar,'Gavetas e puxadores do bar',drawer,carWood);
      K.bottles(-.361,1.035,-.139,7,.108,{parent:bar});
      const tumbler=stationLathe([[0,0],[.029,0],[.031,.011],[.032,.076],[.029,.079],
        [.026,.074],[.025,.012],[0,.010]],18);
      K.inst(tumbler,carWindowGlass,Array.from({length:5},(_,i)=>[(i-2)*.132,1.036,.13]),
        {parent:bar,cast:false}).name='Cinco copos vazados do bar';
      K.col(-7.85,-12,-6.85,-11.45);
      K.slot(-7.35,-10.85,-7.35,-11.8,'bar');K.slot(-8.1,-10.95,-7.4,-11.7,'bar');

      const fern=stationPart('Palmeira baixa em vaso azul do salão',-13.85,0,-10,R()*6,salon);
      stationAdd(fern,'Vaso azul oval com borda curvada',stationLathe([[0,0],[.150,0],[.159,.032],
        [.189,.276],[.218,.322],[.221,.350],[.199,.358],[.184,.329],[.172,.308]],18),navy);
      stationAdd(fern,'Terra abaixo da borda do vaso',stationLathe([[0,.302],[.179,.302],[.182,.305]],16),teakD);
      stationAdd(fern,'Estipe da palmeira',stationLathe([[0,.298],[.041,.308],[.026,.624],
        [.014,.964],[0,.975]],10),teak);
      const fronds=[];
      for(let i=0;i<7;i++){
        const yaw=i*2.39996;
        const curve=new T.CatmullRomCurve3([[0,.95,0],[.19,1.097,0],[.385,1.135,0],
          [.624,1.018,0]].map(p=>new T.Vector3(...p)));
        fronds.push([new T.TubeGeometry(curve,9,.006,5,false).rotateY(yaw),0x708954]);
        for(let j=1;j<=8;j++)for(const s of [-1,1]){
          const a=curve.getPoint(j/9),length=.157*Math.sin(j/9*PI);
          const t=new T.Vector3(a.x+.13,a.y-.072,a.z+s*length);
          const blade=new T.BufferGeometry();
          blade.setAttribute('position',new T.Float32BufferAttribute([
            a.x,a.y,a.z, a.x+.052,a.y+.024,a.z+s*length*.5,
            t.x,t.y,t.z, a.x+.012,a.y+.010,a.z+s*length*.66,
          ],3));
          blade.setIndex([0,1,3,1,2,3]);blade.computeVertexNormals();
          fronds.push([blade.rotateY(yaw),j%2?0x648a51:0x768d57]);
        }
      }
      stationMerge(fern,'Frondes com folíolos abertos no salão',fronds,
        K.vcol({roughness:.82,side:T.DoubleSide,emissive:0x3d5040,emissiveIntensity:.51}));
      K.colR(-13.85,-10,.3*.75);
      K.slot(-10.5,-10.1,-9.6,-10.1,'talk');K.slot(-9.6,-10.15,-10.5,-10.1,'talk');
      K.plight(-10.2,2.5,-10.7,0xffc080,1.5,7);
      K.pool(-10.2,-10.9,2.6,0xffb060,.25,.03);
    }

    // Restaurante Pullman com quatro mesas servidas e uma copa ao fundo.
    {
      const x0=-6.2,x1=3,tz=-11.48;
      const diner=stationPart('Vagão-restaurante em corte');
      const tables=[-4.8,-2.8,-.8,1.2];
      carRug(diner,x0,x1,['#4e2835','#c19a6e','#6b393f']);
      carWall(diner,x0,x1,tables,['#54372d','#8a5840',0x953d49]);
      halfRoof(diner,x0,x1);carEnd(diner,x0,false);carEnd(diner,x1,true);
      frontPanel(diner,x0,x1,[[-6.05,-4.8],[1.50,2.75]],'VAGÃO-RESTAURANTE','2979');
      carUnderframe(diner,x0,x1);
      const gangway=stationPart('Fole aberto entre os dois vagões',-6.375,0,-10.74,0,diner);
      const bellows=new T.Shape();
      bellows.moveTo(-1.18,.086);bellows.lineTo(-1.18,2.45);
      bellows.quadraticCurveTo(-1.16,2.84,-.64,2.91);bellows.lineTo(.647,2.89);
      bellows.lineTo(.788,2.72);bellows.lineTo(.788,2.399);bellows.lineTo(.637,2.399);
      bellows.lineTo(.610,2.67);bellows.lineTo(-.592,2.709);
      bellows.quadraticCurveTo(-.972,2.678,-.976,2.401);bellows.lineTo(-.976,.086);
      bellows.closePath();
      const layers=[];
      for(let i=0;i<7;i++){
        const dark=i%2;
        layers.push([gareExtrude(bellows,dark?.032:.019).rotateY(-PI/2)
          .translate((i-3)*.047,0,0),dark?0x34333e:0x53505a]);
      }
      layers.push([stationPanel(.349,.064,.971,.019).translate(0,.002,.066),0x736464]);
      stationMerge(gangway,'Sete pregas de borracha sobre a passagem livre',layers,carTextile);
      K.col(-6.55,ZF-.12,-6.2,ZF+.08);

      const linen=K.mat(0xe3cdb7,{roughness:.94,side:T.DoubleSide,emissive:0x977068,emissiveIntensity:.41});
      const porcelain=K.mat(0xece0c5,{roughness:.37,emissive:0x92746c,emissiveIntensity:.32});
      const cutlery=K.vcol({roughness:.43,metalness:.54,emissive:0x6c5961,emissiveIntensity:.45});
      const pleated=(length)=>clothFold(length,.241,.020,8,(x,y,z,t,v)=>[
        x*(1.032-v*.047),.503+y-.008*Math.cos(t*8*2*PI)*(1-v),z*(1-v*.68),
      ]);
      const short=pleated(.808),long=pleated(1.047);
      const plate=stationLathe([[0,0],[.045,0],[.060,.007],[.096,.014],[.111,.026],
        [.108,.033],[.098,.032],[.072,.017],[.049,.015],[0,.015]],24);
      const ring=stationLathe([[.093,.03],[.098,.033],[.104,.034],[.106,.031]],22);
      const wineGlass=stationLathe([[0,0],[.038,0],[.040,.005],[.034,.010],[.012,.013],
        [.006,.023],[.006,.074],[.012,.087],[.025,.093],[.035,.119],[.037,.147],
        [.035,.179],[.032,.180],[.031,.173],[.033,.148],[.029,.125],[.022,.111],
        [.008,.102],[0,.100]],18);
      const waterGlass=stationLathe([[0,0],[.028,0],[.030,.006],[.031,.071],[.028,.073],
        [.026,.067],[.024,.009],[0,.008]],16);
      const redWine=K.mat(0x89454e,{roughness:.22,transparent:true,opacity:.78,depthWrite:false,
        emissive:0x511d30,emissiveIntensity:.70});
      const wine=stationLathe([[0,.101],[.009,.102],[.023,.113],[.030,.134],
        [.031,.140],[0,.140]],18);
      const forkParts=[],knifeParts=[];
      const handle=stationPanel(.019,.009,.084,.007);
      forkParts.push([handle.clone().translate(0,.005,-.033),0xc1b3ae],
        [new T.BoxGeometry(.024,.008,.032).translate(0,.005,.028),0x94868b]);
      for(const x of [-.0105,-.0035,.0035,.0105]){
        forkParts.push([stationPanel(.0039,.005,.031,.0015).rotateX(-.11)
          .translate(x,.006,.056),0xc7b8aa]);
      }
      knifeParts.push([handle.clone().translate(0,.007,-.029),0xb3a49d],
        [stationPanel(.022,.006,.080,.003).translate(-.003,.005,.044),0xc7bcb6],
        [stationPanel(.016,.010,.022,.003).translate(0,.008,.009),0x9f8986]);
      const fork=K.juntar(forkParts),knife=K.juntar(knifeParts);
      const napkinShape=new T.Shape();
      napkinShape.moveTo(-.036,0);napkinShape.lineTo(.032,.003);napkinShape.lineTo(.023,.043);
      napkinShape.lineTo(-.011,.061);napkinShape.lineTo(-.030,.035);napkinShape.closePath();
      const napkin=K.juntar([
        [gareExtrude(napkinShape,.062).rotateY(.12),0xeadac3],
        [gareLine([-.011,.060,-.026],[-.011,.060,.027],.005,.007),0xbfa899],
      ]);
      const shadeProfile=(green)=>{
        const profile=green?
          [[.111,-.068],[.108,-.051],[.095,.022],[.075,.075],[.061,.078],[.062,.069],[.09,.015],[.104,-.064]]:
          [[.130,-.069],[.127,-.050],[.099,.020],[.068,.071],[.063,.074],[.060,.066],[.096,.015],[.124,-.068]];
        const geo=stationLathe(profile,36),p=geo.attributes.position,colors=[];
        for(let i=0;i<p.count;i++){
          const x=p.getX(i),z=p.getZ(i),a=Math.atan2(x,z),f=Math.cos(a*(green?9:12));
          const radial=1+.065*f;
          p.setXYZ(i,x*radial,p.getY(i)+(green?.008*(1-f)*(1-p.getY(i)/.079):0),z*radial);
          const tone=.82+.18*f;colors.push(tone,tone,tone);
        }
        geo.setAttribute('color',new T.Float32BufferAttribute(colors,3));geo.computeVertexNormals();
        return geo;
      };
      const pinkFabric=K.mat(0xffb895,{roughness:.86,side:T.DoubleSide,vertexColors:true,
        emissive:0xb0613f,emissiveIntensity:.61});
      const greenFabric=K.mat(0x6dffa9,{roughness:.84,side:T.DoubleSide,vertexColors:true,
        emissive:0x20de69,emissiveIntensity:1.16});
      const pinkShade=shadeProfile(false),greenShade=shadeProfile(true);
      const stem=stationLathe([[0,0],[.092,0],[.093,.014],[.073,.028],[.043,.032],
        [.027,.050],[.017,.068],[.015,.109],[.012,.222],[.031,.263],[.021,.274],[0,.274]],16);
      const lampParts=K.juntar([
        [stem,0xbb915c],
        [new T.TorusGeometry(.062,.007,7,20).rotateX(PI/2).translate(0,.414,0),0xd8ac70],
        [stationLathe([[0,0],[.022,0],[.024,.032],[.015,.051],[0,.057]],11).translate(0,.415,0),0xc49b60],
      ]);
      const rosePetals=K.juntar(Array.from({length:9},(_,i)=>{
        const a=i*2.39996,rad=i<4?.014:.024;
        return [new T.SphereGeometry(1,8,5).scale(.014,.015,.007).rotateX(.54+i*.042)
          .translate(0,-i*.0015,rad).rotateY(a),i%2?0x9f434e:0xa95061];
      }));
      const vase=stationLathe([[0,0],[.029,0],[.033,.015],[.038,.051],[.034,.087],
        [.024,.114],[.029,.140],[.026,.151],[.022,.147],[.021,.119],[.029,.081],
        [.029,.027],[0,.019]],20);
      const wineBottle=(color)=>K.mat(color,{roughness:.30,metalness:.19,emissive:color,emissiveIntensity:.47});
      const bottleBody=stationLathe([[0,0],[.038,0],[.043,.014],[.042,.175],
        [.041,.211],[.032,.234],[.015,.259],[.013,.302],[.018,.309],[.019,.322],[0,.323]],19);
      const bottle=(parent,x,y,z,color)=>{
        stationAdd(parent,'Garrafa com ombro curvo e gargalo',bottleBody,wineBottle(color),x,y,z);
        stationAdd(parent,'Rótulo com inscrição dourada',stationLathe([[.043,.053],[.043,.143]],20),
          K.mat(0xba956e,{roughness:.85,emissive:0x97644d,emissiveIntensity:.34}),x,y,z);
        const sign=K.sign('CIWL',.062,.029,x,y+.093,z+.045,{w:192,h:96,size:56,
          color:'#53353c',bg:'#b18a62',parent});
        sign.name='Inscrição da garrafa da mesa';
        stationAdd(parent,'Gargalo com lacre',stationLathe([[0,.292],[.015,.292],[.019,.310],
          [.019,.328],[0,.329]],12),K.mat(0xa36f58,{roughness:.52,metalness:.19}),x,y,z);
      };
      const menu=K.canvasTex(192,256,(ctx,w,h)=>{
        ctx.fillStyle='#c7a779';ctx.fillRect(0,0,w,h);
        ctx.strokeStyle='#8e6050';ctx.lineWidth=3;ctx.strokeRect(11,14,w-22,h-28);
        ctx.textAlign='center';ctx.fillStyle='#755043';ctx.font='700 22px Georgia';
        ctx.fillText('MENU',w*.5,54);ctx.font='17px Georgia';
        ['Potage','Sole au beurre','Poularde','Poire au vin'].forEach((line,i)=>ctx.fillText(line,w*.5,99+i*36));
      });
      const menuFinish=K.texMat(menu,{roughness:.92,emissive:0x987354,emissiveIntensity:.37});
      const settings={plates:[],gold:[],forks:[],knives:[],napkins:[],wine:[],water:[],fill:[]};
      const chairs=[];
      let changedLamp;
      for(const [i,x] of tables.entries()){
        const seat=stationPart('Mesa posta '+(i+1)+' do vagão-restaurante',x,0,tz,0,diner);
        stationAdd(seat,'Tampo de madeira sob a toalha',stationPanel(.753,.057,.978,.028),teak,0,.711,0);
        stationAdd(seat,'Toalha sobre o tampo',stationPanel(.816,.029,1.058,.030),linen,.0,.744,0);
        const tableFoot=stationLathe([[0,0],[.149,0],[.153,.023],[.109,.035],[.055,.096],[.039,.337],
          [.042,.597],[.076,.663],[.103,.68],[0,.682]],18);
        stationAdd(seat,'Coluna torneada de sustentação da mesa',tableFoot,teakD);
        for(const s of [-1,1]){
          stationAdd(seat,'Frente plissada da toalha de linho',short,linen,0,0,s*.524,{ry:s<0?PI:0});
          stationAdd(seat,'Lateral plissada da toalha de linho',long,linen,s*.404,0,0,{ry:s*PI/2});
        }
        stationAdd(seat,'Aro chanfrado do número de mesa',stationPanel(.350,.236,.024,.028),
          gareGold,0,.648,.554);
        const number = K.sign(String(i+1),.30,.205,0,.649,.570,{
          w:192,h:128,bg:'#342534',color:'#e7c598',size:94,parent:seat,
        });
        number.name = 'mesa-' + (i+1);
        number.userData.tableNumber = i+1;
        K.col(x-.4,-12,x+.4,tz+.53);
        for(const sx of [-1,1])for(const dz of [-.26,.26]){
          const cx=x+sx*.72,cz=tz+dz,yaw=sx<0?PI/2:-PI/2;
          chairs.push([cx,0,cz,yaw]);
          K.slot(cx,cz,x,cz,'sit');
          settings.plates.push([x+sx*.24,.757,cz]);
          settings.gold.push([x+sx*.24,.757,cz]);
          settings.napkins.push([x+sx*.24,.781,cz,R()*3]);
          settings.forks.push([x+sx*.235,.758,cz-.145,sx*PI/2]);
          settings.knives.push([x+sx*.235,.758,cz+.145,sx*PI/2]);
          settings.wine.push([x+sx*.077,.758,cz+.074]);
          settings.fill.push([x+sx*.077,.758,cz+.074]);
          settings.water.push([x+sx*.077,.758,cz+.172]);
        }
        const baseZ=-.38;
        stationAdd(seat,'Pé canelado e ferragens do abajur',lampParts,rollingBrass,0,.758,baseZ);
        const shade=stationAdd(seat,'Expresso · cúpula '+(i+1),pinkShade,pinkFabric,0,1.099,baseZ);
        const halo=K.halo(0,1.08,baseZ+.042,.49,0xffa070,.44,seat);
        if(i===2){
          const replacement=stationAdd(seat,'Cúpula verde de gomos da missão',greenShade,greenFabric,0,1.099,baseZ);
          replacement.visible=false;
          changedLamp={shade,replacement,halo};
        }
        const vaseX=.198,vaseZ=-.296;
        stationAdd(seat,'Vaso oco de cristal',vase,carWindowGlass,vaseX,.758,vaseZ);
        stationAdd(seat,'Haste e sépalas da rosa',stationRod([vaseX,.788,vaseZ],[vaseX-.014,.939,vaseZ+.011],.004,7),
          M.leaf);
        stationAdd(seat,'Rosa com nove pétalas curvadas',rosePetals,
          K.vcol({roughness:.82,emissive:0x794655,emissiveIntensity:.47}),vaseX-.016,.942,vaseZ+.012);
        bottle(seat,-.192,.758,-.25,i%2?0x475844:0x693d4a);
        const card=stationPart('Cardápio dobrado com texto impresso',-.048,.758,.234,0,seat);
        stationAdd(card,'Face de papel do cardápio',new T.PlaneGeometry(.107,.142),
          menuFinish,0,.071,.021,{rx:-.24});
        stationAdd(card,'Aba traseira dobrada',stationPanel(.108,.144,.008,.003),
          linen,0,.071,-.004,{rx:.14});
        if(i%2===0){
          const bucket=stationPart('Balde de champanhe com gelo',x-.62,0,-11.90,0,diner);
          stationAdd(bucket,'Pedestal independente do balde',stationLathe([[0,0],[.124,0],[.122,.023],
            [.052,.044],[.026,.116],[.020,.744],[.092,.789],[0,.797]],17),steel);
          stationAdd(bucket,'Parede e fundo do balde de prata',stationLathe([[0,0],[.087,0],[.098,.03],
            [.116,.167],[.114,.192],[.107,.201],[.099,.196],[.095,.172],[.078,.035],[0,.018]],20),
            steel,0,.786,0);
          const cubes=Array.from({length:6},(_,j)=>{
            const a=j*PI/3;
            return [Math.cos(a)*.065,.912+(j%2)*.015,Math.sin(a)*.065,a];
          });
          K.inst(stationPanel(.039,.037,.043,.008),carWindowGlass,cubes,{parent:bucket,cast:false}).name='Cubos de gelo no balde';
          stationAdd(bucket,'Garrafa verde dentro do gelo',bottleBody,wineBottle(0x3c5541),.004,.858,.001,{rz:.105});
        }
      }

      const chairsFrame=[],chairBack=[];
      for(const x of [-.171,.171])for(const z of [-.166,.166]){
        chairsFrame.push([gareLine([x*1.15,.011,z*1.14],[x,.466,z],.038,.038),0x89604e]);
      }
      chairsFrame.push([stationPanel(.418,.072,.401,.022).translate(0,.407,.006),0x7d5750],
        [stationPanel(.396,.046,.052,.012).translate(0,.187,.153),0x76514b]);
      for(const x of [-.173,.173]){
        chairBack.push([gareLine([x,.413,-.183],[x,.963,-.238],.045),0x996e55]);
      }
      chairBack.push([stationPanel(.406,.074,.061,.016).translate(0,.955,-.228),0xa47759],
        [stationPanel(.342,.047,.062,.014).translate(0,.606,-.204),0x8e6153]);
      K.inst(K.juntar(chairsFrame),carWood,chairs,{parent:diner,cast:false}).name='Pés inclinados e travessa das cadeiras';
      K.inst(K.juntar(chairBack),carWood,chairs,{parent:diner,cast:false}).name='Estrutura vazada dos encostos das cadeiras';
      K.inst(stationPanel(.379,.074,.379,.029).translate(0,.464,.019),velvetR,chairs,
        {parent:diner,cast:false}).name='Dezesseis assentos de veludo do restaurante';
      K.inst(stationPanel(.303,.249,.056,.029).rotateX(-.104).translate(0,.768,-.219),velvetR,chairs,
        {parent:diner,cast:false}).name='Dezesseis almofadas dos encostos';
      const dishes=new T.LOD();
      dishes.name='Detalhe da louça conforme a ampliação';
      diner.add(dishes);
      const detailed=stationPart('Louça detalhada para vista próxima',0,0,0,0,dishes);
      const distant=stationPart('Louça de baixa subdivisão para vista distante',0,0,0,0,dishes);
      dishes.addLevel(detailed,0);dishes.addLevel(distant,1);
      distant.visible=false;
      const install=(parent,parts)=>{
        for(const [geometry,finish,instances,name] of parts){
          K.inst(geometry,finish,instances,{parent,cast:false}).name=name;
        }
      };
      install(detailed,[
        [plate,porcelain,settings.plates,'Dezesseis pratos com fundos côncavos'],
        [ring,gareGold,settings.gold,'Filetes dourados dos pratos'],
        [fork,cutlery,settings.forks,'Dezesseis garfos com quatro dentes'],
        [knife,cutlery,settings.knives,'Dezesseis facas com lâmina e cabo'],
        [napkin,carTextile,settings.napkins,'Guardanapos com dobra e costura'],
        [wineGlass,carWindowGlass,settings.wine,'Taças vazadas de vinho'],
        [waterGlass,carWindowGlass,settings.water,'Copos vazados para água'],
        [wine,redWine,settings.fill,'Vinho com menisco separado'],
      ]);
      const simplePlate=K.juntar([
        [stationLathe([[0,.01],[.066,.011],[.108,.029],[.108,.033],[.075,.018],[0,.018]],12),0xeee0c7],
        [stationLathe([[.098,.031],[.106,.032]],12),0xa78357],
      ]);
      const simpleWineGlass=stationLathe([[0,0],[.038,.005],[.011,.012],[.006,.074],
        [.026,.098],[.035,.145],[.034,.174],[.029,.170],[.025,.111],[0,.100]],10);
      const simpleWaterGlass=stationLathe([[0,0],[.029,.006],[.030,.074],[.025,.072],[.024,.012],[0,.011]],8);
      install(distant,[
        [simplePlate,carWood,settings.plates,'Pratos com filete na vista distante'],
        [new T.BoxGeometry(.016,.009,.140).translate(0,.005,.016),steel,
          [...settings.forks,...settings.knives],'Talheres na vista distante'],
        [gareExtrude(napkinShape,.062).rotateY(.12),linen,settings.napkins,'Guardanapos na vista distante'],
        [simpleWineGlass,carWindowGlass,settings.wine,'Taças na vista distante'],
        [simpleWaterGlass,carWindowGlass,settings.water,'Copos na vista distante'],
        [stationLathe([[.022,.107],[.030,.135],[0,.139]],9),redWine,settings.fill,'Vinho na vista distante'],
      ]);
      const eye=new T.Vector3();
      dishes.update=camera=>{
        eye.set(-1.80,.82,tz).applyMatrix4(dishes.matrixWorld).applyMatrix4(camera.matrixWorldInverse);
        const height=camera.isOrthographicCamera?(camera.top-camera.bottom)/camera.zoom:
          2*Math.max(.05,-eye.z)*Math.tan(camera.fov*PI/360)/camera.zoom;
        detailed.visible=height<11.0;
        distant.visible=!detailed.visible;
      };

      const galley=stationPart('Copa com armários, panelas e bolo sob redoma',2.55,0,-11.50,0,diner);
      const stove=K.mat(0xaca1a3,{roughness:.46,metalness:.58,emissive:0x67606c,emissiveIntensity:.40});
      stationAdd(galley,'Bancada em aço da copa',stationPanel(.842,.051,1.031,.044),stove,0,.940,0);
      stationAdd(galley,'Corpo recuado da bancada',stationPanel(.775,.851,.937,.037),teakD,0,.479,-.011);
      const fittings=[];
      for(const x of [-.198,.196]){
        fittings.push([stationPanel(.352,.494,.036,.018).translate(x,.397,.482),0x7d6f74],
          [stationPanel(.354,.179,.040,.017).translate(x,.772,.482),0x93828b],
          [stationRod([x-.077,.772,.516],[x+.077,.772,.516],.013,9),0xc6b5ac],
          [stationRod([x-.082,.43,.514],[x-.082,.584,.514],.014,8),0xc1ada4]);
      }
      for(const x of [-.289,.29])for(const z of [-.396,.396]){
        fittings.push([stationLathe([[0,0],[.043,0],[.039,.03],[.033,.069],[0,.073]],10)
          .translate(x,0,z),0x74636b]);
      }
      stationMerge(galley,'Gavetas, portas e quatro pés da copa',fittings,gareIron);
      const rack=stationPart('Armário aberto de louças da copa',0,2.11,-.393,0,galley);
      stationAdd(rack,'Costas de madeira do armário de copos',stationPanel(.796,.502,.064,.021),
        teakD,0,0,-.189);
      for(const y of [-.250,.022,.248])stationAdd(rack,'Prateleira da copa',
        stationPanel(.801,.035,.426,.012),teak,0,y,-.033);
      for(const x of [-.392,.392])stationAdd(rack,'Lateral aberta do armário',stationPanel(.046,.517,.426,.015),
        teakD,x,0,-.032);
      const cupGeo=stationLathe([[0,0],[.038,0],[.044,.014],[.049,.078],[.047,.083],
        [.042,.081],[.040,.072],[.035,.020],[0,.018]],15);
      const cups=[];
      for(let i=0;i<6;i++){
        const x=(i%3-1)*.224,y=i<3?-.232:.041;
        cups.push([cupGeo.clone().translate(x,y,.073),0xd1c0ae],
          [new T.TorusGeometry(.026,.005,6,15).translate(x+.055,y+.043,.073),0xd8c3ae]);
      }
      stationMerge(rack,'Seis xícaras vazadas com alças',cups,
        K.vcol({roughness:.45,emissive:0x79635d,emissiveIntensity:.44}));
      const copper=K.mat(0xb27555,{metalness:.63,roughness:.37,emissive:0x905043,emissiveIntensity:.43});
      for(let i=0;i<3;i++){
        const x=i===1?.239:-.174,z=-.324+i*.143,r=.091-i*.012,h=.108-i*.010;
        const pot=stationPart('Panela de cobre com paredes ocas',x,.969,z,0,galley);
        stationAdd(pot,'Fundo e boca da panela em cobre',stationLathe([[0,0],[r*.83,0],
          [r,.018],[r,h],[r*.91,h+.004],[r*.87,h-.009],[r*.81,.023],[0,.019]],19),copper);
        for(const s of [-1,1]){
          stationAdd(pot,'Alça curva da panela em cobre',new T.TorusGeometry(.029,.005,8,14)
            .scale(1,.66,1).rotateX(PI/2),copper,s*(r+.015),h*.73,0);
        }
      }
      const cake=stationPart('Bolo de camadas sob redoma de vidro',.043,.967,.307,0,galley);
      const dessert=[];
      dessert.push([stationLathe([[0,0],[.158,0],[.166,.013],[.156,.028],[0,.028]],24),
        0xb6a8a7]);
      for(let i=0;i<4;i++){
        dessert.push([stationLathe([[0,0],[.128,0],[.131,.017],[.129,.024],[0,.025]],19)
          .translate(0,.029+i*.022,0),i%2?0xbb8867:0x6c4144]);
      }
      for(let i=0;i<8;i++){
        const a=i*PI/4;
        dessert.push([new T.SphereGeometry(.018,8,5).translate(.073*Math.cos(a),.129,.073*Math.sin(a)),0xb75a60]);
      }
      stationMerge(cake,'Bandeja, bolo em camadas e frutinhas',dessert,carWood);
      const hood=stationLathe([[.160,.011],[.165,.019],[.162,.125],[.151,.173],[.119,.208],
        [.065,.229],[0,.234],[0,.229],[.062,.225],[.114,.204],[.146,.169],[.156,.124],[.154,.017]],28);
      stationAdd(cake,'Cloche transparente de parede curva',hood,gareGlass(0xe4d8d4,.25));
      stationAdd(cake,'Pega do topo da redoma',stationLathe([[0,0],[.015,0],[.017,.021],
        [.025,.031],[.021,.044],[0,.044]],16),carWindowGlass,0,.231,0);
      K.col(2.15,-12,2.95,-10.98);
      K.plight(-1.8,2.5,-10.6,0xffc488,1.8,9);
      K.pool(-1.8,-10.9,3.6,0xffb070,.25,.03);
      K.slot(-3.8,-10.2,-2.8,-10.2,'talk');K.slot(.2,-10.2,1.2,-10.2,'talk');

      const {shade,replacement,halo}=changedLamp;
      let version=0;
      K.tell('abajur',(live)=>{
        const check=++version;
        shade.visible=false;replacement.visible=true;
        halo.material.color.setHex(0x40ff7a).multiplyScalar(.90);
        halo.scale.set(1.40,1.40,1);
        if(live)K.anim(1.2,(e)=>{
          if(check===version)replacement.visible=e>=1||Math.sin(e*40)>-.3;
        });
      },()=>{
        ++version;
        shade.visible=true;replacement.visible=false;
        halo.material.color.setHex(0xffa070).multiplyScalar(.44);
        halo.scale.set(.98,.98,1);
      });
    }

    // Tênder de carvão, locomotiva 230-G e seus instrumentos acessíveis do lado da plataforma.
    {
      const tz=-10.80;
      const coalCar=stationPart('Tênder de carvão do Expresso',4.85,0,tz);
      const coalBody=[
        [stationPanel(3.13,.25,2.67,.069).translate(0,.38,0),0x242630],
        [stationPanel(2.96,1.43,2.52,.072).translate(0,1.21,0),0x243756],
      ];
      const rim=[];
      for(const z of [-1,1]){
        coalBody.push([stationPanel(2.95,.29,.065,.025).translate(0,2.13,z*1.299),0x24324b],
          [stationPanel(2.78,1.17,.060,.046).translate(0,1.23,z*1.282),0x253e61],
          [stationPanel(3.14,.093,.18,.026).translate(0,2.29,z*1.29),0x6e6247]);
        for(const x of [-1.37,1.37]){
          coalBody.push([stationPanel(.16,1.39,.08,.034).translate(x,1.29,z*1.33),0x1b2c4a]);
          for(let i=0;i<8;i++)rim.push([flushBolt(x,.68+i*.17,z*1.394,.024),0xa5957b]);
        }
        for(const y of [.63,1.80,2.19])rim.push([stationPanel(2.78,.022,.020,.008).translate(0,y,z*1.327),0xc79754]);
      }
      for(const x of [-1.49,1.49]){
        coalBody.push([stationPanel(.10,1.61,2.59,.046).translate(x,1.415,0),0x243554]);
        rim.push([stationPanel(.085,.06,2.54,.019).translate(x,2.29,0),0xb28d57]);
        railBumper('Travessa de engate do tênder',coalCar,x,.47,Math.sign(x));
      }
      for(const z of [-.91,.91]){
        rim.push([stationRod([1.34,.59,z],[1.34,2.08,z],.023),0xad885d]);
        for(let i=0;i<4;i++)rim.push([stationPanel(.12,.035,.20,.013).translate(1.38,.58+i*.183,z),0x8e7b63]);
      }
      stationMerge(coalCar,'Caixa azul rebitada e borda do reservatório',coalBody,rollingPaint);
      stationMerge(coalCar,'Filetes e escada do tênder',rim,rollingBrass);
      railBogie(coalCar,'Truque do tênder com suspensão',0,railTop+.403,0,1.71,.403);
      const coal=[],coalRandom=K.rng(43504);
      for(let k=0;k<420;k++){
        const x=3.5+R()*2.7,y=2.28+R()*.3+Math.sin((k%37)/37*PI)*.15,z=-11.9+R()*2.2,a=R()*3,s=.04+R()*.045;
        const mound=Math.max(0,1-((x-4.86)/1.37)**2-((z-tz)/1.17)**2);
        coal.push([x-4.85,y-.23+mound*.18,z-tz,a,[s*1.38,s*.83,s*1.12],coalRandom()*PI,coalRandom()*PI]);
      }
      const chunks=K.inst(new T.DodecahedronGeometry(1,0),K.mat(0x665c64,{roughness:.59,metalness:.26,
        emissive:0x302525,emissiveIntensity:.31}),coal,{parent:coalCar,cast:false});
      chunks.name='Carvão irregular no tênder';
      const blackCoal=new T.Color();
      coal.forEach((_,i)=>{const v=.30+coalRandom()*.44;chunks.setColorAt(i,blackCoal.setRGB(v,v*.92,v));});
      chunks.instanceColor.needsUpdate=true;
      const name=K.sign('EXPRESSO ORIENTE',2.44,.31,0,1.33,1.342,
        {parent:coalCar,color:'#e2b65a',size:84,w:1024,h:128});
      name.name='Inscrição do tênder';

      K.col(3.05,-12.0,14.5,ZF+.1);
      const engine=stationPart('Locomotiva 230-G do Expresso',0,0,tz);
      const cabin=stationPart('Cabine aberta do maquinista',7.60,0,0,0,engine);
      const mainBlue=0x263c5d,deepBlue=0x1b2c46,boilerBlack=0x272a35;
      const cabinShell=[
        [stationPanel(2.16,.22,2.63,.051).translate(0,.147,0),0x34313b],
        [stationPanel(2.09,.099,2.37,.033).translate(0,.298,0),0x5c4840],
        [stationPanel(2.14,1.07,.09,.028).translate(0,.888,1.303),mainBlue],
        [stationPanel(2.13,.073,.121,.020).translate(0,1.456,1.306),0xc99c59],
        [stationPanel(2.10,1.18,.10,.030).translate(0,.91,-1.26),deepBlue],
        [stationPanel(2.14,.38,.14,.025).translate(0,2.92,-1.26),mainBlue],
        [stationPanel(2.12,.18,.14,.022).translate(0,3.108,1.26),deepBlue],
        [stationPanel(.10,3.11,2.57,.035).translate(1.026,1.64,0),deepBlue],
        [railRoof(2.26,2.67,.34,.08).translate(0,3.12,0),0x3d3a42],
      ];
      const rails=[];
      for(const z of [-1,1])for(const x of [-.955,.955]){
        cabinShell.push([stationPanel(.17,1.80,.118,.031).translate(x,2.26,z*1.268),mainBlue]);
        rails.push([stationRod([x,.75,z*1.367],[x,1.76,z*1.367],.021),0xa88759]);
        for(const y of [.76,1.764,2.93])rails.push([flushBolt(x,y,z*1.366,.022),0xbd9e69]);
      }
      for(const x of [-.63,.69]){
        cabinShell.push([stationPanel(.14,1.35,.107,.023).translate(x,2.173,-1.26),mainBlue]);
      }
      const cabGlass=new T.MeshStandardMaterial({color:0xc7b9a1,transparent:true,opacity:.27,roughness:.17,
        metalness:.06,side:T.DoubleSide,depthWrite:false,emissive:0x9c5e2c,emissiveIntensity:.24});
      stationAdd(cabin,'Vidraça do lado oposto à plataforma',new T.PlaneGeometry(1.18,1.18),cabGlass,0,2.164,-1.251);
      for(let i=0;i<12;i++)rails.push([stationPanel(.115,.013,2.32,.004).translate(-.93+i*.17,.351,0),i%3?0x67554a:0x7a6452]);
      for(let i=0;i<3;i++)rails.push([stationPanel(.39,.046,.30,.016).translate(-.85,.16+i*.27,1.34),0x8a7a65]);
      stationMerge(cabin,'Piso, janelas, frisos e teto curvo',cabinShell,rollingPaint);
      stationMerge(cabin,'Corrimãos, estribos e tábuas do piso',rails,rollingSteel);
      const boilerControls=stationPart('Fornalha e instrumentos de pressão',.954,0,0,0,cabin);
      const fireFrame=[
        [stationPanel(.072,.59,.079,.023).translate(0,.775,-.345),0xad8450],
        [stationPanel(.072,.59,.079,.023).translate(0,.775,.345),0xad8450],
        [stationPanel(.072,.079,.68,.022).translate(0,1.057,0),0xbe9160],
        [stationPanel(.072,.083,.68,.021).translate(0,.490,0),0x926c43],
        [stationPanel(.04,.23,.69,.023).translate(-.039,.379,0),0x665654],
      ];
      const furnacePlate=stationAdd(boilerControls,'Boca da fornalha e rebites',new T.PlaneGeometry(.62,.49).rotateY(-PI/2),
        K.glow(0xb93c13,.96),-.043,.780,0);
      const embers=[];
      for(let i=0;i<10;i++){
        const z=-.265+(i%5)*.133,y=.58+Math.floor(i/5)*.063;
        embers.push([new T.DodecahedronGeometry(.071,0).rotateX(i*.57).scale(.56,.58,1.05).translate(-.075,y,z),i%2?0xff741e:0xf74f15]);
      }
      stationMerge(boilerControls,'Brasas da fornalha',embers,new T.MeshBasicMaterial({vertexColors:true,toneMapped:false}));
      const dialTexture=K.canvasTex(128,128,(ctx,w,h)=>{
        ctx.fillStyle='#efe4bd';ctx.fillRect(0,0,w,h);
        ctx.translate(64,64);ctx.lineWidth=2;ctx.strokeStyle='#3b3231';
        for(let i=0;i<=12;i++){
          const angle=(.75+i/8)*PI,x=Math.cos(angle),y=Math.sin(angle);
          ctx.beginPath();ctx.moveTo(x*(i%3?47:40),y*(i%3?47:40));ctx.lineTo(x*54,y*54);ctx.stroke();
        }
        ctx.font='700 15px Georgia';ctx.textAlign='center';ctx.fillStyle='#3b3231';ctx.fillText('PRESSION',0,30);
      });
      const dialMat=K.texMat(dialTexture,{roughness:.55,emissive:0xa47143,emissiveIntensity:.28});
      const gauges=[];
      for(let i=0;i<3;i++){
        const y=1.78+(i===1?.22:0),z=-.61+i*.54;
        fireFrame.push([railBar(.147,.105,20).translate(-.025,y,z),0xb9905e],
          [stationRod([-.071,y-.13,z],[-.071,1.32,z],.028),0x976843],
          [railBar(.049,.071,12).translate(-.072,1.315,z),0xbe9160]);
        const dial=stationPart('Manômetro com ponteiro móvel',-.084,y,z,-PI/2,boilerControls);
        stationAdd(dial,'Mostrador graduado do manômetro',new T.CircleGeometry(.122,24),dialMat);
        const needle=stationPart('Ponteiro do manômetro',0,0,.009,0,dial);
        stationAdd(needle,'Agulha do mostrador',stationPanel(.019,.094,.009,.004),
          K.mat(0x77251e,{emissive:0x4b2218,emissiveIntensity:.42}),0,.036,0);
        gauges.push(needle);
      }
      const copperTube=[[-.078,1.23,-.83],[-.078,1.23,.73],[-.078,1.45,.81]];
      for(let i=1;i<copperTube.length;i++)fireFrame.push([stationRod(copperTube[i-1],copperTube[i],.023),0xd09b63]);
      stationMerge(boilerControls,'Moldura, tubulações e registros da fornalha',fireFrame,rollingBrass);
      const fireL=K.plight(8,1,-10.2,0xff7a2a,1.35,5);
      K.tick((_,t)=>{
        fireL.intensity=1.18+Math.sin(t*13)*.25+Math.sin(t*31)*.15;
        furnacePlate.material.color.setRGB(1.02+.11*Math.sin(t*17),.18+.055*Math.sin(t*11),.036);
      });
      const shovel=stationPart('Pá de carvão com lâmina côncava',-.72,.338,1.103,0,cabin);
      stationAdd(shovel,'Cabo de madeira da pá',stationRod([0,.05,0],[.19,.86,-.12],.022,10),teak);
      stationAdd(shovel,'Lâmina abaulada da pá',stationPanel(.23,.055,.31,.051).rotateZ(.16),
        K.mat(0x545460,{roughness:.71,metalness:.33,emissive:0x4c4349,emissiveIntensity:.35}));

      const boiler=[
        [stationPanel(7.17,.29,2.04,.045).translate(11.99,.653,0),0x2b2c36],
        [railBar(.949,6.07,36).translate(11.66,2.001,0),boilerBlack],
        [railBar(.995,.865,32).translate(15.02,2.001,0),0x20232d],
        [stationLathe([[0,0],[.84,0],[.91,.07],[.90,.102],[.73,.164],[.37,.20],[0,.208]],32)
          .rotateZ(-PI/2).translate(15.44,2.001,0),0x393641],
        [stationLathe([[.18,0],[.322,0],[.317,.10],[.264,.39],[.274,.62],[.344,.745],
          [.35,.803],[.25,.803],[.23,.70]],24).translate(14.15,2.849,0),0x28272e],
        [stationLathe([[0,0],[.42,0],[.407,.10],[.366,.32],[.29,.48],[0,.55]],24)
          .translate(11.60,2.85,0),0x9d7343],
        [stationLathe([[0,0],[.31,0],[.292,.16],[.213,.34],[0,.404]],20).translate(10.20,2.85,0),0x3a3844],
        [stationPanel(6.82,.11,.37,.027).translate(11.87,1.007,1.078),0x53515b],
      ];
      const trim=[];
      for(let i=0;i<6;i++){
        const x=8.93+i*1.05;
        trim.push([new T.TorusGeometry(.949,.027,7,36).rotateY(PI/2).translate(x,2.001,0),0xaf864e]);
        trim.push([stationPanel(.12,.072,.085,.013).translate(x,2.236,.928),0xb69668]);
      }
      for(let i=0;i<18;i++){
        const a=2*PI*i/18;
        trim.push([railBar(.021,.038,6).translate(15.534,2+.846*Math.cos(a),.846*Math.sin(a)),0x9b8074]);
      }
      trim.push([railBar(.12,.133,14).translate(15.67,2.006,0),0xbc925c],
        [stationRod([15.74,1.92,-.15],[15.74,2.10,.163],.024),0xcda66e],
        [stationRod([8.80,2.222,.956],[14.80,2.222,.956],.024),0xb99564],
        [stationRod([8.92,1.65,.96],[13.93,1.65,.96],.026),0x8b7267],
        [stationRod([13.93,1.65,.96],[14.29,1.33,1.10],.026),0x8b7267],
        [stationRod([14.29,1.33,1.10],[14.29,1.08,1.10],.026),0x8b7267],
        [new T.TorusGeometry(.329,.025,6,24).rotateX(PI/2).translate(14.15,3.634,0),0xbb9155],
        [stationLathe([[0,0],[.06,0],[.058,.19],[.026,.23],[.061,.25],[.044,.31],[0,.31]],14)
          .translate(9.0,2.915,0),0xd9ad69]);
      for(const z of [-.86,.86]){
        boiler.push([railBar(.235,.66,18).translate(14.57,.284,z),0x33313c]);
        trim.push([railBar(.165,.055,16).translate(14.924,.284,z),0xa19691],
          [stationRod([13.66,.091,z],[14.21,.091,z],.026),0xb0a69d]);
      }
      stationMerge(engine,'Caldeira, caixa de fumaça e plataforma lateral',boiler,rollingPaint);
      stationMerge(engine,'Cintas, rebites, tubulações e fecho da caldeira',trim,rollingBrass);
      railBumper('Travessa dianteira da 230-G',engine,15.605,.652,1);
      railBogie(engine,'Truque dianteiro da 230-G',14.60,railTop+.335,0,.66,.335);
      drivenAxles(engine,'Rodas motrizes e bielas da 230-G',[9.60,11.40,13.20],railTop+.710,.710,12,[13.91,railTop+.720])(.63);
      const number=K.sign('230-G',.75,.26,.26,1.16,1.376,
        {parent:cabin,color:'#f0c584',size:82,bg:'#182b46',w:256,h:96});
      number.name='Plaqueta 230-G da cabine';

      const lampShell=stationLathe([[.04,0],[.13,0],[.148,.042],[.143,.23],[.161,.254],
        [.151,.284],[.112,.284],[.112,.25]],20).rotateZ(-PI/2);
      for(const [y,z] of [[.968,-.61],[.968,.61],[3.042,0]]){
        stationAdd(engine,'Lanterna da 230-G com aro metálico',lampShell,brass,15.53,y,z);
        stationAdd(engine,'Lente refratora da 230-G',new T.SphereGeometry(.116,16,8).scale(.37,1,1),
          K.glow(0xffebad,1.52),15.81,y,z);
        K.halo(15.89,y,z,.55,0xffe0a0,.49,engine);
      }
      const flags=[];
      for(const z of [-.77,.77]){
        stationAdd(engine,'Haste de bandeirola',stationRod([15.48,1.13,z],[15.48,1.90,z],.014),brass);
        const cloth=new T.PlaneGeometry(.37,.245,9,4).translate(-.185,0,0);
        const flagMat=K.mat(0xeee1c9,{roughness:1,side:T.DoubleSide,emissive:0x8d7b6d,emissiveIntensity:.24});
        flags.push(stationAdd(engine,'Bandeirola de inspeção ondulando',cloth,flagMat,15.48,1.72,z));
      }
      K.tick((_,t)=>{
        for(let i=0;i<flags.length;i++){
          const geometry=flags[i].geometry,p=geometry.attributes.position;
          for(let j=0;j<p.count;j++){
            const u=-p.getX(j)/.37;
            p.setZ(j,u*(.043*Math.sin(t*4.4-u*9+i)+.018*Math.sin(t*7.1+p.getY(j)*13)));
          }
          p.needsUpdate=true;
          geometry.computeVertexNormals();
        }
      });

      const valve=stationPart('Válvula de vapor da 230-G',10.2,1.25,ZF+.115);
      const valveBody=[
        [stationLathe([[0,0],[.062,0],[.066,.05],[.043,.08],[.043,.13],[.056,.16],[0,.16]],16)
          .rotateX(PI/2).translate(0,0,-.09),0xbd9862],
        [stationRod([0,-.28,-.09],[0,-.025,-.09],.047),0xa47c50],
        [stationRod([0,-.19,-.075],[.52,-.19,-.075],.036),0xb28857],
        [railAxle(.061,.103,12).translate(.55,-.20,-.057),0x9c7954],
      ];
      for(const x of [.06,.25,.46])valveBody.push([railBar(.047,.035,10).translate(x,-.19,-.075),0xac8361]);
      stationMerge(valve,'Corpo de bronze, gaxeta e saída de vapor',valveBody,rollingBrass);
      const wheel=stationPart('Volante vermelho da válvula',0,0,.075,0,valve);
      const wheelParts=[[new T.TorusGeometry(.161,.023,8,30),0xb03c30],
        [railAxle(.059,.066,16),0x8b322b],[railAxle(.031,.083,10),0xc6a47a]];
      for(let i=0;i<5;i++){
        const a=i*2*PI/5;
        wheelParts.push([stationPanel(.026,.144,.035,.008).translate(0,.086,0).rotateZ(a),0xa13930],
          [railAxle(.028,.041,10).translate(-.157*Math.sin(a),.157*Math.cos(a),.008),0xbc5c4b]);
      }
      wheelParts.push([railAxle(.027,.083,10).rotateX(.17).translate(.125,.094,.040),0xc76f57]);
      stationMerge(wheel,'Aro fundido, cinco raios e manípulo',wheelParts,rollingPaint);
      const badgeFrame=stationPanel(.244,.112,.034,.018);
      stationAdd(valve,'Moldura da placa indicadora',badgeFrame,brass,0,-.299,.062);
      const signs=['ABERTA','FECHADA'].map((word,i)=>new T.MeshBasicMaterial({
        map:K.signTex(word,{w:320,h:128,size:i?58:65,bg:i?'#9d2723':'#e6d4ae',color:i?'#fff3dc':'#3c2922'}),
        toneMapped:false,
      }));
      const badge=stationAdd(valve,'Placa de estado da válvula',new T.PlaneGeometry(.218,.089),signs[0],0,-.299,.110);
      let action=0;
      const valveState=closed=>{
        valve.userData.open=!closed;
        cock1.on=cock2.on=valveJet.on=!closed;
        chimney.col=closed?0x1a1a1c:0xb8bcc4;
        chimney.op=closed?.85:.55;
        chimney.rate=closed?8:5;
        chimney.s1=closed?4.2:3.2;
        badge.material=signs[Number(closed)];
      };
      const gaugeState=(f,t=0)=>{
        gauges.forEach((needle,i)=>needle.rotation.z=-.74+i*.135+f*1.91+Math.sin(t*2.2+i)*.025);
      };
      const setValve=closed=>{
        action++;
        valveState(closed);
        wheel.rotation.z=closed?-PI*3:0;
        gaugeState(Number(closed));
      };
      setValve(false);
      K.tell('vapor',live=>{
        if(!live){setValve(true);return;}
        setValve(false);
        valveState(true);
        const version=action;
        K.anim(1.2,(e,u)=>{
          if(version!==action)return;
          wheel.rotation.z=-e*PI*3;
          gaugeState(e,u*(1-u));
        });
      },()=>setValve(false));
    }

    // Carro-dormitório da via de manobra, com corredor e divisórias por trás das janelas.
    {
      const sleeper=stationPart('Vagão-dormitório azul',5.965,-.98,-14.6);
      const shell=[
        [stationPanel(20.02,.23,2.62,.053).translate(0,.714,0),0x313341],
        [railRoof(20.13,2.63,.43,.074).translate(0,2.99,0),0x49434b],
        [stationPanel(19.87,.135,2.59,.035).translate(0,2.97,0),0x29334b],
      ];
      const details=[],interior=[],fabric=[];
      const windowXs=Array.from({length:10},(_,i)=>-7.72+i*1.716);
      const windowFrame=K.juntar([
        [stationPanel(1.13,.088,.11,.025).translate(0,-.46,0),0xb2844b],
        [stationPanel(1.13,.088,.11,.025).translate(0,.46,0),0xb2844b],
        [stationPanel(.090,.93,.11,.020).translate(-.53,0,0),0xaa7f4e],
        [stationPanel(.090,.93,.11,.020).translate(.53,0,0),0xaa7f4e],
        [stationPanel(.043,.88,.094,.009).translate(.03,0,.01),0xbb9259],
        [stationPanel(1.06,.041,.11,.009).translate(0,.228,.012),0xae8855],
      ]);
      const panes=new T.MeshStandardMaterial({
        color:0xd7c6ab,transparent:true,opacity:.24,depthWrite:false,metalness:.08,roughness:.19,
        side:T.DoubleSide,emissive:0x997642,emissiveIntensity:.22,
      });
      const warm=new T.MeshBasicMaterial({color:0xc88b4a,side:T.FrontSide,toneMapped:false});
      const dim=new T.MeshBasicMaterial({color:0x543e35,side:T.FrontSide,toneMapped:false});
      const trim=[];
      for(const side of [-1,1]){
        const z=side*1.309;
        shell.push([stationPanel(19.81,.84,.104,.028).translate(0,1.097,z),0x203859],
          [stationPanel(19.81,.44,.105,.026).translate(0,2.758,z),0x27364e]);
        let edge=-9.91;
        for(const x of windowXs){
          const left=x-.527,right=x+.527;
          shell.push([stationPanel(left-edge,1.057,.111,.024).translate((edge+left)*.5,1.996,z),0x233f65]);
          edge=right;
        }
        shell.push([stationPanel(9.91-edge,1.057,.111,.024).translate((9.91+edge)*.5,1.996,z),0x233f65]);
        const line=windowXs.map(x=>[x,1.996,z+side*.059,side<0?PI:0]);
        K.inst(windowFrame,rollingBrass,line,{parent:sleeper,cast:false}).name='Caixilhos dourados do dormitório';
        const lit=[],unlit=[];
        for(let i=0;i<windowXs.length;i++){
          const x=windowXs[i], isLit=(i+(side>0?0:1))%4!==2;
          (isLit?lit:unlit).push([x,2.005,side*.22,side<0?PI:0]);
          if(isLit){
            for(const edge of [-1,1])for(let pleat=0;pleat<4;pleat++){
              fabric.push([railAxle(.028,.82,6).rotateX(-PI/2)
                .translate(x+edge*(.32+pleat*.043),2.02,z-side*.086),pleat%2?0x754634:0x805143]);
            }
          }
          trim.push([stationPanel(.84,.216,.036,.015).translate(x,1.132,z+side*.06),0x25466c]);
        }
        K.inst(new T.PlaneGeometry(1.041,.909),panes,line,{parent:sleeper,cast:false}).name='Vidros dos compartimentos do dormitório';
        K.inst(new T.PlaneGeometry(1.06,.95),warm,lit,{parent:sleeper,cast:false}).name='Compartimentos com luz acesa';
        K.inst(new T.PlaneGeometry(1.06,.95),dim,unlit,{parent:sleeper,cast:false}).name='Compartimentos em penumbra';
        for(const y of [.748,1.48,2.49,2.933])trim.push([
          stationPanel(19.89,.026,.029,.009).translate(0,y,z+side*.059),y===.748?0x987d63:0xd1a05d]);
        const label=K.sign('VOITURE-LITS',2.85,.25,.12,1.147,z+side*.092,
          {parent:sleeper,ry:side<0?PI:0,w:768,h:96,color:'#e6be79',bg:'#233f66',size:66});
        label.name='Identificação dourada do carro-dormitório';
        for(const x of [-9.38,9.38]){
          const door=stationPart('Porta lateral do vestíbulo',x,0,z+side*.079,side<0?PI:0,sleeper);
          stationAdd(door,'Folha e moldura da porta',stationPanel(.686,2.23,.10,.032),navy,0,1.905,0);
          stationAdd(door,'Visor estreito da porta',stationPanel(.44,.675,.020,.033),
            K.mat(0x85746e,{roughness:.23,emissive:0x9a542c,emissiveIntensity:.2}),0,2.195,.06);
          stationAdd(door,'Puxador de latão da porta',stationRod([.20,1.49,.070],[.20,1.81,.087],.018),brass);
          for(let i=0;i<3;i++)trim.push([stationPanel(.62,.046,.272,.014)
            .translate(x,.37+.18*i,z+side*.107),0x8d7c68]);
        }
      }
      for(let i=0;i<windowXs.length;i++){
        const x=windowXs[i];
        interior.push([stationPanel(.075,1.78,2.04,.024).translate(x+.668,1.575,0),0x5d3c33],
          [stationPanel(1.45,.14,.61,.037).translate(x,1.37,.54),0xc0a185],
          [stationPanel(.98,.16,.56,.057).translate(x+.15,1.54,.53),0xe0c2a2],
          [stationPanel(.30,.23,.47,.042).translate(x-.509,1.58,.52),0xb8a88c]);
      }
      for(const x of [-9.94,9.94]){
        shell.push([stationPanel(.14,2.41,2.52,.042).translate(x,1.84,0),0x263655]);
        for(let i=0;i<5;i++){
          const out=x+Math.sign(x)*(.06+i*.039);
          details.push([stationPanel(.044,2.15,1.19,.03).translate(out,1.805,0),i%2?0x4e4750:0x373440]);
        }
        railBumper('Travessa com engate do carro-dormitório',sleeper,x,.843,Math.sign(x));
      }
      for(const x of [-8.5,-5.7,-2.9,-.1,2.7,5.5,8.3]){
        details.push([stationPanel(.36,.091,.38,.027).translate(x,3.392,0),0x5e5557],
          [stationPanel(.28,.061,.318,.019).translate(x,3.467,0),0x48454d]);
      }
      for(const x of [-4.68,3.55]){
        details.push([railBar(.19,1.19,16).translate(x,.614,0),0x53505b],
          [stationRod([x-.58,.53,.32],[x+.66,.53,.32],.036),0x6d5c54]);
      }
      for(const x of [-6.93,6.93])railBogie(sleeper,'Truque com dois eixos do carro-dormitório',x,
        railTop+.343-sleeper.position.y,0,1.21,.343);
      stationMerge(sleeper,'Carroceria de aço e teto arqueado',shell,rollingPaint);
      stationMerge(sleeper,'Filetes dourados, degraus e molduras',trim,rollingBrass);
      stationMerge(sleeper,'Foles, ventiladores e reservatórios sob o carro',details,rollingSteel);
      stationMerge(sleeper,'Divisórias de madeira e camas do dormitório',interior,K.vcol({
        roughness:.80,emissive:0x8d5a3c,emissiveIntensity:.44}));
      stationMerge(sleeper,'Cortinas pregueadas dos compartimentos',fabric,K.vcol({
        roughness:.93,emissive:0xa96041,emissiveIntensity:.39}));
    }

    // Relógio de plataforma com dois mostradores e caixa de corda junto à coluna.
    {
      const cx=4.8,cy=4.15,cz=-9.15;
      const clock=stationPart('Relógio suspenso do Expresso',cx+.87,cy,cz);
      const casing=[
        [stationLathe([[.47,-.215],[.599,-.215],[.655,-.183],[.663,-.125],[.631,-.107],
          [.63,.107],[.663,.125],[.655,.183],[.599,.215],[.47,.215]],32).rotateX(PI/2),0x4a514f],
        [new T.TorusGeometry(.636,.022,6,32).translate(0,0,-.031),0x747063],
        [new T.TorusGeometry(.636,.022,6,32).translate(0,0,.031),0x747063],
        [stationLathe([[0,0],[.107,0],[.107,.051],[.076,.074],[.052,.143],[0,.153]],14)
          .translate(0,.637,0),0xb68c57],
        [stationLathe([[0,0],[.077,0],[.117,.049],[.090,.082],[.048,.122],[0,.133]],14)
          .translate(0,-.774,0),0xb68c57],
      ];
      for(const s of [-1,1]){
        const suspension=[[s*.35,3.84,0],[s*.35,1.18,0],[s*.34,.86,0],[s*.25,.61,0]];
        for(let i=1;i<suspension.length;i++)casing.push([stationRod(suspension[i-1],suspension[i],.021,9),0x6c6864]);
        for(const y of [.85,1.17,3.76])casing.push([new T.CylinderGeometry(.042,.042,.089,10)
          .translate(s*.35,y,0),0xb58f63]);
        casing.push([stationPanel(.216,.069,.286,.022).translate(s*.35,3.85,0),0x6d6e65]);
      }
      stationMerge(clock,'Caixa fundida, suspensores e chumbadores',casing,gareIron);
      const dial=K.canvasTex(416,416,(ctx,w)=>{
        const c=w/2;
        const porcelain=ctx.createRadialGradient(c*.92,c*.80,c*.17,c,c,c*1.02);
        porcelain.addColorStop(0,'#fbedd5');porcelain.addColorStop(.70,'#e9d6aa');porcelain.addColorStop(1,'#b99a71');
        ctx.fillStyle=porcelain;ctx.fillRect(0,0,w,w);
        ctx.strokeStyle='#745443';ctx.lineWidth=2.4;
        for(const radius of [164,183]){ctx.beginPath();ctx.arc(c,c,radius,0,2*PI);ctx.stroke();}
        const romanos=['XII','I','II','III','IIII','V','VI','VII','VIII','IX','X','XI'];
        ctx.textAlign='center';ctx.textBaseline='middle';ctx.font='700 32px Georgia';ctx.fillStyle='#33292c';
        for(let i=0;i<12;i++){
          const a=i*PI/6;
          ctx.fillText(romanos[i],c+139*Math.sin(a),c-139*Math.cos(a));
        }
        for(let i=0;i<60;i++){
          const a=i*PI/30;
          ctx.save();ctx.translate(c,c);ctx.rotate(a);ctx.fillRect(i%5?-1:-2.25,-179,i%5?2:4.5,i%5?10:18);ctx.restore();
        }
        ctx.font='700 13px Georgia';ctx.fillText('GARE DO ORIENTE',c,c+95);
        ctx.font='11px Georgia';ctx.fillText('PLATAFORMA 1',c,c+112);
      });
      const enamelFace=new T.MeshBasicMaterial({map:dial,color:0xffedc9,toneMapped:false});
      const rim=[
        [new T.TorusGeometry(.608,.032,8,40),0xa88351],
        [new T.TorusGeometry(.578,.017,6,40).translate(0,0,.014),0xc8a472],
        [new T.TorusGeometry(.640,.016,5,32).translate(0,0,-.016),0x736760],
      ];
      for(let i=0;i<8;i++){
        const a=i*PI/4;
        rim.push([flushBolt(.618*Math.cos(a),.618*Math.sin(a),.025,.018,.023),0xc9ab77]);
      }
      const rimGeo=K.juntar(rim);
      const handShape=(length,width,balance)=>{
        const s=new T.Shape();
        s.moveTo(-width*.67,-balance);s.lineTo(-width,-.026);s.lineTo(-width*.47,length*.56);
        s.lineTo(-width*.86,length*.70);s.lineTo(0,length);s.lineTo(width*.86,length*.70);
        s.lineTo(width*.47,length*.56);s.lineTo(width,-.026);s.lineTo(width*.67,-balance);s.closePath();
        return gareExtrude(s,.018);
      };
      const hhGeo=handShape(.318,.034,.092),mmGeo=handShape(.463,.025,.092);
      const ssGeo=handShape(.521,.010,.114);
      const metal=K.mat(0x363039,{roughness:.55,metalness:.23,emissive:0x382730,emissiveIntensity:.25});
      const seconds=K.mat(0x942e31,{roughness:.51,emissive:0xab4131,emissiveIntensity:.28});
      const frontGlass=gareGlass(0xd9caa3,.16);
      const faces=[];
      for(const side of [1,-1]){
        const view=stationPart(side>0?'Mostrador voltado para a plataforma':'Mostrador voltado para a via',
          0,0,side*.216,side>0?0:PI,clock);
        stationAdd(view,'Moldura circular com oito parafusos',rimGeo,rollingBrass);
        stationAdd(view,'Mostrador romano em esmalte opalino',new T.CircleGeometry(.572,48),enamelFace);
        const hh=stationAdd(view,'Ponteiro curto da hora',hhGeo,metal,0,0,.043);
        const mm=stationAdd(view,'Ponteiro longo dos minutos',mmGeo,metal,0,0,.069);
        const ss=stationAdd(view,'Ponteiro fino dos segundos',ssGeo,seconds,0,0,.087);
        stationAdd(view,'Porca do eixo central do relógio',railAxle(.041,.057,12),gareGold,0,0,.099);
        stationAdd(view,'Vidro protetor do relógio',new T.CircleGeometry(.569,48),frontGlass,0,0,.139);
        faces.push([hh,mm,ss]);
      }
      const lamp=stationPart('Sinal vermelho de hora adulterada',0,.841,.067,0,clock);
      stationAdd(lamp,'Base com aro do sinal de hora',stationLathe([[0,0],[.109,0],[.093,.086],
        [.084,.115],[.067,.123],[0,.123]],18).translate(0,-.066,0),gareGold);
      const lens=stationAdd(lamp,'Lente vermelha sobre o relógio',new T.SphereGeometry(.086,16,10).scale(1,1.11,1),
        K.glow(0x471f22,1),0,.056,.014);
      const lampStates=[new T.Color(0x471f22),new T.Color(0xff3b2c).multiplyScalar(2.14)];
      const halo=K.halo(0,.055,.089,.54,0xff352c,.62,lamp);
      halo.visible=false;

      const winding=stationPart('Caixa de corda da coluna do relógio',cx,1.20,cz+.19);
      const housing=[
        [stationPanel(.322,.417,.22,.049),0x53585d],
        [stationPanel(.276,.356,.061,.029).translate(0,.014,.116),0x686562],
        [railAxle(.066,.082,14).translate(0,.033,.153),0xa9895b],
        [stationPanel(.183,.059,.028,.014).translate(0,-.129,.158),0xba9165],
      ];
      for(const x of [-.105,.105])for(const y of [-.13,.154])housing.push([flushBolt(x,y,.157,.019,.026),0xc4a173]);
      stationMerge(winding,'Caixa aparafusada e casquilho de bronze',housing,rollingSteel);
      K.sign('CORDA',.156,.048,0,-.130,.177,{parent:winding,w:256,h:84,bg:'#4d403c',color:'#eed9b2',size:53})
        .name='Placa de instrução da fechadura';
      const crank=stationPart('Manivela móvel da corda',0,.033,.218,0,winding);
      const coupler=stationRod([0,0,0],[0,.211,.023],.022,10);
      stationAdd(crank,'Braço curvo da manivela',coupler,gareGold);
      stationAdd(crank,'Pino do braço de corda',railAxle(.034,.072,12),gareGold,0,.205,.044);
      const handle=stationLathe([[0,-.064],[.025,-.063],[.027,-.045],[.022,-.019],
        [.021,.035],[.026,.053],[0,.057]],14).rotateX(PI/2);
      stationAdd(crank,'Punho torneado da manivela',handle,teak,0,.205,.095);

      let revision=0,offset=0;
      const time=(seconds)=>{
        const minutes=21*60+32+offset;
        for(const [hh,mm,ss] of faces){
          hh.rotation.z=-minutes*PI/360;
          mm.rotation.z=-minutes*PI/30;
          if(seconds!==undefined)ss.rotation.z=-(seconds%60)*PI/30;
        }
        clock.userData.minutes=minutes;
      };
      const signal=next=>{
        lens.material.color.copy(lampStates[Number(next)]);
        halo.visible=next;
      };
      const settle=changed=>{
        revision++;
        offset=changed?45:0;
        crank.rotation.z=changed?8*PI:0;
        signal(changed);
        time();
      };
      settle(false);
      K.tick((_,t)=>time(t));
      K.tell('relogio',live=>{
        if(!live){settle(true);return;}
        settle(false);signal(true);
        const request=revision;
        K.anim(1.6,(e,u)=>{
          if(request!==revision)return;
          if(u>=1){settle(true);return;}
          offset=45*e;
          crank.rotation.z=8*PI*e;
          time();
        });
      },()=>settle(false));
    }

    // Sinal ferroviário com alavanca, haste de comando e lentes de duas cores.
    {
      const post=stationPart('Sinal ferroviário da locomotiva',14,0,-7.5);
      const foundation=stationPanel(.474,.246,.483,.047);
      stationAdd(post,'Bloco de pedra e base chumbada do sinal',foundation,
        K.mat(0x9b8d80,{roughness:.88,emissive:0x584c45,emissiveIntensity:.40}),0,.123,0);
      const body=[
        [stationLathe([[0,0],[.156,0],[.154,.063],[.131,.11],[.126,.33],[.093,.53],[.079,.681],
          [.073,3.165],[.092,3.218],[.080,3.303],[0,3.331]],18).translate(0,.205,0),0xb0a393],
        [stationPanel(.285,.082,.279,.032).translate(0,.256,0),0x6d625f],
        [stationPanel(.251,.307,.171,.035).translate(0,.43,.159),0x495455],
        [railAxle(.086,.112,16).translate(0,3,.146),0x6d615e],
      ];
      for(const side of [-1,1])for(const z of [-.143,.143]){
        body.push([new T.CylinderGeometry(.027,.032,.043,6).translate(side*.140,.257,z),0x907964]);
      }
      const ladder=[];
      const railBack=-.145;
      for(const side of [-1,1]){
        const x=.187+side*.121;
        ladder.push([gareLine([x,.42,railBack],[x,3.25,railBack],.028,.041),0x72706f]);
      }
      for(let i=0;i<10;i++){
        const y=.523+i*.269;
        ladder.push([gareWallBand(.249,.034,.044).translate(.187,y,railBack),i%3?0x79736e:0x8f826f]);
        if(i%3===1)ladder.push([gareWallBand(.263,.045,.131).translate(.15,y+.034,-.096),0x5d565b]);
      }
      stationMerge(post,'Mastro de ferro fundido, parafusos e eixo fixo',body,gareStone);
      stationMerge(post,'Escada de serviço com dez travessas',ladder,gareIron);
      const arm=stationPart('Eixo móvel do braço semafórico',0,3,.132,0,post);
      const wing=new T.Shape();
      wing.moveTo(-.013,-.091);wing.lineTo(-1.053,-.106);wing.lineTo(-1.19,-.063);
      wing.lineTo(-1.19,.066);wing.lineTo(-1.052,.111);wing.lineTo(-.018,.083);wing.closePath();
      const signalSteel=K.mat(0xa52329,{roughness:.43,metalness:.18,emissive:0x8c2325,emissiveIntensity:.54});
      stationAdd(arm,'Braço vermelho estampado com ponta facetada',gareExtrude(wing,.056),signalSteel);
      const insert=K.mat(0xe5d8c2,{roughness:.53,emissive:0x91766f,emissiveIntensity:.31});
      for(const sign of [-1,1])stationAdd(arm,'Faixa clara na chapa',stationPanel(.142,.176,.014,.014),insert,-.862,0,sign*.036);
      stationMerge(arm,'Nervuras e rebites do braço',[
        [stationPanel(.681,.027,.024,.008).translate(-.470,.066,.036),0xa64f45],
        [stationPanel(.681,.027,.024,.008).translate(-.46,-.065,.038),0x773437],
        ...[-1.084,-.699,-.277,-.138].map(x=>[flushBolt(x,.012,.046,.019,.021),0xb88675]),
      ],rollingSteel);

      const stop=[.167,-.311],clearance=-.8;
      const proceed=[Math.cos(-clearance)*stop[0]-Math.sin(-clearance)*stop[1],
        Math.sin(-clearance)*stop[0]+Math.cos(-clearance)*stop[1]];
      const plate=new T.Shape();
      const outline=[[-.056,-.019],[.083,.050],[.262,.054],[.402,-.011],[.467,-.167],
        [.395,-.255],[.279,-.281],[.248,-.401],[.138,-.427],[.084,-.382],[.060,-.231]];
      plate.moveTo(...outline[0]);
      for(const point of outline.slice(1))plate.lineTo(...point);
      plate.closePath();
      for(const [x,y] of [stop,proceed]){
        const opening=new T.Path();
        opening.absarc(x,y,.069,0,2*PI,true);plate.holes.push(opening);
      }
      const cast=K.mat(0x514e54,{roughness:.58,metalness:.44,emissive:0x4d454d,emissiveIntensity:.32});
      stationAdd(arm,'Viseira articulada com dois furos de lente',gareExtrude(plate,.059),cast);
      const rims=[],lenses=[];
      for(const [index,[x,y]] of [stop,proceed].entries()){
        rims.push([new T.TorusGeometry(.073,.012,6,22).translate(x,y,.040),0xb59a78],
          [new T.TorusGeometry(.073,.010,6,20).translate(x,y,-.040),0x7c7568]);
        const shades=index===0?[new T.Color(0x56232b),new T.Color(0xff3429).multiplyScalar(2.75)]:
          [new T.Color(0x234238),new T.Color(0x45ff83).multiplyScalar(2.6)];
        const lens=stationAdd(arm,index===0?'Lente vermelha de parada':'Lente verde de passagem',
          new T.SphereGeometry(.067,20,12).scale(1,1,.263),new T.MeshBasicMaterial({color:shades[0],toneMapped:false}),x,y,.043);
        lenses.push({lens,shades});
      }
      stationMerge(arm,'Aros de cobre das lentes',rims,rollingBrass);
      stationAdd(arm,'Porca do pivô do braço semafórico',railAxle(.078,.093,14),gareGold,0,0,.058);

      const lantern=stationPart('Lanterna fixa atrás das lentes',stop[0],3+stop[1],.036,0,post);
      stationAdd(lantern,'Corpo da lanterna de ferro',stationLathe([[0,-.123],[.133,-.123],
        [.154,-.071],[.144,-.002],[.127,.075],[.087,.080],[.087,.030]],22).rotateX(PI/2),cast);
      const flash=K.halo(0,0,.198,.53,0xff3429,.76,lantern);
      const reds=new T.Color(0xff3429).multiplyScalar(.85),greens=new T.Color(0x45ff83).multiplyScalar(.85);

      const base=stationPart('Caixa baixa da alavanca do sinal',.190,1.016,.119,0,post);
      stationAdd(base,'Corpo e guia da alavanca',stationPanel(.254,.386,.184,.037),cast);
      stationAdd(base,'Batente de bronze da alavanca',stationPanel(.177,.121,.082,.027),gareGold,0,-.027,.109);
      const lever=stationPart('Alavanca móvel de comando',0,-.035,.169,0,base);
      stationAdd(lever,'Braço da alavanca',stationRod([0,0,0],[-.049,.244,.047],.022,10),steel);
      stationAdd(lever,'Manopla de madeira da alavanca',railAxle(.035,.129,14),teak,-.048,.248,.059,{ry:PI/2});
      const drive=stationPart('Haste móvel ligada ao braço',0,0,0,0,post);
      stationAdd(drive,'Tirante vertical da alavanca',stationRod([-.072,1.27,-.092],[-.065,2.89,-.092],.017,8),steel);
      stationAdd(drive,'Abraçadeira inferior do tirante',railAxle(.034,.074,10),gareGold,-.072,1.29,-.082);
      const link=stationAdd(drive,'Vareta superior em movimento',stationRod([0,0,0],[0,1,0],.014,8),steel);
      const jointFrom=new T.Vector3(-.065,2.89,-.092),jointTo=new T.Vector3(),axis=new T.Vector3();
      const linkMotion=amount=>{
        const angle=clearance*amount;
        arm.rotation.z=angle;
        lever.rotation.z=.83*amount;
        drive.position.y=.078*amount;
        jointTo.set(-.227*Math.cos(angle),3-.227*Math.sin(angle)-drive.position.y,.112);
        axis.subVectors(jointTo,jointFrom);
        link.position.copy(jointFrom);
        link.scale.y=axis.length();
        link.quaternion.setFromUnitVectors(UP,axis.normalize());
      };
      let revision=0,lightAspect;
      const light=go=>{
        if(lightAspect===go)return;
        lightAspect=go;
        for(let i=0;i<lenses.length;i++){
          const {lens,shades}=lenses[i];
          lens.material.color.copy(shades[Number(i===Number(go))]);
        }
        flash.material.color.copy(go?greens:reds);
      };
      const settle=go=>{
        revision++;
        linkMotion(Number(go));light(go);
        post.userData.aspect=go?'verde':'vermelho';
      };
      settle(false);
      K.colR(14,-7.5,.25);
      K.tick((_,t)=>flash.scale.setScalar(1.05+.043*Math.sin(t*2.2)));
      K.tell('sinal',live=>{
        if(!live){settle(true);return;}
        settle(false);
        const request=revision;
        K.anim(1,(e,u)=>{
          if(request!==revision)return;
          if(u>=1){settle(true);return;}
          linkMotion(e);light(e>.55);
        });
      },()=>settle(false));
      K.slot(12.6,-6.4,14.5,-9.0,'selfie');
    }

    // Carrinhos de carga manual, malas reforçadas e um baú com interior forrado.
    const baggageLeather=K.vcol({roughness:.74,metalness:.06,emissive:0x644035,emissiveIntensity:.37});
    const baggageTrim=K.vcol({roughness:.55,metalness:.38,emissive:0x76523c,emissiveIntensity:.41});
    const labelCopy=[
      ['PARIS','GARE DE LYON','#963e39'],['VENEZA','S. LUCIA','#396374'],
      ['ISTAMBUL','SIRKECI','#826134'],['SIMPLON','VETTURA 1','#3d6855'],
      ['ATENAS','BAGAGEM','#a5795a'],['VIENA','EXPRESSO','#6f445a'],
      ['EXPRESSO','Nº 47','#786744'],['EXPRESSO','Nº 83','#9e3331'],
    ];
    // Preserve the seeded draw used for the six destination labels.
    const labelTilt=labelCopy.slice(0,6).map(()=>(R()-.5)*.12);
    const labels=K.canvasTex(768,384,(ctx,w,h)=>{
      const cellW=w/4,cellH=h/2;
      for(let i=0;i<labelCopy.length;i++){
        const [city,service,color]=labelCopy[i];
        const x=(i%4)*cellW,y=Math.floor(i/4)*cellH;
        ctx.save();ctx.translate(x,y);
        ctx.fillStyle=color;ctx.fillRect(0,0,cellW,cellH);
        ctx.strokeStyle='#eed3a0';ctx.lineWidth=4;
        ctx.strokeRect(8,8,cellW-16,cellH-16);
        ctx.lineWidth=1.5;ctx.strokeRect(15,15,cellW-30,cellH-30);
        ctx.translate(cellW/2,cellH/2);ctx.rotate(labelTilt[i]||0);
        ctx.fillStyle='#fff2cf';ctx.textAlign='center';ctx.textBaseline='middle';
        ctx.font='700 26px Georgia';ctx.fillText(city,0,-19);
        ctx.font='700 17px Georgia';ctx.fillText(service,0,28);
        ctx.fillRect(-33,4,66,2);
        ctx.restore();
      }
    });
    const labelMaterial=K.texMat(labels,{roughness:.85,emissiveMap:labels,emissive:0xffffff,emissiveIntensity:.28});
    const labelMesh=(g,name,index,w,h,x,y,z,options={})=>{
      const geometry=new T.PlaneGeometry(w,h),uv=geometry.attributes.uv;
      for(let i=0;i<uv.count;i++){
        const u=.027+.946*uv.getX(i),v=.027+.946*uv.getY(i);
        uv.setXY(i,(index%4+u)/4,(1-Math.floor(index/4)+v)/2);
      }
      return stationAdd(g,name,geometry,labelMaterial,x,y,z,options);
    };
    const treadWheel=K.juntar([
      [stationLathe([[.139,-.036],[.151,-.034],[.164,-.022],[.164,.022],[.151,.037],
        [.137,.037],[.137,-.036]],22).rotateX(PI/2),0x555057],
      [new T.TorusGeometry(.131,.017,6,22),0x776f6e],
      [railAxle(.046,.090,14),0x826b53],
      [railAxle(.026,.114,10),0xc0966a],
      ...Array.from({length:7},(_,i)=>[stationPanel(.019,.112,.04,.006).translate(0,.083,0).rotateZ(i*PI*2/7),0x6f6a68]),
    ]);
    const cart=(name,x,z,ry)=>{
      const g=stationPart(name,x,0,z,ry);
      const frame=[],rim=[];
      for(let i=0;i<6;i++){
        const slat=stationPanel(1.78,.061,.137,.012);
        const pos=slat.attributes.position,uv=slat.attributes.uv;
        for(let j=0;j<uv.count;j++)uv.setXY(j,(pos.getZ(j)+.072)/.144,(pos.getX(j)+.893)/1.786);
        stationAdd(g,'Tábua de madeira com veios',slat,timberMat,0,.369,(i-2.5)*.148);
        for(const tx of [-.784,.784])rim.push([new T.CylinderGeometry(.014,.017,.012,6)
          .translate(tx,.404,(i-2.5)*.148),0xa9937d]);
      }
      for(const zz of [-.444,.444]){
        frame.push([stationPanel(1.84,.105,.072,.026).translate(0,.315,zz),0x44564e],
          [stationRod([.865,.34,zz*.96],[.956,.63,zz*.96],.023,10),0x4f5554],
          [stationRod([.956,.63,zz*.96],[1.012,1.12,zz*.96],.023,10),0x4f5554],
          [stationRod([.621,.37,zz*.96],[.936,.80,zz*.96],.017,8),0x605956]);
        for(const tx of [-.821,-.62,.62,.821])rim.push([flushBolt(tx,.322,zz*1.10,.023,.021),0x9b836b]);
        for(const [px,py,pz] of [[.956,.63,zz*.96],[1.012,1.12,zz*.96]])
          rim.push([new T.SphereGeometry(.027,8,6).translate(px,py,pz),0x8a7463]);
      }
      for(const a of [-.702,.702]){
        frame.push([railAxle(.032,.884,12).translate(a,.168,0),0x5c545b],
          [stationPanel(.219,.115,.81,.026).translate(a,.250,0),0x525654]);
        for(const sign of [-1,1])frame.push([stationPanel(.151,.116,.09,.023).translate(a,.211,sign*.364),0x6b625d]);
      }
      frame.push([stationPanel(.094,.116,.905,.025).translate(-.869,.352,0),0x505851],
        [stationPanel(.096,.094,.935,.019).translate(.889,.341,0),0x515d56],
        [railAxle(.026,.917,12).translate(1.01,1.12,0),0x756d63]);
      stationMerge(g,'Chassi, eixos e escoras em ferro',frame,gareIron);
      stationMerge(g,'Rebites e ferragens do carrinho',rim,baggageTrim);
      const positions=[];
      for(const x of [-.702,.702])for(const z of [-.423,.423])positions.push([x,.168,z,z<0?PI:0]);
      K.inst(treadWheel,rollingSteel,positions,{parent:g,cast:false}).name='Quatro rodas raiadas do carrinho';
      const grip=stationLathe([[0,-.278],[.031,-.274],[.037,-.239],[.034,-.177],
        [.031,-.129],[.032,.132],[.035,.193],[.037,.24],[.032,.273],[0,.279]],14).rotateX(PI/2);
      stationAdd(g,'Punho torneado de madeira do carrinho',grip,teak,1.005,1.121,0);
      return g;
    };

    const leather=(color, ochre=false)=>K.mat(color,{
      roughness:ochre?.47:.73,metalness:ochre?.17:.06,emissive:ochre?0x624412:0x452c28,
      emissiveIntensity:ochre?.49:.31,
    });
    const makeCase=(parent,name,x,y,z,w,h,d,color,o={})=>{
      const geometry=K.rbox(w,h,d,Math.min(w*.09,h*.22,.046));
      const body=stationAdd(parent,name,geometry,leather(color,o.ochre),x,y+h*.5,z,{ry:o.ry||0});
      const trim=[],leatherBits=[];
      const strap=o.ochre?0x82703e:0x5b3c35,edge=o.ochre?0xa8824c:0x816154;
      const lid=h*.16,front=d*.5;
      for(const side of [-1,1]){
        const px=w*.311*side;
        trim.push([stationPanel(w-.044,.018,.023,.006).translate(0,lid,side*(front+.003)),edge],
          [stationPanel(.022,.017,d-.038,.006).translate(side*(w*.5+.003),lid,0),edge]);
        leatherBits.push([stationPanel(.053,.018,d-.038,.007).translate(px,h*.5+.004,0),strap]);
        for(const face of [-1,1]){
          leatherBits.push([stationPanel(.053,h-.046,.016,.007).translate(px,0,face*(front+.005)),strap]);
          for(const y of [-h*.40,h*.40])trim.push([stationPanel(.083,.039,.031,.013)
            .translate(side*w*.426,y,face*front),o.ochre?0xc49f64:0xa6885f]);
        }
        trim.push([stationPanel(.070,.058,.028,.013).translate(px,lid,front+.016),0xbf9d6a],
          [stationPanel(.039,.033,.021,.009).translate(px,lid+.003,front+.033),0x7d6657],
          [flushBolt(px,lid-.005,front+.044,.009,.012),0xdbb981]);
      }
      const gripPos=front*.19;
      for(const sign of [-1,1])trim.push([railAxle(.021,.037,10).rotateX(-PI/2)
        .translate(sign*.077,h*.5+.009,gripPos),0xbb935e]);
      const points=[[-.074,h*.5+.009,gripPos],[-.076,h*.5+.045,gripPos],[-.051,h*.5+.071,gripPos],
        [.051,h*.5+.071,gripPos],[.076,h*.5+.045,gripPos],[.074,h*.5+.009,gripPos]];
      const curve=new T.CatmullRomCurve3(points.map(p=>new T.Vector3(...p)));
      leatherBits.push([new T.TubeGeometry(curve,14,.016,8,false),strap]);
      stationMerge(body,'Costura, cintas e alça de couro',leatherBits,baggageLeather);
      stationMerge(body,'Cantoneiras, fechos e rebites da mala',trim,baggageTrim);
      if(o.label!==undefined){
        labelMesh(body,'Etiqueta de destino recortada',o.label,w*.25,h*.49,-w*.13,-h*.08,front+.023,{rz:-.092});
        if(o.ochre)labelMesh(body,'Segunda etiqueta da mala de latão',3,w*.23,h*.41,w*.15,-h*.13,-front-.024,{ry:PI,rz:.038});
      }
      return body;
    };

    const hatbox=(parent,name,x,y,z,r,h)=>{
      const box=stationPart(name,x,y,z,0,parent);
      const shape=stationLathe([[0,0],[r*.94,0],[r,.026],[r,h-.028],[r*.954,h-.012],
        [r*.961,h],[0,h]],24);
      stationAdd(box,'Corpo cilíndrico de papelão prensado',shape,leather(0xab8d6a));
      stationAdd(box,'Tampa circular de veludo',stationLathe([[r*.91,h-.049],[r*1.033,h-.050],
        [r*1.038,h-.021],[r*.981,h+.009],[0,h+.009]],24),leather(0x683c43));
      const piping=[.027,h-.051].map(v=>[new T.TorusGeometry(r,.011,5,24).rotateX(PI/2)
        .translate(0,v,0),0xc19769]);
      piping.push([stationPanel(.095,.038,.021,.008).translate(.036,h*.50,r+.012),0xb29465]);
      stationMerge(box,'Frisos e fecho da caixa de chapéu',piping,baggageTrim);
      return box;
    };

    {
      const g=cart('Carrinho de malas do vagão-restaurante',-3.4,-7.6,0);
      makeCase(g,'Mala de couro com etiqueta de Paris',-.45,.40,0,.75,.24,.50,0x80513d,{label:0});
      makeCase(g,'Mala cinza com etiqueta de Istambul',.40,.40,.05,.70,.28,.48,0x454653,{label:2});
      makeCase(g,'Mala pequena de couro antigo',-.40,.64,.02,.62,.22,.45,0x99714b,{ry:.10,label:4});
      makeCase(g,'Mala bordô do carrinho',.35,.68,-.02,.55,.20,.42,0x703148,{ry:-.08,label:5});
      hatbox(g,'Caixa redonda de chapéu do carrinho',.35,.88,.048,.192,.247);
      const active=makeCase(g,'Expresso · mala da missão',-.38,.86,0,.58,.20,.40,0xa36138,{ry:.05,label:1});
      const reserve=makeCase(g,'Reserva visual da troca de mala',-.38,.86,0,.62,.22,.406,0xe5ae39,{ochre:true,label:3});
      reserve.visible=false;
      const parts=[active.children.slice(),reserve.children.slice()];
      const shapes=[active.geometry,reserve.geometry],materials=[active.material,reserve.material];
      // The parked mesh retains the other shell, material and textures for disposal on map changes.
      const x=-.38,y=active.position.y,z=0,angle=.05;
      let version=0,current;
      const variant=swapped=>{
        if(current===swapped)return;
        current=swapped;
        const ix=Number(swapped);
        active.geometry=shapes[ix];active.material=materials[ix];
        reserve.geometry=shapes[1-ix];reserve.material=materials[1-ix];
        for(const o of parts[ix])active.add(o);
        for(const o of parts[1-ix])reserve.add(o);
        active.userData.trocada=swapped;
      };
      const settle=swapped=>{
        version++;
        variant(swapped);
        active.position.set(x,y+(swapped?.010:0),z);
        active.rotation.set(0,angle+(swapped?.9:0),0);
        active.visible=true;reserve.visible=false;reserve.position.y=-30;
      };
      settle(false);
      K.col(-4.35,-8.1,-2.45,-7.1);
      K.tell('mala',live=>{
        if(!live){settle(true);return;}
        settle(false);
        const request=version;
        K.anim(1.19,(e,u)=>{
          if(request!==version)return;
          if(u>=1){settle(true);return;}
          const swapped=e>=.52;
          variant(swapped);
          const outgoing=swapped?reserve:active,incoming=swapped?active:reserve;
          const leave=Math.min(1,e/.63),enter=T.MathUtils.clamp((e-.35)/.65,0,1);
          outgoing.visible=e<.63;incoming.visible=e>.35;
          outgoing.position.set(x-.57*leave,y+.371*Math.sin(leave*PI*.69),z+.135*leave);
          outgoing.rotation.set(0,angle-.47*leave,.16*leave);
          incoming.position.set(x+.45*(1-enter),y+.010+.351*(1-enter),z+.205*(1-enter));
          incoming.rotation.set(0,angle+.90-.47*(1-enter),-.14*(1-enter));
          if(!outgoing.visible)outgoing.position.y=-30;
          if(!incoming.visible)incoming.position.y=-30;
        });
      },()=>settle(false));
    }

    const trunk=(parent,name,x,y,z,w,d,h,style)=>{
      const box=stationPart(name,x,y,z,0,parent),rim=h*.82;
      const shell=leather(style.color);
      const lining=K.mat(style.lining,{roughness:.93,emissive:0x624338,emissiveIntensity:.39});
      const endX=w*.5-.036,endZ=d*.5-.031;
      const outer=stationPanel(w,.086,d,.030);
      stationAdd(box,'Fundo rígido do baú',outer,shell,0,.043,0);
      for(const dir of [-1,1]){
        stationAdd(box,'Parede longitudinal do baú',stationPanel(w,rim,.072,.024),shell,0,rim*.5,dir*endZ);
        stationAdd(box,'Parede da extremidade do baú',stationPanel(.075,rim,d-.111,.021),shell,dir*endX,rim*.5,0);
        stationAdd(box,'Forro das paredes longas',stationPanel(w-.099,rim-.097,.018,.010),
          lining,0,(rim+.087)*.5,dir*(d*.5-.068));
        stationAdd(box,'Forro das paredes curtas',stationPanel(.019,rim-.097,d-.128,.010),
          lining,dir*(w*.5-.079),(rim+.087)*.5,0);
      }
      stationAdd(box,'Forro do fundo visível pelo vão',stationPanel(w-.131,.022,d-.124,.017),lining,0,.094,0);
      const fittings=[];
      for(const sign of [-1,1]){
        const zz=sign*(d*.5+.008);
        for(const offset of [-.36,.36]){
          const xx=w*offset;
          fittings.push([stationPanel(.044,rim+.023,.018,.009).translate(xx,rim*.5,zz),0xa88a5d]);
          for(let i=0;i<4;i++)fittings.push([flushBolt(xx,.079+i*(rim-.096)/3,zz+sign*.012,.011,.011),0xd1ac72]);
        }
        for(const ly of [.072,rim-.019])fittings.push([stationPanel(w+.026,.022,.025,.008)
          .translate(0,ly,zz),0xb18d62]);
        for(const v of [-.32,.32]){
          fittings.push([stationPanel(.112,.073,.032,.014).translate(w*v,rim-.055,d*.5+.016),0xc19d69]);
        }
        const xh=w*.5*sign;
        fittings.push([stationRod([xh,.28,-.081],[xh+sign*.016,.243,-.081],.018),0xa7875c],
          [stationRod([xh+sign*.016,.243,-.081],[xh+sign*.016,.243,.08],.019),0xb49363],
          [stationRod([xh+sign*.016,.243,.08],[xh,.28,.08],.018),0xa7875c]);
      }
      stationMerge(box,'Cintas reforçadas, fechos e puxadores de latão',fittings,baggageTrim);
      const lid=stationPart('Tampa arqueada com dobradiças',0,rim,-d*.5,0,box);
      stationAdd(lid,'Casca curva de madeira e couro',railRoof(w+.013,d+.013,h*.18,.030),shell,0,.040,d*.5);
      for(const dir of [-1,1]){
        stationAdd(lid,'Travessa frontal e traseira da tampa',stationPanel(w,.059,.046,.014),shell,0,.018,d*(dir<0?.02:.98));
        stationAdd(lid,'Terminal da tampa arqueada',stationPanel(.04,.052,d,.013),shell,dir*w*.48,.034,d*.5);
      }
      stationAdd(lid,'Rebaixo forrado no avesso da tampa',stationPanel(w-.106,.018,d-.084,.015),lining,0,.022,d*.5);
      const hinges=[];
      for(const f of [-.32,.32]){
        const xx=w*f;
        hinges.push([railBar(.023,.20,12).translate(xx,.019,0),0xb99057],
          [stationPanel(.100,.056,.034,.009).translate(xx,.041,.027),0xae915e],
          [stationPanel(.081,.043,.029,.009).translate(xx,.032,d+.016),0xbb975d]);
      }
      stationMerge(lid,'Dobradiças com pino e ferragens da tampa',hinges,baggageTrim);
      for(const [index,ix] of style.labels.entries())labelMesh(box,'Etiqueta de viagem sobre o couro',ix,.162,.136,
        (index-.5*(style.labels.length-1))*.187,rim*.495,d*.5+.031,{rz:(index%2?1:-1)*.115});
      return {box,lid};
    };

    {
      const g=cart('Carrinho do baú da cabine',7.6,-6.9,0);
      const {box,lid}=trunk(g,'Baú da missão da etiqueta',-.20,.40,0,1.048,.626,.684,
        {color:0x6e4936,lining:0x7b3f4b,labels:[0,1,4]});
      const content=stationPart('Conteúdo visível dentro do baú',0,0,0,0,box);
      const fabric=K.mat(0xb8a281,{roughness:.96,emissive:0x6c5241,emissiveIntensity:.42});
      for(let i=0;i<3;i++){
        stationAdd(content,'Dobra de tecido no baú',stationPanel(.525-i*.033,.053,.382,.025),
          i%2?velvetR:fabric,-.153,.145+i*.044,.04,{ry:(i-1)*.045});
      }
      stationAdd(content,'Necessaire de tecido dobrado',stationPanel(.226,.167,.268,.046),
        velvetB,.294,.205,.032,{ry:.063});
      stationAdd(content,'Fita que prende o conteúdo do baú',railAxle(.022,.37,10).rotateY(.08),
        gareGold,-.203,.284,.032);
      const tag=stationPart('Etiqueta pendurada no fecho',.265,.526,.351,0,box);
      stationAdd(tag,'Cordão trançado da etiqueta',stationRod([0,0,0],[.013,-.105,.012],.008,8),teak);
      const card=stationPart('Cartão de bagagem articulado',.013,-.171,.032,0,tag);
      const outline=new T.Shape();
      outline.moveTo(-.105,-.07);outline.lineTo(.105,-.07);outline.lineTo(.105,.040);outline.lineTo(.067,.084);
      outline.lineTo(-.067,.084);outline.lineTo(-.105,.040);outline.closePath();
      const eye=new T.Path();eye.absarc(0,.055,.018,0,2*PI,true);outline.holes.push(eye);
      stationAdd(card,'Fibra recortada com furo do cordão',gareExtrude(outline,.013),leather(0xc3a477));
      stationAdd(card,'Ilhó de latão da etiqueta',new T.TorusGeometry(.020,.005,5,14),gareGold,0,.055,.012);
      const original=labelMesh(card,'Cartão original Nº 47',6,.187,.096,0,-.014,.013);
      const replacement=labelMesh(card,'Cartão substituto Nº 83',7,.187,.096,0,-.014,.014);
      makeCase(g,'Mala azul ao lado do baú',.56,.40,.039,.475,.284,.465,0x425877,{label:3});
      makeCase(g,'Mala menor à direita do baú',.55,.684,.038,.415,.196,.401,0x754641,{ry:.14,label:5});
      K.col(6.65,-7.4,8.55,-6.4);
      let version=0;
      const label=on=>{
        original.visible=!on;replacement.visible=on;
        tag.scale.set(on?1.43:1,on?1.43:1,1);
        box.userData.etiqueta=on?'83':'47';
      };
      const settle=on=>{
        version++;label(on);
        lid.rotation.x=on?-1.90:0;
        tag.rotation.z=0;
      };
      settle(false);
      K.tell('bau',live=>{
        if(!live){settle(true);return;}
        settle(false);
        const request=version;
        K.anim(1.20,(e,u)=>{
          if(version!==request)return;
          if(u>=1){settle(true);return;}
          if(e>.44&&original.visible)label(true);
          lid.rotation.x=-1.90*e;
          tag.rotation.z=Math.sin(e*21)*.49*(1-e);
        });
      },()=>settle(false));
    }

    {
      const stack=stationPart('Pilha de bagagem ao lado do vagão-salão',-12.4,0,-8.4,.20);
      trunk(stack,'Baú de viagem com etiquetas do Simplon',0,.011,0,1.02,.61,.58,
        {color:0x664239,lining:0x664349,labels:[3,2,0]});
      makeCase(stack,'Mala grande azul com cantos de latão',.03,.627,0,.781,.40,.501,0x354d67,{ry:.067,label:1});
      hatbox(stack,'Caixa de chapéu sobre a pilha',.115,1.027,.01,.197,.311);
      K.col(-13.0,-8.85,-11.8,-7.95);
    }

    const stationFinish=K.vcol({roughness:.53,metalness:.20,emissive:0x79604d,emissiveIntensity:.24});
    const stationWood=K.vcol({roughness:.69,metalness:.04,emissive:0x704d34,emissiveIntensity:.24});
    const stationBrass=K.vcol({roughness:.43,metalness:.46,emissive:0x956836,emissiveIntensity:.26});

    // Painel de partidas com palhetas sólidas, eixos horizontais e troca em cascata.
    {
      const bx=9.7,bz=-4.4,tilt=-.20;
      const board=stationPart('Painel de partidas da gare',bx,0,bz,tilt);
      const head=stationPart('Caixa suspensa do painel',0,1.8,0,0,board);
      const plate=stationPanel(3.25,1.73,.223,.038);
      stationAdd(head,'Caixa de aço esmaltado',plate,navyD,0,2.454,0);
      const rails=[],posts=[];
      const block=(w,h,d,x,y,z,c,r=.012)=>[stationPanel(w,h,d,r).translate(x,y,z),c];
      for(const x of [-1.46,1.46]){
        posts.push([stationLathe([[0,0],[.135,0],[.143,.025],[.137,.077],[.109,.088],
          [.104,.132],[.094,.165],[.070,.205],[.063,2.62],[.057,4.72],[.080,4.76],
          [.082,4.86],[0,4.86]],14).translate(x,0,0),0x35413b]);
        posts.push(block(.30,.030,.30,x,.025,0,0x655d50));
        for(const dx of [-.096,.096])for(const dz of [-.096,.096]){
          posts.push([new T.CylinderGeometry(.025,.027,.022,6).translate(x+dx,.052,dz),0xb18e60]);
        }
        posts.push([stationRod([x,3.31,-.030],[x*.85,3.54,.078],.043),0x8d7355]);
        rails.push(block(.064,1.587,.124,x*1.083,2.441,.095,0x946e45));
      }
      for(const y of [1.621,3.282]){
        rails.push(block(3.294,.054,.172,0,y,.052,0xba935a));
        rails.push(block(3.238,.021,.076,0,y+.044,.143,0xd9b376,.006));
      }
      rails.push(block(3.14,.043,.078,0,2.907,.156,0x87704e));
      for(const z of [-.123,.140])for(const y of [1.675,3.226])for(let i=0;i<13;i++){
        rails.push([new T.SphereGeometry(.0175,7,5).scale(1,1,.66).translate(-1.50+i*.25,y,z),
          (i%4?0xbd985f:0xdfb76f)]);
      }
      stationMerge(board,'Dois pilares com chumbadores e mãos-francesas',posts,stationFinish);
      stationMerge(head,'Frisos de latão e rebites da moldura',rails,stationBrass);

      const topLabel=K.sign('PARTIDAS',1.78,.254,-.56,3.093,.136,
        {parent:head,color:'#efd8a4',size:90,w:768,h:128,cast:false});
      topLabel.name='Cabeçalho PARTIDAS';
      const leg=K.sign('HORA   DESTINO        VIA       PLAT.',2.96,.096,0,2.836,.161,
        {parent:head,color:'#dccca4',size:42,w:1024,h:64,cast:false});
      leg.name='Legenda dos horários, destinos e plataformas';
      stationAdd(head,'Moldura da plaqueta de plataforma',stationPanel(.458,.448,.192,.028),gilt,1.21,3.054,.124);
      stationAdd(head,'Esmalte da plaqueta de plataforma',stationPanel(.396,.386,.046,.018),navy,1.21,3.054,.229);
      K.sign('1',.26,.26,1.21,3.055,.255,{parent:head,color:'#f7e1a6',size:88,w:128,h:128,cast:false})
        .name='Número em esmalte da plataforma';

      const cols=28,dx=.107,dy=.231,half=.107,top=2.692;
      const left=i=>(i-(cols-1)*.5)*dx;
      const center=j=>top-j*dy;
      const data=[
        ['21:40','ISTAMBUL','SIMPLON','1'],['21:55','VENEZA','MILÃO','3'],
        ['22:10','PARIS','DIJON','2'],['22:30','BUCARESTE','VIENA','4'],['23:05','ATENAS','BELGRADO','5'],
        ['21:40','BAGDÁ','ALEPO','1'],
      ];
      const rowText=([time,dest,via,line])=>time.padEnd(6)+dest.padEnd(11)+via.padEnd(10)+line;
      const atlas=K.canvasTex(1024,768,(ctx,w,h)=>{
        ctx.fillStyle='#202025';ctx.fillRect(0,0,w,h);
        ctx.font='700 74px "Courier New", monospace';ctx.textAlign='center';ctx.textBaseline='middle';
        for(const [j,line] of data.entries()){
          const y=j*128;
          ctx.fillStyle=j===5?'#922b33':j===0?'#29252a':'#222228';
          ctx.fillRect(0,y,w,128);
          for(const [i,character] of [...rowText(line)].entries()){
            const x=8+i*36;
            ctx.fillStyle=i%3===1?'rgba(0,0,0,.09)':'rgba(255,225,205,.025)';
            ctx.fillRect(x,y,36,128);
            ctx.fillStyle=j===5?'#fff0d7':j===0?'#ffdd80':'#ebdfbf';
            ctx.fillText(character,x+18,y+65,33);
          }
        }
      });
      const ink=new T.MeshBasicMaterial({map:atlas,color:0xffffff,toneMapped:false});
      const back=K.mat(0x282732,{roughness:.76,metalness:.07,emissive:0x30262e,emissiveIntensity:.21});
      const flapBlank=stationPanel(.102,half,.012,.004);
      const staticLocations=[],axes=[];
      for(let row=0;row<5;row++)for(let i=0;i<cols;i++){
        const x=left(i),y=center(row);
        staticLocations.push([x,y+half*.5+.006,.150],[x,y-half*.5-.006,.150]);
        for(const side of [-1,1]){
          const l=x+side*.049;
          axes.push([new T.CylinderGeometry(.008,.008,.012,7).rotateZ(Math.PI/2).translate(l,y,.164),0x9c8263]);
        }
      }
      K.inst(flapBlank,back,staticLocations,{parent:head,cast:false}).name='Duzentas e oitenta meias-palhetas de baquelite';
      stationMerge(head,'Eixos e pinos visíveis entre as palhetas',axes,stationBrass);
      const decalWidth=.095,decalHeight=.097,faceZ=.1575;
      const quadBuffer=(n,backFace=false)=>{
        const geo=new T.BufferGeometry(),positions=new Float32Array(n*12),uv=new Float32Array(n*8),indices=[];
        geo.setAttribute('position',new T.BufferAttribute(positions,3).setUsage(T.DynamicDrawUsage));
        geo.setAttribute('uv',new T.BufferAttribute(uv,2).setUsage(T.DynamicDrawUsage));
        for(let i=0;i<n;i++){
          const a=i*4;
          if(backFace)indices.push(a,a+2,a+1,a,a+3,a+2);
          else indices.push(a,a+1,a+2,a,a+2,a+3);
        }
        geo.setIndex(indices);
        return {geo,positions,uv};
      };
      const atlasRect=(buffer,quad,column,row,bottom,flip=false)=>{
        const x0=(8+column*36+.4)/1024,x1=(8+(column+1)*36-.4)/1024;
        const y0=1-(row*128+(bottom?64:0)+1)/768,y1=y0-62/768;
        buffer.uv.set([x0,flip?y0:y1,x1,flip?y0:y1,x1,flip?y1:y0,x0,flip?y1:y0],quad*8);
      };
      const bodyOfSigns=quadBuffer(5*cols*2);
      for(let row=0;row<5;row++)for(let i=0;i<cols;i++)for(const bottom of [0,1]){
        const q=(row*cols+i)*2+bottom,x=left(i),y=center(row)+(bottom?-1:1)*(half*.5+.006);
        bodyOfSigns.positions.set([x-decalWidth*.5,y-decalHeight*.5,faceZ,x+decalWidth*.5,y-decalHeight*.5,faceZ,
          x+decalWidth*.5,y+decalHeight*.5,faceZ,x-decalWidth*.5,y+decalHeight*.5,faceZ],q*12);
        atlasRect(bodyOfSigns,q,i,row,bottom);
      }
      stationAdd(head,'Cinco linhas de horários impressas em faces separadas',bodyOfSigns.geo,ink);
      const movingBlank=flapBlank.clone().translate(0,half*.5+.005,0);
      const moving=K.inst(movingBlank,back,Array.from({length:cols},()=>[0,0,0]),{parent:head,cast:false});
      moving.name='Palhetas da primeira linha em rotação';
      moving.frustumCulled=false;moving.visible=false;moving.instanceMatrix.setUsage(T.DynamicDrawUsage);
      const frontSide=quadBuffer(cols),rearSide=quadBuffer(cols,true);
      const visibleFront=stationAdd(head,'Faces de saída das palhetas móveis',frontSide.geo,ink);
      const visibleRear=stationAdd(head,'Faces de chegada das palhetas móveis',rearSide.geo,ink);
      for(const o of [visibleFront,visibleRear]){o.frustumCulled=false;o.visible=false;}
      const mover=new T.Object3D();
      const aY=.010,bY=.010+decalHeight;
      const token=(buffer,slot,x,y,z,angle,polarity)=>{
        const ca=Math.cos(angle),sa=Math.sin(angle),pp=polarity*.0074;
        const lower=y+aY*ca-pp*sa,upper=y+bY*ca-pp*sa,leftX=x-decalWidth*.5,rightX=x+decalWidth*.5;
        const zl=z+aY*sa+pp*ca,zu=z+bY*sa+pp*ca;
        buffer.positions.set([leftX,lower,zl,rightX,lower,zl,rightX,upper,zu,leftX,upper,zu],slot*12);
      };
      let version=0;
      const applyState=(changed)=>{
        version++;
        board.userData.destination=changed?data[5][1]:data[0][1];
        for(let i=0;i<cols;i++)for(const bottom of [0,1])atlasRect(bodyOfSigns,i*2+bottom,i,changed?5:0,bottom);
        bodyOfSigns.geo.attributes.uv.needsUpdate=true;
        moving.visible=false;visibleFront.visible=false;visibleRear.visible=false;
        moving.count=0;frontSide.geo.setDrawRange(0,0);rearSide.geo.setDrawRange(0,0);
      };
      const flip=(u)=>{
        let live=0;
        for(let i=0;i<cols;i++){
          const delay=i*.018+(i%4)*.013;
          const f=T.MathUtils.clamp((u-delay)/.43,0,1);
          atlasRect(bodyOfSigns,i*2,i,f>.13?5:0,false);
          atlasRect(bodyOfSigns,i*2+1,i,f>.89?5:0,true);
          if(f<=0||f>=1)continue;
          const angle=PI*(.5-.5*Math.cos(PI*f));
          const x=left(i),y=center(0),z=.164;
          mover.rotation.x=angle;mover.position.set(x,y,z);mover.updateMatrix();
          moving.setMatrixAt(live,mover.matrix);
          token(frontSide,live,x,y,z,angle,1);token(rearSide,live,x,y,z,angle,-1);
          atlasRect(frontSide,live,i,0,false);atlasRect(rearSide,live,i,5,true,true);
          live++;
        }
        moving.count=live;moving.visible=live>0;moving.instanceMatrix.needsUpdate=true;
        for(const [draw,buffer] of [[visibleFront,frontSide],[visibleRear,rearSide]]){
          draw.visible=live>0;buffer.geo.setDrawRange(0,live*6);
          buffer.geo.attributes.position.needsUpdate=true;buffer.geo.attributes.uv.needsUpdate=true;
        }
        bodyOfSigns.geo.attributes.uv.needsUpdate=true;
      };
      applyState(false);
      K.tell('painel',live=>{
        if(!live){applyState(true);return;}
        applyState(false);
        const current=version;
        K.anim(1.32,(_,u)=>{
          if(current!==version)return;
          if(u>=1)applyState(true);
          else flip(u);
        });
      },()=>applyState(false));

      const poster=K.canvasTex(768,384,(ctx,w,h)=>{
        const paint=ctx.createLinearGradient(0,0,0,h);
        paint.addColorStop(0,'#243b58');paint.addColorStop(.63,'#bb5740');paint.addColorStop(1,'#241d30');
        ctx.fillStyle=paint;ctx.fillRect(0,0,w,h);
        ctx.fillStyle='#f2c886';ctx.beginPath();ctx.arc(500,138,69,0,2*PI);ctx.fill();
        ctx.fillStyle='#252337';
        for(const [x,y,z] of [[40,94,57],[102,125,42],[147,89,64],[218,140,38],[265,106,92],[365,137,55],[443,112,49],[544,93,74],[629,142,48]]){
          ctx.fillRect(x,260-y,z,y);
          ctx.beginPath();ctx.arc(x+z*.5,260-y,z*.5,PI,0);ctx.fill();
        }
        ctx.fillRect(0,280,w,104);
        ctx.fillStyle='#edc58a';ctx.strokeStyle='#edc58a';ctx.lineWidth=4;ctx.strokeRect(16,17,736,350);
        ctx.font='700 45px Georgia';ctx.textAlign='center';ctx.fillText('SIMPLON ORIENT EXPRESS',w*.5,334);
        ctx.font='600 24px Georgia';ctx.fillText('PARIS  ·  VENEZA  ·  ISTAMBUL',w*.5,54);
      });
      stationAdd(head,'Cartaz do expresso no verso',new T.PlaneGeometry(3.06,1.52).rotateY(PI),
        K.texMat(poster,{roughness:.78,emissive:0x9d6459,emissiveIntensity:.34}),0,2.452,-.133);
      K.halo(bx,4.3,bz+.6,1.4,0xffe0a0,.15);
      for(const s of [-1.45,1.45])K.colR(bx+s*Math.cos(tilt),bz-s*Math.sin(tilt),.12);
      [[8.8,-2.6],[10.6,-2.6]].forEach(([x,z])=>K.slot(x,z,bx,bz,'view'));
    }

    // Bilheteria de madeira com balcões passantes, vidro alto e escaninhos atrás dos guichês.
    {
      const booth=stationPart('Bilheteria da plataforma 1',13.45,0,-.8);
      const front=stationPart('Fachada com três guichês vazados',-.948,0,0,-PI/2,booth);
      const inside=stationPart('Interior da bilheteria com bilhetes e carimbos',0,0,0,0,booth);
      const wooden=[],metal=[],innerWood=[],oak=0x82583b,darkOak=0x563921,shell=0x644833;
      const p=(w,h,d,x,y,z,color,r=.015)=>[stationPanel(w,h,d,r).translate(x,y,z),color];
      wooden.push(p(3.405,.13,.195,0,.075,.00,darkOak),p(3.405,.932,.170,0,.578,0,oak),
        p(3.405,.098,.177,0,1.00,.015,0xa36e43),p(3.405,.392,.173,0,2.141,0,oak),
        p(3.485,.118,.238,0,2.392,-.003,0x724b31));
      const windowWidth=.668,windowHalf=windowWidth*.5;
      const openings=[-.9,0,.9];
      const lefts=[-1.7025,...openings.map(z=>z+windowHalf)];
      const rights=[...openings.map(z=>z-windowHalf),1.7025];
      for(let i=0;i<lefts.length;i++){
        const l=lefts[i],r=rights[i],w=r-l,x=(r+l)*.5;
        wooden.push(p(w,.90,.169,x,1.49,0,shell));
        wooden.push(p(w*.77,.86,.039,x,1.49,.102,oak));
        wooden.push(p(w*.97,.045,.061,x,1.925,.091,0x9e6d43,.007));
      }
      for(const x of openings){
        wooden.push(p(.804,.053,.352,x,1.060,.106,darkOak));
        wooden.push(p(.82,.036,.371,x,1.096,.114,0xac774d,.011));
        wooden.push(p(.746,.038,.107,x,1.951,.091,0xa5754a));
        wooden.push(p(.743,.048,.132,x,1.639,.082,0xa67247));
        for(const side of [-1,1]){
          wooden.push(p(.042,.928,.109,x+side*(windowHalf+.019),1.492,.100,0xb48051));
          wooden.push(p(.022,.86,.054,x+side*(windowHalf-.012),1.507,.121,0x5e3a22,.006));
        }
        metal.push(p(.651,.025,.043,x,1.303,.106,0xb0844a,.005),
          p(.651,.027,.045,x,1.599,.101,0xb0844a,.005));
        for(let j=0;j<7;j++){
          const wx=x+(j-3)*.092;
          metal.push([new T.CylinderGeometry(.010,.011,.298,7).translate(wx,1.449,.116),0xbd935b]);
          metal.push([new T.SphereGeometry(.013,7,5).translate(wx,1.299,.123),0xe0b374]);
        }
        metal.push([stationLathe([[0,0],[.050,0],[.055,.006],[.050,.010],[.038,.010],[.034,.006],[0,.006]],14)
          .translate(x+.219,1.119,.238),0xc7a56f]);
      }
      for(let i=0;i<8;i++){
        const x=(i-3.5)*.407;
        wooden.push(p(.374,.757,.043,x,.550,.098,0x755035,i%2===0?.020:.016),
          p(.305,.655,.020,x,.55,.123,i%3===0?0x9d6f4b:0x906144));
        metal.push([new T.SphereGeometry(.014,7,5).scale(.70,1.0,.56).translate(x,.770,.144),0xae8652]);
      }
      stationMerge(front,'Carvalho moldurado e balcões dos guichês',wooden,stationWood);
      stationMerge(front,'Grades de latão e pratos de troco',metal,stationBrass);
      const glass=K.mat(0xd8b786,{transparent:true,opacity:.39,depthWrite:false,metalness:.18,
        roughness:.24,emissive:0xdaae79,emissiveIntensity:.30,side:T.DoubleSide});
      for(const [i,x] of openings.entries()){
        const pane=stationAdd(front,'Bandeira de vidro do guichê '+(i+1),
          stationPanel(.623,.254,.016,.006),glass,x,1.798,.056);
        pane.renderOrder=2;
        K.sign(String(i+1),.099,.116,x,2.032,.107,{parent:front,bg:'#2c2e31',color:'#f0d4a6',
          size:74,w:128,h:128,cast:false}).name='Número do guichê '+(i+1);
      }
      const body=[];
      body.push(p(.124,2.32,3.34,.877,1.165,0,0x624633));
      body.push(p(1.786,.057,3.275,-.018,.041,0,0x946440));
      const doors=stationPart('Porta de serviço da cabine',0,0,1.694,0,booth);
      body.push(p(1.69,2.31,.125,.015,1.173,-1.634,0x654831));
      const pocket=[];
      pocket.push(p(1.79,2.31,.117,0,1.169,0,0x60432b));
      pocket.push(p(.794,1.97,.061,.239,1.061,.087,0x7e5333));
      for(const y of [.499,1.425]){
        pocket.push(p(.635,.657,.029,.241,y,.122,0xa3764a));
        pocket.push(p(.523,.549,.031,.241,y,.148,0x956841));
      }
      pocket.push(p(.839,.051,.045,.24,.099,.131,0x623f25),
        p(.839,.053,.046,.24,2.018,.132,0xa17246));
      stationMerge(doors,'Porta almofadada com painéis fundos',pocket,stationWood);
      const knob=stationLathe([[0,0],[.025,0],[.029,.013],[.015,.031],[.019,.047],[.034,.058],[.020,.067],[0,.069]],14)
        .rotateX(PI/2);
      stationAdd(doors,'Puxador torneado da porta',knob,brass,-.050,1.076,.158);

      body.push(p(2.075,.123,3.524,0,2.425,0,0x553921),
        p(2.173,.126,3.609,0,2.523,0,0x7c5235),
        p(1.979,.059,3.372,0,2.61,0,0xa07046));
      body.push(p(1.74,.400,3.18,0,2.817,0,0x263453));
      for(const y of [2.641,2.984])body.push(p(1.826,.038,3.275,0,y,0,0xbd975e));
      stationMerge(booth,'Estrutura, pisos e cornija da bilheteria',body,stationWood);
      K.sign('BILHETES',2.72,.274,-.889,2.815,0,{parent:booth,ry:-PI/2,color:'#e6c18a',
        size:80,w:1024,h:128,cast:false}).name='Faixa principal de bilhetes';
      K.sign('BILHETES',1.42,.267,0,2.815,1.615,{parent:booth,color:'#e6c18a',
        size:78,w:640,h:128,cast:false}).name='Faixa lateral de bilhetes';

      innerWood.push(p(.737,.059,2.976,-.437,1.095,0,0x6e482e));
      innerWood.push(p(.237,.54,2.84,.665,1.459,0,0x805737));
      for(const y of [1.211,1.381,1.55,1.719]){
        innerWood.push(p(.312,.026,2.878,.629,y,0,0xa77a4e,.006));
      }
      for(let i=0;i<19;i++){
        innerWood.push(p(.282,.482,.021,.636,1.464,-1.40+i*.154,0xb88e59,.004));
      }
      stationMerge(inside,'Prateleiras e divisórias dos bilhetes',innerWood,stationWood);
      const cards=[];
      for(let i=0;i<18;i++)for(let j=0;j<3;j++){
        const y=1.232+j*.169,z=-1.323+i*.154;
        cards.push(p(.114,.017,.097,.437,y,z,[0xdfb77a,0xd0c29b,0xbc9a7a,0xdbbd95][(i+j)%4],.004));
        cards.push(p(.075,.008,.089,.417,y+.016,z,0xc8ae87,.003));
      }
      stationMerge(inside,'Bilhetes de cartão nos cinquenta e quatro escaninhos',cards,stationFinish);
      const stamp=stationPart('Carimbo de mesa da bilheteria',-.462,1.126,.241,0,inside);
      const press=[p(.158,.034,.111,0,.02,0,0x604331),
        [stationRod([-.043,.023,-.021],[-.043,.175,-.021],.014),0xaf8858],
        [stationRod([0,.176,.025],[-.05,.19,-.045],.013),0x997d53],
        [stationLathe([[0,.045],[.037,.045],[.038,.081],[.020,.101],[.013,.167],[0,.174]],12)
          .translate(-.007,0,.013),0x8d6844]];
      stationMerge(stamp,'Base, coluna e prensa de datar',press,stationBrass);
      const tt=K.canvasTex(384,256,(ctx,w,h)=>{
        ctx.fillStyle='#dcccac';ctx.fillRect(0,0,w,h);
        ctx.lineWidth=4;ctx.strokeStyle='#666050';ctx.strokeRect(12,12,w-24,h-24);
        ctx.fillStyle='#293044';ctx.font='700 29px Georgia';ctx.textAlign='center';ctx.fillText('HORÁRIOS',w/2,42);
        ctx.font='18px Georgia';ctx.textAlign='left';
        ['PARIS','LAUSANNE','MILÃO','VENEZA','TRIESTE','ZAGREB','BELGRADO','SÓFIA','ISTAMBUL'].forEach((t,k)=>{
          ctx.fillText(t,36,67+k*20);
          ctx.fillText('·····················',166,67+k*20);
          ctx.fillText(String((19+k)%24).padStart(2,'0')+':'+((k*7)%6)+'5',291,67+k*20);
        });
      });
      stationAdd(front,'Caixilho do quadro de horários',stationPanel(.364,.485,.042,.015),teakD,-1.48,1.437,.112);
      stationAdd(front,'Horários impressos junto ao guichê',new T.PlaneGeometry(.327,.446),
        K.texMat(tt,{roughness:.76,emissive:0x68523d,emissiveIntensity:.32}),-1.48,1.437,.136);
      K.plight(13.09,2.171,-.8,0xffcc91,.84,4.2);
      K.plight(12.0,2.0,-.8,0xffcf96,.68,5);
      K.col(12.45,-2.55,14.5,.95);
      [[11.7,-1.7],[11.7,-.8],[11.7,.1],[10.9,-.8]].forEach(([x,z])=>K.slot(x,z,13,z,'talk'));
    }

    // Quiosque com toldo de lona, recipiente vazado e buquês de flores de corte.
    {
      const fx=11.6,fz=4.2;
      const kiosk=stationPart('Quiosque de flores da Gare do Oriente',fx,0,fz);
      const cabinet=[
        [stationLathe([[0,0],[.94,0],[.967,.046],[.949,.104],[.886,.145],[.861,.20],
          [.861,.79],[.891,.818],[.901,.879],[0,.879]],32),0x386655],
        [stationLathe([[0,.877],[.924,.877],[.971,.896],[.985,.927],[.968,.963],[.914,.98],[0,.98]],36),0x8b654d],
        [stationLathe([[0,0],[.080,0],[.073,.07],[.049,.12],[.038,2.06],[.061,2.16],[0,2.19]],18)
          .translate(0,.98,0),0x546362],
      ];
      const brasswork=[];
      for(let i=0;i<12;i++){
        const a=i*PI/6,panelZ=.847;
        cabinet.push([stationPanel(.391,.569,.086,.05).translate(0,.486,panelZ).rotateY(a),i%3===1?0x47745d:0x436b56]);
        cabinet.push([stationPanel(.286,.439,.035,.035).translate(0,.486,panelZ+.049).rotateY(a),0x578370]);
        brasswork.push([stationPanel(.037,.698,.061,.018).translate(.207,.486,.851).rotateY(a),0xb0915f]);
      }
      for(const [y,r] of [[.153,.907],[.806,.902],[.947,.977]]){
        brasswork.push([new T.TorusGeometry(r,.015,5,36).rotateX(PI/2).translate(0,y,0),0xb89a66]);
      }
      brasswork.push([new T.SphereGeometry(.083,14,8).scale(.81,1.15,.81).translate(0,3.258,0),0xcaa473]);
      stationMerge(kiosk,'Balcão redondo e cartelas de madeira pintada',cabinet,gareStone);
      stationMerge(kiosk,'Frisos e remate de latão do quiosque',brasswork,rollingBrass);
      const face=stationPart('Placa lateral FLORES',-.922,.567,0,-PI/2,kiosk);
      stationAdd(face,'Moldura esmaltada do letreiro',stationPanel(.65,.292,.073,.044),gareGold);
      K.sign('FLORES',.568,.222,0,0,.047,{parent:face,w:512,h:128,bg:'#2e5040',color:'#f1d6a4',size:72}).name='Letras douradas do quiosque';

      const canvas=[],seams=[];
      const curve=(sector,u,v)=>{
        const a=(sector+u)*PI/8,r=.078+1.421*v;
        const y=3.194-.695*v**1.39-.043*Math.sin(u*PI)*v*v;
        return [r*Math.cos(a),y,r*Math.sin(a)];
      };
      const patch=(uCount,vCount,sample)=>{
        const coords=[],indices=[];
        for(let v=0;v<=vCount;v++)for(let u=0;u<=uCount;u++)coords.push(...sample(u/uCount,v/vCount));
        for(let j=0;j<vCount;j++)for(let i=0;i<uCount;i++){
          const k=j*(uCount+1)+i;
          indices.push(k,k+uCount+1,k+1,k+1,k+uCount+1,k+uCount+2);
        }
        const geo=new T.BufferGeometry();
        geo.setAttribute('position',new T.Float32BufferAttribute(coords,3));geo.setIndex(indices);geo.computeVertexNormals();
        return geo;
      };
      for(let i=0;i<16;i++){
        const color=i%2?0xddc9ac:0x33674d;
        canvas.push([patch(5,5,(u,v)=>curve(i,u,v)),color]);
        canvas.push([patch(7,2,(u,v)=>{
          const p=curve(i,u,1),a=(i+u)*PI/8;
          p[0]+=.018*v*Math.cos(a);p[2]+=.018*v*Math.sin(a);
          p[1]-=(.096+.118*Math.sin(PI*u)**1.6)*v;
          return p;
        }),i%2?0xd4bd9c:0x417759]);
        for(let j=0;j<5;j++){
          const a=curve(i,0,j/5),b=curve(i,0,(j+1)/5);
          seams.push([stationRod(a,b,.009,6),i%2?0xc8ae8d:0x587556]);
        }
      }
      stationMerge(kiosk,'Dezesseis gomos e abas onduladas do toldo',canvas,K.vcol({
        roughness:.95,side:T.DoubleSide,emissive:0x5c544c,emissiveIntensity:.39,
      }));
      stationMerge(kiosk,'Varetas costuradas do toldo',seams,rollingSteel);
      stationAdd(kiosk,'Lente opalina do lampião interno',new T.SphereGeometry(.101,16,11).scale(1,.63,1),
        K.glow(0xffcf91,1.2),-.25,2.28,.06);

      const bucket=stationLathe([[0,0],[.094,0],[.105,.026],[.130,.223],[.143,.239],[.144,.252],
        [.129,.254],[.115,.225],[.092,.029],[0,.029]],24);
      const fill=stationLathe([[0,.104],[.111,.104],[.111,.115],[0,.115]],20);
      const galvanized=K.mat(0x8f8f87,{roughness:.52,metalness:.58,emissive:0x655953,emissiveIntensity:.31});
      const water=K.mat(0x4a5857,{roughness:.25,metalness:.11,emissive:0x333f38,emissiveIntensity:.38});
      const blooms=[],stalks=[],wires=[],buckets=[];
      const swatches=[
        ['Rosas encarnadas',0xb9414d,0xe38d81,0xac5e55],['Margaridas claras',0xd4c0a2,0xffdfad,0xa18144],
        ['Tulipas douradas',0xd99a43,0xfbc678,0x96582f],['Cravos rosa',0xba6b88,0xe298aa,0x774257],
        ['Íris de tom violeta',0x896d99,0xc5a4bd,0xb18553],
      ];
      function petal(length,width,lift,touch){
        return patch(3,4,(s,u)=>{
          const blend=Math.sin(Math.PI*(.04+u*.94))**.84,v=2*s-1;
          return [length*u,lift*u*u+touch*v*v*blend,width*v*blend];
        });
      }
      const forms=[
        [[8,.073,.035,.032],[6,.052,.024,.039],[5,.031,.018,.040]],
        [[13,.078,.014,.009],[6,.030,.014,.018]],
        [[6,.042,.035,.064],[3,.024,.021,.052]],
        [[9,.064,.033,.029],[10,.047,.021,.045],[6,.028,.014,.055]],
        [[3,.085,.023,-.013],[3,.052,.021,.045]],
      ];
      for(let type=0;type<forms.length;type++){
        const [name,middle,edge,center]=swatches[type],parts=[];
        forms[type].forEach(([count,len,w,lift],layer)=>{
          for(let i=0;i<count;i++){
            const pi=petal(len,w,lift,.013).rotateY((i/count+.13*layer)*2*PI).translate(0,layer*.007,0);
            parts.push([pi,i%3===0?edge:middle]);
          }
        });
        parts.push([new T.SphereGeometry(type===1?.024:.017,12,8).scale(1,.54,1)
          .translate(0,.015,0),center]);
        blooms.push({name,geometry:K.juntar(parts),locations:[]});
      }
      const grow=K.rng(53290);
      for(let k=0;k<9;k++){
        const a=k*PI*2/9,bx=Math.cos(a)*.713,bz=Math.sin(a)*.713,form=blooms[k%5];
        buckets.push([bx,.98,bz]);
        const side=Math.cos(a+.20)*.135,sz=Math.sin(a+.20)*.135;
        const grip=new T.QuadraticBezierCurve3(new T.Vector3(bx-side,1.16,bz-sz),
          new T.Vector3(bx,1.475,bz),new T.Vector3(bx+side,1.16,bz+sz));
        wires.push([new T.TubeGeometry(grip,12,.008,6,false),0x958f85]);
        for(let j=0;j<7;j++){
          const tx=bx+(R()-.5)*.19,ty=1.28+R()*.235,tz=bz+(R()-.5)*.19,s=.67+R()*.39;
          const roll=(grow()-.5)*.57,tilt=(grow()-.5)*.46;
          form.locations.push([tx,ty,tz,grow()*2*PI,s,tilt,roll]);
          const mid=[(tx+bx)*.5,1.12+(ty-1.12)*.49,(tz+bz)*.5];
          const rootPoint=[bx+(j%3-1)*.018,1.076,bz+(j%2-.5)*.022];
          stalks.push([stationRod(rootPoint,mid,.009,5),0x5b7343],[stationRod(mid,[tx,ty,tz],.007,5),0x6b8a50]);
          const blade=petal(.068+.033*grow(),.017+.009*grow(),.041,.006)
            .rotateY((j+k*3)*1.57).translate(...mid);
          stalks.push([blade,j%2?0x638257:0x779c62]);
        }
      }
      K.inst(bucket,galvanized,buckets,{parent:kiosk,cast:false}).name='Nove baldes de zinco vazados';
      K.inst(fill,water,buckets,{parent:kiosk,cast:false}).name='Fundo com água dentro dos baldes';
      stationMerge(kiosk,'Alças articuladas dos baldes',wires,rollingSteel);
      stationMerge(kiosk,'Hastes e folhas curvas dos buquês',stalks,K.vcol({
        roughness:.96,side:T.DoubleSide,emissive:0x3c5036,emissiveIntensity:.40,
      }));
      const petalFinish=K.vcol({roughness:.80,side:T.DoubleSide,emissive:0x775658,emissiveIntensity:.36});
      for(const {name,geometry,locations} of blooms)K.inst(geometry,petalFinish,locations,{parent:kiosk,cast:false}).name=name;
      K.plight(fx,2.2,fz+.6,0xffd9a0,.8,4.5);
      K.colR(fx,fz,1);
      K.ringSlots(fx,fz,4,1.7,'talk',0,2.2);
    }

    // Banca de jornais com prateleiras, papel dobrado, cavalete e pista mecânica.
    {
      const nx=-13.1,nz=-3;
      const kiosk=stationPart('Banca de jornais da plataforma',nx,0,nz);
      const front=stationPart('Frente da banca e expositor',0,0,0,PI/2,kiosk);
      const stock=stationPart('Revistas em duas prateleiras',0,0,0,0,front);
      const box=(w,h,d,x,y,z,c,r=.016)=>[stationPanel(w,h,d,r).translate(x,y,z),c];
      const cabinets=[],trims=[],ledges=[];
      cabinets.push(box(2.414,.975,1.273,0,.50,0,0x23493d),
        box(2.466,.118,1.350,0,.107,.010,0x244135),
        box(2.459,.081,1.323,0,.936,.023,0x386355),
        box(2.543,.076,1.402,0,1.028,.033,0x855133));
      for(let i=0;i<7;i++){
        const x=(i-3)*.334;
        cabinets.push(box(.301,.682,.040,x,.523,.650,i%3?0x3c6657:0x466e61),
          box(.250,.581,.026,x,.520,.679,i%2?0x385d50:0x365c50));
        trims.push(box(.288,.028,.026,x,.827,.683,0xc7aa71,.006));
      }
      const spine=stationPart('Estrutura do toldo e do expositor',0,0,0,0,front);
      for(const side of [-1,1]){
        cabinets.push(box(.101,1.493,.077,side*1.173,1.790,-.573,0x275247),
          box(.115,1.51,.086,side*1.188,1.815,.522,0x41695c));
        const brace=stationRod([side*1.188,1.97,.516],[side*1.181,2.426,.247],.034,8);
        trims.push([brace,0x9c7b54]);
        for(const y of [1.104,1.243,2.157,2.371]){
          trims.push([new T.SphereGeometry(.022,7,5).scale(1,1,.59).translate(side*1.186,y,.570),0xab8f62]);
        }
      }
      cabinets.push(box(2.373,1.506,.092,0,1.796,-.553,0x35483c));
      const roof=new T.Shape();
      roof.moveTo(-.681,2.461);roof.quadraticCurveTo(-.151,2.575,.748,2.421);
      roof.lineTo(.750,2.504);roof.quadraticCurveTo(-.141,2.681,-.682,2.525);roof.closePath();
      const awning=new T.ExtrudeGeometry(roof,{depth:2.658,bevelEnabled:false,curveSegments:14})
        .rotateY(-PI/2).translate(1.329,0,0);
      cabinets.push([awning,0x283f38]);
      cabinets.push(box(2.665,.247,.109,0,2.473,.776,0x263d35));
      for(const y of [2.365,2.576])trims.push(box(2.668,.023,.045,0,y,.835,0xc3a06a,.006));
      stationMerge(spine,'Painéis, pilares e toldo curvo da banca',cabinets,stationWood);
      stationMerge(spine,'Ferragens e filetes dourados da banca',trims,stationBrass);
      K.sign('JORNAIS · REVISTAS',2.461,.218,0,2.472,.834,{parent:front,color:'#f2e1b7',
        size:74,w:1024,h:112,cast:false}).name='Letreiro da banca de jornais';

      const sheet=(width,height,fold=.024)=>{
        const positions=[],uv=[],indices=[],uN=8,vN=7,stride=uN+1,count=stride*(vN+1);
        for(const side of [1,-1])for(let j=0;j<=vN;j++)for(let i=0;i<=uN;i++){
          const u=i/uN,v=j/vN,x=(u-.5)*width+.003*Math.sin(v*13+u*2)*Math.abs(2*u-1)**3;
          const y=(v-.5)*height+.004*Math.sin(u*17+v*6)*Math.abs(2*v-1)**3;
          const ridge=fold*Math.max(0,1-Math.abs(u-.5)*3.15)+.009*Math.sin(u*PI*2+v*4);
          positions.push(x,y,ridge+side*.0019);
          uv.push(side>0?u:1-u,v);
          if(i===uN||j===vN)continue;
          const a=j*stride+i+(side>0?0:count);
          if(side>0)indices.push(a,a+1,a+stride,a+1,a+stride+1,a+stride);
          else indices.push(a,a+stride,a+1,a+1,a+stride,a+stride+1);
        }
        const border=[];
        for(let i=0;i<=uN;i++)border.push(i);
        for(let j=1;j<=vN;j++)border.push(j*stride+uN);
        for(let i=uN-1;i>=0;i--)border.push(vN*stride+i);
        for(let j=vN-1;j>0;j--)border.push(j*stride);
        for(let i=0;i<border.length;i++){
          const a=border[i],b=border[(i+1)%border.length];
          indices.push(a,a+count,b,b,a+count,b+count);
        }
        const geometry=new T.BufferGeometry();
        geometry.setAttribute('position',new T.Float32BufferAttribute(positions,3));
        geometry.setAttribute('uv',new T.Float32BufferAttribute(uv,2));
        geometry.setIndex(indices);geometry.computeVertexNormals();return geometry;
      };
      const newsInk=(title,main,invert=false)=>K.canvasTex(384,480,(ctx,w,h)=>{
        ctx.fillStyle=invert?'#a62e37':'#e2d6b9';ctx.fillRect(0,0,w,h);
        ctx.fillStyle=invert?'#fff0d0':'#2b2823';ctx.strokeStyle=invert?'#ffe4a6':'#555247';
        ctx.lineWidth=2;ctx.strokeRect(15,14,w-30,h-28);ctx.textAlign='center';
        ctx.font='700 48px Georgia';ctx.fillText(title,w*.5,79,w-46);
        ctx.fillRect(28,93,w-56,2);
        ctx.font='700 30px Georgia';
        main.forEach((word,i)=>ctx.fillText(word,w*.5,141+i*41,w-46));
        ctx.fillRect(30,199,w-60,2);
        for(let j=0;j<3;j++){
          const x=36+j*107;
          for(let i=0;i<15;i++)ctx.fillRect(x,223+i*14,(i%6===5?53:87),i%3?1.8:2.6);
        }
        ctx.font='15px Georgia';ctx.fillText('ÉDITION DE MINUIT   ·   GARE DU SIMPLON',w*.5,447,w-58);
      });
      const ordinary=newsInk('LE MATIN',['MISTÉRIO','NO SIMPLON']);
      const scoop=newsInk('EXTRA!',['ASSASSINATO','A BORDO?'],true);
      const bookColors=[
        ['VOGUE','#5c314e','#f2bd91'],['L’ILLUS.','#9c4560','#f3dbb7'],['PARIS','#235254','#e4bd71'],
        ['MODA','#673a38','#fff0ce'],['CINE','#514d76','#d7bb84'],['VIAGEM','#bc7040','#f9e0ae'],
        ['ESPORTES','#466e55','#e9d3a2'],['ÉPOCA','#8b623f','#fff0d3'],
        ['GAZETTE','#22a389','#203e30'],['REVUE','#94292a','#e6c6a2'],
      ];
      for(const [i,[title,tint,ink]] of bookColors.entries()){
        const x=(i%5-2)*.447,y=i<5?1.419:1.906;
        const book=stationPart('Revista '+title,x,y,-.303,0,stock);
        book.rotation.x=-.24;book.rotation.z=(i%3-1)*.045;
        const cover=K.canvasTex(192,256,(ctx,w,h)=>{
          ctx.fillStyle=tint;ctx.fillRect(0,0,w,h);
          ctx.strokeStyle=ink;ctx.lineWidth=2;ctx.strokeRect(9,11,w-18,h-22);
          ctx.fillStyle=ink;ctx.textAlign='center';ctx.font='700 25px Georgia';
          ctx.fillText(title,w/2,52,w-25);
          ctx.globalAlpha=.74;ctx.beginPath();ctx.ellipse(97,142,46,59,-.27,0,2*PI);ctx.fill();
          ctx.globalAlpha=.45;ctx.fillStyle=tint;ctx.fillRect(76,124,47,47);
          ctx.globalAlpha=1;ctx.fillStyle=ink;ctx.font='13px Georgia';ctx.fillText('ÉDITION DU SOIR',w/2,226);
        });
        stationAdd(book,'Miolo da revista',stationPanel(.300,.381,.030,.009),cream,0,0,0);
        stationAdd(book,'Frente e verso da capa',sheet(.308,.390,.008),
          K.texMat(cover,{roughness:.82,emissive:0x6b5850,emissiveIntensity:.21}),0,0,.016);
      }
      for(const y of [1.221,1.704]){
        ledges.push(box(2.306,.048,.377,0,y,-.385,0x7a5336),
          box(2.287,.029,.047,0,y+.023,-.190,0xd3a273,.005));
      }
      for(const y of [1.310,1.797]){
        ledges.push([stationRod([-1.102,y,-.144],[1.102,y,-.144],.017,8),0xae8558]);
      }
      stationMerge(stock,'Prateleiras inclinadas com travas para revistas',ledges,stationBrass);
      const piles=stationPart('Seis pilhas de jornais empilhados no balcão',0,0,0,0,front);
      const paperM=K.texMat(ordinary,{roughness:.86,emissive:0x6d5b4b,emissiveIntensity:.26});
      for(let i=0;i<6;i++){
        const stackHeight=.04+R()*.04,spin=(R()-.5)*.3;
        const stack=stationPart('Pilha de jornais '+(i+1),.90-i*.36,1.067,.192+(i%2)*.039,spin,piles);
        const paper=[.213,.226,.209,.232,.224,.214][i];
        for(let j=0;j<6;j++){
          const offset=.008*Math.sin(j*1.43+i);
          stationAdd(stack,'Caderno dobrado na pilha',stationPanel(paper+offset,stackHeight/6,.326-offset,.005),
            j%3?cream:K.mat(0xb3a28a,{roughness:.94}),offset*.6,(j+.5)*stackHeight/6,offset);
        }
        stationAdd(stack,'Jornal impresso no topo da pilha',sheet(paper,.329,.006).rotateX(-PI/2),paperM,
          0,stackHeight+.003,0);
      }
      const carrier=stationPart('Jornal da pista com dobra e bilhete',-.392,1.09,.475,0,front);
      const paperPivot=stationPart('Dobra móvel do jornal da pista',0,0,0,0,carrier);
      stationAdd(paperPivot,'Folha impressa dos dois lados',sheet(.375,.468,.021),paperM,0,.039,0);
      const note=stationAdd(paperPivot,'Bilhete dentro do jornal',sheet(.117,.161,.004),cream,.102,-.027,.030);
      note.rotation.z=.23;
      const noteType=K.sign('23:05',.106,.049,.096,.006,.045,{parent:paperPivot,color:'#55412a',size:61,w:128,h:80,cast:false});
      noteType.rotation.z=.23;

      const fixture=stationPart('Luminária de cúpula da banca',0,2.334,.585,0,front);
      const hardware=[
        [stationLathe([[0,-.069],[.159,-.069],[.163,-.056],[.155,-.050],[.132,.021],
          [.108,.071],[.077,.106],[.041,.140],[.032,.159],[0,.159]],20),0x416d57],
        [stationLathe([[.137,-.067],[.159,-.067],[.157,-.051],[.141,-.051]],20),0xc69f67],
        [stationRod([0,.138,0],[0,.243,-.036],.018),0xa98a5b],
        [stationRod([0,.232,-.034],[0,.256,-.205],.019),0xa98a5b],
      ];
      stationMerge(fixture,'Cúpula esmaltada e braço de latão',hardware,stationFinish);
      const warm=K.glow(0xffd7a0,2.1),alert=K.glow(0xc52f38,2.5);
      const filament=stationAdd(fixture,'Bulbo visível da banca',new T.SphereGeometry(.056,12,8).scale(.90,1.08,.90),
        warm,0,-.089,0);
      const boothLight=K.plight(nx+.96,2.187,nz,0xffd3a1,.79,4.7);
      K.col(nx-.70,nz-1.25,nx+.70,nz+1.25);

      const easel=stationPart('Cavalete de manchetes do Expresso',-11.7,0,-4.6,.70);
      const lumber=[],hinges=[];
      for(const side of [-1,1]){
        const x=side*.282;
        lumber.push([stationRod([x,.042,.290],[x,1.071,.075],.033,6),0x754a31],
          [stationRod([x,.042,-.234],[x,1.071,.075],.029,6),0x624431]);
        hinges.push([stationRod([x,.383,.190],[x,.383,-.137],.014,6),0xb39261]);
        hinges.push([new T.SphereGeometry(.026,7,6).scale(.5,1,1).translate(x*1.09,1.069,.076),0xc1945e]);
      }
      lumber.push(box(.664,.075,.036,0,.325,.241,0x6c482d),
        box(.604,.750,.051,0,.698,.140,0x755137));
      stationMerge(easel,'Pernas do cavalete e tábua do cartaz',lumber,stationWood);
      stationMerge(easel,'Dobradiças e limitadores de abertura',hinges,stationBrass);
      const imageHolder=stationPart('Suporte inclinado da manchete',0,.676,.183,0,easel);
      imageHolder.rotation.x=-.173;
      const printA=K.texMat(ordinary,{roughness:.86,emissive:0x9a7a55,emissiveIntensity:.26});
      const printB=K.texMat(scoop,{roughness:.79,emissive:0x9e3e30,emissiveIntensity:.61});
      const headline=stationAdd(imageHolder,'Folha da manchete presa ao cavalete',sheet(.507,.680,.011),printA);
      stationAdd(imageHolder,'Presilha superior de latão',stationPanel(.245,.027,.046,.007),brass,0,.333,.027);
      K.colR(-11.7,-4.6,.3);
      let version=0;
      const show=(done,progress=done?1:0)=>{
        headline.material=done?printB:printA;
        filament.material=done?alert:warm;
        boothLight.color.set(done?0xff6653:0xffd3a1);
        carrier.position.set(-.392+.116*progress,1.09+.478*progress,.475+.142*progress);
        paperPivot.rotation.x=-PI/2*(1-progress);
        paperPivot.rotation.z=.075*Math.sin(progress*PI*2.5)*(1-progress);
        note.visible=noteType.visible=progress>.64;
        kiosk.userData.manchete=done?'EXTRA!':'LE MATIN';
      };
      show(false);
      K.tell('jornal',live=>{
        const now=++version;
        if(!live){show(true);return;}
        show(false);
        K.anim(1.10,(e,u)=>{
          if(now!==version)return;
          show(u>.49,e);
        });
      },()=>{version++;show(false);});
      [[-11.3,-1.8],[-11.2,-4]].forEach(([x,z])=>K.slot(x,z,-12.6,nz,'view'));
    }

    // Coluna de anúncios, balança de plataforma e máquina de chocolates.
    {
      const mx=-5,mz=-1.6;
      const column=stationPart('Coluna de cartazes de viagem',mx,0,mz);
      const shell=[
        [stationLathe([[0,0],[.598,0],[.624,.047],[.607,.116],[.559,.158],[.491,.208],
          [.461,.326],[.461,2.298],[.481,2.354],[.536,2.402],[.58,2.444],[.58,2.473],[0,2.473]],30),0x495e55],
        [stationLathe([[0,2.45],[.569,2.45],[.569,2.505],[.529,2.538],[.414,2.591],
          [.245,2.676],[.125,2.767],[.071,2.806],[0,2.820]],30),0x5d6261],
        [new T.SphereGeometry(.073,13,9).scale(.83,1.13,.83).translate(0,2.848,0),0xc29664],
      ];
      for(const [r,y] of [[.537,.20],[.482,.331],[.534,2.401],[.583,2.487]]){
        shell.push([new T.TorusGeometry(r,.021,6,30).rotateX(PI/2).translate(0,y,0),0x957c63]);
      }
      stationMerge(column,'Pedestal e cúpula em ferro moldado',shell,gareIron);
      const destinations=[
        ['VENEZA','#366576','#f1c586'],['ISTAMBUL','#944042','#ecd6a5'],['CÔTE D’AZUR','#295d84','#f4ca8a'],
        ['ALPES','#477065','#ddd5a9'],['ATENAS','#9a633f','#f0c98f'],
      ];
      const posters=K.canvasTex(1000,480,(g,w,h)=>{
        const cell=w/5;
        for(let i=0;i<5;i++){
          const [name,base,highlight]=destinations[i],px=i*cell;
          g.save();g.translate(px,0);
          const gr=g.createLinearGradient(0,0,0,h);
          gr.addColorStop(0,base);gr.addColorStop(1,'#27242e');
          g.fillStyle=gr;g.fillRect(0,0,cell,h);
          g.strokeStyle=highlight;g.lineWidth=3;g.strokeRect(9,11,cell-18,h-22);
          g.fillStyle=highlight;g.beginPath();g.arc(cell*.57,154,i===3?31:44,0,2*PI);g.fill();
          g.fillStyle='#363040';
          if(i===3){
            for(const [x,y,d] of [[-21,232,123],[88,208,128],[154,231,77]]){
              g.beginPath();g.moveTo(x,348);g.lineTo(x+d*.56,y);g.lineTo(x+d,348);g.fill();
            }
          }else{
            for(let j=0;j<5;j++){
              const x=6+j*42,y=210+(j%3)*30;
              g.fillRect(x,y,37,122);
              g.beginPath();g.moveTo(x-1,y+15);g.lineTo(x+18,y-23-(i===1?10:0));g.lineTo(x+37,y+15);g.fill();
              g.fillStyle=highlight;
              for(const xi of [x+9,x+21])g.fillRect(xi,y+40,3,14);
              g.fillStyle='#363040';
            }
          }
          g.fillStyle='#292639';g.fillRect(10,335,cell-20,70);
          g.strokeStyle=highlight;g.lineWidth=2;
          for(let j=0;j<3;j++){g.beginPath();g.moveTo(29,353+j*13);g.lineTo(172,353+j*13);g.stroke();}
          g.font=i===2?'700 24px Georgia':'700 30px Georgia';g.textAlign='center';g.fillStyle=highlight;
          g.fillText(name,cell/2,64);g.font='700 15px Georgia';g.fillText('PELO EXPRESSO',cell/2,437);
          g.restore();
        }
      });
      const ink=K.texMat(posters,{roughness:.88,emissive:0x60515d,emissiveIntensity:.32});
      const frame=K.juntar([
        [stationPanel(.676,1.685,.094,.038),0x4d4e50],
        [stationPanel(.631,1.633,.056,.028).translate(0,0,.042),0x9a825f],
        ...[-.292,.292].flatMap(x=>[-.760,.760].map(y=>[flushBolt(x,y,.084,.014,.017),0xc29b62])),
      ]);
      for(let i=0;i<5;i++){
        const a=PI/5+i*2*PI/5;
        const surround=stationPart('Caixilho independente '+destinations[i][0],.456*Math.sin(a),1.331,.456*Math.cos(a),a,column);
        stationAdd(surround,'Moldura aparafusada do anúncio',frame,rollingSteel);
        const print=new T.PlaneGeometry(.574,1.546),uv=print.attributes.uv;
        for(let j=0;j<uv.count;j++)uv.setXY(j,(i+.013+.974*uv.getX(j))/5,.013+.974*uv.getY(j));
        stationAdd(surround,'Cartaz de destino impresso',print,ink,0,0,.080);
      }
      K.colR(mx,mz,.6);
      K.ringSlots(mx,mz,3,1.05,'talk',0,.6);

      const balance=stationPart('Balança de plataforma com mostrador',-13.7,0,-6.2,PI/2);
      const ironRed=K.mat(0x813c43,{roughness:.48,metalness:.32,emissive:0x663340,emissiveIntensity:.43});
      const base=stationPanel(.529,.143,.649,.045);
      stationAdd(balance,'Base de ferro esmaltada',base,ironRed,0,.076,.029);
      stationAdd(balance,'Plataforma de pesagem elevada',stationPanel(.433,.056,.477,.033),iron,0,.164,.117);
      const grip=[];
      for(let i=-3;i<=3;i++)for(let j=-3;j<=3;j++){
        grip.push([new T.BoxGeometry(.036,.012,.015).rotateY((i+j)%2?PI/4:-PI/4)
          .translate(i*.052,.197,.115+j*.053),0x8b7d78]);
      }
      stationMerge(balance,'Relevo antiderrapante da plataforma',grip,rollingSteel);
      stationAdd(balance,'Coluna carregadora perfilada',stationLathe([[0,0],[.149,0],[.157,.048],
        [.129,.134],[.094,.189],[.089,1.21],[.138,1.295],[0,1.311]],18),ironRed,0,.195,-.192);
      const dial=stationPart('Cabeça circular da balança',0,1.548,-.139,0,balance);
      const dialFrame=stationLathe([[0,-.092],[.182,-.092],[.209,-.048],[.224,-.018],
        [.222,.039],[.199,.061],[.169,.061],[.164,.038]],30).rotateX(PI/2);
      stationAdd(dial,'Caixa circular com aro cônico',dialFrame,ironRed);
      const scaleInk=K.canvasTex(280,280,(g,w)=>{
        const c=w*.5;
        g.fillStyle='#e4d0a8';g.fillRect(0,0,w,w);
        g.save();g.translate(c,c);g.fillStyle='#523b3c';
        for(let i=0;i<=30;i++){
          const a=(-.79+i/30*1.58)*PI;
          g.save();g.rotate(a);g.fillRect(-1.0,-120,2,i%5?10:18);g.restore();
          if(i%5===0){g.font='700 16px Georgia';g.textAlign='center';g.fillText(String(i*5),91*Math.sin(a),-88*Math.cos(a)+7);}
        }
        g.font='700 20px Georgia';g.textAlign='center';g.fillText('kg',0,64);g.restore();
      });
      stationAdd(dial,'Mostrador graduado de zero a 150 kg',new T.CircleGeometry(.178,32),
        new T.MeshBasicMaterial({map:scaleInk,toneMapped:false}),0,0,.071);
      stationAdd(dial,'Agulha da balança em metal',stationPanel(.013,.147,.015,.004).translate(0,.051,0).rotateZ(.759*PI),
        K.mat(0x78383b),0,0,.083);
      stationAdd(dial,'Vidro convexo da balança',new T.SphereGeometry(.180,26,12).scale(1,1,.076),
        gareGlass(0xe1d2bc,.25),0,0,.084);
      stationAdd(balance,'Placa de série da balança',stationPanel(.139,.059,.016,.011),gareGold,0,.633,-.095);
      K.colR(-13.7,-6.2,.35);

      const choco=stationPart('Máquina de chocolates da plataforma',-13.95,0,-.2,PI/2);
      const wine=K.mat(0x783a4b,{roughness:.43,metalness:.22,emissive:0x612e3b,emissiveIntensity:.44});
      const finish=[
        [stationPanel(.426,1.584,.128,.055).translate(0,.827,-.180),0x633645],
        [stationPanel(.443,.138,.506,.053).translate(0,1.601,0),0x844657],
        [stationPanel(.448,.112,.517,.046).translate(0,.143,0),0x623a48],
        [stationPanel(.443,.282,.120,.029).translate(0,.474,.187),0x81445a],
      ];
      for(const side of [-1,1])finish.push([stationPanel(.068,1.383,.442,.028).translate(side*.189,.831,.012),0x783f53]);
      stationMerge(choco,'Carcaça esmaltada com visor e compartimento de retirada',finish,baggageLeather);
      const goods=stationPart('Nove barras embaladas atrás do visor',0,0,0,0,choco);
      const candy=[];
      for(let row=0;row<3;row++){
        const y=.833+row*.195;
        candy.push([stationPanel(.357,.035,.272,.018).translate(0,y,-.008),0x6b5961]);
        for(let col=-1;col<=1;col++){
          const labelColor=[0x985e50,0x756382,0x4f7477][(row+col+4)%3];
          candy.push([stationPanel(.092,.084,.093,.011).translate(col*.108,y+.072,.023),labelColor],
            [stationPanel(.076,.027,.013,.006).translate(col*.108,y+.081,.073),0xcaaa79],
            [stationPanel(.080,.010,.012,.003).translate(col*.108,y+.056,.074),0x9b7a68]);
        }
      }
      stationMerge(goods,'Prateleiras, invólucros e selos',candy,rollingPaint);
      stationAdd(choco,'Vidro transparente diante das barras',stationPanel(.339,.621,.014,.024),
        gareGlass(0xcbd6d8,.20),0,1.087,.227);
      const hardware=[];
      for(const y of [.746,1.438])hardware.push([stationPanel(.388,.065,.045,.021).translate(0,y,.245),0xb78e63]);
      for(const x of [-.190,.190])hardware.push([stationPanel(.042,.731,.048,.017).translate(x,1.092,.244),0xb58d66]);
      hardware.push([stationPanel(.099,.153,.043,.026).translate(-.107,.582,.259),0xa88462],
        [stationPanel(.064,.022,.016,.006).translate(-.107,.616,.284),0x3d3639],
        [railAxle(.044,.054,12).translate(.110,.560,.274),0x866e60],
        [stationPanel(.305,.064,.163,.019).translate(0,.257,.182),0x9c7b61]);
      for(const x of [-.147,.147])hardware.push([stationPanel(.049,.143,.076,.013).translate(x,.280,.234),0x5c4b4d]);
      stationMerge(choco,'Entrada de moedas, botão e bandeja de retirada',hardware,rollingBrass);
      stationAdd(choco,'Fundo escuro da abertura de retirada',stationPanel(.253,.111,.025,.015),wine,0,.277,.135);
      K.sign('CHOCOLATES',.357,.090,0,1.581,.263,{parent:choco,w:512,h:130,bg:'#643341',color:'#f3d49e',size:61})
        .name='Letreiro esmaltado CHOCOLATES';
      K.col(-14.5,-.45,-13.65,.05);
    }

    // Bancos ripados sobre pés de ferro fundido. As vagas são as da plataforma.
    const benchBoards=[];
    const addBoard=(geo,x,y,z)=>{
      const pos=geo.attributes.position,uv=geo.attributes.uv;
      for(let i=0;i<uv.count;i++)uv.setXY(i,(pos.getZ(i)+.10)/.20,(pos.getX(i)+1.10)/2.20);
      benchBoards.push({geo,x,y,z});
    };
    for(let i=0;i<4;i++)addBoard(stationPanel(2.20,.048,.091,.014),0,.446,-.15+i*.10);
    for(let i=0;i<3;i++)addBoard(stationPanel(2.20,.086,.046,.018).rotateX(-.16),0,.620+i*.117,-.236-i*.018);
    const seatFinish=K.texMat(woodInk,{
      color:0xe9cc9f,roughness:.71,emissive:0x76543f,emissiveIntensity:.40,
    });
    const sideParts=[];
    const railPath=[
      [0,.078,.18],[0,.122,.147],[0,.26,.114],[0,.40,.157],[0,.492,.164],
      [0,.55,.128],[0,.627,.033],[0,.661,-.10],[0,.647,-.219],
    ];
    const curved=(points,r)=>new T.TubeGeometry(new T.CatmullRomCurve3(points.map(p=>new T.Vector3(...p))),16,r,8,false);
    sideParts.push([curved(railPath,.024),0x556563],
      [curved([[0,.075,-.21],[0,.22,-.197],[0,.39,-.141],[0,.50,-.199],[0,.687,-.238],[0,.889,-.261]],.028),0x4e6263],
      [curved([[0,.42,.117],[0,.308,.075],[0,.302,-.02],[0,.384,-.114]],.019),0x61716d],
      [gareWallBand(.094,.079,.447).translate(0,.403,0),0x67736c],
      [stationPanel(.093,.044,.245,.018).translate(0,.046,.067),0x656964]);
    for(const z of [-.193,.177])sideParts.push([stationPanel(.105,.060,.14,.018).translate(0,.035,z),0x6d655e]);
    for(const [y,z] of [[.486,.147],[.654,-.211],[.789,-.247]]){
      sideParts.push([railBar(.027,.105,7).translate(0,y,z),0xad8c64]);
    }
    const benchFrame=K.juntar(sideParts);
    const seatRods=K.juntar([
      [railBar(.019,2.06,8).translate(0,.304,-.099),0x525451],
      [railBar(.015,2.07,8).translate(0,.332,.101),0x636764],
      ...[-.97,.97].flatMap(x=>Array.from({length:4},(_,i)=>[
        new T.CylinderGeometry(.013,.015,.016,6).translate(x,.478,-.15+i*.1),0xb28d63])),
    ]);
    const bench=(x,z,ry,seats)=>{
      const name=seats===false?'Banco de ferro da plataforma-ilha':'Banco de ferro e tábuas da gare';
      const g=stationPart(name,x,0,z,ry);
      for(const [i,p] of benchBoards.entries())stationAdd(g,i<4?'Tábua do assento':'Tábua do encosto',p.geo,seatFinish,p.x,p.y,p.z);
      K.inst(benchFrame,gareIron,[[-.984,0,0],[.984,0,0]],{parent:g,cast:false}).name='Par de pés curvos com braços fundidos';
      stationAdd(g,'Travessas e cabeças dos parafusos das tábuas',seatRods,rollingBrass);
      if(seats===false)return;
      const c=Math.cos(ry),sn=Math.sin(ry);
      K.col(x-Math.abs(c)*1.1-Math.abs(sn)*.3,z-Math.abs(sn)*1.1-Math.abs(c)*.3,
        x+Math.abs(c)*1.1+Math.abs(sn)*.3,z+Math.abs(sn)*1.1+Math.abs(c)*.3);
      (seats||[-.7,0,.7]).forEach(lx=>{
        const wx=x+c*lx+sn*.05,wz=z-sn*lx+c*.05;
        K.slot(wx,wz,wx+sn,wz+c,'sit');
      });
    };
    bench(-8.6,.85,0);bench(-8.6,.05,PI);bench(-1.6,1,0);bench(-1.6,.2,PI);
    bench(6,1.3,0,[.7]);bench(1.6,-7.2,PI,[-.7,.7]);bench(-9.9,-6.8,PI,[-.7,.7]);
    for(let x=-20;x<=20;x+=8)bench(x+4,15.6,PI,false);

    // Carrinho de serviço com linho pregueado, garrafas no gelo e taças de champanhe.
    {
      const cx=2.4,cz=-1.6;
      const trolley=stationPart('Carrinho de serviço de champanhe',cx,0,cz);
      const frame=[
        [stationPanel(1.40,.049,.692,.043).translate(0,.876,0),0xa98461],
        [stationPanel(1.28,.050,.608,.028).translate(0,.354,0),0x735344],
        [stationPanel(.071,.068,.632,.024).translate(-.641,.419,0),0x9a795c],
        [stationPanel(.071,.068,.632,.024).translate(.641,.419,0),0x9a795c],
      ];
      for(const x of [-.62,.62])for(const z of [-.300,.300]){
        const profile=[[.022,.118],[.035,.142],[.024,.227],[.016,.293],[.016,.787],
          [.033,.82],[.035,.859],[0,.869]];
        frame.push([stationLathe(profile,14).translate(x,0,z),0xb29261],
          [railAxle(.060,.033,16).translate(x,.063,z),0x484653],
          [railAxle(.019,.051,10).translate(x,.063,z),0xbc9871]);
        const side= Math.sign(z);
        frame.push([gareLine([x,.113,z],[x,.205,z+side*.028],.048,.045),0x796654]);
      }
      for(const z of [-.287,.287])frame.push([railBar(.018,1.286,10).translate(0,.420,z),0xaa8c60]);
      frame.push([stationRod([.741,.852,-.28],[.741,.965,-.28],.023,10),0xb89a6e],
        [stationRod([.741,.852,.28],[.741,.965,.28],.023,10),0xb89a6e],
        [stationRod([.742,.965,-.28],[.742,.965,.28],.022,10),0xa98a64]);
      stationMerge(trolley,'Quadro de latão, puxador oscilante e rodízios',frame,rollingBrass);
      const lower=stationPart('Prateleira inferior aberta',0,.39,0,0,trolley);
      stationAdd(lower,'Madeira da bandeja inferior',stationPanel(1.240,.014,.577,.021),teak);
      const linen=K.vcol({roughness:.95,side:T.DoubleSide,emissive:0x927a68,emissiveIntensity:.41});
      const drape=[],hem=[];
      const linenTop=stationPanel(1.434,.024,.719,.025);
      drape.push([linenTop.translate(0,.91,0),0xdfd2bd]);
      for(const side of [0,1,2,3]){
        const long=(side%2)===0,length=long?1.414:.704,out=long?.356:.713;
        const sign=side<2?1:-1;
        const sample=(u,v)=>{
          const sideOffset=out+.023*Math.sin(u*12*PI)*v**1.12;
          const h=.909-(.315+.026*Math.sin(3*PI*u)**2)*v+.017*v*v*Math.cos(u*18*PI);
          return long?[(u-.5)*length,h,sign*sideOffset]:[sign*sideOffset,h,(u-.5)*length];
        };
        const pts=[],idx=[];
        for(let row=0;row<=3;row++)for(let k=0;k<=32;k++)pts.push(...sample(k/32,row/3));
        for(let row=0;row<3;row++)for(let k=0;k<32;k++){
          const v=row*33+k;idx.push(v,v+1,v+33,v+1,v+34,v+33);
        }
        const geo=new T.BufferGeometry();
        geo.setAttribute('position',new T.Float32BufferAttribute(pts,3));geo.setIndex(idx);geo.computeVertexNormals();
        drape.push([geo,side%2?0xe6d5c0:0xe8ddcb]);
        for(let k=0;k<20;k++)hem.push([stationRod(sample(k/20,1),sample((k+1)/20,1),.0065,5),0xbeaa90]);
      }
      stationMerge(trolley,'Toalha de linho com dobras nos quatro lados',drape,linen);
      stationMerge(trolley,'Bainha costurada da toalha',hem,linen);
      const bucket=stationPart('Balde de gelo com bojo vazado',-.32,.929,0,0,trolley);
      const silver=K.mat(0xaeaaa9,{roughness:.36,metalness:.56,emissive:0x665d5f,emissiveIntensity:.30});
      const bucketGeo=stationLathe([[0,0],[.104,0],[.109,.024],[.132,.193],[.150,.222],
        [.151,.242],[.133,.246],[.120,.220],[.094,.033],[0,.034]],24);
      stationAdd(bucket,'Balde de prata com paredes e cavidade',bucketGeo,silver);
      for(const s of [-1,1]){
        stationAdd(bucket,'Alça decorativa do balde',new T.TorusGeometry(.044,.010,6,17).rotateY(PI/2),
          gareGold,s*.135,.170,0);
      }
      const bottleLabel=K.canvasTex(384,160,(g,w,h)=>{
        g.fillStyle='#f1d492';g.fillRect(0,0,w,h);
        g.fillStyle='#3e302b';g.textAlign='center';g.font='700 39px Georgia';
        g.fillText('CUVÉE DE LA GARE',w/2,74);g.font='600 23px Georgia';g.fillText('BRUT',w/2,119);
        g.strokeStyle='#8a513e';g.lineWidth=3;g.strokeRect(12,12,w-24,h-24);
      });
      const foil=K.mat(0xc8a66b,{roughness:.40,metalness:.44,emissive:0x593b28,emissiveIntensity:.25});
      const bottle=stationLathe([[0,0],[.043,0],[.047,.018],[.048,.148],[.043,.169],[.025,.199],
        [.019,.219],[.018,.273],[.022,.282],[.022,.295],[0,.298]],17);
      const labelFinish=K.texMat(bottleLabel,{roughness:.84,emissive:0x74563f,emissiveIntensity:.33});
      const bottles=[[-.055,.110,.036,-.18],[0,.122,-.049,.12],[.052,.102,.043,.14]];
      for(const [x,y,z,tilt] of bottles){
        const neck=stationPart('Garrafa com rótulo e lacre',x,y,z,0,bucket);
        neck.rotation.z=tilt;
        stationAdd(neck,'Vidro verde da garrafa',bottle,K.mat(0x466a42,{roughness:.19,metalness:.18,
          emissive:0x264829,emissiveIntensity:.37}));
        stationAdd(neck,'Papel da cuvée',new T.CylinderGeometry(.0485,.0485,.072,18,1,true),labelFinish,0,.108,0);
        stationAdd(neck,'Papel laminado no gargalo',stationLathe([[.019,.232],[.020,.269],[.023,.281],[.023,.298],[0,.298]],14),foil);
      }
      const ice=[];
      for(let i=0;i<12;i++){
        const a=2*PI*i/12,r=.059+(i%2)*.018;
        ice.push([Math.cos(a)*r,.169+(i%3)*.017,Math.sin(a)*r,i*.61,[.021,.025,.022],i*.27]);
      }
      K.inst(new T.BoxGeometry(2,2,2),gareGlass(0xc0d7e4,.51),ice,{parent:bucket,cast:false}).name='Doze pedras de gelo no balde';
      const trays=K.juntar([
        [stationPanel(.556,.044,.503,.073),0xaaa294],
        [stationPanel(.526,.016,.460,.047).translate(0,.019,0),0x8f8592],
      ]);
      stationAdd(trolley,'Bandeja ovalada das taças',trays,rollingSteel,.333,.936,0);
      const cups=[];
      for(let layer=0;layer<3;layer++){
        const n=3-layer;
        for(let i=0;i<n;i++)for(let j=0;j<n;j++){
          cups.push([.333+(i-(n-1)*.5)*.137,.954+layer*.137,(j-(n-1)*.5)*.137]);
        }
      }
      const coupe=stationLathe([[0,.006],[.037,.005],[.042,.012],[.015,.018],[.008,.024],
        [.007,.084],[.015,.092],[.034,.099],[.055,.112],[.065,.133],[.063,.139],[.057,.137],
        [.052,.119],[.037,.108],[.016,.100],[0,.097]],18);
      const liquid=stationLathe([[0,.107],[.025,.110],[.046,.120],[.055,.128],[0,.128]],18);
      const fineGlass=gareGlass(0xdfd5ca,.34);
      K.inst(coupe,fineGlass,cups,{parent:trolley,cast:false}).name='Quatorze taças rasas com borda e haste';
      K.inst(liquid,new T.MeshStandardMaterial({color:0xdfb16e,opacity:.58,transparent:true,depthWrite:false,
        roughness:.26,emissive:0xa66e38,emissiveIntensity:.27}),cups,{parent:trolley,cast:false}).name='Champanhe dourado dentro das taças';
      K.col(cx-.75,cz-.4,cx+.75,cz+.4);
      [[1.7,-.75],[2.5,-.75],[3.3,-.75],[3.4,-2.3]].forEach(([x,z])=>K.slot(x,z,cx,cz,'bar'));
    }
    const lampost=(x,z,light)=>{
      const g=stationPart('Poste duplo de iluminação da plataforma',x,0,z);
      const casting=[
        [stationLathe([[0,0],[.216,0],[.216,.071],[.194,.100],[.178,.123],[.169,.244],[.141,.294],
          [.122,.362],[.092,.462],[.083,.570],[.061,.741],[.059,2.77],[.078,2.862],
          [.096,2.927],[.078,2.967],[0,2.987]],18),0x46534f],
        [stationLathe([[0,2.968],[.088,2.968],[.068,3.025],[.049,3.074],[.025,3.108],[0,3.126]],15),0xa58963],
        [new T.SphereGeometry(.053,12,8).scale(.92,1.17,.92).translate(0,3.141,0),0xb99564],
      ];
      for(let i=0;i<8;i++){
        const a=i*PI/4;
        casting.push([stationPanel(.041,.942,.026,.007).translate(0,1.077,.065).rotateY(a),0x697775]);
        casting.push([new T.CylinderGeometry(.021,.025,.040,6).translate(.169*Math.cos(a),.094,.169*Math.sin(a)),0xb09879]);
      }
      for(const y of [.40,1.595,2.789]){
        casting.push([new T.TorusGeometry(y<.5?.108:.067,.016,6,18).rotateX(PI/2).translate(0,y,0),0xa68a67]);
      }
      for(const side of [-1,1]){
        const curve=new T.CatmullRomCurve3([[0,2.908,0],[side*.151,3.052,0],[side*.328,3.082,0],
          [side*.427,2.992,0],[side*.427,2.927,0]].map(node=>new T.Vector3(...node)));
        casting.push([new T.TubeGeometry(curve,16,.024,8,false),0x53605a],
          [stationRod([side*.073,2.83,0],[side*.315,3.035,0],.015,7),0x776c65],
          [new T.TorusGeometry(.061,.011,5,12).translate(side*.10,2.926,0),0x8b785e]);
      }
      stationMerge(g,'Pedestal canelado e braços curvos do poste',casting,gareIron);
      const shell=stationLathe([[0,0],[.078,0],[.121,.055],[.147,.120],[.153,.185],[.132,.245],
        [.093,.286],[.071,.311],[0,.316]],20);
      const roof=stationLathe([[.094,.285],[.149,.284],[.162,.303],[.153,.323],[.093,.354],
        [.061,.373],[.063,.405],[0,.408]],18);
      const opal=K.glow(0xffdcb0,1.25);
      for(const side of [-1,1]){
        const head=stationPart('Lampião pendente de vidro opalino',side*.427,2.562,0,0,g);
        stationAdd(head,'Casca de vidro opalino',shell,opal);
        stationAdd(head,'Cúpula e presilha de ferro',roof,ironG);
        stationAdd(head,'Anel de latão do globo',new T.TorusGeometry(.145,.012,6,20).rotateX(PI/2),gareGold,0,.284,0);
        K.halo(0,.160,0,.67,0xffc078,.33,head);
      }
      K.pool(x,z,2.2,0xffb060,.32);
      if(light)K.plight(x,2.8,z,0xffc888,1.2,8);
      K.colR(x,z,.18);
    };
    lampost(-6.6,-4.4,true);lampost(4.4,-4.6,true);lampost(-.4,4,true);
    lampost(-11.4,3.6,false);lampost(8.3,3.4,false);lampost(13.6,-4.9,false);
    // Palmeiras de salão, com vasos vazados, frondes pinadas e folhas arqueadas.
    {
      const potFinish=K.mat(0x4d6960,{roughness:.58,metalness:.41,emissive:0x3a5b51,emissiveIntensity:.47});
      const soilFinish=K.mat(0x5b4640,{roughness:1,emissive:0x48342d,emissiveIntensity:.32});
      const plantWood=K.vcol({roughness:.84,emissive:0x4b3d32,emissiveIntensity:.48});
      const foliage=K.vcol({side:T.DoubleSide,roughness:.64,emissive:0x31462a,emissiveIntensity:.43});
      const urn=stationLathe([[0,0],[.183,0],[.203,.034],[.201,.074],[.168,.094],[.187,.111],
        [.246,.122],[.263,.155],[.284,.263],[.300,.374],[.309,.398],[.328,.404],
        [.337,.425],[.333,.456],[.312,.471],[.286,.464],[.276,.435],[.274,.397],
        [.261,.355],[.186,.105],[0,.10]],24);
      const dirt=stationLathe([[0,.409],[.087,.403],[.161,.410],[.213,.418],[.267,.407],[.283,.406]],20);
      const foot=new T.TorusGeometry(.196,.018,7,22).rotateX(PI/2).translate(0,.068,0);
      const rim=new T.TorusGeometry(.324,.012,7,24).rotateX(PI/2).translate(0,.457,0);
      const rings=K.juntar([[foot,0x9e876b],[rim,0xaa9272]]);
      const ribSeed=stationPanel(.035,.169,.021,.009).rotateX(.193).translate(0,.27,.280);
      const flutes=K.juntar(Array.from({length:18},(_,i)=>[
        ribSeed.clone().rotateY(i*2*PI/18),i%2?0x627d6e:0x729083]));
      const stem=new T.CatmullRomCurve3([[0,.411,0],[.023,.76,-.016],[.067,1.109,-.026],
        [.096,1.39,-.037],[.111,1.566,-.019]].map(p=>new T.Vector3(...p)));
      const scars=[[new T.TubeGeometry(stem,12,.045,8,false),0x67523d]];
      for(let i=0;i<14;i++){
        const u=(i+.5)/14,p=stem.getPointAt(u),tangent=stem.getTangentAt(u);
        const flake=new T.ConeGeometry(.05-.012*u,.095,7,1,true);
        const q=new T.Quaternion().setFromUnitVectors(UP,tangent);
        flake.applyMatrix4(new T.Matrix4().makeRotationFromQuaternion(q)).translate(p.x,p.y,p.z);
        scars.push([flake,i%3===0?0xb09669:0x7f684b]);
      }
      const trunk=K.juntar(scars);
      const blades=[],distantBlades=[],veins=[];
      const path=(t,outer)=>new T.Vector3((outer?1.10:.84)*t,
        .28*Math.sin(t*PI*.88)+(outer?-.351:.443)*t*t,.038*Math.sin(t*PI));
      const lamina=(a,b,halfWidth,roll,segments)=>{
        const across=new T.Vector3(0,.60,-.80);
        const p=[],f=[];
        for(let j=0;j<=segments;j++){
          const t=j/segments,point=a.clone().lerp(b,t);
          point.y+=.077*Math.sin(t*PI)-.038*t*t;
          const width=halfWidth*Math.max(.038,Math.sin(t*PI)**.7);
          for(const side of [-1,0,1]){
            const sample=point.clone().addScaledVector(across,side*width);
            sample.y+=side*roll*width+.01*Math.sin(t*PI)*(side===0?1:0);
            p.push(...sample.toArray());
          }
          const k=3*j;
          if(j)f.push(k-3,k,k-2,k-2,k,k+1,k-2,k+1,k-1,k-1,k+1,k+2);
        }
        const g=new T.BufferGeometry();
        g.setAttribute('position',new T.Float32BufferAttribute(p,3));
        g.setIndex(f);g.computeVertexNormals();
        return g;
      };
      for(let f=0;f<11;f++){
        const outer=f<7,spin=f*2.399963,shaft=[];
        for(let i=0;i<=10;i++)shaft.push(path(i/10,outer));
        const curve=new T.CatmullRomCurve3(shaft);
        veins.push([new T.TubeGeometry(curve,16,outer?.010:.007,6,false).rotateY(spin),f%2?0x69884b:0x839253]);
        const n=outer?12:9;
        for(let i=0;i<n;i++){
          const t=(i+.95)/(n+1),anchor=path(t,outer),flare=Math.sin(t*PI)**.69*(outer?.315:.227);
          for(const side of [-1,1]){
            const base=anchor.clone();base.z+=side*.014;
            const end=base.clone().add(new T.Vector3(.115+.101*t,-.105*flare-.08*t,side*flare));
            const width=.020+.014*(1-t), roll=side*.38;
            const color=[0x4e7b43,0x5f8a46,0x789a4c,0x3e693e][(f+i+(side+1)/2)%4];
            blades.push([lamina(base,end,width,roll,5).rotateY(spin),color]);
            distantBlades.push([lamina(base,end,width,roll,2).rotateY(spin),color]);
          }
        }
      }
      const leafGeo=K.juntar(blades),distantLeafGeo=K.juntar(distantBlades),veinGeo=K.juntar(veins);
      for(const [x,z] of [[-13.8,5],[13.9,2.3],[-3.2,5.4],[3,5.4]]){
        const plant=stationPart('Palmeira de salão em vaso de ferro',x,0,z,R()*6);
        plant.scale.setScalar(.9);
        stationAdd(plant,'Vaso vazado de ferro com pé e lábio torneados',urn,potFinish);
        stationAdd(plant,'Terra côncava abaixo da boca do vaso',dirt,soilFinish);
        stationAdd(plant,'Aros curvos de bronze no vaso',rings,gareIron);
        stationAdd(plant,'Dezoito nervuras do vaso de ferro',flutes,gareIron);
        stationAdd(plant,'Tronco curvo com cicatrizes das folhas',trunk,plantWood);
        const crown=stationPart('Copa de onze frondes de palmeira',.111,1.55,-.019,0,plant);
        // Mantém as hastes e os folíolos unidos durante a oscilação suave.
        stationAdd(crown,'Ráquis curvas das onze frondes',veinGeo,foliage);
        const leaves=new T.LOD();
        crown.add(leaves);
        leaves.name='Detalhe da copa conforme a ampliação';
        const close=stationAdd(leaves,'Folíolos com nervuras e flecha',leafGeo,foliage);
        const far=stationAdd(leaves,'Os mesmos folíolos em baixa subdivisão',distantLeafGeo,foliage);
        leaves.addLevel(close,0);leaves.addLevel(far,1);
        far.visible=false;
        const eye=new T.Vector3();
        leaves.update=camera=>{
          eye.setFromMatrixPosition(leaves.matrixWorld).applyMatrix4(camera.matrixWorldInverse);
          const height=camera.isOrthographicCamera?(camera.top-camera.bottom)/camera.zoom:
            2*Math.max(.06,-eye.z)*Math.tan(camera.fov*PI/360)/camera.zoom;
          close.visible=height<15.5;
          far.visible=!close.visible;
        };
        const phase=x*.22+z*.12;
        K.tick((dt,t)=>{crown.rotation.z=.016*Math.sin(t*.81+phase);});
        K.colR(x,z,.3*.9);
      }
    }

    // Passarela elevada, com piso vazado, treliças e placas esmaltadas.
    const Y1=3.6,BZ0=6.6,BZ1=8.0;
    {
      const bridge=stationPart('Passarela de ferro da plataforma');
      const bridgeMetal=K.vcol({roughness:.62,metalness:.38,emissive:0x3e4449,emissiveIntensity:.46});
      const bridgeBrass=K.vcol({roughness:.54,metalness:.49,emissive:0x765239,emissiveIntensity:.43});
      const painted=0x3f5553,worn=0x666b6a,trim=0xbd935d,rivet=0x9c8473;
      const deckPanel=(width,length)=>{
        const grid=[];
        const across=Math.ceil(width/.174),along=Math.ceil(length/.151);
        for(let i=0;i<=across;i++){
          const x=(i/across-.5)*(width-.051);
          grid.push([gareWallBand(.036,.068,length).translate(x,-.034,0),i%3===0?worn:painted]);
        }
        for(let i=0;i<=along;i++){
          const z=(i/along-.5)*(length-.045);
          grid.push([gareWallBand(width,.042,.036).translate(0,-.024,z),i%4===0?0x66716f:0x4d5c5e]);
        }
        for(const x of [-width*.47,width*.47])for(const z of [-length*.44,length*.44]){
          grid.push([new T.CylinderGeometry(.024,.026,.016,6).translate(x,.006,z),rivet]);
        }
        return K.juntar(grid);
      };
      const span=16,width=27.2/span;
      const mainDeck=K.inst(deckPanel(width,1.4),bridgeMetal,Array.from({length:span},(_,i)=>
        [-13.6+(i+.5)*width,Y1,7.3]),{parent:bridge,cast:false});
      mainDeck.name='Dezesseis painéis gradeados do piso';
      stationAdd(bridge,'Patamar em grelha na saída da escada',deckPanel(1.2,1.4),bridgeMetal,-13.0,Y1,8.7);
      const under=[],gussets=[];
      for(const z of [BZ0,BZ1]){
        for(const [y,w,h] of [[Y1-.045,.147,.086],[Y1-.53,.11,.08]]){
          under.push([gareWallBand(27.2,h,w).translate(0,y,z),painted],
            [gareWallBand(27.2,.027,w+.05).translate(0,y+.039,z),worn]);
        }
        for(let i=0;i<span;i++){
          const a=-13.6+i*width,b=a+width;
          under.push([gareLine([a,Y1-.50,z],[b,Y1-.070,z],.046,.065),painted],
            [gareLine([a,Y1-.079,z+.028],[b,Y1-.495,z+.028],.037,.061),0x58635d]);
          for(const x of [a,b]){
            gussets.push([stationPanel(.16,.11,.054,.019).translate(x,Y1-.074,z+.074),0x6f6969],
              [stationPanel(.16,.11,.052,.019).translate(x,Y1-.514,z+.074),0x6f6969]);
            for(const yy of [Y1-.061,Y1-.512])gussets.push([flushBolt(x,yy,z+.111,.021),rivet]);
          }
        }
      }
      for(let i=0;i<=span;i++)under.push([gareWallBand(.097,.143,1.36).translate(-13.6+i*width,Y1-.22,7.3),0x535d59]);
      stationMerge(bridge,'Banzo duplo e travessas da treliça da passarela',under,bridgeMetal);
      stationMerge(bridge,'Chapas de nó e rebites da passarela',gussets,bridgeBrass);

      const railingBase=[
        [gareWallBand(.082,.98,.103).translate(-.461,.492,0),painted],
        [gareWallBand(.082,.98,.103).translate(.461,.492,0),painted],
        [gareWallBand(.95,.052,.077).translate(0,.083,0),0x64716c],
        [gareWallBand(1,.049,.072).translate(0,.700,0),painted],
        [gareWallBand(.06,.872,.070).translate(0,.51,0),painted],
        [new T.TorusGeometry(.338,.023,6,16,PI).translate(0,.321,0),0x536359],
      ];
      const bushing=[
        [railAxle(.066,.091,12).translate(0,.700,0),trim],
        [railAxle(.043,.104,10).translate(0,.699,0),0xd1aa6d],
        [stationPanel(.161,.073,.138,.023).translate(-.465,.042,0),0x80766a],
        [stationPanel(.161,.073,.138,.023).translate(.465,.042,0),0x80766a],
      ];
      const railingGeo=K.juntar(railingBase),bushingGeo=K.juntar(bushing);
      const railing=(x0,z0,x1,z1)=>{
        const length=Math.hypot(x1-x0,z1-z0),yaw=Math.atan2(z0-z1,x1-x0);
        const run=stationPart('Trecho de guarda-corpo com arcos',x0,Y1,z0,yaw,bridge);
        const count=Math.ceil(length/.92),step=length/count;
        const positions=Array.from({length:count},(_,i)=>[(i+.5)*step,0,0,0,[step,1,1]]);
        K.inst(railingGeo,bridgeMetal,positions,{parent:run,cast:false}).name='Arcos e montantes vazados do guarda-corpo';
        K.inst(bushingGeo,bridgeBrass,positions,{parent:run,cast:false}).name='Rosetas e sapatas do guarda-corpo';
        stationAdd(run,'Corrimão boleado de latão',stationPanel(length,.069,.104,.027),gareGold,length*.5,.996,0);
      };
      railing(-13.6,BZ0,13.6,BZ0);railing(-12.4,BZ1,13.6,BZ1);
      railing(-13.6,BZ0,-13.6,9.4);railing(-13.6,9.4,-12.4,9.4);railing(13.6,BZ0,13.6,BZ1);
      K.col(-12.4,BZ1,13.6,9.4,1);
      const supports=[];
      for(const x of [-13.4,-4.5,4.5,13.4])for(const z of [BZ0+.15,BZ1-.15])supports.push([x,z,3.04]);
      supports.push([-13.4,9.25,Y1],[-12.55,9.25,Y1]);
      for(const [x,z,height] of supports){
        const support=stationPart('Pilar moldado da passarela',x,0,z,0,bridge);
        const detail=[
          [stationLathe([[0,0],[.171,0],[.17,.104],[.143,.166],[.12,.306],[.106,.485],[.090,height-.30],
            [.103,height-.168],[.154,height-.055],[.154,height],[0,height]],14),painted],
          [stationPanel(.33,.145,.34,.039).translate(0,.079,0),0x6a605c],
          [stationPanel(.29,.084,.31,.024).translate(0,height-.044,0),0xa68264],
        ];
        for(const s of [-1,1]){
          detail.push([gareLine([s*.05,height-.51,0],[s*.32,height-.078,0],.039,.068),worn],
            [new T.CylinderGeometry(.022,.024,.041,6).translate(s*.107,.164,.115),rivet]);
        }
        stationMerge(support,'Coluna torneada, base e capitel',detail,bridgeMetal);
        K.colR(x,z,.16);
      }

      const sx0=-12.4,sx1=-6.0,steps=18,run=(sx1-sx0)/steps;
      const stair=stationPart('Escada rebitada da passarela',0,0,0,0,bridge);
      const treads=Array.from({length:steps},(_,i)=>[sx0+(i+.5)*run,Y1-(i+1)*(Y1/steps)+.02,8.75]);
      K.inst(deckPanel(run+.026,1.15),bridgeMetal,treads,{parent:stair,cast:false}).name='Dezoito degraus de ferro vazados';
      const stairs=[],tips=[];
      for(const z of [8.15,9.35]){
        stairs.push([gareLine([sx0,Y1-.121,z],[sx1,-.121,z],.123,.105),painted],
          [gareLine([sx0,Y1-.218,z],[sx1,-.218,z],.080,.089),0x645d61]);
        tips.push([stationRod([sx0,Y1+.96,z],[sx1,.96,z],.045,9),trim]);
        for(let i=0;i<=9;i++){
          const u=i/9,x=T.MathUtils.lerp(sx0,sx1,u),y=Y1*(1-u);
          stairs.push([gareWallBand(.056,.985,.059).translate(x,y+.49,z),painted]);
          tips.push([flushBolt(x,y+.216,z+.045,.022),rivet]);
        }
        for(let i=1;i<=8;i++){
          const a=(i-1)/8,b=i/8,xa=T.MathUtils.lerp(sx0,sx1,a),xb=T.MathUtils.lerp(sx0,sx1,b);
          stairs.push([gareLine([xa,Y1*(1-a)+.219,z],[xb,Y1*(1-b)+.533,z],.023,.033),worn]);
        }
      }
      stationMerge(stair,'Longarinas diagonais e guarda-corpo da escada',stairs,bridgeMetal);
      stationMerge(stair,'Corrimãos e rebites de latão da escada',tips,bridgeBrass);
      K.col(-12.4,8.12,-6.0,9.38);

      const makeSign=(x,text,bg)=>{
        const mount=stationPart('Suporte suspenso '+text,x,Y1-.60,BZ1+.04,0,bridge);
        for(const side of [-1,1]){
          const xx=side*.73;
          stationAdd(mount,'Gancho torcido da placa',new T.TorusGeometry(.042,.011,6,12).rotateY(PI/2),
            gareGold,xx,.113,0);
          stationAdd(mount,'Haste articulada da placa',stationRod([xx,-.167,0],[xx,.091,0],.014),ironG);
        }
        const blade=stationPart('Placa de destino '+text,0,-.25,0,0,mount);
        stationAdd(blade,'Chapa esmaltada com dobra nas bordas',stationPanel(1.92,.496,.054,.054),
          K.mat(0x63555c,{roughness:.54,metalness:.46,emissive:0x4c3c3d,emissiveIntensity:.20}));
        const paint=enamel(text,512,128,bg);
        const material=K.texMat(paint,{roughness:.34,emissiveMap:paint,emissive:0xffffff,emissiveIntensity:.30});
        const flat=new T.PlaneGeometry(1.846,.435);
        for(const side of [-1,1])stationAdd(blade,'Leitura esmaltada nos dois lados',flat,material,0,0,side*.034,{ry:side<0?PI:0});
        const top=[];
        for(const xx of [-.781,.781])for(const y of [-.167,.167])top.push([flushBolt(xx,y,.042,.019,.024),trim]);
        stationMerge(blade,'Fixadores de latão da placa',top,bridgeBrass);
        return {mount,blade};
      };
      makeSign(-3,'PARIS','#1b3a8a');makeSign(1,'VENEZA','#1b3a8a');
      const ist=makeSign(5,'ISTAMBUL','#8a1a1a');
      makeSign(9.4,'SAÍDA ›','#2c6e49');
      let revision=0;
      const finish=flipped=>{
        revision++;
        ist.blade.rotation.set(0,0,flipped?PI:0);
        ist.blade.userData.virada=flipped;
      };
      finish(false);
      K.tick((_,t)=>{ist.mount.rotation.x=Math.sin(t*1.3)*.029;});
      K.tell('placa',live=>{
        if(!live){finish(true);return;}
        finish(false);
        const request=revision;
        K.anim(1.20,(e,u)=>{
          if(request!==revision)return;
          if(u>=1){finish(true);return;}
          ist.blade.rotation.z=PI*e;
          ist.blade.rotation.x=.60*Math.sin(PI*e);
        });
      },()=>finish(false));

      const cage=K.juntar([
        [new T.CylinderGeometry(.007,.18,.127,4,1,false,PI/4).translate(0,.182,0),0x535057],
        [new T.CylinderGeometry(.127,.082,.045,4,1,false,PI/4).translate(0,-.151,0),0x685b55],
      ]);
      for(const x of [-9,0,9]){
        const lamp=stationPart('Lampião quadrado de vidro da passarela',x,Y1+1.92,BZ0,0,bridge);
        stationAdd(lamp,'Capuz e sapata do lampião',cage,bridgeMetal);
        for(const side of [-1,1])for(const sideZ of [-1,1])
          stationAdd(lamp,'Montante de bronze do lampião',gareLine([side*.071,-.129,sideZ*.071],
            [side*.109,.135,sideZ*.109],.018,.021),gareGold);
        const shell=new T.CylinderGeometry(.152,.099,.255,4,1,true,PI/4);
        stationAdd(lamp,'Quatro vidros do lampião',shell,gareGlass(0xd7c2a9,.34));
        stationAdd(lamp,'Bulbo quente dentro do lampião',new T.SphereGeometry(.082,14,8).scale(.70,1.35,.70),K.glow(0xffd7a0,1.63));
        stationAdd(lamp,'Pé do lampião',stationRod([0,-.19,0],[0,-.918,0],.031,10),ironG);
        K.pool(x,7.3,1.4,0xffb060,.30,Y1+.02);
      }
      K.plight(0,Y1+1.8,7.3,0xffc888,1,9);
      [-11,-8,-5.5,-2,1.5,7.5,10.5].forEach(x=>K.slot(x,6.95,x,2,'view',1));
      [-9.5,3.0,12.0].forEach(x=>K.slot(x,7.65,x,14,'view',1));
      [[-6.8,7.3],[-6.0,7.3],[11.6,7.3],[12.4,7.3]].forEach(([x,z],k)=>K.slot(x,z,x+(k%2?-1:1),z,'talk',1));
    }

    // Rua lateral, rampa e equipamentos do pátio de manobras.
    {
      const brick=K.texMat(brickTex([1,1]),{relief:.36,roughness:.9,emissive:0x4b343a,emissiveIntensity:.32});
      const brickBox=(width,height,depth)=>{
        const geometry=new T.BoxGeometry(width,height,depth),uv=geometry.attributes.uv;
        const sizes=[[depth,height],[depth,height],[width,depth],[width,depth],[width,height],[width,height]];
        sizes.forEach(([across,up],face)=>{
          for(let i=face*4;i<(face+1)*4;i++)uv.setXY(i,uv.getX(i)*across/2.24,uv.getY(i)*up/1.69);
        });
        return geometry;
      };
      const perimeterIron=K.mat(0x343a43,{roughness:.57,metalness:.49,emissive:0x303644,emissiveIntensity:.4});
      const pavement=K.mat(0x595763,{roughness:.91,emissive:0x303345,emissiveIntensity:.32});
      const pillarMasonry=K.mat(0x988474,{roughness:.89,emissive:0x63504b,emissiveIntensity:.3});
      const pearl=K.mat(0xffdcad,{roughness:.38,emissive:0xffad64,emissiveIntensity:1.5});
      const perimeterLamp=(name,x,y,z,h,pool)=>{
        const lamp=stationPart(name,x,y,z);
        const profile=[[0,0],[.155,0],[.164,.055],[.144,.085],[.106,.12],[.091,.29],
          [.111,.31],[.066,.38],[.048,h-.201],[.075,h-.117],[.11,h-.083],[.11,h],[0,h]];
        stationAdd(lamp,'Fuste de ferro fundido com pedestal',stationLathe(profile,14),perimeterIron);
        const diameter=.172,bulb=.34;
        const glass=stationLathe([[0,0],[.107,0],[.139,.056],[diameter,.245],[.116,bulb],[0,bulb]],6)
          .translate(0,h,0);
        stationAdd(lamp,'Vidro opalino facetado',glass,pearl);
        const frame=[[stationLathe([[0,0],[.179,0],[.172,.034],[.113,.070],[.036,.139],
          [.048,.158],[.025,.205],[0,.222]],12).translate(0,h+bulb-.012,0),0x474851]];
        for(let i=0;i<6;i++){
          const a=i*PI/3,s=Math.sin(a),c=Math.cos(a);
          frame.push([stationRod([.112*s,h,.112*c],[diameter*s,h+.245,diameter*c],.012),0x47444a],
            [stationRod([diameter*s,h+.245,diameter*c],[.119*s,h+bulb,.119*c],.010),0x47444a]);
        }
        stationMerge(lamp,'Aros e cúpula do lampião',frame,gareIron);
        K.pool(x,z,pool,0xffb060,.3,y+.024);
      };
      const fence=stationPart('Mureta de alvenaria e gradil de ferro',-14.95,0,.3);
      stationAdd(fence,'Pano de tijolo aparente da mureta',brickBox(.47,1.31,19.4),brick,0,.353,0);
      const cap=stationPanel(.593,.102,.715,.022);
      K.inst(cap,stoneM,Array.from({length:27},(_,i)=>[0,1.043,(i-13)*.721]),
        {parent:fence,cast:false}).name='Capeamento da mureta em peças de pedra';
      const fenceBars=[];
      for(const y of [1.14,1.711]){
        fenceBars.push([stationPanel(.055,.041,19.42,.011).translate(0,y,0),0x53515a]);
      }
      for(let i=0;i<60;i++){
        const z=(i-29.5)*.322;
        fenceBars.push([new T.BoxGeometry(.027,.59,.029).translate(0,1.407,z),0x494852],
          [new T.OctahedronGeometry(.055).scale(.53,1.4,.59).translate(0,1.77,z),0x59565c]);
      }
      for(const z of [-9.66,-6.44,-3.22,0,3.22,6.44,9.66]){
        fenceBars.push([stationPanel(.105,.749,.105,.016).translate(0,1.47,z),0x55565e],
          [new T.SphereGeometry(.067,9,6).translate(0,1.874,z),0x655f60]);
      }
      stationMerge(fence,'Travessas, lanças e pilaretes do gradil',fenceBars,gareIron);

      const road=stationPart('Calçamento e sarjetas da rua lateral');
      const cobbleR=K.rng(73648),cobble=K.canvasTex(256,256,(ctx,w,h)=>{
        ctx.fillStyle='#161826';ctx.fillRect(0,0,w,h);
        for(let j=0;j<16;j++)for(let i=-1;i<24;i++){
          const x=i*12+(j%2)*6,y=j*16,shade=31+Math.floor(cobbleR()*20);
          ctx.fillStyle=`rgb(${shade},${shade+2},${shade+9})`;
          ctx.beginPath();ctx.moveTo(x+2,y+1);ctx.lineTo(x+10,y+2);ctx.lineTo(x+11,y+12);
          ctx.lineTo(x+8,y+15);ctx.lineTo(x+1,y+13);ctx.closePath();ctx.fill();
        }
      },[5,11]);
      K.floor(-29,-20,-15,20,cobble,{y:-.30,parent:road,m:{relief:.55,roughness:.74,
        emissive:0x292939,emissiveIntensity:.26}}).name='Paralelepípedos intercalados da rua';
      for(const x of [-27.6,-16.21]){
        stationAdd(road,'Faixa de passeio',new T.BoxGeometry(1.55,.114,40),pavement,x,-.239,0);
        const curb=x< -20?x+.81:x-.81;
        K.inst(stationPanel(.186,.141,.575,.02),pillarMasonry,
          Array.from({length:68},(_,i)=>[curb,-.239,(i-33.5)*.586]),
          {parent:road,cast:false}).name='Guias de granito da sarjeta';
        const inlets=[];
        for(const z of [-10,0,9]){
          inlets.push([stationPanel(.309,.018,.494,.024).translate(curb+(x< -20?.21:-.21),-.291,z),0x202331]);
          const cx=curb+(x< -20?.21:-.21);
          for(let i=0;i<7;i++)inlets.push([new T.BoxGeometry(.253,.017,.018).translate(cx,-.276,z+(i-3)*.059),0x5d5d68]);
        }
        stationMerge(road,'Três grelhas de escoamento em ferro',inlets,gareIron);
      }
      for(const z of [-8,2,10])perimeterLamp('Lampião da rua lateral',-16.23,-.182,z,2.74,2);
      for(let x=-24;x<=24;x+=8)perimeterLamp('Lampião da plataforma-ilha',x,0,15.2,2.52,1.6);

      const houseLights=facadeLights(6,3,.5);
      const house=stationPart('Edifício de esquina da rua lateral',-29,0,-10);
      stationAdd(house,'Embasamento do edifício',new T.BoxGeometry(8.15,.48,14.17),pillarMasonry,0,-.065,0);
      stationAdd(house,'Alvenaria recuada da moradia',brickBox(7.77,6.64,13.78),brick,0,3.48,0);
      const trim=[];
      for(const y of [.52,2.47,4.5,6.69]){
        trim.push([stationPanel(8.19,.14,14.17,.027).translate(0,y,0),0xa8816f]);
      }
      const facade=(side,lights)=>{
        const wall=stationPart('Caixilharia e cantaria da moradia',side?3.91:0,0,side?0:6.92,side?PI/2:0,house);
        const n=side?6:3,pitch=side?2.13:2.18,frames=[],panel=new T.PlaneGeometry(.84,1.24);
        for(let i=0;i<n;i++)for(let j=0;j<3;j++){
          const x=(i-(n-1)*.5)*pitch,y=1.51+j*2.01,color=lights[i][2-j];
          const glassFinish=color?K.glow(color,.46):K.mat(0x232a38,{roughness:.55,metalness:.13});
          stationAdd(wall,'Vidraça encaixada no caixilho da moradia',panel,glassFinish,x,y,.025);
          frames.push([stationPanel(1.08,.121,.153,.023).translate(x,y-.68,.065),0xb5937e],
            [stationPanel(1.13,.176,.137,.032).translate(x,y+.687,.063),0xc49d84],
            [new T.BoxGeometry(.866,.038,.062).translate(x,y-.19,.055),0x56484a],
            [new T.BoxGeometry(.042,1.233,.062).translate(x,y,.055),0x56484a]);
          for(const s of [-1,1])frames.push(
            [stationPanel(.094,1.349,.139,.015).translate(x+s*.469,y,.062),0xbb937d],
            [stationPanel(.282,1.27,.067,.015).translate(x+s*.679,y,.039),0x504451]);
        }
        stationMerge(wall,'Peitoris, vergas e portadas em relevo',frames,gareStone);
      };
      facade(false,houseLights);facade(true,houseLights);
      const houseRoof=stationLathe([[.98,0],[1,.09],[.89,.17],[.73,1.12],[0,1.12]],4)
        .rotateY(PI/4).scale(6.04,1,10.38);
      stationAdd(house,'Cobertura de ardósia de quatro águas',houseRoof,
        K.mat(0x4a4855,{roughness:.82,emissive:0x353144,emissiveIntensity:.30}),0,6.69,0);
      trim.push([stationPanel(.79,1.17,.88,.03).translate(1.56,7.83,-2.56),0x976d5d],
        [stationPanel(.94,.17,1.02,.028).translate(1.56,8.40,-2.56),0xac8875]);
      stationMerge(house,'Cornijas horizontais e chaminé da moradia',trim,gareStone);

      for(const side of [-1,1]){
        const base=side<0?-.30:-1.08;
        const footing=stationPart('Sapata de apoio externo da marquise',side*21,base,-9.15);
        stationAdd(footing,'Cantaria sob o pé da coluna',stationPanel(.96,-base,.95,.047),pillarMasonry,0,-base*.5,0);
        stationAdd(footing,'Degrau da fundação',stationPanel(1.18,.16,1.15,.039),pillarMasonry,0,.08,0);
      }
      // Táxis de época com cabine envidraçada, para-lamas separados e faróis em concha.
      const taxiTire=K.juntar([
        [stationLathe([[.230,-.104],[.286,-.111],[.321,-.084],[.334,-.058],[.335,.054],
          [.32,.081],[.280,.112],[.228,.106],[.230,-.104]],28).rotateZ(PI/2),0x363239],
        [railBar(.235,.129,22),0x5e5558],
        [railBar(.060,.211,14),0x9c8674],
        [new T.TorusGeometry(.213,.014,6,24).rotateY(PI/2).translate(.066,0,0),0x8c7770],
        [new T.TorusGeometry(.213,.014,6,24).rotateY(PI/2).translate(-.066,0,0),0x8c7770],
        ...Array.from({length:10},(_,i)=>[
          stationPanel(.042,.165,.043,.008).translate(.078,.124,0).rotateX(i*PI/5),0x78676a]),
      ]);
      const taxiTrim=K.vcol({roughness:.47,metalness:.43,emissive:0x625449,emissiveIntensity:.38});
      const taxiRubber=K.vcol({roughness:.67,metalness:.18,emissive:0x4e4650,emissiveIntensity:.36});
      const taxiGlass=gareGlass(0xc4cfda,.27);
      const taxi=(name,x,z,color,plateText)=>{
        const g=stationPart(name,x,-.30,z,.05);
        const blackPaint=0x3e3b44,trim=0x9f8172,chrome=0xb7a4a0;
        const coach=[
          [stationPanel(1.471,.246,3.86,.083).translate(0,.515,-.039),blackPaint],
          [stationPanel(1.566,.343,2.672,.117).translate(0,.741,-.665),color],
          [railRoof(1.73,1.497,.171,.081).rotateY(PI/2).translate(0,1.645,-.707),blackPaint],
          [stationPanel(1.489,.116,1.653,.083).translate(0,1.625,-.739),blackPaint],
        ];
        const hood=new T.Shape();
        hood.moveTo(-1.763,.681);hood.lineTo(-.399,.681);hood.lineTo(-.485,1.102);
        hood.quadraticCurveTo(-.826,1.125,-1.731,1.025);hood.lineTo(-1.763,.966);hood.closePath();
        coach.push([gareExtrude(hood,1.122).rotateY(PI/2),color]);
        const rearAxle=-1.279,frontAxle=1.281;
        const fenderShape=new T.Shape();
        const a0=.113,a1=PI-.16,outer=.433,inner=.361;
        fenderShape.moveTo(outer*Math.cos(a0),outer*Math.sin(a0));
        for(let i=1;i<=16;i++){
          const a=T.MathUtils.lerp(a0,a1,i/16);
          fenderShape.lineTo(outer*Math.cos(a),outer*Math.sin(a));
        }
        for(let i=16;i>=0;i--){
          const a=T.MathUtils.lerp(a0,a1,i/16);
          fenderShape.lineTo(inner*Math.cos(a),inner*Math.sin(a));
        }
        fenderShape.closePath();
        const fender=gareExtrude(fenderShape,.263).rotateY(PI/2);
        const running=[],frames=[],wheels=[];
        for(const s of [-1,1]){
          for(const zz of [rearAxle,frontAxle]){
            coach.push([fender.clone().translate(s*.702,.329,zz),blackPaint]);
            wheels.push([s*.712,.334,zz,s<0?PI:0]);
          }
          coach.push([stationPanel(.312,.075,1.572,.029).translate(s*.733,.387,-.022),blackPaint],
            [stationPanel(.067,.389,2.198,.047).translate(s*.691,.862,-.488),color]);
          for(const yy of [.714,.959])running.push([stationPanel(.018,.019,2.103,.007).translate(s*.732,yy,-.510),trim]);
          for(const dz of [-1.455,-.69,.237]){
            frames.push([stationPanel(.060,.577,.082,.014).translate(s*.678,1.339,dz),blackPaint]);
          }
          for(const [dz,w] of [[-1.074,.631],[-.188,.789]]){
            stationAdd(g,'Vidro lateral com caixilho',new T.PlaneGeometry(w,.426).rotateY(s*PI/2),taxiGlass,
              s*.687,1.321,dz);
            frames.push([stationPanel(.093,.051,w+.059,.014).translate(s*.683,1.087,dz),blackPaint],
              [stationPanel(.084,.045,w+.059,.014).translate(s*.682,1.548,dz),blackPaint]);
          }
          for(const zz of [-1.029,-.196]){
            running.push([stationRod([s*.748,.906,zz-.082],[s*.749,.906,zz+.083],.016,8),chrome]);
            for(const a of [-.074,.074])running.push([railBar(.027,.034,9).translate(s*.749,.906,zz+a),trim]);
          }
          for(let i=0;i<10;i++)running.push([stationPanel(.027,.108,.018,.004)
            .rotateY(PI/2).translate(s*.570,.900,.845+i*.064),0x53414a]);
          for(let i=0;i<14;i++)running.push([gareWallBand(.201,.013,.024).translate(s*.754,.428,-.639+i*.095),0x898086]);
          running.push([gareWallBand(.095,.032,1.478).translate(s*.826,.428,-.019),chrome]);
        }
        for(const z of [.287,-1.521]){
          const top=z>0?1.580:1.521;
          frames.push([stationPanel(1.278,.072,.073,.028).translate(0,top,z),blackPaint],
            [stationPanel(1.245,.117,.092,.024).translate(0,1.071,z),blackPaint]);
          for(const s of [-1,1])frames.push([stationPanel(.121,.581,.093,.018)
            .translate(s*.614,1.327,z),blackPaint]);
          const screen=new T.PlaneGeometry(1.155,.463);
          stationAdd(g,z>0?'Para-brisa independente':'Vigia traseira envidraçada',screen,taxiGlass,0,1.327,z,{ry:z>0?0:PI});
          if(z>0)frames.push([stationPanel(.027,.485,.052,.008).translate(0,1.333,z),trim],
            [stationRod([-.35,1.403,z+.032],[-.215,1.163,z+.041],.011,7),chrome]);
        }
        stationMerge(g,'Carroceria esmaltada, capô e para-lamas',coach,K.vcol({
          roughness:.42,metalness:.34,emissive:0x655059,emissiveIntensity:.38,
        }));
        stationMerge(g,'Montantes de porta e dos vidros',frames,taxiTrim);
        stationMerge(g,'Estribos, maçanetas e grelhas de ventilação',running,taxiTrim);
        K.inst(taxiTire,taxiRubber,wheels,{parent:g,cast:false}).name='Quatro pneus com calotas raiadas';
        for(const zz of [rearAxle,frontAxle])stationAdd(g,'Eixo transversal dos pneus',railBar(.054,1.38,12),iron,0,.334,zz);
        const cabin=[
          [stationPanel(1.229,.090,1.800,.046).translate(0,.707,-.645),0x584b50],
          [stationPanel(1.195,.205,.355,.075).translate(0,.831,-1.224),0x775747],
          [stationPanel(1.188,.415,.159,.052).rotateX(-.18).translate(0,1.029,-1.386),0x735344],
          [stationPanel(1.191,.196,.306,.061).translate(0,.826,-.343),0x684a46],
          [stationPanel(1.191,.348,.131,.050).rotateX(-.17).translate(0,1.007,-.523),0x73524b],
          [stationPanel(1.18,.164,.143,.021).translate(0,1.124,.223),0x654a43],
          [new T.TorusGeometry(.145,.021,7,20).rotateX(-.49).translate(-.345,1.240,.012),0x635450],
          [stationRod([-.345,1.121,.179],[-.345,1.24,.016],.018,10),0x9c8a75],
        ];
        for(let i=0;i<6;i++)cabin.push([stationPanel(.012,.315,.018,.004).translate(-.487+i*.192,1.036,-1.292),0x87644e]);
        stationMerge(g,'Bancos internos, painel e volante',cabin,taxiTrim);

        const radiator=stationPart('Radiador cromado do automóvel',0,.889,1.789,0,g);
        stationAdd(radiator,'Moldura curva do radiador',stationPanel(.698,.603,.078,.104),steel);
        stationAdd(radiator,'Fundo escuro da grelha',stationPanel(.599,.491,.023,.066),black,0,0,.049);
        const grill=[];
        for(let i=-7;i<=7;i++){
          const xx=i*.036,hh=.419-.082*(i/7)**4;
          grill.push([stationPanel(.012,hh,.020,.005).translate(xx,0,.067),chrome]);
        }
        stationMerge(radiator,'Quinze lâminas do radiador',grill,taxiTrim);
        const bumperC=[
          [stationPanel(1.541,.088,.108,.037).translate(0,.492,1.983),chrome],
          [stationPanel(1.524,.074,.094,.036).translate(0,.524,-2.014),chrome],
        ];
        for(const s of [-1,1])bumperC.push([stationPanel(.072,.155,.117,.026).translate(s*.493,.500,2.024),trim]);
        stationMerge(g,'Para-choques cromados e batentes verticais',bumperC,taxiTrim);
        const cup=stationLathe([[0,-.142],[.087,-.142],[.138,-.08],[.151,.027],
          [.142,.071],[.121,.078],[.123,.031]],22).rotateX(PI/2);
        const lens=new T.SphereGeometry(.124,24,14).scale(1,1,.36);
        for(const s of [-1,1]){
          const light=stationPart('Farol dianteiro com aro e lente',s*.558,.910,1.656,0,g);
          stationAdd(light,'Carcaça do farol',cup,steel);
          stationAdd(light,'Lente abaulada do farol',lens,K.glow(0xffddb0,1.38),0,0,.064);
          stationAdd(light,'Aro do farol',new T.TorusGeometry(.127,.014,6,24),gareGold,0,0,.078);
          K.halo(0,0,.133,.52,0xffd991,.36,light);
          stationAdd(g,'Lanterna traseira de rubi',new T.SphereGeometry(.055,12,8).scale(1,.83,.43),
            K.glow(0xa43d35,1.18),s*.532,.731,-1.995);
        }
        const label=stationPart('Letreiro de táxi sobre a cabine',.057,1.784,-.404,0,g);
        stationAdd(label,'Caixa esmaltada do letreiro',stationPanel(.366,.149,.123,.036),gareGold);
        for(const side of [-1,1])K.sign('TAXI',.287,.107,0,0,side*.068,{parent:label,ry:side<0?PI:0,
          w:256,h:106,bg:'#5a4844',color:'#edc990',size:62}).name='Inscrição TAXI';
        for(const side of [-1,1])K.sign(plateText,.391,.109,0,.426,side*2.063,{parent:g,ry:side<0?PI:0,
          w:320,h:110,bg:'#26252c',color:'#e8ddd0',size:58}).name='Matrícula do táxi';
        return g;
      };
      taxi('Táxi bordô da rua lateral',-19.5,-2,0x853c48,'3782 RB');
      taxi('Táxi azul da rua lateral',-19.0,5,0x3a5e77,'4117 RB');

      const yard=stationPart('Pátio de manobras e rampa entre os desvios');
      K.floor(14.91,-14.9,34.8,14.75,gravelTex,{parent:yard,y:-1.083,
        m:{relief:.33,roughness:.92,emissive:0x403a3b,emissiveIntensity:.31}}).name='Saibro do pátio ferroviário';
      for(const [start,end] of [[-9.35,1.17],[2.68,10]]){
        const size=end-start,z=(start+end)*.5;
        stationAdd(yard,'Muro de encontro no fim da plataforma',new T.BoxGeometry(.204,1.08,size),
          pillarMasonry,14.822,-.55,z);
        const count=Math.ceil(size/.674),spacing=size/count;
        K.inst(stationPanel(.415,.132,spacing-.013,.027),stoneM,
          Array.from({length:count},(_,i)=>[14.792,-.058,start+spacing*(i+.5)]),
          {parent:yard,cast:false}).name='Capeamento do muro a cada lado da rampa';
      }
      const ramp=stationPart('Rampa descendente entre as vias',14.90,0,1.925,0,yard);
      const rampShape=new T.Shape();
      rampShape.moveTo(0,-1.081);rampShape.lineTo(3.12,-1.081);rampShape.lineTo(3.12,-1.04);
      rampShape.lineTo(0,-.008);rampShape.closePath();
      stationAdd(ramp,'Perfil inclinado de alvenaria',gareExtrude(rampShape,1.45),pillarMasonry);
      const rampLength=Math.hypot(3.12,1.032),slope=Math.atan2(-1.032,3.12);
      stationAdd(ramp,'Pavimento inclinado da rampa',new T.BoxGeometry(rampLength,.022,1.34),
        pavement,1.56,-.529,0,{rz:slope});
      const curbs=[];
      for(const z of [-.697,.697])for(let i=0;i<9;i++){
        const t=(i+.5)/9;
        curbs.push([stationPanel(rampLength/9-.011,.102,.104,.016)
          .rotateZ(slope).translate(3.12*t,-.008-1.032*t+.022,z),0x9b8d81]);
      }
      for(let i=0;i<12;i++){
        const t=(i+.3)/12;
        curbs.push([new T.BoxGeometry(.021,.012,1.234).rotateZ(slope)
          .translate(3.12*t,.008-1.032*t,0),0x817877]);
      }
      stationMerge(ramp,'Guias de cantaria e frisos transversais da rampa',curbs,gareStone);
      track(-1,15,29.23);track(4,15,29.23);

      const water=stationPart('Grua d’água giratória em ferro fundido',18.5,-1.10,-6.5);
      const oilGreen=K.mat(0x3d5d55,{roughness:.53,metalness:.39,emissive:0x374f4b,emissiveIntensity:.46});
      stationAdd(water,'Plinto de pedra do pivô',stationPanel(1.164,.308,1.164,.077),pillarMasonry,0,.15,0);
      stationAdd(water,'Coluna e flange inferior de ferro fundido',stationLathe([
        [0,.28],[.415,.28],[.419,.34],[.302,.386],[.291,.481],[.265,.521],[.207,.725],
        [.168,2.834],[.202,2.907],[.202,3.015],[.217,3.056],[.219,3.157],[.181,3.191],[0,3.191],
      ],24),oilGreen);
      const footBolts=[];
      for(let i=0;i<8;i++){
        const a=i*PI/4;
        footBolts.push([flushBolt(.351*Math.sin(a),.356,.351*Math.cos(a),.028,.036),0xb0a18e]);
      }
      stationMerge(water,'Oito chumbadores da flange',footBolts,gareIron);
      const boom=stationPart('Braço articulado de pescoço de cisne',0,0,0,0,water);
      const spoutCurve=new T.CatmullRomCurve3([[0,3.145,0],[-.28,3.40,0],[-1.22,3.448,0],
        [-1.817,3.324,0],[-2.015,3.041,0],[-2.015,2.89,0]].map(point=>new T.Vector3(...point)));
      stationAdd(boom,'Cano curvo do pescoço de cisne',new T.TubeGeometry(spoutCurve,42,.132,16,false),oilGreen);
      const opening=stationLathe([[.136,.156],[.161,.124],[.165,.014],[.159,-.053],
        [.119,-.053],[.112,.004],[.113,.156],[.136,.156]],24);
      stationAdd(boom,'Bocal anelar aberto',opening,oilGreen,-2.015,2.85,0);
      const fittings=[
        [new T.TorusGeometry(.152,.025,8,24).rotateX(PI/2).translate(-2.015,2.951,0),0x768c7e],
        [new T.TorusGeometry(.199,.031,8,24).rotateX(PI/2).translate(0,3.100,0),0x819586],
        [stationRod([-.202,3.298,.012],[-.202,3.298,.323],.042,10),0x575b5b],
        [new T.TorusGeometry(.167,.023,7,23).translate(-.202,3.298,.334),0x886457],
      ];
      for(let i=0;i<4;i++){
        const a=i*PI/2;
        fittings.push([stationRod([-.202,3.298,.334],[-.202+.14*Math.cos(a),3.298+.14*Math.sin(a),.334],
          .014),0x9a7765]);
      }
      for(let i=0;i<14;i++){
        const k=i*.091;
        fittings.push([new T.TorusGeometry(.045,.010,5,11).scale(.73,1.26,1)
          .rotateY((i%2)*PI/2).translate(-1.793+.069*Math.sin(k*1.5),3.244-k,.104),0x8b7f79]);
      }
      stationMerge(boom,'Anéis de aperto, volante e corrente de quatorze elos',fittings,gareIron);
      const drain=stationPart('Caixa drenante sob a grua',-2.025,.032,0,0,water);
      stationAdd(drain,'Ralo em caixa mineral',stationPanel(.914,.089,1.017,.041),perimeterIron);
      stationMerge(drain,'Barras sobre a caixa drenante',Array.from({length:11},(_,i)=>[
        new T.BoxGeometry(.853,.021,.026).translate(0,.05,(i-5)*.079),0x70767b]),gareIron);
      K.tick((dt,t)=>{boom.rotation.y=.10*(1-Math.cos(t*2*PI/92));});

      const stopRed=K.mat(0x9f493f,{roughness:.62,metalness:.29,emissive:0x793c34,emissiveIntensity:.42});
      for(const z of [-1,4]){
        const stop=stationPart('Para-choque ferroviário de fim de via',28.95,railTop,z,0,yard);
        const brace=[],hardware=[];
        for(const gaugeZ of [-gauge,gauge]){
          brace.push([gareLine([-.62,.009,gaugeZ],[.175,.741,gaugeZ],.137,.163),0x6c5351],
            [gareLine([.18,.74,gaugeZ],[.96,.026,gaugeZ],.131,.182),0x765452],
            [stationPanel(.83,.051,.25,.023).translate(.286,.020,gaugeZ),0x5c4a4e]);
          stationAdd(stop,'Êmbolo alinhado à cabeça do trilho',railBar(.116,.295,20),stopRed,-.011,.642,gaugeZ);
          stationAdd(stop,'Disco de contato no eixo do trilho',railBar(.173,.075,24),perimeterIron,-.172,.642,gaugeZ);
          for(const x of [-.079,.137,.373,.623]){
            hardware.push([flushBolt(x,.066,gaugeZ,.024,.030),0xb19880]);
          }
        }
        stationMerge(stop,'Escoras triangulares e placas dos batentes',brace,gareIron);
        stationMerge(stop,'Fixações da base dos batentes',hardware,gareIron);
        stationAdd(stop,'Travessa vermelha entre os eixos',stationPanel(.221,.248,1.935,.044),stopRed,.146,.668,0);
        stationAdd(stop,'Aro do marcador de fim de via',railBar(.128,.11,16),perimeterIron,.089,.929,0);
        stationAdd(stop,'Lente vermelha do marcador',new T.SphereGeometry(.097,18,12).scale(.42,1,1),
          K.glow(0xe64a36,1.57),.012,.929,0);
      }
      const cabinLights=facadeLights(3,5,.7);
      const cabin=stationPart('Cabine de sinalização com sala de alavancas',30,0,-10);
      const siding=K.mat(0x86716d,{roughness:.83,emissive:0x6e5349,emissiveIntensity:.51});
      const structural=K.mat(0x645056,{roughness:.78,emissive:0x604641,emissiveIntensity:.46});
      const roofSlate=K.mat(0x535568,{roughness:.77,metalness:.12,emissive:0x414257,emissiveIntensity:.40});
      const signalGlass=gareGlass(0xded0c6,.23);
      const groundFloor=stationPart('Embasamento e depósito da cabine',0,0,0,0,cabin);
      stationAdd(groundFloor,'Alicerce de cantaria',stationPanel(6.99,.27,6.95,.05),pillarMasonry,0,-.946,0);
      stationAdd(groundFloor,'Embasamento revestido de tijolo',brickBox(6.68,5.93,6.66),
        brick,0,2.058,0);
      for(const y of [1.14,3.03,4.845]){
        stationAdd(groundFloor,'Cinta de pedra em torno do embasamento',stationPanel(6.83,.141,6.82,.023),
          pillarMasonry,0,y,0);
      }
      stationAdd(groundFloor,'Portal de madeira do depósito',stationPanel(1.27,2.53,.155,.069),
        structural,1.81,.52,3.372);
      const baseDetails=[];
      for(const [x,y,w,h] of [[-1.52,.84,1.26,1.14],[-1.45,3.96,1.13,.86],[1.43,3.96,1.13,.86]]){
        const insetLight=cabinLights[x<0?0:2][y<1?4:3];
        stationAdd(groundFloor,'Vidraça do depósito em moldura espessa',new T.PlaneGeometry(w,h),
          insetLight?K.glow(insetLight,.36):structural,x,y,3.361);
        baseDetails.push([stationPanel(w+.23,.18,.151,.027).translate(x,y-h*.5-.048,3.398),0xb09789],
          [stationPanel(w+.21,.185,.147,.028).translate(x,y+h*.5+.059,3.397),0xa68677],
          [new T.BoxGeometry(.054,h,.052).translate(x,y,3.394),0x7e6567]);
        for(const s of [-1,1]){
          baseDetails.push([stationPanel(.105,h,.128,.017).translate(x+s*w*.5,y,3.384),0x8d776c]);
        }
      }
      baseDetails.push([stationRod([2.24,.418,3.49],[2.24,.617,3.49],.031,10),0xb59a66]);
      stationMerge(groundFloor,'Peitoris, travessas e maçaneta do depósito',baseDetails,gareStone);

      const room=stationPart('Sala envidraçada dos sinaleiros',0,0,0,0,cabin);
      const roomSpan=6.89,half=roomSpan*.5,wY=6.41,wH=1.69,low=5.565,high=7.255;
      stationAdd(room,'Piso de madeira da sala de comando',new T.BoxGeometry(roomSpan,.144,roomSpan),
        structural,0,5.020,0);
      const faceFrames=[];
      for(let side=0;side<4;side++){
        const yaw=side*PI/2,wall=stationPart('Parede com vãos de caixilho',Math.sin(yaw)*half,0,
          Math.cos(yaw)*half,yaw,room);
        const w=roomSpan/3,wW=w-.166,doorSide=side===1;
        stationAdd(wall,'Verga corrida sob o beiral',new T.BoxGeometry(roomSpan,.31,.184),siding,0,high+.15,0);
        for(let i=0;i<3;i++){
          const x=(i-1)*w,door=doorSide&&i===1;
          if(door){
            stationAdd(wall,'Porta para a escada de serviço',stationPanel(wW,2.18,.124,.039),
              structural,x,6.175,.016);
          }else{
            stationAdd(wall,'Vidro transparente no vão da sala',new T.PlaneGeometry(wW,wH),signalGlass,x,wY,.004);
            stationAdd(wall,'Peitoril contínuo de tábuas',new T.BoxGeometry(w,.493,.173),siding,x,5.321,0);
            const mouldings=[
              [new T.BoxGeometry(wW,.039,.062).translate(x,wY-.039,.042),0xa7907b],
              [new T.BoxGeometry(wW,.044,.075).translate(x,low,.048),0xae9b86],
              [new T.BoxGeometry(wW,.065,.072).translate(x,high,.041),0xa38b79],
              [new T.BoxGeometry(.051,wH,.061).translate(x,wY,.042),0x948479],
            ];
            stationMerge(wall,'Travessas e parteluz do caixilho',mouldings,gareStone);
          }
        }
        for(let i=0;i<4;i++){
          const x=(i-1.5)*w;
          stationAdd(wall,'Montante entre os vãos de vidro',stationPanel(.166,2.256,.222,.024),
            structural,x,6.157,0);
        }
        faceFrames.push([new T.BoxGeometry(roomSpan,.16,.268).translate(0,7.416,half)
          .rotateY(yaw),0xaa8d77]);
      }
      stationMerge(room,'Friso de madeira nos quatro beirais',faceFrames,gareStone);

      const console=stationPart('Bancada com doze alavancas de sinalização',0,5.093,.22,0,room);
      const bankBase=[
        [stationPanel(4.91,.096,.901,.031).translate(0,.048,0),0x95816f],
        [stationPanel(4.92,.447,.674,.029).translate(0,.319,0),0x62616a],
        [stationPanel(4.91,.107,.792,.038).translate(0,.519,0),0x6c6b71],
      ];
      stationMerge(console,'Estrutura atravessada do quadro de sinalização',bankBase,gareIron);
      const leverHandles=[];
      for(let i=0;i<12;i++){
        const x=(i-5.5)*.394,z=i%3===0?-.265:.202,height=i%3===0?1.514:1.638;
        const stem=i%4===0?0xd55039:i%3===0?0xe2cf9c:0x8598a1;
        leverHandles.push([stationPanel(.047,.084,.751,.018).translate(x-.106,.581,0),0x887c72],
          [stationPanel(.166,.034,.571,.029).translate(x,.577,0),0x35313b],
          [stationRod([x,.587,0],[x,height-.188,z],.039,9),stem],
          [stationRod([x,height-.188,z],[x,height,z+.012],.051,12),0xd1bbb0],
          [railBar(.058,.122,12).translate(x,.607,0),0xaa8b6d]);
      }
      stationMerge(console,'Hastes, punhos e guias das doze alavancas',leverHandles,gareIron);
      stationAdd(room,'Painel traseiro de diagramas e relés',stationPanel(5.36,1.37,.245,.041),
        structural,0,6.15,-2.69);
      const diagram=stationPart('Quadro do itinerário no fundo da sala',0,6.257,-2.549,0,room);
      const symbols=[];
      for(let i=0;i<9;i++){
        const x=-2.21+i*.553,z=.046;
        symbols.push([gareLine([x,-.27,z],[x+.40,-.27,z],.022),0xc5b4a3],
          [gareLine([x+.052,-.27,z],[x+.28,.02,z],.019),0xc5b4a3],
          [new T.SphereGeometry(.061,10,8).translate(x+.286,.071,z),cabinLights[i%3][i%5]||0x698b7f]);
      }
      stationMerge(diagram,'Ramais e pilotos do quadro de itinerário',symbols,gareStone);
      const roomLight=K.mat(0xffd3ac,{roughness:.46,emissive:0xffa77a,emissiveIntensity:.95});
      for(const x of [-1.9,1.9]){
        stationAdd(room,'Difusor quente sob o teto',stationPanel(.644,.107,.426,.052),roomLight,x,7.338,.452);
      }
      const beneath=K.mat(0xbb9f8a,{roughness:.82,emissive:0x8c6254,emissiveIntensity:.62,side:T.DoubleSide});
      stationAdd(room,'Forro de tábuas que difunde a luz da cabine',new T.BoxGeometry(6.71,.11,6.7),
        beneath,0,7.435,0);

      const rooftop=stationLathe([[.925,0],[1,.125],[.955,.206],[.283,1.63],[.161,1.71],
        [0,1.71]],4).rotateY(PI/4).scale(5.30,1,5.30);
      stationAdd(cabin,'Telhado de quatro águas em ardósia',rooftop,roofSlate,0,7.48,0);
      for(let side=0;side<4;side++){
        const yaw=side*PI/2,courses=[];
        for(let i=1;i<=11;i++){
          const t=i/12,z=T.MathUtils.lerp(3.578,1.06,t),
            y=T.MathUtils.lerp(7.687,9.110,t)+.012;
          courses.push([new T.BoxGeometry(z*2-.071,.021,.030).translate(0,y,z).rotateY(yaw),0x616174]);
        }
        stationMerge(cabin,'Fiadas de placas de ardósia',courses,gareIron);
      }
      stationAdd(cabin,'Chaminé e rufo da sala de sinalização',stationPanel(.597,1.13,.648,.046),
        pillarMasonry,1.68,8.86,-1.62);
      stationAdd(cabin,'Chapéu em balanço da chaminé',stationPanel(.77,.188,.799,.041),
        roofSlate,1.68,9.473,-1.62);
      const sign=stationPart('Placa esmaltada da cabine de sinalização',0,4.514,3.501,0,cabin);
      stationAdd(sign,'Aro de metal à volta da placa',stationPanel(5.77,.454,.112,.041),structural);
      K.sign('CABINE DE SINALIZAÇÃO',5.60,.358,0,0,.061,{parent:sign,color:'#f4c58e',
        bg:'#3d3032',size:59,w:1024,h:94,neon:true,k:.69}).name='Inscrição Cabine de Sinalização';

      const stairs=stationPart('Escada exterior de serviço da cabine',4.045,-1.074,0,0,cabin);
      const stepCount=25,rise=6.09/stepCount,going=.302,start=-8.67,stairParts=[];
      for(let i=0;i<stepCount;i++){
        stairParts.push([stationPanel(1.08,.087,going+.022,.022)
          .translate(0,(i+1)*rise-.045,start+i*going),0x85736b]);
      }
      const topZ=start+(stepCount-1)*going;
      stairParts.push([stationPanel(1.19,.108,2.01,.029).translate(0,6.041,topZ+1.01),0x7e736e]);
      stationMerge(stairs,'Vinte e cinco degraus e patamar de ferro',stairParts,gareIron);
      const railing=[];
      for(const x of [-.501,.501]){
        for(const h of [-.138,.918]){
          railing.push([gareLine([x,rise+h,start-.13],[x,6.09+h,topZ+.11],.046,.049),0x8a756b]);
        }
        for(const i of [0,4,8,12,16,20,24]){
          const y=(i+1)*rise,z=start+i*going;
          railing.push([gareLine([x,y,z],[x,y+.928,z],.035,.042),0x746870]);
        }
      }
      railing.push([gareLine([.55,7.005,topZ],[.55,7.005,topZ+2.02],.051),0x8a756b],
        [gareLine([.55,6.09,topZ+1.94],[.55,7.005,topZ+1.94],.045),0x746870]);
      stationMerge(stairs,'Longarinas, colunas e corrimãos de serviço',railing,gareIron);
    }

    // Carrinho postal, sacos de lona amarrados e caixotes de sarrafos.
    {
      const g=cart('Carrinho postal da plataforma',8.2,5.2,.3);
      const burlap=K.vcol({roughness:.98,emissive:0x7a624c,emissiveIntensity:.41});
      const cords=K.mat(0xbda487,{roughness:.95,emissive:0x6d5244,emissiveIntensity:.30});
      const ink=K.canvasTex(256,124,(c,w,h)=>{
        c.clearRect(0,0,w,h);c.strokeStyle='#574740';c.fillStyle='#574740';c.lineWidth=3;
        c.strokeRect(14,15,w-28,h-30);c.font='700 32px Georgia';c.textAlign='center';c.fillText('SACO POSTAL',w/2,60);
        c.font='17px Georgia';c.fillText('PLATAFORMA 1',w/2,86);
      });
      const print=K.texMat(ink,{roughness:.96,transparent:true,depthWrite:false,emissive:0x604b43,emissiveIntensity:.26});
      const satchel=(x,y,z,width,height,depth,turn,index)=>{
        const sack=stationPart('Saco de lona com boca amarrada',x,y,z,turn,g);
        const canvas=stationLathe([[0,0],[.67,.007],[.861,.045],[.99,.181],[.976,.387],[.882,.581],
          [.745,.729],[.438,.859],[.278,.914],[.255,.947],[.339,.970],[.331,1.018],[.260,1.021],[0,1.025]],20);
        const p=canvas.attributes.position;
        for(let i=0;i<p.count;i++){
          const a=Math.atan2(p.getZ(i),p.getX(i)),v=p.getY(i);
          const fold=(.065+.060*v)*Math.sin(a*5+index*.51)+.044*Math.sin(a*9-v*7+index);
          const drape=.040*Math.sin(v*6+index);
          p.setXYZ(i,width*(p.getX(i)*(1+fold)+drape*v),height*(v+.033*v*Math.cos(a*5)),depth*p.getZ(i)*(1+fold));
        }
        canvas.computeVertexNormals();
        const color=[0xad9071,0x9c836a,0xb39777,0x937c5e,0xaf9779][index];
        stationMerge(sack,'Volume irregular com pregas da lona',[[canvas,color]],burlap);
        stationAdd(sack,'Volta do cordão trançado',new T.TorusGeometry(width*.284,.014,5,14)
          .rotateX(PI/2).scale(1,1,depth/width),cords,0,height*.943,0);
        stationAdd(sack,'Ponta do cordão da boca',stationRod([width*.28,height*.944,0],
          [width*.44,height*.818,depth*.16],.008,7),cords);
        if(index%2===0)stationAdd(sack,'Carimbo visível na lona',new T.PlaneGeometry(width*.96,height*.36),
          print,0,height*.415,depth*.990,{rz:.07-index*.031});
      };
      [
        [-.57,.397,.037,.237,.362,.188,-.11],[.01,.398,-.079,.294,.319,.226,.13],
        [.528,.398,.025,.242,.353,.212,-.18],[-.310,.667,-.095,.221,.286,.169,.16],
        [.272,.646,.053,.217,.267,.163,-.24],
      ].forEach((p,index)=>satchel(...p,index));
      stationAdd(g,'Aro da placa postal de chapa',stationPanel(.818,.188,.044,.033),gareGold,0,.337,.483);
      K.sign('CORREIO',.747,.143,0,.337,.515,{parent:g,w:512,h:100,bg:'#673c48',color:'#ead39d',size:63})
        .name='Placa esmaltada CORREIO';
      K.col(7.2,4.5,9.2,5.9);
      const wood=K.vcol({roughness:.94,emissive:0x625041,emissiveIntensity:.42});
      const crateBoards=[],cratesNails=[];
      for(const side of [-1,1]){
        for(let i=0;i<5;i++){
          const y=.05+.093*i,color=[0xa38567,0xa88764,0x98775e,0xa58363,0xb08b6b][i];
          crateBoards.push([stationPanel(.502,.082,.041,.011).translate(0,y,side*.244),color],
            [stationPanel(.042,.082,.494,.011).translate(side*.243,y,0),color]);
        }
        for(const x of [-.198,.198]){
          crateBoards.push([stationPanel(.072,.471,.044,.014).translate(x,.237,side*.269),0x906d58]);
          for(const y of [.062,.191,.285,.417])cratesNails.push([flushBolt(x,y,side*.297,.010,.010),0x8a7470]);
        }
        crateBoards.push([gareLine([-.183,.057,side*.274],[.180,.433,side*.274],.058,.032),0x9c7b62]);
      }
      for(let i=0;i<5;i++)crateBoards.push([stationPanel(.472,.035,.088,.011).translate(0,.473,-.191+.095*i),0xad8d71]);
      const crate=K.juntar(crateBoards),pins=K.juntar(cratesNails);
      for(const [x,y,z,yaw] of [[6.1,.016,6.10,-.183],[6.63,.017,6.19,.227],[6.31,.487,6.16,-.08]]){
        const stack=stationPart('Caixote postal de sarrafos e pregos',x,y,z,yaw);
        stationAdd(stack,'Madeira, montantes e travessa diagonal do caixote',crate,wood);
        stationAdd(stack,'Pregos do caixote',pins,rollingSteel);
      }
      K.col(5.8,5.8,6.9,6.45);
      K.slot(8,4,8.2,5.2,'talk');K.slot(7.7,6.3,8.2,5.2,'talk');
    }
    // ------------------------------------------------------------ vagas extras de conversa e de vista do trem
    [[-7.8, -8.4], [-6.6, -8.6], [0.2, -8.5], [-2.2, -8.6], [3.4, -8.4], [6.2, -8.3], [8.6, -8.3]].forEach(([x, z]) => K.slot(x, z, x, -11, 'view'));
    [[-6.5, 2.6], [-5.5, 3.0], [1.5, 2.8], [2.5, 3.2], [6.8, -1.2], [7.6, -0.6], [-2.6, -3.6], [-1.6, -3.2], [-7.6, -2.0], [-8.4, -2.6], [5.4, 3.6], [9.6, 0.4], [-11.6, 1.6], [-10.6, 2.0], [0.0, -1.0], [-3.6, -5.4]].forEach(([x, z]) => K.slot(x, z, x + (R() - 0.5) * 2, z + (R() - 0.5) * 2, 'talk'));
    [[1.6, -5.6], [12.6, -5.4]].forEach(([x, z]) => K.slot(x, z, x + 1, -9.5, 'selfie'));
    // Pombos apoiados no corrimão e na estrutura dianteira da marquise.
    K.pombos({
      poleiros:[
        [-7.6,Y1+1.031,BZ0], [2.6,Y1+1.031,BZ0], [11.2,Y1+1.031,BZ1],
        [-2.0,8.127,-8.98], [8.2,8.127,-8.98],
      ].map(([x,y,z])=>[x,y,z,R()*6]),
      tam:1.11,
    });
    // Papéis dobrados, bilhetes usados e filtros sobre o lajedo.
    {
      const placed=Array.from({length:40},()=>[
        -14+R()*28,.002,-8.5+R()*17,R()*6,.60+R()*.60]);
      const shreds=placed.filter((_,i)=>i%6<3);
      const tickets=placed.filter((_,i)=>i%6===3||i%6===4);
      const filters=placed.filter((_,i)=>i%6===5);
      const folded=(width,length,crease)=>{
        const verts=[],uv=[],faces=[];
        const sides=[[-.46,.48],[-.5,.47],[-.51,.49],[-.42,.51],[-.38,.45]];
        for(let i=0;i<5;i++){
          const t=i*.25,z=(t-.5)*length;
          const curl=crease*(t**6+(1-t)**4);
          const ridge=.004*Math.sin(t*PI);
          verts.push(sides[i][0]*width,curl,z,0,ridge,z,sides[i][1]*width,curl*.58,z);
          uv.push(0,t,.5,t,1,t);
          const p=i*3;
          if(i)faces.push(p-3,p,p-2,p-2,p,p+1,p-2,p+1,p-1,p-1,p+1,p+2);
        }
        const mesh=new T.BufferGeometry();
        mesh.setAttribute('position',new T.Float32BufferAttribute(verts,3));
        mesh.setAttribute('uv',new T.Float32BufferAttribute(uv,2));
        mesh.setIndex(faces);mesh.computeVertexNormals();
        return mesh;
      };
      const paperMap=K.canvasTex(96,144,(ctx,w,h)=>{
        ctx.fillStyle='#b5a79e';ctx.fillRect(0,0,w,h);
        ctx.fillStyle='#62575d';ctx.fillRect(12,14,69,12);
        ctx.fillStyle='#736265';
        for(let x=0;x<2;x++)for(let y=0;y<12;y++){
          const i=x*31+13;
          ctx.fillRect(i,36+y*7,25-(y*13+x)%7,1.6);
        }
      });
      const ticketMap=K.canvasTex(96,144,(ctx,w,h)=>{
        ctx.fillStyle='#a88766';ctx.fillRect(0,0,w,h);
        ctx.strokeStyle='#66514a';ctx.lineWidth=3;ctx.strokeRect(7,9,w-14,h-18);
        ctx.font='700 18px Georgia';ctx.textAlign='center';ctx.fillStyle='#524049';
        ctx.fillText('CIWL',w*.5,36);ctx.fillText('2e CL.',w*.5,63);
        ctx.fillStyle='#654c46';ctx.fillRect(16,85,w-32,2);
        ctx.fillText('2137',w*.5,119);
      });
      K.inst(folded(.091,.126,.021),K.texMat(paperMap,{side:T.DoubleSide,roughness:.91,
        emissive:0x403640,emissiveIntensity:.44}),shreds,{cast:false}).name='Retalhos de jornal com bordas erguidas';
      K.inst(folded(.060,.110,.016),K.texMat(ticketMap,{side:T.DoubleSide,roughness:.90,
        emissive:0x43323c,emissiveIntensity:.38}),tickets,{cast:false}).name='Bilhetes de papelão dobrados';
      const ink=K.vcol({roughness:.91,emissive:0x39303b,emissiveIntensity:.39});
      const butt=K.juntar([
        [railBar(.0063,.032,9).rotateY(.37).translate(-.006,.007,0),0x9b7865],
        [railBar(.0061,.013,9).rotateY(.37).translate(.014,.008,-.0073),0xd2bfa4],
        [railBar(.0059,.004,8).rotateY(.37).translate(.022,.008,-.010),0x4a4245],
      ]);
      K.inst(butt,ink,filters,{cast:false}).name='Bitucas com papel e ponta escura';
    }
    K.blob(-4,-9.3,22,1.2,.35);

    // ------------------------------------------------------------ luz geral da plataforma
    K.plight(-7.5, 4.2, 1.5, 0xffd0a0, 1.0, 12); K.plight(7.5, 4.2, 0.0, 0xffd0a0, 1.0, 12);
    K.pool(-4, 0, 6, 0xffb070, 0.12); K.pool(5, -2, 6, 0xffb070, 0.12);
    // menos reflexo da sala neutra: à noite a sombra fica no azul do céu e só acende onde há luz
    K.reflexo(0.3);
    // velas, lampiões e fogo oscilando um pouco
    K.tremular({ amp: 0.05 });
  },
  // Posto atrás do relógio da torre, com parapeito de granito e trem de engrenagens lateral.
  ninho(K,g) {
    const T=K.T,PI=Math.PI;
    g.name='Posto do relógio da torre do Expresso';
    const part=(parent,name,geometry,material,x=0,y=0,z=0)=>{
      const node=K.add(geometry,material,x,y,z,{parent,cast:false,recv:false});
      node.name=name;
      return node;
    };
    const group=(name,x,y,z)=>{
      const node=K.group(x,y,z,0,g);
      node.name=name;
      return node;
    };
    const granite=0x82776e,badgeX=-1.22,badgeZ=-.724;
    const slabStart=g.children.length,n=K.ninhoPecas(g,{roughness:.88,emissive:0x463838,emissiveIntensity:.48});
    n.tampo(granite,{x0:-2.7,x1:2.7,z0:-1.3,z1:-.4,seed:101,
      mat:{relief:.47,emissive:0x45383d,emissiveIntensity:.34},
      draw:(ctx,w,h,r)=>{
        ctx.fillStyle='#6e665d';ctx.fillRect(0,0,w,h);
        for(let i=0;i<2600;i++){
          ctx.fillStyle=r()<.54?'rgba(35,28,28,.53)':'rgba(164,147,130,.47)';
          ctx.fillRect(r()*w,r()*h,1+r()*2.3,1+r()*1.7);
        }
        K.manchas(ctx,w,h,r,24,['20,20,22'],10,50,.18);
        for(let i=1;i<9;i++){
          const x=i*w/9;ctx.fillStyle='#46414a';ctx.fillRect(x-1,0,2,h);
          ctx.fillStyle='#827369';ctx.fillRect(x+1,0,1,h);
        }
        K.grain(ctx,w,h,10);
      }});
    const slab=g.children[slabStart],paving=[],uv=[];
    const bx0=badgeX-.182,bx1=badgeX+.182,bz0=badgeZ-.071,bz1=badgeZ+.071;
    for(const [x0,z0,x1,z1] of [[-2.7,-1.3,bx0,-.4],[bx1,-1.3,2.7,-.4],
      [bx0,-1.3,bx1,bz0],[bx0,bz1,bx1,-.4]]){
      for(const [x,z] of [[x0,z0],[x0,z1],[x1,z1],[x0,z0],[x1,z1],[x1,z0]]){
        paving.push(x,0,z-slab.position.z);
        uv.push((x+2.7)/5.4,(-z-.4)/.9);
      }
    }
    slab.geometry.dispose();
    slab.geometry=new T.BufferGeometry();
    slab.geometry.setAttribute('position',new T.Float32BufferAttribute(paving,3));
    slab.geometry.setAttribute('uv',new T.Float32BufferAttribute(uv,2));
    slab.geometry.computeVertexNormals();
    slab.name='Tampo de granito recortado para a plaqueta de latão';
    n.box(5.4,2.98,.862,0x80746a,0,-2.495,-.946);
    for(const x of [-2.37,2.37]){
      n.box(.57,2.14,.608,0x82776b,x,.108,-.901);
      n.box(.637,.111,.67,0x9f8f80,x,1.18,-.892);
      n.box(.701,.115,.703,0x7e6f68,x,-.702,-.903);
    }
    n.fim().name='Parapeito de granito com jambas e cantaria';
    const metal=K.vcol({roughness:.55,metalness:.52,emissive:0x554046,emissiveIntensity:.44});
    const bronze=K.mat(0xb68851,{roughness:.48,metalness:.59,emissive:0x76533c,emissiveIntensity:.65});
    const iron=K.mat(0x52505b,{roughness:.63,metalness:.51,emissive:0x514651,emissiveIntensity:.50});
    const panel=(w,h,d,bevel)=>MIRA_BEVELED_PANEL(T,w,h,d,bevel);
    const combine=(parent,name,rows)=>{
      const mesh=K.merge(rows,metal,{parent,cast:false,recv:false});
      mesh.name=name;
      return mesh;
    };
    const edges=[[panel(5.43,.126,.130,.023).translate(0,-.925,-1.273),0x65606a],
      [new T.BoxGeometry(5.278,.057,.046).translate(0,-.896,-.429),0x5d535e]];
    for(let i=0;i<35;i++){
      const x=(i-17)*.151;
      edges.push([new T.CylinderGeometry(.016,.019,.031,8).translate(x,-.831,-1.277),0x8e7879]);
    }
    combine(g,'Perfil de ferro com trinta e cinco rebites no parapeito',edges);
    const badge=group('Plaqueta de latão da companhia ferroviária',badgeX,-.796,badgeZ);
    part(badge,'Chapa incrustada no granito',panel(.364,.008,.142,.004),bronze,0,-.003,0);
    const stamp=K.sign('C.I.W.L.  ·  1883',.343,.123,0,.006,0,{parent:badge,
      bg:'#ad8050',color:'#493647',w:512,h:165,size:52});
    stamp.rotation.x=-PI/2;stamp.name='Inscrição da companhia no posto';

    const badgeEnds=[];
    for(const x of [-.161,.161]){
      badgeEnds.push([new T.CylinderGeometry(.006,.007,.003,8).translate(x,.004,0),0x69505a]);
    }
    combine(badge,'Fixações abaixadas da plaqueta',badgeEnds);

    const gear=(name,x,y,z,teeth,phase,rate)=>{
      const rotation=group(name,x,y,z);
      const pitch=teeth*.0225,root=pitch-.039,tip=pitch+.028;
      const outline=new T.Shape();
      const step=2*PI/teeth;
      for(let i=0;i<teeth;i++){
        for(const [offset,r] of [[-.50,root],[-.34,root],[-.24,pitch-.002],
          [-.137,tip],[.137,tip],[.24,pitch-.002],[.34,root]]){
          const a=(i+offset)*step;
          const xx=r*Math.cos(a),yy=r*Math.sin(a);
          if(i===0&&offset===-.50)outline.moveTo(xx,yy);else outline.lineTo(xx,yy);
        }
      }
      outline.closePath();
      const windows=teeth>20?6:4;
      for(let i=0;i<windows;i++){
        const a=(i+.5)*2*PI/windows,cx=pitch*.54*Math.cos(a),cy=pitch*.54*Math.sin(a);
        const window=new T.Path();
        window.absellipse(cx,cy,pitch*.228,pitch*.152,0,2*PI,true,a);
        outline.holes.push(window);
      }
      const bore=new T.Path();
      bore.absarc(0,0,.069,0,2*PI,true);
      outline.holes.push(bore);
      const wheel=new T.ExtrudeGeometry(outline,{depth:.052,bevelEnabled:true,bevelSize:.005,
        bevelThickness:.004,bevelSegments:1,curveSegments:11}).translate(0,0,-.026);
      part(rotation,'Coroa dentada com aberturas entre os raios',wheel,bronze);
      const shaft=new T.CylinderGeometry(.069,.069,.22,16).rotateX(PI/2);
      part(rotation,'Cubos e eixo torneado da roda',shaft,iron,0,0,-.028);
      part(rotation,'Anel em torno da chaveta',new T.TorusGeometry(.084,.013,8,20),bronze,0,0,.055);
      const hardware=[[panel(.035,.060,.025,.009).translate(.022,.016,.086),0xa58b76]];
      for(let i=0;i<3;i++){
        const a=i*2*PI/3;
        hardware.push([new T.CylinderGeometry(.017,.020,.032,6).rotateX(PI/2)
          .translate(Math.cos(a)*.094,Math.sin(a)*.094,.064),0x91745e]);
      }
      combine(rotation,'Chaveta e arruelas do cubo',hardware);
      part(g,'Mancal apoiado na jamba',panel(.271,.244,.123,.031),iron,x,y,z-.171);
      const jamb=Math.sign(x)*2.37;
      part(g,'Travessa do mancal fixada à cantaria',panel(Math.abs(x-jamb)+.242,.141,.171,.021),
        iron,(x+jamb)*.5,y,z-.218);
      rotation.rotation.z=phase;
      K.tick((dt,t)=>{rotation.rotation.z=phase+t*rate;});
    };
    const rightX=2.79,rightY=.284,pinionX=2.51,pinionY=1.139;
    const engage=Math.atan2(pinionY-rightY,pinionX-rightX);
    gear('Roda de 28 dentes do mecanismo do relógio',rightX,rightY,-.52,28,engage,.063);
    gear('Pinhão de 12 dentes engrenado com a roda',pinionX,pinionY,-.52,
      12,engage+PI-PI/12,-.063*28/12);
    gear('Roda de 20 dentes do eixo auxiliar',-2.58,.488,-.52,20,.214,-.091);
  },
});
