import { test } from 'node:test'
import assert from 'node:assert/strict'
import { buildSousDetail } from '../src/sousDetail.js'

test('le sous-détail décompose le prix TTC, sans appliquer K', () => {
  const [poste] = buildSousDetail([{ n: '1.1', des: 'Essai', u: 'u', code: 'inconnu', q: 2 }], { inconnu: 101 })
  assert.equal(poste.deboursesSec, 101)
  assert.equal(poste.composantes.reduce((s, c) => s + c.montant, 0), 101)
  assert.equal(poste.montantTotal, 202)
})
