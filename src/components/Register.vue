<script setup>
import { ref } from 'vue'

const form = ref({
  username: '',
  email: '',
  password: ''
})
</script>
<template>
  <div class="container-fluid min-vh-100 d-flex align-items-center justify-content-center">
    <div class="col-12 col-md-6 col-lg-4">
      
      <div class="card shadow-sm border-0 p-4 bg-white rounded-3">
        <h2 class="text-center fw-bold mb-4 text-dark">Register</h2>
        
        <div class="mb-3">
          <label class="form-label fw-bold small m-0">Username</label>
          <input type="text" class="form-control rounded-0 border-secondary shadow-sm" placeholder="Username" v-model="form.username">
        </div>

        <div class="mb-3">
          <label class="form-label fw-bold small m-0">Email</label>
          <input type="email" class="form-control rounded-0 border-secondary shadow-sm" placeholder="Email" v-model="form.email">
        </div>

        <div class="mb-4">
          <label class="form-label fw-bold small m-0">Password</label>
          <input type="password" class="form-control rounded-0 border-secondary shadow-sm" placeholder="Password" v-model="form.password">
        </div>

        <div class="text-center d-grid gap-2">
          <button class="btn btn-primary">
            Register
          </button>
          
          <button class="btn btn-primary" @click="$router.push('/login')">
            Switch to Login
          </button>
        </div>
      </div>

    </div>
  </div>
</template>

