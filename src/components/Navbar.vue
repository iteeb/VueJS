<script setup>
import { ref, onMounted } from 'vue'
import { useRouter } from 'vue-router'

const router = useRouter()
const isLoggedIn = ref(false)

 onMounted(() => {
  isLoggedIn.value = !!localStorage.getItem('access_token')
})

function logout() {
  localStorage.removeItem('access_token')  
  isLoggedIn.value = false  
  alert("Logged out!")
  router.push('/login')  
}
</script>

<template>
  <nav class="navbar navbar-expand-lg custom-navbar shadow-sm">
    <div class="container-fluid px-4">
      <router-link class="navbar-brand fw-bold text-white fs-3" to="/">
        Bookstore
      </router-link>

      <div class="ms-auto">
        <ul class="navbar-nav gap-4 align-items-center">
          <li class="nav-item">
            <router-link class="nav-link text-white text-uppercase fw-semibold" to="/">
              Home
            </router-link>
          </li>

          <template v-if="isLoggedIn">
            <li class="nav-item">
              <router-link class="nav-link text-white text-uppercase fw-semibold" to="/actualite">
                Actualité
              </router-link>
            </li>
            <li class="nav-item">
              <router-link class="nav-link text-white text-uppercase fw-semibold" to="/allbooks">
                All Books
              </router-link>
            </li>
            <li class="nav-item">
              <router-link class="nav-link text-white text-uppercase fw-semibold" to="/addBook">
                Add
              </router-link>
            </li>
            <li class="nav-item">
              <router-link class="nav-link text-white text-uppercase fw-semibold" to="/favorites">
                Favorites
              </router-link>
            </li>
            <li class="nav-item">
              <button @click="logout" class="btn btn-outline-light btn-sm text-uppercase fw-bold">
                Logout
              </button>
            </li>
          </template>

          <li v-else class="nav-item">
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
  padding: 15px 0;
}
.nav-link:hover {
  opacity: 0.8;
}
</style>