<script setup>
import { ref } from 'vue';

const props = defineProps({
  selectedCategory: {
    type: String,
    default: 'All'
  },
  sortBy: {
    type: String,
    default: 'recommended'
  }
});

const emit = defineEmits(['update:selectedCategory', 'update:sortBy']);

const localSort = ref(props.sortBy);

const localCategories = [
  { id: 'All', name: 'All Cuisines' },
  { id: 'Pizza', name: 'Pizza' },
  { id: 'Burgers', name: 'Burgers' },
  { id: 'Indian', name: 'Indian' },
  { id: 'Chinese', name: 'Chinese' },
  { id: 'Healthy', name: 'Healthy' },
  { id: 'Coffee', name: 'Coffee' }
];

const sortOptions = [
  { value: 'recommended', title: 'Recommended' },
  { value: 'rating', title: 'Highest Rated' },
  { value: 'delivery', title: 'Fastest Delivery' }
];

function selectCategory(id) {
  emit('update:selectedCategory', id);
}

function onSortChange(val) {
  emit('update:sortBy', val);
}
</script>

<template>
  <v-card class="pa-4 rounded-2xl border mb-6" elevation="0" color="surface">
    <v-row class="align-center">
      <!-- Cuisine Chip selection filters -->
      <v-col cols="12" md="8">
        <div class="d-flex overflow-x-auto pb-2 pb-md-0 gap-2 hide-scrollbar">
          <v-chip
            v-for="cat in localCategories"
            :key="cat.id"
            :color="selectedCategory === cat.id ? 'primary' : 'secondary'"
            :variant="selectedCategory === cat.id ? 'flat' : 'tonal'"
            class="font-weight-bold px-4 filter-chip cursor-pointer"
            @click="selectCategory(cat.id)"
          >
            {{ cat.name }}
          </v-chip>
        </div>
      </v-col>

      <!-- Sort Selection -->
      <v-col cols="12" md="4" class="d-flex justify-md-end">
        <div class="w-100" style="max-width: 220px;">
          <v-select
            v-model="localSort"
            :items="sortOptions"
            item-title="title"
            item-value="value"
            label="Sort By"
            density="compact"
            variant="outlined"
            color="primary"
            class="rounded-lg"
            hide-details
            @update:model-value="onSortChange"
          ></v-select>
        </div>
      </v-col>
    </v-row>
  </v-card>
</template>

<style scoped>
.gap-2 {
  gap: 8px;
}
.filter-chip {
  transition: all 0.2s ease-in-out;
}
</style>