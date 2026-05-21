# Publishing Tracefix

Tracefix should be easy to run with `npx`:

```bash
npx tracefix test-results/
```

## Pre-Publish Checklist

1. Update `CHANGELOG.md`.
2. Confirm the version in `package.json`.
3. Run smoke checks:

```bash
npm run smoke
npm run smoke:dir
npm run smoke:doctor
npm run smoke:json
npm run smoke:html
```

4. Check the package contents:

```bash
npm run pack:dry
```

5. Publish:

```bash
npm publish
```

## Package Contents

The npm package intentionally includes only:

- `bin`
- `src`
- `docs`
- `README.md`
- `CHANGELOG.md`
- `LICENSE`

Fixtures and local reports stay out of the package so `npx tracefix` stays lightweight.

## After Publishing

Verify the public package from a clean directory:

```bash
npx tracefix --version
npx tracefix doctor .
```
