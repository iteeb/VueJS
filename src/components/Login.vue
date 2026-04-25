<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'




let emailValue = ref('')
let passwordValue = ref('')
let router = useRouter()


function submitHandler() {
    fetch("http://localhost:3000/auth/signin", {
        method: "POST",
        body: JSON.stringify({
            "identifiant": emailValue.value, 
            "password": passwordValue.value
        }),
        headers: {
            'Content-Type': 'application/json'
        }
    })
    .then(res => {
         return res.json().then(data => {
            if (res.ok) {
                return data;  
            } else {
                 throw new Error(data.message || "Email ou mot de passe incorrect");
            }
        });
    })
    .then(data => {
        console.log("Data:", data);
        
        localStorage.setItem("access_token", data.access_token);
        
        alert("Login successful! ");
        router.push('/');
    })
    .catch(err => {
        console.error("Erreur Fetch:", err);
        alert(err.message);
    });
}
</script>

<template>
  <div class="container-fluid min-vh-100 d-flex align-items-center justify-content-center">
    <div class="col-12 col-md-6 col-lg-4">
      
      <div class="card shadow-sm border-0 p-4 bg-white rounded-3">
        <h2 class="text-center fw-bold mb-4 text-dark">Login</h2>
        
        <div class="mb-3">
          <label class="form-label fw-bold small m-0">Email</label>
          <input type="text" class="form-control"  v-model="emailValue">
        </div>

        <div class="mb-4">
          <label class="form-label fw-bold small m-0">Password</label>
          <input type="password" class="form-control" v-model="passwordValue">
        </div>

        <div class="text-center d-grid gap-2">
          <button class="btn btn-primary" @click="submitHandler">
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