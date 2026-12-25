import { test } from 'node:test'
import assert from 'node:assert/strict'
import { erreursProduction } from '../src/config/production.js'

const ok = { NODE_ENV: 'production', EMAIL_ADMIN: 'a@b.com', FEDAPAY_SECRET_KEY: 'sk_live_x', FEDAPAY_WEBHOOK_SECRET: 'whsec_x' }

test('production : configuration complète acceptée', () => assert.deepEqual(erreursProduction(ok), []))
test('production : EMAIL_ADMIN obligatoire', () => assert.equal(erreursProduction({ ...ok, EMAIL_ADMIN: ' ' }).length, 1))
test('production : secret du webhook obligatoire si paiement actif', () => assert.equal(erreursProduction({ ...ok, FEDAPAY_WEBHOOK_SECRET: '' }).length, 1))
test('version gratuite : secret du webhook non exigé', () => assert.deepEqual(erreursProduction({ ...ok, APP_GRATUITE: 'oui', FEDAPAY_WEBHOOK_SECRET: '' }), []))
test('développement : rien d’obligatoire', () => assert.deepEqual(erreursProduction({}), []))
