<template>
  <section>
    <p class="topic-text">รูปภาพสินค้า</p>
    <div class="main-container">
      <ul ref="sortableListLeft" class="image-container-left">


        <li class="thumbnail-item" v-for="(element, index) in leftImageItems" :key="element.id"
          :style="getBackgroundStyle(element)">

          <div class="image-container-item-content" :class="getImageContainerClass(element, index)"
            @mouseover="setHoveredItemLeft(index)" @mouseleave="setHoveredItemLeft(null)">

            <button class="edit-button" v-if="shouldShowButton(element, index, false)">
              <ssk-icon name="outline-pencil" color="#EC5E2A" size="xs" backgroundColor="#ffffff"></ssk-icon>
            </button>

            <button class="delete-button" v-show="shouldShowButton(element, index, false)"
              @click="deleteImage(index, (element.image_url ?? ''))">
              <ssk-icon name="outline-trash" color="#E11D48" size="xs" backgroundColor="#ffffff"></ssk-icon>
            </button>

            <div class="add-image-text-button-container" v-if="element.content === 'add-image-template'">
              <div class="add-image-text">
                รูปภาพ({{ numberOfItems }}/9)
              </div>

              <button class="add-image-button" :class="{ 'add-image-button-expanded': index === 0 }" @click="uploadImage">
                เพิ่มรูปภาพ
              </button>
              <input type="file" style="display: none" ref="fileInput" @change="handleFileUpload($event)"
                accept="image/*">
            </div>

            <div class="add-image-text-button-container" v-if="element.content === 'error-image-template'">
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

            <div class="upload-in-progress-bar-percents-container"
              v-if="element.content === 'upload-in-progress-template'">
              <div class="upload-in-progress-bar-percents-container-child"
                :class="{ 'upload-in-progress-bar-percents-container-child-first-item': index === 0 }">
                <progress class="progress-bar" :class="{ 'progress-bar-first-item': index === 0 }"
                  :value="onEdit === true ? storeEditProduct.productImageStatusPercents : storeAddProduct.productImageStatusPercents"
                  max="100"></progress>
                <label for="progress-bar" class="label-progress-bar"
                  :class="{ 'label-progress-bar-first-item': index === 0 }">{{ onEdit === true
                    ? storeEditProduct.productImageStatusPercents : storeAddProduct.productImageStatusPercents }}%</label>
              </div>

            </div>
          </div>
        </li>
        <div v-if="!leftImageItems.some(item => item.content === 'add-image-template')" class="thumbnail-banner">
          ภาพปก
        </div>

        <!-- ถ้า imageItemsTwo มี item  ที่ มี content = add-imagetempalet ให้เอาปกออก
        ต้องทำ การสลับไอเทมใน index ด้วย ของแต่ละ list 
        -->
      </ul>

      <ul ref="sortableListRight" class="image-container-right">

        <li v-for="(element, index) in rightImageItems" :key="element.id" class="image-container-item"
          :class="getImageContainerClass(element, index)" :style="getBackgroundStyle(element)">
          
          <div class="image-container-item-content" :class="getImageContainerClassContent(element, index)"
            @mouseover="setHoveredItemRight(index)" @mouseleave="setHoveredItemRight(null)">
            <button class="edit-button" v-if="shouldShowButton(element, index, true)">
              <ssk-icon name="outline-pencil" color="#EC5E2A" size="xs" backgroundColor="#ffffff"></ssk-icon>
            </button>

            <button class="delete-button" v-show="shouldShowButton(element, index, true)"
              @click="deleteImage(index, (element.image_url ?? ''))">
              <ssk-icon name="outline-trash" color="#E11D48" size="xs" backgroundColor="#ffffff"></ssk-icon>
            </button>

            <div class="add-image-text-button-container" v-if="element.content === 'add-image-template'">
              <div class="add-image-text">
                รูปภาพ({{ numberOfItems }}/9)
              </div>

              <button class="add-image-button" :class="{ 'add-image-button-expanded': index === 0 }" @click="uploadImage">
                เพิ่มรูปภาพ
              </button>
              <input type="file" style="display: none" ref="fileInput" @change="handleFileUpload($event)"
                accept="image/*">
            </div>

            <div class="add-image-text-button-container" v-if="element.content === 'error-image-template'">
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

            <div class="upload-in-progress-bar-percents-container"
              v-if="element.content === 'upload-in-progress-template'">
              <div class="upload-in-progress-bar-percents-container-child"
                :class="{ 'upload-in-progress-bar-percents-container-child-first-item': index === 0 }">
                <progress class="progress-bar" :class="{ 'progress-bar-first-item': index === 0 }"
                  :value="onEdit === true ? storeEditProduct.productImageStatusPercents : storeAddProduct.productImageStatusPercents"
                  max="100"></progress>
                <label for="progress-bar" class="label-progress-bar"
                  :class="{ 'label-progress-bar-first-item': index === 0 }">{{ onEdit === true
                    ? storeEditProduct.productImageStatusPercents : storeAddProduct.productImageStatusPercents }}%</label>
              </div>
            </div>
          </div>
        </li>
      </ul>
    </div>

  </section>
</template>
<script setup lang="ts">
import { onMounted, ref, nextTick, computed } from 'vue';
import { Sortable, Swap } from 'sortablejs/modular/sortable.core.esm.js';
import type { Item } from '@/entity/Type/Product/ProductItem'
import { useAddProduct } from '@/stores/AddProduct/AddProductModule'
import { useEditProduct } from '@/stores/EditProduct/EditProductModule'

const { imageItems, onEdit } = defineProps(['imageItems', 'onEdit']);

const storeAddProduct = useAddProduct()
const storeEditProduct = useEditProduct()
const sortableListRight = ref<HTMLUListElement | null>(null);
const sortableListLeft = ref<HTMLUListElement | null>(null);
const rightImageItems = ref<Item[]>(imageItems);
const leftImageItems = ref<Item[]>([{ id: 1, content: '', image_url: 'https://fsapi.dev.sellsuki.com/files/6572dd05ccb95b71dcf4138d' }])

Sortable.mount(new Swap());
onMounted(() => {
  Sortable.create(sortableListRight.value, {
    swap: true,
    animation: 250,
    swapThreshold: 0.5,
    direction: 'horizontal',
    // draggable: ".image-container-item:not(.add-image-container):not(.error-image-container-content):not(.thumbnail-item)",
    onStart: onStart,
    onEnd: onEnd,
    onMove: onMove,
    group: 'shared',
  });

  Sortable.create(sortableListLeft.value, {
    swap: true,
    animation: 250,
    swapThreshold: 0.5,
    direction: 'horizontal',
    // draggable: ".image-container-item:not(.add-image-container):not(.error-image-container-content):not(.thumbnail-item)",
    // onStart: onStart,
    // onEnd: onEnd,
    // onMove: onMove,
    group: 'shared',
  });

});

const fileInput = ref<HTMLInputElement | null>(null);
const numberOfItems = computed(() => rightImageItems.value.length - 1); // แก้ ด้วยเพราะว่าเป็น 2 list แล้ว เอาผลsum มา รวมกัน

function getBackgroundStyle(element: Item) {
  return {
    backgroundImage: `url('${element.image_url}')`,
    backgroundRepeat: 'no-repeat',
    backgroundSize: element.image_url ? '100% 100%' : '100% 100%',
  };
}

function getImageContainerClass(element: Item, index: number) {
  return {
    'thumbnail-item': index === 0,
    'add-image-container': element.content === 'add-image-template',
    'error-image-container-content': element.content === 'error-image-template',
    'upload-in-progress-content': element.content === 'upload-in-progress-template',
  };
}

function getImageContainerClassContent(element: Item, index: number) {
  return {
    'thumbnail-item-content': index === 0,
    'add-image-container-content': element.content === 'add-image-template',
    'error-image-container-content': element.content === 'error-image-template',
    'upload-in-progress-content': element.content === 'upload-in-progress-template',
  };
}

const hoveredItemRight = ref(null);
const hoveredItemLeft = ref(null);
const setHoveredItemRight = (index: any) => {
  hoveredItemRight.value = index;
};
const setHoveredItemLeft = (index: any) => {
  hoveredItemLeft.value = index;
};

function shouldShowButton(element: Item, index: number, isRight: boolean) {
  const hoveredItem = isRight ? hoveredItemRight.value : hoveredItemLeft.value;

  return index === hoveredItem &&
    element.content !== 'add-image-template' &&
    element.content !== 'error-image-template' &&
    element.content !== 'upload-in-progress-template';
}

function onCloseUploadImageAgainTemplate() {
  const errorImageTemplateIndex = findIndexByContent('error-image-template', rightImageItems.value);
  if (errorImageTemplateIndex !== -1) {
    rightImageItems.value.splice(errorImageTemplateIndex, 1);
  }

  const addImageTemplateIndex = findIndexByContent('add-image-template', rightImageItems.value);
  if (addImageTemplateIndex === -1) {
    const newId = calculateNextId(rightImageItems.value);
    rightImageItems.value.push({ id: newId, content: 'add-image-template', image_url: '' });
  }
}

const handleFileUpload = async ($event: any) => {

}

async function deleteImage(index: number, img_url: string) {
  console.log(index, img_url)
}
function uploadImage() {
  // using funtion handleFileUpload
  fileInput.value?.click();
}

let movingIndex = ref(0)
let futureIndex = ref(0)
let index = ref(0)

function onMove(evt: any) {
  // console.log(evt.dragged.index,'evt.dragged ON MOVE')
}

function onStart(evt: any) {
  movingIndex.value = evt.oldIndex

  console.log(evt.oldIndex, 'evt.oldIndex')
  // console.log(items.value,'On Start')
}

function onEnd(evt: any) {
  // futureIndex.value = evt.newIndex

  // let futureItem = rightImageItems.value[futureIndex.value]
  // let movingItem = rightImageItems.value[movingIndex.value]

  // const newItemsList: Item[] = [...rightImageItems.value]

  // newItemsList[futureIndex.value] = movingItem
  // newItemsList[movingIndex.value] = futureItem

  // rightImageItems.value = newItemsList
  // nextTick()
  console.log(evt.newIndex, 'evt.newIndex ON END')
  console.log(rightImageItems.value, 'On End')
}

function findIndexByContent(content: string, array: Item[]): number {
  return array.findIndex(item => item.content === content);
}

function calculateNextId(array: Item[]): number {
  return Math.max(...array.map(item => item.id)) + 1;
}

</script>

<style scoped>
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

.topic-text {
  font-size: 24px;
  margin: 0;
}


.image-container-right {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  grid-template-rows: repeat(2, 1fr);

  gap: 16px;
  height: 280px;
  width: 572px;

  list-style-type: none;
  margin: 0;
  padding: 0;
}

.image-container-left {
  display: grid;
  width: 278px;
  height: 278px;
  grid-template-columns: repeat(1, 1fr);
  grid-template-rows: repeat(1, 1fr);

  list-style-type: none;
  margin: 0;
  padding: 0;

}

.thumbnail-item {
  width: 100%;
  height: 100%;

  border-radius: var(--radius-rounded-4-px, 4px);
  border: 1px solid var(--color-stroke-default, #E5E7EB);
}

.thumbnail-item-content {
  display: flex;
  flex-direction: row;
  justify-content: center;
  align-items: center;

  width: 100%;
  height: 100%;
}

.thumbnail-banner {
  display: flex;

  padding: 8px var(--space-16-x, 16px);
  border-radius: 4px 4px 4px 4px;
  background: var(--color-brand-secondary-6, #EC5E2A);
  justify-content: center;
  align-items: center;
  gap: 8px;

  overflow: hidden;
  color: #FFF;
  font-family: DB HeaventRounded;
  font-size: 24px;
  font-style: normal;
  font-weight: 400;
  line-height: 100%;
  z-index: 1;

  width: 279.19px;
  height: 40px;
}

.add-image-container {}

.add-image-container-content {
  border-radius: var(--radius-rounded-4-px, 4px);
  border: 1px dashed var(--color-stroke-link, #1B8BF5);

  background-image: url('/UploadImage.png');
  background-repeat: no-repeat;
  background-size: cover;

}

.error-image-container-content {
  border-radius: var(--radius-rounded-4-px, 4px);
  border: 1px solid var(--color-stroke-error, #E11D48);
  background-image: url('/UploadImage.png');
  background-repeat: no-repeat;
  background-size: cover;
}

.upload-in-progress-content {
  border: 1px solid var(--color-stroke-default, #FFFFFF);
  border-radius: var(--radius-rounded-4-px, 4px);
  background: linear-gradient(0deg, rgba(0, 0, 0, 0.50) 0%, rgba(0, 0, 0, 0.50) 100%), url('/UploadImage.png');
  background-repeat: no-repeat;
  background-size: cover;
}

.upload-in-progress-bar-percents-container {
  display: flex;

}

.upload-in-progress-bar-percents-container-child {
  display: flex;
  align-items: center;
  gap: var(--space-8-x, 8px);
  width: 100px;
}

.upload-in-progress-bar-percents-container-child-first-item {
  display: flex;
  align-items: center;
  gap: var(--space-8-x, 8px);
  width: 200px;
}

.progress-bar {
  border: none;
  height: 6px;
}

.progress-bar-first-item {
  border: none;
  height: 8px;
}

progress::-webkit-progress-bar {
  background-color: #eeeeee;
  border-radius: 30px;
}

progress::-webkit-progress-value {
  background-color: #EC5E2A !important;
  border-radius: 30px;
}

.label-progress-bar {
  color: var(--color-text-inverse, #FFF);
  font-family: DB HeaventRounded;
  font-size: 14px;
  font-style: normal;
  font-weight: 500;
  line-height: 100%;
}

.label-progress-bar-first-item {
  color: var(--color-text-inverse, #FFF);
  font-family: DB HeaventRounded;
  font-size: 20px;
  font-style: normal;
  font-weight: 500;
  line-height: 100%;
}

.image-container-item {
  /* this class will effect each item in the container */
  border-radius: var(--radius-rounded-4-px, 4px);
  border: 1px solid var(--color-stroke-default, #E5E7EB);
  cursor: all-scroll;
  position: relative;
  width: 100%;
  height: 100%;
}

.image-container-item :hover:not(.thumbnail-banner):not(.edit-button):not(.delete-button):not(.add-image-container-content):not(.add-image-text-button-container):not(.add-image-text):not(.add-image-button):not(.error-image-container-content):not(.x-mark-icon):not(.upload-image-button-again):not(.upload-image-button-again-expanded):not(.upload-in-progress-content):not(.upload-in-progress-bar-percents-container):not(.upload-in-progress-bar-percents-container-child):not(.label-progress-bar) {
  /* this class excluded the components that do not need hover background */
  border-radius: var(--radius-rounded-4-px, 4px);
  background-color: rgba(0, 0, 0, 0.5);
}

.image-container-item-content {
  /* this class will effect each small size item in the container */
  display: flex;
  flex-direction: row;
  justify-content: center;
  align-items: center;

  width: 100%;
  height: 100%;

  padding: 6.55px;
  gap: 5.24px;
}

.add-image-text-button-container {
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  gap: 8px;
}

.add-image-text {
  color: var(--color-text-default, #1F2937);
  text-align: center;

  font-family: DB HeaventRounded;
  font-size: 24px;
  font-style: normal;
  font-weight: 400;
  line-height: 100%;
}

.add-image-button {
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

.add-image-button-expanded {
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
  border: 1px solid var(--color-stroke-link, #1B8BF5);
  background: var(--color-bg-default, #FFF);
}

.upload-image-button-again {
  display: flex;
  justify-content: center;
  align-items: center;

  width: 74px;
  height: 26px;

  text-align: center;
  font-family: DB HeaventRounded;
  font-size: 18px;
  font-style: normal;
  font-weight: 400;
  line-height: 100%;
  color: #E11D48;

  border-radius: var(--radius-rounded-4-px, 4px);
  border: 1px solid var(--color-stroke-error, #E11D48);
  background: var(--color-bg-default, #FFF);

  cursor: pointer;
}

.upload-image-button-again-expanded {
  color: var(--color-text-link, #E11D48);
  width: 109px;
  height: 40px;

  text-align: center;
  font-family: DB HeaventRounded;
  font-size: 24px;
  font-style: normal;
  font-weight: 400;
  line-height: 100%;

  border-radius: var(--radius-rounded-8-px, 8px);
  border: 1px solid var(--color-stroke-error, #E11D48);
  background: var(--color-bg-default, #FFF);
}

.x-mark-icon {
  position: absolute;
  top: 0;
  right: 0;
  width: 24px;
  height: 24px;
  color: #E11D48;
  margin-right: 5px;
  margin-top: 5px;
  cursor: pointer;
}

.edit-button {
  display: flex;
  padding: 8px;
  justify-content: center;
  align-items: center;

  width: 32px;
  height: 32px;

  border-radius: var(--radius-rounded-8-px, 8px);
  border: 1px solid #EC5E2A;
  background-color: #FFF;

  cursor: pointer;

}

.edit-button:hover {
  border-radius: var(--radius-rounded-8-px, 8px);
  border: 1px solid #EC5E2A;
  background-color: #FFF;

}

.delete-button {
  display: flex;
  padding: 8px;
  justify-content: center;
  align-items: center;

  width: 32px;
  height: 32px;

  border-radius: var(--radius-rounded-8-px, 8px);
  border: 1px solid #E11D48;
  background-color: #FFF;

  cursor: pointer;
}

.delete-button:hover {
  border-radius: var(--radius-rounded-8-px, 8px);
  border: 1px solid #E11D48;
  background: #FFF;
  opacity: 1;

}
</style>