<script setup>
import { ref } from 'vue'
import Card from './Card.vue' 

const books = ref([
  { 
    id: 1, 
    title: "L'étranger", 
    description: "Un résumé captivant pour ce livre incontournable.", 
    image: new URL('../assets/img/letranger-995405.jpg', import.meta.url).href 
  },
  { 
    id: 2, 
    title: "Le Procès", 
    description: "Découvrez pourquoi ce livre est un best-seller.", 
    image: new URL('../assets/img/le-proces-751.jpg', import.meta.url).href 
  },
  { 
    id: 3, 
    title: "La Formule de Dieu", 
    description: "Un récit qui restera gravé dans votre mémoire.", 
    image: new URL('../assets/img/LA_FORMULE_DE_DIEU_100.png', import.meta.url).href 
  }
])
</script>

<template>
  
        <div class="bg-white py-5 mb-4 shadow-sm">
      <div class="text-center">
        <h1 class="fw-bold">Découvrez des livres pour tous les goûts</h1>
        <p class="text-muted small">Des classiques intemporels aux derniers best-sellers, trouvez votre prochaine lecture ici.</p>
        <button class="btn btn-primary">Explorer le catalogue</button>
      </div>
    </div>

    <div class="container-fluid pb-5">
      <h3 class="text-center mb-4 text-dark">Livres populaires</h3>
      <div class="row g-5 justify-content-center px-lg-5 mx-0">
        
        <Card 
          v-for="book in books" 
          :key="book.id" 
          :book="book" 
        />

      </div>
    </div>

  <div class="footer text-white py-4 mt-5">
    <div class="text-center">
      <h5 class="fw-bold">Besoin d'aide?</h5>
      <p class="small">Contactez-nous pour toute question ou assistance.</p>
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




