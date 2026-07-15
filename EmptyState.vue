<script setup>
defineProps({
  icon: {
    type: String,
    required: true
  },
  title: {
    type: String,
    required: true
  },
  actionText: {
    type: String,
    required: true
  }
});

const emit = defineEmits(['action']);
</script>

<template>
  <div class="text-center py-12 px-6 d-flex flex-column align-center justify-center">
    <v-avatar color="primary" variant="tonal" size="90" class="mb-6">
      <v-icon color="primary" size="48">{{ icon }}</v-icon>
    </v-avatar>
    <h3 class="text-h6 font-weight-black text-secondary mb-2">{{ title }}</h3>
    <p class="text-body-2 text-muted mb-6 max-width-p">
      Looks like you haven't filled this area yet. Explore the menu to discover outstanding culinary options.
    </p>
    <v-btn
      color="primary"
      variant="flat"
      size="large"
      class="rounded-xl px-8 font-weight-bold text-capitalize"
      @click="emit('action')"
    >
      {{ actionText }}
    </v-btn>
  </div>
</template>

<style scoped>
.max-width-p {
  max-width: 320px;
}
</style>