<template>
  <section class="carousel-section">
    <div class="container position-relative">
      <div class="carousel-container" @mouseenter="pauseAutoplay" @mouseleave="startAutoplay">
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
              class="carousel-item-wrapper image-zoom-effect"
              v-for="(item, index) in visibleItems"
              :key="index"
              :style="{ width: `${100 / visibleItems.length}%` }"
            >
              <div class="card bg-transparent border-0 h-100">
                <div class="image-holder">
                  <img
                    :src="getImage(item.image)"
                    class="card-img-top rounded carousel-image"
                    :alt="item.title"
                  />
                </div>
                <div class="card-body px-0">
                  <h5 class="fw-semibold text-uppercase mb-2">{{ item.title }}</h5>
                  <p class="text-muted small mb-2">{{ item.price }}</p>
                  <a href="#" class="text-decoration-underline small">DISCOVER NOW</a>
                </div>
              </div>
            </div>
          </div>
        </div>

        <button class="carousel-arrow start" @click="prevSlide">
          <i class="bi bi-arrow-left"></i>
        </button>
        <button class="carousel-arrow end" @click="nextSlide">
          <i class="bi bi-arrow-right"></i>
        </button>

        <div class="dots-container d-flex justify-content-center mt-4">
          <button
            v-for="n in totalPages"
            :key="n"
            class="dot"
            :class="{ active: n - 1 === activePage }"
            @click="goToSlide(n - 1)"
          ></button>
        </div>
      </div>
    </div>
  </section>
</template>
<script setup>
import { ref, computed, onMounted, onUnmounted } from 'vue'

const props = defineProps({
  products: {
    type: Array,
    default: () => [
      { image: 'banner-image-3.jpg', title: 'Default Product', description: 'Fallback product.' },
    ],
  },
  itemsPerPageProp: {
    type: Number,
    default: null, // null means we will auto-calculate based on screen size if not passed
  },
})

const currentIndex = ref(0)
const itemsPerPage = ref(3)
if (props.itemsPerPageProp !== null) {
  itemsPerPage.value = props.itemsPerPageProp
}
// Update itemsPerPage based on window width
const updateItemsPerPage = () => {
  const width = window.innerWidth
  if (width < 576) {
    itemsPerPage.value = 1
  } else if (width < 992) {
    itemsPerPage.value = 2 // Show 2 items on tablets
  }
}

const visibleItems = computed(() => {
  const result = []
  for (let i = 0; i < itemsPerPage.value; i++) {
    const index = (currentIndex.value + i) % props.products.length
    const item = props.products[index]
    // Add a check to avoid undefined items or missing image
    if (item && item.image) {
      result.push(item)
    }
  }
  return result
})

const translateX = computed(() => {
  return 0 // Keep this fixed for simplicity
})

const nextSlide = () => {
  currentIndex.value = (currentIndex.value + 1) % props.products.length
}

const prevSlide = () => {
  currentIndex.value = (currentIndex.value - 1 + props.products.length) % props.products.length
}

const getImage = (img) => {
  if (img.startsWith('http') || img.startsWith('/')) {
    return img
  }
  return new URL(`../assets/images/${img}`, import.meta.url).href
}

onMounted(() => {
  updateItemsPerPage() // Call this function initially
  window.addEventListener('resize', updateItemsPerPage) // Listen for window resizing
  // for autoplay state
  autoplayInterval = setInterval(() => {
    nextSlide()
  }, 3000) // 3 seconds
})

onUnmounted(() => {
  window.removeEventListener('resize', updateItemsPerPage)
  clearInterval(autoplayInterval)
})

// for dots
const totalPages = computed(() => {
  return Math.ceil(props.products.length / itemsPerPage.value)
})

const activePage = computed(() => {
  return Math.floor(currentIndex.value / itemsPerPage.value) % totalPages.value
})

const goToSlide = (pageIndex) => {
  currentIndex.value = pageIndex
}

let autoplayInterval = null
const pauseAutoplay = () => clearInterval(autoplayInterval)
const startAutoplay = () => {
  clearInterval(autoplayInterval)
  autoplayInterval = setInterval(() => {
    nextSlide()
  }, 3000)
}
</script>

<style scoped>
.carousel-section {
  padding-top: 3rem;
  padding-bottom: 3rem;

  position: relative;
  overflow: visible;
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
  object-fit: contain;
}

.carousel-arrow {
  position: absolute;
  top: 50%;
  transform: translateY(-50%);
  /*  background-color: #fff; */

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
.image-holder {
  width: 100%;
  height: auto;
  overflow: hidden;
  transform: scale(1);
  transition: transform 0.3s cubic-bezier(0.25, 0.46, 0.45, 0.94);
}

.image-zoom-effect img {
  transform: scale(1);
  will-change: transform;
  z-index: 0;
  transition: transform 0.3s cubic-bezier(0.25, 0.46, 0.45, 0.94);
}
.image-zoom-effect:hover .image-holder {
  transform: scale(0.95);
}
.image-zoom-effect:hover img {
  transform: scale(1.2);
}

/*for dots*/
.dots-container .dot {
  width: 12px;
  height: 12px;
  border-radius: 50%;
  background-color: indianred;
  margin: 0 6px;
  border: none;
  cursor: pointer;
  transition: background-color 0.3s;
}

.dots-container .dot.active {
  background-color: #333;
}
@media screen and (min-width: 1200px) {
}
/* For Large Screen Size  */
@media screen and (min-width: 992px) and (max-width: 1199px) {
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
