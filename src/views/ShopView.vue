<template>
  <section class="py-5 bg-light">
    <div class="container">
      <h2 class="mb-4">Shop Products</h2>

      <!-- category filter -->
      <div class="mb-4">
        <select v-model="store.selectedCategory" class="form-select w-auto d-inline-block">
          <option v-for="cat in store.categories" :key="cat" :value="cat">
            {{ cat }}
          </option>
        </select>
      </div>

      <div v-if="!store.loaded" class="text-center">Loading...</div>

      <div class="row g-4" v-else>
        <div class="col-md-4 col-lg-3" v-for="product in store.filteredList" :key="product.id">
          <div class="card h-100">
            <img
              :src="product.image"
              class="card-img-top"
              :alt="product.title"
              style="height: 250px; object-fit: contain"
            />
            <div class="card-body d-flex flex-column">
              <h6 class="card-title mb-2">{{ product.title }}</h6>
              <p class="card-text text-muted mb-2">$ {{ product.price }}</p>
              <button class="btn btn-outline-primary mt-auto">Add to Cart</button>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
import { onMounted } from 'vue'
import { useProductStore } from '@/stores/useProductStore'

const store = useProductStore()

onMounted(() => {
  store.fetchAll()
})
</script>
