<template>
  <transition name="modal-fade">
    <div class="main-container-model" v-show="isOpenModal">

      <div class="modal-container">
        <div class="modal-body-content">

          <div class="model-body-content-top">
            <div class="x-mark-icon">
              <ssk-icon name="solid-x-mark" size="xs" color=black @click="closeDialog"> </ssk-icon>
            </div>
            <div class="icon-warning">
              <div class="icon-outline-outer">
                <div class="icon-outline-inner">
                  <ssk-icon name="outline-exclamation-circle" size="lg" color=red></ssk-icon>
                </div>
              </div>
            </div>
          </div>

          <div class="model-body-content-bottom">
            <slot name="modal-body-content-bottom"></slot>
          </div>

        </div>

        <div class="modal-footer-action">

          <slot name="first-button"></slot>
          <slot name="second-button"></slot>

        </div>

      </div>

    </div>
  </transition>
</template>

<script setup lang="ts">

let { isOpenModal, modalTitle, modalText } = defineProps({
  isOpenModal: {
    type: Boolean,
    default: false,
  },
  modalTitle: {
    type: String,
    default: "",
  },
  modalText: {
    type: String,
    default: "",
  },
})

const emits = defineEmits(['close', 'confirm']);

function closeDialog() {
  emits('close');
}

function confirmDialog() {
  emits('confirm');
}

</script>

<style scoped>
.main-container-model {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  position: fixed;
  top: 0;
  right: 0;
  bottom: 0;
  left: 0;
  z-index: 10;
  background-color: rgba(128, 128, 128, 0.7);

}

.modal-container {

  margin-left: 10px;

  display: flex;
  width: 440px;
  min-width: 300px;
  height: auto;
  flex-direction: column;
  align-items: center;
  justify-content: space-between;

  border-radius: 8px;

  background-color: #FFF;
  box-shadow: 0px 0px 0px 0px;


}

.modal-header {
  display: flex;
  padding: 16px 24px;
  justify-content: center;
  align-items: center;
  align-self: stretch;

  font-size: 28px;

  font-weight: 500;
  line-height: 100%;
}

.modal-body-content {
  display: flex;
  padding: 24px;
  flex-direction: column;
  align-items: center;
  gap: 24px;
  align-self: stretch;

  font-size: 24px;
  font-weight: 400;
  line-height: 100%;

  position: relative;


}

.modal-footer-action {
  display: flex;
  padding: 16px 24px;
  justify-content: center;
  align-items: center;
  gap: 12px;
  align-self: stretch;

  border-radius: 0px 0px 8px 8px;
  background-color: var(--base-color-gray-50, #F9FAFB)
}

.model-body-content-top {

  display: flex;
}

.model-body-content-bottom {
  display: flex;
  justify-content: center;
  justify-items: center;
  flex-direction: column;
  width: auto;
}

.submit-button {}

.cancel-button {}

.icon-warning {
  display: flex;
  justify-content: center;
  align-items: center;
  gap: 10px;
  align-self: stretch;
}

.icon-outline-outer {
  width: 56px;
  height: 56px;
  display: flex;
  justify-content: center;
  align-items: center;
  border-radius: var(--radius-rounded-32px, 32px);
  border: 2px solid rgba(225, 29, 72, 0.10);
}

.icon-outline-inner {
  width: var(--space-40x, 40px);
  height: var(--space-40x, 40px);
  display: flex;
  justify-content: center;
  align-items: center;
  border-radius: 50%;
  /* Use border-radius: 50% to create a circular shape */
  border: 2px solid rgba(225, 29, 72, 0.30);
}

.x-mark-icon {
  position: absolute;
  top: 24px;
  right: 24px;
}

.x-mark-icon :hover {
  cursor: pointer;
}

.modal-text-body-content-bottom {
  color: var(--color-text-default, #1F2937);
  text-align: center;

  /* Body - Base/24px - Regular */
  font-family: "DB HeaventRounded";
  font-size: 24px;
  font-style: normal;
  font-weight: 400;
  line-height: 100%;
  /* 24px */
}


.modal-fade-enter-active,
.modal-fade-leave-active {
  transition: opacity 0.2s;
}

.modal-fade-enter,
.modal-fade-leave-to {
  opacity: 0;
}
</style>