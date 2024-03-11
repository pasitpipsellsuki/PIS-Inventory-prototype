<template>
  <div class="product-variants-container" ref="traget">
    <!-- Variants -->
    <div>
      <ssk-text size="lg" color="black.900" fontWeight="bold">Variations</ssk-text>
    </div>
    <div class="divider"></div>

    <!-- Productcode section -->
    <div class="product-code">
      <div class="topic-input-text">
        <p>ProductCode<span style="color: red;"> *</span></p>
      </div>
      <input class="text-input" :class="{
        'on-error-validation-border':
          productCodeValidation.require ||
          productCodeValidation.identicalProductCode ||
          productCodeValidation.lengthLessThan2 ||
          productCodeValidation.lengthMoreThan30,

      }" placeholder="ProductCode" v-model="productCode" @input="validateProductCode" @blur="validateProductCode"
        style="width: 980px">
      <div class="helper-text-variant-section" id="product-code-id-variant-section">
        <div class="validation-text">
          <p v-if="productCodeValidation.require">กรุณากรอกรหัสสินค้า</p>
          <p v-else-if="productCodeValidation.lengthLessThan2">กรุณากรอกรหัสสินค้าอย่างน้อย 2 ตัวอักษร</p>
          <p v-else-if="productCodeValidation.lengthMoreThan30">รหัสสินค้ารองรับสูงสุด 30 ตัวอักษร</p>
          <p v-else-if="productCodeValidation.identicalProductCode">รหัสสินค้าซ้ำ</p>
        </div>
      </div>
    </div>

    <!-- Productattribute section -->
    <div class="product-attribute">
      <div>
        <p class="product-attribute-topic-text">
          มีตัวเลือกสินค้าอื่น ๆ ดังนี้
          <span style="color: #32A9FF; padding-left: 8px;" v-if="variantOptions.length > 0">
            {{ variantOptionsCount }}
          </span>
        </p>
      </div>
      <div>
        <div class="inner-container" ref="innerContainerRef">
          <div v-for="(item, index) in variantOptions" :key="item._id" class="input-variant-container">
            <div class="topic-text-container">
              <p class="topic-add-variant">ตัวเลือกสินค้าที่ {{ index + 1 }}</p>
            </div>

            <div class="variant-detail-container">
              <div class="left-variant-container">

                <OnClickOutside @trigger="closeSuggestionBar(index)" :key="'outsideClick_' + index">
                  <div class="icon-input-container">
                    <ssk-icon class="icon-chevron"
                      :name="showSuggestions === index ? 'outline-chevron-up' : 'outline-chevron-down'" color="#6B7280"
                      @click="onInputClick(index)"></ssk-icon>
                    <input type="text" class="text-input-variant" placeholder="ตัวเลือกสินค้า" v-model="item.variant"
                      @focus="onInputFocus(index)" style="width: 360px;" @click="onInputClick(index)"
                      @input="validateVariantAttribute(item, index)"
                      :class="{ 'text-input-variant-on-error': productVariantAttributeErrorIdentical && VariantAttributeErrorIndex === index }">
                  </div>
                </OnClickOutside>

                <!-- Suggestion bar -->

                <div v-if="showSuggestions === index">
                  <ul class="ul-search-variant">
                    <li class="li-search-variant" v-for="(obj, objIndex) in filteredItems(item.variant)" :key="objIndex"
                      @click="onClickSelectVariant(item, obj.name, index)">
                      {{ obj.name }}
                    </li>
                  </ul>
                </div>
                <div class="helper-text-input-variant" style="padding-top: 4px;"
                  v-if="productVariantAttributeErrorIdentical && VariantAttributeErrorIndex === index">
                  <div class="validation-text" style="z-index: 1;">
                    <p>ชื่อตัวเลือกสินค้านี้มีอยู่แล้ว</p>
                  </div>
                </div>

              </div>

              <div class="middle-variant-container">
                <Inputtag v-model="item.subVariant" :prodcut-variant-details-prop="prodcutVariantDetailsProp"
                  input-width="552" input-place-holder="กรอกตัวเลือกย่อย" :single-delete-tag="true" />
              </div>

              <div class="right-variant-container">
                <button @click="deleteProductVariant(item, index)" class="button-delete-variant"><ssk-icon
                    name="solid-trash" size="lg" style="padding: 8px;"></ssk-icon></button>
              </div>
            </div>

          </div>

          <div v-if="variantOptions.length < limitVariant.multipleVariantOption">
            <button @click="addProductVariantOption('', [])" class="button-add-variant"> <ssk-icon name="solid-plus-small"
                themeColor="scondary"></ssk-icon>
              เพิ่ม Attribute</button>
          </div>
        </div>

        <!-- Single variant table -->
        <div class="inner-container-table-multi-variant" v-if="(variantOptions.length === 0)">
          <!-- Table Section -->
          <div class="variant-table-container">
            <table class="table-variant table-variant-single">
              <thead class="variant-table-header">
                <tr class="table-header-row-single">
                  <th id="table-header-sku">SKU<span style="color: red;"> *</span></th>
                  <th id="table-header-barcode">บาร์โค้ด</th>
                  <th id="table-header-price">ราคา<span style="color: red;"> *</span></th>
                  <th id="table-header-stock">Stock ตั้งต้น</th>
                </tr>
              </thead>
              <tbody class="variant-table-body" id="table-row-data">

                <template v-for="(item, index) in Object.entries(subVariantItems)" :key="index">
                  <tr class="table-data-row table-data-row-single"
                    :class="{ 'table-data-row-no-border': openedhindenrow.includes(index) }"
                    :style="{ 'background': index % 2 !== 0 ? 'var(--color-bg-main, #F3F4F6)' : '', 'border-bottom': index % 2 !== 0 ? '1px solid var(--color-stroke-divider, #E5E7EB)' : '' }">
                    <td id="table-data-sku">
                      <input class="table-data-sku-input"
                        :class="{ 'table-data-sku-input-on-error': item[1].skuError || item[1].skuErrorlengthLessThan2 || item[1].skuErrorlengthMoreThan30 || item[1].skuErroridenticalProductCode }"
                        placeholder="กรอกรหัส SKU" v-model="item[1].sku" @input="validateProductCodeInVariant(item)"
                        @blur="validateProductCodeInVariant(item)" style="width: 100%;">
                      <div class="helper-text" id="product-code-id"
                        v-if="item[1].skuError || item[1].skuErrorlengthLessThan2 || item[1].skuErrorlengthLessThan2 || item[1].skuErroridenticalProductCode">
                        <div class="validation-text">
                          <p v-if="item[1].skuError">กรุณากรอกรหัส SKU</p>
                          <p v-else-if="item[1].skuErrorlengthLessThan2">กรุณากรอกรหัสสินค้าอย่างน้อย 2 ตัวอักษร</p>
                          <p v-else-if="item[1].skuErrorlengthMoreThan30">รหัสสินค้ารองรับสูงสุด 30 ตัวอักษร</p>
                          <p v-else-if="item[1].skuErroridenticalProductCode">รหัส SKU ซ้ำ</p>
                        </div>
                      </div>
                    </td>

                    <td id="table-data-barcode">
                      <input class="table-data-barcode-input" placeholder="1234567890123" v-model="item[1].barcode"
                        @input="validateProductBarcode(item)" style="width: 100%;">
                      <div class="helper-text" id="product-code-id"
                        v-if="item[1].skuError || item[1].skuErrorlengthLessThan2 || item[1].skuErrorlengthLessThan2 || item[1].skuErroridenticalProductCode">
                      </div>
                    </td>

                    <td id="table-data-price">
                      <input class="table-data-price-input"
                        :class="{ 'table-data-price-input-on-error': item[1].priceError }" placeholder="0"
                        v-model="item[1].price" @input="validateProductPriceSubVariant(item)"
                        @blur="validateProductPriceSubVariant(item)" style="width: 100%;">
                      <div class="helper-text" id="product-code-id"
                        v-if="item[1].skuError || item[1].skuErrorlengthLessThan2 || item[1].skuErrorlengthLessThan2 || item[1].skuErroridenticalProductCode">
                      </div>
                    </td>

                    <td id="table-data-stock">
                      <input class="table-data-stock-input" placeholder="0" v-model="item[1].stock"
                        @input="validateProductStockSubVariant(item)" @blur="validateProductStockSubVariant(item)"
                        style="width: 100%;">
                      <div class="helper-text" id="product-code-id"
                        v-if="item[1].skuError || item[1].skuErrorlengthLessThan2 || item[1].skuErrorlengthLessThan2 || item[1].skuErroridenticalProductCode">
                      </div>
                    </td>
                  </tr>
                </template>
              </tbody>
            </table>
          </div>
        </div>

        <!-- Multi variant table -->
        <div class="inner-container-table-single-variant" v-else>
          <!-- Apply all -->
          <div class="topic-text-apply-all" v-if="false">
            <div class="variant-apply-all-container">

              <div>
                <p class="topic-input-text">ตั้งราคาเดียวกันทั้งหมด</p>
                <div class="variant-apply-all-inner-container">
                  <input class="price-variant-input" placeholder="กรอกราคาสินค้า" v-model="applyProductprice"
                    @input="validateProductVariantPrice" />
                  <button class="price-variant-button" @click="applyPriceToAllProducts">
                    ตกลง
                  </button>
                </div>
              </div>

              <div>
                <p class="topic-input-text">ตั้ง Stock ตั้งต้นเท่ากันทั้งหมด</p>
                <div class="variant-apply-all-inner-container">
                  <input class="price-variant-input" placeholder="กรอกจำนวนสินค้า" v-model="applyProductstock"
                    @input="validateProductVariantStock" />
                  <button class="product-number-variant-button" @click="applyStockToAllProducts">
                    ตกลง
                  </button>
                </div>
              </div>

            </div>
          </div>

          <!-- Table Section -->
          <div class="variant-table-container" v-if="showTableMultiVariant">
            <table class="table-variant">
              <thead class="variant-table-header">
                <tr class="table-header-row-multi">
                  <th id="table-header-order"></th>
                  <th id="table-header-variant-name">ตัวเลือกสินค้า</th>
                  <th id="table-header-sku">SKU<span style="color: red;"> *</span></th>
                  <th id="table-header-barcode">บาร์โค้ด</th>
                  <th id="table-header-price">ราคา<span style="color: red;"> *</span></th>
                  <th id="table-header-stock">Stock ตั้งต้น</th>
                  <th id="table-header-status">มีสินค้า</th>
                </tr>
              </thead>
              <tbody class="variant-table-body" id="table-row-data">

                <template v-for="(item, index) in Object.entries(subVariantItems)" :key="index">
                  <tr class="table-data-row table-data-row-multi"
                    :class="{ 'table-data-row-no-border': openedhindenrow.includes(index) }"
                    :style="{ 'background': index % 2 !== 0 ? 'var(--color-bg-main, #F3F4F6)' : '', 'border-bottom': index % 2 !== 0 ? '1px solid var(--color-stroke-divider, #E5E7EB)' : '' }">
                    <td id="table-data-img" :colspan="columnCount">
                      <div v-if="!onEdit" class="img-container-table-data"
                        :style="{ 'background': index % 2 !== 0 ? 'var(--color-bg-main, #F3F4F6)' : '' }"
                        @click="openSelectImageModel(index, item[1].images[0].image_url)">
                        <div class="img-table-data" :style="{
                          'background-image': `url(${storeAddProduct.productVariant[index].images[0].image_url !== '' ? storeAddProduct.productVariant[index].images[0].image_url : '/UploadImage.png'})`,
                          'background-repeat': 'no-repeat',
                          'background-size': '100% 100%',
                          'width': '50px',
                          'height': '50px',
                          'position': 'relative',
                        }">
                        </div>
                      </div>
                      <div v-if="onEdit" style="height: 50px; width: 50px; " class="img-container-table-data"
                        :style="{ 'background': index % 2 !== 0 ? 'var(--color-bg-main, #F3F4F6)' : '' }"
                        @click="openSelectImageModel(index, storeProductOnEdit.productItemById.productVariantDetails[index]?.images[0]?.image_url)">
                        <div class="img-table-data" :style="{
                          'background-image': `url(${(storeProductOnEdit.productVariant[index]?.images[0]?.image_url || '/UploadImage.png')})`,
                          'background-repeat': 'no-repeat',
                          'background-size': '100% 100%',
                          'width': '50px',
                          'height': '50px',
                          'position': 'relative',
                        }">
                        </div>
                      </div>
                    </td>

                    <td id="table-data-variant-name">
                      <div id="variant-item-name">{{ item[1].name }}</div>
                    </td>

                    <td id="table-data-sku">
                      <input class="table-data-sku-input"
                        :class="{ 'table-data-sku-input-on-error': item[1].skuError || item[1].skuErrorlengthLessThan2 || item[1].skuErrorlengthMoreThan30 || item[1].skuErroridenticalProductCode }"
                        placeholder="กรอกรหัส SKU" v-model="item[1].sku" @input="validateProductCodeInVariant(item)"
                        @blur="validateProductCodeInVariant(item)">
                      <div class="helper-text" id="product-code-id"
                        v-if="item[1].skuError || item[1].skuErrorlengthLessThan2 || item[1].skuErrorlengthLessThan2 || item[1].skuErroridenticalProductCode">
                        <div class="validation-text">
                          <p v-if="item[1].skuError">กรุณากรอกรหัส SKU</p>
                          <p v-else-if="item[1].skuErrorlengthLessThan2">กรุณากรอกรหัสสินค้าอย่างน้อย 2 ตัวอักษร</p>
                          <p v-else-if="item[1].skuErrorlengthMoreThan30">รหัสสินค้ารองรับสูงสุด 30 ตัวอักษร</p>
                          <p v-else-if="item[1].skuErroridenticalProductCode">รหัส SKU ซ้ำ</p>
                        </div>
                      </div>
                    </td>

                    <td id="table-data-barcode">
                      <input class="table-data-barcode-input" placeholder="1234567890123" v-model="item[1].barcode"
                        @input="validateProductBarcode(item)">
                      <div class="helper-text" id="product-code-id"
                        v-if="item[1].skuError || item[1].skuErrorlengthLessThan2 || item[1].skuErrorlengthLessThan2 || item[1].skuErroridenticalProductCode">
                      </div>
                    </td>

                    <td id="table-data-price">
                      <input class="table-data-price-input"
                        :class="{ 'table-data-price-input-on-error': item[1].priceError }" placeholder="0"
                        v-model="item[1].price" @input="validateProductPriceSubVariant(item)"
                        @blur="validateProductPriceSubVariant(item)">
                      <div class="helper-text" id="product-code-id"
                        v-if="item[1].skuError || item[1].skuErrorlengthLessThan2 || item[1].skuErrorlengthLessThan2 || item[1].skuErroridenticalProductCode">
                      </div>
                    </td>

                    <td id="table-data-stock">
                      <input class="table-data-stock-input" placeholder="0" v-model="item[1].stock"
                        @input="validateProductStockSubVariant(item)" @blur="validateProductStockSubVariant(item)">
                      <div class="helper-text" id="product-code-id"
                        v-if="item[1].skuError || item[1].skuErrorlengthLessThan2 || item[1].skuErrorlengthLessThan2 || item[1].skuErroridenticalProductCode">
                      </div>
                    </td>
                  </tr>

                  <!-- Hinden Table Section -->
                  <tr v-show="openedhindenrow.includes(index)" class="collapsableDiv"
                    :style="{ 'background': index % 2 !== 0 ? 'var(--color-bg-main, #F3F4F6)' : '', 'border-bottom': index % 2 !== 0 ? '1px solid var(--color-stroke-divider, #E5E7EB)' : '' }">
                    <td :colspan="columnCount">
                      <div v-if="!onEdit" style="height: 140px; width: 155px; margin-left: 57.96px;"
                        class="img-container-table-data"
                        :style="{ 'background': index % 2 !== 0 ? 'var(--color-bg-main, #F3F4F6)' : '' }"
                        @click="openSelectImageModel(index, item[1].images[0].image_url)">
                        <div class="img-table-data" :style="{
                          'background-image': `url(${storeAddProduct.productVariant[index].images[0].image_url !== '' ? storeAddProduct.productVariant[index].images[0].image_url : '/UploadImage.png'})`,
                          'background-repeat': 'no-repeat',
                          'background-size': '100% 100%',
                          'width': '100.5px',
                          'height': '100.5px',
                          'position': 'relative',
                        }">
                        </div>
                      </div>
                      <div v-if="onEdit" style="height: 140px; width: 155px; margin-left: 57.96px;"
                        class="img-container-table-data"
                        :style="{ 'background': index % 2 !== 0 ? 'var(--color-bg-main, #F3F4F6)' : '' }"
                        @click="openSelectImageModel(index, storeProductOnEdit.productItemById.productVariantDetails[index]?.images[0]?.image_url)">
                        <div class="img-table-data" :style="{
                          'background-image': `url(${(storeProductOnEdit.productVariant[index]?.images[0]?.image_url || '/UploadImage.png')})`,
                          'background-repeat': 'no-repeat',
                          'background-size': '100% 100%',
                          'width': '100.5px',
                          'height': '100.5px',
                          'position': 'relative',
                        }">
                        </div>
                      </div>
                    </td>
                  </tr>
                </template>
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
    <BaseSelectionImageModel :isOpenDialog="imageSelectionModel.show" :dialogTitle="imageSelectionModel.title"
      :dialogText="imageSelectionModel.text" :img-url="imgUrlOnSelected" @close="closeModal" @confirm="confrimModal"
      :on-edit="onEdit" />
  </div>
</template>

<script setup lang="ts">
import { generateRandomProductCodeString } from "../../utils/generateRandomProductCode"
import { filteredProductCode, isLengthLessThan2 } from '../../utils/ValidationRules/Product/CodeValidation'
import { filteredNumber } from "../../utils/ValidationRules/Product/NumberValidation"
import { useAddProduct } from "@/stores/AddProduct/AddProductModule"
import { useEditProduct } from "@/stores/EditProduct/EditProductModule"
import { useProductVaraints } from "@/stores/ProductVariants/ProductVariantsModule"
import { filteredProductPrice } from '@/utils/ValidationRules/Product/PriceValidation'
import { filteredProductSubVariantPrice } from '@/utils/ValidationRules/Product/ProductSubVariantPriceValidation'
import { filteredProductBarCode } from '@/utils/ValidationRules/Product/BarCodeValidation'
import { filteredProductStock } from '@/utils/ValidationRules/Product/StockValidation'
import { useRoute } from 'vue-router';
import { ref, onMounted, computed, type Ref } from 'vue'
import type { VariantItems } from '../../entity/Type/Product/VariantItems'
import Inputtag from '@/components/basecomponents/InputTag.vue'
import { generateCombinations } from '@/utils/CreateVaraintItems/generateSubVariantCombinations'
import BaseSelectionImageModel from '@/components/basecomponents/BaseSelectionImageModel.vue'
import { OnClickOutside } from '@vueuse/components'
import { useIframe } from "@/stores/Iframe/Iframe"



const store = useAddProduct();
const storeAddProduct = useAddProduct();
const storeIframe = useIframe();

const storeProductOnEdit = useEditProduct();
const storeProductVariants = useProductVaraints();
const emit = defineEmits(['openModal']);
const route = useRoute();

const { productCodeProp, onEdit, prodcutVariantDetailsProp, prodcutVariantOptionProp, productIdProp } = defineProps(['productNameProp', 'productCodeProp', 'productDescriptionProp', 'onEdit', 'prodcutVariantDetailsProp', 'prodcutVariantOptionProp', 'productIdProp']);
const columnCount = 6;

onMounted(() => {
  initialize();
});

let indexOfSelectedImageVariant = ref(0)
let imgUrlOnSelected = ref('/UploadImage.png');

const imageSelectionModel = ref({
  show: false,
  title: "เลือกรูปภาพจากคลัง Assets",
  text: "คุณต้องการลบสินค้าหรือไม่",
})
const openedhindenrow: any = ref([]);
const productCode = ref(productCodeProp != '' ? productCodeProp : generateRandomProductCodeString(16));
const productId = ref(productIdProp)
const productCodeCount = ref(0);
const isProductCodeAvailable = ref(true);
const productCodeValidation = ref({
  require: false,
  lengthLessThan2: false,
  lengthMoreThan30: false,
  identicalProductCode: false,
});

const nameTimer = ref<number | any>(null);
const nameTimer2 = ref<number | any>(null);
const showSuggestions = ref<number | null>(null);
const defaultSuggestions = [
  { id: 1, name: 'สี' },
  { id: 2, name: 'รูปแบบ' },
  { id: 3, name: 'ขนาด' },
  { id: 4, name: 'รุ่น' }
]

const applyProductprice = ref('')
const applyProductstock = ref('')
const variantOptions = ref<VariantItems[]>(prodcutVariantOptionProp == '' ? [] : prodcutVariantOptionProp)
const subVariantDetails = ref<Record<string, any>>({});
const productVariantPriceValidationRequire = ref(false);
const productVariantSkuValidationRequire = ref(false);
const productskuErroridenticalProductCode = ref(false);
const productskuErrorLengthLessthan2 = ref(false);
const productVariantAttributeErrorIdentical = ref(false);
const VariantAttributeErrorIndex: Ref<number | null> = ref(null);
let isFirstClickOnSuggestionBar = true;
const limitVariant = { multipleVariantOption: 2, tableVariantItem: 10 }
const variantOptionsCount = computed(() => `(${variantOptions.value.length}/${limitVariant.multipleVariantOption})`)
const { app_name } = route.query

const showTableMultiVariant = computed(() => {
  const arrSubVariantName = Object.values(subVariantItems.value).map(subItem => subItem.name)
  const isSubVariantsHaveValue = arrSubVariantName.some(variantName => variantName !== "" || variantName !== "/")

  const arrVariantOption = variantOptions.value.map(subItem => subItem.variant)
  const isVariantsOptionHaveValue = arrVariantOption.some(option => option !== "")

  console.log('arrVariantOption :>> ', variantOptions.value);
  console.log('arrSubVariantName :>> ', subVariantItems.value);

  if (isSubVariantsHaveValue || isVariantsOptionHaveValue) {
    return true
  } else {
    return true
  }
})

function initialize() {
  if (onEdit) {
    setProductVariant()
  }
  setProductCode()
}

function togglehindenrow(index: number) {
  const indexOfIndex = openedhindenrow.value.indexOf(index);

  if (indexOfIndex !== -1) {
    openedhindenrow.value.splice(indexOfIndex, 1);
  } else {
    openedhindenrow.value.push(index);
  }
}

function openSelectImageModel(index: number, data: string) {
  if (data) {
    findIndexByImageUrl(data)
    storeProductVariants.SET_IMAGE_URL_ON_SELECTED(data)
  } else {
    storeProductVariants.SET_INDEX_IMAGE_VARIANTS_ITEM(-2)
  }
  indexOfSelectedImageVariant.value = index
  imageSelectionModel.value.show = true
}

function confrimModal(imageUrl: string, imageId: string) {

  // storeProductOnEdit.productItemById.productVariantDetails.images.image_url = imageUrl;
  if (onEdit) {
    subVariantItems.value[indexOfSelectedImageVariant.value].images[0].image_url = imageUrl;
    subVariantItems.value[indexOfSelectedImageVariant.value].images[0].id = imageId;

  } else {
    subVariantItems.value[indexOfSelectedImageVariant.value].images[0].image_url = imageUrl;
    subVariantItems.value[indexOfSelectedImageVariant.value].images[0].id = imageId;
  }
  imageSelectionModel.value.show = false
}

function closeModal() {
  imageSelectionModel.value.show = false
}

function closeSuggestionBar(index: number) {
  if (showSuggestions.value === index) {
    isFirstClickOnSuggestionBar = true;
    showSuggestions.value = null;
  }
}

function findIndexByImageUrl(targetImageUrl: string) {
  let itemImages = storeAddProduct.productImages.slice(1)
  for (const key in itemImages) {
    const item = itemImages[key];
    if (item.image_url == targetImageUrl) {
      storeProductVariants.SET_INDEX_IMAGE_VARIANTS_ITEM(parseInt(key))
      break;
    }
  }
}

function setProductCode() {

  store.SET_PRODUCT_CODE(productCode.value)
  productCodeCount.value = productCode.value.length
  if (!onEdit) {
    validateProductCode()
  }
}

let validationVariantsState = ref({
  isProductCodeValid: false,
});

function validateProductCode() {
  productCode.value = filteredProductCode(productCode.value);
  updateProductCode();

  const trimmedName = productCode.value.trim();
  checkAvailableProductCode()

  if (trimmedName === '') {
    productCodeValidation.value.require = true;
    validationVariantsState.value.isProductCodeValid = false;
  } else if (isLengthLessThan2(productCode.value)) {
    productCodeValidation.value.lengthLessThan2 = true;
    productCodeValidation.value.require = false;
    validationVariantsState.value.isProductCodeValid = false;
  } else if (isProductCodeAvailable.value === false) {
    productCodeValidation.value.identicalProductCode = true;
    productCodeValidation.value.lengthMoreThan30 = false;
    productCodeValidation.value.lengthLessThan2 = false;
    productCodeValidation.value.require = false;
    validationVariantsState.value.isProductCodeValid = false;
  }
  else {
    productCodeValidation.value.lengthMoreThan30 = false;
    productCodeValidation.value.lengthLessThan2 = false;
    productCodeValidation.value.require = false;
    productCodeValidation.value.identicalProductCode = false;
    validationVariantsState.value.isProductCodeValid = true;
    return true
  }
  validationVariantsState.value.isProductCodeValid = false;
  return false
}

function validateProductCodeInVariant(item: any) {

  item[1].sku = filteredProductCode(item[1].sku);
  checkAvailableProductCodeInDataTable(item)

  if (item[1].sku === '') {
    productVariantSkuValidationRequire.value = true;
    item[1].skuError = true;
  } else if (isLengthLessThan2(item[1].sku)) {
    productskuErrorLengthLessthan2.value = true;
    productVariantSkuValidationRequire.value = true;
    item[1].skuErrorlengthLessThan2 = true;
    item[1].skuError = false;
  } else if (item[1].skuErroridenticalProductCode) {
    productVariantSkuValidationRequire.value = true;
    item[1].skuError = false;
    item[1].skuErrorlengthLessThan2 = false;
  }
  else {
    productskuErrorLengthLessthan2.value = false;
    item[1].skuErroridenticalProductCode = false;
    productVariantSkuValidationRequire.value = false;
    item[1].skuErrorlengthLessThan2 = false;
    item[1].skuError = false;
  }
}

function validateProductBarcode(item: any) {
  item[1].barcode = filteredProductBarCode(item[1].barcode);
}

function validateVariantAttribute(item: any, index: number) {
  const variants = variantOptions.value.map((item: { variant: any }) => item.variant);
  const filteredOptions = variants.filter((_, i) => i !== index); // Changed the parameter name to avoid confusion
  const duplicatesExist = new Set(filteredOptions).size !== filteredOptions.length;
  const isInFilteredOptions = filteredOptions.some(filteredItem => filteredItem === item.variant);

  if (isInFilteredOptions && item.variant !== '') {
    if (duplicatesExist) {
      return
    }
    VariantAttributeErrorIndex.value = index;
    productVariantAttributeErrorIdentical.value = true;
  } else {
    if (duplicatesExist) {
      return
    }
    VariantAttributeErrorIndex.value = null;
    productVariantAttributeErrorIdentical.value = false;
  }
}

const updateProductCode = () => {
  storeProductOnEdit.SET_PRODUCT_CODE(productCode.value)
  productCodeCount.value = productCode.value.length
}

function checkAvailableProductCode() {
  if (nameTimer.value !== null) {
    clearTimeout(nameTimer.value);
  }
  nameTimer.value = setTimeout(async () => {
    try {

      const result = await store.checkAvailableProductCode(productCode.value);

      if (onEdit && result.code) {
        if (result.id === productId.value && result.code === productCode.value) {
          isProductCodeAvailable.value = true;
        } else {
          isProductCodeAvailable.value = false;
        }
      }

      if (!onEdit && result.code) {
        isProductCodeAvailable.value = false;
      }
    } catch (e: any) {
      isProductCodeAvailable.value = true;
      throw new Error('Error: ' + e.message);
    }
  }, 200);
}

function checkAvailableProductCodeInDataTable(item: any) {

  if (nameTimer2.value !== null) {
    clearTimeout(nameTimer2.value);
  }
  nameTimer2.value = setTimeout(async () => {
    try {
      const result = await store.checkAvailableProductSkuVariant(item[1].sku)
      if (onEdit && result.code) {
        if (result.id === productId.value) {
          const skus = result.variant.map((item: { sku: string }) => item.sku);
          if (skus.includes(item[1].sku)) {
            item[1].skuErroridenticalProductCode = false;
            productskuErroridenticalProductCode.value = false;
          }

        } else if (result.id !== productId.value) {
          item[1].skuErroridenticalProductCode = true;
          productskuErroridenticalProductCode.value = true;
        }

      }

      if (!onEdit && result.code) {

        item[1].skuErroridenticalProductCode = true;
        productskuErroridenticalProductCode.value = true;
      }
    } catch (e: any) {
      productskuErroridenticalProductCode.value = false;
      item[1].skuErroridenticalProductCode = false;
      throw new Error('Error: ' + e.message);
    }
  }, 200);

}

function createSubVariantsFromVariantOptions(variantOptions: any) {
  return variantOptions.map((variant: any) => variant.subVariant);
}

const subVariantItems = computed(() => {

  const subVariants = createSubVariantsFromVariantOptions(variantOptions.value)
  const combinedVariantsArray: string[] = generateCombinations(subVariants);

  const subVariantDetails = ref<Record<string, any>>({});
  combinedVariantsArray.forEach((item: any, index: any) => {
    const variantDetails = prodcutVariantDetailsProp[index];
    const sku = variantDetails ? variantDetails.sku || '' : storeProductOnEdit.productItemById.productCode + `-${index + 1}`;
    const barcode = variantDetails ? variantDetails.barcode : '';
    const price = variantDetails ? variantDetails.price ?? 0 : '';
    const stock = variantDetails ? variantDetails.stock ?? 0 : '';
    const image_url = variantDetails ? variantDetails.images[0].image_url : '';
    subVariantDetails.value[index] = {
      name: item,
      sku: onEdit && prodcutVariantDetailsProp.length != 0 ? sku : storeAddProduct.productCode + `-${index + 1}`,
      barcode: onEdit && prodcutVariantDetailsProp.length != 0 ? barcode : '',
      description: '',
      price: onEdit && prodcutVariantDetailsProp.length != 0 ? price : '',
      stock: onEdit && prodcutVariantDetailsProp.length != 0 ? stock : '',
      images: [
        {
          id: '',
          image_url: onEdit && prodcutVariantDetailsProp.length != 0 ? image_url : '',
        }
      ],
      skuError: false,
      skuErrorlengthLessThan2: false,
      skuErrorlengthMoreThan30: false,
      skuErroridenticalProductCode: false,
      priceError: false
    }
  })

  storeAddProduct.SET_PRODUCT_MAIN_VARIANT(variantOptions.value)
  storeAddProduct.SET_PRODUCT_VARIANT(subVariantDetails.value)

  storeProductOnEdit.SET_PRODUCT_MAIN_VARIANT(variantOptions.value)
  storeProductOnEdit.SET_PRODUCT_VARIANT(subVariantDetails.value)


  return subVariantDetails.value
})

function addProductVariantOption(mainVariant: any, subVariant: any) {
  const id = variantOptions.value.length > 0 ? variantOptions.value[variantOptions.value.length - 1]._id + 1 : 1;
  let newVariantOption = { _id: id, variant: mainVariant, subVariant: subVariant };
  variantOptions.value.push(newVariantOption);
}

function deleteProductVariant(item: any) {
  const index = variantOptions.value.indexOf(item);
  const isFieldEmpty = item.variant.length === 0 && item.subVariant.length === 0
  const appName = storeIframe.appName
  if (isFieldEmpty) {
    confirmDeleteProductVariant(index)
  }
  else {
    if (appName) {
      const data = {
        topic: 'pis.product.variant',
        sender: 'pis.product',
        payload: {
          "modal": {
            "message": "คุณต้องการลบ Variant นี้ ใช่หรือไม่",
            "icon": {
              "name": "warning",
              "color": "ssk-color-red"
            },
            "data": {
              "id": index
            }
          }
        }
      }
      window.parent.postMessage(JSON.stringify(data), '*');

    } else {
      emit('openModal', index)
    }
  }

}


window.addEventListener('message', (event) => {
  const data = JSON.parse(event.data)
  if (data.topic === "sellercenter.product.variant.reply") {
    confirmDeleteProductVariant(data.payload.data.id)
  }
});

function confirmDeleteProductVariant(index: any) {
  if (index !== -1) {
    variantOptions.value.splice(index, 1);
  }
};

function validateProductOptionVariant() {
  // Check if all Option varient isEmpty
  const someOptionVariantHaveValue = variantOptions.value.some((option: any) => {
    return option.variant !== "" && option.subVariant.length !== 0;
  })

  // Check if any option variant is empty
  const isOptionVariantsEmpty = variantOptions.value.some((option: any) => {
    return option.variant === "" || option.subVariant.length === 0;
  });

  // Check if any sub-variant item is empty
  const isSubVariantsEmpty = Object.values(subVariantItems.value).some(item => {
    return item.name === "" || item.price === "" || item.sku === "";
  });

  // Check if there are any variant options
  const hasVariantOptions = variantOptions.value.length > 0;

  // Check if any condition fails
  if (hasVariantOptions) {
    if (someOptionVariantHaveValue && isSubVariantsEmpty) {
      // Validation failed
      return false;
    } else if (productskuErroridenticalProductCode.value === true) {
      // Validation failed
      return false;
    } else if (productskuErrorLengthLessthan2.value === true) {
      // Validation failed
      return false;
    } else if (productVariantAttributeErrorIdentical.value === true) {
      // Validation failed
      return false;
    }
    else {
      // Validation successful
      return true
    }
  }
  else {
    // Validation successful
    return true;
  }
}

const validateProductVariantPrice = () => {
  applyProductprice.value = filteredProductPrice(applyProductprice.value);
};

const validateProductVariantStock = () => {
  applyProductstock.value = filteredProductStock(applyProductstock.value);
};

const applyPriceToAllProducts = () => {
  const inputPrice = applyProductprice.value;
  const formattedPrice = parseFloat(inputPrice).toFixed(2);
  const numericPrice = parseFloat(formattedPrice);

  if (!isNaN(numericPrice)) {
    Object.values(subVariantItems.value).forEach(variant => {
      variant.price = numericPrice;
      variant.priceError = false
    });
  }
};

const applyStockToAllProducts = () => {
  const inputPrice = applyProductstock.value;


  if (inputPrice) {
    Object.values(subVariantItems.value).forEach(variant => {
      variant.stock = inputPrice;
    });
  }
};


function validateProductPriceSubVariant(item?: any) {
  item[1].price = filteredProductSubVariantPrice(item[1]?.price);
  if (item[1].price === '') {
    productVariantPriceValidationRequire.value = true;
    item[1].priceError = true
  } else {
    productVariantPriceValidationRequire.value = false;
    item[1].priceError = false
    return true;
  }
  return true
}

function validateProductStockSubVariant(item?: any) {
  item[1].stock = filteredProductStock(item[1]?.stock);
}

function filteredItems(item: any) {
  if (item.length == 0) {
    return defaultSuggestions
  }
  if (item && item.length >= 1) {
    return defaultSuggestions.filter((obj) => {
      return obj.name.toLowerCase().indexOf(item.toLowerCase()) > -1;
    });
  } else {
    return [];
  }
};

function onInputFocus(index: number) {
  if (showSuggestions.value === null) {
    showSuggestions.value = index;
  } else if (showSuggestions.value === index) {
    showSuggestions.value === null
  }
};

function onInputClick(index: number) {
  if (isFirstClickOnSuggestionBar) {
    showSuggestions.value = index
    isFirstClickOnSuggestionBar = false;
    return;
  }
  if (showSuggestions.value === index) {
    isFirstClickOnSuggestionBar = true;
    showSuggestions.value = null
  }
};

function onClickSelectVariant(item: any, variant: string, index: number) {
  item.variant = variant;
  validateVariantAttribute(item, index)
  showSuggestions.value = null;
}

function setProductVariant() {
  if (onEdit) {
    storeProductOnEdit.SET_PRODUCT_MAIN_VARIANT(variantOptions.value)
    storeProductOnEdit.SET_PRODUCT_VARIANT(subVariantDetails.value)
  } else {
    storeAddProduct.SET_PRODUCT_MAIN_VARIANT(variantOptions.value)
    storeAddProduct.SET_PRODUCT_VARIANT(subVariantDetails.value)
  }




  validateProductOptionVariant()
}

defineExpose({
  validateProductPriceSubVariant,
  validateProductOptionVariant,
  validateProductCode,
  productVariantSkuValidationRequire,
  productCodeValidation,
  confirmDeleteProductVariant,
  productVariantAttributeErrorIdentical
})


</script>

<style scoped>
@import '../../assets/input.css';

.collapsable-td {
  width: 980px;
  max-height: 140px;
  min-height: 140px;
}

.collapsableDiv {
  position: relative;
  width: 980px;
  height: 140px;
  min-height: 140px;
  transform-origin: top;

  border-bottom: 1px solid var(--color-stroke-divider, #E5E7EB);

}

.table-data-collapsable {
  max-width: 155px;
  max-height: 140px;
  min-height: 140px;
}

.table-data-row-no-border {
  border-bottom: none !important;
  /* Remove the border */
}


.img-table-data {
  display: flex;
  justify-content: center;
  align-items: center;

  background-repeat: no-repeat;
  background-size: cover;
  width: 100.5px;
  height: 100.5px;
  position: relative;
  padding: 16px;

  border-radius: 8.375px;
  border: var(--Measurement-0, 2.094px) solid var(--color-stroke-default, #E5E7EB);

  box-sizing: border-box;
  overflow: hidden;
}

.img-table-data:hover {
  cursor: pointer;
}

.img-container-table-data {
  height: 100%;
  display: flex;
  justify-content: center;
  align-items: center;

  position: relative;
  padding: 16px;
}

.topic-input-text {
  color: var(--color-text-default, #1F2937);

  /* DB HeaventRounded/Base/24px - Regular */
  font-family: "DB HeaventRounded";
  font-size: 24px;
  font-style: normal;
  font-weight: 400;
  line-height: 100%;

  padding-bottom: 4px
}

.product-variants-container {
  display: flex;
  min-width: 1048px;
  padding: var(--space-24x, 24px) var(--space-32x, 32px);
  flex-direction: column;
  align-items: flex-start;
  min-height: 358px;
  border-radius: var(--radius-rounded-8px, 8px);
  border: 1px solid var(--color-stroke-default, #E5E7EB);
  background: var(--color-bg-default, #FFF);

}

.product-attribute {
  width: 100%;
}

.product-attribute-topic-text {
  color: var(--color-text-default, #1F2937);

  font-family: "DB HeaventRounded";
  font-size: 24px;
  font-style: normal;
  font-weight: 700;
  line-height: 100%;

  margin-top: 24px;
  margin-bottom: 16px;
}

.topic-text-container {
  display: flex;

}

.sub-topic-input-text {
  font-size: 24px;
  color: #6B7280
}

.inner-container {
  width: 100%;
}

.inner-container-table-multi-variant {
  border-radius: 8px;
  margin-top: 40px;
}

.topic-text-apply-all {
  display: flex;

}

.input-variant-container {
  position: relative;
  width: 100%;
  gap: 16px;
  margin-bottom: 16px;
}

.variant-detail-container {
  display: flex;
  justify-content: space-between;
}

.right-variant-container {
  display: flex;
  align-items: self-start;
}

.price-variant-input {
  display: flex;
  min-width: 402px;
  height: 40px;
  padding: 8px 8px 8px 8px;
  align-items: flex-start;
  gap: 8px;
  flex: 1 0 0;
  border-radius: var(--radius-rounded-8-px, 8px);
  border: 1px #E5E7EB solid;

  padding-left: 16px;
  padding-right: 16px;
  padding-top: 8px;
  padding-bottom: 8px;

  font-size: 24px;
  font-family: DB HeaventRounded;
  font-style: normal;
  font-weight: 400;
  line-height: 100%;
}

.price-variant-input:focus {
  border-color: #1B8BF5;
  outline: none;
}

.price-variant-input:hover {
  cursor: pointer;
}

.price-variant::placeholder {
  font-size: 24px;
  color: #6B7280;
  visibility: visible;
}

.price-variant-button {
  display: flex;
  padding: 8px 16px;
  justify-content: center;
  align-items: center;
  gap: 8px;
  margin-left: 8px;

  border-radius: var(--radius-rounded-8-px, 8px);
  /* opacity: 0.5; when the diasble button */
  background: var(--color-brand-secondary-6, #32A9FF);

  border-radius: var(--radius-rounded-8-px, 8px);
  border: 1px solid var(--color-stroke-default, #E5E7EB);

  color: var(--color-text-inverse, #FFF);
  text-align: center;

  font-family: DB HeaventRounded;
  font-size: 24px;
  font-style: normal;
  font-weight: 400;
  line-height: 100%;
}

.price-variant-button:hover {
  cursor: pointer;
}

.variant-apply-all-container {
  display: flex;
  flex-direction: row;
  gap: 24px;
}

.variant-apply-all-inner-container {
  display: flex;
}

.error-border-sub-variant-price {
  border: 1px solid #E11D48;
}

.variant-table-container {
  overflow: hidden;
  margin-top: 24px;
  border-radius: 8px;
  border: 1px solid var(--color-stroke-default, #E5E7EB);
  max-width: 984px;
}

.table-variant {
  width: 100%;
  border-collapse: collapse;
}

.table-variant-single {
  width: 100%;
}

.variant-table-header {
  color: var(--color-text-default, #1F2937);
  background: var(--color-bg-default-darker, #F9FAFB);
  font-family: DB HeaventRounded;
  font-size: 20px;
  font-style: normal;
  font-weight: 500;
  line-height: 100%;

  border-bottom: 1px solid var(--color-stroke-divider, #E5E7EB);
}

#table-header-order,
#table-header-variant-name,
#table-header-price,
#table-header-sku,
#table-header-barcode,
#table-header-stock {
  color: var(--color-text-default, #1F2937);
  font-family: DB HeaventRounded;
  font-size: 20px;
  font-style: normal;
  font-weight: 500;
  line-height: 100%;
  text-align: start;
  padding: 14px 12px;
  max-height: 48px;

}

.table-data-row {
  border-bottom: 1px solid var(--color-stroke-divider, #E5E7EB);
}

.table-header-row-single,
.table-data-row-single {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
}

.table-header-row-multi,
.table-data-row-multi {
  display: grid;
  grid-template-columns: 82px repeat(5, 165px) minmax(72px, 1fr);
}


#table-data-order,
#table-data-image,
#table-data-variant-name,
#table-data-price,
#table-data-sku,
#table-data-stock {
  color: var(--color-text-default, #1F2937);
  font-family: DB HeaventRounded;
  font-size: 24px;
  font-style: normal;
  font-weight: 400;
  line-height: 100%;

}

#table-data-order {
  height: 72px;
  padding: 16px;
}

#table-data-image {
  display: flex;
  height: 72px;
  min-height: 72px;
  padding: var(--space-16-x, 16px) 24px;
  align-items: center;
  gap: 8px;
}

#table-data-variant-name {
  padding: 16px 8px;
  display: flex;
  align-items: center;
}

#variant-item-name {
  width: 100%;
  word-wrap: break-word;
  min-width: 24px;
  padding: 0px 8px;
  gap: 4px;
  flex-shrink: 0;

  border-radius: var(--radius-rounded-8px, 8px);
  border: 1px solid var(--color-stroke-default, #E5E7EB);
  background: var(--color-bg-default-darker, #F9FAFB);
}

#table-data-price,
#table-data-barcode {
  padding: 14px;
}

#table-data-sku,
#table-data-stock,
#table-header-status {
  padding: 16px;
}

#table-data-price,
#table-data-barcode,
#table-data-sku,
#table-data-stock,
#table-header-status,
#table-data-status {
  display: flex;
  align-items: center;
  justify-content: center;
}

.table-data-price-input,
.table-data-sku-input,
.table-data-stock-input,
.table-data-barcode-input {
  display: flex;
  min-height: 40px;
  align-items: flex-start;
  flex: 1 0 0;
  border-radius: var(--radius-rounded-8-px, 8px);
  border: 1px #E5E7EB solid;

  padding: 8px;
  padding-left: 16px;

  font-size: 24px;
  font-family: DB HeaventRounded;
  font-style: normal;
  font-weight: 400;
  line-height: 100%;
}

.table-data-stock-input {
  text-align: end;
}

.table-data-price-input {
  text-align: end;
}

.table-data-price-input:focus,
.table-data-sku-input:focus,
.table-data-stock-input:focus,
.table-data-barcode-input:focus {
  border-color: #1B8BF5;
  outline: none;
}

.table-data-price-input:hover,
.table-data-sku-input:hover,
.table-data-stock-input:hover {
  cursor: pointer;
}

.table-data-price-input {
  width: 100%;
}

.table-data-barcode-input {
  width: 100%;
}

.table-data-sku-input {
  width: 100%;
}

.table-data-stock-input {
  width: 100%;
  text-align: end;
}

.table-data-price-input-on-error,
.table-data-sku-input-on-error {
  display: flex;
  height: 40px;
  align-items: flex-start;
  flex: 1 0 0;
  border-radius: var(--radius-rounded-8-px, 8px);
  border: 1px #E11D48 solid;

  padding: 8px;
  padding-left: 16px;

  font-size: 24px;
  font-family: DB HeaventRounded;
  font-style: normal;
  font-weight: 400;
  line-height: 100%;
}

.table-data-price-input-on-error {
  width: 162px;
}

.table-data-sku-input-on-error {
  width: 159px;
}

.table-data-price-input-on-error:hover,
.table-data-sku-input-on-error:hover {
  cursor: pointer;
}

.table-data-price-input-on-error:focus,
.table-data-sku-input-on-error:focus {
  border-color: #1B8BF5;
  outline: none;
}

.variant-table-body {
  background: var(--color-bg-default, #FFF);
}

.topic-add-variant {
  font-size: 24px;
  width: 300px;
}

.topic-add-sub-variant {
  font-size: 24px;
  width: 488px;
  margin-left: 16px;
}

.button-add-variant {

  justify-content: center;
  align-items: center;
  gap: 8px;
  display: inline-flex;

  margin-top: 8px;

  width: 984px;
  height: 44px;

  padding-left: 16px;
  padding-right: 16px;
  padding-top: 8px;
  padding-bottom: 8px;

  border-radius: 8px;
  border: 1px #1B8BF5 solid;

  background: white;

  font-size: 24px;
  font-family: DB HeaventRounded;
  font-style: normal;
  color: #1B8BF5;
  font-weight: 400;
  line-height: 100%;

}

.button-add-variant:hover {
  cursor: pointer;
  color: #1a77ce;
}

.button-delete-variant {
  width: 40px;
  height: 40px;

  display: flex;
  padding: 7px 15px;
  justify-content: center;
  align-items: center;
  gap: 8px;

  color: var(--color-red-500, #EF4444);
  text-align: center;

  font-family: DB HeaventRounded;
  font-size: 24px;
  font-style: normal;
  font-weight: 400;
  line-height: 100%;

  border-radius: var(--radius-rounded-8-px, 8px);
  border: 1px solid var(--color-red-500, #EF4444);
  background: var(--color-bg-default, #FFF);

  cursor: pointer;
}

.product-number-variant-button {
  display: flex;
  padding: 8px 16px;
  justify-content: center;
  align-items: center;
  gap: 8px;
  margin-left: 8px;

  border-radius: var(--radius-rounded-8-px, 8px);
  background: var(--color-brand-secondary-6, #32A9FF);

  border-radius: var(--radius-rounded-8-px, 8px);
  border: 1px solid var(--color-stroke-default, #E5E7EB);

  color: var(--color-text-inverse, #FFF);
  text-align: center;

  font-family: DB HeaventRounded;
  font-size: 24px;
  font-style: normal;
  font-weight: 400;
  line-height: 100%;
}

.product-number-variant-button:hover {
  cursor: pointer;
}

.text-input-variant {
  border: 1px #E5E7EB solid;
  border-radius: 8px;
  background: white;
  width: 300px;
  height: 40px;

  padding-left: 16px;
  padding-right: 16px;
  padding-top: 8px;
  padding-bottom: 8px;

  font-size: 24px;
  font-family: DB HeaventRounded;
  font-style: normal;
  font-weight: 400;
  line-height: 100%;
}

.text-input-variant:focus {
  border-color: #1B8BF5;
  outline: none;
}

.text-input-variant:hover {
  cursor: pointer;
}

.text-input-variant::placeholder {
  font-size: 24px;
}

.text-input-variant-on-error {
  border-radius: var(--radius-rounded-8-px, 8px);
  border: 1px #E11D48 solid;
  background: white;
  width: 300px;
  height: 40px;

  padding-left: 16px;
  padding-right: 16px;
  padding-top: 8px;
  padding-bottom: 8px;

  font-size: 24px;
  font-family: DB HeaventRounded;
  font-style: normal;
  font-weight: 400;
  line-height: 100%;
}

.text-input-variant-on-error:focus {
  border: 1px #E11D48 solid;

}

.text-input-sub-variant {
  border: 1px #E5E7EB solid;
  border-radius: 8px;
  background: white;
  width: 488px;
  height: 40px;


  padding-right: 16px;
  padding-top: 8px;
  padding-bottom: 8px;

  font-size: 24px;
  font-family: DB HeaventRounded;
  font-style: normal;
  font-weight: 400;
  line-height: 100%;
}

.text-input-sub-variant:focus {
  border-color: #1B8BF5;
  outline: none;
}

.text-input-sub-variant:hover {
  cursor: pointer;
}

.text-input-sub-variant::placeholder {
  font-size: 24px;
}

.left-variant-container {
  width: 360px;
}

.li-search-variant {
  display: flex;
  align-items: center;

  width: 360px;
  height: 44px;
  padding: 0px var(--space-16-x, 16px);
  align-items: center;
  gap: 8px;

  color: var(--color-text-default, #1F2937);

  font-family: DB HeaventRounded;
  font-size: 24px;
  font-style: normal;
  font-weight: 400;
  line-height: 100%;

  cursor: pointer;


}

.li-search-variant:hover {
  border-radius: var(--radius-rounded-8px, 8px);
  color: var(--color-text-inverse, #FFF);
  background: var(--color-brand-secondary-6, #EC5E2A);
}

.ul-search-variant {
  margin-top: 4px;
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  flex: 1 0 0;
  padding: 0;

  border-radius: var(--radius-rounded-8px, 8px);
  border: 1px solid var(--color-stroke-default, #E5E7EB);
  background: var(--color-bg-default, #FFF);

  position: absolute;
  z-index: 1;

  color: var(--color-text-default, #1F2937);
  font-family: "DB HeaventRounded";
  font-size: 24px;
  font-style: normal;
  font-weight: 400;
  line-height: 100%;
}

.icon-outline-chevron-down:hover {
  cursor: pointer;
}

.icon-input-container {
  position: relative;
}

.icon-chevron {
  position: absolute;
  top: 50%;
  right: 16px;
  transform: translateY(-45%);
}

.icon-chevron:hover {
  cursor: pointer;
}

/* Image Styles */
.fit-image {
  width: 100%;
  height: 48px;
  object-fit: cover;
  border-radius: 4px;
  border: 1px solid var(--color-stroke-default, #E5E7EB);
}

input[type=number]::-webkit-inner-spin-button,
input[type=number]::-webkit-outer-spin-button {
  -webkit-appearance: none;
  margin: 0;
}

input[type=number] {
  -moz-appearance: textfield;
  /* Firefox */
}



#product-code-id {
  max-width: 162px;
  min-height: 32px;
}
</style>