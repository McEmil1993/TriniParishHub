<template>
  <q-page class="pace-top q-pa-none">



    <!-- Wrapper -->
    <div id="app" class="app">

      <!-- Error Block -->
      <div class="error">

        <div class="error-code">404</div>

        <div class="error-content">

          <div class="error-message">
            We couldn't find it...
          </div>

          <div class="error-desc mb-4">
            The page you're looking for doesn't exist. <br />
            Perhaps these pages will help you find what you're looking for.
          </div>

          <div>
            <q-btn
              color="positive"
              label="Go Home"
              class="px-3"
              @click="goHome"
            />
          </div>

        </div>

      </div>
      <!-- End Error Block -->

    </div>

  </q-page>
</template>

<script setup>
import { useRouter } from 'vue-router'
const router = useRouter()

function goHome() {
  router.push('/dashboard')
}
</script>

<style>
.q-page {
  padding: 0 !important;
}
</style>
