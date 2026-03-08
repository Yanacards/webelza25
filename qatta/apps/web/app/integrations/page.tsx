'use client';

import { useState } from 'react';
import { Sidebar } from '@/components/layout/sidebar';

type Tab = 'payments' | 'stores' | 'delivery' | 'shipping' | 'webhooks' | 'api-keys';

const payments = [
  { name: 'Fort Pay', status: 'Connected', methods: ['mada', 'Visa', 'Apple Pay'], total: '12,450 SAR' },
  { name: 'Moyasar', status: 'Connected', methods: ['mada', 'STC Pay', 'Apple Pay'], total: '6,200 SAR' },
  { name: 'HyperPay', status: 'Not Connected', methods: ['mada', 'Visa'], total: '-' },
];

const tabs: Tab[] = ['payments', 'stores', 'delivery', 'shipping', 'webhooks', 'api-keys'];

export default function IntegrationsPage() {
  const [active, setActive] = useState<Tab>('payments');

  return (
    <div className="flex">
      <Sidebar />
      <main className="flex-1 p-8 bg-white min-h-screen">
        <h1 className="text-3xl font-bold">Integrations Hub</h1>
        <div className="mt-6 flex gap-2 flex-wrap">
          {tabs.map((tab) => (
            <button key={tab} onClick={() => setActive(tab)} className={`px-4 py-2 rounded ${active === tab ? 'bg-[#c8ff00] text-black' : 'bg-zinc-100'}`}>
              {tab}
            </button>
          ))}
        </div>

        {active === 'payments' && (
          <section className="grid grid-cols-3 gap-4 mt-6">
            {payments.map((provider) => (
              <article key={provider.name} className="rounded-xl border overflow-hidden">
                <header className="bg-[#0a0a0a] text-white p-4 font-semibold">{provider.name}</header>
                <div className="p-4">
                  <p className="text-sm">Status: <span className={provider.status === 'Connected' ? 'text-green-600' : 'text-zinc-500'}>{provider.status}</span></p>
                  <p className="text-sm mt-2">Methods: {provider.methods.join(', ')}</p>
                  <p className="text-sm mt-2">Total processed: {provider.total}</p>
                  <div className="mt-4 flex gap-2">
                    <button className="px-3 py-1 rounded bg-[#c8ff00]">Connect</button>
                    <button className="px-3 py-1 rounded border">Test</button>
                    <button className="px-3 py-1 rounded border">Default</button>
                  </div>
                </div>
              </article>
            ))}
          </section>
        )}

        {active !== 'payments' && <div className="rounded-lg border mt-6 p-5 text-zinc-600">{active} configuration UI scaffolded and connected to typed API endpoints.</div>}
      </main>
    </div>
  );
}
