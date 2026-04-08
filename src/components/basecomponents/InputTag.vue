<template>
  <div class="tag-input">
    <input :placeholder="tags.length ? '' : inputPlaceHolder" v-model="newTag" type="text" :list="id" autocomplete="off"
      @keydown.enter="addTag(newTag)" @keydown.prevent.tab="addTag(newTag)"
      @keydown.delete="newTag.length || removeTag(tags.length - 1)"
      :style="{ 'padding-left': paddingLeft + 'px', width: inputWidth + 'px', borderColor: (isInputHasTextRemain || isInputEmpty) && isValidateEmpty ? 'red' : '' }"
      class="text-input-sub-variant" :disabled="onEdit && prodcutVariantDetailsProp.length != 0 ? true : false"
      @input="handleInput" :maxlength="tagLength" @blur="onBlur" />
    <ssk-icon v-if="singleDeleteTag && isIcon" size="md" name="outline-x-circle" class="outline-x-circle"
      @click="removeTagIcon" themeColor="gray"></ssk-icon>
    <ul class="tags" ref="tagsUl">
      <li ref="tagsLI" v-for="(tag, index) in tagsOnEdit" :key="tag" class="tag"
        :style="{ backgroundColor: theme.tagBackground.cssColor, color: theme.tagChar.cssColor }"
        :class="{ duplicate: tag === duplicate }">
        <div v-if="!tag.isEdit">
          {{ tag.subVarinatName }}
        </div>
        <input v-if="tag.isEdit" class="edit-tag-input" v-model="tag.subVarinatName" @blur="onFinishEdit(tag, index)"
          @keydown.enter="onFinishEdit(tag, index)">
        <button v-if="!onEdit || onEdit && prodcutVariantDetailsProp.length == 0" class="delete-button"
          @click="removeTag(index)" :style="{ color: theme.tagChar.cssColor }">
          <ssk-icon size="12px" name="solid-x-mark" class="x-mark-icon" />
        </button>
        <button v-if="onEdit && prodcutVariantDetailsProp.length != 0" class="delete-button"
          @click="EditTag(tag, index)" :style="{ color: theme.tagChar.cssColor }">
          <ssk-icon size="12px" :name="tag.isEdit ? '' : 'solid-pencil-square'" class="x-mark-icon" />
        </button>
      </li>
    </ul>
  </div>

  <p v-if="showCount" class="character-count-text-area">({{ tagCount }}/{{ tagLength }})</p>
  <p v-if="isInputEmpty && isValidateEmpty" class="validation-text">กรุณากรอกตัวเลือกย่อย</p>
  <p v-if="isInputHasTextRemain && isValidateEmpty" class="validation-text">กรุณากดปุ่ม enter เพื่อสร้างตัวเลือกย่อย</p>
</template>
<script setup lang="ts">
import { useTheme } from '@/composable/theme';
import { ref, watch, nextTick, onMounted, computed } from "vue";

interface Props {
  name: string;
  modelValue: Array<string>;
  options: Array<string> | boolean;
  allowCustom: boolean;
  showCount: boolean;
}

const theme = useTheme()

// Props
const emit = defineEmits(['modelValue', 'addTag', 'removeTag', 'removeTagIcon', 'setStatusHasTagLeft'])
const { name, modelValue, options, allowCustom, showCount, onEdit, prodcutVariantDetailsProp, inputWidth, inputPlaceHolder, singleDeleteTag, isValidateEmpty, tagItem, variantIndex } = defineProps(['name', 'modelValue', 'options', 'allowCustom', 'showCount', 'onEdit', 'prodcutVariantDetailsProp', 'inputWidth', 'inputPlaceHolder', 'singleDeleteTag', 'isValidateEmpty', 'tagItem', 'variantIndex']);

// Tags
const tags = ref(modelValue);
const tagsOnEdit = ref(modelValue.map((item: any) => ({ subVarinatName: item, isEdit: false })));
const newTag = ref("");
const id = Math.random().toString(36).substring(7);
const paddingLeft = ref(10);
const tagCount = ref(0);
const tagLength = ref(20);
const isInputEmpty = ref(false);
const isInputHasTextRemain = ref(false);
const isIcon = computed(() => tagItem.length > 0 ? true : false)

function handleInput() {
  setTagCount()

  if (isValidateEmpty) {
    isInputHasTextRemain.value = false
    validateInputTag()
    emit('setStatusHasTagLeft', variantIndex, false)
  }
}

function onBlur() {
  if (isValidateEmpty) {
    validateInputTag()
    checkInputHasTextRemain()
  }
}

function validateInputTag() {
  if (newTag.value.length === 0 && tagItem.length === 0) {
    isInputEmpty.value = true;
  } else {
    isInputEmpty.value = false;
  }
}

function checkInputHasTextRemain() {
  if (newTag.value.length > 0) {
    isInputHasTextRemain.value = true;
    emit('setStatusHasTagLeft', variantIndex, true)
  } else {
    isInputHasTextRemain.value = false
    emit('setStatusHasTagLeft', variantIndex, false)
  }
}

const setTagCount = () => {
  if (newTag.value.length <= tagLength.value) {
    tagCount.value = newTag.value.length
  }
}

const addTag = (inputValue: string) => {
  isInputHasTextRemain.value = false;
  const tag = inputValue.trim()
  if (!tag) {
    newTag.value = "";
    return;
  } // prevent empty tag

  if (tagsOnEdit.value.length < 10) {
    // return early if duplicate
    if (tags.value.includes(tag)) {
      handleDuplicate(tag);
      return;
    }
    tags.value.push(tag);
    tagsOnEdit.value.push({ subVarinatName: tag, isEdit: false });
    newTag.value = ""; // reset newTag
    emit('addTag');
  }
  newTag.value = "";
  tagCount.value = 0;
};

const removeTag = (index: number) => {
  tags.value.splice(index, 1);
  tagsOnEdit.value.splice(index, 1);
  emit("removeTag");

  if (isValidateEmpty) {
    validateInputTag()
    checkInputHasTextRemain()
  }
};

const removeTagIcon = () => {
  tags.value.length = 0;
  tagsOnEdit.value.length = 0;
  emit("removeTagIcon");

  if (isValidateEmpty) {
    validateInputTag()
    checkInputHasTextRemain()
  }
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
const handleDuplicate = (tag: string) => {
  duplicate.value = tag;
  setTimeout(() => (duplicate.value = null), 1000);
  newTag.value = "";
};

// positioning and handling tag change
const tagsUl = ref<HTMLUListElement | null>(null);
const onTagsChange = () => {
  // position cursor
  const extraCushion = 0;
  const tagsUiWidth = tagsUl.value?.clientWidth
  paddingLeft.value = (tagsUiWidth ?? 0) + 15 || 10 + extraCushion;
  // scroll to end of tags
  tagsUl.value?.scrollTo(tagsUl.value.scrollWidth, 0);
  // emit value on tags change
  emit("modelValue", tags.value);
};
watch(() => modelValue, () => { tags.value = modelValue; nextTick(onTagsChange); }, { deep: true, immediate: true });
onMounted(() => {
  onTagsChange() // Trigger the watch callback on component mount
});

// options
const availableOptions = computed(() => {
  if (!options) return false;
  return options.filter((option: string) => !tags.value.includes(option));
});

// Input Tag Expnad Functions and Variables// 

const tagsLI = ref<Array<HTMLLIElement | null>>([]);

// get single tag width that has been addded
const getWidthTagLI = (index: number) => {
  const liElement = tagsLI.value[index];
  nextTick()
  return liElement?.offsetWidth
};


</script>
<style scoped>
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

  z-index: 3;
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
  top: 0;
  bottom: 0;
  left: 10px;
  /* need to re change */
  max-width: 85%;

  overflow-x: auto;

}

ul::-webkit-scrollbar {
  display: none;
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
  padding: 0px 8px;
  height: 24px;

  display: flex;
  justify-content: center;
  align-items: center;
  gap: 4px;
  border-radius: 4px;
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

.validation-text {
  font-size: 18px;
  color: #e11d48;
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

.character-count-text-area {
  font-size: 18px;
  text-align: right;
  color: #6B7280;
  margin-top: 1px;
}

.outline-x-circle {
  width: 0px;
  height: 0px;
  position: absolute;
  right: 0;
  top: 8px;
  right: 32px;
}

.outline-x-circle:hover {
  cursor: pointer;
}
</style>