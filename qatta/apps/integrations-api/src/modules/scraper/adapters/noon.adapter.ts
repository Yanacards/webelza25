import { GenericAdapter } from './generic.adapter';

export class NoonAdapter extends GenericAdapter {
  override name = 'noon';
  override detect(url: string): boolean { return url.includes('noon'); }
}
