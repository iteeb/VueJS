<script setup>
defineProps(['book'])
defineEmits(['toggle-fav'])
</script>

<template>
  <div class="col-12 col-md-4 col-lg-3">
    <div class="card h-100 shadow-sm border-0 p-3 text-center">
      <img :src="book.image" class="card-img-top mx-auto mb-3" style="max-height: 180px; width: auto; object-fit: contain;">
      <div class="card-body d-flex flex-column">
        <h6 class="fw-bold text-primary">{{ book.title }}</h6>
        <p class="text-muted small mb-3">{{ book.author.name }}</p>
        
        <div class="mt-auto d-flex justify-content-between align-items-center">
          <button class="btn btn-sm btn-outline-primary px-3">Voir plus</button>
          <span @click="$emit('toggle-fav', book)" style="cursor: pointer; font-size: 1.5rem;">
            {{ book.isFavorite ? yes : no }}
          </span>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
.card {
  transition: all 0.3s ease;
}
.card:hover {
  transform: translateY(-10px);
  box-shadow: 0 10px 20px rgba(0,0,0,0.1) !important;
}
.text-truncate-2 {
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;  
  overflow: hidden;
}
</style>

