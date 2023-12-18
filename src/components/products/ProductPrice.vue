<template>
  <section>
    <div>
      <p class="topic-input-text">ราคาสินค้า <span style="color: red;">*</span></p>
      <input class="text-input" :class="{
        'on-error-validation-border':
          productPriceValidation.require ||
          productPriceValidation.invalidNumberFormat ||
          productPriceValidation.lengthMoreThan10
      }" placeholder="กรอกราคาสินค้า" v-model="productPrice" @input="validateProductPrice"
        @blur="validateProductPrice">
      <div class="helper-text">
        <div class="validation-text">
          <p v-if="productPriceValidation.require">กรุณาราคาสินค้า</p>
          <p v-else-if="productPriceValidation.lengthMoreThan10">ราคาสินค้ารองรับสูงสุด10หลัก</p>
          <p v-else-if="productPriceValidation.invalidNumberFormat">รองรับเฉพาะตัวเลขเท่านั้น (ทศนิยม2หลัก)</p>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import { ref, onMounted } from "vue"
import { useAddProduct } from "@/stores/AddProduct/AddProductModule"
import { hasLeadingZero, isInvalidNumber, isLengthMoreThan10, filteredProductPrice } from '../../utils/ValidationRules/Product/PriceValidation'

const { prodcutPriceProp, onEdit } = defineProps(['prodcutPriceProp', 'onEdit']);

const store = useAddProduct();

const productPrice = ref(prodcutPriceProp == '' ? '' : prodcutPriceProp);
const productPriceValidation = ref({
  require: false,
  lengthMoreThan10: false,
  invalidNumberFormat: false,
});

const validationPriceState = ref({
  isProductPriceValid: false,
});

function initialize() {
  if (onEdit) {
    setProductPrice()
  }
}

onMounted(() => {
  initialize();
});

function validateProductPrice() {
  productPrice.value = filteredProductPrice(productPrice.value);
  updateProductPrice()

  const trimmedPrice = productPrice.value.trim();
  const numberPart = trimmedPrice.includes('.') ? trimmedPrice.split('.')[0] : trimmedPrice;

  if (isInvalidNumber(trimmedPrice) || hasLeadingZero(trimmedPrice)) {
    productPriceValidation.value.require = false;
    productPriceValidation.value.lengthMoreThan10 = false;
    productPriceValidation.value.invalidNumberFormat = true;
    validationPriceState.value.isProductPriceValid = false;
  } else {
    if (trimmedPrice === '') {
      productPriceValidation.value.require = true;
      validationPriceState.value.isProductPriceValid = false;
    } else if (isLengthMoreThan10(numberPart)) {
      productPriceValidation.value.require = false;
      productPriceValidation.value.invalidNumberFormat = false;
      productPriceValidation.value.lengthMoreThan10 = true;
      validationPriceState.value.isProductPriceValid = false;
    } else {
      productPriceValidation.value.require = false;
      productPriceValidation.value.lengthMoreThan10 = false;
      productPriceValidation.value.invalidNumberFormat = false;
      validationPriceState.value.isProductPriceValid = true;
      return true
    }
  }
  validationPriceState.value.isProductPriceValid = false;
  return false
};

const updateProductPrice = () => {
  const inputPrice = productPrice.value;
  const formattedPrice = parseFloat(inputPrice).toFixed(2);
  const numericPrice = parseFloat(formattedPrice);

  if (!isNaN(numericPrice)) {
    store.SET_PRODUCT_PRICE(numericPrice);
  } else {
    console.error('Invalid price input:', inputPrice);
  }
};

function setProductPrice() {
  store.SET_PRODUCT_NAME(productPrice.value)
  validateProductPrice()
}

defineExpose({
  validateProductPrice,
  validationPriceState
})
</script>

<style scoped>
@import '../../assets/input.css';

.ssk-input {
  border-color: #E5E7EB;
  width: 448px;
}
</style>