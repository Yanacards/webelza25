import { Body, Controller, Get, Param, Post } from '@nestjs/common';
import { IsArray, IsString, IsUrl } from 'class-validator';
import { WebhookService } from './webhook.service';

class WebhookDto {
  @IsUrl() url!: string;
  @IsArray() events!: string[];
}

@Controller('webhooks')
export class WebhookController {
  constructor(private readonly webhookService: WebhookService) {}
  @Get() list() { return this.webhookService.list(); }
  @Post() create(@Body() dto: WebhookDto) { return this.webhookService.create(dto.url, dto.events); }
  @Post(':id/test') test(@Param('id') id: string) { return { id, queued: true }; }
}
