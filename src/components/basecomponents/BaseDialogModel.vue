<template>
  <transition name="fade" mode="out-in">
      <div v-if="isOpenDialog" class="custom-dialog-container">
          <div as="template">
              <div class="background-overlay">
              </div>
          </div>
          <div class="fixed-overlay">
              <div class="flex-container">

                  <div class="dialog-panel">
                      <div class="dialog-title">{{ dialogTitle }} <ssk-icon name="outline-x-mark" Size="lg"></ssk-icon></div>
                      <div class="divider"></div>

                      <div class="grid-image-container">
                        <div v-for="(item, index) in items" :key="item.id_index + '-'" >  <div>test</div>    </div>
                        <div>test</div>   
                        <div>test</div>                      
                        <div>test</div>                      
                   
                      </div>

                      <div class="confirm-cancel-section">

                          <button type="button" class="button-confrim" @click="confirmDialog">
                              ยกเลิก
                          </button>

                          <button type="button" class="button-cancel" @click="closeDialog">
                              ตกลง
                          </button>

                      </div>
                  </div>

              </div>
          </div>
      </div>
  </transition>
</template>
<script setup lang="ts">
let { isOpenDialog, dialogTitle, dialogText, Items } = defineProps({
  isOpenDialog: {
      type: Boolean,
      default: false,
  },
  dialogTitle: {
      type: String,
      default: "",
  },
  dialogText: {
      type: String,
      default: "",
  },
})

const emit = defineEmits(['close', 'confirm']);

function closeDialog() {
  emit('close');
}

function confirmDialog() {
  emit('confirm');
}

</script>

<style scoped>
.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.25s;
}

.fade-enter-from,
.fade-leave-to {
  opacity: 0;
}

.background-overlay {
  position: fixed;
  inset: 0;
  background: rgba(0, 0, 0, 0.25);
}

.fixed-overlay {
  position: fixed;
  top: 0;
  right: 0;
  bottom: 0;
  left: 0;
  z-index: 10;
  overflow-y: auto;
}

.flex-container {
  display: flex;
  min-height: 100%;
  align-items: center;
  justify-content: center;
  justify-items: center;
  padding: 1rem;
  text-align: center;
}

.transition-child {
  transform: translate(-50%, -50%) scale(0.50);
  transition: opacity 300ms ease-in-out,
      top 1000ms ease-in-out,
      transform 1000ms ease-in-out;
}

.transition-child.active {
  opacity: 1;
  top: 50%;
  transform: translate(-50%, -50%) scale(1);
  transition: transform 300ms cubic-bezier(0.18, 0.89, 0.43, 1.19);
}

.dialog-panel {
  position: relative;
  overflow: hidden;

  background-color: #fff;
  text-align: left;

  width: 1000px;
  min-width: 300px;
  height: 460px;

  border-radius: var(--radius-rounded-8px, 8px);
  background: var(--color-bg-default, #FFF);
  box-shadow: 0px 0px 0px 0px rgba(17, 24, 39, 0.09), 0px 1px 2px 0px rgba(17, 24, 39, 0.07), 0px 3px 3px 0px rgba(17, 24, 39, 0.05), 0px 7px 4px 0px rgba(17, 24, 39, 0.03), 0px 12px 5px 0px rgba(17, 24, 39, 0.01), 0px 19px 5px 0px rgba(17, 24, 39, 0.00);
}

.custom-dialog-container {
  position: relative;
  z-index: 10;
}

.dialog-title {
  display: flex;
  padding: var(--space-16x, 16px) 24px;

  justify-content: space-between;
  align-items: center;
  align-self: stretch;

  color: var(--color-text-default, #1F2937);
  font-family: DB HeaventRounded;
  font-size: 28px;
  font-style: normal;
  font-weight: 500;
  line-height: 100%;

  border-bottom: 1px solid var(--color-stroke-divider, #E5E7EB);
}

.dialog-description {
  display: flex;
  padding: var(--Measurement-0, 0px) var(--space-32x, 32px);
  flex-direction: column;
  align-items: flex-start;
  gap: 24px;
  align-self: stretch;

  color: var(--color-text-default, #1F2937);

  margin-top: 16px;
  margin-bottom: 16px;

  font-family: DB HeaventRounded;
  font-size: 24px;
  font-style: normal;
  font-weight: 400;
  line-height: 100%;

  height: 296px;
}

.confirm-cancel-section {
  display: flex;
  padding: var(--space-16x, 16px) 24px;

  justify-content: flex-end;
  align-items: flex-start;
  gap: 12px;
  align-self: stretch;

  width: 100%;
  height: 100%;
  border-radius: 0px 0px 8px 8px;
  background: var(--Base-Color-Gray-50, #F9FAFB);

  height: 72px;
}

.button-confrim {
  display: flex;
  padding: 8px 16px;
  justify-content: center;
  align-items: center;
  gap: 8px;

  border-radius: var(--radius-rounded-8px, 8px);
  border: 1px solid var(--color-stroke-default, #E5E7EB);
  background: var(--color-button-inverse, #FFF);

  color: var(--color-text-default, #1F2937);
  text-align: center;
  font-family: DB HeaventRounded;
  font-size: 24px;
  font-style: normal;
  font-weight: 500;
  line-height: 100%;
  border: none;
  border: 1px solid var(--color-stroke-default, #E5E7EB);

}

.button-confrim:hover {
  cursor: pointer;

}

.button-cancel {
  display: flex;
  padding: 8px 16px;
  justify-content: center;
  align-items: center;
  gap: 8px;

  border-radius: var(--radius-rounded-8px, 8px);
  background: var(--color-state-error, #32A9FF);

  color: var(--color-text-inverse, #FFF);
  text-align: center;
  font-family: DB HeaventRounded;
  font-size: 24px;
  font-style: normal;
  font-weight: 500;
  line-height: 100%;
  border: none;
}

.button-cancel:hover {
  cursor: pointer;
}

.grid-image-container {
  display: grid;
  grid-template-columns: repeat(6, 1fr);
  grid-template-rows: repeat(2, 1fr);

  gap: 16px;
  height: 280px;
  min-width: 1000px;
  max-width: 873px;
  min-height: 296px;

  margin-top: 16px;
  margin-bottom: 16px;
  padding: var(--Measurement-0, 0px) var(--space-32x, 32px);

}
</style>