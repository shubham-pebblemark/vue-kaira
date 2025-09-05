<template>
  <div class="bg-dark text-white">
    <header class="container">
      <nav class="d-flex justify-content-between align-items-center pe-2 py-3">
        <div class="navbar-brand">
          <h4 class="m-0">
            <RouterLink class="text-white text-decoration-none" to="/">MyApp</RouterLink>
          </h4>
        </div>
        <button class="d-md-none btn btn-light" @click="toggleMenu">
          {{ isOpen ? '✖' : '☰' }}
        </button>

        <!-- Desktop Nav -->
        <ul class="d-none d-md-flex list-unstyled m-0 gap-4">
          <li><RouterLink class="text-white text-decoration-none" to="/">Home</RouterLink></li>
          <li><RouterLink class="text-white text-decoration-none" to="/shop">Shop</RouterLink></li>
          <li><RouterLink class="text-white text-decoration-none" to="/blog">Blog</RouterLink></li>
          <li>
            <RouterLink class="text-white text-decoration-none" to="/contact">Contact</RouterLink>
          </li>
        </ul>

        <ul class="d-none d-md-flex list-unstyled m-0 gap-4 align-items-center">
          <li>
            <RouterLink class="text-white text-decoration-none" to="/"
              ><i class="bi bi-search"></i
            ></RouterLink>
          </li>
          <li>
            <RouterLink class="text-white text-decoration-none" to="/"
              ><i class="bi bi-heart"></i> Wishlist</RouterLink
            >
          </li>
          <li>
            <RouterLink class="text-white text-decoration-none" to="/shop"
              ><i class="bi bi-cart"></i> Cart</RouterLink
            >
          </li>
          <li><RouterLink class="btn btn-outline-dark btn-light" to="/">LOGIN</RouterLink></li>
        </ul>

        <!-- <ul class="d-none d-md-flex list-unstyled m-0 gap-4">
          <li>
            <a href="#" class="nav-link"></a>
          </li>
          <li>
            <a href="#" class="nav-link"></a>
          </li>
          <li>
            <a href="#" class="nav-link"></a>
          </li>
          <li><a href="#" class="btn btn-outline-dark">LOGIN</a></li>
        </ul> -->
      </nav>

      <!-- Mobile Nav Overlay with Transition -->
      <transition name="fade">
        <div v-if="isOpen" class="mobile-nav-overlay">
          <button class="btn text-white close-btn" @click="closeMenu">✖</button>
          <ul class="list-unstyled text-center">
            <li><RouterLink to="/" @click="closeMenu">Home</RouterLink></li>
            <li><RouterLink to="/shop" @click="closeMenu">Shop</RouterLink></li>
            <li><RouterLink to="/blog" @click="closeMenu">Blog</RouterLink></li>
            <li><RouterLink to="/contact" @click="closeMenu">Contact</RouterLink></li>
          </ul>
        </div>
      </transition>
    </header>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { RouterLink } from 'vue-router'

const isOpen = ref(false)

const toggleMenu = () => {
  isOpen.value = !isOpen.value
}

const closeMenu = () => {
  isOpen.value = false
}
</script>

<style scoped>
.mobile-nav-overlay {
  position: fixed;
  inset: 0;
  background-color: rgba(0, 0, 0, 1);
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  z-index: 999;
}

.mobile-nav-overlay ul li {
  margin: 20px 0;
}

.mobile-nav-overlay ul li a {
  color: white;
  font-size: 24px;
  text-decoration: none;
}

.close-btn {
  position: absolute;
  top: 20px;
  right: 25px;
  font-size: 28px;
  background: transparent;
  border: none;
}

.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.3s ease;
}
.fade-enter-from,
.fade-leave-to {
  opacity: 0;
}
</style>
