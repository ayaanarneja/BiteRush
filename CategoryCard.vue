<script setup>
import { useRouter } from 'vue-router';

const props = defineProps({
  id: {
    type: String,
    required: true
  },
  name: {
    type: String,
    required: true
  },
  icon: {
    type: String,
    required: true
  }
});

const router = useRouter();

function selectCategory() {
  router.push({ path: '/restaurants', query: { category: props.id } });
}
</script>

<template>
  <v-card
    @click="selectCategory"
    class="category-card hover-scale rounded-xl text-center pa-4 cursor-pointer border"
    width="110"
    min-width="110"
    height="125"
    elevation="0"
    color="surface"
  >
    <v-avatar color="primary" variant="tonal" size="50" class="mb-3">
      <v-icon color="primary" size="26">{{ icon }}</v-icon>
    </v-avatar>
    <div class="text-subtitle-2 font-weight-bold text-secondary text-truncate">{{ name }}</div>
  </v-card>
</template>

<style scoped>
.category-card {
  transition: all 0.25s ease-in-out;
  border-color: rgba(0, 0, 0, 0.04) !important;
}

.category-card:hover {
  border-color: rgba(255, 107, 53, 0.2) !important;
}
</style>