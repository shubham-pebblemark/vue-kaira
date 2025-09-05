import { defineStore } from 'pinia'
import { ref, computed } from 'vue'

const fakeStoreUrl = 'https://fakestoreapi.com'

export const useProductStore = defineStore('products', () => {
  const items = ref({})
  const ids = ref([])
  const selectedCategory = ref('All')

  const list = computed(() => {
    return ids.value.map((id) => items.value[id])
  })

  const categories = computed(() => {
    const unique = new Set()
    list.value.forEach((product) => unique.add(product.category))
    return ['All', ...Array.from(unique)]
  })

  const filteredList = computed(() => {
    if (selectedCategory.value == 'All') return list.value
    return list.value.filter((item) => item.category === selectedCategory.value)
  })
  const loaded = computed(() => ids.value.length > 0)

  // === Actions ===
  const fetchAll = async () => {
    if (loaded.value) return

    const res = await fetch(`${fakeStoreUrl}/products`)
    const data = await res.json()

    ids.value = data.map((product) => {
      items.value[product.id] = product
      return product.id
    })
  }
  return {
    items,
    ids,
    list,
    filteredList,
    categories,
    selectedCategory,
    loaded,
    fetchAll,
  }
})
