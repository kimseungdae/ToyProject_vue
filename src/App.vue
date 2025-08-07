<template>
  <div id="app">
    <AuthProvider>
      <AppHeader />
      <main class="main-content">
        <div class="container">
          <RouterView />
        </div>
      </main>
    </AuthProvider>
  </div>
</template>

<script setup lang="ts">
import AppHeader from '@/components/common/AppHeader.vue'
import AuthProvider from '@/contexts/AuthContext.vue'
</script>

<style lang="scss">
@use '@/assets/styles/main.scss' as *;

#app {
  min-height: 100vh;
}

.main-content {
  padding-top: 20px;
}
</style>
