<template>
  <div class="row">

    <div
      v-for="(item, index) in stats"
      :key="index"
      class="col-3"
    >
      <div class="widget widget-stats" :class="item.bg">
        
        <div class="stats-icon">
          <i :class="item.icon"></i>
        </div>

        <div class="stats-info text-white">
          <h4>{{ item.title }}</h4>
          <p>{{ item.value }}</p>
        </div>

        <div class="stats-link">
          <a href="javascript:;">
            {{ item.linkText || 'View Detail' }}
            <i class="fa fa-arrow-alt-circle-right"></i>
          </a>
        </div>

      </div>
    </div>

  </div>
</template>

<script setup>
const { stats } = defineProps({
  stats: {
    type: Array,
    required: true
  }
});
</script>
