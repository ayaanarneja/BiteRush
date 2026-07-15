<script setup>
import { computed } from 'vue';
import { useFavoritesStore } from '../stores/favorites';

const props = defineProps({
  restaurant: {
    type: Object,
    required: true
  }
});

const favoritesStore = useFavoritesStore();

const isFavorited = computed(() => favoritesStore.isFavorite(props.restaurant.id));

function toggleFavorite(e) {
  e.stopPropagation();
  e.preventDefault();
  favoritesStore.toggleFavorite(props.restaurant.id);
}
</script>

<template>
  <v-card
    class="restaurant-card rounded-2xl overflow-hidden hover-scale border h-100 d-flex flex-column"
    elevation="0"
    color="surface"
    :to="`/restaurant/${restaurant.id}`"
  >
    <div class="position-relative img-hover-zoom" style="height: 180px;">
      <v-img :src="restaurant.image" cover class="w-100 h-100"></v-img>
      
      <!-- Sticky Overlays on Image -->
      <div class="card-badges">
        <v-chip color="primary" size="small" class="font-weight-black elevation-1">
          {{ restaurant.category }}
        </v-chip>
      </div>

      <v-btn
        icon
        color="surface"
        size="small"
        class="fav-button elevation-3"
        @click="toggleFavorite"
      >
        <v-icon :color="isFavorited ? 'primary' : 'muted'">
          {{ isFavorited ? 'mdi-heart' : 'mdi-heart-outline' }}
        </v-icon>
      </v-btn>
    </div>

    <!-- Details block layout -->
    <v-card-text class="pa-4 d-flex flex-column flex-grow-1">
      <div class="d-flex justify-space-between align-center mb-2">
        <h3 class="text-subtitle-1 font-weight-black text-secondary text-truncate pr-2" style="max-width: 70%;">
          {{ restaurant.name }}
        </h3>
        <!-- Rating system -->
        <div class="d-flex align-center flex-shrink-0">
          <v-icon color="warning" size="18" class="mr-1">mdi-star</v-icon>
          <span class="text-subtitle-2 font-weight-bold text-secondary">{{ restaurant.rating }}</span>
        </div>
      </div>

      <p class="text-caption text-muted text-truncate-2 mb-4 flex-grow-1">
        {{ restaurant.description }}
      </p>

      <v-divider class="mb-3" style="opacity: 0.05;"></v-divider>

      <div class="d-flex justify-space-between align-center text-caption font-weight-bold text-muted">
        <div class="d-flex align-center">
          <v-icon size="16" class="mr-1" color="primary">mdi-clock-outline</v-icon>
          <span>{{ restaurant.deliveryTime }} mins</span>
        </div>
        <div>
          <span>•</span>
        </div>
        <div class="d-flex align-center">
          <v-icon size="16" class="mr-1" color="success">mdi-moped-outline</v-icon>
          <span>Free Delivery</span>
        </div>
        <div>
          <span>•</span>
        </div>
        <div class="font-weight-black text-secondary">
          {{ restaurant.priceIndicator }}
        </div>
      </div>
    </v-card-text>
  </v-card>
</template>

<style scoped>
.restaurant-card {
  transition: all 0.25s ease-in-out;
  border-color: rgba(0, 0, 0, 0.04) !important;
}

.restaurant-card:hover {
  border-color: rgba(255, 107, 53, 0.2) !important;
}

.card-badges {
  position: absolute;
  top: 12px;
  left: 12px;
  z-index: 1;
}

.fav-button {
  position: absolute;
  top: 12px;
  right: 12px;
  z-index: 1;
  background: white !important;
}

.text-truncate-2 {
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
  line-height: 1.4;
}
</style>