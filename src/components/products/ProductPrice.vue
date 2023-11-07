<template>
  <section>
    <div>
        <p class="topic-input-text">ราคาสินค้า <span style="color: red;">*</span> </p>
        <input 
         class="text-input"
         :class="{'on-error-validation-border': productPriceValidation.require}"
         placeholder="กรอกราคาสินค้า"
         v-model="productPrice"
         @input="updateProductPrice"
         @blur="validateProductPrice"
        >
        <div class="hleper-text"> 
          <p 
          v-if="productPriceValidation.require"  
          class="validation-text" 
          >กรุณาราคาสินค้า</p>
          <p 
          v-else-if="productPriceValidation.lengthMoreThan10"  
          class="validation-text" 
          >ราคาสินค้ารองรับสูงสุด10หลัก</p>
          <p 
          v-else-if="productPriceValidation.invalidNumberFormat"  
          class="validation-text" 
          >รองรับเฉพาะตัวเลขเท่านั้น (ทศนิยม2หลัก)</p>
          <p 
          v-else-if="productPriceValidation.decimalMoreThan2"  
          class="validation-text" 
          >รองรับทศนิยมไม่เกิน2หลัก</p>
        </div>
    </div>
  
    
  </section>
</template>

<script setup lang="ts">
import { ref } from "vue"
import { useAddProduct } from "@/stores/AddProduct/AddProductModule"

const store = useAddProduct();

const productPrice = ref('');

const productPriceValidation = ref({
    require : false,
    lengthMoreThan10 : false,
    invalidNumberFormat: false,
    decimalMoreThan2 : false
});

function validateProductPrice(){
    const trimmedPrice = productPrice.value.trim();
    const numberPart = trimmedPrice.includes('.') ? trimmedPrice.split('.')[0] : trimmedPrice;

    if (
      isNaN(Number(trimmedPrice)) || 
      Number(trimmedPrice) < 0 || 
      /^0\d+/.test(numberPart) ||
      /^\+\d+/.test(numberPart)
      ) {
    productPriceValidation.value.require = false;
    productPriceValidation.value.lengthMoreThan10 = false;
    productPriceValidation.value.invalidNumberFormat = true;
  } else {
    // Check if the number has more than two decimal places
    const decimalPart = trimmedPrice.split('.')[1];
    if (decimalPart && decimalPart.length > 2) {
      productPriceValidation.value.require = false;
      productPriceValidation.value.lengthMoreThan10 = false;
      productPriceValidation.value.decimalMoreThan2 = true;
    } else if (trimmedPrice === '') {
      productPriceValidation.value.require = true;
    } else if (numberPart.length > 10) {
      productPriceValidation.value.require = false;
      productPriceValidation.value.lengthMoreThan10 = true;
      productPriceValidation.value.invalidNumberFormat = false;
    }
    else{
    productPriceValidation.value.require = false;
    productPriceValidation.value.lengthMoreThan10 = false;
    productPriceValidation.value.invalidNumberFormat = false;
    productPriceValidation.value.decimalMoreThan2 = false;
    }
  }


};

const updateProductPrice = () => {
    validateProductPrice();
    store.SET_PRODUCT_PRICE(productPrice.value);
};



</script>

<style scoped>
@import '../../assets/input.css'; 
.topic-input-text{
    font-size: 24px;
    display: flex;
    gap: 3px;
}

.ssk-input{
  border-color: #E5E7EB;
  width: 448px;
}

.validation-text{
  font-size: 18px;
  width: 448px;
  color: #E11D48;
}

.hleper-text{
  display: flex;
  flex-direction: row;
  justify-content: space-evenly;
 
  width: 448px;
  height: 18px;
  gap: 4px;
}

</style>