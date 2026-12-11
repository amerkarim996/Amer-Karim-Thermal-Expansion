# Amer Karim - Thermal Expansion

The expansion chapter of the Thanawiya physics course as a working page: the linear expansion of a rod, the
areal and volume expansion of the same metal, the apparent expansion of a liquid in a vessel, and which way a
bimetallic strip bends.

Every number on the page comes from `lib.js`, the same file the test suite runs, so the page and the tests
cannot drift apart.

## What it does

- **The linear expansion** `dL = L0 alpha dT` for the eight metals on the sheet, with the new length, and the
  areal and volume expansion shown as twice and three times the linear one.
- **Cooling** as a negative change, which shortens the rod rather than needing a second formula.
- **The apparent expansion of a liquid**: the real expansion, the vessel's expansion and the difference that
  you actually see, side by side.
- **A bimetallic strip** that bends towards the metal with the smaller coefficient, whichever order the two
  are given in, with the reason written out.
- **The temperature change** a wanted extension needs, so the inverse question can be answered.
- Refusals: a zero length, area or volume, a coefficient of zero where a temperature change is being found,
  two of the same metal in a bimetallic strip and an unknown material all raise a clear message.

## Run the tests

```bash
npm test
```

Node 18, 20 and 22 are tested in CI (`.github/workflows/ci.yml`), which also checks that the page still
loads `lib.js`.

## Files

- `lib.js` - the material table and every calculation, no DOM.
- `index.html` - the page, Arabic, right to left, calling `lib.js`.
- `test/thermal.test.mjs` - the suite.

## License

MIT, Amer Karim.