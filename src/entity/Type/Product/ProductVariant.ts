export type ProductVariantItem = {
    name: string;
    sku: string;
    description: string;
    price: number;
    images: {
      id: string;
      image_url: string;
    }[];
};
