import { IPaymentAdapter, InitiatePaymentPayload, PaymentSession, PaymentStatus, RefundResult } from '../payment.types';

export class MockAdapter implements IPaymentAdapter {
  name = 'mock';
  async initiatePayment(payload: InitiatePaymentPayload): Promise<PaymentSession> {
    return { reference: `mock_${Date.now()}`, checkoutUrl: 'https://checkout.mock/pay', provider: this.name };
  }
  async verifyPayment(ref: string): Promise<PaymentStatus> { return { reference: ref, status: 'paid' }; }
  async refund(ref: string, amount: number): Promise<RefundResult> { return { reference: ref, refunded: amount, status: 'success' }; }
  getSupportedMethods() { return ['mada', 'visa', 'apple_pay', 'stc_pay'] as const; }
}
