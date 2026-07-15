<script setup>
import { ref } from 'vue';

const promoCode = ref('FIRST20');
const showNotification = ref(false);

function copyCode() {
  navigator.clipboard.writeText(promoCode.value);
  showNotification.value = true;
}
</script>

<template>
  <v-container class="py-8 px-md-8">
    <v-card
      class="rounded-2xl overflow-hidden banner-gradient text-white pa-8 pa-md-12 position-relative"
      elevation="4"
    >
      <div class="glow-sphere-1"></div>
      <div class="glow-sphere-2"></div>
      
      <v-row class="align-center position-relative" style="z-index: 1;">
        <v-col cols="12" md="8">
          <v-chip color="white" class="text-primary font-weight-black mb-4 px-4 bg-white" size="medium">
            LIMITED PROMO
          </v-chip>
          <h2 class="text-h3 font-weight-black mb-3">Save 20% on first order</h2>
          <p class="text-body-1 opacity-90 mb-6 max-width-text">
            Experience absolute computational premium food delivery without normal market premium expenses today.
          </p>
          <div class="d-flex align-center flex-wrap" style="gap: 16px;">
            <div class="d-flex align-center bg-white-opacity-15 rounded-lg px-4 py-2 border border-white-opacity-30">
              <span class="text-subtitle-1 font-weight-black text-white mr-3 tracking-wide">{{ promoCode }}</span>
              <v-btn variant="text" density="compact" icon="mdi-content-copy" color="white" @click="copyCode"></v-btn>
            </div>
            <v-btn color="white" class="text-primary font-weight-black px-6 rounded-lg text-capitalize" size="large" to="/restaurants">
              Claim Now
            </v-btn>
          </div>
        </v-col>
        <v-col cols="12" md="4" class="d-none d-md-flex justify-end">
          <v-icon size="160" color="white" class="opacity-30">mdi-tag-heart-outline</v-icon>
        </v-col>
      </v-row>
    </v-card>

    <v-snackbar v-model="showNotification" :timeout="2500" color="success" rounded="lg">
      Promo code successfully copied to your clipboard!
    </v-snackbar>
  </v-container>
</template>

<style scoped>
.banner-gradient {
  background: linear-gradient(135deg, #FF6B35 0%, #FF8D5C 100%) !important;
}

.max-width-text {
  max-width: 500px;
}

.bg-white-opacity-15 {
  background: rgba(255, 255, 255, 0.15);
}

.border-white-opacity-30 {
  border: 1px solid rgba(255, 255, 255, 0.3) !important;
}

.tracking-wide {
  letter-spacing: 1.5px;
}

.glow-sphere-1 {
  position: absolute;
  top: -100px;
  right: -100px;
  width: 300px;
  height: 300px;
  border-radius: 50%;
  background: rgba(255, 255, 255, 0.08);
}

.glow-sphere-2 {
  position: absolute;
  bottom: -150px;
  left: 20%;
  width: 350px;
  height: 350px;
  border-radius: 50%;
  background: rgba(255, 255, 255, 0.05);
}
</style>