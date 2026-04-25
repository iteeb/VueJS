<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'

const router = useRouter()
const authors = ref([])
const bookData = ref({
  title: '',
  image: '',
  editor: '',
  year: '',
  author: '' 
})

fetch("http://localhost:3000/author/all")
  .then(res => {
    if (res.ok) return res.json();
    throw new Error("Erreur serveur");
  })
  .then(data => {
    authors.value = data;
  })
  .catch(err => {
    console.error("Erreur fetching authors:", err);
  });

function submitBook() {
  const token = localStorage.getItem('access_token');
  
  if (!bookData.value.title || !bookData.value.author) {
      alert("Please fill Title and Author!");
      return;
  }

  fetch("http://localhost:3000/books/new", {
    method: "POST",
    body: JSON.stringify(bookData.value),
    headers: {
      'Content-Type': 'application/json',
      'Authorization': 'Bearer ' + token
    }
  })
  .then(res => {
    if (res.ok) {
      alert("Livre ajouté avec succès!");
      router.push('/'); 
    } else if (res.status === 401) {
      alert("Unauthorized");
    } else {
      return res.json().then(err => { throw err });
    }
  })
  .catch(err => {
    console.error("Erreur:", err);
    alert("Problème de connexion ou erreur serveur");
  });
}
</script>

<template>
  <div class="add-container">
    <div class="form-card shadow-sm">
      
      <div class="mb-2">
        <label class="form-label fw-bold small">Title</label>
        <input v-model="bookData.title" type="text" class="form-control custom-input">
      </div>

      <div class="mb-2">
        <label class="form-label fw-bold small">Image</label>
        <input v-model="bookData.image" type="text" class="form-control custom-input">
      </div>

      <div class="mb-2">
        <label class="form-label fw-bold small">Editor</label>
        <input v-model="bookData.editor" type="text" class="form-control custom-input">
      </div>

      <div class="mb-2">
        <label class="form-label fw-bold small">Year</label>
        <input v-model="bookData.year" type="number" class="form-control custom-input">
      </div> 

      <div class="mb-4">
        <label class="form-label fw-bold small">Author</label>
        <input 
          v-model="bookData.author" 
          list="authors-list" 
          class="form-control custom-input" 
          placeholder="Select or type author"
        >
        <datalist id="authors-list">
          <option v-for="auth in authors" :key="auth.id" :value="auth.nom"></option>
        </datalist>
      </div>

      <div class="text-end">
        <button @click="submitBook" class="btn btn-primary login-btn">
          Ajouter Livre
        </button>
      </div>
    </div>
  </div>
</template>

<style scoped>
.add-container {
  background-color: #cccccc;
  padding: 40px 20px;
  min-height: 100vh;
  display: flex;
  justify-content: center;
}

.form-card {
  background-color: #e0e0e0;
  width: 100%;
  max-width: 900px;
  padding: 30px;
  border: 1px solid #b0b0b0;
}

.custom-input {
  border: 1px solid #999;
  padding: 8px;
  width: 100%;
}

.login-btn {
  background: linear-gradient(180deg, #4b7bec 0%, #3867d6 100%);
  border: 1px solid #2d5db3;
  padding: 8px 30px;
  font-weight: bold;
  color: white;
}
</style>