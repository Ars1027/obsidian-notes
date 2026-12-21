<script setup lang="ts">
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { departments, type Department } from '../types'
import { addEmployee, errorText } from '../api'

const router = useRouter()
const name = ref('')
const department = ref<Department | ''>('')
const saving = ref(false)
const error = ref('')

async function save() {
  if (saving.value) return
  const cleanName = name.value.trim()
  if (!cleanName || !department.value) {
    error.value = '请填写有效姓名并选择部门'
    return
  }
  saving.value = true
  error.value = ''
  try {
    await addEmployee({ name: cleanName, department: department.value })
    await router.replace({ name: 'list' })
  } catch (e) {
    error.value = errorText(e)
  } finally {
    saving.value = false
  }
}
</script>

<template>
  <section class="create">
    <RouterLink to="/" class="back">← 员工名册</RouterLink>
    <h1>添加员工</h1>
    <form class="panel editor" @submit.prevent="save">
      <label>姓名
        <input v-model="name" placeholder="例如 沈舟" maxlength="20" required :disabled="saving">
      </label>
      <label>部门
        <select v-model="department" required :disabled="saving">
          <option disabled value="">请选择部门</option>
          <option v-for="item in departments" :key="item">{{ item }}</option>
        </select>
      </label>
      <p v-if="error" class="error" role="alert">{{ error }}</p>
      <div class="actions">
        <button class="primary" type="submit" :disabled="saving">{{ saving ? '保存中…' : '保存员工' }}</button>
        <RouterLink v-if="!saving" to="/">取消</RouterLink>
      </div>
    </form>
  </section>
</template>
