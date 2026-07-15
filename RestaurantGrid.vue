<script setup>
import RestaurantCard from './RestaurantCard.vue';

defineProps({
  restaurants: {
    type: Array,
    required: true
  }
});
</script>

<template>
  <v-row>
    <v-col
      v-for="restaurant in restaurants"
      :key="restaurant.id"
      cols="12"
      sm="6"
      md="4"
      class="d-flex"
    >
      <RestaurantCard :restaurant="restaurant" />
    </v-col>
  </v-row>
</template>