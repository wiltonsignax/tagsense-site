import { test } from 'node:test'
import assert from 'node:assert/strict'
import { site, modules } from '../src/content/site.ts'

test('all eight Portuguese module labels are localized, preserving stable module keys and other locales',()=>{
  assert.deepEqual(modules.map(k=>site.pt.modules[k].name),['Recebimento','Inventário','Inventário aéreo','Túnel RFID','Docas','Carregamento','Integrações','Análise de dados'])
  for(const locale of ['en','es'] as const) assert.deepEqual(modules.map(k=>site[locale].modules[k].name),['Receive','Inventory','Drone','Tunnel','Dock','Load','Connect','Analytics'])
  for(const locale of ['pt','en','es'] as const) assert.equal(site[locale].flow.steps.length,10)
})
