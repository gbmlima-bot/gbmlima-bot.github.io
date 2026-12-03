
// ---- 00-cobertura.js
// 00 · Cobertura: detalhes extras da torre de seis andares (o mapa padrão), feitos com o mesmo kit dos cenários extras.
// O mira.html chama MIRA_COBERTURA(K, LEVELS) depois de montar a cobertura; tudo vai num grupo próprio por andar
// (K.lvGroup[k], já na altura do piso), entra na junção estática, vira obstáculo na grade de navegação pela própria
// geometria e, quando passa da altura do peito, entra nos oclusores do tiro (K.occ).
// Regra de equilíbrio: só área livre da grade, nada que feche corredor, escada, vaga ou ponto de missão.
// K.noite é ligado pelo jogo na "Cobertura à noite": pássaros de dia, fogos à noite.
window.MIRA_COBERTURA = function (K, LEVELS) {
  const T = K.T, M = K.M, R = K.r;
  const at = (k, o = {}) => Object.assign({ parent: K.lvGroup[k] }, o);
  const mahog=K.mat(0x623722,{roughness:0.51}),felt=K.mat(0x215436,{roughness:0.91}),brass=K.brass;
  const leather=K.mat(0x571e2d,{roughness:0.67}),black=M.black;
  const piping=K.mat(0x301c22,{roughness:0.69});
  const chipColors=[0xce9a42,0xa92e43,0x375f91,0xe2d6c1];
  K.noite = false;

  // tapete estampado no chão (plano: não entra na grade de navegação)
  const rugTex = (bg, border, motif) => K.canvasTex(512, 384, (g, w, h) => {
    g.fillStyle = bg; g.fillRect(0, 0, w, h); g.strokeStyle = border; g.lineWidth = 14; g.strokeRect(14, 14, w - 28, h - 28); g.lineWidth = 3; g.strokeRect(36, 36, w - 72, h - 72);
    g.fillStyle = motif; for (let i = 0; i < 9; i++) for (let j = 0; j < 6; j++) { const x = 70 + i * 47, y = 70 + j * 49; g.save(); g.translate(x, y); g.rotate(Math.PI / 4); g.fillRect(-7, -7, 14, 14); g.restore(); }
    K.grain(g, w, h, 14);
  });
  const rug = (k, x, z, w, d, tex) => {
    const halfW=w/2,halfD=d/2,corner=.052;
    const edge=new T.Shape();
    edge.moveTo(-halfW+corner,-halfD);edge.lineTo(halfW-corner,-halfD);
    edge.quadraticCurveTo(halfW,-halfD,halfW,-halfD+corner);edge.lineTo(halfW,halfD-corner);
    edge.quadraticCurveTo(halfW,halfD,halfW-corner,halfD);edge.lineTo(-halfW+corner,halfD);
    edge.quadraticCurveTo(-halfW,halfD,-halfW,halfD-corner);edge.lineTo(-halfW,-halfD+corner);
    edge.quadraticCurveTo(-halfW,-halfD,-halfW+corner,-halfD);
    const pile=new T.ExtrudeGeometry(edge,{depth:.008,bevelEnabled:true,bevelSize:.005,
      bevelThickness:.002,bevelSegments:1,curveSegments:4});
    const p=pile.getAttribute('position'),uv=pile.getAttribute('uv');
    for(let i=0;i<p.count;i++)uv.setXY(i,.5+p.getX(i)/w,.5+p.getY(i)/d);
    pile.rotateX(-Math.PI/2);
    const cloth=K.add(pile,K.texMat(tex,{roughness:.92,relief:.29}),x,.012,z,at(k,{cast:false}));
    cloth.name='Tapete com pelo e borda arredondada';
    const seams=[];
    for (const side of [-1,1]) for (let i=0;i<Math.floor(d/.093);i++) {
      const g=new T.BoxGeometry(.020,.0033,.043).translate(side*(halfW-.017),.023,-halfD+.054+i*.093);
      seams.push([g,i%3?0xc9a878:0xc09865]);
    }
    const stitches=K.add(K.juntar(seams),K.vcol({roughness:.93}),x,0,z,at(k,{cast:false}));
    stitches.name='Pontos de remate do tapete';
    return cloth;
  };
  // Banquetas com pedestal torneado, aro sustentado e costura na almofada.
  const stool=(parent,x,z)=>{
    const seat=K.group(x,0,z,0,parent);
    seat.name='Banqueta de couro e latão';
    const fitting={parent:seat,cast:false};
    K.lathe([[0,0],[0.177,0],[0.193,0.014],[0.188,0.025],[0.148,0.047],[0.047,0.062],
      [0.031,0.085],[0.027,0.603],[0.045,0.65],[0.073,0.672],[0,0.672]],brass,0,0,0,fitting,16);
    K.torus(0.147,0.011,brass,0,0.282,0,{...fitting,rx:Math.PI/2},5,16);
    for(const a of [0,Math.PI*2/3,Math.PI*4/3])
      K.cyl(0.006,0.008,0.128,brass,0.085*Math.sin(a),0.28,0.085*Math.cos(a),
        {...fitting,rz:Math.PI/2,ry:a+Math.PI/2},5);
    K.lathe([[0,0],[0.165,0],[0.194,0.016],[0.201,0.038],[0.197,0.072],[0.177,0.083],
      [0.106,0.088],[0,0.089]],leather,0,0.665,0,{parent:seat},16);
    K.torus(0.194,0.004,piping,0,0.731,0,{...fitting,rx:Math.PI/2},4,16);
    return seat;
  };

  const chipFace=new T.CylinderGeometry(0.035,0.035,0.006,14);
  const chipRim=new T.BoxGeometry(0.011,0.003,0.005);
  const chips=(parent,stacks)=>{
    const parts=[];
    for(const [x,y,z,count,color] of stacks)for(let i=0;i<count;i++){
      const h=y+0.003+i*0.007,dx=0.0017*Math.sin(i*2.3);
      parts.push([chipFace.clone().translate(x+dx,h,z),chipColors[color%4]]);
      for(let j=0;j<6;j++){
        const a=j*Math.PI/3+i*0.2;
        parts.push([chipRim.clone().rotateY(a).translate(x+dx+Math.sin(a)*0.0336,h,z+Math.cos(a)*0.0336),
          color%4===3?0x785c4c:0xe7d5aa]);
      }
    }
    const stack=K.merge(parts,K.vcol({roughness:0.57}),{parent,cast:false});
    stack.name='Pilhas de fichas com borda marcada';
  };
  // Palmeira com folhas pinadas, em vaso aberto com terra aparente.
  const palm = (k, x, z) => {
    const plant=K.group(x,0,z,0,K.lvGroup[k]);
    plant.name='Palmeira ornamental do cassino';
    const fitting={parent:plant,cast:false};
    K.lathe([[0,0],[0.302,0],[0.341,0.035],[0.35,0.138],[0.321,0.508],[0.372,0.564],
      [0.398,0.582],[0.397,0.621],[0.364,0.635],[0.344,0.611],[0.313,0.534],[0,0.512]],
      brass,0,0,0,{parent:plant},20);
    K.cyl(0.34,0.326,0.024,K.mat(0x473628,{roughness:0.99}),0,0.575,0,fitting,18);
    for(const [radius,y] of [[0.34,0.105],[0.372,0.575]])
      K.torus(radius,0.009,K.brass,0,y,0,{...fitting,rx:Math.PI/2},5,20);
    const bark=K.mat(0x765b3f,{roughness:0.94}),curve=new T.CatmullRomCurve3([
      new T.Vector3(0,0.58,0),new T.Vector3(-0.024,1.14,0.011),
      new T.Vector3(0.033,1.62,-0.018),new T.Vector3(0.016,2.063,0.012)]);
    K.add(new T.TubeGeometry(curve,9,0.061,8),bark,0,0,0,{parent:plant,occ:true});
    const rings=[];
    for(let i=0;i<14;i++){
      const u=0.045+i*0.068,p=curve.getPoint(u);
      rings.push([new T.TorusGeometry(0.062,0.0074,4,8).rotateX(Math.PI/2+0.23*Math.sin(i*1.17))
        .translate(p.x,p.y,p.z),[0x93734f,0x694d3b,0x7d624e][i%3]]);
    }
    K.merge(rings,K.vcol({roughness:0.93}),fitting);

    const rib=[],leaves=[];
    const leaflet=new T.BufferGeometry();
    leaflet.setAttribute('position',new T.Float32BufferAttribute([
      0,0,0, 0.032,0.002,0.091, 0.005,-0.037,0.236, -0.022,-0.011,0.105, 0.009,0.012,0.112,
    ],3));
    leaflet.setIndex([0,4,1,1,4,2,2,4,3,3,4,0]);leaflet.computeVertexNormals();
    for(let i=0;i<10;i++){
      const angle=i*Math.PI*2/10+0.13*Math.sin(i*2.2),a=Math.sin(angle),b=Math.cos(angle);
      const reach=0.67+0.18*(0.5+0.5*Math.sin(i*4.6)), rise=0.25+0.19*(i%3)/2;
      const frond=new T.CatmullRomCurve3([new T.Vector3(0.015,2.049,0.013),new T.Vector3(a*reach*0.36,2.12+rise,b*reach*0.36),
        new T.Vector3(a*reach*0.73,2.108+rise*0.41,b*reach*0.73),new T.Vector3(a*reach,1.88+rise*0.31,b*reach)]);
      rib.push([new T.TubeGeometry(frond,10,0.008,4),i%2?0x758348:0x697d44]);
      for(let j=0;j<10;j++){
        const u=0.18+j*0.082,p=frond.getPoint(u),scale=0.36+Math.sin(u*Math.PI)*0.92;
        for(const side of [-1,1])leaves.push([leaflet.clone().scale(1,1,scale)
          .rotateY(angle+side*(1.02-0.32*u)).translate(p.x,p.y,p.z),
          [0x3e653d,0x4c7044,0x5f7b43][(i+j+(side>0?1:0))%3]]);
      }
    }
    K.merge(rib,K.vcol({roughness:0.94}),fitting);
    const crown=K.merge(leaves,K.vcol({roughness:0.89,side:T.DoubleSide}),fitting);
    crown.name='Folíolos da palmeira';K.occ.push(crown);
  };

  // ============================================================ andar 3: cassino
  {
    const k = 3;
    // mesa de blackjack em meia-lua, crupiê do lado da parede; três banquetas do lado redondo
    {
      const x = -4.6, z = -45.5;
      const table=K.group(x,0,z,0,K.lvGroup[k]);
      table.name='Mesa de blackjack da Cobertura';
      const trim={parent:table,cast:false};
      const half=(radius,lower,height)=>new T.CylinderGeometry(radius,lower,height,36,1,false,-Math.PI/2,Math.PI);
      K.add(half(1.24,1.22,0.113),mahog,0,0.838,0,{parent:table});
      K.add(half(1.126,1.126,0.022),felt,0,0.899,0,trim);
      K.add(new T.TorusGeometry(1.195,0.057,8,36,Math.PI),leather,0,0.898,0,
        {...trim,rx:-Math.PI/2,rz:Math.PI});
      K.add(new T.TorusGeometry(1.232,0.005,4,36,Math.PI),brass,0,0.817,0,
        {...trim,rx:-Math.PI/2,rz:Math.PI});
      K.box(2.35,0.119,0.06,mahog,0,0.859,0,trim);
      K.add(MIRA_BEVELED_PANEL(T,1.6,0.76,0.3,0.048),mahog,0,0.403,0.15,{parent:table});
      K.box(1.62,0.039,0.32,piping,0,0.052,0.15,trim);
      const flutes=Array.from({length:19},(_,i)=>[(i-9)*0.079,0.41,0.306,0,1]);
      K.inst(new T.BoxGeometry(0.014,0.612,0.016),K.mat(0x845038,{roughness:0.58}),flutes,trim);

      const ink=K.canvasTex(512,256,(g,w,h)=>{
        g.strokeStyle='#d4b47b';g.fillStyle='#d4b47b';g.lineWidth=2;g.textAlign='center';
        g.font='bold 26px Georgia';g.fillText('BLACKJACK',w/2,75);
        g.font='15px Georgia';g.fillText('PAGA 3 A 2',w/2,100);
        for(const a of [-0.65,0,0.65]){
          const cx=256+Math.sin(a)*172,cy=13+Math.cos(a)*166;
          g.save();g.translate(cx,cy);g.rotate(-a);
          g.beginPath();g.ellipse(0,0,24,19,0,0,Math.PI*2);g.stroke();
          g.font='16px Georgia';g.fillText('♦',0,6);g.restore();
        }
      });
      K.add(new T.PlaneGeometry(2.252,1.126).rotateX(-Math.PI/2),
        K.texMat(ink,{transparent:true,depthWrite:false,roughness:0.95}),0,0.911,0.563,trim);
      const shoe=K.group(0.54,0.91,0.147,-0.18,table);
      shoe.name='Distribuidor de cartas';
      const shoeFit={parent:shoe,cast:false};
      const ramp=new T.Shape();
      ramp.moveTo(-0.103,0);ramp.lineTo(0.108,0);ramp.lineTo(0.104,0.027);
      ramp.lineTo(0.04,0.08);ramp.lineTo(-0.103,0.087);ramp.closePath();
      const shell=new T.ExtrudeGeometry(ramp,{depth:0.015,bevelEnabled:false});
      for(const side of [-1,1])K.add(shell,piping,0,0,side*0.059-0.0075,shoeFit);
      K.box(0.21,0.009,0.134,black,0,0.007,0,shoeFit);
      K.box(0.14,0.009,0.092,K.mat(0xede2cf),-0.003,0.047,0,{...shoeFit,rz:-0.27});
      K.box(0.066,0.009,0.09,K.mat(0x9f2b41),-0.026,0.052,0,{...shoeFit,rz:-0.27});
      chips(table,Array.from({length:6},(_,i)=>[-0.5+i*0.12,0.91,0.1,3+i%4,i]));

      const pack=K.group(0,0,0,0,table);
      pack.name='Cartas do blackjack';
      const cards=[['A','♠'],['Q','♥'],['7','♦'],['9','♣'],['K','♦'],['6','♠']];
      cards.forEach(([value,suit],i)=>{
        const a=-0.6+Math.floor(i/2)*0.6,spread=i%2;
        const face=K.canvasTex(64,96,(g,w,h)=>{
          g.fillStyle='#f5e9d2';g.fillRect(0,0,w,h);
          g.fillStyle=suit==='♥'||suit==='♦'?'#9d2138':'#252335';
          g.font='bold 17px Georgia';g.fillText(value,5,18);
          g.font='bold 35px Georgia';g.textAlign='center';g.fillText(suit,32,62);
        });
        const pose={parent:pack,cast:false,ry:a+spread*0.2};
        const px=Math.sin(a)*0.79+spread*0.031,pz=Math.cos(a)*0.79+spread*0.023;
        K.box(0.068,0.003,0.096,K.mat(0xe9dec7),px,0.913+spread*0.004,pz,pose);
        K.add(new T.PlaneGeometry(0.067,0.095).rotateX(-Math.PI/2),K.texMat(face,{roughness:0.88}),
          px,0.915+spread*0.004,pz,pose);
      });
      for (let i = 0; i < 3; i++) {
        const a=-0.75+i*0.75;
        stool(table,Math.sin(a)*1.65,Math.cos(a)*1.65);
        K.slot(x+Math.sin(a)*2.15,z+Math.cos(a)*2.15,x,z,'talk',k);
      }
      rug(k, x, z + 0.4, 4.6, 3.4, rugTex('#2a1a3a', '#d9a441', 'rgba(217,164,65,.35)'));
      K.pool(x, z + 0.3, 2.2, 0xffc27a, 0.22, 0.022, K.lvGroup[k]);
    }
    // mesa de dados: comprida, com trilho alto e dois dados no feltro
    {
      const x = 4.6, z = -45.4;
      const table=K.group(x,0,z,0,K.lvGroup[k]);
      table.name='Mesa de dados da Cobertura';
      const trim={parent:table,cast:false};
      K.add(MIRA_BEVELED_PANEL(T,3.8,0.698,1.69,0.19),mahog,0,0.446,0,{parent:table});
      K.box(3.56,0.04,1.56,felt,0,0.908,0,trim);
      const sidePanel=K.mat(0x75442e,{roughness:0.6});
      for(const s of [-1,1]){
        K.add(MIRA_BEVELED_PANEL(T,3.36,0.49,0.039,0.049),sidePanel,0,0.477,s*0.836,trim);
        K.box(3.45,0.012,0.018,brass,0,0.742,s*0.852,trim);
        K.add(MIRA_BEVELED_PANEL(T,3.86,0.112,0.115,0.024),leather,0,0.994,s*0.844,trim);
        K.add(MIRA_BEVELED_PANEL(T,0.11,0.112,1.665,0.028),leather,s*1.871,0.994,0,trim);
      }
      const lay=K.canvasTex(512,192,(g,w,h)=>{
        g.fillStyle='#25523b';g.fillRect(0,0,w,h);
        g.strokeStyle='#d4bd83';g.fillStyle='#d4bd83';g.lineWidth=2;
        g.strokeRect(15,13,w-30,h-26);g.strokeRect(33,32,w-66,h-64);
        g.textAlign='center';g.font='bold 16px Georgia';
        g.fillText('PASS LINE',w/2,h-18);g.fillText('DON’T PASS',w/2,28);
        for(const [i,label] of ['4','5','6','8','9','10'].entries()){
          const x=137+i*39;
          g.strokeRect(x,45,39,46);g.fillText(label,x+19.5,73);
          g.strokeRect(x,105,39,41);
        }
        g.font='bold 18px Georgia';g.fillText('COME',w/2,132);
        for(const x of [71,441]){
          g.beginPath();g.ellipse(x,h/2,30,43,0,0,Math.PI*2);g.stroke();
          g.fillText('7',x,103);
        }
      });
      const layout=K.add(new T.PlaneGeometry(3.37,1.38).rotateX(-Math.PI/2),K.texMat(lay,{roughness:0.94}),0,0.929,0,trim);
      layout.name='Feltro demarcado da mesa de dados';
      const cube=MIRA_BEVELED_PANEL(T,0.074,0.074,0.074,0.006);
      const dieMark=new T.CircleGeometry(0.0052,9);
      const numberDots=[[[0,0]],[[-1,-1],[1,1]],[[-1,-1],[0,0],[1,1]],
        [[-1,-1],[-1,1],[1,-1],[1,1]],[[-1,-1],[-1,1],[0,0],[1,-1],[1,1]],
        [[-1,-1],[-1,0],[-1,1],[1,-1],[1,0],[1,1]]];
      const diceParts=[[cube,0xefe4ca]];
      for(const [value,rx,ry] of [[1,0,0],[2,Math.PI/2,0],[3,0,Math.PI/2],[4,0,-Math.PI/2],
        [5,-Math.PI/2,0],[6,0,Math.PI]]){
        const depth=value===1||value===6?0.0374:0.0404;
        for(const [dx,dy] of numberDots[value-1])diceParts.push([
          dieMark.clone().translate(dx*0.019,dy*0.019,depth).rotateX(rx).rotateY(ry),0x33222a,
        ]);
      }
      const dice=K.group(0,0,0,0,table);
      dice.name='Dados com faces numeradas';
      const die=K.merge(diceParts,K.vcol({roughness:0.47}),{parent:dice,cast:false});
      die.position.set(0.9,0.97,-0.2);die.rotation.y=0.4;
      K.add(die.geometry,die.material,1.025,0.97,-0.09,{parent:dice,cast:false,ry:1.08});

      const rake=new T.CatmullRomCurve3([[-1.55,0.948,0.45],[-1.26,0.948,0.44],[-0.62,0.949,0.405],
        [-0.578,0.961,0.423],[-0.6,0.969,0.459]].map(p=>new T.Vector3(...p)));
      K.add(new T.TubeGeometry(rake,14,0.008,5),mahog,0,0,0,trim);
      K.cyl(0.013,0.013,0.207,piping,-1.443,0.949,0.445,{...trim,rz:Math.PI/2},8);
      chips(table,Array.from({length:8},(_,i)=>[-1.4+(i%4)*0.1,0.929,0.5-Math.floor(i/4)*0.12,2+i%5,i+1]));
      for (const [sx, sz] of [[-1.2, 1.35], [0, 1.4], [1.2, 1.35], [-2.5, 0], [2.5, 0], [0.6, -1.35]]) K.slot(x + sx, z + sz, x, z, 'talk', k);
      rug(k, x, z, 5.6, 3.8, rugTex('#3a1420', '#d9a441', 'rgba(246,241,232,.25)'));
      K.pool(x, z, 2.6, 0xffc27a, 0.22, 0.022, K.lvGroup[k]);
    }
    // Letreiro com moldura escalonada e lâmpadas alternadas.
    {
      const x = -4.4, y = 3.05, z = -48.42;
      const marquee=K.group(x,y,z,0,K.lvGroup[k]);
      marquee.name='Letreiro Cassino do Topo';
      const fitting={parent:marquee,cast:false};
      const title = K.canvasTex(640,144,(g,w,h)=>{
        g.fillStyle='#30202c';g.fillRect(0,0,w,h);
        g.strokeStyle='#b99555';g.lineWidth=4;g.strokeRect(5,5,w-10,h-10);
        g.lineWidth=1.5;g.strokeRect(14,14,w-28,h-28);
        g.fillStyle='#eac98b';g.textAlign='center';g.font='bold 52px Georgia';
        g.fillText('CASSINO DO TOPO',w/2,91);
        g.font='22px Georgia';g.fillText('◆',32,85);g.fillText('◆',w-32,85);
      });
      K.add(MIRA_BEVELED_PANEL(T,5.51,1.119,0.091,0.045),leather,0,0,-0.037,fitting);
      K.add(MIRA_BEVELED_PANEL(T,5.235,0.854,0.043,0.035),brass,0,0,0.019,fitting);
      K.add(MIRA_BEVELED_PANEL(T,5.096,0.746,0.026,0.022),piping,0,0,0.044,fitting);
      K.add(new T.PlaneGeometry(4.965,0.699),new T.MeshBasicMaterial({map:title,toneMapped:false}),0,0,0.059,fitting);
      const ring=[[],[]];
      for(let i=0;i<=22;i++)for(const sign of [-1,1])
        ring[(i+(sign===1?1:0))%2].push([-2.65+i*5.3/22,sign*0.494,0.021]);
      for(let i=0;i<4;i++)for(const sign of [-1,1])
        ring[(i+(sign===1?1:0))%2].push([sign*2.65,-0.295+i*0.195,0.021]);
      K.inst(new T.CylinderGeometry(0.045,0.049,0.03,8).rotateX(Math.PI/2),brass,ring.flat(),fitting);
      const bulbGeo=new T.SphereGeometry(0.033,7,5).scale(1,1,0.83).translate(0,0,0.019);
      K.inst(bulbGeo,K.mat(0xa48355,{roughness:0.43}),ring.flat(),fitting);
      const bulbA=K.inst(bulbGeo,K.glow(0xffd995,2.55),ring[0],fitting),
        bulbB=K.inst(bulbGeo,K.glow(0xffd995,2.55),ring[1],fitting);
      // Cada vidro aceso fica à frente da cápsula apagada para evitar cintilação na sobreposição.
      bulbA.position.z=bulbB.position.z=0.006;
      bulbA.name='Lâmpadas alternadas A';bulbB.name='Lâmpadas alternadas B';
      K.tick((dt, t) => { const on = Math.floor(t * 3) % 2 === 0; bulbA.visible = on; bulbB.visible = !on; });
    }
    palm(k, -10.6, -47.7); palm(k, 10.6, -47.7);
  }

  // ============================================================ andar 4: heliponto e galeria
  {
    const k = 4, F = LEVELS[k].z1;
    // Faixa tracejada e cones com mangas refletivas.
    {
      const cx = 8.0, cz = -55.9, segs = [];
      const guide=K.group(cx,0,cz,0,K.lvGroup[k]);guide.name='Sinalização circular externa';
      const fit={parent:guide,cast:false};
      for(let i=0;i<24;i++){
        const a=i*Math.PI/12;
        segs.push([new T.RingGeometry(5.2,5.42,4,1,a,Math.PI/24).rotateX(-Math.PI/2).translate(0,0.019,0),
          i%3===0?0xd8c7ad:0xebe0c8]);
      }
      K.merge(segs,K.vcol({roughness:0.84}),fit).userData.noCol=true;
      const letters=K.canvasTex(320,80,(g,w,h)=>{
        g.fillStyle='#f6e8c9';g.font='bold 48px Arial';g.textAlign='center';g.fillText('4,5 t  ·  D 12',w/2,57);
      });
      K.add(new T.PlaneGeometry(2.6,0.65).rotateX(-Math.PI / 2),
        new T.MeshStandardMaterial({map:letters,transparent:true,roughness:0.9,depthWrite:false}),0,0.023,5.9,fit);
      const cones=K.group(0,0,0,0,K.lvGroup[k]);cones.name='Cones do heliponto';
      const coneProfile=[[0,0],[0.137,0],[0.136,0.032],[0.118,0.106],[0.083,0.214],[0.051,0.324],
        [0.027,0.411],[0.013,0.424],[0,0.425]].map(p=>new T.Vector2(...p));
      const cone=new T.LatheGeometry(coneProfile,12);
      const rubber=MIRA_BEVELED_PANEL(T,0.337,0.032,0.336,0.018);
      const sleeve=new T.LatheGeometry([[0.108,0.15],[0.088,0.212],[0.086,0.218]].map(p=>new T.Vector2(...p)),12);
      for(const [i,[x,z]] of [[2.6,-53.4],[2.6,-58.4],[13,-52.2],[13,-59.6]].entries()){
        const group=K.group(x,0,z,i*0.228,cones),fitting={parent:group,cast:false};
        K.add(cone,K.mat(0xe66c36,{roughness:0.61}),0,0.035,0,{parent:group});
        K.add(rubber,black,0,0.019,0,fitting);
        K.add(sleeve,K.mat(0xe1d8c4,{roughness:0.51,emissive:0xded4bc,emissiveIntensity:0.12}),
          0,0.035,0,fitting);
      }
    }
    // Carrinho de hotel com rodízios, travessas e malas apoiadas na plataforma.
    {
      const cart=K.group(0.9,0,-61,0,K.lvGroup[k]);cart.name='Carrinho de bagagem do hotel';
      const fit={parent:cart,cast:false};
      const tube=(points,r,parent,mat=brass,n=12)=>K.add(new T.TubeGeometry(new T.CatmullRomCurve3(
        points.map(p=>new T.Vector3(...p))),n,r,6),mat,0,0,0,{parent,cast:false});
      K.add(MIRA_BEVELED_PANEL(T,1.28,0.059,0.673,0.038),brass,0,0.271,0,{parent:cart});
      K.add(MIRA_BEVELED_PANEL(T,1.2,0.028,0.624,0.009),leather,0,0.316,0,fit);
      for(const side of [-1,1]){
        const z=side*0.298;
        tube([[-0.57,0.299,z],[-0.56,1.29,z],[-0.543,1.872,z],[-0.31,2.168,z],
          [0,2.276,z],[0.31,2.168,z],[0.543,1.872,z],[0.56,1.29,z],[0.57,0.299,z]],0.02,cart,brass,27);
        K.box(1.184,0.041,0.025,brass,0,0.279,side*0.329,fit);
      }
      K.cyl(0.015,0.015,0.617,brass,0,2.266,0,{...fit,rx:Math.PI/2},7);
      for(const x of [-0.552,0.552])K.cyl(0.016,0.016,0.599,brass,x,1.02,0,{...fit,rx:Math.PI/2},7);
      const tire=new T.TorusGeometry(0.051,0.022,6,14);
      for(const x of [-0.488,0.488])for(const z of [-0.236,0.236]){
        K.add(tire,black,x,0.086,z,fit);
        K.cyl(0.039,0.039,0.042,K.silver,x,0.086,z,{...fit,rx:Math.PI/2},10);
        K.box(0.066,0.127,0.02,K.iron,x,0.154,z+0.035,fit);
        K.cyl(0.032,0.035,0.059,brass,x,0.212,z,fit,9);
      }
      const cases=K.group(0,0,0,0,cart);cases.name='Malas e etiquetas de bagagem';
      const label=K.canvasTex(128,64,(c,w,h)=>{
        c.fillStyle='#e8c69b';c.fillRect(0,0,w,h);c.strokeStyle='#704833';c.lineWidth=4;c.strokeRect(6,6,w-12,h-12);
        c.fillStyle='#784839';c.font='bold 23px Georgia';c.textAlign='center';c.fillText('HOTEL',w/2,39);
      });
      const title=K.texMat(label,{roughness:0.83}),band=K.mat(0x473541,{roughness:0.74});
      const bags=[
        [0x365677,0.386,0.578,0.288,-0.344,0.63,-0.035],
        [0x963c50,0.328,0.485,0.277,0.034,0.584,0.044],
        [0x815542,0.335,0.343,0.287,0.381,0.512,-0.029],
        [0xbd9366,0.318,0.186,0.223,-0.337,1.033,-0.054],
      ];
      for(const [i,[color,w,h,d,x,y,z]] of bags.entries()){
        const bag=K.group(x,y,z,(i-1)*0.043,cases),bagFit={parent:bag,cast:false};
        K.add(MIRA_BEVELED_PANEL(T,w,h,d,0.023),K.mat(color,{roughness:0.64}),0,0,0,{parent:bag});
        for(const sign of [-1,1]){
          K.box(0.026,h*0.87,0.019,band,sign*w*0.29,0,d*0.508,bagFit);
          K.box(0.037,0.029,0.014,brass,sign*w*0.29,h*0.276,d*0.552,bagFit);
        }
        const grip=h/2;
        tube([[-0.07,grip,0],[-0.054,grip+0.039,0],[0.055,grip+0.039,0],[0.07,grip,0]],0.01,bag,band,6);
        if(i!==0)K.add(new T.PlaneGeometry(0.09,0.042),title,0,h*0.168,d*0.516,bagFit);
      }
    }
    // caixas de equipamento (flight cases) empilhadas junto ao parapeito do fundo
    {
      const cargo=K.group(-3.6,0,-61.3,0,K.lvGroup[k]);cargo.name='Caixas de transporte do heliponto';
      const decal=K.canvasTex(192,72,(c,w,h)=>{
        c.fillStyle='#e0c39a';c.fillRect(0,0,w,h);c.strokeStyle='#8c463c';c.lineWidth=3;c.strokeRect(6,6,w-12,h-12);
        c.fillStyle='#8c463c';c.textAlign='center';c.font='bold 28px Georgia';c.fillText('FRÁGIL',w/2,43);
      });
      const mark=K.texMat(decal,{roughness:0.86});
      for(const [i,[w,h,d,y,ry]] of [[0.983,0.476,0.532,0.249,0],[0.784,0.382,0.493,0.684,0.12]].entries()){
        const cs=K.group(0,y,0,ry,cargo),fit={parent:cs,cast:false},metalParts=[];
        K.add(MIRA_BEVELED_PANEL(T,w,h,d,0.021),K.mat(0x28333c,{roughness:0.63,metalness:0.19}),
          0,0,0,{parent:cs});
        for(const a of [-1,1]) for(const b of [-1,1]){
          metalParts.push([new T.BoxGeometry(0.038,0.038,d+0.012).translate(a*(w/2-0.009),b*(h/2-0.01),0),0x9eacaf]);
          metalParts.push([new T.BoxGeometry(w+0.014,0.032,0.033).translate(0,b*(h/2-0.012),a*d/2),0x93a1a7]);
          metalParts.push([new T.BoxGeometry(0.032,h-0.055,0.032).translate(a*(w/2-0.009),0,b*d/2),0x9eacaf]);
          metalParts.push([new T.SphereGeometry(0.023,6,4).scale(1.1,0.9,1)
            .translate(a*w/2,b*h/2,d/2),0xb7b8af]);
        }
        metalParts.push([new T.BoxGeometry(w-0.047,0.017,0.02).translate(0,h*0.17,d/2+0.004),0x9da5a5]);
        for(const side of [-1,1])metalParts.push([new T.BoxGeometry(0.057,0.075,0.028)
          .translate(side*w*0.31,h*0.14,d/2+0.015),0xc8c0ab]);
        K.merge(metalParts,K.vcol({roughness:0.51,metalness:0.48}),fit);
        K.box(0.136,0.047,0.025,black,0,-h*0.211,d/2+0.017,fit);
        K.box(0.084,0.015,0.028,K.silver,0,-h*0.2,d/2+0.028,fit);
        if(i===0)K.add(new T.PlaneGeometry(0.193,0.071),mark,-0.269,-0.04,d/2+0.014,fit);
      }
    }
    // Banco de pedra e anemômetro de três conchas.
    {
      const bench=K.group(-8.4,0,-57.6,0,K.lvGroup[k]);bench.name='Banco de travertino da galeria';
      const stone=K.mat(0xbdb29b,{roughness:0.67}),edge=K.mat(0xddc8a8,{roughness:0.72});
      const fit={parent:bench,cast:false};
      K.add(MIRA_BEVELED_PANEL(T,1.996,0.083,0.485,0.036),edge,0,0.444,0,{parent:bench});
      const foot=MIRA_BEVELED_PANEL(T,0.363,0.389,0.425,0.025);
      for(const dx of [-0.795,0.795]){
        K.add(foot,stone,dx,0.2,0,{parent:bench});
        K.box(0.346,0.038,0.409,edge,dx,0.055,0,fit);
      }
      for(const dz of [-0.226,0.226])K.box(1.814,0.013,0.018,stone,0,0.46,dz,fit);
      K.slot(-8.4,-58.4,-8.4,-57.6,'view',k);

      const gauge=K.group(-14,0,-61.6,0,K.lvGroup[k]);gauge.name='Anemômetro do heliponto';
      const mount={parent:gauge,cast:false};
      K.lathe([[0,0],[0.111,0],[0.128,0.024],[0.102,0.044],[0.044,0.065],
        [0.03,0.109],[0.023,2.423],[0,2.423]],K.iron,0,0,0,mount,11);
      K.cyl(0.064,0.073,0.151,K.silver,0,2.34,0,mount,12);
      const cups=K.group(0,2.445,0,0,gauge);cups.name='Rotor de conchas do anemômetro';
      const spinner={parent:cups,cast:false};
      K.cyl(0.043,0.045,0.065,K.iron,0,0,0,spinner,10);
      const shell=new T.LatheGeometry([[0,0],[0.034,0.005],[0.055,0.024],[0.062,0.044],[0.061,0.052],
        [0.054,0.052],[0.05,0.025],[0.027,0.011],[0,0.009]].map(p=>new T.Vector2(...p)),11);
      const armMaterial=K.mat(0x655d59,{roughness:0.55,metalness:0.42});
      for(let i=0;i<3;i++){
        const a=i*Math.PI*2/3,dx=Math.cos(a),dz=Math.sin(a);
        K.cyl(0.008,0.009,0.276,armMaterial,dx*0.147,0,dz*0.147,{...spinner,rz:Math.PI/2,ry:-a},6);
        const cup=K.add(shell,K.silver,dx*0.284,0,dz*0.284,spinner);
        const axis=new T.Vector3(-dz,0,dx);
        cup.quaternion.setFromUnitVectors(new T.Vector3(0,1,0),axis);
      }
      K.tick((dt, t) => { cups.rotation.y = t * 4.2; });
    }
    // Balizas de borda com cápsula e luz percorrendo a fileira.
    {
      const edge=K.group(0,0,F-0.25,0,K.lvGroup[k]);edge.name='Balizas sequenciais da borda';
      const fit={parent:edge,cast:false},places=Array.from({length:14},(_,i)=>[-13+i*2,0,0,0,1]);
      const casing=new T.CylinderGeometry(0.043,0.063,0.038,9).translate(0,0.034,0);
      K.inst(casing,K.iron,places,fit);
      const lens=new T.SphereGeometry(0.037,8,5).scale(1,0.63,1).translate(0,0.058,0);
      K.inst(lens,K.glow(0x86acc8,0.76),places,fit);
      const lit=[0,1].map(()=>K.add(lens,K.glow(0x9fd0ff,3.8),0,0.004,0,fit));
      lit[0].name='Baliza em sequência';
      K.tick((dt,t)=>{
        const i=Math.floor(t*7)%18;
        lit.forEach((item,rank)=>{
          const index=i-rank;
          item.visible=index>=0&&index<places.length;
          if(item.visible)item.position.x=places[index][0];
        });
      });
    }
  }

  // ============================================================ andar 0: festa
  {
    const k = 0;
    // medalhão de mármore incrustado no centro do salão (plano: a festa continua andando por cima)
    const med = K.canvasTex(512, 512, (g, w, h) => {
      g.clearRect(0, 0, w, h); const c = w / 2;
      const ring = (r, col, lw) => { g.strokeStyle = col; g.lineWidth = lw; g.beginPath(); g.arc(c, c, r, 0, 7); g.stroke(); };
      g.fillStyle = 'rgba(232,224,208,1)'; g.beginPath(); g.arc(c, c, 250, 0, 7); g.fill();
      ring(244, '#b8893a', 8); ring(226, '#3a3a40', 4); ring(150, '#b8893a', 5);
      for (let i = 0; i < 16; i++) { const a = i / 16 * Math.PI * 2, long = i % 2 === 0; g.fillStyle = long ? '#3a3a40' : '#b8893a'; g.beginPath(); g.moveTo(c, c); g.lineTo(c + Math.cos(a - 0.09) * 40, c + Math.sin(a - 0.09) * 40); g.lineTo(c + Math.cos(a) * (long ? 220 : 145), c + Math.sin(a) * (long ? 220 : 145)); g.lineTo(c + Math.cos(a + 0.09) * 40, c + Math.sin(a + 0.09) * 40); g.fill(); }
      g.fillStyle = '#b8893a'; g.beginPath(); g.arc(c, c, 30, 0, 7); g.fill(); K.grain(g, w, h, 10);
    });
    const stone = K.add(new T.CircleGeometry(2.6, 80).rotateX(-Math.PI / 2),
      K.texMat(med, { relief:.24, transparent:true, roughness:.48, metalness:.05, envMapIntensity:.33 }),
      1.4,.009,-1.2,at(k,{cast:false}));
    stone.name='Medalhão central de mármore';
    const tesserae=[];
    for(const [inside,outside,n,colors] of [
      [2.435,2.493,40,[0xb59162,0xc5a876,0x8d704f]],
      [1.479,1.531,32,[0xd1b17b,0xb49062,0xc9a872]]
    ]){
      const step=2*Math.PI/n;
      for(let i=0;i<n;i++){
        const g=new T.RingGeometry(inside,outside,3,1,step*i+.012,step-.024).rotateX(-Math.PI/2);
        tesserae.push([g,colors[i%colors.length]]);
      }
    }
    K.add(K.juntar(tesserae),K.vcol({roughness:.55,metalness:.14}),1.4,.011,-1.2,at(k,{cast:false}))
      .name='Duas coroas de tesselas de latão e pedra';

    const bits=[],cols=[0xff5a7a,0xffc860,0x7ad8ff,0xb48cff,0xf6f1e8,0x6ad89a];
    for(let i=0;i<420;i++){
      const a=R()*Math.PI*2,d=2.4+R()*3.6;
      const x=6.9+Math.cos(a)*d*1.1,z=6+Math.sin(a)*d*.7;
      if(z>9.2||x>14.2||x< -1)continue;
      const paper=new T.PlaneGeometry(.07,.1,2,3).rotateX(-Math.PI/2);
      const v=paper.getAttribute('position');
      for(let j=0;j<v.count;j++){
        const x=v.getX(j),z=v.getZ(j);
        const fold=.006*Math.abs(x/.035)+.012*Math.pow(Math.abs(z/.05),2)*(i%3)*.5;
        v.setY(j,fold);
      }
      paper.rotateY(R()*3).translate(x,.011+R()*.003,z);
      paper.computeVertexNormals();bits.push([paper,cols[i%cols.length]]);
    }
    for(let i=0;i<9;i++){
      const x0=3+R()*8,z0=3+R()*5.5;
      const ribbon=new T.PlaneGeometry(.68,.021,25,1).rotateX(-Math.PI/2);
      const v=ribbon.getAttribute('position');
      for(let j=0;j<v.count;j++){
        const u=v.getX(j)/.68+.5,phase=u*10.2+i*.49;
        v.setXYZ(j,x0+.68*u,.014+.017*(1+Math.sin(phase*1.8))*.5+v.getZ(j)*Math.sin(phase),
          z0+Math.sin(phase)*.087+v.getZ(j)*Math.cos(phase));
      }
      ribbon.computeVertexNormals();bits.push([ribbon,cols[(i+2)%cols.length]]);
    }
    K.merge(bits,K.vcol({ roughness:.71,side:T.DoubleSide }),at(k,{cast:false}))
      .name='Confetes dobrados e serpentinas torcidas';
  }

  // ============================================================ céu: gaivotas de dia, fogos atrás da torre à noite
  {
    const birds = K.birds({ x: 0, y: 36, z: -30, r: 24, n: 9, cor: 0xe8e4dc, tam: 0.45, vel: 0.16 });
    const fw = K.fireworks({ x0: -40, x1: 40, y: 31, dy: 6, z: -112, dz: 16, raio: 9, tam: 1.0, cada: 2.1, n: 4, cores: [0xffc860, 0xff4aa4, 0x35d8ff, 0xffa24a, 0xf6f1e8] });
    K.tick(() => {
      birds.visible = !K.noite;
      if (!K.noite) for (const sh of fw) sh.traces.visible = sh.pts.visible = false;
    });
  }

  // ============================================================ cidade à noite
  {
    const T = K.T, world = K.root.parent, random = K.rng(7070);
    const city = world.getObjectByName('Casario da Cobertura');
    const textureCache = new Map();
    const windowGeometry = { position: [], uv: [], color: [], style: [], windowChange: [] };
    const windows = [];
    const panels = [[0, 0], [1, 0], [1, 1], [0, 0], [1, 1], [0, 1]];
    const worldPoint = new T.Vector3();
    const linear = hex => new T.Color(hex).convertSRGBToLinear();
    for (const building of city.children) {
      const emission = building.material?.emissiveMap?.image;
      if (!emission || building.position.z >= 30) continue;
      const box = building.geometry, { width, height, depth } = box.parameters;
      if (!textureCache.has(emission)) {
        const base = building.material.map.image;
        textureCache.set(emission, {
          stone: base.getContext('2d').getImageData(0, 0, 1, 1).data[0] > 100,
          emission: emission.getContext('2d').getImageData(0, 0, emission.width, emission.height).data
        });
      }
      const pattern = textureCache.get(emission);
      // Os vértices 16 a 19 do BoxGeometry são a face +z, voltada para a festa.
      const uv = box.getAttribute('uv');
      const originU = uv.getX(16), spanU = uv.getX(17) - originU;
      const originV = uv.getY(18), spanV = uv.getY(16) - originV;
      const bays = Math.round(spanU * 8), floors = Math.round(spanV * 16);
      const cells = Array.from({ length: bays * floors }, (_, i) => i);
      building.updateMatrixWorld(true);
      for (let i = 0; i < Math.min(bays * floors, 12); i++) {
        const cell = i + Math.floor(random() * (cells.length - i));
        [cells[i], cells[cell]] = [cells[cell], cells[i]];
        const col = cells[i] % bays, row = Math.floor(cells[i] / bays);
        const textureU = originU + (col + 0.32) / 8, textureV = originV + (row + 0.49) / 16;
        const pixel = (Math.floor((1 - (textureV % 1)) * emission.height) * emission.width +
          Math.floor((textureU % 1) * emission.width)) * 4;
        const lit = pattern.emission[pixel] + pattern.emission[pixel + 1] + pattern.emission[pixel + 2] > 88;
        const mode = lit ? 0 : 1;
        const color = linear(lit ? 0x212e44 : random() < 0.73 ? 0xffb976 : 0xafccec);
        const sill = pattern.stone ? 9 / 64 : 7 / 64;
        const start = windowGeometry.windowChange.length, blinds = Number(random() < 0.26);
        for (const [u, v] of panels) {
          const x = (col + sill + u * (1 - 2 * sill)) / bays * width - width / 2;
          const y = (row + 0.25 + v * 47 / 80) / floors * height - height / 2;
          worldPoint.set(x, y, depth / 2 + 0.023).applyMatrix4(building.matrixWorld);
          windowGeometry.position.push(worldPoint.x, worldPoint.y, worldPoint.z);
          windowGeometry.uv.push(u, v);
          windowGeometry.color.push(color.r, color.g, color.b);
          windowGeometry.style.push(mode, blinds);
          windowGeometry.windowChange.push(0);
        }
        windows.push({ start, changed: false, wait: 3 + random() * 28 });
      }
    }
    const glass = new T.BufferGeometry();
    for (const [name, size] of [['position', 3], ['uv', 2], ['color', 3], ['style', 2], ['windowChange', 1]])
      glass.setAttribute(name, new T.Float32BufferAttribute(windowGeometry[name], size));
    glass.getAttribute('windowChange').setUsage(T.DynamicDrawUsage);
    const switched = new T.Mesh(glass, new T.ShaderMaterial({
      vertexColors: true,
      vertexShader: `
        attribute vec2 style;
        attribute float windowChange;
        varying vec2 pane;
        varying vec3 hue;
        varying vec3 state;
        void main() {
          pane=uv;
          hue=color;
          state=vec3(style,windowChange);
          gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.0);
        }`,
      fragmentShader: `
        varying vec2 pane;
        varying vec3 hue;
        varying vec3 state;
        void main() {
          if (state.z < 0.5 || abs(pane.x - 0.5) < 0.021 || abs(pane.y - 0.681) < 0.022) discard;
          float vignette=0.59+0.31*pane.y;
          float cloth=0.65+0.35*smoothstep(0.07,0.29,pane.x)*smoothstep(0.07,0.26,1.0-pane.x);
          float slats=0.68+0.32*smoothstep(0.14,0.48,fract(pane.y*9.0));
          float shade=mix(cloth,slats,state.y);
          gl_FragColor=vec4(hue*vignette*shade*mix(0.94,1.42,state.x),1.0);
          #include <tonemapping_fragment>
          #include <encodings_fragment>
        }`
    }));
    switched.name = 'Janelas intermitentes alinhadas aos caixilhos';
    switched.raycast = () => {};
    switched.visible = false;
    world.add(switched);

    // Os holofotes ficam sobre o aterro e espalham luz na névoa atrás dos prédios.
    const beamMaterial = new T.ShaderMaterial({
      transparent: true, depthWrite: false, side: T.DoubleSide,
      blending: T.AdditiveBlending, toneMapped: false,
      vertexShader: `
        varying vec2 axis;
        varying float rim;
        void main() {
          vec4 p=modelViewMatrix*vec4(position,1.0);
          axis=uv;
          rim=abs(dot(normalize(normalMatrix*normal),normalize(-p.xyz)));
          gl_Position=projectionMatrix*p;
        }`,
      fragmentShader: `
        varying vec2 axis;
        varying float rim;
        void main() {
          float edge=smoothstep(0.01,0.88,rim);
          float falloff=(1.0-smoothstep(0.16,0.94,axis.y))*smoothstep(0.0,0.048,axis.y);
          gl_FragColor=vec4(0.39,0.55,0.81,0.115*edge*falloff);
        }`
    });
    const beamGeometry = new T.CylinderGeometry(7.5, 0.57, 224, 24, 6, true).translate(0, 112, 0);
    const base = K.mat(0x414855, { roughness: 0.74, metalness: 0.17 });
    const housing = K.mat(0x343a46, { roughness: 0.45, metalness: 0.48 });
    const lens = K.glow(0xc6dcff, 1.8);
    const lights = [[-58, -158, 0], [-33, -166, 2.1]].map(([x, z, phase]) => {
      const rig = K.group(x, -58.9, z, 0, K.root);
      rig.name = 'Holofote do cais';
      const trim = { parent: rig, cast: false, recv: false };
      K.box(1.78, 0.22, 1.65, base, 0, .11, 0, trim);
      K.box(1.17, 0.81, 0.98, housing, 0, .59, 0, trim);
      K.cyl(.47, .54, .17, base, 0, 1.05, 0, trim, 18);
      const head = K.group(0, 1.24, 0, 0, rig);
      head.name = 'Óptica em berço articulado';
      const optics = { parent: head, cast: false, recv: false };
      K.lathe([[0, -.05], [.34, -.05], [.41, .07], [.50, .62], [.59, .77], [.59, .88], [.50, .91]],
        housing, 0, 0, 0, optics, 24);
      K.cyl(.51, .48, .027, lens, 0, .894, 0, optics, 22);
      K.torus(.54, .032, base, 0, .879, 0, { ...optics, rx: Math.PI / 2 }, 7, 24);
      for (const sign of [-1, 1])
        K.box(.13, .50, .21, base, sign * .42, .18, 0, optics);
      const beam = new T.Mesh(beamGeometry, beamMaterial);
      beam.name = 'Facho com dispersão nas bordas';
      beam.renderOrder = 2;
      beam.position.y = .904;
      beam.raycast = () => {};
      head.add(beam);
      rig.visible = false;
      return { rig, head, phase };
    });

    const aircraft = K.group(0, 0, 0);
    aircraft.name = 'Jato bimotor sobre a enseada';
    aircraft.visible = false;
    const plane = K.mat(0x687489, { roughness: .48, metalness: .26 });
    const dark = K.mat(0x242e42, { roughness: .47, metalness: .30 });
    const parts = { parent: aircraft, cast: false, recv: false };
    const body = new T.LatheGeometry([[-5.2, 0], [-4.7, .42], [-2.5, .69], [3.3, .69], [4.57, .43], [5.08, 0]]
      .map(([x, r]) => new T.Vector2(r, x)), 14).rotateZ(-Math.PI / 2);
    K.add(body, plane, 0, 0, 0, parts).name = 'Fuselagem afilada';
    const wing = new T.Shape();
    wing.moveTo(1.15, 0); wing.lineTo(-.16, 4.8); wing.lineTo(-.92, 4.8);
    wing.lineTo(-1.97, .16); wing.lineTo(-1.97, -.16);
    wing.lineTo(-.92, -4.8); wing.lineTo(-.16, -4.8); wing.lineTo(1.15, 0);
    const aerofoil = new T.ExtrudeGeometry(wing, { depth: .135, bevelEnabled: true, bevelSize: .075, bevelThickness: .042 })
      .rotateX(Math.PI / 2);
    K.add(aerofoil, plane, 0, -.17, 0, parts).name = 'Asas de bordo enflechado';
    K.add(aerofoil.clone().scale(.41, .72, .39), plane, -4.05, .29, 0, parts).name = 'Estabilizador horizontal';
    const fin = new T.Shape();
    fin.moveTo(-4.81, .25); fin.lineTo(-3.43, .24); fin.lineTo(-4.34, 1.64);
    fin.lineTo(-4.86, 1.64); fin.lineTo(-4.81, .25);
    K.add(new T.ExtrudeGeometry(fin, { depth: .085, bevelEnabled: false }).translate(0, 0, -.0425),
      plane, 0, 0, 0, parts).name = 'Deriva da cauda';
    K.add(new T.SphereGeometry(1, 12, 7).scale(.65, .14, .41).rotateZ(-.13),
      dark, 3.72, .48, 0, parts).name = 'Para-brisa do jato';
    for (const sign of [-1, 1]) {
      const engine = K.cyl(.45, .37, 1.6, plane, -1.72, -.30, sign * 1.15, { ...parts, rz: -Math.PI / 2 }, 12);
      engine.name = 'Nacele do motor';
      K.cyl(.31, .32, .055, dark, -.92, -.30, sign * 1.15, { ...parts, rz: -Math.PI / 2 }, 12);
    }
    const red = K.halo(-.34, -.20, -4.76, 2.05, 0xff3434, 1.1, aircraft);
    const green = K.halo(-.34, -.20, 4.76, 2.05, 0x29ef62, 1.1, aircraft);
    const flash = K.halo(-4.66, .40, 0, 2.9, 0xffffff, 1.62, aircraft);
    red.name = 'Luz vermelha de bombordo';
    green.name = 'Luz verde de boreste';
    flash.name = 'Estrobo branco da cauda';
    K.tick((dt, t) => {
      const night = K.noite;
      switched.visible = night;
      if (night) {
        const active = glass.getAttribute('windowChange');
        let updated = false;
        for (const win of windows) {
          win.wait -= dt;
          if (win.wait > 0) continue;
          win.changed = !win.changed;
          active.array.fill(Number(win.changed), win.start, win.start + 6);
          win.wait = win.changed ? 8 + random() * 39 : 4 + random() * 27;
          updated = true;
        }
        if (updated) active.needsUpdate = true;
      }
      for (const { rig, head, phase } of lights) {
        rig.visible = night;
        head.rotation.set(-0.14 + Math.sin(t * .21 + phase) * .26, 0, Math.sin(t * .33 + phase * 1.7) * .48);
      }
      const u = (t % 95) / 70;
      aircraft.visible = night && u < 1;
      aircraft.position.set(-270 + u * 540, 55 + u * 7, -262);
      aircraft.rotation.x = .07 * Math.sin(u * 9);
      flash.visible = t % 1.3 < .085;
    });
  }

  // Peitoril da Torre Norte. O topo mantém a altura e a área de apoio do kit compartilhado.
  K.ninho = (K, g) => {
    const T=K.T, edge=K.ninhoPecas(g,{roughness:.58,metalness:.19});
    const x0=-2.6, x1=2.6;
    const section=(outline,start,length)=>{
      const shape=new T.Shape(outline.map(([z,y])=>new T.Vector2(-z,y)));
      return new T.ExtrudeGeometry(shape,{depth:length,bevelEnabled:false,curveSegments:1})
        .rotateY(Math.PI/2).translate(start,0,0);
    };
    const concrete=K.canvasTex(1040,168,(c,w,h)=>{
      const rand=K.rng(1907);
      c.fillStyle='#a39f92';c.fillRect(0,0,w,h);
      const ag=['84,81,74','212,201,177','130,126,116','168,155,130'];
      for(let i=0;i<6400;i++){
        const x=rand()*w,y=rand()*h,r=.5+rand()*1.42;
        c.fillStyle=`rgba(${ag[(rand()*4)|0]},${.21+rand()*.38})`;
        c.fillRect(x,y,r,r*.72);
      }
      K.manchas(c,w,h,rand,90,['65,64,59','126,106,77'],5,37,.16);
      // Junta selada, marca de caneca e contagem feita a giz.
      c.strokeStyle='rgba(41,39,37,.70)';c.lineWidth=5;c.lineCap='round';
      c.beginPath();c.moveTo(w*.62,0);
      for(let y=10,x=w*.62;y<=h;y+=10){x+=(rand()-.5)*7;c.lineTo(x,y);}
      c.stroke();c.strokeStyle='rgba(47,43,38,.17)';c.lineWidth=13;c.stroke();
      c.strokeStyle='rgba(90,59,30,.42)';c.lineWidth=4;
      c.beginPath();c.arc(w*.205,h*.53,16,.28,6.1);c.stroke();
      c.strokeStyle='rgba(246,237,213,.76)';c.lineWidth=2.7;
      for(let group=0;group<3;group++){
        const x=w*.06+group*45,y=h*.31;
        for(let i=0;i<4;i++){
          c.beginPath();c.moveTo(x+i*8,y+rand()*3);c.lineTo(x+i*8+2,y+25+rand()*5);c.stroke();
        }
        c.beginPath();c.moveTo(x-3,y+22);c.lineTo(x+30,y+4);c.stroke();
      }
      c.fillStyle='rgba(250,237,217,.73)';c.font='600 21px "Courier New", monospace';
      c.fillText('T. NORTE · 41º',w*.06,h*.84);
    });
    const slab=section([[-1.122,-.79],[-.420,-.79],[-.420,-.969],
      [-.456,-1.039],[-1.177,-1.075],[-1.253,-1.015],[-1.254,-.845],[-1.122,-.834]],
    x0,x1-x0);
    const positions=slab.attributes.position, normals=slab.attributes.normal, uv=slab.attributes.uv;
    for(let i=0;i<positions.count;i++){
      const y=positions.getY(i),z=positions.getZ(i);
      const across=(positions.getX(i)-x0)/(x1-x0);
      const down=normals.getY(i)>.55?(-.420-z)/.84:(y+1.10)/.315;
      uv.setXY(i,across,down);
    }
    K.add(slab,K.texMat(concrete,{roughness:.88,relief:.32}),0,0,0,
      {parent:g,cast:false}).name='Peitoril de concreto com chanfro, junta e marcas';
    const metal=[[-1.260,-.79],[-1.122,-.79],[-1.116,-.808],[-1.238,-.817],
      [-1.248,-.844],[-1.278,-.861],[-1.299,-.878],[-1.301,-.914],
      [-1.279,-.936],[-1.256,-.911],[-1.253,-.864],[-1.260,-.835]];
    const rust=K.canvasTex(320,32,(c,w,h)=>{
      const grad=c.createLinearGradient(0,0,0,h);
      grad.addColorStop(0,'#878581');grad.addColorStop(.25,'#a9aaab');
      grad.addColorStop(.39,'#c0c0ba');grad.addColorStop(1,'#6d7076');
      c.fillStyle=grad;c.fillRect(0,0,w,h);
      const rng=K.rng(903);
      for(let i=0;i<360;i++){
        const a=rng()*w,b=rng()*h;
        c.fillStyle=i%2?'rgba(238,230,208,.13)':'rgba(45,52,60,.14)';
        c.fillRect(a,b,2+rng()*12,.75);
      }
    });
    const flashing=section(metal,x0,x1-x0);
    const p=flashing.attributes.position, t=flashing.attributes.uv;
    for(let i=0;i<p.count;i++)t.setXY(i,(p.getX(i)-x0)/(x1-x0),
      (p.getY(i)+.936)/.146*.72+(p.getZ(i)+1.301)/.185*.28);
    K.add(flashing,K.texMat(rust,{roughness:.52,metalness:.32}),0,0,0,
      {parent:g,cast:false}).name='Rufo dobrado de alumínio escovado';
    for(let i=0;i<13;i++){
      const x=-2.4+i*.40;
      edge.cyl(.013,.015,.006,0x757a80,x,-.861,-1.283,12,0,Math.PI/2);
      edge.box(.015,.0026,.001,0x3e444b,x,-.861,-1.287,0,0,.58);
    }
    for(let i=0;i<8;i++){
      const x=-2.275+i*.65;
      edge.box(.0035,.005,.127,0x454640,x,-.7926,-1.193);
    }
    edge.geo(section([[-1.286,-.926],[-1.226,-.916],[-1.224,-4.545],[-1.270,-4.55]],-2.48,4.96),
      0x858279,0,0,0);
    edge.geo(section([[-1.227,-1.020],[-.556,-1.026],[-.554,-4.549],[-1.242,-4.549]],-2.49,4.98),
      0x928b80,0,0,0);
    for(const [x,z,yaw] of [[1.98,-.72,.58],[2.27,-.665,2.14]]){
      edge.cyl(.010,.009,.091,0xe3d9bf,x,-.780,z,10,yaw,Math.PI/2);
      edge.cyl(.010,.010,.027,0xc08c56,x+Math.sin(yaw)*.029,-.780,z+Math.cos(yaw)*.029,10,yaw,Math.PI/2);
      edge.cyl(.009,.008,.008,0x423e38,x-Math.sin(yaw)*.043,-.780,z-Math.cos(yaw)*.043,10,yaw,Math.PI/2);
    }
    edge.fim().name='Fixações, fachada e pequenos objetos do peitoril';
  };
};
