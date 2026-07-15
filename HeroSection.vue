<script setup>
import { ref } from 'vue';
import { useRouter } from 'vue-router';

const router = useRouter();
const searchQuery = ref('');

function onSearch() {
  if (searchQuery.value.trim()) {
    router.push({ path: '/restaurants', query: { search: searchQuery.value } });
  } else {
    router.push('/restaurants');
  }
}
</script>

<template>
  <v-container class="py-12 py-md-20 px-md-8">
    <v-row class="align-center">
      <!-- Left Hero Pitch -->
      <v-col cols="12" md="6" class="text-center text-md-left pr-md-10">
        <v-chip color="primary" variant="tonal" class="mb-4 font-weight-bold" size="large">
          <v-icon start icon="mdi-moped-outline" class="mr-1"></v-icon>
          Lightning-fast Delivery to your door
        </v-chip>

        <h1 class="text-h3 text-sm-h2 font-weight-black text-secondary mb-6 leading-tight">
          Good food.<br />Delivered to your <span class="text-primary">mood.</span>
        </h1>

        <p class="text-body-1 text-muted mb-8" style="line-height: 1.8;">
          Unlock premium local dining collections immediately. Handpicked ingredients, fast-track delivery pipelines, and unmatched gourmet recipes.
        </p>

        <!-- Search input field panel -->
        <v-card elevation="4" class="pa-2 rounded-xl mb-6 bg-surface border" style="border-color: rgba(255, 107, 53, 0.15) !important;">
          <v-row no-gutters class="align-center">
            <v-col cols="12" sm="8" md="7" lg="8">
              <v-text-field
                v-model="searchQuery"
                placeholder="Search for restaurants, cuisines or dishes..."
                variant="plain"
                class="px-4 py-1"
                hide-details
                prepend-inner-icon="mdi-magnify"
                @keyup.enter="onSearch"
              ></v-text-field>
            </v-col>
            <v-col cols="12" sm="4" md="5" lg="4" class="text-right pa-1">
              <v-btn color="primary" block size="large" class="rounded-lg text-capitalize font-weight-bold" @click="onSearch">
                Explore Food
              </v-btn>
            </v-col>
          </v-row>
        </v-card>

        <div class="d-flex justify-center justify-md-start align-center flex-wrap" style="gap: 20px;">
          <div class="d-flex align-center">
            <v-icon color="success" class="mr-2" size="24">mdi-check-decagram</v-icon>
            <span class="text-body-2 font-weight-semibold text-secondary">No Cooking Mess</span>
          </div>
          <div class="d-flex align-center">
            <v-icon color="success" class="mr-2" size="24">mdi-check-decagram</v-icon>
            <span class="text-body-2 font-weight-semibold text-secondary">Zero Hidden Fees</span>
          </div>
        </div>
      </v-col>

      <!-- Right Visual Design Asset -->
      <v-col cols="12" md="6" class="position-relative mt-8 mt-md-0 d-none d-sm-block">
        <div class="hero-image-wrapper mx-auto">
          <v-img
            src="https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=800&q=80"
            alt="BiteRush delicious platter"
            class="rounded-pill elevation-6 hover-scale"
            style="aspect-ratio: 1; border: 8px solid white;"
          ></v-img>
          
          <!-- Sticky interactive popups inside design layout -->
          <v-card class="floating-pill-card-1 pa-3 d-flex align-center rounded-xl elevation-4 border">
            <v-avatar color="success" size="36" class="mr-3">
              <v-icon color="white">mdi-trending-up</v-icon>
            </v-avatar>
            <div>
              <div class="text-caption text-muted">Active Promos</div>
              <div class="text-body-2 font-weight-black text-secondary">20% Off Code: FIRST20</div>
            </div>
          </v-card>

          <v-card class="floating-pill-card-2 pa-3 d-flex align-center rounded-xl elevation-4 border">
            <v-avatar color="primary" size="36" class="mr-3">
              <v-icon color="white">mdi-moped</v-icon>
            </v-avatar>
            <div>
              <div class="text-caption text-muted">Express Tracker</div>
              <div class="text-body-2 font-weight-black text-secondary">Super-fast Delivery</div>
            </div>
          </v-card>
        </div>
      </v-col>
    </v-row>
  </v-container>
</template>

<style scoped>
.leading-tight {
  line-height: 1.15;
}

.hero-image-wrapper {
  position: relative;
  max-width: 480px;
}

.floating-pill-card-1 {
  position: absolute;
  top: 15%;
  left: -40px;
  background-color: white !important;
  z-index: 2;
  animation: float 6s ease-in-out infinite;
}

.floating-pill-card-2 {
  position: absolute;
  bottom: 15%;
  right: -30px;
  background-color: white !important;
  z-index: 2;
  animation: float-delayed 6s ease-in-out infinite;
}

@keyframes float {
  0%, 100% { transform: translateY(0); }
  50% { transform: translateY(-10px); }
}

@keyframes float-delayed {
  0%, 100% { transform: translateY(0); }
  50% { transform: translateY(10px); }
}
</style>