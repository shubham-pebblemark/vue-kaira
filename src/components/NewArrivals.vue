<script setup>
import ProductCarousel from '../components/ProductCarousel.vue'
import { useProductStore } from '@/stores/useProductStore'
import { onMounted, computed } from 'vue'

const store = useProductStore()

onMounted(() => {
  store.fetchAll()
})

const products = computed(() => store.list)
</script>

<template>
  <div class="container">
    <h1>Our New Arrivals</h1>
    <button class="border-0 float-end">View All Products</button>
    <ProductCarousel :products="products" :itemsPerPageProp="4" />
  </div>
</template>
