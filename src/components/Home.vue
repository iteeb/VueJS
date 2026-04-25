<script setup>
import { ref } from 'vue'
import Card from './Card.vue' 

const books = ref([]) 
 const favIds = ref(JSON.parse(localStorage.getItem('my_fav_ids')) || [])

 fetch("http://localhost:3000/books/all")
  .then(res => {
    if (res.ok) return res.json();
    throw new Error("Erreur serveur");
  })
  .then(data => {
    const rawBooks = data.listeBooks || data; 
    
     books.value = rawBooks.map(book => ({
      ...book,
      isFavorite: favIds.value.includes(book.id)
    }));
})
  .catch(err => {
    console.error("Erreur:", err);
    });

 const handleToggleFav = (book) => {
  book.isFavorite = !book.isFavorite;

  if (book.isFavorite) {
    favIds.value.push(book.id);
  } else {
    favIds.value = favIds.value.filter(id => id !== book.id);
  }

   localStorage.setItem('my_fav_ids', JSON.stringify(favIds.value));
}
</script>

<template>
  <div class="bg-white py-5 mb-4 shadow-sm">
    <div class="container text-center">
      <h1 class="fw-bold">Découvrez des livres pour tous les goûts</h1>
      <p class="text-muted small">Trouvez votre prochaine lecture ici.</p>
      <button class="btn btn-primary">Explorer le catalogue</button>
    </div>
  </div>

  <div class="container-fluid pb-5">
    <h3 class="text-center mb-4 text-dark text-uppercase fw-bold">Livres populaires</h3>

    <div class="row g-5 justify-content-center px-lg-5 mx-0">
      <Card 
        v-for="book in books" 
        :key="book.id" 
        :book="book" 
        @toggle-fav="handleToggleFav" 
      />
      
      <div v-if="books.length === 0" class="text-center mt-5">
        <p class="text-muted">Aucun livre trouvé dans la base de données.</p>
      </div>
    </div>
  </div>

  <div class="footer text-white py-4 mt-5">
    <div class="text-center">
      <h5 class="fw-bold">Besoin d'aide?</h5>
      <button class="btn btn-primary">Contactez-nous</button>
    </div>
  </div>
</template>

<style scoped>
.footer {
  background-color:#212529;
  color: white;
  padding: 20px 0;
}
</style>