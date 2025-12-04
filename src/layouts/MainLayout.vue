<template>
  <q-layout view="hHh lpR fFf" class="app app-header-fixed app-sidebar-fixed">

    <!-- HEADER -->
    <AppHeader />

    <!-- SIDEBAR -->
    <AppSidebar />

    <!-- MAIN CONTENT -->
    <q-page-container>
      <router-view />
    </q-page-container>

  </q-layout>
</template>

<script setup>
import { onMounted, onBeforeUnmount } from 'vue'
import AppHeader from 'components/AppHeader.vue'
import AppSidebar from 'components/AppSidebar.vue'

// APPLY THEME WHEN MAINLAYOUT IS ACTIVE
onMounted(() => {
  document.body.classList.add('theme-green')
})

// REMOVE THEME WHEN EXITING MAINLAYOUT
onBeforeUnmount(() => {
  document.body.classList.remove('theme-green')
})
</script>

<style>
.q-page-container {
  padding: 0 !important;
}
</style>
