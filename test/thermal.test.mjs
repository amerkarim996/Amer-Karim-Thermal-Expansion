import { test } from "node:test";
import assert from "node:assert/strict";
import { createRequire } from "node:module";

const require = createRequire(import.meta.url);
const T = require("../lib.js");
const close = (got, want, tol, label) =>
  assert.ok(Math.abs(got - want) <= tol, `${label}: got ${got}, expected ${want}`);

test("a metal rod lengthens by L0 alpha dT", () => {
  close(T.linearChange(1, 12e-6, 100), 1.2e-3, 1e-15, "a metre of iron heated a hundred degrees");
  close(T.linearChangeOf('iron', 1, 100), 1.2e-3, 1e-15, "the same through the material table");
  close(T.newLength(1, 12e-6, 100), 1.0012, 1e-12, "the new length");
  close(T.linearChange(2, 12e-6, -50), -1.2e-3, 1e-15, "cooling shortens it");
  assert.throws(() => T.linearChange(0, 12e-6, 100), /أكبر من صفر/);
});

test("the coefficients of the metals on the sheet", () => {
  close(T.material('aluminium').alpha, 23e-6, 1e-18, "aluminium");
  close(T.material('Copper').alpha, 17e-6, 1e-18, "the key is case-insensitive");
  assert.equal(T.material('brass').nameAr, 'نحاس أصفر');
  assert.throws(() => T.material('gold'), /مش في الجدول/);
});

test("area and volume expand by twice and three times the linear coefficient", () => {
  close(T.arealChange(1, 12e-6, 100), 2 * 1.2e-3, 1e-15, "twice");
  close(T.volumeChange(1, 12e-6, 100), 3 * 1.2e-3, 1e-15, "three times");
  assert.throws(() => T.arealChange(0, 12e-6, 100), /أكبر من صفر/);
});

test("a liquid in a vessel appears to expand by the difference", () => {
  const r = T.apparentExpansion(1, 1.8e-4, 5.4e-5, 50);
  close(r.apparent, (1.8e-4 - 5.4e-5) * 50, 1e-15, "the apparent expansion");
  close(r.real, 1.8e-4 * 50, 1e-15, "what the liquid really did");
  close(r.vessel, 5.4e-5 * 50, 1e-15, "and what the vessel did");
  close(r.apparent, r.real - r.vessel, 1e-15, "the apparent is the real minus the vessel");
});

test("a bimetallic strip bends towards the metal that expands less", () => {
  const r = T.bimetallicBendsTowards('iron', 'zinc');
  assert.equal(r.towards, 'iron', "iron has the smaller coefficient");
  assert.match(r.because, /أصغر/);
  assert.equal(T.bimetallicBendsTowards('zinc', 'iron').towards, 'iron', "the order of the arguments does not matter");
  assert.throws(() => T.bimetallicBendsTowards('iron', 'iron'), /معدنين مختلفين/);
});

test("the temperature change a wanted extension needs", () => {
  close(T.deltaTForChange(1, 12e-6, 1.2e-3), 100, 1e-9, "a hundred degrees for 1.2 mm in a metre of iron");
  assert.throws(() => T.deltaTForChange(1, 0, 1), /صفر/);
});

test("bad input is refused, not guessed", () => {
  assert.throws(() => T.linearChange("abc", 1e-5, 10), /مش رقم/);
  assert.throws(() => T.linearChangeOf('gold', 1, 10), /مش في الجدول/);
  assert.equal(T.list().length, Object.keys(T.MATERIALS).length);
});