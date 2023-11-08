<template>
  <div class="main-container">
      
      <div class="product-name">
          <p class="topic-input-text">ชื่อสินค้า <span style="color: red;">*</span> </p>
              <input 
              class="text-input"
              :class="{'on-error-validation-border': productNameValidation.require || productNameValidation.containsSymbols}"
              placeholder="กรอกชื่อสินค้า"
              v-model="productName"
              @input="updateProductName"
              @blur="validateProductName"
          > 

          <div class="hleper-text"> 
              <p 
               v-if="productNameValidation.require"  
               class="validation-text" 
               >กรุณากรอกชื่อสินค้า</p>
               <p 
               v-else-if="productNameValidation.containsSymbols"  
               class="validation-text" 
               >ชื่อสินค้าไม่รองรับสัญลักษณ์</p>
              <p 
               class="character-count"
               :class="{'on-error-validation-text' : productNameValidation.require || productNameValidation.containsSymbols}"
               >({{nameCharacterCount}}/120)</p>
              
          </div>
      </div>
          
      <div class="product-code">
             <p class="topic-input-text">รหัสสินค้า <span style="color: red;">*</span> <ssk-icon name="outline-question-mark-circle" color="#6B7280"></ssk-icon> </p>  
               <input 
                 class="text-input"
                 :class="{'on-error-validation-border':productCodeValidation.require}"
                 placeholder="F1233928402486948"
                 v-model="productCode"
                 @input="updateProductCode"
                 @blur="validateProductCode"
             >

              <div class="hleper-text" id="product-code-id"> 
                  <p 
                  v-if="productCodeValidation.require"  
                  class="validation-text" 
                  >กรุณากรอกรหัสสินค้า</p>
                  <p 
                  v-else-if="productCodeValidation.lengthLessThan2"  
                  class="validation-text" 
                  >กรุณากรอกรหัสสินค้าอย่างน้อย 2 ตัวอักษร</p>
                  <p 
                  v-else-if="productCodeValidation.lengthMoreThan30"  
                  class="validation-text" 
                  >รหัสสินค้ารองรับสูงสุด 30 ตัวอักษร</p>
                  <p 
                  v-else-if="productCodeValidation.identicalProductCode"  
                  class="validation-text" 
                  >รหัสสินค้าซ้ำ</p>
              </div>
      </div>
  </div>
      <div class="product-details">
         <p class="topic-input-text">คำอธิบายสินค้า <span style="color: red;">*</span> <ssk-icon name="outline-question-mark-circle" color="#6B7280"></ssk-icon></p>
         
         <textarea 
          class="text-input-area" 
          placeholder="กรอกคำอธิบายสินค้า"  
          v-model="productDescription" 
          @input="updateProductDescription" 
          @blur="validateProductDescription"
          :class="{'on-error-validation-border':productDescriptionValidation.require}" ></textarea>

         <div class="hleper-text" id="product-description-id"> 
          
         <p 
          v-show="productDescriptionValidation.require"  
          class="validation-text" 
          >กรุณากรอกคำอธิบายสินค้า</p>
          
         <p 
          class="character-count-text-area"
          :class="{'on-error-validation-text' :productDescriptionValidation.require}"
          >({{descriptionCharacterCount}}/500)</p> 
         </div>
      </div>
</template>

<script setup lang="ts">
import { ref, computed } from "vue"
import { useAddProduct } from "@/stores/AddProduct/AddProductModule"
import { generateRandomProductCodeString } from "../../utils/generateRandomProductCode"

const store = useAddProduct();

const productName = ref('');
const productCode = ref(generateRandomProductCodeString(16));
const productDescription = ref('');

const nameCharacterCount = ref(0);
const descriptionCharacterCount = ref(0);

function initialize() {
  setproductCode()
}

initialize()

const productNameValidation = ref({
  require : false,
  lengthMoreThan120 : false,
  containsSymbols : false,
});

const productCodeValidation = ref({
  require : false,
  lengthLessThan2 : false,
  lengthMoreThan30 : false,
  identicalProductCode : false,
});

const productDescriptionValidation = ref({
  require : false,
  lengthMoreThan1200 : false,
});


// validate fucntion 
function validateProductName(){
  const trimmedName = productName.value.trim();
 
  if (trimmedName === '') {
    productNameValidation.value.require = true;
    productNameValidation.value.containsSymbols = false;
  } else if (/[^a-zA-Z0-9ก-๙\s]/.test(trimmedName)) {
    productNameValidation.value.require = false;
    productNameValidation.value.containsSymbols = true;
  } else {
    productNameValidation.value.require = false;
    productNameValidation.value.containsSymbols = false;
  }

}

function validateProductCode() {
  const trimmedName = productCode.value.trim();

  if (trimmedName === '') {
    productCodeValidation.value.require = true;
  } else if (productCode.value.length < 2) {
    productCodeValidation.value.lengthLessThan2 = true;
    productCodeValidation.value.require = false;
  } else if (productCode.value.length > 30) {
    productCodeValidation.value.lengthMoreThan30 = true;
    productCodeValidation.value.lengthLessThan2 = false;
    productCodeValidation.value.require = false;
  } else {
    productCodeValidation.value.lengthMoreThan30 = false;
    productCodeValidation.value.lengthLessThan2 = false;
    productCodeValidation.value.require = false;
  }
}

function validateProductDescription() {
  if (productDescription.value.trim() === '') {
    productDescriptionValidation.value.require = true;
  } else {
    productDescriptionValidation.value.require = false;
  }
}

const updateProductName = () => {
  if (productName.value.length > 120) {
      productName.value = productName.value.slice(0, 120); 
   }
  validateProductName();
  store.SET_PRODUCT_NAME(productName.value)
  nameCharacterCount.value = productName.value.length

}
const updateProductCode =  () => {
  productCode.value = productCode.value.replace(/[^a-zA-Z0-9-_ ]/g, '');
  validateProductCode();
  store.SET_PRODUCT_CODE(productCode.value)

}
const updateProductDescription = () => {
  if (productDescription.value.length > 500) {
      productDescription.value = productDescription.value.slice(0, 500); 
   }
  validateProductDescription();
  store.SET_PRODUCT_DESCRIPTION(productDescription.value)
  descriptionCharacterCount.value = productDescription.value.length

}

function setproductCode(){
  store.SET_PRODUCT_CODE(productCode.value)
}

// Expose function to use in parent component
defineExpose({
  validateProductName,
  validateProductCode,
  validateProductDescription,
})

</script>

<style scoped>
@import '../../assets/input.css'; 
.main-container{
  display: flex;
  flex-direction: row;
  justify-content: space-between; 
  
}

.product-name{


}

.product-code{
 
}

.product-details{
  flex-direction: column;
  margin-top: 24px;
}

.topic-input-text{
  font-size: 24px;
  display: flex;
  gap: 3px;
}

.text-input-area{
  border: 1px #E5E7EB solid;
  border-radius: 8px;
  background: white;

  width: 920px;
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

.text-input-area:focus{
  border-color: #1B8BF5;
  outline: none; 
}

.text-input-area:hover{
  cursor: pointer;
}


.text-input-area::placeholder {
  font-size: 24px; 
  color: #6B7280; 
  visibility: visible;
}
.character-count {
  
  font-size: 18px;

  text-align: right;
  color: #6B7280;

  width: 448px;
  margin-top: 1px;
  
}
.character-count-text-area{
  font-size: 18px;

  text-align: right;
  color: #6B7280;

  width: 920px;
  margin-top: 1px;
}

.hleper-text{
  display: flex;
  flex-direction: row;
  justify-content: space-evenly;
 
  width: 448px;
  height: 18px;
  gap: 4px;
}

.validation-text{
  font-size: 18px;
  width: 448px;
  color: #E11D48;
}

.on-error-validation-text{
  color: #E11D48;
}

.on-error-validation-border{
  border-color: #E11D48;
}

#product-code-id{
  justify-content: start;
}

#product-description-id{
  width: 920px;
}
</style>
