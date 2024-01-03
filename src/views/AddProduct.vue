<template>
  <section>
    <div class="page-title">เพิ่มสินค้า</div>

    <CenterContainer Width="1050px" BoxMargin="24px" BoxPadding="40px">
      <product-images ref="productImageRef" :image-items="[{ id: 1, content: 'add-image-template', img_url: '' }]" />
    </CenterContainer>

    <CenterContainer Width="1050px" BoxMargin="24px" BoxPadding="40px">
      <product-info ref="productInfoRef" product-name-prop="" product-code-prop="" product-description-prop="" />
    </CenterContainer>

    <CenterContainer Width="1050px" BoxMargin="24px" BoxPadding="40px">
      <!-- <product-cat /> -->
      <!-- <ProductTest
      :image-items="[{ id: 2, content: '1', image_url: 'https://fsapi.dev.sellsuki.com/files/6572dd05ccb95b71dcf4138d' },{ id: 3, content: '', image_url: 'https://fsapi.dev.sellsuki.com/files/6572dcfdccb95b71dcf41385' },{ id: 4, content: '', image_url: 'https://fsapi.dev.sellsuki.com/files/6572dcfdccb95b71dcf41385' },{ id: 5, content: '', image_url: 'https://fsapi.dev.sellsuki.com/files/6572dcfdccb95b71dcf41385' },{ id: 6, content: '', image_url: 'https://fsapi.dev.sellsuki.com/files/6572dcfdccb95b71dcf41385' },{ id: 1, content: 'add-image-template', image_url: '' },]"
      ></ProductTest> -->
      <TestTwo></TestTwo>
    </CenterContainer>

    <CenterContainer Width="1050px" BoxMargin="24px" BoxPadding="40px">
      <product-price ref="productPriceRef" prodcut-price-prop="" />
    </CenterContainer>

    <CenterContainer Width="1050px" BoxMargin="24px" BoxPadding="40px">
      <product-variant ref="productVariantRef" 
      :prodcut-variant-option-prop="[] as VariantItems[]"
      :prodcut-variant-details-prop="[] as ProductVariantItem[]" 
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
import CenterContainer from '../components/basecomponents/CenterContainer.vue';
import SubmitCancelContainer from '../components/basecomponents/SubmitCancelContainer.vue'
import BasicModal from '@/components/modals/BasicModal.vue'
import ProductImages from '@/components/products/ProductImages.vue'
import ProductInfo from '@/components/products/ProductInfo.vue'
import ProductCat from '@/components/products/ProductCat.vue'
import ProductPrice from '@/components/products/ProductPrice.vue'
import ProductVariant from '@/components/products/ProductMulti/ProductVariant.vue'
import ProductTest from '@/components/products/ProductTest.vue'
import { ref, computed } from 'vue'
import type { ProductRequestBody } from 'src/entity/Interface/Product/RequestBody'
import type { ProductImage } from 'src/entity/Interface/Product/RequestBody'
import type { VariantItems } from '@/entity/Type/Product/VariantItems'
import type { ProductVariantItem } from '@/entity/Type/Product/ProductVariant'
import TestTwo from '@/components/products/TestTwo.vue'

const storeAddProduct = useAddProduct();
const productPriceRef = ref<InstanceType<typeof ProductPrice> | null>(null)
const productInfoRef = ref<InstanceType<typeof ProductInfo> | null>(null)
const productVariantRef = ref<InstanceType<typeof ProductVariant> | null>(null)


const isButtonSubmitDisabled = computed(() => {

  const isBasicInfoComplete = !!(
    productInfoRef.value?.validationInfoState?.isProductNameValid &&
    productInfoRef.value?.validationInfoState?.isProductCodeValid &&
    productInfoRef.value?.validationInfoState?.isProductDescriptionValid &&
    productPriceRef.value?.validationPriceState?.isProductPriceValid
  );

  const isVariantInfoComplete = !!(
    productVariantRef.value?.validateProductOptionVariant()
  )

  return !(isBasicInfoComplete && isVariantInfoComplete);
});




function submitForm() {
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
  cancleAddProduct.value.show = false;
}

function onAddProductModalConfrim() {
  cancleAddProduct.value.show = false;
}

function onCancelAddProduct() {
  cancleAddProduct.value.show = true;
}

function createRequestBody() {

  const images: ProductImage[] = storeAddProduct.productImages.map((image: any) => ({
    id: image.id,
    image_url: image.image_url,
  }));
  
  const requestBody: ProductRequestBody = {
    name: storeAddProduct.productName,
    code: storeAddProduct.productCode,
    description: storeAddProduct.productDescription,
    price: storeAddProduct.productPrice,
    categoryId: "",
    sku: "",
    images: images,
    variant: Object.values(storeAddProduct.productVariant).map((variant) => ({
      name: variant.name,
      sku: variant.sku,
      description: variant.description,
      price: parseFloat(variant.price),
      images: variant.images,
    })),
    variant_option: Object.values(storeAddProduct.productMainVariant).map((value) => ({
      key: value.variant,
      values: value.subVariant,
      type: 'input-text'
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
    await storeAddProduct.addProduct(requestBody)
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

.submit-cancel-section {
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
