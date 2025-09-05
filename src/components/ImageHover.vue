<template>
  <div class="image-holder image-zoom-effect">
    <img
      :src="getImage(props.image)"
      class="card-img-top carousel-image rounded-0"
      :alt="props.image"
    />
  </div>
</template>
<script setup>
const getImage = (img) => {
  return new URL(`../assets/images/${img}`, import.meta.url).href
}

const props = defineProps({
  image: String,
})
</script>

<style scoped>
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
</style>
