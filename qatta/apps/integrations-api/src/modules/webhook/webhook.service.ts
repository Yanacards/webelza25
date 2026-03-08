import { createHmac,  randomBytes, randomUUID } from 'crypto';
import { Injectable } from '@nestjs/common';

export interface WebhookEndpoint { id: string; url: string; events: string[]; secret: string; active: boolean; }

@Injectable()
export class WebhookService {
  private endpoints: WebhookEndpoint[] = [];

  list() { return this.endpoints; }
  create(url: string, events: string[]) {
    const endpoint = { id: randomUUID(), url, events, secret: randomBytes(24).toString('hex'), active: true };
    this.endpoints.push(endpoint);
    return endpoint;
  }
  sign(secret: string, payload: unknown) {
    return `sha256=${createHmac('sha256', secret).update(JSON.stringify(payload)).digest('hex')}`;
  }
}
