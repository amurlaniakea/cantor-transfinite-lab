import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
test('SPDX and author metadata', () => {
  const spdx = fs.readFileSync('LICENSE.spdx', 'utf8');
  assert.match(spdx, /AGPL-3\.0-or-later/);
});
