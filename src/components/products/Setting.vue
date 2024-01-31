<template>
  <div class="setting-container">
    <!-- Topic -->
    <div class="topic-info">
      <ssk-text size="lg" color="black.900" fontWeight="bold">Setting</ssk-text>
    </div>
    <div class="divider"></div>

    <!-- Delivery Method -->
    <div class="setting-container">
      <div class="topic-info">
        <ssk-text size="md" color="black.900" fontWeight="bold">วิธีการส่งมอบ</ssk-text>
      </div>
      <div class="divider"></div>
      <div class="topic-info">
        <ssk-text size="md" color="black.900" fontWeight="thin">วิธีการส่งมอบ <ssk-icon name="outline-information-circle"
            color="#6B7280"></ssk-icon></ssk-text>
        <div class="mt-12">
          <ul class="no-bullets">
            <li>
              <input class="mr-12" type="radio" name="deliveryMethod" checked />
              <ssk-text size="md" color="black.900" fontWeight="thin">รับส่งหน้าร้าน</ssk-text>
            </li>
            <li>
              <input class="mr-12" type="radio" name="deliveryMethod" />
              <ssk-text size="md" color="black.900" fontWeight="thin">ใช้ขนส่ง</ssk-text>
            </li>
          </ul>
        </div>
      </div>
    </div>

    <!-- Customer Inputs -->
    <div class="setting-container mt-24">
      <div class="topic-info">
        <ssk-text size="md" color="black.900" fontWeight="bold">Customer Inputs(Advance Info.)</ssk-text>
      </div>
      <div class="divider"></div>
      <div class="topic-info">
        <div class="flex-between">
          <div style="width: 400px;">
            <input class="text-input" type="text" />
          </div>
          <div class="ml-16">
            <select style="width: 440px;" class="text-input" name="cars" id="cars">
              <option value="text">ข้อความ</option>
              <option value="saab">อีเมล</option>
              <option value="mercedes">เบอร์โทร</option>
              <option value="audi">ตัวเลข</option>
              <option value="audi">วันที่</option>
              <option value="audi">ตัวเลือกเดียว</option>
              <option value="audi">หลายตัวเลือก</option>
            </select>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import type { Dropdown } from 'sellsuki-components';

</script>

<style scoped>
@import '../../assets/input.css';

.setting-container {
  display: flex;
  width: 100%;
  padding: var(--space-40x, 40px);
  flex-direction: column;
  align-items: flex-start;
  border-radius: var(--radius-rounded-8px, 8px);
  border: 1px solid var(--color-stroke-default, #E5E7EB);
  background: var(--color-bg-default, #FFF);
}

.divider {
  border-radius: var(--Measurement-0, 0px);
  background: var(--color-stroke-divider, #e5e7eb);
  width: 880px;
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