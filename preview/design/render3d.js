/* Myshuf "Design your own": build a true-size 3D model of the shopper's design in the browser,
   show it in 3D and, on phones, open it in augmented reality (iPhone Quick Look / Android WebXR). */
import * as THREE from '/design/vendor/three.core.min.js';
import { GLTFExporter } from '/design/vendor/GLTFExporter.js';
import { RoundedBoxGeometry } from '/design/vendor/RoundedBoxGeometry.js';

const C = window.CFG;
const cm = (v) => v / 100;
const texCache = {};
function stoneTex(id) {
  if (!texCache[id]) {
    texCache[id] = new THREE.TextureLoader().loadAsync(C.texUrl(id)).then((t) => {
      t.colorSpace = THREE.SRGBColorSpace; t.userData.mimeType = 'image/jpeg'; return t;
    });
  }
  return texCache[id];
}
function shadeHex(hex, k) {
  const n = parseInt(hex.slice(1), 16); let r = n >> 16, g = (n >> 8) & 255, b = n & 255;
  const f = (c) => Math.round(k < 0 ? c * (1 + k) : c + (255 - c) * k);
  return new THREE.Color(`rgb(${f(r)},${f(g)},${f(b)})`);
}
const fabricMat = (hex, k) => new THREE.MeshStandardMaterial({ color: shadeHex(hex, k), roughness: 0.93, metalness: 0 });
function metalMat(kind) {
  if (kind === 'brass' || kind === 'bBrass') return new THREE.MeshStandardMaterial({ color: 0xb8964f, roughness: 0.32, metalness: 0.85 });
  if (kind === 'oak' || kind === 'bOak') return new THREE.MeshStandardMaterial({ color: 0xb98a56, roughness: 0.7, metalness: 0 });
  return new THREE.MeshStandardMaterial({ color: 0x1d1d1f, roughness: 0.45, metalness: 0.6 });
}
// rounded box from a plan rectangle (cm): x,y = plan position (y = depth), z0..z1 = height
function pbox(root, r, z0, z1, mat, rad, off) {
  const [x, y, w, h] = r; if (w <= 0 || h <= 0 || z1 <= z0) return;
  const R = Math.max(0.1, Math.min(rad || 0.5, w / 2 - 0.05, h / 2 - 0.05, (z1 - z0) / 2 - 0.05));
  const m = new THREE.Mesh(new RoundedBoxGeometry(cm(w), cm(z1 - z0), cm(h), 3, cm(R)), mat);
  m.position.set(cm(x + w / 2 - off.x), cm((z0 + z1) / 2), cm(y + h / 2 - off.y)); root.add(m);
}

/* ---------- sofa ---------- */
function buildSofa() {
  const S = C.S, d = S.depth === 'deep' ? 110 : 95, bk = 22, ar = 18, A = S.A, B = S.B, Cc = S.C, sh = S.shape;
  const col = C.FAB[S.fabric][S.col][1];
  let frame = [], back = [], arms = [], seats = [];
  if (sh === 'straight') { frame = [[0, 0, A, d]]; back = [[0, 0, A, bk]]; arms = [[0, 0, ar, d], [A - ar, 0, ar, d]]; seats = [[ar, bk, A - 2 * ar, d - bk, 'h']]; }
  if (sh === 'lcorner') { frame = [[0, 0, A, d], [A - d, 0, d, B]]; back = [[0, 0, A, bk], [A - bk, 0, bk, B]]; arms = [[0, 0, ar, d], [A - d, B - ar, d, ar]]; seats = [[ar, bk, A - bk - ar, d - bk, 'h'], [A - d, d, d - bk, B - ar - d, 'v']]; }
  if (sh === 'ucorner') { frame = [[0, 0, A, d], [0, 0, d, B], [A - d, 0, d, Cc]]; back = [[0, 0, A, bk], [0, 0, bk, B], [A - bk, 0, bk, Cc]]; arms = [[0, B - ar, d, ar], [A - d, Cc - ar, d, ar]]; seats = [[bk, bk, A - 2 * bk, d - bk, 'h'], [bk, d, d - bk, B - ar - d, 'v'], [A - d, d, d - bk, Cc - ar - d, 'v']]; }
  const D = Math.max(d, sh === 'straight' ? d : Math.max(B, sh === 'ucorner' ? Cc : 0));
  const off = { x: A / 2, y: D / 2 }, root = new THREE.Group();
  const hidden = S.legs === 'hidden', lg = hidden ? 6 : 13, fz = lg + 18, sz = fz + 14, armT = lg + 47, backT = lg + 52, cushT = lg + 63;
  frame.forEach((r) => pbox(root, r, lg, fz, fabricMat(col, -0.16), 3, off));
  back.forEach((r) => pbox(root, r, fz - 1, backT, fabricMat(col, -0.08), 4, off));
  arms.forEach((r) => pbox(root, r, lg, armT, fabricMat(col, -0.12), 6, off));
  const seatM = fabricMat(col, 0.05), cushM = fabricMat(col, 0.02);
  seats.forEach(([x, y, w, h, o]) => {
    const len = o === 'h' ? w : h, n = Math.max(1, Math.round(len / 80)), u = len / n;
    const backLeft = o === 'v' && x < A / 2;
    for (let i = 0; i < n; i++) {
      const r = o === 'h' ? [x + i * u + 0.6, y, u - 1.2, h] : [x, y + i * u + 0.6, w, u - 1.2];
      pbox(root, r, fz, sz, seatM, 5, off);
      const c = o === 'h' ? [r[0], y, r[2], 18] : backLeft ? [x, r[1], 18, r[3]] : [x + w - 18, r[1], 18, r[3]];
      pbox(root, c, sz - 1, cushT, cushM, 7, off);
    }
  });
  if (hidden) {
    frame.forEach(([x, y, w, h]) => pbox(root, [x + 6, y + 6, w - 12, h - 12], 0, lg, new THREE.MeshStandardMaterial({ color: 0x2a2622, roughness: 0.8 }), 0.5, off));
  } else {
    const lm = metalMat(S.legs), pts = [], rad = S.legs === 'oak' ? 2.6 : 1.6;
    frame.forEach(([x, y, w, h]) => [[x + 6, y + 6], [x + w - 6, y + 6], [x + 6, y + h - 6], [x + w - 6, y + h - 6]].forEach((p) => { if (!pts.some((q) => Math.hypot(q[0] - p[0], q[1] - p[1]) < 12)) pts.push(p); }));
    pts.forEach(([x, y]) => {
      const m = new THREE.Mesh(new THREE.CylinderGeometry(cm(rad), cm(rad * (S.legs === 'oak' ? 0.75 : 1)), cm(lg), 20), lm);
      m.position.set(cm(x - off.x), cm(lg / 2), cm(y - off.y)); root.add(m);
    });
  }
  const label = `A ${A}${sh !== 'straight' ? ' · B ' + B : ''}${sh === 'ucorner' ? ' · C ' + Cc : ''} ${C.T('cm')} · ${C.T('depth')} ${d} ${C.T('cm')}`;
  return { root, label };
}

/* ---------- stone table ---------- */
function planarUV(geo, L, W) {
  const p = geo.attributes.position, uv = new Float32Array(p.count * 2);
  for (let i = 0; i < p.count; i++) { uv[2 * i] = p.getX(i) / L + 0.5; uv[2 * i + 1] = 0.5 - p.getZ(i) / W; }
  geo.setAttribute('uv', new THREE.BufferAttribute(uv, 2));
}
async function buildTable() {
  const S = C.S, t = C.TT[S.ttype], sh = S.tshape;
  const Lc = sh === 'round' ? S.D : S.L, Wc = sh === 'round' ? S.D : sh === 'square' ? S.L : S.W, h = t.h;
  const th = S.edge === 'eBull' ? 4 : 3, L = cm(Lc), W = cm(Wc), TH = cm(th), H = cm(h);
  const tex = await stoneTex(S.stone);
  const stoneM = new THREE.MeshStandardMaterial({ map: tex, roughness: 0.18, metalness: 0 });
  const root = new THREE.Group();
  const edgeR = S.edge === 'eBull' ? th / 2 - 0.05 : S.edge === 'eBevel' ? 0.9 : 0.15;
  let top;
  if (sh === 'rect' || sh === 'square') {
    top = new RoundedBoxGeometry(L, TH, W, 4, cm(edgeR));
  } else {
    const rx = L / 2, ry = W / 2, b = cm(edgeR);
    const shp = new THREE.Shape(); shp.absellipse(0, 0, rx - b, ry - b, 0, Math.PI * 2, false, 0);
    top = new THREE.ExtrudeGeometry(shp, { depth: Math.max(0.001, TH - 2 * b), bevelEnabled: true, bevelThickness: b, bevelSize: b, bevelSegments: S.edge === 'eBull' ? 6 : 2, curveSegments: 96 });
    top.rotateX(-Math.PI / 2); top.translate(0, -(TH - 2 * b) / 2, 0); top.computeVertexNormals();
  }
  planarUV(top, L, W);
  const tm = new THREE.Mesh(top, stoneM); tm.position.y = H - TH / 2; root.add(tm);
  const baseH = H - TH;
  if (S.base === 'bStone') {
    let g;
    if (sh === 'round') g = new THREE.CylinderGeometry(L * 0.22, L * 0.25, baseH, 64);
    else g = new RoundedBoxGeometry(Math.min(L * 0.42, 0.9), baseH, Math.min(W * 0.45, 0.5), 2, 0.004);
    const m = new THREE.Mesh(g, stoneM); m.position.y = baseH / 2; root.add(m);
  } else {
    const mm = metalMat(S.base);
    if (sh === 'round' && S.ttype !== 'console') {
      const col = new THREE.Mesh(new THREE.CylinderGeometry(cm(S.base === 'bOak' ? 7 : 3.5), cm(S.base === 'bOak' ? 7 : 3.5), baseH - 0.02, 32), mm);
      col.position.y = (baseH - 0.02) / 2 + 0.02; root.add(col);
      const foot = new THREE.Mesh(new THREE.CylinderGeometry(L * 0.22, L * 0.22, 0.02, 64), mm); foot.position.y = 0.01; root.add(foot);
    } else {
      const w = cm(S.base === 'bOak' ? 6 : 3.2);
      let px, pz;
      if (sh === 'oval') { px = L / 2 * 0.62; pz = W / 2 * 0.55; }
      else { const ins = cm(Math.min(10, Lc * 0.06)); px = L / 2 - ins - w / 2; pz = W / 2 - ins - w / 2; }
      [[-px, -pz], [px, -pz], [-px, pz], [px, pz]].forEach(([x, z]) => {
        const m = new THREE.Mesh(new THREE.BoxGeometry(w, baseH, w), mm); m.position.set(x, baseH / 2, z); root.add(m);
      });
      if (S.base !== 'bOak') {
        const a = cm(2.2), y = baseH - a / 2;
        [[0, -pz, 2 * px, w], [0, pz, 2 * px, w], [-px, 0, w, 2 * pz], [px, 0, w, 2 * pz]].forEach(([x, z, sx, sz]) => {
          const m = new THREE.Mesh(new THREE.BoxGeometry(sx, a, sz), mm); m.position.set(x, y, z); root.add(m);
        });
      }
    }
  }
  const size = sh === 'round' ? `Ø ${Lc}` : sh === 'square' ? `${Lc} × ${Lc}` : `${Lc} × ${Wc}`;
  return { root, label: `${size} · H ${h} ${C.T('cm')}` };
}

/* ---------- export + viewer ---------- */
let lastUrl = null, usdz = null, usdzKey = '', busy = 0;
const isIOS = () => /iPhone|iPad|iPod/.test(navigator.userAgent) || (navigator.maxTouchPoints > 1 && /Macintosh/.test(navigator.userAgent));
const isPhone = () => /iPhone|iPad|iPod|Android/i.test(navigator.userAgent) || (navigator.maxTouchPoints > 1 && /Macintosh/.test(navigator.userAgent));
const $ = (id) => document.getElementById(id);

async function makeGLB() {
  const { root, label } = C.S.kind === 'sofa' ? buildSofa() : await buildTable();
  const scene = new THREE.Scene(); root.name = 'MyshufDesign'; scene.add(root);
  const glb = await new GLTFExporter().parseAsync(scene, { binary: true });
  return { url: URL.createObjectURL(new Blob([glb], { type: 'model/gltf-binary' })), label, bytes: glb.byteLength };
}

function sheetHTML() {
  const T = C.T;
  return `<div class="r3-top"><button class="r3-x" id="r3x" aria-label="${T('close')}">✕</button><div class="r3-tt"><b>${T('r3Title')}</b><small id="r3sub"></small></div><span style="width:40px"></span></div>
  <div class="r3-stage"><model-viewer id="r3mv" camera-controls auto-rotate auto-rotate-delay="1500" rotation-per-second="16deg" interaction-prompt="none" shadow-intensity="1.1" shadow-softness="0.9" exposure="1.05" environment-image="neutral" ${isPhone() ? 'ar ar-modes="webxr quick-look" ar-scale="fixed"' : ''} alt="${T('r3Title')}"><span slot="ar-button"></span><span slot="progress-bar"></span></model-viewer>
  <div class="r3-wait" id="r3wait"><span class="r3-spin"></span>${T('r3Prep')}</div><span class="r3-dim" id="r3dim"></span></div>
  <p class="r3-hint">${T('r3Hint')}</p>
  <div class="r3-cta">${isPhone() ? `<button class="btn gold" id="r3ar" disabled><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><path d="M4 8h3l2-3h6l2 3h3v11H4z"/><circle cx="12" cy="13" r="3.5"/></svg>${T('r3Room')}</button>` : ''}<button class="btn out" id="r3q">${T('quote')}</button></div>
  <p class="r3-no" id="r3no" hidden>${T('r3No')}</p>`;
}

async function prepUSDZ(mv, key) {
  if (!isIOS() || typeof mv.prepareUSDZ !== 'function') return;
  try {
    const u = await mv.prepareUSDZ();
    if (key !== usdzKey) { URL.revokeObjectURL(u); return; }
    if (usdz) URL.revokeObjectURL(usdz); usdz = u;
  } catch (e) { console.warn('usdz', e); }
}

function openAR(mv) {
  if (isIOS() && usdz) {
    const a = document.createElement('a'); a.setAttribute('rel', 'ar'); a.setAttribute('download', 'myshuf-design.usdz');
    a.href = usdz + '#allowsContentScaling=0'; a.appendChild(document.createElement('img')); a.style.display = 'none';
    document.body.appendChild(a); a.click(); setTimeout(() => a.remove(), 1500); return;
  }
  if (mv.canActivateAR) mv.activateAR(); else $('r3no').hidden = false;
}

export async function openRender() {
  const ov = $('r3ov'); ov.innerHTML = `<div class="r3" role="dialog" aria-modal="true">${sheetHTML()}</div>`;
  ov.classList.add('on'); document.documentElement.style.overflow = 'hidden';
  const close = () => { ov.classList.remove('on'); document.documentElement.style.overflow = ''; busy++; };
  $('r3x').onclick = close; ov.onclick = (e) => { if (e.target === ov) close(); };
  $('r3q').onclick = () => { close(); C.openQ('quote'); };
  const n = ++busy; const mv = $('r3mv');
  const { url, label, bytes } = await makeGLB();
  if (n !== busy) { URL.revokeObjectURL(url); return; }
  if (lastUrl) URL.revokeObjectURL(lastUrl); lastUrl = url; usdzKey = url;
  $('r3sub').textContent = (C.S.kind === 'sofa' ? C.T('tSofa') : C.T(C.S.ttype)) + ' · ' + C.T('aed') + ' ' + C.fmt(C.price());
  $('r3dim').textContent = `${label} · ${C.T('r3Exact')}`;
  window.__r3 = { bytes, label };
  mv.addEventListener('load', async () => {
    $('r3wait').classList.add('off');
    try { const d = mv.getDimensions(); window.__r3.dims = [d.x, d.y, d.z].map((v) => +v.toFixed(3)); } catch (e) {}
    await prepUSDZ(mv, url);
    if (n !== busy) return;
    window.__r3.ready = true; window.__r3.usdz = usdz;
    const b = $('r3ar'); if (b) { b.disabled = false; b.onclick = () => openAR(mv); }
  }, { once: true });
  mv.src = url;
}
window.myshufRender = openRender;
