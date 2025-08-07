<template>
  <header class="app-header">
    <div class="container">
      <h1>Dong-a App Template</h1>
      <nav>
        <router-link to="/">Main</router-link>
        <router-link to="/api">Api</router-link>
      </nav>
    </div>
  </header>
</template>

<style lang="scss" scoped>
@use '@/assets/styles/variables.scss' as *;

.app-header {
  height: $header-height;
  background-color: $primary-color;
  color: white;
  display: flex;
  align-items: center;

  .container {
    display: flex;
    justify-content: space-between;
    align-items: center;
  }

  nav a {
    color: white;
    text-decoration: none;
    margin-left: 20px;

    &:hover {
      text-decoration: underline;
    }
  }
}
</style>
