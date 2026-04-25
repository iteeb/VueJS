<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'

const books = ref([])
const router = useRouter()
const token = localStorage.getItem('access_token')

 const loadBooks = () => {
  fetch("http://localhost:3000/books/all")
    .then(res => res.json())
    .then(data => {
      books.value = data.listeBooks || data;
    })
    .catch(err => console.error("Erreur fetching books:", err));
}

loadBooks(); 

const deleteBook = (id) => {
  if (confirm("voulez vous supprimer ce livre?")) {
    fetch(`http://localhost:3000/books/delete/${id}`, {
      method: "DELETE",
      headers: {
        'Authorization': 'Bearer ' + token
      }
    })
    .then(res => {
      if (res.ok) {
        alert("Livre supprimé avec succès!");
        loadBooks();  
      } else {
        alert("Erreur lors de la suppression");
      }
    });
  }
}

 const goToEdit = (id) => {
  router.push(`/admin/edit-book/${id}`);
}
</script>

<template>
  <div class="container py-5">
    <div class="d-flex justify-content-between align-items-center mb-4">
      <h2 class="fw-bold">Gestion des Livres 📚</h2>
      <router-link to="/admin/add-book" class="btn btn-success">+ Nouveau Livre</router-link>
    </div>

    <div class="table-responsive bg-white shadow-sm p-3 rounded">
      <table class="table table-hover align-middle">
        <thead class="table-light">
          <tr>
            <th>Image</th>
            <th>Titre</th>
            <th>Auteur</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="book in books" :key="book.id">
            <td><img :src="book.image" width="50" class="rounded"></td>
            <td class="fw-bold">{{ book.title }}</td>
            <td>{{ book.author?.name  }}</td>
            <td>
              <button @click="goToEdit(book.id)" class="btn btn-sm btn-outline-warning me-2">Modifier</button>
              <button @click="deleteBook(book.id)" class="btn btn-sm btn-outline-danger">Supprimer</button>
            </td>
          </tr>
        </tbody>
      </table>
    </div>
  </div>
</template>