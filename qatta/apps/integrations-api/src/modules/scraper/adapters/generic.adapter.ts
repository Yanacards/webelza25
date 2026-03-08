import { IStoreAdapter, ProductData } from '../scraper.types';

export class GenericAdapter implements IStoreAdapter {
  name = 'generic';
  detect(): boolean { return true; }
  async scrape(url: string): Promise<ProductData> {
    return { title: 'Sample Product', titleAr: 'منتج تجريبي', price: 199, currency: 'SAR', imageUrl: 'https://example.com/image.jpg', storeName: 'Generic', storeNameAr: 'متجر عام', productId: Buffer.from(url).toString('base64').slice(0, 10), availability: 'in_stock' };
  }
}
