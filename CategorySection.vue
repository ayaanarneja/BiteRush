<script setup>
import { categories } from '../data/restaurants';
import CategoryCard from './CategoryCard.vue';
</script>

<template>
  <v-container class="py-12 px-md-8">
    <div class="d-flex justify-space-between align-end mb-8">
      <div>
        <h2 class="text-h4 font-weight-black text-secondary mb-1">What's on your mind?</h2>
        <p class="text-body-2 text-muted">Explore fresh recipes curated for every mood.</p>
      </div>
    </div>

    <!-- Category Grid horizontally scrollable on mobile -->
    <div class="d-flex overflow-x-auto pb-4 gap-4 hide-scrollbar justify-sm-space-between">
      <CategoryCard
        v-for="category in categories"
        :key="category.id"
        :id="category.id"
        :name="category.name"
        :icon="category.icon"
        class="flex-shrink-0"
      />
    </div>
  </v-container>
</template>

<style scoped>
.gap-4 {
  gap: 16px;
}
</style>