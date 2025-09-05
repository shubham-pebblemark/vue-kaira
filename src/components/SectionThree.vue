<template>
  <section id="section-3" class="py-5">
    <div class="container">
      <div class="row">
        <div class="col-12 text-center">
          <h2 class="fw-bold display-5 mb-3">Customer Review</h2>
          <p class="carousel-subtitle">
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Saepe voluptas ut dolorum
            consequuntur, adipisci repellat!
          </p>
        </div>
        <div class="col-12">
          <TestimonialCarousel :products="products" />
        </div>
      </div>
    </div>
  </section>
</template>
<script setup>
import TestimonialCarousel from '../components/TestimonialCarousel.vue'

const products = [
  {
    image: 'insta-item2.jpg',
    title: 'Denim craze',
    description:
      '“Best fitted white denim shirt more white denim than expected flexible crazy soft.”',
  },
  { image: 'insta-item3.jpg', title: 'Product 2', description: 'Lorem ipsum dolor sit.' },
  { image: 'insta-item6.jpg', title: 'Product 3', description: 'Lorem ipsum dolor sit.' },
  { image: 'insta-item5.jpg', title: 'Product 4', description: 'Lorem ipsum dolor sit.' },
]
</script>

<style scoped>
#section-3 {
  background-color: #ccc;
}
.carousel-subtitle {
  max-width: 600px;
  margin: 0 auto;
}
</style>
