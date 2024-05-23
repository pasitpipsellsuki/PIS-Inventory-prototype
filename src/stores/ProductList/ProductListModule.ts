import { defineStore } from 'pinia'
import { ProductListProvider } from './ProductListProvider'
import type { Product } from '../../entity//Type/Product/Product'
import type { ProductItemParams } from '../../entity/Interface/Product/ProductItemParams'
import type { Item } from '@/entity/Type/Product/ProductItem'
import type { VariantItems } from '@/entity/Type/Product/VariantItems'
import { useIframe } from '@/stores/Iframe/Iframe'

const storeIframe = useIframe()

function convertProductType(type: string) {
  switch (type) {
    case 'physical':
      return 'ผลิตภัณฑ์'
    case 'digital':
      return 'ดิจิทัล'
    case 'service':
      return 'บริการ'
    default:
      return ''
  }
}

export const useProductList = defineStore('productlist', {
  state: () => ({
    productItem: [] as Product[],
    productItemById: {} as Product,
    productItemTotal: 0,
    productFilter: {
      offset: 0,
      limit: 10,
      sortDir: '',
      sortBy: '',
      keyword: '',
      type: '',
      updated_at: '',
      company_id: storeIframe.companyId ? storeIframe.companyId : 'PISCompanyID',
      store_id: storeIframe.storeId ? storeIframe.storeId : 'PISStoreID'
    } as ProductItemParams,
    currentPage: 1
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
        updated_at: params.updated_at,
        company_id: params.company_id,
        store_id: params.store_id
      }
      try {
        const resp = await ProductListProvider.getProducts(query)

        const results = resp.data.results.map((item: any) => ({
          id: item.id,
          productImage: item.images.length > 0 ? item.images[0].image_url : '',
          productName: item.name,
          productExpandAction: '',
          productCode: item.code,
          productPrice: item.price,
          productType: convertProductType(item.type),
          productDate: item.updated_at,
          productAction: '',
          productVariantDetails: item.variant
        }))
        this.SET_PRODUCT_ITEM(results)
        this.SET_PRODUCT_ITEM_TOTAL(resp.data.total)
      } catch (err) {
        throw new Error(`get product item failed: ${err}`)
      }
    },
    async getProductItemById(id: string) {
      try {
        this.SET_PRODUCT_ITEM_BY_ID([])
        const resp = await ProductListProvider.getProductById(id)

        const productImage: Item[] =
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
          productCompanyId: resp.data.company_id,
          productStoreId: resp.data.store_id
        }
        this.SET_PRODUCT_ITEM_BY_ID(results)
      } catch (err) {
        throw new Error(`get product item failed: ${err}`)
      }
    },

    async deleteProductById(id: string) {
      try {
        const companyId = storeIframe.companyId ? storeIframe.companyId : 'PISCompanyID'
        await ProductListProvider.deleteProductById(id, companyId)
      } catch (err) {
        throw new Error(`delete product item failed: ${err}`)
      }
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
    }
  }
})
