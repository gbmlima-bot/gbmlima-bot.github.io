
// ---- kit.js
// Mira na Cobertura: kit de construção dos cenários extras.
// Cada cenário (src/NN-*.js) chama MIRA_CENARIOS.push({...}) e monta a cena dentro de build(K).
// O kit não conhece o jogo: o motor (prévia ou mira.html) cria K com MIRA_KIT(THREE, root) e lê o que o cenário registrou
// (colisões, vagas, luzes, animações, efeitos de missão). Unidades em metros, y para cima, o sniper fica do lado +z.
window.MIRA_CENARIOS = window.MIRA_CENARIOS || [];

// As malhas também são usadas pelas duas aves no peitoril do sniper.
function MIRA_PIGEON_PARTS(T, join, plumage) {
  const feather = (from, to, width, lift) => {
    const a = new T.Vector3(...from), b = new T.Vector3(...to);
    const delta = b.clone().sub(a);
    const edge = new T.Vector3(delta.z, 0, -delta.x).normalize();
    const positions = [], indices = [];
    const widths = [0.23, 0.78, 1, 0.85, 0.48, 0.05];
    for (let i = 0; i < widths.length; i++) {
      const t = i / (widths.length - 1), mid = a.clone().lerp(b, t);
      for (const sign of [-1, 0, 1]) {
        const v = mid.clone().addScaledVector(edge, sign * width * widths[i]);
        v.y += lift * Math.sin(Math.PI * t) * (sign ? 0.21 : 1);
        positions.push(...v.toArray());
      }
      if (!i) continue;
      for (let j = 0; j < 2; j++) {
        const k = (i - 1) * 3 + j;
        indices.push(k, k + 3, k + 1, k + 1, k + 3, k + 4);
      }
    }
    const geometry = new T.BufferGeometry();
    geometry.setAttribute('position', new T.Float32BufferAttribute(positions, 3));
    geometry.setIndex(indices); geometry.computeVertexNormals();
    return geometry;
  };
  const ellipsoid = (sx, sy, sz, x, y, z, ws = 9, hs = 6) =>
    new T.SphereGeometry(1, ws, hs).scale(sx, sy, sz).translate(x, y, z);
  const body = [
    [ellipsoid(.072,.068,.114,0,.103,-.015,12,8), plumage],
    [ellipsoid(.064,.070,.068,0,.103,.035,11,7), 0x727888],
    [ellipsoid(.040,.064,.043,0,.145,.067,10,8), 0x596371],
    [ellipsoid(.036,.036,.019,0,.160,.096,9,7), 0x476659],
    [ellipsoid(.017,.035,.022,-.028,.151,.076,8,6), 0x6a526c],
    [ellipsoid(.017,.033,.020,.028,.154,.076,8,6), 0x4c6b5b]
  ];
  for (let i = -3; i <= 3; i++) {
    body.push([feather([i*.008,.101,-.097],[i*.017,.073,-.205+Math.abs(i)*.009],.011,.008),
      [0x4b5265,0x555a6b,0x3e4352][Math.abs(i)%3]]);
    body.push([feather([i*.014,.082,-.162+Math.abs(i)*.005],
      [i*.017,.076,-.203+Math.abs(i)*.009],.010,.003),0x333846]);
  }
  const head = [
    [ellipsoid(.035,.036,.039,0,.012,.012,12,8), 0x6a7183],
    [ellipsoid(.019,.019,.018,0,-.009,.042,9,6), 0x737987],
    [new T.ConeGeometry(.009,.027,7).rotateX(Math.PI/2).translate(0,.002,.063), 0x3c3a47],
    [ellipsoid(.011,.007,.010,0,.009,.056,8,6), 0xc5bfb8]
  ];
  for (const sign of [-1,1]) {
    head.push([ellipsoid(.007,.008,.008,sign*.029,.020,.027,8,6), 0xb16a42],
      [ellipsoid(.0036,.0041,.0046,sign*.034,.020,.028,7,5), 0x151822],
      [ellipsoid(.0018,.0016,.0018,sign*.037,.022,.031,5,4), 0xd3cec7]);
  }
  const toes = [[ellipsoid(.005,.016,.005,0,.017,0,7,5),0xa86367]];
  for (const [x,z,len,angle] of [[-.011,.013,.036,.39],[0,.016,.045,0],[.011,.014,.039,-.39],[-.004,-.011,.027,.36]]) {
    const digit = new T.SphereGeometry(1,7,4).scale(.0032,.0032,len*.5).rotateY(angle).translate(x,.004,z);
    toes.push([digit,0x9e666c]);
    toes.push([ellipsoid(.002,.0025,.005,x*1.58,.003,z+(z<0?-1:1)*len*.45,6,4),0x574954]);
  }
  const wings = [-1, 1].map(sign => {
    const outline = [[0,.053],[.075,.070],[.150,.066],[.221,.030],[.273,-.017],
      [.284,-.058],[.257,-.081],[.206,-.102],[.144,-.116],[.085,-.106],[.034,-.078],[0,-.058]];
    const outlineShape = new T.Shape(outline.map(([x,z]) => new T.Vector2(x,-z)));
    const pieces = [[new T.ShapeGeometry(outlineShape).rotateX(-Math.PI/2),plumage]];
    for (let f = 0; f < 10; f++) {
      const u = f / 9;
      const tip = [.073+.202*Math.sin(u*1.37),-.002,-.089-.022*Math.sin(u*3)+.052*u**3];
      const root = [.034+.172*u,.008,.021+.035*Math.sin(u*Math.PI)];
      pieces.push([feather(root,tip,.019-u*.008,.010+u*.004),[0x606775,0x717888,0x535d70][f%3]]);
    }
    for (const [offset, tone] of [[-.012,0x383e4f],[-.060,0x3f4655]]) {
      const band = new T.Shape([[.043,offset+.019],[.127,offset+.007],[.207,offset-.007],
        [.220,offset-.023],[.143,offset-.022],[.064,offset-.012]].map(([x,z])=>new T.Vector2(x,-z)));
      pieces.push([new T.ShapeGeometry(band).rotateX(-Math.PI/2).translate(0,.021,0),tone]);
    }
    const geometry = join(pieces);
    if (sign < 0) {
      geometry.scale(-1, 1, 1);
      for (const { array } of Object.values(geometry.attributes)) {
        for (let i = 0; i < array.length; i += 9) for (let a = 0; a < 3; a++) {
          const first = array[i + a];
          array[i + a] = array[i + 6 + a];
          array[i + 6 + a] = first;
        }
      }
    }
    return geometry;
  });
  return { body: join(body), head: join(head), feet: join(toes), wings };
}

// Mapa de normais linear a partir de altura suavizada e amostragem Sobel periódica.
// Fluxo de materiais do OpenGame, aplicado sem substituir a textura de cor do cenário.
const MIRA_NORMAL_CACHE = new WeakMap();
function MIRA_SURFACE_NORMAL(T, source) {
  if (MIRA_NORMAL_CACHE.has(source)) return MIRA_NORMAL_CACHE.get(source);
  const image = source.image;
  if (!image || !image.width || !image.height) return null;

  const canvas = document.createElement('canvas');
  const size = value => Math.min(128, 2 ** Math.floor(Math.log2(value)));
  const width = canvas.width = size(image.width), height = canvas.height = size(image.height);
  const ctx = canvas.getContext('2d', { willReadFrequently: true });
  ctx.drawImage(image, 0, 0, width, height);
  const pixels = ctx.getImageData(0, 0, width, height), rgba = pixels.data;
  const values = new Float32Array(width * height), smooth = new Float32Array(values.length);
  const wrapS = source.wrapS === T.RepeatWrapping, wrapT = source.wrapT === T.RepeatWrapping;
  const coord = (position, length, wrap) => wrap ? (position + length) % length : Math.max(0, Math.min(length - 1, position));
  const at = (data, x, y) => data[coord(y, height, wrapT) * width + coord(x, width, wrapS)];
  for (let i = 0; i < values.length; i++) {
    const j = i * 4;
    values[i] = (rgba[j] * 0.2126 + rgba[j + 1] * 0.7152 + rgba[j + 2] * 0.0722) / 255;
  }
  for (let y = 0; y < height; y++) for (let x = 0; x < width; x++) {
    smooth[y * width + x] = (4 * at(values, x, y) + at(values, x - 1, y) + at(values, x + 1, y)
      + at(values, x, y - 1) + at(values, x, y + 1)) / 8;
  }
  for (let y = 0; y < height; y++) for (let x = 0; x < width; x++) {
    const tl = at(smooth, x - 1, y - 1), t = at(smooth, x, y - 1), tr = at(smooth, x + 1, y - 1);
    const l = at(smooth, x - 1, y), r = at(smooth, x + 1, y);
    const bl = at(smooth, x - 1, y + 1), b = at(smooth, x, y + 1), br = at(smooth, x + 1, y + 1);
    const dx = (tl + 2 * l + bl - tr - 2 * r - br) * 0.56;
    const dy = (bl + 2 * b + br - tl - 2 * t - tr) * 0.56;
    const inv = 1 / Math.hypot(dx, dy, 1), p = (y * width + x) * 4;
    rgba[p] = (dx * inv * 0.5 + 0.5) * 255;
    rgba[p + 1] = (dy * inv * 0.5 + 0.5) * 255;
    rgba[p + 2] = (inv * 0.5 + 0.5) * 255;
    rgba[p + 3] = 255;
  }
  ctx.putImageData(pixels, 0, 0);
  const texture = new T.CanvasTexture(canvas);
  texture.encoding = T.LinearEncoding;
  texture.anisotropy = source.anisotropy;
  texture.wrapS = source.wrapS; texture.wrapT = source.wrapT;
  texture.repeat.copy(source.repeat); texture.offset.copy(source.offset); texture.center.copy(source.center);
  texture.rotation = source.rotation;
  MIRA_NORMAL_CACHE.set(source, texture);
  return texture;
}

// Chanfro de um segmento para as peças repetidas que não precisam do perfil mais denso de rbox.
function MIRA_BEVELED_PANEL(T, w, h, d, corner) {
  const x = w / 2, y = h / 2, r = Math.min(corner, x * 0.5, y * 0.5), shape = new T.Shape();
  const outline = [[-x + r, -y], [x - r, -y], [x, -y + r], [x, y - r],
    [x - r, y], [-x + r, y], [-x, y - r], [-x, -y + r]];
  shape.moveTo(...outline[0]);
  for (const point of outline.slice(1)) shape.lineTo(...point);
  shape.closePath();
  const bevel = Math.min(corner / 2, d / 4);
  return new T.ExtrudeGeometry(shape, {
    depth: d - bevel * 2, bevelThickness: bevel, bevelSize: bevel,
    bevelEnabled: true, bevelSegments: 1, curveSegments: 1,
  }).center();
}

// Uma folha de rótulos para toda a prateleira. A malha acompanha o vidro
// e mantém uma única chamada de desenho por grupo, inclusive na aproximação.
function MIRA_BOTTLE_LABELS(T, canvasTex, labels) {
  const texture = canvasTex(512, 128, (ctx, width, height) => {
    const designs = [
      ['#e9d3a4', '#5a2c29', 'AURORA', 'RESERVA'],
      ['#ece4d3', '#254d48', 'ESTUÁRIO', 'SECO'],
      ['#dbc8a8', '#2b354c', 'MARÉ ALTA', 'ESPECIAL'],
      ['#e2bb7b', '#532f1f', 'ESTAÇÃO', 'LOTE 04'],
    ];
    const tile = width / designs.length;
    designs.forEach(([paper, ink, title, edition], i) => {
      ctx.save();
      ctx.translate(i * tile, 0);
      ctx.fillStyle = paper;
      ctx.fillRect(0, 0, tile, height);
      ctx.strokeStyle = ink;
      ctx.lineWidth = 2;
      ctx.strokeRect(10, 9, tile - 20, height - 18);
      ctx.lineWidth = 1;
      ctx.strokeRect(14, 13, tile - 28, height - 26);
      ctx.fillStyle = ink;
      ctx.textAlign = 'center';
      ctx.font = '22px serif';
      ctx.fillText('◆', tile / 2, 43);
      ctx.font = 'bold 17px serif';
      ctx.fillText(title, tile / 2, 69, tile - 30);
      ctx.fillRect(29, 77, tile - 58, 1);
      ctx.font = '12px sans-serif';
      ctx.fillText(edition, tile / 2, 96);
      ctx.restore();
    });
  });
  const position = [], normal = [], uv = [], index = [];
  for (const { x, y, z, radius, height, design, yaw = 0 } of labels) {
    const start = position.length / 3;
    for (let i = 0; i <= 8; i++) {
      const u = i / 8;
      const angle = yaw + (u - .5) * 1.85;
      const sin = Math.sin(angle), cos = Math.cos(angle);
      for (let row = 0; row < 2; row++) {
        position.push(x + sin * radius, y + row * height, z + cos * radius);
        normal.push(sin, 0, cos);
        uv.push((design + .018 + u * .964) / 4, .025 + row * .95);
      }
      if (i < 8) {
        const a = start + i * 2;
        index.push(a, a + 2, a + 1, a + 2, a + 3, a + 1);
      }
    }
  }
  const geo = new T.BufferGeometry();
  geo.setAttribute('position', new T.Float32BufferAttribute(position, 3));
  geo.setAttribute('normal', new T.Float32BufferAttribute(normal, 3));
  geo.setAttribute('uv', new T.Float32BufferAttribute(uv, 2));
  geo.setIndex(index);
  const mesh = new T.Mesh(geo, new T.MeshStandardMaterial({
    map: texture, roughness: .83, metalness: 0, envMapIntensity: .3,
  }));
  mesh.name = 'Rótulos impressos sobre o vidro';
  mesh.userData.noCol = true;
  return mesh;
}

// Debrum contínuo em um plano horizontal, com cantos que acompanham o assento.
function MIRA_UPHOLSTERY_PIPING(T, width, depth, radius, thickness = .006) {
  const shape = new T.Shape();
  const hole = new T.Path();
  const trace = (path, w, d, r) => {
    const x = w / 2, z = d / 2;
    path.moveTo(-x + r, -z);
    path.lineTo(x - r, -z);
    path.quadraticCurveTo(x, -z, x, -z + r);
    path.lineTo(x, z - r);
    path.quadraticCurveTo(x, z, x - r, z);
    path.lineTo(-x + r, z);
    path.quadraticCurveTo(-x, z, -x, z - r);
    path.lineTo(-x, -z + r);
    path.quadraticCurveTo(-x, -z, -x + r, -z);
    path.closePath();
  };
  trace(shape, width, depth, radius);
  trace(hole, width - 2 * thickness, depth - 2 * thickness, radius - thickness);
  shape.holes.push(hole);
  return new T.ShapeGeometry(shape, 4).rotateX(-Math.PI / 2);
}

// Medidas em metros. A mesma vassoura aparece no carrinho e na mão do gari.
function MIRA_VASSOURA(T) {
  const parts = [], add = (name, geometry, color, roughness = .81) =>
    parts.push({ name, geometry, color, roughness });
  const shaft = new T.LatheGeometry([[0,.147],[.012,.147],[.013,.22],[.011,1.35],[.010,1.43],[.008,1.454],[0,1.455]]
    .map(([r,y])=>new T.Vector2(r,y)), 10);
  add('Cabo torneado', shaft, 0xae7746);
  add('Sapato que prende as cerdas', MIRA_BEVELED_PANEL(T,.279,.039,.087,.014).translate(0,.137,0), 0x5d4b34);
  add('Abraçadeira do cabo', new T.CylinderGeometry(.018,.023,.081,10).translate(0,.187,0), 0x607274, .54);
  add('Ponteira de empunhadura', new T.CylinderGeometry(.014,.014,.110,10).translate(0,1.390,0), 0x525a42);
  const positions = [[],[],[]], indices = [[],[],[]];
  const angleStep = 2 * Math.PI / 3;
  for (let row=0;row<4;row++) for (let i=0;i<23;i++) {
    const x=(i-11)*.0105+(row%2?.0025:0), z=(row-1.5)*.013, phase=i*1.71+row*2.77;
    const shade=(i*2+row)%positions.length, pos=positions[shade], faces=indices[shade], base=pos.length/3;
    const reach=.008+.016*(.5+.5*Math.sin(phase));
    for (let j=0;j<4;j++) {
      const v=j/3, spread=1+.26*v*v;
      const px=x*spread+.006*v*v*Math.sin(phase),pz=z*(1+.37*v)+.004*v*v*Math.cos(phase);
      const py=.126*(1-v)+reach*v;
      const r=.0038*(1-.55*v);
      for(let k=0;k<3;k++) pos.push(px+Math.cos(k*angleStep)*r,py,pz+Math.sin(k*angleStep)*r);
    }
    for(let j=0;j<3;j++) for(let k=0;k<3;k++){
      const a=base+j*3+k,b=base+j*3+(k+1)%3;
      faces.push(a,b,b+3,a,b+3,a+3);
    }
    faces.push(base,base+2,base+1,base+9,base+10,base+11);
  }
  for(const [i,pos] of positions.entries()){
    const g=new T.BufferGeometry();
    g.setAttribute('position',new T.Float32BufferAttribute(pos,3));g.setIndex(indices[i]);g.computeVertexNormals();
    add('Cerdas abertas '+(i+1),g,[0xbda66c,0x9a8050,0x77664a][i],.92);
  }
  return parts;
}

// Superfícies de luz e sombra rente ao piso, com penumbra linear e contorno recortado.
function MIRA_GROUND_EFFECTS(T, canvasTex) {
  const footprint = new T.CircleGeometry(0.5, 36).rotateX(-Math.PI / 2);
  const mask = (shade) => {
    const map = canvasTex(128, 128, (ctx, w, h) => {
      const image = ctx.createImageData(w, h);
      const ink = shade ? 0 : 255;
      for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
        const u = (x + 0.5) / w * 2 - 1, v = (y + 0.5) / h * 2 - 1;
        const r = Math.hypot(u, v), a = Math.atan2(v, u);
        // A borda cai a zero antes do contorno, mesmo quando a projeção é alongada.
        const edge = 1 - T.MathUtils.smoothstep(r, 0.73, 0.985);
        const radius = r * (1 + (shade ? 0.06 : 0.08) * Math.cos(2 * a + 0.9) * r +
          (shade ? 0.015 : 0.034) * Math.sin(4 * a - 0.7) * r);
        const core = Math.exp(-(shade ? 7.8 : 10.2) * radius * radius);
        const scatter = Math.exp(-(shade ? 2.6 : 3.36) * radius * radius);
        const alpha = shade ? 0.36 * core + 0.39 * scatter : 0.56 * core + 0.43 * scatter;
        const i = (y * w + x) * 4;
        image.data[i] = image.data[i + 1] = image.data[i + 2] = ink;
        image.data[i + 3] = 255 * alpha * edge;
      }
      ctx.putImageData(image, 0, 0);
    });
    map.encoding = T.LinearEncoding;
    return map;
  };
  const lightMap = mask(false), shadowMap = mask(true);
  const shadowMaterial = opacity => new T.MeshBasicMaterial({
    map: shadowMap, transparent: true, depthWrite: false, opacity, toneMapped: false
  });
  const decal = (name, material, sx, sz, x, y, z, renderOrder, parent) => {
    const mesh = new T.Mesh(footprint, material);
    mesh.name = name;
    mesh.position.set(x, y, z);
    mesh.scale.set(sx, 1, sz);
    mesh.renderOrder = renderOrder;
    parent.add(mesh);
    return mesh;
  };
  return {
    footprint, shadowMaterial,
    light(x, z, r, color, energy, y, parent) {
      const material = new T.MeshBasicMaterial({
        map: lightMap, color: new T.Color(color).multiplyScalar(energy), transparent: true,
        blending: T.AdditiveBlending, depthWrite: false, toneMapped: false
      });
      return decal('Projeção de luz no piso', material, r * 2, r * 2, x, y, z, 2, parent);
    },
    shadow(x, z, sx, sz, opacity, parent) {
      return decal('Sombra de contato no piso', shadowMaterial(opacity), sx, sz, x, 0.014, z, 1, parent);
    }
  };
}

function MIRA_KIT(T, root, seed) {
  const K = { T, root, cols: [], slots: [], lights: [], ticks: [], fx: [], tells: {}, occ: [] };

  // ---------------------------------------------------------------- aleatório determinístico
  K.rng = (a) => function () { a |= 0; a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
  const R = K.r = K.rng(seed || 1234);
  K.pick = (a, r = R) => a[Math.floor(r() * a.length)];
  K.range = (a, b, r = R) => a + (b - a) * r();

  // ---------------------------------------------------------------- materiais
  const MATS = new Map();
  K.mat = (color, o = {}) => {
    const key = color + JSON.stringify(o);
    if (!MATS.has(key)) MATS.set(key, new T.MeshStandardMaterial(Object.assign({ color, roughness: 0.75, metalness: 0.05, envMapIntensity: 0.3 }, o)));
    return MATS.get(key);
  };
  K.glow = (color, k = 1) => new T.MeshBasicMaterial({ color: new T.Color(color).multiplyScalar(k), toneMapped: false });
  K.metal = (color, rough = 0.3) => K.mat(color, { metalness: 0.85, roughness: rough });
  K.gold = K.metal(0xd9a441, 0.28); K.silver = K.metal(0xc9ced6, 0.25); K.brass = K.metal(0xb8893a, 0.35); K.iron = K.metal(0x2a2a2e, 0.55);
  K.glass = new T.MeshStandardMaterial({ color: 0xe8f2ff, roughness: 0.05, metalness: 0, transparent: true, opacity: 0.4, envMapIntensity: 1.2 });
  K.vcol = (o = {}) => new T.MeshStandardMaterial(Object.assign({ vertexColors: true, roughness: 0.7, envMapIntensity: 0.4 }, o));

  // ---------------------------------------------------------------- texturas em canvas
  K.canvasTex = (w, h, draw, rep) => {
    const c = document.createElement('canvas'); c.width = w; c.height = h; draw(c.getContext('2d', { willReadFrequently: true }), w, h);
    const t = new T.CanvasTexture(c); t.encoding = T.sRGBEncoding; t.anisotropy = Math.max(4, T.Texture.DEFAULT_ANISOTROPY);
    if (rep) { t.wrapS = t.wrapT = T.RepeatWrapping; t.repeat.set(rep[0], rep[1]); }
    return t;
  };
  K.grain = (g, w, h, amt) => { const id = g.getImageData(0, 0, w, h), d = id.data; for (let i = 0; i < d.length; i += 4) { const n = (R() - 0.5) * amt; d[i] += n; d[i + 1] += n; d[i + 2] += n; } g.putImageData(id, 0, 0); };
  K.texMat = (tex, { relief = 0, ...options } = {}) => {
    const m = new T.MeshStandardMaterial(Object.assign({ map: tex, roughness: 0.75, metalness: 0.02, envMapIntensity: 0.3 }, options));
    if (relief && !m.normalMap) {
      m.normalMap = MIRA_SURFACE_NORMAL(T, tex);
      m.normalScale.setScalar(relief);
    }
    return m;
  };
  const radialTex = K.canvasTex(128, 128, (g) => { const gr = g.createRadialGradient(64, 64, 0, 64, 64, 64); gr.addColorStop(0, 'rgba(255,255,255,1)'); gr.addColorStop(0.35, 'rgba(255,255,255,.5)'); gr.addColorStop(0.7, 'rgba(255,255,255,.12)'); gr.addColorStop(1, 'rgba(255,255,255,0)'); g.fillStyle = gr; g.fillRect(0, 0, 128, 128); });
  radialTex.encoding = T.LinearEncoding;
  K.radialTex = radialTex;
  // letreiro / placa: texto desenhado num canvas; neon=true brilha (bloom)
  K.signTex = (text, o = {}) => K.canvasTex(o.w || 512, o.h || 128, (g, w, h) => {
    g.fillStyle = o.bg || 'rgba(0,0,0,0)'; g.fillRect(0, 0, w, h);
    g.font = `${o.weight || 700} ${o.size || 80}px ${o.font || 'Georgia, serif'}`; g.textAlign = 'center'; g.textBaseline = 'middle';
    if (o.neon) { g.shadowColor = o.color || '#fff'; g.shadowBlur = 18; }
    g.fillStyle = o.color || '#f3ecdc'; g.fillText(text, w / 2, h / 2 + (o.dy || 0));
  });
  K.sign = (text, w, h, x, y, z, o = {}) => {
    const tex = K.signTex(text, o); const m = o.neon ? new T.MeshBasicMaterial({ map: tex, transparent: true, toneMapped: false, color: new T.Color(0xffffff).multiplyScalar(o.k || 2.2), depthWrite: false })
      : new T.MeshStandardMaterial({ map: tex, transparent: !o.bg, roughness: 0.6 });
    const me = new T.Mesh(new T.PlaneGeometry(w, h), m); me.position.set(x, y, z); if (o.ry) me.rotation.y = o.ry; (o.parent || root).add(me); return me;
  };

  // ---------------------------------------------------------------- geometria
  K.add = (geo, m, x = 0, y = 0, z = 0, o = {}) => {
    if (o.mutable) geo = geo.clone();
    const mesh = new T.Mesh(geo, m); mesh.position.set(x, y, z);
    mesh.castShadow = o.cast !== false; mesh.receiveShadow = o.recv !== false;
    if (o.ry) mesh.rotation.y = o.ry; if (o.rx) mesh.rotation.x = o.rx; if (o.rz) mesh.rotation.z = o.rz;
    if (o.s) { if (Array.isArray(o.s)) mesh.scale.set(o.s[0], o.s[1], o.s[2]); else mesh.scale.setScalar(o.s); }
    (o.parent || root).add(mesh);
    if (o.occ) K.occ.push(mesh);
    return mesh;
  };
  const primitiveGeometries = new Map();
  const primitive = (kind, args, create) => { const key = kind + ':' + args.join(','); if (!primitiveGeometries.has(key)) primitiveGeometries.set(key, create()); return primitiveGeometries.get(key); };
  // Clone before vertex edits; cached primitives are shared only while immutable.
  K.mutable = mesh => { if (!mesh.userData.uniqueGeometry) { mesh.geometry = mesh.geometry.clone(); mesh.userData.uniqueGeometry = true; } return mesh; };
  K.box = (w, h, d, m, x, y, z, o) => K.add(primitive('box', [w, h, d], () => new T.BoxGeometry(w, h, d)), m, x, y, z, o);
  K.cyl = (rt, rb, h, m, x, y, z, o, seg = 12) => K.add(primitive('cylinder', [rt, rb, h, seg], () => new T.CylinderGeometry(rt, rb, h, seg)), m, x, y, z, o);
  K.sphere = (r, m, x, y, z, o, ws = 12, hs = 8) => K.add(primitive('sphere', [r, ws, hs], () => new T.SphereGeometry(r, ws, hs)), m, x, y, z, o);
  K.cone = (r, h, m, x, y, z, o, seg = 12) => K.add(primitive('cone', [r, h, seg], () => new T.ConeGeometry(r, h, seg)), m, x, y, z, o);
  K.torus = (r, t, m, x, y, z, o, rs = 8, ts = 24) => K.add(new T.TorusGeometry(r, t, rs, ts), m, x, y, z, o);
  K.group = (x = 0, y = 0, z = 0, ry = 0, parent = root) => { const g = new T.Group(); g.position.set(x, y, z); g.rotation.y = ry; parent.add(g); return g; };
  // caixa com cantos arredondados (estofados, tampos)
  K.rbox = (w, h, d, r) => { const s = new T.Shape(); const x = -w / 2, y = -h / 2; s.moveTo(x + r, y); s.lineTo(x + w - r, y); s.quadraticCurveTo(x + w, y, x + w, y + r); s.lineTo(x + w, y + h - r); s.quadraticCurveTo(x + w, y + h, x + w - r, y + h); s.lineTo(x + r, y + h); s.quadraticCurveTo(x, y + h, x, y + h - r); s.lineTo(x, y + r); s.quadraticCurveTo(x, y, x + r, y); const g = new T.ExtrudeGeometry(s, { depth: d - 2 * Math.min(r, d / 3), bevelEnabled: true, bevelThickness: Math.min(r, d / 3), bevelSize: Math.min(r, d / 3) * 0.9, bevelSegments: 2, curveSegments: 4 }); g.center(); return g; };
  // perfil girado (vasos, balaústres, garrafas, colunas): pts = [[raio, y], ...]
  K.lathe = (pts, m, x, y, z, o, seg = 16) => K.add(new T.LatheGeometry(pts.map(p => new T.Vector2(p[0], p[1])), seg), m, x, y, z, o);
  // muitas cópias da mesma peça num só draw call: list = [[x,y,z,ry,s], ...]
  K.inst = (geo, m, list, o = {}) => {
    const im = new T.InstancedMesh(geo, m, list.length); const d = new T.Object3D();
    list.forEach((p, i) => { d.position.set(p[0], p[1], p[2]); d.rotation.set(p[5] || 0, p[3] || 0, p[6] || 0); const s = p[4] == null ? 1 : p[4]; if (Array.isArray(s)) d.scale.set(s[0], s[1], s[2]); else d.scale.setScalar(s); d.updateMatrix(); im.setMatrixAt(i, d.matrix); });
    im.castShadow = o.cast !== false; im.receiveShadow = true; (o.parent || root).add(im); return im;
  };
  // une geometrias com cor por vértice num mesh só: parts = [[geo, cor], ...] (geo já posicionada)
  K.juntar = (parts) => {
    let n = 0; const ps = parts.map(([g, c]) => { const gg = g.index ? g.toNonIndexed() : g; n += gg.attributes.position.count; return [gg, c]; });
    const pos = new Float32Array(n * 3), nor = new Float32Array(n * 3), col = new Float32Array(n * 3); let k = 0;
    for (const [g, c] of ps) { const cc = new T.Color(c); pos.set(g.attributes.position.array, k * 3); nor.set(g.attributes.normal.array, k * 3); for (let i = 0; i < g.attributes.position.count; i++) { col[(k + i) * 3] = cc.r; col[(k + i) * 3 + 1] = cc.g; col[(k + i) * 3 + 2] = cc.b; } k += g.attributes.position.count; }
    const out = new T.BufferGeometry(); out.setAttribute('position', new T.BufferAttribute(pos, 3)); out.setAttribute('normal', new T.BufferAttribute(nor, 3)); out.setAttribute('color', new T.BufferAttribute(col, 3));
    return out;
  };
  K.merge = (parts, m, o = {}) => K.add(K.juntar(parts), m || K.vcol(), 0, 0, 0, o);
  // normais lisas de elipsoide (sx, sy, sz) numa esfera deformada não indexada: copa de folhas sem facetas de pedra preciosa
  K.normaisLisas = (g, sx = 1, sy = 1, sz = 1) => { const q = g.attributes.position, n = new Float32Array(q.count * 3), v = new T.Vector3(); for (let i = 0; i < q.count; i++) { v.set(q.getX(i) / (sx * sx), q.getY(i) / (sy * sy), q.getZ(i) / (sz * sz)).normalize(); n[i * 3] = v.x; n[i * 3 + 1] = v.y; n[i * 3 + 2] = v.z; } g.setAttribute('normal', new T.BufferAttribute(n, 3)); return g; };
  K.at = (geo, x, y, z, ry = 0, rx = 0, rz = 0) => { geo.rotateX(rx); geo.rotateZ(rz); geo.rotateY(ry); geo.translate(x, y, z); return geo; };

  // ---------------------------------------------------------------- luz e brilho
  K.plight = (x, y, z, c, i, d, o = {}) => { const p = new T.PointLight(c, i, d, 2); p.position.set(x, y, z); (o.parent || root).add(p); K.lights.push(p); return p; };
  K.spot = (x, y, z, tx, ty, tz, c, i, d, ang = 0.5, o = {}) => { const s = new T.SpotLight(c, i, d, ang, 0.5, 2); s.position.set(x, y, z); s.target.position.set(tx, ty, tz); (o.parent || root).add(s); (o.parent || root).add(s.target); K.lights.push(s); return s; };
  const groundEffects = MIRA_GROUND_EFFECTS(T, K.canvasTex);
  K.pool = (x, z, r, color, k, y = 0.022, parent = root) => groundEffects.light(x, z, r, color, k, y, parent);
  // brilho do ambiente (reflexo da sala neutra) em todo o cenário: abaixo de 1 a sombra pega a cor do céu e do chão (hemi)
  // em vez de um cinza claro por igual. Chamar no fim do build, depois de criados os materiais.
  K.reflexo = (k) => { const vistos = new Set(); root.traverse(o => (Array.isArray(o.material) ? o.material : [o.material]).forEach(m => { if (m && m.envMapIntensity !== undefined && !vistos.has(m)) { vistos.add(m); m.envMapIntensity *= k; } })); };
  // luzes quentes vivas: vela, lampião e fogueira oscilam um pouco, cada uma no seu ritmo. Multiplica a intensidade que estiver
  // valendo, então quem acende ou apaga uma luz por conta própria (missões, ciclos) continua mandando nela. Chamar no fim do build.
  K.tremular = (o = {}) => {
    const amp = o.amp ?? 0.1, ls = K.lights.filter(l => l.isPointLight && l.color.r > l.color.b * 1.4 && (!o.filtro || o.filtro(l))).map(l => ({ l, f: 1, ph: R() * 50, sp: 0.8 + R() * 0.6 }));
    K.tick((dt, t) => { for (const q of ls) { const f = 1 + amp * (Math.sin(t * 7.3 * q.sp + q.ph) * 0.5 + Math.sin(t * 13.1 * q.sp + q.ph * 1.7) * 0.3 + Math.sin(t * 2.1 + q.ph) * 0.2); q.l.intensity *= f / q.f; q.f = f; } });
  };
  let opticalHalo;
  K.halo = (x, y, z, r, color, k, parent = root) => {
    if (!opticalHalo) {
      opticalHalo = K.canvasTex(128,128,(ctx,w,h) => {
        const glow = ctx.createRadialGradient(w/2,h/2,0,w/2,h/2,w/2);
        for (const [radius,alpha] of [[0,1],[.075,.94],[.18,.73],[.35,.39],[.55,.15],[.66,.10],[.73,.105],[.83,.053],[1,0]]) {
          glow.addColorStop(radius,`rgba(255,255,255,${alpha})`);
        }
        ctx.fillStyle=glow; ctx.fillRect(0,0,w,h);
        const fleck = ctx.createRadialGradient(w*.45,h*.47,0,w*.45,h*.47,w*.12);
        fleck.addColorStop(0,'rgba(255,255,255,.24)'); fleck.addColorStop(1,'rgba(255,255,255,0)');
        ctx.fillStyle=fleck; ctx.fillRect(0,0,w,h);
      });
      opticalHalo.encoding = T.LinearEncoding;
    }
    const halo = new T.Sprite(new T.SpriteMaterial({
      map: opticalHalo, color: new T.Color(color).multiplyScalar(k), transparent: true,
      blending: T.AdditiveBlending, depthWrite: false, toneMapped: false,
    }));
    halo.name = 'Halo de luz difusa';
    halo.position.set(x,y,z); halo.scale.set(r*2,r*2,1);
    parent.add(halo);
    return halo;
  };
  K.blob = (x, z, sx, sz, op = 0.5, parent = root) => groundEffects.shadow(x, z, sx, sz, op, parent);
  // A ponta azul e o corpo quente ficam na mesma malha, inclusive durante a oscilação.
  const flameGeo = new T.LatheGeometry([[0,0],[.31,.14],[.49,.56],[.41,1.08],
    [.27,1.67],[.13,2.15],[0,2.40]].map(p=>new T.Vector2(...p)),9);
  {
    const p=flameGeo.attributes.position;
    const colors=[];
    const soot=new T.Color(0x968fe4), core=new T.Color(0xfff2c6), ember=new T.Color(0xe87c24);
    for(let i=0;i<p.count;i++){
      const y=p.getY(i),u=y/2.40;
      const bend=.43*u*u;
      p.setXYZ(i,p.getX(i)+bend,y,p.getZ(i)*.87-.21*u*u);
      const tone=y<.52?soot.clone().lerp(core,y/.52):core.clone().lerp(ember,Math.pow((y-.52)/1.88,.70));
      colors.push(...tone.toArray());
    }
    flameGeo.setAttribute('color',new T.Float32BufferAttribute(colors,3));
    flameGeo.computeVertexNormals();
  }
  K.flames = [];
  K.flame = (x,y,z,s=.03,color=0xffb040,parent=root) => {
    const material=new T.MeshBasicMaterial({color:new T.Color(color).lerp(new T.Color(0xffffff),.56),
      vertexColors:true,toneMapped:false,transparent:true,depthWrite:false,blending:T.AdditiveBlending});
    const f=new T.Mesh(flameGeo,material);
    f.name='Chama curva com núcleo quente';f.position.set(x,y,z);f.scale.setScalar(s);
    f.userData.s=s;f.userData.noCol=true;parent.add(f);K.flames.push(f);
    return f;
  };
  // Cordão suspenso. Os centros retornados ainda correspondem às lâmpadas instaladas.
  const hangingProfile = (rings,segments) =>
    new T.LatheGeometry(rings.map(([radius,y])=>new T.Vector2(radius,y)),segments);
  let festoonSockets, festoonGlass, festoonFilament;
  class FestoonCurve extends T.Curve {
    constructor(a,b,sag){
      super();
      this.a=a;this.b=b;this.sag=sag;
    }
    getPoint(u,target=new T.Vector3()){
      const {a,b,sag}=this;
      return target.set(a[0]+(b[0]-a[0])*u,a[1]+(b[1]-a[1])*u-Math.sin(u*Math.PI)*sag,
        a[2]+(b[2]-a[2])*u);
    }
  }
  K.bulbs = (a,b,n,sag,color=0xffd08a,k=3.2,parent=root) => {
    const run=K.group(0,0,0,0,parent);
    run.name='Cordão suspenso com soquetes e lâmpadas';
    run.userData.noCol=true;
    const curve=new FestoonCurve(a,b,sag);
    // A curva desenhada e o ponto de fixação usam a mesma parametrização.
    const cableGeo=new T.TubeGeometry(curve,Math.max(n,20),.008,5,false);
    const cable=K.add(cableGeo,K.mat(0x352e2b,{roughness:.88}),0,0,0,{parent:run,cast:false});
    cable.name='Cabo encapado em curva';cable.renderOrder=1;

    festoonSockets ||= hangingProfile([[0,-.039],[.019,-.039],[.021,-.035],[.022,-.031],
      [.020,-.027],[.020,-.014],[.016,-.010],[.012,-.008],[.012,.008],[0,.008]],8);
    festoonGlass ||= hangingProfile([[0,-.101],[.020,-.098],[.035,-.084],[.039,-.067],
      [.035,-.050],[.025,-.038],[.016,-.031],[0,-.031]],10).translate(0,.05,0);
    festoonFilament ||= hangingProfile([[0,-.045],[.004,-.044],[.006,-.015],[.004,-.004],[0,-.003]],6);
    const mounts=[],lamps=[],cores=[];
    for(let i=1;i<n;i++){
      const p=curve.getPoint(i/n);
      mounts.push(p.toArray());
      lamps.push([p.x,p.y-.05,p.z]);
      cores.push([p.x,p.y-.033,p.z]);
    }

    const fit={parent:run,cast:false};
    const socket=K.inst(festoonSockets,K.mat(0x66503e,{metalness:.38,roughness:.65}),mounts,fit);
    socket.name='Soquetes torneados';
    const bulbs=K.inst(festoonGlass,K.mat(color,{emissive:color,emissiveIntensity:k*.59,
      roughness:.31,metalness:.03,opacity:.48,transparent:true,depthWrite:false}),lamps,fit);
    bulbs.name='Globos de vidro fosco';
    const core=K.inst(festoonFilament,new T.MeshBasicMaterial({color:new T.Color(color).lerp(new T.Color(0xfff5cf),.73),
      opacity:.76,transparent:true,depthWrite:false,blending:T.AdditiveBlending,toneMapped:false}),cores,fit);
    core.name='Filamentos internos';
    for(const o of [cable,socket,bulbs,core]){
      o.receiveShadow=false;o.userData.noCol=true;o.raycast=()=>{};
    }
    return lamps;
  };

  // ---------------------------------------------------------------- jogo: colisão, vagas, missões
  // caixa bloqueada no nível lv (x0 < x1, z0 < z1)
  K.col = (x0, z0, x1, z1, lv = 0) => K.cols.push({ x0: Math.min(x0, x1), z0: Math.min(z0, z1), x1: Math.max(x0, x1), z1: Math.max(z0, z1), lv });
  K.colR = (x, z, r, lv = 0) => K.col(x - r, z - r, x + r, z + r, lv);
  // vaga onde convidados ficam: tipos do jogo = talk, dance, bar, view, sit, lie, piano, yoga, cards, tub, bean, chess, selfie, slot
  K.slot = (x, z, fx, fz, type = 'talk', lv = 0, hy) => K.slots.push({ x, z, rot: Math.atan2(fx - x, fz - z), type, lv, hy });
  K.ringSlots = (cx, cz, n, r, type = 'talk', lv = 0, a0 = 0.4) => { for (let i = 0; i < n; i++) { const a = a0 + i * Math.PI * 2 / n; K.slot(cx + Math.cos(a) * r, cz + Math.sin(a) * r, cx, cz, type, lv); } };
  // efeito visível ("tell") de uma missão: tell(live) aplica a mudança (live=true anima), reset() desfaz
  K.tell = (k, tell, reset) => { K.tells[k] = { tell, reset }; };
  // anima algo por d segundos: fn(ease, u, t)
  K.anim = (d, fn) => K.fx.push({ d, t: 0, fn });
  K.tick = (fn) => K.ticks.push(fn);
  // Only opt-in ambient particles may skip decorative updates; mission ticks and tells keep their cadence.
  K.decorTick = (fn, object) => { let pending = 0; K.tick((dt, t) => { pending += dt; const step = object.userData.decorInterval || 0; if (pending + 1e-6 < step) return; fn(pending, t); pending = 0; }); };
  K.update = (dt, t) => {
    for (let i = K.fx.length - 1; i >= 0; i--) { const f = K.fx[i]; f.t += dt; const u = Math.min(1, f.t / f.d); f.fn(u * u * (3 - 2 * u), u, f.t); if (u >= 1) K.fx.splice(i, 1); }
    K.flames.forEach((f, i) => { const k = f.userData.s * (0.85 + Math.sin(t * 11 + i * 1.7) * 0.08 + Math.sin(t * 23 + i) * 0.06); f.scale.set(k, k * 1.2, k); });
    for (const fn of K.ticks) fn(dt, t);
  };

  // ---------------------------------------------------------------- mobília pronta (para dar densidade rápido)
  const M = K.M = {
    linen: K.mat(0xf3eee2, { roughness: 0.9 }), walnut: K.mat(0x5a3a22, { roughness: 0.55 }), oak: K.mat(0x9a7448, { roughness: 0.6 }),
    black: K.mat(0x16161a, { roughness: 0.4 }), white: K.mat(0xf2efe8, { roughness: 0.5 }), stone: K.mat(0xd8d0c0, { roughness: 0.85 }),
    leaf: K.mat(0x3f6b34, { roughness: 0.8 }), leaf2: K.mat(0x5b8a3c, { roughness: 0.8 }), soil: K.mat(0x3a2a1c, { roughness: 1 }),
    terracotta: K.mat(0xb5603a, { roughness: 0.85 }), candle: K.mat(0xf6efe0, { roughness: 0.6 }),
  };
  // Os perfis girados mantêm os objetos reconhecíveis de longe. As peças repetidas usam
  // a mesma geometria dentro do cenário para limitar uploads e memória.
  const revolve = (profile, segments) => new T.LatheGeometry(
    profile.map(([radius, height]) => new T.Vector2(radius, height)), segments);
  let glassStem, glassBowl, aperitif, tableVase, tablePetals, tableWax, cupHolder, sofaFoot, chairSeat, chairBack, chairPiping, chairFerrule;
  // Mesa redonda com tampo boleado, cortina plissada e louça apoiada no tampo.
  K.table = (x,z,o={}) => {
    const r=o.r||.55,h=o.h||.76,g=K.group(x,o.y||0,z,0,o.parent);
    g.name='Mesa redonda arrumada';
    const topRadius=o.topRadius??r;
    const fit={parent:g,cast:false};
    const top=revolve([[0,-.020],[topRadius*.976,-.020],[topRadius,-.012],
      [topRadius,.007],[topRadius*.983,.016],[topRadius*.963,.020],[0,.020]],24);
    K.add(top,o.top||M.linen,0,h,0,{parent:g}).name='Tampo boleado';
    if(o.cloth!==false){
      const cloth=revolve([[r+.12,0],[r+.115,h*.09],[r+.046,h*.67],
        [Math.max(r,topRadius)*.997,h-.042],[topRadius*.967,h-.014]],32);
      const pos=cloth.attributes.position;
      for(let i=0;i<pos.count;i++){
        const px=pos.getX(i),py=pos.getY(i),pz=pos.getZ(i);
        const pleat=1+.028*(1-py/h)*Math.cos(8*Math.atan2(px,pz));
        pos.setXYZ(i,px*pleat,py,pz*pleat);
      }
      cloth.computeVertexNormals();
      K.add(cloth,o.cloth||M.linen,0,0,0,{parent:g}).name='Toalha com dobras';
    }else{
      const leg=revolve([[0,0],[.13,0],[.12,.028],[.047,.065],[.041,h*.73],
        [.057,h-.04],[0,h-.025]],10);
      K.add(leg,o.leg||M.walnut,0,0,0,{parent:g}).name='Pedestal torneado';
    }
    if(o.candle!==false){
      tableWax ||= revolve([[0,.009],[.022,.009],[.024,.126],[.023,.139],[.019,.144],
        [.014,.140],[.008,.132],[0,.132]],10);
      cupHolder ||= revolve([[0,0],[.037,0],[.039,.004],[.039,.026],[.035,.032],
        [.030,.031],[.029,.014],[0,.010]],12);
      K.add(cupHolder,K.metal(0xa07648,.49),.10,h+.020,0,fit).name='Castiçal torneado';
      K.add(tableWax,M.candle,.10,h+.020,0,fit).name='Vela com poço de cera';
      K.cyl(.0018,.0021,.012,K.mat(0x2c221e),.1,h+.157,0,fit,6).name='Pavio da vela';
      K.flame(.1,h+.158,0,.016,0xffb040,g);
    }
    if(o.flower){
      tableVase ||= revolve([[0,0],[.036,0],[.040,.012],[.041,.035],[.029,.082],[.041,.112],
        [.048,.116],[.048,.122],[.042,.124],[.036,.119],[.029,.108],[.023,.067],[0,.016]],14);
      K.add(tableVase,K.mat(0x69a49a,{metalness:.14,roughness:.29}),-.08,h+.020,.05,fit)
        .name='Vaso esmaltado com boca aberta';
      if(!tablePetals){
        const pieces=[];
        for(let whorl=0;whorl<2;whorl++)for(let i=0;i<6;i++){
          const a=i*Math.PI/3+whorl*.4,radius=whorl?.011:.015;
          const petal=new T.SphereGeometry(1,6,4)
            .scale(.011-whorl*.002,.005,.016-whorl*.005)
            .rotateX(-.30-whorl*.31).translate(0,.005+whorl*.006,radius).rotateY(a);
          pieces.push([petal,whorl?0xf3c2ac:0xfff0dd]);
        }
        // O material final escolhe a cor da flor na mesa.
        tablePetals=K.juntar(pieces);
      }
      const stems=[],flowers=[],seeds=[];
      for(let i=0;i<5;i++){
        const angle=i*1.3,reach=.041,high=.161+(i%2)*.028;
        const dx=Math.cos(angle)*reach,dz=Math.sin(angle)*reach;
        const path=new T.CatmullRomCurve3([new T.Vector3(-.08,h+.075,.05),
          new T.Vector3(-.08+dx*.37,h+.117,.05+dz*.37),new T.Vector3(-.08+dx,h+high,.05+dz)]);
        stems.push([new T.TubeGeometry(path,5,.0018,4,false),i%2?0x656d4b:0x526b4d]);
        const leaf=leafBlade(.018,.042,false).rotateX(-.71).rotateY(-angle)
          .translate(-.08+dx*.43,h+.120,.05+dz*.43);
        stems.push([leaf,0x667f53]);
        flowers.push([-.08+dx,h+high,.05+dz,angle,1,.22,0]);
        seeds.push([-.08+dx,h+high+.012,.05+dz]);
      }
      K.merge(stems,K.vcol({side:T.DoubleSide,roughness:.76}),fit).name='Ramos e folhas do arranjo';
      K.inst(tablePetals,K.mat(o.flower,{vertexColors:true,roughness:.76,side:T.DoubleSide}),flowers,fit)
        .name='Pétalas em duas coroas';
      K.inst(new T.SphereGeometry(.0056,7,4).scale(1,.69,1),
        K.mat(0xdca956,{roughness:.8}),seeds,fit).name='Miolos das flores';
    }
    const n=o.glasses??3;
    if(n){
      glassStem ||= revolve([[0,0],[.024,0],[.027,.004],[.026,.007],
        [.006,.011],[.004,.015],[.004,.050],[.011,.056],[0,.056]],9);
      glassBowl ||= revolve([[0,.051],[.013,.053],[.022,.068],[.028,.102],[.029,.116],
        [.028,.119],[.025,.119],[.025,.108],[.024,.091],[.018,.069],[.010,.060],[0,.058]],11);
      aperitif ||= revolve([[0,.059],[.012,.061],[.019,.073],[.022,.083],
        [.022,.087],[.019,.089],[0,.087]],9);
      const glass=K.mat(0xdce8ea,{roughness:.13,metalness:.08,transparent:true,opacity:.40,depthWrite:false});
      const liquid=K.mat(0xce9452,{roughness:.24,metalness:.04,emissive:0x765025,emissiveIntensity:.26});
      const glasses=[];
      for(let i=0;i<n;i++){
        const a=i*2.1+.6;
        glasses.push([Math.cos(a)*r*.65,h+.020,Math.sin(a)*r*.65]);
      }
      K.inst(glassStem,glass,glasses,fit).name='Pés e hastes das taças';
      K.inst(glassBowl,glass,glasses,fit).name='Bojo vazado das taças';
      K.inst(aperitif,liquid,glasses,fit).name='Bebida com menisco';
    }
    if(o.col!==false)K.colR(x,z,r*.8,o.lv||0);
    if(o.slots)K.ringSlots(x,z,o.slots,r+.3,'talk',o.lv||0);
    return g;
  };
  K.chair = (x, z, ry, o = {}) => {
    const g = K.group(x, o.y || 0, z, ry, o.parent), wm = o.frame || M.walnut;
    const cm = o.seat || K.mat(0x8a1f2a, { roughness: 0.8 });
    chairSeat ||= MIRA_BEVELED_PANEL(T, 0.403, 0.048, 0.42, 0.012);
    chairBack ||= MIRA_BEVELED_PANEL(T, 0.403, 0.484, 0.052, 0.012);
    K.add(chairSeat, cm, 0, 0.46, 0, { parent: g });
    chairPiping ||= MIRA_UPHOLSTERY_PIPING(T, .383, .4, .020);
    const seam = K.mat(cm.color.clone().multiplyScalar(.68).getHex(), { roughness: .92, polygonOffset: true, polygonOffsetFactor: -1 });
    K.add(chairPiping, seam, 0, .491, 0, { parent: g, cast: false }).userData.noCol = true;
    chairFerrule ||= revolve([[0,0],[.0145,0],[.015,.004],[.0155,.027],[.014,.029],[0,.029]], 8);
    const ferrules = [];
    for (const [a, b] of [[-0.18, -0.18], [0.18, -0.18], [-0.18, 0.18], [0.18, 0.18]]) {
      K.cyl(0.019, 0.014, 0.45, wm, a, 0.22, b, { parent: g, rz: Math.sign(a) * 0.065 }, 6);
      ferrules.push([a + Math.sign(a) * .014, .001, b, 0, 1, 0, Math.sign(a) * .065]);
    }
    const feet = K.inst(chairFerrule, K.brass, ferrules, { parent: g, cast: false });
    feet.name = 'Ponteiras de latão';
    feet.userData.noCol = true;
    K.add(chairBack, o.back || wm, 0, 0.74, -0.19, { parent: g, rx: -0.085 });
    return g;
  };
  K.sofa = (x, z, len, ry, o = {}) => {
    const g = K.group(x, o.y || 0, z, ry, o.parent), cm = o.cloth || K.mat(0x2f4a3a, { roughness: 0.85 });
    K.add(K.rbox(len, 0.17, 0.8, 0.05), cm, 0, 0.27, 0, { parent: g });
    K.add(K.rbox(len, 0.47, 0.20, 0.066), cm, 0, 0.55, -0.32, { parent: g, rx: -0.08 });
    for (const s of [-1, 1]) {
      K.add(K.rbox(0.18, 0.32, 0.8, 0.065), cm, s * (len / 2 - 0.06), 0.42, 0, { parent: g });
      sofaFoot ||= revolve([[0,0],[.027,0],[.030,.009],[.029,.030],[.021,.043],
        [.024,.072],[.029,.125],[.037,.168],[.039,.186],[.036,.202],[0,.202]],8);
      for(const t of [-1,1])K.add(sofaFoot,o.feet||M.walnut,s*(len/2-.1),0,t*.30,{parent:g})
        .name='Pé de madeira torneado do sofá';
    }
    const count = Math.max(1, Math.round(len / 0.7)), width = (len - 0.27) / count;
    const cushion = MIRA_BEVELED_PANEL(T, Math.max(0.18, width - 0.052), 0.066, 0.55, 0.021);
    const piping = MIRA_UPHOLSTERY_PIPING(T, Math.max(.16, width - .07), .53, .029);
    const thread = K.mat(cm.color.clone().multiplyScalar(.74).getHex(), { roughness: .95, polygonOffset: true, polygonOffsetFactor: -1 });
    for (let i = 0; i < count; i++) {
      const px = (i - (count - 1) / 2) * width;
      K.add(piping, thread, px, .436, .06, { parent: g, cast: false }).userData.noCol = true;
      K.add(cushion, cm, (i - (count - 1) / 2) * width, 0.392, 0.06, { parent: g, cast: false });
      K.add(K.rbox(0.36, 0.3, 0.1, 0.05), K.mat(o.pillow || 0xd9a441, { roughness: 0.9 }),
        -len / 2 + 0.45 + i * 0.7, 0.58, -0.18, { parent: g, rx: -0.2, rz: i % 2 ? -0.16 : 0.18 });
    }
    return g;
  };
  // As nervuras são parte da malha. Não há transparência nem um material por folha.
  function leafBlade(width, length, serrated) {
    const rows = serrated ? 8 : 6;
    const positions = [], indices = [];
    for (let i = 0; i <= rows; i++) {
      const t = i / rows, form = Math.pow(Math.sin(Math.PI * t), 0.85);
      const half = width * 0.5 * Math.max(0.015, form) * (serrated && i % 2 === 0 ? 0.62 : 1);
      const bend = -length * 0.24 * t * t;
      positions.push(-half, length * t, bend, 0, length * t, bend + width * form * 0.26, half, length * t, bend);
      if (i) {
        const a = (i - 1) * 3, b = a + 3;
        indices.push(a, a + 1, b, a + 1, b + 1, b, a + 1, a + 2, b + 1, a + 2, b + 2, b + 1);
      }
    }
    const geo = new T.BufferGeometry();
    geo.setAttribute('position', new T.Float32BufferAttribute(positions, 3));
    geo.setIndex(indices);
    geo.computeVertexNormals();
    return geo;
  }
  const foliage = K.vcol({ side: T.DoubleSide, roughness: 0.87 });
  const crown = K.vcol({ roughness: 0.86 });
  K.plant = (x, z, kind = 'bush', o = {}) => {
    const g = K.group(x, o.y || 0, z, R() * 6, o.parent), s = o.s || 1, pot = o.pot || M.terracotta;
    if (o.pot !== false) {
      const profile = [[0, 0], [0.19, 0], [0.20, 0.026], [0.24, 0.29], [0.258, 0.39],
        [0.273, 0.403], [0.28, 0.431], [0.269, 0.45], [0.248, 0.445], [0.244, 0.418]];
      K.add(revolve(profile, 12).scale(s, s, s), pot, 0, 0, 0, { parent: g });
      K.cyl(0.248 * s, 0.248 * s, 0.012 * s, M.soil, 0, 0.428 * s, 0, { parent: g, cast: false }, 12);
    }
    const y0 = o.pot === false ? 0 : 0.44 * s;
    if (kind === 'palm' || kind === 'fern') {
      const palm = kind === 'palm';
      if (palm) {
        const trunk = revolve([[0, 0], [0.054, 0], [0.042, 0.08], [0.039, 0.47], [0.033, 0.98],
          [0.042, 1.22], [0.034, 1.3], [0, 1.3]], 6).scale(s, s, s);
        K.add(trunk, M.walnut, 0, y0, 0, { parent: g });
      }
      const blade = leafBlade((palm ? 0.22 : 0.16) * s, (palm ? 0.9 : 0.6) * s, !palm);
      const parts = [];
      const n = palm ? 8 : 9;
      const bladeRotation = new T.Euler(0, 0, 0, 'YXZ');
      const leafTransform = new T.Matrix4();
      for (let i = 0; i < n; i++) {
        bladeRotation.set(palm ? -1.0 - (i % 2) * 0.28 : -0.66 - (i % 3) * 0.11, i * Math.PI * 2 / n, 0);
        const geo = blade.clone().applyMatrix4(leafTransform.makeRotationFromEuler(bladeRotation));
        parts.push([geo.translate(0, y0 + (palm ? 1.24 * s : 0), 0), i % 2 ? 0x557e36 : 0x376e3c]);
      }
      blade.dispose();
      K.merge(parts, foliage, { parent: g });
    } else if (kind === 'topiary') {
      K.cyl(0.025 * s, 0.031 * s, 0.7 * s, M.walnut, 0, y0 + 0.35 * s, 0, { parent: g }, 6);
      const leaves = [[new T.IcosahedronGeometry(0.284 * s, 1).translate(0, y0 + 0.85 * s, 0), 0x3f6b34]];
      for (let i = 0; i < 5; i++) {
        const angle = i * Math.PI * 2 / 5;
        const geo = new T.IcosahedronGeometry(0.14 * s, 0).translate(Math.sin(angle) * 0.18 * s,
          y0 + (0.82 + (i % 2) * 0.1) * s, Math.cos(angle) * 0.18 * s);
        leaves.push([geo, i % 2 ? 0x52763b : 0x335f39]);
      }
      K.merge(leaves, crown, { parent: g });
    } else if (kind === 'cypress') {
      const tree = revolve([[0, 0], [0.17, 0.06], [0.27, 0.34], [0.276, 0.60], [0.22, 1.01],
        [0.153, 1.48], [0.075, 1.78], [0, 1.90]], 12).scale(s, s, s);
      const pos = tree.attributes.position;
      for (let i = 0; i < pos.count; i++) {
        const px = pos.getX(i), pz = pos.getZ(i), y = pos.getY(i);
        const ridge = 1 + 0.07 * Math.cos(6 * Math.atan2(px, pz) + y / s);
        pos.setXYZ(i, px * ridge, y, pz * ridge);
      }
      tree.computeVertexNormals();
      K.add(tree, K.mat(0x33563b, { roughness: 0.9 }), 0, y0, 0, { parent: g });
    } else {
      const leaves = [];
      for (let i = 0; i < 5; i++) {
        const radius = (0.2 + R() * 0.08) * s;
        const px = (R() - 0.5) * 0.25 * s, py = y0 + (0.18 + R() * 0.2) * s, pz = (R() - 0.5) * 0.25 * s;
        const geo = new T.IcosahedronGeometry(radius, 1).scale(1.0, 0.88 + (i % 3) * 0.13, 1);
        leaves.push([geo.translate(px, py, pz), i % 2 ? 0x3f6b34 : 0x5b8a3c]);
      }
      K.merge(leaves, crown, { parent: g });
    }
    if (o.col !== false) K.colR(x, z, 0.3 * s, o.lv || 0);
    return g;
  };
  // Garrafas com ombro curvo, garganta e tampa. A escala preserva a variação anterior.
  K.bottles = (x0, y, z, n, dx = 0.11, o = {}) => {
    const cols = o.colors || [0x2c6e49, 0x6b3a1a, 0xe8e0c8, 0x7a1f2a, 0x1e3a8b, 0xc9a227, 0x3a3a3a];
    const labels = [], seals = [];
    for (let i = 0; i < n; i++) {
      const h = 0.22 + R() * 0.12, c = cols[i % cols.length], w = i % 3 === 0 ? 1.11 : 1;
      const profile = [[0, 0], [0.031, 0], [0.039, 0.019], [0.039, h * 0.60], [0.034, h * 0.68],
        [0.017, h * 0.80], [0.012, h * 0.86], [0.012, h * 0.94], [0.016, h * 0.95], [0.016, h], [0, h]];
      K.add(revolve(profile, 8).scale(w, 1, w), K.mat(c, {
        roughness: 0.22, metalness: 0.08, transparent: true, opacity: 0.83, depthWrite: false, emissive: c, emissiveIntensity: 0.08,
      }), x0 + i * dx, y, z, { parent: o.parent, cast: false });
      labels.push({ x: x0 + i * dx, y: y + h * .25, z, radius: .0405 * w,
        height: h * .29, design: i % 4, yaw: (i % 5 - 2) * .17 });
      seals.push([x0 + i * dx, y + h - .004, z]);
    }
    if (labels.length) {
      (o.parent || root).add(MIRA_BOTTLE_LABELS(T, K.canvasTex, labels));
      const caps = K.inst(revolve([[0,-.009],[.016,-.009],[.018,-.006],[.018,.005],[.015,.009],[0,.009]], 10),
        K.brass, seals, { parent: o.parent, cast: false });
      caps.name = 'Lacres metálicos das garrafas';
      caps.userData.noCol = true;
    }
  };
  // tapete com estampa
  K.rug = (x, z, w, d, draw, o = {}) => { const t = K.canvasTex(512, Math.round(512 * d / w), draw); return K.add(new T.PlaneGeometry(w, d).rotateX(-Math.PI / 2), K.texMat(t, { roughness: 0.95 }), x, (o.y || 0) + 0.012, z, { parent: o.parent, cast: false, ry: o.ry }); };
  // Poste com pedestal, armação de ferro e vidro leitoso. A luz e a colisão ficam na posição original.
  K.lamppost = (x, z, o = {}) => {
    const g = K.group(x, o.y || 0, z, 0, o.parent), h = o.h || 3.2, m = o.mat || K.iron;
    const pole = revolve([[0, 0], [0.12, 0], [0.115, 0.045], [0.081, 0.12], [0.081, 0.27],
      [0.063, 0.30], [0.046, h - 0.10], [0.067, h - 0.045], [0.055, h], [0, h]], 8);
    K.add(pole, m, 0, 0, 0, { parent: g });
    const lens = new T.CylinderGeometry(0.17, 0.103, 0.29, 4).rotateY(Math.PI / 4);
    K.add(lens, K.glow(o.color || 0xffc070, 1.6), 0, h + 0.115, 0, { parent: g, cast: false });
    const roof = revolve([[0.19, h + 0.25], [0.184, h + 0.275], [0.035, h + 0.39],
      [0.028, h + 0.43], [0, h + 0.45]], 4).rotateY(Math.PI / 4);
    K.add(roof, m, 0, 0, 0, { parent: g });
    for (const ax of [-1, 1]) for (const az of [-1, 1]) {
      K.box(0.018, 0.30, 0.018, m, ax * 0.099, h + 0.11, az * 0.099, { parent: g, cast: false, rz: -ax * 0.12, rx: az * 0.12 });
    }
    if (o.light !== false) K.plight(x, (o.y || 0) + h, z, o.color || 0xffc070, o.i || 1.2, o.d || 7);
    K.pool(x, z, 1.8, o.color || 0xffb060, 0.35, (o.y || 0) + 0.022);
    if (o.col !== false) K.colR(x, z, 0.15, o.lv || 0);
    return g;
  };
  // piso com textura em canvas (xadrez, tábuas, pedras etc.)
  K.floor = (x0, z0, x1, z1, tex, o = {}) => K.add(new T.PlaneGeometry(x1 - x0, z1 - z0).rotateX(-Math.PI / 2), tex.isTexture ? K.texMat(tex, o.m || {}) : tex, (x0 + x1) / 2, o.y || 0, (z0 + z1) / 2, { parent: o.parent, cast: false });
  // prédio de fundo com janelas acesas (para cidade/horizonte)
  // só as luzes de uma textura pintada (janelas acesas, lampiões: pixels claros e quentes), o resto preto. Serve de emissiveMap:
  // a parede passa a pegar a luz da cena e só a janela brilha (com a textura inteira como emissiveMap a fachada brilhava por igual)
  K.luzesDe = (tex) => {
    const src = tex.image, c = document.createElement('canvas'); c.width = src.width; c.height = src.height; const g = c.getContext('2d');
    const d = src.getContext('2d').getImageData(0, 0, c.width, c.height), a = d.data;
    for (let i = 0; i < a.length; i += 4) { const r = a[i], gg = a[i + 1], b = a[i + 2]; if (!(r > 200 && gg > 120 && r - b > 50)) { a[i] = a[i + 1] = a[i + 2] = 0; } }
    g.putImageData(d, 0, 0); const t = new T.CanvasTexture(c); t.encoding = T.sRGBEncoding; t.anisotropy = tex.anisotropy; t.wrapS = tex.wrapS; t.wrapT = tex.wrapT; t.repeat.copy(tex.repeat); t.offset.copy(tex.offset); return t;
  };
  K.facade = (w, h, d, x, z, o = {}) => {
    const tex = K.canvasTex(256, 512, (g, W, H) => {
      g.fillStyle = o.wall || '#2a2f3a'; g.fillRect(0, 0, W, H); const bx = o.bays || 6, fl = o.floors || 14;
      const cellW = W / bx, cellH = H / fl;
      for (let j = 0; j < fl; j++) {
        g.fillStyle = j % 3 === 0 ? 'rgba(231,213,183,.12)' : 'rgba(24,26,35,.24)';
        g.fillRect(0, j * cellH + 1, W, j % 3 === 0 ? 2 : 1);
      }
      for (let i = 0; i < bx; i++) for (let j = 0; j < fl; j++) {
        const lit = R() < (o.lit ?? 0.45);
        const color = lit ? (R() < 0.3 ? '#ffd9a0' : '#ffc070') : (o.dark || '#141821');
        const wx = i * cellW + 5, wy = j * cellH + 6, ww = cellW - 10, wh = cellH - 12;
        if (ww < 2 || wh < 2) continue;
        g.fillStyle = 'rgba(15,16,24,.63)'; g.fillRect(wx - 1, wy - 1, ww + 2, wh + 3);
        g.fillStyle = color; g.fillRect(wx, wy, ww, wh);
        g.fillStyle = lit ? 'rgba(104,66,43,.45)' : 'rgba(137,154,183,.10)';
        g.fillRect(wx + Math.floor(ww / 2), wy, 1, wh);
        if (wh >= 7) g.fillRect(wx, wy + Math.floor(wh * 0.66), ww, 1);
        if (lit && (i + 2 * j) % 3 === 0) {
          g.fillStyle = 'rgba(140,75,47,.25)'; g.fillRect(wx + 1, wy + 1, Math.max(1, ww * 0.23), wh - 2);
        }
        g.fillStyle = 'rgba(236,222,200,.17)'; g.fillRect(wx - 1, wy + wh + 1, ww + 2, 1);
      }
    });
    const m = new T.MeshStandardMaterial({ map: tex, emissiveMap: K.luzesDe(tex), emissive: 0xffffff, emissiveIntensity: (o.glow ?? 0.55) * 1.6, roughness: 0.8 });
    return K.add(new T.BoxGeometry(w, h, d), m, x, (o.y || 0) + h / 2, z, { cast: false, parent: o.parent });
  };
  // ---------------------------------------------------------------- ambiente vivo (partículas, fogos, pássaros, brilhos na água)
  // Os efeitos usam Points, LineSegments e InstancedMesh, fora da junção estática, da navegação e da colisão.
  // Fica longe do caminho do tiro (céu, água, alto) ou é fino demais para esconder alguém.
  const dotTex = K.canvasTex(32, 32, (g, w, h) => { const gr = g.createRadialGradient(w / 2, h / 2, 0, w / 2, h / 2, w / 2); gr.addColorStop(0, 'rgba(255,255,255,1)'); gr.addColorStop(0.45, 'rgba(255,255,255,0.85)'); gr.addColorStop(1, 'rgba(255,255,255,0)'); g.fillStyle = gr; g.fillRect(0, 0, w, h); });
  const pointsMat = (size, o = {}) => new T.PointsMaterial({ size, map: dotTex, vertexColors: true, transparent: true, depthWrite: false, sizeAttenuation: true, opacity: o.opacity ?? 1, blending: o.add ? T.AdditiveBlending : T.NormalBlending, toneMapped: !o.add, fog: o.fog ?? true });
  // o tamanho do ponto do three.js não acompanha a câmera ortográfica (vista de cima, em pixels) nem o zoom da luneta (ignora o fov):
  // converte metros para o tamanho certo a cada quadro
  const sizeInMeters = (pts, size) => { pts.onBeforeRender = (r, s, cam) => { pts.material.size = cam.isOrthographicCamera ? size * r.domElement.height / ((cam.top - cam.bottom) / cam.zoom) : size / Math.tan(cam.fov * Math.PI / 360); }; };
  // partículas numa caixa: 'cai' (neve, pétalas, confete), 'sobe' (faíscas, bolhas, vapor), 'paira' (vagalumes, poeira na luz)
  K.particles = (o) => {
    const n = o.n || 120, r = K.rng((seed | 0) + n * 7 + K.ticks.length * 131), cols = [].concat(o.cor || 0xffffff).map(c => new T.Color(c));
    const x0 = o.x0, x1 = o.x1, z0 = o.z0, z1 = o.z1, y0 = o.y0 ?? 0, y1 = o.y1 ?? 6, H = y1 - y0, v = o.vel ?? 0.4, sway = o.balanco ?? 0.3, modo = o.modo || 'cai';
    const pos = new Float32Array(n * 3), col = new Float32Array(n * 3), base = [];
    for (let i = 0; i < n; i++) { const c = cols[i % cols.length]; col.set([c.r, c.g, c.b], i * 3); base.push({ x: x0 + r() * (x1 - x0), z: z0 + r() * (z1 - z0), y: r() * H, ph: r() * 6.28, sp: 0.6 + r() * 0.8, c }); }
    const geo = new T.BufferGeometry(); geo.setAttribute('position', new T.BufferAttribute(pos, 3)); geo.setAttribute('color', new T.BufferAttribute(col, 3));
    const pts = new T.Points(geo, pointsMat(o.tam || 0.08, o)); pts.frustumCulled = false; pts.userData.noCol = true; sizeInMeters(pts, o.tam || 0.08); (o.parent || root).add(pts);
    K.decorTick((dt, t) => {
      for (let i = 0; i < n; i++) {
        const b = base[i]; let y;
        if (modo === 'cai') y = y0 + (((b.y - t * v * b.sp) % H) + H) % H;
        else if (modo === 'sobe') y = y0 + ((b.y + t * v * b.sp) % H);
        else y = y0 + b.y + Math.sin(t * v * b.sp + b.ph) * 0.4;
        pos[i * 3] = b.x + Math.sin(t * 0.9 * b.sp + b.ph) * sway; pos[i * 3 + 1] = y; pos[i * 3 + 2] = b.z + Math.cos(t * 0.7 * b.sp + b.ph) * sway;
        if (o.pisca) { const k = 0.35 + 0.65 * Math.max(0, Math.sin(t * o.pisca * b.sp + b.ph)); col[i * 3] = b.c.r * k; col[i * 3 + 1] = b.c.g * k; col[i * 3 + 2] = b.c.b * k; }
        else if (modo === 'sobe') { const k = 1 - (y - y0) / H; col[i * 3] = b.c.r * k; col[i * 3 + 1] = b.c.g * k; col[i * 3 + 2] = b.c.b * k; }
      }
      geo.attributes.position.needsUpdate = true; if (o.pisca || modo === 'sobe') geo.attributes.color.needsUpdate = true;
    }, pts);
    return pts;
  };
  // Reflexos de água ficam presos ao plano, com faixas de luz que ondulam na horizontal.
  K.glints = (o) => {
    const n = o.n || 90, size = o.tam || 0.16, y = o.y0 ?? 0;
    const random = K.rng((seed | 0) + n * 7 + K.ticks.length * 131);
    const colors = [].concat(o.cor || 0xffd19a).map(c => new T.Color(c));
    const glowMap = K.canvasTex(64, 32, (ctx,w,h) => {
      ctx.translate(w * 0.5,h * 0.5); ctx.scale(1,0.46);
      const grad = ctx.createRadialGradient(0,0,0,0,0,32);
      grad.addColorStop(0,'rgba(255,255,255,.92)');
      grad.addColorStop(0.36,'rgba(255,255,255,.48)');
      grad.addColorStop(1,'rgba(255,255,255,0)');
      ctx.fillStyle = grad; ctx.fillRect(-32,-32,64,64);
    });
    const mat = new T.MeshBasicMaterial({ map: glowMap, transparent: true, depthWrite: false,
      blending: T.AdditiveBlending, toneMapped: false });
    const mesh = new T.InstancedMesh(new T.PlaneGeometry(1,1).rotateX(-Math.PI / 2), mat, n);
    mesh.name = 'Reflexos na água';
    mesh.frustumCulled = false; mesh.userData.noCol = true; mesh.raycast = () => {};
    (o.parent || root).add(mesh);
    const ripples = Array.from({length:n}, (_,i) => ({
      x:o.x0+random()*(o.x1-o.x0), z:o.z0+random()*(o.z1-o.z0),
      phase:random()*Math.PI*2, speed:0.65+random()*0.72, color:colors[i % colors.length]
    }));
    const part = new T.Object3D(), tint = new T.Color();
    const update = (t) => {
      ripples.forEach((p,i) => {
        const w = t * p.speed, phase = p.phase, cycle = (o.pisca || 2.2) * w + phase;
        const strength = 0.12 + 0.88 * (0.5 + 0.5 * Math.sin(cycle)) ** 3;
        part.position.set(p.x + Math.sin(w * 0.92 + phase) * 0.18, y + Math.sin(w * 1.19 + phase) * 0.004,
          p.z + Math.cos(w * 0.65 + phase) * 0.12);
        part.rotation.y = 0.14 * Math.sin(w * 1.08 + phase);
        part.scale.set(size * (1.38 + strength),1,size * (0.94 - strength * 0.27));
        part.updateMatrix();
        mesh.setMatrixAt(i,part.matrix);
        mesh.setColorAt(i,tint.copy(p.color).multiplyScalar(strength * 1.1));
      });
      mesh.instanceMatrix.needsUpdate = true;
      mesh.instanceColor.needsUpdate = true;
    };
    update(0);
    K.tick((dt,t) => update(t));
    return mesh;
  };
  // Fogos de artifício. Os rastros curvam e apagam antes dos últimos pontos.
  K.fireworks = (o) => {
    const r=K.rng((seed|0)+977),grains=K.rng((seed|0)+1109);
    const N=84,segments=2,period=o.cada||2.6,life=2.25;
    const cols=[].concat(o.cores||[0xffc860,0xff5a7a,0x7ad8ff,0xb48cff]).map(c=>new T.Color(c));
    const shells=[];
    const star=K.canvasTex(64,64,(g,w,h)=>{
      const image=g.createImageData(w,h);
      for(let y=0;y<h;y++)for(let x=0;x<w;x++){
        const u=(x+.5)/32-1,v=(y+.5)/32-1,p=(y*w+x)*4;
        const core=.81*Math.exp(-16.7*(u*u+v*v));
        const flare=.43*Math.exp(-5.1*Math.min(Math.abs(u),Math.abs(v))-.08/(.006+Math.abs(u*v)))
          *Math.pow(Math.max(0,1-Math.hypot(u,v)),1.65);
        image.data[p]=image.data[p+1]=image.data[p+2]=255;
        image.data[p+3]=255*Math.min(1,core+flare);
      }
      g.putImageData(image,0,0);
    });
    star.encoding=T.LinearEncoding;
    const traceMat=new T.LineBasicMaterial({
      color:0xffffff,vertexColors:true,transparent:true,opacity:.77,
      blending:T.AdditiveBlending,depthWrite:false,toneMapped:false,fog:false
    });
    const rise=age=>1-(1-Math.min(1,age/.91))**3;
    const phasePitch=Math.PI*(3-Math.sqrt(5));
    for(let s=0;s<(o.n||3);s++){
      const pos=new Float32Array(N*3),col=new Float32Array(N*3),dir=[];
      for(let i=0;i<N;i++){
        const angle=i*phasePitch+s*.98;
        const y=1-2*(i+.5)/N,horizontal=Math.sqrt(1-y*y);
        const speed=.76+.31*grains();
        dir.push([Math.cos(angle)*horizontal*speed,y*speed*(s%3===1?.71:1),Math.sin(angle)*horizontal*speed]);
      }
      const geo=new T.BufferGeometry();
      geo.setAttribute('position',new T.BufferAttribute(pos,3).setUsage(T.DynamicDrawUsage));
      geo.setAttribute('color',new T.BufferAttribute(col,3).setUsage(T.DynamicDrawUsage));
      const sparkle=pointsMat(o.tam||.3,{add:true,fog:false});
      sparkle.map=star;
      const pts=new T.Points(geo,sparkle);
      pts.name='Núcleos dos fogos de artifício';
      pts.frustumCulled=false;sizeInMeters(pts,o.tam||.3);pts.userData.noCol=true;pts.visible=false;
      root.add(pts);
      const trailPositions=new Float32Array(N*6*segments),trailColors=new Float32Array(N*6*segments);
      const trailGeo=new T.BufferGeometry();
      trailGeo.setAttribute('position',new T.BufferAttribute(trailPositions,3).setUsage(T.DynamicDrawUsage));
      trailGeo.setAttribute('color',new T.BufferAttribute(trailColors,3).setUsage(T.DynamicDrawUsage));
      const traces=new T.LineSegments(trailGeo,traceMat);
      traces.name='Rastros curvos dos fogos de artifício';
      traces.frustumCulled=false;traces.visible=false;traces.userData.noCol=true;traces.raycast=()=>{};
      root.add(traces);
      shells.push({pts,geo,pos,col,dir,traces,trailGeo,trailPositions,trailColors,
        t0:-1,kind:s%3,cx:0,cy:0,cz:0,c:cols[0],c2:cols[1]||cols[0]});
    }
    K.tick((dt,t)=>{
      for(const [s,sh] of shells.entries()){
        // A montagem do mapa também percorre instantes adiantados.
        if(sh.t0<0||sh.t0-t>period*shells.length+1)sh.t0=t+s*period+r()*.5;
        let age=t-sh.t0;
        if(age<0){sh.pts.visible=sh.traces.visible=false;continue;}
        if(age>period*shells.length||!sh.R){
          sh.t0=t+(sh.R?r()*.6:0);age=0;
          sh.cx=o.x0+r()*(o.x1-o.x0);sh.cy=o.y+r()*(o.dy||8);
          sh.cz=o.z+(r()-.5)*(o.dz||10);
          sh.c=cols[Math.floor(r()*cols.length)];sh.c2=cols[Math.floor(r()*cols.length)];
          sh.R=(o.raio||7)*(.7+r()*.6);
        }
        sh.pts.visible=sh.traces.visible=age<life;
        if(!sh.pts.visible)continue;
        const expansion=rise(age),fade=Math.max(0,1-age/life);
        const gravity=.82+sh.kind*.19;
        for(let i=0;i<N;i++){
          const [dx,dy,dz]=sh.dir[i],c=i%3?sh.c:sh.c2;
          const tw=.64+.36*Math.sin(age*23+i*1.19);
          const radius=sh.R*expansion,drift=(i%5-2)*.073;
          const point=i*3,bright=fade*tw*2.1,trail=(.44+i%5*.05)*fade*fade;
          sh.pos[point]=sh.cx+dx*radius+drift*age*age;
          sh.pos[point+1]=sh.cy+dy*radius-gravity*age*age;
          sh.pos[point+2]=sh.cz+dz*radius;
          sh.col[point]=c.r*bright;sh.col[point+1]=c.g*bright;sh.col[point+2]=c.b*bright;
          const delay=(.082+i%4*.018)*(1+sh.kind*.12);
          for(let n=0;n<segments;n++){
            for(let j=0;j<2;j++){
              const a=n+j,tailAge=Math.max(0,age-delay*a/segments),g=tailAge*tailAge;
              const k=(i*segments+n)*6+j*3,reach=sh.R*rise(tailAge),kFade=trail*(1-a*.41);
              sh.trailPositions[k]=sh.cx+dx*reach+drift*g;
              sh.trailPositions[k+1]=sh.cy+dy*reach-gravity*g;
              sh.trailPositions[k+2]=sh.cz+dz*reach;
              sh.trailColors[k]=c.r*kFade;sh.trailColors[k+1]=c.g*kFade;sh.trailColors[k+2]=c.b*kFade;
            }
          }
        }
        for(const g of [sh.geo,sh.trailGeo]){
          g.getAttribute('position').needsUpdate=true;
          g.getAttribute('color').needsUpdate=true;
        }
      }
    });
    return shells;
  };
  // O bando tem plumagem por vértice e asas articuladas em torno dos ombros.
  K.birds = o => {
    const count=o.n||7, rand=K.rng((seed|0)+4441), span=o.tam||.35;
    const flock=new T.Group();
    flock.name='Bando de gaivotas em voo';
    flock.userData.noCol=true; root.add(flock);
    const plumage=new T.Color(o.cor??0xe8e4dc);
    const slate=plumage.clone().lerp(new T.Color(0x464b56),.78);
    const shade=plumage.clone().lerp(new T.Color(0x838c94),.30);
    const baked=new T.MeshBasicMaterial({vertexColors:true,side:T.DoubleSide,fog:true});
    const inst=(name,geometry)=>{
      const mesh=new T.InstancedMesh(geometry,baked,count);
      mesh.name=name; mesh.frustumCulled=false; mesh.userData.noCol=true;
      mesh.raycast=()=>{}; mesh.instanceMatrix.setUsage(T.DynamicDrawUsage); flock.add(mesh);
      return mesh;
    };
    const body=inst('Corpo, cabeça e cauda das gaivotas',K.juntar([
      [new T.SphereGeometry(1,10,7).scale(.115,.116,.288).translate(0,-.023,-.037).scale(span,span,span),plumage],
      [new T.SphereGeometry(1,9,6).scale(.084,.083,.109).translate(0,.041,.217).scale(span,span,span),plumage],
      [new T.ConeGeometry(.036,.142,7).rotateX(Math.PI/2).translate(0,.030,.337).scale(span,span,span),0xd5a447],
      ...[-1,1].map(side=>[new T.SphereGeometry(.014*span,5,4).translate(side*.069*span,.072*span,.253*span),0x26282b]),
      [new T.CylinderGeometry(.068,.137,.217,7).rotateX(Math.PI/2).scale(1,.20,1)
        .translate(0,-.017,-.332).scale(span,span,span),shade],
    ]));
    const wingGeometry=side=>{
      const profile=[
        [.0,.182,-.238,.014],[.24,.17,-.219,.069],[.51,.115,-.175,.096],
        [.70,.045,-.165,.089],[.86,-.054,-.223,.054],[.99,-.14,-.248,.011],[1.05,-.218,-.229,-.038],
      ];
      const xyz=[],colors=[],indices=[];
      for (const [row,[x,front,back,y]] of profile.entries()) {
        for (const [edge,u] of [.0,.36,.76,1].entries()) {
          const sweep=back+(edge===3&&row<6?(row%2?.028:-.018):0);
          xyz.push(side*x*span,(y+.063*Math.sin(u*Math.PI))*span,T.MathUtils.lerp(front,sweep,u)*span);
          const dark=T.MathUtils.smoothstep(x,.65,1.01);
          const c=(edge===3?shade:plumage).clone().lerp(slate,dark);
          colors.push(c.r,c.g,c.b);
          if(!row||!edge) continue;
          const d=row*4+edge,a=d-5,b=d-1,cross=d-4;
          indices.push(a,b,cross,b,d,cross);
        }
      }
      const g=new T.BufferGeometry();
      g.setAttribute('position',new T.Float32BufferAttribute(xyz,3));
      g.setAttribute('color',new T.Float32BufferAttribute(colors,3));
      g.setIndex(indices);g.computeVertexNormals();
      return g;
    };
    const sides=[-1,1];
    const wings=sides.map(side=>inst(side<0?'Asas com penas escuras · esquerda':'Asas com penas escuras · direita',wingGeometry(side)));
    const flight=[];
    for(let i=0;i<count;i++){
      const ph=rand()*6.28,radius=(o.r||18)*(.8+rand()*.4),height=(rand()-.5)*2.5;
      const speed=(o.vel||.18)*(.85+rand()*.3),beat=7+rand()*4;
      flight.push({ph,radius,height,speed,beat,size:.93+.11*Math.cos(ph*12.9)});
    }
    const frame=new T.Object3D(), hinge=new T.Object3D();
    hinge.rotation.order='ZXY';
    K.tick((dt,t)=>{
      for(const [i,p] of flight.entries()){
        const a=p.ph+t*p.speed;
        frame.position.set(o.x+Math.cos(a)*p.radius,o.y+p.height+Math.sin(t*.5+p.ph)*.8,
          o.z+Math.sin(a)*p.radius*.6);
        frame.rotation.set(.06*Math.sin(t*.8+p.ph),Math.atan2(-Math.sin(a),.6*Math.cos(a)),
          .14+.105*Math.sin(t*.7+p.ph),'YXZ');
        frame.scale.setScalar(p.size);frame.updateMatrix();
        body.setMatrixAt(i,frame.matrix);
        const glide=.56+.44*Math.sin(t*.58+p.ph);
        const flap=.10+(.23+.49*glide)*Math.sin(t*p.beat+p.ph);
        for(const [j,side] of sides.entries()){
          hinge.position.set(side*.087*span,.009*span,.026*span);
          hinge.rotation.set(.10*flap,0,side*flap);
          hinge.updateMatrix();
          wings[j].setMatrixAt(i,hinge.matrix.premultiply(frame.matrix));
        }
      }
      for(const mesh of [body,...wings]) mesh.instanceMatrix.needsUpdate=true;
    });
    return flock;
  };
  // quem está na cena (o motor troca por uma função que devolve os personagens); K.perto conta gente a menos de r de (x, z) na altura y
  K.gente = () => []; K.bandos = [];
  K.perto = (x, z, r, y = 0) => { let n = 0; for (const c of K.gente()) { const p = c.position; if (Math.abs(p.y - y) < 1.2 && (p.x - x) ** 2 + (p.z - z) ** 2 < r * r) n++; } return n; };
  // bando de pombos no chão em volta de (x, y, z): ciscam e andam um pouco; quando alguém chega a menos de o.alerta, ou de vez em
  // quando sozinhos, levantam voo, dão voltas no alto e pousam de novo no mesmo lugar. Corpo, cabeça, pés e asas são instanciados.
  // Devolve { assustar() } para o cenário espantar o bando por outro motivo (um flash, um tiro de rolha).
  K.pombos = (o) => {
    const perches = o.poleiros;
    const n = perches?.length ?? (o.n || 9), r = K.rng((seed | 0) + 5003 + K.ticks.length * 17), y0 = o.y || 0, raio = o.r || 1.2, alerta = o.alerta || 1.6;
    const plumage = o.cor || 0x7a7e88;
    const parts = MIRA_PIGEON_PARTS(T, K.juntar, plumage);
    const plumageMat = K.vcol({ side: T.DoubleSide, envMapIntensity: .26, roughness: .84 });
    const bodyMesh = new T.InstancedMesh(parts.body, plumageMat, n);
    const headMesh = new T.InstancedMesh(parts.head, plumageMat, n);
    const feetMesh = new T.InstancedMesh(parts.feet, plumageMat, n * 2);
    const wings = parts.wings.map(geometry => new T.InstancedMesh(geometry, plumageMat, n));
    bodyMesh.name = 'Pombos do cenário';
    headMesh.name = 'Cabeças dos pombos com olhos e cere';
    feetMesh.name = 'Pés dos pombos com quatro dedos';
    wings[0].name = 'Asas esquerdas dos pombos';
    wings[1].name = 'Asas direitas dos pombos';
    for (const mesh of [bodyMesh, headMesh, feetMesh, ...wings]) {
      mesh.frustumCulled = false; mesh.userData.noCol = true; mesh.raycast = () => {};
      mesh.castShadow = false; root.add(mesh);
    }
    // Em muretas, a faixa de pouso pode ficar deslocada para o lado exterior do gradil.
    const lugar = () => {
      if (o.eixo) {
        const along = (r() * 2 - 1) * raio;
        const across = (o.lado || 0) + (r() * 2 - 1) * (o.larg || 0.04);
        return o.eixo === 'x' ? [o.x + along, o.z + across] : [o.x + across, o.z + along];
      }
      const a = r() * Math.PI * 2, d = Math.sqrt(r()) * raio;
      return [o.x + Math.cos(a) * d, o.z + Math.sin(a) * d];
    };
    const heading = (dx,dz) => {
      if (o.eixo === 'x') return dx >= 0 ? Math.PI/2 : -Math.PI/2;
      if (o.eixo === 'z') return dz >= 0 ? 0 : Math.PI;
      return Math.atan2(dx,dz);
    };
    const birds = [];
    for (let i = 0; i < n; i++) {
      let x, y, z, angle;
      if (perches) [x,y,z,angle] = perches[i];
      else {
        [x,z] = lugar();y = y0;angle = r() * Math.PI * 2;
      }
      birds.push({ hx:x,hz:z,takeX:x,takeZ:z,x,y,z,tx:x,tz:z,
        rot:o.eixo?heading(Math.sin(angle),Math.cos(angle)):angle,
        idle:r()*3,pk:r()*Math.PI*2,dl:r()*.5,a0:r()*Math.PI*2,
        rr:(o.voo||5)*(.75+r()*.5),h:4+r()*3.5,
        w:(.55+r()*.3)*(r()<.5?1:-1),f:13+r()*5 });
    }
    const q = new T.Object3D(), joint = new T.Object3D(), matrix = new T.Matrix4();
    const air = new T.Vector3(), ease = u => u*u*(3-2*u);
    const scale=o.tam||1;
    const mount=(mesh,i,parent)=>{
      joint.updateMatrix();matrix.multiplyMatrices(parent,joint.matrix);mesh.setMatrixAt(i,matrix);
    };
    let flight=-1, duration=0, cooldown=4, check=0, alone=40+r()*50;
    const voar = () => {
      if (perches || flight >= 0 || cooldown > 0) return;
      flight = 0;duration = 9 + r()*6;
      for (const p of birds) { p.takeX=p.x; p.takeZ=p.z; }
    };
    const update=(dt,t)=>{
      dt=Math.min(dt,.1);cooldown-=dt;check-=dt;alone-=dt;
      if (check<=0) {
        check=.25;
        if (!perches&&flight<0&&K.perto(o.x,o.z,raio+alerta,y0)) voar();
      }
      if (alone<=0) { alone=50+r()*60;voar(); }
      if (flight>=0) {
        flight+=dt;
        if (flight>duration+4) { flight=-1;cooldown=6; }
      }
      for (const [i,p] of birds.entries()) {
        const age=flight-p.dl;
        let flying=false, climb=0, bank=0, flap=0;
        if (flight>=0&&age>0) {
          const a=p.a0+p.w*age;
          air.set(o.x+Math.cos(a)*p.rr,y0+p.h+Math.sin(age*1.3+p.a0)*.4,o.z+Math.sin(a)*p.rr);
          flying=true;
          if (age<1.6) {
            const up=ease(age/1.6),toward=ease(Math.max(0,(age-.33)/1.27));
            air.set(p.takeX+(air.x-p.takeX)*toward,y0+(air.y-y0)*up,p.takeZ+(air.z-p.takeZ)*toward);
          } else if (age>duration-.5) {
            const u=Math.min(1,(age-duration+.5)/3.5),height=ease(u),home=ease(Math.min(1,u*1.27));
            air.set(air.x+(p.hx-air.x)*home,air.y+(y0-air.y)*height+Math.sin(u*Math.PI)*.28,
              air.z+(p.hz-air.z)*home);
            if (u>=1) { flying=false;air.set(p.hx,y0,p.hz); }
          }
          const dx=air.x-p.x,dz=air.z-p.z;
          if (dx*dx+dz*dz>1e-6) p.rot=Math.atan2(dx,dz);
          p.x=air.x;p.y=air.y;p.z=air.z;
          climb=flying?Math.min(1,Math.max(0,(p.y-y0)/1.25)):0;
          bank=-Math.sign(p.w)*.125*climb;
          flap=flying?Math.sin(t*p.f+p.pk):0;
          if (!flying) {
            p.tx=p.x;p.tz=p.z;
            if (o.eixo) p.rot=heading(Math.sin(p.rot),Math.cos(p.rot));
          }
        } else if (flight<0&&!perches) {
          p.y=y0;
          const dx=p.tx-p.x,dz=p.tz-p.z,d=Math.hypot(dx,dz);
          if (d>.02) {
            const step=Math.min(d,dt*.35);
            p.x+=dx/d*step;p.z+=dz/d*step;p.rot=heading(dx,dz);
          } else if ((p.idle-=dt)<=0) {
            p.idle=1+r()*4;[p.tx,p.tz]=lugar();
          }
        }
        const walking=flight<0&&Math.hypot(p.tx-p.x,p.tz-p.z)>.02;
        const motion=t*12.5+p.pk;
        const bob=walking?.005*Math.abs(Math.sin(motion)):0;
        const peck=flight<0&&!walking?Math.max(0,Math.sin(t*3.1+p.pk))**7*(perches ? .28 : 1):0;
        q.position.set(p.x,p.y+bob,p.z);
        q.rotation.set(flying?-.11*climb:0,p.rot,bank);
        q.scale.setScalar(scale);q.updateMatrix();
        bodyMesh.setMatrixAt(i,q.matrix);

        const reach=walking?.012*Math.cos(motion*2):0;
        joint.position.set(0,.183-.074*peck,.091+.060*peck+reach);
        joint.rotation.set(peck*.79,walking?0:.13*Math.sin(t*1.5+p.pk)*(1-peck),0);
        joint.scale.setScalar(1);mount(headMesh,i,q.matrix);
        for (let side=0;side<2;side++) {
          const sign=side?1:-1,phase=motion+side*Math.PI;
          const lift=walking?Math.max(0,Math.sin(phase))*.020:0;
          const step=walking?.027*Math.cos(phase):0;
          joint.position.set(sign*.026,.002+lift-bob/scale+climb*.065,-.011+step-.063*climb);
          joint.rotation.set(climb*.72,sign*.12,0);
          joint.scale.setScalar(1);mount(feetMesh,2*i+side,q.matrix);

          joint.position.set(sign*.039,flying?.140:.135,flying?-.022:.024);
          joint.rotation.set(.065,flying?0:sign*1.29,
            sign*(flying?.18+.81*flap:-.39));
          joint.scale.setScalar(flying?1:.57);
          mount(wings[side],i,q.matrix);
        }
      }
      for (const mesh of [bodyMesh,headMesh,feetMesh,...wings]) mesh.instanceMatrix.needsUpdate=true;
    };
    update(0,0);K.tick(update);
    const api={assustar:()=>{cooldown=0;voar();},voando:()=>flight>=0};
    K.bandos.push(api);return api;
  };
  // Borboletas em bandos. Cada asa gira na articulação e compartilha o desenho entre as instâncias.
  K.borboletas = (o) => {
    const r=K.rng((seed|0)+7177+K.ticks.length*17);
    const por=o.n||3,y0=o.y||0.7,alerta=o.alerta||1.3,tam=o.tam||1;
    const group=K.group();group.name='Borboletas sobre as flores';group.userData.noCol=true;
    const outline=[
      [0.003,0,0.036],[0.045,0.006,0.074],[0.074,0.008,0.059],[0.088,0.005,0.024],
      [0.064,0.004,0.005],[0.075,0.002,-0.024],[0.053,0.007,-0.057],
      [0.02,0.004,-0.053],[0.003,0,-0.024],
    ];
    const makeWing=side=>{
      const positions=[],parts=[],colors=[];
      const vertex=([x,y,z],hex)=>{
        const c=new T.Color(hex);
        positions.push(side*x,y,z);colors.push(c.r,c.g,c.b);
      };
      for(const point of outline)vertex(point,0x836c55);
      for(const [x,y,z] of outline)vertex([0.008+x*0.82,0.002+y,z*0.84],0xe8dbbf);
      vertex([0.039,0.006,0.009],0xfff6e5);
      const n=outline.length;
      for(let i=0;i<n;i++){
        const next=(i+1)%n;
        parts.push(i,next,i+n,next,next+n,i+n,n+i,n+next,2*n);
      }
      if(side<0)for(let i=0;i<parts.length;i+=3)[parts[i+1],parts[i+2]]=[parts[i+2],parts[i+1]];
      const geometry=new T.BufferGeometry();
      geometry.setAttribute('position',new T.Float32BufferAttribute(positions,3));
      geometry.setAttribute('color',new T.Float32BufferAttribute(colors,3));
      geometry.setIndex(parts);geometry.computeVertexNormals();
      return geometry;
    };
    const wingMaterial=new T.MeshLambertMaterial({vertexColors:true,side:T.DoubleSide});
    const shell=K.juntar([
      [new T.CylinderGeometry(0.006,0.004,0.059,6).rotateX(Math.PI/2),0x493b36],
      [new T.SphereGeometry(0.008,6,4).translate(0,0,0.033),0x594b40],
      ...[-1,1].map(side=>[new T.CylinderGeometry(0.0013,0.0011,0.026,3).rotateX(Math.PI/2)
        .rotateY(side*0.40).translate(side*0.008,0.003,0.051),0x3b2e2d]),
    ]);
    const cores=[].concat(o.cores||[0xf6f2e6,0xf2b630]),B=[];
    o.pontos.forEach(([x,z],pi)=>{
      for(let k=0;k<por;k++)B.push({x,z,pi,c:(pi+k)%cores.length,ph:r()*6.28,f:9+r()*5,
        p:new T.Vector3(x,y0,z),a:r()*6.28});
    });
    const wings=[-1,1].map(side=>{
      const mesh=new T.InstancedMesh(makeWing(side),wingMaterial,B.length);
      mesh.name=side<0?'Asas esquerdas das borboletas':'Asas direitas das borboletas';
      B.forEach((b,i)=>mesh.setColorAt(i,new T.Color(cores[b.c])));
      return mesh;
    });
    const bodies=new T.InstancedMesh(shell,new T.MeshLambertMaterial({vertexColors:true}),B.length);
    bodies.name='Corpos das borboletas';
    for(const mesh of [...wings,bodies]){
      mesh.frustumCulled=false;mesh.userData.noCol=true;mesh.raycast=()=>{};group.add(mesh);
    }
    const pose=new T.Object3D(),target=new T.Vector3(),flap=new T.Matrix4(),matrix=new T.Matrix4();
    const alerted=o.pontos.map(()=>0);
    let check=0;
    K.tick((dt,t)=>{
      dt=Math.min(dt,0.1);check-=dt;
      if(check<=0){
        check=0.3;
        o.pontos.forEach(([x,z],i)=>{
          if(alerted[i]<=0&&K.perto(x,z,alerta,o.chao||0))alerted[i]=6+r()*3;
        });
      }
      for(let i=0;i<alerted.length;i++)alerted[i]-=dt;
      B.forEach((b,i)=>{
        const escaping=alerted[b.pi]>0,u=t*0.9+b.ph;
        if(escaping){
          b.a+=Math.sin(t*2.3+b.ph)*2.5*dt;
          target.set(b.x+Math.cos(b.a)*1.6,y0+1.6+Math.sin(t*1.7+b.ph)*0.5,b.z+Math.sin(b.a)*1.6);
        }else target.set(b.x+Math.sin(u)*0.22,y0+0.12+Math.abs(Math.sin(u*1.7))*0.12,b.z+Math.cos(u*1.3)*0.22);
        const yaw=Math.atan2(target.x-b.p.x,target.z-b.p.z);
        b.p.lerp(target,Math.min(1,dt*(escaping?2.2:1.4)));
        const resting=!escaping&&Math.sin(u*0.37)>0.6;
        const angle=resting?1.16+Math.sin(t*2+b.ph)*0.13:0.35+Math.sin(t*b.f+b.ph)*0.85;
        pose.position.copy(b.p);
        if(resting)pose.position.y=y0+0.02;
        pose.rotation.set(0,yaw,0);pose.scale.setScalar(tam);pose.updateMatrix();
        bodies.setMatrixAt(i,pose.matrix);
        for(const [wing,mesh] of wings.entries()){
          matrix.multiplyMatrices(pose.matrix,flap.makeRotationZ((wing===0?-1:1)*angle));
          mesh.setMatrixAt(i,matrix);
        }
      });
      bodies.instanceMatrix.needsUpdate=true;
      for(const wing of wings)wing.instanceMatrix.needsUpdate=true;
    });
  };
  // varanda/janela de onde o sniper atira (uma moldura simples no ponto dado)
  K.sniperNest = (x, y, z, o = {}) => {
    const g = K.group(x, y, z, o.ry || Math.PI, o.parent), wm = o.mat || K.mat(0x3a3530, { roughness: 0.8 });
    K.box(2.4, 0.15, 1.4, wm, 0, -0.9, 0, { parent: g }); K.box(2.4, 1.0, 0.12, wm, 0, -0.4, 0.66, { parent: g });
    K.box(0.12, 2.6, 0.12, wm, -1.15, 0.4, 0.66, { parent: g }); K.box(0.12, 2.6, 0.12, wm, 1.15, 0.4, 0.66, { parent: g });
    return g;
  };

  // ---------------------------------------------------------------- ninho temático do sniper (sc.ninho(K, g))
  // peças fixas do ninho juntadas num só draw call (cor por vértice): N.box/cyl/geo(..., cor) e N.fim(); o resto (texturas,
  // coisas que mexem) vai direto com { parent: g }. Referência: olho na origem, -z para a festa, superfície em y = -0,79.
  // manchas para texturas pintadas: n elipses de cores sorteadas em cols ('r,g,b'), raio entre r0 e r1, alfa até al
  K.manchas = (c, w, h, R, n, cols, r0 = 3, r1 = 24, al = 0.15) => { for (let k = 0; k < n; k++) { c.fillStyle = `rgba(${cols[(R() * cols.length) | 0]},${al * (0.3 + R() * 0.7)})`; c.beginPath(); c.ellipse(R() * w, R() * h, r0 + R() * (r1 - r0), (r0 + R() * (r1 - r0)) * 0.4, R() * 3, 0, 7); c.fill(); } };
  K.ninhoPecas = (g, mo = {}) => {
    const parts = [], N = {
      geo: (geo, c, x, y, z, ry = 0, rx = 0, rz = 0) => { parts.push([K.at(geo, x, y, z, ry, rx, rz), c]); return N; },
      box: (w, h, d, c, x, y, z, ry, rx, rz) => N.geo(new T.BoxGeometry(w, h, d), c, x, y, z, ry, rx, rz),
      cyl: (rt, rb, h, c, x, y, z, seg = 10, ry, rx, rz) => N.geo(new T.CylinderGeometry(rt, rb, h, seg), c, x, y, z, ry, rx, rz),
      // tampo do ninho: topo exato em -0,79, com uma borda à frente que desce
      // o tampo é o que mais aparece do ninho (uma faixa no rodapé da tela): draw(ctx, w, h) pinta o topo, 1 px ≈ 5 mm
      tampo: (c, o = {}) => { const x0 = o.x0 || -2.4, x1 = o.x1 || 2.4, z0 = o.z0 || -1.3, z1 = o.z1 || -0.45, h = o.h || 0.22, top = o.draw ? -0.7915 : -0.79;
        N.box(x1 - x0, h, z1 - z0, c, (x0 + x1) / 2, top - h / 2, (z0 + z1) / 2);
        if (o.draw) { const w = Math.round((x1 - x0) * 200), d = Math.round((z1 - z0) * 200), tex = K.canvasTex(w, d, (ctx) => o.draw(ctx, w, d, K.rng(o.seed || 7)));
          K.add(new T.PlaneGeometry(x1 - x0, z1 - z0).rotateX(-Math.PI / 2), K.texMat(tex, Object.assign({ roughness: 0.8 }, o.mat)), (x0 + x1) / 2, -0.79, (z0 + z1) / 2, { parent: g, cast: false }); }
        return N; },
      fim: () => parts.length ? K.merge(parts, K.vcol(mo), { parent: g, cast: false }) : null,
    };
    return N;
  };
  return K;
}
window.MIRA_KIT = MIRA_KIT;
