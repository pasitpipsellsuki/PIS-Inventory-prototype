<template>
  <section>
    <div class="page-title">เพิ่มสินค้า</div>

    <CenterContainer Width="1050px" BoxMargin="24px" BoxPadding="40px">
      <product-images 
      ref="productImageRef"
      v-if="storeProductList.productItemById.productImage "
      :image-items="storeProductList.productItemById.productImage"
      />
    </CenterContainer>

    <CenterContainer Width="1050px" BoxMargin="24px" BoxPadding="40px">
      <product-info 
      ref="productInfoRef" 
      v-if=" (storeProductList.productItemById.productName &&
     storeProductList.productItemById.productCode &&
     storeProductList.productItemById.productDescription) ||
     (storeProductList.productItemById.productName === '' &&
     storeProductList.productItemById.productDescription === '')
      "
      :product-name-prop="storeProductList.productItemById.productName"
      :product-code-prop="storeProductList.productItemById.productCode"
      :product-description-prop="storeProductList.productItemById.productDescription"
      />
    </CenterContainer>

    <CenterContainer Width="1050px" BoxMargin="24px" BoxPadding="40px">
      <product-cat />
    </CenterContainer>

    <CenterContainer Width="1050px" BoxMargin="24px" BoxPadding="40px">
      <product-price 
      ref="productPriceRef" 
      v-if="storeProductList.productItemById.productPrice || storeProductList.productItemById.productPrice === ''"
      :prodcut-price-prop="storeProductList.productItemById.productPrice"
      />
    </CenterContainer>

    <CenterContainer Width="1050px" BoxMargin="24px" BoxPadding="40px">
      <product-variant 
      ref="productVariantRef"
      v-if="storeProductList.productItemById.productVariantOption"
      :prodcut-variant-option-prop="storeProductList.productItemById.productVariantOption"
      v-bind:prodcut-variant-details-prop="storeProductList.productItemById.productVariantDetails"
      />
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
import { useAddProduct } from "@/stores/AddProduct/AddProductModule"
import { useProductList } from "@/stores/ProductList/ProductListModule"
import CenterContainer from '../components/basecomponents/CenterContainer.vue';
import SubmitCancelContainer from '../components/basecomponents/SubmitCancelContainer.vue'
import BasicModal from '@/components/modals/BasicModal.vue'
import ProductImages from '@/components/products/ProductImages.vue'
import ProductInfo from '@/components/products/ProductInfo.vue'
import ProductCat from '@/components/products/ProductCat.vue'
import ProductPrice from '@/components/products/ProductPrice.vue'
import ProductVariant from '@/components/products/ProductMulti/ProductVariant.vue'
import { ref, computed, onMounted } from 'vue'
import type { ProductRequestBody } from 'src/entity/Interface/Product/RequestBody'
import type { ProductImage } from 'src/entity/Interface/Product/RequestBody'
import { useRoute } from 'vue-router';
import { generateRandomProductCodeString } from "../utils/generateRandomProductCode"

const storeAddProduct = useAddProduct();
const storeProductList = useProductList();
const route = useRoute()
const productPriceRef = ref<InstanceType<typeof ProductPrice> | null>(null)
const productInfoRef = ref<InstanceType<typeof ProductInfo> | null>(null)
const productVariantRef = ref<InstanceType<typeof ProductVariant> | null>(null)
const isButtonSubmitDisabled = computed(() => {
  return !(storeAddProduct.productCode && storeAddProduct.productName && storeAddProduct.productDescription && storeAddProduct.productPrice);
});
const productIdOnEdit = ref(route.params.id);

onMounted(async()=>{
  await initialize();
})

enum FormMode {
  Add = 'add',
  Edit = 'edit'
}

const isMode = (mode: FormMode): boolean => (storeAddProduct.productItemIdOnEdit != ''
    ? mode === FormMode.Edit
    : mode === FormMode.Add)

async function initialize(){
  storeAddProduct.SET_PRODUCT_ITEM_ID_ON_EDIT((Array.isArray(productIdOnEdit.value) ? productIdOnEdit.value[0] : productIdOnEdit.value));
  setFormMode()
}

async function setFormMode(){
  if(isMode(FormMode.Edit)){
    await storeProductList.getProductItemById(storeAddProduct.productItemIdOnEdit)
  }else{
    console.log('form add')
    storeProductList.productItemById.productName = ''
    storeProductList.productItemById.productDescription = '' 
    storeProductList.productItemById.productCode = generateRandomProductCodeString(16) 
    storeProductList.productItemById.productImage  = [{ id: 1, content: 'add-image-template', img_url: '' }]
    storeProductList.productItemById.productPrice = ''
    storeProductList.productItemById.productVariantOption = [] 
    storeProductList.productItemById.productVariantDetails = ['']
  }
}


function submitForm(){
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

function onAddProductModalCancel(){
  cancleAddProduct.value.show = false;
}

function onAddProductModalConfrim(){
  cancleAddProduct.value.show = false;
}

function onCancelAddProduct() {
  cancleAddProduct.value.show = true;
}

function createRequestBody(){
  const images: ProductImage[] = storeAddProduct.productImages.map((image: any) => ({
    id: image.id,
    image_url: image.image_url,
  }));
  
  console.log(storeAddProduct.productVariant)
  const requestBody : ProductRequestBody = {
    name: storeAddProduct.productName,
    code: storeAddProduct.productCode,
    description: storeAddProduct.productDescription,
    price: storeAddProduct.productPrice,
    categoryId: "",
    sku: "",
    images:images,
    variant:Object.values(storeAddProduct.productVariant).map((variant) => ({
    name: variant.name,
    sku: variant.sku,
    description: variant.description,
    price: variant.price,
    images: variant.images,
  })),
    variant_option: Object.values(storeAddProduct.productMainVariant).map((value) => ({
      key : value.variant,
      values : value.subVariant,
      type : 'input-text'
    })),
    metaData: {}
  }
  console.log(requestBody,'request body');
    return requestBody
}

function test(){
  createRequestBody()
}

async function onSubmitForm() {
  if(isMode(FormMode.Edit)){
    try {
    const requestBody = createRequestBody();
    console.log(requestBody,'test')
    await storeAddProduct.editProduct(requestBody,storeAddProduct.productItemIdOnEdit);
  }
  catch (error) {
    return error
  }
  } else{
    try {
    const requestBody = createRequestBody();
    console.log(requestBody,'test')
    await storeAddProduct.addProduct(requestBody)
  }
  catch (error) {
    return error
  }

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

.submit-cancel-section{
  z-index: 1;
}

/* Chrome, Safari, Edge, Opera */
input::-webkit-outer-spin-button,
input::-webkit-inner-spin-button {
  -webkit-appearance: none;
  margin: 0;
}

/* Firefox */
input[type=number] {
  appearance: textfield;
}
</style>
