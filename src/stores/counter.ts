import { ref } from 'vue'
import { defineStore } from 'pinia'

export const useCounterStore = defineStore('counter', () => {
  // 상태
  const count = ref(0)

  // 액션
  const increment = () => {
    count.value++
  }

  const decrement = () => {
    count.value--
  }

  return { count, increment, decrement }
})
