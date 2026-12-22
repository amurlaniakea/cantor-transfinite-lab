// SPDX-License-Identifier: AGPL-3.0-or-later
import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";

test("SPDX, trilingual UI, dark theme, and signature", () => {
  const html = fs.readFileSync("index.html", "utf8");
  const app = fs.readFileSync("src/app.js", "utf8");
  assert.match(html, /data-theme="dark"/);
  assert.match(html, /MagoPredator/);
  assert.match(app, /es:[\s\S]*fr:[\s\S]*en:/);
});
test('zigzagGrid in app.js', () => {
  const app = fs.readFileSync('src/app.js', 'utf8');
  assert.match(app, /zigzagGrid\s*=\s*\(n\s*=\s*4\)/);
  assert.match(app, /zigzagGrid\(4\)/);
});
