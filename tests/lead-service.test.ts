import { test } from 'node:test'
import assert from 'node:assert/strict'
import { submitLead } from '../src/lib/leadService.ts'
const payload={name:'Teste',company:'Empresa fictícia',email:'teste@example.invalid',locale:'pt',leadType:'commercial' as const}
test('only accepts explicit API success', async () => {
  const previous=globalThis.fetch
  try {
    globalThis.fetch=async ()=>Response.json({ok:true},{status:201})
    assert.deepEqual(await submitLead(payload),{ok:true})
    globalThis.fetch=async ()=>new Response('<html>SPA fallback</html>',{status:200})
    await assert.rejects(()=>submitLead(payload))
    globalThis.fetch=async ()=>Response.json({ok:false},{status:200})
    await assert.rejects(()=>submitLead(payload))
    globalThis.fetch=async ()=>Response.json({error:'Unavailable'},{status:503})
    await assert.rejects(()=>submitLead(payload),/Unavailable/)
  } finally {globalThis.fetch=previous}
})
