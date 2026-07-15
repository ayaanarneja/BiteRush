<script setup>
import { computed } from 'vue';
import { useRecentlyViewedStore } from '../stores/recentlyViewed';
import { restaurants } from '../data/restaurants';
import RestaurantCard from './RestaurantCard.vue';

const recentlyViewedStore = useRecentlyViewedStore();

const matchedRestaurants = computed(() => {
  // LIFO Stack extraction
  return recentlyViewedStore.items
    .map(id => restaurants.find(r => r.id === id))
    .filter(r => r !== undefined);
});
</script>

<template>
  <v-container v-if="matchedRestaurants.length > 0" class="py-8 px-md-8">
    <div class="d-flex justify-space-between align-center mb-6">
      <div>
        <h2 class="text-h5 font-weight-black text-secondary">Recently Viewed</h2>
        <p class="text-caption text-muted">Jump straight back into your recent premium visits.</p>
      </div>
      <v-btn
        variant="text"
        color="primary"
        size="small"
        class="font-weight-bold text-capitalize"
        @click="recentlyViewedStore.clearStack"
      >
        Clear All
      </v-btn>
    </div>

    <!-- Quick flex row layout -->
    <v-row>
      <v-col
        v-for="restaurant in matchedRestaurants"
        :key="restaurant.id"
        cols="12"
        sm="6"
        md="4"
        class="d-flex"
      >
        <RestaurantCard :restaurant="restaurant" />
      </v-col>
    </v-row>
  </v-container>
</template>