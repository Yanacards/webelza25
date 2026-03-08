import { WebhookService } from '../src/modules/webhook/webhook.service';

describe('WebhookService', () => {
  it('creates endpoint and signature', () => {
    const service = new WebhookService();
    const endpoint = service.create('https://example.com/hook', ['qatta.created']);
    expect(endpoint.secret.length).toBeGreaterThan(20);
    expect(service.sign(endpoint.secret, { ok: true })).toContain('sha256=');
  });
});
