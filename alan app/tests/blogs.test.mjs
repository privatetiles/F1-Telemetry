import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'

test('each Part 1 data screenshot has a full-sized PNG and accessible text', () => {
  const page = readFileSync(new URL('../src/components/BlogsPage.tsx', import.meta.url), 'utf8')
  const figures = [...page.matchAll(/<DataFigure name="([^"]+)" width=\{(\d+)\} height=\{(\d+)\} alt="([^"]+)"/g)]
  assert.deepEqual(figures.map(m => m[1]), ['hungary', 'differentials', 'spa', 'top-speeds', 'teammates'])
  for (const [, name, width, height] of figures) {
    const image = readFileSync(new URL(`../public/blogs/2026-qualifying-part-1/${name}.png`, import.meta.url))
    assert.equal(image.toString('ascii', 1, 4), 'PNG')
    assert.equal(image.readUInt32BE(16), Number(width))
    assert.equal(image.readUInt32BE(20), Number(height))
  }
})
