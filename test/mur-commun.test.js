import { test } from 'node:test'
import assert from 'node:assert/strict'
import { metrerMurs } from '../src/murs.js'

const piece = { L: 5, l: 4, H: 2.8 }
const proche = (a, b) => assert.ok(Math.abs(a - b) < 0.001, `${a} ≠ ${b}`)

test('deux pièces 5 × 4 partageant 4 m : 89,60 m² de murs, enduit extérieur sur le seul pourtour', () => {
  const r = metrerMurs({ pieces: [{ ...piece, commun: 4 }, { ...piece, commun: 4 }] }, {})
  proche(r.Smur, 89.6); proche(r.enduitExt, 78.4); proche(r.enduitInt, 78.4 + 22.4)
})
test('pièce isolée (commun = 0) : intérieur et extérieur égaux à la surface', () => {
  const r = metrerMurs({ pieces: [{ ...piece, commun: 0 }] }, {})
  proche(r.enduitExt, r.Smur); proche(r.enduitInt, r.Smur)
})
test('sans le champ commun, le calcul ne change pas', () => {
  const r = metrerMurs({ pieces: [piece, piece] }, {})
  proche(r.Smur, 100.8); proche(r.enduitExt, 0)
})
