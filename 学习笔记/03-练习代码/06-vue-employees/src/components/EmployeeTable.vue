<script setup lang="ts">
import type { Employee } from '../types'

defineProps<{ rows: Employee[]; busy: boolean }>()
const emit = defineEmits<{ remove: [person: Employee] }>()
</script>

<template>
  <table aria-label="员工信息">
    <thead>
      <tr><th>工号</th><th>姓名</th><th>部门</th><th>操作</th></tr>
    </thead>
    <tbody>
      <tr v-for="person in rows" :key="person.id">
        <td class="id">{{ person.id }}</td>
        <td><strong>{{ person.name }}</strong></td>
        <td><span class="tag" :data-dept="person.department">{{ person.department }}</span></td>
        <td>
          <button class="remove" :disabled="busy" :aria-label="'删除 ' + person.name + ' ' + person.id"
            @click="emit('remove', person)">删除</button>
        </td>
      </tr>
    </tbody>
  </table>
</template>
