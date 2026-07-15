<script setup>
import { onMounted, ref } from 'vue';
import { useThemeStore } from './stores/theme';
import AppNavbar from './components/AppNavbar.vue';
import AppFooter from './components/AppFooter.vue';
import CartDrawer from './components/CartDrawer.vue';

const themeStore = useThemeStore();
const isCartDrawerOpen = ref(false);

onMounted(() => {
  themeStore.initTheme();
});

function toggleCartDrawer() {
  isCartDrawerOpen.value = !isCartDrawerOpen.value;
}
</script>

<template>
  <v-app class="app-container">
    <!-- Navbar Navigation Layout -->
    <AppNavbar @toggle-cart="toggleCartDrawer" />

    <!-- Main Content Area with elegant fade transition -->
    <v-main>
      <router-view v-slot="{ Component }">
        <transition name="fade" mode="out-in">
          <component :is="Component" />
        </transition>
      </router-view>
    </v-main>

    <!-- Global Persistent Cart Drawer Overlay -->
    <CartDrawer :model-value="isCartDrawerOpen" @update:model-value="isCartDrawerOpen = $event" />

    <!-- Bottom Mobile Quick Bar Navigation system -->
    <v-bottom-navigation
      grow
      color="primary"
      class="d-md-none"
      elevation="4"
      style="position: fixed; bottom: 0; left: 0; right: 0; z-index: 1000;"
    >
      <v-btn to="/" value="home">
        <v-icon>mdi-home-outline</v-icon>
        <span>Home</span>
      </v-btn>

      <v-btn to="/restaurants" value="restaurants">
        <v-icon>mdi-silverware-fork-knife</v-icon>
        <span>Search</span>
      </v-btn>

      <v-btn to="/favorites" value="favorites">
        <v-icon>mdi-heart-outline</v-icon>
        <span>Favorites</span>
      </v-btn>

      <v-btn @click="toggleCartDrawer" value="cart">
        <v-icon>mdi-cart-outline</v-icon>
        <span>Cart</span>
      </v-btn>
    </v-bottom-navigation>

    <!-- High-end structural Footer element -->
    <AppFooter class="d-none d-md-block" />
  </v-app>
</template>

<style>
.app-container {
  min-height: 100vh;
}

.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.25s cubic-bezier(0.4, 0, 0.2, 1);
}

.fade-enter-from,
.fade-leave-to {
  opacity: 0;
}
</style>