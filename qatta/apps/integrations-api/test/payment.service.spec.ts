import { PaymentService } from '../src/modules/payment/payment.service';

describe('PaymentService', () => {
  it('initiates payment', async () => {
    const service = new PaymentService();
    const session = await service.initiate({ amount: 10, currency: 'SAR', method: 'mada', idempotencyKey: 'k1' });
    expect(session.provider).toBe('fortpay');
  });
});
