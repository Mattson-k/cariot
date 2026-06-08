import assert from 'node:assert/strict';
import test from 'node:test';
import { loadConfig } from './config';

test('production configuration rejects unsafe defaults', { concurrency: false }, () => {
  const previous = { ...process.env };
  process.env.NODE_ENV = 'production';
  delete process.env.ENCRYPTION_KEY;
  delete process.env.ALLOWED_ORIGINS;

  try {
    assert.throws(() => loadConfig(), /ENCRYPTION_KEY/);
  } finally {
    process.env = previous;
  }
});

test('configuration parses operational settings', { concurrency: false }, () => {
  const previous = { ...process.env };
  process.env.NODE_ENV = 'test';
  process.env.PORT = '4000';
  process.env.ALLOWED_ORIGINS = 'https://one.example, https://two.example';
  process.env.TRUST_PROXY = 'true';

  try {
    assert.deepEqual(loadConfig(), {
      nodeEnv: 'test',
      port: 4000,
      allowedOrigins: ['https://one.example', 'https://two.example'],
      trustProxy: true,
    });
  } finally {
    process.env = previous;
  }
});
