export interface ProductData {
  title: string;
  titleAr: string;
  price: number;
  currency: string;
  imageUrl: string;
  storeName: string;
  storeNameAr: string;
  productId: string;
  availability: string;
}

export interface IStoreAdapter {
  name: string;
  detect(url: string): boolean;
  scrape(url: string): Promise<ProductData>;
}
