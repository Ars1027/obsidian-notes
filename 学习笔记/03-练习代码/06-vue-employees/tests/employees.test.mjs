import test from 'node:test'
import assert from 'node:assert/strict'
import { createServer } from 'vite'

// 在独立的临时服务上验证接口，避免更改正在练习的名单。
test('按姓名和部门查询，添加同名员工后仅按工号删除', async t => {
  const server = await createServer({
    logLevel: 'error',
    server: { host: '127.0.0.1', port: 0, hmr: false },
    optimizeDeps: { noDiscovery: true },
  })
  t.after(() => server.close())
  await server.listen()
  const base = 'http://127.0.0.1:' + server.httpServer.address().port + '/api/employees'

  async function ids(query = '') {
    const response = await fetch(base + '?' + query)
    assert.equal(response.status, 200)
    const { items } = await response.json()
    return items.map(person => person.id)
  }
  function create(name, department) {
    return fetch(base, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ name, department }),
    })
  }

  assert.deepEqual(await ids(), [101, 102, 103])
  assert.deepEqual(await ids('name=林'), [101, 103])
  assert.deepEqual(await ids('name=林&department=设计部'), [])
  assert.equal((await create('   ', '设计部')).status, 400)
  assert.equal((await create('林夏', '不存在')).status, 400)
  const added = await create(' 林夏 ', '设计部')
  assert.equal(added.status, 201)
  assert.deepEqual(await added.json(), { id: 104, name: '林夏', department: '设计部' })
  assert.deepEqual(await ids('name=林夏'), [101, 104])
  assert.deepEqual(await ids('name=林&department=设计部'), [104])
  const remove = () => fetch(base + '/104', { method: 'DELETE' })
  assert.equal((await remove()).status, 200)
  assert.deepEqual(await ids('name=林夏'), [101])
  assert.equal((await remove()).status, 404)
  assert.deepEqual(await ids(), [101, 102, 103])
})
