export interface ProductRequestBody {
    name: string,
    code: string,
    description: string,
    price: string,
    categoryId: string,
    sku: string,
    images: [
        {
            id: string,
            url: string
        }
    ],
    metaData: {}
  
}