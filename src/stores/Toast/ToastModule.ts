import { defineStore } from 'pinia'
import toastMessage from '@/locales/toast-message.json'

export const useToast = defineStore('toast', {
  state: () => ({
    addProduct: {
      successMessage: {
        mainMsg: toastMessage.successAddProductMainMsg,
        subMsg: toastMessage.successAddProductSubMsg
      },
      errorMessage: {
        mainMsg: toastMessage.errorAddProductMainMsg,
        subMsg: toastMessage.errorAddProductSubMsg
      }
    },
    editProduct: {
      successMessage: {
        mainMsg: toastMessage.successEditProductMainMsg,
        subMsg: toastMessage.successEditProductSubMsg
      },
      errorMessage: {
        mainMsg: toastMessage.errorEditProductMainMsg,
        subMsg: toastMessage.errorEditProductSubMsg
      }
    },
    deleteProduct: {
      successMessage: {
        mainMsg: toastMessage.successDeleteProductMainMsg,
        subMsg: toastMessage.successDeleteProductSubMsg
      },
      errorMessage: {
        mainMsg: '',
        subMsg: ''
      }
    }
  }),
  actions: {
    SET_ERROR_MESSAGE_TOAST_EDIT_PRODUCT_HAS_DELETED() {
      this.editProduct.errorMessage.mainMsg = toastMessage.errorEditProductHadDeleteMainMsg
      this.editProduct.errorMessage.subMsg = toastMessage.errorEditProductHadDeletesubMsg
    },
    RESET_ERROR_MESSAGE_TOAST_EDIT_PRODUCT() {
      this.editProduct.errorMessage.mainMsg = toastMessage.errorEditProductMainMsg
      this.editProduct.errorMessage.subMsg = toastMessage.errorEditProductSubMsg
    },
    GET_TOAST_MESSAGE(
      type: 'addProduct' | 'editProduct' | 'deleteProduct',
      isSuccess: boolean
    ): string {
      const message = isSuccess ? this[type].successMessage : this[type].errorMessage
      return `${message.mainMsg} ${message.subMsg}`
    }
  }
})
