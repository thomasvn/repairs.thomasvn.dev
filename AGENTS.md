# AGENTS.md

- **Only Three.js**, from jsDelivr via the import map in `index.html`. No npm, no build step.
- **Plain, garage-like style**: white, sans-serif, mono headings, square boxes. Not fed.thomasvn.dev's serif/paper look.
- **Public site**: show date, odometer and parts cost only. Never labor, the shop, VIN, plate, phone or card numbers.
- **Tests**: add checks to `test.html` and run `make test` before calling a change done.
- **README**: update it in the same change when it goes stale.

## Entries

Add an object to the top of `entries` in `entries.js`. `replaced` lists scene part ids (shown orange), `price` labels a part's badge (e.g. `'$61.48 each'`), and `cost` lines sum to the total.

`notes` is one list of at most 10 bullets, and fewer is better: the job's details and why it matters — what the part does, why it's critical, why it needed repair, and what happens if it isn't repaired. Each bullet makes one point and only describes: no instructions to the reader, like "change the filter", and no UI hints, like "Drag Steer" (part descriptions in the scene can say that).

## Scenes

A file in `scenes/` exporting `title`, `sliders` (labels), `parts` (id → name and job) and `build()`, which returns `{ root, update(...sliders), camera, target }` with each slider in -1..1. Build from Three.js primitives, no model files. See-through shells (tire, engine block) use `transparent: true` and are never clicked or colored. Reuse a scene for the same area of the car.

## Deploying

Netlify project `repairs-thomasvn-dev` (team `thomasvn`) serves the repo root at https://repairs.thomasvn.dev. DNS is a CNAME in Squarespace, which has no API. Pushes to `main` deploy once the repo is linked in Netlify. To deploy by hand, publish a clean export so untracked files stay private:

```bash
rm -rf /tmp/site && mkdir /tmp/site && git archive main | tar -x -C /tmp/site && netlify deploy --prod --dir /tmp/site
```

The CLI needs `netlify login --request "<why>"` (approved in a browser) first. `netlify api <method> --data '{...}'` covers settings, such as `updateSite`.
