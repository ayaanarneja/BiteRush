<script setup>
import { ref, computed } from 'vue';
import { useCartStore } from '../stores/cart';
import OrderSummary from '../components/OrderSummary.vue';

const cartStore = useCartStore();

// Form States
const valid = ref(false);
const currentStep = ref(1);

const form = ref({
  fullName: '',
  email: '',
  phone: '',
  address: '',
  city: '',
  zipCode: '',
  cardName: '',
  cardNumber: '',
  cardExpiry: '',
  cardCvv: ''
});

// Basic Rules
const rules = {
  required: v => !!v || 'This field is required',
  email: v => /.+@.+\..+/.test(v) || 'E-mail must be valid',
  phone: v => v.length >= 10 || 'Phone must be valid'
};

function submitOrder() {
  if (form.value.fullName && form.value.phone && form.value.address) {
    currentStep.value = 3;
    cartStore.clearCart();
  } else {
    alert('Please fill out all required fields.');
  }
}
</script>

<template>
  <div class="bg-background py-8 min-height-page">
    <v-container class="px-md-8">
      <!-- Success State Panel -->
      <div v-if="currentStep === 3" class="text-center py-12 px-6">
        <v-avatar color="success" size="100" class="mb-6 elevation-4">
          <v-icon color="white" size="56">mdi-check-all</v-icon>
        </v-avatar>
        <h1 class="text-h3 font-weight-black text-secondary mb-2">Order Confirmed!</h1>
        <p class="text-h6 text-primary font-weight-bold mb-6">Your order is on the way!</p>
        
        <v-card class="pa-6 rounded-2xl border max-width-tracking mx-auto mb-8 text-left" elevation="0" color="surface">
          <h3 class="text-subtitle-1 font-weight-black text-secondary mb-4">Delivery Timeline</h3>
          <v-timeline side="end" align="start">
            <v-timeline-event dot-color="success" size="small" title="Order Placed" time="Now">
              <div class="text-caption font-weight-semibold text-secondary">Your order has been computed and queued inside chef pipelines.</div>
            </v-timeline-event>
            <v-timeline-event dot-color="primary" size="small" title="In the Kitchen" time="Est. 5 min">
              <div class="text-caption text-muted">Preparation is initiated with high fresh culinary precision.</div>
            </v-timeline-event>
            <v-timeline-event dot-color="grey" size="small" title="Out for Delivery" time="Est. 15 min">
              <div class="text-caption text-muted">BiteRush delivery rider departs for address route mapping.</div>
            </v-timeline-event>
          </v-timeline>
        </v-card>

        <v-btn color="primary" variant="flat" size="large" class="rounded-xl px-12 font-weight-bold" to="/">
          Go Back Home
        </v-btn>
      </div>

      <!-- Main Form Layout -->
      <v-row v-else>
        <v-col cols="12" lg="8">
          <v-card class="pa-6 rounded-2xl border mb-6" elevation="0" color="surface">
            <div class="d-flex align-center mb-6">
              <v-avatar color="primary" size="36" class="mr-3 font-weight-black text-white text-subtitle-2">1</v-avatar>
              <h2 class="text-h5 font-weight-black text-secondary">Delivery Coordinates</h2>
            </div>

            <v-form v-model="valid">
              <v-row>
                <v-col cols="12" sm="6">
                  <v-text-field
                    v-model="form.fullName"
                    :rules="[rules.required]"
                    label="Full Name"
                    variant="outlined"
                    color="primary"
                    required
                  ></v-text-field>
                </v-col>
                <v-col cols="12" sm="6">
                  <v-text-field
                    v-model="form.email"
                    :rules="[rules.required, rules.email]"
                    label="Email Address"
                    variant="outlined"
                    color="primary"
                    required
                  ></v-text-field>
                </v-col>
                <v-col cols="12" sm="12">
                  <v-text-field
                    v-model="form.address"
                    :rules="[rules.required]"
                    label="Full Delivery Address"
                    variant="outlined"
                    color="primary"
                    required
                  ></v-text-field>
                </v-col>
                <v-col cols="12" sm="6">
                  <v-text-field
                    v-model="form.phone"
                    :rules="[rules.required, rules.phone]"
                    label="Phone Number"
                    variant="outlined"
                    color="primary"
                    required
                  ></v-text-field>
                </v-col>
                <v-col cols="12" sm="6">
                  <v-text-field
                    v-model="form.zipCode"
                    :rules="[rules.required]"
                    label="Zip Code"
                    variant="outlined"
                    color="primary"
                    required
                  ></v-text-field>
                </v-col>
              </v-row>
            </v-form>
          </v-card>

          <!-- Payment System Form -->
          <v-card class="pa-6 rounded-2xl border" elevation="0" color="surface">
            <div class="d-flex align-center mb-6">
              <v-avatar color="primary" size="36" class="mr-3 font-weight-black text-white text-subtitle-2">2</v-avatar>
              <h2 class="text-h5 font-weight-black text-secondary">Credit Card Secure Processing</h2>
            </div>

            <v-row>
              <v-col cols="12" sm="12">
                <v-text-field
                  v-model="form.cardNumber"
                  label="Card Number"
                  variant="outlined"
                  color="primary"
                  placeholder="0000 0000 0000 0000"
                ></v-text-field>
              </v-col>
              <v-col cols="12" sm="6">
                <v-text-field
                  v-model="form.cardExpiry"
                  label="Expiry Date"
                  variant="outlined"
                  color="primary"
                  placeholder="MM/YY"
                ></v-text-field>
              </v-col>
              <v-col cols="12" sm="6">
                <v-text-field
                  v-model="form.cardCvv"
                  label="CVV"
                  variant="outlined"
                  color="primary"
                  placeholder="000"
                ></v-text-field>
              </v-col>
            </v-row>
          </v-card>
        </v-col>

        <v-col cols="12" lg="4">
          <OrderSummary />
          <v-btn
            color="primary"
            block
            size="large"
            class="rounded-xl mt-4 py-4 text-capitalize font-weight-bold"
            @click="submitOrder"
          >
            Place Order
          </v-btn>
        </v-col>
      </v-row>
    </v-container>
  </div>
</template>

<style scoped>
.min-height-page {
  min-height: calc(100vh - 75px - 340px);
}
.max-width-tracking {
  max-width: 480px;
}
</style>