<template>
  <q-page class="app-content q-pa-lg">

    <!-- Breadcrumb -->
    <ol class="breadcrumb">
      <li class="breadcrumb-item">Home</li>
      <li class="breadcrumb-item active">Dashboard</li>
    </ol>

    <!-- Header -->
    <h1 class="page-header">
      Dashboard <small>header small text goes here...</small>
    </h1>

    <!-- STATS V2 (Component) -->
    <StatRowV2 :stats="stats" />

  </q-page>
</template>

<script setup>
import StatRowV2 from "components/StatRowV2.vue"

/* Stats Widgets */
const stats = [
  { title: 'TOTAL VISITORS', value: '3,291,922', icon: 'fa fa-desktop', bg: 'bg-blue' },
  { title: 'BOUNCE RATE', value: '20.44%', icon: 'fa fa-link', bg: 'bg-info' },
  { title: 'UNIQUE VISITORS', value: '1,291,922', icon: 'fa fa-users', bg: 'bg-orange' },
  { title: 'AVG TIME ON SITE', value: '00:12:23', icon: 'fa fa-clock', bg: 'bg-red' }
]
</script>
