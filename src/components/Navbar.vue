<script setup>

</script>
<template>
  <nav class="navbar navbar-expand-lg custom-navbar shadow-sm">
    <div class="container-fluid px-4">
      <router-link class="navbar-brand fw-bold text-white fs-3" to="/">
        Bookstore
      </router-link>

      <div class="ms-auto">
        <ul class="navbar-nav gap-4">
          <li class="nav-item">
            <router-link class="nav-link text-white text-uppercase fw-semibold" to="/">
              Home
            </router-link>
          </li>
          <li class="nav-item">
            <router-link class="nav-link text-white text-uppercase fw-semibold" to="/login">
              Login
            </router-link>
          </li>
        </ul>
      </div>
    </div>
  </nav>
</template>

<style scoped>
.custom-navbar {
  background: linear-gradient(180deg, #1e40af 0%, #3b82f6 100%);
 
}

</style>