<template>
  <div class="main-container">
    <div class="product-name">
      <p class="topic-input-text">ชื่อสินค้า <span style="color: red;">*</span> </p>
      <input class="text-input" :class="{
        'on-error-validation-border':
          productNameValidation.require ||
          productNameValidation.containsSymbols
      }" placeholder="กรอกชื่อสินค้า" v-model="productName" @input="validateProductName" @blur="validateProductName">
      <div class="helper-text">
        <div class="validation-text">
          <p v-if="productNameValidation.require">กรุณากรอกชื่อสินค้า</p>
          <p v-else-if="productNameValidation.containsSymbols">ชื่อสินค้าไม่รองรับสัญลักษณ์</p>
        </div>
        <p class="character-count" :class="{
          'on-error-validation-text':
            productNameValidation.require ||
            productNameValidation.containsSymbols
        }">({{ nameCharacterCount }}/120)
        </p>
      </div>
    </div>
    <div class="product-code">
      <div class="topic-input-text">
        <p>รหัสสินค้า <span style="color: red;">*</span></p>
        <div class="tooltip">
          <p class="tooltiptext" style="width: 320px;">รหัสสินค้าเป็นภาษาอังกฤษ, ตัวเลข และสัญลักษณ์ - , _ เท่านั้น</p>
          <ssk-icon name="outline-question-mark-circle" color="#6B7280"></ssk-icon>
        </div>
      </div>
      <input class="text-input" :class="{
        'on-error-validation-border':
          productCodeValidation.require ||
          productCodeValidation.identicalProductCode ||
          productCodeValidation.lengthLessThan2 ||
          productCodeValidation.lengthMoreThan30,
        'text-input-disabled': onEdit == true
      }" placeholder="F1233928402486948" v-model="productCode" @input="validateProductCode" @blur="validateProductCode"
        :disabled="onEdit == true ? true : false">
      <div class="helper-text" id="product-code-id">
        <div class="validation-text">
          <p v-if="productCodeValidation.require">กรุณากรอกรหัสสินค้า</p>
          <p v-else-if="productCodeValidation.lengthLessThan2">กรุณากรอกรหัสสินค้าอย่างน้อย 2 ตัวอักษร</p>
          <p v-else-if="productCodeValidation.lengthMoreThan30">รหัสสินค้ารองรับสูงสุด 30 ตัวอักษร</p>
          <p v-else-if="productCodeValidation.identicalProductCode">รหัสสินค้าซ้ำ</p>
        </div>
        <p class="character-count" :class="{
          'on-error-validation-text':
            productNameValidation.require ||
            productNameValidation.containsSymbols
        }">({{ productCodeCount }}/30)
        </p>
      </div>
    </div>
  </div>
  <div class="product-details">

    <div class="topic-input-text">
      <p>คำอธิบายสินค้า <span style="color: red;">*</span></p>
      <div class="tooltip">
        <p class="tooltiptext">รองรับภาษาไทยและภาษาอังกฤษ รองรับ Text, number, สัญลักษณ์</p>
        <ssk-icon name="outline-question-mark-circle" color="#6B7280"></ssk-icon>
      </div>
    </div>
    <textarea class="text-input-area" :class="{ 'on-error-validation-border': productDescriptionValidation.require }"
      placeholder="กรอกคำอธิบายสินค้า" v-model="productDescription" @input="validateProductDescription"
      @blur="validateProductDescription">
    </textarea>
    <div class="helper-text" id="product-description-id">
      <p v-show="productDescriptionValidation.require" class="validation-text">กรุณากรอกคำอธิบายสินค้า</p>
      <p class="character-count-text-area" :class="{ 'on-error-validation-text': productDescriptionValidation.require }">
        ({{ descriptionCharacterCount }}/500)</p>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted } from "vue"
import { useAddProduct } from "@/stores/AddProduct/AddProductModule"
import { generateRandomProductCodeString } from "../../utils/generateRandomProductCode"
import { isContainsSymbols, filteredProductName } from '../../utils/ValidationRules/Product/NameValidation'
import { filteredProductCode, isLengthLessThan2 } from '../../utils/ValidationRules/Product/CodeValidation'
import { filteredProductDescription } from '../../utils/ValidationRules/Product/DescriptionValidation'

const { productNameProp, productCodeProp, productDescriptionProp, onEdit } = defineProps(['productNameProp', 'productCodeProp', 'productDescriptionProp', 'onEdit']);

const store = useAddProduct();

const productName = ref(productNameProp == '' ? '' : productNameProp);
const productCode = ref(productCodeProp == '' ? generateRandomProductCodeString(16) : productCodeProp);
const productDescription = ref(productDescriptionProp == '' ? '' : productDescriptionProp);
const isProductCodeAvailable = ref(true);
const nameTimer = ref<number | any>(null);
const nameCharacterCount = ref(0);
const descriptionCharacterCount = ref(0);
const productCodeCount = ref(0);

function initialize() {
  if (onEdit) {
    setProductName()
    setProductDescription()
  }
  setProductCode()
}

onMounted(() => {
  initialize();
});

const productNameValidation = ref({
  require: false,
  lengthMoreThan120: false,
  containsSymbols: false,
});

const productCodeValidation = ref({
  require: false,
  lengthLessThan2: false,
  lengthMoreThan30: false,
  identicalProductCode: false,
});

const productDescriptionValidation = ref({
  require: false,
  lengthMoreThan1200: false,
});

let validationInfoState = ref({
  isProductNameValid: false,
  isProductCodeValid: false,
  isProductPriceValid: false,
  isProductDescriptionValid: false,
});

function validateProductName() {
  productName.value = filteredProductName(productName.value)
  updateProductName();

  const trimmedName = productName.value.trim();
  if (trimmedName === '') {
    productNameValidation.value.require = true;
    productNameValidation.value.containsSymbols = false;
    validationInfoState.value.isProductNameValid = false;
  } else if (isContainsSymbols(trimmedName)) {
    productNameValidation.value.require = false;
    productNameValidation.value.containsSymbols = true;
    validationInfoState.value.isProductNameValid = false;
  } else {
    productNameValidation.value.require = false;
    productNameValidation.value.containsSymbols = false;
    validationInfoState.value.isProductNameValid = true;
    return true
  }
  validationInfoState.value.isProductNameValid = false;
  return false
}

function validateProductCode() {
  productCode.value = filteredProductCode(productCode.value);
  updateProductCode();

  const trimmedName = productCode.value.trim();
  checkAvailableProductCode()

  if (trimmedName === '') {
    productCodeValidation.value.require = true;
    validationInfoState.value.isProductCodeValid = false;
  } else if (isLengthLessThan2(productCode.value)) {
    productCodeValidation.value.lengthLessThan2 = true;
    productCodeValidation.value.require = false;
    validationInfoState.value.isProductCodeValid = false;
  } else if (isProductCodeAvailable.value === false) {
    productCodeValidation.value.identicalProductCode = true;
    productCodeValidation.value.lengthMoreThan30 = false;
    productCodeValidation.value.lengthLessThan2 = false;
    productCodeValidation.value.require = false;
    validationInfoState.value.isProductCodeValid = false;
  }
  else {
    productCodeValidation.value.lengthMoreThan30 = false;
    productCodeValidation.value.lengthLessThan2 = false;
    productCodeValidation.value.require = false;
    productCodeValidation.value.identicalProductCode = false;
    validationInfoState.value.isProductCodeValid = true;
    return true
  }
  validationInfoState.value.isProductCodeValid = false;
  return false
}

function validateProductDescription() {
  productDescription.value = filteredProductDescription(productDescription.value)
  updateProductDescription();

  if (productDescription.value.trim() === '') {
    productDescriptionValidation.value.require = true;
    validationInfoState.value.isProductDescriptionValid = false;
  } else {
    productDescriptionValidation.value.require = false;
    validationInfoState.value.isProductDescriptionValid = true;
    return true
  }
  validationInfoState.value.isProductDescriptionValid = false
  return false
}

const updateProductName = () => {
  store.SET_PRODUCT_NAME(productName.value)
  nameCharacterCount.value = productName.value.length
}

const updateProductCode = () => {
  store.SET_PRODUCT_CODE(productCode.value)
  productCodeCount.value = productCode.value.length
}

const updateProductDescription = () => {
  store.SET_PRODUCT_DESCRIPTION(productDescription.value)
  descriptionCharacterCount.value = productDescription.value.length
}

function setProductCode() {
  store.SET_PRODUCT_CODE(productCode.value)
  productCodeCount.value = productCode.value.length
  validateProductCode()
}

function setProductName() {
  store.SET_PRODUCT_NAME(productName.value)
  nameCharacterCount.value = productName.value.length
  validateProductName()
}

function setProductDescription() {
  store.SET_PRODUCT_NAME(productDescription.value)
  nameCharacterCount.value = productDescription.value.length
  validateProductDescription()
}

function checkAvailableProductCode() {
  if (nameTimer.value !== null) {
    clearTimeout(nameTimer.value);
  }
  nameTimer.value = setTimeout(async () => {
    try {
      const result = await store.checkAvailableProductCode(productCode.value);


      if (onEdit) {
        if (result.code === productCode.value) {
          isProductCodeAvailable.value = true;
        }
      }

      if (result.code) {
        isProductCodeAvailable.value = false;
      }
    } catch (e: any) {
      isProductCodeAvailable.value = true;
      throw new Error('Error: ' + e.message);
    }
  }, 200);
}

defineExpose({
  validateProductName,
  validateProductCode,
  validateProductDescription,
  updateProductName,
  validationInfoState,
})

</script>

<style scoped>
@import '../../assets/input.css';

.main-container {
  display: flex;
  flex-direction: row;
  justify-content: space-between;

}

.product-details {
  flex-direction: column;
  margin-top: 24px;
}

.character-count {
  font-size: 18px;
  text-align: right;
  color: #6B7280;
  width: 448px;
  margin-top: 1px;

}

.character-count-text-area {
  font-size: 18px;
  text-align: right;
  color: #6B7280;
  width: 920px;
  margin-top: 1px;
}

.validation-text {
  font-size: 18px;
  width: 448px;
  color: #E11D48;
}

.on-error-validation-text {
  color: #E11D48;
}

.on-error-validation-border {
  border-color: #E11D48;
}

.tooltip {
  height: 28.67px;
  font-size: 18px;
  position: relative;
  display: inline-block;
}

.tooltiptext {
  position: relative;
  display: inline-block;
}

.tooltip .tooltiptext {
  visibility: hidden;
  width: 345px;
  height: 26px;
  background-color: #1F2937;
  color: #fff;
  text-align: center;
  display: flex;
  padding: 3px 8px;
  border-radius: 6px;
  align-items: flex-start;
  /* Position the tooltip text - see examples below! */
  position: absolute;
  z-index: 1;
  bottom: 100%;
  left: 50%;
}

.tooltip:hover .tooltiptext {
  visibility: visible;
}

#product-code-id {
  justify-content: start;
}

#product-description-id {
  width: 920px;
}
</style>
