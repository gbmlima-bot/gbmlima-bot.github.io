// Geometria da Cobertura. O carregador executa esta construção ao abrir o cenário.
window.MIRA_ROOFTOP_BUILD = function ({
    T, DH, LEVELS, LV_N, LINKS, LVY, linkPos, mulberry32, pick, col, colR, TABLES, DECK_TABLES,
    addSlot, scene, canvasTex, H, mat, add, OCCLUDERS, box, cyl, groundEffects, blobMat, glow,
    mergeGeos, vcol, walnut, rbox, groundGroup, groundPanel, groundTurn, groundTube, groundShell
}) {
const MAP0_FROM = scene.children.length; // everything added to the scene from here to the sniper's nest is the rooftop map
const PL = [];
function plight(x, y, z, c, i, d) { const p = new T.PointLight(c, i, d, 2); p.position.set(x, y, z); scene.add(p); PL.push(p); return p; }
plight(-7.5, 2.3, -6.6, 0xffad5c, 2.4, 8); plight(-10, 1.6, 5, 0xffb870, 1.6, 7); plight(9.6, 1.8, -6.2, 0xffcf96, 1.7, 7);
plight(4.5, 2.8, 4, 0xffb48a, 2.0, 9); plight(11.3, 1.9, 5.6, 0xffc27a, 1.0, 5); plight(1.4, 2.2, -2.5, 0xffc07a, 1.0, 6);
plight(6.5, 1.4, 8.0, 0xff7aa8, 0.9, 5);

// ---------------------------------------------------------------- texture helpers
function grain(g, w, h, amt) { const id = g.getImageData(0, 0, w, h), d = id.data; for (let i = 0; i < d.length; i += 4) { const n = (Math.random() - 0.5) * amt; d[i] += n; d[i + 1] += n; d[i + 2] += n; } g.putImageData(id, 0, 0); }
function pool(x, z, r, color, k, y = 0.022) {
  return groundEffects.light(x, z, r, color, k, y, scene);
}
function blob(x, z, sx, sz, op = 0.5, parent = scene) {
  return groundEffects.shadow(x, z, sx, sz, op, parent);
}
// merge non-indexed geometries with per-piece vertex colours
// tufo de folhas: esfera deformada com normais lisas (sem cara de poliedro); sy achata
function folhaGeo(r, ph, sy = 0.75, amp = 0.14) {
  const s = new T.IcosahedronGeometry(r, 1), q = s.attributes.position, v = new T.Vector3(), nn = new Float32Array(q.count * 3);
  for (let j = 0; j < q.count; j++) { v.fromBufferAttribute(q, j).divideScalar(r); const d = 1 + amp * Math.sin(v.x * 7 + ph) * Math.cos(v.z * 6 - ph) + amp * 0.5 * Math.sin(v.y * 11 + ph * 2); q.setXYZ(j, v.x * r * d, v.y * r * d * sy, v.z * r * d); v.y /= sy; v.normalize(); nn.set([v.x, v.y, v.z], j * 3); }
  s.setAttribute('normal', new T.BufferAttribute(nn, 3)); return s;
}

// ---------------------------------------------------------------- textures
const floorTex = canvasTex(1024, 1024, (g, w, h) => {
  const r = mulberry32(7);
  for (let i = 0; i < 4; i++) for (let j = 0; j < 4; j++) {
    const v = 226 + Math.floor(r() * 12) - 6; g.fillStyle = `rgb(${v},${v - 12},${v - 32})`; g.fillRect(i * 256, j * 256, 256, 256);
    for (let k = 0; k < 40; k++) { g.fillStyle = `rgba(${150 + r() * 60},${130 + r() * 50},${100 + r() * 40},${0.04 + r() * 0.05})`; g.beginPath(); g.ellipse(i * 256 + r() * 256, j * 256 + r() * 256, 4 + r() * 30, 2 + r() * 10, r() * 3, 0, 7); g.fill(); }
  }
  grain(g, w, h, 10);
  g.fillStyle = '#b8a688'; for (let k = 0; k <= 1024; k += 256) { g.fillRect(k - 2, 0, 4, h); g.fillRect(0, k - 2, w, 4); }
}, [6, 4]);
const oakTex = canvasTex(1024, 1024, (g, w, h) => {
  const r = mulberry32(11);
  for (let i = 0; i < 16; i++) for (let s = 0; s < 3; s++) {
    const x0 = s * 400 - (i % 3) * 140, len = 400; const b = 160 + r() * 30;
    g.fillStyle = `rgb(${b + 20},${b - 18},${b - 70})`; g.fillRect(x0, i * 64, len, 64);
    for (let k = 0; k < 14; k++) { g.strokeStyle = `rgba(90,55,25,${0.08 + r() * 0.1})`; g.lineWidth = 1 + r() * 2; g.beginPath(); const yy = i * 64 + r() * 64; g.moveTo(x0, yy); g.bezierCurveTo(x0 + 120, yy + r() * 8 - 4, x0 + 260, yy + r() * 8 - 4, x0 + len, yy); g.stroke(); }
    g.fillStyle = 'rgba(40,24,10,.35)'; g.fillRect(x0, i * 64 + 62, len, 2); g.fillRect(x0 + len - 2, i * 64, 2, 64);
  }
  grain(g, w, h, 12);
}, [3, 2.5]);
const herringTex = canvasTex(1024, 1024, (g, w, h) => {
  const r = mulberry32(5); g.fillStyle = '#7a4b2a'; g.fillRect(0, 0, w, h);
  const L = 128, W = 32;
  for (let row = -2; row < 20; row++) for (let col = -2; col < 20; col++) {
    for (const flip of [0, 1]) {
      g.save(); g.translate(col * L * 0.707 * 2 + (flip ? L * 0.707 : 0), row * W * 1.414 * 2 + (flip ? 0 : 0)); g.rotate(flip ? -Math.PI / 4 : Math.PI / 4);
      const b = 110 + r() * 40; g.fillStyle = `rgb(${b + 40},${b},${b - 45})`; g.fillRect(0, 0, L, W);
      g.strokeStyle = 'rgba(30,15,5,.45)'; g.lineWidth = 2; g.strokeRect(0, 0, L, W);
      g.strokeStyle = 'rgba(60,30,10,.15)'; g.lineWidth = 1; for (let k = 0; k < 3; k++) { g.beginPath(); g.moveTo(0, 6 + k * 9 + r() * 4); g.lineTo(L, 6 + k * 9 + r() * 4); g.stroke(); }
      g.restore();
    }
  }
  grain(g, w, h, 10);
}, [2, 2]);
const marbleTex = canvasTex(512, 256, (g, w, h) => {
  g.fillStyle = '#f3efe8'; g.fillRect(0, 0, w, h); const r = mulberry32(3);
  for (let k = 0; k < 18; k++) { g.strokeStyle = `rgba(150,140,130,${0.15 + r() * 0.25})`; g.lineWidth = 0.6 + r() * 1.6; g.beginPath(); let x = r() * w, y = r() * h; g.moveTo(x, y); for (let s = 0; s < 8; s++) { x += r() * 80 - 20; y += r() * 40 - 20; g.lineTo(x, y); } g.stroke(); }
  grain(g, w, h, 6);
});
const flutedTex = canvasTex(512, 128, (g, w, h) => {
  for (let i = 0; i < 32; i++) { const gr = g.createLinearGradient(i * 16, 0, i * 16 + 16, 0); gr.addColorStop(0, '#5a3a22'); gr.addColorStop(0.5, '#93633c'); gr.addColorStop(1, '#4a2e1a'); g.fillStyle = gr; g.fillRect(i * 16, 0, 16, h); }
  grain(g, w, h, 10);
});
const slatTex = canvasTex(256, 256, (g, w, h) => { for (let i = 0; i < 16; i++) { g.fillStyle = i % 2 ? '#9a6a40' : '#3a2516'; g.fillRect(i * 16, 0, i % 2 ? 12 : 4, h); } grain(g, w, h, 14); });
const rugTex = canvasTex(512, 512, (g, w, h) => {
  g.fillStyle = '#2f6b4f'; g.fillRect(0, 0, w, h);
  g.strokeStyle = '#d9c38a'; g.lineWidth = 6; for (const r of [240, 200]) { g.beginPath(); g.arc(256, 256, r, 0, 7); g.stroke(); }
  g.strokeStyle = 'rgba(217,195,138,.5)'; g.lineWidth = 3; for (let a = 0; a < 24; a++) { const t = a / 24 * Math.PI * 2; g.beginPath(); g.arc(256 + Math.cos(t) * 140, 256 + Math.sin(t) * 140, 22, 0, 7); g.stroke(); }
  g.fillStyle = 'rgba(217,195,138,.6)'; g.beginPath(); g.arc(256, 256, 60, 0, 7); g.fill();
  grain(g, w, h, 18);
});
function facadeTex(bays, floors, seed, stone) {
  const bw = 64, fh = 80, random = mulberry32(seed);
  const windows = Array.from({ length: bays * floors }, () => ({
    lit: random() < (stone ? 0.46 : 0.37),
    warm: random() < 0.73,
    brightness: random(),
    curtain: random(),
    blinds: random() < 0.34
  }));
  const make = emission => canvasTex(bays * bw, floors * fh, (g, w, h) => {
    g.fillStyle = emission ? '#000' : stone ? '#ada69a' : '#343d4b';
    g.fillRect(0, 0, w, h);
    for (let i = 0; i < bays; i++) for (let j = 0; j < floors; j++) {
      const x = i * bw, y = j * fh;
      const { lit, warm, brightness, curtain, blinds } = windows[i * floors + j];
      const edge = stone ? 9 : 7, width = bw - 2 * edge, top = 13, height = 47;
      if (!emission) {
        const panel = g.createLinearGradient(x, y, x + bw, y);
        panel.addColorStop(0, stone ? '#aea496' : '#333f51');
        panel.addColorStop(0.08, stone ? '#d8cbb5' : '#576477');
        panel.addColorStop(0.74, stone ? '#c2b5a0' : '#414b5c');
        panel.addColorStop(1, stone ? '#a69b8a' : '#2e3544');
        g.fillStyle = panel; g.fillRect(x + 1, y, bw - 2, fh - 13);
        g.fillStyle = stone ? '#887d6c' : '#262d3a'; g.fillRect(x, y + fh - 13, bw, 2);
        g.fillStyle = stone ? '#c3b6a2' : '#465166'; g.fillRect(x, y + fh - 11, bw, 3);
        g.fillStyle = stone ? '#81796d' : '#252c38'; g.fillRect(x + edge - 2, y + top - 3, width + 4, height + 7);
        g.fillStyle = stone ? '#e3d7c3' : '#687384'; g.fillRect(x + edge - 3, y + top + height, width + 6, 3);
      }
      const glass = g.createLinearGradient(x, y + top, x + width, y + top + height);
      if (lit) {
        const b = Math.round(brightness * 38);
        glass.addColorStop(0, warm ? `rgb(250,${195 + b},${123 + b})` : `rgb(${169 + b},211,233)`);
        glass.addColorStop(1, warm ? `rgb(${182 + b},${104 + b},67)` : `rgb(100,${139 + b},182)`);
      } else {
        glass.addColorStop(0, emission ? '#000' : '#435670');
        glass.addColorStop(1, emission ? '#000' : '#141d2a');
      }
      g.fillStyle = glass; g.fillRect(x + edge, y + top, width, height);
      if (!emission || lit) {
        if (blinds) {
          g.fillStyle = lit ? 'rgba(49,38,30,.27)' : 'rgba(12,16,24,.41)';
          for (let k = 5; k < 32 + curtain * 12; k += 5) g.fillRect(x + edge, y + top + k, width, 2);
        } else {
          g.fillStyle = lit ? 'rgba(65,46,34,.34)' : 'rgba(108,130,157,.19)';
          const fold = Math.floor(curtain * 9);
          g.fillRect(x + edge + 2 + fold, y + top, 6 + fold, height);
          g.fillRect(x + edge + width - 8, y + top, 5, height);
        }
        g.fillStyle = emission ? '#000' : stone ? '#7c7368' : '#323b49';
        g.fillRect(x + bw / 2 - 1, y + top, 2, height);
        g.fillRect(x + edge, y + top + 14, width, 2);
      }
    }
    if (!emission) grain(g, w, h, 9);
  });
  return [make(false), make(true)];
}

// ---------------------------------------------------------------- materials
const cream = mat(0xece3d2, { roughness: 0.85 }), creamDark = mat(0xd9cdb6, { roughness: 0.9 });
const metal = mat(0x23252a, { metalness: 0.7, roughness: 0.35 }), brass = mat(0xc99a45, { metalness: 0.9, roughness: 0.28 });
const chrome = mat(0xd8dde4, { metalness: 1, roughness: 0.12 });
const oak = mat(0xa8784a, { roughness: 0.6 });
const marble = new T.MeshStandardMaterial({ map: marbleTex, color: 0xe2dccf, roughness: 0.3, envMapIntensity: 0.3 });
const glassMat = new T.MeshStandardMaterial({ color: 0xcfe2ee, transparent: true, opacity: 0.14, roughness: 0.03, metalness: 0.2, depthWrite: false, envMapIntensity: 1.4 });

// ---------------------------------------------------------------- paisagem costeira da Cobertura
scene.fog = new T.Fog(0x11112b, 110, 330);
const COAST0 = (() => {
  const coast = new T.Group();
  coast.name = 'Paisagem costeira da Cobertura';
  coast.userData.noCol = true;
  scene.add(coast);

  const dusk = { bearing: -2.86, elevation: 0.063, sea: 0x2d4363, haze: 0x494760, glint: 0xf49a60, land: 0xffffff };
  const night = { bearing: -1.04, elevation: 0.315, sea: 0x08132b, haze: 0x181b37, glint: 0x798eec, land: 0x7587b4 };
  const toLinear = hex => new T.Color(hex).convertSRGBToLinear();
  const drawSky = (light, dark) => {
    const sky = canvasTex(1024, 512, (ctx, w, h) => {
      const gradient = ctx.createLinearGradient(0, 0, 0, h);
      const colors = dark
        ? ['#040819', '#08102c', '#171d3c', '#323047', '#292740', '#141831', '#0d162c']
        : ['#0c1739', '#202c59', '#63557b', '#a36676', '#bb7670', '#483e59', '#171e36'];
      const stops = [0, 0.31, 0.449, 0.487, 0.506, 0.56, 1];
      stops.forEach((where, i) => gradient.addColorStop(where, colors[i]));
      ctx.fillStyle = gradient;
      ctx.fillRect(0, 0, w, h);
      const sx = w * (0.5 + light.bearing / (2 * Math.PI)), sy = h * (0.5 - light.elevation / Math.PI);
      for (const center of [sx - w, sx, sx + w]) {
        ctx.save();
        ctx.translate(center, sy);
        ctx.scale(1, dark ? 0.77 : 0.37);
        const glow = ctx.createRadialGradient(0, 0, 0, 0, 0, dark ? 43 : 188);
        glow.addColorStop(0, dark ? 'rgba(161,176,234,.54)' : 'rgba(255,191,120,.80)');
        glow.addColorStop(0.34, dark ? 'rgba(114,131,190,.18)' : 'rgba(235,123,80,.43)');
        glow.addColorStop(1, 'rgba(124,93,153,0)');
        const radius = dark ? 43 : 188;
        ctx.fillStyle = glow;
        ctx.fillRect(-radius, -radius, radius * 2, radius * 2);
        ctx.restore();
      }
      const rand = mulberry32(dark ? 505 : 170);
      for (let i = 0; i < (dark ? 14 : 25); i++) {
        const x = rand() * w, y = h * (0.38 + rand() * 0.119);
        const length = 35 + rand() * 120, thickness = 1.2 + rand() * 4.6;
        const lift = (rand() - 0.5) * 5;
        ctx.fillStyle = dark ? `rgba(80,88,135,${rand() * .18})` : `rgba(105,75,105,${.09 + rand() * .24})`;
        for (const u of [x - w, x, x + w]) {
          ctx.beginPath();
          ctx.moveTo(u - length, y + lift);
          ctx.bezierCurveTo(u - length * 0.29, y - thickness, u + length * 0.38, y - thickness, u + length, y);
          ctx.bezierCurveTo(u + length * 0.33, y + thickness, u - length * 0.17, y + thickness, u - length, y + lift);
          ctx.fill();
        }
      }
      for (let i = 0; i < (dark ? 365 : 71); i++) {
        const x = rand() * w, y = (0.055 + rand() * 0.386) * h;
        const b = rand();
        ctx.fillStyle = `rgba(${b > 0.73 ? '241,209,182' : '207,221,249'},${(dark ? .28 : .12) + b * (dark ? .61 : .25)})`;
        ctx.beginPath();
        ctx.arc(x, y, 0.32 + b * 0.49, 0, 2 * Math.PI);
        ctx.fill();
      }
      // Disco parcialmente iluminado no céu noturno.
      if (dark) {
        ctx.fillStyle = '#ccd7f1';
        ctx.beginPath();
        ctx.arc(sx, sy, 5.1, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#35405f';
        ctx.beginPath();
        ctx.moveTo(sx + 1.45, sy - 4.88);
        ctx.bezierCurveTo(sx - 1.75, sy - 1, sx - 1.4, sy + 2.15, sx + 1.45, sy + 4.88);
        ctx.arc(sx, sy, 5.1, 1.282, -1.282, true);
        ctx.fill();
      }
    });
    sky.mapping = T.EquirectangularReflectionMapping;
    return sky;
  };
  const daySky = drawSky(dusk, false), nightSky = drawSky(night, true);

  const waterline = -62;
  const shoreRadius = angle => 183 + 7 * Math.cos(3 * angle - 0.4) + 4 * Math.sin(6 * angle + 1.4);
  const waveTime = { value: 0 }, darkWater = { value: 0 }, shoreMap = { value: null };
  const seaTint = { value: toLinear(dusk.sea) }, seaHaze = { value: toLinear(dusk.haze) }, glintTint = { value: toLinear(dusk.glint) };
  const lightBearing = { value: new T.Vector2(Math.cos(dusk.bearing), Math.sin(dusk.bearing)) };
  const water = new T.ShaderMaterial({
    uniforms: { time: waveTime, darkWater, seaTint, seaHaze, glintTint, lightBearing, shoreMap },
    extensions: { derivatives: true },
    polygonOffset: true, polygonOffsetUnits: 1,
    vertexShader: `
      uniform float time;
      varying vec3 seaWorld;
      void main() {
        vec3 p = position;
        p.y += 0.31 * sin(p.x * 0.058 + p.z * 0.048 - time * 0.83);
        p.y += 0.16 * sin(p.x * 0.027 - p.z * 0.066 + time * 0.64);
        vec4 world = modelMatrix * vec4(p, 1.0);
        seaWorld = world.xyz;
        gl_Position = projectionMatrix * viewMatrix * world;
      }`,
    fragmentShader: `
      uniform float time, darkWater;
      uniform vec3 seaTint, seaHaze, glintTint;
      uniform vec2 lightBearing;
      uniform sampler2D shoreMap;
      varying vec3 seaWorld;
      void main() {
        vec2 p = seaWorld.xz;
        vec2 ray = p - cameraPosition.xz;
        float distanceToEye = length(cameraPosition - seaWorld);
        float towardLight = max(0.0, dot(ray / max(length(ray), 0.1), lightBearing));
        float grazing = 1.0 - clamp((cameraPosition.y - seaWorld.y) / max(distanceToEye, 0.1), 0.0, 1.0);
        float rounded = smoothstep(145.0, 490.0, distanceToEye);

        float longWave = dot(p, vec2(0.063, 0.13)) - time * 1.18 + 0.69 * sin(p.x * 0.061 - p.y * 0.028);
        float shortWave = dot(p, vec2(-0.21, 0.44)) + time * 1.76 + 0.84 * sin(longWave * 0.83);
        float capillary = dot(p, vec2(0.8, 0.91)) - time * 2.0 + 1.21 * sin(shortWave * 0.5);
        float detail = 1.0 - smoothstep(0.34, 1.25, fwidth(shortWave));
        float fineDetail = 1.0 - smoothstep(0.45, 1.1, fwidth(capillary));
        float windPatch = sin(p.x * 0.055 + p.y * 0.034) * sin(p.y * 0.024 - p.x * 0.038);
        float swell = 0.26 * sin(longWave) + 0.39 * sin(shortWave) * detail + 0.24 * sin(capillary) * fineDetail;
        vec2 shore = texture2D(shoreMap, p / 1040.0 + 0.5).rb;
        float foam = shore.x * smoothstep(0.27, 0.83, swell * 0.94 + windPatch * 0.43 + 0.27);

        vec3 waterColor = seaTint * (1.0 + 0.25 * swell + 0.08 * windPatch);
        waterColor += vec3(0.008, 0.028, 0.032) * shore.y * (1.0 - darkWater * 0.62);
        waterColor = mix(waterColor, seaHaze, rounded * (0.38 + grazing * 0.42));
        float lightPath = pow(towardLight, 12.0) * pow(grazing, 2.7);
        float glints = smoothstep(0.10, 0.56, swell + windPatch * 0.17) * (1.0 - rounded * 0.93);
        waterColor += glintTint * lightPath * (0.023 + glints * mix(0.12, 0.19, darkWater));
        waterColor += foam * vec3(0.062, 0.101, 0.116) * (1.0 - darkWater * 0.64);
        gl_FragColor = vec4(waterColor, 1.0);
        #include <tonemapping_fragment>
        #include <encodings_fragment>
      }`
  });
  const sea = new T.Mesh(new T.PlaneGeometry(1400, 1400, 50, 50).rotateX(-Math.PI / 2), water);
  sea.name = 'Mar com ondulação e brilho direcional';
  sea.position.y = waterline;
  coast.add(sea);

  const landMaterials = [], landGeometries = [];
  const relief = canvasTex(256, 256, (ctx, w, h) => {
    const pixels = ctx.createImageData(w, h), random = mulberry32(502);
    for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
      const sx = x * 2 * Math.PI / w, sy = y * 2 * Math.PI / h;
      const outcrop = Math.sin(2 * sx + sy * 5 + Math.sin(sy * 3)) * Math.cos(sx * 3 - sy * 7);
      const gravel = Math.sin(sx * 19 + sy * 13) * Math.cos(sy * 11 - sx * 5);
      const intensity = 227 + outcrop * 15 + gravel * 7 + random() * 6;
      const i = (y * w + x) * 4;
      pixels.data.set([intensity + 2, intensity + 1, intensity, 255], i);
    }
    ctx.putImageData(pixels, 0, 0);
  }, [1, 1]);
  relief.encoding = T.LinearEncoding;

  const land = (name, columns, rows, profile) => {
    const xyz = [], rgb = [], uv = [], indices = [];
    for (let j = 0; j <= rows; j++) for (let i = 0; i <= columns; i++) {
      const { point, color } = profile(i / columns, j / rows);
      xyz.push(...point);
      uv.push(point[0] / 106, point[2] / 106);
      rgb.push(color.r, color.g, color.b);
      if (j === rows || i === columns) continue;
      const a = j * (columns + 1) + i, b = a + 1, c = a + columns + 1;
      indices.push(a, b, c, b, c + 1, c);
    }
    const geo = new T.BufferGeometry();
    geo.setAttribute('position', new T.Float32BufferAttribute(xyz, 3));
    geo.setAttribute('color', new T.Float32BufferAttribute(rgb, 3));
    geo.setAttribute('uv', new T.Float32BufferAttribute(uv, 2));
    geo.setIndex(indices);
    geo.computeVertexNormals();
    const n = geo.getAttribute('normal'), c = geo.getAttribute('color');
    const sunlight = new T.Vector3(-0.54, 0.78, 0.32).normalize(), vector = new T.Vector3();
    for (let i = 0; i < n.count; i++) {
      const lit = Math.max(0, vector.fromBufferAttribute(n, i).dot(sunlight));
      const tint = 0.79 + lit * 0.27;
      c.setXYZ(i, c.getX(i) * tint, c.getY(i) * tint, c.getZ(i) * tint);
    }
    const finish = new T.MeshBasicMaterial({ map: relief, vertexColors: true, fog: false, polygonOffset: true, polygonOffsetUnits: -1 });
    const ground = new T.Mesh(geo, finish);
    ground.name = name;
    landMaterials.push(finish);
    landGeometries.push(geo);
    coast.add(ground);
  };
  const cork = toLinear(0x57556a), basalt = toLinear(0x3b3f58), asphalt = toLinear(0x39394d);
  land('Aterro sob o casario e margem do cais', 128, 7, (u, v) => {
    const theta = (u - 0.5) * Math.PI * 2, ring = Math.round(v * 7);
    const rim = shoreRadius(theta);
    const radii = [0.014, 0.40, 0.79, 0.961, 0.976, 0.993, 1.013, 1.045];
    const heights = [3.1, 3.1, 3.1, 3.1, 2.7, -0.1, -0.75, -2.3];
    const finish = ring < 3 ? asphalt : ring === 4 ? cork : basalt;
    const variation = 0.92 + 0.085 * Math.sin(theta * 29 + 0.4) * Math.cos(theta * 18 - 0.7);
    const radius = rim * radii[ring];
    return { point: [Math.cos(theta) * radius, waterline + heights[ring], Math.sin(theta) * radius],
      color: finish.clone().multiplyScalar(variation) };
  });

  const ridge = ({ name, start, end, inlet, radius, depth, altitude, phase, colors }) => {
    const [stone, canopy, ridgeHaze] = colors.map(toLinear);
    const eastEdge = new T.Color(0xffffff);
    land(name, 78, 16, (u, inland) => {
      const theta = T.MathUtils.lerp(start, end, u);
      const headlands = Math.pow(Math.sin(Math.PI * u), 0.77);
      const plications = 0.66 + 0.18 * Math.sin(u * 16.1 + phase) + 0.105 * Math.cos(u * 32.3 - phase)
        + 0.051 * Math.sin(u * 55.0 + phase * 2);
      const roughness = Math.sin(u * 89 + inland * 14.0 + phase) * Math.cos(u * 47 - inland * 25);
      const front = radius + inlet * (0.66 * Math.cos(u * 11.1 + phase) + 0.27 * Math.sin(u * 20.9))
        + 12 * Math.pow(Math.abs(u - 0.5) * 2, 2);
      const d = front + depth * inland;
      const profile = Math.pow(Math.sin(Math.PI * inland), 0.92) * (0.82 + 0.33 * inland);
      const y = waterline - 1.2 + headlands * profile * (altitude * plications + roughness * 2.3);
      const color = stone.clone().lerp(canopy, T.MathUtils.smoothstep(y, waterline + 1.0, waterline + 22));
      color.lerp(ridgeHaze, 0.13 + inland * 0.34).lerp(eastEdge, Math.max(0, roughness) * 0.014);
      return { point: [Math.cos(theta) * d, y, Math.sin(theta) * d], color };
    });
  };
  ridge({ name: 'Serra costeira ao fundo', start: -3.60, end: 0.62, inlet: 18, radius: 322, depth: 136,
    altitude: 117, phase: 2.9, colors: [0x43445f, 0x53506d, 0x6e6481] });
  ridge({ name: 'Costão oeste, com duas enseadas', start: -3.51, end: -1.97, inlet: 20, radius: 219, depth: 109,
    altitude: 103, phase: 1.33, colors: [0x4d455b, 0x3d4b57, 0x5e5772] });
  ridge({ name: 'Ponta leste e cristas arborizadas', start: -1.36, end: 0.33, inlet: 21, radius: 237, depth: 121,
    altitude: 99, phase: 4.1, colors: [0x545064, 0x414e5d, 0x6b5e7b] });
  ridge({ name: 'Ilhas baixas da enseada', start: -1.88, end: -1.54, inlet: 9, radius: 250, depth: 60,
    altitude: 38, phase: 0.41, colors: [0x474254, 0x414b52, 0x5a576e] });

  // A máscara nasce da interseção da malha com o nível médio do mar.
  shoreMap.value = canvasTex(512, 512, (ctx, w, h) => {
    ctx.fillStyle = '#000';
    ctx.fillRect(0, 0, w, h);
    const outline = new Path2D();
    for (const geo of landGeometries) {
      const a = geo.getAttribute('position'), triangles = geo.index.array;
      for (let i = 0; i < triangles.length; i += 3) {
        let intersections = 0;
        for (let j = 0; j < 3; j++) {
          const v = triangles[i + j], n = triangles[i + (j + 1) % 3];
          const y0 = a.getY(v), y1 = a.getY(n);
          if ((y0 < waterline) === (y1 < waterline)) continue;
          const t = (waterline - y0) / (y1 - y0);
          const x = w * (0.5 + T.MathUtils.lerp(a.getX(v), a.getX(n), t) / 1040);
          const y = h * (0.5 - T.MathUtils.lerp(a.getZ(v), a.getZ(n), t) / 1040);
          if (intersections++ === 0) outline.moveTo(x, y);
          else outline.lineTo(x, y);
        }
      }
    }
    ctx.globalCompositeOperation = 'lighter';
    ctx.lineJoin = ctx.lineCap = 'round';
    for (const width of [12, 8, 4]) {
      ctx.lineWidth = width;
      ctx.strokeStyle = 'rgba(0,0,255,.24)';
      ctx.stroke(outline);
    }
    ctx.lineWidth = 1.65;
    ctx.strokeStyle = '#f60000';
    ctx.stroke(outline);
  });
  shoreMap.value.encoding = T.LinearEncoding;

  const foundation = new T.Mesh(new T.BoxGeometry(29.72, 2.79, 31.9), mat(0x38394a));
  foundation.name = 'Fundação do salão junto ao aterro';
  foundation.position.set(0, -57.68, -6.1);
  coast.add(foundation);

  function setLight(isNight) {
    const look = isNight ? night : dusk;
    darkWater.value = Number(isNight);
    seaTint.value.copy(toLinear(look.sea));
    seaHaze.value.copy(toLinear(look.haze));
    glintTint.value.copy(toLinear(look.glint));
    lightBearing.value.set(Math.cos(look.bearing), Math.sin(look.bearing));
    const landTint = toLinear(look.land);
    for (const material of landMaterials) material.color.copy(landTint);
  }
  return { daySky, nightSky, setLight, setTime: t => { waveTime.value = t; } };
})();
const SKY0 = COAST0.daySky;
scene.background = SKY0;

// Edifícios sem colisão. As peças de cada setor compartilham material para
// manter baixo o número de chamadas quando o jogador olha para a cidade.
{
  const facades = [facadeTex(8, 16, 1, false), facadeTex(8, 16, 2, false), facadeTex(8, 16, 3, true)];
  const city = new T.Group();
  city.name = 'Casario da Cobertura';
  scene.add(city);
  const districts = Array.from({ length: 8 }, () => ({ roofs: [], masts: [], lenses: [], services: [] }));
  const masonry = vcol({ roughness: 0.89, envMapIntensity: 0.22 });
  const hardware = vcol({ roughness: 0.63, metalness: 0.27 });
  const aviationRed = new T.MeshBasicMaterial({ vertexColors: true, toneMapped: false });
  const concrete = [
    [0x3d4552, 0x687381, 0x49525f],
    [0x53525a, 0x807980, 0x62636e],
    [0xa29683, 0xd3c6af, 0xb4a995],
  ];
  const part = (list, geometry, color) => list.push([geometry, color]);
  const block = (list, color, w, h, d, x, y, z) =>
    part(list, new T.BoxGeometry(w, h, d).translate(x, y, z), color);
  const beam = (list, color, radius, from, to) => {
    const a = new T.Vector3(...from), b = new T.Vector3(...to);
    const direction = b.clone().sub(a);
    const rotation = new T.Quaternion().setFromUnitVectors(new T.Vector3(0, 1, 0), direction.clone().normalize());
    const m = new T.Matrix4().compose(a.lerp(b, 0.5), rotation, new T.Vector3(1, direction.length(), 1));
    part(list, new T.CylinderGeometry(radius, radius, 1, 5, 1, true).applyMatrix4(m), color);
  };
  const cornice = (parts, w, d, colors, wall = 0.57) => {
    const [body, cap, deck] = colors;
    block(parts, deck, w + 0.29, 0.21, d + 0.29, 0, -0.08, 0);
    for (const s of [-1, 1]) {
      block(parts, body, w, wall, 0.26, 0, wall / 2, s * (d / 2 - 0.11));
      block(parts, body, 0.26, wall, d - 0.48, s * (w / 2 - 0.11), wall / 2, 0);
      block(parts, cap, w + 0.19, 0.09, 0.4, 0, wall + 0.035, s * (d / 2 - 0.1));
      block(parts, cap, 0.4, 0.09, d - 0.59, s * (w / 2 - 0.1), wall + 0.035, 0);
    }
  };
  const roofFinish = (pieces, w, d, colors) => {
    const [, cap, deck] = colors;
    const lapping = new T.Color(deck).lerp(new T.Color(0x191e27), 0.17).getHex();
    const gravel = new T.Color(deck).lerp(new T.Color(cap), 0.29).getHex();
    const insetW = w - 0.62, insetD = d - 0.62;
    const seams = Math.round(w / 2.7);
    for (let i = 1; i < seams; i++)
      block(pieces, lapping, 0.046, 0.023, insetD, insetW * (i / seams - 0.5), 0.033, 0);
    for (const sign of [-1, 1]) {
      const x = sign * (w / 2 - 0.71), z = sign * (d / 2 - 0.77);
      block(pieces, gravel, insetW, 0.026, 0.48, 0, 0.035, z);
      block(pieces, gravel, 0.41, 0.026, insetD - 1.05, x, 0.035, 0);
      block(pieces, lapping, 0.31, 0.045, 0.31, x, 0.056, z);
      for (let slat = -1; slat <= 1; slat++)
        block(pieces, cap, 0.028, 0.022, 0.24, x + slat * 0.065, 0.086, z);
    }
  };
  const mast = (parts, lenses, type) => {
    const galvanized = type === 2 ? 0x7d8086 : 0x646f7a;
    block(parts, 0x4a4f58, 1.39, 0.2, 1.39, 0, 0.121, 0);
    const lower = [[-0.58, 0.22, -0.33], [0.58, 0.22, -0.33], [0, 0.22, 0.67]];
    const upper = [[-0.17, 4.98, -0.1], [0.17, 4.98, -0.1], [0, 4.98, 0.19]];
    const level = (leg, y) => lower[leg].map((v, i) => T.MathUtils.lerp(v, upper[leg][i], y));
    for (let leg = 0; leg < 3; leg++) {
      const next = (leg + 1) % 3;
      beam(parts, galvanized, 0.048, lower[leg], upper[leg]);
      for (let rung = 0; rung < 4; rung++) {
        const low = rung / 4, high = (rung + 1) / 4;
        beam(parts, 0x59636d, 0.03, level(leg, low), level(next, low));
        beam(parts, galvanized, 0.035, level(leg, low), level(next, high));
      }
    }
    part(parts, new T.CylinderGeometry(0.075, 0.12, 1.26, 8).translate(0, 5.26, 0), galvanized);
    beam(parts, galvanized, 0.04, [-0.74, 4.9, 0], [0.74, 4.9, 0]);
    for (const s of [-1, 1]) block(parts, 0xa9adb0, 0.12, 0.62, 0.11, s * 0.63, 4.9, 0);
    part(parts, new T.CylinderGeometry(0.27, 0.31, 0.18, 8).translate(0, 5.86, 0), 0x4d515b);
    part(lenses, new T.CylinderGeometry(0.2, 0.25, 0.28, 8).translate(0, 6.09, 0), 0xff2713);
    part(parts, new T.CylinderGeometry(0.1, 0.21, 0.08, 8).translate(0, 6.25, 0), 0x933529);
  };
  const serviceHouse = (parts, x, z, w, d, colors) => {
    const [body, cap, deck] = colors;
    block(parts, deck, w + 0.38, 0.31, d + 0.36, x, 0.179, z);
    block(parts, body, w, 1.94, d, x, 1.22, z);
    block(parts, cap, w + 0.3, 0.12, d + 0.34, x, 2.24, z);
    const crown = new T.CylinderGeometry(0.65, Math.SQRT1_2, 0.26, 4, 1)
      .rotateY(Math.PI / 4).scale(w + 0.31, 1, d + 0.35).translate(x, 2.42, z);
    part(parts, crown, deck);
    const door = x - w * 0.24, face = z + d / 2;
    block(parts, 0x202935, 0.94, 1.58, 0.065, door, 1.04, face + 0.028);
    block(parts, 0x697683, 0.79, 1.44, 0.065, door, 1.05, face + 0.058);
    block(parts, 0x9b9fa6, 0.13, 0.04, 0.068, door + 0.22, 0.98, face + 0.106);
    block(parts, cap, 1.18, 0.09, 0.25, door, 1.9, face + 0.09);
    const vent = x + w * 0.19;
    block(parts, 0x303640, w * 0.35, 0.68, 0.052, vent, 1.47, face + 0.024);
    for (let slat = 0; slat < 5; slat++)
      part(parts, new T.BoxGeometry(w * 0.33, 0.042, 0.105).rotateX(-0.33)
        .translate(vent, 1.21 + slat * 0.13, face + 0.086), 0x8b9499);
    const outlet = x - w * 0.21;
    part(parts, new T.CylinderGeometry(0.19, 0.23, 0.56, 8).translate(outlet, 2.72, z - d * 0.22), 0x5f6570);
    part(parts, new T.CylinderGeometry(0.27, 0.28, 0.09, 8).translate(outlet, 3, z - d * 0.22), 0x79818b);
  };
  const publish = (name, parts, material, parent = city) => {
    const mesh = new T.Mesh(mergeGeos(parts), material);
    mesh.name = name;
    parent.add(mesh);
  };
  const facadeMaterial = ([map, emissiveMap], intensity) => {
    for (const texture of [map, emissiveMap]) {
      texture.wrapS = texture.wrapT = T.RepeatWrapping;
      texture.needsUpdate = true;
    }
    return new T.MeshStandardMaterial({
      map, emissive: 0xffffff, emissiveMap, emissiveIntensity: intensity, roughness: 0.81, envMapIntensity: 0.24
    });
  };
  // A variação por prédio vai no UV, mantendo compartilhadas as texturas da cidade.
  const facadeUV = (geometry, u, v, offset = [0, 0]) => {
    const uv = geometry.getAttribute('uv');
    for (let i = 0; i < uv.count; i++) uv.setXY(i, uv.getX(i) * u + offset[0], uv.getY(i) * v + offset[1]);
    return geometry;
  };
  const facadeBox = (w, h, depth, offset) => {
    const geometry = new T.BoxGeometry(w, h, depth);
    const uv = geometry.getAttribute('uv');
    const offsetU = Math.floor(offset[0] * 8) / 8;
    const offsetV = Math.floor(offset[1] * 16) / 16;
    const floors = Math.max(1, Math.round(h / 3)) / 16;
    // As faces opostas do BoxGeometry têm a mesma largura física e o mesmo passo da caixilharia.
    for (let i = 0; i < uv.count; i++) {
      const frontage = i < 8 ? depth : w;
      const bays = Math.max(1, Math.round(frontage / 2.5)) / 8;
      uv.setXY(i, uv.getX(i) * bays + offsetU, uv.getY(i) * floors + offsetV);
    }
    return geometry;
  };
  const buildings = facades.map(maps => facadeMaterial(maps, 0.9));
  const cr = mulberry32(42);
  for (let i = 0; i < 80; i++) {
    const a = cr() * Math.PI * 2, d = 52 + cr() * 110, x = Math.cos(a) * d, z = Math.sin(a) * d;
    if (Math.abs(x) < 14 && z > 26 && z < 70) continue;
    if (Math.abs(x) < 30 && z < -14 && z > -100) continue;
    const h = d < 120 ? 22 + cr() * 38 : 40 + cr() * 70;
    const w = 9 + cr() * 13, depth = w * (0.7 + cr() * 0.6), type = Math.floor(cr() * facades.length);
    // Mantém a sequência da distribuição, com fase comum para as duas texturas.
    const offset = [cr(), cr()];
    cr(); cr();
    const top = -64 + h + cr() * 4, rotation = cr() * 0.4;
    const hasMast = cr() < 0.4, hasServiceHouse = cr() < 0.5;
    const wall = new T.Mesh(facadeBox(w, h, depth, offset), buildings[type]);
    wall.name = 'Prédio do horizonte ' + (i + 1);
    wall.position.set(x, top - h / 2, z);
    wall.rotation.y = rotation;
    wall.userData.cityRoof = { hasMast, hasServiceHouse };
    city.add(wall);
    const sector = districts[Math.floor(a / (Math.PI / 4))];
    const roofs = [], masts = [], lenses = [], services = [];
    const colors = concrete[type];
    cornice(roofs, w, depth, colors);
    roofFinish(roofs, w, depth, colors);
    // A cinta sob a laje sombreia o encontro com os painéis do último pavimento.
    block(roofs, colors[0], w + 0.15, 0.26, depth + 0.15, 0, -0.39, 0);
    if (hasMast) mast(masts, lenses, type);
    if (hasServiceHouse)
      serviceHouse(services, hasMast ? w * 0.23 : -w * 0.12, -depth * 0.12, w * 0.37, depth * 0.34, colors);
    for (const [key, parts] of Object.entries({ roofs, masts, lenses, services })) {
      for (const piece of parts) {
        piece[0].rotateY(rotation).translate(x, top, z);
        sector[key].push(piece);
      }
    }
  }
  for (const [i, sector] of districts.entries()) {
    const suffix = ' do setor ' + (i + 1);
    if (sector.roofs.length) publish('Platibandas, rufos e lajes' + suffix, sector.roofs, masonry);
    if (sector.masts.length) publish('Torres de comunicação treliçadas' + suffix, sector.masts, hardware);
    if (sector.lenses.length) publish('Balizas vermelhas das antenas' + suffix, sector.lenses, aviationRed);
    if (sector.services.length) publish('Casas técnicas com portas e venezianas' + suffix, sector.services, masonry);
  }

  const sniper = new T.Group();
  sniper.name = 'Prédio sob o posto do sniper';
  sniper.position.set(0, 17, 41);
  scene.add(sniper);
  const wall = new T.Mesh(facadeBox(18, 80, 14, [0, 0]), facadeMaterial(facadeTex(8, 16, 9, false), 0.92));
  wall.name = 'Fachadas do prédio do sniper';
  wall.position.y = -40;
  sniper.add(wall);
  const podium = [];
  cornice(podium, 18.15, 14.15, concrete[0], 0.52);
  roofFinish(podium, 18.15, 14.15, concrete[0]);
  block(podium, 0x424e59, 18.22, 0.29, 14.22, 0, -0.31, 0);
  for (const y of [-3.35, -6.35]) block(podium, 0x616e7b, 18.17, 0.16, 14.17, 0, y, 0);
  publish('Platibanda e cornijas do posto', podium, masonry, sniper);

  // A torre técnica sobe da laje até a mureta do posto, que fica atrás da
  // fachada principal. O remate não passa à frente nem acima da mureta.
  const upper = [];
  block(upper, 0x73767a, 5.4, 8.75, 2.65, 0, 4.39, 5.09);
  block(upper, 0x535b64, 5.52, 0.22, 2.78, 0, 0.20, 5.09);
  block(upper, 0x949aa2, 5.50, 0.12, 2.68, 0, 8.69, 5.12);
  for (const y of [2.83, 5.75]) block(upper, 0x909399, 5.49, 0.106, 2.7, 0, y, 5.10);
  for (const sign of [-1, 1]) {
    const x = sign * 2.703;
    for (const y of [1.70, 4.63, 7.39]) {
      block(upper, 0x434a51, 0.047, 0.53, 1.30, x, y, 5.10);
      for (let blade = -2; blade <= 2; blade++)
        block(upper, 0x8f969d, 0.078, 0.031, 1.22, x + sign * 0.023, y + blade * 0.082, 5.10);
    }
  }
  block(upper, 0x3d444c, 1.20, 2.17, 0.09, 0, 1.16, 6.428);
  block(upper, 0x5e6872, 1.02, 2.02, 0.045, 0, 1.15, 6.487);
  block(upper, 0xb2b6b7, 0.14, 0.044, 0.055, 0.28, 1.12, 6.525);
  publish('Torre técnica ligada à mureta do posto', upper, masonry, sniper);

  const base = new T.Group();
  base.name = 'Embasamento inferior da festa';
  scene.add(base);
  const facade = facadeTex(12, 14, 21, true), height = 56;
  const facadeFinish = facadeMaterial(facade, 0.55);
  for (const [name, w, x, z, yaw] of [
    ['sul', 29.6, 0, 9.8, 0], ['norte', 29.6, 0, -22, Math.PI],
    ['oeste', 31.8, -14.8, -6.1, -Math.PI / 2], ['leste', 31.8, 14.8, -6.1, Math.PI / 2]
  ]) {
    const panel = new T.Mesh(facadeUV(new T.PlaneGeometry(w, height), w / 29.6, 1), facadeFinish);
    panel.name = 'Fachada ' + name + ' sob a festa';
    panel.position.set(x, -0.5 - height / 2, z);
    panel.rotation.y = yaw;
    base.add(panel);
  }
  const bands = [], fixtures = [], diffusers = [];
  for (let k = 1; k < 14; k++) {
    const y = -0.5 - k * 4;
    block(bands, 0xb1a38d, 29.93, 0.10, 32.13, 0, y + 0.09, -6.1);
    block(bands, 0x6c6257, 29.83, 0.13, 32.03, 0, y - 0.027, -6.1);
  }
  for (const x of [-14.6, -9.7, -4.9, 4.9, 9.7, 14.6])
    block(bands, 0x8e8270, 0.29, 55.9, 0.16, x, -28.48, 9.85);
  for (const z of [-4.9, 0, 4.9])
    block(bands, 0x8e8270, 0.16, 55.9, 0.29, -14.85, -28.48, z);

  const lensProfile = [[0, -0.555], [0.053, -0.533], [0.075, -0.48],
    [0.075, 0.48], [0.053, 0.533], [0, 0.555]].map(([r, y]) => new T.Vector2(r, y));
  const lensShape = new T.LatheGeometry(lensProfile, 8).scale(1, 1, 0.46).translate(0, 0, 0.142);
  const lamp = (x, y, z, yaw) => {
    const parts = [], lens = [];
    block(parts, 0x53443a, 0.24, 1.27, 0.12, 0, 0, 0.061);
    for (const s of [-1, 1]) {
      block(parts, 0x80674e, 0.24, 0.096, 0.158, 0, s * 0.582, 0.083);
      block(parts, 0x80674e, 0.036, 1.12, 0.09, s * 0.1, 0, 0.106);
    }
    part(lens, lensShape.clone(), 0xffc089);
    for (const [pieces, target] of [[parts, fixtures], [lens, diffusers]]) {
      for (const piece of pieces) {
        piece[0].rotateY(yaw).translate(x, y, z);
        target.push(piece);
      }
    }
  };
  for (let k = 0; k < 4; k++) {
    const y = -2.2 - k * 4;
    for (const x of [-14.6, -9.7, -4.9, 4.9, 9.7, 14.6]) lamp(x, y, 9.93, 0);
    for (const z of [-4.9, 0, 4.9]) lamp(-14.93, y, z, -Math.PI / 2);
  }
  publish('Cintas, cornijas e juntas dos pavimentos', bands, masonry, base);
  publish('Carcaças e tampas das luminárias lineares', fixtures, hardware, base);
  publish('Difusores arredondados das luminárias lineares', diffusers,
    new T.MeshBasicMaterial({ color: new T.Color(1.65, 1.65, 1.65), vertexColors: true, toneMapped: false }), base);
}

// ---------------------------------------------------------------- rooftop floor + slab
const floor = new T.Mesh(new T.PlaneGeometry(30, 20), new T.MeshStandardMaterial({ map: floorTex, normalMap: MIRA_SURFACE_NORMAL(T, floorTex), normalScale: new T.Vector2(0.32, 0.32), roughness: 0.42, envMapIntensity: 0.3 }));
floor.rotation.x = -Math.PI / 2; floor.receiveShadow = true; scene.add(floor);
const lowStoneMap = canvasTex(512, 256, (g, w, h) => {
  const random = mulberry32(1377);
  g.fillStyle = '#ddd0bd'; g.fillRect(0, 0, w, h);
  for (let i = 0; i < 1900; i++) {
    g.fillStyle = i % 3 ? 'rgba(88,75,60,.08)' : 'rgba(248,238,222,.23)';
    g.fillRect(random() * w, random() * h, 0.8 + random() * 5, 0.6 + random() * 2);
  }
  for (let j = 1; j < 5; j++) {
    const y = j * h / 5;
    g.fillStyle = '#c5b7a5'; g.fillRect(0, y - 1, w, 2);
    g.fillStyle = '#ede0cc'; g.fillRect(0, y + 1, w, 1);
  }
}, [1, 1]);
const lowStone = new T.MeshStandardMaterial({
  map: lowStoneMap, normalMap: MIRA_SURFACE_NORMAL(T, lowStoneMap),
  normalScale: new T.Vector2(0.26, 0.26), roughness: 0.87, envMapIntensity: 0.23
});
const fasciaStone = mat(0xbda993, { roughness: 0.82 });
const satinBrass = mat(0xa9764d, { roughness: 0.47, metalness: 0.46 });
const agedBronze = mat(0x484248, { roughness: 0.52, metalness: 0.44 });
const lowerFinish = vcol({ roughness: 0.84, emissive: 0x9b6744, emissiveIntensity: 0.23 });

function stoneParapetFace(parent, width, x=0) {
  const core=add(MIRA_BEVELED_PANEL(T,width-.012,.989,.338,.010),lowStone,x,.5,0,{parent});
  core.name='Núcleo de pedra do parapeito';
  const joints=[], colors=[0xcdbba3,0xd6c4ae,0xc3af97,0xc8b79f,0xd5c2a9];
  const stride=1.13;
  for(const side of [-1,1]){
    for(let row=0;row<4;row++){
      let index=0;
      for(let start=-width/2-(row%2)*stride/2;start<width/2;start+=stride,index++){
        const l=Math.max(-width/2+.007,start+.010),r=Math.min(width/2-.007,start+stride-.010);
        if(r-l<.038)continue;
        const stone=MIRA_BEVELED_PANEL(T,r-l-.006,.200,.041,.007);
        stone.translate(x+(l+r)/2,.154+row*.225,side*.178);
        joints.push([stone,colors[(index+row+side+colors.length)%colors.length]]);
      }
    }
    joints.push([MIRA_BEVELED_PANEL(T,width-.04,.061,.066,.012)
      .translate(x,.035,side*.173),0xbaaa95]);
  }
  const face=add(mergeGeos(joints),vcol({roughness:.88}),0,0,0,{parent,cast:false});
  face.name='Fiadas alternadas nas duas faces do parapeito';
}

const poolZ = -17.9, poolHalfWidth = 4.5, poolHalfDepth = 2.5;
const penthouseHeight = DH - 0.46;
{
  const facade = new T.Group();
  facade.name = 'Fachada baixa entre a festa e o terraço';
  scene.add(facade);
  const fit = { parent: facade, cast: false };
  const ledge = add(MIRA_BEVELED_PANEL(T, 30.55, 0.466, 32.75, 0.036),
    lowStone, 0, -0.26, -6.1, fit);
  ledge.name = 'Borda chanfrada da laje sobre a rua';
  const drip = add(MIRA_BEVELED_PANEL(T, 30.69, 0.057, 32.89, 0.018),
    fasciaStone, 0, -0.521, -6.1, fit);
  drip.name = 'Cimalha inferior com pingadeira';

  const opening = { left: -1.26, right: 4.26, bottom: 0.204, top: 3.229 };
  const outline = new T.Shape();
  outline.moveTo(-15.3, 0); outline.lineTo(15.3, 0); outline.lineTo(15.3, 4.3);
  outline.lineTo(-15.3, 4.3); outline.closePath();
  const aperture = new T.Path();
  aperture.moveTo(opening.left, opening.bottom); aperture.lineTo(opening.left, opening.top);
  aperture.lineTo(opening.right, opening.top); aperture.lineTo(opening.right, opening.bottom);
  aperture.closePath();
  outline.holes.push(aperture);
  const exterior = new T.ExtrudeGeometry(outline, { depth: 0.5, bevelEnabled: false });
  const uv = exterior.getAttribute('uv');
  for (let i = 0; i < uv.count; i++) uv.setXY(i, uv.getX(i) / 5.5, uv.getY(i) / 4.3);
  add(exterior, lowStone, 0, 0, -10.5, { parent: facade, occ: true }).name = 'Alvenaria com abertura para a sala baixa';

  const core = [
    [-14.78, 14.78, 0, penthouseHeight, -22, -11.50],
    [-14.78, opening.left, 0, penthouseHeight, -11.50, -10.50],
    [opening.right, 14.78, 0, penthouseHeight, -11.50, -10.50],
    [opening.left, opening.right, 0, opening.bottom, -11.50, -10.50],
    [opening.left, opening.right, opening.top, penthouseHeight, -11.50, -10.50],
  ].map(([l, r, b, t, back, front]) => [
    new T.BoxGeometry(r - l, t - b, front - back).translate((l + r) / 2, (b + t) / 2, (back + front) / 2), 0xd8ccb9
  ]);
  add(mergeGeos(core), vcol({ roughness: 0.90 }), 0, 0, 0, { ...fit, occ: true })
    .name = 'Miolo da cobertura baixa com recuo para a sala';
  col(-15.5, -11, 15.5, -9.95);

  // A abertura do deck acompanha o contorno da piscina.
  const concrete = mat(0xf2ebde), sideWidth = 15.6 - poolHalfWidth;
  for (const sign of [-1, 1])
    box(sideWidth, 0.5, 13.4, concrete, sign * (poolHalfWidth + sideWidth / 2), DH - 0.25, -15.3, { occ: true });
  for (const [from, to] of [[-22, poolZ - poolHalfDepth], [poolZ + poolHalfDepth, -8.6]])
    box(poolHalfWidth * 2, 0.5, to - from, concrete, 0, DH - 0.25, (from + to) / 2, { occ: true });

  add(MIRA_BEVELED_PANEL(T, 31.09, .098, .119, .022), agedBronze, 0, DH - .515, -8.74, fit)
    .name = 'Perfil do beiral';
  const stripLight = mat(0xffdcb0, { roughness: .39, emissive: 0xffb974, emissiveIntensity: 1.22 });
  const diffuser = [];
  for (let i = 0; i < 15; i++)
    diffuser.push([new T.BoxGeometry(2.056, .029, .046).translate(-14.49 + i * 2.07, DH - .522, -8.662), 0xffe5c3]);
  add(mergeGeos(diffuser), vcol({ roughness: .36, emissive: 0xffbc87, emissiveIntensity: 1.22 }),
    0, 0, 0, fit).name = 'Difusores do perfil de iluminação';

  const lathe = (profile, n=14) => new T.LatheGeometry(profile.map(([r,y]) => new T.Vector2(r,y)), n);
  const downTrim = lathe([[.070, -.018], [.096, -.018], [.113, -.009], [.115, .004], [.103, .026],
    [.082, .032], [.073, .025], [.070, -.018]], 18);
  const downLens = lathe([[0, .001], [.047, .001], [.068, .009], [.072, .027], [0, .027]], 18);
  const downCases = [], downGlass = [];
  for (const x of [-13.5, -12, 0, 1.5, 3, 4.2, -4.6]) {
    downCases.push([downTrim.clone().translate(x, DH - 0.51, -9.3), 0xa18d7c]);
    downGlass.push([downLens.clone().translate(x, DH - 0.51, -9.3), 0xffe4bf]);
    pool(x, -9.2, 1.0, 0xffc98a, 0.45);
  }
  add(mergeGeos(downCases), vcol({ roughness: .43, metalness: .41 }), 0, 0, 0, fit).name = 'Sete anéis das luminárias embutidas';
  add(mergeGeos(downGlass), stripLight, 0, 0, 0, fit).name = 'Sete lentes recuadas sob a laje';

  const window = new T.Group();
  window.name = 'Janela baixa com sala e quatro folhas';
  window.position.set(1.5, 0, -10);
  facade.add(window);
  const roomFit = { parent: window, cast: false };
  const panel = (w, h, d, corner, x, y, z) => MIRA_BEVELED_PANEL(T,w,h,d,corner).translate(x,y,z);
  const windowMetal = [], brasswork = [];
  const geometryBox = (w,h,d,x,y,z) => new T.BoxGeometry(w,h,d).translate(x,y,z);
  for (const x of [-2.733, 2.733]) {
    windowMetal.push([panel(.105, 2.945, .152, .014, x, 1.716, .008), 0x6e5c52]);
    windowMetal.push([panel(.077, 2.855, .192, .013, x * .971, 1.718, -.046), 0x45414a]);
  }
  for (const [y, h, d] of [[.227, .092, .217], [2.644, .069, .121], [3.209, .071, .144]]) {
    windowMetal.push([panel(5.57, h, d, .015, 0, y, .008), 0x645851]);
  }
  const divisions = [-2.68, -1.34, 0, 1.34, 2.68];
  for (const x of divisions.slice(1,-1)) {
    windowMetal.push([panel(.080, 2.941, .104, .012, x, 1.718, .001), 0x534746]);
    windowMetal.push([panel(.023, 2.822, .031, .006, x, 1.713, .068), 0x817167]);
  }
  for (let i=0; i<4; i++) {
    const x=divisions[i+1]-.113;
    brasswork.push([panel(.046,.124,.024,.008,x,1.28,.066),0xaa774e]);
    brasswork.push([panel(.039,.071,.040,.008,x-.012,1.278,.092),0xc29564]);
  }
  add(mergeGeos(windowMetal), vcol({ roughness: .52, metalness: .40 }), 0, 0, 0, roomFit).name='Caixilho com travessas, vedação e soleira';
  add(mergeGeos(brasswork), satinBrass, 0, 0, 0, roomFit).name='Quatro puxadores de latão';

  const positions=[], paneUv=[], indices=[];
  for (const [y0,y1] of [[.277,2.606],[2.678,3.163]]) for(let i=0;i<4;i++){
    const lo=divisions[i]+.042,hi=divisions[i+1]-.042,v=positions.length/3;
    positions.push(lo,y0,-.028,hi,y0,-.028,hi,y1,-.028,lo,y1,-.028);
    paneUv.push(0,0,1,0,1,1,0,1);
    indices.push(v,v+1,v+2,v,v+2,v+3);
  }
  const glassGeo=new T.BufferGeometry();
  glassGeo.setAttribute('position',new T.Float32BufferAttribute(positions,3));
  glassGeo.setAttribute('uv',new T.Float32BufferAttribute(paneUv,2));
  glassGeo.setIndex(indices);glassGeo.computeVertexNormals();
  const glaze=canvasTex(128, 128, (g,w,h)=>{
    const veil=g.createLinearGradient(0,0,w,h);
    veil.addColorStop(0,'rgba(177,209,232,.12)');veil.addColorStop(.37,'rgba(174,203,225,.15)');
    veil.addColorStop(.51,'rgba(234,242,249,.43)');veil.addColorStop(.60,'rgba(192,216,233,.15)');
    veil.addColorStop(1,'rgba(182,208,227,.21)');
    g.fillStyle=veil;g.fillRect(0,0,w,h);
  });
  add(glassGeo,new T.MeshStandardMaterial({ map:glaze,color:0xc9e1ed,transparent:true,
    opacity:.48,roughness:.22,metalness:.07,side:T.DoubleSide,depthWrite:false,envMapIntensity:.5 }),
    0,0,0,roomFit).name='Oito vidros com reflexão fosca';

  const roomCorners=[
    [geometryBox(5.5,2.972,.039,0,1.718,-1.459), 0xb89b7b],
    [geometryBox(5.507,.043,1.401,0,.222,-.754), 0x84634d],
    [geometryBox(5.507,.044,1.437,0,3.203,-.75), 0xbfaa94],
    ...[-1,1].map(side=>[geometryBox(.043,2.961,1.412,side*2.730,1.715,-.755),0x94816e]),
  ];
  for(let i=0;i<29;i++)roomCorners.push([
    geometryBox(.064,2.86,.035,-2.644+i*.188,1.732,-1.428),[0x885d40,0x956849,0x7d523c][i%3]
  ]);
  add(mergeGeos(roomCorners),lowerFinish,0,0,0,roomFit).name='Paredes, piso e ripado da sala em recuo';
  const furnishings=[
    [panel(1.71,.26,.46,.035,-1.51,.413,-1.12),0x584454],
    [panel(1.63,.14,.46,.030,-1.51,.601,-1.104),0xaa6959],
    [panel(1.67,.46,.16,.034,-1.51,.797,-1.321),0xb9765e],
    [panel(.49,.96,.41,.025,1.91,.714,-1.17),0x635043],
    [panel(.55,.061,.48,.015,1.91,1.207,-1.174),0xb99365],
    [panel(.584,.664,.035,.018,-1.12,1.867,-1.390),0x4e3d51],
    [panel(.451,.510,.021,.014,-1.12,1.868,-1.362),0xc5aa92],
    [panel(.273,.233,.016,.025,-1.05,1.911,-1.342),0xa75050],
  ];
  for(const dx of [-.66,.66])for(const z of [-1.267,-.961])
    furnishings.push([geometryBox(.068,.078,.071,-1.51+dx,.270,z),0x5d4a45]);
  for(const [i,x] of [-2.04,-1.68,-1.19,-.91].entries()){
    furnishings.push([MIRA_BEVELED_PANEL(T,.27,.274,.138,.029).rotateZ(i%2?-.075:.064).translate(x,.788,-1.220),
      [0x544c62,0xab7856,0xcab59d,0x7f585c][i]]);
  }
  for(let i=0;i<6;i++)furnishings.push([panel(.042,.125+i%3*.026,.128,.009,
    1.754+i*.047,1.334,-1.27),[0x6e9b9a,0xbb7255,0x8d6e96][i%3]]);
  furnishings.push([lathe([[0,0],[.107,0],[.123,.021],[.14,.134],[.134,.161],[.117,.161],[0,.14]])
    .translate(.22,.245,-1.08),0xae7161]);
  for(let i=0;i<7;i++)furnishings.push([folhaGeo(.105,i+.7,.44,.12)
    .scale(.42,1,1.73).rotateX(.43).rotateY(i*2.19)
    .translate(.22+Math.sin(i*2.19)*.07,.486+i%3*.083,-1.08+Math.cos(i*2.19)*.09),
    [0x637963,0x86a471,0x57796a][i%3]]);
  add(mergeGeos(furnishings),lowerFinish,0,0,0,roomFit).name='Banco estofado, almofadas, livros e vaso da sala';

  const textiles = new T.MeshStandardMaterial({
    color:0xb38f7d,roughness:.93,side:T.DoubleSide,emissive:0x9a604c,emissiveIntensity:.29
  });
  for(const x of [-2.458,2.458]){
    const curtain = new T.PlaneGeometry(.37,2.85,15,11);
    const v=curtain.getAttribute('position');
    for(let i=0;i<v.count;i++){
      const s=v.getX(i)/.37+.5, t=v.getY(i)/2.85+.5;
      v.setXYZ(i,v.getX(i)*(1+.17*(1-t)),v.getY(i)+.022*(1-t)*Math.cos(s*7.5),.044*Math.sin(s*10.5*Math.PI));
    }
    curtain.computeVertexNormals();
    add(curtain,textiles,x,1.748,-.285,roomFit).name='Cortina franzida';
  }
  const shades=[], sockets=[];
  for(const x of [-1.17,1.28]){
    shades.push([lathe([[.101,0],[.134,0],[.120,.039],[.057,.149],[.041,.155],[.030,.155],[.081,.039],[.101,0]])
      .translate(x,2.69,-.78),0xffca8f]);
    sockets.push([new T.CylinderGeometry(.012,.012,.366,8).translate(x,3.004,-.78),0x5f4a43]);
  }
  add(mergeGeos(shades),stripLight,0,0,0,roomFit).name='Duas luminárias pendentes';
  add(mergeGeos(sockets),agedBronze,0,0,0,roomFit).name='Cabos das luminárias da sala';
  pool(1.5, -8.6, 2.6, 0xffb36a, 0.35);

  const picture = new T.Group();
  picture.name = 'Quadro do sol e do mar';
  picture.position.set(-13.2,1.9,-10);
  facade.add(picture);
  const artFit = {parent:picture,cast:false};
  add(MIRA_BEVELED_PANEL(T,1.02,1.26,.091,.038),agedBronze,0,0,.052,artFit).name='Moldura com chanfro externo';
  add(MIRA_BEVELED_PANEL(T,.944,1.188,.038,.017),satinBrass,0,0,.099,artFit).name='Friso interno dourado';
  add(MIRA_BEVELED_PANEL(T,.905,1.143,.023,.007),mat(0xe2d8c0,{roughness:.91}),0,0,.115,artFit)
    .name='Passe-partout de linho';
  const art = canvasTex(384, 512, (g,w,h)=>{
    const r=mulberry32(177);
    g.fillStyle='#e1d5bb';g.fillRect(0,0,w,h);
    g.save();g.scale(w/384,h/512);
    g.fillStyle='#ac3334';g.beginPath();g.arc(191,204,111,0,7);g.fill();
    g.fillStyle='#a35a4d';g.fillRect(78,267,227,6);
    g.fillStyle='#293c56';
    g.beginPath();g.moveTo(31,370);g.bezierCurveTo(108,313,176,378,245,345);
    g.quadraticCurveTo(283,327,348,337);g.lineTo(348,404);g.lineTo(31,405);g.closePath();g.fill();
    for(let i=0;i<1600;i++){
      g.fillStyle=i%3?'rgba(249,226,190,.14)':'rgba(53,37,33,.11)';
      const x=r()*384,y=r()*512;g.fillRect(x,y,1+r()*6,1+r()*1.6);
    }
    g.restore();
  });
  const paintingMaterial=new T.MeshStandardMaterial({
    map:art,normalMap:MIRA_SURFACE_NORMAL(T,art),normalScale:new T.Vector2(.21,.21),roughness:.89
  });
  add(new T.PlaneGeometry(.819,1.034),paintingMaterial,0,0,.135,artFit).name='Tela pigmentada com relevo de linho';

  const sconceEnds = [
    [lathe([[.047,-.179],[.077,-.179],[.097,-.158],[.091,-.126],[.073,-.112],[.053,-.112]],18),0xb7865a],
    [lathe([[.053,.123],[.074,.123],[.090,.136],[.093,.155],[.081,.184],[.053,.184]],18),0xb7865a],
  ];
  const sconceSleeve=mergeGeos(sconceEnds);
  const sconceGlass=lathe([[.040,-.116],[.059,-.112],[.067,-.097],[.071,.079],[.063,.113],[.044,.124]],16);
  for(const x of [-14.3,-12.1]){
    const lamp=new T.Group();lamp.name='Arandela de latão com difusor estriado';
    lamp.position.set(x,2.31,-10);facade.add(lamp);
    const option={parent:lamp,cast:false};
    add(MIRA_BEVELED_PANEL(T,.174,.356,.043,.022),agedBronze,0,0,.03,option);
    add(sconceSleeve,satinBrass,0,0,.148,option).name='Berço torneado da arandela';
    add(sconceGlass,stripLight,0,0,.148,option).name='Difusor fosco da arandela';
    const lines=[];
    for(let i=0;i<13;i++){
      const a=Math.PI*i/12;
      lines.push([new T.CylinderGeometry(.0033,.0033,.177,5).translate(.071*Math.cos(a),-.008,.148+.071*Math.sin(a)),0xffd3ae]);
    }
    add(mergeGeos(lines),stripLight,0,0,0,option).name='Estrias verticais do vidro';
    pool(x,-9.6,.8,0xffb36a,.4);
  }
}

// ---------------------------------------------------------------- glass runs (office walls, railings)
const partitionGlass=new T.MeshStandardMaterial({color:0xcad5d9,roughness:0.23,metalness:0.04,
  transparent:true,opacity:0.19,side:T.DoubleSide,depthWrite:false,envMapIntensity:0.49});
function glassRun(x0,z0,x1,z1,h,rail,y0=0) {
  const len=Math.hypot(x1-x0,z1-z0),n=Math.max(1,Math.round(len/1.59)),step=len/n;
  const frame=new T.Group();
  frame.name=rail?'Guarda-corpo de vidro':'Divisória de vidro do escritório';
  frame.position.set((x0+x1)/2,y0,(z0+z1)/2);
  frame.rotation.y=-Math.atan2(z1-z0,x1-x0);scene.add(frame);
  const fit={parent:frame,cast:false},panes=[],posts=[];
  for(let i=0;i<=n;i++){
    const x=i*step-len/2;
    posts.push([new T.BoxGeometry(0.057,h-0.018,0.057).translate(x,h/2,0),0x5d545a]);
    posts.push([new T.BoxGeometry(0.109,0.039,0.116).translate(x,0.032,0),0x8d766a]);
    if(i<n){
      const y=h>2?1.11:0.053,end=h-0.083;
      if(h>2)panes.push([new T.PlaneGeometry(step-0.061,y-0.165).translate(x+step/2,(y+0.12)*0.5,0),0xffffff]);
      panes.push([new T.PlaneGeometry(step-0.061,end-y-0.034).translate(x+step/2,(y+end)*0.5+0.012,0),0xffffff]);
    }
  }
  const glass=add(mergeGeos(panes),partitionGlass,0,0,0,fit);
  glass.name=rail?'Painéis da balaustrada':'Vidros da divisória';glass.renderOrder=3;
  add(mergeGeos(posts),vcol({roughness:0.57,metalness:0.36}),0,0,0,fit);
  box(len+0.045,0.038,0.067,metal,0,0.052,0,fit);
  if(rail){
    add(MIRA_BEVELED_PANEL(T,len+0.08,0.055,0.106,0.012),oak,0,h+0.027,0,fit);
    box(len,0.011,0.018,glow(0xffc890,1.36),0,h-0.013,0.034,fit);
  }else{
    box(len+0.065,0.064,0.071,metal,0,h-0.026,0,fit);
    box(len,0.026,0.048,metal,0,1.113,0,fit);
  }
}
glassRun(5, -9.95, 5, -3, 2.8); col(4.92, -9.95, 5.08, -3);
glassRun(5, -3, 6.2, -3, 2.8); glassRun(7.8, -3, 14.6, -3, 2.8);
box(1.666,0.078,0.087,metal,7,2.759,-3,{cast:false});
box(1.583,0.022,0.125,brass,7,0.021,-3,{cast:false});
col(5, -3.08, 6.2, -2.92); col(7.8, -3.08, 14.6, -2.92);
add(MIRA_BEVELED_PANEL(T,.286,2.786,6.986,.014),lowStone,14.85,1.4,-6.45,{occ:true})
  .name='Fechamento leste do escritório em placas de pedra';
add(MIRA_BEVELED_PANEL(T,.046,.144,6.989,.013),fasciaStone,14.697,.084,-6.45,{cast:false})
  .name='Rodapé de pedra no escritório';
{
  const parquet=canvasTex(768,512,(c,w,h)=>{
    const random=mulberry32(579);
    c.fillStyle='#69554a';c.fillRect(0,0,w,h);
    for(let row=0;row<25;row++){
      const height=h/25,y=row*height;
      for(let i=-1;i<8;i++){
        const length=w/7,x=(i+(row%4)*0.245)*length;
        const shade=Math.floor(random()*25),warm=8+Math.floor(random()*13);
        c.fillStyle='rgb('+[142+shade+warm,109+shade,88+shade].join(',')+')';
        c.fillRect(x+0.75,y+0.55,length-1.4,height-1.05);
        for(let k=0;k<7;k++){
          const q=y+1.4+random()*(height-2.4);
          c.strokeStyle=k%2?'rgba(217,173,131,.19)':'rgba(103,73,57,.19)';
          c.lineWidth=0.6+random()*0.6;c.beginPath();c.moveTo(x+2,q);
          c.bezierCurveTo(x+length*0.4,q+0.8,x+length*0.67,q-0.7,x+length-2,q+0.3);c.stroke();
        }
      }
    }
  });
  const floor=new T.Mesh(new T.PlaneGeometry(9.6,6.9).rotateX(-Math.PI/2),
    new T.MeshStandardMaterial({map:parquet,roughness:0.66,envMapIntensity:0.31}));
  floor.name='Parquet do escritório';floor.position.set(9.8,0.021,-6.45);floor.receiveShadow=true;scene.add(floor);
}
glassRun(-15, 9.85, 15, 9.85, 1.05, true); glassRun(-14.85, -9.95, -14.85, 9.85, 1.05, true); glassRun(14.85, -3, 14.85, 9.85, 1.05, true);
// Lanternas com armação, dobradiças e vela protegida por vidro.
const lanternFrame = (() => {
  const parts = [
    [new T.BoxGeometry(0.34,0.033,0.34).translate(0,0.023,0),0x44333a],
    [new T.BoxGeometry(0.326,0.039,0.326).translate(0,0.559,0),0x44333a],
    [new T.CylinderGeometry(0.089,0.212,0.064,4).rotateY(Math.PI/4).translate(0,0.609,0),0x55413f],
    [new T.TorusGeometry(0.042,0.008,4,10).translate(0,0.669,0),0x9c764c],
  ];
  for (const a of [-1,1]) for (const b of [-1,1]) {
    parts.push([new T.BoxGeometry(0.019,0.506,0.02).translate(a*0.151,0.294,b*0.151),0x574944]);
    parts.push([new T.BoxGeometry(0.026,0.023,0.026).translate(a*0.14,0.015,b*0.14),0x816855]);
  }
  for(const y of [0.197,0.447])
    parts.push([new T.CylinderGeometry(0.011,0.011,0.063,7).translate(-0.131,y,0.155),0xa18259]);
  parts.push([new T.BoxGeometry(0.04,0.016,0.024).translate(0.126,0.336,0.153),0xa57849]);
  return mergeGeos(parts);
})();
const lanternAlloy = vcol({roughness:0.5,metalness:0.45});
const lanternPanels = new T.BoxGeometry(0.286,0.492,0.286);
const lanternGlaze = new T.MeshStandardMaterial({color:0xd7cbc4,transparent:true,opacity:0.19,roughness:0.18,depthWrite:false});
const lanternWax = new T.LatheGeometry([[0,0],[0.051,0],[0.057,0.015],[0.055,0.111],
  [0.053,0.138],[0.036,0.142],[0.031,0.131],[0,0.128]].map(p=>new T.Vector2(...p)),10);
const lanternFlame = new T.SphereGeometry(0.023,9,6).scale(0.76,1.58,0.76);
const waxLight = mat(0xf0d2a7,{roughness:0.84,emissive:0xffb45a,emissiveIntensity:0.22});
const lanternFlameMat = glow(0xffb040,5.6);
function lantern(x, z, s = 1, lv = 0) {
  const g = new T.Group(); g.name='Lanterna de piso da Cobertura';
  g.position.set(x, LVY(lv), z); g.scale.setScalar(s); scene.add(g);
  add(lanternFrame,lanternAlloy,0,0,0,{parent:g,cast:false});
  const window = add(lanternPanels,lanternGlaze,0,0.296,0,{parent:g,cast:false});window.receiveShadow=false;
  add(lanternWax,waxLight,0,0.046,0,{parent:g,cast:false});
  const fl=add(lanternFlame,lanternFlameMat,0,0.205,0,{parent:g,cast:false});fl.receiveShadow=false;FLAMES.push(fl);
  const p = pool(x, z, 1.1 * s, 0xffa850, 0.4, LVY(lv) + 0.022); POOLS.push(p);
  colR(x, z, 0.2 * s, lv); return g;
}
const FLAMES = [], POOLS = [];
for (const x of [-11.2, -6.4, 2.7, 9.3, 12.3]) lantern(x, 9.45);
for (const z of [-4.3, -0.5, 1.2]) lantern(-14.45, z);
lantern(-12.7, 8.95, 1.3); lantern(14.4, 3.5); lantern(14.4, -1.2);

// Bar e lounge da Cobertura.
const groundFit=parent=>({parent,cast:false});
const groundGlass=new T.MeshStandardMaterial({color:0xeadbd4,roughness:0.19,metalness:0.04,
  transparent:true,opacity:0.31,depthWrite:false,envMapIntensity:0.45});
const bottleShape=groundTurn([[0,0],[0.039,0],[0.049,0.015],[0.046,0.164],[0.04,0.185],
  [0.018,0.208],[0.014,0.267],[0.019,0.274],[0,0.275]],11);
function groundCocktail(name,x,y,z,fill,parent,stemmed=true){
  const glass=groundGroup(name,x,y,z,parent),fit=groundFit(glass),base=stemmed?0.065:0;
  if(stemmed){
    const foot=groundTurn([[0,0],[0.043,0],[0.048,0.007],[0.025,0.014],[0.01,0.021],
      [0.006,0.067],[0.021,0.074],[0,0.074]],12);
    add(foot,groundGlass,0,0,0,fit);
  }
  add(groundShell(stemmed?0.119:0.093,0.104,stemmed?0.119:0.093,15),groundGlass,0,base,0,fit);
  const wide=stemmed?0.051:0.038;
  const juice=groundTurn([[0,0.024],[wide*0.65,0.024],[wide,0.075],[0,0.075]],13);
  const liquid=add(juice,mat(fill,{roughness:0.35,emissive:fill,emissiveIntensity:0.17}),0,base,0,fit);
  liquid.name='Líquido de '+name.toLowerCase();
  return {glass,liquid};
}
const bar=groundGroup('Bar da Cobertura',-7.5,0,-6.8);
{
  const fit=groundFit(bar),trim=mat(0xae8461,{roughness:0.53,metalness:0.43});
  const dark=mat(0x504043,{roughness:0.67}),ribbed=[];
  add(groundPanel(6.86,0.927,0.746,0.07),walnut,0,0.516,0,{parent:bar});
  add(groundPanel(7.18,0.084,0.975,0.027),marble,0,1.071,0.02,{parent:bar}).name='Tampo do bar';
  add(groundPanel(6.87,0.127,0.768,0.04),dark,0,0.099,0,fit);
  for(let i=0;i<52;i++){
    const x=-3.268+i*(6.536/51);
    ribbed.push([new T.BoxGeometry(0.076,0.712,0.046).translate(x,0.504,0.394),
      [0x96684d,0xa47858,0x875e4c,0xa07557][i%4]]);
  }
  add(mergeGeos(ribbed),vcol({roughness:0.74}),0,0,0,fit).name='Frente canelada do bar';
  H.barStrip=box(6.78,0.023,0.017,glow(0xffbe7c,1.48),0,0.987,0.429,fit);
  box(6.81,0.038,0.032,trim,0,0.157,0.42,fit);
  cyl(0.027,0.027,6.63,trim,0,0.195,0.51,fit,10).rotation.z=Math.PI/2;
  for(const x of [-3.21,-1.56,0,1.56,3.21])
    cyl(0.021,0.024,0.155,trim,x,0.195,0.448,fit,8).rotation.x=Math.PI/2;
  col(-11.1,-9.95,-3.9,-6.3);pool(-7.5,-6,3.2,0xff9a40,0.34);

  const hutch=groundGroup('Estante iluminada do bar',0,0,-3.015,bar),hf=groundFit(hutch);
  add(groundPanel(7.17,2.51,0.203,0.034),walnut,0,1.61,-0.055,{parent:hutch});
  const back=canvasTex(256,160,(c,w,h)=>{
    const gradient=c.createLinearGradient(0,0,0,h);
    gradient.addColorStop(0,'#5e3c32');gradient.addColorStop(0.47,'#94563b');gradient.addColorStop(1,'#633e35');
    c.fillStyle=gradient;c.fillRect(0,0,w,h);
    for(let x=1;x<w;x+=14){c.fillStyle='rgba(245,169,105,.16)';c.fillRect(x,0,1,h);}
  });
  add(new T.PlaneGeometry(6.79,2.14),new T.MeshBasicMaterial({map:back}),0,1.678,0.055,hf);
  const bottles=[],labels=[],random=mulberry32(17),shoppers=[0x4a6b51,0x965540,0xb88a58,0x5a746e,0xc2a586,0x705755];
  const squat=groundTurn([[0,0],[0.059,0],[0.065,0.033],[0.062,0.117],[0.043,0.143],
    [0.018,0.158],[0.019,0.201],[0,0.201]],10);
  const cap=new T.CylinderGeometry(0.019,0.019,0.026,7);
  for(let row=0;row<3;row++){
    const y=0.915+row*0.6;
    add(groundPanel(6.84,0.043,0.365,0.013),dark,0,y,0.129,hf);
    box(6.77,0.016,0.023,glow(0xffbf88,0.88),0,y-0.033,0.283,hf);
    for(let i=0;i<22;i++){
      const x=(i-10.5)*0.299+(random()-0.5)*0.041,z=0.154+(random()-0.5)*0.039;
      const low=i%5===0||i%5===3, scale=0.83+random()*0.46,h=low?0.201:0.275;
      const color=shoppers[(i*3+row+Math.floor(random()*5))%shoppers.length];
      bottles.push([(low?squat:bottleShape).clone().scale(1,scale,1).translate(x,y+0.026,z),color]);
      bottles.push([cap.clone().translate(x,y+0.025+h*scale,z),[0xc4a378,0x766064,0x695b52][i%3]]);
      labels.push({x, y:y+.025+(.056*scale), z, radius:low?.065:.050,
        height:.065*scale, design:(i+row)%4, yaw:(random()-.5)*.25});
    }
  }
  add(mergeGeos(bottles),vcol({roughness:0.44,metalness:0.10,envMapIntensity:0.42}),0,0,0,hf)
    .name='Vidro e cápsulas das garrafas';
  hutch.add(MIRA_BOTTLE_LABELS(T, canvasTex, labels));
  for(const x of [-3.49,-1.73,0,1.73,3.49])
    box(0.081,2.35,0.115,trim,x,1.634,0.102,hf);

  for(const [i,[x,color]] of [[-2.7,0xb95154],[-1.4,0xe4bb64],[1.4,0x8dbbae],[2.9,0xd5a274]].entries()){
    const drink=groundCocktail('Taça do bar '+(i+1),x,1.129,0.171,color,bar);
    H.barGlass.push(drink.liquid);
    if(i===0)H.barRedGlass=drink.glass;
  }
  const pergola=groundGroup('Pórtico e pendentes do bar',0,0,0,bar),pf=groundFit(pergola);
  for(const x of [-3.5,3.5])box(0.13,0.15,3.57,metal,x,3.29,-1.4,pf);
  for(const [i,z] of [0.2,-0.62,-1.58,-2.68].entries())
    box(7.17,i?0.086:0.13,0.103,metal,0,3.28,z,pf);
  for(const x of [-2.3,0,2.3]){
    const lamp=groundGroup('Pendente do balcão',x,2.333,0.2,pergola),lf=groundFit(lamp);
    cyl(0.009,0.009,0.805,metal,0,0.545,0,lf,6);
    add(groundTurn([[0.16,-0.102],[0.177,-0.057],[0.172,0.023],[0.118,0.099],[0.05,0.148],
      [0.037,0.15],[0.101,0.085],[0.145,0.012],[0.146,-0.095]],19),
      mat(0xb59068,{roughness:0.52,metalness:0.32}),0,0,0,lf);
    cyl(0.134,0.133,0.018,glow(0xffd6a4,1.86),0,-0.094,0,lf,17);
  }
  for(const [i,x] of [-2.35,-1.30,1.45,2.4].entries()){
    const stool=groundGroup('Banco de bar '+(i+1),x,0,0.75,bar),sf=groundFit(stool);
    add(groundTurn([[0,0],[0.165,0],[0.175,0.023],[0.141,0.043],[0.041,0.058],[0.028,0.113],
      [0.025,0.667],[0.084,0.731],[0.092,0.74]],13),trim,0,0.01,0,sf);
    add(groundTurn([[0,0],[0.185,0],[0.201,0.024],[0.197,0.064],[0.177,0.079],[0,0.084]],18),
      mat(0x714e45,{roughness:0.89}),0,0.744,0,sf);
    const rail=new T.TorusGeometry(0.133,0.013,6,17).rotateX(Math.PI/2);
    add(rail,trim,0,0.31,0,sf);
    for(const side of [-1,1])box(0.011,0.009,0.126,trim,side*0.082,0.308,0,sf);
  }
}
const tellDrink=groundCocktail('Coquetel verde do barman',0,1.129,0.246,0x54e996,bar).glass;

{
  const grille=groundGroup('Torre de ripas do bar',-2.7,0,-8.7),fit=groundFit(grille);
  box(1.029,3.56,2.44,mat(0x664d40,{roughness:0.73}),0,1.8,0,{parent:grille,occ:true});
  const laths=[];
  for(let i=0;i<10;i++){
    const x=(i-4.5)*0.104;
    laths.push([new T.BoxGeometry(0.069,3.55,0.051).translate(x,1.793,1.25),
      [0x7d5848,0x92694e,0xa47654,0x805d49][i%4]]);
  }
  for(const s of [-1,1])for(let i=0;i<22;i++)
    laths.push([new T.BoxGeometry(0.05,3.55,0.064).translate(s*0.536,1.794,(i-10.5)*0.106),
      [0x805843,0xa07755,0x8a624a][i%3]]);
  add(mergeGeos(laths),vcol({roughness:0.66}),0,0,0,fit).name='Ripas da torre';
  add(groundPanel(1.188,0.081,2.577,0.032),walnut,0,3.604,0,fit);
  box(1.133,0.079,2.545,metal,0,0.053,0,fit);
  col(-3.25,-9.95,-2.15,-7.45);
}

const lounge=groundGroup('Lounge da Cobertura',0,0,0);
const sofaM=mat(0xd0c0aa,{roughness:0.91});
const cushM=mat(0xc5a059,{roughness:0.88}),cushM2=mat(0xb97253,{roughness:0.89}),cushM3=mat(0x567367,{roughness:0.9});
const rugDesk=canvasTex(512,512,(c,w,h)=>{
  const random=mulberry32(77);
  c.fillStyle='#675866';c.fillRect(0,0,w,h);
  for(const [r,co,lw] of [[241,'#986f70',19],[217,'#d0a380',3],[208,'#ad807a',5],[169,'#806373',2]]){
    c.strokeStyle=co;c.lineWidth=lw;c.beginPath();c.arc(w*0.5,h*0.5,r,0,Math.PI*2);c.stroke();
  }
  c.strokeStyle='#af8582';c.lineWidth=1.4;
  for(let i=0;i<36;i++){
    const a=i*Math.PI*2/36;c.beginPath();
    for(const [j,[s,r]] of [[0,199],[0.04,186],[0,179],[-0.04,186],[0,199]].entries()){
      const x=256+Math.cos(a+s)*r,y=256+Math.sin(a+s)*r;
      if(j)c.lineTo(x,y);else c.moveTo(x,y);
    }
    c.stroke();
  }
  for(let i=0;i<2600;i++){
    c.fillStyle=i%2?'rgba(42,31,38,.20)':'rgba(224,197,160,.15)';
    c.fillRect(random()*w,random()*h,0.8+random()*1.7,0.85);
  }
});
add(new T.CircleGeometry(3.02,42).rotateX(-Math.PI/2),new T.MeshStandardMaterial({map:rugDesk,roughness:0.96}),
  -10,0.016,5,groundFit(lounge)).name='Tapete tecido do lounge';
// Almofada macia. O volume infla entre as bordas e comprime nos cantos.
const loungePillow = new T.SphereGeometry(1, 20, 14);
{
  const vertices = loungePillow.attributes.position;
  const soften = (value, power) => Math.sign(value) * Math.pow(Math.abs(value), power);
  for (let i = 0; i < vertices.count; i++) {
    const x = vertices.getX(i), y = vertices.getY(i), z = vertices.getZ(i);
    vertices.setXYZ(i, .203 * soften(x, .43), .171 * soften(y, .47),
      .066 * soften(z, .78) * (1 - .12 * Math.abs(y)));
  }
  loungePillow.computeVertexNormals();
}
function groundSofa(name,x,z,width,seats,ry,body=sofaM) {
  const frame=groundGroup(name,x,0,z,lounge),fit=groundFit(frame),base=mat(0x665149,{roughness:0.72});
  frame.rotation.y=ry;
  add(groundPanel(width-0.08,0.273,0.868,0.064),base,0,0.223,0,{parent:frame});
  const pitch=(width-0.20)/seats;
  const piping=MIRA_UPHOLSTERY_PIPING(T,pitch-.065,.669,.045,.008);
  const seam=mat(body.color.clone().multiplyScalar(.67).getHex(),{roughness:.91,polygonOffset:true,polygonOffsetFactor:-1});
  for(let i=0;i<seats;i++){
    const x=(i-(seats-1)*0.5)*pitch;
    const seat=add(groundPanel(pitch-0.018,0.112,0.711,0.044),body,x,0.392,-0.073,fit);
    seat.name=name+' assento '+(i+1);
    add(piping,seam,x,.471,-.073,fit).userData.noCol=true;
    const back=add(groundPanel(pitch-0.025,0.438,0.185,0.045),body,x,0.643,0.344,fit);
    back.rotation.x=-0.135;
    if(seats===1)continue;
    const c=add(loungePillow,[cushM,cushM2,cushM3][i%3],x-0.11,0.634,0.187,fit);
    c.name='Almofada do lounge '+(H.cush.length+1);
    c.rotation.set(-0.18,0.12*(i%2?1:-1),0.11*(i%2?1:-1),'YXZ');H.cush.push(c);
  }
  for(const s of [-1,1]){
    const x=s*(width/2-0.056);
    const arm=add(groundPanel(0.183,0.355,0.846,0.051),body,x,0.422,0,fit);
    arm.name=name+' braço '+(s===1?'direito':'esquerdo');
    for(const z of [-0.346,0.339]){
      add(groundPanel(0.09,0.123,0.11,0.012),base,x-s*0.047,0.071,z,fit);
      box(0.094,0.012,0.113,brass,x-s*0.047,0.012,z,fit);
    }
  }
  blob(0,0,width+0.3,1.36,0.39,frame);
}
groundSofa('Sofá principal',-10,8.1,4,4,Math.PI);col(-12.1,7.6,-7.9,8.6);
groundSofa('Sofá lateral',-13.9,4.6,3.2,3,-Math.PI/2);col(-14.4,3,-13.4,6.2);
groundSofa('Poltrona do lounge',-7.2,6.6,0.76,1,Math.PI/2+0.5,cushM);colR(-7.2,6.6,0.45);

{
  const table=groundGroup('Mesa de centro do lounge',-10,0,5,lounge),fit=groundFit(table);
  const trim=mat(0x8f7457,{roughness:0.57,metalness:0.42});
  add(groundTurn([[0,0.009],[0.327,0.009],[0.352,0.036],[0.337,0.071],[0.227,0.101],
    [0.138,0.124],[0.101,0.316],[0.18,0.379],[0,0.386]],24),trim,0,0,0,fit);
  const top=add(groundTurn([[0,0],[0.691,0],[0.725,0.017],[0.725,0.040],[0.699,0.072],[0,0.072]],38),
    marble,0,0.38,0,{parent:table});
  top.name='Tampo da mesa de centro';
  const tray=add(groundPanel(0.307,0.019,0.231,0.019),trim,-0.22,0.459,-0.25,fit);
  tray.name='Bandeja do lounge';tray.rotation.y=0.11;
  const ice=groundGroup('Balde do lounge',0.25,0.454,-0.16,table),iceFit=groundFit(ice);
  H.iceBucket=add(groundTurn([[0,0],[0.081,0],[0.094,0.014],[0.12,0.161],[0.122,0.181],
    [0.107,0.181],[0.104,0.158],[0.082,0.029],[0,0.028]],19),
    mat(0xa3a4a0,{roughness:0.35,metalness:0.67}),0,0,0,iceFit);
  H.iceBucket.name='Casco do balde do lounge';
  for(const side of [-1,1]){
    add(new T.TorusGeometry(0.033,0.008,5,11).rotateY(Math.PI/2),trim,side*0.117,0.123,0,iceFit);
  }
  const iceBits=[],random=mulberry32(88);
  for(let i=0;i<10;i++){
    const a=i*2.399,r=0.076*Math.sqrt((i+1)/10),g=new T.BoxGeometry(0.04,0.045,0.036);
    iceBits.push([g.rotateY(a).rotateX(random()).translate(Math.cos(a)*r,0.141+random()*0.023,Math.sin(a)*r),
      i%2?0xb8d1d3:0xe0e5da]);
  }
  add(mergeGeos(iceBits),vcol({roughness:0.43}),0,0,0,iceFit);
  H.ctBottle=add(bottleShape,mat(0x3c6655,{roughness:0.33,emissive:0x395549,emissiveIntensity:0.10}),
    0.033,0.06,0.012,iceFit);
  H.ctBottle.name='Champanhe da mesa de centro';H.ctBottle.rotation.z=-0.25;
  cyl(0.018,0.019,0.049,trim,0,0.259,0,groundFit(H.ctBottle),9);
  for(const [i,y] of [0.454,0.509].entries()){
    const book=groundGroup('Livro do lounge '+(i+1),-0.283,y,0.192,table),bf=groundFit(book);
    book.rotation.y=i?-0.18:0.09;
    const cover=mat(i?0x48546d:0x895958,{roughness:0.82});
    for(const face of [0.003,i?0.036:0.043])
      add(groundPanel(0.283-i*0.02,0.011,0.215-i*0.018,0.009),cover,0,face,0,bf);
    box(0.246-i*0.02,i?0.025:0.032,0.195-i*0.017,mat(0xd5c7a8,{roughness:0.94}),0.005,0.024,0,bf);
    box(0.015,0.043,0.212-i*0.019,cover,-0.129+i*0.010,0.025,0,bf);
    if(i)H.ctBook2=book;else H.ctBook1=book;
  }
  for(const [x,z] of [[0.12,0.286],[-0.396,-0.08]]){
    add(groundTurn([[0,0],[0.055,0],[0.061,0.013],[0.038,0.026],[0,0.027]],12),
      trim,x,0.452,z,fit);
    cyl(0.031,0.034,0.075,waxLight,x,0.509,z,fit,10);
    const flame=add(lanternFlame,lanternFlameMat,x,0.563,z,fit);
    FLAMES.push(flame);H.ctFlames.push(flame);
  }
  blob(0,0,1.65,1.65,0.41,table);col(-10.7,4.3,-9.3,5.7);pool(-10,5,1.6,0xffa850,0.35);
}

const lampShade=new T.MeshStandardMaterial({color:0xfff0d0,emissive:0xffc070,emissiveIntensity:1.8,
  roughness:0.86,side:T.DoubleSide});
const loungeLight=groundGroup('Luminária do lounge',-13.9,0,2.1,lounge);
const lampMesh=groundGroup('Cúpula inclinável do lounge',0,1.459,0,loungeLight);
{
  const fit=groundFit(loungeLight),head=groundFit(lampMesh);
  add(groundTurn([[0,0],[0.192,0],[0.206,0.022],[0.196,0.045],[0.078,0.067],[0.032,0.088],
    [0.023,1.415],[0.048,1.472]],19),brass,0,0.011,0,fit);
  const shade=groundTurn([[0.301,0],[0.297,0.034],[0.264,0.187],[0.203,0.344],
    [0.19,0.366],[0.184,0.356],[0.195,0.336],[0.252,0.175],[0.289,0.028],[0.292,0]],40);
  const p=shade.attributes.position;
  for(let i=0;i<p.count;i++){
    const x=p.getX(i),z=p.getZ(i),a=Math.atan2(x,z),k=1+0.017*Math.cos(a*20);
    p.setXYZ(i,x*k,p.getY(i),z*k);
  }
  shade.computeVertexNormals();
  add(shade,lampShade,0,0,0,head);
  for(const [y,r] of [[0.009,0.298],[0.357,0.19]])
    add(new T.TorusGeometry(r,0.012,5,36).rotateX(Math.PI/2),brass,0,y,0,head);
  cyl(0.027,0.024,0.085,brass,0,0.379,0,head,10);
  cyl(0.048,0.051,0.057,lampShade,0,0.048,0,head,14);
}
const lampLight=new T.PointLight(0xffc070,1.4,5,2);
lampLight.position.set(0,1.48,0);loungeLight.add(lampLight);
const lampPool=pool(-13.9,2.1,1.6,0xffb060,0.5);
col(-14.15,1.85,-13.65,2.35);blob(0,0,0.6,0.6,0.4,loungeLight);

// Pista parquet com bordas de latão e luminárias suspensas.
const danceHall=groundGroup('Pista da Cobertura',4.5,0,4);
{
  const fit=groundFit(danceHall);
  const frame=mat(0x745a55,{roughness:0.69}),trim=mat(0xb19769,{roughness:0.51,metalness:0.5});
  const floor=add(new T.PlaneGeometry(6.88,5.88).rotateX(-Math.PI/2),
    new T.MeshStandardMaterial({map:herringTex,roughness:0.46,envMapIntensity:0.42}),
    0,0.017,0,fit);
  floor.name='Parquet da pista';
  for(const s of [-1,1]){
    box(7.044,0.022,0.082,frame,0,0.015,s*2.991,fit);
    box(0.082,0.022,6.00,frame,s*3.493,0.015,0,fit);
    box(6.91,0.008,0.016,trim,0,0.024,s*2.931,fit);
    box(0.016,0.008,5.88,trim,s*3.432,0.024,0,fit);
  }
  const corners=[];
  for(const x of [-3.469,3.469])for(const z of [-2.969,2.969])
    corners.push([new T.BoxGeometry(0.129,0.009,0.129).translate(x,0.028,z),0xbda273]);
  add(mergeGeos(corners),vcol({roughness:0.61,metalness:0.39}),0,0,0,fit);
  pool(4.5,4,4.2,0xffa070,0.3);

  const wiring=groundGroup('Cordões de luz da pista',0,0,0,danceHall),wf=groundFit(wiring);
  const lights=[],mounts=[],posts=[[-3.5,-3],[3.5,-3],[3.5,3],[-3.5,3]];
  for(const [x,z] of posts){
    add(groundPanel(0.261,0.043,0.251,0.021),metal,x,0.032,z,wf);
    cyl(0.035,0.048,3.07,metal,x,1.545,z,wf,8);
    cyl(0.057,0.059,0.105,trim,x,0.081,z,wf,10);
    cyl(0.054,0.036,0.084,trim,x,3.073,z,wf,10);
    colR(x+4.5,z+4,0.08);
  }
  const bulb=groundTurn([[0,-0.084],[0.025,-0.073],[0.038,-0.051],[0.033,-0.029],[0.015,-0.013],[0.015,0]],
    8);
  for(const [a,b] of [[0,2],[1,3],[0,1],[2,3],[0,3],[1,2]]){
    const [from,to]=[posts[a],posts[b]],points=[];
    const n=Math.round(Math.hypot(to[0]-from[0],to[1]-from[1])/0.64);
    for(let i=0;i<=n;i++){
      const t=i/n,x=from[0]+(to[0]-from[0])*t,z=from[1]+(to[1]-from[1])*t;
      const y=3.067-0.44*Math.sin(Math.PI*t);
      points.push(new T.Vector3(x,y,z));
      if(i&&i<n){
        mounts.push([new T.CylinderGeometry(0.017,0.018,0.034,6).translate(x,y-0.013,z),0x72615a]);
        lights.push([bulb.clone().translate(x,y-0.024,z),i%4?0xffdeae:0xffbf8c]);
      }
    }
    wiring.add(new T.Line(new T.BufferGeometry().setFromPoints(points),new T.LineBasicMaterial({color:0x413640})));
  }
  add(mergeGeos(lights),new T.MeshBasicMaterial({vertexColors:true,toneMapped:false,
    color:new T.Color(1.53,1.50,1.42)}),0,0,0,wf);
  add(mergeGeos(mounts),vcol({roughness:0.72,metalness:0.21}),0,0,0,wf);
}

{
  const booth=groundGroup('Cabine do DJ',6.5,0,8.3),fit=groundFit(booth);
  const dark=mat(0x3b333c,{roughness:0.51,metalness:0.20});
  const edge=mat(0x827b7c,{roughness:0.53,metalness:0.37});
  const wood=mat(0x654846,{roughness:0.71}),shell=mat(0x282932,{roughness:0.62});
  add(groundPanel(1.564,0.857,0.664,0.049),dark,0,0.499,0,{parent:booth});
  add(groundPanel(1.62,0.062,0.718,0.030),edge,0,0.989,0,{parent:booth}).name='Tampo da cabine do DJ';
  for(const x of [-0.674,0.674])for(const z of [-0.24,0.24])box(0.092,0.119,0.107,dark,x,0.067,z,fit);
  const grille=[];
  for(let i=0;i<23;i++)
    grille.push([new T.BoxGeometry(0.037,0.617,0.038).translate((i-11)*0.067,0.523,-0.341),
      [0x684b49,0x785656,0x583e43][i%3]]);
  add(mergeGeos(grille),vcol({roughness:0.73}),0,0,0,fit);
  for(const [i,y] of [0.721,0.398].entries()){
    const led=box(1.435,0.021,0.015,glow(i?0x5ab0ff:0xff5aa0,2.4),0,y,-0.371,fit);
    led.name='Linha de LED '+(i+1)+' da cabine';
    if(i)H.djLed2=led;else H.djLed1=led;
  }
  for(const [i,x] of [-0.421,0.421].entries()){
    const deck=groundGroup('Toca-discos '+(i+1),x,1.036,0.034,booth),df=groundFit(deck);
    add(groundPanel(0.46,0.048,0.346,0.021),shell,0,0.016,0,df).name='Plinto do toca-discos '+(i+1);
    const vinylMat=mat(0x302d32,{roughness:0.35,metalness:0.14,envMapIntensity:0.48});
    const platter=cyl(0.161,0.164,0.024,edge,-0.017,0.055,0.013,df,26);
    platter.name='Prato do toca-discos '+(i+1);
    const vinyl=add(groundTurn([[0,0],[0.153,0],[0.157,0.003],[0.154,0.008],[0,0.008]],30),
      vinylMat,-0.017,0.069,0.013,df);
    vinyl.name='Disco de vinil '+(i+1);H.djDisk.push(vinyl);
    const rings=[];
    for(const r of [0.071,0.085,0.105,0.123,0.139,0.148]){
      rings.push([new T.TorusGeometry(r,0.00145,3,28).rotateX(Math.PI/2).translate(0,0.009,0),0x615768]);
    }
    add(mergeGeos(rings),vcol({roughness:0.58}),0,0,0,groundFit(vinyl));
    cyl(0.051,0.051,0.005,mat(i?0xc3aa7f:0xb56771,{roughness:0.9}),0,0.011,0,groundFit(vinyl),15);
    cyl(0.004,0.004,0.016,edge,0,0.019,0,groundFit(vinyl),8);
    cyl(0.025,0.027,0.028,edge,0.171,0.059,0.101,df,10);
    add(groundTube([[0.173,0.074,0.103],[0.186,0.081,0.033],[0.165,0.081,-0.066],[0.121,0.072,-0.115]],
      0.007,9,6),edge,0,0,0,df);
    box(0.042,0.012,0.025,dark,0.11,0.072,-0.123,df).rotation.y=0.61;
  }
  {
    const mixer=groundGroup('Mesa de mixagem',0,1.033,0.039,booth),mf=groundFit(mixer);
    add(groundPanel(0.292,0.039,0.35,0.017),wood,0,0.024,0,mf);
    box(0.265,0.011,0.315,shell,0,0.043,0,mf);
    const buttons=[];
    for(let i=0;i<4;i++){
      const x=(i-1.5)*0.062;
      for(const z of [0.089,0.043,-0.002])
        buttons.push([new T.CylinderGeometry(0.011,0.014,0.017,7).translate(x,0.061,z),0xaca099]);
      buttons.push([new T.BoxGeometry(0.006,0.004,0.061).translate(x,0.051,-0.082),0x5c5260]);
      buttons.push([new T.BoxGeometry(0.026,0.016,0.012).translate(x,0.058,-0.07-i*0.009),0xa39287]);
    }
    add(mergeGeos(buttons),vcol({roughness:0.68}),0,0,0,mf);
    for(const x of [-0.052,-0.024,0.004,0.032,0.060])
      box(0.012,0.003,0.027,glow(0x88bd93,1.31),x,0.052,0.143,mf);
  }
  for(const [i,x] of [-1.05,1.05].entries()){
    const speaker=groundGroup('Caixa de som '+(i+1),x,0,0,booth),sf=groundFit(speaker);
    H.djSpeaker.push(speaker);
    add(groundPanel(0.43,1.206,0.418,0.047),shell,0,0.623,0,sf);
    add(groundPanel(0.369,1.050,0.038,0.028),dark,0,0.652,-0.222,sf);
    for(const [y,r] of [[0.531,0.131],[0.937,0.073]]){
      add(groundTurn([[0,0],[r*0.45,0],[r,0.034],[r,0.048],[r*0.86,0.053],
        [r*0.52,0.017],[0,0.017]],21).rotateX(-Math.PI/2),edge,0,y,-0.235,sf);
      add(new T.SphereGeometry(r*0.41,12,7).scale(1,1,0.31),shell,0,y,-0.253,sf);
    }
    for(const z of [-0.13,0.13])box(0.335,0.041,0.064,dark,0,0.023,z,sf);
    box(0.115,0.008,0.019,glow(0xf19d77,1.32),0,0.278,-0.243,sf);
  }
  col(5.6,7.95,7.4,8.65);blob(0,0,3,1.2,0.46,booth);
}

// Mesas altas com acabamento em pedra, bandejas e copos inteiros.
TABLES.forEach(([x,z],i)=>{
  if(i===9)return;
  const table=groundGroup('Mesa alta da festa '+(i+1),x,0,z),fit=groundFit(table);
  const alloy=mat(0x967954,{roughness:0.57,metalness:0.42});
  add(groundTurn([[0,0],[0.205,0],[0.224,0.029],[0.21,0.053],[0.071,0.085],
    [0.032,0.129],[0.026,0.945],[0.047,1.005],[0.116,1.036],[0,1.039]],15),alloy,0,0.009,0,fit);
  add(groundTurn([[0.386,0],[0.413,0],[0.421,0.016],[0.413,0.036],[0.386,0.039]],25),
    alloy,0,1.046,0,fit);
  cyl(0.398,0.39,0.044,marble,0,1.060,0,{parent:table},24).name='Tampo da mesa alta '+(i+1);
  add(groundTurn([[0,0],[0.052,0],[0.061,0.008],[0.059,0.019],[0.035,0.024],[0,0.024]],12),
    alloy,0,1.083,0,fit);
  add(groundTurn([[0,0],[0.031,0],[0.034,0.017],[0.032,0.079],[0.03,0.092],[0.017,0.091],[0,0.089]],
    10),waxLight,0,1.101,0,fit);
  const flame=add(lanternFlame,lanternFlameMat,0,1.208,0,fit);
  flame.scale.setScalar(0.67);H.tFlame[i]=flame;FLAMES.push(flame);
  if(i%2)H.tGlass[i]=groundCocktail('Taça da mesa '+(i+1),0.18,1.084,-0.1,0xb55d67,table).glass;
  pool(x,z,1.3,0xffa850,0.2);blob(0,0,0.9,0.9,0.35,table);colR(x,z,0.35);
});

// ---------------------------------------------------------------- plants
const PLANTS = [];
const leafShape = (() => { const s = new T.Shape(); s.moveTo(0, 0); s.quadraticCurveTo(0.09, 0.3, 0, 0.62); s.quadraticCurveTo(-0.09, 0.3, 0, 0); return s; })();
const monsteraShape=(()=>{
  const shape=new T.Shape();
  shape.moveTo(0,0.059);shape.quadraticCurveTo(0.026,-0.012,0.123,0.046);
  shape.quadraticCurveTo(0.193,0.092,0.191,0.147);shape.lineTo(0.111,0.173);
  shape.quadraticCurveTo(0.201,0.186,0.22,0.213);shape.quadraticCurveTo(0.224,0.257,0.212,0.283);
  shape.lineTo(0.114,0.272);shape.quadraticCurveTo(0.186,0.318,0.182,0.343);
  shape.quadraticCurveTo(0.17,0.393,0.137,0.409);shape.lineTo(0.068,0.372);
  shape.quadraticCurveTo(0.113,0.436,0.081,0.454);shape.quadraticCurveTo(0.052,0.486,0,0.525);
  shape.quadraticCurveTo(-0.051,0.485,-0.095,0.452);shape.quadraticCurveTo(-0.115,0.432,-0.067,0.373);
  shape.quadraticCurveTo(-0.149,0.413,-0.165,0.386);shape.lineTo(-0.192,0.335);
  shape.quadraticCurveTo(-0.166,0.299,-0.122,0.272);shape.lineTo(-0.21,0.279);
  shape.quadraticCurveTo(-0.235,0.226,-0.203,0.201);shape.lineTo(-0.126,0.176);
  shape.lineTo(-0.198,0.145);shape.quadraticCurveTo(-0.156,0.035,-0.1,0.032);
  shape.quadraticCurveTo(-0.038,0.008,0,0.059);shape.closePath();
  for(const [x,y,tilt] of [[0.061,0.201,-0.39],[-0.068,0.225,0.49],[0.049,0.335,-0.28]]){
    const hole=new T.Path();
    hole.absellipse(x,y,0.017,0.044,0,Math.PI*2,true,tilt);
    shape.holes.push(hole);
  }
  return shape;
})();
function frondGeo(len, width, lift, pr) {
  // a feather-shaped frond with serrated leaflets, drooping from the crown
  const s = new T.Shape(), N = 14; s.moveTo(0, 0);
  const L = [], R = [];
  for (let k = 1; k <= N; k++) { const t = k / N, w = width * Math.pow(Math.sin(Math.PI * Math.min(1, t * 1.05)), 0.8) * (k % 2 ? 1 : 0.45); L.push([-w, t * len + (k % 2 ? -0.04 : 0)]); R.push([w, t * len + (k % 2 ? -0.04 : 0)]); }
  R.forEach(([x, y]) => s.lineTo(x, y)); s.lineTo(0, len * 1.02); L.reverse().forEach(([x, y]) => s.lineTo(x, y)); s.lineTo(0, 0);
  const g = new T.ShapeGeometry(s); const p = g.attributes.position;
  for (let k = 0; k < p.count; k++) {
    const across = p.getX(k), along = p.getY(k), t = along / len;
    const h = Math.sin(lift) * along - t * t * len * 0.75 - Math.abs(across) * 0.45;
    p.setXYZ(k, across, h, Math.cos(lift) * along * 0.95 + 0.05);
  }
  g.computeVertexNormals(); return g;
}
function plant(x, z, kind, opts = {}) {
  const pr = mulberry32(Math.floor((x + 50) * 100 + (z + 50) * 7));
  const big = kind !== 'small';
  const g = new T.Group(); g.name='Vaso do andar '+(opts.lv||0);g.position.set(x, LVY(opts.lv || 0), z);scene.add(g);
  const potR = big ? 0.48 : 0.34, potH = big ? 0.8 : 0.55;
  const potM = mat(pick([0xf1ece2, 0xe9e1d2, 0x3a3a3e, 0xc98e6a], pr), { roughness: 0.6 });
  const vessel=new T.LatheGeometry([[0,0],[0.731,0],[0.786,0.035],[0.902,potH*0.72],
    [0.962,potH-0.052],[1,potH-0.031],[1,potH],[0.932,potH+0.011],[0.872,potH-0.014],
    [0.833,potH-0.065],[0,potH-0.078]].map(([r,y])=>new T.Vector2(r*potR,y)),16);
  add(vessel,potM,0,0,0,{parent:g});
  const soil=new T.LatheGeometry([[potR*0.879,potH-0.027],[potR*0.58,potH-0.02],[0,potH-0.017]]
    .map(p=>new T.Vector2(...p)),16);
  add(soil,mat(0x332721,{roughness:0.98}),0,0,0,{parent:g,cast:false}).name='Substrato do vaso';
  const crown = new T.Group(); crown.position.y = potH; g.add(crown);
  const pieces = [];
  const greens = [0x3f7a3a, 0x2f6a33, 0x4f8a42, 0x2a5c2e, 0x5a9448];
  if (kind === 'palm' || kind === 'small') {
    const trunkH = kind === 'palm' ? 1.25 : 0.12;
    const sections=kind==='palm'?6:1;
    for(let k=0;k<sections;k++){
      const length=trunkH/sections;
      const tg=new T.CylinderGeometry(0.055-k*0.003,0.075-k*0.003,length+0.021,7);
      const section=tg.translate(Math.sin(k)*0.01,(k+0.5)*length-0.005,0);
      pieces.push([section,k%2?0x6b4a2b:0x7d5a38]);
    }
    const nF = kind === 'palm' ? 12 : 10;
    for (let i = 0; i < nF; i++) {
      const a = i / nF * Math.PI * 2 + pr() * 0.4, len = kind === 'palm' ? 1.0 + pr() * 0.35 : 0.5 + pr() * 0.25;
      const lift = kind === 'palm' ? 0.35 + pr() * 0.6 : 0.6 + pr() * 0.6;
      pieces.push([frondGeo(len, len * 0.32, lift, pr).rotateY(a).translate(0, trunkH, 0), pick(greens, pr)]);
    }
  } else if (kind === 'monstera') {
    const leaf=new T.ShapeGeometry(monsteraShape,3);
    for(let i=0;i<14;i++){
      const a=pr()*Math.PI*2,h=0.3+pr()*0.59,length=1.03+pr()*0.35,reach=0.14+pr()*0.22;
      const blade=leaf.clone().scale(length,length,1).rotateX(1.15+pr()*0.23).translate(0,h,reach).rotateY(a);
      pieces.push([blade,pick(greens,pr)]);
      const stalk=groundTube([[0,-0.012,0],[0,h*0.49,reach*0.24],[0,h,reach]],0.011,4,5).rotateY(a);
      pieces.push([stalk,0x557449]);
    }
  } else if (kind === 'olive') {
    const trunkProfile = [[0,-.027],[.069,-.027],[.059,.17],[.046,.48],[.039,.76],
      [.033,1.03],[.022,1.28],[.011,1.58],[0,1.6]];
    const trunk = new T.LatheGeometry(trunkProfile.map(p => new T.Vector2(...p)),10);
    const bark = trunk.attributes.position;
    for (let i=0;i<bark.count;i++) {
      const x=bark.getX(i), y=bark.getY(i), z=bark.getZ(i);
      const furrow=1+.12*Math.cos(Math.atan2(z,x)*5+y*4);
      bark.setXYZ(i,x*furrow+.095*Math.sin(y*2.2),y,z*furrow-.045*Math.sin(y*3.4));
    }
    trunk.computeVertexNormals();
    pieces.push([trunk,0x60513b]);
    const blade = new T.BufferGeometry();
    blade.setAttribute('position',new T.Float32BufferAttribute([
      0,0,0, -.029,.004,.053, -.021,-.006,.108, 0,-.016,.157,
      .020,-.004,.108, .029,.003,.053, 0,.016,.073
    ],3));
    blade.setIndex([0,6,1,1,6,2,2,6,3,3,6,4,4,6,5,5,6,0]);
    blade.computeVertexNormals();
    const foliage = [0x496348,0x5a7652,0x71885e,0x849171,0x4d664a];
    const fruit = new T.SphereGeometry(.017,7,5).scale(.82,1.26,.88);
    const angleOffset = pr()*Math.PI*2;
    for (let b=0;b<7;b++) {
      const angle=angleOffset+b*2.39996;
      const dx=Math.cos(angle), dz=Math.sin(angle), forkY=.86+b*.074;
      const rootX=.095*Math.sin(forkY*2.2), rootZ=-.045*Math.sin(forkY*3.4);
      const reach=.48+pr()*.099, rise=.28+pr()*.11;
      const branch = new T.CatmullRomCurve3([
        new T.Vector3(rootX,forkY,rootZ),
        new T.Vector3(rootX+dx*reach*.48,forkY+rise*.40,rootZ+dz*reach*.48),
        new T.Vector3(rootX+dx*reach,forkY+rise,rootZ+dz*reach)
      ]);
      pieces.push([new T.TubeGeometry(branch,5,.019,6),b%2?0x746046:0x6a5941]);
      for (const side of [-1,0,1]) {
        const base=branch.getPoint(side===0?.88:side<0?.38:.58), yaw=angle+side*1.02;
        const tx=Math.cos(yaw), tz=Math.sin(yaw);
        const spread=side===0?.12:.206, lift=.20+pr()*.15;
        const twig = new T.CatmullRomCurve3([base,
          new T.Vector3(base.x+tx*spread*.50,base.y+lift*.40,base.z+tz*spread*.50),
          new T.Vector3(base.x+tx*spread,base.y+lift,base.z+tz*spread)]);
        pieces.push([new T.TubeGeometry(twig,4,.006,4),0x756a4d]);
        for (let pair=0;pair<8;pair++) {
          const at = twig.getPoint(.10+pair*.122);
          for (const face of [-1,1]) {
            const size=(.86+pr()*.46)*(1-pair*.048);
            const yRot=Math.PI/2-yaw+face*(.73+pr()*.57);
            const leaf=blade.clone().scale(size,size,size).rotateZ(face*.49).rotateX(-.76+pr()*1.12)
              .rotateY(yRot).translate(at.x,at.y,at.z);
            pieces.push([leaf,pick(foliage,pr)]);
          }
        }
        if (side!==0&&(b+side+1)%3===0) {
          const at=twig.getPoint(.62);
          pieces.push([new T.CylinderGeometry(.002,.002,.021,5)
            .translate(at.x,at.y-.009,at.z),0x788354]);
          pieces.push([fruit.clone().translate(at.x,at.y-.035,at.z),b%2?0x6c7545:0x414633]);
        }
      }
    }
  } else if(kind==='big'){
    const leaf=new T.BufferGeometry();
    leaf.setAttribute('position',new T.Float32BufferAttribute([0,0,0, -0.065,0.009,0.089, -0.044,0.008,0.169,
      0.006,-0.014,0.215, 0.055,0.006,0.149, 0.059,0.004,0.071, 0,0.032,0.105],3));
    leaf.setIndex([0,1,6,1,2,6,2,3,6,3,4,6,4,5,6,5,0,6]);leaf.computeVertexNormals();
    for(let stem=0;stem<8;stem++){
      const a=stem*Math.PI/4+pr()*0.24,dx=Math.cos(a),dz=Math.sin(a),h=0.37+pr()*0.26;
      const branch=new T.CatmullRomCurve3([new T.Vector3(dx*0.074,-0.025,dz*0.074),
        new T.Vector3(dx*0.109,h*0.53,dz*0.109),new T.Vector3(dx*0.231,h,dz*0.231)]);
      pieces.push([new T.TubeGeometry(branch,5,0.008,4),0x6e6b45]);
      for(let i=0;i<5;i++){
        const t=0.29+i*0.14,tip=branch.getPoint(t),size=0.62+pr()*0.28;
        const yaw=Math.PI/2-a+(i%2?0.96:-0.96);
        pieces.push([leaf.clone().scale(size,size,size).rotateX(-0.29+pr()*0.52).rotateY(yaw)
          .translate(tip.x,tip.y,tip.z),pick([0x557d58,0x718a5f,0x516d49,0x7f9867],pr)]);
      }
    }
  }
  const leafMesh = new T.Mesh(mergeGeos(pieces), vcol({ side: T.DoubleSide, roughness: 0.6 }));
  leafMesh.castShadow = true; crown.add(leafMesh);
  if (opts.occ !== false) OCCLUDERS.push(leafMesh);
  blob(0, 0, potR * 3.2, potR * 3.2, 0.45, g);
  colR(x, z, potR + 0.02, opts.lv || 0);
  PLANTS.push(crown); H.plants[x + ',' + z] = crown; return crown;
}
[[-14, -9.2, 'palm'], [-1.6, -9.3, 'olive'], [4.4, -9.3, 'small'], [-14.0, 9.1, 'palm'], [14.0, 9.1, 'olive'], [8.6, 9.1, 'monstera'], [14.1, -2.2, 'small'], [-0.5, 4.2, 'monstera'], [5.7, -9.3, 'monstera'], [-4.6, -9.3, 'small']].forEach(([x, z, k]) => plant(x, z, k));
const vaseCrown = plant(-3.5, 9.0, 'palm', { occ: false });
col(-4.1, 8.45, -2.9, 9.6);

// Escritório, vitrine, cofres e esculturas do térreo.
const office=groundGroup('Escritório da Cobertura',0,0,0);
const desk=groundGroup('Mesa do escritório',9.2,0,-6.75,office);
const deskFit=groundFit(desk);
const deskMetal=mat(0x7e756c,{roughness:0.51,metalness:0.45});
const leather=mat(0x5d4747,{roughness:0.86});
const officeCarpet=canvasTex(384,256,(c,w,h)=>{
  c.fillStyle='#75606a';c.fillRect(0,0,w,h);
  for(const [i,color] of [[8,'#ad8981'],[16,'#ac7d76'],[28,'#80656e'],[37,'#a38982']]){
    c.strokeStyle=color;c.lineWidth=i===8?4:2;c.strokeRect(i,i,w-i*2,h-i*2);
  }
  const random=mulberry32(64);
  for(let i=0;i<2200;i++){
    c.fillStyle=i%2?'rgba(211,177,156,.22)':'rgba(54,43,53,.20)';
    c.fillRect(random()*w,random()*h,1.21,0.8);
  }
});
add(new T.PlaneGeometry(4.16,2.77).rotateX(-Math.PI/2),
  new T.MeshStandardMaterial({map:officeCarpet,roughness:0.94}),9.4,0.026,-6.4,groundFit(office))
  .name='Tapete do escritório';
add(groundPanel(2.52,0.069,0.96,0.026),walnut,0,0.75,0,{parent:desk}).name='Tampo do escritório';
for(const side of [-1,1]){
  const x=side*1.12;
  for(const z of [-0.371,0.371]){
    add(groundPanel(0.077,0.705,0.083,0.014),deskMetal,x,0.365,z,deskFit);
    box(0.114,0.016,0.118,metal,x,0.019,z,deskFit);
  }
  box(0.068,0.048,0.819,deskMetal,x,0.701,0,deskFit);
}
const drawer=groundGroup('Gaveta do escritório',0.839,0.638,-0.04,desk),drawerFit=groundFit(drawer);
add(groundPanel(0.551,0.187,0.738,0.021),walnut,0,0,0,drawerFit);
add(groundPanel(0.496,0.118,0.036,0.013),oak,0,0,0.373,drawerFit);
add(groundTube([[-0.1,0.006,0.399],[-0.069,0.006,0.436],[0.069,0.006,0.436],[0.1,0.006,0.399]],
  0.009,8,6),deskMetal,0,0,0,drawerFit);
col(8,-7.2,10.4,-6.3);blob(0,0,3,1.55,0.39,desk);

{
  const chair=H.officeChair=groundGroup('Cadeira giratória do escritório',9.2,0,-7.75,office),fit=groundFit(chair);
  const core=mat(0x55535d,{roughness:0.57,metalness:0.32});
  add(groundPanel(0.604,0.139,0.577,0.047),leather,0,0.478,0,fit);
  const back=groundGroup('Encosto da cadeira',0,0.744,-0.235,chair);
  back.rotation.x=-0.132;
  add(groundPanel(0.561,0.576,0.117,0.057),leather,0,0.066,0,groundFit(back));
  for(const x of [-0.181,0.181])box(0.012,0.407,0.006,mat(0x87726b,{roughness:0.95}),x,0.076,0.061,groundFit(back));
  for(const x of [-0.283,0.283]){
    add(groundTube([[x,0.46,-0.125],[x,0.533,-0.135],[x,0.592,0.016],[x,0.586,0.17]],0.014,8,7),
      core,0,0,0,fit);
    add(groundPanel(0.084,0.041,0.291,0.014),leather,x,0.596,0.018,fit);
  }
  add(groundTurn([[0,0],[0.057,0],[0.061,0.097],[0.038,0.119],[0.024,0.366],[0.06,0.401]],12),
    deskMetal,0,0.074,0,fit);
  for(let i=0;i<5;i++){
    const leg=groundGroup('Rodízio do escritório',0,0,0,chair),lf=groundFit(leg);
    leg.rotation.y=i*2*Math.PI/5;
    add(groundTube([[0,0.13,0.024],[0,0.122,0.146],[0,0.07,0.259]],0.023,5,7),core,0,0,0,lf);
    for(const side of [-1,1])
      cyl(0.035,0.035,0.021,core,side*0.022,0.047,0.263,lf,10).rotation.z=Math.PI/2;
  }
  blob(0,0,0.95,0.95,0.31,chair);
}

{
  const laptop=groundGroup('Laptop do escritório',-0.59,0.798,-0.095,desk);
  const shell=mat(0x77767a,{roughness:0.43,metalness:0.44}),black=mat(0x3a3440,{roughness:0.6});
  const body=groundFit(laptop);
  add(groundPanel(0.453,0.021,0.317,0.011),shell,0,0.014,0,body);
  const screen=groundGroup('Tela articulada do laptop',0,0.021,-0.134,laptop),sf=groundFit(screen);
  screen.rotation.x=-0.25;
  add(groundPanel(0.437,0.266,0.018,0.008),shell,0,0.133,0,sf);
  add(groundPanel(0.413,0.241,0.005,0.006),black,0,0.137,0.013,sf);
  const files=canvasTex(320,180,(c,w,h)=>{
    c.fillStyle='#253b51';c.fillRect(0,0,w,h);
    c.fillStyle='#374c62';c.fillRect(1,1,80,h-2);c.fillStyle='#748a97';c.fillRect(89,14,w-101,17);
    c.fillStyle='#d4dee0';c.font='bold 16px sans-serif';c.fillText('ARQUIVOS',99,27);
    for(let i=0;i<5;i++){
      c.fillStyle=i%2?'#435c6b':'#526d79';c.fillRect(95,43+i*23,207,16);
      c.fillStyle='#96b0b5';c.fillRect(104,48+i*23,8,7);c.fillRect(118,49+i*23,101-i*9,4);
    }
  });
  H.laptopScreen=add(new T.PlaneGeometry(0.389,0.223),new T.MeshBasicMaterial({map:files,color:0xb7dfec}),
    0,0.139,0.017,sf);
  H.laptopScreen.name='Tela de arquivos do escritório';
  box(0.006,0.008,0.003,metal,0,0.259,0.017,sf);
  const keys=[];
  for(let row=0;row<4;row++)for(let col=0;col<14;col++)
    keys.push([new T.BoxGeometry(0.019,0.005,0.017).translate((col-6.5)*0.023,0.028,-0.072+row*0.022),0x43404a]);
  add(mergeGeos(keys),vcol({roughness:0.7}),0,0,0,body);
  add(groundPanel(0.112,0.004,0.066,0.007),black,0,0.029,0.092,body);
}
const briefcase=add(groundPanel(0.486,0.293,0.131,0.042),mat(0x7a4a24,{roughness:0.63}),
  0.49,0.966,0,deskFit);
briefcase.name='Maleta do escritório';briefcase.rotation.y=0.09;
for(const x of [-0.176,0.176]){
  box(0.017,0.278,0.012,leather,x,0,0.067,groundFit(briefcase));
  box(0.039,0.042,0.016,deskMetal,x,0.078,0.073,groundFit(briefcase));
}
add(groundTube([[-0.105,0.147,0],[-0.079,0.195,0],[0.079,0.195,0],[0.105,0.147,0]],
  0.013,9,7),leather,0,0,0,groundFit(briefcase));
const bankLamp=groundGroup('Luminária do escritório',0.932,0.799,-0.231,desk),bf=groundFit(bankLamp);
add(groundTurn([[0,0],[0.09,0],[0.101,0.013],[0.086,0.041],[0.027,0.056],[0.019,0.286]],
  14),brass,0,0,0,bf);
const desklamp=H.desklamp=add(groundTurn([[0.138,0],[0.145,0.033],[0.107,0.098],[0.057,0.129],[0.044,0.126],
  [0.065,0.108],[0.125,0.034],[0.128,0]],20),
  mat(0x507264,{roughness:0.38,emissive:0x315c48,emissiveIntensity:0.33,side:T.DoubleSide}),0,0.274,0,bf);
desklamp.name='Cúpula verde da mesa';
H.deskPool=pool(10.1,-6.8,1.4,0xffc070,0.45);

const painting=groundGroup('Quadro emoldurado do escritório',11.8,1.8,-9.95,office);
{
  const fit=groundFit(painting),frameMat=mat(0xa48152,{roughness:0.53,metalness:0.41});
  const image=canvasTex(512,360,(c,w,h)=>{
    c.fillStyle='#ded0b8';c.fillRect(0,0,w,h);
    const sun=c.createLinearGradient(0,h*.2,0,h*.88);
    sun.addColorStop(0,'#aa5553');sun.addColorStop(1,'#da9671');
    c.fillStyle=sun;c.beginPath();c.arc(w*.69,h*.41,69,0,Math.PI*2);c.fill();
    for(const [i,path] of [
      [[22,296],[128,98],[208,179],[243,137],[384,296]],
      [[70,313],[179,184],[244,237],[328,147],[441,310]],
      [[60,322],[167,246],[221,281],[309,217],[456,323]],
    ].entries()){
      c.fillStyle=['#536e74','#71837c','#a08c78'][i];
      c.beginPath();path.forEach(([x,y],j)=>j?c.lineTo(x,y):c.moveTo(x,y));c.closePath();c.fill();
    }
    c.strokeStyle='#bb8b70';c.lineWidth=2.6;
    for(let i=0;i<6;i++){
      c.beginPath();c.moveTo(77+i*8,290+i*4);c.bezierCurveTo(198,256+i*6,249,344,444-i*3,311+i*5);c.stroke();
    }
    const random=mulberry32(39);
    for(let j=0;j<1900;j++){c.fillStyle=j%2?'rgba(232,212,183,.25)':'rgba(91,68,61,.15)';c.fillRect(random()*w,random()*h,1,1);}
  });
  add(groundPanel(1.566,1.122,0.05,0.019),walnut,0,0,0.018,fit);
  for(const s of [-1,1]){
    add(groundPanel(0.055,1.118,0.043,0.014),frameMat,s*0.761,0,0.052,fit);
    add(groundPanel(1.49,0.058,0.045,0.014),frameMat,0,s*0.535,0.052,fit);
  }
  H.pic=add(new T.PlaneGeometry(1.455,1.005),new T.MeshStandardMaterial({map:image,roughness:0.89}),
    0,0,0.055,fit);
  H.pic.name='Pintura da serra';
  const light=groundGroup('Luz de quadro',11.8,2.51,-9.88,office),lf=groundFit(light);
  box(0.443,0.047,0.077,frameMat,0,0,0,lf);
  box(0.395,0.008,0.057,glow(0xffdfaa,1.21),0,-0.025,0.002,lf);
}
H.paintPool=pool(11.8,-9.5,1.2,0xffd29a,0.35);

const shelves=groundGroup('Estante do escritório',14.32,0,-6.75,office);
{
  const fit=groundFit(shelves);
  box(0.071,2.40,3.45,walnut,0.246,1.216,0,{parent:shelves,occ:true});
  for(const z of [-1.695,1.695])add(groundPanel(0.534,2.413,0.08,0.018),walnut,0.009,1.22,z,fit);
  const rowHeights=[0.087,0.758,1.309,1.879,2.413];
  const books=[],random=mulberry32(23);
  for(const [row,y] of rowHeights.entries()){
    const plank=box(0.545,0.037,3.36,oak,0,y,0,fit);
    plank.name='Prateleira '+(row+1)+' do escritório';
    if(row===4)continue;
    for(let j=0;j<24;j++){
      const z=(j-11.5)*0.135+(random()-0.5)*0.024;
      if((row===0&&z>0.017&&z<0.89)||(row===2&&Math.abs(z-1.15)<0.153)||
        (row===3&&Math.abs(z-0.15)<0.105))continue;
      const width=0.037+random()*0.077,height=0.24+random()*0.183,depth=0.185+random()*0.183;
      const colors=[0x78594f,0x5b756f,0xa3846b,0x765667,0x67718a,0x9f8b70];
      const face=colors[(j+row*2)%colors.length];
      const y0=y+0.019+height/2,x=0.01+(random()-0.5)*0.147;
      books.push([new T.BoxGeometry(depth,height,width).translate(x,y0,z),face]);
      books.push([new T.BoxGeometry(depth*0.81,height-0.024,width+0.001).translate(x+depth*0.075,y0,z),0xc5b598]);
      for(const d of [-0.031,0.026])
        books.push([new T.BoxGeometry(0.005,0.008,width*0.65).translate(x-depth/2-0.002,y0+height*0.25+d,z),0xaf946d]);
    }
  }
  add(mergeGeos(books),vcol({roughness:0.83}),0,0,0,fit).name='Livros e lombadas da estante';
  for(const z of [-1.585,-0.01,1.585])box(0.072,2.36,0.026,walnut,-0.259,1.21,z,fit);
}
col(14,-8.5,14.6,-5);

const safe=groundGroup('Cofre do escritório',14.135,0.103,-6.30,office),safeFit=groundFit(safe);
const safeSteel=mat(0x505862,{roughness:0.47,metalness:0.52});
for(const z of [-0.342,0.342])box(0.39,0.518,0.057,safeSteel,0.030,0.259,z,safeFit);
for(const y of [0.027,0.502])box(0.389,0.053,0.741,safeSteel,0.03,y,0,safeFit);
box(0.043,0.452,0.627,safeSteel,0.207,0.256,0,safeFit);
box(0.313,0.019,0.618,mat(0x735f61,{roughness:0.94}),0.002,0.091,0,safeFit);
const safeDoor=groundGroup('Porta articulada do cofre',13.958,0.359,-6.65,office),doorFit=groundFit(safeDoor);
add(groundPanel(0.059,0.464,0.706,0.019),safeSteel,0,0,0.351,doorFit);
add(groundPanel(0.015,0.403,0.642,0.017),mat(0x656f76,{roughness:0.51,metalness:0.55}),-0.04,0,0.351,doorFit);
for(const y of [-0.137,0.137])cyl(0.022,0.021,0.097,brass,-0.014,y,0.026,doorFit,10);
for(const z of [0.3,0.416])cyl(0.059,0.061,0.017,deskMetal,-0.057,0.03,z,doorFit,16).rotation.z=Math.PI/2;
cyl(0.047,0.046,0.019,brass,-0.074,0.03,0.3,doorFit,18).rotation.z=Math.PI/2;
box(0.012,0.031,0.109,deskMetal,-0.066,-0.062,0.575,doorFit);

// Escultura orbital e pedestal.
const exhibit=groundGroup('Pedestal da escultura orbital',11.5,0,5);
const exhibitFit=groundFit(exhibit);
box(0.82,0.074,0.82,metal,0,0.051,0,exhibitFit);
add(groundPanel(0.714,0.871,0.715,0.032),marble,0,0.526,0,{parent:exhibit}).name='Corpo de pedra da escultura';
const cap=add(groundPanel(0.798,0.065,0.796,0.028),marble,0,0.958,0,exhibitFit);
cap.name='Tampo do pedestal';col(11.1,4.6,11.9,5.4);
const statue=groundGroup('Escultura orbital',0,1.004,0,exhibit),statueFit=groundFit(statue);
const goldM=mat(0xd1a66a,{metalness:0.86,roughness:0.26,envMapIntensity:0.92});
const silverM=mat(0xbfcacc,{metalness:0.79,roughness:0.28,envMapIntensity:0.96});
const st1=add(new T.SphereGeometry(0.171,21,13).scale(0.96,1.15,0.86),goldM,-0.041,0.435,0.037,statueFit);
const st2=add(groundTurn([[0,0],[0.179,0],[0.189,0.016],[0.166,0.042],[0.076,0.081],
  [0.038,0.142],[0.031,0.311],[0.055,0.344]],20),goldM,0,0,0,statueFit);
const orbits=[];
for(const [r,s,yaw,lean] of [[0.302,1.22,0.34,0.73],[0.264,1.25,-0.92,-0.49]]){
  orbits.push([new T.TorusGeometry(r,0.022,7,39).scale(1,s,1).rotateZ(lean).rotateY(yaw)
    .translate(0,0.405,0),0xffffff]);
}
const st3=add(mergeGeos(orbits),goldM,0,0,0,statueFit);
for(const [i,x] of [-0.379,0.379].entries()){
  const light=groundGroup('Projetor ao pé do pedestal '+(i+1),x,0,-0.386,exhibit);
  add(groundPanel(0.123,0.047,0.133,0.016),metal,0,0.026,0,groundFit(light));
  const cup=cyl(0.056,0.069,0.081,metal,0,0.077,0,groundFit(light),11);
  cup.rotation.x=0.26;
  cyl(0.042,0.041,0.01,glow(0xffdba4,1.56),0,0.047,0,groundFit(cup),12);
}
H.statuePool=pool(11.5,5,1.2,0xffc27a,0.35);blob(0,0,1.4,1.4,0.39,exhibit);

{
  const wrap=new T.SphereGeometry(1,25,12,0,2*Math.PI,0,2.16),attrs=wrap.attributes.position;
  for(let i=0;i<attrs.count;i++){
    const x=attrs.getX(i),y=attrs.getY(i),z=attrs.getZ(i),a=Math.atan2(x,z);
    const fold=1+(1-y)*0.061*Math.sin(a*6.0);
    attrs.setXYZ(i,x*0.204*fold,y*0.222+0.021*Math.sin(a*5)*(1-y),z*0.173*fold);
  }
  wrap.computeVertexNormals();
  const cloth=H.statueCloth=add(wrap,mat(0xd2c3ae,{roughness:0.96,side:T.DoubleSide}),
    -0.041,0.449,0.037,statueFit);
  cloth.name='Guardanapo sobre a escultura';cloth.visible=false;
}

// ---------------------------------------------------------------- spiral stairs between the levels
function spiralStair(li) {
  const L=LINKS[li],N=22,cx=L.cx,cz=L.cz,r=L.r,y0=LVY(L.lo);
  const stair=groundGroup('Escada do nível '+L.lo+' ao '+(L.lo+1),cx,y0,cz),fit=groundFit(stair);
  const steel=mat(0x605b62,{roughness:0.59,metalness:0.42});
  cyl(0.076,0.089,DH+1.052,steel,0,(DH+1.052)/2,0,fit,13);
  add(groundTurn([[0,0],[0.181,0],[0.188,0.019],[0.162,0.041],[0.091,0.063],[0.087,0.142]],15),
    steel,0,0.009,0,fit);
  const treads=[],inlays=[],joins=[];
  const turn=2*Math.PI*L.turns/N;
  for(let i=0;i<N;i++){
    const angle=-turn*(i+1),rise=DH*(i+0.5)/N;
    const step=new T.CylinderGeometry(r+0.05,r+0.05,0.062,7,1,false,angle+0.003,turn-0.006);
    treads.push([step.translate(0,rise-0.022,0),[0x88644d,0x9d7557,0x80604f][i%3]]);
    const grip=new T.CylinderGeometry(r+0.052,r+0.052,0.012,7,1,true,angle+0.012,turn-0.024);
    inlays.push([grip.translate(0,rise+0.005,0),0xa88c62]);
    joins.push([new T.CylinderGeometry(0.105,0.111,0.046,10).translate(0,rise-0.042,0),0x6e6665]);
  }
  const steps=add(mergeGeos(treads),vcol({roughness:0.68}),0,0,0,{parent:stair,occ:true});
  steps.name='22 degraus da escada '+li;
  add(mergeGeos([...inlays,...joins]),vcol({roughness:0.56,metalness:0.36}),0,0,0,fit);
  const route=Array.from({length:45},(_,i)=>{
    const p=linkPos(0.06+0.88*i/44,li);
    return [(p.x-cx)*1.10,p.y-y0+0.95,(p.z-cz)*1.10];
  });
  add(groundTube(route,0.028,64,7),brass,0,0,0,fit).name='Corrimão helicoidal';
  const supports=[];
  for(let i=0;i<route.length;i+=4){
    const [x,y,z]=route[i];
    supports.push([new T.CylinderGeometry(0.014,0.018,0.93,6).translate(x,y-0.46,z),0x625c61]);
    supports.push([new T.CylinderGeometry(0.031,0.034,0.036,8).translate(x,y-0.027,z),0xa28c67]);
  }
  add(mergeGeos(supports),vcol({roughness:0.58,metalness:0.35}),0,0,0,fit);
  const landing=L.cz-L.r,lz=(landing+L.top[1])/2,d=Math.abs(L.top[1]-landing)+0.4;
  add(groundPanel(1.60,0.106,d,0.018),walnut,0,DH-0.06,lz-cz,fit).name='Patamar da escada';
  for(const sign of [-1,1])box(0.047,0.021,d,steel,sign*0.744,DH-0.003,lz-cz,fit);
  box(1.56,0.023,0.075,brass,0,DH+0.008,landing-cz,fit);
  colR(cx,cz,1.18,L.lo);pool(cx,cz+1.5,1.4,0xffc27a,0.3,y0+0.022);
  blob(cx,cz,2.8,2.8,0.4).position.y=y0+0.014;
  plight(cx,y0+1.2,cz+1.4,0xffc27a,0.8,5);
}
spiralStair(0);

// ---------------------------------------------------------------- upper deck: pool, fire pit, piano, garden, neon sign
const DK = new T.Group(); DK.position.y = DH; scene.add(DK);
const deckGroup=(name,x,y,z,parent=DK)=>{
  const g=new T.Group();g.name=name;g.position.set(x,y,z);parent.add(g);return g;
};
const deckFit=parent=>({parent,cast:false});
const deckTube=(points,radius,segmentCount,sides=7)=>
  new T.TubeGeometry(new T.CatmullRomCurve3(points.map(p=>new T.Vector3(...p))),segmentCount,radius,sides);
const deckTurn=(profile,sides)=>new T.LatheGeometry(profile.map(p=>new T.Vector2(...p)),sides);
const deckPanel=(w,h,d,r)=>MIRA_BEVELED_PANEL(T,w,h,d,r);
const deckTex = canvasTex(1024, 1024, (g, w, h) => {
  const r = mulberry32(31); g.fillStyle = '#8a7a66'; g.fillRect(0, 0, w, h);
  for (let i = 0; i < 20; i++) { const b = 128 + r() * 26; for (let s = 0; s < 4; s++) { const x0 = s * 360 - (i % 4) * 90; g.fillStyle = `rgb(${b + 10},${b - 6},${b - 26})`; g.fillRect(x0, i * 51.2, 356, 49); for (let k = 0; k < 6; k++) { g.strokeStyle = `rgba(70,50,35,${0.1 + r() * 0.12})`; g.lineWidth = 1 + r(); g.beginPath(); const yy = i * 51.2 + r() * 49; g.moveTo(x0, yy); g.lineTo(x0 + 356, yy + r() * 4 - 2); g.stroke(); } } }
  g.fillStyle = 'rgba(30,22,16,.55)'; for (let i = 0; i <= 20; i++) g.fillRect(0, i * 51.2 - 1.5, w, 3);
  grain(g, w, h, 12);
}, [2.4, 1.0]);
const deckZ=-15.2,poolLevel=0.007;
const deckFloor=(()=>{
  const outline=new T.Shape(), opening=new T.Path(), center=deckZ-poolZ;
  outline.moveTo(-15,-6.5);outline.lineTo(15,-6.5);outline.lineTo(15,6.5);outline.lineTo(-15,6.5);outline.closePath();
  opening.moveTo(-poolHalfWidth,center-poolHalfDepth);opening.lineTo(-poolHalfWidth,center+poolHalfDepth);
  opening.lineTo(poolHalfWidth,center+poolHalfDepth);opening.lineTo(poolHalfWidth,center-poolHalfDepth);opening.closePath();
  outline.holes.push(opening);
  const geometry=new T.ShapeGeometry(outline),p=geometry.attributes.position,uv=geometry.attributes.uv;
  for(let i=0;i<p.count;i++)uv.setXY(i,0.5+p.getX(i)/30,0.5+p.getY(i)/13);
  geometry.rotateX(-Math.PI/2);
  const floor=add(geometry,new T.MeshStandardMaterial({map:deckTex,roughness:0.65,envMapIntensity:0.3}),
    0,0.012,deckZ,{parent:DK,cast:false});
  floor.name='Deck recortado para a piscina';floor.userData.lv=1;
  return floor;
})();
// Guarda-corpo seccionado, com capeamento e base para cada montante.
{
  const glazing=new T.MeshStandardMaterial({color:0xc8d6d9,roughness:0.21,metalness:0.04,
    transparent:true,opacity:0.18,side:T.DoubleSide,depthWrite:false});
  const steel=mat(0x66666c,{roughness:0.53,metalness:0.41});
  for(const [ax,az,bx,bz] of [[-15,-8.95,-13.9,-8.95],[-12.1,-8.95,15,-8.95],
    [-14.85,-21.6,-14.85,-8.95],[14.85,-8.95,14.85,-21.6]]){
    const span=Math.hypot(bx-ax,bz-az),bays=Math.max(1,Math.round(span/1.57)),stride=span/bays;
    const rail=deckGroup('Guarda-corpo de vidro do terraço',(ax+bx)/2,0,(az+bz)/2);
    rail.rotation.y=-Math.atan2(bz-az,bx-ax);
    const fit=deckFit(rail),panes=[],brackets=[];
    for(let i=0;i<=bays;i++){
      const x=i*stride-span/2;
      brackets.push([new T.BoxGeometry(0.043,1.023,0.051).translate(x,0.53,0),0x66666c]);
      brackets.push([new T.BoxGeometry(0.107,0.026,0.109).translate(x,0.028,0),0x7b7470]);
      if(i<bays)panes.push([new T.PlaneGeometry(stride-0.054,0.923).translate(x+stride/2,0.548,0.002),0xffffff]);
    }
    add(mergeGeos(brackets),vcol({roughness:0.55,metalness:0.40}),0,0,0,fit);
    const view=add(mergeGeos(panes),glazing,0,0,0,fit);view.renderOrder=3;
    for(const [y,w] of [[0.073,0.054],[1.02,0.053]])box(span+0.051,0.05,w,steel,0,y,0,fit);
    add(deckPanel(span+0.08,0.053,0.11,0.012),oak,0,1.068,0,fit);
    box(span,0.012,0.017,glow(0xffc890,1.25),0,1.02,0.034,fit);
  }
}
{
  const wall=deckGroup('Parapeito de pedra do terraço',0,0,-21.8),fit=deckFit(wall),parts=[];
  for(const [cx,width,count] of [[-11.65,7.9,8],[5.15,20.9,20]]){
    stoneParapetFace(wall,width,cx);
    const stride=(width+0.12)/count;
    for(let j=0;j<count;j++){
      parts.push([deckPanel(stride-0.022,0.068,0.478,0.019).translate(cx+(j-(count-1)*0.5)*stride,1.021,0),
        [0xbda996,0xc8b39f,0xb7a491][j%3]]);
    }
  }
  add(mergeGeos(parts),vcol({roughness:0.78}),0,0,0,fit);
}
col(-15.6, -22.2, -7.7, -21.55, 1); col(-5.3, -22.2, 15.6, -21.55, 1);
// Piscina rebaixada, com revestimento e uma abertura no deck.
const causticTex = canvasTex(256,256,(ctx,w,h)=>{
  const cells=10,random=mulberry32(13),image=ctx.createImageData(w,h);
  const seeds=Array.from({length:cells*cells},()=>[0.23+0.54*random(),0.23+0.54*random()]);
  for(let py=0;py<h;py++)for(let px=0;px<w;px++){
    const u=px/w,v=py/h;
    const x=cells*u+0.21*Math.sin(v*4*Math.PI+u*2*Math.PI);
    const y=cells*v+0.19*Math.sin(u*4*Math.PI-v*2*Math.PI);
    const ix=Math.floor(x),iy=Math.floor(y);
    let first=Infinity,second=Infinity;
    for(let dy=-1;dy<=1;dy++)for(let dx=-1;dx<=1;dx++){
      const ax=ix+dx,ay=iy+dy;
      const [sx,sy]=seeds[((ay+cells)%cells)*cells+(ax+cells)%cells];
      const distance=(ax+sx-x)**2+(ay+sy-y)**2;
      if(distance<first){second=first;first=distance;}
      else if(distance<second)second=distance;
    }
    const boundary=second-first,luma=10+119*Math.exp(-boundary*boundary*134)+34*Math.exp(-boundary*boundary*21);
    const i=(py*w+px)*4;
    image.data[i]=image.data[i+1]=image.data[i+2]=luma;
    image.data[i+3]=255;
  }
  ctx.putImageData(image,0,0);
},[3,2]);
causticTex.encoding=T.LinearEncoding;

const poolBuild=deckGroup('Piscina do terraço',0,0,poolZ);
const waterMat=new T.MeshStandardMaterial({color:0x2aa6c0,transparent:true,opacity:0.57,roughness:0.22,
  metalness:0.08,envMapIntensity:0.49,emissive:0x0f7a90,emissiveIntensity:0.5,emissiveMap:causticTex,depthWrite:false});
{
  const fit=deckFit(poolBuild);
  const tiles=canvasTex(512,288,(ctx,w,h)=>{
    const random=mulberry32(183);
    const nx=24,ny=14,dx=w/nx,dy=h/ny;
    ctx.fillStyle='#48666c';ctx.fillRect(0,0,w,h);
    for(let z=0;z<ny;z++)for(let x=0;x<nx;x++){
      const q=Math.floor(random()*28),s=((x+z)%11===0)?19:0;
      ctx.fillStyle='rgb('+[58+q+s,103+q,111+q+6].join(',')+')';
      ctx.fillRect(x*dx+1,z*dy+1,dx-2,dy-2);
      ctx.fillStyle='rgba(194,220,213,.36)';
      ctx.fillRect(x*dx+1,z*dy+1,dx-2,1.4);
      ctx.fillStyle='rgba(51,92,96,.27)';
      ctx.fillRect(x*dx+1,(z+1)*dy-2.4,dx-2,1.4);
    }
  });
  const tileMat=new T.MeshStandardMaterial({map:tiles,roughness:0.58,envMapIntensity:0.36});
  const wallTiles=tiles.clone();
  wallTiles.repeat.set(1,1/9);wallTiles.needsUpdate=true;
  const wallMat=new T.MeshStandardMaterial({map:wallTiles,roughness:0.61,envMapIntensity:0.31,side:T.DoubleSide});
  add(new T.PlaneGeometry(9.04,5.04).rotateX(-Math.PI/2),tileMat,0,-0.401,0,fit).name='Fundo revestido da piscina';
  for(const sign of [-1,1]){
    add(new T.PlaneGeometry(9.0,0.55),wallMat,0,-0.1475,sign*2.5,fit);
    add(new T.PlaneGeometry(5.0,0.55).rotateY(Math.PI/2),wallMat,sign*4.5,-0.1475,0,fit);
  }
  const coping=[],tones=[0xd2c7b3,0xd7cdb8,0xbfb39d,0xcbc0ac,0xc4b8a4];
  for(const sign of [-1,1]){
    for(let j=0;j<14;j++){
      const w=10/14;
      coping.push([deckPanel(w-0.007,0.138,0.485,0.017).translate((j-6.5)*w,0.073,sign*2.746),
        tones[(j+(sign===1?2:0))%tones.length]]);
    }
    for(let j=0;j<8;j++){
      const w=5/8;
      coping.push([deckPanel(0.493,0.138,w-0.024,0.016).translate(sign*4.746,0.073,(j-3.5)*w),
        tones[(j*2+(sign===1?1:0))%tones.length]]);
    }
  }
  const rim=add(mergeGeos(coping),vcol({roughness:0.64}),0,0,0,fit);rim.name='Pedras de borda da piscina';
  const face=add(new T.PlaneGeometry(9.0,5.0).rotateX(-Math.PI/2),waterMat,0,poolLevel,0,fit);
  face.name='Água da piscina do terraço';face.renderOrder=2;
  const drainMat=mat(0x4b5e67,{roughness:0.48,metalness:0.42});
  for(const x of [-2.7,2.7]){
    const drain=deckGroup('Ralo submerso',x,-0.393,0,poolBuild),d=deckFit(drain);
    cyl(0.126,0.129,0.014,drainMat,0,0,0,d,16);
    for(const z of [-0.086,-0.057,-0.029,0,0.029,0.057,0.086]){
      const span=2*Math.sqrt(0.103**2-z*z);
      box(span,0.002,0.007,mat(0x1d2d36),0,0.008,z,d);
    }
  }
  const glass=glow(0xb6e6ed,1.95),mount=mat(0x69808a,{roughness:0.43,metalness:0.39});
  for(const x of [-3,0,3]){
    const lamp=deckGroup('Projetor submerso',x,-0.173,-2.482,poolBuild),fixture=deckFit(lamp);
    cyl(0.133,0.133,0.046,mount,0,0,0,fixture,16).rotation.x=Math.PI/2;
    cyl(0.092,0.093,0.019,glass,0,0,0.030,fixture,16).rotation.x=Math.PI/2;
  }
  const ladder=deckGroup('Escada de inox da piscina',4.394,0,1.68,poolBuild),steel=mat(0xb6c4c6,{roughness:0.25,metalness:0.71});
  for(const z of [-0.247,0.247]){
    const rail=deckTube([[0.235,0.151,z],[0.235,0.675,z],[0.172,0.816,z],
      [-0.041,0.837,z],[-0.214,0.714,z],[-0.258,0.465,z],[-0.258,-0.311,z]],0.026,19,7);
    add(rail,steel,0,0,0,deckFit(ladder));
    cyl(0.06,0.063,0.018,steel,0.235,0.159,z,deckFit(ladder),12);
  }
  for(const y of [-0.262,-0.078,0.106]){
    add(deckPanel(0.088,0.031,0.517,0.012),steel,-0.258,y,0,deckFit(ladder));
    for(const dx of [-0.018,0.018])box(0.007,0.003,0.407,drainMat,-0.258+dx,y+0.021,0,deckFit(ladder));
  }
}
col(-5.0,-20.9,5.0,-14.9,1);
const poolLight=new T.PointLight(0x5fe0ff,0.88,9,2);
poolLight.position.set(0,0.36,0);poolBuild.add(poolLight);
const poolPool=pool(0,poolZ,4.55,0x40d0e0,0.3,DH+poolLevel+0.021);
poolPool.material.opacity=0.58;

// A posição da boia serve à missão. O balanço e a rotação são aplicados à malha interna.
const FLOATS=[],poolFloatMotion=[];
{
  const createFloat=(name,x,z)=>{
    const anchor=deckGroup(name,x,poolLevel+0.048,z);
    FLOATS.push(anchor);
    const moving=deckGroup('Balanço de '+name,0,0,0,anchor);
    poolFloatMotion.push(moving);
    return moving;
  };
  const bird=createFloat('Boia de flamingo',1.6,-18.8),fit=deckFit(bird);
  const vinyl=mat(0xd95c89,{roughness:0.32,metalness:0.04,envMapIntensity:0.63});
  const rosy=mat(0xf489a3,{roughness:0.38,envMapIntensity:0.52});
  const weld=mat(0xc5507d,{roughness:0.45,envMapIntensity:0.55});
  const black=mat(0x312a34,{roughness:0.43}),beak=mat(0xefc2af,{roughness:0.45});
  const ring=new T.TorusGeometry(0.475,0.153,10,40).rotateX(-Math.PI/2).scale(0.90,0.78,1.15);
  add(ring,vinyl,0,0,0,fit);
  add(new T.TorusGeometry(0.622,0.005,5,40).rotateX(-Math.PI/2).scale(0.90,1,1.15),weld,0,0.015,0,fit);
  const tail=add(new T.SphereGeometry(0.22,15,9).scale(1,0.52,1.29),rosy,0,0.091,0.544,fit);
  tail.rotation.x=-0.44;
  for(const side of [-1,1]){
    const fan=add(new T.SphereGeometry(0.116,13,8).scale(0.75,0.72,1.8),vinyl,side*0.365,0.075,0.222,fit);
    fan.rotation.y=side*0.38;fan.rotation.z=side*0.43;
  }
  add(deckTube([[0,0.033,-0.475],[0,0.192,-0.563],[0,0.399,-0.579],
    [0,0.598,-0.594],[0,0.744,-0.652],[0,0.762,-0.794]],0.071,20,10),vinyl,0,0,0,fit);
  add(new T.SphereGeometry(0.115,16,12).scale(0.86,0.89,1.29),rosy,0,0.763,-0.821,fit);
  add(deckTube([[0,0.741,-0.899],[0,0.720,-0.969],[0,0.656,-1.018]],
    0.058,9,9),beak,0,0,0,fit);
  add(new T.SphereGeometry(0.06,10,8).scale(0.62,1.08,1.27),black,0,0.649,-1.023,fit).rotation.x=0.72;
  for(const side of [-1,1]){
    const eye=add(new T.SphereGeometry(0.024,8,6).scale(0.49,1,1),black,side*0.092,0.788,-0.86,fit);
    eye.rotation.z=side*0.18;
    add(new T.SphereGeometry(0.006,6,4),mat(0xffe2cd,{roughness:0.29}),side*0.103,0.797,-0.868,fit);
  }
  cyl(0.018,0.024,0.013,rosy,0.262,0.102,0.43,fit,8);

  const round=createFloat('Boia circular listrada',-2.4,-17.0);
  const stripeMat=vcol({roughness:0.33,envMapIntensity:0.59});
  const stripePieces=[];
  for(let i=0;i<12;i++){
    const form=new T.TorusGeometry(0.403,0.126,11,5,Math.PI*2/12);
    form.rotateZ(i*Math.PI*2/12).rotateX(-Math.PI/2).scale(1,0.71,1);
    stripePieces.push([form,i%2?0xb34a4d:0xf1dfc4]);
  }
  add(mergeGeos(stripePieces),stripeMat,0,0,0,deckFit(round));
  add(new T.TorusGeometry(0.525,0.006,5,40).rotateX(-Math.PI/2),weld,0,0.01,0,deckFit(round));
  cyl(0.018,0.023,0.017,mat(0xd3c5ad),0,0.092,0.421,deckFit(round),9);
}

// Cordões sobre a piscina, postes e soquetes.
{
  const support=deckGroup('Cordões de luz da piscina',0,0,0);
  const led=[],sockets=[],postMat=mat(0x3e454e,{roughness:0.51,metalness:0.39});
  const bulb=deckTurn([[0,-0.04],[0.024,-0.035],[0.036,-0.017],[0.037,0.006],[0.022,0.029],[0.016,0.039],[0,0.039]],9);
  for(const [x,z] of [[-5.3,-14.6],[5.3,-14.6],[-5.3,-21.0],[5.3,-21.0]]){
    const fit=deckFit(support);
    cyl(0.031,0.045,2.84,postMat,x,1.43,z,fit,8);
    add(deckPanel(0.27,0.041,0.27,0.021),postMat,x,0.039,z,fit);
    cyl(0.054,0.046,0.13,brass,x,2.797,z,fit,9);
    for(const dx of [-0.077,0.077])for(const dz of [-0.077,0.077])cyl(0.011,0.013,0.019,metal,x+dx,0.071,z+dz,fit,6);
    colR(x,z,0.08,1);
  }
  for(const [a,b] of [[[-5.3,-14.6],[5.3,-21]],[[5.3,-14.6],[-5.3,-21]],
    [[-5.3,-14.6],[5.3,-14.6]],[[-14.5,-21.3],[14.5,-21.3]]]){
    const n=Math.round(Math.hypot(b[0]-a[0],b[1]-a[1])/0.83),points=[];
    for(let j=0;j<=n;j++){
      const t=j/n,x=a[0]+(b[0]-a[0])*t,z=a[1]+(b[1]-a[1])*t,y=2.85-Math.sin(t*Math.PI)*0.36;
      points.push(new T.Vector3(x,y,z));
      if(j>0&&j<n){
        led.push([bulb.clone().translate(x,y-0.058,z),j%3===0?0xffd4a1:0xffe1ba]);
        sockets.push([new T.CylinderGeometry(0.018,0.019,0.032,6).translate(x,y-0.015,z),0x65605a]);
      }
    }
    support.add(new T.Line(new T.BufferGeometry().setFromPoints(points),new T.LineBasicMaterial({color:0x252631})));
  }
  add(mergeGeos(led),new T.MeshBasicMaterial({vertexColors:true,color:new T.Color(1.62,1.54,1.40),toneMapped:false}),
    0,0,0,deckFit(support));
  add(mergeGeos(sockets),vcol({roughness:0.68,metalness:0.26}),0,0,0,deckFit(support));
}

// Espreguiçadeiras com lona, armação e toalhas dobradas.
function lounger(x,z,towel,i) {
  const frame=deckGroup('Espreguiçadeira '+(i+1),x,0,z),fit=deckFit(frame);
  H.loungers.push(frame);
  const fabric=mat(0xded0bb,{roughness:0.92,envMapIntensity:0.27});
  const teak=mat(0x976844,{roughness:0.73}),join=mat(0x706760,{roughness:0.51,metalness:0.32});
  const seat=add(deckPanel(0.705,0.075,1.41,0.04),fabric,0,0.39,-0.265,{parent:frame});
  seat.name='Assento da espreguiçadeira '+(i+1);
  const back=deckGroup('Encosto inclinado',0,0.417,0.397,frame),hinge=deckFit(back);
  back.rotation.x=-0.78;
  add(deckPanel(0.699,0.078,0.85,0.041),fabric,0,0.015,0.421,hinge);
  for(const side of [-1,1]){
    const sx=side*0.351;
    add(deckPanel(0.053,0.117,1.452,0.013),teak,sx,0.32,-0.262,fit);
    add(deckPanel(0.057,0.082,0.87,0.014),teak,sx,-0.024,0.42,hinge);
    for(const zz of [-0.846,0.408]){
      const leg=add(deckPanel(0.057,0.306,0.055,0.012),teak,sx,0.168,zz,fit);
      leg.rotation.x=zz<0?-0.115:0.14;
      box(0.067,0.023,0.075,join,sx,0.022,zz+(zz<0?-0.016:0.025),fit);
    }
    cyl(0.038,0.038,0.022,join,sx,0.403,0.425,fit,10).rotation.z=Math.PI/2;
    const strut=deckTube([[sx,0.317,0.364],[sx,0.489,0.535],[sx,0.714,0.729]],0.018,3,5);
    add(strut,teak,0,0,0,fit);
    for(const zt of [-0.785,-0.33,0.18])
      box(0.027,0.007,0.092,join,sx,0.386,zt,fit);
  }
  for(const zz of [-0.824,0.36])box(0.65,0.077,0.06,teak,0,0.27,zz,fit);
  if(towel){
    const cloth=new T.BoxGeometry(0.522,0.058,0.373,8,1,8);
    const p=cloth.attributes.position,colors=[];
    for(let k=0;k<p.count;k++){
      const u=p.getX(k)/0.261,v=p.getZ(k)/0.1865;
      p.setXYZ(k,p.getX(k)*(1-0.052*v*v),p.getY(k)+0.011*Math.cos(u*2.5)*(1-v*v)+0.003*Math.sin(v*13),p.getZ(k));
      const band=Math.abs(v)>0.77&&Math.abs(v)<0.96?1.18:0.92+0.08*Math.cos(v*11);
      colors.push(band,band,band);
    }
    cloth.setAttribute('color',new T.Float32BufferAttribute(colors,3));cloth.computeVertexNormals();
    const tw=add(cloth,vcol({color:towel,roughness:0.95}),0,0.467,-0.355,fit);
    tw.name='Toalha dobrada '+(i+1);tw.rotation.y=-0.11;H.towels.push(tw);
  }
  blob(0,0,1.3,2.2,0.37,frame);col(x-0.4,z-1.05,x+0.4,z+1.2,1);
}
[-3.6,-1.2,1.2,3.6].forEach((x,i)=>lounger(x,-12.5,[0xd8ae52,0x397ab5,0,0x487ca9][i],i));

for(const [i,x] of [-2.4,2.4].entries()){
  const table=deckGroup('Mesa lateral da piscina '+(i+1),x,0,-12.3),fit=deckFit(table);
  const footing=mat(0x65686b,{roughness:0.54,metalness:0.41});
  add(deckTurn([[0,0.012],[0.174,0.012],[0.186,0.033],[0.153,0.049],[0.062,0.061],[0.031,0.1],
    [0.022,0.377],[0.037,0.414],[0.089,0.439],[0,0.443]],14),footing,0,0,0,fit);
  const top=add(deckTurn([[0,0],[0.265,0],[0.283,0.011],[0.285,0.035],[0.267,0.045],[0,0.045]],26),
    mat(0xe2d7bf,{roughness:0.58}),0,0.441,0,{parent:table});
  top.name='Tampo da mesa lateral '+(i+1);
  const tumbler=deckGroup('Copo da mesa da piscina',0.084,0.486,-0.027,table),glass=deckFit(tumbler);
  add(deckTurn([[0,0],[0.041,0],[0.046,0.009],[0.048,0.096],[0.043,0.112],
    [0.038,0.112],[0.037,0.098],[0.036,0.026],[0,0.02]],16),
    new T.MeshStandardMaterial({color:0xe6ded4,roughness:0.16,transparent:true,opacity:0.32,depthWrite:false}),
    0,0,0,glass);
  const liquid=add(deckTurn([[0,0.023],[0.035,0.023],[0.041,0.079],[0,0.079]],14),
    mat(0xe39d5f,{roughness:0.37,emissive:0xc57d48,emissiveIntensity:0.26}),0,0,0,glass);
  liquid.name='Líquido do copo '+(i+1);H.sideDrink.push(liquid);
  const ice=deckPanel(0.027,0.029,0.026,0.005),cold=mat(0xc8e0df,{roughness:0.38});
  add(ice,cold,-0.013,0.085,0.005,{...glass,ry:-0.46});
  add(ice,cold,0.013,0.085,-0.008,{...glass,ry:0.63});
  add(new T.CylinderGeometry(0.029,0.029,0.006,11,1,false,0,Math.PI),
    mat(0xdbb15c,{roughness:0.71}),0.035,0.11,0.024,glass).rotation.z=0.82;
  blob(0,0,0.66,0.66,0.35,table);colR(x,-12.3,0.2,1);
}

for(const [i,x] of [-5.6,5.6].entries()){
  const shade=deckGroup('Guarda-sol '+(i+1),x,0,-12.4),fit=deckFit(shade);
  const metalwork=mat(0x736558,{roughness:0.56,metalness:0.44});
  add(deckTurn([[0,0.012],[0.196,0.012],[0.205,0.038],[0.178,0.071],[0.061,0.083],[0.043,0.113]],16),
    mat(0x67676a,{roughness:0.72}),0,0,0,fit);
  cyl(0.026,0.035,2.46,metalwork,0,1.23,0,fit,9);
  cyl(0.052,0.044,0.104,brass,0,1.924,0,fit,10);
  const canopy=[],colors=[],triangles=[],panels=8,sideCount=48,bands=5;
  const point=(r,a)=>{
    const eased=r/1.29;
    return [Math.cos(a)*r,2.521-0.408*eased*eased+0.026*Math.cos(a*panels)*eased**2,Math.sin(a)*r];
  };
  for(let b=0;b<=bands;b++)for(let side=0;side<=sideCount;side++){
    const a=side/sideCount*2*Math.PI,r=Math.max(0.014,b/bands*1.29);
    canopy.push(...point(r,a));
    const color=b===bands?0x9b7c60:(Math.floor((side+0.6)/6)%2?0xd3a178:0xe6c7a0);
    const tone=new T.Color(color);colors.push(tone.r,tone.g,tone.b);
    if(b<bands&&side<sideCount){
      const first=b*(sideCount+1)+side,next=first+sideCount+1;
      triangles.push(first,first+1,next,next,first+1,next+1);
    }
  }
  const geometry=new T.BufferGeometry();
  geometry.setAttribute('position',new T.Float32BufferAttribute(canopy,3));
  geometry.setAttribute('color',new T.Float32BufferAttribute(colors,3));
  geometry.setIndex(triangles);geometry.computeVertexNormals();
  add(geometry,vcol({roughness:0.91,side:T.DoubleSide}),0,0,0,{parent:shade,occ:true}).name='Lona do guarda-sol '+(i+1);
  const braces=[];
  for(let j=0;j<panels;j++){
    const a=j*2*Math.PI/panels;
    const rib=[0.037,0.39,0.74,1.05,1.28].map(r=>point(r,a)).map(([x,y,z])=>[x,y-0.018,z]);
    braces.push([deckTube(rib,0.013,9,5),0x6b5f57]);
    const tip=point(1.285,a);
    braces.push([new T.SphereGeometry(0.028,7,5).translate(tip[0],tip[1]-0.012,tip[2]),0xa38869]);
  }
  add(mergeGeos(braces),vcol({roughness:0.63,metalness:0.23}),0,0,0,fit);
  add(deckTurn([[0.072,0],[0.069,0.018],[0.038,0.034],[0.032,0.063],[0,0.073]],13),brass,0,2.515,0,fit);
  colR(x,-12.4,0.12,1);blob(0,0,2.4,2.4,0.27,shade);
}

// Braseiro do terraço com bancos segmentados, tecido e cooler.
const FIRE=[];
const hearth=deckGroup('Lounge da fogueira',-10.2,0,-16.6);
{
  const fit=deckFit(hearth),seatWood=mat(0x856451,{roughness:0.71});
  const bronze=mat(0x8c6b59,{roughness:0.51,metalness:0.39});
  const masonry=mat(0x746159,{roughness:0.92});
  const slab=mat(0x9a8371,{roughness:0.8});
  const rug=canvasTex(512,512,(c,w,h)=>{
    c.fillStyle='#5f4840';c.fillRect(0,0,w,h);
    const center=w/2;
    for(const [radius,color,width] of [[239,'#7c5848',18],[225,'#c79c78',3],[210,'#a77e63',6],
      [181,'#b28968',2],[129,'#a17661',1.4],[109,'#a17661',1.3]]){
      c.beginPath();c.arc(center,center,radius,0,2*Math.PI);
      c.strokeStyle=color;c.lineWidth=width;c.stroke();
    }
    c.strokeStyle='#b38463';c.lineWidth=2;
    for(let i=0;i<40;i++){
      const a=i*2*Math.PI/40;
      c.beginPath();
      for(const [index,[r,t]] of [[204,a],[194,a+0.05],[185,a],[194,a-0.05],[204,a]].entries()){
        const x=center+Math.cos(t)*r,z=center+Math.sin(t)*r;
        if(index)c.lineTo(x,z);else c.moveTo(x,z);
      }
      c.stroke();
    }
    const random=mulberry32(86);
    for(let j=0;j<1900;j++){
      c.fillStyle=j%2?'rgba(232,177,134,.13)':'rgba(36,26,25,.17)';
      c.fillRect(random()*w,random()*h,1+random()*2,0.8);
    }
  });
  add(new T.CircleGeometry(3.28,45).rotateX(-Math.PI/2),new T.MeshStandardMaterial({map:rug,roughness:0.98}),
    0,0.019,0,fit).name='Tapete do lounge';
  add(deckTurn([[0,0.014],[0.78,0.014],[0.826,0.051],[0.841,0.096],[0.774,0.208],
    [0.72,0.342],[0.669,0.383],[0.648,0.404],[0.598,0.375],[0.528,0.188],[0,0.182]],34),
    masonry,0,0,0,{parent:hearth}).name='Cuba do braseiro';
  add(deckTurn([[0.646,0.355],[0.724,0.357],[0.758,0.382],[0.747,0.409],[0.705,0.428],
    [0.645,0.428],[0.626,0.411],[0.64,0.37]],33),bronze,0,0,0,fit);
  add(deckTurn([[0.762,0.061],[0.813,0.06],[0.838,0.076],[0.839,0.108],[0.817,0.111]],29),
    slab,0,0,0,fit);
  cyl(0.561,0.551,0.024,mat(0x292127,{roughness:0.94}),0,0.349,0,fit,29);
  const emberM=vcol({roughness:0.95,emissive:0xf75429,emissiveIntensity:0.29});
  const embers=[],random=mulberry32(71),coal=new T.DodecahedronGeometry(1,0);
  for(let i=0;i<34;i++){
    const a=random()*2*Math.PI,r=0.519*Math.sqrt(random()),sz=0.031+random()*0.058;
    embers.push([coal.clone().scale(sz,sz*0.69,sz*0.87).rotateY(a).translate(Math.cos(a)*r,0.374,Math.sin(a)*r),
      [0x5d2f27,0x422928,0x733f34,0x372d2d][i%4]]);
  }
  add(mergeGeos(embers),emberM,0,0,0,fit).name='Carvões do braseiro';
  for(const [i,[x,z,yaw]] of [[-0.08,0.015,0.82],[0.08,-0.056,-0.72],[-0.15,0.14,0.41]].entries()){
    const log=deckGroup('Lenha carbonizada',x,0.409+i%2*0.039,z,hearth),lf=deckFit(log);
    log.rotation.y=yaw;
    const len=0.47-i*0.052;
    cyl(0.061,0.073,len,mat(i%2?0x493035:0x533734,{roughness:0.89}),0,0,0,lf,8).rotation.z=Math.PI/2;
    for(const sign of [-1,1])
      cyl(0.056,0.058,0.007,mat(0x88604c,{roughness:0.98}),sign*(len*0.5+0.003),0,0,lf,8).rotation.z=Math.PI/2;
    for(let j=0;j<5;j++){
      const a=0.3+j*1.19;
      box(len*0.8,0.011,0.011,mat(0x382529),0,Math.sin(a)*0.064,Math.cos(a)*0.064,lf);
    }
  }
  const shape=[[0.079,-0.196],[0.126,-0.127],[0.143,-0.057],[0.116,0.026],
    [0.103,0.109],[0.067,0.214],[0.033,0.303],[0.0,0.403]];
  const tongue=deckTurn(shape,12),p=tongue.attributes.position;
  const colors=[];
  for(let j=0;j<p.count;j++){
    const x=p.getX(j),y=p.getY(j),z=p.getZ(j),a=Math.atan2(x,z),u=(y+0.196)/0.599;
    p.setXYZ(j,x*(1+0.168*Math.sin(a*3+y*25))+0.047*Math.sin(u*6.283)*u,
      y,z*(1+0.13*Math.sin(a*4+y*17))-0.07*u*u);
    colors.push(0.72+0.28*(1-u),0.54+0.45*(1-u),0.8+0.2*u);
  }
  tongue.setAttribute('color',new T.Float32BufferAttribute(colors,3));tongue.computeVertexNormals();
  for(let i=0;i<5;i++){
    const a=i*2*Math.PI/5,r=i?0.185:0;
    const flame=add(tongue,new T.MeshBasicMaterial({side:T.DoubleSide,vertexColors:true,
      color:new T.Color(i%2?0xffb14e:0xe8793b).multiplyScalar(1.34),toneMapped:false,
      transparent:true,opacity:0.83,depthWrite:false}),Math.cos(a)*r,0.62,Math.sin(a)*r,fit);
    flame.name='Chama '+(i+1)+' do braseiro';
    flame.rotation.y=a;flame.renderOrder=2;flame.userData.ph=i*1.3;FIRE.push(flame);
  }

  const arc=(inner,outer,mid,half,h,bevel)=> {
    const shape=new T.Shape();
    for(let i=0;i<=12;i++){
      const a=mid-half+2*half*i/12,x=Math.cos(a)*inner,z=-Math.sin(a)*inner;
      if(i)shape.lineTo(x,z);else shape.moveTo(x,z);
    }
    for(let i=12;i>=0;i--){
      const a=mid-half+2*half*i/12;
      shape.lineTo(Math.cos(a)*outer,-Math.sin(a)*outer);
    }
    shape.closePath();
    return new T.ExtrudeGeometry(shape,{depth:h,bevelEnabled:true,bevelThickness:bevel,
      bevelSize:bevel,bevelSegments:1,steps:1,curveSegments:1}).rotateX(-Math.PI/2);
  };
  const tan=mat(0xd4c7b5,{roughness:0.91}),baseLinen=mat(0xa89681,{roughness:0.92});
  for(let i=0;i<3;i++){
    const a=i*2*Math.PI/3+Math.PI/6,bench=deckGroup('Banco curvo da fogueira '+(i+1),0,0,0,hearth);
    const options=deckFit(bench);
    add(arc(1.77,2.12,a,0.561,0.121,0.019),seatWood,0,0.228,0,options);
    const cushion=add(arc(1.706,2.151,a,0.561,0.093,0.027),tan,0,0.353,0,options);
    cushion.name='Assento curvo '+(i+1);
    add(arc(2.086,2.207,a,0.545,0.181,0.034),baseLinen,0,0.465,0,options);
    for(const d of [-0.445,0,0.445]){
      const t=a+d,cx=Math.cos(t)*1.95,cz=Math.sin(t)*1.95;
      const foot=add(deckPanel(0.13,0.226,0.211,0.019),seatWood,cx,0.128,cz,options);foot.rotation.y=-t;
    }
    for(const [j,d] of [-0.381,0.38].entries()){
      const t=a+d;
      const c=add(deckPanel(0.348,0.104,0.293,0.046),[cushM,cushM2,cushM3][i],
        Math.cos(t)*1.945,0.518,Math.sin(t)*1.945,options);
      c.name='Almofada da fogueira '+(i*2+j+1);c.rotation.set(j?0.12:-0.08,-t+0.23,0.05,'YXZ');
    }
    colR(-10.2+Math.cos(a)*1.95,-16.6+Math.sin(a)*1.95,0.55,1);
  }
}
const fireLight=new T.PointLight(0xff9040,1.8,8,2);
fireLight.position.set(0,1.2,0);hearth.add(fireLight);
H.firePool=pool(-10.2,-16.6,3.0,0xff8a30,0.39,DH+0.022);
colR(-10.2,-16.6,0.95,1);

const cooler=deckGroup('Cooler do terraço',-7.9,0,-14.1);
const coolerLid=deckGroup('Tampa articulada do cooler',0,0.457,-0.195,cooler);
{
  const fit=deckFit(cooler),marine=mat(0x477685,{roughness:0.42,envMapIntensity:0.52});
  const linerMat=mat(0xd3cec4,{roughness:0.73}),rubber=mat(0x44444a,{roughness:0.78});
  const shell=[deckPanel(0.594,0.051,0.411,0.026).translate(0,0.047,0)];
  for(const side of [-1,1]){
    shell.push(deckPanel(0.062,0.369,0.409,0.018).translate(side*0.276,0.247,0));
    shell.push(deckPanel(0.501,0.369,0.056,0.022).translate(0,0.247,side*0.181));
  }
  H.coolerBody=add(mergeGeos(shell.map(part=>[part,0xffffff])),marine,0,0,0,{parent:cooler});
  H.coolerBody.name='Casco aberto do cooler';
  for(const side of [-1,1]){
    add(deckPanel(0.022,0.064,0.381,0.012),linerMat,side*0.24,0.418,0,fit);
    add(deckPanel(0.479,0.064,0.021,0.012),linerMat,0,0.418,side*0.157,fit);
    box(0.087,0.024,0.354,rubber,side*0.211,0.023,0,fit);
    add(deckTube([[side*0.298,0.295,0.078],[side*0.344,0.332,0.079],
      [side*0.357,0.35,-0.061],[side*0.298,0.309,-0.09]],0.017,12,6),rubber,0,0,0,fit);
    cyl(0.042,0.043,0.024,brass,side*0.173,0.458,-0.194,fit,9).rotation.z=Math.PI/2;
  }
  add(deckPanel(0.643,0.067,0.447,0.038),linerMat,0,0.034,0.192,{parent:coolerLid});
  add(deckPanel(0.564,0.013,0.373,0.023),rubber,0,-0.005,0.192,deckFit(coolerLid));
  for(const side of [-1,1]){
    add(deckPanel(0.057,0.09,0.026,0.009),rubber,side*0.19,0.013,0.402,deckFit(coolerLid));
    box(0.078,0.021,0.035,marine,side*0.19,0.383,0.204,fit);
  }
  const ice=[],rand=mulberry32(5),cube=new T.BoxGeometry(0.071,0.063,0.056);
  for(let i=0;i<27;i++){
    const x=(rand()-0.5)*0.453,y=0.311+rand()*0.058,z=(rand()-0.5)*0.285;
    ice.push([cube.clone().rotateX(rand()*2).rotateY(rand()*6.2).translate(x,y,z),
      [0xd1e4e6,0xaabdc4,0xe0e8e3,0xb7cfd3][i%4]]);
  }
  add(mergeGeos(ice),vcol({roughness:0.31,envMapIntensity:0.63}),0,0,0,fit).name='Gelo do cooler';
  const bottle=deckTurn([[0,0],[0.026,0],[0.035,0.012],[0.034,0.143],[0.027,0.166],
    [0.014,0.189],[0.013,0.216],[0.016,0.221],[0,0.222]],11);
  for(const [i,[x,z]] of [[-0.14,-0.068],[0.05,0.06],[0.176,-0.081]].entries()){
    const fill=add(bottle,mat([0x436955,0xaf764f,0x78888c][i],{roughness:0.45}),x,0.216,z,fit);
    fill.rotation.set(0.11,i,0.14-i*0.12);
    cyl(0.016,0.016,0.013,mat([0xd1b168,0x572f36,0xb27867][i]),0,0.22,0,deckFit(fill),10);
    cyl(0.0345,0.0345,0.043,mat([0xe1cf9a,0xdbc3af,0xb5c1c8][i]),0,0.112,0,deckFit(fill),16);
  }
  blob(0,0,1.0,0.8,0.38,cooler);colR(-7.9,-14.1,0.45,1);
}

// Piano de cauda com aro curvado, cordas e uma tampa presa à dobradiça.
const piano=deckGroup('Piano de cauda do terraço',-9.5,0,-11.9);
{
  const fit=deckFit(piano),ivory=mat(0xe9ddce,{roughness:0.29,metalness:0.06,envMapIntensity:0.56});
  const felt=mat(0x705957,{roughness:0.91}),lacquer=mat(0x333037,{roughness:0.4,metalness:0.18});
  const iron=mat(0xa79b83,{roughness:0.53,metalness:0.45});
  const outline=(path,scale=1)=>{
    const f=(fn,...points)=>path[fn](...points.map(value=>value*scale));
    f('moveTo',-0.735,-0.75);f('lineTo',0.737,-0.75);f('lineTo',0.737,-0.127);
    f('bezierCurveTo',0.746,0.173,0.549,0.363,0.411,0.62);
    f('bezierCurveTo',0.261,0.905,-0.241,0.976,-0.516,0.819);
    f('bezierCurveTo',-0.696,0.715,-0.741,0.601,-0.735,0.394);
    path.closePath();return path;
  };
  const extrude=(shape,height,bevel=0)=>new T.ExtrudeGeometry(shape,{depth:height,
    bevelEnabled:bevel>0,bevelSize:bevel,bevelThickness:bevel,bevelSegments:1,steps:1,curveSegments:8})
    .rotateX(-Math.PI/2);
  const ring=outline(new T.Shape());
  ring.holes.push(outline(new T.Path(),0.872));
  add(extrude(ring,0.263,0.018),ivory,0,0.752,0,{parent:piano}).name='Aro curvo do piano';
  add(extrude(outline(new T.Shape(),0.922),0.038),lacquer,0,0.751,0,fit);
  add(extrude(outline(new T.Shape(),0.855),0.028),mat(0xa57d63,{roughness:0.58}),0,0.787,0,fit);
  const strings=[];
  for(let i=0;i<27;i++){
    const a=-0.565+i*0.039,x0=a-0.071,z0=0.52,x1=0.7*a-0.09,z1=-0.59+Math.abs(a)*0.62;
    const yaw=Math.atan2(x1-x0,z1-z0),distance=Math.hypot(x1-x0,z1-z0);
    strings.push([new T.BoxGeometry(0.0045,0.004,distance).rotateY(yaw)
      .translate((x0+x1)*0.5,0.846+(i%3)*0.005,(z0+z1)*0.5),i%3?0xc49562:0xe1c79d]);
  }
  add(mergeGeos(strings),vcol({roughness:0.55,metalness:0.51}),0,0,0,fit).name='Cordas e sobretons do piano';
  add(deckPanel(1.194,0.03,0.12,0.012),iron,0,0.828,0.483,fit);
  const ledge=add(deckPanel(1.422,0.051,0.338,0.013),ivory,0,1.008,0.494,fit);ledge.name='Tampo da partitura';
  add(deckPanel(1.44,0.118,0.34,0.021),ivory,0,0.895,0.818,fit);
  box(1.331,0.014,0.211,felt,0,0.958,0.842,fit);
  const whiteKeys=[],blackKeys=[],step=1.306/52;
  for(let i=0;i<52;i++){
    const x=(i-25.5)*step;
    whiteKeys.push([new T.BoxGeometry(step-0.0022,0.022,0.203).translate(x,0.975,0.842),
      [0xeee5d8,0xe4d9ca,0xf0e8dc][i%3]]);
    if(i<51&&[0,2,3,5,6].includes(i%7))
      blackKeys.push([new T.BoxGeometry(0.014,0.02,0.115).translate(x+step*0.5,0.996,0.805),0x2f2c34]);
  }
  add(mergeGeos([...whiteKeys,...blackKeys]),vcol({roughness:0.63}),0,0,0,fit).name='Teclado de 88 teclas';
  const rack=H.pianoRack=deckGroup('Estante do piano',0,1.029,0.528,piano);
  add(deckPanel(0.642,0.197,0.026,0.027),ivory,0,0.106,0,deckFit(rack)).rotation.x=-0.29;
  box(0.614,0.014,0.066,iron,0,0.044,0.034,deckFit(rack));
  const lid=H.pianoLid=deckGroup('Tampa do piano presa à dobradiça',-0.728,1.035,0,piano);
  lid.rotation.z=0.55;
  add(extrude(outline(new T.Shape()),0.022,0.008).translate(0.728,0,0),ivory,0,0,0,deckFit(lid));
  for(const z of [-0.423,-0.213,0.147,0.396])cyl(0.018,0.018,0.059,iron,0,0,z,deckFit(lid),10).rotation.x=Math.PI/2;
  const prop=H.pianoProp=deckGroup('Haste da tampa',0.475,1.039,0.351,piano);
  add(deckTube([[0,0,0],[-0.124,0.338,0],[-0.223,0.604,0]],0.014,4,7),iron,0,0,0,deckFit(prop));
  for(const [x,z] of [[-0.626,0.602],[0.626,0.602],[-0.155,-0.691]]){
    const leg=deckTurn([[0,0],[0.052,0],[0.059,0.018],[0.038,0.074],[0.049,0.28],[0.075,0.651],[0.089,0.708]],9);
    add(leg,ivory,x,0.037,z,fit);
    cyl(0.041,0.037,0.078,iron,x,0.039,z,fit,10).rotation.x=Math.PI/2;
  }
  for(const side of [-1,1])cyl(0.018,0.023,0.413,ivory,side*0.097,0.403,0.39,fit,7);
  add(deckPanel(0.29,0.071,0.098,0.015),lacquer,0,0.201,0.392,fit);
  for(const x of [-0.073,0,0.073]){
    const pedal=add(deckPanel(0.045,0.022,0.152,0.008),iron,x,0.142,0.521,fit);
    pedal.rotation.x=0.16;
  }

  const candelabra=deckGroup('Castiçal de três velas',0.56,1.04,0.451,piano),g=deckFit(candelabra);
  const wax=mat(0xf1d8b3,{roughness:0.88});
  const goldParts=[[deckTurn([[0,0],[0.091,0],[0.101,0.018],[0.088,0.039],
    [0.039,0.049],[0.024,0.111],[0.018,0.157],[0.029,0.235]],15),0xffffff]];
  for(const side of [-1,1]){
    const arm=deckTube([[0,0.152,0],[side*0.064,0.141,0],[side*0.107,0.182,0],
      [side*0.116,0.219,0]],0.013,11,7);
    goldParts.push([arm,0xffffff]);
  }
  for(const x of [-0.117,0,0.117]){
    const y=x===0?0.242:0.212;
    goldParts.push([deckTurn([[0.011,0],[0.044,0.018],[0.043,0.027],
      [0.025,0.037],[0.023,0.047]],12).translate(x,y,0),0xffffff]);
    add(deckTurn([[0,0],[0.025,0],[0.027,0.098],[0.025,0.113],[0.018,0.112],
      [0.013,0.108],[0,0.108]],12),wax,x,y+0.034,0,g);
    const flame=add(lanternFlame,lanternFlameMat,x,y+0.164,0,g);
    flame.scale.setScalar(0.62);FLAMES.push(flame);H.pianoFlames.push(flame);
  }
  H.pianoCandle=add(mergeGeos(goldParts),mat(0xad8454,{roughness:0.48,metalness:0.52}),0,0,0,g);
  H.pianoCandle.name='Latão do castiçal do piano';
  const stool=deckGroup('Banco estofado do piano',0,0,1.398,piano),seat=deckFit(stool);
  add(deckPanel(0.87,0.094,0.375,0.044),lacquer,0,0.474,0,seat);
  add(deckPanel(0.856,0.083,0.372,0.045),felt,0,0.519,0,seat);
  for(const x of [-0.352,0.352])for(const z of [-0.133,0.133]){
    cyl(0.032,0.023,0.417,ivory,x,0.224,z,seat,8);
    cyl(0.034,0.03,0.039,iron,x,0.039,z,seat,8);
  }
  pool(-9.5,-11.6,2.2,0xffd29a,0.3,DH+0.022);blob(0,0,2.6,2.6,0.36,piano);
  col(-10.4,-12.9,-8.6,-11.0,1);
}


// Carrinho de serviço com rodízios, corrimão e louça de bar.
{
  const cart=deckGroup('Carrinho de bar do terraço',9,0,-13.3),fit=deckFit(cart);
  const railMat=mat(0x977456,{roughness:0.49,metalness:0.54});
  const wood=mat(0x84654c,{roughness:0.73}),tire=mat(0x3c3a3d,{roughness:0.84});
  for(const [i,y] of [0.294,0.838].entries()){
    const shelf=add(deckPanel(1.53,0.045,0.706,0.026),wood,0,y,0,fit);
    shelf.name=i?'Tampo do carrinho de bar':'Prateleira inferior do carrinho';
    for(const s of [-1,1]){
      box(1.498,0.026,0.016,railMat,0,y+0.024,s*0.346,fit);
      box(0.016,0.027,0.686,railMat,s*0.747,y+0.024,0,fit);
    }
  }
  for(const x of [-0.694,0.694])for(const z of [-0.298,0.298]){
    cyl(0.021,0.026,0.744,railMat,x,0.502,z,fit,8);
    cyl(0.038,0.039,0.055,railMat,x,0.139,z,fit,8);
    const wheel=deckGroup('Rodízio do carrinho',x,0.075,z,cart),part=deckFit(wheel);
    wheel.rotation.y=(x>0?1:-1)*0.47;
    cyl(0.064,0.064,0.037,tire,0,0,0,part,15).rotation.x=Math.PI/2;
    for(const mz of [-0.02,0.02])
      cyl(0.028,0.031,0.009,railMat,0,0,mz,part,11).rotation.x=Math.PI/2;
    for(const mz of [-0.032,0.032])box(0.029,0.078,0.011,railMat,0,0.036,mz,part);
  }
  add(deckTube([[0.692,0.863,-0.298],[0.741,0.926,-0.298],[0.79,0.964,-0.274],[0.79,0.964,0],
    [0.79,0.964,0.274],[0.741,0.926,0.298],[0.692,0.863,0.298]],0.017,18,7),railMat,0,0,0,fit);
  const style=deckTurn([[0,0],[0.047,0],[0.054,0.018],[0.049,0.186],[0.04,0.212],
    [0.021,0.235],[0.018,0.287],[0.021,0.295],[0,0.295]],13);
  for(const [i,[x,z,h]] of [[-0.63,-0.217,0.78],[-0.441,-0.224,0.95],[-0.24,-0.229,0.91],
    [0.017,-0.222,1.03],[0.221,-0.222,0.81],[0.437,-0.207,0.86]].entries()){
    const hue=[0x395856,0x688369,0xa66b4b,0x617d8b,0x9b684c,0x506854][i];
    const bottle=add(style,mat(hue,{roughness:0.35,metalness:0.07,envMapIntensity:0.54}),x,0.872,z,fit);
    bottle.scale.y=h;bottle.name='Garrafa do carrinho '+(i+1);
    cyl(0.048,0.0485,0.055,mat([0xddcab6,0xd2ae76,0x9e797c,0xa3aaa6][i%4],{roughness:0.87}),
      0,0.114,0,deckFit(bottle),13);
    cyl(0.022,0.022,0.019,mat(0xb4a085,{roughness:0.69}),0,0.291,0,deckFit(bottle),10);
  }
  const tray=add(deckPanel(0.481,0.017,0.237,0.028),railMat,0.296,0.885,0.167,fit);
  tray.name='Bandeja do bar';
  const cup=deckTurn([[0,0],[0.033,0],[0.036,0.012],[0.043,0.082],[0.038,0.082],
    [0.033,0.028],[0,0.019]],12);
  const glass=new T.MeshStandardMaterial({color:0xe4ded9,roughness:0.25,transparent:true,opacity:0.42,depthWrite:false});
  for(const [x,z] of [[0.19,0.142],[0.315,0.146],[0.415,0.197]])
    add(cup,glass,x,0.894,z,fit);
  const crate=deckGroup('Caixa da prateleira inferior',-0.36,0.329,0,cart);
  box(0.452,0.023,0.387,wood,0,0.011,0,deckFit(crate));
  for(const s of [-1,1]){
    box(0.463,0.199,0.023,wood,0,0.106,s*0.187,deckFit(crate));
    box(0.026,0.199,0.371,wood,s*0.222,0.106,0,deckFit(crate));
  }
  const bucket=H.cartBucket=deckGroup('Balde de gelo do carrinho',-0.453,0.872,0.108,cart),ice=deckFit(bucket);
  add(deckTurn([[0,0],[0.096,0],[0.102,0.019],[0.131,0.177],[0.135,0.2],
    [0.124,0.205],[0.114,0.182],[0.088,0.039],[0,0.036]],22),
    mat(0xa9aba7,{roughness:0.36,metalness:0.69}),0,0,0,ice);
  for(const s of [-1,1]){
    const loop=new T.TorusGeometry(0.033,0.007,6,12).rotateY(Math.PI/2);
    add(loop,railMat,s*0.134,0.138,0,ice).rotation.z=s*0.19;
  }
  const cubes=[],iceCube=new T.BoxGeometry(0.058,0.053,0.054),random=mulberry32(97);
  for(let i=0;i<10;i++){
    const a=i*2.399,z=0.082*Math.sqrt((1+i)/10);
    cubes.push([iceCube.clone().rotateZ(random()).rotateY(a).translate(Math.cos(a)*z,0.137+random()*0.026,Math.sin(a)*z),
      [0xe2e6dd,0xbae1e1,0xc6dcd9][i%3]]);
  }
  add(mergeGeos(cubes),vcol({roughness:0.31,envMapIntensity:0.57}),0,0,0,ice);
  const champ=H.cartChamp=deckGroup('Champanhe no gelo',0.015,0.057,0.034,bucket);
  champ.rotation.z=-0.24;
  add(style,mat(0x384d42,{roughness:0.31}),0,0,0,deckFit(champ));
  add(deckTurn([[0.03,0],[0.022,0.024],[0.018,0.048],[0.02,0.115],[0,0.116]],13),
    mat(0xccac72,{roughness:0.49,metalness:0.44}),0,0.183,0,deckFit(champ));
  cyl(0.052,0.051,0.051,mat(0xdfc6a3,{roughness:0.89}),0,0.115,0,deckFit(champ),13);
  plight(9,DH+1.6,-13.3,0xffc27a,0.9,5);
  col(8.2,-13.7,9.8,-12.9,1);blob(0,0,2.2,1.4,0.38,cart);
}

DECK_TABLES.forEach(([x,z],i)=>{
  const table=deckGroup('Mesa alta do terraço '+(i+1),x,0,z),fit=deckFit(table);
  const alloy=mat(0xa58455,{roughness:0.48,metalness:0.47});
  add(deckTurn([[0,0.014],[0.21,0.014],[0.234,0.034],[0.221,0.064],[0.182,0.088],
    [0.054,0.133],[0.035,0.172],[0.027,0.934],[0.047,0.991],[0.10,1.03],[0,1.035]],15),alloy,0,0,0,fit);
  add(deckTurn([[0.358,0],[0.406,0],[0.426,0.013],[0.423,0.03],[0.39,0.048]],23),alloy,0,1.036,0,fit);
  const top=cyl(0.4,0.392,0.043,marble,0,1.061,0,{parent:table},24);
  top.name='Tampo da mesa alta do terraço '+(i+1);
  add(deckTurn([[0,0],[0.058,0],[0.065,0.009],[0.059,0.023],[0.038,0.029],[0,0.027]],13),
    alloy,0,1.083,0,fit);
  add(deckTurn([[0,0],[0.032,0],[0.035,0.02],[0.033,0.089],[0.03,0.101],[0.022,0.099],[0,0.096]],11),
    waxLight,0,1.106,0,fit);
  const flame=add(lanternFlame,lanternFlameMat,0,1.223,0,fit);
  flame.scale.setScalar(0.62);FLAMES.push(flame);H.dFlame[i]=flame;
  pool(x,z,1.3,0xffa850,0.2,DH+0.022);blob(0,0,0.9,0.9,0.35,table);colR(x,z,0.35,1);
});

// Telescópio com tripé, lentes e pano preso ao tubo óptico.
const telescope=deckGroup('Telescópio do terraço',12.2,1.25,-9.7);
const teleHead=deckGroup('Cabeça móvel do telescópio',0,0,0,telescope);
{
  const support=deckFit(telescope),bronze=mat(0xb08b60,{roughness:0.43,metalness:0.59});
  const black=mat(0x3b373b,{roughness:0.59,metalness:0.32}),pine=mat(0x8c6148,{roughness:0.78});
  for(let i=0;i<3;i++){
    const a=i*2*Math.PI/3;
    const leg=deckGroup('Perna do tripé '+(i+1),0,0,0,telescope),fit=deckFit(leg);
    leg.rotation.y=a;
    add(deckTube([[0,-0.038,0.075],[0,-0.424,0.19],[0,-0.837,0.323],[0,-1.215,0.425]],
      0.034,10,7),pine,0,0,0,fit);
    box(0.074,0.039,0.086,black,0,-1.219,0.425,fit);
    cyl(0.039,0.04,0.111,bronze,0,-0.691,0.276,fit,10).rotation.x=-0.31;
    add(deckTube([[0,-0.606,0.043],[0,-0.668,0.151],[0,-0.786,0.295]],0.012,5,6),bronze,0,0,0,fit);
  }
  add(deckTurn([[0,0],[0.069,0],[0.093,0.035],[0.095,0.069],[0.07,0.121],[0,0.126]],18),
    bronze,0,-0.161,0,support);
  const optics=deckFit(teleHead),body=mat(0x6d6260,{roughness:0.54,metalness:0.28});
  add(deckTurn([[0.072,0],[0.108,0],[0.114,0.036],[0.114,0.143],[0.093,0.163],[0.078,0.232],
    [0.067,0.827],[0.053,0.886],[0.051,0.975],[0.032,0.972],[0.045,0.66],[0.086,0.127],[0.089,0.008]],24)
    .rotateX(-Math.PI/2).translate(0,0,0.612),bronze,0,0,0,optics).name='Tubo óptico de latão';
  add(new T.CylinderGeometry(0.089,0.078,0.527,15).rotateX(Math.PI/2),body,0,0,-0.014,optics);
  for(const [z,r] of [[0.447,0.096],[0.134,0.094],[-0.304,0.071],[-0.388,0.065]]){
    add(new T.TorusGeometry(r,0.01,5,20),bronze,0,0,z,optics);
  }
  const lensMat=mat(0x67a1bc,{roughness:0.16,metalness:0.25,emissive:0x315265,
    emissiveIntensity:0.41,envMapIntensity:0.68});
  H.teleLens=add(new T.SphereGeometry(0.084,21,9).scale(1,1,0.29),lensMat,0,0,0.593,optics);
  H.teleLens.name='Lente convexa objetiva';
  const eyepiece=deckTurn([[0.031,0],[0.051,0.014],[0.048,0.052],[0.036,0.091],[0.027,0.092]],17).rotateX(Math.PI/2);
  add(eyepiece,black,0,0,-0.369,optics);
  add(new T.CircleGeometry(0.026,14).rotateY(Math.PI),lensMat.clone(),0,0,-0.462,optics);
  for(const x of [-0.108,0.108]){
    cyl(0.058,0.054,0.039,black,x,-0.03,-0.075,optics,15).rotation.z=Math.PI/2;
    cyl(0.021,0.023,0.019,bronze,x*1.22,-0.03,-0.075,optics,11).rotation.z=Math.PI/2;
  }
  const shroud=H.teleCover=deckGroup('Pano sobre a lente',0,0,0.616,teleHead),cloth=deckFit(shroud);
  add(deckTurn([[0,0],[0.083,0],[0.117,0.024],[0.121,0.098],[0.113,0.113],[0.104,0.102]],19)
    .rotateX(Math.PI/2).translate(0,0,-0.009),mat(0x36303c,{roughness:0.96}),0,0,0,cloth);
  const folds=new T.PlaneGeometry(0.271,0.273,8,7);
  const a=folds.attributes.position;
  for(let i=0;i<a.count;i++){
    const x=a.getX(i),y=a.getY(i),u=(y+0.1365)/0.273;
    a.setXYZ(i,x*(0.92+0.17*(1-u)),y-0.081,0.012+Math.cos(x*47)*(0.005+0.014*(1-u)));
  }
  folds.computeVertexNormals();
  add(folds,mat(0x474047,{side:T.DoubleSide,roughness:0.95}),0,0,0,cloth);
  shroud.visible=false;
}
const TELE_REST=[-0.9,2.6],TELE_AIM=[-0.26,0];
teleHead.rotation.order='YXZ';teleHead.rotation.x=TELE_REST[0];teleHead.rotation.y=TELE_REST[1];
colR(12.2,-9.7,0.32,1);blob(12.2,-9.7,1.0,1.0,0.35,DK);


// Floreiras do jardim e bancada de cultivo.
{
  const plot=deckGroup('Jardim do terraço',0,0,0);
  const cedar=mat(0x7d5849,{roughness:0.74}),earth=mat(0x55402e,{roughness:0.99});
  const foliage=vcol({side:T.DoubleSide,roughness:0.76});
  const leaf=new T.BufferGeometry();
  leaf.setAttribute('position',new T.Float32BufferAttribute([0,0,0,-0.33,0.12,0.34,-0.24,0.08,0.73,
    0,0,1,0.24,0.08,0.73,0.33,0.12,0.34,0,0.24,0.50],3));
  leaf.setIndex([0,1,6,1,2,6,2,3,6,3,4,6,4,5,6,5,0,6]);leaf.computeVertexNormals();
  const greens=[0x4d743f,0x5c834d,0x799757,0x426945,0x588653];
  const edgeBeds=deckGroup('Floreiras de madeira do terraço',0,0,0,plot);
  const carpet=[],random=mulberry32(83),petal=new T.IcosahedronGeometry(1,0);
  const beds=[[-11.5,-21.2,4.0,false],[-2.5,-21.2,4.5,false],[12.0,-21.2,4.0,false],
    [14.2,-14.0,1.8,true],[14.2,-16.2,1.8,true]];
  for(const [x,z,len,turn] of beds){
    const bed=deckGroup('Floreira de cedro',x,0,z,edgeBeds),fit=deckFit(bed);
    if(turn)bed.rotation.y=Math.PI/2;
    add(deckPanel(len-0.058,0.112,0.576,0.031),walnut,0,0.08,0,fit);
    for(const sign of [-1,1]){
      add(deckPanel(len,0.338,0.061,0.025),cedar,0,0.31,sign*0.273,fit);
      box(len,0.047,0.068,walnut,0,0.461,sign*0.273,fit);
      add(deckPanel(0.092,0.344,0.563,0.017),cedar,sign*(len*0.5-0.044),0.302,0,fit);
    }
    box(len-0.189,0.044,0.474,earth,0,0.451,0,fit);
    const count=Math.floor(len*3.8);
    for(let i=0;i<count;i++){
      const pos=-len/2+0.15+(len-0.30)*i/(count-1),tx=turn?x:x+pos,tz=turn?z-pos:z;
      for(let j=0;j<10;j++){
        const a=i*2.399+j*1.61,scale=0.16+0.169*random(),d=0.036+random()*0.077;
        carpet.push([leaf.clone().scale(scale,scale,scale).rotateX(-0.11-random()*1.08)
          .rotateY(a).translate(tx+Math.cos(a)*d,0.47,tz+Math.sin(a)*d),greens[(i+j)%5]]);
      }
      if(turn&&i%2===0){
        const cc=i%3===0?0xca7783:0xd9a16c;
        for(let j=0;j<5;j++){
          const q=j*2*Math.PI/5;
          carpet.push([petal.clone().scale(0.039,0.016,0.039)
            .translate(tx+Math.sin(q)*0.032,0.679,tz+Math.cos(q)*0.032),cc]);
        }
      }
    }
    if(turn)col(13.85,z-0.95,14.55,z+0.95,1);
    else col(x-len/2,-21.6,x+len/2,-20.85,1);
  }
  add(mergeGeos(carpet),foliage,0,0,0,deckFit(edgeBeds)).name='Folhagem das floreiras do terraço';

  const citrus=deckGroup('Limoeiro do terraço',13.4,0,-19,plot),cf=deckFit(citrus);
  const terracotta=mat(0xb27a61,{roughness:0.82});
  add(deckTurn([[0,0.016],[0.373,0.016],[0.403,0.047],[0.471,0.526],[0.481,0.574],
    [0.493,0.591],[0.486,0.62],[0.445,0.625],[0.426,0.584],[0.376,0.285],[0,0.252]],25),
    terracotta,0,0,0,{parent:citrus}).name='Vaso do limoeiro';
  cyl(0.433,0.40,0.049,earth,0,0.542,0,cf,24).name='Terra do limoeiro';
  const bark=mat(0x6c513c,{roughness:0.95});
  const branches=[
    [[0,0.558,0],[-0.063,0.916,-0.024],[-0.013,1.371,0.052],[0.043,1.823,0.0],[0.139,2.11,0.044]],
    [[-0.047,1.142,0.018],[-0.219,1.382,-0.114],[-0.411,1.682,-0.187],[-0.55,1.929,-0.144]],
    [[0.014,1.407,0.036],[0.235,1.506,0.153],[0.466,1.742,0.21],[0.51,2.014,0.22]],
    [[0.017,1.612,0],[0.109,1.771,-0.276],[0.156,2.0,-0.521]],
  ];
  for(const [i,route] of branches.entries())add(deckTube(route,i?0.031:0.057,14,7),bark,0,0,0,cf);
  const limeModel=[],lemons=new T.SphereGeometry(0.066,9,6).scale(1,1.28,0.96);
  for(const [cluster,[x,y,z]] of [[-0.51,1.88,-0.16],[0.45,1.92,0.2],[0.16,2.07,-0.49],
    [-0.29,1.71,0.28],[0.03,2.11,0.11],[0.02,1.96,0.45]].entries()){
    for(let j=0;j<23;j++){
      const a=j*2.399,r=0.34*Math.sqrt(random()),s=0.138+random()*0.132;
      limeModel.push([leaf.clone().scale(s,s,s).rotateX((random()-0.6)*1.37).rotateY(a)
        .translate(x+Math.cos(a)*r,y+(random()-0.38)*0.32,z+Math.sin(a)*r),greens[j%5]]);
    }
    for(const d of [-0.118,0.144]){
      const f=lemons.clone().rotateZ(d*4.4).translate(x+d,y-0.176,z+0.09);
      limeModel.push([f,cluster%2?0xdab04b:0xe4c662]);
    }
  }
  const canopy=add(mergeGeos(limeModel),foliage,0,0,0,{parent:citrus,occ:true});
  canopy.name='Copa frutífera do limoeiro';
  blob(0,0,1.6,1.6,0.42,citrus);colR(13.4,-19,0.55,1);

  const bench=deckGroup('Bancada do jardineiro do terraço',12.6,0,-17.6,plot),fit=deckFit(bench);
  add(deckPanel(1.21,0.054,0.793,0.024),cedar,0,0.8,0,{parent:bench}).name='Tampo da bancada do terraço';
  for(const x of [-0.52,0.52])for(const z of [-0.293,0.293]){
    add(deckPanel(0.066,0.76,0.064,0.015),walnut,x,0.411,z,fit);
    box(0.089,0.035,0.10,metal,x,0.03,z,fit);
  }
  add(deckPanel(1.12,0.042,0.669,0.028),cedar,0,0.31,0,fit);
  const planter=deckTurn([[0,0],[0.066,0],[0.081,0.021],[0.096,0.13],[0.106,0.136],
    [0.107,0.169],[0.094,0.171],[0.086,0.142],[0.072,0.033],[0,0.032]],17);
  for(const [i,[x,z]] of [[-0.35,-0.20],[-0.10,0.20],[0.35,-0.15]].entries()){
    const cup=deckGroup('Vaso da bancada '+(i+1),x,0.84,z,bench),cp=deckFit(cup);
    add(planter,i===1?mat(0xaeb29f,{roughness:0.74}):terracotta,0,0,0,cp);
    const soil=cyl(0.087,0.079,0.027,earth,0,0.13,0,cp,17);
    soil.name='Substrato da bancada '+(i+1);H.potSoil.push(soil);
  }
  const metalCan=mat(0x68866c,{roughness:0.43,metalness:0.44});
  const can=H.canBody=deckGroup('Regador da bancada',0.399,0.84,0.247,bench);
  add(deckTurn([[0,0],[0.09,0],[0.105,0.015],[0.104,0.163],[0.061,0.19],
    [0.043,0.189],[0.043,0.169],[0.084,0.137],[0.086,0.028],[0,0.027]],18),metalCan,0,0,0,deckFit(can));
  add(deckTube([[-0.081,0.036,0],[-0.155,0.055,0],[-0.159,0.13,0],[-0.089,0.168,0]],
    0.012,9,6),metalCan,0,0,0,deckFit(can));
  const spout=H.canSpout=deckGroup('Bico do regador da bancada',0.399,0.84,0.247,bench);
  add(deckTube([[0.063,0.048,0],[0.140,0.063,0],[0.211,0.103,-0.029],[0.24,0.153,-0.063]],
    0.016,9,7),metalCan,0,0,0,deckFit(spout));
  cyl(0.03,0.017,0.023,brass,0.248,0.163,-0.063,deckFit(spout),12).rotation.z=-0.66;

  const bits=[],petals=[];
  for(let j=0;j<7;j++){
    const a=j*2.399,s=0.108+j%3*0.018;
    bits.push([leaf.clone().scale(s,s,s).rotateX(-0.77+j%3*0.18).rotateY(a),greens[j%5]]);
    const r=j*2*Math.PI/7;
    petals.push([leaf.clone().scale(0.08,0.084,0.106).rotateX(-0.46).rotateY(r)
      .translate(Math.sin(r)*0.021,0.181,Math.cos(r)*0.02),j%2?0xc84e50:0xe17867]);
  }
  petals.push([new T.CylinderGeometry(0.009,0.012,0.18,6).translate(0,0.088,0),0x53764f]);
  petals.push([petal.clone().scale(0.029,0.021,0.029).translate(0,0.196,0),0xe2b35a]);
  var seedMesh=add(mergeGeos(bits),foliage,-0.1,0.983,0.20,fit);
  seedMesh.name='Muda verde da bancada';
  var bloomMesh=add(mergeGeos([...bits,...petals]),foliage,-0.1,0.983,0.20,fit);
  bloomMesh.name='Flor vermelha da bancada';bloomMesh.visible=false;
  col(12.0,-18.0,13.2,-17.2,1);blob(0,0,1.6,1.2,0.39,bench);
  plight(12.6,DH+1.6,-17.6,0xffd29a,0.7,5);pool(12.6,-17.6,1.4,0xffd29a,0.3,DH+0.022);
}

// Tubos de neon montados sobre travessas e quadro elétrico.
const sign=deckGroup('Letreiro Mirante em neon',6.5,2.48,-21.53);
const neon=deckGroup('Tubos acesos do Mirante',0,0,0,sign);
const neonMat=new T.MeshBasicMaterial({color:0xffb4d1,toneMapped:false,transparent:true,depthWrite:false});
const neonDead=deckGroup('Letra N do letreiro',0,0,0,sign);
{
  const fit=deckFit(sign),supports=mat(0x554953,{roughness:0.64,metalness:0.38});
  const letterModels=[
    [[[0,0],[0,1],[0.33,0.51],[0.67,1],[0.67,0]]],
    [[[0.08,0.97],[0.60,0.97]],[[0.34,0.97],[0.34,0.03]],[[0.08,0.03],[0.60,0.03]]],
    [[[0.02,0],[0.02,0.99],[0.43,0.99],[0.60,0.86],[0.60,0.66],[0.44,0.54],[0.02,0.54]],
      [[0.35,0.54],[0.65,0.01]]],
    [[[0,0.01],[0.32,0.99],[0.67,0.01]],[[0.103,0.38],[0.568,0.38]]],
    [[[0.015,0],[0.015,0.99],[0.65,0.02],[0.65,0.99]]],
    [[[0.016,0.98],[0.654,0.98]],[[0.335,0.97],[0.335,0.016]]],
    [[[0.623,0.983],[0.021,0.983],[0.021,0.017],[0.623,0.017]],[[0.021,0.50],[0.538,0.50]]],
  ];
  const warm=[],dark=[],repair=[],clips=[];
  const makeSegments=(paths,left,z)=>{
    const props=[];
    for(const path of paths){
      const points=path.map(([x,y])=>new T.Vector3(left+x*1.14,(y-0.5)*1.05,z));
      for(let i=1;i<points.length;i++){
        const a=points[i-1],b=points[i],d=b.clone().sub(a),center=a.clone().addScaledVector(d,0.5);
        const q=new T.Quaternion().setFromUnitVectors(new T.Vector3(0,1,0),d.clone().normalize());
        const turn=new T.Matrix4().makeRotationFromQuaternion(q);
        const radius=z>0.034?0.026:0.041;
        props.push([new T.CylinderGeometry(radius,radius,d.length(),7).applyMatrix4(turn)
          .translate(center.x,center.y,center.z),0xffb0d0]);
      }
    }
    return props;
  };
  for(const [i,paths] of letterModels.entries()){
    const left=(i-3)*0.888-0.381;
    dark.push(...makeSegments(paths,left,0.018));
    if(i===4)repair.push(...makeSegments(paths,left,0.067));
    else warm.push(...makeSegments(paths,left,0.067));
    for(const y of [-0.43,0.435])clips.push([new T.BoxGeometry(0.045,0.073,0.1).translate(left+0.03,y,-0.005),
      0x88736b]);
  }
  add(mergeGeos(dark),mat(0x54394c,{roughness:0.65}),0,0,0,fit).name='Tubos escuros e ancoragens do letreiro';
  add(mergeGeos(clips),vcol({roughness:0.58}),0,0,0,fit);
  const lit=add(mergeGeos(warm),neonMat,0,0,0,deckFit(neon));lit.renderOrder=4;
  const letter=add(mergeGeos(repair),neonMat.clone(),0,0,0,deckFit(neonDead));letter.renderOrder=4;
  neonDead.visible=false;
  for(const x of [-3.14,3.14]){
    add(deckPanel(0.102,2.63,0.102,0.013),supports,x,-0.618,-0.173,fit);
    add(deckPanel(0.205,0.065,0.19,0.017),supports,x,-1.858,-0.173,fit);
  }
  for(const y of [-0.63,0.63])
    box(6.42,0.057,0.091,supports,0,y,-0.059,fit);
}
const neonLight=new T.PointLight(0xff5fae,1.05,9,2);
neonLight.position.set(6.5,2.4,-20.6);DK.add(neonLight);
pool(6.5,-20.4,3.4,0xff5fae,0.30,DH+0.022);
const breaker=deckGroup('Quadro elétrico do Mirante',6.5,0.70,-21.56);
const breakerFit=deckFit(breaker);
add(deckPanel(0.44,0.49,0.104,0.022),mat(0x6a757f,{roughness:0.57,metalness:0.38}),0,0,0,breakerFit);
const breakerDoor=add(deckPanel(0.401,0.441,0.028,0.013),mat(0x849099,{roughness:0.64,metalness:0.27}),
  0,0,0.083,breakerFit);
breakerDoor.name='Frente do quadro elétrico';
for(const x of [-0.156,0.156])for(const y of [-0.171,0.171])
  cyl(0.014,0.015,0.014,metal,x,y,0.105,breakerFit,8).rotation.x=Math.PI/2;
box(0.096,0.034,0.021,mat(0x4c4b53,{roughness:0.74}),0,0.047,0.111,breakerFit);
const breakerLamp=add(new T.SphereGeometry(0.024,10,6).scale(1,1,0.55),glow(0xff3030,3),
  0,0.122,0.115,breakerFit);
breakerLamp.name='Indicador do quadro elétrico';
for(const side of [-1,1])
  add(deckTube([[side*0.139,-0.217,-0.012],[side*0.139,-0.355,-0.012],[side*0.215,-0.45,-0.09]],
    0.014,7,6),metal,0,0,0,breakerFit);

// Caixa d'água com base de treliça, aduelas, tubulação e baliza fixa.
{
  const tower=deckGroup('Caixa d’água do terraço',-13,0,-19.9),fit=deckFit(tower);
  const steel=mat(0x62686e,{roughness:0.64,metalness:0.43});
  const lid=mat(0x4f5861,{roughness:0.54,metalness:0.41});
  const support=[];
  const point=(i,y,r)=>[Math.cos(i*Math.PI/2+Math.PI/4)*r,y,Math.sin(i*Math.PI/2+Math.PI/4)*r];
  const span=(a,b,r,color)=>{
    const from=new T.Vector3(...a),d=new T.Vector3(...b).sub(from),center=from.addScaledVector(d,0.5);
    const q=new T.Quaternion().setFromUnitVectors(new T.Vector3(0,1,0),d.clone().normalize());
    const m=new T.Matrix4().makeRotationFromQuaternion(q);
    support.push([new T.CylinderGeometry(r,r,d.length(),6,1,true).applyMatrix4(m).translate(center.x,center.y,center.z),color]);
  };
  for(let i=0;i<4;i++){
    const [x, ,z]=point(i,0,1.026);
    add(deckPanel(0.224,0.097,0.226,0.024),creamDark,x,0.065,z,fit);
    box(0.167,0.038,0.156,steel,x,0.127,z,fit);
    span(point(i,0.14,1.026),point(i,2.51,0.9),0.039,0x737678);
    for(const [s,e] of [[0.31,1.31],[1.31,2.38]]){
      span(point(i,s,0.97),point(i+1,e,0.9),0.022,0x575e64);
      span(point(i,e,0.90),point(i+1,e,0.9),0.023,0x667077);
    }
  }
  add(mergeGeos(support),vcol({roughness:0.58,metalness:0.32}),0,0,0,fit).name='Estrutura da caixa d’água';
  add(deckTurn([[0,2.413],[0.918,2.413],[1.018,2.451],[1.028,2.526],[0.962,2.574],[0,2.576]],32),
    lid,0,0,0,fit);
  const staves=[],rings=[],timber=[0x8a6856,0x846052,0x9e795e,0x725749,0x95725a];
  for(let i=0;i<37;i++){
    const a=i*2*Math.PI/37;
    staves.push([new T.BoxGeometry(0.151,1.713,0.053).rotateY(a)
      .translate(Math.sin(a)*0.937,3.39,Math.cos(a)*0.937),timber[i%5]]);
  }
  add(mergeGeos(staves),vcol({roughness:0.74}),0,0,0,fit).name='Aduelas da caixa d’água';
  for(const y of [2.588,3.205,3.802,4.188]){
    rings.push([deckTurn([[0.953,0],[0.989,0],[0.998,0.014],[0.994,0.054],[0.974,0.062]],31)
      .translate(0,y,0),0x777a7a]);
    rings.push([new T.BoxGeometry(0.099,0.056,0.041).translate(0.045,y+0.031,0.987),0x96999a]);
  }
  add(mergeGeos(rings),vcol({roughness:0.52,metalness:0.44}),0,0,0,fit);
  add(deckTurn([[0,0.011],[0.991,0],[1.037,0],[1.041,0.071],[0.804,0.172],[0.539,0.302],
    [0.264,0.437],[0.116,0.463],[0.087,0.51],[0,0.521]],34),lid,0,4.229,0,{parent:tower});
  const access=deckGroup('Escada da caixa d’água',0.992,0,0.29,tower);
  for(const dz of [-0.157,0.157])cyl(0.019,0.019,4.02,steel,0,2.053,dz,deckFit(access),8);
  for(let i=0;i<13;i++)box(0.028,0.019,0.326,steel,0,0.285+i*0.286,0,deckFit(access));
  add(deckTube([[-0.48,2.54,-0.28],[-0.49,2.31,-0.293],[-0.55,2.17,-0.39],[-0.61,1.94,-0.46],
    [-0.61,0.171,-0.46]],0.039,13,8),steel,0,0,0,fit);
  const panel=add(deckPanel(0.429,0.452,0.089,0.028),steel,0.583,1.294,0.798,fit);
  panel.name='Placa de inspeção da caixa d’água';
  box(0.098,0.014,0.031,lid,0.58,1.443,0.847,fit);
  cyl(0.067,0.081,0.081,steel,0,4.764,0,fit,14);
  const beacon=H.wtLight=add(new T.SphereGeometry(0.071,12,8).scale(1,0.83,1),
    glow(0xff3322,4),0,4.835,0,fit);
  beacon.name='Baliza fixa da caixa d’água';
  FLOATS.push(beacon);
  colR(-13,-19.9,1,1);blob(0,0,2.6,2.6,0.43,tower);
}

// deck plants, lanterns and a light or two
[[-14, -14.6, 'palm'], [-6.4, -21, 'olive'], [1.6, -21, 'small'],
  [13.6, -12.6, 'monstera'], [-14.1, -11.2, 'small'], [7.6, -19.2, 'small']].forEach(([x, z, kind]) => {
  const crown = plant(x, z, kind, { lv: 1 });
  if (kind === 'monstera') crown.scale.z = 0.9;
});
lantern(-14.4, -17.6, 1, 1); lantern(14.4, -10.6, 1, 1); lantern(-1.0, -9.55, 1, 1); lantern(1.0, -9.55, 1, 1); lantern(9.6, -20.9, 1, 1);
plight(0, DH + 2.4, -12.4, 0xffb48a, 1.2, 8); plight(-10.2, DH + 2.2, -12.0, 0xffc27a, 0.8, 6);

// ---------------------------------------------------------------- levels 2-5: the stepped tower behind the deck
// Each level sits on a block one storey higher and 13.5 m further back, so from the sniper's building the party reads as
// a staircase of terraces. Props that missions change are kept in named variables for the tells.
const FLOORS = [floor, deckFloor];
const BAR_ZONES = [];
const LG = {}; // level groups, lifted to LVY(k)
const KOI = [], KOI_TAILS = [], STEAM = [], MAST_LIGHTS = [];
let wheelSpin = 0, rotorSpin = 0;
let updateHelipadCloth;
let updateTubSurface, updateCinemaReels;
{
  const tower=deckGroup('Fachadas dos andares escalonados',0,0,0,scene);
  const BACK=-76.5;
  const coreBack=-.826;
  const [mt,et]=facadeTex(14,15,22,true);
  const faceM=(rx,ry)=>{
    const diffuse=mt.clone(),emission=et.clone();
    for(const texture of [diffuse,emission]){
      texture.needsUpdate=true;
      texture.wrapS=texture.wrapT=T.RepeatWrapping;
      texture.repeat.set(rx,ry);
    }
    return new T.MeshStandardMaterial({map:diffuse,emissive:0xffffff,emissiveMap:emission,
      emissiveIntensity:.55,roughness:.85,envMapIntensity:.2});
  };
  const lower=deckGroup('Embasamento profundo da torre',0,0,0,tower);
  const lowerHeight=61,frontEdge=-22,depth=frontEdge-BACK,mid=(frontEdge+BACK)*.5;
  const lowerSide=faceM(depth/29.6,lowerHeight/56);
  for(const side of [-1,1]){
    add(new T.PlaneGeometry(depth,lowerHeight),lowerSide,side*14.8,DH-lowerHeight*.5,mid,
      {parent:lower,ry:side*Math.PI*.5,cast:false}).name='Pano lateral do embasamento';
  }
  add(new T.PlaneGeometry(29.6,lowerHeight),faceM(1,lowerHeight/56),0,DH-lowerHeight*.5,BACK,
    {parent:lower,ry:Math.PI,cast:false}).name='Pano posterior do embasamento';
  const masonry=vcol({roughness:.88,emissive:0x65584d,emissiveIntensity:.17});
  const lowerBand=[];
  for(let k=1;k<=15;k++){
    const y=DH-k*3.94;
    const color=k%3?0x918375:0xa69c8d;
    for(const side of [-1,1])lowerBand.push([
      new T.BoxGeometry(.186,.132,depth).translate(side*14.83,y,mid),color,
    ]);
    lowerBand.push([new T.BoxGeometry(29.85,.132,.188).translate(0,y,BACK-.043),color]);
  }
  for(const side of [-1,1])for(let z=BACK+.33;z<frontEdge;z+=9.01){
    lowerBand.push([new T.BoxGeometry(.188,lowerHeight,.124)
      .translate(side*14.843,DH-lowerHeight*.5,z),0x85786c]);
  }
  add(mergeGeos(lowerBand),masonry,0,0,0,deckFit(lower)).name='Cintas e juntas em relevo do embasamento';

  const stone=mat(0xcbbc9f,{roughness:.78,emissive:0x746353,emissiveIntensity:.19});
  const trim=vcol({roughness:.63,metalness:.16,emissive:0x705747,emissiveIntensity:.21});
  const upholstery=vcol({roughness:.88,emissive:0xa26439,emissiveIntensity:.21});
  const glowInside=vcol({roughness:.75,emissive:0xffb772,emissiveIntensity:.58});
  const glassMap=canvasTex(128,128,(g,w,h)=>{
    g.clearRect(0,0,w,h);
    const veil=g.createLinearGradient(0,0,w,h);
    veil.addColorStop(0,'rgba(199,218,241,.09)');
    veil.addColorStop(.34,'rgba(207,227,239,.23)');
    veil.addColorStop(.42,'rgba(224,232,245,.54)');
    veil.addColorStop(.51,'rgba(198,219,239,.12)');
    veil.addColorStop(1,'rgba(175,195,220,.18)');
    g.fillStyle=veil;g.fillRect(0,0,w,h);
  });
  const pane=new T.MeshStandardMaterial({color:0xcee0f1,roughness:.19,metalness:.21,
    transparent:true,opacity:.52,map:glassMap,depthWrite:false});
  const darkPaint=mat(0x474a59,{roughness:.80,emissive:0x394154,emissiveIntensity:.22});
  const roomFinish=[mat(0xa9825c,{roughness:.87,emissive:0xa27648,emissiveIntensity:.26}),
    mat(0x9b7355,{roughness:.87,emissive:0x97714b,emissiveIntensity:.24})];
  const frameSlab=(w,h,d,r,x,y,z)=>deckPanel(w,h,d,r).translate(x,y,z);
  const frameBox=(w,h,d,x,y,z)=>new T.BoxGeometry(w,h,d).translate(x,y,z);
  const trimParts=[];
  for(const side of [-1,1]){
    trimParts.push([frameSlab(.117,1.641,.104,.015,side*1.092,0,-.056),0x675548]);
    trimParts.push([frameSlab(.045,1.49,.135,.009,side*.977,-.006,-.052),0xa88a60]);
    trimParts.push([frameSlab(2.276,.088,.128,.012,0,side*.753,-.029),0x756256]);
    for(const y of [-.588,.502]){
      trimParts.push([frameBox(.037,.117,.078,side*1.027,y,-.022),0xb39260]);
    }
  }
  trimParts.push(
    [frameSlab(.059,1.463,.093,.007,0,-.016,-.027),0x635449],
    [frameSlab(2.032,.045,.088,.007,0,.224,-.028),0x68574b],
    [frameBox(.049,.093,.036,.078,-.201,.021),0xb89b6a],
    [frameSlab(.138,.022,.041,.008,.131,-.197,.045),0xb69768],
  );
  const casement=mergeGeos(trimParts);
  const ledge=mergeGeos([
    [frameSlab(2.462,.070,.361,.025,0,-.809,.083),0xc2ac8e],
    [frameSlab(2.316,.052,.103,.016,0,-.867,.075),0x9d876a],
    [frameSlab(2.415,.098,.219,.016,0,.822,.037),0xcbb396],
    [frameSlab(2.226,.055,.151,.013,0,.758,.009),0xac9679],
  ]);
  const surround=mergeGeos([
    [frameBox(.090,1.568,.693,-1.118,0,-.439),0xa79074],
    [frameBox(.090,1.568,.693,1.118,0,-.439),0xa79074],
    [frameBox(2.238,.067,.711,0,-.765,-.420),0x715d4d],
    [frameBox(2.246,.062,.702,0,.756,-.418),0xae9478],
  ]);
  const makeCurtain=side=>{
    const folded=new T.PlaneGeometry(.365,1.457,10,11),p=folded.attributes.position;
    for(let i=0;i<p.count;i++){
      const u=(p.getX(i)+.1825)/.365,v=(p.getY(i)+.7285)/1.457;
      const pinched=.24+.76*Math.min(1,3.4*Math.abs(v-.375));
      p.setXYZ(i,side*(.999-u*.365*pinched),p.getY(i),
        -.243+.046*Math.cos(u*Math.PI*7)+.024*Math.sin(v*5+u*4));
    }
    folded.computeVertexNormals();
    return folded;
  };
  const folds=[makeCurtain(-1),makeCurtain(1)];
  const fasteners=[
    [frameBox(2.035,.032,.028,0,.729,-.247),0x736351],
    ...[-1,1].map(side=>[frameBox(.153,.033,.044,side*.916,-.181,-.211),0xb8996b]),
  ];
  const drapery=[0x687b70,0xa77058].map(color=>mergeGeos([
    ...folds.map(fold=>[fold,color]),...fasteners,
  ]));
  const cloth=new T.MeshStandardMaterial({vertexColors:true,roughness:.93,side:T.DoubleSide,
    emissive:0x8e6849,emissiveIntensity:.28});
  const suite=(variant)=>{
    const seatTone=variant?0x614738:0x56656e,wood=variant?0x554134:0x55413d;
    const parts=[
      [frameSlab(.922,.120,.365,.025,.337,-.625,-.541),wood],
      [frameSlab(.900,.142,.330,.034,.337,-.523,-.532),seatTone],
      [frameSlab(.865,.347,.102,.035,.337,-.389,-.698),seatTone],
      [frameSlab(.137,.279,.330,.029,-.111,-.440,-.521),seatTone],
      [frameSlab(.137,.279,.330,.029,.785,-.440,-.521),seatTone],
      [frameSlab(.407,.065,.341,.014,-.659,-.373,-.519),wood],
      [frameSlab(.429,.337,.046,.014,-.433,.277,-.780),0x684b35],
      [frameBox(.365,.260,.031,-.433,.277,-.755),0xc6a989],
      [frameBox(.259,.182,.013,-.433,.277,-.733),variant?0x63776c:0x766281],
      [new T.CylinderGeometry(.012,.016,.253,8).translate(-.663,-.208,-.518),0x7b5a43],
      [new T.CylinderGeometry(.078,.088,.024,12).translate(-.663,-.329,-.518),0xaf8d5e],
    ];
    for(const offset of [-.183,.197]){
      parts.push([frameSlab(.347,.057,.271,.033,.337+offset,-.433,-.527),variant?0x926e5a:0x768b90]);
      parts.push([frameSlab(.202,.189,.082,.026,.337+offset,-.355,-.621)
        .rotateY(.015),offset<0?0xb88f6b:0xb19d85]);
    }
    for(const x of [-.047,.715])for(const z of [-.633,-.449]){
      parts.push([new T.CylinderGeometry(.024,.019,.099,7).translate(x,-.709,z),wood]);
    }
    const shade=deckTurn([[.133,-.060],[.081,.101],[.073,.101],[.123,-.057],[.133,-.060]],16)
      .translate(-.663,-.013,-.518);
    const bulb=new T.SphereGeometry(.041,10,7).translate(-.663,.017,-.518);
    const light=mergeGeos([[shade,variant?0xf2ce93:0xe7cba3],[bulb,0xffe1ac]]);
    return {objects:mergeGeos(parts),light};
  };
  const rooms=[suite(0),suite(1)];
  const blindParts=[];
  for(let i=0;i<13;i++){
    blindParts.push([new T.BoxGeometry(2.045,.053,.099).rotateX(-.41)
      .translate(0,.654-i*.111,-.232),i%3?0x62636a:0x777779]);
  }
  blindParts.push([frameBox(2.056,.054,.092,0,.729,-.229),0x424853]);
  for(const x of [-.716,.697])blindParts.push([
    new T.CylinderGeometry(.004,.004,1.361,5).translate(x,.016,-.205),0x9a8271,
  ]);
  const shutters=mergeGeos(blindParts);
  const glassLeaf=new T.PlaneGeometry(.999,1.433).toNonIndexed();
  const glazing=mergeGeos([-1,1].map(side=>[
    glassLeaf.clone().translate(side*.511,-.015,-.086),0xffffff,
  ]));
  // Conserva as coordenadas UV nas duas folhas de vidro.
  const leafUV=glassLeaf.attributes.uv.array;
  glazing.setAttribute('uv',new T.Float32BufferAttribute([...leafUV,...leafUV],2));
  const frameOpening=(width,height,centers,y,halfW,halfH)=>{
    const rectangle=(outline,l,b,r,t)=>{
      outline.moveTo(l,b);outline.lineTo(r,b);outline.lineTo(r,t);outline.lineTo(l,t);outline.closePath();
    };
    const shape=new T.Shape();
    rectangle(shape,-width*.5,0,width*.5,height);
    for(const x of centers){
      const opening=new T.Path();
      rectangle(opening,x-halfW,y-halfH,x+halfW,y+halfH);
      shape.holes.push(opening);
    }
    return new T.ExtrudeGeometry(shape,{depth:.156,bevelEnabled:false,curveSegments:1}).translate(0,0,-.156);
  };
  const windowBay=(parent,name,x,y,variant,scaleX=1)=>{
    const bay=deckGroup(name,x,y,0,parent);
    bay.scale.x=scaleX;
    bay.userData.lit=variant>=0;
    const fit=deckFit(bay);
    add(surround,trim,0,0,0,fit).name='Ombreiras internas e piso do vão';
    add(casement,trim,0,0,0,fit).name='Caixilho metálico com bandeira e fechos';
    add(ledge,trim,0,0,0,fit).name='Verga e soleira chanfradas';
    const plate=add(glazing,pane,0,0,0,fit);
    plate.name='Duas folhas de vidro com reflexo suave';
    plate.receiveShadow=false;
    if(variant>=0){
      add(frameBox(2.177,1.512,.028,0,0,-.797),roomFinish[variant],0,0,0,fit).name='Parede interna da sala';
      add(drapery[variant],cloth,0,0,0,fit).name='Cortinas franzidas e tirantes';
      add(rooms[variant].objects,upholstery,0,0,0,fit).name='Sofá, mesa lateral e quadro';
      add(rooms[variant].light,glowInside,0,0,0,fit).name='Cúpula e lâmpada do abajur';
    }else{
      add(frameBox(2.177,1.512,.028,0,0,-.772),darkPaint,0,0,0,fit).name='Parede atrás da persiana';
      add(shutters,trim,0,0,0,fit).name='Treze lâminas inclinadas da persiana';
    }
    return bay;
  };
  const lampDetails=mergeGeos([
    [frameSlab(.162,.333,.067,.016,0,0,.035),0x625446],
    [frameSlab(.128,.096,.211,.019,0,-.152,.128),0x966f48],
    [frameSlab(.166,.076,.228,.019,0,.130,.143),0xa28256],
    ...[-1,1].map(side=>[frameBox(.020,.223,.020,side*.044,-.010,.200),0x76583f]),
  ]);
  const lampDiffuser=deckTurn([[.031,-.095],[.048,-.081],[.047,.076],[.034,.093],[0,.093]],13);
  const lampGlass=mat(0xe1c490,{roughness:.58,emissive:0xffc47f,emissiveIntensity:.76});
  const lampDisc=new T.CircleGeometry(.5,24).rotateX(-Math.PI*.5);
  const ventStock=[
    [frameBox(.926,.050,.082,0,-.219,.012),0x8b8174],
    [frameBox(.926,.051,.089,0,.222,.008),0xaf9e86],
    [frameBox(.054,.410,.079,-.444,0,.009),0x9b8976],
    [frameBox(.054,.410,.079,.444,0,.009),0x9b8976],
    [frameBox(.824,.402,.021,0,0,-.025),0x373744],
  ];
  for(let i=0;i<5;i++)ventStock.push([
    new T.BoxGeometry(.838,.039,.071).rotateX(.41).translate(0,.154-i*.077,.035),
    i%2?0x675e59:0x7f7161,
  ]);
  const ventilation=mergeGeos(ventStock);
  const sidePanels=(parent,length)=>{
    const rows=[];
    for(const side of [-1,1]){
      rows.push([frameSlab(.212,.092,length,.014,side*15.335,4.359,-length*.5),0xbaaa91],
        [frameSlab(.156,.058,length,.011,side*15.327,.409,-length*.5),0xa19788]);
      for(let z=-.52;z>-length+.42;z-=4.16){
        rows.push([frameSlab(.092,3.77,.136,.012,side*15.316,2.392,z),0x9b8f83]);
      }
      for(let z=-2.47;z>-length+.63;z-=4.16){
        const vent=add(ventilation,trim,side*15.354,1.119,z,
          {parent,ry:side*Math.PI*.5,cast:false});
        vent.name='Grelha lateral com cinco aletas e rebaixo';
      }
    }
    add(mergeGeos(rows),trim,0,0,0,deckFit(parent)).name='Frisos laterais e juntas de dilatação';
  };
  const columns=[-12,-7.2,-2.4,2.4,7.2,12];
  const frontWall=frameOpening(30.6,DH,columns,2.4,1.145,.787);
  for(let k=2;k<LV_N;k++){
    const F=LEVELS[k].z1+.6,d=F-BACK,y=LVY(k-1);
    const level=deckGroup('Fachada do andar '+k,0,y,F,tower);
    const fit=deckFit(level);
    box(30.6,DH,d+coreBack,cream,0,DH*.5,(coreBack-d)*.5,fit).name='Corpo estrutural atrás dos vãos';
    for(const side of [-1,1]){
      box(.143,DH,-coreBack,stone,side*15.229,DH*.5,coreBack*.5,fit).name='Retorno lateral da fachada';
    }
    add(frontWall,stone,0,0,0,fit).name='Alvenaria recortada nos seis vãos';
    sidePanels(level,Math.min(d,13.5));
    add(frameSlab(30.973,.089,d+.172,.026,0,DH-.060,-d*.5),lowStone,0,0,0,fit).name='Laje superior com rebordo chanfrado';
    add(mergeGeos([
      [frameSlab(30.64,.103,.248,.022,0,4.470,.039),0xb8a385],
      [frameSlab(30.55,.071,.207,.014,0,.377,.037),0xa89478],
      [frameSlab(30.31,.100,.059,.014,0,3.997,.020),0xc4ad90],
    ]),trim,0,0,0,fit).name='Frisos e cornija da fachada';
    for(const [i,x] of columns.entries())windowBay(level,'Janela '+k+'.'+(i+1),x,2.4,i%3===1?-1:(i+k)%2);
    for(const side of [-1,1]){
      const x=side*14,holder=deckGroup('Arandela da fachada',x,3.10,0,level);
      const lampFit=deckFit(holder);
      add(lampDetails,trim,0,0,0,lampFit).name='Suporte e armação de metal';
      add(lampDiffuser,lampGlass,0,0,.152,lampFit).name='Difusor de vidro fosco';
      const lit=pool(x,F+.6,1.2,0xffb36a,.35,y+.022);
      lit.geometry=lampDisc;
      lit.name='Luz circular junto à arandela';
    }
    const G=new T.Group();G.position.y=LVY(k);scene.add(G);LG[k]=G;
  }
  const sideZ=[-13,-15.5,-18,-20.5];
  for(const side of [-1,1]){
    box(.524,penthouseHeight,.102,stone,side*15.037,penthouseHeight*.5,-21.949,deckFit(tower))
      .name='Retorno da cobertura baixa';
    const F=deckGroup(side<0?'Fachada oeste da cobertura baixa':'Fachada leste da cobertura baixa',
      side*15.3,0,-16.25,tower);
    F.rotation.y=side*Math.PI*.5;
    const bays=sideZ.map(z=>-side*(z+16.25));
    add(frameOpening(11.5,penthouseHeight,bays,2.3,.703,.787),stone,0,0,0,deckFit(F))
      .name='Alvenaria recortada nos quatro vãos laterais';
    for(const [i,x] of bays.entries()){
      const bay=windowBay(F,'Janela lateral '+(i+1),x,2.3,-1,.613);
      bay.scale.z=.63;
    }
  }
  const front = k => LEVELS[k].z1 + 0.6;
  const railFront = (k, gapX) => { const F = front(k) - 0.2, y = LVY(k); glassRun(-15, F, gapX - 1.1, F, 1.05, true, y); glassRun(gapX + 1.1, F, 15, F, 1.05, true, y); };
  const railSides = (k) => { const F = front(k), y = LVY(k), B = front(k) - 13.5; glassRun(-14.85, B, -14.85, F, 1.05, true, y); glassRun(14.85, F, 14.85, B, 1.05, true, y); };
  const turnedTablePart = (profile,segments) => new T.LatheGeometry(profile.map(p=>new T.Vector2(...p)),segments);
  const cocktailFoot = turnedTablePart([[0,0],[0.197,0],[0.209,0.014],[0.2,0.037],[0.156,0.062],
    [0.057,0.093],[0.033,0.125],[0.031,0.981],[0.069,1.031],[0.116,1.053],[0,1.055]],14);
  const cocktailTrim = turnedTablePart([[0.373,0],[0.416,0],[0.428,0.015],[0.426,0.038],[0.405,0.044]],24);
  const candleBase = turnedTablePart([[0,0],[0.075,0],[0.076,0.012],[0.048,0.019],[0.038,0.028],[0,0.024]],14);
  const candleWax = turnedTablePart([[0,0],[0.029,0],[0.031,0.026],[0.03,0.092],
    [0.029,0.105],[0.022,0.103],[0.017,0.097],[0,0.1]],12);
  const highTable = (x,z,k,n=4) => {
    const floor = LG[k], table = new T.Group();
    table.name='Mesa alta do andar ' + k; table.position.set(x,0,z); floor.add(table);
    const fit={parent:table,cast:false};
    add(cocktailFoot,brass,0,0,0,fit);
    add(cocktailTrim,brass,0,1.056,0,fit);
    cyl(0.412,0.408,0.039,marble,0,1.082,0,{parent:table},24);
    add(candleBase,brass,0,1.102,0,fit);
    const c=add(candleWax,waxLight,0,1.126,0,fit);
    const f=add(lanternFlame,lanternFlameMat,0,1.251,0,fit);
    f.scale.setScalar(0.72);FLAMES.push(f);
    H.ht[x + ',' + z]={c,f};
    pool(x,z,1.3,0xffa850,0.2,LVY(k)+0.022);blob(x,z,0.9,0.9,0.35,floor);
    colR(x,z,0.35,k);
    for(let i=0;i<n;i++){
      const a=i*Math.PI*2/n+0.7;
      addSlot(x+Math.cos(a)*0.85,z+Math.sin(a)*0.85,x,z,'talk',-1,k);
    }
  };
  const lvFloor = (k, tex, rough = 0.6) => { const f = new T.Mesh(new T.PlaneGeometry(29.6, 13.5), new T.MeshStandardMaterial({ map: tex, roughness: rough, envMapIntensity: 0.3 })); f.rotation.x = -Math.PI / 2; f.position.set(0, 0.012, front(k) - 6.75); f.receiveShadow = true; f.userData.lv = k; LG[k].add(f); FLOORS.push(f); return f; };
  const bulbs = (G, a, b, y = 2.85) => {
    const run = new T.Group(); run.name='Cordão de festa com soquetes e bulbos';
    run.userData.noCol=true; G.add(run);
    const holders=[], glass=[], points=[];
    const n=Math.max(2,Math.round(Math.hypot(b[0]-a[0],b[1]-a[1])/.8));
    const socket=new T.CylinderGeometry(.025,.029,.047,8);
    const lens=new T.LatheGeometry([[0,-.078],[.021,-.078],[.037,-.063],[.044,-.041],
      [.043,-.026],[.031,-.011],[.024,0],[0,0]].map(p=>new T.Vector2(...p)),10);
    for(let i=0;i<=n;i++){
      const t=i/n,sag=Math.sin(Math.PI*t)*.45;
      const x=T.MathUtils.lerp(a[0],b[0],t), z=T.MathUtils.lerp(a[1],b[1],t), py=y-sag;
      points.push(new T.Vector3(x,py,z));
      if(i===0||i===n)continue;
      holders.push([socket.clone().translate(x,py-.023,z),0x4e413a]);
      holders.push([new T.CylinderGeometry(.031,.029,.012,8).translate(x,py-.047,z),0x806754]);
      glass.push([lens.clone().translate(x,py-.049,z),[0xffdbac,0xffdfb9,0xffcea1,0xffe8bf][i%4]]);
    }
    const wire=new T.TubeGeometry(new T.CatmullRomCurve3(points),n,0.0065,5,false);
    holders.push([wire,0x463f45]);
    const cable=add(mergeGeos(holders),vcol({roughness:.67,metalness:.24}),
      0,0,0,{parent:run,cast:false});
    cable.name='Cabo com catenária e soquetes';
    const lamps=add(mergeGeos(glass),new T.MeshBasicMaterial({vertexColors:true,
      color:new T.Color(2.44,1.83,1.31),toneMapped:false}),0,0,0,{parent:run,cast:false});
    lamps.name='Bulbos de vidro em gota';
    for(const child of run.children)child.userData.noCol=true;
  };
  const post = (G, x, z, k, h = 2.9) => { cyl(0.04, 0.05, h, metal, x, h / 2, z, { parent: G }, 8); cyl(0.14, 0.16, 0.05, metal, x, 0.025, z, { parent: G, cast: false }); colR(x, z, 0.08, k); };

  // ============================================================ nível 2: Jardim Zen
  {
    const k = 2, G = LG[k], F = front(k);
    const group = (name, x, y, z, parent = G) => {
      const part = new T.Group();
      part.name = name; part.position.set(x, y, z); parent.add(part);
      return part;
    };
    const fit = parent => ({parent, cast:false});
    const turning = (profile, sides) => new T.LatheGeometry(profile.map(p => new T.Vector2(...p)), sides);
    const bevel = (w,h,d,r) => MIRA_BEVELED_PANEL(T,w,h,d,r);
    const vector = p => new T.Vector3(...p);
    const rod = (a,b,r,m,parent,upper=r) => {
      const delta = vector(b).sub(vector(a)), center = vector(a).addScaledVector(delta,0.5);
      const mesh = cyl(upper,r,delta.length(),m,center.x,center.y,center.z,fit(parent),6);
      mesh.quaternion.setFromUnitVectors(new T.Vector3(0,1,0),delta.normalize());
      return mesh;
    };
    const pipe = (points, radius, along, around) =>
      new T.TubeGeometry(new T.CatmullRomCurve3(points.map(vector)),along,radius,around);
    const panel = (w,h,d,r,m,x,y,z,parent) => add(bevel(w,h,d,r),m,x,y,z,fit(parent));
    const granite = mat(0x777b73,{roughness:0.87,envMapIntensity:0.28});
    const stoneDark = mat(0x515750,{roughness:0.93});
    const earth = mat(0x42352a,{roughness:0.98});
    const bronze = mat(0x9c7b4e,{roughness:0.52,metalness:0.44});
    const cedar = mat(0x805b48,{roughness:0.74});
    const renderLeaves = vcol({side:T.DoubleSide,roughness:0.73});
    const leaf = new T.BufferGeometry();
    leaf.setAttribute('position',new T.Float32BufferAttribute([
      0,0,0, -0.38,0.12,0.37, -0.27,0.16,0.75, 0,0.04,1,
      0.27,0.16,0.75, 0.38,0.12,0.37, 0,0.29,0.5,
    ],3));
    leaf.setIndex([0,1,6,1,2,6,2,3,6,3,4,6,4,5,6,5,0,6]);
    leaf.computeVertexNormals();

    const pavers = canvasTex(1024,512,(c,w,h) => {
      c.fillStyle='#806f5f';c.fillRect(0,0,w,h);
      const random=mulberry32(408);
      for(let row=0;row<8;row++)for(let col=-1;col<14;col++){
        const unit=w/14,x=(col+(row%2)*0.5)*unit,y=row*h/8,shade=Math.round(random()*26);
        c.fillStyle='rgb('+[145+shade,139+shade,123+shade].join(',')+')';
        c.fillRect(x+1,y+1,unit-2,h/8-2);
        c.fillStyle='rgba(240,227,198,.27)';c.fillRect(x+2,y+2,unit-4,2);
      }
      for(let i=0;i<2600;i++){
        const x=random()*w,y=random()*h,gray=100+Math.floor(random()*95);
        c.fillStyle='rgba('+gray+','+(gray-7)+','+(gray-18)+',.18)';
        c.fillRect(x,y,0.5+random()*3.6,0.4+random()*1.7);
      }
    });
    const zenFloor=lvFloor(k,pavers,0.84);
    zenFloor.name='Lajotas do Jardim Zen';
    zenFloor.material.normalMap=MIRA_SURFACE_NORMAL(T,pavers);
    zenFloor.material.normalScale.set(0.23,0.23);
    railFront(k,LINKS[1].cx);railSides(k);

    // Estrutura da estufa, canteiros e bancada do jardineiro.
    {
      const x0=-14.2,x1=-6.6,z0=-33.6,z1=-25.4,h=2.9,ridge=3.66,mid=(x0+x1)/2,cz=(z0+z1)/2;
      const house=group('Estufa do Jardim Zen',0,0,0);
      const structure=group('Estrutura e vidros da estufa',0,0,0,house);
      const iron=mat(0x414f48,{roughness:0.52,metalness:0.45});
      const glazing=new T.MeshStandardMaterial({color:0xaed3c0,roughness:0.19,metalness:0.08,
        transparent:true,opacity:0.14,side:T.DoubleSide,depthWrite:false,envMapIntensity:0.52});
      const addGlazing=(name,parts) => {
        const geometry=mergeGeos(parts.map(pane=>[pane,0xffffff]));
        geometry.deleteAttribute('color');
        const mesh=add(geometry,glazing,0,0,0,fit(structure));
        mesh.name=name;mesh.renderOrder=3;mesh.userData.paneCount=parts.length;
      };
      const wall=(x,z,width,bays,alongZ) => {
        const pos = local => alongZ?[x,z+local]:[x+local,z];
        const yaw=alongZ?-Math.PI/2:0, opening=width/bays;
        for(let i=0;i<=bays;i++){
          const [xx,zz]=pos(i*opening);
          box(0.062,h,0.062,iron,xx,h/2,zz,fit(structure));
          panel(0.14,0.048,0.14,0.012,bronze,xx,0.032,zz,structure);
        }
        const panes=[];
        for(let i=0;i<bays;i++){
          const [xx,zz]=pos((i+0.5)*opening);
          for(const [cy,high] of [[1.008,1.874],[2.418,0.864]])
            panes.push(new T.PlaneGeometry(opening-0.065,high).rotateY(yaw).translate(xx,cy,zz));
        }
        addGlazing('Vidros de parede da estufa',panes);
        const [xx,zz]=pos(width/2);
        for(const [y,height] of [[0.067,0.11],[1.96,0.046],[2.88,0.069]]){
          const rail=box(width+0.072,height,0.081,iron,xx,y,zz,fit(structure));
          rail.rotation.y=yaw;
        }
      };
      wall(x0,z1,x1-x0,5,false);wall(x0,z0,x1-x0,5,false);wall(x0,z0,z1-z0,5,true);
      col(x0-0.05,z1-0.05,x1,z1+0.05,k);col(x0-0.05,z0-0.05,x1,z0+0.05,k);
      col(x0-0.05,z0,x0+0.05,z1,k);
      const zPositions=Array.from({length:6},(_,i)=>z0+i*(z1-z0)/5);
      for(const z of zPositions){
        rod([x0,h,z],[mid,ridge,z],0.032,iron,structure);
        rod([x1,h,z],[mid,ridge,z],0.032,iron,structure);
      }
      for(const x of [x0,x1])rod([x,h,z0],[x,h,z1],0.039,iron,structure);
      rod([mid,ridge,z0-0.17],[mid,ridge,z1+0.17],0.048,iron,structure);
      for(const sign of [-1,1]){
        const width=Math.hypot((x1-x0)*0.5,ridge-h), tilt=Math.atan2(ridge-h,(x1-x0)/2);
        const panes=zPositions.slice(1).map((z,i)=>
          new T.PlaneGeometry(width-0.038,(z1-z0)/5-0.036).rotateX(Math.PI/2).rotateZ(-sign*tilt)
            .translate(mid+sign*(x1-x0)/4,(h+ridge)*0.5,(zPositions[i]+z)*0.5));
        addGlazing('Vidros do telhado da estufa',panes);
      }
      for(const z of [z0,z1]){
        const glass=new T.Shape();
        glass.moveTo(x0+0.065,h+0.015);glass.lineTo(x1-0.065,h+0.015);
        glass.lineTo(mid,ridge-0.048);glass.closePath();
        addGlazing('Vidro da empena da estufa',[new T.ShapeGeometry(glass).translate(0,0,z)]);
      }
      const hanging=mat(0x3f4037,{roughness:0.52,metalness:0.36});
      for(const x of [-12.5,-8.5]){
        const lamp=group('Pendentes da estufa',x,2.36,cz,house);
        const top=ridge-(ridge-h)*Math.abs(x-mid)/((x1-x0)*0.5);
        rod([0,0.094,0],[0,top-2.36,0],0.011,iron,lamp);
        add(turning([[0.265,-0.055],[0.272,-0.04],[0.246,0.02],[0.123,0.131],[0.047,0.158],
          [0.04,0.12],[0.106,0.097],[0.232,0.009],[0.248,-0.055]],16),hanging,0,0,0,fit(lamp));
        H.ghLamps.push(cyl(0.227,0.221,0.019,glow(0xffefd4,2.5),0,-0.054,0,fit(lamp),16));
        H.ghLights.push(plight(x,LVY(k)+2.22,cz,0xffe8b0,1.0,6));
      }

      const beds=group('Canteiros de cedro',0,0,0,house),br=mulberry32(67),plants=[];
      const foliage=[0x497143,0x628a49,0x748c4d,0x4c7853,0x96a05e];
      const petals=[0xd7899e,0xe7ba78,0xb387bc];
      const petal=new T.IcosahedronGeometry(1,0);
      for(const [row,zz] of [-32.4,-30.2,-28.0].entries()){
        const bed=group('Canteiro '+(row+1),-10.4,0,zz,beds);
        panel(6.34,0.13,0.706,0.037,granite,0,0.079,0,bed);
        for(const side of [-1,1]){
          panel(6.4,0.337,0.081,0.018,cedar,0,0.306,side*0.353,bed);
          box(6.37,0.035,0.094,walnut,0,0.483,side*0.352,fit(bed));
          for(const x of [-2.97,-1.52,0,1.52,2.97])
            box(0.049,0.328,0.016,walnut,x,0.313,side*0.397,fit(bed));
          panel(0.08,0.352,0.68,0.018,cedar,side*3.15,0.311,0,bed);
        }
        box(6.17,0.049,0.624,earth,0,0.493,0,fit(bed)).name='Terra do canteiro '+(row+1);
        col(-13.6,zz-0.4,-7.2,zz+0.4,k);
        const count=[16,15,14][row];
        for(let i=0;i<count;i++){
          const x=-13.36+i*(5.72/(count-1))+(br()-0.5)*0.11,z=zz+(br()-0.5)*0.31;
          const start=br()*6.283,size=0.135+br()*0.12;
          const flowers=row!==0&&i%3!==0,y=0.519;
          for(let j=0;j<7;j++){
            const a=start+j*2.399,length=size*(0.66+br()*0.51);
            const sprout=leaf.clone().scale(length*(row===1?0.68:0.91),length,length)
              .rotateX(-0.83+0.83*j/6+(br()-0.5)*0.21).rotateY(a).translate(x,y,z);
            plants.push([sprout,foliage[(i+j+row)%foliage.length]]);
          }
          if(flowers){
            const top=y+0.19+size*0.4;
            plants.push([new T.CylinderGeometry(0.007,0.009,top-y,4).translate(x,(top+y)*0.5,z),0x56724d]);
            for(let j=0;j<5;j++){
              const a=j*2*Math.PI/5+start;
              plants.push([petal.clone().scale(0.037,0.016,0.047).rotateY(a)
                .translate(x+Math.sin(a)*0.037,top,z+Math.cos(a)*0.037),petals[(i+row)%petals.length]]);
            }
            plants.push([petal.clone().scale(0.025,0.016,0.025).translate(x,top+0.006,z),0xd99750]);
          }
        }
      }
      H.ghBush=add(mergeGeos(plants),renderLeaves,0,0,0,fit(beds));H.ghBush.name='Folhas e flores dos canteiros';
      const bench=group('Bancada do jardineiro',-7,0,-33,house);
      panel(0.91,0.069,0.56,0.024,oak,0,0.866,0,bench);
      panel(0.82,0.029,0.48,0.012,cedar,0,0.31,0,bench);
      for(const x of [-0.344,0.344])for(const z of [-0.199,0.199])
        box(0.067,0.83,0.068,walnut,x,0.421,z,fit(bench));
      const can=H.ghCan=group('Regador com bico e alças',0,0.912,0,bench);
      const enamel=mat(0x729463,{roughness:0.44,metalness:0.34});
      add(turning([[0,0],[0.144,0],[0.154,0.024],[0.145,0.23],[0.106,0.256],[0.062,0.255],
        [0.054,0.236],[0.106,0.216],[0.125,0.035],[0,0.027]],20),enamel,0,0,0,fit(can));
      add(pipe([[0.101,0.066,0],[0.195,0.088,0],[0.289,0.147,0.02],[0.405,0.238,0.036]],0.023,10,7),
        enamel,0,0,0,fit(can));
      add(pipe([[-0.131,0.054,0],[-0.236,0.087,0],[-0.248,0.188,0],[-0.151,0.232,0]],0.014,10,6),
        enamel,0,0,0,fit(can));
      const nozzle=rod([0.396,0.228,0.034],[0.431,0.257,0.04],0.028,bronze,can,0.048);
      nozzle.name='Crivo de latão do regador';can.rotation.y=-0.62;
      pool(-10.4,-29.5,4.5,0xcfe8a0,0.22,LVY(k)+0.022);
    }

    // Bonsai com galhos afunilados, copa articulada e vaso aberto sobre pedra.
    {
      const x=-1,z=-26.1,bonsai=group('Bonsai do Jardim Zen',x,0,z);
      panel(0.92,0.095,0.92,0.061,stoneDark,0,0.056,0,bonsai);
      panel(0.78,0.558,0.78,0.053,granite,0,0.353,0,bonsai);
      panel(0.901,0.115,0.901,0.049,granite,0,0.628,0,bonsai).name='Tampo do pedestal do bonsai';
      const pot=H.bonsaiPot=add(turning([[0,0],[0.351,0],[0.389,0.057],[0.432,0.221],
        [0.433,0.251],[0.386,0.251],[0.366,0.218],[0.325,0.055],[0,0.046]],28),
        mat(0x4a5352,{roughness:0.37,metalness:0.07}),0,0.706,0,fit(bonsai));
      pot.name='Vaso de cerâmica do bonsai';pot.scale.z=0.86;
      const soil=cyl(0.374,0.346,0.042,earth,0,0.915,0,fit(bonsai),25);soil.scale.z=0.86;
      soil.name='Substrato do bonsai';
      const trunk=H.bonsaiTrunk=group('Tronco e ramos do bonsai',0,0.928,0,bonsai);
      const bark=mat(0x624936,{roughness:0.9});
      const branches=[
        [[[0,-0.007,0],[-0.116,0.257,0.036],[-0.073,0.532,-0.029],[0.147,0.747,-0.058],[0.17,0.906,-0.12]],
          [0.102,0.076,0.054,0.035,0.012]],
        [[[-0.097,0.325,0],[-0.32,0.411,0.023],[-0.485,0.51,0.095],[-0.532,0.625,0.104]],
          [0.059,0.043,0.026,0.009]],
        [[[-0.06,0.511,-0.021],[0.177,0.534,0.087],[0.408,0.604,0.119],[0.52,0.704,0.115]],
          [0.057,0.041,0.024,0.008]],
        [[[0.02,0.622,-0.051],[-0.175,0.666,-0.176],[-0.306,0.759,-0.289]],
          [0.047,0.025,0.009]],
        [[[0.086,0.695,-0.065],[0.146,0.74,0.18],[0.21,0.824,0.304]],
          [0.044,0.022,0.008]],
      ];
      for(const [points,radii] of branches){
        for(let i=1;i<points.length;i++)rod(points[i-1],points[i],radii[i-1],bark,trunk,radii[i]);
        for(let i=1;i<points.length-1;i++){
          const [px,py,pz]=points[i];
          add(new T.IcosahedronGeometry(radii[i]*1.015,1),bark,px,py,pz,fit(trunk));
        }
      }
      for(const [i,a] of [0.3,1.69,3.16,4.78,5.52].entries()){
        const dx=Math.cos(a),dz=Math.sin(a);
        const root=pipe([[dx*0.033,0.136,dz*0.026],[dx*0.121,0.042,dz*0.094],
          [dx*(0.23+i*0.018),0.002,dz*(0.18+i*0.014)]],0.026-i*0.002,7,5);
        add(root,bark,0,0,0,fit(trunk));
      }
      const crown=group('Copa do bonsai',0,0.42,0,trunk);
      const makeCanopy=(name,palette) => {
        const bits=[],random=mulberry32(91);
        for(const [[cx,cy,cz],spread] of [[[-0.49,0.59,0.101],0.28],[[0.49,0.67,0.11],0.24],
          [[-0.28,0.74,-0.256],0.25],[[0.202,0.81,0.267],0.21],[[0.16,0.89,-0.116],0.269]]){
          for(let i=0;i<32;i++){
            const a=random()*Math.PI*2,r=spread*Math.sqrt(random()),length=0.094+random()*0.087;
            const blade=leaf.clone().scale(length*0.86,length,length).rotateX(-0.28-random()*0.7)
              .rotateY(a+(random()-0.5)*2).translate(cx+Math.cos(a)*r,cy-0.42+(random()-0.39)*0.09-r*0.11,cz+Math.sin(a)*r*0.76);
            bits.push([blade,palette[i%palette.length]]);
          }
        }
        const model=add(mergeGeos(bits),renderLeaves,0,0,0,fit(crown));model.name=name;return model;
      };
      var bonsaiGreen=makeCanopy('Folhagem verde do bonsai',[0x537a45,0x3f633b,0x71904d,0x82a156]);
      var bonsaiRed=makeCanopy('Folhagem vermelha do bonsai',[0x9e3e40,0xc34d42,0xdd7b4a,0xb65450]);
      bonsaiRed.visible=false;
      colR(x,z,0.5,k);blob(x,z,1.4,1.4,0.4,G);
      for(const dx of [-0.42,0.42]){
        const light=group('Balizador do bonsai',dx,0,0.55,bonsai);
        cyl(0.072,0.091,0.045,stoneDark,0,0.033,0,fit(light),10);
        cyl(0.022,0.033,1.35,bronze,0,0.706,0,fit(light),7);
        cyl(0.069,0.052,0.058,bronze,0,1.376,0,fit(light),10);
        cyl(0.044,0.05,0.064,glow(0xffe2b0,1.65),0,1.425,0,fit(light),10);
        cyl(0.072,0.053,0.032,bronze,0,1.466,0,fit(light),10);
      }
    }

    // Lago de alvenaria com fundo aparente, pedras separadas, ninfeias e carpas.
    const pondX=5.2,pondZ=-31,pondY=0.19,pondRadius=2.4;
    {
      const pond=group('Lago das carpas',pondX,0,pondZ);
      const bank=group('Borda de pedra do lago',0,0,0,pond),pillars=[];
      add(turning([[0,0.03],[2.238,0.03],[2.52,0.057],[2.656,0.084],[2.667,0.139],
        [2.505,0.166],[2.465,0.165],[2.356,0.072],[1.96,0.045],[0,0.045]],48),
        mat(0x536567,{roughness:0.9}),0,0,0,fit(bank));
      const rocks=mulberry32(23),segments=29;
      for(let i=0;i<segments;i++){
        const size=Math.PI*2/segments,a=i*size+0.013,b=(i+1)*size-0.013;
        const inner=2.365+rocks()*0.073,outer=2.61+rocks()*0.077,top=0.227+rocks()*0.085;
        const point=(radius,angle)=>[Math.sin(angle)*radius,Math.cos(angle)*radius];
        const form=new T.Shape();
        form.moveTo(...point(inner,a));form.lineTo(...point(inner,b));form.lineTo(...point(outer,b));
        form.lineTo(...point(outer,(a+b)/2));form.lineTo(...point(outer,a));form.closePath();
        const slab=new T.ExtrudeGeometry(form,{depth:top-0.091,bevelEnabled:true,bevelThickness:0.016,
          bevelSize:0.014,bevelSegments:1,steps:1,curveSegments:1}).rotateX(-Math.PI/2).translate(0,0.091,0);
        pillars.push([slab,[0x909587,0x7c8176,0xa59e8b,0x6d756e,0x8d8879][i%5]]);
      }
      add(mergeGeos(pillars),vcol({roughness:0.91}),0,0,0,fit(bank)).name='Blocos talhados da borda';
      const pebbles=[],pebble=new T.IcosahedronGeometry(1,0);
      for(let i=0;i<42;i++){
        const a=rocks()*6.283,r=2.266*Math.sqrt(rocks()),s=0.034+rocks()*0.086;
        pebbles.push([pebble.clone().scale(s,s*0.349,s*0.85).rotateY(a)
          .translate(Math.cos(a)*r,0.047,Math.sin(a)*r),[0xa49a80,0x6c827d,0x938570,0x796f61][i%4]]);
      }
      add(mergeGeos(pebbles),vcol({roughness:0.95}),0,0,0,fit(pond)).name='Seixos sob a água';
      var pondMat=new T.MeshStandardMaterial({color:0x1f6f6a,transparent:true,opacity:0.51,roughness:0.27,
        metalness:0.10,envMapIntensity:0.45,emissive:0x0b3a38,emissiveIntensity:0.61,emissiveMap:causticTex,depthWrite:false});
      const surface=add(new T.CircleGeometry(pondRadius,48).rotateX(-Math.PI/2),pondMat,0,pondY,0,fit(pond));
      surface.name='Água do lago das carpas';surface.renderOrder=2;
      var pondLight=new T.PointLight(0x5fe0d0,0.72,7,2);pondLight.position.set(0,0.5,0);pond.add(pondLight);
      var pondPool=pool(pondX,pondZ,3.2,0x40d0c0,0.25,LVY(k)+pondY+0.008);

      const plants=group('Ninfeias do lago',0,0,0,pond),lilies=[],flowers=[];
      const lilyGeo=new T.CircleGeometry(1,15,0.24,Math.PI*1.83).rotateX(-Math.PI/2);
      const lilyVertices=lilyGeo.attributes.position;
      for(let i=1;i<lilyVertices.count;i++){
        const x=lilyVertices.getX(i),z=lilyVertices.getZ(i),a=Math.atan2(x,z);
        const r=0.958+0.042*Math.cos(a*5);
        lilyVertices.setXYZ(i,x*r,0.10+0.075*Math.sin(a*3),z*r);
      }
      lilyGeo.computeVertexNormals();
      const lilyColors=[0x518362,0x688951,0x456e55,0x7a9360];
      const lilyLayout=[[-1.54,-0.72],[-0.66,-1.12],[-1.40,0.57],[0.67,1.53],[1.34,0.67],[1.52,-0.83],[0.35,-1.68]];
      for(const [i,[x,z]] of lilyLayout.entries()){
        const size=0.223+(i%3)*0.059,y=pondY+0.016;
        const pad=lilyGeo.clone().scale(size,size,size).rotateY(i*2.39).translate(x,y,z);
        lilies.push([pad,lilyColors[i%4]]);
        const strokes=[];
        for(let j=0;j<5;j++){
          const a=0.55+j*1.16+i*2.39;
          const vein=new T.BoxGeometry(0.004,0.002,size*0.71).rotateY(a)
            .translate(x+Math.sin(a)*size*0.35,y+0.024,z+Math.cos(a)*size*0.35);
          strokes.push([vein,0x729065]);
        }
        lilies.push(...strokes);
        if(i%3===0){
          for(let j=0;j<9;j++){
            const a=j*2.399,r=j<5?0.014:0.008;
            flowers.push([leaf.clone().scale(0.093,0.115,0.117).rotateX(-0.58+j%2*0.25)
              .rotateY(a).translate(x+Math.cos(a)*r,y+0.037,z+Math.sin(a)*r),j%2?0xf2b7bc:0xf0cec0]);
          }
          flowers.push([pebble.clone().scale(0.028,0.024,0.028).translate(x,y+0.062,z),0xe5b763]);
        }
      }
      add(mergeGeos(lilies),renderLeaves,0,0,0,fit(plants));
      add(mergeGeos(flowers),renderLeaves,0,0,0,fit(plants));

      const fishProfile=[[-0.23,0.019,0.019],[-0.168,0.043,0.029],[-0.085,0.066,0.041],
        [0.027,0.079,0.056],[0.145,0.066,0.049],[0.218,0.038,0.029],[0.245,0.013,0.013]];
      const finSkin=(points,faces) => {
        const geo=new T.BufferGeometry();
        geo.setAttribute('position',new T.Float32BufferAttribute(points.flat(),3));
        geo.setIndex(faces);geo.computeVertexNormals();return geo;
      };
      const tailGeo=finSkin([[0,0,0],[-0.092,0.025,-0.119],[-0.01,0.009,-0.094],[0.087,-0.01,-0.134],
        [0,-0.012,-0.059]],[0,1,2,0,2,4,0,4,3,2,3,4]);
      const dorsal=finSkin([[0,0,0.13],[0,0.048,0.028],[0,0.028,-0.068],[0,0,-0.114]],[0,1,2,0,2,3]);
      const eyes=new T.SphereGeometry(0.012,7,4),finMat=mat(0xa77763,{side:T.DoubleSide,roughness:0.6});
      const darkEye=mat(0x252628,{roughness:0.28});
      for(let i=0;i<4;i++){
        const fish=group('Carpa '+(i+1),0,0,0,pond),vertices=[],colors=[],triangles=[],sides=12;
        const base=new T.Color([0xe5e4d7,0xeb9d55,0xe4d9bd,0xc56d4c][i]);
        const spot=new T.Color([0xb54f3d,0xac5637,0x666359,0xf1c594][i]);
        for(const [ring,[z,w,h]] of fishProfile.entries())for(let j=0;j<sides;j++){
          const a=j*Math.PI*2/sides,px=Math.sin(a)*w,py=Math.cos(a)*h;
          vertices.push(px,py,z);
          const back=Math.max(0,Math.cos(a)),mark=Math.sin(z*24+Math.sin(a*2.15+i)*2.2+i*1.2);
          const c=base.clone().lerp(spot,back*Math.max(0,(mark+0.26)*0.85)).multiplyScalar(0.91+back*0.10);
          colors.push(c.r,c.g,c.b);
          if(ring<fishProfile.length-1){
            const v=ring*sides+j,n=ring*sides+(j+1)%sides;
            triangles.push(v,v+sides,n,n,v+sides,n+sides);
          }
        }
        const last=(fishProfile.length-1)*sides;
        for(let j=1;j<sides-1;j++)triangles.push(0,j,j+1,last,last+j+1,last+j);
        const geo=new T.BufferGeometry();
        geo.setAttribute('position',new T.Float32BufferAttribute(vertices,3));
        geo.setAttribute('color',new T.Float32BufferAttribute(colors,3));geo.setIndex(triangles);geo.computeVertexNormals();
        const body=add(geo,vcol({roughness:0.43,envMapIntensity:0.46}),0,0,0,fit(fish));body.name='Corpo da carpa '+(i+1);
        if(i===0)H.koiFeed=body;
        add(dorsal,finMat,0,0.044,-0.014,fit(fish));
        for(const side of [-1,1]){
          const pectoral=finSkin([[0,0,0.019],[side*0.095,-0.014,-0.038],[side*0.080,-0.025,-0.079],[0,0,-0.052]],
            [0,1,2,0,2,3]);
          add(pectoral,finMat,side*0.056,-0.009,0.08,fit(fish));
          add(eyes,darkEye,side*0.036,0.018,0.208,fit(fish));
        }
        const tail=add(tailGeo,finMat,0,0,-0.221,fit(fish));tail.name='Cauda da carpa '+(i+1);
        fish.userData={r:0.55+i*0.37,ph:i*1.6,sp:0.35+i*0.07,baseY:0.108};
        fish.position.set(Math.cos(i*1.6)*fish.userData.r,0.108,Math.sin(i*1.6)*fish.userData.r);
        fish.rotation.y=-i*1.6;KOI.push(fish);KOI_TAILS.push(tail);
      }
      colR(pondX,pondZ,2.7,k);
      for(const [x,z] of [[pondX-3.3,pondZ-1.2],[pondX+3.3,pondZ+0.6]]){
        const lamp=group('Lanterna de pedra do lago',x,0,z);
        panel(0.54,0.11,0.54,0.044,granite,0,0.065,0,lamp);
        add(turning([[0.173,0],[0.155,0.06],[0.134,0.10],[0.102,0.26],[0.087,0.54],[0.118,0.682],
          [0.16,0.735],[0.17,0.773]],10),granite,0,0.105,0,fit(lamp));
        panel(0.435,0.095,0.435,0.032,stoneDark,0,0.9,0,lamp);
        for(const dx of [-0.157,0.157])for(const dz of [-0.157,0.157])
          box(0.073,0.289,0.073,granite,dx,1.058,dz,fit(lamp));
        H.stoneLamp.push(box(0.258,0.217,0.258,glow(0xffd8a0,1.6),0,1.061,0,fit(lamp)));
        add(turning([[0.32,0],[0.326,0.039],[0.223,0.066],[0.147,0.135],[0.047,0.22],
          [0.052,0.249],[0,0.273]],4).rotateY(Math.PI/4),stoneDark,0,1.198,0,fit(lamp));
        pool(x,z,1.4,0xffb36a,0.35,LVY(k)+0.022);colR(x,z,0.3,k);
      }
    }

    // O trecho curvo da caixa de areia acompanha a borda externa do lago.
    {
      const x=0.5,z=-33.2,garden=group('Jardim de areia',x,0,z);
      const bankRadius=2.81, east=3.82, north=1.83, pX=pondX-x,pZ=pondZ-z;
      const a0=Math.asin((pX-east)/bankRadius),a1=Math.acos((pZ-north)/bankRadius);
      const boundary=[[-3.82,-1.86],[east,-1.86]];
      for(let i=0;i<=10;i++){
        const a=a0+(a1-a0)*i/10;
        boundary.push([pX-Math.sin(a)*bankRadius,pZ-Math.cos(a)*bankRadius]);
      }
      boundary.push([-3.82,north]);
      const outline=new T.Shape();
      boundary.forEach(([x,z],i)=>i?outline.lineTo(x,-z):outline.moveTo(x,-z));
      outline.closePath();
      const sand=canvasTex(768,384,(c,w,h)=>{
        const random=mulberry32(823);
        c.fillStyle='#d9c8a6';c.fillRect(0,0,w,h);
        c.lineWidth=2.4;
        for(let row=0;row<22;row++){
          const y=row*18+5;
          c.strokeStyle=row%2?'#b5a382':'#ae9f82';
          c.beginPath();c.moveTo(0,y);
          c.bezierCurveTo(w*0.32,y+Math.sin(row*0.31)*18,w*0.69,y-12,w,y+3);c.stroke();
          c.strokeStyle='rgba(255,240,205,.62)';c.beginPath();c.moveTo(0,y+3);
          c.bezierCurveTo(w*0.32,y+3+Math.sin(row*0.31)*18,w*0.69,y-9,w,y+6);c.stroke();
        }
        for(const [x,y,rx,ry] of [[208,223,55,37],[505,140,43,28],[575,278,42,32]]){
          c.fillStyle='#d9c8a6';c.beginPath();c.ellipse(x,y,rx+16,ry+17,0,0,6.283);c.fill();
          for(let r=0;r<4;r++){
            c.strokeStyle=r%2?'#b5a382':'#ae9f82';
            c.beginPath();c.ellipse(x,y,rx+12-r*9,ry+13-r*7,0,0,6.283);c.stroke();
          }
        }
        for(let i=0;i<3800;i++){
          c.fillStyle=i%3?'rgba(125,111,89,.18)':'rgba(253,235,204,.31)';
          c.fillRect(random()*w,random()*h,0.5+random()*2,0.4+random()*1.3);
        }
      });
      const surface=new T.ShapeGeometry(outline).rotateX(-Math.PI/2),positions=surface.attributes.position,uv=surface.attributes.uv;
      for(let i=0;i<positions.count;i++)uv.setXY(i,(positions.getX(i)+3.82)/7.64,(positions.getZ(i)+1.86)/3.69);
      const raked=add(surface,new T.MeshStandardMaterial({map:sand,normalMap:MIRA_SURFACE_NORMAL(T,sand),
        normalScale:new T.Vector2(0.27,0.27),roughness:0.96}),0,0.031,0,fit(garden));
      raked.name='Areia rastelada';
      for(const [i,[ax,az]] of boundary.entries()){
        const [bx,bz]=boundary[(i+1)%boundary.length];
        const edge=box(Math.hypot(bx-ax,bz-az)+0.012,0.094,0.102,i%2?cedar:walnut,
          (ax+bx)*0.5,0.053,(az+bz)*0.5,fit(garden));
        edge.rotation.y=-Math.atan2(bz-az,bx-ax);
      }
      const rockTint=[0x84867c,0x6a746e,0x9b8e7f,0x73766d,0xa29687];
      for(const [i,[rx,rz,rs]] of [[-1.8,-0.3,0.45],[1.3,0.5,0.35],[1.9,-0.9,0.28]].entries()){
        const boulder=new T.DodecahedronGeometry(rs,1),p=boulder.attributes.position,colors=[];
        const c=new T.Color(rockTint[i]),stratum=new T.Color(rockTint[i+2]);
        let lowest=Infinity;
        for(let j=0;j<p.count;j++){
          const x=p.getX(j),y=p.getY(j),z=p.getZ(j),ground=Math.max(-rs*0.41,y*0.57+x*0.12);
          const band=Math.pow(Math.max(0,Math.cos((y+x*0.35)*72+i)),8)*0.49;
          const tone=c.clone().lerp(stratum,band).multiplyScalar(0.87+0.12*Math.sin(x*32+z*13+i));
          p.setXYZ(j,x*1.21+y*0.21,ground,z*0.91+x*0.086);
          colors.push(tone.r,tone.g,tone.b);
          lowest=Math.min(lowest,ground);
        }
        boulder.setAttribute('color',new T.Float32BufferAttribute(colors,3));boulder.computeVertexNormals();
        const rk=add(boulder,vcol({roughness:0.95}),rx,0.030-lowest,rz,fit(garden));
        rk.name='Pedra do jardim '+(i+1);rk.rotation.y=i*1.49;H.zenRocks.push(rk);
      }
      col(x-3.9,z-1.9,x+3.9,z+1.9,k);
    }

    // Deck de tábuas e tapetes com a costura embutida no tecido.
    {
      const deck=group('Deck de yoga',11,0,-25.7);
      const boards=[];
      for(let i=0;i<24;i++){
        const w=6.6/24,x=(i+0.5)*w-3.3,seam=(i%3)*0.57-0.61;
        const tones=[0xa37b58,0x997150,0xaf8662,0x8f6b50,0xb58c62];
        for(const [a,b] of [[-2.59,seam-0.008],[seam+0.008,2.59]])
          boards.push([new T.BoxGeometry(w-0.012,0.034,b-a).translate(x,0.032,(a+b)*0.5),tones[(i*3+(a<0?0:1))%5]]);
      }
      add(mergeGeos(boards),vcol({roughness:0.8}),0,0,0,fit(deck)).name='Tábuas do deck de yoga';
      for(const z of [-2.62,2.62])panel(6.67,0.047,0.074,0.016,walnut,0,0.032,z,deck);
      for(const x of [-3.31,3.31])panel(0.066,0.047,5.23,0.014,walnut,x,0.032,0,deck);

      const makeMat = rolling => {
        const pos=[],roll=[],colors=[],triangles=[],rows=rolling?44:6,columns=[-0.35,-0.321,-0.29,0.29,0.321,0.35];
        const length=1.89,wrap=2*Math.PI*2.6;
        let rollBase=Infinity;
        for(let layer=0;layer<2;layer++)for(let j=0;j<=rows;j++)for(const [col,x] of columns.entries()){
          const u=j/rows,z=(u-0.5)*length,trim=(col===1||col===4)?0.93:0.72;
          const edge=Math.min(j,rows-j),width=edge===0?0.94:1;
          const y=layer?0.004:0.024+0.005*Math.sin(u*Math.PI);
          pos.push(x*width,y,z);
          if(rolling){
            const a=u*wrap,r=0.054+u*0.076+(layer?-0.009:0.009),foldY=Math.cos(a)*r;
            rollBase=Math.min(rollBase,foldY);
            roll.push(x*width,foldY,Math.sin(a)*r);
          }
          const tint=(layer?0.56:trim)*(edge<=1?0.86:1);
          colors.push(tint,tint,tint);
        }
        const w=columns.length,tier=(rows+1)*w;
        for(let j=0;j<rows;j++)for(let col=0;col<w-1;col++){
          const a=j*w+col,b=a+1,c=a+w,d=c+1;
          triangles.push(a,c,b,b,c,d,a+tier,b+tier,c+tier,b+tier,d+tier,c+tier);
        }
        const close=(a,b)=>triangles.push(a,b,a+tier,b,b+tier,a+tier);
        for(let j=0;j<rows;j++){close((j+1)*w,j*w);close(j*w+w-1,(j+1)*w+w-1);}
        for(let c=0;c<w-1;c++){close(c,c+1);close(rows*w+c+1,rows*w+c);}
        const geo = new T.BufferGeometry();
        geo.setAttribute('position',new T.Float32BufferAttribute(pos,3));
        geo.setAttribute('color',new T.Float32BufferAttribute(colors,3));
        geo.setIndex(triangles);geo.computeVertexNormals();
        if(rolling){
          for(let i=1;i<roll.length;i+=3)roll[i]+=0.003-rollBase;
          const curled=geo.clone();
          curled.setAttribute('position',new T.Float32BufferAttribute(roll,3));curled.computeVertexNormals();
          geo.morphAttributes.position=[curled.attributes.position];
          geo.morphAttributes.normal=[curled.attributes.normal];
        }
        return geo;
      };
      const flat=makeMat(false),rollable=makeMat(true);
      const hues=[0x5a8ad8,0xd86a8a,0x7fb06a,0xe6b84a,0x9a6ad8,0x6ac8c8];
      for(let i=0;i<hues.length;i++){
        const x=9.2+(i%3)*1.8,z=-24.6-Math.floor(i/3)*2.2;
        const textile=vcol({color:hues[i],roughness:0.94});
        textile.morphTargets=textile.morphNormals=i===2;
        const m=add(i===2?rollable:flat,textile,x,0.046,z,fit(G));
        m.name='Tapete de yoga '+(i+1);m.rotation.y=-0.4;H.yogaMats.push(m);
        addSlot(x,z,x-3,z-4,'yoga',-1,k);
      }
      pool(11,-25.7,3.5,0xffd0a0,0.18,LVY(k)+0.022);
    }

    // Estação de chá com tampo reservado, louça de parede fina e puxadores.
    {
      const x=-10.4,z=-23.5,tea=group('Balcão de chá',x,0,z);
      add(bevel(4.14,0.874,0.766,0.062),walnut,0,0.533,0,{parent:tea});
      panel(3.84,0.123,0.705,0.029,stoneDark,0,0.076,0,tea);
      const top=add(bevel(4.4,0.066,0.9,0.026),marble,0,1.017,0,{parent:tea});
      top.name='Tampo de pedra do balcão de chá';
      for(const s of [-1,1]){
        panel(4.04,0.056,0.035,0.006,cedar,0,0.933,s*0.384,tea);
        for(let i=0;i<5;i++){
          const dx=(i-2)*0.791;
          panel(0.732,0.541,0.039,0.021,cedar,dx,0.545,s*0.389,tea);
          panel(0.632,0.429,0.009,0.017,walnut,dx,0.526,s*0.414,tea);
          if(i%2===0)panel(0.16,0.029,0.039,0.01,bronze,dx,0.724,s*0.424,tea);
        }
      }
      H.teaStrip=box(4.108,0.016,0.016,glow(0xffd29a,1.49),0,0.989,-0.425,fit(tea));
      H.teaStrip.name='Luz embutida no balcão de chá';
      col(x-2.2,z-0.5,x+2.2,z+0.5,k);
      const teapotMat=mat(0x646b62,{roughness:0.37,metalness:0.27,envMapIntensity:0.48});
      const kettle=H.kettle=add(turning([[0,0],[0.12,0],[0.152,0.032],[0.185,0.104],[0.177,0.177],
        [0.139,0.217],[0.084,0.228],[0.078,0.203],[0.137,0.187],[0.155,0.084],[0,0.026]],25),
        teapotMat,-1.2,1.063,0,fit(tea));
      kettle.name='Chaleira de chá com tampa e bico';kettle.rotation.y=0.69;
      add(turning([[0.075,0],[0.096,0.008],[0.089,0.023],[0.055,0.038],[0.024,0.039],[0,0.04]],20),
        teapotMat,0,0.225,0,fit(kettle));
      add(turning([[0.031,0],[0.033,0.018],[0.02,0.031],[0,0.031]],12),bronze,0,0.26,0,fit(kettle));
      const spout=pipe([[0.132,0.081,0],[0.193,0.106,0],[0.262,0.143,0],[0.305,0.204,0],[0.337,0.229,0]],0.033,12,9);
      add(spout,teapotMat,0,0,0,fit(kettle));
      const spoutRim=new T.TorusGeometry(0.026,0.006,5,12).rotateY(0.96).rotateX(-0.4);
      add(spoutRim,bronze,0.338,0.229,0,fit(kettle));
      add(pipe([[-0.14,0.16,0],[-0.221,0.197,0],[-0.261,0.148,0],[-0.251,0.076,0],[-0.154,0.055,0]],
        0.019,13,7),teapotMat,0,0,0,fit(kettle));
      const bowlGeo=turning([[0,0],[0.052,0],[0.065,0.008],[0.071,0.028],[0.077,0.076],[0.074,0.091],
        [0.066,0.091],[0.062,0.073],[0.056,0.034],[0.046,0.015],[0,0.015]],16);
      const saucerGeo=turning([[0,0.001],[0.071,0.001],[0.094,0.008],[0.097,0.019],
        [0.086,0.022],[0.057,0.012],[0,0.012]],16);
      const brew=mat(0xb09256,{roughness:0.23,metalness:0.07});
      for(let i=0;i<6;i++){
        const dx=-0.3+(i%3)*0.3,dz=i<3?-0.2:0.2;
        const glaze=mat(i%2?0xe2d2b7:0x8fb8a6,{roughness:0.37,metalness:0.06});
        add(saucerGeo,glaze,dx,1.063,dz,fit(tea)).name='Pires de chá '+(i+1);
        const cup=add(bowlGeo,glaze,dx,1.076,dz,fit(tea));
        cup.name='Xícara de chá '+(i+1);H.teaCups.push(cup);
        add(new T.CircleGeometry(0.061,16).rotateX(-Math.PI/2),brew,0,0.058,0,fit(cup));
        add(new T.TorusGeometry(0.027,0.0065,5,10),glaze,0.078,0.051,0,fit(cup));
      }
      pool(x,z-1,2.2,0xffc27a,0.3,LVY(k)+0.022);
      for(const sx of [-1.4,-0.4,0.6,1.6])addSlot(x+sx,z-1.15,x+sx,z,'bar',-1,k);
      BAR_ZONES.push({lv:k,x,z:z-1.3,r:2.2,rot:0,label:'Pedir um chá'});
    }

    // Cordão com lanternas de papel plissado, suspensas em cima da passagem.
    {
      const x0=-5.8,x1=14.2,z=-34.6,suspended=group('Cordão de lanternas de papel',0,0,0);
      const y=t=>2.81-Math.sin(t*Math.PI)*0.36;
      for(const x of [x0,x1]){
        cyl(0.057,0.06,2.87,walnut,x,1.441,z,fit(suspended),8);
        panel(0.244,0.095,0.239,0.017,stoneDark,x,0.057,z,suspended);
        cyl(0.077,0.078,0.142,bronze,x,0.20,z,fit(suspended),8);
        cyl(0.073,0.085,0.051,bronze,x,2.876,z,fit(suspended),8);
        colR(x,z,0.08,k);
      }
      const cable=Array.from({length:21},(_,i)=>new T.Vector3(x0+(x1-x0)*i/20,y(i/20),z));
      const line=new T.Line(new T.BufferGeometry().setFromPoints(cable),new T.LineBasicMaterial({color:0x332d31}));
      line.name='Cabo do cordão';suspended.add(line);
      const ribs=[];
      for(let i=0;i<=14;i++){
        const p=i/14,r=0.095+0.083*Math.sin(p*Math.PI)**0.75;
        ribs.push([r-(i%2?0.007:0),p*0.386-0.193]);
      }
      const paper=turning(ribs,12),fittings=[],shade=[];
      for(let i=1;i<10;i++){
        const t=i/10,x=x0+(x1-x0)*t,top=y(t)-0.095,center=top-0.196;
        shade.push([paper.clone().translate(x,center,z),[0xd86a47,0xeaa850,0xd9826b][i%3]]);
        const ring=new T.CylinderGeometry(0.107,0.105,0.018,12);
        for(const dy of [0.198,-0.197])fittings.push([ring.clone().translate(x,center+dy,z),0x7c5643]);
        fittings.push([new T.CylinderGeometry(0.01,0.01,0.093,5).translate(x,top+0.049,z),0x82604f]);
        fittings.push([new T.CylinderGeometry(0.012,0.005,0.091,7).translate(x,center-0.244,z),0xb77357]);
      }
      add(mergeGeos(shade),vcol({side:T.DoubleSide,roughness:0.93,emissive:0xf38456,emissiveIntensity:0.45}),
        0,0,0,fit(suspended)).name='Papel plissado das nove lanternas';
      add(mergeGeos(fittings),vcol({roughness:0.54,metalness:0.36}),0,0,0,fit(suspended));
    }

    highTable(-3.6,-28.6,k);highTable(1.6,-28.4,k,3);
    for(const x of [-6.6,-3.0,4.0,13.4])addSlot(x,F-0.75,x,F+3,'view',-1,k);
    plant(-5.0,-24.6,'big',{lv:k});plant(6.0,-23.4,'big',{lv:k});plant(-14.0,-25.0,'small',{lv:k});plant(7.6,-34.5,'big',{lv:k});
    lantern(-4.0,F-0.5,1,k);lantern(8.0,F-0.5,1,k);lantern(14.3,-30.0,1,k);
    plight(0,LVY(k)+2.2,-30,0xffd0a0,1.2,10);
  }

  // ============================================================ level 3: open-air casino
  {
    const k = 3, G = LG[k], F = front(k);
    const carpet = canvasTex(512, 512, (g, w, h) => { g.fillStyle = '#5a1c28'; g.fillRect(0, 0, w, h); g.strokeStyle = 'rgba(217,164,65,.55)'; g.lineWidth = 3; for (let i = -8; i < 16; i++) { g.beginPath(); g.moveTo(i * 64, 0); g.lineTo(i * 64 + 512, 512); g.stroke(); g.beginPath(); g.moveTo(i * 64, 512); g.lineTo(i * 64 + 512, 0); g.stroke(); } g.fillStyle = 'rgba(217,164,65,.5)'; for (let y = 0; y < 8; y++) for (let x = 0; x < 8; x++) { g.beginPath(); g.arc(x * 64 + 32, y * 64 + 32, 5, 0, 7); g.fill(); } grain(g, w, h, 12); }, [5, 2.3]);
    lvFloor(k, carpet, 0.95);
    railFront(k, LINKS[2].cx); railSides(k);
    const felt = mat(0x215740, { roughness: 0.91 }), mahog = mat(0x693b26, { roughness: 0.53 }), gold = mat(0xd9a441, { metalness: 0.65, roughness: 0.33 });
    const leather = mat(0x572735, { roughness: 0.71 }), dark = mat(0x262128, { roughness: 0.75 });
    const group = (name, x, y, z, parent = G) => {
      const part = new T.Group();
      part.name = name; part.position.set(x, y, z); parent.add(part);
      return part;
    };
    const turning = (profile, segments) => new T.LatheGeometry(profile.map(p => new T.Vector2(...p)), segments);
    const tile = (texture, w, h, x, y, z, parent) => {
      const m = new T.MeshStandardMaterial({ map: texture, roughness: 0.87 });
      return add(new T.PlaneGeometry(w, h).rotateX(-Math.PI / 2), m, x, y, z, { parent, cast: false });
    };
    const chipMat = vcol({ roughness: 0.55 });
    const stackGeometry = (color, count, r) => {
      // As bordas alternadas são faces da própria pilha, sem cilindros ocultos entre fichas.
      const sides=16, positions=[],colors=[];
      const body=new T.Color(color), seam=body.clone().multiplyScalar(0.48), ivory=new T.Color(0xe4d1ab);
      const point=(i,radius,y)=>[Math.sin(i*Math.PI*2/sides)*radius,y,Math.cos(i*Math.PI*2/sides)*radius];
      const triangle=(a,b,c,tint)=>{
        positions.push(...a,...b,...c);
        for(let i=0;i<3;i++)colors.push(tint.r,tint.g,tint.b);
      };
      const quad=(a,b,c,d,tint)=>{
        triangle(a,b,c,tint);triangle(a,c,d,tint);
      };
      for(let i=0;i<count;i++)for(let s=0;s<sides;s++){
        const low=i*0.0065, mid=low+0.0011, high=low+0.0065;
        const a=point(s,r,mid),b=point(s+1,r,mid);
        quad(point(s,r*0.91,low),point(s+1,r*0.91,low),b,a,seam);
        quad(a,b,point(s+1,r*0.91,high),point(s,r*0.91,high),(s+i)%4===0?ivory:body);
      }
      const y=count*0.0065;
      for(let s=0;s<sides;s++){
        const outer=point(s,r*0.91,y),next=point(s+1,r*0.91,y);
        const inner=point(s,r*0.67,y),innerNext=point(s+1,r*0.67,y);
        quad(inner,outer,next,innerNext,(s+count-1)%4===0?ivory:body);
        triangle([0,y,0],inner,innerNext,body);
        triangle([0,0,0],point(s+1,r*0.91,0),point(s,r*0.91,0),body);
      }
      const geo=new T.BufferGeometry();
      geo.setAttribute('position',new T.Float32BufferAttribute(positions,3));
      geo.setAttribute('color',new T.Float32BufferAttribute(colors,3));
      geo.computeVertexNormals();
      return geo;
    };
    // roulette table in the middle (mission: rigging it makes the wheel spin on its own)
    {
      const x = 0, z = -41.6;
      const table = group('Mesa de roleta da Cobertura', x, 0, z);
      const trim = { parent: table, cast: false };
      add(MIRA_BEVELED_PANEL(T, 3.37, 0.097, 1.665, 0.035), mahog, 0, 0.852, 0, { parent: table });
      add(MIRA_BEVELED_PANEL(T, 3.32, 0.042, 1.633, 0.012), leather, 0, 0.92, 0, trim);
      add(MIRA_BEVELED_PANEL(T, 3.14, 0.022, 1.462, 0.008), felt, 0, 0.945, 0, trim);
      const post = turning([[0,0],[0.104,0],[0.113,0.022],[0.082,0.054],[0.063,0.18],[0.055,0.64],
        [0.102,0.728],[0.111,0.788],[0,0.788]], 10);
      for (const side of [-1, 1]) {
        for (const end of [-1, 1]) {
          add(post, mahog, side * 1.478, 0, end * 0.67, trim);
          cyl(0.085, 0.101, 0.04, gold, side * 1.478, 0.043, end * 0.67, trim, 10);
        }
        box(3.14, 0.014, 0.018, gold, 0, 0.835, side * 0.833, trim);
      }
      const order = [0,32,15,19,4,21,2,25,17,34,6,27,13,36,11,30,8,23,10,5,24,16,33,1,20,14,31,9,22,18,29,7,28,12,35,3,26];
      const redNumbers = new Set([1,3,5,7,9,12,14,16,18,19,21,23,25,27,30,32,34,36]);
      const numberColor = n => n === 0 ? '#2b694d' : redNumbers.has(n) ? '#9d273c' : '#211e28';
      const grid = canvasTex(512, 256, (c, w, h) => {
        c.fillStyle = '#24533d'; c.fillRect(0, 0, w, h);
        c.strokeStyle = '#e2ce98'; c.lineWidth = 2; c.textAlign = 'center'; c.textBaseline = 'middle';
        c.font = 'bold 15px Georgia';
        for (let column = 0; column < 12; column++) for (let row = 0; row < 3; row++) {
          const n = column * 3 + (3 - row), left = 37 + column * 38, top = 38 + row * 42;
          c.fillStyle = numberColor(n); c.fillRect(left, top, 38, 42); c.strokeRect(left, top, 38, 42);
          c.fillStyle = '#f4e5c9'; c.fillText(String(n), left + 19, top + 21);
        }
        c.strokeRect(9, 38, 28, 126); c.fillText('0', 23, 101);
        c.font = 'bold 17px Georgia';
        ['1ª DÚZIA','2ª DÚZIA','3ª DÚZIA'].forEach((name, i) => {
          c.strokeRect(37 + i * 152, 164, 152, 43); c.fillText(name, 113 + i * 152, 186);
        });
        c.fillText('RULETA', w / 2, 228);
      });
      tile(grid, 1.94, 0.998, 0.544, 0.966, 0, table).name = 'Feltro numerado da roleta';
      const bowl = group('Bacia fixa da roleta', -1, 0.964, 0, table);
      const rim = turning([[0,0],[0.534,0],[0.615,0.025],[0.642,0.055],[0.641,0.101],[0.626,0.124],
        [0.595,0.125],[0.573,0.11],[0.558,0.055],[0.427,0.018],[0,0.014]], 48);
      add(rim, mahog, 0, 0, 0, { parent: bowl });
      add(turning([[0.557,0.057],[0.591,0.112],[0.607,0.119],[0.615,0.114],[0.580,0.077],[0.563,0.057]],
        48), gold, 0, 0, 0, { parent: bowl, cast: false });
      var wheel = group('Rotor da roleta', -1, 0.97, 0, table);
      const dial = { parent: wheel, cast: false };
      add(turning([[0,0],[0.465,0],[0.518,0.022],[0.547,0.058],[0.545,0.074],
        [0.509,0.076],[0.435,0.039],[0.291,0.038],[0,0.059]], 48), dark, 0, 0.013, 0, dial);
      const pockets = [], step = Math.PI * 2 / order.length;
      order.forEach((n, i) => {
        const a = i * step;
        const cell = new T.RingGeometry(0.363, 0.512, 2, 1, a - step / 2 + 0.014, step - 0.028)
          .rotateX(-Math.PI / 2);
        const pos = cell.attributes.position;
        for (let j = 0; j < pos.count; j++) pos.setY(j, 0.058 + (Math.hypot(pos.getX(j), pos.getZ(j)) - 0.36) * 0.24);
        cell.computeVertexNormals();
        pockets.push([cell, Number.parseInt(numberColor(n).slice(1), 16)]);
        const split = a + step / 2, r = 0.405;
        pockets.push([new T.BoxGeometry(0.125, 0.018, 0.007).rotateY(split)
          .translate(Math.cos(split) * r, 0.077, -Math.sin(split) * r), 0xc2a369]);
      });
      add(mergeGeos(pockets), vcol({ roughness: 0.54 }), 0, 0, 0, dial).name = 'Trinta e sete casas';
      const dialNumbers = canvasTex(512, 512, (c, w, h) => {
        c.font = 'bold 15px Georgia'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillStyle = '#f2e0b3';
        order.forEach((n, i) => {
          const a = i * step;
          c.save(); c.translate(w / 2 + Math.cos(a) * 231, h / 2 - Math.sin(a) * 231);
          c.rotate(-a + Math.PI / 2); c.fillText(String(n), 0, 0); c.restore();
        });
      });
      add(new T.PlaneGeometry(1.08, 1.08).rotateX(-Math.PI / 2),
        new T.MeshStandardMaterial({ map: dialNumbers, transparent: true, depthWrite: false, roughness: 0.69 }),
        0, 0.101, 0, dial);
      add(turning([[0,0],[0.061,0],[0.068,0.016],[0.055,0.041],[0.022,0.071],[0.023,0.136],
        [0.041,0.153],[0.04,0.171],[0,0.192]], 16), gold, 0, 0.051, 0, dial);
      for (const a of [0, Math.PI / 2]) box(0.319, 0.015, 0.018, gold, 0, 0.204, 0, { ...dial, ry: a });
      H.rBall = add(new T.SphereGeometry(0.028, 12, 8), mat(0xf4ead5, { roughness: 0.31 }), 0.437, 0.104, 0, dial);
      col(x - 1.8, z - 0.95, x + 1.8, z + 0.95, k); blob(x, z, 4.0, 2.4, 0.4, G);
      const betting = group('Fichas da roleta', 0, 0, 0, table);
      for (let i = 0; i < 9; i++) {
        const geo = stackGeometry([0xd29f48,0xa83248,0x3d6594][i % 3], 3 + i % 3 * 3, 0.049);
        H.rChips.push(add(geo, chipMat, 0.2 + (i % 4) * 0.30, 0.966, -0.45 + Math.floor(i / 4) * 0.30,
          { parent: betting, cast: false }));
      }
      for (const [sx, sz] of [[-1.3, 1.5], [0, 1.5], [1.3, 1.5], [2.5, 0.4], [2.5, -0.6]]) addSlot(x + sx, z + sz, x, z, 'talk', -1, k);
      plight(x, LVY(k) + 2.6, z, 0xffd090, 1.6, 8); pool(x, z, 3.0, 0xffc27a, 0.25, LVY(k) + 0.022);
      const chandelier = group('Lustre da roleta', 0, 2.23, 0, table);
      const mount = { parent: chandelier, cast: false };
      add(new T.TorusGeometry(0.555, 0.027, 6, 28).rotateX(Math.PI / 2), gold, 0, 0, 0, mount);
      add(new T.TorusGeometry(0.546, 0.010, 5, 28).rotateX(Math.PI / 2), gold, 0, -0.047, 0, mount);
      cyl(0.017, 0.023, 0.67, gold, 0, 1.02, 0, mount, 7);
      const suspensions = [], cups = [];
      for (let i = 0; i < 8; i++) {
        const a = i * Math.PI / 4, dx = Math.cos(a) * 0.555, dz = Math.sin(a) * 0.555;
        if (i % 2 === 0) {
          const wire = new T.CatmullRomCurve3([new T.Vector3(dx,0,dz),new T.Vector3(dx * 0.56,0.28,dz * 0.56),
            new T.Vector3(0,0.70,0)]);
          suspensions.push([new T.TubeGeometry(wire, 7, 0.007, 4), 0xb89960]);
        }
        cups.push([turning([[0,0],[0.055,0],[0.06,0.021],[0.049,0.037],[0,0.037]], 8).translate(dx,0.029,dz), 0xba9860]);
        const lens = add(new T.SphereGeometry(0.037, 8, 6), glow(0xffd8a0, 4), dx, 0.088, dz, mount);
        FLAMES.push(lens); H.chand.push(lens);
      }
      add(mergeGeos([...suspensions, ...cups]), vcol({ roughness: 0.43, metalness: 0.59 }), 0, 0, 0, mount);
    }
    // Pôquer com apoios, cartas distribuídas e fichas perto de cada cadeira.
    const pokerInlay = canvasTex(384, 384, (c, w, h) => {
      const mid = w / 2;
      c.translate(mid, h / 2);
      c.strokeStyle = '#c9aa6c'; c.lineWidth = 2;
      for (const r of [112, 171, 175]) {
        c.beginPath(); c.arc(0, 0, r, 0, Math.PI * 2); c.stroke();
      }
      c.fillStyle = '#c9aa6c'; c.textAlign = 'center'; c.font = 'bold 19px Georgia';
      c.fillText('PÔQUER', 0, 5);
      for (let i = 0; i < 4; i++) {
        c.save(); c.rotate(i * Math.PI / 2 + 0.4 - Math.PI / 2);
        c.strokeRect(-22, 116, 44, 24); c.restore();
      }
    });
    const deck = canvasTex(256, 128, (c, w, h) => {
      const cards = [['A','♠'],['Q','♥'],['9','♣'],['K','♦'],['7','♥'],['J','♣'],['A','♦'],['6','♠']];
      c.fillStyle = '#f8eddb'; c.fillRect(0, 0, w, h);
      cards.forEach(([rank, suit], i) => {
        const x = i % 4 * 64, y = Math.floor(i / 4) * 64;
        c.fillStyle = suit === '♦' || suit === '♥' ? '#912239' : '#282431';
        c.textAlign = 'left'; c.font = 'bold 12px Georgia'; c.fillText(rank, x + 6, y + 15);
        c.textAlign = 'center'; c.font = 'bold 29px Georgia'; c.fillText(suit, x + 32, y + 43);
        c.strokeStyle = '#d7c6a8';c.strokeRect(x + 2, y + 2, 60, 60);
      });
    });
    const playingCard = mat(0xffffff).clone();
    playingCard.map = deck; playingCard.roughness = 0.85;
    const cardsGeo = Array.from({ length: 8 }, (_, i) => {
      const geo = new T.PlaneGeometry(0.075, 0.108).rotateX(-Math.PI / 2), uv = geo.attributes.uv;
      for (let j = 0; j < uv.count; j++) uv.setXY(j,
        (i % 4 + 0.025 + uv.getX(j) * 0.95) / 4, (1 - Math.floor(i / 4) + 0.025 + uv.getY(j) * 0.95) / 2);
      return geo;
    });
    const seatBase = MIRA_BEVELED_PANEL(T, 0.435, 0.075, 0.459, 0.022);
    const backPad = MIRA_BEVELED_PANEL(T, 0.437, 0.399, 0.082, 0.031);
    const brassCup = turning([[0,0],[0.052,0],[0.055,0.012],[0.053,0.025],[0.042,0.025],[0.040,0.009],[0,0.009]], 14);
    const pokerStacks = [0xc29446, 0xa93142, 0x292637].map((c, i) => stackGeometry(c, 3 + i, 0.036));
    for (const [tableIndex, [x, z]] of [[-8.4, -40.4], [8.4, -40.8]].entries()) {
      const table = group(tableIndex ? 'Mesa de pôquer leste' : 'Mesa de pôquer oeste', x, 0, z);
      const fitting = { parent: table, cast: false };
      add(turning([[0,0],[0.52,0],[0.53,0.023],[0.45,0.071],[0.193,0.092],[0.17,0.139],
        [0.129,0.38],[0.15,0.657],[0.22,0.704],[0.24,0.759],[0,0.759]], 24), mahog, 0, 0, 0, { parent: table });
      add(turning([[0,0],[0.938,0],[0.992,0.024],[1.009,0.061],[1.008,0.089],[0.966,0.117],
        [0.903,0.117],[0.873,0.094],[0,0.092]], 36), leather, 0, 0.758, 0, { parent: table });
      add(turning([[0.959,0.021],[1.001,0.023],[1.005,0.034],[0.978,0.038]], 36), gold, 0, 0.758, 0, fitting);
      cyl(0.901, 0.906, 0.016, felt, 0, 0.858, 0, fitting, 36);
      add(new T.CircleGeometry(0.891, 36).rotateX(-Math.PI / 2),
        new T.MeshStandardMaterial({ map: pokerInlay, transparent: true, depthWrite: false, roughness: 0.94 }),
        0, 0.867, 0, fitting);
      for (let i = 0; i < 4; i++) {
        const a = i * Math.PI / 2 + 0.4, dx = Math.cos(a), dz = Math.sin(a);
        const cx = x + dx * 1.45, cz = z + dz * 1.45;
        const chair = group('Cadeira estofada do pôquer', cx-x, 0, cz-z, table);
        chair.rotation.y = Math.atan2(x-cx, z-cz);
        H.pokerChairs.push(chair);
        const fix = { parent: chair, cast: false };
        add(seatBase, leather, 0, 0.462, 0, { parent: chair });
        const pad = add(backPad, leather, 0, 0.74, -0.238, { parent: chair });
        pad.rotation.x = 0.11;
        for (const s of [-1, 1]) {
          const brace = new T.CatmullRomCurve3([new T.Vector3(s*0.182,0.029,-0.205),
            new T.Vector3(s*0.18,0.462,-0.162),new T.Vector3(s*0.189,0.918,-0.252)]);
          add(new T.TubeGeometry(brace, 8, 0.015, 6), gold, 0, 0, 0, fix);
          const leg = cyl(0.018,0.014,0.423,gold,s*0.182,0.224,0.18,fix,7);
          leg.rotation.z = -s * 0.08;
          box(0.023,0.023,0.363,gold,s*0.183,0.155,-0.004,fix);
          box(0.017,0.255,0.012,dark,s*0.142,0.74,-0.196,fix).rotation.x = 0.106;
        }
        addSlot(cx + Math.sin(chair.rotation.y) * 0.12, cz + Math.cos(chair.rotation.y) * 0.12, x, z, 'cards', -1, k);
        add(brassCup, gold, dx*0.819-dz*0.13, 0.864, dz*0.819+dx*0.13, fitting);
        for (let j = 0; j < 2; j++) {
          const s = j ? 0.031 : -0.03;
          const card = add(cardsGeo[(tableIndex + i * 2 + j) % cardsGeo.length],playingCard,
            dx*0.594-dz*s,0.874+j*0.0017,dz*0.594+dx*s,{ ...fitting, ry: -a+j*0.17 });
          if (j === 0) H.pokerCards.push(card);
        }
        for (let j = 0; j < pokerStacks.length; j++) {
          const s = (j - 1) * 0.083;
          add(pokerStacks[j],chipMat,dx*0.395-dz*s,0.866,dz*0.395+dx*s,fitting);
        }
      }
      colR(x, z, 1.05, k); blob(x, z, 3.4, 3.4, 0.35, G); pool(x, z, 2.4, 0xffc27a, 0.22, LVY(k) + 0.022);
    }
    // Gabinetes dos caça-níqueis com rolos curvos e alavancas articuladas.
    const cabinetProfile = new T.Shape();
    cabinetProfile.moveTo(0.306,0.041); cabinetProfile.lineTo(0.306,1.806);
    cabinetProfile.quadraticCurveTo(0.299,1.886,0.218,1.892);
    cabinetProfile.lineTo(-0.199,1.892); cabinetProfile.quadraticCurveTo(-0.282,1.878,-0.281,1.794);
    cabinetProfile.lineTo(-0.269,1.205); cabinetProfile.lineTo(-0.317,1.08);
    cabinetProfile.lineTo(-0.317,0.883); cabinetProfile.lineTo(-0.258,0.833);
    cabinetProfile.lineTo(-0.237,0.069); cabinetProfile.closePath();
    const cabinetBody = new T.ExtrudeGeometry(cabinetProfile,{depth:0.722,bevelEnabled:true,
      bevelThickness:0.018,bevelSize:0.016,bevelSegments:1,curveSegments:5})
      .translate(0,0,-0.361).rotateY(Math.PI / 2);
    const reelShape = new T.CylinderGeometry(0.168,0.168,0.125,13,1,true,-0.59,1.18).rotateZ(Math.PI/2);
    const reelUV = reelShape.attributes.uv;
    for(let i=0;i<reelUV.count;i++){
      const u=reelUV.getX(i),v=reelUV.getY(i); reelUV.setXY(i,1-v,u);
    }
    const reelSymbols = [
      ['7','#ac263b'],['♦','#354e8b'],['★','#a36527'],['♣','#2b6046'],['BAR','#5c386e'],
    ].map(([label,tint]) => {
      const tex = canvasTex(96,128,(c,w,h)=>{
        c.fillStyle='#f3e7cf';c.fillRect(0,0,w,h);
        c.fillStyle='#d6ba91';c.fillRect(0,0,w,13);c.fillRect(0,h-13,w,13);
        c.strokeStyle=tint;c.lineWidth=2;c.strokeRect(4,16,w-8,h-32);
        c.fillStyle=tint;c.textAlign='center';c.textBaseline='middle';c.font=label==='BAR'?'bold 26px Georgia':'bold 47px Georgia';
        c.fillText(label,w/2,h/2+2);
      });
      return new T.MeshStandardMaterial({ map:tex,color:0xffffff,roughness:0.68,emissive:0x332a22,emissiveIntensity:0.25 });
    });
    const slotPlaque = canvasTex(256,72,(c,w,h)=>{
      c.fillStyle='#221b26';c.fillRect(0,0,w,h);
      c.strokeStyle='#d6ad64';c.lineWidth=3;c.strokeRect(5,5,w-10,h-10);
      c.fillStyle='#e9c77f';c.textAlign='center';c.font='bold 37px Georgia';c.fillText('FORTUNA',w/2,48);
    });
    const panelMetal = mat(0x807075,{roughness:0.47,metalness:0.54});
    for (let i = 0; i < 5; i++) {
      const x = -7.2 + i * 1.3, z = F - 12.9;
      const machine = group('Caça-níquel ' + (i + 1), x, 0, z), fit = { parent: machine, cast: false };
      const finish = mat([0x892e48,0x324b7e,0xac7133,0x2e5b51,0x634676][i],{roughness:0.33,metalness:0.26});
      add(cabinetBody,finish,0,0,0,{ parent: machine });
      add(MIRA_BEVELED_PANEL(T,0.866,0.067,0.652,0.016),dark,0,0.047,0,fit);
      for(const s of [-1,1]){
        box(0.018,1.512,0.028,gold,s*0.343,0.976,0.264,fit);
        box(0.019,0.163,0.079,panelMetal,s*0.342,1.077,0.297,fit);
      }
      add(MIRA_BEVELED_PANEL(T,0.625,0.224,0.042,0.024),gold,0,1.729,0.276,fit);
      const plate = add(new T.PlaneGeometry(0.574,0.18),new T.MeshBasicMaterial({map:slotPlaque}),0,1.729,0.299,fit);
      plate.name='Placa Fortuna';
      const visor = group('Visor com três rolos',0,1.368,0,machine);
      const windowFit={ parent:visor,cast:false };
      add(MIRA_BEVELED_PANEL(T,0.632,0.337,0.049,0.016),dark,0,0,0.283,windowFit);
      const rim = [
        [new T.BoxGeometry(0.62,0.032,0.018).translate(0,0.146,0.313),0xcbad74],
        [new T.BoxGeometry(0.62,0.032,0.018).translate(0,-0.146,0.313),0xcbad74],
        [new T.BoxGeometry(0.03,0.265,0.018).translate(-0.292,0,0.313),0xcbad74],
        [new T.BoxGeometry(0.03,0.265,0.018).translate(0.292,0,0.313),0xcbad74],
      ];
      add(mergeGeos(rim),vcol({roughness:0.44,metalness:0.58}),0,0,0,windowFit);
      const indicator = add(MIRA_BEVELED_PANEL(T,0.548,0.246,0.012,0.004),
        glow(i%2?0xe3b977:0x90b9e9,1.32),0,0,0.312,windowFit);
      indicator.name='Luz do visor';
      H.slotWin.push(indicator);
      for (let j = 0; j < 3; j++) {
        const reel=add(reelShape,reelSymbols[(i+j*2)%reelSymbols.length],-0.17+j*0.17,0,0.179,windowFit);
        reel.name='Rolo com símbolo';
        H.slotReel.push(reel);
      }
      const ledge = add(MIRA_BEVELED_PANEL(T,0.63,0.108,0.172,0.022),panelMetal,0,1.063,0.296,fit);
      ledge.rotation.x=0.21;
      const buttons = [0xb64045,0xc6a45f,0x527a86];
      for(let j=0;j<buttons.length;j++) cyl(0.024,0.023,0.014,mat(buttons[j],{roughness:0.34}),
        -0.14+j*0.13,1.125,0.337,fit,10);
      const payout=group('Bandeja de moedas',0,0,0,machine), tray={parent:payout,cast:false};
      box(0.521,0.112,0.02,dark,0,0.883,0.321,tray);
      add(MIRA_BEVELED_PANEL(T,0.526,0.022,0.156,0.012),panelMetal,0,0.923,0.34,tray);
      box(0.518,0.056,0.02,gold,0,0.942,0.409,tray);
      for (const s of [-1,1]) box(0.023,0.044,0.095,panelMetal,s*0.257,0.942,0.358,tray);
      const socket=cyl(0.064,0.074,0.064,gold,0.393,1.21,0.131,fit,14);socket.rotation.z=Math.PI/2;
      const lever = group('Alavanca articulada',0.437,1.213,0.132,machine);
      H.slotLever.push(lever);
      const grip = {parent:lever,cast:false};
      const rod = cyl(0.014,0.022,0.353,chrome,0.019,0.173,0,grip,10);rod.rotation.z=-0.105;
      add(new T.SphereGeometry(0.054,13,8),mat(0xb33846,{roughness:0.32}),0.038,0.347,0,grip);
      addSlot(x, z + 0.95, x, z, 'slot', -1, k);
    }
    col(-7.7, F - 13.3, -1.5, F - 12.5, k);
    // Caixa com grade vazada e visor luminoso da missão.
    {
      const x = 13.3, z = -40.5, cg = group('Caixa do cassino',x,0,z);
      cg.rotation.y=-Math.PI/2;
      const fit={parent:cg,cast:false};
      add(MIRA_BEVELED_PANEL(T,2.55,0.99,0.684,0.036),mahog,0,0.522,0,{parent:cg});
      add(MIRA_BEVELED_PANEL(T,2.78,0.055,0.784,0.012),marble,0,1.076,0,{parent:cg});
      box(2.581,0.045,0.692,dark,0,0.047,0,fit);
      for (const u of [-0.824,0,0.824]) {
        add(MIRA_BEVELED_PANEL(T,0.722,0.562,0.034,0.038),leather,u,0.55,0.346,fit);
        box(0.671,0.013,0.012,gold,u,0.802,0.366,fit);
      }
      for (const s of [-1,1]) {
        add(MIRA_BEVELED_PANEL(T,0.105,1.452,0.13,0.016),mahog,s*1.244,1.83,-0.042,{parent:cg});
        box(0.116,0.081,0.147,gold,s*1.244,2.366,-0.042,fit);
      }
      const grille = group('Grade do caixa',0,0,0,cg), metalwork={parent:grille,cast:false};
      const bars=[];
      for (let i=-5;i<=5;i++) {
        const u=i*0.209, bottom=Math.abs(i)<2?1.47:1.122;
        bars.push([new T.CylinderGeometry(0.010,0.012,2.247-bottom,7).translate(u,(2.247+bottom)/2,0.012),0xc8a46c]);
        bars.push([new T.SphereGeometry(0.021,8,5).scale(0.79,1.3,0.79).translate(u,bottom+0.032,0.012),0xc8a46c]);
      }
      add(mergeGeos(bars),vcol({roughness:0.45,metalness:0.58}),0,0,0,metalwork);
      box(2.403,0.063,0.063,gold,0,2.255,0.012,metalwork);
      const arch=new T.TubeGeometry(new T.CatmullRomCurve3([
        new T.Vector3(-0.453,1.13,0.027),new T.Vector3(-0.419,1.327,0.027),
        new T.Vector3(-0.251,1.459,0.027),new T.Vector3(0,1.489,0.027),
        new T.Vector3(0.251,1.459,0.027),new T.Vector3(0.419,1.327,0.027),
        new T.Vector3(0.453,1.13,0.027)]),18,0.018,6);
      add(arch,gold,0,0,0,metalwork);
      add(MIRA_BEVELED_PANEL(T,2.674,0.437,0.327,0.046),mahog,0,2.491,-0.04,fit);
      add(MIRA_BEVELED_PANEL(T,2.718,0.045,0.359,0.016),gold,0,2.719,-0.04,fit);
      const sign = canvasTex(256,96,(c,w,h)=>{
        c.fillStyle='#28202b';c.fillRect(0,0,w,h);c.strokeStyle='#debb73';c.lineWidth=3;c.strokeRect(5,5,w-10,h-10);
        c.fillStyle='#ead096';c.font='bold 41px Georgia';c.textAlign='center';c.fillText('CAIXA',w/2,60);
      });
      H.cashSign = add(new T.PlaneGeometry(1.63,0.321),new T.MeshBasicMaterial({map:sign,toneMapped:false}),0,2.494,0.127,fit);
      const lensHousing=cyl(0.105,0.108,0.046,gold,1.052,2.491,0.128,fit,16);lensHousing.rotation.x=Math.PI/2;
      var cashLamp = add(new T.SphereGeometry(0.078,14,8).scale(1,1,0.46),glow(0x40ff80,3),1.052,2.491,0.159,fit);
      cashLamp.name='Sinal luminoso do caixa';
      const till=group('Caixa registradora',0.43,1.117,-0.223,cg), theTill={parent:till,cast:false};
      add(MIRA_BEVELED_PANEL(T,0.368,0.134,0.229,0.015),dark,0,0.072,0,theTill);
      add(MIRA_BEVELED_PANEL(T,0.319,0.052,0.17,0.009),panelMetal,0,0.149,-0.027,theTill).rotation.x=0.12;
      box(0.157,0.012,0.01,gold,0,0.055,0.121,theTill);
      const keys=[];
      for(let row=0;row<2;row++)for(let column=0;column<6;column++)
        keys.push([new T.BoxGeometry(0.022,0.011,0.018).translate(-0.106+column*0.042,0.18,-0.039+row*0.025),
          column===5?0xae3751:0xd7be8d]);
      add(mergeGeos(keys),vcol({roughness:0.72}),0,0,0,theTill);
      const reserves=group('Fichas do caixa',0,0,0,cg);
      for(let i=0;i<6;i++){
        const geo=stackGeometry([0xd29f48,0xa83248,0x3d6594][i%3],3+3*(i%3),0.047);
        H.cashChips.push(add(geo,chipMat,-0.81+i*0.29,1.115,0.15,{parent:reserves,cast:false}));
      }
      col(x - 0.4, z - 1.4, x + 0.6, z + 1.4, k); pool(x - 1, z, 2.0, 0xffc27a, 0.3, LVY(k) + 0.022);
    }
    // Balcão de uísque e garrafeira, encostados na lateral esquerda.
    {
      const x = -13.4, z0 = -43.2, z1 = -38.4, zc = (z0 + z1) / 2;
      const bar = group('Bar de uísque da Cobertura',x,0,zc), fit={parent:bar,cast:false};
      add(MIRA_BEVELED_PANEL(T,0.73,0.987,4.765,0.035),walnut,0,0.523,0,{parent:bar});
      add(MIRA_BEVELED_PANEL(T,0.90,0.052,4.941,0.012),marble,0,1.078,0,{parent:bar});
      box(0.038,0.069,4.712,mahog,0.368,0.948,0,fit);
      box(0.046,0.049,4.741,dark,0.372,0.082,0,fit);
      box(0.023,0.015,4.692,gold,0.394,0.918,0,fit);
      const flutes=[];
      for(let i=0;i<45;i++){
        const tint=[0x6a4230,0x734633,0x7e4f34,0x865438][i%4];
        flutes.push([new T.CylinderGeometry(0.027,0.027,0.756,6).scale(0.52,1,1.38)
          .translate(0.376,0.512,(i-22)*0.102),tint]);
      }
      add(mergeGeos(flutes),vcol({roughness:0.62}),0,0,0,fit);
      col(x - 0.5, z0, x + 0.5, z1, k);

      const shelf=group('Garrafeira de uísque',-14.55-x,0,0,bar), shelfFit={parent:shelf,cast:false};
      const smoked=mat(0x474049,{roughness:0.23,metalness:0.42});
      box(0.071,2.206,4.797,mahog,-0.179,1.104,0,{parent:shelf});
      box(0.023,1.059,4.417,smoked,-0.133,1.731,0,shelfFit);
      for (const offset of [-2.308,-0.746,0.746,2.308])
        add(MIRA_BEVELED_PANEL(T,0.221,1.171,0.081,0.013),walnut,0.02,1.701,offset,shelfFit);
      const shelves=[1.257,1.749,2.257];
      shelves.forEach(y=>{
        box(0.262,0.047,4.706,walnut,-0.01,y,0,shelfFit);
        box(0.02,0.018,4.653,gold,0.118,y-0.018,0,shelfFit);
      });
      H.wStrip1=box(0.014,0.021,4.62,glow(0xe3b270,1.6),0.123,1.23,0,shelfFit);
      H.wStrip2=box(0.014,0.021,4.62,glow(0xe3b270,1.6),0.123,1.721,0,shelfFit);
      const label=canvasTex(96,80,(c,w,h)=>{
        c.fillStyle='#e4bf89';c.fillRect(0,0,w,h);c.strokeStyle='#814730';c.lineWidth=3;c.strokeRect(5,5,w-10,h-10);
        c.fillStyle='#71432d';c.font='bold 18px Georgia';c.textAlign='center';c.fillText('RESERVA',w/2,35);
        c.font='16px Georgia';c.fillText('12',w/2,61);
      });
      const labelMat=new T.MeshStandardMaterial({map:label,roughness:0.83});
      const spirits=[
        [[0,0],[0.063,0],[0.069,0.022],[0.068,0.214],[0.028,0.267],[0.018,0.289],[0.018,0.336],[0,0.336]],
        [[0,0],[0.055,0],[0.059,0.043],[0.058,0.237],[0.042,0.269],[0.021,0.295],[0.02,0.356],[0,0.356]],
        [[0,0],[0.056,0],[0.062,0.019],[0.076,0.09],[0.057,0.222],[0.026,0.258],[0.021,0.323],[0,0.323]],
      ].map(profile=>turning(profile,12));
      const spiritGlass=[0x9b561f,0x5b4931,0xc18138].map(c=>mat(c,{roughness:0.24,metalness:0.15}));
      const stopper=mat(0x4e3433,{roughness:0.64});
      const bottleSet=group('Garrafas rotuladas',0,0,0,shelf);
      const bottleFit={parent:bottleSet,cast:false};
      for(let row=0;row<2;row++)for(let i=0;i<9;i++){
        const u=-2.034+i*0.504, variant=(i+row)%3, y=shelves[row]+0.026;
        const size=0.87+0.09*((i*3+row*2)%4);
        const bottle=group('Garrafa de uísque',0.02,y,u,bottleSet);bottle.scale.setScalar(size);
        const bottlePart={...bottleFit,parent:bottle};
        add(spirits[variant],spiritGlass[variant],0,0,0,bottlePart);
        const crown=[0.336,0.356,0.323][variant];
        cyl(0.023,0.023,0.024,stopper,0,crown+0.009,0,bottlePart,8);
        add(new T.PlaneGeometry(0.074,0.072).rotateY(Math.PI/2),labelMat,[0.07,0.061,0.075][variant],0.139,0,bottlePart);
      }
      const tasting=group('Copos e decantador de uísque',0,0,0,bar), serve={parent:tasting,cast:false};
      const crystal=mat(0xf0e3ca,{roughness:0.13,metalness:0.07,transparent:true,opacity:0.33,depthWrite:false});
      const whisky=mat(0xb8752d,{roughness:0.26,metalness:0.1});
      const tumbler=turning([[0,0],[0.051,0],[0.057,0.011],[0.058,0.091],[0.056,0.105],
        [0.05,0.105],[0.048,0.023],[0,0.019]],14);
      for(const [px,pz] of [[-0.152,0.02],[-0.065,-0.358],[-0.124,1.60]]){
        add(tumbler,crystal,px,1.105,pz,serve);
        cyl(0.047,0.044,0.026,whisky,px,1.141,pz,serve,12);
      }
      const carafe=turning([[0,0],[0.079,0],[0.089,0.012],[0.091,0.142],[0.076,0.18],[0.029,0.201],
        [0.024,0.267],[0.018,0.267],[0.020,0.201],[0.079,0.151],[0.073,0.024],[0,0.024]],14);
      add(carafe,crystal,-0.161,1.105,-1.249,serve);
      cyl(0.078,0.065,0.097,whisky,-0.161,1.179,-1.249,serve,14);
      add(new T.OctahedronGeometry(0.041).scale(1,0.8,1),crystal,-0.161,1.381,-1.249,serve);
      for (const z of [-42.4, -41.4, -40.4, -39.4]) addSlot(x + 1.1, z, x, z, 'bar', -1, k);
      BAR_ZONES.push({ lv: k, x: x + 1.2, z: zc, r: 2.6, rot: -Math.PI / 2, label: 'Pedir um uísque' });
      plight(x + 0.5, LVY(k) + 1.8, zc, 0xffad5c, 1.6, 7);
    }
    // Tapete, microfone e refletor do palco.
    {
      const x = 12.2, z = -46.6;
      const stage = group('Palco do saxofonista',x,0,z), fit={parent:stage,cast:false};
      const carpet=canvasTex(384,384,(c,w,h)=>{
        c.fillStyle='#621f34';c.fillRect(0,0,w,h);c.translate(w/2,h/2);
        c.strokeStyle='#d2a968';
        for(const [r,width] of [[176,4],[166,1.8],[150,2.4],[73,1.9]]){
          c.lineWidth=width;c.beginPath();c.arc(0,0,r,0,Math.PI*2);c.stroke();
        }
        for(let i=0;i<24;i++){
          c.save();c.rotate(i*Math.PI/12);
          c.beginPath();c.moveTo(0,153);c.lineTo(5,158);c.lineTo(0,163);c.lineTo(-5,158);c.closePath();c.stroke();c.restore();
        }
      });
      add(new T.CircleGeometry(1.5,48).rotateX(-Math.PI/2),new T.MeshStandardMaterial({map:carpet,roughness:0.96}),
        0,0.015,0,fit);
      add(turning([[1.479,0.003],[1.5,0.003],[1.497,0.015],[1.479,0.015]],48),leather,0,0,0,fit);
      const mic=group('Microfone e pedestal',0.5,0,0.4,stage), sound={parent:mic,cast:false};
      const grilleMat=mat(0x69636a,{roughness:0.44,metalness:0.51});
      add(turning([[0,0],[0.153,0],[0.16,0.013],[0.132,0.033],[0.063,0.042],[0.041,0.074],[0,0.074]],15),
        dark,0,0,0,sound);
      cyl(0.019,0.025,0.976,metal,0,0.552,0,sound,8);
      cyl(0.015,0.015,0.336,chrome,0,1.186,0,sound,8);
      cyl(0.025,0.025,0.058,dark,0,1.04,0,sound,10);
      const capsule=group('Cápsula do microfone',-0.037,1.376,0,mic);
      capsule.rotation.z=1.10;
      const tip={parent:capsule,cast:false};
      add(turning([[0,0],[0.021,0],[0.026,0.03],[0.025,0.118],[0.039,0.135],
        [0.039,0.168],[0.03,0.185],[0,0.195]],14),grilleMat,0,0,0,tip);
      for(let i=0;i<4;i++) add(new T.TorusGeometry(0.041-i*0.003,0.0018,4,14).rotateX(Math.PI/2),
        dark,0,0.149+i*0.009,0,tip);
      const wire=new T.TubeGeometry(new T.CatmullRomCurve3([
        new T.Vector3(0.011,0.037,0.012),new T.Vector3(0.145,0.028,0.119),new T.Vector3(0.352,0.022,0.31),
        new T.Vector3(0.238,0.024,0.53),new T.Vector3(-0.091,0.022,0.626),new T.Vector3(-0.244,0.034,0.839)]),
        18,0.007,5);
      add(wire,dark,0,0,0,sound);

      const stand=group('Refletor do palco',1.9,0,-0.9,stage), lamp={parent:stand,cast:false};
      add(turning([[0,0],[0.096,0],[0.105,0.022],[0.077,0.062],[0.041,0.093],[0.035,2.91],[0,2.933]],12),
        metal,0,0,0,{parent:stand});
      const arm=new T.TubeGeometry(new T.CatmullRomCurve3([
        new T.Vector3(0,2.695,0),new T.Vector3(0,2.94,0),new T.Vector3(-0.17,3.028,0.07),
        new T.Vector3(-0.393,3.02,0.147)]),10,0.027,6);
      add(arm,metal,0,0,0,lamp);
      const head=group('Corpo orientado do refletor',-0.435,3.01,0.165,stand);
      const aim=new T.Vector3(-1.62,1.08,0.795).sub(head.position).normalize();
      head.quaternion.setFromUnitVectors(new T.Vector3(0,0,1),aim);
      const optical={parent:head,cast:false};
      add(turning([[0,0],[0.07,0],[0.101,0.025],[0.127,0.131],[0.158,0.214],
        [0.158,0.231],[0.128,0.231],[0.109,0.18],[0,0.149]],18).rotateX(Math.PI/2),
        dark,0,0,0,optical);
      add(new T.TorusGeometry(0.135,0.015,5,18),gold,0,0,0.229,optical);
      H.spotGlow=add(new T.SphereGeometry(0.125,16,8).scale(1,1,0.25),glow(0xfff0c0,4),
        0,0,0.218,optical);
      H.stageLight = plight(x, LVY(k) + 2.4, z, 0xffe0b0, 1.6, 6); pool(x, z, 2.2, 0xffd0a0, 0.35, LVY(k) + 0.022);
      colR(x + 1.9, z - 0.9, 0.1, k);
      for (const [sx, sz] of [[-2.2, 1.2], [-1.0, 2.4], [-2.6, -0.4]]) addSlot(x + sx, z + sz, x, z, 'view', -1, k);
    }
    highTable(-3.6, -37.9, k, 3); highTable(4.4, -37.6, k);
    for (const x of [-9.0, 1.0, 9.2]) addSlot(x, F - 0.75, x, F + 3, 'view', -1, k);
    plant(-14.0, F - 0.9, 'big', { lv: k }); plant(14.0, F - 0.9, 'big', { lv: k }); plant(3.5, F - 12.9, 'big', { lv: k });
    lantern(-6.5, F - 0.5, 1, k); lantern(6.5, F - 0.5, 1, k); lantern(14.3, -44.8, 1, k);
    for (const [a, b] of [[[-14.5, F - 0.3], [14.5, F - 0.3]], [[-14.5, F - 7], [14.5, F - 7]]]) bulbs(G, a, b, 3.1);
    plight(0, LVY(k) + 2.5, -46, 0xff6a6a, 1.0, 9);
  }

  // ============================================================ level 4: helipad, sculpture gallery, giant chess
  {
    const k = 4, G = LG[k], F = front(k), g = { parent: G };
    const concrete=canvasTex(1024,467,(c,w,h)=>{
      c.fillStyle='#64676c';c.fillRect(0,0,w,h);
      const random=mulberry32(55);
      for(let i=0;i<3600;i++){
        const shade=58+random()*64;
        c.fillStyle=`rgba(${shade},${shade},${shade+5},${0.13+random()*0.31})`;
        c.fillRect(random()*w,random()*h,2+random()*4,1+random()*3);
      }
      c.strokeStyle='rgba(39,37,40,.57)';c.lineWidth=2;
      for(let i=1;i<8;i++){
        const px=i*w/8;c.beginPath();c.moveTo(px,0);c.lineTo(px,h);c.stroke();
      }
      c.beginPath();c.moveTo(0,h/2);c.lineTo(w,h/2);c.stroke();
      const cx=(8+14.8)/29.6*w,cy=(-55.9-(F-13.5))/13.5*h,rx=4.6/29.6*w,ry=4.6/13.5*h;
      c.strokeStyle='#e9cf79';
      for(const [scale,line] of [[1,9],[0.92,2.5]]){
        c.lineWidth=line;c.beginPath();c.ellipse(cx,cy,rx*scale,ry*scale,0,0,Math.PI*2);c.stroke();
      }
      c.fillStyle='#f4de87';c.font='bold 128px Arial';c.textAlign='center';c.textBaseline='middle';c.fillText('H',cx,cy+5);
      c.strokeStyle='rgba(40,38,41,.32)';c.lineWidth=2;
      for(let i=0;i<19;i++){
        const side=i%2===0?-1:1,px=cx+side*(22+random()*18),py=cy+(random()-0.5)*95;
        c.beginPath();c.moveTo(px,py);c.lineTo(px+side*(5+random()*10),py+1+random()*3);c.stroke();
      }
    });
    lvFloor(k,concrete,0.9).name='Piso e sinalização do heliponto';
    railFront(k, LINKS[3].cx); railSides(k);
    // Helicóptero civil com cabine aberta por dentro, patins e rotores independentes.
    {
      const x=8.0,z=-56.3;
      const component=(name,px,py,pz,parent)=>{
        const object=new T.Group();
        object.name=name;object.position.set(px,py,pz);parent.add(object);
        return object;
      };
      var heli=component('Helicóptero da Cobertura',x,0,z,G);
      const body=mat(0x274363,{roughness:0.29,metalness:0.36,envMapIntensity:0.67});
      const trim=mat(0x728e9a,{roughness:0.32,metalness:0.44});
      const fairing=mat(0x152333,{roughness:0.42,metalness:0.29});
      const stripe=mat(0xcda55c,{roughness:0.37,metalness:0.22});
      const cabinGlass=new T.MeshStandardMaterial({color:0xa9d6df,roughness:0.16,metalness:0.11,
        transparent:true,opacity:0.28,side:T.DoubleSide,depthWrite:false,envMapIntensity:0.61});
      const detail={parent:heli,cast:false};
      const sectionPoint=([z,width,waist,bottom,top],a,spread=1)=>{
        const c=Math.cos(a);
        return [width*Math.sin(a)*spread,waist+c*(c>=0?top-waist:waist-bottom),z];
      };
      const loft=(sections,from,to,segments,spread=1)=>{
        const vertices=[],faces=[];
        for(const section of sections)for(let i=0;i<=segments;i++)
          vertices.push(...sectionPoint(section,from+(to-from)*i/segments,spread));
        const row=segments+1;
        for(let r=0;r<sections.length-1;r++)for(let s=0;s<segments;s++){
          const a=r*row+s;faces.push(a,a+row,a+1,a+1,a+row,a+row+1);
        }
        const geo=new T.BufferGeometry();
        geo.setAttribute('position',new T.Float32BufferAttribute(vertices,3));
        geo.setIndex(faces);geo.computeVertexNormals();
        return geo;
      };
      const pipe=(points,radius,parent=heli,material=trim,segments=10)=>add(new T.TubeGeometry(
        new T.CatmullRomCurve3(points.map(p=>new T.Vector3(...p))),segments,radius,6),
        material,0,0,0,{parent,cast:false});
      const skin=[
        [-1.65,0.098,0.925,0.78,1.087],[-1.44,0.322,0.956,0.575,1.438],[-1.03,0.515,0.995,0.462,1.59],
        [-0.49,0.605,0.985,0.444,1.592],[0.48,0.608,0.977,0.443,1.582],
        [1.18,0.564,0.921,0.486,1.525],[1.57,0.468,0.835,0.541,1.362],
        [1.94,0.312,0.762,0.599,1.078],[2.16,0.042,0.742,0.706,0.802],[2.17,0,0.742,0.742,0.742],
      ];
      const alpha=Math.PI/2;
      add(loft(skin,alpha,3*alpha,16),body,0,0,0,{parent:heli}).name='Fuselagem inferior';
      add(loft(skin.slice(0,4),-alpha,alpha,16),body,0,0,0,{parent:heli});
      add(loft(skin.slice(3,6),-0.88,0.88,10),body,0,0,0,{parent:heli}).name='Teto da cabine';
      for(const side of [-1,1]){
        const angular=side<0?[-alpha,-0.88]:[0.88,alpha];
        if(side<0)add(loft(skin.slice(3,6),...angular,6),cabinGlass,0,0,0,detail);
        const windshield=add(loft(skin.slice(5),side<0?-alpha:0,side<0?0:alpha,9),cabinGlass,0,0,0,detail);
        windshield.name=side<0?'Para-brisa esquerdo':'Para-brisa direito';
        const band=side<0?[-1.822,-1.742]:[1.742,1.822];
        add(loft(skin.slice(1,9),...band,2,1.012),stripe,0,0,0,detail);
        pipe(skin.slice(3,6).map(section=>sectionPoint(section,side*0.88)),0.019,heli,trim,8);
        pipe(skin.slice(3,9).map(section=>sectionPoint(section,side*alpha)),0.014,heli,trim,14);
      }
      pipe(skin.slice(5,9).map(section=>sectionPoint(section,0)),0.018,heli,trim,12);
      for(const i of [3,5]){
        const points=Array.from({length:11},(_,j)=>sectionPoint(skin[i],-alpha+j*Math.PI/10));
        pipe(points,0.019,heli,trim,14);
      }

      const deck=component('Interior da cabine',0,0,0,heli), cabin={parent:deck,cast:false};
      const upholstery=mat(0x745947,{roughness:0.72});
      const cushions=mat(0x9e8066,{roughness:0.8});
      const floorOutline=new T.Shape(),floorCorners=[
        [-0.381,-0.867],[0.381,-0.867],[0.443,-0.325],[0.437,0.858],
        [0.379,1.433],[-0.379,1.433],[-0.437,0.858],[-0.443,-0.325],
      ];
      floorCorners.forEach(([width,length],i)=>{
        if(i===0)floorOutline.moveTo(width,-length);else floorOutline.lineTo(width,-length);
      });
      floorOutline.closePath();
      const cabinFloor=new T.ExtrudeGeometry(floorOutline,{depth:0.032,bevelEnabled:false}).rotateX(-Math.PI/2);
      add(cabinFloor,fairing,0,0.685,0,cabin);
      box(0.862,0.659,0.048,fairing,0,1.035,-0.71,cabin);
      for(const side of [-1,1]){
        const px=side*0.235;
        box(0.249,0.095,0.275,fairing,px,0.769,0.812,cabin);
        add(MIRA_BEVELED_PANEL(T,0.295,0.072,0.336,0.029),upholstery,px,0.871,0.8,cabin);
        add(MIRA_BEVELED_PANEL(T,0.277,0.302,0.089,0.024),cushions,px,1.032,0.626,cabin).rotation.x=-0.14;
        box(0.028,0.217,0.016,fairing,px+side*0.049,1.041,0.683,cabin).rotation.x=-0.14;
        box(0.047,0.037,0.016,trim,px+side*0.049,0.959,0.692,cabin);
        pipe([[px,0.755,1.05],[px,0.865,1.076],[px,0.978,1.035]],0.009,deck,trim,5);
      }
      add(MIRA_BEVELED_PANEL(T,0.76,0.087,0.382,0.023),upholstery,0,0.864,-0.207,cabin);
      add(MIRA_BEVELED_PANEL(T,0.759,0.265,0.091,0.019),cushions,0,1.003,-0.409,cabin).rotation.x=-0.13;
      const dash=add(MIRA_BEVELED_PANEL(T,0.77,0.14,0.207,0.036),fairing,0,1.008,1.391,cabin);
      dash.rotation.x=-0.25;
      for(let i=0;i<6;i++){
        const screen=new T.Mesh(new T.CircleGeometry(i===2?0.028:0.018,10),glow(i%2?0x79d5ce:0xc6dadb,0.72));
        screen.position.set((i-2.5)*0.093,0.024,-0.107);screen.rotation.y=Math.PI;dash.add(screen);
      }
      const door=H.heliDoor=component('Porta articulada do helicóptero',0.587,1.107,-0.447,heli);
      const doorFit={parent:door,cast:false};
      const edge=(low,high,from,to)=>{
        const p=(y,z)=>[0.021-Math.max(0,y+0.121)*0.41,y,z];
        const geometry=new T.BufferGeometry();
        geometry.setAttribute('position',new T.Float32BufferAttribute([...p(low,from),...p(high,from),...p(low,to),...p(high,to)],3));
        geometry.setIndex([0,1,2,2,1,3]);geometry.computeVertexNormals();return geometry;
      };
      add(edge(-0.207,-0.018,0.012,1.595),body,0,0,0,doorFit);
      add(edge(-0.028,0.297,0.067,1.51),cabinGlass,0,0,0,doorFit);
      add(edge(0.286,0.337,0.008,1.593),body,0,0,0,doorFit);
      for(const point of [0.023,1.568])
        pipe([[0.021,-0.203,point],[-0.007,-0.007,point],[-0.166,0.326,point]],0.023,door,body,6);
      box(0.034,0.021,0.151,trim,0.019,-0.046,1.246,doorFit);
      box(0.03,0.053,0.049,trim,0.002,0.022,0.057,doorFit);

      const tail=component('Cone e empenagem da cauda',0,0,0,heli), aft={parent:tail,cast:false};
      const boom=loft([[-4.09,0.058,1.37,1.305,1.445],[-3.46,0.095,1.29,1.17,1.404],
        [-2.58,0.139,1.17,0.991,1.336],[-1.38,0.217,1.074,0.781,1.384]],-Math.PI,Math.PI,14);
      add(boom,body,0,0,0,{parent:tail});
      const profile=new T.Shape();
      profile.moveTo(-0.49,0.0);profile.lineTo(0.31,0.0);profile.lineTo(-0.075,0.846);
      profile.quadraticCurveTo(-0.155,0.936,-0.241,0.849);profile.closePath();
      const fin=new T.ExtrudeGeometry(profile,{depth:0.068,bevelEnabled:true,bevelSize:0.013,bevelThickness:0.013,
        bevelSegments:1,curveSegments:5}).translate(0,0,-0.034).rotateY(-Math.PI/2);
      add(fin,body,0,1.323,-3.653,aft);
      add(MIRA_BEVELED_PANEL(T,0.98,0.049,0.292,0.022),trim,0,1.294,-3.164,aft);
      cyl(0.086,0.093,0.144,fairing,0.081,1.824,-3.902,aft,12).rotation.z=Math.PI/2;
      var tailRotor=component('Rotor de cauda',0.162,1.824,-3.902,tail);
      const spinners={parent:tailRotor,cast:false};
      cyl(0.054,0.06,0.081,trim,0,0,0,spinners,11).rotation.z=Math.PI/2;
      const tailBlade=new T.BoxGeometry(0.025,0.34,0.064).translate(0,0.228,0);
      const tailBlades=[];
      for(let i=0;i<3;i++){
        const angle=i*2*Math.PI/3;
        tailBlades.push([tailBlade.clone().rotateX(angle),0x2c343e]);
        tailBlades.push([new T.BoxGeometry(0.026,0.067,0.065).translate(0,0.381,0).rotateX(angle),0xd6af65]);
      }
      add(mergeGeos(tailBlades),vcol({roughness:0.63}),0.018,0,0,spinners);
      var heliLight=add(new T.SphereGeometry(0.043,10,7),glow(0xff3030,3.8),0,2.201,-3.826,aft);
      for(const side of [-1,1]){
        const nav=glow(side>0?0x40ff80:0xff3030,2.9);
        add(new T.SphereGeometry(0.039,8,6),nav,side*0.544,0.858,1.343,detail);
      }

      const landing=component('Patins e travessas',0,0,0,heli), gear={parent:landing,cast:false};
      for(const side of [-1,1]){
        const px=0.558*side;
        pipe([[px,0.073,-1.17],[px,0.045,-0.93],[px,0.045,1.39],[px,0.081,1.69],[px,0.23,1.876]],
          0.032,landing,trim,22).position.y=0.0125;
        pipe([[side*0.415,0.67,-0.859],[side*0.446,0.297,-0.836],[px,0.073,-0.782]],0.025,landing,fairing,8);
        pipe([[side*0.43,0.647,0.943],[side*0.486,0.271,0.883],[px,0.074,0.856]],0.026,landing,fairing,8);
        for(const dz of [-0.781,0.854])box(0.077,0.024,0.116,fairing,px,0.075,dz,gear);
        const footplate=box(0.085,0.019,0.258,trim,px+side*0.005,0.10,0.782,gear);
        footplate.name=side<0?'Degrau esquerdo':'Degrau direito';
      }
      add(MIRA_BEVELED_PANEL(T,0.49,0.179,0.75,0.051),fairing,0,1.622,-0.065,detail);
      for(const side of [-1,1]){
        for(let i=0;i<5;i++)box(0.028,0.037,0.056,trim,side*0.246,1.63,-0.289+i*0.095,detail);
        cyl(0.037,0.044,0.123,trim,side*0.192,1.589,-0.576,detail,9).rotation.x=Math.PI/2;
      }
      cyl(0.039,0.05,0.283,trim,0,1.755,0.155,detail,12);
      var rotor=component('Rotor principal de quatro pás',0,1.901,0.155,heli);
      const main={parent:rotor,cast:false};
      cyl(0.127,0.136,0.064,trim,0,0,0,main,14);
      add(new T.SphereGeometry(0.132,14,6,0,Math.PI*2,0,Math.PI/2).scale(1,0.5,1),fairing,0,0.026,0,main);
      const blank=new T.Shape();
      blank.moveTo(-0.033,0.15);blank.lineTo(0.041,0.15);blank.lineTo(0.083,0.44);
      blank.lineTo(0.059,2.094);blank.quadraticCurveTo(0.053,2.169,0.016,2.21);
      blank.lineTo(-0.10,2.171);blank.lineTo(-0.089,0.47);blank.closePath();
      const blade=new T.ExtrudeGeometry(blank,{depth:0.019,bevelEnabled:false,curveSegments:4})
        .translate(0,0,-0.0095).rotateX(Math.PI/2);
      const bladePieces=[];
      for(let i=0;i<4;i++){
        const a=i*Math.PI/2;
        bladePieces.push([blade.clone().rotateY(a),0x242f39]);
        bladePieces.push([new T.BoxGeometry(0.144,0.02,0.079).translate(-0.018,0,2.031).rotateY(a),0xd9ad60]);
        bladePieces.push([new T.BoxGeometry(0.083,0.041,0.248).translate(0,0,0.219).rotateY(a),0x9eabb3]);
      }
      add(mergeGeos(bladePieces),vcol({roughness:0.53,metalness:0.24}),0,0,0,main);
      col(x - 0.9, z - 4.2, x + 0.9, z + 2.4, k); blob(0, 0, 3.0, 7.0, 0.45, heli).position.y = 0.014;
      const perimeter=component('Balizas circulares do heliponto',x,0,z+0.4,G), beaconBases=[];
      const beaconLens=new T.SphereGeometry(0.042,8,5).scale(1,0.54,1);
      for(let i=0;i<12;i++){
        const a=i*Math.PI/6,dx=Math.cos(a)*4.6,dz=Math.sin(a)*4.6;
        beaconBases.push([new T.CylinderGeometry(0.067,0.086,0.045,9).translate(dx,0.032,dz),0xa49b79]);
        const lens=add(beaconLens,glow(i%2?0x43bc7e:0xf6dfa6,2.3),dx,0.062,dz,{parent:perimeter,cast:false});
        FLAMES.push(lens);
      }
      add(mergeGeos(beaconBases),vcol({roughness:0.65}),0,0,0,{parent:perimeter,cast:false});

      const wind=component('Mastro e biruta do heliponto',13.9,0,F-12.9,G), windFit={parent:wind,cast:false};
      const mount=new T.LatheGeometry([[0,0],[0.117,0],[0.129,0.016],[0.104,0.044],[0.052,0.061],
        [0.034,0.12],[0.022,2.59],[0,2.61]].map(p=>new T.Vector2(...p)),12);
      add(mount,trim,0,0,0,windFit);
      const shackle=component('Articulação da biruta',0,2.55,0,wind);
      pipe([[0,0.023,0],[-0.137,0.023,0],[-0.208,0,0]],0.017,shackle,trim,6);
      add(new T.TorusGeometry(0.175,0.011,5,14).rotateY(Math.PI/2),trim,-0.233,0,0,{parent:shackle,cast:false});
      const cloth=new T.BufferGeometry(),values=[],colors=[],tris=[],arcs=12,rows=10;
      for(let u=0;u<=rows;u++)for(let s=0;s<=arcs;s++){
        values.push(0,0,0);
        const shade=u<2||u>=4&&u<6||u>=8?1:0.52;
        colors.push(shade,shade,shade);
      }
      for(let u=0;u<rows;u++)for(let s=0;s<arcs;s++){
        const a=u*(arcs+1)+s;
        tris.push(a,a+1,a+arcs+1,a+1,a+arcs+2,a+arcs+1);
      }
      cloth.setAttribute('position',new T.Float32BufferAttribute(values,3));
      cloth.setAttribute('color',new T.Float32BufferAttribute(colors,3));cloth.setIndex(tris);
      H.windsock=add(cloth,mat(0xef7637,{vertexColors:true,side:T.DoubleSide,roughness:0.91}),0,0,0,{parent:shackle,cast:false});
      H.windsock.name='Tecido da biruta';
      const fabric=cloth.attributes.position;
      updateHelipadCloth=t=>{
        shackle.rotation.y=0.14*Math.sin(t*0.71)+0.1*Math.sin(t*1.65);
        for(let u=0;u<=rows;u++){
          const f=u/rows,bend=f*f*(0.041*Math.sin(t*2.4-f*4.1)-0.19);
          const sway=f*f*0.073*Math.sin(t*3.7-f*5.6),radius=0.171-f*0.112;
          for(let s=0;s<=arcs;s++){
            const a=s*Math.PI*2/arcs;
            const r=radius*(1+f*0.11*Math.sin(a*3+t*3.9-f*6.2));
            fabric.setXYZ(u*(arcs+1)+s,-0.235-0.98*f,bend+Math.cos(a)*r,sway+Math.sin(a)*r);
          }
        }
        fabric.needsUpdate=true;cloth.computeVertexNormals();
      };
      updateHelipadCloth(0);cloth.computeBoundingSphere();cloth.boundingSphere.radius+=0.15;

      const maintenance=component('Equipamento de manutenção do heliponto',0,0,0,G);
      const canBody=MIRA_BEVELED_PANEL(T,0.337,0.447,0.191,0.028);
      const canDetails=[[canBody,0xece8df]];
      for(const side of [-1,1]){
        for(const a of [-0.47,0.47])canDetails.push([new T.BoxGeometry(0.037,0.289,0.016).rotateZ(a)
          .translate(0,-0.025,side*0.096),0xaf9da3]);
        canDetails.push([new T.BoxGeometry(0.021,0.332,0.017).translate(side*0.144,-0.003,0.097),0xcec2c3]);
      }
      const gripPath=new T.CatmullRomCurve3([new T.Vector3(-0.124,0.21,0),new T.Vector3(-0.115,0.291,0),
        new T.Vector3(-0.06,0.325,0),new T.Vector3(0.071,0.311,0),new T.Vector3(0.078,0.219,0)]);
      canDetails.push([new T.TubeGeometry(gripPath,7,0.017,6),0xdbd0cb]);
      canDetails.push([new T.CylinderGeometry(0.036,0.044,0.055,10).rotateZ(-0.24).translate(0.124,0.231,0),0x9d9296]);
      canDetails.push([new T.CylinderGeometry(0.042,0.042,0.027,10).rotateZ(-0.24).translate(0.128,0.264,0),0xbbb2ab]);
      const canGeometry=mergeGeos(canDetails);
      for(const dx of [0,0.45]){
        const can=add(canGeometry,mat(0xa72e39,{roughness:0.58,metalness:0.22,vertexColors:true}),
          -6.9+dx,0.251,-61.5,{parent:maintenance});
        can.name='Galão metálico com alça';H.jerry.push(can);
      }
      const toolBox=[
        [MIRA_BEVELED_PANEL(T,0.984,0.456,0.488,0.022).translate(0,0.225,0),0x3d5a6b],
        [MIRA_BEVELED_PANEL(T,1.012,0.036,0.514,0.013).translate(0,0.483,0),0x536f82],
        [new T.BoxGeometry(0.865,0.364,0.024).translate(0,0.225,0.244),0x232936],
        [new T.BoxGeometry(0.588,0.027,0.036).translate(0,0.575,0),0xb6bdc0],
      ];
      for(const side of [-1,1]){
        toolBox.push([new T.BoxGeometry(0.048,0.089,0.045).translate(side*0.27,0.535,0),0xb6bdc0]);
        for(const dz of [-1,1])toolBox.push([new T.BoxGeometry(0.092,0.028,0.101).translate(side*0.408,0.023,dz*0.177),0x272b34]);
      }
      for(let r=0;r<3;r++){
        const y=0.109+r*0.116;
        toolBox.push([MIRA_BEVELED_PANEL(T,0.83,0.103,0.031,0.009).translate(0,y,0.254),0x557481]);
        toolBox.push([new T.BoxGeometry(0.231,0.021,0.055).translate(0,y+0.012,0.286),0xc7bdae]);
      }
      H.toolChest=add(mergeGeos(toolBox),vcol({roughness:0.53,metalness:0.29}),-8.1,0,-61.5,{parent:maintenance});
      H.toolChest.name='Caixa de ferramentas com gavetas';
      col(-8.7,-61.9,-6.2,-61.1,k);
    }
    // Galeria aberta com quatro esculturas e cavalete de pintura.
    {
      const gallery=new T.Group();gallery.name='Galeria das quatro esculturas';G.add(gallery);
      const baseStone=mat(0xc4bdaf,{roughness:0.71});
      const ledgeStone=mat(0xddd2ba,{roughness:0.45});
      const slate=mat(0x40363d,{roughness:0.66});
      const plinth=(name,x,z,geo,material,height=1.1,pivot=0)=>{
        const post=new T.Group();post.name='Pedestal de '+name;post.position.set(x,0,z);gallery.add(post);
        const fit={parent:post,cast:false};
        add(MIRA_BEVELED_PANEL(T,0.73,height-0.063,0.728,0.026),baseStone,0,height*0.49,0,{parent:post});
        add(MIRA_BEVELED_PANEL(T,0.79,0.061,0.792,0.013),slate,0,0.047,0,fit);
        add(MIRA_BEVELED_PANEL(T,0.807,0.049,0.803,0.013),ledgeStone,0,height-0.031,0,fit);
        box(0.67,0.013,0.019,brass,0,height-0.066,0.395,fit);
        const plaque=canvasTex(256,64,(c,w,h)=>{
          c.fillStyle='#33292f';c.fillRect(0,0,w,h);c.strokeStyle='#a88b63';c.lineWidth=3;c.strokeRect(4,4,w-8,h-8);
          c.fillStyle='#e8c894';c.font='bold 25px Georgia';c.textAlign='center';c.fillText(name.toUpperCase(),w/2,41,w-24);
        });
        add(new T.PlaneGeometry(0.392,0.096),new T.MeshStandardMaterial({map:plaque,roughness:0.78}),
          0,0.775*height,0.367,fit);
        const art=add(geo,material,0,height+pivot,0,{parent:post});art.name='Escultura '+name;
        colR(x,z,0.5,k);
        const casing=new T.LatheGeometry([[0,0],[0.08,0],[0.116,0.099],[0.119,0.159],[0.094,0.159],[0.09,0.112],[0,0.065]]
          .map(p=>new T.Vector2(...p)),12).rotateX(Math.PI);
        const support=new T.CatmullRomCurve3([[0,height,-0.317],[0,2.94,-0.316],
          [0,3.29,-0.21],[0,3.342,0.17]].map(p=>new T.Vector3(...p)));
        add(new T.TubeGeometry(support,12,0.019,5),metal,0,0,0,fit);
        add(casing,metal,0,3.346,0.17,fit);
        const lens=add(new T.CircleGeometry(0.088,12).rotateX(Math.PI/2),glow(0xffe2a3,2.9),0,3.191,0.17,fit);
        H.plinthLights.push(lens);
        pool(x,z,1.6,0xffedc0,0.29,LVY(k)+0.022);
        return art;
      };
      // Seção retangular em torno da curva, com espessura nas duas faces da fita.
      const ribbon=(sample,sections,width,thickness,closed=false)=>{
        const vertices=[],faces=[];
        for(let i=0;i<=sections;i++){
          const u=i/sections,p=sample(u),before=closed?u-0.002:Math.max(0,u-0.002),after=closed?u+0.002:Math.min(1,u+0.002);
          const tangent=sample(after).sub(sample(before)).normalize();
          const radial=new T.Vector3(p.x,0,p.z).normalize();
          const normal=new T.Vector3().crossVectors(tangent,radial).normalize();
          const span=new T.Vector3().crossVectors(normal,tangent).normalize();
          for(const [s,v] of [[-1,-1],[1,-1],[1,1],[-1,1]]){
            const edge=p.clone().addScaledVector(span,width*s).addScaledVector(normal,thickness*v);
            vertices.push(edge.x,edge.y,edge.z);
          }
        }
        for(let i=0;i<sections;i++)for(let j=0;j<4;j++){
          const a=i*4+j,b=i*4+(j+1)%4,c=a+4,d=b+4;
          faces.push(a,b,c,b,d,c);
        }
        if(!closed){const end=sections*4;faces.push(0,2,1,0,3,2,end,end+1,end+2,end,end+2,end+3);}
        const mesh=new T.BufferGeometry();
        mesh.setAttribute('position',new T.Float32BufferAttribute(vertices,3));mesh.setIndex(faces);mesh.computeVertexNormals();
        return mesh;
      };
      const glazed=mat(0xa84053,{roughness:0.25,metalness:0.23,side:T.DoubleSide});
      const loop=ribbon(u=>{
        const t=u*Math.PI*2,r=0.244+0.104*Math.cos(3*t);
        return new T.Vector3(r*Math.cos(2*t),0.408+0.319*Math.sin(3*t),r*Math.sin(2*t));
      },72,0.054,0.023,true);
      loop.computeBoundingBox();loop.translate(0,-loop.boundingBox.min.y,0);
      H.sc0=plinth('Nó rubro',-13.2,-52.6,loop,glazed);
      var goldSc=mat(0xc7a257,{metalness:0.77,roughness:0.29,envMapIntensity:0.89,side:T.DoubleSide}),
        blackSc=mat(0x18212b,{metalness:0.53,roughness:0.36,side:T.DoubleSide});
      const fused=[];
      for(const side of [0,Math.PI]){
        const goldRibbon=ribbon(u=>{
          const a=side-0.57+u*5.3,r=0.185+0.085*Math.sin(u*Math.PI);
          return new T.Vector3(Math.sin(a)*r,0.036+u*0.918,Math.cos(a)*r);
        },38,0.075,0.018);
        fused.push([goldRibbon,0xffffff]);
      }
      fused.push([new T.CylinderGeometry(0.248,0.255,0.063,18).translate(0,0.0315,0),0xffffff]);
      var sculpture=plinth('Fitas sobrepostas',-9.6,-53.8,mergeGeos(fused),goldSc);
      const tide=ribbon(u=>{
        const a=u*Math.PI*2,r=0.328+0.037*Math.cos(a*3);
        return new T.Vector3(Math.cos(a)*r,Math.sin(a)*0.343,Math.sin(a*2)*0.109+0.024);
      },52,0.054,0.034,true);
      H.sc2=plinth('Maré azul',-6,-52.6,tide,mat(0x426d9e,{roughness:0.32,metalness:0.35,side:T.DoubleSide}),1.1,0.384);
      const tower=[];
      for(let i=0;i<8;i++){
        const facet=MIRA_BEVELED_PANEL(T,0.456-i*0.027,0.148,0.439-i*0.023,0.033).rotateY(i*0.24);
        facet.translate(0,0.08+i*0.139,0);tower.push([facet,i%2?0xd8bf9e:0xe8d7b9]);
      }
      plinth('Coluna em espiral',-13.2,-59.4,mergeGeos(tower),vcol({roughness:0.55}),0.8);

      const ex=-11.45,ez=-56.5,easel=new T.Group();
      easel.name='Cavalete da pintora';easel.position.set(ex,0,ez);easel.rotation.y=-0.6;G.add(easel);
      const fit={parent:easel,cast:false};
      const wood=mat(0x8d623e,{roughness:0.69});
      const legBetween=(a,b,r)=>{
        const p=new T.Vector3(...a),q=new T.Vector3(...b),mid=p.clone().lerp(q,0.5);
        const beam=box(r,p.distanceTo(q),r,wood,mid.x,mid.y,mid.z,fit);
        beam.quaternion.setFromUnitVectors(new T.Vector3(0,1,0),q.sub(p).normalize());
        return beam;
      };
      for(const s of [-1,1]){
        legBetween([s*0.338,0.023,0.147],[s*0.082,1.771,-0.066],0.044);
        box(0.065,0.029,0.067,slate,s*0.34,0.023,0.149,fit);
      }
      legBetween([0,0.023,-0.453],[0,1.715,-0.079],0.046);
      legBetween([0,0.834,-0.296],[0,0.872,0.125],0.023);
      box(0.175,0.046,0.052,brass,0,1.706,-0.063,fit);
      add(MIRA_BEVELED_PANEL(T,0.733,0.043,0.126,0.011),wood,0,0.907,0.145,fit).name='Apoio do cavalete';
      box(0.731,0.021,0.027,walnut,0,0.937,0.201,fit);
      const frame=new T.Group();frame.name='Tela da cidade';frame.position.set(0,1.188,0.16);frame.rotation.x=-0.1;easel.add(frame);
      const frameFit={parent:frame,cast:false};
      add(MIRA_BEVELED_PANEL(T,0.668,0.514,0.028,0.011),wood,0,0,0,frameFit);
      box(0.025,0.477,0.017,walnut,-0.285,0,-0.018,frameFit);
      box(0.025,0.477,0.017,walnut,0.285,0,-0.018,frameFit);
      const art=canvasTex(512,384,(c,w,h)=>{
        const sky=c.createLinearGradient(0,0,0,h);
        sky.addColorStop(0,'#172d50');sky.addColorStop(0.58,'#995966');sky.addColorStop(1,'#edaf73');
        c.fillStyle=sky;c.fillRect(0,0,w,h);
        c.fillStyle='#f3d79e';c.beginPath();c.arc(377,106,38,0,Math.PI*2);c.fill();
        const random=mulberry32(51);
        for(let row=0;row<3;row++)for(let i=0;i<13;i++){
          const x=i*46-(row%2)*21,y=158+row*43+random()*65,width=29+random()*25;
          c.fillStyle=['#57465b','#373b52','#222d43'][row];c.fillRect(x,y,width,h-y);
          c.fillStyle=['#d39378','#e2b88a','#e9bc78'][row];
          for(let py=y+13;py<h;py+=15)for(let px=x+6;px<x+width-4;px+=9)
            if(random()>0.5)c.fillRect(px,py,3.5,4.8);
        }
        c.fillStyle='#dfc7a3';c.beginPath();c.moveTo(374,h);c.lineTo(440,294);c.lineTo(453,309);c.lineTo(w,276);
        c.lineTo(w,h);c.closePath();c.fill();
        c.strokeStyle='rgba(243,227,194,.29)';c.lineWidth=2;
        for(let i=0;i<23;i++){const y=random()*h;c.beginPath();c.moveTo(0,y);c.lineTo(w,y-2);c.stroke();}
      });
      H.canvas=add(new T.PlaneGeometry(0.642,0.488),new T.MeshStandardMaterial({map:art,roughness:0.92}),
        0,0,0.017,frameFit);
      const palette=add(new T.CylinderGeometry(0.104,0.103,0.012,14).scale(1.27,1,0.74),
        wood,-0.176,0.94,0.156,fit);
      for(let i=0;i<5;i++)add(new T.SphereGeometry(0.012,7,4).scale(1,0.41,0.83),
        mat([0xa24050,0xe4bb76,0xf0dcc0,0x475f76,0x5c435b][i],{roughness:0.61}),
        Math.sin(i*1.2)*0.063,0.009,Math.cos(i*1.2)*0.047,{parent:palette,cast:false});
      colR(ex, ez, 0.35, k);
      for (const [sx, sz] of [[-11.4, -51.2], [-7.6, -51.4], [-5.0, -54.4], [-11.5, -61.2]]) addSlot(sx, sz, sx < -10 ? -13.2 : -6.0, sz < -58 ? -59.4 : -52.6, 'view', -1, k);
    }
    // Tabuleiro gigante com casas incrustadas e peças torneadas.
    {
      const x=0.4,z=-57;
      const board=new T.Group();board.name='Xadrez gigante da Cobertura';board.position.set(x,0,z);G.add(board);
      const fit={parent:board,cast:false};
      const tiles=canvasTex(768,768,(c,w,h)=>{
        const m=32,cell=(w-m*2)/8,random=mulberry32(97);
        c.fillStyle='#634635';c.fillRect(0,0,w,h);
        for(let j=0;j<8;j++)for(let i=0;i<8;i++){
          const dark=(i+j)%2!==0,px=m+i*cell,py=m+j*cell;
          const tone=dark?23:224,shift=(random()-0.5)*12;
          const shades=dark?[tone+shift,tone+8+shift,tone+16+shift]:[tone+shift,tone-12+shift,tone-30+shift];
          c.fillStyle=`rgb(${shades.join(',')})`;c.fillRect(px,py,cell,cell);
          c.strokeStyle=dark?'rgba(132,165,172,.17)':'rgba(129,91,63,.17)';c.lineWidth=1.4;
          for(let s=0;s<9;s++){
            const y=py+random()*cell,dx=random()*52;
            c.beginPath();c.moveTo(px+5,y);c.quadraticCurveTo(px+dx,y-4,px+cell-5,y-2);c.stroke();
          }
          c.strokeStyle='rgba(15,19,22,.24)';c.strokeRect(px,py,cell,cell);
        }
        c.strokeStyle='#caa36a';c.lineWidth=2;c.strokeRect(12,12,w-24,h-24);c.strokeRect(m-3,m-3,w-2*m+6,h-2*m+6);
        c.fillStyle='#e7c888';c.textAlign='center';c.textBaseline='middle';c.font='bold 15px Georgia';
        for(let i=0;i<8;i++){
          c.fillText('ABCDEFGH'[i],m+(i+0.5)*cell,h-19);
          c.fillText(String(8-i),19,m+(i+0.5)*cell);
        }
      });
      const base=add(MIRA_BEVELED_PANEL(T,3.56,0.019,3.56,0.012),walnut,0,0.0125,0,fit);
      base.userData.noCol=true;
      const painted=new T.MeshStandardMaterial({map:tiles,roughness:0.7});
      const top=add(new T.BoxGeometry(3.49,0.018,3.49),[walnut,walnut,painted,walnut,walnut,walnut],0,0.034,0,fit);
      top.name='Casas do tabuleiro';
      const ivory=mat(0xe9dac1,{roughness:0.48,metalness:0.09});
      const ebony=mat(0x172536,{roughness:0.43,metalness:0.14});
      const profiles={
        pawn:[[0.112,0.15],[0.081,0.186],[0.047,0.312],[0.049,0.345],[0.072,0.363],[0.073,0.395],[0.041,0.411],[0,0.415]],
        rook:[[0.114,0.147],[0.088,0.193],[0.073,0.463],[0.098,0.505],[0.126,0.526],[0.129,0.58],
          [0.09,0.58],[0.087,0.526],[0,0.526]],
        king:[[0.118,0.149],[0.084,0.21],[0.064,0.57],[0.093,0.603],[0.113,0.645],[0.103,0.687],
          [0.077,0.712],[0.061,0.733],[0.066,0.773],[0,0.774]],
        queen:[[0.112,0.147],[0.078,0.202],[0.063,0.499],[0.092,0.546],[0.105,0.587],[0.084,0.611],
          [0.092,0.645],[0.113,0.677],[0.087,0.684],[0.068,0.652],[0,0.647]],
      };
      const sculpt=(points,rings=18)=>new T.LatheGeometry(points.map(p=>new T.Vector2(...p)),rings);
      const bodies={};
      for(const [kind,suffix] of Object.entries(profiles))bodies[kind]=sculpt([
        [0,0],[0.141,0],[0.16,0.026],[0.157,0.054],[0.139,0.072],[0.126,0.098],
        [0.133,0.117],[0.12,0.139],...suffix,
      ]);
      const ball=new T.SphereGeometry(0.085,14,8);
      const crownBead=new T.SphereGeometry(0.019,8,5);
      const crownRay=new T.CylinderGeometry(0.013,0.028,0.113,6);
      const crenel=MIRA_BEVELED_PANEL(T,0.05,0.073,0.051,0.008);
      const cross=new T.Shape();
      for(const [i,p] of [[-0.027,0],[-0.027,0.062],[-0.074,0.062],[-0.074,0.105],[-0.027,0.105],[-0.027,0.155],
        [0.027,0.155],[0.027,0.105],[0.074,0.105],[0.074,0.062],[0.027,0.062],[0.027,0]].entries()){
        if(i===0)cross.moveTo(...p);else cross.lineTo(...p);
      }
      cross.closePath();
      const carvedCross=new T.ExtrudeGeometry(cross,{depth:0.035,bevelEnabled:true,bevelThickness:0.004,
        bevelSize:0.004,bevelSegments:1,curveSegments:1}).translate(0,0,-0.0175);
      const names={pawn:'Peão',rook:'Torre',king:'Rei',queen:'Rainha'};
      const piece=(i,j,kind,white)=>{
        const pg=new T.Group(),look=white?ivory:ebony;
        const feminine=kind==='rook'||kind==='queen';
        const shade=white?'clar':'escur';
        pg.name=names[kind]+' '+shade+(feminine?'a':'o');pg.position.set(-1.4+i*0.4,0.043,-1.4+j*0.4);
        board.add(pg);H.chess.push(pg);
        const form={parent:pg},trim={parent:pg,cast:false};
        add(bodies[kind],look,0,0,0,form);
        if(kind==='pawn')add(ball,look,0,0.467,0,trim);
        if(kind==='king')add(carvedCross,look,0,0.766,0,trim);
        if(kind==='rook')for(let n=0;n<6;n++){
          const a=n*Math.PI/3;
          add(crenel,look,Math.sin(a)*0.103,0.607,Math.cos(a)*0.103,{...trim,ry:a});
        }
        if(kind==='queen'){
          for(let n=0;n<6;n++){
            const a=n*Math.PI/3,ray=add(crownRay,look,Math.sin(a)*0.091,0.705,Math.cos(a)*0.091,trim);
            ray.rotation.set(Math.cos(a)*0.24,0,-Math.sin(a)*0.24);
            add(crownBead,look,Math.sin(a)*0.104,0.766,Math.cos(a)*0.104,trim);
          }
          add(ball,look,0,0.721,0,trim).scale.setScalar(0.46);
        }
      };
      [[0,0,'rook'],[3,0,'king'],[4,1,'queen'],[1,1,'pawn'],[2,2,'pawn'],[6,1,'pawn'],[5,3,'pawn']]
        .forEach(([i,j,kind])=>piece(i,j,kind,true));
      [[7,7,'rook'],[3,7,'king'],[2,5,'queen'],[1,6,'pawn'],[5,6,'pawn'],[6,5,'pawn'],[4,4,'pawn']]
        .forEach(([i,j,kind])=>piece(i,j,kind,false));
      col(x - 1.6, z - 1.6, x + 1.6, z + 1.6, k);
      const cush=mat(0x6a3440,{roughness:0.72});
      for(const sx of [-2.5,2.5]){
        const stool=new T.Group();stool.name='Banco do xadrez';stool.position.set(sx,0,0);board.add(stool);
        add(sculpt([[0,0],[0.204,0],[0.219,0.018],[0.17,0.047],[0.058,0.07],
          [0.04,0.093],[0.03,0.355],[0.086,0.403],[0,0.419]],16),metal,0,0,0,{parent:stool,cast:false});
        add(sculpt([[0,0],[0.228,0],[0.257,0.016],[0.26,0.039],[0.242,0.068],
          [0.204,0.078],[0,0.083]],20),cush,0,0.412,0,{parent:stool});
        addSlot(x+sx,z,x,z,'chess',-1,k);
      }
      pool(x, z, 2.6, 0xfff0c0, 0.2, LVY(k) + 0.022);
    }
    // selfie spots at the front corners (the best view of the city) and a lounge bench
    addSlot(13.3, F - 1.0, 13.3, F + 5, 'selfie', -1, k); addSlot(-13.4, F - 1.0, -13.4, F + 5, 'selfie', -1, k); addSlot(2.6, F - 0.9, 2.6, F + 5, 'selfie', -1, k);
    {
      const bx=-2,bz=F-0.9,bench=new T.Group();
      bench.name='Banco do mirante';bench.position.set(bx,0,bz);G.add(bench);
      const fitting={parent:bench,cast:false},timber=[0x956746,0x77513b,0xa0714b],planks=[];
      for(let i=0;i<5;i++){
        const dz=(i-2)*0.095;
        planks.push([MIRA_BEVELED_PANEL(T,2.365,0.069,0.088,0.013).translate(0,0.452,dz),timber[i%timber.length]]);
        for(const dx of [-0.958,0.958])planks.push([
          new T.CylinderGeometry(0.01,0.011,0.006,6).translate(dx,0.495,dz),0x6c5e56]);
      }
      add(mergeGeos(planks),vcol({roughness:0.65}),0,0,0,{parent:bench});
      for(const dx of [-0.98,0.98]){
        for(const dz of [-0.175,0.175])
          add(MIRA_BEVELED_PANEL(T,0.071,0.416,0.068,0.011),metal,dx,0.219,dz,fitting).rotation.x=Math.sign(dz)*0.07;
        box(0.077,0.042,0.453,metal,dx,0.408,0,fitting);
        box(0.092,0.031,0.461,metal,dx,0.023,0,fitting);
      }
      col(bx-1.2,bz-0.3,bx+1.2,bz+0.3,k);
      for(const dx of [-0.8,0,0.8])addSlot(bx+dx,bz+0.05,bx+dx,bz+5,'sit',-1,k);
    }
    highTable(-2.6, -52.0, k, 3); highTable(3.4, -61.2, k);
    for (const x of [-8.5, 7.5]) addSlot(x, F - 0.75, x, F + 3, 'view', -1, k);
    plant(-14.0, F - 12.9, 'big', { lv: k }); plant(-4.4, F - 12.8, 'big', { lv: k }); plant(3.8, F - 0.9, 'small', { lv: k });
    lantern(-6.0, F - 0.5, 1, k); lantern(10.8, F - 0.5, 1, k); lantern(-14.3, -56.0, 1, k);
    plight(-9.6, LVY(k) + 2.6, -55, 0xfff0c0, 1.3, 9); plight(8, LVY(k) + 2.5, -56, 0xa0d0ff, 0.8, 9);
  }

  // ============================================================ level 5: hot tub, open-air cinema, antenna mast
  {
    const k = 5, G = LG[k], F = front(k), B = F - 13.5;
    const group=(name,x,y,z,parent=G)=>{
      const model=new T.Group();model.name=name;model.position.set(x,y,z);parent.add(model);
      return model;
    };
    const turned=(profile,steps=16)=>new T.LatheGeometry(profile.map(point=>new T.Vector2(...point)),steps);
    const span=(from,to,radius,material,parent,radial=6)=>{
      const a=new T.Vector3(...from),b=new T.Vector3(...to),delta=b.clone().sub(a),mid=a.lerp(b,0.5);
      const bar=cyl(radius,radius,delta.length(),material,mid.x,mid.y,mid.z,{parent,cast:false},radial);
      bar.quaternion.setFromUnitVectors(new T.Vector3(0,1,0),delta.normalize());
      return bar;
    };
    lvFloor(k, deckTex, 0.62);
    railFront(k, LINKS[4].cx); railSides(k);
    const parapet=group('Parapeito do último andar',0,0,B+0.3),wall={parent:parapet,cast:false};
    stoneParapetFace(parapet,31.2);
    const caps=[];
    for(let i=0;i<18;i++){
      const width=31.392/18,dx=(i-8.5)*width;
      caps.push([MIRA_BEVELED_PANEL(T,width-0.016,0.081,0.493,0.023).translate(dx,1.022,0),
        [0xc6b19c,0xd0bda9,0xbca894][i%3]]);
    }
    add(mergeGeos(caps),vcol({roughness:0.78}),0,0,0,wall);
    box(31.17,0.051,0.063,creamDark,0,0.926,0.202,wall);
    col(-15.6,B-0.2,15.6,B+0.55,k);
    // Tina aberta, assentos submersos e superfície com ondulações.
    {
      const x=-8.2,z=-66.8,tub=group('Jacuzzi do topo',x,0,z);
      const fit={parent:tub,cast:false};
      const enamel=mat(0xb8c6bf,{roughness:0.28,metalness:0.08,envMapIntensity:0.59});
      const cushion=mat(0x879e96,{roughness:0.46,metalness:0.04});
      const edge=mat(0x706058,{roughness:0.51,metalness:0.29});
      add(turned([[0,0.034],[1.832,0.034],[1.931,0.061],[1.931,0.13],[1.884,0.148],
        [1.883,0.751],[1.934,0.798],[1.935,0.884],[1.886,0.935],[1.77,0.935],[1.724,0.884],
        [1.703,0.735],[1.664,0.562],[1.505,0.382],[1.398,0.207],[1.245,0.149],[0,0.149]],48),
        enamel,0,0,0,{parent:tub}).name='Casco e borda da jacuzzi';
      const teak=[],slat=new T.BoxGeometry(0.162,0.669,0.029);
      for(let i=0;i<66;i++){
        const alpha=i*Math.PI*2/66;
        teak.push([slat.clone().rotateY(alpha).translate(Math.sin(alpha)*1.894,0.455,Math.cos(alpha)*1.894),
          [0x7b5440,0x8a6147,0x90664d,0x785044,0x997053][i%5]]);
      }
      add(mergeGeos(teak),vcol({roughness:0.72}),0,0,0,fit).name='Réguas de madeira da tina';
      for(const y of [0.12,0.765])
        add(turned([[1.867,0],[1.913,0],[1.924,0.012],[1.922,0.032],[1.893,0.037]],40),edge,0,y,0,fit);
      const bathSeat=group('Assentos e jatos submersos',0,0,0,tub), seatFit={parent:bathSeat,cast:false};
      const seats=[],jets=[];
      for(let i=0;i<5;i++){
        const a=i*2*Math.PI/5+0.3;
        const seat=add(MIRA_BEVELED_PANEL(T,0.76,0.086,0.48,0.11),cushion,
          Math.cos(a)*1.257,0.379,Math.sin(a)*1.257,seatFit);
        seat.rotation.y=Math.PI/2-a;
        const back=add(MIRA_BEVELED_PANEL(T,0.72,0.294,0.10,0.038),cushion,
          Math.cos(a)*1.48,0.533,Math.sin(a)*1.48,seatFit);
        back.rotation.set(-0.19,Math.PI/2-a,0,'YXZ');
        for(const offset of [-0.15,0.14]){
          const theta=a+offset,xp=Math.cos(theta)*1.63,zp=Math.sin(theta)*1.63;
          jets.push([new T.TorusGeometry(0.043,0.009,5,10).rotateY(Math.PI/2-theta)
            .translate(xp,0.657,zp),0x57747d]);
        }
        seats.push([new T.BoxGeometry(0.55,0.222,0.35).rotateY(Math.PI/2-a)
          .translate(Math.cos(a)*1.235,0.257,Math.sin(a)*1.235),0x738e89]);
      }
      add(mergeGeos([...seats,...jets]),vcol({roughness:0.46,metalness:0.19}),0,0,0,seatFit);
      const control=group('Comando da jacuzzi',-0.861,0.936,1.61,tub), controller={parent:control,cast:false};
      control.rotation.y=-0.48;
      add(MIRA_BEVELED_PANEL(T,0.271,0.029,0.122,0.016),edge,0,0.002,0,controller);
      box(0.096,0.005,0.049,glow(0x70bfc3,0.8),-0.058,0.020,0,controller);
      for(const dx of [0.022,0.081])cyl(0.017,0.017,0.005,enamel,dx,0.021,0,controller,9);

      var tubMat=new T.MeshStandardMaterial({color:0x49a8b2,transparent:true,opacity:0.62,roughness:0.17,
        metalness:0.12,envMapIntensity:0.61,emissive:0x29788b,emissiveIntensity:0.39,emissiveMap:causticTex,depthWrite:false});
      const waterGeo=new T.BufferGeometry(),points=[0,0.690,0],uv=[0.5,0.5],triangles=[],radius=1.735,segments=40,rings=5;
      for(let row=1;row<=rings;row++)for(let i=0;i<segments;i++){
        const a=i*2*Math.PI/segments,r=radius*row/rings;
        const px=Math.cos(a)*r,pz=Math.sin(a)*r;
        points.push(px,0.690,pz);uv.push(0.5+px/(2*radius),0.5-pz/(2*radius));
      }
      for(let i=0;i<segments;i++){
        const next=(i+1)%segments;
        triangles.push(0,1+next,1+i);
        for(let row=0;row<rings-1;row++){
          const a=1+row*segments+i,b=1+row*segments+next,c=a+segments,d=b+segments;
          triangles.push(a,b,c,b,d,c);
        }
      }
      waterGeo.setAttribute('position',new T.Float32BufferAttribute(points,3));
      waterGeo.setAttribute('uv',new T.Float32BufferAttribute(uv,2));waterGeo.setIndex(triangles);waterGeo.computeVertexNormals();
      const water=add(waterGeo,tubMat,0,0,0,fit);water.name='Superfície ondulada da jacuzzi';water.renderOrder=2;
      const positions=waterGeo.attributes.position;
      const foam=new T.InstancedMesh(new T.SphereGeometry(0.027,6,3).scale(1,0.31,1),
        new T.MeshBasicMaterial({color:0xc3efed,transparent:true,opacity:0.39,depthWrite:false}),18);
      foam.name='Bolhas na superfície';foam.renderOrder=3;foam.userData.noCol=true;tub.add(foam);
      const bubble=new T.Object3D(),foamLayout=Array.from({length:foam.count},(_,i)=>({
        theta:i*2.399,radius:0.42+0.96*Math.sqrt((i+1)/foam.count),phase:i*0.618,
      }));
      updateTubSurface=t=>{
        for(let i=0;i<positions.count;i++){
          const px=positions.getX(i),pz=positions.getZ(i),r=Math.min(radius,Math.hypot(px,pz));
          positions.setY(i,0.690+(1-r/radius)*(0.012*Math.sin(px*6+pz*3+t*2.3)+0.008*Math.sin(pz*8-px*4-t*1.8)));
        }
        positions.needsUpdate=true;waterGeo.computeVertexNormals();
        foamLayout.forEach((d,i)=>{
          const life=(d.phase+t*0.51)%1,a=d.theta+0.081*Math.sin(t+i);
          bubble.position.set(Math.cos(a)*(d.radius+life*0.078),0.694+0.011*Math.sin(life*Math.PI),
            Math.sin(a)*(d.radius+life*0.078));
          bubble.scale.setScalar(Math.max(0.025,Math.sin(life*Math.PI))*(0.68+0.44*(i%3)/2));
          bubble.updateMatrix();foam.setMatrixAt(i,bubble.matrix);
        });
        foam.instanceMatrix.needsUpdate=true;
      };
      updateTubSurface(0);
      const tl=H.tubLight=new T.PointLight(0x5fe0ff,0.5,6,2);tl.position.set(0,1.0,0);tub.add(tl);
      H.tubPool=pool(x,z,2.2,0x40d0e0,0.08,LVY(k)+0.902);
      const steamMap=canvasTex(64,64,(c,w,h)=>{
        const cloud=c.createRadialGradient(w/2,h/2,0,w/2,h/2,w/2);
        cloud.addColorStop(0,'rgba(255,255,255,.88)');cloud.addColorStop(0.5,'rgba(237,251,255,.39)');
        cloud.addColorStop(1,'rgba(232,250,255,0)');c.fillStyle=cloud;c.fillRect(0,0,w,h);
      });
      for(let i=0;i<7;i++){
        const s=new T.Sprite(new T.SpriteMaterial({map:steamMap,color:0xcfebf4,transparent:true,opacity:0.14,depthWrite:false}));
        s.position.set(Math.cos(i*1.3)*0.87,0.92,Math.sin(i*1.3)*0.87);
        s.userData={bx:s.position.x,bz:s.position.z,ph:i*0.9};s.renderOrder=4;tub.add(s);STEAM.push(s);
      }
      for (let i = 0; i < 5; i++) { const a = i / 5 * Math.PI * 2 + 0.3; addSlot(x + Math.cos(a) * 1.05, z + Math.sin(a) * 1.05, x, z, 'tub', -1, k); }
      colR(x, z, 0.55, k); blob(x, z, 4.4, 4.4, 0.4, G);
      const towels=group('Banco e toalhas da jacuzzi',x+2.3,0,z+0.4), dressing={parent:towels,cast:false};
      add(MIRA_BEVELED_PANEL(T,0.795,0.057,0.487,0.025),walnut,0,0.269,0,{parent:towels});
      for(const dx of [-0.294,0.294]){
        add(MIRA_BEVELED_PANEL(T,0.058,0.242,0.401,0.012),metal,dx,0.124,0,dressing);
        box(0.08,0.022,0.436,edge,dx,0.019,0,dressing);
      }
      const towelGeo=(width,length,height)=>{
        const geometry=new T.BoxGeometry(width,height,length,6,2,6),attr=geometry.attributes.position;
        for(let i=0;i<attr.count;i++){
          const px=attr.getX(i),py=attr.getY(i),pz=attr.getZ(i),nx=px/(width/2),nz=pz/(length/2);
          attr.setXYZ(i,px*(1-0.04*Math.abs(nz)**3),py+0.021*(1-nx*nx)*Math.cos(nz*2.9)+0.006*Math.sin(58*pz),
            pz*(1-0.057*Math.abs(nx)**3));
        }
        geometry.computeVertexNormals();return geometry;
      };
      H.tubTowel1=add(towelGeo(0.52,0.321,0.142),mat(0xd9ac60,{roughness:0.96}),-0.039,0.373,0.003,dressing);
      H.tubTowel1.name='Toalha dourada';
      H.tubTowel2=add(towelGeo(0.448,0.278,0.109),mat(0x4b75a1,{roughness:0.95}),-0.053,0.484,-0.005,dressing);
      H.tubTowel2.name='Toalha azul';H.tubTowel2.rotation.y=0.092;
      for(const [towel,color,width,z] of [[H.tubTowel1,0x9f7447,0.45,0.158],[H.tubTowel2,0x315379,0.387,0.138]])
        for(const y of [-0.024,0.012,0.037])box(width,0.006,0.006,mat(color,{roughness:0.88}),0,y,z,{parent:towel,cast:false});

      const tray=group('Bandeja de drinques da jacuzzi',x-2.3,0,z-0.6),serve={parent:tray,cast:false};
      add(turned([[0,0],[0.203,0],[0.215,0.02],[0.175,0.045],[0.054,0.068],[0.037,0.109],
        [0.031,0.803],[0.076,0.827],[0,0.84]],18),metal,0,0,0,serve);
      add(turned([[0,0],[0.261,0],[0.294,0.015],[0.297,0.043],[0.278,0.045],[0.269,0.019],[0,0.016]],24),
        edge,0,0.833,0,{parent:tray});
      const glassMaterial=new T.MeshStandardMaterial({color:0xe4f1ee,roughness:0.14,metalness:0.11,
        transparent:true,opacity:0.35,depthWrite:false});
      const glassGeo=turned([[0,0],[0.043,0],[0.046,0.012],[0.044,0.104],[0.041,0.151],
        [0.036,0.151],[0.039,0.058],[0.038,0.027],[0,0.019]],14);
      const juice=mat(0xe59759,{roughness:0.23,emissive:0x9e4f2d,emissiveIntensity:0.29});
      for(const [i,[dx,dz]] of [[-0.127,0.024],[0.092,0.088],[0.057,-0.127]].entries()){
        const glass=group('Copo com gelo e cítrico '+(i+1),dx,0.851,dz,tray),drink={parent:glass,cast:false};
        add(glassGeo,glassMaterial,0,0,0,drink);
        H.tubGlass.push(add(turned([[0,0.02],[0.038,0.02],[0.039,0.089],[0,0.089]],12),juice,0,0,0,drink));
        for(const [ix,iz,a] of [[-0.009,0.013,0.47],[0.015,-0.007,0.93]])
          add(MIRA_BEVELED_PANEL(T,0.026,0.024,0.023,0.005),mat(0xdbede9,{roughness:0.24}),ix,0.091,iz,{...drink,ry:a});
        const lemon=new T.CylinderGeometry(0.027,0.027,0.009,10,1,false,0,Math.PI);
        add(lemon,mat(0xe1be68,{roughness:0.65}),0.042,0.133,0,drink).rotation.z=-0.43;
      }
      colR(x + 2.3, z + 0.4, 0.45, k); colR(x - 2.3, z - 0.6, 0.3, k);
    }
    // Cinema aberto com tela tensionada, projetor de rolos e duas fileiras de pufes.
    {
      var filmTex=canvasTex(512,288,(c,w,h)=>{c.fillStyle='#101428';c.fillRect(0,0,w,h);});
      filmTex.encoding=T.sRGBEncoding;
      var screenMat=new T.MeshBasicMaterial({map:filmTex,toneMapped:false,color:new T.Color(1.39,1.39,1.39)});
      const screen=group('Tela do cinema ao ar livre',5,0,B+0.55),screenFit={parent:screen,cast:false};
      const blackened=mat(0x232431,{roughness:0.57,metalness:0.19});
      const bronze=mat(0x916955,{roughness:0.54,metalness:0.39});
      const canvasBacking=MIRA_BEVELED_PANEL(T,9.51,5.34,0.078,0.048);
      add(canvasBacking,blackened,0,3.4,0,{parent:screen});
      const picture=add(new T.PlaneGeometry(9.0,5.06),screenMat,0,3.4,0.061,screenFit);
      picture.name='Imagem projetada';
      const fittings=[];
      for(const side of [-1,1]){
        box(0.143,5.43,0.098,bronze,side*4.675,3.4,0.045,screenFit);
        box(9.46,0.095,0.086,bronze,0,3.4+side*2.667,0.042,screenFit);
        cyl(0.052,0.073,6.17,blackened,side*4.696,3.102,-0.039,screenFit,10);
        add(MIRA_BEVELED_PANEL(T,0.42,0.047,0.414,0.014),metal,side*4.696,0.034,-0.039,screenFit);
        span([side*4.69,0.091,-0.063],[side*4.44,0.958,-0.115],0.019,bronze,screen);
        for(let i=0;i<11;i++){
          const ring=new T.TorusGeometry(0.027,0.006,3,6).translate(side*4.55,0.996+i*0.479,0.054);
          fittings.push([ring,0xaa9281]);
        }
      }
      add(mergeGeos(fittings),vcol({roughness:0.52,metalness:0.44}),0,0,0,screenFit);
      pool(5.0, B + 2.5, 6.0, 0x9fb8ff, 0.2, LVY(k) + 0.022);
      var screenLight = new T.PointLight(0x9fb8ff, 1.2, 12, 2); screenLight.position.set(5.0, LVY(k) + 2.5, B + 3); scene.add(screenLight);
      const px = 5.0, pz = -67.8;
      const stand=group('Projetor de película',px,0,pz), support={parent:stand,cast:false};
      const alloy=mat(0x829298,{roughness:0.36,metalness:0.54});
      add(turned([[0,0],[0.231,0],[0.244,0.016],[0.221,0.04],[0.13,0.055],[0.068,0.1],[0.045,0.146],
        [0.043,1.078],[0.062,1.143],[0.132,1.166],[0,1.17]],18),metal,0,0,0,support);
      for(const yaw of [0,Math.PI*2/3,Math.PI*4/3]){
        span([Math.sin(yaw)*0.241,0.035,Math.cos(yaw)*0.241],[0,0.404,0],0.017,blackened,stand);
      }
      const chassis=H.projBody=group('Cabeçote móvel do projetor',0,1.354,0,stand);
      const fix={parent:chassis,cast:false};
      add(MIRA_BEVELED_PANEL(T,0.517,0.304,0.669,0.047),blackened,0,0,0,{parent:chassis});
      add(MIRA_BEVELED_PANEL(T,0.443,0.206,0.565,0.028),alloy,0.047,-0.028,0.005,fix);
      add(MIRA_BEVELED_PANEL(T,0.489,0.028,0.643,0.014),bronze,0,0.156,0.003,fix);
      const grilles=[];
      for(let i=0;i<8;i++)
        grilles.push([new T.BoxGeometry(0.018,0.078,0.023).translate(0.270,-0.021,-0.205+i*0.032),0x1d2027]);
      for(const z of [0.141,0.247])
        grilles.push([new T.CylinderGeometry(0.035,0.035,0.023,10).rotateZ(Math.PI/2).translate(0.279,-0.007,z),0xd6ac71]);
      add(mergeGeos(grilles),vcol({roughness:0.58,metalness:0.33}),0,0,0,fix);
      box(0.15,0.079,0.268,blackened,0.022,0.22,0,fix);
      const wheel=new T.Shape();
      wheel.absarc(0,0,0.213,0,Math.PI*2,false);
      for(let i=0;i<5;i++){
        const a=i*Math.PI*2/5;
        const cut=new T.Path();cut.absarc(Math.cos(a)*0.128,Math.sin(a)*0.128,0.041,0,Math.PI*2,true);
        wheel.holes.push(cut);
      }
      const reelRim=new T.ExtrudeGeometry(wheel,{depth:0.011,bevelEnabled:false,curveSegments:4})
        .translate(0,0,-0.0055).rotateY(Math.PI/2);
      const stock=new T.CylinderGeometry(0.162,0.162,0.045,19).rotateZ(Math.PI/2);
      const reels=[];
      for(const [i,dz] of [-0.201,0.235].entries()){
        span([-0.046,0.227,dz*0.69],[0.075,0.386,dz],0.036,blackened,chassis);
        const spool=group(i?'Rolo de retorno':'Rolo de saída',0.091,0.407+i*0.025,dz,chassis);
        const reel={parent:spool,cast:false};
        add(stock,blackened,0,0,0,reel);
        for(const side of [-1,1])add(reelRim,alloy,side*0.034,0,0,reel);
        cyl(0.037,0.038,0.101,bronze,0,0,0,reel,12).rotation.z=Math.PI/2;
        for(let j=0;j<5;j++){
          const a=j*Math.PI*2/5;
          const notch=box(0.014,0.017,0.047,bronze,0.044,Math.cos(a)*0.181,Math.sin(a)*0.181,reel);
          notch.rotation.x=a;
        }
        reels.push(spool);
      }
      const feed=new T.CatmullRomCurve3([[0.078,0.551,0.255],[0.071,0.338,0.136],[0.064,0.236,0.069],
        [0.066,0.204,-0.072],[0.076,0.296,-0.183]].map(p=>new T.Vector3(...p)));
      add(new T.TubeGeometry(feed,12,0.009,5),mat(0x453339,{roughness:0.43}),0,0,0,fix);
      updateCinemaReels=t=>{
        reels[0].rotation.x=t*1.43;
        reels[1].rotation.x=t*1.89+0.42;
      };
      const optics=group('Barril da lente',0,0.008,-0.333,chassis), optical={parent:optics,cast:false};
      const screenRun=pz+optics.position.z-(B+0.611), screenRise=3.4-chassis.position.y-optics.position.y;
      optics.rotation.x=Math.atan2(screenRise,screenRun);
      add(turned([[0,0],[0.079,0],[0.096,0.032],[0.092,0.065],[0.073,0.083],
        [0.077,0.149],[0.09,0.163],[0.089,0.194],[0.067,0.196],[0.058,0.158],[0,0.143]],22)
        .rotateX(-Math.PI/2),blackened,0,0,0,optical);
      add(new T.TorusGeometry(0.084,0.007,5,21),bronze,0,0,-0.174,optical);
      const glass=mat(0x80a7cc,{roughness:0.17,emissive:0x234f72,emissiveIntensity:0.58,metalness:0.17});
      H.projLens=add(new T.SphereGeometry(0.063,16,8).scale(1,1,0.27),glass,0,0,-0.171,optical);
      H.projLens.name='Vidro convexo da lente';
      const beam=H.projGlow=group('Feixe do projetor',0,0,-0.202,optics),rayFit={parent:beam,cast:false};
      beam.userData.noCol=true;
      add(new T.CircleGeometry(0.016,10).rotateY(Math.PI),glow(0xd1e4ff,2.0),0,0,-0.005,rayFit);
      const throwLength=Math.hypot(screenRun,screenRise)-0.205;
      const beamFade=canvasTex(2,32,(g,w,h)=>{
        const ramp=g.createLinearGradient(0,0,0,h);
        ramp.addColorStop(0,'#fff');ramp.addColorStop(0.53,'#909090');ramp.addColorStop(1,'#000');
        g.fillStyle=ramp;g.fillRect(0,0,w,h);
      });
      add(new T.CylinderGeometry(0.037,1.86,throwLength,16,1,true).rotateX(Math.PI/2),
        new T.MeshBasicMaterial({color:0x8ebcff,alphaMap:beamFade,transparent:true,opacity:0.036,
          side:T.DoubleSide,depthWrite:false,blending:T.AdditiveBlending}),0,0,-throwLength/2,rayFit);
      colR(px, pz, 0.35, k); blob(px, pz, 1.0, 1.0, 0.35, G);
      const seating=group('Pufes do cinema',0,0,0);
      const cols=[0xa64551,0xb99449,0x436d98,0x39877e,0x755481,0xb2758c,0xaf7c46,0x547aa5];
      const fabric=new T.SphereGeometry(1,21,11),pa=fabric.attributes.position,colors=[];
      const clothPoint=(ux,uy,uz)=>{
        const a=Math.atan2(ux,uz),t=(uy+1)*0.5,h=Math.max(0,(t-0.175)/0.825);
        const weave=1+0.033*Math.cos(a*7)*Math.sin(t*Math.PI)**2;
        const xp=ux*0.60*weave,zp=uz*0.59*weave+0.061*t*t;
        const dip=Math.max(0,1-1.86*ux*ux-1.46*(uz+0.29)**2);
        return [xp,Math.max(0,1.206*h-0.26*dip*h**4+0.129*Math.max(0,uz)*h),zp];
      };
      for(let i=0;i<pa.count;i++){
        const ux=pa.getX(i),uy=pa.getY(i),uz=pa.getZ(i);
        const tint=0.91+0.082*Math.cos(Math.atan2(ux,uz)*7)+0.045*uz;
        pa.setXYZ(i,...clothPoint(ux,uy,uz));colors.push(tint,tint,tint);
      }
      fabric.setAttribute('color',new T.Float32BufferAttribute(colors,3));fabric.computeVertexNormals();
      const zipLine=[-0.173,-0.067,0.045,0.174].map(a=>{
        const radial=Math.sqrt(1-0.26**2),point=clothPoint(Math.sin(a)*radial,-0.26,Math.cos(a)*radial);
        return new T.Vector3(point[0],point[1],point[2]+0.006);
      });
      const zip=new T.TubeGeometry(new T.CatmullRomCurve3(zipLine),7,0.006,4);
      const pull=zipLine.at(-1);
      for(let i=0;i<8;i++){
        const x=1.6+(i%4)*2.2,z=-70.4-Math.floor(i/4)*2.3;
        const bean=add(fabric,mat(cols[i],{vertexColors:true,roughness:0.93}),x,0.013,z,{parent:seating});
        bean.name='Pufe de lona '+(i+1);bean.scale.set(1,0.5,1.15);H.beans.push(bean);
        add(zip,blackened,0,0,0,{parent:bean,cast:false});
        box(0.023,0.012,0.02,bronze,pull.x,pull.y,pull.z,{parent:bean,cast:false});
        blob(x,z,1.5,1.6,0.35,G);addSlot(x,z+0.38,x,z-6,'bean',-1,k);
      }
      const strip=group('Guia luminoso do cinema',5,0,-69.3),fit={parent:strip,cast:false};
      add(MIRA_BEVELED_PANEL(T,3.24,0.029,0.104,0.012),blackened,0,0.025,0,fit);
      for(let i=0;i<6;i++)box(0.372,0.007,0.045,glow(0xffd29a,1.23),(i-2.5)*0.516,0.042,0,fit);
    }
    // Carrinho de pipoca com vitrine, caldeira, toldo e rodas raiadas.
    {
      const x = -13.0, z = -64.6;
      const cart=group('Carrinho de pipoca do cinema',x,0,z),trim={parent:cart,cast:false};
      const lacquer=mat(0xa43c46,{roughness:0.47,metalness:0.22});
      const gold=mat(0xbd9861,{roughness:0.51,metalness:0.47});
      const charcoal=mat(0x2f2931,{roughness:0.65,metalness:0.21});
      add(MIRA_BEVELED_PANEL(T,1.376,0.775,0.76,0.048),lacquer,0,0.563,0,{parent:cart});
      add(MIRA_BEVELED_PANEL(T,1.455,0.063,0.925,0.024),gold,0,1.025,-0.055,{parent:cart}).name='Balcão do carrinho';
      add(MIRA_BEVELED_PANEL(T,1.422,0.051,0.787,0.019),charcoal,0,0.185,0,trim);
      add(MIRA_BEVELED_PANEL(T,1.194,0.491,0.05,0.041),charcoal,0,0.643,-0.385,trim);
      const brand=canvasTex(320,144,(c,w,h)=>{
        c.fillStyle='#7a343f';c.fillRect(0,0,w,h);c.strokeStyle='#deb87d';c.lineWidth=4;
        c.strokeRect(8,8,w-16,h-16);c.strokeRect(17,17,w-34,h-34);
        c.fillStyle='#f0cca2';c.font='bold 51px Georgia';c.textAlign='center';c.fillText('PIPOCA',w/2,77,w-54);
        c.font='bold 17px Georgia';c.fillText('CINEMA DO TOPO',w/2,106,w-54);
      });
      add(new T.PlaneGeometry(0.781,0.315).rotateY(Math.PI),
        new T.MeshStandardMaterial({map:brand,roughness:0.79}),0,0.651,-0.414,trim);
      for(const side of [-1,1]){
        add(MIRA_BEVELED_PANEL(T,0.061,0.591,0.077,0.012),gold,side*0.621,0.634,-0.388,trim);
        box(0.067,0.169,0.068,charcoal,side*0.531,0.093,-0.246,trim);
        box(0.097,0.024,0.119,gold,side*0.531,0.026,-0.246,trim);
      }
      const rolling=group('Rodas raiadas do carrinho',0,0,0,cart);
      const tire=new T.TorusGeometry(0.164,0.034,6,18);
      const spoke=new T.CylinderGeometry(0.009,0.011,0.24,6).translate(0,0.083,0);
      const rim=new T.TorusGeometry(0.145,0.012,5,18);
      span([-0.732,0.212,0.13],[0.732,0.212,0.13],0.025,charcoal,rolling);
      for(const dx of [-0.722,0.722]){
        const axle=group('Roda e cubo',dx,0.212,0.13,rolling),wfit={parent:axle,cast:false};
        axle.rotation.y=Math.sign(dx)*Math.PI/2;
        add(tire,charcoal,0,0,0,wfit);add(rim,gold,0,0,0.016,wfit);
        const rays=[];
        for(let i=0;i<8;i++)rays.push([spoke.clone().rotateZ(i*Math.PI/4),0xbb915a]);
        add(mergeGeos(rays),vcol({roughness:0.49,metalness:0.39}),0,0,0,wfit);
        cyl(0.043,0.049,0.055,gold,0,0,0.006,wfit,10).rotation.x=Math.PI/2;
      }
      const caseGroup=group('Vitrine e caldeira de pipoca',0,0,0,cart),caseFit={parent:caseGroup,cast:false};
      const clear=new T.MeshStandardMaterial({color:0xe7dcb9,roughness:0.09,metalness:0.08,
        transparent:true,opacity:0.24,depthWrite:false,side:T.DoubleSide});
      for(const sx of [-1,1])for(const sz of [-1,1])
        box(0.028,0.678,0.028,gold,sx*0.631,1.385,sz*0.369,caseFit);
      for(const sz of [-1,1])add(new T.PlaneGeometry(1.243,0.639).rotateY(sz>0?0:Math.PI),clear,0,1.378,sz*0.371,caseFit);
      for(const sx of [-1,1])add(new T.PlaneGeometry(0.716,0.639).rotateY(sx*Math.PI/2),clear,sx*0.633,1.378,0,caseFit);
      add(MIRA_BEVELED_PANEL(T,1.334,0.039,0.771,0.016),gold,0,1.724,0,caseFit);
      const kettle=group('Caldeira basculante',0.147,1.486,0.01,caseGroup),kettleFit={parent:kettle,cast:false};
      add(turned([[0,0],[0.152,0],[0.186,0.022],[0.193,0.103],[0.186,0.139],[0.168,0.144],
        [0.161,0.126],[0.157,0.037],[0,0.035]],24),charcoal,0,-0.109,0,kettleFit);
      add(new T.TorusGeometry(0.181,0.008,5,21).rotateX(Math.PI/2),gold,0,0.033,0,kettleFit);
      add(new T.SphereGeometry(0.154,17,8,0,Math.PI*2,0,Math.PI/2).scale(1,0.31,1),
        gold,0,0.033,0,kettleFit);
      for(const side of [-1,1])span([side*0.181,0.028,0],[side*0.226,0.22,0],0.011,gold,kettle);
      span([0,0.081,0],[0,0.123,0],0.021,charcoal,kettle);
      const bin=group('Bandeja de pipoca',0,1.077,0.036,caseGroup),snack={parent:bin,cast:false};
      add(MIRA_BEVELED_PANEL(T,1.107,0.041,0.598,0.016),charcoal,0,0,0,snack);
      for(const side of [-1,1])box(1.10,0.041,0.023,gold,0,0.025,side*0.285,snack);
      const kernels=[],random=mulberry32(17);
      const flake=new T.IcosahedronGeometry(1,0);
      for(let i=0;i<103;i++){
        const dx=(random()-0.5)*1.032,dz=(random()-0.5)*0.516;
        const heap=Math.max(0,1-Math.abs(dx)*1.66-Math.abs(dz)*1.84);
        const y=0.034+heap*0.077+random()*0.034;
        const r=0.021+random()*0.017,col=[0xf4e3b7,0xf3d48f,0xd7a758][Math.floor(random()*3)];
        kernels.push([flake.clone().scale(r*1.15,r*0.91,r).rotateY(random()*7).translate(dx,y,dz),col]);
        if(i%2===0)kernels.push([flake.clone().scale(r*0.61,r*0.56,r*0.73)
          .translate(dx+r*0.66,y+r*0.26,dz-r*0.17),0xf7e9c7]);
      }
      H.popcorn=add(mergeGeos(kernels),vcol({roughness:0.89,emissive:0xab7950,emissiveIntensity:0.11}),0,0,0,snack);
      H.popcorn.name='Pipoca da bandeja';
      add(new T.CylinderGeometry(0.059,0.071,0.023,10),gold,-0.394,1.687,-0.016,caseFit);
      H.popLamp=add(new T.SphereGeometry(0.047,10,6).scale(1,0.45,1),
        glow(0xffd8a0,3.5),-0.394,1.669,-0.016,caseFit);
      H.popLamp.name='Lâmpada da vitrine';

      const awning=group('Toldo de lona com listras',0,1.945,0,cart),canopyFit={parent:awning,cast:false};
      const striped=canvasTex(384,112,(c,w,h)=>{
        for(let i=0;i<10;i++){
          c.fillStyle=i%2?'#ded0ad':'#a5414b';c.fillRect(i*w/10,0,w/10,h);
          c.fillStyle='rgba(82,43,46,.16)';c.fillRect(i*w/10+1,0,2,h);
        }
        c.fillStyle='#784a4a';c.fillRect(0,h-8,w,3);
      });
      const lona=new T.PlaneGeometry(1.554,1.036,24,7),cloth=lona.attributes.position;
      for(let i=0;i<cloth.count;i++){
        const xp=cloth.getX(i),zp=cloth.getY(i),f=zp/0.518;
        const curtain=0.058*Math.sin((xp/1.554+0.5)*Math.PI*10)**2;
        cloth.setXYZ(i,xp,0.102*(1-f*f)-0.031*f-(1-Math.abs(zp)/0.518)*0.009-
          Math.max(0,Math.abs(f)-0.77)*(0.39+curtain*3.5),zp);
      }
      lona.computeVertexNormals();
      add(lona,new T.MeshStandardMaterial({map:striped,side:T.DoubleSide,roughness:0.91}),0,0,0,canopyFit);
      for(const dx of [-0.612,0.612])for(const dz of [-0.35,0.35])
        span([dx,1.725,dz],[dx,1.986,dz],0.014,gold,cart);
      for(const dz of [-0.442,0.442])span([-0.762,-0.064,dz],[0.762,-0.064,dz],0.014,gold,awning);
      col(x - 0.8, z - 0.5, x + 0.8, z + 0.5, k); pool(x, z - 1, 2.0, 0xffc27a, 0.35, LVY(k) + 0.022);
      for (const dx of [-0.5, 0.5]) addSlot(x + dx, z - 1.1, x + dx, z, 'bar', -1, k);
      BAR_ZONES.push({ lv: k, x, z: z - 1.3, r: 1.6, rot: 0, label: 'Pegar pipoca' });
    }
    // Sofás do mirante, mastro treliçado e caixa de força.
    {
      const baseLinen=mat(0x495e75,{roughness:0.92});
      const frameWood=mat(0x59413b,{roughness:0.63});
      for(const [i,[sx,sz,ry]] of [[-4.6,-64.9,0],[-12.8,-70.6,Math.PI/2]].entries()){
        const sofa=group(i?'Sofá da lateral do cinema':'Sofá do mirante',sx,0,sz),fit={parent:sofa,cast:false};
        sofa.rotation.y=ry;
        add(MIRA_BEVELED_PANEL(T,2.19,0.178,0.852,0.062),frameWood,0,0.216,0,{parent:sofa});
        for(const dx of [-0.855,0.855])for(const dz of [-0.316,0.302])
          add(MIRA_BEVELED_PANEL(T,0.142,0.128,0.115,0.016),frameWood,dx,0.072,dz,fit).rotation.x=dz*0.25;
        const seats=new T.Group();seats.name='Almofadas do assento';sofa.add(seats);
        const pieces=[];
        for(const [j,dx] of [-0.626,0,0.626].entries()){
          const cushion=MIRA_BEVELED_PANEL(T,0.607,0.112,0.617,0.043).translate(dx,0.354,0.054);
          pieces.push([cushion,[0xc1b9b1,0xd0c8bf,0xbab4b3][j]]);
          const back=add(MIRA_BEVELED_PANEL(T,0.62,0.443,0.162,0.049),baseLinen,dx,0.628,-0.334,fit);
          back.rotation.x=-0.17;
        }
        H.sofa5.push(add(mergeGeos(pieces),vcol({color:0x627a93,roughness:0.93}),0,0,0,{parent:seats,cast:false}));
        for(const dx of [-1,1]){
          add(MIRA_BEVELED_PANEL(T,0.218,0.267,0.782,0.049),baseLinen,dx,0.478,0,fit);
          for(const r of [0.139,0.292])box(0.16,0.012,0.043,frameWood,dx,0.603,r,fit);
        }
        const throwCushion=add(MIRA_BEVELED_PANEL(T,0.316,0.304,0.092,0.043),mat(i?0xa4816e:0xaf775b,{roughness:0.93}),
          i?0.73:-0.77,0.643,-0.194,fit);throwCushion.rotation.set(-0.27,0.12,i?0.22:-0.23);
        blob(0,0,2.6,1.6,0.4,sofa);
        for(const dx of [-0.6,0.6])addSlot(sx+Math.cos(ry)*dx,sz-Math.sin(ry)*dx,sx+Math.sin(ry)*5,sz+Math.cos(ry)*5,'sit',-1,k);
      }
      col(-5.7, -65.5, -3.5, -64.3, k); col(-13.2, -71.7, -12.4, -69.5, k);
      const mx = -12.0, mz = -74.3;
      const mast=group('Mastro de antena do topo',mx,0,mz),fit={parent:mast,cast:false};
      const galvan=mat(0x78828a,{roughness:0.49,metalness:0.51});
      const oxide=mat(0xa75456,{roughness:0.62,metalness:0.31});
      const bars=[],point=(i,j)=>{
        const a=j*Math.PI/2+Math.PI/4,r=0.509-0.056*i;
        return new T.Vector3(Math.cos(a)*r,0.157+i*0.956,Math.sin(a)*r);
      };
      const strut=(a,b,r,color)=>{
        const delta=b.clone().sub(a),mid=a.clone().addScaledVector(delta,0.5);
        const turn=new T.Quaternion().setFromUnitVectors(new T.Vector3(0,1,0),delta.clone().normalize());
        const rotation=new T.Matrix4().makeRotationFromQuaternion(turn);
        bars.push([new T.CylinderGeometry(r,r,delta.length(),5,1,true)
          .applyMatrix4(rotation).translate(mid.x,mid.y,mid.z),color]);
      };
      for(let j=0;j<4;j++){
        const foot=point(0,j);
        add(MIRA_BEVELED_PANEL(T,0.218,0.119,0.223,0.024),creamDark,foot.x,0.068,foot.z,{parent:mast});
        box(0.174,0.041,0.169,galvan,foot.x,0.149,foot.z,fit);
        for(const dx of [-0.054,0.054])for(const dz of [-0.054,0.054])
          cyl(0.013,0.013,0.024,galvan,foot.x+dx,0.178,foot.z+dz,fit,6);
        for(let i=0;i<7;i++){
          const a=point(i,j),b=point(i,j+1),c=point(i+1,j),d=point(i+1,j+1);
          strut(a,c,0.025,i%3===1?0x994e52:0x717b86);
          strut(a,b,0.017,0x6d7681);
          strut(i%2?b:a,i%2?c:d,0.012,0x859096);
        }
        strut(point(7,j),point(7,j+1),0.021,0x7b8993);
      }
      add(mergeGeos(bars),vcol({roughness:0.54,metalness:0.39}),0,0,0,fit).name='Treliça galvanizada';
      add(MIRA_BEVELED_PANEL(T,0.166,0.154,0.018,0.011),oxide,-0.289,1.0,0.366,fit).name='Placa de serviço';
      const access=group('Escada de serviço do mastro',0,0,0.309,mast),ladderFit={parent:access,cast:false};
      for(const dx of [-0.111,0.111])span([dx,0.18,0],[dx,4.41,-0.121],0.011,galvan,access);
      for(let i=0;i<11;i++)box(0.237,0.017,0.016,galvan,0,0.333+i*0.352,-i*0.0108,ladderFit);
      const fittings=group('Antenas e balizas do mastro',0,0,0,mast),attachments={parent:fittings,cast:false};
      for(const [j,y] of [1.165,3.09,5.02].entries()){
        const z=0.372-j*0.095;
        span([0.188-j*0.026,y,z-0.1],[0.265-j*0.026,y,z],0.016,galvan,fittings);
        cyl(0.065,0.075,0.066,galvan,0.264-j*0.026,y,z,attachments,10);
        const lantern=add(new T.SphereGeometry(0.051,9,5).scale(1,0.66,1),glow(0xfde0ae,2.4),
          0.264-j*0.026,y+0.044,z,attachments);
        lantern.name='Baliza intermediária '+(j+1);MAST_LIGHTS.push(lantern);
      }
      cyl(0.033,0.044,1.631,galvan,0,7.568,0,attachments,10);
      for(const [y,w] of [[6.99,0.499],[7.32,0.725],[7.62,0.593]]){
        span([-w,y,0],[w,y,0],0.013,galvan,fittings);
        for(const sign of [-1,1])span([sign*w*0.73,y,-0.168],[sign*w*0.73,y,0.168],0.009,galvan,fittings);
      }
      const dish=group('Prato da antena',-0.326,5.43,-0.015,fittings),part={parent:dish,cast:false};
      dish.rotation.set(Math.PI/2,0,-0.34,'ZXY');
      add(turned([[0,0],[0.107,0.01],[0.209,0.051],[0.282,0.118],[0.29,0.133],[0.277,0.129],
        [0.191,0.065],[0.102,0.025],[0,0.016]],28),galvan,0,0,0,part);
      for(let i=0;i<3;i++){
        const a=i*Math.PI*2/3;
        span([Math.cos(a)*0.247,0.11,Math.sin(a)*0.247],[0,0.236,0],0.009,oxide,dish);
      }
      cyl(0.027,0.032,0.077,oxide,0,0.23,0,part,9);
      const head=group('Farol no topo do mastro',0,8.43,0,mast),optic={parent:head,cast:false};
      add(turned([[0,0],[0.083,0],[0.094,0.027],[0.087,0.05],[0.073,0.054],[0,0.054]],16),
        galvan,0,0,0,optic);
      var beaconMat=glow(0xff3030,5);
      var beacon=add(new T.SphereGeometry(0.06,12,8).scale(1,1.06,1),beaconMat,0,0.111,0,optic);
      beacon.name='Luz de sinalização fixa';
      add(new T.SphereGeometry(0.082,14,8,0,Math.PI*2,0,Math.PI/2).scale(1,1.24,1),
        new T.MeshStandardMaterial({color:0xd9dce3,roughness:0.16,metalness:0.14,transparent:true,
          opacity:0.27,depthWrite:false}),0,0.069,0,optic);
      const consoleCase=group('Caixa de força do mastro',1.3,0,0.2,mast),panel={parent:consoleCase,cast:false};
      add(MIRA_BEVELED_PANEL(T,1.192,0.443,0.776,0.042),metal,0,0.257,0,{parent:consoleCase});
      add(MIRA_BEVELED_PANEL(T,1.216,0.036,0.789,0.018),galvan,0,0.482,0,panel);
      box(0.823,0.283,0.043,oxide,0,0.267,0.397,panel);
      box(0.763,0.238,0.019,metal,0,0.274,0.426,panel);
      const vents=[];
      for(let i=0;i<8;i++)vents.push([new T.BoxGeometry(0.326,0.009,0.012)
        .translate(-0.13,0.168+i*0.024,0.441),0x272e3b]);
      add(mergeGeos(vents),vcol({roughness:0.71}),0,0,0,panel);
      for(let i=0;i<3;i++){
        const x=-0.246+i*0.245;
        box(0.132,0.035,0.027,galvan,x,0.446,0.427,panel);
        const status=box(0.085,0.015,0.014,glow(i===1?0x40ff80:0xffd080,1.53),x,0.447,0.449,panel);
        status.name='Indicador da caixa '+(i+1);H.mastPanel.push(status);
      }
      span([-0.554,0.081,0],[-1.045,0.074,-0.095],0.03,metal,consoleCase);
      col(mx - 0.7, mz - 0.7, mx + 1.95, mz + 0.7, k); pool(mx, mz, 2.0, 0xff8080, 0.25, LVY(k) + 0.022);
    }
    highTable(1.0, -65.6, k, 3); highTable(-2.2, -70.6, k);
    for (const x of [-11.6, -1.8, 9.0]) addSlot(x, F - 0.75, x, F + 3, 'view', -1, k);
    plant(14.0,F-12.9,'big',{lv:k});plant(-14.0,F-0.9,'big',{lv:k});plant(14.0,F-0.9,'small',{lv:k});
    plant(-0.6,B+1.2,'big',{lv:k}).parent.name='Vaso perto da tela';
    lantern(-10.0, F - 0.5, 1, k); lantern(7.0, F - 0.5, 1, k); lantern(14.3, -70.5, 1, k);
    for (const [a, b] of [[[-14.5, F - 0.3], [14.5, F - 0.3]], [[-14.5, -72.0], [-0.5, -72.0]]]) bulbs(G, a, b, 3.1);
    plight(-8.2, LVY(k) + 2.4, -66.8, 0x7fd8ff, 1.0, 8); plight(-4, LVY(k) + 2.4, -70, 0xffc27a, 1.0, 9);
  }
  for (let li = 1; li < LINKS.length; li++) spiralStair(li);
}
// Panorâmica da cidade projetada na tela do cinema.
let filmFrame = -1, filmCity;
function makeFilmCity(w, h) {
  const canvas = (width, height) => {
    const c=document.createElement('canvas');
    c.width=width;c.height=height;
    return c;
  };
  const backdrop=canvas(w,h), g=backdrop.getContext('2d'), shore=Math.round(h*0.77);
  const sky=g.createLinearGradient(0,0,0,h);
  sky.addColorStop(0,'#1d284b');sky.addColorStop(0.56,'#654361');sky.addColorStop(1,'#cb8b6c');
  g.fillStyle=sky;g.fillRect(0,0,w,h);
  const water=g.createLinearGradient(0,shore,0,h);
  water.addColorStop(0,'#523b52');water.addColorStop(1,'#1d283d');
  g.fillStyle=water;g.fillRect(0,shore,w,h-shore);

  const moon=canvas(124,124), m=moon.getContext('2d');
  const halo=m.createRadialGradient(62,62,14,62,62,58);
  halo.addColorStop(0,'rgba(255,207,150,.68)');halo.addColorStop(1,'rgba(243,163,141,0)');
  m.fillStyle=halo;m.fillRect(0,0,124,124);
  m.fillStyle='#f3d29b';m.beginPath();m.arc(62,62,21,0,Math.PI*2);m.fill();

  const skyline=[0,1].map(layer=>{
    const spacing=42+layer*9, strip=canvas(13*spacing,shore);
    const ink=strip.getContext('2d'), random=mulberry32(990+layer*27);
    for(let i=0;i<13;i++){
      const x=i*spacing,y=shore-(28+random()*68+layer*18),span=19+random()*(spacing-19);
      ink.fillStyle=layer?'#202337':'#57465d';ink.fillRect(x,y,span,shore-y);
      if(i%3===0)ink.fillRect(x+span*0.43,y-9,3,12);
      ink.fillStyle=layer?'#d9a776':'#aa7d7a';
      for(let row=y+9;row<shore-4;row+=11)for(let col=x+5;col<x+span-5;col+=9)
        if(random()>0.57)ink.fillRect(col,row,3.8,4);
    }
    return strip;
  });
  const random=mulberry32(801);
  const ripples=Array.from({length:38},()=>[
    shore+3+random()*(h-shore-4),random()*w,4+random()*31,
  ]);
  return {backdrop,moon,skyline,ripples};
}
function drawFilm(t, broken) {
  const c=filmTex.image,g=c.getContext('2d'),w=c.width,h=c.height;
  if(broken){
    g.fillStyle='#511322';g.fillRect(0,0,w,h);
    const random=mulberry32(Math.floor(t*20));
    for(let i=0;i<680;i++){
      g.fillStyle=random()<0.5?'#e4514a':'#240b15';
      g.fillRect(random()*w,random()*h,2+random()*13,1+random()*3);
    }
    g.fillStyle='#2a0c19';g.fillRect(0,h/2-25,w,55);
    g.fillStyle='#ffd7c7';g.font='bold 39px Georgia';g.textAlign='center';g.fillText('SEM SINAL',w/2,h/2+14);
  }else{
    if(!filmCity)filmCity=makeFilmCity(w,h);
    const {backdrop,moon,skyline,ripples}=filmCity;
    g.drawImage(backdrop,0,0);
    g.drawImage(moon,w*0.73-Math.sin(t*0.12)*19-62,h*0.267-62);
    skyline.forEach((strip,i)=>{
      const x=-(t*(6+i*5)%strip.width);
      g.drawImage(strip,x,0);g.drawImage(strip,x+strip.width,0);
    });
    ripples.forEach(([y,x,width],i)=>{
      g.fillStyle=i%4?'rgba(222,149,125,.27)':'rgba(245,184,132,.36)';
      g.fillRect(x+Math.sin(t*1.2+i)*8,y,width,1);
    });
    for(const y of [0,h-5]){g.fillStyle='#161625';g.fillRect(0,y,w,5);}
  }
  filmTex.needsUpdate = true;
}

Object.assign(H, { lampShade, lampLight, lampPool, lampPoolM: lampPool.material, lampMesh, painting, statue, vaseCrown, FLOATS, poolLight, poolPool, waterMat, neon, neonDead, neonLight, breakerLamp, FIRE, fireLight, teleHead, KOI, screenLight, tubMat, tubPoolM: H.tubPool.material, heliLight });
// ---------------------------------------------------------------- the sniper's nest (foreground of the sniper's view)
// ---------------------------------------------------------------- rooftop details (fonte/cenarios/src/00-cobertura.js, built with the scenarios' kit)
const MAP0K = (() => {
  if (!window.MIRA_COBERTURA) return null;
  const g = new T.Group(); g.name = 'map0-detalhes'; scene.add(g);
  const K = MIRA_KIT(T, g, 11);
  K.lvGroup = LEVELS.map(L => { const lg = new T.Group(); lg.position.y = L.y; g.add(lg); return lg; });
  try { MIRA_COBERTURA(K, LEVELS); } catch (e) { console.error('cobertura', e); }
  for (const c of K.cols) col(c.x0, c.z0, c.x1, c.z1, c.lv || 0);
  for (const sl of K.slots) addSlot(sl.x, sl.z, sl.x + Math.sin(sl.rot), sl.z + Math.cos(sl.rot), sl.type, -1, sl.lv || 0);
  OCCLUDERS.push(...K.occ);
  return K;
})();
const MAP0_OBJS = scene.children.slice(MAP0_FROM);

return {
  COAST0, SKY0, FLAMES, tellDrink, lampShade, lampLight, lampPool, PLANTS, vaseCrown, briefcase,
  painting, safeDoor, statue, goldM, silverM, st1, st2, st3, causticTex, waterMat, poolLight,
  poolPool, poolFloatMotion, FIRE, fireLight, coolerLid, teleHead, TELE_REST, TELE_AIM, seedMesh,
  bloomMesh, neonMat, neonDead, breakerLamp, FLOORS, BAR_ZONES, KOI, KOI_TAILS, STEAM, MAST_LIGHTS,
  wheelSpin, rotorSpin, updateHelipadCloth, updateTubSurface, updateCinemaReels, bonsaiGreen,
  bonsaiRed, pondMat, pondLight, pondPool, wheel, cashLamp, tailRotor, heliLight, rotor, goldSc,
  blackSc, sculpture, screenMat, screenLight, beaconMat, beacon, filmFrame, drawFilm, MAP0K,
  MAP0_OBJS
};
};
