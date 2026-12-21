<template>
  <header class="mast">
    <div class="wrap bar">
      <RouterLink to="/" class="brand">
        <svg width="32" height="32" viewBox="0 0 32 32" aria-hidden="true">
          <rect width="32" height="32" rx="9" fill="#106858"/>
          <path d="M7 8h6l3 6 3-6h6l-9 17z" fill="#b5ebd7"/>
          <path d="M12 8h8l-4 8z" fill="white"/>
        </svg>
        Vue 实验室
      </RouterLink>
    </div>
  </header>
  <main class="wrap">
    <RouterView />
  </main>
</template>
