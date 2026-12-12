
// ---- 05-kyoto.js
// 05 · Festival de Lanternas: matsuri de verão numa rua de templo em Higashiyama, Kyoto, à noite.
// Rua de pedra entre barracas yatai, centenas de chōchin vermelhas e brancas, um torii vermelho e o portão do templo no alto da escadaria.
// O sniper está no último andar de um pagode de cinco andares do outro lado do rio Kamo. Metade da multidão usa yukata parecido:
// o sniper precisa ler faixas obi, máscaras, leques e as mudanças que as missões deixam nas barracas, no riacho e no templo.
Object.assign(MIRA_CENARIOS[4], {
  id: 'kyoto',
  nome: 'Festival de Lanternas',
  lugar: 'Rua do templo em Higashiyama, Kyoto',
  hora: 'noite de matsuri de verão',
  resumo: 'Barracas de takoyaki, pescaria de peixinhos e tiro ao alvo sob centenas de lanternas de papel, tambores taiko, um riacho com ponte vermelha e o portão do templo no alto da escadaria.',
  sniper: { pos: [-6, 13.4, 49.4], desc: 'último andar do pagode de cinco andares, do outro lado do rio Kamo' },
  niveis: [
    { nome: 'rua do templo', y: 0, x0: -14.5, x1: 14.5, z0: -10, z1: 11.2 },
    { nome: 'terraço do santuário', y: 1.05, x0: -9, x1: 9, z0: -10, z1: -6.2 },
  ],
  escadas: [{ de: 0, para: 1, a: [0, -4.2], b: [0, -6.9], rotulo: 'escadaria do templo' }],
  convidados: 28,
  inicio: [0.6, 5.4, 0],
  // cores de luz e neblina em valores lineares (o motor não converte; antes eram 0x16142a, 0x6a78b8/0x2a1810, 0x8fa0ff e 0xff9a58 lidos como lineares,
  // que saíam desbotados): noite de verdade, sombra no azul do céu, luz quente só onde há lâmpada
  ambiente: {
    ceu: ['#03040c', '#0b1030', '#22183a', '#5a2a38'], neblina: [0x020206, 60, 175], hemi: [0x41476f, 0x060201, 0.5],
    sol: [0x6f7ace, 0.6, -16, 26, 22], preenche: [0xff5219, 0.26], exposicao: 0.92, bloom: 0.9,
  },
  // o que os convidados fazem parados em cada tipo de vaga (anims do jogo: 22 mãos para trás, 23 braços cruzados, 24 esfregando as mãos, 25 reverência)
  rotinas: { view: [22, 0], talk: [4, 4, 25, 25] },
  guardaRoupa: {
    ternos: [[0x1f2a4a, 'yukata índigo'], [0x2e2e34, 'jinbei cinza-carvão'], [0x3a4a3a, 'yukata verde-musgo'], [0x5a4632, 'yukata marrom'], [0x26405e, 'jinbei azul'], [0xd8d2c4, 'yukata cru']],
    vestidos: [[0xd84a6a, 'yukata rosa'], [0x2e4fa8, 'yukata azul de flores'], [0xf2efe8, 'yukata branco'], [0x7a4fa0, 'yukata lilás'], [0xe8a02a, 'yukata amarelo'], [0x1b1b26, 'yukata preto'], [0xc8322f, 'yukata vermelho'], [0x3aa098, 'yukata verde-água']],
    vestidoChance: 0.55, longo: 1, taca: 0.12, tacas: ['tumbler'], drinks: [0x9be0f0, 0xff6a8a, 0xf2c14e],
    extra(o, r) {
      const pk = (a) => a[Math.floor(r() * a.length)];
      const [obi, obiN] = pk([[0xd9a441, 'obi dourado'], [0xc8322f, 'obi vermelho'], [0xf2c14e, 'obi amarelo'], [0x16161a, 'obi preto'], [0xff8ab0, 'obi rosa'], [0x2e4fa8, 'obi azul'], [0xf2efe8, 'obi branco']]);
      o.sash = obi; o.shoe = 0x7a5a3a; o.shoeStyle = 'geta'; o.robe = 'cross';
      o.clutch = false; o.necklace = false; o.bow = false; o.pocket = 0;
      if (o.dress) {
        o.gown = true; o.satin = false; o.hairStyle = r() < 0.7 ? 'bun' : 'bob'; o.name += ', ' + obiN;
        r(); // (was a second skirt over the yukata; the draw stays so the rest of the wardrobe is unchanged)
        if (r() < 0.45) { o.hat = 'flower'; o.hatColor = pk([0xff5d8f, 0xf6f3ec, 0xffd23f, 0xc8322f]); o.name += ', kanzashi de flor'; }
      } else {
        o.pants = o.main; o.tie = o.main; o.shirt = o.main;
        if (r() < 0.2) { o.main = o.pants = o.shirt = o.tie = 0x1e3a8b; o.stripes = 0xf2efe8; o.sash = 0xc8322f; o.fittedSleeves = true; o.name = 'casaco happi azul'; }
        else if (/yukata/.test(o.name) && r() < 0.6) { o.robeLong = true; o.name += ', ' + obiN; }
        if (r() < 0.12) { o.hat = 'hachimaki'; o.hatColor = 0xf2efe8; o.name += ', hachimaki'; }
      }
      if (r() < 0.14) { o.mask = 'kitsune'; o.name += ', máscara kitsune'; }
      const pr = r();
      if (pr < 0.24) { o.propL = 'fan'; o.propColor = pk([0x2e8ac8, 0xff6a3a, 0xf2efe8, 0xd84a6a]); o.name += ', leque uchiwa'; }
      else if (pr < 0.38) { o.propL = 'lantern'; o.propColor = pk([0xff3b1e, 0xfff1d6]); o.name += o.propColor === 0xff3b1e ? ', lanterninha vermelha' : ', lanterninha branca'; }
    },
  },
  elenco: [
    { x: 2.0, z: -7.5, lv: 1, rot: 0.25, anim: 10, fala: 'Até o sino do templo sabe esperar a hora certa.', outfit: { dress: false, robe: 'cross', robeLong: true, collar: 0xb86410, main: 0xe8901a, pants: 0xe8901a, shirt: 0xe8901a, tie: 0xe8901a, skin: 2, hair: 0xb9845e, hairStyle: 'bald', sash: 0x8a3a12, lei: 0x3a2010, shoe: 0x7a5a3a, shoeStyle: 'geta', name: 'monge Jōshin, de manto açafrão e contas de oração' } },
    { x: 9.6, z: 1.6, rot: -0.9, anim: 4, fala: 'Um leque fechado diz mais que mil palavras.', outfit: { dress: true, gown: true, satin: true, robe: 'cross', collar: 0xfbf8f2, main: 0x5a1a3a, skin: 0, hair: 0x0a0a0a, hairStyle: 'bun', sash: 0xd9a441, hat: 'flower', hatColor: 0xd8323a, propL: 'fan', propColor: 0xd9a441, accent: 0xd9a441, shoeStyle: 'geta', name: 'gueixa Kikuha, de quimono ameixa e leque dourado' } },
    { x: -5.2, z: 5.75, rot: 1.9, anim: 2, fala: 'Oito bolinhas, um polvo inteiro! Cuidado que queima!', outfit: { dress: false, robe: 'cross', fittedSleeves: true, main: 0xf2efe8, pants: 0x2a2a30, shirt: 0xf2efe8, tie: 0xf2efe8, skin: 2, hair: 0x1a1411, hat: 'hachimaki', hatColor: 0xf6f3ec, apron: 0x1e3a8b, prop: 'skewer', shoeStyle: 'geta', name: 'Tetsu do takoyaki, de hachimaki branco e avental azul' } },
    { x: -8.75, z: -1.5, rot: 1.57, anim: 14, fala: 'Don! Don! O coração da festa é o tambor.', outfit: { dress: false, robe: 'cross', fittedSleeves: true, main: 0x1f2a6a, pants: 0xf2efe8, shirt: 0xf2efe8, tie: 0xf2efe8, skin: 3, hair: 0x1a1411, hairStyle: 'quiff', sash: 0xc8322f, stripes: 0xf2efe8, hat: 'hachimaki', hatColor: 0xc8322f, prop: 'baton', shoeStyle: 'geta', name: 'taikista Daigo, de casaco happi índigo e faixa vermelha' } },
    { x: -1.7, z: -2.6, rot: 0.5, anim: 0, fala: 'A raposa vê tudo e não conta nada.', outfit: { dress: true, gown: true, robe: 'cross', collar: 0xc8322f, main: 0xf2efe8, sash: 0xc8322f, skin: 0, hair: 0x1a1411, hairStyle: 'long', mask: 'kitsune', propL: 'lantern', propColor: 0xff3b1e, shoeStyle: 'geta', name: 'moça da máscara kitsune, de yukata branco e lanterna vermelha' } },
    { x: 2.4, z: 9.7, rot: 3.6, anim: 0, fala: 'Sem empurra-empurra na ponte, por favor!', outfit: { dress: false, epaulets: 0xd9a441, main: 0x1a2340, pants: 0x1a2340, shirt: 0xa8c0e0, tie: 0x1a2340, skin: 1, hair: 0x1a1411, hat: 'cap', hatColor: 0x1a2340, hatBand: 0xd9a441, gloves: 0xf6f3ec, prop: 'lantern', propColor: 0xfff6d8, name: 'guarda Satō, de quepe e lanterna' } },
    { x: 3.4, z: 4.05, rot: -1.57, anim: 19, fala: 'O peixe escolhe a rede, não o contrário.', outfit: { dress: false, robe: 'cross', fittedSleeves: true, main: 0x5a5040, pants: 0x3a3a30, shirt: 0x8a7a5a, tie: 0x5a5040, skin: 2, hair: 0xd8d8d8, beard: true, hat: 'kasa', hatColor: 0xc9a36a, apron: 0x2a4a6a, shoeStyle: 'geta', name: 'vovô Genji dos peixinhos, de chapéu cônico' } },
    { x: 0.5, z: 7.9, rot: 0.1, anim: 18, fala: 'Mais uma! Agora com o torii atrás!', outfit: { dress: false, camisa: true, openCollar: true, main: 0xff8a3a, pants: 0xc9b48a, shirt: 0xf6f3ec, tie: 0xff8a3a, skin: 0, hair: 0xd9b46a, hat: 'fedora', hatColor: 0xe9d79a, hatBand: 0x2e4fa8, glasses: 'sun', prop: 'camera', name: 'turista Mike, de camisa laranja e câmera' } },
  ],
  missoes: [
    { k: 'omamori', label: 'Trocar o omamori do balcão de amuletos', where: 'terraço do templo, à esquerda', s: [-6.5, -7.6], l: [-6.5, -8.9], lv: 1 },
    { k: 'lanterna', label: 'Soltar a lanterna no riacho', where: 'margem do riacho, à direita', s: [6.5, 9.35], l: [6.5, 8.6] },
    { k: 'alvo', label: 'Mudar o alvo do tiro ao alvo', where: 'barraca de shateki', s: [3.45, 1.5], l: [5.3, 1.5] },
    { k: 'peixe', label: 'Trocar o peixe dourado do tanque', where: 'pescaria de peixinhos', s: [3.45, 4.9], l: [4.4, 4.9], apoios: [null, [3.61, .004, 4.99]] },
    { k: 'gongo', label: 'Bater o grande sino do templo', where: 'campanário, fundo à direita', s: [11.8, -6.45], l: [11.8, -8.2] },
    { k: 'omikuji', label: 'Amarrar o omikuji vermelho', where: 'árvore dos papéis da sorte', s: [10.2, -2.5], l: [10.2, -3.2] },
    { k: 'toro', label: 'Apagar a lanterna de pedra', where: 'margem do riacho, à esquerda', s: [-4.2, 9.25], l: [-4.2, 10.2] },
    { k: 'mascara', label: 'Trocar a máscara de oni', where: 'barraca de máscaras', s: [-3.45, -1.9], l: [-5.4, -1.9] },
    { k: 'takoyaki', label: 'Virar a placa do polvo', where: 'barraca de takoyaki', s: [-3.45, 3.9], l: [-4.8, 4.9] },
  ],
  build(K) {
    const T = K.T, M = K.M, R = K.r;
    const JP = '"Hiragino Mincho ProN","Yu Mincho","Noto Serif JP","IPAMincho","IPAGothic","Noto Sans JP",serif';
    // ------------------------------------------------------------ materiais
    const verm = K.mat(0xc8361e, { roughness: 0.5 }), vermD = K.mat(0x8e2414, { roughness: 0.6 }), lac = K.mat(0x141210, { roughness: 0.4 });
    const woodD = K.mat(0x3a2618, { roughness: 0.75 }), woodM = K.mat(0x6a4a2e, { roughness: 0.75 }), woodL = K.mat(0xa67e50, { roughness: 0.7 }), woodG = K.mat(0x7a6a58, { roughness: 0.9 });
    const plaster = K.mat(0xe6dfcf, { roughness: 0.9 }), stoneG = K.mat(0x8c877e, { roughness: 0.92 }), stoneD = K.mat(0x5e5a54, { roughness: 0.95 }), stoneL = K.mat(0xb0aa9e, { roughness: 0.9 });
    const bambooDry = K.mat(0xb8a468, { roughness: 0.7 }), rope = K.mat(0xd8c89a, { roughness: 0.95 });
    const brass = K.brass, bronze = K.metal(0x4a5a3a, 0.5), iron = K.iron, paper = K.mat(0xf6f0e0, { roughness: 0.9 });
    const redL = K.glow(0xff3b1e, 1.55), whiteL = K.glow(0xfff1d6, 1.25), warmL = K.glow(0xffc070, 1.8);
    const tileTex = K.canvasTex(64, 64, (g, w, h) => {
      const glaze = g.createLinearGradient(0, 0, w, 0);
      glaze.addColorStop(0, '#1c262c');
      glaze.addColorStop(0.17, '#2f3a41');
      glaze.addColorStop(0.48, '#47525a');
      glaze.addColorStop(0.80, '#333d46');
      glaze.addColorStop(1, '#1c262c');
      g.fillStyle = glaze;
      g.fillRect(0, 0, w, h);
      g.fillStyle = '#1b232a';
      g.fillRect(0, 0, w, 7);
      g.fillStyle = 'rgba(145,160,166,.3)';
      g.fillRect(0, 8, w, 4);
      K.grain(g, w, h, 10);
    }, [1, 1]);
    const tileM = K.texMat(tileTex, { roughness: 0.68, metalness: 0.06, relief: 0.24, side: T.DoubleSide });
    const tileEdge = K.mat(0x263037, { roughness: 0.61, metalness: 0.08 });
    const tileTrim = K.vcol({ roughness: 0.71, metalness: 0.05 });
    const gableMat = K.mat(0x58402d, { side: T.DoubleSide, roughness: 0.84 });
    const kyotoRod = (a, b, r0, r1 = r0, sides = 7) => {
      const start = new T.Vector3(...a), end = new T.Vector3(...b);
      const length = start.distanceTo(end);
      const rotation = new T.Quaternion().setFromUnitVectors(new T.Vector3(0, 1, 0), end.clone().sub(start).divideScalar(length));
      const orient = new T.Matrix4().makeRotationFromQuaternion(rotation);
      return new T.CylinderGeometry(r1, r0, length, sides).applyMatrix4(orient).translate(...start.lerp(end, 0.5).toArray());
    };
    const kyotoTube = (points, radius, segments = 16, sides = 7) => new T.TubeGeometry(
      new T.CatmullRomCurve3(points.map(p => new T.Vector3(...p))), segments, radius, sides);
    const carvedProfile = (points, depth, bevel = 0.006) => {
      const shape = new T.Shape(points.map(p => new T.Vector2(...p)));
      return new T.ExtrudeGeometry(shape,{
        depth,bevelEnabled:bevel>0,bevelSize:bevel,bevelThickness:bevel,bevelSegments:1,curveSegments:4,
      }).translate(0,0,-depth*.5);
    };
    const graniteTexture = K.canvasTex(128,128,(ctx,w,h)=>{
      const rng=K.rng(311), pixels=ctx.createImageData(w,h);
      for(let i=0;i<pixels.data.length;i+=4){
        const value=133+rng()*51+(i%13===0?34:0)-(i%23===0?36:0);
        pixels.data.set([value,value*.973,value*.921,255],i);
      }
      ctx.putImageData(pixels,0,0);
    },[1.4,1.4]);
    const granite=K.texMat(graniteTexture,{color:0xd6cec0,roughness:.92,relief:.28});
    const stoneDetails=K.vcol({roughness:.84});
    const carvedOval = (size, center, grain=.035) => {
      const geo=new T.SphereGeometry(1,22,15), p=geo.attributes.position;
      for(let i=0;i<p.count;i++){
        const x=p.getX(i),y=p.getY(i),z=p.getZ(i);
        const stone=1+grain*Math.sin(7*x+4*z)*Math.sin(7*y-3*z);
        p.setXYZ(i,x*size[0]*stone+center[0],y*size[1]*stone+center[1],z*size[2]*stone+center[2]);
      }
      geo.computeVertexNormals();
      return geo;
    };
    const statueLimb=(points,radii,rings=24,sides=12)=>{
      const spline=new T.CatmullRomCurve3(points.map(p=>new T.Vector3(...p)));
      const skin=new T.TubeGeometry(spline,rings,1,sides);
      const p=skin.attributes.position,v=new T.Vector3();
      for(let ring=0;ring<=rings;ring++){
        const u=ring/rings,center=spline.getPointAt(u);
        const t=u*(radii.length-1),j=Math.min(Math.floor(t),radii.length-2);
        const scale=T.MathUtils.smoothstep(t-j,0,1);
        const radius=T.MathUtils.lerp(radii[j],radii[j+1],scale);
        for(let side=0;side<=sides;side++){
          const i=ring*(sides+1)+side;
          v.fromBufferAttribute(p,i).sub(center).multiplyScalar(radius).add(center);
          p.setXYZ(i,v.x,v.y,v.z);
        }
      }
      skin.computeVertexNormals();
      return skin;
    };
    const shrineStatue = (parent, side, lion) => {
      const group=K.group(0,0,0,0,parent);
      group.name=(lion?'Komainu ':'Guardião Niō ')+(side<0?'oeste':'leste');
      const oxide=lion?granite:K.mat(0x9b503b,{roughness:.86});
      const neutral=lion?0x9a8974:0x794234, light=lion?0xb4a18a:0xb26447;
      const parts=[], face=[], adorn=[];
      const oval=(list,size,center,color)=>list.push([carvedOval(size,center),color]);
      const joint=(list,a,b,r0,r1,color)=>list.push([kyotoRod(a,b,r0,r1,9),color]);
      const line=(list,points,r,color,segs=16)=>list.push([kyotoTube(points,r,segs),color]);
      if(lion){
        oval(parts,[.235,.243,.24],[0,.295,-.133],neutral);
        oval(parts,[.18,.288,.206],[0,.428,.038],light);
        oval(parts,[.164,.187,.116],[0,.643,.083],neutral);
        oval(parts,[.183,.166,.151],[0,.739,.162],light);
        for(const side of [-1,1]){
          oval(parts,[.102,.143,.154],[side*.165,.192,-.133],neutral);
          oval(parts,[.083,.077,.138],[side*.161,.079,-.033],light);
          joint(parts,[side*.16,.092,.153],[side*.122,.454,.12],.050,.073,light);
          oval(parts,[.078,.068,.106],[side*.154,.060,.210],light);
          for(let t=0;t<3;t++)
            oval(adorn,[.020,.030,.045],[side*.154+(t-1)*.036,.052,.282],0x9f907c);
          const ear=carvedOval([.064,.104,.048],[0,0,0],.025).rotateZ(-side*.44);
          face.push([ear.translate(side*.138,.847,.109),light]);
          oval(face,[.049,.060,.054],[side*.069,.754,.288],neutral);
          oval(face,[.027,.032,.017],[side*.080,.761,.316],0x4a4037);
          line(face,[[side*.122,.785,.274],[side*.08,.802,.302],[side*.039,.78,.306]],.017,light,9);
          for(let i=0;i<5;i++){
            const y=.81-i*.075,x=side*(.162-i*.002),z=.144-i*.009;
            line(adorn,[[x*.69,y+.026,z-.07],[x,y+.035,z],[x*1.19,y,z+.044],
              [x*1.08,y-.033,z+.031],[x*.91,y-.015,z+.004]],.028,i%2?neutral:light,13);
          }
        }
        const jawY=side<0?.626:.665;
        oval(face,[.121,.064,.092],[0,.703,.284],light);
        oval(face,[.096,.036,.076],[0,jawY,.286],neutral);
        oval(face,[.082,.043,.039],[0,.666,.274],0x3f3330);
        oval(face,[.056,.029,.027],[0,.727,.362],0x504237);
        for(const x of [-.038,.038])oval(face,[.012,.010,.009],[x,.728,.382],0x322b26);
        if(side<0)for(const x of [-.058,.058]){
          joint(face,[x,.691,.347],[x,.658,.343],.013,.003,0xc1af96);
          joint(face,[x*.88,.640,.342],[x*.88,.660,.341],.009,.002,0xad997b);
        }
        line(adorn,[[0,.235,-.31],[.128,.385,-.335],[.224,.491,-.274],
          [.210,.609,-.224],[.111,.618,-.228],[.084,.544,-.243]],.044,neutral,26);
        oval(adorn,[.063,.082,.048],[.092,.548,-.237],light);
        for(let i=0;i<3;i++){
          const a=.01+i*.034;
          line(adorn,[[.063+a,.52,-.275],[.082+a,.57,-.270],[.072+a,.609,-.252]],.016,neutral,10);
        }
      }else{
        for(const sign of [-1,1]){
          oval(parts,[.093,.085,.123],[sign*.154,.073,.034],neutral);
          const knee=sign*side*.04;
          parts.push([statueLimb([[sign*.154,.104,.009],[sign*.149,.226,.029],
            [sign*.141,.341,knee+.033],[sign*.127,.468,knee+.004],[sign*.126,.641,.018]],
          [.059,.077,.075,.098,.095]),light]);
        }
        const torso=[[.144,.575],[.174,.627],[.169,.71],[.142,.791],[.161,.894],[.209,1.005],
          [.210,1.053],[.168,1.106],[.101,1.155],[.071,1.173]];
        parts.push([new T.LatheGeometry(torso.map(p=>new T.Vector2(...p)),28).scale(1,1,.64),light]);
        const wrap=new T.LatheGeometry([[.185,.534],[.215,.599],[.214,.663],[.168,.699]]
          .map(p=>new T.Vector2(...p)),24);
        const folds=wrap.attributes.position;
        for(let i=0;i<folds.count;i++){
          const x=folds.getX(i),z=folds.getZ(i),y=folds.getY(i),angle=Math.atan2(z,x);
          const factor=1+.058*Math.cos(angle*8);
          folds.setXYZ(i,x*factor,y+.045*Math.sin(angle*2)*T.MathUtils.smoothstep(.70-y,0,.16),z*.70*factor+.028);
        }
        wrap.computeVertexNormals();
        adorn.push([wrap,neutral]);
        oval(parts,[.102,.132,.085],[0,1.252,.038],light);
        oval(parts,[.059,.062,.051],[0,1.366,-.012],neutral);
        for(const sign of [-1,1]){
          const elbow=[sign*.316,sign===side?1.154:.902,.064], wrist=[sign*.36,sign===side?1.360:.715,.133];
          const shoulder=[sign*.144,1.050,.020];
          const bicep=[sign*.232,(shoulder[1]+elbow[1])/2,.038];
          const forearm=elbow.map((v,i)=>(v+wrist[i])/2);
          parts.push([statueLimb([shoulder,bicep,elbow,forearm,wrist],[.087,.092,.064,.057,.038]),light]);
          oval(parts,[.057,.064,.047],wrist,light);
          for(let d=0;d<4;d++)oval(adorn,[.012,.021,.014],[wrist[0]+(d-1.5)*.021,wrist[1]+sign*side*.026,wrist[2]+.04],neutral);
          oval(face,[.021,.039,.016],[sign*.101,1.247,.054],neutral);
          oval(face,[.021,.019,.017],[sign*.039,1.265,.111],0xc79972);
          oval(face,[.009,.010,.009],[sign*.037,1.265,.124],0x3b2521);
          line(face,[[sign*.012,1.277,.128],[sign*.040,1.293,.122],[sign*.066,1.286,.108]],.011,0x593229,8);
          line(adorn,[[sign*.135,1.096,.008],[sign*.106,1.021,.12],[sign*.068,.882,.125],[sign*.025,.775,.135]],.017,0x813928,16);
        }
        oval(face,[.023,.044,.027],[0,1.238,.125],light);
        oval(face,[.038,.014,.016],[0,1.202,.12],0x512c26);
        line(adorn,[[-.192,.667,.059],[-.11,.695,.13],[0,.659,.142],[.112,.67,.13],[.173,.706,.04]],.038,0x62352c);
        line(adorn,[[.05,.71,.16],[.105,.552,.106],[.086,.425,.11]],.032,0x884330);
      }
      K.merge(parts,stoneDetails,{parent:group,cast:false}).name='Volume esculpido';
      K.merge(face,stoneDetails,{parent:group,cast:false}).name='Rosto esculpido';
      K.merge(adorn,stoneDetails,{parent:group,cast:false}).name=lion?'Juba e cauda esculpidas':'Dobras e detalhes da figura';
      if(lion){
        const base=K.group(0,0,0,0,group);
        base.name='Pedestal do komainu';
        for(const [width,height,y] of [[.88,.11,.055],[.76,.50,.36],[.92,.105,.66],[.82,.08,.745]])
          K.add(MIRA_BEVELED_PANEL(T,width,height,width,.032),oxide,0,y,0,{parent:base,cast:false});
        K.box(.48,.25,.027,stoneD,0,.38,.389,{parent:base,cast:false});
        for(const o of group.children.slice(0,3))o.position.y=.785;
      }else{
        K.add(MIRA_BEVELED_PANEL(T,.67,.14,.58,.028),granite,0,.05,0,{parent:group,cast:false});
        K.add(MIRA_BEVELED_PANEL(T,.55,.039,.47,.017),stoneL,0,.14,0,{parent:group,cast:false});
        for(const o of group.children.slice(0,3))o.position.y=.155;
      }
      return group;
    };

    // Copa irregular para as árvores dos jardins e da encosta.
    const distantCrown=(points,count,seed)=>{
      const geo=new T.LatheGeometry(points.map(p=>new T.Vector2(...p)),count);
      const p=geo.attributes.position;
      for(let i=0;i<p.count;i++){
        const x=p.getX(i),z=p.getZ(i),y=p.getY(i),angle=Math.atan2(z,x);
        const shape=1+.12*Math.sin(angle*3+y*3+seed)+.061*Math.cos(angle*5-y*6);
        p.setXYZ(i,x*shape,y+.032*Math.sin(angle*7+y*8),z*shape);
      }
      geo.computeVertexNormals();
      return geo;
    };
    // Os lotes de vegetação têm limites próprios para que árvores fora da câmera não sejam desenhadas.
    const plantBatches=(geometry,material,instances,name,parent,cell)=>{
      const group=K.group(0,0,0,0,parent);group.name=name;
      const tiles=new Map();
      for(const instance of instances){
        const id=Math.floor(instance[0]/cell)+','+Math.floor(instance[2]/cell);
        if(!tiles.has(id))tiles.set(id,[]);
        tiles.get(id).push(instance);
      }
      geometry.computeBoundingBox();geometry.computeBoundingSphere();
      const transform=new T.Matrix4(),accumulated=new T.Box3(),individual=new T.Box3();
      for(const [id,list] of tiles){
        // A geometria mantém os atributos compartilhados. Só a esfera de culling muda por lote.
        const bounds=new T.BufferGeometry();
        bounds.setIndex(geometry.index);
        for(const [attr,buffer] of Object.entries(geometry.attributes))bounds.setAttribute(attr,buffer);
        const mesh=K.inst(bounds,material,list,{parent:group,cast:false});
        mesh.name=name+' / '+id;
        accumulated.makeEmpty();
        for(let i=0;i<mesh.count;i++){
          mesh.getMatrixAt(i,transform);
          accumulated.union(individual.copy(geometry.boundingBox).applyMatrix4(transform));
        }
        const tileSphere=accumulated.getBoundingSphere(new T.Sphere());
        bounds.boundingSphere=tileSphere;bounds.boundingBox=geometry.boundingBox;
        mesh.frustumCulled=true;
        mesh.raycast=(raycaster,hits)=>{
          // O Three.js r128 faz o teste de raio de cada instância em espaço local.
          bounds.boundingSphere=geometry.boundingSphere;
          try { T.InstancedMesh.prototype.raycast.call(mesh,raycaster,hits); }
          finally { bounds.boundingSphere=tileSphere; }
        };
      }
      return group;
    };
    // Telhas kawara, duas águas e finais da cumeeira com medalhão.
    const roof = (w, d, h, x, y, z, o = {}) => {
      const group = K.group(x, y, z, o.ry || 0, o.parent);
      group.name = o.name || 'Telhado de telhas kawara';
      const half = d / 2, up = o.up ?? 0.22, edge = o.t ?? 0.14;
      const span = Math.ceil(w / (o.detail ? 0.32 : 0.46)), pitch = w / span;
      const rows = o.detail ? 12 : 7, across = o.detail ? 16 : 8;
      const guide = new T.QuadraticBezierCurve(new T.Vector2(0, h), new T.Vector2(half * .40, h * .22), new T.Vector2(half, up));
      const profile = Array.from({length: rows + 1}, (_, i) => guide.getPoint(i / rows));
      const sweep = (x, slope) => Math.min(0.2, h * 0.115) * Math.pow(Math.abs(2 * x / w), 8) * slope * slope;
      const position = [], uv = [], index = [];
      for (const side of [-1, 1]) {
        const first = position.length / 3;
        for (let j = 0; j <= rows; j++) {
          const at = profile[j];
          for (let i = 0; i <= across; i++) {
            const x = w * (i / across - 0.5);
            position.push(x, at.y + sweep(x, j / rows), side * at.x);
            uv.push(i * span / across, at.x / (pitch * 1.3));
          }
        }
        for (let j = 0; j < rows; j++) for (let i = 0; i < across; i++) {
          const a = first + j * (across + 1) + i, b = a + across + 1;
          if (side > 0) index.push(a, b, a + 1, a + 1, b, b + 1);
          else index.push(a, a + 1, b, a + 1, b + 1, b);
        }
      }
      const skin = new T.BufferGeometry();
      skin.setAttribute('position', new T.Float32BufferAttribute(position, 3));
      skin.setAttribute('uv', new T.Float32BufferAttribute(uv, 2));
      skin.setIndex(index);
      skin.computeVertexNormals();
      K.add(skin, tileM, 0, 0, 0, { parent: group, cast: o.cast }).name = 'Águas curvas de cerâmica';

      const caps = [];
      const beam = (a, b, r, color) => caps.push([kyotoRod(a, b, r), color]);
      const tube = (points, radius, color, sides = 5) => {
        const curve = new T.CatmullRomCurve3(points.map(values => new T.Vector3(...values)));
        caps.push([new T.TubeGeometry(curve, points.length - 1, radius, sides), color]);
      };
      // Testeiras acompanham a curva da última fileira de telhas.
      const under = [], fascia = [];
      for (const side of [-1, 1]) {
        const front = Array.from({length: 13}, (_, j) => {
          const x = w * (j / 12 - 0.5);
          return [x, up + sweep(x, 1) - edge * .48, side * half];
        });
        const first = fascia.length / 3;
        for (const [x, y, z] of front) fascia.push(x, y - edge * .49, z, x, y + edge * .49, z);
        for (let j = 0; j < 12; j++) {
          const a = first + 2 * j, b = a + 2;
          if (side > 0) under.push(a, b, a + 1, b, b + 1, a + 1);
          else under.push(a, a + 1, b, b, a + 1, b + 1);
        }
        tube(front.map(([x,y,z])=>[x,y+edge*.37,z]), Math.min(.062, edge * .25), 0x2d393f);
        if (o.detail) for (let col = 0; col < span; col++) {
          const x = -w / 2 + (col + 0.47) * pitch, base = up + sweep(x, 1);
          const path = profile.map((p,j)=>[x,p.y + sweep(x,j/rows)+.021,side*p.x]);
          tube(path, pitch * .128, col % 4 === 0 ? 0x394750 : 0x334047);
          caps.push([new T.CylinderGeometry(pitch*.145, pitch*.145, .047, 9)
            .rotateX(Math.PI / 2).translate(x,base+.01,side*(half+.025)), 0x46525a]);
          caps.push([new T.CylinderGeometry(pitch*.071, pitch*.071, .021, 8)
            .rotateX(Math.PI / 2).translate(x,base+.01,side*(half+.051)), 0x27343b]);
        }
      }
      const fasciaGeo = new T.BufferGeometry();
      fasciaGeo.setAttribute('position', new T.Float32BufferAttribute(fascia, 3));
      fasciaGeo.setIndex(under);
      fasciaGeo.computeVertexNormals();
      K.add(fasciaGeo, tileEdge, 0, 0, 0, { parent: group, cast: false }).name = 'Testeiras dos beirais';
      const ridge = Math.min(0.17, h * 0.40);
      beam([-w/2, h + ridge*.16, 0], [w/2, h + ridge*.16, 0], ridge, 0x34414b);
      for (const side of [-1, 1]) {
        const shoulder = Math.min(.22, w*.14);
        const end = w/2+shoulder;
        const crest = h+ridge*.44;
        tube([[side*(w/2-.22),h+ridge*.20,0],[side*(end-.12),crest,0],[side*end,crest+ridge*.25,0]],
          ridge*.93, 0x3d4953, 8);
        const wing = profile.slice(1).map((p,j)=>[side*w/2,p.y+sweep(side*w/2,(j+1)/rows),p.x]);
        const verge = wing.slice().reverse().map(([x,y,z])=>[x,y,-z])
          .concat([[side*w/2,h,0]],wing);
        tube(verge, Math.min(.094, edge*.55), 0x29373e);
        if (w > 2.8) {
          const inset = side * (w / 2 - 0.24), halfGable = half * .82;
          const cut = new T.Shape();
          cut.moveTo(-halfGable, up * .62);
          for(const [vx,vy,vz] of verge) cut.lineTo(vz*.82,vy*.92);
          cut.lineTo(halfGable, up*.62);
          cut.closePath();
          K.add(new T.ShapeGeometry(cut).rotateY(Math.PI / 2), gableMat, inset, 0, 0, { parent: group, cast: false });
          beam([inset,up*.62,-halfGable], [inset,up*.62,halfGable], edge*.38,0x37251f);
          beam([inset,up*.62,0], [inset,h*.88,0],edge*.30,0x382720);
        }
        if (o.detail && h > .4) {
          const badge = new T.CylinderGeometry(ridge*.72,ridge*.83,ridge*.28,12).rotateZ(Math.PI/2)
            .translate(side*(end+ridge*.25),crest,0);
          caps.push([badge,0x505c61]);
          caps.push([new T.TorusGeometry(ridge*.47,ridge*.11,5,12).rotateY(Math.PI/2)
            .translate(side*(end+ridge*.40),crest,0),0x8d7961]);
        }
      }
      K.merge(caps, tileTrim, { parent: group, cast: false }).name = 'Cumeeira e remates das telhas';
      return group;
    };
    // Beirais de quatro águas dos pagodes, com cantos levantados e caibros aparentes.
    const pagodaEaves = (parent, y, width, rise) => {
      const roofGroup = K.group(0, y, 0, 0, parent);
      roofGroup.name = 'Beiral de quatro águas ' + parent.name;
      const outside = width * .683, inside = width * .29;
      const steps = 7, across = 12, positions = [], uv = [], indices = [];
      const tileCols = Math.ceil(2 * outside / .34), shade = [];
      const toFace = (side, x, y, z) => {
        if (side === 0) return [x,y,z];
        if (side === 1) return [-z,y,x];
        if (side === 2) return [-x,y,-z];
        return [z,y,-x];
      };
      const profile = (s, across) => ({
        z: T.MathUtils.lerp(inside,outside,s),
        y: rise*(Math.pow(1-s,1.71)+.16*Math.pow(Math.abs(across),6)*s*s)
      });
      for (let side = 0; side < 4; side++) {
        const first = positions.length / 3;
        for (let j = 0; j <= steps; j++) {
          const slope = j / steps;
          for (let i = 0; i <= across; i++) {
            const u = i / across * 2 - 1;
            const at = profile(slope,u);
            positions.push(...toFace(side,u*at.z,at.y,at.z));
            uv.push(i/across*tileCols, (at.z-inside)/.38);
          }
        }
        for (let j = 0; j < steps; j++) for (let i = 0; i < across; i++) {
          const a=first+j*(across+1)+i,b=a+across+1;
          indices.push(a,b,a+1,a+1,b,b+1);
        }
        const beam = (a,b,r,c) => shade.push([kyotoRod(toFace(side,...a),toFace(side,...b),r),c]);
        for (let i = 0; i < across; i++) {
          const x1=i/across*2-1,x2=(i+1)/across*2-1;
          beam([x1*outside,profile(1,x1).y-.043,outside],[x2*outside,profile(1,x2).y-.043,outside],
            .054,0x29343b);
        }
        const end = Math.ceil(2 * width / .52);
        for (let i=0; i<end; i++) {
          const x=(i+.5)/end*2-1;
          const rear=profile(.52,x),tip=profile(1,x);
          beam([x*rear.z,rear.y-.077,rear.z],[x*tip.z,tip.y-.075,tip.z],.035,0x63402c);
        }
        const spine=Array.from({length:8},(_,i)=>{
          const p=profile(i/7,1);
          return new T.Vector3(...toFace(side,p.z,p.y+.035,p.z));
        });
        shade.push([new T.TubeGeometry(new T.CatmullRomCurve3(spine),8,.077,7),0x3a474d]);
        const at=profile(1,1);
        shade.push([new T.SphereGeometry(.078,9,5).translate(...toFace(side,at.z,at.y+.012,at.z)),0x967141]);
      }
      const skin=new T.BufferGeometry();
      skin.setAttribute('position',new T.Float32BufferAttribute(positions,3));
      skin.setAttribute('uv',new T.Float32BufferAttribute(uv,2));
      skin.setIndex(indices);
      skin.computeVertexNormals();
      K.add(skin,tileM,0,0,0,{parent:roofGroup,cast:false}).name='Cerâmica do beiral';
      K.merge(shade,tileTrim,{parent:roofGroup,cast:false}).name='Caibros e espigões';
      K.box(inside*2.03,.09,inside*2.03,tileEdge,0,rise-.018,0,{parent:roofGroup,cast:false});
      return roofGroup;
    };

    const pagodaLevel = (pg, floor, width, y, height, top, distant=false) => {
      const group = K.group(0,y,0,0,pg);
      group.name = 'Pavimento ' + floor;
      const half=width*.40, landing=width*.52, railing=width*.49;
      const sill=height*.78;
      const wall = distant ? vermD : woodD;
      const windowMat=K.mat(distant ? 0xd4864c : 0x915c3c,{
        roughness:.57,emissive:0xce7a35,emissiveIntensity:distant?.45:.26});
      const carpentry = [];
      const box = (w,h,d,x,y,z,c,rot=0) =>
        carpentry.push([new T.BoxGeometry(w,h,d).rotateY(rot).translate(x,y,z),c]);
      const front = (x,z,side) => {
        if(side===0)return [x,-z];
        if(side===1)return [z,x];
        if(side===2)return [-x,z];
        return [-z,-x];
      };
      K.box(landing*2,.14,landing*2,woodD,0,.055,0,{parent:group,cast:false});
      if(top&&!distant){
        K.box(half*1.83,height-.17,.12,wall,0,height/2,half*.90,{parent:group,cast:false});
        for(const x of [-half*.86,half*.86])
          K.box(.12,height-.17,half*1.83,wall,x,height/2,0,{parent:group,cast:false});
      }else K.box(half*1.83,height-.17,half*1.83,wall,0,height/2,0,{parent:group,cast:false});
      K.box(half*2.12,.16,half*2.12,vermD,0,sill+.04,0,{parent:group,cast:false});
      K.box(half*1.5,.84,half*1.5,woodD,0,height+.53,0,{parent:group,cast:false});
      for(const x of [-half,half])for(const z of [-half,half]){
        box(.115,height-.04,.115,x,height/2,z,0xa73d2a);
        box(.24,.12,.24,x,sill+.12,z,0xb35135);
        box(.35,.095,.35,x,sill+.22,z,0x6e4432);
      }
      for(let side=0;side<4;side++){
        const angle=side*Math.PI/2, open=top&&side===0&&!distant;
        const [fx,fz]=front(0,half+.019,side);
        const board=K.group(fx,.71,fz,-angle,group);
        board.name=open?'Abertura do atirador':'Caixilho de madeira';
        if(!open){
          K.box(half*1.27,.86,.057,windowMat,0,.26,0,{parent:board,cast:false});
          for(let i=0; i<7; i++)K.box(.055,.92,.084,woodD,(i-3)*half*.20,.26,0,{parent:board,cast:false});
          for(const yy of [-.21,.21,.74])K.box(half*1.32,.062,.09,vermD,0,yy,0,{parent:board,cast:false});
        }else{
          for(const side of [-1,1])K.box(.073,.91,.086,woodL,side*half*.66,.25,0,{parent:board,cast:false});
          K.box(half*1.34,.073,.087,woodL,0,.74,0,{parent:board,cast:false});
        }
        for(const yy of [.25,.55]){
          if(open)continue;
          const [dx,dz]=front(0,railing,side);
          box(railing*2,.058,.062,dx,yy,dz,0x8f3b2d,angle);
        }
        if(!open){
          for(let i=0;i<8;i++){
            const [gx,gz]=front((i/7*2-1)*railing,railing,side);
            box(.046,.5,.046,gx,.284,gz,0x9f4231,angle);
          }
        }
        for(let i=0;i<3;i++){
          const [x,z]=front((i-1)*half*.63,half+.09,side);
          box(.18,.105,.24,x,sill+.15,z,0x704830,angle);
          box(.29,.08,.27,x,sill+.25,z,0x5c3a2d,angle);
        }
      }
      K.merge(carpentry,tileTrim,{parent:group,cast:false}).name='Varanda, pilares e mãos francesas';
      return pagodaEaves(group,height,width,distant?.64:.58);
    };
    const pagodaSpire = (pg,y,scale) => {
      const crest = K.group(0,y,0,0,pg);
      crest.name='Sōrin do pagode';
      const patina=K.mat(0x796047,{roughness:.62,metalness:.45});
      K.lathe([[0,0],[.32*scale,.03],[.27*scale,.13],[.11*scale,.29],[.08*scale,.48]],
        patina,0,0,0,{parent:crest,cast:false},17);
      K.cyl(.052*scale,.072*scale,2.84*scale,patina,0,1.43*scale,0,{parent:crest,cast:false},9);
      for(let i=0;i<9;i++){
        const radius=(.244-i*.012)*scale;
        K.torus(radius,.026*scale,patina,0,(.4+i*.225)*scale,0,{rx:Math.PI/2,parent:crest,cast:false},5,16);
      }
      K.sphere(.115*scale,brass,0,2.62*scale,0,{parent:crest,cast:false},10,7);
      K.cone(.08*scale,.24*scale,patina,0,2.81*scale,0,{parent:crest,cast:false},8);
    };
    const kanjiTex = (txt, o = {}) => K.canvasTex(o.w || 128, o.h || 256, (g, w, h) => {
      g.fillStyle = o.bg || '#f6f0e0'; g.fillRect(0, 0, w, h);
      if (o.border) { g.strokeStyle = o.border; g.lineWidth = 6; g.strokeRect(5, 5, w - 10, h - 10); }
      g.fillStyle = o.color || '#16161a'; g.textAlign = 'center'; g.textBaseline = 'middle'; const sz = o.size || Math.min(w * 0.75, h / (txt.length + 0.4)); g.font = `700 ${sz}px ${JP}`;
      if (o.horiz) g.fillText(txt, w / 2, h / 2); else [...txt].forEach((c, i, a) => g.fillText(c, w / 2, h / 2 + (i - (a.length - 1) / 2) * sz * 1.02));
    });
    const paperLanternMap=(width,height,palette,labels,seed)=>{
      return K.canvasTex(width,height,(ctx,w,h)=>{
        const rng=K.rng(seed);
        const shade=ctx.createLinearGradient(0,0,0,h);
        shade.addColorStop(0,palette[0]);
        shade.addColorStop(.27,palette[1]);
        shade.addColorStop(.56,palette[2]);
        shade.addColorStop(1,palette[0]);
        ctx.fillStyle=shade;ctx.fillRect(0,0,w,h);
        for(let i=0;i<1300;i++){
          const x=rng()*w,y=rng()*h;
          ctx.fillStyle=i%3?'rgba(255,242,202,.15)':'rgba(98,60,39,.15)';
          ctx.fillRect(x,y,.7+rng()*3.2,.5+rng()*h*.016);
        }
        for(let i=0;i<4;i++){
          const x=i*w/4;
          ctx.fillStyle='rgba(79,47,31,.14)';ctx.fillRect(x,0,w*.009,h);
          ctx.fillStyle='rgba(255,225,167,.11)';ctx.fillRect(x+w*.010,0,w*.005,h);
        }
        ctx.fillStyle='#362019';
        ctx.font='700 '+Math.round(h*.46)+'px '+JP;
        ctx.textAlign='center';ctx.textBaseline='middle';
        labels.forEach(({text,u})=>ctx.fillText(text,w*u,h*.51,w*.228));
        ctx.strokeStyle='rgba(83,44,31,.39)';ctx.lineWidth=Math.max(1,h*.008);
        for(const y of [.108,.884]){ctx.beginPath();ctx.moveTo(0,y*h);ctx.lineTo(w,y*h);ctx.stroke();}
      });
    };
    const illuminatedPaper=(tex,hue,intensity)=>K.texMat(tex,{
      roughness:.83,metalness:0,relief:.12,emissive:hue,emissiveMap:tex,emissiveIntensity:intensity,
    });
    const ribbedShell=(height,width,neck,ribs,sectors,samples=2)=>{
      const bands=ribs*samples;
      const points=Array.from({length:bands+1},(_,i)=>{
        const u=i/bands,arch=Math.sin(u*Math.PI);
        const swelling=Math.pow(arch,.66);
        const rib=(i%samples===1?1:-.54)*(width-neck)*.052*swelling;
        return new T.Vector2(neck+(width-neck)*swelling+rib,(u-.5)*height);
      });
      return new T.LatheGeometry(points,sectors);
    };
    const paperFittings=(height,neck)=>{
      const top=height/2, lip=neck*1.21, parts=[];
      for(const direction of [-1,1]){
        const lid=new T.CylinderGeometry(lip*.97,lip,.026,10);
        if(direction<0)lid.rotateX(Math.PI);
        parts.push([lid.translate(0,direction*(top+.004),0),0x342122]);
        const edge=new T.RingGeometry(lip*.83,lip*.967,10);
        parts.push([edge.rotateX(-direction*Math.PI/2).translate(0,direction*(top+.0175),0),0xa5754b]);
      }
      parts.push([new T.TorusGeometry(neck*.32,.0048,4,8).translate(0,top+.030,0),0xb0845a]);
      return K.juntar(parts);
    };

    // locais → mundo (barracas giradas)
    const L2W = (X, Z, ry, lx, lz) => [X + lx * Math.cos(ry) + lz * Math.sin(ry), Z - lx * Math.sin(ry) + lz * Math.cos(ry)];
    const colL = (X, Z, ry, x0, z0, x1, z1, lv = 0) => { const a = L2W(X, Z, ry, x0, z0), b = L2W(X, Z, ry, x1, z1); K.col(a[0], a[1], b[0], b[1], lv); };

    // ------------------------------------------------------------ cascalho e cantaria do caminho
    const ground=K.group();ground.name='Piso do Festival de Lanternas';
    const gravelTex=K.canvasTex(512,512,(ctx,w,h)=>{
      ctx.fillStyle='#49443b';ctx.fillRect(0,0,w,h);
      for(let i=0;i<9000;i++){
        const v=50+R()*70,alpha=.3+R()*.5,x=R()*w,y=R()*h,r=.8+R()*2.2;
        const shape=.61+.32*Math.sin(i*2.39996)**2;
        ctx.fillStyle='rgba(38,30,27,.36)';
        ctx.beginPath();ctx.ellipse(x+.7,y+.83,r*1.04,r*shape,.9*Math.sin(i*1.8),0,Math.PI*2);ctx.fill();
        ctx.fillStyle=`rgba(${v+10},${v+4},${v-6},${alpha})`;
        ctx.beginPath();ctx.ellipse(x,y,r,r*shape,.9*Math.sin(i*1.8),0,Math.PI*2);ctx.fill();
        if(i%3===0){
          ctx.fillStyle='rgba(171,151,124,.19)';
          ctx.fillRect(x-r*.45,y-r*.37,r*.77,.65);
        }
      }
      const rng=K.rng(4472);
      for(let i=0;i<26;i++){
        const x=rng()*w,y=rng()*h,r=22+rng()*81;
        const shade=ctx.createRadialGradient(x,y,1,x,y,r);
        shade.addColorStop(0,i%3?'rgba(46,37,30,.15)':'rgba(123,107,86,.13)');
        shade.addColorStop(1,'rgba(66,54,49,0)');
        ctx.fillStyle=shade;ctx.fillRect(x-r,y-r,r*2,r*2);
      }
    },[9,7]);
    const gravelM=K.texMat(gravelTex,{relief:.40,roughness:.95});
    // Os trechos acabam junto ao calçamento, sem outra superfície cobrindo seu rejunte.
    const gravelSections=[
      [-14.5,-10,14.5,-4.7,'fundo'],[-14.5,-4.7,-2.8,7.0,'oeste'],[2.8,-4.7,14.5,7.0,'leste'],
    ];
    for(const [x0,z0,x1,z1,name] of gravelSections){
      const patch=K.floor(x0,z0,x1,z1,gravelM,{parent:ground});
      patch.name='Cascalho das barracas e do jardim '+name;
      const uv=patch.geometry.attributes.uv;
      for(let i=0;i<uv.count;i++){
        const x=x0+uv.getX(i)*(x1-x0),z=z1-uv.getY(i)*(z1-z0);
        uv.setXY(i,(x+14.5)/29,(7-z)/17);
      }
    }
    const shoreGravel=K.floor(-14.5,8.6,14.5,11.2,gravelM,{parent:ground});
    shoreGravel.name='Cascalho da margem interna';
    const shoreUv=shoreGravel.geometry.attributes.uv;
    for(let i=0;i<shoreUv.count;i++)shoreUv.setY(i,shoreUv.getY(i)*2.6/17);

    // A textura escura continua visível no rejunte entre as pedras.
    const slabTex=K.canvasTex(512,1024,(ctx,w,h)=>{
      ctx.fillStyle='#413c35';ctx.fillRect(0,0,w,h);
      let y=0;
      while(y<h){
        const rh=60+R()*70;let x=0;
        while(x<w){
          const rw=90+R()*150,v=96+R()*34;
          ctx.fillStyle=`rgba(${v-25},${v-30},${v-36},.28)`;
          ctx.fillRect(x,y,rw,rh);
          for(let i=0;i<30;i++){
            ctx.fillStyle=`rgba(${R()<.5?60:200},${R()<.5?60:190},${R()<.5?50:170},.07)`;
            ctx.fillRect(x+R()*rw,y+R()*rh,4+R()*14,2+R()*6);
          }
          x+=rw;
        }
        y+=rh;
      }
      K.grain(ctx,w,h,14);
    },[1,2.4]);
    const road=K.group(0,0,0,0,ground);road.name='Calçamento de lajes irregulares';
    K.floor(-2.8,-4.7,2.8,7.0,K.texMat(slabTex,{relief:.29,roughness:.86}),
      {parent:road,y:-.033}).name='Base do calçamento e juntas';
    const stoneGrain=K.canvasTex(256,256,(ctx,w,h)=>{
      const rng=K.rng(4475);
      ctx.fillStyle='#cbbeb0';ctx.fillRect(0,0,w,h);
      for(let i=0;i<4850;i++){
        const x=rng()*w,y=rng()*h,r=.42+rng()*2.8,v=73+Math.floor(rng()*112);
        ctx.fillStyle=`rgba(${v},${v*.958},${v*.891},${.12+rng()*.35})`;
        ctx.fillRect(x,y,r*1.5,r*.83);
      }
      for(let i=0;i<175;i++){
        const x=rng()*w,y=rng()*h,len=6+rng()*36;
        ctx.lineWidth=.45+rng()*1.1;ctx.strokeStyle=i%3?'rgba(88,77,70,.16)':'rgba(213,197,175,.23)';
        ctx.beginPath();ctx.moveTo(x,y);ctx.lineTo(x+len*.47,y+1.3);ctx.lineTo(x+len,y+.7);ctx.stroke();
      }
    },[1,1]);
    const flagMaterial=K.texMat(stoneGrain,{vertexColors:true,roughness:.81,metalness:.045,relief:.33,
      color:0xf8f1e6,emissive:0x605343,emissiveIntensity:.20});
    const stonePiece=(w,d,seed,edge)=>{
      const dx=w*.5,dz=d*.5,corner=Math.min(.061,d*.23,w*.16);
      const jitter=()=>edge*(seed()-.5);
      const outline=[[-dx+corner,-dz+jitter()],[dx-corner,-dz+jitter()],[dx,-dz+corner],
        [dx+jitter(),dz-corner],[dx-corner,dz+jitter()],[-dx+corner,dz+jitter()],
        [-dx,dz-corner],[-dx+jitter(),-dz+corner]];
      return new T.ExtrudeGeometry(new T.Shape(outline.map(p=>new T.Vector2(...p))),{
        depth:.020,bevelEnabled:true,bevelThickness:.0048,bevelSize:.0058,bevelSegments:1,curveSegments:1
      }).rotateX(-Math.PI/2);
    };
    const surfaceTints=[0xab9c8b,0x897e73,0x998f81,0xbbb0a2,0x918880,0xa3927b];
    const layStone=(parent,name,area,top,seed,targetSize)=>{
      const [x0,x1,z0,z1]=area,rng=K.rng(seed),parts=[];
      const rows=Math.ceil((z1-z0)/targetSize[1]),depth=(z1-z0)/rows;
      const cols=Math.ceil((x1-x0)/targetSize[0]),width=(x1-x0)/cols;
      for(let row=0;row<rows;row++){
        const bounds=[x0];
        for(let i=1;i<cols;i++){
          const offset=(row%3-1)*width*.19+(rng()-.5)*width*.22;
          bounds.push(x0+i*width+offset);
        }
        bounds.push(x1);
        for(let i=0;i<bounds.length-1;i++){
          const a=bounds[i],b=bounds[i+1],z=z0+(row+.5)*depth;
          const w=b-a-.027,d=depth-.023;
          const geo=stonePiece(w,d,rng,.017).translate((a+b)*.5,top-.025+rng()*.002,z);
          parts.push([geo,surfaceTints[(row*3+i*7+Math.floor(rng()*3))%surfaceTints.length]]);
        }
      }
      const mesh=K.juntar(parts),p=mesh.attributes.position,uv=new Float32Array(p.count*2);
      for(let i=0;i<p.count;i++){
        uv[i*2]=p.getX(i)*.91+p.getY(i)*.51;
        uv[i*2+1]=p.getZ(i)*1.27+p.getY(i)*.73;
      }
      mesh.setAttribute('uv',new T.BufferAttribute(uv,2));
      const slabs=K.add(mesh,flagMaterial,0,0,0,{parent,cast:false});
      slabs.name=name;slabs.userData.stones=parts.length;slabs.raycast=()=>{};
      return slabs;
    };
    layStone(road,'Lajes chanfradas da rua',[-2.8,2.8,-4.7,7.0],.026,4476,[.91,.61]);
    const curbs=K.group(0,0,0,0,ground);curbs.name='Meios-fios de cantaria';
    const edgeRng=K.rng(4478);
    for(const side of [-1,1]){
      const pieces=[];
      for(let i=0;i<26;i++){
        const step=11.7/26;
        const piece=stonePiece(.178,step-.019,edgeRng,.011).translate(side*2.853,.042,-4.7+(i+.5)*step);
        pieces.push([piece,[0xb0a698,0xa09588,0xc0b2a2][(i+(side>0?1:0))%3]]);
      }
      K.merge(pieces,stoneDetails,{parent:curbs,cast:false}).name=side<0?'Borda oeste de 26 pedras':'Borda leste de 26 pedras';
    }

    // Solo compactado das laterais e terreno irregular atrás do santuário.
    const dirtM=K.texMat(gravelTex,{color:0x756a59,relief:.18,roughness:.99});
    const surroundings=K.group(0,0,0,0,ground);surroundings.name='Terreno do entorno';
    const outside=(w,d,x,z,divisions,name)=>{
      const mesh=new T.PlaneGeometry(w,d,divisions,Math.round(divisions/2)).rotateX(-Math.PI/2);
      const p=mesh.attributes.position,uv=mesh.attributes.uv;
      for(let i=0;i<p.count;i++){
        const dx=p.getX(i),dz=p.getZ(i);
        const level=.14*Math.sin(dx*.27+dz*.21)+.08*Math.sin(dx*.16-dz*.40);
        const transition=Math.max(0,1-Math.max(Math.abs(dx)*2/w,Math.abs(dz)*2/d));
        p.setY(i,transition*level);
        uv.setXY(i,dx*.016,dz*.042);
      }
      mesh.computeVertexNormals();
      K.add(mesh,dirtM,x,-.028,z,{parent:surroundings,cast:false}).name=name;
    };
    outside(140,70,0,-45,40,'Encosta atrás do santuário');
    outside(40,25,-34.5,.6,18,'Solo da rua lateral oeste');
    outside(40,25,34.5,.6,18,'Solo da rua lateral leste');

    // ------------------------------------------------------------ céu de Kyoto
    {
      const sky=K.group();sky.name='Céu noturno de Kyoto';
      const stars=[[],[],[]],tints=[[],[],[]],rng=K.rng(4560);
      for(let i=0;i<420;i++){
        const a=R()*Math.PI*2,e=.12+R()*1.20,layer=i%19===0?2:i%4===0?1:0;
        stars[layer].push(Math.cos(a)*Math.cos(e)*150,20+Math.sin(e)*140,Math.sin(a)*Math.cos(e)*150-30);
        const k=.63+rng()*.37;
        const tint=i%5===0?[1.0,.85,.70]:i%3===0?[.68,.78,1.0]:[.85,.92,1];
        tints[layer].push(tint[0]*k,tint[1]*k,tint[2]*k);
      }
      stars.forEach((point,i)=>{
        const g=new T.BufferGeometry();
        g.setAttribute('position',new T.Float32BufferAttribute(point,3));
        g.setAttribute('color',new T.Float32BufferAttribute(tints[i],3));
        const mat=new T.PointsMaterial({color:0xffffff,vertexColors:true,map:K.radialTex,
          size:[1.40,2.1,3.15][i],sizeAttenuation:false,fog:false,depthWrite:false,
          transparent:true,opacity:[.66,.77,.91][i],toneMapped:false,blending:T.AdditiveBlending});
        const cloud=new T.Points(g,mat);cloud.name='Campo estelar '+(i+1);cloud.raycast=()=>{};
        sky.add(cloud);
      });
      const moonMap=K.canvasTex(256,128,(ctx,w,h)=>{
        const pixels=ctx.createImageData(w,h);
        const vector=(u,v)=>{
          const latitude=(.5-v)*Math.PI,a=u*Math.PI*2,s=Math.cos(latitude);
          return new T.Vector3(-Math.cos(a)*s,Math.sin(latitude),Math.sin(a)*s);
        };
        const rnd=K.rng(4561);
        const marks=[
          [.235,.523,.28,34],[.193,.356,.40,35],[.361,.42,.27,33],[.337,.61,.22,28],
          ...Array.from({length:19},()=>[.17+rnd()*.27,.14+rnd()*.67,.046+rnd()*.081,10+rnd()*20])
        ].map(([u,v,r,weight])=>({p:vector(u,v),r,weight}));
        const light=new T.Vector3(.37,-.082,.925).normalize();
        const p=new T.Vector3();
        const longitudes=Array.from({length:w},(_,i)=>{
          const a=i/w*Math.PI*2;return [-Math.cos(a),Math.sin(a)];
        });
        for(let j=0;j<h;j++)for(let i=0;i<w;i++){
          const latitude=(.5-j/h)*Math.PI,c=Math.cos(latitude);
          const [co,si]=longitudes[i],x=co*c,y=Math.sin(latitude),z=si*c;
          p.set(x,y,z);
          let gray=221+11*Math.sin(x*15+y*9)*Math.cos(y*18+z*12)
            +6*Math.sin(x*39-y*18)*Math.cos(z*44+y*30)
            +2.3*Math.sin(x*81+z*49)*Math.sin(y*91-z*64);
          for(const {p:c,r,weight} of marks){
            const d=(1-p.dot(c))/(r*r);
            gray-=weight*Math.exp(-d*1.68);
            gray+=weight*.26*Math.exp(-(((d-1.0)/.22)**2));
          }
          const lit=.18+.82*T.MathUtils.smoothstep(p.dot(light),-.13,.35);
          const offset=(i+j*w)*4;
          pixels.data.set([gray*lit,gray*.962*lit+2,gray*.833*lit+8,255],offset);
        }
        ctx.putImageData(pixels,0,0);
      });
      const moon=K.group(-55,62,-120,0,sky);moon.name='Lua com relevo e mares lunares';
      const mat=new T.MeshBasicMaterial({map:moonMap,color:0xfff4df,fog:false,toneMapped:false});
      K.add(new T.SphereGeometry(4,32,20),mat,0,0,0,{parent:moon,cast:false,recv:false}).name='Esfera lunar texturizada';
      const halo=K.halo(0,0,-.36,13.8,0xffdfae,.26,moon);
      halo.name='Halo atmosférico da lua';halo.material.fog=false;
      const outer=K.halo(0,0,-.68,21,0x697fa9,.11,moon);
      outer.name='Brilho azul externo';outer.material.fog=false;
    }

    // ------------------------------------------------------------ colinas de Higashiyama e o pagode iluminado ao fundo
    { const hillM = K.mat(0x121a1c, { roughness: 1 }), hill2 = K.mat(0x0d1416, { roughness: 1 });
      const mountains=K.group();mountains.name='Seis colinas de Higashiyama';
      const skyline=[[-50,-62,38,14],[-14,-70,44,20],[30,-66,40,17],[64,-58,34,12],[-80,-48,30,10],[8,-52,26,9]];
      skyline.forEach(([x,z,r,h],k)=>{
        const geo=new T.SphereGeometry(1,26,12,0,Math.PI*2,0,Math.PI/2);
        const p=geo.attributes.position;
        for(let i=0;i<p.count;i++){
          const a=p.getX(i),b=p.getY(i),c=p.getZ(i);
          const slope=1+.15*Math.sin(a*7+c*3+k)+.09*Math.cos(a*10-c*4+k*2)+.04*Math.cos(c*11+a*14);
          p.setXYZ(i,a*r,b*h*slope,c*r*.70);
        }
        geo.computeVertexNormals();
        K.add(geo,k%2?hillM:hill2,x,-.50,z,{parent:mountains,cast:false}).name='Colina com perfis irregulares '+(k+1);
      });
      const trees = []; for (let k = 0; k < 160; k++) { const x = -90 + R() * 180, z = -38 - R() * 30, d = Math.abs(z + 60); trees.push([x, Math.max(0, 9 - d * 0.25) * R() + 0.5, z, R() * 6, 1.4 + R() * 1.6]); }
      const hillForest=K.group();hillForest.name='Coníferas da encosta de Higashiyama';
      const silhouette=K.juntar([
        [new T.CylinderGeometry(.078,.135,3.63,5).translate(0,1.78,0),0x332e27],
        [distantCrown([[0,.48],[1.13,.65],[.70,1.28],[.85,1.31],[.47,1.91],[.67,1.99],
          [.38,2.54],[.47,2.65],[.19,3.38],[0,3.76]],6,2),0x1f352b]
      ]);
      plantBatches(silhouette,K.vcol({roughness:.94}),trees,'160 coníferas em silhuetas escalonadas',hillForest,31);
      // pagode de Yasaka, aceso, na encosta
      const pg = K.group(16, 4.5, -44);
      pg.name = 'Pagode de Yasaka na encosta';
      for(let i=0;i<5;i++){
        const width=5.2-i*.6,y=i*3.1;
        pagodaLevel(pg,i+1,width,y,1.96,false,true);
        for(const a of [-1,1])for(const b of [-1,1])
          K.halo(16+a*width*.65,4.5+y+2.03,-44+b*width*.65,.28,0xff9d4b,.74);
      }
      pagodaSpire(pg,15.1,1.19);
      K.halo(16, 10, -42, 9, 0xff7a30, 0.12);
      // bosque escuro em volta do templo (fecha o fundo)
      const fo = [], tr = []; for (let k = 0; k < 240; k++) { const x = -48 + R() * 96, z = -13 - R() * 28; if (Math.abs(x) < 14.5 && z > -27) continue; if (Math.abs(x) < 6 && z > -32) continue; const s = 1.2 + R() * 1.4; fo.push([x, 3.2 * s + R(), z, R() * 6, s * 1.6]); fo.push([x + (R() - 0.5) * 2, 4.4 * s, z + (R() - 0.5) * 2, R() * 6, s * 1.2]); tr.push([x, 0, z, 0, [s, s * 3, s]]); }
      const templeForest=K.group();templeForest.name='Bosque atrás do santuário';
      const crowns=distantCrown([[0,-.84],[.60,-.71],[.95,-.49],[.91,-.24],[.74,-.02],
        [.77,.17],[.46,.40],[.34,.67],[0,.92]],7,7);
      plantBatches(crowns,K.mat(0x223a30,{roughness:.93}),fo,'Copas sobrepostas do bosque',templeForest,26);
      const groveTrunk=distantCrown([[0,-.026],[.23,-.026],[.19,.10],[.126,.62],[.078,1.082],[0,1.082]],6,21);
      plantBatches(groveTrunk,K.mat(0x3c3029,{roughness:.94}),tr,'Troncos afilados do bosque',templeForest,26);
      // pátio do salão (plataforma de pedra) e caminho de lanternas de pedra
      const foot=K.group(0,0,-20.4);
      foot.name='Embasamento de cantaria do santuário';
      const coreMat=K.mat(0x433f3a,{roughness:.97});
      const faceMat=K.vcol({roughness:.90,emissive:0x433a30,emissiveIntensity:.19});
      K.add(MIRA_BEVELED_PANEL(T,25.86,1.041,14.86,.043),coreMat,0,.519,0,{parent:foot,cast:false})
        .name='Núcleo de apoio do salão';
      const face=[];
      for(const [yaw,width,depth] of [[0,26,15],[Math.PI,26,15],[Math.PI/2,15,26],[-Math.PI/2,15,26]]){
        const front=depth/2-.023;
        for(let row=0;row<3;row++){
          const y=[.141,.396,.662][row],height=[.245,.242,.244][row],step=[1.08,1.25,1.04][row];
          for(let left=-width/2,j=0;left<width/2-.018;j++){
            const right=Math.min(width/2,left+(j===0&&row===1?step*.52:step));
            if(right-left>.028){
              const tile=MIRA_BEVELED_PANEL(T,right-left-.014,height,.109,.017)
                .translate((left+right)*.5,y,front).rotateY(yaw);
              const tone=[0x776d63,0x71685c,0x847a6f,0x7b756b][(j+row*3)%4];
              face.push([tile,tone]);
            }
            left=right;
          }
        }
        for(const [y,h,depth,tint] of [[.811,.085,.138,0x817b71],[.901,.112,.162,0xa29b8e],
          [.992,.108,.170,0xa9a297]]){
          face.push([MIRA_BEVELED_PANEL(T,width+.015,h,depth,.026).translate(0,y,front).rotateY(yaw),tint]);
        }
      }
      K.merge(face,faceMat,{parent:foot,cast:false}).name='Três fiadas e capeamento do pátio';
      for (let k = 0; k < 2; k++) for (const s of [-1, 1]) toro(s * 3.0, -13.8 - k * 1.6, 1.05, 0.75);
      // lanterninhas subindo a encosta
      for (let k = 0; k < 24; k++) K.halo(-30 + k * 2.6 + R(), 1 + Math.sin(k * 0.4) * 2 + k * 0.25, -40 - R() * 4, 0.25, 0xffb050, 0.9);
    }

    // ------------------------------------------------------------ templo: portão (rōmon), muros e salão principal
    const giantLantern = (() => {
      // Fachada do salão principal com oito vãos e caixilhos de shōji.
      const hall=K.group(0,1.05,-21);
      hall.name='Salão principal do santuário';
      const hallFit={parent:hall,cast:false};
      const hallBoard=K.mat(0x5d3425,{roughness:.76,emissive:0x48291e,emissiveIntensity:.25});
      const hallTrim=K.vcol({roughness:.74,emissive:0x5f3326,emissiveIntensity:.27});
      const hallStone=K.vcol({roughness:.89,emissive:0x5b554e,emissiveIntensity:.18});
      const ricePaper=K.canvasTex(128,128,(g,w,h)=>{
        const amber=g.createLinearGradient(0,0,0,h);
        amber.addColorStop(0,'#fbd694');
        amber.addColorStop(.48,'#eab879');
        amber.addColorStop(1,'#ba7141');
        g.fillStyle=amber;g.fillRect(0,0,w,h);
        const rng=K.rng(547);
        for(let i=0;i<280;i++){
          g.fillStyle=i%3?'rgba(180,107,66,.16)':'rgba(255,226,176,.20)';
          g.fillRect(rng()*w,rng()*h,2+rng()*11,.5+rng()*1.2);
        }
      });
      const shoji=K.texMat(ricePaper,{roughness:.83,
        emissive:0xffae66,emissiveIntensity:.53});
      const panel=(w,h,d,chamfer,x,y,z)=>
        MIRA_BEVELED_PANEL(T,w,h,d,chamfer).translate(x,y,z);
      K.add(panel(21.86,5.38,8.57,.04,0,2.75,-.122),hallBoard,0,0,0,hallFit)
        .name='Corpo de madeira rebaixado em relação à fachada';
      const sill=[];
      for(let i=0;i<22;i++){
        const x=-10.47+i*.997;
        sill.push([panel(.981,.176,.585,.012,x,.102,4.493),i%4?0x81746a:0x8d8174]);
      }
      K.merge(sill,hallStone,hallFit).name='Vinte e duas pedras do embasamento do salão';
      const grid=[];
      for(const [y,h,d,c] of [[.256,.113,.489,0x613631],[.488,.322,.378,0x834532],
        [1.074,.137,.482,0x5b2d25],[3.805,.171,.527,0x65342b],
        [4.39,.920,.430,0x763d30],[4.934,.153,.645,0x884839],[5.143,.214,.615,0x5f352c]]){
        grid.push([panel(21.83,h,d,.030,0,y,4.46),c]);
      }
      for(let k=0;k<9;k++){
        const x=-10+k*2.5;
        grid.push([panel(.492,.104,.751,.019,x,4.83,4.684),0x8e5440]);
        grid.push([panel(.640,.130,.818,.025,x,5.046,4.712),0x62382f]);
      }
      K.merge(grid,hallTrim,hallFit).name='Frisos, soleiras e travessas da fachada';
      const capital=contour=>new T.LatheGeometry(contour.map(p=>new T.Vector2(...p)),18);
      const posts=[];
      for(let k=0;k<9;k++)posts.push([-10+k*2.5,0,4.694]);
      const postGeo=capital([[0,.185],[.215,.185],[.248,.226],[.242,.290],[.213,.341],
        [.203,.516],[.187,2.60],[.175,4.485],[.210,4.587],[.237,4.653],
        [.242,4.735],[.217,4.814],[.205,5.340],[0,5.34]]);
      K.inst(postGeo,verm,posts,hallFit).name='Nove pilares laqueados com anéis e capitéis';
      const foot=capital([[0,0],[.246,0],[.302,.026],[.301,.119],[.267,.168],
        [.241,.214],[0,.214]]);
      K.inst(foot,stoneL,posts,hallFit).name='Bases de pedra dos nove pilares';
      const bays=Array.from({length:8},(_,i)=>[(i-3.5)*2.5,2.518,4.385]);
      const lightPanel=panel(2.041,2.596,.021,.012,0,0,0);
      K.inst(lightPanel,shoji,bays,hallFit).name='Oito panos de papel iluminado nos vãos';
      const bayParts=[];
      for(const x of [-1.021,1.021]){
        bayParts.push([panel(.116,2.708,.179,.012,x,0,.128),0x7c3c27]);
      }
      for(const y of [-1.307,1.307]){
        bayParts.push([panel(2.111,.115,.178,.014,0,y,.128),0x7c3c27]);
      }
      for(const x of [-.680,-.340,0,.340,.680]){
        bayParts.push([new T.BoxGeometry(.044,2.562,.069).translate(x,0,.084),0x7d4b30]);
      }
      for(const y of [-.799,-.269,.269,.799]){
        bayParts.push([new T.BoxGeometry(2.020,.037,.060).translate(0,y,.094),0x9b6540]);
      }
      K.inst(K.juntar(bayParts),hallTrim,bays,hallFit).name='Caixilhos de madeira com vãos físicos no salão';
      roof(26,15,6.2,0,5.25,0,{parent:hall,name:'Telhado do salão principal',cast:false,detail:true});
      // Muros suji-bei com fileiras de pedra, faixas de cal e telhados.
      const wallTex=K.canvasTex(512,128,(g,w,h)=>{
        g.fillStyle='#b69b73';g.fillRect(0,0,w,h);
        K.grain(g,w,h,10);
        for(let i=0;i<4;i++){
          g.fillStyle='rgba(98,75,51,.17)';g.fillRect(i*128+123,0,8,h);
          g.fillStyle='rgba(239,203,141,.18)';g.fillRect(i*128+132,0,3,h);
        }
      },[2,1]);
      const wallPlaster=K.texMat(wallTex,{roughness:.89,relief:.24,
        emissive:0x826853,emissiveIntensity:.26});
      const lime=K.mat(0xffffff,{roughness:.86,emissive:0x987f66,emissiveIntensity:.26});
      const setRoof=(name,cx)=>{
        const wall=K.group(cx,0,-10.35);
        wall.name='Muro suji-bei '+name;
        const fit={parent:wall,cast:false};
        K.add(panel(10.357,2.362,.496,.034,0,1.206,0),wallPlaster,0,0,0,fit)
          .name='Núcleo de terra apiloada';
        const stripe=[];
        for(let i=0;i<5;i++)for(const z of [-.251,.251]){
          stripe.push([0,1.946-i*.337,z]);
        }
        const band=K.inst(panel(10.29,.066,.034,.012,0,0,0),lime,stripe,fit);
        band.name='Cinco faixas de cal em cada face';
        const color=new T.Color();
        const shades=[0xe9d6b9,0xdfcaaa,0xe7d1b2,0xe6cfaa,0xf0e0c4];
        stripe.forEach((_,i)=>band.setColorAt(i,color.set(shades[Math.floor(i/2)])));
        band.instanceColor.needsUpdate=true;
        const blocks=[];
        for(let row=0;row<2;row++)for(let k=0;k<13;k++){
          const x=(k-6)*.792;
          blocks.push([panel(.757,.134,.553,.023,x,.078+row*.141,0),
            [0x6f6e62,0x8a8070,0x7c7569,0x998875][(k+row*3)%4]]);
        }
        K.merge(blocks,hallStone,fit).name='Duas fiadas de pedra do rodapé';
        K.add(panel(10.74,.098,.856,.025,0,2.445,0),tileEdge,0,0,0,fit)
          .name='Madeiramento sob as telhas do muro';
        roof(10.8,1.0,.32,cx,2.45,-10.35,{cast:false,t:.06,up:.04,detail:true,
          name:'Telhado '+name+' do muro suji-bei'});
      };
      setRoof('oeste',-9.4);setRoof('leste',9.4);
      // Pilares, travessas e nichos vazados do piso inferior do rōmon.
      const gx=0,gz=-11.7,gy=1.05,gate=K.group(gx,gy,gz);
      gate.name='Portão rōmon';
      const gateFit={parent:gate,cast:false};
      const redWood=K.vcol({roughness:.69,emissive:0x6f3023,emissiveIntensity:.27});
      const baseStone=K.mat(0x9a8978,{roughness:.86,emissive:0x696156,emissiveIntensity:.26});
      const colPosts=[];
      for(const x of [-3.6,-1.2,1.2,3.6])for(const z of [-1.3,1.3])colPosts.push([x,0,z]);
      const pier=capital([[0,0],[.343,0],[.356,.036],[.355,.131],[.330,.168],
        [.306,.197],[.304,.270],[.278,.298],[0,.298]]);
      K.inst(pier,baseStone,colPosts,gateFit).name='Oito bases torneadas dos pilares do rōmon';
      const colGeo=capital([[0,.221],[.240,.221],[.258,.267],[.261,.316],
        [.254,.429],[.237,.515],[.225,2.751],[.232,3.363],[.247,3.461],
        [.261,3.502],[.254,3.583],[.240,3.658],[.229,4.170],[0,4.170]]);
      K.inst(colGeo,verm,colPosts,gateFit).name='Oito pilares de madeira laqueada do rōmon';
      const collar=capital([[.232,.317],[.248,.317],[.264,.326],[.264,.353],[.255,.364],[.232,.364],[.232,.317]]);
      K.inst(collar,vermD,colPosts,gateFit).name='Anéis em torno do pé dos pilares';
      const crossed=[];
      for(const z of [-1.3,1.3]){
        crossed.push([panel(7.772,.311,.335,.024,0,3.682,z),0xa44b32],
          [panel(7.779,.118,.388,.024,0,3.920,z),0x744435]);
        for(const x of [-2.4,2.4]){
          crossed.push([panel(2.388,.167,.310,.018,x,2.912,z),0x8a3727]);
        }
        for(const x of [-3.6,-1.2,1.2,3.6]){
          crossed.push([panel(.458,.133,.480,.023,x,3.387,z),0x9d4933],
            [panel(.518,.096,.536,.016,x,3.505,z),0x744136]);
        }
        for(const x of [-3.88,3.88]){
          crossed.push([panel(.149,.218,.377,.028,x,3.682,z),0x713a2e],
            [new T.CylinderGeometry(.067,.067,.017,10).rotateZ(Math.PI/2).translate(x*1.025,3.682,z),0xbd9261]);
        }
      }
      K.merge(crossed,redWood,gateFit).name='Travessas encaixadas com blocos e ferragens';
      const wingGrid=[];
      for(const ax of [-.584,-.389,-.195,0,.195,.389,.584]){
        wingGrid.push([new T.BoxGeometry(.037,1.028,.085).translate(ax,0,0),0x614432]);
      }
      for(const ay of [-.493,-.327,-.164,0,.164,.327,.493]){
        wingGrid.push([new T.BoxGeometry(1.185,.039,.083).translate(0,ay,.012),0x8d6543]);
      }
      const woodGrid=K.juntar(wingGrid);
      const sidePaper=K.texMat(ricePaper,{roughness:.80,emissive:0xffae65,emissiveIntensity:.43});
      for(const s of [-1,1]){
        const alcove=K.group(s*2.4,0,0,0,gate);
        alcove.name=s<0?'Vão oeste de cal e shōji':'Vão leste de cal e shōji';
        const inBay={parent:alcove,cast:false};
        for(const [x,w,y,h] of [[0,2.198,.754,1.494],[0,2.198,2.704,.393],
          [-.854,.483,2,.977],[.854,.483,2,.977]]){
          K.add(panel(w,h,.189,.013,x,y,0),plaster,0,0,0,inBay).name='Painel de cal junto ao vão vazado';
        }
        K.add(panel(1.023,1.08,.021,.009,0,2.004,-.071),sidePaper,0,0,0,inBay)
          .name='Papel iluminado no fundo do vão lateral';
        K.add(woodGrid,hallTrim,0,2.008,.058,inBay).name='Treliça quadrada do nicho';
        const guardBase=K.add(panel(1.116,.069,.554,.018,0,.039,.467),baseStone,0,0,0,inBay);
        guardBase.name='Laje sob o guardião do nicho';
        const niche=K.group(0,0,.42,0,alcove);
        niche.name=s<0?'Nicho oeste dos guardiões':'Nicho leste dos guardiões';
        shrineStatue(niche,s,false);
        const nicheWood=[];
        for(const side of [-1,1]){
          nicheWood.push([panel(.079,1.747,.091,.010,side*.437,.904,.130),0x674438],
            [panel(.135,.107,.136,.012,side*.434,.137,.13),0xa14a32],
            [panel(.126,.087,.138,.015,side*.438,1.704,.128),0x8d513d]);
        }
        nicheWood.push([panel(.999,.091,.124,.012,0,1.788,.131),0x915434]);
        K.merge(nicheWood,redWood,{parent:niche,cast:false}).name='Moldura de madeira do guardião';
      }
      // Passagem pela base do rōmon e lanternas sob as vigas.
      const passage=K.group(0,0,0,0,gate);
      passage.name='Passagem aberta do rōmon';
      const threshold={parent:passage,cast:false};
      K.add(panel(7.852,.138,3.325,.024,0,-.086,.053),baseStone,0,0,0,threshold)
        .name='Plataforma de granito entre os dois pátios';
      const paving=[];
      for(let x=0;x<6;x++)for(let z=0;z<5;z++){
        paving.push([panel(.372,.037,.647,.013,(x-2.5)*.382,.006,(z-2)*.655+.052),
          [0x8b7c70,0x7e756c,0x928376,0x82796f][(x+z*3)%4]]);
      }
      K.merge(paving,hallStone,threshold).name='Trinta lajes com juntas na passagem';
      const ceiling=[];
      for(let k=0;k<9;k++){
        ceiling.push([panel(2.286,.093,.129,.016,0,3.342,(k-4)*.310),0x7c4e3b]);
      }
      for(const z of [-1.37,-.78,0,1.32]){
        ceiling.push([panel(2.264,.184,.244,.024,0,3.181,z),0x6e4135]);
      }
      for(const x of [-1.137,1.137]){
        ceiling.push([panel(.121,.185,3.106,.019,x,3.172,.005),0x84523d]);
      }
      K.merge(ceiling,redWood,threshold).name='Vigas curtas sob o vão central';
      const hanging=new T.CylinderGeometry(.068,.085,.226,12);
      const lampInsert=K.mat(0xffcc87,{roughness:.71,emissive:0xff954c,emissiveIntensity:.76});
      const bronzeWork=K.vcol({roughness:.54,metalness:.40,
        emissive:0xa06645,emissiveIntensity:.26});
      const fittings=[
        [capital([[0,-.142],[.082,-.142],[.097,-.124],[.093,-.086],[0,-.086]]),0x8d664c],
        [capital([[0,.093],[.094,.093],[.102,.121],[.086,.137],[.037,.171],[0,.172]]),0x9d7456],
        [new T.TorusGeometry(.035,.007,5,14).translate(0,.185,0),0xa7835f],
        [new T.CylinderGeometry(.012,.014,.224,8).translate(0,.314,0),0x886445],
      ];
      for(let k=0;k<6;k++){
        const a=k*Math.PI/3,x=Math.cos(a),z=Math.sin(a);
        fittings.push([kyotoRod([x*.088,-.106,z*.088],[x*.076,.106,z*.076],.007,.006,6),0x926f55]);
      }
      const chassis=K.juntar(fittings);
      for(const [i,x] of [-.909,.909].entries()){
        const lamp=K.group(x,2.681,-.78,0,passage);
        lamp.name='Lanterna interna do rōmon '+(i+1);
        K.add(chassis,bronzeWork,0,0,0,{parent:lamp,cast:false}).name='Armação com seis barras e olhal';
        K.add(hanging,lampInsert,0,0,0,{parent:lamp,cast:false}).name='Difusor âmbar dentro da armação';
        K.halo(0,0,.028,.77,0xff995e,.29,lamp).name='Halo baixo da lanterna de passagem';
        K.pool(x,gz-.56,1.13,0xff974d,.40,gy+.038).name='Luz âmbar sobre as lajes da passagem';
      }
      roof(10,4.8,1.3,0,4.0,0,{parent:gate,cast:false,up:.35,detail:true,name:'Telhado inferior do rōmon'});
      K.add(panel(6.162,2.170,2.328,.030,0,5.398,0),verm,0,0,0,gateFit)
        .name='Segundo pavimento laqueado';
      K.add(panel(6.574,.098,2.782,.025,0,4.448,0),vermD,0,0,0,gateFit)
        .name='Plataforma com quinas chanfradas do segundo pavimento';
      const upperScreens=K.group(0,5.48,1.238,0,gate);
      upperScreens.name='Caixilhos e travessas do rōmon';
      const amberPaper=K.mat(0xa66f3d,{roughness:.78,emissive:0xffa452,emissiveIntensity:.60});
      const screenFrame=K.mat(0x652a1b,{roughness:.72});
      K.box(5.76,1.30,.12,vermD,0,0,-.063,{parent:upperScreens,cast:false});
      for(let i=0;i<8;i++){
        const x=(i-3.5)*.66;
        K.box(.53,.91,.048,amberPaper,x,0,0,{parent:upperScreens,cast:false});
        for(const dx of [-.276,-.083,.083,.276])
          K.box(.046,1.0,.064,screenFrame,x+dx,0,.029,{parent:upperScreens,cast:false});
        for(const yy of [-.462,-.153,.153,.462])
          K.box(.55,.049,.065,screenFrame,x,yy,.041,{parent:upperScreens,cast:false});
      }
      const brackets=[];
      for(const x of [-2.66,-1.32,0,1.32,2.66])for(const z of [-1.15,1.15]){
        brackets.push([new T.BoxGeometry(.32,.11,.37).translate(x,6.22,z),0x632c21]);
        brackets.push([new T.BoxGeometry(.48,.093,.43).translate(x,6.33,z),0x86402c]);
        brackets.push([new T.BoxGeometry(.67,.085,.46).translate(x,6.43,z),0x623c2c]);
      }
      K.merge(brackets,tileTrim,{parent:gate,cast:false}).name='Mãos francesas do rōmon';
      const walk=K.group(0,0,0,0,gate);
      walk.name='Guarda-corpo torneado da varanda do rōmon';
      const porch={parent:walk,cast:false};
      const banister=capital([[0,-.004],[.033,-.004],[.039,.011],[.031,.046],
        [.027,.093],[.022,.198],[.030,.288],[.025,.365],[.032,.423],[0,.423]]);
      const balusters=[];
      for(const z of [-1.46,1.46])for(let i=0;i<25;i++)balusters.push([-3.12+i*.26,4.453,z]);
      K.inst(banister,verm,balusters,porch).name='Cinquenta balaústres de madeira da varanda';
      const caps=[];
      for(const z of [-1.46,1.46]){
        caps.push([panel(6.574,.059,.116,.014,0,4.443,z),0x823c2c],
          [panel(6.696,.069,.123,.018,0,4.864,z),0xac533c]);
        for(const x of [-3.305,3.305]){
          caps.push([panel(.135,.478,.142,.021,x,4.641,z),0x914432],
            [capital([[0,0],[.067,0],[.076,.019],[.063,.042],[.029,.056],[0,.064]])
              .translate(x,4.878,z),0xb48a65]);
        }
      }
      K.merge(caps,redWood,porch).name='Travessas e quatro postes com remates de metal';
      roof(9, 5.2, 2.0, 0, 6.4, 0, { parent: gate, cast: false, up: 0.45, detail: true, name: 'Telhado superior do rōmon' });
      const lotus=[];
      const oldBrass=K.vcol({roughness:.43,metalness:.48,emissive:0x69432a,emissiveIntensity:.17});
      for(const s of [-1,1])for(const [x,y,z,scale] of [[4.55,6.85,2.6,1],[4.9,4.35,2.4,.83]]){
        const stamp=geo=>geo.scale(scale,scale,scale).translate(s*x,y,z);
        lotus.push([stamp(capital([[0,-.13],[.067,-.13],[.073,-.097],[.106,-.078],[.114,-.05],
          [.091,-.032],[.069,.014],[.048,.048],[.029,.083],[.018,.104],[0,.137]])),0xb58658]);
        for(let i=0;i<8;i++){
          const petal=new T.SphereGeometry(1,7,4).scale(.035,.016,.069)
            .rotateX(-.48).translate(0,-.014,.049).rotateY(i*Math.PI/4);
          lotus.push([stamp(petal),i%2?0xbd945f:0xd9ae72]);
        }
      }
      K.merge(lotus,oldBrass,{parent:gate,cast:false}).name='Quatro remates de lótus do rōmon';
      // placa do portão
      K.add(MIRA_BEVELED_PANEL(T,.86,1.36,.075,.052),screenFrame,0,5.6,1.344,{parent:gate,cast:false});
      K.add(new T.PlaneGeometry(0.77, 1.25), K.texMat(kanjiTex('祇園', { bg: '#1a1a1a', color: '#e8c060', border: '#c9a040' }), { emissive: 0x332200, emissiveIntensity: 0.6 }), 0, 5.6, 1.386, { parent: gate, cast: false }).name='Placa emoldurada do rōmon';
      // Chōchin de escala monumental com suspensão articulada.
      const pivot=K.group(0,3.560,1.196,0,gate);
      pivot.name='Pivô da lanterna gigante';
      const lg=K.group(0,-1.110,0,Math.PI*.5,pivot);
      lg.name='Lanterna gigante do rōmon';
      const largeMap=paperLanternMap(768,384,['#663229','#c24c34','#e37650'],
        [{text:'祭',u:.28},{text:'灯',u:.78}],812);
      const largePaper=illuminatedPaper(largeMap,0xff995e,.92);
      K.add(ribbedShell(1.80,.901,.553,24,42,3),largePaper,0,0,0,{parent:lg,cast:false}).name='Papel com vinte e quatro nervuras';
      const boss=K.mat(0x4d2b22,{roughness:.57,metalness:.16});
      for(const s of [-1,1]){
        K.cyl(.557,.591,.142,boss,0,s*.948,0,{parent:lg,cast:false},28);
        for(const y of [.887,.973,1.004])
          K.torus(.582-(y===.887?.026:0),.015,brass,0,s*y,0,{parent:lg,cast:false,rx:Math.PI/2},5,32);
        for(let k=0;k<16;k++){
          const a=k*Math.PI/8;
          K.sphere(.017,brass,Math.sin(a)*.588,s*.949,Math.cos(a)*.588,{parent:lg,cast:false},7,5);
        }
      }
      const hoop=K.torus(.103,.013,iron,0,-.047,0,{parent:pivot,cast:false},8,20);
      hoop.name='Olhal de suspensão da lanterna gigante';
      K.add(MIRA_BEVELED_PANEL(T,.540,.085,.256,.018),iron,0,3.527,1.285,{parent:gate,cast:false});
      for(const x of [-.144,.144]){
        K.add(kyotoRod([x,1.021,0],[x*.42,1.080,0],.019,.013,9),iron,0,0,0,{parent:lg,cast:false});
      }
      K.halo(0,.036,.213,1.84,0xff6d37,.16,lg);
      return pivot;
    })();
    K.tick((dt, t) => { giantLantern.rotation.z = Math.sin(t * 0.9) * 0.02; });

    // ------------------------------------------------------------ terraço do santuário (nível 1) e escadaria
    const TY = 1.05;
    { const ishiTex = K.canvasTex(512, 128, (g, w, h) => { g.fillStyle = '#3a3630'; g.fillRect(0, 0, w, h); for (let k = 0; k < 70; k++) { const x = R() * w, y = R() * h, rw = 30 + R() * 40, rh = 22 + R() * 26, v = 90 + R() * 50; g.fillStyle = `rgb(${v},${v - 3},${v - 10})`; g.beginPath(); g.ellipse(x, y, rw / 2, rh / 2, R(), 0, 7); g.fill(); } K.grain(g, w, h, 16); }, [4, 1]);
      const terTex = K.canvasTex(512, 256, (g, w, h) => { g.fillStyle = '#4a463e'; g.fillRect(0, 0, w, h); const s = 64; for (let i = 0; i < w / s; i++) for (let j = 0; j < h / s; j++) { const v = 104 + R() * 26; g.fillStyle = `rgb(${v},${v - 4},${v - 12})`; g.fillRect(i * s + 2, j * s + 2, s - 4, s - 4); } K.grain(g, w, h, 12); }, [4.5, 1]);
      const terrace=K.group(0,0,0);
      terrace.name='Terraço de pedra do santuário';
      const platformStone=K.texMat(ishiTex,{roughness:.93,relief:.20});
      const paving=K.texMat(terTex,{roughness:.77,relief:.26});
      const surface=(x0,x1,z0,z1,name,seed)=>{
        K.floor(x0,z0,x1,z1,paving,{parent:terrace,y:TY+.005}).name='Base nivelada do terraço '+name;
        layStone(terrace,'Pedras do terraço '+name,[x0,x1,z0,z1],TY+.027,seed,[.78,.66]);
      };
      for(const side of [-1,1]){
        const a=side<0?-9:1.7,b=side<0?-1.7:9;
        K.box(b-a,TY,3.8,platformStone,(a+b)/2,TY/2,-8.1,{parent:terrace,cast:false});
        surface(a,b,-10,-6.2,side<0?'oeste':'leste',side<0?4481:4482);
      }
      K.box(3.4,TY,3.1,platformStone,0,TY/2,-8.45,{parent:terrace,cast:false});
      surface(-1.7,1.7,-10,-6.9,'central',4483);
      K.col(-9,-10,9,-6.2,0);
      const retaining=[];
      for(const side of [-1,1]){
        for(let row=0;row<3;row++)for(let i=0;i<10;i++){
          const x=side*(2.055+i*.727);
          retaining.push([MIRA_BEVELED_PANEL(T,.708,.310,.114,.022).translate(x,.181+row*.320,-6.19),
            [0x78736a,0x888075,0x6b665f,0x928578][(row+i*3)%4]]);
        }
        retaining.push([MIRA_BEVELED_PANEL(T,7.28,.077,.210,.028).translate(side*5.35,TY-.043,-6.213),0xaaa08e]);
        for(const y of [.244,.562,.882])
          retaining.push([MIRA_BEVELED_PANEL(T,.137,.292,.73,.021).translate(side*1.71,y,-6.55),0x8e8577]);
      }
      K.merge(retaining,stoneDetails,{parent:terrace,cast:false}).name='Cantaria do muro de contenção';
      const stair=K.group(0,0,0);
      stair.name='Escadaria de pedra do santuário';
      stair.userData.noCol=true;
      const stride=.30, stepCount=9, low=-4.2;
      for(let i=0;i<stepCount;i++){
        const b=K.group(0,0,low-(i+.5)*stride,0,stair);
        b.name='Degrau de granito '+(i+1);
        const rise=(i+.5)*TY/stepCount;
        K.add(MIRA_BEVELED_PANEL(T,3.39,rise,stride-.004,.019),granite,0,rise/2,0,{parent:b,cast:false});
        const seam=[];
        for(const x of [-1.34,1.34])seam.push([new T.BoxGeometry(.009,.002,.240)
          .translate(x+((i%3)-1)*.091,rise+.001,0),0x746d62]);
        K.merge(seam,stoneDetails,{parent:b,cast:false});
      }
      for(const side of [-1,1]){
        const cheek=K.group(side*1.86,0,-6.9,0,stair);
        cheek.name=side<0?'Guia de pedra oeste':'Guia de pedra leste';
        const contour=[[0,0],[2.69,0],[2.69,.11],[2.42,.14],[.16,1.05],[0,1.06]];
        K.add(carvedProfile(contour,.292,.013).rotateY(-Math.PI/2),granite,0,0,0,{parent:cheek,cast:false});
        K.add(kyotoRod([0,1.053,.07],[0,.112,2.66],.078,.051,7),stoneL,0,0,0,{parent:cheek,cast:false});
      }
      K.col(-2.0,-6.2,2.0,-4.62,0);
      for(const side of [-1,1]){
        const fence=K.group(side*5.45,TY,-6.3,0,terrace);
        fence.name=side<0?'Cerca tamagaki oeste':'Cerca tamagaki leste';
        const shapes=[];
        for(let i=0;i<9;i++){
          const x=(i-4)*.845;
          shapes.push([MIRA_BEVELED_PANEL(T,.122,.58,.137,.017).translate(x,.292,0),0xab3e2b]);
          shapes.push([MIRA_BEVELED_PANEL(T,.152,.060,.162,.016).translate(x,.598,0),0x613028]);
          shapes.push([new T.BoxGeometry(.129,.063,.14).translate(x,.09,0),0x75342a]);
        }
        for(const [y,h,d] of [[.295,.074,.086],[.515,.092,.112]])
          shapes.push([MIRA_BEVELED_PANEL(T,6.91,h,d,.018).translate(0,y,-.007),0x983627]);
        K.merge(shapes,tileTrim,{parent:fence,cast:false});
      }
      const sacred=K.group(0,TY,-6.35);
      sacred.name='Shimenawa do santuário';
      const anchor=(u)=>new T.Vector3(-1.85+3.7*u,2.3-Math.sin(u*Math.PI)*.35,0);
      for(const s of [-1,1]){
        K.cyl(.072,.093,2.44,woodD,s*1.85,1.22,0,{parent:sacred,cast:false},10);
        K.cyl(.118,.124,.09,lac,s*1.85,2.43,0,{parent:sacred,cast:false},11);
        for(const y of [2.23,2.29,2.345])
          K.torus(.079,.014,rope,s*1.85,y,0,{parent:sacred,cast:false,rx:Math.PI/2},5,14);
      }
      const threads=[];
      for(let p=0;p<3;p++){
        const path=Array.from({length:75},(_,i)=>{
          const u=i/74, at=anchor(u), spin=u*Math.PI*26+p*Math.PI*2/3;
          return [at.x,at.y+.042*Math.cos(spin),at.z+.042*Math.sin(spin)];
        });
        threads.push([kyotoTube(path,.032,88,6),[0xc4af84,0xb49b72,0xcbb18a][p]]);
      }
      K.merge(threads,K.vcol({roughness:.99}),{parent:sacred,cast:false}).name='Três fios entrançados de palha';
      const paperMat=K.mat(0xe7dec9,{roughness:.925,side:T.DoubleSide,emissive:0x43382c,emissiveIntensity:.23});
      const shide=carvedProfile([[-.047,.018],[.026,.024],[.020,-.052],[.084,-.050],[.081,-.164],
        [.018,-.160],[.011,-.281],[-.065,-.306],[-.075,-.208],[-.014,-.184],[-.011,-.093],[-.051,-.092]],.006,.002);
      for(let i=0;i<5;i++){
        const a=anchor((i+.5)/5);
        const strip=K.group(a.x,a.y-.042,.035,(i%2-.5)*.25,sacred);
        strip.name='Papel ritual shide '+(i+1);
        K.add(shide,paperMat,0,-.025,0,{parent:strip,cast:false,rz:.10+(i%2-.5)*.17});
      }
      for (const side of [-1,1]) {
        const base=K.group(side*2.6,TY,-6.75,-side*.3);
        shrineStatue(base,side,true);
        K.colR(side*2.6,-6.75,.45,1);
      }
      const donation=K.group(0,TY,-9.05);
      donation.name='Caixa de oferendas saisen-bako';
      const chestWood=K.mat(0x765037,{roughness:.83});
      const bin=(w,h,d,mat,x,y,z)=>K.add(MIRA_BEVELED_PANEL(T,w,h,d,.018),mat,x,y,z,{parent:donation,cast:false});
      bin(1.92,.092,.73,woodD,0,.071,0);
      bin(1.90,.602,.066,chestWood,0,.357,-.331);
      bin(1.90,.602,.066,chestWood,0,.357,.331);
      for(const side of [-1,1]){
        bin(.085,.608,.690,chestWood,side*.929,.357,0);
        for(const z of [-.312,.312])bin(.105,.618,.093,woodD,side*.895,.355,z);
        bin(1.99,.096,.086,woodL,0,.681,side*.322);
      }
      const grid=[];
      for(let i=0;i<12;i++){
        const x=(i-5.5)*.154;
        grid.push([MIRA_BEVELED_PANEL(T,.079,.047,.625,.012).rotateX(.29).translate(x,.715,0),
          i%3===0?0x916c45:0x9d7952]);
      }
      K.merge(grid,K.vcol({roughness:.81}),{parent:donation,cast:false}).name='Grelha de doze ripas inclinadas';
      for(const x of [-.71,.71])for(const y of [.21,.48])
        K.cyl(.017,.017,.017,brass,x,y,.374,{parent:donation,cast:false,rx:Math.PI/2},9);
      bin(1.0,.325,.025,woodD,0,.398,.377);
      K.add(new T.PlaneGeometry(.932,.292),K.texMat(kanjiTex('奉納',{
        horiz:true,w:256,h:96,bg:'#251911',color:'#debb73',size:73
      })),0,.398,.394,{parent:donation,cast:false});
      K.col(-1.05,-9.45,1.05,-8.65,1);
      const bells=K.group(0,TY,-9.6);
      bells.name='Pórtico dos sinos de oração';
      K.add(MIRA_BEVELED_PANEL(T,2.46,.16,.21,.018),woodD,0,3.385,0,{parent:bells,cast:false});
      for(const s of [-1,1]){
        K.add(MIRA_BEVELED_PANEL(T,.112,3.36,.108,.014),vermD,s*1.12,1.68,0,{parent:bells,cast:false});
        K.cyl(.098,.110,.16,granite,s*1.12,.09,0,{parent:bells,cast:false},10);
        K.add(kyotoRod([s*.824,3.38,0],[s*1.12,2.99,0],.041,.049,6),woodL,0,0,0,{parent:bells,cast:false});
        const suzu=K.group(s*.55,3.309,0,0,bells);
        suzu.name=s<0?'Sino suzu oeste':'Sino suzu leste';
        K.torus(.038,.010,brass,0,-.028,0,{parent:suzu,cast:false},6,18);
        const profile=[[.023,-.066],[.082,-.088],[.112,-.124],[.111,-.173],[.113,-.195],
          [.139,-.194],[.143,-.173],[.126,-.114],[.085,-.067],[.024,-.044]];
        K.lathe(profile,brass,0,0,0,{parent:suzu,cast:false},30);
        K.cyl(.007,.007,.132,iron,0,-.127,0,{parent:suzu,cast:false},9);
        K.sphere(.018,brass,0,-.188,0,{parent:suzu,cast:false},10,7);
        const cords=[];
        const col=[0xa13e31,0xe4d8bc,0x59467d];
        for(let i=0;i<3;i++){
          const points=Array.from({length:100},(_,j)=>{
            const u=j/99,phase=u*Math.PI*32+i*Math.PI*2/3;
            return [.025*Math.sin(phase),-.182-u*2.38,.025*Math.cos(phase)];
          });
          cords.push([kyotoTube(points,.015,106,5),col[i]]);
        }
        K.merge(cords,K.vcol({roughness:.98}),{parent:suzu,cast:false}).name='Corda trançada de oração';
        K.lathe([[.032,-.13],[.041,-.098],[.035,-.034],[.024,.02]],rope,0,-2.56,0,{parent:suzu,cast:false},13);
      }
      const burner=K.group(-3.9,TY,-8.8);
      burner.name='Incensário de bronze do santuário';
      const patina=K.mat(0x546251,{roughness:.66,metalness:.52});
      const castBronze=K.mat(0x83744e,{roughness:.49,metalness:.64});
      const bowl=[[0,.275],[.33,.275],[.43,.35],[.533,.550],[.572,.713],[.537,.771],
        [.505,.773],[.501,.712],[.453,.551],[.358,.404],[0,.392]];
      K.lathe(bowl,patina,0,0,0,{parent:burner,cast:false},36).name='Cuba de bronze vazada';
      K.cyl(.495,.442,.021,K.mat(0x4b453e,{roughness:1}),0,.619,0,{parent:burner,cast:false},32);
      K.torus(.545,.026,castBronze,0,.749,0,{parent:burner,cast:false,rx:Math.PI/2},6,40);
      for(let i=0;i<3;i++){
        const a=i*Math.PI*2/3+.4,x=Math.sin(a),z=Math.cos(a);
        K.add(kyotoTube([[x*.37,.35,z*.37],[x*.41,.22,z*.41],[x*.41,.093,z*.41],[x*.49,.04,z*.49]],.063,16),
          patina,0,0,0,{parent:burner,cast:false});
        K.add(carvedOval([.066,.038,.074],[x*.486,.041,z*.486]),castBronze,0,0,0,{parent:burner,cast:false});
      }
      for(const side of [-1,1])
        K.torus(.112,.025,castBronze,side*.548,.602,0,{parent:burner,cast:false,ry:Math.PI/2},7,19);
      const sticks=[];
      for(let i=0;i<13;i++){
        const a=i*2.4,r=.068+.025*i;
        const low=[Math.sin(a)*r,.617,Math.cos(a)*r],
          top=[low[0]+.028*Math.sin(a),.82+.04*Math.sin(i*1.7),low[2]+.033*Math.cos(a)];
        sticks.push([kyotoRod(low,top,.006,.005,7),i%2?0x783532:0x593036]);
        sticks.push([new T.SphereGeometry(.006,7,5).translate(...top),0xc97538]);
      }
      K.merge(sticks,K.vcol({roughness:.81}),{parent:burner,cast:false}).name='Treze varetas no leito de cinzas';
      for(const a of [-1,1])for(const b of [-1,1])
        K.cyl(.026,.038,.64,castBronze,a*.378,1.05,b*.362,{parent:burner,cast:false},8);
      const lid=K.group(0,1.367,0,0,burner);
      lid.name='Cobertura ventilada do incensário';
      K.add(MIRA_BEVELED_PANEL(T,.91,.067,.91,.022),patina,0,0,0,{parent:lid,cast:false});
      const lidGeo=new T.LatheGeometry([[.646,0],[.517,.093],[.330,.173],[.118,.302],[.071,.323]]
        .map(p=>new T.Vector2(...p)),4).rotateY(Math.PI/4);
      K.add(lidGeo,patina,0,.029,0,{parent:lid,cast:false});
      K.lathe([[.067,.356],[.109,.355],[.096,.392],[.061,.414],[.041,.432]],castBronze,0,0,0,{parent:lid,cast:false},14);
      K.sphere(.044,castBronze,0,.471,0,{parent:lid,cast:false},13,9);
      const smoke=K.particles({modo:'sobe',parent:burner,x0:.46,x1:.71,y0:1.33,y1:2.92,z0:.14,z1:.26,
        n:28,cor:[0xb6aca0,0x8b8a85,0x949391],tam:.19,vel:.48,balanco:.136,op:.19});
      smoke.name='Fumaça junto ao beiral do incensário';
      K.pool(-3.9,-8.8,.8,0xff7030,.23,TY+.021);
      K.halo(-3.9,TY+.95,-8.8,.4,0xff6020,.38);
      K.colR(-3.9,-8.8,.55,1);
      for(const s of [-1,1]){
        toro(s*8.3,-6.8,TY,.85,false);
        K.colR(s*8.3,-6.8,.35,1);
      }
      for(const s of [-1,1]){
        const stack=K.group(s*6.0,0,-5.5);
        stack.name=s<0?'Pilha oeste de barris de saquê':'Pilha leste de barris de saquê';
        const straw=K.canvasTex(256,128,(ctx,w,h)=>{
          const rng=K.rng(601+s);
          ctx.fillStyle='#b39361';ctx.fillRect(0,0,w,h);
          for(let i=0;i<620;i++){
            const x=rng()*w,y=rng()*h;
            ctx.strokeStyle=i%2?'rgba(230,214,165,.29)':'rgba(77,57,29,.23)';
            ctx.lineWidth=.5+rng();
            ctx.beginPath();ctx.moveTo(x,y);ctx.lineTo(x+(i%2?1:-1)*5,y+8+rng()*23);ctx.stroke();
          }
        },[2,1]);
        const strawMat=K.texMat(straw,{roughness:.92,relief:.35});
        const mark=K.texMat(kanjiTex(s>0?'月桂':'白鶴',{w:128,h:128,horiz:true,bg:'#ded1ae',
          color:s>0?'#a1382d':'#334d6c',border:'#6a552e',size:43}),{roughness:.86});
        const profile=[[.195,-.217],[.213,-.198],[.230,-.121],[.239,0],[.230,.121],[.213,.198],[.195,.217]];
        const body=new T.LatheGeometry(profile.map(p=>new T.Vector2(...p)),20).rotateX(Math.PI/2);
        const hoops=[];
        for(const [z,r] of [[-.217,.196],[-.184,.218],[-.096,.235],[0,.239],[.096,.235],[.184,.218],[.217,.196]])
          hoops.push([new T.TorusGeometry(r,.010,5,20).translate(0,0,z),Math.abs(z)>.19?0x564737:0x9e845a]);
        const hoopGeo=K.juntar(hoops),bo=K.vcol({roughness:.94});
        for(let row=0;row<3;row++)for(let i=0;i<4-row;i++){
          const x=(i-(3-row)/2)*.496;
          const barrel=K.group(x,.343+row*.412,0,0,stack);
          barrel.name='Barril komodaru '+(row*(9-row)/2+i+1);
          K.add(body,strawMat,0,0,0,{parent:barrel,cast:false});
          K.add(hoopGeo,bo,0,0,0,{parent:barrel,cast:false});
          for(const z of [-.213,.213])
            K.cyl(.198,.198,.025,rope,0,0,z,{parent:barrel,cast:false,rx:Math.PI/2},22);
          K.add(new T.CircleGeometry(.168,25),mark,0,0,.228,{parent:barrel,cast:false});
        }
        K.add(MIRA_BEVELED_PANEL(T,2.14,.087,.59,.021),woodD,0,.042,0,{parent:stack,cast:false});
        K.col(s*6.0-1.05,-5.85,s*6.0+1.05,-5.15);
      }
      // vagas no terraço
      [[-1.0, -8.0], [1.0, -8.0]].forEach(([x, z]) => K.slot(x, z, 0, -9.1, 'talk', 1));
      [[-5.4, -6.7], [-4.0, -6.7], [4.2, -6.7], [5.6, -6.7]].forEach(([x, z]) => K.slot(x, z, x * 0.6, 2, 'view', 1));
      K.slot(-2.8, -8.2, -3.9, -8.8, 'talk', 1); K.slot(-4.9, -8.0, -3.9, -8.8, 'talk', 1);
      K.slot(3.6, -7.4, 3.6, -3, 'selfie', 1);
    }

    // ------------------------------------------------------------ lanternas de pedra tōrō
    function toro(x,z,y0,s,lit=true,parent=K.root){
      const group=K.group(x,y0,z,0,parent);
      group.name='Lanterna kasuga '+x+', '+z;
      group.scale.setScalar(s);
      const o={parent:group,cast:false};
      const stoneM=K.mat(0x8b8172,{roughness:.92});
      const lampshade=K.mat(0x302925,{roughness:.87});
      K.lathe([[.347,0],[.370,.064],[.321,.111],[.307,.156],[.132,.188],[.125,.221]],
        granite,0,0,0,o,12).name='Plinto facetado';
      K.lathe([[.134,.180],[.123,.258],[.106,.309],[.092,.433],[.083,.733],
        [.096,.829],[.113,.865],[.114,.889]],granite,0,0,0,o,14).name='Fuste de pedra entalhado';
      K.lathe([[.116,.838],[.176,.899],[.263,.949],[.280,1.006],[.251,1.075]],
        granite,0,0,0,o,12).name='Capitel e apoio da lanterna';
      K.cyl(.224,.247,.056,stoneM,0,1.087,0,o,6);
      const decorative=[],panes=[];
      for(let i=0;i<6;i++){
        const a=i*Math.PI/3,b=a+Math.PI/6,xx=Math.sin(a)*.232,zz=Math.cos(a)*.232;
        decorative.push([kyotoRod([xx,1.090,zz],[xx*.89,1.453,zz*.89],.028,.036,7),0x9b8f80]);
        const plane=new T.BoxGeometry(.175,.202,.013).rotateY(b)
          .translate(Math.sin(b)*.171,1.273,Math.cos(b)*.171);
        panes.push([plane,0xffdc95]);
        for(const y of [1.145,1.404])
          decorative.push([new T.BoxGeometry(.214,.035,.038).rotateY(b)
            .translate(Math.sin(b)*.199,y,Math.cos(b)*.199),y>1.2?0x9b917e:0x7a7164]);
      }
      K.merge(decorative,stoneDetails,o).name='Aberturas da câmara da chama';
      K.cyl(.260,.209,.066,granite,0,1.447,0,o,6);
      const on=K.mat(0xa96b33,{roughness:.84,emissive:0xffac50,emissiveIntensity:.92});
      const win=K.add(K.juntar(panes),lit?on:lampshade,0,0,0,o);
      win.name='Difusor âmbar da lanterna';
      const roofShape=[[.299,1.467],[.401,1.484],[.425,1.505],[.381,1.527],[.279,1.569],
        [.197,1.652],[.095,1.749],[.056,1.775]];
      K.lathe(roofShape,granite,0,0,0,o,6).name='Telhado ondulado da lanterna';
      for(let i=0;i<6;i++){
        const a=i*Math.PI/3,x=Math.sin(a),z=Math.cos(a);
        K.add(kyotoTube([[x*.352,1.529,z*.352],[x*.410,1.499,z*.410],
          [x*.440,1.525,z*.440],[x*.423,1.549,z*.423]],.021,10),
          stoneM,0,0,0,o);
      }
      const finial=K.group(0,1.739,0,0,group);
      finial.name='Remate da lanterna de pedra';
      const carving={parent:finial,cast:false};
      K.lathe([[.086,0],[.078,.040],[.106,.065],[.101,.089],[.062,.105],[.048,.121]],
        stoneM,0,0,0,carving,14);
      K.add(carvedOval([.059,.080,.061],[0,.148,0]),granite,0,0,0,carving);
      const fire=K.group(0,1.111,0,0,group);
      fire.name='Luz da lanterna de pedra';
      K.cyl(.075,.084,.028,bronze,0,.021,0,{parent:fire,cast:false},13);
      K.cyl(.033,.041,.067,K.mat(0xa18d69),0,.061,0,{parent:fire,cast:false},10);
      const flame=lit?K.flame(0,.097,0,.058,0xffae49,fire):null;
      if(flame)flame.name='Chama da lanterna';
      return {group,win,flame,finial,on,off:lampshade};
    }

    // ------------------------------------------------------------ torii
    {
      const z=-3.9,h=5.0,gate=K.group(0,0,z);
      gate.name='Torii de Yasaka';
      const lacquerGrain=K.canvasTex(96,160,(ctx,w,h)=>{
        const rng=K.rng(654);
        ctx.fillStyle='#cd5139';ctx.fillRect(0,0,w,h);
        for(let i=0;i<230;i++){
          const x=rng()*w,y=rng()*h,l=9+rng()*86;
          ctx.strokeStyle=i%3?'rgba(97,31,22,.16)':'rgba(244,152,104,.16)';
          ctx.lineWidth=.5+rng();
          ctx.beginPath();ctx.moveTo(x,y);ctx.quadraticCurveTo(x+4,y+l*.49,x-1,y+l);ctx.stroke();
        }
      });
      const lacquer=K.texMat(lacquerGrain,{roughness:.54,relief:.13});
      for(const s of [-1,1]){
        const column=K.group(s*2.7,0,0,0,gate);
        column.name=s<0?'Pilar oeste do torii':'Pilar leste do torii';
        K.lathe([[.235,.06],[.236,.55],[.224,1.15],[.194,4.86],[.20,5.10]],lacquer,0,0,0,{parent:column,cast:false},22);
        K.lathe([[.279,.025],[.279,.129],[.258,.150],[.258,.43],[.268,.453],[.243,.515]],
          lac,0,0,0,{parent:column,cast:false},22);
        K.cyl(.274,.296,.065,granite,0,.039,0,{parent:column,cast:false},16);
        K.torus(.255,.012,lac,0,.454,0,{parent:column,cast:false,rx:Math.PI/2},5,26);
        K.add(MIRA_BEVELED_PANEL(T,.55,.113,.44,.023),vermD,0,4.232,0,{parent:column,cast:false});
        K.colR(s*2.7,z,.27);
        for(const face of [-1,1])
          K.cyl(.049,.049,.022,brass,0,4.21,face*.245,{parent:column,cast:false,rx:Math.PI/2},14);
      }
      const curved=(width,y,height,tip,depth,mat,name)=>{
        const points=[];
        const a=width/2;
        for(let i=0;i<=22;i++){const u=i/11-1;points.push([u*a,y+tip*Math.pow(Math.abs(u),3)]);}
        for(let i=22;i>=0;i--){const u=i/11-1;points.push([u*(a-.03),y+height+tip*Math.pow(Math.abs(u),3)]);}
        K.add(carvedProfile(points,depth,.018),mat,0,0,0,{parent:gate,cast:false}).name=name;
      };
      curved(6.68,h-.025,.137,.275,.430,lacquer,'Travessa curva shimaki');
      curved(6.80,h+.107,.170,.288,.498,vermD,'Verga do torii');
      curved(6.89,h+.267,.077,.311,.549,lac,'Capa laqueada kasagi');
      K.add(MIRA_BEVELED_PANEL(T,6.28,.220,.315,.033),lacquer,0,4.057,0,{parent:gate,cast:false}).name='Travessa inferior nuki';
      K.add(MIRA_BEVELED_PANEL(T,.23,.87,.091,.025),vermD,0,4.587,0,{parent:gate,cast:false});
      const plaque=K.group(0,4.580,0,0,gate);plaque.name='Placa de Yasaka emoldurada';
      const inscription=K.texMat(kanjiTex('八坂',{bg:'#211916',color:'#e8c060',border:'#ad7840'}),
        {roughness:.65,emissive:0x332200,emissiveIntensity:.60});
      K.add(MIRA_BEVELED_PANEL(T,.657,.850,.116,.043),woodD,0,0,0,{parent:plaque,cast:false});
      for(const s of [-1,1]){
        K.add(new T.PlaneGeometry(.576,.771),inscription,0,0,s*.064,{parent:plaque,cast:false,ry:s<0?Math.PI:0});
        for(const x of [-.285,.285])for(const y of [-.362,.362])
          K.sphere(.022,brass,x,y,s*.069,{parent:plaque,cast:false},10,6);
      }
      K.spot(0,.3,z+3.2,0,h-.6,z,0xffb070,2.6,9,.55);
      K.slot(1.3,-3.0,0,3,'selfie');
      K.slot(-.6,-2.9,0,-5,'talk');
    }

    // ------------------------------------------------------------ lanternas de papel e cabos suspensos
    const redPaper=paperLanternMap(256,128,['#9c3927','#dc6245','#ed8060'],[{text:'祭',u:.25},{text:'祭',u:.75}],673);
    const palePaper=paperLanternMap(256,128,['#c2a684','#ecd5ac','#f0dfbc'],[{text:'祭',u:.25},{text:'祭',u:.75}],674);
    const votivePaper=paperLanternMap(256,128,['#bc9971','#e3c799','#f1ddb6'],[{text:'奉',u:.25},{text:'奉',u:.75}],675);
    const redLT=illuminatedPaper(redPaper,0xff9f6e,.76);
    const whiteLT=illuminatedPaper(palePaper,0xffe2b1,.70);
    const votiveLT=illuminatedPaper(votivePaper,0xffe5bb,.66);
    const lanternHeight=.365,lanternNeck=.074,lanternEye=.237;
    const chochinGeo=ribbedShell(lanternHeight,.147,lanternNeck,7,14);
    const capGeo=paperFittings(lanternHeight,lanternNeck);
    const lanternMetal=K.vcol({roughness:.52,metalness:.28});
    const cableMat=K.mat(0x3c3028,{roughness:.88});
    const hangGeo=new T.CylinderGeometry(.0045,.0045,1,5).translate(0,-.5,0);
    const suspended=[];
    const lanternBatches=(list,parent,style='festival')=>{
      for(const [tone,mat] of [['r',redLT],['w',style==='votiva'?votiveLT:whiteLT]]){
        const positions=list.filter(p=>p.tone===tone).map(({x,y,z,yaw})=>[x,y,z,yaw]);
        if(positions.length)K.inst(chochinGeo,mat,positions,{cast:false,parent}).name='Papel '+(tone==='r'?'vermelho':'claro');
      }
      K.inst(capGeo,lanternMetal,list.map(({x,y,z,yaw})=>[x,y,z,yaw]),{cast:false,parent}).name='Aros e olhais';
      const links=list.filter(p=>p.anchor>p.y+lanternEye)
        .map(({x,y,z,anchor})=>[x,anchor,z,0,[1,anchor-y-lanternEye+.009,1]]);
      if(links.length)K.inst(hangGeo,cableMat,links,{cast:false,parent}).name='Tirantes das lanternas';
    };
    const singleLantern=(x,y,z,tone,parent,anchor)=>{
      const g=K.group(x,y,z,0,parent);
      g.name='Chōchin '+(tone==='r'?'vermelha':'clara');
      K.add(chochinGeo,tone==='r'?redLT:whiteLT,0,0,0,{parent:g,cast:false});
      K.add(capGeo,lanternMetal,0,0,0,{parent:g,cast:false});
      const drop=anchor-y;
      if(drop>lanternEye)K.add(hangGeo,cableMat,0,drop,0,{parent:g,cast:false,s:[1,drop-lanternEye+.009,1]});
      return g;
    };
    const string=(a,b,n,sag,pat='rw',o={})=>{
      const dx=b[0]-a[0],dy=b[1]-a[1],dz=b[2]-a[2],length=Math.hypot(dx,dz);
      const mount=K.group(...a,Math.atan2(dx,dz));
      mount.name='Cordão de lanternas '+(suspended.length+1);
      mount.userData.noCol=true;
      const swing=K.group(0,0,0,0,mount);
      swing.name='Cabo e lanternas suspensos';
      const pos=u=>dy*u-Math.sin(u*Math.PI)*sag;
      const cable=Array.from({length:25},(_,i)=>[0,pos(i/24),length*i/24]);
      const wire=K.add(kyotoTube(cable,.0085,24,5),cableMat,0,0,0,{parent:swing,cast:false});
      wire.name='Cabo de sustentação';
      wire.raycast=()=>{};
      const drop=o.drop||.30;
      const list=Array.from({length:n},(_,i)=>{
        const u=(i+.5)/n,anchor=pos(u);
        return {x:0,y:anchor-drop,z:length*u,yaw:R()*3,anchor,tone:pat[i%pat.length]};
      });
      lanternBatches(list,swing);
      for(const [y,z] of [[0,0],[dy,length]])
        K.torus(.023,.0045,brass,0,y,z,{parent:mount,cast:false,ry:Math.PI/2},5,10);
      suspended.push({swing,axis:new T.Vector3(0,dy,length).normalize(),phase:R()*6,amplitude:.04+R()*.05,
        frequency:1+R()*.6});
      if(o.pools!==false)for(let k=1;k<=2;k++){
        const u=k/3;
        K.pool(a[0]+dx*u,a[2]+dz*u,1.3,pat[0]==='r'?0xff6030:0xffb070,.16,(o.y0||0)+.024);
      }
    };
    K.tick((dt,t)=>{
      for(const {swing,axis,phase,amplitude,frequency} of suspended){
        const angle=amplitude*(Math.sin(t*frequency+phase)+.3*Math.sin(t*2.3+phase*2));
        swing.quaternion.setFromAxisAngle(axis,angle);
      }
    });
    const pole=(x,z,h=3,solid=true)=>{
      const p=K.group(x,0,z);p.name='Poste dos cordões '+x+', '+z;
      p.userData.noCol=!solid;
      K.lathe([[.105,0],[.136,.037],[.124,.109],[.106,.16],[.093,.192]],granite,0,0,0,{parent:p,cast:false},10);
      K.cyl(.058,.079,h-.15,woodD,0,(h+.15)/2,0,{parent:p,cast:false},12);
      K.box(.382,.058,.083,woodM,0,h-.127,0,{parent:p,cast:false});
      K.cyl(.067,.072,.064,vermD,0,h-.097,0,{parent:p,cast:false},10);
      K.sphere(.064,woodM,0,h-.020,0,{parent:p,cast:false},10,7);
      if(solid)K.colR(x,z,.14);
    };

    // ------------------------------------------------------------ barracas yatai
    const cookingSteam=[];
    const steamAt=(parent,x,y,z,n)=>{
      for(let i=0;i<n;i++){
        const cloud=K.halo(x,y,z,.13,0xf0dcb9,.26,parent);
        cloud.name='Vapor da chapa '+(i+1);
        cloud.material.opacity=0;
        cookingSteam.push({cloud,x,y,z,phase:i/n,speed:.22+R()*.08});
      }
    };
    K.tick((dt,t)=>{
      for(const {cloud,x,y,z,phase,speed} of cookingSteam){
        const age=(t*speed+phase)%1;
        cloud.position.set(x+Math.sin(t*.86+phase*11)*age*.15,y+age*.91,z-age*.29+.13*age*Math.sin(t*1.17));
        const width=.18+age*.61;
        cloud.scale.set(width,width*(1.23+age*.66),1);
        cloud.material.opacity=Math.sin(age*Math.PI)**1.7*.42;
      }
    });
    const yatai=(X,Z,ry,o)=>{
      const g=K.group(X,0,Z,ry);g.name=o.name;
      const frame=K.group(0,0,0,0,g);
      frame.name='Estrutura de madeira da barraca';
      const pieces=[];
      const board=(w,h,d,x,y,z,c,bevel=.013)=>
        pieces.push([MIRA_BEVELED_PANEL(T,w,h,d,bevel).translate(x,y,z),c]);
      for(const x of [-1.25,1.25])for(const z of [-.95,.75]){
        const top=2.52+(z+.1)*.136;
        board(.143,.115,.149,x,.060,z,0x544133);
        board(.095,top,.103,x,top*.50,z,0x896042);
        board(.132,.096,.128,x,top-.064,z,0x6d4933);
        pieces.push([kyotoRod([x,top-.318,z],[x*.81,top-.082,z],.029,.031,7),0x785034]);
      }
      for(const z of [-.95,.75])
        board(2.665,.085,.092,0,2.47+(z+.1)*.136,z,0x775038);
      for(const x of [-1.246,-.620,0,.620,1.246]){
        pieces.push([kyotoRod([x,2.364,-1.023],[x,2.62,.915],.030,.029,7),0x8c633e]);
      }
      board(2.556,.072,.49,0,.098,.508,0x65442f);
      board(2.46,.679,.087,0,.467,.697,0x856046);
      for(const x of [-1.247,1.247]){
        board(.086,.726,.493,x,.462,.501,0x694934);
        board(.115,.728,.097,x,.465,.746,0x67452f);
      }
      for(const y of [.154,.773])
        board(2.577,.070,.071,0,y,.753,0x704b33);
      for(let i=0;i<7;i++)
        board(.329,.633,.048,(i-3)*.355,.467,.735,i%2?0x876045:0x8d6548);
      board(2.712,.053,.622,0,.879,.50,0xad8053,.018);
      board(2.596,.061,.09,0,.844,.773,0x815638);
      for(const x of [-1.142,.0,1.142]){
        board(.090,1.164,.092,x,.597,-.879,0x755032);
        board(.097,.045,.110,x,1.197,-.879,0x916848);
      }
      for(const y of [.18,.747,1.322])
        board(2.505,.045,.339,0,y,-.851,0x9b7349);
      board(2.478,.975,.056,0,.626,-.981,0x7c593d);
      K.merge(pieces,tileTrim,{parent:frame,cast:false});
      const face=K.group(0,.469,.804,0,g);face.name='Placa escrita do balcão';
      const panel=K.canvasTex(512,128,(ctx,w,h)=>{
        ctx.fillStyle=o.panel||'#eadbbf';ctx.fillRect(0,0,w,h);
        ctx.strokeStyle=o.ink||'#a33c32';ctx.lineWidth=5;ctx.strokeRect(9,10,w-18,h-20);
        ctx.fillStyle=o.ink||'#a33c32';ctx.font='700 76px '+JP;
        ctx.textAlign='center';ctx.textBaseline='middle';
        ctx.fillText(o.txt,w/2,h/2+4,w*.91);
      });
      K.add(MIRA_BEVELED_PANEL(T,2.387,.616,.036,.018),woodD,0,0,-.018,{parent:face,cast:false});
      K.add(new T.PlaneGeometry(2.323,.550),K.texMat(panel,{roughness:.87,emissive:0x352419,emissiveIntensity:.26}),
        0,0,.005,{parent:face,cast:false});
      for(const x of [-1.145,1.145])for(const y of [-.254,.254])
        K.sphere(.012,brass,x,y,.009,{parent:face,cast:false},8,6);
      const aw=K.canvasTex(256,128,(ctx,w,h)=>{
        for(let i=0;i<8;i++){ctx.fillStyle=i%2?'#e2d9c2':o.stripe;ctx.fillRect(i*w/8,0,w/8+.4,h);}
        const rng=K.rng(3142);
        for(let i=0;i<700;i++){
          ctx.fillStyle=i%2?'rgba(255,220,172,.17)':'rgba(71,48,41,.15)';
          ctx.fillRect(rng()*w,rng()*h,1+rng()*5,1);
        }
        K.grain(ctx,w,h,8);
      });
      const awningMat=K.texMat(aw,{roughness:.94,relief:.16,side:T.DoubleSide});
      const cover=K.group(0,0,0,0,g);cover.name='Toldo de tecido com costuras';
      const tarp=new T.PlaneGeometry(2.89,2.068,48,14),p=tarp.attributes.position;
      const yAt=(x,z)=>{
        const cross=Math.max(0,(1-Math.abs(x)/1.445));
        return 2.52+(z+.095)*.137+.028*cross+.010*Math.cos((x+1.445)*17)*Math.sin((z+1.128)*1.51);
      };
      for(let i=0;i<p.count;i++){
        const x=p.getX(i),z=-.094-p.getY(i);
        p.setXYZ(i,x,yAt(x,z),z);
      }
      tarp.computeVertexNormals();
      K.add(tarp,awningMat,0,0,0,{parent:cover,cast:false});
      const apron=new T.PlaneGeometry(2.89,.133,48,5),va=apron.attributes.position;
      for(let i=0;i<va.count;i++){
        const x=va.getX(i),u=(.0665-va.getY(i))/.133;
        va.setXYZ(i,x,yAt(x,.94)-u*(.133+.019*Math.sin((x+1.445)*15.6)),
          .935+u*.023+u*.012*Math.sin(x*26));
      }
      apron.computeVertexNormals();
      K.add(apron,awningMat,0,0,0,{parent:cover,cast:false});
      const stitches=[];
      for(let i=0;i<=8;i++){
        const x=(i-4)*2.87/8;
        const path=Array.from({length:8},(_,j)=>{
          const z=-1.110+j*(2.038/7);
          return [x,yAt(x,z)+.005,z];
        });
        stitches.push([kyotoTube(path,.0047,8,5),i%2?0xb3a17d:0x8c7662]);
      }
      K.merge(stitches,K.vcol({roughness:.88}),{parent:cover,cast:false});
      const noren=K.group(0,2.462,.964,0,g);noren.name='Cortina noren em quatro painéis';
      K.cyl(.017,.017,2.838,woodD,0,0,0,{parent:noren,cast:false,rz:Math.PI/2},10);
      for(const x of [-1.154,1.154])
        K.add(kyotoRod([x,0,0],[x,.114,-.238],.019,.016,8),iron,0,0,0,{parent:noren,cast:false});
      const nt=K.canvasTex(512,128,(ctx,w,h)=>{
        ctx.fillStyle=o.noren;ctx.fillRect(0,0,w,h);
        ctx.fillStyle='#eee2c9';ctx.font='700 77px '+JP;
        ctx.textAlign='center';ctx.textBaseline='middle';
        ctx.fillText(o.txt,w/2,h*.54,w*.88);
        ctx.fillStyle='rgba(234,205,160,.3)';ctx.fillRect(6,11,w-12,3);ctx.fillRect(6,h-14,w-12,2);
      });
      const norenMat=K.texMat(nt,{side:T.DoubleSide,roughness:.97,relief:.16,emissive:0x3b2924,emissiveIntensity:.32});
      const cloth=[];
      for(let i=0;i<4;i++){
        const x=(i-1.5)*.693;
        const mesh=new T.PlaneGeometry(.674,.455,7,6).translate(0,-.238,0);
        const uv=mesh.attributes.uv;
        for(let j=0;j<uv.count;j++)uv.setX(j,(i+.015+uv.getX(j)*.97)*.25);
        const panel=K.add(mesh,norenMat,x,0,0,{parent:noren,cast:false});
        panel.name='Painel da cortina '+(i+1);panel.renderOrder=1;
        cloth.push({mesh,base:Float32Array.from(mesh.attributes.position.array),phase:i*.9+X});
        for(const side of [-1,1])
          K.torus(.018,.004,rope,x+side*.248,-.003,0,{parent:noren,cast:false,ry:Math.PI/2},4,10);
      }
      K.tick((dt,t)=>{
        for(const {mesh,base,phase} of cloth){
          const p=mesh.attributes.position;
          for(let i=0;i<p.count;i++){
            const k=i*3,x=base[k],y=base[k+1],u=T.MathUtils.clamp((-y-.010)/.455,0,1);
            const wave=.028*Math.sin(x*12-y*8+t*1.53+phase)+.018*Math.sin(5*x+t*.93);
            p.setZ(i,u*u*wave);
          }
          p.needsUpdate=true;
          mesh.computeVertexNormals();
        }
      });
      const light=K.group(0,2.215,.107,0,g);light.name='Luz interna com soquete';
      K.cyl(.011,.011,.269,iron,0,.262,0,{parent:light,cast:false},7);
      K.lathe([[.034,-.024],[.043,.008],[.047,.069],[.033,.101]],iron,0,0,0,{parent:light,cast:false},15);
      K.sphere(.057,K.mat(0xdab885,{roughness:.38,emissive:0xffb06e,emissiveIntensity:.83}),
        0,-.033,0,{parent:light,cast:false,s:[.84,1.12,.84]},12,9);
      for(const lx of [-1.2,1.2]){
        K.box(.10,.048,.26,woodM,lx,2.39,.867,{parent:g,cast:false});
        singleLantern(lx,1.90,.98,lx<0?'r':'w',g,2.385);
      }
      colL(X,Z,ry,-1.33,-1.05,1.33,.8);
      for(const lx of o.slots||[-.7,.7]){
        const p=L2W(X,Z,ry,lx,1.4),f=L2W(X,Z,ry,lx,0);
        K.slot(p[0],p[1],f[0],f[1],'bar');
      }
      K.pool(...L2W(X,Z,ry,0,1),1.60,0xffc080,.28);
      return g;
    };
    const LX = -4.8, RX = 4.8, LR = Math.PI / 2, RR = -Math.PI / 2;
    // ------------------------------------------------------------ chapa, louça e porções
    const cookIron=K.mat(0x37302a,{roughness:.65,metalness:.62});
    const cookSteel=K.mat(0x89817a,{roughness:.44,metalness:.69});
    const cookClay=K.mat(0xbaa780,{roughness:.91});
    const cookWood=K.mat(0xb38c62,{roughness:.89});
    const grilled=K.vcol({roughness:.73});
    const outlineTray=(w,d)=>{
      const a=w/2,b=d/2,c=Math.min(.032,w*.10,d*.16);
      return [[-a+c,-b],[a-c,-b],[a,-b+c],[a,b-c],[a-c,b],[-a+c,b],[-a,b-c],[-a,-b+c]];
    };
    const paperBoat=(w,d,h)=>{
      const rows=[[.68,0],[1,h],[.942,h],[.756,h*.23],[0,h*.23]],pts=[],ix=[];
      for(const [s,y] of rows)for(const [x,z] of outlineTray(w,d))pts.push(x*s,y,z*s);
      for(let j=0;j<rows.length-1;j++)for(let i=0;i<8;i++){
        const a=j*8+i,b=j*8+(i+1)%8,c=b+8,e=a+8;
        ix.push(a,e,b,b,e,c);
      }
      const geo=new T.BufferGeometry();
      geo.setAttribute('position',new T.Float32BufferAttribute(pts,3));
      geo.setIndex(ix);
      geo.computeVertexNormals();
      return geo;
    };
    const cooker=(g,x,z,w,d,name)=>{
      const unit=K.group(x,.916,z,0,g);unit.name=name;
      K.add(MIRA_BEVELED_PANEL(T,w,.018,d,.008),cookSteel,0,.018,0,{parent:unit,cast:false});
      for(const side of [-1,1]){
        K.box(w,.055,.020,cookSteel,0,.040,side*(d/2-.010),{parent:unit,cast:false});
        K.box(.020,.055,d-.039,cookSteel,side*(w/2-.010),.040,0,{parent:unit,cast:false});
      }
      K.add(MIRA_BEVELED_PANEL(T,w-.026,.032,.017,.008),cookIron,0,.042,d*.5+.002,{parent:unit,cast:false});
      for(const x of [-w*.29,w*.29]){
        K.cyl(.015,.018,.025,iron,x,.037,d*.5+.017,{parent:unit,cast:false,rx:Math.PI/2},12);
        K.box(.005,.014,.007,woodL,x,.04,d*.5+.031,{parent:unit,cast:false});
      }
      for(const s of [-1,1])for(const z of [-d*.34,d*.34])
        K.cyl(.028,.033,.022,iron,s*w*.433,.003,z,{parent:unit,cast:false},10);
      return unit;
    };
    const cookBottle=(g,x,z,color,name)=>{
      const sauce=K.group(x,.915,z,0,g);sauce.name=name;
      const mat=K.mat(color,{roughness:.53,metalness:.03});
      K.lathe([[0,0],[.032,0],[.041,.015],[.043,.116],[.036,.145],[.025,.163],
        [.023,.174],[.007,.201],[.006,.209],[0,.209]],mat,0,0,0,{parent:sauce,cast:false},18);
      K.torus(.026,.005,cookClay,0,.157,0,{parent:sauce,cast:false,rx:Math.PI/2},5,18);
      return sauce;
    };
    const foodPress=(g,x,z,yaw)=>{
      const spatula=K.group(x,.984,z,yaw,g);
      spatula.name='Espátula apoiada na chapa';
      const blade=carvedProfile([[-.056,-.058],[.055,-.058],[.052,.041],[.018,.071],[-.020,.071],[-.053,.041]],
        .008,.0017).rotateX(-Math.PI/2);
      K.add(blade,cookSteel,0,.006,0,{parent:spatula,cast:false});
      K.add(kyotoTube([[0,.006,-.046],[0,.025,-.079],[0,.031,-.134]],.010,9),
        cookSteel,0,0,0,{parent:spatula,cast:false});
      K.add(kyotoRod([0,.031,-.128],[0,.037,-.233],.014,.010,9),woodL,0,0,0,{parent:spatula,cast:false});
      return spatula;
    };

    // ------------------------------------------------------------ barraca de takoyaki
    const takoSign=(()=>{
      const Z=4.9,g=yatai(LX,Z,LR,{name:'Barraca de takoyaki',txt:'たこ焼',noren:'#c8322f',stripe:'#c8322f',slots:[-.8]});
      const hot=cooker(g,-.484,.508,1.136,.443,'Fogareiro de ferro com 24 cavidades');
      const holes=[];
      for(let row=0;row<3;row++)for(let i=0;i<8;i++)holes.push({x:(i-3.5)*.132,z:(row-1)*.126});
      const plate=new T.Shape(outlineTray(1.127,.432).map(([x,z])=>new T.Vector2(x,-z)));
      for(const {x,z} of holes){
        const cut=new T.Path();cut.absarc(x,-z,.047,0,Math.PI*2,true);plate.holes.push(cut);
      }
      const plateGeo=new T.ExtrudeGeometry(plate,{depth:.015,bevelEnabled:false,curveSegments:7}).rotateX(-Math.PI/2);
      K.add(plateGeo,cookIron,0,.065,0,{parent:hot,cast:false}).name='Chapa vazada de ferro';
      const cups=[];
      const cupShape=[[.048,.080],[.044,.074],[.041,.061],[.031,.045],[.016,.036],[0,.033]];
      const molded=new T.LatheGeometry(cupShape.map(p=>new T.Vector2(...p)),20);
      for(const {x,z} of holes)cups.push([molded.clone().translate(x,0,z),0x40322a]);
      K.merge(cups,K.vcol({roughness:.74,metalness:.44}),{parent:hot,cast:false}).name='Vinte e quatro tigelas de ferro';
      const ballShape=(r,x,y,z,phase)=>{
        const g=new T.SphereGeometry(r,13,9),p=g.attributes.position;
        for(let i=0;i<p.count;i++){
          const u=p.getX(i)/r,v=p.getY(i)/r,w=p.getZ(i)/r;
          const bulge=1+.071*Math.sin(u*9+v*6+phase)*Math.cos(w*10+v*7);
          p.setXYZ(i,u*r*bulge+x,v*r*bulge*.88+y,w*r*bulge+z);
        }
        g.computeVertexNormals();
        return g;
      };
      const tints=[0xaf6839,0xb87a42,0xd28d48,0xa36134,0xc48342];
      const portions=holes.map(({x,z},i)=>[ballShape(.039-(i%6===0?.007:0),x,i%6===0?.070:.085,z,i*.85),tints[i%5]]);
      K.merge(portions,grilled,{parent:hot,cast:false}).name='Vinte e quatro bolinhos na chapa';
      for(const x of [-.581,.581])
        K.add(kyotoTube([[x,.075,-.079],[x*1.068,.087,-.051],[x*1.092,.087,.045],[x,.075,.076]],.009,12),
          cookSteel,0,0,0,{parent:hot,cast:false});
      const board=K.group(.535,.915,.50,0,g);board.name='Quatro porções servidas de takoyaki';
      const paper=paperBoat(.238,.158,.031);
      const toppings=[];
      for(let i=0;i<4;i++){
        const x=(i%2-.5)*.253,z=(Math.floor(i/2)-.5)*.193;
        const tray=K.group(x,0,z,0,board);tray.name='Bandeja de takoyaki '+(i+1);
        K.add(paper,cookWood,0,0,0,{parent:tray,cast:false});
        for(const dx of [-.055,.052])for(const dz of [-.031,.029]){
          const r=.033+(i%3)*.001;
          toppings.push([ballShape(r,x+dx,.049,z+dz,i+dx),tints[(i+2)%5]]);
          const sauce=[[x+dx-.021,.062,z+dz-.010],[x+dx-.010,.078,z+dz-.002],
            [x+dx+.011,.078,z+dz+.006],[x+dx+.023,.062,z+dz+.015]];
          toppings.push([kyotoTube(sauce,.0032,7,4),0x754834]);
          toppings.push([new T.BoxGeometry(.009,.002,.012).rotateY(i*.7+dx).translate(x+dx,.078,z+dz-.007),0x54634a]);
        }
      }
      K.merge(toppings,grilled,{parent:board,cast:false}).name='Porções com cobertura e cebolinha';
      cookBottle(g,.990,.681,0x694231,'Frasco de molho escuro');
      cookBottle(g,1.103,.648,0xcdb386,'Frasco de maionese');
      for(let i=0;i<2;i++)
        K.add(kyotoRod([.87+i*.035,.932,.284],[.75+i*.036,.932,.501],.0038,.0017,6),woodL,0,0,0,{parent:g,cast:false});
      const hotBox=K.group(.121,1.349,-.862,0,g);hotBox.name='Aquecedor de bandejas';
      K.add(MIRA_BEVELED_PANEL(T,.505,.255,.318,.024),cookSteel,0,.136,0,{parent:hotBox,cast:false});
      K.add(MIRA_BEVELED_PANEL(T,.454,.210,.030,.014),cookIron,0,.144,.160,{parent:hotBox,cast:false});
      for(let i=0;i<8;i++)
        K.box(.010,.086,.009,cookSteel,(i-3.5)*.037,.143,.178,{parent:hotBox,cast:false});
      K.add(kyotoTube([[-.121,.268,.039],[-.106,.294,.06],[.10,.294,.06],[.12,.268,.039]],.010,12),
        iron,0,0,0,{parent:hotBox,cast:false});
      steamAt(g,-.473,1.038,.507,7);
      const sg=K.group(LX+.1,2.75,Z+.15,.25);
      sg.name='Placa giratória do takoyaki';
      const base=K.group(sg.position.x,0,sg.position.z);
      base.name='Haste fixa da placa do takoyaki';
      K.cyl(.033,.043,.426,woodD,0,2.575,0,{parent:base,cast:false},10);
      K.cyl(.127,.138,.043,cookSteel,0,2.56,0,{parent:base,cast:false},14);
      K.torus(.037,.009,brass,0,2.779,0,{parent:base,cast:false,rx:Math.PI/2},6,17);
      K.cyl(.040,.040,.143,iron,0,.057,0,{parent:sg,cast:false},11);
      const frame=K.cyl(.612,.622,.093,woodD,0,.582,0,{parent:sg,cast:false,rx:Math.PI/2},44);
      frame.name='Estrutura da placa de duas faces';
      K.torus(.595,.018,brass,0,.582,.048,{parent:sg,cast:false},6,42);
      K.torus(.595,.016,brass,0,.582,-.048,{parent:sg,cast:false},6,42);
      const apricot=K.mat(0xc0a072,{roughness:.77,emissive:0x6e4827,emissiveIntensity:.26});
      K.add(new T.CircleGeometry(.569,44),apricot,0,.582,.051,{parent:sg,cast:false}).name='Disco dianteiro da placa';
      const mascot=K.group(0,.605,.107,0,sg);mascot.name='Polvo em relevo da placa';
      const orange=K.mat(0xd77142,{roughness:.65,emissive:0x7b3a24,emissiveIntensity:.28});
      K.sphere(.204,orange,0,.106,.025,{parent:mascot,cast:false,s:[1,1.07,.38]},24,18);
      const arms=[];
      for(let i=0;i<8;i++){
        const q=(i-3.5)/3.5,s=q<0?-1:1;
        const x=q*.135,tip=q*.381;
        const path=[[x,-.014,.01],[q*.258,-.121,.052],[tip,-.203+Math.abs(q)*.067,.039],
          [tip+s*.028,-.176+Math.abs(q)*.072,.050],[tip+s*.014,-.129+Math.abs(q)*.06,.060]];
        arms.push([statueLimb(path,[.029,.034,.025,.017,.006]),i%2?0xc76a42:0xd77b4e]);
        for(let j=0;j<3;j++)
          arms.push([new T.SphereGeometry(.011-j*.001,7,5).scale(1,1,.6)
            .translate(q*(.226+.05*j),-.126-j*.019,.071),0xdca379]);
      }
      K.merge(arms,grilled,{parent:mascot,cast:false}).name='Oito braços e ventosas do polvo';
      for(const x of [-.075,.075]){
        K.sphere(.053,K.mat(0xe8d3a6),x,.130,.091,{parent:mascot,cast:false,s:[1,1,.36]},13,10);
        K.sphere(.027,K.mat(0x372d29),x+.007,.127,.107,{parent:mascot,cast:false,s:[1,1,.35]},12,8);
      }
      K.add(kyotoTube([[-.035,.058,.096],[0,.044,.098],[.035,.056,.096]],.0089,11),woodD,0,0,0,{parent:mascot,cast:false});
      const blue=K.canvasTex(256,256,(ctx,w,h)=>{
        ctx.fillStyle='#2c587c';ctx.fillRect(0,0,w,h);
        ctx.strokeStyle='#a4b9ba';ctx.lineWidth=3;ctx.beginPath();ctx.arc(w*.5,h*.5,w*.44,0,Math.PI*2);ctx.stroke();
        ctx.fillStyle='#f5e4bd';ctx.font='700 71px '+JP;ctx.textAlign='center';ctx.textBaseline='middle';
        ctx.fillText('売切',w/2,h/2,w*.72);
      });
      K.add(new T.CircleGeometry(.568,44),K.texMat(blue,{roughness:.78,emissive:0x7396b1,
        emissiveMap:blue,emissiveIntensity:.53}),0,.582,-.052,{parent:sg,cast:false,ry:Math.PI}).name='Face azul de esgotado';
      return sg;
    })();
    let signVersion=0;
    K.tell('takoyaki',live=>{
      const current=++signVersion;
      const flip=e=>{if(current===signVersion)takoSign.rotation.y=.25+e*Math.PI;};
      if(live)K.anim(1.2,flip);
      else flip(1);
    },()=>{
      signVersion++;
      takoSign.rotation.y=.25;
    });
    // ------------------------------------------------------------ barraca de yakisoba
    {
      const Z=1.5,g=yatai(LX,Z,LR,{name:'Barraca de yakisoba',txt:'やきそば',noren:'#1e3a8b',stripe:'#e8a02a'});
      const grill=cooker(g,-.300,.491,1.614,.488,'Chapa com bordas da barraca de yakisoba');
      K.add(MIRA_BEVELED_PANEL(T,1.596,.035,.470,.017),cookIron,0,.067,0,{parent:grill,cast:false});
      for(const side of [-1,1])
        K.box(1.583,.055,.023,cookIron,0,.085,side*.225,{parent:grill,cast:false});
      for(const side of [-1,1])
        K.box(.023,.052,.452,cookIron,side*.787,.084,0,{parent:grill,cast:false});
      const noodleMat=K.vcol({roughness:.59,metalness:.01});
      const noodles=[],sides=[];
      const pastaColours=[0xd09152,0xb87c43,0x9d6137,0xc48044,0xb0793e];
      const centers=[-.514,-.126,.296];
      for(let i=0;i<90;i++){
        const dx=R(),dz=R(),a=R()*Math.PI*2;
        const center=centers[i%3];
        const x=center+(dx-.5)*.374,z=(dz-.5)*.291;
        const height=.104+.017*Math.max(0,1-Math.abs(dx-.5)*1.26-Math.abs(dz-.5)*1.64);
        const cursor=[];
        for(let j=0;j<7;j++){
          const u=j/6,len=(u-.5)*(.10+(i%7)*.015),curl=.018*Math.sin(u*Math.PI*2+i*.58);
          cursor.push([x+Math.cos(a)*len-Math.sin(a)*curl,height+.007*Math.sin(u*Math.PI*2+i*.43),
            z+Math.sin(a)*len+Math.cos(a)*curl]);
        }
        noodles.push([kyotoTube(cursor,.0038+(i%3)*.0009,8,4),pastaColours[i%5]]);
      }
      for(let i=0;i<30;i++){
        const x=centers[i%3]+(R()-.5)*.362,z=(R()-.5)*.286,a=R()*Math.PI*2;
        const y=.107+(i%5)*.005;
        if(i%3===0){
          const strip=MIRA_BEVELED_PANEL(T,.044,.006,.011,.002).rotateY(a).translate(x,y,z);
          sides.push([strip,0xc68351]);
        }else{
          const leaf=new T.PlaneGeometry(.036+(i%3)*.006,.032,4,4).rotateX(-Math.PI/2);
          const p=leaf.attributes.position;
          for(let j=0;j<p.count;j++){
            const x=p.getX(j),z=p.getZ(j);
            p.setXYZ(j,x*(.81+.19*Math.cos(z*52)),.01*Math.cos(x*110)+.004*Math.sin(z*85),z);
          }
          leaf.computeVertexNormals();leaf.rotateY(a).translate(x,y,z);
          sides.push([leaf,i%2?0x788453:0x63774e]);
        }
      }
      K.merge(noodles,noodleMat,{parent:grill,cast:false}).name='Noventa fios curvos de yakisoba';
      K.merge(sides,K.vcol({roughness:.78,side:T.DoubleSide}),{parent:grill,cast:false}).name='Folhas e tiras de legumes';
      foodPress(g,-.827,.362,-.19);
      foodPress(g,.516,.581,.83);
      const packets=K.group(.875,.914,.568,.13,g);
      packets.name='Pilha de seis embalagens de papel';
      const stack=paperBoat(.240,.168,.044);
      for(let i=0;i<6;i++)
        K.add(stack,cookClay,.004*Math.sin(i*.9),i*.017,.0036*Math.cos(i*.75),{parent:packets,cast:false});
      const sample=K.group(.939,.915,.298,-.22,g);
      sample.name='Porção de yakisoba servida';
      K.add(paperBoat(.203,.144,.031),cookWood,0,0,0,{parent:sample,cast:false});
      const serving=[];
      for(let i=0;i<19;i++){
        const a=i*2.399,rx=.052*Math.sin(a),rz=.039*Math.cos(a),y=.036+(i%4)*.004;
        serving.push([kyotoTube([[rx-.019,y,rz],[rx+.011,y+.012,rz+.008],
          [rx+.019,y+.009,rz-.009],[rx-.006,y+.006,rz-.018]],.0033,7,4),pastaColours[i%5]]);
      }
      for(let i=0;i<4;i++)
        serving.push([new T.BoxGeometry(.016,.004,.008).rotateY(i).translate((i-1.5)*.018,.061,
          .023*Math.sin(i*1.9)),0x728250]);
      K.merge(serving,noodleMat,{parent:sample,cast:false});
      for(let i=0;i<2;i++)
        K.add(kyotoRod([.859+i*.027,.961,.229],[1.011+i*.027,.961,.307],.0033,.0020,7),woodL,0,0,0,{parent:g,cast:false});
      cookBottle(g,1.107,.662,0x603c33,'Molheira de shōyu');
      cookBottle(g,1.105,.418,0x867a50,'Molheira de óleo');
      steamAt(g,-.445,1.045,.498,7);
    }

    // ------------------------------------------------------------ barraca de máscaras e cata-ventos
    const maskProfiles={
      oni:[[-.115,-.126],[-.137,-.058],[-.151,.036],[-.133,.107],[-.100,.150],
        [0,.166],[.103,.151],[.134,.111],[.150,.027],[.137,-.064],[.117,-.133],[0,-.166]],
      fox:[[-.020,-.176],[-.106,-.130],[-.141,-.036],[-.141,.065],[-.134,.208],[-.071,.164],
        [-.039,.125],[.038,.126],[.083,.184],[.139,.212],[.143,.052],[.139,-.050],[.103,-.132]],
      festival:[[-.073,-.143],[-.125,-.104],[-.149,-.012],[-.146,.056],[-.103,.142],
        [-.056,.172],[.056,.172],[.108,.133],[.146,.048],[.147,-.029],[.114,-.110],[.068,-.145]],
    };
    const faceBulge=(x,y)=>.048*Math.max(.08,1-14*x*x-8.7*y*y)+.010*y;
    const maskGeometry=new Map();
    const sculptMask=kind=>{
      const profile=maskProfiles[kind].map(p=>new T.Vector2(...p)),outline=new T.Shape();
      for(let i=0;i<profile.length;i++){
        const point=profile[i],before=point.clone().lerp(profile[(i+profile.length-1)%profile.length],.18);
        const after=point.clone().lerp(profile[(i+1)%profile.length],.18);
        if(i===0)outline.moveTo(before.x,before.y);
        else outline.lineTo(before.x,before.y);
        outline.quadraticCurveTo(point.x,point.y,after.x,after.y);
      }
      outline.closePath();
      for(const s of [-1,1]){
        const eye=new T.Path();
        eye.absellipse(s*.058,.041,.033,.020,0,Math.PI*2,true,s*.21);
        outline.holes.push(eye);
      }
      if(kind==='oni'){
        const mouth=new T.Path();
        mouth.absellipse(0,-.078,.043,.017,0,Math.PI*2,true,.04);
        outline.holes.push(mouth);
      }
      const flat=new T.ExtrudeGeometry(outline,{depth:.015,bevelEnabled:true,
        bevelSegments:1,bevelSize:.004,bevelThickness:.004,curveSegments:6}).translate(0,0,-.0075);
      const source=flat.attributes.position,originalNormals=flat.attributes.normal;
      const positions=[],normals=[],surfaceUV=[],n=new T.Vector3(),steps=3;
      for(let triangle=0;triangle<source.count;triangle+=3){
        const point=[0,1,2].map(i=>new T.Vector3().fromBufferAttribute(source,triangle+i));
        const normal=[0,1,2].map(i=>new T.Vector3().fromBufferAttribute(originalNormals,triangle+i));
        const put=(u,v)=>{
          const b=u/steps,c=v/steps,a=1-b-c;
          const x=point[0].x*a+point[1].x*b+point[2].x*c;
          const y=point[0].y*a+point[1].y*b+point[2].y*c;
          const z=point[0].z*a+point[1].z*b+point[2].z*c;
          positions.push(x,y,z+faceBulge(x,y));
          surfaceUV.push(.5+x*3.21,.5+y*2.38);
          n.copy(normal[0]).multiplyScalar(a).addScaledVector(normal[1],b).addScaledVector(normal[2],c);
          const swell=1-14*x*x-8.7*y*y>.08;
          const dzdx=swell?-1.344*x:0,dzdy=.010+(swell?-.8352*y:0);
          n.set(n.x-dzdx*n.z,n.y-dzdy*n.z,n.z).normalize();
          normals.push(...n.toArray());
        };
        for(let u=0;u<steps;u++)for(let v=0;v<steps-u;v++){
          put(u,v);put(u+1,v);put(u,v+1);
          if(v+u<steps-1){put(u+1,v);put(u+1,v+1);put(u,v+1);}
        }
      }
      const shell=new T.BufferGeometry();
      shell.setAttribute('position',new T.Float32BufferAttribute(positions,3));
      shell.setAttribute('normal',new T.Float32BufferAttribute(normals,3));
      shell.setAttribute('uv',new T.Float32BufferAttribute(surfaceUV,2));
      return shell;
    };
    const craftMask=(parent,kind,base,detail)=>{
      if(!maskGeometry.has(kind))maskGeometry.set(kind,sculptMask(kind));
      const shell=maskGeometry.get(kind);
      const skin=K.add(shell,base,0,0,0,{parent,cast:false});
      skin.name='Casco vazado da máscara';
      const relief=[];
      for(const side of [-1,1]){
        const brow=[[side*.025,.069],[side*.051,.081],[side*.090,.081],[side*.112,.068]];
        const trace=p=>[p[0],p[1],faceBulge(p[0],p[1])+.013];
        relief.push([kyotoTube(brow.map(trace),.010,11),detail]);
        for(let i=0;i<2;i++){
          const y=-.007-i*.027;
          const cheek=[[side*.059,y+.016],[side*.093,y+.021],[side*.123,y+.031]].map(trace);
          relief.push([kyotoTube(cheek,.0049,8,5),i%2?0x9d6242:detail]);
        }
        if(kind==='oni'){
          const horn=[[side*.09,.133,.033],[side*.107,.169,.031],[side*.11,.208,.015],[side*.091,.239,0]];
          relief.push([statueLimb(horn,[.017,.019,.014,.003]),0xb79356]);
          relief.push([kyotoRod([side*.026,-.067,.052],[side*.028,-.087,.062],.007,.0028,7),0xc9b18a]);
        }else{
          const corner=[[side*.079,.111],[side*.101,.131],[side*.121,kind==='fox'?.170:.094]].map(trace);
          relief.push([kyotoTube(corner,.0056,9),detail]);
        }
      }
      const nose=carvedOval([.023,kind==='fox'?.039:.030,.026],[0,kind==='fox'?-.025:.004,.061],.036);
      relief.push([nose,kind==='fox'?0x74483d:0x9b5437]);
      if(kind!=='oni'){
        const smile=[[-.029,-.082,.056],[-.014,-.095,.057],[0,-.098,.060],[.019,-.096,.057],[.030,-.078,.056]];
        relief.push([kyotoTube(smile,.0044,10,5),detail]);
      }
      K.merge(relief,K.vcol({roughness:.66}),{parent,cast:false}).name='Sobrancelhas, nariz e detalhes';
      for(const s of [-1,1])
        K.torus(.013,.0032,rope,s*.133,.022,.025,{parent,cast:false,ry:Math.PI/2},4,12);
      return skin;
    };
    const oniMask=(()=>{
      const Z=-1.9,g=yatai(LX,Z,LR,{name:'Barraca de máscaras',txt:'お面',noren:'#2e4fa8',stripe:'#2e4fa8'});
      const rack=K.group(0,0,-.724,0,g);rack.name='Expositor de onze máscaras';
      const stained=K.mat(0x633f2c,{roughness:.76});
      const board=K.mat(0x474542,{roughness:.88});
      const shelves=[];
      for(const x of [-1.207,1.207]){
        shelves.push([MIRA_BEVELED_PANEL(T,.096,1.31,.073,.014).translate(x,1.701,0),0x7b5337]);
        shelves.push([MIRA_BEVELED_PANEL(T,.173,.109,.198,.015).translate(x,1.081,.020),0x684a38]);
      }
      for(const y of [1.18,1.840,2.308])
        shelves.push([MIRA_BEVELED_PANEL(T,2.412,.068,.199,.014).translate(0,y,.050),0x6d4a30]);
      for(let i=0;i<13;i++)
        shelves.push([new T.BoxGeometry(.047,1.121,.027).translate((i-6)*.173,1.746,-.032),0x684c3b]);
      K.merge(shelves,tileTrim,{parent:rack,cast:false});
      K.add(MIRA_BEVELED_PANEL(T,2.32,1.14,.044,.013),board,0,1.747,-.059,{parent:rack,cast:false});
      const kinds=['fox','oni','festival','fox','oni','festival','fox','festival','oni','fox','festival'];
      const coats=[0xc8b48e,0xad4f3d,0xaf7853,0xc9af73,0x5d7784,0xa5787c,0xd3c5a5,0x779178,0xa16a47,0xb5bba3,0xa87f58];
      const hue=[0x884139,0x6e382b,0x725342,0x7d4e41,0x45636a,0x7d5050,0x856153,0x536a57,0x854632,0x697563,0x895747];
      let count=0;
      for(let col=0;col<6;col++)for(let row=0;row<2;row++){
        if(col===2&&row===0)continue;
        const x=(col-2.5)*.403,y=row?1.554:2.023;
        const entry=K.group(x,y,.127,(col-2.5)*.02,rack);entry.name='Máscara no expositor '+(count+1);
        craftMask(entry,kinds[count],K.mat(coats[count],{roughness:.74}),hue[count]);
        K.add(kyotoTube([[x+.003,y+.178,.128],[x+.001,y+.249,.056],[x-.025,y+.287,.028]],.0048,9),
          rope,0,0,0,{parent:rack,cast:false});
        count++;
      }
      const display=K.group(-.080,.914,.473,0,g);display.name='Quatro máscaras no balcão';
      for(let i=0;i<4;i++){
        const stand=K.group((i-1.5)*.437,.076,0,(i%2-.5)*.27,display);
        stand.name='Máscara de bancada '+(i+1);
        K.add(MIRA_BEVELED_PANEL(T,.193,.041,.197,.018),stained,0,-.052,.033,{parent:stand,cast:false});
        const face=K.group(0,.084,0,0,stand);face.rotation.x=-.52;
        craftMask(face,kinds[i],K.mat(coats[i],{roughness:.71}),hue[i]);
        K.add(kyotoRod([0,-.036,-.018],[0,.123,-.026],.018,.015,8),woodM,0,0,0,{parent:stand,cast:false});
      }
      const winds=K.group(.993,.917,.428,0,g);winds.name='Vaso com cinco cata-ventos';
      K.lathe([[.08,0],[.115,.032],[.129,.265],[.134,.382],[.117,.401],
        [.103,.398],[.104,.370],[.097,.109],[.01,.086]],cookWood,0,0,0,{parent:winds,cast:false},23);
      for(const y of [.051,.261,.357])
        K.torus(.120,.011,woodD,0,y,0,{parent:winds,cast:false,rx:Math.PI/2},5,18);
      const pinwheelColors=[0xb14c46,0xc5964e,0x6a987d,0x648eac];
      for(let i=0;i<5;i++){
        const angle=i*2.399,dx=.083*Math.sin(angle),dz=.081*Math.cos(angle);
        const tip=[dx*1.38,.493+(i%3)*.081,dz*1.45+.016];
        const pole=K.group(0,0,0,0,winds);pole.name='Cata-vento '+(i+1);
        K.add(kyotoRod([dx,.091,dz],tip,.0058,.0043,7),bambooDry,0,0,0,{parent:pole,cast:false});
        const rotor=K.group(...tip,0,pole);rotor.name='Rotor de papel '+(i+1);
        for(let side=0;side<4;side++){
          const blade=carvedProfile([[.003,.006],[.078,-.022],[.104,.019],[.076,.079],[.052,.063]],.007,.002);
          const p=blade.attributes.position;
          for(let j=0;j<p.count;j++)
            p.setZ(j,p.getZ(j)+.024*Math.sin(p.getX(j)*14)*Math.cos(p.getY(j)*16));
          blade.computeVertexNormals();blade.rotateZ(side*Math.PI*.5);
          K.add(blade,K.mat(pinwheelColors[(side+i)%4],{roughness:.84}),0,0,0,{parent:rotor,cast:false});
        }
        K.sphere(.011,brass,0,0,.018,{parent:rotor,cast:false},10,7);
        K.tick((dt,t)=>{rotor.rotation.z=t*(2.4+i*.22)+i*.7+.22*Math.sin(t*.67+i);});
      }
      const pivot=K.group(-.026,3.002,.123,-Math.PI/2,g);
      pivot.name='Máscara de oni da missão';
      pivot.scale.setScalar(2.54);
      const lacquerRed=K.mat(0xb24c39,{roughness:.68,emissive:0x6d3224,emissiveIntensity:.27});
      const lacquerWhite=K.mat(0xb0aba0,{roughness:.75,emissive:0x617186,emissiveIntensity:.22});
      const m=craftMask(pivot,'oni',lacquerRed,0x6f352d);
      K.cyl(.026,.035,.52,woodD,-.026,2.585,.123,{parent:g,cast:false},10);
      K.torus(.032,.008,brass,-.026,2.861,.123,{parent:g,cast:false,rx:Math.PI/2},6,18);
      return {pivot,m,lacquerRed,lacquerWhite};
    })();
    let maskVersion=0;
    K.tell('mascara',live=>{
      const version=++maskVersion;
      oniMask.m.material=oniMask.lacquerWhite;
      const turn=e=>{if(version===maskVersion)oniMask.pivot.rotation.y=-Math.PI/2+e*Math.PI*2;};
      if(live)K.anim(1,turn);
      else turn(1);
    },()=>{
      maskVersion++;
      oniMask.pivot.rotation.y=-Math.PI/2;
      oniMask.m.material=oniMask.lacquerRed;
    });
    // --- pescaria de peixinhos dourados (direita, frente)
    const kingyo = (() => {
      const Z = 4.9, g = yatai(RX, Z, RR, { name: 'Barraca de pescaria', txt: '金魚すくい', noren: '#2e8ac8', stripe: '#2e8ac8', slots: [0.85] });
      const tx=4.42,tz=Z;
      const tank=K.group(0,.95,RX-tx,-RR,g);tank.name='Tanque raso de kingyo';
      const enamel=K.mat(0x285978,{roughness:.4,metalness:.22});
      const rim=K.mat(0x75b4cc,{roughness:.34,metalness:.24});
      const bottom=K.mat(0x306c79,{roughness:.68,emissive:0x143741,emissiveIntensity:.28});
      const bench=K.group(.27,-.07,0,0,tank);bench.name='Apoio do tanque e das tigelas';
      K.add(MIRA_BEVELED_PANEL(T,.69,.065,2.50,.012),woodM,0,-.013,0,{parent:bench,cast:false});
      K.add(MIRA_BEVELED_PANEL(T,.231,.031,1.51,.009),woodL,.239,.020,0,{parent:bench,cast:false});
      for(const z of [-1.08,1.08])
        K.add(kyotoRod([-.28,-.18,z],[.21,-.040,z],.025,.028,8),woodD,0,0,0,{parent:bench,cast:false});
      const tankPanels=K.group(0,0,0,0,tank);tankPanels.name='Bacia vazada de esmalte';
      const panelBox=(w,h,d,x,y,z,m)=>K.add(MIRA_BEVELED_PANEL(T,w,h,d,.008),m,x,y,z,{parent:tankPanels,cast:false});
      panelBox(.8,.046,2.5,0,-.023,0,enamel);
      panelBox(.731,.022,2.43,0,.004,0,bottom);
      for(const side of [-1,1]){
        panelBox(.04,.103,2.5,side*.38,.044,0,enamel);
        panelBox(.054,.021,2.505,side*.38,.095,0,rim);
        panelBox(.723,.102,.04,0,.044,side*1.23,enamel);
        panelBox(.737,.020,.055,0,.095,side*1.227,rim);
        for(const z of [-.84,0,.84])
          K.sphere(.013,rim,side*.402,.044,z,{parent:tankPanels,cast:false,s:[.40,1,1]},8,6);
      }
      const ripple=K.canvasTex(128,256,(ctx,w,h)=>{
        ctx.fillStyle='#b1e4eb';ctx.fillRect(0,0,w,h);
        const rng=K.rng(414);
        for(let i=0;i<35;i++){
          const x=rng()*w,y=rng()*h;
          ctx.strokeStyle=i%2?'rgba(215,246,239,.27)':'rgba(71,164,195,.19)';
          ctx.lineWidth=1+rng()*2;
          ctx.beginPath();ctx.ellipse(x,y,9+rng()*35,2+rng()*9,.16,0,Math.PI*(.6+rng()));ctx.stroke();
        }
      });
      const pool=K.add(new T.PlaneGeometry(.728,2.416).rotateX(-Math.PI/2),
        K.texMat(ripple,{color:0x82d1e4,roughness:.28,metalness:.11,transparent:true,
          opacity:.27,depthWrite:false,relief:.10,emissive:0x357689,emissiveIntensity:.33}),
        0,.079,0,{parent:tank,cast:false});
      pool.name='Superfície translúcida do tanque';
      const eye=0x201e24;
      const bodyGeometry=K.juntar([
        [new T.SphereGeometry(1,12,8).scale(.045,.015,.020),0xffecdd],
        [new T.SphereGeometry(1,9,6).scale(.022,.013,.018).translate(.028,.001,0),0xffe5c4],
        [new T.SphereGeometry(1,7,5).scale(.007,.004,.008).translate(.048,-.001,0),0xf2be8a],
        ...[-1,1].flatMap(s=>[
          [new T.SphereGeometry(.0046,7,5).translate(.032,.004,s*.016),eye],
          [new T.SphereGeometry(.0017,5,4).translate(.034,.0055,s*.019),0xfef4e7]
        ])
      ]);
      const tailGeometry=carvedProfile([[.002,0],[-.015,-.006],[-.038,-.016],[-.055,-.012],
        [-.039,0],[-.057,.012],[-.042,.016],[-.017,.008]],.002,.0015).rotateX(Math.PI*.35);
      const finGeometry=K.juntar([
        [carvedProfile([[-.028,.008],[-.005,.025],[.018,.014],[.027,.008]],.002,.001).scale(1,.82,1),0xffecc8],
        ...[-1,1].map(s=>[carvedProfile([[.021,0],[-.002,-.012],[-.029,-.015],[-.016,0]],.002,.001)
          .rotateX(s*.74).translate(0,-.002,s*.016),0xffe5c4])
      ]);
      const fishStyle=(body,fin)=>[
        K.mat(body,{vertexColors:true,roughness:.45,emissive:body,emissiveIntensity:.16}),
        K.mat(fin,{vertexColors:true,roughness:.52,emissive:fin,emissiveIntensity:.09}),
        K.mat(fin,{roughness:.56,emissive:fin,emissiveIntensity:.09})
      ];
      const fishColors=[
        fishStyle(0xff8138,0xe84927),fishStyle(0xffb190,0xf36f55),
        fishStyle(0x4b4e62,0x34394c),fishStyle(0xffffae,0xfcb049)
      ];
      const normalGold=fishStyle(0xffd84c,0xf68a20),swappedGold=fishStyle(0x393c56,0x26273b);
      const fishModel=(name,parent,x,y,z,s,colors)=>{
        const f=K.group(x,y,z,0,parent);f.name=name;f.scale.setScalar(s);
        K.add(bodyGeometry,colors[0],0,0,0,{parent:f,cast:false}).name='Corpo e olhos do kingyo';
        K.add(finGeometry,colors[1],0,0,0,{parent:f,cast:false}).name='Nadadeiras do kingyo';
        const tail=K.add(tailGeometry,colors[2],-.041,0,0,{parent:f,cast:false});
        tail.name='Cauda móvel do kingyo';
        return {f,tail};
      };
      const shoal=K.group(0,0,0,0,tank);shoal.name='Cardume de dezesseis peixes';
      const fish=[];
      for(let i=0;i<16;i++){
        const colors=i===0?normalGold:i%5===0?fishColors[2]:fishColors[i%4===2?3:i%2];
        const model=fishModel(i===0?'Peixe dourado da missão':'Kingyo '+(i+1),shoal,0,.045,0,i===0?1.35:.85+(i%4)*.10,colors);
        fish.push({...model,ph:R()*6,sp:(.4+R()*.6)*(R()<.5?-1:1),rx:.07+R()*.18,rz:.31+R()*.55,cz:(R()-.5)*.33});
      }
      K.tick((dt,t)=>{
        for(const {f,tail,ph,sp,rx,rz,cz} of fish){
          const a=t*sp+ph,dx=-Math.sin(a)*rx*sp,dz=Math.cos(a)*rz*sp;
          f.position.set(Math.cos(a)*rx,.042+Math.sin(a*2+ph)*.005,cz+Math.sin(a)*rz);
          f.rotation.y=Math.atan2(-dz,dx);
          tail.rotation.y=Math.sin(t*9+ph)*.54;
        }
        ripple.offset.set(t*.017,t*.039);
      });
      const tools=K.group(0,0,0,0,tank);tools.name='Cinco poi de papel e três tigelas';
      const ricePaper=K.mat(0xf6e9cb,{transparent:true,opacity:.63,depthWrite:false,roughness:.9,side:T.DoubleSide});
      const ceramic=K.mat(0xece5d2,{roughness:.39}), blueCeramic=K.mat(0x4b86ad,{roughness:.41});
      const scoopColors=[0x7fb5d0,0xeb9b82,0xd8bd7b,0xaab9b2,0x8f9fc8].map(c=>K.mat(c,{roughness:.68}));
      for(let i=0;i<5;i++){
        const scoop=K.group(-.435,.074,-1.02+i*.445,.45+(i%2)*.33,tools);
        scoop.name='Poi de papel '+(i+1);
        K.torus(.049,.005,scoopColors[i],0,0,0,{parent:scoop,rx:Math.PI/2,cast:false},6,16);
        K.add(new T.CircleGeometry(.047,16).rotateX(-Math.PI/2),ricePaper,0,-.001,0,{parent:scoop,cast:false});
        K.add(kyotoRod([0,0,.046],[0,.008,.146],.005,.004,6),scoopColors[i],0,0,0,{parent:scoop,cast:false});
      }
      for(let i=0;i<3;i++){
        const bowl=K.group(.505,-.036,-.6+i*.4,0,tools);bowl.name='Tigela aberta de kingyo '+(i+1);
        K.lathe([[0,0],[.064,0],[.064,.009],[.073,.022],[.084,.053],[.081,.060],[.074,.055],
          [.066,.026],[.052,.013],[0,.013]],ceramic,0,0,0,{parent:bowl,cast:false},16);
        K.torus(.080,.0034,blueCeramic,0,.057,0,{parent:bowl,rx:Math.PI/2,cast:false},5,16);
      }
      const market=K.group(-.37,.84,0,0,tank);market.name='Nove sacos de peixes e varal';
      const bagFilm=K.mat(0xb2dfec,{roughness:.24,metalness:.08,transparent:true,opacity:.28,depthWrite:false});
      const bagWater=K.mat(0x69b3c5,{roughness:.33,transparent:true,opacity:.27,depthWrite:false,side:T.DoubleSide});
      const bagOutline=K.mat(0xa6a594,{roughness:.53});
      const sackShape=[[0,-.11],[.033,-.109],[.065,-.077],[.071,-.038],[.065,.006],
        [.034,.060],[.013,.092],[.015,.103],[.030,.123],[.020,.126]];
      K.box(.035,.035,2.6,woodD,0,0,0,{parent:market,cast:false});
      for(const z of [-1.24,1.24])
        K.add(kyotoRod([0,0,z],[.48,0,z],.015,.018,7),woodM,0,0,0,{parent:market,cast:false});
      for(let i=0;i<9;i++){
        const z=-1.19+i*.296,y=-.272+(i%2)*.055;
        const bag=K.group(0,y,z,.4*(i%4)-.55,market);bag.name='Saco de feira com peixe '+(i+1);
        K.lathe(sackShape,bagFilm,0,0,0,{parent:bag,cast:false},12);
        K.add(new T.CircleGeometry(.068,12).rotateX(-Math.PI/2),bagWater,0,-.022,0,{parent:bag,cast:false});
        K.torus(.016,.003,bagOutline,0,.096,0,{parent:bag,rx:Math.PI/2,cast:false},5,10);
        K.add(kyotoRod([0,.105,0],[0,-y,0],.002,.002,5),bagOutline,0,0,0,{parent:bag,cast:false});
        fishModel('Peixe embalado '+(i+1),bag,0,-.053,0,.74,fishColors[i%4]);
      }
      // Lanterna suspensa de papel em forma de peixe.
      const lg=K.group(RX+.2,3.0,Z,0);
      lg.name='Lanterna de peixe da barraca Kingyo';
      const fishPaper=K.canvasTex(256,128,(ctx,w,h)=>{
        const rng=K.rng(386);
        ctx.fillStyle='#e6d1aa';ctx.fillRect(0,0,w,h);
        for(let y=4,row=0;y<h;y+=11,row++)for(let x=-13;x<=w;x+=19){
          const dx=x+(row%2)*9.5;
          ctx.fillStyle=row%2?'rgba(125,91,76,.16)':'rgba(232,200,148,.22)';
          ctx.beginPath();ctx.ellipse(dx,y,9,7,0,0,Math.PI*2);ctx.fill();
          ctx.strokeStyle='rgba(106,71,60,.36)';ctx.lineWidth=1.1;
          ctx.beginPath();ctx.ellipse(dx,y,9,7,0,.11,Math.PI-.11);ctx.stroke();
        }
        for(let i=0;i<550;i++){
          ctx.fillStyle='rgba(255,244,209,.21)';
          ctx.fillRect(rng()*w,rng()*h,1+rng()*2,1);
        }
      });
      const fishGold=0xe48143,fishBlue=0x5489c8;
      const lm=K.texMat(fishPaper,{
        color:fishGold,roughness:.83,relief:.22,side:T.DoubleSide,emissive:0xff743a,
        emissiveMap:fishPaper,emissiveIntensity:.62
      });
      const frameMat=K.mat(0x794031,{roughness:.63,metalness:.20});
      const thread=K.mat(0xc19662,{roughness:.71,metalness:.10});
      const eyeDark=K.mat(0x311d22,{roughness:.47});
      const position=[],uv=[],faces=[];
      const rings=22,sides=22;
      const silhouette=u=>Math.pow(Math.sin(Math.PI*u),.64);
      for(let j=0;j<=rings;j++){
        const u=j/rings,z=-.438+u*.942;
        const rib=.005*Math.cos(j*Math.PI);
        for(let i=0;i<=sides;i++){
          const a=i/sides*Math.PI*2,b=  .035+.248*silhouette(u)+rib;
          position.push(Math.cos(a)*b,Math.sin(a)*b*.81+.027*Math.sin(u*Math.PI),z);
          uv.push(i/sides,u);
        }
      }
      for(let j=0;j<rings;j++)for(let i=0;i<sides;i++){
        const a=j*(sides+1)+i,b=a+sides+1;
        faces.push(a,a+1,b,b,a+1,b+1);
      }
      const bodyGeo=new T.BufferGeometry();
      bodyGeo.setAttribute('position',new T.Float32BufferAttribute(position,3));
      bodyGeo.setAttribute('uv',new T.Float32BufferAttribute(uv,2));
      bodyGeo.setIndex(faces);
      bodyGeo.computeVertexNormals();
      K.add(bodyGeo,lm,0,0,0,{parent:lg,cast:false}).name='Corpo de papel escamado';
      K.torus(.036,.009,thread,0,0,-.441,{parent:lg,cast:false},6,14);
      K.torus(.039,.009,frameMat,0,0,.504,{parent:lg,cast:false},6,14);
      const mouth=K.group(0,.002,.508,0,lg);mouth.name='Boca da lanterna';
      K.sphere(.025,eyeDark,0,0,0,{parent:mouth,cast:false,s:[1,.58,.31]},10,7);
      const fins=K.group(0,0,0,0,lg);fins.name='Nadadeiras de papel texturizado';
      const panel=(outline,depth,ry,rx,x,y,z,parent=fins)=>{
        const fin=carvedProfile(outline,depth,.007);
        const v=fin.attributes.position,tex=fin.attributes.uv;
        fin.computeBoundingBox();
        const min=fin.boundingBox.min,max=fin.boundingBox.max;
        for(let i=0;i<tex.count;i++)tex.setXY(i,(v.getX(i)-min.x)/(max.x-min.x),(v.getY(i)-min.y)/(max.y-min.y));
        return K.add(fin,lm,x,y,z,{parent,cast:false,ry,rx});
      };
      panel([[-.2,0],[-.107,.029],[-.085,.115],[0,.174],[.088,.067],[.183,0]],.025,
        Math.PI*.5,-.074,0,.204,-.08);
      for(const side of [-1,1]){
        panel([[-.032,.035],[.083,.060],[.144,.013],[.188,-.101],[.03,-.071]],.019,
          -side*.82,-side*.32,side*.197,-.085,.082);
        K.sphere(.051,thread,side*.188,.083,.326,{parent:lg,cast:false,s:[.56,1,1]},13,9);
        K.sphere(.038,eyeDark,side*.207,.083,.328,{parent:lg,cast:false,s:[.44,1,1]},13,9);
        K.sphere(.011,K.mat(0xe9d2a0),side*.221,.099,.338,{parent:lg,cast:false},8,6);
        K.add(kyotoTube([[side*.243,.094,.206],[side*.260,.004,.190],[side*.236,-.097,.199]],.009,12),
          frameMat,0,0,0,{parent:lg,cast:false});
      }
      const tail=K.group(0,0,-.433,0,lg);tail.name='Cauda articulada da lanterna';
      const tailOutline=[[0,-.030],[.123,-.109],[.293,-.174],[.288,-.08],[.207,0],[.293,.136],
        [.232,.171],[.116,.110],[0,.029]];
      panel(tailOutline,.038,Math.PI*.5,0,0,0,0,tail);
      for(const y of [-.113,0,.117])
        K.add(kyotoTube([[.013,0,-.016],[.028,y*.40,-.127],[.025,y*.77,-.234]],.006,10),
          thread,0,0,0,{parent:tail,cast:false});
      const mount=K.group(RX+.2,0,Z);
      mount.name='Haste e garfo do peixe';
      K.cyl(.020,.027,.53,woodD,0,2.545,0,{parent:mount,cast:false},9);
      for(const side of [-1,1])
        K.add(kyotoRod([0,2.79,0],[0,2.968,side*.18],.020,.009,8),iron,0,0,0,{parent:mount,cast:false});
      const lh=K.halo(0,.028,0,.66,0xff6028,.23,lg);
      lh.name='Halo do peixe de papel';
      K.pool(tx,tz,.6,0x30c0ff,.17,1.037);
      K.tick((dt,t)=>{
        lg.position.y=3.0+Math.sin(t*1.4)*.027;
        lg.rotation.z=Math.sin(t*1.2)*.062;
        tail.rotation.y=Math.sin(t*3.4)*.23;
      });
      return {lg,lm,lh,fishGold,fishBlue,gold:fish[0].f,normalGold,swappedGold};
    })();
    let fishLanternVersion=0;
    K.tell('peixe',live=>{
      const take=++fishLanternVersion;
      kingyo.lm.color.set(kingyo.fishBlue);
      kingyo.lm.emissive.set(0x539fff);
      kingyo.lh.material.color.set(0x3080ff).multiplyScalar(.40);
      kingyo.gold.children.forEach((mesh,i)=>{mesh.material=kingyo.swappedGold[i];});
      if(live)K.anim(1.2,e=>{
        if(take===fishLanternVersion)kingyo.lg.scale.setScalar(1+Math.sin(e*Math.PI*3)*.16);
      });
    },()=>{
      fishLanternVersion++;
      kingyo.lm.color.set(kingyo.fishGold);
      kingyo.lm.emissive.set(0xff743a);
      kingyo.lh.material.color.set(0xff6028).multiplyScalar(.23);
      kingyo.gold.children.forEach((mesh,i)=>{mesh.material=kingyo.normalGold[i];});
      kingyo.lg.scale.setScalar(1);
    });
    // --- shateki (direita, meio)
    const shateki=(()=>{
      const Z=1.5,g=yatai(RX,Z,RR,{name:'Barraca de tiro ao alvo',txt:'射的',noren:'#1b6a3a',stripe:'#1b6a3a'});
      const shelf=K.group(0,0,0,0,g);shelf.name='Expositor de três andares do shateki';
      const shelfTrim=K.mat(0xae7743,{roughness:.68}), toySkin=K.mat(0xffddac,{roughness:.57});
      const ink=K.mat(0x31202a,{roughness:.65}), eyeWhite=K.mat(0xfdf0d6,{roughness:.52});
      const colors=[0xcd3b4e,0xe9b849,0x459b8a,0xce7747,0x9c79b1,0xe1ccb1,0x527fb7];
      const toys=colors.map(c=>K.mat(c,{roughness:.41,emissive:c,emissiveIntensity:.10}));
      const red=K.mat(0xc92324,{roughness:.32,emissive:0x872423,emissiveIntensity:.32});
      const toyParts={cast:false};
      const daruma=(parent,color)=>{
        const o={parent,...toyParts};
        K.add(new T.LatheGeometry([[0,0],[.129,0],[.163,.025],[.194,.095],[.197,.183],
          [.174,.272],[.126,.345],[.069,.384],[0,.400]].map(p=>new T.Vector2(...p)),24)
          .scale(1,1,.91),color,0,0,0,o);
        K.sphere(1,toySkin,0,.253,.126,{...o,s:[.116,.093,.047]},16,10);
        for(const side of [-1,1]){
          K.sphere(.031,eyeWhite,side*.043,.254,.163,{...o,s:[1,.95,.58]},9,6);
          K.sphere(.015,ink,side*.043,.254,.182,{...o,s:[1,1,.49]},8,6);
          K.add(kyotoTube([[side*.017,.287,.165],[side*.049,.299,.163],[side*.077,.287,.152]],.006,6),
            ink,0,0,0,o);
          K.add(kyotoTube([[side*.015,.223,.166],[side*.047,.210,.159],[side*.078,.219,.148]],.0045,6),
            ink,0,0,0,o);
          K.add(kyotoTube([[side*.11,.169,.143],[side*.14,.141,.126],[side*.15,.103,.112]],.0052,6),
            K.gold,0,0,0,o);
        }
        K.add(kyotoRod([-.043,.097,.165],[.043,.097,.165],.006,.006,6),K.gold,0,0,0,o);
        K.add(kyotoRod([0,.076,.165],[0,.128,.169],.005,.005,6),K.gold,0,0,0,o);
      };
      for(let row=0;row<3;row++){
        const y=1.4+row*.32;
        K.add(MIRA_BEVELED_PANEL(T,2.4,.047,.327,.009),woodL,0,y,-.75,{parent:shelf,cast:false});
        K.box(2.398,.024,.028,shelfTrim,0,y+.009,-.579,{parent:shelf,cast:false});
        for(const x of [-.94,.94])
          K.add(kyotoRod([x,y-.13,-.90],[x,y-.022,-.661],.023,.025,7),woodD,0,0,0,{parent:shelf,cast:false});
        for(let i=0;i<9;i++){
          if(row===2&&i===4)continue;
          const p=K.group(-1.05+i*.26,y+.025,-.744,.18*((i%3)-1),shelf);
          p.name='Prêmio shateki '+(row*9+i+1);
          const color=toys[(i+row*3)%toys.length],o={parent:p,cast:false};
          switch((i+row)%4){
            case 0:
              p.scale.setScalar(.45);
              daruma(p,color);
              break;
            case 1:
              K.lathe([[0,0],[.040,0],[.047,.016],[.038,.104],[.028,.127],[0,.137]],color,0,0,0,o,12);
              K.torus(.040,.0037,K.gold,0,.044,0,{...o,rx:Math.PI/2},5,12);
              K.sphere(.044,toySkin,0,.158,0,{...o,s:[1,1,.87]},11,7);
              K.sphere(.044,ink,0,.178,-.007,{...o,s:[1,.68,.91]},11,7);
              for(const x of [-.015,.015])K.sphere(.004,ink,x,.158,.037,o,6,4);
              break;
            case 2:
              K.sphere(.05,color,0,.051,0,{...o,s:[1,.95,.84]},11,7);
              K.sphere(.044,toySkin,0,.106,.012,o,10,7);
              for(const side of [-1,1]){
                K.sphere(.022,color,side*.034,.14,.008,{...o,s:[.88,1.2,.70]},8,6);
                K.sphere(.005,ink,side*.016,.112,.051,o,6,4);
              }
              K.sphere(.008,ink,0,.098,.055,o,6,4);
              break;
            default:
              K.add(MIRA_BEVELED_PANEL(T,.135,.133,.110,.009),color,0,.068,0,o);
              K.box(.144,.024,.12,color,0,.129,0,o);
              K.box(.024,.143,.124,toySkin,0,.074,0,o);
              for(const side of [-1,1])
                K.torus(.017,.0037,toySkin,side*.013,.153,.01,{...o,rz:side*.34},5,10);
          }
        }
      }
      const dg=K.group(0,2.064,-.746,0,shelf);dg.name='Daruma grande da missão';
      daruma(dg,red);
      const catchShelf=K.group(0,1.685,-.532,0,shelf);catchShelf.name='Aparador do daruma';
      K.add(MIRA_BEVELED_PANEL(T,.441,.034,.279,.008),woodL,0,0,0,{parent:catchShelf,cast:false});
      for(const x of [-.175,.175])
        K.add(kyotoRod([x,-.087,-.135],[x,-.017,.095],.016,.016,7),woodD,0,0,0,{parent:catchShelf,cast:false});
      const targetIvory=K.mat(0xf1dcc0,{roughness:.58,emissive:0xe2ba92,emissiveIntensity:.25});
      const paint=(c,light)=>K.mat(c,{roughness:.56,emissive:c,emissiveIntensity:light});
      const redBands=[paint(0xc42c2a,.50),paint(0x882934,.41),paint(0xe74e31,.63)];
      const blueBands=[paint(0x2c86dc,.86),paint(0x3058b0,.75),paint(0x49bcf3,1.07)];
      const target=(parent,name,x,y,z,r)=>{
        const disc=K.group(x,y,z,0,parent);disc.name=name;
        const o={parent:disc,cast:false};
        K.cyl(r*1.033,r*1.037,.058,woodD,0,0,0,{...o,rx:Math.PI/2},32);
        K.cyl(r*.987,r*.987,.016,targetIvory,0,0,.031,{...o,rx:Math.PI/2},32);
        K.torus(r*.997,.011,shelfTrim,0,0,.036,o,6,36);
        const rings=[[r*.795,r*.967],[r*.416,r*.604],[0,r*.222]].map(([inner,outer],i)=>
          K.add(inner===0?new T.CircleGeometry(outer,36):new T.RingGeometry(inner,outer,36),
            redBands[i],0,0,.040+i*.001,o));
        rings.forEach((ring,i)=>{ring.name='Faixa pintada do alvo '+(i+1);});
        for(let i=0;i<6;i++){
          const a=i*Math.PI/3;
          K.sphere(.011,K.brass,Math.cos(a)*r,Math.sin(a)*r,.045,{...o,s:[1,1,.49]},8,6);
        }
        return {disc,rings};
      };
      const mount=K.group(.85,2,-.64,0,g);mount.name='Suporte traseiro do alvo pequeno';
      K.box(.096,.78,.074,woodD,0,-.13,-.052,{parent:mount,cast:false});
      K.box(.046,.049,.181,shelfTrim,0,0,.023,{parent:mount,cast:false});
      const indoor=target(mount,'Alvo de bancada do shateki',0,0,.147,.34);
      const post=K.group(RX-.1,2.95,Z+.15,-.25);post.name='Haste fixa do alvo grande';
      K.cyl(.045,.065,.505,woodD,0,-.219,-.042,{parent:post,cast:false},10);
      K.cyl(.055,.055,.143,iron,0,0,-.010,{parent:post,cast:false,rx:Math.PI/2},14);
      K.cyl(.034,.034,.023,K.brass,0,0,.071,{parent:post,cast:false,rx:Math.PI/2},12);
      const sg=K.group(0,0,0,0,post);sg.name='Placa e eixo do shateki';
      K.cyl(.033,.039,.437,woodD,0,.192,-.035,{parent:sg,cast:false},10);
      K.torus(.036,.008,K.brass,0,.235,-.035,{parent:sg,rx:Math.PI/2,cast:false},5,12);
      const outdoor=target(sg,'Alvo grande sobre a barraca',0,.55,.012,.60);

      const kiosk=K.group(0,0,0,0,g);kiosk.name='Jogos de rolha e bandeja do shateki';
      const paintedWood=K.mat(0x9f6940,{roughness:.46}), cream=K.mat(0xe9c68e,{roughness:.53});
      const carnival=K.mat(0x487b72,{roughness:.48});
      for(let i=0;i<3;i++){
        const rest=K.group(-.8+i*.60,.911,.43,.15*(i-1),kiosk);rest.name='Brinquedo de rolha '+(i+1);
        const o={parent:rest,cast:false};
        K.add(carvedProfile([[-.235,-.018],[-.209,-.024],[-.101,-.011],[.052,-.014],[.209,-.010],
          [.217,.022],[.061,.027],[-.129,.037],[-.233,.028]],.066,.009).rotateY(Math.PI/2),
          paintedWood,0,.050,0,o);
        K.cyl(.021,.024,.36,carnival,0,.080,-.269,{...o,rx:Math.PI/2},9);
        K.cyl(.026,.022,.045,cream,0,.080,-.447,{...o,rx:Math.PI/2},10);
        K.add(MIRA_BEVELED_PANEL(T,.125,.029,.105,.005),woodD,0,.014,.109,o);
      }
      const tray=K.group(.98,.919,.43,0,kiosk);tray.name='Dez rolhas na bandeja';
      const cork=K.mat(0xc9a36a,{roughness:.92});
      K.add(MIRA_BEVELED_PANEL(T,.259,.019,.179,.005),woodD,0,0,0,{parent:tray,cast:false});
      for(const side of [-1,1]){
        K.box(.261,.021,.014,shelfTrim,0,.012,side*.084,{parent:tray,cast:false});
        K.box(.014,.021,.157,shelfTrim,side*.123,.012,0,{parent:tray,cast:false});
      }
      for(let i=0;i<10;i++)
        K.cyl(.016,.012,.034,cork,(i%5-2)*.042,.026,(Math.floor(i/5)-.5)*.06,
          {parent:tray,cast:false,rx:(i%4===0?.51:0),rz:(i%3===0?.29:0)},9);
      const change=(active)=>{
        const bands=active?blueBands:redBands;
        for(const sign of [indoor,outdoor])sign.rings.forEach((ring,i)=>{ring.material=bands[i];});
      };
      return {dg,sg,disc:indoor.disc,change};
    })();
    let shatekiVersion=0;
    K.tell('alvo',live=>{
      const take=++shatekiVersion;
      shateki.change(true);
      if(!live){
        shateki.dg.rotation.x=1.4;
        shateki.dg.position.y=1.864;
        shateki.sg.rotation.z=0;
        shateki.disc.scale.setScalar(1);
        return;
      }
      K.anim(1,e=>{
        if(take===shatekiVersion)shateki.sg.rotation.z=Math.sin(e*Math.PI*3)*.4*(1-e);
      });
      K.anim(.9,e=>{
        if(take!==shatekiVersion)return;
        shateki.dg.rotation.x=e*1.4;
        shateki.dg.position.y=2.064-e*.20;
        shateki.disc.scale.setScalar(1+Math.sin(e*Math.PI)*.4);
      });
    },()=>{
      shatekiVersion++;
      shateki.change(false);
      shateki.sg.rotation.z=0;
      shateki.dg.rotation.x=0;
      shateki.dg.position.y=2.064;
      shateki.disc.scale.setScalar(1);
    });
    // --- maçã do amor e algodão-doce (direita, fundo)
    {
      const Z=-1.9,g=yatai(RX,Z,RR,{name:'Barraca de maçã e algodão-doce',txt:'りんご飴',
        noren:'#d84a6a',stripe:'#d84a6a',panel:'#fff0f4',ink:'#d84a6a'});
      const tray=K.group(-.15,.909,.50,0,g);tray.name='Bandeja e 24 maçãs caramelizadas';
      const enamel=K.mat(0xeadad2,{roughness:.44,metalness:.22}), trayEdge=K.mat(0xc86370,{roughness:.42});
      const stick=K.mat(0xd6a973,{roughness:.73}), wire=K.mat(0x8d777b,{roughness:.42,metalness:.46});
      const glazed=K.mat(0xd92631,{roughness:.17,metalness:.16,emissive:0x8c0916,emissiveIntensity:.44});
      const blush=K.mat(0xc01928,{roughness:.22,metalness:.12,emissive:0x8c0916,emissiveIntensity:.37});
      K.add(MIRA_BEVELED_PANEL(T,1.88,.028,.492,.009),enamel,0,.013,0,{parent:tray,cast:false});
      for(const side of [-1,1]){
        K.add(MIRA_BEVELED_PANEL(T,1.891,.033,.027,.007),trayEdge,0,.035,side*.238,{parent:tray,cast:false});
        K.add(MIRA_BEVELED_PANEL(T,.027,.034,.470,.007),trayEdge,side*.932,.035,0,{parent:tray,cast:false});
      }
      const fruitGeo=new T.LatheGeometry([[0,-.043],[.021,-.050],[.041,-.040],[.052,-.020],
        [.058,.006],[.054,.032],[.041,.048],[.023,.050],[.010,.041],[0,.038]]
        .map(p=>new T.Vector2(...p)),18);
      const vertices=fruitGeo.attributes.position;
      for(let i=0;i<vertices.count;i++){
        const x=vertices.getX(i),y=vertices.getY(i),z=vertices.getZ(i),a=Math.atan2(z,x);
        const bumps=Math.cos(a*5)*T.MathUtils.smoothstep(Math.abs(y),.010,.048);
        vertices.setXYZ(i,x*(1+.09*bumps),y+.004*bumps*Math.sign(y),z*(1+.09*bumps));
      }
      fruitGeo.computeVertexNormals();
      const apples=[[],[]],skewers=[],drips=[];
      for(let row=0;row<3;row++){
        const z=(row-1)*.143;
        for(const off of [-.038,.038])
          K.add(kyotoRod([-.873,.090,z+off],[.841,.090,z+off],.004,.004,6),wire,0,0,0,{parent:tray,cast:false});
        for(const x of [-.861,.829])
          K.add(kyotoRod([x,.028,z],[x,.090,z],.006,.006,6),wire,0,0,0,{parent:tray,cast:false});
        for(let i=0;i<8;i++){
          const x=-.851+i*.222,scale=.88+((i*3+row)%5)*.046,angle=i*1.84+row*.73,y=.167+(i%2)*.008;
          apples[(i+row)%4===0?1:0].push([x,y,z,angle,scale]);
          skewers.push([x,.103+(i%2)*.004,z,0,[1,1+(i%2)*.04,1]]);
          drips.push([x+.012*Math.cos(angle),y-.043,z+.012*Math.sin(angle),angle,[.66,1.19,.66]]);
          const loop=new T.TorusGeometry(.020,.0031,5,10).rotateX(Math.PI/2);
          K.add(loop,wire,x,.091,z,{parent:tray,cast:false});
        }
      }
      K.inst(fruitGeo,glazed,apples[0],{parent:tray,cast:false}).name='Maçãs com cobertura carmim';
      K.inst(fruitGeo,blush,apples[1],{parent:tray,cast:false}).name='Maçãs com cobertura rubi';
      K.inst(new T.CylinderGeometry(.005,.006,.155,7),stick,skewers,{parent:tray,cast:false});
      K.inst(new T.SphereGeometry(.012,8,6),glazed,drips,{parent:tray,cast:false});

      const hanging=K.group(0,2.45,-.6,0,g);hanging.name='Varal com dez porções de algodão-doce';
      const ties=K.mat(0xae6573,{roughness:.73});
      const film=K.mat(0xffe9d8,{roughness:.28,transparent:true,opacity:.25,depthWrite:false,metalness:.08});
      const sugarCanvas=K.canvasTex(128,128,(ctx,w,h)=>{
        const rng=K.rng(716);ctx.fillStyle='#e5d4cf';ctx.fillRect(0,0,w,h);
        for(let i=0;i<560;i++){
          const x=rng()*w,y=rng()*h;
          ctx.strokeStyle=i%2?'rgba(255,248,240,.38)':'rgba(190,145,158,.22)';
          ctx.lineWidth=.42+rng()*.94;
          ctx.beginPath();ctx.moveTo(x,y);ctx.quadraticCurveTo(x+2,y-4,x+7+rng()*10,y+1);ctx.stroke();
        }
      });
      const candyColors=[0xfa96ab,0x8fdfc7,0xf0cb79,0xb697e2,0xffa67e];
      const sugar=candyColors.map(color=>K.texMat(sugarCanvas,{
        color,roughness:.95,relief:.14,emissive:color,emissiveIntensity:.17
      }));
      const wrapperGeo=new T.LatheGeometry([[0,-.133],[.041,-.131],[.085,-.108],[.102,-.059],
        [.105,.009],[.083,.076],[.035,.112],[.014,.135],[.021,.153],[.034,.166],[.024,.170]]
        .map(p=>new T.Vector2(...p)),14).scale(1,1,.69);
      const wrapper=wrapperGeo.attributes.position;
      for(let i=0;i<wrapper.count;i++){
        const x=wrapper.getX(i),y=wrapper.getY(i),z=wrapper.getZ(i),a=Math.atan2(z,x);
        const crease=.055*Math.cos(a*7+y*19);
        wrapper.setXYZ(i,x*(1+crease),y+Math.abs(x)*crease,z*(1+crease));
      }
      wrapperGeo.computeVertexNormals();
      K.box(2.5,.038,.038,woodL,0,0,0,{parent:hanging,cast:false});
      for(const side of [-1,1])
        K.add(kyotoRod([side*1.23,0,0],[side*1.23,-.024,-.32],.015,.015,7),woodD,0,0,0,{parent:hanging,cast:false});
      for(let i=0;i<10;i++){
        const x=-1.1+i*.244,y=-.695+(i%2)*.111;
        const bag=K.group(x,y,0,.44*((i%3)-1),hanging);bag.name='Algodão-doce embalado '+(i+1);
        const o={parent:bag,cast:false};
        K.add(wrapperGeo,film,0,0,0,o);
        K.sphere(1,sugar[i%5],0,-.032,0,{...o,s:[.077,.091,.056]},13,9);
        K.sphere(1,sugar[i%5],.027,.019,.015,{...o,s:[.051,.051,.032]},10,8);
        K.sphere(1,sugar[i%5],-.024,.039,-.012,{...o,s:[.047,.057,.031]},10,8);
        K.torus(.015,.0037,ties,0,.132,0,{...o,rx:Math.PI/2},6,10);
        K.add(kyotoRod([0,.144,0],[0,-y,0],.0026,.0026,5),ties,0,0,0,o);
      }

      const spinner=K.group(.94,.906,.46,0,g);spinner.name='Máquina de algodão-doce com cuba aberta';
      const painted=K.mat(0x944c64,{roughness:.42,metalness:.29});
      const steel=K.mat(0xb1a8b3,{roughness:.35,metalness:.56}), pale=K.mat(0xb78491,{roughness:.48,metalness:.17});
      const o={parent:spinner,cast:false};
      K.add(MIRA_BEVELED_PANEL(T,.370,.208,.346,.027),painted,0,.12,0,o);
      for(const x of [-.118,.118])for(const z of [-.118,.118])
        K.cyl(.029,.025,.036,woodD,x,.020,z,o,8);
      K.box(.207,.069,.011,pale,0,.091,.174,o);
      K.sphere(.018,K.mat(0x7abf92,{roughness:.49,emissive:0x356556,emissiveIntensity:.43}),
        -.051,.092,.183,{...o,s:[1,1,.52]},9,6);
      K.cyl(.027,.025,.023,iron,.052,.091,.183,{...o,rx:Math.PI/2},9);
      K.lathe([[0,.218],[.145,.218],[.171,.238],[.223,.273],[.237,.312],[.234,.329],
        [.223,.326],[.211,.285],[.166,.252],[.126,.241],[0,.241]],steel,0,0,0,o,30);
      K.torus(.230,.009,pale,0,.327,0,{...o,rx:Math.PI/2},6,30);
      K.cyl(.059,.074,.037,iron,0,.265,0,o,15);
      K.cyl(.050,.057,.017,steel,0,.291,0,o,16);
      const yarn=K.group(-.033,.352,.011,-.35,spinner);yarn.name='Porção de algodão-doce na vareta';
      yarn.rotation.z=-.54;
      K.cyl(.006,.006,.31,stick,0,.022,0,{parent:yarn,cast:false},7);
      K.sphere(1,sugar[0],0,.181,0,{parent:yarn,cast:false,s:[.105,.092,.089]},15,11);
      K.sphere(1,sugar[0],.055,.126,.006,{parent:yarn,cast:false,s:[.078,.080,.066]},12,8);
      K.sphere(1,sugar[0],-.054,.153,.005,{parent:yarn,cast:false,s:[.072,.077,.066]},12,8);
    }

    // ------------------------------------------------------------ cordões de lanternas sobre a rua
    pole(-4.05,6.4);pole(4.05,6.4);pole(-4.05,-3.45);pole(4.05,-3.45);
    for(const x of [-4.05,4.05])for(const z of [-.2,3.2])pole(x,z,2.855,false);
    for (const s of [-1, 1]) string([s * 4.05, 2.9, 6.4], [s * 4.05, 2.9, -3.45], 22, 0.35, s < 0 ? 'rw' : 'wr');
    string([-4.05, 2.9, 6.4], [4.05, 2.9, 6.4], 11, 0.5, 'rrw');
    string([-4.05, 2.9, -3.45], [4.05, 2.9, -3.45], 11, 0.5, 'rrw');
    string([-4.05, 2.75, 3.2], [4.05, 2.75, 3.2], 11, 0.45, 'wwr');
    string([-4.05, 2.75, -0.2], [4.05, 2.75, -0.2], 11, 0.45, 'wwr');
    string([-4.05, 2.9, 6.4], [4.05, 2.75, 3.2], 12, 0.6, 'r', { pools: false });
    string([4.05, 2.9, -3.45], [-4.05, 2.75, -0.2], 12, 0.6, 'r', { pools: false });

    // ------------------------------------------------------------ palco e tambores do festival
    const drumCanvas=K.canvasTex(256,128,(ctx,w,h)=>{
      const rng=K.rng(330);
      ctx.fillStyle='#885133';ctx.fillRect(0,0,w,h);
      for(let i=0;i<410;i++){
        const x=rng()*w,y=rng()*h,length=13+rng()*81;
        ctx.strokeStyle=i%4?'rgba(74,43,30,.25)':'rgba(205,141,77,.35)';
        ctx.lineWidth=.5+rng()*1.45;
        ctx.beginPath();ctx.moveTo(x,y);ctx.quadraticCurveTo(x+3,y+length/2,x-2,y+length);ctx.stroke();
      }
      for(let k=0;k<w;k+=w/20){ctx.fillStyle='rgba(61,33,23,.19)';ctx.fillRect(k,0,1,h);}
    });
    const drumWood=K.texMat(drumCanvas,{roughness:.59,relief:.22});
    const drumHide=K.mat(0xc8b599,{roughness:.87});
    const drumEdge=K.mat(0x8b6c52,{roughness:.81});
    const drumHardware=K.vcol({roughness:.73,metalness:.14});
    const makeTaiko=(parent,span,radius,rods,tomoe)=>{
      const half=span*.5,neck=radius*.914;
      const profile=[[neck,-half],[radius*.962,-half*.82],[radius*.991,-half*.43],
        [radius,0],[radius*.991,half*.43],[radius*.962,half*.82],[neck,half]];
      K.lathe(profile,drumWood,0,0,0,{parent,cast:false},32).name='Corpo torneado do tambor';
      const tension=[];
      for(const side of [-1,1]){
        const cover=K.group(0,side*(half+.012),0,0,parent);
        cover.name=side>0?'Membrana dianteira':'Membrana traseira';
        K.cyl(neck*.992,neck, .027,drumHide,0,0,0,{parent:cover,cast:false},36);
        K.torus(neck,.021,drumEdge,0,side*.005,0,{parent:cover,cast:false,rx:Math.PI/2},6,36);
        K.torus(neck*.958,.009,K.mat(0xd7c5a7),0,side*.015,0,{parent:cover,cast:false,rx:Math.PI/2},5,32);
        if(tomoe){
          const emblem=K.canvasTex(128,128,(ctx,w,h)=>{
            ctx.translate(w/2,h/2);
            ctx.fillStyle='#634831';
            for(let i=0;i<3;i++){
              ctx.beginPath();ctx.moveTo(8,-7);
              ctx.bezierCurveTo(15,-14,21,-31,11,-41);
              ctx.bezierCurveTo(-6,-51,-29,-39,-25,-23);
              ctx.bezierCurveTo(-22,-11,-8,-4,-2,-8);
              ctx.bezierCurveTo(3,-9,5,-8,8,-7);ctx.fill();ctx.rotate(Math.PI*2/3);
            }
          });
          const stamp=K.add(new T.CircleGeometry(neck*.516,28),
            K.texMat(emblem,{roughness:.91,transparent:true,depthWrite:false}),0,side*.0157,0,
            {parent:cover,cast:false,rx:-side*Math.PI/2});
          stamp.name='Pintura central da membrana';
          stamp.raycast=()=>{};
        }
        for(let i=0;i<rods;i++){
          const a=i/rods*Math.PI*2;
          const point=[Math.cos(a)*neck,side*(half-.035),Math.sin(a)*neck];
          const tip=new T.SphereGeometry(.014,8,5).translate(...point);
          tension.push([tip,0xb7904e]);
        }
      }
      if(!tomoe){
        for(let i=0;i<rods;i++){
          const a=i/rods*Math.PI*2,b=a+Math.PI/rods;
          tension.push([kyotoTube([
            [Math.cos(a)*neck,-half+.004,Math.sin(a)*neck],
            [Math.cos((a+b)/2)*radius*1.036,0,Math.sin((a+b)/2)*radius*1.036],
            [Math.cos(b)*neck,half-.004,Math.sin(b)*neck],
          ],.008,7,5),0xcbb68e]);
        }
      }
      K.merge(tension,drumHardware,{parent,cast:false}).name=tomoe?'Cravos de latão':'Amarração e cravos';
    };

    { const cx=-11.2,cz=.6,hw=1.5;
      const stage=K.group(cx,0,cz);
      stage.name='Palco yagura do taiko';
      const framing=[];
      const board=(w,h,d,x,y,z,c)=>{
        const g=MIRA_BEVELED_PANEL(T,w,h,d,.019).translate(x,y,z);
        framing.push([g,c]);
      };
      for(const s of [-1,1])for(const t of [-1,1]){
        board(.23,.135,.235,s*1.315,.085,t*1.315,0x696054);
        board(.132,.879,.132,s*1.315,.512,t*1.315,0x5c3728);
        board(.148,2.45,.154,s*1.42,2.135,t*1.42,0x785137);
        board(.244,.087,.237,s*1.42,3.167,t*1.42,0x674330);
        board(.221,.081,.226,s*1.42,3.382,t*1.42,0x97704a);
      }
      for(const s of [-1,1]){
        board(3.035,.163,.142,0,.831,s*1.423,0x674531);
        board(.142,.163,3.035,s*1.423,.831,0,0x674531);
        board(3.032,.125,.124,0,3.299,s*1.42,0x80543c);
        board(.124,.125,3.032,s*1.42,3.299,0,0x80543c);
      }
      for(let i=0;i<15;i++)
        board(.200,.073,3.047,(i-7)*.203,.924,0,i%3===0?0xa67e56:0x8c5e3f);
      K.merge(framing,tileTrim,{parent:stage,cast:false}).name='Piso em tábuas e estrutura da plataforma';
      const skirtTex=K.canvasTex(256,128,(ctx,w,h)=>{
        const rng=K.rng(785);
        for(let i=0;i<12;i++){
          ctx.fillStyle=i%2?'#e4d9bf':'#9b3833';ctx.fillRect(i*w/12,0,w/12+.3,h);
        }
        for(let i=0;i<410;i++){
          ctx.fillStyle='rgba(216,190,155,.20)';ctx.fillRect(rng()*w,rng()*h,2+rng()*6,1);
        }
        ctx.fillStyle='rgba(63,30,27,.36)';ctx.fillRect(0,h-11,w,11);
      });
      const skirtMat=K.texMat(skirtTex,{roughness:.97,relief:.20,side:T.DoubleSide});
      const curtains=new T.PlaneGeometry(2.836,.726,54,7);
      const cloth=curtains.attributes.position;
      for(let i=0;i<cloth.count;i++){
        const x=cloth.getX(i),y=cloth.getY(i),s=(.363-y)/.726;
        const fold=.026*Math.sin((x+1.423)*43)*(.45+.55*s);
        cloth.setXYZ(i,x,y+(s**5)*.019*Math.cos(x*19),fold);
      }
      curtains.computeVertexNormals();
      for(let i=0;i<4;i++){
        const a=i*Math.PI/2;
        const screen=K.add(curtains,skirtMat,Math.sin(a)*1.438,.439,Math.cos(a)*1.438,{parent:stage,cast:false,ry:a});
        screen.name='Saia de tecido plissado '+(i+1);
      }
      // grade de lanternas em volta do topo do palco
      const lamps=K.group(0,0,0);lamps.name='Vinte e quatro lanternas do palco';
      const top=[];
      for(const side of [-1,1])for(let i=0;i<6;i++){
        const d=(i-2.5)*.447;
        top.push({x:cx+d,y:3,z:cz+side*(hw-.08),yaw:0,anchor:3.29,tone:'r'});
        top.push({x:cx+side*(hw-.08),y:3,z:cz+d,yaw:Math.PI/2,anchor:3.29,tone:'w'});
      }
      for(const a of [-1,1])for(const b of [-1,1])
        K.add(kyotoRod([cx+a*(hw-.155),3.29,cz+b*(hw-.155)],[cx+a*hw,3.30,cz+b*hw],
          .031,.019,7),brass,0,0,0,{parent:lamps,cast:false});
      lanternBatches(top,lamps);
      const banners=[[cx-hw-.4,cz-hw-.3,'#a63d33'],[cx+hw+.3,cz+hw+.4,'#304987']];
      for(const [x,z,colour] of banners){
        const frame=K.group(x,0,z);
        frame.name=colour==='#a63d33'?'Bandeira vermelha do palco':'Bandeira azul do palco';
        K.cyl(.033,.041,3.31,woodD,0,1.655,0,{parent:frame,cast:false},10);
        K.cyl(.103,.127,.12,granite,0,.067,0,{parent:frame,cast:false},12);
        K.cyl(.012,.016,.597,woodL,.263,3.286,0,{parent:frame,cast:false,rz:Math.PI/2},8);
        K.sphere(.036,brass,0,3.319,0,{parent:frame,cast:false},10,6);
        const flagGeo=new T.PlaneGeometry(.512,1.917,14,20).translate(.267,0,0);
        const pos=flagGeo.attributes.position;
        const neutral=Float32Array.from(pos.array);
        const mat=K.texMat(kanjiTex('夏祭',{w:96,h:256,bg:colour,color:'#eddfbf',border:'#b48560'}),
          {side:T.DoubleSide,roughness:.98,relief:.13});
        const banner=K.add(flagGeo,mat,0,2.306,0,{parent:frame,cast:false,ry:.6});
        banner.name='Tecido em movimento';
        banner.renderOrder=1;
        for(const y of [1.405,1.823,2.246,2.674,3.1])
          K.torus(.036,.005,rope,0,y,0,{parent:frame,cast:false,rx:Math.PI/2},5,12);
        K.tick((dt,t)=>{
          for(let i=0;i<pos.count;i++){
            const k=i*3,x=neutral[k],y=neutral[k+1],u=x/.517;
            const ease=u*T.MathUtils.smoothstep(.959-y,0,.45);
            const z=ease*(.050*Math.sin(14*x-4.3*y+t*2.7+x*6.0)+.023*Math.sin(y*9+t*3.12));
            pos.setXYZ(i,x-ease*.021*Math.sin(t*1.7+y),y,z);
          }
          pos.needsUpdate=true;
          flagGeo.computeVertexNormals();
        });
        K.colR(x,z,.1);
      }
      for(const [i,[x,z]] of [[-.6,-.5],[.5,.4],[-.4,.6]].entries()){
        const base=K.group(x,.965,z,0,stage);base.name='Shime-daiko '+(i+1);
        for(const s of [-1,1])for(const b of [-1,1]){
          K.add(kyotoRod([s*.176,.027,b*.153],[s*.131,.211,b*.117],.028,.022,6),
            woodD,0,0,0,{parent:base,cast:false});
        }
        for(const s of [-1,1])
          K.add(MIRA_BEVELED_PANEL(T,.342,.041,.087,.013),woodL,0,.197,s*.112,{parent:base,cast:false});
        const skin=K.group(0,.333,0,0,base);
        skin.name='Tambor amarrado '+(i+1);
        makeTaiko(skin,.244,.263,14,false);
        for(const side of [-1,1])
          K.add(kyotoRod([side*.073,.491,-.112],[side*.113,.491,.137],.014,.012,8),
            woodL,0,0,0,{parent:base,cast:false});
      }
      K.col(cx-hw-.05,cz-hw-.05,cx+hw+.05,cz+hw+.05);
      {
        const dx=-7.8,dz=-1.5,stand=K.group(dx,0,dz);
        stand.name='Ō-daiko no cavalete';
        const support=[];
        for(const x of [-.351,.351]){
          for(const z of [-.353,.353]){
            support.push([MIRA_BEVELED_PANEL(T,.155,.14,.182,.018).translate(x,.074,z),0x5f3a29]);
            support.push([kyotoRod([x,.12,z],[x,.831,z*.58],.068,.058,7),0x745039]);
            support.push([kyotoRod([x,.375,-z],[x,.800,z*.56],.024,.025,6),0x5b3a29]);
          }
          support.push([MIRA_BEVELED_PANEL(T,.116,.122,.384,.019).translate(x,.820,0),0x7b573a]);
        }
        for(const x of [-.367,.367])support.push([new T.BoxGeometry(.087,.084,.85).translate(x,.102,0),0x503325]);
        K.merge(support,tileTrim,{parent:stand,cast:false}).name='Cavalete contraventado do tambor';
        const big=K.group(0,1.289,0,0,stand);
        big.rotation.z=-Math.PI/2;
        big.name='Tambor principal de madeira e couro';
        makeTaiko(big,.811,.552,24,true);
        for(const x of [-.23,.23]){
          K.torus(.054,.011,brass,x,1.271,.559,{parent:stand,cast:false},6,12);
          K.cyl(.034,.041,.025,iron,x,1.326,.542,{parent:stand,cast:false,rx:Math.PI/2},11);
        }
        K.col(dx-.5,dz-.5,dx+.5,dz+.5);
      }
      K.plight(cx + 1.2, 3.0, cz, 0xffb070, 1.8, 10);
      K.pool(cx, cz, 4.0, 0xff8040, 0.25);
      // roda de dança em volta do palco
      for (let k = 0; k < 12; k++) { const a = k / 12 * Math.PI * 2, x = cx + Math.cos(a) * 2.6, z = cz + Math.sin(a) * 2.6; if (Math.hypot(x + 7.8, z + 1.5) < 1.2 || Math.hypot(x + 8.75, z + 1.5) < 0.8 || x < -14.1) continue; K.slot(x, z, x - Math.sin(a), z + Math.cos(a), 'dance'); }
      // cordões radiais do palco até os postes
      pole(-14.0, -4.0, 2.9); pole(-14.0, 5.2, 2.9); pole(-7.2, -4.6, 2.9); pole(-7.2, 6.1, 2.9);
      string([cx - hw, 3.3, cz - hw], [-14.0, 2.8, -4.0], 7, 0.25, 'rw'); string([cx - hw, 3.3, cz + hw], [-14.0, 2.8, 5.2], 7, 0.25, 'wr');
      string([cx + hw, 3.3, cz - hw], [-7.2, 2.8, -4.6], 9, 0.3, 'rw'); string([cx + hw, 3.3, cz + hw], [-7.2, 2.8, 6.1], 9, 0.3, 'wr');
      string([-7.2, 2.8, -4.6], [-4.05, 2.9, -3.45], 5, 0.2, 'r'); string([-7.2, 2.8, 6.1], [-4.05, 2.9, 6.4], 5, 0.2, 'r');
      string([-14.0, 2.8, 5.2], [-7.2, 2.8, 6.1], 11, 0.4, 'rw');
    }
    // ------------------------------------------------------------ tina de ramune e lixeiras do festival
    {
      const x=-12.6,z=5.4,tub=K.group(x,0,z);
      tub.name='Tina de madeira com garrafas de ramune';
      const strips=[];
      for(let k=0;k<23;k++){
        const az=k*Math.PI*2/23;
        const strip=MIRA_BEVELED_PANEL(T,.119,.513,.052,.016).rotateX(.104).translate(0,.272,.450).rotateY(az);
        strips.push([strip,[0x735036,0x81593b,0x8b6243,0x6a4a32][(k*5)%4]]);
      }
      K.merge(strips,tileTrim,{parent:tub,cast:false}).name='Vinte e três aduelas e junta de fundo';
      K.lathe([[0,.064],[.438,.064],[.477,.525],[.484,.551],[.441,.551],[.411,.069]],
        woodM,0,0,0,{parent:tub,cast:false},32);
      K.cyl(.411,.411,.043,woodD,0,.074,0,{parent:tub,cast:false},28);
      for(const [y,r] of [[.104,.455],[.291,.474],[.554,.476]]){
        K.torus(r,.016,iron,0,y,0,{parent:tub,cast:false,rx:Math.PI/2},6,28);
        K.torus(r,.0052,brass,0,y+.013,0,{parent:tub,cast:false,rx:Math.PI/2},5,28);
      }
      for(const s of [-1,1]){
        for(const z of [-.095,.095]){
          K.cyl(.028,.031,.022,brass,s*.498,.389,z,{parent:tub,cast:false,rz:Math.PI/2},12);
        }
        const arc=[[s*.498,.373,-.098],[s*.564,.337,-.082],[s*.583,.313,0],[s*.563,.338,.083],[s*.500,.372,.098]];
        K.add(kyotoTube(arc,.016,16),iron,0,0,0,{parent:tub,cast:false});
      }
      const water=K.mat(0x5e9591,{roughness:.24,metalness:.2,emissive:0x254346,emissiveIntensity:.39});
      K.add(new T.CircleGeometry(.426,32).rotateX(-Math.PI/2),water,0,.426,0,{parent:tub,cast:false});
      const ice=[];
      for(let i=0;i<34;i++){
        const az=i*2.3999,rr=.396*Math.sqrt((i+.5)/34);
        const xv=Math.sin(az)*rr,zv=Math.cos(az)*rr;
        ice.push([new T.DodecahedronGeometry(.044+i%3*.009).scale(1.12,.81,1.04)
          .rotateY(az).translate(xv,.431+Math.sin(i*1.1)*.024,zv),
          [0xb5ceca,0x89adae,0x9fc3c0,0xc3d5c7][i%4]]);
      }
      K.merge(ice,K.vcol({roughness:.25,metalness:.04}),{parent:tub,cast:false}).name='Trinta e quatro lascas de gelo';
      const bottleGeo=new T.LatheGeometry([[0,0],[.028,0],[.034,.009],[.034,.095],[.024,.128],[.020,.144],
        [.026,.167],[.017,.191],[.018,.206],[.020,.215],[.014,.217]].map(p=>new T.Vector2(...p)),14);
      const bottleGlass=K.mat(0x84b6ab,{roughness:.20,metalness:.20,transparent:true,opacity:.79,
        emissive:0x235058,emissiveIntensity:.30});
      const label=K.texMat(kanjiTex('ラムネ',{horiz:true,w:128,h:48,bg:'#d6c8a2',color:'#40587e',size:27}),
        {roughness:.86,side:T.DoubleSide});
      const neck=K.mat(0x988864,{roughness:.50,metalness:.30});
      const marker=K.texMat(kanjiTex('ラムネ',{horiz:true,w:256,h:96,bg:'#41688a',color:'#f3e5c4',border:'#b6895c',size:62}),
        {roughness:.83});
      K.add(MIRA_BEVELED_PANEL(T,.524,.226,.023,.019),woodD,0,.301,.479,{parent:tub,cast:false});
      K.add(new T.PlaneGeometry(.462,.172),marker,0,.302,.493,{parent:tub,cast:false});
      for(let i=0;i<14;i++){
        const az=i*2.4,r=.1+(i%4)*.08;
        const bottle=K.group(Math.cos(az)*r,.383+(i%3)*.017,Math.sin(az)*r,az,tub);
        bottle.name='Garrafa de ramune '+(i+1);
        bottle.rotation.x=(R()-.5)*.5;bottle.rotation.z=(R()-.5)*.5;
        K.add(bottleGeo,bottleGlass,0,0,0,{parent:bottle,cast:false});
        K.add(new T.CylinderGeometry(.0343,.0343,.038,14,1,true),label,0,.077,0,{parent:bottle,cast:false});
        K.sphere(.013,K.mat(0x9cc8bd,{roughness:.20,metalness:.20}),0,.163,0,{parent:bottle,cast:false},10,8);
        K.torus(.0175,.0032,neck,0,.213,0,{parent:bottle,cast:false,rx:Math.PI/2},4,15);
      }
      K.colR(x,z,.5);
      for(const [i,[bx,bz,c]] of [[-13.9,3.6,0x3c624b],[-13.9,4.2,0x435c7b]].entries()){
        const bin=K.group(bx,0,bz);bin.name='Lixeira com abertura '+(i+1);
        const side=K.mat(c,{roughness:.83});
        K.lathe([[.188,.027],[.206,.06],[.216,.498],[.230,.674],[.218,.690],
          [.199,.688],[.194,.632],[.182,.090],[0,.074]],side,0,0,0,{parent:bin,cast:false},24);
        K.torus(.210,.012,iron,0,.068,0,{parent:bin,cast:false,rx:Math.PI/2},5,25);
        K.lathe([[.116,.685],[.119,.725],[.176,.733],[.223,.725],[.233,.697],[.218,.678]],
          iron,0,0,0,{parent:bin,cast:false},26);
        K.cyl(.188,.185,.018,woodD,0,.168,0,{parent:bin,cast:false},21);
        for(const z of [-.171,.171])
          K.torus(.057,.010,brass,0,.568,z,{parent:bin,cast:false},5,16);
        K.add(MIRA_BEVELED_PANEL(T,.238,.113,.023,.012),K.mat(0xc4aa7d),0,.423,.217,{parent:bin,cast:false});
        const sortingMark=K.canvasTex(96,48,(ctx,w,h)=>{
          ctx.fillStyle='#bfaa85';ctx.fillRect(0,0,w,h);
          ctx.fillStyle='#4c4438';
          if(i===0){
            ctx.beginPath();ctx.moveTo(39,38);ctx.lineTo(39,24);ctx.lineTo(46,16);
            ctx.lineTo(46,8);ctx.lineTo(51,8);ctx.lineTo(51,16);ctx.lineTo(58,24);
            ctx.lineTo(58,38);ctx.closePath();ctx.fill();
          }else{
            ctx.fillRect(36,11,24,27);
            ctx.fillStyle='#bfaa85';
            for(const y of [17,23,29])ctx.fillRect(41,y,14,2);
          }
        });
        K.add(new T.PlaneGeometry(.207,.089),K.texMat(sortingMark,{roughness:.82}),0,.423,.231,{parent:bin,cast:false});
        K.colR(bx,bz,.22);
      }
      K.slot(-12.6,6.2,-12.6,5.4,'talk');
      K.slot(-11.8,5.2,-12.6,5.4,'talk');
    }

    // ------------------------------------------------------------ fonte de purificação chōzuya
    {
      const x=-11.8,z=-8.0,g=K.group(x,0,z);
      g.name='Fonte chōzuya do dragão';
      const basin=K.group(0,0,0,0,g);basin.name='Pia de granito vazada';
      const slab=(w,h,d,x,y,z,material=granite)=>
        K.add(MIRA_BEVELED_PANEL(T,w,h,d,.021),material,x,y,z,{parent:basin,cast:false});
      slab(1.91,.107,.856,0,.067,0);
      slab(1.769,.146,.756,0,.185,0,stoneG);
      slab(1.79,.115,.744,0,.397,0,stoneD);
      for(const side of [-1,1]){
        slab(1.805,.265,.106,0,.480,side*.368);
        slab(.116,.265,.637,side*.848,.480,0);
        slab(1.887,.064,.123,0,.623,side*.371);
        slab(.127,.065,.675,side*.870,.623,0);
      }
      const waterHeight=.553;
      const ripples=K.texMat(K.canvasTex(128,64,(ctx,w,h)=>{
        const rng=K.rng(851);
        ctx.fillStyle='#3b7275';ctx.fillRect(0,0,w,h);
        for(let i=0;i<160;i++){
          const x=w*rng(),y=h*rng();
          ctx.strokeStyle=i%3?'rgba(175,204,192,.17)':'rgba(31,69,78,.29)';
          ctx.beginPath();ctx.moveTo(x,y);ctx.quadraticCurveTo(x+9,y+3,x+14+rng()*23,y);ctx.stroke();
        }
      },[1.4,1]),{roughness:.29,metalness:.26,relief:.31,emissive:0x123038,emissiveIntensity:.44});
      K.add(new T.PlaneGeometry(1.586,.628).rotateX(-Math.PI/2),ripples,
        0,waterHeight,0,{parent:basin,cast:false}).name='Superfície da água da fonte';
      const shelter=K.group(0,0,0,0,g);shelter.name='Estrutura do abrigo da fonte';
      const beams=[];
      const timber=(w,h,d,x,y,z,c)=>beams.push([MIRA_BEVELED_PANEL(T,w,h,d,.018).translate(x,y,z),c]);
      for(const a of [-1,1])for(const b of [-1,1]){
        timber(.249,.153,.248,a*1.095,.082,b*.597,0x6d675d);
        timber(.136,2.329,.137,a*1.095,1.304,b*.597,0x704931);
        timber(.217,.109,.235,a*1.095,2.295,b*.597,0x835d41);
        beams.push([kyotoRod([a*1.09,2.052,b*.597],[a*.813,2.31,b*.597],.040,.041,7),0x6b452f]);
        beams.push([kyotoRod([a*1.095,2.074,b*.584],[a*1.095,2.31,b*.312],.038,.038,7),0x6b452f]);
      }
      for(const side of [-1,1]){
        timber(2.553,.123,.112,0,2.35,side*.599,0x775139);
        timber(.112,.111,1.508,side*1.085,2.353,0,0x62422e);
      }
      K.merge(beams,tileTrim,{parent:shelter,cast:false});
      roof(2.8,2.0,.55,0,2.35,0,{parent:shelter,t:.08,up:.1,detail:true,name:'Telhado da fonte chōzuya'});
      const dr=K.group(-.746,.651,0,0,g);dr.name='Bica de bronze em forma de dragão';
      const cast=K.mat(0x546751,{roughness:.56,metalness:.62});
      const copper=K.mat(0x978261,{roughness:.54,metalness:.58});
      const mouthMat=K.mat(0x322c27,{roughness:.83});
      const dragons=[];
      const blend=K.vcol({roughness:.64,metalness:.53});
      const castOval=(r,p,c)=>dragons.push([carvedOval(r,p,.052),c]);
      K.cyl(.091,.107,.107,copper,-.032,.036,0,{parent:dr,cast:false},15);
      K.add(statueLimb([[-.065,.055,-.017],[-.109,.146,.018],[-.095,.247,.041],
        [-.02,.310,.025],[.114,.312,0]], [.080,.079,.074,.069,.071]),cast,0,0,0,{parent:dr,cast:false});
      castOval([.142,.101,.089],[.148,.321,0],0x5d765c);
      castOval([.104,.029,.065],[.309,.328,0],0x718062);
      castOval([.098,.024,.056],[.309,.267,0],0x748265);
      K.add(carvedOval([.075,.023,.046],[.309,.294,0]),mouthMat,0,0,0,{parent:dr,cast:false});
      for(const side of [-1,1]){
        K.sphere(.024,copper,.210,.358,side*.077,{parent:dr,cast:false},11,7);
        K.sphere(.013,mouthMat,.215,.357,side*.096,{parent:dr,cast:false},10,6);
        dragons.push([kyotoTube([[.222,.377,side*.089],[.193,.390,side*.093],
          [.163,.379,side*.083]],.009,9),0x988e65]);
        K.add(statueLimb([[.102,.385,side*.059],[.065,.432,side*.081],
          [.014,.459,side*.099],[-.032,.475,side*.10]],[.028,.021,.012,.002]),copper,0,0,0,
          {parent:dr,cast:false});
        K.add(kyotoTube([[.341,.322,side*.058],[.322,.298,side*.097],[.229,.238,side*.132],
          [.191,.256,side*.163]],.007,15),copper,0,0,0,{parent:dr,cast:false});
        for(let k=0;k<7;k++){
          const u=k/6,x=-.081+.235*u,y=.137+u*.194;
          castOval([.014,.021,.009],[x,y,side*(.068+.010*Math.sin(u*Math.PI))],
            k%3===0?0x9c926f:0x718368);
        }
      }
      K.merge(dragons,blend,{parent:dr,cast:false}).name='Cabeça e escamas de bronze';
      const start=[-.337,.944,0],end=[.138,waterHeight+.002,.016];
      const flowPoints=Array.from({length:17},(_,i)=>{
        const u=i/16;
        return [T.MathUtils.lerp(start[0],end[0],u),start[1]+(end[1]-start[1])*u*u,end[2]*u];
      });
      const flowing=K.add(kyotoTube(flowPoints,.013,24,7),
        new T.MeshStandardMaterial({color:0x9dc5c5,transparent:true,opacity:.62,roughness:.22,metalness:.18,
          emissive:0x4d9098,emissiveIntensity:.55,depthWrite:false}),0,0,0,{parent:g,cast:false});
      flowing.name='Jato de água do dragão';flowing.renderOrder=2;flowing.raycast=()=>{};
      const drops=Array.from({length:3},(_,i)=>K.add(new T.RingGeometry(.054,.062,24).rotateX(-Math.PI/2),
        new T.MeshBasicMaterial({color:0xaaddd8,transparent:true,opacity:.4,depthWrite:false,
          blending:T.AdditiveBlending,side:T.DoubleSide}),end[0],waterHeight+.005+i*.001,end[2],{parent:g,cast:false}));
      drops.forEach((ring,i)=>{ring.name='Onda da fonte '+(i+1);ring.renderOrder=2;ring.raycast=()=>{};});
      K.tick((dt,t)=>{
        flowing.material.opacity=.51+.094*Math.sin(t*15.8)+.046*Math.cos(t*23.3);
        ripples.map.offset.set(t*.022,Math.sin(t*.77)*.019);
        ripples.normalMap.offset.copy(ripples.map.offset);
        for(let i=0;i<drops.length;i++){
          const u=(t*.83+i/3)%1;
          drops[i].scale.set(1+u*2.26,1,1+u*2.26);
          drops[i].material.opacity=.45*(1-u);
        }
      });
      const bambooMat=K.mat(0xb39861,{roughness:.73});
      const bambooInner=K.mat(0x817247,{roughness:.87});
      const tools=K.group(0,0,0,0,g);tools.name='Cinco conchas de bambu';
      for(const z of [.119,.348]){
        K.add(MIRA_BEVELED_PANEL(T,1.285,.042,.047,.01),woodL,0,.640,z,{parent:tools,cast:false});
      }
      for(let i=0;i<5;i++){
        const s=K.group(-.436+i*.211,.659,.275,0,tools);
        s.name='Concha hishaku '+(i+1);
        s.rotation.y=(i-2)*.044;
        K.lathe([[0,.014],[.048,.014],[.059,.027],[.071,.059],[.070,.074],
          [.061,.074],[.061,.052],[.048,.032],[0,.030]],bambooMat,0,0,0,{parent:s,cast:false},23);
        K.cyl(.042,.044,.006,bambooInner,0,.029,0,{parent:s,cast:false},19);
        K.add(kyotoRod([0,.036,-.056],[0,.010,-.369],.012,.010,8),bambooMat,0,0,0,{parent:s,cast:false});
        K.sphere(.011,bambooMat,0,.011,-.368,{parent:s,cast:false},7,5);
      }
      K.col(x-1.2,z-.7,x+1.2,z+.7);
      K.plight(x,2.0,z+.8,0x9fd8ff,.7,5);
      K.pool(x,z,1.4,0x60c0ff,.2);
      K.slot(x-.5,z+1.05,x-.5,z,'talk');
      K.slot(x+.5,z+1.05,x+.5,z,'talk');
      toro(-13.9,-6,0,.8);K.colR(-13.9,-6,.3);
      toro(-9.6,-9.3,0,.8);K.colR(-9.6,-9.3,.3);
    }

    // ------------------------------------------------------------ campanário e missão do sino
    const bell=(()=>{
      const x=11.8,z=-8.2,tower=K.group(x,0,z);
      tower.name='Campanário do santuário';
      const timber=[];
      const structure=K.group(0,0,0,0,tower);structure.name='Pilares e encaixes do campanário';
      const box=(w,h,d,x,y,z,c)=>timber.push([MIRA_BEVELED_PANEL(T,w,h,d,.020).translate(x,y,z),c]);
      for(const [w,h,d,y,c] of [[2.66,.107,2.43,.061,0x746b5d],[2.52,.137,2.30,.169,0x655f56],[2.61,.079,2.37,.268,0x938573]])
        box(w,h,d,0,y,0,c);
      for(const a of [-1,1])for(const b of [-1,1]){
        box(.276,.155,.275,a*1.105,.358,b*1.002,0x8c8070);
        timber.push([MIRA_BEVELED_PANEL(T,.176,2.635,.176,.025).rotateZ(a*.024)
          .translate(a*1.088,1.685,b*.99),0x833927]);
        box(.265,.115,.254,a*1.046,2.365,b*.992,0x63382c);
        box(.284,.114,.298,a*1.046,2.898,b*.992,0x77442e);
        timber.push([kyotoRod([a*1.09,2.17,b*.988],[a*.73,2.439,b*.988],.049,.050,7),0x6a3c2d]);
        timber.push([kyotoRod([a*1.06,2.205,b*.960],[a*1.06,2.479,b*.621],.042,.047,7),0x6a3c2d]);
      }
      for(const s of [-1,1]){
        box(2.49,.167,.13,0,2.443,s*1.00,0x8d4431);
        box(.156,.165,2.17,s*1.058,2.446,0,0x754031);
        box(2.71,.151,.15,0,3.034,s*1.013,0x754031);
        box(.146,.145,2.33,s*1.057,3.008,0,0x793d2b);
      }
      box(2.491,.165,.228,0,2.961,0,0x814534);
      box(.149,.112,.945,0,2.479,1.013,0x804e37);
      K.merge(timber,tileTrim,{parent:structure,cast:false});
      roof(3.03,2.77,.52,0,3.02,0,{parent:tower,t:.08,up:.12,detail:true,name:'Telhado de cerâmica do campanário'});
      const bg=K.group(0,2.852,0,0,tower);bg.name='Pivô do sino';
      const castTexture=K.canvasTex(128,128,(ctx,w,h)=>{
        const rng=K.rng(548);
        ctx.fillStyle='#7a7152';ctx.fillRect(0,0,w,h);
        for(let i=0;i<920;i++){
          ctx.fillStyle=i%3?'rgba(51,77,60,.20)':'rgba(163,131,83,.24)';
          ctx.fillRect(rng()*w,rng()*h,1+rng()*5,1+rng()*5);
        }
      },[3,2]);
      const darkCast=K.texMat(castTexture,{roughness:.58,metalness:.72,relief:.24});
      const rim=K.mat(0x8d7850,{roughness:.51,metalness:.72});
      const finial=K.mat(0x88704a,{roughness:.52,metalness:.78});
      K.torus(.079,.023,finial,0,-.018,0,{parent:bg,cast:false},8,20).name='Olhal fundido do sino';
      K.torus(.033,.013,iron,0,.044,0,{parent:bg,cast:false,ry:Math.PI/2},6,16);
      const profile=[[0,-.234],[.203,-.234],[.296,-.296],[.339,-.424],[.374,-.721],
        [.387,-1.027],[.405,-1.222],[.423,-1.280],[.475,-1.286],[.479,-1.235],
        [.449,-1.220],[.432,-1.142],[.426,-.872],[.421,-.624],[.394,-.414],[.360,-.289],
        [.309,-.220],[.219,-.162],[.114,-.117],[.085,-.075],[0,-.079]];
      K.lathe(profile,darkCast,0,0,0,{parent:bg,cast:false},46).name='Campânula vazada de bronze';
      for(const [y,radius,size] of [[-.260,.347,.012],[-.394,.390,.016],[-.744,.424,.018],
        [-1.196,.450,.019],[-1.266,.471,.016]])
        K.torus(radius,size,rim,0,y,0,{parent:bg,cast:false,rx:Math.PI/2},6,46);
      const band=K.torus(.428,.015,finial,0,-.868,0,{parent:bg,cast:false,rx:Math.PI/2},6,46);
      band.name='Friso pulsante da missão';
      const litBand=K.mat(0xc9924c,{roughness:.48,metalness:.54,emissive:0xffab53,emissiveIntensity:.52});
      const relief=[];
      for(let q=0;q<4;q++){
        const turn=q*Math.PI/2;
        for(let row=0;row<3;row++)for(let column=0;column<4;column++){
          const a=turn+(column-1.5)*.16,y=-.442-row*.092,radius=.401+row*.008;
          relief.push([new T.SphereGeometry(.023,8,6).scale(1,.91,1)
            .translate(Math.sin(a)*radius,y,Math.cos(a)*radius),0x8c7754]);
        }
        const smooth=a=>[Math.sin(a+turn)*.425,-.734,Math.cos(a+turn)*.425];
        relief.push([kyotoTube([smooth(-.49),smooth(-.28),smooth(0),smooth(.28),smooth(.49)],.008,12),0x8f7f57]);
        for(const side of [-1,1]){
          const a=turn+side*.449;
          relief.push([kyotoRod([Math.sin(a)*.390,-.399,Math.cos(a)*.390],
            [Math.sin(a)*.425,-.738,Math.cos(a)*.425],.008,.012,6),0x978456]);
        }
      }
      K.merge(relief,drumHardware,{parent:bg,cast:false}).name='Filetes e cravos do bronze';
      const logPivot=new T.Vector3(0,2.434,1.036),nose=new T.Vector3(0,-.650,-.512);
      const impact=.091;
      const strike=nose.clone().applyAxisAngle(new T.Vector3(1,0,0),impact).add(logPivot);
      const noseY=strike.y-bg.position.y;
      const brassBoss=K.cyl(.124,.136,.052,rim,0,noseY,strike.z-.026,{parent:bg,cast:false,rx:Math.PI/2},24);
      brassBoss.name='Alvo de bronze do batedor';
      K.torus(.095,.010,finial,0,noseY,strike.z-.001,{parent:bg,cast:false},6,25);
      K.cyl(.105,.124,.044,rim,0,noseY,-strike.z+.028,{parent:bg,cast:false,rx:Math.PI/2},22);
      const sg=K.group(logPivot.x,logPivot.y,logPivot.z,0,tower);sg.name='Pivô do batedor de madeira';
      const logParts=[[-.512,.067],[-.481,.083],[-.394,.087],[.162,.096],[.477,.089],[.568,.068]];
      const logGeo=new T.LatheGeometry(logParts.map(([z,r])=>new T.Vector2(r,z)),18).rotateX(Math.PI/2);
      K.add(logGeo,drumWood,0,nose.y,0,{parent:sg,cast:false}).name='Tronco do batedor';
      const endMat=K.mat(0x785742,{roughness:.77});
      K.cyl(.067,.067,.013,endMat,0,nose.y,-.5055,{parent:sg,cast:false,rx:Math.PI/2},18)
        .name='Face de contato de madeira';
      K.cyl(.067,.071,.015,endMat,0,nose.y,.564,{parent:sg,cast:false,rx:Math.PI/2},18);
      const nosePoint=K.group(nose.x,nose.y,nose.z,0,sg);nosePoint.name='Ponto de contato do batedor';
      for(const where of [-.312,.312,.448]){
        K.torus(.091,.018,iron,0,-.65,where,{parent:sg,cast:false},6,20);
        K.torus(.027,.006,finial,0,-.537,where,{parent:sg,cast:false,ry:Math.PI/2},5,14);
      }
      K.add(kyotoTube([[0,-.557,.448],[.023,-.84,.478],[.016,-1.113,.525],
        [-.014,-1.298,.587]],.010,20),rope,0,0,0,{parent:sg,cast:false}).name='Corda de puxar do batedor';
      K.add(MIRA_BEVELED_PANEL(T,.081,.045,.044,.009),woodL,-.015,-1.299,.588,{parent:sg,cast:false});
      const attachments=[-.312,.312].map((z,i)=>{
        const fixed=K.group(0,2.431,logPivot.z+z,0,tower);
        fixed.name='Fixação da corda '+(i+1);
        K.torus(.028,.008,finial,0,.017,0,{parent:fixed,cast:false,ry:Math.PI/2},6,14);
        const lower=K.group(0,-.517,z,0,sg);
        lower.name='Terminal do batedor '+(i+1);
        const line=K.cyl(.009,.009,1,rope,0,0,0,{parent:tower,cast:false},8);
        line.name='Cabo suspenso do batedor '+(i+1);
        return {fixed,lower,line};
      });
      const top=new T.Vector3(),bottom=new T.Vector3(),span=new T.Vector3(),up=new T.Vector3(0,1,0);
      const hang=()=>{
        for(const {fixed,lower,line} of attachments){
          top.copy(fixed.position);
          bottom.copy(lower.position).applyEuler(sg.rotation).add(sg.position);
          span.subVectors(top,bottom);
          line.position.copy(top).lerp(bottom,.5);
          line.scale.y=span.length();
          line.quaternion.setFromUnitVectors(up,span.normalize());
        }
      };
      K.tick(hang);
      hang();
      const pulse=K.add(new T.RingGeometry(.57,.604,48).rotateX(-Math.PI/2),
        new T.MeshBasicMaterial({color:0xf4a950,transparent:true,opacity:0,depthWrite:false,
          side:T.DoubleSide,blending:T.AdditiveBlending}),0,1.64,0,{parent:tower,cast:false});
      pulse.name='Onda luminosa do sino';pulse.renderOrder=3;pulse.raycast=()=>{};
      const halo=K.halo(0,3.28,0,1.46,0xffcb83,0,tower);halo.name='Halo da missão do sino';
      K.plight(x+.51,2.73,z+.78,0xffc990,.83,3.4);
      K.col(x-1.3,z-1.2,x+1.3,z+1.2);
      K.slot(x-1.2,z+1.75,x,z,'view');
      K.slot(x+1.0,z+1.75,x,z,'view');
      return {bg,sg,impact,pulse,halo,band,litBand,normalBand:band.material};
    })();
    let bellVersion=0;
    const bellRest=()=>{
      bell.bg.rotation.x=bell.sg.rotation.x=0;
      bell.band.material=bell.normalBand;
      bell.halo.material.color.set(0);
      bell.pulse.material.opacity=0;
      bell.pulse.scale.setScalar(1);
    };
    K.tell('gongo',live=>{
      const take=++bellVersion;
      bellRest();
      const swing=(_,u)=>{
        if(take!==bellVersion)return;
        const hit=.36;
        if(u<hit){
          bell.sg.rotation.x=u<.17
            ? -.205*T.MathUtils.smoothstep(u,0,.17)
            : T.MathUtils.lerp(-.205,bell.impact,T.MathUtils.smoothstep(u,.17,hit));
          return;
        }
        const decay=(u-hit)/(1-hit);
        bell.sg.rotation.x=bell.impact*Math.exp(-decay*7)*Math.cos(decay*13)*(1-decay);
        bell.bg.rotation.x=-.079*Math.exp(-decay*3.8)*Math.sin(decay*25)*(1-decay)+.062*decay;
        bell.band.material=bell.litBand;
        bell.halo.material.color.set(0xffae5d).multiplyScalar(.16+.28*(1-decay));
        const pulseTime=T.MathUtils.clamp(decay*2,0,1);
        bell.pulse.material.opacity=.52*(1-pulseTime);
        bell.pulse.scale.setScalar(1+pulseTime*1.72);
      };
      if(live)K.anim(2.4,swing);
      else swing(1,1);
    },()=>{
      bellVersion++;
      bellRest();
    });

    // ------------------------------------------------------------ árvores baixas do festival
    const leafSurface=K.vcol({roughness:.83,side:T.DoubleSide,emissive:0x2d3524,emissiveIntensity:.13});
    const barkSurface=K.vcol({roughness:.93,emissive:0x2b1a14,emissiveIntensity:.15});
    const foldedLeaf=(outline,crease=.12)=>{
      const points=[0,0,crease],indices=[];
      for(const [x,y] of outline)points.push(x,y,-.053*x*x+.07*y*y);
      for(let i=0;i<outline.length;i++)indices.push(0,1+i,1+(i+1)%outline.length);
      const mesh=new T.BufferGeometry();
      mesh.setAttribute('position',new T.Float32BufferAttribute(points,3));
      mesh.setIndex(indices);mesh.computeVertexNormals();
      return mesh;
    };
    const mapleLeaf=foldedLeaf([[0,-.67],[-.24,-.35],[-.66,-.37],[-.50,-.07],[-1,.14],[-.48,.22],
      [-.67,.69],[-.29,.47],[0,1.01],[.25,.49],[.64,.68],[.48,.25],[.96,.15],[.53,-.04],[.65,-.36],[.24,-.33]]);
    const cherryLeaf=foldedLeaf([[0,-.82],[-.25,-.62],[-.33,-.40],[-.48,-.21],[-.38,-.08],[-.41,.19],
      [-.28,.38],[-.24,.56],[0,1],[.26,.55],[.30,.34],[.42,.12],[.39,-.10],[.46,-.23],[.31,-.44],[.20,-.66]],.14);
    const slenderLeaf=foldedLeaf([[0,-.93],[-.13,-.54],[-.23,-.12],[-.17,.44],[0,1],
      [.14,.39],[.21,-.14],[.11,-.57]],.11);
    const cherryFloret=(()=>{
      const parts=[];
      const shape=foldedLeaf([[0,-.14],[-.53,.07],[-.73,.39],[-.63,.72],[-.32,.94],[0,.76],
        [.31,.94],[.62,.70],[.70,.37],[.48,.07]],.10);
      for(let i=0;i<5;i++)parts.push([shape.clone().rotateZ(i*Math.PI*2/5),i%2?0xf5b8c9:0xffd5d7]);
      parts.push([new T.SphereGeometry(.17,7,4).scale(1,1,.4).translate(0,0,.09),0xe3a3a2]);
      return K.juntar(parts);
    })();
    const barkLimb=(points,widths,parts)=>{
      const sides=widths[0]>.083?9:6;
      const branch=statueLimb(points,widths,widths[0]>.083?16:9,sides);
      const v=branch.attributes.position;
      for(let i=0;i<v.count;i++){
        const ring=Math.floor(i/(sides+1)),side=i%(sides+1);
        const y=v.getY(i),crease=.0045*Math.sin(side*4.188+ring*.25)*Math.min(1,Math.max(0,widths[0]*14));
        v.setXYZ(i,v.getX(i)+crease*Math.cos(side*Math.PI*2/sides),y,v.getZ(i)+crease*Math.sin(side*Math.PI*2/sides));
      }
      branch.computeVertexNormals();
      parts.push([branch,0x604135]);
      for(const end of [1,-1]){
        const p=points.map(([x,y,z],i)=>[x+end*widths[Math.min(widths.length-1,Math.round(i*(widths.length-1)/(points.length-1)))]*.57,
          y,z+Math.min(.019,widths[0]*.34)]);
        parts.push([kyotoTube(p,Math.max(.0017,widths[0]*.049),9,4),end>0?0x876454:0x3d2b27]);
      }
    };
    const mountainFoliage=(kind,center,radius,palette,rng,list,n=40)=>{
      const model=kind==='Momiji'?mapleLeaf:kind==='Sakura'?cherryLeaf:slenderLeaf;
      for(let i=0;i<n;i++){
        const phi=i*2.39996+1.6*rng(),span=.27+.70*Math.cbrt(rng()),lift=(rng()-.48)*radius*.95;
        const x=center[0]+radius*Math.cos(phi)*span,z=center[2]+radius*Math.sin(phi)*span;
        const y=center[1]+lift+.11*radius*Math.cos(phi*3);
        const size=radius*(.20+rng()*.26);
        const shape=model.clone().scale(size*(kind==='Niwaki'?.82:1),size*(kind==='Niwaki'?1.25:1.08),size*.74)
          .rotateX((rng()-.54)*1.82+1.03).rotateZ((rng()-.5)*1.77).rotateY(phi);
        shape.translate(x,y,z);
        list.push([shape,palette[i%palette.length]]);
      }
    };
    const maple=[0xb54835,0xce6241,0x893a31,0xd18c4b,0x695836];
    const green=[0x3e6244,0x58764a,0x315238,0x546f4d];
    const cherry=[0x60734a,0x7d8156,0x5d6b45,0x675c48];
    const tree=(kind,x,z,s,palette,index,solid=true)=>{
      const g=K.group(x,0,z,R()*6);g.scale.setScalar(s);g.name=kind+' do jardim '+index;
      const rng=K.rng(4100+index),wood=[],foliage=[],blossoms=[];
      barkLimb([[0,-.04,0],[-.07,.51,-.027],[.024,1.04,.033],[.132,1.68,.074],[.032,2.35,-.063]],
        [.137,.111,.088,.057,.014],wood);
      for(let i=0;i<6;i++){
        const a=i*Math.PI/3+rng()*.37,u=Math.cos(a),v=Math.sin(a);
        barkLimb([[u*.055,.189,v*.057],[u*.19,.061,v*.17],[u*(.31+rng()*.1),-.022,v*.32]],
          [.048,.032,.004],wood);
      }
      for(let i=0;i<7;i++){
        const a=i/7*Math.PI*2,reach=.35+R()*.4,r=.45+R()*.25,y=1.9+R()*.7;
        const center=[Math.cos(a)*reach,y,Math.sin(a)*reach];
        const root=[.05,1.34+(i%3)*.124,.052],joint=[center[0]*.62,y-.30,center[2]*.62];
        const tip=[center[0]*1.15,y+.109,center[2]*1.13];
        barkLimb([root,joint,tip],[.058,.032,.0065],wood);
        for(const side of [-1,1]){
          const out=[center[0]+Math.sin(a)*side*r*.71,y+r*(.13+side*.13),center[2]-Math.cos(a)*side*r*.61];
          barkLimb([joint,[(joint[0]+out[0])*.5,y-.16,(joint[2]+out[2])*.5],out],[.025,.016,.004],wood);
        }
        mountainFoliage(kind,center,r,palette,rng,foliage,kind==='Sakura'?41:68);
        if(kind==='Sakura'){
          for(let j=0;j<47;j++){
            const angle=rng()*Math.PI*2,radius=(.18+.86*Math.sqrt(rng()))*r;
            const size=.069+rng()*.092;
            blossoms.push([center[0]+Math.sin(angle)*radius,y+(rng()-.4)*r*.87,
              center[2]+Math.cos(angle)*radius,angle,[size,size,size],.48+rng()*1.44,(rng()-.5)*1.7]);
          }
        }
      }
      K.merge(wood,barkSurface,{parent:g,cast:false}).name='Tronco, raízes e galhos';
      K.merge(foliage,leafSurface,{parent:g,cast:false}).name='Copa com folhas dobradas';
      if(blossoms.length)plantBatches(cherryFloret,leafSurface,blossoms,'Flores de cerejeira em cinco pétalas',g,2.4);
      if(solid)K.colR(x,z,.25*s);
      return g;
    };
    [
      ['Momiji',13.8,-2.2,1.15,maple],['Niwaki',12.6,6.4,.95,green],['Sakura',-13.9,-2.4,1.1,cherry],
      ['Momiji',7.6,-5.6,.95,maple],['Niwaki',-7.8,-5.9,1,green],['Momiji',-14,9.7,.9,maple,false],
    ].forEach(([kind,x,z,size,colors,solid],i)=>tree(kind,x,z,size,colors,i+1,solid));
    // ------------------------------------------------------------ árvore e estante de omikuji
    const omikuji=(()=>{
      const x=10.2,z=-3.2;
      const exhibit=K.group(x,0,z);exhibit.name='Omikuji do jardim';
      const rack=K.group(0,0,0,0,exhibit);rack.name='Estante de 66 papéis da sorte';
      const frame=[],lightWood=0x91664a,darkWood=0x5a392e;
      for(const s of [-1,1]){
        frame.push([MIRA_BEVELED_PANEL(T,.117,1.53,.118,.012).translate(s, .779,0),lightWood]);
        frame.push([MIRA_BEVELED_PANEL(T,.152,.067,.151,.012).translate(s,1.541,0),darkWood]);
        frame.push([MIRA_BEVELED_PANEL(T,.216,.102,.199,.014).translate(s,.059,0),0x6c645a]);
        frame.push([kyotoRod([s,.20,0],[s*.79,.466,0],.026,.032,7),darkWood]);
        for(let i=0;i<3;i++){
          frame.push([new T.TorusGeometry(.063,.005,5,12).rotateX(Math.PI/2).translate(s,.751+i*.30,0),0x755b3f]);
        }
      }
      frame.push([MIRA_BEVELED_PANEL(T,2.15,.061,.118,.010).translate(0,1.492,0),0x76503a]);
      K.merge(frame,barkSurface,{parent:rack,cast:false}).name='Pórtico de madeira e bases de pedra';
      const paperColors=[0xe9dcc0,0xf2e7cf,0xdccbb0];
      const slipMaterial=K.vcol({roughness:.89,side:T.DoubleSide,emissive:0xb0a08a,emissiveIntensity:.19});
      const paperSlip=(variant)=>{
        const w=.023,skew=(variant-1)*.017;
        const p=[-w,-.121,.024,w,-.130,.028,-w,-.080,.002,w,-.080,.007,
          -w,-.032,-.018,w,-.033,-.012,-w*.83,.004,.000,w*.83,.004,.005,
          -w*.94,.016,.020,w*.94,.018,.017,-w,-.007,.029,w,-.006,.032,
          -.020+skew,-.056,.037,.021+skew,-.063,.039];
        const face=new T.BufferGeometry(),idx=[];
        for(let i=0;i<6;i++)idx.push(i*2,i*2+1,i*2+2,i*2+2,i*2+1,i*2+3);
        face.setAttribute('position',new T.Float32BufferAttribute(p,3));face.setIndex(idx);face.computeVertexNormals();
        const stitch=kyotoTube([[-.023,-.005,.022],[0,-.011,.031],[.023,-.004,.022]],.0025,8,5);
        return K.juntar([[face,paperColors[variant]],[stitch,0xb99e83]]);
      };
      const lineMat=K.mat(0x997d56,{roughness:.96});
      const ropeAt=(u,y)=>[(u-.5)*1.91,y-.071*Math.sin(u*Math.PI),.006*Math.sin(u*6.28)];
      const batches=[[],[],[]];
      for(let i=0;i<3;i++){
        const y=.75+i*.30,span=Array.from({length:13},(_,j)=>ropeAt(j/12,y));
        const cord=K.add(kyotoTube([[-1,y,0],...span,[1,y,0]],.0085,27,6),lineMat,0,0,0,{parent:rack,cast:false});
        cord.name='Corda vergada '+(i+1);
        for(let j=0;j<22;j++){
          const u=(-.95+j*.09+R()*.02)/1.91+.5,depth=(R()-.5)*.04,ry=R()*.4-.2,rz=(R()-.5)*.6;
          const [ax,ay,az]=ropeAt(T.MathUtils.clamp(u,0,1),y);
          batches[(i+j)%3].push([ax,ay-.004,az+depth*.28,ry,1,.07*Math.cos(j),rz]);
        }
      }
      for(let i=0;i<3;i++)K.inst(paperSlip(i),slipMaterial,batches[i],{parent:rack,cast:false}).name='Papéis dobrados da estante '+(i+1);
      const post=K.group(1.218,0,.046,0,exhibit);post.name='Placa escrita do omikuji';
      const signMap=kanjiTex('おみくじ',{w:96,h:256,bg:'#dfd3b7',color:'#943c36'});
      K.add(MIRA_BEVELED_PANEL(T,.437,.767,.066,.019),woodD,0,1.113,0,{parent:post,cast:false});
      K.add(new T.PlaneGeometry(.346,.670),K.texMat(signMap,{roughness:.86,relief:.18,
        emissive:0xc2a185,emissiveIntensity:.28}),0,1.113,.036,{parent:post,cast:false});
      K.add(MIRA_BEVELED_PANEL(T,.087,1.46,.089,.009),woodM,0,.74,-.046,{parent:post,cast:false});
      for(const y of [.802,1.433])for(const s of [-1,1])
        K.sphere(.009,K.brass,s*.156,y,.040,{parent:post,cast:false,s:[1,1,.5]},7,5);
      K.col(x-1.1,z-.2,x+1.1,z+.2);

      const pine=K.group(-.80,0,-1.10,0,exhibit);pine.name='Pinheiro com 40 omikuji';
      const wood=[],notes=[[],[],[]],puffs=[],rng=K.rng(4214);
      barkLimb([[0,-.02,0],[-.13,.49,.03],[.09,1.08,-.071],[-.16,1.79,-.12],[.061,2.52,-.06],[.045,3.221,.36]],
        [.158,.121,.102,.083,.044,.012],wood);
      for(let i=0;i<5;i++){
        const a=i*2.4;
        barkLimb([[0,.13,0],[Math.cos(a)*.19,.061,Math.sin(a)*.18],
          [Math.cos(a)*.396,-.025,Math.sin(a)*.32]],[.063,.045,.008],wood);
      }
      const branches=[
        [[-.055,1.61,-.104],[.31,1.77,-.197],[.68,1.78,-.261],[.88,1.96,-.31]],
        [[-.134,1.93,-.12],[-.46,1.98,.15],[-.78,2.02,.25],[-.98,2.21,.42]],
        [[-.031,2.20,-.103],[.44,2.34,.05],[.66,2.44,.22],[.82,2.64,.20]],
        [[.052,2.45,-.062],[-.35,2.56,-.23],[-.59,2.62,-.48],[-.75,2.80,-.70]]
      ];
      const guides=branches.map(points=>new T.CatmullRomCurve3(points.map(p=>new T.Vector3(...p))));
      for(let i=0;i<branches.length;i++){
        barkLimb(branches[i],[.066,.043,.026,.0055],wood);
        const p=branches[i][2];
        for(const side of [-1,1]){
          const tip=[p[0]+side*.22,p[1]+.24,p[2]+side*.24];
          barkLimb([p,[p[0]+side*.16,p[1]+.082,p[2]+side*.25],tip],[.030,.024,.004],wood);
          mountainFoliage('Niwaki',tip,.33,[0x345345,0x294435,0x466148,0x3e5840],rng,puffs,49);
        }
        mountainFoliage('Niwaki',branches[i][3],.31,[0x355342,0x4a654c,0x2d4836],rng,puffs,49);
      }
      barkLimb([[.045,3.02,.217],[.024,3.259,.385],[0,3.35,.603],[-.087,3.44,.675]],[.038,.031,.022,.0085],wood);
      K.merge(wood,barkSurface,{parent:pine,cast:false}).name='Tronco podado e quatro galhos do pinheiro';
      K.merge(puffs,leafSurface,{parent:pine,cast:false}).name='Ramos de agulhas do pinheiro';
      for(let i=0;i<40;i++){
        const roll=R(),reach=R(),lift=R(),twist=R();
        const p=guides[i%4].getPoint(.425+.51*((i/4|0)+reach*.73)/10);
        notes[i%3].push([p.x+(roll-.5)*.035,p.y-.028,p.z+(lift-.5)*.017,(twist-.5)*2.44,
          .87+roll*.29,.19*(lift-.5),(reach-.5)*.42]);
      }
      for(let i=0;i<3;i++)K.inst(paperSlip(i),slipMaterial,notes[i],{parent:pine,cast:false}).name='Papéis dos galhos '+(i+1);
      K.colR(x-.8,z-1.1,.3);

      const root=K.group(-.80,3.35,-.50,0,exhibit);root.name='Omikuji vermelho da missão';
      const streamer=K.group(0,-.044,.006,0,root);streamer.name='Faixa vermelha que se desenrola';
      const inkSun=K.canvasTex(96,288,(ctx,w,h)=>{
        const rng=K.rng(4217);
        ctx.fillStyle='#dc3a36';ctx.fillRect(0,0,w,h);
        for(let i=0;i<1900;i++){
          ctx.fillStyle=i%3?'rgba(255,204,147,.16)':'rgba(127,44,46,.20)';
          ctx.fillRect(rng()*w,rng()*h,.6+rng()*1.4,1+rng()*4);
        }
        ctx.strokeStyle='#ed985d';ctx.lineWidth=2;ctx.strokeRect(6,10,w-12,h-20);
        ctx.font=`700 38px ${JP}`;ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillStyle='#ffe0af';
        for(const [i,c] of [...'御神籤'].entries())ctx.fillText(c,w/2,65+i*57);
        for(let i=0;i<3;i++){ctx.fillStyle='#a32e34';ctx.fillRect(9,h-35+i*5,w-18,1.8);}
      });
      const redPaper=new T.MeshBasicMaterial({map:inkSun,side:T.DoubleSide,toneMapped:false});
      const geo=new T.PlaneGeometry(.340,1.39,8,19).translate(0,-.695,0);
      const p=geo.attributes.position;
      const ribbon=K.add(geo,redPaper,0,0,0,{parent:streamer,cast:false});ribbon.name='Papel vermelho com inscrição';
      const tie=K.mat(0xf1c08c,{roughness:.82,emissive:0xa76d52,emissiveIntensity:.35});
      K.add(kyotoTube([[-.043,-.012,-.010],[-.009,.027,.001],[.029,.024,.011],[.048,-.013,.013]],.009,12,6),
        tie,0,0,0,{parent:root,cast:false});
      K.add(kyotoTube([[-.039,-.02,.016],[0,-.060,.021],[.037,-.024,.014]],.007,9,6),
        tie,0,0,0,{parent:root,cast:false});
      const drape=t=>{
        for(let i=0;i<p.count;i++){
          const x=p.getX(i),y=p.getY(i),u=-y/1.39;
          p.setZ(i,u*(.082*Math.sin(t*2.76-u*6.2+x*6)+.040*Math.sin(x*21-t*1.39+u*9))+.029*u*u);
        }
        p.needsUpdate=true;geo.computeVertexNormals();
      };
      drape(0);geo.computeBoundingSphere();geo.boundingSphere.radius+=.17;
      K.tick((dt,t)=>{if(root.visible)drape(t);});
      K.slot(x-.7,z+.7,x-.7,z,'talk');K.slot(x+.6,z+.8,x+.6,z,'talk');
      return {root,streamer};
    })();
    let omikujiVersion=0;
    const resetOmikuji=()=>{
      omikujiVersion++;
      omikuji.root.visible=false;
      omikuji.streamer.scale.y=.02;
    };
    resetOmikuji();
    K.tell('omikuji',live=>{
      const turn=++omikujiVersion;
      omikuji.root.visible=true;
      omikuji.streamer.scale.y=live?.02:1;
      if(live)K.anim(.80,e=>{
        if(turn===omikujiVersion)omikuji.streamer.scale.y=.02+.98*e;
      });
    },resetOmikuji);
    // ------------------------------------------------------------ bancos com guarda-sóis nodate-gasa
    {
      const places=[[8.6,-.8,0],[8.6,3.1,0],[12,1.4,Math.PI/2]];
      const weave=K.canvasTex(256,128,(ctx,w,h)=>{
        const rng=K.rng(4242);
        ctx.fillStyle='#9f423c';ctx.fillRect(0,0,w,h);
        for(let y=0;y<h;y+=2){
          ctx.fillStyle=y%4?'rgba(230,141,97,.18)':'rgba(101,38,44,.32)';
          ctx.fillRect(0,y,w,.8);
        }
        for(let i=0;i<880;i++){
          ctx.fillStyle=i%4?'rgba(235,172,119,.13)':'rgba(93,39,47,.18)';
          ctx.fillRect(rng()*w,rng()*h,.5+rng()*2,.65+rng()*1.25);
        }
        ctx.strokeStyle='#d07b65';ctx.setLineDash([2.5,2.8]);ctx.lineWidth=1.3;
        ctx.strokeRect(5,5,w-10,h-10);
      });
      const textile=K.texMat(weave,{color:0xe7856d,roughness:.97,relief:.24,side:T.DoubleSide,
        emissive:0x98392c,emissiveIntensity:.18});
      const lattice=K.mat(0x87614a,{roughness:.79}),teaBlack=K.mat(0x484950,{roughness:.61,metalness:.32});
      const glaze=K.mat(0xb19470,{roughness:.48,metalness:.09}),matcha=K.mat(0x728445,{roughness:.60});
      const serving=K.mat(0xe4d2aa,{roughness:.44}),rim=K.mat(0xad7457,{roughness:.51});
      const treat=[0xe698ad,0xf3ddbc,0x93a365].map(color=>K.mat(color,{roughness:.70}));
      const umbrellaMap=K.canvasTex(320,320,(ctx,w,h)=>{
        const rng=K.rng(4243),cx=w/2,cy=h/2,g=ctx.createRadialGradient(cx,cy,0,cx,cy,w*.53);
        g.addColorStop(0,'#8d342d');g.addColorStop(.29,'#c57754');g.addColorStop(.73,'#bb4a39');g.addColorStop(1,'#922f2a');
        ctx.fillStyle=g;ctx.fillRect(0,0,w,h);
        for(let i=0;i<3800;i++){
          const x=rng()*w,y=rng()*h;
          ctx.fillStyle=i%2?'rgba(247,194,136,.14)':'rgba(92,27,28,.18)';
          ctx.fillRect(x,y,.65+rng()*2,1+rng()*2);
        }
        for(let j=0;j<24;j++){
          const a=j*Math.PI/12;
          ctx.strokeStyle=j%2?'rgba(250,199,139,.46)':'rgba(88,25,26,.38)';
          ctx.lineWidth=1.55;ctx.beginPath();ctx.moveTo(cx,cy);ctx.lineTo(cx+Math.cos(a)*w*.57,cy+Math.sin(a)*w*.57);ctx.stroke();
        }
        for(const [r,width] of [[.154,2],[.181,4],[.429,2],[.451,3]]){
          ctx.strokeStyle='rgba(245,193,131,.62)';ctx.lineWidth=width;
          ctx.beginPath();ctx.arc(cx,cy,w*r,0,Math.PI*2);ctx.stroke();
        }
      });
      const oilPaper=K.texMat(umbrellaMap,{side:T.DoubleSide,color:0xfba98b,roughness:.85,relief:.21,
        emissive:0xb6443a,emissiveIntensity:.27});
      const upper=(r,i)=>.272-.52*r**1.17+.023*Math.sin(Math.PI*r)
        - .012*r*r*Math.sin(i*Math.PI/2)**2;
      const canopyGeo=(()=>{
        const positions=[],uv=[],indices=[],n=96,rows=10;
        for(let k=0;k<=rows;k++){
          const r=k/rows;
          for(let i=0;i<=n;i++){
            const a=i/n*Math.PI*2,x=r*Math.cos(a),z=r*Math.sin(a);
            positions.push(x*1.478,upper(r,i),z*1.478);
            uv.push(.5+x*.478,.5+z*.478);
          }
        }
        for(let k=0;k<rows;k++)for(let i=0;i<n;i++){
          const a=k*(n+1)+i,b=a+n+1;
          indices.push(a,a+1,b,b,a+1,b+1);
        }
        const mesh=new T.BufferGeometry();
        mesh.setAttribute('position',new T.Float32BufferAttribute(positions,3));
        mesh.setAttribute('uv',new T.Float32BufferAttribute(uv,2));
        mesh.setIndex(indices);mesh.computeVertexNormals();
        return mesh;
      })();
      const supports=(()=>{
        const parts=[],ribs=24;
        for(let i=0;i<ribs;i++){
          const a=i*Math.PI*2/ribs,x=Math.cos(a),z=Math.sin(a);
          const points=[.04,.22,.46,.73,.98,1].map(r=>[x*r*1.478,upper(r,i*4)-.021,z*r*1.478]);
          parts.push([kyotoTube(points,.0125,12,5),i%2?0xaf835b:0xc8a372]);
          parts.push([kyotoRod([x*.043,-.478,z*.043],[x*.735,upper(.50,i*4)-.050,z*.735],.012,.009,6),0x9b7655]);
          parts.push([new T.SphereGeometry(.032,8,6).scale(1,.68,1).translate(x*1.482,upper(1,i*4)-.015,z*1.482),0x84533d]);
        }
        const edge=Array.from({length:49},(_,i)=>{
          const a=i/48*Math.PI*2;
          return [Math.cos(a)*1.476,upper(1,i*2)-.005,Math.sin(a)*1.476];
        });
        parts.push([kyotoTube(edge,.017,72,6),0xa85643]);
        return K.juntar(parts);
      })();
      const drape=(()=>{
        const positions=[],uv=[],faces=[];
        const bends=[[-.309,.493],[-.286,.500],[-.099,.500],[.115,.500],[.282,.495],
          [.315,.479],[.333,.441],[.344,.378],[.338,.312],[.353,.246]];
        for(let row=0;row<bends.length;row++){
          const [z,y]=bends[row],fold=Math.max(0,(row-4)/5);
          for(let i=0;i<=24;i++){
            const u=i/24,x=1.84*(u-.5);
            positions.push(x*.998,y+.012*fold*Math.sin(x*15+1.2),z+fold*(.015*Math.sin(x*23)+.006*Math.cos(x*40)));
            uv.push(u,1-row/(bends.length-1));
          }
        }
        for(let row=0;row<bends.length-1;row++)for(let i=0;i<24;i++){
          const a=row*25+i,b=a+25;
          faces.push(a,b,a+1,b,b+1,a+1);
        }
        const mesh=new T.BufferGeometry();
        mesh.setAttribute('position',new T.Float32BufferAttribute(positions,3));
        mesh.setAttribute('uv',new T.Float32BufferAttribute(uv,2));mesh.setIndex(faces);mesh.computeVertexNormals();
        return mesh;
      })();
      places.forEach(([x,z,ry],i)=>{
        const g=K.group(x,0,z,ry);g.name='Banco de chá do jardim '+(i+1);
        const bench=K.group(0,0,0,0,g);bench.name='Estrutura de madeira do banco';
        const o={parent:bench,cast:false};
        K.add(MIRA_BEVELED_PANEL(T,1.82,.080,.570,.014),woodM,0,.434,0,o);
        for(const s of [-1,1]){
          for(const side of [-1,1]){
            K.add(kyotoRod([s*.813,.025,side*.235],[s*.742,.407,side*.199],.037,.041,8),woodD,0,0,0,o);
            K.add(MIRA_BEVELED_PANEL(T,.126,.035,.104,.008),lattice,s*.815,.045,side*.237,o);
          }
          K.add(MIRA_BEVELED_PANEL(T,1.58,.096,.067,.013),lattice,0,.342,s*.217,o);
          K.add(MIRA_BEVELED_PANEL(T,.083,.057,.435,.010),woodM,s*.765,.230,0,o);
        }
        K.add(MIRA_BEVELED_PANEL(T,1.54,.069,.087,.011),woodD,0,.195,0,o);
        const draped=K.group(0,0,0,0,g);draped.name='Manta vermelha com costura';
        K.add(drape,textile,0,0,0,{parent:draped,cast:false});

        const tea=K.group(.733,.497,-.082,.08,g);tea.name='Bule de ferro e chá verde';
        const t={parent:tea,cast:false};
        K.lathe([[0,0],[.102,0],[.135,.008],[.146,.022],[.138,.026],[.10,.016],[0,.016]],
          glaze,0,0,0,t,19);
        K.lathe([[0,.016],[.069,.016],[.107,.048],[.120,.093],[.107,.131],[.070,.153],[0,.153]],
          teaBlack,0,0,0,t,20);
        K.torus(.077,.0046,glaze,0,.136,0,{...t,rx:Math.PI/2},5,20);
        K.sphere(.020,teaBlack,0,.154,0,{...t,s:[.92,.69,.92]},10,6);
        K.add(kyotoTube([[-.090,.090,0],[-.075,.183,0],[0,.221,0],[.075,.183,0],[.091,.09,0]],.009,17,6),teaBlack,0,0,0,t);
        K.add(kyotoRod([-.085,.075,.039],[-.143,.129,.082],.018,.009,9),teaBlack,0,0,0,t);
        K.lathe([[0,0],[.029,0],[.031,.015],[.041,.057],[.038,.061],[.034,.054],[.025,.011],[0,.01]],
          glaze,-.076,0,.219,t,14);
        K.add(new T.CircleGeometry(.034,14).rotateX(-Math.PI/2),matcha,-.076,.048,.219,t);

        const dish=K.group(-.719,.499,.028,-.17,g);dish.name='Prato com três doces dango';
        const d={parent:dish,cast:false};
        K.add(MIRA_BEVELED_PANEL(T,.247,.022,.172,.009),serving,0,.011,0,d);
        for(const s of [-1,1])K.box(.243,.018,.011,rim,0,.021,s*.078,d);
        K.add(kyotoRod([-.105,.035,.012],[.115,.039,.012],.0033,.0027,6),woodL,0,0,0,d);
        for(let k=0;k<3;k++)
          K.sphere(.038,treat[k],-.082+k*.066,.056,.012,{...d,s:[.94,.90,.91]},11,7);

        const umbrella=K.group(0,0,-.45,0,g);umbrella.name='Guarda-sol nodate-gasa '+(i+1);
        const u={parent:umbrella,cast:false};
        K.lathe([[0,0],[.165,0],[.179,.059],[.14,.126],[.073,.161],[0,.161]],
          granite,0,0,0,u,16);
        K.cyl(.035,.042,2.62,bambooDry,0,1.36,0,u,11);
        for(const y of [.297,.77,1.29,1.78,2.15])K.torus(.036,.008,lattice,0,y,0,{...u,rx:Math.PI/2},6,13);
        K.cyl(.070,.073,.100,lattice,0,1.978,0,u,13);
        K.torus(.069,.008,woodD,0,2.03,0,{...u,rx:Math.PI/2},7,14);
        const paperTop=K.group(0,2.46,0,0,umbrella);paperTop.name='Cúpula curva e 24 varetas';
        K.add(canopyGeo,oilPaper,0,0,0,{parent:paperTop,cast:false}).name='Papel oleado do guarda-sol';
        K.add(supports,barkSurface,0,0,0,{parent:paperTop,cast:false}).name='Varetas radiais e aro de bambu';
        const finial=K.lathe([[0,0],[.108,0],[.114,.021],[.071,.060],[.039,.091],[0,.112]],
          woodD,0,2.704,0,{...u,s:[1,i===1?.50:1,1]},16);
        finial.name='Remate torneado do guarda-sol';
        const a=L2W(x,z,ry,-.9,-.30),b=L2W(x,z,ry,.9,.30);
        K.col(a[0],a[1],b[0],b[1]);
        for(const lx of [-.45,.45]){
          const p=L2W(x,z,ry,lx,.02),f=L2W(x,z,ry,lx,1);
          K.slot(p[0],p[1],f[0],f[1],'sit');
        }
      });
      K.pool(9.8,1.2,3.5,0xffa060,.22);
      K.slot(10.4,.3,9.6,1.6,'talk');K.slot(10.6,2.6,9.6,1.6,'talk');K.slot(7.2,1.2,9,1.2,'talk');
    }
    // kakigori (raspadinha de gelo) na lateral direita
    {
      const X=13.55,Z=4.4,g=yatai(X,Z,RR,{name:'Barraca de kakigori',txt:'かき氷',
        noren:'#2e8ac8',stripe:'#2e8ac8',panel:'#f6f6ff',ink:'#2e5fa8',slots:[-.6,.6]});
      const shaver=K.group(-.60,.906,.50,0,g);shaver.name='Raspador de gelo esmaltado';
      const red=K.mat(0x943532,{roughness:.41,metalness:.34});
      const enamel=K.mat(0x3b7891,{roughness:.43,metalness:.22});
      const steel=K.mat(0xc1beca,{roughness:.35,metalness:.55}), frost=K.mat(0xc4edf0,{
        roughness:.41,metalness:.06,emissive:0x75bccf,emissiveIntensity:.25
      });
      const o={parent:shaver,cast:false};
      K.add(MIRA_BEVELED_PANEL(T,.40,.046,.348,.014),enamel,0,.025,0,o);
      for(const x of [-.14,.14])for(const z of [-.111,.111])
        K.cyl(.031,.033,.026,iron,x,.013,z,o,8);
      const chassis=carvedProfile([[-.15,.02],[-.13,.311],[-.085,.416],[-.013,.449],[.112,.406],
        [.15,.337],[.113,.304],[.068,.378],[-.010,.389],[-.074,.335],[-.096,.02]],.067,.009);
      K.add(chassis,red,0,.045,-.101,o);
      K.lathe([[.046,.205],[.111,.205],[.124,.231],[.140,.244],[.140,.268],[.105,.268],[.092,.243],
        [.048,.241],[.046,.235],[.046,.205]],steel,0,0,.019,o,24);
      K.torus(.128,.008,enamel,0,.257,.019,{...o,rx:Math.PI/2},6,23);
      const iceBlock=MIRA_BEVELED_PANEL(T,.147,.108,.134,.022);
      K.add(iceBlock,frost,.008,.318,.024,{...o,ry:.26,rz:-.096});
      K.cyl(.064,.082,.028,steel,0,.383,.019,o,14);
      K.cyl(.014,.016,.166,iron,0,.438,.019,o,10);
      K.cyl(.027,.025,.046,red,0,.49,.019,o,13);
      const handle=K.group(-.124,.339,-.059,0,shaver);handle.name='Volante do raspador';
      K.torus(.116,.012,enamel,0,0,0,{parent:handle,cast:false},7,26);
      K.cyl(.031,.034,.034,red,0,0,0,{parent:handle,cast:false,rx:Math.PI/2},10);
      for(let i=0;i<4;i++){
        const a=i*Math.PI/2+.32;
        K.add(kyotoRod([0,0,0],[Math.cos(a)*.109,Math.sin(a)*.109,0],.010,.007,7),
          enamel,0,0,0,{parent:handle,cast:false});
      }
      K.cyl(.019,.020,.077,woodL,.087,-.076,.029,{parent:handle,cast:false,rx:Math.PI/2},10);
      K.lathe([[0,.043],[.061,.043],[.070,.055],[.098,.100],[.091,.108],
        [.085,.098],[.063,.061],[0,.058]],steel,0,0,.037,o,20);

      const bottles=K.group(.105,.907,.616,0,g);bottles.name='Cinco caldas na bandeja de kakigori';
      const bottleColors=[0xd84b60,0x599fd7,0x6aa279,0xe7b45f,0xdf90a9];
      const caps=K.mat(0xe1d5cf,{roughness:.52}), label=K.mat(0xf2e5d1,{roughness:.70});
      const labelStripe=K.mat(0x547eaa,{roughness:.65});
      K.add(MIRA_BEVELED_PANEL(T,.642,.024,.186,.008),woodL,.239,.011,0,{parent:bottles,cast:false});
      K.box(.65,.018,.016,enamel,.239,.027,.084,{parent:bottles,cast:false});
      for(const [i,color] of bottleColors.entries()){
        const bottle=K.group(i*.118,.023,(i%2)*.039-.02,.28*(i-2),bottles);
        bottle.name='Garrafa de calda '+(i+1);
        const q={parent:bottle,cast:false};
        const syrup=K.mat(color,{roughness:.26,metalness:.08,emissive:color,emissiveIntensity:.21});
        K.lathe([[0,0],[.028,0],[.037,.014],[.035,.157],[.031,.178],[.016,.198],[.015,.223],[0,.223]],
          syrup,0,0,0,q,14);
        K.cyl(.037,.038,.059,label,0,.085,0,q,15);
        K.cyl(.039,.039,.011,labelStripe,0,.094,0,q,15);
        K.cyl(.019,.019,.030,caps,0,.216,0,q,13);
        K.torus(.018,.0025,steel,0,.216,0,{...q,rx:Math.PI/2},5,12);
      }

      const servings=K.group(.885,.907,.48,0,g);servings.name='Três kakigori servidos';
      const porcelain=K.mat(0xe1e0df,{roughness:.37});
      const gravel=K.canvasTex(96,96,(ctx,w,h)=>{
        const rng=K.rng(732);ctx.fillStyle='#c3dae7';ctx.fillRect(0,0,w,h);
        for(let i=0;i<270;i++){
          const x=rng()*w,y=rng()*h,r=.4+rng()*2;
          ctx.fillStyle=i%3?'rgba(244,248,255,.6)':'rgba(115,145,162,.36)';
          ctx.beginPath();ctx.moveTo(x-r,y);ctx.lineTo(x+r,y-r);ctx.lineTo(x+r*.7,y+r);ctx.closePath();ctx.fill();
        }
      });
      const snow=K.texMat(gravel,{color:0xd7e9f3,roughness:.80,relief:.26,emissive:0xa6bbd0,emissiveIntensity:.28});
      const spoon=K.mat(0xc8aa82,{roughness:.69});
      for(let i=0;i<3;i++){
        const cup=K.group((i%2)*.036,0,-.179+i*.174,0,servings);cup.name='Tigela de kakigori '+(i+1);
        const q={parent:cup,cast:false};
        const glaze=K.mat(bottleColors[i],{roughness:.32,emissive:bottleColors[i],emissiveIntensity:.31});
        K.lathe([[0,0],[.042,0],[.047,.011],[.070,.053],[.071,.061],[.064,.060],[.058,.044],[.036,.011],[0,.011]],
          porcelain,0,0,0,q,17);
        K.torus(.069,.0038,glaze,0,.058,0,{...q,rx:Math.PI/2},5,17);
        K.sphere(1,snow,0,.067,0,{...q,s:[.064,.044,.056]},13,9);
        K.sphere(1,snow,.013,.101,-.006,{...q,s:[.041,.040,.035]},12,8);
        for(let j=0;j<6;j++){
          const a=j*Math.PI/3+i*.5;
          K.sphere(.017,glaze,Math.cos(a)*.029,.113+(j%3)*.006,Math.sin(a)*.024,
            {...q,s:[.77,.65,.85]},8,6);
        }
        K.add(kyotoRod([-.023,.084,.019],[-.072,.162,.057],.004,.003,6),spoon,0,0,0,q);
      }

      const banner=K.group(0,2.50,1.29,0,g);banner.name='Bandeira de gelo com vara e costura';
      K.add(kyotoRod([0,.078,-.41],[0,.003,0],.017,.014,8),woodD,0,0,0,{parent:banner,cast:false});
      K.cyl(.013,.013,.75,woodL,0,0,0,{parent:banner,cast:false,rz:Math.PI/2},10);
      for(const x of [-.383,.383])K.sphere(.018,woodD,x,0,0,{parent:banner,cast:false},10,7);
      const flagTex=K.canvasTex(192,224,(ctx,w,h)=>{
        const rng=K.rng(737);
        ctx.fillStyle='#e7e1d6';ctx.fillRect(0,0,w,h);
        ctx.fillStyle='#4c6a98';
        ctx.beginPath();
        for(let x=0;x<=w;x+=4)ctx.lineTo(x,h-37+Math.sin(x*.092)*6);
        ctx.lineTo(w,h);ctx.lineTo(0,h);ctx.closePath();ctx.fill();
        ctx.strokeStyle='#d5e0e2';ctx.lineWidth=2.6;
        for(let j=0;j<2;j++){
          ctx.beginPath();
          for(let x=0;x<=w;x+=4)ctx.lineTo(x,h-28+j*9+Math.sin(x*.092)*5);
          ctx.stroke();
        }
        ctx.fillStyle='#ab3946';ctx.font=`700 111px ${JP}`;ctx.textAlign='center';ctx.textBaseline='middle';
        ctx.fillText('氷',w/2,h/2-14);
        for(let i=0;i<1050;i++){
          ctx.fillStyle=i%2?'rgba(69,70,80,.1)':'rgba(255,248,232,.26)';
          ctx.fillRect(rng()*w,rng()*h,.6+rng()*1.5,.8+rng()*2.2);
        }
        ctx.strokeStyle='rgba(91,64,76,.40)';ctx.lineWidth=1.8;ctx.setLineDash([3,3]);
        ctx.strokeRect(5,7,w-10,h-15);
      });
      const cloth=new T.PlaneGeometry(.675,.653,12,13).translate(0,-.327,0);
      const pose=cloth.attributes.position;
      const flag=K.add(cloth,K.texMat(flagTex,{side:T.DoubleSide,roughness:.92,relief:.18,
        emissive:0x72758c,emissiveIntensity:.28}),0,0,0,{parent:banner,cast:false});
      flag.name='Pano ondulante 氷';
      const drape=t=>{
        for(let i=0;i<pose.count;i++){
          const x=pose.getX(i),y=pose.getY(i),weight=Math.max(0,-y/.655);
          pose.setZ(i,weight*(.045*Math.sin(x*12-y*5-t*1.9)+.023*Math.sin(x*22+t*2.7)));
        }
        pose.needsUpdate=true;
        cloth.computeVertexNormals();
      };
      drape(0);
      cloth.computeBoundingSphere();
      cloth.boundingSphere.radius+=.08;
      K.tick((dt,t)=>drape(t));
    }

    // ------------------------------------------------------------ riacho com ponte vermelha arqueada
    const creek=K.group(0,0,7.8);creek.name='Riacho do festival';
    const wetStone=K.mat(0x625f59,{roughness:.74,metalness:.07});
    const currentTexture=(repeat,count,wide)=>K.canvasTex(512,256,(ctx,w,h)=>{
      ctx.fillStyle=wide?'#346073':'#5a9da6';ctx.fillRect(0,0,w,h);
      for(let i=0;i<count;i++){
        const x=R()*w,y=R()*h,len=(wide?6:10)+R()*(wide?26:40);
        const r=(wide?110:130)+R()*80,g=(wide?150:180)+R()*60,b=(wide?180:190)+R()*50;
        const alpha=(wide?.05:.06)+R()*(wide?.10:.14),width=1+R()*1.5;
        ctx.lineWidth=width;
        const stroke=(start)=>{
          const gradient=ctx.createLinearGradient(start,y,start+len,y);
          gradient.addColorStop(0,`rgba(${r},${g},${b},0)`);
          gradient.addColorStop(.42,`rgba(${r},${g},${b},${alpha})`);
          gradient.addColorStop(1,`rgba(${r},${g},${b},0)`);
          ctx.strokeStyle=gradient;
          ctx.beginPath();ctx.moveTo(start,y);ctx.quadraticCurveTo(start+len*.54,y-2,start+len,y);
          ctx.stroke();
        };
        stroke(x);
        if(x+len>w)stroke(x-w);
      }
      const drift=K.rng(wide?1404:1403);
      for(let i=0;i<27;i++){
        const x=drift()*w,y=drift()*h,len=42+drift()*78,step=2+drift()*6;
        ctx.strokeStyle=i%4?'rgba(171,205,215,.13)':'rgba(26,71,89,.17)';
        ctx.lineWidth=.8+drift()*2;
        for(let offset=-w;offset<=w;offset+=w){
          const start=x+offset;
          ctx.beginPath();ctx.moveTo(start,y);
          ctx.bezierCurveTo(start+len*.24,y-step,start+len*.68,y+step,start+len,y-1);
          ctx.stroke();
        }
      }
    },repeat);
    const currentRelief=(repeat,wide)=>{
      const texture=K.canvasTex(128,128,(ctx,w,h)=>{
        const image=ctx.createImageData(w,h),scale=wide?1:1.5;
        for(let y=0;y<h;y++)for(let x=0;x<w;x++){
          const u=x/w*Math.PI*2,v=y/h*Math.PI*2,i=(x+y*w)*4;
          const dx=12*scale*Math.sin(2*u+3*v)+5*Math.sin(5*u-7*v);
          const dy=29*scale*Math.sin(2*u+3*v)+12*Math.sin(3*u+11*v);
          image.data.set([128+dx,128+dy,Math.sqrt(127**2-dx*dx-dy*dy)+128,255],i);
        }
        ctx.putImageData(image,0,0);
      },repeat);
      texture.encoding=T.LinearEncoding;
      return texture;
    };
    const currentSurface=(w,d,amount)=>{
      const mesh=new T.PlaneGeometry(w,d,w>100?80:70,w>100?22:6).rotateX(-Math.PI/2);
      const p=mesh.attributes.position;
      for(let i=0;i<p.count;i++){
        const x=p.getX(i),z=p.getZ(i);
        p.setY(i,amount*(Math.sin(x*.88+z*6.5)*.65+Math.sin(x*2.1-z*3.25)*.35));
      }
      mesh.computeVertexNormals();
      return mesh;
    };
    const sheen=K.canvasTex(128,96,(ctx,w,h)=>{
      const rng=K.rng(1405);
      for(let i=0;i<40;i++){
        const y=4+i*(h-8)/39,center=w*.5+(rng()-.5)*25,len=16+rng()*32;
        const span=Math.sin((i+.5)/40*Math.PI);
        const left=center-len*span,right=center+len*span;
        const gradient=ctx.createLinearGradient(left,y,right,y);
        const opacity=span*(.11+rng()*.56);
        gradient.addColorStop(0,'rgba(255,244,222,0)');
        gradient.addColorStop(.42,`rgba(255,244,222,${opacity})`);
        gradient.addColorStop(.60,`rgba(255,231,205,${opacity*.77})`);
        gradient.addColorStop(1,'rgba(255,229,205,0)');
        ctx.fillStyle=gradient;ctx.fillRect(left,y,right-left,.5+rng()*2);
      }
    });
    const reflections=(name,parent,list,colors,opacity)=>{
      const material=new T.MeshBasicMaterial({map:sheen,transparent:true,depthWrite:false,
        blending:T.AdditiveBlending,toneMapped:false,opacity});
      const reflected=K.inst(new T.PlaneGeometry(1,1).rotateX(-Math.PI/2),material,list,{parent,cast:false});
      reflected.name=name;reflected.renderOrder=1;
      reflected.raycast=()=>{};
      reflected.frustumCulled=false;
      colors.forEach((color,i)=>reflected.setColorAt(i,new T.Color(color)));
      return reflected;
    };
    const waterTex=currentTexture([10,1],700,false),creekNormal=currentRelief([16,1],false);
    const streamWater=new T.MeshStandardMaterial({color:0x74a9af,map:waterTex,normalMap:creekNormal,
      normalScale:new T.Vector2(.65,.65),metalness:.25,roughness:.24,envMapIntensity:1.0,
      emissive:0x317785,emissiveIntensity:.51,transparent:true,opacity:.48,depthWrite:false});
    const creekSheet=K.add(currentSurface(90,1.6,.004),streamWater,0,-.28,0,{parent:creek,cast:false});
    creekSheet.name='Corrente translúcida do riacho';creekSheet.raycast=()=>{};
    const sediment=K.canvasTex(256,128,(ctx,w,h)=>{
      const rng=K.rng(1406);
      ctx.fillStyle='#366063';ctx.fillRect(0,0,w,h);
      for(let i=0;i<980;i++){
        const x=rng()*w,y=rng()*h,r=.5+rng()*6,shade=52+Math.floor(rng()*73);
        ctx.fillStyle=`rgba(${shade},${shade+19},${shade+14},${.14+rng()*.48})`;
        ctx.beginPath();ctx.ellipse(x,y,r,r*.50,rng()*Math.PI,0,Math.PI*2);ctx.fill();
      }
    },[31,1]);
    const bed=K.add(currentSurface(90,1.64,.013),K.texMat(sediment,{
      color:0x739494,roughness:.91,relief:.21,emissive:0x27444a,emissiveIntensity:.61
    }),0,-.448,0,{parent:creek,cast:false});
    bed.name='Leito de seixos do riacho';bed.raycast=()=>{};
    const banks=K.group(0,0,0,0,creek);banks.name='Taludes de pedra do riacho';
    for(const side of [-1,1]){
      const geo=new T.BufferGeometry(),positions=[],indices=[],uvs=[];
      for(let i=0;i<=90;i++){
        const x=i-45,jitter=Math.sin(i*2.43)*.023;
        positions.push(x,-.444,side*(.685+jitter),x,-.25,side*(.72+jitter),
          x,-.075,side*(.788+jitter),x,.015,side*(.819+jitter));
        for(let y=0;y<4;y++)uvs.push(i*.37,y/3);
        if(i>=90)continue;
        for(let y=0;y<3;y++){
          const a=i*4+y,b=a+4;
          if(side>0)indices.push(a,a+1,b,b,a+1,b+1);
          else indices.push(a,b,a+1,b,b+1,a+1);
        }
      }
      geo.setAttribute('position',new T.Float32BufferAttribute(positions,3));
      geo.setAttribute('uv',new T.Float32BufferAttribute(uvs,2));geo.setIndex(indices);geo.computeVertexNormals();
      K.add(geo,K.texMat(graniteTexture,{color:0x777d73,roughness:.88,relief:.29,side:T.DoubleSide}),
        0,0,0,{parent:banks,cast:false}).name='Face rochosa do talude '+side;
    }
    const riverStone=(detail,seed)=>{
      const rock=new T.IcosahedronGeometry(1,detail),p=rock.attributes.position;
      for(let i=0;i<p.count;i++){
        const x=p.getX(i),y=p.getY(i),z=p.getZ(i);
        const ridge=1+.14*Math.sin(x*4+y*6+seed)*Math.cos(z*5-y*3);
        p.setXYZ(i,x*1.23*ridge,Math.max(-.52,y)*.71*ridge,z*.95*ridge);
      }
      rock.computeVertexNormals();
      return K.normaisLisas(rock,1.23,.71,.95);
    };
    {
      const rocks=[[],[],[]];
      for(let i=0;i<120;i++){
        const z=R()<.5?-.80+R()*.12:.68+R()*.12;
        let x=-16+R()*32;
        if(Math.abs(x)<1.55)x+=x<0?-1.77:1.77;
        if(Math.abs(x+10)<.55)x+=x<-10?-.66:.66;
        rocks[i%3].push([x,-.027,z,R()*6,.12+R()*.14]);
      }
      const tones=[wetStone,K.mat(0x73746d,{roughness:.86}),K.mat(0x888076,{roughness:.81})];
      tones.forEach((tone,i)=>{
        K.inst(riverStone(1,31+i),tone,rocks[i],{parent:banks,cast:false}).name='Maciço de pedras '+(i+1);
      });
      const rs=K.rng(1409),small=[];
      for(let i=0;i<142;i++){
        const x=-15+rs()*30,z=(rs()<.5?-1:1)*(.52+rs()*.23);
        small.push([x,-.336,z,rs()*6,.034+rs()*.095]);
      }
      K.inst(riverStone(0,40),wetStone,small,{parent:banks,cast:false}).name='Seixos semi-submersos';
    }
    const streamShine=[],streamColors=[];
    for(let i=0;i<18;i++){
      const x=-14+i*1.7+R(),r=.5+R()*.4;
      streamShine.push([x,-.272,.11*Math.sin(i*2.9),-.16+.31*Math.sin(i*2.4),[r*1.66,1,r*.96]]);
      streamColors.push(i%3?0xe89c52:0xe2614c);
    }
    const creekLight=reflections('Reflexos das lanternas no riacho',creek,streamShine,streamColors,.37);
    K.tick((dt,t)=>{
      waterTex.offset.x=-t*.072;
      creekNormal.offset.set(-t*.123,Math.sin(t*.36)*.03);
      creekLight.material.opacity=.32+Math.sin(t*1.7)*.055;
    });
    K.col(-14.5,6.95,-10.65,8.65);K.col(-9.35,6.95,-1.45,8.65);K.col(1.45,6.95,14.5,8.65);
    // A luz de cada hotaru varia com sua própria fase.
    {
      const n=40,pos=new Float32Array(n*3),colors=new Float32Array(n*3),seeds=[];
      for(let i=0;i<n;i++)seeds.push([-14+R()*28,7.0+R()*2.2,R()*6,.3+R()*.5]);
      const geo=new T.BufferGeometry();
      geo.setAttribute('position',new T.BufferAttribute(pos,3));
      geo.setAttribute('color',new T.BufferAttribute(colors,3));
      const mat=new T.PointsMaterial({vertexColors:true,map:K.radialTex,size:.14,transparent:true,
        blending:T.AdditiveBlending,depthWrite:false,toneMapped:false,opacity:.76});
      const hotaru=new T.Points(geo,mat);hotaru.name='Quarenta hotaru sobre a água';
      hotaru.frustumCulled=false;hotaru.raycast=()=>{};K.root.add(hotaru);
      K.tick((dt,t)=>{
        seeds.forEach(([x,z,phase,speed],i)=>{
          const a=t*speed+phase,v=.19+.91*Math.max(0,Math.sin(t*(2+speed)+phase))**3;
          pos.set([x+Math.sin(a)*.67,.64+Math.sin(a*1.71)*.23,z+Math.cos(a*.81+phase)*.38],i*3);
          colors.set([v*.87,v*1.12,v*.26],i*3);
        });
        geo.attributes.position.needsUpdate=geo.attributes.color.needsUpdate=true;
      });
    }
    // As carpas que se aproximam da ponte têm corpo, nadadeiras e cauda em lotes instanciados.
    {
      const school=K.group(0,0,0,0,creek);school.name='Cardume de doze carpas';
      const breeds=[
        {name:'Kohaku',base:0xf0d4b9,patch:0xdb4b28,fin:0xe0a788,marks:[[-.09,.012,.059,.052],[.047,-.020,.053,.040],[.164,.014,.054,.050]]},
        {name:'Sanke',base:0xe8ddd0,patch:0xd25a38,fin:0xd9b29f,marks:[[-.126,.019,.035,.041],[.028,-.020,.072,.049],[.155,.020,.043,.041]]},
        {name:'Ogon',base:0xe9a747,patch:0xf2d580,fin:0xdf8f3d,marks:[[-.090,-.016,.051,.048],[.071,.015,.071,.054],[.161,0,.044,.049]]},
      ];
      const profile=[[-.216,.007,.006],[-.184,.020,.016],[-.138,.035,.025],[-.080,.047,.035],[-.02,.057,.046],
        [.047,.060,.049],[.099,.056,.042],[.150,.042,.034],[.184,.029,.023],[.205,.014,.013],[.214,.001,.001]];
      const carp=(breed,index)=>{
        const pos=[],tint=[],faces=[],n=24;
        const base=new T.Color(breed.base),patch=new T.Color(breed.patch),charcoal=new T.Color(0x383040),shade=new T.Color();
        for(let j=0;j<profile.length;j++){
          const [z,w,h]=profile[j];
          for(let i=0;i<=n;i++){
            const a=i/n*Math.PI*2,x=Math.sin(a)*w,y=Math.cos(a)*h;
            let coverage=0;
            for(const [z0,x0,l,r] of breed.marks){
              const d=Math.hypot((z-z0)/l,(x-x0)/r)+.15*Math.sin(i*1.7+j*1.6);
              coverage=Math.max(coverage,1-T.MathUtils.smoothstep(d,.64,1.22));
            }
            const dorsal=T.MathUtils.smoothstep(y,-.018,.028);
            shade.copy(base).lerp(patch,coverage*dorsal);
            if(index===1){
              const speck=Math.max(0,1-Math.hypot((z+.046)/.039,(x-.013)/.026),
                1-Math.hypot((z-.094)/.031,(x+.021)/.025));
              shade.lerp(charcoal,speck*dorsal*.95);
            }
            shade.multiplyScalar(.84+.15*dorsal+.044*Math.sin(j*2.83+i*Math.PI));
            pos.push(x,y,z);tint.push(shade.r,shade.g,shade.b);
          }
        }
        for(let j=0;j<profile.length-1;j++)for(let i=0;i<n;i++){
          const a=j*(n+1)+i,b=a+n+1;
          faces.push(a,b,a+1,a+1,b,b+1);
        }
        const body=new T.BufferGeometry();
        body.setAttribute('position',new T.Float32BufferAttribute(pos,3));
        body.setAttribute('color',new T.Float32BufferAttribute(tint,3));body.setIndex(faces);body.computeVertexNormals();
        const accents=[
          [carvedProfile([[-.107,.012],[-.068,.027],[-.019,.051],[.039,.036],[.068,.014]],.008,.0026)
            .rotateY(-Math.PI/2),breed.fin],
          [new T.SphereGeometry(.013,8,6).scale(.79,.47,.61).translate(0,-.011,.205),breed.fin],
        ];
        for(const s of [-1,1]){
          accents.push(
            [carvedProfile([[0,0],[.036,-.006],[.071,-.036],[.051,-.064],[.014,-.033]],.005,.002)
              .rotateX(Math.PI/2).rotateZ(-s*.24).scale(s,1,1).translate(s*.039,-.012,.076),breed.fin],
            [new T.SphereGeometry(.0094,8,6).translate(s*.030,.011,.168),0x281f22],
            [new T.SphereGeometry(.0031,6,4).translate(s*.035,.016,.170),0xfaf0cf],
            [kyotoTube([[s*.026,.020,.129],[s*.043,.006,.105],[s*.041,-.018,.112]],.0022,5,5),breed.fin],
            [kyotoTube([[s*.010,-.010,.208],[s*.020,-.017,.214],[s*.032,-.019,.204]],.0017,5,5),breed.fin],
          );
        }
        // A reflexão da nadadeira esquerda exige inverter a ordem dos vértices.
        const leftFin=accents[2][0],verts=leftFin.attributes.position,normals=leftFin.attributes.normal;
        for(let i=0;i<verts.count;i+=3){
          for(const data of [verts,normals]){
            const a=[data.getX(i+1),data.getY(i+1),data.getZ(i+1)];
            data.setXYZ(i+1,data.getX(i+2),data.getY(i+2),data.getZ(i+2));
            data.setXYZ(i+2,...a);
          }
        }
        const details=K.juntar(accents),skin=body.toNonIndexed();
        const merged=new T.BufferGeometry();
        for(const key of ['position','normal','color']){
          const a=skin.attributes[key].array,b=details.attributes[key].array;
          const buffer=new Float32Array(a.length+b.length);buffer.set(a);buffer.set(b,a.length);
          merged.setAttribute(key,new T.BufferAttribute(buffer,3));
        }
        const tailCarp=carvedProfile([[-.017,0],[-.040,.047],[-.063,.101],[-.062,.131],
          [-.031,.101],[0,.075],[.034,.104],[.067,.144],[.059,.100],[.039,.045],[.013,0]],.006,.002)
          .rotateX(-Math.PI/2).rotateZ(.14);
        const fin=K.juntar([
          [tailCarp,breed.fin],
          ...[-1,1].map(s=>[kyotoTube([[s*.007,.001,-.011],[s*.027,.006,-.052],[s*.050,.011,-.105]],.0021,7,5),breed.base])
        ]);
        const material=K.vcol({roughness:.54,emissive:0x7d5031,emissiveIntensity:.11});
        const make=(geo,label)=>{
          const mesh=new T.InstancedMesh(geo,material,4);
          mesh.name=label+' '+breed.name;mesh.frustumCulled=false;mesh.userData.noCol=true;
          mesh.raycast=()=>{};mesh.castShadow=false;school.add(mesh);
          return mesh;
        };
        return [make(merged,'Corpo da carpa'),make(fin,'Cauda articulada')];
      };
      const batches=breeds.map(carp),rng=K.rng(4242),fish=[];
      for(let i=0;i<12;i++){
        const x=-13+rng()*26,z=.84*(rng()-.5),speed=.25+rng()*.15,phase=rng()*Math.PI*2;
        fish.push({breed:i%3,index:Math.floor(i/3),x,z,tx:x,tz:z,speed,phase,heading:0});
      }
      const body=new T.Object3D(),tail=new T.Object3D(),tailPose=new T.Matrix4();
      let check=0,underBridge=false;
      const choose=(p,close)=>{
        p.tx=close?(rng()-.5)*2.16:T.MathUtils.clamp(p.x+(rng()<.5?-1:1)*(2+rng()*6),-14,14);
        p.tz=(rng()-.5)*(close?.71:.86);
      };
      const swim=(dt,t)=>{
        dt=Math.min(dt,.10);check-=dt;
        if(check<=0){
          check=.4;
          const next=K.perto(0,7.8,1.4,0)>0;
          if(next!==underBridge)for(const p of fish)choose(p,next);
          underBridge=next;
        }
        for(const p of fish){
          if(Math.hypot(p.tx-p.x,p.tz-p.z)<.105)choose(p,underBridge);
          const dx=p.tx-p.x,dz=p.tz-p.z,d=Math.hypot(dx,dz);
          const yaw=Math.atan2(dx,dz),delta=yaw-p.heading;
          p.heading+=Math.atan2(Math.sin(delta),Math.cos(delta))*Math.min(1,dt*6.5);
          const v=(underBridge?.71:p.speed)*Math.min(1,d*2);
          p.x+=Math.sin(yaw)*v*dt;p.z+=Math.cos(yaw)*v*dt;
          const wave=t*(underBridge?8.1:5.7)+p.phase,scale=1+(p.breed===1?.09:0);
          body.position.set(p.x,-.357+.005*Math.sin(wave*.56),p.z);
          body.rotation.set(Math.sin(wave*.7)*.020,p.heading+Math.sin(wave)*.075,Math.sin(wave)*.049);
          body.scale.setScalar(scale);body.updateMatrix();
          tail.position.set(0,0,-.205);tail.rotation.y=Math.sin(wave)*.38;tail.updateMatrix();
          tailPose.multiplyMatrices(body.matrix,tail.matrix);
          const [bodyMesh,tailMesh]=batches[p.breed];
          bodyMesh.setMatrixAt(p.index,body.matrix);tailMesh.setMatrixAt(p.index,tailPose);
        }
        for(const pair of batches)for(const mesh of pair)mesh.instanceMatrix.needsUpdate=true;
      };
      swim(0,0);
      K.tick(swim);
    }
    // Shishi-odoshi na beira do riacho.
    {
      const mechanism=K.group(-6.5,-.05,8.25,-Math.PI/2);mechanism.name='Shishi-odoshi de bambu';
      const bambooGrain=K.canvasTex(128,256,(ctx,w,h)=>{
        const rng=K.rng(1410),gradient=ctx.createLinearGradient(0,0,w,0);
        gradient.addColorStop(0,'#9b9551');gradient.addColorStop(.34,'#b5ad69');
        gradient.addColorStop(.64,'#817b41');gradient.addColorStop(1,'#9b9551');
        ctx.fillStyle=gradient;ctx.fillRect(0,0,w,h);
        for(let i=0;i<270;i++){
          const x=rng()*w,y=rng()*h;
          ctx.strokeStyle=i%4?'rgba(60,66,34,.19)':'rgba(239,219,141,.26)';
          ctx.lineWidth=.6+rng()*1.6;
          ctx.beginPath();ctx.moveTo(x,y);ctx.lineTo(x+(rng()-.5)*3,y+5+rng()*69);ctx.stroke();
        }
      },[1,1]);
      const bambooSkin=K.texMat(bambooGrain,{color:0xc0b472,relief:.18,roughness:.66});
      const node=K.mat(0x696343,{roughness:.76}),cut=K.mat(0xc8ae6c,{roughness:.73});
      const strap=K.mat(0x9e825b,{roughness:.89}),pin=K.mat(0x524946,{roughness:.60,metalness:.33});
      const hollow=(r,length,deep)=>new T.LatheGeometry([
        [0,0],[r*.93,0],[r,Math.min(.024,length*.18)],[r,length-.008],[r*.95,length],
        [r*.76,length],[r*.73,length-.011],[r*.73,length-deep],[0,length-deep]
      ].map(p=>new T.Vector2(...p)),18).rotateX(-Math.PI/2);
      const base=K.group(0,0,0,0,mechanism);base.name='Base de pedra e suportes do bambu';
      const op={parent:base,cast:false};
      K.add(riverStone(1,54),granite,0,.029,.096,{...op,s:[.35,.125,.39]});
      K.add(riverStone(1,61),stoneG,0,.303,.415,{...op,s:[.193,.451,.222]});
      K.add(riverStone(2,67),granite,.005,.619,.382,{...op,s:[.096,.083,.132]});
      for(const side of [-1,1]){
        K.add(kyotoRod([side*.144,.065,.035],[side*.097,.80,0],.049,.043,8),woodD,0,0,0,op);
        K.add(kyotoRod([side*.145,.13,.159],[side*.097,.523,.024],.021,.028,8),woodM,0,0,0,op);
        K.torus(.043,.006,strap,side*.108,.711,.005,{...op,rx:Math.PI/2},6,16);
      }
      K.cyl(.023,.023,.30,pin,0,.80,0,{...op,rz:Math.PI/2},12);
      for(const side of [-1,1])K.sphere(.029,K.brass,side*.151,.80,0,{...op,s:[.41,1,1]},9,6);
      const pivot=K.group(0,.80,0,0,mechanism);pivot.name='Pêndulo vazado com boca de bambu';
      const moving={parent:pivot,cast:false};
      K.add(hollow(.064,.945,.31),bambooSkin,0,0,.385,moving);
      for(const z of [-.31,-.019,.255])K.torus(.063,.006,node,0,0,z,moving,7,18);
      K.torus(.057,.0068,cut,0,0,-.558,moving,7,18);
      K.torus(.054,.004,strap,0,0,.080,moving,6,18);
      const fill=K.add(new T.CircleGeometry(.044,16).rotateX(-Math.PI/2),
        new T.MeshBasicMaterial({color:0x99d3d6,transparent:true,opacity:.37,depthWrite:false}),
        0,-.025,-.456,{parent:pivot,cast:false,rx:.22,s:[1,1,1.65]});
      fill.name='Lâmina de água dentro do bambu';

      const inlet=K.group(0,0,0,0,mechanism);inlet.name='Bica fixa vazada de bambu';
      const waterIn={parent:inlet,cast:false};
      K.add(kyotoRod([.014,.047,.574],[.006,1.31,.574],.040,.031,12),bambooSkin,0,0,0,waterIn);
      for(const y of [.286,.550,.884,1.169])K.torus(.039,.005,node,.009,y,.574,{...waterIn,rx:Math.PI/2},6,15);
      K.add(hollow(.039,1.13,.11),bambooSkin,0,1.278,.59,{...waterIn,rx:-.095});
      K.torus(.035,.0053,cut,0,1.171,-.535,waterIn,6,16);
      for(const z of [.481,.506,.531])K.torus(.040,.007,strap,0,1.268,z,waterIn,6,16);
      K.add(kyotoRod([0,.763,.575],[0,1.195,.238],.018,.020,7),woodM,0,0,0,waterIn);

      const flow=K.group(0,0,0,0,mechanism);flow.name='Jatos e gotas do shishi-odoshi';
      const clearWater=new T.MeshBasicMaterial({color:0x93d6e5,transparent:true,opacity:.59,
        blending:T.AdditiveBlending,depthWrite:false,toneMapped:false});
      const flowGeo=new T.CylinderGeometry(1,1,1,7,1,true);
      const stream=(name)=>{
        const mesh=K.add(flowGeo,clearWater,0,0,0,{parent:flow,cast:false});
        mesh.name=name;mesh.renderOrder=2;return mesh;
      };
      const feed=stream('Jato da bica');
      const fall=[0,1,2,3,4,5].map(i=>stream('Queda de água '+(i+1)));
      const drops=[];
      for(let i=0;i<9;i++)drops.push(K.sphere(.007,clearWater,0,0,0,{parent:flow,cast:false},6,4));
      const surface=K.group(.037,-.224,-.533,0,mechanism);surface.name='Ondas no ponto de impacto';
      const rings=[0,1].map(i=>K.add(new T.RingGeometry(.067+i*.015,.082+i*.015,25).rotateX(-Math.PI/2),
        new T.MeshBasicMaterial({color:0xaadae1,transparent:true,opacity:0,depthWrite:false,side:T.DoubleSide,
          blending:T.AdditiveBlending,toneMapped:false}),0,i*.001,0,{parent:surface,cast:false}));
      const up=new T.Vector3(0,1,0),a=new T.Vector3(),b=new T.Vector3(),axis=new T.Vector3();
      const place=(mesh,a,b,r)=>{
        axis.subVectors(b,a);
        mesh.position.copy(a).addScaledVector(axis,.5);mesh.scale.set(r,axis.length(),r);
        mesh.quaternion.setFromUnitVectors(up,axis.normalize());
      };
      [mechanism,surface].forEach(g=>g.traverse(mesh=>{mesh.userData.noCol=true;}));
      const animate=(dt,t)=>{
        const u=t%7;
        let angle=.32;
        if(u<5.6)angle=.32-u*.22/5.6;
        else if(u<5.93)angle=.10-.75*T.MathUtils.smoothstep(u,5.6,5.93);
        else if(u<6.28)angle=-.65;
        else {
          const back=T.MathUtils.smoothstep(u,6.28,6.77);
          const wave=Math.max(0,u-6.75);
          angle=-.65+back*.97+Math.sin(wave*51)*.05*Math.max(0,1-wave*4);
        }
        pivot.rotation.x=angle;
        const y=.80+.559*Math.sin(angle),z=-.559*Math.cos(angle);
        feed.visible=u<5.6;
        if(feed.visible){
          a.set(0,1.167,-.535);b.set(0,y,z);
          place(feed,a,b,.0074+.0011*Math.sin(t*12));
        }
        fill.visible=u>1.1&&u<5.84;
        fill.position.y=-.033+Math.min(.034,u*.006);
        fill.scale.z=1.23+Math.min(.81,u*.16);
        const pouring=u>=5.72&&u<6.40,progress=T.MathUtils.smoothstep(u,5.72,6.0);
        const flight=f=>[.044*Math.sin(f)*progress,y+(-.224-y)*f*f,z-.088*f*progress];
        for(let i=0;i<fall.length;i++){
          const segment=fall[i];segment.visible=pouring;
          if(!pouring)continue;
          const length=T.MathUtils.smoothstep(u,5.72,5.94),p=i/fall.length,q=(i+1)/fall.length;
          a.set(...flight(p*length));b.set(...flight(q*length));
          place(segment,a,b,(.016-.007*p)*(1-.7*T.MathUtils.smoothstep(u,6.16,6.40)));
        }
        for(let i=0;i<drops.length;i++){
          const life=(u-5.90-i*.029)/.44,drop=drops[i];
          drop.visible=life>=0&&life<1;
          if(drop.visible){
            drop.position.set(.067*Math.sin(i*2.38)*life,-.223+.14*Math.sin(life*Math.PI),-.527+.14*Math.cos(i*2.38)*life);
            drop.scale.setScalar(1-life*.62);
          }
        }
        rings.forEach((ring,i)=>{
          const fade=(u-5.91-i*.14)/.83;
          ring.visible=fade>0&&fade<1;
          if(ring.visible){
            ring.material.opacity=.51*(1-fade);
            ring.scale.set(.70+fade*2.35,1,.61+fade*1.86);
          }
        });
      };
      animate(0,0);K.tick(animate);
    }
    const ford=K.group(-10,0,7.8);ford.name='Quatro pedras da travessia';
    for(const [i,z] of [-.60,-.15,.30,.70].entries()){
      const step=K.add(riverStone(2,71+i),K.mat(i%2?0x82827c:0x6c7572,{roughness:.84}),
        i===1?.12:-.05,-.187,z,{parent:ford,cast:false,s:[.365,.305,.375],ry:.42*i});
      step.name='Pedra de travessia '+(i+1);
    }
    // Ponte arqueada vermelha (taiko-bashi).
    {
      const bridge=K.group(0,0,0);bridge.name='Ponte vermelha taiko-bashi';
      const z0=6.5,z1=9.1,length=z1-z0,arc=u=>Math.sin(u*Math.PI)*.12;
      const deck=K.group(0,0,0,0,bridge);deck.name='Quatorze tábuas da ponte';
      const woodGrain=K.canvasTex(256,96,(ctx,w,h)=>{
        const rng=K.rng(1412);ctx.fillStyle='#a98562';ctx.fillRect(0,0,w,h);
        for(let i=0;i<295;i++){
          const x=rng()*w,y=rng()*h,len=7+rng()*95;
          ctx.strokeStyle=i%4?'rgba(77,42,22,.29)':'rgba(216,172,118,.33)';
          ctx.lineWidth=.45+rng()*1.7;
          ctx.beginPath();ctx.moveTo(x,y);ctx.bezierCurveTo(x+len*.33,y+2,x+len*.66,y-1,x+len,y);
          ctx.stroke();
        }
      });
      const boards=[0xccbcaa,0xbca58d,0xd7c6ad].map(color=>K.texMat(woodGrain,{color,roughness:.84,relief:.24}));
      const nails=[],plankDepth=length/14-.002;
      for(let i=0;i<14;i++){
        const u=(i+.5)/14,z=z0+u*length,y=arc(u)+.020,angle=-Math.cos(u*Math.PI)*.12*Math.PI/length;
        const woodPlank=MIRA_BEVELED_PANEL(T,2.51,.071,plankDepth,.009);
        const points=woodPlank.attributes.position,uv=woodPlank.attributes.uv;
        for(let j=0;j<uv.count;j++){
          const along=points.getX(j)/2.53+.5,across=points.getZ(j)/plankDepth+.5;
          uv.setXY(j,i%2?1-along:along,.03+.24*(i%4)+.23*T.MathUtils.clamp(across,0,1));
        }
        const plank=K.add(woodPlank,boards[i%3],0,y,z,{parent:deck,rx:angle,cast:false});
        plank.name='Tábua da ponte '+(i+1);plank.userData.noCol=true;
        for(const x of [-1.108,1.108])nails.push([x,y+.038,z,0,1,angle]);
      }
      const heads=K.inst(new T.CylinderGeometry(.012,.013,.005,8),K.iron,nails,{parent:deck,cast:false});
      heads.userData.noCol=true;
      const rail=K.group(0,0,0,0,bridge);rail.name='Vigas arqueadas e guarda-corpos lacados';
      const lacquer=K.mat(0xa94032,{roughness:.39,metalness:.17});
      const shadowRed=K.mat(0x762a2b,{roughness:.57});
      const collars=K.mat(0xbc983f,{roughness:.50,metalness:.57});
      const gb=[[0,0],[.055,0],[.074,.020],[.075,.049],[.063,.086],[.049,.116],
        [.035,.142],[.016,.177],[.007,.197],[0,.202]];
      const sideParts=[];
      for(const side of [-1,1]){
        const sideX=side*1.22;
        const beam=[],railTop=[],lower=[];
        for(let i=0;i<=16;i++){
          const u=i/16,y=arc(u),z=z0+u*length;
          beam.push([sideX,-.062+y*.93,z]);railTop.push([side*1.28,.757+1.19*y,z]);
          lower.push([side*1.28,.425+1.07*y,z]);
        }
        K.add(kyotoTube(beam,.077,22,8).scale(1,1.16,1),shadowRed,0,0,0,{parent:rail});
        K.add(kyotoTube(railTop,.051,22,8),lacquer,0,0,0,{parent:rail});
        K.add(kyotoTube(lower,.032,22,7),lacquer,0,0,0,{parent:rail});
        for(let i=0;i<=5;i++){
          const u=i/5,y=arc(u),z=z0+u*length,x=side*1.28,corner=i===0||i===5;
          K.add(MIRA_BEVELED_PANEL(T,corner?.142:.100,.773,corner?.133:.103,.014),
            lacquer,x,y+.375,z,{parent:rail});
          K.box(.155,.059,.145,shadowRed,x,y+.055,z,{parent:rail,cast:false});
          if(corner){
            K.cyl(.079,.077,.061,collars,x,y+.771,z,{parent:rail,cast:false},16);
            K.lathe(gb,K.brass,x,y+.792,z,{parent:rail,cast:false},18);
          } else K.cyl(.053,.056,.029,collars,x,y+.744,z,{parent:rail,cast:false},12);
          if(i<5){
            const next=z+length/5,mid=(z+next)/2;
            sideParts.push([kyotoRod([sideX,y-.095,z],[sideX,arc((u+.1))+.036,mid],.024,.024,6),0x87362c]);
          }
        }
      }
      for(const u of [.08,.27,.50,.73,.92]){
        const z=z0+u*length,y=arc(u);
        sideParts.push([MIRA_BEVELED_PANEL(T,2.60,.080,.121,.014).translate(0,y-.066,z),0x613d32]);
      }
      for(const z of [6.58,9.02]){
        K.add(MIRA_BEVELED_PANEL(T,2.56,.13,.218,.018),granite,0,-.054,z,{parent:rail,cast:false});
        for(const x of [-1.07,1.07])
          K.add(riverStone(1,60),wetStone,x,-.205,z,{parent:rail,cast:false,s:[.206,.29,.26]});
      }
      K.merge(sideParts,tileTrim,{parent:rail,cast:false});
      K.col(-1.5,z0,-1.2,z1);K.col(1.2,z0,1.5,z1);
      K.plight(0,2.4,8.3,0xffb070,1.0,8);
      K.slot(-.7,7.4,-3,7.4,'view');
    }
    // Lanterna de papel sobre flutuador de madeira e rampa de lançamento.
    const streamLantern=(()=>{
      const launch=K.group(6.5,0,8.68);
      launch.name='Prancha de lançamento das lanternas';
      const decking=[];
      for(let i=0;i<7;i++){
        decking.push([MIRA_BEVELED_PANEL(T,.127,.047,.534,.008)
          .translate((i-3)*.138,-.027,0),i%3?0x7e5a3b:0x916c4b]);
      }
      for(const dx of [-.405,.405]){
        decking.push([new T.BoxGeometry(.08,.095,.522).translate(dx,-.072,0),0x60422d]);
        K.cyl(.047,.054,.43,woodD,dx,-.241,-.202,{parent:launch,cast:false},9);
      }
      K.merge(decking,tileTrim,{parent:launch,cast:false});
      const paper=paperLanternMap(128,128,['#ae9475','#ead2a8','#f1dcb3'],[{text:'祈',u:.5}],768);
      const unlit=K.texMat(paper,{relief:.17,roughness:.92,side:T.DoubleSide});
      const lit=K.texMat(paper,{relief:.17,roughness:.92,side:T.DoubleSide,emissive:0xffb25d,
        emissiveMap:paper,emissiveIntensity:1.12});
      const paperGeo=new T.PlaneGeometry(.236,.227,6,5);
      const v=paperGeo.attributes.position;
      for(let i=0;i<v.count;i++){
        const x=v.getX(i),y=v.getY(i);
        v.setZ(i,.012*(1-(x/.118)**2)*(1-(y/.1135)**2));
      }
      paperGeo.computeVertexNormals();
      const floatBody=(x,y,z,parent,scale=1)=>{
        const g=K.group(x,y,z,0,parent);g.scale.setScalar(scale);
        g.userData.noCol=true;
        const raft=[];
        for(let i=0;i<4;i++)
          raft.push([MIRA_BEVELED_PANEL(T,.081,.045,.346,.009).translate((i-1.5)*.083,.022,0),
            i%2?0x9b764e:0x845c40]);
        for(const z of [-.114,.114])
          raft.push([new T.BoxGeometry(.334,.022,.043).translate(0,.009,z),0x573b2b]);
        for(const xx of [-.13,.13])for(const zz of [-.13,.13])
          raft.push([MIRA_BEVELED_PANEL(T,.021,.264,.021,.006).translate(xx,.177,zz),0x734b34]);
        for(const y of [.066,.298])for(const rz of [0,Math.PI/2])for(const z of [-.129,.129]){
          raft.push([new T.BoxGeometry(.278,.024,.024).translate(0,y,z).rotateY(rz),0x844f32]);
        }
        K.merge(raft,tileTrim,{parent:g,cast:false}).name='Flutuador e caixilhos de madeira';
        const panels=[];
        for(let i=0;i<4;i++){
          const angle=i*Math.PI/2;
          panels.push(K.add(paperGeo,unlit,Math.sin(angle)*.121,.182,Math.cos(angle)*.121,
            {parent:g,cast:false,ry:angle}));
          panels[i].name='Vão de papel '+(i+1);
        }
        K.cyl(.027,.034,.012,brass,0,.073,0,{parent:g,cast:false},12);
        K.cyl(.013,.016,.058,K.mat(0xd0b68b,{roughness:.91}),0,.103,0,{parent:g,cast:false},10);
        return {g,panels};
      };
      const {g,panels}=floatBody(6.5,0,8.75,K.root);
      g.name='Lanterna flutuante da missão';
      for(let i=0;i<4;i++){
        const reserve=floatBody(7.40+i*.38,-.008,8.95+(i%2)*.12,K.root,.82).g;
        reserve.name='Lanterna flutuante de reserva '+(i+1);
        reserve.rotation.y=(i-1.5)*.11;
      }
      const flame=K.flame(0,.135,0,.041,0xffb24e,g);flame.name='Chama da lanterna flutuante';
      flame.visible=false;
      const halo=K.halo(0,.19,.017,.41,0xffb454,0,g);halo.name='Halo da lanterna flutuante';
      const waterGlow=K.pool(6.5,8.75,.56,0xffa95d,.22,-.274);
      waterGlow.name='Reflexo aderente à água';
      waterGlow.visible=false;
      const ripple=K.add(new T.RingGeometry(.152,.179,24).rotateX(-Math.PI/2),
        new T.MeshBasicMaterial({color:0xffb06b,transparent:true,opacity:.25,depthWrite:false,
          blending:T.AdditiveBlending,side:T.DoubleSide}),6.5,-.273,8.75,{cast:false});
      ripple.name='Ondulação da lanterna na água';ripple.visible=false;ripple.renderOrder=3;
      ripple.raycast=()=>{};
      return {g,panels,unlit,lit,halo,flame,waterGlow,ripple};
    })();
    let waterLanternVersion=0,adrift=false;
    const reflectStreamLantern=t=>{
      const {g,waterGlow,ripple}=streamLantern;
      const wet=g.position.z<8.60&&g.position.y<-.218;
      waterGlow.visible=ripple.visible=wet;
      if(!wet)return;
      waterGlow.position.x=g.position.x;waterGlow.position.z=g.position.z;
      waterGlow.material.opacity=.63+.22*Math.sin(t*3.5);
      waterGlow.scale.set(1.01+.09*Math.sin(t*2.1),1,.69+.07*Math.cos(t*1.95));
      ripple.position.x=g.position.x;ripple.position.z=g.position.z;
      const wave=t*.60%1;
      ripple.scale.set(1.0+wave*.81,1,.79+wave*.62);
      ripple.material.opacity=.26*(1-wave);
    };
    K.tick((dt,t)=>{
      if(adrift){
        const {g}=streamLantern;
        g.position.y=-.277+Math.sin(t*2.0)*.004;
        g.rotation.y=Math.sin(t*.7)*.23;
        g.rotation.z=Math.sin(t*1.7)*.049;
      }
      reflectStreamLantern(t);
    });
    K.tell('lanterna',live=>{
      const current=++waterLanternVersion;
      const {g,panels,lit,flame,halo}=streamLantern;
      adrift=false;
      panels.forEach(panel=>{panel.material=lit;});
      flame.visible=true;
      halo.material.color.set(0xffb455).multiplyScalar(.46);
      const launch=(e,u,t)=>{
        if(current!==waterLanternVersion)return;
        g.position.set(6.5+e*2.5,-.277*T.MathUtils.smoothstep(e,.13,.53),
          8.75-Math.min(1,e*2.7));
        g.rotation.y=.37*Math.sin(e*Math.PI);
        g.rotation.z=-.10*Math.sin(e*Math.PI*2);
        adrift=u>=1;
        reflectStreamLantern(t);
      };
      if(live)K.anim(3.0,launch);
      else launch(1,1,0);
    },()=>{
      waterLanternVersion++;
      const {g,panels,unlit,flame,halo,waterGlow,ripple}=streamLantern;
      adrift=false;
      panels.forEach(panel=>{panel.material=unlit;});
      flame.visible=false;
      halo.material.color.set(0);
      waterGlow.visible=ripple.visible=false;
      g.position.set(6.5,0,8.75);
      g.rotation.set(0,0,0);
    });
    // ------------------------------------------------------------ margem da frente: lanternas de pedra, hortênsias, cerca de bambu
    const bigToro=toro(-4.2,10.2,0,1,true);
    bigToro.group.name='Tōrō da missão';
    bigToro.finial.scale.y=.50;
    K.colR(-4.2,10.2,.4);
    const toroLight=K.plight(-4.2,1.4,9.6,0xffa850,.9,5);
    toroLight.name='Luz de missão do tōrō';
    const toroPool=K.pool(-4.2,10.2,1.6,0xffa850,.5);
    toroPool.name='Reflexo da lanterna da missão';
    let toroVersion=0;
    K.tell('toro',live=>{
      const version=++toroVersion;
      bigToro.win.material=bigToro.off;
      bigToro.flame.visible=false;
      const settle=e=>{
        if(version!==toroVersion)return;
        toroLight.intensity=.9*(1-e)*(Math.sin(e*40)>=0?1:.38);
        toroPool.material.opacity=1-e;
      };
      if(live)K.anim(1,settle);
      else settle(1);
    },()=>{
      toroVersion++;
      bigToro.win.material=bigToro.on;
      bigToro.flame.visible=true;
      toroLight.intensity=.9;
      toroPool.material.opacity=1;
    });
    toro(4.2,10.2,0,1,true);
    K.colR(4.2,10.2,.4);
    K.pool(4.2,10.2,1.4,0xffa850,.4);
    // Cercas de bambu do jardim e das duas laterais.
    {
      const boundary=K.group();boundary.name='Três cercas de bambu amarrado';
      const profile=[[0,-.50],[.036,-.50],[.041,-.470],[.042,.458],[.044,.471],[.043,.485],
        [.038,.50],[.027,.50],[.024,.479],[.024,.431],[0,.429]];
      const stalk=new T.LatheGeometry(profile.map(p=>new T.Vector2(...p)),7);
      const pos=stalk.attributes.position,uv=stalk.attributes.uv;
      for(let i=0;i<pos.count;i++)uv.setY(i,T.MathUtils.clamp(pos.getY(i)+.5,0,1));
      const bambooTexture=K.canvasTex(64,256,(ctx,w,h)=>{
        const rng=K.rng(4304),grain=ctx.createLinearGradient(0,0,w,0);
        grain.addColorStop(0,'#ae925f');grain.addColorStop(.34,'#c2aa75');
        grain.addColorStop(.71,'#ac8e5a');grain.addColorStop(1,'#ae925f');
        ctx.fillStyle=grain;ctx.fillRect(0,0,w,h);
        for(let i=0;i<140;i++){
          ctx.fillStyle=i%3?'rgba(100,75,48,.20)':'rgba(225,192,131,.18)';
          ctx.fillRect(rng()*w,rng()*h,.55+rng()*.95,2+rng()*44);
        }
        for(const y of [.23,.61,.979]){
          const row=h*(1-y);
          ctx.fillStyle='#947951';ctx.fillRect(0,row-.9,w,3.1);
          ctx.fillStyle='#b69a65';ctx.fillRect(0,row-1.8,w,1.1);
        }
      });
      const culm=K.texMat(bambooTexture,{roughness:.82,relief:.23,emissive:0x463827,emissiveIntensity:.13});
      const shade=K.vcol({roughness:.82,emissive:0x463827,emissiveIntensity:.13});
      const bands=K.mat(0x8a6d56,{roughness:.79});
      const fence=(name,startX,startZ,yaw,spans)=>{
        const section=K.group(startX,0,startZ,yaw,boundary);section.name=name;
        const stakes=[],ties=[],supports=[],posts=[];
        for(const [from,to] of spans){
          const length=to-from,middle=(from+to)*.5;
          for(let x=from;x<=to+.002;x+=.11){
            const height=.89+.055*Math.sin(x*8.8)+.024*Math.cos(x*13.2);
            stakes.push([x,height*.5,0,.18*Math.sin(x),[1,height,1],.012*Math.sin(x*2),.023*Math.cos(x*3)]);
          }
          for(let x=from;x<to;x+=1.79){
            posts.push([x,.477,.087,0,1]);
            for(const y of [.29,.68]){
              ties.push([x,y,.031,.03,[1.15,1,1]], [x+.012,y+.018,.031,-.03,1]);
            }
          }
          for(const y of [.289,.669]){
            supports.push([new T.BoxGeometry(length+.057,.046,.076).translate(middle,y,.079),0x75573e]);
            supports.push([kyotoRod([from,y+.031,.063],[to,y+.025,.066],.012,.012,6),0x9a7954]);
          }
        }
        plantBatches(stalk,culm,stakes,'Colmos abertos com nós',section,8.15);
        const knots=K.juntar([
          [new T.TorusGeometry(.073,.008,6,14).rotateX(Math.PI/2),0xc4a477],
          [kyotoRod([-.041,-.001,-.049],[.053,.025,-.039],.008,.007,6),0xa28360]
        ]);
        plantBatches(knots,shade,ties,'Amarras de fibra',section,9.6);
        K.inst(MIRA_BEVELED_PANEL(T,.086,.969,.087,.009),woodM,posts,{parent:section,cast:false}).name='Pontaletes chanfreados';
        K.merge(supports,shade,{parent:section,cast:false}).name='Travessas por trás dos colmos';
        for(const [from,to] of spans)for(const x of [from,to])
          K.cyl(.053,.058,.043,bands,x,.921,.083,{parent:section,cast:false},12);
      };
      fence('Cerca baixa da margem',0,11.35,0,[[-14.4,14.4]]);
      fence('Cerca lateral oeste',-14.65,0,-Math.PI/2,[[-9.8,6.9],[8.7,11.3]]);
      fence('Cerca lateral leste',14.65,0,-Math.PI/2,[[-9.8,6.9],[8.7,11.3]]);
    }
    // Hortênsias com pequenas flores de quatro sépalas.
    {
      const margin=K.group();margin.name='Hortênsias e folhagem da margem';
      const rng=K.rng(4301),blossomTones=[
        [0x6f88ca,0x98a9e4,0x5269aa,0x9fb7e0],[0x9478c2,0xb3a2d9,0x765d9f,0xb79fce],
        [0xc690b1,0xe3b5c9,0x9b658d,0xda9eae],[0x6e9ac4,0xafc8e0,0x5485b5,0x9ab5d4]
      ];
      const leaf=foldedLeaf([[0,-.89],[-.22,-.66],[-.34,-.58],[-.34,-.45],[-.57,-.28],[-.46,-.07],
        [-.56,.18],[-.36,.30],[-.35,.49],[-.17,.64],[0,1],[.16,.64],[.32,.49],[.34,.29],
        [.54,.18],[.49,-.035],[.57,-.23],[.33,-.42],[.28,-.59],[.17,-.64]],.16);
      const rosette=[];
      for(let i=0;i<9;i++){
        const a=i*2.39996,x=.13*Math.cos(a),z=.13*Math.sin(a);
        const shape=leaf.clone().scale(.113,.139,.10).rotateX((i%3)*.25-1.01).rotateZ(.28).rotateY(a);
        shape.translate(x,.066+i*.007,z);
        rosette.push([shape,[0x34513c,0x496a45,0x577548][i%3]]);
        rosette.push([kyotoRod([0,-.08,0],[x,.076+i*.007,z],.0065,.0033,5),0x688154]);
      }
      const leaves=K.juntar(rosette);
      const blossom=foldedLeaf([[0,-.02],[-.32,.14],[-.53,.45],[-.40,.75],[-.20,.93],
        [.03,1],[.34,.78],[.55,.57],[.42,.27]],.10);
      const makeBunch=(i)=>{
        const pieces=[],colors=blossomTones[i],core=0xd5c69b;
        for(let j=0;j<25;j++){
          const a=j*2.39996,b=.21+.92*j/24;
          const xyz=[.174*Math.cos(a)*Math.sin(b),.123*Math.cos(b),.174*Math.sin(a)*Math.sin(b)];
          const size=.035+rng()*.012;
          for(let k=0;k<4;k++){
            const petal=blossom.clone().scale(size,size,size).rotateZ(k*Math.PI/2+a)
              .rotateX(-.84+.34*Math.sin(a)).rotateY(a);
            petal.translate(...xyz);pieces.push([petal,colors[(j+k)%4]]);
          }
          pieces.push([new T.SphereGeometry(.0105,6,4).translate(xyz[0],xyz[1]+.005,xyz[2]),core]);
        }
        for(let k=0;k<5;k++){
          const a=k*1.254,x=.139*Math.cos(a),z=.139*Math.sin(a);
          pieces.push([kyotoRod([0,-.24,0],[x,.054,z],.006,.0033,5),0x53724c]);
        }
        return K.juntar(pieces);
      };
      const bushes=[];
      blossomTones.forEach((_,ci)=>{
        const list=[];
        for(let k=0;k<26;k++){
          const x=-14+R()*28;
          if(Math.abs(x)<1.8||Math.abs(x-6.5)<.8||Math.abs(x+4.2)<.7||Math.abs(x-4.2)<.7||Math.abs(x+10)<.8)continue;
          if(k%4!==ci)continue;
          const z=10.85+R()*.25,turn=R()*6,s=.9+R()*.4;
          list.push([x,.272+.032*Math.sin(x*3),z,turn,s]);
          bushes.push([x,.151,z,turn,s]);
        }
        plantBatches(makeBunch(ci),leafSurface,list,'Cachos floridos de hortênsia '+(ci+1),margin,8.5);
      });
      plantBatches(leaves,leafSurface,bushes,'Folhas e pecíolos sob os cachos',margin,8.5);
      const ground=[];
      for(let i=0;i<60;i++)ground.push([-14+R()*28,.118,10.8+R()*.35,R()*6,.8+R()*.5]);
      plantBatches(leaves,leafSurface,ground,'Sessenta touceiras da margem',margin,8.5);
      K.col(-14.5,10.75,14.5,11.2);
    }
    [[-12.2, 9.4], [-8.0, 9.4], [-6.4, 9.4], [-2.4, 9.4], [3.2, 9.3], [8.8, 9.4], [10.6, 9.4], [12.6, 9.4]].forEach(([x, z]) => K.slot(x, z, x + (R() - 0.5), 7.8, 'view'));
    // cordões de lanternas ao longo do riacho
    pole(-14.0, 6.4, 2.9); pole(7.2, 6.2, 2.9); pole(14.0, 6.3, 2.9); pole(14.0, -4.4, 2.9); pole(7.2, -4.6, 2.9);
    string([-14.0, 2.8, 6.4], [-7.2, 2.8, 6.1], 10, 0.35, 'rw');
    string([4.05, 2.9, 6.4], [7.2, 2.8, 6.2], 5, 0.2, 'r'); string([7.2, 2.8, 6.2], [14.0, 2.8, 6.3], 10, 0.35, 'wr');
    string([4.05, 2.9, -3.45], [7.2, 2.8, -4.6], 5, 0.2, 'r'); string([7.2, 2.8, -4.6], [14.0, 2.8, -4.4], 10, 0.35, 'rw');
    string([7.2, 2.8, 6.2], [7.2, 2.8, -4.6], 14, 0.45, 'wr'); string([14.0, 2.8, 6.3], [14.0, 2.8, -4.4], 14, 0.45, 'rw');
    // Expositores votivos sobre o terraço.
    for(const side of [-1,1]){
      const rack=K.group(side*6.65,TY,-9.80);
      rack.name=side<0?'Expositor votivo oeste':'Expositor votivo leste';
      const timbers=[],list=[];
      for(const x of [-2.15,0,2.15]){
        timbers.push([MIRA_BEVELED_PANEL(T,.142,3.24,.145,.020).translate(x,1.64,-.060),0x59392a]);
        timbers.push([MIRA_BEVELED_PANEL(T,.203,.080,.198,.019).translate(x,3.29,-.060),0x6b4931]);
        timbers.push([MIRA_BEVELED_PANEL(T,.254,.125,.252,.018).translate(x,.066,-.060),0x78746b]);
      }
      for(let row=0;row<3;row++){
        const y=1.90+row*.60,anchor=y+.284;
        timbers.push([MIRA_BEVELED_PANEL(T,4.59,.089,.128,.017).translate(0,anchor,-.034),0x53362a]);
        timbers.push([new T.BoxGeometry(4.53,.039,.086).translate(0,y-.253,-.054),0x6b4630]);
        for(let k=0;k<12;k++){
          const x=side*(-2.15+(k+.5)*4.30/12);
          list.push({x,y,z:.022,yaw:Math.PI*.5,anchor:anchor-.012,tone:(k+(row>0?1:0))%4?'w':'r'});
        }
      }
      K.merge(timbers,tileTrim,{parent:rack,cast:false}).name='Estrutura de madeira do expositor';
      lanternBatches(list,rack,'votiva');
      K.col(side*6.65-2.25,-10,side*6.65+2.25,-9.5,1);
      K.pool(side*6.6,-9,2.6,0xffd0a0,.25,TY+.02);
    }
    // ------------------------------------------------------------ balcão de amuletos e quadro de ema
    const omamori=(()=>{
      const x=-6.5,z=-9.0,g=K.group(x,TY,z);
      g.name='Balcão juyosho de amuletos';
      const plasterFace=K.mat(0xc9baa1,{roughness:.84});
      const timber=K.mat(0x6d4a33,{roughness:.74});
      const panel=(w,h,d,mat,x,y,z,r=.018)=>K.add(MIRA_BEVELED_PANEL(T,w,h,d,r),mat,x,y,z,{parent:g,cast:false});
      panel(2.19,.73,.65,timber,0,.382,0);
      panel(2.31,.085,.846,woodL,0,.807,0);
      panel(2.18,.09,.69,woodD,0,.098,0);
      for(const s of [-1,1])for(const d of [-1,1]){
        panel(.112,2.13,.105,woodD,s*1.08,1.068,d*.367);
        panel(.134,.105,.137,timber,s*1.08,2.01,d*.367);
      }
      panel(2.29,.146,.111,woodM,0,2.08,.395);
      panel(2.29,.114,.104,woodM,0,2.085,-.376);
      for(const x of [-.680,0,.68]){
        panel(.58,.48,.046,plasterFace,x,.42,.329);
        panel(.566,.045,.061,woodM,x,.184,.357);
        panel(.566,.045,.061,woodM,x,.648,.357);
      }
      roof(2.6,1.6,.4,0,2.05,0,{parent:g,t:.06,up:.08});
      const tissue=K.canvasTex(128,128,(ctx,w,h)=>{
        const rng=K.rng(757);
        ctx.fillStyle='#ddd8cf';ctx.fillRect(0,0,w,h);
        for(let i=0;i<360;i++){
          const x=rng()*w,y=rng()*h;
          ctx.fillStyle=i%3?'rgba(251,245,230,.30)':'rgba(80,64,57,.22)';
          ctx.fillRect(x,y,1+rng()*6,1+rng()*2);
        }
        for(let i=0;i<w;i+=5){ctx.fillStyle='rgba(125,104,89,.20)';ctx.fillRect(i,0,1,h);}
      });
      const knots=K.mat(0xd7ad61,{roughness:.84,metalness:.19});
      const hues=[0xad372f,0x305782,0xa47945,0xb97686,0x356857,0x6b5376,0xc7bca4];
      const fabrics=hues.map(color=>K.texMat(tissue,{color,relief:.24,roughness:.78}));
      const brocadeBody=[[-.39,-.50],[.39,-.50],[.47,-.41],[.47,.275],[.30,.431],
        [.159,.50],[-.159,.50],[-.30,.431],[-.47,.275],[-.47,-.41]];
      const amulet=(x,y,z,scale,mat,parent,big=false)=>{
        const p=K.group(x,y,z,0,parent);p.scale.setScalar(scale);
        const main=K.add(carvedProfile(brocadeBody,.162,.036),mat,0,0,0,{parent:p,cast:false});
        const seams=[];
        for(const side of [-1,1]){
          const path=brocadeBody.map(([x,y])=>[x*.873,y*.904,side*.119]);
          path.push(path[0]);
          seams.push([kyotoTube(path,big?.009:.017,big?32:17,5),0xd9ae62]);
        }
        K.merge(seams,tileTrim,{parent:p,cast:false});
        K.torus(.132,.028,knots,0,.504,0,{parent:p,cast:false},5,16);
        K.add(kyotoTube([[-.083,.492,.113],[.067,.417,.111],[.089,.487,.111],
          [-.018,.535,.113],[-.066,.437,.111],[.079,.347,.111]],.021,15),
          knots,0,0,0,{parent:p,cast:false});
        return {p,main};
      };
      const items=K.group(0,0,0,0,g);
      items.name='Três fileiras de amuletos bordados';
      for(let j=0;j<3;j++){
        const y=.882+j*.049,z=.208-j*.155;
        panel(2.128,.035,.156,timber,0,y-.015,z);
        panel(2.128,.031,.041,woodL,0,y+.019,z+.072);
        for(let i=0;i<12;i++){
          const {p}=amulet((i-5.5)*.171,y+.051,z,.127,fabrics[(i+j*5)%7],items);
          p.name='Omamori de tecido '+(j*12+i+1);
          p.rotation.x=-.92;
          p.rotation.z=(i%5-2)*.045;
        }
      }
      const sign=K.texMat(kanjiTex('御守',{w:64,h:128,bg:'#e7dcca',color:'#952f29',border:'#795833'}),{roughness:.87});
      panel(.465,.725,.041,timber,.727,1.45,.415);
      K.add(new T.PlaneGeometry(.403,.660),sign,.727,1.45,.439,{parent:g,cast:false});
      const hanger=K.group(-.5,2.05,.464,0,g);
      hanger.name='Pivô da missão do omamori';
      const bm=fabrics[0], changed=K.texMat(tissue,{
        color:0xe1ab55,relief:.24,roughness:.71,emissive:0xf09c3b,emissiveIntensity:.43
      });
      const {p:piece,main:body}=amulet(0,-.255,0,.397,bm,hanger,true);
      piece.name='Amuleto pendurado da missão';
      body.name='Tecido do amuleto de missão';
      for(const side of [-1,1]){
        const text=K.texMat(kanjiTex('守',{w:64,h:128,bg:'#91352b',color:'#edc885'}),{roughness:.88});
        K.add(new T.PlaneGeometry(.38,.49),text,0,-.018,side*.123,
          {parent:piece,cast:false,ry:side<0?Math.PI:0});
      }
      const tether=kyotoTube([[0,0,0],[.015,-.018,.002],[.012,-.047,0],[0,-.062,0]],.009,10);
      K.add(tether,knots,0,0,0,{parent:hanger,cast:false}).name='Laço preso na viga';
      const halo=K.halo(0,-.257,.105,.47,0xffb757,0,hanger);
      halo.name='Brilho do amuleto';
      K.col(x-1.2,z-.45,x+1.2,z+.5,1);
      K.slot(x-.8,z+1.1,x-.8,z,'bar',1);
      K.slot(x+.9,z+1.1,x+.9,z,'bar',1);
      return {hanger,piece,body,bm,changed,halo};
    })();
    let amuletVersion=0;
    K.tell('omamori',live=>{
      const version=++amuletVersion;
      omamori.body.material=omamori.changed;
      omamori.halo.material.color.set(0xffac4e).multiplyScalar(.67);
      const spin=e=>{
        if(version!==amuletVersion)return;
        const scale=1+.20*Math.sin(Math.PI*e);
        omamori.hanger.rotation.y=e*Math.PI*4;
        omamori.piece.scale.setScalar(.397*scale);
        omamori.piece.position.y=-.062-.193*scale;
      };
      if(live)K.anim(1.2,spin);
      else spin(1);
    },()=>{
      amuletVersion++;
      omamori.hanger.rotation.y=0;
      omamori.piece.scale.setScalar(.397);
      omamori.piece.position.y=-.255;
      omamori.body.material=omamori.bm;
      omamori.halo.material.color.set(0);
    });
    {
      const x=6.5,z=-9.0,rack=K.group(x,TY,z);
      rack.name='Quadro de plaquinhas ema';
      for(const side of [-1,1]){
        K.add(MIRA_BEVELED_PANEL(T,.139,1.88,.128,.019),woodD,side*1.0,.944,0,{parent:rack,cast:false});
        K.add(MIRA_BEVELED_PANEL(T,.24,.093,.265,.025),granite,side*1.0,.054,0,{parent:rack,cast:false});
      }
      roof(2.4,.9,.3,0,1.85,0,{parent:rack,t:.05,up:.05});
      const shape=new T.Shape([[-.059,-.045],[.059,-.045],[.059,.025],[0,.065],[-.059,.025]]
        .map(p=>new T.Vector2(...p)));
      const hole=new T.Path();hole.absarc(0,.038,.007,0,Math.PI*2,true);shape.holes.push(hole);
      const face=new T.ExtrudeGeometry(shape,{depth:.014,bevelEnabled:false,curveSegments:8}).translate(0,0,-.007);
      const pos=face.attributes.position, uv=face.attributes.uv;
      for(let i=0;i<uv.count;i++)uv.setXY(i,(pos.getX(i)+.06)/.12,(pos.getY(i)+.045)/.11);
      const grain=['#d7b27f','#c9a774','#e3c38f','#ccae84'].map((tone,j)=>K.texMat(K.canvasTex(96,96,(ctx,w,h)=>{
        const rng=K.rng(951+j);
        ctx.fillStyle=tone;ctx.fillRect(0,0,w,h);
        for(let i=0;i<70;i++){
          const x=rng()*w,y=rng()*h;
          ctx.fillStyle='rgba(111,71,49,.19)';ctx.fillRect(x,y,6+rng()*51,1);
        }
        ctx.strokeStyle='#6c4433';ctx.lineWidth=3;
        const lines=[[.25,.77,.68,.77],[.23,.63,.55,.62],[.32,.55,.76,.55],[.24,.44,.66,.44]];
        for(let i=0;i<lines.length-(j%2);i++){
          const [x,y,a,b]=lines[i];
          ctx.beginPath();ctx.moveTo(x*w,y*h);ctx.quadraticCurveTo(.44*w,(y-.02)*h,a*w,b*h);ctx.stroke();
        }
        ctx.fillStyle='#a0473a';ctx.fillRect(.63*w,.36*h,.13*w,.14*h);
      }),{relief:.22,roughness:.85}));
      const ties=[];
      for(let row=0;row<4;row++){
        const y=.85+row*.24;
        K.add(MIRA_BEVELED_PANEL(T,2.06,.067,.072,.013),woodM,0,y+.119,-.005,{parent:rack,cast:false});
        for(let k=0;k<14;k++){
          const xx=-.9+k*.135+R()*.02;
          const ry=(R()-.5)*.3,rz=(R()-.5)*.3;
          const p=K.group(xx,y,.090+(k%2)*.022,ry,rack);
          p.name='Placa ema '+(row*14+k+1);
          p.rotation.z=rz;
          K.add(face,grain[(k+row)%4],0,0,0,{parent:p,cast:false});
          p.updateMatrix();
          const holeFront=new T.Vector3(-.002,.038,.009).applyMatrix4(p.matrix).toArray();
          const holeBack=new T.Vector3(.002,.038,-.009).applyMatrix4(p.matrix).toArray();
          const loop=[holeFront,[xx-.011,y+.104,.061],[xx-.009,y+.157,.031],
            [xx+.004,y+.157,-.047],[xx+.012,y+.101,.014],holeBack];
          ties.push([kyotoTube(loop,.0035,12,5),k%2?0xa25739:0xae8054]);
        }
      }
      K.merge(ties,K.vcol({roughness:.95}),{parent:rack,cast:false}).name='Cordões das 56 placas';
      K.col(x-1.1,z-.25,x+1.1,z+.25,1);
      K.slot(x-.5,z+.9,x-.5,z,'talk',1);
      K.slot(x+.5,z+.9,x+.5,z,'talk',1);
    }

    // ------------------------------------------------------------ duas fileiras de machiya nas laterais
    {
      const streets=K.group();streets.name='Dezoito machiya nas laterais';
      const forecourt=K.group(0,0,0,0,streets);forecourt.name='Oito lojas da primeira fileira';
      const background=K.group(0,0,0,0,streets);background.name='Dez casas da segunda fileira';
      const woodMat=K.vcol({roughness:.78,emissive:0x39251d,emissiveIntensity:.16});
      const shojiDim=K.mat(0x745a48,{roughness:.82,emissive:0x664a34,emissiveIntensity:.36});
      const shojiGold=K.mat(0xe6aa6d,{roughness:.69,emissive:0xffa951,emissiveIntensity:.95});
      const shojiPale=K.mat(0xf2c68d,{roughness:.72,emissive:0xffc781,emissiveIntensity:.78});
      const unlit=K.mat(0x353041,{roughness:.85,emissive:0x181d2e,emissiveIntensity:.42});
      const doorDark=K.mat(0x44312b,{roughness:.87}),sillMat=K.mat(0x655449,{roughness:.86});
      const kakishibu=K.mat(0x9c6850,{roughness:.78});
      const merchantLabels=['茶','酒','菓','宿'];
      const norenMats=['#30467c','#704258','#3d5d50','#433848'].map((bg,i)=>{
        const tex=K.canvasTex(256,192,(ctx,w,h)=>{
          const rng=K.rng(4528+i);
          ctx.fillStyle=bg;ctx.fillRect(0,0,w,h);
          for(let k=0;k<3100;k++){
            ctx.fillStyle=k%2?'rgba(237,214,179,.13)':'rgba(40,30,34,.18)';
            ctx.fillRect(rng()*w,rng()*h,.6+rng()*2,1+rng()*2);
          }
          ctx.strokeStyle='#bda88e';ctx.lineWidth=2;
          ctx.setLineDash([3,3]);ctx.strokeRect(7,9,w-14,h-20);
          ctx.setLineDash([]);
          const x=w*.5,y=h*.57;
          ctx.strokeStyle='#e4cfaa';ctx.lineWidth=5;
          ctx.beginPath();ctx.arc(x,y,34,0,Math.PI*2);ctx.stroke();
          ctx.fillStyle='#f2dbb4';ctx.textAlign='center';ctx.textBaseline='middle';ctx.font=`700 43px ${JP}`;
          ctx.fillText(merchantLabels[i],x,y);
        });
        return K.texMat(tex,{side:T.DoubleSide,roughness:.92,relief:.18,
          emissive:0x6c4e45,emissiveIntensity:.16});
      });
      const plasterTex=K.canvasTex(128,128,(ctx,w,h)=>{
        const rng=K.rng(4541);ctx.fillStyle='#b9a38b';ctx.fillRect(0,0,w,h);
        for(let i=0;i<1430;i++){
          const x=rng()*w,y=rng()*h,v=91+rng()*89;
          ctx.fillStyle=`rgba(${v},${v*.94},${v*.86},.31)`;
          ctx.fillRect(x,y,.5+rng()*2.2,.5+rng()*2.1);
        }
      },[2,2]);
      const plasterMats=[0x886f5d,0x9a7d61,0x856455,0xa08571].map(color=>K.texMat(plasterTex,{
        color,roughness:.91,relief:.29,emissive:0x362b2c,emissiveIntensity:.13
      }));
      const fabric=(width,height,side)=>{
        const geo=new T.PlaneGeometry(width,height,8,9);
        const p=geo.attributes.position,uv=geo.attributes.uv;
        for(let i=0;i<p.count;i++){
          const x=p.getX(i),u=x/width+.5,v=p.getY(i)/height+.5,free=1-v;
          p.setXYZ(i,x+.047*side*free*free,p.getY(i)+.041*free*Math.sin(u*Math.PI),free*(.039*Math.sin(u*10.9)+.026));
          uv.setX(i,side<0?.474*u:.526+.474*u);
        }
        geo.computeVertexNormals();return geo;
      };
      const clothPanels=[fabric(.555,.764,-1),fabric(.555,.764,1)];
      const piece=(parts,w,h,d,x,y,z,c)=>parts.push([new T.BoxGeometry(w,h,d).translate(x,y,z),c]);
      const panel=(parts,w,h,d,x,y,z,c,chamfer=.009)=>
        parts.push([MIRA_BEVELED_PANEL(T,w,h,d,chamfer).translate(x,y,z),c]);
      const latheBracket=(parts,x,y,z)=>{
        parts.push([carvedProfile([[-.153,0],[.205,0],[.205,.104],[.085,.090],[.018,.166],[-.153,.169]],.090,.008)
          .rotateY(Math.PI/2).translate(x,y,z),0x73513c]);
      };
      const clamps=(parts,w,y,z)=>{
        for(const x of [-w*.42,0,w*.42])latheBracket(parts,x,y,z);
      };
      const frameWindow=(parent,parts,x,y,z,w,h,fill,bars,tall=false)=>{
        const outer=K.group(x,y,z,0,parent);
        outer.name=tall?'Vão elevado de shōji':'Vão de kōshi iluminado';
        K.box(w,h,.036,fill,0,0,0,{parent:outer,cast:false});
        panel(parts,w+.13,.071,.102,x,y+h*.50+.025,z+.033,0x754f39);
        panel(parts,w+.16,.084,.127,x,y-h*.50-.022,z+.056,0x7e5942);
        for(const s of [-1,1])piece(parts,.061,h+.090,.070,x+s*(w*.50+.014),y,z+.031,0x675042);
        for(let i=0;i<bars;i++){
          const q=(i+1)/(bars+1);
          piece(parts,tall?.032:.043,h*.985,.066,x+w*(q-.5),y,z+.047,
            i%3?0x594135:0x6c4c3d);
        }
        piece(parts,w+.045,.039,.073,x,y+h*(tall?-.14:-.11),z+.051,0x5d4337);
        return outer;
      };
      const rearDetails=(w,h,d,parts)=>{
        for(const side of [-1,1]){
          const xx=side*(w*.5+.012);
          for(const z of [-d+.15,-d*.50,-.21]){
            piece(parts,.071,h*.985,.108,xx,h*.50,z,0x624536);
          }
          for(const y of [.213,h*.55,h-.106]){
            piece(parts,.085,.090,d+.099,xx,y,-d*.49,0x5b4137);
          }
          for(let i=0;i<18;i++){
            const z=-d+.24+(d-.42)*i/17;
            piece(parts,.046,.665,.061,xx+side*.044,.486,z,i%2?0x7a553f:0x6f513b);
          }
        }
        for(const x of [-w*.45,0,w*.45])
          piece(parts,.071,h,.083,x,h*.5,-d-.029,0x584235);
        for(const y of [.255,h*.52,h-.10])
          piece(parts,w+.059,.096,.083,0,y,-d-.027,0x634337);
      };
      const row=[[-10,-5.4],[-5.2,-1.0],[-.8,3.6],[3.8,8.4]];
      for(const [index,[z0,z1]] of row.entries())for(const side of [-1,1]){
        const k=index+(side>0?1:0),w=z1-z0,dep=6.04,zc=(z0+z1)/2,ry=-side*Math.PI*.5;
        const house=K.group(side*15,0,zc,ry,forecourt);
        house.name='Loja machiya '+(side<0?'oeste ':'leste ')+(index+1);
        const facade=K.group(0,0,0,0,house);facade.name='Fachada da loja e entrada';
        const body=K.group(0,0,0,0,house);body.name='Paredes e embasamento da loja';
        const wall=plasterMats[k%plasterMats.length],w0=w-.108;
        K.box(w0,2.50,dep,wall,0,1.25,-dep*.50,{parent:body,cast:false}).name='Argamassa terrosa';
        K.add(MIRA_BEVELED_PANEL(T,w+.014,.145,dep+.045,.014),stoneD,0,.068,-dep*.50,
          {parent:body,cast:false}).name='Embasamento de pedra';
        roof(w+.3,7.0,.95,0,2.45,-3,{parent:house,cast:false,up:.12,name:'Telhado kawara da loja'});
        const beam=[],frame=[];
        const winX=-side*w*.20,doorX=side*w*.25,fW=w*.46;
        for(const x of [-w0*.5,w0*.5,(winX+doorX)*.5])
          panel(beam,.110,2.452,.151,x,1.25,.056,0x6d4935);
        for(const y of [.201,1.722,2.423])
          panel(beam,w+.036,.106,.117,0,y,.082,0x6a4734);
        rearDetails(w0,2.50,dep,beam);
        K.merge(beam,woodMat,{parent:body,cast:false}).name='Trama de madeira das quatro paredes';
        frameWindow(facade,frame,winX,.965,.041,fW,1.212,shojiGold,Math.round(fW/.084));
        const transom=K.group(0,2.115,.026,facade.rotation.y,facade);
        transom.name='Mushiko-mado em relevo';
        K.add(MIRA_BEVELED_PANEL(T,w*.811,.512,.081,.013),plaster,0,0,0,{parent:transom,cast:false});
        const slits=[],glass=[];
        for(let i=0;i<10;i++){
          const xx=w*.713*(i/9-.5);
          slits.push([MIRA_BEVELED_PANEL(T,.109,.324,.029,.007).translate(xx,.0,.047),0x50403c]);
          glass.push([new T.BoxGeometry(.047,.238,.016).translate(xx,0,.065),0xe9a962]);
        }
        K.merge(slits,woodMat,{parent:transom,cast:false});
        K.merge(glass,K.vcol({roughness:.72,emissive:0xdc8b54,emissiveIntensity:.70}),{parent:transom,cast:false});
        const entrance=K.group(doorX,.0,.105,0,facade);entrance.name='Porta, soleira e noren de duas folhas';
        K.box(1.14,1.561,.090,doorDark,0,.899,0,{parent:entrance,cast:false});
        K.box(1.026,.738,.057,shojiDim,0,.994,.053,{parent:entrance,cast:false});
        const doorFrame=[];
        for(const s of [-1,1]){
          panel(doorFrame,.092,1.696,.079,s*.562,.882,.070,0x7d5840);
          for(const a of [.133,.263,.396])
            piece(doorFrame,.023,1.26,.042,s*a,.83,.091,0x674936);
          K.sphere(.012,K.brass,s*.058,.928,.134,{parent:entrance,cast:false,s:[.80,1,.55]},8,6);
        }
        panel(doorFrame,1.198,.095,.132,0,1.709,.084,0x76513a);
        piece(doorFrame,1.077,.049,.067,0,.648,.090,0x6b4a37);
        K.merge(doorFrame,woodMat,{parent:entrance,cast:false});
        K.add(MIRA_BEVELED_PANEL(T,1.249,.077,.268,.011),sillMat,0,.043,.119,{parent:entrance,cast:false});
        K.add(kyotoRod([-.615,1.712,.200],[.615,1.712,.200],.015,.015,7),woodD,0,0,0,{parent:entrance,cast:false});
        for(let i=0;i<2;i++)
          K.add(clothPanels[i],norenMats[k%4],(i-.5)*.573,1.315,.211,{parent:entrance,cast:false}).name='Folha de tecido '+(i+1);
        clamps(frame,w,1.81,.244);
        K.merge(frame,woodMat,{parent:facade,cast:false}).name='Treliça e vergas da fachada';
        K.add(MIRA_BEVELED_PANEL(T,w+.095,.071,.442,.023),kakishibu,0,1.871,.235,
          {parent:facade,cast:false,rx:.15}).name='Pequeno beiral da loja';
        const guard=K.group(winX,0,.10,0,house);guard.name='Inuyarai curvo de bambu';
        const ribs=[];
        for(let i=0;i<17;i++){
          const xx=fW*(i/16-.5);
          ribs.push([kyotoTube([[xx,.054,.405],[xx,.321,.293],[xx,.562,.123],[xx,.659,.043]],.018,7,5),
            i%3?0xaf976c:0xc2a879]);
        }
        for(const [y,z] of [[.137,.362],[.518,.149]])
          ribs.push([kyotoRod([-fW*.52,y,z],[fW*.52,y,z],.023,.022,7),0x806247]);
        for(const x of [-fW*.51,fW*.51])
          ribs.push([kyotoRod([x,.061,.410],[x,.570,.133],.025,.024,7),0x826447]);
        K.merge(ribs,woodMat,{parent:guard,cast:false});
        const lampX=doorX-side*.75;
        K.add(MIRA_BEVELED_PANEL(T,.071,.052,.397,.009),woodD,lampX,2.241,.185,{parent:house,cast:false});
        singleLantern(lampX,1.950,.310,k%2?'r':'w',house,2.24);
        K.pool(side*14.40,zc,1.5,0xffb060,.2);
      }
      for(const side of [-1,1])for(let k=0;k<5;k++){
        const z=-12+k*5.2,h=5+R()*2,w=4.80,depth=7.0;
        const house=K.group(side*28,0,z,-side*Math.PI*.5,background);
        house.name='Machiya do fundo '+(side<0?'oeste ':'leste ')+(k+1);
        const facade=K.group(0,0,depth*.50,0,house);facade.name='Fachada de três andares';
        K.box(w,h,depth,plasterMats[(k+(side>0?1:0))%4],0,h*.50,0,{parent:house,cast:false}).name='Casco de argamassa';
        K.add(MIRA_BEVELED_PANEL(T,w+.081,.224,depth+.096,.022),stoneD,0,.112,0,
          {parent:house,cast:false}).name='Rodapé de pedra do casarão';
        const beam=[];
        const joist=h/3;
        for(const xx of [-2.32,-1.149,0,1.149,2.32]){
          piece(beam,.119,h,.136,xx,h*.50,.030,0x584136);
        }
        for(let i=0;i<=3;i++)
          panel(beam,w+.082,.143,.179,0,Math.max(.269,i*joist-.046),.089,0x644b3d,.015);
        for(let i=0;i<4;i++)for(let j=0;j<3;j++){
          const lit=R()<.35,fill=lit?(R()<.3?shojiPale:shojiGold):unlit;
          const x=(i-1.5)*1.145,y=joist*(j+.565),windowH=Math.min(1.18,joist*.61);
          frameWindow(facade,beam,x,y,.061,.875,windowH,fill,4+(k%2),true);
        }
        for(const side of [-1,1]){
          piece(beam,.076,h*.94,.098,side*2.225,h*.5,.209,0x674e3c);
          piece(beam,.064,.064,depth,side*(w*.50+.036),joist*1.87,-depth*.50,0x4e3c35);
          for(const z of [-.18,-depth*.42,-depth+.27])
            piece(beam,.085,h,.099,side*(w*.50+.028),h*.50,z,0x5a4235);
        }
        for(const x of [-1.57,0,1.57]){
          piece(beam,.10,h,.132,x,h*.50,-depth-.030,0x514036);
        }
        for(const y of [.291,joist*1.18,joist*2.39,h-.072])
          piece(beam,w+.060,.097,.135,0,y,-depth-.031,0x604638);
        for(const y of [joist-.157,joist*2-.162]){
          panel(beam,w+.208,.070,.390,0,y,.204,0x5c4540,.017);
          clamps(beam,w,y-.118,.181);
        }
        K.merge(beam,woodMat,{parent:facade,cast:false}).name='Madeiramento e molduras dos três andares';
        roof(5.2,8,1.3,0,h-.10,0,{parent:house,cast:false,name:'Telhado kawara do casarão'});
      }
    }
    // Bambuzal alto atrás das casas laterais.
    {
      const grove=K.group();grove.name='Bambuzal alto de Kyoto';
      const stalk=[],top=[],lower=[],rng=K.rng(4340);
      const body=[[0,-5],[.07,-5],[.074,-4.97]];
      for(let i=0;i<9;i++){
        const y=-4.40+i*1.075,r=.071-i*.003;
        body.push([r,y-.045],[r*1.10,y],[r*.98,y+.045]);
      }
      body.push([.043,4.981],[.041,5],[.032,5],[.030,4.96],[0,4.954]);
      const stems=new T.LatheGeometry(body.map(p=>new T.Vector2(...p)),6);
      const vertex=stems.attributes.position,colors=new Float32Array(vertex.count*3);
      const moss=new T.Color(0x677b49),nodes=new T.Color(0x978c54),color=new T.Color();
      for(let i=0;i<vertex.count;i++){
        const y=vertex.getY(i),level=(y+4.40)/1.075,gap=Math.abs(level-Math.round(level))*1.075;
        color.copy(moss).lerp(nodes,1-T.MathUtils.smoothstep(gap,.021,.052));
        colors.set(color.toArray(),i*3);
      }
      stems.setAttribute('color',new T.BufferAttribute(colors,3));
      for(let i=0;i<160;i++){
        const s=R()<.5?-1:1;
        stalk.push([s*(23+R()*3),4,-16+R()*10,0,[1,.8+R()*.5,1],(R()-.5)*.1,(R()-.5)*.1]);
      }
      const vec=new T.Vector3(),turn=new T.Euler();
      for(let i=0;i<stalk.length;i++){
        const [x,y,z,,,rx,rz]=stalk[i],height=stalk[i][4][1],v=R(),angle=R()*6;
        turn.set(rx,0,rz);
        vec.set(0,Math.min(4.69,3.81+v*.86)*height,0).applyEuler(turn);
        top.push([x+vec.x,y+vec.y,z+vec.z,angle,[1+.12*v,1,1+.17*v]]);
        if(i%2===0){
          vec.set(0,Math.min(3.09,2.08+v*.87)*height,0).applyEuler(turn);
          lower.push([x+vec.x,y+vec.y,z+vec.z,angle+1.92,.82+v*.28]);
        }
      }
      const branches=[];
      for(let i=0;i<4;i++){
        const a=i*2.40,r=.48+rng()*.20,x=r*Math.cos(a),z=r*Math.sin(a),y=.09+(i%2)*.13;
        branches.push([kyotoRod([0,-.053,0],[x,y,z],.013,.006,6),0x678355]);
        for(let j=0;j<7;j++){
          const u=.19+.11*j,phi=a+.62*(j%2?-1:1),size=.108+rng()*.071;
          const blade=slenderLeaf.clone().scale(size*.61,size*1.7,size).rotateX(-1.20-.38*rng()).rotateY(phi);
          blade.translate(x*u,y*u+.026,z*u);
          branches.push([blade,[0x2c4b3d,0x496d50,0x648356][(i+j)%3]]);
        }
      }
      const spray=K.juntar(branches);
      plantBatches(stems,barkSurface,stalk,'160 colmos com nós',grove,17);
      plantBatches(spray,leafSurface,top,'Folhas das pontas do bambuzal',grove,17);
      plantBatches(spray,leafSurface,lower,'Ramos intermediários do bambuzal',grove,17);
    }

    // ------------------------------------------------------------ rio Kamo e terraços kawadoko
    const kamo=K.group();kamo.name='Rio Kamo e suas margens';
    const shore=K.group(0,0,0,0,kamo);shore.name='Margens e muros de pedra do Kamo';
    const bankEarth=K.texMat(sediment,{color:0x8e7867,roughness:.93,relief:.25});
    const pathGeo=new T.PlaneGeometry(140,3).rotateX(-Math.PI/2);
    const pathUv=pathGeo.attributes.uv;
    for(let i=0;i<pathUv.count;i++)pathUv.setXY(i,pathUv.getX(i)*2.5,pathUv.getY(i)*2);
    K.add(pathGeo,bankEarth,0,-.002,12.9,{parent:shore,cast:false}).name='Caminho de cascalho na margem próxima';
    const farShore=K.group(0,0,0,0,shore);farShore.name='Terreno da margem oposta';
    const riverBank=K.texMat(sediment,{color:0x5c544b,roughness:.98,relief:.20,emissive:0x322b28,emissiveIntensity:.18});
    for(let i=0;i<8;i++){
      const x=-105+i*30,patch=new T.PlaneGeometry(30,30,12,14).rotateX(-Math.PI*.5);
      const p=patch.attributes.position,uv=patch.attributes.uv;
      for(let j=0;j<p.count;j++){
        const xx=x+p.getX(j),z=69.5+p.getZ(j);
        const falloff=T.MathUtils.smoothstep(z,67.5,84.5);
        const y=falloff*(.59+.35*Math.sin(xx*.17+z*.45)+.24*Math.cos(xx*.27-z*.39));
        p.setY(j,y);
        uv.setXY(j,xx*.126,z*.188);
      }
      patch.computeVertexNormals();
      K.add(patch,riverBank,x,0,69.5,{parent:farShore,cast:false}).name='Faixa de terreno '+(i+1);
    }
    const wallOpening=[-10.17,-1.83];
    for(const [z,side] of [[14.5,1],[54.51,-1]]){
      const face=K.group(0,0,z,0,shore);face.name=side>0?'Muro próximo em pedra seca':'Muro oposto em pedra seca';
      const intervals=side>0?[[-70,70]]:[[-70,wallOpening[0]],[wallOpening[1],70]];
      for(const [a,b] of intervals){
        K.add(MIRA_BEVELED_PANEL(T,b-a,.97,.38,.023),stoneD,(a+b)*.5,-.46,0,{parent:face,cast:false});
        K.add(MIRA_BEVELED_PANEL(T,b-a,.098,.48,.018),granite,(a+b)*.5,.031,0,{parent:face,cast:false});
      }
      const courses=[[],[],[]],top=[],bedRocks=[];
      const rng=K.rng(side>0?1421:1422);
      for(let row=0;row<3;row++){
        for(let i=0;i<66;i++){
          const x=(i-32.5)*1.16+(row%2)*.55,y=-.798+row*.251+(rng()-.5)*.046;
          if(side<0&&x+.68>wallOpening[0]&&x-.68<wallOpening[1])continue;
          courses[(i+row)%3].push([x,y,side*(.16+rng()*.025),(rng()-.5)*.102,
            [.88+rng()*.15,.79+rng()*.24,.88+rng()*.16]]);
          if(row===2)top.push([x+.05,.063,0,(rng()-.5)*.026,[.94+rng()*.085,1,.9+rng()*.24]]);
        }
      }
      for(let i=0;i<100;i++){
        const x=-40+rng()*80,z=side*(.25+rng()*.32);
        if(side<0&&x+.47>wallOpening[0]&&x-.47<wallOpening[1])continue;
        bedRocks.push([x,-.896,z,rng()*6,[.34+rng()*.36,.24+rng()*.18,.24+rng()*.21]]);
      }
      const tones=[0x726962,0x716f6c,0x85776a].map(color=>K.mat(color,{roughness:.87}));
      const masonry=MIRA_BEVELED_PANEL(T,1.15,.247,.213,.036);
      tones.forEach((m,i)=>K.inst(masonry,m,courses[i],{parent:face,cast:false}).name='Fiada de pedra '+(i+1));
      K.inst(MIRA_BEVELED_PANEL(T,1.144,.080,.545,.021),stoneG,top,{parent:face,cast:false}).name='Capeamento do muro';
      K.inst(riverStone(1,80),wetStone,bedRocks,{parent:face,cast:false}).name='Pedras na linha d’água';
    }
    const riverTex=currentTexture([14,8],900,true),riverNormal=currentRelief([22,13],true);
    const riverWater=K.add(currentSurface(240,40,.018),new T.MeshStandardMaterial({
      color:0x456b88,map:riverTex,normalMap:riverNormal,normalScale:new T.Vector2(.52,.52),
      roughness:.30,metalness:.16,envMapIntensity:.78,emissive:0x193d54,emissiveIntensity:.55
    }),0,-1,34.5,{parent:kamo,cast:false});
    riverWater.name='Superfície ondulada do Kamo';riverWater.raycast=()=>{};
    const mainReflections=[],mainTints=[];
    for(let i=0;i<22;i++){
      const x=-30+i*2.8+R()*2,z=18+R()*24,r=.6+R()*1.2;
      mainReflections.push([x,-.974,z,Math.sin(i*2.93)*.20,[r*1.12,1,r*2.93]]);
      mainTints.push(i%4?0xcea56d:0xc26852);
    }
    const midriver=reflections('Reflexos dispersos no Kamo',kamo,mainReflections,mainTints,.27);
    const houses=K.group(0,0,0,0,kamo);houses.name='Quatorze casas e terraços kawadoko';
    const wallMats=[0x9e8565,0xaf9676,0x9b7862].map(color=>K.mat(color,{roughness:.88}));
    const warm=K.mat(0xffbf78,{roughness:.73,emissive:0xffb060,emissiveIntensity:1.02});
    const pale=K.mat(0xffddb0,{roughness:.70,emissive:0xffcd8a,emissiveIntensity:.71});
    const unlit=K.mat(0x393246,{roughness:.64,emissive:0x243044,emissiveIntensity:.20});
    const timber=K.mat(0x594036,{roughness:.77}),orange=K.mat(0xb14937,{roughness:.78});
    const lightPaper=K.mat(0xf4be86,{roughness:.82,emissive:0xff9250,emissiveIntensity:.91});
    const railWood=K.mat(0x78624d,{roughness:.71}),deckDark=K.mat(0x524134,{roughness:.75});
    const lightsGeo=new T.LatheGeometry([[0,-.18],[.077,-.18],[.126,-.149],[.143,-.092],
      [.146,.086],[.128,.147],[.072,.175],[0,.175]].map(p=>new T.Vector2(...p)),13);
    const columns=[],columnsTints=[];
    for(let i=0;i<14;i++){
      const x=-50+i*7.4,h=3+R()*3,z=60+R()*4;
      const home=K.group(x,0,z,0,houses);home.name='Machiya do Kamo '+(i+1);
      const facade=K.group(0,0,-3,0,home);facade.name='Fachada com shōji e ripas';
      const frame=[];
      const bar=(w,h,d,x,y,z,c)=>frame.push([new T.BoxGeometry(w,h,d).translate(x,y,z),c]);
      K.add(MIRA_BEVELED_PANEL(T,6.60,h,6.0,.034),wallMats[i%wallMats.length],
        0,h*.5,0,{parent:home,cast:false});
      for(const side of [-1,1]){
        for(const xx of [-3.23,-1.65,0,1.65,3.23])
          bar(.16,h,.14,xx,h*.5,side*3.028,0x574036);
        for(const yy of [.28,h*.50,h-.073])
          bar(6.65,.128,.151,0,yy,side*3.01,0x4c3c35);
        for(const xx of [-3.323,3.323]){
          bar(.144,.125,6.0,xx,h*.49,0,0x634739);
          bar(.135,h,.144,xx,h*.5,side*1.42,0x593e32);
        }
      }
      for(let col=0;col<4;col++)for(let level=0;level<2;level++){
        const lit=R()<.5,mat=lit?(R()<.3?pale:warm):unlit;
        const xx=(col-1.5)*1.63,yy=h*(level*.5+.291),ww=1.21,hh=Math.min(.98,h*.245);
        for(const side of [-1,1]){
          const zw=side*3.086,zl=side*3.117;
          K.box(ww,hh,.059,side<0?mat:unlit,xx,yy,zw,{parent:home,cast:false});
          for(const dx of [-.601,-.403,-.202,0,.202,.403,.601])
            bar(.033,hh+.068,.057,xx+dx,yy,zl,0x523a33);
          for(const dy of [-.52,0,.52])bar(ww+.064,.057,.061,xx,yy+dy*hh,zl,0x50392f);
          bar(ww+.14,.085,.189,xx,yy-hh*.60,zw,0x66483b);
        }
      }
      // Vãos da entrada à frente do coroamento do aterro.
      K.box(1.43,1.42,.093,timber,0,.708,.053,{parent:facade,cast:false});
      K.box(1.28,.196,.109,i%3===0?orange:deckDark,0,1.435,-.027,{parent:facade,cast:false});
      for(const side of [-1,1]){
        K.box(.552,1.18,.046,unlit,side*.334,.704,-.021,{parent:facade,cast:false});
        for(const dx of [-.20,0,.20])
          bar(.036,1.15,.054,side*.334+dx,.704,-3.047,0x51392e);
      }
      K.merge(frame,tileTrim,{parent:home,cast:false});
      roof(6.90,6.83,.87+(.10*(i%3)),0,h,0,{parent:home,cast:false,name:'Cobertura kawara da machiya '+(i+1)});
      roof(6.82,1.44,.31,0,.53*h,-3.26,{parent:home,cast:false,name:'Beiral inferior da machiya '+(i+1)});

      const terrace=K.group(x,.90,55.6,0,houses);terrace.name='Terraço kawadoko '+(i+1);
      const atPagoda=i===6;
      const back=z-55.6-2.955,front=atPagoda?.86:-1.49,boards=[],rails=[];
      const boardCount=atPagoda?7:24;
      const beam=(a,b,r,c,sides=7)=>rails.push([kyotoRod(a,b,r,r,sides),c]);
      for(let j=0;j<boardCount;j++){
        const dz=(back-front)/boardCount,cz=front+(j+.5)*dz;
        boards.push([MIRA_BEVELED_PANEL(T,6.39,.079,dz-.011,.007).translate(0,-.038,cz),
          [0x86664c,0x947458,0x8c6d52][(i+j)%3]]);
      }
      K.merge(boards,tileTrim,{parent:terrace,cast:false}).name='Tablado em tábuas';
      const atFront=front+.07;
      const supports=atPagoda?[atFront,back-.14]:[atFront,.14,back-.14];
      for(const zz of supports){
        K.box(6.41,.198,.166,deckDark,0,-.123,zz,{parent:terrace,cast:false});
        for(const xx of [-2.93,0,2.93]){
          K.add(MIRA_BEVELED_PANEL(T,.169,1.93,.171,.013),timber,xx,-1.02,zz,{parent:terrace,cast:false});
          beam([xx,-.92,zz],[xx+(xx<0?.55:-.55),-.189,zz],.056,0x644a38);
        }
      }
      const posts=atPagoda?[-3.06,-1.54,-.91,.91,1.54,3.06]:[-3.06,-1.54,0,1.54,3.06];
      for(const xx of posts){
        K.add(MIRA_BEVELED_PANEL(T,.109,.94,.109,.011),railWood,xx,.46,atFront,{parent:terrace,cast:false});
        K.sphere(.071,timber,xx,.96,atFront,{parent:terrace,cast:false,s:[.92,.58,.92]},8,6);
      }
      for(const y of [.42,.86]){
        if(atPagoda){
          for(const side of [-1,1])K.box(2.19,.085,.079,railWood,side*2.015,y,atFront,{parent:terrace,cast:false});
        }else K.box(6.275,.085,.079,railWood,0,y,atFront,{parent:terrace,cast:false});
        const depth=atPagoda?back-atFront:2.42;
        for(const side of [-1,1])K.box(.082,.085,depth,railWood,side*3.05,y,atFront+depth*.5,{parent:terrace,cast:false});
      }
      for(let j=0;j<21;j++){
        const xx=(j-10)*.286;
        if(atPagoda&&Math.abs(xx)<.96)continue;
        beam([xx,.096,atFront],[xx,.84,atFront],.025,0x725640,6);
      }
      const lampRail=atPagoda?front+.26:-.96;
      for(const xx of [-2.88,2.88]){
        beam([xx,.03,lampRail],[xx,2.21,lampRail],.055,0x654b3a);
        beam([xx,1.75,lampRail],[xx*.83,2.10,lampRail],.034,0x78604b);
      }
      beam([-2.97,2.12,lampRail],[2.97,2.12,lampRail],.042,0x84614a);
      K.merge(rails,tileTrim,{parent:terrace,cast:false}).name='Guarda-corpo e estrutura do terraço';
      for(let j=0;j<4;j++){
        const lx=atPagoda?[-2.28,-1.31,1.31,2.28][j]:(j-1.5)*1.52,ly=1.70+((i+j)%2)*.084;
        K.cyl(.012,.012,.32,timber,lx,1.982,lampRail,{parent:terrace,cast:false},6);
        K.add(lightsGeo,lightPaper,lx,ly,lampRail,{parent:terrace,cast:false});
        for(const y of [ly-.161,ly+.163])
          K.torus(.088,.014,deckDark,lx,y,lampRail,{parent:terrace,cast:false,rx:Math.PI/2},6,12);
        K.halo(x+lx,ly+.90,55.58+lampRail,.27,0xffad62,.25+(j%2)*.12,kamo);
        columns.push([x+lx,-.973,48.1+(j%3)*1.75,(j-1.5)*.055,
          [.63+(j%3)*.19,1,5.2+(j%2)*1.45]]);
        columnsTints.push(j%2?0xffa956:0xe77e52);
      }
    }
    const shoreLights=reflections('Reflexos dos terraços na corrente',kamo,columns,columnsTints,.43);
    K.tick((dt,t)=>{
      riverTex.offset.set(-t*.014,Math.sin(t*.1)*.02);
      riverNormal.offset.set(-t*.026,Math.sin(t*.41)*.015);
      midriver.material.opacity=.27+.045*Math.sin(t*.94);
      shoreLights.material.opacity=.47+.067*Math.sin(t*1.27+.42);
    });
    // pagode de cinco andares (sniper no último andar)
    {
      const px=-6,pz=52.5,base=.8,pg=K.group(px,0,pz);
      pg.name='Pagode do posto do atirador';
      const footing=K.group(0,0,0,0,pg);footing.name='Embasamento do pagode no Kamo';
      const outline=[[-3.55,-4.85],[3.53,-4.85],[4.24,-4.15],[4.17,2.41],
        [4.10,4.16],[-4.10,4.16],[-4.16,2.42],[-4.24,-4.13]];
      const rings=[
        {y:-1.76,width:1.084,depth:1.074},{y:-.82,width:1.049,depth:1.043},
        {y:-.08,width:1,depth:1},{y:.018,width:1,depth:1},
      ];
      const mass=[],massFaces=[],massUV=[];
      for(const ring of rings){
        for(const [x,z] of outline){
          mass.push(x*ring.width,ring.y,z*ring.depth);
          massUV.push((x+z)*.37,ring.y*1.4);
        }
      }
      const corners=outline.length;
      for(let j=0;j<rings.length-1;j++)for(let i=0;i<corners;i++){
        const a=j*corners+i,b=j*corners+(i+1)%corners;
        massFaces.push(a,a+corners,b,b,a+corners,b+corners);
      }
      const crown=(rings.length-1)*corners;
      for(let i=1;i<corners-1;i++){
        massFaces.push(crown,crown+i+1,crown+i,0,i,i+1);
      }
      const solid=new T.BufferGeometry();
      solid.setAttribute('position',new T.Float32BufferAttribute(mass,3));
      solid.setAttribute('uv',new T.Float32BufferAttribute(massUV,2));
      solid.setIndex(massFaces);solid.computeVertexNormals();
      const coreMaterial=K.texMat(graniteTexture,{color:0x594f49,roughness:.96,relief:.23,emissive:0x4d4640,emissiveIntensity:.17});
      K.add(solid,coreMaterial,0,0,0,{parent:footing,cast:false}).name='Maciço de pedra no leito do rio';
      const courses=K.group(0,0,0,0,footing);courses.name='Cinco fiadas de pedra do embasamento';
      const landward=4;
      const masonryRng=K.rng(50461),crownPieces=[];
      const graniteCourses=K.texMat(graniteTexture,{color:0xf8eee2,vertexColors:true,roughness:.89,relief:.32});
      const layCourse=(name,parts,parent)=>{
        const geo=K.juntar(parts),p=geo.attributes.position,uv=new Float32Array(p.count*2);
        for(let i=0;i<p.count;i++){
          uv[i*2]=p.getX(i)*.97+p.getZ(i)*.66;
          uv[i*2+1]=p.getY(i)*1.45+p.getZ(i)*.16;
        }
        geo.setAttribute('uv',new T.BufferAttribute(uv,2));
        K.add(geo,graniteCourses,0,0,0,{parent,cast:false}).name=name;
      };
      const stones=[0xaba094,0x96897c,0x8b8177,0xa69586,0x9c9388];
      const wet=[0x6a6761,0x6e665f,0x81776c,0x736a60,0x635e57];
      for(let row=0;row<5;row++){
        const y=-1.52+row*.301,parts=[];
        const u=T.MathUtils.clamp((-.08-y)/1.59,0,1);
        for(let edge=0;edge<corners;edge++){
          if(edge===landward)continue;
          const a=outline[edge],b=outline[(edge+1)%corners];
          const ax=a[0]*(1+.084*u),az=a[1]*(1+.074*u);
          const bx=b[0]*(1+.084*u),bz=b[1]*(1+.074*u);
          const dx=bx-ax,dz=bz-az,d=Math.hypot(dx,dz),yaw=-Math.atan2(dz,dx);
          const nx=dz/d,nz=-dx/d,blocks=Math.max(1,Math.round(d/.845));
          const end=Array.from({length:blocks+1},(_,i)=>
            i===0?0:i===blocks?1:(i+((row%3)-1)*.19+(masonryRng()-.5)*.24)/blocks);
          for(let i=0;i<blocks;i++){
            const mid=(end[i]+end[i+1])*.5,reach=.064+masonryRng()*.029;
            const height=.284+(masonryRng()-.5)*.043,width=(end[i+1]-end[i])*d-.031;
            const geo=MIRA_BEVELED_PANEL(T,width,height,.205,.031)
              .rotateZ((masonryRng()-.5)*.092).rotateY(yaw)
              .translate(ax+mid*dx+nx*reach,y+(masonryRng()-.5)*.034,az+mid*dz+nz*reach);
            parts.push([geo,(row<3?wet:stones)[(row*2+edge*7+i)%5]]);
            if(row===4){
              const cap=MIRA_BEVELED_PANEL(T,width+.002,.079,.277,.019).rotateY(yaw)
                .translate(ax+mid*dx+nx*.045,-.005,az+mid*dz+nz*.045);
              crownPieces.push([cap,stones[(edge+i*2)%stones.length]]);
            }
          }
        }
        layCourse('Fiada chanfrada '+(row+1),parts,courses);
      }
      layCourse('Capeamento de cantaria do cais',crownPieces,footing);
      layStone(footing,'Lajes na frente do pagode',[-3.56,3.56,-4.68,-3.92],.044,1546,[.71,.38]);
      for(const side of [-1,1]){
        const [x0,x1]=side<0?[-4.12,-3.94]:[3.94,4.12];
        layStone(footing,side<0?'Lajes do flanco oeste':'Lajes do flanco leste',
          [x0,x1,-3.94,3.68],.044,1550+side,[.3,.54]);
      }
      const stair=K.group(.40,0,3.956,0,footing);stair.name='Ligação de pedra para o terraço do pagode';
      const linkParts=[];
      for(const [w,h,d,y,z,c] of [
        [2.00,.33,.41,.64,-.108,0x8e8074],[1.83,.128,.47,.84,.067,0xada297],[1.71,.055,.18,.883,.302,0xa29a90]
      ])linkParts.push([MIRA_BEVELED_PANEL(T,w,h,d,.018).translate(0,y,z),c]);
      for(const x of [-.89,.89]){
        linkParts.push([MIRA_BEVELED_PANEL(T,.14,.57,.437,.022).translate(x,.51,.075),0x786e66]);
      }
      K.merge(linkParts,stoneDetails,{parent:stair,cast:false}).name='Soleira, degraus e apoios sob a passagem';
      for(const side of [-1,1]){
        const lamp=toro(side*3.49,-4.28,.038,.63,true,footing);
        lamp.group.name=side<0?'Lanterna do cais oeste':'Lanterna do cais leste';
        const pool=K.pool(side*3.36,-4.28,.58,0xffa450,.26,.048,footing);
        pool.scale.z=.90;
        pool.name='Luz da lanterna no piso';
        K.halo(side*3.49,.828,-4.28,.215,0xffae55,.36,footing);
      }
      const pierLight=reflections('Reflexos das duas lanternas do cais',kamo,
        [-1,1].map(side=>[px+side*3.49,-.975,pz-5.78,side*.09,[.75,1,1.94]]),
        [0xf19a4e,0xffbe65],.38);
      K.tick((dt,t)=>{pierLight.material.opacity=.38+.05*Math.sin(t*1.15);});
      const riprap=[];
      for(const side of [-1,1])for(let i=0;i<13;i++){
        const z=-4.20+i*.48,x=side*(4.40+(masonryRng()-.5)*.22);
        riprap.push([x,-.985+masonryRng()*.036,z,masonryRng()*6,
          [.25+masonryRng()*.085,.14+masonryRng()*.12,.29+masonryRng()*.135]]);
      }
      for(let i=0;i<13;i++){
        const x=(i-6)*.57,z=-5.012+(masonryRng()-.5)*.12;
        riprap.push([x,-.986,z,masonryRng()*6,[.27,.17+masonryRng()*.12,.22+masonryRng()*.123]]);
      }
      K.inst(riverStone(1,518),wetStone,riprap,{parent:footing,cast:false}).name='Trinta e nove pedras molhadas na base';
      const podium=K.group(0,0,0,0,pg);podium.name='Soco de cantaria e passeio do pagode';
      const podiumMaterial=K.texMat(graniteTexture,{color:0xc4b4a8,roughness:.93,relief:.19,
        emissive:0x69574a,emissiveIntensity:.11});
      for(const [w,h,y,name] of [
        [7.8,.18,.09,'Sapata inferior'],[7.55,.43,.365,'Corpo do soco'],[7.83,.27,.715,'Coroamento do soco']
      ]){
        K.add(MIRA_BEVELED_PANEL(T,w,h,w,.075),podiumMaterial,0,y,0,{parent:podium,cast:false}).name=name;
      }
      const ashlar=[];
      for(let side=0;side<4;side++){
        const turn=side*Math.PI/2;
        const slab=(w,h,d,x,y,out,c)=>{
          const stone=MIRA_BEVELED_PANEL(T,w,h,d,.022).translate(x,y,-out).rotateY(turn);
          ashlar.push([stone,c]);
        };
        for(let i=0;i<11;i++){
          const x=(i-5)*.68;
          slab(.649,.203,.052,x,.384+(masonryRng()-.5)*.022,3.81,stones[(side+3*i)%stones.length]);
          slab(.649,.152,.052,x,.643,3.927,stones[(side+2*i+1)%stones.length]);
        }
      }
      layCourse('Cantaria das faces do soco',ashlar,podium);
      layStone(podium,'Lajes do passeio voltado para o rio',[-3.86,3.86,-3.86,-2.80],.908,1561,[.80,.49]);
      layStone(podium,'Lajes do passeio de acesso',[-3.86,3.86,2.80,3.86],.908,1562,[.80,.49]);
      layStone(podium,'Lajes do passeio oeste',[-3.86,-2.80,-2.80,2.80],.908,1563,[.53,.77]);
      layStone(podium,'Lajes do passeio leste',[2.80,3.86,-2.80,2.80],.908,1564,[.53,.77]);
      for(let i=0;i<5;i++)
        pagodaLevel(pg,i+1,5.4-i*.55,base+i*2.85,1.93,i===4);
      pagodaSpire(pg,15.1,1.08);
      const y4=base+4*2.85,balcony=K.group(0,y4,0,0,pg);
      balcony.name='Varanda do posto principal';
      K.add(MIRA_BEVELED_PANEL(T,4.16,.12,1.83,.045),woodD,0,-.005,-2.27,{parent:balcony,cast:false});
      for(const s of [-1,1]){
        K.box(.13,.70,.13,verm,s*2.04,.35,-3.16,{parent:balcony,cast:false});
        K.box(.13,.65,.13,vermD,s*2.04,.35,-1.46,{parent:balcony,cast:false});
        K.box(.10,.088,1.76,verm,s*2.04,.58,-2.28,{parent:balcony,cast:false});
        for(let i=0;i<8;i++)
          K.box(.055,.50,.052,vermD,s*2.04,.28,-3.10+i*.23,{parent:balcony,cast:false});
      }
      K.halo(px,13.4,49.6,.35,0xff4134,.86);
      for(let k=0;k<8;k++)K.halo(px-3.4+k,base+2.3+(k%3)*2.85,pz-2.9,.25,0xffb050,.7);
    }

    // ------------------------------------------------------------ vagas extras de conversa e passeio na rua
    [[-1.4, 5.6], [1.6, 4.2], [-0.8, 2.6], [1.2, 1.0], [-1.6, 0.0], [0.4, -1.4], [-2.2, 3.8], [2.2, -0.8], [-6.6, 3.2], [-6.6, -0.2], [6.4, 3.2], [6.4, 0.2], [6.6, -2.8], [-6.4, -3.6], [-9.0, 4.4], [-5.2, 6.6], [10.2, 5.4], [12.4, -0.6]].forEach(([x, z]) => K.slot(x, z, x + (R() - 0.5) * 2, z + (R() - 0.5) * 2, 'talk'));

    // ------------------------------------------------------------ luzes principais
    K.plight(-3.2, 2.6, 3.3, 0xffa860, 1.3, 8); K.plight(-3.2, 2.6, -0.4, 0xffa860, 1.3, 8);
    K.plight(3.2, 2.6, 3.3, 0xffa860, 1.3, 8); K.plight(3.2, 2.6, -0.4, 0xffa860, 1.3, 8);
    K.plight(0, 4.2, -8.2, 0xff8a50, 1.8, 11);
    K.plight(10.4, 2.6, 1.0, 0xffb070, 1.1, 9);
    K.plight(11.0, 2.6, -5.4, 0xffc080, 0.9, 7);
    K.pool(0, 1.0, 3.0, 0xffb070, 0.22); K.pool(0, -3.9, 2.4, 0xff7040, 0.25);
    // Hanabi atrás dos telhados, com subida, abertura e rastros curvos.
    {
      const show=K.group();show.name='Hanabi sequencial de Kyoto';
      const patterns=[
        {name:'Crisântemo',x:-21,y:21.4,z:-45,r:5.5,colors:[0xffb04a,0xff6852,0xffd591]},
        {name:'Anel',x:6,y:23.4,z:-47,r:5.8,colors:[0x79caff,0xaaa0ff,0xe7f0ff]},
        {name:'Salgueiro',x:22,y:21.9,z:-43,r:5.4,colors:[0xffd07b,0xf6b764,0xfd9d62]},
        {name:'Peônia',x:-3,y:24.8,z:-49,r:6.1,colors:[0xed77aa,0xd695e3,0xffc0cf]},
      ];
      const step=2.39,flight=.52,life=2.66,sparks=66,links=3;
      const buffers=(n)=>{
        const g=new T.BufferGeometry(),positions=new Float32Array(n*3),colors=new Float32Array(n*3);
        g.setAttribute('position',new T.BufferAttribute(positions,3).setUsage(T.DynamicDrawUsage));
        g.setAttribute('color',new T.BufferAttribute(colors,3).setUsage(T.DynamicDrawUsage));
        return {g,positions,colors};
      };
      const heads=buffers((sparks+1)*2),tails=buffers((sparks*links+6)*4);
      const headMat=new T.PointsMaterial({color:0xffffff,map:K.radialTex,vertexColors:true,
        transparent:true,depthWrite:false,blending:T.AdditiveBlending,toneMapped:false,fog:false,size:.42});
      const tailMat=new T.LineBasicMaterial({color:0xffffff,vertexColors:true,transparent:true,
        depthWrite:false,blending:T.AdditiveBlending,toneMapped:false,fog:false,opacity:.77});
      const glow=new T.Points(heads.g,headMat);glow.name='Centelhas dos quatro hanabi';
      const traces=new T.LineSegments(tails.g,tailMat);traces.name='Rastros segmentados dos hanabi';
      for(const object of [glow,traces]){
        object.frustumCulled=false;object.raycast=()=>{};object.userData.noCol=true;show.add(object);
      }
      glow.onBeforeRender=(renderer,scene,camera)=>{
        headMat.size=camera.isOrthographicCamera
          ?.49*renderer.domElement.height/((camera.top-camera.bottom)/camera.zoom)
          :.49/Math.tan(camera.fov*Math.PI/360);
      };
      const shape=patterns.map(({colors},id)=>{
        const rng=K.rng(4590+id),palette=colors.map(c=>new T.Color(c));
        return Array.from({length:sparks},(_,i)=>{
          const angle=i*2.399963+(rng()-.5)*.23;
          let vertical=1-2*(i+.5)/sparks,radius=Math.sqrt(Math.max(0,1-vertical*vertical));
          let x=Math.cos(angle)*radius,y=vertical,z=Math.sin(angle)*radius*.68;
          if(id===1){
            const alpha=i/sparks*Math.PI*2,ring=.94+rng()*.13;
            x=ring*Math.cos(alpha);y=ring*Math.sin(alpha)*.77;z=.21*Math.sin(alpha+.3);
          }else if(id===2){
            y=.34+y*.42;
          }else if(id===3){
            const crest=i%3===0?.56:1;
            x*=crest;y*=crest;z*=crest;
          }
          return {x,y,z,rate:.81+rng()*.27,delay:rng()*.064,phase:rng()*6.28,tint:palette[i%palette.length]};
        });
      });
      const bright=new T.Color(0xffc485),cool=new T.Color(0xffdfaf);
      const path=new T.Vector3(),previous=new T.Vector3(),current=new T.Vector3();
      const point=(v,buffer,i,color,power)=>{
        const off=i*3,a=buffer.positions,c=buffer.colors;
        a[off]=v.x;a[off+1]=v.y;a[off+2]=v.z;
        c[off]=color.r*power;c[off+1]=color.g*power;c[off+2]=color.b*power;
      };
      const launch=(pattern,age,v)=>{
        const u=T.MathUtils.clamp(age/flight,0,1);
        v.set(pattern.x-1.65*(1-u)+.18*Math.sin(u*Math.PI),
          pattern.y-12.4*(1-u)**1.26,pattern.z+.73*(1-u));
      };
      const scatter=(pattern,particle,age,id,v)=>{
        const s=Math.max(0,age-particle.delay),fall=s*s*(id===2?1.57:.75);
        const size=(1-Math.exp(-s*(id===1?5.76:4.25)))*pattern.r*particle.rate;
        v.set(pattern.x+particle.x*size+s*.22,pattern.y+particle.y*size-fall,
          pattern.z+particle.z*size+.13*s);
      };
      const animate=(dt,t)=>{
        const slot=Math.floor(t/step);
        let headsUsed=0,tailsUsed=0;
        for(const index of [slot-1,slot]){
          if(index<0)continue;
          const age=t-index*step,id=index%patterns.length,pattern=patterns[id];
          if(age<0||age>=life)continue;
          if(age<flight){
            launch(pattern,age,path);
            point(path,heads,headsUsed++,bright,1.34);
            for(let j=0;j<6;j++){
              launch(pattern,age-j*.030,current);
              launch(pattern,age-(j+1)*.030,previous);
              point(current,tails,tailsUsed++,bright,.93*(1-j/7));
              point(previous,tails,tailsUsed++,cool,.51*(1-j/7));
            }
            continue;
          }
          const bloom=age-flight,fade=Math.max(0,1-bloom/(life-flight));
          for(const [i,particle] of shape[id].entries()){
            if(bloom<particle.delay)continue;
            const shimmer=.61+.39*Math.sin(bloom*(19+i%5*.6)+particle.phase);
            const power=(.76+fade*.39)*fade*(.62+shimmer*.49);
            scatter(pattern,particle,bloom,id,path);
            point(path,heads,headsUsed++,particle.tint,power*1.82);
            for(let j=0;j<links;j++){
              const lag=(id===2?.113:.074)*(j+1);
              scatter(pattern,particle,bloom-lag,id,previous);
              point(path,tails,tailsUsed++,particle.tint,power*(1.04-j*.18));
              point(previous,tails,tailsUsed++,particle.tint,power*(.75-j*.19));
              path.copy(previous);
            }
          }
        }
        heads.g.setDrawRange(0,headsUsed);tails.g.setDrawRange(0,tailsUsed);
        for(const b of [heads,tails]){
          b.g.attributes.position.needsUpdate=true;b.g.attributes.color.needsUpdate=true;
        }
      };
      animate(0,0);K.tick(animate);
    }
    // Pétalas dobradas em queda junto à cerejeira.
    {
      const petals=K.group(-13.9,0,-2.4);petals.name='Quarenta e seis pétalas de sakura';
      const model=foldedLeaf([[0,-.79],[-.28,-.49],[-.62,-.10],[-.69,.36],[-.49,.76],[-.22,.91],
        [0,.66],[.25,.96],[.54,.72],[.66,.32],[.50,-.13],[.27,-.52]],.21);
      const material=K.vcol({side:T.DoubleSide,roughness:.84,emissive:0xa44e68,emissiveIntensity:.34});
      const batches=[0,1].map(i=>{
        const mesh=new T.InstancedMesh(K.juntar([[model,i?0xeaa1b8:0xf2bfce]]),material,23);
        mesh.name='Pétalas em rotação '+(i+1);mesh.castShadow=false;mesh.frustumCulled=false;
        mesh.raycast=()=>{};petals.add(mesh);return mesh;
      });
      const rng=K.rng(4351),seeds=Array.from({length:46},()=>({
        x:(rng()-.49)*2.8,z:(rng()-.48)*3.6,phase:rng(),fall:.071+rng()*.042,
        twist:rng()*Math.PI*2,amp:.19+rng()*.32,size:.019+rng()*.021
      }));
      const q=new T.Object3D();
      const fall=(dt,t)=>{
        for(let i=0;i<seeds.length;i++){
          const p=seeds[i],life=(p.phase+t*p.fall)%1,rot=t*1.73+p.twist;
          const edge=T.MathUtils.smoothstep(life,0,.051)*(1-T.MathUtils.smoothstep(life,.91,1));
          q.position.set(p.x*.52+.76*life+Math.sin(rot*.77)*p.amp,2.78-2.65*life,
            p.z*.54+.45*life+Math.cos(rot*.91)*p.amp);
          q.rotation.set(rot*.97,rot*.69,rot*.83);
          q.scale.setScalar(Math.max(.001,p.size*edge));q.updateMatrix();
          batches[i%2].setMatrixAt(i>>1,q.matrix);
        }
        for(const batch of batches)batch.instanceMatrix.needsUpdate=true;
      };
      fall(0,0);K.tick(fall);
    }
    // menos reflexo da sala neutra: à noite a sombra fica no azul do céu e só acende onde há luz
    K.reflexo(0.3);
    // velas, lampiões e fogo oscilando um pouco
    K.tremular({ amp: 0.1 });
  },
  // ninho do sniper: último andar do pagode. Corrimão de laca vermelha gasta (o preto aparece nas bordas), pétalas de
  // sakura, beiral de telhas escuras logo abaixo, uma lanterna de papel acesa e um sino de vento (fūrin) que balança
  ninho(K, g) {
    g.name='Posto na varanda do pagode';
    const T = K.T, N = K.ninhoPecas(g, { roughness: 0.55 }), lac = 0xa8302a;
    N.tampo(lac, { x0: -2.07, x1: 2.07, z0: -1.3, z1: -0.42, seed: 51, mat: { roughness: 0.40, relief:.18 }, draw: (c, w, h, R) => {
      c.fillStyle = '#a8322a'; c.fillRect(0, 0, w, h);
      for (let y = 0; y < h; y += 2) { c.fillStyle = `rgba(${R() < 0.5 ? '70,14,10' : '200,80,60'},${0.04 + R() * 0.08})`; c.fillRect(0, y, w, 2); }
      c.fillStyle = 'rgba(30,18,14,.85)'; for (let k = 0; k < 30; k++) { const x = R() * w; c.beginPath(); c.ellipse(x, R() < 0.5 ? 3 : h - 3, 8 + R() * 40, 3 + R() * 4, 0, 0, 7); c.fill(); }
      K.manchas(c, w, h, R, 50, ['40,14,10'], 4, 26, 0.25);
      for (let k = 0; k < 16; k++) { c.save(); c.translate(R() * w, R() * h); c.rotate(R() * 6); c.fillStyle = R() < 0.5 ? '#f6c8d4' : '#f2b4c4'; c.beginPath(); c.ellipse(0, 0, 7, 4, 0, 0, 7); c.fill(); c.restore(); }
      c.fillStyle = 'rgba(255,220,200,.25)'; c.fillRect(0, h * 0.1, w, 3); K.grain(c, w, h, 10);
    } });
    N.geo(MIRA_BEVELED_PANEL(T,4.22,.14,1.26,.031),0x43291f,0,-1.08,-.75);
    for(let i=0;i<17;i++)
      N.box(.225,.091,1.50,i%4===0?0x63402a:0x533524,(i-8)*.232,-1.16,-.44);
    N.geo(MIRA_BEVELED_PANEL(T,4.28,.16,.23,.027),0x693625,0,-1.20,-1.16);
    for(let x=-2.03;x<=2.04;x+=.174)
      N.cyl(.070,.075,.66,0x34404a,x,-1.21,-1.42,8,0,Math.PI/2-.29);
    for(const sx of [-1,1]){
      const x=sx*1.98;
      N.cyl(.096,.111,2.28,lac,x,.08,-.89,12);
      N.geo(MIRA_BEVELED_PANEL(T,.34,.11,.35,.02),0x46271c,x,1.20,-.89);
      N.box(.36,.09,.32,0x8c5131,x,1.30,-.89);
      N.box(.14,.15,1.14,0x5f3526,x,-1.31,-.34);
      N.box(.14,.92,.14,0x6e3926,x,-1.65,.16,0,-.55);
      N.box(.21,.12,.25,0x765035,x,-1.36,-.02);
    }
    for(const x of [-2.13,2.13]){
      N.box(.29,.055,.23,0x785338,x,1.15,-.88);
      N.cyl(.006,.006,.25,0xd9caaf,x,1.025,-.89,6);
    }
    N.fim();
    const lan=K.group(-2.13,.90,-.89,0,g);
    lan.name='Lanterna de papel do posto';
    const shade=K.mat(0xe4cda9,{emissive:0xff9b47,emissiveIntensity:.8,roughness:.87});
    const ring=K.mat(0xad7452,{emissive:0xde7b43,emissiveIntensity:.33,roughness:.74});
    const caps=K.mat(0x261a17,{roughness:.6});
    const shadeProfile=y=>.116+.068*Math.pow(Math.cos(y/.207*Math.PI/2),.78);
    const body=K.group(0,-.235,0,0,lan);
    K.lathe(Array.from({length:22},(_,i)=>{
      const y=.408*i/21-.204;
      return [shadeProfile(y),y];
    }),shade,0,0,0,{parent:body,cast:false},28);
    for(let i=0;i<13;i++){
      const y=.0305*(i-6);
      K.torus(shadeProfile(y),.0039,ring,0,y,0,{parent:body,cast:false,rx:Math.PI/2},4,28);
    }
    for(const y of [-.211,.211])K.cyl(.129,.129,.037,caps,0,y,0,{parent:body,cast:false},22);
    K.torus(.028,.0058,caps,0,.239,0,{parent:body,cast:false},5,12);
    const fu=K.group(2.13,.90,-.89,0,g);
    fu.name='Fūrin de vidro e papel';
    const glass=K.mat(0xa6d8df,{transparent:true,opacity:.72,roughness:.18,metalness:.08,side:T.DoubleSide});
    const bead=K.mat(0xad7652,{roughness:.55});
    K.lathe([[.010,-.018],[.035,-.025],[.059,-.045],[.074,-.075],[.076,-.104],[.084,-.121],
      [.076,-.123],[.067,-.104],[.066,-.076],[.053,-.050],[.032,-.032],[.009,-.024]],
      glass,0,0,0,{parent:fu,cast:false},24);
    K.cyl(.003,.003,.168,caps,0,-.09,0,{parent:fu,cast:false},6);
    K.sphere(.017,bead,0,-.109,0,{parent:fu,cast:false},10,6);
    const strip=new T.PlaneGeometry(.071,.193,4,8).translate(0,-.097,0);
    const p=strip.attributes.position;
    for(let i=0;i<p.count;i++)p.setZ(i,.017*Math.sin(p.getY(i)*23)+.12*p.getX(i));
    strip.computeVertexNormals();
    const tanzaku=K.add(strip,K.mat(0xc94453,{side:T.DoubleSide,roughness:.82}),
      0,-.176,0,{parent:fu,cast:false});
    K.tick((dt,t)=>{
      fu.rotation.z=Math.sin(t*1.3)*.12;
      tanzaku.rotation.x=Math.sin(t*2.1)*.46;
      tanzaku.rotation.y=Math.sin(t*.7)*.57;
      lan.rotation.z=Math.sin(t*.9+1)*.047;
    });
  },
});
