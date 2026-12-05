# AGENTS.md

- **One library**: Three.js from jsDelivr via the import map in `index.html`. No npm, no build step, no other libraries.
- **Plain, garage-like style**: white, sans-serif, mono headings, square boxes. Not the serif/paper look of fed.thomasvn.dev.
- **Public site**: entries show date, odometer and parts cost only. Never labor, the shop, VIN, plate, phone or card numbers.
- **Tests**: `make test` runs `test.html` (plain browser JS, no test framework). Add checks there; run it before calling a change done.
- **Keep README accurate**: update it in the same change when it goes stale.

## Adding an entry

Add an object to the top of `entries` in `entries.js`. `replaced` lists part ids from the entry's scene; they show in orange. `price` (a parts-only label like `'$61.48 each'`) shows on a part's badge; `cost` lines (parts only) sum to the total.

Every entry has one notes list, shown as **Notes**, with at most 10 bullets. Cover the details of the repair job and why it matters: what the part does, why it is critical to the car, why it needed repair, and what could happen if it were not repaired. No separate "What I learned" list.

## Scenes

A scene is a file in `scenes/` that exports `title`, `sliders` (labels), `parts` (id → name and job) and `build()`. `build()` returns `{ root, update(...sliderValues), camera, target }`; each slider is -1..1. Models are built from Three.js primitives, no model files. See-through shells (tire, engine block) use `transparent: true`; clicks pass through them and they never turn orange. Reuse a scene when the repair is in the same area of the car; add a new one when it isn't.
