// Inline-4 engine (CX-5 2.5L style) cut open to show the oil system, built from primitives.
// Units are meters. +x = along the crankshaft, +y = up, +z = toward the intake side.
import * as THREE from 'three';

export const title = 'Engine oil system';
export const sliders = ['Crank'];

export const parts = {
  oil: {
    name: 'Engine oil',
    job: 'Sits in the pan, gets pumped to every moving part, then drains back. It keeps metal off metal, carries heat away and holds dirt until the filter catches it.',
  },
  filter: {
    name: 'Oil filter',
    job: 'Every drop of pumped oil passes through it on the way to the engine. Swapped at every oil change because it fills up with grit.',
  },
  drainPlug: { name: 'Drain plug', job: 'Bolt at the low point of the pan. Pull it and the old oil drains out.' },
  pan: { name: 'Oil pan', job: 'The tank at the bottom of the engine. Holds about 5 quarts on the CX-5.' },
  pickup: { name: 'Oil pickup', job: 'Straw dipping into the pan. The pump sucks oil up through it.' },
  pump: { name: 'Oil pump', job: 'Driven by the crankshaft. Pushes oil through the filter and up into the engine.' },
  gallery: {
    name: 'Oil passages',
    job: 'Drilled channels in the block and head. They carry pressurized oil to the crank, cam and cylinder walls.',
  },
  crank: { name: 'Crankshaft', job: 'Turns the pistons’ up-and-down into spinning. Rides on oil-fed bearings. Drag Crank to turn it.' },
  pistons: {
    name: 'Pistons & rods',
    job: 'Pushed down by burning fuel. Their rings scrape oil on the cylinder walls; carbon builds up there, which is what EPR cleans.',
  },
  cam: { name: 'Camshaft', job: 'Opens the valves. Sits at the top, so it is the last stop for oil and the first to starve if oil is low.' },
  fillCap: { name: 'Oil fill cap', job: 'Where new oil (and the MOA additive) goes in.' },
  block: { name: 'Engine block & head', job: 'Shown see-through so you can watch the parts inside.' },
};

const UP = new THREE.Vector3(0, 1, 0);
const v = (x, y, z) => new THREE.Vector3(x, y, z);

// Stretch a unit-height, y-aligned mesh so it spans a -> b.
function link(mesh, a, b) {
  const d = b.clone().sub(a);
  mesh.position.copy(a).addScaledVector(d, 0.5);
  mesh.quaternion.setFromUnitVectors(UP, d.clone().normalize());
  mesh.scale.y = d.length();
}

export function build() {
  const root = new THREE.Group();
  const metal = { color: 0x9aa1ab, metalness: 0.6, roughness: 0.4 };
  const oil = { color: 0xd4a017, roughness: 0.3 };
  const glass = (color) => ({ color, transparent: true, opacity: 0.15, depthWrite: false });
  const add = (geo, part, look = metal, pos) => {
    const mesh = new THREE.Mesh(geo, new THREE.MeshStandardMaterial(look));
    mesh.userData.part = part;
    if (pos) mesh.position.copy(pos);
    root.add(mesh);
    return mesh;
  };
  const rod = (r) => new THREE.CylinderGeometry(r, r, 1, 16);
  const pipe = (part, look, ...points) =>
    points.slice(1).forEach((p, i) => link(add(rod(0.012), part, look), points[i], p));

  // See-through shell: pan, block, head, valve cover
  add(new THREE.BoxGeometry(0.7, 0.12, 0.34), 'pan', glass(0x555b63), v(0, 0.06, 0));
  add(new THREE.BoxGeometry(0.7, 0.36, 0.3), 'block', glass(0x555b63), v(0, 0.3, 0));
  add(new THREE.BoxGeometry(0.7, 0.1, 0.3), 'block', glass(0x555b63), v(0, 0.53, 0));
  add(new THREE.BoxGeometry(0.66, 0.05, 0.26), 'block', glass(0x222222), v(0, 0.605, 0));

  add(new THREE.BoxGeometry(0.68, 0.05, 0.32), 'oil', oil, v(0, 0.03, 0));
  add(new THREE.CylinderGeometry(0.018, 0.018, 0.03, 16).rotateX(Math.PI / 2), 'drainPlug', metal, v(0.28, 0.02, 0.18));
  add(new THREE.CylinderGeometry(0.03, 0.03, 0.03, 24), 'fillCap', { color: 0xf5c518 }, v(0.2, 0.64, 0));
  add(new THREE.CylinderGeometry(0.045, 0.045, 0.11, 24).rotateX(Math.PI / 2), 'filter', { color: 0x1d4ed8 }, v(0.05, 0.25, 0.21));
  add(new THREE.BoxGeometry(0.06, 0.08, 0.1), 'pump', metal, v(-0.38, 0.15, 0.05));
  pipe('pickup', metal, v(-0.1, 0.035, 0), v(-0.1, 0.11, 0.08), v(-0.35, 0.11, 0.08));
  pipe('gallery', oil, v(-0.38, 0.19, 0.1), v(-0.38, 0.25, 0.19), v(0.0, 0.25, 0.19));
  pipe('gallery', oil, v(0.1, 0.25, 0.19), v(0.3, 0.25, 0.12), v(0.3, 0.56, 0.12), v(0.3, 0.56, 0.07));
  add(new THREE.CylinderGeometry(0.02, 0.02, 0.66, 16).rotateZ(Math.PI / 2), 'cam', metal, v(0, 0.56, 0));

  // Crank, rods and pistons move with the crank angle
  const crankY = 0.15;
  const throwR = 0.04;
  const rodLen = 0.16;
  add(new THREE.CylinderGeometry(0.025, 0.025, 0.72, 16).rotateZ(Math.PI / 2), 'crank', metal, v(0, crankY, 0));
  const cylinders = [0, 1, 2, 3].map((i) => ({
    x: -0.225 + 0.15 * i,
    phase: i === 1 || i === 2 ? Math.PI : 0, // inline-4: 1 & 4 move together, 2 & 3 opposite
    pin: add(new THREE.SphereGeometry(0.03), 'crank'),
    rod: add(rod(0.012), 'pistons'),
    piston: add(new THREE.CylinderGeometry(0.055, 0.055, 0.06, 24), 'pistons'),
  }));

  function update(crank) {
    for (const c of cylinders) {
      const a = crank * 2 * Math.PI + c.phase;
      const pin = v(c.x, crankY + throwR * Math.cos(a), throwR * Math.sin(a));
      const wrist = v(c.x, pin.y + Math.sqrt(rodLen ** 2 - pin.z ** 2), 0);
      c.pin.position.copy(pin);
      link(c.rod, pin, wrist);
      c.piston.position.copy(wrist).add(v(0, 0.02, 0));
    }
  }

  update(0);
  return { root, update, camera: v(0.8, 0.75, 1.1), target: v(0, 0.3, 0) };
}
