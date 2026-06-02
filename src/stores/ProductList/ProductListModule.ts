import { defaultProductItemById, defaultProductListFilter } from '@/utils/defaultValue'
import { defineStore } from 'pinia'
import { ProductListProvider } from './ProductListProvider'
import type { ProductItemParams } from '../../entity/Interface/Product/ProductItemParams'
import type { ImageItem } from '@/entity/Type/Product/ProductItem'
import type { VariantItems } from '@/entity/Type/Product/VariantItems'
import { useIframe } from '@/stores/Iframe/Iframe'
import type { ListProductState } from '@/entity/Interface/PiniaStore/listProductState'
import { getMockStockSummary } from '@/utils/mockStock'

const storeIframe = useIframe()

export const useProductList = defineStore('productlist', {
  state: (): ListProductState => ({
    productItem: [],
    productItemById: JSON.parse(JSON.stringify(defaultProductItemById)),
    productItemTotal: 0,
    productFilter: {
      ...defaultProductListFilter,
      refId: storeIframe.refId
    },
    currentPage: 1,
    isOpenToastDeleteProduct: false,
    isToastErrorDeleteProduct: false,
    isLoadingProduct: false
  }),
  actions: {
    async getProductItem(params: ProductItemParams) {
      const query: any = {
        offset: params.offset,
        limit: params.limit,
        sort_dir: params.sortDir,
        sort_by: params.sortBy,
        keyword: params.keyword,
        type: params.type,
        ref_id: params.refId
      }
      this.SET_IS_LOADING_PRODUCT(true)
      if (import.meta.env.VITE_BYPASS_AUTH === 'true') {
        const mock = [
          { id: 'mock-1', name: 'เสื้อยืด Cotton', code: 'TSHIRT-001', price: '290', type: 'physical', updated_at: new Date().toISOString(), images: [], variant: [] },
          { id: 'mock-2', name: 'กางเกงยีนส์ Slim', code: 'JEAN-002', price: '890', type: 'physical', updated_at: new Date().toISOString(), images: [], variant: [] },
          { id: 'mock-3', name: 'E-Book การตลาด', code: 'EBOOK-001', price: '199', type: 'digital', updated_at: new Date().toISOString(), images: [], variant: [] },
          { id: 'mock-4', name: 'หูฟัง Bluetooth', code: 'AUDIO-004', price: '1290', type: 'physical', updated_at: new Date().toISOString(), images: [], variant: [] },
          { id: 'mock-5', name: 'แก้วเก็บความเย็น', code: 'CUP-005', price: '350', type: 'physical', updated_at: new Date().toISOString(), images: [], variant: [] },
          { id: 'mock-6', name: 'คอร์สออนไลน์', code: 'COURSE-006', price: '2500', type: 'service', updated_at: new Date().toISOString(), images: [], variant: [] },
          { id: 'mock-7', name: 'กระเป๋าผ้า Canvas', code: 'BAG-007', price: '450', type: 'physical', updated_at: new Date().toISOString(), images: [], variant: [] },
          { id: 'mock-8', name: 'น้ำหอม Signature', code: 'PERFUME-008', price: '1990', type: 'physical', updated_at: new Date().toISOString(), images: [], variant: [] }
        ]
        const results = mock.map((item: any) => ({
          id: item.id,
          productImage: '',
          productName: item.name,
          productCode: item.code,
          productPrice: item.price,
          productType: item.type,
          productDate: item.updated_at,
          productAction: '',
          productVariantDetails: item.variant,
          stock: getMockStockSummary(item.id)
        }))
        this.SET_PRODUCT_ITEM(results)
        this.SET_PRODUCT_ITEM_TOTAL(mock.length)
        this.SET_IS_LOADING_PRODUCT(false)
        return
      }
      try {
        const resp = await ProductListProvider.getProducts(query)

        const results = resp.data.results.map((item: any) => ({
          id: item.id,
          productImage: item.images.length > 0 ? item.images : '',
          productName: item.name,
          productCode: item.code,
          productPrice: item.price,
          productType: item.type,
          productDate: item.updated_at,
          productAction: '',
          productVariantDetails: item.variant,
          stock: getMockStockSummary(item.id)
        }))
        this.SET_PRODUCT_ITEM(results)
        this.SET_PRODUCT_ITEM_TOTAL(resp.data.total)
      } catch (err) {
        throw new Error(`get product item failed: ${err}`)
      } finally {
        this.SET_IS_LOADING_PRODUCT(false)
      }
    },
    async stockRetry() {
      // Re-run the product+stock fetch as one operation (AC4 retry without full reload).
      await this.getProductItem(this.productFilter)
    },
    async getProductItemById(id: string) {
      try {
        this.SET_PRODUCT_ITEM_BY_ID([])
        const resp = await ProductListProvider.getProductById(id)

        const productImage: ImageItem[] =
          resp.data.images.length < 9
            ? [...resp.data.images, { id: 1, content: 'add-image-template', img_url: '' }]
            : resp.data.images

        const results = {
          id: resp.data.id,
          productImage: productImage.flatMap((data: any) => ({
            id: data.id,
            content: data.content,
            img_url: data.image_url
          })),
          productName: resp.data.name,
          productCode: resp.data.code,
          productDescription: resp.data.description,
          productPrice: resp.data.price.toString(),
          productType: 'ผลิตภัณฑ์',
          productDate: resp.data.created_at,
          productVariantOption: resp.data.variant_option.map((data: any, index: number) => ({
            _id: index,
            variant: data.key,
            subVariant: data.values
          })) as VariantItems[],
          productVariantDetails: resp.data.variant,
          productAction: '',
          refId: resp.data.ref_id
        }
        this.SET_PRODUCT_ITEM_BY_ID(results)
      } catch (err) {
        throw new Error(`get product item failed: ${err}`)
      }
    },

    async deleteProductById(id: string) {
      await ProductListProvider.deleteProductById(id, storeIframe.refId)
    },

    SET_PRODUCT_ITEM(data: any) {
      this.productItem = data
    },
    SET_PRODUCT_ITEM_TOTAL(data: number) {
      this.productItemTotal = data
    },
    SET_PRODUCT_ITEM_BY_ID(data: any) {
      this.productItemById = data
    },
    SET_PRODUCT_ITEM_IMAGE_BY_ID(data: any) {
      this.productItemById.productImage.push(data)
    },

    SET_PRODUCT_FILTER(data: ProductItemParams) {
      this.productFilter = data
    },
    SET_CURRENT_PAGE(data: number) {
      this.currentPage = data
    },
    SET_PRODUCT_FILTER_OFFSET(data: number) {
      this.productFilter.offset = data
    },
    SET_PRODUCT_FILTER_TYPE(type: string) {
      this.productFilter.type = type
    },
    SET_PRODUCT_FILTER_KEYWORD(keyword: string) {
      this.productFilter.keyword = keyword
    },
    RESET_PRODUCT_FILTER_KEYWORD() {
      this.productFilter.keyword = ''
    },
    RESET_PRODUCT_FILTER_TYPE() {
      this.productFilter.type = ''
    },
    RESET_CURRENT_PAGE() {
      this.currentPage = 1
    },
    SET_IS_OPEN_TOAST_DELETE_PRODUCT(isOpen: boolean) {
      this.isOpenToastDeleteProduct = isOpen
    },
    SET_IS_LOADING_PRODUCT(isLoading: boolean) {
      this.isLoadingProduct = isLoading
    }
  }
})
