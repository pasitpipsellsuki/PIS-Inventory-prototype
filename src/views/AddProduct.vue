<template>
  <div class="center-main-container">
    <div class="main-container">
      <div :class="scrollPosition == 0 ? 'navbar-on-top-position' : 'nav-bar'">
        <div class="top-nav-section">
          <div class="header-section">
            <p class="nav-header-text">
              {{ productTypeTitle }}
            </p>
          </div>
          <div class="button-submit-section">
            <ssk-button themecolor="secondary" size="md" variant="outline" @click="onCancelForm"> ยกเลิก</ssk-button>
            <ssk-button themecolor="secondary" size="md" @click="submitForm" :disabled="isButtonSubmitDisabled">
              บันทึกและเผยแพร่</ssk-button>
            <ssk-icon size="lg" name="solid-ellipsis-horizontal" class="solid-ellipsis-horizontal"></ssk-icon>
          </div>
        </div>

        <div class="buttom-nav-section">
          <div class="nav-tab-bar">
            <ul class="nav-tab-bar-ul">
              <li class="nav-tab-bar-li" v-for="(item, index) in  listNavBar " :key="index"
                :class="{ 'nav-tab-bar-li-hovered': hoveredItem === listNavBar[index] }" @click="scrollToSection(item)">
                {{ sectionRefs[item].name }}
              </li>
            </ul>
          </div>
        </div>
      </div>

      <div ref="basicInfoRef">
        <product-basic-info ref="basicInfoRefComponent" />
      </div>

      <div ref="assetsRef">
        <product-assets :image-items="[{ id_index: 0, id: 1, content: 'add-image-template', img_url: '' }]"
          ref="assetsRefComponent" />
      </div>

      <div ref="variationsRef">
        <product-variants :product-code-prop="''" :prodcut-variant-option-prop="[] as VariantItems[]"
          :prodcut-variant-details-prop="[] as ProductVariantItem[]" ref="productVariantRef"
          @openModal="onOpenModalDeleteVariant" :product-physical="isPhysicalProduct" />
      </div>

      <div ref="settingRef">
        <product-setting :product-physical="isPhysicalProduct" ref="productSettingRef"
          @openModal="onOpenModalDeleteSetting" :onEdit="false" :productSettingProp="[]"
          :productDeliveryMethodProp="''" />
      </div>

      <AddProductToast :isOpenToast="isOpenToastAddProduct" />

    </div>

  </div>

  <ConfirmModel :isOpenModal="cancelModelOnFilledForm.show" @close="OnCloseFormModel"
    @confirm="onConfirmCancelFormModel">
    <template #modal-body-content-bottom>
      <p class="modal-text-body-content-bottom">
        คุณต้องการ <span style="font-weight: 500;">ยกเลิก</span> เพื่อกลับไป
        <br>หน้า <span style="font-weight: 500;">สินค้าของฉัน</span> หรือไม่
      </p>
      <p class="modal-text-body-content-bottom" style="padding-top: 24px; color:#E11D48 ;">
        <span style="font-weight: 500;">ข้อมูลที่กรอกไว้ทั้งหมดจะไม่ได้รับการบันทึก</span>
      </p>
    </template>

    <template #first-button>
      <ssk-button class="cancel-button" variant="solid" themeColor="error" Size="md" @click="onConfirmCancelFormModel">
        กลับไปหน้า สินค้าของฉัน
      </ssk-button>

    </template>

    <template #second-button>
      <ssk-button class="cancel-button" variant="outline" themeColor="gray" Size="md" @click="OnCloseFormModel">
        ไม่ อยู่หน้านี้ต่อ
      </ssk-button>
    </template>
  </ConfirmModel>

  <ConfirmModel :isOpenModal="cancelModelOnEmptyForm.show" @close="OnCloseFormModel"
    @confirm="OnConfirmGoToProductList">

    <template #modal-body-content-bottom>
      <p class="modal-text-body-content-bottom"> คุณต้องการ <span style="font-weight: 500;">ยกเลิก</span> เพื่อกลับไป
        <br>หน้า <span style="font-weight: 500;">สินค้าของฉัน</span> หรือไม่
      </p>
    </template>

    <template #first-button>
      <ssk-button class="cancel-button" variant="solid" themeColor="error" Size="md" @click="OnConfirmGoToProductList">
        กลับไปหน้า สินค้าของฉัน
      </ssk-button>

    </template>

    <template #second-button>
      <ssk-button class="cancel-button" variant="outline" themeColor="gray" Size="md" @click="OnCloseFormModel">
        ไม่ อยู่หน้านี้ต่อ
      </ssk-button>
    </template>
  </ConfirmModel>

  <ConfirmModel :isOpenModal="modalOnDeleteVariant.show" @close="closeModalOnDeleteVariant"
    @confirm="confrimModalOnDeleteVariant">

    <template #modal-body-content-bottom>
      <div class="modal-text-body-content-bottom" style="display: flex; flex-direction: column; align-items: center;">
        <p><span style="font-weight: 500;">คุณต้องการลบ</span> Variant นี้ ใช่หรือไม่</p>
      </div>
    </template>

    <template #first-button>
      <ssk-button class="cancel-button" variant="outline" themeColor="gray" Size="md"
        @click="closeModalOnDeleteVariant">
        ไม่ต้องการ
      </ssk-button>
    </template>

    <template #second-button>
      <ssk-button class="cancel-button" variant="solid" themeColor="primary" Size="md"
        @click="confrimModalOnDeleteVariant">
        ใช่ ต้องการลบ
      </ssk-button>
    </template>
  </ConfirmModel>

  <ConfirmModel :isOpenModal="modalOnDeleteSetting.show" @close="closeModalOnDeleteSetting"
    @confirm="confrimModalOnDeleteSetting">

    <template #modal-body-content-bottom>
      <div class="modal-text-body-content-bottom" style="display: flex; flex-direction: column; align-items: center;">
        <p><span style="font-weight: 500;">คุณต้องการลบ</span> Setting นี้ ใช่หรือไม่</p>
      </div>
    </template>

    <template #first-button>
      <ssk-button class="cancel-button" variant="outline" themeColor="gray" Size="md"
        @click="closeModalOnDeleteSetting">
        ไม่ต้องการ
      </ssk-button>
    </template>

    <template #second-button>
      <ssk-button class="cancel-button" variant="solid" themeColor="primary" Size="md"
        @click="confrimModalOnDeleteSetting">
        ใช่ ต้องการลบ
      </ssk-button>
    </template>
  </ConfirmModel>
</template>

<script setup lang='ts'>

import ProductAssets from '@/components/products/ProductAssets.vue'
import ProductBasicInfo from '@/components/products/BasicInfo.vue'
import ProductSetting from '@/components/products/ProductSetting.vue'
import ProductVariants from '@/components/products/ProductVariant.vue'
import AddProductToast from '@/components/toast/AddProductToast.vue'
import type { VariantItems } from '@/entity/Type/Product/VariantItems'
import type { ProductVariantItem } from '@/entity/Type/Product/ProductVariant'
import type { ProductImage } from 'src/entity/Interface/Product/RequestBody'
import { useAddProduct } from "@/stores/AddProduct/AddProductModule"
import { useEditProduct } from '@/stores/EditProduct/EditProductModule'
import { useProductList } from '@/stores/ProductList/ProductListModule'

import { useIframe } from "@/stores/Iframe/Iframe"
import { ref, onMounted, type Ref, computed, onUnmounted } from 'vue'
import type { ProductRequestBody } from 'src/entity/Interface/Product/RequestBody'
import ConfirmModel from '@/components/modals/ConfirmCancelModel.vue'
import { useRouter, useRoute } from 'vue-router';
import { onClickOutside } from '@vueuse/core'

defineOptions({
  inheritAttrs: false
})

const router = useRouter();
const route = useRoute()

const storeAddProduct = useAddProduct();
const storeProductOnEdit = useEditProduct();
const storeIframe = useIframe();
const productListStore = useProductList()

const listNavBar = ["basicInfo", "assets", "variations", "setting"]
const hoveredItem = ref<string | null>('basicInfo');

const productType = ref(route.params.type);
const productTypeText = (productType.value as string).charAt(0).toUpperCase() + (productType.value as string).slice(1);
const productTypeTitle = computed(() => productTypeText === "Service" ? "เพิ่มบริการ " + productTypeText : "เพิ่มสินค้า " + productTypeText)

const isPhysicalProduct = computed(() => {
  return productType.value === "physical";
});

const basicInfoRef: Ref<HTMLElement | null> = ref(null);
const assetsRef: Ref<HTMLElement | null> = ref(null);
const variationsRef: Ref<HTMLElement | null> = ref(null);
const settingRef: Ref<HTMLElement | null> = ref(null);

const assetsRefComponent = ref<InstanceType<typeof ProductAssets> | null>(null)
const basicInfoRefComponent = ref<InstanceType<typeof ProductBasicInfo> | null>(null)
const productVariantRef = ref<InstanceType<typeof ProductVariants> | null>(null)
const productSettingRef = ref<InstanceType<typeof ProductSetting> | null>(null)

const scrollPosition = ref(window.scrollY)
const isOpenToastAddProduct = ref(false)

let page_my_product: string;

const sectionRefs: Record<string, { name: string; ref: InstanceType<any> | null }> = {
  basicInfo: { name: "ข้อมูลทั่วไป", ref: basicInfoRef },
  assets: { name: "ภาพและไฟล์", ref: assetsRef },
  variations: { name: "ตัวเลือกสินค้า", ref: variationsRef },
  setting: { name: "ตั้งค่าสินค้า", ref: settingRef }
};

const cancelModelOnFilledForm = ref({
  show: false
})

const cancelModelOnEmptyForm = ref({
  show: false
})

const modalOnDeleteSetting = ref({ show: false, index: 0 })

const modalOnDeleteVariant = ref({ show: false, index: 0 })

onMounted(() => {
  window.addEventListener('scroll', handleScroll);
  initialize()
});

onUnmounted(() => {
  window.removeEventListener('scroll', handleScroll);
});

function initialize() {
  basicInfoRefComponent.value?.isvalidateBasicInfoEmpty()
  resetDataInStore()
}

function onCancelForm() {
  const isFormFilled = isFormNotFilled.value
  const appName = storeIframe.appName
  if (appName) {
    let data = {}
    if (isFormFilled) {
      data = {
        topic: 'pis.product.cancel.add',
        sender: 'pis.product',
        payload: {
          "modal": {
            "message": "คุณต้องการ ยกเลิก เพื่อกลับไป \nหน้า สินค้าของฉัน หรือไม่",
            "icon": {
              "name": "warning",
              "color": "ssk-color-red"
            },
          }
        }
      }
    } else {
      data = {
        topic: 'pis.product.cancel.add',
        sender: 'pis.product',
        payload: {
          "modal": {
            "message": "คุณต้องการ ยกเลิก เพื่อกลับไป \nหน้า สินค้าของฉัน หรือไม่",
            "icon": {
              "name": "warning",
              "color": "ssk-color-red"
            },
            warningText: "ข้อมูลที่กรอกไว้ทั้งหมดจะไม่ได้รับการบันทึก"
          }
        }
      }
    }

    window.parent.postMessage(JSON.stringify(data), '*');
  } else {
    if (isFormFilled) {
      cancelModelOnEmptyForm.value.show = true;
    } else {
      cancelModelOnFilledForm.value.show = true
    }
  }
}

function onConfirmCancelFormModel() {
  resetPagination()

  cancelModelOnFilledForm.value.show = false;
  cancelModelOnEmptyForm.value.show = false;

  storeAddProduct.productName = "";
  storeAddProduct.productDescription = "";
  storeAddProduct.productTag = [];
  storeAddProduct.productUnit = "";
  storeAddProduct.productMainVariant = [] as VariantItems[]
  storeAddProduct.productImages = [] as ProductImage[]
  storeAddProduct.productSetting = [] as any

  router.push('/product-list');
}

function OnCloseFormModel() {
  cancelModelOnFilledForm.value.show = false
  cancelModelOnEmptyForm.value.show = false;
}

function OnConfirmGoToProductList() {
  resetPagination()

  cancelModelOnFilledForm.value.show = false;
  cancelModelOnEmptyForm.value.show = false;

  storeAddProduct.productName = "";
  storeAddProduct.productDescription = "";
  storeAddProduct.productTag = [];
  storeAddProduct.productUnit = "";
  storeAddProduct.productMainVariant = [] as VariantItems[]
  storeAddProduct.productImages = [] as ProductImage[]
  storeAddProduct.productSetting = [] as any

  router.push('/product-list');
}

const scrollToSection = (sectionName: string) => {
  const sectionRef = getSectionRef(sectionName);
  const offSetNavBar = 160;

  if (sectionRef && sectionRef.value) {
    const topOffset = sectionRef.value.getBoundingClientRect().top + window.scrollY - offSetNavBar;
    window.scrollTo({ top: topOffset, behavior: 'smooth' });
  }
};

const getSectionRef = (sectionName: string): Ref<HTMLElement | null> => {
  switch (sectionName) {
    case 'basicInfo':
      return basicInfoRef;
    case 'assets':
      return assetsRef;
    case 'variations':
      return variationsRef;
    case 'setting':
      return settingRef;
    default:
      return basicInfoRef;
  }
};

const handleScroll = () => {

  scrollPosition.value = window.scrollY;
  const offSetNavBar = 500;

  for (const [sectionName, { ref }] of Object.entries(sectionRefs)) {
    const sectionRef = ref as Ref<HTMLElement | null>;
    if (sectionRef.value) {
      const sectionTop = sectionRef.value.getBoundingClientRect().top + window.scrollY - offSetNavBar;

      if (scrollPosition.value >= sectionTop && scrollPosition.value < sectionTop + sectionRef.value.clientHeight) {
        hoveredItem.value = sectionName;
      }
    }
  }
};

function submitForm() {
  onSubmitForm();
}

async function onSubmitForm() {
  try {
    const requestBody = createRequestBody();
    await storeAddProduct.addProduct(requestBody);
  } catch (error) {
    onSaveProduct("บันทึกข้อมูลสินค้า / บริการใหม่ไม่สำเร็จ", false);
    return error;
  } finally {
    const appName = storeIframe.appName;
    const page_my_product = storeIframe.page_my_product;

    resetPagination();
    storeAddProduct.productImages = [];

    if (appName) {
      onRedirect(page_my_product as string);
      onSaveProduct("บันทึกข้อมูลสินค้า / บริการใหม่สำเร็จ");
    } else {
      onOpenToastAddProduct();
    }
  }
}


function createRequestBody() {
  const appName = storeIframe.appName

  const images: ProductImage[] = storeAddProduct.productImages.map((image: any) => ({
    id: image.id,
    image_url: image.image_url,
  }));

  const requestBody: ProductRequestBody = {
    name: storeAddProduct.productName,
    code: storeAddProduct.productCode,
    description: storeAddProduct.productDescription,
    tag: storeAddProduct.productTag,
    unit: storeAddProduct.productUnit,
    price: storeAddProduct.isOnSingleVariantProduct ? storeAddProduct.productPrice : 0,
    categoryId: "",
    sku: storeAddProduct.isOnSingleVariantProduct ? storeAddProduct.productCode : "",
    barcode: storeAddProduct.isOnSingleVariantProduct ? storeAddProduct.productBarCode : "",
    stock: storeAddProduct.isOnSingleVariantProduct ? storeAddProduct.productStock : "",
    images: images,
    variant: Object.values(storeAddProduct.productVariant).map((variant) => ({
      name: variant.name,
      barcode: variant.barcode,
      sku: variant.sku,
      stock: variant.stock,
      price: parseFloat(variant.price),
      images: variant.images,
      available: variant.available,
      variant_combination: variant.variant_combination,
    })),
    variant_option: Object.values(storeAddProduct.productMainVariant).map((value) => ({
      key: value.variant,
      values: value.subVariant,
      type: 'input-text'
    })),
    delivery_method: storeAddProduct.productDeliveryMethod,
    customer_inputs: storeAddProduct.productSetting,
    metaData: {},
    type: productType.value as string,
    company_id: appName ? storeIframe.companyId : 'PISCompanyID',
    store_id: appName ? storeIframe.storeId : 'PISStoreID',
    sku_running_number: storeAddProduct.skuRunningNumber,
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

const isButtonSubmitDisabled = computed(() => {
  const isImagesComplete = !(
    assetsRefComponent.value?.productImagesValidation?.isErrorTemplateExist ||
    assetsRefComponent.value?.productImagesValidation?.isOnUploadProgressTemplateExist
  )

  const isBasicInfoComplete = basicInfoRefComponent.value?.isvalidateBasicInfoEmpty()

  const isVariantInfoComplete = !!(
    productVariantRef.value?.validateProductOptionVariant()
  )
  const isProductCodeIsValid = productVariantRef.value?.validateProductCode('notVaraintsComponentInteraction')

  const isSettingComplete = productSettingRef.value?.validateProductSetting()

  return (!isImagesComplete || !isBasicInfoComplete || !isVariantInfoComplete || !isSettingComplete || !isProductCodeIsValid);

});

function onCloseToastAddProduct() {
  isOpenToastAddProduct.value = false;
  storeAddProduct.SET_IS_OPEN_TOAST_ADD_PRODUCT(false)
}

async function onOpenToastAddProduct() {
  router.push("/product-list")

  isOpenToastAddProduct.value = true
  storeAddProduct.SET_IS_OPEN_TOAST_ADD_PRODUCT(true)

  setTimeout(() => {
    onCloseToastAddProduct()
  }, 3000);
}


const isFormNotFilled = computed(() => {

  const isbasicInfoSectionEmpty =
    storeAddProduct.productName === "" &&
    storeAddProduct.productDescription === "" &&
    storeAddProduct.productTag.length == 0 &&
    storeAddProduct.productUnit === "";
  const isVariantionSectionEmpty =
    storeAddProduct.productMainVariant.length === 0

  const isAssetsSectionEmpty =
    storeAddProduct.productImages.length === 0

  const isSettingSectionEmpty =
    storeAddProduct.productSetting.length === 0

  return isbasicInfoSectionEmpty && isVariantionSectionEmpty && isAssetsSectionEmpty && isSettingSectionEmpty
});

function onOpenModalDeleteVariant(index: number) {
  modalOnDeleteVariant.value.show = true;
  modalOnDeleteVariant.value.index = index
}

function confrimModalOnDeleteVariant() {
  productVariantRef.value?.confirmDeleteProductVariant(modalOnDeleteVariant.value.index)
  closeModalOnDeleteVariant()
}

function closeModalOnDeleteVariant() {
  modalOnDeleteVariant.value.show = false;
  modalOnDeleteVariant.value.index = 0
}

function onOpenModalDeleteSetting(index: number) {
  modalOnDeleteSetting.value.show = true;
  modalOnDeleteSetting.value.index = index
}

function confrimModalOnDeleteSetting() {
  productSettingRef.value?.confirmDeleteCustomerInput(modalOnDeleteSetting.value.index)
  closeModalOnDeleteSetting()
}

function closeModalOnDeleteSetting() {
  modalOnDeleteSetting.value.show = false;
  modalOnDeleteSetting.value.index = 0
}

function onSaveProduct(msg: string, isSuccess: boolean = true) {
  window.parent.postMessage(JSON.stringify({
    topic: "pis.product.create",
    sender: "pis.product",
    payload: {
      "toast": {
        "message": msg,
        "type": isSuccess ? "success" : "error", // warning, error, info,                 
        "icon": {
          "style": "round",
          "color": isSuccess ? "success" : "danger",
          "icon": "solid-exclamation-circle"
        }
      }
    }
  }), "*");
}

function onRedirect(page_add_product: string) {
  const url = new URL(page_add_product as string)
  const data = {
    topic: 'pis.product.redirect',
    sender: 'pis.product',
    payload: { origin: url.origin, path: url.pathname }
  }
  window.parent.postMessage(JSON.stringify(data), '*');
}

function resetPagination() {
  productListStore.SET_PRODUCT_FILTER_OFFSET(0);
  productListStore.RESET_CURRENT_PAGE();
}

function resetDataInStore() {
  storeAddProduct.productBarCode = "";
  storeAddProduct.productStock = "";
  storeAddProduct.productPrice = 0;
  storeAddProduct.SET_IS_ON_SINGLE_VARIANTS(true)

  storeProductOnEdit.productBarCode = "";
  storeProductOnEdit.productStock = "";
  storeProductOnEdit.productPrice = 0;
}
</script>

<style scoped>
.main-container {
  width: 1128px;

  display: inline-flex;
  padding: var(--Measurement-0, 180px) var(--space-40x, 40px) var(--space-32x, 32px) var(--space-40x, 40px);
  flex-direction: column;
  align-items: center;
  gap: var(--space-24x, 24px);

  border-radius: var(--Measurement-0, 0px);
  background: var(--color-bg-default, #FFF);
}

.topic-info {
  display: flex;
  width: 984px;
  flex-direction: column;
  align-items: flex-start;
  background: var(--color-bg-default, #FFF);
}

.input-1 {
  width: 200px;
}

.nav-bar {
  display: flex;
  width: 1048px;
  padding: var(--space-32x, 32px) var(--space-24x, 24px) var(--space-16x, 16px) var(--space-24x, 24px);
  flex-direction: column;
  justify-content: center;
  align-items: center;
  gap: var(--space-24x, 24px);

  background: var(--color-bg-default, #FFF);
  box-shadow: 0px 0px 0px 0px rgba(17, 24, 39, 0.09), 0px 1px 2px 0px rgba(17, 24, 39, 0.07), 0px 3px 3px 0px rgba(17, 24, 39, 0.05), 0px 7px 4px 0px rgba(17, 24, 39, 0.03), 0px 12px 5px 0px rgba(17, 24, 39, 0.01), 0px 19px 5px 0px rgba(17, 24, 39, 0.00);


  position: fixed;
  top: 0;
  z-index: 2;
}

.navbar-on-top-position {
  display: flex;
  width: 1048px;
  padding: var(--space-32x, 32px) var(--space-24x, 24px) var(--space-16x, 16px) var(--space-24x, 24px);
  flex-direction: column;
  justify-content: center;
  align-items: center;
  gap: var(--space-24x, 24px);

  background: var(--color-bg-default, #FFF);

  position: fixed;
  top: 0;
  z-index: 2;
}

.top-nav-section {
  width: 100%;
  display: flex;
  flex-direction: row;
  justify-content: space-between;
}

.nav-header-text {
  color: var(--Black, var(--Base-Color-Gray-1000, #000));

  font-family: "DB HeaventRounded";
  font-size: 36px;
  font-style: normal;
  font-weight: 700;
  line-height: 100%;
}

.button-submit-section {
  display: flex;
  gap: 8px;
}

.nav-tab-bar {
  display: flex;
  flex-direction: row;
}

.nav-tab-bar-ul {
  display: flex;
  list-style: none;
  height: 44px;
  padding: 0;
  border-bottom: 1px solid #E5E7EB;

}

.nav-tab-bar-li {

  width: auto;
  height: 100%;
  padding-left: 16px;
  padding-right: 16px;

  display: flex;
  align-self: center;
  align-items: center;

  color: var(--color-text-default, #1F2937);
  font-family: "DB HeaventRounded";
  font-size: 24px;
  font-style: normal;
  font-weight: 400;
  line-height: 100%;


}

.nav-tab-bar-li-hovered {
  border-bottom: 3px solid #32A9FF;
  color: #32A9FF;
  cursor: pointer;
}

.nav-tab-bar-li:hover {
  border-bottom: 3px solid #32A9FF;
  color: #32A9FF;
  cursor: pointer;
}

.solid-ellipsis-horizontal {
  display: flex;
  align-self: center;
  padding-right: 8px;
  padding-left: 8px;
}

.solid-ellipsis-horizontal:hover {
  cursor: pointer;
}

.li-ssk-text {
  color: #32A9FF;
}

.li-ssk-text:hover {
  cursor: pointer;
}

.ssk-toast {
  width: 1040px;
  height: 60px;
  position: absolute;
  left: 0px;
  top: 30px;
}

.text-in-toast {
  font-family: DB HeaventRounded;
  font-size: 24px;
  font-weight: 500;
  line-height: 24px;
  letter-spacing: 0em;
  text-align: left;

}

.modal-text-body-content-bottom {
  text-align: center;
}
</style>