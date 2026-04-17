<script setup>
import { ref } from 'vue'

const form = ref({
  username: '',
  password: ''
})
</script>

<template>
  <div class="container-fluid min-vh-100 d-flex align-items-center justify-content-center">
    <div class="col-12 col-md-6 col-lg-4">
      
      <div class="card shadow-sm border-0 p-4 bg-white rounded-3">
        <h2 class="text-center fw-bold mb-4 text-dark">Login</h2>
        
        <div class="mb-3">
          <label class="form-label fw-bold small m-0">Username</label>
          <input type="text" class="form-control"  v-model="form.username">
        </div>

        <div class="mb-4">
          <label class="form-label fw-bold small m-0">Password</label>
          <input type="password" class="form-control" v-model="form.password">
        </div>

        <div class="text-center d-grid gap-2">
          <button class="btn btn-primary">
            Login
          </button>
          
          <button class="btn btn-primary" @click="$router.push('/register')">
            Switch to Register
          </button>
        </div>
      </div>

    </div>
  </div>
</template>



<style scoped>

 
</style>