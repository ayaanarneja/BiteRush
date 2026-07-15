<script setup>
import { useCartStore } from '../stores/cart';

defineProps({
  item: {
    type: Object,
    required: true
  }
});

const cartStore = useCartStore();

function increment(item) {
  cartStore.updateQuantity(item.key, item.quantity + 1);
}

function decrement(item) {
  cartStore.updateQuantity(item.key, item.quantity - 1);
}

function remove(item) {
  cartStore.removeFromCart(item.key);
}
</script>

<template>
  <v-card class="pa-3 rounded-xl border elevation-0" color="surface">
    <div class="d-flex">
      <v-avatar size="60" class="rounded-lg mr-3">
        <v-img :src="item.image" cover></v-img>
      </v-avatar>

      <div class="flex-grow-1 min-width-0">
        <div class="d-flex justify-space-between align-start mb-1">
          <div class="text-body-2 font-weight-black text-secondary text-truncate pr-2" style="max-width: 80%;">
            {{ item.name }}
          </div>
          <v-btn icon="mdi-close" variant="text" size="x-small" color="muted" @click="remove(item)"></v-btn>
        </div>
        
        <div class="text-caption text-muted text-truncate mb-2">
          From {{ item.restaurantName }}
        </div>

        <div class="d-flex justify-space-between align-center">
          <!-- Price Calculation -->
          <span class="text-body-2 font-weight-bold text-primary">
            ${{ (item.price * item.quantity).toFixed(2) }}
          </span>

          <!-- Quantity adjustments -->
          <div class="d-flex align-center border rounded-lg px-1 bg-background" style="border-color: rgba(0, 0, 0, 0.08) !important;">
            <v-btn icon="mdi-minus" variant="text" size="x-small" @click="decrement(item)" color="secondary"></v-btn>
            <span class="px-2 text-caption font-weight-black text-secondary">{{ item.quantity }}</span>
            <v-btn icon="mdi-plus" variant="text" size="x-small" @click="increment(item)" color="secondary"></v-btn>
          </div>
        </div>
      </div>
    </div>
  </v-card>
</template>