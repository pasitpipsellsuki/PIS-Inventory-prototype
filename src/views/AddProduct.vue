<template>
  <section>
    <div class="page-title">เพิ่มสินค้า</div>

    <CenterContainer Width="1050px" BoxMargin="24px" BoxPadding="40px">
      <product-images ref="ProductImagesRef"
        :image-items="[{ id_index: 0, id: 1, content: 'add-image-template', img_url: '' }]" />
    </CenterContainer>

    <CenterContainer Width="1050px" BoxMargin="24px" BoxPadding="40px">
      <product-info ref="productInfoRef" product-name-prop="" product-code-prop="" product-description-prop="" />
    </CenterContainer>

    <CenterContainer Width="1050px" BoxMargin="24px" BoxPadding="40px">
      <product-cat />
    </CenterContainer>

    <CenterContainer Width="1050px" BoxMargin="24px" BoxPadding="40px">
      <product-price ref="productPriceRef" prodcut-price-prop="" />
    </CenterContainer>

    <CenterContainer Width="1050px" BoxMargin="24px" BoxPadding="40px">
      <product-variant ref="productVariantRef" :prodcut-variant-option-prop="[] as VariantItems[]"
        :prodcut-variant-details-prop="[] as ProductVariantItem[]" />
    </CenterContainer>

    <SubmitCancelContainer class="submit-cancel-section">
      <div class="submit-cancel-warper">

        <ssk-button class="cancel-button" variant="outline" color="black" themeColor="gray" @click="onCancelAddProduct">
          ยกเลิก
        </ssk-button>

        <ssk-button @click="submitForm" :disabled="isButtonSubmitDisabled">บันทึกสินค้า</ssk-button>
      </div>
    </SubmitCancelContainer>

    <ConfirmModel :isOpenModal="cancleAddProduct.show"
      @close="onAddProductModalCancel" @confirm="onAddProductModalConfrim">
      <template #modal-body-content-bottom>
        <p class="modal-text-body-content-bottom"> คุณต้องการ ยกเลิก เพื่อกลับไปหน้า <br> เลือกประเภทสินค้า/บริการ
          ใหม่ใช่หรือไม่ </p>
        <p class="modal-text-body-content-bottom" style="padding-top: 24px; color:#E11D48 ;"> ข้อมูลที่กรอกไว้ทั้งหมดจะไม่ได้รับการบันทึก </p>
      </template>

      <template #first-button>
        <ssk-button class="cancel-button" variant="solid" themeColor="error" Size="md" >
         ใช่ กลับไปหน้าเลือกใหม่
        </ssk-button>

      </template>
      <template #second-button>
        <ssk-button class="cancel-button" variant="outline" themeColor="black" Size="md" >
         ไม่ อยู่หน้านี้ต่อ
        </ssk-button>
      </template>
    </ConfirmModel>

    <ConfirmModel :isOpenModal="cancleAddProduct2.show" 
       @close="onAddProductModalCancel" @confirm="onAddProductModalConfrim">
      <template #modal-body-content-bottom>
        <p class="modal-text-body-content-bottom"> คุณต้องการ ยกเลิก เพื่อกลับไป <br> หน้า My Product หรือไม่</p>
      </template>

      <template #first-button>
        <ssk-button class="cancel-button" variant="solid" themeColor="error" Size="md" >
         กลับไปหน้า My Product
        </ssk-button>

      </template>
      <template #second-button>
        <ssk-button class="cancel-button" variant="outline" themeColor="black" Size="md" >
         ไม่ อยู่หน้านี้ต่อ
        </ssk-button>
      </template>
    </ConfirmModel>

    <ConfirmModel :isOpenModal="cancleAddProduct2.show" 
       @close="onAddProductModalCancel" @confirm="onAddProductModalConfrim"> 
      <template #modal-body-content-bottom>
        <p class="modal-text-body-content-bottom"> คุณต้องการลบ ตัวเลือกสินค้า <br>
        '{{}}' ใช่หรือไม่</p>
      </template>
      <template #first-button>
        <ssk-button class="cancel-button" variant="outline" themeColor="black" Size="md" >
         ใช่ต้องการลบ
        </ssk-button>
      </template>
      <template #second-button>
        <ssk-button class="cancel-button" variant="solid" themeColor="primary" Size="md" >
         ไม่ อยู่หน้านี้ต่อ
        </ssk-button>
      </template>
    </ConfirmModel>

  </section>
</template>

<script setup lang="ts">
import { useAddProduct } from "@/stores/AddProduct/AddProductModule"
import CenterContainer from '../components/basecomponents/CenterContainer.vue';
import SubmitCancelContainer from '../components/basecomponents/SubmitCancelContainer.vue'
import ConfirmModel from '@/components/modals/ConfirmCancelModel.vue'
import ProductImages from '@/components/products/ProductImages.vue'
import ProductInfo from '@/components/products/ProductInfo.vue'
import ProductCat from '@/components/products/ProductCat.vue'
import ProductPrice from '@/components/products/ProductPrice.vue'
import ProductVariant from '@/components/products/ProductMulti/ProductVariant.vue'
import { ref, computed } from 'vue'
import type { ProductRequestBody } from 'src/entity/Interface/Product/RequestBody'
import type { ProductImage } from 'src/entity/Interface/Product/RequestBody'
import type { VariantItems } from '@/entity/Type/Product/VariantItems'
import type { ProductVariantItem } from '@/entity/Type/Product/ProductVariant'

const storeAddProduct = useAddProduct();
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
})

const cancleAddProduct2 = ref({
  show: false,
})


function onAddProductModalCancel() {
  cancleAddProduct2.value.show = false;
}

function onAddProductModalConfrim() {
  cancleAddProduct.value.show = false;
}

function onCancelAddProduct() {
  cancleAddProduct2.value.show = true;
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
    price: 0,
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
    metaData: {},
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

.modal-text-body-content-bottom {
  display: flex;
  text-align: center;
  justify-content: center;
  justify-items: center;

}

.bold-text {
  font-weight: bold;
  display: inline;
  /* Ensure the span behaves like inline content */
  margin: 0;
  /* Remove any default margins */
  padding: 0;
  /* Remove any default padding */
  width: 0px;
  height: 0px;
}
</style>
