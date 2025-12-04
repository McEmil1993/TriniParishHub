<template>
  <div class="row">

    <div
      v-for="(item, index) in stats"
      :key="index"
      class="col-3"
    >
      <div class="widget widget-stats">
        <div class="stats-content">

          <!-- TITLE -->
          <div class="stats-title">
            {{ item.title }}
          </div>

          <!-- VALUE + TREND -->
          <div class="stats-number">
            {{ item.value }}

            <span
              v-if="item.trend"
              :class="item.trend.type === 'up' ? 'increase' : 'decrease'"
            >
              <i :class="item.trend.type === 'up' ? 'fa fa-caret-up' : 'fa fa-caret-down'"></i>
              {{ item.trend.percent }}%
            </span>
          </div>

          <!-- PROGRESS BAR -->
          <div
            v-if="item.progress !== undefined"
            class="stats-progress progress"
          >
            <div
              class="progress-bar"
              :style="{ width: item.progress + '%' }"
            ></div>
          </div>

          <!-- DESCRIPTION -->
          <div class="stats-desc">{{ item.desc }}</div>

        </div>
      </div>
    </div>

  </div>
</template>

<script setup>
defineProps({
  stats: {
    type: Array,
    required: true
  }
});
</script>
