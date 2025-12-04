<template>
  <div class="panel panel-inverse">
    <div class="panel-heading">
      <h4 class="panel-title">{{ title }}</h4>
    </div>

    <div class="panel-body">
      <canvas ref="chartCanvas" height="120"></canvas>
    </div>
  </div>
</template>

<script setup>
import { ref, watch, onMounted } from "vue";
import {
  Chart,
  LineController,
  LineElement,
  PointElement,
  LinearScale,
  CategoryScale,
  Tooltip,
  Legend,
  Filler
} from "chart.js";

// REGISTER CHART MODULES
Chart.register(
  LineController,
  LineElement,
  PointElement,
  LinearScale,
  CategoryScale,
  Tooltip,
  Legend,
  Filler
);

// PROPS (REUSABLE!)
const props = defineProps({
  title: {
    type: String,
    default: "Interactive Chart"
  },
  labels: {
    type: Array,
    default: () => ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"]
  },
  datasets: {
    type: Array,
    default: () => [
      {
        label: "Visitors",
        data: [1200, 1500, 1300, 1800, 1600, 2200, 2000],
        borderColor: "#00acac",
        backgroundColor: "rgba(0,172,172,0.2)"
      },
      {
        label: "Orders",
        data: [300, 450, 380, 520, 610, 900, 750],
        borderColor: "#348fe2",
        backgroundColor: "rgba(52,143,226,0.2)"
      }
    ]
  }
});

const chartCanvas = ref(null);
let chartInstance = null;

// 🟢 FUNCTION TO DRAW CHART
function renderChart() {
  if (chartInstance) chartInstance.destroy(); // clear old chart

  chartInstance = new Chart(chartCanvas.value, {
    type: "line",
    data: {
      labels: props.labels,
      datasets: props.datasets.map(ds => ({
        ...ds,
        borderWidth: 2,
        fill: true,
        tension: 0.4,
        pointRadius: 4
      }))
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      plugins: {
        legend: { position: "bottom" },
        tooltip: { enabled: true }
      },
      scales: {
        y: {
          beginAtZero: false,
          grid: { color: "#ddd" }
        },
        x: {
          grid: { display: false }
        }
      }
    }
  });
}

onMounted(() => renderChart());

// 🔥 AUTO UPDATE CHART IF DATA CHANGES (API READY!)
watch(() => props.datasets, renderChart, { deep: true });
watch(() => props.labels, renderChart, { deep: true });
</script>

<style scoped>
.panel-body {
  height: 320px;
}
</style>
