<template>
  <section>
    <p class="topic-text">รูปภาพสินค้า</p>
    <div class="main-container">
      <draggable :list="items"
        draggable=".image-container-item:not(.add-image-container):not(.error-image-container-content)" item-key="name"
        class="image-container" ghost-class="ghost" animation="200" :move="handleMove" @start="dragging = true"
        @end="handleDragEnd" @change="handleDragChange"
        swapThreshold: 0.35
        swap: true
        swapClass='highlight'
        sorting="false"
        >

        <template #item="{ element, index }">
          <div class="image-container-item" :class="{
            'thumbnail-item': index === 0,
            'add-image-container': element.content === 'add-image-template',
            'error-image-container-content': element.content === 'error-image-template',
            'upload-in-progress-content': element.content === 'upload-in-progress-template',
          }" :style="{
  backgroundImage: `url('${element.image_url}')`,
  backgroundRepeat: 'no-repeat',
  backgroundSize: element.image_url ? '100% 100%' : '100% 100%',
}">
            <div class="image-container-item-content" :class="{
              'thumbnail-item-content': index === 0,
              'add-image-container-content': element.content === 'add-image-template',
              'error-image-container-content': element.content === 'error-image-template',
              'upload-in-progress-content': element.content === 'upload-in-progress-template',
            }" @mouseover="setHoveredItem(index)" @mouseleave="setHoveredItem(null)">
              <button class="edit-button"
                v-if="index === hoveredItem && element.content !== 'add-image-template' && element.content !== 'error-image-template' && element.content !== 'upload-in-progress-template'">
                <ssk-icon name="outline-pencil" color="#EC5E2A" size="xs" backgroundColor="#ffffff"></ssk-icon>
              </button>

              <button class="delete-button"
                v-show="index === hoveredItem && element.content !== 'add-image-template' && element.content !== 'error-image-template' && element.content !== 'upload-in-progress-template'"
                @click="deleteImage(index, element.image_url)">
                <ssk-icon name="outline-trash" color="#E11D48" size="xs" backgroundColor="#ffffff"></ssk-icon>
              </button>

              <div class="add-image-text-button-container" v-if="element.content === 'add-image-template'">
                <div class="add-image-text">
                  รูปภาพ({{ numberOfItems }}/9)
                </div>

                <button class="add-image-button" :class="{ 'add-image-button-expanded': index === 0 }"
                  @click="uploadImage">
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
            <div class="thumbnail-banner" v-if="index === 0 && element.content !== 'add-image-template'">
              ภาพปก
            </div>
          </div>
        </template>
      </draggable>
    </div>
  </section>
</template>

<script setup lang="ts">
import draggable from 'vuedraggable'
import { ref, computed } from 'vue'
import type { Item } from '@/entity/Type/Product/ProductItem'
import { useAddProduct } from '@/stores/AddProduct/AddProductModule'
import { useEditProduct } from '@/stores/EditProduct/EditProductModule'

const { imageItems, onEdit } = defineProps(['imageItems', 'onEdit']);
const storeAddProduct = useAddProduct()
const storeEditProduct = useEditProduct()

const dragging = ref(false);
const hoveredItem = ref(null);
const numberOfItems = computed(() => items.value.length - 1);
const setHoveredItem = (index: any) => {
  hoveredItem.value = index;
};
// const imageFile = ref<File | null>();
// const isUploadError = ref(false);
const fileInput = ref<HTMLInputElement | null>(null);
const items = ref<Item[]>(imageItems);

const handleDragChange = () => {
  const addImageTemplateIndex = findIndexByContent('add-image-template', items.value);
  if (addImageTemplateIndex !== -1) {
    const newId = calculateNextId(items.value);
    items.value.splice(addImageTemplateIndex, 1);
    items.value.push({ id: newId, content: 'add-image-template', image_url: '' });
  }

  const errorImageTemplateIndex = findIndexByContent('error-image-template', items.value);
  if (errorImageTemplateIndex !== -1) {
    const newId = calculateNextId(items.value);
    items.value.splice(errorImageTemplateIndex, 1);
    items.value.push({ id: newId, content: 'error-image-template', image_url: '' });
  }
};

const movingIndex = ref(0)
const futureIndex = ref(0)
const index = ref(0)

function handleMove(e: any) {
  index.value = e.draggedContext.index;
  futureIndex.value = e.draggedContext.futureIndex;
  movingIndex.value = index.value;
  return true; // disable sort
}

function handleDragEnd() {
  let futureItem = items.value[futureIndex.value]
  let movingItem = items.value[movingIndex.value]

  const newItemsList: Item[] = [...items.value]

  newItemsList[futureIndex.value] = movingItem
  newItemsList[movingIndex.value] = futureItem

  items.value = newItemsList

  const filteredItems = items.value.filter(item => item.image_url !== "");

  if(onEdit){
    storeEditProduct.SET_PRODUCT_IMAGE_ARRAY(filteredItems)
  }else{
    storeAddProduct.SET_PRODUCT_IMAGE_ARRAY(filteredItems)
  }
}

function uploadImage() {
  // using funtion handleFileUpload
  fileInput.value?.click();
}

function onCloseUploadImageAgainTemplate() {
  const errorImageTemplateIndex = findIndexByContent('error-image-template', items.value);
  if (errorImageTemplateIndex !== -1) {
    items.value.splice(errorImageTemplateIndex, 1);
  }

  const addImageTemplateIndex = findIndexByContent('add-image-template', items.value);
  if (addImageTemplateIndex === -1) {
    const newId = calculateNextId(items.value);
    items.value.push({ id: newId, content: 'add-image-template', image_url: '' });
  }
}

const handleFileUpload = async ($event: any) => {
  const selectedFile = $event.target as HTMLInputElement;

  if (selectedFile && selectedFile.files) {
    const isValidFileType = ['image/png', 'image/jpeg', 'image/jpg'].includes(selectedFile.files[0].type);

    if (isValidFileType) {
      try {
        const uploadFunction = onEdit ? storeEditProduct.uploadProductImageOnEdit : storeAddProduct.uploadProductImage;
        const store = onEdit ? storeEditProduct : storeAddProduct;

        const newId = calculateNextId(items.value);
        items.value.splice(-1, 0, { id: newId, content: 'upload-in-progress-template', image_url: '' });

        if (items.value.length > 9) {

          ['add-image-template', 'error-image-template'].forEach(templateType => {
            const templateIndex = findIndexByContent(templateType, items.value);
            if (templateIndex !== -1) {
              items.value.splice(templateIndex, 1);
            }
          });
          const response = await uploadFunction(selectedFile.files[0]);
          store.SET_IS_ON_UPLOAD_IMAGE(false)

          const progressBarTemplateIndex = findIndexByContent('upload-in-progress-template', items.value);

          if (progressBarTemplateIndex !== -1) {
            items.value[progressBarTemplateIndex] = { id: response.id, content: newId.toString(), image_url: response.image_url };
          }

        }
        else {
          const errorImageTemplateIndex = findIndexByContent('error-image-template', items.value);
          if (errorImageTemplateIndex !== -1) {
            items.value.splice(errorImageTemplateIndex, 1);
          }

          const response = await uploadFunction(selectedFile.files[0]);
          store.SET_IS_ON_UPLOAD_IMAGE(false)

          const addImageTemplateIndex = findIndexByContent('add-image-template', items.value);
          if (addImageTemplateIndex !== -1) {
            items.value.splice(addImageTemplateIndex, 1);
          }

          items.value.push({ id: newId, content: 'add-image-template', image_url: '' });

          const progressBarTemplateIndex = findIndexByContent('upload-in-progress-template', items.value);
          if (progressBarTemplateIndex !== -1) {
            items.value[progressBarTemplateIndex] = { id: response.id, content: newId.toString(), image_url: response.image_url };
          }
        }
      } catch (error) {
        const store = onEdit ? storeEditProduct : storeAddProduct;
        handleUploadError(items.value, store);
      }
    }
    else if (!isValidFileType) {
      handleInvalidFileType(items.value);
    }
  }
};


const handleUploadError = (itemsValue: Item[], store: any) => {
  store.SET_IS_ON_UPLOAD_IMAGE(false);

  const errorImageTemplateIndex = findIndexByContent('error-image-template', itemsValue);
  if (errorImageTemplateIndex === -1) {
    const newId = calculateNextId(itemsValue);
    itemsValue.splice(-1, 0, { id: newId, content: 'error-image-template', image_url: '' });
  }

  const addImageTemplateIndex = findIndexByContent('add-image-template', itemsValue);
  if (addImageTemplateIndex !== -1) {
    itemsValue.splice(addImageTemplateIndex, 1);
  }

  const progressBarTemplateIndex = findIndexByContent('upload-in-progress-template', itemsValue);
  if (progressBarTemplateIndex !== -1) {
    itemsValue.splice(progressBarTemplateIndex, 1);
  }
};

const handleInvalidFileType = (itemsValue: Item[]) => {
  const errorImageTemplateIndex = findIndexByContent('error-image-template', itemsValue);
  if (errorImageTemplateIndex === -1) {
    const newId = calculateNextId(itemsValue);
    itemsValue.splice(-1, 0, { id: newId, content: 'error-image-template', image_url: '' });
  }

  const addImageTemplateIndex = itemsValue.findIndex(item => item.content === 'add-image-template');
  if (addImageTemplateIndex !== -1) {
    itemsValue.splice(addImageTemplateIndex, 1);
  }
};

// function imageFileSelected(selectedFile:any){
//   imageFile.value = selectedFile;
// }

async function deleteImage(index: number, image_url: string) {
  const store = onEdit ? storeEditProduct : storeAddProduct;

  if (items.value[index].content !== 'add-image-template' && items.value[index].content !== 'error-image-template') {

    if (store === storeAddProduct) {
      storeAddProduct.productImages.splice(index);
      items.value.splice(index, 1);
    } else {

      const imageIndex = storeEditProduct.productItemById.productImage.findIndex(item => item.image_url === image_url);
      if (imageIndex !== -1) {
        storeEditProduct.productItemById.productImage.splice(imageIndex, 1);
        items.value.splice(index, 1);
      }
    }

  }
  if (items.value.length < 9 && !items.value.some(item => item.content === 'add-image-template') && !items.value.some(item => item.content === 'error-image-template')) {
    const newId = calculateNextId(items.value);
    items.value.push({ id: newId, content: 'add-image-template', image_url: '' });
  }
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


.image-container {
  display: grid;
  grid-template-columns: repeat(6, 1fr);
  grid-template-rows: repeat(2, 1fr);

  gap: 16px;
  height: 280px;
  width: 873px;

}

.image-container-move {
  transition: all 0.3s;
}

.thumbnail-item {
  grid-column: 1 / span 2;
  grid-row: 1 / span 2;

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
  position: absolute;
  bottom: 0;
  left: 0;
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

.add-image-container {
  
}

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