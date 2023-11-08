<template>
  <section>
    <div class="page-title">เพิ่มสินค้า</div>

    <CenterContainer>
      <product-images />
    </CenterContainer>
    
    <CenterContainer>
      <product-info ref="productInfoRef" />
    </CenterContainer>

    <CenterContainer>
      <product-cat />
    </CenterContainer>

    <CenterContainer>
      <product-price  ref="productPriceRef" />
    </CenterContainer>
    
    <CenterContainer>
      <product-multi />
    </CenterContainer>

    <SubmitCancelContainer class="submit-cancel-section">
      <div class="submit-cancel-warper">

        <ssk-button 
        class="cancel-button"
        variant="outline"
        color="black"
        themeColor="gray"
        @click="onCancelAddProduct"
        >
        ยกเลิก
        </ssk-button>

        <ssk-button
        @click="testPrintForm"
        >บันทึกสินค้า</ssk-button> 
      </div>
    </SubmitCancelContainer>

    <BasicModal
    :isOpenModal="cancleAddProduct.show"
    :modalTitle="cancleAddProduct.title"
    :modalText="cancleAddProduct.text"
    @close="onAddProductModalCancel"
    @confirm="onAddProductModalConfrim"
    /> 

  </section>
</template>

<script setup lang="ts">
import CenterContainer from '../components/basecomponents/CenterContainer.vue';
import SubmitCancelContainer from '../components/basecomponents/SubmitCancelContainer.vue'
import BasicModal from '@/components/modals/BasicModal.vue'
import ProductImages from '@/components/products/ProductImages.vue'
import ProductInfo from '@/components/products/ProductInfo.vue'
import ProductCat from '@/components/products/ProductCat.vue'
import ProductPrice from '@/components/products/ProductPrice.vue'
import ProductMulti from '@/components/products/ProductMulti/ProductMulti.vue'

import { ref, computed ,toRaw} from 'vue'
import { useAddProduct } from "@/stores/AddProduct/AddProductModule"

const store = useAddProduct();

const productPriceRef = ref<InstanceType<typeof ProductPrice> | null>(null)
const productInfoRef = ref<InstanceType<typeof ProductInfo> | null>(null)


const baseForm = computed(() => ({
  productCode: store.productCode,
  productName: store.productName,
  productDescription: store.productDescription,
  productPrice: store.productPrice,
}));


function testPrintForm(){
  console.log(toRaw(baseForm.value))
  console.log("productCode data: " + store.productCode)
  console.log("productName data: " + store.productName)
  console.log("productDescription data: " + store.productDescription)
  
  productPriceRef.value?.validateProductPrice()
  productInfoRef.value?.validateProductCode()
  productInfoRef.value?.validateProductName()
  productInfoRef.value?.validateProductDescription()

  onSubmitForm()
}

const cancleAddProduct = ref({
  show : false,
  title : "ยกเลิกบันทึกสินค้า ",
  text: "คุณต้องการยกเลิกการเพิ่มสินค้าหรือไม่",  
})

function onAddProductModalCancel(){
  console.log('cancle add product')
  cancleAddProduct.value.show = false;
}

function onAddProductModalConfrim(){
  console.log('confirm add product')
  cancleAddProduct.value.show = false;
}

function onCancelAddProduct(){
  cancleAddProduct.value.show = true;
}

function createRequestBody(){
  const requestBody = {
    name: store.productName,
    code: store.productCode,
    description: store.productDescription,
    price: store.productPrice,
    categoryId: "",
    sku: "",
    images: [
        {
            id: "",
            url: ""
        }
    ],
    metaData: {}
  }
    return requestBody
  }

async function onSubmitForm() {
 
  
  try{
      const requestBody = createRequestBody();
      const res = await store.addProduct(requestBody)
      console.log(res)
  }
  catch (error) {
      return error
  } 

}
</script>

<style>
.page-title {
  font-family: DB HeaventRounded;
  font-size: 44px;
  font-weight: 500;
  line-height: 44px;
  letter-spacing: 0em;
  text-align: left;
  margin-left: 24px;
  margin-top: 24px;
}

.submit-cancel-warper{
    display: flex;
    justify-content: space-between;
}

</style>
