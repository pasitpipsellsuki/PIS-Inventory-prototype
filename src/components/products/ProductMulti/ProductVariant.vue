<template>
  <div>
      <p class="topic-input-text">สินค้าหลายแบบ</p>
      <p class="sub-topic-input-text">เพิ่มตัวเลือกของสินค้า ให้ลูกค้าของคุณ เช่น สี รูปแบบ ขนาด รุ่น</p>

      <div class="inner-container" ref="innerContainerRef">
        <div class="topic-text-container">
          <p class="topic-add-variant">ตัวเลือกสินค้า</p>
          <p class="topic-add-sub-variant">ตัวเลือกย่อย (เคาะ Enter เพื่อสร้างตัวเลือกย่อย สูงสุด 10 ตัวเลือก)</p>
        </div>

        <div v-for="item in variantItems" class="input-variant-container" :key="item.variant">
          <div class="left-variant-container">
            <Combobox v-model="item.variant" >
                <ComboboxInput 
                @click="query = $event.target.value"
                @change="query = $event.target.value" 
                :displayValue="(variant :any) => variant.name"
                class="text-input-variant"
                placeholder="สี,รูปแบบ,ขนาด,รุ่น"
                autocomplete="off"
                />
                <ComboboxOptions class="ul-search-variant">
                  <ComboboxOption 
                  class="li-search-variant"
                  v-if="queryVariant" 
                  :value="queryVariant">
                   {{ query }}
                  </ComboboxOption>
                  <ComboboxOption
                    v-for="variant in filteredVariant"
                    :key="variant.id"
                    :value="variant"
                    class="li-search-variant"
                  >
                    {{ variant.name }}
                  </ComboboxOption>
                </ComboboxOptions>
              </Combobox>
          </div>

          <div class="middle-variant-container">
            <input 
            class="text-input-sub-variant"
            placeholder="กรอกตัวเลือกย่อย"
            > 
          </div>

          <div class="right-variant-container">
            <button @click="deleteProductVariant(item)" class="button-delete-variant">ลบ</button>
          </div>
        </div>
        <button @click="addProductVariant(selectedSearchVariant, ['Option1', 'Option2'])" class="button-add-variant"> <ssk-icon name="solid-plus-small" themeColor="scondary"></ssk-icon> เพิ่มตัวเลือก</button>
      </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue';
import {
    Combobox,
    ComboboxInput,
    ComboboxOptions,
    ComboboxOption,
} from '@headlessui/vue'

const defaultSearch = [
    { id: 1, name: 'สี'},
    { id: 2, name: 'รูปแบบ' },
    { id: 3, name: 'ขนาด'},
    { id: 4, name: 'รุ่น',}
]
const selectedSearchVariant = ref('')
const query = ref('')

const variantItems=ref([
  {variant: "",subVariant: ["",""]},
])

function test(){
  console.log(selectedSearchVariant.value)
}
const queryVariant = computed(() => {
    return query.value === '' ? null : { id: null, name: query.value }
})

const filteredVariant = computed(() =>
    query.value === ''
      ? defaultSearch
      : defaultSearch.filter((variant) => {
          return variant.name.toLowerCase().includes(query.value.toLowerCase())
      })
)

function addProductVariant(selectedSearchVariant: any, subVariantValue :string[]) {
  let newVariant = { variant: selectedSearchVariant, subVariant: subVariantValue, };
  variantItems.value.push(newVariant);
  console.log(variantItems.value)
}

function deleteProductVariant(item : any) {
  const index = variantItems.value.indexOf(item);
  if (index !== -1) {
    variantItems.value.splice(index, 1);
  }
}
</script>

<style scoped>
.topic-input-text{
  font-size: 24px;
}
.topic-text-container{
 display: flex;

}
.sub-topic-input-text{
  font-size: 24px;
  color: #6B7280
}

.inner-container{
  border: 1px #E5E7EB solid;
  border-radius: 8px;
  margin-top: 40px;
  padding: 24px;
  background-color: #F9FAFB;
}

.input-variant-container{
  position: relative;

  display: flex;
  flex-direction: row;
  gap: 16px;
  margin-bottom: 16px;
}

.right-variant-container{
  display: flex;
  align-items: self-end;
}

.topic-add-variant{
  font-size: 24px;
  width: 300px;
}

.topic-add-sub-variant{
  font-size: 24px;
  width: 488px;
  margin-left: 16px;
}
.button-add-variant{
  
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

.button-add-variant:hover{
  cursor: pointer;
  color: #1a77ce;
}

.button-delete-variant{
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
.text-input-variant{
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

.text-input-variant:focus{
  border-color: #1B8BF5;
  outline: none; 
}

.text-input-variant:hover{
  cursor: pointer;
}

.text-input-variant::placeholder {
  font-size: 24px;
}

.text-input-sub-variant{
  border: 1px #E5E7EB solid;
  border-radius: 8px;
  background: white;
  width: 488px;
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

.text-input-sub-variant:focus{
  border-color: #1B8BF5;
  outline: none; 
}

.text-input-sub-variant:hover{
  cursor: pointer;
}

.text-input-sub-variant::placeholder {
  font-size: 24px;
}

.left-variant-container{

}
.search-variant{
 
}
.li-search-variant{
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
}
.li-search-variant:hover{
  border-radius: 8px;
  color: var(--color-text-inverse, #FFF);
  background: var(--color-brand-secondary-6, #EC5E2A);
}

.ul-search-variant{
  position: absolute;
  z-index: 2;

  width: 297px;
  height: auto;

  padding: 0;
  border-radius: var(--radius-rounded-8-px, 8px);
  border: 1px solid var(--color-stroke-default, #E5E7EB);
  background: var(--color-bg-default, #FFF);
  margin-top: 2px;

  box-shadow: 0px 0px 0px 0px rgba(17, 24, 39, 0.09), 0px 0px 1px 0px rgba(17, 24, 39, 0.09), 0px 1px 1px 0px rgba(17, 24, 39, 0.08), 0px 3px 2px 0px rgba(17, 24, 39, 0.04), 0px 6px 2px 0px rgba(17, 24, 39, 0.00), 0px 9px 3px 0px rgba(17, 24, 39, 0.00);
}
</style>