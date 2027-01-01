import assert from 'node:assert/strict'
import { test } from 'node:test'
import { createVisitors } from '../src/index.ts'
import { start } from './app.ts'

test('wrong settings stop the backend at the start', async (t) => {
  const { settings } = await start(t)
  for (const wrong of [{ product: '' }, { secret: 'short' }, { saveIp: 'plain' }, { events: { 'Page View': { from: 'frontend' } } }, { origin: 'https://app.test/path' }, { origin: 'http://app.test' }])
    assert.throws(() => createVisitors({ ...settings, ...wrong } as never), /Visitors needs/)
})
