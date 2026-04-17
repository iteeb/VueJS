<script setup>
// Props bch el Component ya3raf anehou lkteb bch yaffichih
defineProps({
  book: {
    type: Object,
    required: true
  }
})
</script>

<template>
  <div class="col-12 col-md-4 col-lg-3">
    <div class="card text-center p-4 ">
      <img :src="book.image" class="card-img-top mx-auto mb-3" style="max-height: 250px; width: auto;">
      <div class="card-body p-0">
        <h5 class="card-title text-primary fw-bold mb-3">{{ book.title }}</h5>
        <p class="card-text fw-bold text-dark mb-4">{{ book.description }}</p>
        <button class="btn btn-outline-primary btn-sm px-4">Voir plus</button>
      </div>
    </div>
  </div>
</template>


<style scoped>  
.card {
  transition: transform 0.2s;
}
.card:hover {
  transform: translateY(-5px);
}
</style>