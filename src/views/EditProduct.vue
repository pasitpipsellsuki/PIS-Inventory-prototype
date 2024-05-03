<template>
  <div class="center-main-container">
    <div class="main-container">
      <div :class="scrollPosition == 0 ? 'navbar-on-top-position' : 'nav-bar'">
        <div class="top-nav-section">
          <div class="header-section">
            <p class="nav-header-text" style="text-transform: capitalize;">
              {{ productTypeTitle }}
            </p>
          </div>
          <div class="button-submit-section">
            <ssk-button themecolor="secondary" size="md" variant="outline" @click="onCancelForm"> ยกเลิก</ssk-button>
            <ssk-button themecolor="secondary" size="md" @click="submitForm" :disabled="isButtonSubmitDisabled">
              บันทึกการแก้ไข</ssk-button>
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
          :image-items="storeProductOnEdit.productItemById.productImage.length === 9 ? [...storeProductOnEdit.productItemById.productImage] : [...storeProductOnEdit.productItemById.productImage, { id_index: 0, id: 1, content: 'add-image-template', image_url: '' }]"
          ref="assetsRefComponent" :onEdit="true" @on-delete-image="onDeleteImageInAssetsComponent" />
      </div>

      <div ref="variationsRef">
        <product-variants v-if="storeProductOnEdit.productItemById.productCode && variantDetailsProp !== null"
          :on-edit="true" :product-code-prop="storeProductOnEdit.productItemById.productCode"
          :prodcut-variant-option-prop="storeProductOnEdit.productItemById.productVariantOption"
          :prodcut-variant-details-prop="variantDetailsProp" ref="productVariantRef"
          :product-id-prop="storeProductOnEdit.productItemById.id" @openModal="onOpenModalDeleteVariant"
          :product-barcode-prop="storeProductOnEdit.productItemById.productBarcode"
          :product-stock-prop="storeProductOnEdit.productItemById.productStock"
          :product-price-prop="storeProductOnEdit.productItemById.productPrice" :product-physical="isPhysicalProduct" />
      </div>

      <div ref="settingRef">
        <product-setting ref="productSettingRef" @openModal="onOpenModalDeleteSetting"
          v-if="settingProp !== null && deliveryMethodProp !== '' && isPhysicalProduct !== null" :onEdit="true"
          :productPhysical="isPhysicalProduct" :product-name-prop="storeProductOnEdit.productItemById.productName"
          :productDeliveryMethodProp="deliveryMethodProp" :productSettingProp="settingProp" />
      </div>

      <EditProductToast :isOpenToast="isOpenToastEditProduct" />

    </div>

  </div>

  <ConfirmModel :isOpenModal="cancelModelOnEdit.show" @close="OnCloseFormModel" @confirm="onConfirmCancelFormModel">
    <template #modal-body-content-bottom>
      <p class="modal-text-body-content-bottom">
        คุณต้องการ <span style="font-weight: 500;">ยกเลิก</span> การแก้ไข
        <br> เพื่อกลับไปหน้า <span style="font-weight: 500;">สินค้าของฉัน</span> หรือไม่
      </p>
      <p class="modal-text-body-content-bottom" style="padding-top: 24px; color:#E11D48 ;">
        ข้อมูลที่กรอกไว้ทั้งหมดจะไม่ได้รับการบันทึก
      </p>
    </template>

    <template #first-button>
      <ssk-button class="cancel-button" variant="solid" themeColor="error" Size="md" @click="onConfirmCancelFormModel">
        ใช่ ยกเลิกการแก้ไข
      </ssk-button>

    </template>

    <template #second-button>
      <ssk-button class="cancel-button" variant="outline" themeColor="gray" Size="md" @click="OnCloseFormModel">
        ไม่ กลับไปแก้ไขต่อ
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
      <ssk-button class="cancel-button" variant="outline" themeColor="gray" Size="md" @click="closeModalOnDeleteVariant">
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
      <ssk-button class="cancel-button" variant="outline" themeColor="gray" Size="md" @click="closeModalOnDeleteSetting">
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
import EditProductToast from '@/components/toast/editProductToast.vue'
import type { VariantItems } from '@/entity/Type/Product/VariantItems'
import type { ProductVariantItem } from '@/entity/Type/Product/ProductVariant'
import type { ProductImage } from 'src/entity/Interface/Product/RequestBody'
import { useAddProduct } from "@/stores/AddProduct/AddProductModule"
import { useIframe } from "@/stores/Iframe/Iframe"
import { useProductList } from '@/stores/ProductList/ProductListModule'

import { ref, onMounted, type Ref, computed, onUnmounted } from 'vue'
import type { ProductRequestBody } from 'src/entity/Interface/Product/RequestBody'
import ConfirmModel from '@/components/modals/ConfirmCancelModel.vue'
import { useRouter, useRoute } from 'vue-router';
import { useEditProduct } from '@/stores/EditProduct/EditProductModule'
import type { SettingItems } from '@/entity/Type/Product/SettingItems'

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

const scrollPosition = ref(window.scrollY)
const isOpenToastEditProduct = ref(false)

const sectionRefs: Record<string, { name: string; ref: InstanceType<any> | null }> = {
  basicInfo: { name: "Basic Info.", ref: basicInfoRef },
  assets: { name: "Assets", ref: assetsRef },
  variations: { name: "Variations", ref: variationsRef },
  setting: { name: "Setting", ref: settingRef }
};

const cancelModelOnEdit = ref({
  show: false
})

const cancelModelOnEmptyForm = ref({
  show: false
})

const modalOnDeleteSetting = ref({ show: false, index: 0 })

const modalOnDeleteVariant = ref({ show: false, index: 0 })

const settingProp = ref<SettingItems[] | null>(null)
const variantDetailsProp = ref<{} | null>(null)

const deliveryMethodProp = ref("")

onMounted(async () => {
  window.addEventListener('scroll', handleScroll);
  await initialize()
  resetDataInStore()
});

onUnmounted(() => {
  window.removeEventListener('scroll', handleScroll);
});

const productIdOnEdit = ref(route.params.id);

async function initialize() {
  basicInfoRefComponent.value?.isvalidateBasicInfoEmpty()
  storeAddProduct.SET_PRODUCT_ITEM_ID_ON_EDIT((Array.isArray(productIdOnEdit.value) ? productIdOnEdit.value[0] : productIdOnEdit.value));
  await storeProductOnEdit.getProductItemById(storeAddProduct.productItemIdOnEdit)
  formatVariantDetail()
  formatPropSetting()
  productVariantRef.value?.setIsOnSingleVariantProduct()
}

function onCancelForm() {
  const appName = storeIframe.appName
  if (appName) {
    const data = {
      topic: 'pis.product.cancel.edit',
      sender: 'pis.product',
      payload: {
        "modal": {
          "message": "คุณต้องการ ยกเลิก การแก้ไข\nเพื่อกลับไปหน้า สินค้าของฉัน หรือไม่",
          "icon": {
            "name": "warning",
            "color": "ssk-color-red"
          },
          warningText: "ข้อมูลที่กรอกไว้ทั้งหมดจะไม่ได้รับการบันทึก"
        }
      }
    }
    window.parent.postMessage(JSON.stringify(data), '*');
  } else {
    cancelModelOnEdit.value.show = true
  }
}

window.addEventListener('message', (event) => {
  const data = JSON.parse(event.data)
  const url = data.payload.path

  if (data.topic === "sellercenter.product.redirect") {
    onRedirect(url as string)
  }
});

function onRedirect(page_add_product: string) {
  router.push(page_add_product);
}

function onConfirmCancelFormModel() {
  cancelModelOnEdit.value.show = false;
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
  cancelModelOnEdit.value.show = false
  cancelModelOnEmptyForm.value.show = false;
}

function OnConfirmGoToProductList() {
  cancelModelOnEdit.value.show = false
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
    await storeProductOnEdit.editProduct(requestBody, storeAddProduct.productItemIdOnEdit);
    const appName = storeIframe.appName
    resetPagination()
    if (appName) {
      onSaveEditProduct("บันทึกการเปลี่ยนแปลงสำเร็จ ข้อมูลสินค้าได้รับการบันทึกใหม่เรียบร้อย")
      onRedirect("/product-list")
    } else {
      onOpenToastAddProduct()
    }
  }
  catch (error) {
    return error
  }

}

function onSaveEditProduct(msg: string, isSuccess: boolean = true) {
  window.parent.postMessage(JSON.stringify({
    topic: "pis.product.create",
    sender: "pis.product",
    payload: {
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
  }), "*");
}

function createRequestBody() {
  const appName = storeIframe.appName;

  const images: ProductImage[] = storeProductOnEdit.productItemById.productImage.map((image: any) => ({
    id: image.id,
    image_url: image.image_url,
  }));
  const requestBody: ProductRequestBody = {
    name: storeProductOnEdit.productName,
    code: storeProductOnEdit.productCode,
    description: storeProductOnEdit.productDescription,
    tag: storeProductOnEdit.productTags,
    unit: storeProductOnEdit.productUnit,
    price: storeAddProduct.isOnSingleVariantProduct ? storeProductOnEdit.productPrice : 0,
    categoryId: "",
    sku: storeAddProduct.isOnSingleVariantProduct ? storeProductOnEdit.productCode : "",
    barcode: storeAddProduct.isOnSingleVariantProduct ? storeProductOnEdit.productBarCode : "",
    stock: storeAddProduct.isOnSingleVariantProduct ? storeProductOnEdit.productStock : "",
    images: images,
    variant: Object.values(storeProductOnEdit.productVariant).map((variant) => ({
      name: variant.name,
      barcode: variant.barcode,
      sku: variant.sku,
      stock: variant.stock,
      price: parseFloat(variant.price),
      images: variant.images,
      status: variant.status,
      variant_combination: variant.variant_combination,
    })),
    variant_option: Object.values(storeProductOnEdit.productMainVariant).map((value) => ({
      key: value.variant,
      values: value.subVariant,
      type: 'input-text'
    })),
    delivery_method: storeProductOnEdit.productDeliveryMethod,
    customer_inputs: storeProductOnEdit.productSetting,
    metaData: {},
    type: storeProductOnEdit.productItemById.productType,
    company_id: appName ? storeIframe.companyId : 'PISCompanyID',
    store_id: appName ? storeIframe.storeId : 'PISStoreID',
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

function onCloseToastAddProduct() {
  isOpenToastEditProduct.value = false;
  storeAddProduct.SET_IS_OPEN_TOAST_ADD_PRODUCT(false)
}

async function onOpenToastAddProduct() {
  isOpenToastEditProduct.value = true
  storeAddProduct.SET_IS_OPEN_TOAST_ADD_PRODUCT(true)
  setTimeout(() => {
    onCloseToastAddProduct()
    router.push("/product-list")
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

function processTypeSetting(data: any) {
  const setting: { [key: string]: any } = {}
  let type = '';

  data.forEach((item: { Key: string; Value: any }) => {
    switch (item.Key) {
      case 'type':
        setting.select = item.Value
        setting[item.Value] = {}
        type = item.Value
        break;
      case 'label':
        setting.input = { value: item.Value, isErr: false }
        break;
    }
  })

  return { setting, type }
}

function createChoices(choices: string[]) {
  return choices.map((choice) => ({ text: choice, isErr: false }))
}

function addDetailTypeSetting(data: any, type: string, item: { Key: string; Value: any }) {
  switch (item.Key) {
    case 'required':
      data[type] = { ...data[type], "isRequire": item.Value }
      break;

    case 'limit':
      item.Value !== null ?
        data[type] = { ...data[type], "limitCharecter": item.Value, isErr: false }
        : data[type] = { ...data[type], "limitCharecter": null, isErr: false }
      break;

    case 'isLimit':
      data[type] = { ...data[type], "isLimit": item.Value }
      break;

    case 'min':
      item.Value !== null ?
        data[type] = { ...data[type], "minValue": String(item.Value) }
        : data[type] = { ...data[type], "minValue": "" }

      // Add necessary number detail 
      data[type] = { ...data[type], errMin: false, isEditing: false, errMinMsg: "" }
      break;

    case 'max':
      item.Value !== null ?
        data[type] = { ...data[type], "maxValue": String(item.Value) }
        : data[type] = { ...data[type], "maxValue": "" }

      // Add necessary number detail 
      data[type] = { ...data[type], errMax: false, isEditing: false, errMaxMsg: "" }
      break;

    case 'isDecimal':
      data[type] = { ...data[type], "isDecimal": item.Value }
      break;

    case 'isMin':
      data[type] = { ...data[type], "isMin": item.Value }
      break;

    case 'isMax':
      data[type] = { ...data[type], "isMax": item.Value }
      break;

    case 'amount':
      data[type] = { ...data[type], "amount": item.Value, isErr: false }
      break;

    case 'isDate':
      data[type] = { ...data[type], "isDate": item.Value }
      break;

    case 'choices':
      data[type] = { ...data[type], "choices": createChoices(item.Value) }
      break;
  }
}

function createSettingArr() {
  const productSettingStore = storeProductOnEdit.productItemById.productSetting

  if (!productSettingStore || productSettingStore.length === 0) return []

  return productSettingStore.map((data: any[]) => {
    // Create key of Type setting
    const { setting, type } = processTypeSetting(data)

    // Add detail to Type
    data.forEach((item: { Key: string; Value: any }) => {
      addDetailTypeSetting(setting, type, item)
    })
    return setting
  })
}

function addMissingKeySetting(responseArrSetting: Partial<SettingItems>[]): SettingItems[] {
  const defaultCustomInput: SettingItems = {
    select: 'text',
    input: { value: '', isErr: false },
    showSettingSelect: false,
    text: { isLimit: true, limitCharecter: null, isErr: false, isRequire: true, errMsg: '' },
    email: { isRequire: true },
    mobile: { isRequire: true },
    number: {
      isDecimal: false,
      isMin: false,
      isMax: false,
      isRequire: true,
      errMin: false,
      errMax: false,
      isEditing: false,
      minValue: '',
      maxValue: '',
      errMinMsg: '',
      errMaxMsg: ''
    },
    date: { isDate: true, amount: null, isErr: false, isRequire: true, errMsg: '' },
    singleChoice: { choices: [{ text: '', isErr: false }], isRequire: true },
    multiChoice: { choices: [{ text: '', isErr: false }], isRequire: true },
  };

  const settingArr: SettingItems[] = responseArrSetting.map((setting) => {
    const newCustomerInput: SettingItems = { ...defaultCustomInput };

    for (const key in newCustomerInput) {
      if (key in setting) {
        (newCustomerInput as any)[key] = (setting as any)[key]!;
      }
    }
    return newCustomerInput;
  });

  return settingArr;
}

function formatPropSetting() {
  const responseArrSetting = createSettingArr()
  const formattedSetting = addMissingKeySetting(responseArrSetting)

  settingProp.value = formattedSetting;

  const respDeliveryMethod = storeProductOnEdit.productItemById.deliveryMethod
  deliveryMethodProp.value = respDeliveryMethod
}

function createkeyVariantDetail(variantCombination: { key: string, value: string }[]): string {
  let key = ""

  for (let index = 0; index < variantCombination.length; index++) {
    const variant = variantCombination[index];
    key += index === 0 ? " " : "**/**";
    key += `$variant$${variant.key}$variant$ $subvariant$${variant.value}$subvariant$`
  }

  return key
}

function formatVariantDetail() {
  const apiValue: Record<string, ProductVariantItem> = storeProductOnEdit.productItemById.productVariantDetails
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

.header-section {}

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