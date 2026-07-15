<script setup>
import { computed } from 'vue';
import { useRouter } from 'vue-router';
import { useCartStore } from '../stores/cart';
import CartItem from './CartItem.vue';
import EmptyState from './EmptyState.vue';

const props = defineProps({
  modelValue: {
    type: Boolean,
    required: true
  }
});

const emit = defineEmits(['update:modelValue']);

const cartStore = useCartStore();
const router = useRouter();

const drawer = computed({
  get: () => props.modelValue,
  set: (val) => emit('update:modelValue', val)
});

const items = computed(() => cartStore.items);
const subtotal = computed(() => cartStore.subtotal);
const total = computed(() => cartStore.total);

function closeDrawer() {
  drawer.value = false;
}

function proceedToCheckout() {
  closeDrawer();
  router.push('/checkout');
}
</script>

<template>
  <v-navigation-drawer
    v-model="drawer"
    location="right"
    temporary
    width="400"
    class="cart-drawer elevation-4"
    style="z-index: 1500;"
  >
    <div class="d-flex flex-column h-100">
      <!-- Header Area -->
      <div class="pa-5 border-b d-flex justify-space-between align-center">
        <div class="d-flex align-center">
          <v-icon color="primary" class="mr-2" size="24">mdi-cart-outline</v-icon>
          <span class="text-h6 font-weight-bold text-secondary">My Order</span>
          <v-chip color="primary" size="small" class="ml-2 font-weight-black">
            {{ cartStore.cartCount }}
          </v-chip>
        </div>
        <v-btn icon="mdi-close" variant="text" size="small" @click="closeDrawer" color="secondary"></v-btn>
      </div>

      <!-- Items Scrollable Section -->
      <div class="flex-grow-1 overflow-y-auto pa-5">
        <div v-if="items.length > 0">
          <div v-for="item in items" :key="item.key" class="mb-4">
            <CartItem :item="item" />
          </div>
        </div>
        <div v-else class="h-100 d-flex align-center justify-center">
          <EmptyState
            icon="mdi-cart-remove"
            title="Your cart is feeling a little empty"
            action-text="Explore Restaurants"
            @action="() => { closeDrawer(); router.push('/restaurants'); }"
          />
        </div>
      </div>

      <!-- Summary & Checkout triggers -->
      <div v-if="items.length > 0" class="pa-5 border-t bg-background">
        <div class="d-flex justify-space-between align-center mb-2">
          <span class="text-body-2 text-muted">Subtotal</span>
          <span class="text-body-2 font-weight-bold text-secondary">${{ subtotal.toFixed(2) }}</span>
        </div>
        <div class="d-flex justify-space-between align-center mb-2">
          <span class="text-body-2 text-muted">Delivery Fee</span>
          <span class="text-body-2 font-weight-bold text-success">FREE</span>
        </div>
        <v-divider class="my-3" style="opacity: 0.1;"></v-divider>
        <div class="d-flex justify-space-between align-center mb-5">
          <span class="text-subtitle-1 font-weight-black text-secondary">Est. Total</span>
          <span class="text-h6 font-weight-black text-primary">${{ subtotal.toFixed(2) }}</span>
        </div>

        <v-btn
          color="primary"
          block
          size="large"
          class="rounded-xl text-capitalize font-weight-bold py-4"
          @click="proceedToCheckout"
        >
          Checkout Now
        </v-btn>
      </div>
    </div>
  </v-navigation-drawer>
</template>

<style scoped>
.cart-drawer {
  border-left: 1px solid rgba(0, 0, 0, 0.05) !important;
}
</style>