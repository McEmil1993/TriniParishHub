<template>
  <q-table
    :rows="rows"
    :columns="columns"
    row-key="id"
    flat
    bordered
    class="q-mt-lg"
  />
</template>

<script setup>
defineProps({
  rows: Array,
  columns: Array
})
</script>
