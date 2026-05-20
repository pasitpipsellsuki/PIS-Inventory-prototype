# Data Models

All entity interfaces and types live in `src/entity/`. Split into `Type/` (TypeScript types) and `Interface/` (interfaces used by Pinia stores).

## Product (`src/entity/Type/Product/Product.ts`)

```typescript
type ProductType = 'physical' | 'digital' | 'service'

type Product = {
  id: string
  productImage: ImageItem[]
  productName: string
  productCode: string
  productDescription: string
  productPrice: string
  productType: ProductType
  productBarcode: string
  productStock: string
  productDate: string
  productVariantOption: VariantItems[]
  productVariantDetails: ProductVariantDetails[]
  productAction: string
  productUnit: string
  productTags: []
  productSetting: storeSettingItems[]
  refId: string
}
```

## Image Types (`src/entity/Type/Product/`)

```typescript
// Used in Product.productImage and ProductList display
type ImageItem = {
  id_index: number
  id: string
  content: string
  rawPath: string
  image_url?: string         // relative path — use mapFilePathToFullURL() to get full URL
}

// Used in AddProduct/EditProduct store state for upload management
type ProductImage = {
  id: string
  image_url: string
}
```

## Variant Types (`src/entity/Type/Product/`)

```typescript
// Variant option row (variant name + sub-variant values) — used in productVariantOption
type VariantItems = {
  _id: any
  variant: string
  subVariant: any[]
  isErr: boolean
}

// Variant detail row as stored in the DB — used in productVariantDetails
type ProductVariantDetails = {
  id: string
  name: string
  sku: string
  price: number
  images: { id: string; image_url: string; images_index: number }[]
  barcode: string
  stock: number
  available: boolean
  variant_combination: { key: string; value: string }[]
  isFromDB: boolean
}

// Variant row in the Add/Edit form UI — used in AddProductState.productVariant
type ProductVariantItem = {
  name: string
  sku: string
  barcode: string
  price: any
  stock: string
  images: { id: string; image_url: string }[]
  skuError: boolean
  skuErrorlengthLessThan2: boolean
  skuErrorlengthMoreThan30: boolean
  skuErroridenticalProductCode: boolean
  skuErroridenticalProductCodeInTable: boolean
  priceError: boolean
  priceExceedError: boolean
  variant_combination: { key: string; value: string }[]
  isFromDB: boolean
  available: boolean
}
```

## Product List State (`src/entity/Interface/PiniaStore/listProductState.ts`)

```typescript
// Filter params — also used as query builder for the API call
interface ProductItemParams {
  offset: number
  limit: number
  sortDir: string
  sortBy: string
  keyword: string
  type: string
  refId: string
}

interface ListProductState {
  productItem: Product[]
  productItemById: Product         // current product being viewed/edited
  productItemTotal: number
  currentPage: number
  productFilter: ProductItemParams
  isOpenToastDeleteProduct: boolean
  isToastErrorDeleteProduct: boolean
}
```

## Permission (`src/entity/Interface/PiniaStore/permissionState.ts`)

```typescript
enum PermissionListEnum {
  VIEW = 'view',
  CREATE = 'create',
  UPDATE = 'update',
  DELETE = 'delete'
}

interface PermissionState {
  permissions: string[]
}
```

## Iframe Store State

```typescript
interface IframeState {
  appName: string        // non-empty = embedded/iframe mode
  refId: string          // required for all API calls; set from ?ref_id= query param at runtime
  pageAddProduct: string // parent page name to redirect when adding product
  pageMyProduct: string  // parent page name to redirect to product list
}
```

## Event Topics (`src/entity/event/topics.ts`)

```typescript
// Outgoing — Theme
THEME_UPDATE: 'pis.theme.update'

// Outgoing — Modal
PRODUCT_CONFLICT_VERSION: 'pis.product.conflict.version'
MODAL_DELETE_PRODUCT: 'pis.product.list.remove'
MODAL_DELETE_SETTING: 'pis.product.setting'
MODAL_DELETE_VARIANT: 'pis.product.variant'
MODAL_CANCEL_ADD_PRODUCT: 'pis.product.cancel.add'
MODAL_CANCEL_EDIT_PRODUCT: 'pis.product.cancel.edit'

// Outgoing — Toast
TOAST_DELETE_PRODUCT: 'pis.product.remove'
TOAST_CREATE_PRODUCT: 'pis.product.create'
TOAST_UPDATE_PRODUCT: 'pis.product.create'   // same value by design (requirement)

// Outgoing — Navigation
REDIRECT_PARENT: 'pis.product.redirect'

// Outgoing — Query String
SET_QUERY_STRING_PRODUCT_LIST: 'pis.product.set.querystring'

// Incoming (Parent → PIS)
PRODUCT_SETTING_REPLY: 'sellercenter.product.setting.reply'
PRODUCT_VARIANT_REPLY: 'sellercenter.product.variant.reply'
PRODUCT_REMOVE_REPLY: 'sellercenter.product.list.remove.reply'
REDIRECT_INSIDE_IFRAME: 'sellercenter.product.redirect'
RECEIVE_QUERY_STRING_PRODUCT_LIST: 'pis.product.receive.querystring'
```
