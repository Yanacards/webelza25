import { GenericAdapter } from './generic.adapter';

export class NamshiAdapter extends GenericAdapter {
  override name = 'namshi';
  override detect(url: string): boolean { return url.includes('namshi'); }
}
