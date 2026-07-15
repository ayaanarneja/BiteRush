<script setup>
import { computed } from 'vue';
import { useRouter } from 'vue-router';
import { useCartStore } from '../stores/cart';
import CartItem from '../components/CartItem.vue';
import OrderSummary from '../components/OrderSummary.vue';
import EmptyState from '../components/EmptyState.vue';

const cartStore = useCartStore();
const router = useRouter();

const items = computed(() => cartStore.items);
</script>

<template>
  <div class="bg-background py-8 min-height-page">
    <v-container class="px-md-8">
      <div class="mb-8">
        <h1 class="text-h3 font-weight-black text-secondary mb-2">Your Shopping Cart</h1>
        <p class="text-body-1 text-muted">Review, customize quantity, and process order pipelines below.</p>
      </div>

      <v-row v-if="items.length > 0">
        <v-col cols="12" lg="8">
          <v-card class="pa-6 rounded-2xl border" elevation="0" color="surface">
            <div class="d-flex justify-space-between align-center mb-6">
              <h2 class="text-h5 font-weight-black text-secondary">
                Cart Items ({{ cartStore.cartCount }})
              </h2>
              <v-btn
                color="error"
                variant="text"
                class="font-weight-bold text-capitalize"
                @click="cartStore.clearCart"
              >
                Clear Cart
              </v-btn>
            </div>

            <!-- List Cart Elements -->
            <div class="d-flex flex-column" style="gap: 16px;">
              <CartItem v-for="item in items" :key="item.key" :item="item" />
            </div>
          </v-card>
        </v-col>

        <v-col cols="12" lg="4">
          <OrderSummary />
          <v-btn
            color="primary"
            block
            size="large"
            class="rounded-xl mt-4 py-4 text-capitalize font-weight-bold"
            to="/checkout"
          >
            Proceed to Checkout
          </v-btn>
        </v-col>
      </v-row>

      <v-card v-else class="py-12 rounded-2xl border text-center" elevation="0" color="surface">
        <EmptyState
          icon="mdi-cart-remove"
          title="Your cart is feeling a little empty"
          action-text="Explore Restaurants"
          @action="router.push('/restaurants')"
        />
      </v-card>
    </v-container>
  </div>
</template>

<style scoped>
.min-height-page {
  min-height: calc(100vh - 75px - 340px);
}
</style>