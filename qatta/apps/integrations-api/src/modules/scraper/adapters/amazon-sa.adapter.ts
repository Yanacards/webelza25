import { GenericAdapter } from './generic.adapter';

export class AmazonSaAdapter extends GenericAdapter {
  override name = 'amazon-sa';
  override detect(url: string): boolean { return url.includes('amazon'); }
}
