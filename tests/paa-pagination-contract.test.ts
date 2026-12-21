import assert from 'node:assert/strict'
import { readFile } from 'node:fs/promises'
import test from 'node:test'

const readManifest = async () => JSON.parse(await readFile('contracts/mcp.tools.json', 'utf8'))

test('PAA tools expose bounded organic pagination and one page-one PAA graph', async () => {
  const manifest = await readManifest()
  const byName = new Map(manifest.tools.map((tool: { name: string }) => [tool.name, tool]))
  const sync = byName.get('harvest_paa') as any
  const start = byName.get('harvest_paa_start') as any
  const status = byName.get('harvest_paa_status') as any

  for (const tool of [sync, start]) {
    assert.equal(tool.inputSchema.properties.maxQuestions.maximum, 100)
    assert.deepEqual(tool.inputSchema.properties.pages, {
      default: 1,
      description: 'Organic result pages to capture. Default 1, maximum 2. Page 2 is captured when available before harvesting PAA on the original first page; it does not add a second PAA graph. Pagination output reports the pages actually captured.',
      type: 'integer',
      minimum: 1,
      maximum: 2,
    })
    assert.match(tool.description, /PAA (?:expands once on page one|is still expanded once on the preserved first page)/)
  }

  const syncOutput = sync.outputSchema.anyOf[0]
  const statusOutput = status.outputSchema.anyOf[0]
  assert.equal(sync.outputSchema.anyOf[1].properties.delivery.properties.mode.const, 'artifact')
  const syncPagination = syncOutput.properties.pagination
  assert.deepEqual(syncPagination.anyOf[0].properties.page2Status.enum, [
    'not_requested', 'not_attempted', 'captured', 'unavailable', 'failed',
  ])
  assert.equal(syncPagination.anyOf[1].type, 'null')

  const progressPagination = statusOutput.properties.progress.properties.pagination
  assert.deepEqual(progressPagination, syncPagination)
  assert.match(status.description, /PAA comes from page one/)
})

test('the runnable example defaults safely, requests two pages explicitly, and polls one durable job', async () => {
  const example = await readFile('examples/paa-two-page.mjs', 'utf8')
  assert.match(example, /Omit pages \(or pass pages: 1\)/)
  assert.match(example, /pages: 2/)
  assert.match(example, /harvestPaaStart/)
  assert.match(example, /harvestPaaStatus\(\{ jobId: started\.jobId \}\)/)
  assert.match(example, /pagination is nullable/)
  assert.match(example, /never starts a[\s\S]*second PAA graph/)
})

test('Google search requests and coverage support ten pages independently of PAA', async () => {
  const manifest = await readManifest()
  const search = manifest.tools.find((tool: {name:string}) => tool.name === 'search_serp')
  const pages = search.inputSchema.properties.pages
  assert.deepEqual([pages.minimum, pages.default, pages.maximum], [1, 1, 10])
  for (const name of ['search_serp', 'search_serp_status']) {
    const output = manifest.tools.find((tool: {name:string}) => tool.name === name).outputSchema
    const pagination = output.anyOf[0].properties.pagination.anyOf.find((item: {type:string}) => item.type === 'object')
    assert.equal(pagination.properties.capturedPages.maximum, 10)
    assert.equal(pagination.properties.requestedPages.maximum, 10)
  }
})
