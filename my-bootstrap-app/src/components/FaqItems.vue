<template>
  <section id="five">
    <div class="container">
      <div class="row">
        <!-- <div class="col-md-4 col-lg-5 col-xl-6 text-center text-md-start">
          <h2 class="mb-3">
            Frequently asked <br />
            questions
          </h2>
        </div> -->
        <div class="col-md-12">
          <div class="accordion">
            <div class="accordion-item" v-for="(item, index) in items" :key="index">
              <h2 class="accordion-header">
                <button
                  class="accordion-button d-flex justify-between w-100"
                  :class="{ collapsed: activeIndex !== index }"
                  @click="toggle(index)"
                >
                  {{ item.question }}
                  <span class="symbol">{{ activeIndex === index ? '−' : '+' }}</span>
                  <!-- 
                  '⮝' : '⮟'    '▲' : '▼'   -->
                </button>
              </h2>

              <Transition name="accordion">
                <div v-show="activeIndex === index" class="accordion-body-wrapper">
                  <div class="accordion-body" v-html="item.answer"></div>
                </div>
              </Transition>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
import { ref } from 'vue'

// Props for questions/answers
const props = defineProps({
  items: Array,
})

const activeIndex = ref(null)

function toggle(index) {
  activeIndex.value = activeIndex.value === index ? null : index
}
</script>

<style scoped>
.accordion-button {
  background-color: #f8f9fa;
  padding: 1rem;
  font-weight: bold;
  cursor: pointer;
  border: none;
  outline: none;
}
.accordion-button::after {
  display: none !important; /* Hides Bootstrap’s default chevron */
}
.accordion-button .symbol {
  font-size: 1.5rem;
  margin-left: auto;
}

.accordion-body-wrapper {
  overflow: hidden;
}

/* Vue Transition Classes */
.accordion-enter-from,
.accordion-leave-to {
  max-height: 0;
  opacity: 0;
  transition:
    max-height 0.4s ease,
    opacity 0.3s ease;
}

.accordion-enter-to,
.accordion-leave-from {
  max-height: 999px;
  opacity: 1;
  transition:
    max-height 0.4s ease,
    opacity 0.3s ease;
}

.accordion-body {
  padding: 1rem;
  background-color: #fff;
  border-top: 1px solid #ddd;
}

.symbol {
  padding-top: 0px;
  font-size: 18px !important;
  font-weight: 500;
  transition: transform 0sease-in-out;
  height: 26px;
  width: 26px;
  background: #e9e9e9;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  color: #171717;
  flex-shrink: 0;
}

.accordion-item {
  border: 1px solid rgba(0, 0, 0, 0.1) !important;
  border-radius: 12px;
  margin-bottom: 10px;
  overflow: hidden;
}

.accordion-item:first-of-type {
  border-top: 1px solid rgba(0, 0, 0, 0.1) !important;
  border-radius: 12px;
}
.accordion-item:last-of-type {
  border-radius: 12px;
}
.accordion-button:not(.collapsed)::after,
.accordion-button::after {
  background-image: none !important;
}
.accordion-button {
  background-color: white;
  font-weight: 500;
  color: #171717;
  box-shadow: none;
}
.accordion-button:focus {
  box-shadow: none;
}
.accordion-button::after {
  content: '+';
  padding-bottom: 2px;
  font-size: 20px;
  font-weight: 400;
  transition: transform 0sease-in-out;
  height: 28px;
  width: 28px;
  background: #e9e9e9;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  color: #171717;
}
.accordion-button:not(.collapsed)::after {
  content: '−';
  padding-bottom: 2px;
  color: #171717;
}
.accordion-body p {
  font-size: 14px;
  color: rgba(23, 23, 23, 0.7);
  margin-bottom: 8px;
}
.accordion-body {
  padding-top: 5px !important;
}
.accordion-item {
  border-radius: 12px;
}
</style>
