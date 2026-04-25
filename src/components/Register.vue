<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'

let usernameValue = ref('')
let emailValue = ref('')
let passwordValue = ref('')
let router = useRouter()

function registerHandler() {
    fetch("http://localhost:3000/auth/signup", {
        method: "POST",
        body: JSON.stringify({
            "email": emailValue.value,
            "password": passwordValue.value,
            "username": usernameValue.value 
        }),
        headers: {
            'Content-Type': 'application/json'
        }
    })
    .then(res => {
         if (!res.ok) {
             return res.json().then(errData => {
                throw new Error( "Erreur lors de l'inscription");
            });
        }
        return res.json();
    })
    .then(data => {
        alert("Compte crée avec succès !");
        router.push('/login');
    })
    .catch(err => {
        console.error(err);
        alert(err.message);
    });
}
</script>
<template>
  <div class="container-fluid min-vh-100 d-flex align-items-center justify-content-center">
    <div class="col-12 col-md-6 col-lg-4">
      
      <div class="card shadow-sm border-0 p-4 bg-white rounded-3">
        <h2 class="text-center fw-bold mb-4 text-dark">Register</h2>
        
        <div class="mb-3">
          <label class="form-label fw-bold small m-0">Username</label>
          <input type="text" class="form-control "   v-model="usernameValue">
        </div>

        <div class="mb-3">
          <label class="form-label fw-bold small m-0">Email</label>
          <input type="email" class="form-control " v-model="emailValue">
        </div>

        <div class="mb-4">
          <label class="form-label fw-bold small m-0">Password</label>
          <input type="password" class="form-control" v-model="passwordValue">
        </div>

        <div class="text-center d-grid gap-2">
          <button class="btn btn-primary" @click="registerHandler">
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

