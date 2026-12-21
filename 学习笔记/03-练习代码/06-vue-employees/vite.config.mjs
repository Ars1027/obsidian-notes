import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import { mountEmployees } from './mock/employees.mjs'

// 开发和预览共用一套模拟接口，每次启动都创建独立的数据。
export default defineConfig({
  plugins: [
    vue(),
    {
      name: 'local-employee-api',
      configureServer: mountEmployees,
      configurePreviewServer: mountEmployees,
    },
  ],
  server: { host: '127.0.0.1' },
  preview: { host: '127.0.0.1' },
})
