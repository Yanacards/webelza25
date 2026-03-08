import { Controller, Get } from '@nestjs/common';

@Controller('health')
export class HealthController {
  @Get() overall() { return { status: 'ok' }; }
  @Get('db') db() { return { status: 'ok' }; }
  @Get('redis') redis() { return { status: 'ok' }; }
  @Get('adapters') adapters() { return { payment: 'ok', scraper: 'ok', webhook: 'ok' }; }
}
