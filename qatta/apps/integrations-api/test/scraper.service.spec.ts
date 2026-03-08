import { ScraperService } from '../src/modules/scraper/scraper.service';

describe('ScraperService', () => {
  it('returns product data', async () => {
    const service = new ScraperService();
    const data = await service.scrape('https://www.jarir.com/item');
    expect(data.currency).toBe('SAR');
  });
});
