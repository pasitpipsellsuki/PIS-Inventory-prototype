export type ProductVariantItem = {
    name: string;
    variantSKU: string;
    description: string;
    variantPrice: number;
    variantImage: {
      id: string;
      imageurl: string;
    }[];
};
