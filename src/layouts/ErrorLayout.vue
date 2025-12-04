<template>
  <q-layout view="lHh Lpr lFf" container style="min-height: 100vh;">

    <!-- Page Wrapper -->
    <q-page-container>
      <router-view />
    </q-page-container>

  </q-layout>
</template>

<script setup>
</script>

<style>
/* No padding on error pages */
.q-page {
  padding: 0 !important;
}
</style>
