<template>
  <section class="carousel-section" id="banner">
    <div class="container position-relative">
      <h2 class="fw-bold display-5 mb-3">New Collections</h2>
      <p class="carousel-subtitle">
        Lorem ipsum dolor sit amet consectetur adipisicing elit. Saepe voluptas ut dolorum
        consequuntur, adipisci repellat!
      </p>

      <div class="carousel-container">
        <!-- Carousel wrapper -->
        <div class="carousel-wrapper overflow-hidden">
          <div
            class="d-flex transition"
            :style="{
              transform: `translateX(-${translateX}%)`,
              width: `${visibleItems.length * (100 / itemsPerPage)}%`,
            }"
          >
            <div
              class="carousel-item-wrapper"
              v-for="(item, index) in visibleItems"
              :key="index"
              :style="{ width: `${100 / visibleItems.length}%` }"
            >
              <div class="card border-0 h-100">
                <img
                  :src="getImage(item.image)"
                  class="card-img-top rounded carousel-image"
                  :alt="item.title"
                />
                <div class="card-body px-0">
                  <h5 class="fw-semibold text-uppercase mb-2">{{ item.title }}</h5>
                  <p class="text-muted small mb-2">{{ item.description }}</p>
                  <a href="#" class="text-decoration-underline small">DISCOVER NOW</a>
                </div>
              </div>
            </div>
          </div>
        </div>

        <!-- Arrows -->
        <button class="carousel-arrow start" @click="prevSlide">
          <i class="bi bi-arrow-left"></i>
        </button>
        <button class="carousel-arrow end" @click="nextSlide">
          <i class="bi bi-arrow-right"></i>
        </button>
      </div>
    </div>
  </section>
</template>

<script setup>
import { ref, computed, onMounted, onUnmounted } from 'vue'

const allProducts = [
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

const currentIndex = ref(0)
const itemsPerPage = ref(3)

const updateItemsPerPage = () => {
  const width = window.innerWidth
  if (width < 576) {
    itemsPerPage.value = 1
  } else if (width < 992) {
    itemsPerPage.value = 2
  } else {
    itemsPerPage.value = 3
  }
}

const visibleItems = computed(() => {
  const result = []
  for (let i = 0; i < allProducts.length; i++) {
    const index = (currentIndex.value + i) % allProducts.length
    result.push(allProducts[index])
  }
  return result.slice(0, itemsPerPage.value + 2)
})

const translateX = computed(() => {
  return (100 / visibleItems.value.length) * 0
})

const nextSlide = () => {
  currentIndex.value = (currentIndex.value + 1) % allProducts.length
}

const prevSlide = () => {
  currentIndex.value = (currentIndex.value - 1 + allProducts.length) % allProducts.length
}

const getImage = (img) => {
  return new URL(`../assets/images/${img}`, import.meta.url).href
}

onMounted(() => {
  updateItemsPerPage()
  window.addEventListener('resize', updateItemsPerPage)
})

onUnmounted(() => {
  window.removeEventListener('resize', updateItemsPerPage)
})
</script>

<style scoped>
#banner {
  background-color: rgb(241, 241, 240);
}
.carousel-section {
  padding-top: 3rem;
  padding-bottom: 3rem;
  background-color: #fff;
  text-align: center;
  position: relative;
  overflow: visible;
}

.carousel-subtitle {
  max-width: 600px;
  margin: 0 auto;
}

.carousel-container {
  margin-top: 3rem;
  position: relative;
  overflow: visible;
}

.carousel-wrapper {
  width: 100%;
  overflow: hidden;
}

.transition {
  transition: transform 0.5s ease-in-out;
}

.carousel-item-wrapper {
  padding-left: 1rem;
  padding-right: 1rem;
}

.carousel-image {
  height: 380px;
  object-fit: cover;
}

.carousel-arrow {
  position: absolute;
  top: 50%;
  transform: translateY(-50%);
  background-color: #fff;
  border: none;
  box-shadow: 0 4px 8px rgba(0, 0, 0, 0.1);
  border-radius: 50%;
  padding: 0.5rem 0.7rem;
  font-size: 1.2rem;
  z-index: 10;
}

.carousel-arrow.start {
  left: -60px;
}

.carousel-arrow.end {
  right: -60px;
}
/* For Medium Screen Size  */
@media screen and (min-width: 768px) and (max-width: 991px) {
}
/* For Small Screen Size  */
@media screen and (min-width: 576px) and (max-width: 767px) {
  .carousel-arrow.start {
    left: 10px;
  }

  .carousel-arrow.end {
    right: 10px;
  }
}
/* For Mobile Screen Size  */
@media screen and (max-width: 575px) {
  .carousel-arrow.start {
    left: 10px;
  }

  .carousel-arrow.end {
    right: 10px;
  }
}
</style>
