<template>
    <TransitionRoot as="template" :show="isOpenDialog">
        <Dialog as="div" class="custom-dialog-container">
            <TransitionChild as="template" enter="custom-enter" leave="custom-leave">
                <div class="background-overlay">
                </div>
            </TransitionChild>

            <div class="fixed-overlay">
                <div class="flex-container">
                    <TransitionChild as="template" class="transition-child">
                        <DialogPanel class="dialog-panel">
                            <DialogTitle class="dialog-title">{{dialogTitle}}</DialogTitle>
                            <div class="divider"></div>

                            <DialogDescription class="dialog-description">
                                {{dialogText}}
                            </DialogDescription>

                            <div class="confirm-cancel-section">

                                <button type="button" class="button-confrim" @click="confirmDialog">
                                    ยกเลิก
                                </button>

                                <button type="button" class="button-cancel" @click="closeDialog">
                                    ตกลง
                                </button>

                            </div>
                        </DialogPanel>
                    </TransitionChild>
                </div>
            </div>
        </Dialog>
    </TransitionRoot>
</template>
<script setup lang="ts">
import { Dialog, DialogPanel, DialogTitle, TransitionChild, TransitionRoot, DialogDescription } from '@headlessui/vue'
let { isOpenDialog, dialogTitle, dialogText } = defineProps({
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

.dialog-panel {
    position: relative;
    overflow: hidden;

    background-color: #fff;
    text-align: left;

    width: 440px;
    min-width: 300px;
    height: 204px;

    border-radius: var(--radius-rounded-8px, 8px);
    background: var(--color-bg-default, #FFF);
    box-shadow: 0px 0px 0px 0px rgba(17, 24, 39, 0.09), 0px 1px 2px 0px rgba(17, 24, 39, 0.07), 0px 3px 3px 0px rgba(17, 24, 39, 0.05), 0px 7px 4px 0px rgba(17, 24, 39, 0.03), 0px 12px 5px 0px rgba(17, 24, 39, 0.01), 0px 19px 5px 0px rgba(17, 24, 39, 0.00);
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
    padding: 24px;
    flex-direction: column;
    align-items: flex-start;
    gap: 24px;
    align-self: stretch;

    color: var(--color-text-default, #1F2937);

    font-family: DB HeaventRounded;
    font-size: 24px;
    font-style: normal;
    font-weight: 400;
    line-height: 100%;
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
    background: var(--color-state-error, #E11D48);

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
</style>