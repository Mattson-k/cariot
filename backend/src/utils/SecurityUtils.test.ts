import assert from 'node:assert/strict';
import test from 'node:test';
import { SecurityUtils } from './SecurityUtils';

test('encrypted values round-trip and use unique IVs', () => {
  const first = SecurityUtils.encrypt('sensitive');
  const second = SecurityUtils.encrypt('sensitive');

  assert.notEqual(first, second);
  assert.equal(SecurityUtils.decrypt(first), 'sensitive');
});

test('malformed encrypted values are rejected', () => {
  assert.throws(() => SecurityUtils.decrypt('invalid'), /Invalid encrypted payload/);
});
