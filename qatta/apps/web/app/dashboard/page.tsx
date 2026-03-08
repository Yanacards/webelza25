import { Sidebar } from '@/components/layout/sidebar';

const cards = [
  { name: "Noura's Baby Shower", emoji: '🍼', collected: 8200, goal: 12000, daysLeft: 12, contributors: 42, status: 'active' },
  { name: "Sara's Graduation", emoji: '🎓', collected: 15000, goal: 15000, daysLeft: 0, contributors: 63, status: 'completed' },
];

export default function DashboardPage() {
  return (
    <div className="flex">
      <Sidebar />
      <main className="flex-1 p-8 bg-white min-h-screen">
        <h1 className="text-3xl font-bold">Dashboard</h1>
        <div className="grid grid-cols-4 gap-4 mt-6">
          {['Total Collected: 23,200 SAR', 'Contributors: 105', 'Active: 1', 'Completed: 1'].map((v) => (
            <div key={v} className="rounded-xl border p-4">{v}</div>
          ))}
        </div>
        <section className="grid grid-cols-2 gap-5 mt-8">
          {cards.map((card) => (
            <article key={card.name} className="rounded-xl border p-5">
              <h2 className="text-xl font-semibold">{card.emoji} {card.name}</h2>
              <div className="h-2 bg-zinc-200 rounded-full mt-4"><div className="h-2 bg-[#c8ff00] rounded-full" style={{ width: `${Math.min(100, (card.collected / card.goal) * 100)}%` }} /></div>
              <p className="mt-3 text-sm text-zinc-600">{card.collected} / {card.goal} SAR · {card.contributors} contributors · {card.daysLeft} days left</p>
            </article>
          ))}
        </section>
      </main>
    </div>
  );
}
