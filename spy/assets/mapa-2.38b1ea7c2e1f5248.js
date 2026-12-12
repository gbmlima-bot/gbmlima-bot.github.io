
// ---- 02-iate.js
// 02 · Superiate em Mônaco: festa ao pôr do sol no deck de popa do Luna d'Oro, atracado no Port Hercule, Monte Carlo.
// Dois níveis: o deck principal (piscina de borda infinita, bar de mármore, lounge branco, mesa de sushi, hidromassagem)
// e o flybridge (DJ, espreguiçadeiras, timão, radar). O sniper está numa sacada de hotel na encosta do outro lado do porto.
Object.assign(MIRA_CENARIOS[1], {
  id: 'iate',
  nome: 'Pôr do Sol no Iate',
  lugar: "Superiate Luna d'Oro, Port Hercule, Mônaco",
  hora: 'pôr do sol',
  resumo: 'Deck de teca com piscina de borda infinita, bar de mármore, sushi fresco e DJ no flybridge. Jet-skis amarrados na popa, o cassino acendendo na encosta e todo mundo de linho claro.',
  sniper: { pos: [-6, 16.4, 53.0], desc: 'sacada de uma suíte do Hôtel Belvédère, na encosta do outro lado do porto' },
  niveis: [
    { nome: 'deck principal', y: 0, x0: -12.5, x1: 12.5, z0: -9.0, z1: 9.3 },
    { nome: 'flybridge', y: 3.2, x0: -12.2, x1: 12.2, z0: -15.0, z1: -8.3 },
  ],
  escadas: [{ de: 0, para: 1, a: [10.3, -2.9], b: [10.3, -8.8], rotulo: 'flybridge' }],
  convidados: 28,
  inicio: [0.0, 1.2, 0],
  // cores de luz e neblina em valores lineares (o motor não converte): 0xc2412e sai na tela como um salmão (226, 138, 118)
  ambiente: {
    ceu: ['#2a2452', '#5e3a78', '#b8577e', '#ee8a62', '#ffc47e'], neblina: [0xc2412e, 40, 235], hemi: [0x7a3a78, 0x1a1020, 0.6],
    sol: [0xff6720, 2.4, -30, 9, 4], preenche: [0x283093, 0.5], exposicao: 0.85, bloom: 0.6,
  },
  // o que os convidados fazem parados em cada tipo de vaga (anims do jogo: 22 mãos para trás, 23 braços cruzados, 24 esfregando as mãos, 25 reverência)
  rotinas: { view: [23, 22, 0] },
  guardaRoupa: {
    ternos: [[0xece2c8, 'linho areia'], [0xf6f3ec, 'linho branco'], [0xa9c4dc, 'linho azul-claro'], [0x22304e, 'blazer marinho'], [0xc6ad84, 'linho cáqui'], [0xe7a99a, 'linho salmão'], [0x9fb39a, 'linho sálvia']],
    vestidos: [[0xff7a62, 'vestido coral'], [0x2ec4b6, 'vestido turquesa'], [0xf7f3ea, 'vestido branco de verão'], [0xf4d35e, 'vestido limão'], [0xc9a0dc, 'vestido lilás'], [0xe63e7a, 'vestido fúcsia'], [0x8fd3ff, 'vestido azul-piscina'], [0xf1c3a8, 'vestido pêssego']],
    vestidoChance: 0.5, longo: 0.35, tacas: ['coupe', 'wine', 'coupe', 'tumbler'], drinks: [0xf2d070, 0xff8a5c, 0xffc0cb, 0xf5e6b0, 0x9be0c0],
    extra(o, r) {
      const pk = (a) => a[Math.floor(r() * a.length)];
      if (!o.dress) {
        // camisa aberta, sem gravata: o laço some na cor da camisa
        o.shirt = pk([0xf6f3ec, 0xf6f3ec, 0xbfd8ef, 0xf3d6c8, 0xe8f0e0]); o.tie = o.shirt; o.bow = false;
        // metade deixa o paletó na cadeira: camisa de manga dobrada por dentro da calça de linho
        if (((o.main ^ o.shirt ^ o.hair) >> 2) % 2) { o.camisa = true; o.pants = o.main === 0x22304e ? 0xece2c8 : o.main; o.main = o.shirt; o.shirt = 0xf6f3ec; o.pocket = 0; o.name = 'camisa ' + { 0xf6f3ec: 'branca', 0xbfd8ef: 'azul-clara', 0xf3d6c8: 'rosada', 0xe8f0e0: 'verde-clara' }[o.main] + ' de manga dobrada, calça ' + o.name.replace(/^(linho|blazer) /, '').replace(/^marinho/, 'areia'); }
        if (r() < 0.42) { o.hat = 'fedora'; o.hatColor = 0xeadfc0; o.hatBand = 0x1b1b1f; o.name += ', chapéu panamá'; }
        if (r() < 0.2) { o.scarf = pk([0x1f2a44, 0xc8322f, 0xf2c14e]); o.name += ', lenço no pescoço'; }
        if (r() < 0.25) { o.pocket = pk([0xc8322f, 0x2ec4b6, 0xf2c14e]); }
      } else {
        if (r() < 0.38) { o.hat = 'boater'; o.hatColor = 0xf0e0b0; o.hatBand = pk([0xc8322f, 0x1f2a44, 0xf6f3ec, 0x2ec4b6]); o.name += ', chapéu de palha'; }
        else if (r() < 0.12) { o.hat = 'flower'; o.hatColor = pk([0xff5d8f, 0xffffff, 0xff9a3c]); o.name += ', flor no cabelo'; }
        if (r() < 0.2) { o.propL = 'fan'; o.propColor = pk([0xf6f3ec, 0xff7a62, 0x2ec4b6]); o.clutch = false; o.name += ', leque'; }
      }
      if (r() < 0.5) { o.glasses = 'sun'; o.name += ', óculos escuros'; }
      // tripulação: marinheiros de camisa listrada e boné de pompom (qualquer convidado pode ser sorteado, o agente também)
      if (!o.dress && r() < 0.12) { Object.assign(o, { camisa: false, tee: true, main: 0xf6f3ec, stripes: 0x1f2a44, pants: 0x1f2a44, hat: 'beanie', hatColor: 0xf6f3ec, hatBand: 0xc8322f, scarf: 0, pocket: 0, glasses: r() < 0.3 ? 'sun' : false }); o.name = 'marinheiro de camisa listrada e boné de pompom' + (o.glasses ? ', óculos escuros' : '') + (o.beard ? ', de barba' : ''); }
    },
  },
  elenco: [
    { x: 6.1, z: -12.9, lv: 1, rot: 0.55, anim: 0, fala: 'Vento de terra às oito. Ninguém sai do porto antes disso.', outfit: { dress: false, epaulets: 0xd9a441, main: 0xf7f5ef, pants: 0xf7f5ef, shirt: 0xf7f5ef, tie: 0x14213d, skin: 1, hair: 0xa9a9a9, hairStyle: 'short', beard: true, hat: 'cap', hatColor: 0xf7f5ef, hatBand: 0x14213d, sash: 0xd9a441, gloves: 0xf7f5ef, propL: 'binoculars', accent: 0xd9a441, pocket: 0xd9a441, name: 'capitão Marchetti, de quepe branco e uniforme de gala com faixa dourada' } },
    { x: 4.2, z: -7.05, rot: 0, anim: 2, fala: 'O atum chegou de Sète hoje de manhã. Ainda está sorrindo.', outfit: { dress: false, robe: 'cross', fittedSleeves: true, main: 0xf6f3ec, pants: 0x1b1b1f, shirt: 0xf6f3ec, tie: 0xf6f3ec, skin: 2, hair: 0x1a1411, hairStyle: 'short', hat: 'hachimaki', hatColor: 0xf6f3ec, apron: 0x1f2a44, prop: 'skewer', name: 'chef Hiroshi, de faixa branca na cabeça e avental índigo' } },
    { x: 0.0, z: -12.35, lv: 1, rot: 0, anim: 14, fala: 'Quando o sol encostar no mar, eu solto o grave.', outfit: { dress: false, zipJacket: true, bangs: true, main: 0xc9ced6, pants: 0x16161a, shirt: 0x16161a, tie: 0x16161a, satin: true, skin: 4, hair: 0xff4fa3, hairStyle: 'bob', glasses: 'sun', earring: true, necklace: true, prop: 'mic', name: 'DJ Nova, de óculos escuros, cabelo rosa e jaqueta prateada' } },
    { x: -4.5, z: -7.05, rot: 0, anim: 7, fala: 'Este barco? Ganhei numa mão de pôquer. O anterior era maior.', outfit: { dress: false, openCollar: true, main: 0xe6d8b8, pants: 0xe6d8b8, shirt: 0xf6f3ec, tie: 0xf6f3ec, skin: 0, hair: 0xd9d9d9, hairStyle: 'quiff', glasses: 'sun', hat: 'fedora', hatColor: 0xeadfc0, hatBand: 0x5a3a22, prop: 'cigar', pocket: 0xc8322f, name: 'magnata Aristide Vlahos, de linho bege, panamá e charuto' } },
    { x: 2.6, z: 6.0, rot: 2.5, anim: 18, fala: 'Espera, a luz está perfeita. Mais uma. Só mais uma!', outfit: { dress: true, gown: false, satin: true, main: 0xff5d8f, skin: 1, hair: 0xd9b46a, hairStyle: 'wavy', glasses: 'sun', hat: 'flower', hatColor: 0xffffff, necklace: true, earring: true, accent: 0xd9a441, name: 'influencer Bella, de vestido rosa-chiclete tirando selfie' } },
    { x: -11.0, z: 8.35, rot: 0.6, anim: 19, fala: 'Nó de escota, nó de escota... quem amarrou isso foi um turista.', outfit: { dress: false, tee: true, main: 0xf6f3ec, pants: 0x1f2a44, shirt: 0xf6f3ec, tie: 0xf6f3ec, skin: 3, hair: 0x6b4a2b, hairStyle: 'short', beard: true, stripes: 0x1f2a44, hat: 'beanie', hatColor: 0xf6f3ec, hatBand: 0xc8322f, name: 'marinheiro Jean-Luc, de camisa listrada e boné de pompom vermelho' } },
    { x: 9.9, z: 4.3, rot: -0.3, anim: 0, fala: 'Papai comprou o porto. Ou foi o cassino? Sempre confundo.', outfit: { dress: true, gown: true, satin: true, main: 0xf8e8b0, skin: 0, hair: 0x8a3a22, hairStyle: 'wavy', hat: 'cowboy', hatColor: 0xf3e6c8, necklace: true, earring: true, accent: 0xd9a441, glass: 'coupe', drink: 0xf2d070, name: 'herdeira Céleste, de vestido esvoaçante e chapéu de abas largas' } },
    { x: 4.0, z: 8.45, rot: 0.3, anim: 0, fala: 'Lá embaixo tem uma âncora velha. E uma maleta que ninguém reclamou.', outfit: { dress: false, zipJacket: true, main: 0x16161a, pants: 0x16161a, shirt: 0x2a8acb, tie: 0x16161a, skin: 2, hair: 0x1a1411, hairStyle: 'short', stripes: 0x2a8acb, glasses: 'goggles', maskColor: 0x2a8acb, gloves: 0x16161a, name: 'mergulhador Rafa, de neoprene preto e máscara de mergulho azul' } },
  ],
  missoes: [
    { k: 'balde', label: 'Trocar a garrafa no balde de gelo', where: 'lounge branco, mesa de centro', s: [-4.5, -3.9], l: [-4.5, -5.3] },
    { k: 'sushi', label: 'Esconder o pendrive no sushi', where: 'mesa de sushi do chef', s: [4.2, -4.7], l: [4.2, -5.9] },
    { k: 'jetski', label: 'Soltar a amarra do jet-ski', where: 'popa, cunho de bombordo', s: [-8.6, 8.6], l: [-8.6, 12.8] },
    { k: 'bandeira', label: 'Hastear outra bandeira na popa', where: 'mastro da popa, boreste', s: [11.0, 8.5], l: [11.9, 9.1], hitRadius: 1.4 },
    { k: 'piscina', label: 'Ligar a luz subaquática da piscina', where: 'painel da piscina de borda infinita', s: [-8.0, 4.0], l: [-7.4, 4.4] },
    { k: 'guardasol', label: 'Fechar o guarda-sol de boreste', where: 'mesa com guarda-sol, à direita', s: [8.1, 1.9], l: [7.0, 0.8] },
    { k: 'radar', label: 'Desligar o radar pelo painel do timão', where: 'flybridge, posto de comando', s: [10.2, -13.3], l: [10.1, -14.6], lv: 1 },
    { k: 'vinil', label: 'Trocar o disco da DJ', where: 'flybridge, cabine da DJ', s: [2.3, -10.6], l: [1.0, -11.5], lv: 1 },
    { k: 'holofote', label: 'Apontar o holofote para o cassino', where: 'flybridge, guarda-corpo da frente', s: [-6.0, -8.9], l: [-6.0, -8.15], lv: 1 },
  ],
  build(K) {
    const T = K.T, M = K.M, R = K.r, Y1 = 3.2, WY = -1.9;
    // ------------------------------------------------------------ materiais
    const gel = K.mat(0xe9e4da, { roughness: 0.38, metalness: 0.05, envMapIntensity: 0.45 });
    const gelM = K.mat(0xeeebe4, { roughness: 0.5 });
    const chrome = K.metal(0xe8ebf0, 0.14), navy = K.mat(0x14213d, { roughness: 0.3, metalness: 0.25 }), goldLine = K.metal(0xd9a441, 0.25);
    const darkGlass = K.mat(0x141a28, { roughness: 0.06, metalness: 0.92, envMapIntensity: 1.5 });
    const leatherW = K.mat(0xf5f2ea, { roughness: 0.55 }), linenW = K.mat(0xf6f3ec, { roughness: 0.92 }), cushionN = K.mat(0x1f2a44, { roughness: 0.9 });
    const teakDark = K.mat(0x6a4426, { roughness: 0.6 }), lacquer = K.mat(0x121214, { roughness: 0.18, metalness: 0.2 }), hinoki = K.mat(0xe2c79a, { roughness: 0.7 });
    const rope = K.mat(0xd8c8a0, { roughness: 1 }), rubber = K.mat(0x2a2c30, { roughness: 0.8 });
    // instâncias com cor por cópia
    const instC = (geo, m, list, cols, o = {}) => { const im = K.inst(geo, m, list, o); const c = new T.Color(); list.forEach((p, i) => im.setColorAt(i, c.set(cols[i % cols.length]))); im.instanceColor.needsUpdate = true; return im; };
    // corda em curva (catenária) entre pontos
    const ropeLine = (pts, r = 0.025, m = rope) => { const cv = new T.CatmullRomCurve3(pts.map(p => new T.Vector3(p[0], p[1], p[2]))); return K.add(new T.TubeGeometry(cv, 24, r, 5, false), m, 0, 0, 0, { cast: false }); };

    // Troncos e copas do cais e da margem do hotel, com duas malhas instanciadas.
    const palmTrunks=[],palmCrowns=[],palmColors=[];
    const palm=(x,y,z,h)=>{
      const turn=R()*6;
      palmTrunks.push([x,y,z,turn,[1,h,1]]);
      palmCrowns.push([x+.185*Math.cos(turn),y+h-.038,z-.185*Math.sin(turn),turn,
        .96+.085*Math.cos(x*.3)]);
      palmColors.push([0xb2afa6,0xd0bbb2,0xc3b9ad][Math.abs(Math.round(x))%3]);
    };
    const flushPalms=()=>{
      const group=K.group();group.name='Palmeiras do porto';
      const trunkData=[[0,0],[.230,0],[.205,.032],[.161,.116],[.151,.39],[.157,.61],
        [.144,.786],[.178,.91],[.173,.963],[.117,1.014],[0,1.014]];
      const trunk=new T.LatheGeometry(trunkData.map(([r,y])=>new T.Vector2(r,y)),10);
      const pts=trunk.attributes.position;
      for(let k=0;k<pts.count;k++){
        const y=pts.getY(k);
        pts.setX(k,pts.getX(k)+.185*y*y);
      }
      trunk.computeVertexNormals();
      const bark=K.canvasTex(64,128,(ctx,w,h)=>{
        ctx.fillStyle='#e5cab9';ctx.fillRect(0,0,w,h);
        for(let i=0;i<29;i++){
          const y=4.4*i;
          ctx.fillStyle=i%3?'#b39b93':'#9a8585';
          ctx.beginPath();ctx.moveTo(0,y);
          ctx.quadraticCurveTo(w*.48,y+1.8,w,y);ctx.lineTo(w,y+1.1);
          ctx.quadraticCurveTo(w*.48,y+2.8,0,y+1.1);ctx.closePath();ctx.fill();
        }
      });
      instC(trunk,K.texMat(bark,{relief:.39,roughness:.90,emissive:0x68515a,emissiveIntensity:.31}),
        palmTrunks,palmColors,{parent:group,cast:false}).name='Troncos curvos com cicatrizes de folhas';
      const fronds=[],leafCount=12;
      const arch=(t,L,droop)=>new T.Vector3(t*L,Math.sin(Math.PI*t)*(.61+.22*droop)-t*t*droop,0);
      for(let f=0;f<9;f++){
        const bearing=f*2.399963,L=2.28+.63*Math.sin(f*1.66)**2,droop=.93-1.22*(f%4)/3;
        const orientation=new T.Matrix4().makeRotationY(bearing);
        const spine=[],spineIndex=[];
        for(let n=0;n<=10;n++){
          const t=n/10,p=arch(t,L,droop),w=.048*(1-.85*t);
          for(const offset of [-w,0,w]){
            spine.push(...p.clone().add(new T.Vector3(0,offset===0?w*.48:0,offset))
              .applyMatrix4(orientation).toArray());
          }
          if(n)for(let k=0;k<2;k++){
            const a=(n-1)*3+k,b=a+1,c=a+3,d=c+1;
            spineIndex.push(a,c,b,b,c,d);
          }
        }
        const rachis=new T.BufferGeometry();
        rachis.setAttribute('position',new T.Float32BufferAttribute(spine,3));
        rachis.setIndex(spineIndex);rachis.computeVertexNormals();
        fronds.push([rachis,f%2?0x8f8d6a:0xa09979]);
        for(const side of [-1,1])for(let n=0;n<leafCount;n++){
          const t=.14+(n+.5)*.82/leafCount,base=arch(t,L,droop);
          const width=(.14+.68*Math.sin(t*Math.PI))*(1-.29*t);
          const end=base.clone().add(new T.Vector3(.34+.09*t,-width*.49,side*width));
          const mid=base.clone().lerp(end,.60).add(new T.Vector3(0,.065,0));
          const points=[base,mid.clone().add(new T.Vector3(-.082,0,0)),
            mid.clone().add(new T.Vector3(.076,0,0)),end];
          const geo=new T.BufferGeometry();
          geo.setAttribute('position',new T.Float32BufferAttribute(points
            .flatMap(p=>p.applyMatrix4(orientation).toArray()),3));
          geo.setIndex(side>0?[0,2,1,1,2,3]:[0,1,2,1,3,2]);geo.computeVertexNormals();
          fronds.push([geo,[0x799270,0x587960,0x8c9e78,0x68896a][(f+n)%4]]);
        }
      }
      K.inst(K.juntar(fronds),K.vcol({side:T.DoubleSide,roughness:.87,
        emissive:0x526356,emissiveIntensity:.47}),palmCrowns,{parent:group,cast:false})
        .name='Nove frondes arqueadas com folíolos separados';
    };
    // ------------------------------------------------------------ texturas
    const teakTex = K.canvasTex(512, 512, (g, w, h) => {
      const n = 32, pw = w / n;
      for (let i = 0; i < n; i++) {
        let y = -R() * 200;
        while (y < h) { const L = 120 + R() * 220, v = R(); g.fillStyle = `rgb(${168 + v * 40},${112 + v * 30},${62 + v * 22})`; g.fillRect(i * pw, y, pw, L);
          for (let k = 0; k < 5; k++) { g.strokeStyle = `rgba(90,50,20,${0.08 + R() * 0.12})`; g.lineWidth = 0.8; g.beginPath(); const xx = i * pw + 2 + R() * (pw - 4); g.moveTo(xx, y); g.bezierCurveTo(xx + R() * 3 - 1.5, y + L * 0.3, xx + R() * 3 - 1.5, y + L * 0.6, xx, y + L); g.stroke(); }
          g.fillStyle = 'rgba(25,18,12,.85)'; g.fillRect(i * pw, y + L - 1.5, pw, 1.5); y += L; }
        g.fillStyle = 'rgba(25,18,12,.9)'; g.fillRect(i * pw + pw - 2, 0, 2, h);
      }
      K.grain(g, w, h, 8);
    }, [1, 1]);
    const teakNormal = MIRA_SURFACE_NORMAL(T, teakTex);
    const teak = K.texMat(teakTex, { normalMap: teakNormal, normalScale: new T.Vector2(0.16, 0.20),
      roughness: 0.63, envMapIntensity: 0.34 });
    teak.name='Teca do convés';
    const deckPiece = (x0, z0, x1, z1, y = 0) => {
      const geometry = new T.PlaneGeometry(x1 - x0, z1 - z0).rotateX(-Math.PI / 2);
      const uv = geometry.attributes.uv;
      for (let i = 0; i < uv.count; i++) {
        uv.setXY(i, (x0 + uv.getX(i) * (x1 - x0)) / 4, (-z1 + uv.getY(i) * (z1 - z0)) / 4);
      }
      return K.add(geometry, teak, (x0 + x1) / 2, y, (z0 + z1) / 2, { cast: false });
    };
    const marbleTex = K.canvasTex(512, 256, (g, w, h) => {
      g.fillStyle = '#f2efe9'; g.fillRect(0, 0, w, h);
      for (let k = 0; k < 40; k++) { g.strokeStyle = `rgba(${120 + R() * 60},${120 + R() * 50},${130 + R() * 50},${0.1 + R() * 0.25})`; g.lineWidth = 0.6 + R() * 2.2; g.beginPath(); let x = R() * w, y = R() * h; g.moveTo(x, y); for (let j = 0; j < 6; j++) { x += R() * 90 - 20; y += R() * 60 - 30; g.lineTo(x, y); } g.stroke(); }
      g.strokeStyle = 'rgba(200,160,90,.35)'; g.lineWidth = 1.2; for (let k = 0; k < 6; k++) { g.beginPath(); let x = R() * w, y = R() * h; g.moveTo(x, y); for (let j = 0; j < 5; j++) { x += R() * 80; y += R() * 50 - 25; g.lineTo(x, y); } g.stroke(); }
      K.grain(g, w, h, 5);
    });
    const marble = K.texMat(marbleTex, { roughness: 0.18, metalness: 0.02, envMapIntensity: 0.9 });
    // janelas espelhadas da superestrutura: reflexo do pôr do sol
    const mirrorTex = (w, h, cols, rows) => K.canvasTex(512, 256, (g, W, H) => {
      const gr = g.createLinearGradient(0, 0, 0, H); gr.addColorStop(0, '#2a2440'); gr.addColorStop(0.45, '#6a3a5a'); gr.addColorStop(0.62, '#d07a6a'); gr.addColorStop(0.7, '#1c1a26'); gr.addColorStop(1, '#0c0e16');
      g.fillStyle = gr; g.fillRect(0, 0, W, H);
      for (let k = 0; k < 14; k++) { g.fillStyle = `rgba(255,${190 + R() * 50},${150 + R() * 60},${0.05 + R() * 0.1})`; g.save(); g.translate(R() * W, 0); g.rotate(0.5); g.fillRect(0, -40, 6 + R() * 26, H * 2); g.restore(); }
      g.fillStyle = '#d8dce2'; for (let i = 0; i <= cols; i++) g.fillRect(i * W / cols - 2, 0, 4, H); for (let j = 0; j <= rows; j++) g.fillRect(0, j * H / rows - 2, W, 4);
    });
    const salonTex = mirrorTex(512, 256, 10, 1);
    const salonMat = new T.MeshStandardMaterial({ map: salonTex, emissiveMap: salonTex, emissive: 0xffffff, emissiveIntensity: 0.18, roughness: 0.08, metalness: 0.5, envMapIntensity: 1.2 });
    const bandTex = mirrorTex(512, 256, 16, 1);
    const bandMat = new T.MeshStandardMaterial({ map: bandTex, emissiveMap: bandTex, emissive: 0xffffff, emissiveIntensity: 0.15, roughness: 0.08, metalness: 0.5, envMapIntensity: 1.2 });

    // ------------------------------------------------------------ água do porto
    const waterTex = K.canvasTex(512, 512, (g, w, h) => {
      g.fillStyle = '#1d4560'; g.fillRect(0, 0, w, h);
      for (let k = 0; k < 1300; k++) { const x = R() * w, y = R() * h, l = 6 + R() * 30, warm = R() < 0.45; g.strokeStyle = warm ? `rgba(255,${150 + R() * 70},${110 + R() * 60},${0.06 + R() * 0.16})` : `rgba(${120 + R() * 60},${180 + R() * 50},${210 + R() * 40},${0.05 + R() * 0.12})`; g.lineWidth = 1 + R() * 1.8; g.beginPath(); g.moveTo(x, y); g.quadraticCurveTo(x + l / 2, y - 2, x + l, y); g.stroke(); }
    }, [60, 50]);
    const waterNormal = MIRA_SURFACE_NORMAL(T, waterTex);
    const waterMat = new T.MeshStandardMaterial({ color: 0x1d5f7e, map: waterTex, normalMap: waterNormal,
      normalScale: new T.Vector2(0.16, 0.31), roughness: 0.16, metalness: 0.37, envMapIntensity: 0.94,
      emissive: 0x2a1830, emissiveIntensity: 0.35 });
    const harborWater = K.add(new T.PlaneGeometry(700, 560).rotateX(-Math.PI / 2), waterMat, 0, WY, 10, { cast: false });
    harborWater.name = 'Água do porto';
    K.tick((dt, t) => {
      waterTex.offset.set(Math.sin(t * 0.05) * 0.04, t * 0.006);
      waterNormal.offset.set(t * 0.004, -t * 0.008);
    });
    // Os reflexos fixos usam a mesma textura e o mesmo plano, com cor e intensidade por vértice.
    {
      const positions = [], uvs = [], colors = [], indices = [];
      const addReflection = (x, z, radius, color, intensity) => {
        const offset = positions.length / 3;
        const tint = new T.Color(color).multiplyScalar(intensity);
        const yaw=.29+.14*Math.sin(x*.29+z*.43),c=Math.cos(yaw),s=Math.sin(yaw);
        for (const [u, v] of [[0, 0], [1, 0], [0, 1], [1, 1]]) {
          const width=(u*2-1)*radius*1.52,height=(1-v*2)*radius*.45;
          positions.push(x+width*c-height*s,WY+.020,z+width*s+height*c);
          uvs.push(u, v);
          colors.push(tint.r, tint.g, tint.b);
        }
        indices.push(offset, offset + 1, offset + 2, offset + 1, offset + 3, offset + 2);
      };
      for (let k = 0; k < 26; k++) addReflection(-16 - k * 3.2 + R() * 2, 14 + R() * 18 - k * 0.6, 0.8 + R() * 1.6, 0xffb060, 0.28);
      for (let k = 0; k < 18; k++) addReflection(-14 + R() * 30, 12 + R() * 14, 0.4 + R() * 0.8, 0xffc890, 0.18);
      const geometry = new T.BufferGeometry();
      geometry.setAttribute('position', new T.Float32BufferAttribute(positions, 3));
      geometry.setAttribute('uv', new T.Float32BufferAttribute(uvs, 2));
      geometry.setAttribute('color', new T.Float32BufferAttribute(colors, 3));
      geometry.setIndex(indices);
      const material = new T.MeshBasicMaterial({ map: K.radialTex, vertexColors: true, transparent: true,
        blending: T.AdditiveBlending, depthWrite: false, toneMapped: false });
      const reflections = K.add(geometry, material, 0, 0, 0, { cast: false, recv: false });
      reflections.name = 'Trilha solar da marina';
      reflections.renderOrder = 2;
      reflections.userData.noCol = true;
    }

    // ------------------------------------------------------------ casco do iate (popa em +z, proa lá no fundo)
    // Casco de costado contínuo, com bochechas na proa, quina de bojo e faixa de flutuação.
    const hullShape = new T.Shape();
    hullShape.moveTo(-12.8, -9.6);
    hullShape.lineTo(12.8, -9.6);
    hullShape.lineTo(12.8, 28);
    hullShape.quadraticCurveTo(12.6, 52, 0, 68);
    hullShape.quadraticCurveTo(-12.6, 52, -12.8, 28);
    hullShape.closePath();
    const deckTop = hullShape.clone();
    const poolCutout = new T.Path();
    poolCutout.moveTo(-7.05, -9.5); poolCutout.lineTo(-7.05, -4.55);
    poolCutout.lineTo(1.05, -4.55); poolCutout.lineTo(1.05, -9.5); poolCutout.closePath();
    deckTop.holes.push(poolCutout);
    const hull = K.group();
    hull.name = 'Casco Luna d’Oro';
    const skin = new T.BufferGeometry();
    const outline = hullShape.getPoints(20);
    if (outline[0].equals(outline.at(-1))) outline.pop();
    const sections = [
      { y: WY - 0.77, beam: 0.72, aft: 0.47, fore: 5.5, material: 1 },
      { y: WY - 0.42, beam: 0.87, aft: 0.31, fore: 2.8, material: 1 },
      { y: WY - 0.12, beam: 0.96, aft: 0.17, fore: 1.1, material: 1 },
      { y: WY + 0.21, beam: 1.00, aft: 0.06, fore: 0.5, material: 0 },
      { y: -0.77, beam: 1.006, aft: 0.00, fore: 0.16, material: 2 },
      { y: -0.72, beam: 1.007, aft: 0.00, fore: 0.13, material: 0 },
      { y: -0.18, beam: 1.002, aft: 0.00, fore: 0.04, material: 0 },
      { y: -0.036, beam: 1.00, aft: 0.00, fore: 0, material: 0 },
    ];
    const positions = [], indices = [], n = outline.length;
    sections.forEach(({y, beam, aft, fore, material}, row) => {
      for (const p of outline) {
        const u = (p.y + 9.6) / 77.6;
        positions.push(p.x * beam, y, -p.y - (1 - u) ** 3 * aft + u ** 3 * fore);
      }
      if (!row) return;
      const start = indices.length;
      for (let i = 0; i < n; i++) {
        const a = (row - 1) * n + i, b = (row - 1) * n + (i + 1) % n;
        const c = row * n + i, d = row * n + (i + 1) % n;
        indices.push(a, b, c, b, d, c);
      }
      skin.addGroup(start, indices.length - start, sections[row - 1].material);
    });
    skin.setAttribute('position', new T.Float32BufferAttribute(positions, 3));
    skin.setIndex(indices); skin.computeVertexNormals();
    K.add(skin, [gel, navy, goldLine], 0, 0, 0, { parent: hull, cast: false }).name = 'Costado modelado';
    const deckPlate = new T.ShapeGeometry(deckTop, 20).rotateX(-Math.PI / 2);
    K.add(deckPlate, gelM, 0, -0.042, 0, { parent: hull, cast: false });
    const guardRubber = K.mat(0x252f3c, { roughness: 0.55, metalness: 0.16 });
    for (const side of [-1, 1]) {
      K.box(0.082, 0.11, 36.8, guardRubber, side * 12.82, -0.228, -9.04, { parent: hull, cast: false });
      K.box(0.058, 0.035, 36.9, gelM, side * 12.827, -0.172, -9.02, { parent: hull, cast: false });
    }
    const ports = [];
    for (let z = -6; z > -60; z -= 2.2) {
      for (const side of [-1, 1]) {
        if (z <= -28 && R() >= 0.7) continue;
        const bow = Math.max(0, (-z - 28) / 40);
        const r = 12.8 * (1 - bow * bow * 0.88);
        ports.push([side * r, -1.04, z, side * (Math.PI / 2 - bow * 0.70)]);
      }
    }
    const ovalGlass = new T.CylinderGeometry(0.158, 0.158, 0.043, 12).rotateX(Math.PI / 2).scale(1.16, 0.79, 1);
    const portFrame = new T.TorusGeometry(0.158, 0.018, 5, 14).scale(1.16, 0.79, 1);
    K.inst(ovalGlass, darkGlass, ports, { parent: hull, cast: false });
    K.inst(portFrame, chrome, ports, { parent: hull, cast: false });
    // Espelho de popa com nome em letras de metal e janela de inspeção da piscina.
    const sternGlyphs={
      L:[[[0,0],[.62,0],[.62,.17],[.19,.17],[.19,1],[0,1]]],
      U:[[[0,.27],[.075,.10],[.23,0],[.50,0],[.65,.10],[.72,.27],[.72,1],[.54,1],
        [.54,.30],[.49,.19],[.39,.16],[.32,.16],[.22,.19],[.18,.30],[.18,1],[0,1]]],
      N:[[[0,0],[.18,0],[.18,.66],[.57,0],[.73,0],[.73,1],[.55,1],[.55,.34],[.16,1],[0,1]]],
      A:[[[0,0],[.18,0],[.26,.233],[.50,.233],[.58,0],[.77,0],[.451,1],[.313,1]],
        [[.309,.402],[.451,.402],[.380,.669]]],
      D:[[[0,0],[.37,0],[.56,.08],[.69,.24],[.74,.51],[.68,.78],[.55,.93],[.37,1],[0,1]],
        [[.18,.17],[.34,.17],[.49,.24],[.55,.38],[.55,.64],[.48,.77],[.34,.83],[.18,.83]]],
      O:[[[.23,0],[.53,0],[.69,.12],[.77,.29],[.77,.71],[.69,.88],[.53,1],[.23,1],
        [.08,.88],[0,.71],[0,.29],[.08,.12]],
        [[.258,.18],[.510,.18],[.583,.26],[.60,.36],[.60,.64],[.583,.74],[.510,.82],
          [.258,.82],[.198,.76],[.178,.64],[.178,.36],[.198,.24]]],
      R:[[[0,0],[.18,0],[.18,.40],[.316,.40],[.548,0],[.76,0],[.518,.420],
        [.649,.485],[.718,.62],[.718,.83],[.634,.945],[.48,1],[0,1]],
        [[.18,.57],[.45,.57],[.524,.62],[.54,.72],[.517,.785],[.446,.83],[.18,.83]]],
      M:[[[0,0],[.17,0],[.17,.69],[.411,.225],[.516,.225],[.759,.69],[.759,0],[.932,0],
        [.932,1],[.775,1],[.465,.465],[.16,1],[0,1]]],
      C:[[[.67,.09],[.53,0],[.25,0],[.085,.116],[0,.295],[0,.708],[.085,.885],[.25,1],
        [.54,1],[.69,.894],[.575,.751],[.492,.823],[.282,.823],[.191,.72],[.176,.59],
        [.176,.41],[.191,.28],[.282,.173],[.485,.173],[.576,.248]]],
      "'":[[[0,.70],[.12,.70],[.20,1],[.028,1]]]
    };
    const lettering=K.group(6.6,-.45,9.614,0,hull);
    lettering.name='Inscrição náutica da popa';
    const sternLetters=(text,width,height,y,name,material)=>{
      const widthOf=letter=>letter===' '?.32:Math.max(...sternGlyphs[letter][0].map(p=>p[0]))+.135;
      const scale=width/[...text].reduce((sum,letter)=>sum+widthOf(letter),0);
      const parts=[];
      let x=-width/2;
      const coords=outline=>outline.map(p=>new T.Vector2(p[0]*scale,p[1]*height));
      for(const letter of text){
        if(letter!==' '){
          const [outline,...counters]=sternGlyphs[letter];
          const shape=new T.Shape(coords(outline));shape.closePath();
          for(const counter of counters){
            const hole=new T.Path(coords(counter));hole.closePath();shape.holes.push(hole);
          }
          parts.push([new T.ExtrudeGeometry(shape,{depth:.034,bevelEnabled:true,
            bevelSize:.008,bevelThickness:.009,bevelSegments:1,curveSegments:1})
            .translate(x,y-height/2,0),0xffffff]);
        }
        x+=widthOf(letter)*scale;
      }
      K.merge(parts,material,{parent:lettering,cast:false}).name=name;
    };
    sternLetters("LUNA D'ORO",5.72,.63,0,'Letras de latão do Luna d’Oro',
      K.metal(0xb88b42,.34));
    sternLetters('MONACO',1.94,.243,-.60,'Letras de esmalte azul do porto de registro',
      K.mat(0x182c46,{roughness:.39,metalness:.24}));
    const rearAqua = K.group(-3.0, -0.55, 9.62, 0, hull);
    rearAqua.name = 'Janela da piscina na popa';
    K.add(MIRA_BEVELED_PANEL(T, 7.69, 0.84, 0.11, 0.07), darkGlass, 0, 0, 0, { parent: rearAqua, cast: false });
    const aquaWin = K.add(MIRA_BEVELED_PANEL(T, 7.53, 0.69, 0.04, 0.055),
      new T.MeshStandardMaterial({color:0x386c83,emissive:0x40d3e5,emissiveIntensity:0.56,roughness:0.16,metalness:0.11}),
      0, 0, 0.064, { parent: rearAqua, cast: false });
    aquaWin.name = 'Vidro iluminado da piscina';
    for (const x of [-2.48, 0, 2.48]) K.box(0.028, 0.72, 0.025, chrome, x, 0, 0.093,
      { parent: rearAqua, cast: false });
    // Plataforma de banho equipada com duas escadas e uma escada vertical de inox.
    {
      const landing=K.group(0,WY+.55,0);landing.name='Plataforma de banho de teca';
      deckPiece(-11.4,9.6,11.4,12.2,WY+.55).name='Teca contínua da plataforma de banho';
      const support=K.mat(0xc2a7b0,{roughness:.51,metalness:.23,emissive:0x8b6373,emissiveIntensity:.32});
      const lit=K.glow(0xf1c296,.68),outline=K.vcol({roughness:.64,emissive:0x70515e,emissiveIntensity:.34});
      const plinth=MIRA_BEVELED_PANEL(T,22.8,.50,2.58,.072);
      K.add(plinth,support,0,-.309,10.9,{parent:landing,cast:false}).name='Estrutura chanfrada da plataforma';
      K.add(MIRA_BEVELED_PANEL(T,22.81,.072,.085,.018),chrome,0,-.053,12.211,
        {parent:landing,cast:false}).name='Filete polido junto ao bordo de popa';
      for(const x of [-10.54,-5.6,5.6,10.54]){
        K.add(MIRA_BEVELED_PANEL(T,.535,.122,.042,.022),rubber,x,-.214,12.213,
          {parent:landing,cast:false}).name='Borracha anti-impacto aparafusada';
      }
      const tubular=(pts,r)=>new T.TubeGeometry(new T.CatmullRomCurve3(
        pts.map(p=>new T.Vector3(...p))),20,r,10,false);
      for(const side of [-1,1]){
        const run=K.group(side*10.6,0,0,0,landing);
        run.name='Escada da plataforma de banho';
        const nosing=[],tread=MIRA_BEVELED_PANEL(T,1.107,.050,.442,.022);
        for(let i=0;i<4;i++){
          const h=(i+1)*.33,z=11.30-i*.45;
          K.add(tread,teakDark,0,h-.018,z,{parent:run,cast:false}).name='Degrau de teca recortado';
          K.add(MIRA_BEVELED_PANEL(T,1.057,.286,.069,.019),gel,0,h-.170,z+.179,
            {parent:run,cast:false}).name='Espelho branco do degrau';
          for(let j=0;j<4;j++){
            nosing.push([new T.BoxGeometry(.976,.011,.013).translate(0,h+.013,z+.10-j*.045),0x6e5061]);
          }
          nosing.push([MIRA_BEVELED_PANEL(T,1.088,.032,.075,.013).translate(0,h+.004,z+.198),0xaf929e]);
          K.add(MIRA_BEVELED_PANEL(T,.145,.035,.023,.008),lit,0,h-.084,z+.218,
            {parent:run,cast:false}).name='Luz baixa no espelho do degrau';
        }
        K.merge(nosing,outline,{parent:run,cast:false}).name='Filetes e ranhuras antiderrapantes';
        const stringer=new T.Shape();
        stringer.moveTo(9.73,.018);stringer.lineTo(11.53,.018);
        for(let i=0;i<4;i++){
          const z=11.53-i*.45,h=(i+1)*.33-.012;
          stringer.lineTo(z,h);stringer.lineTo(z-.45,h);
        }
        stringer.closePath();
        const cheek=new T.ExtrudeGeometry(stringer,{depth:.037,bevelEnabled:false})
          .rotateY(-Math.PI/2).translate(.0185,0,0);
        for(const x of [-.514,.514]){
          K.add(cheek,gel,x,0,0,{parent:run,cast:false}).name='Longarina lateral escalonada';
        }
        const railLocal=.539*side;
        K.add(tubular([[railLocal,.04,11.65],[railLocal,.642,11.60],
          [railLocal,.793,11.386],[railLocal,1.172,10.83],[railLocal,1.543,10.34],
          [railLocal,1.773,9.923],[railLocal,1.62,9.732]],.027),
          chrome,0,0,0,{parent:run,cast:false}).name='Corrimão curvo da escada de banho';
        for(const [y,z] of [[.044,11.65],[.674,10.89],[1.322,9.84]]){
          K.add(new T.CylinderGeometry(.048,.054,.027,12),chrome,railLocal,y,z,
            {parent:run,cast:false}).name='Flange de apoio do corrimão';
        }
        K.add(tubular([[railLocal,.638,10.89],[railLocal,.97,10.89],[railLocal,1.163,10.837]],.019),
          chrome,0,0,0,{parent:run,cast:false}).name='Montante intermediário do corrimão';
      }

      const ladder=K.group(4,0,0,0,landing);ladder.name='Escada vertical de inox na abertura da popa';
      for(const x of [-.259,.259]){
        const grip=[[x,.039,10.005],[x,.22,10.005],[x,1.333,10.005],[x,1.69,9.99],
          [x,1.827,9.822],[x,1.761,9.638],[x,1.38,9.566]];
        K.add(tubular(grip,.027),chrome,0,0,0,{parent:ladder,cast:false}).name='Montante com pega arredondada';
        K.cyl(.057,.057,.029,chrome,x,.038,10.005,{parent:ladder,cast:false},12)
          .name='Sapata do montante na teca';
        K.cyl(.054,.054,.027,chrome,x,1.362,9.566,{parent:ladder,cast:false},12)
          .name='Sapata do montante no convés';
      }
      const ladderSteps=[];
      for(let i=0;i<4;i++){
        const y=.236+i*.272;
        ladderSteps.push([MIRA_BEVELED_PANEL(T,.524,.028,.136,.018).translate(0,y,10.020),0xae9aa8]);
        for(let j=0;j<3;j++){
          ladderSteps.push([new T.BoxGeometry(.441,.008,.010).translate(0,y+.018,9.991+j*.027),0x776577]);
        }
      }
      K.merge(ladderSteps,outline,{parent:ladder,cast:false}).name='Quatro travessas vazadas com textura de apoio';
    }

    // Defensas moldadas, com tiras e amarra acima da borracha.
    {
      const fenders=K.group();
      fenders.name='Defensas penduradas';
      const plugs=[];
      for(const x of [-11.6,-6.8,6.8,11.6]) plugs.push([x,WY-0.04,12.39,0]);
      for(let z=6;z>-40;z-=5.5) for(const sign of [-1,1]) plugs.push([sign*13.05,-0.90,z,0]);
      const bumper=new T.LatheGeometry([[0,-0.49],[0.071,-0.485],[0.15,-0.437],[0.176,-0.365],
        [0.184,-0.19],[0.186,0.19],[0.174,0.365],[0.148,0.428],[0.085,0.478],[0,0.495]]
        .map(([r,y])=>new T.Vector2(r,y)),12);
      const sleeve=K.mat(0x293752,{roughness:0.66,metalness:0.08});
      K.inst(bumper,sleeve,plugs,{parent:fenders,cast:false});
      const belt=new T.TorusGeometry(0.163,0.009,5,12).rotateX(Math.PI/2);
      for(const offset of [-0.382,0.382]) K.inst(belt,rubber,plugs.map(([x,y,z])=>[x,y+offset,z]),
        {parent:fenders,cast:false});
      for(const [x,y,z] of plugs) {
        const topY = z>12 ? WY+0.58 : 0;
        const eye = y+0.47, length=topY-eye;
        K.torus(0.038,0.008,chrome,x,eye+0.031,z,{parent:fenders,cast:false},5,9);
        if(length>0)K.cyl(0.009,0.009,length,rope,x,eye+length/2,z,{parent:fenders,cast:false},5);
      }
    }

    // ------------------------------------------------------------ deck principal (nível 0): teca recortada em volta da piscina
    deckPiece(-12.8, -9.3, 12.8, 4.6);
    deckPiece(-12.8, 4.6, -7.0, 9.6); deckPiece(1.0, 4.6, 12.8, 9.6);
    {
      const edge=K.group(0,0,9.60);edge.name='Soleira drenante da piscina na popa';
      const drain=K.vcol({metalness:.49,roughness:.40,emissive:0x83818b,emissiveIntensity:.24});
      const darkChannel=K.mat(0x584356,{roughness:.77,emissive:0x433542,emissiveIntensity:.29});
      K.add(MIRA_BEVELED_PANEL(T,8.106,.036,.171,.009),darkChannel,-3.002,-.013,-.010,
        {parent:edge,cast:false}).name='Calha rebaixada sob os vãos';
      for(const [a,b] of [[-12.85,-7.068],[1.064,12.85]]){
        K.add(MIRA_BEVELED_PANEL(T,b-a,.058,.136,.025),gelM,(a+b)*.5,.015,.014,
          {parent:edge,cast:false}).name='Remate chanfrado da soleira lateral';
      }
      const grating=[
        [MIRA_BEVELED_PANEL(T,8.16,.035,.047,.012).translate(-3.002,.030,-.074),0xc9bac1],
        [MIRA_BEVELED_PANEL(T,8.16,.041,.049,.011).translate(-3.002,.033,.070),0xe6d6d0],
      ];
      for(let i=0;i<32;i++){
        const x=-7.0+(i+.5)*.25;
        grating.push([new T.BoxGeometry(.138,.023,.110).translate(x,.030,-.002),i%2?0xab9bad:0xc3b5bc]);
      }
      K.merge(grating,drain,{parent:edge,cast:false}).name='Grelha de inox com trinta e duas travessas';
    }
    // guarda-corpo de vidro com corrimão cromado (laterais e popa)
    const railGlass = K.mat(0xd8ecf5, { roughness: 0.05, metalness: 0.1, transparent: true, opacity: 0.22, envMapIntensity: 1.4, depthWrite: false });
    const pane=MIRA_BEVELED_PANEL(T,0.031,1,1,0.008);
    const rail=(x0,z0,x1,z1,y=0,h=1.0)=>{
      const length=Math.hypot(x1-x0,z1-z0), yaw=Math.atan2(x1-x0,z1-z0);
      const cx=(x0+x1)/2,cz=(z0+z1)/2, count=Math.max(1,Math.round(length/1.6));
      const panels=[],posts=[];
      for(let i=0;i<=count;i++) {
        const u=i/count;
        posts.push([x0+(x1-x0)*u,y+h/2,z0+(z1-z0)*u]);
        if(i<count) panels.push([x0+(x1-x0)*(i+0.5)/count,y+h*0.51,z0+(z1-z0)*(i+0.5)/count,
          yaw,[1,h-0.126,length/count-0.038]]);
      }
      const barrier=K.group();
      barrier.name='Guarda-corpo de vidro';
      K.inst(pane,railGlass,panels,{parent:barrier,cast:false});
      K.add(new T.CylinderGeometry(0.034,0.034,length,8).rotateX(Math.PI/2),chrome,cx,y+h,cz,
        {parent:barrier,ry:yaw,cast:false});
      K.box(0.035,0.052,length,navy,cx,y+0.055,cz,{parent:barrier,ry:yaw,cast:false});
      K.inst(new T.CylinderGeometry(0.022,0.026,h,7),chrome,posts,{parent:barrier,cast:false});
    };
    rail(-12.65, -9.2, -12.65, 9.5); rail(12.65, -9.2, 12.65, 9.5);
    rail(-12.65, 9.5, -7.1, 9.5); rail(1.1, 9.5, 3.6, 9.5); rail(4.4, 9.5, 12.65, 9.5);
    // Boias com cinta de borracha, cunhos aparafusados e espias com trama contínua.
    const mooring=K.group();mooring.name='Equipamento de amarração da popa';
    const metalFasten=K.vcol({roughness:.57,metalness:.49,emissive:0x6e5367,emissiveIntensity:.38});
    const marinePaint=K.vcol({roughness:.68,emissive:0x623a4b,emissiveIntensity:.42});
    const safetyRing=(x,y,z,ry)=>{
      const ring=K.group(x,y,z,ry,mooring);ring.name='Boia salva-vidas com faixas e cabo';
      const parts=[];
      for(let i=0;i<8;i++){
        const angle=i*Math.PI*.25;
        parts.push([new T.TorusGeometry(.314,.084,10,12,Math.PI*.25+.0007).rotateZ(angle),
          [0xba583d,0xe5c7af][i%2]]);
      }
      for(let i=0;i<4;i++){
        const a=(i+.42)*Math.PI/2;
        parts.push([new T.TorusGeometry(.081,.009,5,13).rotateY(Math.PI/2).translate(.313,0,0)
          .rotateZ(a),0xa77c6a]);
      }
      K.merge(parts,marinePaint,{parent:ring,cast:false}).name='Anel flutuante e quatro faixas intercaladas';
      const lanyard=[];
      for(let i=0;i<=32;i++){
        const a=i*Math.PI/16,r=.407+.015*Math.cos(a*4);
        lanyard.push(new T.Vector3(Math.cos(a)*r,Math.sin(a)*r,.027+.020*Math.cos(a*4)));
      }
      K.add(new T.TubeGeometry(new T.CatmullRomCurve3(lanyard),32,.010,6,false),rope,
        0,0,0,{parent:ring,cast:false}).name='Cabo de pega ao redor da boia';
      K.add(MIRA_BEVELED_PANEL(T,.105,.188,.048,.020),chrome,0,.276,-.082,
        {parent:ring,cast:false}).name='Berço da boia no guarda-corpo';
    };
    safetyRing(-12.72,.62,2.6,Math.PI/2);safetyRing(12.72,.62,-1,Math.PI/2);
    safetyRing(-10,.62,9.56,0);safetyRing(-12.72,Y1+.62,-12.5,Math.PI/2);

    const cleat=(x,z,yaw)=>{
      const post=K.group(x,0,z,yaw,mooring);post.name='Cunho com duas pontas curvas';
      const curve=new T.CatmullRomCurve3([[-.213,.133,0],[-.167,.109,0],
        [0,.104,0],[.167,.109,0],[.213,.133,0]].map(p=>new T.Vector3(...p)));
      const parts=[
        [MIRA_BEVELED_PANEL(T,.355,.024,.143,.031).translate(0,.015,0),0xb095a3],
        [new T.TubeGeometry(curve,17,.032,10,false),0xc4afbc],
      ];
      for(const s of [-1,1]){
        parts.push([new T.CylinderGeometry(.028,.039,.084,9).translate(s*.094,.054,0),0xaa939f],
          [new T.SphereGeometry(.032,10,7).translate(s*.213,.133,0),0xc4afbc]);
        for(const k of [-1,1]){
          parts.push([new T.CylinderGeometry(.012,.014,.009,8).translate(s*.128,.030,k*.041),0x7a6579]);
        }
      }
      K.merge(parts,metalFasten,{parent:post,cast:false}).name='Base com quatro parafusos e chifres abaulados';
      if(z>9){
        for(const pitch of [-.052,.014,.058]){
          K.torus(.035,.009,rope,pitch,.105,0,{parent:post,ry:Math.PI/2,cast:false},6,13)
            .name='Voltas da amarra sobre o cunho';
        }
      }
      return new T.Vector3(x,.134,z+.02);
    };
    const lines={
      west:cleat(-11.8,9.25,.04),ski:cleat(-8.6,9.25,-.04),
      tender:cleat(8.8,9.25,.045),east:cleat(11.4,9.25,-.055),
    };
    cleat(-12.2,0,Math.PI/2);cleat(12.2,-6,Math.PI/2);
    const weave=K.canvasTex(64,96,(ctx,w,h)=>{
      ctx.fillStyle='#b89987';ctx.fillRect(0,0,w,h);
      for(let i=-4;i<9;i++){
        ctx.strokeStyle=i%2?'#d1aea0':'#856875';ctx.lineWidth=4.5;
        ctx.beginPath();ctx.moveTo(-5,i*15);ctx.lineTo(w+5,i*15+42);ctx.stroke();
        ctx.strokeStyle='#a68783';ctx.lineWidth=1;
        ctx.beginPath();ctx.moveTo(-5,i*15+2);ctx.lineTo(w+5,i*15+44);ctx.stroke();
      }
    },[1,1]);
    const woven=K.texMat(weave,{relief:.30,roughness:.91,emissive:0x6f4d62,emissiveIntensity:.43});
    const ropeSide=new T.Vector3(1,0,0);
    const braided=(name,origin,radius,sag,destination)=>{
      const radial=9,rings=30,p=[],n=[],uv=[],indices=[];
      for(let row=0;row<=rings;row++)for(let i=0;i<=radial;i++){
        p.push(0,0,0);n.push(0,1,0);uv.push(i/radial,row/rings*32);
        if(row&&i){
          const k=p.length/3-1,stride=radial+1;
          indices.push(k-stride-1,k-stride,k-1,k-stride,k,k-1);
        }
      }
      const geometry=new T.BufferGeometry();
      const vertex=new T.Float32BufferAttribute(p,3).setUsage(T.DynamicDrawUsage);
      const normals=new T.Float32BufferAttribute(n,3).setUsage(T.DynamicDrawUsage);
      geometry.setAttribute('position',vertex);geometry.setAttribute('normal',normals);
      geometry.setAttribute('uv',new T.Float32BufferAttribute(uv,2));geometry.setIndex(indices);
      const mesh=K.add(geometry,woven,0,0,0,{parent:mooring,cast:false});
      mesh.name=name;mesh.frustumCulled=false;mesh.userData.noCol=true;mesh.raycast=()=>{};
      const center=new T.Vector3(),tangent=new T.Vector3(),basis=new T.Vector3(),perp=new T.Vector3();
      const step=new T.Vector3(),tip=new T.Vector3(),offset=new T.Vector3();
      const sync=()=>{
        destination(tip);
        step.copy(tip).sub(origin);
        const length=step.length(),sagWeight=Math.min(sag,Math.abs(step.y)*.29);
        const coords=geometry.attributes.uv;
        for(let row=0;row<=rings;row++){
          const t=row/rings;
          center.copy(origin).addScaledVector(step,t);
          center.y-=sagWeight*Math.sin(t*Math.PI);
          tangent.copy(step);tangent.y-=Math.PI*sagWeight*Math.cos(t*Math.PI);tangent.normalize();
          basis.crossVectors(tangent,ropeSide).normalize();perp.crossVectors(tangent,basis);
          for(let i=0;i<=radial;i++){
            const angle=i/radial*Math.PI*2,k=row*(radial+1)+i;
            offset.copy(basis).multiplyScalar(Math.cos(angle)).addScaledVector(perp,Math.sin(angle));
            const local=radius*(.968+.032*Math.cos(angle*3+t*Math.PI*2*length/.133));
            vertex.setXYZ(k,center.x+offset.x*local,center.y+offset.y*local,center.z+offset.z*local);
            normals.setXYZ(k,offset.x,offset.y,offset.z);
            coords.setY(k,t*length/.196);
          }
        }
        vertex.needsUpdate=true;normals.needsUpdate=true;coords.needsUpdate=true;
      };
      sync();
      K.tick(()=>{if(mesh.visible)sync();});
      return mesh;
    };
    const buoys=[
      [-14,26,0xbc564d,'Boia de amarração de bombordo'],
      [15,27,0xe1cbbd,'Boia de amarração de boreste'],
      [-26,30,0xb2574e,'Boia de fundeio vermelha'],
      [30,32,0x627d6a,'Boia de fundeio verde'],
    ].map(([x,z,color,name],i)=>{
      const boat=K.group(x,WY+.05,z,0,mooring);
      boat.name=name;
      const paint=K.mat(color,{roughness:.66,emissive:color,emissiveIntensity:.26});
      K.lathe([[0,-.326],[.198,-.314],[.337,-.233],[.405,-.074],[.416,.043],
        [.381,.142],[.322,.217],[.222,.273],[.149,.292],[0,.292]],
        paint,0,0,0,{parent:boat,cast:false},22).name='Corpo flutuante parcialmente imerso';
      K.torus(.397,.027,rubber,0,.022,0,{parent:boat,rx:Math.PI/2,cast:false},6,25)
        .name='Cinta de borracha da boia';
      K.lathe([[0,0],[.118,0],[.112,.026],[.064,.035],[.055,.077],[0,.08]],chrome,
        0,.278,0,{parent:boat,cast:false},14).name='Flange de metal da boia';
      K.torus(.062,.014,chrome,0,.391,0,{parent:boat,cast:false},7,19).name='Olhal superior do cabo';
      for(let j=0;j<4;j++){
        const a=j*Math.PI/2;
        K.add(MIRA_BEVELED_PANEL(T,.094,.044,.021,.010),K.glow(0xd0a892,.61),
          Math.sin(a)*.376,.118,Math.cos(a)*.376,{parent:boat,ry:a,cast:false});
      }
      K.tick((dt,t)=>{
        boat.position.y=WY+.052+.046*Math.sin(t*1.3+i);
        boat.rotation.z=.020*Math.sin(t*.91+i);
        boat.updateMatrix();
      });
      return boat;
    });
    const tieToBuoy=(boat,point)=>point.set(0,.391,0).applyMatrix4(boat.matrix);
    buoys.forEach(boat=>boat.updateMatrix());
    braided('Espia trançada de bombordo',lines.west,.029,.57,target=>tieToBuoy(buoys[0],target));
    braided('Espia trançada de boreste',lines.east,.029,.57,target=>tieToBuoy(buoys[1],target));

    // Espreguiçadeiras de teca com ferragens reclináveis e tecido de convés.
    const chaiseFrame=K.vcol({roughness:.69,emissive:0x583e50,emissiveIntensity:.42});
    const chaiseMetal=K.vcol({roughness:.48,metalness:.56,emissive:0x6c515f,emissiveIntensity:.41});
    const chaiseLinen=K.mat(0xe8d4d4,{roughness:.89,emissive:0xa5858d,emissiveIntensity:.30});
    const chaiseThread=K.mat(0xb498a3,{roughness:.90,emissive:0x82676e,emissiveIntensity:.35});
    const deckPart=(w,h,d,r)=>MIRA_BEVELED_PANEL(T,w,h,d,r);
    const deckRod=(a,b,r)=>{
      const from=new T.Vector3(...a),step=new T.Vector3(...b).sub(from);
      const q=new T.Quaternion().setFromUnitVectors(new T.Vector3(0,1,0),step.clone().normalize());
      return new T.CylinderGeometry(r,r,step.length(),8)
        .applyMatrix4(new T.Matrix4().makeRotationFromQuaternion(q))
        .translate(...from.addScaledVector(step,.5).toArray());
    };
    const chaiseBoards=[];
    for(const x of [-.337,.337]){
      chaiseBoards.push([deckPart(.064,.089,1.943,.019).translate(x,.301,0),0x9e7866]);
      for(const z of [-.779,.768]){
        chaiseBoards.push([deckPart(.063,.281,.077,.018).rotateZ(Math.sign(x)*.09)
          .translate(x,.153,z),0x86636a],
          [new T.CylinderGeometry(.048,.045,.028,10).translate(x,.013,z),0x645664]);
      }
    }
    for(const z of [-.924,-.23,.274,.924]){
      chaiseBoards.push([deckPart(.724,.066,.072,.019).translate(0,.301,z),0xb58b72]);
    }
    for(let i=0;i<9;i++){
      chaiseBoards.push([deckPart(.632,.044,.102,.013).translate(0,.329,-.210+i*.125),i%2?0x876674:0x9f7870]);
    }
    const deckChaise=K.juntar(chaiseBoards);
    const deckCushion=(w,h,d,r)=>{
      const geo=K.rbox(w,h,d,r);
      geo.computeBoundingBox();
      const actual=geo.boundingBox.getSize(new T.Vector3());
      return geo.scale(w/actual.x,h/actual.y,d/actual.z);
    };
    const cushionBase=deckCushion(.652,.098,1.239,.035);
    const cushionHead=deckCushion(.644,.102,.656,.044);
    const seams=(w,l,h)=>{
      const pts=[];
      for(let i=0;i<4;i++){
        const signX=i===0||i===3?1:-1,signZ=i<2?1:-1;
        const from=Math.atan2(signZ,signX)-Math.PI/4;
        for(let step=0;step<=4;step++){
          const a=from+step*Math.PI/8;
          pts.push(new T.Vector3(signX*(w*.5-.031)+.031*Math.cos(a),h,
            signZ*(l*.5-.031)+.031*Math.sin(a)));
        }
      }
      return new T.TubeGeometry(new T.CatmullRomCurve3(pts,true,'centripetal'),36,.0033,5,true);
    };
    const seatSeam=seams(.633,1.23,.032),headSeam=seams(.622,.639,.034);
    const towelGeometry=()=>{
      const p=[],uv=[],faces=[],rows=15,cols=11;
      for(let row=0;row<=rows;row++)for(let col=0;col<=cols;col++){
        const v=row/rows,u=col/cols;
        const x=(u-.5)*(.491+.032*Math.sin(v*Math.PI)),z=(v-.5)*.856,
          wrinkle=.0047*Math.cos(u*26+v)*(.51+.49*Math.cos(v*7)**2),
          drop=.016*Math.max(0,(v-.89)/.11)**2;
        p.push(x,wrinkle-drop,z);uv.push(u,v);
        if(row&&col){
          const i=p.length/3-1,n=cols+1;
          faces.push(i-n-1,i-1,i-n,i-1,i,i-n);
        }
      }
      const geo=new T.BufferGeometry();
      geo.setAttribute('position',new T.Float32BufferAttribute(p,3));
      geo.setAttribute('uv',new T.Float32BufferAttribute(uv,2));
      geo.setIndex(faces);geo.computeVertexNormals();return geo;
    };
    const wovenTowel=towelGeometry();
    const towelWeave=K.canvasTex(128,256,(ctx,w,h)=>{
      ctx.fillStyle='#d2c1c8';ctx.fillRect(0,0,w,h);
      ctx.fillStyle='#9a8997';
      for(let x=1;x<w;x+=5)ctx.fillRect(x,0,1,h);
      for(let y=3;y<h;y+=6)ctx.fillRect(0,y,w,1);
      for(const y of [8,17,h-17,h-8]){
        ctx.fillStyle='#a98795';ctx.fillRect(0,y,w,2);
      }
    });
    const chaiseTowels=new Map();
    const deckTowelMaterial=color=>{
      if(!chaiseTowels.has(color)){
        chaiseTowels.set(color,K.texMat(towelWeave,{color,roughness:.94,relief:.31,
          side:T.DoubleSide,emissive:color,emissiveIntensity:.14}));
      }
      return chaiseTowels.get(color);
    };
    const lounger=(x,z,ry,y=0,towel=0xf6f3ec)=>{
      const seat=K.group(x,y,z,ry);seat.name='Espreguiçadeira de teca com encosto inclinado';
      K.add(deckChaise,chaiseFrame,0,0,0,{parent:seat,cast:false}).name='Estrado de nove ripas e quatro pés';
      K.add(cushionBase,chaiseLinen,0,.393,.338,{parent:seat,cast:false}).name='Almofada longa do assento';
      K.add(seatSeam,chaiseThread,0,.393,.338,{parent:seat,cast:false}).name='Costura do assento';
      const back=K.group(0,.416,-.269,0,seat);back.name='Encosto inclinado com dobradiça';
      back.rotation.x=.66;
      K.add(deckPart(.687,.043,.690,.018),teakDark,0,-.039,-.330,{parent:back,cast:false}).name='Base de teca do encosto';
      K.add(cushionHead,chaiseLinen,0,.022,-.336,{parent:back,cast:false}).name='Almofada do encosto';
      K.add(headSeam,chaiseThread,0,.022,-.336,{parent:back,cast:false}).name='Costura do encosto';
      const brace=[];
      for(const xx of [-.312,.312]){
        brace.push([new T.CylinderGeometry(.032,.032,.099,12).rotateZ(Math.PI/2)
          .translate(xx,.416,-.268),0xb49aa7],
          [deckRod([xx,.281,-.694],[xx,.568,-.614],.017),0xb196a6],
          [deckPart(.067,.037,.166,.010).translate(xx,.288,-.699),0x896b77]);
      }
      K.merge(brace,chaiseMetal,{parent:seat,cast:false}).name='Dois pivôs e suportes do encosto';
      K.add(wovenTowel,deckTowelMaterial(towel),0,.447,.446,{parent:seat,cast:false})
        .name='Toalha tecida com dobras';
      return seat;
    };
    const loungeFabricTexture=K.canvasTex(128,128,(ctx,w,h)=>{
      ctx.fillStyle='#e8ddda';ctx.fillRect(0,0,w,h);
      for(let y=0;y<h;y+=4){
        for(let x=0;x<w;x+=4){
          const bright=(x+y)%8===0;
          ctx.fillStyle=bright?'#eee4df':'#d6c8c6';
          ctx.fillRect(x+(bright?1:0),y,bright?2:3,bright?3:1);
        }
      }
    },[2,2]);
    const loungeFabric=K.texMat(loungeFabricTexture,{color:0xf8f2e9,relief:.24,roughness:.91,
      emissive:0x8b737c,emissiveIntensity:.31});
    const loungeMetal=K.vcol({roughness:.47,metalness:.53,emissive:0x65454c,emissiveIntensity:.33});
    const loungeStone=K.mat(0xd9c4b1,{roughness:.89,emissive:0x8f6a72,emissiveIntensity:.31});
    const salonSofa=(x,z,length,rotation,accent)=>{
      const sofa=K.group(x,0,z,rotation);sofa.name='Sofá náutico de linho';
      const seatCount=length>4?3:2,seatWidth=(length-.39)/seatCount;
      const frame=[[deckPart(length-.09,.073,.677,.033).translate(0,.163,.004),0x9b7975]];
      for(const side of [-1,1]){
        const x=side*(length*.5-.218);
        for(const z of [-.267,.270]){
          frame.push([deckPart(.081,.137,.106,.021).rotateZ(-side*.13)
            .translate(x,.080,z),0xb39ca2],
            [new T.CylinderGeometry(.037,.042,.019,9).translate(x+side*.008,.012,z),0x68606a]);
        }
      }
      K.merge(frame,loungeMetal,{parent:sofa}).name='Estrutura inferior e quatro pés aparafusados';
      K.add(deckCushion(length-.037,.190,.743,.042),loungeFabric,0,.266,0,{parent:sofa})
        .name='Base acolchoada do sofá';
      K.add(deckCushion(length-.064,.462,.174,.065),loungeFabric,0,.548,-.291,
        {parent:sofa,rx:-.125}).name='Encosto contínuo de linho';
      for(const side of [-1,1]){
        K.add(deckCushion(.179,.242,.751,.062),loungeFabric,side*(length*.5-.094),.414,.010,
          {parent:sofa,cast:false}).name='Braço acolchoado com cantos curvos';
      }
      const seat=deckCushion(seatWidth-.026,.088,.550,.041);
      const welt=seams(seatWidth-.055,.518,.034);
      const pillows=[loungeFabric,K.texMat(loungeFabricTexture,{color:accent,relief:.29,
        roughness:.92,emissive:accent,emissiveIntensity:.29})];
      const pillow=deckCushion(.351,.323,.137,.085);
      const pillowEdge=seams(.314,.284,.052).rotateX(Math.PI/2);
      for(let i=0;i<seatCount;i++){
        const x=seatWidth*(i-(seatCount-1)*.5);
        K.add(seat,loungeFabric,x,.390,.060,{parent:sofa,cast:false}).name='Almofada de assento individual';
        K.add(welt,chaiseThread,x,.390,.060,{parent:sofa,cast:false}).name='Viés da almofada do sofá';
      }
      const pillowOffsets=[-length*.5+.399,-length*.5+.767,length*.5-.399];
      if(seatCount===3)pillowOffsets.splice(2,0,.585);
      for(const [i,x] of pillowOffsets.entries()){
        const turn=i%2===0?-.233:.19;
        const cushion=K.group(x,.563,-.157,0,sofa);
        cushion.rotation.set(-.22,turn*.43,turn);
        K.add(pillow,pillows[i%2],0,0,0,{parent:cushion,cast:false}).name='Almofada solta com linho trançado';
        K.add(pillowEdge,chaiseThread,0,0,0,{parent:cushion,cast:false}).name='Viés da almofada solta';
      }
      return sofa;
    };
    const loungeRug=()=>{
      const x=-4.5,z=-5.4;
      const carpet=K.rug(x,z,6,4.4,(ctx,w,h)=>{
        ctx.fillStyle='#cbbbaf';ctx.fillRect(0,0,w,h);
        for(let i=0;i<h;i++){
          const n=173+Math.floor(21*Math.cos(i*2.4));
          ctx.fillStyle='rgba('+n+','+(n-13)+','+(n-16)+',.43)';ctx.fillRect(0,i,w,1);
        }
        ctx.strokeStyle='#f2e6d4';ctx.lineWidth=6;ctx.strokeRect(14,13,w-28,h-26);
        ctx.strokeStyle='#745f71';ctx.lineWidth=2;ctx.strokeRect(19,18,w-38,h-36);
        for(let x=25;x<=w-26;x+=13)for(const y of [27,h-27]){
          ctx.beginPath();ctx.moveTo(x-3,y);ctx.lineTo(x,y-3);ctx.lineTo(x+3,y);
          ctx.lineTo(x,y+3);ctx.closePath();ctx.stroke();
        }
        K.grain(ctx,w,h,6);
      });
      carpet.name='Tapete de convés com trama e borda bordada';
      const border=[];
      for(const side of [-1,1])for(let i=0;i<51;i++){
        const xx=x+(i-25)*.113;
        border.push([xx,.014,z+side*2.203,side*.044*Math.sin(i*2.4)]);
      }
      K.inst(deckPart(.032,.010,.065,.004),loungeFabric,border,{cast:false})
        .name='Franjas do tapete em duas bordas';
    };
    const olivePot=K.mat(0xe8dace,{roughness:.55,emissive:0x9f7980,emissiveIntensity:.31});
    const oliveBark=K.vcol({roughness:.93,emissive:0x5e4550,emissiveIntensity:.34});
    const oliveFoliage=K.vcol({roughness:.83,side:T.DoubleSide,emissive:0x46594d,emissiveIntensity:.53});
    const oliveLeaf=new T.BufferGeometry();
    oliveLeaf.setAttribute('position',new T.Float32BufferAttribute([
      0,0,0,-.017,.049,-.003,0,.051,.006,.017,.049,-.003,0,.102,-.016,
    ],3));
    oliveLeaf.setIndex([0,2,1,0,3,2,1,2,4,2,3,4]);oliveLeaf.computeVertexNormals();
    const loungeOliveTree=(x,z)=>{
      const tree=K.group(x,0,z,R()*6);tree.name='Oliveira de convés em vaso cerâmico';
      K.lathe([[0,0],[.186,0],[.211,.020],[.236,.074],[.272,.337],[.287,.404],
        [.284,.445],[.270,.459],[.254,.444],[.245,.408],[.217,.084],[0,.076]],
        olivePot,0,0,0,{parent:tree},18).name='Vaso cônico com borda e parede interna';
      K.cyl(.249,.249,.030,K.mat(0x564743,{roughness:.95,emissive:0x493842,emissiveIntensity:.40}),
        0,.411,0,{parent:tree,cast:false},14).name='Substrato sob o tronco';
      const boughs=[
        [deckRod([.010,.421,-.015],[-.054,.757,.009],.039),0x857062],
        [deckRod([-.054,.745,.009],[.014,1.076,.043],.028),0x937e6c],
      ];
      const leaves=[],olives=[];
      for(let j=0;j<5;j++){
        const angle=j*2.399+(R()-.5)*.8,reach=.24+R()*.115,lift=R()*.17,twist=R()-.5;
        const direction=new T.Vector3(Math.cos(angle),.58,Math.sin(angle));
        const base=new T.Vector3(-.022,.754+j*.033,.022),fork=base.clone().addScaledVector(direction,reach*.59);
        const end=base.clone().addScaledVector(direction,reach);end.y+=lift;
        boughs.push([deckRod(base.toArray(),fork.toArray(),.019),0x7f6d63],
          [deckRod(fork.toArray(),end.toArray(),.012),0x9c8675]);
        for(const k of [-1,0,1]){
          const twig=end.clone().add(new T.Vector3(Math.sin(angle)*k*.132,
            .112-.046*Math.abs(k)+twist*.06,Math.cos(angle)*k*-.132));
          boughs.push([deckRod(fork.toArray(),twig.toArray(),.0065),0x977f71]);
          for(let n=0;n<11;n++){
            const t=.25+(n+.6)*.75/11,point=fork.clone().lerp(twig,t);
            const yaw=angle+k*.87+(n%2?1.23:-1.16)+twist+.23*Math.cos(n*2.3);
            const lean=.92+.65*Math.cos(j*2+n);
            const scale=.88+.30*Math.sin(n*1.5+j);
            leaves.push([oliveLeaf.clone().scale(scale,scale,scale).rotateX(lean).rotateY(yaw)
              .translate(...point.toArray()),[0xa1ab92,0x6b856d,0x879680,0x587367][(j+n)%4]]);
          }
          if((j+k)%3===0)olives.push([twig.x*.93,twig.y-.032,twig.z*.93,angle,.9+j*.08]);
        }
      }
      K.merge(boughs,oliveBark,{parent:tree,cast:false}).name='Tronco bifurcado e ramos da oliveira';
      K.merge(leaves,oliveFoliage,{parent:tree,cast:false}).name='Folhas lanceoladas de oliveira';
      K.inst(new T.SphereGeometry(1,7,5).scale(.015,.022,.014),
        K.mat(0x495141,{roughness:.56,emissive:0x483949,emissiveIntensity:.25}),
        olives,{parent:tree,cast:false}).name='Azeitonas nos ramos';
      K.colR(x,z,.3*1.1);
    };
    const magazineMaterial=(title,subtitle,scheme)=>{
      const [paper,dark,light]=scheme;
      const cover=K.canvasTex(128,176,(ctx,w,h)=>{
        ctx.fillStyle=paper;ctx.fillRect(0,0,w,h);
        ctx.fillStyle=dark;ctx.fillRect(8,45,w-16,96);
        ctx.save();ctx.beginPath();ctx.rect(8,45,w-16,96);ctx.clip();
        ctx.fillStyle=light;ctx.fillRect(8,90,w-16,52);
        ctx.fillStyle=paper;ctx.beginPath();ctx.arc(94,74,15,0,Math.PI*2);ctx.fill();
        ctx.beginPath();ctx.moveTo(30,113);ctx.lineTo(102,113);ctx.lineTo(91,123);ctx.lineTo(42,123);
        ctx.closePath();ctx.fill();
        ctx.beginPath();ctx.moveTo(60,110);ctx.lineTo(60,59);ctx.lineTo(85,110);ctx.closePath();ctx.fill();
        ctx.restore();
        ctx.fillStyle=dark;ctx.textAlign='center';ctx.font='bold 26px Georgia';ctx.fillText(title,w/2,34);
        ctx.font='9px Georgia';ctx.fillText(subtitle,w/2,157);
        ctx.strokeStyle=dark;ctx.strokeRect(4,4,w-8,h-8);
      });
      return K.texMat(cover,{roughness:.72,emissive:0x735761,emissiveIntensity:.33});
    };
    const loungeMagazine=(x,y,z,ry,cover,parent)=>{
      const book=K.group(x,y,z,ry,parent);book.name='Revista náutica com lombada e páginas';
      const w=.234,d=.310;
      K.add(deckPart(w-.008,.010,d-.008,.004),K.mat(0xd3c5b7,{roughness:.92}),
        0,.007,0,{parent:book,cast:false}).name='Bloco de páginas';
      K.add(new T.PlaneGeometry(w,d).rotateX(-Math.PI/2),cover,
        0,.015,0,{parent:book,cast:false}).name='Capa impressa';
      K.box(.009,.014,d,K.mat(0x775661,{roughness:.84}),
        -w*.5+.004,.007,0,{parent:book,cast:false}).name='Lombada dobrada';
      return book;
    };
    const backgammonStitch=K.vcol({roughness:.90,emissive:0x58454a,emissiveIntensity:.39});
    const openBackgammon=(parent,surface,scale=1)=>{
      const board=K.group(0,surface,0,0,parent);
      board.name='Tabuleiro de gamão com estojo articulado';
      board.scale.setScalar(scale);
      const caseParts=[];
      for(const half of [-1,1]){
        const x=half*.157;
        caseParts.push([MIRA_BEVELED_PANEL(T,.309,.022,.569,.012).translate(x,.011,0),0xb0866f],
          [MIRA_BEVELED_PANEL(T,.022,.046,.581,.007).translate(x+half*.146,.017,0),0x795a53]);
        for(const s of [-1,1]){
          caseParts.push([MIRA_BEVELED_PANEL(T,.311,.044,.024,.007).translate(x,.019,s*.280),0x806254]);
        }
      }
      caseParts.push([MIRA_BEVELED_PANEL(T,.026,.048,.566,.008).translate(0,.020,0),0x795d59]);
      for(const z of [-.175,.175]){
        caseParts.push([new T.CylinderGeometry(.014,.014,.047,9).rotateX(Math.PI/2)
          .translate(0,.044,z),0xb08a62]);
      }
      K.merge(caseParts,K.vcol({roughness:.67,emissive:0x57404b,emissiveIntensity:.41}),
        {parent:board,cast:false}).name='Estojo aberto, bordas e dobradiças';
      const position=[],colors=[];
      const palette=[new T.Color(0x4d667a),new T.Color(0x935658)];
      const points=[];
      for(const side of [-1,1])for(const half of [-1,1])for(let i=0;i<6;i++){
        const x=half*(.041+i*.044),z=side*.253;
        const pointsOnTop=[[x-.019,.026,z],[x,.026,z-side*.179],[x+.019,.026,z]];
        if(side<0)pointsOnTop.reverse();
        const tint=palette[(side>0?i:i+1)%2];
        for(const p of pointsOnTop){
          position.push(...p);colors.push(tint.r,tint.g,tint.b);
        }
        points.push([x,z,side]);
      }
      const triangles=new T.BufferGeometry();
      triangles.setAttribute('position',new T.Float32BufferAttribute(position,3));
      triangles.setAttribute('color',new T.Float32BufferAttribute(colors,3));
      triangles.computeVertexNormals();
      K.add(triangles,K.vcol({side:T.DoubleSide,roughness:.79,emissive:0x54444f,emissiveIntensity:.44}),
        0,0,0,{parent:board,cast:false}).name='Vinte e quatro pontas embutidas no tabuleiro';
      const checker= new T.LatheGeometry([[0,0],[.018,0],[.020,.003],[.020,.007],[.016,.009],[0,.009]]
        .map(([r,y])=>new T.Vector2(r,y)),16);
      for(const [material,arrangement,name] of [
        [leatherW,[[11,2],[5,5],[13,3],[18,5]],'Quinze pedras claras do gamão'],
        [K.mat(0x513f5a,{roughness:.63,emissive:0x463652,emissiveIntensity:.39}),
          [[23,2],[17,5],[1,3],[6,5]],'Quinze pedras escuras do gamão'],
      ]){
        const rows=[];
        for(const [p,n] of arrangement){
          const [x,z,side]=points[p];
          for(let i=0;i<n;i++)rows.push([x,.031,z-side*(.023+i*.042)]);
        }
        K.inst(checker,material,rows,{parent:board,cast:false}).name=name;
      }
      const dotMap=[
        [[0,0]], [[-1,-1],[1,1]], [[-1,-1],[0,0],[1,1]],
        [[-1,-1],[-1,1],[1,-1],[1,1]],
        [[-1,-1],[-1,1],[0,0],[1,-1],[1,1]],
        [[-1,-1],[-1,0],[-1,1],[1,-1],[1,0],[1,1]],
      ];
      const dieBits=[[MIRA_BEVELED_PANEL(T,.038,.038,.038,.005),0xdac3b0]];
      for(const [n,rx,rz] of [[1,0,0],[6,Math.PI,0],[2,Math.PI/2,0],
        [5,-Math.PI/2,0],[3,0,Math.PI/2],[4,0,-Math.PI/2]]){
        for(const [x,z] of dotMap[n-1]){
          dieBits.push([new T.SphereGeometry(.0030,6,4).scale(1,.51,1)
            .translate(x*.009,.0219,z*.009).rotateX(rx).rotateZ(rz),0x583f50]);
        }
      }
      K.inst(K.juntar(dieBits),backgammonStitch,[[-.119,.052,-.026,.14],[.134,.052,.030,.69,1,Math.PI/2]],
        {parent:board,cast:false}).name='Dois dados com pontos nas seis faces';
    };
    // Superestrutura arredondada e caixilharia do salão e do passadiço.
    const cabin=K.group();
    cabin.name='Superestrutura do Luna d’Oro';
    const frameMetal=K.metal(0xbac3c9,0.26);
    const cabinBody=(w,h,d,r,x,y,z)=>K.add(MIRA_BEVELED_PANEL(T,w,h,d,r),gel,x,y,z,{parent:cabin,cast:false});
    cabinBody(25.06,2.61,20.5,0.54,0,1.575,-19.75);
    K.add(new T.PlaneGeometry(25.2,2.7),salonMat,0,1.40,-9.465,{parent:cabin,cast:false});
    for(let i=0;i<=10;i++) {
      const x=-12.5+i*2.5;
      K.box(0.056,2.726,0.075,frameMetal,x,1.40,-9.43,{parent:cabin,cast:false});
    }
    for(const y of [0.05,2.764]) K.box(25.54,0.124,0.14,frameMetal,0,y,-9.44,{parent:cabin,cast:false});
    K.add(new T.PlaneGeometry(2.37,2.50),K.glow(0xffc692,0.68),0,1.34,-9.435,{parent:cabin,cast:false});
    for(const side of [-1,1]) {
      K.box(0.077,2.54,0.111,chrome,side*1.185,1.34,-9.389,{parent:cabin,cast:false});
      K.cyl(0.018,0.018,0.25,chrome,side*0.14,1.44,-9.354,{parent:cabin,cast:false},8);
    }
    K.pool(0,-8.6,1.6,0xffc080,0.35);
    cabinBody(25.6,0.218,7.6,0.075,0,Y1-0.154,-11.9);
    K.box(25.62,0.042,0.049,K.glow(0xffd8a0,2.25),0,Y1-0.24,-8.12,{parent:cabin,cast:false});
    K.box(25.69,0.048,0.079,goldLine,0,Y1-0.052,-8.079,{parent:cabin,cast:false});
    deckPiece(-12.8,-15.6,12.8,-8.1,Y1);
    K.col(-12.5,-9.6,12.5,-9.0);
    cabinBody(20.15,3.25,14.5,0.45,0,Y1+1.605,-22.85);
    const cabinGlazing=(name,width,height,count,x,y,z,yaw=0)=>{
      const g=K.group(x,y,z,yaw,cabin);
      g.name=name;
      const step=width/count;
      const panels=[],joints=[];
      for(let j=0;j<count;j++){
        const center=-width/2+(j+.5)*step;
        const pane=MIRA_BEVELED_PANEL(T,step-.051,height-.088,.045,.014);
        const p=pane.attributes.position,uv=pane.attributes.uv;
        for(let i=0;i<p.count;i++){
          const s=p.getX(i)/(step-.051)+.5,t=p.getY(i)/(height-.088)+.5;
          uv.setXY(i,(j+.06+s*.88)/count,.061+Math.max(0,Math.min(1,t))*.878);
        }
        pane.translate(center,0,-.014);
        panels.push(pane);
        joints.push([MIRA_BEVELED_PANEL(T,.041,height-.011,.057,.008)
          .translate(center-step/2,0,.012),0xc5cbd0]);
      }
      joints.push([MIRA_BEVELED_PANEL(T,.041,height-.011,.057,.008)
        .translate(width/2,0,.012),0xbac4cc]);
      const vertices=[],normals=[],uvs=[];
      for(const pane of panels){
        const geo=pane.index?pane.toNonIndexed():pane;
        for(let i=0;i<geo.attributes.position.count;i++){
          vertices.push(geo.attributes.position.getX(i),geo.attributes.position.getY(i),geo.attributes.position.getZ(i));
          normals.push(geo.attributes.normal.getX(i),geo.attributes.normal.getY(i),geo.attributes.normal.getZ(i));
          uvs.push(geo.attributes.uv.getX(i),geo.attributes.uv.getY(i));
        }
      }
      const panes=new T.BufferGeometry();
      panes.setAttribute('position',new T.Float32BufferAttribute(vertices,3));
      panes.setAttribute('normal',new T.Float32BufferAttribute(normals,3));
      panes.setAttribute('uv',new T.Float32BufferAttribute(uvs,2));
      K.add(panes,bandMat,0,0,0,{parent:g,cast:false}).name='Vidros espelhados com cantos chanfrados';
      K.merge(joints,K.vcol({metalness:.48,roughness:.37}),{parent:g,cast:false})
        .name='Montantes estruturais da cabine';
    };
    cabinGlazing('Caixilharia frontal do convés alto',20.2,1.5,16,0,Y1+1.75,-15.58);
    for(const s of [-1,1]){
      cabinGlazing(s<0?'Caixilharia de bombordo':'Caixilharia de boreste',14,1.5,16,
        s*10.32,Y1+1.75,-22.8,s*Math.PI/2);
      for(const y of [Y1+0.98,Y1+2.516]) K.box(0.094,0.061,14.2,frameMetal,s*10.328,y,-22.8,
        {parent:cabin,cast:false});
    }
    for(const y of [Y1+0.98,Y1+2.516]) K.box(20.28,0.073,0.089,frameMetal,0,y,-15.551,
      {parent:cabin,cast:false});
    cabinBody(21.4,0.197,15.4,0.074,0,Y1+3.365,-22.6);
    K.box(21.47,0.05,0.052,K.glow(0xffd8a0,1.7),0,Y1+3.28,-14.919,{parent:cabin,cast:false});
    cabinBody(15.0,2.6,9.0,0.28,0,Y1+4.8,-26);
    cabinGlazing('Caixilharia do solário',14.6,1.2,16,0,Y1+5,-21.478);
    for(const y of [Y1+4.39,Y1+5.611]) K.box(14.73,0.078,0.091,frameMetal,0,y,-21.442,{parent:cabin,cast:false});
    cabinBody(15.6,0.18,9.6,0.08,0,Y1+6.2,-26);
    K.col(-12.5,-15.6,12.5,-15.0,1);
    // solário no teto do bloco de cima (decoração, fora da área jogável)
    deckPiece(-10.4, -21.4, 10.4, -15.0, Y1 + 3.51);
    rail(-10.6, -15.05, 10.6, -15.05, Y1 + 3.5, 0.9);
    [-9.2, -7.8, 7.8, 9.2].forEach((x, k) => lounger(x, -17.2, 0, Y1 + 3.5, [0xff7a62, 0xf6f3ec, 0x2ec4b6, 0xf6f3ec][k]));
    {
      const spa=K.group(-6.6,Y1+3.511,-20);spa.name='Hidromassagem circular do solário superior';
      K.lathe([[0,0],[1.068,0],[1.130,.028],[1.187,.088],[1.219,.326],[1.212,.413],
        [1.182,.466],[1.108,.481],[1.058,.469],[1.030,.425],[.974,.291],[.908,.144],[0,.135]],
        gel,0,0,0,{parent:spa,cast:false},34).name='Cuba aberta com borda integrada';
      K.torus(1.122,.017,chrome,0,.471,0,{parent:spa,rx:Math.PI/2,cast:false},6,38)
        .name='Friso externo da cuba';
      const water=K.mat(0x70b4ba,{roughness:.26,metalness:.17,transparent:true,opacity:.84,
        depthWrite:false,emissive:0x4a9baa,emissiveIntensity:.74});
      K.add(new T.CircleGeometry(1.039,35).rotateX(-Math.PI/2),water,0,.426,0,
        {parent:spa,cast:false}).name='Lâmina de água abaixo da borda da cuba';
      const jets=[];
      for(let i=0;i<6;i++){
        const a=i*Math.PI/3;
        jets.push([1.022*Math.sin(a),.413,1.022*Math.cos(a),a]);
      }
      K.inst(new T.TorusGeometry(.022,.004,5,12),chrome,jets,{parent:spa,cast:false})
        .name='Seis saídas de água na borda';
      const rifts=K.vcol({transparent:true,opacity:.32,depthWrite:false,roughness:.34,
        emissive:0x5cafbe,emissiveIntensity:.54});
      K.merge([.31,.66,.92].map((r,i)=>[new T.TorusGeometry(r,.006,4,25,.92).rotateX(-Math.PI/2)
        .rotateY(i*2.20).translate(Math.sin(i*2)*.041,.430,Math.cos(i)*.031),0x85cddc]),
        rifts,{parent:spa,cast:false}).name='Ondulações curtas na superfície da água';
    }
    {
      const roof=K.group(0,Y1+6.329,-25.75);roof.name='Instalações técnicas do teto do passadiço';
      const coated=K.mat(0xa792a2,{roughness:.58,metalness:.24,emissive:0x826e7b,emissiveIntensity:.42});
      const darkVent=K.mat(0x675669,{roughness:.76,emissive:0x65525f,emissiveIntensity:.51});
      const ventBits=[];
      for(const [x,y,z,width,depth] of [[-3.15,.18,0,1.96,.81],[3.28,.20,-.80,2.11,.89]]){
        K.add(deckPart(width,.274,depth,.083),coated,x,y,z,{parent:roof,cast:false})
          .name='Caixa baixa de ventilação do teto';
        ventBits.push([deckPart(width-.162,.024,depth-.136,.034).translate(x,y+.177,z),0x69566a]);
        for(let k=0;k<11;k++){
          ventBits.push([deckPart(.061,.019,depth-.176,.012)
            .translate(x+(k-5)*width*.067,y+.192,z),0xc4a9ab]);
        }
        for(const offset of [-.35,.35]){
          K.add(deckPart(width*.39,.089,.122,.024),darkVent,x+offset,.048,z+depth*.29,
            {parent:roof,cast:false});
        }
      }
      K.merge(ventBits,K.vcol({roughness:.65,metalness:.25,emissive:0x6b586b,emissiveIntensity:.42}),
        {parent:roof,cast:false}).name='Aletas sobre as duas saídas de ventilação';
      K.add(deckPart(.876,.092,.604,.049),darkVent,0,.054,1.51,{parent:roof,cast:false})
        .name='Aro da escotilha técnica';
      K.add(deckPart(.748,.044,.476,.031),coated,0,.116,1.51,{parent:roof,cast:false})
        .name='Tampa estanque da escotilha';
      K.add(deckRod([-.100,.162,1.643],[.100,.162,1.643],.011),chrome,0,0,0,
        {parent:roof,cast:false}).name='Puxador da escotilha do teto';
    }
    // Heliponto com piso abrasivo, marca de pouso e balizas rasantes.
    {
      const pad=K.group(0,0,-46);pad.name='Heliponto de proa com piso antiderrapante';
      const surface=K.canvasTex(128,128,(c,w,h)=>{
        const random=K.rng(8919);
        c.fillStyle='#686271';c.fillRect(0,0,w,h);
        for(let i=0;i<1600;i++){
          c.fillStyle=i%3?'rgba(34,29,40,.30)':'rgba(184,173,177,.31)';
          c.fillRect(random()*w,random()*h,.55+random()*1.24,.55+random()*1.24);
        }
      },[8,8]);
      const deckMat=K.texMat(surface,{color:0x888693,roughness:.89,relief:.66,
        emissive:0x6c6679,emissiveIntensity:.38});
      const alloy=K.mat(0x796b7a,{roughness:.69,metalness:.39,emissive:0x67566b,emissiveIntensity:.37});
      const paint=K.mat(0xe9d7cc,{roughness:.89,emissive:0xbc9a9c,emissiveIntensity:.43});
      const safety=K.mat(0xb69464,{roughness:.78,emissive:0xb28b6e,emissiveIntensity:.37});
      K.add(new T.CylinderGeometry(7.02,7.04,.036,64),alloy,0,.003,0,
        {parent:pad,cast:false}).name='Base metálica de baixo perfil';
      K.add(new T.CircleGeometry(6.97,64).rotateX(-Math.PI/2),deckMat,0,.0295,0,
        {parent:pad,cast:false}).name='Revestimento abrasivo do heliponto';
      const markY=.039;
      for(const [inner,outer,material] of [[5.26,5.441,paint],[6.362,6.490,safety]]){
        K.add(new T.RingGeometry(inner,outer,64).rotateX(-Math.PI/2),material,0,markY,0,
          {parent:pad,cast:false}).name=material===paint?'Anel branco de pouso':'Faixa exterior de segurança';
      }
      const outline=[[-1.402,-1.432],[-.976,-1.432],[-.976,-.225],[.976,-.225],
        [.976,-1.432],[1.402,-1.432],[1.402,1.432],[.976,1.432],[.976,.225],
        [-.976,.225],[-.976,1.432],[-1.402,1.432]];
      const letter=new T.ShapeGeometry(new T.Shape(outline.map(([x,z])=>new T.Vector2(x,-z))))
        .rotateX(-Math.PI/2);
      K.add(letter,paint,0,markY,0,{parent:pad,cast:false})
        .name='H de pouso em três faixas de tinta';
      const dashes=[];
      for(let i=0;i<8;i++){
        const a=i*Math.PI/4;
        dashes.push([5.913*Math.cos(a),markY,-5.913*Math.sin(a),a]);
      }
      K.inst(new T.PlaneGeometry(.310,.017).rotateX(-Math.PI/2),safety,dashes,{parent:pad,cast:false})
        .name='Oito marcas radiais da área de pouso';
      const lower=[],diodes=[],bolts=[];
      for(let i=0;i<16;i++){
        const a=Math.PI*i/8,px=Math.sin(a),pz=Math.cos(a);
        lower.push([6.736*px,.043,6.736*pz,a]);
        diodes.push([6.736*px,.062,6.736*pz,a]);
        for(const turn of [-.013,.013]){
          bolts.push([6.736*Math.sin(a+turn),.038,6.736*Math.cos(a+turn)]);
        }
      }
      K.inst(deckPart(.212,.040,.126,.019),alloy,lower,{parent:pad,cast:false})
        .name='Dezesseis caixas embutidas para as balizas';
      K.inst(deckPart(.118,.026,.068,.015),K.glow(0x8fb6ad,1.16),diodes,{parent:pad,cast:false})
        .name='Dezesseis lentes de sinalização do heliponto';
      K.inst(new T.CylinderGeometry(.009,.009,.007,6),chrome,bolts,{parent:pad,cast:false})
        .name='Parafusos rasos junto às balizas';
    }
    // Teca recortada pela curva da proa e escotilhas rasas fora da área de pouso.
    {
      const bow=K.group();bow.name='Convés curvo de proa';
      const foreWidth=z=>{
        const t=(48-Math.sqrt(48*48-32*(-z-28)))/16;
        return 12.8-.4*t-12.4*t*t;
      };
      const zs=Array.from({length:30},(_,i)=>T.MathUtils.lerp(-29.93,-67.46,i/29));
      const shape=new T.Shape();
      shape.moveTo(-foreWidth(zs[0])+.183,-zs[0]);
      for(const z of zs.slice(1))shape.lineTo(-foreWidth(z)+.183,-z);
      for(const z of zs.slice().reverse())shape.lineTo(foreWidth(z)-.183,-z);
      shape.closePath();
      const planks=new T.ShapeGeometry(shape).rotateX(-Math.PI/2);
      const p=planks.attributes.position,uv=planks.attributes.uv;
      for(let i=0;i<p.count;i++)uv.setXY(i,p.getX(i)/4,-p.getZ(i)/4);
      K.add(planks,teak,0,-.006,0,{parent:bow,cast:false}).name='Teca acompanhando as bochechas da proa';
      const edge=new T.Shape();
      edge.moveTo(-foreWidth(zs[0])+.047,-zs[0]);
      for(const z of zs.slice(1))edge.lineTo(-foreWidth(z)+.047,-z);
      for(const z of zs.slice().reverse())edge.lineTo(foreWidth(z)-.047,-z);
      edge.lineTo(foreWidth(zs[0])-.244,-zs[0]);
      for(const z of zs.slice(1))edge.lineTo(foreWidth(z)-.244,-z);
      for(const z of zs.slice().reverse())edge.lineTo(-foreWidth(z)+.244,-z);
      edge.closePath();
      K.add(new T.ShapeGeometry(edge).rotateX(-Math.PI/2),gelM,0,.005,0,
        {parent:bow,cast:false}).name='Friso contínuo branco da borda da proa';
      const cover=K.mat(0x87828e,{roughness:.55,metalness:.50,
        emissive:0x7c687b,emissiveIntensity:.31});
      for(const x of [-3.36,3.36]){
        const hatch=K.group(x,0,-55.7,0,bow);hatch.name='Escotilha de amarração da proa';
        K.add(deckPart(1.129,.041,.889,.070),chrome,0,.016,0,{parent:hatch,cast:false})
          .name='Aro chanfrado da escotilha de proa';
        K.add(deckPart(1.021,.024,.788,.056),cover,0,.034,0,{parent:hatch,cast:false})
          .name='Tampa da escotilha de amarração';
        K.add(deckPart(.239,.010,.138,.027),rubber,0,.050,-.175,{parent:hatch,cast:false})
          .name='Caixa rasa do puxador embutido';
        K.add(deckRod([-.085,.057,-.176],[.085,.057,-.176],.013),chrome,0,0,0,
          {parent:hatch,cast:false}).name='Puxador da escotilha de proa';
        const fasteners=[[-.489,.047,-.321],[-.489,.047,.321],[.489,.047,-.321],[.489,.047,.321]];
        K.inst(new T.CylinderGeometry(.022,.022,.009,7),chrome,fasteners,{parent:hatch,cast:false})
          .name='Quatro fechos rasos perto dos cantos da escotilha';
      }
    }


    // Escada com longarinas recortadas, degraus serrados e corrimãos contínuos.
    {
      const left=9.60,right=11.0,steps=16,run=4.4/steps,entry=-3.60;
      const stair=K.group();stair.name='Escada do flybridge';
      const step=deckPart(right-left,.064,run+.034,.016);
      const aluminum=K.vcol({roughness:.54,metalness:.43,emissive:0x7d697a,emissiveIntensity:.44});
      const support=K.mat(0x938290,{roughness:.65,metalness:.26,emissive:0x6c5968,emissiveIntensity:.34});
      const edge=K.glow(0xf2bf9e,1.27);
      const supports=[],noses=[],diodes=[],strips=[];
      for(let i=0;i<steps;i++){
        const y=.20*(i+1),z=entry-(i+.5)*run,x=(left+right)*.5;
        K.add(step,teakDark,x,y,z,{parent:stair}).name='Degrau chanfrado de teca';
        noses.push([x,y+.010,z+run*.5+.012]);
        diodes.push([x,y-.031,z+run*.5+.016]);
        for(const d of [.022,.053])strips.push([x,y+.035,z+run*.5-d]);
        for(const side of [left-.035,right+.035]){
          supports.push([deckPart(.103,.053,.147,.022).translate(side,y-.041,z),0xa3949d]);
        }
      }
      K.inst(deckPart(1.364,.025,.029,.007),chrome,noses,{parent:stair,cast:false})
        .name='Cantoneiras de inox nos dezesseis degraus';
      K.inst(new T.BoxGeometry(1.318,.008,.011),edge,diodes,{parent:stair,cast:false})
        .name='Frisos de luz sob os espelhos da escada';
      K.inst(new T.BoxGeometry(1.325,.002,.0045),rubber,strips,{parent:stair,cast:false})
        .name='Ranhuras antiderrapantes nos degraus';
      const sideProfile=new T.Shape();
      sideProfile.moveTo(entry+.022,.110);
      for(let i=0;i<steps;i++){
        const y=.20*(i+1)-.05,z=entry-i*run;
        sideProfile.lineTo(z,y);sideProfile.lineTo(z-run,y);
      }
      sideProfile.lineTo(entry-steps*run,2.853);
      sideProfile.lineTo(entry+.022,-.059);sideProfile.closePath();
      const stringer=new T.ExtrudeGeometry(sideProfile,{depth:.077,bevelEnabled:true,bevelThickness:.009,
        bevelSize:.009,bevelSegments:1,curveSegments:1}).rotateY(-Math.PI/2).translate(.038,0,0);
      for(const x of [left-.044,right+.044]){
        K.add(stringer,support,x,0,0,{parent:stair}).name='Longarina escalonada de alumínio';
      }
      K.merge(supports,aluminum,{parent:stair,cast:false}).name='Mãos francesas sob os degraus';
      for(const x of [left-.054,right+.054]){
        const railCurve=[[x,.958,entry+.087],[x,1.058,entry-.037],
          [x,3.993,entry-4.24],[x,4.085,entry-4.476]].map(p=>new T.Vector3(...p));
        const handrail=new T.CatmullRomCurve3(railCurve);
        K.add(new T.TubeGeometry(handrail,21,.026,9,false),chrome,
          0,0,0,{parent:stair,cast:false}).name='Corrimão em curva com retorno nos extremos';
        for(const t of [.078,.270,.477,.696,.907]){
          const {y:top,z}=handrail.getPointAt(t);
          const i=Math.max(0,Math.min(steps-1,Math.floor((entry-z)/run)));
          const y=.20*(i+1),height=top-y;
          K.lathe([[0,0],[.045,0],[.047,.016],[.023,.034],[.019,.083],[.019,height],[0,height]],
            chrome,x,y,z,{parent:stair,cast:false},10).name='Balaústre com base de fixação';
        }
      }
      const rear=K.group((left+right)*.5,0,-8.20,0,stair);rear.name='Fechamento sob o patamar';
      K.add(deckPart(1.47,2.814,.089,.049),gel,0,1.403,0,{parent:rear,cast:false});
      K.add(deckPart(.680,1.193,.019,.031),support,0,.859,.059,{parent:rear,cast:false})
        .name='Acesso técnico sob a escada';
      K.add(deckRod([.239,.771,.087],[.239,.949,.087],.009),chrome,
        0,0,0,{parent:rear,cast:false}).name='Puxador da tampa inferior';
      K.col(9.4,-9.0,11.2,-3.55);
    }

    // ------------------------------------------------------------ piscina de borda infinita (popa)
    const caustTex = K.canvasTex(256, 256, (g, w, h) => {
      g.fillStyle = '#7ad8e6'; g.fillRect(0, 0, w, h);
      for (let k = 0; k < 70; k++) { g.strokeStyle = `rgba(255,255,255,${0.25 + R() * 0.4})`; g.lineWidth = 1 + R() * 2.5; g.beginPath(); const x = R() * w, y = R() * h, r = 8 + R() * 22; for (let j = 0; j <= 6; j++) { const a = j / 6 * Math.PI * 2; const rr = r * (0.7 + R() * 0.5); j ? g.lineTo(x + Math.cos(a) * rr, y + Math.sin(a) * rr) : g.moveTo(x + Math.cos(a) * rr, y + Math.sin(a) * rr); } g.stroke(); }
    }, [3, 2]);
    const poolNormal = MIRA_SURFACE_NORMAL(T, caustTex);
    const poolMat = new T.MeshStandardMaterial({ normalMap:poolNormal,normalScale:new T.Vector2(0.24,0.24), color: 0x5ad6e8, map: caustTex, emissive: 0x1fb6d0, emissiveMap: caustTex, emissiveIntensity: 0.51, roughness: 0.05, metalness: 0.1, transparent: true, opacity: 0.86, envMapIntensity: 1.3 });
    const tileTex = K.canvasTex(256, 256, (g, w, h) => { for (let i = 0; i < 16; i++) for (let j = 0; j < 16; j++) { const v = R(); g.fillStyle = `rgb(${20 + v * 30},${110 + v * 50},${150 + v * 50})`; g.fillRect(i * 16 + 1, j * 16 + 1, 14, 14); } }, [4, 3]);
    const tileMat = K.texMat(tileTex, { relief:0.26,roughness:0.43 });
    { const x0 = -7.0, x1 = 1.0, z0 = 4.6, z1 = 9.55, cx = (x0 + x1) / 2, cz = (z0 + z1) / 2, d = 1.2;
      const pool=K.group();
      pool.name='Piscina de borda infinita';
      K.box(x1-x0,0.05,z1-z0,tileMat,cx,-d,cz,{parent:pool,cast:false});
      K.box(x1-x0,d,0.062,tileMat,cx,-d/2,z0,{parent:pool,cast:false});
      K.box(x1-x0,d-0.3,0.062,tileMat,cx,-d/2-0.15,9.45,{parent:pool,cast:false});
      for(const x of [x0,x1]) K.box(0.062,d,z1-z0,tileMat,x,-d/2,cz,{parent:pool,cast:false});
      const poolStone=K.mat(0xe6dcd0,{roughness:0.43,metalness:0.06});
      const trimDepth=0.224;
      K.add(MIRA_BEVELED_PANEL(T,x1-x0+0.49,0.066,trimDepth,0.021),poolStone,cx,0.032,z0-0.100,
        {parent:pool,cast:false});
      for(const x of [x0-0.10,x1+0.10]) K.add(MIRA_BEVELED_PANEL(T,trimDepth,0.066,z1-z0,0.021),
        poolStone,x,0.032,cz,{parent:pool,cast:false});
      const waterGeometry=new T.PlaneGeometry(x1-x0,z1-z0).rotateX(-Math.PI/2);
      const surface=K.add(waterGeometry,poolMat,cx,-0.041,cz,{parent:pool,cast:false});
      surface.name='Água da piscina';
      const overflow=K.add(new T.PlaneGeometry(x1-x0-0.035,0.44),poolMat,cx,-0.266,z1+0.042,
        {parent:pool,cast:false});
      overflow.name='Lâmina de transbordo';
      K.box(x1-x0+0.10,0.039,0.15,chrome,cx,-0.485,z1+0.034,{parent:pool,cast:false});
      K.col(x0-0.05,z0-0.05,x1+0.05,9.4);
      const lamps=[];
      for(let i=0;i<6;i++) {
        const x=x0+0.7+i*1.3;
        K.torus(0.069,0.012,chrome,x,-0.6,z0+0.037,{parent:pool,cast:false},5,12);
        lamps.push(K.add(new T.SphereGeometry(1,8,5).scale(0.066,0.066,0.023),
          K.glow(0xbff6ff,2.2),x,-0.6,z0+0.047,{parent:pool,cast:false}));
      }
      const poolGlow=K.pool(cx,cz,4.6,0x40e0ff,0.3,0.02);
      const poolLight=K.plight(cx,0.6,cz,0x5fe4ff,1.0,7);
      const control=K.group(-7.4,0,4.4);
      control.name='Painel da piscina';
      K.add(MIRA_BEVELED_PANEL(T,0.246,0.982,0.173,0.045),chrome,0,0.5,0,{parent:control});
      K.add(MIRA_BEVELED_PANEL(T,0.207,0.218,0.043,0.023),navy,0,0.84,0.097,{parent:control,cast:false});
      const pBtn=K.add(MIRA_BEVELED_PANEL(T,0.123,0.104,0.029,0.027),K.glow(0x40e0ff,1.6),
        0,0.865,0.127,{parent:control,cast:false});
      pBtn.name='Botão da luz subaquática';
      for(const x of [-0.041,0,0.041]) K.sphere(0.008,chrome,x,0.763,0.127,{parent:control},6,4);
      K.colR(-7.4,4.4,0.15);
      const flam=K.group(-4.6,0,6.6,0.7);
      flam.name='Boia flamingo';
      const pink=K.mat(0xf682a0,{roughness:0.47,metalness:0.10});
      const deepPink=K.mat(0xd8607f,{roughness:0.55});
      K.torus(0.42,0.134,pink,0,0.057,0,{parent:flam,rx:Math.PI/2},9,28);
      K.torus(0.425,0.008,deepPink,0,0.173,0,{parent:flam,rx:Math.PI/2},5,23);
      const neckCurve=new T.CatmullRomCurve3([new T.Vector3(0.32,0.088,0),new T.Vector3(0.485,0.26,0),
        new T.Vector3(0.467,0.48,0),new T.Vector3(0.38,0.65,0),new T.Vector3(0.264,0.657,0)]);
      K.add(new T.TubeGeometry(neckCurve,14,0.061,7,false),pink,0,0,0,{parent:flam});
      K.add(new T.SphereGeometry(1,10,7).scale(0.12,0.084,0.074),pink,0.229,0.637,0,{parent:flam});
      K.cone(0.046,0.141,rubber,0.097,0.606,0,{parent:flam,rz:1.22},9);
      for(const side of [-1,1]) K.sphere(0.013,M.black,0.202,0.658,side*0.067,{parent:flam},7,5);
      const donut=K.group(-1.2,0,7.8);
      donut.name='Boia com cobertura';
      K.torus(0.38,0.121,K.mat(0xe6bd77,{roughness:0.60}),0,0.054,0,{parent:donut,rx:Math.PI/2},9,27);
      const frosting=new T.TorusGeometry(0.38,0.123,8,27);
      const top=frosting.attributes.position;
      for(let i=0;i<top.count;i++) top.setZ(i,Math.abs(top.getZ(i))*0.45+0.016*Math.cos(Math.atan2(top.getY(i),top.getX(i))*9));
      frosting.computeVertexNormals();
      K.add(frosting,K.mat(0xee6f96,{roughness:0.49,side:T.DoubleSide}),0,0.109,0,{parent:donut,rx:-Math.PI/2});
      const sprinkles=[];
      for(let i=0;i<24;i++) {
        const angle=i*2.39996, radius=0.34+(i%7)*0.014;
        sprinkles.push([Math.cos(angle)*radius,0.169,Math.sin(angle)*radius,angle+i*0.43,1]);
      }
      instC(new T.BoxGeometry(0.035,0.011,0.011),K.mat(0xffffff,{roughness:0.72}),sprinkles,
        [0xf1e0a2,0xe8f4f5,0x79c4b4,0xfdba6b],{cast:false,parent:donut});
      K.tick((dt,t)=>{
        flam.position.y=Math.sin(t*1.3)*0.03;flam.rotation.y=0.7+Math.sin(t*0.2)*0.4;
        donut.position.y=Math.sin(t*1.1+1)*0.03;donut.position.x=-1.2+Math.sin(t*0.15)*0.5;
        caustTex.offset.set(t*0.02,Math.sin(t*0.3)*0.05);
        poolNormal.offset.set(-t*0.016,t*0.006);
      });
      // quem está na água
      [[-5.6, 6.0], [-3.4, 5.6], [-1.6, 6.0], [-5.8, 8.4], [-0.2, 8.4]].forEach(([x, z]) => K.slot(x, z, x, z + 1, 'tub'));
      const poolMat0 = { c: poolMat.color.getHex(), e: poolMat.emissive.getHex() };
      const setPool = (c, e, l) => { poolMat.color.set(c); poolMat.emissive.set(e); poolGlow.material.color.set(l).multiplyScalar(0.7); poolLight.color.set(l); aquaWin.material.color.set(l).multiplyScalar(0.42); aquaWin.material.emissive.set(l); lamps.forEach(m => m.material.color.set(l).multiplyScalar(2.2)); pBtn.material.color.set(l).multiplyScalar(1.6); };
      K.tell('piscina', (live) => { setPool(0xd070ff, 0xc020d0, 0xff40e0); poolLight.intensity = 1.8; if (live) K.anim(1.4, e => { poolLight.intensity = Math.sin(e * 30) > 0 ? 2.2 : 0.3; }); },
        () => { setPool(poolMat0.c, poolMat0.e, 0x40e0ff); poolLight.intensity = 1.0; });
    }

    // ------------------------------------------------------------ hidromassagem (boreste da popa)
    { const cx = 7.5, cz = 6.5;
      const spa=K.group(cx,0,cz);
      spa.name='Hidromassagem da popa';
      const enamel=K.mat(0xe5ddd5,{roughness:0.43,metalness:0.08});
      K.lathe([[0,0],[1.443,0],[1.548,0.028],[1.56,0.10],[1.536,0.42],[1.524,0.513],
        [1.471,0.558],[1.375,0.551],[1.335,0.488],[1.287,0.325],[1.245,0.292],
        [1.103,0.228],[1.057,0.124],[0,0.112]],enamel,0,0,0,{parent:spa},32);
      K.torus(1.49,0.022,chrome,0,0.531,0,{parent:spa,rx:Math.PI/2,cast:false},6,38);
      K.torus(1.447,0.026,navy,0,0.081,0,{parent:spa,rx:Math.PI/2,cast:false},6,36);
      const jw=new T.MeshStandardMaterial({color:0x5dabc4,map:caustTex,normalMap:poolNormal,
        normalScale:new T.Vector2(0.25,0.25),emissive:0x2295b4,emissiveMap:caustTex,emissiveIntensity:0.42,
        roughness:0.21,transparent:true,opacity:0.71,depthWrite:false});
      const spaWater=K.add(new T.CircleGeometry(1.30,36).rotateX(-Math.PI/2),jw,0,0.438,0,{parent:spa,cast:false});
      spaWater.name='Água da hidromassagem';
      for(let i=0;i<8;i++){
        const a=i*Math.PI/4;
        K.torus(0.037,0.007,chrome,Math.cos(a)*1.307,0.379,Math.sin(a)*1.307,
          {parent:spa,ry:Math.PI/2-a,cast:false},5,10);
      }
      const bl = []; for (let k = 0; k < 36; k++) bl.push([cx + Math.cos(k * 2.4) * (0.3 + (k % 5) * 0.2), 0.45, cz + Math.sin(k * 2.4) * (0.3 + (k % 5) * 0.2), 0, 1]);
      const bub=K.inst(new T.SphereGeometry(0.028,6,4),K.mat(0xdbeff8,{
        transparent:true,depthWrite:false,opacity:0.60,roughness:0.27
      }),bl,{cast:false});
      bub.name='Bolhas da hidromassagem';
      const dm = new T.Object3D();
      K.tick((dt, t) => { for (let k = 0; k < bl.length; k++) { const u = (t * 0.8 + k * 0.137) % 1; dm.position.set(bl[k][0] + Math.sin(t * 3 + k) * 0.03, 0.44 + u * 0.05, bl[k][2]); dm.scale.setScalar(0.5 + u); dm.updateMatrix(); bub.setMatrixAt(k, dm.matrix); } bub.instanceMatrix.needsUpdate = true; });
      K.pool(cx, cz, 2.4, 0x40e0ff, 0.18, 0.03); K.plight(cx, 1.2, cz, 0x7fe8ff, 0.5, 4.5);
      const spaTowels=K.group(cx-.19,.558,cz-1.43);spaTowels.name='Bandeja de toalhas da hidromassagem';
      K.add(deckPart(.991,.037,.280,.033),teakDark,0,.022,0,{parent:spaTowels,cast:false})
        .name='Bandeja chanfrada de teca';
      for(const side of [-1,1]){
        K.add(deckRod([0,0,-.081],[0,0,.081],.009),goldLine,
          side*.438,.055,0,{parent:spaTowels,cast:false});
      }
      const rollGeo=new T.CylinderGeometry(.080,.079,.269,17).rotateX(Math.PI/2);
      const rollLoops=[];
      for(const side of [-1,1]){
        const points=[];
        for(let i=0;i<=48;i++){
          const a=i*Math.PI*5/48,r=.009+i*.0014;
          points.push(new T.Vector3(Math.cos(a)*r,Math.sin(a)*r,side*.135));
        }
        rollLoops.push([new T.TubeGeometry(new T.CatmullRomCurve3(points),36,.0036,5,false),
          0xa58c94]);
      }
      const rolledSpiral=K.juntar(rollLoops);
      for(const [i,color] of [0xe3d2c4,0x687b90,0xe5b0a1].entries()){
        const roll=K.group((i-1)*.226,.126,0,(i-1)*.1,spaTowels);
        roll.name='Toalha da hidromassagem enrolada em espiral';
        K.add(rollGeo,deckTowelMaterial(color),0,0,0,{parent:roll,cast:false});
        K.add(rolledSpiral,chaiseMetal,0,0,0,{parent:roll,cast:false}).name='Duas espirais nas pontas da toalha';
      }
      const chilled=K.group(cx+1.11,.554,cz-.956);chilled.name='Balde pequeno de gelo da hidromassagem';
      K.lathe([[0,0],[.084,0],[.093,.019],[.106,.173],[.114,.190],[.112,.202],
        [.102,.202],[.096,.181],[.079,.026],[0,.016]],chrome,0,0,0,{parent:chilled,cast:false},14);
      const grip=new T.TorusGeometry(.031,.006,5,13).rotateY(Math.PI/2);
      for(const x of [-.109,.109])K.add(grip,goldLine,x,.128,0,{parent:chilled,cast:false});
      const crushed=[];
      for(let k=0;k<9;k++){
        const theta=k*2.4,r=.027+.019*(k%3);
        crushed.push([Math.cos(theta)*r,.155+.012*(k%3),Math.sin(theta)*r,theta,.75+.08*(k%3),k*.23,k*.31]);
      }
      K.inst(deckPart(.044,.037,.044,.008),K.mat(0xbed5df,{transparent:true,depthWrite:false,
        opacity:.72,roughness:.28}),crushed,{parent:chilled,cast:false}).name='Cubos de gelo no balde da hidro';
      K.colR(cx, cz, 1.45);
      for (let k = 0; k < 4; k++) { const a = k * Math.PI / 2 + 0.6; K.slot(cx + Math.cos(a) * 0.75, cz + Math.sin(a) * 0.75, cx, cz, 'tub'); }
    }

    // ------------------------------------------------------------ espreguiçadeiras e sun pads
    lounger(-10.0, 5.6, Math.PI, 0, 0x2ec4b6); lounger(-11.5, 5.6, Math.PI, 0, 0xff7a62);
    K.col(-12.0, 4.6, -9.6, 6.6); K.slot(-10.0, 5.5, -10.0, 9, 'lie'); K.slot(-11.5, 5.5, -11.5, 9, 'lie');
    // Solário de boreste com bases baixas, almofadas com viés e toalhas estendidas.
    {
      const base=deckPart(1.806,.268,1.971,.074),frame=deckPart(1.736,.055,1.913,.026);
      const mattress=deckCushion(1.770,.137,1.950,.061),padPiping=seams(1.718,1.895,.052);
      const headrest=deckCushion(1.541,.157,.273,.065);
      const towel=wovenTowel.clone().scale(1.13,1,1.33);
      const handhold=deckRod([-.100,0,0],[.100,0,0],.014);
      const bolt=new T.CylinderGeometry(.018,.018,.012,8).rotateX(Math.PI/2);
      for(const [i,z] of [-.2,2.3].entries()){
        const pad=K.group(11.4,0,z);pad.name='Cama solar de linho com base náutica';
        K.add(frame,navy,0,.040,0,{parent:pad}).name='Plinto rebaixado da cama solar';
        K.add(base,teakDark,0,.191,0,{parent:pad}).name='Caixa de teca embaixo da cama solar';
        K.add(mattress,loungeFabric,0,.408,0,{parent:pad}).name='Colchão de linho salpicado';
        K.add(padPiping,chaiseThread,0,.408,0,{parent:pad,cast:false}).name='Costura perimetral do colchão';
        K.add(headrest,cushionN,0,.539,-.785,{parent:pad}).name='Apoio de cabeça de tecido náutico';
        const x=-.314-i*.12,clothZ=.329;
        K.add(towel,deckTowelMaterial(i===0?0xf9cc77:0xecc4c7),x,.481,clothZ,{parent:pad,cast:false})
          .name='Toalha drapeada da cama solar';
        for(const z of [-.24,.24]){
          K.add(handhold,chrome,-.922,.210,z,{parent:pad,ry:Math.PI/2,cast:false});
          for(const d of [-.097,.097])K.add(bolt,goldLine,-.924,.210,z+d,{parent:pad,ry:Math.PI/2,cast:false});
        }
        K.col(10.45,z-1.05,12.4,z+1.05);K.slot(11.2,z+.1,11.2,z+3,'lie');
      }
      const protector=K.group(11.994,.478,2.910);protector.name='Frasco de protetor solar';
      protector.rotation.z=.09;
      K.lathe([[0,0],[.030,0],[.037,.008],[.035,.092],[.030,.123],[.025,.142],[0,.142]],
        K.mat(0xdd8e69,{roughness:.52,emissive:0x8c4d5f,emissiveIntensity:.37}),
        0,0,0,{parent:protector,cast:false},12).name='Corpo moldado do protetor solar';
      K.lathe([[0,0],[.029,0],[.030,.009],[.030,.022],[.026,.029],[0,.029]],
        navy,0,.135,0,{parent:protector,cast:false},12).name='Tampa articulada do protetor';
      const spf=K.texMat(K.canvasTex(64,80,(ctx,w,h)=>{
        ctx.fillStyle='#f0cf9f';ctx.fillRect(0,0,w,h);
        ctx.fillStyle='#765268';ctx.font='bold 22px Georgia';ctx.textAlign='center';ctx.fillText('50',w/2,40);
        ctx.font='10px Georgia';ctx.fillText('SOL',w/2,58);
      }),{roughness:.74,emissive:0xbc8a83,emissiveIntensity:.32});
      K.add(new T.CylinderGeometry(.036,.038,.067,10,1,true,-1.49,2.98),spf,
        0,.057,0,{parent:protector,cast:false}).name='Rótulo do protetor solar';
      const resort=magazineMaterial('SOL','VERÃO A BORDO',['#e8c5b0','#734d64','#9ca9a1']);
      loungeMagazine(10.91,.478,-.624,.24,resort);
    }

    const coupeGlass=K.mat(0xe4e6e9,{roughness:0.19,opacity:0.39,transparent:true,depthWrite:false});
    const coupeDrink=K.mat(0xdda748,{roughness:0.35,emissive:0xbb672c,emissiveIntensity:0.36});
    const coupeGeo=new T.LatheGeometry([[0,0],[0.035,0],[0.032,0.007],[0.007,0.014],[0.006,0.088],
      [0.024,0.098],[0.041,0.12],[0.049,0.146],[0.044,0.146],[0.039,0.12],[0.023,0.105],[0,0.103]]
      .map(([r,h])=>new T.Vector2(r,h)),10);
    const champagneGeo=new T.CylinderGeometry(0.04,0.026,0.023,10).translate(0,0.124,0);
    const servingMaterial=K.mat(0xe9dcd0,{roughness:0.78});
    // O balcão curva nas pontas, com mármore polido e frisos verticais no frontão.
    { const x=-11.35;
      const bar=K.group(x,0,-4.8);
      bar.name='Bar de mármore do convés';
      K.add(MIRA_BEVELED_PANEL(T,1.0,1.05,5.6,0.076),lacquer,0,0.52,0,{parent:bar});
      const flute=[];for(let i=0;i<26;i++)flute.push([0.507,0.518,-2.7+i*0.21]);
      K.inst(new T.CylinderGeometry(0.035,0.041,0.973,7),goldLine,flute,{parent:bar,cast:false});
      K.add(MIRA_BEVELED_PANEL(T,1.25,0.064,5.8,0.041),marble,0,1.095,0,{parent:bar});
      K.box(0.054,0.028,5.51,navy,0.519,0.99,0,{parent:bar,cast:false});
      const footRail=K.group(0,0,0,0,bar);footRail.name='Apoio tubular com seis suportes do Bar Luna';
      const barBrass=K.mat(0xb98f65,{roughness:.36,metalness:.53,emissive:0xa77d75,emissiveIntensity:.31});
      const railCurve=new T.CatmullRomCurve3([[.559,.232,-2.665],[.672,.224,-2.647],
        [.752,.219,-2.548],[.752,.219,-1.96],[.752,.219,1.96],[.752,.219,2.548],
        [.672,.224,2.647],[.559,.232,2.665]].map(p=>new T.Vector3(...p)));
      K.add(new T.TubeGeometry(railCurve,38,.024,9,false),barBrass,0,0,0,
        {parent:footRail,cast:false}).name='Tubo de latão com curvas nos retornos';
      const skids=[],plates=[],collars=[];
      for(const z of [-2.40,-1.44,-.48,.48,1.44,2.40]){
        const support=new T.CatmullRomCurve3([[.503,.175,z],[.615,.176,z],
          [.713,.180,z],[.749,.208,z]].map(p=>new T.Vector3(...p)));
        skids.push([new T.TubeGeometry(support,7,.014,6,false),0xae8c7a]);
        plates.push([.513,.174,z]);
        collars.push([.752,.219,z]);
      }
      K.merge(skids,K.vcol({roughness:.42,metalness:.52,emissive:0x8e6a70,emissiveIntensity:.31}),
        {parent:footRail,cast:false}).name='Seis braços de sustentação do apoio';
      K.inst(deckPart(.029,.064,.085,.013),barBrass,plates,{parent:footRail,cast:false})
        .name='Flanges encostadas ao frontão do bar';
      K.inst(new T.TorusGeometry(.025,.006,5,13),barBrass,collars,{parent:footRail,cast:false})
        .name='Abraçadeiras nas junções do apoio';
      const rack=K.group(-12.42,0,-4.8);rack.name='Armário aberto de garrafas do Bar Luna';
      const shelfBack=K.mat(0x514255,{roughness:.71,emissive:0x463644,emissiveIntensity:.46});
      const shelfWood=K.mat(0x805962,{roughness:.51,emissive:0x583748,emissiveIntensity:.39});
      K.add(deckPart(.421,.929,5.59,.037),lacquer,0,.482,0,{parent:rack})
        .name='Armário inferior do Bar Luna';
      K.add(deckPart(.418,.058,5.51,.030),marble,0,.973,0,{parent:rack,cast:false});
      K.add(deckPart(.072,.906,5.46,.024),shelfBack,-.200,1.425,0,{parent:rack,cast:false})
        .name='Fundo recuado atrás das garrafas';
      const shelfPositions=[.996,1.446,1.902];
      for(const y of shelfPositions){
        K.add(deckPart(.409,.053,5.46,.024),shelfWood,-.004,y-.027,0,{parent:rack,cast:false})
          .name='Prateleira em balanço com friso';
        K.box(.014,.029,5.37,goldLine,.198,y-.030,0,{parent:rack,cast:false});
        if(y>1)K.box(.019,.011,5.31,K.glow(0xe7b59b,1.16),.169,y-.051,0,{parent:rack,cast:false});
      }
      const stile=deckPart(.337,.91,.049,.016);
      for(const z of [-2.691,-1.382,0,1.382,2.691]){
        K.add(stile,shelfWood,-.039,1.426,z,{parent:rack,cast:false}).name='Divisória entre nichos do armário';
      }
      const shape=rows=>rows.map(([r,y])=>new T.Vector2(r,y));
      const bottleBody=new T.LatheGeometry(shape([[0,0],[.039,0],[.046,.020],[.046,.175],
        [.041,.203],[.032,.227],[.018,.256],[.015,.280],[.015,.314],[0,.314]]),10);
      const smallBottle=new T.LatheGeometry(shape([[0,0],[.034,0],[.044,.019],[.043,.141],
        [.036,.174],[.025,.192],[.014,.207],[.016,.239],[0,.239]]),10);
      const bottleMetal=new T.LatheGeometry(shape([[.014,0],[.018,0],[.019,.008],[.018,.027],[0,.027]]),8);
      const bottleLabel=new T.CylinderGeometry(.047,.047,.062,7,1,true,0,Math.PI);
      const shortLabel=new T.CylinderGeometry(.044,.045,.053,7,1,true,0,Math.PI);
      const bottleTint=K.mat(0xffffff,{roughness:.32,metalness:.14,emissive:0x64525d,emissiveIntensity:.46}),
        bottleTints=[0x35604f,0xd9c8a7,0x814656,0x9a6a48,0x495772,0xc17a52,0x626071,0xbbb6be];
      const labelTints=[0xd7bfaa,0xe8d9b8,0x846679,0xc39476,0xd0c4b1,0x665d77];
      const barLabel=K.texMat(K.canvasTex(64,64,(ctx,w,h)=>{
        ctx.fillStyle='#e5d8c7';ctx.fillRect(0,0,w,h);
        ctx.strokeStyle='#947988';ctx.lineWidth=2;ctx.strokeRect(4,4,w-8,h-8);
        ctx.beginPath();ctx.moveTo(12,35);ctx.lineTo(52,35);ctx.stroke();
        ctx.textAlign='center';ctx.fillStyle='#72596b';ctx.font='bold 16px Georgia';ctx.fillText('L',w/2,27);
      }),{roughness:.76,emissive:0x82717a,emissiveIntensity:.32});
      const boundaries=[-2.69,-1.382,0,1.382,2.69],bottleLanes=[];
      for(const [bay,count] of [6,5,5,6].entries()){
        const start=boundaries[bay],end=boundaries[bay+1];
        for(let j=0;j<count;j++)bottleLanes.push(start+(end-start)*(j+.5)/count);
      }
      for(const [row,y] of [.999,1.449].entries()){
        const tall=[],short=[],tallColors=[],shortColors=[],walls=[],smallWalls=[],caps=[],labelColors=[],shortLabelColors=[];
        for(let i=0;i<22;i++){
          const scale=.9+R()*.3,z=bottleLanes[i]+.019*Math.sin(i*3+row);
          const x=.019+.014*Math.sin(i*4),rotation=.24*Math.sin(i*1.3+row);
          const color=bottleTints[(3*i+row)%bottleTints.length];
          if((i+row)%4===0){
            short.push([x,y,z,rotation,scale]);shortColors.push(color);
            smallWalls.push([x,y+.096*scale,z,rotation,scale]);
            shortLabelColors.push(labelTints[(i+row)%labelTints.length]);
            caps.push([x,y+.228*scale,z,0,scale]);
          }else{
            tall.push([x,y,z,rotation,scale]);tallColors.push(color);
            walls.push([x,y+.113*scale,z,rotation,scale]);
            labelColors.push(labelTints[(i+row)%labelTints.length]);
            caps.push([x,y+.303*scale,z,0,scale]);
          }
        }
        instC(bottleBody,bottleTint,tall,tallColors,{parent:rack,cast:false}).name='Garrafas altas na fileira de bar';
        instC(smallBottle,bottleTint,short,shortColors,{parent:rack,cast:false}).name='Garrafas baixas na fileira de bar';
        instC(bottleLabel,barLabel,walls,labelColors,{parent:rack,cast:false}).name='Rótulos das garrafas altas';
        instC(shortLabel,barLabel,smallWalls,shortLabelColors,{parent:rack,cast:false}).name='Rótulos das garrafas baixas';
        K.inst(bottleMetal,goldLine,caps,{parent:rack,cast:false}).name='Cápsulas de latão e cortiça';
      }
      const champagneStand=K.group(x,1.132,-6.60);champagneStand.name='Cuba de champanhe do Bar Luna';
      K.lathe([[0,0],[.186,0],[.207,.038],[.231,.267],[.254,.329],
        [.249,.346],[.230,.348],[.218,.318],[.192,.046],[0,.043]],chrome,
        0,0,0,{parent:champagneStand,cast:false},20).name='Parede dupla com borda abaulada da cuba';
      for(const side of [-1,1])K.torus(.056,.010,goldLine,side*.237,.254,0,
        {parent:champagneStand,ry:Math.PI/2,cast:false},6,13);
      const chunks=[];
      for(let i=0;i<15;i++){
        const a=i*2.4,r=.102+.031*(i%3);
        chunks.push([Math.cos(a)*r,.243+.021*(i%3),Math.sin(a)*r,a,.78+(i%4)*.092,i*.34,i*.26]);
      }
      K.inst(deckPart(.062,.057,.063,.013),K.mat(0xcbe3ea,{transparent:true,depthWrite:false,
        opacity:.66,roughness:.28}),chunks,{parent:champagneStand,cast:false}).name='Gelo em torno das quatro garrafas';
      const barChampagne=K.mat(0x3c5a4e,{roughness:.31,metalness:.17,emissive:0x4c4f52,emissiveIntensity:.36});
      for(let k=0;k<4;k++){
        const a=k*Math.PI/2+.40;
        const bottle=K.group(Math.cos(a)*.086,.065,Math.sin(a)*.086,-a,champagneStand);
        bottle.name='Garrafa de champanhe resfriada';
        bottle.rotation.z=.18;
        K.lathe([[0,0],[.044,0],[.047,.02],[.048,.222],[.036,.257],[.019,.305],
          [.017,.409],[0,.409]],barChampagne,0,0,0,{parent:bottle,cast:false},11);
        K.lathe([[.017,0],[.021,.015],[.021,.056],[.024,.064],[.022,.079],[0,.079]],
          goldLine,0,.347,0,{parent:bottle,cast:false},10).name='Cápsula de folha dourada';
        K.add(new T.CylinderGeometry(.0485,.049,.058,8,1,true,-1.5,3),barLabel,
          0,.184,0,{parent:bottle,cast:false}).name='Rótulo curvo da garrafa de champanhe';
      }
      const shaker=K.group(x+.20,1.133,-5.60);shaker.name='Coqueteleira de três peças';
      K.lathe([[0,0],[.042,0],[.048,.015],[.044,.094],[.036,.167],[0,.172]],
        chrome,0,0,0,{parent:shaker,cast:false},16);
      K.lathe([[.036,0],[.040,.006],[.037,.016],[.031,.036],[.022,.050],[0,.050]],chrome,
        0,.167,0,{parent:shaker,cast:false},14);
      K.lathe([[.022,0],[.025,.007],[.024,.028],[.020,.033],[0,.033]],goldLine,
        0,.210,0,{parent:shaker,cast:false},13);
      const cl=[];
      for(let k=0;k<10;k++)cl.push([x+0.30-(k%2)*0.20,1.139,-5.2+Math.floor(k/2)*0.30]);
      K.inst(coupeGeo,coupeGlass,cl,{cast:false}).name='Taças vazadas do Bar Luna';
      K.inst(champagneGeo,coupeDrink,cl,{cast:false}).name='Vinho nas dez taças do bar';
      K.lathe([[0,0],[0.091,0],[0.103,0.013],[0.123,0.041],[0.127,0.059],[0.119,0.063],
        [0.110,0.045],[0.089,0.026],[0,0.025]],servingMaterial,x-0.25,1.133,-3.05,{cast:false},14);
      for(let i=0;i<6;i++) K.add(new T.SphereGeometry(1,8,5).scale(0.042,0.032,0.029),
        K.mat(i%2?0xe6b936:0x708849,{roughness:0.84}),x-0.25+Math.sin(i*2.4)*0.059,1.187,
        -3.05+Math.cos(i*2.4)*0.061,{cast:false,ry:i*1.1});
      const marker=K.group(.142,2.075,0,0,rack);marker.name='Letreiro elevado do Bar Luna';
      const etched=K.mat(0x4f4357,{roughness:.62,metalness:.20,emissive:0x725570,
        emissiveIntensity:.36});
      K.add(deckPart(.098,.314,2.12,.044),barBrass,0,0,0,{parent:marker,cast:false})
        .name='Caixilho chanfrado da placa';
      K.add(deckPart(.029,.251,2.039,.034),etched,.047,0,0,{parent:marker,cast:false})
        .name='Esmalte escuro do fundo do letreiro';
      for(const z of [-.80,.80]){
        K.add(deckPart(.11,.164,.060,.017),barBrass,-.045,-.178,z,{parent:marker,cast:false})
          .name='Presilha que fixa o letreiro ao armário';
      }
      K.sign('LUNA BAR',1.73,.292,.088,.002,0,{parent:marker,ry:Math.PI/2,neon:true,
        color:'#ffe4c0',font:'Didot, Georgia, serif',w:576,size:75,k:1.55}).name='Letras quentes do Bar Luna';
      K.col(-12.6, -7.65, -10.8, -1.95);
      const seatProfile=[[0,-.034],[.142,-.034],[.174,-.029],[.207,-.011],
        [.209,.022],[.195,.041],[.173,.048],[0,.049]];
      const baseProfile=[[0,0],[.163,0],[.194,.014],[.195,.030],[.162,.045],
        [.071,.057],[.035,.095],[.031,.199],[.028,.660],[.045,.712],[.103,.726],[0,.730]];
      const ringGeo=new T.TorusGeometry(.149,.013,6,19).rotateX(Math.PI/2);
      const seatRim=new T.TorusGeometry(.197,.0045,5,22).rotateX(Math.PI/2);
      const supportGeo=deckRod([.050,.282,0],[.136,.288,0],.011);
      for(const z of [-7,-6,-5,-4,-3]){
        const stool=K.group(-10.45,0,z);stool.name='Banqueta náutica do Bar Luna';
        K.lathe(baseProfile,chrome,0,0,0,{parent:stool},16).name='Pedestal torneado da banqueta';
        K.lathe(seatProfile,loungeFabric,0,.750,0,{parent:stool},17).name='Assento arredondado de linho';
        K.add(seatRim,chaiseThread,0,.772,0,{parent:stool,cast:false}).name='Viés do assento da banqueta';
        K.add(ringGeo,goldLine,0,.282,0,{parent:stool,cast:false}).name='Aro para apoio de pés';
        for(let i=0;i<3;i++)K.add(supportGeo,chrome,0,0,0,{ry:i*Math.PI*2/3,parent:stool,cast:false});
      }
      [-7.3, -6.5, -5.5, -4.5, -3.5, -2.6].forEach(z => K.slot(-10.15, z, -11.2, z, 'bar'));
      K.plight(-10.8, 2.0, -4.8, 0xffc080, 1.3, 6);
    }

    // Lounge branco voltado à mesa de centro e à garrafa da missão.
    {
      loungeRug();
      salonSofa(-4.5,-7.4,4.2,0,0x536b86);K.col(-6.6,-7.8,-2.4,-7.0);
      salonSofa(-7.0,-5.0,2.8,Math.PI/2,0xb99365);K.col(-7.4,-6.4,-6.6,-3.6);
      const east=salonSofa(-2.0,-5.0,2.8,-Math.PI/2,0x6a998e);K.col(-2.4,-6.4,-1.6,-3.6);
      const boardStand=K.group(-.73,0,.050,.17,east);
      openBackgammon(boardStand,.434,.67);
      [[-5.8, -7.05], [-3.2, -7.05]].forEach(([x, z]) => K.slot(x, z, x, -3, 'sit'));
      [[-6.65, -5.6], [-6.65, -4.4]].forEach(([x, z]) => K.slot(x, z, 0, z, 'sit'));
      [[-2.35, -5.6], [-2.35, -4.4]].forEach(([x, z]) => K.slot(x, z, -9, z, 'sit'));
      const cx=-4.5,cz=-5.3;
      const table=K.group(cx,0,cz);table.name='Mesa de centro de pedra do lounge';
      const stoneTop=K.lathe([[0,-.038],[.640,-.038],[.686,-.031],[.708,-.014],
        [.706,.014],[.686,.033],[.660,.039],[0,.039]],marble,0,.4,0,{parent:table},30);
      stoneTop.name='Tampo circular polido com borda boleada';
      const topUV=stoneTop.geometry.attributes.uv,topP=stoneTop.geometry.attributes.position;
      for(let i=0;i<topUV.count;i++){
        topUV.setXY(i,.5+topP.getX(i)/1.44,.5-topP.getZ(i)/1.44);
      }
      K.lathe([[0,0],[.485,0],[.502,.017],[.499,.044],[.469,.091],[.435,.241],
        [.449,.306],[.463,.340],[.448,.363],[0,.366]],loungeStone,
        0,0,0,{parent:table},24).name='Pedestal côncavo de travertino';
      K.torus(.478,.011,goldLine,0,.032,0,{parent:table,rx:Math.PI/2,cast:false},5,25).name='Friso de latão na base da mesa';
      K.colR(cx,cz,.6);
      const bucket = K.group(cx, 0.44, cz);
      bucket.name = 'Balde de gelo do lounge';
      const brushed = K.metal(0xc6ccd1, 0.33);
      const bucketProfile = [[0,0],[0.105,0],[0.122,0.013],[0.132,0.04],[0.154,0.209],
        [0.166,0.238],[0.164,0.25],[0.151,0.251],[0.144,0.23],[0.12,0.04],[0,0.035]];
      K.lathe(bucketProfile,brushed,0,0,0,{parent:bucket},18).name='Chapa profunda do balde com parede interna';
      K.torus(0.154, 0.009, chrome, 0, 0.237, 0, { rx: Math.PI / 2, parent: bucket }, 5, 18);
      for (const x of [-0.151,0.151]) {
        K.torus(0.043,0.008,goldLine,x,0.17,0,
          { ry: Math.PI / 2, parent: bucket },5,10);
        K.sphere(0.016,chrome,x * 0.97,0.198,0,{parent:bucket},7,4);
      }
      const ice = [];
      for (let k = 0; k < 10; k++) {
        const angle = k * 2.4, radius = 0.04 + (k % 4) * 0.028;
        ice.push([Math.cos(angle) * radius, 0.206 + (k % 3) * 0.015, Math.sin(angle) * radius,
          angle, 0.6 + (k % 4) * 0.11, k * 0.38, k * 0.28]);
      }
      const iceMaterial = K.mat(0xd9eefa, { transparent: true, depthWrite: false, opacity: 0.64, roughness: 0.23, metalness: 0.11 });
      K.inst(MIRA_BEVELED_PANEL(T,0.063,0.055,0.059,0.013),iceMaterial,ice,{cast:false,parent:bucket});
      const btlG = K.group(0,0.055,0,0,bucket);
      btlG.name = 'Garrafa do lounge';
      btlG.rotation.z = 0.22;
      const btlM0 = K.mat(0x274532, { roughness: 0.19, metalness: 0.3 });
      const btl = K.lathe([[0,0],[0.043,0],[0.052,0.023],[0.052,0.205],[0.05,0.251],
        [0.04,0.284],[0.024,0.323],[0.019,0.358],[0.019,0.427],[0.022,0.44],[0,0.44]],
        btlM0,0,0,0,{parent:btlG,cast:false},14);
      btl.name = 'Corpo da garrafa trocável';
      const foil = K.lathe([[0.02,0],[0.022,0.018],[0.021,0.069],[0.025,0.076],[0.024,0.089],[0,0.089]],
        goldLine,0,0.358,0,{parent:btlG,cast:false},12);
      foil.name="Cápsula superior da garrafa";
      const labelTex = K.canvasTex(128,64,(g,w,h)=>{
        g.fillStyle='#e9d4a4';g.fillRect(0,0,w,h);g.strokeStyle='#a27839';g.lineWidth=2;g.strokeRect(3,3,w-6,h-6);
        g.font='bold 19px Georgia';g.fillStyle='#30271d';g.textAlign='center';g.fillText('LUNA',w/2,29);
        g.font='13px Georgia';g.fillText('BRUT',w/2,46);
      });
      const label = K.texMat(labelTex,{roughness:0.72});
      const lab = K.add(new T.CylinderGeometry(0.053,0.053,0.081,10,1,true,-1.45,2.9),label,
        0,0.151,0,{parent:btlG,cast:false});
      lab.name='Rótulo trocável da garrafa';
      const btlHalo=K.halo(cx,.9,cz,1.2,0xff3fa0,1.6);
      btlHalo.name='Brilho da garrafa trocada';btlHalo.visible=false;
      const glasses=[];
      for(let i=0;i<4;i++){
        const a=i*1.50+0.4;
        glasses.push([cx+Math.cos(a)*0.45,0.441,cz+Math.sin(a)*0.45]);
      }
      K.inst(coupeGeo,coupeGlass,glasses,{cast:false}).name='Quatro taças vazadas do lounge';
      K.inst(champagneGeo,coupeDrink,glasses,{cast:false}).name='Vinho nas quatro taças do lounge';
      const fruitBowl=K.group(cx+.210,.441,cz+.352);
      fruitBowl.name='Tigela de porcelana com morangos';
      K.lathe([[0,0],[.066,0],[.079,.012],[.089,.029],[.116,.054],[.124,.070],
        [.121,.076],[.112,.076],[.105,.061],[.081,.037],[0,.027]],
        servingMaterial,0,0,0,{parent:fruitBowl,cast:false},18).name='Tigela vazada de porcelana';
      const strawberry=new T.LatheGeometry([[0,0],[.011,.007],[.022,.019],[.024,.030],
        [.020,.039],[.010,.041],[0,.041]].map(([r,y])=>new T.Vector2(r,y)),10);
      const fruitSkin=K.vcol({roughness:.46,emissive:0x8e3d55,emissiveIntensity:.35});
      const fruitLeaf=K.vcol({roughness:.81,emissive:0x635a45,emissiveIntensity:.39});
      const calyx=new T.BufferGeometry();
      calyx.setAttribute('position',new T.Float32BufferAttribute([
        -.006,0,0,0,.005,.013,.006,0,0,0,.001,-.004,
      ],3));calyx.setIndex([0,1,3,1,2,3]);calyx.computeVertexNormals();
      const berries=[],calyxes=[],seeds=[],berryTransform=new T.Object3D();
      for(let i=0;i<7;i++){
        const a=i*2.4,r=i===6?0:.060;
        berryTransform.position.set(Math.cos(a)*r,i===6?.058:.035,Math.sin(a)*r);
        berryTransform.rotation.set(0,a,.47*Math.cos(i*3));
        berryTransform.updateMatrix();
        const matrix=berryTransform.matrix;
        berries.push([strawberry.clone().applyMatrix4(matrix),i%2?0xc45559:0xa83959]);
        for(let j=0;j<5;j++){
          calyxes.push([calyx.clone().rotateY(j*Math.PI*2/5)
            .translate(0,.040,0).applyMatrix4(matrix),j%2?0x719256:0x476e50]);
          const theta=j*2.4;
          seeds.push([new T.SphereGeometry(.0017,5,3).scale(.7,1.18,.76)
            .translate(.022*Math.cos(theta),.020+(j%2)*.009,.022*Math.sin(theta))
            .applyMatrix4(matrix),0xdec396]);
        }
      }
      K.merge([...berries,...seeds],fruitSkin,{parent:fruitBowl,cast:false}).name='Sete morangos e sementes';
      K.merge(calyxes,fruitLeaf,{parent:fruitBowl,cast:false}).name='Sépalas dos morangos';
      const ashtray=K.group(cx-.347,.440,cz+.147);ashtray.name='Cinzeiro baixo de cerâmica';
      K.lathe([[0,0],[.069,0],[.079,.006],[.086,.026],[.083,.040],[.071,.043],
        [.062,.035],[.047,.014],[0,.012]],
        K.mat(0x49424e,{roughness:.42,emissive:0x5a4653,emissiveIntensity:.32}),
        0,0,0,{parent:ashtray,cast:false},16).name='Concha interna do cinzeiro';
      for(const a of [0,Math.PI]){
        K.add(new T.CylinderGeometry(.007,.007,.034,8).rotateX(Math.PI/2),goldLine,
          0,.037,Math.cos(a)*.072,{parent:ashtray,ry:a,cast:false});
      }
      const marine=magazineMaterial('AZUL','COSTAS DO MEDITERRÂNEO',['#e5d6bb','#354c68','#a3676a']);
      const horizon=magazineMaterial('MARÉ','CADERNO DE BORDO',['#e8deda','#624c60','#687d89']);
      loungeMagazine(cx-.241,.440,cz-.276,.27,marine);
      loungeMagazine(cx-.273,.457,cz-.301,.54,horizon);
      const pinkM=K.glow(0xff4fb0,1.8),silverSeal=K.glow(0xffffff,2);
      const swappedLabel=K.texMat(K.canvasTex(128,64,(ctx,w,h)=>{
        ctx.fillStyle='#2e2239';ctx.fillRect(0,0,w,h);
        ctx.strokeStyle='#e794a6';ctx.lineWidth=2;ctx.strokeRect(4,4,w-8,h-8);
        ctx.textAlign='center';ctx.fillStyle='#f1b8c9';ctx.font='bold 18px Georgia';ctx.fillText('LUNA',w/2,29);
        ctx.font='12px Georgia';ctx.fillText('ROSÉ',w/2,48);
      }),{roughness:.71,emissive:0x683956,emissiveIntensity:.44});
      let bottleMotion=0;
      const setBottle=(body,wrap,neck,show)=>{
        btl.material=body;lab.material=wrap;foil.material=neck;
        btlHalo.visible=show;btlHalo.scale.setScalar(2.4);btlG.rotation.z=.22;
      };
      K.tell('balde',live=>{
        const motion=++bottleMotion;
        setBottle(pinkM,swappedLabel,silverSeal,true);
        if(live)K.anim(1.2,e=>{
          if(motion!==bottleMotion)return;
          btlG.rotation.z=.22+Math.sin(e*Math.PI*3)*.30;
          btlHalo.scale.setScalar(2.4*(1+Math.sin(e*20)*(1-e)*.30));
        });
      },()=>{
        bottleMotion++;
        setBottle(btlM0,label,goldLine,false);
      });
      K.plight(-4.5, 2.4, -5.6, 0xffc890, 1.0, 6);
      for(const [x,z] of [[-8.3,-8.5],[-.9,-8.5],[-8.3,-2.8]])loungeOliveTree(x,z);
    }

    // ------------------------------------------------------------ mesa de sushi do chef (missão: pendrive)
    { const cx = 4.2, cz = -5.9;
      const sushiTable=K.group(cx,0,cz);
      sushiTable.name='Bancada de sushi';
      K.add(MIRA_BEVELED_PANEL(T,4.39,0.9,0.901,0.063),lacquer,0,0.45,0,{parent:sushiTable});
      K.add(MIRA_BEVELED_PANEL(T,4.61,0.073,1.10,0.034),hinoki,0,0.94,0,{parent:sushiTable});
      const underlight=K.group(0,.120,.46,0,sushiTable);
      underlight.name='Luminária embutida no rodapé do sushi';
      const trimParts=[];
      for(const y of [-.028,.028])trimParts.push([MIRA_BEVELED_PANEL(T,4.32,.018,.035,.005)
        .translate(0,y,-.003),0x574247]);
      for(const x of [-2.153,2.153])trimParts.push([MIRA_BEVELED_PANEL(T,.019,.053,.036,.006)
        .translate(x,0,-.002),0x735c55]);
      K.merge(trimParts,K.vcol({roughness:.52,metalness:.26}),{parent:underlight,cast:false})
        .name='Perfil do rasgo luminoso';
      const shade=K.add(MIRA_BEVELED_PANEL(T,4.275,.033,.019,.005),
        K.mat(0xffdfad,{emissive:0xffb66f,emissiveIntensity:1.40,roughness:.43}),
        0,0,-.008,{parent:underlight,cast:false});
      shade.name='Difusor quente recuado';
      for(const x of [-1.52,0,1.52]) K.box(0.018,0.65,0.014,teakDark,x,0.52,0.459,{parent:sushiTable,cast:false});
      K.col(cx-2.3,cz-0.55,cx+2.3,cz+0.55);

      const counterTrim=K.vcol({roughness:.65,metalness:.25,emissive:0x786072,emissiveIntensity:.44});
      const fascia=[];
      for(const x of [-1.48,0,1.48]){
        fascia.push([deckPart(1.39,.595,.036,.039).translate(x,.484,.482),0x5c455a],
          [deckPart(1.31,.498,.031,.029).translate(x,.483,.502),0x74596b]);
        fascia.push([deckRod([x-.104,.678,.530],[x+.104,.678,.530],.012),0xb79291]);
        for(const side of [-1,1]){
          fascia.push([new T.CylinderGeometry(.016,.016,.009,8).rotateX(Math.PI/2)
            .translate(x+side*.110,.678,.526),0x9b7885]);
        }
      }
      K.merge(fascia,counterTrim,{parent:sushiTable,cast:false}).name='Três painéis da bancada com puxadores e aros';
      const riceGrain=K.canvasTex(64,64,(ctx,w,h)=>{
        const r=K.rng(9247);
        ctx.fillStyle='#bca8a6';ctx.fillRect(0,0,w,h);
        for(let i=0;i<94;i++){
          ctx.fillStyle=i%3?'#e2d1c8':'#f0dfd2';
          ctx.beginPath();ctx.ellipse(r()*w,r()*h,1.9+r()*1.7,.7+r()*.6,r()*Math.PI,0,Math.PI*2);ctx.fill();
        }
      },[2,2]);
      const sushiRice=K.texMat(riceGrain,{roughness:.87,relief:.43,emissive:0x9b8585,emissiveIntensity:.29});
      const rice=[],fish=[[],[],[]],slices=[];
      const geta=MIRA_BEVELED_PANEL(T,0.51,0.047,0.278,0.035);
      for(let b=0;b<4;b++) {
        const x=-1.8+b*0.62+(b>1?1.0:0);
        K.add(geta,teakDark,x,1.000,0.20,{parent:sushiTable,cast:false});
        for(const side of [-1,1]) K.box(0.065,0.018,0.23,hinoki,x+side*0.157,0.981,0.20,{parent:sushiTable,cast:false});
        for(let k=0;k<5;k++) {
          const cx=x-0.18+k*0.09,turn=0.06*Math.sin(b*4+k);
          rice.push([cx,1.043,0.20,turn]);
          fish[(k+b)%fish.length].push([cx,1.068,0.197,turn]);
          if((k+b)%3===1) slices.push([cx,1.078,0.203,turn]);
        }
      }
      const nigiriRice=new T.SphereGeometry(1,7,5).scale(0.034,0.022,0.057);
      const fishGeo=MIRA_BEVELED_PANEL(T,0.071,0.021,0.121,0.018);
      const sashimiColors=[0xae3146,0xf07f58,0xe4ceae];
      K.inst(nigiriRice,sushiRice,rice,{parent:sushiTable,cast:false})
        .name='Vinte porções com grãos de arroz em relevo';
      fish.forEach((placements,i)=>K.inst(fishGeo,K.mat(sashimiColors[i],{roughness:0.53}),placements,
        {parent:sushiTable,cast:false}).name='Cobertura de peixe do nigiri '+(i+1));
      K.inst(new T.BoxGeometry(0.059,0.002,0.013),K.mat(0xf5af87,{roughness:0.68}),slices,
        {parent:sushiTable,cast:false});

      const boat=K.group(0,0.978,-0.05,0,sushiTable);
      boat.name='Barco de sushi';
      const vessel=new T.Shape();
      vessel.moveTo(-0.58,0);vessel.quadraticCurveTo(0,-0.285,0.58,0);vessel.quadraticCurveTo(0,0.285,-0.58,0);vessel.closePath();
      const tray=new T.ExtrudeGeometry(vessel,{depth:0.09,bevelEnabled:true,bevelSize:0.017,
        bevelThickness:0.015,bevelSegments:1,curveSegments:9}).rotateX(-Math.PI/2);
      K.add(tray,teakDark,0,0.023,0,{parent:boat});
      const top=new T.ShapeGeometry(vessel,9).rotateX(-Math.PI/2).scale(0.91,1,0.88);
      K.add(top,hinoki,0,0.125,0,{parent:boat,cast:false}).name='Convés de hinoki do barco de sushi';
      const sternTrim=[],rimPath=[];
      for(let i=0;i<42;i++){
        const a=i*Math.PI*2/42;
        const x=.578*Math.cos(a),z=.140*Math.sin(a)*(1+.23*Math.abs(Math.sin(a)));
        rimPath.push(new T.Vector3(x,.125,z));
      }
      sternTrim.push([new T.TubeGeometry(new T.CatmullRomCurve3(rimPath,true),48,.0071,5,true),0xc29384]);
      for(const x of [-.355,-.239,-.123,-.007,.109,.225,.341]){
        const span=.117*Math.sqrt(Math.max(0,1-(x/.55)**2));
        sternTrim.push([new T.BoxGeometry(.0025,.002,span*2).translate(x,.128,0),0xb18679]);
      }
      K.merge(sternTrim,counterTrim,{parent:boat,cast:false}).name='Bordo curvo e juntas do convés do barco de sushi';
      K.cyl(0.008,0.011,0.31,teakDark,-0.36,0.282,0,{parent:boat,cast:false},6);
      const sail=new T.PlaneGeometry(0.217,0.19,5,4);
      const sailVertices=sail.attributes.position;
      for(let i=0;i<sailVertices.count;i++) {
        const x=sailVertices.getX(i),y=sailVertices.getY(i);
        sailVertices.setZ(i,0.028*Math.cos(x*13.7)*Math.cos(y*7.5));
      }
      sail.computeVertexNormals();
      K.add(sail,K.mat(0xf6e8cf,{side:T.DoubleSide,roughness:0.89}),-0.359,0.377,0.006,
        {parent:boat,ry:Math.PI/2,cast:false}).name='Vela curva do barco de sushi';
      for(const y of [.285,.473]){
        K.add(deckRod([-.360,y,-.110],[-.360,y,.110],.0051),teakDark,
          0,0,0,{parent:boat,cast:false}).name='Verga de madeira da vela';
      }
      K.add(deckRod([-.510,.126,.013],[-.357,.477,.017],.0018),rope,
        0,0,0,{parent:boat,cast:false}).name='Estai da vela do barco de sushi';
      const mk=[];
      for(let k=0;k<7;k++) mk.push([-0.33+k*0.10,0.157,(k%2?0.042:-0.042),k,1]);
      const nori=K.mat(0x31403d,{roughness:.83,emissive:0x4e4256,emissiveIntensity:.41});
      K.inst(new T.CylinderGeometry(.042,.043,.054,14),nori,mk,{parent:boat,cast:false}).name='Sete rolinhos de nori';
      K.inst(new T.CylinderGeometry(.036,.036,.004,14).translate(0,.027,0),sushiRice,mk,
        {parent:boat,cast:false}).name='Arroz nos sete makis';
      K.inst(new T.CylinderGeometry(0.014,0.014,0.006,6).translate(0,0.031,0),K.mat(0xbb7253,{roughness:0.69}),mk,
        {parent:boat,cast:false});
      const usb=K.group(.380,.160,0,-.072,boat);usb.name='Pendrive entre os sushis';
      const driveCase=K.add(deckPart(.069,.040,.064,.010),nori,0,0,0,{parent:usb,cast:false});
      driveCase.name='Carcaça laqueada do pendrive';
      const driveIndicator=K.add(deckPart(.022,.003,.014,.003),
        K.mat(0x67867a,{roughness:.54,emissive:0x566d67,emissiveIntensity:.37}),
        -.012,.024,.012,{parent:usb,cast:false});
      driveIndicator.name='Indicador azul do pendrive';
      K.add(deckPart(.038,.019,.034,.005),chrome,0,-.008,-.045,
        {parent:usb,cast:false}).name='Conector metálico encaixado no pendrive';
      for(const side of [-1,1]){
        K.box(.006,.0018,.012,navy,side*.009,.003,-.051,{parent:usb,cast:false})
          .name='Janela de contato do conector';
      }
      K.torus(.009,.0019,goldLine,.021,.005,.034,
        {parent:usb,rx:Math.PI/2,cast:false},5,13).name='Argola do pendrive';
      for(let k=0;k<4;k++) K.add(fishGeo,K.mat(0xe98662,{roughness:0.49}),0.12+k*0.058,0.143,-0.072+(k%2)*0.064,
        {parent:boat,cast:false,ry:k*0.49});
      const service=K.group(0,.995,0,0,sushiTable);service.name='Serviço de porcelana do bar de sushi';
      const indigo=K.mat(0x4f516b,{roughness:.39,metalness:.08,emissive:0x53445d,emissiveIntensity:.46});
      const porcelain=K.mat(0xe1cfca,{roughness:.39,metalness:.04,emissive:0xa0868f,emissiveIntensity:.41});
      const glaze=K.mat(0x796182,{roughness:.30,metalness:.12,emissive:0x7c587a,emissiveIntensity:.39});
      const soy=K.mat(0x583940,{roughness:.28,metalness:.07,emissive:0x684454,emissiveIntensity:.46});
      const centeredLathe=(profile,segments)=>new T.LatheGeometry(
        profile.map(([r,y])=>new T.Vector2(r,y)),segments);
      const sauceBowl=centeredLathe([[0,0],[.031,0],[.040,.006],[.060,.019],[.064,.033],
        [.062,.038],[.056,.037],[.054,.029],[.040,.016],[0,.015]],18);
      const bowlRim=new T.TorusGeometry(.061,.0021,5,20).rotateX(Math.PI/2);
      const saucePoints=[],rimPoints=[],sauces=[],holders=[],chopsticks=[];
      for(let i=0;i<6;i++){
        const x=-2.03+i*.793;
        saucePoints.push([x,0,.423]);rimPoints.push([x,.0348,.423]);sauces.push([x,.024,.423]);
        const hx=x+.151,z=.406;
        holders.push([hx,.016,z-.048]);
        for(const side of [-1,1]){
          chopsticks.push([hx+side*.014,.027,z,side*.031]);
        }
      }
      K.inst(sauceBowl,porcelain,saucePoints,{parent:service,cast:false})
        .name='Seis molheiras rasas de porcelana';
      K.inst(bowlRim,glaze,rimPoints,{parent:service,cast:false}).name='Borda esmaltada das molheiras';
      K.inst(new T.CircleGeometry(.0478,16).rotateX(-Math.PI/2),soy,sauces,{parent:service,cast:false})
        .name='Superfície de shoyu no interior das molheiras';
      K.inst(deckPart(.070,.032,.039,.014),indigo,holders,{parent:service,cast:false})
        .name='Descansos de cerâmica para os hashis';
      const bambooTip=new T.CylinderGeometry(.0033,.0052,.236,7).rotateX(Math.PI/2);
      K.inst(bambooTip,hinoki,chopsticks,{parent:service,cast:false}).name='Seis pares de hashis afunilados';
      const bambooOrnament=new T.CylinderGeometry(.0054,.0054,.014,8).rotateX(Math.PI/2).translate(0,0,-.100);
      K.inst(bambooOrnament,glaze,chopsticks,{parent:service,cast:false})
        .name='Doze punhos laqueados dos hashis';

      const preserves=K.group(.871,0,-.281,0,service);preserves.name='Gengibre e wasabi servidos em tigelas';
      const sideBowl=centeredLathe([[0,0],[.048,0],[.061,.011],[.088,.036],[.094,.062],
        [.091,.070],[.082,.066],[.074,.047],[.053,.022],[0,.021]],18);
      for(const x of [-.126,.126]){
        K.add(sideBowl,porcelain,x,0,0,{parent:preserves,cast:false}).name='Tigela vazada dos condimentos';
        K.add(bowlRim,glaze,x,.053,0,{parent:preserves,s:[1.42,1,1.42],cast:false});
      }
      const wasabi=centeredLathe([[0,0],[.045,0],[.053,.012],[.050,.027],[.035,.049],
        [.016,.069],[.006,.071],[0,.078]],15);
      const wpos=wasabi.attributes.position;
      for(let i=0;i<wpos.count;i++){
        const x=wpos.getX(i),y=wpos.getY(i),z=wpos.getZ(i),a=Math.atan2(z,x);
        const f=1+.12*Math.cos(a*10+y*13);
        wpos.setXYZ(i,x*f,y+.0025*Math.sin(a*3),z*f);
      }
      wasabi.computeVertexNormals();
      K.add(wasabi,K.mat(0x799054,{roughness:.88,emissive:0x655968,emissiveIntensity:.42}),
        -.126,.024,0,{parent:preserves,cast:false}).name='Porção estriada de wasabi';
      const gingerParts=[],slice=new T.SphereGeometry(1,10,7).scale(.049,.007,.030);
      const slicePos=slice.attributes.position;
      for(let i=0;i<slicePos.count;i++){
        const x=slicePos.getX(i),y=slicePos.getY(i),z=slicePos.getZ(i);
        slicePos.setXYZ(i,x,y+.012*Math.cos(x*46)+.007*Math.sin(z*52),z);
      }
      slice.computeVertexNormals();
      for(let i=0;i<6;i++){
        gingerParts.push([slice.clone().rotateX(.21*Math.sin(i)).rotateY(i*.86)
          .translate(.126+Math.sin(i*3)*.017,.034+.006*i,.018*Math.cos(i*2.2)),
          [0xcb8d98,0xe3a7a4,0xd9a0a4][i%3]]);
      }
      K.merge(gingerParts,K.vcol({roughness:.76,emissive:0x805568,emissiveIntensity:.42}),
        {parent:preserves,cast:false}).name='Seis fatias onduladas de gengibre';

      const sake=K.group(1.79,0,-.335,0,service);sake.name='Jarra de saquê e três copos';
      K.lathe([[0,0],[.047,0],[.061,.009],[.073,.032],[.075,.125],[.064,.174],[.044,.203],
        [.035,.232],[.047,.257],[.043,.272],[.033,.274],[.028,.261],[.028,.232],[.039,.204],
        [.058,.163],[.057,.047],[0,.034]],porcelain,0,0,0,{parent:sake,cast:false},22)
        .name='Jarra tokkuri com gargalo aberto';
      for(const [r,y] of [[.070,.101],[.072,.114],[.069,.130]]){
        K.torus(r,.0035,glaze,0,y,0,{parent:sake,rx:Math.PI/2,cast:false},5,20);
      }
      const ochoko=centeredLathe([[0,0],[.028,0],[.037,.008],[.044,.025],[.047,.062],
        [.044,.073],[.037,.071],[.034,.058],[.029,.020],[0,.019]],18);
      const cups=[[-.36,0,.124],[-.222,0,.178],[-.091,0,.151]];
      K.inst(ochoko,porcelain,cups,{parent:sake,cast:false}).name='Três copos de saquê com cavidade';
      K.inst(new T.CircleGeometry(.033,16).rotateX(-Math.PI/2),K.mat(0xb9a19f,{
        roughness:.22,emissive:0x8d717c,emissiveIntensity:.48}),
        cups.map(([x,,z])=>[x,.052,z]),{parent:sake,cast:false}).name='Superfície do saquê nos três copos';
      K.inst(new T.TorusGeometry(.041,.0025,5,18).rotateX(Math.PI/2),glaze,
        cups.map(([x,,z])=>[x,.066,z]),{parent:sake,cast:false}).name='Orlas esmaltadas dos três copos';
      const board=K.group(-.235,0,-.407,0,service);board.name='Estação de corte em hinoki';
      K.add(deckPart(.595,.037,.250,.023),hinoki,0,.029,0,{parent:board,cast:false})
        .name='Tábua de corte chanfrada';
      const groove=[];
      for(const z of [-.096,.096])groove.push([new T.BoxGeometry(.496,.0035,.0045)
        .translate(0,.056,z),0xa47b78]);
      for(const x of [-.249,.249])groove.push([new T.BoxGeometry(.0045,.0035,.190)
        .translate(x,.056,0),0xa47b78]);
      K.merge(groove,K.vcol({roughness:.91,emissive:0x6b5260,emissiveIntensity:.39}),
        {parent:board,cast:false}).name='Sulco perimetral que segura o líquido';
      const knife=K.group(.126,.055,.066,.16,board);knife.name='Faca do chef com lâmina e cabo rebitado';
      const profile=new T.Shape();
      profile.moveTo(-.147,-.015);profile.lineTo(.050,-.017);
      profile.quadraticCurveTo(.059,-.012,.057,.011);
      profile.lineTo(-.104,.015);profile.quadraticCurveTo(-.132,.003,-.147,-.015);
      profile.closePath();
      const blade=new T.ExtrudeGeometry(profile,{depth:.003,bevelEnabled:true,bevelSize:.0016,
        bevelThickness:.0014,bevelSegments:1,curveSegments:4}).rotateX(-Math.PI/2);
      K.add(blade,chrome,0,0,0,{parent:knife,cast:false}).name='Lâmina de aço perfilada';
      K.add(deckPart(.107,.021,.025,.008),lacquer,.099,.006,0,{parent:knife,cast:false})
        .name='Cabo de madeira escurecida';
      for(const x of [.069,.097,.125]){
        K.cyl(.0034,.0034,.0016,chrome,x,.022,0,{parent:knife,cast:false},8);
      }
      const salmon=K.group(-.099,.052,-.016,-.28,board);salmon.name='Filé de salmão com linhas de gordura';
      K.add(deckPart(.192,.038,.086,.022),K.mat(0xc47d76,{roughness:.59,
        emissive:0x885c6e,emissiveIntensity:.41}),0,.020,0,{parent:salmon,cast:false});
      const stripes=[];
      for(let i=0;i<5;i++){
        const x=-.073+i*.034;
        const path=new T.CatmullRomCurve3([[x-.010,.049,-.037],[x+.004,.051,-.019],
          [x-.002,.051,.004],[x+.010,.049,.036]].map(v=>new T.Vector3(...v)));
        stripes.push([new T.TubeGeometry(path,8,.0027,5,false),0xe9af9b]);
      }
      K.merge(stripes,K.vcol({roughness:.75,emissive:0xa87983,emissiveIntensity:.45}),
        {parent:salmon,cast:false}).name='Cinco linhas no corte do salmão';
      const ike=K.group(-2.016,0,-.329,0,service);ike.name='Ikebana com vaso vazado e ramos separados';
      K.lathe([[0,0],[.068,0],[.083,.010],[.099,.059],[.092,.117],[.069,.163],[.061,.199],
        [.064,.222],[.057,.228],[.047,.219],[.046,.193],[.047,.163],[.071,.104],[.071,.036],[0,.032]],
        indigo,0,0,0,{parent:ike,cast:false},18).name='Vaso de cerâmica vitrificada com boca aberta';
      K.torus(.058,.004,glaze,0,.222,0,{parent:ike,rx:Math.PI/2,cast:false},5,20);
      const plants=[],stems=[];
      const leaf=new T.SphereGeometry(1,8,5).scale(.018,.062,.007).translate(0,.043,0);
      const petal=new T.SphereGeometry(1,8,6).scale(.012,.024,.009).translate(0,.019,0);
      const flowerEnds=[[-.131,.634,-.019],[.093,.544,.027],[.148,.462,-.062]];
      for(const [i,[x,y,z]] of flowerEnds.entries()){
        const controls=[[0,.169,0],[x*.20,.313,z*.16],[x*.52,y-.105,z*.65],[x,y,z]];
        stems.push([new T.TubeGeometry(new T.CatmullRomCurve3(controls.map(v=>new T.Vector3(...v))),
          11,.0046,5,false),0x677851]);
        for(const side of [-1,1]){
          plants.push([leaf.clone().rotateZ(side*.85).rotateX(side*.44).translate(x*.62,y-.102,z*.49),0x799269]);
          for(let k=0;k<4;k++){
            const a=(k+side*.33)*Math.PI*.5;
            plants.push([petal.clone().rotateX(side*.80).rotateZ(a).translate(x,y,z+side*.010),
              [0xad647c,0xc78091,0xd499a3][i]]);
          }
        }
        plants.push([new T.SphereGeometry(.012,8,5).translate(x,y,z+.014),0xe8ad97]);
      }
      K.merge([...stems,...plants],K.vcol({roughness:.88,emissive:0x70566b,emissiveIntensity:.44}),
        {parent:ike,cast:false}).name='Três ramos de ikebana com folhas e flores';
      const amber=new T.Color(0xf18269),blue=new T.Color(0x659adf);
      const paper=K.canvasTex(128,128,(ctx,w,h)=>{
        ctx.fillStyle='#e9c7b4';ctx.fillRect(0,0,w,h);
        for(let j=0;j<12;j++){
          const y=j*h/11;
          ctx.fillStyle='rgba(119,76,90,.30)';ctx.fillRect(0,y,w,1.6);
        }
        ctx.fillStyle='rgba(162,103,112,.37)';
        for(let i=0;i<7;i++)ctx.fillRect(i*w/6,0,1.1,h);
      });
      const basePaper=K.texMat(paper,{color:0xffd6c8,emissiveMap:paper,emissive:amber,
        emissiveIntensity:1.36,roughness:.93,relief:.17});
      const activePaper=K.texMat(paper,{color:0xc1cbe4,emissiveMap:paper,emissive:blue,
        emissiveIntensity:1.86,roughness:.92,relief:.17});
      const bamboo=K.mat(0xbca27d,{roughness:.83,emissive:0x886d70,emissiveIntensity:.36});
      const nodeTint=K.mat(0x9c7d72,{roughness:.81,emissive:0x78616d,emissiveIntensity:.36});
      const ringTint=K.mat(0xba786f,{roughness:.72,emissive:0x8e5e67,emissiveIntensity:.49});
      const lanternProfile=[[0,0],[.109,0],[.126,.025],[.159,.079],[.185,.123],[.192,.172],
        [.194,.220],[.185,.266],[.166,.311],[.131,.365],[.105,.394],[0,.394]];
      const lanternShell=centeredLathe(lanternProfile,24),hanging=[];
      for(const side of [-1,1]){
        const post=K.group(cx+side*2.46,0,cz-.216);post.name='Poste de bambu com braço e gancho da lanterna';
        K.lathe([[0,0],[.093,0],[.096,.025],[.068,.038],[.045,.072],[.034,.208],[.031,2.31],
          [.028,2.386],[0,2.386]],bamboo,0,0,0,{parent:post},18).name='Bambu com base alargada';
        for(const y of [.23,.551,.875,1.201,1.524,1.849,2.185,2.372]){
          K.torus(.033,.0045,nodeTint,0,y,0,{parent:post,rx:Math.PI/2,cast:false},6,14)
            .name='Nó de bambu em relevo';
        }
        const suspension=-side*.238;
        K.add(deckRod([0,2.342,0],[suspension,2.383,.036],.021),bamboo,
          0,0,0,{parent:post,cast:false}).name='Braço horizontal que sustenta o chōchin';
        K.add(deckRod([0,2.130,0],[suspension*.72,2.35,.026],.014),nodeTint,
          0,0,0,{parent:post,cast:false}).name='Escora diagonal do braço';
        const pivot=K.group(suspension,2.372,.037,0,post);
        pivot.name='Chōchin suspenso com nervuras';
        K.add(deckRod([0,0,0],[0,-.131,0],.0055),rope,
          0,0,0,{parent:pivot,cast:false}).name='Cordão vertical da lanterna';
        const skin=K.add(lanternShell,basePaper,0,-.515,0,{parent:pivot,cast:false});
        skin.name='Papel ondulado da lanterna';
        const ribs=[];
        for(const [r,h] of lanternProfile.slice(2,-2)){
          ribs.push([new T.TorusGeometry(r+.0005,.0026,4,24).rotateX(Math.PI/2)
            .translate(0,h-.515,0),0xcd8f89]);
        }
        K.merge(ribs,K.vcol({roughness:.82,emissive:0x865f71,emissiveIntensity:.59}),
          {parent:pivot,cast:false}).name='Nervuras horizontais da lanterna';
        for(const [y,r] of [[-.123,.112],[-.509,.118]]){
          K.lathe([[0,0],[r,0],[r*1.04,.009],[r*.988,.026],[0,.026]],lacquer,
            0,y,0,{parent:pivot,cast:false},20).name='Aro de madeira nas extremidades da lanterna';
          K.torus(r,.0036,ringTint,0,y+.019,0,{parent:pivot,rx:Math.PI/2,cast:false},5,20);
        }
        hanging.push({pivot,skin});
      }
      const usbHalo=K.halo(cx+.38,1.205,cz-.047,.64,0x77b6ff,.86);
      usbHalo.name='Halo do pendrive ativado';
      const idleDrive=driveCase.material,idleIndicator=driveIndicator.material;
      const markedDrive=K.mat(0x527ab9,{roughness:.35,metalness:.15,emissive:0x4f83d8,emissiveIntensity:1.62});
      const markedIndicator=K.glow(0x9ed8ff,1.41);
      const serviceLight=K.plight(cx,2.0,cz+.20,0xffb890,1.10,5);
      let pending=0;
      const serviceState=active=>{
        driveCase.material=active?markedDrive:idleDrive;
        driveIndicator.material=active?markedIndicator:idleIndicator;
        usbHalo.visible=active;usbHalo.scale.setScalar(1.28);
        for(const {pivot,skin} of hanging){
          skin.material=active?activePaper:basePaper;pivot.rotation.z=0;
        }
        serviceLight.color.set(active?0xb6caef:0xffb890);
      };
      serviceState(false);
      K.tell('sushi',live=>{
        const version=++pending;
        serviceState(true);
        if(live)K.anim(1.20,e=>{
          if(version!==pending)return;
          if(e>=1){serviceState(true);return;}
          usbHalo.scale.setScalar(1.28*(1+.22*Math.sin(e*21)*(1-e)));
          for(const [i,{pivot}] of hanging.entries()){
            pivot.rotation.z=.23*Math.sin(e*12)*(1-e)*(i===0?1:-1);
          }
        });
      },()=>{++pending;serviceState(false);});
      [2.4, 3.3, 5.1, 6.0].forEach(x => K.slot(x, cz + 1.2, x, cz, 'bar'));
      // Vaso esmaltado com uma coroa de folhas e orquídeas em hastes arqueadas.
      {
        const plant=K.group(7.4,0,-8.5,R()*6);plant.name='Orquídeas no vaso do Sushi';
        const ceramic=K.mat(0x243d63,{roughness:.28,metalness:.11,emissive:0x34344c,emissiveIntensity:.42});
        const leafMaterial=K.vcol({side:T.DoubleSide,roughness:.59,emissive:0x435946,emissiveIntensity:.28});
        const bloomMaterial=K.mat(0xe9d5cb,{roughness:.81,emissive:0xb88887,emissiveIntensity:.35});
        const lipMaterial=K.mat(0xca7e8c,{roughness:.66,emissive:0xad687f,emissiveIntensity:.41});
        K.lathe([[0,0],[.191,0],[.205,.015],[.197,.040],[.199,.172],[.236,.342],[.255,.486],
          [.261,.527],[.251,.542],[.230,.544],[.219,.529],[.215,.489],[.197,.139],[0,.062]],
          ceramic,0,0,0,{parent:plant,cast:false},26).name='Vaso esmaltado com parede interna';
        K.torus(.197,.007,goldLine,0,.046,0,{parent:plant,rx:Math.PI/2,cast:false},5,21)
          .name='Friso no pé do vaso';
        K.cyl(.226,.209,.027,M.soil,0,.489,0,{parent:plant,cast:false},22).name='Substrato abaixo da borda';
        const gravel=[];
        for(let i=0;i<23;i++){
          const a=i*2.39996,r=.210*Math.sqrt((i+.24)/23);
          gravel.push([r*Math.cos(a),.508,r*Math.sin(a),a,.66+.27*Math.sin(.9+i)]);
        }
        K.inst(new T.IcosahedronGeometry(.025,0),K.mat(0x7f665b,{roughness:.94}),gravel,
          {parent:plant,cast:false}).name='Casca de pinus e pedrisco no vaso';
        const leaves=[],ribs=[],stems=[],flowers=[],throats=[];
        const baseStem=K.vcol({roughness:.80,emissive:0x555642,emissiveIntensity:.24});
        const leafBlade=new T.PlaneGeometry(1,1,8,4);
        for(let i=0;i<8;i++){
          const a=i*2.39996,x=.12+.038*(i%3),length=.49+.040*(i%4);
          const shape=leafBlade.clone(),pos=shape.attributes.position,uv=shape.attributes.uv;
          for(let j=0;j<pos.count;j++){
            const t=uv.getX(j),v=2*uv.getY(j)-1;
            const radius=.05+length*.81*t,spread=v*.067*Math.sin(t*Math.PI)**.68;
            const y=.50+Math.sin(t*2.30)*x+.128*t-.022*v*v*Math.sin(t*Math.PI);
            pos.setXYZ(j,radius*Math.cos(a)-spread*Math.sin(a),y,radius*Math.sin(a)+spread*Math.cos(a));
          }
          shape.computeVertexNormals();leaves.push([shape,i%2?0x4c7154:0x647f59]);
          const tend=new T.CatmullRomCurve3(Array.from({length:9},(_,j)=>{
            const t=j/8,radius=.05+length*.81*t;
            return new T.Vector3(radius*Math.cos(a),.503+Math.sin(t*2.30)*x+.128*t,radius*Math.sin(a));
          }));
          ribs.push([new T.TubeGeometry(tend,8,.0034,4,false),0x7b9169]);
        }
        for(let i=0;i<5;i++){
          const a=i*2.39996+R()*.31,r=.19+R()*.17,height=.57+R()*.44,turn=.04+R()*.13;
          const stem=new T.CatmullRomCurve3([[.054*Math.cos(a),.489,.054*Math.sin(a)],
            [.063*Math.cos(a),.54+height*.44,.063*Math.sin(a)],[r*.73*Math.cos(a),.54+height*.86,r*.73*Math.sin(a)],
            [r*Math.cos(a+turn),.54+height,r*Math.sin(a+turn)]].map(p=>new T.Vector3(...p)));
          stems.push([new T.TubeGeometry(stem,12,.006,5,false),i%2?0x67734c:0x7b8053]);
          for(const [k,s] of [.72,.89,1].entries()){
            const at=stem.getPointAt(s),yaw=-a-.1+turn*k;
            const stalkEnd=at.clone().add(new T.Vector3(Math.cos(a)*.057,.018,Math.sin(a)*.057));
            stems.push([deckRod(at.toArray(),stalkEnd.toArray(),.0034),0x737850]);
            const facing=new T.Vector3(Math.sin(yaw),0,Math.cos(yaw));
            const wing=new T.Vector3(Math.cos(yaw),0,-Math.sin(yaw));
            for(let j=0;j<5;j++){
              const turn=(j/5)*2*Math.PI;
              const petal=stalkEnd.clone().addScaledVector(wing,.023*Math.sin(turn));
              petal.y+=.023*Math.cos(turn);
              flowers.push([...petal.toArray(),yaw,[.95,1.08,.86],.25,turn]);
            }
            const center=stalkEnd.clone().addScaledVector(facing,.012);
            throats.push([...center.toArray(),yaw,[.76,1,.74],.20,.10]);
          }
        }
        leafBlade.dispose();
        K.merge(leaves,leafMaterial,{parent:plant,cast:false}).name='Oito folhas recurvadas com nervura';
        K.merge([...ribs,...stems],baseStem,{parent:plant,cast:false}).name='Nervuras, cinco hastes e pedicelos';
        K.inst(new T.SphereGeometry(1,7,5).scale(.021,.039,.009),bloomMaterial,flowers,
          {parent:plant,cast:false}).name='Pétalas das quinze flores';
        K.inst(new T.SphereGeometry(1,7,5).scale(.014,.017,.012),lipMaterial,throats,
          {parent:plant,cast:false}).name='Lábios rosados das quinze orquídeas';
        K.colR(7.4,-8.5,.3);
      }
    }

    // ------------------------------------------------------------ pista central: rosa dos ventos marchetada
    {
      const compass=K.group(0.4,0.014,0.6);
      compass.name='Rosa dos ventos marchetada';
      const woods=[K.mat(0x2f3949,{roughness:0.58}),K.mat(0xd3b17a,{roughness:0.61})];
      for(let i=0;i<16;i++){
        const a=i*Math.PI/8,length=i%4===0?2.27:i%2===0?1.58:0.98;
        const points=[[0,0,0],[-0.174,0,0.46],[0,0,length],[0.174,0,0.46]];
        const g=new T.BufferGeometry();
        g.setAttribute('position',new T.Float32BufferAttribute(points.flat(),3));
        g.setIndex([0,1,2,0,2,3]);g.computeVertexNormals();
        g.addGroup(0,3,i%2);g.addGroup(3,3,1-i%2);
        K.add(g,woods,0,0,0,{parent:compass,ry:a,cast:false});
      }
      for(const [r,width,mat] of [[2.46,0.059,woods[0]],[2.31,0.029,woods[1]],[0.17,0.043,goldLine]])
        K.add(new T.RingGeometry(r-width,r,64).rotateX(-Math.PI/2),mat,0,0.001,0,{parent:compass,cast:false});
      for (let i = 0; i < 4; i++) for (let j = 0; j < 4; j++) { const x = -1.4 + i * 1.2, z = -1.2 + j * 1.2; if (Math.hypot(x - 0.4, z - 0.6) < 2.4) K.slot(x, z, 0.4, 0.6, 'dance'); }
      // Cordões suspensos com ganchos, luminárias pendentes e postes flangeados.
      const garlands=K.group();garlands.name='Iluminação suspensa da pista do convés';
      const luminaireHardware=K.mat(0x9b8d9a,{metalness:.54,roughness:.38,
        emissive:0x876575,emissiveIntensity:.31});
      const fixtureBody=K.mat(0x4c4859,{metalness:.39,roughness:.52,
        emissive:0x5e4b60,emissiveIntensity:.36});
      const cableMaterial=K.mat(0x393643,{roughness:.87,emissive:0x6a4a58,emissiveIntensity:.38});
      const lensMat=K.glow(0xffcf9c,2.20);
      const nipples=[],sockets=[],globes=[],gaskets=[],screws=[];
      const wallAnchor=[],wallEyes=[],postAnchor=[];
      for(const [ax,bx] of [[-9,-10.5],[-3,-6.5],[3,3],[9,9]]){
        const a=new T.Vector3(ax,Y1-.25,-8.10),b=new T.Vector3(bx,2.397,4.05);
        const sample=(t)=>new T.Vector3().lerpVectors(a,b,t).add(new T.Vector3(0,-.60*Math.sin(Math.PI*t),0));
        const suspended=new T.CatmullRomCurve3(Array.from({length:33},(_,i)=>sample(i/32)));
        K.add(new T.TubeGeometry(suspended,36,.008,5,false),cableMaterial,0,0,0,
          {parent:garlands,cast:false}).name='Cabo de alimentação em curva suspensa';
        wallAnchor.push([a.x,a.y+.028,a.z-.062]);
        wallEyes.push([a.x,a.y,a.z-.024]);
        postAnchor.push([b.x,b.y,b.z]);
        for(let i=1;i<14;i++){
          const {x,y,z}=sample(i/14);
          nipples.push([x,y-.009,z]);
          gaskets.push([x,y-.034,z]);
          sockets.push([x,y-.058,z]);
          globes.push([x,y-.081,z]);
        }
        const support=K.group(bx,0,4.05,0,garlands);support.name='Poste aparafusado do cordão';
        K.lathe([[0,0],[.122,0],[.125,.019],[.116,.032],[.073,.049],[.061,.126],
          [.052,.218],[.038,.243],[.034,2.322],[.040,2.350],[.047,2.382],[.046,2.425],
          [.034,2.452],[0,2.459]],luminaireHardware,0,0,0,{parent:support,cast:false},14)
          .name='Haste torneada com pé e remate';
        K.inst(new T.TorusGeometry(.048,.008,5,12).rotateX(Math.PI/2),fixtureBody,
          [[0,.180,0],[0,2.366,0]],{parent:support,cast:false}).name='Colares do poste da pista';
        for(let i=0;i<4;i++){
          const angle=Math.PI/4+i*Math.PI/2;
          screws.push([bx+.094*Math.sin(angle),.031,4.05+.094*Math.cos(angle),angle]);
        }
        K.colR(bx,4.05,.08);
      }
      K.inst(deckPart(.124,.090,.083,.019),luminaireHardware,wallAnchor,{parent:garlands,cast:false})
        .name='Quatro chapas de ancoragem sob a laje do flybridge';
      K.inst(new T.TorusGeometry(.024,.006,6,12).rotateX(Math.PI/2),luminaireHardware,wallEyes,
        {parent:garlands,cast:false}).name='Olhais soldados às chapas sob a laje';
      K.inst(new T.TorusGeometry(.046,.0081,6,12).rotateY(Math.PI/2),luminaireHardware,postAnchor,
        {parent:garlands,cast:false}).name='Olhais nas extremidades dos cabos';
      K.inst(new T.CylinderGeometry(.008,.012,.030,7),fixtureBody,nipples,{parent:garlands,cast:false})
        .name='Cinquenta e dois pendentes presos ao cabo';
      K.inst(new T.CylinderGeometry(.031,.029,.027,9),fixtureBody,sockets,{parent:garlands,cast:false})
        .name='Soquetes das cinquenta e duas lâmpadas';
      K.inst(new T.CylinderGeometry(.021,.024,.020,9),luminaireHardware,gaskets,{parent:garlands,cast:false})
        .name='Anéis serrilhados dos soquetes';
      K.inst(new T.LatheGeometry([[.027,.023],[.028,.005],[.044,-.021],[.043,-.044],
        [.025,-.068],[0,-.076]].map(([r,y])=>new T.Vector2(r,y)).reverse(),11),lensMat,globes,
        {parent:garlands,cast:false}).name='Lâmpadas de vidro âmbar em gota';
      K.inst(new T.CylinderGeometry(.013,.013,.012,6),luminaireHardware,screws,{parent:garlands,cast:false})
        .name='Parafusos dos postes da pista';
      K.plight(0.4, 3.0, 0.6, 0xffc890, 1.4, 9);
      K.pool(0.4, 0.6, 3.2, 0xffb070, 0.32);
    }

    // Mesas de convés com tampo encaixado, pé flangeado e louça vazada.
    const cockpitGlass=(points,segments=18)=>new T.LatheGeometry(points.map(([r,y])=>new T.Vector2(r,y)),segments);
    const cocktailTray=cockpitGlass([[0,-.018],[.936,-.018],[.983,-.011],[1,0],[.987,.014],
      [.962,.024],[0,.024]],32);
    const tableFlange=cockpitGlass([[0,0],[.214,0],[.216,.019],[.204,.027],[.173,.042],
      [.073,.057],[.057,.083],[0,.083]],24);
    const cocktailGlass=cockpitGlass([[0,0],[.047,0],[.049,.004],[.043,.009],[.011,.014],[.008,.034],
      [.008,.076],[.013,.086],[.031,.093],[.051,.116],[.061,.147],[.059,.151],[.055,.148],
      [.048,.122],[.028,.101],[.011,.093],[0,.093]],20);
    const cocktailFill=cockpitGlass([[0,.095],[.011,.095],[.032,.106],[.044,.118],[.049,.130],
      [.047,.132],[0,.132]],16);
    const cocktailCup=new T.MeshPhysicalMaterial({color:0xc7dadc,transparent:true,opacity:.48,
      roughness:.085,metalness:.15,side:T.DoubleSide,depthWrite:false,envMapIntensity:.89});
    const aperitif=K.mat(0xd18f57,{roughness:.29,transparent:true,opacity:.84,depthWrite:false,
      emissive:0xbb7862,emissiveIntensity:.31});
    const vaseForm=cockpitGlass([[0,0],[.038,0],[.053,.028],[.053,.061],[.042,.093],[.026,.109],
      [.026,.125],[.023,.129],[.019,.126],[.019,.107],[.025,.098],[.036,.074],[.032,.028],[0,.018]],14);
    const vasePorcelain=K.mat(0xd2c0b1,{roughness:.29,metalness:.08,emissive:0xa18c85,emissiveIntensity:.23});
    const petalForm=new T.SphereGeometry(1,6,4).scale(.024,.009,.031);
    const waxForm=cockpitGlass([[0,0],[.033,0],[.035,.076],[.032,.091],[.029,.093],[.024,.086],
      [.017,.081],[0,.081]],14);
    const waxJar=cockpitGlass([[0,0],[.039,0],[.042,.008],[.043,.101],[.039,.105],[.036,.102],
      [.036,.013],[0,.007]],16);
    const tableMetal=K.mat(0xa2a0aa,{roughness:.35,metalness:.65,emissive:0x817083,emissiveIntensity:.22});
    const cocktailFlowers=(parent,x,y,z,color,height)=>{
      const group=K.group(x,y,z,0,parent);group.name='Arranjo floral em vaso de porcelana';
      group.scale.y=height;
      K.add(vaseForm,vasePorcelain,0,0,0,{parent:group,cast:false}).name='Vaso aberto de porcelana';
      const branches=[],petals=[],pollen=[];
      for(let i=0;i<5;i++){
        const a=i*2.39996, r=.029+.012*(i%3),h=.169+.020*(i%3),dx=r*Math.cos(a),dz=r*Math.sin(a);
        branches.push([deckRod([.008*Math.cos(a),.032,.008*Math.sin(a)],[dx,h,dz],.0027),0x677553]);
        pollen.push([dx,h+.008,dz]);
        for(let k=0;k<5;k++){
          const b=a+k*2*Math.PI/5;
          petals.push([dx+.018*Math.cos(b),h+.004,dz+.018*Math.sin(b),Math.PI/2-b,[.65,1,.84],0,.16]);
        }
      }
      K.merge(branches,K.vcol({roughness:.85}),{parent:group,cast:false})
        .name='Cinco hastes do arranjo';
      K.inst(petalForm,K.mat(color,{roughness:.83}),petals,{parent:group,cast:false})
        .name='Pétalas com borda levantada';
      K.inst(new T.SphereGeometry(.009,7,4),K.mat(0xd7ab74),pollen,{parent:group,cast:false})
        .name='Miolos das flores';
    };
    const dressCocktailTable=(table,x,z,yTop,color,high)=>{
      const y=yTop+.026;
      cocktailFlowers(table,high?-.138:-.315,y,high?-.017:.122,color,high?1:.72);
      const places=high?[[.058,.248],[.235,-.109],[-.180,-.178]]:[[.302,.202],[.306,-.197]];
      const glasses=K.group(0,y,0,0,table);glasses.name='Taças de aperitivo';
      for(const [gx,gz] of places){
        K.add(cocktailGlass,cocktailCup,gx,0,gz,{parent:glasses,cast:false}).name='Taça de haste com bojo aberto';
        K.add(cocktailFill,aperitif,gx,.001,gz,{parent:glasses,cast:false}).name='Menisco do aperitivo dentro da taça';
      }
      if(high){
        const taper=K.group(.109,y,.026,0,table);taper.name='Votiva de vidro com pavio';
        K.add(waxJar,cocktailCup,0,0,0,{parent:taper,cast:false}).name='Copo vazado da votiva';
        K.add(waxForm,M.candle,0,.008,0,{parent:taper,cast:false}).name='Cera com depressão em volta do pavio';
        K.cyl(.0035,.0043,.014,rubber,0,.095,0,{parent:taper,cast:false},5).name='Pavio';
        K.flame(x+.109,y+.110,z+.026,.015,0xffad64);
      }
    };
    const deckTable=(x,z,r,y,flower,high)=>{
      const table=K.group(x,0,z);table.name=high?'Mesa alta de coquetel':'Mesa de mármore sob o guarda-sol';
      if(high){
        K.add(cocktailTray,marble,0,y,0,{parent:table,s:[r,1,r]}).name='Tampo de mármore com borda boleada';
      }else{
        K.add(cockpitGlass([[.051,-.022],[.477,-.022],[.493,-.014],[.5,0],[.493,.015],
          [.479,.024],[.051,.024]],32),marble,0,y,0,{parent:table}).name='Tampo de mármore furado para o mastro';
        K.add(cockpitGlass([[.041,-.026],[.047,-.026],[.053,-.017],[.063,-.017],
          [.066,.004],[.059,.013],[.049,.013],[.049,-.026]],14),goldLine,0,y+.019,0,
          {parent:table,cast:false}).name='Ilhós de latão em volta do mastro';
      }
      K.add(cockpitGlass([[.013,-.025],[r-.011,-.025],[r-.004,-.016],[r-.007,-.010],
        [r-.018,-.009]],32),goldLine,0,y-.005,0,{parent:table,cast:false}).name='Friso metálico sob o tampo';
      K.add(tableFlange,tableMetal,0,.003,0,{parent:table}).name='Pé em disco com colar inferior';
      const shaft=cockpitGlass([[.059,.050],[.059,.074],[.049,.102],[.041,.155],[.040,y-.194],
        [.046,y-.133],[.076,y-.083],[.093,y-.053],[.086,y-.033],[.059,y-.028]],18);
      K.add(shaft,tableMetal,0,0,0,{parent:table}).name='Coluna de inox assentada no pé';
      const feet=[];
      for(let i=0;i<6;i++){
        const a=i*Math.PI/3;
        feet.push([.183*Math.sin(a),.022,.183*Math.cos(a),a]);
      }
      K.inst(new T.CylinderGeometry(.012,.012,.010,6),chrome,feet,{parent:table,cast:false})
        .name='Seis prisioneiros do pé';
      dressCocktailTable(table,x,z,y,flower,high);
      K.colR(x,z,r*.8);
      return table;
    };
    for(const [x,z,n] of [[-8.4,.4,4],[-8.8,3.0,3],[-5.6,2.8,4],[4.4,3.4,4],[4.6,-2.4,3],[-4.6,-1.6,3],[7.4,-2.2,3]]){
      deckTable(x,z,.4,1.05,R()<.5?0xff5d8f:0xf6f3ec,true);
      K.ringSlots(x,z,n,.4+.3,'talk');
    }
    // conversa solta pelo deck
    [[-10.0, -0.6], [-6.4, 0.6], [-2.6, 3.6], [1.6, 3.4], [6.2, 4.0], [8.8, 2.9], [-1.0, -3.4], [1.2, -3.0], [-9.4, 7.6], [-6.4, -8.4], [-2.6, -8.4], [2.6, -8.4], [6.0, -8.4], [10.0, 6.4], [2.6, 8.5]].forEach(([x, z]) => K.slot(x, z, x + (R() - 0.5), z + (R() - 0.5), 'talk'));
    // vista: gente encostada no guarda-corpo olhando o porto
    [[-11.9, 2.2], [-11.9, -0.8], [11.9, 5.0], [11.9, -3.2], [-12.0, 8.8], [-7.6, 8.9], [6.0, 8.9], [9.6, 8.9]].forEach(([x, z]) => K.slot(x, z, x + (x < -11 ? -3 : x > 11 ? 3 : 0), z + (Math.abs(x) > 11 ? 0 : 3), 'view'));
    // selfie com o pôr do sol
    K.slot(-5.0, 4.0, -5.0, 9, 'selfie'); K.slot(10.6, 7.8, 10.6, 12, 'selfie');

    // Cadeiras de convés com estrutura dobrada, braços e assento costurado.
    const deckChair=()=>{
      const legs=[],arms=[],seams=[],slings=[];
      for(const side of [-1,1]){
        const x=.211*side;
        const legPath=new T.CatmullRomCurve3([[x,.022,-.222],[x,.327,-.202],[x,.455,-.174],
          [x,.471,.186],[x,.355,.212],[x,.022,.235]].map(v=>new T.Vector3(...v)));
        legs.push([new T.TubeGeometry(legPath,12,.019,7,false),0x9596a4]);
        legs.push([deckRod([x,.442,-.179],[x,.912,-.253],.016),0xa8a2ac]);
        const armPath=new T.CatmullRomCurve3([[x,.629,-.215],[x,.644,-.069],[x,.641,.135],
          [x,.602,.177],[x,.473,.153]].map(v=>new T.Vector3(...v)));
        arms.push([new T.TubeGeometry(armPath,10,.018,7,false),0xa2a2a9]);
        arms.push([deckPart(.049,.033,.247,.015).translate(x,.655,-.031),0xa4765b]);
        for(const z of [-.222,.235])legs.push([new T.CylinderGeometry(.030,.033,.029,8)
          .translate(x,.018,z),0x565362]);
      }
      legs.push([deckRod([-.208,.484,.182],[.208,.484,.182],.017),0x9899a5],
        [deckRod([-.212,.912,-.255],[.212,.912,-.255],.017),0x9899a5],
        [deckRod([-.208,.458,-.181],[.208,.458,-.181],.016),0x9996a2]);
      for(let i=0;i<12;i++){
        const y=.518+i*.031,z=-.176-(y-.50)*.161;
        slings.push([deckPart(.375,.019,.014,.005).translate(0,y,z),i%2?0xdac1ac:0xd7b9a6]);
      }
      for(let i=0;i<9;i++){
        const x=(i-4)*.044;
        slings.push([deckPart(.016,.419,.012,.004).rotateX(-.160).translate(x,.705,-.207),
          i%2?0xd1b4a3:0xdfc8b7]);
      }
      for(const side of [-1,1]){
        seams.push([deckRod([side*.167,.483,-.160],[side*.167,.484,.169],.005),0xc2a193]);
      }
      seams.push([deckRod([-.166,.485,.175],[.166,.485,.175],.005),0xc2a193]);
      return{frame:K.juntar([...legs,...arms]),weave:K.juntar(slings),seams:K.juntar(seams),
        pad:deckPart(.388,.056,.382,.041)};
    };
    // Guarda-sol de boreste com corrediça articulada e oito gomos de lona.
    {
      const cx=7.0,cz=.8;
      deckTable(cx,cz,.5,.74,0xf2c14e,false);
      const chairMaterial=K.vcol({metalness:.48,roughness:.41,emissive:0x847283,emissiveIntensity:.27});
      const bindings=K.vcol({roughness:.84,emissive:0x9d7c79,emissiveIntensity:.29});
      const seatMaterial=K.mat(0xe7d2bd,{roughness:.82,emissive:0xc3968d,emissiveIntensity:.28});
      const chairs=deckChair();
      for(const [x,z,yaw] of [[cx-.9,cz-.2,Math.PI/2-.2],[cx+.2,cz-.95,.1]]){
        const chair=K.group(x,0,z,yaw);chair.name='Cadeira náutica do guarda-sol';
        K.add(chairs.frame,chairMaterial,0,0,0,{parent:chair}).name='Estrutura tubular e apoios em teca';
        K.add(chairs.weave,bindings,0,0,0,{parent:chair,cast:false}).name='Encosto tramado com frestas reais';
        K.add(chairs.pad,seatMaterial,0,.461,.012,{parent:chair}).name='Assento estofado de convés';
        K.add(chairs.seams,bindings,0,0,0,{parent:chair,cast:false}).name='Vivo costurado no assento';
        K.slot(x,z,cx,cz,'sit');
      }
      const mount=K.group(cx,0,cz);mount.name='Mastro fixo do guarda-sol';
      const mastMetal=K.mat(0xb3a6ad,{roughness:.33,metalness:.66,emissive:0x927584,emissiveIntensity:.34});
      const hubMetal=K.mat(0xb59772,{roughness:.38,metalness:.54,emissive:0xa48574,emissiveIntensity:.31});
      K.lathe([[.044,.061],[.054,.061],[.048,.094],[.042,.191],[.041,.69],[.043,.736],
        [.043,1.991],[.046,2.022],[.046,2.073],[.041,2.091],[.033,2.091],[.033,1.931]],
        mastMetal,0,0,0,{parent:mount,cast:false},18).name='Haste fixa com boca tubular';
      K.add(deckPart(.094,.161,.073,.020),mastMetal,.044,1.175,0,{parent:mount,cast:false})
        .name='Caixa do guincho manual do guarda-sol';
      K.add(deckRod([.075,1.21,0],[.131,1.21,0],.011),hubMetal,0,0,0,{parent:mount,cast:false})
        .name='Eixo externo da manivela';
      K.add(deckRod([.128,1.209,0],[.129,1.158,.041],.009),hubMetal,0,0,0,{parent:mount,cast:false})
        .name='Braço da manivela';
      K.add(deckRod([.128,1.158,.041],[.176,1.158,.041],.013),rubber,0,0,0,{parent:mount,cast:false})
        .name='Empunhadura da manivela';

      const canopy=K.group(cx,2.45,cz);canopy.name='Guarda-sol de boreste';
      const hubY=.280,hubR=.061,ribLength=1.705,linkLength=.901,anchorR=.066;
      const fabricWeave=K.canvasTex(96,96,(c,w,h)=>{
        c.fillStyle='#ded6d2';c.fillRect(0,0,w,h);
        for(let i=0;i<w;i+=4){
          c.fillStyle=i%8?'rgba(128,106,133,.17)':'rgba(255,251,243,.32)';
          c.fillRect(i,0,1,h);
        }
        for(let i=0;i<h;i+=4){
          c.fillStyle=i%8?'rgba(141,117,128,.17)':'rgba(255,252,242,.23)';
          c.fillRect(0,i,w,1);
        }
      },[6,10]);
      const clothColors=[K.texMat(fabricWeave,{color:0xf3dec2,side:T.DoubleSide,roughness:.89,
        emissive:0xb48b83,emissiveIntensity:.23,relief:.27}),
        K.texMat(fabricWeave,{color:0x334966,side:T.DoubleSide,roughness:.93,
          emissive:0x615470,emissiveIntensity:.26,relief:.27})];
      const thread=K.mat(0xd4af91,{side:T.DoubleSide,roughness:.85,emissive:0xb99487,emissiveIntensity:.31});
      const fabric=new T.BufferGeometry(),trim=new T.BufferGeometry();
      const rows=9,cols=10,panels=8,panelAngle=2*Math.PI/panels;
      const fabricPos=new T.BufferAttribute(new Float32Array(panels*rows*cols*3),3).setUsage(T.DynamicDrawUsage);
      const trimPos=new T.BufferAttribute(new Float32Array(panels*(rows+cols)*2*3),3).setUsage(T.DynamicDrawUsage);
      const indices=[],trimIndex=[],uv=[];
      const quad=(index,a,b,c,d)=>index.push(a,c,b,a,d,c);
      for(let panel=0;panel<panels;panel++){
        const offset=panel*rows*cols,start=indices.length;
        for(let i=0;i<rows;i++)for(let j=0;j<cols;j++){
          uv.push(j/(cols-1),i/(rows-1));
          const k=offset+i*cols+j;
          if(i<rows-1&&j<cols-1)quad(indices,k,k+cols,k+cols+1,k+1);
        }
        fabric.addGroup(start,indices.length-start,panel%2);
        const trimOffset=2*panel*(rows+cols);
        for(let i=0;i<rows-1;i++){
          const k=trimOffset+2*i;quad(trimIndex,k,k+2,k+3,k+1);
        }
        for(let j=0;j<cols-1;j++){
          const k=trimOffset+2*(rows+j);quad(trimIndex,k,k+1,k+3,k+2);
        }
      }
      fabric.setAttribute('position',fabricPos);
      fabric.setAttribute('uv',new T.Float32BufferAttribute(uv,2));
      fabric.setIndex(indices);
      trim.setAttribute('position',trimPos);
      trim.setIndex(trimIndex);
      for(const g of [fabric,trim]){
        g.boundingSphere=new T.Sphere(new T.Vector3(0,-.42,0),2.07);
        g.boundingBox=new T.Box3(new T.Vector3(-1.78,-1.53,-1.78),new T.Vector3(1.78,.42,1.78));
      }
      K.add(fabric,clothColors,0,0,0,{parent:canopy}).name='Lona articulada do guarda-sol';
      K.add(trim,thread,0,0,0,{parent:canopy,cast:false}).name='Bainhas e costuras que acompanham os gomos';

      K.lathe([[.030,-.638],[.031,-.605],[.031,.205],[.034,.235],[.034,.306],[0,.306]],
        mastMetal,0,0,0,{parent:canopy,cast:false},14).name='Tubo telescópico da junção superior';
      K.lathe([[.027,.219],[.068,.219],[.079,.239],[.081,.287],[.063,.312],[.056,.346],
        [.037,.359],[0,.359]],hubMetal,0,0,0,{parent:canopy,cast:false},16)
        .name='Cubo de oito dobradiças e remate do guarda-sol';
      const slider=K.group(0,0,0,0,canopy);slider.name='Corrediça anular do guarda-sol';
      K.lathe([[.041,-.057],[.057,-.057],[.071,-.043],[.078,-.025],[.077,.027],[.069,.042],
        [.049,.062],[.041,.060],[.041,-.057]],hubMetal,0,0,0,{parent:slider,cast:false},18)
        .name='Anel de curso com batentes superiores';
      const lowerPins=[],ribs=[];
      const ribBend=s=>.062*Math.sin(Math.PI*s);
      const barPath=new T.CatmullRomCurve3(Array.from({length:8},(_,i)=>{
        const s=i/7;return new T.Vector3(ribLength*s,ribBend(s),0);
      }));
      const ribShape=new T.TubeGeometry(barPath,12,.013,6,false);
      const braceShape=new T.CylinderGeometry(.011,.015,1,7);
      const pinShape=new T.CylinderGeometry(.013,.013,.043,8).rotateX(Math.PI/2);
      for(let i=0;i<panels;i++){
        const a=i*panelAngle,ray=K.group(0,0,0,-a,canopy);
        ray.name='Raio articulado '+(i+1);
        const bar=K.group(hubR,hubY,0,0,ray);bar.name='Pivô e vareta de comprimento fixo';
        K.add(ribShape,mastMetal,0,0,0,{parent:bar,cast:false}).name='Vareta de alumínio arqueada';
        K.add(deckPart(.072,.031,.044,.014),hubMetal,ribLength-.019,0,0,
          {parent:bar,cast:false}).name='Terminal preso na barra da lona';
        K.add(pinShape,hubMetal,0,0,0,{parent:bar,cast:false}).name='Eixo da cabeça da vareta';
        K.add(pinShape,hubMetal,ribLength*.50,ribBend(.50),0,{parent:bar,cast:false})
          .name='Pino da escora no meio da vareta';
        const brace=K.add(braceShape,mastMetal,0,0,0,{parent:ray,cast:false});
        brace.name='Escora articulada da corrediça';
        lowerPins.push([anchorR*Math.cos(a),0,anchorR*Math.sin(a),-a]);
        ribs.push({bar,brace});
      }
      K.inst(pinShape,hubMetal,lowerPins,{parent:slider,cast:false}).name='Oito pinos da corrediça';
      const up=new T.Vector3(0,1,0),link=new T.Vector3();
      let travel=0,animation=0;
      const setCan=u=>{
        travel=u;
        canopy.position.y=2.45-.074*u;
        const angle=T.MathUtils.lerp(1.327,.136,u)-Math.PI/2,c=Math.cos(angle),s=Math.sin(angle);
        const at=(t,v,panel,offset)=>{
          const span=ribLength*t,bow=ribBend(t);
          const fold=Math.sin(Math.PI*v)**2;
          const radius=hubR+span*c-bow*s-u*t*fold*.142;
          const y=hubY+span*s+bow*c+.017-u*.042*t*fold-(1-u)*.046*t*t*fold+offset;
          const a=(panel+v)*panelAngle;
          return [radius*Math.cos(a),y,radius*Math.sin(a)];
        };
        let p=0,q=0;
        for(let panel=0;panel<panels;panel++){
          for(let i=0;i<rows;i++){
            const t=i/(rows-1);
            for(let j=0;j<cols;j++)fabricPos.setXYZ(p++,...at(t,j/(cols-1),panel,0));
            const width=.019+.014*(1-t);
            trimPos.setXYZ(q++,...at(t,0,panel,.004));
            trimPos.setXYZ(q++,...at(t,width,panel,.004));
          }
          for(let j=0;j<cols;j++){
            const v=j/(cols-1);
            trimPos.setXYZ(q++,...at(.984,v,panel,.005));
            trimPos.setXYZ(q++,...at(1,v,panel,.005));
          }
        }
        for(const [geo,attr] of [[fabric,fabricPos],[trim,trimPos]]){
          attr.needsUpdate=true;geo.computeVertexNormals();
        }
        const jointX=hubR+ribLength*.5*c-ribBend(.5)*s;
        const jointY=hubY+ribLength*.5*s+ribBend(.5)*c;
        const fall=Math.sqrt(linkLength*linkLength-(jointX-anchorR)**2);
        slider.position.y=jointY-fall;
        link.set(jointX-anchorR,fall,0).normalize();
        for(const {bar,brace} of ribs){
          bar.rotation.z=angle;
          brace.position.set((anchorR+jointX)*.5,(slider.position.y+jointY)*.5,0);
          brace.scale.y=linkLength;
          brace.quaternion.setFromUnitVectors(up,link);
        }
      };
      setCan(0);
      K.colR(cx,cz,.45);
      K.tell('guardasol',live=>{
        const current=++animation;
        if(!live){setCan(1);return;}
        const start=travel;
        K.anim(1.4,e=>{if(current===animation)setCan(T.MathUtils.lerp(start,1,e));});
      },()=>{animation++;setCan(0);});
    }

    // Mastro da popa com adriça, moitão e bandeira de tecido com bainhas.
    const flagGeo=(w,h)=>{
      const segments=20,geometry=new T.PlaneGeometry(w,h,segments,8).translate(w/2,0,0);
      const points=geometry.attributes.position;
      for(let i=0;i<points.count;i+=segments+1)points.setX(i,0);
      geometry.userData.p0=points.array.slice();
      return geometry;
    };
    const flags=[];
    K.tick((dt,t)=>{
      for(const flag of flags){
        const p=flag.geometry.attributes.position,rest=flag.geometry.userData.p0;
        const {w,ph}=flag.userData;
        for(let i=0;i<p.count;i++){
          const x=rest[i*3],y=rest[i*3+1],free=x/w,phase=x*7.1-t*5+ph;
          const wind=(Math.sin(phase+y*3.8)*.086+Math.sin(phase*1.71+t*.85+y*6)*.027)*free;
          const droop=free*free*.057-Math.sin(phase+y*2.1)*.012*free;
          p.setXYZ(i,x,y-droop,rest[i*3+2]+wind);
        }
        p.needsUpdate=true;
        flag.geometry.computeVertexNormals();
      }
    });
    {
      const px=11.9,pz=9.15,anchorX=.054,anchorZ=.014;
      const pole=K.group(px,0,pz);pole.name='Mastro da popa';pole.rotation.x=.35;
      const wood=K.vcol({roughness:.54,emissive:0x755567,emissiveIntensity:.33});
      const brass=K.mat(0xbba07b,{metalness:.62,roughness:.36,
        emissive:0xa08372,emissiveIntensity:.31});
      const outerPole=cockpitGlass([[0,0],[.055,0],[.054,.090],[.047,.194],[.041,.642],
        [.027,2.414],[.027,2.552],[.032,2.588],[.027,2.632],[0,2.632]],16);
      const colors=outerPole.attributes.position,tones=[];
      const woodA=new T.Color(0xae784e),woodB=new T.Color(0x905746),tone=new T.Color();
      for(let i=0;i<colors.count;i++){
        const a=Math.atan2(colors.getX(i),colors.getZ(i));
        tone.copy(woodA).lerp(woodB,.25+.19*Math.sin(a*11+colors.getY(i)*3.7));
        tones.push(tone.r,tone.g,tone.b);
      }
      outerPole.setAttribute('color',new T.Float32BufferAttribute(tones,3));
      K.add(outerPole,wood,0,0,0,{parent:pole,cast:false}).name='Haste de madeira com nervura longitudinal';
      K.lathe([[0,0],[.037,0],[.044,.018],[.037,.049],[.027,.071],[.012,.085],[0,.085]],
        brass,0,2.624,0,{parent:pole,cast:false},16).name='Ponteira de latão torneada';
      for(const [y,r] of [[.142,.046],[.223,.044],[2.482,.027],[2.550,.031]]){
        K.torus(r,.006,brass,0,y,0,{parent:pole,rx:Math.PI/2,cast:false},5,16)
          .name='Aro de fixação do mastro';
      }
      const foot=K.group(px,0,pz);foot.name='Sapata aparafusada do mastro da popa';
      K.add(deckPart(.292,.061,.272,.041),chrome,0,.028,0,
        {parent:foot,cast:false}).name='Flange horizontal fixa no convés';
      K.lathe([[0,0],[.123,0],[.126,.019],[.103,.047],[.079,.102],[.067,.135],[.052,.141],
        [.045,.132],[.046,.040]],brass,0,.038,0,
        {parent:pole,cast:false},16).name='Bucha inclinada em volta da base do mastro';
      const screws=[[-.099,.061,-.089],[-.099,.061,.089],[.099,.061,-.089],[.099,.061,.089]];
      K.inst(new T.CylinderGeometry(.015,.015,.014,6),chrome,screws,{parent:foot,cast:false})
        .name='Parafusos sextavados da sapata';
      const rigLine=[
        [anchorX,.235,anchorZ],
        [anchorX,2.496,anchorZ],
        [anchorX+.009,2.538,anchorZ-.016],
        [anchorX-.008,2.555,anchorZ-.032],
        [anchorX-.024,2.515,anchorZ-.039],
        [anchorX-.035,.235,anchorZ-.039],
      ];
      const adrica=K.merge(rigLine.slice(1).map((p,i)=>[deckRod(rigLine[i],p,.005),0xd1bc9b]),
        K.vcol({roughness:.86,emissive:0x9b7a78,emissiveIntensity:.34}),{parent:pole,cast:false});
      adrica.name='Adriça contínua entre o moitão e a amarra';
      K.add(deckPart(.057,.094,.061,.020),brass,.030,2.523,-.008,
        {parent:pole,cast:false}).name='Moitão superior da adriça';
      K.cyl(.027,.027,.013,chrome,.056,2.525,-.010,{parent:pole,rz:Math.PI/2,cast:false},12)
        .name='Roldana do moitão';
      K.add(deckPart(.087,.057,.038,.012),brass,.036,.224,-.014,
        {parent:pole,cast:false}).name='Cunho inferior da adriça';

      const flagHold=K.group(anchorX,2.2,anchorZ,-.60,pole);flagHold.name='Carro da bandeira';
      const flagTexture=pirate=>K.canvasTex(384,256,(g,w,h)=>{
        g.fillStyle=pirate?'#211e2b':'#d32647';g.fillRect(0,0,w,h);
        if(!pirate){
          g.fillStyle='#f4e8dc';g.fillRect(0,h/2,w,h/2);
        }else{
          g.strokeStyle='#be9359';g.lineWidth=2.4;
          g.beginPath();g.arc(w*.52,h*.51,85,0,2*Math.PI);g.stroke();
          g.fillStyle='#edb85d';
          g.beginPath();
          for(let i=0;i<10;i++){
            const a=-Math.PI/2+i*Math.PI/5,r=i%2?31:71;
            const x=w*.52+Math.cos(a)*r,y=h*.51+Math.sin(a)*r;
            if(i)g.lineTo(x,y);else g.moveTo(x,y);
          }
          g.closePath();g.fill();
        }
        g.strokeStyle='rgba(101,78,97,.56)';g.lineWidth=4;
        g.strokeRect(6,5,w-12,h-10);
        g.strokeStyle='rgba(238,211,192,.63)';g.lineWidth=1.3;
        g.setLineDash([4,4]);g.strokeRect(9,8,w-18,h-16);g.setLineDash([]);
        g.fillStyle='rgba(121,103,121,.18)';for(let y=11;y<h-11;y+=3)g.fillRect(0,y,w,1);
      });
      const royalMaterial=K.texMat(flagTexture(false),{side:T.DoubleSide,roughness:.85,
        relief:.17,emissive:0x9b6d77,emissiveIntensity:.25});
      const pirateMaterial=K.texMat(flagTexture(true),{side:T.DoubleSide,roughness:.87,
        relief:.17,emissive:0x866479,emissiveIntensity:.35});
      const fm=K.add(flagGeo(1.1,.75),royalMaterial,.039,0,0,{parent:flagHold,cast:false});
      fm.name='Bandeira da missão';
      fm.userData={w:1.1,ph:0};flags.push(fm);
      for(const y of [-.306,.313]){
        K.torus(.019,.0049,brass,.005,y,0,{parent:flagHold,rx:Math.PI/2,cast:false},5,11)
          .name='Argola que corre na adriça';
        K.torus(.014,.0042,brass,.059,y,.002,{parent:flagHold,cast:false},5,11)
          .name='Ilhós da bainha da bandeira';
        K.add(deckRod([.015,y,0],[.053,y,0],.004),rope,0,0,0,
          {parent:flagHold,cast:false}).name='Laço entre o ilhós e a adriça';
      }
      let hoist=0;
      K.tell('bandeira',live=>{
        const action=++hoist;
        if(!live){fm.material=pirateMaterial;flagHold.position.y=2.2;return;}
        const start=flagHold.position.y;
        K.anim(1.6,(_,u)=>{
          if(action!==hoist)return;
          if(u<.27){
            const q=T.MathUtils.smoothstep(u,0,.27);
            flagHold.position.y=T.MathUtils.lerp(start,.50,q);
          }else{
            fm.material=pirateMaterial;
            flagHold.position.y=T.MathUtils.lerp(.50,2.2,T.MathUtils.smoothstep(u,.34,1));
          }
        });
      },()=>{hoist++;fm.material=royalMaterial;flagHold.position.y=2.2;});
      K.colR(px,pz,.12);

      const coil=K.group(-10.6,.027,8.85);coil.name='Rolo contínuo de cabo da popa';
      const spoolPoints=Array.from({length:97},(_,i)=>{
        const f=i/96,r=T.MathUtils.lerp(.284,.105,f),angle=.23+f*8*Math.PI;
        return new T.Vector3(r*Math.cos(angle),.013+.067*f,r*Math.sin(angle));
      });
      spoolPoints.unshift(new T.Vector3(.421,.018,.067),new T.Vector3(.354,.015,.055));
      spoolPoints.push(new T.Vector3(.033,.091,.051),new T.Vector3(-.041,.065,.069));
      const spool=new T.CatmullRomCurve3(spoolPoints);
      K.add(new T.TubeGeometry(spool,130,.016,6,false),rope,0,0,0,
        {parent:coil,cast:false}).name='Quatro voltas contínuas de cabo de manobra';
      K.add(new T.CylinderGeometry(.0155,.016,.032,8).rotateZ(Math.PI/2),rubber,
        -.041,.065,.069,{parent:coil,cast:false}).name='Arremate da ponta do cabo enrolado';
      K.add(deckPart(.126,.032,.091,.016),chrome,.426,0,.066,{parent:coil,cast:false})
        .name='Base do pequeno cunho do cabo';
      K.add(deckRod([.388,.022,.067],[.463,.022,.067],.016),chrome,0,0,0,
        {parent:coil,cast:false}).name='Travessa do cunho de manobra';
    }

    // ------------------------------------------------------------ jet-skis e tender amarrados na popa (missão: jet-ski)
    const craftShell = (sections) => {
      const positions = [], indices = [], across = 9;
      for (let row = 0; row < sections.length; row++) {
        const [z, width, rim, depth] = sections[row];
        for (let i = 0; i <= across; i++) {
          const theta = Math.PI * i / across;
          positions.push(Math.cos(theta) * width, rim - Math.sin(theta) ** 0.74 * depth, z);
          if (row && i) {
            const a = (row - 1) * (across + 1) + i - 1, b = a + 1, c = a + across + 1, d = c + 1;
            indices.push(a,b,c,b,d,c);
          }
        }
      }
      const geo = new T.BufferGeometry();
      geo.setAttribute('position', new T.Float32BufferAttribute(positions, 3));
      geo.setIndex(indices); geo.computeVertexNormals();
      return geo;
    };
    const skiHull = craftShell([
      [-1.66,0.011,0.39,0.19],[-1.41,0.19,0.37,0.27],[-0.94,0.385,0.34,0.36],
      [-0.35,0.480,0.32,0.35],[0.26,0.48,0.32,0.30],[0.86,0.44,0.31,0.21],[1.34,0.36,0.31,0.154],
    ]);
    const fairing = new T.Shape();
    fairing.moveTo(-0.342,-1.28);fairing.quadraticCurveTo(-0.48,-0.50,-0.449,0.3);
    fairing.quadraticCurveTo(-0.40,1.29,0,1.57);fairing.quadraticCurveTo(0.40,1.29,0.449,0.3);
    fairing.quadraticCurveTo(0.48,-0.50,0.342,-1.28);fairing.closePath();
    const deckShell = new T.ExtrudeGeometry(fairing,{
      depth:0.08,bevelEnabled:true,bevelSize:0.029,bevelThickness:0.041,bevelSegments:1,curveSegments:6
    }).rotateX(-Math.PI / 2);
    const driveNose = MIRA_BEVELED_PANEL(T,0.57,0.229,0.63,0.13);
    const skiSeat = MIRA_BEVELED_PANEL(T,0.42,0.167,1.14,0.102);
    const handlebar = new T.TubeGeometry(new T.CatmullRomCurve3([
      new T.Vector3(-0.33,0.052,0.073),new T.Vector3(-0.151,0.012,0.01),
      new T.Vector3(0,0.01,0),new T.Vector3(0.151,0.012,0.01),new T.Vector3(0.33,0.052,0.073),
    ]),10,0.018,6,false);
    const jetski = (x,z,ry,color) => {
      const g=K.group(x,WY+0.05,z,ry);
      const enamel=K.mat(color,{roughness:0.36,metalness:0.22});
      const shellMat=K.mat(0xeeeae0,{roughness:0.43,metalness:0.12,side:T.DoubleSide});
      K.add(skiHull,shellMat,0,0,0,{parent:g});
      K.add(deckShell,enamel,0,0.302,0,{parent:g});
      K.add(skiSeat,rubber,0,0.539,0.36,{parent:g,rx:-0.08});
      const back=K.add(MIRA_BEVELED_PANEL(T,0.37,0.055,0.32,0.045),rubber,0,0.600,0.76,{parent:g});
      back.rotation.x=-0.15;
      K.add(driveNose,enamel,0,0.493,-0.623,{parent:g,rx:0.12});
      K.add(MIRA_BEVELED_PANEL(T,0.33,0.037,0.31,0.055),darkGlass,0,0.641,-0.68,{parent:g,rx:0.13});
      K.add(handlebar,chrome,0,0.697,-0.47,{parent:g,cast:false});
      for(const side of [-1,1]) {
        K.cyl(0.026,0.027,0.125,rubber,side*0.295,0.744,-0.403,{parent:g,rz:Math.PI/2},8);
        K.add(MIRA_BEVELED_PANEL(T,0.094,0.037,1.02,0.029),rubber,side*0.322,0.407,0.57,{parent:g});
      }
      K.box(0.64,0.11,0.09,gelM,0,0.234,1.332,{parent:g});
      K.add(MIRA_BEVELED_PANEL(T,.113,.042,.133,.015),chrome,0,.379,-1.455,
        {parent:g,cast:false}).name='Base do olhal do jet-ski';
      K.torus(.045,.009,chrome,0,.423,-1.469,{parent:g,rx:Math.PI/2-.26,cast:false},7,16)
        .name='Olhal da proa do jet-ski';
      return g;
    };
    const jetHomeZ=14.22;
    const js1=jetski(-8.6,jetHomeZ,.05,0xf17439),js2=jetski(-6,14.42,-.1,0x42b1ad);
    js1.name='Jet-ski da missão';js2.name='Jet-ski de boreste';

    const tender=K.group(6.6,WY+0.1,15.12,0.08);
    tender.name='Bote auxiliar Luna';
    const tenderShell=craftShell([
      [-2.47,0.036,0.45,0.19],[-2.18,0.45,0.41,0.29],[-1.77,0.70,0.38,0.35],
      [-1.16,0.85,0.36,0.34],[-0.40,0.90,0.34,0.33],[0.50,0.89,0.34,0.30],
      [1.41,0.861,0.35,0.254],[2.29,0.80,0.34,0.21],
    ]);
    K.add(tenderShell,K.mat(0x4d5762,{roughness:0.56,side:T.DoubleSide}),0,0,0,{parent:tender});
    const floatMat=K.mat(0x75808a,{roughness:0.68});
    const floatSeam=K.mat(0x323943,{roughness:0.83});
    const floatPath=new T.CatmullRomCurve3([
      new T.Vector3(-0.795,0.44,2.24),new T.Vector3(-0.893,0.46,0.42),
      new T.Vector3(-0.80,0.47,-1.52),new T.Vector3(-0.46,0.53,-2.16),
      new T.Vector3(0,0.56,-2.46),new T.Vector3(0.46,0.53,-2.16),
      new T.Vector3(0.80,0.47,-1.52),new T.Vector3(0.893,0.46,0.42),new T.Vector3(0.795,0.44,2.24),
    ]);
    K.add(new T.TubeGeometry(floatPath,44,0.185,9,false),floatMat,0,0,0,{parent:tender});
    for(const side of [-1,1]) {
      K.sphere(0.185,floatMat,side*0.795,0.44,2.245,{parent:tender},12,7);
      for(const z of [-0.55,0.53,1.52]) K.torus(0.183,0.013,floatSeam,side*0.878,0.454,z,{parent:tender},5,13);
    }
    K.box(1.45,0.067,4.13,teakDark,0,0.33,0.1,{parent:tender});
    K.box(1.64,0.155,0.13,gelM,0,0.37,2.25,{parent:tender});
    K.add(MIRA_BEVELED_PANEL(T,0.59,0.61,0.53,0.08),gel,0,0.66,-0.22,{parent:tender});
    K.add(MIRA_BEVELED_PANEL(T,0.54,0.29,0.039,0.027),darkGlass,0,1.055,-0.398,{parent:tender,rx:-0.39});
    K.torus(0.093,0.015,chrome,0,0.955,0.098,{parent:tender,rx:-0.32},6,13);
    K.add(MIRA_BEVELED_PANEL(T,1.34,0.18,0.6,0.074),cushionN,0,0.58,1.10,{parent:tender});
    K.add(MIRA_BEVELED_PANEL(T,1.34,0.26,0.12,0.056),cushionN,0,0.716,1.37,{parent:tender});
    K.add(MIRA_BEVELED_PANEL(T,0.38,0.39,0.47,0.087),rubber,0,0.63,2.535,{parent:tender});
    K.box(0.17,0.526,0.20,chrome,0,0.176,2.50,{parent:tender});
    K.sign('TENDER · LUNA',1.4,0.18,1.081,0.455,0.52,{
      parent:tender,ry:Math.PI/2,color:'#f6f3ec',font:'Arial',size:52
    });
    const tenderEye=K.torus(.065,.012,chrome,0,.579,-2.625,
      {parent:tender,cast:false},7,19);
    tenderEye.name='Olhal da proa do bote auxiliar';
    K.add(MIRA_BEVELED_PANEL(T,.143,.043,.103,.016),chrome,0,.512,-2.59,
      {parent:tender,cast:false}).name='Base do olhal do bote';
    let jsLoose=0;
    K.tick((dt,t)=>{
      js2.position.y=WY+.05+Math.sin(t*1.4+1)*.04;
      js2.rotation.z=Math.sin(t*1.1)*.03;
      js1.position.y=WY+.05+Math.sin(t*1.3)*.04;
      js1.rotation.z=Math.sin(t*1.2+2)*.03*(1+jsLoose*2);
      tender.position.y=WY+.1+Math.sin(t*.9+.5)*.05;
      tender.rotation.x=Math.sin(t*.7)*.02;
    });
    const fromCraft=(craft,eye,point)=>{
      craft.updateMatrix();return point.copy(eye.position).applyMatrix4(craft.matrix);
    };
    const jsEye=js1.getObjectByName('Olhal da proa do jet-ski');
    const jsLine=braided('Amarra do jet-ski',lines.ski,.019,.12,target=>fromCraft(js1,jsEye,target));
    braided('Amarra do bote auxiliar',lines.tender,.020,.22,target=>fromCraft(tender,tenderEye,target));
    let endSway=0;
    K.tick((dt,t)=>{endSway=.021*Math.sin(t*1.35);});
    const jsDangle=braided('Ponta solta da amarra',lines.ski,.019,.035,
      point=>point.set(-8.38+endSway,-1.317,9.79));
    // Espuma estreita acompanha a linha d’água de cada embarcação.
    const foamMap=K.canvasTex(192,64,(c,w,h)=>{
      const rand=K.rng(491);
      c.lineCap='round';
      for(let i=0;i<52;i++){
        const x=rand()*w,y=h*(.16+rand()*.68),dx=5+rand()*32;
        const grad=c.createLinearGradient(x,0,x+dx,0);
        grad.addColorStop(0,'rgba(218,234,239,0)');
        grad.addColorStop(.37,'rgba(223,239,242,'+(.30+rand()*.63)+')');
        grad.addColorStop(1,'rgba(215,231,239,0)');
        c.strokeStyle=grad;c.lineWidth=1.21+rand()*3.2;
        c.beginPath();c.moveTo(x,y);c.quadraticCurveTo(x+dx*.51,y-3,x+dx,y+2);c.stroke();
      }
      c.globalCompositeOperation='destination-in';
      const feather=c.createLinearGradient(0,0,0,h);
      for(const [index,alpha] of [[0,0],[.18,.47],[.47,1],[.72,.83],[1,0]]){
        feather.addColorStop(index,'rgba(255,255,255,'+alpha+')');
      }
      c.fillStyle=feather;c.fillRect(0,0,w,h);
    });
    const foamMat=()=>new T.MeshBasicMaterial({map:foamMap,color:0xc1dce8,side:T.DoubleSide,
      transparent:true,depthWrite:false,blending:T.AdditiveBlending,toneMapped:false,opacity:.59});
    const wakeGeometry=(rows,strips)=>{
      const geo=new T.BufferGeometry(),uv=[],index=[];
      for(let side=0;side<strips;side++){
        for(let i=0;i<rows;i++){
          const f=i/(rows-1),a=(side*rows+i)*2;
          uv.push(f,0,f,1);
          if(i)index.push(a-2,a,a-1,a-1,a,a+1);
        }
      }
      geo.setAttribute('position',new T.BufferAttribute(new Float32Array(rows*strips*6),3));
      geo.setAttribute('uv',new T.Float32BufferAttribute(uv,2));geo.setIndex(index);
      return geo;
    };
    const wakeStrip=(geometry,strips,rows,layout)=>{
      const p=geometry.attributes.position;
      for(let side=0;side<strips;side++){
        for(let i=0;i<rows;i++){
          const f=i/(rows-1),{x,y,z,dx,dz,width}=layout(side,f);
          const a=2*(side*rows+i);
          p.setXYZ(a,x-width*dx,y,z-width*dz);
          p.setXYZ(a+1,x+width*dx,y,z+width*dz);
        }
      }
      p.needsUpdate=true;
    };
    const localFoam=(craft,length,beam)=>{
      const group=K.group();group.name='Marola de '+craft.name;
      group.userData.noCol=true;
      const rings=wakeGeometry(23,4);
      wakeStrip(rings,4,23,(i,f)=>{
        const sign=i%2===0?1:-1,expansion=i>1?.13:0;
        const wave=.17+.83*Math.sin(Math.PI*f*.93)**.71;
        return {x:sign*(beam*wave+.058+expansion),y:.012+(i>1?.007:0),
          z:length*(f-.54),dx:1,dz:0,width:.031+.043*Math.sin(Math.PI*f)};
      });
      const mesh=K.add(rings,foamMat(),0,0,0,{parent:group,cast:false,recv:false});
      mesh.name='Quatro linhas de espuma junto ao casco';
      mesh.renderOrder=3;
      K.tick((dt,t)=>{
        group.position.set(craft.position.x,WY,craft.position.z);
        group.rotation.y=craft.rotation.y;
        mesh.scale.set(1+.025*Math.sin(2.1*t+length),1,1+.012*Math.cos(1.7*t+beam));
        mesh.material.opacity=.65+.12*Math.sin(t*1.83+length);
      });
    };
    localFoam(js1,3.42,.53);
    localFoam(js2,3.42,.53);
    localFoam(tender,5.23,1.08);

    const farFoam=K.canvasTex(192,56,(c,w,h)=>{
      const rand=K.rng(842);
      c.lineCap='round';
      for(let i=0;i<78;i++){
        const at=rand(),x=at*w,y=(.11+rand()*.77)*h;
        c.strokeStyle='rgba(225,240,245,'+(.15+rand()*.59)*(1-at*.93)+')';
        c.lineWidth=1.4+rand()*3.4;
        c.beginPath();c.moveTo(x,y);c.quadraticCurveTo(x+5,y+rand()*8,x+5+rand()*18,y);c.stroke();
      }
    });
    const rippleTrail=wakeGeometry(25,2);
    rippleTrail.attributes.position.setUsage(T.DynamicDrawUsage);
    const trail=K.add(rippleTrail,foamMat(),0,0,0,{cast:false,recv:false});
    trail.name='Esteira em V do jet-ski solto';trail.material.map=farFoam;
    trail.frustumCulled=false;trail.userData.noCol=true;trail.renderOrder=3;trail.visible=false;
    const skiPath={x:-8.6,z:jetHomeZ,dx:-2.6,dz:4.8};
    const speed=Math.hypot(skiPath.dx,skiPath.dz),sideX=skiPath.dz/speed,sideZ=-skiPath.dx/speed;
    let previousTravel=0,foamStrength=0;
    const clearTrail=()=>{
      foamStrength=0;previousTravel=jsLoose;trail.visible=false;
    };
    K.tick((dt,t)=>{
      const delta=Math.max(0,jsLoose-previousTravel);
      foamStrength=Math.min(1,Math.max(0,foamStrength-dt*.86)+delta*15);
      previousTravel=jsLoose;
      trail.visible=foamStrength>.018&&jsLoose>.025;
      if(!trail.visible)return;
      const travel=Math.min(jsLoose,.35+.13*foamStrength);
      wakeStrip(rippleTrail,2,25,(i,f)=>{
        const u=jsLoose-f*travel,k=(i===0?-1:1)*(.28+f*.62+.025*Math.sin(f*11-t*3.8));
        return {x:skiPath.x+skiPath.dx*u+k*sideX,y:WY+.031,
          z:skiPath.z+skiPath.dz*u+k*sideZ,dx:sideX,dz:sideZ,width:.09+.14*f};
      });
      trail.material.opacity=foamStrength*.91;
    });
    const setJs=u=>{
      jsLoose=u;
      js1.position.x=-8.6-u*2.6;js1.position.z=jetHomeZ+u*4.8;js1.rotation.y=.05+u*1.1;
      jsLine.visible=u<.15;jsDangle.visible=u>=.15;
    };
    setJs(0);clearTrail();
    let jetMotion=0;
    K.tell('jetski',(live)=>{
      const sequence=++jetMotion;
      if(live)K.anim(2.6,e=>{if(sequence===jetMotion)setJs(e);});
      else {setJs(1);clearTrail();}
    },()=>{
      ++jetMotion;setJs(0);clearTrail();
    });

    // ------------------------------------------------------------ flybridge (nível 1)
    // guarda-corpo do flybridge (abertura da escada em x 9.6..11)
    rail(-12.65, -8.08, 9.55, -8.08, Y1); rail(11.05, -8.08, 12.65, -8.08, Y1);
    rail(-12.65, -15.4, -12.65, -8.08, Y1); rail(12.65, -15.4, 12.65, -8.08, Y1);
    // Cabine da DJ, equipamentos de som e visualização da troca de vinil.
    {
      const g=K.group(0,Y1,-11.5);g.name='Cabine da DJ';
      const navyPaint=K.mat(0x302839,{roughness:.67,metalness:.24,emissive:0x594452,emissiveIntensity:.35});
      const powderPaint=K.vcol({roughness:.58,metalness:.39,emissive:0x584651,emissiveIntensity:.36});
      const insetPaint=K.mat(0x3c3246,{roughness:.81,emissive:0x524451,emissiveIntensity:.34});
      const cabinet=K.group(0,0,0,0,g);cabinet.name='Carcaça ventilada da cabine de som';
      K.add(deckPart(2.910,.732,.776,.067),navyPaint,0,.526,0,{parent:cabinet})
        .name='Gabinete chanfrado da cabine';
      K.add(deckPart(3.038,.101,.899,.051),insetPaint,0,.998,0,{parent:cabinet})
        .name='Bancada de alumínio com borda elevada';
      K.add(deckPart(2.795,.073,.664,.041),chrome,0,.120,0,{parent:cabinet,cast:false})
        .name='Sapatas e rodapé do gabinete';
      for(const x of [-1.231,1.231])for(const z of [-.286,.286]){
        K.add(deckPart(.104,.125,.106,.028),rubber,x,.076,z,{parent:cabinet,cast:false});
      }
      for(const side of [-1,1]){
        K.add(deckPart(.433,.435,.035,.019),rubber,side*1.069,.512,.410,
          {parent:cabinet,cast:false}).name='Tampa de ventilação rebaixada';
      }
      const ventRows=[],grill=new T.BoxGeometry(.318,.017,.018);
      for(const side of [-1,1])for(let i=0;i<10;i++){
        ventRows.push([side*1.069,.346+i*.033,.436]);
      }
      K.inst(grill,navyPaint,ventRows,{parent:cabinet,cast:false}).name='Vinte aletas das grades de ventilação';
      const mixer=K.group(0,1.059,0,0,g);mixer.name='Mesa de quatro canais da DJ Nova';
      K.add(deckPart(.552,.073,.461,.039),navyPaint,0,.036,0,{parent:mixer})
        .name='Corpo da mesa com painel de comando';
      K.add(deckPart(.528,.027,.438,.025),insetPaint,0,.078,0,{parent:mixer,cast:false})
        .name='Painel anodizado da mesa';
      const mixerBits=[],rotaries=[],markers=[];
      const knob=new T.LatheGeometry([[0,0],[.013,0],[.018,.005],[.019,.014],[.014,.024],[0,.025]]
        .map(([r,y])=>new T.Vector2(r,y)),10);
      for(let chan=0;chan<4;chan++){
        const x=(chan-1.5)*.093;
        for(let band=0;band<3;band++){
          const z=-.156+.045*band;
          rotaries.push([x,.108,z,.32*Math.sin(chan*2+band),band===0?1.14:1]);
          mixerBits.push([new T.BoxGeometry(.002,.0012,.011).rotateY(.19*band)
            .translate(x,.134,z+.005),0xdec7b5]);
        }
        mixerBits.push([new T.BoxGeometry(.008,.005,.132).translate(x,.108,.109),0x625166],
          [deckPart(.040,.018,.027,.008).translate(x,.123,.080+.024*Math.sin(chan*1.91)),0xbda7a8]);
        for(let i=0;i<8;i++)markers.push([x+.021,.110,.050+i*.014]);
      }
      const dash=K.mat(0xad9aa9,{roughness:.72,emissive:0x786274,emissiveIntensity:.43});
      K.inst(new T.BoxGeometry(.009,.0016,.0016),dash,markers,{parent:mixer,cast:false})
        .name='Traços de calibração dos faders';
      K.merge(mixerBits,powderPaint,{parent:mixer,cast:false})
        .name='Trilhos, faders e marcas dos seletores';
      K.inst(knob,rubber,rotaries,{parent:mixer,cast:false}).name='Doze controles de ganho e equalização';
      const cuePads=[],ledMeters=[];
      for(let i=0;i<4;i++){
        const x=(i-1.5)*.093;
        cuePads.push([x,.118,-.012]);
        for(let k=0;k<9;k++)ledMeters.push([x-.021,.110,-.104+k*.010]);
      }
      K.inst(deckPart(.029,.012,.023,.006),K.glow(0xd098a8,.87),cuePads,{parent:mixer,cast:false})
        .name='Botões de pré-escuta dos quatro canais';
      const mixerLED=K.inst(new T.BoxGeometry(.007,.0024,.005),K.mat(0xffffff,{roughness:.56,
        emissive:0xb3818f,emissiveIntensity:.55}),ledMeters,{parent:mixer,cast:false});
      mixerLED.name='Medidores de nível dos quatro canais';
      const meterTint=new T.Color();
      const updateMeter=(t,alternate)=>{
        for(let ch=0;ch<4;ch++){
          const active=3+Math.floor(6*Math.abs(Math.sin(t*3.42+ch*1.29)));
          for(let i=0;i<9;i++){
            const color=i>=active?0x4b465b:i>6?0xcf7869:alternate?0x78c39e:0xc58ca6;
            mixerLED.setColorAt(ch*9+i,meterTint.set(color));
          }
        }
        mixerLED.instanceColor.needsUpdate=true;
      };
      updateMeter(0,false);
      const recordInk=(mark,dark,paper,accent,emission)=>{
        const tex=K.canvasTex(160,160,(c,w,h)=>{
          const center=w*.5;c.fillStyle=paper;c.fillRect(0,0,w,h);
          c.beginPath();c.arc(center,center,75,0,Math.PI*2);
          c.strokeStyle=dark;c.lineWidth=2;c.stroke();
          c.beginPath();c.arc(center,center,67,0,Math.PI*2);
          c.strokeStyle=accent;c.lineWidth=2;c.stroke();
          c.fillStyle=dark;c.textAlign='center';c.font='900 22px Arial';
          c.fillText(mark,center,54);c.font='11px Arial';
          c.fillText('NOVA',center,120);
          for(const side of [-1,1]){
            c.beginPath();c.moveTo(center+side*11,80);c.lineTo(center+side*49,80);
            c.lineWidth=1.5;c.stroke();
          }
          c.beginPath();c.arc(center,center,6,0,Math.PI*2);c.fill();
        });
        return K.texMat(tex,{roughness:.82,emissive:emission,
          emissiveIntensity:.32});
      };
      const labels=[
        recordInk('LUNA','#644956','#e8bf94','#a66b7e',0xa86f94),
        recordInk('LUNA','#604258','#e2a1b9','#a66b7e',0xa86f94),
        recordInk('MAYDAY','#32574f','#a9e5bb','#438a72',0x8fcca5),
      ];
      const platterShape=new T.LatheGeometry([[0,0],[.223,0],[.234,.009],[.235,.023],[.227,.031],[0,.032]]
        .map(([r,y])=>new T.Vector2(r,y)),36);
      const recordGeo=new T.CylinderGeometry(.220,.220,.006,38);
      const sleeveMat=K.mat(0x2b2336,{roughness:.54,metalness:.38,emissive:0x4d3c51,emissiveIntensity:.43});
      const altDisc=K.mat(0x355b53,{roughness:.50,metalness:.27,emissive:0x48645c,emissiveIntensity:.48});
      const grooveTint=K.vcol({roughness:.57,metalness:.32,emissive:0x564456,emissiveIntensity:.48});
      const grooves=[];
      for(const [i,r] of [.091,.104,.111,.125,.136,.151,.161,.174,.190,.205,.213].entries()){
        grooves.push([new T.TorusGeometry(r,i%4===0?.0012:.0006,4,30).rotateX(Math.PI/2)
          .translate(0,.007,0),i%4===0?0x6a536b:0x4d4258]);
      }
      const etching=K.juntar(grooves),rpmLight=K.glow(0xf3cbad,.69),decks=[];
      for(const side of [-1,1]){
        const player=K.group(side*.918,1.053,-.043,0,g);
        player.name=side>0?'Toca-discos direito da missão':'Toca-discos esquerdo';
        K.add(deckPart(.642,.083,.528,.046),navyPaint,0,.051,0,{parent:player})
          .name='Base chanfrada do toca-discos';
        K.add(deckPart(.617,.026,.504,.022),insetPaint,0,.095,0,{parent:player,cast:false})
          .name='Placa de alumínio anodizado';
        const platter=K.group(-.035,.105,0,0,player);
        platter.name='Prato rotativo com estroboscópio';
        K.add(platterShape,chrome,0,0,0,{parent:platter,cast:false});
        const rimMarks=[];
        for(let i=0;i<32;i++){
          const a=i*Math.PI/16;
          rimMarks.push([.2345*Math.sin(a),.014,.2345*Math.cos(a),a]);
        }
        K.inst(new T.BoxGeometry(.014,.0044,.0026),rpmLight,rimMarks,{parent:platter,cast:false})
          .name='Trinta e duas marcas de rotação';
        const disc=K.group(0,.036,0,0,platter);
        disc.name=side>0?'Disco que muda na missão':'Disco esquerdo';
        const body=K.add(recordGeo,sleeveMat,0,.004,0,{parent:disc,cast:false});
        body.name='Corpo do vinil';
        K.add(etching,grooveTint,0,.001,0,{parent:disc,cast:false}).name='Sulcos concêntricos do vinil';
        const label=K.add(new T.CircleGeometry(.071,34).rotateX(-Math.PI/2),labels[side>0?1:0],
          0,.0087,0,{parent:disc,cast:false});
        label.name=side>0?'Selo do vinil':'Selo do vinil esquerdo';
        K.cyl(.0061,.0061,.015,chrome,0,.011,0,{parent:disc,cast:false},10).name='Eixo central aparente';
        const pivot=K.group(.217,.105,-.149,0,player);
        K.lathe([[0,0],[.035,0],[.039,.010],[.034,.038],[.022,.064],[0,.066]],chrome,
          0,0,0,{parent:pivot,cast:false},14).name='Pivô torneado do braço';
        const tonearm=K.group(0,0,0,0,pivot);
        tonearm.name='Braço em S com contrapeso e cápsula';
        const arm=new T.CatmullRomCurve3([[.006,.061,.012],[-.001,.064,.085],[-.006,.060,.147],
          [-.022,.062,.201],[-.080,.057,.222]].map(v=>new T.Vector3(...v)));
        K.add(new T.TubeGeometry(arm,15,.009,6,false),chrome,0,0,0,{parent:tonearm,cast:false})
          .name='Tubo em S com passagem do cabo';
        K.add(new T.CylinderGeometry(.024,.023,.036,14).rotateX(Math.PI/2),chrome,
          .008,.062,-.032,{parent:tonearm,cast:false}).name='Contrapeso do braço';
        const stylus=K.add(deckPart(.033,.013,.028,.008),rubber,-.081,.054,.221,
          {parent:tonearm,ry:-.57,cast:false});
        stylus.name='Cápsula e agulha estacionadas no disco';
        K.add(new T.ConeGeometry(.0023,.007,6).rotateX(Math.PI),goldLine,-.085,.046,.224,
          {parent:tonearm,cast:false}).name='Ponta da agulha';
        K.add(deckPart(.028,.009,.126,.007),rubber,.262,.110,.089,{parent:player,cast:false})
          .name='Canal do seletor de velocidade';
        K.add(deckPart(.030,.009,.026,.006),chrome,.263,.118,.059,{parent:player,cast:false});
        K.add(deckPart(.041,.016,.039,.009),rubber,-.264,.110,.198,{parent:player,cast:false})
          .name='Botão de partida do prato';
        decks.push({platter,disc,body,label,tonearm});
      }
      const right=decks[1];
      const resetLabel=()=>{right.label.material=labels[1];right.body.material=sleeveMat;};
      const replaceLabel=()=>{right.label.material=labels[2];right.body.material=altDisc;};
      const cans=K.group(.510,1.075,.256,-.27,g);cans.name='Fones da DJ com almofadas e cabo';
      const headband=[[ -.111,.036,.004],[-.097,.060,-.060],[-.058,.071,-.112],
        [0,.074,-.134],[.058,.071,-.112],[.097,.060,-.060],[.111,.036,.004]];
      K.add(new T.TubeGeometry(new T.CatmullRomCurve3(headband.map(v=>new T.Vector3(...v))),
        21,.013,7,false),K.mat(0xac6488,{roughness:.64,emissive:0x80546f,emissiveIntensity:.38}),
        0,0,0,{parent:cans,cast:false}).name='Arco flexível do fone';
      for(const side of [-1,1]){
        K.add(new T.CylinderGeometry(.049,.047,.035,14).rotateZ(Math.PI/2),navyPaint,
          side*.105,.040,.023,{parent:cans,cast:false}).name='Concha lateral do fone';
        K.torus(.036,.009,rubber,side*.083,.043,.024,
          {parent:cans,ry:Math.PI/2,cast:false},6,18).name='Almofada auricular de borracha';
      }
      const wire=[[.108,.032,.054],[.148,.030,.097],[.175,.014,.121],
        [.248,.006,.092],[.268,.013,.031]].map(v=>new T.Vector3(...v));
      K.add(new T.TubeGeometry(new T.CatmullRomCurve3(wire),14,.0042,5,false),
        rubber,0,0,0,{parent:cans,cast:false}).name='Cabo do fone sobre a bancada';
      K.add(deckPart(.049,.013,.017,.003),chrome,.277,.014,.022,
        {parent:cans,ry:.4,cast:false}).name='Plugue do fone';
      const speakerShell=deckPart(.612,1.468,.537,.068);
      const frontPlate=deckPart(.552,1.338,.064,.043);
      const driver=(radius)=>new T.LatheGeometry([
        [radius,0],[radius,.023],[radius*.932,.043],[radius*.82,.037],
        [radius*.624,-.014],[radius*.345,-.050],[0,-.058],
      ].map(([r,y])=>new T.Vector2(r,y)),22).rotateX(Math.PI/2);
      const coneBack=K.mat(0x302c3b,{roughness:.88,emissive:0x453745,emissiveIntensity:.31});
      const acousticCone=K.mat(0x686072,{roughness:.76,emissive:0x5a4857,emissiveIntensity:.39});
      const woofer=driver(.195),tweeter=driver(.118);
      const rings=[];
      for(const side of [-1,1]){
        const column=K.group(side*2.20,0,0,side*.083,g);column.name='Caixa acústica com dois transdutores';
        K.add(speakerShell,navyPaint,0,.750,0,{parent:column});
        K.add(frontPlate,insetPaint,0,.750,.276,{parent:column,cast:false})
          .name='Painel acústico dos transdutores';
        for(const [y,r,membrane] of [[.46,.195,woofer],[1.09,.118,tweeter]]){
          K.add(membrane,acousticCone,0,y,.319,{parent:column,cast:false}).name='Membrana côncava do alto-falante';
          K.torus(r*.948,.012,coneBack,0,y,.353,{parent:column,cast:false},6,23)
            .name='Suspensão de borracha do transdutor';
          K.add(new T.SphereGeometry(r*.311,11,6).scale(1,1,.49),coneBack,
            0,y,.295,{parent:column,cast:false}).name='Calota antipoeira';
          for(let i=0;i<4;i++){
            const a=i*Math.PI*.5+Math.PI*.25;
            K.add(new T.CylinderGeometry(.008,.009,.009,6).rotateX(Math.PI/2),
              chrome,Math.cos(a)*r*1.101,y+Math.sin(a)*r*1.101,.318,{parent:column,cast:false});
          }
        }
        const indicator=K.torus(.205,.010,K.glow(0xff4fa3,1.85),0,.46,.354,
          {parent:column,cast:false},5,25);
        indicator.name='Anel luminoso da caixa de graves';
        rings.push(indicator);
        K.add(deckPart(.204,.055,.016,.013),chrome,0,.179,.322,{parent:column,cast:false})
          .name='Trilho de fixação da saída de graves';
        K.box(.177,.033,.012,coneBack,0,.180,.333,{parent:column,cast:false})
          .name='Abertura do duto bass reflex';
        for(const y of [.074,1.426]){
          K.add(deckPart(.421,.043,.464,.020),rubber,0,y,0,{parent:column,cast:false});
        }
      }
      K.col(-2.55,-11.95,2.55,-11.05,1);
      const screen=K.group(0,0,-2.10,0,g);screen.name='Telão modular de LED da DJ';
      const rackPaint=K.mat(0x594758,{roughness:.53,metalness:.41,emissive:0x5e4554,emissiveIntensity:.36});
      const blackFrame=K.mat(0x292330,{roughness:.69,metalness:.24,emissive:0x4c384b,emissiveIntensity:.41});
      const truss=[];
      for(const sign of [-1,1]){
        const x=sign*2.617;
        truss.push([deckPart(.308,.068,.315,.030).translate(x,.044,.014),0x826577],
          [deckPart(.076,2.548,.081,.024).translate(x,1.291,0),0x9a788a],
          [deckRod([x,.106,-.135],[x,.462,-.010],.024),0x8f7286]);
      }
      truss.push([deckPart(5.356,.079,.095,.023).translate(0,2.558,-.038),0x916e86],
        [deckPart(5.369,.081,.083,.022).translate(0,.466,-.037),0x94778c]);
      K.merge(truss,powderPaint,{parent:screen,cast:false}).name='Suporte com bases, contraventamentos e travessas';
      const tiles=[],screws=[];
      for(const x of [-1.735,0,1.735])for(const y of [1.014,1.984]){
        tiles.push([x,y,-.075]);
        for(const s of [-1,1])for(const v of [-1,1])screws.push([x+s*.815,y+v*.432,-.133]);
      }
      K.inst(deckPart(1.715,.956,.153,.039),blackFrame,tiles,{parent:screen,cast:false})
        .name='Seis módulos de LED com carcaça individual';
      K.inst(new T.CylinderGeometry(.012,.012,.008,7).rotateX(Math.PI/2),
        chrome,screws,{parent:screen,cast:false}).name='Vinte e quatro parafusos dos módulos';
      for(const y of [.504,2.507]){
        K.add(deckPart(5.261,.047,.055,.014),rackPaint,0,y,.053,{parent:screen,cast:false})
          .name='Perfil superior e inferior do painel';
      }
      for(const x of [-2.620,2.620]){
        K.add(deckPart(.048,1.942,.056,.012),rackPaint,x,1.503,.052,{parent:screen,cast:false})
          .name='Perfil vertical de proteção';
      }

      const cv=document.createElement('canvas');cv.width=432;cv.height=162;
      const ctx=cv.getContext('2d'),W=cv.width,H=cv.height;
      const ledTex=new T.CanvasTexture(cv);ledTex.encoding=T.sRGBEncoding;ledTex.anisotropy=T.Texture.DEFAULT_ANISOTROPY;
      const background=new T.MeshBasicMaterial({map:ledTex,toneMapped:false,color:0xffffff});
      const led=K.add(new T.PlaneGeometry(5.196,1.936),background,0,1.505,.019,{parent:screen,cast:false});
      led.name='Imagem animada LUNA ou MAYDAY no telão';
      const seamBoxes=[];
      for(const x of [-.864,.864])
        seamBoxes.push([new T.BoxGeometry(.013,1.915,.009).translate(x,1.505,.027),0x4f4056]);
      seamBoxes.push([new T.BoxGeometry(5.169,.012,.009).translate(0,1.505,.027),0x4f4056]);
      K.merge(seamBoxes,powderPaint,{parent:screen,cast:false}).name='Juntas finas entre os seis módulos';
      const stripTints=[K.glow(0xef7bb5,1.44),K.glow(0x79efbc,1.55)];
      const ringTints=[K.glow(0xf191ba,1.58),K.glow(0x88e5be,1.68)];
      const strip=K.add(deckPart(2.873,.044,.017,.012),stripTints[0],
        0,.839,.437,{parent:g,cast:false});
      strip.name='Barra de luz sincronizada da cabine';
      K.sign('NOVA',1.24,.327,0,.483,.433,{parent:g,neon:true,color:'#ffadd3',
        font:'Arial Black, Arial',size:90,k:1.45}).name='Identificação da cabine Nova';

      const light=K.plight(0,Y1+2.2,-10.4,0xff82b7,1.6,8);
      const pool=K.pool(0,-9.8,3,0xff6eac,.4,Y1+.02);
      let alternate=false,scan=1,displayClock=0,ticket=0;
      const drawLed=t=>{
        const accent=alternate?'#8af3c3':'#f49cca',highlight=alternate?'#e8f5dd':'#f9d5e9';
        ctx.fillStyle=alternate?'#122720':'#241631';
        ctx.fillRect(0,0,W,H);
        for(let k=15;k<H;k+=7){
          ctx.fillStyle=alternate?'#1a3429':'#312341';ctx.fillRect(0,k,W,1);
        }
        for(let con=0;con<48;con++){
          const envelope=Math.abs(Math.sin(t*3.5+con*.61)*Math.cos(t*1.66+con*.24));
          const peak=2+Math.floor(envelope*10);
          const x=3+con*9;
          for(let band=0;band<peak;band++){
            const y=H-5-band*5;
            ctx.fillStyle=alternate?(band>6?'#96dbb0':'#4f9f88'):(band>6?'#ce7b9e':'#9c5791');
            ctx.fillRect(x,y,6,2.75);
          }
        }
        ctx.font='900 59px Arial Black, Arial';ctx.textAlign='center';ctx.textBaseline='middle';
        ctx.fillStyle=highlight;ctx.fillText(alternate?'MAYDAY':'LUNA',W*.5,H*.445);
        ctx.strokeStyle=accent;ctx.lineWidth=2;
        for(const x of [54,W-54]){
          ctx.beginPath();ctx.moveTo(x-12,76);ctx.lineTo(x-5,76);ctx.lineTo(x,69);
          ctx.lineTo(x+5,83);ctx.lineTo(x+10,76);ctx.lineTo(x+17,76);ctx.stroke();
        }
        if(scan<1){
          const y=H*scan;
          ctx.fillStyle='rgba(16,29,25,.80)';ctx.fillRect(0,y,W,H-y);
          ctx.fillStyle='#bceac9';ctx.fillRect(0,y,W,1);
        }
        ledTex.needsUpdate=true;
      };
      const applyTheme=green=>{
        alternate=green;scan=1;
        strip.material=stripTints[green?1:0];
        for(const ring of rings)ring.material=ringTints[green?1:0];
        light.color.set(green?0x7ae6ae:0xff82b7);
        pool.material.color.set(green?0x6de5a9:0xff6eac).multiplyScalar(.4);
      };
      drawLed(0);
      K.tick((dt,t)=>{
        for(const {platter} of decks)platter.rotation.y+=dt*3.5;
        const pulse=1+Math.max(0,Math.sin(t*13))*.115;
        for(const ring of rings)ring.scale.setScalar(pulse);
        displayClock+=dt;
        if(displayClock>=.092){
          displayClock=0;drawLed(t);updateMeter(t,alternate);
        }
      });
      const lift=(amount)=>{
        right.disc.position.y=.036+amount*.081;
        right.tonearm.position.y=amount*.029;
        right.tonearm.rotation.y=amount*.55;
      };
      K.tell('vinil',live=>{
        const version=++ticket;
        applyTheme(true);
        if(live){
          scan=.22;lift(0);drawLed(0);updateMeter(0,true);
          K.anim(1.08,(u,raw)=>{
            if(version!==ticket)return;
            lift(raw>=1?0:Math.sin(raw*Math.PI)**2);scan=.22+.78*u;
            if(raw>=.46&&right.label.material!==labels[2])replaceLabel();
            if(raw>=1)drawLed(0);
          });
        }else{
          lift(0);replaceLabel();drawLed(0);updateMeter(0,true);
        }
      },()=>{
        ++ticket;lift(0);resetLabel();applyTheme(false);drawLed(0);updateMeter(0,false);
      });
      K.col(-2.8,-13.75,2.8,-13.45,1);
      for(let i=0;i<3;i++)for(let j=0;j<2;j++)K.slot(-2.0+i*2.0,-10.3+j*1.15,0,-11.5,'dance',1);
    }
    // espreguiçadeiras do flybridge
    [-11.0, -9.6, -8.2, -6.8].forEach((x, k) => { lounger(x, -13.4, 0, Y1, [0x2ec4b6, 0xf6f3ec, 0xff7a62, 0xf6f3ec][k]); K.col(x - 0.4, -14.45, x + 0.4, -12.4, 1); K.slot(x, -13.6, x, -9, 'lie', 1); });
    // Pufes costurados e gamão sob o sol do flybridge.
    {
      const stitch=K.vcol({roughness:.90,emissive:0x58454a,emissiveIntensity:.39});
      const fabricGeo=new T.SphereGeometry(1,24,13);
      const vertex=fabricGeo.attributes.position;
      for(let i=0;i<vertex.count;i++){
        const x=vertex.getX(i),y=vertex.getY(i),z=vertex.getZ(i);
        const phase=Math.atan2(x,z),fold=1+.026*Math.cos(6*phase)*(.58+.42*Math.abs(y));
        vertex.setXYZ(i,x*.465*fold,Math.max(-.219,.255*y+.048*Math.cos(phase)*(y+.8)),z*.429*fold);
      }
      fabricGeo.computeVertexNormals();
      for(const [x,z,color] of [[-5.4,-10.6,0xdcd0c6],[-4.2,-9.7,0x438e92]]){
        const bean=K.group(x,Y1,z);
        bean.name='Pufe de lona com costuras no flybridge';
        K.add(fabricGeo,K.mat(color,{roughness:.93,emissive:color,emissiveIntensity:.18}),
          0,.224,0,{parent:bean,cast:false}).name='Gomos deformados do pufe';
        const parts=[];
        for(let i=0;i<6;i++){
          const a=i*Math.PI/3;
          const control=[[.071,.470],[.26,.422],[.419,.316],[.462,.225],[.407,.096]]
            .map(([r,y])=>new T.Vector3(Math.sin(a)*r,y,Math.cos(a)*r*.92));
          const seam=new T.TubeGeometry(new T.CatmullRomCurve3(control),11,.0042,5,false);
          parts.push([seam,color===0x438e92?0x266b73:0xb39d91]);
        }
        parts.push([new T.TorusGeometry(.405,.006,5,28).rotateX(Math.PI/2).scale(1,1,.92)
          .translate(0,.095,0),color===0x438e92?0x377a81:0xaf988b]);
        K.merge(parts,stitch,{parent:bean,cast:false}).name='Seis costuras e viés inferior';
        K.colR(x,z,.35,1);K.slot(x,z,x,z+2,'bean',1);
      }

      const cx=-8.6,cz=-10.4,board=K.group(cx,Y1,cz,Math.PI/2);
      board.name='Mesa com tabuleiro de gamão aberto';
      K.add(MIRA_BEVELED_PANEL(T,.744,.069,.734,.045),marble,
        0,.730,0,{parent:board,cast:false}).name='Tampo chanfrado de mármore';
      K.lathe([[0,0],[.151,0],[.153,.022],[.123,.044],[.060,.089],[.038,.166],[.037,.546],
        [.047,.616],[.09,.677],[0,.690]],chrome,0,0,0,{parent:board,cast:false},16).name='Pedestal torneado da mesa';
      openBackgammon(board,.775);
      K.colR(cx,cz,.4,1);
      for(const s of [-1,1]){
        K.chair(cx+s*.75,cz,-s*Math.PI/2,{y:Y1,seat:leatherW,frame:chrome,back:leatherW});
        K.slot(cx+s*.75,cz,cx,cz,'chess',1);
      }
    }
    // Posto de comando com três instrumentos independentes e ferragens do timão.
    const radarFx={};
    {
      const PI=Math.PI,g=K.group(8.4,Y1,-14.65);
      g.name='Console do timão';
      const dashMat=K.mat(0x4b414c,{roughness:.57,emissive:0x3b3445,emissiveIntensity:.35});
      const shell=K.mat(0xe0cbd0,{roughness:.42,metalness:.19,emissive:0x826a76,emissiveIntensity:.36});
      const lining=K.vcol({roughness:.56,metalness:.34,emissive:0x5f4b5b,emissiveIntensity:.42});
      const rim=K.mat(0x4b4050,{roughness:.63,emissive:0x393141,emissiveIntensity:.44});
      const glass=new T.MeshStandardMaterial({color:0xa6c9d2,transparent:true,opacity:.12,
        depthWrite:false,roughness:.22,metalness:.15,side:T.DoubleSide});
      const tube=(points,r,sides=7)=>new T.TubeGeometry(new T.CatmullRomCurve3(
        points.map(p=>new T.Vector3(...p))),12,r,sides,false);
      const panel=(w,h,d,r=.02)=>MIRA_BEVELED_PANEL(T,w,h,d,r);
      const add=(parent,name,geometry,finish,x=0,y=0,z=0,rotation={})=>{
        const mesh=K.add(geometry,finish,x,y,z,{parent,cast:false,...rotation});
        mesh.name=name;
        return mesh;
      };
      const metalBits=[];
      add(g,'Corpo moldado do console',panel(3.995,.664,.681,.058),shell,0,.573,-.037);
      add(g,'Rodapé metálico recuado do console',panel(3.880,.234,.481,.046),dashMat,0,.122,-.123);
      add(g,'Frente inclinada de instrumentos',panel(3.955,.196,.637,.052),dashMat,0,.927,.034,{rx:-.13});
      add(g,'Aba antirreflexo do console',panel(3.865,.102,.362,.044),dashMat,0,1.46,-.178,{rx:-.07});
      for(const side of [-1,1]){
        metalBits.push([panel(.086,.601,.571,.023).translate(side*1.962,.538,-.008),0xa6919b],
          [tube([[side*1.66,.719,.348],[side*1.86,.719,.372],[side*1.93,.669,.368],
            [side*1.958,.545,.324]],.017,8),0xb7999f]);
      }
      for(const x of [-1.281,0,1.281]){
        metalBits.push([panel(1.185,.381,.057,.036).translate(x,.473,.307),0x584754]);
        for(const sign of [-1,1]){
          metalBits.push([new T.CylinderGeometry(.021,.021,.024,8).rotateX(PI/2)
            .translate(x+sign*.48,.379,.344),0xc3a9a9]);
        }
      }
      K.merge(metalBits,lining,{parent:g,cast:false}).name='Tampas de serviço, parafusos e alças';

      const screen=(x,label,texture)=>{
        const monitor=K.group(x,1.195,-.035,0,g);
        monitor.rotation.x=-.22;
        monitor.name='Monitor de '+label;
        add(monitor,'Carcaça traseira do monitor',panel(1.135,.492,.133,.047),dashMat,0,0,-.021);
        const bezel=[];
        for(const y of [-.221,.221]){
          bezel.push([panel(1.107,.060,.070,.014).translate(0,y,.053),0x8893a0]);
        }
        for(const x of [-.516,.516]){
          bezel.push([panel(.080,.435,.072,.018).translate(x,0,.052),0x808990]);
        }
        K.merge(bezel,lining,{parent:monitor,cast:false}).name='Moldura com vão do visor';
        const material=new T.MeshBasicMaterial({map:texture,toneMapped:false});
        const face=add(monitor,'Tela de '+label,new T.PlaneGeometry(.952,.393),material,0,0,.062);
        add(monitor,'Vidro independente à frente da tela',new T.PlaneGeometry(.970,.410),
          glass,0,0,.083);
        const keys=[];
        for(let i=0;i<5;i++){
          keys.push([panel(.057,.022,.019,.004).translate(.101+i*.082,-.219,.097),i===0?0x91a99d:0x5b5564]);
        }
        K.merge(keys,lining,{parent:monitor,cast:false}).name='Cinco teclas do monitor';
        return {monitor,face};
      };
      const label=(ctx,category,title)=>{
        ctx.fillStyle='#14282f';ctx.fillRect(0,0,480,208);
        ctx.fillStyle='#223e49';ctx.fillRect(0,0,480,33);
        ctx.fillStyle='#ccd9ce';ctx.font='600 17px sans-serif';ctx.fillText(category,17,22);
        ctx.textAlign='right';ctx.fillText(title,463,22);ctx.textAlign='left';
      };
      const compass=K.canvasTex(480,208,(ctx)=>{
        label(ctx,'INSTRUMENTOS','LUNA D’ORO');
        for(const [cx,value,caption] of [[104,'000','RUMO'],[245,'0.0','NÓS'],[388,'12.8','PROF.']]){
          ctx.lineWidth=3;ctx.strokeStyle='#7e9d99';
          ctx.beginPath();ctx.arc(cx,112,50,.9*Math.PI,2.1*Math.PI);ctx.stroke();
          for(let i=0;i<9;i++){
            const a=Math.PI*(.88+i*.153);
            ctx.strokeStyle=i%2?'#4e6973':'#9eaa94';
            ctx.beginPath();ctx.moveTo(cx+42*Math.cos(a),112+42*Math.sin(a));
            ctx.lineTo(cx+46*Math.cos(a),112+46*Math.sin(a));ctx.stroke();
          }
          ctx.textAlign='center';ctx.fillStyle='#d4dfd1';ctx.font='700 22px monospace';
          ctx.fillText(value,cx,122);ctx.font='600 14px sans-serif';ctx.fillText(caption,cx,162);
        }
      });
      const chart=K.canvasTex(480,208,(ctx)=>{
        label(ctx,'CARTA DO PORTO','PORT HERCULE');
        const land=[[0,51],[74,48],[113,75],[114,118],[164,140],[193,150],[204,182],
          [279,197],[315,173],[322,117],[370,100],[423,123],[480,130],[480,208],[0,208]];
        ctx.fillStyle='#50665a';ctx.strokeStyle='#a1ae84';ctx.lineWidth=3;ctx.beginPath();
        land.forEach(([x,y],i)=>i?ctx.lineTo(x,y):ctx.moveTo(x,y));
        ctx.closePath();ctx.fill();ctx.stroke();
        ctx.strokeStyle='#6d8d87';ctx.lineWidth=2;
        for(let i=0;i<7;i++){ctx.beginPath();ctx.moveTo(25+i*11,44);ctx.lineTo(24+i*11,92);ctx.stroke();}
        ctx.strokeStyle='#e0ba82';ctx.setLineDash([6,6]);ctx.lineWidth=2.7;ctx.beginPath();
        ctx.moveTo(190,72);ctx.lineTo(243,94);ctx.lineTo(286,119);ctx.lineTo(300,154);ctx.stroke();ctx.setLineDash([]);
        ctx.fillStyle='#efc28a';ctx.beginPath();ctx.moveTo(296,143);ctx.lineTo(308,160);
        ctx.lineTo(289,157);ctx.closePath();ctx.fill();
        ctx.fillStyle='#b5cdc2';ctx.font='14px sans-serif';ctx.fillText('MONTE CARLO',326,190);
      });
      const radarMap=(on)=>K.canvasTex(480,208,(ctx)=>{
        label(ctx,'RADAR',on?'ATIVO':'EM ESPERA');
        ctx.strokeStyle=on?'#638f86':'#566471';ctx.lineWidth=1.2;
        for(const r of [21,41,61,79]){ctx.beginPath();ctx.arc(239,123,r,0,PI*2);ctx.stroke();}
        for(const [a,b] of [[[239,43],[239,203]],[[158,123],[320,123]]]){
          ctx.beginPath();ctx.moveTo(...a);ctx.lineTo(...b);ctx.stroke();
        }
        if(on){
          for(const [x,y,r] of [[201,96,4],[249,71,4],[277,143,5],[209,148,3],[295,103,3]]){
            ctx.fillStyle='#93ccaa';ctx.beginPath();ctx.arc(x,y,r,0,PI*2);ctx.fill();
          }
        }else{
          ctx.fillStyle='#25353d';ctx.fillRect(159,105,160,35);
          ctx.fillStyle='#e5a493';ctx.font='bold 16px sans-serif';ctx.textAlign='center';ctx.fillText('SEM VARREDURA',239,128);
        }
      });
      const active=radarMap(true),standby=radarMap(false);
      screen(-1.272,'instrumentos',compass);
      screen(0,'carta náutica',chart);
      const radar=screen(1.272,'radar',active);
      const beam=add(radar.monitor,'Varredura rotativa na tela do radar',
        new T.CircleGeometry(.151,14,-.084,.237),
        new T.MeshBasicMaterial({color:0x96d1a8,transparent:true,opacity:.48,depthWrite:false,
          side:T.DoubleSide,toneMapped:false}),-.002,-.035,.07);
      const radarOn=radar.face.material;
      const radarStandby=new T.MeshBasicMaterial({map:standby,toneMapped:false});
      radarFx.setDisplay=(on)=>{
        radar.face.material=on?radarOn:radarStandby;
        beam.visible=on;
      };
      K.tick((dt,t)=>{
        if(beam.visible)beam.rotation.z=-2.4*t;
      });

      const wheel=K.group(0,.927,.523,0,g);wheel.name='Timão com três raios e aro emborrachado';
      wheel.rotation.x=-.19;
      const rimGeo=new T.TorusGeometry(.293,.030,12,42);
      add(wheel,'Aro curvo com canais de pega',rimGeo,rim);
      add(wheel,'Cinta de metal atrás do aro',new T.TorusGeometry(.287,.015,7,36),
        chrome,0,0,-.024);
      const spokes=[];
      for(let i=0;i<3;i++){
        const a=i*2*PI/3;
        spokes.push([panel(.067,.232,.035,.02).translate(0,.158,-.020).rotateZ(a),0xc3a5ac],
          [panel(.044,.092,.026,.014).translate(0,.207,-.000).rotateZ(a),0x574a57]);
      }
      K.merge(spokes,lining,{parent:wheel,cast:false}).name='Três raios do timão com insertos';
      add(wheel,'Cubo central usinado do timão',new T.CylinderGeometry(.082,.093,.096,21).rotateX(PI/2),chrome);
      add(wheel,'Batente do eixo do timão',new T.CylinderGeometry(.058,.051,.198,14).rotateX(PI/2),dashMat,0,0,-.133);

      const throttle=K.group(.884,1.012,.367,0,g);
      throttle.name='Par de manetes sobre base de metal';
      add(throttle,'Base recortada das manetes',panel(.325,.095,.255,.041),dashMat);
      const handles=[];
      for(const x of [-.076,.076]){
        handles.push([panel(.047,.014,.160,.006).translate(x,.054,.012),0x372a3a],
          [tube([[x,.047,.014],[x,.104,.031],[x,.167,.050],[x,.221,.073]],.014),0xa9a1a6],
          [panel(.087,.067,.074,.025).translate(x,.219,.071),x>0?0x736373:0x906679]);
      }
      K.merge(handles,lining,{parent:throttle,cast:false}).name='Alavancas curvas e empunhaduras';
      const button=K.group(1.7,1.12,.355,0,g);button.name='Comando de energia do radar';
      add(button,'Berço metálico do indicador',panel(.251,.131,.056,.027),rim);
      radarFx.btn=add(button,'Indicador do radar',panel(.187,.068,.027,.023),K.glow(0x40ff80,2),0,0,.035);
      const status=K.sign('RADAR',.183,.052,0,-.094,.046,{parent:button,color:'#e2d2cb',
        w:224,h:64,size:48,font:'sans-serif'});
      status.name='Inscrição do botão do radar';
      const buttons=[];
      for(let i=0;i<9;i++){
        const x=-1.562+i*.116;
        buttons.push([new T.CylinderGeometry(.031,.030,.027,12).translate(x,.981,.281),0x736470],
          [new T.CylinderGeometry(.019,.019,.013,10).translate(x,1.002,.281),i%3===0?0xa09a8b:0x635568]);
      }
      K.merge(buttons,lining,{parent:g,cast:false}).name='Nove seletores circulares com colar de metal';
      K.col(6.35,-15,10.45,-14.25,1);

      const meshLeather=K.mat(0xe3cdca,{roughness:.74,emissive:0xa18184,emissiveIntensity:.28});
      const seatBase=panel(.645,.163,.604,.071);
      for(const x of [7.4,9.2]){
        const seat=K.group(x,Y1,-13.7,PI);seat.name='Cadeira anatômica do comandante';
        K.lathe([[0,0],[.148,0],[.154,.026],[.112,.055],[.071,.082],[.044,.147],
          [.043,.509],[.057,.554],[.083,.575],[0,.578]],chrome,0,0,0,{parent:seat,cast:false},17)
          .name='Pedestal cônico da cadeira';
        add(seat,'Assento curvo estofado',seatBase,meshLeather,0,.613,.021,{rx:-.042});
        add(seat,'Encosto reclinado com bordas curvas',panel(.505,.566,.129,.075),
          meshLeather,0,.950,-.283,{rx:-.145});
        add(seat,'Almofada lombar separada',panel(.422,.184,.071,.046),
          leatherW,0,.801,-.208,{rx:-.13});
        add(seat,'Apoio de cabeça ovalado',panel(.355,.160,.122,.050),
          leatherW,0,1.262,-.324,{rx:-.09});
        for(const side of [-1,1]){
          add(seat,'Suporte tubular do braço',tube([[side*.294,.562,-.153],[side*.321,.655,-.174],
            [side*.329,.757,-.125],[side*.334,.768,.178]],.019,8),chrome);
          add(seat,'Braço da cadeira com almofada',panel(.076,.074,.298,.022),
            meshLeather,side*.327,.786,.026);
        }
        K.colR(x,-13.7,.3,1);
      }
      K.slot(8.3,-13,8.3,-14.6,'talk',1);
    }
    // Bar do flybridge com bancada de mármore, prateleiras abertas e bancos giratórios.
    {
      const bar=K.group(4.4,Y1,-14.6);
      bar.name='Bar do flybridge com louças em prateleiras';
      const plinth=K.mat(0x525466,{roughness:.58,metalness:.34,emissive:0x474355,emissiveIntensity:.44});
      const timber=K.vcol({roughness:.76,emissive:0x6e514a,emissiveIntensity:.45});
      const glassware=new T.MeshStandardMaterial({color:0xe7d6de,transparent:true,opacity:.31,
        depthWrite:false,side:T.DoubleSide,roughness:.31,metalness:.12});
      K.add(MIRA_BEVELED_PANEL(T,2.195,.071,.852,.051),marble,0,1.077,.053,
        {parent:bar,cast:false}).name='Bancada ovalada de mármore';
      K.add(MIRA_BEVELED_PANEL(T,2.016,.065,.694,.024),plinth,0,.037,0,
        {parent:bar,cast:false}).name='Embasamento com barras de aço';
      K.add(MIRA_BEVELED_PANEL(T,2.00,.147,.687,.027),gel,0,.979,.008,
        {parent:bar,cast:false}).name='Friso claro sob a pedra';
      K.add(MIRA_BEVELED_PANEL(T,1.986,.869,.098,.032),gel,0,.502,-.295,
        {parent:bar,cast:false}).name='Fundo recuado dos compartimentos';
      for(const x of [-.960,-.32,.27,.96]){
        K.add(MIRA_BEVELED_PANEL(T,.087,.924,.690,.026),gel,x,.506,.003,
          {parent:bar,cast:false}).name='Divisória do bar';
      }
      const shelves=[];
      const panel=(w,h,d,r=.012)=>MIRA_BEVELED_PANEL(T,w,h,d,r);
      for(const y of [.188,.509,.778]){
        shelves.push([panel(1.235,.057,.511,.018).translate(-.334,y,.007),0xa7806c],
          [new T.BoxGeometry(1.235,.030,.039).translate(-.334,y+.024,.275),0xc1a190]);
      }
      for(const xx of [-.515,-.397,-.279,-.161,.026]){
        shelves.push([new T.BoxGeometry(.020,.050,.423).translate(xx,.800,.023),0xa2868a]);
      }
      K.merge(shelves,timber,{parent:bar,cast:false}).name='Prateleiras com filetes do aparador';
      const fridge=K.group(.615,0,0,0,bar);
      fridge.name='Frigobar sob a bancada';
      K.add(panel(.577,.738,.112,.035),plinth,0,.492,.271,
        {parent:fridge,cast:false}).name='Porta de metal do frigobar';
      K.add(panel(.493,.576,.029,.021),K.mat(0x6c5663,{roughness:.43,metalness:.38}),
        0,.499,.340,{parent:fridge,cast:false}).name='Painel cinza do frigobar';
      K.cyl(.017,.017,.369,chrome,-.198,.565,.369,{parent:fridge,cast:false},12).name='Alça vertical do frigobar';
      const vents=[];
      for(let i=0;i<8;i++)vents.push([new T.BoxGeometry(.040,.019,.014)
        .translate((i-3.5)*.058,.145,.336),0x403947]);
      K.merge(vents,timber,{parent:fridge,cast:false}).name='Venezianas do frigobar';

      const jug=new T.LatheGeometry([[0,0],[.053,0],[.059,.014],[.056,.207],[.053,.214],[.049,.212],
        [.047,.022],[0,.018]].map(([r,y])=>new T.Vector2(r,y)),20);
      K.add(jug,glassware,-.719,.54,-.113,{parent:bar,cast:false}).name='Jarra de vidro oca na prateleira';
      K.add(new T.TorusGeometry(.068,.008,6,20).scale(.81,1,1),glassware,
        -.639,.66,-.105,{parent:bar,cast:false}).name='Alça independente da jarra';
      const goblet=new T.LatheGeometry([[0,0],[.040,0],[.039,.009],[.009,.012],[.007,.067],
        [.014,.077],[.040,.095],[.043,.133],[.039,.135],[.036,.107],[.022,.090],[0,.082]]
        .map(([r,y])=>new T.Vector2(r,y)),16);
      K.inst(goblet,glassware,Array.from({length:5},(_,i)=>[-.811+i*.165,.216,.135]),
        {parent:bar,cast:false}).name='Cinco taças vazadas no nicho iluminado';
      const shaker=K.group(-.068,.542,.140,0,bar);
      shaker.name='Coqueteleira de aço em três peças';
      for(const [r,h,y] of [[.042,.126,.066],[.043,.031,.136],[.025,.024,.161]]){
        K.cyl(r,r*.83,h,chrome,0,y,0,{parent:shaker,cast:false},14);
      }
      K.bottles(-.80,1.12,-.15,8,.11,{parent:bar});
      K.col(3.35,-15.0,5.45,-14.15,1);
      for(const x of [3.7,4.4,5.1]){
        const stool=K.group(x,Y1,-13.75);
        stool.name='Banco do bar com pedestal e apoio circular';
        K.lathe([[0,0],[.143,0],[.147,.025],[.124,.040],[.071,.057],[.043,.084],
          [.032,.124],[.031,.666],[.057,.708],[.077,.733],[0,.742]],chrome,
          0,0,0,{parent:stool,cast:false},16).name='Base cônica e coluna do banco';
        K.add(new T.TorusGeometry(.122,.011,7,22).rotateX(Math.PI/2),chrome,0,.289,0,
          {parent:stool,cast:false}).name='Aro do apoio dos pés';
        for(const sign of [-1,1]){
          K.cyl(.008,.008,.119,chrome,sign*.057,.289,0,{parent:stool,rz:Math.PI/2,cast:false},7);
        }
        K.lathe([[0,0],[.159,0],[.174,.010],[.181,.028],[.177,.054],[.153,.067],[0,.068]],
          leatherW,0,.723,0,{parent:stool,cast:false},20).name='Assento estofado com borda arredondada';
        K.slot(x,-13.4,x,-15,'bar',1);
      }
    }
    // Mesa alta com louça, arranjo de flores e dois vasos no flybridge.
    {
      const lathe=(profile,segments=18)=>new T.LatheGeometry(profile.map(([r,y])=>new T.Vector2(r,y)),segments);
      const foliage=K.vcol({side:T.DoubleSide,roughness:.82,emissive:0x3e443b,emissiveIntensity:.48});
      const glassware=new T.MeshStandardMaterial({color:0xe2d0dd,opacity:.33,transparent:true,
        depthWrite:false,roughness:.20,metalness:.10,side:T.DoubleSide});
      const bronze=K.mat(0xac8b83,{roughness:.52,metalness:.56,emissive:0x78565e,emissiveIntensity:.42});
      const add=(parent,name,geometry,finish,x=0,y=0,z=0)=>{
        const mesh=K.add(geometry,finish,x,y,z,{parent,cast:false});
        mesh.name=name;
        return mesh;
      };
      const table=K.group(5.6,Y1,-10.8);table.name='Mesa alta de coquetel com arranjo floral';
      add(table,'Tampo circular de mármore polido',lathe([[0,0],[.389,0],[.405,.013],[.411,.025],
        [.405,.045],[.376,.055],[0,.055]],30),marble,0,1.017,0);
      add(table,'Coluna de inox e base elíptica da mesa',lathe([[0,0],[.201,0],[.205,.019],
        [.175,.043],[.077,.071],[.049,.111],[.043,.841],[.059,.912],[.126,.987],[0,1.012]],22),chrome);
      add(table,'Filete do aro sob o tampo',new T.TorusGeometry(.385,.010,6,28).rotateX(Math.PI/2),
        bronze,0,1.016,0);
      const cup=lathe([[0,0],[.037,0],[.040,.004],[.009,.012],[.007,.077],[.011,.084],
        [.027,.091],[.039,.136],[.039,.154],[.035,.155],[.034,.143],[.032,.116],[.017,.095],[0,.092]],17);
      const liquid=lathe([[0,.094],[.021,.101],[.033,.128],[0,.129]],16);
      const cocktail=K.mat(0xbe8b83,{roughness:.36,emissive:0x7b505b,emissiveIntensity:.61});
      for(let i=0;i<3;i++){
        const a=i*2*Math.PI/3+.24,x=.227*Math.sin(a),z=.227*Math.cos(a);
        add(table,'Taça vazada da mesa alta',cup,glassware,x,1.074,z);
        add(table,'Líquido separado do vidro da taça',liquid,cocktail,x,1.074,z);
      }
      add(table,'Vela curta em castiçal de vidro',lathe([[0,0],[.048,0],[.048,.037],
        [.042,.041],[.038,.037],[.037,.009],[0,.007]],15),glassware,.092,1.074,-.093);
      add(table,'Cera da vela',lathe([[0,0],[.035,0],[.035,.084],[.028,.087],[0,.081]],14),
        M.candle,.092,1.087,-.093);
      K.flame(.092,1.165,-.093,.015,0xffb47a,table);
      const bouquet=K.group(-.074,1.074,.008,0,table);bouquet.name='Vaso com três flores de pétalas abertas';
      add(bouquet,'Vaso de vidro com boca e fundo',lathe([[0,0],[.041,0],[.050,.031],[.055,.093],
        [.043,.131],[.037,.169],[.036,.171],[.032,.169],[.036,.131],[.049,.093],[.044,.035],[0,.007]],22),
        glassware);
      const petals=[];
      for(let i=0;i<3;i++){
        const a=i*2.39996,x=Math.cos(a)*.038,z=Math.sin(a)*.038,y=.198+i*.027;
        const stem=new T.CatmullRomCurve3([[0,.011,0],[x*.48,.127,z*.47],[x,y-.007,z]]
          .map(p=>new T.Vector3(...p)));
        petals.push([new T.TubeGeometry(stem,10,.0038,5,false),0x596347],
          [new T.SphereGeometry(.010,8,5).translate(x,y+.006,z),0xd3ad85]);
        for(let j=0;j<6;j++){
          petals.push([new T.SphereGeometry(1,7,5).scale(.008,.007,.020)
            .rotateX(-.35).translate(0,.005,.012).rotateY(j*Math.PI/3).translate(x,y,z),0xba7286+i*0x050303]);
        }
      }
      K.merge(petals,foliage,{parent:bouquet,cast:false}).name='Hastes e dezoito pétalas modeladas';
      K.colR(5.6,-10.8,.4*.8,1);K.ringSlots(5.6,-10.8,3,.4+.3,'talk',1);

      const potGeo=lathe([[0,0],[.155,0],[.165,.019],[.161,.054],[.164,.079],[.184,.10],
        [.217,.166],[.245,.330],[.264,.382],[.285,.395],[.286,.419],[.271,.432],
        [.250,.43],[.245,.414],[.240,.388],[.231,.347],[.193,.156],[.176,.098],[0,.084]],24);
      const soilGeo=lathe([[0,.365],[.064,.360],[.144,.369],[.184,.366],[.217,.376],[.236,.368]],18);
      const ceramic=K.mat(0xddd0d5,{roughness:.57,emissive:0x99818f,emissiveIntensity:.36});
      const vessel=(name,x,z,s)=>{
        const pot=K.group(x,Y1,z,R()*6);pot.name=name;pot.scale.setScalar(s);
        add(pot,'Vaso náutico com boca, parede interna e pé',potGeo,ceramic);
        add(pot,'Terra côncava visível abaixo da borda',soilGeo,M.soil);
        add(pot,'Anel esmaltado na borda do vaso',new T.TorusGeometry(.263,.007,7,24).rotateX(Math.PI/2),
          bronze,0,.427,0);
        add(pot,'Anel inferior do vaso',new T.TorusGeometry(.176,.011,6,24).rotateX(Math.PI/2),
          bronze,0,.104,0);
        K.colR(x,z,.3*s,1);return pot;
      };
      const palm=vessel('Palmeira pinada junto ao timão',12,-14.6,.9);
      add(palm,'Estipe com base grossa e pescoço estreito',lathe([[0,.365],[.058,.367],[.048,.434],
        [.037,.814],[.030,1.302],[.035,1.476],[0,1.476]],12),M.walnut);
      const leaflet=(a,b,w)=>{
        const vector=b.clone().sub(a);
        const side=new T.Vector3(-vector.z,0,vector.x).normalize().multiplyScalar(w);
        const mid=a.clone().lerp(b,.48);
        const p=[a,mid.clone().add(side),mid.clone().add(new T.Vector3(0,.022,0)),mid.clone().sub(side),b];
        const geo=new T.BufferGeometry();
        geo.setAttribute('position',new T.Float32BufferAttribute(p.flatMap(point=>point.toArray()),3));
        geo.setIndex([0,1,2,0,2,3,1,4,2,2,4,3]);geo.computeVertexNormals();
        return geo;
      };
      const fronds=[];
      for(let i=0;i<8;i++){
        const a=i*2.39996,out=i<5;
        const curve=new T.CatmullRomCurve3([[0,1.469,0],[.27,1.61+.012*i,0],
          [.50,1.62+.027*i,.028],[out?.813:.653,out?1.409:1.82,.054]].map(p=>new T.Vector3(...p)));
        fronds.push([new T.TubeGeometry(curve,12,.006,6,false).rotateY(a),0x78825c]);
        for(let j=1;j<=10;j++){
          const t=j/11,root=curve.getPoint(t),length=.201*Math.sin(t*Math.PI)**.58;
          for(const s of [-1,1]){
            const tip=root.clone().add(new T.Vector3(.14+t*.035,-.07-.027*t,s*length));
            fronds.push([leaflet(root,tip,.020).rotateY(a),[0x507363,0x658673,0x7f8c66][(i+j)%3]]);
          }
        }
      }
      K.merge(fronds,foliage,{parent:palm,cast:false}).name='Oito frondes com cento e sessenta folíolos';
      const shrub=vessel('Arbusto de folhas nervuradas do flybridge',-3.2,-14.6,1);
      const branches=[];
      for(let i=0;i<5;i++){
        const spread=.20+R()*.08;
        const x=(R()-.5)*.25,y=.44+.18+R()*.20,z=(R()-.5)*.25;
        const yaw=i*2.39996;
        const tip=new T.Vector3(x+.088*Math.cos(yaw),y+.135,z-.088*Math.sin(yaw));
        const stem=new T.CatmullRomCurve3([[0,.363,0],[x*.55,(y+.365)*.52,z*.56],[x,y,z],
          tip.toArray()].map(p=>new T.Vector3(...p)));
        branches.push([new T.TubeGeometry(stem,8,.008,6,false),0x766857]);
        for(let j=0;j<11;j++){
          const a=j*2.39996+yaw,base=stem.getPoint(.31+j*.061),
            direction=new T.Vector3(Math.cos(a)*(spread*.52),.030+(j%3)*.027,Math.sin(a)*(spread*.50));
          branches.push([leaflet(base,base.clone().add(direction),.035+(.009*(j%2))),
            [0x557569,0x647f6c,0x7a916d][(j+i)%3]]);
        }
      }
      K.merge(branches,foliage,{parent:shrub,cast:false}).name='Cinco ramos e cinquenta e cinco folhas';
    }
    [[-11.0, -8.8], [-8.4, -8.8], [-3.6, -8.8], [3.4, -8.8], [6.6, -8.8], [8.6, -8.8]].forEach(([x, z]) => K.slot(x, z, x, -2, 'view', 1));
    [[-3.6, -12.4], [7.6, -12.0], [11.4, -11.4], [-10.6, -11.2], [2.8, -12.6]].forEach(([x, z]) => K.slot(x, z, x + (R() - 0.5), z + 1, 'talk', 1));
    K.slot(-11.6, -9.4, -14, -2, 'selfie', 1);
    K.plight(-6.0, Y1 + 2.4, -11.8, 0xffc890, 1.0, 8);
    K.plight(7.0, Y1 + 2.4, -12.0, 0xffc890, 1.0, 8);

    // ------------------------------------------------------------ holofote de busca no guarda-corpo (missão)
    const casinoTarget = new T.Vector3(-42,14,-91);
    { const g = K.group(-6.0, Y1 + 1.0, -8.2);
      g.name = 'Holofote do flybridge';
      const caseMaterial = K.mat(0xe1e7e7,{roughness:0.42,metalness:0.29});
      K.lathe([[0,0],[0.104,0],[0.116,0.024],[0.104,0.07],[0.082,0.095],[0,0.12]],chrome,
        0,0,0,{parent:g},12);
      const yoke=K.group(0,0.105,0,0,g);
      yoke.name='Berço giratório do holofote';
      for(const side of [-1,1]) {
        K.add(MIRA_BEVELED_PANEL(T,0.036,0.285,0.069,0.017),chrome,side*0.166,0.126,0,{parent:yoke});
        K.cyl(0.049,0.049,0.036,rubber,side*0.168,0.24,0,{parent:yoke,rz:Math.PI/2},10);
      }
      K.box(0.334,0.039,0.093,chrome,0,0.021,0,{parent:yoke});
      const head=K.group(0,0.242,0,0,yoke);
      K.lathe([[0,-0.202],[0.105,-0.202],[0.124,-0.180],[0.133,-0.082],[0.146,0.116],
        [0.154,0.167],[0.152,0.201],[0.13,0.21],[0.122,0.171],[0,0.161]],caseMaterial,
        0,0,0,{parent:head,rx:Math.PI/2},18);
      K.torus(0.144,0.014,chrome,0,0,0.203,{parent:head,cast:false},5,18);
      for(const y of [-0.063,0,0.063]) K.box(0.154,0.009,0.008,rubber,0,y,-0.203,{parent:head,cast:false});
      const darkLens=K.mat(0xa5bfd3,{roughness:0.16,metalness:0.46});
      const lens=K.add(new T.SphereGeometry(1,14,7).scale(0.127,0.127,0.019),darkLens,0,0,0.209,{parent:head,cast:false});
      lens.name='Lente do holofote';
      const beamLength=87;
      const beamGeo=new T.CylinderGeometry(4.3,0.127,beamLength,18,4,true);
      beamGeo.translate(0,beamLength/2,0);beamGeo.rotateX(Math.PI/2);
      const beamMat=new T.ShaderMaterial({
        uniforms:{lightColor:{value:new T.Color(0xffe6b7)}},
        vertexShader:`varying float distanceAlong;
          void main() { distanceAlong = uv.y; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`,
        fragmentShader:`uniform vec3 lightColor; varying float distanceAlong;
          void main() { gl_FragColor = vec4(lightColor * 0.54, (1.0 - smoothstep(0.48, 1.0, distanceAlong)) * 0.22); }`,
        transparent:true,blending:T.AdditiveBlending,depthWrite:false,side:T.DoubleSide
      });
      const beam=K.add(beamGeo,beamMat,0,0,0.22,{parent:head,cast:false});
      beam.name='Feixe do holofote';
      beam.visible=false;
      beam.userData.noCol=true;
      beam.raycast=()=>{};
      const halo=K.halo(0,0,0.29,0.65,0xffe5b1,1.7,head);
      halo.visible=false;
      const sp=K.spot(-6.0,Y1+1.3,-8.2,-42,14,-91,0xffe6b7,0,109,0.08);
      const lensPosition=new T.Vector3(), ray=new T.Vector3();
      const aim=(u)=>{
        const dx=casinoTarget.x-g.position.x, dy=casinoTarget.y-(g.position.y+0.347), dz=casinoTarget.z-g.position.z;
        const yaw=(Math.atan2(dx,dz)+Math.PI*2)%(Math.PI*2);
        const pitch=-Math.atan2(dy,Math.hypot(dx,dz));
        yoke.rotation.y=u*yaw;
        head.rotation.x=T.MathUtils.lerp(0.25,pitch,u);
        head.updateWorldMatrix(true,false);
        lensPosition.set(0,0,0.22);head.localToWorld(lensPosition);
        ray.set(0,0,1).transformDirection(head.matrixWorld);
        sp.position.copy(lensPosition);
        sp.target.position.copy(lensPosition).addScaledVector(ray,100);
      };
      aim(0);
      K.colR(-6.0,-8.2,0.2,1);
      K.tell('holofote',(live)=>{
        beam.visible=true;halo.visible=true;lens.material=K.glow(0xffefcf,2.7);sp.intensity=2;
        if(live)K.anim(1.6,e=>aim(e));else aim(1);
      },()=>{
        beam.visible=false;halo.visible=false;lens.material=darkLens;sp.intensity=0;aim(0);
      });
    }

    // Arco de alumínio com equipamentos separados e ferragens de convés.
    {
      const top=Y1+3.5,z=-19.5,arch=K.group(0,top,z);arch.name='Arco de alumínio do passadiço';
      const joints=K.vcol({roughness:.62,metalness:.29,emissive:0x786675,emissiveIntensity:.40});
      const footplate=deckPart(.84,.114,1.149,.074);
      const legProfile=new T.Shape();
      legProfile.moveTo(4.392,.068);
      legProfile.quadraticCurveTo(4.340,1.36,4.176,2.37);
      legProfile.quadraticCurveTo(4.089,2.97,3.835,3.260);
      legProfile.lineTo(4.382,3.461);
      legProfile.quadraticCurveTo(4.677,3.07,4.747,2.42);
      legProfile.quadraticCurveTo(4.920,1.43,5.023,.068);
      legProfile.closePath();
      const strut=new T.ExtrudeGeometry(legProfile,{depth:.670,bevelEnabled:true,bevelSize:.065,
        bevelThickness:.065,bevelSegments:2,curveSegments:7}).translate(0,0,-.335);
      const bolts=[],fittings=[];
      for(const side of [-1,1]){
        K.add(footplate,chrome,side*4.706,.076,0,{parent:arch,cast:false})
          .name='Sapata aparafusada do arco';
        const pillar=K.add(strut,gel,0,0,0,{parent:arch,s:[side,1,1],cast:false});
        pillar.name='Pilar inclinado com perfil contínuo';
        for(const dx of [-.285,.285])for(const dz of [-.398,.398]){
          bolts.push([side*4.706+dx,.144,dz]);
        }
        fittings.push([deckRod([side*4.835,.189,.352],[side*4.780,1.353,.352],.013),0x948993],
          [deckRod([side*4.780,1.353,.352],[side*4.635,2.393,.351],.013),0x8d818e],
          [deckPart(.346,.077,.614,.021).translate(side*4.208,3.205,.040),0xa3939b]);
      }
      K.inst(new T.CylinderGeometry(.027,.027,.020,8),chrome,bolts,{parent:arch,cast:false})
        .name='Oito parafusos nas sapatas do arco';
      K.merge(fittings,joints,{parent:arch,cast:false}).name='Frisos e junções dos dois pilares';
      K.add(deckPart(10.14,.465,.946,.144),gel,0,3.405,0,{parent:arch,cast:false})
        .name='Travessa chanfrada do arco do passadiço';
      K.add(deckPart(9.80,.080,.796,.046),chrome,0,3.213,.018,{parent:arch,cast:false})
        .name='Friso de alumínio abaixo da travessa';
      K.add(deckPart(9.50,.025,.033,.009),K.glow(0xffccad,1.35),0,3.224,.438,
        {parent:arch,cast:false}).name='Luz de serviço encastrada no arco';

      const radomeWhite=K.mat(0xded5d9,{roughness:.47,metalness:.07,emissive:0xa38595,emissiveIntensity:.28});
      const radomeProfile=[[0,0],[.390,0],[.465,.070],[.510,.145],[.528,.271],[.519,.416],
        [.476,.538],[.420,.631],[.332,.703],[.213,.751],[.080,.768],[0,.770]];
      const radomeShell=new T.LatheGeometry(radomeProfile.map(([r,y])=>new T.Vector2(r,y)),26);
      const seam=new T.TorusGeometry(.525,.0089,6,30).rotateX(Math.PI/2);
      for(const x of [-3.18,3.18]){
        const radome=K.group(x,3.685,0,0,arch);
        radome.name='Radome de satélite com flange e junta';
        K.lathe([[0,0],[.284,0],[.301,.023],[.275,.050],[.189,.131],[.208,.180],
          [.429,.193],[.441,.220],[0,.225]],chrome,0,0,0,{parent:radome,cast:false},21)
          .name='Base flangeada do radome';
        K.add(radomeShell,radomeWhite,0,.221,0,{parent:radome,cast:false})
          .name='Carcaça oval fechada do radome';
        K.add(seam,gelM,0,.480,0,{parent:radome,cast:false}).name='Junção equatorial do radome';
        const screws=[];
        for(let i=0;i<10;i++){
          const a=i*Math.PI/5;screws.push([.260*Math.cos(a),.052,.260*Math.sin(a),a]);
        }
        K.inst(new T.CylinderGeometry(.016,.017,.013,8),chrome,
          screws,{parent:radome,cast:false}).name='Dez parafusos de fixação do radome';
        K.add(deckRod([0,.117,-.20],[0,.016,-.426],.010),rubber,0,0,0,{parent:radome,cast:false})
          .name='Passagem do cabo pela base do radome';
      }
      const whipMaterial=K.mat(0xe1d1d9,{roughness:.56,metalness:.20,emissive:0x93808e,emissiveIntensity:.43});
      for(const [index,[x,h,tilt]] of [[-4.64,3.00,-.073],[-4.20,2.20,-.045],[4.28,2.62,.069],
        [4.71,3.36,.139]].entries()){
        const aerial=K.group(x,3.662,.191,0,arch);aerial.name='Antena de chicote '+(index+1);
        K.lathe([[0,0],[.068,0],[.069,.016],[.053,.038],[.038,.069],[.033,.126],[0,.139]],
          chrome,0,0,0,{parent:aerial,cast:false},12).name='Base isolante do chicote';
        const path=new T.CatmullRomCurve3([[0,.112,0],[tilt*.09,h*.34,-.004],[tilt*.48,h*.72,-.024],
          [tilt,h,-.049]].map(p=>new T.Vector3(...p)));
        K.add(new T.TubeGeometry(path,13,.012,6,false),whipMaterial,0,0,0,
          {parent:aerial,cast:false}).name='Haste flexível da antena';
        for(const y of [.053,.085]){
          K.torus(.040,.005,navy,0,y,0,{parent:aerial,rx:Math.PI/2,cast:false},5,12);
        }
      }

      const horn=K.group(1.55,3.794,.177,0,arch);horn.name='Buzina náutica com garganta vazada';
      const hornGeo=new T.LatheGeometry([[0,0],[.039,0],[.048,.021],[.050,.108],[.067,.206],
        [.108,.296],[.137,.342],[.140,.353],[.121,.355],[.111,.330],[.086,.299],[.052,.216],
        [.036,.119],[.028,.050],[0,.042]].map(([r,y])=>new T.Vector2(r,y)),20).rotateX(Math.PI/2);
      K.add(hornGeo,chrome,0,0,0,{parent:horn,cast:false}).name='Corneta aberta por dentro';
      K.torus(.129,.008,gelM,0,0,.350,{parent:horn,cast:false},5,21);
      K.add(deckPart(.137,.065,.128,.027),rubber,0,-.098,.094,
        {parent:horn,cast:false}).name='Berço com amortecimento da buzina';
      K.add(deckRod([0,-.102,.093],[0,-.027,.154],.020),chrome,0,0,0,{parent:horn,cast:false});
      // radar de barra girando
      const radar = K.group(0, top + 3.75, z);
      radar.name='Radar giratório do iate';
      K.lathe([[0,0],[.367,0],[.379,.016],[.337,.047],[.303,.075],[0,.075]],
        chrome,0,3.654,0,{parent:arch,cast:false},20).name='Base aparafusada do motor do radar';
      K.lathe([[0,-0.168],[0.265,-0.168],[0.301,-0.117],[0.256,0.043],[0.199,0.147],[0.159,0.196],[0,0.196]],
        gel,0,0,0,{parent:radar},14);
      const bar=K.group(0,0.32,0,0,radar);
      bar.name='Antena móvel do radar';
      K.add(MIRA_BEVELED_PANEL(T,3.03,0.236,0.263,0.10),gel,0,0,0,{parent:bar});
      K.add(MIRA_BEVELED_PANEL(T,2.79,0.105,0.03,0.039),navy,0,-0.009,0.143,{parent:bar,cast:false});
      K.box(2.62,0.017,0.017,gelM,0,0.014,0.163,{parent:bar,cast:false});
      for(const x of [-1.40,1.40]) K.box(0.084,0.095,0.034,chrome,x,-0.011,0.129,{parent:bar,cast:false});
      radarFx.on = true;
      // Luz de estado com lente Fresnel, colar metálico e diodos internos.
      const beacon=K.group(0,top+4.35,z);beacon.name='Farol do radar';
      const paleLamp=K.glow(0xffead0,2.1),redLamp=K.glow(0xff2033,3.25);
      radarFx.beacon=K.lathe([[0,-.078],[.047,-.078],[.064,-.052],[.063,.053],
        [.045,.071],[0,.071]],paleLamp,0,0,0,{parent:beacon,cast:false},16);
      radarFx.beacon.name='Lâmpada da antena';
      const bandProfile=[[.078,-.087],[.088,-.085]];
      for(let i=0;i<7;i++){
        const y=-.079+i*.023;
        bandProfile.push([.091,y],[.104,y+.007],[.103,y+.011],[.093,y+.017]);
      }
      bandProfile.push([.088,.090],[.080,.092],[.077,.083],[.078,-.087]);
      const crystal=K.mat(0xf8e5d7,{roughness:.18,metalness:.09,transparent:true,opacity:.46,
        depthWrite:false,emissive:0xe5ae94,emissiveIntensity:.48,side:T.DoubleSide});
      K.lathe(bandProfile,crystal,0,0,0,{parent:beacon,cast:false},28)
        .name='Lente Fresnel com sete prismas da luz de estado';
      const collars=[];
      for(const y of [-.093,.090]){
        K.torus(.091,.011,chrome,0,y,0,{parent:beacon,rx:Math.PI/2,cast:false},6,18)
          .name='Anel de retenção da lente';
        K.lathe([[0,-.019],[.093,-.019],[.108,-.008],[.104,.009],[.087,.018],[0,.018]],
          chrome,0,y,0,{parent:beacon,cast:false},20).name='Tampa flangeada do farol';
        for(let i=0;i<6;i++){
          const a=i*Math.PI/3;collars.push([.098*Math.sin(a),y+.014,.098*Math.cos(a),a]);
        }
      }
      K.inst(new T.CylinderGeometry(.0065,.0065,.011,6),chrome,collars,{parent:beacon,cast:false})
        .name='Doze parafusos da tampa do radar';
      K.lathe([[0,0],[.066,0],[.068,.022],[.041,.056],[.032,.553],[.035,.580],[0,.580]],
        chrome,0,3.671,0,{parent:arch,cast:false},11).name='Haste do farol de estado do radar';
      const signalMask=K.canvasTex(96,96,(c,w,h)=>{
        const light=c.createRadialGradient(w*.5,h*.5,0,w*.5,h*.5,w*.5);
        for(const [r,a] of [[0,.97],[.18,.70],[.39,.26],[.65,.042],[1,0]]){
          light.addColorStop(r,'rgba(255,212,204,'+a+')');
        }
        c.fillStyle=light;c.fillRect(0,0,w,h);
      });
      const flare=new T.Sprite(new T.SpriteMaterial({map:signalMask,color:0xff303d,transparent:true,
        opacity:0,depthWrite:false,blending:T.AdditiveBlending,toneMapped:false}));
      flare.name='Halo vermelho pulsante centrado na lente';
      flare.scale.set(.82,.82,1);flare.visible=false;beacon.add(flare);radarFx.halo=flare;
      const lensState=alert=>{
        radarFx.beacon.material=alert?redLamp:paleLamp;
        crystal.color.set(alert?0xf57078:0xf8e5d7);
        crystal.emissive.set(alert?0xd42630:0xe5ae94);
        crystal.emissiveIntensity=alert?.68:.48;
      };
      K.tick((dt,t)=>{
        if(radarFx.on){bar.rotation.y+=dt*2.4;return;}
        const phase=Math.max(0,Math.sin(t*9)),strength=phase**2;
        flare.visible=strength>.018;
        flare.material.opacity=.71*strength;
        flare.scale.set(.68+.40*strength,.68+.40*strength,1);
        crystal.emissiveIntensity=.38+.53*strength;
      });
      let radarSequence=0;
      K.tell('radar',(live)=>{
        const action=++radarSequence;
        radarFx.on=false;
        bar.rotation.y=0;
        lensState(true);
        radarFx.btn.material=K.glow(0xff3030,2.2);
        radarFx.setDisplay(false);
        if(live)K.anim(.8,e=>{
          if(action===radarSequence)bar.rotation.y=e*.6;
        });
      },()=>{
        ++radarSequence;
        radarFx.on=true;
        lensState(false);
        radarFx.btn.material=K.glow(0x40ff80,2);
        radarFx.halo.visible=false;radarFx.halo.material.opacity=0;
        radarFx.setDisplay(true);
      });
      const courtesy=K.group(-4.685,3.61,.269,0,arch);courtesy.name='Mastro com bandeira de cortesia';
      K.lathe([[0,0],[.052,0],[.053,.032],[.038,.072],[.022,.125],[.017,2.83],
        [.021,2.903],[.012,2.971],[0,2.971]],chrome,0,0,0,{parent:courtesy,cast:false},12)
        .name='Haste própria para a bandeira de cortesia';
      K.sphere(.032,goldLine,0,2.978,0,{parent:courtesy,cast:false},10,7);
      const colors=K.canvasTex(96,64,(c,w,h)=>{
        c.fillStyle='#bb465b';c.fillRect(0,0,w,h*.5);
        c.fillStyle='#e3d5d3';c.fillRect(0,h*.5,w,h*.5);
        for(const y of [2,h*.5-1,h-2]){
          c.fillStyle='rgba(108,82,102,.35)';c.fillRect(1,y,w-2,1);
        }
        c.fillStyle='rgba(126,98,108,.24)';c.fillRect(1,0,3,h);c.fillRect(w-3,0,2,h);
      });
      const cf=new T.Mesh(flagGeo(.90,.60),K.texMat(colors,{side:T.DoubleSide,roughness:.88,
        relief:.24,emissive:0x80626e,emissiveIntensity:.36}));
      cf.name='Bandeira de cortesia de Mônaco';
      cf.userData={w:.90,ph:2};cf.position.set(.014,2.672,0);cf.rotation.y=-Math.PI/2+.4;
      courtesy.add(cf);flags.push(cf);
      for(const y of [2.398,2.945]){
        K.torus(.026,.0059,goldLine,0,y,0,{parent:courtesy,rx:Math.PI/2,cast:false},5,15)
          .name='Abraçadeira da bandeira de cortesia';
      }
    }

    // As estações longitudinais continuam da quilha ao convés, inclusive nas faixas pintadas.
    const motorStations=[
      [0,.83,.00],[.033,.946,.00],[.090,.992,.00],[.254,1,.007],
      [.465,.99,.028],[.609,.918,.048],[.734,.765,.077],[.834,.552,.107],
      [.918,.327,.153],[.969,.149,.183],[1,.023,.202],
    ];
    const sailStations=[
      [0,.697,0],[.065,.801,0],[.189,.953,.026],[.355,1,.042],
      [.516,.934,.073],[.672,.770,.108],[.810,.510,.140],
      [.917,.257,.192],[.970,.117,.254],[1,.018,.309],
    ];
    const deckSlice=(stations,length,beam,freeboard,lift)=>stations.map(([along,side,sheer])=>[
      beam*.5*side,WY+freeboard+lift*sheer,-length*along,
    ]);
    const hullSurface=(stations,lower,upper)=>{
      const p=[],tex=[],index=[];
      const end=stations.length-1;
      for(const sign of [-1,1])for(const [i,[half,sheer,z]] of stations.entries()){
        for(const [row,line] of [lower,upper].entries()){
          const [width,height,heightSheer]=line;
          p.push(sign*half*width, height+(sheer-stations[0][1])*heightSheer,z);
          tex.push(i/end,row);
        }
      }
      const right=stations.length*2;
      for(let i=0;i<end;i++){
        const a=2*i,b=a+2;
        index.push(a,a+1,b,b,a+1,b+1);
        index.push(right+a,right+b,right+a+1,right+b,right+b+1,right+a+1);
      }
      index.push(0,right,right+1,0,right+1,1);
      const rear=end*2;
      index.push(rear,rear+1,right+rear+1,rear,right+rear+1,right+rear);
      const g=new T.BufferGeometry();
      g.setAttribute('position',new T.Float32BufferAttribute(p,3));
      g.setAttribute('uv',new T.Float32BufferAttribute(tex,2));
      g.setIndex(index); g.computeVertexNormals();
      return g;
    };
    const hullDeck=(stations,len,beam,stripWidth)=>{
      const p=[],uv=[],faces=[];
      for(const [i,[half,y,z]] of stations.entries()){
        for(const side of [-1,1]){
          const x=side*half*stripWidth;
          p.push(x,y+.007,z);uv.push(x/(beam*.50)+.5,-z/len*3.6);
        }
        if(i){
          const a=2*(i-1),b=a+2;
          faces.push(a,a+1,b,b,a+1,b+1);
        }
      }
      const g=new T.BufferGeometry();
      g.setAttribute('position',new T.Float32BufferAttribute(p,3));
      g.setAttribute('uv',new T.Float32BufferAttribute(uv,2));
      g.setIndex(faces);
      g.computeVertexNormals();
      return g;
    };
    const marinaWarm=K.mat(0xefbea0,{roughness:.71,emissive:0xcd8d6c,emissiveIntensity:.72});
    const marinaWhite=K.mat(0xeadfd2,{roughness:.47,metalness:.12,emissive:0x9a7881,emissiveIntensity:.29});
    const marinaFrame=K.vcol({roughness:.44,metalness:.56,emissive:0x67515a,emissiveIntensity:.41});
    const marinaTeak=K.texMat(teakTex,{color:0xb69987,roughness:.67,emissive:0x6f4a54,emissiveIntensity:.37});
    const marinaUnderwater=K.mat(0x524555,{roughness:.77,emissive:0x463a4d,emissiveIntensity:.36});
    const marinaHull=(parent,{length,beam,freeboard,sheer,paint,stripe,sail=false})=>{
      const stations=deckSlice(sail?sailStations:motorStations,length,beam,freeboard,sheer);
      const under=[sail?.27:.61,WY-(sail?.62:.69),0],bootBottom=[.83,WY-.093,0];
      const bootTop=[.91,WY+.104,0],lipBottom=[.982,WY+freeboard-.090,1],deck=[1,WY+freeboard,1];
      const series=[
        [under,bootBottom,marinaUnderwater,'Bojo em V abaixo da linha d’água'],
        [bootBottom,bootTop,stripe,'Faixa de flutuação seguindo o bojo'],
        [bootTop,lipBottom,paint,'Costado com proa levantada e popa curva'],
        [lipBottom,deck,marinaWhite,'Friso contínuo na borda do convés'],
      ];
      for(const [lo,hi,mat,label] of series){
        K.add(hullSurface(stations,lo,hi),mat,0,0,0,{parent,cast:false}).name=label;
      }
      K.add(hullDeck(stations,length,beam,1),marinaTeak,0,0,0,{parent,cast:false})
        .name='Convés de teca com proa e popa recortadas';
      return stations;
    };
    const yachtSides=[
      [0,.86],[.05,.96],[.14,1],[.60,1],[.82,.93],[.95,.76],[1,.56],
    ];
    const cabinBand=(stations,width,topNarrow,lo,hi)=>{
      const p=[],uv=[],faces=[],n=stations.length;
      const narrowX=width*topNarrow;
      for(const side of [-1,1])for(const [i,[z,fraction]] of stations.entries()){
        const x=side*width*fraction*.5;
        const mid=stations[3][0];
        p.push(x,lo,z+(mid-z)*lo*.026,side*narrowX*fraction*.5,hi,z+(mid-z)*hi*.026);
        uv.push(i/(n-1),0,i/(n-1),1);
      }
      const other=n*2;
      for(let i=0;i<n-1;i++){
        const a=i*2,b=a+2;
        faces.push(a,a+1,b,b,a+1,b+1);
        faces.push(other+a,other+b,other+a+1,other+b,other+b+1,other+a+1);
      }
      faces.push(0,other,other+1,0,other+1,1);
      const tip=2*(n-1);
      faces.push(tip,tip+1,other+tip+1,tip,other+tip+1,other+tip);
      const g=new T.BufferGeometry();
      g.setAttribute('position',new T.Float32BufferAttribute(p,3));
      g.setAttribute('uv',new T.Float32BufferAttribute(uv,2));
      g.setIndex(faces);g.computeVertexNormals();return g;
    };
    const cabinCap=(stations,width,at)=>{
      const vertices=[],uv=[],faces=[];
      for(const [i,[z,fraction]] of stations.entries()){
        const inset=z+(stations[3][0]-z)*at*.026;
        vertices.push(-width*fraction*.5,at,inset,width*fraction*.5,at,inset);
        uv.push(0,i/(stations.length-1),1,i/(stations.length-1));
        if(i)faces.push(i*2-2,i*2-1,i*2,i*2,i*2-1,i*2+1);
      }
      const g=new T.BufferGeometry();
      g.setAttribute('position',new T.Float32BufferAttribute(vertices,3));
      g.setAttribute('uv',new T.Float32BufferAttribute(uv,2));
      g.setIndex(faces);g.computeVertexNormals();return g;
    };
    const marinaGlass=K.texMat(K.canvasTex(128,40,(ctx,w,h)=>{
      const gradient=ctx.createLinearGradient(0,0,0,h);
      for(const [stop,color] of [[0,'#353245'],[.33,'#57536b'],[.60,'#756175'],[.73,'#a87276'],[1,'#322e44']]){
        gradient.addColorStop(stop,color);
      }
      ctx.fillStyle=gradient;ctx.fillRect(0,0,w,h);
    }),{roughness:.24,metalness:.38,envMapIntensity:1.06,emissive:0x59454f,emissiveIntensity:.38});
    const marinaCabin=(g,width,length,y,center,high,close)=>{
      const house=K.group(0,y,center,0,g);house.name='Deckhouse com janelas corridas e caixilharia náutica';
      const stations=yachtSides.map(([along,spread])=>[-length*(along-.5),spread]);
      const levels=[0,.32*high,.81*high,high];
      const widths=[1.034,1.007,.923,.861];
      for(let r=0;r<3;r++){
        K.add(cabinBand(stations,width*widths[r],widths[r+1]/widths[r],levels[r],levels[r+1]),
          r===1?marinaGlass:marinaWhite,0,0,0,{parent:house,cast:false})
          .name=['Faixa inferior do deckhouse','Vidros contínuos do deckhouse','Testeira externa do teto'][r];
      }
      K.add(cabinCap(stations,width*.861,high+.003),marinaWhite,0,0,0,{parent:house,cast:false})
        .name='Teto recortado do deckhouse';
      const parts=[];
      for(const side of [-1,1]){
        for(let i=0;i<stations.length;i++){
          const [z,spread]=stations[i];
          if(!close&&i%2===1)continue;
          const x=side*width*spread*.5;
          parts.push([deckRod([x*1.013,levels[1],z],[x*.932,levels[2],z+.023],close?.032:.045),0xb8a8b0]);
          if(i+1===stations.length)continue;
          const [z2,spread2]=stations[i+1];
          parts.push([deckRod([x*1.014,levels[1]+.006,z],
            [side*width*spread2*.507,levels[1]+.006,z2],.026),0x997d89]);
          parts.push([deckRod([x*.932,levels[2]-.010,z],
            [side*width*spread2*.466,levels[2]-.010,z2],.023),0xbba1a8]);
        }
      }
      for(const [z,spread] of [stations[0],stations.at(-1)]){
        for(const k of [-.27,0,.27]){
          parts.push([deckRod([width*spread*k,levels[1],z+Math.sign(z)*.018],
            [width*spread*k*.925,levels[2],z*Math.pow(.99,Math.abs(z)*.13)],.032),0xbda9b3]);
        }
      }
      K.merge(parts,marinaFrame,{parent:house,cast:false}).name='Montantes inclinados e peitoril do deckhouse';
      return house;
    };
    const marinaDeckRail=(g,stations,close)=>{
      const silver=0xb6a4b0,steel=0x89818e,ribs=[],posts=[];
      const list=close?stations:stations.filter((_,i)=>i%2===0||i===stations.length-1);
      for(const side of [-1,1])for(const [i,[width,y,z]] of list.entries()){
        const x=width*side*.970;
        if(i!==list.length-1)posts.push([x,y+.39,z+.006]);
        if(i===0)continue;
        const [prevWidth,prevY,prevZ]=list[i-1];
        for(const above of close?[.44,.80]:[.80]){
          ribs.push([deckRod([prevWidth*side*.970,prevY+above,prevZ],[x,y+above,z],.030),silver]);
        }
      }
      const [width,y,z]=list[0];
      for(const side of [-1,1]){
        posts.push([side*width*.40,y+.39,z+.005]);
        ribs.push([deckRod([side*width*.82,y+.79,z],[side*width*.30,y+.79,z],.031),steel]);
      }
      K.merge(ribs,marinaFrame,{parent:g,cast:false}).name='Corrimão de inox acompanhando a borda';
      K.inst(new T.CylinderGeometry(.022,.036,.80,6),chrome,posts,{parent:g,cast:false}).name='Balaústres ancorados à borda do convés';
    };
    const yachtAft=(g,beam,length,dy,acc,close)=>{
      const stern=K.group(0,dy,0,0,g);stern.name='Lounge e solário da popa vizinha';
      const upholstery=K.mat(acc,{roughness:.86,emissive:acc,emissiveIntensity:.26});
      const width=Math.min(5.0,beam*.56),z=-length*.155;
      const seat=deckPart(width-.145,.095,.670,.021);
      K.add(deckPart(width,.366,.754,.062),marinaWhite,0,.200,z,{parent:stern,cast:false})
        .name='Banco estofado da popa';
      K.add(deckPart(width,.339,.141,.037),marinaWhite,0,.519,z-.335,{parent:stern,cast:false,rx:-.11})
        .name='Encosto da popa';
      K.add(seat,upholstery,0,.411,z+.024,{parent:stern,cast:false}).name='Almofada longa colorida';
      const loungeGeo=deckPart(.714,.163,1.786,.049);
      const chaiseHead=deckPart(.659,.101,.643,.038);
      for(const s of [-1,1]){
        const chair=K.group(beam*.258*s,.095,-1.35,s*.08,stern);
        chair.name='Cama solar da embarcação vizinha';
        K.add(loungeGeo,marinaWhite,0,.105,0,{parent:chair,cast:false});
        K.add(chaiseHead,upholstery,0,.294,-.591,{parent:chair,rx:.35,cast:false});
        if(close)K.add(wovenTowel,deckTowelMaterial(acc),0,.192,.339,{parent:chair,cast:false});
      }
      const table=K.group(0,0,z+1.19,0,stern);table.name='Mesa baixa com base torneada';
      K.lathe([[0,0],[.250,0],[.262,.026],[.19,.056],[.068,.10],[.069,.359],
        [.105,.412],[.414,.421],[.456,.441],[.454,.474],[.418,.493],[0,.493]],
        marinaTeak,0,0,0,{parent:table,cast:false},close?16:10);
      if(close){
        K.lathe([[0,0],[.073,0],[.082,.010],[.045,.064],[.046,.154],[.062,.197],
          [.082,.235],[.079,.262],[.067,.261],[.071,.239],[.053,.199],[0,.163]],marinaWhite,
          0,.493,0,{parent:table,cast:false},11).name='Vaso baixo da mesa de popa';
        for(const s of [-1,1])K.add(coupeGeo,coupeGlass,s*.224,.494,.104,{parent:table,cast:false});
      }
    };
    const yachtRadar=(g,y,z,mast,style,close)=>{
      const post=K.group(0,y,z,0,g);post.name='Mastro e instrumentos da embarcação vizinha';
      const parts=[],radar=[];
      const frost=0xe8ddd2,shadow=0xb095a3;
      if(style==='arch'){
        for(const s of [-1,1]){
          const a=[s*.97,.015,.11],b=[s*.67,mast*.82,.09],c=[s*.43,mast*.96,.04];
          parts.push([deckRod(a,b,.089),frost],[deckRod(b,c,.095),frost]);
        }
        parts.push([deckRod([-.44,mast*.96,.04],[.44,mast*.96,.04],.094),frost]);
      }else{
        parts.push([deckRod([0,.055,.22],[0,mast,.01],style==='sport'?.076:.095),frost]);
        parts.push([deckRod([-.64,mast*.60,.07],[.64,mast*.60,.07],.036),shadow]);
        if(close)for(const s of [-1,1]){
          parts.push([deckRod([s*.39,.081,.35],[0,mast*.67,.01],.031),frost]);
        }
      }
      const navY=mast*(style==='arch'?.97:1);
      parts.push([deckPart(1.28,.103,.171,.033).translate(0,navY+.085,0),frost],
        [new T.SphereGeometry(1,10,6).scale(.165,.118,.165).translate(0,navY+.182,0),frost]);
      for(const s of [-1,1]){
        if(close)parts.push([deckRod([s*.326,navY,.04],[s*.451,navY+.61,.08],.017),shadow]);
        radar.push([new T.SphereGeometry(.058,8,5).translate(s*.715,navY*.62,.06),s<0?0xc82d48:0x4fa68e]);
      }
      K.merge(parts,marinaFrame,{parent:post,cast:false}).name='Braços e antena do mastro';
      K.merge(radar,K.vcol({roughness:.50,emissive:0x9c7268,emissiveIntensity:.58}),
        {parent:post,cast:false}).name='Luzes náuticas de bombordo e boreste';
    };
    const pierCleats=[],pierRope=new T.LineBasicMaterial({color:0xaf9291});
    const bowEye=new T.TorusGeometry(.032,.009,5,11);
    const tieAtQuay=(boat,length,beam,deckY,bowLift)=>{
      const ropes=[],anchor=new T.Vector3();
      for(const side of [-1,1]){
        const x=boat.position.x+side*beam*.235,foot=[x,WY+2.57,-71.17];
        const eye=[side*beam*.071,deckY+bowLift+.056,-length*.947];
        K.add(bowEye,chrome,...eye,{parent:boat,cast:false}).name='Olhal de amarração da proa';
        const curve=new T.BufferGeometry(),vertex=new T.BufferAttribute(new Float32Array(18),3);
        curve.setAttribute('position',vertex.setUsage(T.DynamicDrawUsage));
        const cable=new T.Line(curve,pierRope);cable.frustumCulled=false;
        cable.name='Cabo da proa ao cunho do cais';K.root.add(cable);
        ropes.push({eye,foot,vertex});
        pierCleats.push([x,WY+2.55,foot[2],side*.18]);
      }
      const attach=()=>{
        boat.updateMatrix();
        for(const {eye,foot,vertex} of ropes){
          anchor.set(...eye).applyMatrix4(boat.matrix);
          for(let i=0;i<6;i++){
            const t=i/5;
            vertex.setXYZ(i,T.MathUtils.lerp(anchor.x,foot[0],t),
              T.MathUtils.lerp(anchor.y,foot[1],t)-.19*Math.sin(t*Math.PI),
              T.MathUtils.lerp(anchor.z,foot[2],t));
          }
          vertex.needsUpdate=true;
        }
      };
      K.tick(attach);attach();
    };
    // As seis embarcações próximas recebem ferragens individuais; o cais usa a mesma construção em menor escala.
    const yacht=(cx,sz,length,beam,o={})=>{
      const close=length>32,style=o.style||'cruiser',freeboard=o.fb||1.6,tiers=o.tiers||2;
      const group=K.group(cx,0,sz,o.ry||0);group.name=o.name?'Iate '+o.name:'Iate da marina';
      const hullTint=K.mat(o.hull??0xe5dbd4,{roughness:.41,metalness:.14,envMapIntensity:.66,
        emissive:o.hull??0x9a7781,emissiveIntensity:.26});
      const boot=K.mat(o.boot??0x534b64,{roughness:.51,emissive:0x51404f,emissiveIntensity:.36});
      const sheer=style==='sport'?1.64:1.22;
      const positions=marinaHull(group,{length,beam,freeboard,sheer,paint:hullTint,stripe:boot});
      const deckY=WY+freeboard;
      const center=-length*(style==='sport'?.446:.386);
      const high=style==='sport'?1.25:style==='arch'?1.37:1.46;
      for(let i=0;i<tiers;i++){
        const width=beam*(.842-i*.154),size=length*(.436-i*.090);
        marinaCabin(group,width,size,deckY+i*(high+.016),center-i*.49,high,close);
      }
      const mastY=deckY+tiers*(high+.016);
      yachtRadar(group,mastY-.016,center-.68,o.mast??1.6,style,close);
      yachtAft(group,beam,length,deckY,o.acc??0x658d90,close);
      marinaDeckRail(group,positions,close);
      if(close){
        const glazing=[];
        const visor=deckPart(.83,.184,.058,.028),grommet=deckPart(.913,.244,.042,.038);
        for(const side of [-1,1]){
          for(const [i,[w,y,z]] of positions.slice(2,7).entries()){
            const yaw=side<0?-Math.PI/2:Math.PI/2;
            const x=side*w*.959,at=WY+freeboard*.671+(y-deckY)*.59;
            glazing.push([grommet.clone().rotateY(yaw).translate(x,at,z+.123),0xb1a0a9],
              [visor.clone().rotateY(yaw).translate(x+side*.021,at,z+.123),i%2?0x625469:0x50445b]);
          }
        }
        K.merge(glazing,marinaFrame,{parent:group,cast:false}).name='Vigias ovaladas do costado';
        const deckCleats=[];
        for(const side of [-1,1]){
          for(const z of [-.37,-length*.874]){
            const p=z> -1?positions[1]:positions[8],height=p[1]+.074,x=p[0]*side*.67;
            deckCleats.push([deckPart(.200,.062,.075,.021).translate(x,height,z),0x9a8995],
              [deckRod([x-.143,height+.064,z],[x+.143,height+.064,z],.031),0xbaa8b0]);
          }
        }
        K.merge(deckCleats,marinaFrame,{parent:group,cast:false}).name='Quatro cunhos com bases no convés';
      }
      if(o.name){
        K.sign(o.name,beam*.49,.431,0,WY+freeboard*.59,.024,{
          parent:group,color:style==='sport'?'#ead2bc':'#403848',font:'Georgia, serif',size:64,
        }).name='Nome da embarcação no espelho de popa';
      }
      K.add(deckPart(.72,.043,.055,.013),marinaWarm,0,deckY-.159,.083,{parent:group,cast:false})
        .name='Luz de cortesia embutida na popa';
      const phase=R()*6;
      K.tick((dt,t)=>{
        group.position.y=Math.sin(t*.7+phase)*.05;
        group.rotation.z=Math.sin(t*.5+phase)*.006;
      });
      if(!close)tieAtQuay(group,length,beam,deckY,.170*sheer);
    };
    yacht(-25.5,8.5,44,10,{tiers:2,name:'SEABREEZE',acc:0xbe725e,mast:1.4,style:'arch'});
    yacht(25.5,8,42,9.6,{tiers:2,name:'ARIA',acc:0x4b9791,hull:0x303d59,boot:0xb38b67,mast:1.4,style:'sport'});
    yacht(-40,6,52,11,{tiers:3,name:'VALKYRIE',acc:0xc59e6b,mast:2.6,style:'cruiser'});
    yacht(41,5,48,10.5,{tiers:3,name:'BLUE HORIZON',acc:0xa78ba9,hull:0xaeb7c1,mast:2.6,style:'arch'});
    yacht(-55,4,40,9,{tiers:2,acc:0x6a9093,style:'cruiser'});
    yacht(56,3,38,8.8,{tiers:2,acc:0xb7756f,style:'sport'});
    const smallYachtAccent=[0x628d91,0xb97970,0xc39a77,0xa48da9],berths=[];
    for(let i=0;i<11;i++){
      const x=-100+i*19+R()*3;
      if(Math.abs(x)<18)continue;
      const bow=-69.85+R()*1.56,length=15.9+R()*3.8,beam=5.45+R()*1.28;
      berths.push(x);
      yacht(x,bow+length,length,beam,{tiers:1+i%2,mast:1.2,
        acc:smallYachtAccent[i%4],hull:i%5===0?0x41485f:0xe5dbd3,style:i%3===0?'sport':'cruiser'});
    }
    // Veleiros em repouso com as velas recolhidas, proa fina e cabos estaiados.
    const sailCloth=[0x657b91,0xa68c9b,0xbb9377,0x88928f];
    for(let i=0;i<10;i++){
      const originalX=-120+i*26+R()*6;
      if(Math.abs(originalX)<20)continue;
      let x=originalX;
      for(const berth of berths){
        if(Math.abs(x-berth)<5.45)x=berth+(x<berth?-5.45:5.45);
      }
      const center=-63.2-R()*1.7,length=9.1+(i%3)*.38,beam=2.46+i%3*.12;
      const sail=K.group(x,0,center+length*.5,0);sail.name='Veleiro na marina ao fundo';
      const freeboard=.86,deckY=WY+freeboard,finish=K.mat(i%4===0?0xbcb0ad:0xe0d1c9,
        {roughness:.52,emissive:0x927784,emissiveIntensity:.43});
      const stations=marinaHull(sail,{length,beam,freeboard,sheer:.64,paint:finish,stripe:navy,sail:true});
      const mastZ=-length*.452,top=13.3+(i%3)*.54;
      marinaCabin(sail,beam*.64,length*.31,deckY+.025,mastZ+.15,.46,false);
      const rig=K.group(0,deckY,0,0,sail);rig.name='Mastro, retranca e estais do veleiro';
      const brass=0xb6a296,steel=0xa49ba8,rigging=0x62596d;
      K.merge([
        [deckRod([0,.372,mastZ],[0,top,mastZ-.18],.055),steel],
        [deckRod([0,1.36,mastZ-.029],[0,1.53,mastZ+2.29],.041),steel],
        [deckRod([-.744,6.08,mastZ-.067],[.744,6.08,mastZ-.067],.033),brass],
        [deckRod([0,1.0,-length*.960],[0,top-.038,mastZ-.16],.018),rigging],
        [deckRod([0,.83,-.21],[0,top-.038,mastZ-.18],.015),rigging],
        [deckRod([-.744,.282,mastZ-.10],[-.744,6.08,mastZ-.067],.014),rigging],
        [deckRod([.744,.282,mastZ-.10],[.744,6.08,mastZ-.067],.014),rigging],
        [deckRod([-.744,6.08,mastZ-.067],[0,top-.65,mastZ-.15],.012),rigging],
        [deckRod([.744,6.08,mastZ-.067],[0,top-.65,mastZ-.15],.012),rigging],
      ],marinaFrame,{parent:rig,cast:false}).name='Estais triangulados do mastro';
      const furled=K.mat(sailCloth[i%sailCloth.length],{roughness:.91,emissive:0x707080,emissiveIntensity:.43});
      K.add(deckPart(.181,.191,2.23,.067),furled,0,1.52,mastZ+1.13,{parent:rig,cast:false,rx:-.069})
        .name='Vela principal recolhida na capa da retranca';
      K.add(deckRod([0,1.29,-length*.908],[0,8.41,mastZ-.15-length*.11],.061),
        furled,0,0,0,{parent:rig,cast:false}).name='Vela de proa enrolada no estai';
      marinaDeckRail(sail,stations,false);
      const wheel=K.group(0,deckY,-length*.198,0,sail);wheel.name='Timão de popa do veleiro';
      K.cyl(.041,.12,.65,chrome,0,.326,0,{parent:wheel,cast:false},9);
      K.torus(.222,.027,chrome,0,.65,.08,{parent:wheel,cast:false},6,16);
      for(const a of [0,Math.PI/3,-Math.PI/3]){
        K.add(new T.CylinderGeometry(.012,.012,.430,6).rotateZ(a),marinaWhite,0,.65,.081,
          {parent:wheel,cast:false});
      }
      tieAtQuay(sail,length,beam,deckY,.227*.64);
    }
    const pierCunho=K.juntar([
      [deckPart(.269,.063,.109,.019),0x776978],
      [deckRod([0,.010,0],[0,.079,0],.047),0x9e8996],
      [deckRod([-.125,.077,0],[.125,.077,0],.023),0xa899a5],
    ]);
    K.inst(pierCunho,marinaFrame,pierCleats,{cast:false}).name='Cunhos para as embarcações do cais';

    // ------------------------------------------------------------ cais do fundo, encostas de Mônaco e cassino
    const quay=K.group();quay.name='Cais de alvenaria e passeio de Mônaco';
    const quayStone=K.mat(0xb6a89b,{roughness:.92,emissive:0x7a616b,emissiveIntensity:.30});
    const pierTop=WY+2.50;
    K.box(320,2.6,10,quayStone,0,WY+1.20,-76,{parent:quay,cast:false})
      .name='Muro de contenção do cais';
    const mortarMap=K.canvasTex(512,256,(ctx,w,h)=>{
      const rand=K.rng(824179);
      ctx.fillStyle='#635460';ctx.fillRect(0,0,w,h);
      const courses=[43,48,55,61,49],tones=['#b6a49e','#afa097','#ad9c92','#baaaa4','#a49594'];
      let y=0;
      for(const [i,height] of courses.entries()){
        const span=w/6,stagger=i%2?-span*.5:0;
        for(let k=0;k<6;k++){
          const x=k*span+stagger;
          const shade=tones[Math.floor(rand()*tones.length)];
          for(const wrap of [-w,0,w]){
            const left=x+wrap;
            ctx.fillStyle=shade;ctx.fillRect(left+2,y+2,span-4,height-4);
            ctx.fillStyle='rgba(67,51,57,.22)';ctx.fillRect(left+3,y+height-6,span-6,4);
            ctx.fillStyle='rgba(236,214,199,.25)';ctx.fillRect(left+4,y+3,span-8,3);
          }
        }
        y+=height;
      }
      const waterline=ctx.createLinearGradient(0,h*.68,0,h);
      waterline.addColorStop(0,'rgba(78,65,68,0)');
      waterline.addColorStop(1,'rgba(66,62,79,.66)');
      ctx.fillStyle=waterline;ctx.fillRect(0,h*.68,w,h*.32);
      const image=ctx.getImageData(0,0,w,h);
      for(let i=0;i<image.data.length;i+=4){
        const offset=(rand()-.5)*11;
        image.data[i]+=offset;image.data[i+1]+=offset;image.data[i+2]+=offset;
      }
      ctx.putImageData(image,0,0);
    },[53,1]);
    K.add(new T.PlaneGeometry(320,2.60),K.texMat(mortarMap,{relief:.53,roughness:.94,
      emissive:0x6f5866,emissiveIntensity:.35}),0,WY+1.20,-70.986,{parent:quay,cast:false})
      .name='Cinco fiadas de pedra e junta escurecida na linha d’água';
    const curb=K.mat(0xd2bdb0,{roughness:.82,emissive:0x96767b,emissiveIntensity:.29});
    const capstone=new T.BoxGeometry(2.79,.106,.493),caps=[];
    for(let i=0;i<114;i++)caps.push([-158.75+2.808*i,pierTop-.044,-71.208]);
    K.inst(capstone,curb,caps,{parent:quay,cast:false}).name='Capeamento segmentado na beira do cais';
    const pavers=K.canvasTex(256,256,(ctx,w,h)=>{
      const pal=['#bbb0a9','#b4a6a1','#c4b6ae','#b8a7a4','#afa4a9'];
      ctx.fillStyle='#746671';ctx.fillRect(0,0,w,h);
      for(let row=0;row<8;row++){
        for(let col=-1;col<5;col++){
          const x=64*col+(row%2)*32;
          ctx.fillStyle=pal[(row*3+(col+1)*7)%pal.length];
          ctx.fillRect(x+1,row*32+1,62,30);
        }
      }
    },[61,2]);
    K.add(new T.PlaneGeometry(320,9.55).rotateX(-Math.PI/2),K.texMat(pavers,{relief:.37,
      roughness:.91,emissive:0x7e646d,emissiveIntensity:.29}),0,pierTop+.009,-76.245,
      {parent:quay,cast:false}).name='Passeio de pedra em juntas alternadas';
    const bronze=K.mat(0x534856,{roughness:.57,metalness:.49,emissive:0x55414a,emissiveIntensity:.33});
    const amberGlass=K.mat(0xf0bf9b,{roughness:.32,emissive:0xe7a382,emissiveIntensity:1.23});
    const antique=(profile,n)=>new T.LatheGeometry(profile.map(([r,h])=>new T.Vector2(r,h)),n);
    const lanterns=[];
    for(let x=-150;x<=150;x+=14){lanterns.push([x,pierTop,-72.50]);}
    K.inst(antique([[0,0],[.254,0],[.256,.102],[.216,.151],[.193,.188],
      [.162,.315],[.146,.550],[.130,.621],[.107,.704],[.088,.810],[.072,4.318],
      [.104,4.475],[.125,4.522],[.099,4.582],[.061,4.723],[0,4.74]],10),
      bronze,lanterns,{parent:quay,cast:false}).name='Postes costeiros com plinto torneado';
    K.inst(antique([[.132,4.501],[.205,4.632],[.218,4.742],[.170,5.001],[.120,5.062],[0,5.062]],6),
      amberGlass,lanterns,{parent:quay,cast:false}).name='Lanternas de seis faces com luz acesa';
    const crowns=[[antique([[.242,4.978],[.241,5.027],[.199,5.117],[.102,5.23],
      [.046,5.268],[0,5.316]],8),0x695861]];
    for(let k=0;k<6;k++){
      const a=k*Math.PI/3;
      crowns.push([deckRod([.189*Math.cos(a),4.62,.189*Math.sin(a)],
        [.148*Math.cos(a),5.025,.148*Math.sin(a)],.021),0x79626a]);
    }
    K.inst(K.juntar(crowns),marinaFrame,lanterns,{parent:quay,cast:false})
      .name='Capuzes e armações metálicas das lanternas';
    for(const [x,base,z] of lanterns)K.halo(x,base+4.90,z,1.06,0xffbd95,.70,quay);
    // O terreno usa a mesma amostragem para as ruas, os jardins e a base dos edifícios.
    const promenadeSeats=[],promenadeBeds=[];
    for(let i=0;i<18;i++){
      promenadeSeats.push([-145+17.16*i,pierTop+.011,-77.10,0]);
      if(i<13)promenadeBeds.push([-140+23.28*i,pierTop+.011,-79.23,0]);
    }
    const benchParts=[];
    for(const x of [-1.26,1.26]){
      benchParts.push([deckPart(.116,.363,.468,.032).translate(x,.196,0),0x7e6b78],
        [deckPart(.067,.498,.083,.012).rotateX(.16).translate(x,.572,-.197),0x776776]);
    }
    for(const z of [-.177,-.089,0,.089,.177]){
      benchParts.push([deckPart(3.18,.052,.079,.022).translate(0,.41,z),0xa0847c]);
    }
    for(const y of [.690,.801]){
      benchParts.push([deckPart(3.17,.071,.065,.021).translate(0,y,-.239),0xa88d86]);
    }
    K.inst(K.juntar(benchParts),marinaFrame,promenadeSeats,{parent:quay,cast:false})
      .name='Bancos de ripas no passeio marítimo';
    const lowBeds=[];
    for(const side of [-1,1]){
      lowBeds.push([deckPart(3.43,.236,.112,.032).translate(0,.135,side*.55),0xa79397],
        [deckPart(.112,.236,1.130,.031).translate(side*1.66,.135,0),0xa69298]);
    }
    lowBeds.push([deckPart(3.19,.064,.948,.027).translate(0,.237,0),0x766664]);
    for(let i=0;i<9;i++){
      const x=-1.38+i*.344,scale=.213+.061*Math.cos(i*4.4);
      lowBeds.push([new T.IcosahedronGeometry(scale,1).scale(1,1.06,.88)
        .translate(x,.319+scale*.70,.129*Math.cos(i*2.8)),
        [0x718673,0x839075,0x667f6f][i%3]]);
    }
    K.inst(K.juntar(lowBeds),K.vcol({roughness:.93,emissive:0x6b5b66,emissiveIntensity:.37}),
      promenadeBeds,{parent:quay,cast:false}).name='Canteiros baixos com bordas de pedra';
    for(let x=-144;x<=150;x+=9)palm(x,WY+2.5,-74-R()*2,6+R()*1.5);
    const hFn=(x,z)=>{
      const d=-z-80;
      if(d<0)return WY+.6;
      const relief=7*Math.sin(x*.021+1.2)+4*Math.sin(x*.05+z*.03)+3*Math.cos(z*.08);
      return WY+.6+d*.42+Math.min(1,d/40)*relief;
    };
    const hillWidth=560,hillDepth=220,hillColumns=80,hillRows=30;
    const hillStepX=hillWidth/hillColumns,hillStepZ=hillDepth/hillRows;
    const hillTop=(x,z)=>{
      const u=T.MathUtils.clamp((x+280)/hillStepX,0,hillColumns),
        v=T.MathUtils.clamp((z+300)/hillStepZ,0,hillRows);
      const i=Math.min(hillColumns-1,Math.floor(u)),j=Math.min(hillRows-1,Math.floor(v));
      const ax=-280+i*hillStepX,az=-300+j*hillStepZ,tx=u-i,tz=v-j;
      const a=hFn(ax,az),b=hFn(ax,az+hillStepZ),c=hFn(ax+hillStepX,az+hillStepZ),
        d=hFn(ax+hillStepX,az);
      return tx+tz<=1?a+(d-a)*tx+(b-a)*tz:c+(b-c)*(1-tx)+(d-c)*(1-tz);
    };
    const coastalLoam=K.canvasTex(128,128,(ctx,w,h)=>{
      const rand=K.rng(954927);
      ctx.fillStyle='#d8c9c3';ctx.fillRect(0,0,w,h);
      for(let i=0;i<720;i++){
        ctx.fillStyle=i%3?'rgba(70,62,64,.13)':'rgba(244,222,208,.30)';
        ctx.fillRect(rand()*w,rand()*h,.8+rand()*3,.6+rand()*1.6);
      }
    },[1,1]);
    {
      const land=new T.PlaneGeometry(hillWidth,hillDepth,hillColumns,hillRows).rotateX(-Math.PI/2)
        .translate(0,0,-190);
      const p=land.attributes.position,uv=land.attributes.uv,colors=new Float32Array(p.count*3);
      const olive=new T.Color(0x758168),clay=new T.Color(0x9f8b78),slate=new T.Color(0x817886);
      const c=new T.Color();
      for(let i=0;i<p.count;i++){
        const x=p.getX(i),z=p.getZ(i),y=hFn(x,z),soil=.5+.5*Math.sin(x*.104+z*.12);
        const steep=Math.min(1,Math.abs(hFn(x,z-2)-y)*.74);
        c.copy(olive).lerp(clay,soil*.56+steep*.18).lerp(slate,Math.max(0,y-48)*.013);
        c.offsetHSL(0,0,(R()-.5)*.057);
        colors.set([c.r,c.g,c.b],i*3);uv.setXY(i,x/12,z/12);p.setY(i,y);
      }
      land.setAttribute('color',new T.BufferAttribute(colors,3));land.computeVertexNormals();
      K.add(land,K.texMat(coastalLoam,{vertexColors:true,relief:.31,roughness:.96,emissive:0x746367,
        emissiveIntensity:.28}),0,0,0,{cast:false,recv:false}).name='Encosta com solo, vegetação rasteira e rocha exposta';
    }
    const cityRows=[-90.8,-104.3,-119.4,-135.1,-151.5,-167.8,-184,-200.6,-216.6];
    const roadLayer=(at,start,end,width)=>{
      const shell=[],uv=[],tri=[];
      const slices=Math.ceil((end-start)/3);
      for(let i=0;i<=slices;i++){
        const x=start+(end-start)*i/slices;
        const z=at+.47*Math.sin(x*.039+at*.131);
        for(const side of [-1,1]){
          const edge=z+side*width*.5;
          shell.push(x,hillTop(x,edge)+.057,edge);uv.push(x*.33,side*.5+.5);
        }
        if(i){
          const a=2*(i-1),b=a+2;
          tri.push(a,a+1,b,b,a+1,b+1);
        }
      }
      const geo=new T.BufferGeometry();
      geo.setAttribute('position',new T.Float32BufferAttribute(shell,3));
      geo.setAttribute('uv',new T.Float32BufferAttribute(uv,2));
      geo.setIndex(tri);geo.computeVertexNormals();
      return geo;
    };
    {
      const paving=K.texMat(K.canvasTex(128,64,(ctx,w,h)=>{
        ctx.fillStyle='#8c8189';ctx.fillRect(0,0,w,h);
        ctx.fillStyle='#baaaac';ctx.fillRect(0,0,w,4);ctx.fillRect(0,h-4,w,4);
        ctx.strokeStyle='#a1969a';ctx.lineWidth=.8;ctx.setLineDash([14,18]);
        ctx.beginPath();ctx.moveTo(0,h*.5);ctx.lineTo(w,h*.5);ctx.stroke();
      },[1,1]),{roughness:.94,emissive:0x6e5b67,emissiveIntensity:.46});
      for(const [i,z] of cityRows.slice(0,-1).entries()){
        const segments=i<2?[[-268,-62],[-22,268]]:[[-268,268]];
        for(const [a,b] of segments)K.add(roadLayer(z-6.30,a,b,2.64),paving,0,0,0,
          {cast:false,recv:false}).name='Rua transversal acompanhando a encosta';
      }
      const access=roadLayer(-82.6,-154,151,2.2);
      K.add(access,paving,0,0,0,{cast:false,recv:false}).name='Acesso contínuo às quadras do porto';
    }
    // Os edifícios seguem as ruas e apoiam-se em plintos que compensam o desnível.
    const shorelineCity=K.group();shorelineCity.name='Quadras de Mônaco na encosta';
    const towerSites=[
      [60,-110,48,0xf6efe0],[78,-118,40,0xe8d8c8],[-90,-120,36,0xf2e0c8],
      [110,-100,30,0xf3dfd0],[-130,-110,32,0xe8e0d8],
    ];
    const archiveWindows=[];
    for(let bay=0;bay<4;bay++)for(let floor=0;floor<8;floor++){
      archiveWindows.push(R()<.35?(R()<.5?1:2):0);
    }
    const parcels=[];
    for(const [row,z] of cityRows.entries()){
      for(let column=0;column<42;column++){
        const x=-269+13.1*column+row%2*3.0;
        if(row<2&&x>-66&&x<-17)continue;
        if(towerSites.some(p=>Math.abs(p[0]-x)<13.3&&Math.abs(p[1]-z)<13.0))continue;
        parcels.push([x,z,row]);
      }
    }
    const cityColors=[0xe0c6b2,0xd6aa9f,0xe8d2ba,0xc49e94,0xe3c9b7,0xc6b4c1,
      0xb9c9d0,0xe9dcc8,0xd2ac96,0xc8a7a2,0xddd4c7];
    const types=[
      ['Apartamentos com persianas de madeira',3,5,'shutters'],
      ['Residências com sacadas de ferro',3,6,'balcony'],
      ['Prédios modernos com faixas de vidro',4,7,'ribbon'],
      ['Casas com arcos e telhado de cobre',3,4,'arches'],
    ];
    const lots=types.map(()=>[]);
    for(let k=0;k<340;k++){
      const px=-260+R()*520,pz=-84-R()*130;
      if(px>-60&&px<-24&&pz>-112&&pz<-86)continue;
      const uw=R(),uh=R(),ud=R(),rotation=(R()-.5)*.19;
      const [center,baseZ,row]=parcels[k],x=center+1.10*Math.sin(px*.13+pz),
        z=baseZ+.67*Math.cos(pz*.19+px),width=7.9+uw*2.21,depth=6.9+ud*2.14;
      const h=10.5+uh*(row>4?11.0:9.9);
      const corners=[];
      const cos=Math.cos(rotation),sin=Math.sin(rotation);
      for(const dx of [-width*.52,width*.52])for(const dz of [-depth*.52,depth*.52]){
        corners.push(hillTop(x+dx*cos+dz*sin,z-dx*sin+dz*cos));
      }
      const lower=Math.min(...corners)-.60,upper=Math.max(...corners)+.32;
      lots[(k+row*3+Math.floor(uw*3))%types.length].push({
        x,z,row,rotation,width,depth,h,lower,upper,color:cityColors[k%cityColors.length],
      });
    }
    const cityVolume=new T.BoxGeometry(1,1,1).translate(0,.5,0);
    const footingTex=K.canvasTex(160,80,(ctx,w,h)=>{
      ctx.fillStyle='#ab9596';ctx.fillRect(0,0,w,h);
      for(let r=0;r<6;r++)for(let c=-1;c<8;c++){
        const x=(c+(r%2)*.5)*w/8,y=r*h/6;
        ctx.fillStyle=['#c1abaa','#b49c9e','#b69ea2','#ab9699'][(r*3+c+1)%4];
        ctx.fillRect(x+.7,y+.85,w/8-1.46,h/6-1.66);
      }
      ctx.fillStyle='#c8b2ae';ctx.fillRect(0,2,w,2);
    });
    const glazeBase=K.texMat(footingTex,{roughness:.92,relief:.30,
      emissive:0x6d5866,emissiveIntensity:.35});
    const cornices=K.vcol({roughness:.84,emissive:0x765964,emissiveIntensity:.31});
    const roofFinish=K.vcol({roughness:.74,emissive:0x725662,emissiveIntensity:.40});
    const revealMaterial=K.vcol({roughness:.88,emissive:0x655260,emissiveIntensity:.39});
    const bayPosition=(i,bays)=>-.40+(i+.5)*.80/bays;
    const roofHip=(rise,width,length)=>{
      const p=[-width,0,-length,width,0,-length,width,0,length,-width,0,length,
        -.26,rise,0,.26,rise,0];
      const g=new T.BufferGeometry();
      g.setAttribute('position',new T.Float32BufferAttribute(p,3));
      g.setIndex([0,4,5,0,5,1,3,2,5,3,5,4,0,3,4,1,5,2]);
      const flat=g.toNonIndexed();flat.computeVertexNormals();
      return flat;
    };
    const accent=(shape,condition,w,h)=>{
      const map=K.canvasTex(192,256,(ctx,W,H)=>{
        const cw=W/w,ch=H/h;
        ctx.fillStyle='#eee2d8';ctx.fillRect(0,0,W,H);
        for(let j=0;j<h;j++){
          const x0=0,y=j*ch;
          ctx.fillStyle=j===0?'#b8a3a5':'#d3c0b8';ctx.fillRect(x0,y+1,W,j===0?3:1.4);
          for(let i=0;i<w;i++){
            const cx=(bayPosition(i,w)+.5)*W,ww=cw*(shape==='ribbon'?.62:.43),wy=y+ch*.22,wh=ch*.55;
            const lit=archiveWindows[(i*7+j*9+condition*4)%archiveWindows.length];
            ctx.fillStyle=condition===2?'#9e939e':'#c5b3ad';
            ctx.fillRect(cx-ww*.5-3,wy-2,ww+6,wh+6);
            ctx.fillStyle=lit?(lit===1?'#e7b092':'#f4c9a3'):'#55516a';
            if(shape==='arches'){
              ctx.beginPath();ctx.moveTo(cx-ww*.5,wy+wh);ctx.lineTo(cx-ww*.5,wy+wh*.38);
              ctx.quadraticCurveTo(cx,wy-wh*.19,cx+ww*.5,wy+wh*.38);ctx.lineTo(cx+ww*.5,wy+wh);
              ctx.closePath();ctx.fill();
            }else ctx.fillRect(cx-ww*.5,wy,ww,wh);
            ctx.fillStyle=lit?'rgba(110,74,71,.50)':'rgba(187,171,189,.25)';
            ctx.fillRect(cx-1,wy+ch*.06,2,wh-ch*.06);
            ctx.fillRect(cx-ww*.5+1,wy+wh*.65,ww-2,1.2);
            if(shape==='shutters'){
              ctx.fillStyle=i%2?'#987b7b':'#92948c';
              for(const side of [-1,1])ctx.fillRect(cx+side*(ww*.5+3)-2,wy,4,wh);
            }
          }
        }
        ctx.fillStyle='#b9a4a6';ctx.fillRect(0,H-6,W,6);
      });
      const light=K.canvasTex(192,256,(ctx,W,H)=>{
        ctx.fillStyle='#000';ctx.fillRect(0,0,W,H);
        const cw=W/w,ch=H/h;
        for(let j=0;j<h;j++)for(let i=0;i<w;i++){
          const lit=archiveWindows[(i*7+j*9+condition*4)%archiveWindows.length];
          if(!lit)continue;
          const cx=(bayPosition(i,w)+.5)*W,ww=cw*(shape==='ribbon'?.62:.43);
          ctx.fillStyle=lit===1?'#a36859':'#c39175';
          const top=j*ch+ch*(shape==='arches'?.39:.28);
          ctx.fillRect(cx-ww*.42,top,ww*.84,ch*(shape==='arches'?.34:.45));
        }
      });
      return K.texMat(map,{emissiveMap:light,emissive:0xf3cebf,emissiveIntensity:.81,
        roughness:.84,relief:.24});
    };
    const plinths=[];
    for(const [type,buildings] of lots.entries()){
      const [name,bays,floors,shape]=types[type];
      const facades=[],colors=[],front=[],roofs=[];
      for(const o of buildings){
        const data=[o.x,o.upper,o.z,o.rotation,[o.width,o.h,o.depth]];
        facades.push(data);colors.push(o.color);
        roofs.push([o.x,o.upper+o.h,o.z,o.rotation,[o.width,o.h,o.depth]]);
        if(o.row<4&&Math.abs(o.x)<132)front.push(data);
        plinths.push([o.x,o.lower,o.z,o.rotation,[o.width*1.009,o.upper-o.lower,o.depth*1.010]]);
      }
      instC(cityVolume,accent(shape,type,bays,floors),facades,colors,{parent:shorelineCity,cast:false})
        .name=name;
      const eave=[[new T.BoxGeometry(1.071,.021,1.075).translate(0,.010,0),0xb39a98]];
      if(type===1||type===2){
        for(const z of [-.485,.485]){
          eave.push([new T.BoxGeometry(1.052,.046,.046).translate(0,.034,z),0x9e8c96]);
        }
        for(const x of [-.494,.494]){
          eave.push([new T.BoxGeometry(.047,.047,.935).translate(x,.033,0),0xb8a4a8]);
        }
        eave.push([new T.BoxGeometry(.243,.056,.245).translate(.186,.042,-.125),0xa9989d],
          [new T.BoxGeometry(.144,.071,.117).translate(-.238,.054,.168),0x8b818e]);
      }else{
        eave.push([roofHip(type===0?.119:.157,.542,.542).translate(0,.019,0),
          type===0?0x926b71:0x71827e],
          [new T.BoxGeometry(.083,.098,.089).translate(-.15,.116,.132),0x9c8282]);
      }
      K.inst(K.juntar(eave),roofFinish,roofs,{parent:shorelineCity,cast:false}).name='Telhados e platibandas, tipo '+(type+1);
      const moldings=[
        [new T.BoxGeometry(1.022,.026,1.025).translate(0,.034,0),0x9e8591],
        [new T.BoxGeometry(1.035,.012,1.038).translate(0,.921,0),0xbfa3a2],
      ];
      for(const edge of [-.475,.475]){
        moldings.push([new T.BoxGeometry(.038,.875,.016).translate(edge,.466,.506),0xbda6a7]);
      }
      K.inst(K.juntar(moldings),cornices,front,{parent:shorelineCity,cast:false})
        .name='Cornijas e cunhais salientes, tipo '+(type+1);
      const windows=[];
      for(let row=0;row<floors;row++)for(let col=0;col<bays;col++){
        const x=bayPosition(col,bays),y=1-(row+.77)/floors;
        const w=(shape==='ribbon'?.80:.60)/bays;
        windows.push([new T.BoxGeometry(w,.009,.040).translate(x,y,.516),0xb7a1aa]);
        if(shape==='balcony'&&row%2===0){
          windows.push([new T.BoxGeometry(w*1.08,.014,.079).translate(x,y-.012,.533),0x967d88],
            [new T.BoxGeometry(w*1.04,.008,.008).translate(x,y+.035,.572),0x6c5f73]);
          for(const u of [-.43,0,.43])windows.push([new T.BoxGeometry(.011,.046,.009).translate(x+w*u,y+.014,.570),0x76687b]);
        }else if(shape==='shutters'){
          for(const side of [-1,1])windows.push([new T.BoxGeometry(.014,.077,.017)
            .translate(x+side*w*.488,y+.052,.507),0x82928a]);
        }
      }
      K.inst(K.juntar(windows),revealMaterial,front,{parent:shorelineCity,cast:false})
        .name='Peitoris, portadas e sacadas, tipo '+(type+1);
    }
    K.inst(cityVolume,glazeBase,plinths,{parent:shorelineCity,cast:false})
      .name='Plintos apoiados na inclinação do terreno';
    const hillTrees=[[],[],[]],hillTreeTints=[[],[],[]];
    for(let k=0;k<260;k++){
      const x=-260+R()*520,z=-82-R()*140,turn=R()*6;
      const rx=2+R()*2.5,ry=1.2+R()*1.5,rz=2+R()*2.5;
      const closeToLot=lots.some(group=>group.some(o=>Math.abs(x-o.x)<o.width*.54+rx*.47&&
        Math.abs(z-o.z)<o.depth*.54+rz*.47));
      const steps=closeToLot?[6.33,-6.33,9.24,-9.24]:[0];
      const at=steps.find(d=>!lots.some(group=>group.some(o=>Math.abs(x+d-o.x)<o.width*.53+rx*.44&&
        Math.abs(z-o.z)<o.depth*.53+rz*.44)));
      if(at===undefined||x+at>-63&&x+at<-21&&z>-116&&z<-81)continue;
      const type=k%3,base=hillTop(x+at,z);
      hillTrees[type].push([x+at,base-.13,z,turn,[rx*.64,ry*.91,rz*.62]]);
      hillTreeTints[type].push([0xadac9e,0x899e88,0xabb39e,0x8c9c8c][k%4]);
    }
    const treePaint=K.vcol({roughness:.94,emissive:0x526058,emissiveIntensity:.46});
    const trunks=(radius,height)=>new T.CylinderGeometry(radius*.59,radius,height,6).translate(0,height*.5,0);
    for(const [type,list] of hillTrees.entries()){
      const parts=[[trunks(.092,type===0?1.25:1.75),0x7b6866]],trees=['Pinheiros-mansos','Ciprestes','Oliveiras'];
      if(type===1){
        parts.push([new T.SphereGeometry(1,9,7).scale(.255,1.63,.265).translate(0,1.78,0),0x586d61]);
      }else{
        const y=type===0?1.58:1.13;
        const lobes=type===0?[[0,0,0],[.41,.05,.15],[-.39,.12,-.18],[.13,.17,-.38]]:[[0,0,0],[.29,.27,.15],[-.31,.20,.18]];
        for(const [i,[x,h,z]] of lobes.entries()){
          parts.push([new T.SphereGeometry(1,8,5).scale(type===0?.65:.44,type===0?.37:.49,.59)
            .translate(x,y+h,z),i%2?0x798b76:0x607e6d]);
        }
      }
      instC(K.juntar(parts),treePaint,list,hillTreeTints[type],{parent:shorelineCity,cast:false})
        .name=trees[type]+' com troncos e copas separados';
    }
    for(const [x,z,h,c] of towerSites){
      const towerY=hFn(x,z)-1;
      const tower=K.group(x,towerY,z,0,shorelineCity);
      tower.name='Torre de Monte Carlo com cornija e cobertura técnica';
      K.facade(10,h,10,0,0,{parent:tower,wall:'#'+c.toString(16),dark:'#67637e',
        lit:.30,glow:.35,bays:5,floors:16}).name='Fachadas envidraçadas da torre';
      const ribs=[];
      for(const y of [.42,h*.29,h*.59,h*.88,h-.06]){
        ribs.push([new T.BoxGeometry(10.16,.118,10.16).translate(0,y,0),0xbba2a7]);
      }
      for(const u of [-4.86,4.86]){
        ribs.push([new T.BoxGeometry(.23,h,.20).translate(u,h*.5,5.047),0xa4939f],
          [new T.BoxGeometry(.23,h,.20).translate(u,h*.5,-5.047),0xa4939f]);
      }
      ribs.push([new T.BoxGeometry(10.12,.24,10.12).translate(0,h+.05,0),0xbaabb2],
        [new T.BoxGeometry(3.06,1.08,2.24).translate(-1.9,h+.64,-1.4),0x968892],
        [new T.BoxGeometry(.11,1.50,.11).translate(2.7,h+.81,-2.9),0xa1909f]);
      K.merge(ribs,cornices,{parent:tower,cast:false}).name='Molduras, cobertura escalonada e antena';
    }
    // Cassino de Monte Carlo com vãos vazados, caixilharia e cantaria em relevo.
    {
      const cx=-42,cz=-98,y0=hFn(cx,cz)-.5,g=K.group(cx,y0,cz,.12);
      g.name='Cassino de Monte Carlo';
      const limestone=K.mat(0xd6c1b2,{roughness:.79,emissive:0x94777d,emissiveIntensity:.29});
      const coping=K.mat(0xe2cab9,{roughness:.73,emissive:0xa48388,emissiveIntensity:.29});
      const baseStone=K.mat(0xb5a09a,{roughness:.90,emissive:0x856d76,emissiveIntensity:.29});
      const cantaria=K.vcol({roughness:.81,metalness:.08,emissive:0x866673,emissiveIntensity:.33});
      const steel=K.mat(0x695469,{roughness:.52,metalness:.36,emissive:0x68505e,emissiveIntensity:.34});
      const archPath=(path,x,y,r,shoulder,crown)=>{
        path.moveTo(x-r,y);path.lineTo(x-r,y+shoulder);
        path.quadraticCurveTo(x-r,y+shoulder+crown*.68,x,y+shoulder+crown);
        path.quadraticCurveTo(x+r,y+shoulder+crown*.68,x+r,y+shoulder);
        path.lineTo(x+r,y);path.closePath();return path;
      };
      const ashlar=K.canvasTex(128,128,(c,w,h)=>{
        c.fillStyle='#e4c8bd';c.fillRect(0,0,w,h);
        for(let r=0;r<7;r++){
          const y=r*h/7;
          c.fillStyle='#bda0a0';c.fillRect(0,y,w,1.0);
          for(let i=-1;i<5;i++)c.fillRect((i+(r%2)*.5)*w/4,y,1.0,h/7);
          c.fillStyle='rgba(106,76,91,.10)';c.fillRect(0,y+1.2,w,1.15);
        }
      },[5,2]);
      const wallFinish=K.texMat(ashlar,{roughness:.91,relief:.29,color:0xd7bcb1,
        emissive:0x987682,emissiveIntensity:.37});
      K.add(deckPart(33.94,8.92,13.51,.106),wallFinish,0,4.48,-.353,{parent:g,cast:false})
        .name='Alvenaria dos fundos e das laterais do cassino';
      const facade=new T.Shape();
      facade.moveTo(-17.08,.15);facade.lineTo(17.08,.15);facade.lineTo(17.08,8.96);
      facade.lineTo(-17.08,8.96);facade.closePath();
      const bays=[];
      const outerR=.884,innerR=.741,windowBase=1.02,shoulder=3.50,crown=1.13;
      for(let i=0;i<14;i++){
        const x=(i-6.5)*2.258;
        bays.push([x,windowBase,6.993]);
        facade.holes.push(archPath(new T.Path(),x,windowBase,innerR,shoulder,crown));
      }
      const frontGeo=new T.ExtrudeGeometry(facade,{depth:.257,bevelEnabled:false,curveSegments:7});
      const pp=frontGeo.attributes.position,puv=frontGeo.attributes.uv;
      for(let i=0;i<puv.count;i++)puv.setXY(i,pp.getX(i)/34.16+.5,pp.getY(i)/9);
      K.add(frontGeo,wallFinish,0,0,6.714,{parent:g,cast:false})
        .name='Fachada de cantaria com catorze vãos abertos';
      const casing=archPath(new T.Shape(),0,-.057,outerR,shoulder+.077,crown+.058);
      casing.holes.push(archPath(new T.Path(),0,-.004,innerR-.006,shoulder+.004,crown));
      const casingGeo=new T.ExtrudeGeometry(casing,{depth:.170,bevelEnabled:true,bevelSize:.016,
        bevelThickness:.016,bevelSegments:1,curveSegments:8});
      K.inst(casingGeo,coping,bays,{parent:g,cast:false}).name='Catorze molduras de pedra dos arcos';

      const glazing=archPath(new T.Shape(),0,-.023,innerR+.032,shoulder+.046,crown+.030);
      const glass=new T.ShapeGeometry(glazing,10),uv=glass.attributes.uv,vertices=glass.attributes.position;
      for(let i=0;i<uv.count;i++)uv.setXY(i,.5+vertices.getX(i)/1.56,vertices.getY(i)/4.75);
      const windowColors=K.canvasTex(96,128,(c,w,h)=>{
        const gr=c.createLinearGradient(0,0,0,h);
        gr.addColorStop(0,'#a78097');gr.addColorStop(.52,'#665a75');gr.addColorStop(1,'#d0a191');
        c.fillStyle=gr;c.fillRect(0,0,w,h);
        c.fillStyle='rgba(252,185,137,.27)';c.fillRect(w*.55,h*.40,w*.28,h*.59);
        c.fillStyle='rgba(112,79,102,.38)';c.fillRect(0,0,w*.16,h);
      });
      const lit=K.texMat(windowColors,{color:0xe4b5a3,metalness:.29,roughness:.42,
        emissiveMap:windowColors,emissive:0xe7a88c,emissiveIntensity:.76});
      const glassPoints=bays.map(([x,y])=>[x,y,6.448]);
      instC(glass,lit,glassPoints,[0xf2c7aa,0xecb8a4,0xd8b4af,0xffcfaf,0xeec4ab],
        {parent:g,cast:false}).name='Vidros recuados atrás dos arcos';
      const frames=[],carvings=[],sills=[],pilasters=[];
      for(const [x,y] of bays){
        frames.push([deckPart(.039,3.91,.046,.01).translate(x,y+1.95,6.478),0x8a6a80]);
        for(const off of [.82,2.15,3.45]){
          frames.push([deckPart(1.407,.038,.045,.011).translate(x,y+off,6.474),0x80677d]);
        }
        sills.push([x,y-.097,7.117]);
        carvings.push([x,y+shoulder+crown+.057,7.176]);
      }
      K.merge(frames,cantaria,{parent:g,cast:false}).name='Montantes e travessas dos vitrais';
      K.inst(deckPart(1.958,.160,.448,.047),limestone,sills,{parent:g,cast:false})
        .name='Catorze peitoris salientes de calcário';
      K.inst(deckPart(.268,.310,.135,.029).rotateZ(.7854),coping,carvings,
        {parent:g,cast:false}).name='Chaves esculpidas no alto dos arcos';
      for(const x of [-16.40,-11.29,-6.78,-2.26,2.26,6.78,11.29,16.40]){
        const y=x===-16.40||x===16.40?0:.32;
        pilasters.push([deckPart(.432,5.621,.426,.052).translate(x,3.18+y,7.13),0xc6aa9f],
          [deckPart(.627,.186,.535,.033).translate(x,.382+y,7.132),0xb59c9d],
          [deckPart(.684,.207,.556,.038).translate(x,5.98+y,7.155),0xceb0a2]);
      }
      K.merge(pilasters,cantaria,{parent:g,cast:false}).name='Pilastras com bases e capitéis do cassino';
      for(const [w,h,d,y,z] of [[34.79,.175,.390,.40,7.02],[34.79,.205,.414,6.475,7.0],
        [34.80,.151,.379,8.770,7.0],[35.36,.267,14.52,9.081,-.146],[35.64,.215,14.78,9.337,-.155]]){
        K.add(deckPart(w,h,d,.082),coping,0,y,z,{parent:g,cast:false}).name='Molduração horizontal da fachada';
      }
      const dentils=Array.from({length:61},(_,i)=>[-16.25+i*.542,8.69,7.02]);
      K.inst(deckPart(.235,.116,.339,.015),limestone,dentils,{parent:g,cast:false})
        .name='Sessenta e um dentes sob a cornija do cassino';
      K.add(deckPart(9.28,1.41,.071,.082),baseStone,0,7.60,6.996,{parent:g,cast:false})
        .name='Placa de cantaria por trás do letreiro';
      const casinoSign=K.sign('CASINO',9,1.6,0,7.6,7.05,{parent:g,neon:true,
        color:'#f5cca9',font:'Didot, Georgia, serif',size:96,k:1.53});
      casinoSign.name='Fachada do cassino';
      casinoSign.updateWorldMatrix(true,false);casinoSign.getWorldPosition(casinoTarget);
      const copper=K.mat(0x788d8a,{roughness:.54,metalness:.43,emissive:0x5a6174,emissiveIntensity:.37});
      const agedCopper=K.vcol({roughness:.59,metalness:.35,emissive:0x575566,emissiveIntensity:.36});
      const bandMaterial=K.mat(0x918184,{roughness:.49,metalness:.41,emissive:0x776173,emissiveIntensity:.31});
      const capDetail=(r,h,name,parent)=>{
        const section=[[1.0,0],[1.019,.052],[1.008,.111],[.966,.250],[.880,.414],
          [.738,.604],[.579,.762],[.427,.868],[.243,.950],[.083,.991],[0,1]];
        const geo=new T.LatheGeometry(section.map(([u,y])=>new T.Vector2(r*u,h*y)),34);
        K.add(geo,copper,0,0,0,{parent,cast:false}).name=name;
        const seams=[];
        for(let n=0;n<16;n++){
          const a=Math.PI*2*n/16;
          const rail=section.slice(1,-1).map(([u,v])=>new T.Vector3(r*u*Math.sin(a),h*v,r*u*Math.cos(a)));
          seams.push([new T.TubeGeometry(new T.CatmullRomCurve3(rail),14,.016+r*.005,5,false),
            n%4===0?0xa08895:0x7d788b]);
        }
        K.merge(seams,agedCopper,{parent,cast:false}).name='Dezesseis costuras radiais no cobre';
        for(const [u,v] of [section[1],section[3],section[6]]){
          K.torus(r*u,.014+r*.007,bandMaterial,0,h*v,0,
            {parent,rx:Math.PI/2,cast:false},6,33).name='Cinta estrutural em torno da cúpula';
        }
      };
      const drum=K.group(0,9.47,-.12,0,g);drum.name='Tambor geodésico da cúpula central';
      K.lathe([[0,0],[5.27,0],[5.31,.077],[5.17,.201],[5.05,.292],[5.00,3.429],
        [5.17,3.541],[5.18,3.71],[0,3.71]],limestone,0,0,0,
        {parent:drum,cast:false},20).name='Tambor de calcário com plinto e entablamento';
      const drumGlass=archPath(new T.Shape(),0,0,.383,1.48,.341);
      const drumLoom=archPath(new T.Shape(),0,-.080,.499,1.54,.402);
      drumLoom.holes.push(archPath(new T.Path(),0,0,.380,1.48,.338));
      const ports=[],drumTrim=[];
      for(let i=0;i<20;i++){
        const a=i*Math.PI/10,p=Math.PI/20+a;
        ports.push([4.994*Math.sin(p),.634,4.994*Math.cos(p),p]);
        drumTrim.push([5.012*Math.sin(p),.634,5.012*Math.cos(p),p]);
      }
      K.inst(new T.ShapeGeometry(drumGlass,8),K.mat(0xb1909e,{roughness:.44,
        emissive:0xd4a18c,emissiveIntensity:.72}),ports,{parent:drum,cast:false})
        .name='Vinte janelas arqueadas no tambor';
      K.inst(new T.ExtrudeGeometry(drumLoom,{depth:.063,bevelEnabled:false,curveSegments:5}),
        coping,drumTrim,{parent:drum,cast:false}).name='Molduras de pedra do tambor';
      const central=K.group(0,13.18,-.12,0,g);central.name='Cúpula central de cobre com lanternim';
      capDetail(5.061,5.035,'Manto de cobre da cúpula central',central);
      K.lathe([[0,0],[.738,0],[.770,.101],[.720,.222],[.582,.274],[.569,1.711],
        [.734,1.807],[.746,1.952],[0,1.952]],limestone,0,4.938,0,
        {parent:central,cast:false},14).name='Lanternim de pedra no topo da cúpula';
      const topWindows=[];
      for(let i=0;i<8;i++){
        const a=i*Math.PI/4;
        topWindows.push([.574*Math.sin(a),6.04,.574*Math.cos(a),a]);
      }
      K.inst(deckPart(.238,.645,.049,.045),steel,topWindows,{parent:central,cast:false})
        .name='Vãos verticais do lanternim central';
      const crownRoof=K.group(0,6.915,0,0,central);crownRoof.name='Agulha acima do lanternim';
      K.lathe([[0,0],[.783,0],[.735,.150],[.486,.416],[.278,.829],[.089,1.254],[0,1.331]],
        copper,0,0,0,{parent:crownRoof,cast:false},20);
      K.sphere(.103,bandMaterial,0,1.370,0,{parent:crownRoof,cast:false},10,7);
      for(const side of [-1,1]){
        const tower=K.group(side*13.0,9.40,1.97,0,g);tower.name='Torre lateral com pilastras e cúpula';
        K.add(deckPart(3.91,6.453,3.87,.137),wallFinish,0,3.28,0,{parent:tower,cast:false})
          .name='Corpo de cantaria da torre lateral';
        K.add(deckPart(4.38,.298,4.36,.107),limestone,0,6.438,0,{parent:tower,cast:false})
          .name='Cornija com saliência no coroamento da torre';
        K.add(deckPart(4.12,.193,4.13,.070),coping,0,1.416,0,{parent:tower,cast:false})
          .name='Moldura horizontal intermediária da torre';
        const details=[];
        for(const x of [-1.645,1.645])for(const z of [-1.645,1.645]){
          details.push([deckPart(.231,5.54,.238,.029).translate(x,3.49,z),0xbda2a0]);
        }
        const frame=archPath(new T.Shape(),0,0,.570,1.70,.509);
        frame.holes.push(archPath(new T.Path(),0,.071,.427,1.585,.461));
        const trim=new T.ExtrudeGeometry(frame,{depth:.084,bevelEnabled:false,curveSegments:6});
        for(const angle of [0,Math.PI/2,Math.PI,-Math.PI/2]){
          const at=[1.954*Math.sin(angle),2.428,1.954*Math.cos(angle)];
          K.add(trim,coping,...at,{parent:tower,ry:angle,cast:false});
          K.add(new T.ShapeGeometry(archPath(new T.Shape(),0,0,.443,1.598,.471)),steel,
            at[0]*.999,at[1]+.069,at[2]*.999,{parent:tower,ry:angle,cast:false});
        }
        K.merge(details,cantaria,{parent:tower,cast:false}).name='Quatro pilastras de canto das torres laterais';
        const cupola=K.group(0,6.595,0,0,tower);cupola.name='Cúpula lateral de cobre';
        capDetail(2.29,2.527,'Manto de cobre da cúpula lateral',cupola);
        K.lathe([[0,0],[.349,0],[.362,.094],[.282,.267],[.129,.754],[.046,1.062],[0,1.153]],
          copper,0,2.498,0,{parent:cupola,cast:false},18).name='Pináculo afilado da torre lateral';
        K.sphere(.078,bandMaterial,0,3.70,0,{parent:cupola,cast:false},9,6);
      }
      K.halo(cx,y0+7.05,cz+7.6,6.9,0xf3b28c,.46);
      const court=K.group(0,.30,0,0,g);court.name='Terraço de pedra e jardins do cassino';
      // Cada face da base desce até a própria cota da encosta.
      const xz=[[-17.4,6.64],[17.4,6.64],[17.4,18.15],[-17.4,18.15]];
      const supportVertices=[],supportUV=[],supportIndices=[];
      g.updateMatrixWorld(true);
      for(const [x,z] of xz){
        const wg=g.localToWorld(new T.Vector3(x,.30,z));
        const bottom=Math.min(-.36,hillTop(wg.x,wg.z)-wg.y-.20);
        supportVertices.push(x,bottom,z,x,0,z);
      }
      for(let i=0;i<4;i++){
        const a=i*2,b=((i+1)%4)*2;
        supportIndices.push(a,a+1,b,b,a+1,b+1);
        supportUV.push(i*.5,0,i*.5,1);
      }
      const retaining=new T.BufferGeometry();
      retaining.setAttribute('position',new T.Float32BufferAttribute(supportVertices,3));
      retaining.setAttribute('uv',new T.Float32BufferAttribute(supportUV,2));
      retaining.setIndex(supportIndices);retaining.computeVertexNormals();
      const gardenStone=K.texMat(ashlar,{side:T.DoubleSide,color:0xa99495,roughness:.91,
        relief:.37,emissive:0x806977,emissiveIntensity:.34});
      K.add(retaining,gardenStone,0,0,0,{parent:court,cast:false}).name='Muros de arrimo apoiados na encosta';
      K.add(new T.PlaneGeometry(34.80,11.51).rotateX(-Math.PI/2),
        K.texMat(pavers,{color:0xbfaaa6,roughness:.89,relief:.39,emissive:0x9f7d84,emissiveIntensity:.37}),
        0,.015,12.395,{parent:court,cast:false}).name='Pavimento do terraço do cassino';
      K.add(deckPart(34.9,.115,.254,.035),limestone,0,-.048,18.160,{parent:court,cast:false})
        .name='Capeamento frontal do muro de arrimo';
      const barrier=[];
      for(const q of [-1,1]){
        const center=q*9.21;
        barrier.push([deckPart(15.66,.111,.332,.043).translate(center,.743,18.05),0xd8b8a8],
          [deckPart(15.66,.098,.308,.042).translate(center,.094,18.05),0xc5a7a1]);
      }
      K.merge(barrier,cantaria,{parent:court,cast:false}).name='Corrimão de cantaria do jardim';
      const supports=[];
      for(let i=0;i<46;i++){
        const x=-17.12+i*.760;
        if(Math.abs(x)<1.40)continue;
        supports.push([x,.098,18.05]);
      }
      const stem=new T.LatheGeometry([[0,0],[.109,0],[.109,.058],[.077,.115],[.083,.207],[.115,.294],
        [.105,.376],[.064,.455],[.081,.507],[.090,.578],[0,.578]].map(([r,h])=>new T.Vector2(r,h)),10);
      K.inst(stem,limestone,supports,{parent:court,cast:false}).name='Balaústres torneados no limite do terraço';
      const garden=new T.Shape();
      garden.absellipse(0,0,7.5,3.85,0,Math.PI*2,false);
      K.add(new T.ShapeGeometry(garden,24).rotateX(-Math.PI/2),K.texMat(coastalLoam,{
        color:0x6b8066,roughness:.96,emissive:0x58625f,emissiveIntensity:.35}),0,.022,13.01,
        {parent:court,cast:false}).name='Parterre oval em torno da fonte';
      const trim=[];
      for(let i=0;i<58;i++){
        const a=Math.PI*2*i/58,x=7.51*Math.cos(a),z=13.01+3.85*Math.sin(a);
        trim.push([x,.057,z,-Math.atan2(3.85*Math.cos(a),-7.51*Math.sin(a))]);
      }
      K.inst(deckPart(.590,.089,.143,.016),coping,trim,{parent:court,cast:false})
        .name='Pedras curvas na borda do canteiro';
      const pathPlan=[];
      for(const x of [-5.85,5.85]){
        for(let i=0;i<3;i++){
          pathPlan.push([x,.044,8.05+i*.702]);
        }
      }
      K.inst(deckPart(1.25,.116,.592,.073),limestone,pathPlan,{parent:court,cast:false})
        .name='Seis peças de pedra da passagem junto à fachada';
      const shrubs=[];
      for(const side of [-1,1])for(let i=0;i<7;i++){
        const x=side*(8.93+i*1.09);
        shrubs.push([x,.18,16.79,0,.92+.14*Math.cos(i)]);
      }
      instC(new T.IcosahedronGeometry(.447,1).scale(1,.7,1),K.mat(0xffffff,{
        roughness:.91,emissive:0x5d615e,emissiveIntensity:.41}),shrubs,
        [0x688174,0x7c8e6c,0x6c826b,0x7b8c7d],{parent:court,cast:false})
        .name='Canteiros de arbustos nas laterais do jardim';

      const fountain=K.group(0,.029,13.03,0,court);fountain.name='Fonte do jardim do cassino';
      K.lathe([[0,0],[2.18,0],[2.37,.023],[2.49,.069],[2.55,.168],[2.51,.293],[2.51,.417],
        [2.57,.477],[2.485,.552],[2.371,.570],[2.268,.538],[2.224,.448],[2.199,.254],
        [2.061,.199],[0,.190]],limestone,0,0,0,{parent:fountain,cast:false},42)
        .name='Tanque de pedra com borda dupla e fundo rebaixado';
      for(const [r,y] of [[2.48,.179],[2.46,.289],[2.405,.563]]){
        K.torus(r,.024,coping,0,y,0,{parent:fountain,rx:Math.PI/2,cast:false},5,42);
      }
      const waterMat=K.mat(0x789cab,{roughness:.23,metalness:.14,transparent:true,opacity:.84,
        depthWrite:false,emissive:0x5c778d,emissiveIntensity:.59});
      K.add(new T.CircleGeometry(2.212,42).rotateX(-Math.PI/2),waterMat,0,.399,0,
        {parent:fountain,cast:false}).name='Nível de água abaixo da borda do tanque';
      K.lathe([[0,0],[.616,0],[.681,.059],[.728,.155],[.700,.251],[.578,.333],[.438,.433],
        [.293,.523],[.239,.703],[.267,.909],[.339,1.024],[.532,1.075],[.539,1.140],[0,1.146]],
        limestone,0,.212,0,{parent:fountain,cast:false},30).name='Coluna torneada da fonte';
      K.lathe([[0,0],[.492,0],[.504,.053],[.559,.100],[.684,.140],[.773,.212],
        [.794,.276],[.740,.310],[.657,.279],[.598,.238],[.488,.219],[0,.195]],
        coping,0,1.319,0,{parent:fountain,cast:false},31).name='Taça de pedra aberta da fonte';
      K.add(new T.CircleGeometry(.612,29).rotateX(-Math.PI/2),waterMat,0,1.557,0,
        {parent:fountain,cast:false}).name='Nível de água da taça superior';
      K.lathe([[0,0],[.121,0],[.134,.043],[.071,.153],[.059,.268],[.083,.311],[0,.342]],
        bandMaterial,0,1.529,0,{parent:fountain,cast:false},16).name='Bico torneado da fonte';
      const sprays=[];
      for(let i=0;i<8;i++){
        const a=Math.PI*i/4,ca=Math.cos(a),sa=Math.sin(a);
        const samples=[[.073,1.837],[.261,2.035],[.571,1.838],[1.194,1.187],[1.485,.402]]
          .map(([x,y])=>new T.Vector3(x*ca,y,x*sa));
        const path=new T.CatmullRomCurve3(samples);
        sprays.push(path);
        K.add(new T.TubeGeometry(path,17,.014,5,false),
          K.mat(0xb6c1d4,{roughness:.35,transparent:true,opacity:.64,depthWrite:false,
            emissive:0x8ea8bd,emissiveIntensity:.48}),0,0,0,{parent:fountain,cast:false})
          .name='Arco fino de água da fonte';
      }
      const drops=K.inst(new T.SphereGeometry(.026,6,5).scale(1,1.4,1),waterMat,
        Array.from({length:16},()=>[0,0,0]),{parent:fountain,cast:false});
      drops.frustumCulled=false;drops.name='Gotas animadas que seguem os jatos';
      const drop=new T.Object3D();
      const updateDrops=t=>{
        for(let i=0;i<16;i++){
          drop.position.copy(sprays[i%8].getPointAt((t*.65+i*.109)%1));
          drop.updateMatrix();drops.setMatrixAt(i,drop.matrix);
        }
        drops.instanceMatrix.needsUpdate=true;
      };
      updateDrops(0);K.tick((dt,t)=>updateDrops(t));
    }
    // Rochedo em camadas de calcário com a cidadela apoiada no platô.
    {
      const cape=K.group(169,0,-78);cape.name='Rochedo e cidadela do Palácio';
      const breaks=38,levels=[
        [WY-.47,1.00,0],[WY+.47,1.012,0],[2.26,1.010,.25],[5.73,.966,.62],
        [8.70,.907,1.01],[12.37,.852,1.45],[15.46,.782,1.93],[18.32,.721,2.31],[20.24,.647,2.85],
      ];
      const strata=[0x625664,0x8e746f,0xb09a85,0x8e7d71,0xb09b88,0x948477,0xb5a293,0x9d8b80];
      const rockPos=[],rockUVW=[],rockRGB=[],rockFaces=[];
      for(const [row,[height,width,shift]] of levels.entries()){
        for(let i=0;i<=breaks;i++){
          const a=i*Math.PI*2/breaks;
          const ragged=1+.041*Math.cos(a*5+row*.381)+.027*Math.sin(a*9-row*.36);
          const x=40.2*width*ragged*Math.cos(a)+shift,z=38.6*width*ragged*Math.sin(a)-shift*.65;
          const y=height+Math.min(row,5)*.148*(Math.sin(a*4+row*.38)+.53*Math.sin(a*9+row*.55));
          rockPos.push(x,y,z);rockUVW.push(i/breaks*9,y/4.6);
          const c=new T.Color(strata[Math.min(row,strata.length-1)]).offsetHSL(0,0,
            .047*Math.sin(a*4+row*.72)+.021*Math.cos(a*13-row*.18));
          rockRGB.push(c.r,c.g,c.b);
          if(row&&i){
            const d=row*(breaks+1)+i,c=d-1,b=d-breaks-1,a=b-1;
            rockFaces.push(a,c,b,b,c,d);
          }
        }
      }
      const rockMesh=new T.BufferGeometry();
      rockMesh.setAttribute('position',new T.Float32BufferAttribute(rockPos,3));
      rockMesh.setAttribute('uv',new T.Float32BufferAttribute(rockUVW,2));
      rockMesh.setAttribute('color',new T.Float32BufferAttribute(rockRGB,3));
      rockMesh.setIndex(rockFaces);rockMesh.computeVertexNormals();
      const cracks=K.canvasTex(96,96,(ctx,w,h)=>{
        const rand=K.rng(402811);
        ctx.fillStyle='#e5cec5';ctx.fillRect(0,0,w,h);
        for(let i=0;i<14;i++){
          const y=Math.floor(rand()*h),dy=rand()*7-3.5;
          ctx.strokeStyle=i%2?'rgba(125,97,98,.34)':'rgba(251,230,221,.43)';
          ctx.lineWidth=.5+rand()*1.3;
          ctx.beginPath();ctx.moveTo(0,y);ctx.bezierCurveTo(w*.33,y-dy,w*.66,y+dy,w,y);ctx.stroke();
        }
      },[1,1]);
      K.add(rockMesh,K.texMat(cracks,{vertexColors:true,roughness:.94,relief:.54,
        emissive:0x7a6570,emissiveIntensity:.35}),0,0,0,{parent:cape,cast:false})
        .name='Falésia de calcário com oito estratos';
      const capPos=[2.85,20.17,-1.8525],capFaces=[];
      for(let k=0;k<=breaks;k++){
        const i=(levels.length-1)*(breaks+1)+k;
        capPos.push(...rockPos.slice(i*3,i*3+3));
        if(k)capFaces.push(0,k+1,k);
      }
      const cap=new T.BufferGeometry();
      cap.setAttribute('position',new T.Float32BufferAttribute(capPos,3));
      cap.setIndex(capFaces);cap.computeVertexNormals();
      const plateau=K.mat(0xa8998f,{roughness:.96,emissive:0x76636a,emissiveIntensity:.30});
      K.add(cap,plateau,0,0,0,{parent:cape,cast:false}).name='Platô de fundação da cidadela';
      const fortress=K.group(-.4,20.03,2.6,0,cape);fortress.name='Cidadela com torreões e muralhas ameadas';
      const sandstone=K.mat(0xc5a99c,{roughness:.90,emissive:0x7f656b,emissiveIntensity:.32});
      const lightStone=K.mat(0xd2b8aa,{roughness:.86,emissive:0x896c72,emissiveIntensity:.35});
      const oldWood=K.mat(0x766276,{roughness:.86,emissive:0x634e58,emissiveIntensity:.42});
      const castleWall=K.texMat(K.canvasTex(256,128,(ctx,w,h)=>{
        ctx.fillStyle='#e6c8bc';ctx.fillRect(0,0,w,h);
        for(let j=0;j<7;j++){
          const y=j*h/7;
          ctx.fillStyle='#c8a69e';ctx.fillRect(0,y,w,.9);
          for(let i=-1;i<7;i++)ctx.fillRect((i+(j%2)*.5)*w/6,y,.9,h/7);
        }
      },[1,1]),{relief:.29,roughness:.91,emissive:0x886870,emissiveIntensity:.43});
      const greatHall=K.group(0,0,-.8,0,fortress);greatHall.name='Salão fortificado com telhado de quatro águas';
      K.add(deckPart(29.4,6.35,12.1,.40),castleWall,0,3.32,0,{parent:greatHall,cast:false});
      K.add(roofHip(.124,.540,.557).scale(28.7,10.75,11.60),K.mat(0xa27b79,{
        roughness:.88,emissive:0x795663,emissiveIntensity:.39}),0,6.65,0,{parent:greatHall,cast:false});
      K.box(30.15,.173,12.72,lightStone,0,6.50,0,{parent:greatHall,cast:false});
      const front=K.group(0,0,6.67,0,fortress);front.name='Muralha frontal e portal';
      K.add(deckPart(29.05,4.17,1.09,.142),castleWall,0,2.06,0,{parent:front,cast:false});
      const battlements=[],slits=[],sills=[];
      for(let i=0;i<20;i++)battlements.push([-13.49+1.42*i,4.56,0]);
      for(let i=0;i<11;i++){
        const x=(i-5)*2.18;
        if(i===5)continue;
        slits.push([x,2.48,.581]);sills.push([x,2.08,.655]);
      }
      K.inst(deckPart(.79,.86,.81,.067),sandstone,battlements,{parent:front,cast:false})
        .name='Vinte merlões na muralha frontal';
      K.inst(new T.BoxGeometry(.257,.691,.035),oldWood,slits,{parent:front,cast:false})
        .name='Seteiras voltadas para a marina';
      K.inst(new T.BoxGeometry(.468,.10,.26),lightStone,sills,{parent:front,cast:false});
      const arch=new T.Shape();
      arch.moveTo(-1.04,.02);arch.lineTo(-1.04,1.94);
      arch.quadraticCurveTo(0,3.50,1.04,1.94);arch.lineTo(1.04,.02);arch.closePath();
      K.add(new T.ShapeGeometry(arch),oldWood,0,0,.584,{parent:front,cast:false}).name='Portal em arco da cidadela';
      for(const side of [-1,1]){
        K.box(.22,2.04,.19,lightStone,side*1.05,1.07,.611,{parent:front,cast:false});
        const tower=K.group(side*14.2,0,5.64,0,fortress);tower.name='Torreão quadrado ameado';
        K.add(deckPart(4.81,8.88,4.77,.216),castleWall,0,4.44,0,{parent:tower,cast:false});
        K.add(deckPart(5.15,.37,5.13,.093),lightStone,0,8.84,0,{parent:tower,cast:false});
        const crown=[];
        for(const t of [-2.0,-.66,.66,2.0]){
          for(const z of [-2.17,2.17])crown.push([t,9.32,z]);
          if(Math.abs(t)<1)for(const x of [-2.17,2.17])crown.push([x,9.32,t]);
        }
        K.inst(deckPart(.61,.75,.62,.055),sandstone,crown,{parent:tower,cast:false});
        for(const h of [3.05,6.39])K.add(deckPart(.388,1.29,.07,.027),oldWood,0,h,2.422,{parent:tower,cast:false});
      }
      const houses=[
        [-17.1,-11.3],[-11.8,-14.2],[-6.2,-15.5],[-.3,-16.1],[5.9,-15.9],[11.8,-14.2],[17.5,-10.9],
        [-21.1,-4.6],[-21.9,1.0],[-21.4,6.1],[-18.6,10.5],[20.6,-5.6],[22.1,.4],[20.3,6.9],
        [-14.4,-9.1],[-7.8,-9.2],[7.0,-8.9],[14.0,-9.5],
      ];
      const siteRay=new T.Raycaster(),siteOrigin=new T.Vector3(),down=new T.Vector3(0,-1,0);
      const plot=new T.Mesh(cap,plateau);
      for(const [i,[x,z]] of houses.entries()){
        const jitterX=(R()-.5)*.79,jitterZ=(R()-.5)*.79,w=3.18+R()*1.07,
          h=2.96+R()*2.06,d=3.07+R()*1.10,sill=.58+R()*.41;
        const px=x+jitterX-2.85,pz=z+jitterZ+1.8525;
        const normalized=Math.hypot(px/24.5,pz/23.5),inset=Math.min(1,.814/normalized);
        const homeX=px*inset+2.85,homeZ=pz*inset-1.8525;
        const foot=[];
        for(const dx of [-w*.5,w*.5])for(const dz of [-d*.5,d*.5]){
          siteRay.set(siteOrigin.set(homeX+dx,31,homeZ+dz),down);
          foot.push(siteRay.intersectObject(plot,false)[0].point.y);
        }
        const home=K.group(homeX,Math.min(...foot)-.103,homeZ,0,cape);
        home.name='Casa histórica sobre o Rochedo';
        const plaster=K.mat([0xcfac9d,0xd4b8a9,0xc5a8a9][i%3],{
          roughness:.89,emissive:0x82636e,emissiveIntensity:.38});
        K.box(w,h,d,plaster,0,h*.5,0,{parent:home,cast:false});
        K.add(roofHip(.17,.56,.55).scale(w,h,d),K.mat(0x9b787a,{roughness:.89,
          emissive:0x795c67,emissiveIntensity:.41}),0,h,0,{parent:home,cast:false});
        for(const side of [-1,1]){
          K.box(.40,.65,.06,oldWood,side*w*.249,h*sill,d*.5+.029,{parent:home,cast:false});
          K.box(.56,.09,.23,lightStone,side*w*.249,h*sill-.37,d*.5+.07,{parent:home,cast:false});
        }
      }
    }
    // Sol baixo com disco esférico e halo de dispersão que respeita o relevo.
    {
      const sunset=K.group(-242,7.82,32.27);sunset.name='Sol no horizonte da marina';
      sunset.userData.noCol=true;
      const volume=new T.SphereGeometry(5.17,36,24);
      const p=volume.attributes.position,colors=[];
      const amber=new T.Color(0xfca263),cream=new T.Color(0xffe6b0),tone=new T.Color();
      for(let i=0;i<p.count;i++){
        const height=p.getY(i)/5.17,wave=Math.sin(height*51+p.getX(i)*.07);
        const mix=T.MathUtils.smoothstep(height,-.82,.80);
        tone.copy(amber).lerp(cream,mix).multiplyScalar(1.10+.23*mix+.028*wave);
        colors.push(tone.r,tone.g,tone.b);
      }
      volume.setAttribute('color',new T.Float32BufferAttribute(colors,3));
      const star=K.add(volume,new T.MeshBasicMaterial({vertexColors:true,fog:false,toneMapped:false}),
        0,0,0,{parent:sunset,cast:false,recv:false});
      star.name='Disco solar com gradiente de ocaso';
      star.raycast=()=>{};
      const scattering=K.canvasTex(128,128,(c,w,h)=>{
        const air=c.createRadialGradient(w*.5,h*.5,0,w*.5,h*.5,w*.5);
        air.addColorStop(0,'rgba(255,196,141,.69)');
        air.addColorStop(.20,'rgba(255,161,105,.53)');
        air.addColorStop(.35,'rgba(255,140,87,.31)');
        air.addColorStop(.58,'rgba(238,109,81,.116)');
        air.addColorStop(.83,'rgba(225,111,83,.027)');
        air.addColorStop(1,'rgba(220,108,81,0)');
        c.fillStyle=air;c.fillRect(0,0,w,h);
      });
      const halo=new T.Sprite(new T.SpriteMaterial({map:scattering,transparent:true,depthWrite:false,
        blending:T.AdditiveBlending,toneMapped:false,fog:false,opacity:.89}));
      halo.name='Halo de dispersão atmosférica';
      halo.scale.set(50,44,1);halo.raycast=()=>{};sunset.add(halo);
    }

    // ------------------------------------------------------------ margem da frente: cais, palmeiras e o hotel do sniper
    const frontQuay=K.group();frontQuay.name='Cais em frente ao Hôtel Belvédère';
    K.box(320,2.8,8,quayStone,0,WY+1.3,48,{parent:frontQuay,cast:false})
      .name='Muro da margem do hotel';
    K.add(new T.PlaneGeometry(320,2.8),K.texMat(mortarMap,{relief:.53,roughness:.94,
      emissive:0x6f5866,emissiveIntensity:.35}),0,WY+1.3,43.986,{parent:frontQuay,ry:Math.PI,cast:false})
      .name='Fiadas da margem do hotel voltadas ao canal';
    K.add(new T.PlaneGeometry(320,7.96).rotateX(-Math.PI/2),K.texMat(pavers,{relief:.37,
      roughness:.91,emissive:0x7e646d,emissiveIntensity:.29}),0,WY+2.709,48,
      {parent:frontQuay,cast:false}).name='Passeio de pedra abaixo do hotel';
    const hotelBankElevation=(x,z)=>WY+2.8+Math.max(0,z-52)*.5+Math.sin(x*.05)*2;
    {
      const terrain=new T.PlaneGeometry(400,90,40,10).rotateX(-Math.PI/2).translate(0,0,97);
      const p=terrain.attributes.position,uv=terrain.attributes.uv;
      for(let i=0;i<p.count;i++){
        const x=p.getX(i),z=p.getZ(i);
        p.setY(i,hotelBankElevation(x,z));uv.setXY(i,x/21,z/21);
      }
      terrain.computeVertexNormals();
      K.add(terrain,K.texMat(coastalLoam,{color:0x73856c,roughness:.94,emissive:0x605866,
        emissiveIntensity:.41}),0,0,0,{cast:false,recv:false}).name='Encosta ajardinada da margem do hotel';
    }
    {
      const position=[],uv=[],faces=[];
      for(let i=0;i<=32;i++){
        const x=-160+i*10,base=WY-.27,top=Math.max(base+.025,hotelBankElevation(x,52));
        position.push(x,base,51.986,x,top,51.986);
        uv.push(i/32,0,i/32,(top-base)*.31);
        if(i){
          const a=(i-1)*2,b=i*2;
          faces.push(a,a+1,b,b,a+1,b+1);
        }
      }
      const wall=new T.BufferGeometry();
      wall.setAttribute('position',new T.Float32BufferAttribute(position,3));
      wall.setAttribute('uv',new T.Float32BufferAttribute(uv,2));
      wall.setIndex(faces);wall.computeVertexNormals();
      K.add(wall,K.texMat(mortarMap,{relief:.37,roughness:.95,emissive:0x665662,
        emissiveIntensity:.38}),0,0,0,{parent:frontQuay,cast:false})
        .name='Parede de contenção entre o passeio e a encosta do hotel';
    }
    for(let x=-150;x<=150;x+=12){
      if(Math.abs(x+6)<10)continue;
      palm(x,WY+2.7,46.5,5.5+R()*1.5);
    }
    flushPalms();
    {
      const pastel=['#e2cbb7','#dec1b8','#e8d6b9','#ccada5','#d9c8d1','#bac9cc'];
      const housing=K.group();housing.name='Edifícios com cornijas e sacadas da margem do hotel';
      const faceParts=K.vcol({roughness:.84,emissive:0x72616a,emissiveIntensity:.40});
      const plinth=K.texMat(footingTex,{roughness:.91,emissive:0x7e6670,emissiveIntensity:.38});
      for(let i=0;i<14;i++){
        const x=-130+i*19+R()*4;
        if(Math.abs(x+6)<20)continue;
        const h=10+R()*12,z=60+R()*8,reference=WY+3+R()*4;
        const sites=[-7.1,7.1].flatMap(dx=>[-5.1,5.1].map(dz=>hotelBankElevation(x+dx,z+dz)));
        const ground=Math.max(reference,Math.max(...sites))+.24;
        const base=Math.min(...sites,reference)-.56;
        const home=K.group(x,ground,z,0,housing);home.name='Residência de pedra na margem do hotel';
        const shell=K.facade(14,h,10,0,0,{parent:home,wall:pastel[i%6],dark:'#5f5768',
          lit:.4,glow:.4,bays:6,floors:6});
        shell.name='Fachada da residência voltada ao porto';
        shell.material=K.texMat(shell.material.map,{emissiveMap:shell.material.map,emissive:0x9e8389,
          emissiveIntensity:.46,relief:.26,roughness:.85});
        K.add(cityVolume,plinth,0,base-ground,0,{parent:home,cast:false,s:[14.11,ground-base,10.07]})
          .name='Embasamento de pedra sob a residência';
        const edge=[
          [new T.BoxGeometry(14.43,.23,10.26).translate(0,.36,0),0x9c8b91],
          [new T.BoxGeometry(14.51,.257,10.47).translate(0,h-.09,0),0xcebab5],
        ];
        for(const x of [-6.68,6.68])edge.push([new T.BoxGeometry(.37,h,.16)
          .translate(x,h*.5,-5.058),0xc2a7a5]);
        for(let floor=0;floor<6;floor++)for(let col=0;col<6;col++){
          const x=(col-2.5)*14/6,y=h*(floor+.095)/6;
          edge.push([new T.BoxGeometry(1.54,.086,.30).translate(x,y,-5.10),0xb39a9c]);
          if(i%2===0&&floor%2===0&&col>0&&col<5){
            edge.push([new T.BoxGeometry(1.63,.120,.48).translate(x,y-.060,-5.246),0xc1a7a5],
              [new T.BoxGeometry(1.62,.067,.046).translate(x,y+.501,-5.452),0x695b71]);
            for(const dx of [-.69,0,.69]){
              edge.push([new T.BoxGeometry(.051,.51,.043).translate(x+dx,y+.236,-5.452),0x726277]);
            }
          }else if(i%2===1){
            for(const side of [-1,1])edge.push([new T.BoxGeometry(.115,h*.102,.104)
              .translate(x+side*.745,y+h*.067,-5.064),0x826f7b]);
          }
        }
        K.merge(edge,faceParts,{parent:home,cast:false}).name='Peitoris de pedra, portadas e sacadas em ferro';
        if(i%3!==2)K.add(roofHip(.116,.53,.54).scale(14.0,h*.73,10.0),
          K.mat(0xa07c80,{roughness:.85,emissive:0x82646f,emissiveIntensity:.43}),0,h,0,
          {parent:home,cast:false}).name='Telhado de quatro águas da residência';
        else K.add(deckPart(5.9,1.3,3.1,.22),quayStone,.45,h+.60,-.51,{parent:home,cast:false})
          .name='Casa de máquinas sobre a cobertura';
      }
    }
    // Hôtel Belvédère, com janelas recuadas, sacadas abertas e acesso de pedra.
    {
      const hx=-6,hz=58.5,hy=WY+3.2;
      const warmWindows=Array.from({length:72},()=>R()<.40);
      const hotel=K.group(hx,hy,hz);hotel.name='Hôtel Belvédère';
      const hotelStone=K.mat(0xdec9b8,{roughness:.77,emissive:0xa9868a,emissiveIntensity:.35});
      const panels=K.mat(0xad949a,{roughness:.82,emissive:0x8a6d7b,emissiveIntensity:.36});
      const railingMetal=K.vcol({roughness:.53,metalness:.34,emissive:0x726172,emissiveIntensity:.43});
      const hotelCladding=K.canvasTex(128,96,(c,w,h)=>{
        c.fillStyle='#e4cbc2';c.fillRect(0,0,w,h);
        for(let i=0;i<8;i++){
          const y=i*h/8;
          c.fillStyle='#bfa4a5';c.fillRect(0,y,w,1.05);
          for(let j=-1;j<=5;j++)c.fillRect((j+(i%2)*.5)*w/5,y,.92,h/8);
          c.fillStyle='rgba(114,77,91,.10)';c.fillRect(0,y+1,w,1.2);
        }
      },[4,5]);
      const cladding=K.texMat(hotelCladding,{color:0xe0c9bc,roughness:.86,relief:.31,
        emissive:0x9a7982,emissiveIntensity:.46});
      K.add(deckPart(25.90,25.96,8.46,.090),cladding,0,13,.411,{parent:hotel,cast:false})
        .name='Corpo de cantaria do hotel';
      const openingOutline=new T.Shape();
      openingOutline.moveTo(-13,.00);openingOutline.lineTo(13,0);openingOutline.lineTo(13,26);
      openingOutline.lineTo(-13,26);openingOutline.closePath();
      const opening=(path,x,y,width,shoulder,rise)=>{
        path.moveTo(x-width,y);path.lineTo(x-width,y+shoulder);
        path.quadraticCurveTo(x-width,y+shoulder+rise*.74,x,y+shoulder+rise);
        path.quadraticCurveTo(x+width,y+shoulder+rise*.74,x+width,y+shoulder);
        path.lineTo(x+width,y);path.closePath();return path;
      };
      const lightGlass=K.mat(0xb99eae,{roughness:.45,metalness:.22,emissive:0xe3a288,emissiveIntensity:.81});
      const darkHotelGlass=K.mat(0x645a71,{roughness:.38,metalness:.24,emissive:0x73617b,emissiveIntensity:.51});
      const windows=[],special=[];
      for(const [floor,y] of [.94,4.01,7.26,10.59,14.12,17.41,20.70,23.68].entries()){
        for(let bay=0;bay<6;bay++){
          const x=(bay-2.5)*4.18;
          if((floor===0||floor===4)&&(bay===2||bay===3))continue;
          const h=floor===7?1.72:2.17,r=floor===7?.78:.95;
          openingOutline.holes.push(opening(new T.Path(),x,y,r,h,.196));
          windows.push({x,y,h,r,lit:warmWindows[bay*9+floor],
            balcony:floor>0&&floor<7,short:floor===7});
        }
      }
      special.push({name:'Portal do hotel com vidro e portas de entrada',x:0,y:.52,r:1.540,h:2.66,rise:.626});
      special.push({name:'Portas francesas da suíte Belvédère',x:0,y:13.77,r:2.524,h:2.68,rise:.399});
      for(const o of special)openingOutline.holes.push(opening(new T.Path(),o.x,o.y,o.r,o.h,o.rise));
      const front=new T.ExtrudeGeometry(openingOutline,{depth:.318,bevelEnabled:false,curveSegments:7}).rotateY(Math.PI);
      const uvs=front.attributes.uv,coords=front.attributes.position;
      for(let i=0;i<uvs.count;i++)uvs.setXY(i,coords.getX(i)/26+.5,coords.getY(i)/26);
      K.add(front,cladding,0,0,-4.186,{parent:hotel,cast:false})
        .name='Fachada do hotel com aberturas na cantaria';
      const makeWindow=(r,h,rise)=>{
        const mesh=new T.ShapeGeometry(opening(new T.Shape(),0,-.024,r+.035,h+.052,rise+.026),8)
          .rotateY(Math.PI);
        const caseOuter=opening(new T.Shape(),0,-.074,r+.147,h+.095,rise+.066);
        caseOuter.holes.push(opening(new T.Path(),0,-.005,r-.008,h+.006,rise));
        const trim=new T.ExtrudeGeometry(caseOuter,{depth:.138,bevelEnabled:true,bevelThickness:.010,
          bevelSize:.010,bevelSegments:1,curveSegments:7}).rotateY(Math.PI);
        return {mesh,trim};
      };
      const glazingParts=[],sills=[],shutters=[],balconies=[];
      for(const short of [false,true]){
        const rows=windows.filter(o=>o.short===short),first=rows[0];
        const style=makeWindow(first.r,first.h,.196);
        K.inst(style.trim,hotelStone,rows.map(o=>[o.x,o.y,-4.522]),{parent:hotel,cast:false})
          .name=short?'Molduras das janelas do último piso':'Molduras de cantaria dos quartos';
        for(const light of [false,true]){
          const loc=rows.filter(o=>o.lit===light).map(o=>[o.x,o.y,-4.030]);
          if(loc.length)K.inst(style.mesh,light?lightGlass:darkHotelGlass,loc,{parent:hotel,cast:false})
            .name=light?'Janelas acesas recuadas no hotel':'Janelas escuras recuadas no hotel';
        }
        for(const {x,y,h,r,balcony} of rows){
          glazingParts.push([deckPart(.039,h*.94,.051,.011).translate(x,y+h*.52,-4.074),0x927981],
            [deckPart(r*1.91,.042,.054,.011).translate(x,y+h*.57,-4.075),0x967a84]);
          sills.push([x,y-.071,-4.648,0,[short?.90:1,1,1]]);
          for(const side of [-1,1]){
            shutters.push([x+side*(r+.370),y+h*.524,-4.550,side*.105,[1,h/2.17,1]]);
          }
          if(balcony)balconies.push([x,y-.128,-4.985]);
        }
      }
      const louvers=[[deckPart(.412,2.119,.061,.031),0x7b6d81]];
      // A aleta tem faces longas e o chanfro só na borda voltada à rua.
      const louverSection=[[.021,-.033],[-.013,-.033],[-.021,-.025],
        [-.021,.025],[-.013,.033],[.021,.033]];
      const louver=new T.ExtrudeGeometry(new T.Shape(louverSection.map(([z,y])=>new T.Vector2(-z,y))),
        {depth:.326,bevelEnabled:false}).rotateY(Math.PI/2).translate(-.163,0,0).rotateX(.18);
      for(let i=0;i<16;i++){
        louvers.push([louver.clone().translate(0,-.946+i*.126,-.038),
          i%3===0?0x9c8593:0x8b7a8a]);
      }
      K.inst(K.juntar(louvers),railingMetal,shutters,{parent:hotel,cast:false})
        .name='Portadas com aletas inclinadas dos quartos';
      K.merge(glazingParts,railingMetal,{parent:hotel,cast:false}).name='Caixilhos verticais e travessas das janelas';
      K.inst(deckPart(2.251,.136,.483,.048),hotelStone,sills,{parent:hotel,cast:false})
        .name='Peitoris dos quartos voltados ao mar';
      const railParts=[
        [deckPart(2.73,.159,1.193,.059).translate(0,-.087,-.080),0xc8ada6],
        [deckPart(2.71,.065,.096,.032).translate(0,.773,-.628),0x8f7786],
        [deckPart(2.63,.063,.071,.027).translate(0,.114,-.626),0x836d80],
      ];
      for(let i=0;i<11;i++){
        const x=-1.20+i*.240,offset=i%2===0?.029:-.029;
        const bend=new T.CatmullRomCurve3([[x,.118,-.628],[x+offset,.417,-.614],[x,.767,-.629]]
          .map(([x,y,z])=>new T.Vector3(x,y,z)));
        railParts.push([new T.TubeGeometry(bend,3,.012,4,false),i%2===0?0x856f7e:0x96818c]);
      }
      for(const side of [-1,1]){
        railParts.push([deckRod([side*1.287,.764,-.629],[side*1.287,.764,.345],.023),0xa0848c],
          [deckRod([side*1.283,.091,-.611],[side*1.283,.789,-.621],.025),0xa48a92],
          [deckPart(.154,.362,.336,.047).rotateX(-.23).translate(side*.888,-.302,.190),0xb69a9a]);
      }
      K.inst(K.juntar(railParts),railingMetal,balconies,{parent:hotel,cast:false})
        .name='Sacadas dos quartos com guarda-corpos vazados e mísulas';
      for(const o of special){
        const element=K.group(0,o.y,-4.035,0,hotel);element.name=o.name;
        const glass=makeWindow(o.r,o.h,o.rise);
        K.add(glass.mesh,o.y>.9?darkHotelGlass:lightGlass,0,0,0,{parent:element,cast:false});
        K.add(glass.trim,hotelStone,0,0,-.483,{parent:element,cast:false});
        for(const x of [-o.r*.49,0,o.r*.49]){
          K.box(.076,o.h,.071,panels,x,o.h*.50,-.079,{parent:element,cast:false});
          if(x!==0)K.box(.051,.318,.046,goldLine,x+Math.sign(x)*.14,1.24,-.126,
            {parent:element,cast:false});
        }
        K.box(o.r*1.89,.083,.072,panels,0,o.h-.061,-.074,{parent:element,cast:false});
      }
      const bands=[];
      for(const y of [.43,3.80,9.88,16.83,23.36,25.86]){
        bands.push([deckPart(26.18,.146,.266,.028).translate(0,y,-4.556),0xd1b6a6]);
      }
      for(const side of [-1,1]){
        for(let i=0;i<13;i++){
          bands.push([deckPart(.703,.543,.294,.054).translate(side*12.61,1.06+i*1.846,-4.571),
            i%2?0xbda49d:0xc8ad9d]);
        }
      }
      K.merge(bands,railingMetal,{parent:hotel,cast:false}).name='Cornijas e cunhais salientes do Belvédère';
      K.add(deckPart(26.86,.31,9.72,.125),hotelStone,0,26.015,-.06,{parent:hotel,cast:false})
        .name='Cornija superior saliente do hotel';
      const roofing=K.mat(0x9c7481,{roughness:.87,metalness:.12,emissive:0x815f72,emissiveIntensity:.38});
      K.add(roofHip(.168,.531,.535).scale(25.8,8.29,9.12),roofing,0,26.15,-.064,{parent:hotel,cast:false})
        .name='Telhado em quatro águas sobre a cornija';
      for(const x of [-9.81,9.81]){
        K.add(deckPart(.751,1.644,.681,.071),hotelStone,x,27.04,1.75,{parent:hotel,cast:false})
          .name='Chaminé de ventilação do hotel';
        K.add(deckPart(.912,.132,.790,.045),panels,x,27.91,1.75,{parent:hotel,cast:false})
          .name='Chapéu de pedra da chaminé';
      }
      const marquee=K.group(0,27.53,-4.625,0,hotel);marquee.name='Placa do Hôtel Belvédère';
      K.add(deckPart(15.68,.831,.258,.095),panels,0,0,0,{parent:marquee,cast:false})
        .name='Caixa de pedra do letreiro';
      const signSupports=[];
      for(const x of [-6.31,6.31]){
        signSupports.push([deckPart(.231,1.32,.176,.035).translate(x,-.91,.048),0x897182],
          [deckPart(.382,.143,.340,.038).translate(x,-1.510,.093),0xa28a93],
          [deckRod([x,-.481,.106],[x,-1.481,.384],.046),0x8f7889]);
      }
      K.merge(signSupports,railingMetal,{parent:marquee,cast:false})
        .name='Dois suportes do letreiro fixados à cornija';
      K.sign('HÔTEL BELVÉDÈRE',14.95,1.13,0,.002,-.144,{parent:marquee,ry:Math.PI,
        neon:true,color:'#eac3a9',font:'Didot, Georgia, serif',w:704,size:63,k:1.22}).name='Nome iluminado do hotel';
      const entry=K.group(0,0,0,0,hotel);entry.name='Pórtico e escadaria de chegada do hotel';
      const stairMaterial=K.mat(0xc6aba4,{roughness:.89,emissive:0x9f7880,emissiveIntensity:.34});
      const entranceSteps=[];
      for(let i=0;i<6;i++){
        const y=(i+1)*.168-.671,z=-8.10+i*.324;
        const depth=.350+(5-i)*.014;
        K.add(deckPart(5.91,.174*(i+1),depth,.042),stairMaterial,0,y-.087*i,z,
          {parent:entry,cast:false}).name='Degrau de entrada em pedra';
        entranceSteps.push([0,y+.096,z-.143]);
      }
      K.inst(deckPart(5.87,.024,.064,.014),hotelStone,entranceSteps,{parent:entry,cast:false})
        .name='Cordão de pedra nos degraus de entrada';
      K.add(deckPart(6.052,.191,2.019,.052),hotelStone,0,.486,-5.465,
        {parent:entry,cast:false}).name='Patamar apoiado junto às portas de entrada';
      K.box(5.90,1.050,2.014,stairMaterial,0,-.024,-5.44,{parent:entry,cast:false})
        .name='Base de alvenaria do patamar de entrada';
      const brackets=[];
      for(const side of [-1,1]){
        const x=side*2.671;
        K.lathe([[0,0],[.182,0],[.198,.051],[.173,.177],[.132,.233],[.107,2.404],
          [.128,2.502],[.184,2.548],[.193,2.628],[0,2.628]],hotelStone,x,.58,-5.984,
          {parent:entry,cast:false},15).name='Coluna torneada do pórtico';
        brackets.push([deckRod([x,3.07,-5.974],[x,3.729,-5.896],.052),0x8f7d8f]);
      }
      K.merge(brackets,railingMetal,{parent:entry,cast:false}).name='Consoles superiores do pórtico';
      K.add(deckPart(5.996,.263,1.773,.070),panels,0,3.461,-5.47,
        {parent:entry,cast:false}).name='Travessa sobre as portas de entrada';
      const metalRoof=K.mat(0x817081,{roughness:.55,metalness:.31,emissive:0x796075,emissiveIntensity:.38});
      K.add(deckPart(6.37,.085,1.84,.051),metalRoof,0,3.657,-5.514,
        {parent:entry,rx:.085,cast:false}).name='Cobertura do pórtico de chegada';
      const globes=[[-2.34,2.42,-6.004],[2.34,2.42,-6.004]];
      K.inst(new T.SphereGeometry(.122,11,8),K.mat(0xd9b2a8,{roughness:.35,
        emissive:0xe2a68a,emissiveIntensity:1.03}),globes,{parent:entry,cast:false})
        .name='Dois globos junto à entrada do hotel';

      const sy=16.4,sz=53,suite=K.group(0,sy-hy,sz-hz,0,hotel);
      suite.name='Encontro da fachada com a sacada da suíte';
      K.add(deckPart(5.43,.244,1.43,.073),hotelStone,0,-1.918,-.08,{parent:suite,cast:false})
        .name='Laje exterior que sustenta a sacada';
      for(const side of [-1,1]){
        K.add(deckPart(.271,.658,.944,.067).rotateX(-.19),panels,side*2.08,-2.327,.120,
          {parent:suite,cast:false}).name='Mísula sob a sacada da suíte';
      }
      const canvas=K.canvasTex(256,96,(c,w,h)=>{
        for(let i=0;i<10;i++){
          c.fillStyle=i%2?'#d9c4b6':'#68858b';
          c.fillRect(i*w/10,0,w/10,h);
          c.fillStyle='rgba(44,47,63,.21)';c.fillRect(i*w/10,0,1.1,h);
        }
        c.fillStyle='rgba(122,86,103,.28)';c.fillRect(0,h-5,w,2.5);
      });
      const awningShape=new T.PlaneGeometry(5.42,1.376,27,8),cloth=awningShape.attributes.position;
      const uv=awningShape.attributes.uv;
      for(let i=0;i<cloth.count;i++){
        const x=cloth.getX(i),t=uv.getY(i);
        cloth.setXYZ(i,x,1.356+.735*t+.035*Math.cos(x*16.3)*(1-t),-.514+1.572*t);
      }
      awningShape.computeVertexNormals();
      K.add(awningShape,K.texMat(canvas,{side:T.DoubleSide,roughness:.93,relief:.26,
        emissive:0x8e7181,emissiveIntensity:.35}),0,0,0,{parent:suite,cast:false})
        .name='Toldo listrado acima da abertura da luneta';
      for(const side of [-1,1]){
        K.add(deckRod([side*2.684,1.359,-.512],[side*2.684,2.086,1.040],.026),chrome,
          0,0,0,{parent:suite,cast:false}).name='Braço metálico lateral do toldo';
      }
      K.add(deckRod([-2.703,1.349,-.520],[2.703,1.349,-.520],.025),chrome,
        0,0,0,{parent:suite,cast:false}).name='Travessa frontal de acabamento do toldo';
      // Quebra-mar inclinando para fora do canal e farol com lanterna fechada.
      const breakwater=K.group(42.4,0,41.1,.14);
      breakwater.name='Quebra-mar de blocos de proteção';
      const basalt=K.vcol({roughness:.97,emissive:0x665865,emissiveIntensity:.33});
      const quayY=WY+2.08,wallZ=2.17;
      K.add(deckPart(40.5,2.10,4.35,.145),quayStone,0,WY+1.00,0,{parent:breakwater,cast:false})
        .name='Núcleo de contenção do quebra-mar';
      K.add(deckPart(40.18,.164,3.58,.073),K.mat(0xbfa99d,{roughness:.88,emissive:0x8b6a73,
        emissiveIntensity:.36}),0,quayY,0,{parent:breakwater,cast:false}).name='Caminho contínuo sobre o quebra-mar';
      const rocks=[];
      for(let i=0;i<36;i++){
        const x=-19.47+i*1.11;
        for(const side of [-1,1]){
          const profile=new T.DodecahedronGeometry(.76+.12*Math.sin(i*2.06),0)
            .scale(1.18,.80,1.07).rotateY(i*.793+side*.44)
            .rotateX(Math.sin(i*2.42)*.23).translate(x,WY+.36+Math.cos(i*2.2)*.16,
              side*(wallZ+.242+.109*Math.sin(i*3)));
          rocks.push([profile,[0x8e7c82,0x827381,0xa18c88,0x6e6373][(i+(side>0?1:0))%4]]);
        }
      }
      K.merge(rocks,basalt,{parent:breakwater,cast:false}).name='Enrocamento irregular nos dois lados';
      const coping=[];
      for(let i=0;i<33;i++){
        for(const side of [-1,1])coping.push([-19.44+i*1.19,quayY+.106,side*1.745]);
      }
      K.inst(deckPart(1.16,.127,.288,.031),quayStone,coping,{parent:breakwater,cast:false})
        .name='Capeamento de proteção do passadiço';
      const tower=K.group(17.22,quayY+.078,0,0,breakwater);tower.name='Farol de alvenaria do porto';
      const lighthouseStone=K.mat(0xe1c7ba,{roughness:.84,emissive:0x96767e,emissiveIntensity:.35}),
        red=K.mat(0x9d5968,{roughness:.55,metalness:.17,emissive:0x6e4458,emissiveIntensity:.44}),
        frame=K.mat(0x5e5366,{roughness:.46,metalness:.44,emissive:0x564051,emissiveIntensity:.37});
      const lightBody=K.canvasTex(96,192,(c,w,h)=>{
        c.fillStyle='#e9d3c6';c.fillRect(0,0,w,h);
        for(let i=0;i<11;i++){
          c.fillStyle='rgba(96,70,80,.10)';c.fillRect(0,8+i*17,w,1);
        }
      });
      const plaster=K.texMat(lightBody,{roughness:.76,relief:.23,emissive:0x805d66,emissiveIntensity:.38});
      K.lathe([[0,0],[1.17,0],[1.22,.107],[1.199,.193],[1.068,.268],
        [1.06,.52],[1.012,.657],[.934,1.04],[.813,4.49],[.736,6.51],
        [.765,6.72],[.985,6.89],[1.097,7.034],[1.07,7.13],[0,7.13]],
        plaster,0,0,0,{parent:tower,cast:false},24).name='Torre cônica rebocada com faixas vermelhas';
      for(const [r,y,pipe] of [[1.13,.234,.059],[1.03,.655,.051],[.76,6.61,.054],[1.087,7.08,.062]]){
        K.torus(r,pipe,lighthouseStone,0,y,0,{parent:tower,rx:Math.PI/2,cast:false},6,22);
      }
      const paintedBands=[];
      for(const profile of [[[.905,1.99],[.887,2.49]],[[.806,4.82],[.789,5.29]]]){
        paintedBands.push([new T.LatheGeometry(profile.map(([r,y])=>new T.Vector2(r,y)),24),0xad6271]);
      }
      K.merge(paintedBands,K.vcol({roughness:.77,emissive:0x80516b,emissiveIntensity:.42}),
        {parent:tower,cast:false}).name='Duas faixas náuticas de tinta no fuste';
      const stairs=K.group(-1.380,0,0,Math.PI/2,tower);
      stairs.name='Três degraus alinhados à porta';
      for(let j=0;j<3;j++)K.add(deckPart(.90,.133*(j+1),.33,.025),lighthouseStone,0,.063*(j+1),
        -.440+j*.275,{parent:stairs,cast:false});
      const door=K.group(-.978,.335,0,-Math.PI/2,tower);
      const arch=new T.Shape();
      arch.moveTo(-.38,0);arch.lineTo(-.38,.96);arch.quadraticCurveTo(0,1.46,.38,.96);
      arch.lineTo(.38,0);arch.closePath();
      K.add(new T.ShapeGeometry(arch),frame,0,0,.047,{parent:door,cast:false}).name='Porta de serviço em arco';
      K.box(.025,.97,.024,red,0,.49,.061,{parent:door,cast:false});
      K.sphere(.022,lighthouseStone,.142,.51,.072,{parent:door,cast:false},8,5);
      for(const y of [2.65,4.73]){
        K.add(deckPart(.25,.48,.044,.025),frame,0,y,.887-(y-2.7)*.035,{parent:tower,cast:false})
          .name='Vigia vertical no corpo do farol';
      }
      const gallery=[];
      for(let i=0;i<12;i++){
        const a=i*Math.PI/6;gallery.push([1.045*Math.cos(a),7.37,1.045*Math.sin(a),a]);
      }
      K.inst(new T.CylinderGeometry(.016,.023,.58,7),frame,gallery,{parent:tower,cast:false})
        .name='Doze balaústres da galeria';
      K.torus(1.049,.023,frame,0,7.65,0,{parent:tower,rx:Math.PI/2,cast:false},6,29)
        .name='Corrimão circular da galeria';
      const lantern=K.group(0,7.10,0,0,tower);lantern.name='Lanterna octogonal do farol';
      const panes=K.mat(0xc6a8b3,{roughness:.24,transparent:true,opacity:.36,
        depthWrite:false,side:T.DoubleSide,emissive:0xa47483,emissiveIntensity:.62});
      K.add(new T.CylinderGeometry(.705,.705,1.246,8,1,true),panes,0,.81,0,{parent:lantern,cast:false})
        .name='Oito vidraças transparentes da lanterna';
      const posts=[];
      for(let j=0;j<8;j++){
        const a=j*Math.PI/4;posts.push([.705*Math.sin(a),.81,.705*Math.cos(a)]);
      }
      K.inst(new T.CylinderGeometry(.040,.043,1.284,8),frame,posts,{parent:lantern,cast:false})
        .name='Oito montantes metálicos da lanterna';
      K.lathe([[0,0],[.699,0],[.756,.022],[.756,.065],[.703,.091],[0,.091]],
        frame,0,.170,0,{parent:lantern,cast:false},20);
      K.lathe([[0,0],[.792,0],[.857,.066],[.843,.106],[.706,.166],[.48,.345],
        [.269,.532],[.042,.663],[0,.704]],red,0,1.422,0,{parent:lantern,cast:false},20)
        .name='Cobertura cônica com beiral';
      K.sphere(.09,lighthouseStone,0,2.136,0,{parent:lantern,cast:false},10,6);
      const lens=K.group(0,.30,0,0,lantern);lens.name='Lente rotativa com anéis concêntricos';
      const lensGlass=K.mat(0xefd4ab,{roughness:.22,emissive:0xf6ad77,emissiveIntensity:1.48});
      K.lathe([[0,0],[.209,0],[.241,.10],[.298,.21],[.303,.50],[.252,.63],[.188,.72],[0,.726]],
        lensGlass,0,0,0,{parent:lens,cast:false},18);
      for(const y of [.20,.29,.39,.49])K.torus(.300,.016,lighthouseStone,0,y,0,
        {parent:lens,rx:Math.PI/2,cast:false},5,20);
      K.add(new T.CircleGeometry(.224,18),K.glow(0xffc991,1.25),0,.354,.309,{parent:lens,cast:false})
        .name='Face clara da óptica rotativa';
      const lighthouseGlow=K.halo(0,.69,0,1.13,0xffc692,.65,lantern);
      lighthouseGlow.name='Brilho periódico do farol';
      K.tick((dt,t)=>{
        lens.rotation.y=(t*.63)%(Math.PI*2);
        const beam=.63+.49*Math.pow(.5+.5*Math.cos(t*.63),8);
        lighthouseGlow.material.opacity=beam;
        lensGlass.emissiveIntensity=.87+beam*.66;
      });
    }

    // Gaivotas com asas afiladas, penas escuras nas pontas e batimento separado.
    {
      const gulls=[];
      const gullWhite=K.mat(0xf1ecd9,{side:T.DoubleSide,roughness:0.86});
      const tailShade=K.mat(0x774d69,{side:T.DoubleSide,roughness:0.86});
      const tip=K.mat(0x394156,{side:T.DoubleSide,roughness:0.85});
      const flesh=K.mat(0xe3a050,{roughness:0.79});
      const wingOutline=new T.Shape();
      wingOutline.moveTo(0.012,0.087);
      wingOutline.quadraticCurveTo(0.29,0.13,0.57,0.057);
      wingOutline.quadraticCurveTo(0.73,-0.02,0.781,-0.111);
      wingOutline.lineTo(0.683,-0.056);wingOutline.lineTo(0.609,-0.103);
      wingOutline.lineTo(0.495,-0.071);wingOutline.quadraticCurveTo(0.21,-0.143,0.014,-0.087);
      wingOutline.closePath();
      const tipOutline=new T.Shape();
      tipOutline.moveTo(0.54,0.061);tipOutline.quadraticCurveTo(0.72,0.006,0.78,-0.108);
      tipOutline.lineTo(0.685,-0.053);tipOutline.lineTo(0.609,-0.10);tipOutline.lineTo(0.557,-0.055);tipOutline.closePath();
      const feathers=new T.ShapeGeometry(wingOutline,5).rotateX(-Math.PI/2);
      const featherEnds=new T.ShapeGeometry(tipOutline,5).rotateX(-Math.PI/2).translate(0,0.004,0);
      const gullBody=new T.SphereGeometry(1,9,6).scale(0.078,0.076,0.228);
      const gullHead=new T.SphereGeometry(1,8,6).scale(0.061,0.062,0.076);
      for(let k=0;k<7;k++){
        const g=K.group();
        g.name='Gaivota do porto';
        K.add(gullBody,gullWhite,0,0,0,{parent:g,cast:false});
        K.add(gullHead,gullWhite,0,0.044,0.197,{parent:g,cast:false});
        K.cone(0.018,0.078,flesh,0,0.039,0.297,{parent:g,cast:false,rx:Math.PI/2},6);
        K.box(0.125,0.026,0.144,tailShade,0,-0.012,-0.212,{parent:g,cast:false});
        const wings=[];
        for(const sign of [-1,1]){
          const pivot=K.group(sign*0.043,0.012,-0.017,0,g);
          K.add(feathers,gullWhite,0,0,0,{parent:pivot,cast:false,s:[sign,1,1]});
          K.add(featherEnds,tip,0,0,0,{parent:pivot,cast:false,s:[sign,1,1]});
          wings.push(pivot);
        }
        gulls.push({g,wings,r:14+R()*18,h:13+R()*6,s:0.15+R()*0.15,ph:R()*6,cx:-10+R()*20,cz:-20+R()*20});
      }
      K.tick((dt,t)=>{
        for(const q of gulls){
          const a=t*q.s+q.ph, flap=Math.sin(t*6+q.ph)*0.52;
          q.g.position.set(q.cx+Math.cos(a)*q.r,q.h+Math.sin(t*0.7+q.ph)*0.6,q.cz+Math.sin(a)*q.r*0.6);
          q.g.rotation.set(0,Math.atan2(-Math.sin(a),0.6*Math.cos(a)),0.18*Math.sin(t*0.43+q.ph),'YXZ');
          q.wings[0].rotation.z=-flap;q.wings[1].rotation.z=flap;
        }
      });
    }

    // Os panos são presos pelo bordo de cima e ondulam abaixo da adriça.
    {
      const top=Y1+3.5,rig=K.group();rig.name='Adriças e bandeiras de sinal do Iate';
      const terminal=[
        ...[-1,1].flatMap(side=>{
          const guide=[side*8.39,top+1.86,-20.84];
          K.lathe([[0,0],[.076,0],[.084,.020],[.052,.052],[.033,.128],[.032,1.79],
            [.041,1.830],[0,1.856]],chrome,guide[0],top+.01,guide[2],
            {parent:rig,cast:false},11).name='Poste de desvio da adriça';
          return [
            {a:[side*4.15,top+3.474,-19.935],b:guide,count:7,sag:.22},
            {a:guide,b:[side*9.60,top+.165,-24.50],count:6,sag:.27},
          ];
        }),
        {a:[4.53,top+3.293,-19.180],b:[12.40,Y1+1.00,-14.20],count:8,sag:.37},
      ];
      const patterns=[
        ['#e4d4dc','#75638b','center'],['#b84964','#ecb9bc','cross'],
        ['#dbb66f','#70658a','saltire'],['#776f9c','#e6d3d6','center'],
        ['#dcb86f','#b95269','split'],['#ead2ce','#b9566d','cross'],
        ['#796a96','#d5b379','bands'],['#bd5a68','#e3bc80','split'],
        ['#e0d2d6','#55435f','center'],['#d3b073','#59495e','bands'],
        ['#73649c','#b96077','cross'],['#be536a','#eac9c5','bands'],
      ];
      const tile=48;
      const atlas=K.canvasTex(patterns.length*tile,36,(c,w,h)=>{
        for(const [i,[base,mark,style]] of patterns.entries()){
          const x=i*tile;
          c.fillStyle=base;c.fillRect(x,0,tile,h);
          c.save();c.beginPath();c.rect(x,0,tile,h);c.clip();c.fillStyle=mark;
          if(style==='center')c.fillRect(x+15,10,18,16);
          if(style==='cross'){c.fillRect(x+20,0,8,h);c.fillRect(x,14,tile,8);}
          if(style==='bands')c.fillRect(x+tile*.5,0,tile*.5,h);
          if(style==='split'){
            c.beginPath();c.moveTo(x,0);c.lineTo(x+tile,0);c.lineTo(x,h);c.closePath();c.fill();
          }
          if(style==='saltire'){
            c.strokeStyle=mark;c.lineWidth=6;c.beginPath();
            c.moveTo(x,0);c.lineTo(x+tile,h);c.moveTo(x+tile,0);c.lineTo(x,h);c.stroke();
          }
          c.fillStyle='rgba(88,70,98,.32)';c.fillRect(x+1,1,tile-2,1.4);c.fillRect(x+1,h-2,tile-2,1.4);
          c.fillRect(x+1,1,1.4,h-2);c.fillRect(x+tile-2,1,1.4,h-2);c.restore();
        }
      });
      const nylon=K.mat(0x80717d,{roughness:.83,emissive:0x6b5969,emissiveIntensity:.35});
      const clips=[],position=[],uv=[],index=[],rest=[];
      const cRows=5,cColumns=7,segmentWidth=.435;
      let flagIndex=0;
      const eyelets=new Set();
      for(const {a,b,count,sag} of terminal){
        const A=new T.Vector3(...a),B=new T.Vector3(...b),delta=B.clone().sub(A);
        const meter=Math.hypot(delta.x,delta.z),nx=-delta.z/meter,nz=delta.x/meter;
        const at=u=>{
          const p=A.clone().addScaledVector(delta,u);
          p.y-=sag*Math.sin(Math.PI*u);return p;
        };
        const samples=Array.from({length:15},(_,i)=>at(i/14).toArray());
        const line=ropeLine(samples,.0085,nylon);line.name='Cabo tesado da adriça';
        rig.add(line);
        for(const [x,y,z] of [a,b]){
          const location=[x,y,z].join(',');
          if(eyelets.has(location))continue;
          eyelets.add(location);
          K.torus(.042,.008,chrome,x,y,z,{parent:rig,cast:false},5,13)
            .name='Olhal metálico de extremidade da adriça';
        }
        for(let i=0;i<count;i++){
          const center=(i+.83)/(count+.54),style=flagIndex%patterns.length,
            height=i%3===0?.354:.319,topAnchor=position.length/3;
          const rowWidth=cColumns+1;
          for(let row=0;row<=cRows;row++)for(let col=0;col<=cColumns;col++){
            const u=col/cColumns,d=row/cRows;
            const p=at(center+(u-.5)*segmentWidth/meter);
            const taper=i%4===0?1-.61*u:1,drop=d*height*taper;
            const lift=p.y-.016-drop;
            position.push(p.x,lift,p.z);
            uv.push((style+.030+.940*u)/patterns.length,1-d);
            rest.push(p.x,lift,p.z,d,nx,nz,flagIndex,u);
            if(row&&col){
              const b=topAnchor+row*rowWidth+col,a=b-1,c=b-rowWidth,d0=c-1;
              index.push(d0,a,c,c,a,b);
            }
          }
          for(const x of [-.170,.170]){
            const hook=at(center+x/meter);
            clips.push([hook.x,hook.y-.008,hook.z]);
          }
          flagIndex++;
        }
      }
      K.inst(new T.TorusGeometry(.016,.003,5,10),chrome,clips,{parent:rig,cast:false})
        .name='Sessenta e oito grampos de fixação dos panos';
      const cloth=new T.BufferGeometry();
      cloth.setAttribute('position',new T.Float32BufferAttribute(position,3));
      cloth.setAttribute('uv',new T.Float32BufferAttribute(uv,2));
      cloth.setIndex(index);cloth.computeVertexNormals();
      const signal=K.add(cloth,K.texMat(atlas,{side:T.DoubleSide,roughness:.88,relief:.22,
        emissive:0x766176,emissiveIntensity:.38}),0,0,0,{parent:rig,cast:false});
      signal.name='Trinta e quatro panos de sinal ondulantes';
      signal.userData.noCol=true;
      const pt=cloth.attributes.position;
      const wind=t=>{
        for(let i=0;i<pt.count;i++){
          const k=i*8,d=rest[k+3],phase=t*5.1+rest[k+6]*.93+rest[k+7]*4;
          const drift=(.031+Math.sin(phase)*.082)*d**1.24;
          pt.setXYZ(i,rest[k]+rest[k+4]*drift,rest[k+1]+.012*d*Math.cos(phase),rest[k+2]+rest[k+5]*drift);
        }
        pt.needsUpdate=true;cloth.computeVertexNormals();
      };
      wind(0);K.tick((dt,t)=>wind(t));
    }
    // Golfinhos com pedúnculo flexível, nadadeiras articuladas e espuma nas travessias da linha d'água.
    {
      const rings=[
        [-1.38,.026,.038,.050],[-1.29,.045,.064,.048],[-1.17,.066,.094,.039],
        [-1.02,.093,.131,.025],[-.86,.124,.166,.010],[-.69,.169,.209,-.003],
        [-.51,.219,.247,-.014],[-.29,.278,.288,-.018],[-.07,.319,.303,-.014],
        [.16,.330,.299,-.005],[.36,.310,.272,.011],[.52,.266,.239,.033],
        [.65,.223,.201,.048],[.75,.186,.161,.047],[.838,.154,.113,.027],
        [.889,.131,.079,-.011],[.950,.105,.055,-.045],[1.032,.095,.049,-.055],
        [1.151,.083,.044,-.058],[1.279,.061,.038,-.060],[1.355,.033,.027,-.062],[1.385,.002,.002,-.062],
      ];
      const around=20,positions=[],indices=[],colors=[];
      const dorsum=new T.Color(0x526778),flank=new T.Color(0x929caa),belly=new T.Color(0xdbbec0);
      const tint=new T.Color();
      for(const [row,[z,sx,sy,cy]] of rings.entries()){
        for(let i=0;i<around;i++){
          const a=i/around*2*Math.PI,c=Math.cos(a);
          positions.push(sx*Math.sin(a),cy+sy*c,z);
          tint.copy(dorsum).lerp(flank,T.MathUtils.smoothstep(-c,-.35,.82))
            .lerp(belly,T.MathUtils.smoothstep(-c,.63,.98));
          colors.push(tint.r,tint.g,tint.b);
          if(row){
            const prev=(row-1)*around,cur=row*around,j=(i+1)%around;
            indices.push(prev+i,cur+i,prev+j,prev+j,cur+i,cur+j);
          }
        }
      }
      indices.push(...Array.from({length:around-2},(_,i)=>[0,i+1,i+2]).flat());
      const cap=(rings.length-1)*around;
      indices.push(...Array.from({length:around-2},(_,i)=>[cap,cap+i+2,cap+i+1]).flat());
      const body=new T.BufferGeometry();
      body.setAttribute('position',new T.Float32BufferAttribute(positions,3));
      body.setAttribute('color',new T.Float32BufferAttribute(colors,3));
      body.setIndex(indices);body.computeVertexNormals();
      body.boundingSphere=new T.Sphere(new T.Vector3(0,0,0),1.66);
      const skinFinish=K.vcol({roughness:.35,metalness:.04,emissive:0x3e4558,emissiveIntensity:.38});
      const finFinish=K.mat(0x647482,{side:T.DoubleSide,roughness:.39,metalness:.05,emissive:0x424956,emissiveIntensity:.41});
      const muzzleFinish=K.mat(0x8f8c9a,{roughness:.52,emissive:0x4a495f,emissiveIntensity:.35});
      const dark=K.mat(0x272733,{roughness:.46,emissive:0x51455b,emissiveIntensity:.26});
      const eyeSurface=K.mat(0x332a36,{roughness:.16,emissive:0x584353,emissiveIntensity:.36});
      const finGeom=(path,half)=>new T.ExtrudeGeometry(path,{depth:half*.9,bevelEnabled:true,
        bevelSize:half*.55,bevelThickness:half*.55,bevelSegments:1,curveSegments:8}).translate(0,0,-half*.45);
      const dorsalOutline=new T.Shape();
      dorsalOutline.moveTo(-.403,0);dorsalOutline.quadraticCurveTo(-.171,.108,-.052,.248);
      dorsalOutline.quadraticCurveTo(.048,.385,.229,.418);dorsalOutline.quadraticCurveTo(.269,.373,.201,.289);
      dorsalOutline.quadraticCurveTo(.124,.183,.183,.102);dorsalOutline.quadraticCurveTo(.234,.040,.343,-.009);
      dorsalOutline.closePath();
      const finBack=finGeom(dorsalOutline,.034).rotateY(Math.PI/2).rotateX(-.052);
      const flipperOutline=new T.Shape();
      flipperOutline.moveTo(-.060,.059);flipperOutline.quadraticCurveTo(.228,.102,.470,-.033);
      flipperOutline.quadraticCurveTo(.624,-.133,.655,-.249);flipperOutline.quadraticCurveTo(.588,-.279,.413,-.206);
      flipperOutline.quadraticCurveTo(.211,-.094,-.049,-.089);flipperOutline.closePath();
      const finSide=finGeom(flipperOutline,.024).rotateX(Math.PI/2);
      const flukesOutline=new T.Shape();
      flukesOutline.moveTo(0,.107);flukesOutline.quadraticCurveTo(.260,.232,.512,.068);
      flukesOutline.quadraticCurveTo(.669,-.026,.695,-.162);flukesOutline.quadraticCurveTo(.510,-.150,.329,-.131);
      flukesOutline.quadraticCurveTo(.112,-.125,0,-.080);flukesOutline.quadraticCurveTo(-.112,-.125,-.329,-.131);
      flukesOutline.quadraticCurveTo(-.510,-.150,-.695,-.162);flukesOutline.quadraticCurveTo(-.669,-.026,-.512,.068);
      flukesOutline.quadraticCurveTo(-.260,.232,0,.107);flukesOutline.closePath();
      const finTail=finGeom(flukesOutline,.028).rotateX(-Math.PI/2);
      const eyeGeo=new T.SphereGeometry(.033,9,7).scale(.39,.78,1);
      const lidGeo=new T.SphereGeometry(.046,10,7).scale(.50,.77,1);
      const lookGeo=new T.SphereGeometry(.0086,7,5);
      const mouth=[];
      for(const side of [-1,1]){
        const path=new T.CatmullRomCurve3([[side*.178,-.013,.769],[side*.129,-.049,.895],
          [side*.091,-.072,1.032],[side*.071,-.080,1.186],[side*.045,-.082,1.315]]
          .map(v=>new T.Vector3(...v)));
        mouth.push([new T.TubeGeometry(path,13,.006,5,false),0x555063]);
      }
      const lip=K.juntar(mouth);
      const ripplePos=[],rippleIndex=[],rippleTints=[];
      for(const [count,radius,width,strength] of [[42,1,.109,1],[42,1.30,.061,.53]]){
        const start=ripplePos.length/3;
        const foam=new T.Color(0xd6e9ed).multiplyScalar(strength);
        for(let i=0;i<count;i++){
          const a=i/count*Math.PI*2,r=radius+.025*Math.sin(9*a)+.043*Math.sin(13*a+.81);
          const next=start+2*((i+1)%count),now=start+2*i;
          for(const dir of [-1,1]){
            const rr=r+dir*width*(.46+.15*Math.sin(a*7)+.12*Math.cos(a*11));
            ripplePos.push(rr*Math.cos(a),0,rr*Math.sin(a));
            rippleTints.push(foam.r,foam.g,foam.b);
          }
          rippleIndex.push(now,next+1,now+1,now,next,next+1);
        }
      }
      const rippleGeo=new T.BufferGeometry();
      rippleGeo.setAttribute('position',new T.Float32BufferAttribute(ripplePos,3));
      rippleGeo.setAttribute('color',new T.Float32BufferAttribute(rippleTints,3));
      rippleGeo.setIndex(rippleIndex);rippleGeo.computeVertexNormals();
      const dropGeo=new T.SphereGeometry(1,7,5).scale(.51,1,.53);
      const dropCount=20,placeholder=Array.from({length:dropCount},()=>[0,0,0]);
      const splash=(parent,i)=>{
        const group=K.group(0,0,0,0,parent);
        group.name=i?'Espuma de reentrada':'Espuma da emersão';
        group.visible=false;group.userData.noCol=true;
        const ringMaterial=new T.MeshBasicMaterial({vertexColors:true,transparent:true,
          side:T.DoubleSide,opacity:.65,depthWrite:false,blending:T.AdditiveBlending});
        const dropMaterial=new T.MeshBasicMaterial({color:0xc2d7e1,transparent:true,opacity:.76,depthWrite:false});
        const ring=K.add(rippleGeo,ringMaterial,0,.018,0,{parent:group,cast:false});
        ring.name='Dois anéis irregulares de espuma';
        const drops=K.inst(dropGeo,dropMaterial,placeholder,{parent:group,cast:false});
        drops.name='Vinte gotas com trajetória de queda';
        drops.frustumCulled=false;drops.instanceMatrix.setUsage(T.DynamicDrawUsage);
        return {group,ring,drops};
      };
      const pod=K.group();pod.name='Grupo de golfinhos do porto';pod.userData.noCol=true;
      const animals=Array.from({length:3},(_,i)=>{
        const animal=K.group(0,-9,0,0,pod);animal.name='golfinho'+i;
        const volume=K.add(body.clone(),skinFinish,0,0,0,{parent:animal,cast:false});
        volume.name='Pele contínua com gradiente ventral';
        volume.geometry.attributes.position.setUsage(T.DynamicDrawUsage);
        K.add(finBack,finFinish,0,.242,-.124,{parent:animal,cast:false}).name='Nadadeira dorsal falcada';
        K.add(lip,K.vcol({roughness:.64,emissive:0x403846,emissiveIntensity:.30}),0,0,0,
          {parent:animal,cast:false}).name='Comissuras do rostro';
        K.add(new T.SphereGeometry(1,13,8).scale(.077,.035,.146),muzzleFinish,0,-.081,1.130,
          {parent:animal,cast:false}).name='Mandíbula inferior clara';
        K.add(new T.SphereGeometry(1,9,6).scale(.039,.010,.018),dark,0,.245,.658,
          {parent:animal,rx:.34,cast:false}).name='Espiráculo sobre a testa';
        const flippers=[];
        for(const side of [-1,1]){
          K.add(lidGeo,muzzleFinish,side*.176,.061,.764,{parent:animal,ry:side*.54,cast:false}).name='Órbita do olho';
          K.add(eyeGeo,eyeSurface,side*.190,.061,.773,{parent:animal,ry:side*.54,cast:false}).name='Olho escuro do golfinho';
          K.add(lookGeo,K.mat(0xe0c8bd),side*.204,.071,.783,{parent:animal,cast:false}).name='Reflexo no olho';
          const arm=K.group(side*.232,-.130,.345,0,animal);arm.name='Pivô da nadadeira peitoral';
          K.add(finSide,finFinish,0,0,0,{parent:arm,s:[side,1,1],cast:false})
            .name='Nadadeira peitoral biconvexa';
          flippers.push(arm);
        }
        const tail=K.group(0,.045,-1.31,0,animal);tail.name='Pivô da cauda';
        K.add(finTail,finFinish,0,0,0,{parent:tail,cast:false}).name='Dois lobos caudais unidos no pedúnculo';
        return {animal,volume,tail,flippers,wakes:[splash(pod,0),splash(pod,1)]};
      });
      const duration=2.1,distance=5.4,gap=.70,arch=2.56,depth=1.29,wakeLength=.82;
      const lift=f=>-depth+Math.sin(f*Math.PI)*arch;
      const pitch=f=>Math.atan2(Math.cos(f*Math.PI)*Math.PI*arch,distance);
      const waterline=f=>lift(f)-.062*Math.cos(pitch(f))+1.385*Math.sin(pitch(f));
      const crossing=(lo,hi,rising)=>{
        for(let i=0;i<14;i++){
          const mid=(lo+hi)*.5;
          if((waterline(mid)<0)===rising)lo=mid;else hi=mid;
        }
        return (lo+hi)*.5;
      };
      const events=[crossing(0,.5,true),crossing(.5,1,false)].map(f=>({
        after:f*duration,at:f*distance+1.385*Math.cos(pitch(f))+.062*Math.sin(pitch(f)),
      }));
      const drop=new T.Object3D();
      const foamSpot=(wake,age,x,z,dir,k)=>{
        wake.group.visible=age>=0&&age<wakeLength;
        if(!wake.group.visible)return;
        const u=age/wakeLength,fade=(1-u)**2;
        wake.group.position.set(x,WY+.007,z);
        wake.ring.scale.set(.22+1.15*u,1,.18+.96*u);
        wake.ring.material.opacity=.76*fade;
        wake.drops.material.opacity=.72*fade;
        for(let i=0;i<dropCount;i++){
          const a=i*2.39996+k*.77,v=.74+(i%6)*.14;
          const h=age*(v*2.15-age*3.4),r=age*(.55+(i%5)*.22);
          const s=h>0?(.018+.007*(i%3))*(1-u*.48):0;
          drop.position.set(Math.cos(a)*r+dir*age*.34,Math.max(0,h),Math.sin(a)*r*.80);
          drop.rotation.set(.7*Math.sin(a),a,.72*Math.cos(a));
          drop.scale.set(s,s*(1.10+v*.56),s);
          drop.updateMatrix();wake.drops.setMatrixAt(i,drop.matrix);
        }
        wake.drops.instanceMatrix.needsUpdate=true;
      };
      K.tick((dt,t)=>{
        const cycle=Math.floor(t/26),now=t-cycle*26;
        const rng=K.rng(808+cycle);
        const x0=-22+rng()*44,z0=21.95+rng()*.37,dir=rng()<.5?1:-1,count=2+(rng()<.4?1:0);
        for(const [i,{animal,volume,tail,flippers,wakes}] of animals.entries()){
          const elapsed=now-i*.45-(i===2?.20:0),jump=Math.floor(elapsed/(duration+gap));
          const time=elapsed-jump*(duration+gap),f=time/duration;
          const participating=i<count&&jump>=0&&jump<2;
          animal.visible=participating&&f<=1;
          const x=x0+dir*jump*(distance+1.2),z=z0+i*1.15-jump*.3;
          if(animal.visible){
            animal.position.set(x+dir*f*distance,WY+lift(f),z);
            animal.rotation.set(0,dir*Math.PI/2,0);
            animal.rotateX(-pitch(f));
            const thrust=.18*Math.sin(time*10.6+i*.71)*(1-.34*Math.sin(f*Math.PI));
            const p=volume.geometry.attributes.position;
            for(let j=0;j<p.count;j++){
              const k=j*3,w=Math.max(0,(-positions[k+2]-.42)/.96);
              p.setY(j,positions[k+1]+thrust*w*w);
            }
            p.needsUpdate=true;volume.geometry.computeVertexNormals();
            const w=(1.31-.42)/.96;
            tail.position.y=.045+thrust*w*w;
            tail.rotation.x=Math.atan(2*thrust*w/.96);
            for(let k=0;k<flippers.length;k++){
              flippers[k].rotation.z=(k===0?1:-1)*(.26+.16*Math.sin(time*6.3+i*.36));
            }
          }
          for(const [k,event] of events.entries()){
            foamSpot(wakes[k],participating?time-event.after:-1,x+dir*event.at,z,dir,k);
          }
        }
      });
    }
    // ------------------------------------------------------------ luz de preenchimento (pôr do sol)
    K.pool(-6, 2, 6, 0xffa860, 0.12); K.pool(6, -4, 5, 0xffa860, 0.1);
    // ------------------------------------------------------------ ambiente vivo: sol poente cintilando no porto em volta do iate
    K.glints({ x0: -40, x1: 40, z0: 22, z1: 46, y0: WY + 0.05, n: 140, cor: [0xffc080, 0xffe0b0, 0xff9a60], tam: 0.22, pisca: 1.6 });
    K.glints({ x0: -30, x1: -14, z0: -12, z1: 22, y0: WY + 0.05, n: 50, cor: [0xffc080, 0xffe0b0], tam: 0.2, pisca: 1.6 });
    K.glints({ x0: 14, x1: 30, z0: -12, z1: 22, y0: WY + 0.05, n: 50, cor: [0xffc080, 0xffe0b0], tam: 0.2, pisca: 1.6 });
    // menos reflexo da sala neutra: o lado da sombra fica lilás (céu) e o do sol, dourado
    K.reflexo(0.2);
    // Cáusticas em uma faixa contínua sobre as seções reais do casco.
    {
      const caustic=K.canvasTex(512,192,(ctx,w,h)=>{
        const rand=K.rng(721);
        const layers=[
          ['243,177,127',34,2.17,.42],
          ['167,192,219',29,1.27,.60],
          ['255,209,165',24,.93,.66],
        ];
        for(const [rgb,count,width,alpha] of layers){
          for(let i=0;i<count;i++){
            const x=rand()*w,y=8+rand()*(h-16),length=28+rand()*124;
            const bend=(rand()-.5)*71,turn=(rand()-.38)*17,stroke=(.36+rand()*.75)*width;
            for(const shift of [-w,0,w]){
              const start=x+shift;
              const fill=ctx.createLinearGradient(start,0,start+length,0);
              fill.addColorStop(0,'rgba('+rgb+',0)');
              fill.addColorStop(.28,'rgba('+rgb+','+(alpha*.62)+')');
              fill.addColorStop(.56,'rgba('+rgb+','+alpha+')');
              fill.addColorStop(1,'rgba('+rgb+',0)');
              ctx.strokeStyle=fill;ctx.lineCap='round';ctx.lineWidth=stroke;
              ctx.beginPath();ctx.moveTo(start,y);
              ctx.bezierCurveTo(start+length*.34,y+bend,start+length*.59,y-bend*.7,start+length,y+turn);
              ctx.stroke();
            }
          }
        }
        ctx.globalCompositeOperation='destination-in';
        const fade=ctx.createLinearGradient(0,0,0,h);
        for(const [o,a] of [[0,0],[.21,.22],[.44,.66],[.70,.95],[.84,.67],[1,0]]){
          fade.addColorStop(o,'rgba(255,255,255,'+a+')');
        }
        ctx.fillStyle=fade;ctx.fillRect(0,0,w,h);
      },[1,1]);
      const material=new T.MeshBasicMaterial({map:caustic,color:0xd5c5cb,transparent:true,
        blending:T.AdditiveBlending,side:T.DoubleSide,depthWrite:false,toneMapped:false,opacity:.74});
      const first=2,last=6,count=outline.length;
      const source=skin.attributes.position,curvePos=[],curveUv=[],curveIndices=[];
      const arc=[0];
      for(let i=0;i<count;i++){
        const j=(i+1)%count;
        arc.push(arc[i]+Math.hypot(source.getX(first*count+j)-source.getX(first*count+i),
          source.getZ(first*count+j)-source.getZ(first*count+i)));
      }
      for(let k=first;k<=last;k++){
        for(let i=0;i<=count;i++){
          const j=i%count,start=k*count,prev=start+(j+count-1)%count,next=start+(j+1)%count;
          const dx=source.getX(next)-source.getX(prev),dz=source.getZ(next)-source.getZ(prev);
          const length=Math.hypot(dx,dz),v=start+j;
          curvePos.push(source.getX(v)-dz/length*.024,source.getY(v),source.getZ(v)+dx/length*.024);
          curveUv.push(arc[i]/arc[count]*12,(source.getY(v)-sections[first].y)/(sections[last].y-sections[first].y));
          if(k>first&&i){
            const a=(k-first-1)*(count+1)+i-1,b=a+count+1;
            curveIndices.push(a,a+1,b,a+1,b+1,b);
          }
        }
      }
      const curved=new T.BufferGeometry();
      curved.setAttribute('position',new T.Float32BufferAttribute(curvePos,3));
      curved.setAttribute('uv',new T.Float32BufferAttribute(curveUv,2));
      curved.setIndex(curveIndices);curved.computeVertexNormals();
      const light=K.add(curved,material,0,0,0,{parent:hull,cast:false,recv:false});
      light.name='Cáusticas curvas coladas ao costado e à popa';
      light.renderOrder=2;light.userData.noCol=true;light.raycast=()=>{};
      K.tick((dt,t)=>{
        caustic.offset.set(.024*t+.033*Math.sin(.55*t),.041*Math.sin(.81*t));
        material.opacity=.81+.14*Math.sin(t*1.14);
      });
    }
  },
  // ninho do sniper: sacada da suíte do Hôtel Belvédère. Balaustrada de mármore com veios, corrimão de latão polido,
  // marca de copo e o cartão do quarto; buganvília num vaso à direita e o balde de champanhe à esquerda
  ninho(K, g) {
    const T = K.T, N = K.ninhoPecas(g, { roughness: 0.4 }), marble = 0xe2ddd4;
    N.tampo(marble, { x0: -2.7, x1: 2.7, z0: -1.3, z1: -0.4, seed: 21, mat: { roughness: 0.25 }, draw: (c, w, h, R) => {
      c.fillStyle = '#e6e1d8'; c.fillRect(0, 0, w, h); K.manchas(c, w, h, R, 120, ['200,196,188', '245,243,238'], 6, 40, 0.3);
      c.lineCap = 'round'; for (let k = 0; k < 14; k++) { c.strokeStyle = `rgba(110,110,120,${0.15 + R() * 0.25})`; c.lineWidth = 0.6 + R() * 1.6; c.beginPath(); let x = R() * w, y = R() * h; c.moveTo(x, y); c.bezierCurveTo(x + R() * 200 - 60, y + R() * 60 - 30, x + R() * 260, y + R() * 80 - 40, x + 120 + R() * 260, y + R() * 60 - 30); c.stroke(); }
      c.strokeStyle = 'rgba(150,110,70,.35)'; c.lineWidth = 3; c.beginPath(); c.arc(w * 0.27, h * 0.55, 15, 0.3, 5.6); c.stroke();
      c.save(); c.translate(w * 0.13, h * 0.5); c.rotate(0.12); c.fillStyle = 'rgba(0,0,0,.18)'; c.fillRect(-58, -32, 120, 70); c.fillStyle = '#f6f0e2'; c.fillRect(-62, -36, 120, 70); c.fillStyle = '#1f3a5a'; c.fillRect(-62, -36, 120, 14);
      c.fillStyle = '#c8a050'; c.font = '700 10px Georgia, serif'; c.textAlign = 'center'; c.fillText('HÔTEL BELVÉDÈRE', -2, -25); c.fillStyle = '#1f3a5a'; c.font = '700 22px Georgia, serif'; c.fillText('512', -2, 14); c.restore();
      c.fillStyle = 'rgba(255,255,255,.5)'; c.fillRect(0, 0, w, 5); K.grain(c, w, h, 8);
    } });
    const frame=K.group(0,0,0,0,g);
    frame.name='Sacada do Hôtel Belvédère';
    const cream=K.mat(0xe4dcd1,{roughness:0.52});
    const warmEdge=K.mat(0xd4c4aa,{roughness:0.64});
    const brass=K.metal(0xc0a062,0.31);
    K.add(MIRA_BEVELED_PANEL(T,5.58,0.105,0.98,0.048),cream,0,-0.973,-1.088,{parent:frame,cast:false});
    K.lathe([[0,0],[0.045,0],[0.054,0.038],[0.052,5.57],[0.045,5.61],[0,5.62]],brass,-2.81,-0.899,-1.477,
      {parent:frame,rz:-Math.PI/2,cast:false},10);
    K.add(MIRA_BEVELED_PANEL(T,5.48,0.149,0.96,0.059),cream,0,-1.724,-1.002,
      {parent:frame,cast:false}).name='Base aparente da balaustrada da suíte';
    K.add(MIRA_BEVELED_PANEL(T,5.16,0.159,0.79,0.056),warmEdge,0,-1.855,-0.906,
      {parent:frame,cast:false}).name='Cornija escalonada sob a base da sacada';
    const balusters = new T.LatheGeometry([[0,0],[0.061,0],[0.051,0.09],[0.043,0.24],[0.071,0.33],
      [0.045,0.47],[0.056,0.56],[0,0.56]].map(([r,y])=>new T.Vector2(r,y)),8);
    for(let i=0;i<17;i++) K.add(balusters,cream,-2.4+i*0.30,-1.63,-1.425,{parent:frame,cast:false});
    const trim=MIRA_BEVELED_PANEL(T,0.87,0.097,0.836,0.039);
    for(const x of [-2.35,2.35]){
      K.add(MIRA_BEVELED_PANEL(T,0.74,1.31,0.766,0.039),cream,x,-0.133,-0.80,{parent:frame,cast:false});
      K.add(trim,warmEdge,x,-0.78,-0.809,{parent:frame,cast:false});
      K.add(trim,warmEdge,x,0.553,-0.809,{parent:frame,cast:false});
      for(const dx of [-0.248,-0.14,0,0.14,0.248]) K.cyl(0.018,0.019,1.15,warmEdge,x+dx,-0.126,-0.402,
        {parent:frame,cast:false},6);
    }

    const plant=K.group(2.35,0.587,-0.79,0,frame);
    plant.name='Buganvília da sacada';
    const clay=K.mat(0xae6045,{roughness:0.94});
    K.lathe([[0,0],[0.134,0],[0.148,0.025],[0.180,0.225],[0.195,0.253],[0.197,0.273],
      [0.178,0.276],[0.163,0.232],[0,0.221]],clay,0,0,0,{parent:plant,cast:false},14);
    K.cyl(0.166,0.17,0.018,K.mat(0x4b3429,{roughness:0.98}),0,0.239,0,{parent:plant,cast:false},12);
    const leaf=new T.SphereGeometry(1,7,5).scale(0.039,0.015,0.027);
    const bract=new T.SphereGeometry(1,6,4).scale(0.030,0.013,0.019);
    const rng=K.rng(23);
    for(let i=0;i<11;i++){
      const a=i*2.39996, r=0.09+rng()*0.13, x=Math.cos(a)*r,z=Math.sin(a)*r*0.78,h=0.26+rng()*0.26;
      const twig=new T.CatmullRomCurve3([new T.Vector3(x*0.25,0.231,z*0.25),
        new T.Vector3(x*0.62,0.255+h*0.48,z*0.69),new T.Vector3(x,0.242+h,z)]);
      K.add(new T.TubeGeometry(twig,5,0.005,5,false),K.mat(0x5e4831,{roughness:0.98}),0,0,0,{parent:plant,cast:false});
      for(const step of [0.42,0.72,0.94]){
        const where=twig.getPointAt(step);
        K.add(leaf,K.mat(step>0.66?0x4b784c:0x3d643b,{roughness:0.85}),where.x,where.y,where.z,
          {parent:plant,ry:a+step,cast:false});
      }
      if(i%4!==2) for(let n=0;n<3;n++){
        const t=n*2.094;
        K.add(bract,K.mat(n%2?0xc8417f:0xde649b,{roughness:0.79}),x+Math.cos(t)*0.024,0.25+h,z+Math.sin(t)*0.024,
          {parent:plant,ry:t,rz:0.27,cast:false});
      }
    }

    const ice=K.group(-2.35,0.604,-0.801,0,frame);
    ice.name='Champanhe da sacada';
    K.lathe([[0,0],[0.108,0],[0.114,0.018],[0.131,0.20],[0.142,0.224],[0.133,0.237],
      [0.118,0.22],[0.105,0.039],[0,0.034]],K.metal(0xc6c8c9,0.34),0,0,0,{parent:ice,cast:false},12);
    const bottle=K.group(0,0.051,0,0,ice);
    bottle.rotation.z=0.21;
    K.lathe([[0,0],[0.041,0],[0.047,0.018],[0.046,0.172],[0.032,0.212],[0.014,0.256],
      [0.014,0.338],[0,0.338]],K.mat(0x374d37,{roughness:0.28}),0,0,0,{parent:bottle,cast:false},12);
    K.cyl(0.016,0.016,0.079,brass,0,0.302,0,{parent:bottle,cast:false},9);
    K.cyl(0.047,0.047,0.059,K.mat(0xe5c99e,{roughness:0.84}),0,0.149,0,{parent:bottle,cast:false},12);
    for(const side of [-1,1]) K.torus(0.034,0.008,brass,side*0.131,0.152,0,{parent:ice,ry:Math.PI/2,cast:false},5,9);
    N.fim();
  },
});
