<template>
  <div class="setting-container">
    <!-- Setting -->
    <div>
      <ssk-text size="lg" color="black.900" fontWeight="bold">ตั้งค่าสินค้า</ssk-text>
    </div>
    <div class="divider"></div>

    <!-- Customer Inputs -->
    <div class="setting-container">
      <div style="width: 100%;display: flex; justify-content: space-between; align-items: center;">
        <div style="display: flex;">
          <ssk-text size="md" color="black.900" fontWeight="medium">ข้อมูลที่ต้องการจากลูกค้า</ssk-text> &nbsp;
          <ssk-icon name="outline-information-circle" color="#6B7280"></ssk-icon>
        </div>
        <ssk-icon :name="expandCustomerInput ? 'outline-chevron-up' : 'outline-chevron-down'" color="#6B7280"
          @click=" expandCustomerInput = !expandCustomerInput"></ssk-icon>
      </div>
      <Transition name="fade" mode="out-in">
        <div v-show="expandCustomerInput">
          <div class="setting-divider"></div>
          <div class="customer-Input-container" style="width: 100%;">
            <div class="mb-24" v-for="(c, i) in customerInputs" :key="i">
              <div class="label-customer-input">
                <span>คำถาม / หัวข้อที่ {{ i + 1 }} </span>
                <span style="color: #E11D48;"> *</span>
              </div>
              <div class="customer-input-content">
                <div class="flex-between label-customer-input">
                  <div class="custom-inputfield-container">
                    <input class="text-input customer-input-label" type="text" v-model="customerInputs[i].input.value"
                      @input="onInputLabel(i)" @blur="onBlurLabel(i)" placeholder="ระบุ คำถาม/หัวข้อ"
                      :style="styleErrInputSetting(customerInputs[i].input.isErr)" />
                    <ssk-text class="inputfield-error-msg" color="red" v-if="customerInputs[i].input.isErr" size="xs">
                      กรุณาระบุ คำถาม/หัวข้อ</ssk-text>
                    <ssk-icon class="icon-clear-customer-input" name="outline-x-circle" color="#6B7280"
                      v-if="customerInputs[i].input.value.length > 0" @click="clearCustomerInputField(i)"></ssk-icon>
                    <p class="inputfield-count">
                      ({{ customerInputs[i].input.value.length }}/{{ limitCustomerInput.inputLabel }})</p>
                  </div>
                  <div class="ml-16 flex-between" style="width: 500px;">
                    <div style="position: relative;">
                      <div @click="onFocusSelectSetting(i)" class="custom-input-select">
                        <span :style="{ color: customerInputs[i].showSettingSelect ? '#9CA3AF' : '#1F2937' }">
                          {{ getTextSelect(customerInputs[i].select) }}</span>
                        <ssk-icon
                          :name="customerInputs[i].showSettingSelect ? 'outline-chevron-up' : 'outline-chevron-down'"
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
                <div class="mt-16 flex-between customer-input-Setting">
                  <div style="width: 400px;">
                  </div>

                  <!-- Customer Input Text -->
                  <div style="width: 500px;" v-if="customerInputs[i].select === 'text'">
                    <div
                      style="display: grid; align-items: center; grid-template-columns: 25px 200px 1fr; min-height: 40px; max-width: 445px;">
                      <input class="input-checkbox" type="checkbox" name="custom-text-max"
                        v-model="customerInputs[i].text.isLimit" @click="setStatusHasInteractionSetting" />
                      <ssk-text style="margin-top: 4px;" size="md" color="black.900"
                        fontWeight="thin">จำกัดตัวอักษร</ssk-text>
                      <div style="position: relative; height: 40px;">
                        <input class="text-input-custom" v-model="customerInputs[i].text.limitCharecter" placeholder="1"
                          style="width: 100%;" v-if="customerInputs[i].text.isLimit" @input="onInputSettingText(i)"
                          @blur="onInputSettingText(i)" :style="styleErrInputSetting(customerInputs[i].text.isErr)">
                        <ssk-text color="red" v-if="customerInputs[i].text.isErr && customerInputs[i].text.isLimit"
                          size="xs">{{
                            customerInputs[i].text.errMsg }}</ssk-text>
                      </div>
                    </div>
                    <div class="mt-8"
                      style="display: grid; align-items: center; grid-template-columns: 25px 200px; min-height: 40px;">
                      <input class="input-checkbox" type="checkbox" name="custom-text-required"
                        @click="setStatusHasInteractionSetting" v-model="customerInputs[i].text.isRequire" />
                      <ssk-text size="md" color="black.900" fontWeight="thin">คำถาม/หัวข้อ ที่ต้องกรอก</ssk-text>
                    </div>
                  </div>

                  <!-- Customer Input Email -->
                  <div style="width: 500px;" v-if="customerInputs[i].select === 'email'">
                    <div
                      style="display: grid; align-items: center; grid-template-columns: 25px 200px; min-height: 40px;">
                      <input class="input-checkbox" type="checkbox" name="custom-text-required"
                        v-model="customerInputs[i].email.isRequire" @click="setStatusHasInteractionSetting" />
                      <ssk-text size="md" color="black.900" fontWeight="thin">คำถาม/หัวข้อ ที่ต้องกรอก</ssk-text>
                    </div>
                  </div>

                  <!-- Customer Input Mobile -->
                  <div style="width: 500px;" v-if="customerInputs[i].select === 'mobile'">
                    <div
                      style="display: grid; align-items: center; grid-template-columns: 25px 200px; min-height: 40px;">
                      <input class="input-checkbox" type="checkbox" name="custom-text-required"
                        v-model="customerInputs[i].mobile.isRequire" @click="setStatusHasInteractionSetting" />
                      <ssk-text size="md" color="black.900" fontWeight="thin">คำถาม/หัวข้อ ที่ต้องกรอก</ssk-text>
                    </div>
                  </div>

                  <!-- Customer Input Number -->
                  <div style="width: 500px;" v-if="customerInputs[i].select === 'number'" class="customer-input-number">
                    <div>
                      <input class="input-checkbox" type="checkbox" name="custom-number-2digits"
                        v-model="customerInputs[i].number.isDecimal" @change="onSelectIsDecimal(i)" />
                      <ssk-text size="md" color="black.900" fontWeight="thin">ทศนิยม 2 หลัก</ssk-text>
                    </div>
                    <div>
                      <input class="input-checkbox" type="checkbox" name="custom-number-min"
                        v-model="customerInputs[i].number.isMin" @change="onSelectMinOrMaxValue(i, 'minValue')" />
                      <ssk-text size="md" color="black.900" fontWeight="thin">กำหนดค่าตัวเลขต่ำสุด</ssk-text>
                      <div style="width: 100%;">
                        <input type="text" class="text-input-custom-number" v-if="customerInputs[i].number.isMin"
                          v-model="customerInputs[i].number.minValue"
                          :placeholder="customerInputs[i].number.isDecimal ? 'ค่า 0.01-999,999,999.99' : 'ค่า 1-999,999,999'"
                          @click="() => customerInputs[i].number.isEditing = true"
                          @input="onInputSettingNumber(i, 'minValue')" @blur="onBlurSettingNumber(i, 'minValue')"
                          :style="styleErrInputSetting(customerInputs[i].number.errMin)">
                        <ssk-text color="red" v-if="customerInputs[i].number.errMin && customerInputs[i].number.isMin"
                          size="xs">
                          {{ errorMessageNumber[customerInputs[i].number.errMinMsg] }}</ssk-text>
                      </div>
                    </div>
                    <div>
                      <input class=" input-checkbox" type="checkbox" name="custom-number-max"
                        v-model="customerInputs[i].number.isMax" @change="onSelectMinOrMaxValue(i, 'maxValue')" />
                      <ssk-text size="md" color="black.900" fontWeight="thin">กำหนดค่าตัวเลขสูงสุด</ssk-text>
                      <div style="width: 100%;">
                        <input type="text" class="text-input-custom-number" v-if="customerInputs[i].number.isMax"
                          v-model="customerInputs[i].number.maxValue"
                          :placeholder="customerInputs[i].number.isDecimal ? 'ค่า 0.01-999,999,999.99' : 'ค่า 1-999,999,999'"
                          @click="() => customerInputs[i].number.isEditing = true"
                          @input="onInputSettingNumber(i, 'maxValue')" @blur="onBlurSettingNumber(i, 'maxValue')"
                          :style="styleErrInputSetting(customerInputs[i].number.errMax)">
                        <ssk-text color="red" v-if="customerInputs[i].number.errMax && customerInputs[i].number.isMax"
                          size="xs">
                          {{ errorMessageNumber[customerInputs[i].number.errMaxMsg] }}</ssk-text>
                      </div>
                    </div>
                    <div>
                      <input class="input-checkbox-1" type="checkbox" name="custom-text-required"
                        v-model="customerInputs[i].number.isRequire" @click="setStatusHasInteractionSetting" />
                      <ssk-text size="md" color="black.900" fontWeight="thin">คำถาม/หัวข้อ ที่ต้องกรอก</ssk-text>
                    </div>
                  </div>

                  <!-- Customer Input Date -->
                  <div style="width: 500px;" v-if="customerInputs[i].select === 'date'">
                    <div
                      style="display: grid; align-items: center; grid-template-columns: 25px 1fr 230px; min-height: 40px;">
                      <input class="input-checkbox" type="checkbox" name="custom-date"
                        v-model="customerInputs[i].date.isDate" @click="setStatusHasInteractionSetting" />
                      <ssk-text style="margin-top: 4px;" size="md" color="black.900"
                        fontWeight="thin">กำหนดวันที่เร็วที่สุดที่สามารถเลือกได้</ssk-text>
                      <div v-if="customerInputs[i].date.isDate" style="display: flex; align-items: center;">
                        <div style="position: relative; margin-left: 20px; margin-right: 10px;">
                          <input class="text-input-custom-date" v-model="customerInputs[i].date.amount"
                            placeholder="ค่า 1-3650" :style="styleErrInputSetting(customerInputs[i].date.isErr)"
                            @input="onInputSettingDate(i)" @blur="onBlurSettingDate(i)">
                          <ssk-text color="red" v-if="customerInputs[i].date.isErr && customerInputs[i].date.isDate"
                            size="xs" style="position: absolute; top: 40px; left: 0;">{{ customerInputs[i].date.errMsg
                            }}</ssk-text>
                        </div>
                        <ssk-text style="margin-top: 4px;" size="md" color="black.900" fontWeight="thin">วัน</ssk-text>
                      </div>
                    </div>
                    <div class="mt-8"
                      style="display: grid; align-items: center; grid-template-columns: 25px 200px; min-height: 40px;">
                      <input class="input-checkbox" type="checkbox" name="custom-text-required"
                        v-model="customerInputs[i].date.isRequire" @click="setStatusHasInteractionSetting" />
                      <ssk-text size="md" color="black.900" fontWeight="thin">คำถาม/หัวข้อ ที่ต้องกรอก</ssk-text>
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
                          @input="handleInputSingleOrMulti(i, choiceIndex, 'singleChoice')"
                          @blur="handleInputSingleOrMulti(i, choiceIndex, 'singleChoice')">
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
                      เพิ่มตัวเลือก {{ customerInputs[i].singleChoice.choices.length + 1 }}/10
                    </button>
                    <div class="mt-8"
                      style="display: grid; align-items: center; grid-template-columns: 25px 200px; min-height: 40px;">
                      <input class="input-checkbox" type="checkbox" name="custom-text-required"
                        v-model="customerInputs[i].singleChoice.isRequire" @click="setStatusHasInteractionSetting" />
                      <ssk-text size="md" color="black.900" fontWeight="thin">คำถาม/หัวข้อ ที่ต้องกรอก</ssk-text>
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
                          @input="handleInputSingleOrMulti(i, choiceIndex, 'multiChoice')"
                          @blur="handleInputSingleOrMulti(i, choiceIndex, 'multiChoice')">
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
                      เพิ่มตัวเลือก {{ customerInputs[i].multiChoice.choices.length + 1 }}/10
                    </button>
                    <div class="mt-8"
                      style="display: grid; align-items: center; grid-template-columns: 25px 200px; min-height: 40px;">
                      <input class="input-checkbox" type="checkbox" name="custom-text-required"
                        v-model="customerInputs[i].multiChoice.isRequire" @click="setStatusHasInteractionSetting" />
                      <ssk-text size="md" color="black.900" fontWeight="thin">คำถาม/หัวข้อ ที่ต้องกรอก</ssk-text>
                    </div>
                  </div>

                </div>
              </div>

            </div>
            <div class="width-100">
              <button class="button-add" @click="addCustomerInput">
                <ssk-icon name="solid-plus-small" themeColor="scondary"></ssk-icon>
                เพิ่ม คำถาม / หัวข้อ</button>
            </div>
          </div>
        </div>

      </Transition>
    </div>
  </div>

  <DeleteModal id="modal-delete-setting" @close="closeModalDelete">
    <template #modal-body-content-bottom>
      <p class="modal-text-body-content-bottom-title">
        <span style="font-weight: 500;">ลบข้อมูลที่ต้องการจากลูกค้า</span>
      </p>
      <p class="modal-text-body-content-bottom">
        ลบ <span style="font-weight: 500;">{{ deleteCustomerInputName }}</span> ใช่หรือไม่
      </p>
    </template>
    <template #first-button>
      <div class="modal-button">
        <ssk-button class="cancel-button-stay" variant="outline" Width="full" themeColor="gray" Size="md"
          fontWeight="medium" @click="closeModalDelete">
          ยกเลิก
        </ssk-button>
      </div>
    </template>

    <template #second-button>
      <div class="modal-button">
        <ssk-button class="cancel-button" variant="solid" Width="full" themeColor="error" Size="md" fontWeight="medium"
          @click="confirmDeleteCustomerInput(deleteCustomerInputIndex)">
          ลบ
        </ssk-button>
      </div>
    </template>
  </DeleteModal>
</template>

<script setup lang="ts">
import { onMounted, ref, watch } from 'vue'

import DeleteModal from '@/components/modals/DeleteModal.vue'

import { useAddProduct } from "@/stores/AddProduct/AddProductModule"
import { useEditProduct } from "@/stores/EditProduct/EditProductModule"
import { useIframe } from "@/stores/Iframe/Iframe"

import type {
  BodySettingDate,
  BodySettingEmail,
  BodySettingMobile,
  BodySettingNumber,
  BodySettingText,
  SettingItems,
  settingSelectOption,
  typeSelect,
  BodySettingSingleChoice,
  BodySettingMultiChoice,
  errorMsgSettingNumber
} from "@/entity/Type/Product/SettingItems"

import { validateEvent } from "@/utils/IFrameEvent/dataEventPayloadValidation";
import { sentEventToParentBrowser } from '@/entity/event/publisher'
import { defaultCustomInput } from '@/utils/defaultValue';

const { productPhysical, productSettingProp, onEdit } = defineProps(['productPhysical', 'productSettingProp', 'onEdit']);
const WHITE_LIST_URL = import.meta.env.VITE_APP_WHITE_LIST_URL
const whiteListArray = WHITE_LIST_URL.split(',');
const storeAddProduct = useAddProduct();
const storeProductOnEdit = useEditProduct();
const storeIframe = useIframe()

let expandCustomerInput = ref(true)
const isInteractSetting = ref(false)
const deleteCustomerInputName = ref("");
const deleteCustomerInputIndex = ref(0);

const limitCustomerInput = {
  inputLabel: 150,
  textMinimum: 1,
  textMaximum: 250,
  numberMinimum: 0,
  numberIntgerMaximum: 999999999,
  numberDecimalMaximum: 999999999.99,
  dateMinimum: 1,
  dateMaximum: 3650,
  choiceMaximum: 50,
}

const EMPTY_NUMBER = "EMPTY_NUMBER"
const BELOW_MIN_INT = "BELOW_MIN_INT"
const BELOW_MIN_FLOAT = "BELOW_MIN_FLOAT"
const OVER_MAX_INT = "OVER_MAX_INT"
const OVER_MAX_FLOAT = "OVER_MAX_FLOAT"
const MIN_OVER_MAX = "MIN_OVER_MAX"
const MAX_LOWER_MIN = "MAX_LOWER_MIN"

const errorMessageNumber: { [key in errorMsgSettingNumber]: string } = {
  "": "",
  EMPTY_NUMBER: "กรุณากรอกตัวเลข",
  BELOW_MIN_INT: "กรุณากรอกค่ามากกว่า 0",
  BELOW_MIN_FLOAT: "กรุณากรอกค่ามากกว่า 0.00",
  OVER_MAX_INT: "กรุณากรอกค่าไม่เกิน 999,999,999",
  OVER_MAX_FLOAT: "กรุณากรอกค่าไม่เกิน 999,999,999.99",
  MIN_OVER_MAX: "กรุณากรอกค่าน้อยกว่าตัวเลขสูงสุด",
  MAX_LOWER_MIN: "กรุณากรอกค่ามากกว่าตัวเลขต่ำสุด"
};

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
  return JSON.parse(JSON.stringify(defaultCustomInput))
}

const customerInputs = ref<SettingItems[]>(onEdit ? productSettingProp : []);

function addCustomerInput() {
  setStatusHasInteractionSetting()
  customerInputs.value.push(getDefaultCustomInput())
}

function closeModalDelete() {
  deleteCustomerInputName.value = "";
  deleteCustomerInputIndex.value = 0;

  const modalDelete1 = document.getElementById("modal-delete-setting")
  modalDelete1?.removeAttribute("show")
}

function hadleDeleteCustomerInput(index: number) {
  const isHaveValue = hasValueInField(customerInputs.value[index])
  isHaveValue ? openModalDeleteCustomerInput(index) : confirmDeleteCustomerInput(index);
}

function openModalDeleteCustomerInput(index: number) {
  const name = customerInputs.value[index].input.value
  const otherPlatform = storeIframe.appName

  if (otherPlatform) {
    openModalOtherPlatform(index, name)
    return
  }

  setDeleteCustomerInputIndex(index)
  setDeleteCustomerInputName(index, name)
  openModalPIS()
}

function setDeleteCustomerInputIndex(index: number) {
  deleteCustomerInputIndex.value = index;
}

function setDeleteCustomerInputName(index: number, name: string) {
  deleteCustomerInputName.value = name === "" ? `คำถาม / หัวข้อที่ ${index + 1}` : name;
}

function openModalPIS() {
  const modalDelete1 = document.getElementById("modal-delete-setting")
  const isShow = modalDelete1?.hasAttribute('show')
  if (modalDelete1 && !isShow) modalDelete1?.setAttribute('show', '')
}

function openModalOtherPlatform(id: number, name: string) {
  const topic = 'pis.product.setting';
  const sender = 'pis.product';
  const payload = {
    "modal": {
      "message": "คุณต้องการลบ Setting นี้ ใช่หรือไม่",
      "icon": {
        "name": "warning",
        "color": "ssk-color-red"
      },
      "data": { id, name }
    }
  }

  sentEventToParentBrowser(topic, sender, payload);
}

window.addEventListener('message', (event) => {
  const isValidEvent = validateEvent(event, whiteListArray)

  if (isValidEvent) {
    const data = JSON.parse(event.data);
    if (data.topic === "sellercenter.product.setting.reply") {
      confirmDeleteCustomerInput(data.payload.data.id)
    }
  }
});

function confirmDeleteCustomerInput(index: number) {
  customerInputs.value.splice(index, 1)
  setStatusHasInteractionSetting()
  closeModalDelete()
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


function styleErrInputSetting(isErr: boolean) {
  return { borderColor: isErr ? '#E11D48' : "" }
}

// Select Type customer Input
function getTextSelect(selectField: string) {
  return defaultOptionSelect.filter((ele) => ele.select === selectField)[0].text
}

function highlightTextSelcted(customIndex: number, obj: settingSelectOption) {
  return { color: customerInputs.value[customIndex].select === obj.select ? '#32A9FF' : '' }
}

function onFocusSelectSetting(customIndex: number) {
  customerInputs.value[customIndex].showSettingSelect = !customerInputs.value[customIndex].showSettingSelect
}

function onClickSelectSetting(index: number, newSelect: typeSelect) {
  setStatusHasInteractionSetting()

  const element = customerInputs.value[index]
  const oldTypeSelected = element.select

  resetCustomerInput(index, oldTypeSelected)
  element.select = newSelect;
  element.showSettingSelect = false;
}

function resetCustomerInput(index: number, oldTypeSelected: typeSelect) {
  const element = customerInputs.value[index]
  const defaultValue = getDefaultCustomInput()

  element.input.value = "";
  element.input.isErr = false;

  // reset require on old selected
  element[oldTypeSelected].isRequire = false;

  // reset setting on old selected
  switch (element.select) {
    case "text":
      element.text.isLimit = defaultValue.text.isLimit
      element.text.limitCharecter = defaultValue.text.limitCharecter;
      element.text.isErr = defaultValue.text.isErr;
      break
    case "number":
      element.number.isDecimal = defaultValue.number.isDecimal
      element.number.isMin = defaultValue.number.isMin;
      element.number.isMax = defaultValue.number.isMax;
      element.number.errMin = defaultValue.number.errMin;
      element.number.errMax = defaultValue.number.errMax;
      element.number.minValue = defaultValue.number.minValue;
      element.number.maxValue = defaultValue.number.maxValue;
      element.number.errMinMsg = defaultValue.number.errMinMsg;
      element.number.errMaxMsg = defaultValue.number.errMaxMsg;
      break
    case "date":
      element.date.isDate = defaultValue.date.isDate;
      element.date.isErr = defaultValue.date.isErr;
      element.date.amount = defaultValue.date.amount;
      break
    case "singleChoice":
      element.singleChoice.choices = defaultValue.singleChoice.choices;
      break
    case "multiChoice":
      element.multiChoice.choices = defaultValue.multiChoice.choices;
      break
  }
}

function clearCustomerInputField(index: number) {
  setStatusHasInteractionSetting()
  const inputElement = customerInputs.value[index].input;
  inputElement.isErr = true
  customerInputs.value[index].input.value = ""
}

// Input Label
function onInputLabel(index: number) {
  setStatusHasInteractionSetting()

  const inputElement = customerInputs.value[index].input;
  const limitLabelInput = limitCustomerInput.inputLabel

  if (inputElement.value.length >= limitLabelInput) {
    inputElement.value = inputElement.value.slice(0, limitLabelInput)
  }

  const isEmpty = inputElement.value.length === 0;

  isEmpty ?
    inputElement.isErr = true
    : inputElement.isErr = false
}

function onBlurLabel(index: number) {
  const inputElement = customerInputs.value[index].input;
  const isEmpty = inputElement.value.length === 0;

  isEmpty ?
    inputElement.isErr = true
    : inputElement.isErr = false
}

// onInput, onBlur customerinput TEXT
function onInputSettingText(index: number) {
  setStatusHasInteractionSetting()

  const elementText = customerInputs.value[index].text;
  const isLimit = elementText.isLimit;
  const limitCharecter = elementText.limitCharecter;

  const errMsgLowerThanZero = "กรุณากรอกค่ามากกว่า 1"
  const errMsgOverLimitText = `กรุณากรอกค่าไม่เกิน ${limitCustomerInput.textMaximum}`


  if (limitCharecter) {
    const limitNumber = parseInt(limitCharecter?.toString().replace(/\D/g, ''));
    elementText.limitCharecter = limitNumber ? limitNumber : null;
  }

  if (!isLimit) return

  if (limitCharecter === null) {
    elementText.isErr = true;
    elementText.errMsg = errMsgLowerThanZero
    return
  }

  if (limitCharecter >= limitCustomerInput.textMinimum) {
    elementText.isErr = false;
    elementText.errMsg = ""
  }

  if (limitCharecter <= 0) {
    elementText.isErr = true;
    elementText.errMsg = errMsgLowerThanZero
  }

  if (limitCharecter > limitCustomerInput.textMaximum) {
    elementText.isErr = true;
    elementText.errMsg = errMsgOverLimitText
  }
}


// onInput, onBlur customerinput NUMBER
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
  const elementNumber = customerInputs.value[index].number;
  const { isDecimal, errMin, errMinMsg, errMax, errMaxMsg } = elementNumber;

  const minValue = elementNumber.minValue ? parseFloat(elementNumber.minValue) : null;
  const maxValue = elementNumber.maxValue ? parseFloat(elementNumber.maxValue) : null;

  const maximum = isDecimal ? limitCustomerInput.numberDecimalMaximum : limitCustomerInput.numberIntgerMaximum;
  const minimum = limitCustomerInput.numberMinimum;

  const overMaxMsg = isDecimal ? OVER_MAX_FLOAT : OVER_MAX_INT;
  const belowMinMsg = isDecimal ? BELOW_MIN_FLOAT : BELOW_MIN_INT;
  const emptyValue = EMPTY_NUMBER;

  const typeOnMin = key === "minValue"
  const typeOnMax = key === "maxValue"

  const value = key === 'minValue' ? minValue : maxValue;
  const oppositeValue = key === 'minValue' ? maxValue : minValue;
  const oppositeKey = key === 'minValue' ? "maxValue" : "minValue";
  const oppositeErrorType = key === 'minValue' ? MAX_LOWER_MIN : MIN_OVER_MAX;
  const currentError = key === 'minValue' ? errMax : errMin;
  const currentErrorMsg = key === 'minValue' ? errMaxMsg : errMinMsg;

  if (value === null) {
    setErrorNumber(index, key, emptyValue);
    return;
  }

  if (value <= minimum) {
    if (oppositeValue !== null && oppositeValue > minimum) {
      removeErrorNumber(index, oppositeKey);
    }

    setErrorNumber(index, key, belowMinMsg);
    return;
  }

  if (value > maximum) {
    setErrorNumber(index, key, overMaxMsg);
    return;
  }

  if (oppositeValue !== null) {
    if (typeOnMin && value >= oppositeValue) {
      setErrorNumber(index, key, MIN_OVER_MAX);
      return;
    }


    if (typeOnMax && value <= oppositeValue) {
      setErrorNumber(index, key, MAX_LOWER_MIN);
      return;
    }


    if (currentError && currentErrorMsg === oppositeErrorType) {
      removeBothErrorNumber(index);
      return;
    }
  }

  removeErrorNumber(index, key);
}


function setErrorNumber(index: number, key: "minValue" | "maxValue", message: errorMsgSettingNumber) {
  const elementNumber = customerInputs.value[index].number;
  const errorOnKey = key === "minValue" ? "errMin" : "errMax"
  const errorOnMessage = key === "minValue" ? "errMinMsg" : "errMaxMsg"

  elementNumber[errorOnKey] = true
  elementNumber[errorOnMessage] = message
}

function removeErrorNumber(index: number, key: "minValue" | "maxValue") {
  const elementNumber = customerInputs.value[index].number;
  const errorOnKey = key === "minValue" ? "errMin" : "errMax"
  const errorOnMessage = key === "minValue" ? "errMinMsg" : "errMaxMsg"

  elementNumber[errorOnKey] = false
  elementNumber[errorOnMessage] = ''
}

function removeBothErrorNumber(index: number) {
  const elementNumber = customerInputs.value[index].number;
  elementNumber.errMin = false
  elementNumber.errMax = false
  elementNumber.errMinMsg = ''
  elementNumber.errMaxMsg = ''
}

function onInputSettingNumber(index: number, key: "minValue" | "maxValue") {
  setStatusHasInteractionSetting()

  const elementNumber = customerInputs.value[index].number;
  const inputValue = elementNumber[key];
  const isDecimal = elementNumber.isDecimal;

  const formattedValue = isDecimal ? convertToDecimal(inputValue, elementNumber.isEditing) : convertToInteger(inputValue);
  customerInputs.value[index].number[key] = formattedValue;
  elementNumber.isEditing = true;

  validateInputNumber(key, index);
}

function validateOnBlurNumber(key: "minValue" | "maxValue", index: number) {
  const elementNumber = customerInputs.value[index].number;
  const selectOnMin = key === 'minValue'
  const selectOnMax = key === 'maxValue'

  if (selectOnMin && elementNumber.minValue === "") {
    setErrorNumber(index, "minValue", EMPTY_NUMBER)
  }

  if (selectOnMax && elementNumber.maxValue === "") {
    setErrorNumber(index, "maxValue", EMPTY_NUMBER)
  }
}

function onBlurSettingNumber(index: number, key: "minValue" | "maxValue") {
  const elementNumber = customerInputs.value[index].number;
  elementNumber.isEditing = false;

  const inputValue = elementNumber[key]
  const settingItem = customerInputs.value[index]
  formatSettingNumber(elementNumber.isDecimal, inputValue, settingItem, key)
  validateOnBlurNumber(key, index);
}

function onSelectIsDecimal(index: number) {
  setStatusHasInteractionSetting()
  validateSelectIsDecimal(index)
}

function onSelectMinOrMaxValue(index: number, key: "minValue" | "maxValue") {
  setStatusHasInteractionSetting()

  const elementNumber = customerInputs.value[index].number;
  const uncheck = key === "minValue" ? !elementNumber.isMin : !elementNumber.isMax
  const isErr = key === "minValue" ? elementNumber.errMax : elementNumber.errMin
  const errMsg = key === "minValue" ? elementNumber.errMaxMsg : elementNumber.errMinMsg

  if (uncheck) {
    if ((isErr && errMsg === MIN_OVER_MAX) ||
      (isErr && errMsg === MAX_LOWER_MIN)) {
      removeBothErrorNumber(index)
    }
  }
}

function validateSelectIsDecimal(index: number) {
  const elementNumber = customerInputs.value[index].number

  const minValue = elementNumber.minValue ? parseFloat(elementNumber.minValue) : null;
  const maxValue = elementNumber.maxValue ? parseFloat(elementNumber.maxValue) : null;
  const minimum = limitCustomerInput.numberMinimum

  if (elementNumber.isDecimal) return

  // For both input value are equal
  if (((minValue && minValue > 0) && (maxValue && maxValue > 0))
    && (minValue >= maxValue)) {

    if (elementNumber.errMinMsg === MIN_OVER_MAX) return
    if (elementNumber.errMaxMsg === OVER_MAX_FLOAT) return

    elementNumber.errMax = true
    elementNumber.errMaxMsg = MAX_LOWER_MIN
    return

  }

  // For each input is zero
  if (minValue !== null && minValue <= minimum) {
    elementNumber.errMin = true
    elementNumber.errMinMsg = BELOW_MIN_INT
  }

  if (maxValue !== null && maxValue <= minimum) {
    elementNumber.errMax = true
    elementNumber.errMaxMsg = BELOW_MIN_INT
  }
}

// onInput, onBlur customerinput DATE
function onInputSettingDate(index: number) {
  setStatusHasInteractionSetting()

  const elementDate = customerInputs.value[index].date;
  const { isDate } = elementDate

  if (elementDate.amount) {
    const dateNumber = parseInt(elementDate.amount?.toString().replace(/\D/g, ''));
    elementDate.amount = dateNumber ? dateNumber : null;
  }

  const isNull = elementDate.amount === null;
  const isLowerThanLimit = elementDate.amount && elementDate.amount < limitCustomerInput.dateMinimum
  const isOverThanLimit = elementDate.amount && elementDate.amount > limitCustomerInput.dateMaximum
  const isAmountEmpty = elementDate.amount?.toString().length === 0

  if (isDate && (!isNull || !isLowerThanLimit || !isOverThanLimit || !isAmountEmpty)) {
    elementDate.isErr = false
    elementDate.errMsg = ""
  }

  if (isDate && isLowerThanLimit) {
    elementDate.isErr = true
    elementDate.errMsg = "กรุณากรอกค่ามากกว่า 0"
  }

  if (isDate && isOverThanLimit) {
    elementDate.isErr = true
    elementDate.errMsg = "กรุณากรอกค่าไม่เกิน 3,650"
  }

  if (isDate && isAmountEmpty) {
    elementDate.isErr = true
    elementDate.errMsg = "กรุณากรอกค่าวันที่"
  }
}

function onBlurSettingDate(index: number) {
  const elementDate = customerInputs.value[index].date;
  const { isDate, amount } = elementDate
  const isNull = amount === null;
  const isAmountEmpty = amount?.toString().length === 0
  const isLowerThanLimit = !isNull && amount < limitCustomerInput.dateMinimum
  const isOverThanLimit = !isNull && amount > limitCustomerInput.dateMaximum

  if (isDate && (!isNull || !isLowerThanLimit || !isOverThanLimit || !isAmountEmpty)) {
    elementDate.isErr = false
    elementDate.errMsg = ""
  }

  if (isDate && isLowerThanLimit) {
    elementDate.isErr = true
    elementDate.errMsg = "กรุณากรอกค่ามากกว่า 0"
  }

  if (isDate && isOverThanLimit) {
    elementDate.isErr = true
    elementDate.errMsg = "กรุณากรอกค่าไม่เกิน 3,650"
  }

  if (isDate && (isAmountEmpty || isNull)) {
    elementDate.isErr = true
    elementDate.errMsg = "กรุณากรอกค่าวันที่"
  }
}

// onInput, onBlur customerinput Single or Multi
function addChoiceSingleOrMulti(customerIndex: number, type: "singleChoice" | "multiChoice") {
  const countChoice = customerInputs.value[customerIndex][type].choices.length
  if (countChoice < 10) {
    setStatusHasInteractionSetting()
    customerInputs.value[customerIndex][type].choices.push({ text: "", isErr: false })
  }
}

function deleteChoiceSingleOrMulti(customerIndex: number, index: number, type: "singleChoice" | "multiChoice") {
  if (index != 0) {
    setStatusHasInteractionSetting()
    customerInputs.value[customerIndex][type].choices.splice(index, 1)
  }
}

function handleInputSingleOrMulti(customerIndex: number, choiceIndex: number, type: "singleChoice" | "multiChoice") {
  setStatusHasInteractionSetting()

  const choices = customerInputs.value[customerIndex][type].choices;
  const currentChoice = choices[choiceIndex];
  const isOverThanLimit = currentChoice.text.length > limitCustomerInput.choiceMaximum;
  choices[choiceIndex].text = isOverThanLimit ? currentChoice.text.slice(0, limitCustomerInput.choiceMaximum) : currentChoice.text;

  const isCurrentEmpty = currentChoice.text.trim().length === 0;
  isCurrentEmpty ?
    currentChoice.isErr = true
    : currentChoice.isErr = false;
}

// Function Format value customerInput for store
function handleSettingText(element: SettingItems) {
  const textValue = element.text;
  let limit: number | null = null;

  // Reset limit and err when uncheck 
  if (!textValue.isLimit) {
    textValue.limitCharecter = null;
    textValue.isErr = false;
  }

  if (textValue.isLimit && textValue.limitCharecter !== null) {
    limit = textValue.limitCharecter;
  }

  return { element, limit }
}

function formatSettingNumber(isDecimal: boolean, value: string, item: SettingItems, type: 'minValue' | 'maxValue') {
  if (value.length === 0) return ""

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

  return isDecimal ? value : value.split('.')[0];
}

function handleSettingNumber(element: SettingItems) {
  const numberValue = element.number;
  const isDecimal = element.number.isDecimal;

  let min: number = 0;
  let max: number = 0;

  if (numberValue.isMin && numberValue.minValue.length > 0) {
    numberValue.minValue = formatSettingNumber(isDecimal, numberValue.minValue, element, 'minValue')
    min = parseFloat(numberValue.minValue)
  }

  if (numberValue.isMax && numberValue.maxValue.length > 0) {
    numberValue.maxValue = formatSettingNumber(isDecimal, numberValue.maxValue, element, 'maxValue')
    max = parseFloat(numberValue.maxValue)
  }

  return { element, min, max }
}

function processNumberSetting(element: SettingItems) {
  const elementNumber = element.number;

  // Reset Input field when uncheck
  if (!elementNumber.isMin) resetValueSettingNumber(element, "minValue")
  if (!elementNumber.isMax) resetValueSettingNumber(element, "maxValue")

  // switch error message on decimal and intger
  updateErrorMessageSettingNumber(element, "minValue")
  updateErrorMessageSettingNumber(element, "maxValue")
}

function resetValueSettingNumber(element: SettingItems, type: "minValue" | "maxValue") {
  const value = type === "minValue" ? "minValue" : "maxValue"
  const errorfield = type === "minValue" ? "errMin" : "errMax"
  const errorMessage = type === "minValue" ? "errMinMsg" : "errMaxMsg"

  element.number[value] = ""
  element.number[errorfield] = false
  element.number[errorMessage] = ""
}

function updateErrorMessageSettingNumber(element: SettingItems, type: "minValue" | "maxValue") {
  const elementNumber = element.number;
  const currentMessage = type === "minValue" ? elementNumber.errMinMsg : elementNumber.errMaxMsg
  const errorMessageField = type === "minValue" ? "errMinMsg" : "errMaxMsg"

  if (currentMessage === BELOW_MIN_INT || currentMessage === BELOW_MIN_FLOAT) {
    elementNumber[errorMessageField] = elementNumber.isDecimal ? BELOW_MIN_FLOAT : BELOW_MIN_INT
  }

  if (currentMessage === OVER_MAX_INT || currentMessage === OVER_MAX_FLOAT) {
    elementNumber[errorMessageField] = elementNumber.isDecimal ? OVER_MAX_FLOAT : OVER_MAX_INT
  }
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
    if (amount > 0) dateAmount = amount;

    // if amount empty set "date" zero. On validate is not accept 0
    if (String(amount).length === 0) dateAmount = 0;
  }

  return { element, dateAmount }
}

function handleSettingSingleOrMulti(element: SettingItems, type: "singleChoice" | "multiChoice") {
  const choicesArr = element[type].choices.map(choice => choice.text)
  return { element, choices: choicesArr }
}

function setValueCustomerInputToStore() {
  const settingArr = []

  for (const element of customerInputs.value) {
    if (element.select === 'text') {
      const { element: updatedElement, limit } = handleSettingText(element)
      settingArr.push({
        label: updatedElement.input.value,
        type: updatedElement.select,
        required: updatedElement.text.isRequire,
        isLimit: updatedElement.text.isLimit,
        limit,
      } as BodySettingText)
    }

    if (element.select === 'email') {
      settingArr.push({
        label: element.input.value,
        type: element.select,
        required: element.email.isRequire,
      } as BodySettingEmail)
    }

    if (element.select === 'mobile') {
      settingArr.push({
        label: element.input.value,
        type: element.select,
        required: element.mobile.isRequire,
      } as BodySettingMobile)
    }

    if (element.select === 'number') {
      const { element: updatedElement, min, max } = handleSettingNumber(element)
      settingArr.push({
        label: updatedElement.input.value,
        type: updatedElement.select,
        required: updatedElement.number.isRequire,
        isDecimal: updatedElement.number.isDecimal,
        isMin: updatedElement.number.isMin,
        isMax: updatedElement.number.isMax,
        min,
        max,
      } as BodySettingNumber)
      processNumberSetting(element)
    }

    if (element.select === 'date') {
      const { element: updatedElement, dateAmount } = handleSettingDate(element)
      settingArr.push({
        label: updatedElement.input.value,
        type: updatedElement.select,
        required: updatedElement.date.isRequire,
        isDate: updatedElement.date.isDate,
        amount: dateAmount,
      } as BodySettingDate)
    }

    if (element.select === 'singleChoice') {
      const { element: updatedElement, choices } = handleSettingSingleOrMulti(element, 'singleChoice')
      settingArr.push({
        label: updatedElement.input.value,
        type: updatedElement.select,
        required: updatedElement.singleChoice.isRequire,
        choices,
      } as BodySettingSingleChoice)
    }

    if (element.select === 'multiChoice') {
      const { element: updatedElement, choices } = handleSettingSingleOrMulti(element, 'multiChoice')
      settingArr.push({
        label: updatedElement.input.value,
        type: updatedElement.select,
        required: updatedElement.multiChoice.isRequire,
        choices,
      } as BodySettingMultiChoice)
    }
  }

  onEdit ?
    storeProductOnEdit.SET_PRODUCT_SETTING(settingArr)
    : storeAddProduct.SET_PRODUCT_SETTING(settingArr)
}

watch(customerInputs.value, () => {
  setValueCustomerInputToStore()
})

onMounted(() => {
  resetSettingStore()
  resetsetStatusInteractionSetting()
  if (onEdit) setValueCustomerInputToStore();
})

function resetSettingStore() {
  storeAddProduct.SET_PRODUCT_SETTING([])
  storeProductOnEdit.SET_PRODUCT_SETTING([])
}

function validateProductSetting() {
  // Check if any condition fails
  const settingValue = onEdit ? storeProductOnEdit.productSetting : storeAddProduct.productSetting;

  if (settingValue.length > 0) {
    const isCustomerLabelEmpty = settingValue.map(item => item.label).includes('')
    const isCustomerInputErr = validateCustomerInputField(settingValue)

    if (isCustomerLabelEmpty || isCustomerInputErr) {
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
      const { isLimit, limit } = element;
      const isLimitNull = isLimit && limit === null;
      const isLowerThanLimit = isLimit && limit < limitCustomerInput.textMinimum;
      const isOverThanLimit = isLimit && limit > limitCustomerInput.textMaximum;

      const errText = isLimitNull || isLowerThanLimit || isOverThanLimit;
      if (element.isLimit && errText) return true
    }

    if (element.type === "number") {
      const isMin = element.isMin;
      const isMax = element.isMax;
      const minValue = element.min
      const maxValue = element.max
      const limitNumber = element.isDecimal ? limitCustomerInput.numberDecimalMaximum : limitCustomerInput.numberIntgerMaximum;

      // Error case
      const minIsNULL = isMin && minValue === null
      const maxIsNULL = isMax && maxValue === null
      const isMinLowerThanLimit = isMin && minValue <= limitCustomerInput.numberMinimum
      const isMaxLowerThanLimit = isMax && maxValue <= limitCustomerInput.numberMinimum
      const isMinOverLimit = isMin && minValue > limitNumber
      const isMaxOverLimit = isMax && maxValue > limitNumber
      const isMaxLowerThanMin = isMin && isMax && (maxValue <= minValue);

      const errNumber = minIsNULL || maxIsNULL || isMinLowerThanLimit || isMaxLowerThanLimit || isMinOverLimit || isMaxOverLimit || isMaxLowerThanMin
      if (errNumber) return true
    }

    if (element.type === "date") {
      const { isDate, amount } = element;
      const isNull = isDate && amount === null;
      const isLowerThanLimit = isDate && amount < limitCustomerInput.dateMinimum;
      const isOverThanLimit = isDate && amount > limitCustomerInput.dateMaximum;

      const errDate = isNull || isLowerThanLimit || isOverThanLimit;
      if (errDate) return true
    }

    if (element.type == "singleChoice" || element.type == "multiChoice") {
      const isHaveEmpty = element.choices.includes('')
      if (isHaveEmpty) return true
    }

  }

  return false
}

function setStatusHasInteractionSetting() {
  isInteractSetting.value = true
}


function resetsetStatusInteractionSetting() {
  isInteractSetting.value = false;
}

function hasEdited() {
  return isInteractSetting.value
}

defineExpose({
  validateProductSetting,
  confirmDeleteCustomerInput,
  hasEdited,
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

.button-add {
  color: var(--color-primary-500, #EC5E2A);
  border-color: var(--color-primary-500, #EC5E2A);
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

.customer-input-label {
  padding-right: 36px;
}

.inputfield-count {
  position: absolute;
  top: 40px;
  right: 8px;
  color: #6B7280;
  font-size: 18px;
}

.label-customer-input {
  color: var(--color-text-default, #1F2937);

  font-family: "DB HeaventRounded";
  font-size: 24px;
  font-style: normal;
  font-weight: 400;
  line-height: 100%;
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