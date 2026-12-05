# repairs.thomasvn.dev

A journal of the repairs on my car, with a 3D model of each part and how it works.

## Running locally

```bash
make serve
```

Open http://127.0.0.1:8000. It turns off browser caching so edits show up on a normal reload. Double-clicking `index.html` won't work: browsers block ES module imports from `file://`.

## Testing

```bash
make test
```

Runs `test.html` in headless Chrome. To watch it, open http://127.0.0.1:8000/test.html.

## Deploying

Static site, no build step. Netlify serves the repo root at https://repairs.thomasvn.dev; see `AGENTS.md` for details.
