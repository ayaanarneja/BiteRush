<template>
  <div class="bg-background py-16 text-center min-height-page d-flex flex-column align-center justify-center">
    <v-avatar color="primary" variant="tonal" size="120" class="mb-6">
      <v-icon color="primary" size="64">mdi-alert-circle-outline</v-icon>
    </v-avatar>
    <h1 class="text-h2 font-weight-black text-secondary mb-2">404 - Not Found</h1>
    <p class="text-body-1 text-muted mb-8 max-width-p">
      The page routes you requested do not correlate to active components inside this application context.
    </p>
    <v-btn
      color="primary"
      size="large"
      class="rounded-xl px-12 text-capitalize font-weight-bold"
      to="/"
    >
      Go Back Home
    </v-btn>
  </div>
</template>

<style scoped>
.min-height-page {
  min-height: calc(100vh - 75px - 340px);
}
.max-width-p {
  max-width: 420px;
}
</style>