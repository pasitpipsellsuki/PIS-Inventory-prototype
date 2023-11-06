<template >
    <div class="main-container"  v-show="isOpenModal">

        <div class="modal-container">
            <div class="modal-header">
                {{ modalTitle }}
            </div>

            <div class="modal-body-contant"> 
                {{ modalText }}
            </div>
        
            <div class="modal-footer-action">

                <ssk-button 
                class="cancel-button"
                variant="outline"
                color="black"
                themeColor="gray"
                Size="sm"
                @click="closeDialog"
                >
                ยกเลิก
                </ssk-button>

                <ssk-button 
                class="submit-button"
                Size="sm"
                @click="confirmDialog"
                >ตกลง
                </ssk-button> 
            </div>
    
        </div>

    </div>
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

const emit = defineEmits(['close','confirm']);

function closeDialog() {
    emit('close'); 
}

function confirmDialog(){
    emit('confirm');
}

</script>

<style scoped>

.main-container{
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
.modal-container{

    margin-left: 10px;

    display: flex;
    width: 440px;
    min-width: 300px;
    height: 204px;
    flex-direction: column;
    align-items: center;
    justify-content: space-between;

    border-radius: 8px;

    background-color: #FFF;
    box-shadow: 0px 0px 0px 0px;

    
}

.modal-header{
    display: flex;
    padding: 16px 24px;
    justify-content: space-between;
    align-items: center;
    align-self: stretch;
    
    border-bottom: 1px solid #E5E7EB;

    font-size: 28px;
    
    font-weight: 500;
    line-height: 100%;
}

.modal-body-contant{
    display: flex;
    padding: 24px;
    flex-direction: column;
    align-items: flex-start;
    gap: 24px;
    align-self: stretch;

    font-size: 24px;
    font-weight: 400;
    line-height: 100%; 
}

.modal-footer-action{
    display: flex;
    padding: 16px 24px;
    justify-content: flex-end;
    align-items: flex-start;
    gap: 12px;
    align-self: stretch;

    border-radius: 0px 0px 8px 8px;
    background-color: var(--base-color-gray-50, #F9FAFB)
}

.submit-button{
   
}

.cancel-button{

}

</style>