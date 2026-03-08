import { Injectable, TooManyRequestsException } from '@nestjs/common';
import { AmazonSaAdapter } from './adapters/amazon-sa.adapter';
import { GenericAdapter } from './adapters/generic.adapter';
import { IkeaAdapter } from './adapters/ikea.adapter';
import { JarirAdapter } from './adapters/jarir.adapter';
import { NamshiAdapter } from './adapters/namshi.adapter';
import { NoonAdapter } from './adapters/noon.adapter';
import { SephoraAdapter } from './adapters/sephora.adapter';

@Injectable()
export class ScraperService {
  private adapters = [new JarirAdapter(), new AmazonSaAdapter(), new NoonAdapter(), new SephoraAdapter(), new IkeaAdapter(), new NamshiAdapter(), new GenericAdapter()];
  private domainHits = new Map<string, number[]>();

  async scrape(url: string) {
    const domain = new URL(url).hostname;
    const hits = this.domainHits.get(domain) ?? [];
    const now = Date.now();
    const withinMinute = hits.filter((h) => now - h < 60_000);
    if (withinMinute.length >= 10) throw new TooManyRequestsException('Domain rate limit exceeded');
    withinMinute.push(now); this.domainHits.set(domain, withinMinute);

    const adapter = this.adapters.find((a) => a.detect(url)) ?? this.adapters[this.adapters.length - 1];
    return adapter.scrape(url);
  }

  stores() { return this.adapters.map((a) => ({ slug: a.name, status: 'active' })); }
}
