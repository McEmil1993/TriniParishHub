<template>
  <q-header elevated class="bg-primary text-white">
    <q-toolbar>
      <q-toolbar-title>My Dashboard</q-toolbar-title>

      <q-btn flat dense icon="logout" @click="logout" />
    </q-toolbar>
  </q-header>
</template>

<script setup>
import { useRouter } from 'vue-router'
const router = useRouter()

function logout() {
  localStorage.removeItem('token')
  router.push('/login')
}
</script>
