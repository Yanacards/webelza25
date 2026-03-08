import { Module } from '@nestjs/common';
import { PaymentModule } from './modules/payment/payment.module';
import { ScraperModule } from './modules/scraper/scraper.module';
import { WebhookModule } from './modules/webhook/webhook.module';
import { HealthModule } from './modules/health/health.module';

@Module({
  imports: [PaymentModule, ScraperModule, WebhookModule, HealthModule],
})
export class AppModule {}
