import { GenericAdapter } from './generic.adapter';

export class IkeaAdapter extends GenericAdapter {
  override name = 'ikea';
  override detect(url: string): boolean { return url.includes('ikea'); }
}
