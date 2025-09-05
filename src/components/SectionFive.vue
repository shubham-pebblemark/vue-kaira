<template>
  <section id="section-4" class="py-5">
    <div class="container">
      <div class="row">
        <div class="col-12 text-center">
          <h2 class="fw-bold display-5 mb-3 mb-md-5">
            Frequently asked <br />
            questions
          </h2>
        </div>
        <div class="col-12">
          <FaqItems :items="faqItems" />
          <!-- <FaqItems :products="products" /> -->
        </div>
      </div>
    </div>
  </section>
</template>
<script setup>
import FaqItems from '../components/FaqItems.vue'
import { faqItems } from '@/data/faqData.js'

// const products = [
//   { image: 'logo1.png', title: 'Product 2', description: 'Lorem ipsum dolor sit.' },
//   { image: 'logo2.png', title: 'Product 3', description: 'Lorem ipsum dolor sit.' },
//   { image: 'logo3.png', title: 'Product 4', description: 'Lorem ipsum dolor sit.' },
//   { image: 'logo4.png', title: 'Product 4', description: 'Lorem ipsum dolor sit.' },
//   { image: 'logo5.png', title: 'Product 4', description: 'Lorem ipsum dolor sit.' },
//   { image: 'logo1.png', title: 'Product 2', description: 'Lorem ipsum dolor sit.' },
//   { image: 'logo2.png', title: 'Product 3', description: 'Lorem ipsum dolor sit.' },
//   { image: 'logo3.png', title: 'Product 4', description: 'Lorem ipsum dolor sit.' },
//   { image: 'logo4.png', title: 'Product 4', description: 'Lorem ipsum dolor sit.' },
//   { image: 'logo5.png', title: 'Product 4', description: 'Lorem ipsum dolor sit.' },
// ]
</script>

<style scoped>
.carousel-subtitle {
  max-width: 600px;
  margin: 0 auto;
}
</style>
