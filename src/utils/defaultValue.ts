import type { SettingItems } from '@/entity/Type/Product/SettingItems'
import type { ImageItem } from '@/entity/Type/Product/ProductItem'
import type { Product } from '@/entity/Type/Product/Product'
import type { ProductItemParams } from '@/entity/Interface/Product/ProductItemParams'

export const defaultCustomInput: SettingItems = {
  select: 'text',
  input: { value: '', isErr: false },
  showSettingSelect: false,
  text: {
    isLimit: false,
    limitCharecter: null,
    isErr: false,
    isRequire: false,
    errMsg: ''
  },
  email: { isRequire: false },
  mobile: { isRequire: false },
  number: {
    isDecimal: false,
    isMin: false,
    isMax: false,
    isRequire: false,
    errMin: false,
    errMax: false,
    isEditing: false,
    minValue: '',
    maxValue: '',
    errMinMsg: '',
    errMaxMsg: ''
  },
  date: {
    isDate: false,
    amount: null,
    isErr: false,
    isRequire: false,
    errMsg: ''
  },
  singleChoice: {
    choices: [{ text: '', isErr: false }],
    isRequire: false
  },
  multiChoice: {
    choices: [{ text: '', isErr: false }],
    isRequire: false
  }
}

export const defaultTemplateAddImage: ImageItem = {
  id_index: 0,
  id: '',
  content: 'add-image-template',
  image_url: '',
  rawPath: ""
}

export const defaultProductItemById: Product = {
  id: '',
  productImage: [
    {
      id_index: 0,
      id: '',
      content: '',
      image_url: '',
      rawPath: ""
    }
  ],
  productName: '',
  productCode: '',
  productDescription: '',
  productPrice: '',
  productType: "physical",
  productBarcode: '',
  productStock: '',
  productDate: '',
  productVariantOption: [],
  productVariantDetails: [],
  productAction: '',
  productUnit: '',
  productTags: [],
  productSetting: [],
  refId: ''
}

export const defaultProductListFilter: ProductItemParams = {
  offset: 0,
  limit: 10,
  sortDir: '',
  sortBy: '',
  keyword: '',
  type: '',
  refId: ''
}
