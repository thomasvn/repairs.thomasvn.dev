import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { cars, entries } from './entries.js';

const $ = (id) => document.getElementById(id);
const ACCENT = 0xc2410c;
const usd = (n) => n.toLocaleString('en-US', { style: 'currency', currency: 'USD' });
// Older entries may lack a receipt: unknown miles or cost show as "?"
const partsTotal = (entry) => (entry.cost.length ? usd(entry.cost.reduce((sum, [, n]) => sum + n, 0)) : '?');
const miles = (entry) => entry.miles?.toLocaleString() ?? '?';

// One renderer for the whole page; each entry swaps in its scene
const canvas = $('canvas');
const renderer = new THREE.WebGLRenderer({ antialias: true });
renderer.setPixelRatio(devicePixelRatio);
canvas.append(renderer.domElement);
const camera = new THREE.PerspectiveCamera(40, 1, 0.01, 20);
const controls = new OrbitControls(camera, renderer.domElement);
const world = new THREE.Scene();
world.background = new THREE.Color(0xffffff);
world.add(new THREE.HemisphereLight(0xffffff, 0x8899aa, 2), new THREE.DirectionalLight(0xffffff, 2));
world.add(new THREE.GridHelper(4, 40, 0xd4d4d4, 0xeeeeee));

let current; // { scene, entry }

function resize() {
  renderer.setSize(canvas.clientWidth, canvas.clientHeight);
  camera.aspect = canvas.clientWidth / canvas.clientHeight;
  camera.updateProjectionMatrix();
}
addEventListener('resize', resize);
renderer.setAnimationLoop(() => {
  controls.update();
  renderer.render(world, camera);
});

let selected;
function select(part) {
  const { scene, entry } = current;
  if (part === selected) part = undefined; // picking the same part again unselects it
  selected = part;
  // Ghost every other part so the selected one stands out; no selection shows everything
  scene.root.traverse((m) => {
    if (!m.material) return;
    const on = !part || m.userData.part === part;
    m.userData.opacity ??= m.material.opacity;
    m.material.transparent = true;
    m.material.opacity = on ? m.userData.opacity : m.userData.opacity * 0.3;
    m.material.depthWrite = on && m.userData.opacity === 1;
  });
  document.querySelectorAll('#parts button').forEach((b) => b.classList.toggle('selected', b.dataset.part === part));
  const p = scene.parts[part];
  const price = entry.price?.[part] ? ` · ${entry.price[part]}` : '';
  $('part-info').innerHTML = p
    ? `<strong>${p.name}</strong>${entry.replaced.includes(part) ? `<span class="badge">replaced${price}</span>` : ''}<p>${p.job}</p>`
    : '<span class="muted">Click a part to see what it does. Click empty space to show every part. Drag to rotate, scroll to zoom.</span>';
}

// Click (not drag) on the canvas picks the part under the cursor; see-through shells are skipped
let downAt;
renderer.domElement.onpointerdown = (e) => (downAt = [e.clientX, e.clientY]);
renderer.domElement.onpointerup = (e) => {
  if (!downAt || Math.hypot(e.clientX - downAt[0], e.clientY - downAt[1]) > 4) return;
  const r = renderer.domElement.getBoundingClientRect();
  const ray = new THREE.Raycaster();
  ray.setFromCamera(new THREE.Vector2(((e.clientX - r.left) / r.width) * 2 - 1, -((e.clientY - r.top) / r.height) * 2 + 1), camera);
  const hit = ray.intersectObject(current.scene.root).find((h) => h.object.userData.opacity === 1);
  select(hit?.object.userData.part);
};

async function show(entry) {
  const mod = await import(`./scenes/${entry.scene}.js`);
  if (location.hash !== `#${entry.id}`) return; // user moved on while the scene loaded
  if (current) world.remove(current.scene.root);
  const scene = { ...mod, ...mod.build() };
  current = { scene, entry };
  world.add(scene.root);
  scene.root.traverse((m) => {
    if (entry.replaced.includes(m.userData.part) && !m.material.transparent) m.material.color.setHex(ACCENT);
  });
  camera.position.copy(scene.camera);
  controls.target.copy(scene.target);
  $('controls').innerHTML = mod.sliders
    .map((name) => `<label>${name} <input type="range" min="-1" max="1" step="0.01" value="0" /></label>`)
    .join('');
  const inputs = [...$('controls').querySelectorAll('input')];
  inputs.forEach((input) => (input.oninput = () => scene.update(...inputs.map((i) => +i.value))));
  document.body.classList.remove('home');
  resize();

  document.querySelectorAll('nav a').forEach((a) => a.classList.toggle('active', a.hash === `#${entry.id}`));
  $('entry-head').innerHTML = `<small>${entry.car} · ${entry.date} · ${miles(entry)} mi</small><h1>${entry.title}</h1><p class="muted">${mod.title}</p><p class="legend">Replaced parts</p>`;
  const ids = Object.keys(mod.parts).sort((a, b) => entry.replaced.includes(b) - entry.replaced.includes(a));
  $('parts').innerHTML = ids
    .map((id) => `<button data-part="${id}" class="${entry.replaced.includes(id) ? 'replaced' : ''}">${mod.parts[id].name}</button>`)
    .join('');
  $('parts').onclick = (e) => e.target.dataset.part && select(e.target.dataset.part);
  $('entry-body').innerHTML = `
    <h2>Why</h2><p>${entry.why}</p>
    <h2>Notes</h2><ul>${entry.notes.map((n) => `<li>${n}</li>`).join('')}</ul>
    <h2>Parts cost</h2><table class="cost">
      ${entry.cost.map(([item, n]) => `<tr><td>${item}</td><td>${usd(n)}</td></tr>`).join('')}
      <tr><th>Total</th><th>${partsTotal(entry)}</th></tr></table>`;
  select();
}

$('entries').innerHTML = cars
  .map((car) => {
    const list = entries.filter((e) => e.car === car);
    const links = list.map((e) => `<a href="#${e.id}">${e.title}<small>${e.date}</small></a>`).join('');
    return `<h2>${car}</h2>${links || '<p class="muted">No repairs yet.</p>'}`;
  })
  .join('');

function showHome() {
  document.body.classList.add('home');
  document.querySelectorAll('nav a').forEach((a) => a.classList.remove('active'));
  const total = entries.flatMap((e) => e.cost).reduce((sum, [, n]) => sum + n, 0);
  $('entry-head').innerHTML = `<h1>All repairs</h1><p class="muted">${entries.length} repairs · ${usd(total)} in parts</p>`;
  // One table per car that has entries, under the car's name like the sidebar
  $('entry-body').innerHTML = cars
    .filter((car) => entries.some((e) => e.car === car))
    .map((car) => `<h2>${car}</h2><table>
      <tr><th>Date</th><th>Miles</th><th>Repair</th><th>Parts</th></tr>
      ${entries
        .filter((e) => e.car === car)
        .map((e) => `<tr><td>${e.date}</td><td>${miles(e)}</td><td><a href="#${e.id}">${e.title}</a></td><td>${partsTotal(e)}</td></tr>`)
        .join('')}</table>`)
    .join('');
}

const route = () => {
  const entry = entries.find((e) => `#${e.id}` === location.hash);
  entry ? show(entry) : showHome();
};
addEventListener('hashchange', route);
route();
