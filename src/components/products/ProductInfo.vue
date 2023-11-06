<template>
  <div flex-direction="column" class="main-container">
      
      <div class="product-name">
          <p class="topic-input-text">ชื่อสินค้า <span style="color: red;">*</span> </p>
              <input 
              class="text-input"
              :class="{'on-error-validation-border': productNameValidation.require}"
              placeholder="กรอกชื่อสินค้า"
              v-model="productName"
              @input="updateProductName"
              > 

          <div class="hleper-text"> 
              <p 
               v-show="productNameValidation.require"  
               class="validation-text" 
               >กรุณากรอกคำอธิบายสินค้า</p>
              <p 
               class="character-count"
               :class="{'on-error-validation-text' : productNameValidation.require}"
               >({{nameCharacterCount}}/120)</p>
              
          </div>
      </div>
          
          <div class="product-code">
              <p class="topic-input-text">รหัสสินค้า <span style="color: red;">*</span> <ssk-icon name="outline-question-mark-circle" color="#6B7280"></ssk-icon> </p>  
                  <input 
                  class="text-input"
                  :class="{'on-error-validation-border': productNameValidation.require}"
                  placeholder="F1233928402486948"
                  v-model="productCode"
                  @input="updateProductCode"
                
                  >

              <div class="hleper-text" id="product-code-id"> 
                  <p 
                  v-show="productNameValidation.require"  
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
          :class="{'on-error-validation-border': productNameValidation.require}" ></textarea>

         <div class="hleper-text" id="product-description-id"> 
          
         <p 
          v-show="productNameValidation.require"  
          class="validation-text" 
          >กรุณากรอกคำอธิบายสินค้า</p>
          
         <p 
          class="character-count-text-area"
          :class="{'on-error-validation-text' : productNameValidation.require}"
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

const productNameValidation = ref({
  require : false,
});

const updateProductName = () => {
  store.SET_PRODUCT_NAME(productName.value)
  nameCharacterCount.value = productName.value.length

}
const updateProductCode =  () => {
  store.SET_PRODUCT_CODE(productCode.value)

}
const updateProductDescription = () => {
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
  width: 220px;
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
