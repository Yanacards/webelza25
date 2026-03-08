import { Body, Controller, Get, Param, Post } from '@nestjs/common';
import { IsNumber, IsString, Min } from 'class-validator';
import { PaymentService } from './payment.service';

class InitiateDto {
  @IsNumber() @Min(1) amount!: number;
  @IsString() currency!: 'SAR' | 'USD';
  @IsString() method!: 'mada' | 'visa' | 'apple_pay' | 'stc_pay';
  @IsString() idempotencyKey!: string;
}

@Controller('payment')
export class PaymentController {
  constructor(private readonly paymentService: PaymentService) {}

  @Post('initiate') initiate(@Body() dto: InitiateDto) { return this.paymentService.initiate(dto); }
  @Post('verify') verify(@Body() body: { ref: string }) { return this.paymentService.verify(body.ref); }
  @Post('refund') refund(@Body() body: { ref: string; amount: number }) { return this.paymentService.refund(body.ref, body.amount); }
  @Get('providers') providers() { return this.paymentService.providers(); }
  @Post(':provider/test') test(@Param('provider') provider: string) { return { provider, ok: true, amount: 1, currency: 'SAR' }; }
}
