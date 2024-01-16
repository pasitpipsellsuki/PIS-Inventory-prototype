<template>
  <section>
    <p class="topic-text">รูปภาพสินค้า</p>
    <div class="main-container">
      <div name="fade" class="grid-image-container">
        <transition-group name="fade">
          <div v-for="(item, index) in items" :key="item.id_index + '-'" class="grid-image-item"
            :class="getImageContainerClass(item, index)"
            :draggable="item.content !== 'add-image-template' && item.content !== 'error-image-template'"
            :style="item.content === 'item-image-template' ? getBackgroundStyle(item) : {}"
            @dragstart="startDrag($event, item)" @drop="handleDrop($event, item)" @dragover.prevent @dragenter.prevent
            @mouseover="setHoveredItem(index)" @mouseleave="setHoveredItem(null)">

            <button class="edit-button" v-show="shouldShowButton(item, index)">
              <ssk-icon name="outline-pencil" color="#EC5E2A" size="xs" backgroundColor="#ffffff"></ssk-icon>
            </button>

            <button class="delete-button" v-show="shouldShowButton(item, index)"
              @click="deleteImage(index, (item.image_url ?? ''))">
              <ssk-icon name="outline-trash" color="#E11D48" size="xs" backgroundColor="#ffffff"></ssk-icon>
            </button>


            <div class="upload-image-item-container" v-if="item.content === 'add-image-template'">
              <div class="upload-image-text">
                รูปภาพ({{ numberOfItems }}/9)
              </div>

              <button class="upload-image-button" :class="{ 'upload-image-button-expanded': index === 0 }"
                @click="openFileDialog(index)">
                เพิ่มรูปภาพ
              </button>

            </div>

            <div class="re-upload-image-item-container" v-if="item.content === 'error-image-template'">
              <div>
                <ssk-icon name="outline-x-mark" class="x-mark-icon" @click="onCloseUploadImageAgainTemplate"></ssk-icon>
                <button class="re-upload-image-button" :class="{ 're-upload-image-button-expanded': index === 0 }"
                  @click="openFileDialogReUpload(index)">
                  อับโหลดใหม่
                </button>
              </div>
            </div>

            <div class="upload-in-progress-bar-percents-container" v-if="item.content === 'upload-in-progress-template'">
              <div class="upload-in-progress-bar-percents-container-child"
                :class="{ 'upload-in-progress-bar-percents-container-child-first-item': index === 0 }">
                <progress class="progress-bar" :class="{ 'progress-bar-first-item': index === 0 }"
                  :value="onEdit === true ? storeEditProduct.productImageStatusPercents[index] : storeAddProduct.productImageStatusPercents[index]"
                  max="100"></progress>
                <label for="progress-bar" class="label-progress-bar"
                  :class="{ 'label-progress-bar-first-item': index === 0 }">{{ onEdit === true
                    ? storeEditProduct.productImageStatusPercents[index] : storeAddProduct.productImageStatusPercents[index]
                  }}%</label>
              </div>
            </div>


          </div>

          <div v-if="items[0].content !== 'add-image-template' && items[0].content !== 'error-image-template'"
            class="thumbnail-banner" key="thumbnail-banner">
            ภาพปก
          </div>
        </transition-group>

        <div style="display: none">
          <input type="file" ref="fileInput" @change="handleFileUpload($event)" accept="image/*">
        </div>

        <div style="display: none">
          <input type="file" style="display: none" ref="fileInputUpload" @change="handleFileUpload($event)"
            accept="image/*">
        </div>
      </div>
    </div>
  </section>
</template>


<script setup lang="ts">
import { ref, computed, type Ref } from 'vue'
import { useAddProduct } from '@/stores/AddProduct/AddProductModule'
import { useEditProduct } from '@/stores/EditProduct/EditProductModule'
import type { Item } from '@/entity/Type/Product/ProductItem'
import { isConciseBody } from 'typescript';


const { imageItems, onEdit } = defineProps(['imageItems', 'onEdit']);

const storeAddProduct = useAddProduct()
const storeEditProduct = useEditProduct()

let dragSrcEl: Ref<HTMLElement | { dataset: { itemId: string } }> = ref({} as HTMLElement);
const fileInput = ref<HTMLInputElement | null>(null);
const fileInputReUpload = ref<HTMLInputElement | null>(null);

const items = ref<Item[]>(imageItems);
const itemIndexUpload = ref(0)
const itemIndexReUpload = ref(0)
const numberOfItems = computed(() => items.value.length - 1);
const hoveredItem = ref(null);
const setHoveredItem = (index: any) => {
  hoveredItem.value = index;
};

const openFileDialog = (index: number) => {
  if (fileInput.value) {
    fileInput.value.value = '';
    itemIndexUpload.value = index
    fileInput.value?.click();
  }
};

const openFileDialogReUpload = (index: number) => {
  if (fileInputReUpload.value) {
    fileInputReUpload.value.value = '';
    itemIndexReUpload.value = 0
    console.log('in if')
  }
  itemIndexReUpload.value = index
  fileInputReUpload.value?.click();
  console.log('out if')
};



const handleFileUpload = async ($event: any) => {
  const selectedFile = $event.target as HTMLInputElement;
  console.log(itemIndexUpload.value, 'itemIndexUpload itemIndexUpload')
  console.log(itemIndexReUpload.value, 'itemIndexReUpload itemIndexReUpload')

  if (selectedFile && selectedFile.files) {
    const isValidFileType = ['image/png', 'image/jpeg', 'image/jpg'].includes(selectedFile.files[0].type);
    if (isValidFileType) {
      try {

        const uploadFunctionModule = onEdit ? storeEditProduct.uploadProductImageOnEdit : storeAddProduct.uploadProductImage;
        const store = onEdit ? storeEditProduct : storeAddProduct;

        let newId = generateUniqueIdIndex(items.value);
        console.log(newId, 'newId')

        items.value.splice(-1, 0, { id_index: newId, id: 0, content: 'upload-in-progress-template', image_url: '' });

        if (items.value.length > 9) {

          ['add-image-template', 'error-image-template'].forEach(templateType => {
            const templateIndex = findIndexByContent(templateType, items.value);
            if (templateIndex !== -1) {
              items.value.splice(templateIndex, 1);
            }
          });
          const response = await uploadFunctionModule(selectedFile.files[0], itemIndexUpload.value);
          store.SET_IS_ON_UPLOAD_IMAGE(false)

          const progressBarTemplateIndex = findIndexByContent('upload-in-progress-template', items.value);

          if (progressBarTemplateIndex !== -1) {
            items.value[progressBarTemplateIndex] = { id_index: newId, id: response.id, content: 'item-image-template', image_url: response.image_url };
          }

        }
        else {
          // const errorImageTemplateIndex = findIndexByContent('error-image-template', items.value);
          // if (errorImageTemplateIndex !== -1) {
          //   items.value.splice(errorImageTemplateIndex, 1);
          // }

          try {
              const response = await uploadFunctionModule(selectedFile.files[0], itemIndexUpload.value);
              console.log(response, 'response');
              store.SET_IS_ON_UPLOAD_IMAGE(false);

              const addImageTemplateIndex = findIndexByContent('add-image-template', items.value);
              if (addImageTemplateIndex !== -1) {
                items.value.splice(addImageTemplateIndex, 1);
              }

              items.value.push({ id_index: newId + 1, id: 0, content: 'add-image-template', image_url: '' });

              // Execute this immediately after uploadFunctionModule completes
              const progressBarTemplateIndex = findIndexByIdIndex(newId, items.value);
              if (progressBarTemplateIndex !== -1) {
                items.value[progressBarTemplateIndex] = { id_index: newId, id: response.id, content: 'item-image-template', image_url: response.image_url };
              }
            } catch (error) {
              // Handle errors from uploadFunctionModule if needed
              console.error("Error during upload: ", error);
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
}

const handleFileReUpload = async ($event: any) => {
  const selectedFile = $event.target as HTMLInputElement;
  if (selectedFile && selectedFile.files) {
    const isValidFileType = ['image/png', 'image/jpeg', 'image/jpg'].includes(selectedFile.files[0].type);
    if (isValidFileType) {
      try {
        const uploadFunctionModule = onEdit ? storeEditProduct.uploadProductImageOnEdit : storeAddProduct.uploadProductImage;
        const store = onEdit ? storeEditProduct : storeAddProduct;

        const newId = calculateNextIdIndex(items.value);

        items.value[itemIndexReUpload.value] = { id_index: newId, id: 0, content: 'item-image-template', image_url: '' };

      } catch (error) {
        const store = onEdit ? storeEditProduct : storeAddProduct;
        handleUploadError(items.value, store);
      }
    }
    else if (!isValidFileType) {
      handleInvalidFileType(items.value);
    }
  }
}


const handleUploadError = (itemsValue: any, store: any) => {
  store.SET_IS_ON_UPLOAD_IMAGE(false);

  // const errorImageTemplateIndex = findIndexByContent('error-image-template', itemsValue);
  // if (errorImageTemplateIndex === -1) {
  //   const newId = calculateNextIdIndex(itemsValue);
  //   itemsValue.splice(-1, 0, { id_index: newId, id: newId, content: 'error-image-template', image_url: '' });
  // }
  const progressBarTemplateIndex = findIndexByContent('upload-in-progress-template', items.value);
  const newId = calculateNextIdIndex(items.value);
  if (progressBarTemplateIndex !== -1) {
    items.value[progressBarTemplateIndex] = { id_index: newId, id: 0, content: 'error-image-template', image_url: '' };
  }
  console.log('asdasdasdsadasdasdsadsadasddsa')

  const addImageTemplateIndex = findIndexByContent('add-image-template', itemsValue);
  if (addImageTemplateIndex !== -1) {
    itemsValue.splice(addImageTemplateIndex, 1);
  }

  // const progressBarTemplateIndex = findIndexByContent('upload-in-progress-template', itemsValue);
  // if (progressBarTemplateIndex !== -1) {
  //   itemsValue.splice(progressBarTemplateIndex, 1);
  // }


}

const handleInvalidFileType = (itemsValue: any) => {
  const errorImageTemplateIndex = findIndexByContent('error-image-template', itemsValue);
  if (errorImageTemplateIndex === -1) {
    const newId = calculateNextIdIndex(itemsValue);
    itemsValue.splice(-1, 0, { id_index: newId, id: '', content: 'error-image-template', image_url: '' });
  }

  const addImageTemplateIndex = itemsValue.findIndex((item: any) => item.content === 'add-image-template');
  if (addImageTemplateIndex !== -1) {
    itemsValue.splice(addImageTemplateIndex, 1);
  }
};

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
  if (items.value.length < 9 && !items.value.some(item => item.content === 'add-image-template') && !items.value.some((item: any) => item.content === 'error-image-template')) {
    const newId = calculateNextIdIndex(items.value);
    items.value.push({ id_index: newId, id: 0, content: 'add-image-template', image_url: '' });
  }
}

function startDrag(evt: any, item: any) {
  if (item.content === 'add-image-template' || item.content === 'error-image-template') {
    return;
  }

  dragSrcEl.value = evt.currentTarget;
  dragSrcEl.value.dataset.itemId = item.id_index.toString();

  evt.dataTransfer.dropEffect = 'move';
  evt.dataTransfer.effectAllowed = 'move';
  evt.dataTransfer.setData('text/html', evt.currentTarget.innerHTML);
}

function handleDrop(evt: DragEvent, item: any) {
  evt.preventDefault();
  evt.stopPropagation();
  if (item.content === 'add-image-template' || item.content === 'error-image-template') {
    return;
  }

  let target = evt.target as HTMLElement;
  target.dataset.itemId = item.id_index.toString();

  if (dragSrcEl && dragSrcEl.value !== target) {
    const dataHTML = evt.dataTransfer?.getData('text/html');

    if (dataHTML !== undefined) {
      let dragItemIndex = items.value.findIndex((item) => item.id_index.toString() === dragSrcEl.value?.dataset.itemId);
      let targetItemIndex = items.value.findIndex((item) => item.id_index.toString() === target.dataset.itemId);

      if (dragItemIndex !== -1 && targetItemIndex !== -1) {
        items.value.splice(dragItemIndex, 1, ...items.value.splice(targetItemIndex, 1, items.value[dragItemIndex]));
      }
    }
  }

  const filteredItems = items.value.filter((item: any) => item.image_url !== "");

  if (onEdit) {
    storeEditProduct.SET_PRODUCT_IMAGE_ARRAY(filteredItems)
  } else {
    storeAddProduct.SET_PRODUCT_IMAGE_ARRAY(filteredItems)
  }

  return false;
}

function getBackgroundStyle(item: any): any | undefined {
  return {
    position: 'relative',
    backgroundImage: `url('${item.image_url}')`,
    backgroundRepeat: 'no-repeat',
    backgroundSize: item.image_url ? '100% 100%' : '100% 100%',
    overflow: 'hidden',
    zIndex: 1,
  };
}

function getImageContainerClass(item: any, index: number) {
  return {
    'grid-thumbnail-item': index === 0,
    'gird-add-image-container': item.content === 'add-image-template',
    'gird-error-image-container-content': item.content === 'error-image-template',
    'upload-in-progress-content': item.content === 'upload-in-progress-template',
  }
}

function calculateNextIdIndex(array: Item[]): number {
  const filteredItems = array.filter(item => item.content === 'item-image-template');
  const maxIdIndex = filteredItems.length > 0 ? Math.max(...filteredItems.map(item => item.id_index)) : -1;
  console.log(maxIdIndex,'maxIdIndex')
  return maxIdIndex + 1;
}

function generateUniqueIdIndex(array: Item[]): number {
  const existingIdIndexes = new Set(array.map(item => item.id_index));
  let newIdIndex = 1;

  while (existingIdIndexes.has(newIdIndex)) {
    newIdIndex++;
  }

  return newIdIndex;
}

function findIndexByContent(content: string, array: Item[]): number {
  return array.findIndex((item: any) => item.content === content);
}

function findIndexByIdIndex(idIndex: number, array: Item[]): number {
  return array.findIndex((item: Item) => item.id_index === idIndex);
}

function shouldShowButton(element: any, index: number) {
  return index === hoveredItem.value &&
    element.content !== 'add-image-template' &&
    element.content !== 'error-image-template' &&
    element.content !== 'upload-in-progress-template';
}

function onCloseUploadImageAgainTemplate() {
  const errorImageTemplateIndex = findIndexByContent('error-image-template', items.value);
  if (errorImageTemplateIndex !== -1) {
    items.value.splice(errorImageTemplateIndex, 1);
  }

  const addImageTemplateIndex = findIndexByContent('add-image-template', items.value);
  if (addImageTemplateIndex === -1) {
    const newId = calculateNextIdIndex(items.value);
    items.value.push({ id_index: newId, id: 0, content: 'add-image-template', image_url: '' });
  }
}

</script>

<style scoped>
.topic-text {
  font-size: 24px;
  margin: 0;
}

.thumbnail-banner {
  display: flex;

  padding: 8px var(--space-16-x, 16px);
  border-radius: 4px 4px 4px 4px;
  background: var(--color-brand-secondary-6, #EC5E2A);
  justify-content: center;
  align-items: center;
  align-self: flex-end;
  gap: 8px;

  overflow: hidden;
  color: #FFF;
  font-family: DB HeaventRounded;
  font-size: 24px;
  font-style: normal;
  font-weight: 400;
  line-height: 100%;
  z-index: 1;

  position: absolute;
  width: 279.19px;
  height: 40px;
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
  overflow: hidden;

  width: 100%;
  height: 100%;

  min-height: 132px;
  min-width: 132px;

  display: flex;
  flex-direction: row;
  justify-content: center;
  align-items: center;
  gap: 8px;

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

.gird-error-image-container-content {
  border-radius: var(--radius-rounded-4-px, 4px);
  border: 1px solid var(--color-stroke-error, #E11D48);
  background-image: url('/UploadImage.png');
  background-repeat: no-repeat;
  background-size: cover;
}

.upload-image-item-container {
  width: 100%;
  height: 100%;

  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  gap: 8px;
}

.upload-image-text {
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

.upload-image-button-expanded {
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

.re-upload-image-item-container {
  width: 100%;
  height: 100%;

  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  gap: 8px;
}

.re-upload-image-button {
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

.re-upload-image-button-expanded {
  display: flex;
  justify-content: center;
  align-items: center;

  width: 109px;
  height: 40px;

  text-align: center;
  font-family: DB HeaventRounded;
  font-size: 24px;
  font-style: normal;
  font-weight: 400;
  line-height: 100%;
  color: #E11D48;

  border-radius: var(--radius-rounded-4-px, 4px);
  border: 1px solid var(--color-stroke-error, #E11D48);
  background: var(--color-bg-default, #FFF);

  cursor: pointer;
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
  justify-items: center;

  width: 32px;
  height: 32px;

  border-radius: var(--radius-rounded-8-px, 8px);
  border: 1px solid #EC5E2A;
  background-color: #FFF;

  cursor: pointer;

}

.delete-button {
  display: flex;
  padding: 8px;
  justify-content: center;
  align-items: center;
  justify-items: center;

  width: 32px;
  height: 32px;

  border-radius: var(--radius-rounded-8-px, 8px);
  border: 1px solid #E11D48;
  background-color: #FFF;

  cursor: pointer;
}

.on-hover-image-item {
  display: flex;
  width: 100%;
  height: 100%;

  align-items: center;
  justify-content: center;
}

.grid-image-item::before {
  content: '';
  position: absolute;
  top: 0;
  right: 0;
  bottom: 0;
  left: 0;
  background-color: rgba(0, 0, 0, 0.5);
  z-index: -1;
  opacity: 0;
  transition: transform 0.3s ease;

}

.grid-image-item:hover::before {
  opacity: 1;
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

.fade-enter-active,
.fade-leave-active {
  transition: none;
}

.fade-enter,
.fade-leave-to {
  transition: none;
}
</style>