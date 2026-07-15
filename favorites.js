import { defineStore } from 'pinia';
import { ref, computed } from 'vue';

export const useFavoritesStore = defineStore('favorites', () => {
  const favoriteIds = ref(JSON.parse(localStorage.getItem('biterush-favorites') || '[]'));

  const items = computed(() => favoriteIds.value);

  function isFavorite(restaurantId) {
    return favoriteIds.value.includes(restaurantId);
  }

  function toggleFavorite(restaurantId) {
    const index = favoriteIds.value.indexOf(restaurantId);
    if (index === -1) {
      favoriteIds.value.push(restaurantId);
    } else {
      favoriteIds.value.splice(index, 1);
    }
    localStorage.setItem('biterush-favorites', JSON.stringify(favoriteIds.value));
  }

  return {
    items,
    isFavorite,
    toggleFavorite
  };
});