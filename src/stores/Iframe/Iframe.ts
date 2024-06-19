import { defineStore } from 'pinia'

export const useIframe = defineStore('iframe', {
  state: () => {
    return {
      appName: '',
      refId: '',
      pageAddProduct: '',
      pageMyProudct: ''
    }
  },
  actions: {
    SET_APP_NAME(name: string) {
      this.appName = name
    },
    SET_REF_ID(id: string) {
      this.refId = id
    },
    SET_PAGE_ADD_PRODUCT(page: string) {
      this.pageAddProduct = page
    },
    SET_PAGE_MY_PRODUCT(page: string) {
      this.pageMyProudct = page
    }
  }
})
