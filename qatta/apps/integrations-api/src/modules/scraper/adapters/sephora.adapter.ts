import { GenericAdapter } from './generic.adapter';

export class SephoraAdapter extends GenericAdapter {
  override name = 'sephora';
  override detect(url: string): boolean { return url.includes('sephora'); }
}
