import Link from 'next/link';

export default function HomePage() {
  return (
    <main className="min-h-screen bg-[#0a0a0a] text-white p-10">
      <h1 className="text-4xl font-bold">Qatta قطّة</h1>
      <p className="mt-4 max-w-2xl text-zinc-300">A premium wishlist + crowdfunding experience for gifting in Saudi Arabia.</p>
      <div className="mt-8 flex gap-3">
        <Link href="/dashboard" className="rounded-md bg-[#c8ff00] text-black px-5 py-2 font-semibold">Dashboard</Link>
        <Link href="/integrations" className="rounded-md border border-zinc-500 px-5 py-2">Integrations</Link>
      </div>
    </main>
  );
}
