<template>
  
  <div class="modal" :style="{ top: iconPosition.top + 'px', left: iconPosition.left + 'px' }">
    <div class="edit-product-option">
      <option>แก้ไขสินค้า</option>
    </div>

    <div class="delete-product-option">
      <option>ลบสินค้า</option>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, defineProps} from 'vue';

const { iconPosition } = defineProps(['iconPosition']);
const emit = defineEmits(['close', 'outsideClick'])

const handleClickOutside = (event: any) => {
  emit('outsideClick', event);
};
</script>

<style scoped>
.modal {
  display: flex;
  flex-direction: column;
  width: 102px;
  height: 104px;
  align-items:center;
  justify-content: space-between;


  padding: 18px 14px;

  border-radius: var(--radius-rounded-8-px, 8px);
  border: 1px solid var(--color-stroke-default, #E5E7EB);
  background: var(--color-bg-default, #FFF);

  position: absolute;

  z-index: 1001;

  background: white;

  color: var(--color-text-default, #1F2937);

  /* DB HeaventRounded/Base/24px - Regular */
  font-family: DB HeaventRounded;
  font-size: 24px;
  font-style: normal;
  font-weight: 400;
  line-height: 100%; /* 24px */
}

.edit-product-option{
  height: 48px;
  width: 100%;
  margin-bottom: 5px;
}
.edit-product-option,
.delete-product-option {
  height: 48px;
  width: 100%;
  cursor: pointer;
}

.edit-product-option:hover,
.delete-product-option:hover {
}

.fade-enter-active, .fade-leave-active {
  transition: opacity 0.5s;
}
.fade-enter, .fade-leave-to /* .fade-leave-active in <2.1.8 */ {
  opacity: 0;
}
</style>
