<script setup>
import { computed, onMounted } from 'vue';
import { useRoute, useRouter } from 'vue-router';
import { restaurants } from '../data/restaurants';
import { useRecentlyViewedStore } from '../stores/recentlyViewed';
import { useFavoritesStore } from '../stores/favorites';
import FoodCard from '../components/FoodCard.vue';

const route = useRoute();
const router = useRouter();
const recentlyViewedStore = useRecentlyViewedStore();
const favoritesStore = useFavoritesStore();

const restaurantId = parseInt(route.params.id);
const restaurant = computed(() => restaurants.find(r => r.id === restaurantId));

onMounted(() => {
  if (!restaurant.value) {
    router.push('/404');
    return;
  }
  // Stack LIFO management interaction
  recentlyViewedStore.pushRestaurant(restaurantId);
});

const isFavorited = computed(() => favoritesStore.isFavorite(restaurantId));

const menuCategories = ['Main Course', 'Starters', 'Desserts', 'Beverages'];

function getItemsByCategory(catName) {
  if (!restaurant.value) return [];
  return restaurant.value.menu.filter(item => item.category === catName);
}

function toggleFavorite() {
  favoritesStore.toggleFavorite(restaurantId);
}
</script>

<template>
  <div v-if="restaurant" class="bg-background">
    <!-- Cover Billboard visual image section -->
    <div class="position-relative w-100 banner-height">
      <v-img :src="restaurant.image" cover class="w-100 h-100 banner-tint"></v-img>
      <div class="banner-overlay d-flex align-end">
        <v-container class="px-md-8 py-8 text-white">
          <div class="d-flex flex-column flex-sm-row justify-space-between align-start align-sm-end">
            <div>
              <v-chip color="primary" class="font-weight-black mb-3 px-3 bg-primary" size="small">
                {{ restaurant.category }}
              </v-chip>
              <h1 class="text-h2 font-weight-black mb-2">{{ restaurant.name }}</h1>
              <p class="text-body-1 opacity-90 mb-4 max-width-desc">{{ restaurant.description }}</p>
              
              <div class="d-flex align-center flex-wrap" style="gap: 16px;">
                <div class="d-flex align-center">
                  <v-icon color="warning" class="mr-1">mdi-star</v-icon>
                  <span class="font-weight-black">{{ restaurant.rating }} Rating</span>
                </div>
                <span>•</span>
                <div class="d-flex align-center">
                  <v-icon color="white" class="mr-1">mdi-clock-outline</v-icon>
                  <span>{{ restaurant.deliveryTime }} Mins Delivery</span>
                </div>
                <span>•</span>
                <div class="font-weight-black">{{ restaurant.priceIndicator }}</div>
              </div>
            </div>

            <!-- Favorite toggle triggers -->
            <v-btn
              color="white"
              variant="flat"
              class="rounded-xl mt-4 mt-sm-0 text-capitalize font-weight-bold"
              @click="toggleFavorite"
              size="large"
            >
              <v-icon :color="isFavorited ? 'primary' : 'muted'" class="mr-2">
                {{ isFavorited ? 'mdi-heart' : 'mdi-heart-outline' }}
              </v-icon>
              {{ isFavorited ? 'Favorited' : 'Add to Favorites' }}
            </v-btn>
          </div>
        </v-container>
      </div>
    </div>

    <!-- Structured Menu items rendering map -->
    <v-container class="py-12 px-md-8">
      <v-row>
        <!-- Menu Categories Sidebar Link List on Desktop -->
        <v-col cols="12" md="3" class="d-none d-md-block">
          <v-card class="pa-4 rounded-2xl border sticky-sidebar" elevation="0" color="surface">
            <h3 class="text-subtitle-1 font-weight-black text-secondary mb-4">Menu Selection</h3>
            <v-list nav class="pa-0">
              <v-list-item
                v-for="cat in menuCategories"
                :key="cat"
                :title="cat"
                link
                class="rounded-lg mb-1 text-subtitle-2"
                color="primary"
              ></v-list-item>
            </v-list>
          </v-card>
        </v-col>

        <!-- Menu items list cards -->
        <v-col cols="12" md="9">
          <div v-for="cat in menuCategories" :key="cat" class="mb-10">
            <div v-if="getItemsByCategory(cat).length > 0">
              <h2 class="text-h5 font-weight-black text-secondary mb-6 d-flex align-center">
                {{ cat }}
                <span class="text-caption text-muted ml-2">({{ getItemsByCategory(cat).length }} Items)</span>
              </h2>

              <v-row>
                <v-col
                  v-for="item in getItemsByCategory(cat)"
                  :key="item.id"
                  cols="12"
                  sm="6"
                  class="d-flex"
                >
                  <FoodCard
                    :item="item"
                    :restaurant-id="restaurant.id"
                    :restaurant-name="restaurant.name"
                  />
                </v-col>
              </v-row>
            </div>
          </div>
        </v-col>
      </v-row>
    </v-container>
  </div>
</template>

<style scoped>
.banner-height {
  height: 380px;
}

@media (max-width: 600px) {
  .banner-height {
    height: 320px;
  }
}

.banner-tint {
  filter: brightness(0.4) contrast(1.1);
}

.banner-overlay {
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: linear-gradient(180deg, rgba(0,0,0,0) 40%, rgba(0,0,0,0.85) 100%);
}

.max-width-desc {
  max-width: 650px;
}

.sticky-sidebar {
  position: sticky;
  top: 95px;
}
</style>