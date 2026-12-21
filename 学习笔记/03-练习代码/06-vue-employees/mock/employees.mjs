// 这段代码在 Node.js 中执行。数据只保留到本次服务结束。
export function mountEmployees(server) {
  const employees = [
    { id: 101, name: '林夏', department: '研发部' },
    { id: 102, name: '周明', department: '设计部' },
    { id: 103, name: '林远', department: '运营部' },
  ]
  let nextId = 104

  server.middlewares.use('/api', async (req, res) => {
    const { pathname, searchParams } = new URL(req.url, 'http://localhost')
    function send(status, data) {
      res.writeHead(status, {
        'Content-Type': 'application/json; charset=utf-8',
        'Cache-Control': 'no-store',
      })
      res.end(JSON.stringify(data))
    }

    if (pathname === '/employees' && req.method === 'GET') {
      const name = (searchParams.get('name') ?? '').trim().toLowerCase()
      const department = searchParams.get('department') ?? ''
      const items = employees.filter(person =>
        person.name.toLowerCase().includes(name) &&
        (!department || person.department === department)
      )
      return send(200, { items })
    }

    if (pathname === '/employees' && req.method === 'POST') {
      if (!req.headers['content-type']?.startsWith('application/json')) {
        return send(415, { message: '请提交 JSON 数据' })
      }
      let body = ''
      req.setEncoding('utf8')
      for await (const chunk of req) {
        body += chunk
        if (body.length > 4096) return send(413, { message: '请求内容过长' })
      }
      let data
      try {
        data = JSON.parse(body)
      } catch {
        return send(400, { message: 'JSON 格式错误' })
      }
      const name = typeof data?.name === 'string' ? data.name.trim() : ''
      if (!name || name.length > 20) return send(400, { message: '姓名需要 1–20 个字符' })
      if (!['研发部', '设计部', '运营部'].includes(data.department)) {
        return send(400, { message: '请选择有效部门' })
      }
      const item = { id: nextId++, name, department: data.department }
      employees.push(item)
      return send(201, item)
    }

    const match = pathname.match(/^\/employees\/(\d+)$/)
    if (match && req.method === 'DELETE') {
      const index = employees.findIndex(person => person.id === Number(match[1]))
      if (index < 0) return send(404, { message: '没有找到该工号，请重新查询' })
      const [removed] = employees.splice(index, 1)
      return send(200, removed)
    }
    send(404, { message: '接口不存在' })
  })
}
