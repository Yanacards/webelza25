import { Injectable, ConflictException } from '@nestjs/common';
import { FortpayAdapter } from './adapters/fortpay.adapter';
import { HyperpayAdapter } from './adapters/hyperpay.adapter';
import { MockAdapter } from './adapters/mock.adapter';
import { MoyasarAdapter } from './adapters/moyasar.adapter';
import { StripeAdapter } from './adapters/stripe.adapter';
import { InitiatePaymentPayload } from './payment.types';

@Injectable()
export class PaymentService {
  private adapters = [new FortpayAdapter(), new MoyasarAdapter(), new HyperpayAdapter(), new StripeAdapter(), new MockAdapter()];
  private idempotency = new Set<string>();

  async initiate(payload: InitiatePaymentPayload) {
    if (this.idempotency.has(payload.idempotencyKey)) throw new ConflictException('Duplicate idempotency key');
    this.idempotency.add(payload.idempotencyKey);
    return this.adapters[0].initiatePayment(payload);
  }
  async verify(ref: string) { return this.adapters[0].verifyPayment(ref); }
  async refund(ref: string, amount: number) { return this.adapters[0].refund(ref, amount); }
  providers() { return this.adapters.map((a) => ({ name: a.name, methods: a.getSupportedMethods() })); }
}
