<template>
  <div class="product-variants-container" ref="traget">
    <!-- Variants -->
    <div>
      <ssk-text size="lg" color="black.900" fontWeight="bold">{{ ProductVariant.productOptions }}</ssk-text>
    </div>
    <div class="divider"></div>

    <!-- Productcode section -->
    <div class="product-code">
      <div class="topic-input-text">
        <p>{{ ProductVariant.productCode }}<span style="color: red;"> *</span></p>
      </div>
      <input class="text-input" :class="{
        'on-error-validation-border':
          productCodeValidation.require ||
          productCodeValidation.identicalProductCode ||
          productCodeValidation.lengthLessThan2

      }" placeholder="PC1029384756" v-model="productCode" @input="onInputProductCode('VaraintsComponentInteraction')"
        @blur="validateProductCode('VaraintsComponentInteraction')" style="width: 980px;" :disabled="onEdit">
      <div class="helper-text-variant-section" id="product-code-id-variant-section">
        <div class="validation-text">
          <p v-if="productCodeValidation.require">{{ ProductVariant.validateProductCode }}</p>
          <p v-else-if="productCodeValidation.lengthLessThan2">{{ ProductVariant.validateProductCodeMoreThantwo }}</p>
          <p v-else-if="productCodeValidation.identicalProductCode">{{ ProductVariant.validateProductCodeDuplicate }}
          </p>
        </div>
      </div>
    </div>

    <!-- Productattribute section -->
    <div class="product-attribute">
      <div>
        <p class="product-attribute-topic-text">
          {{ ProductVariant.otherProductOptions }}
          <span style="color: #32A9FF; padding-left: 8px;" v-if="variantOptions.length > 0">
            {{ variantOptionsCount }}
          </span>
        </p>
      </div>
      <div>
        <!-- Variant option -->
        <div class="inner-container" ref="innerContainerRef">
          <div v-for="(item, index) in variantOptions" :key="item._id" class="input-variant-container">
            <div class="topic-text-container">
              <p class="topic-add-variant">{{ ProductVariant.productOptionsAt }} {{ index + 1 }} <span
                  style="color: red;"> *</span></p>
              <p class="topic-add-variant">{{ ProductVariant.subOptions }} <span style="color: red;"> *</span></p>
            </div>

            <div class="variant-detail-container">
              <div class="left-variant-container">

                <OnClickOutside @trigger="closeSuggestionBar(index)" :key="'outsideClick_' + index">
                  <div class="icon-input-container">
                    <div tabindex="0" @blur="validateVariantAttribute(item, index)">
                      <ssk-icon class="icon-chevron"
                        :name="showSuggestions === index ? 'outline-chevron-up' : 'outline-chevron-down'"
                        color="#6B7280" @click="onInputSuggestionBarClick(item, index, true)"></ssk-icon>
                    </div>
                    <input type="text" class="text-input-variant" placeholder="ตัวเลือกสินค้า" v-model="item.variant"
                      @focus="onInputSuggestionBarFocus(index)" style="width: 360px;"
                      @click="onInputSuggestionBarClick(item, index, true)" @input="onInputVariantOption(item, index)"
                      @blur="validateVariantAttribute(item, index)"
                      :class="{ 'text-input-variant-on-error': productVariantAttributeErrorIdentical && VariantAttributeErrorIndex === index || item.isErr }"
                      :maxlength="20">
                  </div>
                </OnClickOutside>

                <!-- Suggestion bar -->

                <div v-if="showSuggestions === index">
                  <ul class="ul-search-variant">
                    <li class="li-search-variant" v-for="(obj, objIndex) in filteredItemsInSuggestionBar(item.variant)"
                      :key="objIndex" @click="onClickSelectVariant(item, obj.name, index)" @mousedown.prevent>
                      {{ obj.name }}
                    </li>
                  </ul>
                </div>
                <div class="helper-text-input-variant" style="padding-top: 4px;"
                  v-if="productVariantAttributeErrorIdentical && VariantAttributeErrorIndex === index || item.isErr">
                  <div class="validation-text" style="z-index: 1;">
                    <p v-if="productVariantAttributeErrorIdentical && VariantAttributeErrorIndex === index">
                      {{ ProductVariant.productOptionAlreadyExists }}</p>
                    <p v-if="item.isErr">{{ ProductVariant.pleaseEnterProductOption }}</p>
                  </div>
                </div>

              </div>

              <div class="middle-variant-container">
                <Inputtag v-model="item.subVariant" :prodcut-variant-details-prop="prodcutVariantDetailsProp"
                  input-width="552" input-place-holder="กรอกตัวเลือกย่อย" :single-delete-tag="true"
                  :isValidateEmpty="true" :tagItem="item.subVariant" :variantIndex="index"
                  @setStatusHasTagLeft="setStatusHasTagLeft" @addTag="generateVariantCombination"
                  @removeTag="generateVariantCombination" @removeTagIcon="generateVariantCombination" />
              </div>

              <div class="right-variant-container">
                <button @click="deleteProductVariant(item, index)" class="button-delete-variant"><ssk-icon
                    name="solid-trash" size="lg" style="padding: 8px;"></ssk-icon></button>
              </div>
            </div>

          </div>

          <div v-if="variantOptions.length < limitVariant.multipleVariantOption">
            <button @click="addProductVariantOption('', [])" class="button-add-variant">
              <ssk-icon name="solid-plus-small" themeColor="scondary" />
              {{ ProductVariant.addProductOption }}
            </button>
          </div>
        </div>

        <!-- Single variant table -->
        <div class="inner-container-table-single-variant" v-if="variantOptions.length === 0">
          <!-- Table Section -->
          <div class="variant-table-container">
            <table class="table-variant table-variant-single">
              <thead class="variant-table-header">
                <tr class="table-header-row-single"
                  :style="{ gridTemplateColumns: productPhysical && !onEdit ? 'repeat(4, 1fr)' : 'repeat(3, 1fr)' }">
                  <th id="table-header-sku">{{ ProductVariant.sku }}<span style="color: red;"> *</span></th>
                  <th id="table-header-barcode">{{ ProductVariant.barcode }}</th>
                  <th id="table-header-price">ราคา<span style="color: red;"> *</span></th>
                  <th id="table-header-stock" v-if="productPhysical && !onEdit">{{ ProductVariant.initialStock }}</th>
                </tr>
              </thead>
              <tbody class="variant-table-body" id="table-row-data">
                <template v-for="(item, index) in Object.entries(singleSubVariantDetails)" :key="index">
                  <tr class="table-data-row table-data-row-single" :class="'table-data-row-no-border'"
                    :style="{ gridTemplateColumns: productPhysical && !onEdit ? 'repeat(4, 1fr)' : 'repeat(3, 1fr)' }">
                    <td id="table-data-sku">
                      <input class="table-data-sku-input"
                        :class="{ 'table-data-sku-input-on-error': item[1].skuError || item[1].skuErrorlengthLessThan2 || item[1].skuErrorlengthMoreThan30 || item[1].skuErroridenticalProductCode }"
                        placeholder="กรอกรหัส SKU" v-model="item[1].sku" @input="validateProductCodeInVariant(item)"
                        @blur="validateProductCodeInVariant(item)" style="width: 100%;" :disabled="true">
                      <div class="helper-text" id="product-code-id"
                        v-if="item[1].priceError || item[1].skuError || item[1].skuErrorlengthLessThan2 || item[1].skuErrorlengthLessThan2 || item[1].skuErroridenticalProductCode">
                        <div class="validation-text">
                          <p v-if="item[1].skuError">{{ ProductVariant.pleaseEnterSku }}</p>
                          <p v-else-if="item[1].skuErrorlengthLessThan2">{{
                            ProductVariant.pleaseEnterAtLeastTwoCharactersForProductCode }}</p>
                          <p v-else-if="item[1].skuErrorlengthMoreThan30">{{
                            ProductVariant.productCodeSupportsUpToThirtyCharacters }}</p>
                          <p v-else-if="item[1].skuErroridenticalProductCode">{{ ProductVariant.duplicateSku }}</p>
                        </div>
                      </div>
                    </td>

                    <td id="table-data-barcode">
                      <input class="table-data-barcode-input barcode-single" placeholder="1234567890123"
                        v-model="item[1].barcode" @input="validateProductBarcode(item)" style="width: 100%;">
                      <div class="helper-text" id="product-code-id"
                        v-if="item[1].priceError || item[1].skuError || item[1].skuErrorlengthLessThan2 || item[1].skuErrorlengthLessThan2 || item[1].skuErroridenticalProductCode">
                      </div>
                    </td>

                    <td id="table-data-price">
                      <input class="table-data-price-input"
                        :class="{ 'table-data-price-input-on-error': item[1].priceError }" placeholder="0"
                        v-model="item[1].price" @input="validateProductPriceSubVariant(item)"
                        @blur="validateProductPriceSubVariant(item)" style="width: 100%;">

                      <div class="helper-text" id="product-code-id"
                        v-if="item[1].priceError || item[1].skuError || item[1].skuErrorlengthLessThan2 || item[1].skuErrorlengthLessThan2 || item[1].skuErroridenticalProductCode">
                        <div class="validation-text">
                          <p v-if="item[1].priceError">{{ ProductVariant.pleaseEnterPrice }}</p>
                        </div>
                      </div>

                    </td>

                    <td id="table-data-stock" v-if="productPhysical && !onEdit">
                      <input class="table-data-stock-input" placeholder="0" v-model="item[1].stock"
                        @input="validateProductStockSubVariant(item)" @blur="validateProductStockSubVariant(item)"
                        style="width: 100%;">
                      <div class="helper-text" id="product-code-id"
                        v-if="item[1].priceError || item[1].skuError || item[1].skuErrorlengthLessThan2 || item[1].skuErrorlengthLessThan2 || item[1].skuErroridenticalProductCode">
                      </div>
                    </td>
                  </tr>
                </template>
              </tbody>
            </table>
          </div>
        </div>

        <!-- Multi variant table -->
        <div class="inner-container-table-multi-variant" v-else>
          <!-- Apply all -->
          <div class="topic-text-apply-all" v-if="false">
            <div class="variant-apply-all-container">

              <div>
                <p class="topic-input-text">{{ ProductVariant.setSamePriceForAll }}</p>
                <div class="variant-apply-all-inner-container">
                  <input class="price-variant-input" placeholder="กรอกราคาสินค้า" v-model="applyProductprice"
                    @input="validateProductVariantPriceApplyAll" />
                  <button class="price-variant-button" @click="applyPriceToAllProducts">
                    {{ ProductVariant.okButton }}
                  </button>
                </div>
              </div>

              <div>
                <p class="topic-input-text">{{ ProductVariant.setSameInitialStockForAll }}</p>
                <div class="variant-apply-all-inner-container">
                  <input class="price-variant-input" placeholder="กรอกจำนวนสินค้า" v-model="applyProductstock"
                    @input="validateProductVariantStockApplyAll" />
                  <button class="product-number-variant-button" @click="applyStockToAllProducts">
                    {{ ProductVariant.okButton }}
                  </button>
                </div>
              </div>

            </div>
          </div>

          <!-- Table Section -->
          <div class="variant-table-container" v-if="isShowTableMultiVariant">
            <table class="table-variant">
              <thead class="variant-table-header">
                <tr class="table-header-row-multi"
                  :style="{ gridTemplateColumns: productPhysical && !onEdit ? ' 82px repeat(5, 165px) minmax(72px, 1fr)' : '82px repeat(4, 1fr) 72px' }">
                  <th id="table-header-order"></th>
                  <th id="table-header-variant-name">{{ ProductVariant.productOptions }}</th>
                  <th id="table-header-sku">{{ ProductVariant.sku }}<span style="color: red;"> *</span></th>
                  <th id="table-header-barcode">{{ ProductVariant.barcode }}</th>
                  <th id="table-header-price">{{ ProductVariant.price }}<span style="color: red;"> *</span></th>
                  <th id="table-header-stock" v-if="productPhysical && !onEdit">{{ ProductVariant.initialStock }}</th>
                  <th id="table-header-status">{{ ProductVariant.status }}</th>
                </tr>
              </thead>
              <tbody class="variant-table-body" id="table-row-data">

                <template v-for="(item, index) in Object.entries(multiSubVariantDetails)" :key="index">
                  <tr class="table-data-row table-data-row-multi" v-if="isShowVariant(index)"
                    :class="{ 'table-data-row-no-border': openedhindenrow.includes(index) }"
                    :style="{ 'background': index % 2 !== 0 ? 'var(--color-bg-main, #F3F4F6)' : '', 'border-bottom': index % 2 !== 0 ? '1px solid var(--color-stroke-divider, #E5E7EB)' : '', gridTemplateColumns: productPhysical && !onEdit ? ' 82px repeat(5, 165px) minmax(72px, 1fr)' : '82px repeat(4, 1fr) 72px' }">
                    <td id="table-data-img" :colspan="columnCount">
                      <div v-if="!onEdit" class="img-container-table-data"
                        :style="{ 'background': index % 2 !== 0 ? 'var(--color-bg-main, #F3F4F6)' : '' }"
                        @click="openSelectImageModel(item, item[1].images[0]?.image_url)">
                        <div class="img-table-data" :style="{
                          'background-image': `url('${item[1].images[0]?.image_url
                            ? mapFilePathToFullURL(item[1].images[0].image_url)
                            : '/UploadImage.png'
                            }')`,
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
                        @click="openSelectImageModel(item, item[1].images[0]?.image_url)">
                        <div class="img-table-data" :style="{
                          'background-image': `url('${item[1].images[0]?.image_url
                            ? mapFilePathToFullURL(item[1].images[0].image_url)
                            : '/UploadImage.png'
                            }')`,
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
                      <div id="variant-item-sku">
                        <input class="table-data-sku-input"
                          :class="{ 'table-data-sku-input-on-error': item[1].skuError || item[1].skuErrorlengthLessThan2 || item[1].skuErrorlengthMoreThan30 || item[1].skuErroridenticalProductCode || item[1].skuErroridenticalProductCodeInTable }"
                          placeholder="กรอกรหัส SKU" v-model="item[1].sku" @input="validateProductCodeInVariant(item)"
                          @blur="validateProductCodeInVariant(item)" :disabled="true">
                      </div>
                    </td>

                    <td id="table-data-barcode">
                      <input class="table-data-barcode-input barcode-multiple" placeholder="1234567890123"
                        v-model="item[1].barcode" @input="validateProductBarcode(item)">

                    </td>

                    <td id="table-data-price">
                      <input class="table-data-price-input"
                        :class="{ 'table-data-price-input-on-error': item[1].priceError }" placeholder="0"
                        v-model="item[1].price" @input="validateProductPriceSubVariant(item)"
                        @blur="validateProductPriceSubVariant(item)">

                      <div class="helper-text"
                        v-if="item[1].priceError || item[1].skuError || item[1].skuErrorlengthLessThan2 || item[1].skuErrorlengthLessThan2 || item[1].skuErroridenticalProductCode || item[1].skuErroridenticalProductCodeInTable">
                        <div class="validation-text">
                          <p v-if="item[1].priceError">{{ ProductVariant.pleaseEnterPrice }}</p>
                        </div>
                      </div>
                    </td>

                    <td id="table-data-stock" v-if="productPhysical && !onEdit">
                      <input class="table-data-stock-input" placeholder="0" v-model="item[1].stock"
                        @input="validateProductStockSubVariant(item)" @blur="validateProductStockSubVariant(item)">

                    </td>

                    <td id="table-data-status">
                      <ssk-toggle size="md" :checked="item[1].available"
                        @click="toggleStatusSubVariantsDetails(item[1])"></ssk-toggle>
                    </td>
                  </tr>
                </template>
              </tbody>
            </table>
          </div>

          <!-- Is showmore button -->
          <div class="show-more-button-container"
            v-if="isShowTableMultiVariant && Object.keys(multiSubVariantDetails).length > limitVariant.tableVariantItem"
            @click="isShowAllTableMultiVariant = !isShowAllTableMultiVariant">
            <button>
              <ssk-text size="md" color="black.900">{{ textButtonShowmore }}</ssk-text>
              <ssk-icon :size="'xs'" :name="isShowAllTableMultiVariant ? 'outline-chevron-up' : 'outline-chevron-down'"
                color="#6B7280"></ssk-icon>
            </button>
          </div>
        </div>
      </div>
    </div>
    <BaseSelectionImageModel :isOpenDialog="imageSelectionModel.show" :dialogTitle="ProductVariant.titleModal"
      :dialogText="ProductVariant.confirmDeleteProduct" :img-url="imgUrlOnSelected" @close="closeModal"
      @confirm="confrimModalSelectImageModel" :on-edit="onEdit" />

    <DeleteModal id="modal-delete" @close="closeModalDelete">
      <template #modal-body-content-bottom>
        <p class="modal-text-body-content-bottom-title">
          <span style="font-weight: 500;">{{ ProductVariant.deleteProductOption }}</span>
        </p>
        <p class="modal-text-body-content-bottom">
          {{ ProductVariant.delete }} <span style="font-weight: 500;">{{ deletedVariantName }}</span> {{
            ProductVariant.isConfirmed }}
        </p>
      </template>
      <template #first-button>
        <div class="modal-button">
          <ssk-button class="cancel-button-stay" variant="outline" themeColor="gray" Size="md" fontWeight="medium"
            Width="full" @click="closeModalDelete">
            {{ ProductVariant.cancel }}
          </ssk-button>
        </div>
      </template>

      <template #second-button>
        <div class="modal-button">
          <ssk-button class="cancel-button" variant="solid" themeColor="error" Size="md" fontWeight="medium"
            Width="full" @click="confirmDeleteProductVariant(deleteVariantIndex)">
            {{ ProductVariant.delete }}
          </ssk-button>
        </div>
      </template>
    </DeleteModal>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted, computed, type Ref, watch } from 'vue'
import { OnClickOutside } from '@vueuse/components'

import BaseSelectionImageModel from '@/components/basecomponents/BaseSelectionImageModel.vue'
import Inputtag from '@/components/basecomponents/InputTag.vue'
import DeleteModal from "@/components/modals/DeleteModal.vue"

import { useAddProduct } from "@/stores/AddProduct/AddProductModule"
import { useEditProduct } from "@/stores/EditProduct/EditProductModule"
import { useProductVaraints } from "@/stores/ProductVariants/ProductVariantsModule"
import { useIframe } from "@/stores/Iframe/Iframe"

import type { VariantItems } from '@/entity/Type/Product/VariantItems'
import type { ProductVariantItem } from "@/entity/Type/Product/ProductVariant"

import { generateRandomProductCodeString } from "@/utils/generateRandomProductCode"
import { filteredProductCode } from '@/utils/ValidationRules/Product/CodeValidation'
import { filteredProductPrice } from '@/utils/ValidationRules/Product/PriceValidation'
import { filteredProductPriceLimit } from '@/utils/ValidationRules/Product/PriceLimitValidation'
import { filteredProductSubVariantPrice } from '@/utils/ValidationRules/Product/ProductSubVariantPriceValidation'
import { filteredProductBarCode } from '@/utils/ValidationRules/Product/BarCodeValidation'
import { filteredProductStock } from '@/utils/ValidationRules/Product/StockValidation'
import { generateCombinations } from '@/utils/CreateVaraintItems/generateSubVariantCombinations'
import { validateEvent } from "@/utils/IFrameEvent/dataEventPayloadValidation";
import ProductVariant from "@/locales/product-variant.json"
import { mapFilePathToFullURL } from '@/utils/mappedFilePath'
import { sentEventToParentBrowser } from '@/entity/event/publisher'


const storeAddProduct = useAddProduct();
const storeIframe = useIframe();
const storeProductOnEdit = useEditProduct();
const storeProductVariants = useProductVaraints();

const WHITE_LIST_URL = import.meta.env.VITE_APP_WHITE_LIST_URL
const whiteListArray = WHITE_LIST_URL.split(',');

const { productCodeProp, onEdit, prodcutVariantDetailsProp, prodcutVariantOptionProp, productIdProp, productPhysical, productPriceProp, productBarcodeProp, productStockProp } = defineProps(['productNameProp', 'productCodeProp', 'productDescriptionProp', 'onEdit', 'prodcutVariantDetailsProp', 'prodcutVariantOptionProp', 'productIdProp', 'productPhysical', 'productPriceProp', 'productBarcodeProp', 'productStockProp']);
const columnCount = 6;

// Image 
let keyOfSelectedImageVariant = ref("")
let imgUrlOnSelected = ref('/UploadImage.png');
const imageSelectionModel = ref({
  show: false,
  title: "เลือกรูปภาพจากคลัง Assets",
  text: "คุณต้องการลบสินค้าหรือไม่",
})

// Product Code variables
const productCode = ref(productCodeProp != '' ? productCodeProp : generateRandomProductCodeString(16));
const productId = ref(productIdProp)
const productCodeCount = ref(0);

// Suggestions bar variables
const nameTimer = ref<number | any>(null);
const nameTimer2 = ref<number | any>(null);
const showSuggestions = ref<number | null>(null);
const defaultSuggestions = [
  { id: 1, name: 'สี' },
  { id: 2, name: 'รูปแบบ' },
  { id: 3, name: 'ขนาด' },
  { id: 4, name: 'รุ่น' }
]
let isFirstClickOnSuggestionBar = true;

// Apply All variables 
const applyProductprice = ref('')
const applyProductstock = ref('')

// Validation variables
const productVariantPriceValidationRequire = ref(false);
const productVariantSkuValidationRequire = ref(false);
const productVariantAttributeErrorIdentical = ref(false);
const productVariantAttributeEmpty = ref(false);
const inputTagHasTextLeft = ref(false);
const productSubVariantEmpty = ref(false);
const productskuErroridenticalProductCode = ref(false);
const productskuErrorLengthLessthan2 = ref(false);
const VariantAttributeErrorIndex: Ref<number | null> = ref(null);
const isInteractVariant = ref(false)
const isProductCodeAvailable = ref(true);
const productCodeValidation = ref({
  require: false,
  lengthLessThan2: false,
  identicalProductCode: false,
});

let validationVariantsState = ref({
  isProductCodeValid: false,
});

// Variants variables 
const variantOptions = ref<VariantItems[]>(prodcutVariantOptionProp.length == 0 ? [] : prodcutVariantOptionProp)
const limitVariant = { multipleVariantOption: 2, tableVariantItem: 10 }
const isShowAllTableMultiVariant = ref(false);
const variantOptionsCount = computed(() => `(${variantOptions.value.length}/${limitVariant.multipleVariantOption})`)
const isShowTableMultiVariant = computed(() => Object.values(variantOptions.value).some(subItem => subItem.variant !== "" && subItem.subVariant.length > 0));
const textButtonShowmore = computed(() => isShowAllTableMultiVariant.value ? "แสดงน้อยลง" : "แสดงทั้งหมด")
const openedhindenrow: any = ref([]);
const isOnSingleVariantProduct = computed(() => variantOptions.value.length == 0)
const arrayStatusInputTagHasTextLeft = ref<boolean[]>([])
const deletedVariantName = ref("");
const deleteVariantIndex = ref<number>(-1);

const singleSubVariantDetails = ref<Record<string, ProductVariantItem>>({
  "0": {
    "name": '',
    "sku": productCode.value,
    "barcode": onEdit ? productBarcodeProp : "",
    "price": onEdit ? productPriceProp : "",
    "stock": onEdit ? productStockProp : "",
    "images": [
      {
        "id": "",
        "image_url": ""
      }
    ],
    "skuError": false,
    "skuErrorlengthLessThan2": false,
    "skuErrorlengthMoreThan30": false,
    "skuErroridenticalProductCode": false,
    "skuErroridenticalProductCodeInTable": false,
    "priceError": false,
    "available": true,
    "variant_combination": [],
    isFromDB: false
  }
});


const multiSubVariantDetails = ref<Record<string, ProductVariantItem>>(onEdit ? prodcutVariantDetailsProp : {});

const newSubVariantDetailsObject = ref({
  "name": '',
  "sku": productCode.value,
  "barcode": "",
  "price": "",
  "stock": "",
  "images": [
    {
      "id": "",
      "image_url": ""
    }
  ],
  "skuError": false,
  "skuErrorlengthLessThan2": false,
  "skuErrorlengthMoreThan30": false,
  "skuErroridenticalProductCode": false,
  "skuErroridenticalProductCodeInTable": false,
  "priceError": false,
  "available": true,
  "variant_combination": [],
  isFromDB: false
})

watch(isOnSingleVariantProduct, () => {
  resetSingleSubVariant()
})

function resetSingleSubVariant() {
  const defaultSubVariantDetail = JSON.parse(JSON.stringify(newSubVariantDetailsObject.value))
  singleSubVariantDetails.value[0] = defaultSubVariantDetail
  singleSubVariantDetails.value[0].sku = productCode.value
  singleSubVariantDetails.value[0].price = ""
}

// Initialize DATA

onMounted(() => {
  initialize();
});

function initialize() {
  resetStatusInteractVariant()
  setProductVariant()
  setProductCode()
  if (onEdit) setIsOnSingleVariantProduct()
}

// Function for set up product code

function setProductCode() {

  storeAddProduct.SET_PRODUCT_CODE(productCode.value)
  productCodeCount.value = productCode.value.length
  if (!onEdit) {
    validateProductCode('VaraintsComponentInteraction')
  }
}

// Function ADD and DELETE SubVariantsDetails

function setProductVariant() {
  if (onEdit) {
    storeProductOnEdit.SET_PRODUCT_MAIN_VARIANT(variantOptions.value)
    storeProductOnEdit.SET_PRODUCT_VARIANT(isOnSingleVariantProduct.value ? singleSubVariantDetails.value : multiSubVariantDetails.value);
    storeProductOnEdit.SET_SKU_RUNNING_NUMBER(storeProductOnEdit.skuRunningNumberTemp)
  } else {
    storeAddProduct.SET_PRODUCT_MAIN_VARIANT(variantOptions.value)
    storeAddProduct.SET_PRODUCT_VARIANT(isOnSingleVariantProduct.value ? singleSubVariantDetails.value : multiSubVariantDetails.value);
    storeAddProduct.SET_SKU_RUNNING_NUMBER(1)
  }

  validateProductOptionVariant()
}

function generateVariantCombination() {
  setStatusHasInteractVariant()

  const transformedVariantData = transformDataVariantCombination(variantOptions.value)
  const combinedVariantsArray: string[] = generateCombinations(transformedVariantData);
  const isSingleProductVariant = variantOptions.value.length == 0;

  const combinationADD = combinedVariantsArray.filter(str => str.length > 0).map(str => str.replace(/^\/|\/$/g, '')).map(item => ' ' + item);
  const newObj = ref({}) as Record<string, any>;

  const skuRunningNumberOnEdit = storeProductOnEdit.skuRunningNumberTemp
  let sku_running_number = onEdit ? skuRunningNumberOnEdit : 1;

  // ADD SubVariantsDetails
  for (let key of combinationADD) {
    let subVariantCharacters = extractedSubVariantCharacters(key)
    let arrayCombination = createVariantCombinationArray(subVariantCharacters, variantOptions.value);

    if (!onEdit) {
      // if object exist replace it with the same value 
      if (multiSubVariantDetails.value[key]) {
        newObj.value[key] = multiSubVariantDetails.value[key]
        newObj.value[key].sku = `${productCode.value}-${sku_running_number}`;
        newObj.value[key].variant_combination = arrayCombination;
      }
      // push new object sub variant details
      else {
        newObj.value[key] = JSON.parse(JSON.stringify(newSubVariantDetailsObject.value))
        newObj.value[key].name = subVariantCharacters.join("/");
        newObj.value[key].sku = `${productCode.value}-${sku_running_number}`;
        newObj.value[key].variant_combination = arrayCombination;
      }

      if (!isSingleProductVariant) {
        sku_running_number++;
      }
      storeAddProduct.SET_SKU_RUNNING_NUMBER(sku_running_number)
    } else {
      // if object exist replace it with the same value 
      if (multiSubVariantDetails.value[key]) {
        newObj.value[key] = multiSubVariantDetails.value[key]
        newObj.value[key].variant_combination = arrayCombination;

        if (!multiSubVariantDetails.value[key].isFromDB) {
          newObj.value[key].sku = `${productCode.value}-${sku_running_number}`;
          if (!isSingleProductVariant) {
            sku_running_number++;
          }
          storeProductOnEdit.SET_SKU_RUNNING_NUMBER(sku_running_number)
        }

      }
      // push new object sub variant details
      else {
        newObj.value[key] = JSON.parse(JSON.stringify(newSubVariantDetailsObject.value))
        newObj.value[key].name = subVariantCharacters.join("/");
        newObj.value[key].sku = `${productCode.value}-${sku_running_number}`;
        newObj.value[key].variant_combination = arrayCombination;
        if (!isSingleProductVariant) {
          sku_running_number++;
        }
        storeProductOnEdit.SET_SKU_RUNNING_NUMBER(sku_running_number)

      }

    }
  }

  multiSubVariantDetails.value = newObj.value

  storeAddProduct.SET_PRODUCT_MAIN_VARIANT(variantOptions.value)
  storeAddProduct.SET_PRODUCT_VARIANT(multiSubVariantDetails.value)

  storeProductOnEdit.SET_PRODUCT_MAIN_VARIANT(variantOptions.value)
  storeProductOnEdit.SET_PRODUCT_VARIANT(multiSubVariantDetails.value)
}

function createVariantCombinationArray(subVariantCharacters: string[], variantOptions: VariantItems[]) {
  let tempArray: any = []
  for (let index = 0; index < subVariantCharacters.length; index++) {
    tempArray.push({ key: variantOptions[index].variant, value: subVariantCharacters[index] })
  }
  return tempArray
}

function extractedSubVariantCharacters(inputString: string) {

  // Regular expression pattern to match text between $subvariant$...$subvariant$
  let pattern = /\$subvariant\$(.*?)\$subvariant\$/g;

  // Executing the regex pattern on the input string to get all matches
  let matches = inputString.match(pattern);

  if (matches) {
    // Extracted characters from each match
    let extractedCharacters = matches.map(match => match.replace(/\$subvariant\$/g, ''));

    // You can further process or use the extracted characters as needed

    return extractedCharacters
  } else {
    return []
  }
}

function transformDataVariantCombination(data: VariantItems[]) {
  return data.
    filter(variantOption => variantOption.subVariant.length > 0).
    map((item, index) => {
      const transformedSubVariants = item.subVariant.map((sub: any) => `$variantIndex$${index}$variantIndex$ $subvariant$${sub}$subvariant$`);
      return transformedSubVariants;
    });
}

function addProductVariantOption(mainVariant: any, subVariant: any) {
  const id = variantOptions.value.length > 0 ? variantOptions.value[variantOptions.value.length - 1]._id + 1 : 1;
  const newVariantOption: VariantItems = { _id: id, variant: mainVariant, subVariant: subVariant, isErr: false };
  variantOptions.value.push(newVariantOption);

  storeAddProduct.SET_PRODUCT_MAIN_VARIANT(variantOptions.value)
  storeProductOnEdit.SET_PRODUCT_MAIN_VARIANT(variantOptions.value)
  setStatusHasInteractVariant()
}

function setDeleteVariantName(index: number, variantName: string) {
  deletedVariantName.value = variantName === "" ? `ตัวเลือกสินค้าที่ ${index + 1}` : variantName;
}

function setDeleteVariantIndex(index: number) {
  deleteVariantIndex.value = index;
}

function openModalDeleteVariant(item: VariantItems, index: number) {
  const variantName = item.variant
  const otherPlatform = storeIframe.appName;

  if (otherPlatform) {
    openMoadalOtherPlatform(index, variantName)
    return
  }

  setDeleteVariantIndex(index)
  setDeleteVariantName(index, variantName)
  openModalPIS()
}

function openModalPIS() {
  const modalDelete1 = document.getElementById("modal-delete")
  const isShow = modalDelete1?.hasAttribute('show')
  if (modalDelete1 && !isShow) modalDelete1?.setAttribute('show', '')
}

function openMoadalOtherPlatform(index: number, name: string) {
  const topic = 'pis.product.variant';
  const sender = 'pis.product';
  const payload = {
    "modal": {
      "message": "คุณต้องการลบ Variant นี้ ใช่หรือไม่",
      "icon": {
        "name": "warning",
        "color": "ssk-color-red"
      },
      "data": { id: index, name }
    }
  }

  sentEventToParentBrowser(topic, sender, payload)
}

function closeModalDelete() {
  deletedVariantName.value = "";
  deleteVariantIndex.value = -1;

  const modalDelete1 = document.getElementById("modal-delete")
  modalDelete1?.removeAttribute("show")
}

function deleteProductVariant(item: VariantItems, index: number) {
  const isFieldEmpty = item.variant.length === 0 && item.subVariant.length === 0
  isFieldEmpty ? confirmDeleteProductVariant(index) : openModalDeleteVariant(item, index);
}

window.addEventListener('message', (event) => {
  const isValidEvent = validateEvent(event, whiteListArray)
  if (isValidEvent) {
    const data = JSON.parse(event.data);
    if (data.topic === "sellercenter.product.variant.reply") {
      confirmDeleteProductVariant(data.payload.data.id);
    }
  }
});

function confirmDeleteProductVariant(index: number) {
  if (index >= 0) {
    variantOptions.value.splice(index, 1)
    productVariantAttributeErrorIdentical.value = false;
    generateVariantCombination()
    setStatusHasInteractVariant()
    closeModalDelete()
    setStatusHasTagLeft(index, false)
  }
};

function isShowVariant(index: number) {
  if (isShowAllTableMultiVariant.value) {
    return true
  }

  if (index < limitVariant.tableVariantItem) {
    return true
  } else {
    return false
  }
}

function toggleStatusSubVariantsDetails(data: ProductVariantItem) {
  data.available = !data.available
  setStatusHasInteractVariant()
}

function setProductCodeToTable() {
  const isSingleVariant = variantOptions.value.length === 0;
  const isSingleProductVariant = variantOptions.value.length == 0;
  let sku_running_number = 1;

  if (isSingleVariant) {
    singleSubVariantDetails.value[0].sku = productCode.value;

  } else {
    for (let key in multiSubVariantDetails.value) {
      const item = multiSubVariantDetails.value[key];
      item.sku = `${productCode.value}-${sku_running_number}`;
      if (!isSingleProductVariant) {
        sku_running_number++;
      }
    }
  }
}

// Function for Model  

function openSelectImageModel(item: any, data: string) {
  const key = item[0]
  if (data) {
    findIndexByImageUrl(data)
    storeProductVariants.SET_IMAGE_URL_ON_SELECTED(data)
  } else {
    storeProductVariants.SET_INDEX_IMAGE_VARIANTS_ITEM(-2)
  }
  keyOfSelectedImageVariant.value = key
  imageSelectionModel.value.show = true
}

function confrimModalSelectImageModel(imageUrl: string, imageId: string) {
  multiSubVariantDetails.value[keyOfSelectedImageVariant.value].images[0].image_url = imageUrl;
  multiSubVariantDetails.value[keyOfSelectedImageVariant.value].images[0].id = imageId;
  setStatusHasInteractVariant()
  closeModal()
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
  let itemImages = []
  if (onEdit) {
    itemImages = storeProductOnEdit.productItemById.productImage.slice(1);
  } else {
    itemImages = storeAddProduct.productImages.slice(1);
  }

  for (const key in itemImages) {
    const item = itemImages[key];
    if (item.image_url == targetImageUrl) {
      storeProductVariants.SET_INDEX_IMAGE_VARIANTS_ITEM(parseInt(key))
      break;
    }
  }
}

function updateImageInTableMulti(imageId: string) {
  for (const variant of Object.values(multiSubVariantDetails.value)) {
    if (imageId === variant.images[0].id) {
      variant.images[0].id = '';
      variant.images[0].image_url = '';
    }
  }
}


// Validation Function

const updateProductCode = () => {
  storeAddProduct.SET_PRODUCT_CODE(productCode.value)
  storeProductOnEdit.SET_PRODUCT_CODE(productCode.value)
  productCodeCount.value = productCode.value.length
}

// - Vallidation Product Code 

function isStringEmpty(ProductData: string) {
  return ProductData === '';
}

function isStringLengthLessThan2(ProductData: string) {
  return ProductData.length < 2;
}

function setValidationProductCodeState(require: boolean, lengthLessThan2: boolean, identicalProductCode: boolean, isProductCodeValid: boolean) {
  productCodeValidation.value.require = require;
  productCodeValidation.value.lengthLessThan2 = lengthLessThan2;
  productCodeValidation.value.identicalProductCode = identicalProductCode;
  validationVariantsState.value.isProductCodeValid = isProductCodeValid;
}

function onInputProductCode(eventSource: string) {
  setStatusHasInteractVariant()
  validateProductCode(eventSource)
}

function validateProductCode(eventSource: string) {
  productCode.value = filteredProductCode(productCode.value);
  updateProductCode();

  if (!onEdit) setProductCodeToTable()


  const isInVaraintsComponentInteraction = eventSource === 'VaraintsComponentInteraction';

  if (isInVaraintsComponentInteraction) {
    checkAvailableProductCode();
  }

  const trimmedProductCode = productCode.value.trim();

  if (isStringEmpty(trimmedProductCode)) {
    setValidationProductCodeState(true, false, false, false);
    return false;
  }

  if (isStringLengthLessThan2(productCode.value)) {
    setValidationProductCodeState(false, true, false, false);
    return false;
  }

  if (!isProductCodeAvailable.value) {
    setValidationProductCodeState(false, false, true, false);
    return false;
  }

  setValidationProductCodeState(false, false, false, false);
  return true;
}

function validateProductCodeInVariant(item: any) {
  item[1].sku = filteredProductCode(item[1].sku);
  checkAvailableProductCodeInDataTable(item)
  const isSkuExistInTable = checkIdenticalSkuInTable(item[1])

  if (isStringEmpty(item[1].sku)) {
    productVariantSkuValidationRequire.value = true;
    item[1].skuError = true;
  } else if (isStringLengthLessThan2(item[1].sku)) {
    productskuErrorLengthLessthan2.value = true;
    productVariantSkuValidationRequire.value = false;
    item[1].skuErrorlengthLessThan2 = true;
    item[1].skuError = false;
  } else if (item[1].skuErroridenticalProductCode) {
    productVariantSkuValidationRequire.value = true;
    item[1].skuError = false;
    item[1].skuErrorlengthLessThan2 = false;
  } else if (isSkuExistInTable) {
    item[1].skuError = false;
    item[1].skuErrorlengthLessThan2 = false;
  }
  else {
    productskuErrorLengthLessthan2.value = false;
    productVariantSkuValidationRequire.value = false;
    item[1].skuErroridenticalProductCode = false;
    item[1].skuErrorlengthLessThan2 = false;
    item[1].skuError = false;
    item[1].skuErroridenticalProductCodeInTable = false;
  }

  storeAddProduct.SET_PRODUCT_SKU(item[1].sku)
  storeProductOnEdit.SET_PRODUCT_SKU(item[1].sku)
}

function checkIdenticalSkuInTable(itemData: any) {
  for (const item of Object.values(multiSubVariantDetails.value)) {
    if (!(item.name == itemData.name)) {
      if (item.sku == itemData.sku) {
        itemData.skuErroridenticalProductCodeInTable = true;
        return true
      }

    } else {
      itemData.skuErroridenticalProductCodeInTable = false;
      return false
    }
  }
}

function onInputVariantOption(item: any, index: number) {
  setStatusHasInteractVariant()
  applyNewVariantCombinationKey(index)
  validateVariantAttribute(item, index)
}

function applyNewVariantCombinationKey(index: number) {
  const currentKey = variantOptions.value[index].variant

  if (Object.keys(multiSubVariantDetails.value).length > 0) {
    for (const variantKey of Object.keys(multiSubVariantDetails.value)) {
      const variantCombination = multiSubVariantDetails.value[variantKey].variant_combination;
      variantCombination[index].key = currentKey
    }
  }
}

function validateVariantAttribute(item: any, index: number) {
  const variants = variantOptions.value.map((item: { variant: any }) => item.variant);
  const filteredOptions = variants.filter((_, i) => i !== index); // Changed the parameter name to avoid confusion
  const duplicatesExist = new Set(filteredOptions).size !== filteredOptions.length;
  const isInFilteredOptions = filteredOptions.some(filteredItem => filteredItem === item.variant);
  const isVariantItemEmpty = item.variant.trim().length === 0;

  // Section Check isEmpty 

  if (isVariantItemEmpty) {
    item.isErr = true;
  } else {
    item.isErr = false;
  }

  // Section check Identical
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

function validateProductPriceSubVariant(item: any) {
  setStatusHasInteractVariant()

  item[1].price = filteredProductPriceLimit(item[1]?.price)
  item[1].price = filteredProductSubVariantPrice(item[1]?.price);
  if (isOnSingleVariantProduct.value) {
    storeAddProduct.SET_PRODUCT_PRICE(item[1].price)
    storeProductOnEdit.SET_PRODUCT_PRICE(item[1].price)
  } else {
    storeAddProduct.SET_PRODUCT_PRICE('');
    storeProductOnEdit.SET_PRODUCT_PRICE('');
  }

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

// Validate with filter on input  

function validateProductBarcode(item: any) {
  item[1].barcode = filteredProductBarCode(item[1].barcode);

  storeAddProduct.SET_PRODUCT_BARCODE(item[1].barcode);
  storeProductOnEdit.SET_PRODUCT_BARCODE(item[1].barcode);
  setStatusHasInteractVariant()
}

function validateProductStockSubVariant(item?: any) {
  setStatusHasInteractVariant();
  const isValid = /^[0-9]*$/.test(item[1].stock);

  if (isValid) {
    item[1].stock = filteredProductStock(item[1]?.stock);

    storeAddProduct.SET_PRODUCT_STOCK(parseInt(item[1].stock));
    storeProductOnEdit.SET_PRODUCT_STOCK(parseInt(item[1].stock));
  } else {
    item[1].stock = item[1].stock.replace(/[^0-9]/g, '');
  }
}

const validateProductVariantPriceApplyAll = () => {
  applyProductprice.value = filteredProductPrice(applyProductprice.value);
};

const validateProductVariantStockApplyAll = () => {
  applyProductstock.value = filteredProductStock(applyProductstock.value);
};

watch(variantOptions.value, (newVariantOption) => {
  const isSomeVaraintErr = newVariantOption.map(variant => variant.isErr).some(isVariantErr => isVariantErr === true)
  const isSomeVaraintEmpty = newVariantOption.map(variant => variant.variant).some(variant => variant === "")
  const isSubVariantsEmpty = newVariantOption.map(variant => variant.subVariant).some(subvariant => subvariant.length === 0)

  if (isSomeVaraintErr || isSomeVaraintEmpty) {
    productVariantAttributeEmpty.value = true;
  } else {
    productVariantAttributeEmpty.value = false;
  }

  if (isSubVariantsEmpty) {
    productSubVariantEmpty.value = true;
  } else {
    productSubVariantEmpty.value = false;
  }
})

// validate inputtag
function setStatusHasTagLeft(index: number, status: boolean) {
  arrayStatusInputTagHasTextLeft.value[index] = status
  const isHasSomeErr = arrayStatusInputTagHasTextLeft.value.some(isErrStatus => isErrStatus)
  inputTagHasTextLeft.value = isHasSomeErr
}


// main validation

function validateProductOptionVariant() {
  const isSingleVariant = variantOptions.value.length === 0

  if (isSingleVariant) {
    const singleVariant = singleSubVariantDetails.value[0]

    if (singleVariant.skuError ||
      singleVariant.skuErrorlengthLessThan2 ||
      singleVariant.skuErroridenticalProductCode ||
      singleVariant.price.length <= 0) {
      return false
    }

    return true
  }
  else {
    if (
      productskuErroridenticalProductCode.value ||
      productVariantAttributeEmpty.value ||
      productVariantAttributeErrorIdentical.value ||
      productVariantSkuValidationRequire.value ||
      productskuErrorLengthLessthan2.value ||
      productSubVariantEmpty.value ||
      inputTagHasTextLeft.value) {
      return false
    }

    for (const item of Object.values(multiSubVariantDetails.value)) {
      if (item.price === "" && isShowTableMultiVariant.value) {
        return false
      }
    }

    return true
  }
}

// validation with checking API 

function checkAvailableProductCode() {
  if (nameTimer.value !== null) {
    clearTimeout(nameTimer.value);
  }
  nameTimer.value = setTimeout(async () => {
    try {
      let result: any = {}
      if (storeAddProduct.isOpenToastAddProduct) return
      result = await storeAddProduct.checkAvailableProductCode(productCode.value, storeIframe.refId);
      setProductCodeAvailable(result)
    } catch (e: any) {
      isProductCodeAvailable.value = true;
      return
    }
  }, 500);
}

function setProductCodeAvailable(result: any) {
  if (result.code) {
    if (onEdit) {
      const isAvaliable = result.id === productId.value && result.code === productCode.value
      isProductCodeAvailable.value = isAvaliable;
      return
    }

    isProductCodeAvailable.value = false;
  } else if (result.error) {
    isProductCodeAvailable.value = true;
  }
}

function checkAvailableProductCodeInDataTable(item: any) {

  if (nameTimer2.value !== null) {
    clearTimeout(nameTimer2.value);
  }
  nameTimer2.value = setTimeout(async () => {
    try {
      const result = await storeAddProduct.checkAvailableProductSkuVariant(item[1].sku)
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

//  SuggestionBar Input

function filteredItemsInSuggestionBar(item: any) {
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

function onInputSuggestionBarFocus(index: number) {
  if (showSuggestions.value === null) {
    showSuggestions.value = index;
  } else if (showSuggestions.value === index) {
    showSuggestions.value === null
  }
};

function onInputSuggestionBarClick(item: any, index: number, isClickOnSameElement: boolean) {

  if (isClickOnSameElement && !isFirstClickOnSuggestionBar) {
    validateVariantAttribute(item, index)
  }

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
  setStatusHasInteractVariant()

  item.variant = variant;
  validateVariantAttribute(item, index);
  showSuggestions.value = null;
  generateVariantCombination()
}


// Apply all section

const applyPriceToAllProducts = () => {

  const inputPrice = applyProductprice.value;
  const formattedPrice = parseFloat(inputPrice).toFixed(2);
  const numericPrice = parseFloat(formattedPrice);

  if (!isNaN(numericPrice)) {
    Object.values(multiSubVariantDetails.value).forEach(variant => {
      variant.price = numericPrice;
      variant.priceError = false
    });
  }
};

const applyStockToAllProducts = () => {
  const inputPrice = applyProductstock.value;
  if (inputPrice) {
    Object.values(multiSubVariantDetails.value).forEach(variant => {
      variant.stock = inputPrice;
    });
  }
};

// function for state variants 
function setIsOnSingleVariantProduct() {
  storeAddProduct.SET_IS_ON_SINGLE_VARIANTS(isOnSingleVariantProduct.value);
}

watch(variantOptions.value, () => {
  storeAddProduct.SET_IS_ON_SINGLE_VARIANTS(isOnSingleVariantProduct.value);
})

function setStatusHasInteractVariant() {
  isInteractVariant.value = true;
}

function resetStatusInteractVariant() {
  isInteractVariant.value = false;
}

function hasEdited() {
  return isInteractVariant.value
}

defineExpose({
  validateProductPriceSubVariant,
  validateProductOptionVariant,
  validateProductCode,
  productVariantSkuValidationRequire,
  productCodeValidation,
  confirmDeleteProductVariant,
  productVariantAttributeErrorIdentical,
  updateImageInTableMulti,
  hasEdited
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
  position: relative;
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

.variant-detail-container,
.topic-text-container {
  display: grid;
  grid-template-columns: 360px 1fr 40px;
  gap: 16px;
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
}

.table-header-row-multi,
.table-data-row-multi {
  display: grid;
  align-items: center;
}

.table-data-row-multi {
  min-height: 72px;
  padding: 10px 0px;
}

#table-data-img,
#table-data-order,
#table-data-image,
#table-data-variant-name,
#table-data-price,
#table-data-sku,
#table-data-stock,
#table-data-barcode,
#table-data-status {
  color: var(--color-text-default, #1F2937);
  font-family: DB HeaventRounded;
  font-size: 24px;
  font-style: normal;
  font-weight: 400;
  line-height: 100%;
  display: flex;
  flex-direction: column;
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

#variant-item-name {
  width: 100%;
  word-wrap: break-word;
  word-break: break-all;
  min-width: 24px;
  padding: 0px 8px;
  gap: 4px;
  flex-shrink: 0;

  border-radius: var(--radius-rounded-8px, 8px);
  border: 1px solid var(--color-stroke-default, #E5E7EB);
  background: var(--color-bg-default-darker, #F9FAFB);
}

.inner-container-table-single-variant {
  #table-data-variant-name {
    padding: 16px 8px;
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
}

#table-header-status {
  justify-content: center;

  color: var(--color-text-default, #1F2937);
  font-family: "DB HeaventRounded";
  font-size: 20px;
  font-style: normal;
  font-weight: 500;
  line-height: 100%;
}

#table-data-variant-name {
  padding: 0 8px;
}

#table-data-sku,
#table-data-stock {
  padding: 0 16px;
}

#table-data-price,
#table-data-barcode {
  padding: 0 14px;

}

#table-data-status {
  padding-top: 8px;
}

#table-data-img,
#table-data-price,
#table-data-barcode,
#table-data-sku,
#table-data-stock,
#table-header-status,
#table-data-status,
#table-data-variant-name {
  display: flex;
  align-items: center;
  /* justify-content: center; */
  /* max-height: 92px; */
}

.inner-container-table-multi-variant #table-data-price .table-data-price-input-on-error {
  margin-top: 23px;
}

.table-data-price-input,
.table-data-sku-input,
.table-data-stock-input,
.table-data-barcode-input {
  display: flex;
  min-height: 40px;
  max-height: 40px;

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
.table-data-stock-input:hover {
  cursor: pointer;
}

.table-data-price-input {
  width: 100%;
}

.table-data-barcode-input {
  width: 100%;
}

.barcode-multiple {
  overflow: hidden;
  text-overflow: ellipsis;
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

/* .table-data-price-input-on-error {
  width: 133px;
}

.table-data-sku-input-on-error {
  width: 133px;
} */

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
  border: 1px var(--color-primary-500, #EC5E2A) solid;

  background: white;

  font-size: 24px;
  font-family: DB HeaventRounded;
  font-style: normal;
  color: var(--color-primary-500, #EC5E2A);
  font-weight: 400;
  line-height: 100%;

}

.button-add-variant:hover {
  cursor: pointer;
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
  min-height: 32px;
}

.helper-text {
  width: 100%;
  height: 100%;
}

.validation-text {
  height: fit-content;
}

.show-more-button-container {
  display: flex;
  justify-content: center;
  align-items: center;
  margin-top: 16px;
  padding: 8px 0;

  cursor: pointer;
}

.show-more-button-container button {
  display: flex;
  gap: 16px;

  background: none;
  border: none;

  color: var(--color-text-default, #1F2937);
  font-family: "DB HeaventRounded";
  font-size: 20px;
  font-style: normal;
  font-weight: 400;
  line-height: 100%;
}

.text-input:disabled,
.table-data-sku-input:disabled {
  background: #E5E7EB;
  color: #9CA3AF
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
}

.modal-button {
  width: 168px;
  height: 40px;
}
</style>