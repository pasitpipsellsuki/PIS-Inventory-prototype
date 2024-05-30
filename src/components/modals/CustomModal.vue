<!-- eslint-disable vue/no-deprecated-slot-attribute -->
<template>
  <ssk-modal :width="width" :id="id" @close="$emit('close')" gap="0">

    <div slot="header" class="header">
      <div class="modal-container">
        <div class="modal-body-content">
          <div class="model-body-content-top">
            <div class="icon-warning">
              <div class="icon-outline-outer">
                <div class="icon-outline-inner">
                  <ssk-icon name="outline-exclamation-circle" size="lg" color="warning, 600"></ssk-icon>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>

    <div slot="body">
      <div class="model-body-content-bottom">
        <slot name="modal-body-content-bottom"></slot>
      </div>

    </div>


    <div slot="footer">
      <div class="modal-footer-action">
        <slot name="first-button"></slot>
        <slot name="second-button"></slot>

      </div>
    </div>
  </ssk-modal>
</template>

<script setup lang="ts">
import { defineProps, defineEmits } from 'vue';

const props = defineProps({
  width: {
    type: String,
    default: '400px',
  },
  id: {
    type: String,
    required: true,
  },
});

const emits = defineEmits(['close']);
</script>

<style scoped>
ssk-modal {
  --border-color: trans;
  --ssk-colors-background-200: white;
}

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
  display: flex;
  width: 328px;
  height: auto;
  justify-content: center;
  padding-left: 40px;
  padding-top: 8px;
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
  width: 368px;
  padding: 0px 8px 8px;
  display: flex;
  justify-content: center;
  align-items: center;
  gap: 16px;
  align-self: stretch;
}

.model-body-content-top {

  display: flex;
}

.model-body-content-bottom {
  display: flex;
  justify-content: center;
  justify-items: center;
  flex-direction: column;
  width: 368px;
  margin-top: -16px;
  margin-bottom: -8px;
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
  border: 2px solid rgba(245, 158, 11, 0.1);
}

.icon-outline-inner {
  width: var(--space-40x, 40px);
  height: var(--space-40x, 40px);
  display: flex;
  justify-content: center;
  align-items: center;
  border-radius: 50%;
  border: 2px solid rgba(245, 158, 11, 0.3);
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

  font-family: "DB HeaventRounded";
  font-size: 24px;
  font-style: normal;
  font-weight: 400;
  line-height: 100%;
}


.modal-fade-enter-active,
.modal-fade-leave-active {
  transition: opacity 0.2s;
}

.modal-fade-enter,
.modal-fade-leave-to {
  opacity: 0;
}

.modal-button {
  width: 100%;
  height: 40px;
}
</style>