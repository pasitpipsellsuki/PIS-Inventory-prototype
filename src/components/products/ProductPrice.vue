<template>
  <section>
    <div>
        <p class="topic-input-text">ราคาสินค้า <span style="color: red;">*</span> </p>
        <input 
         class="text-input"
         :class="{'on-error-validation-border': productNameValidation.require}"
         placeholder="กรอกราคาสินค้า"
         v-model="productPrice"
         @input="updateProductPrice"
        >
        <p 
         v-show="productNameValidation.require"  
         class="validation-text" 
         >กรุณาราคาสินค้า</p>
    </div>
      
    <ssk-input 
      size="md" 
      label="ราคาสินค้า*" 
      placeholder="กรอกราคาสินค้า" 
      value="" 
      themeColor="secondary"
      borderColor="#E5E7EB"
      width="lg"
      maxWidth="lg"
      class="ssk-input"
  
    >
    
    </ssk-input>
   
  </section>
</template>

<script setup lang="ts">
import { ref } from "vue"
import { useAddProduct } from "@/stores/AddProduct/AddProductModule"

const store = useAddProduct();

const productPrice = ref('');

const updateProductPrice = () => {
    store.SET_PRODUCT_PRICE(productPrice.value);
  };

const productNameValidation = ref({
    require : false,
});


</script>

<style scoped>
@import '../../assets/input.css'; 
.topic-input-text{
    font-size: 24px;
}

.ssk-input{
  border-color: #E5E7EB;
  width: 448px;
}

</style>