<template>
  <section id="section-1" class="py-5">
    <div class="container">
      <div class="row">
        <div class="col-12 text-center">
          <h2 class="fw-bold display-5 mb-3">Main New Collections Product Pass Through Props</h2>
          <p class="carousel-subtitle">
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Saepe voluptas ut dolorum
            consequuntur, adipisci repellat!
          </p>
        </div>
        <div class="col-12">
          <ProductCarousel :products="products" :itemsPerPageProp="3" />
        </div>
      </div>
    </div>
  </section>
</template>
<script setup>
import ProductCarousel from '../components/ProductCarousel.vue'

const products = [
  { image: 'banner-image-3.jpg', title: 'Product 1', description: 'Lorem ipsum dolor sit.' },
  { image: 'banner-image-4.jpg', title: 'Product 2', description: 'Lorem ipsum dolor sit.' },
  { image: 'banner-image-5.jpg', title: 'Product 3', description: 'Lorem ipsum dolor sit.' },
  { image: 'banner-image-3.jpg', title: 'Product 4', description: 'Lorem ipsum dolor sit.' },
  { image: 'banner-image-4.jpg', title: 'Product 5', description: 'Lorem ipsum dolor sit.' },
  { image: 'banner-image-5.jpg', title: 'Product 6', description: 'Lorem ipsum dolor sit.' },
  { image: 'banner-image-4.jpg', title: 'Product 7', description: 'Lorem ipsum dolor sit.' },
  { image: 'banner-image-5.jpg', title: 'Product 8', description: 'Lorem ipsum dolor sit.' },
  { image: 'banner-image-3.jpg', title: 'Product 9', description: 'Lorem ipsum dolor sit.' },
  { image: 'banner-image-4.jpg', title: 'Product 10', description: 'Lorem ipsum dolor sit.' },
]
</script>

<style scoped>
#section-1 {
  background-color: #ccc;
}
.carousel-subtitle {
  max-width: 600px;
  margin: 0 auto;
}
</style>
