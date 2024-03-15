<template>
  <div class="tag-input" :class="{ 'with-count': showCount }">
    <input :placeholder="tags.length ? '' : 'กรอกตัวเลือกย่อย'" v-model="newTag" type="text" :list="id" autocomplete="off"
      @keydown.enter="addTag(newTag)" @keydown.prevent.tab="addTag(newTag)"
      @keydown.delete="newTag.length || tags.length > 0 ? onDeleteTagExpand(tags.length - 1) : null"
      :style="{ 'padding-left': paddingLeft + 'px', 'height': inputTagHeight + 16 + 'px', 'padding-top': (inputTagHeight - 16) + 'px' }"
      class="text-input-sub-variant" :disabled="onEdit === true ? true : false" />
    <ul class="tags" ref="tagsUl">
      <li ref="tagsLI" v-for="(tag, index) in tagsOnEdit" :key="tag" class="tag"
        :class="{ duplicate: tag === duplicate }">
        <div v-if="!tag.isEdit">
          {{ tag.subVarinatName }}
        </div>
        <input v-if="tag.isEdit" class="edit-tag-input" v-model="tag.subVarinatName" @blur="onFinishEdit(tag, index)"
          @keydown.enter="onFinishEdit(tag, index)">
        <button v-if="!onEdit" class="delete-button" @click="onDeleteTagExpand(index)"><ssk-icon size="12px"
            name="solid-x-mark" class="x-mark-icon"></ssk-icon></button>
        <button v-if="onEdit" class="delete-button" @click="EditTag(tag, index)"><ssk-icon size="12px"
            :name="tag.isEdit ? '' : 'solid-pencil-square'" class="x-mark-icon"></ssk-icon></button>
      </li>
    </ul>
    <div v-if="showCount" class="count">
      <span>{{ tags.length }}</span> tags
    </div>
  </div>
</template>
<script setup lang="ts">
import { ref, watch, nextTick, onMounted, computed } from "vue";

interface Props {
  name: string;
  modelValue: Array<string>;
  options: Array<string> | boolean;
  allowCustom: boolean;
  showCount: boolean;
}

// Props
const emit = defineEmits(['modelValue'])
const { name, modelValue, options, allowCustom, showCount, onEdit, prodcutVariantDetailsProp } = defineProps(['name', 'modelValue', 'options', 'allowCustom', 'showCount', 'onEdit', 'prodcutVariantDetailsProp']);

// Tags
const tags = ref(modelValue);
const tagsOnEdit = ref(modelValue.map((item: any) => ({ subVarinatName: item, isEdit: false })));
const newTag = ref("");
const id = Math.random().toString(36).substring(7);
const paddingLeft = ref(16);
const paddingTop = ref(10);
const inputTagHeight = ref(24);

const addTag = (tag: string) => {
  if (!tag) return; // prevent empty tag
  if (tagsOnEdit.value.length < 100) {
    // return early if duplicate
    if (tags.value.includes(tag)) {
      isDuplicate.value = true;
      handleDuplicate(tag);
      return;
    }
    tags.value.push(tag);
    tagsOnEdit.value.push({ subVarinatName: tag, isEdit: false });

    newTag.value = ""; // reset newTag
  }
  newTag.value = "";
};

const removeTag = (index: number) => {
  // fake triger on delete 
  // Store the current modelValue
  // Trigger the watch callback with a different value

  // Set tags.value back to the original modelValue
  tags.value.splice(index, 1);
  tagsOnEdit.value.splice(index, 1);


  // Save information for "undo"
  // ต้องใช้ index ใน 2d array
  indexItemOnDelete.value = index;
  tagDeleted.value = true;

};
const EditTag = (tag: string, index: number) => {
  tagsOnEdit.value[index].isEdit = true;
}
const onFinishEdit = (tag: any, index: number) => {
  tagsOnEdit.value[index].isEdit = false;
  tags.value[index] = tag.subVarinatName

};

// handling duplicates
const duplicate = ref<string | null>(null);
const isDuplicate = ref(false);
const handleDuplicate = (tag: string | null) => {
  duplicate.value = tag;
  setTimeout(() => (duplicate.value = null), 1000);
  isDuplicate.value = false;
  newTag.value = "";
};

//get single tag width that has been add
const getWidthTagLI = (index: number) => {
  const liElement = tagsLI.value[index];
  nextTick()
  return liElement?.offsetWidth
};

// positioning and handling tag change
const tagsUl = ref<HTMLUListElement | null>(null);
const tagsLI = ref<Array<HTMLLIElement | null>>([]);
let tagDeleted = ref(false)
let WidthOfAlltagLi = 0
let lastTagWidth: any = []
let tagsWidthTwoDimensionalArray: any = ref([])
let lineNumber = ref(0);
let indexItemOnDelete = ref(0);

function onAddTagExpand() {
  if (tagsWidthTwoDimensionalArray.value.length == 0) {
    tagsWidthTwoDimensionalArray.value.push([])
  }

  // get single tag width that has been add to the input 
  let tagLiWidth = getWidthTagLI(tagsOnEdit.value.length - 1)

  if (tagLiWidth != undefined) {
    // add gap width between tag
    tagLiWidth += 7;
  }

  const subArrayAtLineNumber = tagsWidthTwoDimensionalArray.value.slice(lineNumber)
  let sumOfSubArray = subArrayAtLineNumber[lineNumber.value]?.reduce((sum: number, value: number) => sum + value, 0);

  // check if sum of that sub array more than input width 
  const tagsUiHeightValue = 31
  const lineNumberValue = 1
  handleSubArrayWidth(tagsUiHeightValue, lineNumberValue, sumOfSubArray, tagLiWidth)

  // check ถ้า tag ซ้ำ ไม่เข้า Condition 
  if (isDuplicate.value == false) {
    addTagWidthToSubArray(tagsWidthTwoDimensionalArray.value, lineNumber.value, tagLiWidth)
  }

  // handle padding
  handlePaddingWidth(sumOfSubArray, tagLiWidth)
}

function handleSubArrayWidth(inputTagHeightValue: number, lineNumberValue: number, sumOfSubArrayValue: number, tagLiWidthValue: number | undefined) {
  if (tagLiWidthValue == undefined) {
    return;
  }

  if (sumOfSubArrayValue + tagLiWidthValue > 460) {
    inputTagHeight.value += inputTagHeightValue
    lineNumber.value = lineNumber.value + lineNumberValue;
    tagsWidthTwoDimensionalArray.value.push([]);
  }
}

function handlePaddingWidth(sumOfSubArray: any, tagLiWidth: number | undefined) {
  if (tagLiWidth !== undefined) {
    paddingLeft.value = sumOfSubArray + tagLiWidth + 13;
    if (paddingLeft.value > 475) {
      paddingLeft.value = 13;
      paddingLeft.value += tagLiWidth;
    }
  }
}

function addTagWidthToSubArray(array: number[][], lineNumber: number, tagLiWidth: number | undefined) {
  if (tagLiWidth !== undefined) {
    array[lineNumber].push(tagLiWidth);
  }
}

function removeTagWidthFromSubArray(lineNumber: number, tagWidth: number | undefined, itemIndex: number) {
  if (tagWidth !== undefined) {
    // if (itemIndex >= 0 && itemIndex < array[lineNumber].length) {
    // Use splice to remove the item at the specified index

    tagsWidthTwoDimensionalArray.value[lineNumber].splice(itemIndex, 1);
    // }
  }
}

function onDeleteTagExpand(index: number) {


  // Save information for "undo"
  // ต้องใช้ index ใน 2d array
  // indexItemOnDelete.value = index;
  tagDeleted.value = true;

  // เปลี่ยนจาก index ใน item มาเป็น index ใน subarray
  const indexInTagsItems = index
  const indexInSubArray = Math.abs(tagsWidthTwoDimensionalArray.value[0].length - indexInTagsItems)

  // get wdith of thta item in subarray
  let lastItemInSubArray = tagsWidthTwoDimensionalArray.value[lineNumber.value][indexInSubArray]


  paddingLeft.value -= lastItemInSubArray
  removeTagWidthFromSubArray(lineNumber.value, lastItemInSubArray, indexInSubArray)
  tags.value.splice(index, 1);
  tagsOnEdit.value.splice(index, 1);
  // tags.value.splice(indexItemOnDelete.value, 1);
  // tagsOnEdit.value.splice(indexItemOnDelete.value, 1);
  // condition ขึ้นบรรทัดใหม่
  // if(paddingLeft.value <= 16){

  //   if (lineNumber.value > 0){
  //     lineNumber.value = lineNumber.value - 1;
  //   }

  //   if( (inputTagHeight.value - 31) > 0 ){
  //     inputTagHeight.value -= 31
  //   }

  //   if (tagsWidthTwoDimensionalArray.value.length > 1) {
  //   // Remove the last element
  //   tagsWidthTwoDimensionalArray.value.pop();
  //   }

  //   // reset padding to the current sub array line number
  //   const sumOfSubArray = tagsWidthTwoDimensionalArray.value[lineNumber.value]?.reduce((sum: number, value: number) => sum + value, 0);
  //   paddingLeft.value = sumOfSubArray + 16
  // }

  tagDeleted.value = false
}

function onDeleteTagExpand2() {

  const tagsUiHeight = tagsUl.value?.clientHeight
  const tagLiWidth = getWidthTagLI(tagsOnEdit.value.length - 1)

  if (WidthOfAlltagLi == 7) {
    if (tagsUiHeight !== 0) inputTagHeight.value -= 31
  } else {
    WidthOfAlltagLi -= Number(lastTagWidth[lastTagWidth.length - 1])
  }


  lastTagWidth.pop()


  paddingLeft.value = WidthOfAlltagLi
  paddingTop.value = (tagsUiHeight ?? 0) + 8;


  tagDeleted.value = false
}


const onTagsChange = () => {
  nextTick()

  if (tagDeleted.value != true) {
    onAddTagExpand()
  }
  //  else {
  //   onDeleteTagExpand()
  // }

  // scroll to end of tags
  tagsUl.value?.scrollTo(tagsUl.value.scrollWidth, 0);
  // emit value on tags change
  emit("modelValue", tags.value);
};
watch(() => modelValue, () => {
  tags.value = modelValue;
  nextTick(() => onTagsChange()); // Use an anonymous function here
}, { deep: true });

onMounted(() => {
  nextTick(() => onTagsChange()); // Use an anonymous function here
});

// options
const availableOptions = computed(() => {
  if (!options) return false;
  return options.filter((option: string) => !tags.value.includes(option));
});
</script>
<style scoped>
.text-input-sub-variant {
  border: 1px #E5E7EB solid;
  border-radius: 8px;
  background: white;
  width: 488px;

  height: 40px;
  padding-right: 16px;
  padding-top: 16px;
  padding-bottom: 8px;

  font-size: 24px;
  font-family: DB HeaventRounded;
  font-style: normal;
  font-weight: 400;
  line-height: 100%;

  min-height: 40px;
  max-width: 488px;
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

.tags {
  width: 460px;
  max-width: 460px;
}

.tag-input {
  position: relative;
}

ul {
  list-style: none;
  display: flex;
  align-items: center;
  gap: 7px;
  margin: 0;
  padding: 0;
  position: absolute;

  top: 8px;
  left: 10px;


  padding-right: 6px;

  /* fix*/
  flex-direction: row;
  flex-wrap: wrap;

  justify-content: flex-start;
  justify-items: flex-start;
  align-self: flex-start;

  /* fix*/
  flex-direction: row;
  flex-wrap: wrap;

  justify-content: flex-start;
  justify-items: flex-start;

  overflow-x: auto;
  overflow-y: auto;

  min-width: 460px;
  max-width: 460px;
}

ul::-webkit-scrollbar {
  width: 5px;
  height: 5px;
}

ul::-webkit-scrollbar-track {
  background-color: #ffffff;
}

ul::-webkit-scrollbar-thumb {
  background-color: rgb(236, 94, 42);
  border: 1px solid rgb(255, 255, 255);
}

.tag {
  background: rgb(252, 239, 231);
  padding: 0px 8px;
  height: 24px;

  display: flex;
  justify-content: center;
  align-items: center;
  gap: 4px;
  border-radius: 4px;
  color: rgb(236, 94, 42);
  white-space: nowrap;
  transition: 0.1s ease background;

  border-radius: var(--radius-rounded-8-px, 8px);
  border: 1px solid var(--color-stroke-default, #ffffff);

}

.edit-tag-input {
  border: none;
  outline: none;
  border-radius: 4px;

  color: rgb(236, 94, 42);
  background-color: transparent;
  padding: 0px 8px;
  height: 20px;
  width: 45px;

  padding-left: 0px;

  font-size: 16px;
  font-family: DB HeaventRounded;
  font-style: normal;
  font-weight: 400;
  line-height: 100%;
  box-sizing: content-box;
  /* Ensure padding and border are not included in the width */

}

.edit-tag-input :focus {
  border: none;
  outline: none;
}

input {
  width: 100%;
  padding: 10px;

}

@keyframes shake {

  10%,
  90% {
    transform: scale(0.9) translate3d(-1px, 0, 0);
  }

  20%,
  80% {
    transform: scale(0.9) translate3d(2px, 0, 0);
  }

  30%,
  50%,
  70% {
    transform: scale(0.9) translate3d(-4px, 0, 0);
  }

  40%,
  60% {
    transform: scale(0.9) translate3d(4px, 0, 0);
  }
}

.tag.duplicate {
  background: rgb(235, 27, 27);
  animation: shake 1s;
}

.count {
  position: absolute;
  top: 50%;
  transform: translateY(-50%);
  right: 10px;
  display: block;
  font-size: 0.8rem;
  white-space: nowrap;
}

.count span {
  background: #eee;
  padding: 2px;
  border-radius: 2px;
}

.with-count input {
  padding-right: 60px;
}

.with-count ul {
  max-width: 60%;
}

.delete-button {
  color: #EC5E2A;
  background: none;
  outline: none;
  border: none;
  cursor: pointer;
  padding: 0px;
}

.x-mark-icon {
  cursor: pointer;
  margin-top: 3px;
}
</style>