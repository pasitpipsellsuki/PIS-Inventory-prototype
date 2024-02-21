<template>
  <section>
    <div class="page-title">เพิ่มสินค้า</div>

    <CenterContainer Width="1050px" BoxMargin="24px" BoxPadding="40px">
      <product-images 
      ref="ProductImagesRef"
      v-if="storeProductOnEdit.productItemById.productImage"
      :image-items="storeProductOnEdit.productItemById.productImage.length === 9 ? [...storeProductOnEdit.productItemById.productImage] : [...storeProductOnEdit.productItemById.productImage, { id_index: 0 , id: 1, content: 'add-image-template', image_url: '' }]"      
      :onEdit="true"
      />
    </CenterContainer>

    <CenterContainer Width="1050px" BoxMargin="24px" BoxPadding="40px">
      <product-info 
      ref="productInfoRef" 
      v-if=" (storeProductOnEdit.productItemById.productName &&
     storeProductOnEdit.productItemById.productCode &&
     storeProductOnEdit.productItemById.productDescription) ||
     (storeProductOnEdit.productItemById.productName === '' &&
     storeProductOnEdit.productItemById.productDescription === '')
      "
      :onEdit="true"
      :product-name-prop="storeProductOnEdit.productItemById.productName"
      :product-code-prop="storeProductOnEdit.productItemById.productCode"
      :product-description-prop="storeProductOnEdit.productItemById.productDescription"
      />
    </CenterContainer>

    <CenterContainer Width="1050px" BoxMargin="24px" BoxPadding="40px">
      <product-cat />
    </CenterContainer>

    <CenterContainer Width="1050px" BoxMargin="24px" BoxPadding="40px">
      <product-price 
      ref="productPriceRef" 
      v-if="storeProductOnEdit.productItemById.productPrice || storeProductOnEdit.productItemById.productPrice === ''"
      :prodcut-price-prop="storeProductOnEdit.productItemById.productPrice"
      :onEdit="true"
      />
    </CenterContainer>

    <CenterContainer Width="1050px" BoxMargin="24px" BoxPadding="40px">
      <product-variant 
      ref="productVariantRef"
      v-if="storeProductOnEdit.productItemById.productVariantOption"
      :prodcut-variant-option-prop="storeProductOnEdit.productItemById.productVariantOption"
      :prodcut-variant-details-prop="storeProductOnEdit.productItemById.productVariantDetails"
      :onEdit="true"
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
import { useEditProduct } from "@/stores/EditProduct/EditProductModule"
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
import { useRoute } from 'vue-router';

const storeAddProduct = useAddProduct();
const storeProductOnEdit = useEditProduct();

const route = useRoute()
const productPriceRef = ref<InstanceType<typeof ProductPrice> | null>(null)
const productInfoRef = ref<InstanceType<typeof ProductInfo> | null>(null)
const productVariantRef = ref<InstanceType<typeof ProductVariant> | null>(null)
const ProductImagesRef = ref<InstanceType<typeof ProductImages> | null>(null)

const isButtonSubmitDisabled = computed(() => {
  
const isImagesComplete = !(
    ProductImagesRef.value?.productImagesValidation?.isErrorTemplateExist ||
    ProductImagesRef.value?.productImagesValidation?.isOnUploadProgressTemplateExist
)  

const isBasicInfoComplete = !!(
  productInfoRef.value?.validationInfoState?.isProductNameValid &&
  productInfoRef.value?.validationInfoState?.isProductCodeValid &&
  productInfoRef.value?.validationInfoState?.isProductDescriptionValid &&
  productPriceRef.value?.validationPriceState?.isProductPriceValid
);

const isVariantInfoComplete = !!(
  productVariantRef.value?.validateProductOptionVariant()
)

return !(isBasicInfoComplete && isVariantInfoComplete && isImagesComplete);  
});

const productIdOnEdit = ref(route.params.id);

onMounted(async()=>{
  await initialize();
})

async function initialize(){
  storeAddProduct.SET_PRODUCT_ITEM_ID_ON_EDIT((Array.isArray(productIdOnEdit.value) ? productIdOnEdit.value[0] : productIdOnEdit.value));
  await storeProductOnEdit.getProductItemById(storeAddProduct.productItemIdOnEdit)
}

function submitForm(){
  const validationResults = [];
  validationResults.push(productInfoRef.value?.validateProductName());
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

  const images: any[] = [...storeProductOnEdit.productItemById.productImage]
  storeProductOnEdit.SET_PRODUCT_IMAGE_ON_EDIT(images)   
    const requestBody : ProductRequestBody = {
    name: storeAddProduct.productName,
    code: storeAddProduct.productCode,
    description: storeAddProduct.productDescription,
    price: storeAddProduct.productPrice,
    categoryId: "",
    sku: "",
    images:images,
    variant:Object.values(storeProductOnEdit.productVariant).map((variant) => ({
    name: variant.name,
    sku: variant.sku,
    description: variant.description,
    price: parseFloat(variant.price),
    images: variant.images,
  })),
    variant_option: Object.values(storeProductOnEdit.productMainVariant).map((value) => ({
      key : value.variant,
      values : value.subVariant,
      type : 'input-text'
    })),
    metaData: {}
  }
  if (
    requestBody.variant &&
    requestBody.variant.length === 1 &&
    (requestBody.variant[0].name === '' || requestBody.variant[0].name.startsWith('/'))
  ) {
    requestBody.variant = [];
  }

    return requestBody

}

async function onSubmitForm() {
    try {
    const requestBody = createRequestBody();
    await storeAddProduct.editProduct(requestBody,storeAddProduct.productItemIdOnEdit);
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
