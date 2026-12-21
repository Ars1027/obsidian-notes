import type { Employee, NewEmployee } from './types'

// 统一处理 HTTP 错误。接口不通时 fetch 本身也可能抛出异常。
async function request<T>(url: string, options?: RequestInit): Promise<T> {
  const response = await fetch(url, options)
  if (!response.ok) {
    const error = await response.json().catch(() => null)
    throw new Error(error?.message || 'HTTP ' + response.status)
  }
  return response.json()
}

export async function listEmployees(name: string, department: string) {
  const params = new URLSearchParams({ name: name.trim(), department })
  const data = await request<{ items: Employee[] }>('/api/employees?' + params)
  return data.items
}

export function addEmployee(input: NewEmployee) {
  return request<Employee>('/api/employees', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(input),
  })
}

export function deleteEmployee(id: number) {
  return request<Employee>('/api/employees/' + id, { method: 'DELETE' })
}

export function errorText(error: unknown) {
  if (error instanceof TypeError) return '连接失败，请检查本地服务后重试'
  return error instanceof Error ? error.message : '操作失败，请重试'
}
