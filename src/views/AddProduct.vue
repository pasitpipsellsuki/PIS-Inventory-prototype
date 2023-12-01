<template>
  <section>
    <div class="page-title">เพิ่มสินค้า</div>

    <CenterContainer Width="1050px" BoxMargin="24px" BoxPadding="40px">
      <product-images ref="productImageRef"/>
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
      <product-variant ref="productVariantRef"/>
    </CenterContainer>

    <SubmitCancelContainer class="submit-cancel-section">
      <div class="submit-cancel-warper">

        <ssk-button class="cancel-button" variant="outline" color="black" themeColor="gray" @click="onCancelAddProduct">
          ยกเลิก
        </ssk-button>

        <ssk-button @click="onSubmitForm" :disabled="isButtonSubmitDisabled">บันทึกสินค้า</ssk-button>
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
import ProductVariant from '@/components/products/ProductMulti/ProductVariant.vue'
import { ref, computed } from 'vue'
import { useAddProduct } from "@/stores/AddProduct/AddProductModule"
import type { ProductRequestBody } from 'src/entity/Interface/Product/RequestBody'
import type { ProductImage } from 'src/entity/Interface/Product/RequestBody'
import type { ProductVariantItem } from 'src/entity/Interface/Product/RequestBody'

const store = useAddProduct();

const productPriceRef = ref<InstanceType<typeof ProductPrice> | null>(null)
const productInfoRef = ref<InstanceType<typeof ProductInfo> | null>(null)
const productVariantRef = ref<InstanceType<typeof ProductVariant> | null>(null)
const isButtonSubmitDisabled = computed(() => {
  return !(store.productCode && store.productName && store.productDescription && store.productPrice);
});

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
interface Variant {
  name: string;
  variantSKU?: string;
  description?: string;
  variantPrice?:  number;
  variantImage?: { id: string; imageurl: string }[];
}

function createRequestBody(){
  const images: ProductImage[] = store.productImages.map((image: any) => ({
    id: image.id,
    image_url: image.image_url,
  }));
  
// const variants = [];
// for (const key in store.productVariant) {
//   console.log(key)
//   // eslint-disable-next-line no-prototype-builtins
//   if (store.productVariant.hasOwnProperty(key)) {
//     const variant  = store.productVariant[key];

//     // Handle undefined or missing properties if needed
//     const name = key;
//     const sku = variant.variantSKU || '';
//     const description = '';
//     const price = variant.variantPrice || '';
//     const images = Array.isArray(variant.variantImage)
//       ? variant.variantImage.map((image : any ) => ({
//           id: image.id || '',
//           imageurl: image.image || '',
//         }))
//       : [];

//     // Create a new variant object and push it to the array
//     variants.push({
//       name,
//       sku,
//       description,
//       price,
//       images,
//     });
//   }
// }


  // const variants = Object.entries(store.productVariant).map(([key, variant]) => ({
  // name: variant,
  // sku: variant.variantSKU || '', // Handle the case where variantSKU might be undefined
  // description: '',
  // price: variant.variantPrice || '', // Handle the case where variantPrice might be undefined
  // images: Array.isArray(variant.variantImage)
  //   ? variant.variantImage.map((image: any) => ({
  //       id: image.id || '', // Handle the case where image.id might be undefined
  //       imageurl: image.image || '', // Handle the case where image.image might be undefined
  //     }))
  //   : [],
  // }));

  const variants: Variant[] = Object.entries(store.productVariant).map(([key, variant]) => {
  const variantObject: Variant = {
    name: key,
    variantSKU: variant.variantSKU || '',
    description: '',
    variantPrice: typeof variant.variantPrice === 'string'
      ? parseFloat(variant.variantPrice) // Convert to number with 2 decimal places
      : 0, // Default value if variantPrice is not a valid number
    variantImage: Array.isArray(variant.variantImage)
      ? variant.variantImage.map((image: any) => ({
          id: image.id || '',
          imageurl: image.image || '',
        }))
      : [],
  };

  return variantObject;
});
  console.log(variants,'variants payload');
  const requestBody : ProductRequestBody = {
    name: store.productName,
    code: store.productCode,
    description: store.productDescription,
    price: store.productPrice,
    categoryId: "",
    sku: "",
    images:images,
    variant: variants.map((variant) => ({
    name: variant.name,
    sku: variant.variantSKU,
    description: variant.description,
    price: variant.variantPrice ? parseFloat(variant.variantPrice):0,
    images: variant.variantImage,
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
  try {
    const requestBody = createRequestBody();
    console.log(requestBody,'test')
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
