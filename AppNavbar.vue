<script setup>
import { computed, ref } from 'vue';
import { useRouter } from 'vue-router';
import { useCartStore } from '../stores/cart';
import { useFavoritesStore } from '../stores/favorites';
import { useThemeStore } from '../stores/theme';

const emit = defineEmits(['toggle-cart']);

const router = useRouter();
const cartStore = useCartStore();
const favoritesStore = useFavoritesStore();
const themeStore = useThemeStore();

const cartCount = computed(() => cartStore.cartCount);
const favoritesCount = computed(() => favoritesStore.items.length);
const isDark = computed(() => themeStore.isDark);

const mobileMenu = ref(false);

function navigateTo(path) {
  router.push(path);
  mobileMenu.value = false;
}
</script>

<template>
  <div>
    <!-- Primary App Bar Layout -->
    <v-app-bar :elevation="1" class="px-md-8 px-2" color="surface" height="75">
      <template v-slot:prepend>
        <!-- Logo Element -->
        <div 
          class="d-flex align-center cursor-pointer" 
          style="gap: 8px;"
          @click="navigateTo('/')"
        >
          <v-avatar color="primary" size="40" class="elevation-2">
            <v-icon color="white" size="24">mdi-flash</v-icon>
          </v-avatar>
          <span class="text-h5 font-weight-bold tracking-tight text-secondary d-none d-sm-inline">
            Bite<span class="text-primary">Rush</span>
          </span>
        </div>
      </template>

      <v-spacer class="d-none d-md-flex"></v-spacer>

      <!-- Horizontal Navigation Links -->
      <div class="d-none d-md-flex align-center" style="gap: 24px;">
        <v-btn variant="text" class="text-subtitle-1 font-weight-semibold text-capitalize" to="/">Home</v-btn>
        <v-btn variant="text" class="text-subtitle-1 font-weight-semibold text-capitalize" to="/restaurants">Restaurants</v-btn>
        <v-btn variant="text" class="text-subtitle-1 font-weight-semibold text-capitalize" to="/favorites">Favorites</v-btn>
      </div>

      <v-spacer></v-spacer>

      <!-- Controls & Icons Group -->
      <div class="d-flex align-center" style="gap: 8px;">
        <!-- Theme Toggle -->
        <v-btn icon @click="themeStore.toggleTheme" color="secondary" variant="text">
          <v-icon size="24">{{ isDark ? 'mdi-weather-sunny' : 'mdi-weather-night' }}</v-icon>
        </v-btn>

        <!-- Favorites Badge Counter Icon -->
        <v-btn icon to="/favorites" color="secondary" variant="text" class="d-none d-sm-inline-flex">
          <v-badge :content="favoritesCount" color="primary" :disabled="favoritesCount === 0">
            <v-icon size="24">mdi-heart-outline</v-icon>
          </v-badge>
        </v-btn>

        <!-- Dynamic Cart Toggle Icon -->
        <v-btn icon @click="emit('toggle-cart')" color="primary" variant="flat" class="rounded-lg ml-2 px-3 d-flex align-center" width="auto" style="min-width: 54px;">
          <v-badge :content="cartCount" color="white" :disabled="cartCount === 0" text-color="primary">
            <v-icon size="22" class="mr-1">mdi-cart-outline</v-icon>
          </v-badge>
        </v-btn>

        <!-- Mobile Menu Toggle Button -->
        <v-btn icon @click="mobileMenu = !mobileMenu" class="d-md-none ml-1 text-secondary" variant="text">
          <v-icon size="28">mdi-menu</v-icon>
        </v-btn>
      </div>
    </v-app-bar>

    <!-- Side Drawer Configuration for Navigation (Mobile Mode) -->
    <v-navigation-drawer v-model="mobileMenu" location="right" temporary width="280">
      <div class="pa-6 d-flex flex-column justify-space-between h-100">
        <div>
          <div class="d-flex align-center justify-space-between mb-8">
            <div class="d-flex align-center" style="gap: 8px;">
              <v-avatar color="primary" size="36">
                <v-icon color="white" size="20">mdi-flash</v-icon>
              </v-avatar>
              <span class="text-h6 font-weight-bold text-secondary">Bite<span class="text-primary">Rush</span></span>
            </div>
            <v-btn icon="mdi-close" variant="text" size="small" @click="mobileMenu = false"></v-btn>
          </div>

          <v-list nav class="pa-0">
            <v-list-item to="/" prepend-icon="mdi-home-outline" title="Home" class="rounded-lg mb-2 text-subtitle-1"></v-list-item>
            <v-list-item to="/restaurants" prepend-icon="mdi-silverware-fork-knife" title="Restaurants" class="rounded-lg mb-2 text-subtitle-1"></v-list-item>
            <v-list-item to="/favorites" prepend-icon="mdi-heart-outline" title="Favorites" class="rounded-lg mb-2 text-subtitle-1"></v-list-item>
          </v-list>
        </div>

        <div class="text-center text-caption text-muted">
          BiteRush v1.0.0
        </div>
      </div>
    </v-navigation-drawer>
  </div>
</template>

<style scoped>
.tracking-tight {
  letter-spacing: -0.5px;
}
</style>