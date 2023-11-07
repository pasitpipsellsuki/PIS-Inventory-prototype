<template>
  <div class="main-container">
      
      <div class="product-name">
          <p class="topic-input-text">ชื่อสินค้า <span style="color: red;">*</span> </p>
              <input 
              class="text-input"
              :class="{'on-error-validation-border': productNameValidation.require || productNameValidation.lengthMoreThan120 || productNameValidation.containsSymbols}"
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
               v-else-if="productNameValidation.lengthMoreThan120"  
               class="validation-text" 
               >ชื่อสินค้ารองรับสูงสุด 120 ตัวอักษร</p>
              <p 
               class="character-count"
               :class="{'on-error-validation-text' : productNameValidation.require || productNameValidation.lengthMoreThan120 || productNameValidation.containsSymbols}"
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
                  v-show="productCodeValidation.require"  
                  class="validation-text" 
                  >กรุณากรอกรหัสสินค้า </p>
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

// rules 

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
    productNameValidation.value.lengthMoreThan120 = false;
    productNameValidation.value.containsSymbols = false;
  } else if (productName.value.length > 120 ) {
    productNameValidation.value.lengthMoreThan120 = true;
    productNameValidation.value.require = false;
  } else if (/[^a-zA-Z0-9ก-๙\s]/.test(trimmedName)) {
    productNameValidation.value.require = false;
    productNameValidation.value.lengthMoreThan120 = false;
    productNameValidation.value.containsSymbols = true;
  } else {
    productNameValidation.value.require = false;
    productNameValidation.value.containsSymbols = false;
    productNameValidation.value.lengthMoreThan120 = false;
  }

}

function validateProductCode() {
  if (productCode.value.trim() === '') {
    productCodeValidation.value.require = true;
  } else {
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
  validateProductName();
  store.SET_PRODUCT_NAME(productName.value)
  nameCharacterCount.value = productName.value.length

}
const updateProductCode =  () => {
  validateProductCode();
  store.SET_PRODUCT_CODE(productCode.value)

}
const updateProductDescription = () => {
  validateProductDescription();
  store.SET_PRODUCT_DESCRIPTION(productDescription.value)
  descriptionCharacterCount.value = productDescription.value.length

}

function setproductCode(){
  store.SET_PRODUCT_CODE(productCode.value)
}

function initialize() {
  setproductCode()
}

// initialize data
initialize()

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
