<script setup>
import { computed } from 'vue';
import { useRouter } from 'vue-router';
import { useFavoritesStore } from '../stores/favorites';
import { restaurants } from '../data/restaurants';
import RestaurantGrid from '../components/RestaurantGrid.vue';
import EmptyState from '../components/EmptyState.vue';

const favoritesStore = useFavoritesStore();
const router = useRouter();

const favoriteRestaurants = computed(() => {
  return restaurants.filter(r => favoritesStore.items.includes(r.id));
});
</script>

<template>
  <div class="bg-background py-8 min-height-page">
    <v-container class="px-md-8">
      <div class="mb-8">
        <h1 class="text-h3 font-weight-black text-secondary mb-2">My Favorite Dinings</h1>
        <p class="text-body-1 text-muted">Quick access directory holding your high priority culinary choices.</p>
      </div>

      <div v-if="favoriteRestaurants.length > 0">
        <RestaurantGrid :restaurants="favoriteRestaurants" />
      </div>
      <v-card v-else class="py-12 rounded-2xl border text-center" elevation="0" color="surface">
        <EmptyState
          icon="mdi-heart-broken"
          title="No favorites yet"
          action-text="Discover Restaurants"
          @action="router.push('/restaurants')"
        />
      </v-card>
    </v-container>
  </div>
</template>

<style scoped>
.min-height-page {
  min-height: calc(100vh - 75px - 340px);
}
</style>