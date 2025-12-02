<template>
  <div class="assets-container">

    <div class="">
      <ssk-text size="lg" color="black.900" fontWeight="bold">ภาพและไฟล์</ssk-text>
      <p class="description-text">สามารถอัปโหลดไฟล์ใดก็ได้ที่เกี่ยวข้องกับสินค้านี้ เช่น รูปภาพ เอกสาร คู่มือการใช้งาน
      </p>
      <div class="divider"></div>
      <div class="main-container">
        <div class="topic-section">
          <p class="topic-text">รูปภาพสินค้า</p>
        </div>

        <div name="fade" class="grid-image-container">
          <transition-group name="fade">
            <div v-for="(item, index) in items" :key="item.id_index + '-'" class="grid-image-item"
              :class="getImageContainerClass(item, index)"
              :draggable="item.content !== 'add-image-template' && item.content !== 'error-image-template'"
              :style="item.content === 'item-image-template' ? getBackgroundStyle(item) : {}"
              @dragstart="startDrag($event, item)" @drop="handleDrop($event, item)" @dragover.prevent @dragenter.prevent
              @mouseover="setHoveredItem(index)" @mouseleave="setHoveredItem(null)">

              <button class="delete-button" v-show="shouldShowButton(item, index)"
                @click="deleteImage(index, (item.id ?? ''))">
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
                  <ssk-icon name="outline-x-mark" class="x-mark-icon"
                    @click="onCloseReUploadImageTemplate(item.id_index)"></ssk-icon>
                  <button class="re-upload-image-button" :class="{ 're-upload-image-button-expanded': index === 0 }"
                    @click="openFileDialogReUpload(index)">
                    <ssk-icon name="outline-exclamation-circle" class="exclamation-icon"></ssk-icon>
                    อัปโหลดใหม่
                  </button>
                </div>
              </div>

              <div class="upload-in-progress-bar-percents-container"
                v-if="item.content === 'upload-in-progress-template'">
                <div class="upload-in-progress-bar-percents-container-child"
                  :class="{ 'upload-in-progress-bar-percents-container-child-first-item': index === 0 }">
                  <progress class="progress-bar" :class="{ 'progress-bar-first-item': index === 0 }"
                    :value="onEdit === true ? storeEditProduct.productImageStatusPercents[index] : storeAddProduct.productImageStatusPercents[index]"
                    max="100"></progress>
                  <label for="progress-bar" class="label-progress-bar"
                    :class="{ 'label-progress-bar-first-item': index === 0 }">{{ onEdit === true
                      ? storeEditProduct.productImageStatusPercents[index] :
                      storeAddProduct.productImageStatusPercents[index]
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
            <input type="file" ref="fileInput" @change="handleFileUpload($event, false)" accept="image/*">
          </div>

          <div style="display: none">
            <input type="file" style="display: none" ref="fileInputReUpload" @change="handleFileUpload($event, true)"
              accept="image/*">
          </div>
        </div>
      </div>
    </div>

  </div>
</template>


<script setup lang="ts">
import { ref, computed, type Ref, watch, onMounted } from 'vue'
import { useAddProduct } from '@/stores/AddProduct/AddProductModule'
import { useEditProduct } from '@/stores/EditProduct/EditProductModule'
import { useVariantImages } from '@/composable/updateProductVariantImage'
import type { ImageItem } from '@/entity/Type/Product/ProductItem'
import type { ProductImage } from '@/entity/Type/Product/ProductImage'

import { findIndexByKey } from '@/utils/common'
import { defaultTemplateAddImage } from '@/utils/defaultValue'
import { generateRandomNumberInRange } from '@/utils/ProductAssets/generateRandomThreeDigitNumber'
import { useIframe } from '@/stores/Iframe/Iframe'
import { mapFilePathToFullURL } from '@/utils/mappedFilePath'

const { imageItems, onEdit } = defineProps(['imageItems', 'onEdit']);
const emit = defineEmits(['onDeleteImage']);

type AddProductStore = ReturnType<typeof useAddProduct>;
type EditProductStore = ReturnType<typeof useEditProduct>;
const storeAddProduct: AddProductStore = useAddProduct()
const storeEditProduct: EditProductStore = useEditProduct()

let dragSrcEl: Ref<HTMLElement | { dataset: { itemId: string } }> = ref({} as HTMLElement);
const fileInput = ref<HTMLInputElement | null>(null);
const fileInputReUpload = ref<HTMLInputElement | null>(null);

const items = ref<ImageItem[]>(imageItems);
let itemIndexUpload = ref(0)
let itemIndexReUpload = ref(0)
const numberOfItems = computed(() => items.value.length);
const hoveredItem = ref<number | null>(null);
const isInteractAssets = ref(false)
const storeIframe = useIframe();

const { updateVariantImages } = useVariantImages();

onMounted(() => {
  resetAssets()
  setThumbnailImageId()
})

const setHoveredItem = (index: number | null) => {
  hoveredItem.value = index;
};

const openFileDialog = (index: number) => {
  if (fileInput.value) {
    fileInput.value.value = '';
    itemIndexUpload.value = 0
    itemIndexUpload.value = index
    fileInput.value?.click();
  }
};

const openFileDialogReUpload = (index: number) => {
  if (fileInputReUpload.value) {
    fileInputReUpload.value.value = '';
    itemIndexReUpload.value = 0
    itemIndexReUpload.value = index
    fileInputReUpload.value?.click();
  }
};

// async function handleFileUpload($event: Event, isReUpload: boolean) {
//   const selectedFile = $event.target as HTMLInputElement;

//   if (selectedFile && selectedFile.files) {
//     if (!validateSelectedFile(selectedFile)) {
//       handleInvalidFileType(items.value);
//       setThumbnailImageId()
//       validateProductImages()
//       return;
//     }

//     const uploadFunctionModule = onEdit ? storeEditProduct.uploadProductImageOnEdit : storeAddProduct.uploadProductImage;
//     const indexOnUpload = isReUpload ? itemIndexReUpload.value : itemIndexUpload.value;
//     const store = onEdit ? storeEditProduct : storeAddProduct;
//     let newId = generateUniqueIdIndex(items.value);

//     addUploadProgressTemplate(items, newId, isReUpload, itemIndexReUpload);
//     try {
//       const response = await uploadFunctionModule(selectedFile.files[0], storeIframe.refId, indexOnUpload);
//       handleUploadSuccess(store, newId, response);
//     } catch (error) {
//       handleUploadError(store, newId);
//     }

//     setThumbnailImageId()
//     validateProductImages()
//   }
//   setStatusHasInteractAssets()
// }

async function handleFileUpload($event: Event, isReUpload: boolean) {
  console.log("[FILE UPLOAD] ---------------- START ----------------");

  const selectedFile = $event.target as HTMLInputElement;
  console.log("[FILE UPLOAD] selectedFile =", selectedFile);

  if (selectedFile && selectedFile.files) {
    console.log("[FILE UPLOAD] Files detected =", selectedFile.files);

    // Validate file
    console.log("[FILE UPLOAD] Step 1: Validate selected file");
    if (!validateSelectedFile(selectedFile)) {
      console.warn("[FILE UPLOAD] ❌ Invalid file type");
      handleInvalidFileType(items.value);

      console.log("[FILE UPLOAD] Reset thumbnail & validate images");
      setThumbnailImageId();
      validateProductImages();
      return;
    }
    console.log("[FILE UPLOAD] ✅ File validated OK");

    // Determine which store function to use
    const uploadFunctionModule = onEdit
      ? storeEditProduct.uploadProductImageOnEdit
      : storeAddProduct.uploadProductImage;
    console.log("[FILE UPLOAD] uploadFunctionModule =", uploadFunctionModule.name);

    const indexOnUpload = isReUpload ? itemIndexReUpload.value : itemIndexUpload.value;
    console.log("[FILE UPLOAD] indexOnUpload =", indexOnUpload);

    const store = onEdit ? storeEditProduct : storeAddProduct;
    console.log("[FILE UPLOAD] store =", onEdit ? "EDIT MODE" : "CREATE MODE");

    // Generate temp ID
    let newId = generateUniqueIdIndex(items.value);
    console.log("[FILE UPLOAD] new generated temp id =", newId);

    // Add upload template
    console.log("[FILE UPLOAD] Step 2: Add upload progress template");
    addUploadProgressTemplate(items, newId, isReUpload, itemIndexReUpload);
    console.log("[FILE UPLOAD] Upload template added");

    // Upload file
    try {
      console.log("[FILE UPLOAD] Step 3: Uploading file...");

      console.log("[FILE UPLOAD] Upload params:", {
        file: selectedFile.files[0],
        refId: storeIframe.refId,
        indexOnUpload,
      });

      const response = await uploadFunctionModule(
        selectedFile.files[0],
        storeIframe.refId,
        indexOnUpload
      );

      const { data } = response;
      console.log("[FILE UPLOAD] ✅ UPLOAD SUCCESS 1:", data);

      console.log("[FILE UPLOAD] ✅ UPLOAD SUCCESS 2:", response);

      // Handle success
      console.log("[FILE UPLOAD] Step 4: Handle upload success");
      handleUploadSuccess(store, newId, data);

    } catch (error) {
      console.error("[FILE UPLOAD] ❌ UPLOAD FAILED:", error);

      console.log("[FILE UPLOAD] Step 4: Handle upload error");
      handleUploadError(store, newId);
    }

    // Set thumbnail & validate
    console.log("[FILE UPLOAD] Step 5: Updating thumbnail & validation");
    setThumbnailImageId();
    validateProductImages();
  }

  console.log("[FILE UPLOAD] Step 6: Set interaction status");
  setStatusHasInteractAssets();

  console.log("[FILE UPLOAD] ---------------- END ----------------");
}


function removeTemplateByContent(content: string, items: ImageItem[]) {
  const templateIndex = findIndexByKey(items, "content", content)

  if (templateIndex !== -1) {
    items.splice(templateIndex, 1);
  }
}

// function updateProgressBarTemplateToImageRespone(newId: number, response: any, items: ImageItem[]) {
//   const progressBarTemplateIndex = findIndexByKey(items, "id_index", newId)

//   if (progressBarTemplateIndex !== -1) {
//     items[progressBarTemplateIndex] = {
//       id_index: newId,
//       id: response.fileRecordId.toString(),
//       content: 'item-image-template',
//       image_url: `${response.fileAccessURL}`,
//     };
//   }
// }

function updateProgressBarTemplateToImageRespone(newId: number, response: any, items: ImageItem[]) {
  console.log("[DEBUG] updateProgressBarTemplateToImageRespone response =", response);

  const progressBarTemplateIndex = findIndexByKey(items, "id_index", newId);

  if (progressBarTemplateIndex !== -1) {
    items[progressBarTemplateIndex] = {
      id_index: newId,
      id: response.fileRecordId.toString(),
      content: 'item-image-template',
      rawPath: response.filePathURL,
      image_url: mapFilePathToFullURL(response.filePathURL),
    };
    console.log("[DEBUG] New item data =", items[progressBarTemplateIndex]);
  } else {
    console.warn("[DEBUG] progressBarTemplateIndex not found for newId =", newId);
  }
}


function addUploadProgressTemplate(
  items: Ref<any[]>,
  newId: number,
  isReUpload: boolean,
  itemIndexReUpload: Ref<number>
) {
  const uploadTemplate = {
    id_index: newId,
    id: '',
    content: 'upload-in-progress-template',
    image_url: '',
  };

  if (isReUpload) {
    items.value[itemIndexReUpload.value] = uploadTemplate;
  } else {
    items.value.splice(-1, 0, uploadTemplate);
    if (items.value.length >= 9) {
      removeTemplateByContent('add-image-template', items.value);
    }
  }
}

function validateSelectedFile(selectedFile: HTMLInputElement | null): boolean {
  if (!selectedFile || !selectedFile.files || selectedFile.files.length === 0) {
    return false;
  }
  const allowedTypes = ['image/png', 'image/jpeg', 'image/jpg'].includes(selectedFile.files[0].type);
  if (!allowedTypes) {
    return false;
  }
  return true;
}

// function getFilterImage(): ProductImage[] {
//   return items.value.filter(image => image.id != "").map(image => ({
//     id: image.id,
//     image_url: (image.rawPath || image.image_url) as string
//   }))
// }

// function setImageToStore() {
//   const filterImage = getFilterImage()
//   if (onEdit) {
//     storeEditProduct.SET_PRODUCT_IMAGE_ON_EDIT(filterImage)
//     storeEditProduct.SET_PRODUCT_IMAGE(filterImage)
//     return
//   }

//   storeAddProduct.SET_PRODUCT_IMAGE(filterImage)
// }

function getFilterImage(): ProductImage[] {
  const filtered = items.value
    .filter(image => image.id != "")
    .map(image => ({
      id: image.id,
      image_url: (image.rawPath || image.image_url) as string
    }));

  console.log("[getFilterImage] items.value =", items.value);
  console.log("[getFilterImage] filtered =", filtered);

  return filtered;
}

function setImageToStore() {
  const filterImage = getFilterImage();

  console.log("[setImageToStore] filterImage =", filterImage);

  if (onEdit) {
    console.log("[setImageToStore] EDIT MODE: updating storeEditProduct");
    storeEditProduct.SET_PRODUCT_IMAGE_ON_EDIT(filterImage);
    storeEditProduct.SET_PRODUCT_IMAGE(filterImage);
    return;
  }

  console.log("[setImageToStore] ADD MODE: updating storeAddProduct");
  storeAddProduct.SET_PRODUCT_IMAGE(filterImage);
}


// function handleUploadSuccess(store: AddProductStore | EditProductStore, newId: number, response: any) {
//   removeTemplateByContent('add-image-template', items.value);
//   store.SET_IS_ON_UPLOAD_IMAGE(false);
//   if (items.value.length < 9) {
//     items.value.push({ ...defaultTemplateAddImage });
//   }
//   updateProgressBarTemplateToImageRespone(newId, {
//     fileRecordId: response.fileRecordId,
//     fileAccessURL: response.fileAccessURL
//   }, items.value);
//   setImageToStore()
// }

function handleUploadSuccess(store: AddProductStore | EditProductStore, newId: number, response: any) {
  console.log("[SUCCESS] ---------------- handleUploadSuccess START ----------------");

  console.log("[SUCCESS] newId =", newId);
  console.log("[SUCCESS] response =", response);

  console.log("[SUCCESS] Step 1: removeTemplateByContent");
  removeTemplateByContent('add-image-template', items.value);

  console.log("[SUCCESS] Step 2: SET_IS_ON_UPLOAD_IMAGE = false");
  store.SET_IS_ON_UPLOAD_IMAGE(false);

  console.log("[SUCCESS] Step 3: items length =", items.value.length);
  if (items.value.length < 9) {
    console.log("[SUCCESS] Step 3.1: add defaultTemplateAddImage");
    items.value.push({ ...defaultTemplateAddImage });
  }

  console.log("[SUCCESS] Step 4: Prepare update template params");
  const { fileRecordId, filePathURL } = response;
  console.log("[SUCCESS] fileRecordId =", fileRecordId);
  console.log("[SUCCESS] filePathURL =", filePathURL);

  console.log("[SUCCESS] Step 4: updateProgressBarTemplateToImageRespone");
  updateProgressBarTemplateToImageRespone(newId, {
    fileRecordId,
    filePathURL
  }, items.value);

  console.log("[SUCCESS] Step 5: setImageToStore()");
  setImageToStore();

  console.log("[SUCCESS] ---------------- handleUploadSuccess END ----------------");
}


const handleUploadError = (store: AddProductStore | EditProductStore, itemIndexUpload: number) => {
  removeTemplateByContent('add-image-template', items.value);
  store.SET_IS_ON_UPLOAD_IMAGE(false);
  if (items.value.length < 9) {
    const progressBarTemplateIndex = findIndexByKey(items.value, "id_index", itemIndexUpload)
    if (progressBarTemplateIndex !== -1) {
      items.value[progressBarTemplateIndex] = { id_index: itemIndexUpload, id: '', content: 'error-image-template', image_url: '', rawPath: '' };
    }
    items.value.push({ ...defaultTemplateAddImage });
  } else {
    const progressBarTemplateIndex = findIndexByKey(items.value, "id_index", itemIndexUpload)
    if (progressBarTemplateIndex !== -1) {
      items.value[progressBarTemplateIndex] = { id_index: itemIndexUpload, id: '', content: 'error-image-template', image_url: '', rawPath: '' };
    }
    const addImageTemplateIndex = findIndexByKey(items.value, "content", "add-image-template")
    if (addImageTemplateIndex != -1) {
      items.value.splice(addImageTemplateIndex, 1);
    }
  }
}

const handleInvalidFileType = (itemsValue: ImageItem[]) => {
  if (itemsValue.length < 9) {
    const newId = generateUniqueIdIndex(itemsValue);
    itemsValue.splice(-1, 0, { id_index: newId, id: '', content: 'error-image-template', image_url: '', rawPath: '' });
  }
  else {
    const addImageTemplateIndex = findIndexByKey(items.value, "content", "add-image-template")
    if (addImageTemplateIndex != -1) {
      itemsValue.splice(addImageTemplateIndex, 1);
    }
    const newId = generateUniqueIdIndex(itemsValue);
    if (addImageTemplateIndex != -1) {
      itemsValue.splice(addImageTemplateIndex, 0, { id_index: newId, id: '', content: 'error-image-template', image_url: '', rawPath: '' });
    }
  }
};

async function deleteImage(index: number, imageId: string) {
  const store = onEdit ? storeEditProduct : storeAddProduct;
  let imageIndex;
  if (onEdit) {
    imageIndex = storeEditProduct.productItemById.productImage.findIndex(item => item.id === imageId);
  } else {
    storeAddProduct.productImages = storeAddProduct.productImages.filter(item => item.id !== imageId);
  }
  if (imageIndex === -1) {
    return;
  }
  if (items.value[index].content !== 'add-image-template' && items.value[index].content !== 'error-image-template') {
    if (store === storeAddProduct) {
      storeAddProduct.productImages = storeAddProduct.productImages.filter(item => item.id !== imageId);
      items.value = items.value.filter(item => item.id !== imageId);
    }
    else {
      storeEditProduct.productItemById.productImage = storeEditProduct.productItemById.productImage.filter(item => item.id !== imageId);
      items.value = items.value.filter(item => item.id !== imageId);
      emit('onDeleteImage', imageId)
    }
  }

  if (items.value.length < 9 && !items.value.some(item => item.content === 'add-image-template')) {
    const newId = generateUniqueIdIndex(items.value);
    items.value.push({ id_index: newId, id: '', content: 'add-image-template', image_url: '', rawPath: '' });
  }

  updateVariantImagesOnDeleteImage(imageId)
  updateVariantImagesOnSwapImage()
  setImageToStore()
  setThumbnailImageId()
  validateProductImages()
  setStatusHasInteractAssets()
}

function startDrag(evt: DragEvent, item: ImageItem) {
  if (item.content === 'add-image-template' || item.content === 'error-image-template' || item.content === 'upload-in-progress-template') {
    return;
  }


  const target = evt.currentTarget as HTMLElement;
  dragSrcEl.value = target;
  dragSrcEl.value.dataset.itemId = item.id_index.toString();

  if (evt.dataTransfer) {
    evt.dataTransfer.dropEffect = 'move';
    evt.dataTransfer.effectAllowed = 'move';
    evt.dataTransfer.setData('text/html', target.innerHTML);
  }
}

function handleDrop(evt: DragEvent, item: ImageItem) {
  evt.preventDefault();
  evt.stopPropagation();
  if (item.content === 'add-image-template' || item.content === 'error-image-template' || item.content === 'upload-in-progress-template') {
    return;
  }

  let target = evt.target as HTMLElement;
  target.dataset.itemId = item.id_index.toString();
  target.dataset.itemImageId = item.id.toString();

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

  updateVariantImagesOnSwapImage()
  setStatusHasInteractAssets()
  setThumbnailImageId()
  validateProductImages()
  return false;
}

function updateVariantImagesOnSwapImage() {
  const storeVarinat = onEdit ? storeEditProduct.productVariant : storeAddProduct.productVariant
  const imageId = items.value[0].id
  updateVariantImages(storeVarinat, imageId);
}

function updateVariantImagesOnDeleteImage(imageId: string) {
  const storeVarinat = onEdit ? storeEditProduct.productVariant : storeAddProduct.productVariant

  updateVariantImages(storeVarinat, imageId);
}

function getBackgroundStyle(item: ImageItem): Record<string, string> {
  const path = item.image_url || ''; // ใช้ empty string ถ้า undefined

  return {
    position: 'relative',
    backgroundImage: path ? `url('${mapFilePathToFullURL(path)}')` : 'none',
    backgroundRepeat: 'no-repeat',
    backgroundSize: path ? '100% 100%' : 'auto',
    overflow: 'hidden',
    zIndex: '1',
  };
}


function getImageContainerClass(item: ImageItem, index: number) {
  return {
    'grid-thumbnail-item': index === 0,
    'gird-add-image-container': item.content === 'add-image-template',
    'gird-error-image-container-content': item.content === 'error-image-template',
    'upload-in-progress-content': item.content === 'upload-in-progress-template',
  }
}

function calculateNextIdIndex(array: ImageItem[]): number {
  const filteredItems = array.filter(item => item.content === 'item-image-template');
  const maxIdIndex = filteredItems.length > 0 ? Math.max(...filteredItems.map(item => item.id_index)) : -1;
  return maxIdIndex + 1;
}

function generateUniqueIdIndex(array: ImageItem[]): number {
  const existingIdIndexes = new Set(array.map(item => item.id_index));
  let newIdIndex = generateRandomNumberInRange(900, 100);

  while (existingIdIndexes.has(newIdIndex)) {
    newIdIndex = generateRandomNumberInRange(900, 100);
  }

  return newIdIndex;
}

function shouldShowButton(element: ImageItem, index: number) {
  return index === hoveredItem.value &&
    element.content !== 'add-image-template' &&
    element.content !== 'error-image-template' &&
    element.content !== 'upload-in-progress-template';
}

function onCloseReUploadImageTemplate(idIndex: number) {
  const errorImageTemplateIndex = findIndexByKey(items.value, "id_index", idIndex)
  if (errorImageTemplateIndex !== -1) {
    items.value.splice(errorImageTemplateIndex, 1);
  }
  const addImageTemplateIndex = findIndexByKey(items.value, "content", "add-image-template")
  if (addImageTemplateIndex === -1) {
    const newId = calculateNextIdIndex(items.value);
    items.value.push({ id_index: newId, id: '', content: 'add-image-template', image_url: '', rawPath: '' });
  }
  setThumbnailImageId()
  updateVariantImagesOnSwapImage()
  validateProductImages()
}

let productImagesValidation = ref({
  isErrorTemplateExist: false,
  isOnUploadProgressTemplateExist: false,
});

function validateProductImages() {
  productImagesValidation.value.isErrorTemplateExist = false;
  productImagesValidation.value.isOnUploadProgressTemplateExist = false;
  for (const item of items.value) {
    if (item.content === 'error-image-template') {
      productImagesValidation.value.isErrorTemplateExist = true;
    } else if (item.content === 'upload-in-progress-template') {
      productImagesValidation.value.isOnUploadProgressTemplateExist = true;
    }
  }
}

function setThumbnailImageId() {
  if (onEdit) {
    storeEditProduct.SET_THUMBNAILIMAGEID(items.value[0].id)
  } else {
    storeAddProduct.SET_THUMBNAILIMAGEID(items.value[0].id)
  }
}

watch(items.value, () => {
  validateProductImages()
  setThumbnailImageId()
}, { deep: true });

function setStatusHasInteractAssets() {
  isInteractAssets.value = true;
}

function resetAssets() {
  isInteractAssets.value = false
}

function hasEdited() {
  return isInteractAssets.value
}

defineExpose({
  productImagesValidation,
  hasEdited
})
</script>

<style scoped>
@import '../../assets/input.css';

.assets-container {
  display: flex;
  width: 1048px;
  height: 540px;
  padding: var(--space-24x, 24px) var(--space-32x, 32px);
  flex-direction: column;
  align-items: center;


  border-radius: var(--radius-rounded-8px, 8px);
  border: 1px solid var(--color-stroke-default, #E5E7EB);
  background: var(--color-bg-default, #FFF);
}

.topic-text {
  font-size: 24px;
  margin: 0;
}

.description-text {
  color: var(--color-text-secondary, #6B7280);

  /* DB HeaventRounded/Base/24px - Regular */
  font-family: "DB HeaventRounded";
  font-size: 24px;
  font-style: normal;
  font-weight: 400;
  line-height: 100%;
  margin-top: 8px;

  align-self: self-start;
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
  width: 296px;
  height: 40px;
}

.main-container {


  width: 984px;
  height: 392px;
  padding: 0px 24px 24px 24px;
  flex-direction: column;
  align-items: center;
  gap: var(--space-24x, 24px);
  align-self: stretch;

  border-radius: var(--radius-rounded-4px, 4px);
  border: var(--Measurement-0, 1px) solid var(--color-stroke-divider, #E5E7EB);
  background: var(--color-bg-default-darker, #F9FAFB);

}

.grid-image-container {
  display: grid;
  grid-template-columns: repeat(6, 1fr);
  grid-template-rows: repeat(2, 1fr);

  gap: var(--space-16x, 16px);
  height: 296px;
  width: 934px;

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

  min-height: 140px;
  min-width: 140px;

  display: flex;
  flex-direction: row;
  justify-content: center;
  align-items: center;
  gap: 16px;

  transition: transform 0.3s ease;

  display: flex;

}

.grid-thumbnail-item {
  grid-column: 1 / span 2;
  grid-row: 1 / span 2;

  width: 296px;
  height: 296px;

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

  width: 122px;
  height: 34px;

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

  width: 132px;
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

.exclamation-icon {
  width: 24px;
  height: 24px;
  color: #E11D48;
  margin-right: 7px;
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

.topic-section {
  align-self: self-start;
  padding-bottom: 24px;
  padding-top: 24px;
}
</style>