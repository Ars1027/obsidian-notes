import { createRouter, createWebHashHistory } from 'vue-router'
import EmployeeList from './views/EmployeeList.vue'
import EmployeeCreate from './views/EmployeeCreate.vue'

export default createRouter({
  history: createWebHashHistory(),
  routes: [
    { path: '/', name: 'list', component: EmployeeList },
    { path: '/new', name: 'create', component: EmployeeCreate },
    { path: '/:pathMatch(.*)*', redirect: '/' },
  ],
})
