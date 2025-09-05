<template>
  <section>
    <div class="container my-5">
      <div class="row">
        <div v-for="(p, i) in category" :key="i" class="col-4">
          <div class="card h-100 border-0 rounded-0">
            <ImageHover :image="p.image" class="" />
            <!-- <img :src="getImage(p.image)" class="card-img-top" /> -->
            <div class="card-body">
              <h6 class="text-uppercase">{{ p.category }}</h6>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>
<script setup>
import { category } from '@/data/category'
import ImageHover from '../components/ImageHover.vue'
const getImage = (img) => new URL(`../assets/images/${img}`, import.meta.url).href
</script>
