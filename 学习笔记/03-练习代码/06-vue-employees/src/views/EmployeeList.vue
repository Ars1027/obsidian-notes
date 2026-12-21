<script setup lang="ts">
import { computed, onMounted, ref } from 'vue'
import EmployeeTable from '../components/EmployeeTable.vue'
import { departments, type Employee } from '../types'
import { deleteEmployee, errorText, listEmployees } from '../api'

const name = ref('')
const department = ref('')
const rows = ref<Employee[]>([])
const busy = ref(false)
const error = ref('')
const message = ref('')
const departmentCount = computed(() => new Set(rows.value.map(p => p.department)).size)

async function search() {
  if (busy.value) return
  busy.value = true
  error.value = ''
  message.value = ''
  try {
    rows.value = await listEmployees(name.value, department.value)
  } catch (e) {
    rows.value = []
    error.value = errorText(e)
  } finally {
    busy.value = false
  }
}

function reset() {
  name.value = ''
  department.value = ''
  search()
}

async function remove(person: Employee) {
  if (busy.value || !window.confirm('确认删除 ' + person.name + '（工号 ' + person.id + '）？')) return
  busy.value = true
  error.value = ''
  message.value = ''
  try {
    await deleteEmployee(person.id)
    rows.value = rows.value.filter(row => row.id !== person.id)
    message.value = '已删除 ' + person.name + '（工号 ' + person.id + '）'
  } catch (e) {
    error.value = errorText(e)
  } finally {
    busy.value = false
  }
}

onMounted(search)
</script>

<template>
  <div class="title-row">
    <h1>员工名册</h1>
    <RouterLink v-if="!busy" to="/new" class="primary">＋ 添加员工</RouterLink>
  </div>

  <section class="panel" :aria-busy="busy">
    <form class="filters" @submit.prevent="search">
      <label>姓名
        <input v-model="name" type="search" placeholder="输入姓名或部分文字" :disabled="busy">
      </label>
      <label>部门
        <select v-model="department" :disabled="busy">
          <option value="">全部部门</option>
          <option v-for="item in departments" :key="item">{{ item }}</option>
        </select>
      </label>
      <button type="submit" class="primary" :disabled="busy">查询</button>
      <button type="button" :disabled="busy" @click="reset">重置</button>
    </form>
    <p v-if="error" class="error" role="alert">{{ error }}</p>
    <p v-if="message" class="success" role="status">{{ message }}</p>
    <p v-if="busy" class="summary" role="status">正在处理…</p>
    <p v-else-if="rows.length" class="summary" role="status">
      查询结果　<strong>{{ rows.length }}</strong> 人　·　{{ departmentCount }} 个部门
    </p>
    <p v-else-if="!error" class="empty">没有匹配的员工</p>
    <EmployeeTable v-if="rows.length" :rows="rows" :busy="busy" @remove="remove" />
  </section>
</template>
