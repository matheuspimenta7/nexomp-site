// Comercial 3D Nexomp — 15 s, 1920×1080. Tudo é função do tempo t: window.renderAt(t) desenha o quadro.
import * as THREE from 'three';
import { EffectComposer } from 'three/addons/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/addons/postprocessing/RenderPass.js';
import { UnrealBloomPass } from 'three/addons/postprocessing/UnrealBloomPass.js';
import { BokehPass } from 'three/addons/postprocessing/BokehPass.js';
import { ShaderPass } from 'three/addons/postprocessing/ShaderPass.js';
import { OutputPass } from 'three/addons/postprocessing/OutputPass.js';
import { DATA } from './data.js';

const W = 2160, H = 2160;   // renderiza em 2x e reduz para 1080 (bordas mais limpas)
const V = (x, y, z) => new THREE.Vector3(x, y, z);
const clamp = (v) => Math.max(0, Math.min(1, v));
const seg = (t, a, b) => clamp((t - a) / (b - a));
const eo = (x) => 1 - Math.pow(1 - x, 3);
const eio = (x) => (x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2);
const eo5 = (x) => 1 - Math.pow(1 - x, 5);
const lerp = (a, b, k) => a + (b - a) * k;
const vl = (a, b, k) => a.clone().lerp(b, k);

// ---------- renderizador ----------
const renderer = new THREE.WebGLRenderer({ antialias: false, preserveDrawingBuffer: true });
renderer.setPixelRatio(1);
renderer.setSize(W, H);
renderer.toneMapping = THREE.ACESFilmicToneMapping;
renderer.outputColorSpace = THREE.SRGBColorSpace;
document.body.appendChild(renderer.domElement);

const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera(32, W / H, 0.05, 200);

// ---------- ambiente para reflexos (estúdio com softboxes) ----------
function makeEnv() {
  const s = new THREE.Scene();
  const sky = new THREE.Mesh(new THREE.SphereGeometry(20, 32, 16), new THREE.ShaderMaterial({
    side: THREE.BackSide,
    vertexShader: 'varying vec3 p; void main(){ p = position; gl_Position = projectionMatrix*modelViewMatrix*vec4(position,1.); }',
    fragmentShader: `varying vec3 p; void main(){ float y = normalize(p).y;
      vec3 c = mix(vec3(0.004,0.008,0.03), vec3(0.03,0.07,0.2), smoothstep(-0.4, 0.9, y));
      gl_FragColor = vec4(c, 1.); }`,
  }));
  s.add(sky);
  const box = (w, h, pos, col, rotY = 0, rotX = 0) => {
    const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({ color: col, side: THREE.DoubleSide }));
    m.position.copy(pos); m.lookAt(0, 0, 0); m.rotateZ(rotY); m.rotateX(rotX); s.add(m);
  };
  box(10, 3, V(0, 9, 4), new THREE.Color(5.5, 5.0, 4.2));        // softbox de cima
  box(1.2, 12, V(-9, 1, 3), new THREE.Color(3.8, 3.3, 2.5));     // tira lateral esquerda (borda viva)
  box(1.0, 12, V(9, 0, -2), new THREE.Color(3.2, 3.6, 5.0));     // tira fria à direita
  box(14, 0.8, V(0, -3, 9), new THREE.Color(3.5, 2.6, 1.2), 0.25); // tira dourada baixa
  box(6, 6, V(2, 2, -10), new THREE.Color(0.6, 0.9, 2.2));       // rebatedor azul atrás
  const pm = new THREE.PMREMGenerator(renderer);
  return pm.fromScene(s, 0.035).texture;
}
scene.environment = makeEnv();

// ---------- fundo: degradê azul-marinho que acompanha a câmera ----------
const bgMat = new THREE.ShaderMaterial({
  side: THREE.BackSide, depthWrite: false,
  uniforms: { uB: { value: 0 }, uDir: { value: V(0, 0, -1) } },
  vertexShader: 'varying vec3 d; void main(){ d = normalize(position); gl_Position = projectionMatrix*modelViewMatrix*vec4(position,1.); }',
  fragmentShader: `uniform float uB; uniform vec3 uDir; varying vec3 d;
    void main(){ float g = max(dot(normalize(d), normalize(uDir)), 0.);
      vec3 deep = vec3(0.0025,0.006,0.02); vec3 navy = vec3(0.022,0.06,0.17);
      vec3 c = mix(deep, navy, pow(g, 6.0));
      c += vec3(0.010,0.012,0.02) * pow(g, 40.0);
      gl_FragColor = vec4(c * uB, 1.); }`,
});
const bg = new THREE.Mesh(new THREE.SphereGeometry(60, 48, 24), bgMat);
scene.add(bg);

// ---------- materiais ----------
const gold = new THREE.MeshPhysicalMaterial({
  color: new THREE.Color('#e9c77c'), metalness: 1, roughness: 0.2,
  clearcoat: 0.35, clearcoatRoughness: 0.12, anisotropy: 0.35, envMapIntensity: 1,
});
const goldText = gold.clone(); goldText.roughness = 0.26;
const flatGold = new THREE.MeshBasicMaterial({ color: new THREE.Color('#d4ab56'), transparent: true, toneMapped: false });

// ---------- o N (4 peças extrudadas) ----------
const DEPTH = 0.36;
const logo = new THREE.Group(); scene.add(logo);
const pieces = DATA.pieces.map((P) => {
  const sh = new THREE.Shape(P.map(([x, y]) => new THREE.Vector2(x, y)));
  const g = new THREE.ExtrudeGeometry(sh, { depth: DEPTH, bevelEnabled: true, bevelThickness: 0.04, bevelSize: 0.03, bevelOffset: -0.03, bevelSegments: 5, curveSegments: 1 });
  g.translate(0, 0, -DEPTH / 2);
  g.computeBoundingBox();
  const c = new THREE.Vector3(); g.boundingBox.getCenter(c);
  g.translate(-c.x, -c.y, 0);              // gira cada peça em torno do próprio centro
  const m = new THREE.Mesh(g, gold);
  m.userData.home = V(c.x, c.y, 0);
  m.position.copy(m.userData.home);
  logo.add(m);
  return m;
});
// direção de saída de cada peça (haste esq., faixa sup., faixa inf., haste dir.)
const OUT = [V(-0.35, -1, 0.55), V(-0.75, 0.75, -0.45), V(0.75, -0.75, 0.45), V(0.35, 1, -0.55)];
const SPIN = [V(0.2, -0.35, 0.1), V(-0.3, 0.25, -0.15), V(0.3, -0.25, 0.15), V(-0.2, 0.35, -0.1)];

// ---------- texto em curvas ----------
function glyphShapes(d) {
  // contornos da fonte -> pontos; furo = contorno com sentido oposto ao externo, dentro dele
  const tk = d.match(/[MLHVQCZ]|-?[\d.]+(?:e-?\d+)?/g);
  const contours = []; let cur = null;
  let i = 0, c, x = 0, y = 0;
  const n = () => parseFloat(tk[i++]);
  const push = (px, py) => { const l = cur[cur.length - 1]; if (!l || Math.hypot(l.x - px, l.y - py) > 1e-6) cur.push(new THREE.Vector2(px, py)); };
  while (i < tk.length) {
    if (/[MLHVQCZ]/.test(tk[i])) { c = tk[i++]; if (c === 'Z') continue; }
    if (c === 'M') { x = n(); y = n(); cur = []; contours.push(cur); push(x, y); c = 'L'; }
    else if (c === 'L') { x = n(); y = n(); push(x, y); }
    else if (c === 'H') { x = n(); push(x, y); }
    else if (c === 'V') { y = n(); push(x, y); }
    else if (c === 'Q') {
      const ax = n(), ay = n(), ex = n(), ey = n();
      for (let k = 1; k <= 8; k++) { const u = k / 8, v = 1 - u; push(v * v * x + 2 * v * u * ax + u * u * ex, v * v * y + 2 * v * u * ay + u * u * ey); }
      x = ex; y = ey;
    } else if (c === 'C') {
      const ax = n(), ay = n(), bx = n(), by = n(), ex = n(), ey = n();
      for (let k = 1; k <= 10; k++) { const u = k / 10, v = 1 - u; push(v*v*v*x + 3*v*v*u*ax + 3*v*u*u*bx + u*u*u*ex, v*v*v*y + 3*v*v*u*ay + 3*v*u*u*by + u*u*u*ey); }
      x = ex; y = ey;
    }
  }
  const cl = contours.filter((p) => p.length > 2).map((p) => {
    const f = p[0], l = p[p.length - 1];
    if (Math.hypot(f.x - l.x, f.y - l.y) < 1e-6) p.pop();
    return { pts: p, area: THREE.ShapeUtils.area(p), box: new THREE.Box2().setFromPoints(p) };
  });
  const big = cl.reduce((m, q) => (Math.abs(q.area) > Math.abs(m.area) ? q : m), cl[0]);
  const outerSign = Math.sign(big.area);
  const outers = cl.filter((q) => Math.sign(q.area) === outerSign).map((q) => ({ ...q, shape: new THREE.Shape(q.pts) }));
  // a Montserrat tem furos que encostam no contorno externo (P, B); afasta esses pontos um fio para dentro
  const segDist = (pt, a, b) => { const ab = b.clone().sub(a), u = Math.max(0, Math.min(1, pt.clone().sub(a).dot(ab) / ab.lengthSq())); return a.clone().addScaledVector(ab, u).distanceTo(pt); };
  cl.filter((q) => Math.sign(q.area) !== outerSign).forEach((h) => {
    const cen = h.pts.reduce((m, q) => m.add(q), new THREE.Vector2()).divideScalar(h.pts.length);
    h.pts.forEach((pt) => {
      const near = outers.some((o) => o.pts.some((a, j) => segDist(pt, a, o.pts[(j + 1) % o.pts.length]) < 0.012));
      if (near) pt.add(cen.clone().sub(pt).normalize().multiplyScalar(0.022));
    });
    const o = outers.find((q) => q.box.containsBox(h.box)) || outers[0];
    o.shape.holes.push(new THREE.Path(h.pts));
  });
  return outers.map((q) => q.shape);
}
// cria uma palavra: cada letra num grupo próprio (para animar), centralizada em x
function makeWord(key, cap, mat, extrude) {
  const info = DATA[key];
  const grp = new THREE.Group();
  const letters = [];
  let minX = Infinity, maxX = -Infinity;
  info.letters.forEach((l) => {
    const shapes = glyphShapes(l.d);
    const geo = extrude
      ? new THREE.ExtrudeGeometry(shapes, { depth: 0.12, bevelEnabled: true, bevelThickness: 0.03, bevelSize: 0.02, bevelOffset: -0.02, bevelSegments: 3, curveSegments: 8 })
      : new THREE.ShapeGeometry(shapes, 8);
    geo.computeBoundingBox();
    const bb = geo.boundingBox;
    const cx = (bb.min.x + bb.max.x) / 2;
    geo.translate(-cx, 0, extrude ? -0.06 : 0);
    const m = new THREE.Mesh(geo, mat.clone());
    const holder = new THREE.Group();
    holder.add(m);
    holder.userData.x = (l.x + cx) * cap;
    holder.scale.setScalar(cap);
    minX = Math.min(minX, (l.x + bb.min.x) * cap); maxX = Math.max(maxX, (l.x + bb.max.x) * cap);
    grp.add(holder); letters.push(holder);
  });
  const mid = (minX + maxX) / 2;
  letters.forEach((h) => { h.userData.x -= mid; h.position.x = h.userData.x; });
  grp.userData.width = maxX - minX;
  scene.add(grp);
  return { grp, letters };
}
const wNexomp = makeWord('nexomp', 0.40, goldText, true);
const wSlogan = makeWord('slogan', 0.118, flatGold, false);
const w1 = makeWord('w1', 0.34, goldText, true);
const w2 = makeWord('w2', 0.34, goldText, true);
const w3 = makeWord('w3', 0.2, flatGold, false);

const rule = new THREE.Mesh(new THREE.PlaneGeometry(1, 0.012), flatGold.clone());
scene.add(rule);

// ---------- elementos abstratos ----------
// feixe de luz
const beamMat = new THREE.ShaderMaterial({
  transparent: true, depthWrite: false, blending: THREE.AdditiveBlending,
  uniforms: { uI: { value: 0 } },
  vertexShader: 'varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix*modelViewMatrix*vec4(position,1.); }',
  fragmentShader: `uniform float uI; varying vec2 vUv;
    void main(){ float y = (vUv.y - 0.5) * 2.0;
      float core = exp(-y*y*60.0); float halo = exp(-y*y*6.0) * 0.35;
      float along = smoothstep(0.0, 0.35, vUv.x) * smoothstep(1.0, 0.6, vUv.x);
      vec3 col = vec3(1.0, 0.86, 0.58) * (core * 2.2 + halo);
      gl_FragColor = vec4(col * along * uI, 1.0); }`,
});
const beam = new THREE.Mesh(new THREE.PlaneGeometry(26, 2.4), beamMat);
scene.add(beam);

// anéis dourados finos
const rings = [3.3, 4.1, 5.0].map((r, i) => {
  const m = new THREE.Mesh(new THREE.TorusGeometry(r, 0.006 + i * 0.002, 6, 220),
    new THREE.MeshBasicMaterial({ color: new THREE.Color(1.6, 1.15, 0.45), transparent: true, opacity: 0, depthWrite: false }));
  scene.add(m); return m;
});
// lâminas azul-marinho em 45° no fundo (o mesmo traço diagonal do site)
const slabMat = new THREE.MeshPhysicalMaterial({ color: new THREE.Color('#1a3a7a'), metalness: 0.55, roughness: 0.45, clearcoat: 0.4, transparent: true, opacity: 0.55 });
const slabs = [[-4.2, 1.6, -4.5], [3.8, -1.8, -5.2], [5.4, 2.4, -7], [-5.6, -2.6, -6.5], [0.6, 3.9, -8]].map((p, i) => {
  const m = new THREE.Mesh(new THREE.BoxGeometry(6 + i, 0.07, 0.03), slabMat);
  m.position.set(...p); m.rotation.z = Math.PI / 4; scene.add(m); return m;
});
// partículas douradas (poeira de luz)
let seed = 7; const rnd = () => ((seed = (seed * 16807) % 2147483647) / 2147483647);
const NP = 520, base = new Float32Array(NP * 3), vel = new Float32Array(NP * 3);
for (let i = 0; i < NP; i++) {
  base[i * 3] = (rnd() - 0.5) * 16; base[i * 3 + 1] = (rnd() - 0.5) * 9; base[i * 3 + 2] = -7 + rnd() * 9;
  vel[i * 3] = (rnd() - 0.5) * 0.06; vel[i * 3 + 1] = 0.02 + rnd() * 0.06; vel[i * 3 + 2] = (rnd() - 0.5) * 0.04;
}
const pGeo = new THREE.BufferGeometry(); pGeo.setAttribute('position', new THREE.BufferAttribute(new Float32Array(NP * 3), 3));
const pMat = new THREE.PointsMaterial({ color: new THREE.Color(1.4, 1.05, 0.5), size: 0.028, transparent: true, opacity: 0, depthWrite: false, blending: THREE.AdditiveBlending });
scene.add(new THREE.Points(pGeo, pMat));

// ---------- luzes ----------
const key = new THREE.SpotLight(0xfff1d6, 0, 30, 0.5, 0.6, 1.2); key.position.set(3.5, 4.5, 6.5); scene.add(key, key.target);
const rim = new THREE.PointLight(0xffe2a8, 0, 12, 1.6); scene.add(rim);
const sweep = new THREE.PointLight(0xfff4dc, 0, 9, 1.4); scene.add(sweep);

// ---------- pós-produção ----------
const rt = new THREE.WebGLRenderTarget(W, H, { samples: 4, type: THREE.HalfFloatType });
const composer = new EffectComposer(renderer, rt);
composer.addPass(new RenderPass(scene, camera));
const bokeh = new BokehPass(scene, camera, { focus: 1, aperture: 0.004, maxblur: 0.008 });
composer.addPass(bokeh);
const bloom = new UnrealBloomPass(new THREE.Vector2(W, H), 0.35, 0.55, 0.82);
composer.addPass(bloom);
const grade = new ShaderPass({
  uniforms: { tDiffuse: { value: null }, uT: { value: 0 }, uFlash: { value: 0 } },
  vertexShader: 'varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix*modelViewMatrix*vec4(position,1.); }',
  fragmentShader: `uniform sampler2D tDiffuse; uniform float uT; uniform float uFlash; varying vec2 vUv;
    float h(vec2 p){ return fract(sin(dot(p, vec2(12.9898,78.233)) + uT*61.7) * 43758.5453); }
    void main(){ vec4 c = texture2D(tDiffuse, vUv);
      vec2 q = vUv - 0.5; float v = smoothstep(0.95, 0.25, length(q*vec2(1.0,1.25)));
      c.rgb *= mix(0.55, 1.0, v);
      c.rgb += vec3(1.0,0.9,0.7) * uFlash;
      c.rgb += (h(vUv*vec2(1920.,1080.)) - 0.5) * 0.012;
      gl_FragColor = c; }`,
});
composer.addPass(grade);
composer.addPass(new OutputPass());

// ---------- animação ----------
function wordAnim(w, tin, tout, opts = {}) {
  const { stagger = 0.05, dur = 0.55, rise = 0.35, spread = 0.25, z0 = 0 } = opts;
  w.letters.forEach((h, i) => {
    const a = tin + i * stagger;
    const k = eo5(seg(t_, a, a + dur));
    const o = 1 - eio(seg(t_, tout + i * stagger * 0.5, tout + 0.35 + i * stagger * 0.5));
    const vis = k * o;
    h.visible = vis > 0.002;
    h.position.x = h.userData.x * (1 + spread * (1 - k) + 0.15 * (1 - o));
    h.position.y = -rise * (1 - k) + 0.12 * (1 - o);
    h.position.z = z0 * (1 - k);
    h.rotation.x = -0.9 * (1 - k);
    h.children[0].material.opacity = vis;
    h.children[0].material.transparent = true;
    h.userData.vis = vis;
  });
}
let t_ = 0;
const tgt = V(0, 0, 0);

function faceCamera(grp, pos) {
  grp.position.copy(pos);
  grp.quaternion.copy(camera.quaternion);
}

window.renderAt = (t) => {
  t_ = t;
  // --- câmera por plano ---
  let pos, look, fov = 32, macro = false, focus = 6;
  if (t < 2.5) {                       // 1. silhueta revelada pelo feixe
    const k = eio(seg(t, 0, 2.5));
    pos = V(0, -0.25, lerp(7.8, 6.9, k)); look = V(0, 0, 0); fov = 32;
  } else if (t < 3.75) {               // 2a. close extremo: quina chanfrada da haste
    const k = eio(seg(t, 2.5, 3.75));
    pos = vl(V(-1.72, 1.5, 1.05), V(-1.32, 0.98, 0.98), k); look = vl(V(-1.08, 0.98, 0.2), V(-0.84, 0.58, 0.2), k);
    fov = 20; macro = true;
  } else if (t < 5.0) {                // 2b. close extremo: faixa diagonal e o vão
    const k = eio(seg(t, 3.75, 5.0));
    pos = vl(V(1.0, -0.35, 1.15), V(0.25, 0.5, 1.0), k); look = vl(V(0.2, 0.05, 0.2), V(-0.35, 0.55, 0.2), k);
    fov = 22; macro = true;
  } else if (t < 8.4) {                // 3. órbita: o símbolo se abre em 4 peças e se reconecta
    const k = eio(seg(t, 5.0, 8.4));
    const ang = lerp(-1.15, 0.42, k), r = lerp(8.2, 7.2, k);
    pos = V(Math.sin(ang) * r, lerp(1.4, 0.2, k), Math.cos(ang) * r); look = V(0, 0, 0); fov = 32;
  } else if (t < 10.7) {               // 4. rotação em câmera lenta
    const k = eio(seg(t, 8.4, 10.7));
    pos = vl(V(1.3, 0.55, 6.9), V(0.5, 0.05, 7.6), k); look = V(0, -0.15, 0); fov = 30;
  } else {                             // 5. fechamento centralizado
    const k = eio(seg(t, 10.7, 11.9));
    pos = vl(V(0.5, 0.05, 7.6), V(0, -0.12, 9.2), k); look = vl(V(0, -0.15, 0), V(0, -0.12, 0), k);
    fov = lerp(30, 28.2, eio(seg(t, 11.9, 15)));
  }
  camera.position.copy(pos); camera.fov = fov; camera.updateProjectionMatrix(); camera.lookAt(look);
  camera.updateMatrixWorld();
  tgt.copy(look);
  bgMat.uniforms.uDir.value.copy(look).sub(pos).normalize();
  bg.position.copy(pos);

  // --- reflexos: o estúdio gira devagar (luz escorrendo no metal) ---
  scene.environmentRotation.y = 0.35 * Math.sin(t * 0.55) + (t > 2.5 && t < 5 ? (t - 2.5) * 0.45 : 0) + (t > 13.3 ? Math.sin(Math.PI * seg(t, 13.3, 14.5)) * 0.55 : 0);
  const env = t < 2.5 ? lerp(0.02, 1, eio(seg(t, 1.55, 2.5))) : 1;
  gold.envMapIntensity = env; gold.clearcoat = 0.35 * env; goldText.envMapIntensity = 1;

  // --- feixe e luzes do plano 1 ---
  const bx = lerp(-9, 9, eio(seg(t, 0.15, 2.45)));
  beam.position.set(bx * 0.25, 0.2, -1.6); beam.rotation.set(0, 0, -0.32);
  beam.scale.x = 1;
  beamMat.uniforms.uI.value = (seg(t, 0.05, 0.5) * (1 - seg(t, 2.1, 2.5))) * 1.25;
  beam.position.x = bx;
  beam.visible = t < 2.5;
  rim.position.set(bx * 0.5, 0.6 + bx * -0.12, -2.2); rim.intensity = t < 2.5 ? 12 * beamMat.uniforms.uI.value : 0;
  key.intensity = t < 2.5 ? 140 * eio(seg(t, 1.6, 2.45)) : (t < 5 ? 60 : 140);
  key.position.set(3.5, 4.5, 6.5); key.target.position.set(0, 0, 0);
  sweep.intensity = t > 13.2 ? 10 * Math.sin(Math.PI * seg(t, 13.2, 14.6)) : 0;
  sweep.position.set(lerp(-4, 4, eio(seg(t, 13.2, 14.6))), 0.8, 2.2);
  bgMat.uniforms.uB.value = t < 2.5 ? lerp(0.15, 1, eio(seg(t, 0.2, 2.4))) : 1;

  // --- o N ---
  const ex = eo(seg(t, 5.15, 6.05)) * (1 - eio(seg(t, 6.55, 7.4)));
  pieces.forEach((m, i) => {
    m.position.copy(m.userData.home).addScaledVector(OUT[i], 0.62 * ex);
    m.rotation.set(SPIN[i].x * ex, SPIN[i].y * ex, SPIN[i].z * ex);
  });
  let ry = 0;
  if (t >= 8.4 && t < 10.7) ry = lerp(-0.62, 0.38, eio(seg(t, 8.4, 10.7)));
  if (t >= 10.7) ry = lerp(0.38, 0, eio(seg(t, 10.7, 11.9)));
  if (t >= 5.0 && t < 8.4) ry = 0.18 * Math.sin((t - 5) * 1.2);
  logo.rotation.set(0, ry, 0);
  const fin = eio(seg(t, 10.7, 11.9));
  logo.scale.setScalar(lerp(1, 0.78, fin));
  logo.position.set(0, lerp(0, 0.66, fin), 0);

  // --- flash na reconexão (7.4 s) ---
  const fl = Math.exp(-Math.max(0, t - 7.4) * 9) * (t >= 7.4 ? 1 : 0);
  grade.uniforms.uFlash.value = 0.06 * fl;
  bloom.strength = 0.35 + 0.7 * fl + (t > 13.2 ? 0.12 * Math.sin(Math.PI * seg(t, 13.2, 14.6)) : 0);
  renderer.toneMappingExposure = 1.0 + 0.15 * fl;

  // --- tipografia cinética ---
  const right = V(1, 0, 0).applyQuaternion(camera.quaternion);
  const up = V(0, 1, 0).applyQuaternion(camera.quaternion);
  const fwd = V(0, 0, -1).applyQuaternion(camera.quaternion);
  // "4 PEÇAS" à esquerda enquanto as peças se abrem
  faceCamera(w1.grp, tgt.clone().addScaledVector(right, -2.45).addScaledVector(up, 1.3).addScaledVector(fwd, -0.6));
  wordAnim(w1, 5.35, 6.75, { stagger: 0.06, z0: 1.2 });
  // "1 CONEXÃO" à direita, logo depois do encaixe
  faceCamera(w2.grp, tgt.clone().addScaledVector(right, 0.95).addScaledVector(up, -1.6).addScaledVector(fwd, -0.6));
  wordAnim(w2, 7.42, 8.2, { stagger: 0.045, z0: 1.2 });
  // "NOVO SÍMBOLO" sob o N na rotação lenta
  faceCamera(w3.grp, V(0, -1.62, 0.6));
  w3.grp.quaternion.copy(camera.quaternion);
  wordAnim(w3, 8.7, 10.35, { stagger: 0.035, rise: 0.12, spread: 0.6 });
  // NEXOMP voa até o lugar; depois o slogan e a linha
  wNexomp.grp.position.set(0, -1.28, 0); wNexomp.grp.quaternion.identity();
  wNexomp.letters.forEach((h, i) => {
    const a = 10.85 + i * 0.075;
    const k = eo5(seg(t, a, a + 0.9));
    h.visible = k > 0.002;
    h.position.set(h.userData.x * (1 + 0.5 * (1 - k)), -0.5 * (1 - k), 3.2 * (1 - k));
    h.rotation.set(-1.3 * (1 - k), 0.4 * (1 - k) * (i < 3 ? -1 : 1), 0);
  });
  const rk = eio(seg(t, 12.0, 12.6));
  rule.position.set(0, -1.52, 0); rule.scale.set(1.3 * rk + 0.0001, 1, 1); rule.material.opacity = 0.9 * rk; rule.visible = rk > 0;
  wSlogan.grp.position.set(0, -1.86, 0); wSlogan.grp.quaternion.identity();
  wSlogan.letters.forEach((h, i) => {
    const a = 12.35 + i * 0.03;
    const k = eo(seg(t, a, a + 0.45));
    h.visible = k > 0.002;
    h.position.y = -0.06 * (1 - k);
    h.position.x = h.userData.x;
    h.children[0].material.opacity = k;
  });

  // --- abstratos ---
  const ab = t < 2.5 ? 0 : t < 5 ? 0.2 : 1;
  rings.forEach((r, i) => {
    r.rotation.set(1.15 + 0.12 * i + 0.05 * Math.sin(t * 0.4 + i), 0.25 * i + t * (0.05 + 0.02 * i), t * 0.03 * (i % 2 ? -1 : 1));
    r.material.opacity = ab * (0.22 - 0.05 * i) * (t > 11.9 ? lerp(1, 0.45, seg(t, 11.9, 12.8)) : 1);
  });
  slabs.forEach((s, i) => { s.position.y += 0; s.rotation.x = 0.2 * Math.sin(t * 0.3 + i); s.visible = t > 2.5; });
  const arr = pGeo.attributes.position.array;
  for (let i = 0; i < NP * 3; i += 3) {
    arr[i] = base[i] + vel[i] * t * 4; arr[i + 1] = ((base[i + 1] + vel[i + 1] * t * 4 + 4.5) % 9) - 4.5; arr[i + 2] = base[i + 2] + vel[i + 2] * t * 4;
  }
  pGeo.attributes.position.needsUpdate = true;
  pMat.opacity = t < 2.5 ? 0.25 * seg(t, 0.5, 2.5) : 0.55;

  // --- profundidade de campo só nos closes ---
  bokeh.enabled = macro;
  if (macro) {
    bokeh.uniforms.focus.value = pos.distanceTo(look);
    bokeh.uniforms.aperture.value = 0.012;
    bokeh.uniforms.maxblur.value = 0.012;
  }
  grade.uniforms.uT.value = t;
  composer.render();
  return true;
};

// foto de perfil: N centralizado, sem textos; v = 'frente' ou 'angulo'
window.renderProfile = (v) => {
  window.renderAt(9.6);                       // luz e ambiente do plano da rotação lenta
  [w1, w2, w3, wNexomp, wSlogan].forEach((w) => w.letters.forEach((h) => (h.visible = false)));
  rule.visible = false;
  pieces.forEach((m) => { m.position.copy(m.userData.home); m.rotation.set(0, 0, 0); });
  logo.position.set(0, 0, 0); logo.scale.setScalar(1);
  logo.rotation.set(v === 'angulo' ? 0.06 : 0, v === 'angulo' ? -0.38 : 0, 0);
  camera.fov = 34.5; camera.position.set(v === 'angulo' ? 0.35 : 0, 0.05, 8); camera.updateProjectionMatrix(); camera.lookAt(0, 0, 0); camera.updateMatrixWorld();
  bgMat.uniforms.uDir.value.set(0, 0, -1); bg.position.copy(camera.position);
  scene.environmentRotation.y = v === 'angulo' ? 0.55 : 0.3;
  rings.forEach((r) => (r.material.opacity = 0));
  slabs.forEach((s) => (s.visible = false));
  pMat.opacity = 0.35;
  bloom.strength = 0.3; grade.uniforms.uFlash.value = 0; renderer.toneMappingExposure = 1.0;
  bokeh.enabled = false;
  composer.render();
  return true;
};
window.ready = true;
