<template>
  <div class="setting-container">
    <!-- Setting -->
    <div>
      <ssk-text size="lg" color="black.900" fontWeight="bold">Setting</ssk-text>
    </div>
    <div class="divider"></div>

    <!-- Delivery Method -->
    <div class="setting-container">
      <div>
        <ssk-text size="md" color="black.900" fontWeight="bold">วิธีการส่งมอบ</ssk-text>
      </div>
      <div class="setting-divider"></div>
      <div>
        <ssk-text size="md" color="black.900" fontWeight="thin">วิธีการส่งมอบ <ssk-icon name="outline-information-circle"
            color="#6B7280"></ssk-icon></ssk-text>
        <div class="mt-12">
          <ul class="no-bullets">
            <li>
              <input class="mr-12" type="radio" name="deliveryMethod" value="รับส่งหน้าร้าน" v-model="deliveryMethod"
                checked :disabled="productPhysical == true ? false : true"/>
              <ssk-text size="md" color="black.900" fontWeight="thin">รับส่งหน้าร้าน</ssk-text>
            </li>
            <li>
              <input class="mr-12" type="radio" name="deliveryMethod" value="ใช้ขนส่ง" v-model="deliveryMethod" 
              :disabled="productPhysical == true ? false : true"
              />
              <ssk-text size="md" color="black.900" fontWeight="thin">ใช้ขนส่ง</ssk-text>
            </li>
            <li>
              <input class="mr-12" type="radio" name="deliveryMethod" value="ส่งทางอีเมล/ SMS" v-model="deliveryMethod"
              :disabled="productPhysical == true ? true : false"
              />
              <ssk-text size="md" color="black.900" fontWeight="thin">ส่งทางอีเมล/ SMS</ssk-text>
            </li>
            <li>
              <input class="mr-12" type="radio" name="deliveryMethod" value="ผ่าน API" v-model="deliveryMethod" 
              :disabled="productPhysical == true ? true : false"
              />
              <ssk-text size="md" color="black.900" fontWeight="thin">ผ่าน API</ssk-text>
            </li>
          </ul>
        </div>
      </div>
    </div>

    <!-- Customer Inputs -->
    <div class="setting-container mt-24">
      <div>
        <ssk-text size="md" color="black.900" fontWeight="bold">Customer Inputs(Advance Info.)</ssk-text>
      </div>
      <div class="setting-divider"></div>
      <div class="mb-24" v-for="(c, i) in customInputs" :key="i">
        <div class="flex-between">
          <div style="width: 400px;">
            <input class="text-input" type="text" v-model="customInputs[i].input" />
          </div>
          <div class="ml-16 flex-between" style="width: 500px;">
            <div>
              <select style="width: 445px;" class="text-input-select" v-model="customInputs[i].select">
                <option value="text">ข้อความ</option>
                <option value="email">อีเมล</option>
                <option value="mobile">เบอร์โทร</option>
                <option value="number">ตัวเลข</option>
                <option value="date">วันที่</option>
                <option value="singleChoice">ตัวเลือกเดียว</option>
                <option value="multiChoice">หลายตัวเลือก</option>
              </select>
            </div>

            <div>
              <button class="button-delete" @click="deleteCustomerInput(i)"><ssk-icon name="solid-trash" size="lg"
                  style="padding: 8px;"></ssk-icon></button>
            </div>
          </div>
        </div>
        <div class="mt-16 flex-between">
          <div style="width: 400px;">
          </div>

          <!-- Customer Input Text -->
          <div style="width: 500px;" v-if="customInputs[i].select === 'text'">
            <div style="display: flex;">
              <input class="mr-12" type="checkbox" name="custom-text-max" checked />
              <ssk-text style="margin-top: 4px;" size="md" color="black.900" fontWeight="thin">จำกัดตัวอักษร</ssk-text>
              <input type="number" class="text-input-custom" v-model="customInputs[i].limitCharecter">
            </div>
            <div class="mt-8" style="display: flex;">
              <input class="mr-12" type="checkbox" name="custom-text-required" checked />
              <ssk-text size="md" color="black.900" fontWeight="thin">Required field</ssk-text>
            </div>
          </div>

          <!-- Customer Input Email -->
          <div style="width: 500px;" v-if="customInputs[i].select === 'email'">
            <div style="display: flex;">
              <input class="mr-12" type="checkbox" name="custom-text-required" checked />
              <ssk-text size="md" color="black.900" fontWeight="thin">Required field</ssk-text>
            </div>
          </div>

          <!-- Customer Input Mobile -->
          <div style="width: 500px;" v-if="customInputs[i].select === 'mobile'">
            <div style="display: flex;">
              <input class="mr-12" type="checkbox" name="custom-text-required" checked />
              <ssk-text size="md" color="black.900" fontWeight="thin">Required field</ssk-text>
            </div>
          </div>

          <!-- Customer Input Number -->
          <div style="width: 500px;" v-if="customInputs[i].select === 'number'">
            <div style="display: flex;">
              <input class="mr-12" type="checkbox" name="custom-number-2digits" />
              <ssk-text size="md" color="black.900" fontWeight="thin">ทศนิยม 2 หลัก</ssk-text>
            </div>
            <div style="display: flex;">
              <input class="mr-12" type="checkbox" name="custom-number-min" />
              <ssk-text size="md" color="black.900" fontWeight="thin">Add Min Value</ssk-text>
            </div>
            <div style="display: flex;">
              <input class="mr-12" type="checkbox" name="custom-number-max" />
              <ssk-text size="md" color="black.900" fontWeight="thin">Add Max Value</ssk-text>
            </div>
            <div style="display: flex;">
              <input class="mr-12" type="checkbox" name="custom-text-required" checked />
              <ssk-text size="md" color="black.900" fontWeight="thin">Required field</ssk-text>
            </div>
          </div>

          <!-- Customer Input Date -->
          <div style="width: 500px;" v-if="customInputs[i].select === 'date'">
            <div style="display: flex;">
              <input class="mr-12" type="checkbox" name="custom-date" checked />
              <ssk-text style="margin-top: 4px;" size="md" color="black.900"
                fontWeight="thin">กำหนดวันที่เร็วที่สุดที่สามารถเลือกได้</ssk-text>
              <input type="number" class="text-input-custom-date" value="0">&nbsp;&nbsp;
              <ssk-text style="margin-top: 4px;" size="md" color="black.900" fontWeight="thin">วัน</ssk-text>
            </div>
            <div class="mt-8" style="display: flex;">
              <input class="mr-12" type="checkbox" name="custom-text-required" checked />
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
</template>

<script setup lang="ts">
import { ref, watch } from 'vue'
import { useAddProduct } from "@/stores/AddProduct/AddProductModule"

const { productPhysical, productDigital, productService } = defineProps(['productPhysical' , 'productDigital', 'productService']);

const storeAddProduct = useAddProduct();

let deliveryMethod = ref('รับส่งหน้าร้าน')

const customInputs = ref([{
  input: '',
  select: 'text',
  limitCharecter: 0,
}])

function addCustomerInput() {
  customInputs.value.push({
    input: '',
    select: 'text',
    limitCharecter: 0,
  })
}

function deleteCustomerInput(index: number) {
  if (customInputs.value.length > 1) {
    customInputs.value.splice(index, 1)
  } else {
    customInputs.value = [{
      input: '',
      select: 'text',
      limitCharecter: 0,
    }]
  }
}

watch(deliveryMethod, (newdeliveryMethod) => {
  storeAddProduct.SET_PRODUCT_DELIVERY_METHOD(newdeliveryMethod)
})

</script>


<style scoped>
@import '../../assets/input.css';

.text-input-select {
  padding: 8px;
  border-radius: 8px;
  border: 1px solid #e5e7eb;
  background: #fff;
  font-size: 16px;
  color: #1f2937;
  outline: none;
  height: 40px;
}

.text-input-custom {
  padding: 8px;
  border-radius: 8px;
  border: 1px solid #e5e7eb;
  background: #fff;
  font-size: 16px;
  color: #1f2937;
  outline: none;
  height: 30px;
  width: 295px;
  margin-left: 30px;
}

.text-input-custom-date {
  padding: 8px;
  border-radius: 8px;
  border: 1px solid #e5e7eb;
  background: #fff;
  font-size: 16px;
  color: #1f2937;
  outline: none;
  height: 30px;
  width: 180px;
  margin-left: 30px;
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
</style>