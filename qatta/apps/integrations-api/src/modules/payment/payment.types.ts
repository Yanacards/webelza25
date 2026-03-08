export type PaymentMethod = 'mada' | 'visa' | 'apple_pay' | 'stc_pay';

export interface InitiatePaymentPayload {
  amount: number;
  currency: 'SAR' | 'USD';
  method: PaymentMethod;
  idempotencyKey: string;
}

export interface PaymentSession { reference: string; checkoutUrl: string; provider: string; }
export interface PaymentStatus { reference: string; status: 'paid' | 'pending' | 'failed'; }
export interface RefundResult { reference: string; refunded: number; status: 'success'; }

export interface IPaymentAdapter {
  name: string;
  initiatePayment(payload: InitiatePaymentPayload): Promise<PaymentSession>;
  verifyPayment(ref: string): Promise<PaymentStatus>;
  refund(ref: string, amount: number): Promise<RefundResult>;
  getSupportedMethods(): PaymentMethod[];
}
