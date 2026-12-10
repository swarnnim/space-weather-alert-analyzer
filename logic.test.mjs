// Logic tests for Space Weather Alert Analyzer.
// Extracts the pure functions from index.html so tests always run against
// the shipped code (no duplicated logic to drift). Run: node logic.test.mjs
import { readFileSync } from "node:fs";
import assert from "node:assert/strict";

const html = readFileSync(new URL("./index.html", import.meta.url), "utf8");
const grab = (name) => {
  const m = html.match(new RegExp(`function ${name}\\([^)]*\\)\\{[\\s\\S]*?\\n\\}`));
  assert.ok(m, `function ${name} not found in index.html`);
  return m[0];
};
const { gFromKp, label, auroraLat, score } = new Function(
  `${grab("gFromKp")}\n${grab("label")}\n${grab("auroraLat")}\n${grab("score")}\nreturn { gFromKp, label, auroraLat, score };`
)();

// G-scale boundaries (NOAA: Kp5=G1 ... Kp9=G5)
assert.equal(gFromKp(0), 0);
assert.equal(gFromKp(4.99), 0);
assert.equal(gFromKp(5), 1);
assert.equal(gFromKp(6.7), 2);
assert.equal(gFromKp(9), 5);

// Labels stay honest on quiet days
assert.equal(label(1.33), "Quiet");
assert.equal(label(5.2), "Minor storm (G1)");
assert.equal(label(9), "Extreme storm (G5)");

// Aurora latitude rule of thumb, clamped
assert.equal(auroraLat(0), 67);
assert.ok(auroraLat(9) >= 45 && auroraLat(9) < auroraLat(5));

// Score: clamped 0-100, quiet day scores low, storm inputs score high
assert.ok(score(1.33, 3.67, 441, -2.6) < 35, "quiet baseline must read Calm");
assert.ok(score(8, 9, 800, -12) > 80, "storm inputs must read Severe");
assert.equal(score(9, 9, 2000, -50), 100);
assert.ok(score(0, 0, null, null) >= 0);

console.log("logic.test.mjs: all assertions passed");
