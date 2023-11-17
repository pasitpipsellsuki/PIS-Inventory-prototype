<template>
  <section>
    <div class="page-title">เพิ่มสินค้า</div>

    <CenterContainer Width="1050px" BoxMargin="24px" BoxPadding="40px">
      <product-images />
    </CenterContainer>

    <CenterContainer Width="1050px" BoxMargin="24px" BoxPadding="40px">
      <product-info ref="productInfoRef" />
    </CenterContainer>

    <CenterContainer Width="1050px" BoxMargin="24px" BoxPadding="40px">
      <product-cat />
    </CenterContainer>

    <CenterContainer Width="1050px" BoxMargin="24px" BoxPadding="40px">
      <product-price ref="productPriceRef" />
    </CenterContainer>

    <CenterContainer Width="1050px" BoxMargin="24px" BoxPadding="40px">
      <product-multi />
    </CenterContainer>

    <SubmitCancelContainer class="submit-cancel-section">
      <div class="submit-cancel-warper">

        <ssk-button class="cancel-button" variant="outline" color="black" themeColor="gray" @click="onCancelAddProduct">
          ยกเลิก
        </ssk-button>

        <ssk-button @click="submitForm" :disabled="isButtonSubmitDisabled">บันทึกสินค้า</ssk-button>
      </div>
    </SubmitCancelContainer>

    <BasicModal :isOpenModal="cancleAddProduct.show" :modalTitle="cancleAddProduct.title"
      :modalText="cancleAddProduct.text" @close="onAddProductModalCancel" @confirm="onAddProductModalConfrim" />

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

import { ref, computed } from 'vue'
import { useAddProduct } from "@/stores/AddProduct/AddProductModule"
import type { ProductRequestBody } from 'src/entity/Interface/Product/RequestBody'

const store = useAddProduct();

const productPriceRef = ref<InstanceType<typeof ProductPrice> | null>(null)
const productInfoRef = ref<InstanceType<typeof ProductInfo> | null>(null)

// const baseForm = computed(() => ({
//   productCode: store.productCode,
//   productName: store.productName,
//   productDescription: store.productDescription,
//   productPrice: store.productPrice,
// }));

const isButtonSubmitDisabled = computed(() => {
  return !(store.productCode && store.productName && store.productDescription && store.productPrice);
});

function submitForm() {
  // console.log(toRaw(baseForm.value))

  const validationResults = [];
  validationResults.push(productInfoRef.value?.validateProductName());
  validationResults.push(productInfoRef.value?.validateProductCode());
  validationResults.push(productPriceRef.value?.validateProductPrice());
  validationResults.push(productInfoRef.value?.validateProductDescription());

  if (validationResults.every(result => result === true)) {
    onSubmitForm();
  }
}

const cancleAddProduct = ref({
  show: false,
  title: "ยกเลิกบันทึกสินค้า ",
  text: "คุณต้องการยกเลิกการเพิ่มสินค้าหรือไม่",
})

function onAddProductModalCancel() {
  console.log('cancle add product')
  cancleAddProduct.value.show = false;
}

function onAddProductModalConfrim() {
  console.log('confirm add product')
  cancleAddProduct.value.show = false;
}

function onCancelAddProduct() {
  cancleAddProduct.value.show = true;
}

function createRequestBody() {
  const requestBody: ProductRequestBody = {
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
  try {
    const requestBody = createRequestBody();
    await store.addProduct(requestBody)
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

.submit-cancel-warper {
  display: flex;
  justify-content: space-between;
}
</style>
