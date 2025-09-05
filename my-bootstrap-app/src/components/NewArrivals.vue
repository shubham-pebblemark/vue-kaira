<!-- components/ProductGrid.vue -->
<template>
  <section class="py-5">
    <div class="container">
      <h1>Our New Arrivals</h1>
      <button class="border-0 float-end">View All Products</button>
      <div class="row g-3">
        <div v-for="(p, i) in products" :key="i" class="col-6 col-md-4 col-lg-3">
          <div class="card h-100">
            <img
              :src="getImage(p.image)"
              class="card-img-top"
              style="height: 250px; object-fit: cover"
              :alt="p.title"
            />
            <div class="card-body">
              <h1>sdfasd</h1>
              <h6 class="text-uppercase">{{ p.title }}</h6>
              <p class="small text-muted">{{ p.price }}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
const props = defineProps({
  products: {
    type: Array,
    required: true,
  },
})

// Utility to resolve image path
const getImage = (img) => new URL(`../assets/${img}`, import.meta.url).href
</script>
