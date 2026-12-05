// Transverse engine and transaxle (CX-5 2.5L FWD style) on their mounts, built from primitives.
// Units are meters. +x = passenger side, +y = up, +z = toward the front bumper.
import * as THREE from 'three';

export const title = 'Engine bay';
export const sliders = ['Crank', 'Rock'];

export const parts = {
  belt: {
    name: 'Drive belt',
    job: 'One long ribbed rubber belt (serpentine belt). The crank pulley spins it, and it turns the alternator, water pump and A/C compressor. Drag Crank to spin it.',
  },
  crankPulley: { name: 'Crank pulley', job: 'Bolted to the end of the crankshaft. It drives the belt whenever the engine runs.' },
  alternator: { name: 'Alternator', job: 'Makes electricity to run the car and charge the battery. Stops charging if the belt breaks.' },
  waterPump: { name: 'Water pump', job: 'Pushes coolant through the engine and radiator. Stops if the belt breaks, and the engine overheats.' },
  acCompressor: { name: 'A/C compressor', job: 'Pumps refrigerant for the air conditioning.' },
  tensioner: { name: 'Belt tensioner', job: 'Spring-loaded pulley that keeps the belt tight as it stretches with age.' },
  battery: { name: 'Battery', job: '12-volt battery that starts the engine and runs the electronics with the engine off. The alternator recharges it.' },
  sparkPlugs: { name: 'Spark plugs', job: 'One per cylinder, screwed into the head. Each fires a spark that lights the fuel and air.' },
  airFilter: { name: 'Air box & filter', job: 'Paper filter in a plastic box that cleans the air before the engine breathes it in.' },
  brakeFluid: { name: 'Brake fluid reservoir', job: 'Tank on the master cylinder by the firewall. Holds the fluid that carries pedal pressure to the calipers.' },
  atf: {
    name: 'Transmission fluid (ATF)',
    job: 'Oils the gears and is also the hydraulic fluid that shifts them. The CX-5 holds about 8.2 qt of Mazda ATF FZ.',
  },
  transPan: { name: 'Transaxle oil pan', job: 'Bolted under the transaxle. Holds the fluid and the filter screen.' },
  transaxle: { name: 'Transaxle', job: 'Automatic transmission and front differential in one case, bolted to the end of the engine. Shown see-through.' },
  mountRight: {
    name: 'Right engine mount',
    job: 'Rubber mount holding the belt end of the engine to the body. It carries the engine’s weight and soaks up its shaking. Drag Rock to see the engine twist against it.',
  },
  mountLeft: { name: 'Transaxle mount', job: 'Holds the transaxle end of the engine to the body.' },
  rollMount: { name: 'Torque roll mount', job: 'Rod from the bottom of the engine to the subframe. Stops the engine rocking forward and back when you accelerate and brake.' },
  block: { name: 'Engine', job: 'Shown see-through so you can see the belt and transaxle around it.' },
  frame: { name: 'Frame rails & subframe', job: 'The body and subframe the mounts bolt to.' },
};

const UP = new THREE.Vector3(0, 1, 0);
const X = new THREE.Vector3(1, 0, 0);
const v = (x, y, z) => new THREE.Vector3(x, y, z);

// Stretch a unit-height, y-aligned mesh so it spans a -> b.
function link(mesh, a, b) {
  const d = b.clone().sub(a);
  mesh.position.copy(a).addScaledVector(d, 0.5);
  mesh.quaternion.setFromUnitVectors(UP, d.clone().normalize());
  mesh.scale.y = d.length();
}

// Points of the convex hull around circles [y, z, r]: the path a belt takes wrapped around pulleys.
function beltPath(circles) {
  const pts = circles.flatMap(([y, z, r]) =>
    Array.from({ length: 48 }, (_, i) => [y + (r + 0.006) * Math.cos((i / 48) * 2 * Math.PI), z + (r + 0.006) * Math.sin((i / 48) * 2 * Math.PI)]),
  );
  pts.sort((a, b) => a[0] - b[0] || a[1] - b[1]);
  const cross = (o, a, b) => (a[0] - o[0]) * (b[1] - o[1]) - (a[1] - o[1]) * (b[0] - o[0]);
  const half = (list) =>
    list.reduce((h, p) => {
      while (h.length >= 2 && cross(h.at(-2), h.at(-1), p) <= 0) h.pop();
      return [...h, p];
    }, []);
  return [...half(pts).slice(0, -1), ...half([...pts].reverse()).slice(0, -1)];
}

export function build() {
  const root = new THREE.Group();
  const metal = { color: 0x9aa1ab, metalness: 0.6, roughness: 0.4 };
  const rubber = { color: 0x2b2b2b, roughness: 0.9 };
  const glass = (color) => ({ color, transparent: true, opacity: 0.15, depthWrite: false });
  const add = (parent, geo, part, look = metal, pos) => {
    const mesh = new THREE.Mesh(geo, new THREE.MeshStandardMaterial(look));
    mesh.userData.part = part;
    if (pos) mesh.position.copy(pos);
    parent.add(mesh);
    return mesh;
  };
  const rod = (r) => new THREE.CylinderGeometry(r, r, 1, 16);
  const box = (x, y, z) => new THREE.BoxGeometry(x, y, z);

  // Body side: frame rails and subframe stay put
  add(root, box(0.06, 0.06, 0.8), 'frame', metal, v(0.66, 0.74, 0));
  add(root, box(0.06, 0.06, 0.8), 'frame', metal, v(-0.66, 0.74, 0));
  add(root, box(1.3, 0.06, 0.08), 'frame', metal, v(0, 0.08, -0.45));

  // Engine and transaxle rock together around the roll axis at y = PIVOT
  const PIVOT = 0.45;
  const pivot = new THREE.Group();
  pivot.position.y = PIVOT;
  const engine = new THREE.Group();
  engine.position.y = -PIVOT;
  pivot.add(engine);
  root.add(pivot);

  add(engine, box(0.6, 0.5, 0.36), 'block', glass(0x555b63), v(0.03, 0.45, 0));
  add(engine, box(0.56, 0.06, 0.3), 'block', glass(0x222222), v(0.03, 0.73, 0));
  add(engine, box(0.3, 0.36, 0.34), 'transaxle', glass(0x8a7f6a), v(-0.42, 0.4, 0));
  add(engine, box(0.26, 0.08, 0.28), 'atf', { color: 0xb91c1c, roughness: 0.3 }, v(-0.42, 0.26, 0));
  add(engine, box(0.3, 0.05, 0.32), 'transPan', metal, v(-0.42, 0.183, 0));

  // Belt end of the engine: pulleys turn around x; [part, y, z, radius]
  const BELT_X = 0.36;
  const pulleys = [
    ['crankPulley', 0.26, 0.0, 0.075],
    ['waterPump', 0.52, -0.07, 0.045],
    ['alternator', 0.66, 0.1, 0.04],
    ['tensioner', 0.5, 0.12, 0.03],
    ['acCompressor', 0.3, 0.19, 0.055],
  ].map(([part, y, z, r]) => {
    const wheel = new THREE.Group();
    wheel.position.set(BELT_X, y, z);
    add(wheel, rod(r).rotateZ(Math.PI / 2), part, metal).scale.set(0.03, 1, 1);
    add(wheel, box(0.034, r * 0.9, 0.012), part, { color: 0x333333 }, v(0, r * 0.45, 0)); // spoke, so turning shows
    engine.add(wheel);
    return { wheel, r, y, z };
  });
  // Bodies behind the alternator and A/C pulleys
  add(engine, rod(0.06).rotateZ(Math.PI / 2), 'alternator', { color: 0x9ca3af }, v(0.26, 0.66, 0.1)).scale.set(0.14, 1, 1);
  add(engine, rod(0.07).rotateZ(Math.PI / 2), 'acCompressor', { color: 0x9ca3af }, v(0.24, 0.3, 0.19)).scale.set(0.2, 1, 1);
  const path = beltPath(pulleys.map(({ y, z, r }) => [y, z, r])).map(([y, z]) => v(BELT_X, y, z));
  add(engine, new THREE.TubeGeometry(new THREE.CatmullRomCurve3(path, true), 300, 0.008, 6, true), 'belt', rubber);

  // Spark plugs stick up through the head, one per cylinder
  for (const x of [-0.18, -0.05, 0.08, 0.21]) add(engine, rod(0.014), 'sparkPlugs', { color: 0xf5f5f4 }, v(x, 0.78, 0)).scale.y = 0.08;

  // Body side, driver's end: battery up front, air box behind it, brake fluid by the firewall
  add(root, box(0.2, 0.17, 0.14), 'battery', { color: 0x1f2937 }, v(-0.46, 0.87, 0.32));
  add(root, box(0.22, 0.1, 0.18), 'airFilter', { color: 0x3f3f46 }, v(-0.42, 0.84, -0.12));
  add(root, box(0.08, 0.06, 0.06), 'brakeFluid', { color: 0xd6c48a }, v(-0.38, 0.86, -0.4));

  // Mounts: rubber blocks on the body, brackets on the engine
  const mount = (part, x) => add(root, box(0.1, 0.07, 0.1), part, rubber, v(x, 0.74, 0));
  const right = mount('mountRight', 0.56);
  const left = mount('mountLeft', -0.56);
  const brackets = [
    [add(root, rod(0.015), 'mountRight'), v(0.28, 0.7, 0), v(0.52, 0.74, 0)],
    [add(root, rod(0.015), 'mountLeft'), v(-0.5, 0.58, 0), v(-0.52, 0.74, 0)],
  ];
  const roll = add(root, rod(0.02), 'rollMount', rubber);
  const onEngine = (p, angle) => p.clone().sub(v(0, PIVOT, 0)).applyAxisAngle(X, angle).add(v(0, PIVOT, 0));

  function update(crank, rock) {
    const angle = rock * 0.12;
    pivot.rotation.x = angle;
    for (const p of pulleys) p.wheel.rotation.x = (crank * 2 * Math.PI * 0.075) / p.r;
    for (const [m, onEng, onBody] of brackets) link(m, onEngine(onEng, angle), onBody);
    right.rotation.x = left.rotation.x = angle * 0.5; // rubber twists about half as far
    link(roll, onEngine(v(0, 0.22, -0.18), angle), v(0, 0.1, -0.43));
  }

  update(0, 0);
  return { root, update, camera: v(1.2, 1.2, 1.8), target: v(-0.05, 0.45, 0) };
}
