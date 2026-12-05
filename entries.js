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
    notes: [
      'The front is a MacPherson strut. The strut top mount is the upper pivot and the ball joint on the lower control arm is the lower pivot. The wheel steers around the line between them.',
      'The outer tie rod end is a small ball joint linking the tie rod to a lever on the knuckle called the steering arm. Drag Steer to watch the rack slide and the knuckle turn.',
      'The lower control arm holds the bottom of the knuckle in place and swings up and down on two rubber bushings. Drag Bump to see it.',
      'Why it matters: these parts are what hold the wheel in place and connect the steering wheel to it. If a tie rod end comes apart, that wheel no longer steers. If a ball joint comes apart, the wheel can fold under the car.',
      'Why it needed repair: the boots were split. A torn boot lets grease out and grit and water in, so even a tight joint wears fast. Catching it at the boot stage is cheaper than waiting for play.',
      'If left alone: the joints loosen, and the car gets vague, wandering steering, clunks over bumps and uneven tire wear, and in the end a joint can fail.',
      'Worn control arm bushings feel like clunks over bumps and wandering when braking.',
      'Replacement control arms come with the ball joint and both bushings already in, so it is one part to swap.',
      'Tie rod length sets toe. New tie rod ends change it, so the car needs an alignment after, or it pulls and wears the tires.',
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
    notes: [
      'Oil loop: pan → pickup → pump → filter → passages → crank, pistons, cam → drips back to the pan. Drag Crank to see the pistons move.',
      'Why it matters: oil keeps a thin film between metal parts that would otherwise rub, like the bearings, piston rings and cam. It also carries heat and dirt away.',
      'Why it gets changed: heat and miles break oil down and fill it with soot and metal bits, so the film gets weaker and the oil carries grit.',
      'Change the filter every time. A clogged filter opens its bypass, and unfiltered oil reaches the bearings.',
      'If left alone: sludge clogs the oil passages, the bearings and cam wear fast, and in the worst case the engine seizes.',
      'The cam is at the top, so it is the last place oil reaches. Low oil hurts it first.',
      'EPR is a cleaner poured into the old oil before draining. It loosens carbon and sludge so it leaves with the old oil.',
      'MOA is added to the new oil. It helps the oil resist breaking down and protects at cold start.',
      'Tire rotation moves tires between front and back. Front tires wear faster because they steer, so rotating evens the wear and all four last longer.',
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
    notes: [
      'Pedal → brake fluid → caliper piston → pads squeeze the rotor. Friction turns the car’s motion into heat.',
      'Why it matters: the brakes are what stop the car. The fronts do most of the stopping because weight shifts forward when braking, so they wear faster.',
      'Pads wear first. Shops measure them in mm; about 3 mm is the minimum.',
      'Rotors wear thinner and can warp from heat, which feels like a pulsing or shaking pedal. They are often replaced with the pads.',
      'If left alone: the pads wear down to their metal backing, which grinds the rotor, and stops get longer. Thin rotors overheat and the brakes fade on long downhills.',
      'New pads need bedding in: a few firm stops to lay pad material evenly onto the rotor.',
    ],
  },
];
