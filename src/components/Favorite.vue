<script setup>
import { ref } from 'vue'
import Card from '../components/Card.vue'

const favBooks = ref([])
 
 const favIds = JSON.parse(localStorage.getItem('my_fav_ids')) || []

 fetch("http://localhost:3000/books/all")
  .then(res => res.json())
  .then(data => {
    const list = data.listeBooks || data;
    
     favBooks.value = list
      .filter(b => favIds.includes(b.id))
      .map(b => ({ ...b, isFavorite: true }));  
      
   })
  .catch(err => {
    console.error(err);
   });
</script>

<template>
  <div class="container py-5">
    <h2 class="fw-bold mb-4">Mes Favoris </h2>
    
    <div v-if="favBooks.length > 0" class="row g-4">
      <Card v-for="book in favBooks" :key="book.id" :book="book" />
    </div>
    
    <div  class="text-center py-5">
      <h4 class="text-muted"> Aucun livre trouvé </h4>
      <router-link to="/allBooks" class="btn btn-primary mt-3">Parcourir les livres</router-link>
    </div>
  </div>
</template>