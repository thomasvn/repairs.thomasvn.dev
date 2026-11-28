// Newest first. `scene` is a file in scenes/; `replaced` lists part ids from that scene.
export const cars = ['2016 Mazda CX-5', 'Lexus'];

export const entries = [
  {
    id: 'cx5-tie-rods-control-arms',
    car: '2016 Mazda CX-5',
    date: '2026-11-24',
    miles: 150478,
    title: 'Outer tie rod ends & lower control arms',
    scene: 'front-corner',
    replaced: ['tieRodEnd', 'controlArm', 'bushings', 'ballJoint'],
    price: { tieRodEnd: '$61.48 each', controlArm: '$392.37 each' }, // parts only
    cost: [
      ['Outer tie rod ends ×2', 122.96],
      ['Lower control arms with ball joints ×2', 784.74],
    ],
    why: 'The rubber boots were worn and split open. Open boots let dirt and water into the joints and wear the bushings faster.',
    learned: [
      'The front wheel steers around two points: the strut top mount and the lower ball joint.',
      'A torn boot lets grease out and grit in, so even a tight joint wears fast. Catching it early is cheaper.',
      'After new tie rod ends, get an alignment. Toe is set by how far the tie rod end is threaded on.',
      'Worn control arm bushings: clunks over bumps, wandering when braking, uneven tire wear.',
      'The outer tie rod end is a small ball joint bolted into the knuckle’s steering arm.',
    ],
    notes: [
      'The front is a MacPherson strut. The strut top mount is the upper pivot, the ball joint on the lower control arm is the lower pivot. The wheel steers around the line between them.',
      'The lower control arm swings up and down on two rubber bushings. Drag Bump to see it.',
      'The tie rod pushes and pulls a lever on the knuckle called the steering arm. Drag Steer to watch the rack slide and the knuckle turn.',
      'Replacement control arms come with the ball joint and both bushings already in, so it is one part to swap.',
      'Tie rod length sets toe. New tie rod ends change it, so the car needs an alignment after.',
    ],
  },
  {
    id: 'cx5-oil-bg-rotation',
    car: '2016 Mazda CX-5',
    date: '2026-08-19',
    miles: 148433,
    title: 'Oil change with BG additives & tire rotation',
    scene: 'engine-oil',
    replaced: ['oil', 'filter'],
    price: { oil: '$7.50 / quart', filter: '$12.00' }, // parts only
    cost: [
      ['Engine oil ×5 qt', 37.5],
      ['Oil filter', 12],
      ['BG MOA (Motor Oil Additive)', 19.99],
      ['BG EPR (Engine Performance Restoration)', 19.99],
    ],
    why: 'Routine maintenance: fresh oil and filter, plus a tire rotation.',
    learned: [
      'Oil path: pan, pickup, pump, filter, passages, the moving parts, then back to the pan.',
      'EPR cleans carbon and sludge. It goes into the old oil before the drain.',
      'Change the filter every time. A clogged filter bypasses, and dirty oil reaches the bearings.',
      'Front tires wear faster from steering. Rotating evens the wear so all four last longer.',
    ],
    notes: [
      'Oil loop: pan → pickup → pump → filter → passages → crank, pistons, cam → drips back to the pan.',
      'EPR is a cleaner poured into the old oil before draining. It loosens carbon and sludge so it leaves with the old oil.',
      'MOA is added to the new oil. It helps the oil resist breaking down and protects at cold start.',
      'The cam is at the top, so it is the last place oil reaches. Low oil hurts it first.',
      'Tire rotation moves tires between front and back. Front tires wear faster because they steer, so rotating evens the wear.',
      'The inspection this day flagged the tie rods and lower control arms. They got replaced in November.',
    ],
  },
  {
    id: 'cx5-brake-pads-rotors',
    car: '2016 Mazda CX-5',
    date: '2025-10-15',
    miles: null, // TODO: from receipt
    title: 'Brake pads & rotors',
    scene: 'front-corner',
    replaced: ['pads', 'rotor'],
    cost: [], // TODO: from receipt
    why: 'Worn brake pads and rotors.',
    learned: [
      'The caliper piston squeezes the pads, pushed by brake fluid when you press the pedal.',
      'A pulsing or shaking pedal when stopping means a warped rotor.',
      'Front brakes wear faster because weight shifts forward when braking.',
      'Minimum pad thickness is about 3 mm.',
    ],
    notes: [
      'Pedal → brake fluid → caliper piston → pads squeeze the rotor. Friction turns the car’s motion into heat.',
      'Pads wear first. Shops measure them in mm; about 3 mm is the minimum.',
      'Rotors wear thinner and can warp from heat, which feels like a pulsing pedal. They are often replaced with the pads.',
      'The fronts do most of the stopping because weight shifts forward when braking, so they wear faster.',
      'New pads need bedding in: a few firm stops to lay pad material evenly onto the rotor.',
    ],
  },
];
