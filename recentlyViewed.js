import { defineStore } from 'pinia';
import { ref, computed } from 'vue';

// LIFO Stack configuration for managing fast local recently viewed list tracking
export const useRecentlyViewedStore = defineStore('recentlyViewed', () => {
  const stack = ref(JSON.parse(localStorage.getItem('biterush-stack') || '[]'));

  const items = computed(() => stack.value);

  function pushRestaurant(id) {
    // Maintain maximum limit of 5 uniquely stacked items
    const index = stack.value.indexOf(id);
    if (index !== -1) {
      stack.value.splice(index, 1);
    }
    stack.value.unshift(id);
    
    if (stack.value.length > 5) {
      stack.value.pop();
    }
    localStorage.setItem('biterush-stack', JSON.stringify(stack.value));
  }

  function clearStack() {
    stack.value = [];
    localStorage.setItem('biterush-stack', JSON.stringify([]));
  }

  return {
    items,
    pushRestaurant,
    clearStack
  };
});