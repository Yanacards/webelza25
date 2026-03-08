import { GenericAdapter } from './generic.adapter';

export class JarirAdapter extends GenericAdapter {
  override name = 'jarir';
  override detect(url: string): boolean { return url.includes('jarir'); }
}
