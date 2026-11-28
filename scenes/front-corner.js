// Front-left corner of a MacPherson strut car (CX-5 style), built from primitives.
// Units are meters. +x = outboard, +y = up, +z = forward.
import * as THREE from 'three';

export const title = 'Front-left suspension & steering';
export const sliders = ['Steer', 'Bump'];

export const parts = {
  tieRodEnd: {
    name: 'Outer tie rod end',
    job: 'Small ball joint linking the tie rod to the knuckle. The rack pushes and pulls through it to steer. A torn boot lets grit in, which makes play: loose steering and tire wear.',
  },
  innerTieRod: {
    name: 'Inner tie rod',
    job: 'Rod from the rack to the outer tie rod end. The threads between them set toe, which is why an alignment follows any tie rod work.',
  },
  rackBoot: {
    name: 'Rack boot',
    job: 'Accordion boot that seals the inner tie rod joint and keeps dirt off the rack.',
  },
  rack: {
    name: 'Steering rack',
    job: 'Turning the steering wheel spins a pinion gear that slides this bar left and right. The CX-5 adds electric assist.',
  },
  controlArm: {
    name: 'Lower control arm',
    job: 'Holds the bottom of the knuckle to the subframe. Swings up and down as the wheel rides over bumps, and stops the wheel moving fore and aft.',
  },
  bushings: {
    name: 'Control arm bushings',
    job: 'Rubber sleeves at the arm pivots. They let the arm swing and soak up vibration. Worn ones clunk over bumps and let the car wander.',
  },
  ballJoint: {
    name: 'Lower ball joint',
    job: 'Ball and socket at the outer end of the arm. Lets the knuckle swing up and down and also turn to steer. Its boot holds the grease in.',
  },
  knuckle: {
    name: 'Steering knuckle',
    job: 'The part everything bolts to: strut on top, ball joint below, tie rod on the steering arm, hub in the middle. It turns when you steer.',
  },
  strut: {
    name: 'Strut & spring',
    job: 'The spring holds the car up; the damper inside stops it bouncing. Its top mount is also the upper steering pivot.',
  },
  pads: {
    name: 'Brake pads',
    job: 'Friction blocks inside the caliper, one on each side of the rotor. They wear down with every stop. Minimum is about 3 mm.',
  },
  rotor: {
    name: 'Brake rotor',
    job: 'Steel disc that spins with the wheel. The pads grip it to stop the car, turning motion into heat. Wears thinner and can warp.',
  },
  caliper: {
    name: 'Brake caliper',
    job: 'Clamp around the rotor. Pressing the pedal pushes brake fluid into it, which pushes a piston that squeezes the pads.',
  },
  hub: { name: 'Wheel hub & bearing', job: 'Bolted to the knuckle. The bearing inside lets the wheel spin.' },
  tire: { name: 'Wheel & tire', job: 'Shown see-through so you can watch the parts behind it.' },
  subframe: { name: 'Subframe', job: 'Steel frame the control arm and rack bolt to.' },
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
  const rubber = { color: 0x2b2b2b, roughness: 0.9 };
  const add = (parent, geo, part, look = metal, pos) => {
    const mesh = new THREE.Mesh(geo, new THREE.MeshStandardMaterial(look));
    mesh.userData.part = part;
    if (pos) mesh.position.copy(pos);
    parent.add(mesh);
    return mesh;
  };
  const rod = (r) => new THREE.CylinderGeometry(r, r, 1, 16);

  // Fixed to the car body
  add(root, new THREE.BoxGeometry(0.2, 0.07, 0.6), 'subframe', { color: 0x555b63 }, v(0.02, 0.2, -0.02));
  const rackEnd = v(0, 0.3, -0.16);
  link(add(root, rod(0.035), 'rack'), v(-0.5, 0.3, -0.16), rackEnd);
  const topMount = v(0.52, 1.0, 0);
  add(root, new THREE.CylinderGeometry(0.09, 0.09, 0.03, 24), 'strut', rubber, topMount);

  // Lower control arm pivots on an axis along z through its bushings
  const arm = new THREE.Group();
  arm.position.set(0.12, 0.2, 0);
  root.add(arm);
  const armLen = 0.5;
  const bj = v(armLen, 0, 0);
  link(add(arm, rod(0.02), 'controlArm'), v(0, 0, 0.18), bj);
  link(add(arm, rod(0.02), 'controlArm'), v(0, 0, -0.22), bj);
  add(arm, new THREE.CylinderGeometry(0.03, 0.03, 0.06, 16).rotateX(Math.PI / 2), 'bushings', rubber, v(0, 0, 0.18));
  add(arm, new THREE.CylinderGeometry(0.045, 0.045, 0.08, 16).rotateX(Math.PI / 2), 'bushings', rubber, v(0, 0, -0.22));
  add(arm, new THREE.SphereGeometry(0.03), 'ballJoint', metal, bj);
  add(arm, new THREE.ConeGeometry(0.035, 0.05, 16).rotateX(Math.PI), 'ballJoint', rubber, v(armLen, 0.04, 0));

  // Knuckle: origin at the ball joint, steers around the kingpin axis (ball joint -> top mount)
  const knuckle = new THREE.Group();
  root.add(knuckle);
  const bj0 = v(0.12 + armLen, 0.2, 0);
  const strutMount = topMount.clone().sub(bj0).normalize().multiplyScalar(0.42);
  const steerArmTip = v(-0.03, 0.12, -0.17);
  link(add(knuckle, rod(0.03), 'knuckle'), v(0, 0, 0), strutMount);
  link(add(knuckle, rod(0.02), 'knuckle'), v(0, 0.1, -0.03), steerArmTip);
  add(knuckle, new THREE.CylinderGeometry(0.05, 0.05, 0.1, 24).rotateZ(Math.PI / 2), 'hub', metal, v(0.06, 0.13, 0));
  add(knuckle, new THREE.CylinderGeometry(0.15, 0.15, 0.025, 40).rotateZ(Math.PI / 2), 'rotor', metal, v(0.09, 0.13, 0));
  add(knuckle, new THREE.BoxGeometry(0.06, 0.08, 0.1), 'caliper', { color: 0xb91c1c }, v(0.09, 0.25, 0.08));
  for (const side of [-1, 1]) {
    add(knuckle, new THREE.BoxGeometry(0.01, 0.05, 0.08), 'pads', { color: 0x3f3f46 }, v(0.09 + side * 0.019, 0.24, 0.08));
  }
  add(knuckle, new THREE.SphereGeometry(0.022), 'tieRodEnd', metal, steerArmTip);
  add(knuckle, new THREE.ConeGeometry(0.03, 0.04, 16), 'tieRodEnd', rubber, steerArmTip.clone().add(v(0, 0.03, 0)));
  const tire = add(
    knuckle,
    new THREE.TorusGeometry(0.26, 0.075, 16, 48).rotateY(Math.PI / 2).scale(1.4, 1, 1),
    'tire',
    { color: 0x1f1f1f, transparent: true, opacity: 0.25, depthWrite: false },
    v(0.17, 0.13, 0),
  );
  tire.renderOrder = 1;

  // Moving links, re-stretched every update
  const damper = add(root, rod(0.035), 'strut');
  const piston = add(root, rod(0.012), 'strut', { ...metal, color: 0xdddddd });
  const helix = new THREE.Curve();
  helix.getPoint = (t, out = new THREE.Vector3()) =>
    out.set(0.075 * Math.cos(t * 12 * Math.PI), t - 0.5, 0.075 * Math.sin(t * 12 * Math.PI));
  const spring = add(root, new THREE.TubeGeometry(helix, 240, 0.008, 6), 'strut', { color: 0xd4a017 });
  const innerTieRod = add(root, rod(0.013), 'innerTieRod');
  const innerJoint = add(root, new THREE.SphereGeometry(0.022), 'innerTieRod');
  const tieRodEnd = add(root, rod(0.022), 'tieRodEnd');
  const rackBoot = add(
    root,
    new THREE.LatheGeometry(Array.from({ length: 13 }, (_, i) => new THREE.Vector2(i % 2 ? 0.05 : 0.036, i / 12 - 0.5)), 24),
    'rackBoot',
    rubber,
  );

  const outerAt = () => knuckle.localToWorld(steerArmTip.clone());
  knuckle.position.copy(bj0);
  knuckle.updateMatrixWorld();
  const tieRodLen = outerAt().distanceTo(v(0.12, 0.3, -0.16));

  function update(steer, bump) {
    const angle = Math.asin((bump * 0.08) / armLen);
    arm.rotation.z = angle;
    knuckle.position.set(0.12 + armLen * Math.cos(angle), 0.2 + armLen * Math.sin(angle), 0);
    knuckle.quaternion.setFromAxisAngle(topMount.clone().sub(knuckle.position).normalize(), steer * 0.6);
    knuckle.updateMatrixWorld();

    const strutBottom = knuckle.localToWorld(strutMount.clone());
    link(damper, strutBottom, strutBottom.clone().lerp(topMount, 0.55));
    link(piston, strutBottom, topMount);
    link(spring, strutBottom.clone().lerp(topMount, 0.35), topMount);

    // Rack slides in x so the tie rod keeps its length
    const outer = outerAt();
    const dy = outer.y - rackEnd.y;
    const dz = outer.z - rackEnd.z;
    const inner = v(outer.x - Math.sqrt(tieRodLen ** 2 - dy ** 2 - dz ** 2), rackEnd.y, rackEnd.z);
    const endStart = outer.clone().lerp(inner, 0.2);
    link(innerTieRod, inner, endStart);
    link(tieRodEnd, endStart, outer);
    link(rackBoot, rackEnd, inner.clone().lerp(outer, 0.15));
    innerJoint.position.copy(inner);
  }

  update(0, 0);
  return { root, update, camera: v(-0.8, 1.1, 1.6), target: v(0.3, 0.45, 0) };
}
