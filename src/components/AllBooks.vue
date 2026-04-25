<script setup>
import { ref } from 'vue'

const books = ref([])
 
const getAllBooks = () => {
  fetch("http://localhost:3000/books/all")
    .then(res => {
      if (res.ok) {
        return res.json();
      }
      throw new Error("Erreur serveur");
    })
    .then(data => {
      books.value = data.listeBooks;
    })
    .catch(err => {
      console.error("Erreur fetching books:", err);
    }) 
}
getAllBooks();
</script>

<template>
  <div class="container mt-5">
    <h2 class="mb-4">Ma Bibliothèque</h2>

    

    <div class="row">
      <div v-for="book in books" :key="book.id" class="col-md-4 mb-4">
        <div class="card h-100 shadow-sm">
          <img :src="book.image" class="card-img-top" alt="Book Cover">
          
          <div class="card-body">
            <h5 class="card-title">{{ book.title }}</h5>
            <h6 class="card-subtitle mb-2 text-muted">{{ book.author }}</h6>
           </div>
          
          <div class="card-footer bg-white border-top-0 d-flex justify-content-between">
            <span class="badge bg-info text-dark">{{ book.year }}</span>
            <button class="btn btn-outline-primary btn-sm">Détails</button>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
.card-img-top {
  height: 250px;
  object-fit: cover;
}
.card {
  transition: transform 0.2s;
}
.card:hover {
  transform: translateY(-5px);
}
</style>