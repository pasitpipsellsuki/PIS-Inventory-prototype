<template>
  <div class="container">
    <div class="product-info">
      <ssk-text size="sm" color="gray.500">
       
        Version
        <span>{{ productVersion }}</span>
      </ssk-text>
    </div>

    <div class="divider"></div>

    <div class="time">
      <ssk-text size="sm" color="gray.500">
        สร้างเมื่อ {{ formatDate(updatedAt) }}
      </ssk-text>
    </div>
  </div>
</template>

<script setup lang="ts">
defineProps<{
  productVersion: number
  updatedAt?: string | Date
}>()

function formatDate(date?: string | Date) {
  if (!date) return '-'

  const d = new Date(date)

  return d.toLocaleString('th-TH', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  })
}
</script>

<style scoped>
.container {
  display: flex;
  width: 100%;
  align-items: center;
}

.font-first-capital {
  text-transform: capitalize;
}

.divider {
  width: 1px;
  height: 16px;
  margin: 0 4px;
  background-color: #6B7280;
}
</style>
