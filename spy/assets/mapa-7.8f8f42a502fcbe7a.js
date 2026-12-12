
// ---- 07-alpes.js
// 07 · Chalé nos Alpes: après-ski noturno num chalé de luxo em St. Moritz, com neve caindo.
// Deck de madeira com jacuzzi fumegante, fogueira com peles de carneiro, pista de patinação, cabana de glühwein,
// rack de esquis, trenó e boneco de neve. O sniper está na estação do teleférico na encosta em frente.
Object.assign(MIRA_CENARIOS[6], {
  id: 'alpes',
  nome: 'Chalé nos Alpes',
  lugar: 'Chalet Edelweiss, St. Moritz, Suíça',
  hora: 'noite de après-ski, nevando',
  resumo: 'Deck nevado com jacuzzi fumegante, fogueira com peles de carneiro, rinque iluminado e cabana de glühwein. Todos de gorro, cachecol e casaco: o sniper precisa ler cores, poses e o que muda no cenário.',
  sniper: { pos: [4, 13, 46], desc: 'cabine da estação do teleférico, na encosta em frente' },
  niveis: [{ nome: 'deck do chalé', y: 0, x0: -14.5, x1: 14.5, z0: -9.6, z1: 9.9 }],
  convidados: 28,
  inicio: [4.4, 7.2, 0],
  // cores de luz e neblina em valores lineares (o motor não converte; antes eram 0x141c38, 0x7f96d0/0x2a2430, 0x9ab0f0 e 0xffa860 lidos como lineares,
  // que saíam desbotados): noite de verdade, sombra no azul do céu, luz quente só onde há lâmpada
  ambiente: {
    ceu: ['#03050f', '#0a1230', '#1c2a55', '#3c4a78'], neblina: [0x02030a, 70, 300], hemi: [0x364ea1, 0x060408, 0.5],
    sol: [0x526fde, 0.6, -16, 26, 20], preenche: [0xff641e, 0.16], exposicao: 0.9, bloom: 0.62,
  },
  // o que os convidados fazem parados em cada tipo de vaga (anims do jogo: 22 mãos para trás, 23 braços cruzados, 24 esfregando as mãos, 25 reverência)
  rotinas: { view: [24, 24, 23, 0], talk: [4, 4, 4, 24] },
  guardaRoupa: {
    ternos: [[0xb0202a, 'suéter de tricô vermelho'], [0x1f3a6a, 'suéter azul-marinho'], [0xece6da, 'suéter de tricô creme'], [0x2f5a3a, 'suéter verde-pinheiro'], [0x6a4630, 'suéter caramelo'], [0x55585f, 'suéter cinza'], [0xd9822a, 'suéter laranja'], [0x16161a, 'suéter preto de gola alta']],
    vestidos: [[0xf4f1ea, 'vestido de lã branco'], [0x7a1a22, 'vestido bordô'], [0x1b1b22, 'vestido preto'], [0x7a9ac8, 'vestido azul-gelo'], [0xb8a07a, 'vestido caramelo'], [0x5a2a4a, 'vestido ameixa']],
    vestidoChance: 0.4, longo: 0.5, tacas: ['tumbler', 'wine', 'tumbler', 'coupe'], drinks: [0x8a1a22, 0x5a3020, 0xf2c14e, 0xb3122e],
    extra(o, r) {
      const C = (a) => a[Math.floor(r() * a.length)];
      const knit = [[0xc8322f, 'vermelho'], [0xf6f3ec, 'branco'], [0x1f3a6a, 'azul'], [0x2f6a3a, 'verde'], [0xe9b23b, 'mostarda'], [0xd96a8a, 'rosa'], [0x3a3a40, 'grafite']];
      o.shoe = C([0x4a2e1c, 0x2a1a12, 0x6a4a2a, 0x1b1b1f]); o.shoeStyle = 'boot';
      // sweaters, jackets and parkas: no lapels or tie, sleeves to the wrist, trousers that do not match the top
      if (!o.dress) { o.knit = true; o.bow = false; o.pocket = 0; o.vest = 0; o.pants = [0x2a3a5a, 0x3a3028, 0x1b1b1f, 0x4a4a52][(o.main >> 3) % 4]; }
      else o.robe = 'round'; // wool dresses with sleeves, no straps in the snow
      if (o.dress) { if (r() < 0.75) { const [c, n] = C([[0xf4f1ea, 'casaco de pele branco'], [0x4a3022, 'casaco de lã marrom'], [0x16161a, 'casaco preto'], [0x6a1a22, 'casaco vinho'], [0xb8956a, 'casaco camelo'], [0x8a8f9a, 'casaco cinza-prata']]); o.coat = c; if (c === 0xf4f1ea) o.furCoat = true; o.name += ', ' + n; } }
      else if (r() < 0.38) { o.stripes = C([0xf6f3ec, 0xc8322f, 0x1f3a6a]); o.name += ', padrão norueguês'; }
      else if (r() < 0.2) { o.coat = C([0x3a2a22, 0x1b1b22, 0x55585f]); o.name += ', sobretudo'; }
      if (r() < 0.55) { const [c, n] = C(knit); o.hat = 'beanie'; o.hatColor = c; o.hatBand = C(knit)[0]; o.name += ', gorro de pompom ' + n; }
      if (r() < 0.5) { const [c, n] = C(knit); o.scarf = c; o.name += ', cachecol ' + n; }
      if (r() < 0.12) { o.glasses = 'goggles'; o.maskColor = C([0xff8a1c, 0x6ad0ff, 0xd9a441]); o.name += ', óculos de esqui'; }
      if (!o.dress && r() < 0.12) { o.gloves = C(knit)[0]; }
      // instrutores de esqui da estação (qualquer convidado pode ser sorteado, o agente também)
      if (!o.dress && r() < 0.1) { Object.assign(o, { main: 0xc8202a, pants: 0x16161a, hat: 'beanie', hatColor: 0x16161a, hatBand: 0x16161a, glasses: 'goggles', maskColor: 0xff9a3c, scarf: 0 }); o.name = 'instrutor de esqui, de suéter vermelho e óculos de neve na testa' + (o.beard ? ', de barba' : ''); }
    },
  },
  elenco: [
    { x: 12.0, z: 5.3, rot: 0.9, anim: 4, fala: 'Joelhos flexionados, peso para a frente. E nada de glühwein antes da pista!', outfit: { dress: false, knit: true, zipJacket: true, shoeStyle: 'boot', main: 0xd01e28, pants: 0x1b1b22, shirt: 0x16161a, tie: 0xd01e28, skin: 2, hair: 0x6b4a2b, hat: 'beanie', hatColor: 0x16161a, hatBand: 0xd01e28, glasses: 'goggles', maskColor: 0xff8a1c, prop: 'pole', gloves: 0x16161a, name: 'instrutor de esqui Jonas, de jaqueta vermelha, gorro preto e óculos de neve' } },
    { x: -8.6, z: -8.45, y: 0.3, rot: 0.15, anim: 6, fala: 'Holadi-ri-diii-hoooo! O eco volta lá do Piz Bernina.', outfit: { dress: false, camisa: true, suspenders: 0x5c3618, tyrolean: true, shoeStyle: 'boot', main: 0xf2ede0, pants: 0x5a3a1c, shirt: 0xf2ede0, tie: 0x2f6a34, skin: 0, hair: 0x6b4a2b, beard: true, hat: 'fedora', hatColor: 0x2f5a2a, hatBand: 0xc8322f, gloves: false, name: 'cantor de iodelei Sepp, de chapéu tirolês verde e suspensórios de couro' } },
    { x: -13.5, z: -3.2, rot: 1.06, anim: 2, fala: 'Canela, cravo, laranja e um segredinho. Mais uma caneca?', outfit: { dress: true, gown: false, dirndl: true, shoeStyle: 'boot', main: 0x1f4a32, skin: 1, hair: 0xd9b46a, hairStyle: 'bun', apron: 0xf3eee2, scarf: 0xc8322f, necklace: true, earring: true, shoe: 0x2a1a12, name: 'barwoman Vreni, de dirndl verde e avental branco, na concha do glühwein' } },
    { x: 1.8, z: -3.56, rot: -0.585, anim: 7, fala: 'Óculos escuros à noite? Querida, a neve reflete os flashes.', outfit: { dress: true, gown: true, satin: true, robe: 'round', fittedSleeves: true, furCoat: true, main: 0xf4f1ea, coat: 0xfbf9f4, skin: 0, hair: 0xe0c07a, hairStyle: 'long', glasses: 'sun', necklace: true, earring: true, glass: 'coupe', drink: 0xf2c14e, accent: 0xc9ced6, name: 'herdeira Anouk von Albis, de casaco de pele branco e óculos escuros' } },
    { x: -9.6, z: 4.4, rot: 0.5, anim: 3, fala: 'Uma pirueta para o júri! Ninguém? Nem uma palminha?', outfit: { dress: true, gown: false, robe: 'round', fittedSleeves: true, skirtStyle: 'flared', shoeStyle: 'skate', main: 0x2a8ac8, skirt: 0xff7aa8, skin: 3, hair: 0x1a1411, hairStyle: 'bun', hat: 'beanie', hatColor: 0xf6f3ec, hatBand: 0xff7aa8, gloves: 0xf6f3ec, scarf: 0xf6f3ec, shoe: 0xf6f3ec, name: 'patinadora Lotte, de saia rodada rosa e gorro branco' } },
    { x: -4.1, z: 7.9, rot: 0.25, anim: 18, fala: 'Mano, o pó tava insano hoje. Vai pro story!', outfit: { dress: false, knit: true, zipJacket: true, shoeStyle: 'boot', main: 0x2aa87a, pants: 0x2a3a5a, shirt: 0x16161a, tie: 0x2aa87a, skin: 4, hair: 0x1a1411, hat: 'beanie', hatColor: 0x1e3a8b, hatBand: 0xffd23f, scarf: 0xffd23f, name: 'snowboarder Kai, de touca azul e cachecol amarelo' } },
    { x: 1.6, z: -8.2, rot: 0.4, anim: 10, fala: 'Fondue de gruyère no terraço, madame. A raclette já vem.', outfit: { dress: false, tails: true, main: 0x16161a, pants: 0x16161a, shirt: 0xf6f3ec, tie: 0x16161a, bow: true, skin: 1, hair: 0xa9a9a9, hairStyle: 'quiff', gloves: 0xf6f3ec, prop: 'tray', name: 'mordomo Albert, de fraque, gravata-borboleta e luvas brancas' } },
    { x: 12.1, z: -0.6, rot: -1.25, anim: 4, fala: 'Patrulha para base: pista Diavolezza fechada. Câmbio.', outfit: { dress: false, knit: true, zipJacket: true, shoeStyle: 'boot', main: 0xf2c230, pants: 0x1b1b22, shirt: 0x16161a, tie: 0xc8202a, skin: 2, hair: 0x3b2a1e, stripes: 0xdfe6ee, hat: 'beanie', hatColor: 0xc8202a, hatBand: 0xf6f3ec, prop: 'radio', name: 'médico da patrulha Dr. Brunner, de jaqueta amarela refletiva e rádio' } },
  ],
  missoes: [
    { k: 'esqui', label: 'Trocar o esqui marcado no rack', where: 'rack de esquis, à direita na frente', s: [12.5, 7.6], l: [13.9, 7.6] },
    { k: 'treno', label: 'Apagar a lanterna do trenó', where: 'trenó, na beira do deck', s: [7.0, 7.7], l: [7.6, 8.9] },
    { k: 'boneco', label: 'Pôr o pacote no boneco de neve', where: 'boneco de neve, na frente', s: [-1.45, 8.6], l: [-2.6, 8.7] },
    { k: 'jacuzzi', label: 'Desligar o aquecedor da jacuzzi', where: 'painel ao lado da jacuzzi', s: [10.5, -5.6], l: [10.0, -6.6] },
    { k: 'radio', label: 'Mexer no rádio da patrulha', where: 'posto da patrulha, à direita', s: [12.5, 1.5], l: [13.6, 1.5] },
    { k: 'lareira', label: 'Acender a lareira do segundo andar', where: 'porta do chalé', s: [0.0, -9.0], l: [0.0, -10.3] },
    { k: 'gondola', label: 'Sinalizar a gôndola com o holofote', where: 'holofote na beira do deck', s: [2.4, 8.2], l: [2.4, 9.3] },
    { k: 'gluhwein', label: 'Batizar o caldeirão de glühwein', where: 'caldeirão ao lado da cabana', s: [-11.3, -1.9], l: [-12.6, -2.6] },
    { k: 'fogueira', label: 'Jogar o pó colorido na fogueira', where: 'fogueira, no centro', s: [0.5, 0.15], l: [0.5, -1.6] },
  ],
  build(K) {
    const T = K.T, M = K.M, R = K.r, V3 = T.Vector3;
    const sm = (a, b, x) => { const t = Math.max(0, Math.min(1, (x - a) / (b - a))); return t * t * (3 - 2 * t); };
    // ------------------------------------------------------------ materiais e texturas
    const snow = new T.MeshLambertMaterial({ color: 0xc4d0e8, emissive: 0x060b18 });
        const woodD = K.mat(0x3e2616, { roughness: 0.75 }), woodM = K.mat(0x6a4426, { roughness: 0.7 }), woodL = K.mat(0x9a6a3a, { roughness: 0.7 });
    const wool = K.mat(0xf3eee2, { roughness: 1 }), redPaint = K.mat(0xb8262a, { roughness: 0.5 }), greenPaint = K.mat(0x2a5a3a, { roughness: 0.6 });
    const stoneM = K.mat(0x8a8a90, { roughness: 0.9 });
    const logTex = K.canvasTex(512, 512, (g, w, h) => {
      const n = 14, s = h / n;
      for (let i = 0; i < n; i++) {
        const y = i * s, base = 120 + R() * 25; const gr = g.createLinearGradient(0, y, 0, y + s);
        gr.addColorStop(0, `rgb(${base * 0.55},${base * 0.33},${base * 0.18})`); gr.addColorStop(0.45, `rgb(${base},${base * 0.66},${base * 0.38})`); gr.addColorStop(1, `rgb(${base * 0.4},${base * 0.24},${base * 0.12})`);
        g.fillStyle = gr; g.fillRect(0, y, w, s);
        for (let k = 0; k < 10; k++) { g.strokeStyle = `rgba(50,25,10,${0.1 + R() * 0.15})`; g.lineWidth = 1; g.beginPath(); const yy = y + 4 + R() * (s - 8); g.moveTo(0, yy); g.bezierCurveTo(w * 0.3, yy + R() * 4 - 2, w * 0.6, yy + R() * 4 - 2, w, yy); g.stroke(); }
        if (R() < 0.6) { g.fillStyle = 'rgba(40,20,8,.55)'; g.beginPath(); g.ellipse(R() * w, y + s / 2, 4 + R() * 4, 3, 0, 0, 7); g.fill(); }
        g.fillStyle = 'rgba(20,10,4,.8)'; g.fillRect(0, y + s - 2, w, 2);
      }
      K.grain(g, w, h, 12);
    }, [0.25, 0.25]);
    const plankV = K.canvasTex(256, 256, (g, w, h) => {
      for (let i = 0; i < 8; i++) { const v = 70 + R() * 20; g.fillStyle = `rgb(${v},${v * 0.6},${v * 0.36})`; g.fillRect(i * 32, 0, 32, h); g.fillStyle = 'rgba(15,8,3,.85)'; g.fillRect(i * 32, 0, 3, h); g.fillStyle = 'rgba(255,220,180,.06)'; g.fillRect(i * 32 + 3, 0, 4, h); }
      K.grain(g, w, h, 10);
    }, [1, 1]);
    plankV.repeat.set(0.4, 0.4);
    const stoneTex = K.canvasTex(256, 256, (g, w, h) => {
      g.fillStyle = '#3a3a40'; g.fillRect(0, 0, w, h);
      for (let j = 0; j < 8; j++) for (let i = 0; i < 6; i++) { const v = 110 + R() * 60; g.fillStyle = `rgb(${v},${v - 4},${v - 10})`; g.beginPath(); g.ellipse(i * 44 + (j % 2) * 22 + 10, j * 32 + 16, 19 + R() * 4, 13 + R() * 3, R() * 0.4, 0, 7); g.fill(); }
      K.grain(g, w, h, 18);
    }, [1, 1]);
    stoneTex.repeat.set(0.6, 0.6);
    const logMat = K.texMat(logTex, { roughness: 0.8 }), plankMat = K.texMat(plankV, { roughness: 0.8 }), stoneMat = K.texMat(stoneTex, { roughness: 0.95 });
    const plaid = K.canvasTex(128, 128, (g, w, h) => { g.fillStyle = '#9a1c22'; g.fillRect(0, 0, w, h); g.fillStyle = 'rgba(20,20,30,.55)'; for (let k = 0; k < 4; k++) { g.fillRect(k * 32 + 10, 0, 10, h); g.fillRect(0, k * 32 + 10, w, 10); } g.fillStyle = 'rgba(240,220,150,.5)'; for (let k = 0; k < 4; k++) { g.fillRect(k * 32 + 26, 0, 2, h); g.fillRect(0, k * 32 + 26, w, 2); } });
    const plaidMat = K.texMat(plaid, { roughness: 0.95 });

    // ------------------------------------------------------------ relevo, neve e cumeadas dos Alpes
    const landscape=K.group();landscape.name='Paisagem alpina ao luar';
    const cableTerminals=[[-62,-46],[-72,-143]];
    const cableSpan=new V3(cableTerminals[1][0]-cableTerminals[0][0],0,cableTerminals[1][1]-cableTerminals[0][1]);
    const cableRun=cableSpan.length();
    cableSpan.normalize();
    const cableCross=new V3(-cableSpan.z,0,cableSpan.x);
    const liftDistance=(x,z)=>{
      const dx=x-cableTerminals[0][0],dz=z-cableTerminals[0][1];
      return [dx*cableSpan.x+dz*cableSpan.z,dx*cableCross.x+dz*cableCross.z];
    };
    const terrainStep=2.5;
    const hgt=(x,z)=>{
      const ax=Math.abs(x),d=Math.max(ax-15.6,z-10.9,-12.5-z,0);
      if(d===0)return -.6;
      const rim=sm(0,7,d);
      const drift=.125*Math.sin(.64*x+.25*z+.37*Math.sin(z*.54))+
        .084*Math.cos(.32*x-.76*z)+.053*Math.sin(x*1.12-z*.93);
      const wind=.43*Math.sin(x*.21+z*.13)+.59*Math.sin(x*.07-z*.19)+.12*Math.sin(x*.5+z*.4);
      return -.6+rim*(wind+drift)
        -sm(12,28,z)*7*(1-sm(30,70,ax)*.5)
        +sm(34,54,z)*17+sm(20,60,ax)*9+Math.max(0,-z-45)*.5;
    };
    const heightOnSnow=(x,z)=>{
      const step=terrainStep,gx=Math.floor(x/step)*step,gz=Math.floor(z/step)*step;
      const u=(x-gx)/step,v=(z-gz)/step;
      if(u+v<=1)return (1-u-v)*hgt(gx,gz)+u*hgt(gx+step,gz)+v*hgt(gx,gz+step);
      return (1-u)*hgt(gx,gz+step)+(1-v)*hgt(gx+step,gz)+(u+v-1)*hgt(gx+step,gz+step);
    };
    const snowGrain=K.canvasTex(512,512,(g,w,h)=>{
      const grain=K.rng(82714);
      g.fillStyle='#c5d0df';g.fillRect(0,0,w,h);
      for(let i=0;i<1320;i++){
        const x=grain()*w,y=grain()*h,l=2+grain()*53,thickness=1+grain()*7;
        const tone=i%4===0?'222,230,240':i%3===0?'151,169,198':'196,214,231';
        const opacity=.023+grain()*.073;
        g.fillStyle='rgba('+tone+','+opacity+')';
        const angle=-.44+grain()*.34;
        for(const dx of x<l?[0,w]:x>w-l?[0,-w]:[0])for(const dy of y<l?[0,h]:y>h-l?[0,-h]:[0]){
          g.beginPath();g.ellipse(x+dx,y+dy,l,thickness,angle,0,Math.PI*2);g.fill();
        }
      }
      for(let i=0;i<2300;i++){
        const v=grain(),x=grain()*w,y=grain()*h;
        g.fillStyle=v>.53?'rgba(246,248,253,.14)':'rgba(158,177,205,.12)';
        g.fillRect(x,y,.7+v*1.5,.7+v*1.2);
      }
    },[19,16]);
    const snowField=K.texMat(snowGrain,{vertexColors:true,relief:.24,roughness:.96,emissive:0x40537d,
      emissiveIntensity:.24,metalness:0,envMapIntensity:.16});
    {
      const geo=new T.PlaneGeometry(320,270,320/terrainStep,270/terrainStep).rotateX(-Math.PI*.5).translate(0,0,-25);
      const p=geo.attributes.position,colors=new Float32Array(p.count*3);
      for(let i=0;i<p.count;i++)p.setY(i,hgt(p.getX(i),p.getZ(i)));
      geo.computeVertexNormals();
      const n=geo.attributes.normal,snowTone=new T.Color(),litSnow=new T.Color(0xbfcddc),shadow=new T.Color(0x7488a9);
      const windRock=new T.Color(0x7a8194);
      for(let i=0;i<p.count;i++){
        const x=p.getX(i),z=p.getZ(i),steep=1-n.getY(i);
        const drift=.32+.19*Math.sin(.17*x+.08*z)+.13*Math.cos(.43*x-.20*z);
        const glitter=R();
        snowTone.copy(litSnow).lerp(shadow,drift*.72+.33*steep).lerp(windRock,sm(.13,.50,steep)*.42)
          .multiplyScalar(.91+glitter*.125);
        snowTone.toArray(colors,i*3);
      }
      geo.setAttribute('color',new T.BufferAttribute(colors,3));
      K.add(geo,snowField,0,0,0,{cast:false}).name='Terreno alpino com neve em relevo';
    }

    const escarpments=K.group(0,0,0,0,landscape);escarpments.name='Picos e cumeadas recortadas';
    const granite=K.vcol({roughness:.98,emissive:0x435579,emissiveIntensity:.28,metalness:.0,envMapIntensity:.15});
    const massifMat=K.vcol({roughness:.98,emissive:0x526485,emissiveIntensity:.42,envMapIntensity:.15});
    const profiles=[[.001,1],[.105,.93],[.26,.78],[.41,.61],[.56,.46],[.72,.30],[.86,.15],[.94,.035],[1,0]];
    const makeMassif=([x,z,radius,height],index)=>{
      const wind=K.rng(2417+index*87),sides=42,points=[],tri=[],colors=[];
      const tint=new T.Color(),rock=new T.Color(0x8d95a7),ice=new T.Color(0xadc1d9),white=new T.Color(0xcad9eb);
      const skew=(wind()-.5)*.21,rotation=wind()*Math.PI*2,castX=Math.cos(rotation),castZ=Math.sin(rotation);
      const grooves=Array.from({length:sides},()=>.76+wind()*.33);
      const shoulders=[2.2+wind()*1.5,4.8+wind()*.74];
      const origin=hgt(x,z)-7.5;
      for(const [j,[ratio,y]] of profiles.entries())for(let i=0;i<sides;i++){
        const a=i*Math.PI*2/sides,slope=.78+.17*Math.cos(a*3+skew*3)+.15*Math.sin(a*7+.64*j);
        const shouldersY=shoulders.reduce((v,theta)=>{
          const nearby=Math.pow(Math.max(0,Math.cos(a-theta)),10);
          return Math.max(v,nearby*.14*Math.sin(Math.PI*ratio));
        },0);
        const r=radius*ratio*(.82+.16*grooves[i])*slope;
        const localX=r*Math.cos(a)+skew*radius*(1-ratio)**2,localZ=.82*r*Math.sin(a);
        const wx=x+localX*castX-localZ*castZ,wz=z+localX*castZ+localZ*castX;
        const shelf=.058*Math.sin(12*a+ratio*14)+.027*Math.cos(7*a-j*.42);
        let wy=origin+height*(y+shouldersY+shelf*Math.sin(Math.PI*ratio));
        if(j===profiles.length-1)wy=Math.min(wy,hgt(wx,wz)-8.5);
        const [along,across]=liftDistance(wx,wz);
        if(along> -7&&along<cableRun+8){
          const edge=sm(4.5,15.5,Math.abs(across));
          wy=T.MathUtils.lerp(Math.min(wy,heightOnSnow(wx,wz)+.18),wy,edge);
        }
        points.push(wx-x,wy-origin,wz-z);
        const frost=sm(.33,.78,y+.17*Math.sin(a*5.3+j*.63)+.19*Math.cos(a*3+skew*4));
        const veining=.5+.5*Math.sin(a*17+j*1.86+Math.sin(a*9)*.96);
        tint.copy(rock).lerp(ice,Math.pow(frost,.72)).lerp(white,sm(.57,1,frost)*(.37+.45*veining))
          .multiplyScalar(.81+.18*grooves[i]+.12*veining);
        colors.push(tint.r,tint.g,tint.b);
        if(j+1<profiles.length){
          const a0=j*sides+i,b=j*sides+(i+1)%sides;
          tri.push(a0,a0+sides,b,b,a0+sides,b+sides);
        }
      }
      const tip=points.length/3;
      points.push(skew*radius*castX,height,skew*radius*castZ);
      colors.push(colors[0],colors[1],colors[2]);
      for(let i=0;i<sides;i++)tri.push(i,tip,(i+1)%sides);
      const geom=new T.BufferGeometry();
      geom.setAttribute('position',new T.Float32BufferAttribute(points,3));geom.setAttribute('color',new T.Float32BufferAttribute(colors,3));
      geom.setIndex(tri);geom.computeVertexNormals();
      K.add(geom,massifMat,x,origin,z,{parent:escarpments,cast:false}).name='Cume alpino com afloramentos '+(index+1);
    };
    [[-120,-175,55,95],[-70,-200,60,120],[-15,-185,48,105],[40,-205,62,128],[95,-180,55,100],[150,-170,50,85],
      [-160,-150,45,70],[10,-150,34,60],[-45,-150,32,52],[70,-140,30,50],[120,-130,34,46],[-100,-125,30,44]].forEach(makeMassif);
    {
      const dusk=new T.Color(0x6c799a),crests=new T.Color(0x9cabc0),c=new T.Color();
      const apron=(name,w,d,x,z,cols,rows,edge)=>{
        const geo=new T.PlaneGeometry(w,d,cols,rows).rotateX(-Math.PI*.5).translate(x,0,z);
        const p=geo.attributes.position,colors=new Float32Array(p.count*3);
        for(let i=0;i<p.count;i++){
          const x=p.getX(i),z=p.getZ(i),fade=edge(x,z);
          const slope=4.1*Math.cos(x*.033+z*.017)+2.8*Math.sin(x*.068-z*.035);
          p.setY(i,hgt(x,z)+fade*slope);
          c.copy(dusk).lerp(crests,.26+.21*Math.sin(x*.081+z*.036)**2+.22*fade).toArray(colors,i*3);
        }
        geo.setAttribute('color',new T.BufferAttribute(colors,3));geo.computeVertexNormals();
        K.add(geo,granite,0,0,0,{parent:landscape,cast:false}).name=name;
      };
      const behind=z=>sm(0,111,-160-z);
      apron('Planaltos de neve sob os maciços distantes',500,120,0,-220,200,20,(x,z)=>behind(z));
      for(const s of [-1,1]){
        apron('Continuação lateral da encosta '+(s<0?'oeste':'leste'),90,270,s*205,-25,36,108,
          (x,z)=>sm(6,88,Math.abs(x)-160)*sm(0,24,z+160));
      }
    }
    {
      const silhouette=[],tint=[],faces=[];
      const farRock=new T.Color(0x6e7b9c),farSnow=new T.Color(0xa1b0c9),color=new T.Color();
      const count=85;
      for(let row=0;row<5;row++)for(let k=0;k<count;k++){
        const x=-250+k*6;
        const crest=117+21*Math.sin(x*.035+1)+17*Math.sqrt(Math.abs(Math.cos(x*.027+.96)))+
          9*Math.sin(x*.103)+4*Math.cos(x*.221);
        const z=-224-row*7.4+8*Math.sin(x*.022+row*.66);
        const y=T.MathUtils.lerp(14,crest,row*.25);
        silhouette.push(x,y,z);
        color.copy(farRock).lerp(farSnow,row*.127+.054*Math.cos(k*1.71+row*.75));
        tint.push(color.r,color.g,color.b);
        if(row<4&&k<count-1){
          const a=row*count+k,b=a+count;
          faces.push(a,a+1,b,a+1,b+1,b);
        }
      }
      const g=new T.BufferGeometry();
      g.setAttribute('position',new T.Float32BufferAttribute(silhouette,3));
      g.setAttribute('color',new T.Float32BufferAttribute(tint,3));
      g.setIndex(faces);g.computeVertexNormals();
      K.add(g,granite,0,0,0,{parent:landscape,cast:false}).name='Cordilheira distante com linha contínua de cumeadas';
    }
    {
      const stoneShape=new T.IcosahedronGeometry(1,1),pts=stoneShape.attributes.position;
      for(let i=0;i<pts.count;i++){
        const x=pts.getX(i),y=pts.getY(i),z=pts.getZ(i),fracture=1+.13*Math.sin(x*17+z*4)-.083*Math.cos(z*9+y*21);
        pts.setXYZ(i,x*fracture,Math.max(-.18,y*.63*fracture),z*fracture);
      }
      stoneShape.computeVertexNormals();
      const rr=K.rng(242371),out=[[],[]];
      for(let i=0;i<37;i++){
        const sign=i%2?1:-1,x=sign*(27+rr()*38),z=-41+rr()*70;
        const [along,cross]=liftDistance(x,z);
        if(along> -6&&along<cableRun+7&&Math.abs(cross)<5)continue;
        const span=.19+rr()*.58;
        out[i%2].push([x,heightOnSnow(x,z)-.018,z,rr()*6,[span,span*.88,span*.94]]);
      }
      out.forEach((profile,i)=>K.inst(stoneShape,K.mat(i?0x8d94a5:0x797c8a,{roughness:.98,
        emissive:0x485575,emissiveIntensity:.22}),profile,{parent:landscape,cast:false}).name='Afloramentos rochosos no vale '+(i+1));
    }

    // Lua texturizada em volume e estrelas com intensidades individuais.
    {
      const moonTex=K.canvasTex(512,256,(g,w,h)=>{
        const lunar=K.rng(63721);
        g.fillStyle='#e7e9df';g.fillRect(0,0,w,h);
        for(let i=0;i<105;i++){
          const x=lunar()*w,y=lunar()*h,r=1+lunar()*25;
          const faded=g.createRadialGradient(x,y,r*.09,x,y,r);
          faded.addColorStop(0,'rgba(116,124,125,.22)');faded.addColorStop(.72,'rgba(138,143,142,.13)');
          faded.addColorStop(.84,'rgba(233,239,226,.18)');faded.addColorStop(1,'rgba(225,234,228,0)');
          g.fillStyle=faded;g.fillRect(x-r,y-r,r*2,r*2);
        }
      });
      const moonCenter=[166,173,-217];
      const orb=K.add(new T.SphereGeometry(7.25,24,13),new T.MeshBasicMaterial({color:new T.Color(0xe8edf4).multiplyScalar(1.13),
        map:moonTex,toneMapped:false,fog:false}),...moonCenter,{parent:landscape,cast:false});
      orb.name='Lua com relevo aparente de crateras';
      orb.rotation.set(.30,.44,.12);
      const halo=K.halo(...moonCenter,12,0xc6dafa,.20,landscape);
      halo.name='Halo frio da lua';halo.material.fog=false;
      const stars=[],tones=[],starTone=new T.Color(),starRng=K.rng(51704);
      for(let k=0;k<700;k++){
        const a=R()*Math.PI*2,e=.12+R()*1.2;
        stars.push(Math.cos(a)*Math.cos(e)*390,20+Math.sin(e)*380,Math.sin(a)*Math.cos(e)*390-40);
        const n=.32+Math.pow(starRng(),3.2)*.84;
        starTone.setRGB(n*(.88+starRng()*.12),n*(.87+starRng()*.11),n);
        tones.push(starTone.r,starTone.g,starTone.b);
      }
      const g=new T.BufferGeometry();
      g.setAttribute('position',new T.Float32BufferAttribute(stars,3));
      g.setAttribute('color',new T.Float32BufferAttribute(tones,3));
      const sparkle=new T.Points(g,new T.PointsMaterial({vertexColors:true,size:1.42,sizeAttenuation:false,
        transparent:true,depthWrite:false,opacity:.89,map:K.radialTex,fog:false}));
      sparkle.name='Setecentas estrelas com variação de brilho';landscape.add(sparkle);
    }

    const winterVehicles=[
      [-18,2.5,.30,0xc14349,'Moto de neve vermelha, unidade 01','ALP 01'],
      [-18.6,6,.15,0x497b9c,'Moto de neve azul, unidade 02','ALP 02'],
      [19,6.5,2.9,0xd9af46,'Moto de neve amarela, unidade 03','ALP 03'],
    ];
    const saunaSite=[19,-3];
    const outdoorClearance=[
      [...saunaSite,1.38,1.95],
      ...winterVehicles.map(([x,z])=>[x,z,1.50,.92]),
    ];
    const clearOutdoorEquipment=(x,z,padX,padZ)=>{
      for(const [cx,cz,halfX,halfZ] of outdoorClearance){
        if(Math.abs(x-cx)<halfX+padX&&Math.abs(z-cz)<halfZ+padZ){
          x=cx+Math.sign(cx)*(halfX+padX+.07);
        }
      }
      return x;
    };

    const clearLiftTrees=(x,z,scale)=>{
      const [run,across]=liftDistance(x,z),margin=1.51*scale;
      if(run< -5.2-margin||run>cableRun+5.2+margin)return [x,z];
      const clearance=(run<4.35+margin||run>cableRun-4.35-margin?4.03:2.94)+margin;
      if(Math.abs(across)>=clearance)return [x,z];
      const shift=(across<0?-1:1)*(clearance+.12)-across;
      return [x+cableCross.x*shift,z+cableCross.z*shift];
    };

    // ------------------------------------------------------------ pinheiros assimétricos, com tronco, ramos e neve sobre a copa
    const forest=K.group(0,0,0,0,landscape);forest.name='Floresta de pinheiros nevados';
    const treeMaterial=K.vcol({roughness:.97,emissive:0x2b4059,emissiveIntensity:.24,envMapIntensity:.15});
    const variants=[{seed:1,width:1.02,height:1},{seed:2,width:.88,height:1.08},{seed:3,width:1.088,height:.90}];
    const branchRing=[[0,.31],[.13,1],[.40,.79],[.73,.41],[1,.025]];
    const tiers=[[.65,1.14,1.02],[1.34,1.20,.84],[2.08,1.05,.61],[2.69,.976,.393]];
    const crownAt=(tier,y,a,v,r)=>{
      const [bottom,height,spread]=tiers[tier];
      const fall=.109*Math.cos(a*3+v.seed*1.17+tier*.88)+.058*Math.sin(a*5+v.seed*2.11)+.029*Math.sin(a*7-tiers[tier][0]);
      const jag=.80+.18*Math.cos(a*5+tier*1.28+v.seed*.44)+.10*Math.cos(a*9+tier*2.02)+.082*Math.sin(a*3+v.seed);
      const u=spread*v.width*jag*r;
      return [u*Math.cos(a)+.067*Math.cos(tier*1.31+v.seed)*tier*.32,
        (bottom+y*height+fall*(1-y))*v.height,u*Math.sin(a)+.075*Math.sin(tier*1.27+v.seed)*tier*.33];
    };
    const createPine=(v,sides)=>{
      const pos=[],col=[],meshIndices=[];
      const needles=[0x375a4f,0x3d6356,0x2f4f47,0x3a594e].map(tone=>new T.Color(tone));
      const snowTop=new T.Color(0xdce4ee),snowShade=new T.Color(0x95a9c3),c=new T.Color();
      const cedarBark=new T.Color(0x694e46);
      const write=(point,color)=>{
        pos.push(...point);
        col.push(color.r,color.g,color.b);
      };
      const nextRing=(start,ring)=>{
        for(let i=0;i<sides;i++){
          const a=start+ring*sides+i,b=start+ring*sides+(i+1)%sides;
          meshIndices.push(a,a+sides,b,b,a+sides,b+sides);
        }
      };
      const trunk=[[.008,.154,.04],[.41,.134,.045],[.86,.100,-.044],[1.54,.072,.037],[2.24,.043,-.026],[3.14,.021,.023]];
      for(const [j,[y,r,lean]] of trunk.entries()){
        for(let i=0;i<sides;i++){
          const a=i*Math.PI*2/sides,d=r*(.91+.18*Math.sin(i*2.4));
          c.copy(cedarBark).multiplyScalar(.73+.28*Math.sin(i*1.42+.44)**2);
          write([lean+Math.cos(a)*d,y*v.height,Math.sin(a)*d],c);
        }
        if(j<trunk.length-1)nextRing(0,j);
      }
      for(const [j] of tiers.entries()){
        const start=pos.length/3;
        for(const [k,[y,r]] of branchRing.entries()){
          for(let i=0;i<sides;i++){
            const a=i*Math.PI*2/sides,season=.5+.5*Math.sin(a*3+v.seed*2.21+j*.83);
            const flakes=sm(.32,.83,season+.25*Math.sin(a*4+j*2.3));
            const snowness=sm(.09,.67,y)*.44+.81*flakes*sm(.02,.39,y)*(1-.28*j/tiers.length);
            c.copy(needles[(j+v.seed)%needles.length]).multiplyScalar(.79+.21*Math.sin(i*1.33+k*.51+j)**2);
            c.lerp(snowShade,snowness*.52).lerp(snowTop,snowness*.71);
            write(crownAt(j,y,a,v,r),c);
          }
          if(k<branchRing.length-1)nextRing(start,k);
        }
      }
      const g=new T.BufferGeometry();
      g.setAttribute('position',new T.Float32BufferAttribute(pos,3));g.setAttribute('color',new T.Float32BufferAttribute(col,3));
      g.setIndex(meshIndices);g.computeVertexNormals();return g;
    };
    const trees=variants.map((v,i)=>createPine(v,i?10:13));
    const pineCord=K.mat(0x42444a,{roughness:.88,emissive:0x4a4548,emissiveIntensity:.20});
    const lightPath=(form,turns,segments)=>{
      const at=u=>{
      const y=.91+u*2.62,a=u*Math.PI*2*turns+1.23;
      let radius=-1,point=[0,y,0];
      for(const [j,[bottom,dy]] of tiers.entries()){
        const q=(y-bottom)/dy;
        if(q<.04||q>1)continue;
        const [lo,hi]=branchRing.slice(0,-1).map((pair,i)=>[pair,branchRing[i+1]])
          .find(([lo,hi])=>q>=lo[0]&&q<=hi[0]);
        const r=T.MathUtils.lerp(lo[1],hi[1],(q-lo[0])/(hi[0]-lo[0]));
        const test=crownAt(j,q,a,form,r),span=Math.hypot(test[0],test[2]);
        if(span>radius){radius=span;point=test;}
      }
      return new V3(point[0]+Math.cos(a)*.041,point[1]+.022,point[2]+Math.sin(a)*.041);
    };
      return new T.CatmullRomCurve3(Array.from({length:segments+1},(_,k)=>at(k/segments)));
    };
    const pineSite=(x,z,scale)=>{
      const [clearX,clearZ]=clearLiftTrees(x,z,scale);
      return [clearX,heightOnSnow(clearX,clearZ)-.045*scale,clearZ,R()*6,scale];
    };
    {
      const list=[[],[],[]],lit=[],sockets=[];
      const put=(x,z,scale)=>{
        const v=list.reduce((n,group)=>n+group.length,0)%3;
        list[v].push(pineSite(x,z,scale));
      };
      for(let k=0;k<40;k++){
        const side=k%2?1:-1,x=side*(16.5+R()*6.5),z=-12+R()*26,scale=.45+R()*.45;
        const cover=1.39*scale;
        put(clearOutdoorEquipment(x,z,cover,cover),z,scale);
      }
      for(let k=0;k<120;k++){
        const side=k%2?1:-1,x=side*(25+R()*50),z=-50+R()*90;
        put(x,z,2+R()*2.2);
      }
      for(let k=0;k<170;k++){
        const x=-90+R()*180,z=-24-R()*90;
        if(Math.abs(x)<15&&z> -26)continue;
        put(x,z,2.2+R()*2.4);
      }
      for(let k=0;k<26;k++){
        const x=-40+R()*80,z=14+R()*16;
        if(Math.abs(x-4)<4)continue;
        put(x,z,.35+R()*.3);
      }
      for(let k=0;k<70;k++){
        const x=-70+R()*140,z=44+R()*40;
        if(Math.abs(x-4)<9&&z<56)continue;
        put(x,z,1.8+R()*2);
      }
      list.forEach((batch,i)=>K.inst(trees[i],treeMaterial,batch,{parent:forest,cast:false})
        .name=i?'Pinheiros da encosta, variante '+(i+1):'Pinheiros da encosta e dos acessos');
      const winterDecor=K.group(0,0,0,0,forest);winterDecor.name='Quatro pinheiros iluminados no inverno';
      [[-13.2,-20.5,2.6],[13.6,-21.5,2.3],[-20,-16,2.0],[21,-13,1.9]].forEach(([x,z,s],i)=>{
        const slot=pineSite(x,z,s),arm=K.group(slot[0],slot[1],slot[2],slot[3],winterDecor);
        arm.name='Pinheiro decorado '+(i+1);
        arm.scale.setScalar(s);
        const form=variants[0],shell=K.add(trees[0],treeMaterial,0,0,0,{parent:arm,cast:false});
        shell.name='Copa nevada do pinheiro decorado';
        const rope=lightPath(form,7,105);
        K.add(new T.TubeGeometry(rope,142,.010,4),pineCord,0,0,0,{parent:arm,cast:false}).name='Cabo de luzes junto aos ramos';
        arm.updateWorldMatrix(true,false);
        for(let j=0;j<90;j++){
          const p=arm.localToWorld(rope.getPoint(j/89));
          sockets.push([p.x,p.y+.009,p.z,0,[1,s*.61,1]]);
          lit.push([p.x,p.y-.020,p.z,j%3,s*.49+.23]);
        }
      });
      K.inst(new T.CylinderGeometry(.035,.029,.062,5),pineCord,sockets,{parent:winterDecor,cast:false}).name='Soquetes dos pinheiros iluminados';
      const fairy=[0xffcb84,0xfd8087,0xa8ddff].map((c,i)=>{
        const mat=K.glow(c,2.1),positions=lit.filter(row=>row[3]===i).map(([x,y,z,,s])=>[x,y,z,0,[s,s*1.22,s]]);
        K.inst(new T.SphereGeometry(.052,7,4),mat,positions,{parent:winterDecor,cast:false}).name='Luzes dos pinheiros '+(i+1);
        return [mat,new T.Color(c)];
      });
      const star=K.group(-13.2,heightOnSnow(-13.2,-20.5)+(3.67-.045)*2.6,-20.5,0,winterDecor);star.name='Estrela volumétrica no pinheiro mais alto';
      const shape=new T.Shape();
      for(let i=0;i<10;i++){
        const a=i*Math.PI/5+Math.PI*.5,r=i%2?.105:.233,x=Math.cos(a)*r,y=Math.sin(a)*r;
        if(i===0)shape.moveTo(x,y);else shape.lineTo(x,y);
      }
      shape.closePath();
      const brilliant=K.glow(0xffd486,1.85);
      K.add(new T.ExtrudeGeometry(shape,{depth:.044,bevelEnabled:true,bevelSize:.008,bevelThickness:.008,bevelSegments:1}),
        brilliant,0,0,0,{parent:star,cast:false});
      K.halo(0,0,0,.44,0xffd486,.31,star);
      K.tick((dt,t)=>fairy.forEach(([m,c],i)=>m.color.copy(c).multiplyScalar(1.42+.55*Math.sin(t*2.12+i*1.83)**2)));
    }

    // ------------------------------------------------------------ deck de madeira, neve nas bordas, guarda-corpo
    const deckTex = K.canvasTex(1024, 1024, (g, w, h) => {
      const n = 16, s = h / n;
      for (let i = 0; i < n; i++) { let x = -R() * 300; while (x < w) { const L = 280 + R() * 400, v = 105 + R() * 30; g.fillStyle = `rgb(${v},${v * 0.66},${v * 0.42})`; g.fillRect(x, i * s, L, s); for (let k = 0; k < 6; k++) { g.strokeStyle = `rgba(60,30,12,${0.08 + R() * 0.1})`; g.beginPath(); const yy = i * s + 3 + R() * (s - 6); g.moveTo(x, yy); g.lineTo(x + L, yy + R() * 3 - 1.5); g.stroke(); } g.fillStyle = 'rgba(25,12,5,.9)'; g.fillRect(x + L - 2, i * s, 2, s); g.fillStyle = 'rgba(30,20,10,.6)'; g.fillRect(x + 10, i * s + s / 2 - 2, 3, 3); g.fillRect(x + L - 14, i * s + s / 2 - 2, 3, 3); x += L; } g.fillStyle = 'rgba(15,8,3,.95)'; g.fillRect(0, i * s + s - 3, w, 3); }
      for (let k = 0; k < 160; k++) { g.fillStyle = `rgba(235,242,255,${0.05 + R() * 0.12})`; g.beginPath(); g.ellipse(R() * w, R() * h, 6 + R() * 26, 3 + R() * 6, 0, 0, 7); g.fill(); }
      K.grain(g, w, h, 10);
    }, [10, 7]);
    const deck=K.group();deck.name='Deck de madeira do Chalet Edelweiss';
    const deckPart=(name,x=0,y=0,z=0,parent=deck)=>{
      const g=K.group(x,y,z,0,parent);g.name=name;return g;
    };
    const deckBox=(parent,w,h,d,x,y,z,mat,bevel=.015)=>{
      return K.add(MIRA_BEVELED_PANEL(T,w,h,d,bevel),mat,x,y,z,{parent,cast:false});
    };
    const deckJuntar=(parent,name,parts,mat,praUV)=>{
      const g=K.juntar(parts);
      if(praUV){
        const pos=g.attributes.position,uv=new Float32Array(pos.count*2);
        for(let i=0;i<pos.count;i++){
          uv[i*2]=pos.getX(i)*praUV[0]+pos.getZ(i)*praUV[1];
          uv[i*2+1]=pos.getY(i)*praUV[2]+pos.getZ(i)*praUV[3];
        }
        g.setAttribute('uv',new T.BufferAttribute(uv,2));
      }
      const mesh=K.add(g,mat,0,0,0,{parent,cast:false});mesh.name=name;return mesh;
    };
    const deckBeam=(a,b,w,d)=>{
      const start=new V3(...a),end=new V3(...b),delta=end.clone().sub(start);
      const q=new T.Quaternion().setFromUnitVectors(new V3(0,1,0),delta.clone().normalize());
      return new T.BoxGeometry(w,delta.length(),d).applyMatrix4(new T.Matrix4().makeRotationFromQuaternion(q))
        .translate(...start.lerp(end,.5).toArray());
    };
    const deckRng=K.rng(740178);
    const railStain=K.mat(0x604339,{roughness:.87,emissive:0x4b3127,emissiveIntensity:.26});
    const railCap=K.mat(0x82563d,{roughness:.82,emissive:0x78503a,emissiveIntensity:.29});
    const footingRock=K.mat(0x686771,{roughness:.96,emissive:0x474553,emissiveIntensity:.28});
    const ironWork=K.metal(0x343943,.69);
    const deckTint=K.vcol({roughness:.84,emissive:0x5a473a,emissiveIntensity:.26});
    const snowTint=K.vcol({roughness:.97,emissive:0x354f80,emissiveIntensity:.4});
    const woodGrain=K.canvasTex(256,128,(g,w,h)=>{
      const rng=K.rng(17748);
      g.fillStyle='#b88c69';g.fillRect(0,0,w,h);
      for(let i=0;i<186;i++){
        const z=rng()*h,x=rng()*w,y=rng()*.9+.39;
        g.strokeStyle=i%4===0?'rgba(251,215,173,.25)':'rgba(66,38,24,.19)';g.lineWidth=y;
        g.beginPath();g.moveTo(x-90,z);g.bezierCurveTo(x,z+Math.sin(i)*2.4,x+82,z-1.9,x+231,z+2.2);g.stroke();
      }
      for(const [x,y] of [[.42,.33],[.83,.72]])for(let i=0;i<8;i++){
        g.strokeStyle='rgba(73,41,22,.21)';g.lineWidth=.6;
        g.beginPath();g.ellipse(x*w,y*h,(i+1)*3.7,.68+i*1.22,-.17,0,Math.PI*2);g.stroke();
      }
      K.grain(g,w,h,7);
    },[1,1]);
    const plankSurface=K.texMat(woodGrain,{color:0xd6b198,vertexColors:true,roughness:.79,metalness:.011,
      relief:.24,emissive:0x695048,emissiveIntensity:.19});
    const screwSurface=K.vcol({roughness:.58,metalness:.31,emissive:0x53515d,emissiveIntensity:.18});
    const floor=deckPart('Assoalho de tábuas com juntas e fixações');
    const backing=K.floor(-14.8,-10.4,14.8,10.3,deckTex,{parent:floor,y:-.021,
      m:{color:0x5e483d,roughness:.96,envMapIntensity:.13}});
    backing.name='Fundo escuro nas juntas';
    const zones=Array.from({length:12},()=>({boards:[],nails:[],layout:[]}));
    const plankTones=[0xa5754d,0x996641,0xb18156,0x916345,0xaa7752,0x987052,0xb58966,0x9d724b,0xa47951];
    const cols=64,step=20.7/cols;
    for(let i=0;i<cols;i++){
      const z=-10.4+step*(i+.5),cuts=[-14.80];
      const offset=((i*7)%11)*.32;
      for(let x=-14.8+2.77+offset;x<13.5;x+=3.90)cuts.push(x+(deckRng()-.5)*.364);
      cuts.push(14.80);
      for(let j=0;j<cuts.length-1;j++){
        const a=cuts[j]+.013,b=cuts[j+1]-.013,width=b-a,mid=(a+b)*.5;
        const dz=step-.019,edge=.021+deckRng()*.015;
        const outline=[[-width*.5+edge,-dz*.5],[width*.5-edge,-dz*.5],[width*.5,-dz*.5+edge],
          [width*.5,dz*.5-edge],[width*.5-edge,dz*.5],[-width*.5+edge,dz*.5],
          [-width*.5,dz*.5-edge],[-width*.5,-dz*.5+edge]];
        const profile=new T.Shape(outline.map(p=>new T.Vector2(...p)));
        const plane=new T.ExtrudeGeometry(profile,{depth:.057,bevelEnabled:true,bevelThickness:.004,bevelSize:.004,
          bevelSegments:1,curveSegments:1}).rotateX(-Math.PI*.5).translate(mid,-.061,z);
        const zone=zones[Math.floor(i/16)*3+Math.min(2,Math.floor((mid+14.8)/9.867))];
        zone.boards.push([plane,plankTones[(i*7+j*2)%plankTones.length]]);
        zone.layout.push([a,b,z,dz,i]);
        for(const xx of [a+.105,b-.105])for(const zz of [-.073,.073]){
          const nail=new T.CircleGeometry(.0091,6).rotateX(-Math.PI*.5)
            .translate(xx+(deckRng()-.5)*.019,.0013,z+zz);
          zone.nails.push([nail,(i+j)%3===0?0x665e58:0x443d35]);
        }
      }
    }
    for(const [i,{boards,nails,layout}] of zones.entries()){
      const area=deckPart('Painel de piso '+(i+1),0,0,0,floor);
      area.userData.boards=layout;
      deckJuntar(area,'Tábuas de lariço chanfradas',boards,plankSurface,[.48,.021,0,1.37]);
      deckJuntar(area,'Cabeças embutidas dos fixadores',nails,screwSurface);
    }

    const frame=deckPart('Vigamento, fundações e testeiras do deck');
    const timberFrame=[],piers=[],footing=[];
    for(const x of [-14.75,-11.45,-7.63,-3.80,0,3.80,7.63,11.45,14.75]){
      timberFrame.push([new T.BoxGeometry(x===0?.257:.201,.236,20.70).translate(x,-.167,-.05),0x695044]);
    }
    for(const z of [-10.34,-7.26,-3.7,3.62,7.27,10.24]){
      const rim=Math.abs(z)>10;
      timberFrame.push([new T.BoxGeometry(29.72,rim?.351:.164,rim?.164:.193).translate(0,rim?-.20:-.343,z),
        rim?0x674939:0x594137]);
    }
    const pierRows=[-10.18,-4.86,0,4.86,10.20];
    for(const z of pierRows){
      timberFrame.push([new T.BoxGeometry(29.62,.138,.228).translate(0,-.285,z),0x6a483b]);
    }
    for(const x of [-14.68,-9.80,-4.9,0,4.90,9.80,14.68]){
      for(const z of pierRows){
        const ground=hgt(x,z);
        const base=MIRA_BEVELED_PANEL(T,.51,.149,.49,.035).translate(x,ground+.045,z);
        footing.push([base,[0x87838c,0x8f8888,0x7a7681][footing.length%3]]);
        const y0=ground+.109,y1=-.333;
        piers.push([MIRA_BEVELED_PANEL(T,.224,y1-y0,.204,.019).translate(x,(y0+y1)*.5,z),0x6c5242]);
      }
    }
    deckJuntar(frame,'Vigas, travessas e barrotes',timberFrame,plankSurface,[.38,.38,.43,.075]);
    deckJuntar(frame,'Pés de madeira do deck',piers,deckTint);
    deckJuntar(frame,'Trinta e cinco sapatas de pedra',footing,deckTint);
    const skirts=[];
    const skirtPiece=MIRA_BEVELED_PANEL(T,.458,.22,.044,.012);
    for(let i=0;i<63;i++){
      const x=-14.73+(i+.5)*29.46/63;
      skirts.push([skirtPiece.clone().translate(x,-.378,10.348),plankTones[(i*5)%9]]);
    }
    for(const s of [-1,1])for(let i=0;i<43;i++){
      const z=-10.35+(i+.5)*20.69/43;
      skirts.push([skirtPiece.clone().rotateY(s*Math.PI*.5).translate(s*14.875,-.378,z),plankTones[(i+3)%9]]);
    }
    deckJuntar(frame,'Tábuas de fechamento com juntas ventiladas',skirts,plankSurface,[.5,.45,.8,.062]);

    const railing=deckPart('Guarda-corpo de madeira e ferragens');
    const frontPosts=Array.from({length:21},(_,i)=>[-14.83+i*29.66/20,10.20]);
    const sidePosts=Array.from({length:13},(_,i)=>-9.95+i*19.38/12);
    const runs=[frontPosts,...[-1,1].map(side=>sidePosts.map(z=>[side*14.83,z]))];
    const stations=[...frontPosts,...sidePosts.flatMap(z=>[[-14.83,z],[14.83,z]])];
    railing.userData.stations=stations;
    const posts=[];
    for(const [i,[x,z]] of stations.entries()){
      posts.push([MIRA_BEVELED_PANEL(T,.157,1.03,.160,.022).translate(x,.488,z),plankTones[i%9]]);
      posts.push([MIRA_BEVELED_PANEL(T,.207,.071,.220,.015).translate(x,.959,z),0x80583f]);
      posts.push([MIRA_BEVELED_PANEL(T,.207,.112,.214,.009).translate(x,.054,z),0x514b47]);
    }
    deckJuntar(railing,'Quarenta e sete postes com bases e coroamento',posts,plankSurface,[.44,.47,.59,.057]);
    for(const [i,list] of runs.entries()){
      const line=deckPart(['Travessa voltada para o vale','Travessa da lateral oeste','Travessa da lateral leste'][i],0,0,0,railing);
      const wood=[],hardware=[];
      const coords=i===0?list:[...list,frontPosts[i===1?0:20]];
      for(let k=0;k<coords.length-1;k++){
        const [x,z]=coords[k],[xx,zz]=coords[k+1],length=Math.hypot(xx-x,zz-z),yaw=-Math.atan2(zz-z,xx-x);
        for(const [y,h,d] of [[.930,.091,.146],[.475,.073,.118]]){
          const rail=MIRA_BEVELED_PANEL(T,length+.01,h,d,.016).rotateY(yaw).translate((x+xx)*.5,y,(z+zz)*.5);
          wood.push([rail,y>.8?0x9d7050:0x77553f]);
        }
        for(const u of [.22,.50,.78]){
          const px=T.MathUtils.lerp(x,xx,u),pz=T.MathUtils.lerp(z,zz,u);
          wood.push([MIRA_BEVELED_PANEL(T,.051,.47,.051,.009).translate(px,.338,pz),0x8a6148]);
        }
        if(k%2===0){
          for(const s of [-1,1]){
            const a=s<0?.112:.888,b=1-a;
            wood.push([deckBeam([T.MathUtils.lerp(x,xx,a),.473,T.MathUtils.lerp(z,zz,a)],
              [T.MathUtils.lerp(x,xx,b),.873,T.MathUtils.lerp(z,zz,b)],.062,.055),0x8a624a]);
          }
        }
        const nx=i===0?0:i===1?.089:-.089,nz=i===0?-.087:0;
        for(const y of [.473,.928]){
          const bolt=new T.CylinderGeometry(.020,.020,.024,6).rotateX(Math.PI*.5).rotateY(i===0?0:Math.PI*.5)
            .translate(x+nx,y,z+nz);
          hardware.push([bolt,0x706865]);
        }
      }
      deckJuntar(line,'Travessas, balaústres e contraventamentos',wood,plankSurface,[.72,.69,.63,.089]);
      deckJuntar(line,'Cabeças sextavadas dos encaixes',hardware,screwSurface);
    }

    const lanterns=deckPart('Lanternas de vela no guarda-corpo');
    const litSites=stations.filter((_,i)=>i%2===0);
    lanterns.userData.stations=litSites;
    const fixtures=[];
    for(const [x,z] of litSites){
      const piece=deckPart('Lanterna de poste',x,1.019,z,lanterns);
      const glow=deckPart('Vela com chama e invólucro',0,0,0,piece);
      deckBox(piece,.204,.046,.199,0,.013,0,ironWork,.009);
      deckBox(piece,.171,.049,.169,0,.069,0,ironWork,.008);
      for(const sx of [-1,1])for(const sz of [-1,1]){
        deckBox(piece,.016,.212,.016,sx*.071,.195,sz*.071,ironWork,.003);
      }
      const glaz=K.mat(0xffc581,{transparent:true,opacity:.39,roughness:.30,depthWrite:false,
        metalness:.12,emissive:0xd27838,emissiveIntensity:.58});
      K.box(.143,.184,.141,glaz,0,.193,0,{parent:glow,cast:false});
      K.cyl(.055,.150,.109,ironWork,0,.348,0,{parent:piece,ry:Math.PI*.25,cast:false},4);
      K.torus(.030,.008,ironWork,0,.428,0,{parent:piece,cast:false},5,11);
      K.cyl(.031,.035,.093,M.candle,0,.141,0,{parent:glow,cast:false},8);
      fixtures.push([x,1.019+.203,z,0,[.029,.054,.029]]);
      const interior=x<0?.30:-.30;
      K.pool(z>10?x:x+interior,z>10?z-.36:z,.83,0xffad65,.26,.021,lanterns);
    }
    const flameMat=K.glow(0xffae58,1.13);
    K.inst(new T.SphereGeometry(1,8,6),flameMat,fixtures,{parent:lanterns,cast:false}).name='Chamas das lanternas';
    const warmGlow=new T.Color(0xffae58);
    K.tick((dt,t)=>flameMat.color.copy(warmGlow).multiplyScalar(1.04+Math.sin(t*3.9)*.12+Math.sin(t*9.7)*.08));

    const banks=deckPart('Neve compactada junto ao guarda-corpo');
    const powderGeo=new T.SphereGeometry(1,13,7);
    {
      const p=powderGeo.attributes.position;
      for(let i=0;i<p.count;i++){
        const x=p.getX(i),y=p.getY(i),z=p.getZ(i);
        const lobe=1+.093*Math.sin(x*5.3+z*2.1)*Math.cos(z*6.8-x*2.3)+.063*Math.sin(x*12.8+z*9.1);
        p.setXYZ(i,x*lobe,y*(y>0?1:.70)*lobe,z*lobe);
      }
      powderGeo.computeVertexNormals();
    }
    const frozen=K.canvasTex(1024,720,(g,w,h)=>{
      g.clearRect(0,0,w,h);
      for(let k=0;k<2600;k++){
        const side=k%3,u=R();
        let x,y;
        if(side===0){
          x=u*w;y=h-Math.pow(R(),2.2)*90;
        }else{
          x=k%2?w-Math.pow(R(),2.2)*80:Math.pow(R(),2.2)*80;y=u*h;
        }
        const r=6+R()*22,gr=g.createRadialGradient(x,y,0,x,y,r);
        gr.addColorStop(0,'rgba(220,230,250,.38)');gr.addColorStop(1,'rgba(220,230,250,0)');
        g.fillStyle=gr;g.fillRect(x-r,y-r,2*r,2*r);
      }
    });
    K.add(new T.PlaneGeometry(29.6,20.7).rotateX(-Math.PI*.5),
      new T.MeshBasicMaterial({map:frozen,color:0x8a96b4,transparent:true,opacity:.43,depthWrite:false}),
      0,.003,-.05,{parent:banks,cast:false}).name='Geada fina sobre a madeira';
    const piles=[];
    for(let x=-14.4;x<=14.4;x+=.55){
      const xx=x+R()*.20,z=9.95+R()*.15,ry=R()*3;
      piles.push([xx,-.046,10.064+(z-9.95)*.62,ry,[.44+R()*.32,.14+R()*.095,.278]]);
    }
    for(let z=-9.8;z<=9.8;z+=.55)for(const s of [-1,1]){
      const x=s*(14.55+R()*.15),zz=z+R()*.20,ry=R()*3;
      piles.push([x+s*.12,-.047,zz,ry,[.276,.13+R()*.118,.437+R()*.331]]);
    }
    K.inst(powderGeo,snow,piles,{parent:banks,cast:false}).name='Montes de neve de contorno irregular';

    const driftMesh=(name,a,b,top,width,parent)=>{
      const positions=[],colors=[],indices=[],color=new T.Color(),snowHigh=new T.Color(0xdde8f7);
      const delta=new V3(b[0]-a[0],0,b[1]-a[1]),length=delta.length();
      const out=new V3(-delta.z,0,delta.x).normalize(),strips=Math.ceil(length*4.5),segments=6;
      for(let i=0;i<=strips;i++){
        const u=i/strips,x=T.MathUtils.lerp(a[0],b[0],u),z=T.MathUtils.lerp(a[1],b[1],u);
        const widthScale=.88+.124*Math.cos(u*33.7)+.065*Math.sin(u*71.3);
        const slough=.014*Math.sin(u*27)+.013*Math.cos(u*86.73);
        for(let j=0;j<=segments;j++){
          const v=j/segments,spread=(v-.5)*width*widthScale;
          const mul=Math.sin(v*Math.PI);
          const peak=mul*(.052+slough+.017*Math.sin(u*61.8+v*8));
          const fade=Math.min(1,u*42,(1-u)*42);
          positions.push(x+out.x*spread,top+peak*fade-.028*(1-mul),z+out.z*spread);
          color.setHex(j%4?0xc2d1ea:0xb8c9e6).lerp(snowHigh,Math.max(0,peak*8))
            .toArray(colors,colors.length);
          if(i<strips&&j<segments){
            const p=i*(segments+1)+j,q=p+segments+1;
            indices.push(p,p+1,q,q,p+1,q+1);
          }
        }
      }
      const g=new T.BufferGeometry();
      g.setAttribute('position',new T.Float32BufferAttribute(positions,3));
      g.setAttribute('color',new T.Float32BufferAttribute(colors,3));
      g.setIndex(indices);g.computeVertexNormals();
      const cap=K.add(g,snowTint,0,0,0,{parent,cast:false});cap.name=name;return cap;
    };
    driftMesh('Crista de neve ao pé do corrimão frontal',[-14.79,10.126],[14.79,10.126],.014,.53,banks);
    for(const s of [-1,1])driftMesh(s<0?'Crista de neve lateral oeste':'Crista de neve lateral leste',
      [s*14.737,-10.23],[s*14.737,10.11],.011,.375,banks);
    const railSnow=deckPart('Neve no topo das travessas',0,0,0,railing);
    for(const [i,posts] of runs.entries()){
      const coords=i===0?posts:[...posts,frontPosts[i===1?0:20]],cap=[];
      for(let j=0;j<coords.length-1;j++){
        const a=coords[j],b=coords[j+1];
        const start=a.map((v,k)=>T.MathUtils.lerp(v,b[k],.105));
        const end=a.map((v,k)=>T.MathUtils.lerp(v,b[k],.875));
        const mesh=driftMesh('Camada fina entre postes',start,end,1.006,.151,railSnow);
        cap.push(mesh);
      }
      const output=deckJuntar(railSnow,['Crista nevada frontal','Crista nevada oeste','Crista nevada leste'][i],
        cap.map(m=>[m.geometry,0xcddaf0]),snowTint);
      for(const m of cap){railSnow.remove(m);m.geometry.dispose();}
      output.userData.sections=cap.length;
    }

    // ------------------------------------------------------------ partículas: neve caindo + vapor/fumaça
    {
      const count=2600,height=26,pos=new Float32Array(count*3),tint=new Float32Array(count*3);
      for(let i=0;i<count;i++){
        pos[i*3]=-42+R()*84;pos[i*3+1]=R()*height;pos[i*3+2]=-32+R()*66;
        const v=.61+.38*Math.sin(i*12.9898)**2;
        tint.set([v*.92,v*.96,v],i*3);
      }
      const geometry=new T.BufferGeometry();
      geometry.setAttribute('position',new T.BufferAttribute(pos,3));
      geometry.setAttribute('color',new T.BufferAttribute(tint,3));
      const labels=['Neve próxima em queda','Neve fina no fundo'];
      const layers=labels.map((name,i)=>{
        const mat=new T.PointsMaterial({color:0xf4f8ff,vertexColors:true,size:.21,map:K.radialTex,
          transparent:true,depthWrite:false,opacity:i?.62:.89,sizeAttenuation:true});
        const points=new T.Points(geometry,mat);
        points.name=name;points.frustumCulled=false;
        points.onBeforeRender=(r,s,cam)=>{mat.size=cam.isOrthographicCamera?(i?2.12:3.1):(i?.143:.225);};
        K.root.add(points);return points;
      });
      K.tick((dt,t)=>{
        const offset=-(t*1.1%height)-2;
        layers[0].position.set(Math.sin(t*.38)*.94,offset,Math.cos(t*.34)*.41);
        layers[1].position.set(Math.sin(t*.38+1.96)*.74,offset+height,Math.cos(t*.31+2)*.43);
      });
    }
    const steam = (x, y, z, o = {}) => {
      const n = o.n || 10, rise = o.rise || 1.6, spread = o.spread || 0.5, s0 = o.s0 || 0.4, s1 = o.s1 || 1.2, op = o.op || 0.3, speed = o.speed || 0.25, drift = o.drift || 0;
      const em = { k: o.k ?? 1, ps: [], setColor(c) { em.ps.forEach(p => p.s.material.color.set(c)); } };
      for (let i = 0; i < n; i++) { const s = new T.Sprite(new T.SpriteMaterial({ map: K.radialTex, color: o.color || 0xffffff, transparent: true, opacity: 0, depthWrite: false, blending: o.add ? T.AdditiveBlending : T.NormalBlending })); K.root.add(s); em.ps.push({ s, ph: i / n + R() * 0.05, dx: (R() - 0.5) * spread, dz: (R() - 0.5) * spread }); }
      K.tick((dt, t) => { for (const p of em.ps) { const l = (t * speed + p.ph) % 1; p.s.position.set(x + p.dx * (0.4 + l) + Math.sin(t * 0.8 + p.ph * 7) * 0.15 * l + drift * l, y + l * rise, z + p.dz * (0.4 + l)); const sc = s0 + (s1 - s0) * l; p.s.scale.set(sc, sc, 1); p.s.material.opacity = em.k * op * Math.sin(l * Math.PI) * (1 - l * 0.3); p.s.visible = em.k > 0.01; } });
      return em;
    };

    // ------------------------------------------------------------ chalé, alas e salão
    const wingPitch=z=>3.51+(-10-z)*.119;
    const wingSnowShelves=[];
    {
      const CZ=-10.3, rear=-22.14;
      const chalet=K.group();chalet.name='Chalet Edelweiss';
      const timberRng=K.rng(78421);
      const part=(name,x=0,y=0,z=0,parent=chalet)=>{
        const group=K.group(x,y,z,0,parent);group.name=name;return group;
      };
      const pane=(g,w,h,d,x,y,z,mat,bevel=.021)=>{
        return K.add(MIRA_BEVELED_PANEL(T,w,h,d,bevel),mat,x,y,z,{parent:g,cast:false});
      };
      const tidy=(parent,name,geos,mat,uvScale)=>{
        const geometry=K.juntar(geos);
        if(uvScale){
          const p=geometry.attributes.position,uv=new Float32Array(p.count*2);
          for(let i=0;i<p.count;i++){
            uv[2*i]=p.getX(i)*uvScale[0]+p.getZ(i)*uvScale[1];
            uv[2*i+1]=p.getY(i)*uvScale[2]+p.getZ(i)*uvScale[3];
          }
          geometry.setAttribute('uv',new T.BufferAttribute(uv,2));
        }
        const mesh=K.add(geometry,mat,0,0,0,{parent,cast:false});mesh.name=name;return mesh;
      };
      const beam=(a,b,w,h)=>{
        const from=new V3(...a),to=new V3(...b),direction=to.clone().sub(from);
        const rot=new T.Quaternion().setFromUnitVectors(new V3(0,1,0),direction.clone().normalize());
        const matrix=new T.Matrix4().makeRotationFromQuaternion(rot);
        return new T.BoxGeometry(w,direction.length(),h).applyMatrix4(matrix).translate(...from.lerp(to,.5).toArray());
      };
      const shape=(points)=>new T.Shape(points.map(([x,y])=>new T.Vector2(x,y)));
      const rect=(x0,y0,x1,y1)=>[[x0,y0],[x1,y0],[x1,y1],[x0,y1]];
      const cutWall=(parent,name,outline,holes,mat,depth=.28,occ=false)=>{
        const wall=shape(outline);
        for(const h of holes)wall.holes.push(new T.Path(h.slice().reverse().map(v=>new T.Vector2(...v))));
        const mesh=K.add(new T.ExtrudeGeometry(wall,{depth,bevelEnabled:false}).translate(0,0,-depth),mat,0,0,0,
          {parent,cast:false,occ});
        mesh.name=name;return mesh;
      };
      const maple=K.canvasTex(256,128,(ctx,w,h)=>{
        const rng=K.rng(8881);
        ctx.fillStyle='#b58c66';ctx.fillRect(0,0,w,h);
        for(let i=0;i<160;i++){
          const y=rng()*h,span=w*(.25+rng()*.75),x=rng()*w;
          ctx.strokeStyle=i%3===0?'rgba(247,215,176,.22)':'rgba(63,31,17,.16)';
          ctx.lineWidth=.35+rng()*1.3;
          ctx.beginPath();ctx.moveTo(x-w*.3,y);
          ctx.bezierCurveTo(x,y+4*Math.sin(i),x+span*.5,y+3*Math.cos(i),x+span,y+Math.sin(i)*2);ctx.stroke();
        }
        for(const [x,y] of [[.23,.29],[.72,.75]]){
          for(let i=0;i<6;i++){
            ctx.strokeStyle='rgba(63,31,17,.22)';
            ctx.beginPath();ctx.ellipse(x*w,y*h,3+i*2.6,1.3+i*.78,-.08,0,2*Math.PI);ctx.stroke();
          }
        }
        K.grain(ctx,w,h,8);
      },[1,1]);
      const fir=K.texMat(maple,{color:0xc39b7b,vertexColors:true,relief:.28,roughness:.88,
        emissive:0x764c33,emissiveIntensity:.21});
      const firSlat=K.texMat(maple,{color:0xb78964,vertexColors:true,relief:.23,roughness:.82,
        emissive:0x754a35,emissiveIntensity:.23});
      const granite=K.texMat(stoneTex,{color:0x8a8990,roughness:.93,emissive:0x4b4a59,emissiveIntensity:.22});
      const grout=K.mat(0x574b45,{roughness:.97,emissive:0x453832,emissiveIntensity:.26});
      const stonePieces=K.vcol({roughness:.91,emissive:0x605158,emissiveIntensity:.25});
      const timberEdge=K.mat(0x624133,{roughness:.85,emissive:0x6b4635,emissiveIntensity:.26});
      const trim=K.mat(0x95603f,{roughness:.8,emissive:0x8d4f2d,emissiveIntensity:.27});
      const oak=K.mat(0x785338,{roughness:.77,emissive:0x735038,emissiveIntensity:.32});
      const shutters=K.mat(0x365046,{roughness:.75,emissive:0x324238,emissiveIntensity:.36});
      const rust=K.mat(0x783a30,{roughness:.8,emissive:0x752e27,emissiveIntensity:.21});
      const metal=K.metal(0x373b42,.63);
      const tintWood=[0xa77952,0xaa825d,0x936c50,0xb08760,0x9c7657,0x8f694d];

      const masonry=(parent,name,w,z0,y0,h,rows,gap=[])=>{
        const g=part(name,0,0,z0,parent),pieces=[];
        const datum=-w*.5;
        // A soleira tem apoio contínuo. A abertura fica livre acima do piso acabado.
        if(!gap.length)K.box(w,h,.31,grout,0,y0+h*.5,-.105,{parent:g,cast:false});
        else {
          const edges=[datum,...gap.flat(),-datum];
          for(let i=0;i<edges.length;i+=2){
            const [a,b]=edges.slice(i,i+2);
            K.box(b-a,h,.31,grout,(a+b)*.5,y0+h*.5,-.105,{parent:g,cast:false});
          }
        }
        const pitch=h/rows;
        for(let row=0;row<rows;row++){
          const ends=[datum];
          for(let x=datum+.68+(row%2)*.32;x<w*.5-.18;x+=.82){
            ends.push(x+(timberRng()-.5)*.27);
          }
          ends.push(w*.5);
          for(let k=0;k<ends.length-1;k++){
            const a=ends[k]+.014,b=ends[k+1]-.014;
            if(gap.some(([q,v])=>a<v&&b>q))continue;
            const geom=MIRA_BEVELED_PANEL(T,b-a,pitch-.043,.21+(timberRng()*.07),.034)
              .rotateZ((timberRng()-.5)*.084).translate((a+b)*.5,y0+(row+.5)*pitch+(timberRng()-.5)*.028,.016);
            const tones=[0x989397,0x8c817b,0x837b78,0x9a8981,0xa39a91];
            pieces.push([geom,tones[(k+2*row)%tones.length]]);
          }
        }
        tidy(g,'Pedras assentadas em fiadas',pieces,stonePieces);
        return g;
      };
      const basement=part('Fundação e soco de pedra');
      K.box(18.77,.77,11.90,granite,0,-.415,(-22.10-10.20)*.5,{parent:basement,cast:false});
      masonry(basement,'Soco frontal com soleira',18.47,CZ+.014,-.48,1.00,4,[[-.94,.94]]);
      const backStone=masonry(basement,'Soco da parede traseira',18.47,rear,-.58,1.10,4);backStone.rotation.y=Math.PI;
      for(const s of [-1,1]){
        const panel=masonry(basement,s<0?'Embasamento lateral oeste':'Embasamento lateral leste',11.80,(CZ+rear)*.5,-.57,1.09,4);
        panel.position.x=s*9.20;panel.rotation.y=s*Math.PI*.5;
      }

      const lowWindows=[[-7.9,-4.9,.61,3.05],[-4.1,-1.6,.61,3.05],[1.6,4.1,.61,3.05],[4.9,7.9,.61,3.05]];
      const lowFront=part('Fachada térrea de troncos entalhados',0,0,CZ);
      const lowWall=[[-9.2,0],[-.88,0],[-.88,2.55],[.88,2.55],[.88,0],[9.2,0],[9.2,3.62],[-9.2,3.62]];
      cutWall(lowFront,'Parede com porta e quatro vãos',lowWall,lowWindows.map(([a,b,y0,y1])=>rect(a,y0,b,y1)),timberEdge,.34,true);
      const roundLogs=(parent,w,ground,peak,openings,name)=>{
        const stock=[],count=Math.ceil((peak-ground)/.236),rise=(peak-ground)/count;
        for(let row=0;row<count;row++){
          const y=ground+(row+.5)*rise;
          const caps=[-w/2,...openings.filter(([, ,a,b])=>y+rise*.5>a&&y-rise*.5<b).flatMap(v=>v.slice(0,2)),w/2];
          for(let q=0;q<caps.length;q+=2){
            const x0=caps[q]+.014,x1=caps[q+1]-.014;
            const geo=MIRA_BEVELED_PANEL(T,x1-x0,rise-.022,.177,.054).translate((x0+x1)*.5,y,.012);
            stock.push([geo,tintWood[(row+q*2)%tintWood.length]]);
          }
        }
        return tidy(parent,name,stock,fir,[.54,.57,2.6,.023]);
      };
      roundLogs(lowFront,18.42,.52,3.62,[...lowWindows.slice(0,2),[-.89,.89,.52,2.55],...lowWindows.slice(2)],'Troncos da fachada em fiadas');
      for(const side of [-1,1]){
        const wall=part(side<0?'Paredes de madeira oeste':'Paredes de madeira leste',side*9.20,0,(CZ+rear)*.5);
        wall.rotation.y=side*Math.PI*.5;
        cutWall(wall,'Parede lateral da casa',rect(-5.91,.40,5.91,6.64),[],timberEdge,.29);
        roundLogs(wall,11.86,.54,6.60,[],'Troncos de encaixe lateral');
      }
      const rearWall=part('Parede de troncos voltada para a encosta',0,0,rear);
      rearWall.rotation.y=Math.PI;
      cutWall(rearWall,'Fechamento traseiro',rect(-9.2,.40,9.2,6.62),[],timberEdge);
      roundLogs(rearWall,18.50,.52,6.65,[],'Troncos de encaixe traseiros');
      const endgrain=K.canvasTex(128,128,(ctx,w,h)=>{
        ctx.fillStyle='#9d7553';ctx.fillRect(0,0,w,h);
        for(let i=1;i<10;i++){
          ctx.strokeStyle=i%2?'rgba(69,38,20,.35)':'rgba(252,215,164,.31)';ctx.lineWidth=1.65;
          ctx.beginPath();ctx.ellipse(54+Math.sin(i)*1.8,59+i*.4,i*6.6,i*5.4,.28,0,2*Math.PI);ctx.stroke();
        }
        ctx.strokeStyle='rgba(58,29,20,.5)';ctx.lineWidth=1.4;ctx.beginPath();ctx.moveTo(57,62);ctx.lineTo(28,45);ctx.lineTo(0,42);ctx.stroke();
      },[1,1]);
      const cutWood=K.texMat(endgrain,{color:0xc49d78,roughness:.87,relief:.20,emissive:0x684734,emissiveIntensity:.22});
      for(const side of [-1,1]){
        const joints=part(side<0?'Encaixes cruzados oeste':'Encaixes cruzados leste',side*9.165,0,0);
        for(const z of [CZ,rear])for(let row=0;row<25;row++){
          const y=.68+row*.233;
          const out=(row%2?.31:.22)*(z===CZ?1:-1);
          pane(joints,.248,.210,Math.abs(out)+.25,0,y,z+out*.5,cutWood,.032);
        }
      }
      const glassClear=K.mat(0xc5d8ed,{transparent:true,opacity:.18,roughness:.20,metalness:.09,side:T.DoubleSide,depthWrite:false});
      const warmPane=K.mat(0xc89355,{roughness:.55,emissive:0xffa55c,emissiveIntensity:.67});
      const slatColor=[0x3c584a,0x435c4c,0x3a5148,0x496352];
      const dividedWindow=(parent,name,x,y,z,w,h,material,options={})=>{
        const g=part(name,x,y,z,parent),size=.071;
        pane(g,w+.29,.104,.43,0,-h*.5-.068,-.024,trim,.020);
        pane(g,w+.24,.110,.28,0,h*.5+.05,-.058,timberEdge,.018);
        for(const s of [-1,1]){
          pane(g,.109,h+.114,.17,s*(w*.5+.044),0,-.041,trim,.019);
        }
        const glazing=K.add(new T.PlaneGeometry(w,h),material,0,0,-.101,{parent:g,cast:false});
        glazing.name='Vidro entre os caixilhos';
        for(const m of [-1,1]){
          pane(g,size,h+.006,.069,m*w/6,0,-.048,timberEdge,.009);
        }
        pane(g,w+.018,.067,.073,0,h*.145,-.046,trim,.009);
        if(options.shutters){
          const shutter=part('Venezianas de madeira com lâminas',0,0,0,g),parts=[];
          for(const s of [-1,1]){
            const cx=s*(w*.5+.295);
            for(const x1 of [-.205,.205])pane(shutter,.075,h+.104,.070,cx+x1,0,.025,shutters,.012);
            for(const pos of [-h*.5-.025,h*.5+.025])pane(shutter,.47,.080,.079,cx,pos,.03,shutters,.012);
            for(let i=0;i<12;i++){
              const at=(i-5.5)*h/12.5;
              parts.push([new T.BoxGeometry(.382,.058,.060).rotateX(-.42).translate(cx,at,.029),slatColor[(i+(s===1?1:0))%4]]);
            }
            for(const at of [-h*.31,h*.31])pane(shutter,.24,.041,.047,cx-s*.09,at,.080,metal,.007);
          }
          tidy(shutter,'Lâminas inclinadas das venezianas',parts,stonePieces);
        }
        if(options.curtains){
          for(const s of [-1,1]){
            const curtain=new T.PlaneGeometry(.61,h+.042,9,10);
            const p=curtain.attributes.position;
            for(let i=0;i<p.count;i++){
              const xx=p.getX(i),yy=p.getY(i);
              const waist=Math.exp(-Math.pow((yy+.15)/.44,2));
              p.setXYZ(i,xx*(1-.31*waist)+s*.21*waist,yy,.058*Math.sin((xx+.30)*49)*(1-.42*waist));
            }
            curtain.computeVertexNormals();
            K.add(curtain,plaidMat,s*(w*.5-.26),0,-.31,{parent:g,cast:false});
            pane(g,.292,.049,.039,s*(w*.5-.10),-.15,-.245,K.brass,.007);
          }
        }
        return {g,glazing};
      };
      const planter=(parent,w,x,y,z)=>{
        const pot=part('Jardineira de tábuas e coníferas',x,y,z,parent),needles=[],powder=[];
        pane(pot,w,.095,.334,0,.022,0,timberEdge,.017);
        for(const side of [-1,1]){
          pane(pot,w,.214,.041,0,.133,side*.154,trim,.009);
          pane(pot,.048,.219,.358,side*(w*.5-.020),.131,0,timberEdge,.011);
        }
        pane(pot,w-.08,.048,.247,0,.165,0,grout,.012);
        const count=Math.floor(w/.27);
        for(let i=0;i<count;i++){
          const xx=(i-(count-1)*.5)*.245;
          for(let q=0;q<4;q++){
            const y=.21+q*.059;
            const cone=new T.ConeGeometry(.115-q*.019,.116+q*.018,6).translate(xx,y,Math.sin(i*2.9)*.025);
            needles.push([cone,[0x31503b,0x426350,0x2e4a41][(q+i)%3]]);
          }
          if(i%2===0)powder.push([new T.SphereGeometry(.091,7,5).scale(1,.26,.66).translate(xx,.18,.102),0xc5d0e6]);
        }
        tidy(pot,'Ramos de conífera da jardineira',needles,stonePieces);
        if(powder.length)tidy(pot,'Neve na terra da jardineira',powder,stonePieces);
        return pot;
      };
      for(const [i,[a,b,y0,y1]] of lowWindows.entries()){
        const x=(a+b)*.5;
        dividedWindow(lowFront,'Janela térrea '+(i+1),x,(y0+y1)*.5,.059,b-a,y1-y0,glassClear,{curtains:true});
        planter(lowFront,b-a-.34,x,.263,.173);
      }

      const foyer=part('Porta dupla aberta e ferragens',0,0,CZ);
      pane(foyer,1.81,.063,.46,0,.034,.049,granite,.016);
      for(const s of [-1,1]){
        pane(foyer,.127,2.54,.34,s*.889,1.28,-.037,trim,.029);
        const door=part(s<0?'Folha oeste':'Folha leste',s*.808,.058,-.092,foyer);
        door.rotation.y=-s*1.05;
        pane(door,.091,2.36,.109,-s*.048,1.18,0,oak,.013);
        pane(door,.093,2.36,.109,-s*.749,1.18,0,oak,.013);
        for(const y of [.092,.894,1.213,2.316]){
          pane(door,.761,.124,.098,-s*.40,y,0,trim,.018);
        }
        pane(door,.639,.851,.090,-s*.399,.462,-.004,timberEdge,.018);
        K.add(new T.PlaneGeometry(.633,1.03),warmPane,-s*.398,1.763,-.016,{parent:door,cast:false});
        pane(door,.047,1.050,.078,-s*.399,1.762,.019,timberEdge,.006);
        for(const y of [.39,1.99])K.cyl(.025,.025,.15,metal,-s*.049,y,.045,{parent:door,cast:false},8);
        K.torus(.064,.010,K.brass,-s*.68,1.09,.070,{parent:door,cast:false},6,14);
      }
      pane(foyer,2.00,.146,.312,0,2.557,-.058,trim,.020);
      {
        const wreath=part('Guirlanda de pinheiro trançada',0,2.928,.156,foyer),sprigs=[];
        K.torus(.292,.041,timberEdge,0,0,0,{parent:wreath,cast:false},6,24);
        for(let i=0;i<40;i++){
          const a=i*Math.PI*2/40,r=.309+.039*Math.sin(i*2.4);
          const geo=new T.ConeGeometry(.068,.168,5).rotateZ(a+.45)
            .translate(r*Math.cos(a),r*Math.sin(a),.022+.021*Math.sin(i*1.4));
          sprigs.push([geo,[0x244837,0x365c44,0x486d52][i%3]]);
        }
        tidy(wreath,'Ramos da guirlanda',sprigs,stonePieces);
        for(let i=0;i<9;i++){
          const a=i*Math.PI*2/9;
          K.sphere(.024,redPaint,.32*Math.cos(a),.32*Math.sin(a),.073,{parent:wreath,cast:false},8,5);
        }
        for(const s of [-1,1]){
          K.add(new T.SphereGeometry(.095,10,7).scale(1,.49,.31),redPaint,s*.064,-.275,.067,
            {parent:wreath,rz:s*.41,cast:false});
          pane(wreath,.051,.166,.019,s*.038,-.36,.063,redPaint,.006).rotation.z=s*.26;
        }
      }
      const sign=part('Letreiro em madeira emoldurada',0,3.677,1.381,foyer);
      pane(sign,3.24,.419,.093,0,0,0,timberEdge,.038);
      K.sign('CHALET EDELWEISS',3.02,.305,0,0,.055,{parent:sign,color:'#efdfc4',size:43,font:'Georgia, serif'});
      for(const x of [-1.47,1.47])K.sphere(.024,K.brass,x,0,.061,{parent:sign,cast:false},8,5);
      const wallGlass=K.mat(0xe9bd7a,{transparent:true,opacity:.69,roughness:.32,emissive:0xffa24b,emissiveIntensity:.77});
      for(const side of [-1,1]){
        const g=part('Arandela de metal e vidro',side*1.22,2.404,.236,foyer);
        pane(g,.092,.245,.055,0,.034,-.151,metal,.012);
        K.add(beam([0,-.083,-.15],[0,-.11,.008],.042,.040),metal,0,0,0,{parent:g,cast:false});
        K.cyl(.135,.117,.075,metal,0,-.139,0,{parent:g,cast:false},6);
        K.cyl(.105,.114,.23,wallGlass,0,.005,0,{parent:g,cast:false},6);
        K.cyl(.064,.149,.116,metal,0,.164,0,{parent:g,cast:false},6);
        for(let i=0;i<6;i++){
          const a=i*Math.PI/3;
          K.cyl(.008,.008,.257,metal,.109*Math.cos(a),.009,.109*Math.sin(a),{parent:g,cast:false},6);
        }
        K.halo(0,.050,0,.285,0xffab52,.35,g);
      }

      const up=part('Segundo andar em madeira e venezianas',0,0,CZ);
      const upperPositions=[-5.60,-2.20,2.20,5.60];
      const upperHoles=upperPositions.map(x=>[x-.639,x+.639,4.22,5.80]);
      cutWall(up,'Estrutura do segundo andar com quatro vãos',rect(-9.2,3.60,9.2,6.68),
        upperHoles.map(([a,b,y0,y1])=>rect(a,y0,b,y1)),timberEdge,.336,true);
      const cladding=(parent,x0,x1,foot,top,holes,name)=>{
        const boards=[],width=(x1-x0)/Math.ceil((x1-x0)/.286);
        for(let i=0;i<Math.round((x1-x0)/width);i++){
          const x=x0+(i+.5)*width,y1=top(x);
          const stops=[foot,...holes.filter(([a,b])=>x+width*.5>a&&x-width*.5<b).flatMap(o=>o.slice(2)),y1];
          for(let j=0;j<stops.length;j+=2){
            const a=Math.max(foot,stops[j]),b=Math.min(y1,stops[j+1]);
            if(b-a<.043)continue;
            const slab=MIRA_BEVELED_PANEL(T,width-.012,b-a-.012,.088,.016).translate(x,(a+b)*.5,.025);
            boards.push([slab,tintWood[(i*5+j)%tintWood.length]]);
          }
        }
        return tidy(parent,name,boards,firSlat,[.91,.44,.66,.03]);
      };
      cladding(up,-9.28,9.28,3.61,()=>6.63,upperHoles,'Tábuas verticais do segundo andar');
      for(const y of [3.63,6.50])pane(up,18.79,.162,.39,0,y,.021,trim,.039);
      for(const x of [-9.03,-7.56,-3.96,0,3.96,7.56,9.03]){
        pane(up,.171,2.91,.139,x,5.06,.101,timberEdge,.017);
        pane(up,.229,.103,.174,x,6.46,.119,oak,.017);
      }
      const reflected=K.canvasTex(96,160,(ctx,w,h)=>{
        const grad=ctx.createLinearGradient(0,0,w,h);
        grad.addColorStop(0,'#27334c');grad.addColorStop(.59,'#151d2f');grad.addColorStop(1,'#33445a');
        ctx.fillStyle=grad;ctx.fillRect(0,0,w,h);
        ctx.fillStyle='rgba(160,187,222,.18)';
        ctx.beginPath();ctx.moveTo(0,0);ctx.lineTo(w*.48,0);ctx.lineTo(0,h*.71);ctx.fill();
      });
      const fiery=K.canvasTex(96,160,(ctx,w,h)=>{
        const g=ctx.createRadialGradient(w*.52,h*.80,2,w*.50,h*.70,h*.81);
        g.addColorStop(0,'#ffda89');g.addColorStop(.37,'#f0a55a');g.addColorStop(1,'#753124');
        ctx.fillStyle=g;ctx.fillRect(0,0,w,h);
      });
      const winDark=K.texMat(reflected,{roughness:.27,metalness:.16,emissive:0x141d37,emissiveIntensity:.28});
      const winFire=new T.MeshBasicMaterial({map:fiery,color:0xffae72,toneMapped:false});
      let upWin;
      upperPositions.forEach((x,i)=>{
        const {g,glazing}=dividedWindow(up,i===0?'Janela da lareira do segundo andar':'Janela alta '+(i+1),x,5.01,.091,1.28,1.58,
          i===0?winDark:warmPane,{shutters:true});
        if(i===0)upWin=glazing;
        const dust=new T.SphereGeometry(1,12,7).scale(.72,.043,.179);
        K.add(dust,snow,0,.835,-.04,{parent:g,cast:false});
        planter(g,1.23,0,-.914,.091);
      });

      const balcony=part('Sacada de madeira entalhada',0,3.76,CZ);
      pane(balcony,9.23,.161,1.41,0,-.022,.596,timberEdge,.034);
      const boardworks=[];
      for(let row=0;row<42;row++){
        const x=(row-20.5)*.214;
        boardworks.push([new T.BoxGeometry(.205,.056,1.33).translate(x,.061,.590),tintWood[row%tintWood.length]]);
      }
      tidy(balcony,'Assoalho da sacada',boardworks,fir,[1.12,.49,0,.68]);
      const brackets=[];
      for(const x of [-4.30,-2.9,-1.44,1.44,2.9,4.30]){
        pane(balcony,.202,.227,1.63,x,-.127,.472,trim,.027);
        brackets.push([beam([x,-.99,-.091],[x,-.187,1.23],.192,.188),0x916446]);
        brackets.push([beam([x,-.53,.118],[x,-.16,.788],.153,.143),0x65493b]);
      }
      tidy(balcony,'Mãos francesas encaixadas na fachada',brackets,fir,[.91,.5,.84,.045]);
      const railStock=[];
      const guardBoard=new T.Shape([[-.101,0],[.101,0],[.096,.216],[.107,.40],[.086,.55],[.103,.74],[-.103,.74],
        [-.086,.55],[-.107,.40],[-.096,.216]].map(p=>new T.Vector2(...p)));
      const ornamentHole=new T.Path();
      ornamentHole.moveTo(0,.273);ornamentHole.bezierCurveTo(-.098,.361,-.071,.455,0,.406);
      ornamentHole.bezierCurveTo(.071,.455,.098,.361,0,.273);
      guardBoard.holes.push(ornamentHole);
      const cutRail=new T.ExtrudeGeometry(guardBoard,{depth:.058,bevelEnabled:false,curveSegments:5}).translate(0,0,-.029);
      for(let i=0;i<41;i++){
        railStock.push([cutRail.clone().translate((i-20)*.215,.112,1.255),tintWood[i%tintWood.length]]);
      }
      for(const s of [-1,1]){
        for(let i=0;i<5;i++){
          railStock.push([cutRail.clone().rotateY(Math.PI*.5).translate(s*4.51,.112,.181+i*.223),tintWood[(i+1)%tintWood.length]]);
        }
        pane(balcony,.126,.097,1.38,s*4.51,.882,.62,oak,.016);
        for(const x of [s*4.51,s*2.26])pane(balcony,.127,.89,.143,x,.491,1.252,trim,.016);
      }
      tidy(balcony,'Corações vazados no guarda-corpo',railStock,fir,[.79,.73,.87,.04]);
      for(const y of [.132,.858])pane(balcony,9.19,.091,.118,0,y,1.251,oak,.018);
      const drift=[];
      for(let i=0;i<35;i++){
        const geom=new T.SphereGeometry(1,9,6).scale(.16+timberRng()*.20,.028+timberRng()*.024,.08+timberRng()*.028)
          .translate((i-17)*.258,.913,1.252+(timberRng()-.5)*.016);
        drift.push([geom,[0xd7e0f0,0xcbd5e6,0xe3e9f4][i%3]]);
      }
      tidy(balcony,'Neve repousada no corrimão',drift,stonePieces);
      const frostMat=K.mat(0xb9d5f2,{roughness:.15,transparent:true,opacity:.81,depthWrite:false,
        emissive:0x86abd5,emissiveIntensity:.39});
      const makeIcicle=new T.LatheGeometry([[0,-1],[.047,-.87],[.092,-.47],[.143,-.13],[.193,0],[0,0]]
        .map(p=>new T.Vector2(...p)),7);
      const balconyIce=[];
      for(let x=-3.7;x<=3.7;x+=.18){
        const l=.157+R()*.355;
        const at=x/.80* .962;
        balconyIce.push([at,-.101,1.279,timberRng()*6,[l*.63,l,l*.58]]);
      }
      K.inst(makeIcicle,frostMat,balconyIce,{parent:balcony,cast:false}).name='Pingentes de gelo da sacada';

      const upperPitch=x=>11.49-Math.abs(x)*.502;
      const roofTop=part('Cobertura principal, caibros e neve');
      for(const frontSide of [true,false]){
        const facade=part(frontSide?'Frontão com óculo':'Empena traseira com óculo',0,0,frontSide?CZ-.066:rear,roofTop);
        if(!frontSide)facade.rotation.y=Math.PI;
        const warm=frontSide?warmPane:winDark;
        const outline=[[-9.23,6.60],[9.23,6.60],[9.23,upperPitch(9.23)],[0,upperPitch(0)-.029],[-9.23,upperPitch(9.23)]];
        const opening=Array.from({length:30},(_,i)=>[.588*Math.cos(i*Math.PI/15),8.69+.588*Math.sin(i*Math.PI/15)]);
        cutWall(facade,'Empena de madeira com vão circular',outline,[opening],timberEdge,.286,frontSide);
        const holes=[[-.61,.61,8.07,9.30]];
        cladding(facade,-9.20,9.20,6.62,x=>upperPitch(x)-.072,holes,'Tábuas do frontão');
        K.add(new T.CircleGeometry(.563,29),warm,0,8.69,-.132,{parent:facade,cast:false});
        K.torus(.621,.072,trim,0,8.69,.16,{parent:facade,cast:false},7,30);
        K.torus(.537,.022,timberEdge,0,8.69,.115,{parent:facade,cast:false},5,26);
        for(const angle of [0,Math.PI*.5,Math.PI*.25,Math.PI*.75]){
          pane(facade,1.06,.039,.063,0,8.69,.09,oak,.007).rotation.z=angle;
        }
        const apexY=10.71;
        pane(facade,.131,2.59,.128,0,apexY-.63,.135,timberEdge,.021);
        if(frontSide){
          pane(facade,1.17,.312,.059,0,7.51,.13,timberEdge,.025);
          K.sign('1898',1.08,.267,0,7.51,.176,{parent:facade,color:'#dfc49b',size:89});
        }
      }
      const roofWood=K.mat(0x453937,{roughness:.87,emissive:0x483739,emissiveIntensity:.29});
      const shingles=K.vcol({roughness:.83,emissive:0x504147,emissiveIntensity:.21});
      const snowRoofMat=K.vcol({roughness:.92,emissive:0x2f4b7a,emissiveIntensity:.37});
      const tileColors=[0x574b50,0x665456,0x69585b,0x52484d,0x726160];
      const buildSnow=(owner,name,width,length,x0,z0,height,outline,rows,cols)=>{
        const P=[],C=[],tris=[],c=new T.Color();
        const snowTints=[0xc9d7ed,0xdce7f5,0xbbcce8,0xe5ecf6].map(c=>new T.Color(c));
        for(let i=0;i<=rows;i++)for(let j=0;j<=cols;j++){
          const u=i/rows,v=j/cols;
          const [xx,zz]=outline(x0+(u-.5)*width,z0+(v-.5)*length,u,v);
          const fray=Math.min(1,Math.sin(u*Math.PI)*10,Math.sin(v*Math.PI)*17);
          const thickness=.047+fray*(.134+.034*Math.sin(xx*1.55+zz*.91)+.041*Math.cos(zz*1.11-xx*.78));
          P.push(xx,height(xx,zz)+thickness,zz);
          c.copy(snowTints[(i+2*j)%4]).lerp(snowTints[1],.57).toArray(C,C.length);
          if(i<rows&&j<cols){
            const a=i*(cols+1)+j,b=a+cols+1;
            tris.push(a,a+1,b,b,a+1,b+1);
          }
        }
        const indexOf=(i,j)=>i*(cols+1)+j;
        const border=[...Array.from({length:cols+1},(_,j)=>indexOf(0,j)),
          ...Array.from({length:rows},(_,i)=>indexOf(i+1,cols)),
          ...Array.from({length:cols},(_,j)=>indexOf(rows,cols-1-j)),
          ...Array.from({length:rows-1},(_,i)=>indexOf(rows-1-i,0))];
        const original=P.length/3;
        for(const v of border){
          const xx=P[v*3],zz=P[v*3+2];
          P.push(xx,height(xx,zz)-.043,zz);
          snowTints[2].toArray(C,C.length);
        }
        for(let i=0;i<border.length;i++){
          const j=(i+1)%border.length;
          tris.push(border[i],original+i,border[j],border[j],original+i,original+j);
        }
        const geo=new T.BufferGeometry();
        geo.setAttribute('position',new T.Float32BufferAttribute(P,3));geo.setAttribute('color',new T.Float32BufferAttribute(C,3));
        geo.setIndex(tris);geo.computeVertexNormals();
        const mesh=K.add(geo,snowRoofMat,0,0,0,{parent:owner,cast:false});mesh.name=name;return mesh;
      };
      const shingleBox=new T.BoxGeometry(.51,.069,.52);
      const angle=Math.atan(.502);
      for(const s of [-1,1]){
        const panel=part(s<0?'Água oeste do telhado principal':'Água leste do telhado principal',0,0,0,roofTop);
        const roofGeom=MIRA_BEVELED_PANEL(T,Math.hypot(10.68,10.68*.502),.245,13.63,.042);
        K.add(roofGeom,roofWood,s*5.34,upperPitch(5.34)-.027,-15.68,
          {parent:panel,rz:-s*angle,cast:false,occ:true}).name='Estrutura inclinada sob as telhas';
        const tiles=[],rafters=[];
        for(let i=0;i<22;i++)for(let j=0;j<27;j++){
          const xx=s*(.176+i*.496),z=-22.13+j*.491+(i%2?.053:0);
          if(i>0&&i<20&&j>3&&j<24&&((i+j)%8!==0))continue;
          tiles.push([shingleBox.clone().rotateZ(-s*angle).translate(xx,upperPitch(xx)+.091,z),tileColors[(i*7+j*3)%tileColors.length]]);
        }
        tidy(panel,'Telhas de madeira sobrepostas',tiles,shingles);
        for(let j=0;j<16;j++){
          const z=-22.32+j*.862;
          rafters.push([beam([s*.12,upperPitch(.12)-.28,z],[s*10.81,upperPitch(10.81)-.28,z],.145,.176),0x694535]);
        }
        for(const d of [-8.887,-22.51]){
          rafters.push([beam([0,11.42,d],[s*10.72,5.97,d],.235,.268),0x835047]);
          rafters.push([beam([s*.23,11.34,d-.064],[s*10.71,6.055,d-.064],.109,.115),0x553c38]);
        }
        for(const x of [2.66,5.36,8.15,10.15]){
          rafters.push([beam([s*x,upperPitch(x)-.335,-22.62],[s*x,upperPitch(x)-.335,-8.66],.144,.164),0x805944]);
        }
        tidy(panel,'Caibros, terças e testeira',rafters,fir,[.62,.86,.57,.038]);
        buildSnow(panel,'Manto irregular de neve',10.47,13.27,s*5.315,-15.66,(x,z)=>upperPitch(x)+.137,
          (x,z,u,v)=>[x-s*(.15*Math.sin(z*2.37)+.099*Math.sin(z*4.1))*(s>0?u:1-u)**7,
            z+.112*Math.sin(x*1.39)+(v-.5)*.13*Math.sin(x*2.68)],24,31);
      }
      const ridgeBeam=part('Cumeeira e arremate nevado',0,0,0,roofTop);
      for(let i=0;i<25;i++){
        const z=-22.38+i*.547;
        K.add(new T.CylinderGeometry(.164,.172,.572,9,1,false,0,Math.PI).rotateZ(Math.PI*.5).rotateY(Math.PI*.5),
          roofWood,0,11.55,z,{parent:ridgeBeam,cast:false});
      }
      const ice=[];
      for(let k=0;k<60;k++){
        const u=k/59,s=k%2?1:-1,l=.16+R()*.51,xx=s*(10.42-9.72*u);
        ice.push([xx,upperPitch(xx)-.019,-8.926+Math.sin(k*3.9)*.052,timberRng()*6,[l*.53,l,l*.55]]);
      }
      K.inst(makeIcicle,frostMat,ice,{parent:roofTop,cast:false}).name='Pingentes de gelo dos beirais';

      const chim=(x,z)=>{
        const g=part(x<0?'Chaminé da lareira da missão':'Chaminé da lareira do salão',x,upperPitch(x)-.28,z,roofTop);
        const stack=[],rocks=[0x827875,0x9c8c7f,0x867d75,0x756d6d];
        K.box(.828,2.99,.834,grout,0,1.37,0,{parent:g,cast:false});
        for(let row=0;row<10;row++)for(let side=0;side<4;side++){
          const cut=(row+side)%3===0?.42:.34;
          for(const [a,b] of [[-.455,-.45+cut],[-.42+cut,.455]]){
            const geom=MIRA_BEVELED_PANEL(T,b-a,.238,.124,.025).rotateZ((timberRng()-.5)*.063)
              .translate((a+b)*.5,.095+row*.279,.432).rotateY(side*Math.PI*.5);
            stack.push([geom,rocks[(row*3+side)%rocks.length]]);
          }
        }
        tidy(g,'Fiadas da chaminé',stack,stonePieces);
        const cap=part('Coroamento aberto com neve',0,2.885,0,g);
        for(const s of [-1,1]){
          pane(cap,1.13,.133,.242,0,.012,s*.453,granite,.023);
          pane(cap,.249,.134,.67,s*.451,.012,0,granite,.023);
          const edge=new T.SphereGeometry(1,11,6).scale(.535,.055,.107);
          K.add(edge,snow,0,.088,s*.457,{parent:cap,cast:false});
          K.add(edge.clone().rotateY(Math.PI*.5),snow,s*.452,.088,0,{parent:cap,cast:false});
        }
        const liner=K.mat(0x252122,{roughness:.96});
        for(const s of [-1,1]){
          K.box(.684,.186,.071,liner,0,-.12,s*.346,{parent:cap,cast:false});
          K.box(.071,.186,.684,liner,s*.346,-.12,0,{parent:cap,cast:false});
        }
        return g.position.y+2.984;
      };

      // As chaminés, as partículas e a pista da janela compartilham o eixo da lareira.
      const flueHall=chim(4.6,-14.5),flueMission=chim(-5.6,-12.6);
      const hallSmoke=steam(4.6,flueHall,-14.5,{n:14,rise:7,spread:.6,s0:.8,s1:3.4,op:.32,speed:.12,color:0x9aa2b8,drift:3});
      const smoke2=steam(-5.6,flueMission,-12.6,{n:14,rise:7,spread:.6,s0:.8,s1:3.4,op:.36,speed:.12,color:0xa8aec0,drift:3,k:0});
      hallSmoke.ps.forEach(({s})=>{s.name='Fumaça contínua da chaminé do salão';});
      smoke2.ps.forEach(({s})=>{s.name='Fumaça da chaminé da missão';});

      for(const side of [-1,1]){
        const wing=part(side<0?'Ala oeste do chalet':'Ala leste de guarda-esquis',side*12,0,0);
        const front=part('Frente da ala em madeira',0,0,-10.60,wing);
        const windows=[[-1.81,-.48,1.03,2.52],[.45,1.78,1.03,2.52]];
        cutWall(front,'Parede com duas janelas reais',rect(-2.72,.39,2.72,3.48),
          windows.map(([a,b,c,d])=>rect(a,c,b,d)),timberEdge,.28);
        roundLogs(front,5.47,.43,3.47,windows,'Fiadas da fachada da ala');
        for(const [i,[a,b,y0,y1]] of windows.entries()){
          const x=(a+b)*.5;
          dividedWindow(front,'Janela da ala '+(i+1),x,(y0+y1)*.5,.084,b-a,y1-y0,warmPane);
          planter(front,1.17,x,.69,.146);
        }
        K.box(5.58,.639,7.75,granite,0,-.327,-14.44,{parent:wing,cast:false});
        masonry(wing,'Embasamento frontal da ala',5.52,-10.58,-.47,.91,4);
        const end=part('Parede de fundos da ala',0,0,-18.21,wing);end.rotation.y=Math.PI;
        const endWindow=[-.95,.95,1.43,2.58];
        cutWall(end,'Estrutura traseira da ala',rect(-2.71,.36,2.71,4.31),[rect(-.95,1.43,.95,2.58)],timberEdge);
        roundLogs(end,5.48,.36,4.30,[endWindow],'Troncos da parede traseira da ala');
        dividedWindow(end,'Janela nos fundos da ala',0,2.005,.07,1.9,1.15,winDark,{shutters:true});
        const outside=part('Lateral externa da ala',side*2.71,0,-14.41,wing);
        outside.rotation.y=side*Math.PI*.5;
        const wingOutline=[[-3.82,.33],[3.82,.33],[3.82,wingPitch(-14.41-side*3.82)],
          [-3.82,wingPitch(-14.41+side*3.82)]];
        const sideWindow=[-1.10,1.10,1.36,2.55];
        cutWall(outside,'Painel com inclinação sob o beiral',wingOutline,[rect(sideWindow[0],sideWindow[2],sideWindow[1],sideWindow[3])],timberEdge);
        cladding(outside,-3.81,3.81,.42,x=>wingPitch(-14.41-x*side)-.065,[sideWindow],'Tábuas na lateral da ala');
        dividedWindow(outside,'Janela lateral da ala',0,1.955,.078,2.2,1.19,winDark,{shutters:true});
        const cap=part('Telhado e beiral da ala',0,0,0,wing);
        K.add(MIRA_BEVELED_PANEL(T,6.04,.192,8.66,.042),roofWood,0,wingPitch(-14.25)-.06,-14.25,
          {parent:cap,rx:Math.atan(.119),cast:false});
        const tiles=[],ends=[];
        for(let i=0;i<16;i++)for(let j=0;j<16;j++){
          if(i>2&&i<13&&j>1&&j<14&&(i+j)%7!==0)continue;
          const x=(i-7.5)*.358,z=-18.25+j*.531+(i%2?.077:0);
          const tile=new T.BoxGeometry(.373,.057,.554).rotateX(Math.atan(.119)).translate(x,wingPitch(z)+.041,z);
          tiles.push([tile,tileColors[(i+2*j)%tileColors.length]]);
        }
        tidy(cap,'Telhas expostas nas bordas',tiles,shingles);
        for(let j=0;j<13;j++){
          const x=(j-6)*.46;
          ends.push([beam([x,wingPitch(-18.87)-.218,-18.87],[x,wingPitch(-9.87)-.218,-9.87],.124,.131),0x794d39]);
        }
        ends.push([beam([-3.08,wingPitch(-9.91)-.093,-9.91],[3.08,wingPitch(-9.91)-.093,-9.91],.24,.16),0x86574a]);
        tidy(cap,'Caibros e testeira da ala',ends,fir,[.72,.4,.52,.06]);
        wingSnowShelves.push(buildSnow(cap,'Neve sobre o telhado da ala',5.92,8.30,0,-14.233,(x,z)=>wingPitch(z)+.081,
          (x,z,u,v)=>[x+.063*Math.sin(z*2.01)+(u-.5)*.108*Math.sin(z*2.7),
            z+.045*Math.sin(x*1.61)+v*v*.055*Math.cos(x*4.44)],17,18));
        if(side>0){
          const plate=part('Placa da sala de esquis',0,2.95,.115,front);
          pane(plate,2.49,.365,.092,0,0,0,timberEdge,.032);
          K.sign('SKI · RAUM',2.20,.274,0,0,.061,{parent:plate,color:'#ebd3ae',size:62});
        }
      }

      const lounge=part('Salão iluminado do chalet');
      K.floor(-9.03,-14.67,9.03,CZ+.075,K.canvasTex(256,256,(g,w,h)=>{
        for(let i=0;i<8;i++){
          const v=90+R()*30;
          g.fillStyle=`rgb(${v},${v*.6},${v*.35})`;g.fillRect(0,i*32,w,32);g.fillStyle='#1a0e06';g.fillRect(0,i*32+30,w,2);
        }
      },[6,2]),{parent:lounge,y:.018,m:{roughness:.65,relief:.13,emissive:0x5a3622,emissiveIntensity:.29}});
      const interiorWalls=part('Paredes e forro do salão',0,0,0,lounge);
      const loungeBack=part('Parede de madeira do fundo do salão',0,0,-14.67,interiorWalls);
      cutWall(loungeBack,'Parede atrás da lareira',rect(-9.0,.02,9.0,3.57),[],timberEdge,.16);
      roundLogs(loungeBack,18.0,.10,3.56,[],'Madeira aparente atrás da lareira');
      for(const x of [-8.865,8.865]){
        const side=part('Fechamento interno lateral',x,0,-12.50,interiorWalls);side.rotation.y=-Math.sign(x)*Math.PI*.5;
        cutWall(side,'Madeira lateral do salão',rect(-2.09,.02,2.09,3.56),[],timberEdge,.092);
        roundLogs(side,4.25,.10,3.52,[],'Madeira aparente lateral');
      }
      pane(interiorWalls,18.03,.116,4.38,0,3.539,-12.505,oak,.024);
      const crosspieces=[];
      for(let x=-8;x<=8;x+=1.6){
        crosspieces.push([new T.BoxGeometry(.196,.223,4.29).translate(x,3.40,-12.499),0x684937]);
      }
      tidy(interiorWalls,'Vigotas do teto do salão',crosspieces,fir,[1.3,.38,.95,.033]);
      K.rug(0,-9.62,1.67,.74,(g,w,h)=>{
        g.fillStyle='#654936';g.fillRect(0,0,w,h);g.strokeStyle='#2a211c';g.lineWidth=8;g.strokeRect(8,8,w-16,h-16);
        g.fillStyle='#e7cba1';g.font='bold 110px Georgia';g.textAlign='center';g.textBaseline='middle';g.fillText('GRÜEZI',w/2,h/2);
      },{parent:lounge,y:.018});
      K.rug(-3.4,-12.32,3.37,2.16,(g,w,h)=>{
        g.fillStyle='#783a40';g.fillRect(0,0,w,h);g.strokeStyle='#deb478';g.lineWidth=8;g.strokeRect(16,16,w-32,h-32);
        g.strokeStyle='#ba8a68';g.lineWidth=3;g.strokeRect(29,29,w-58,h-58);
        for(let i=0;i<5;i++){
          const x=w*.5+i*22-44;
          g.beginPath();g.moveTo(x,h*.31);g.lineTo(x+22,h*.50);g.lineTo(x,h*.69);g.lineTo(x-22,h*.50);g.closePath();g.stroke();
        }
      },{parent:lounge,y:.026});

      const hearth=part('Lareira de pedra com boca vazada',-3.40,.025,-14.295,lounge);
      const opening=[[-.66,.050],[.66,.050],[.66,.77],[.55,.943],[.34,1.066],[0,1.131],[-.34,1.066],[-.55,.943],[-.66,.77]];
      cutWall(hearth,'Parede da lareira em torno do vão',rect(-1.26,0,1.26,2.53),[opening],grout,.456);
      const fireplaceStones=[];
      for(let row=0;row<10;row++){
        const y=.133+row*.247;
        const sections=y<1.202?[[-1.25,-.65],[.65,1.25]]:[[-1.25,1.25]];
        for(const [l,r] of sections){
          const n=Math.ceil((r-l)/.493);
          for(let i=0;i<n;i++){
            const w=(r-l)/n,xx=l+(i+.5)*w;
            const geo=MIRA_BEVELED_PANEL(T,w-.026,.226,.150,.025).rotateZ((timberRng()-.5)*.082).translate(xx,y,.029);
            fireplaceStones.push([geo,[0x938980,0xa09a89,0x817b79,0x918175,0x8c8378][(row+i*2)%5]]);
          }
        }
      }
      tidy(hearth,'Fiadas da lareira e moldura',fireplaceStones,stonePieces);
      const soot=K.mat(0x231d1d,{roughness:.97,emissive:0x382019,emissiveIntensity:.26});
      pane(hearth,1.327,1.14,.090,0,.589,-.304,soot,.008);
      pane(hearth,1.84,.116,.651,0,.049,.022,granite,.021);
      pane(hearth,2.78,.142,.589,0,1.487,.071,oak,.027);
      for(const s of [-1,1])pane(hearth,.168,.261,.324,s*.821,1.332,.035,trim,.021);
      const ember=K.mat(0x3a2923,{roughness:.92,emissive:0x944120,emissiveIntensity:.65});
      for(const [x,y,z,rotation] of [[-.24,.159,-.086,1.39],[.28,.16,-.123,-1.32],[.0,.243,-.103,.49]]){
        K.cyl(.051,.070,.458,ember,x,y,z,{parent:hearth,rz:rotation,cast:false},9);
      }
      for(const [dx,h] of [[-.26,.218],[0,.29],[.23,.24],[-.08,.171],[.14,.183]]){
        const flame=K.flame(dx,.18,.022,h,0xff9c39,hearth);
        flame.material.color.setRGB(1.40+(h-.22)*.8,.29+(h-.17)*1.46,.036+(h-.17)*.45);
      }
      K.halo(0,.59,.152,.62,0xff963d,.43,hearth);
      for(const x of [-.99,-.71,.66,.94]){
        K.cyl(.031,.032,.162,M.candle,x,1.645,.142,{parent:hearth,cast:false},9);
        K.flame(x,1.739,.142,.014,0xffba65,hearth);
      }
      const trophy=part('Placa com galhadas esculpidas',0,2.13,.129,hearth);
      const horn=K.mat(0xc7b69d,{roughness:.92,emissive:0x7c674c,emissiveIntensity:.21});
      K.lathe([[0,0],[.156,0],[.167,.045],[.165,.091],[.062,.135],[0,.138]],oak,0,0,0,{parent:trophy,rx:Math.PI*.5,cast:false},17);
      for(const s of [-1,1]){
        const pts=[[s*.09,.020,.080],[s*.19,.177,.059],[s*.27,.309,.039],[s*.43,.376,.022],[s*.50,.448,.019]];
        const curve=new T.CatmullRomCurve3(pts.map(p=>new V3(...p)));
        K.add(new T.TubeGeometry(curve,15,.027,6,false),horn,0,0,0,{parent:trophy,cast:false});
        for(let i=1;i<4;i++){
          const [x,y,z]=pts[i],d=.155+(i%2)*.039;
          const twig=new T.CatmullRomCurve3([new V3(x,y,z),new V3(x-s*.006,y+d*.5,z+.014),new V3(x+s*.055,y+d,z+.005)]);
          K.add(new T.TubeGeometry(twig,8,.014,5,false),horn,0,0,0,{parent:trophy,cast:false});
        }
      }

      K.sofa(-3.40,-12.62,2.60,Math.PI,{parent:lounge,y:.019,cloth:K.mat(0x6a3a22,{roughness:.60}),pillow:0xc8322f}).name='Sofá de couro diante da lareira';
      K.sofa(3.40,-13.45,2.4,0,{parent:lounge,y:.019,cloth:K.mat(0x2a3a4a,{roughness:.85}),pillow:0xe9dcb8}).name='Sofá azul do salão';
      K.table(3.40,-12.27,{parent:lounge,y:.019,r:.50,h:.45,glasses:2,cloth:false,top:woodD}).name='Mesa baixa do salão';
      const bookcase=part('Estante com livros em quatro prateleiras',6.66,.019,-14.19,lounge),books=[];
      pane(bookcase,1.72,2.54,.093,0,1.27,-.254,plankMat,.019);
      for(const s of [-1,1])pane(bookcase,.098,2.53,.468,s*.853,1.265,-.021,oak,.020);
      for(let row=0;row<5;row++){
        pane(bookcase,1.72,.088,.486,0,.075+row*.582,0,trim,.014);
        if(row===4)break;
        for(let i=0;i<9;i++){
          const x=(i-4)*.167,h=.316+timberRng()*.115,d=.239+timberRng()*.051;
          const book=MIRA_BEVELED_PANEL(T,.107+timberRng()*.024,h,d,.008)
            .rotateZ((timberRng()-.5)*.092).translate(x,.126+row*.582+h*.5,.018);
          books.push([book,[0x693d3e,0x4c576a,0x577363,0xab844b,0x855f4c][(row+2*i)%5]]);
        }
      }
      tidy(bookcase,'Trinta e seis lombadas variadas',books,stonePieces);
      const piano=part('Piano de armário com teclado',.91,.019,-14.09,lounge);
      const ebony=K.mat(0x352621,{roughness:.57,emissive:0x483029,emissiveIntensity:.20});
      pane(piano,1.54,1.32,.446,0,.764,-.171,ebony,.047);
      pane(piano,1.60,.112,.543,0,1.425,-.145,oak,.028);
      pane(piano,1.51,.126,.416,0,.853,.111,ebony,.027);
      for(const x of [-.657,.657])pane(piano,.104,.753,.28,x,.397,.114,oak,.021);
      const keys=[];
      for(let i=0;i<29;i++){
        const x=(i-14)*.0431;
        keys.push([new T.BoxGeometry(.040,.024,.222).translate(x,.928,.254),0xe3d3b6]);
        if(i%7!==2&&i%7!==6&&i<28)keys.push([new T.BoxGeometry(.024,.036,.135).translate(x+.022,.951,.209),0x282125]);
      }
      tidy(piano,'Teclas separadas em marfim e ébano',keys,stonePieces);
      pane(piano,.71,.083,.399,0,.527,.907,oak,.025);
      for(const s of [-1,1])pane(piano,.081,.458,.25,s*.268,.264,.905,ebony,.016);

      const lamp=part('Lustre suspenso de madeira e velas',0,2.93,-12.31,lounge);
      K.torus(.437,.031,horn,0,0,0,{parent:lamp,rx:Math.PI*.5,cast:false},9,24);
      for(let i=0;i<6;i++){
        const a=Math.PI*i/3,x=Math.cos(a),z=Math.sin(a);
        K.add(beam([x*.415,0,z*.415],[x*.083,.486,z*.083],.016,.016),metal,0,0,0,{parent:lamp,cast:false});
        K.cyl(.073,.056,.039,K.brass,x*.457,.018,z*.457,{parent:lamp,cast:false},11);
        K.cyl(.024,.027,.112,M.candle,x*.457,.089,z*.457,{parent:lamp,cast:false},8);
        K.flame(x*.457,.151,z*.457,.018,0xffae60,lamp);
      }
      pane(lamp,.25,.10,.24,0,.554,0,oak,.020);
      K.plight(-1.0,2.6,-12.2,0xffa860,1.8,8);
      K.pool(0,-9.45,1.83,0xffb070,.47);
      for(const x of [-6.4,-2.85,2.85,6.4])K.pool(x,-9.46,1.47,0xffa860,.31);

      // A pista acende o vidro do andar superior, a luz na varanda e a chaminé correspondente.
      const upLight=K.plight(-5.6,5.0,-9.6,0xff8a30,0,7);
      upLight.name='Luz da janela da missão';
      const upHalo=K.halo(-5.6,5.02,-10.17,1.03,0xff8a30,.57);
      upHalo.name='Brilho da janela da missão';
      let heat=0,revision=0;
      const setHeat=value=>{heat=value;smoke2.k=value;};
      K.tick((dt,t)=>{
        if(!heat)return;
        const flicker=.85+Math.sin(t*9)*.10+Math.sin(t*23)*.06;
        upLight.intensity=1.6*flicker*heat;
        winFire.color.setRGB(1.8*flicker,1.05*flicker,.55*flicker);
      });
      K.tell('lareira',live=>{
        const active=++revision;
        upWin.material=winFire;
        upHalo.visible=true;
        if(live)K.anim(2,e=>{if(active===revision)setHeat(e);});
        else setHeat(1);
      },()=>{
        revision++;
        upWin.material=winDark;
        upHalo.visible=false;
        upLight.intensity=0;
        setHeat(0);
        for(const {s} of smoke2.ps)s.visible=false;
      });
    }

    // ------------------------------------------------------------ estar, mantas e serviço de fondue no terraço
    const outdoor=deckPart('Conjuntos de estar e fondue do chalet');
    const outdoorRng=K.rng(72018);
    const oakFurniture=K.mat(0x815034,{roughness:.77,emissive:0x6e472e,emissiveIntensity:.25});
    const darkFurniture=K.mat(0x583a2d,{roughness:.84,emissive:0x544034,emissiveIntensity:.31});
    const feltFurniture=K.vcol({roughness:.94,emissive:0x68554f,emissiveIntensity:.20});
    const metalFurniture=K.metal(0x51525b,.57);
    const ivoryFurniture=K.mat(0xbca88d,{roughness:.88,emissive:0x8b694d,emissiveIntensity:.26});
    const furnitureLathe=(name,parent,profile,mat,x=0,y=0,z=0,steps=20)=>{
      const mesh=K.lathe(profile,mat,x,y,z,{parent,cast:false},steps);mesh.name=name;return mesh;
    };
    const routeStick=(parent,a,b,r0,r1,mat)=>{
      const start=new V3(...a),end=new V3(...b),delta=end.clone().sub(start);
      const q=new T.Quaternion().setFromUnitVectors(new V3(0,1,0),delta.clone().normalize());
      const cyl=new T.CylinderGeometry(r1,r0,delta.length(),8).applyMatrix4(new T.Matrix4().makeRotationFromQuaternion(q));
      return K.add(cyl,mat,...start.lerp(end,.5).toArray(),{parent,cast:false});
    };
    const fabricProfile=(()=>{
      const p=[],c=[],ind=[],tone=new T.Color(),ns=44,levels=9;
      const soft=[0xecd9be,0xd2bfac,0xf1e3cc,0xdfc8ac,0xd7c4b1].map(n=>new T.Color(n));
      for(let row=0;row<=levels;row++){
        const r=Math.max(.001,row/levels);
        for(let i=0;i<ns;i++){
          const a=i*2*Math.PI/ns,ca=Math.cos(a),sa=Math.sin(a);
          const rim=1+.12*Math.sin(3*a+.62)+.077*Math.cos(7*a)+.028*Math.sin(12*a);
          const x=.391*r*ca*rim,z=.295*r*sa*rim;
          const folded=.016*Math.sin(17*x+31*z)+.008*Math.cos(49*x-18*z);
          const fall=Math.pow(Math.max(0,sa)*r,4)*.145;
          p.push(x,.022+r*folded-fall,z);
          tone.copy(soft[(row+(i*3)%5)%5]).lerp(soft[2],.21+.14*Math.sin(i*3+row))
            .toArray(c,c.length);
          if(row<levels){
            const a=row*ns+i,b=row*ns+(i+1)%ns;
            ind.push(a,b,a+ns,b,b+ns,a+ns);
          }
        }
      }
      for(let i=1;i<ns-1;i++)ind.push(0,i+1,i);
      const g=new T.BufferGeometry();
      g.setAttribute('position',new T.Float32BufferAttribute(p,3));
      g.setAttribute('color',new T.Float32BufferAttribute(c,3));
      g.setIndex(ind);g.computeVertexNormals();return g;
    })();
    const furFurniture=K.vcol({roughness:.99,side:T.DoubleSide,emissive:0x807367,emissiveIntensity:.22});
    const sheep=(x,y,z,ry=0,s=1,parent=K.root)=>{
      const p=K.add(fabricProfile,furFurniture,x,y,z,{parent,s:[s,1,s],ry,cast:false});
      p.name='Pele de carneiro com borda irregular';return p;
    };
    const throwMat=plaidMat.clone();throwMat.side=T.DoubleSide;
    const drape=(owner)=>{
      const g=new T.PlaneGeometry(.73,1.025,17,24),p=g.attributes.position;
      for(let i=0;i<p.count;i++){
        const x=p.getX(i),u=p.getY(i)/1.025+.5;
        const folds=.020*Math.sin(37*x+4*u)+.011*Math.cos(53*x-3*u);
        const y=u<.35?T.MathUtils.lerp(.39,.812,u/.35):T.MathUtils.lerp(.812,.435,(u-.35)/.65);
        const z=u<.35?T.MathUtils.lerp(-.437,-.309,u/.35):T.MathUtils.lerp(-.309,.231,(u-.35)/.65);
        p.setXYZ(i,x+.024*Math.sin(u*8),y+folds,z+.02*Math.cos(x*40+u*4));
      }
      g.computeVertexNormals();
      K.add(g,throwMat,.535,0,0,{parent:owner,cast:false}).name='Manta xadrez com caimento sobre o encosto';
      const tassels=[];
      for(let i=0;i<19;i++){
        const x=.202+i*.037,y=.434+.013*Math.cos(x*43),z=.232+.013*Math.sin(i*2);
        tassels.push([deckBeam([x,y,z],[x+.018*Math.sin(i),y-.023,z+.035],.0042,.0042),i%2?0x8a573f:0x944f43]);
      }
      deckJuntar(owner,'Franjas de tecido',tassels,feltFurniture);
    };
    const burnerFlames=[];
    const cookware=[
      K.mat(0x9e3931,{roughness:.38,metalness:.08,emissive:0x763824,emissiveIntensity:.22}),
      K.mat(0x35475a,{roughness:.38,metalness:.08,emissive:0x493139,emissiveIntensity:.27}),
    ];
    const cheeseMat=K.mat(0xe3b66a,{roughness:.45,emissive:0xa8703c,emissiveIntensity:.32});
    const creamMat=K.mat(0xe8ce92,{roughness:.61,emissive:0xb99255,emissiveIntensity:.21});
    const fondue=(owner,index)=>{
      const table=deckPart('Mesa baixa de fondue',0,0,-7.8,owner);
      furnitureLathe('Pedestal torneado e pé',table,[[0,0],[.198,0],[.185,.036],[.099,.080],[.071,.111],
        [.074,.244],[.055,.326],[.072,.444],[.133,.465],[0,.472]],darkFurniture,0,0,0,24);
      furnitureLathe('Tampo redondo com bordo arredondado',table,[[0,.457],[.409,.457],[.434,.472],[.444,.502],
        [.433,.528],[.411,.535],[0,.535]],oakFurniture,0,0,0,32);

      const stand=deckPart('Suporte tripé e queimador',-.09,.535,-.026,table);
      for(let i=0;i<3;i++){
        const a=i*2*Math.PI/3,ca=Math.cos(a),sa=Math.sin(a);
        const points=[[.136,.013],[.112,.027],[.102,.083],[.134,.109]].map(([r,y])=>new V3(r*ca,y,r*sa));
        const tube=new T.TubeGeometry(new T.CatmullRomCurve3(points),12,.011,7,false);
        K.add(tube,metalFurniture,0,0,0,{parent:stand,cast:false});
      }
      K.add(new T.TorusGeometry(.123,.009,6,21).rotateX(Math.PI*.5),metalFurniture,0,.108,0,
        {parent:stand,cast:false}).name='Anel que sustenta o caquelon';
      furnitureLathe('Corpo cilíndrico do queimador',stand,[[0,0],[.072,0],[.078,.014],[.062,.048],[.041,.055],[0,.054]],
        K.iron,0,.003,0,16);
      K.box(.054,.012,.027,K.iron,.071,.033,0,{parent:stand,cast:false});

      const fire=K.add(new T.SphereGeometry(1,10,8),K.glow(0x6ebefc,1.27),0,.071,0,
        {parent:stand,s:[.026,.041,.026],cast:false});
      fire.name='Chama azul do réchaud';burnerFlames.push(fire);
      const pot=deckPart('Caquelon de cerâmica vazado',0,.105,0,stand),enamel=cookware[index];
      const contour=[[0,0],[.095,0],[.121,.012],[.145,.042],[.164,.073],[.172,.106],[.177,.149],
        [.180,.164],[.182,.173],[.177,.181],[.166,.181],[.160,.172],[.158,.150],[.156,.109],
        [.142,.072],[.123,.053],[.090,.039],[0,.038]];
      furnitureLathe('Corpo com parede, borda e cavidade',pot,contour,enamel,0,0,0,32);
      K.add(new T.TorusGeometry(.175,.0048,5,27).rotateX(Math.PI*.5),ivoryFurniture,0,.166,0,
        {parent:pot,cast:false}).name='Friso claro do caquelon';
      const handleSide=index===0?-1:1;
      const a=[handleSide*.152,.085,.017],b=[handleSide*.308,.132,.034];
      routeStick(pot,a,b,.045,.028,enamel).name='Cabo cerâmico inclinado';
      for(let i=0;i<18;i++){
        const t=i*Math.PI/9,x=.170*Math.cos(t),z=.170*Math.sin(t);
        K.sphere(.0075,ivoryFurniture,x,.103,z,{parent:pot,cast:false},6,5);
      }
      const cheese=K.cyl(.157,.157,.010,cheeseMat,0,.135,0,{parent:pot,cast:false},31);
      cheese.name='Superfície do queijo dentro da panela';
      const whirls=[];
      for(let i=0;i<5;i++){
        const arc=new T.TorusGeometry(.035+i*.022,.0017,4,20,Math.PI*1.07).rotateZ(i*1.13)
          .rotateX(Math.PI*.5).translate(0,.1415+i*.0003,0);
        whirls.push([arc,0xe5c180]);
      }
      for(let i=0;i<15;i++){
        const a=outdoorRng()*Math.PI*2,r=.141*Math.sqrt(outdoorRng()),s=.0036+outdoorRng()*.004;
        whirls.push([new T.SphereGeometry(s,6,4).scale(1,.44,1)
          .translate(r*Math.cos(a),.142,r*Math.sin(a)),i%3?0xf0d390:0xc49350]);
      }
      deckJuntar(pot,'Voltas e bolhas do queijo',whirls,feltFurniture);

      for(let i=0;i<5;i++){
        const a=i*1.23+.28,ca=Math.cos(a),sa=Math.sin(a);
        const fork=deckPart('Garfo de fondue '+(i+1),0,0,0,pot);
        const tip=[ca*.077,.130,sa*.077],join=[ca*.104,.161,sa*.104];
        const grip=[ca*.217,.299+i*.006,sa*.217],top=[ca*.259,.351+i*.006,sa*.259];
        routeStick(fork,join,grip,.0038,.0038,K.silver);
        routeStick(fork,grip,top,.010,.007,K.mat([0xaf4d45,0xc4a273,0x445759,0x49524a,0x925c44][i],{roughness:.75}));
        for(const s of [-1,1]){
          routeStick(fork,[join[0]-s*.003*sa,join[1],join[2]+s*.003*ca],
            [tip[0]-s*.005*sa,tip[1],tip[2]+s*.005*ca],.0023,.0017,K.silver);
        }
      }
      const tray=deckPart('Cesto com cubos de pão',.244,.532,.104,table),weave=[];
      furnitureLathe('Fundo trançado do cesto',tray,[[0,0],[.118,0],[.134,.013],[.144,.034],[.132,.041],[0,.037]],
        darkFurniture,0,0,0,24);
      for(let row=0;row<5;row++){
        const ring=new T.TorusGeometry(.122+row*.006,.006,5,24).rotateX(Math.PI*.5).translate(0,.017+row*.013,0);
        weave.push([ring,row%2?0xa77848:0xc29660]);
      }
      for(let i=0;i<22;i++){
        const a=i*Math.PI/11,x=Math.cos(a),z=Math.sin(a);
        weave.push([deckBeam([x*.120,.018,z*.120],[x*.149,.074,z*.149],.011,.009),i%3?0x8f633e:0xb5885e]);
      }
      deckJuntar(tray,'Trama do cesto',weave,feltFurniture);
      for(let i=0;i<12;i++){
        const a=i*2.4,r=.094*Math.sqrt(i/12),x=Math.cos(a)*r,z=Math.sin(a)*r;
        deckBox(tray,.045+outdoorRng()*.008,.043+outdoorRng()*.013,.042+outdoorRng()*.011,
          x,.055+(i%4)*.008,z,i%3?creamMat:oakFurniture,.008).rotation.y=(outdoorRng()-.5)*1.1;
      }
      const rest=deckBox(table,.123,.019,.183,.201,.548,-.199,ivoryFurniture,.006);
      rest.name='Guardanapo dobrado';rest.rotation.y=.31;
      return table;
    };
    for(const [i,s] of [-1,1].entries()){
      const x=s*3.6;
      const suite=deckPart(i===0?'Estar oeste com fondue':'Estar leste com fondue',x,0,0,outdoor);
      const sofa=K.sofa(0,-9.05,2.2,0,{parent:suite,cloth:K.mat(i===0?0x603b30:0x3d4450,
        {roughness:.79,emissive:0x593f3b,emissiveIntensity:.20}),pillow:i===0?0xb54743:0xcbb994,feet:darkFurniture});
      sofa.name='Sofá com almofadas, peles e manta';
      sheep(-.49,.431,.096,.21,1,sofa);sheep(.48,.431,.096,-.19,1,sofa);
      drape(sofa);
      K.col(x-1.15,-9.6,x+1.15,-8.6);
      [-.55,.55].forEach(dx=>K.slot(x+dx,-8.95,x+dx,-6,'sit'));
      fondue(suite,i);
      K.colR(x,-7.8,.45);
      K.slot(x-1,-7.3,x,-7.8,'talk');K.slot(x+1,-7.3,x,-7.8,'talk');
      // Mantém as árvores iluminadas junto à porta e suas posições.
      const px=s*6.3;
      const planter=deckPart(i===0?'Caixa do pinheiro poente':'Caixa do pinheiro nascente',px,0,-9.15,outdoor);
      const joinery=[];
      for(const side of [0,1,2,3]){
        for(let row=0;row<4;row++){
          const plank=MIRA_BEVELED_PANEL(T,.977,.107,.092,.013)
            .translate(0,.067+row*.117,.439).rotateY(side*Math.PI/2);
          joinery.push([plank,row%2?0x806347:0x957654]);
        }
        for(const x of [-.417,.417]){
          joinery.push([MIRA_BEVELED_PANEL(T,.072,.464,.061,.012)
            .translate(x,.245,.482).rotateY(side*Math.PI/2),0x785e47]);
          for(const y of [.091,.386])joinery.push([new T.SphereGeometry(.014,7,4).scale(1,1,.48)
            .translate(x,y,.516).rotateY(side*Math.PI/2),0x524744]);
        }
      }
      deckJuntar(planter,'Tábuas com montantes e ferragens da floreira',joinery,K.vcol({roughness:.86}));
      K.add(MIRA_BEVELED_PANEL(T,.838,.073,.838,.020),K.mat(0x3f3229,{roughness:1}),0,.4685,0,
        {parent:planter,cast:false}).name='Substrato do pinheiro sob o bordo';
      const snowPos=[],indices=[],sides=24;
      const rings=[[.337,.494],[.352,.523],[.414,.567],[.476,.550],[.505,.513],[.496,.475]];
      for(const [ring,[radius,height]] of rings.entries()){
        for(let j=0;j<sides;j++){
          const a=j/sides*Math.PI*2,c=Math.cos(a),s=Math.sin(a);
          const norm=(Math.abs(c)**8+Math.abs(s)**8)**(.125);
          const n=.011*Math.sin(a*5+.3)+.004*Math.cos(a*9+.7);
          const distance=(radius+(ring>1?n*.85:n*.29))/norm;
          snowPos.push(c*distance,height+n*(ring===2?1:.52),s*distance);
          if(ring){
            const lo=(ring-1)*sides+j,ln=(ring-1)*sides+(j+1)%sides;
            const hi=ring*sides+j,hn=ring*sides+(j+1)%sides;
            indices.push(lo,ln,hi,ln,hn,hi);
          }
        }
      }
      const cap=new T.BufferGeometry();
      cap.setAttribute('position',new T.Float32BufferAttribute(snowPos,3));
      cap.setIndex(indices);cap.computeVertexNormals();
      K.add(cap,snow,0,0,0,{parent:planter,cast:false}).name='Coroa de neve com abertura para o pinheiro';
      const entryTree=deckPart('Pinheiro iluminado junto à porta',px,.515,-9.15,outdoor);
      entryTree.rotation.y=R()*6;entryTree.scale.setScalar(.68);
      K.add(trees[0],treeMaterial,0,0,0,{parent:entryTree,cast:false}).name='Pinheiro nevado sobre a caixa de madeira';
      const cord=lightPath(variants[0],5,74);
      K.add(new T.TubeGeometry(cord,88,.012,4),pineCord,0,0,0,{parent:entryTree,cast:false}).name='Cabo entre os ramos do pinheiro da porta';
      const bulbs=Array.from({length:40},(_,j)=>{
        const point=cord.getPoint(j/39);return [point.x,point.y-.026,point.z];
      });
      K.inst(new T.SphereGeometry(.052,6,4),K.glow(s<0?0xffcd86:0xdc666d,1.81),bulbs,
        {parent:entryTree,cast:false}).name='Quarenta lâmpadas do pinheiro da entrada';
      K.colR(px,-9.15,.55);
    }
    K.tick((dt,t)=>{
      for(const [i,f] of burnerFlames.entries()){
        const wave=Math.sin(t*7.1+i*2)*.13;
        f.scale.y=.040+wave*.040;f.material.color.setRGB(.14,.45+wave,1.19+wave);
      }
    });

    const solidCord=(points,radius,steps=18,sides=6,closed=false)=>{
      const path=new T.CatmullRomCurve3(points.map(point=>new V3(...point)),closed);
      return new T.TubeGeometry(path,steps,radius,sides,closed);
    };
    const animateSceneClue=(key,duration,apply,tick)=>{
      let version=0,level=0;
      const set=value=>{level=value;apply(value);};
      set(0);
      K.tell(key,live=>{
        const current=++version;
        if(!live){set(1);return;}
        set(0);
        K.anim(duration,value=>{if(current===version)set(value);});
      },()=>{version++;set(0);});
      K.tick((dt,time)=>tick(level,time));
    };

    const mugMaterials=[
      K.mat(0xbfb09c,{roughness:.36,emissive:0x694c45,emissiveIntensity:.23}),
      K.mat(0x884045,{roughness:.39,emissive:0x6c3d33,emissiveIntensity:.22}),
      K.mat(0x546564,{roughness:.42,emissive:0x4d4842,emissiveIntensity:.24}),
    ];
    const drinkFurniture=K.mat(0x572522,{roughness:.21,emissive:0x3e201b,emissiveIntensity:.33});
    const mug=(parent,name,x,y,z,a,i,filled=true)=>{
      const cup=deckPart(name,x,y,z,parent),porcelain=mugMaterials[i];
      cup.rotation.y=-a;
      furnitureLathe('Boca, bordo e parede interna',cup,[[0,0],[.037,.001],[.040,.011],[.047,.024],
        [.054,.059],[.055,.079],[.053,.093],[.047,.095],[.043,.091],[.044,.080],
        [.043,.065],[.037,.039],[.030,.020],[0,.020]],porcelain,0,0,0,23);
      if(filled)K.cyl(.043,.043,.003,drinkFurniture,0,.077,0,{parent:cup,cast:false},20).name='Bebida rebaixada no interior';
      const points=[[.052,.070,0],[.070,.073,0],[.079,.059,0],[.074,.039,0],[.049,.033,0]].map(p=>new V3(...p));
      K.add(new T.TubeGeometry(new T.CatmullRomCurve3(points),13,.0074,7,false),porcelain,0,0,0,
        {parent:cup,cast:false}).name='Alça vazada';
      return cup;
    };
    const marketWood=K.texMat(woodGrain,{vertexColors:true,color:0xc8a78e,roughness:.82,relief:.24,
      emissive:0x75523b,emissiveIntensity:.34});
    const marketGreen=K.mat(0x385e50,{roughness:.74,emissive:0x3d5949,emissiveIntensity:.36});
    const marketRed=K.mat(0x853b39,{roughness:.72,emissive:0x803937,emissiveIntensity:.35});
    const marketOak=K.mat(0x926346,{roughness:.74,emissive:0x8b5e3d,emissiveIntensity:.33});
    const marketMetal=K.mat(0x424049,{metalness:.53,roughness:.59,emissive:0x535465,emissiveIntensity:.29});
    const marketBrass=K.mat(0xaf7c3e,{metalness:.61,roughness:.42,emissive:0xa36d2e,emissiveIntensity:.34});
    const marketBoards=[0xa17a5c,0x966446,0xb4815b,0xa47352,0x9f7355];
    const boardUV=[.72,.57,.79,.52];
    const marketRng=K.rng(981787);
    const timberPanel=(w,h,d,bevel,x,y,z,tone)=>{
      return [MIRA_BEVELED_PANEL(T,w,h,d,bevel).translate(x,y,z),tone];
    };
    const marketFastener=new T.CylinderGeometry(.012,.015,.008,6);
    const marketText=(parent,name,text,w,h,x,y,z,rotation,bg)=>{
      const panel=deckPart(name,x,y,z,parent);
      panel.rotation.y=rotation;
      deckBox(panel,w+.084,h+.081,.066,0,0,0,marketOak,.030);
      deckBox(panel,w+.025,h+.023,.016,0,0,.038,marketBrass,.008);
      const face=K.sign(text,w,h,0,0,.048,{parent:panel,bg,color:'#ffe7bc',size:text.length>10?52:68,
        font:'Georgia, serif'});
      face.name='Face pintada '+text;
      face.material.emissive.set(0xffffff);face.material.emissiveMap=face.material.map;face.material.emissiveIntensity=.43;
      return panel;
    };

    // Lenha em suporte ventilado na ala direita.
    {
      const shed=deckPart('Pilha de lenha da ala direita',11.42,0,-9.25),rack=[],bark=[],ends=[];
      for(const x of [-1.10,1.10]){
        rack.push(timberPanel(.115,.11,.74,.017,x,.06,0,0x74543d));
        for(const z of [-.30,.30])rack.push(timberPanel(.093,.78,.087,.014,x,.435,z,0x966541));
      }
      for(const z of [-.25,.25])rack.push(timberPanel(2.22,.087,.092,.016,0,.112,z,0x7e533d));
      for(let row=0;row<4;row++)for(let i=0;i<9-row;i++){
        const a=marketRng()*Math.PI*2,r=.104+marketRng()*.016;
        const center=[(i-(8-row)*.5)*.237,.273+row*.196+(marketRng()-.5)*.024,(marketRng()-.5)*.064];
        const length=.50+marketRng()*.12,points=Array.from({length:9},(_,k)=>{
          const angle=k/9*Math.PI*2,edge=r*(.87+.12*Math.sin(k*2.38+a));
          return [Math.cos(angle)*edge,Math.sin(angle)*edge];
        });
        const shape=new T.Shape(points.map(([x,y])=>new T.Vector2(x,y)));shape.closePath();
        bark.push([new T.ExtrudeGeometry(shape,{depth:length-.014,bevelEnabled:true,bevelSize:.007,
          bevelThickness:.007,bevelSegments:1}).translate(center[0],center[1],center[2]-length*.5+.007),
          [0x6a4b3d,0x84604b,0x72503c][(i+row)%3]]);
        for(const side of [-1,1]){
          const cut=new T.ShapeGeometry(shape).scale(.925,.925,1);
          if(side<0)cut.rotateY(Math.PI);
          cut.translate(center[0],center[1],center[2]+side*(length*.5+.001));
          ends.push([cut,[0xc6a076,0xb68862,0xc3956f][(i+row)%3]]);
          for(const ring of [.32,.59,.78]){
            const rr=r*ring,z=center[2]+side*(length*.5+.003);
            ends.push([new T.TorusGeometry(rr,.0015,3,14).scale(1,.87,1)
              .rotateZ(a).translate(center[0]+.006*Math.cos(a),center[1]+.004*Math.sin(a),z),0x936447]);
          }
        }
      }
      deckJuntar(shed,'Estrado e montantes do suporte',rack,marketWood,boardUV);
      deckJuntar(shed,'Trinta toras com casca irregular',bark,marketWood,boardUV);
      deckJuntar(shed,'Anéis de crescimento nas duas pontas',ends,feltFurniture);
      const snowPieces=[];
      for(let i=0;i<6;i++){
        const x=-.77+i*.306,z=(marketRng()-.5)*.16;
        snowPieces.push([new T.SphereGeometry(1,9,5).scale(.18+marketRng()*.13,.045+marketRng()*.037,.225)
          .translate(x,.936+marketRng()*.030,z),0xe5edff]);
      }
      deckJuntar(shed,'Neve nas toras de cima',snowPieces,snowTint);
      const axe=deckPart('Machado de rachar apoiado',1.36,.012,.02,shed);
      axe.rotation.z=.26;
      routeStick(axe,[0,.026,0],[.028,.84,0],.036,.024,marketOak).name='Cabo torneado do machado';
      const head=new T.Shape();
      head.moveTo(-.026,-.060);head.lineTo(.094,-.095);head.quadraticCurveTo(.131,0,.094,.10);
      head.lineTo(-.026,.059);head.closePath();
      K.add(new T.ExtrudeGeometry(head,{depth:.045,bevelEnabled:true,bevelSize:.009,bevelThickness:.006,bevelSegments:1}),
        marketMetal,.028,.77,-.022,{parent:axe,cast:false}).name='Cabeça de aço com gume curvo';
      K.col(10.25,-9.6,12.6,-8.9);
    }

    // Palco do iodelei com instrumentos em escala e fixações.
    {
      const px=-8.6,pz=-8.3,stage=deckPart('Palco do iodelei alpino',px,0,pz),frame=[],boards=[],fasteners=[];
      deckBox(stage,2.52,.233,1.72,0,.142,0,darkFurniture,.032).name='Estrutura da plataforma';
      for(const side of [-1,1]){
        frame.push(timberPanel(.13,.24,1.82,.018,side*1.242,.151,0,0x825034));
        frame.push(timberPanel(2.57,.236,.103,.018,0,.15,side*.868,0x906542));
        frame.push(timberPanel(.132,2.47,.147,.019,side*1.18,1.477,-.82,0xb18862));
        frame.push([deckBeam([side*.73,2.50,-.82],[side*1.18,2.07,-.82],.078,.099),0xa67b54]);
        for(const z of [-.68,.68])frame.push(timberPanel(.24,.10,.22,.014,side*1.16,.052,z,0x715340));
      }
      frame.push(timberPanel(2.67,.151,.179,.023,0,2.586,-.82,0xa67b54));
      deckJuntar(stage,'Vigas e escoras do palco',frame,marketWood,boardUV);
      for(let i=0;i<12;i++){
        const z=(i-5.5)*.145;
        boards.push(timberPanel(2.62,.044,.140,.007,0,.278,z,marketBoards[i%5]));
        for(const x of [-1.17,1.17])fasteners.push([marketFastener.clone().translate(x,.302,z),0x767176]);
      }
      deckJuntar(stage,'Doze tábuas do assoalho do palco',boards,marketWood,boardUV);
      deckJuntar(stage,'Fixações aparentes do assoalho',fasteners,screwSurface);
      const rug=deckPart('Tapete trançado do cantor',0,.303,-.18,stage);
      deckBox(rug,1.18,.013,.83,0,.005,0,marketGreen,.012);
      const weave=[];
      for(const side of [-1,1])for(let i=0;i<17;i++){
        const x=(i-8)*.066;
        weave.push([new T.BoxGeometry(.041,.005,.033).rotateY(side*(i%2?.57:-.57)).translate(x,.014,side*.354),
          i%3===0?0xd4a97e:0xa54c3f]);
      }
      deckJuntar(rug,'Bordado do tapete do palco',weave,feltFurniture);
      K.col(px-1.3,pz-.9,px+1.3,pz+.9);
      marketText(stage,'Placa esmaltada do coro','JODLERCHÖRLI',2.24,.35,0,2.850,-.756,0,'#65302f');

      const bellProfile=[[0,.088,.093],[.013,.092,.099],[.083,.072,.080],[.176,.053,.062],
        [.199,.042,.050],[.204,.022,.031],[.184,.017,.026],[.167,.043,.052],
        [.078,.064,.073],[.011,.084,.089],[0,.080,.089],[0,.088,.093]];
      const bellPositions=[],bellIndices=[],bellSides=24;
      for(const [y,rx,rz] of bellProfile)for(let i=0;i<=bellSides;i++){
        const a=i/bellSides*Math.PI*2,x=Math.cos(a),z=Math.sin(a);
        bellPositions.push(Math.sign(x)*Math.abs(x)**.69*rx,y,Math.sign(z)*Math.abs(z)**.69*rz);
      }
      for(let j=0;j<bellProfile.length-1;j++)for(let i=0;i<bellSides;i++){
        const a=j*(bellSides+1)+i,b=a+bellSides+1;
        bellIndices.push(a,b,a+1,a+1,b,b+1);
      }
      const bronzeBell=new T.BufferGeometry();
      bronzeBell.setAttribute('position',new T.Float32BufferAttribute(bellPositions,3));
      bronzeBell.setIndex(bellIndices);bronzeBell.computeVertexNormals();
      const bells=Array.from({length:5},(_,i)=>{
        const x=(i-2)*.446,scale=1.21-i*.102;
        const hanger=deckPart('Sino alpino '+(i+1),x,2.518,-.807,stage);
        deckBox(stage,.075,.027,.112,x,2.515,-.807,marketMetal,.006);
        const leather=deckBox(hanger,.068,.196,.021,0,-.095,0,marketRed,.009);
        leather.name='Correia de couro';
        const bell=deckPart('Corpo com boca aberta e badalo',0,-.179-.2*scale,0,hanger);
        bell.scale.setScalar(scale);
        K.add(bronzeBell,marketBrass,0,0,0,{parent:bell,cast:false}).name='Casco de bronze com espessura';
        routeStick(bell,[0,.014,0],[0,.161,0],.009,.006,marketMetal).name='Haste do badalo';
        K.sphere(.018,marketMetal,0,.023,0,{parent:bell,cast:false},9,6).name='Badalo de ferro';
        for(const y of [-.047,-.147]){
          K.add(marketFastener,marketBrass,0,y,.012,{parent:hanger,rx:Math.PI/2,cast:false});
        }
        return hanger;
      });
      K.tick((dt,t)=>bells.forEach((bell,i)=>{
        bell.rotation.z=.055*Math.sin(1.85*t+i)+.008*Math.sin(4.1*t+i*.8);
        bell.rotation.x=.030*Math.cos(1.42*t+i*.73);
      }));

      const horn=deckPart('Alphorn de madeira com campana curva',-.063,.315,.666,stage);
      const profile=[[-1.175,.100,.027],[-.93,.096,.031],[-.52,.090,.038],[-.05,.084,.046],
        [.37,.079,.064],[.66,.075,.082],[.83,.094,.103],[.94,.148,.122],
        [1.034,.226,.153],[1.086,.313,.192],[1.103,.345,.204],[1.111,.359,.204]];
      const sections=20,rings=[],rims=[],axis=new V3(0,0,1);
      const frameAt=(i)=>{
        const [x,y,r]=profile[i],low=profile[Math.max(0,i-1)],high=profile[Math.min(profile.length-1,i+1)];
        const direction=new V3(high[0]-low[0],high[1]-low[1],0).normalize(),normal=new V3().crossVectors(axis,direction);
        return {center:new V3(x,y,0),direction,normal,r};
      };
      const section=(i,radius,offset=0)=>Array.from({length:sections+1},(_,j)=>{
        const {center,direction,normal}=frameAt(i),angle=j*2*Math.PI/sections;
        return center.addScaledVector(direction,offset).addScaledVector(normal,radius*Math.cos(angle))
          .addScaledVector(axis,radius*Math.sin(angle));
      });
      for(let i=0;i<profile.length;i++)rings.push(section(i,profile[i][2]));
      const inside=profile.slice(6).map((row,i)=>section(i+6,row[2]-.012)).reverse();
      const hornSurface=(rows)=>{
        const positions=[],uv=[],indices=[];
        rows.forEach((row,i)=>row.forEach((p,j)=>{
          p.toArray(positions,positions.length);
          uv.push(i/(rows.length-1),j/sections);
          if(i<rows.length-1&&j<sections){
            const a=i*(sections+1)+j,b=a+sections+1;
            indices.push(a,b,a+1,a+1,b,b+1);
          }
        }));
        const geo=new T.BufferGeometry();
        geo.setAttribute('position',new T.Float32BufferAttribute(positions,3));
        geo.setAttribute('uv',new T.Float32BufferAttribute(uv,2));
        geo.setIndex(indices);geo.computeVertexNormals();return geo;
      };
      K.add(hornSurface(rings),K.texMat(woodGrain,{color:0xe2bc91,roughness:.52,relief:.25,
        side:T.DoubleSide,emissive:0x9f6d42,emissiveIntensity:.32}),0,0,0,{parent:horn,cast:false}).name='Tubo cônico seguindo a curva';
      K.add(hornSurface([rings.at(-1),...inside]),K.mat(0x85512e,{roughness:.81,side:T.DoubleSide,
        emissive:0x684126,emissiveIntensity:.29}),0,0,0,{parent:horn,cast:false}).name='Interior côncavo da campana';
      for(const i of [1,4,7,11]){
        const r=profile[i][2];
        rims.push([hornSurface([section(i,r+.001,-.015),section(i,r+.004,-.010),section(i,r+.004,.010),
          section(i,r+.001,.015)]),i===11?0xa26d46:0x8a4c32]);
      }
      deckJuntar(horn,'Cintas de junção do alphorn',rims,K.vcol({side:T.DoubleSide,roughness:.53,emissive:0x55392b,emissiveIntensity:.38}));
      const mouth=furnitureLathe('Bocal torneado de madeira',horn,[[.012,-.013],[.017,-.011],[.024,.005],
        [.032,.019],[.029,.030],[.019,.034],[.012,.023],[.010,.005]],marketOak,-1.187,.1,0,24);
      mouth.rotation.z=Math.PI*.5;
      for(const [x,socket] of [[-.72,.064],[.55,.020]]){
        deckBox(horn,.136,.029,.208,x,.004,0,darkFurniture,.010);
        for(const s of [-1,1])deckBox(horn,.050,.055+socket,.088,x,(.032+socket)*.5,s*.060,marketOak,.013);
      }
      K.spot(px+3,4.2,pz+4,px,1.2,pz,0xffd8a0,1.45,12,.35);
      for(let i=0;i<4;i++)for(let j=0;j<3;j++)K.slot(-7.6+i*1.15+(j%2)*.3,-6.3+j*.95,px,pz,'dance');
      for(const [x,z] of [[-9.8,-7],[-6.4,-7.4]])K.slot(x,z,px,pz,'view');
    }

    // Cabana de glühwein com balcão aberto, prateleiras e cobertura de madeira.
    {
      const x1=-11.4,z0=-8.4,z1=-4.2,cz=(z0+z1)*.5;
      const booth=deckPart('Cabana alpina de glühwein',-12.9,0,cz),walls=[],frame=[],bolts=[],floorboards=[];
      const front=1.63,edge=2.04;
      const roofRed=K.texMat(woodGrain,{vertexColors:true,color:0xc59b84,roughness:.88,relief:.28,
        emissive:0x684239,emissiveIntensity:.33});
      const cabinetWood=K.texMat(woodGrain,{vertexColors:true,color:0xdab395,roughness:.77,relief:.18,
        emissive:0x764034,emissiveIntensity:.36});
      const enamel=K.mat(0x8a3837,{roughness:.46,emissive:0x6c3130,emissiveIntensity:.40});
      const roofPaint=[0x754d43,0x6f4640,0x805249,0x69463e,0x795448];
      for(let row=0;row<19;row++){
        const y=.116+row*.124;
        walls.push(timberPanel(.102,.115,4.19,.013,-1.46,y,0,marketBoards[row%5]));
        for(const s of [-1,1])walls.push(timberPanel(2.99,.114,.104,.013,.005,y,s*edge,marketBoards[(row+s+5)%5]));
      }
      for(let i=0;i<13;i++)floorboards.push(timberPanel(2.91,.080,.311,.011,-.007,.068,(i-6)*.312,marketBoards[i%5]));
      deckJuntar(booth,'Tábuas apoiadas no deck',floorboards,marketWood,boardUV);
      deckJuntar(booth,'Fiadas de madeira na traseira e laterais',walls,marketWood,boardUV);
      for(const x of [-1.45,front])for(const z of [-edge,edge]){
        frame.push(timberPanel(.15,2.42,.15,.022,x,1.218,z,0x91684c));
        frame.push(timberPanel(.192,.081,.193,.013,x,.055,z,0x70523e));
      }
      frame.push(timberPanel(.16,.148,4.29,.023,front,2.409,0,0x9d6748));
      frame.push(timberPanel(.19,.128,4.27,.022,-1.47,2.415,0,0x875f43));
      for(const s of [-1,1]){
        frame.push([deckBeam([front,.035,s*edge],[front,.88,s*1.56],.086,.08),0x815038]);
        frame.push([deckBeam([front,2.30,s*edge],[front,2.27,s*1.70],.115,.087),0x9c6746]);
        frame.push([deckBeam([front,2.16,s*edge],[front,2.42,s*1.63],.079,.078),0xa67b54]);
        for(const y of [.14,1.09,2.35])bolts.push([marketFastener.clone().rotateZ(-Math.PI/2).translate(front+.079,y,s*edge),0x82716b]);
      }
      deckJuntar(booth,'Pilares e travessas com escoras',frame,marketWood,boardUV);
      deckJuntar(booth,'Ferragens nos pilares da cabana',bolts,screwSurface);
      const boards=[],fg=[];
      for(let j=0;j<24;j++){
        const z=(j-11.5)*.167;
        boards.push(timberPanel(.412,.858,.158,.013,1.467,.565,z,marketBoards[j%5]));
        for(const y of [.230,.887])fg.push([marketFastener.clone().rotateZ(-Math.PI*.5).translate(1.677,y,z),0x82716b]);
      }
      deckBox(booth,.443,.127,4.18,1.467,.085,0,darkFurniture,.018).name='Rodapé de proteção da frente';
      deckJuntar(booth,'Vinte e quatro painéis verticais sob o balcão',boards,cabinetWood,boardUV);
      deckJuntar(booth,'Pinos do painel do balcão',fg,screwSurface);
      const counter=deckPart('Balcão de tábuas aparafusadas',1.65,1.063,0,booth),counterSlats=[];
      for(let i=0;i<4;i++)counterSlats.push(timberPanel(.137,.071,4.29,.012,(i-1.5)*.144,0,0,marketBoards[(i+2)%5]));
      deckJuntar(counter,'Tampo com quatro juntas de madeira',counterSlats,cabinetWood,boardUV);
      deckBox(counter,.058,.086,4.34,.308,-.005,0,marketOak,.019).name='Borda curva do balcão';

      const cover=[],snowCover=[],gable=[],rr=.383,half=1.84,roofY=3.145;
      const along=(s,u)=>[s*u*Math.cos(rr),roofY-u*Math.sin(rr)];
      for(const side of [-1,1]){
        const [cx,cy]=along(side,half*.5);
        deckBox(booth,half+.046,.079,4.73,cx,cy,0,darkFurniture,.014).rotation.z=-side*rr;
        for(let col=0;col<12;col++)for(let row=0;row<5;row++){
          const z=(col-5.5)*.396+(row%2?.026:-.021),u=(row+.48)*half/5;
          const [x,y]=along(side,u);
          cover.push([MIRA_BEVELED_PANEL(T,.419,.034,.399,.013)
            .rotateZ(-side*rr).translate(x,y+.047+(4-row)*.009,z),roofPaint[(row*3+col)%5]]);
        }
        const sheet=new T.PlaneGeometry(1,4.66,10,30).rotateX(-Math.PI*.5),p=sheet.attributes.position;
        for(let i=0;i<p.count;i++){
          const z=p.getZ(i),v=p.getX(i)+.5;
          const drift=.59+.23*Math.sin(z*3.01+side)+.13*Math.sin(z*5.3-1.3)+.14*Math.cos(z*1.6);
          const u=.11+v*drift*half;
          const [x,y]=along(side,u),thickness=.020+.074*Math.sin(Math.PI*v)**.65;
          p.setXYZ(i,x,y+.045+(4-5*u/half)*.009+thickness,z);
        }
        if(side<0){
          const index=sheet.index.array;
          for(let i=0;i<index.length;i+=3)[index[i+1],index[i+2]]=[index[i+2],index[i+1]];
        }
        sheet.computeVertexNormals();
        snowCover.push([sheet,side<0?0xd8e6ff:0xe2ecff]);
        for(const z of [-2.354,2.354]){
          deckBox(booth,half+.183,.104,.126,cx,cy-.018,z,marketOak,.015).rotation.z=-side*rr;
        }
      }
      for(const s of [-1,1])for(let i=-6;i<=6;i++){
        const x=i*.237,top=roofY-Math.sin(rr)*(Math.abs(x)+.119)/Math.cos(rr)-.065;
        const height=top-2.31;
        gable.push(timberPanel(.233,height,.077,.012,x,2.31+height*.5,s*2.075,marketBoards[(i+8)%5]));
      }
      deckJuntar(booth,'Frontões fechados com réguas verticais',gable,marketWood,boardUV);
      deckJuntar(booth,'Telhas sobrepostas nas duas águas',cover,roofRed,[.79,.37,.60,.97]);
      deckJuntar(booth,'Camada de neve contínua com borda irregular',snowCover,snowTint);
      deckBox(booth,.139,.120,4.78,0,roofY+.035,0,marketOak,.046).name='Cumeeira protegida';
      marketText(booth,'Letreiro de madeira glühwein','GLÜHWEIN',1.82,.333,front+.068,2.507,0,Math.PI/2,'#6f312e');
      K.col(-14.5,z0-.1,-11,z1+.1);

      const shelves=deckPart('Prateleiras de canecas e garrafas',-1.21,0,0,booth);
      const glaze=K.mat(0x6a171f,{roughness:.19,emissive:0x460d15,emissiveIntensity:.47});
      for(const y of [1.204,1.618,2.010]){
        deckBox(shelves,.343,.052,3.77,0,y,0,marketOak,.012);
        for(const z of [-1.54,0,1.54]){
          routeStick(shelves,[-.127,y-.167,z],[.139,y-.036,z],.027,.022,marketMetal);
        }
      }
      for(let i=0;i<24;i++){
        const y=i<12?1.232:1.646,z=((i%12)-5.5)*.282;
        mug(shelves,'Caneca vazia na prateleira '+(i+1),.102,y,z,i%3*.89,(i%4===0)?0:1,false);
      }
      const bottleMaterials=[K.mat(0x702731,{roughness:.21,emissive:0x4e1725,emissiveIntensity:.37}),
        K.mat(0x355845,{roughness:.25,emissive:0x30402b,emissiveIntensity:.33}),
        K.mat(0x946c38,{roughness:.25,emissive:0x623819,emissiveIntensity:.36})];
      for(let i=0;i<10;i++){
        const bottle=deckPart('Garrafa rotulada '+(i+1),.105,2.037,(i-4.5)*.331,shelves);
        bottle.scale.setScalar(.95+(i%3)*.069);
        furnitureLathe('Vidro soprado com gargalo',bottle,[[0,0],[.047,0],[.053,.014],[.053,.161],[.046,.198],
          [.023,.222],[.019,.270],[.021,.275],[.021,.289],[.013,.290],[.012,.259]],bottleMaterials[i%3],0,0,0,18);
        const sleeve=new T.CylinderGeometry(.0536,.0536,.082,18,1,true);
        K.add(sleeve,ivoryFurniture,0,.087,0,{parent:bottle,cast:false}).name='Rótulo de papel marfim';
        K.add(new T.CircleGeometry(.018,10).rotateY(Math.PI*.5),enamel,.054,.089,0,
          {parent:bottle,cast:false}).name='Selo do rótulo';
        K.cyl(.015,.014,.018,marketOak,0,.294,0,{parent:bottle,cast:false},10).name='Rolha visível no gargalo';
      }

      const serving=deckPart('Canecas e ingredientes sobre o balcão',1.69,1.102,0,booth);
      for(let i=0;i<7;i++){
        mug(serving,'Caneca servida '+(i+1),i%2*.107-.060,0,-1.66+i*.445,
          -.6+i*.54,i%2?1:0,true);
      }
      const tray=deckPart('Tábua com laranja e canela',.122,0,1.513,serving);
      deckBox(tray,.272,.028,.603,0,.015,0,marketOak,.042);
      const orangeMat=K.mat(0xcd6c32,{roughness:.72,emissive:0xb65323,emissiveIntensity:.35});
      for(let i=0;i<4;i++){
        const x=(i%2-.5)*.093,z=-.196+(i>>1)*.105;
        K.sphere(.052,orangeMat,x,.081,z,{parent:tray,cast:false},12,8).scale.y=.92;
        K.sphere(.007,marketGreen,x,.129,z,{parent:tray,cast:false},6,4);
      }
      const rind=K.mat(0xe69241,{roughness:.66,emissive:0xb06a31,emissiveIntensity:.32});
      const flesh=K.mat(0xe6a457,{roughness:.53,emissive:0xbd7034,emissiveIntensity:.33});
      for(let i=0;i<3;i++){
        const g=deckPart('Fatia de laranja '+(i+1),-.057+i*.038,.033,.070+i*.023,tray);
        K.cyl(.041,.041,.012,rind,0,.006,0,{parent:g,cast:false},16);
        K.cyl(.036,.036,.003,flesh,0,.013,0,{parent:g,cast:false},16);
        for(let k=0;k<7;k++){
          const a=k*Math.PI*2/7;
          K.box(.033,.0015,.0019,ivoryFurniture,.016*Math.cos(a),.015,.016*Math.sin(a),{parent:g,ry:-a,cast:false});
        }
      }
      for(let i=0;i<5;i++){
        const cinnamon=K.add(new T.CylinderGeometry(.008,.010,.122,9,1,true),marketOak,
          -.061+i*.031,.040+(i%2)*.013,.205,{parent:tray,rx:Math.PI*.5,ry:(i-2)*.14,cast:false});
        cinnamon.name='Canela em pau com interior oco';
      }
      const smallPot=deckPart('Panela esmaltada sobre o balcão',.063,0,-.059,serving);
      furnitureLathe('Corpo e boca da panela menor',smallPot,[[0,0],[.083,.004],[.105,.022],[.110,.104],
        [.114,.115],[.108,.123],[.098,.121],[.097,.023],[0,.020]],enamel,0,0,0,22);
      K.cyl(.097,.097,.003,glaze,0,.094,0,{parent:smallPot,cast:false},20);
      for(const s of [-1,1]){
        const points=[[0,.084,s*.101],[.025,.090,s*.135],[0,.096,s*.153],[-.026,.090,s*.134],[0,.082,s*.101]];
        K.add(solidCord(points,.007,18,7),marketMetal,0,0,0,{parent:smallPot,cast:false});
      }

      const cord=deckPart('Guirlanda de pinho e luzes da cabana',front+.107,2.307,0,booth),needles=[],glassBalls=[];
      const sag=z=>-.125*Math.cos(z/1.965*Math.PI*.5);
      const stem=solidCord(Array.from({length:10},(_,i)=>{const z=(i-4.5)*.436;return [0,sag(z),z];}),.023,46,6);
      K.add(stem,marketGreen,0,0,0,{parent:cord,cast:false}).name='Cabo entre os ramos da guirlanda';
      for(let i=0;i<38;i++){
        const z=(i-18.5)*.106;
        for(const s of [-1,1]){
          const dy=s*(.035+marketRng()*.054);
          const points=[[.027,sag(z),z+.022],[.147,sag(z)+dy,z-.045],[.073,sag(z)+dy*.3,z-.098]];
          const g=new T.BufferGeometry().setFromPoints(points.map(p=>new V3(...p)));
          g.setIndex([0,1,2]);g.computeVertexNormals();
          needles.push([g,[0x355546,0x557152,0x3e644e,0x5e7858][(i+(s+1))%4]]);
        }
      }
      deckJuntar(cord,'Ramos da guirlanda em leque',needles,K.vcol({roughness:.87,side:T.DoubleSide,emissive:0x2b4b39,emissiveIntensity:.41}));
      const sockets=[],lights=[];
      for(let i=0;i<20;i++){
        const z=(i-9.5)*.204,y=sag(z)-.039;
        sockets.push([new T.CylinderGeometry(.017,.016,.033,7).translate(.048,y+.014,z),0x514742]);
        lights.push([.048,y-.008,z,0,[.74,.91,.74]]);
        if(i%4===1)glassBalls.push([new T.SphereGeometry(.033,9,7).translate(.106,y-.036,z),0xa35149]);
      }
      deckJuntar(cord,'Soquetes no cordão da guirlanda',sockets,screwSurface);
      deckJuntar(cord,'Enfeites de vidro vermelho',glassBalls,K.vcol({roughness:.35,metalness:.26,emissive:0x9d3a32,emissiveIntensity:.28}));
      K.inst(new T.SphereGeometry(.029,8,6),K.glow(0xffd192,2.36),lights,
        {parent:cord,cast:false}).name='Vinte lâmpadas na guirlanda da cabana';

      const heart=new T.Shape();
      heart.moveTo(0,-.113);heart.bezierCurveTo(-.036,-.073,-.127,-.010,-.123,.052);
      heart.bezierCurveTo(-.114,.124,-.036,.124,0,.065);
      heart.bezierCurveTo(.036,.124,.114,.124,.123,.052);
      heart.bezierCurveTo(.127,-.009,.039,-.075,0,-.113);heart.closePath();
      const hearts=new T.ExtrudeGeometry(heart,{depth:.027,bevelEnabled:true,bevelSegments:1,bevelSize:.006,
        bevelThickness:.005,curveSegments:8}),heartIcing=solidCord(heart.getPoints(8).slice(0,-1)
        .map(p=>[p.x*.77,p.y*.78,.035]),.005,36,5,true);
      const cookie=K.mat(0x994d29,{roughness:.79,emissive:0x824627,emissiveIntensity:.40});
      for(let i=0;i<6;i++){
        const z=(i-2.5)*.600,y=1.988+(i%2)*.088;
        routeStick(booth,[front+.077,y+.086,z],[front+.077,2.395,z],.004,.004,marketOak);
        const g=deckPart('Coração de pão de mel '+(i+1),front+.074,y,z,booth);
        g.rotation.y=Math.PI/2;
        K.add(hearts,cookie,0,0,0,{parent:g,cast:false}).name='Biscoito espesso com borda assada';
        K.add(heartIcing,ivoryFurniture,0,0,0,{parent:g,cast:false}).name='Glacê contínuo em forma de coração';
        for(const s of [-1,1])K.sphere(.013,marketRed,s*.023,.019,.039,{parent:g,cast:false},7,5);
      }
      const board=deckPart('Cavalete do menu de inverno',-10.7,0,-8.9);
      board.rotation.y=-.6;
      for(const side of [-1,1])for(const x of [-.289,.289]){
        routeStick(board,[x,.012,side*.169],[x,1.211,0],.028,.023,marketOak);
      }
      const menu=deckPart('Lousa emoldurada com menu',0,.729,.083,board);
      menu.rotation.x=-.132;
      deckBox(menu,.596,.735,.043,0,0,0,marketOak,.026);
      const chalk=K.canvasTex(256,320,(g,w,h)=>{
        g.fillStyle='#203331';g.fillRect(0,0,w,h);
        g.strokeStyle='#bc8c5d';g.lineWidth=3;g.strokeRect(10,10,w-20,h-20);
        g.fillStyle='#fff0c0';g.textAlign='center';g.font='bold 31px Georgia';g.fillText('CHALET',w*.5,59);
        g.font='bold 23px Georgia';
        ['Glühwein  8.–','Punsch  7.–','Heisse Schoko  6.–','Raclette  12.–'].forEach((line,i)=>g.fillText(line,w*.5,113+i*44));
      });
      const chalkMat=K.texMat(chalk,{roughness:.91,emissive:0x665647,emissiveIntensity:.53});
      K.add(new T.PlaneGeometry(.528,.666),chalkMat,0,.004,.024,{parent:menu,cast:false}).name='Menu pintado a giz';
      K.plight(-11.0,2.3,cz,0xffb178,1.85,7);
      [-7.6,-6.7,-5.8,-4.9].forEach(z=>K.slot(-10.35,z,x1,z,'bar'));
    }

    // Caldeirão suspenso, com fogo, vapores e mudança de cor da missão.
    {
      const ccx=-12.6,ccz=-2.6,pot=deckPart('Caldeirão suspenso de glühwein',ccx,0,ccz);
      const castIron=K.mat(0x383742,{roughness:.69,metalness:.57,emissive:0x3f3943,emissiveIntensity:.35});
      const vessel=deckPart('Vasilha de ferro com alças',0,.483,0,pot);
      const profile=[[0,0],[.136,.009],[.232,.054],[.292,.134],[.326,.231],[.344,.349],[.342,.469],
        [.350,.506],[.362,.525],[.358,.543],[.341,.550],[.327,.543],[.321,.525],[.318,.485],
        [.323,.352],[.305,.232],[.273,.142],[.216,.081],[.128,.047],[0,.043]];
      furnitureLathe('Casco com parede interna e borda fundida',vessel,profile,castIron,0,0,0,36);
      for(const [r,y] of [[.259,.088],[.344,.366]]){
        K.torus(r,.006,marketMetal,0,y,0,{parent:vessel,rx:Math.PI/2,cast:false},6,34).name='Friso em ferro fundido';
      }
      const bail=[[-.350,.323,0],[-.411,.469,0],[-.351,.658,0],[-.192,.770,0],
        [0,.803,0],[.187,.771,0],[.342,.655,0],[.402,.482,0],[.350,.324,0]];
      const suspension=deckPart('Alça arqueada presa aos olhais',0,0,0,vessel);
      suspension.rotation.y=Math.PI*.25;
      K.add(solidCord(bail,.013,34,7),marketMetal,0,0,0,{parent:suspension,cast:false}).name='Arco contínuo do caldeirão';
      for(const side of [-1,1]){
        deckBox(suspension,.047,.094,.059,side*.337,.338,0,marketMetal,.014);
        K.torus(.027,.006,marketBrass,side*.366,.339,0,{parent:suspension,cast:false},6,13);
      }
      const tripod=deckPart('Tripé de ferro rebitado',0,0,0,pot);
      for(let i=0;i<3;i++){
        const a=.78+i*2*Math.PI/3,x=Math.cos(a),z=Math.sin(a);
        const foot=[x*.573,.055,z*.573];
        const points=[foot,[x*.489,.541,z*.489],[x*.435,.938,z*.435],[x*.394,1.215,z*.394],
          [x*.245,1.567,z*.245],[x*.037,1.835,z*.037]];
        const path=new T.CatmullRomCurve3(points.map(p=>new V3(...p)));
        K.add(new T.TubeGeometry(path,26,.027,9),marketMetal,0,0,0,{parent:tripod,cast:false})
          .name='Perna arqueada do tripé';
        deckBox(tripod,.105,.039,.096,foot[0],.035,foot[2],castIron,.017).rotation.y=-a;
        const sleeve=new T.CurvePath();
        sleeve.add(new T.LineCurve3(path.getPoint(.775),path.getPoint(.846)));
        K.add(new T.TubeGeometry(sleeve,5,.035,10),marketBrass,0,0,0,{parent:tripod,cast:false})
          .name='Luva de latão da perna';
      }
      K.sphere(.069,castIron,0,1.835,0,{parent:tripod,cast:false},10,7).name='Junção de ferro do tripé';
      for(let i=0;i<7;i++){
        K.torus(.027,.0065,marketMetal,0,1.770-i*.070,0,{parent:tripod,ry:i%2?Math.PI/2:0,cast:false},5,12)
          .scale.set(.66,1.63,1);
      }
      K.add(solidCord([[0,1.347,0],[.019,1.312,0],[.012,1.273,0],[-.024,1.265,0],[-.044,1.294,0]],.012,16,7),
        marketBrass,0,0,0,{parent:tripod,cast:false}).name='Gancho suspenso no último elo';

      const ladle=deckPart('Concha de servir em cobre',-.189,.958,-.104,pot);
      furnitureLathe('Copa vazada da concha',ladle,[[0,0],[.028,.006],[.042,.023],[.052,.046],[.049,.052],
        [.044,.049],[.037,.028],[.025,.014],[0,.009]],marketBrass,0,0,0,24);
      const stir=[[-.028,.037,-.016],[-.098,.132,-.064],[-.180,.226,-.107],[-.274,.315,-.152]];
      K.add(solidCord(stir,.010,18,7),marketBrass,0,0,0,{parent:ladle,cast:false}).name='Haste curva da concha';
      routeStick(ladle,[-.191,.237,-.111],[-.321,.354,-.175],.017,.015,marketOak).name='Empunhadura de madeira';

      const hearth=deckPart('Base de pedra, brasas e fogo',0,0,0,pot),stones=[];
      for(let i=0;i<10;i++){
        const a=i/10*Math.PI*2;
        stones.push([MIRA_BEVELED_PANEL(T,.159,.065,.129,.024).rotateY(-a).translate(Math.cos(a)*.405,
          .041+(i%3)*.007,Math.sin(a)*.405),[0x757177,0x696972,0x83766d][i%3]]);
      }
      deckJuntar(hearth,'Dez pedras ao redor das brasas',stones,K.vcol({roughness:.96,emissive:0x474553,emissiveIntensity:.28}));
      K.cyl(.37,.39,.025,darkFurniture,0,.022,0,{parent:hearth,cast:false},20);
      const coals=[];
      for(let i=0;i<17;i++){
        const a=i*2.4,r=.337*Math.sqrt(i/17);
        coals.push([Math.cos(a)*r,.046+(i%3)*.012,Math.sin(a)*r,a,[.74+(i%3)*.11,.63,.79]]);
      }
      K.inst(new T.DodecahedronGeometry(.041,0),K.glow(0xb13b21,1.20),coals,
        {parent:hearth,cast:false}).name='Brasas entre os feixes';
      for(let i=0;i<6;i++){
        const a=i*.93,dx=Math.cos(a),dz=Math.sin(a);
        routeStick(hearth,[-dx*.255,.079+i%2*.045,-dz*.255],[dx*.248,.127+i%2*.042,dz*.248],
          .039,.048,darkFurniture).name='Lenha sobre o leito de brasas';
      }
      for(let i=0;i<5;i++){
        const a=i*2.35,r=.126*Math.sqrt(i/5);
        K.flame(Math.cos(a)*r,.090,Math.sin(a)*r,.090+(i%3)*.022,0xff9b3d,hearth).name='Chama sob a vasilha';
      }
      const fireLight=K.plight(ccx,.36,ccz,0xff9347,.81,2.15);
      K.pool(ccx,ccz,1.6,0xff7a20,.57);
      K.colR(ccx,ccz,.6);

      const surfaceRadius=.315;
      const liquidGeometry=new T.PlaneGeometry(2*surfaceRadius,2*surfaceRadius,20,20).rotateX(-Math.PI*.5);
      const surface=liquidGeometry.attributes.position;
      for(let i=0;i<surface.count;i++){
        const x=surface.getX(i),z=surface.getZ(i);
        surface.setXYZ(i,x*Math.sqrt(1-(z/surfaceRadius)**2*.5),0,z*Math.sqrt(1-(x/surfaceRadius)**2*.5));
      }
      surface.setUsage(T.DynamicDrawUsage);
      const wineMat=K.mat(0x752a36,{roughness:.17,metalness:.19,emissive:0x661927,emissiveIntensity:.76});
      const potionMat=K.glow(0x9c43ff,1.42);
      const liquid=K.add(liquidGeometry,wineMat,0,.986,0,{parent:pot,cast:false,dynamic:true});
      liquid.name='Superfície ondulada do glühwein';
      const vapor=steam(ccx,1.035,ccz,{n:9,rise:1.13,spread:.30,s0:.23,s1:.68,op:.44,speed:.32,color:0xffebd4});
      vapor.ps.forEach(({s},i)=>{s.name='Vapor do glühwein '+(i+1);});
      const bubbleGeometry=new T.SphereGeometry(1,8,5);
      const bubbleMat=K.glow(0xc17aff,1.22);
      const flecks=Array.from({length:11},(_,i)=>{
        const a=i*2.38,r=.222*Math.sqrt((i+.6)/11);
        const bubble=K.add(bubbleGeometry,bubbleMat,Math.cos(a)*r,0,Math.sin(a)*r,{parent:pot,cast:false,dynamic:true});
        bubble.name='Bolha luminosa da poção '+(i+1);
        return bubble;
      });
      const potionLight=K.plight(ccx,1.14,ccz,0x933aff,0,2.1);
      animateSceneClue('gluhwein',1.2,value=>{
        liquid.material=value>0?potionMat:wineMat;
        const hue=new T.Color(0x852949).lerp(new T.Color(0x872ff7),value);
        potionMat.color.copy(hue).multiplyScalar(1+.34*value);
        vapor.setColor(new T.Color(0xffebd4).lerp(new T.Color(0xa057ff),value));
        potionLight.intensity=1.33*value;
        for(const o of flecks)o.visible=value>.035;
      },(level,t)=>{
        const amplitude=.003+.005*level;
        for(let i=0;i<surface.count;i++){
          const x=surface.getX(i),z=surface.getZ(i),radius=Math.hypot(x,z);
          const boundary=1-T.MathUtils.smoothstep(radius,.269,.31);
          surface.setY(i,amplitude*boundary*Math.sin(28*radius-5.7*t)*Math.cos(x*8+z*5+t));
        }
        surface.needsUpdate=true;liquidGeometry.computeVertexNormals();
        for(const [i,o] of flecks.entries()){
          const phase=(t*(.78+(i%3)*.12)+i*.319)%1;
          o.position.y=.985+phase*.106*level;
          o.scale.setScalar((.008+i%4*.0025)*Math.sin(Math.PI*phase)*level);
        }
        fireLight.intensity=.79+Math.sin(t*11.1)*.13+Math.sin(t*16.4)*.055;
      });

      const barrel=deckPart('Barril auxiliar com canecas servidas',-13.7,0,-.6),staves=[],rivets=[];
      const barrelProfile=[[.275,.040],[.288,.136],[.315,.324],[.329,.451],[.319,.608],[.299,.766],[.275,.900]];
      furnitureLathe('Fundo e junta escura do barril',barrel,[[0,.020],[.276,.020],...barrelProfile.map(([r,y])=>[r-.010,y])],
        darkFurniture,0,0,0,26);
      for(let i=0;i<18;i++){
        const angle=i*2*Math.PI/18,width=Math.PI/9-.017;
        staves.push([new T.LatheGeometry(barrelProfile.map(p=>new T.Vector2(...p)),4,angle-width*.5,width),marketBoards[i%5]]);
      }
      deckJuntar(barrel,'Dezoito aduelas convexas do barril',staves,marketWood,boardUV);
      for(const [y,r] of [[.125,.289],[.236,.307],[.672,.313],[.814,.295]]){
        furnitureLathe('Cinta de aço da mesa de barril',barrel,[[r-.007,y-.025],[r+.010,y-.022],
          [r+.011,y+.018],[r-.004,y+.023]],marketMetal,0,0,0,32);
        for(let i=0;i<9;i++){
          const a=i*2*Math.PI/9+y*2;
          rivets.push([new T.SphereGeometry(.007,6,4).translate((r+.011)*Math.cos(a),y,(r+.011)*Math.sin(a)),0x8e807d]);
        }
      }
      deckJuntar(barrel,'Rebites nas cintas de aço',rivets,screwSurface);
      furnitureLathe('Tampo de barril boleado',barrel,[[0,.876],[.279,.876],[.307,.893],[.310,.915],
        [.297,.933],[0,.933]],marketOak,0,0,0,32);
      for(let i=-2;i<=2;i++){
        const z=i*.103,half=Math.sqrt(.287**2-(Math.abs(z)+.048)**2);
        deckBox(barrel,half*2,.014,.099,0,.932,z,marketOak,.006);
      }
      for(let i=0;i<3;i++){
        const a=i*2*Math.PI/3;
        mug(barrel,'Caneca no barril '+(i+1),Math.cos(a)*.139,.940,Math.sin(a)*.139,a,i%2,true);
      }
      K.colR(-13.7,-.6,.35);K.ringSlots(-13.7,-.6,2,.8,'talk',0,-1.2);
      K.slot(-11.4,-3.4,ccx,ccz,'bar');
    }

    const leisureRng=K.rng(79214);
    const cedar=K.texMat(woodGrain,{color:0xbe8962,roughness:.84,relief:.22,emissive:0x704730,emissiveIntensity:.24});
    const stainless=K.metal(0xbbc4cc,.45);
    const solidArc=(inner,outer,from,to,bottom,top,segments,bevel=0)=>{
      const shape=new T.Shape();
      shape.moveTo(inner*Math.cos(from),-inner*Math.sin(from));
      for(let i=1;i<=segments;i++){
        const a=T.MathUtils.lerp(from,to,i/segments);
        shape.lineTo(inner*Math.cos(a),-inner*Math.sin(a));
      }
      for(let i=segments;i>=0;i--){
        const a=T.MathUtils.lerp(from,to,i/segments);
        shape.lineTo(outer*Math.cos(a),-outer*Math.sin(a));
      }
      shape.closePath();
      return new T.ExtrudeGeometry(shape,{depth:top-bottom,bevelEnabled:bevel>0,
        bevelSize:bevel,bevelThickness:bevel,bevelSegments:1}).rotateX(-Math.PI*.5).translate(0,bottom,0);
    };
    // ------------------------------------------------------------ fogueira com anel de alvenaria, lenha e quatro bancos
    {
      const cx=.5,cz=-1.6,fire=deckPart('Fogueira de pedra dos Alpes',cx,0,cz);
      const stoneTint=K.texMat(stoneTex,{vertexColors:true,roughness:.94,relief:.26,emissive:0x44404a,emissiveIntensity:.17});
      const ring=[];
      for(let i=0;i<18;i++){
        const a=i*Math.PI/9;
        ring.push([solidArc(.731+(i%3)*.023,1.087-(i%4)*.016,a+.012,a+Math.PI/9-.012,
          .045,.222+(i%4)*.015,2,.028),[0xa79488,0xb5aba6,0x948989,0xa39ca5][i%4]]);
      }
      deckJuntar(fire,'Dovelas de pedra com juntas',ring,stoneTint,[1.7,1.2,2.2,.46]);
      furnitureLathe('Base mineral que protege o deck',fire,[[0,.005],[1.219,.005],[1.270,.030],
        [1.242,.050],[0,.050]],K.mat(0x48454c,{roughness:.92}),0,0,0,36);
      furnitureLathe('Leito rebaixado de carvão e cinza',fire,[[0,.064],[.444,.066],[.721,.109],
        [.776,.143],[.793,.140],[.781,.067],[0,.060]],K.mat(0x2a2327,{roughness:.95}),0,0,0,34);
      const burnt=K.vcol({roughness:.97,emissive:0x413130,emissiveIntensity:.25});
      const split=(length,scale,roasted)=>{
        const axis=new T.CylinderGeometry(.074*scale,.094*scale,length,7,4,true).rotateZ(Math.PI*.5);
        const p=axis.attributes.position;
        for(let i=0;i<p.count;i++){
          const x=p.getX(i),y=p.getY(i),z=p.getZ(i);
          const groove=1+.13*Math.sin(Math.atan2(z,y)*7+x*17);
          p.setXYZ(i,x+.012*Math.sin(87*z+51*y),y*groove,z*groove);
        }
        axis.computeVertexNormals();
        const tones=[[0x94684e,0xc2a888,0x604635],[0x4f3b34,0x986143,0x39292b]][+roasted];
        const parts=[[axis,tones[0]]];
        for(const side of [-1,1]){
          parts.push([new T.CylinderGeometry(.070*scale,.070*scale,.004,9)
            .rotateZ(Math.PI*.5).translate(side*(length/2-.002),0,0),tones[1]]);
          for(const r of [.022,.045,.059]){
            const end=new T.TorusGeometry(r*scale,.0017,4,12,Math.PI*1.85)
              .scale(1,.84,1).rotateY(side*Math.PI*.5).translate(side*(length*.5+.001),-.007*scale,.003);
            parts.push([end,tones[2]]);
          }
        }
        return K.juntar(parts);
      };
      const fuel=deckPart('Lenha rachada com anéis de crescimento',0,0,0,fire);
      for(let i=0;i<7;i++){
        const a=i*2.36;
        K.add(split(.82+(i%3)*.082,1+(i%3)*.11,true),burnt,.175*Math.cos(a),.157+.027*(i%4),.175*Math.sin(a),
          {parent:fuel,ry:a,rz:.095*Math.sin(i*3),cast:false});
      }
      const charcoal=[],emberList=[];
      for(let i=0;i<18;i++){
        emberList.push([(R()-.5)*1.18,.082,(R()-.5)*1.18,R()*6,.031+R()*.046]);
      }
      for(let i=0;i<42;i++){
        const a=i*2.4,r=.68*Math.sqrt((i+.5)/42),s=.025+.043*leisureRng();
        charcoal.push([Math.cos(a)*r,.075+leisureRng()*.039,Math.sin(a)*r,a,[s,s*.64,s*1.22]]);
      }
      K.inst(new T.IcosahedronGeometry(1,0),K.mat(0x37272a,{roughness:.98}),charcoal,{parent:fire,cast:false})
        .name='Fragmentos de carvão entre as toras';
      const emberMat=K.glow(0xff4112,1.65);
      K.inst(new T.IcosahedronGeometry(1,0),emberMat,emberList,{parent:fire,cast:false}).name='Brasas irregulares no leito';
      const flameGeometry=new T.LatheGeometry([[0,0],[.23,0],[.49,.15],[.43,.37],[.29,.59],
        [.18,.77],[.086,.925],[0,1.04]].map(p=>new T.Vector2(...p)),16);
      const flameVertex=flameGeometry.attributes.position,flameColors=new Float32Array(flameVertex.count*3);
      const hotColor=new T.Color(),rootTone=new T.Color(0xffffff),tipTone=new T.Color(0x929292);
      for(let i=0;i<flameVertex.count;i++){
        const y=flameVertex.getY(i),x=flameVertex.getX(i),z=flameVertex.getZ(i),a=Math.atan2(z,x);
        const edge=1+.16*Math.sin(a*3+y*11);
        flameVertex.setXYZ(i,x*edge+.39*y*y,y,z*edge-.19*Math.sin(y*2.6));
        hotColor.copy(rootTone).lerp(tipTone,y*.94).toArray(flameColors,i*3);
      }
      flameGeometry.setAttribute('color',new T.BufferAttribute(flameColors,3));flameGeometry.computeVertexNormals();
      const flameMat=new T.MeshBasicMaterial({color:0xffffff,vertexColors:true,toneMapped:false});
      const flames=deckPart('Línguas de chama tridimensionais',0,0,0,fire);
      const base=[1.03,.82,.72,.74,.60,.66,.56];
      const lobes=base.map((height,i)=>{
        const a=i*2.399,rad=i?.11+.22*(i%3)*.53:0;
        return K.add(flameGeometry,flameMat,Math.cos(a)*rad,.212+i*.009,Math.sin(a)*rad,{parent:flames,ry:a,cast:false});
      });
      const core=K.add(flameGeometry,new T.MeshBasicMaterial({vertexColors:true,toneMapped:false}),
        -.06,.214,.023,{parent:flames,ry:-.43,cast:false});
      core.name='Miolo luminoso da chama';
      const sparks=steam(cx,.64,cz,{n:12,rise:2.4,spread:.72,s0:.095,s1:.016,op:.88,speed:.47,color:0xffab58,add:true,drift:.34});
      for(const {s} of sparks.ps)s.name='Faísca incandescente da fogueira';
      const smoke=steam(cx,1.03,cz,{n:8,rise:3.2,spread:.63,s0:.41,s1:1.58,op:.12,speed:.22,color:0x748494,drift:.52});
      for(const {s} of smoke.ps)s.name='Fumaça levada pelo vento';
      const light=K.plight(0,1.29,0,0xff8a30,2.5,10,{parent:fire});
      light.name='Luz da fogueira';
      const pool=K.pool(0,0,4.02,0xff8a30,.52,.027,fire);
      pool.name='Luz da fogueira sobre o deck';
      const warm=new T.Color(0xff7930),cool=new T.Color(0x22cfe8);
      const warmCore=new T.Color(0xff7d32),coolCore=new T.Color(0x7dffff);
      animateSceneClue('fogueira',1.06,level=>{
        light.color.copy(warm).lerp(cool,level);
        pool.material.color.copy(light.color).multiplyScalar(.52);
        flameMat.color.copy(warm).lerp(cool,level).multiplyScalar(1.52);
        core.material.color.copy(warmCore).lerp(coolCore,level).multiplyScalar(1.96);
        emberMat.color.copy(warm).lerp(cool,level).multiplyScalar(1.65);
        for(const {s} of sparks.ps)s.material.color.copy(light.color);
      },(level,t)=>{
        const surge=.24*Math.sin(level*Math.PI);
        light.intensity=2.37+surge+Math.sin(t*12.1)*.25+Math.sin(t*7.3)*.21;
        for(const [i,lobe] of lobes.entries()){
          const s=1+surge+.12*Math.sin(t*8.4+i*.93)+.065*Math.sin(t*17.3+i);
          lobe.scale.set(.47+.043*(i%3),base[i]*s,.46+.028*(i%4));
          lobe.rotation.z=.17*Math.sin(t*5.9+i);
        }
        core.scale.set(.29,.62+surge+.09*Math.sin(t*13),.29);
      });

      const benches=deckPart('Quatro bancos curvos com peles',0,0,0,fire);
      const slats=[],feet=[],fasteners=[];
      for(let b=0;b<4;b++){
        const ac=Math.PI/4+b*Math.PI/2,r=2.35;
        for(let i=0;i<4;i++){
          const edge=2.108+i*.122;
          slats.push([solidArc(edge,edge+.108,ac-.484,ac+.484,.397,.480,12,.007),
            [0xae8261,0xb48a66,0xb18a67,0xa57e61][i]]);
        }
        for(let i=0;i<3;i++){
          const a=ac-.32+i*.32,x=Math.cos(a)*r,z=Math.sin(a)*r;
          feet.push([MIRA_BEVELED_PANEL(T,.43,.395,.114,.019).rotateY(-a).translate(x,.200,z),0x704e39]);
          feet.push([MIRA_BEVELED_PANEL(T,.46,.052,.158,.009).rotateY(-a).translate(x,.030,z),0x463c3d]);
          for(const radius of [2.157,2.276,2.40,2.523]){
            fasteners.push([new T.CylinderGeometry(.012,.012,.007,6).translate(Math.cos(a)*radius,.487,Math.sin(a)*radius),0x797477]);
          }
          K.colR(cx+x,cz+z,.28);
        }
        for(const d of [-.2,.2]){
          const a=ac+d,x=cx+Math.cos(a)*r,z=cz+Math.sin(a)*r;
          sheep(x-cx,.497,z-cz,-a,1,benches).name='Pele de carneiro sobre o banco';
          if(!(b===3&&d<0))K.slot(x,z,cx,cz,'sit');
        }
      }
      deckJuntar(benches,'Quatro réguas arqueadas por banco',slats,plankSurface,[.73,.71,.55,.079]);
      deckJuntar(benches,'Pés de madeira com sapatas',feet,plankSurface,[.52,.54,.84,.059]);
      deckJuntar(benches,'Fixadores embutidos no assento',fasteners,screwSurface);
      K.ringSlots(cx,cz,6,3.3,'talk',0,.25);

      const basket=deckPart('Cesto trançado com lenha',3.40,0,-1.5,fire),weave=[];
      const wicker=K.vcol({roughness:.93,emissive:0x694732,emissiveIntensity:.23});
      furnitureLathe('Fundo do cesto de lenha',basket,[[0,.013],[.219,.013],[.238,.036],[0,.047]],darkFurniture,0,0,0,24);
      for(let k=0;k<11;k++){
        const y=.051+k*.025,r=.225+k*.0063;
        const points=Array.from({length:52},(_,i)=>{
          const a=i*Math.PI*2/52,rr=r+.010*Math.cos(a*13+k*Math.PI);
          return [rr*Math.cos(a),y+.007*Math.sin(a*13),rr*Math.sin(a)];
        });
        weave.push([solidCord(points,.011,78,5,true),[0xaf7850,0xbd8b59,0xa57347][k%3]]);
      }
      for(let i=0;i<13;i++){
        const a=i*Math.PI*2/13;
        const points=[[.224,.034],[.256,.149],[.290,.312]].map(([r,y])=>[r*Math.cos(a),y,r*Math.sin(a)]);
        weave.push([solidCord(points,.013,7,5),0xad774d]);
      }
      weave.push([new T.TorusGeometry(.290,.020,6,38).rotateX(Math.PI*.5).translate(0,.315,0),0xc19568]);
      for(const s of [-1,1]){
        weave.push([solidCord([[.082,.293,s*.273],[.119,.380,s*.291],[0,.427,s*.30],[-.119,.380,s*.291],[-.082,.293,s*.273]],.013),0xbc8e62]);
      }
      deckJuntar(basket,'Trama aberta, borda e duas alças',weave,wicker);
      for(let k=0;k<6;k++){
        K.add(split(.37+.045*(k%3),.73,false),burnt,.044*Math.sin(k*2),.113+k*.061,.054*Math.cos(k*3),
          {parent:basket,ry:k*1.76,rz:.229*Math.sin(k*2),cast:false});
      }
      K.colR(cx+3.4,cz-1.5,.3);

      const skewers=deckPart('Suporte de ferro e espetos de marshmallow',-1.418,0,.081,fire);
      skewers.rotation.y=-Math.PI*.5;
      const toasted=[0xf2d3a9,0xf1e6d2,0xe1ba88];
      for(const x of [-.273,.273]){
        deckBox(skewers,.133,.035,.17,x,.018,.157,metalFurniture,.009);
        routeStick(skewers,[x,.029,.157],[x,.355,.157],.014,.011,metalFurniture);
        K.torus(.027,.006,metalFurniture,x,.349,.157,{parent:skewers,cast:false},5,11);
      }
      routeStick(skewers,[-.28,.327,.157],[.28,.327,.157],.009,.009,metalFurniture).name='Travessa que sustenta os espetos';
      for(let i=0;i<3;i++){
        const x=(i-1)*.183;
        routeStick(skewers,[x*1.18,.416,.668],[x*.56,.269,-.470],.010,.004,oakFurniture);
        const sweet=K.add(K.rbox(.061,.056,.081,.017),K.mat(toasted[i],{roughness:.91}),x*.59,.278,-.397,
          {parent:skewers,rx:-.129,cast:false});
        sweet.name='Marshmallow com crosta tostada';
      }
    }

    // ------------------------------------------------------------ jacuzzi de aduelas, jatos e painel do aquecedor
    {
      const cx=7.8,cz=-5.6,tub=deckPart('Jacuzzi de cedro dos Alpes',cx,0,cz);
      const waterTex=K.canvasTex(256,256,(g,w,h)=>{
        g.fillStyle='#b6ceda';g.fillRect(0,0,w,h);
        for(let i=0;i<140;i++){
          const opacity=.08+R()*.23,stroke=.3+R()*1.9;
          const x=R()*w,y=R()*h,r=5+R()*26,end=Math.PI*(.65+R());
          g.strokeStyle='rgba(230,247,255,'+opacity+')';g.lineWidth=stroke;
          const wrapX=x<r?[0,w]:x>w-r?[0,-w]:[0];
          const wrapY=y<r?[0,h]:y>h-r?[0,-h]:[0];
          for(const dx of wrapX)for(const dy of wrapY){
            g.beginPath();g.ellipse(x+dx,y+dy,r,r*.57,.37,0,end);g.stroke();
          }
        }
      },[1.8,1.8]);
      const makeWater=(color,light,power,opacity)=>K.texMat(waterTex,{
        color,relief:.36,emissive:light,emissiveIntensity:power,transparent:true,opacity,depthWrite:false,roughness:.15,metalness:.09,
      });
      const hotWater=makeWater(0x55b2c2,0x37aab4,.33,.66),coldWater=makeWater(0x3a5b8b,0x27437a,.24,.71);
      const warmBlue=new T.Color(0x60dceb),coldBlue=new T.Color(0x5365a1);
      const cedarSides=K.texMat(woodGrain,{vertexColors:true,roughness:.87,relief:.24,emissive:0x855030,emissiveIntensity:.17});
      const staves=[];
      for(let i=0;i<32;i++){
        const a=i*Math.PI/16,v=R();
        const color=new T.Color().setHSL(.072+v*.026,.35+v*.16,.35+v*.081).getHex();
        staves.push([solidArc(1.603,1.762,a+.004,a+Math.PI/16-.004,.028,.756,3,.008),color]);
      }
      deckJuntar(tub,'Trinta e duas aduelas verticais chanfradas',staves,cedarSides,[.63,.62,1.45,.15]);
      furnitureLathe('Anel de base junto ao deck',tub,[[1.681,.007],[1.758,.007],[1.774,.027],
        [1.760,.067],[1.690,.066]],darkFurniture,0,0,0,48);
      const rim=furnitureLathe('Bordo arredondado de cedro',tub,[[1.587,.718],[1.592,.781],
        [1.615,.804],[1.714,.824],[1.747,.815],[1.774,.783],[1.767,.748],[1.739,.724],[1.587,.718]],cedar,0,0,0,52);
      const hoops=deckPart('Cintas de inox e tensionadores',0,0,0,tub);
      for(const y of [.169,.575]){
        furnitureLathe('Cinta plana sobre as aduelas',hoops,[[1.761,y-.025],[1.775,y-.021],[1.780,y-.015],
          [1.780,y+.015],[1.774,y+.024],[1.761,y+.025]],stainless,0,0,0,48);
        const clamp=deckPart('Fivela da cinta',1.656,y,.669,hoops);clamp.rotation.y=-1.176;
        for(const x of [-.082,.082]){
          deckBox(clamp,.052,.078,.030,x,0,.012,metalFurniture,.006);
          K.cyl(.014,.014,.032,stainless,x,0,.032,{parent:clamp,rx:Math.PI*.5,cast:false},7);
        }
        routeStick(clamp,[-.104,0,.044],[.104,0,.044],.008,.008,stainless);
      }
      const basin=deckPart('Cuba aberta com piso e cinco assentos',0,0,0,tub);
      furnitureLathe('Revestimento interno e piso da cuba',basin,[[0,.100],[1.276,.100],[1.439,.144],
        [1.569,.226],[1.582,.274],[1.594,.722],[1.606,.739]],K.mat(0x527b81,{
        roughness:.52,emissive:0x416c76,emissiveIntensity:.25,side:T.DoubleSide,
      }),0,0,0,48);
      furnitureLathe('Ralo com anéis',basin,[[0,.107],[.054,.107],[.058,.116],[.061,.118],[.064,.110]],stainless,0,0,0,20);
      const perforations=Array.from({length:9},(_,i)=>{
        const a=i*Math.PI*2/9;return [.037*Math.cos(a),.119,.037*Math.sin(a),0,1];
      });
      K.inst(new T.CircleGeometry(.0046,6).rotateX(-Math.PI*.5),K.iron,perforations,{parent:basin,cast:false})
        .name='Furos no ralo';
      const seats=[],legs=[];
      const jets=deckPart('Cinco saídas de jato com bocais',0,0,0,tub);
      const jetOrigins=[];
      for(let i=0;i<5;i++){
        const angle=-.4+i*1.25,x=Math.cos(angle),z=Math.sin(angle);
        for(let k=0;k<3;k++){
          const r=.862+k*.176;
          seats.push([solidArc(r,r+.164,angle-.309,angle+.309,.263,.326,5,.006),
            [0xb68d66,0xb1815f,0xb98a65][k]]);
        }
        for(const turn of [-.18,.18]){
          const a=angle+turn;
          legs.push([MIRA_BEVELED_PANEL(T,.044,.170,.410,.008).rotateY(-a+Math.PI*.5)
            .translate(Math.cos(a)*1.168,.185,Math.sin(a)*1.168),0x8b6042]);
        }
        K.slot(cx+x*.95,cz+z*.95,cx,cz,'tub');
        const jet=deckPart('Bocal de hidroterapia '+(i+1),x*1.565,.454,z*1.565,jets);
        jet.rotation.y=Math.atan2(-x,-z);
        K.cyl(.063,.060,.032,stainless,0,0,0,{parent:jet,rx:Math.PI*.5,cast:false},14);
        K.torus(.046,.008,K.iron,0,0,.020,{parent:jet,cast:false},5,13);
        K.cyl(.029,.033,.016,K.iron,0,0,.017,{parent:jet,rx:Math.PI*.5,cast:false},10);
        jetOrigins.push([x*1.46,z*1.46,angle]);
      }
      deckJuntar(basin,'Cinco assentos de cedro com três ripas',seats,cedarSides,[.7,.55,1.2,.17]);
      deckJuntar(basin,'Mãos francesas sob os assentos',legs,cedarSides,[.5,.7,1.2,.13]);
      const waveGeo=new T.BufferGeometry(),waveVertices=[0,0,0],waveUV=[.5,.5],waveIndices=[];
      const rings=13,sides=48,radius=1.597;
      for(let row=1;row<=rings;row++)for(let i=0;i<sides;i++){
        const a=i*Math.PI*2/sides,pr=(row/rings)*radius;
        const x=Math.cos(a)*pr,z=Math.sin(a)*pr;
        waveVertices.push(x,0,z);waveUV.push(.5+x/(radius*2),.5-z/(radius*2));
        const curr=1+(row-1)*sides+i,next=1+(row-1)*sides+(i+1)%sides;
        if(row===1)waveIndices.push(0,next,curr);
        else waveIndices.push(curr-sides,next,curr,curr-sides,next-sides,next);
      }
      waveGeo.setAttribute('position',new T.Float32BufferAttribute(waveVertices,3).setUsage(T.DynamicDrawUsage));
      waveGeo.setAttribute('uv',new T.Float32BufferAttribute(waveUV,2));
      waveGeo.setIndex(waveIndices);waveGeo.computeVertexNormals();
      const water=K.add(waveGeo,hotWater,0,.673,0,{parent:tub,cast:false});
      water.name='Superfície ondulada com menisco da jacuzzi';water.renderOrder=2;
      const waveVertex=waveGeo.attributes.position;
      const bubbles=K.inst(new T.SphereGeometry(1,7,5),K.mat(0xaee5ed,{transparent:true,opacity:.48,depthWrite:false,
        roughness:.15,emissive:0xa3dae1,emissiveIntensity:.28}),Array.from({length:25},()=>[0,.454,0,0,0]),{parent:tub,cast:false});
      bubbles.name='Vinte e cinco bolhas que sobem dos jatos';
      bubbles.instanceMatrix.setUsage(T.DynamicDrawUsage);bubbles.frustumCulled=false;bubbles.renderOrder=3;
      const bubblePose=new T.Object3D();
      const jLight=K.plight(0,1.40,0,0x60dceb,1.48,6,{parent:tub});
      jLight.name='Luz interna da jacuzzi';
      const bathGlow=K.pool(0,0,2.9,0x40c8ff,.33,.026,tub);
      const jSteam=steam(cx,.705,cz,{n:16,rise:2.12,spread:2.04,s0:.46,s1:1.54,op:.29,speed:.235,color:0xeef6ff,drift:.38});
      for(const {s} of jSteam.ps)s.name='Vapor que sobe da jacuzzi';
      K.col(cx-1.8,cz-1.8,cx+1.8,cz+2.2);

      const step=deckPart('Dois degraus drenantes de cedro',0,0,1.906,tub);
      for(const x of [-.430,.430]){
        deckBox(step,.088,.217,.488,x,.112,.139,darkFurniture,.011);
        deckBox(step,.088,.433,.422,x,.218,-.105,darkFurniture,.011);
        deckBox(step,.129,.019,.525,x,.013,.084,metalFurniture,.009);
      }
      for(const [y,z] of [[.238,.193],[.459,-.108]]){
        for(let i=0;i<3;i++)deckBox(step,1.03,.053,.143,0,y,z+(i-1)*.152,cedar,.010);
        for(const x of [-.414,.414]){
          deckBox(step,.022,.010,.390,x,y+.029,z,metalFurniture,.004);
        }
      }
      const service=deckPart('Bandeja com balde, garrafa e duas flûtes',.35,.799,1.51,tub);
      deckBox(service,1.232,.058,.359,0,.044,0,cedar,.025);
      for(const x of [-.570,.570]){
        deckBox(service,.055,.029,.299,x,.077,0,metalFurniture,.009);
        deckBox(service,.058,.178,.055,x,-.052,.084,cedar,.011);
      }
      const bucket=deckPart('Balde de champanhe aberto',.342,.073,.015,service);
      furnitureLathe('Parede fina e fundo do balde',bucket,[[0,.006],[.096,.006],[.173,.246],[.175,.270],
        [.166,.276],[.155,.258],[.088,.025],[0,.025]],stainless,0,0,0,24);
      for(const x of [-.161,.161])K.torus(.034,.006,stainless,x,.203,0,{parent:bucket,ry:Math.PI*.5,cast:false},6,14);
      const icePieces=Array.from({length:12},(_,i)=>{
        const a=i*2.4,r=.116*Math.sqrt((i+.5)/12);
        return [Math.cos(a)*r,.179+i%3*.025,Math.sin(a)*r,a,[1,.76,1.02],i*.41,.2*i];
      });
      const icePlastic=K.mat(0xc0e8f1,{transparent:true,opacity:.57,depthWrite:false,roughness:.24,metalness:.06});
      K.inst(new T.BoxGeometry(.062,.062,.065),icePlastic,icePieces,{parent:bucket,cast:false}).name='Gelo no fundo do balde';
      const bottle=deckPart('Garrafa com rótulo, ombro e cápsula',-.035,.085,-.023,bucket);
      bottle.rotation.set(.11,0,-.28);
      furnitureLathe('Corpo verde da garrafa',bottle,[[0,0],[.052,0],[.058,.023],[.055,.180],[.049,.246],
        [.023,.276],[.016,.307],[.017,.401],[0,.411]],K.mat(0x263d30,{roughness:.36,emissive:0x1b3020,emissiveIntensity:.29}),0,0,0,20);
      furnitureLathe('Rótulo de papel da garrafa',bottle,[[.055,.106],[.056,.204],[.054,.221]],ivoryFurniture,0,0,0,20);
      K.sign('BRUT',.093,.053,0,.169,.061,{parent:bottle,color:'#322623',size:63});
      furnitureLathe('Cápsula de metal no gargalo',bottle,[[.018,.338],[.019,.405],[.017,.414],[0,.416]],K.brass,0,0,0,17);
      const glassMat=K.mat(0xe5f7ff,{transparent:true,opacity:.42,depthWrite:false,side:T.DoubleSide,roughness:.19,metalness:.09});
      for(const dx of [-.406,-.194]){
        const flute=deckPart('Flûte com líquido abaixo da borda',dx,.072,.024,service);
        furnitureLathe('Pé, haste e parede da flûte',flute,[[0,0],[.054,0],[.058,.008],[.008,.018],[.008,.100],
          [.025,.112],[.045,.191],[.045,.235],[.039,.235],[.040,.191],[.020,.121],[0,.121]],glassMat,0,0,0,17);
        furnitureLathe('Superfície do champanhe',flute,[[0,.118],[.024,.132],[.038,.190],[0,.190]],
          K.mat(0xe1b76c,{roughness:.16,emissive:0xaa752c,emissiveIntensity:.31}),0,0,0,16);
      }

      const dressing=deckPart('Cabideiro, roupões e toalhas',5.2,0,-7.6);
      furnitureLathe('Base torneada do cabideiro',dressing,[[0,.006],[.24,.006],[.259,.027],[.249,.073],
        [.108,.087],[.054,.081],[.047,.101],[.040,.354],[.036,1.788],[.064,1.813],[.060,1.86],[0,1.896]],cedar,0,0,0,24);
      const robeTexture=K.canvasTex(128,128,(g,w,h)=>{
        g.fillStyle='#cdbeb0';g.fillRect(0,0,w,h);
        for(let i=0;i<340;i++){
          const x=leisureRng()*w,y=leisureRng()*h;
          g.strokeStyle=i%2?'rgba(248,238,226,.21)':'rgba(114,95,88,.27)';g.lineWidth=.85;
          g.beginPath();g.arc(x,y,1.2+leisureRng()*1.7,0,Math.PI*1.51);g.stroke();
        }
      },[2,2]);
      const robeMaterials=[0xede4da,0xa9bdc2].map(c=>K.texMat(robeTexture,{color:c,relief:.28,roughness:.96,side:T.DoubleSide,
        emissive:0x6f6061,emissiveIntensity:.23}));
      const hem=(top,bottom,sector)=>{
        const p=[],uv=[],indices=[],n=26,m=13;
        for(let j=0;j<=m;j++)for(let i=0;i<=n;i++){
          const v=j/m,u=i/n;
          const a=T.MathUtils.lerp(sector,Math.PI*2-sector,u);
          const edge=Math.sin(a*6+v*3)*.011+Math.cos(a*3-v*4)*.013;
          const r=T.MathUtils.lerp(.176,.227,v)+edge-.045*Math.exp(-Math.pow((v-.44)*7,2));
          p.push(Math.sin(a)*r,top+(bottom-top)*v,Math.cos(a)*r*.57);uv.push(u,1-v);
          if(i<n&&j<m){const z=j*(n+1)+i;indices.push(z,z+1,z+n+1,z+1,z+n+2,z+n+1);}
        }
        const geo=new T.BufferGeometry();
        geo.setAttribute('position',new T.Float32BufferAttribute(p,3));geo.setAttribute('uv',new T.Float32BufferAttribute(uv,2));
        geo.setIndex(indices);geo.computeVertexNormals();return geo;
      };
      for(const [i,side] of [-1,1].entries()){
        const robe=deckPart('Roupão com mangas, gola e cinto',side*.212,0,.045,dressing);robe.rotation.y=side*.49;
        const mat=robeMaterials[i];
        routeStick(dressing,[0,1.741,0],[side*.223,1.746,.052],.013,.011,stainless);
        const hook=K.torus(.043,.007,stainless,0,1.717,0,{parent:robe,cast:false},5,12);
        hook.rotation.z=-.3;
        for(const s of [-1,1]){
          routeStick(robe,[0,1.678,0],[s*.178,1.625,0],.011,.009,cedar);
          K.add(new T.CylinderGeometry(.067,.044,.381,14,2,true),mat,s*.170,1.432,.016,
            {parent:robe,rz:s*.166,cast:false}).name='Manga tubular com punho aberto';
          K.add(solidCord([[s*.067,1.652,.059],[s*.044,1.533,.111],[s*.073,1.323,.093],[s*.089,.701,.108]],.014,18),
            mat,0,0,0,{parent:robe,cast:false}).name='Rebordo da gola e abertura frontal';
        }
        K.add(hem(1.632,.677,.28),mat,0,0,0,{parent:robe,cast:false}).name='Tecido com pregas e barra ondulada';
        K.add(solidCord([[0,1.156,.127],[.151,1.151,.054],[.156,1.151,-.058],[0,1.151,-.093],[-.148,1.150,-.055],
          [-.150,1.151,.054],[.015,1.154,.126]],.016,26),mat,0,0,0,{parent:robe,cast:false}).name='Cinto preso à cintura';
        K.add(solidCord([[.020,1.155,.127],[.092,1.077,.139],[.081,.988,.125]],.013,11),mat,0,0,0,{parent:robe,cast:false});
      }
      K.colR(5.2,-7.6,.3);
      const towels=deckPart('Toalhas dobradas sobre um banco baixo',5.8,0,-8.4);
      deckBox(towels,.73,.079,.536,0,.278,0,cedar,.019);
      for(const x of [-.251,.251]){
        deckBox(towels,.083,.238,.342,x,.139,0,darkFurniture,.014);
      }
      const towelMats=[robeMaterials[0],K.texMat(robeTexture,{color:0xa64153,relief:.21,roughness:.96}),
        robeMaterials[0],K.texMat(robeTexture,{color:0x4f778b,relief:.23,roughness:.96})];
      for(const [i,m] of towelMats.entries()){
        const stack=deckPart('Toalha dobrada com borda e costura',.031*Math.sin(i*2),.351+i*.070,0,towels);
        stack.rotation.y=.083*Math.sin(i*4);
        deckBox(stack,.474-i*.012,.067,.309-i*.012,0,0,0,m,.022);
        deckBox(stack,.445-i*.012,.012,.025,0,-.008,.156-i*.006,ivoryFurniture,.005);
        deckBox(stack,.448-i*.012,.019,.019,0,.012,.154-i*.006,m,.007);
      }

      const panel=deckPart('Painel do aquecedor HEIZUNG',10,0,-6.6);panel.rotation.y=-.13;
      deckBox(panel,.299,.049,.281,0,.027,0,metalFurniture,.015);
      for(const x of [-.105,.105])for(const z of [-.091,.091])K.cyl(.013,.013,.019,stainless,x,.059,z,{parent:panel,cast:false},6);
      deckBox(panel,.117,1.098,.098,0,.552,0,metalFurniture,.010);
      routeStick(panel,[.062,.104,.01],[.117,1.043,.031],.015,.015,K.iron).name='Conduíte do aquecedor';
      deckBox(panel,.496,.550,.193,0,1.173,.041,stainless,.035);
      deckBox(panel,.455,.482,.047,0,1.179,.149,metalFurniture,.022);
      K.sign('HEIZUNG',.371,.088,0,1.347,.177,{parent:panel,color:'#f0dec2',size:75});
      const display=deckBox(panel,.307,.106,.028,-.032,1.212,.171,K.iron,.011);
      display.name='Moldura do mostrador';
      const onRead=K.sign('38 °C',.241,.062,-.033,1.213,.186,{parent:panel,color:'#e6fff7',size:88,neon:true,k:1.05});
      const offRead=K.sign('AUS',.241,.062,-.033,1.213,.186,{parent:panel,color:'#ffb9a7',size:88,neon:true,k:1.05});
      onRead.name='Mostrador 38 °C';offRead.name='Mostrador AUS';
      const ledMat=K.glow(0x3df77e,2.7);
      K.torus(.046,.009,stainless,-.137,1.049,.186,{parent:panel,cast:false},7,15);
      const led=K.sphere(.041,ledMat,-.137,1.049,.182,{parent:panel,s:[1,1,.47],cast:false},13,7);
      led.name='Indicador do estado do aquecedor';
      const panelGlow=K.halo(-.137,1.049,.208,.195,0x3df77e,.85,panel);
      K.torus(.064,.012,K.iron,.119,1.051,.184,{parent:panel,cast:false},6,17);
      K.cyl(.049,.055,.037,stainless,.119,1.051,.185,{parent:panel,rx:Math.PI*.5,cast:false},14);
      const dial=deckPart('Marcador rotativo do seletor',.119,1.051,.215,panel);
      deckBox(dial,.011,.046,.007,0,.015,0,K.iron,.004);
      K.colR(10,-6.6,.2);
      const ledOn=new T.Color(0x37f781),ledOff=new T.Color(0xff402e);
      animateSceneClue('jacuzzi',1.8,level=>{
        const active=level<.47;
        water.material=active?hotWater:coldWater;onRead.visible=active;offRead.visible=!active;
        ledMat.color.copy(ledOn).lerp(ledOff,level).multiplyScalar(2.7);
        panelGlow.material.color.copy(ledMat.color).multiplyScalar(.25);
        jLight.color.copy(warmBlue).lerp(coldBlue,level);
        jLight.intensity=1.48-1.05*level;
        bathGlow.material.color.copy(jLight.color).multiplyScalar(.36-.24*level);
        jSteam.k=1-level;bubbles.visible=level<.98;
        dial.rotation.z=-1.17+level*2.31;
      },(level,t)=>{
        const amount=1-level;
        for(let i=0;i<waveVertex.count;i++){
          const x=waveVertex.getX(i),z=waveVertex.getZ(i),r=Math.sqrt(x*x+z*z);
          const envelope=1-(r/radius)**6;
          const swell=Math.sin(6.1*x+3.9*z-t*3.6)+.61*Math.cos(9.1*z-2.4*x+t*2.3);
          waveVertex.setY(i,(.0024+amount*.0107)*envelope*swell+.008*(1-envelope));
        }
        waveVertex.needsUpdate=true;waveGeo.computeVertexNormals();
        waterTex.offset.set(.058*Math.sin(t*.37),.036*t);
        if(!bubbles.visible)return;
        for(const [i,[x,z,a]] of jetOrigins.entries())for(let j=0;j<5;j++){
          const k=i*5+j,u=(t*(.47+.015*i)+j*.201+i*.091)%1;
          const r=.146*u, d=.046*Math.sin(7.1*u+i+j*.91);
          bubblePose.position.set(x-r*Math.cos(a)+d*Math.sin(a),.474+.244*u,z-r*Math.sin(a)-d*Math.cos(a));
          bubblePose.scale.setScalar((.008+u*.016)*amount*(1-.44*u));
          bubblePose.updateMatrix();bubbles.setMatrixAt(k,bubblePose.matrix);
        }
        bubbles.instanceMatrix.needsUpdate=true;
      });

      for(const z of [-7.6,-5.2]){
        const lounge=deckPart('Espreguiçadeira curvada de cedro',12.4,0,z);
        const loungerRails=[],loungerBoards=[];
        for(const side of [-1,1]){
          const rail=[[.875,.310],[-.492,.310],[-1.011,.623]];
          for(let j=1;j<rail.length;j++){
            const [ax,ay]=rail[j-1],[bx,by]=rail[j];
            loungerRails.push([deckBeam([ax,ay,side*.304],[bx,by,side*.304],.070,.076),0x896445]);
          }
          for(const x of [-.748,.712]){
            loungerRails.push([deckBeam([x,.025,side*.305],[x*.96,.324,side*.305],.046,.081),0x725240]);
            loungerRails.push([MIRA_BEVELED_PANEL(T,.138,.041,.087,.008).translate(x,.027,side*.305),0x55505a]);
          }
        }
        for(let j=0;j<12;j++){
          const x=.825-j*.158,y=.353+Math.max(0,-x-.44)*.582;
          loungerBoards.push([MIRA_BEVELED_PANEL(T,.140,.041,.713,.008).rotateZ(x<-.44?-.527:0)
            .translate(x,y,0),[0xbb9773,0xbb9473,0xb48c68][j%3]]);
        }
        deckJuntar(lounge,'Guarnições, pernas e pés',loungerRails,cedarSides,[.87,.36,1.2,.05]);
        deckJuntar(lounge,'Réguas com encosto inclinado',loungerBoards,cedarSides,[.64,.54,1.2,.11]);
        sheep(.10,.400,0,Math.PI*.5,1.4,lounge).name='Pele de carneiro sobre a espreguiçadeira';
        K.col(11.45,z-.4,13.35,z+.4);K.slot(12.4,z,14,z,'lie');
      }
    }

    // ------------------------------------------------------------ pista de patinação com gelo riscado e entrada aberta
    {
      const x0=-12.4,x1=-5,z0=2.2,z1=7.2,cx=(x0+x1)*.5,cz=(z0+z1)*.5;
      const rink=deckPart('Rinque de patinação de St. Moritz',cx,0,cz),w=x1-x0,d=z1-z0;
      const iceTex=K.canvasTex(768,512,(g,wi,he)=>{
        const gr=g.createRadialGradient(wi*.51,he*.46,12,wi*.51,he*.46,wi*.66);
        gr.addColorStop(0,'#b7d3eb');gr.addColorStop(.58,'#b8d3e4');gr.addColorStop(1,'#87aac7');
        g.fillStyle=gr;g.fillRect(0,0,wi,he);
        const dust=g.createLinearGradient(0,0,wi,he);
        dust.addColorStop(0,'rgba(255,255,255,.56)');dust.addColorStop(.08,'rgba(255,255,255,0)');
        dust.addColorStop(.91,'rgba(255,255,255,0)');dust.addColorStop(1,'rgba(241,248,255,.48)');
        g.fillStyle=dust;g.fillRect(0,0,wi,he);
        g.strokeStyle='rgba(157,45,61,.53)';g.lineWidth=5.8;
        g.beginPath();g.moveTo(wi*.5,0);g.lineTo(wi*.5,he);g.stroke();
        g.lineWidth=3.9;g.beginPath();g.ellipse(wi*.5,he*.5,wi*.126,he*.186,0,0,Math.PI*2);g.stroke();
        g.fillStyle='rgba(139,47,68,.47)';g.beginPath();g.arc(wi*.5,he*.5,7,0,Math.PI*2);g.fill();
        for(const x of [.284,.716]){
          g.strokeStyle='rgba(72,118,166,.49)';g.lineWidth=5.2;g.beginPath();
          g.moveTo(wi*x,0);g.lineTo(wi*x,he);g.stroke();
        }
        for(let i=0;i<260;i++){
          const alpha=.10+R()*.37,width=.45+R()*2.4;
          const x=R()*wi,y=R()*he,r=19+R()*168,a=R()*6.28,b=.15+R()*1.01,fade=.78+R()*.20;
          const stroke=g.createLinearGradient(x+r*Math.cos(a),y+r*Math.sin(a),x+r*Math.cos(a+b),y+r*Math.sin(a+b));
          stroke.addColorStop(0,'rgba(243,252,255,0)');stroke.addColorStop(.33,'rgba(243,252,255,'+alpha+')');
          stroke.addColorStop(.67,'rgba(228,244,255,'+alpha*fade+')');stroke.addColorStop(1,'rgba(243,252,255,0)');
          g.strokeStyle=stroke;g.lineWidth=width;g.beginPath();g.arc(x,y,r,a,a+b);g.stroke();
        }
        for(let i=0;i<72;i++){
          const x=wi*leisureRng(),y=he*leisureRng(),r=leisureRng()*68;
          const powder=g.createRadialGradient(x,y,0,x,y,r+.01);
          powder.addColorStop(0,'rgba(241,249,255,.26)');powder.addColorStop(1,'rgba(235,248,255,0)');
          g.fillStyle=powder;g.fillRect(x-r,y-r,r*2,r*2);
        }
      });
      const iceMat=K.texMat(iceTex,{relief:.115,color:0xabc4df,roughness:.31,metalness:.14,
        envMapIntensity:.94,emissive:0x6a9bc9,emissiveIntensity:.188});
      const ice=K.add(new T.PlaneGeometry(w-.047,d-.045,8,6).rotateX(-Math.PI*.5),iceMat,0,.035,0,{parent:rink,cast:false});
      ice.name='Gelo polido com riscos de lâmina e pintura sob a superfície';
      deckBox(rink,w-.030,.029,d-.030,0,.019,0,K.mat(0x758691,{roughness:.63}),.007).name='Espessura da camada de gelo';
      const milk=K.mat(0xdadce2,{roughness:.59,emissive:0x777b8b,emissiveIntensity:.24});
      const redRail=K.mat(0xa42b42,{roughness:.57,emissive:0x862434,emissiveIntensity:.33});
      const stripe=K.mat(0xab8155,{roughness:.71,emissive:0x81543b,emissiveIntensity:.26});
      const wall=(ax,az,bx,bz,label)=>{
        const L=Math.hypot(bx-ax,bz-az),mx=(ax+bx)*.5,mz=(az+bz)*.5;
        const rail=deckPart(label,mx-cx,0,mz-cz,rink);rail.rotation.y=-Math.atan2(bz-az,bx-ax);
        const count=Math.ceil(L/1.20),pieces=[],steel=[];
        for(let i=0;i<count;i++){
          const size=L/count,x=(i+.5)*size-L*.5;
          pieces.push([MIRA_BEVELED_PANEL(T,size-.018,.389,.083,.010).translate(x,.279,0),i%2?0xe1e3e7:0xd5d7df]);
          for(const y of [.145,.424])for(const z of [-.043,.043]){
            for(const end of [-1,1])steel.push([new T.CylinderGeometry(.009,.009,.010,6).rotateX(Math.PI*.5)
              .translate(x+end*(size*.5-.046),y,z),0x817783]);
          }
        }
        deckJuntar(rail,'Painéis brancos separados por juntas',pieces,K.vcol({roughness:.64,emissive:0x627083,emissiveIntensity:.22}));
        deckJuntar(rail,'Parafusos dos painéis',steel,screwSurface);
        deckBox(rail,L,.111,.109,0,.068,0,stripe,.007).name='Faixa inferior de proteção';
        deckBox(rail,L,.069,.152,0,.510,0,redRail,.021).name='Corrimão vermelho com canto boleado';
        const posts=[];
        for(let i=0;i<=count;i++){
          const x=(i/count-.5)*L;
          posts.push([MIRA_BEVELED_PANEL(T,.048,.462,.056,.006).translate(x,.238,-.058),0x91919a]);
          posts.push([MIRA_BEVELED_PANEL(T,.106,.019,.163,.005).translate(x,.015,-.041),0x68707c]);
        }
        deckJuntar(rail,'Montantes e sapatas da mureta',posts,screwSurface);
        K.col(Math.min(ax,bx)-.08,Math.min(az,bz)-.08,Math.max(ax,bx)+.08,Math.max(az,bz)+.08);
      };
      wall(x0,z0,x1,z0,'Mureta junto ao chalé');
      wall(x0,z1,x1,z1,'Mureta do mirante');
      wall(x0,z0,x0,z1,'Mureta junto aos bancos');
      wall(x1,z0,x1,4.0,'Mureta da entrada norte');
      wall(x1,5.4,x1,z1,'Mureta da entrada sul');
      const threshold=deckPart('Entrada livre com soleira de metal',x1-cx,0,4.7-cz,rink);
      deckBox(threshold,.212,.019,1.39,0,.012,0,stainless,.004);
      for(const z of [-.7,.70]){
        deckBox(threshold,.161,.52,.089,.009,.271,z,milk,.012).name='Batente da entrada';
        deckBox(threshold,.184,.032,.132,.009,.548,z,redRail,.009);
        K.torus(.025,.005,stainless,.089,.319,z,{parent:threshold,ry:Math.PI*.5,cast:false},5,12);
      }
      for(const [i,s] of ['EISBAHN','ST. MORITZ','SCHLITTSCHUH'].entries()){
        const plaque=deckPart('Placa esmaltada '+s,x0+1.5+i*2.28-cx,.270,z1-cz+.064,rink);
        deckBox(plaque,1.538,.281,.021,0,0,0,stainless,.012);
        K.sign(s,1.46,.218,0,0,.016,{parent:plaque,bg:'#e7e5db',color:['#a33047','#2b476a','#394b60'][i],size:56});
        for(const x of [-.690,.690])K.cyl(.011,.011,.006,metalFurniture,x,0,.024,{parent:plaque,rx:Math.PI*.5,cast:false},6);
      }

      const poles=deckPart('Postes e quatro varais do rinque',0,0,0,rink);
      const powder=[[x0-.2,z0-.2],[x1+.2,z0-.2],[x0-.2,z1+.2],[x1+.2,z1+.2]];
      const sockets=[],shadeGlass=K.mat(0xdfe8ef,{metalness:.06,roughness:.31,emissive:0x8fa7c0,emissiveIntensity:.41});
      const rings=K.vcol({roughness:.65,metalness:.24,emissive:0x454757,emissiveIntensity:.20});
      for(const [i,[x,z]] of powder.entries()){
        const post=deckPart('Poste com sapata e difusor '+(i+1),x-cx,0,z-cz,poles);
        furnitureLathe('Fuste metálico e flange',post,[[0,.0],[.119,.0],[.117,.034],[.079,.047],[.077,.636],
          [.059,1.04],[.048,2.837],[.069,2.865],[.069,2.911]],metalFurniture,0,0,0,16);
        furnitureLathe('Difusor facetado da lanterna do rinque',post,[[.062,2.871],[.101,2.902],[.103,3.094],
          [.072,3.133]],shadeGlass,0,0,0,10);
        furnitureLathe('Chapéu e respiro da lanterna',post,[[.103,3.071],[.125,3.095],[.099,3.149],[.076,3.177],
          [.035,3.186],[.029,3.221],[0,3.243]],metalFurniture,0,0,0,16);
        for(let k=0;k<4;k++){
          const a=k*Math.PI*.5;
          routeStick(post,[.084*Math.cos(a),2.883,.084*Math.sin(a)],[.099*Math.cos(a),3.106,.099*Math.sin(a)],
            .007,.008,metalFurniture);
        }
        K.halo(0,3.034,0,.349,0xc8e3fa,.48,post);
        K.colR(x,z,.12);
      }
      const socketY=2.862;
      for(const [start,end,count,sag,tone] of [
        [0,3,16,.44,0xc8e7ff],[1,2,16,.47,0xffd49f],[0,1,14,.29,0xff9cbb],[2,3,14,.34,0xa2f2d9],
      ]){
        const [ax,az]=powder[start],[bx,bz]=powder[end];
        const at=u=>[ax+(bx-ax)*u-cx,socketY-Math.sin(u*Math.PI)*sag,az+(bz-az)*u-cz];
        const path=Array.from({length:19},(_,i)=>at(i/18));
        K.add(solidCord(path,.010,24,5),metalFurniture,0,0,0,{parent:poles,cast:false}).name='Cabo curvo entre postes';
        const bulbList=[];
        for(let i=1;i<count;i++){
          const [x,y,z]=at(i/count);
          sockets.push([new T.CylinderGeometry(.024,.031,.044,7).translate(x,y-.021,z),0x555463]);
          bulbList.push([x,y-.065,z,0,[.033,.043,.033]]);
        }
        K.inst(new T.SphereGeometry(1,8,5),K.glow(tone,2.24),bulbList,{parent:poles,cast:false}).name='Lâmpadas suspensas nos soquetes';
      }
      deckJuntar(poles,'Soquetes dos quatro varais',sockets,rings);
      K.plight(0,3.2,0,0xcfe6ff,1.2,8,{parent:rink});
      K.pool(0,0,3.20,0x9fc6ff,.14,.043,rink);

      for(let i=0;i<5;i++)for(let j=0;j<3;j++){
        const x=x0+1+i*1.5+(j%2)*.5,z=z0+.9+j*1.55;
        if(Math.hypot(x+9.6,z-4.4)>.9)K.slot(x,z,x+1,z+.5*(j-1),'dance');
      }
      const coneBase=K.mat(0x48505b,{roughness:.84,emissive:0x323944,emissiveIntensity:.21});
      const safetyOrange=K.mat(0xc85e28,{roughness:.67,emissive:0xb44f2a,emissiveIntensity:.39});
      const cones=deckPart('Quatro cones baixos de treino',0,0,0,rink);
      for(let k=0;k<4;k++){
        const cone=deckPart('Cone com base e faixa',x0+1.4+k*.5-cx,.034,z1-.5-cz,cones);
        deckBox(cone,.203,.031,.198,0,.017,0,coneBase,.010);
        furnitureLathe('Corpo de borracha chanfrado',cone,[[.104,.024],[.081,.034],[.060,.103],
          [.042,.173],[.019,.217],[.009,.221],[0,.217]],safetyOrange,0,0,0,12);
        furnitureLathe('Faixa refletiva estreita',cone,[[.065,.091],[.054,.125]],ivoryFurniture,0,0,0,12);
      }
      const benches=deckPart('Bancos de madeira e suporte de patins',0,0,0,rink);
      for(const z of [3.4,6]){
        const bench=deckPart('Banco para calçar patins',-13.9-cx,0,z-cz,benches);
        for(let i=0;i<4;i++)deckBox(bench,.109,.064,1.621,(i-1.5)*.122,.451,0,cedar,.010);
        for(const dz of [-.60,.60]){
          deckBox(bench,.436,.376,.091,0,.196,dz,darkFurniture,.009);
          deckBox(bench,.456,.047,.136,0,.037,dz,metalFurniture,.010);
          for(const dx of [-.180,.180])K.cyl(.013,.013,.010,stainless,dx,.489,dz,{parent:bench,cast:false},6);
        }
        routeStick(bench,[.086,.186,-.59],[.086,.186,.59],.021,.021,metalFurniture);
        sheep(0,.487,.30,Math.PI*.5,1,bench).name='Pele macia no banco do rinque';
        K.col(-14.2,z-.85,-13.6,z+.85);K.slot(-13.9,z-.35,-10,z,'sit');K.slot(-13.9,z+.4,-10,z,'sit');
      }
      const rack=deckPart('Travessa com três patins pendurados',-13.7-cx,0,4.67-cz,benches);
      for(const z of [-.37,.42]){
        deckBox(rack,.224,.028,.11,0,.019,z,metalFurniture,.009);
        deckBox(rack,.072,.724,.068,0,.368,z,cedar,.010);
      }
      deckBox(rack,.086,.085,.948,0,.719,.025,cedar,.013);
      const bootShape=new T.Shape();
      bootShape.moveTo(-.132,.012);bootShape.quadraticCurveTo(-.146,.057,-.115,.073);
      bootShape.quadraticCurveTo(-.077,.092,-.044,.082);bootShape.quadraticCurveTo(.010,.115,.024,.205);
      bootShape.quadraticCurveTo(.053,.246,.117,.221);bootShape.quadraticCurveTo(.131,.159,.130,.015);
      bootShape.quadraticCurveTo(.014,.003,-.132,.012);
      const bootGeo=new T.ExtrudeGeometry(bootShape,{depth:.069,bevelEnabled:true,bevelThickness:.009,
        bevelSize:.009,bevelSegments:2,curveSegments:7}).translate(0,0,-.0345);
      const bladeShape=new T.Shape();
      bladeShape.moveTo(-.155,-.050);bladeShape.quadraticCurveTo(-.107,-.087,-.025,-.084);
      bladeShape.lineTo(.105,-.073);bladeShape.quadraticCurveTo(.148,-.073,.156,-.049);
      bladeShape.quadraticCurveTo(.072,-.056,-.029,-.064);bladeShape.quadraticCurveTo(-.111,-.063,-.155,-.050);
      const bladeGeo=new T.ExtrudeGeometry(bladeShape,{depth:.012,bevelEnabled:false,curveSegments:6}).translate(0,0,-.006);
      for(let k=0;k<3;k++){
        const z=-.245+k*.244;
        const boot=deckPart('Patim com bota de couro, cadarço e lâmina',.091,.456,z,rack);
        boot.rotation.set(.05*(k-1),.39+.16*k,.21-.245*(k%2));
        const leather=K.mat([0xe3d9cd,0x9e4f57,0xe2d8d5][k],{roughness:.63,emissive:0x6c5660,emissiveIntensity:.29});
        const bootMesh=K.add(bootGeo,leather,0,0,0,{parent:boot,cast:false});bootMesh.name='Bota com cano, calcanhar e biqueira arredondada';
        deckBox(boot,.252,.026,.091,-.003,.011,0,metalFurniture,.009).name='Sola sob a bota';
        deckBox(boot,.068,.038,.067,-.082,-.019,0,metalFurniture,.004);
        deckBox(boot,.041,.057,.067,.086,-.032,0,metalFurniture,.004);
        K.add(bladeGeo,stainless,0,0,0,{parent:boot,cast:false}).name='Lâmina curva de aço';
        for(const side of [-1,1]){
          const stitches=[];
          for(let i=0;i<8;i++){
            const x=-.102+i*.030,y=.035+(i%2)*.002;
            stitches.push([MIRA_BEVELED_PANEL(T,.016,.004,.004,.001).translate(x,y,side*.043),0xefe3d9]);
          }
          deckJuntar(boot,'Pontos de costura na lateral da bota',stitches,feltFurniture);
        }
        for(let i=0;i<5;i++){
          const x=.026-i*.013,y=.187-i*.022;
          routeStick(boot,[x,y,-.037],[x-.010,y-.018,.046],.0036,.0036,ivoryFurniture);
          routeStick(boot,[x,y,.037],[x-.010,y-.018,-.046],.0036,.0036,ivoryFurniture);
        }
        K.add(solidCord([[.075,.193,.011],[.114,.241,.009],[.027,.262,.009],[-.057,.234,.007],
          [.032,.210,-.009]],.0044,15,5),ivoryFurniture,0,0,0,{parent:boot,cast:false}).name='Laçada presa ao gancho';
        K.torus(.039,.005,stainless,.072,.699,z,{parent:rack,ry:Math.PI*.5,cast:false},5,13);
      }
      K.slot(-4.3,4,cx,cz,'view');K.slot(-4.3,6.4,cx,cz,'view');
      K.slot(-6,8,cx,cz,'view');K.slot(-10.6,8.1,cx,cz,'view');K.slot(-5.9,1.5,cx,cz,'selfie');
    }

    // ------------------------------------------------------------ acessórios de neve com as três pistas de missão
    {
      const winter=deckPart('Equipamentos de neve do chalet');
      const winterRng=K.rng(83194);
      const frostColor=K.vcol({roughness:.96,emissive:0x354f71,emissiveIntensity:.34});
      const bark=K.mat(0x5c473c,{roughness:.91,emissive:0x4e3835,emissiveIntensity:.27});
      const coal=K.mat(0x292a31,{roughness:.79,emissive:0x34373f,emissiveIntensity:.20});
      const fabric=K.mat(0x97404a,{roughness:.95,emissive:0x733543,emissiveIntensity:.24});
      const darkWool=K.mat(0x363440,{roughness:.97,emissive:0x393445,emissiveIntensity:.26});
      const towAsh=K.texMat(woodGrain,{color:0xba8860,roughness:.86,relief:.19,emissive:0x624434,emissiveIntensity:.36});
      const hardware=K.mat(0x85848a,{roughness:.43,metalness:.57,emissive:0x4f5158,emissiveIntensity:.18});
      const lacquer=K.mat(0x453f48,{roughness:.68,metalness:.35,emissive:0x43424d,emissiveIntensity:.20});
      const onSurface=K.mat(0xe5bd7c,{roughness:.31,transparent:true,opacity:.49,depthWrite:false,
        emissive:0xffa347,emissiveIntensity:.89});
      const offSurface=K.mat(0x626873,{roughness:.38,transparent:true,opacity:.35,depthWrite:false,emissive:0x353842,emissiveIntensity:.18});
      const ribbonMat=K.mat(0xd1a65e,{roughness:.53,side:T.DoubleSide,emissive:0xbe8033,emissiveIntensity:.32});
      const snowMarks=[0xd4e0f1,0xcad9eb,0xe3eaf2,0xb9c9e1,0xd8e4f3].map(c=>new T.Color(c));

      const animateClue=(key,seconds,apply,restore)=>{
        let revision=0;
        K.tell(key,live=>{
          const token=++revision;
          if(live){
            apply(0);
            K.anim(seconds,e=>{if(revision===token)apply(e);});
          }else apply(1);
        },()=>{
          revision++;
          restore();
        });
      };
      const tube=(parent,name,points,r,mat,segments=22,sides=7)=>{
        const curve=new T.CatmullRomCurve3(points.map(p=>new V3(...p)));
        const mesh=K.add(new T.TubeGeometry(curve,segments,r,sides,false),mat,0,0,0,{parent,cast:false});
        mesh.name=name;return mesh;
      };
      const flake=(parent,name,x,y,z,rx,ry,rz,phase,min=null)=>{
        const shape=new T.SphereGeometry(1,36,23),p=shape.attributes.position,col=new Float32Array(p.count*3),color=new T.Color();
        for(let i=0;i<p.count;i++){
          const a=p.getX(i),b=p.getY(i),c=p.getZ(i);
          const pressed=1+.037*Math.sin(a*11+4*b+c*9+phase)+.027*Math.cos(a*17-b*12+c*15+phase);
          p.setXYZ(i,a*rx*pressed,min===null?b*ry*pressed:Math.max(min-y,b*ry*pressed),c*rz*pressed);
          color.copy(snowMarks[(i+Math.floor(b*13+14))%snowMarks.length])
            .lerp(snowMarks[b<-.32?3:2],.36+.19*b).toArray(col,i*3);
        }
        shape.setAttribute('color',new T.BufferAttribute(col,3));shape.computeVertexNormals();
        const mesh=K.add(shape,frostColor,x,y,z,{parent,cast:false});mesh.name=name;return mesh;
      };
      const parcel=(parent,name,x,y,z,w,h,d,tone)=>{
        const pack=deckPart(name,x,y,z,parent);
        const paper=K.mat(tone,{roughness:.79,emissive:0x703534,emissiveIntensity:.28});
        deckBox(pack,w,h,d,0,h*.5,0,paper,.007);
        const strip=.19*w;
        deckBox(pack,strip,.007,d+.016,0,h-.001,0,ribbonMat,.003);
        deckBox(pack,w+.016,.007,strip,0,h+.001,0,ribbonMat,.003);
        for(const s of [-1,1]){
          deckBox(pack,strip,h+.002,.006,0,h*.5,s*(d*.5+.002),ribbonMat,.001);
          deckBox(pack,.006,h+.002,strip,s*(w*.5+.002),h*.5,0,ribbonMat,.001);
        }
        const fold=deckPart('Laço com duas alças e pontas',0,h+.008,0,pack);
        for(const s of [-1,1]){
          const loop=[[0,.006,0],[s*w*.156,h*.105,-d*.059],[s*w*.226,h*.168,-d*.069],
            [s*w*.204,h*.235,d*.094],[s*w*.078,h*.142,d*.061],[0,.006,0]];
          const bow=tube(fold,'Alça de fita dobrada',loop,w*.024,ribbonMat,21,6);
          bow.scale.z=1.12;
          const tail=deckBox(fold,w*.146,w*.012,d*.241,s*w*.075,.012,d*.138,ribbonMat,.001);
          tail.rotation.y=s*.37;
        }
        deckBox(fold,w*.093,w*.070,w*.097,0,.012,0,ribbonMat,.006);
        return pack;
      };

      // O perfil longitudinal conserva a espessura e a ponta levantada.
      const boardSection=(u,width,length,isSnowboard)=>{
        const round=Math.max(.022,Math.pow(Math.sin(Math.PI*u),.33));
        const waist=1-(isSnowboard?.131:.315)*Math.pow(Math.sin(Math.PI*u),2);
        const swell=1+.106*Math.exp(-((u-.814)*(u-.814))/.007);
        const kick=Math.pow(Math.max(0,(u-.82)/.18),2.18)*length*.055
          +Math.pow(Math.max(0,(.072-u)/.072),2)*length*.017;
        return [Math.max(.003,width*.5*round*waist*swell),u*length,kick+.009*Math.sin(u*Math.PI)];
      };
      const boardGeometry=(width,length,isSnowboard,layer)=>{
        const p=[],tris=[],n=42;
        for(let i=0;i<=n;i++){
          const u=i/n,[x,y,z]=boardSection(u,width,length,isSnowboard);
          if(layer==='face')p.push(-x*.973,y,z+.016,x*.973,y,z+.016);
          else{
            p.push(-x,y,z+.013,x,y,z+.013,x,y,z-.013,-x,y,z-.013);
          }
        }
        for(let i=0;i<n;i++){
          if(layer==='face'){
            const a=i*2,b=a+2;
            tris.push(a,a+1,b,a+1,b+1,b);
          }else{
            const a=i*4,b=a+4;
            for(let k=0;k<4;k++){
              const j=(k+1)%4;
              tris.push(a+k,a+j,b+k,a+j,b+j,b+k);
            }
          }
        }
        if(layer!=='face'){
          const last=n*4;
          tris.push(0,2,1,0,3,2,last,last+1,last+2,last,last+2,last+3);
        }
        const g=new T.BufferGeometry();
        g.setAttribute('position',new T.Float32BufferAttribute(p,3));g.setIndex(tris);g.computeVertexNormals();return g;
      };
      const boardPose=(obj,tilt,turn)=>{
        const a=new T.Quaternion().setFromAxisAngle(new V3(0,0,1),tilt);
        const b=new T.Quaternion().setFromAxisAngle(new V3(0,1,0),turn);
        obj.quaternion.copy(a.multiply(b));
      };
      const stripeGeometry=(width,length,isSnowboard,flank=false)=>{
        const position=[],index=[],start=flank?.486:.134,end=flank?.865:.361;
        for(let i=0;i<=13;i++){
          const u=T.MathUtils.lerp(start,end,i/13);
          const [r,y,z]=boardSection(u,width,length,isSnowboard);
          const l=u<.24?-.76:-.48;
          position.push(r*l,y,z+.019,r*(flank?.25:.69),y,z+.019);
          if(i<13){const k=i*2;index.push(k,k+1,k+2,k+1,k+3,k+2);}
        }
        const geo=new T.BufferGeometry();geo.setAttribute('position',new T.Float32BufferAttribute(position,3));
        geo.setIndex(index);geo.computeVertexNormals();return geo;
      };
      const makeBoard=(parent,name,x,y,z,turn,tilt,w,len,paint,isSnowboard=false)=>{
        const board=deckPart(name,x,y,z,parent);
        boardPose(board,tilt,turn);
        K.add(boardGeometry(w,len,isSnowboard,'base'),hardware,0,0,0,
          {parent:board,cast:false}).name='Casco com cantos metálicos e ponta elevada';
        const face=K.add(boardGeometry(w,len,isSnowboard,'face'),paint,0,0,0,{parent:board,cast:false});
        face.name='Face colorida aplicada ao perfil';
        const inset=K.mat(isSnowboard?0xf1ba64:0x342f3d,{roughness:.65,emissive:0x48384b,emissiveIntensity:.31});
        K.add(stripeGeometry(w,len,isSnowboard),inset,0,0,0,{parent:board,cast:false}).name='Faixa do desenho da prancha';
        K.add(stripeGeometry(w,len,isSnowboard,true),ivoryFurniture,0,0,0,{parent:board,cast:false});
        const securing=deckPart(isSnowboard?'Fixações e tiras das botas':'Fixação do calcanhar e da ponta',0,0,0,board);
        if(isSnowboard){
          for(const u of [.35,.61]){
            const yy=u*len,carrier=deckPart('Base e tiras de fixação',0,yy,.028,securing);
            carrier.rotation.z=u>.5?-.15:.19;
            deckBox(carrier,.184,.13,.031,0,0,0,lacquer,.018);
            deckBox(carrier,.182,.031,.095,0,-.062,.031,coal,.008);
            for(const offset of [-.037,.040]){
              tube(carrier,'Tira curva de fixação',[[-.083,offset,.018],[-.060,offset,.070],[0,offset,.083],
                [.061,offset,.067],[.084,offset,.018]],.013,lacquer,17,7);
              deckBox(carrier,.040,.027,.021,.058,offset,.073,hardware,.006);
            }
          }
        }else{
          const heel=.397*len,toe=.588*len;
          deckBox(securing,w*.62,.238,.021,0,(heel+toe)*.5,.030,coal,.005);
          deckBox(securing,w*.66,.078,.043,0,heel,.048,lacquer,.011);
          deckBox(securing,w*.53,.031,.056,0,heel-.036,.066,hardware,.008);
          for(const side of [-1,1]){
            deckBox(securing,w*.22,.059,.044,side*w*.253,toe,.052,coal,.007);
            deckBox(securing,.011,.064,.016,side*w*.351,heel+.045,.047,hardware,.004);
          }
          deckBox(securing,w*.47,.046,.033,0,toe+.028,.056,lacquer,.008);
        }
        return {board,face};
      };
      const painted=(tone,brightness=.31)=>K.mat(tone,{roughness:.54,metalness:.10,emissive:tone,emissiveIntensity:brightness});

      // Boneco e pacote.
      const snowman=deckPart('Boneco de neve do mirante',-2.60,0,8.70,winter);
      snowman.rotation.y=-.20;
      flake(snowman,'Base achatada de neve prensada',0,.433,0,.585,.463,.542,1,.004);
      flake(snowman,'Tronco compacto de neve',.014,1.091,-.008,.421,.433,.401,2);
      flake(snowman,'Cabeça esculpida na neve',-.012,1.682,0,.303,.312,.291,3);
      for(const s of [-1,1]){
        const eye=K.add(new T.DodecahedronGeometry(.041,0),coal,s*.105-.011,1.756,.258,
          {parent:snowman,s:[.91,.98,.79],ry:s*.32,cast:false});
        eye.name='Olho de carvão';
      }
      const carrot=furnitureLathe('Nariz de cenoura com ponta curva',snowman,
        [[0,0],[.058,.005],[.058,.031],[.046,.102],[.033,.176],[.021,.235],[.009,.281],[0,.293]],
        K.mat(0xdb772c,{roughness:.89,emissive:0x905024,emissiveIntensity:.32}),-.005,1.682,.266,20);
      carrot.rotation.x=Math.PI*.5-.062;
      for(let i=0;i<4;i++){
        const z=.313+i*.048,r=.053-i*.009;
        K.add(new T.TorusGeometry(r,.0018,4,10,Math.PI*1.28).rotateZ(i*1.43),bark,0,1.687+i*.003,z,
          {parent:snowman,cast:false});
      }
      for(let i=0;i<7;i++){
        const x=(i-3)*.043,y=1.554+.015*Math.abs(i-3),z=.285-.006*Math.abs(i-3);
        K.add(new T.DodecahedronGeometry(.021+(.008*(i%2)),0),coal,x,y,z,
          {parent:snowman,s:[.83,.68,.61],ry:i*.72,cast:false});
      }
      for(const [x,y,z] of [[0,.950,.371],[.015,1.112,.398],[.033,1.295,.351]]){
        K.add(new T.DodecahedronGeometry(.052,0),coal,x,y,z,{parent:snowman,s:[.95,.95,.58],cast:false}).name='Botão de carvão';
      }
      const scarf=deckPart('Cachecol de tricô e franjas',.003,1.423,0,snowman);
      const collar=new T.TorusGeometry(.280,.053,9,35).rotateX(Math.PI*.5);
      K.add(collar,fabric,0,0,0,{parent:scarf,cast:false}).name='Volta de lã dobrada no pescoço';
      K.add(new T.SphereGeometry(1,11,7),fabric,.105,0,.295,
        {parent:scarf,s:[.094,.077,.064],ry:.4,cast:false});
      const fringe=[];
      for(const s of [-1,1]){
        const sheet=new T.PlaneGeometry(.113,.369,14,15),p=sheet.attributes.position;
        for(let i=0;i<p.count;i++){
          const u=p.getX(i),t=(.1845-p.getY(i))/.369;
          p.setXYZ(i,u+s*t*.052,-.369*t+.013*Math.cos(u*86+t*5),
            .024*Math.sin(u*61+2*t)+.031*Math.sin(t*4));
        }
        sheet.computeVertexNormals();
        K.add(sheet,throwMat,.10+s*.042,-.012,.313+(s>0?.022:0),{parent:scarf,cast:false});
        for(let i=0;i<9;i++){
          const x=.10+s*.094+(i-4)*.012,z=.332+.011*Math.sin(i*2);
          fringe.push([deckBeam([x,-.361,z],[x+.006*Math.sin(i*3),-.401+.008*(i%3),z+.022],.004,.004),
            i%3?0xb45e55:0xdab18a]);
        }
      }
      deckJuntar(scarf,'Fios nas pontas do cachecol',fringe,feltFurniture);

      const topHat=deckPart('Cartola com faixa e fivela',-.013,1.934,0,snowman);
      furnitureLathe('Aba curvada e copa de feltro',topHat,
        [[0,.007],[.213,.001],[.274,.012],[.299,.032],[.294,.052],[.247,.056],[.185,.043],
          [.170,.073],[.168,.152],[.172,.263],[.180,.303],[.172,.319],[0,.319]],darkWool,0,0,0,33);
      furnitureLathe('Faixa de gorgorão da cartola',topHat,[[.169,.066],[.179,.073],[.181,.131],[.174,.136]],
        fabric,0,0,0,32);
      const buckle=deckPart('Fivela da faixa',.023,.103,.178,topHat);
      for(const s of [-1,1]){
        deckBox(buckle,.072,.012,.014,0,s*.024,0,K.brass,.003);
        deckBox(buckle,.011,.047,.014,s*.031,0,0,K.brass,.003);
      }
      deckBox(buckle,.049,.006,.015,0,-.004,.007,K.brass,.002);
      for(const s of [-1,1]){
        const arm=deckPart(s<0?'Galho esquerdo':'Galho direito',0,0,0,snowman);
        const knots=[[s*.319,1.235,.046],[s*.505,1.285,.059],[s*.659,1.395,.083],[s*.821,1.475,.060]];
        for(let i=0;i<knots.length-1;i++)routeStick(arm,knots[i],knots[i+1],.026-i*.004,.022-i*.004,bark);
        routeStick(arm,knots[3],[s*.929,1.531,.044],.013,.005,bark);
        routeStick(arm,knots[2],[s*.735,1.573,.036],.013,.006,bark);
        routeStick(arm,knots[2],[s*.786,1.404,.182],.010,.004,bark);
      }
      const broom=deckPart('Vassoura de madeira e feixe de palha',.632,0,.088,snowman);
      broom.rotation.z=.174;
      routeStick(broom,[0,.113,0],[-.020,1.433,0],.019,.014,oakFurniture).name='Cabo da vassoura';
      const fibers=[];
      for(let i=0;i<74;i++){
        const x=(winterRng()-.5)*.194,z=(winterRng()-.5)*.097;
        const tall=.059+winterRng()*.052;
        fibers.push([deckBeam([x,.004,z],[x*.151,.285-tall*.15,z*.21],.008,.007),
          [0xb08c5c,0xc19b68,0x967449,0xcfa976][i%4]]);
      }
      deckJuntar(broom,'Palha aberta em feixes',fibers,feltFurniture);
      for(const y of [.209,.246]){
        furnitureLathe('Nó das amarras de palha',broom,[[.026,y-.012],[.046,y-.009],[.044,y+.008],[.029,y+.011]],bark,0,0,0,12);
      }
      const gift=parcel(snowman,'Pacote da missão do boneco',.677,1.011,.173,.364,.301,.351,0xbc3a45);
      tube(gift,'Fita de suspensão presa ao galho',[
        [-.072,.302,-.015],[-.046,.340,-.052],[-.027,.383,-.080],[.006,.412,-.104],
        [.036,.376,-.106],[.056,.329,-.051],[.072,.302,-.015],
      ],.010,ribbonMat,20,6);
      const giftHalo=K.halo(0,.234,0,.52,0xffa950,.39,gift);
      const restHat=topHat.position.clone();
      const giftRest=gift.position.y;
      animateClue('boneco',1,phase=>{
        gift.visible=true;
        giftHalo.visible=true;
        gift.position.y=giftRest+(1-phase)*1.11;
        gift.rotation.y=.31+(1-phase)*-2.64;
        topHat.position.x=restHat.x+.114*phase;
        topHat.position.y=restHat.y+.028*phase;
        topHat.rotation.z=.46*phase;
      },()=>{
        gift.visible=false;
        giftHalo.visible=false;
        gift.position.y=giftRest;
        gift.rotation.y=.31;
        topHat.position.copy(restHat);
        topHat.rotation.z=0;
      });
      const smallBanks=deckPart('Montes de neve e prancha avulsa',0,0,0,winter);
      K.inst(powderGeo,snow,[
        [-3.51,-.031,9.089,0,[.601,.232,.487]],[-1.60,-.027,9.201,.4,[.51,.219,.396]],[-5.04,-.042,9.27,.19,[.78,.293,.48]],
      ],{parent:smallBanks,cast:false}).name='Montes junto ao boneco';
      makeBoard(smallBanks,'Snowboard avulso no monte de neve',-5,.074,9.35,-.31,.15,.285,1.44,painted(0x344b76),true);
      K.colR(-2.6,8.7,.62);
      K.colR(-5,9.3,.35);
      K.slot(-1.3,8.2,-2.6,8.7,'selfie');
      K.slot(-.9,7.2,-2.6,8.7,'talk');

      // Trenó de madeira com patins curvos e uma lanterna que se apaga.
      const sled=deckPart('Trenó de patins curvos',6.60,0,8.90,winter);
      const centerline=[[-.978,.081],[-.881,.062],[-.374,.056],[.194,.057],[.493,.068],
        [.681,.113],[.820,.199],[.902,.329],[.911,.431],[.852,.495],[.773,.488]];
      const runnerPath=new T.CatmullRomCurve3(centerline.map(([x,y])=>new V3(x,y,0)));
      const runner=(width,extent,shift)=>{
        const shapePoints=[];
        for(const side of [1,-1]){
          const row=[];
          for(let i=0;i<=37;i++){
            const t=i/37,p=runnerPath.getPoint(t),tan=runnerPath.getTangent(t);
            const n=new T.Vector2(-tan.y,tan.x).normalize();
            row.push(new T.Vector2(p.x+n.x*(shift+extent*side),p.y+n.y*(shift+extent*side)));
          }
          shapePoints.push(...(side<0?row.reverse():row));
        }
        return new T.ExtrudeGeometry(new T.Shape(shapePoints),{depth:width,curveSegments:1,bevelEnabled:false})
          .translate(0,0,-width*.5);
      };
      const woodRunner=runner(.071,.038,0),steelRunner=runner(.075,.010,-.043);
      for(const s of [-1,1]){
        const rail=deckPart(s<0?'Patim interno de freixo':'Patim externo de freixo',0,0,s*.307,sled);
        K.add(woodRunner,towAsh,0,0,0,{parent:rail,cast:false}).name='Freixo curvo da ponta à cauda';
        K.add(steelRunner,hardware,0,0,0,{parent:rail,cast:false}).name='Lâmina de aço contínua sob a madeira';
        for(const x of [-.672,-.10,.43]){
          const a=[x-.022,.092,0],b=[x+.037,.336,0];
          K.add(deckBeam(a,b,.076,.066),oakFurniture,0,0,0,{parent:rail,cast:false});
          const bolt=K.cyl(.021,.020,.015,hardware,x,.171,.043,{parent:rail,rx:Math.PI*.5,cast:false},8);
          bolt.name='Rebite no apoio do patim';
        }
      }
      for(const x of [-.670,-.096,.433]){
        deckBox(sled,.082,.081,.697,x,.314,0,darkFurniture,.011).name='Travessa sob o assento';
      }
      const slats=deckPart('Assento de três ripas e acabamentos',0,0,0,sled);
      for(const [index,z] of [-.231,0,.231].entries()){
        const seat=deckBox(slats,1.257,.048,.204,-.183,.365,z,index%2?oakFurniture:towAsh,.021);
        seat.name='Ripa longa com topo arredondado '+(index+1);
        for(const x of [-.661,-.084,.424]){
          K.cyl(.011,.011,.006,hardware,x,.400,z,{parent:slats,cast:false},7);
        }
      }
      deckBox(sled,.061,.156,.646,-.780,.436,0,towAsh,.030).name='Batente traseiro do assento';
      const cords=deckPart('Corda trançada presa às pontas',0,0,0,sled);
      const cordShape=[[.837,.418,-.307],[1.013,.315,-.258],[1.17,.155,-.178],[1.254,.100,0],
        [1.193,.147,.202],[1.019,.311,.262],[.837,.418,.307]];
      for(const s of [-1,1]){
        tube(cords,'Fio entrelaçado da corda',cordShape.map(([x,y,z],i)=>[x,y+.005*s*Math.cos(i*2.14),z+.005*s*Math.sin(i*2.14)]),
          .0091,s<0?ivoryFurniture:oakFurniture,34,6);
        K.torus(.026,.009,hardware,.845,.418,s*.308,{parent:cords,cast:false},5,14);
      }
      const blanket=deckPart('Manta de viagem dobrada no trenó',-.242,.405,0,sled);
      const rug=new T.PlaneGeometry(.818,.641,20,14),rugP=rug.attributes.position;
      for(let i=0;i<rugP.count;i++){
        const x=rugP.getX(i),z=-rugP.getY(i),fall=Math.max(0,Math.abs(z)-.246)*.72;
        const y=.026+.019*Math.sin(29*z+5*x)+.008*Math.cos(x*43+z*11)-fall;
        rugP.setXYZ(i,x,y,z);
      }
      rug.computeVertexNormals();
      K.add(rug,throwMat,0,0,0,{parent:blanket,cast:false});
      const tassels=[];
      for(const s of [-1,1])for(let j=0;j<16;j++){
        const x=(j-7.5)*.047,z=s*.319;
        tassels.push([deckBeam([x,.400,z],[x+.017*Math.sin(j*3),.379,z+s*.029],.004,.004),0xa47858]);
      }
      deckJuntar(sled,'Franjas da manta de viagem',tassels,feltFurniture);
      parcel(sled,'Encomenda verde sobre a manta',-.478,.448,.127,.252,.214,.245,0x4a6959);
      parcel(sled,'Caixa clara sobre a manta',-.128,.446,-.152,.190,.159,.187,0xd4baa3);

      const lampMount=deckPart('Suporte preso ao patim e à travessa',.529,.329,.289,sled);
      deckBox(lampMount,.121,.052,.119,0,0,0,lacquer,.012);
      routeStick(lampMount,[0,.02,0],[.196,.622,.031],.019,.015,lacquer).name='Haste inclinada do lampião';
      routeStick(lampMount,[.193,.60,.031],[.341,.685,.031],.014,.013,lacquer).name='Braço curvo do lampião';
      const lamp=deckPart('Lampião de vidro do trenó',.868,.697,.321,sled);
      deckBox(lamp,.187,.042,.191,0,.027,0,lacquer,.011);
      furnitureLathe('Base do reservatório do lampião',lamp,[[0,.045],[.080,.044],[.085,.067],[.064,.090],[0,.092]],
        hardware,0,0,0,18);
      const glass=furnitureLathe('Vidro translúcido ao redor da chama',lamp,
        [[.063,.081],[.073,.101],[.074,.165],[.061,.212],[.048,.227]],onSurface,0,0,0,20);
      for(const a of [-1,1])for(const b of [-1,1]){
        routeStick(lamp,[a*.063,.076,b*.063],[a*.062,.230,b*.062],.0095,.009,lacquer);
      }
      furnitureLathe('Chapéu e respiro do lampião',lamp,[[.070,.222],[.091,.238],[.088,.253],
        [.071,.272],[.053,.288],[.032,.297],[0,.300]],lacquer,0,0,0,21);
      const hanger=K.torus(.031,.008,hardware,0,.321,0,{parent:lamp,cast:false},7,14);
      hanger.name='Argola presa ao suporte do trenó';
      const coalCap=K.cyl(.024,.022,.012,K.iron,0,.116,0,{parent:lamp,cast:false},10);
      coalCap.name='Pavio sobre o reservatório';
      const flame=K.flame(0,.138,0,.027,0xffaa55,lamp);flame.name='Chama da lanterna do trenó';
      flame.material.color.setRGB(1.75,.77,.24);
      const halo=K.halo(0,.150,0,.455,0xffa74d,.58,lamp);
      halo.name='Halo da lanterna do trenó';
      const pool=K.pool(.868,.249,1.44,0xffa346,.49,.019,sled);
      pool.name='Luz do lampião projetada no deck';
      animateClue('treno',.80,phase=>{
        glass.material=phase>=.60?offSurface:onSurface;
        flame.visible=phase<.42;
        halo.material.opacity=1-phase;
        pool.material.opacity=1-phase;
      },()=>{
        glass.material=onSurface;
        flame.visible=true;
        halo.material.opacity=1;
        pool.material.opacity=1;
      });
      K.col(5.6,8.45,7.7,9.35);

      // Rack em madeira, com peças distintas e esqui que pode ser identificado na luneta.
      const rack=deckPart('Rack de esquis e pranchas',0,0,0,winter);
      const joinery=deckPart('Vigas, sapatas e separadores do rack',0,0,0,rack);
      for(const z of [3.984,6.261,8.432]){
        deckBox(joinery,.134,1.532,.145,14.180,.774,z,towAsh,.023);
        deckBox(joinery,.216,.085,.213,14.18,.043,z,lacquer,.017);
        deckBox(joinery,.186,.079,.194,14.18,1.492,z,oakFurniture,.017);
        for(const y of [.232,1.295]){
          K.cyl(.017,.017,.017,hardware,14.102,y,z,{parent:joinery,rz:Math.PI*.5,cast:false},7);
        }
      }
      const cradle=deckBox(joinery,.419,.083,4.636,13.975,.069,6.210,darkFurniture,.014);
      cradle.name='Berço longitudinal sob os esquis';
      deckBox(joinery,.079,.065,4.637,13.790,.153,6.211,oakFurniture,.009).name='Guia de retenção do berço';
      deckBox(joinery,.121,.108,4.633,14.176,1.306,6.211,towAsh,.017).name='Travessa de apoio das pontas';
      deckBox(joinery,.137,.083,4.649,14.176,1.461,6.211,towAsh,.017).name='Travessa superior do expositor';
      driftMesh('Neve pousada sobre a travessa do rack',[14.176,3.90],[14.176,8.52],1.519,.155,joinery);
      const spacers=[];
      for(let i=0;i<=10;i++){
        const z=4.212+i*.381;
        spacers.push([MIRA_BEVELED_PANEL(T,.206,.071,.042,.009).translate(14.026,1.299,z),0x916446]);
      }
      deckJuntar(joinery,'Separadores entre os pares',spacers,plankSurface,[.49,.43,.72,.063]);
      const sign=deckPart('Placa de madeira do rack',14.090,1.693,6.168,joinery);
      sign.rotation.y=-Math.PI*.5;
      for(const z of [5.71,6.63]){
        deckBox(joinery,.071,.177,.066,14.126,1.566,z,oakFurniture,.010).name='Encaixe entre a travessa e a placa';
      }
      deckBox(sign,1.248,.167,.046,0,0,0,darkFurniture,.018);
      K.sign('SKI DEPOT',1.153,.126,0,0,.026,{parent:sign,color:'#ebd2ac',size:49,font:'Georgia, serif'});
      const pigments=[0xb83646,0x2d5582,0xdccab5,0x3b424f,0xb77342,0x3a725e,0x755c83,0x453c50,0xa87d42,0x526389];
      const skiGold=painted(0xdcb146,.59),skiGreen=painted(0x3acd75,.88);
      const markedYaw=-1.20;
      let marked,topsheet;
      for(const [i,tone] of pigments.entries()){
        const pair=deckPart('Par de esquis '+(i+1),0,0,0,rack);
        for(const side of [-1,1]){
          const target=i===9&&side>0;
          const z=4.405+i*.381+side*.054;
          const paint=target?skiGold:painted(tone);
          const asset=makeBoard(pair,target?'Esqui marcado da missão':'Esqui com ponta, cintura e cantos',
            13.850,.119,z,target?markedYaw:-Math.PI*.5,-.203,.106+i%3*.005,1.673+(i%4)*.041,paint);
          if(target){marked=asset.board;topsheet=asset.face;}
        }
      }
      for(const [z,tone] of [[3.984,0x37475a],[8.416,0x973f47]]){
        makeBoard(rack,'Snowboard no rack',13.908,.116,z,-Math.PI*.5,-.181,.282,1.418,painted(tone,.47),true);
      }
      const poles=deckPart('Seis bastões de esqui e alças',0,0,0,rack);
      for(let i=0;i<6;i++){
        const z=4.53+i*.727,owner=deckPart('Bastão '+(i+1),14.107,.100,z,poles);
        owner.rotation.z=-.095;
        routeStick(owner,[0,0,0],[0,1.245,0],.0071,.0121,hardware).name='Tubo metálico afunilado';
        furnitureLathe('Punho dos bastões',owner,[[.015,1.155],[.025,1.170],[.025,1.244],[.027,1.281],
          [.016,1.301],[0,1.304]],coal,0,0,0,10);
        for(const y of [1.193,1.217,1.240,1.265]){
          K.add(new T.TorusGeometry(.024,.0035,4,11).rotateX(Math.PI*.5).translate(0,y,0),
            lacquer,0,0,0,{parent:owner,cast:false});
        }
        tube(owner,'Alça de punho',[[0,1.281,0],[-.039,1.264,.017],[-.048,1.213,.016],
          [-.021,1.188,.007],[0,1.200,0]],.0055,fabric,13,5);
        K.cyl(.038,.034,.017,coal,0,.086,0,{parent:owner,cast:false},12);
      }
      const home=marked.position.clone(),shift=new V3(-.306,-.113,.184);
      animateClue('esqui',1,phase=>{
        marked.position.copy(home).addScaledVector(shift,phase);
        marked.position.y+=.37*Math.sin(phase*Math.PI);
        boardPose(marked,-.203-.212*phase,markedYaw+.177*phase);
        topsheet.material=phase>.10?skiGreen:skiGold;
      },()=>{
        topsheet.material=skiGold;
        marked.position.copy(home);
        boardPose(marked,-.203,markedYaw);
      });
      K.col(13.3,3.85,14.5,8.5);
      K.slot(12.6,4.2,14,4.2,'talk');
      K.slot(12.7,6.6,14,6.6,'talk');
    }

    // ------------------------------------------------------------ posto da patrulha, tobogã de resgate e rádio-base
    {
      const patrol=deckPart('Posto da patrulha de neve');
      const anodized=K.metal(0x737e8f,.45);
      const blackRubber=K.mat(0x262830,{roughness:.94,emissive:0x373843,emissiveIntensity:.24});
      const orange=K.mat(0xdd5c26,{roughness:.41,metalness:.15,emissive:0x883418,emissiveIntensity:.30});
      const yellow=K.mat(0xedb947,{roughness:.84,emissive:0x986728,emissiveIntensity:.28});
      const shellLining=K.mat(0xca673e,{roughness:.72,emissive:0x744330,emissiveIntensity:.26});
      const beaconCase=K.mat(0xd49e52,{transparent:true,opacity:.32,depthWrite:false,roughness:.25,
        side:T.DoubleSide,metalness:.15,emissive:0xb97329,emissiveIntensity:.28});
      const mast=deckPart('Mastro da patrulha com placa e baliza',13.90,0,-2.60,patrol);
      furnitureLathe('Pé aparafusado e mastro seccionado',mast,[[0,0],[.137,0],[.145,.026],[.128,.069],[.053,.086],
        [.058,.308],[.051,.357],[.051,2.52],[.043,2.56],[.043,2.891],[.072,2.899],[.072,2.934],[0,2.937]],
        anodized,0,0,0,22);
      for(const x of [-.078,.078])for(const z of [-.078,.078]){
        K.cyl(.013,.013,.013,stainless,x,.073,z,{parent:mast,cast:false},6);
      }
      K.colR(13.9,-2.6,.15);
      const plaque=deckPart('Placa esmaltada em duas faces da patrulha',-.041,2.151,.101,mast);plaque.rotation.y=-.28;
      const plateMetal=K.mat(0xa9273a,{roughness:.54,metalness:.12,emissive:0x782230,emissiveIntensity:.24});
      const plateIvory=K.mat(0xe8e4d7,{roughness:.55,emissive:0xa79995,emissiveIntensity:.21});
      deckBox(plaque,.933,.709,.065,0,0,0,plateMetal,.040);
      for(const y of [-.206,.214]){
        routeStick(mast,[0,2.151+y,0],[-.04,2.151+y,.14],.018,.018,anodized);
        for(const x of [-.406,.406])K.cyl(.011,.011,.012,stainless,x,y,.040,{parent:plaque,rx:Math.PI*.5,cast:false},7);
      }
      for(const s of [-1,1]){
        const face=deckPart('Identificação esmaltada da patrulha',0,0,s*.033,plaque);face.rotation.y=s===1?0:Math.PI;
        deckBox(face,.307,.079,.008,0,.139,.007,plateIvory,.006);
        deckBox(face,.079,.309,.008,0,.139,.008,plateIvory,.006);
        K.sign('PATROUILLE',.741,.146,0,-.104,.011,{parent:face,color:'#fff3df',font:'sans-serif',size:69});
        K.sign('PATRULHA DE NEVE',.693,.070,0,-.228,.011,{parent:face,color:'#f5d8c8',font:'sans-serif',size:47});
      }
      const head=deckPart('Baliza com cúpula nervurada',0,2.918,0,mast);
      furnitureLathe('Base metálica da baliza',head,[[0,0],[.137,0],[.142,.021],[.125,.056],[.111,.060],[0,.059]],
        blackRubber,0,0,0,24);
      const dome=furnitureLathe('Cúpula âmbar com frisos verticais',head,[[.116,.045],[.122,.072],[.124,.199],
        [.109,.237],[.086,.250],[.044,.254],[0,.254]],beaconCase,0,0,0,30);
      const ribs=[];
      for(let i=0;i<18;i++){
        const a=i*Math.PI/9;
        ribs.push([solidCord([[.123,.080],[.125,.145],[.124,.195],[.110,.227]].map(([r,y])=>[r*Math.cos(a),y,r*Math.sin(a)]),.0034,5,4),0xda9a53]);
      }
      const ribMat=K.vcol({roughness:.43,metalness:.09,transparent:true,opacity:.65,emissive:0x88532f,emissiveIntensity:.24});
      deckJuntar(head,'Frisos ópticos da cúpula',ribs,ribMat);
      const spinner=deckPart('Refletores giratórios da baliza',0,.139,0,head);
      const beaconLight=K.glow(0xffbd5a,2.64);
      for(const s of [-1,1]){
        const bowl=furnitureLathe('Refletor côncavo da baliza',spinner,[[0,0],[.030,-.002],[.058,.025],[.067,.051],
          [.064,.053],[.056,.033],[.023,.008]],anodized,0,0,s*.021,15);
        bowl.rotation.x=s*Math.PI*.5;
        const lamp=K.sphere(.031,beaconLight,0,0,s*.068,{parent:spinner,s:[1,1,.49],cast:false},10,7);
        lamp.name='Emissor da baliza';
      }
      const aura=K.halo(0,.156,0,.59,0xffaf4a,.68,head);
      aura.name='Halo pulsante da baliza';

      const sled=deckPart('Tobogã de resgate laranja',13.70,0,-.75,patrol);
      const stands=deckPart('Dois cavaletes da maca',0,0,0,sled);
      for(const z of [-.862,.861]){
        const rise=z<0?-.015:.021;
        for(const x of [-.299,.299]){
          deckBox(stands,.248,.041,.144,x,.024,z,blackRubber,.012);
          routeStick(stands,[x,.045,z],[x*.77,.434+rise,z],.024,.020,anodized);
        }
        deckBox(stands,.729,.055,.111,0,.456+rise,z,anodized,.023);
        deckBox(stands,.468,.027,.108,0,.492+rise,z,blackRubber,.011).name='Travessa revestida que apoia o casco';
      }
      const profiles=[
        [-1.227,.157,.666,.760],[-1.147,.241,.589,.751],[-.976,.356,.492,.747],[-.738,.403,.485,.746],
        [-.449,.409,.480,.753],[0,.411,.481,.754],[.462,.408,.489,.752],[.744,.378,.499,.761],
        [.957,.320,.548,.791],[1.121,.245,.629,.806],[1.242,.119,.704,.814],
      ];
      const hull=(inset,material,name)=>{
        const pts=[],indices=[],uv=[],across=12;
        for(const [j,[z,w,base,edge]] of profiles.entries())for(let i=0;i<=across;i++){
          const u=i/across,s=u*2-1,shell=Math.pow(Math.abs(s),3.5);
          pts.push((w-inset*.55)*s,base+(edge-base)*shell+inset*(1-shell*.55),z);
          uv.push(u,j/(profiles.length-1));
          if(j+1<profiles.length&&i<across){
            const a=j*(across+1)+i,b=a+across+1;
            indices.push(a,b,a+1,a+1,b,b+1);
          }
        }
        const geo=new T.BufferGeometry();
        geo.setAttribute('position',new T.Float32BufferAttribute(pts,3));geo.setAttribute('uv',new T.Float32BufferAttribute(uv,2));
        geo.setIndex(inset?indices:indices.slice().reverse());geo.computeVertexNormals();
        const part=K.add(geo,material,0,0,0,{parent:sled,cast:false});part.name=name;return part;
      };
      hull(0,orange,'Casco externo do tobogã');
      hull(.026,shellLining,'Interior vazado do tobogã');
      for(const s of [-1,1]){
        const rail=profiles.map(([z,w,,y])=>[s*w,y+.002,z]);
        K.add(solidCord(rail,.018,27,6),orange,0,0,0,{parent:sled,cast:false}).name='Borda rolada do tobogã';
        const runners=profiles.slice(2,-2).map(([z,,base])=>[s*.215,Math.max(.490,base-.012),z]);
        K.add(solidCord(runners,.015,22,6),anodized,0,0,0,{parent:sled,cast:false}).name='Nervura de desgaste sob o casco';
        const grips=[[s*.278,.708,.845],[s*.317,.770,.986],[s*.234,.824,1.114],[s*.212,.828,1.178],
          [s*.170,.793,1.207]];
        K.add(solidCord(grips,.016,15,7),anodized,0,0,0,{parent:sled,cast:false}).name='Braço dobrado do tobogã';
        K.add(solidCord(grips.slice(2,4),.022,7,7),blackRubber,0,0,0,{parent:sled,cast:false}).name='Punho revestido do tobogã';
        for(const z of [-.59,.115,.505]){
          const lug=K.torus(.032,.008,anodized,s*.382,.711,z,{parent:sled,ry:Math.PI*.5,cast:false},6,14);
          lug.name='Olhal de ancoragem da cinta';
        }
      }
      const bed=deckPart('Colchão segmentado e cobertor de resgate',0,0,0,sled);
      const padding=K.mat(0x304c60,{roughness:.94,emissive:0x344651,emissiveIntensity:.28});
      for(let i=0;i<5;i++){
        const z=-.733+i*.362;
        deckBox(bed,.517,.042,.348,0,.532+i%2*.004,z,padding,.019);
      }
      const rolled=deckPart('Manta térmica enrolada',.015,.589,-.743,bed);rolled.rotation.y=-.041;
      const wrapper=K.texMat(plaid,{color:0xce9c79,roughness:.89,relief:.20,emissive:0x674346,emissiveIntensity:.30});
      K.cyl(.084,.084,.468,wrapper,0,0,0,{parent:rolled,rz:Math.PI*.5,cast:false},19);
      for(const x of [-.128,.128])K.cyl(.089,.089,.030,yellow,x,0,0,{parent:rolled,rz:Math.PI*.5,cast:false},17);
      const belts=deckPart('Três cintas modeladas sobre a maca',0,0,0,sled);
      for(const z of [-.59,.115,.505]){
        const geometry=new T.PlaneGeometry(1,1,24,1),p=geometry.attributes.position;
        for(let i=0;i<p.count;i++){
          const u=p.getX(i)*2,x=.388*u,y=.565+.137*Math.pow(Math.abs(u),4)+(z<-.5?.111*Math.cos(u*1.56):0);
          p.setXYZ(i,x,y,z+p.getY(i)*.067);
        }
        geometry.computeVertexNormals();
        const weave=yellow.clone();weave.side=T.DoubleSide;
        K.add(geometry,weave,0,0,0,{parent:belts,cast:false});
        const y=z<-.5?.676:.569;
        for(const side of [-1,1])deckBox(belts,.061,.019,.084,.114,y,z+side*.043,anodized,.004);
        for(const x of [.066,.159])deckBox(belts,.018,.018,.073,x,y,z,anodized,.004);
      }
      const tag=deckPart('Etiqueta de resgate no costado',-.406,.648,.044,sled);tag.rotation.y=-Math.PI*.5;
      deckBox(tag,.488,.098,.014,0,0,0,blackRubber,.011);
      K.sign('RESCUE',.443,.069,0,0,.012,{parent:tag,color:'#f9ede1',font:'sans-serif',size:67});

      const aid=deckPart('Estojo rígido de primeiros socorros',13.0,0,-2.4,patrol);aid.rotation.y=-.24;
      const aidShell=K.mat(0xddd9d2,{roughness:.62,emissive:0x837775,emissiveIntensity:.27});
      deckBox(aid,.429,.274,.271,0,.155,0,aidShell,.031).name='Metade inferior do estojo';
      deckBox(aid,.432,.056,.273,0,.291,0,aidShell,.016).name='Tampa chanfrada do estojo';
      deckBox(aid,.431,.013,.276,0,.264,0,blackRubber,.005).name='Junta da tampa';
      for(const x of [-.146,.146]){
        deckBox(aid,.040,.059,.033,x,.259,.136,blackRubber,.008).name='Fecho frontal do estojo';
        deckBox(aid,.072,.023,.024,x,.271,-.139,anodized,.005).name='Dobradiça do estojo';
        deckBox(aid,.072,.031,.192,x,.022,0,blackRubber,.006);
      }
      K.add(solidCord([[-.071,.310,0],[-.071,.365,0],[0,.385,0],[.071,.365,0],[.071,.310,0]],.011,14,6),
        blackRubber,0,0,0,{parent:aid,cast:false}).name='Alça aberta de transporte';
      deckBox(aid,.052,.146,.010,0,.147,.143,plateMetal,.008);
      deckBox(aid,.146,.052,.010,0,.147,.145,plateMetal,.008);
      K.col(13.25,-2.75,14.5,.45);K.col(12.75,-2.6,13.25,-2.2);

      const table=deckPart('Bancada de comunicações da patrulha',13.6,0,1.5,patrol);
      deckBox(table,.821,.068,.616,0,.831,0,cedar,.024).name='Tampo com borda chanfrada';
      deckBox(table,.770,.093,.504,0,.750,0,darkFurniture,.013);
      const framing=[];
      for(const x of [-.337,.337])for(const z of [-.234,.234]){
        framing.push([deckBeam([x*.98,.016,z],[x,.777,z],.064,.080),0x555864]);
        framing.push([MIRA_BEVELED_PANEL(T,.087,.032,.097,.008).translate(x,.026,z),0x41444e]);
      }
      for(const x of [-.338,.338]){
        framing.push([deckBeam([x,.300,-.232],[x,.300,.232],.033,.035),0x555761]);
      }
      framing.push([deckBeam([-.333,.195,-.232],[.333,.195,-.232],.034,.034),0x555761]);
      deckJuntar(table,'Pés triangulados e sapatas da bancada',framing,screwSurface);

      const rig=deckPart('Rádio-base da patrulha',.039,.875,-.040,table);rig.rotation.y=-.23;
      const radioPaint=K.mat(0x4a535e,{roughness:.51,metalness:.32,emissive:0x363c51,emissiveIntensity:.27});
      deckBox(rig,.536,.224,.334,0,.123,0,radioPaint,.027).name='Gabinete chanfrado com tampa aparafusada';
      deckBox(rig,.492,.174,.040,0,.129,.168,blackRubber,.014).name='Frente do rádio-base';
      for(const x of [-.204,.204])for(const z of [-.100,.107]){
        deckBox(rig,.062,.015,.058,x,.012,z,blackRubber,.006);
        K.cyl(.008,.008,.005,anodized,x,.241,z,{parent:rig,cast:false},6);
      }
      const fins=[];
      for(let i=0;i<8;i++){
        const z=-.106+i*.011;
        fins.push([MIRA_BEVELED_PANEL(T,.333,.010,.005,.001).translate(0,.242,z),0x777e88]);
      }
      for(let i=0;i<7;i++){
        const x=-.201+i*.019;
        fins.push([MIRA_BEVELED_PANEL(T,.010,.044,.006,.002).translate(x,.160,.190),0x626674]);
      }
      deckJuntar(rig,'Aletas e grade do alto-falante',fins,screwSurface);
      deckBox(rig,.291,.090,.019,.086,.169,.190,anodized,.012).name='Moldura metálica do visor';
      const screenLight=K.glow(0x51ca94,1.18);
      deckBox(rig,.256,.067,.012,.086,.169,.201,screenLight,.007).name='Fundo iluminado do visor do rádio';
      const statusOK=K.sign('CH 07',.223,.049,.084,.167,.210,{parent:rig,color:'#e6fff1',bg:'#286146',size:74,font:'monospace'});
      statusOK.name='Visor CH 07';
      const statusAlarm=K.sign('ALERTE',.223,.049,.084,.167,.210,{parent:rig,color:'#fff4db',bg:'#913836',size:69,font:'monospace'});
      statusAlarm.name='Visor ALERTE';
      statusAlarm.material.emissive.setHex(0xba665a);
      statusAlarm.material.emissiveMap=statusAlarm.material.map;
      for(const [i,x] of [-.173,-.066,.053,.163].entries()){
        const large=i===0,r=large?.029:.018;
        K.cyl(r,r*1.08,.030,anodized,x,.073,.188,{parent:rig,rx:Math.PI*.5,cast:false},12);
        K.cyl(r*.76,r*.76,.014,blackRubber,x,.073,.209,{parent:rig,rx:Math.PI*.5,cast:false},12);
        deckBox(rig,.004,r*.70,.004,x,.079,.219,plateIvory,.001);
      }
      const led=K.sphere(.015,K.glow(0x55eea5,1.7),.212,.073,.210,{parent:rig,cast:false},10,6);
      const joint=deckPart('Dobradiça da antena articulada',.205,.225,-.061,rig);
      K.cyl(.031,.043,.049,anodized,0,.022,0,{parent:joint,cast:false},11);
      const aerial=deckPart('Antena telescópica com segmentos',0,.038,0,joint);
      for(const [i,[y,r,h]] of [[.124,.013,.253],[.354,.009,.237],[.568,.006,.224],[.780,.004,.232]].entries()){
        K.cyl(r,r*1.25,h,stainless,0,y,0,{parent:aerial,cast:false},8).name='Segmento telescópico '+(i+1);
      }
      const tip=K.sphere(.024,K.glow(0x55eea5,2.1),0,.905,0,{parent:aerial,cast:false},13,7);
      tip.name='Indicador de ponta da antena';
      const microphone=deckPart('Microfone de mão com cabo espiral',-.279,.899,.137,table);
      microphone.rotation.y=.225;
      deckBox(microphone,.152,.058,.117,0,.003,0,blackRubber,.021);
      deckBox(microphone,.113,.012,.100,0,.035,-.001,radioPaint,.009);
      for(let i=0;i<5;i++)deckBox(microphone,.082,.006,.005,0,.043,-.028+i*.011,blackRubber,.002);
      deckBox(microphone,.024,.037,.061,.079,.006,0,blackRubber,.007).name='Botão lateral do microfone';
      const microphonePlug=deckBox(microphone,.026,.031,.026,.024,.014,.063,anodized,.005);
      const receiverPlug=deckBox(rig,.029,.036,.024,-.212,.069,.197,anodized,.005);
      microphonePlug.name='Conector junto ao microfone';
      receiverPlug.name='Conector junto ao gabinete';
      table.updateWorldMatrix(true,true);
      const tablePoint=(part,offset)=>table.worldToLocal(part.localToWorld(new V3(...offset)));
      const cableLead=new T.CatmullRomCurve3([
        tablePoint(microphonePlug,[0,0,.012]),new V3(-.205,.918,.245),
        new V3(-.128,.928,.233),new V3(-.131,.931,.163),tablePoint(receiverPlug,[0,0,.012]),
      ]);
      const coil=Array.from({length:115},(_,i)=>{
        const u=i/114,p=cableLead.getPointAt(u),t=cableLead.getTangentAt(u);
        const a=u*16*Math.PI,r=.012*Math.min(1,u*15,(1-u)*15);
        return [p.x-t.z*r*Math.cos(a),p.y+r*Math.sin(a),p.z+t.x*r*Math.cos(a)];
      });
      K.add(solidCord(coil,.0045,114,5),blackRubber,0,0,0,{parent:table,cast:false}).name='Cabo espiral ligado ao rádio-base';
      const cup=deckPart('Caneca esmaltada da patrulha',.299,.868,.200,table);
      furnitureLathe('Caneca com borda e fundo interno',cup,[[0,.001],[.044,.001],[.050,.019],
        [.052,.105],[.049,.109],[.044,.103],[.044,.022],[0,.021]],plateIvory,0,0,0,20);
      K.torus(.031,.007,plateIvory,.059,.057,0,{parent:cup,cast:false},6,14);
      furnitureLathe('Aro escuro da caneca',cup,[[.052,.102],[.052,.111],[.044,.112],[.044,.106]],blackRubber,0,0,0,20);
      furnitureLathe('Café dentro da caneca',cup,[[0,.087],[.041,.087]],K.mat(0x413132,{side:T.DoubleSide,roughness:.47}),0,0,0,19);
      K.col(13.15,1.15,14.05,1.85);
      K.pool(13.2,-.8,2.2,0xffb040,.25);
      K.slot(11.6,-2.4,13.5,-1,'talk');K.slot(11.4,.8,13.5,.5,'talk');

      const nominal=new T.Color(0x51e2a0),alarm=new T.Color(0xff4d45);
      const amber=new T.Color(0xffaf42);
      const applyState=level=>{
        const active=level>=.38;
        statusOK.visible=!active;statusAlarm.visible=active;
        screenLight.color.copy(nominal).lerp(alarm,level).multiplyScalar(1.18);
        led.material.color.copy(nominal).lerp(alarm,level).multiplyScalar(1.6);
        tip.material.color.copy(nominal).lerp(alarm,level).multiplyScalar(1.62);
        beaconLight.color.copy(amber).lerp(alarm,level).multiplyScalar(2.40);
        dome.material.emissive.copy(amber).lerp(alarm,level);
        aura.material.color.copy(beaconLight.color).multiplyScalar(.36);
        aerial.rotation.z=.976*level;
      };
      animateSceneClue('radio',.93,applyState,(level,t)=>{
        spinner.rotation.y=t*(2.5+6.5*level);
        const pulse=.61+.39*Math.pow(Math.abs(Math.sin(spinner.rotation.y)),4);
        aura.material.opacity=pulse;
        statusAlarm.material.emissiveIntensity=.44+.31* Math.max(0,Math.sin(t*14));
        led.scale.setScalar(1+.09*level*Math.sin(t*14));
        tip.scale.setScalar(1+.11*level*Math.sin(t*14+.6));
      });
    }

    // ------------------------------------------------------------ teleférico: cabo contínuo, seis torres e dois terminais
    {
      const lift=deckPart('Teleférico Edelweiss',0,0,0,K.root);
      const terminalPoint=([x,z],offset)=>new V3(x,hgt(x,z)+offset,z);
      const base=terminalPoint(cableTerminals[0],10),summit=terminalPoint(cableTerminals[1],8.45);
      const forward=cableSpan,across=cableCross,run=cableRun,gauge=1.60,turn=Math.PI*gauge;
      const length=2*(run+turn),angle=Math.atan2(forward.x,forward.z);
      const anchors=[0,.12,.27,.42,.57,.72,.87,1];
      const crest=anchors.map(u=>{
        const p=base.clone().lerp(summit,u);
        return Math.max(p.y+3.1*Math.sin(u*Math.PI),heightOnSnow(p.x,p.z)+8.4);
      });
      crest[0]=base.y;crest[crest.length-1]=summit.y;
      const cableAt=(u,lane,p=new V3())=>{
        let i=0;
        while(i<anchors.length-2&&u>anchors[i+1])i++;
        const f=(u-anchors[i])/(anchors[i+1]-anchors[i]);
        const sag=.52+.16*Math.sin((i+.5)*Math.PI/anchors.length);
        p.lerpVectors(base,summit,u).addScaledVector(across,lane*gauge);
        p.y=T.MathUtils.lerp(crest[i],crest[i+1],f)-Math.sin(Math.PI*f)*sag;
        return p;
      };
      const route=(phase,p=new V3())=>{
        const d=((phase%1)+1)%1*length;
        if(d<run)return cableAt(d/run,-1,p);
        if(d<run+turn){
          const a=(d-run)/gauge;
          return p.copy(summit).addScaledVector(forward,Math.sin(a)*gauge).addScaledVector(across,-Math.cos(a)*gauge);
        }
        if(d<run*2+turn)return cableAt(1-(d-run-turn)/run,1,p);
        const a=(d-run*2-turn)/gauge;
        return p.copy(base).addScaledVector(forward,-Math.sin(a)*gauge).addScaledVector(across,Math.cos(a)*gauge);
      };
      class LiftRoute extends T.Curve {
        getPoint(u,p=new V3()){return route(u,p);}
      }
      const line=new LiftRoute();
      const cableColor=K.mat(0x3e4351,{roughness:.53,metalness:.66,emissive:0x3a445b,emissiveIntensity:.39});
      const rope=K.add(new T.TubeGeometry(line,468,.049,5,true),cableColor,0,0,0,{parent:lift,cast:false});
      rope.name='Cabo de aço contínuo e retorno nos terminais';
      const truss=K.vcol({roughness:.64,metalness:.59,emissive:0x3e4c60,emissiveIntensity:.30});
      const concrete=K.vcol({roughness:.91,emissive:0x535466,emissiveIntensity:.23});
      const columnPaint=K.mat(0x657784,{roughness:.55,metalness:.57,emissive:0x52647a,emissiveIntensity:.21});
      const pulleyRim=K.mat(0x9aa3a9,{roughness:.40,metalness:.57,emissive:0x5b6268,emissiveIntensity:.17});
      const safety=K.mat(0xc69448,{roughness:.67,metalness:.31,emissive:0x806141,emissiveIntensity:.25});
      const blocks=K.mat(0x898990,{roughness:.9,emissive:0x585460,emissiveIntensity:.23});
      const axleWheels=new T.TorusGeometry(.184,.036,5,16).rotateY(Math.PI*.5);
      for(const [index,u] of anchors.slice(1,-1).entries()){
        const p=cableAt(u,0);
        const tower=deckPart('Torre do teleférico '+(index+1),p.x,p.y,p.z,lift);
        tower.rotation.y=angle;
        const depth=p.y-heightOnSnow(p.x,p.z);
        const columns=[],footings=[],rungs=[],wheelFaces=[];
        for(const side of [-1,1]){
          const footX=side*.514;
          const gx=p.x+Math.cos(angle)*footX,gz=p.z-Math.sin(angle)*footX;
          const bed=heightOnSnow(gx,gz)-p.y;
          footings.push([MIRA_BEVELED_PANEL(T,.86,.69,1.11,.076).translate(footX,bed+.086,0),0x90909c]);
          footings.push([MIRA_BEVELED_PANEL(T,.52,.088,.62,.032).translate(footX,bed+.46,0),0x555b63]);
          columns.push([deckBeam([footX,bed+.43,0],[side*.249,-.28,0],.190,.303),0x73808c]);
          for(const x of [footX-.18,footX+.18])for(const z of [-.21,.21]){
            footings.push([new T.CylinderGeometry(.037,.039,.077,6).translate(x,bed+.493,z),0x535a66]);
          }
        }
        const span=depth-.65,steps=Math.max(4,Math.round(span/1.35));
        for(let i=0;i<steps;i++){
          const a=i/steps,b=(i+1)/steps;
          const y=-depth+.48+a*span,yn=-depth+.48+b*span;
          const w=T.MathUtils.lerp(.504,.249,a),wn=T.MathUtils.lerp(.504,.249,b);
          const sign=i%2?-1:1;
          for(const z of [-.129,.129]){
            columns.push([deckBeam([sign*w,y,z],[-sign*wn,yn,z],.062,.057),0x87949d]);
            columns.push([deckBeam([-w,y,z],[w,y,z],.052,.057),0x788793]);
          }
        }
        const rails=depth-.76;
        for(const s of [-1,1])rungs.push([deckBeam([s*.177,-rails,.219],[s*.177,.10,.219],.035,.039),0xb29b68]);
        for(let y=-rails+.18;y<.10;y+=.276){
          rungs.push([new T.BoxGeometry(.368,.023,.024).translate(0,y,.225),0xb29b68]);
        }
        deckJuntar(tower,'Sapatas e parafusos da torre',footings,concrete);
        deckJuntar(tower,'Pernas e contraventamentos em treliça',columns,truss);
        deckJuntar(tower,'Escada de manutenção da torre',rungs,truss);
        const crown=deckPart('Travessa e roldanas de guia',0,0,0,tower);
        deckBox(crown,4.36,.173,.352,0,-.448,0,columnPaint,.025).name='Travessa transversal de aço';
        deckBox(crown,.913,.395,.459,0,-.435,0,pulleyRim,.028);
        for(const lane of [-1,1]){
          const x=-lane*gauge;
          const cast=deckPart('Bateria de quatro roldanas',x,0,0,crown);
          deckBox(cast,.267,.112,1.921,0,-.428,0,columnPaint,.020);
          for(const z of [-.759,-.255,.255,.759]){
            const y=cableAt(u+z/run,lane).y-p.y-.202;
            K.add(axleWheels,pulleyRim,0,y,z,{parent:cast,cast:false}).name='Roldana com sulco de guia';
            K.cyl(.125,.125,.114,columnPaint,0,y,z,{parent:cast,rz:Math.PI*.5,cast:false},12);
            K.cyl(.045,.045,.153,safety,0,y,z,{parent:cast,rz:Math.PI*.5,cast:false},9);
            for(const x of [-.075,.075]){
              wheelFaces.push([deckBeam([cast.position.x+x,-.394,z],[cast.position.x+x,y,z],.033,.046),0x717d88]);
            }
          }
        }
        deckJuntar(tower,'Braçadeiras das roldanas',wheelFaces,truss);
        const flash=K.sphere(.089,K.glow(0xe6404c,1.75),0,.278,0,{parent:tower,cast:false},10,6);
        flash.name='Baliza da torre';
      }

      const glass=K.mat(0x9cb6c4,{roughness:.27,transparent:true,opacity:.33,depthWrite:false,metalness:.11,
        side:T.DoubleSide,emissive:0x576a80,emissiveIntensity:.29});
      const depotTrim=K.mat(0x4d5666,{roughness:.63,metalness:.35,emissive:0x535969,emissiveIntensity:.23});
      const lampWhite=K.mat(0xd9c29a,{roughness:.53,emissive:0xf2bb74,emissiveIntensity:.64});
      const terminal=(name,tag,p,upper)=>{
        const station=deckPart(name,p.x,p.y,p.z,lift);station.rotation.y=angle;
        const ht=p.y-heightOnSnow(p.x,p.z),slabY=-3.26;
        deckBox(station,7.42,Math.max(1.05,ht-2.68),7.53,0,-(3.26+ht)*.5+.12,0,blocks,.073).name='Base de concreto sob o terminal';
        deckBox(station,7.52,.262,7.62,0,slabY,0,depotTrim,.049).name='Plataforma de embarque do terminal';
        const bays=deckPart('Vãos abertos e guarda-corpos do terminal',0,0,0,station);
        const attachments=[];
        for(const side of [-1,1]){
          const x=side*3.28;
          for(const z of [-3.11,-1.55,0,1.55,3.11]){
            attachments.push([MIRA_BEVELED_PANEL(T,.232,4.94,.288,.031).translate(x,-.547,z),0x8b9299]);
          }
          for(const z of [-3.105,0,3.105])deckBox(bays,.182,1.03,1.41,x,-2.49,z,depotTrim,.014);
          for(const y of [-2.10,.915]){
            attachments.push([MIRA_BEVELED_PANEL(T,.115,.123,6.77,.016).translate(x,y,0),0x7d8793]);
          }
          for(const z of [-1.516,1.516]){
            K.add(new T.PlaneGeometry(1.238,1.54),glass,x,-1.178,z,{parent:bays,ry:Math.PI*.5,cast:false});
          }
          deckBox(bays,.113,.049,5.41,side*2.94,-.898,0,lampWhite,.012).name='Luz linear de embarque';
          for(const s of [-1,1]){
            const frame=deckPart('Placa do terminal de embarque',side*3.285,-1.85,s*2.14,bays);
            frame.rotation.y=side*Math.PI*.5;
            K.sign(tag,1.23,.243,0,0,.111,{parent:frame,color:'#f8ecda',bg:upper?'#405779':'#843848',size:56,font:'sans-serif'});
          }
        }
        deckJuntar(station,'Estrutura vazada do terminal',attachments,truss);
        const roof=deckPart('Cobertura com juntas e neve do terminal',0,1.63,0,station);
        for(const s of [-1,1]){
          const side=deckPart('Água inclinada do telhado',s*1.86,-.065,0,roof);side.rotation.z=-s*.135;
          deckBox(side,3.81,.147,7.88,0,0,0,depotTrim,.056);
          deckBox(side,3.87,.111,7.98,0,.097,0,snow,.044);
          const seams=[];
          for(let z=-3.85;z<4;z+=.78){
            seams.push([MIRA_BEVELED_PANEL(T,3.79,.046,.032,.008).translate(0,.074,z),0x737b8a]);
          }
          deckJuntar(side,'Nervuras da cobertura do terminal',seams,truss);
        }
        const wheel=deckPart('Polia de retorno com cubo do terminal',0,0,0,station);
        K.add(new T.TorusGeometry(1.59,.092,6,44).rotateX(Math.PI*.5),pulleyRim,0,-.085,0,{parent:wheel,cast:false})
          .name='Aro da polia de retorno';
        K.cyl(.219,.239,.226,pulleyRim,0,-.066,0,{parent:wheel,cast:false},22);
        const spokes=[];
        for(let i=0;i<9;i++){
          const a=i*Math.PI*2/9,x=Math.cos(a),z=Math.sin(a);
          spokes.push([deckBeam([x*.184,-.084,z*.184],[x*1.588,-.084,z*1.588],.062,.110),0x7f8b95]);
        }
        deckJuntar(wheel,'Nove raios da polia do terminal',spokes,truss);
        deckBox(station,6.86,.182,.281,0,.604,0,depotTrim,.025);
        routeStick(station,[0,.029,0],[0,.606,0],.096,.113,pulleyRim);
        K.tick((dt,t)=>{wheel.rotation.y=(upper?-1:1)*t*.54;});
      };
      terminal('Terminal inferior do teleférico','EDELWEISS',base,false);
      terminal('Terminal superior do teleférico','BERGSTATION',summit,true);
      // Cabines com piso, portas, bancos e haste de suspensão presa ao cabo.
      const cabGlass=K.mat(0xb3cfdb,{transparent:true,opacity:.39,depthWrite:false,roughness:.16,metalness:.12,
        side:T.DoubleSide,emissive:0x496b86,emissiveIntensity:.28});
      const cabBlack=K.mat(0x3b414e,{roughness:.78,emissive:0x303548,emissiveIntensity:.30});
      const softSeat=K.mat(0x4e6274,{roughness:.86,emissive:0x41586b,emissiveIntensity:.37});
      const edgeMetal=K.mat(0xa5a8ae,{metalness:.54,roughness:.45,emissive:0x5f697e,emissiveIntensity:.26});
      const edgePoints=[[-.63,.667],[.63,.667],[.832,.453],[.832,-.453],[.63,-.667],
        [-.63,-.667],[-.832,-.453],[-.832,.453]];
      const skin=(profile)=>{
        const p=[],uv=[],ids=[],count=edgePoints.length;
        for(const [j,[y,sx,sz]] of profile.entries())for(const [i,[x,z]] of edgePoints.entries()){
          p.push(x*sx,y,z*sz);uv.push(i/count,j/(profile.length-1));
          if(j<profile.length-1){
            const a=j*count+i,b=j*count+(i+1)%count;
            ids.push(a,b,a+count,b,b+count,a+count);
          }
        }
        const geo=new T.BufferGeometry();
        geo.setAttribute('position',new T.Float32BufferAttribute(p,3));geo.setAttribute('uv',new T.Float32BufferAttribute(uv,2));
        geo.setIndex(ids);geo.computeVertexNormals();return geo;
      };
      const paneGeo=skin([[-2.59,.993,.996],[-2.47,1.014,1.014],[-1.862,1.004,1.004],[-1.777,.990,.984]]);
      const skirtGeo=skin([[-2.992,.772,.744],[-2.931,.900,.852],[-2.811,1.02,1.03],
        [-2.606,1.02,1.026],[-2.558,.999,.996]]);
      const roofGeo=skin([[-1.807,1.003,1.003],[-1.759,1.018,1.028],[-1.630,1.006,.986],
        [-1.564,.932,.912],[-1.508,.708,.719],[-1.502,.003,.003]]);
      const baseGeo=skin([[-2.992,.001,.001],[-2.993,.775,.744]]);
      const outline=(y,s=1)=>edgePoints.map(([x,z])=>[s*x,y,s*z]);
      const rimGeo=solidCord(outline(-2.577,1.006),.024,39,5,true);
      const roofSeam=solidCord(outline(-1.791,1.012),.028,39,5,true);
      const cabins=[];
      const cabinFor=(i,paintHex)=>{
        const numeral=String(i+1).padStart(2,'0');
        const cabin=deckPart('Gôndola '+numeral,0,0,0,lift);
        cabin.userData.liftIndex=i;
        const shell=deckPart('Casco, vidros e portas da gôndola '+numeral,0,0,0,cabin);
        const coat=K.mat(paintHex,{roughness:.47,metalness:.21,emissive:paintHex,emissiveIntensity:.23});
        K.add(skirtGeo,coat,0,0,0,{parent:shell,cast:false}).name='Saia de chapa curva da gôndola';
        K.add(roofGeo,coat,0,0,0,{parent:shell,cast:false}).name='Cobertura curva da cabine';
        K.add(baseGeo,cabBlack,0,0,0,{parent:shell,cast:false}).name='Fundo fechado da cabine';
        K.add(paneGeo,cabGlass,0,0,0,{parent:shell,cast:false}).name='Vidros transparentes da gôndola';
        K.add(rimGeo,edgeMetal,0,0,0,{parent:shell,cast:false}).name='Guarnição do piso envidraçado';
        K.add(roofSeam,cabBlack,0,0,0,{parent:shell,cast:false}).name='Canaleta no perímetro do teto';
        const bars=[],floor=deckPart('Piso e assentos da gôndola '+numeral,0,0,0,cabin);
        deckBox(floor,1.438,.055,1.187,0,-2.797,0,cabBlack,.026);
        for(const [x,z] of edgePoints){
          bars.push([deckBeam([x*1.011,-2.58,z*1.011],[x*.997,-1.782,z*.998],.048,.055),0x647483]);
        }
        for(const s of [-1,1]){
          const doorZ=s*.684;
          bars.push([deckBeam([0,-2.789,doorZ],[0,-1.788,doorZ],.044,.042),0x64717b]);
          bars.push([new T.BoxGeometry(.513,.042,.048).translate(0,-2.721,doorZ),0x969fa5]);
          for(const x of [-.119,.119]){
            const doorHandle=solidCord([[x,-2.341,doorZ],[x,-2.314,doorZ+s*.043],[x,-2.208,doorZ+s*.043],
              [x,-2.184,doorZ]],.011,10,5);
            bars.push([doorHandle,0xa4a7ae]);
          }
          deckBox(floor,.225,.055,.983,s*.590,-2.574,0,softSeat,.026).name='Banco estofado da gôndola';
          deckBox(floor,.082,.211,.986,s*.701,-2.435,0,softSeat,.024);
          for(const z of [-.337,.337]){
            routeStick(floor,[s*.522,-2.772,z],[s*.575,-2.594,z],.026,.027,edgeMetal);
          }
          const id=K.sign(numeral,.236,.081,0,-2.698,s*.693,{parent:shell,ry:s>0?0:Math.PI,bg:'#414954',
            color:'#f9e9d1',size:76,font:'sans-serif'});
          id.name='Identificação da gôndola '+numeral;
        }
        deckJuntar(shell,'Batentes, soleiras e puxadores da gôndola',bars,truss);
        const arm=deckPart('Haste e pinça de suspensão '+numeral,0,0,0,cabin);
        const mount=solidCord([[0,-1.509,.042],[0,-1.481,.283],[0,-1.254,.378],[0,-.505,.296],[0,-.192,.158],[0,-.054,0]],
          .042,23,8);
        const mountMesh=K.add(mount,edgeMetal,0,0,0,{parent:arm,cast:false});
        mountMesh.name='Braço de suspensão dobrado';
        deckBox(arm,.341,.090,.351,0,-1.481,.044,edgeMetal,.029).name='Base de montagem sobre o teto';
        const grip=deckPart('Pinça assentada no cabo',0,0,0,arm);
        deckBox(grip,.169,.126,.323,0,.014,0,columnPaint,.019);
        for(const z of [-.121,.124]){
          K.cyl(.064,.064,.054,pulleyRim,0,.022,z,{parent:grip,rz:Math.PI*.5,cast:false},12);
        }
        const signal=K.glow(0xffca81,i===0?1.23:.92);
        const signalRim=K.add(roofSeam,signal,0,-.058,0,{parent:shell,cast:false});
        signalRim.name=i===0?'Faixa luminosa da gôndola da missão':'Faixa luminosa da cabine';
        for(const s of [-1,1]){
          deckBox(shell,1.17,.066,.031,0,-1.904,s*.688,signal,.006).name='Luz linear da gôndola';
          deckBox(shell,.034,.069,.753,s*.846,-1.899,0,signal,.006).name='Luz lateral da gôndola';
        }
        const glow=K.halo(0,-2.155,0,1.28,0xffca81,.035,cabin);
        glow.name='Brilho junto ao vidro da gôndola';
        cabins.push({cabin,signal,glow});
      };
      [0xbe3f51,0xc6c7cc,0x4f739a,0xad5260,0xc4c6c6,0x4c678d].forEach((color,i)=>cabinFor(i,color));
      const marked= cabins[0];
      const prev=new V3(),next=new V3();
      const driftCabins=t=>{
        for(const [i,c] of cabins.entries()){
          const f=.188+i/cabins.length+t*.0031;
          route(f,c.cabin.position);
          route(f-.00008,prev);route(f+.00008,next);
          const dx=next.x-prev.x,dz=next.z-prev.z;
          c.cabin.rotation.set(0,Math.atan2(dx,dz),0);
        }
      };
      driftCabins(0);
      K.tick((dt,t)=>driftCabins(t));
      // O emissor aponta para a própria cabine sinalizada durante toda a missão.
      const lx=2.4,ly=1.45,lz=9.3;
      const spot=deckPart('Holofote rastreador do teleférico',lx,0,lz);
      const tripod=deckPart('Tripé com sapatas e tirantes',0,0,0,spot);
      const housing=K.mat(0x525867,{roughness:.53,metalness:.51,emissive:0x535164,emissiveIntensity:.20});
      const feet=[],arms=[];
      for(let i=0;i<3;i++){
        const a=(i+.25)*Math.PI*2/3,x=Math.cos(a),z=Math.sin(a);
        feet.push([MIRA_BEVELED_PANEL(T,.196,.041,.154,.021)
          .rotateY(-a).translate(x*.305,.025,z*.305),0x626775]);
        arms.push([deckBeam([x*.307,.041,z*.307],[x*.092,1.237,z*.092],.053,.069),0x777881]);
        arms.push([deckBeam([x*.190,.673,z*.190],[0,.791,0],.021,.026),0x89828a]);
        K.cyl(.022,.024,.043,stainless,x*.305,.062,z*.305,{parent:tripod,cast:false},8);
      }
      deckJuntar(tripod,'Sapatas do holofote aparafusadas ao deck',feet,truss);
      deckJuntar(tripod,'Pernas e tirantes do tripé',arms,truss);
      furnitureLathe('Coluna regulável do holofote',tripod,[[0,.655],[.047,.655],[.050,.913],[.072,.932],
        [.065,1.024],[.045,1.044],[.044,1.329],[.095,1.331],[.097,1.383],[0,1.383]],housing,0,0,0,16);
      const bearing=deckPart('Junta do holofote que acompanha a cabine',0,ly,0,spot);
      K.sphere(.119,edgeMetal,0,0,0,{parent:bearing,cast:false},14,8);
      for(const s of [-1,1]){
        routeStick(bearing,[s*.064,-.027,0],[s*.256,.016,-.038],.023,.031,housing);
        K.cyl(.065,.062,.075,pulleyRim,s*.258,.016,-.041,{parent:bearing,rz:Math.PI*.5,cast:false},13);
      }
      const body=furnitureLathe('Carcaça do projetor com anel e tampa',bearing,[[0,-.211],[.107,-.212],[.157,-.180],
        [.200,-.103],[.206,.137],[.231,.188],[.233,.234],[.222,.270],[.198,.277]],housing,0,.016,-.038,26);
      body.rotation.x=Math.PI*.5;
      K.torus(.219,.024,K.brass,0,.016,.215,{parent:bearing,cast:false},6,28);
      const lensTint=K.glow(0x94a7bc,.71);
      const lens=K.cyl(.194,.189,.041,lensTint,0,.016,.231,{parent:bearing,rx:Math.PI*.5,cast:false},30);
      lens.name='Lente verde do holofote ativo';
      for(const x of [-.096,0,.096]){
        K.add(new T.CylinderGeometry(.0032,.0032,.344,6),edgeMetal,x,.015,.253,{parent:bearing,cast:false});
      }
      const cable=K.add(solidCord([[.025,1.240,.029],[.104,1.064,.028],[.072,.546,.017],[-.085,.207,.069],
        [-.226,.031,.153],[-.039,.021,.284],[.178,.018,.195]],.012,31,6),
        housing,0,0,0,{parent:spot,cast:false});
      cable.name='Conduíte até a base do tripé';
      K.colR(lx,lz,.38);

      const beamTexture=K.canvasTex(4,128,(g,w,h)=>{
        const gr=g.createLinearGradient(0,0,0,h);
        gr.addColorStop(0,'#383838');gr.addColorStop(.30,'#4c4c4c');gr.addColorStop(.76,'#666');gr.addColorStop(1,'#eee');
        g.fillStyle=gr;g.fillRect(0,0,w,h);
      });
      beamTexture.encoding=T.LinearEncoding;
      const beamMaterial=new T.MeshBasicMaterial({color:new T.Color(0x72ffb7).multiplyScalar(.45),
        alphaMap:beamTexture,transparent:true,blending:T.AdditiveBlending,depthWrite:false,side:T.DoubleSide,toneMapped:false});
      const beamGeometry=new T.CylinderGeometry(1.47,.171,1,20,1,true).rotateX(Math.PI*.5).translate(0,0,.5);
      const beam=K.add(beamGeometry,beamMaterial,0,.016,.256,{parent:bearing,cast:false});
      beam.name='Facho volumétrico que acompanha a gôndola';
      const white=new T.Color(0x94a7bc),green=new T.Color(0x4de28f);
      const amber=new T.Color(0xffca81),signalGreen=new T.Color(0x1fc55a);
      const direction=new V3(),source=new V3(lx,ly,lz),axis=new V3(0,0,1),cabLightHeight=new V3(0,-2.025,0);
      const aim=()=>{
        direction.copy(marked.cabin.position).add(cabLightHeight).sub(source);
        const dist=direction.length();
        bearing.quaternion.setFromUnitVectors(axis,direction.multiplyScalar(1/dist));
        beam.scale.z=dist-.255;
      };
      aim();
      animateSceneClue('gondola',1.13,level=>{
        lensTint.color.copy(white).lerp(green,level).multiplyScalar(.71+1.04*level);
        marked.signal.color.copy(amber).lerp(signalGreen,level).multiplyScalar(1.23+.47*level);
        marked.glow.material.color.copy(amber).lerp(signalGreen,level).multiplyScalar(.035+.205*level);
        beam.visible=level>0;
        beamMaterial.opacity=level*(.80+.20*Math.cos((1-level)*Math.PI*6)*Math.sin(level*Math.PI));
      },()=>aim());
    }

    // ------------------------------------------------------------ estação de observação na encosta de Muottas
    {
      const sx=4,sy=12,sz=46;
      const station=deckPart('Estação de observação de Muottas',sx,sy,sz,K.root);
      const darkStone=K.mat(0x656475,{roughness:.96,emissive:0x4a4861,emissiveIntensity:.27});
      const wallMat=K.texMat(stoneTex,{vertexColors:true,relief:.29,roughness:.90,
        emissive:0x52526a,emissiveIntensity:.24});
      const powder=K.vcol({roughness:.94,emissive:0x495b84,emissiveIntensity:.35});
      const fascia=K.mat(0x50566b,{roughness:.62,metalness:.27,emissive:0x44475b,emissiveIntensity:.23});
      const pine=K.texMat(woodGrain,{vertexColors:true,relief:.23,roughness:.88,emissive:0x735642,emissiveIntensity:.24});
      const faceHeight=11.95,frontZ=.034,backZ=6.96;
      const baseLevel=Math.min(...[-4.98,0,4.98].flatMap(dx=>[0,backZ].map(dz=>heightOnSnow(sx+dx,sz+dz))))-.28;
      deckBox(station,9.91,faceHeight-baseLevel,7.10,0,(faceHeight+baseLevel)*.5-sy,3.5,darkStone,.099)
        .name='Fundação de pedra apoiada na encosta';
      const masonry=[];
      for(let row=0,y=faceHeight-.26;y>baseLevel;y-=.439,row++){
        const hue=[0xa3a0a7,0x9b98a2,0xaba6a9,0x9894a1];
        for(let i=0;i<11;i++){
          const from=-4.96+i*.926+(row%2)*.449,to=Math.min(4.96,from+.9);
          if(to-from<.23)continue;
          masonry.push([MIRA_BEVELED_PANEL(T,to-from,.407,.146,.035).translate((from+to)*.5,y-sy,frontZ-.057),hue[(i+row)%4]]);
        }
        for(const s of [-1,1])for(let i=0;i<7;i++){
          const z=.412+i*1.012+(row%2)*.33;
          masonry.push([MIRA_BEVELED_PANEL(T,Math.min(1.0,backZ-z+.43),.407,.14,.033).rotateY(s*Math.PI*.5)
            .translate(s*4.964,y-sy,z),hue[(row+i+s+4)%4]]);
        }
      }
      deckJuntar(station,'Alvenaria com juntas nas fachadas da estação',masonry,wallMat,[.59,.47,1.25,.18]);
      deckBox(station,10.08,.239,7.22,0,-.035,3.51,fascia,.055).name='Cornija da plataforma da estação';
      const portals=deckPart('Fachada envidraçada e passadiço',0,0,2.88,station);
      const boards=[],uprights=[];
      const postTop=x=>2.245-Math.tan(.171)*(Math.abs(x)-2.477)-.080;
      const facadePost=(x,z,w,d)=>{
        const height=postTop(x);
        return MIRA_BEVELED_PANEL(T,w,height,d,.027).translate(x,height*.5,z);
      };
      for(const s of [-1,1]){
        for(let j=0;j<9;j++){
          const y=.156+j*.185;
          boards.push([MIRA_BEVELED_PANEL(T,3.02,.176,.103,.013).translate(s*3.45,y,-2.827),0xb29682]);
          for(const z of [-1.88,-.466,.958,2.39]){
            boards.push([MIRA_BEVELED_PANEL(T,1.405,.174,.12,.013).rotateY(s*Math.PI*.5)
              .translate(s*4.807,y,z),0xa88f80]);
          }
        }
        for(const x of [s*1.903,s*3.07,s*4.77]){
          uprights.push([facadePost(x,-2.865,.196,.193),0x848a90]);
        }
        for(const z of [-2.72,-.75,1.27,2.82]){
          uprights.push([facadePost(s*4.80,z,.173,.178),0x848a90]);
        }
      }
      deckJuntar(portals,'Réguas de fachada com madeira exposta',boards,pine,[.61,.74,1.61,.21]);
      deckJuntar(portals,'Montantes e suportes em aço',uprights,K.vcol({roughness:.61,metalness:.40,emissive:0x555d6c,emissiveIntensity:.29}));
      const glass=K.mat(0xb5c4d3,{transparent:true,opacity:.34,depthWrite:false,roughness:.23,metalness:.09,side:T.DoubleSide,
        emissive:0x8d6d55,emissiveIntensity:.24});
      for(const s of [-1,1]){
        const frame=deckPart('Caixilho lateral com iluminação interna',s*3.638,1.244,-2.938,portals);
        deckBox(frame,1.75,1.23,.097,0,0,0,fascia,.039);
        deckBox(frame,1.62,1.097,.051,0,0,-.052,darkStone,.014);
        for(const x of [-.395,.395]){
          deckBox(frame,.753,1.018,.033,x,0,-.081,K.mat(0xad8972,{roughness:.57,emissive:0xe1a777,emissiveIntensity:.56}),.006);
          deckBox(frame,.746,1.015,.029,x,0,-.105,glass,.016);
        }
        deckBox(frame,.041,1.104,.032,0,0,-.125,fascia,.005);
        deckBox(frame,1.76,.082,.193,0,-.627,-.058,fascia,.016);
      }
      const aperture=deckPart('Vão da estação alinhado à luneta',0,0,0,station);
      deckBox(aperture,3.794,.255,.558,0,.046,-.329,fascia,.039).name='Friso externo abaixo da abertura';
      deckBox(aperture,4.119,.143,.803,0,2.281,-.191,fascia,.043).name='Travessa acima da abertura';
      for(const s of [-1,1]){
        deckBox(aperture,.223,2.04,.417,s*1.958,1.255,-.262,fascia,.023).name='Ombreira do vão externo';
        routeStick(aperture,[s*1.941,.380,.161],[s*2.285,.143,.682],.022,.026,stainless);
      }
      const slate=K.mat(0x5a6579,{roughness:.74,metalness:.24,emissive:0x4b586f,emissiveIntensity:.26});
      const roof=deckPart('Cobertura da estação com duas águas e neve',0,2.38,3.33,station);
      const roofTrim=[];
      for(const s of [-1,1]){
        const r=deckPart('Água de zinco da estação',s*2.477,-.135,0,roof);
        r.rotation.z=-s*.171;
        deckBox(r,5.10,.141,8.08,0,0,0,slate,.061);
        deckBox(r,5.19,.091,8.15,0,.105,0,snow,.040);
        for(let z=-3.74;z<3.90;z+=.61)deckBox(r,5.04,.021,.027,0,.093,z,slate,.005);
        roofTrim.push([MIRA_BEVELED_PANEL(T,.131,.132,8.19,.027).translate(s*4.96,-.532,0),0x646a7b]);
      }
      deckJuntar(roof,'Calhas e arremates de zinco',roofTrim,K.vcol({roughness:.62,metalness:.38,emissive:0x4b5468,emissiveIntensity:.29}));
      const plaque=deckPart('Letreiro Muottas em metal e esmalte',0,-1.555,-.158,station);
      deckBox(plaque,3.489,.603,.098,0,0,0,fascia,.027);
      K.sign('MUOTTAS',3.183,.432,0,0,-.059,{parent:plaque,ry:Math.PI,neon:true,color:'#ffba8e',k:.94,size:77,font:'sans-serif'});
      for(const x of [-1.577,1.577]){
        K.cyl(.029,.029,.027,stainless,x,0,-.062,{parent:plaque,rx:Math.PI*.5,cast:false},8);
      }

      const ret=deckPart('Mecanismo de retorno atrás da estação',0,0,4.65,station);
      const drive=deckPart('Polia motriz raiada da estação de observação',0,1.13,.162,ret);
      K.add(new T.TorusGeometry(1.657,.113,8,50).rotateX(Math.PI*.5),stainless,0,0,0,{parent:drive,cast:false})
        .name='Polia de retorno da encosta';
      K.cyl(.263,.287,.281,fascia,0,0,0,{parent:drive,cast:false},22);
      for(let i=0;i<10;i++){
        const a=i*Math.PI/5;
        routeStick(drive,[.22*Math.sin(a),0,.22*Math.cos(a)],[1.647*Math.sin(a),0,1.647*Math.cos(a)],
          .050,.068,fascia);
      }
      K.tick((dt,t)=>drive.rotation.y=-.48*t);
      const guideTo=new V3(39,39,105),begin=new V3(sx,13.21,sz+4.81);
      const runner=deckPart('Dois cabos de retorno sobre a encosta',0,0,0,K.root);
      for(const s of [-1,1]){
        const points=Array.from({length:31},(_,k)=>{
          const u=k/30,p=begin.clone().lerp(guideTo,u);
          p.x+=s*1.65;p.y-=Math.sin(u*Math.PI)*1.12;
          return p.toArray();
        });
        K.add(solidCord(points,.045,78,5),slate,0,0,0,{parent:runner,cast:false}).name='Cabo metálico a jusante da estação';
      }
      for(const u of [.35,.68]){
        const p=begin.clone().lerp(guideTo,u);p.y-=Math.sin(u*Math.PI)*1.12;
        const y=heightOnSnow(p.x,p.z);
        const pole=deckPart('Torre de apoio na encosta do mirante',p.x,y,p.z,runner);
        const hh=p.y-y;
        deckBox(pole,.907,.61,.90,0,.247,0,darkStone,.085);
        for(const s of [-1,1])routeStick(pole,[s*.275,.50,0],[s*.191,hh-.205,0],.073,.062,fascia);
        deckBox(pole,3.65,.183,.375,0,hh-.344,0,fascia,.031);
        for(const s of [-1,1]){
          K.torus(.161,.039,stainless,s*1.65,hh-.176,.01,{parent:pole,ry:Math.PI*.5,cast:false},5,13);
        }
      }
    }

    // ------------------------------------------------------------ aquecedores do deck, barris e mesa de Jass
    const terraceService=deckPart('Mobiliário de serviço no deck');
    const beatenSteel=K.mat(0x777780,{roughness:.44,metalness:.63,emissive:0x433c3e,emissiveIntensity:.28});
    const heaterGrille=K.mat(0x80665a,{roughness:.60,metalness:.58,emissive:0x573736,emissiveIntensity:.31});
    const heaterGlow=K.mat(0xd15a32,{roughness:.59,emissive:0xff631b,emissiveIntensity:1.47});
    for(const [i,[x,z]] of [[3.8,2.4],[-3.3,2.9],[10.2,2.2],[-5,-3.4]].entries()){
      const heater=deckPart('Aquecedor de terraço '+(i+1),x,0,z,terraceService);
      furnitureLathe('Base com plinto e tampa',heater,[[0,0],[.241,0],[.253,.021],[.251,.051],[.219,.081],
        [.213,.136],[.183,.158],[.174,.176],[.099,.182],[0,.180]],metalFurniture,0,0,0,26);
      furnitureLathe('Coluna de aço e luvas',heater,[[.052,.161],[.061,.197],[.051,.238],[.035,.274],
        [.033,1.439],[.047,1.452],[.047,1.620],[.034,1.662],[.036,1.839],[.082,1.873],[0,1.884]],
        beatenSteel,0,0,0,18);
      const controls=deckPart('Seletor e placa do aquecedor',0,1.55,.061,heater);
      deckBox(controls,.108,.126,.052,0,0,-.002,K.iron,.011);
      K.cyl(.025,.027,.027,metalFurniture,0,.007,.034,{parent:controls,rx:Math.PI*.5,cast:false},12);
      K.box(.008,.020,.008,ivoryFurniture,0,.016,.050,{parent:controls,rz:-.41,cast:false});
      K.sphere(.008,K.glow(0xff9a47,1.17),.026,-.029,.030,{parent:controls,cast:false},6,5);
      const head=deckPart('Refletor e proteção do aquecedor',0,1.89,0,heater);
      furnitureLathe('Refletor de chapa com lábio curvo',head,[[.047,.429],[.110,.427],[.147,.405],[.263,.364],
        [.406,.329],[.463,.328],[.473,.341],[.454,.359],[.415,.359],[.271,.390],[.156,.433],[.064,.459],[0,.462]],
        beatenSteel,0,0,0,34);
      furnitureLathe('Emissor cerâmico incandescente',head,[[.082,.045],[.093,.060],[.098,.096],
        [.096,.282],[.089,.308],[.075,.320],[0,.321]],heaterGlow,0,0,0,24);
      const grille=[];
      for(let k=0;k<20;k++){
        const a=k*Math.PI/10,x=Math.cos(a),z=Math.sin(a);
        grille.push([deckBeam([x*.117,.034,z*.117],[x*.125,.326,z*.125],.012,.012),
          k%3?0x80645c:0x9c7c65]);
      }
      for(const y of [.036,.119,.237,.326]){
        grille.push([new T.TorusGeometry(.125,.009,6,25).rotateX(Math.PI*.5).translate(0,y,0),0x80675e]);
      }
      deckJuntar(head,'Gaiola vazada diante do emissor',grille,feltFurniture);
      K.cyl(.107,.122,.036,heaterGrille,0,.018,0,{parent:head,cast:false},18);
      K.cyl(.106,.127,.037,heaterGrille,0,.337,0,{parent:head,cast:false},18);
      K.pool(x,z,2,0xff7a30,.35);
      K.colR(x,z,.25);
    }
    K.tick((dt,t)=>{heaterGlow.emissiveIntensity=1.42+Math.sin(t*9.4)*.082+Math.sin(t*16.3)*.055;});

    const candleShade=K.mat(0xe5b575,{transparent:true,opacity:.32,depthWrite:false,roughness:.32,
      emissive:0xcc7637,emissiveIntensity:.44});
    const lanternFurniture=(owner,x,y,z)=>{
      const lantern=deckPart('Lanterna de mesa com vidro',x,y,z,owner);
      deckBox(lantern,.124,.029,.125,0,.013,0,metalFurniture,.006);
      for(const a of [-1,1])for(const b of [-1,1]){
        deckBox(lantern,.010,.149,.010,.050*a,.100,.050*b,K.iron,.003);
      }
      K.box(.097,.115,.096,candleShade,0,.102,0,{parent:lantern,cast:false});
      K.cyl(.044,.090,.052,metalFurniture,0,.193,0,{parent:lantern,ry:Math.PI*.25,cast:false},4);
      K.torus(.022,.005,K.iron,0,.235,0,{parent:lantern,cast:false},5,10);
      K.cyl(.024,.025,.067,M.candle,0,.066,0,{parent:lantern,cast:false},9);
      const glow=K.flame(0,.106,0,.015,0xff9c4d,lantern);
      glow.material.color.setRGB(1.42,.79,.23);
      return lantern;
    };
    const barrels=[[5.6,4.6,3],[8.6,3.4,3],[2,5.4,3],[-1.4,4.6,3],[9.8,6.8,2]];
    const bands=K.mat(0x57565a,{roughness:.60,metalness:.63,emissive:0x4c4543,emissiveIntensity:.29});
    const barrelShape=[[.317,.025],[.332,.125],[.353,.274],[.371,.493],[.368,.582],[.354,.725],[.333,.901],[.319,.979]];
    for(const [i,[x,z,slots]] of barrels.entries()){
      const table=deckPart('Mesa de barril '+(i+1),x,0,z,terraceService);
      furnitureLathe('Base apoiada no deck',table,[[0,0],[.303,0],[.319,.015],[.322,.064],[.314,.077]],bands,0,0,0,29);
      furnitureLathe('Corpo escuro atrás das juntas',table,barrelShape.map(([r,y])=>[r-.012,y]),darkFurniture,0,0,0,28);
      const staveStock=[];
      for(let j=0;j<20;j++){
        const theta=j*2*Math.PI/20,angularWidth=Math.PI/10-.013;
        const geo=new T.LatheGeometry(barrelShape.map(p=>new T.Vector2(...p)),4,theta-angularWidth*.5,angularWidth);
        staveStock.push([geo,[0xa87b5e,0xb58665,0x9b6a51,0xaa795c,0x90694e][(j+i*2)%5]]);
      }
      deckJuntar(table,'Vinte aduelas convexas de carvalho',staveStock,plankSurface,[.64,.93,.89,.09]);
      const bolts=[];
      for(const [y,r] of [[.123,.336],[.239,.353],[.759,.354],[.892,.337]]){
        furnitureLathe('Aro metálico com relevo',table,[[r-.006,y-.025],[r+.008,y-.020],[r+.009,y+.018],[r-.004,y+.024]],
          bands,0,0,0,32);
        for(let k=0;k<7;k++){
          const a=Math.PI*2*k/7+.17*Math.sin(y*4),p=r+.009;
          bolts.push([new T.SphereGeometry(.008,6,4).scale(1,.86,1).translate(p*Math.cos(a),y,p*Math.sin(a)),0x796d69]);
        }
      }
      deckJuntar(table,'Rebites nas cintas do barril',bolts,screwSurface);
      furnitureLathe('Tampo com aro e bordo',table,[[0,.964],[.329,.964],[.350,.983],[.350,1.021],[.336,1.038],
        [0,1.038]],oakFurniture,0,0,0,32);
      const lid=[];
      for(let k=-3;k<=3;k++){
        const z=k*.089,half=Math.sqrt(Math.max(0,.332**2-(Math.abs(z)+.040)**2));
        lid.push([MIRA_BEVELED_PANEL(T,2*half,.015,.086,.007).translate(0,1.032,z),
          [0xb0825e,0x9d7153,0xad805f][(k+6+i)%3]]);
      }
      deckJuntar(table,'Sete réguas do tampo',lid,plankSurface,[.5,.06,0,1.42]);
      for(let k=0;k<3;k++){
        const a=k*2.1+R();
        mug(table,'Caneca '+(k+1),Math.cos(a)*.193,1.042,Math.sin(a)*.193,a,(k+i)%3);
      }
      lanternFurniture(table,0,1.04,0);
      K.colR(x,z,.38);
      K.ringSlots(x,z,slots,.8,'talk',0,R()*2);
    }

    const jass=deckPart('Mesa de Jass com cartas suíças',-6,0,-1.2,terraceService);
    furnitureLathe('Orla torneada do tampo de Jass',jass,[[0,.692],[.534,.692],[.574,.704],[.598,.729],
      [.597,.758],[.579,.776],[.520,.778],[0,.762]],oakFurniture,0,0,0,36);
    const felt=K.mat(0x3d584e,{roughness:.94,emissive:0x384c46,emissiveIntensity:.32});
    K.cyl(.518,.521,.018,felt,0,.769,0,{parent:jass,cast:false},38).name='Feltro verde assentado na orla';
    const legs=[];
    for(let k=0;k<4;k++){
      const a=.49+k*Math.PI*.5,ca=Math.cos(a),sa=Math.sin(a);
      legs.push([deckBeam([ca*.356,0,sa*.356],[ca*.268,.691,sa*.268],.090,.094),0x7a5240]);
      legs.push([deckBeam([ca*.349,.132,sa*.349],[0,.222,0],.058,.063),0x885a46]);
    }
    deckJuntar(jass,'Quatro pés e travessas em cruz',legs,plankSurface,[.5,.39,.62,.041]);
    K.colR(-6,-1.2,.48);
    lanternFurniture(jass,.384,.779,-.109);
    const cards=deckPart('Doze cartas ilustradas dos quatro naipes',0,.782,0,jass);
    const cardMap=K.canvasTex(512,576,(ctx,w,h)=>{
      const width=w/4,height=h/3;
      const suit=(kind,x,y,r)=>{
        ctx.save();ctx.translate(x,y);
        ctx.lineWidth=Math.max(1,.138*r);
        if(kind===0){
          ctx.fillStyle='#ab403b';
          for(let k=0;k<5;k++){
            const t=k*2*Math.PI/5;
            ctx.beginPath();ctx.ellipse(.37*r*Math.cos(t),.37*r*Math.sin(t),.52*r,.41*r,t,0,Math.PI*2);
            ctx.fill();
          }
          ctx.fillStyle='#d29359';ctx.beginPath();ctx.arc(0,0,.31*r,0,Math.PI*2);ctx.fill();
        }else if(kind===1){
          ctx.fillStyle='#a66c33';ctx.beginPath();ctx.ellipse(0,.14*r,.68*r,.83*r,0,0,Math.PI*2);ctx.fill();
          ctx.fillStyle='#5c4835';ctx.beginPath();ctx.ellipse(0,-.37*r,.73*r,.45*r,0,0,Math.PI*2);ctx.fill();
          ctx.strokeStyle='#6d593a';ctx.beginPath();ctx.moveTo(0,-.67*r);ctx.lineTo(.18*r,-1.05*r);ctx.stroke();
        }else if(kind===2){
          ctx.fillStyle='#a7773e';ctx.beginPath();ctx.moveTo(-.86*r,.58*r);
          ctx.quadraticCurveTo(-.47*r,.21*r,-.54*r,-.26*r);
          ctx.quadraticCurveTo(0,-1.29*r,.54*r,-.26*r);
          ctx.quadraticCurveTo(.47*r,.21*r,.86*r,.58*r);ctx.closePath();ctx.fill();
          ctx.fillStyle='#634c3e';ctx.beginPath();ctx.arc(0,.64*r,.22*r,0,Math.PI*2);ctx.fill();
        }else{
          ctx.fillStyle='#526249';ctx.beginPath();ctx.moveTo(-.70*r,-.81*r);ctx.lineTo(.70*r,-.81*r);ctx.lineTo(.54*r,.36*r);
          ctx.quadraticCurveTo(0,1.06*r,-.54*r,.36*r);ctx.closePath();ctx.fill();
          ctx.strokeStyle='#e0be7c';ctx.beginPath();ctx.moveTo(-.52*r,.18*r);ctx.lineTo(.45*r,-.52*r);ctx.stroke();
        }
        ctx.restore();
      };
      const ranks=['6','7','8','9','B','A','6','7','8','9','B','A'];
      for(let i=0;i<12;i++){
        const col=i%4,row=Math.floor(i/4),x=col*width,y=row*height,kind=i%4;
        ctx.save();ctx.translate(x,y);
        ctx.fillStyle='#e8dcc0';ctx.fillRect(0,0,width,height);
        ctx.strokeStyle='#977957';ctx.lineWidth=2;
        ctx.strokeRect(8,8,width-16,height-16);
        ctx.strokeStyle='#c3a885';ctx.lineWidth=1;
        ctx.strokeRect(13,13,width-26,height-26);
        ctx.fillStyle=kind===0?'#9f3f3e':'#504637';
        ctx.font='bold 24px Georgia';ctx.textAlign='center';ctx.textBaseline='middle';
        ctx.fillText(ranks[i],23,26);
        ctx.save();ctx.translate(width,height);ctx.rotate(Math.PI);ctx.fillText(ranks[i],23,26);ctx.restore();
        if(i%4===0||i===11){
          suit(kind,width*.5,height*.5,31);
        }else{
          suit(kind,width*.37,height*.335,15);suit(kind,width*.63,height*.64,15);
          suit(kind,width*.63,height*.335,14);suit(kind,width*.37,height*.64,14);
          if(i%3!==0)suit(kind,width*.5,height*.49,13);
        }
        ctx.restore();
      }
    });
    const ink=K.texMat(cardMap,{roughness:.83,emissive:0x69563d,emissiveIntensity:.28});
    const cardLayer=[];
    for(let i=0;i<12;i++){
      const k=i%3,side=Math.floor(i/3),a=side*Math.PI*.5+.36,c=Math.cos(a),s=Math.sin(a);
      const x=c*(.194+k*.034)-s*(k-1)*.046,z=s*(.194+k*.034)+c*(k-1)*.046;
      const h=.005+(i%3)*.0024,tilt=.48-a+(k-1)*.27;
      const card=MIRA_BEVELED_PANEL(T,.067,.004,.102,.0006).rotateY(tilt).translate(x,h,z);
      cardLayer.push([card,0xcdbda5]);
      const face=new T.PlaneGeometry(.066,.101).rotateX(-Math.PI*.5).rotateY(tilt);
      const uv=face.attributes.uv,col=i%4,row=Math.floor(i/4);
      for(let j=0;j<uv.count;j++){
        uv.setXY(j,(col+uv.getX(j))/4,1-(row+1-uv.getY(j))/3);
      }
      K.add(face,ink,x,h+.0026,z,{parent:cards,cast:false}).name='Face ilustrada '+(i+1);
    }
    deckJuntar(cards,'Corpos de cartolina com espessura',cardLayer,feltFurniture);
    const writing=deckPart('Ardósia de pontuação e giz',-.196,.778,.004,jass);
    writing.rotation.y=-.20;
    deckBox(writing,.190,.025,.131,0,.012,0,darkFurniture,.006);
    const slateMat=K.mat(0x363d45,{roughness:.87,emissive:0x414044,emissiveIntensity:.28});
    deckBox(writing,.169,.008,.112,0,.025,0,slateMat,.005);
    for(const s of [-1,1]){
      for(let k=0;k<4;k++){
        const x=s*.049+(k-1.5)*.010;
        K.box(.0028,.002,.029,ivoryFurniture,x,.030,s*.011,{parent:writing,cast:false});
      }
    }
    K.box(.046,.002,.004,ivoryFurniture,-.047,.031,.010,{parent:writing,ry:.42,cast:false});
    const chalk=K.cyl(.004,.006,.048,ivoryFurniture,.050,.038,.041,{parent:writing,rz:Math.PI*.5,cast:false},7);
    chalk.rotation.y=.19;
    const caseStack=deckPart('Estojo e cartas viradas',-.046,.777,-.373,jass);
    caseStack.rotation.y=.38;
    deckBox(caseStack,.099,.017,.142,0,.011,0,darkFurniture,.007);
    for(let k=0;k<9;k++){
      deckBox(caseStack,.070,.0024,.098,.004*Math.sin(k*.76),.022+k*.0025,.002*Math.sin(k*1.3),ivoryFurniture,.0004);
    }
    deckBox(caseStack,.071,.0029,.100,0,.046,0,K.mat(0x85464c,{roughness:.74,emissive:0x583738,emissiveIntensity:.24}),.001);
    const seats=deckPart('Quatro cadeiras da mesa de Jass',0,0,0,jass);
    for(let k=0;k<4;k++){
      const a=k*Math.PI*.5+.40,ca=Math.cos(a),sa=Math.sin(a);
      const chair=deckPart('Cadeira de madeira '+(k+1),ca*.95,0,sa*.95,seats);
      chair.rotation.y=Math.atan2(-ca,-sa);
      const stock=[];
      for(const x of [-.172,.172]){
        stock.push([deckBeam([x*1.16,0,.193],[x,.436,.156],.041,.045),0x77533c]);
        stock.push([deckBeam([x*1.18,0,-.193],[x,.906,-.223],.042,.046),0x885c43]);
        stock.push([deckBeam([x,.158,-.180],[x,.158,.179],.028,.026),0x755442]);
      }
      for(const y of [.165,.383])stock.push([deckBeam([-.173,y,.164],[.173,y,.164],.037,.032),0x805a43]);
      deckJuntar(chair,'Pés, apoios e travessas em madeira',stock,plankSurface,[.59,.52,.63,.072]);
      deckBox(chair,.426,.081,.419,0,.431,-.002,darkFurniture,.021);
      const cushion=deckBox(chair,.389,.044,.373,0,.489,.002,throwMat,.021);
      cushion.name='Assento acolchoado em xadrez';
      for(const [y,w,h,d] of [[.879,.412,.088,.064],[.652,.377,.056,.047]]){
        deckBox(chair,w,h,d,0,y,-.220,oakFurniture,.015);
      }
      for(const x of [-.112,0,.112]){
        const slat=deckBox(chair,.051,.197,.035,x,.756,-.215,oakFurniture,.008);
        slat.rotation.x=-.061;
      }
      K.slot(-6+ca*.9,-1.2+sa*.9,-6,-1.2,'cards');
    }

    // ------------------------------------------------------------ varais ligados à sacada e aos postes do deck
    const garlands=deckPart('Varais de luz entre a sacada e o deck');
    const wires=[[-3.6,-7.0],[-1.2,-.5],[1.2,4.0],[3.6,9.0]];
    const cableMat=K.mat(0x352c2d,{roughness:.87,emissive:0x382521,emissiveIntensity:.24});
    const bulbMat=K.mat(0xf9c987,{roughness:.43,metalness:.03,emissive:0xffac53,emissiveIntensity:1.05});
    const bulb=new T.LatheGeometry([[0,-.077],[.048,-.073],[.067,-.045],[.071,-.013],
      [.064,.021],[.039,.055],[.030,.065],[0,.071]].map(p=>new T.Vector2(...p)),12);
    const socket=new T.CylinderGeometry(.033,.041,.061,8,1);
    for(const [index,[x0,x1]] of wires.entries()){
      const g=deckPart('Varal '+(index+1),0,0,0,garlands);
      const a=[x0,3.766,-8.951],b=[x1,2.558,9.75];
      const place=u=>a.map((v,i)=>T.MathUtils.lerp(v,b[i],u)-(i===1?.89*Math.sin(u*Math.PI):0));
      const pieces=Array.from({length:49},(_,i)=>new V3(...place(i/48)));
      const cable=new T.CatmullRomCurve3(pieces);
      K.add(new T.TubeGeometry(cable,64,.0125,6,false),cableMat,0,0,0,{parent:g,cast:false}).name='Cabo curvo preso aos apoios';
      const fittings=[],mounts=[],lampSites=[];
      for(let i=1;i<22;i++){
        const [x,y,z]=place(i/22);
        fittings.push([x,y-.028,z]);
        lampSites.push([x,y-.117,z,0,[1.02,.95+(i%3)*.05,1.02]]);
        mounts.push([new T.CylinderGeometry(.012,.012,.052,6).rotateX(Math.PI*.5).translate(x,y,z),0x75645a]);
      }
      K.inst(socket,ironWork,fittings,{parent:g,cast:false}).name='Soquetes metálicos sob o cabo';
      K.inst(bulb,bulbMat,lampSites,{parent:g,cast:false}).name='Vinte e uma lâmpadas em vidro leitoso';
      deckJuntar(g,'Grampos entre o cabo e os soquetes',mounts,screwSurface);
      const shoe=deckPart('Encaixe na testeira da sacada',...a,g);
      deckBox(shoe,.177,.109,.113,0,0,-.096,railStain,.015);
      K.cyl(.014,.014,.088,ironWork,0,0,-.043,{parent:shoe,rx:Math.PI*.5,cast:false},8);
      K.torus(.024,.007,ironWork,0,0,-.005,{parent:shoe,cast:false},5,12);
      const pole=deckPart('Poste ligado ao varal',x1,0,9.75,g);
      deckBox(pole,.109,2.476,.117,0,1.263,0,railStain,.016);
      deckBox(pole,.182,.108,.182,0,.060,0,footingRock,.016);
      K.cyl(.084,.084,.094,ironWork,0,2.468,0,{parent:pole,cast:false},8);
      K.cone(.087,.111,railCap,0,2.57,0,{parent:pole,cast:false},8);
      K.torus(.027,.008,ironWork,0,2.553,0,{parent:pole,cast:false},5,12);
      for(const y of [.06,.106]){
        K.cyl(.012,.012,.024,ironWork,0,y,.096,{parent:pole,rx:Math.PI*.5,cast:false},7);
      }
      g.userData.anchors={balcony:a,pole:b,lamps:lampSites};
      K.colR(x1,9.75,.1);
    }
    K.plight(5.0,3.0,4.2,0xffb070,1.3,9);
    K.plight(-3.0,3.0,6.0,0xffb070,1.0,8);

    // ------------------------------------------------------------ motos de neve e sauna no acesso externo
    {
      const service=deckPart('Equipamentos externos de inverno',0,0,0,K.root);
      const rubber=K.mat(0x30313a,{roughness:.90,emissive:0x383c4a,emissiveIntensity:.24});
      const graphite=K.mat(0x414653,{roughness:.68,metalness:.23,emissive:0x42495b,emissiveIntensity:.26});
      const plastic=K.mat(0x4d5865,{roughness:.49,metalness:.27,emissive:0x414650,emissiveIntensity:.27});
      const saddleMat=K.mat(0x453d48,{roughness:.88,emissive:0x41323d,emissiveIntensity:.29});
      const stitchMat=K.mat(0xa69796,{roughness:.89,emissive:0x695362,emissiveIntensity:.27});
      const windshield=K.mat(0xbbd7e2,{transparent:true,opacity:.41,depthWrite:false,side:T.DoubleSide,roughness:.24,
        metalness:.11,emissive:0x52778d,emissiveIntensity:.29});
      const sideProfile=(path,depth)=>{
        return new T.ExtrudeGeometry(path,{depth,bevelEnabled:false,curveSegments:13}).translate(0,0,-depth*.5);
      };
      const ellipseSkin=(sections,sides)=>{
        const pos=[],uv=[],ids=[];
        for(const [row,[x,low,high,width]] of sections.entries()){
          for(let i=0;i<sides;i++){
            const a=i*Math.PI*2/sides,c=Math.cos(a);
            pos.push(x,(low+high)*.5+(high-low)*.5*c,width*Math.sin(a)*(1-.116*c));uv.push(row/(sections.length-1),i/sides);
            const self=row*sides+i,next=row*sides+(i+1)%sides;
            if(row+1<sections.length)ids.push(self,next,self+sides,next,next+sides,self+sides);
          }
        }
        const g=new T.BufferGeometry();
        g.setAttribute('position',new T.Float32BufferAttribute(pos,3));g.setAttribute('uv',new T.Float32BufferAttribute(uv,2));
        g.setIndex(ids);g.computeVertexNormals();return g;
      };
      const trackPath=(type,inset)=>{
        const g=new type(),l=-1.098,r=.035,y=.245,rad=.210-inset;
        g.moveTo(l,y-rad);g.lineTo(r,y-rad);g.absarc(r,y,rad,-Math.PI*.5,Math.PI*.5,false);
        g.lineTo(l,y+rad);g.absarc(l,y,rad,Math.PI*.5,Math.PI*1.5,false);g.closePath();return g;
      };
      const track=trackPath(T.Shape,0);
      track.holes.push(trackPath(T.Path,.031));
      const trackGeo=sideProfile(track,.510);
      const guide=trackPath(T.Path,0);
      const treads=[];
      for(let i=0;i<36;i++){
        const f=i/36,p=guide.getPointAt(f),n=guide.getTangentAt(f),theta=Math.atan2(n.y,n.x);
        for(const side of [-1,1]){
          treads.push([MIRA_BEVELED_PANEL(T,.043,.033,.233,.007).rotateZ(theta)
            .translate(p.x+n.y*.007,p.y-n.x*.007,side*.123),i%3?0x363540:0x454450]);
        }
      }
      const treadGeo=K.juntar(treads);
      const skiOutline=new T.Shape();
      skiOutline.moveTo(-.719,.019);skiOutline.quadraticCurveTo(-.704,.088,-.489,.102);
      skiOutline.lineTo(-.26,.096);skiOutline.lineTo(-.02,.097);skiOutline.lineTo(.17,.104);skiOutline.lineTo(.337,.112);
      skiOutline.quadraticCurveTo(.781,.115,.855,.060);skiOutline.quadraticCurveTo(.886,.033,.879,0);
      skiOutline.quadraticCurveTo(.855,-.089,.660,-.105);
      skiOutline.lineTo(.37,-.110);skiOutline.lineTo(.14,-.104);skiOutline.lineTo(-.079,-.095);
      skiOutline.lineTo(-.302,-.095);skiOutline.lineTo(-.488,-.100);skiOutline.quadraticCurveTo(-.718,-.073,-.719,.019);
      const skiGeo=new T.ExtrudeGeometry(skiOutline,{depth:.034,bevelEnabled:true,bevelThickness:.007,bevelSize:.006,
        bevelSegments:1,curveSegments:8}).rotateX(-Math.PI*.5);
      const skiPos=skiGeo.attributes.position;
      for(let i=0;i<skiPos.count;i++){
        const x=skiPos.getX(i);
        skiPos.setY(i,skiPos.getY(i)+.019+.239*Math.pow(Math.max(0,x-.24)/.64,2)+.060*Math.pow(Math.max(0,-x-.49)/.24,2));
      }
      skiGeo.computeVertexNormals();
      const snowmobile=(x,z,yaw,tone,name,number)=>{
        const body=deckPart(name,x,0,z,service);
        body.rotation.set(0,yaw,0,'YXZ');
        const wheelAt=[[.70,.013,.473],[.70,.013,-.473],[-.83,.020,.231],[-.83,.020,-.231]];
        const grade=([px,,pz])=>{
          const co=Math.cos(yaw),si=Math.sin(yaw);
          return heightOnSnow(x+px*co+pz*si,z-px*si+pz*co);
        };
        const [fl,fr,rl,rr]=wheelAt.map(grade);
        body.rotation.x=-Math.atan2((fl+rl-fr-rr)*.5,.704);
        body.rotation.z=Math.atan2((fl+fr-rl-rr)*.5,1.53);
        body.updateMatrixWorld(true);
        body.position.y=wheelAt.reduce((height,foot)=>{
          const spot=body.localToWorld(new V3(...foot));
          return height+(heightOnSnow(spot.x,spot.z)-spot.y)*.25;
        },0)-.003;
        body.userData.contacts=wheelAt;
        for(const z of [-.473,.473])K.blob(.76,z,1.34,.25,.38,body);
        K.blob(-.57,0,1.52,.61,.48,body);
        const paint=K.mat(tone,{roughness:.43,metalness:.20,emissive:tone,emissiveIntensity:.19});
        const cowl=deckPart('Carenagem perfilada da moto',0,0,0,body);
        K.add(ellipseSkin([
          [-1.377,.393,.415,.011],[-1.330,.345,.531,.254],[-1.140,.289,.604,.321],[-.714,.293,.678,.346],
          [-.272,.282,.839,.365],[.138,.305,1.075,.383],[.387,.318,1.095,.419],[.663,.384,1.001,.428],
          [.944,.446,.875,.347],[1.130,.508,.708,.224],[1.187,.589,.624,.008],
        ],22),paint,0,0,0,{parent:cowl,cast:false}).name='Casco contínuo com bico e ombro';
        const under=deckPart('Transmissão com esteira e roletes',0,0,0,body);
        K.add(trackGeo,rubber,0,0,0,{parent:under,cast:false}).name='Esteira vazada de borracha';
        K.add(treadGeo,K.vcol({roughness:.92,emissive:0x343440,emissiveIntensity:.23}),0,0,0,{parent:under,cast:false})
          .name='Setenta e dois tacos da esteira';
        for(const sx of [-1.098,-.759,-.415,.034]){
          const rad=sx===-1.098||sx===.034?.165:.114,y=rad+.066;
          for(const side of [-1,1]){
            K.cyl(rad,rad,.041,graphite,sx,y,side*.181,{parent:under,rx:Math.PI*.5,cast:false},18);
            K.torus(rad*.755,.009,anodizedWheel,sx,y,side*.205,{parent:under,cast:false},5,18);
            K.cyl(rad*.315,rad*.315,.031,stainless,sx,y,side*.207,{parent:under,rx:Math.PI*.5,cast:false},10);
          }
        }
        for(const side of [-1,1]){
          const geo=deckBeam([-1.191,.164,side*.214],[.073,.174,side*.214],.062,.059);
          K.add(geo,graphite,0,0,0,{parent:under,cast:false});
        }
        const shifter=deckPart('Skis direcionais e suspensão dianteira',0,0,0,body);
        for(const side of [-1,1]){
          const z=side*.473;
          const ski=deckPart('Ski direcional com ponta levantada',.561,0,z,shifter);
          K.add(skiGeo,graphite,0,0,0,{parent:ski,cast:false}).name='Sola curva do ski';
          K.add(solidCord([[.386,.114,0],[.495,.320,0],[.628,.354,0],[.764,.259,0],[.817,.227,0]],
            .016,17,7),paint,0,0,0,{parent:ski,cast:false}).name='Alça na ponta do ski';
          deckBox(ski,.112,.070,.126,-.067,.096,0,plastic,.015).name='Base do eixo de direção';
          routeStick(ski,[-.070,.116,0],[-.088,.238,0],.028,.031,anodizedWheel);
          for(const start of [[.637,.438,side*.246],[.432,.361,side*.253]]){
            routeStick(shifter,start,[.478,.209,z],.020,.023,anodizedWheel).name='Braço da suspensão dianteira';
          }
          const base=new V3(.481,.202,z),tip=new V3(.599,.612,side*.290),delta=tip.clone().sub(base);
          routeStick(shifter,base.toArray(),tip.toArray(),.019,.026,stainless).name='Amortecedor dianteiro';
          const helix=Array.from({length:66},(_,i)=>{
            const u=i/65,theta=u*6*2*Math.PI;return [Math.cos(theta)*.036,u*delta.length()*.77+.051,Math.sin(theta)*.036];
          });
          const spring=K.add(solidCord(helix,.0065,65,5),paint,...base.toArray(),{parent:shifter,cast:false});
          spring.quaternion.setFromUnitVectors(new V3(0,1,0),delta.normalize());spring.name='Mola helicoidal dianteira';
        }
        const sides=[];
        for(const side of [-1,1]){
          for(let i=0;i<8;i++){
            const x=.506+i*.038;
            sides.push([MIRA_BEVELED_PANEL(T,.021,.064,.013,.004).rotateZ(-.43).translate(x,.714-i*.009,side*(.416-i*.011)),0x434651]);
          }
          const panel=deckPart('Painel lateral de identificação',-.281,.620,side*.349,cowl);panel.rotation.y=side===1?0:Math.PI;
          K.sign(number,.272,.084,0,0,.009,{parent:panel,color:'#eee1c7',bg:'#313642',font:'sans-serif',size:67});
          for(const x of [-.833,-.626,-.419,-.212]){
            routeStick(cowl,[x,.388,side*.339],[x,.390,side*.479],.012,.012,stainless);
          }
          routeStick(cowl,[-.933,.376,side*.478],[-.064,.390,side*.478],.021,.025,graphite).name='Estribo lateral aberto';
        }
        deckJuntar(cowl,'Fendas de ventilação no capô',sides,screwSurface);
        const cabin=deckPart('Banco, guidão e para-brisa',0,0,0,body);
        K.add(ellipseSkin([[-1.010,.531,.540,.018],[-.978,.556,.708,.236],[-.828,.579,.775,.257],
          [-.592,.600,.777,.259],[-.424,.615,.730,.258],[-.253,.629,.783,.221],[-.132,.659,.839,.167],
          [-.091,.676,.727,.029]],18),saddleMat,0,0,0,{parent:cabin,cast:false}).name='Banco contornado com dois níveis';
        for(const sign of [-1,1]){
          const seam=[[-.941,.694,sign*.174],[-.768,.752,sign*.163],[-.573,.749,sign*.165],
            [-.404,.711,sign*.169],[-.200,.757,sign*.148],[-.147,.786,sign*.083]];
          K.add(solidCord(seam,.0045,20,5),stitchMat,0,0,0,{parent:cabin,cast:false}).name='Costura lateral no assento';
        }
        routeStick(cabin,[.095,.870,0],[.077,1.205,0],.030,.023,graphite);
        K.add(solidCord([[.068,1.260,-.373],[.099,1.273,-.266],[.085,1.216,-.132],[.079,1.202,0],
          [.085,1.216,.132],[.099,1.273,.266],[.068,1.260,.373]],.019,24,8),stainless,0,0,0,{parent:cabin,cast:false})
          .name='Guidão curvo de aço';
        for(const side of [-1,1]){
          routeStick(cabin,[.093,1.272,side*.270],[.064,1.26,side*.386],.028,.028,rubber).name='Manopla de borracha';
          routeStick(cabin,[.093,1.273,side*.296],[.233,1.351,side*.396],.010,.008,graphite);
          deckBox(cabin,.042,.084,.149,.247,1.365,side*.409,plastic,.019).name='Retrovisor';
        }
        const windowGeo=new T.PlaneGeometry(1,1,18,6),p=windowGeo.attributes.position;
        for(let i=0;i<p.count;i++){
          const u=p.getX(i)*2,v=p.getY(i)+.5;
          p.setXYZ(i,.583-v*.271-.151*u*u,1.004+v*.480-.102*u*u*v,u*(.313-v*.103));
        }
        windowGeo.computeVertexNormals();
        K.add(windowGeo,windshield,0,0,0,{parent:cabin,cast:false}).name='Para-brisa curvo com laterais';
        for(const side of [-1,1]){
          const trim=Array.from({length:11},(_,i)=>{
            const u=side*i/10;return [.312-.151*u*u,1.484-.102*u*u,u*.210];
          });
          K.add(solidCord(trim,.008,13,5),graphite,0,0,0,{parent:cabin,cast:false});
        }
        const lights=deckPart('Par de faróis e lanterna traseira',0,0,0,body);
        for(const side of [-1,1]){
          const lamp=deckPart('Farol frontal de lente leitosa',.969,.766,side*.184,lights);lamp.rotation.y=Math.PI*.5+side*.11;
          deckBox(lamp,.240,.112,.070,0,0,0,graphite,.028);
          deckBox(lamp,.190,.074,.028,0,0,.041,K.glow(0xffd6a0,1.20),.020);
          for(const dx of [-.049,0,.049])deckBox(lamp,.004,.064,.008,dx,0,.057,plastic,.001);
        }
        const tail=deckBox(lights,.044,.070,.292,-1.347,.491,0,K.glow(0xbd3f4b,1.25),.016);
        tail.name='Lanterna traseira embutida';
        const cargo=deckPart('Bagageiro traseiro de tubo curvo',-1.136,.588,0,body);
        K.add(solidCord([[-.230,0,-.251],[.195,0,-.251],[.244,.002,0],[.195,0,.251],[-.230,0,.251],
          [-.286,.003,0]],.016,24,6,true),graphite,0,0,0,{parent:cargo,cast:false});
        for(const x of [-.187,-.112,-.036,.038,.115,.191])routeStick(cargo,[x,.002,-.215],[x,.002,.215],.012,.012,graphite);
      };
      const anodizedWheel=K.metal(0x68798b,.53);
      for(const placement of winterVehicles)snowmobile(...placement);
      const [sx,sz]=saunaSite,foot=heightOnSnow(sx,sz);
      const sauna=deckPart('Sauna em barril de madeira',sx,foot,sz,service);
      const saunaRng=K.rng(81036);
      const saunaCedar=K.texMat(woodGrain,{color:0xdbbb99,vertexColors:true,relief:.29,roughness:.83,emissive:0x765842,emissiveIntensity:.25});
      const saunaSlats=[],snowCover=[];
      const centerY=1.282,r=1.209;
      for(let i=0;i<42;i++){
        const a=i*Math.PI*2/42,span=Math.PI*2/42;
        const tone=new T.Color().setHSL(.076+saunaRng()*.025,.36+saunaRng()*.12,.43+saunaRng()*.11).getHex();
        const plank=solidArc(1.126,r,a+.003,a+span-.003,-1.608,1.608,2,.0065)
          .rotateX(Math.PI*.5).translate(0,centerY,0);
        saunaSlats.push([plank,tone]);
      }
      deckJuntar(sauna,'Quarenta e duas aduelas longitudinais',saunaSlats,saunaCedar,[.39,.34,.34,.94]);
      const bands=deckPart('Três cintas metálicas e fivelas da sauna',0,0,0,sauna);
      for(const z of [-1.312,0,1.312]){
        const band=solidArc(1.208,1.236,0,Math.PI*2-1e-3,z-.035,z+.035,50)
          .rotateX(Math.PI*.5).translate(0,centerY,0);
        K.add(band,stainless,0,0,0,{parent:bands,cast:false}).name='Cinta circular de inox';
        const buckle=deckPart('Tensionador sobre a cinta',1.224,centerY+.034,z,bands);
        deckBox(buckle,.076,.166,.104,0,0,0,graphite,.012);
        for(const y of [-.060,.060]){
          K.cyl(.014,.014,.045,stainless,.044,y,0,{parent:buckle,rz:Math.PI*.5,cast:false},7);
        }
      }
      for(const z of [-1.087,1.087]){
        const base=deckPart('Berço de sustentação em madeira',0,0,z,sauna);
        deckBox(base,1.932,.138,.299,0,.063,0,darkFurniture,.021);
        for(const sign of [-1,1]){
          const x=sign*.648;
          routeStick(base,[x,.069,0],[sign*.461,.248,0],.072,.064,cedar);
          const fy=heightOnSnow(sx+x,sz+z)-foot;
          deckBox(base,.391,.097+Math.abs(fy),.369,x,.024+fy*.50,0,footingRock,.025);
        }
      }
      for(let j=0;j<10;j++){
        const a=-2.88+j*.26,start=a+.031*saunaRng(),end=a+.268;
        const z0=-1.66+.077*saunaRng(),z1=1.61+.047*saunaRng();
        const reach=1.24+.032*saunaRng();
        snowCover.push([solidArc(r-.001,reach,start,end,z0,z1,4,.013).rotateX(Math.PI*.5)
          .translate(0,centerY,0),[0xcbd8e9,0xd1dbea,0xc0cde0][j%3]]);
      }
      deckJuntar(sauna,'Neve acumulada sobre o arco da sauna',snowCover,snowTint);
      const wallRadius=1.151,openingWidth=.347,doorLo=.304,doorHi=1.948,doorZ=1.603;
      const endWall=(front)=>{
        const shape=new T.Shape();
        shape.absarc(0,centerY,wallRadius,0,Math.PI*2,false);
        if(front){
          const hole=new T.Path(),w=openingWidth;
          hole.moveTo(-w,doorLo);hole.lineTo(w,doorLo);hole.lineTo(w,doorHi-.055);
          hole.quadraticCurveTo(w,doorHi,w-.066,doorHi);
          hole.lineTo(-w+.066,doorHi);hole.quadraticCurveTo(-w,doorHi,-w,doorHi-.055);hole.closePath();shape.holes.push(hole);
        }
        const z=front?1.483:-1.550;
        const end=K.add(new T.ExtrudeGeometry(shape,{depth:.117,bevelEnabled:false,curveSegments:24}),
          cedar,0,0,z,{parent:sauna,cast:false});
        end.name=front?'Fachada circular com vão recortado':'Parede traseira da sauna';
        const seams=[];
        const seam=(x,y0,y1)=>{
          if(y1-y0>.04)seams.push([MIRA_BEVELED_PANEL(T,.009,y1-y0,.009,.002)
            .translate(x,(y0+y1)*.5,front?1.604:-1.551),0x603c2c]);
        };
        for(let i=-9;i<=9;i++){
          const x=i*.117,ry=Math.sqrt(wallRadius*wallRadius-x*x);
          const bottom=centerY-ry+.02,top=centerY+ry-.02;
          if(front&&Math.abs(x)<openingWidth){seam(x,bottom,doorLo-.008);seam(x,doorHi+.008,top);}
          else seam(x,bottom,top);
        }
        deckJuntar(sauna,front?'Juntas verticais da fachada':'Juntas verticais do fundo',seams,feltFurniture);
      };
      endWall(false);endWall(true);
      const door=deckPart('Porta de vidro da sauna com ferragens',0,0,doorZ,sauna);
      for(const x of [-.345,.345])deckBox(door,.088,1.70,.067,x,1.127,.008,cedar,.016);
      for(const y of [.317,1.939])deckBox(door,.682,.087,.070,0,y,.010,cedar,.013);
      const glass=K.mat(0xd3b995,{transparent:true,opacity:.25,depthWrite:false,side:T.DoubleSide,roughness:.19,
        metalness:.10,emissive:0xbb793f,emissiveIntensity:.24});
      const pane=deckBox(door,.602,1.535,.021,0,1.126,.013,glass,.027);
      pane.name='Vidro translúcido que deixa ver o interior';pane.renderOrder=2;
      for(const y of [.702,1.622]){
        deckBox(door,.082,.065,.034,-.337,y,.044,graphite,.006);
        K.cyl(.012,.012,.112,stainless,-.361,y,.064,{parent:door,cast:false},10);
      }
      K.add(solidCord([[.216,.911,.030],[.246,.954,.102],[.253,1.071,.117],[.251,1.202,.099],[.218,1.248,.033]],
        .019,18,8),cedar,0,0,0,{parent:door,cast:false}).name='Puxador curvo da porta';
      K.sign('SAUNA',.849,.181,0,2.140,1.626,{parent:sauna,font:'sans-serif',bg:'#614233',color:'#f4dfc2',size:71});

      const walkway=deckPart('Estrado com bancos e encostos',0,0,0,sauna);
      const battens=[];
      for(let i=0;i<9;i++){
        const x=(i-4)*.111;
        battens.push([MIRA_BEVELED_PANEL(T,.102,.056,2.86,.008).translate(x,.318,.015),0xc4a47a]);
      }
      for(const sign of [-1,1]){
        for(let i=0;i<4;i++){
          const x=sign*(.391+i*.125);
          battens.push([MIRA_BEVELED_PANEL(T,.106,.051,2.26,.007).translate(x,.754,.131),i%2?0xcaab7c:0xc09f77]);
        }
        for(const z of [-.865,.058,.975]){
          battens.push([deckBeam([sign*.506,.340,z],[sign*.640,.736,z],.068,.077),0xa88761]);
          battens.push([MIRA_BEVELED_PANEL(T,.523,.055,.078,.007).translate(sign*.571,.696,z),0xb3906d]);
        }
        for(const y of [1.100,1.264]){
          battens.push([MIRA_BEVELED_PANEL(T,.059,.105,2.249,.009).translate(sign*.924,y,.127),0xbfa47d]);
        }
      }
      deckJuntar(walkway,'Bancos, piso ripado e encostos em madeira',battens,saunaCedar,[.74,.36,.51,.79]);
      for(const sign of [-1,1]){
        const strip=deckBox(walkway,.025,.014,2.045,sign*.810,.705,.112,K.glow(0xffab5c,1.21),.004);
        strip.name='Luz quente sob o banco';
      }
      const stove=deckPart('Aquecedor com pedras e grelha interna',-.136,.315,-1.072,sauna);
      const casing=K.mat(0x48444a,{roughness:.69,metalness:.65,emissive:0x3f3333,emissiveIntensity:.32});
      const grill=deckPart('Grelha perfurada do aquecedor',0,0,0,stove);
      deckBox(stove,.466,.063,.422,0,.039,0,graphite,.017);
      for(const x of [-.198,.198]){
        deckBox(grill,.042,.453,.371,x,.276,0,casing,.012);
      }
      for(const z of [-.174,.174])for(let i=0;i<7;i++){
        deckBox(grill,.397,.038,.034,0,.166+i*.054,z,casing,.006);
      }
      deckBox(stove,.431,.071,.399,0,.462,0,graphite,.015);
      const rocks=Array.from({length:13},(_,i)=>[.14*Math.sin(i*2.4),.497+i%3*.022,.142*Math.cos(i*2.4),i*1.59,
        [.068,.048+(i%3)*.012,.061]]);
      K.inst(new T.DodecahedronGeometry(1,0),K.mat(0x777179,{roughness:.94,emissive:0x736064,emissiveIntensity:.25}),
        rocks,{parent:stove,cast:false}).name='Pedras irregulares do aquecedor';
      const bucket=deckPart('Balde de sauna e concha',.645,.782,.819,sauna);
      furnitureLathe('Balde de madeira com boca aberta',bucket,[[0,.005],[.089,.005],[.109,.152],[.105,.166],
        [.093,.165],[.079,.025],[0,.024]],cedar,0,0,0,20);
      K.torus(.089,.008,stainless,0,.127,0,{parent:bucket,cast:false},5,18);
      routeStick(bucket,[.018,.077,.019],[-.136,.264,-.102],.011,.012,cedar);
      const scoop=furnitureLathe('Copo aberto da concha',bucket,[[0,.002],[.037,0],[.051,.019],[.052,.040],
        [.046,.038],[.043,.023],[0,.011]],cedar,.024,.064,.032,17);
      scoop.rotation.x=.29;
      const vent=deckPart('Chaminé com rufo, tampa e vapor',.50,0,-.997,sauna);
      furnitureLathe('Chaminé metálica segmentada',vent,[[0,2.234],[.096,2.263],[.057,2.336],[.059,3.258],
        [.073,3.263],[.073,3.338],[.113,3.346],[.122,3.363],[.091,3.392],[0,3.406]],
        casing,0,0,0,19);
      K.plight(.04,1.15,.05,0xffae69,1.63,4.4,{parent:sauna});
      K.pool(sx,sz+2.2,1.7,0xffa860,.34,foot+.019,K.root);
      const steamPlume=steam(sx+.5,foot+3.40,sz-.997,{n:8,rise:2.75,spread:.34,s0:.26,s1:1.32,
        op:.27,speed:.185,color:0xc4cbd8,drift:1.1});
      for(const {s} of steamPlume.ps)s.name='Vapor da chaminé da sauna';
    }

    // ------------------------------------------------------------ trilhas, tochas, esquis e montes de neve do vale
    {
      const valley=deckPart('Objetos e trilhas da encosta nevada',0,0,0,landscape);
      const coal=K.mat(0x4d4854,{roughness:.82,metalness:.32,emissive:0x4e414a,emissiveIntensity:.25});
      const trailLight=K.glow(0xff9352,1.62),trailCore=K.glow(0xffda92,1.91);
      const powderMat=K.vcol({roughness:.98,emissive:0x53658b,emissiveIntensity:.30,side:T.DoubleSide});
      const torchPoints=Array.from({length:9},(_,i)=>new V3(-8+Math.sin(i*.6)*3+(i%2?1.6:-1.6),0,12.5+i*2.2));
      const path=new T.CatmullRomCurve3(torchPoints),trackShade=snowField.clone();
      trackShade.side=T.DoubleSide;
      const makeTrack=(name,pathAt,width,number=90)=>{
        const result=[],indices=[],tones=[],uv=[],c=new T.Color();
        const p=new V3(),q=new V3();
        for(let i=0;i<=number;i++){
          const s=i/number;
          pathAt(s,p);pathAt(Math.min(1,s+.001),q);
          const prev=pathAt(Math.max(0,s-.001),new V3());
          q.sub(prev).setY(0).normalize();
          const x0=p.x,z0=p.z;
          for(let j=0;j<=8;j++){
            const v=j/8,o=(v*2-1)*width,x=x0-q.z*o,z=z0+q.x*o;
            const crease=.012+.016*Math.sin(v*Math.PI)+.020*sm(.67,1,Math.abs(v*2-1));
            result.push(x,heightOnSnow(x,z)+crease,z);
            uv.push((x+160)/320,(110-z)/270);
            const shades=[0xaab9cf,0x95a8c3,0xb0bed1,0xa0b0c6,0x9eafc5,0xacbdd1,0x93a6bf,0xa0b1c6,0xaebed3];
            c.setHex(shades[j]).multiplyScalar(.93+.07*Math.sin(i*1.79+v*20)**2);tones.push(c.r,c.g,c.b);
            if(i<number&&j<8){
              const top=i*9+j,bot=top+9;
              indices.push(top,bot,top+1,top+1,bot,bot+1);
            }
          }
        }
        const geo=new T.BufferGeometry();
        geo.setAttribute('position',new T.Float32BufferAttribute(result,3));
        geo.setAttribute('color',new T.Float32BufferAttribute(tones,3));
        geo.setAttribute('uv',new T.Float32BufferAttribute(uv,2));
        geo.setIndex(indices);geo.computeVertexNormals();
        const item=K.add(geo,trackShade,0,0,0,{parent:valley,cast:false});
        item.name=name;item.userData.noCol=true;
      };
      makeTrack('Trilha compactada entre as tochas',(u,p)=>path.getPoint(u,p),.431);
      const flames=new T.LatheGeometry([[0,0],[.29,0],[.40,.17],[.31,.41],[.19,.69],[.073,.88],[0,1.04]]
        .map(p=>new T.Vector2(...p)),10);
      const flamePos=flames.attributes.position;
      for(let i=0;i<flamePos.count;i++){
        const y=flamePos.getY(i);
        flamePos.setX(i,flamePos.getX(i)+.24*y*y);
      }
      flames.computeVertexNormals();
      const torchGroup=deckPart('Nove tochas de madeira e ferro',0,0,0,valley),fire=[];
      for(const [i,{x,z}] of torchPoints.entries()){
        const ground=heightOnSnow(x,z);
        const post=deckPart('Tocha de trilha '+(i+1),x,ground,z,torchGroup);
        routeStick(post,[-.011,-.19,0],[.021,.97,0],.044,.031,darkFurniture).name='Estaca enterrada na neve';
        routeStick(post,[-.198,-.032,-.055],[-.011,.48,.014],.025,.023,cedar).name='Escora lateral de madeira';
        for(const y of [.452,.816]){
          K.cyl(.054,.053,.038,coal,.003,y,0,{parent:post,cast:false},11).name='Cinta da estaca';
        }
        furnitureLathe('Copa de ferro vazada com borda',post,[[0,.956],[.057,.955],[.067,.995],[.115,1.103],[.108,1.140],
          [.092,1.136],[.098,1.104],[.049,1.002],[0,.989]],coal,.022,0,0,16);
        const bed=K.cyl(.057,.058,.021,K.mat(0xaf6243,{roughness:.90,emissive:0x9f461e,emissiveIntensity:.48}),
          .022,1.037,0,{parent:post,cast:false},12);
        bed.name='Leito incandescente da tocha';
        const outer=K.add(flames,trailLight,.018,1.059,0,{parent:post,cast:false});
        outer.name='Língua de chama da tocha';
        const core=K.add(flames,trailCore,-.007,1.057,.012,{parent:post,cast:false});
        core.name='Núcleo claro da tocha';
        const halo=K.halo(.048,1.192,0,.29,0xffab57,.42,post);halo.name='Halo da tocha';
        fire.push({outer,core,halo});
      }
      K.tick((dt,t)=>fire.forEach(({outer,core,halo},i)=>{
        const f=.90+.11*Math.sin(t*9.5+i*1.27)+.067*Math.sin(t*18+i*3.1);
        outer.scale.set(.228,.282*f,.231);outer.rotation.y=i*.38+.34*Math.cos(t*3.2+i*.5);
        core.scale.set(.134,.172*f,.140);halo.material.opacity=.73+.22*Math.sin(t*7.9+i);
      }));

      const crossSki=(()=>{
        const shape=new T.Shape();
        shape.moveTo(-.047,0);shape.quadraticCurveTo(-.051,.014,-.052,.082);
        shape.lineTo(-.043,.68);shape.lineTo(-.041,1.10);shape.lineTo(-.057,1.49);
        shape.quadraticCurveTo(-.064,1.646,-.017,1.73);shape.quadraticCurveTo(.047,1.701,.057,1.612);
        shape.lineTo(.057,1.43);shape.lineTo(.042,.96);shape.lineTo(.047,.49);shape.lineTo(.052,.091);
        shape.quadraticCurveTo(.054,.015,.048,0);shape.closePath();
        const g=new T.ExtrudeGeometry(shape,{depth:.017,bevelEnabled:true,bevelThickness:.0033,bevelSize:.003,
          bevelSegments:1,curveSegments:7}),p=g.attributes.position;
        for(let i=0;i<p.count;i++){
          const y=p.getY(i);
          p.setZ(i,p.getZ(i)+.068*sm(1.51,1.73,y)+.012*sm(0,.11,.11-y));
        }
        g.computeVertexNormals();return g;
      })();
      const markers=deckPart('Dois pares de esquis cruzados',0,0,0,valley);
      for(const [index,[x,z]] of [[-11.5,12.2],[9.5,12.6]].entries()){
        const marker=deckPart('Esquis cruzados na entrada '+(index+1),x,heightOnSnow(x,z)-.089,z,markers);
        marker.rotation.y=index===0?.238:-.21;
        for(const s of [-1,1]){
          const model=deckPart('Esqui com fixações e ponta curvada',s*.278,0,s*.035,marker);model.rotation.z=s*.349;
          const gloss=K.mat(s===1?0xc8505a:0xd0c3b1,{roughness:.59,metalness:.12,
            emissive:s===1?0x88434d:0x857e76,emissiveIntensity:.24});
          K.add(crossSki,gloss,0,0,0,{parent:model,cast:false}).name='Prancha com cintura e ponta arredondada';
          for(const y of [.682,.983]){
            deckBox(model,.084,.095,.058,0,y,.041,coal,.018).name='Suporte do calcanhar e da biqueira';
            deckBox(model,.058,.050,.064,0,y-.015,.068,metalFurniture,.007);
          }
          for(const d of [-1,1])routeStick(model,[d*.053,.065,.001],[d*.054,1.50,.021],.0032,.0037,stainless);
        }
      }

      const banks=[];
      for(let k=0;k<40;k++){
        const side=k%2?1:-1,x=side*(15.6+R()*7),z=-11+R()*24,yaw=R()*3;
        const scale=[.8+R()*1.5,.3+R()*.5,.8+R()*1.2],reach=Math.max(scale[0],scale[2]);
        const clearX=clearOutdoorEquipment(x,z,reach,reach);
        banks.push([clearX,heightOnSnow(clearX,z)-.029,z,yaw,scale]);
      }
      for(let k=0;k<18;k++){
        const x=-14+R()*28,z=11+R()*3,yaw=R()*3,scale=[.8+R(),.3+R()*.3,.6+R()*.5];
        const protectedSites=markers.children.map(o=>[o.position.x,o.position.z]);
        const shift=protectedSites.find(([x0,z0])=>Math.hypot(x0-x,z0-z)<(.54+Math.max(scale[0],scale[2])));
        const safeX=shift?x+(x<shift[0]?-1:1)*1.50:x;
        banks.push([safeX,heightOnSnow(safeX,z)-.049,z,yaw,scale]);
      }
      const bankGeo=new T.SphereGeometry(1,15,8,0,Math.PI*2,0,Math.PI*.61),p=bankGeo.attributes.position;
      const colors=new Float32Array(p.count*3),shade=new T.Color(0x9baac4),shine=new T.Color(0xe0e8f1),c=new T.Color();
      for(let i=0;i<p.count;i++){
        const x=p.getX(i),y=p.getY(i),z=p.getZ(i),u=.91+.099*Math.sin(x*11.4+z*8.4)+.16*Math.cos(z*4.2-x*8.1)*x*x;
        p.setXYZ(i,x*u+.21*y*y,y*(.87+.18*z-.07*x)+.116*Math.cos(z*5+x*8)*(1-Math.abs(y)),z*u*(1-.16*x));
        c.copy(shade).lerp(shine,sm(.08,.94,y)*(.73+.22*Math.sin(z*4.64-x*8)**2));c.toArray(colors,i*3);
      }
      bankGeo.setAttribute('color',new T.BufferAttribute(colors,3));bankGeo.computeVertexNormals();
      K.inst(bankGeo,powderMat,banks,{parent:valley,cast:false}).name='Montes de neve fora do deck';

      // A descida segue a mesma superfície usada para posicionar os esquis.
      const descentAt=(u,p=new V3())=>{
        const x=-64+u*100,z=19.5-u*3+Math.sin(u*Math.PI*7)*2.2;
        return p.set(x,heightOnSnow(x,z),z);
      };
      makeTrack('Rastro dos esquiadores em zigue-zague',descentAt,.314,129);
      const riders=deckPart('Dezesseis esquiadores com tochas',0,0,0,valley);
      riders.userData.noCol=true;
      const knit=K.vcol({roughness:.87,emissive:0x4c4659,emissiveIntensity:.32});
      const partsFor=(paint,board)=>{
        const parts=[];
        const at=(g,x,y,z,tone)=>parts.push([g.translate(x,y,z),tone]);
        for(const s of [-1,1]){
          const ski=MIRA_BEVELED_PANEL(T,.093,.034,1.207,.009);
          const a=ski.attributes.position;
          for(let i=0;i<a.count;i++)a.setY(i,a.getY(i)+.075*sm(.37,.61,a.getZ(i)));
          ski.computeVertexNormals();
          at(ski,s*.124,.029,.06,board);
          at(MIRA_BEVELED_PANEL(T,.132,.139,.249,.025),s*.125,.121,-.061,0x373943);
          parts.push([deckBeam([s*.128,.161,-.06],[s*.151,.373,.104],.106,.111),0x536280]);
          parts.push([deckBeam([s*.151,.370,.106],[s*.121,.611,-.016],.109,.117),0x576583]);
        }
        at(MIRA_BEVELED_PANEL(T,.374,.385,.219,.073).rotateX(.24),0,.763,.051,paint);
        at(MIRA_BEVELED_PANEL(T,.154,.099,.147,.020),0,.969,.08,0xcbab92);
        at(new T.SphereGeometry(.113,9,6).scale(.87,1,.92),0,1.075,.108,0xb0968b);
        at(new T.SphereGeometry(.114,9,6,0,Math.PI*2,0,Math.PI*.53),0,1.099,.097,0x4b5670);
        at(MIRA_BEVELED_PANEL(T,.178,.056,.073,.015),0,1.085,.193,0x515a65);
        at(MIRA_BEVELED_PANEL(T,.132,.036,.025,.006),0,1.090,.234,0xd69261);
        parts.push([deckBeam([-.171,.889,.047],[-.248,.720,.104],.087,.094),paint]);
        parts.push([deckBeam([-.243,.722,.105],[-.317,.716,.251],.079,.082),paint]);
        parts.push([deckBeam([.169,.890,.046],[.255,.818,.155],.085,.088),paint]);
        parts.push([deckBeam([.255,.820,.153],[.367,.965,.222],.076,.080),paint]);
        at(new T.SphereGeometry(.061,7,5),-.319,.715,.246,0x434858);
        at(new T.SphereGeometry(.056,7,5),.367,.972,.222,0x3a3c47);
        parts.push([deckBeam([-.287,.758,.309],[-.447,.216,-.304],.016,.016),0x67697a]);
        parts.push([deckBeam([.356,.816,.214],[.414,1.455,.273],.028,.032),0x6d5146]);
        at(new T.CylinderGeometry(.053,.039,.070,7),.413,1.444,.270,0x66616b);
        return K.juntar(parts);
      };
      const uniformColors=[[0xc65965,0xa9bfce],[0x448eaf,0xdbb467],[0xbd9d52,0x6883a3],[0x739384,0xb9c7d3]];
      const ridersCount=16;
      const athletes=uniformColors.map(([coat,board],i)=>{
        const m=K.inst(partsFor(coat,board),knit,Array.from({length:4},()=>[0,-9,0]),{parent:riders,cast:false});
        m.name='Quatro esquiadores modelados, uniforme '+(i+1);
        m.instanceMatrix.setUsage(T.DynamicDrawUsage);m.frustumCulled=false;m.userData.noCol=true;return m;
      });
      const movingFire=K.inst(flames,trailLight,Array.from({length:ridersCount},()=>[0,-9,0]),{parent:riders,cast:false});
      movingFire.name='Chamas carregadas pelos esquiadores';movingFire.instanceMatrix.setUsage(T.DynamicDrawUsage);movingFire.frustumCulled=false;
      movingFire.userData.noCol=true;
      const movingWarmth=K.inst(new T.SphereGeometry(1,8,5),K.mat(0xffae69,{transparent:true,opacity:.16,depthWrite:false,
        emissive:0xff8f48,emissiveIntensity:.88,roughness:1}),Array.from({length:ridersCount},()=>[0,-9,0]),{parent:riders,cast:false});
      movingWarmth.name='Brilho em torno das tochas carregadas';
      movingWarmth.instanceMatrix.setUsage(T.DynamicDrawUsage);movingWarmth.frustumCulled=false;movingWarmth.userData.noCol=true;
      const pose=new T.Object3D(),flamePose=new T.Object3D(),anchor=new V3(.413,1.461,.270),ahead=new V3(),behind=new V3();
      const foot=new V3();
      const ride=time=>{
        for(let i=0;i<ridersCount;i++){
          const u=(time*.006+i/ridersCount*.55)%1;
          const spread=sm(0,.026,u)*(1-sm(.955,.997,u));
          descentAt(u,pose.position);
          descentAt(Math.min(1,u+.001),ahead);descentAt(Math.max(0,u-.001),behind);
          ahead.sub(behind);
          const heading=Math.atan2(ahead.x,ahead.z),cos=Math.cos(heading),sin=Math.sin(heading);
          const x=pose.position.x,z=pose.position.z,sideX=cos*.124,sideZ=-sin*.124;
          const lateralSlope=(heightOnSnow(x+sideX,z+sideZ)-heightOnSnow(x-sideX,z-sideZ))/.248;
          pose.rotation.set(-Math.atan2(ahead.y,Math.hypot(ahead.x,ahead.z)),heading,Math.atan(lateralSlope),'YXZ');
          let fit=0;
          for(const sign of [-1,1]){
            foot.set(sign*.124,.018,-.061).applyQuaternion(pose.quaternion).add(pose.position);
            fit+=(heightOnSnow(foot.x,foot.z)-foot.y)*.5;
          }
          pose.position.y+=fit+.029+Math.sin(time*4.2+i*.77)*.012;
          pose.scale.setScalar(spread);
          pose.updateMatrix();
          athletes[i%4].setMatrixAt(Math.floor(i/4),pose.matrix);
          flamePose.position.copy(anchor).applyMatrix4(pose.matrix);
          flamePose.rotation.y=time*.67+i*.81;
          flamePose.scale.set(spread*.139,spread*(.223+.035*Math.sin(time*12+i*1.83)),spread*.142);
          flamePose.updateMatrix();movingFire.setMatrixAt(i,flamePose.matrix);
          flamePose.position.y+=spread*.088;
          flamePose.scale.setScalar(spread*.148);
          flamePose.updateMatrix();movingWarmth.setMatrixAt(i,flamePose.matrix);
        }
        for(const m of athletes)m.instanceMatrix.needsUpdate=true;
        movingFire.instanceMatrix.needsUpdate=true;movingWarmth.instanceMatrix.needsUpdate=true;
      };
      ride(0);K.tick((dt,t)=>ride(t));
    }

    // A neve desliza sobre a inclinação da ala, passa pelo beiral e se desfaz ao atingir o deck.
    {
      const mass=new T.SphereGeometry(1,16,9);
      const p=mass.attributes.position;
      for(let i=0;i<p.count;i++){
        const x=p.getX(i),y=p.getY(i),z=p.getZ(i),rough=1+.065*Math.sin(x*9.1+z*6.2);
        p.setXYZ(i,x*.79*rough,y*.133*(y>0?1:.68),z*.437*rough);
      }
      mass.computeVertexNormals();
      const block=K.add(mass,snow,0,-9,0,{cast:false});block.name='Placa de neve que desliza pelo beiral';
      block.userData.noCol=true;
      block.raycast=()=>{};
      const poof=Array.from({length:3},()=>{
        const dust=K.halo(0,-9,0,1.2,0xdfe8ff,.78);
        dust.visible=false;return dust;
      });
      const roofRay=new T.Raycaster(),roofOrigin=new V3(),down=new V3(0,-1,0);
      K.tick((dt,t)=>{
        const cycle=38,count=Math.floor(t/cycle),u=t-count*cycle,side=count%2?1:-1;
        const x=side*(11.2+(count%3)*.60);
        let y=-9,z=-11.6,scale=1,tilt=Math.atan(.119);
        if(u<2.2){
          z=-11.6+(u/2.2)**2*1.70;
          roofRay.set(roofOrigin.set(x,7,z),down);
          const surface=roofRay.intersectObject(wingSnowShelves[side<0?0:1],false)[0];
          y=(surface?.point.y??wingPitch(z)+.128)+.078;
        }else if(u<2.9){
          const f=(u-2.2)/.7,lip=wingPitch(-9.90)+.206;
          z=-9.90+f*.60;
          y=lip-(lip-.11)*f*f;
          tilt+=f*.70;
        }else if(u<16){
          const f=(u-2.9)/13.1;
          z=-9.30;y=.11-f*.104;scale=1-f*.82;tilt=0;
        }
        block.visible=u<16;
        if(block.visible){
          block.position.set(x,y,z);block.rotation.x=tilt;
          block.scale.set(1+(1-scale)*.60,scale*(u>=2.9?.60:1),1+(1-scale)*.40);
        }
        for(const [i,dust] of poof.entries()){
          const f=(u-2.9)/1.4;
          dust.visible=f>0&&f<1;
          if(dust.visible){
            dust.position.set(x+(i-1)*.5*(.50+f),.12+f*.70+i*.10,-9.30+(i%2)*.27);
            dust.scale.setScalar(1.2+f*2.2);dust.material.opacity=.7*(1-f);
          }
        }
      });
    }
    // ------------------------------------------------------------ vagas extras (conversa geral e vista)
    [[-12.0, 9.3], [-8.8, 9.3], [0.6, 9.3], [4.4, 9.3], [10.6, 9.3], [12.4, 9.0]].forEach(([x, z]) => K.slot(x, z, x, 16, 'view'));
    [[3.6, -5.0], [5.0, -1.6], [-2.6, -5.6], [-0.2, -6.8], [8.2, 0.4], [6.6, 6.8], [-3.6, 0.6], [11.0, 4.0], [-9.0, -0.4], [-9.4, 1.1]].forEach(([x, z]) => K.slot(x, z, x + (R() - 0.5), z + (R() - 0.5) * 2, 'talk'));
    K.slot(10.2, -3.2, 7.8, -5.6, 'talk'); K.slot(5.4, -3.2, 7.8, -5.6, 'talk');
    // menos reflexo da sala neutra: à noite a sombra fica no azul do céu e só acende onde há luz
    K.reflexo(0.3);
    // velas, lampiões e fogo oscilando um pouco
    K.tremular({ amp: 0.12 });
  },
  ninho(K,g) {
    g.name='Peitoril nevado de observação do teleférico';
    const T=K.T,N=K.ninhoPecas(g,{roughness:.86,emissive:0x4f4c61,emissiveIntensity:.22});
    const add=(geo,mat,x,y,z,name,parent=g)=>{
      const item=K.add(geo,mat,x,y,z,{parent,cast:false});item.name=name;return item;
    };
    const scallops=K.rng(69225);
    N.tampo(0xbdc9df,{x0:-2.70,x1:2.70,z0:-1.30,z1:-.43,h:.162,seed:641,mat:{relief:.37,
      emissive:0x475985,emissiveIntensity:.34},draw:(c,w,h,R)=>{
      const gr=c.createLinearGradient(0,0,0,h);
      gr.addColorStop(0,'#cbd9e9');gr.addColorStop(.48,'#edf2f8');gr.addColorStop(1,'#b9c8df');
      c.fillStyle=gr;c.fillRect(0,0,w,h);
      K.manchas(c,w,h,R,235,['165,193,224','231,238,248','164,163,184','255,255,255'],3,43,.18);
      c.lineWidth=1.32;c.strokeStyle='rgba(92,111,142,.46)';
      for(let i=0;i<13;i++){
        const x=60+i*73,y=h*(.47+.11*Math.sin(i*.74))+(i%2)*11;
        for(const turn of [-.51,0,.51]){
          c.beginPath();c.moveTo(x,y);c.lineTo(x+Math.sin(turn+.27)*10,y-Math.cos(turn+.27)*12);c.stroke();
        }
        c.beginPath();c.moveTo(x,y);c.lineTo(x-2.3,y+5);c.stroke();
      }
      c.strokeStyle='rgba(73,89,84,.52)';c.lineWidth=1.13;
      for(let i=0;i<35;i++){
        const x=w*(.028+R()*.19),y=h*(.58+R()*.33),a=.88+R()*2.44;
        c.beginPath();c.moveTo(x,y);c.lineTo(x+Math.cos(a)*12,y+Math.sin(a)*12);c.stroke();
      }
      K.grain(c,w,h,8);
    }});
    const woodMat=K.mat(0x735642,{roughness:.88,emissive:0x6e5140,emissiveIntensity:.27});
    const metal=K.mat(0x777d8f,{roughness:.63,metalness:.41,emissive:0x4c566c,emissiveIntensity:.27});
    const pineSnow=K.mat(0xc5d3ea,{roughness:.89,emissive:0x7587ac,emissiveIntensity:.30});
    const lower=K.group(0,0,0,0,g);
    lower.name='Madeiramento e pingentes do peitoril';
    N.geo(MIRA_BEVELED_PANEL(T,5.56,.112,.538,.028),0x685248,0,-.903,-.973);
    N.geo(MIRA_BEVELED_PANEL(T,5.54,.089,.272,.019),0x5d565d,0,-.965,-1.22);
    N.geo(MIRA_BEVELED_PANEL(T,5.47,.044,.21,.010),0xb9c8e0,0,-.912,-1.407);
    for(let i=0;i<11;i++){
      const x=(i-5)*.503;
      N.geo(MIRA_BEVELED_PANEL(T,.491,.243,.137,.015),i%2?0x796253:0x71594d,x,-1.101,-1.044);
      N.cyl(.014,.014,.012,0x54515c,x+.188,-.981,-1.10,6,0,Math.PI*.5);
    }
    const ice=K.mat(0xb8d0e6,{roughness:.29,metalness:.12,emissive:0x7198bf,emissiveIntensity:.56});
    const frost=[];
    for(let i=0;i<22;i++){
      const x=-2.56+i*.245+(scallops()-.5)*.084;
      const l=.08+Math.pow(scallops(),1.15)*.305,r=.017+.024*scallops();
      const icicle=new T.LatheGeometry([[r,0],[r*.87,.024],[r*.72,l*.34],[r*.46,l*.63],[r*.29,l*.85],[0,l]]
        .map(p=>new T.Vector2(...p)),7).rotateX(Math.PI).rotateZ((scallops()-.5)*.16);
      const point=add(icicle,ice,x,-.932,-1.491+.026*Math.sin(i*3),'Pingente de gelo no friso',lower);
      point.rotation.y=i*.64;
      const lump=new T.SphereGeometry(1,8,5).scale(.117,.025,.065)
        .translate(x,-.901,-1.394+.017*Math.cos(i*4));
      frost.push([lump,i%3?0xcdd9ee:0xc2d1e6]);
    }
    const frozen=K.merge(frost,K.vcol({roughness:.93,emissive:0x6c82ac,emissiveIntensity:.27}),{parent:lower,cast:false});
    frozen.name='Ressaltos congelados na borda externa';
    for(const sign of [-1,1]){
      const frame=K.group(sign*2.11,0,-.89,0,g);
      frame.name='Batente e ferragens do vão de observação';
      add(MIRA_BEVELED_PANEL(T,.401,2.284,.446,.041),woodMat,0,.326,0,'Batente chanfrado',frame);
      add(MIRA_BEVELED_PANEL(T,.071,2.213,.175,.016),metal,-sign*.174,.339,.194,'Guia metálica do batente',frame);
      add(MIRA_BEVELED_PANEL(T,.446,.097,.486,.025),pineSnow,0,1.44,-.003,'Reboco com geada',frame);
      for(const y of [-.513,.654]){
        add(MIRA_BEVELED_PANEL(T,.102,.161,.024,.011),metal,-sign*.097,y,.239,'Chapa da dobradiça',frame);
        add(new T.CylinderGeometry(.017,.017,.179,9),metal,-sign*.142,y,.258,'Eixo de dobradiça',frame);
        for(const dy of [-.055,.060]){
          add(new T.CylinderGeometry(.007,.007,.013,7).rotateX(Math.PI*.5),metal,-sign*.076,y+dy,.258,'Parafuso da chapa',frame);
        }
      }
    }
    N.fim().name='Superfície de apoio e réguas frontais do ninho';
    const badge=K.group(2.092,.311,-.612,0,g);
    badge.name='Placa esmaltada da estação no batente';
    const enamel=K.mat(0x954655,{roughness:.54,metalness:.18,emissive:0x712937,emissiveIntensity:.24});
    add(MIRA_BEVELED_PANEL(T,.386,.237,.021,.016),enamel,0,0,0,'Chapa de esmalte',badge);
    K.sign('MUOTTAS',.326,.082,0,.042,.015,{parent:badge,color:'#f4dec8',font:'sans-serif',size:76});
    K.sign('SEILBAHN',.313,.053,0,-.043,.016,{parent:badge,color:'#efd6c2',font:'sans-serif',size:58});
    for(const x of [-.162,.162])for(const y of [-.085,.085]){
      add(new T.CylinderGeometry(.008,.008,.008,7).rotateX(Math.PI*.5),metal,x,y,.017,'Fixador da placa esmaltada',badge);
    }
  },
});
