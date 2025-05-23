<template>
  <section class="basic-info-container">
    <!-- Topic Info -->
    <div class="topic-info">
      <ssk-text size="lg" color="black.900" fontWeight="bold">{{ productBasicInfo.title }}</ssk-text>
      <div class="divider"></div>

    </div>

    <!-- Product Name -->
    <div class="width-100">
      <label class="font-size-24">{{ productBasicInfo.productName }}<span style="color: red;"> *</span></label><br>
      <input :class="{ 'text-input': true, 'text-input-danger': data.productNameIsError }" type="text"
        :placeholder="productBasicInfo.productNamePlaceHolder" v-model="data.productName" @input="setProductNameCount"
        @blur="handleOnblurProductName" :maxlength="data.productNameLength">
      <div class="flex-between">
        <div>
          <span v-if="data.productNameIsError" class="on-error-validation-text">{{
            productBasicInfo.errMsgProductNameEmpty }}</span>
        </div>
        <p class="character-count-text-area">
          ({{ data.productNameCount }}/{{ data.productNameLength }})</p>
      </div>

    </div>

    <!-- Product Description -->
    <div class="width-100">
      <label for="productDescription" class="font-size-24">{{ productBasicInfo.productDescription }} <span
          style="color: red;">*</span></label><br>
      <textarea :class="{ 'text-input-area': true, 'text-input-area-danger': data.productDescriptionIsError }"
        name="productDescription" id="productDescription" cols="30" rows="10"
        :placeholder="productBasicInfo.productDescriptionPlaceHolder" :maxlength="data.productDescriptionLength"
        v-model="data.productDescription" @input="setProductDescriptionCount"></textarea>
      <div class="flex-between">
        <div>
          <span v-if="data.productDescriptionIsError" class="on-error-validation-text">{{
            productBasicInfo.errMsgproductDescriptionEmpty }}</span>
        </div>
        <p class="character-count-text-area">
          ({{ data.productDescriptionCount }}/{{ data.productDescriptionLength }})</p>
      </div>
    </div>

    <!-- Product Category -->
    <div class="section-product-category">
      <div class="pr-18">
        <div class="section-info-input">
          <p class="topic-input-text">{{ productBasicInfo.productTag }}</p>
          <InputTag v-model="data.tag" :onEdit="false" :prodcut-variant-details-prop="[]" input-width="366"
            :input-place-holder="productBasicInfo.productTagPlaceHolder" @model-value="setTagProduct"
            @add-tag="setStatusHasInteractionInfo" @remove-tag="setStatusHasInteractionInfo"
            :single-delete-tag="false" />
        </div>

      </div>
      <div>
        <div class="section-info-input">
          <p class="topic-input-text">{{ productBasicInfo.productUnit }}</p>
          <input type="text" class="text-input" :placeholder="productBasicInfo.productUnitPlaceHolder"
            :maxlength="data.unitLength" v-model="data.unit" @input="setUnitCount" @blur="handleOnblurUnit">
          <p class="character-count-text-area">({{ data.unitCount }}/{{ data.unitLength }})</p>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue';
import { useAddProduct } from "@/stores/AddProduct/AddProductModule"
import { useEditProduct } from "@/stores/EditProduct/EditProductModule"
import InputTag from '@/components/basecomponents/InputTag.vue'

import productBasicInfo from '@/locales/product-basic-info.json'

const { productNameProp, productUnitProp, productTagsProp, productDescriptionProp, onEdit } = defineProps(['productNameProp', 'productUnitProp', 'productTagsProp', 'productDescriptionProp', 'onEdit']);
const store = useAddProduct();
const storeEdit = useEditProduct();
const basicInfoValidation = ref(false)
const isInteractBasicInfo = ref(false)

const data = ref({
  productName: !onEdit ? '' : productNameProp,
  productNameCount: 0,
  productNameLength: 120,
  productNameIsError: false,

  productDescription: !onEdit ? '' : productDescriptionProp,
  productDescriptionCount: 0,
  productDescriptionLength: 500,
  productDescriptionIsError: false,

  tag: !onEdit ? [] : productTagsProp,
  tagCount: 0,
  tagLength: 50,

  unit: !onEdit ? '' : productUnitProp,
  unitCount: 0,
  unitLength: 50,
})


onMounted(() => {
  initialize()
});

function initialize() {
  if (onEdit) {
    setProductNameCount()
    setProductDescriptionCount()
    setTagProduct(data.value.tag)
    setUnitCount()
  }
  resetsetStatusInteractionInfo()
}

const setProductNameCount = () => {
  setStatusHasInteractionInfo()

  if (data.value.productNameCount <= data.value.productNameLength) {
    if (onEdit) {
      storeEdit.SET_PRODUCT_NAME(data.value.productName)
    } else {
      store.SET_PRODUCT_NAME(data.value.productName)
    }
    data.value.productNameIsError = false
    data.value.productNameCount = data.value.productName.length
    isvalidateBasicInfoEmpty()
  }

  if (data.value.productNameCount === 0) {
    data.value.productNameIsError = true
    isvalidateBasicInfoEmpty()
  }
}

function handleOnblurProductName() {
  data.value.productName = data.value.productName.trim()
  data.value.productNameCount = data.value.productName.length

  const storeProduct = onEdit ? storeEdit : store
  storeProduct.SET_PRODUCT_NAME(data.value.productName)

  if (data.value.productNameCount === 0) {
    data.value.productNameIsError = true
    isvalidateBasicInfoEmpty()
  }
}

function handleOnblurUnit() {
  data.value.unit = data.value.unit.trim()
  data.value.unitCount = data.value.unit.length

  const storeProduct = onEdit ? storeEdit : store
  storeProduct.SET_PRODUCT_UNIT(data.value.unit)
}

const setProductDescriptionCount = () => {
  setStatusHasInteractionInfo()

  if (data.value.productDescriptionCount <= data.value.productDescriptionLength) {
    if (onEdit) {
      storeEdit.SET_PRODUCT_DESCRIPTION(data.value.productDescription)
    } else {
      store.SET_PRODUCT_DESCRIPTION(data.value.productDescription)
    }
    data.value.productDescriptionIsError = false
    data.value.productDescriptionCount = data.value.productDescription.length
    isvalidateBasicInfoEmpty()
  }

  if (data.value.productDescriptionCount === 0) {
    data.value.productDescriptionIsError = true
    isvalidateBasicInfoEmpty()
  }
}

const setTagProduct = (tags: string[]) => {
  if (tags.length > 0) {
    if (onEdit) {
      storeEdit.SET_PRODUCT_TAG(tags)
    } else {
      store.SET_PRODUCT_TAG(tags)
    }
  }
}

const setUnitCount = () => {
  setStatusHasInteractionInfo()
  if (data.value.unitCount <= data.value.unitLength) {
    if (onEdit) {
      storeEdit.SET_PRODUCT_UNIT(data.value.unit)
    } else {
      store.SET_PRODUCT_UNIT(data.value.unit)
    }
    data.value.unitCount = data.value.unit.length
  }
}

const isvalidateBasicInfoEmpty = () => {
  if (data.value.productName.length > 0 && data.value.productDescription.length > 0) {
    return true
  } else {
    return false
  }
}

function setStatusHasInteractionInfo() {
  isInteractBasicInfo.value = true
}

function resetsetStatusInteractionInfo() {
  isInteractBasicInfo.value = false
}

function hasEdited() {
  return isInteractBasicInfo.value
}

defineExpose({
  // return false if input are filled
  isvalidateBasicInfoEmpty,
  basicInfoValidation,
  hasEdited
}
)

</script>

<style scoped>
@import '../../assets/input.css';

.basic-info-container {
  display: flex;
  width: 1048px;
  height: 494px;
  padding: var(--space-24x, 24px) var(--space-32x, 32px);
  flex-direction: column;
  align-items: flex-start;
  border-radius: var(--radius-rounded-8px, 8px);
  border: 1px solid var(--color-stroke-default, #E5E7EB);
  background: var(--color-bg-default, #FFF);
}

.text-input-area {
  border: 1px #E5E7EB solid;
  border-radius: 8px;
  background: white;
  width: 100%;
  height: 147px;
  padding-left: 16px;
  padding-right: 16px;
  padding-top: 8px;
  padding-bottom: 8px;
  font-size: 24px;
  font-family: DB HeaventRounded;
  font-style: normal;
  font-weight: 400;
  line-height: 100%;
}

.text-input-area:focus {
  border-color: #1B8BF5;
  outline: none;
}

.text-input-area:hover {
  cursor: pointer;
}

.text-input-area::placeholder {
  font-size: 24px;
  color: #6B7280;
  visibility: visible;
}

.text-input-area-danger {
  border-color: #EF4444;
}

.text-input-area-danger:focus {
  border-color: #EF4444;
  outline: none;
}

.character-count-text-area {
  font-size: 18px;
  text-align: right;
  color: #6B7280;
  margin-top: 1px;
}

.topic-input-text {
  display: block;
  font-size: 24px;
}

.selection-product-cat {
  width: 385px;
  display: flex;
  padding: 8px var(--space-16-x, 16px);
  justify-content: space-between;
  border: 1px #E5E7EB solid;
  border-radius: 8px;
  background: white;
  font-size: 24px;
  font-family: DB HeaventRounded;
  font-style: normal;
  font-weight: 400;
  line-height: 100%;
}

.section-product-category {
  display: flex;
  flex-direction: row;
  justify-content: space-between;
}

.input-tag-component {
  position: absolute;
}

textarea {
  resize: none;
}

.on-error-validation-text {
  font-size: 18px;
}
</style>