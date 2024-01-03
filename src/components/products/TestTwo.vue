<template>
  <section>
    <p class="topic-text">รูปภาพสินค้า</p>
    <div class="main-container">
      <div name="fade" class="grid-image-container">
        <transition-group name="fade">
          <div v-for="(item, index) in items" :key="item.id_index" class="grid-image-item"
            :class="getImageContainerClass(item, index)"  draggable="true"
            :style="item.content === 'item-image-template' ? getBackgroundStyle(item) : {}"
            @dragstart="startDrag($event, item)" @drop="handleDrop($event, item)" @dragover.prevent @dragenter.prevent>

            <div class="upload-image-item-container" v-if="item.content === 'add-image-template'">
              <div class="upload-image-text">
                รูปภาพ({{ numberOfItems }}/9)
              </div>

              <button class="upload-image-button" :class="{ 'upload-image-button-expanded': index === 0 }" @click="uploadImage">
                เพิ่มรูปภาพ
              </button>
              <input type="file" style="display: none" ref="fileInput" @change="handleFileUpload($event)"
                accept="image/*">
            </div>

            <div class="add-image-text-button-container" v-if="item.content === 'error-image-template'">
              <div>
                <ssk-icon name="outline-x-mark" class="x-mark-icon" @click="onCloseUploadImageAgainTemplate"></ssk-icon>
                <button class="upload-image-button-again" :class="{ 'upload-image-button-again-expanded': index === 0 }"
                  @click="uploadImage">
                  อับโหลดใหม่
                </button>
                <input type="file" style="display: none" ref="fileInput" @change="handleFileUpload($event)"
                  accept="image/*">
              </div>
            </div>


          </div>
        </transition-group>
      </div>
    </div>
    <button @click="additem">add item</button>
  </section>
</template>


<script setup lang="ts">
import { ref, computed, type Ref } from 'vue'

const items = ref([
  { id_index: 0, content: 'add-image-template', image_url: '' },
  { id_index: 1, content: 'item-image-template', image_url: 'https://fsapi.dev.sellsuki.com/files/6594f8e0f1d36a69915de9b5' },
  { id_index: 2, content: 'item-image-template', image_url: 'https://fsapi.dev.sellsuki.com/files/6594f8e3f1d36a69915de9b7' },
  { id_index: 3, content: 'item-image-template', image_url: 'https://fsapi.dev.sellsuki.com/files/6594f8e5f1d36a69915de9b9' },
  { id_index: 4, content: 'item-image-template', image_url: 'https://fsapi.dev.sellsuki.com/files/6594f8e8f1d36a69915de9bb' },
  { id_index: 5, content: 'item-image-template', image_url: 'https://fsapi.dev.sellsuki.com/files/6594f8ebf1d36a69915de9bd' },
  { id_index: 6, content: 'item-image-template', image_url: 'https://fsapi.dev.sellsuki.com/files/6594f8eef1d36a69915de9bf' },
  { id_index: 7, content: 'item-image-template', image_url: 'https://fsapi.dev.sellsuki.com/files/6594f8f3f1d36a69915de9c1' },
]);
const numberOfItems = computed(() => items.value.length - 1); 


let dragSrcEl: Ref<HTMLElement | { dataset: { itemId: string } }> = ref({} as HTMLElement);


function additem() {
  const newId = calculateNextId(items.value)
  items.value.push({ id_index: newId, content: "", image_url: '' })
}

function startDrag(evt: any, item: any) {

  dragSrcEl.value = evt.currentTarget;
  dragSrcEl.value.dataset.itemId = item.id_index.toString();


  evt.dataTransfer.dropEffect = 'move';
  evt.dataTransfer.effectAllowed = 'move';
  evt.dataTransfer.setData('text/html', evt.currentTarget.innerHTML);
}

function handleDrop(evt: DragEvent, item: any) {
  evt.preventDefault();
  evt.stopPropagation();

  let target = evt.target as HTMLElement;
  target.dataset.itemId = item.id_index.toString();

  if (dragSrcEl && dragSrcEl.value !== target) {
    const dataHTML = evt.dataTransfer?.getData('text/html');

    if (dataHTML !== undefined) {
      let dragItemIndex = items.value.findIndex((item) => item.id_index.toString() === dragSrcEl.value?.dataset.itemId);
      let targetItemIndex = items.value.findIndex((item) => item.id_index.toString() === target.dataset.itemId);

      // Swap the items in the array
      if (dragItemIndex !== -1 && targetItemIndex !== -1) {
        console.log("Swapping")
        items.value.splice(dragItemIndex, 1, ...items.value.splice(targetItemIndex, 1, items.value[dragItemIndex]));
      }
    }
  }

  // console.log(items.value)
  return false;
}
// function handleMove(e: any) {
//   index.value = e.dataTransfer.index;
//   futureIndex.value = e.dataTransfer.futureIndex;
//   movingIndex.value = index.value;
//   console.log(index.value)
// }

function getBackgroundStyle(item: any) {
  return {
    backgroundImage: `url('${item.image_url}')`,
    backgroundRepeat: 'no-repeat',
    backgroundSize: item.image_url ? '100% 100%' : '100% 100%',
  };
}

function getImageContainerClass(item: any, index: number) {
  return {
    'grid-thumbnail-item': index === 0,
    'gird-add-image-container': item.content === 'add-image-template',
    'error-image-container-content': item.content === 'error-image-template',
    'upload-in-progress-content': item.content === 'upload-in-progress-template',
}

}

function calculateNextId(array: any): number {
  return Math.max(...array.map((item: any) => item.id_index)) + 1;
}
</script>

<style scoped>
.topic-text {
  font-size: 24px;
  margin: 0;
}

.main-container {
  display: flex;
  margin-top: 16px;
  padding: 24px;

  border-radius: var(--radius-rounded-4-px, 4px);
  border: 1px solid var(--color-stroke-divider, #E5E7EB);
  background: var(--color-bg-default-darker, #F9FAFB);
  gap: var(--space-16-x, 16px);

  justify-content: flex-end;

}

.grid-image-container {
  display: grid;
  grid-template-columns: repeat(6, 1fr);
  grid-template-rows: repeat(2, 1fr);

  gap: 16px;
  height: 280px;
  width: 873px;

}

.grid-image-item {
  /* this class will effect each item in the container */
  border-radius: var(--radius-rounded-4-px, 4px);
  border: 1px solid var(--color-stroke-default, #E5E7EB);
  cursor: all-scroll;
  position: relative;

  width: 100%;
  height: 100%;

  min-height: 132px;
  min-width: 132px;

  transition: transform 0.3s ease;
 
  display: flex;
}

.grid-thumbnail-item {
  grid-column: 1 / span 2;
  grid-row: 1 / span 2;

  width: 100%;
  height: 100%;

  border-radius: var(--radius-rounded-4-px, 4px);
  border: 1px solid var(--color-stroke-default, #E5E7EB);
}

.gird-add-image-container {
  border-radius: var(--radius-rounded-4-px, 4px);
  border: 1px dashed var(--color-stroke-link, #1B8BF5);

  background-image: url('/UploadImage.png');
  background-repeat: no-repeat;
  background-size: cover;
}

.upload-image-item-container{
  width: 100%;
  height: 100%;

  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  gap: 8px;
}

.upload-image-text{
  color: var(--color-text-default, #1F2937);
  text-align: center;

  font-family: DB HeaventRounded;
  font-size: 24px;
  font-style: normal;
  font-weight: 400;
  line-height: 100%;
}

.upload-image-button {
  color: var(--color-text-link, #1B8BF5);
  width: 74px;
  height: 26px;

  text-align: center;
  font-family: DB HeaventRounded;
  font-size: 18px;
  font-style: normal;
  font-weight: 400;
  line-height: 100%;

  border-radius: var(--radius-rounded-4-px, 4px);
  border: 1px solid var(--color-stroke-link, #1B8BF5);
  background: var(--color-bg-default, #FFF);

  cursor: pointer;
}

.upload-image-button-expanded{
  color: var(--color-text-link, #1B8BF5);
  width: 109px;
  height: 40px;

  text-align: center;
  font-family: DB HeaventRounded;
  font-size: 24px;
  font-style: normal;
  font-weight: 400;
  line-height: 100%;

  border-radius: var(--radius-rounded-8-px, 8px);
  color: var(--color-text-link, #1B8BF5);
  background: var(--color-bg-default, #FFF);

  cursor: pointer;
}
</style>
