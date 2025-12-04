<template>
  <q-btn :label="label" :color="color" :icon="icon" class="q-mr-sm" />
</template>

<script setup>
defineProps({
  label: String,
  color: { type: String, default: 'primary' },
  icon: { type: String, default: '' }
})
</script>
