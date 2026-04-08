<template>
  <div class="center-main-container" v-if="!isTypeError">
    <div class="main-container">
      <div :class="scrollPosition == 0 ? 'navbar-on-top-position' : 'nav-bar'">
        <div class="top-nav-section">
          <div class="header-section">
            <p class="nav-header-text">
              {{ productTypeTitle }}
            </p>
          </div>
          <div class="button-submit-section">
            <ssk-button :themecolor="theme.button.sskTheme" size="md" variant="outline" @click="cancelForm">
              ยกเลิก</ssk-button>
            <ssk-button :themecolor="theme.button.sskTheme" size="md" @click="submitForm"
              :disabled="isButtonSubmitDisabled">
              บันทึกและเผยแพร่</ssk-button>
            <ssk-icon size="lg" name="solid-ellipsis-horizontal" class="solid-ellipsis-horizontal"></ssk-icon>
          </div>
        </div>

        <div class="buttom-nav-section">
          <div class="nav-tab-bar">
            <ul class="nav-tab-bar-ul">
              <li class="nav-tab-bar-li" v-for="(item, index) in listNavBar" :key="index"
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
        <product-assets :image-items="[{ ...defaultTemplateAddImage }]" ref="assetsRefComponent" />
      </div>

      <div ref="variationsRef">
        <product-variants :product-code-prop="''" :prodcut-variant-option-prop="[] as VariantItems[]"
          :prodcut-variant-details-prop="[] as ProductVariantItem[]" ref="productVariantRef"
          :product-physical="isPhysicalProduct" />
      </div>

      <div ref="settingRef">
        <product-setting :product-physical="isPhysicalProduct" ref="productSettingRef" :onEdit="false"
          :productSettingProp="[]" />
      </div>

      <AddProductToast :isOpenToast="isOpenToastError" :is-error="true" />

    </div>

  </div>
  <PageNotFound v-else />

  <CancleModal id="modal-delete1" @close="closeModalCancle" @confirm="navigateToProductList">
    <template #modal-body-content-bottom>
      <p class="modal-text-body-content-bottom-title">
        <span style="font-weight: 500;">ยกเลิกการเพิ่มสินค้า</span>
      </p>
      <p class="modal-text-body-content-bottom">
        ยกเลิกและกลับไปหน้า สินค้าของฉันใช่หรือไม่
      </p>
      <p class="modal-text-body-content-bottom" style="color:#6B7280;">
        ข้อมูลที่กรอกไว้ทั้งหมดจะไม่ได้รับการบันทึก
      </p>
    </template>

    <template #first-button>
      <div class="modal-button">
        <ssk-button class="cancel-button-stay" variant="outline" themeColor="gray" Size="md" fontWeight="medium"
          Width="full" @click="OnCloseFormModel">
          อยู่ต่อ
        </ssk-button>
      </div>
    </template>

    <template #second-button>
      <div class="modal-button">
        <ssk-button class="cancel-button" variant="solid" themeColor="primary" Size="md" fontWeight="medium"
          Width="full" @click="navigateToProductList">
          ยกเลิก
        </ssk-button>
      </div>
    </template>

  </CancleModal>
</template>

<script setup lang='ts'>
import { ref, onMounted, type Ref, computed, onUnmounted } from 'vue'
import { useRouter, useRoute } from 'vue-router';

import ProductAssets from '@/components/products/ProductAssets.vue'
import ProductBasicInfo from '@/components/products/BasicInfo.vue'
import ProductSetting from '@/components/products/ProductSetting.vue'
import ProductVariants from '@/components/products/ProductVariant.vue'
import AddProductToast from '@/components/toast/AddProductToast.vue'
import CancleModal from "@/components/modals/CustomModal.vue"
import PageNotFound from "@/views/PageNotFound.vue"

import { useAddProduct } from "@/stores/AddProduct/AddProductModule"
import { useEditProduct } from '@/stores/EditProduct/EditProductModule'
import { useProductList } from '@/stores/ProductList/ProductListModule'
import { useIframe } from "@/stores/Iframe/Iframe"
import { useToast } from "@/stores/Toast/ToastModule"

import type { VariantItems } from '@/entity/Type/Product/VariantItems'
import type { ProductType } from '@/entity/Type/Product/Product'
import type { ProductVariantItem } from '@/entity/Type/Product/ProductVariant'
import type { ReqProductRequestBody, ReqProductImage } from 'src/entity/Interface/Product/RequestBody'

import { sentEventToParentBrowser } from '@/entity/event/publisher';
import { defaultTemplateAddImage } from '@/utils/defaultValue'
import { usePermission } from '@/stores/roleAndPermission/PermissionModule';
import { PermissionListEnum } from '@/entity/Interface/PiniaStore/permissionState';
import { useTheme } from '@/composable/theme';
import { getReqBodyVariantImage } from '@/utils/common';

defineOptions({
  inheritAttrs: false
})

const theme = useTheme()
const router = useRouter();
const route = useRoute()

const storeAddProduct = useAddProduct();
const storeProductOnEdit = useEditProduct();
const storeIframe = useIframe();
const productListStore = useProductList()
const permissionStore = usePermission()
const toastStore = useToast()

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
const isOpenToastError = ref(false)
const isTypeError = ref(false)

const sectionRefs: Record<string, { name: string; ref: InstanceType<any> | null }> = {
  basicInfo: { name: "ข้อมูลทั่วไป", ref: basicInfoRef },
  assets: { name: "ภาพและไฟล์", ref: assetsRef },
  variations: { name: "ตัวเลือกสินค้า", ref: variationsRef },
  setting: { name: "ตั้งค่าสินค้า", ref: settingRef }
};

onMounted(() => {
  window.addEventListener('scroll', handleScroll);
  initialize()
});

onUnmounted(() => {
  window.removeEventListener('scroll', handleScroll);
});

async function initialize() {
  await permissionStore.checkPermission(PermissionListEnum.CREATE)
  resetTypeCheck()
  basicInfoRefComponent.value?.isvalidateBasicInfoEmpty()
  resetDataInStore()
  checkParamType()
}

function cancelForm() {
  isFormNotFilled.value ? navigateToProductList() : openModalCancel();
}

function checkParamType() {
  const type: unknown = route.params.type
  const typeProductArr: Record<ProductType, true> = { "physical": true, "digital": true, "service": true }

  if (!typeProductArr[type as ProductType]) {
    isTypeError.value = true
  }
}

function resetTypeCheck() {
  isTypeError.value = false

}

function openModalCancel() {
  const appName = storeIframe.appName
  if (appName) {
    openModalCancelOtherPlatform()
  } else {
    openModalCancelPIS()
  }
}

function openModalCancelOtherPlatform() {
  const topic = 'pis.product.cancel.add';
  const sender = 'pis.product';
  const payload = {
    "modal": {
      "message": "ยกเลิกการเพิ่มสินค้า \n ยกเลิกและกลับไปหน้า สินค้าของฉันใช่หรือไม่",
      "icon": {
        "name": "warning",
        "color": "ssk-color-red"
      },
      warningText: "ข้อมูลที่กรอกไว้ทั้งหมดจะไม่ได้รับการบันทึก"
    }
  }

  sentEventToParentBrowser(topic, sender, payload)
}

function openModalCancelPIS() {
  const modalDelete1 = document.getElementById("modal-delete1")
  const isShow = modalDelete1?.hasAttribute('show')
  if (modalDelete1 && !isShow) modalDelete1?.setAttribute('show', '')
}

function closeModalCancle() {
  const modalDelete1 = document.getElementById("modal-delete1")
  modalDelete1?.removeAttribute("show")
}

function navigateToProductList() {
  const isPIS = storeIframe.appName === ""
  if (isPIS) {
    navigateToProductListPIS()
    return
  }

  navigateToProductListOtherPlatform()
}

function navigateToProductListPIS() {
  productListStore.RESET_PRODUCT_FILTER_KEYWORD()
  productListStore.RESET_PRODUCT_FILTER_TYPE()
  resetPagination()
  resetStoreAdd()

  router.push({ path: '/product-list', query: { ref_id: storeIframe.refId } });
}

function navigateToProductListOtherPlatform() {
  const url = new URL(storeIframe.pageMyProduct as string)
  const data = {
    topic: 'pis.product.redirect',
    sender: 'pis.product',
    payload: { origin: url.origin, path: url.pathname }
  }
  window.parent.postMessage(JSON.stringify(data), '*');
}

function OnCloseFormModel() {
  const modalDelete1 = document.getElementById("modal-delete1")
  modalDelete1?.removeAttribute("show")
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
    onSubmitFormSuccess()
  } catch (error) {
    onSubmitFormError()
    return error;
  }
}

function onSubmitFormSuccess() {
  resetPagination();
  resetProductListStore();
  resetDataInStore()
  openToastSuccess()
}

function onSubmitFormError() {
  const otherPlatform = storeIframe.appName;

  if (otherPlatform) {
    openToastOtherPlatform(toastStore.GET_TOAST_MESSAGE('addProduct', false), false);
    return
  }

  openToastErrorPIS();
}

function createRequestBody() {
  const images: ReqProductImage[] = storeAddProduct.productImages.map((image: any) => ({
    id: image.id,
    image_url: image.image_url,
  }));

  const requestBody: ReqProductRequestBody = {
    name: storeAddProduct.productName,
    code: storeAddProduct.productCode,
    description: storeAddProduct.productDescription,
    tag: storeAddProduct.productTag,
    unit: storeAddProduct.productUnit,
    price: storeAddProduct.isOnSingleVariantProduct ? storeAddProduct.productPrice : 0,
    sku: storeAddProduct.isOnSingleVariantProduct ? storeAddProduct.productCode : "",
    barcode: storeAddProduct.isOnSingleVariantProduct ? storeAddProduct.productBarCode : "",
    stock: storeAddProduct.isOnSingleVariantProduct ? storeAddProduct.productStock : 0,
    images: images,
    variant: Object.values(storeAddProduct.productVariant).map((variant) => ({
      name: variant.name,
      barcode: variant.barcode,
      sku: variant.sku,
      stock: variant.stock ? parseInt(variant.stock) : 0,
      price: parseFloat(variant.price),
      images: getReqBodyVariantImage(variant.images),
      available: variant.available,
      variant_combination: variant.variant_combination,
    })),
    variant_option: Object.values(storeAddProduct.productMainVariant).map((value) => ({
      key: value.variant,
      values: value.subVariant
    })),
    customer_inputs: storeAddProduct.productSetting,
    type: productType.value as string,
    ref_id: storeIframe.refId,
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
  isOpenToastError.value = false;
  storeAddProduct.SET_IS_OPEN_TOAST_ADD_PRODUCT(false)
}

function openToastSuccess() {
  const otherPlatform = storeIframe.appName;
  const pageMyProudct = storeIframe.pageMyProduct;

  if (otherPlatform) {
    redicrectOtherPlatform(pageMyProudct as string);
    openToastOtherPlatform(toastStore.GET_TOAST_MESSAGE('addProduct', true));
    return
  }

  openToastSuccessPIS();
}


async function openToastSuccessPIS() {
  router.push({ path: '/product-list', query: { ref_id: storeIframe.refId } });

  storeAddProduct.SET_IS_OPEN_TOAST_ADD_PRODUCT(true)

  setTimeout(() => {
    onCloseToastAddProduct()
  }, 3000);
}

async function openToastErrorPIS() {
  isOpenToastError.value = true;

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

function openToastOtherPlatform(msg: string, isSuccess: boolean = true) {
  const topic = "pis.product.create";
  const sender = 'pis.product';
  const payload = {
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

  sentEventToParentBrowser(topic, sender, payload)
}

function redicrectOtherPlatform(routeAddProduct: string) {
  const url = new URL(routeAddProduct as string)
  const topic = 'pis.product.redirect';
  const sender = 'pis.product';
  const payload = { origin: url.origin, path: url.pathname }

  sentEventToParentBrowser(topic, sender, payload)
}

function resetPagination() {
  productListStore.SET_PRODUCT_FILTER_OFFSET(0);
  productListStore.RESET_CURRENT_PAGE();
}

function resetProductListStore() {
  productListStore.RESET_PRODUCT_FILTER_KEYWORD()
  productListStore.RESET_PRODUCT_FILTER_TYPE()
}

function resetDataInStore() {
  resetStoreAdd()
  resetStoreEdit()
}

function resetStoreAdd() {
  storeAddProduct.SET_PRODUCT_NAME("")
  storeAddProduct.SET_PRODUCT_DESCRIPTION("")
  storeAddProduct.SET_PRODUCT_TAG([])
  storeAddProduct.SET_PRODUCT_UNIT("")
  storeAddProduct.SET_PRODUCT_IMAGE_ARRAY([])
  storeAddProduct.SET_PRODUCT_MAIN_VARIANT([])
  storeAddProduct.SET_PRODUCT_SETTING([])
  storeAddProduct.SET_PRODUCT_BARCODE("")
  storeAddProduct.SET_PRODUCT_STOCK(0)
  storeAddProduct.SET_PRODUCT_PRICE("0")
  storeAddProduct.SET_IS_ON_SINGLE_VARIANTS(true)
}

function resetStoreEdit() {
  storeProductOnEdit.SET_PRODUCT_NAME("")
  storeProductOnEdit.SET_PRODUCT_DESCRIPTION("")
  storeProductOnEdit.SET_PRODUCT_TAG([])
  storeProductOnEdit.SET_PRODUCT_UNIT("")
  storeProductOnEdit.SET_PRODUCT_IMAGE_ARRAY([])
  storeProductOnEdit.SET_PRODUCT_MAIN_VARIANT([])
  storeProductOnEdit.SET_PRODUCT_SETTING([])
  storeProductOnEdit.SET_PRODUCT_BARCODE("")
  storeProductOnEdit.SET_PRODUCT_STOCK(0)
  storeProductOnEdit.SET_PRODUCT_PRICE("0")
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

.modal-text-body-content-bottom-title {
  font-family: DB HeaventRounded;
  font-size: 28px;
  font-weight: 500;
  line-height: 28px;
  text-align: center;

}

.modal-text-body-content-bottom {
  font-family: DB HeaventRounded;
  font-size: 24px;
  font-weight: 400;
  line-height: 24px;
  text-align: center;
  padding-top: 16px;
}

.cancel-button-stay {
  font-family: DB HeaventRounded;
  font-size: 24px;
  font-weight: 500;
  line-height: 24px;
  font-family: DB HeaventRounded;
  font-size: 24px;
  font-weight: 400;
  line-height: 24px;
  text-align: center;
  padding-top: 16px;
}

.cancel-button-stay {
  font-family: DB HeaventRounded;
  font-size: 24px;
  font-weight: 500;
  line-height: 24px;
  text-align: center;
}

.modal-button {
  width: 168px;
  height: 40px;
}
</style>