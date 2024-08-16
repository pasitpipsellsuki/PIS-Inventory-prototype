import { defineStore } from 'pinia'

export const useToast = defineStore('toast', {
  state: () => ({
    addProduct: {
      successMessage: {
        mainMsg: 'เพิ่มสินค้าสำเร็จ',
        subMsg: 'ข้อมูลสินค้าได้ถูกเพิ่มเข้าระบบเรียบร้อย'
      },
      errorMessage: {
        mainMsg: 'เพิ่มสินค้าไม่สำเร็จ',
        subMsg: 'เกิดข้อผิดพลาด กรุณาลองใหม่ภายหลัง'
      }
    },
    editProduct: {
      successMessage: {
        mainMsg: 'บันทึกการเปลี่ยนแปลงสำเร็จ',
        subMsg: 'ข้อมูลสินค้าได้รับการบันทึกใหม่เรียบร้อย'
      },
      errorMessage: {
        mainMsg: 'ไม่สามารถบันทึกการเปลี่ยนแปลง',
        subMsg: 'เกิดข้อผิดพลาด กรุณาลองใหม่ภายหลัง'
      }
    }
  }),
  actions: {
    SET_ERROR_MESSAGE_TOAST_EDIT_PRODUCT_HAS_DELETED() {
      this.editProduct.errorMessage.mainMsg = 'ไม่สามารถบันทึกการเปลี่ยนแปลง'
      this.editProduct.errorMessage.subMsg = 'เนื่องจากสินค้าถูกลบออกจากระบบแล้ว'
    },
    RESET_ERROR_MESSAGE_TOAST_EDIT_PRODUCT() {
      this.editProduct.errorMessage.mainMsg = 'ไม่สามารถบันทึกการเปลี่ยนแปลง'
      this.editProduct.errorMessage.subMsg = 'เกิดข้อผิดพลาด กรุณาลองใหม่ภายหลัง'
    },
    GET_TOAST_MESSAGE(type: 'addProduct' | 'editProduct', isSuccess: boolean): string {
      const message = isSuccess ? this[type].successMessage : this[type].errorMessage
      return `${message.mainMsg} ${message.subMsg}`
    }
  }
})
