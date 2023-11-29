<template>
  <div>
    <p class="topic-input-text">สินค้าหลายแบบ</p>
    <p class="sub-topic-input-text">เพิ่มตัวเลือกของสินค้า ให้ลูกค้าของคุณ เช่น สี รูปแบบ ขนาด รุ่น</p>

    <div class="inner-container" ref="innerContainerRef">
      <div class="topic-text-container ">
        <p class="topic-add-variant">ตัวเลือกสินค้า</p>
        <p v-if="variantItems.length >= 1" class="topic-add-sub-variant">ตัวเลือกย่อย (เคาะ Enter เพื่อสร้างตัวเลือกย่อย สูงสุด 10 ตัวเลือก)</p>
      </div>

      <div v-for="(item, index) in variantItems" :key="index" class="input-variant-container">

        <div class="left-variant-container">
          <input 
          type="text" 
          class="text-input-variant"
          placeholder="สี,รูปแบบ,ขนาด,รุ่น"
          v-model="item.variant"
          @focus="onInputFocus(index)"
          >
          <!-- suggestion -->
          <template v-if="showSuggestions === index">
            <ul class="ul-search-variant">
              <li class="li-search-variant"
              v-for="(obj,objIndex) in filteredItems(item.variant)" :key="objIndex"
              @click="onClickSelectVariant(item,obj.name)"
              >
              {{ obj.name }}
              </li>
            </ul>
          </template>
        </div>

        <div class="middle-variant-container">
          <Testtag v-model="tags"/>
        </div>

        <div class="right-variant-container">
          <button @click="deleteProductVariant(item)" class="button-delete-variant">ลบ</button>
        </div>

      </div>
      <button @click="addProductVariant('', ['Option1', 'Option2'])" class="button-add-variant"> <ssk-icon name="solid-plus-small" themeColor="scondary"></ssk-icon> เพิ่มตัวเลือก</button>
    </div>
  </div>

</template>

<script setup lang="ts">
import { ref, watch, nextTick, onMounted   } from 'vue';
import type { VariantItems } from '../../../entity/Type/Product/VariantItems'
import Testtag from '../../../components/basecomponents/TestTag.vue'

const variantItems = ref<VariantItems[]>([])
const showSuggestions = ref<number | null>(null);
const defaultSuggestions = [
    { id: 1, name: 'สี'},
    { id: 2, name: 'รูปแบบ' },
    { id: 3, name: 'ขนาด'},
    { id: 4, name: 'รุ่น',}
]
const tags = ref([]);
const paddingLeft = ref(10);
const tagsUl = ref<HTMLUListElement| null>(null)
const newTag = ref('')

const addTag = (tag : any) => {
    tags.value.push(tag); // add the new tag to the tags array
    newTag.value = "";
};

const removeTag = (index : number) => {
  tags.value.splice(index, 1);
};

const onTagsChange = () => {
  // position cursor
  const extraCushion = 15;
  paddingLeft.value = tagsUl.value?.clientWidth || 10 + extraCushion;
  // scroll to end of tags
  tagsUl.value?.scrollTo(tagsUl.value.scrollWidth, 0);
};
watch(tags, () => nextTick(onTagsChange), { deep: true });
onMounted(onTagsChange);

const filteredItems = (item : any) => {
  if (item.length == 0){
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

const onInputFocus = (index : number) => {
  showSuggestions.value = index;
};

function onClickSelectVariant (item:any, variant :string) {
  item.variant = variant;
  showSuggestions.value = null;
}
function addProductVariant(selectedSearchVariant: any, subVariantValue :any) {
  let newVariant = { variant: selectedSearchVariant, subVariant: subVariantValue};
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

.badge-variant{
  display: flex;
  height: 24px;
  width: auto;
  min-width: 24px;
  padding: 0px 8px;
  justify-content: center;
  align-items: center;
  gap: 4px;

  border-radius: var(--radius-rounded-8-px, 8px);
  background: var(--color-brand-secondary-1, #FCEFE7);
  color: var(--color-brand-secondary-6, #EC5E2A);

  text-align: center;
  /* DB HeaventRounded/X - Small/20px - Regular */
  font-family: DB HeaventRounded;
  font-size: 20px;
  font-style: normal;
  font-weight: 400;
  line-height: 100%; /* 20px */
}



</style>