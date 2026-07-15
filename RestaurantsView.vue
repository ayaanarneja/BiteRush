<script setup>
import { ref, computed, watch, onMounted } from 'vue';
import { useRoute, useRouter } from 'vue-router';
import { restaurants } from '../data/restaurants';
import SearchBar from '../components/SearchBar.vue';
import FilterBar from '../components/FilterBar.vue';
import RestaurantGrid from '../components/RestaurantGrid.vue';
import EmptyState from '../components/EmptyState.vue';

const route = useRoute();
const router = useRouter();

const searchQuery = ref(route.query.search || '');
const selectedCategory = ref(route.query.category || 'All');
const sortBy = ref('recommended');

// Keep query parameters synced
watch(
  () => route.query,
  (newQuery) => {
    if (newQuery.search !== undefined) searchQuery.value = newQuery.search;
    if (newQuery.category !== undefined) selectedCategory.value = newQuery.category;
  }
);

// Complex sorting and structural search execution logic
const filteredRestaurants = computed(() => {
  let result = [...restaurants];

  // Search filter implementation - Time Complexity O(n)
  if (searchQuery.value) {
    const q = searchQuery.value.toLowerCase();
    result = result.filter(
      r =>
        r.name.toLowerCase().includes(q) ||
        r.category.toLowerCase().includes(q) ||
        r.description.toLowerCase().includes(q)
    );
  }

  // Category filter implementation - Time Complexity O(n)
  if (selectedCategory.value && selectedCategory.value !== 'All') {
    result = result.filter(r => r.category.toLowerCase() === selectedCategory.value.toLowerCase());
  }

  // Sorting system implementation - Time Complexity O(n log n)
  if (sortBy.value === 'rating') {
    result.sort((a, b) => b.rating - a.rating);
  } else if (sortBy.value === 'delivery') {
    result.sort((a, b) => a.deliveryTime - b.deliveryTime);
  }

  return result;
});

function clearSearch() {
  searchQuery.value = '';
  selectedCategory.value = 'All';
  router.replace({ path: '/restaurants' });
}
</script>

<template>
  <div class="bg-background py-8 min-height-page">
    <v-container class="px-md-8">
      <div class="d-flex flex-column mb-8">
        <h1 class="text-h3 font-weight-black text-secondary mb-2">Search Food Deliveries</h1>
        <p class="text-body-1 text-muted">Filter through our high performance selection maps to isolate precise dining cravings.</p>
      </div>

      <!-- Search Input -->
      <div class="mb-6">
        <SearchBar v-model="searchQuery" />
      </div>

      <!-- Complex interactive filter blocks -->
      <FilterBar
        v-model:selectedCategory="selectedCategory"
        v-model:sortBy="sortBy"
      />

      <!-- Grid rendering or Empty layout -->
      <div v-if="filteredRestaurants.length > 0">
        <RestaurantGrid :restaurants="filteredRestaurants" />
      </div>
      <div v-else class="my-12">
        <EmptyState
          icon="mdi-magnify-off"
          title="No Restaurants Found"
          action-text="Clear All Filters"
          @action="clearSearch"
        />
      </div>
    </v-container>
  </div>
</template>

<style scoped>
.min-height-page {
  min-height: calc(100vh - 75px - 340px);
}
</style>