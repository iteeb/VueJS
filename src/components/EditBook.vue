<script setup>
import { ref } from 'vue'
import { useRoute, useRouter } from 'vue-router'

const route = useRoute()
const router = useRouter()
const bookId = route.params.id
const token = localStorage.getItem('access_token')

const bookData = ref({ title: '', editor: '', year: '', author: '' })

 fetch(`http://localhost:3000/books/one/${bookId}`)
  .then(res => res.json())
  .then(data => {
    bookData.value = data;
  });

 const updateBook = () => {
  fetch(`http://localhost:3000/books/update/${bookId}`, {
    method: "PUT",  
    body: JSON.stringify(bookData.value),
    headers: {
      'Content-Type': 'application/json',
      'Authorization': 'Bearer ' + token
    }
  })
  .then(res => {
    if (res.ok) {
      alert("Livre mis à jour avec succès!");
      router.push('/admin/dashboard');
    }
  });
}
</script>

<template>
  <div class="container py-5">
    <div class="card p-4 shadow-sm mx-auto" style="max-width: 600px;">
      <h3 class="mb-4">Modifier le livre</h3>
      <form @submit.prevent="updateBook">
        <div class="mb-3">
            <label class="form-label">Titre</label>
            <input v-model="bookData.title" type="text" class="form-control" required>
        </div>
        <div class="mb-3">
            <label class="form-label">Éditeur</label>
            <input v-model="bookData.editor" type="text" class="form-control" required>
        </div>
        <div class="mb-3">
            <label class="form-label">Année</label>
            <input v-model="bookData.year" type="number" class="form-control" required>
        </div>
        <div class="mb-3">
            <label class="form-label">Auteur</label>
            <input v-model="bookData.author" type="text" class="form-control" required>
        </div>
        <button type="submit" class="btn btn-primary w-100">Sauvegarder les changements</button>
      </form>
    </div>
  </div>
</template>