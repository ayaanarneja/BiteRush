import { defineStore } from 'pinia';
import { ref } from 'vue';
import { useTheme } from 'vuetify';

export const useThemeStore = defineStore('theme', () => {
  const isDark = ref(localStorage.getItem('biterush-dark-mode') === 'true');
  const vuetifyTheme = useTheme();

  function initTheme() {
    vuetifyTheme.global.name.value = isDark.value ? 'dark' : 'light';
  }

  function toggleTheme() {
    isDark.value = !isDark.value;
    vuetifyTheme.global.name.value = isDark.value ? 'dark' : 'light';
    localStorage.setItem('biterush-dark-mode', isDark.value.toString());
  }

  return {
    isDark,
    initTheme,
    toggleTheme
  };
});