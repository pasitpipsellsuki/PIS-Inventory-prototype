<template>
  <div class="center-main-container" v-if="isHaveProduct">
    <div class="main-container">
      <div :class="scrollPosition == 0 ? 'navbar-on-top-position' : 'nav-bar'">
        <div class="top-nav-section">
          <div class="header-section">
            <p class="nav-header-text" style="text-transform: capitalize;">
              {{ productTypeTitle }}
            </p>
          </div>
          <div class="button-submit-section">
            <ssk-button :themecolor="themeColorMain" size="md" variant="outline" @click="cancelForm">
              ยกเลิก</ssk-button>
            <ssk-button :themecolor="themeColorMain" size="md" @click="submitForm" :disabled="isButtonSubmitDisabled">
              บันทึกการแก้ไข</ssk-button>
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
        <product-basic-info ref="basicInfoRefComponent" v-if="(
          storeProductOnEdit.productItemById.productName &&
          storeProductOnEdit.productItemById.productDescription
        )
        " :onEdit="true" :product-name-prop="storeProductOnEdit.productItemById.productName"
          :product-unit-prop="storeProductOnEdit.productItemById.productUnit"
          :product-description-prop="storeProductOnEdit.productItemById.productDescription"
          :product-tags-prop="storeProductOnEdit.productItemById.productTags" />
      </div>

      <div ref="assetsRef">
        <product-assets v-if="storeProductOnEdit.productItemById.productImage"
          :image-items="storeProductOnEdit.productItemById.productImage.length === 9 ? [...storeProductOnEdit.productItemById.productImage] : [...storeProductOnEdit.productItemById.productImage, { ...defaultTemplateAddImage }]"
          ref="assetsRefComponent" :onEdit="true" @on-delete-image="onDeleteImageInAssetsComponent" />
      </div>

      <div ref="variationsRef">
        <product-variants v-if="storeProductOnEdit.productItemById.productCode && variantDetailsProp !== null"
          :on-edit="true" :product-code-prop="storeProductOnEdit.productItemById.productCode"
          :prodcut-variant-option-prop="storeProductOnEdit.productItemById.productVariantOption"
          :prodcut-variant-details-prop="variantDetailsProp" ref="productVariantRef"
          :product-id-prop="storeProductOnEdit.productItemById.id"
          :product-barcode-prop="storeProductOnEdit.productItemById.productBarcode"
          :product-stock-prop="storeProductOnEdit.productItemById.productStock"
          :product-price-prop="storeProductOnEdit.productItemById.productPrice" :product-physical="isPhysicalProduct" />
      </div>

      <div ref="settingRef">
        <product-setting ref="productSettingRef" v-if="settingProp !== null && isPhysicalProduct !== null"
          :onEdit="true" :productPhysical="isPhysicalProduct" :productSettingProp="settingProp" />
      </div>
    </div>

    <EditProductToast :isOpenToast="isOpenToastError" :is-error="true" />

  </div>
  <PageNotFoundVue v-else />

  <!-- Modal cancel -->
  <CustomModal :show-modal="modalCancel.show" :id="modalCancel.id" @close="closeModalCancle"
    @confirm="onConfirmCancelFormModel">
    <template #modal-body>
      <p class="modal-text-body-content-bottom-title">
        <span style="font-weight: 500;">ยกเลิกการแก้ไขสินค้า</span>
      </p>
      <p class="modal-text-body-content-bottom">
        ยกเลิกและกลับไปหน้า สินค้าของฉันใช่หรือไม่
      </p>
      <p class="modal-text-body-content-bottom" style="color:#6B7280;">
        ข้อมูลที่กรอกไว้ทั้งหมดจะไม่ได้รับการบันทึก
      </p>
    </template>

    <template #modal-footer>
      <section style="width: 100%;display: flex; justify-content: space-between;">
        <div class="modal-button">
          <ssk-button class="cancel-button-stay" variant="outline" themeColor="gray" Size="md" fontWeight="medium"
            Width="full" @click="closeModalCancle">
            อยู่ต่อ
          </ssk-button>
        </div>

        <div class="modal-button">
          <ssk-button class="cancel-button" variant="solid" themeColor="primary" Size="md" fontWeight="medium"
            Width="full" @click="onConfirmCancelFormModel">
            ยกเลิก
          </ssk-button>
        </div>
      </section>
    </template>
  </CustomModal>

  <!-- Modal conflict verion -->
  <CustomModal :show-modal="modalConflictVersion.show" :id="modalConflictVersion.id" @close="closeModalConflictVersion">
    <template #modal-body>
      <div style="text-align: center;">
        <ssk-text size="xl" fontWeight="medium" color="gray.800">
          ข้อมูลสินค้าไม่ใช่เวอร์ชั่นล่าสุด
        </ssk-text>
        <ssk-text size="md" color="gray.800"> กรุณารีเฟรชและตรวจสอบความเปลี่ยนแปลง </ssk-text>
      </div>
    </template>
    <template #modal-footer>
      <div style="width: 100%">
        <ssk-button width="full" variant="solid" themeColor="info" @click="refreshConflictVersion">
          รีเฟรช
        </ssk-button>
      </div>
    </template>

  </CustomModal>


</template>

<script setup lang='ts'>
import { ref, onMounted, type Ref, computed, onUnmounted } from 'vue'
import { useRouter, useRoute } from 'vue-router';

import ProductAssets from '@/components/products/ProductAssets.vue'
import ProductBasicInfo from '@/components/products/BasicInfo.vue'
import ProductSetting from '@/components/products/ProductSetting.vue'
import ProductVariants from '@/components/products/ProductVariant.vue'
import CustomModal from "@/components/modals/CustomModal.vue"
import EditProductToast from '@/components/toast/editProductToast.vue';
import PageNotFoundVue from '@/views/PageNotFound.vue';

import { useAddProduct } from "@/stores/AddProduct/AddProductModule"
import { useIframe } from "@/stores/Iframe/Iframe"
import { useProductList } from '@/stores/ProductList/ProductListModule'
import { useEditProduct } from '@/stores/EditProduct/EditProductModule'
import { useToast } from "@/stores/Toast/ToastModule"

import type { ProductVariantItem } from '@/entity/Type/Product/ProductVariant'
import type { ReqProductRequestBody, ReqProductImage } from 'src/entity/Interface/Product/RequestBody'
import type { SettingItems, storeSettingItems } from '@/entity/Type/Product/SettingItems'
import type { ProductVariantDetails } from '@/entity/Type/Product/ProductVariantDetails'

import { validateEvent } from "@/utils/IFrameEvent/dataEventPayloadValidation";
import { getReqBodyVariantImage } from '@/utils/common';
import { defaultCustomInput, defaultTemplateAddImage } from '@/utils/defaultValue';
import { usePermission } from '@/stores/roleAndPermission/PermissionModule';
import { PermissionListEnum } from '@/entity/Interface/PiniaStore/permissionState';
import { useTheme } from '@/composable/theme';
import { EditProductProvider } from '@/stores/EditProduct/EditProductProvider';
import { sentEventModalConflictVersion, sentEventToParentBrowser } from '@/entity/event/publisher';
import { changeModalBodyStyle } from '@/utils/customStyleSSK/sskModal';

defineOptions({ inheritAttrs: false })
const router = useRouter();
const route = useRoute()
const { themeColorMain } = useTheme()

const storeAddProduct = useAddProduct();
const storeProductOnEdit = useEditProduct();
const storeIframe = useIframe();
const productListStore = useProductList()
const permissionStore = usePermission()
const toastStore = useToast()

const listNavBar = ["basicInfo", "assets", "variations", "setting"]
const hoveredItem = ref<string | null>('basicInfo');
const isHaveProduct = ref(true)
const modalCancel = ref({ id: "modal-cancel", show: false })
const modalConflictVersion = ref({ id: "modal-conflict-version", show: false })


const isPhysicalProduct = computed(() => storeProductOnEdit.productItemById.productType === "physical")
const productTypeTitle = computed(() => storeProductOnEdit.productItemById.productType === "service" ? "แก้ไขบริการ " + storeProductOnEdit.productItemById.productType : "แก้ไขสินค้า " + storeProductOnEdit.productItemById.productType)

const basicInfoRef: Ref<HTMLElement | null> = ref(null);
const assetsRef: Ref<HTMLElement | null> = ref(null);
const variationsRef: Ref<HTMLElement | null> = ref(null);
const settingRef: Ref<HTMLElement | null> = ref(null);

const assetsRefComponent = ref<InstanceType<typeof ProductAssets> | null>(null)
const basicInfoRefComponent = ref<InstanceType<typeof ProductBasicInfo> | null>(null)
const productVariantRef = ref<InstanceType<typeof ProductVariants> | null>(null)
const productSettingRef = ref<InstanceType<typeof ProductSetting> | null>(null)
const isOpenToastError = ref(false)

const scrollPosition = ref(window.scrollY)
const sectionRefs: Record<string, { name: string; ref: InstanceType<any> | null }> = {
  basicInfo: { name: "ข้อมูลทั่วไป", ref: basicInfoRef },
  assets: { name: "ภาพและไฟล์", ref: assetsRef },
  variations: { name: "ตัวเลือกสินค้า", ref: variationsRef },
  setting: { name: "ตั้งค่าสินค้า", ref: settingRef }
};

const settingProp = ref<SettingItems[] | null>(null)
const variantDetailsProp = ref<{} | null>(null)

const WHITE_LIST_URL = import.meta.env.VITE_APP_WHITE_LIST_URL
const whiteListArray = WHITE_LIST_URL.split(',');

onMounted(async () => {
  window.addEventListener('scroll', handleScroll);
  resetDataInStore()
  await initialize()
});

onUnmounted(() => {
  window.removeEventListener('scroll', handleScroll);
});

const productIdOnEdit = ref(route.params.id);

async function initialize() {
  await permissionStore.checkPermission(PermissionListEnum.UPDATE)
  basicInfoRefComponent.value?.isvalidateBasicInfoEmpty()
  storeAddProduct.SET_PRODUCT_ITEM_ID_ON_EDIT((Array.isArray(productIdOnEdit.value) ? productIdOnEdit.value[0] : productIdOnEdit.value));
  await getProductById()
}

async function getProductById() {
  try {
    await storeProductOnEdit.getProductItemById(storeAddProduct.productItemIdOnEdit, storeIframe.refId)
    formatVariantDetail()
    formatPropSetting()

  } catch (error: any) {
    const isNoProductId = error.status === 404
    const isInvalidId = error.status === 400 && error.data.error_code === "invalid_id_format"
    const productHasDeleted = error.status === 409

    if (isNoProductId || isInvalidId || productHasDeleted) {
      isHaveProduct.value = false;
    }
  }
}

window.addEventListener('message', (event) => {
  const isValidEvent = validateEvent(event, whiteListArray)

  if (isValidEvent) {
    const data = JSON.parse(event.data);
    const url = data.payload.path
    if (data.topic === "sellercenter.product.redirect") {
      onRedirect(url as string)
    }
  }
});

function onRedirect(route: string) {
  router.push(route);
}

function onConfirmCancelFormModel() {
  productListStore.RESET_PRODUCT_FILTER_KEYWORD()
  productListStore.RESET_PRODUCT_FILTER_TYPE()

  resetStoreAdd()
  navigateToProductList()
}

function navigateToProductList() {
  productListStore.RESET_PRODUCT_FILTER_KEYWORD()
  router.push({ path: '/product-list', query: { page: productListStore.currentPage, ref_id: storeIframe.refId } });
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

function openModalConflictVersion() {
  modalConflictVersion.value.show = true
}

function closeModalConflictVersion() {
  modalConflictVersion.value.show = false
}

async function refreshConflictVersion() {
  closeModalConflictVersion()
  await getProductById()
}

function handleConflictVersion(productId: string) {
  const appName = storeIframe.appName
  appName ? sentEventModalConflictVersion({ id: productId }) : openModalConflictVersion()
}

async function checkIsProductVersionConflict(productId: string, refID: string, currentVersion: number) {
  const resp = await EditProductProvider.getProductById(productId, refID)
  const isConflictVerions = resp.data.latest_version !== currentVersion
  if (isConflictVerions) {
    handleConflictVersion(productId)
    return true
  }
  return false
}

function submitForm() {
  onSubmitForm();
}

function onSubmitFormSuccess() {
  resetPagination();
  resetProductListStore()
  openToastSuccess()
}

async function onSubmitForm() {
  try {
    const requestBody = createRequestBody();
    const isConflictVersion = await checkIsProductVersionConflict(
      storeAddProduct.productItemIdOnEdit,
      requestBody.ref_id,
      storeProductOnEdit.version
    )
    if (isConflictVersion) return
    await storeProductOnEdit.editProduct(requestBody, storeAddProduct.productItemIdOnEdit);
    onSubmitFormSuccess()
  }
  catch (error) {
    onSubmitFormError(error)
    return
  }
}

function onSubmitFormError(error: any) {
  const isProductDeleted = error.status === 409 && error.data.error_code === "product_has_been_deleted"

  if (isProductDeleted) {
    handleProductDeleted()
    return
  }

  handleNormalError()
}

function handleNormalError() {
  openToastErrorOnPage("editProduct")
}

function handleProductDeleted() {
  setErrorMessageAndNavigateToProductList()
  openToastErrorOnPage("productList")
}

function setErrorMessageAndNavigateToProductList() {
  setToastErrorMessageProductdeleted()
  resetPagination()
  resetProductListStore()
  navigateToProductList()
}

function openToastOtherPlatform(msg: string, isSuccess: boolean = true) {
  const topic = "pis.product.create";
  const sender = "pis.product";
  const payload = {
    "toast": {
      "message": msg,
      "type": isSuccess ? "success" : "error", // warning, error, info,                 
      "icon": {
        "style": "round",
        "color": isSuccess ? "success" : "denger",
        "icon": "solid-exclamation-circle"
      }
    }
  }

  sentEventToParentBrowser(topic, sender, payload)
}

function createRequestBody() {
  const images: ReqProductImage[] = storeProductOnEdit.productItemById.productImage.map((image: any) => ({
    id: image.id,
    image_url: image.image_url,
  }));

  const requestBody: ReqProductRequestBody = {
    name: storeProductOnEdit.productName,
    code: storeProductOnEdit.productCode,
    description: storeProductOnEdit.productDescription,
    tag: storeProductOnEdit.productTags,
    unit: storeProductOnEdit.productUnit,
    price: storeAddProduct.isOnSingleVariantProduct ? storeProductOnEdit.productPrice : 0,
    sku: storeAddProduct.isOnSingleVariantProduct ? storeProductOnEdit.productCode : "",
    barcode: storeAddProduct.isOnSingleVariantProduct ? storeProductOnEdit.productBarCode : "",
    stock: storeAddProduct.isOnSingleVariantProduct ? storeProductOnEdit.productStock : 0,
    images: images,
    variant: Object.values(storeProductOnEdit.productVariant).map((variant) => ({
      name: variant.name,
      barcode: variant.barcode,
      sku: variant.sku,
      stock: variant.stock ? parseInt(variant.stock) : 0,
      price: parseFloat(variant.price),
      images: getReqBodyVariantImage(variant.images),
      available: variant.available,
      variant_combination: variant.variant_combination,
    })),
    variant_option: Object.values(storeProductOnEdit.productMainVariant).map((value) => ({
      key: value.variant,
      values: value.subVariant,
    })),
    customer_inputs: storeProductOnEdit.productSetting,
    type: storeProductOnEdit.productItemById.productType,
    ref_id: storeIframe.refId,
    sku_running_number: storeProductOnEdit.skuRunningNumber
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

function closeToastEditProduct() {
  setTimeout(() => {
    isOpenToastError.value = false;
    storeProductOnEdit.SET_IS_OPEN_TOAST_EDIT_PRODUCT(false)
    storeProductOnEdit.SET_IS_ERROR_TOAST_EDIT_PRODUCT(false)
    toastStore.RESET_ERROR_MESSAGE_TOAST_EDIT_PRODUCT()
  }, 3000);
}

function openToastSuccess() {
  const otherPlatform = storeIframe.appName;

  if (otherPlatform) {
    onRedirect("/product-list")
    openToastOtherPlatform(toastStore.GET_TOAST_MESSAGE('editProduct', true))
    return
  }

  openToastSuccessPIS()
}

function openToastErrorOnPage(page: "editProduct" | "productList") {
  const otherPlatform = storeIframe.appName;

  if (otherPlatform) {
    openToastOtherPlatform(toastStore.GET_TOAST_MESSAGE('editProduct', false), false)
    return
  }

  openToastError(page)
}

async function openToastSuccessPIS() {
  router.push({ path: '/product-list', query: { ref_id: storeIframe.refId } });
  storeProductOnEdit.SET_IS_OPEN_TOAST_EDIT_PRODUCT(true)
  closeToastEditProduct()
}

async function openToastError(page: "editProduct" | "productList") {
  if (page === "productList") {
    storeProductOnEdit.SET_IS_ERROR_TOAST_EDIT_PRODUCT(true)
    storeProductOnEdit.SET_IS_OPEN_TOAST_EDIT_PRODUCT(true)
    closeToastEditProduct()
    return
  }

  isOpenToastError.value = true;
  closeToastEditProduct()
}

function setToastErrorMessageProductdeleted() {
  toastStore.SET_ERROR_MESSAGE_TOAST_EDIT_PRODUCT_HAS_DELETED()
}

function cancelForm() {
  hasEditedForm() ? openModalCancel() : onConfirmCancelFormModel();
}

function hasEditedForm() {
  return basicInfoRefComponent.value?.hasEdited() ||
    assetsRefComponent.value?.hasEdited() ||
    productVariantRef.value?.hasEdited() ||
    productSettingRef.value?.hasEdited()
}

function openModalCancel() {
  const appName = storeIframe.appName
  appName ? openModalCancelOtherPlatform() : openModalCancelPIS()
}

function openModalCancelOtherPlatform() {
  const topic = 'pis.product.cancel.edit';
  const sender = 'pis.product'
  const payload = {
    "modal": {
      "message": "คุณต้องการ ยกเลิก การแก้ไข\nเพื่อกลับไปหน้า สินค้าของฉัน หรือไม่",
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
  modalCancel.value.show = true
  changeModalBodyStyle({
    modalId: modalCancel.value.id,
    headerStyles: {
      padding: "24px 16px 16px"
    },
    bodyStyles: {
      padding: "0px"
    },
    footerStyles: {
      padding: "24px",
      paddingTop: "16px"
    }
  })
}

function closeModalCancle() {
  modalCancel.value.show = false
}

function getProductSettingData(data: storeSettingItems) {
  const setting: SettingItems = JSON.parse(JSON.stringify(defaultCustomInput))
  setting["select"] = data.type
  setting.input = { value: data.label, isErr: false }
  setting.showSettingSelect = false

  switch (data.type) {
    case 'text':
      setting.text = {
        isRequire: data.required,
        isLimit: data.isLimit ? data.isLimit : false,
        limitCharecter: data.limit ? data.limit : null,
        isErr: false,
        errMsg: "",
      }
      break;

    case 'email':
      setting.email = {
        isRequire: data.required,
      }
      break;

    case 'mobile':
      setting.mobile = {
        isRequire: data.required,
      }
      break;

    case 'number':
      setting.number = {
        isRequire: data.required,
        isDecimal: data.isDecimal ? data.isDecimal : false,
        isMin: data.isMin ? data.isMin : false,
        isMax: data.isMax ? data.isMax : false,
        minValue: data.min ? String(data.min) : "",
        maxValue: data.max ? String(data.max) : "",
        isEditing: false,
        errMin: false,
        errMax: false,
        errMinMsg: "",
        errMaxMsg: ""
      }
      break;

    case 'date':
      setting.date = {
        isRequire: data.required,
        isDate: data.isDate ? data.isDate : false,
        amount: data.amount ? data.amount : null,
        isErr: false,
        errMsg: "",
      }
      break;

    case 'singleChoice':
      setting.singleChoice = {
        isRequire: data.required,
        choices: data.choices ? createChoices(data.choices) : [],
      }
      break;

    case 'multiChoice':
      setting.multiChoice = {
        isRequire: data.required,
        choices: data.choices ? createChoices(data.choices) : [],
      }
      break;

  }

  return setting
}

function createChoices(choices: string[]) {
  return choices.map((choice) => ({ text: choice, isErr: false }))
}

function createSettingArr() {
  const productSettingStore = storeProductOnEdit.productItemById.productSetting

  if (!productSettingStore || productSettingStore.length === 0) return []
  return productSettingStore.map((data: storeSettingItems) => getProductSettingData(data))
}

function formatPropSetting() {
  const responseArrSetting = createSettingArr()
  settingProp.value = responseArrSetting;
}

function createkeyVariantDetail(variantCombination: { key: string, value: string }[]): string {
  let key = ""

  for (let index = 0; index < variantCombination.length; index++) {
    const variant = variantCombination[index];
    key += index === 0 ? " " : "**/**";
    key += `$variantIndex$${index}$variantIndex$ $subvariant$${variant.value}$subvariant$`
  }

  return key
}

// Turn array of object to object of object
function getProductVariantItem(): Record<string, ProductVariantItem> {
  const result: Record<string, ProductVariantItem> = storeProductOnEdit.productItemById.productVariantDetails.reduce((acc: Record<string, ProductVariantItem>, variant: ProductVariantDetails) => {
    acc[variant.sku] = {
      name: variant.name,
      sku: variant.sku,
      barcode: variant.barcode,
      price: variant.price,
      stock: variant.stock.toString(),
      images: variant.images.map(image => ({
        id: image.id,
        image_url: image.image_url
      })),
      skuError: false,
      skuErrorlengthLessThan2: false,
      skuErrorlengthMoreThan30: false,
      skuErroridenticalProductCode: false,
      skuErroridenticalProductCodeInTable: false,
      priceError: false,
      variant_combination: variant.variant_combination.map(combination => ({
        key: combination.key,
        value: combination.value
      })),
      isFromDB: variant.isFromDB,
      available: variant.available,
    };
    return acc;
  }, {});

  return result;
}

function formatVariantDetail() {
  const apiValue: Record<string, ProductVariantItem> = getProductVariantItem()
  const formattedVariantDetial = ref<Record<string, ProductVariantItem>>({})
  for (const item of Object.values(apiValue)) {
    const key = createkeyVariantDetail(item.variant_combination)
    formattedVariantDetial.value[key] = item
    formattedVariantDetial.value[key].isFromDB = true
  }

  variantDetailsProp.value = formattedVariantDetial.value;
}

function onDeleteImageInAssetsComponent(id: string) {
  productVariantRef.value?.updateImageInTableMulti(id)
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
  text-align: center;

  width: 160px;
}

.modal-button {
  width: 168px;
  height: 40px;
}
</style>
