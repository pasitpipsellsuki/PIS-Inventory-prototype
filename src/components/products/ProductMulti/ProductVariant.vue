<template>
  <div>
    <p class="topic-input-text">สินค้าหลายแบบ</p>
    <p class="sub-topic-input-text">เพิ่มตัวเลือกของสินค้า ให้ลูกค้าของคุณ เช่น สี รูปแบบ ขนาด รุ่น</p>

    <div class="inner-container" ref="innerContainerRef">
      <div class="topic-text-container ">
        <button @click="logtest">test</button>
        <p class="topic-add-variant">ตัวเลือกสินค้า</p>
        <p v-if="variantOptions.length !== 0" class="topic-add-sub-variant">ตัวเลือกย่อย (เคาะ Enter
          เพื่อสร้างตัวเลือกย่อย สูงสุด 10 ตัวเลือก)</p>
      </div>


      <div v-for="(item, index) in variantOptions" :key="item._id" class="input-variant-container">

        <div class="left-variant-container">
          <input type="text" class="text-input-variant" placeholder="สี,รูปแบบ,ขนาด,รุ่น" v-model="item.variant"
            @focus="onInputFocus(index)" :disabled="onEdit === true ? true : false">
          <!-- suggestion bar -->
          <template v-if="showSuggestions === index">
            <ul class="ul-search-variant">
              <li class="li-search-variant" v-for="(obj, objIndex) in filteredItems(item.variant)" :key="objIndex"
                @click="onClickSelectVariant(item, obj.name)">
                {{ obj.name }}
              </li>
            </ul>
          </template>
        </div>

        <div class="middle-variant-container">
          <Inputtag v-model="item.subVariant" :onEdit="onEdit" />
        </div>


        <div v-if="!onEdit" class="right-variant-container">
          <button @click="deleteProductVariant(item)" class="button-delete-variant">ลบ</button>
        </div>

      </div>
      <div v-if="!onEdit">
        <button @click="addProductVariantOption('', [])" class="button-add-variant"
          :disabled="onEdit === true ? true : false"> <ssk-icon name="solid-plus-small" themeColor="scondary"></ssk-icon>
          เพิ่มตัวเลือก</button>
      </div>
    </div>

    <div class="inner-container-table-variant"
      v-if="!(subVariantItems[0].name === '') && !(variantOptions[0].variant === '')">
      <p class="topic-input-text">ใช้ราคากับตัวเลือกสินค้าทั้งหมด</p>
      <div class="variant-price-container">
        <input class="price-variant-input" placeholder="กรอกราคาสินค้า" v-model="applyProductprice"
          @input="validateProductVariantPrice" />
        <button class="price-variant-button" @click="applyPriceToAllProducts">
          ตกลง
        </button>
      </div>

      <div class="variant-table-container"
        v-if="!(subVariantItems[0].name === '') && !(variantOptions[0].variant === '')">
        <table class="table-variant">
          <thead class="variant-table-header">
            <tr>
              <th id="table-header-order">#</th>
              <th id="table-header-image"></th>
              <th id="table-header-variant-name">ชื่อตัวเลือก</th>
              <th id="table-header-price">ราคาสินค้า<span style="color: red;"> *</span></th>
              <th id="table-header-sku">SKU<span style="color: red;"> *</span></th>
            </tr>
          </thead>
          <tbody class="variant-table-body" id="table-row-data">
            <tr v-for="(item, index) in Object.entries(subVariantItems)" :key="index" class="table-data-row">
              <td id="table-data-order">{{ index + 1 }}</td>
              <td id="table-data-image">
                <img :src="'/UploadImage.png'" alt="Product Image" class="fit-image" />
              </td>
              <td id="table-data-variant-name">{{ item[1].name }}</td>
              <td id="table-data-price">
                <input class="table-data-price-input"
                  :class="{ 'table-data-price-input-on-error': productVariantPriceValidationRequire }"
                  placeholder="กรอกราคาสินค้า" v-model="item[1].price" @input="validateProductPriceSubVariant(item)"
                  @blur="validateProductPriceSubVariant(item)">
              </td>
              <td id="table-data-sku">
                <input class="table-data-sku-input"
                  :class="{ 'table-data-sku-input-on-error': productVariantSkuValidationRequire }"
                  placeholder="กรอกรหัส SKU" v-model="item[1].sku" @input="validateProductCode(item)">
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>

  </div>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue';
import type { VariantItems } from '../../../entity/Type/Product/VariantItems'
import Inputtag from '@/components/basecomponents/InputTag.vue'
import { useAddProduct } from "@/stores/AddProduct/AddProductModule"
import { filteredProductPrice } from '@/utils/ValidationRules/Product/PriceValidation'
import { filteredProductCode } from '@/utils/ValidationRules/Product/CodeValidation'
import { filteredProductSubVariantPrice } from '@/utils/ValidationRules/Product/ProductSubVariantPriceValidation'
import type { ProductVariantItem } from '@/entity/Type/Product/ProductVariant'

const { prodcutVariantDetailsProp, prodcutVariantOptionProp, onEdit } = defineProps(['prodcutVariantDetailsProp', 'prodcutVariantOptionProp', 'onEdit']);

const store = useAddProduct();

const applyProductprice = ref('')
const variantOptions = ref<VariantItems[]>(prodcutVariantOptionProp == '' ? [] : prodcutVariantOptionProp)
const showSuggestions = ref<number | null>(null);
const defaultSuggestions = [
  { id: 1, name: 'สี' },
  { id: 2, name: 'รูปแบบ' },
  { id: 3, name: 'ขนาด' },
  { id: 4, name: 'รุ่น', }
]
const productVariantPriceValidationRequire = ref(false);
const productVariantSkuValidationRequire = ref(false);

const subVariantItems = computed(() => {
  // map subvariants from variantOptions
  const subVariants = variantOptions.value.map((variant) => variant.subVariant);

  // combine subvariants to make variant combinations
  const combinedVariantsArray: string[] = generateCombinations(subVariants);

  // make sub variants object from combinedVariantsArray
  const subVariantDetails = ref<Record<string, any>>({});
  if (prodcutVariantDetailsProp == '') {
    // use combinedVariantsArray here in previos version
    combinedVariantsArray.forEach((item: any, index: any) => {
      subVariantDetails.value[index] = {
        name: item,
        sku: store.productCode + `-${index + 1}`,
        description: '',
        price: '',
        images: [
          {
            id: '',
            image_url: '',
          }
        ],
      }
    })
  }
  else {
    prodcutVariantDetailsProp.forEach((item: any, index: any) => {
      subVariantDetails.value[index] = {
        name: item.name,
        sku: item.sku,
        description: '',
        price: parseFloat(item.price),
        images: [
          {
            id: '',
            image_url: '',
          }
        ],
      }
    })
  }

  store.SET_PRODUCT_MAIN_VARIANT(variantOptions.value)
  store.SET_PRODUCT_VARIANT(subVariantDetails.value)
  return subVariantDetails.value
})
function generateCombinations(arrays: any[][],) {
  return arrays.reduce((combinations, currentArray) => {
    if (currentArray.length === 0) {
      // If the current array is empty, treat it as having a single empty string element
      return combinations.map(combination => combination.concat(''));
    }

    return combinations.flatMap(combination =>
      currentArray.map(option => combination.concat(option))
    );
  }, [[]]).map(combination => combination.join('/'));
}

function addProductVariantOption(mainVariant: any, subVariant: any) {
  const id = variantOptions.value.length > 0 ? variantOptions.value[variantOptions.value.length - 1]._id + 1 : 1;
  let newVariantOption = { _id: id, variant: mainVariant, subVariant: subVariant };
  variantOptions.value.push(newVariantOption);
}

function deleteProductVariant(item: any) {
  const index = variantOptions.value.indexOf(item);
  if (index !== -1) {
    variantOptions.value.splice(index, 1);
  }
};

function logtest() {
  console.log(subVariantItems.value, 'subVariantItems')
  console.log(variantOptions.value, 'Optionsvaraint.value')
  console.log(variantOptions.value.length)
}

const validationVaraintState = ref({
  isProductOptionsVariantValid: false,
});

// function validateProductOptionVariant() {
//   let isOptionVariantsEmpty = variantOptions.value.some(option => {
//     return option.variant === "" || option.subVariant.length === 0;
//   });

//   let isSubVariantsEmpty = Object.values(subVariantItems.value).some((item: ProductVariantItem) => { 
//     return item.name === "" || item.price === "" || item.sku === "" })

//   console.log(isOptionVariantsEmpty, 'isOptionVariantsEmpty')
//   console.log(isSubVariantsEmpty, 'isSubVariantsEmpty')
//   console.log(variantOptions.value.length > 0 ,'variantOptions.value.length > 0 ')
//   if (variantOptions.value.length > 0 &&
//     Object.values(subVariantItems.value).some((item: ProductVariantItem) => item.name === "" || item.price === "" || item.sku === "")
//     || isOptionVariantsEmpty
//     ) {

//     return false
//   } else {
//     // success condition enable button
//     return true
//   }
// }

function validateProductOptionVariant() {
  // Check if any option variant is empty
  const isOptionVariantsEmpty = variantOptions.value.some(option => {
    return option.variant === "" || option.subVariant.length === 0;
  });

  // Check if any sub-variant item is empty
  const isSubVariantsEmpty = Object.values(subVariantItems.value).some(item => {
    return item.name === "" || item.price === "" || item.sku === "";
  });

  // Check if there are any variant options
  const hasVariantOptions = variantOptions.value.length > 0;
  console.log(isOptionVariantsEmpty, 'isOptionVariantsEmpty')
  console.log(isSubVariantsEmpty, 'isSubVariantsEmpty')
  console.log(hasVariantOptions,'variantOptions.value.length > 0 ')
  // Check if any condition fails
  if (hasVariantOptions)  {
    if (isSubVariantsEmpty || isOptionVariantsEmpty) {
    // if any empty or mean true = failed 
    // Validation failed
    return false;
    } 
    else{
      // pass cause not empty 
      return true
    }
  } 
  else {
    //ในกรณี ไม่เพิ่ม variant
    // Validation successful
    return true;
  }
}

const validateProductVariantPrice = () => {
  applyProductprice.value = filteredProductPrice(applyProductprice.value);
};

const applyPriceToAllProducts = () => {
  const inputPrice = applyProductprice.value;
  const formattedPrice = parseFloat(inputPrice).toFixed(2);
  const numericPrice = parseFloat(formattedPrice);

  if (!isNaN(numericPrice)) {
    Object.values(subVariantItems.value).forEach(variant => {
      variant.price = numericPrice;
    });
  }
};

function validateProductPriceSubVariant(item?: any) {
  item[1].price = filteredProductSubVariantPrice(item[1]?.price);
  if (item[1].price === '') {
    productVariantPriceValidationRequire.value = true;
  } else {
    productVariantPriceValidationRequire.value = false;

    return true;
  }
  return true
}

function validateProductCode(item: any) {
  item[1].sku = filteredProductCode(item[1].sku);
  if (item[1].sku === '') {
    productVariantSkuValidationRequire.value = true;
  } else {
    productVariantSkuValidationRequire.value = false;
  }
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
  showSuggestions.value = index;
};

function onClickSelectVariant(item: any, variant: string) {
  item.variant = variant;
  showSuggestions.value = null;
}

defineExpose({
  validateProductPriceSubVariant,
  validateProductOptionVariant
})

</script>
<style scoped>
.topic-input-text {
  font-size: 24px;
}

.topic-text-container {
  display: flex;

}

.sub-topic-input-text {
  font-size: 24px;
  color: #6B7280
}

.inner-container {
  border: 1px #E5E7EB solid;
  border-radius: 8px;
  margin-top: 40px;
  padding: 24px;
  background-color: #F9FAFB;
}

.inner-container-table-variant {
  border: 1px #E5E7EB solid;
  border-radius: 8px;
  margin-top: 40px;
  padding: 24px;
  background-color: #F9FAFB;
}

.input-variant-container {
  position: relative;

  display: flex;
  flex-direction: row;
  gap: 16px;
  margin-bottom: 16px;
}

.right-variant-container {
  display: flex;
  align-items: self-end;
}

.price-variant-input {
  display: flex;
  width: 786px;
  height: 40px;
  padding: 8px 8px 8px var(--space-16-x, 16px);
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
  margin-left: 16px;
  border-radius: var(--radius-rounded-8-px, 8px);
  /* opacity: 0.5; when the diasble button */
  background: var(--color-brand-secondary-6, #EC5E2A);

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

.variant-price-container {
  display: flex;
  flex-direction: row;
}

.error-border-sub-variant-price {
  border: 1px solid #E11D48;
}

.variant-table-container {
  overflow: hidden;
  margin-top: 24px;
  border-radius: 8px;
  border: 1px solid var(--color-stroke-default, #E5E7EB);
}

.table-variant {
  border-collapse: collapse;

}

.variant-table-header {
  color: var(--color-text-default, #1F2937);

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
#table-header-sku {
  color: var(--color-text-default, #1F2937);
  font-family: DB HeaventRounded;
  font-size: 20px;
  font-style: normal;
  font-weight: 500;
  line-height: 100%;
  text-align: start;
  padding: 12px 24px;
  height: 48px;
}

#table-header-order {
  width: 58px;
}

#table-header-image {
  width: 96px;
  height: 48px;
}

#table-header-variant-name {
  width: 255.5px;
}

#table-header-price {
  width: 255.5px;

}

#table-header-sku {
  width: 207px;
}

.table-data-row {
  border-bottom: 1px solid var(--color-stroke-divider, #E5E7EB);

}

#table-data-order,
#table-data-image,
#table-data-variant-name,
#table-data-price,
#table-data-sku {
  color: var(--color-text-default, #1F2937);
  font-family: DB HeaventRounded;
  font-size: 24px;
  font-style: normal;
  font-weight: 400;
  line-height: 100%;

}

#table-data-order {
  height: 72px;
  padding: 16px 24px;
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
  padding: 16px 24px;
}

#table-data-price {
  padding: 16px 24px;

}

#table-data-sku {
  padding: 16px 24px;
}

.table-data-price-input,
.table-data-sku-input {
  display: flex;
  height: 40px;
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

.table-data-price-input:focus,
.table-data-sku-input:focus {
  border-color: #1B8BF5;
  outline: none;
}

.table-data-price-input:hover,
.table-data-sku-input:hover {
  cursor: pointer;
}



.table-data-price-input {
  width: 207.5px;
}

.table-data-sku-input {
  width: 159px;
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
  width: 207.5px;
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

  width: 872px;
  height: 40px;

  padding-left: 16px;
  padding-right: 16px;
  padding-top: 8px;
  padding-bottom: 8px;

  border-radius: 8px;
  border: 1px #1B8BF5 dashed;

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

.left-variant-container {}

.search-variant {}

.li-search-variant {
  display: flex;
  align-items: center;

  width: 297px;
  height: 48px;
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
  border-radius: 8px;
  color: var(--color-text-inverse, #FFF);
  background: var(--color-brand-secondary-6, #EC5E2A);
}

.ul-search-variant {
  position: absolute;
  z-index: 2;

  width: 297px;
  height: auto;

  padding: 0;
  border-radius: var(--radius-rounded-8-px, 8px);
  /* border: 1px solid var(--color-stroke-default, #E5E7EB); */
  background: var(--color-bg-default, #FFF);
  margin-top: 2px;
}

/* Image Styles */
.fit-image {
  width: 100%;
  height: 48px;
  object-fit: cover;
  border-radius: 4px;
  border: 1px solid var(--color-stroke-default, #E5E7EB);
}
</style>