<script setup>
const props = defineProps({
  modelValue: {
    type: String,
    default: ''
  }
});

const emit = defineEmits(['update:modelValue']);
</script>

<template>
  <v-text-field
    :model-value="modelValue"
    @update:model-value="emit('update:modelValue', $event)"
    placeholder="Search for restaurant names, cuisines..."
    variant="outlined"
    color="primary"
    density="comfortable"
    prepend-inner-icon="mdi-magnify"
    class="rounded-xl"
    hide-details
    bg-color="surface"
    persistent-placeholder
  ></v-text-field>
</template>