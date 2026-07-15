<script setup>
import { ref } from 'vue';
import { useCartStore } from '../stores/cart';

const props = defineProps({
  item: {
    type: Object,
    required: true
  },
  restaurantId: {
    type: Number,
    required: true
  },
  restaurantName: {
    type: String,
    required: true
  }
});

const cartStore = useCartStore();
const snackbar = ref(false);

function triggerAddToCart() {
  cartStore.addToCart(props.item, props.restaurantId, props.restaurantName);
  snackbar.value = true;
}
</script>

<template>
  <v-card class="food-card rounded-2xl overflow-hidden hover-scale border pa-4 h-100 d-flex flex-column" elevation="0" color="surface">
    <v-row class="flex-grow-1" no-gutters>
      <!-- Item Description Content -->
      <v-col cols="8" class="pr-3 d-flex flex-column justify-space-between">
        <div>
          <div class="d-flex align-center mb-1">
            <v-icon color="success" size="14" class="mr-1">mdi-circle-slice-8</v-icon>
            <span class="text-caption font-weight-bold text-success">{{ item.category }}</span>
          </div>
          <h4 class="text-subtitle-1 font-weight-black text-secondary mb-1">
            {{ item.name }}
          </h4>
          <p class="text-caption text-muted text-truncate-3 mb-2">
            {{ item.description }}
          </p>
        </div>
        
        <div>
          <div class="d-flex align-center mb-3">
            <v-rating :model-value="item.rating" color="warning" density="compact" size="small" readonly half-increments></v-rating>
            <span class="text-caption text-secondary font-weight-bold ml-1">({{ item.rating }})</span>
          </div>
          <div class="text-h6 font-weight-black text-primary">
            ${{ item.price.toFixed(2) }}
          </div>
        </div>
      </v-col>

      <!-- Visual Food Asset Area -->
      <v-col cols="4" class="d-flex flex-column align-end justify-space-between position-relative">
        <v-img :src="item.image" cover class="rounded-xl elevation-1 w-100" style="aspect-ratio: 1; height: 100px; max-height: 100px;"></v-img>
        
        <v-btn
          color="primary"
          variant="flat"
          size="small"
          class="rounded-lg text-capitalize font-weight-bold mt-3 w-100"
          @click="triggerAddToCart"
        >
          <v-icon size="16" class="mr-1">mdi-plus</v-icon>
          Add Item
        </v-btn>
      </v-col>
    </v-row>

    <v-snackbar v-model="snackbar" :timeout="1500" color="success" rounded="lg">
      {{ item.name }} added to your cart
    </v-snackbar>
  </v-card>
</template>

<style scoped>
.food-card {
  transition: all 0.25s ease-in-out;
  border-color: rgba(0, 0, 0, 0.04) !important;
}

.food-card:hover {
  border-color: rgba(255, 107, 53, 0.2) !important;
}

.text-truncate-3 {
  display: -webkit-box;
  -webkit-line-clamp: 3;
  -webkit-box-orient: vertical;
  overflow: hidden;
  line-height: 1.4;
}
</style>