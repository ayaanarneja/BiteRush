<script setup>
import { computed } from 'vue';
import { useCartStore } from '../stores/cart';

const cartStore = useCartStore();

const items = computed(() => cartStore.items);
const subtotal = computed(() => cartStore.subtotal);
const deliveryFee = computed(() => cartStore.deliveryFee);
const taxes = computed(() => cartStore.taxes);
const total = computed(() => cartStore.total);
</script>

<template>
  <v-card class="rounded-2xl border pa-6" elevation="0" color="surface">
    <h3 class="text-h6 font-weight-black text-secondary mb-4">Order Summary</h3>

    <!-- Scrollable Items List -->
    <div class="max-items-container mb-4 pr-1">
      <div v-for="item in items" :key="item.key" class="d-flex align-center justify-space-between py-2 border-b-dashed">
        <div class="text-body-2 text-secondary text-truncate pr-4" style="max-width: 70%;">
          <span class="font-weight-black text-primary mr-1">{{ item.quantity }}x</span>
          {{ item.name }}
        </div>
        <span class="text-body-2 font-weight-bold text-secondary">
          ${{ (item.price * item.quantity).toFixed(2) }}
        </span>
      </div>
    </div>

    <!-- Charges Block -->
    <div class="mb-4">
      <div class="d-flex justify-space-between align-center mb-2">
        <span class="text-body-2 text-muted">Subtotal</span>
        <span class="text-body-2 font-weight-bold text-secondary">${{ subtotal.toFixed(2) }}</span>
      </div>
      <div class="d-flex justify-space-between align-center mb-2">
        <span class="text-body-2 text-muted">Delivery Fee</span>
        <span class="text-body-2 font-weight-bold text-success">
          {{ deliveryFee === 0 ? 'FREE' : `$${deliveryFee.toFixed(2)}` }}
        </span>
      </div>
      <div class="d-flex justify-space-between align-center mb-2">
        <span class="text-body-2 text-muted">Est. Taxes & Fees</span>
        <span class="text-body-2 font-weight-bold text-secondary">${{ taxes.toFixed(2) }}</span>
      </div>
    </div>

    <v-divider class="my-4" style="opacity: 0.1;"></v-divider>

    <!-- Grand total -->
    <div class="d-flex justify-space-between align-center mb-4">
      <span class="text-subtitle-1 font-weight-black text-secondary">Total Amount</span>
      <span class="text-h5 font-weight-black text-primary">${{ total.toFixed(2) }}</span>
    </div>

    <!-- Security reassurance -->
    <div class="d-flex align-center justify-center bg-grey-lighten-4 py-2 rounded-lg" style="gap: 8px;">
      <v-icon color="success" size="18">mdi-lock-outline</v-icon>
      <span class="text-caption font-weight-bold text-muted">Secure SSL Encrypted Checkout</span>
    </div>
  </v-card>
</template>

<style scoped>
.max-items-container {
  max-height: 240px;
  overflow-y: auto;
}

.border-b-dashed {
  border-bottom: 1px dashed rgba(0, 0, 0, 0.05);
}
</style>