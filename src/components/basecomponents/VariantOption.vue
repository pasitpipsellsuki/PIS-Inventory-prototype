<template>
  <div class="container" :id="`variant-option-${variantIndex}`">
    <!-- Tags display -->
    <div class="tags-wrapper" v-if="tags.length">
      <ssk-tag
        v-for="(tag, index) in tags"
        :key="tag"
        class="tag-chip"
        variant="outline" size="md"
      >
        <ssk-text size="md" fontweight="medium">{{ tag }}</ssk-text>
        <button class="delete-button" @click="removeTag(index)">
          <ssk-icon size="20px" name="solid-x-mark" themeColor="gray" />
        </button>
      </ssk-tag>
    </div>

    <!-- Input row -->
    <div class="input-row">
      <div class="input-wrapper">

        <div class="variant-input-wrapper" :id="`variant-input-${variantIndex}`">
          <ssk-input
            :value="newTag"
            :placeholder="inputPlaceHolder"
            limit="20"
            size="md"
            @input="(e: Event) => { newTag = (e.target as HTMLInputElement).value; handleInput() }"
            @keydown.enter="addTag"
            @keydown.tab.prevent="addTag"
            @blur="onBlur"
            :error="isInputEmpty || isInputHasTextRemain || isInputDuplicate"
          >
          <div slot="prefix"></div>
          <div slot="postfix"> 
            <ssk-icon
              v-if="newTag.length > 0"
              size="md"
              name="outline-x-circle"
              class="clear-icon"
              themeColor="gray"
              @mousedown.prevent
              @click="clearInput"
            />
          </div>
          </ssk-input>
        </div>
       
      </div>
      <button class="finish-button" :class="{ 'finish-button-disabled': isDisabled }" :disabled="isDisabled" @mousedown.prevent @click="onFinish">เสร็จสิ้น</button>

    </div>
 
</div>
  
 <p v-if="isInputEmpty && isValidateEmpty" class="validation-text">{{ variantOptionText.errSubOptionEmpty }}</p>
  <p v-if="isInputHasTextRemain && isValidateEmpty && !isInputDuplicate" class="validation-text">{{ variantOptionText.errSubOptionTextRemain }}</p>
  <p v-if="isInputDuplicate" class="validation-text">{{ variantOptionText.errSubOptionDuplicate }}</p>

</template>

<script setup lang="ts">
import { ref, watch, onMounted, computed } from 'vue'
import { changeTagStyle } from '@/utils/customStyleSSK/sskTag'
import { changeInputContainerStyle } from '@/utils/customStyleSSK/sskInput'
import variantOptionText from '@/locales/variant-option.json'

const props = defineProps<{
  modelValue: Array<string>
  variantIndex: number
  onEdit?: boolean
  inputPlaceHolder?: string
  isValidateEmpty?: boolean
}>()

const emit = defineEmits<{
  (e: 'update:modelValue', value: Array<string>): void
  (e: 'addTag'): void
  (e: 'removeTag'): void
  (e: 'setStatusHasTagLeft', index: number, status: boolean): void
  (e: 'finish'): void
}>()


const tags = ref<string[]>([...props.modelValue])
const newTag = ref('')
const isInputEmpty = ref(false)
const isInputHasTextRemain = ref(false)
const isInputDuplicate = ref(false)
const isDisabled = computed(() => newTag.value.trim().length === 0)





function addTag() {
  const tag = newTag.value.trim()
  if (!tag) {
    newTag.value = ''
    return
  }
  if (tags.value.includes(tag)) {
    isInputDuplicate.value = true
    return
  }
  if (tags.value.length >= 10) {
    newTag.value = ''
    return
  }
  tags.value.push(tag)
  newTag.value = ''
  isInputHasTextRemain.value = false
  isInputDuplicate.value = false
  emit('update:modelValue', tags.value)
  emit('addTag')
}

function removeTag(index: number) {
  tags.value.splice(index, 1)
  isInputDuplicate.value = false
  emit('update:modelValue', tags.value)
  emit('removeTag')

  if (props.isValidateEmpty) {
    validateInputTag()
    checkInputHasTextRemain()
  }
}

function clearInput() {
  newTag.value = ''
  isInputHasTextRemain.value = false
  isInputDuplicate.value = false
  if (props.isValidateEmpty) {
    isInputEmpty.value = tags.value.length === 0
    emit('setStatusHasTagLeft', props.variantIndex, false)
  }
}

function handleInput() {
  isInputDuplicate.value = false
  if (props.isValidateEmpty) {
    isInputHasTextRemain.value = false
    validateInputTag()
    emit('setStatusHasTagLeft', props.variantIndex, false)
  }
}

function onBlur() {
  if (newTag.value.trim() && tags.value.includes(newTag.value.trim())) {
    isInputDuplicate.value = true
    return
  }
  isInputDuplicate.value = false
  if (props.isValidateEmpty) {
    validateInputTag()
    checkInputHasTextRemain()
  }
}

function onFinish() {
  if (newTag.value) addTag()
  emit('finish')
}

function validateInputTag() {
  isInputEmpty.value = newTag.value.length === 0 && tags.value.length === 0
}

function checkInputHasTextRemain() {
  if (newTag.value.length > 0) {
    isInputHasTextRemain.value = true
    emit('setStatusHasTagLeft', props.variantIndex, true)
  } else {
    isInputHasTextRemain.value = false
    emit('setStatusHasTagLeft', props.variantIndex, false)
  }
}

function applyTagStyles() {
  changeTagStyle({
    containerId: `variant-option-${props.variantIndex}`,
    tagClassName: 'tag-chip',
    styles: {
      height: '35px',
      gap: '4px',
      padding: '4px 8px 4px 16px',
      background: '#F9FAFB',
      border: '1px solid #E5E7EB',
      'border-radius': '32px',
    }
  })
}

watch(() => props.modelValue, (val) => {
  const isSame = val.length === tags.value.length && val.every((v, i) => v === tags.value[i])
  if (!isSame) {
    tags.value = [...val]
  }
}, { deep: true })


watch(tags, () => {
  applyTagStyles()
}, { deep: true })

function applyInputContainerStyles() {
  changeInputContainerStyle({
    containerId: `variant-input-${props.variantIndex}`,
    styles: { gap: '0' }
  })
}

onMounted(() => {
  emit('update:modelValue', tags.value)
  applyTagStyles()
  applyInputContainerStyles()
})
</script>

<style scoped>

ssk-input{
  --border-color: #e5e7eb;
}

.container {
  display: flex;
  flex-direction: column;
  gap:8px
}

.tags-wrapper {
  display: flex;
  flex-wrap: wrap;
  gap: 7px;
}



.delete-button {
  background: none;
  border: none;
  outline: none;
  cursor: pointer;
  padding: 0;
  margin-top: 3px;
}

.input-row {
  display: flex;
  align-items: center;
  gap: 8px;
}

.input-wrapper {
  width: 100%;
  max-width: 280px;
  position: relative;
  display: inline-block;
}

.variant-input-wrapper {
  width: 100%;
}

.text-input {
  border: 1px solid #E5E7EB;
  border-radius: 8px;
  background: white;
  width: 100%;
  height: 40px;
  padding: 8px 36px 8px 16px;
  font-size: 24px;
  font-family: DB HeaventRounded;
  font-weight: 400;
  line-height: 100%;
}

.text-input:focus {
  border-color: #1B8BF5;
  outline: none;
}

.text-input::placeholder {
  font-size: 24px;
  color: #9CA3AF;
}

.clear-icon {
  padding-right: 8px;
  cursor: pointer;
  display: flex;
  align-items: center;
}

.finish-button {
  height: 40px;
  padding: 8px 16px;
  font-size: 24px;
  font-family: DB HeaventRounded;
  font-weight: 500;
  color: #32A9FF;
  background: none;
  border: none;
  cursor: pointer;
  white-space: nowrap;
}

.validation-text {
  font-size: 18px;
  color: #e11d48;
}

.finish-button-disabled {
  color: #9CA3AF;
  cursor: not-allowed;
}
</style>
