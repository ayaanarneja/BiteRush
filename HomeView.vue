<script setup>
import { computed } from 'vue';
import HeroSection from '../components/HeroSection.vue';
import CategorySection from '../components/CategorySection.vue';
import PromoBanner from '../components/PromoBanner.vue';
import RestaurantGrid from '../components/RestaurantGrid.vue';
import RecentlyViewed from '../components/RecentlyViewed.vue';
import { restaurants } from '../data/restaurants';

// Filter premium or high rated choices for the landing page grid
const featuredRestaurants = computed(() => {
  return restaurants.filter(r => r.featured === true || r.rating >= 4.7);
});
</script>

<template>
  <div class="bg-background">
    <!-- Hero Pitch Section -->
    <HeroSection />

    <!-- Interactive Category Section -->
    <CategorySection />

    <!-- Promotion Module -->
    <PromoBanner />

    <!-- Top picks display list -->
    <v-container class="py-12 px-md-8">
      <div class="mb-8">
        <h2 class="text-h4 font-weight-black text-secondary mb-1">Top Rated Choices</h2>
        <p class="text-body-2 text-muted">Premium cuisine options selected by high-order dynamic user rating matrices.</p>
      </div>

      <RestaurantGrid :restaurants="featuredRestaurants" />
    </v-container>

    <!-- Stack-based LIFO components -->
    <RecentlyViewed />
  </div>
</template>