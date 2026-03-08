import { Body, Controller, Get, Post } from '@nestjs/common';
import { IsUrl } from 'class-validator';
import { ScraperService } from './scraper.service';

class ScrapeDto { @IsUrl() url!: string; }

@Controller('scrape')
export class ScraperController {
  constructor(private readonly scraperService: ScraperService) {}

  @Post() scrape(@Body() dto: ScrapeDto) { return this.scraperService.scrape(dto.url); }
  @Get('stores') stores() { return this.scraperService.stores(); }
  @Post('stores/custom') addCustom(@Body() body: Record<string, unknown>) { return { success: true, body }; }
}
