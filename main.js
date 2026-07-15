import { createApp } from 'vue';
import { createPinia } from 'pinia';
import App from './App.vue';
import router from '../router';

// Vuetify
import 'vuetify/styles';
import { createVuetify } from 'vuetify';
import * as components from 'vuetify/components';
import * as directives from 'vuetify/directives';
import { aliases, mdi } from 'vuetify/iconsets/mdi';
import '@mdi/font/css/materialdesignicons.css';

// Styles
import './assets/styles/global.css';

const customThemeLight = {
  dark: false,
  colors: {
    background: '#FFF9F4',
    surface: '#FFFFFF',
    primary: '#FF6B35',
    secondary: '#1F1F1F',
    error: '#D32F2F',
    info: '#2196F3',
    success: '#2E9B68',
    warning: '#FB8C00',
    muted: '#777777',
  },
};

const customThemeDark = {
  dark: true,
  colors: {
    background: '#121212',
    surface: '#1F1F1F',
    primary: '#FF6B35',
    secondary: '#F5F5F5',
    error: '#CF6679',
    info: '#2196F3',
    success: '#2E9B68',
    warning: '#FB8C00',
    muted: '#AAAAAA',
  },
};

const vuetify = createVuetify({
  components,
  directives,
  icons: {
    defaultSet: 'mdi',
    aliases,
    sets: {
      mdi,
    },
  },
  theme: {
    defaultTheme: 'light',
    themes: {
      light: customThemeLight,
      dark: customThemeDark,
    },
  },
});

const app = createApp(App);

app.use(createPinia());
app.use(router);
app.use(vuetify);

app.mount('#app');