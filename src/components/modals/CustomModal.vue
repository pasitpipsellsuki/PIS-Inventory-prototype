<!-- eslint-disable vue/no-deprecated-slot-attribute -->
<template>
  <ssk-modal v-if="showModal" show :width="width" :id="id" @close="handleClose" gap="0"
    :hideCloseButton="hideCloseButton">
    <section slot="header">
      <slot v-if="$slots['modal-header']" name="modal-header" />
      <div class="modal-header" v-else>
        <ssk-misc-icon iconname="outline-exclamation-circle" size="lg" themecolor="warning" variant="outline" />
      </div>
    </section>

    <section slot="body" class="modal-body">
      <slot name="modal-body" />
    </section>


    <section slot="footer" class="modal-footer">
      <slot name="modal-footer" />
    </section>
  </ssk-modal>
</template>

<script setup lang="ts">
import type { PropType } from 'vue';

const props = defineProps({
  width: {
    type: String,
    default: '400px',
  },
  id: {
    type: String,
    required: true,
  },
  hideCloseButton: {
    type: Boolean,
    default: false,
  },
  showModal: {
    type: Boolean,
    default: false,
  },
  onClose: {
    type: Function as PropType<() => void>,
    default: undefined,
  },
});

const emits = defineEmits(['close']);

const handleClose = () => {
  props.onClose?.();
  emits('close');
};
</script>

<style scoped>
ssk-modal {
  --border-color: trans;
  --ssk-colors-background-200: white;
}

.modal-header {
  display: flex;
  justify-content: center;
  align-items: center;
  align-self: stretch;
}

.modal-body {
  width: 100%;
  display: flex;
  flex-direction: column;
  justify-content: center;
  justify-items: center;
}

.modal-footer {
  width: 100%;
  display: flex;
  justify-content: center;
  align-items: center;
}
</style>
