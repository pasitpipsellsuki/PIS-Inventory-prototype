import { defineStore } from 'pinia'

export const useProductVariants = defineStore('productvariants', {
  state: () => ({
    selectedIndexImageVariants: 0,
    imgUrlOnSelected : ""
  }),
  actions: {
    SET_INDEX_IMAGE_VARIANTS_ITEM(index: number) {
      this.selectedIndexImageVariants = index
    },
    SET_IMAGE_URL_ON_SELECTED(data: any) {
      this.imgUrlOnSelected = data
    }
  }
})
