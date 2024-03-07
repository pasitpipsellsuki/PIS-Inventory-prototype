import { defineStore } from 'pinia'

export const useIframe = defineStore('iframe', {
  state: () => {
    return {
      appName: '',
      companyId: '',
      storeId: '',
      page_add_product: '',
      page_my_product: ''
    }
  },
  actions: {
    SET_APP_NAME(name: string) {
      this.appName = name
    },
    setCompanyId(id: string) {
      this.companyId = id
    },
    setStoreId(id: string) {
      this.storeId = id
    },
    setPageAddProduct(page: string) {
      this.page_add_product = page
    },
    setPageMyProduct(page: string) {
      this.page_my_product = page
    }
  }
})
