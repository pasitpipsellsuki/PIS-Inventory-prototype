<template>
  <div class="badge">
     <p id="badge-text">{{BadgeText}}</p> 
  </div>
</template>

<script setup lang="ts">
  const { BadgeText } = defineProps(['BadgeText',]);

</script>

<style scoped>
.badge{
  display: flex;
  height: 24px;
  min-width: 24px;
  padding: 0px 8px;
  justify-content: center;
  align-items: center;
  gap: 4px;

  border-radius: var(--radius-rounded-8-px, 8px);
  background: var(--color-brand-primary-1, #E8E9EE);
}

#badge-text{
  color: var(--color-brand-primary-6, #142257);
  text-align: center;

  font-family: DB HeaventRounded;
  font-size: 24px;
  font-style: normal;
  font-weight: 500;
  line-height: 100%; 
}
</style>