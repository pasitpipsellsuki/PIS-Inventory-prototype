<template>
  <section>
    <p class="toppic-text">รูปภาพสินค้า</p>
    <div class="main-container">
            <draggable
                :list="items"
                :disabled="false"
                item-key="name"
                class="image-grid-container"
                ghost-class="ghost"
                animation="200"
                group="people"
                >
                <template #item="{ element, index  }" >
                <div 
                class="image-grid-container-child"
                :class="{ 'item1': index === 0 }"
                >
                <span class="picture-item">{{ element.content }}</span> 
                </div>
                </template>
            </draggable>
    </div>
  </section>
</template>

<script setup lang="ts">
import draggable from 'vuedraggable'

import { ref,toRaw } from 'vue'

const items= ref([
        { id: 1, content: '1' },
        { id: 2, content: ' 2' },
        { id: 3, content: ' 3' },
        { id: 4, content: ' 4' },
        { id: 5, content: ' 5' },
        { id: 6, content: ' 6' },
        { id: 7, content: ' 7' },
        { id: 8, content: ' 8' },
        { id: 9, content: ' 9' },
])

</script>

<style scoped>
.main-container{
  display: flex;
  margin-top: 16px;
  padding: 24px;
  border-radius: var(--radius-rounded-4-px, 4px);
  border: 1px solid var(--color-stroke-divider, #E5E7EB);
  background: var(--color-bg-default-darker, #F9FAFB);
  gap: var(--space-16-x, 16px);
  border-radius: 4px;

  justify-content: flex-end;
  
}
.container {
  display: flex;
  margin-top: 16px;
  padding: 24px;
  background-color: #F9FAFB;
  border: 1px solid #E5E7EB;
  border-radius: 4px;
}

.toppic-text{
  font-size: 24px;
  margin: 0;
}

.image-grid-container{
  display: grid;
  grid-template-columns: repeat(6, 1fr);
  grid-template-rows: repeat(2, 1fr);

  gap: 16px;
  height: 280px;
  width: 873px;
 
}

.item1 {
  grid-column: 1 / span 2;
  grid-row: 1 / span 2;

  width: 100%;
  height: 100%;
  padding: 10px;

  border-radius: var(--radius-rounded-4-px, 4px);
  border: 1px solid var(--color-stroke-default, #E5E7EB);
}

.image-grid-container-child{
  /* width: 132px;
  height: 131px;
  padding: 10px; */

  border-radius: var(--radius-rounded-4-px, 4px);
  border: 1px solid var(--color-stroke-default, #E5E7EB);
 
}

.picture-item{
  font-size: 64px;
  
}
</style>