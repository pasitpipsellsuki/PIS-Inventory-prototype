<template>
  <div class="setting-container">
    <!-- Setting -->
    <div>
      <ssk-text size="lg" color="black.900" fontWeight="bold">Setting</ssk-text>
    </div>
    <div class="divider"></div>

    <!-- Delivery Method -->
    <div class="setting-container">
      <div style="width: 100%;display: flex; justify-content: space-between; align-items: center;">
        <ssk-text size="md" color="black.900" fontWeight="bold">วิธีการส่งมอบ</ssk-text>
        <ssk-icon :name="expandDeliveryMethod ? 'outline-chevron-up' : 'outline-chevron-down'" color="#6B7280"
          @click=" expandDeliveryMethod = !expandDeliveryMethod"></ssk-icon>
      </div>
      <Transition name="fade" mode="out-in">
        <div v-show="expandDeliveryMethod">
          <div class="setting-divider"></div>
          <div class="delivery-method-container">
            <ssk-text size="md" color="black.900" fontWeight="thin">
              <div style="display: flex; align-items: center; gap: 8px;">
                วิธีการส่งมอบ
                <ssk-icon name="outline-information-circle" color="#6B7280"></ssk-icon>
              </div>
            </ssk-text>
            <div class="mt-12">
              <ul class="no-bullets">
                <li v-if="productPhysical == true ? true : false">
                  <input class="mr-12" type="radio" name="deliveryMethod" value="รับส่งหน้าร้าน"
                    v-model="deliveryMethod" checked />
                  <ssk-text size="md" color="black.900" fontWeight="thin">รับส่งหน้าร้าน</ssk-text>
                </li>
                <li v-if="productPhysical == true ? true : false">
                  <input class="mr-12" type="radio" name="deliveryMethod" value="ใช้ขนส่ง" v-model="deliveryMethod" />
                  <ssk-text size="md" color="black.900" fontWeight="thin">ใช้ขนส่ง</ssk-text>
                </li>
                <li v-if="productPhysical == true ? false : true">
                  <input class="mr-12" type="radio" name="deliveryMethod" value="ส่งทางอีเมล/ SMS"
                    v-model="deliveryMethod" checked />
                  <ssk-text size="md" color="black.900" fontWeight="thin">ส่งทางอีเมล/ SMS</ssk-text>
                </li>
                <li v-if="productPhysical == true ? false : true">
                  <input class="mr-12" type="radio" name="deliveryMethod" value="ผ่าน API" v-model="deliveryMethod" />
                  <ssk-text size="md" color="black.900" fontWeight="thin">ผ่าน API</ssk-text>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </Transition>

    </div>

    <!-- Customer Inputs -->
    <div class="setting-container mt-24">
      <div style="width: 100%;display: flex; justify-content: space-between; align-items: center;">
        <div style="display: flex;">
          <ssk-text size="md" color="black.900" fontWeight="medium">Customer Inputs </ssk-text> &nbsp;
          <ssk-text size="md" color="black.900">(Advance Info.)</ssk-text>&nbsp;&nbsp;
          <ssk-icon name="outline-information-circle" color="#6B7280"></ssk-icon>
        </div>
        <ssk-icon :name="expandCustomerInput ? 'outline-chevron-up' : 'outline-chevron-down'" color="#6B7280"
          @click=" expandCustomerInput = !expandCustomerInput"></ssk-icon>
      </div>
      <Transition name="fade" mode="out-in">
        <div v-show="expandCustomerInput">
          <div class="setting-divider"></div>
          <div class="custom-Input-container" style="width: 100%;">
            <div class="mb-24" v-for="(c, i) in customerInputs " :key="i">
              <div class="flex-between">
                <div class="custom-inputfield-container">
                  <input class="text-input" type="text" v-model="customerInputs[i].input.value" @input="onInputLabel(i)"
                    @blur="onBlurLabel(i)" placeholder="ชื่อของข้อมูล Input"
                    :style="styleErrInputSetting(customerInputs[i].input.isErr)" />
                  <ssk-text class="inputfield-error-msg" color="red" v-if="customerInputs[i].input.isErr" size="xs">
                    กรุณากรอกชื่อของข้อมูล Input</ssk-text>
                  <ssk-icon class="icon-clear-customer-input" name="outline-x-circle" color="#6B7280"
                    v-if="customerInputs[i].input.value.length > 0" @click="clearCustomerInputField(i)"></ssk-icon>
                </div>
                <div class="ml-16 flex-between" style="width: 500px;">
                  <div style="position: relative;">
                    <div @click="onFocusSelectSetting(i)" class="custom-input-select">
                      <span :style="{ color: customerInputs[i].showSettingSelect ? '#9CA3AF' : '#1F2937' }">
                        {{ getTextSelect(customerInputs[i].select) }}</span>
                      <ssk-icon
                        :name="customerInputs[i].showSettingSelect ? 'outline-chevron-down' : 'outline-chevron-up'"
                        color="#6B7280"></ssk-icon>
                    </div>

                    <!-- List Select -->
                    <template v-if="customerInputs[i].showSettingSelect">
                      <ul class="ul-input-setlect">
                        <li class="li-input-setlect" v-for="(obj, objIndex) in defaultOptionSelect" :key="objIndex"
                          @click="onClickSelectSetting(i, obj.select as typeSelect)"
                          :style="highlightTextSelcted(i, obj)">
                          {{ obj.text }}
                        </li>
                      </ul>
                    </template>
                  </div>

                  <div>
                    <button class="button-delete" @click="hadleDeleteCustomerInput(i)"><ssk-icon name="solid-trash"
                        size="lg" style="padding: 8px;"></ssk-icon></button>
                  </div>
                </div>
              </div>
              <div class="mt-16 flex-between">
                <div style="width: 400px;">
                </div>

                <!-- Customer Input Text -->
                <div style="width: 500px;" v-if="customerInputs[i].select === 'text'">
                  <div
                    style="display: grid; align-items: center; grid-template-columns: 25px 200px 1fr; min-height: 40px; max-width: 445px;">
                    <input class="input-checkbox" type="checkbox" name="custom-text-max"
                      v-model="customerInputs[i].text.isLimit" @click="setIsInteraction(i)" />
                    <ssk-text style="margin-top: 4px;" size="md" color="black.900"
                      fontWeight="thin">จำกัดตัวอักษร</ssk-text>
                    <div style="position: relative; height: 40px;">
                      <input type="number" class="text-input-custom" v-model="customerInputs[i].text.limitCharecter"
                        placeholder="0" style="width: 100%;" v-if="customerInputs[i].text.isLimit"
                        @input="onInputSettingText(i)" @blur="onBlurSettingText(i)"
                        :style="styleErrInputSetting(customerInputs[i].text.isErr)">
                      <ssk-text color="red" v-if="customerInputs[i].text.isErr && customerInputs[i].text.isLimit"
                        size="xs">
                        กรุณากรอกค่ามากกว่า 0</ssk-text>
                    </div>
                  </div>
                  <div class="mt-8"
                    style="display: grid; align-items: center; grid-template-columns: 25px 200px; min-height: 40px;">
                    <input class="input-checkbox" type="checkbox" name="custom-text-required"
                      v-model="customerInputs[i].text.isRequire" @click="setIsInteraction(i)" />
                    <ssk-text size="md" color="black.900" fontWeight="thin">Required field</ssk-text>
                  </div>
                </div>

                <!-- Customer Input Email -->
                <div style="width: 500px;" v-if="customerInputs[i].select === 'email'">
                  <div style="display: grid; align-items: center; grid-template-columns: 25px 200px; min-height: 40px;">
                    <input class="input-checkbox" type="checkbox" name="custom-text-required"
                      v-model="customerInputs[i].email.isRequire" @click="setIsInteraction(i)" />
                    <ssk-text size="md" color="black.900" fontWeight="thin">Required field</ssk-text>
                  </div>
                </div>

                <!-- Customer Input Mobile -->
                <div style="width: 500px;" v-if="customerInputs[i].select === 'mobile'">
                  <div style="display: grid; align-items: center; grid-template-columns: 25px 200px; min-height: 40px;">
                    <input class="input-checkbox" type="checkbox" name="custom-text-required"
                      v-model="customerInputs[i].mobile.isRequire" @click="setIsInteraction(i)" />
                    <ssk-text size="md" color="black.900" fontWeight="thin">Required field</ssk-text>
                  </div>
                </div>

                <!-- Customer Input Number -->
                <div style="width: 500px;" v-if="customerInputs[i].select === 'number'" class="customer-input-number">
                  <div>
                    <input class="input-checkbox" type="checkbox" name="custom-number-2digits"
                      v-model="customerInputs[i].number.isDecimal" @click="setIsInteraction(i)" />
                    <ssk-text size="md" color="black.900" fontWeight="thin">ทศนิยม 2 หลัก</ssk-text>
                  </div>
                  <div>
                    <input class="input-checkbox" type="checkbox" name="custom-number-min"
                      v-model="customerInputs[i].number.isMin" @click="setIsInteraction(i)" />
                    <ssk-text size="md" color="black.900" fontWeight="thin">Add Min Value</ssk-text>
                    <div style="width: 100%;">
                      <input type="text" class="text-input-custom-number" v-if="customerInputs[i].number.isMin"
                        v-model="customerInputs[i].number.minValue"
                        :placeholder="customerInputs[i].number.isDecimal ? '0.00' : '0'"
                        @click="() => customerInputs[i].number.isEditing = true"
                        @input="onInputSettingNumber($event, i, 'minValue', customerInputs[i].number.isDecimal)"
                        @blur="onBlurSettingNumber($event, i, 'minValue', customerInputs[i].number.isDecimal)"
                        :style="styleErrInputSetting(customerInputs[i].number.errMin)">
                      <ssk-text color="red" v-if="customerInputs[i].number.errMin && customerInputs[i].number.isMin"
                        size="xs">
                        {{ customerInputs[i].number.errMinMsg }}</ssk-text>
                    </div>
                  </div>
                  <div>
                    <input class=" input-checkbox" type="checkbox" name="custom-number-max"
                      v-model="customerInputs[i].number.isMax" @click="setIsInteraction(i)" />
                    <ssk-text size="md" color="black.900" fontWeight="thin">Add Max Value</ssk-text>
                    <div style="width: 100%;">
                      <input type="text" class="text-input-custom-number" v-if="customerInputs[i].number.isMax"
                        v-model="customerInputs[i].number.maxValue"
                        :placeholder="customerInputs[i].number.isDecimal ? '0.00' : '0'"
                        @click="() => customerInputs[i].number.isEditing = true"
                        @input="onInputSettingNumber($event, i, 'maxValue', customerInputs[i].number.isDecimal)"
                        @blur="onBlurSettingNumber($event, i, 'maxValue', customerInputs[i].number.isDecimal)"
                        :style="styleErrInputSetting(customerInputs[i].number.errMax)">
                      <ssk-text color="red" v-if="customerInputs[i].number.errMax && customerInputs[i].number.isMax"
                        size="xs">
                        {{ customerInputs[i].number.errMaxMsg }}</ssk-text>
                    </div>
                  </div>
                  <div>
                    <input class="input-checkbox-1" type="checkbox" name="custom-text-required"
                      v-model="customerInputs[i].number.isRequire" @click="setIsInteraction(i)" />
                    <ssk-text size="md" color="black.900" fontWeight="thin">Required field</ssk-text>
                  </div>
                </div>

                <!-- Customer Input Date -->
                <div style="width: 500px;" v-if="customerInputs[i].select === 'date'">
                  <div
                    style="display: grid; align-items: center; grid-template-columns: 25px 1fr 230px; min-height: 40px;">
                    <input class="input-checkbox" type="checkbox" name="custom-date"
                      v-model="customerInputs[i].date.isDate" @click="setIsInteraction(i)" />
                    <ssk-text style="margin-top: 4px;" size="md" color="black.900"
                      fontWeight="thin">กำหนดวันที่เร็วที่สุดที่สามารถเลือกได้</ssk-text>
                    <div v-if="customerInputs[i].date.isDate" style="display: flex; align-items: center;">
                      <div style="position: relative; margin-left: 20px; margin-right: 10px;">
                        <input type="number" class="text-input-custom-date" v-model="customerInputs[i].date.amount"
                          placeholder="0" :style="styleErrInputSetting(customerInputs[i].date.isErr)"
                          @input="onInputSettingDate(i)" @blur="onBlurSettingDate(i)">
                        <ssk-text color="red" v-if="customerInputs[i].date.isErr && customerInputs[i].date.isDate"
                          size="xs" style="position: absolute; top: 40px; left: 0;"> กรุณากรอกค่ามากกว่า 0</ssk-text>
                      </div>
                      <ssk-text style="margin-top: 4px;" size="md" color="black.900" fontWeight="thin">วัน</ssk-text>
                    </div>
                  </div>
                  <div class="mt-8"
                    style="display: grid; align-items: center; grid-template-columns: 25px 200px; min-height: 40px;">
                    <input class="input-checkbox" type="checkbox" name="custom-text-required"
                      v-model="customerInputs[i].date.isRequire" @click="setIsInteraction(i)" />
                    <ssk-text size="md" color="black.900" fontWeight="thin">Required field</ssk-text>
                  </div>
                </div>

                <!-- Customer Single Choice -->
                <div style="width: 500px;" v-if="customerInputs[i].select === 'singleChoice'"
                  class="customer-input-single-choice">
                  <div class="single-choice-container"
                    v-for="(choice, choiceIndex) in customerInputs[i].singleChoice.choices" :key="choiceIndex"
                    style="margin-bottom: 8px;">
                    <div style="width: 100%;">
                      <input type="text" class="text-input " v-model="choice.text"
                        :placeholder="'ตัวเลือกที่ ' + (choiceIndex + 1)" :style="styleErrInputSetting(choice.isErr)"
                        @input="handleInputSingleOrMulti($event, i, choiceIndex, 'singleChoice')"
                        @blur="handleInputSingleOrMulti($event, i, choiceIndex, 'singleChoice')">
                      <ssk-text color="red" v-if="choice.isErr" size="xs">
                        กรุณากรอกตัวเลือกที่ {{ choiceIndex + 1 }}</ssk-text>
                    </div>
                    <ssk-icon name="solid-x-circle" v-if="choiceIndex > 0" size="sx" color="black"
                      @click="deleteChoiceSingleOrMulti(i, choiceIndex, 'singleChoice')"
                      style="padding-top: 12px;"></ssk-icon>
                  </div>
                  <button class="button-add-choice" @click="addChoiceSingleOrMulti(i, 'singleChoice')"
                    v-if="customerInputs[i].singleChoice.choices.length < 10">
                    <ssk-icon name="solid-plus-small" themeColor="scondary"></ssk-icon>
                    เพิ่มตัวเลือก {{ customerInputs[i].singleChoice.choices.length }}/10
                  </button>
                  <div class="mt-8"
                    style="display: grid; align-items: center; grid-template-columns: 25px 200px; min-height: 40px;">
                    <input class="input-checkbox" type="checkbox" name="custom-text-required"
                      v-model="customerInputs[i].singleChoice.isRequire" @click="setIsInteraction(i)" />
                    <ssk-text size="md" color="black.900" fontWeight="thin">Required field</ssk-text>
                  </div>
                </div>

                <!-- Customer multi Choice  -->
                <div style="width: 500px;" v-if="customerInputs[i].select === 'multiChoice'"
                  class="customer-input-multi-choice">
                  <div class="multi-choice-container"
                    v-for="(choice, choiceIndex) in customerInputs[i].multiChoice.choices" :key="choiceIndex"
                    style="margin-bottom: 8px;">
                    <div style="width: 100%;">
                      <input type="text" class="text-input " v-model="choice.text"
                        :placeholder="'ตัวเลือกที่ ' + (choiceIndex + 1)" :style="styleErrInputSetting(choice.isErr)"
                        @input="handleInputSingleOrMulti($event, i, choiceIndex, 'multiChoice')"
                        @blur="handleInputSingleOrMulti($event, i, choiceIndex, 'multiChoice')">
                      <ssk-text color="red" v-if="choice.isErr" size="xs">
                        กรุณากรอกตัวเลือกที่ {{ choiceIndex + 1 }}</ssk-text>
                    </div>
                    <ssk-icon name="solid-x-circle" v-if="choiceIndex > 0" size="sx" color="black"
                      @click="deleteChoiceSingleOrMulti(i, choiceIndex, 'multiChoice')"
                      style="padding-top: 12px;"></ssk-icon>
                  </div>
                  <button class="button-add-choice" @click="addChoiceSingleOrMulti(i, 'multiChoice')"
                    v-if="customerInputs[i].multiChoice.choices.length < 10">
                    <ssk-icon name="solid-plus-small" themeColor="scondary"></ssk-icon>
                    เพิ่มตัวเลือก {{ customerInputs[i].multiChoice.choices.length }}/10
                  </button>
                  <div class="mt-8"
                    style="display: grid; align-items: center; grid-template-columns: 25px 200px; min-height: 40px;">
                    <input class="input-checkbox" type="checkbox" name="custom-text-required"
                      v-model="customerInputs[i].multiChoice.isRequire" @click="setIsInteraction(i)" />
                    <ssk-text size="md" color="black.900" fontWeight="thin">Required field</ssk-text>
                  </div>
                </div>

              </div>
            </div>
            <div class="width-100">
              <button class="button-add" @click="addCustomerInput">
                <ssk-icon name="solid-plus-small" themeColor="scondary"></ssk-icon>
                เพิ่ม Customer Input</button>
            </div>
          </div>
        </div>

      </Transition>
    </div>
  </div>
</template>

<script setup lang="ts">
import { onMounted, ref, watch } from 'vue'
import { useAddProduct } from "@/stores/AddProduct/AddProductModule"
import { useEditProduct } from "@/stores/EditProduct/EditProductModule"
import type { SettingItems, settingSelectOption, typeSelect } from "@/entity/Type/Product/SettingItems"
const { productPhysical, productSettingProp, productDeliveryMethodProp, productDigital, productService, onEdit } = defineProps(['productPhysical', 'productSettingProp', 'productDeliveryMethodProp', 'productDigital', 'productService', 'onEdit']);

const storeAddProduct = useAddProduct();
const storeProductOnEdit = useEditProduct();

const emit = defineEmits(['openModal']);
let deliveryMethod = ref(onEdit ? productDeliveryMethodProp : productPhysical ? 'รับส่งหน้าร้าน' : "ส่งทางอีเมล/ SMS")
let expandDeliveryMethod = ref(true)
let expandCustomerInput = ref(true)

const defaultOptionSelect = [
  { select: "text", text: 'ข้อความ' },
  { select: "email", text: 'อีเมล' },
  { select: "mobile", text: 'เบอร์โทร' },
  { select: "number", text: 'ตัวเลข', },
  { select: "date", text: 'วันที่', },
  { select: "singleChoice", text: 'ตัวเลือกเดียว', },
  { select: "multiChoice", text: 'หลายตัวเลือก', }
]

function getDefaultCustomInput() {
  const defaultCustomInput = {
    select: "text" as typeSelect,
    input: { value: "", isErr: false },
    showSettingSelect: false,
    text: {
      isLimit: false,
      limitCharecter: null,
      isErr: false,
      isRequire: false
    },
    email: { isRequire: false },
    mobile: { isRequire: false },
    number: {
      isDecimal: false,
      isMin: false,
      isMax: false,
      isRequire: false,
      errMin: false,
      errMax: false,
      isEditing: false,
      minValue: "",
      maxValue: "",
      errMinMsg: "",
      errMaxMsg: ""
    },
    date: {
      isDate: false,
      amount: null,
      isErr: false,
      isRequire: false
    },
    singleChoice: {
      choices: [{ text: "", isErr: false }],
      isRequire: false
    },
    multiChoice: {
      choices: [{ text: "", isErr: false }],
      isRequire: false
    },
    status: {
      isNewItem: true,
      isInterAction: false
    }
  }
  return { ...defaultCustomInput }
}

const customerInputs = ref<SettingItems[]>(onEdit ? productSettingProp : []);
const settingArr = ref<any[]>([]);

function addCustomerInput() {
  customerInputs.value.push(getDefaultCustomInput())
}

function setIsInteraction(index: number) {
  const element = customerInputs.value[index]
  element.status.isInterAction = true
}


function onInputLabel(index: number) {
  const inputElement = customerInputs.value[index].input;
  const isEmpty = inputElement.value.length === 0;

  isEmpty ?
    inputElement.isErr = true
    : inputElement.isErr = false

  setIsInteraction(index)
}

function onBlurLabel(index: number) {
  const inputElement = customerInputs.value[index].input;
  const isEmpty = inputElement.value.length === 0;

  isEmpty ?
    inputElement.isErr = true
    : inputElement.isErr = false

  setIsInteraction(index)
}

function hadleDeleteCustomerInput(index: number) {
  const isHaveValue = hasValueInField(customerInputs.value[index])
  if (isHaveValue) {
    emit('openModal', index,)
  } else {
    confirmDeleteCustomerInput(index)
  }

  onDeleteCustomerInput()
}

function onDeleteCustomerInput() {
  window.parent.postMessage(JSON.stringify({
    topic: "pis.product.customer-input",
    sender: "pis.product",
    payload: {
      "modal": {
        "message": "คุณต้องการลบ Setting นี้ ใช่หรือไม่",
        "icon": {
          "style": "round",
          "icon": "solid-exclamation-circle"
        }
      }
    }
  }), "*");
}

function hasValueInField(element: SettingItems): boolean {
  // check input left side
  if (element.input.value.length !== 0) return true

  // check setting type
  switch (element.select) {
    case "text":
      if (element.text.limitCharecter && element.text.limitCharecter > 0) return true
      break
    case "date":
      if (element.date.amount !== null && element.date.amount >= 0) return true
      break
    case "number":
      if (element.number.minValue.length !== 0 || element.number.maxValue.length !== 0) return true
      break
    case "singleChoice":
      if (element.singleChoice.choices.every((item) => item.text !== "")) return true
      break
    case "multiChoice":
      if (element.multiChoice.choices.every((item) => item.text !== "")) return true
      break
  }
  return false
}

function confirmDeleteCustomerInput(index: number) {
  customerInputs.value.splice(index, 1)
}

watch(deliveryMethod, (newdeliveryMethod) => {

  onEdit ?
    storeProductOnEdit.SET_PRODUCT_DELIVERY_METHOD(newdeliveryMethod)
    : storeAddProduct.SET_PRODUCT_DELIVERY_METHOD(newdeliveryMethod)
})

function getTextSelect(selectField: string) {
  return defaultOptionSelect.filter((ele) => ele.select === selectField)[0].text
}

function highlightTextSelcted(customIndex: number, obj: settingSelectOption) {
  return { color: customerInputs.value[customIndex].select === obj.select ? '#32A9FF' : '' }
}

function styleErrInputSetting(isErr: boolean) {
  return { borderColor: isErr ? '#E11D48' : "" }
}

function onFocusSelectSetting(customIndex: number) {
  customerInputs.value[customIndex].showSettingSelect = !customerInputs.value[customIndex].showSettingSelect
}

function onClickSelectSetting(index: number, newSelect: typeSelect) {
  const element = customerInputs.value[index]
  const oldTypeSelected = element.select

  resetCustomerInput(index, oldTypeSelected)
  element.select = newSelect;
  element.showSettingSelect = false;
  element.input.value = "";
}

function resetCustomerInput(index: number, oldTypeSelected: typeSelect) {
  const element = customerInputs.value[index]

  // reset require on old selected
  element[oldTypeSelected].isRequire = true

  // reset setting on old selected
  switch (element.select) {
    case "text":
      element.text.limitCharecter = null
      element.text.isErr = false
      break
    case "number":
      element.number.isMin = false
      element.number.isMax = false
      element.number.errMin = false
      element.number.errMax = false
      element.number.minValue = ""
      element.number.maxValue = ""
      element.number.errMinMsg = ""
      element.number.errMaxMsg = ""
      break
    case "date":
      element.date.isDate = true
      element.date.isErr = false
      element.date.amount = null
      break
    case "singleChoice":
    case "multiChoice":
      element.singleChoice.choices = [{ text: "", isErr: false }]
      element.multiChoice.choices = [{ text: "", isErr: false }]
      break
  }
}

function clearCustomerInputField(index: number) {
  customerInputs.value[index].input.value = ""
}

function onInputSettingText(index: number) {
  const textElement = customerInputs.value[index].text
  const isErr = textElement.limitCharecter !== null && textElement.limitCharecter < 1

  setIsInteraction(index)

  isErr ?
    textElement.isErr = true
    : textElement.isErr = false
}

function onBlurSettingText(index: number) {
  const textElement = customerInputs.value[index].text
  const isLimitAndNull = textElement.isLimit && textElement.limitCharecter === null
  const isLowerThanOne = textElement.isLimit && textElement.limitCharecter !== null && textElement.limitCharecter < 1
  const isErr = isLimitAndNull || isLowerThanOne

  setIsInteraction(index)

  isErr ?
    textElement.isErr = true
    : textElement.isErr = false
}

function convertToDecimal(text: string, isEditing: boolean) {
  const filteredText = text.replace(/[^0-9.]/g, '');
  const textArr = filteredText.split('.');
  const isDecimal = textArr.length > 1;
  let intNum = textArr[0]
  let decimalNum = textArr[1]

  if (intNum[0] === '0') {
    const textAfterFirst = intNum.slice(1)
    if (textAfterFirst[0] === "0") intNum = '0'
    if (textAfterFirst.length > 0) intNum = textAfterFirst
  }

  if (isDecimal && !isEditing) {
    if (intNum === "") {
      return "0." + decimalNum.slice(0, 2)
    } else {
      return intNum + '.' + decimalNum.slice(0, 2)
    }
  }

  if (!isDecimal && !isEditing) {
    if (intNum === "") {
      return ""
    }
    return intNum + '.00'
  }

  if (isDecimal && isEditing) {
    return intNum + '.' + decimalNum.slice(0, 2)
  }

  if (!isDecimal && isEditing) {
    return intNum
  }

  return intNum + '.' + decimalNum.slice(0, 2)
}

function convertToInteger(text: string) {
  const filteredText = text.replace(/[^0-9]/g, '');
  if (filteredText.length > 0) {
    return parseInt(filteredText).toString()
  } else {
    return filteredText
  }
}

function validateInputNumber(key: "minValue" | "maxValue", index: number) {
  const elementnumber = customerInputs.value[index].number;
  const minLength = elementnumber.minValue.length
  const maxLength = elementnumber.maxValue.length
  const errMin = elementnumber.errMin
  const errMax = elementnumber.errMax
  const minValue = elementnumber.minValue ? parseFloat(elementnumber.minValue) : 0;
  const maxValue = elementnumber.maxValue ? parseFloat(elementnumber.maxValue) : 0;
  const bothValue = minLength > 0 && maxLength > 0;
  const typeAtMin = key === "minValue";
  const typeAtMax = key === "maxValue";

  // Reset Err
  if (typeAtMin && minLength > 0 && elementnumber.isMin) {
    elementnumber.errMin = false
    elementnumber.errMinMsg = ""
  }

  if (typeAtMax && maxLength > 0 && elementnumber.isMax) {
    elementnumber.errMax = false
    elementnumber.errMaxMsg = ""
  }

  // Not fill Input MIN
  if (typeAtMin && minLength === 0 && elementnumber.isMin) {
    if (errMax) elementnumber.errMax = true
    elementnumber.errMin = true

    elementnumber.errMinMsg = "กรุณากรอกตัวเลข"
  }

  // Not fill Input MIN
  if (typeAtMax && maxLength === 0 && elementnumber.isMax) {
    if (errMin) elementnumber.errMin = true
    elementnumber.errMax = true

    elementnumber.errMaxMsg = "กรุณากรอกตัวเลข"
  }

  // Input MIN equal or more than MAX
  if (typeAtMin && bothValue && minLength > 0 && minValue >= maxValue) {
    customerInputs.value[index].number.errMin = true
    elementnumber.errMinMsg = "กรุณากรอกค่าน้อยกว่า max"
  }

  // Input MAX less than MAX
  if (typeAtMax && bothValue && maxLength > 0 && maxValue <= minValue) {
    customerInputs.value[index].number.errMax = true
    elementnumber.errMaxMsg = "กรุณากรอกค่ามากกว่า min"
  }

  // Happy case
  if (minValue !== 0 && minValue < maxValue) {
    elementnumber.errMin = false
    elementnumber.errMinMsg = ""
  }

  if (maxValue !== 0 && minValue < maxValue) {
    elementnumber.errMax = false
    elementnumber.errMaxMsg = ""
  }

}

function onInputSettingNumber(e: Event, index: number, key: "minValue" | "maxValue", isDecimal: boolean) {
  const elementNumber = customerInputs.value[index].number
  const inputValue = (e.target as HTMLInputElement).value;

  setIsInteraction(index)
  elementNumber.isEditing = true

  validateInputNumber(key, index);
  const formattedValue = isDecimal ? convertToDecimal(inputValue, elementNumber.isEditing) : convertToInteger(inputValue);
  customerInputs.value[index].number[key] = formattedValue;
}

function onBlurSettingNumber(e: Event, index: number, key: "minValue" | "maxValue", isDecimal: boolean) {
  const elementNumber = customerInputs.value[index].number
  const inputValue = (e.target as HTMLInputElement).value;

  setIsInteraction(index)
  elementNumber.isEditing = false

  validateInputNumber(key, index)
  const formattedValue = isDecimal ? convertToDecimal(inputValue, elementNumber.isEditing) : convertToInteger(inputValue);
  customerInputs.value[index].number[key] = formattedValue;
}

function formatSettingNumber(isDecimal: boolean, text: string, item: SettingItems, type: 'minValue' | 'maxValue') {
  if (text.length === 0) return ""

  if (isDecimal) {
    const isAlredyDecimal = item.number[type].split("").includes('.');
    if (!isAlredyDecimal && !item.number.isEditing) item.number[type] += ".00"
    return item.number[type]
  }

  if (!isDecimal) {
    const isAlredyDecimal = item.number[type].split("").includes('.');
    if (isAlredyDecimal) item.number[type] = item.number[type].split('.')[0];
    return item.number[type]
  }

  return isDecimal ? text : text.split('.')[0];
}

function onInputSettingDate(index: number) {
  const dateElement = customerInputs.value[index].date

  setIsInteraction(index)

  if (dateElement.isDate) {
    const isErr = dateElement.amount !== null && dateElement.amount <= 0

    isErr ?
      dateElement.isErr = true
      : dateElement.isErr = false
  }
}

function onBlurSettingDate(index: number) {
  const dateElement = customerInputs.value[index].date
  const isDateAndNull = dateElement.isDate && dateElement.amount === null
  const isLowerThanZero = dateElement.isDate && dateElement.amount !== null && dateElement.amount <= 0
  const isErr = isDateAndNull || isLowerThanZero

  setIsInteraction(index)

  isErr ?
    dateElement.isErr = true
    : dateElement.isErr = false
}

function addChoiceSingleOrMulti(customerIndex: number, type: "singleChoice" | "multiChoice") {
  const countChoice = customerInputs.value[customerIndex][type].choices.length
  setIsInteraction(customerIndex)
  if (countChoice < 10) {
    customerInputs.value[customerIndex][type].choices.push({ text: "", isErr: false })
  }
}

function deleteChoiceSingleOrMulti(customerIndex: number, index: number, type: "singleChoice" | "multiChoice") {
  setIsInteraction(customerIndex)
  if (index != 0) {
    customerInputs.value[customerIndex][type].choices.splice(index, 1)
  }
}

function handleInputSingleOrMulti(e: Event, customerIndex: number, choiceIndex: number, type: "singleChoice" | "multiChoice") {
  const inputValue = (e.target as HTMLInputElement).value;
  const isEmptyInput = inputValue.trim().length === 0
  const item = customerInputs.value[customerIndex][type].choices

  setIsInteraction(customerIndex)

  isEmptyInput ?
    item[choiceIndex].isErr = true
    : item[choiceIndex].isErr = false;
}

function handleSettingText(element: SettingItems) {
  const textValue = element.text
  let limit: number | null = null;

  // Reset limit and err when uncheck 
  if (!textValue.isLimit) {
    textValue.limitCharecter = null
    textValue.isErr = false
  }

  if (textValue.isLimit && textValue.limitCharecter !== null) {
    if (textValue.limitCharecter > 0) {
      limit = textValue.limitCharecter
      textValue.isErr = false
    }

    // if limit empty set "limit" zero. On validate is not accept 0
    if (String(textValue.limitCharecter).length === 0 || textValue.limitCharecter <= 0) {
      limit = 0
      textValue.isErr = true
    }

  }

  return { element, limit }
}

function handleSettingNumber(element: SettingItems) {
  const numberValue = element.number;
  const isDecimal = element.number.isDecimal;

  // Reset Input field when uncheck
  if (element.number.isMin === false) element.number.minValue = "";
  if (element.number.isMax === false) element.number.maxValue = "";

  let min: number | null = null;
  let max: number | null = null;

  if (!element.number.isMax) {
    max = null;
  } else {
    if (numberValue.maxValue != "") {
      numberValue.maxValue = formatSettingNumber(isDecimal, numberValue.maxValue, element, 'maxValue')
      max = parseFloat(numberValue.maxValue)
    }
  }

  if (!element.number.isMin) {
    min = null;
  } else {
    if (numberValue.minValue != "") {
      numberValue.minValue = formatSettingNumber(isDecimal, numberValue.minValue, element, 'minValue')
      min = parseFloat(numberValue.minValue)
    }
  }

  return { element, min, max }
}

function handleSettingDate(element: SettingItems) {
  const dateValue = element.date;
  const amount = dateValue.amount
  const isDate = dateValue.isDate;
  let dateAmount = null

  // reset on uncheck isDate
  if (!isDate) {
    dateValue.isErr = false;
    dateValue.amount = null
  }

  if (isDate && amount !== null) {
    if (amount > 0) {
      dateAmount = amount
      dateValue.isErr = false;
    }

    // if amount empty set "date" zero. On validate is not accept 0
    if (String(amount).length === 0 || amount <= 0) {
      dateAmount = 0
      dateValue.isErr = true;
    }
  }

  return { element, dateAmount }
}


function handleSettingSingleOrMulti(element: SettingItems, type: "singleChoice" | "multiChoice") {
  const choicesArr = element[type].choices.map(choice => choice.text)
  return { element, choices: choicesArr }
}

function setValueCustomerInputToStore() {
  const tempSettingArr = []

  for (const element of customerInputs.value) {
    if (element.select === 'text') {
      const { element: updatedElement, limit } = handleSettingText(element)
      tempSettingArr.push({
        label: updatedElement.input.value,
        type: updatedElement.select,
        required: updatedElement.text.isRequire,
        isLimit: updatedElement.text.isLimit,
        limit,
        isNewItem: updatedElement.status.isNewItem,
        isInterAction: updatedElement.status.isInterAction
      })
    }

    if (element.select === 'email') {
      tempSettingArr.push({
        label: element.input.value,
        type: element.select,
        required: element.email.isRequire,
        isNewItem: element.status.isNewItem,
        isInterAction: element.status.isInterAction
      })
    }

    if (element.select === 'mobile') {
      tempSettingArr.push({
        label: element.input.value,
        type: element.select,
        required: element.mobile.isRequire,
        isNewItem: element.status.isNewItem,
        isInterAction: element.status.isInterAction
      })
    }

    if (element.select === 'number') {
      const { element: updatedElement, min, max } = handleSettingNumber(element)
      tempSettingArr.push({
        label: updatedElement.input.value,
        type: updatedElement.select,
        required: updatedElement.number.isRequire,
        isDecimal: updatedElement.number.isDecimal,
        isMin: updatedElement.number.isMin,
        isMax: updatedElement.number.isMax,
        min,
        max,
        isNewItem: updatedElement.status.isNewItem,
        isInterAction: updatedElement.status.isInterAction
      })
    }

    if (element.select === 'date') {
      const { element: updatedElement, dateAmount } = handleSettingDate(element)
      tempSettingArr.push({
        label: updatedElement.input.value,
        type: updatedElement.select,
        required: updatedElement.date.isRequire,
        isDate: updatedElement.date.isDate,
        amount: dateAmount,
        isNewItem: updatedElement.status.isNewItem,
        isInterAction: updatedElement.status.isInterAction
      })
    }

    if (element.select === 'singleChoice') {
      const { element: updatedElement, choices } = handleSettingSingleOrMulti(element, 'singleChoice')
      tempSettingArr.push({
        label: updatedElement.input.value,
        type: updatedElement.select,
        required: updatedElement.singleChoice.isRequire,
        choices,
        isNewItem: updatedElement.status.isNewItem,
        isInterAction: updatedElement.status.isInterAction
      })
    }

    if (element.select === 'multiChoice') {
      const { element: updatedElement, choices } = handleSettingSingleOrMulti(element, 'multiChoice')
      tempSettingArr.push({
        label: updatedElement.input.value,
        type: updatedElement.select,
        required: updatedElement.multiChoice.isRequire,
        choices,
        isNewItem: updatedElement.status.isNewItem,
        isInterAction: updatedElement.status.isInterAction
      })
    }
  }

  settingArr.value = tempSettingArr;
  const filterSettingArr = filterCustomerInputArr(tempSettingArr)

  onEdit ?
    storeProductOnEdit.SET_PRODUCT_SETTING(filterSettingArr)
    : storeAddProduct.SET_PRODUCT_SETTING(filterSettingArr)
}

function filterCustomerInputArr(rawData: any) {
  const filteredArr: any[] = []

  for (const element of rawData) {
    if (element.type === "text") {
      if (!onEdit) {
        if (element.label.length > 0 || (element.isLimit && element.limit > 0) || element.isLimit !== true || element.required !== true) {
          delete element.isNewItem
          delete element.isInterAction
          filteredArr.push(element)
        }
      } else {
        if (element.isNewItem && element.isInterAction || !element.isNewItem) {
          delete element.isNewItem
          delete element.isInterAction
          filteredArr.push(element)
        }
      }
    }

    if (element.type === "email" || element.type === "mobile") {
      if (!onEdit) {
        if (element.label.length > 0 || element.required !== true) {
          delete element.isNewItem
          delete element.isInterAction
          filteredArr.push(element)
        }
      } else {
        if (element.isNewItem && element.isInterAction || !element.isNewItem) {
          delete element.isNewItem
          delete element.isInterAction
          filteredArr.push(element)
        }
      }
    }

    if (element.type === "number") {
      if (!onEdit) {
        if (element.label.length > 0 || element.isMin !== false || element.isMax !== false || element.isDecimal !== false || element.required !== true) {
          delete element.isNewItem
          delete element.isInterAction
          filteredArr.push(element)
        }
      } else {
        if (element.isNewItem && element.isInterAction || !element.isNewItem) {
          delete element.isNewItem
          delete element.isInterAction
          filteredArr.push(element)
        }
      }
    }

    if (element.type === "date") {
      if (!onEdit) {
        if (element.label.length > 0 || (element.isDate && element.amount > 0) || element.required !== true) {
          delete element.isNewItem
          delete element.isInterAction
          filteredArr.push(element)
        }
      } else {
        if (element.isNewItem && element.isInterAction || !element.isNewItem) {
          delete element.isNewItem
          delete element.isInterAction
          filteredArr.push(element)
        }
      }
    }

    if (element.type === "singleChoice" || element.type === "multiChoice") {
      if (!onEdit) {
        if (element.label.length > 0 || element.choices.some((item: string) => item !== "") || element.required !== true) {
          element.choices = element.choices.filter((item: string) => item !== "")
          if (element.choices.length === 0) element.choices = ['']
          delete element.isNewItem
          delete element.isInterAction
          filteredArr.push(element)
        }
      } else {
        if (element.isNewItem && element.isInterAction || !element.isNewItem) {
          element.choices = element.choices.filter((item: string) => item !== "")
          console.log('element.choices :>> ', element.choices);
          if (element.choices.length === 0) element.choices = ['']
          delete element.isNewItem
          delete element.isInterAction
          filteredArr.push(element)
        }
      }
    }
  }

  return filteredArr;
}

watch(customerInputs.value, () => {
  setValueCustomerInputToStore()
})

onMounted(() => {
  resetSettingStore()
  if (onEdit) setValueCustomerInputToStore();
})

function resetSettingStore() {
  settingArr.value = [];
  storeAddProduct.SET_PRODUCT_SETTING([])
  storeProductOnEdit.SET_PRODUCT_SETTING([])
}

function validateProductSetting() {
  // Check if any condition fails
  if (settingArr.value.length > 0) {

    const isCustomerInputEmpty = settingArr.value.map(item => item.label).includes('')
    const isCustomerInputErr = validateCustomerInputField(settingArr.value)

    if (isCustomerInputEmpty || isCustomerInputErr) {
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

function validateCustomerInputField(settingArr: any) {

  for (const element of settingArr) {
    if (element.type === "text") {
      if (element.isLimit && (element.limit <= 0 || element.limit === null)) return true
    }

    if (element.type == "number") {
      if (element.min === 0 && element.max === 0) return true
      if (element.min !== null && element.max !== null) {
        if (element.min >= element.max) {
          return true
        }
      }
    }

    if (element.type === "date") {
      if (element.amount === 0 && element.amount !== null) {
        return true
      }
    }

    // if (element.type == "singleChoice") {
    //   const isHaveEmpty = element.choices.includes('')
    //   if (isHaveEmpty) return true
    // }

    // if (element.type == "multiChoice") {
    //   const isHaveEmpty = element.choices.includes('')
    //   if (isHaveEmpty) return true
    // }

  }

  return false
}

defineExpose({
  validateProductSetting,
  confirmDeleteCustomerInput
})

</script>


<style scoped>
@import '../../assets/input.css';

.custom-input-select {
  width: 445px;
  height: var(--space-40x, 40px);
  padding: 8px var(--space-16x, 16px);
  font-size: 24px;

  display: flex;
  justify-content: space-between;
  align-items: center;

  border-radius: var(--radius-rounded-8px, 8px);
  border: 1px solid var(--color-stroke-default, #E5E7EB);
  background: var(--color-bg-default, #FFF);
}

.ul-input-setlect {
  margin-top: 4px;
  width: 100%;
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  flex: 1 0 0;
  padding: 0;

  border-radius: var(--radius-rounded-8px, 8px);
  border: 1px solid var(--color-stroke-default, #E5E7EB);
  background: var(--color-bg-default, #FFF);

  position: absolute;
  z-index: 9;

  color: var(--color-text-default, #1F2937);
  font-family: "DB HeaventRounded";
  font-size: 24px;
  font-style: normal;
  font-weight: 400;
  line-height: 100%;
}

.li-input-setlect {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 8px;

  height: var(--space-48x, 48px);
  padding: 10px var(--space-16x, 16px);

  flex: 1 0 0;
  width: 100%;
}

.li-input-setlect:hover {
  border-radius: var(--radius-rounded-8px, 8px);
  color: var(--color-text-inverse, #FFF) !important;
  background: var(--color-brand-secondary-6, #EC5E2A);
}

.text-input-custom {
  padding: 8px;
  border-radius: 8px;
  border: 1px solid #e5e7eb;
  background: #fff;
  font-size: 16px;
  color: #1f2937;
  outline: none;
  height: 40px;
  width: 295px;
  text-align: right;
}

.text-input-custom-err-msg {
  position: absolute;
  top: 40px;
  left: 0px;
}

.text-input-custom-date {
  padding: 8px;
  border-radius: 8px;
  border: 1px solid #e5e7eb;
  background: #fff;
  font-size: 16px;
  color: #1f2937;
  outline: none;
  height: 40px;
  width: 180px;
  text-align: right;
}

.setting-container {
  display: flex;
  width: 100%;
  padding: var(--space-24x, 24px) var(--space-32x, 32px);
  flex-direction: column;
  align-items: flex-start;
  border-radius: var(--radius-rounded-8px, 8px);
  border: 1px solid var(--color-stroke-default, #E5E7EB);
  background: var(--color-bg-default, #FFF);
}

.setting-container input[type="radio"] {
  width: 20px;
}

.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.25s;
}

.fade-enter-from,
.fade-leave-to {
  opacity: 0;
}

.setting-divider {
  border-radius: var(--Measurement-0, 0px);
  background: var(--color-stroke-divider, #e5e7eb);
  width: 915px;
  height: var(--Measurement-0, 1px);
  margin-top: 16px;
  margin-bottom: 24px;
}

ul.no-bullets {
  list-style-type: none;
  padding: 0;
  margin: 0;
}

li {
  float: left;
  margin-right: 40px;
  display: flex;
}

.customer-input-number {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.customer-input-number>div {
  display: grid;
  grid-template-columns: 25px 200px 1fr;
  align-items: center;
  min-height: 40px;
  max-width: 445px;
}

.text-input-custom-number {
  border-radius: 8px;
  border: 1px solid #e5e7eb;
  background: #fff;
  font-size: 16px;

  color: #1f2937;
  outline: none;
  width: 100%;
  text-align: right;
  display: flex;
  height: var(--space-40x, 40px);
  padding: 8px 8px 8px var(--space-16x, 16px);
  align-items: flex-start;
  gap: 8px;
  flex: 1 0 0;
}

.single-choice-container,
.multi-choice-container {
  display: flex;
  gap: 4px;
  max-width: 445px;
}

.button-add-choice {
  display: flex;
  justify-content: center;
  align-items: center;
  padding: 8px 16px;
  gap: 8px;

  border-radius: var(--radius-rounded-8px, 8px);
  border: 1px solid var(--color-button-default, #32A9FF);
  background: var(--color-bg-default, #FFF);

  color: var(--color-text-brand, #32A9FF);
  text-align: center;
  font-family: "DB HeaventRounded";
  font-size: 20px;
  font-style: normal;
  font-weight: 400;
  line-height: 100%;
}

.custom-inputfield-container {
  width: 400px;
  position: relative;
}

.inputfield-error-msg {
  position: absolute;
  top: 45px;
  left: 0;
  width: 100%;
}

.icon-clear-customer-input {
  position: absolute;
  top: 8px;
  right: 8px;
  cursor: pointer;
}
</style>