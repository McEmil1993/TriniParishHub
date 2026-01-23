<template>
  <q-page class="app-content q-pa-lg">
    <!-- Breadcrumb -->
    <ol class="breadcrumb">
      <li class="breadcrumb-item">Home</li>
      <li class="breadcrumb-item active">Dashboard</li>
    </ol>

    <!-- Header -->
    <h1 class="page-header">Dashboard</h1>

    <!-- STATS V1 -->
    <StatRowV1 :stats="stats" />

    <!-- INTERACTIVE CHART -->
    <div class="mt-4">
      <InteractiveChart
        title="Website Analytics (Last 7 Days)"
        :labels="chartLabels"
        :datasets="chartData"
      />
    </div>
  </q-page>
</template>

<script setup>
import StatRowV1 from 'components/StatRowV1.vue'
import InteractiveChart from 'components/InteractiveChart.vue' // ✅ ADD THIS

/* Stats Widgets */
const stats = [
  {
    title: 'Total Parishioner',
    value: '3,291,922',
    trend: { type: 'up', percent: 20.44 },
    progress: 70,
    desc: 'Better than last week (70%)',
  },
  {
    title: 'Total Chapel',
    value: '12',
    trend: { type: 'up', percent: 3.5 },
    progress: 50,
    desc: 'Bounce rate is lower this week',
  },
  {
    title: 'Total Priest',
    value: '3',
    trend: { type: 'up', percent: 12.3 },
    progress: 85,
    desc: '12.3% higher than last week',
  },
  {
    title: 'Total Baptism',
    value: '1,543',
    trend: { type: 'up', percent: 5.1 },
    progress: 60,
    desc: 'Visitors stay longer on the site',
  },
  {
    title: 'Total Confirmation',
    value: '00:12:23',
    trend: { type: 'up', percent: 5.1 },
    progress: 60,
    desc: 'Visitors stay longer on the site',
  },
  {
    title: 'Total Marriage',
    value: '00:12:23',
    trend: { type: 'up', percent: 5.1 },
    progress: 60,
    desc: 'Visitors stay longer on the site',
  },
  {
    title: 'Total Death',
    value: '00:12:23',
    trend: { type: 'up', percent: 5.1 },
    progress: 60,
    desc: 'Visitors stay longer on the site',
  },
]

/* 🔥 CHART STATIC DATA (Editable + API-ready) */
const chartLabels = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun']

const chartData = [
  {
    label: 'Visitors',
    data: [900, 1200, 1800, 1400, 2000, 2500, 2300],
    borderColor: '#00acac',
    backgroundColor: 'rgba(0,172,172,0.25)',
  },
  {
    label: 'Orders',
    data: [200, 320, 400, 280, 500, 760, 680],
    borderColor: '#348fe2',
    backgroundColor: 'rgba(52,143,226,0.2)',
  },
]
</script>
