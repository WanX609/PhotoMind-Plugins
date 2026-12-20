// SPDX-License-Identifier: MIT
const {test} = require('node:test')
const assert = require('node:assert/strict')
const {readFileSync} = require('node:fs')
const {runInNewContext} = require('node:vm')
const {join} = require('node:path')
const read = name => readFileSync(join(__dirname, '..', 'plugins', name), 'utf8').replaceAll('\r\n','\n')
const code = read('collaboration/worker.js')
const worker = runInNewContext(code + '\nrender')
const render = state => JSON.parse(JSON.stringify(worker(state)))

test('signed distribution matches the reviewed source', () => {
  const payload = JSON.parse(read('photomind.collaboration.pmpack'))
  const manifest = JSON.parse(read('collaboration/manifest.json'))
  delete manifest.$schema
  assert.ok(payload.signature)
  assert.deepEqual(payload.package, {manifest, worker:code})
})

const frame = {current:true,saved:true,visible:true,layer:'Lake'}
const live = {connected:true,writable:true,saved:true}
const actions = state => render({frame,live,...state}).actions.map(a=>a.command)
test('a writer retains exclusive editing rights until the viewer catches up', () => {
  assert.deepEqual(actions({}), ['project.copy','live.stop'])
  const stopped = {live:{...live,stopped:true}}
  assert.ok(!actions({...stopped,behind:true}).includes('project.open'))
  assert.ok(!actions({...stopped,paused:true}).includes('project.open'))
  assert.ok(actions(stopped).includes('project.open'))
})
test('a failed connection offers recovery of a copy', () => {
  assert.deepEqual(actions({live:{connected:false,saved:true,failed:true}}), ['project.copy'])
  assert.deepEqual(actions({live:{connected:false,saved:false}}), [])
})
