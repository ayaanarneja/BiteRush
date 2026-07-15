<template>
  <v-footer class="bg-surface border-t py-12 px-md-16 px-6" style="border-color: rgba(0, 0, 0, 0.05) !important;">
    <v-container>
      <v-row class="gy-8">
        <v-col cols="12" md="4" class="pr-md-8">
          <div class="d-flex align-center mb-4" style="gap: 8px;">
            <v-avatar color="primary" size="36">
              <v-icon color="white" size="20">mdi-flash</v-icon>
            </v-avatar>
            <span class="text-h6 font-weight-bold text-secondary">Bite<span class="text-primary">Rush</span></span>
          </div>
          <p class="text-body-2 text-muted mb-6" style="line-height: 1.6;">
            Bringing premium dining and swift, reliable delivery straight to your doorstep. Satisfying all cravings with elite computational delivery orchestration.
          </p>
          <div class="d-flex" style="gap: 12px;">
            <v-btn icon="mdi-facebook" variant="flat" size="small" class="bg-grey-lighten-4 text-secondary"></v-btn>
            <v-btn icon="mdi-twitter" variant="flat" size="small" class="bg-grey-lighten-4 text-secondary"></v-btn>
            <v-btn icon="mdi-instagram" variant="flat" size="small" class="bg-grey-lighten-4 text-secondary"></v-btn>
          </div>
        </v-col>

        <v-col cols="6" sm="4" md="2">
          <h4 class="text-subtitle-1 font-weight-bold text-secondary mb-4">Explore</h4>
          <ul class="footer-links">
            <li><router-link to="/">Home</router-link></li>
            <li><router-link to="/restaurants">Restaurants</router-link></li>
            <li><router-link to="/favorites">Favorites</router-link></li>
            <li><router-link to="/cart">My Cart</router-link></li>
          </ul>
        </v-col>

        <v-col cols="6" sm="4" md="2">
          <h4 class="text-subtitle-1 font-weight-bold text-secondary mb-4">Support</h4>
          <ul class="footer-links">
            <li><a href="#">Get Help</a></li>
            <li><a href="#">Contact Support</a></li>
            <li><a href="#">Delivery Partner</a></li>
            <li><a href="#">BiteRush Business</a></li>
          </ul>
        </v-col>

        <v-col cols="12" sm="4" md="4">
          <h4 class="text-subtitle-1 font-weight-bold text-secondary mb-4">Stay Connected</h4>
          <p class="text-body-2 text-muted mb-4">Subscribe to unlock discount opportunities and tasty news.</p>
          <v-text-field
            density="comfortable"
            placeholder="Your email address"
            variant="outlined"
            color="primary"
            class="rounded-lg"
            hide-details
            append-inner-icon="mdi-send"
          ></v-text-field>
        </v-col>
      </v-row>

      <v-divider class="my-8" style="opacity: 0.1;"></v-divider>

      <div class="d-flex flex-column flex-sm-row justify-space-between align-center text-caption text-muted">
        <div>&copy; 2026 BiteRush. All rights reserved worldwide.</div>
        <div class="d-flex mt-2 mt-sm-0" style="gap: 16px;">
          <a href="#" class="text-muted text-decoration-none">Privacy Policy</a>
          <a href="#" class="text-muted text-decoration-none">Terms of Service</a>
        </div>
      </div>
    </v-container>
  </v-footer>
</template>

<style scoped>
.footer-links {
  list-style: none;
  padding: 0;
  margin: 0;
}

.footer-links li {
  margin-bottom: 12px;
}

.footer-links a {
  text-decoration: none;
  font-size: 14px;
  color: #777777;
  transition: color 0.2s ease;
}

.footer-links a:hover {
  color: #FF6B35;
}
</style>