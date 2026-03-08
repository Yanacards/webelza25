'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';

const links = [
  ['Home', '/dashboard'],
  ['My Qattas', '/dashboard'],
  ['Analytics', '/analytics'],
  ['Notifications', '/notifications'],
  ['Settings', '/settings'],
  ['Integrations', '/integrations'],
];

export function Sidebar() {
  const pathname = usePathname();
  return (
    <aside className="w-72 bg-[#0a0a0a] text-white min-h-screen p-6">
      <h2 className="text-2xl font-bold">قطّة Qatta</h2>
      <nav className="mt-8 space-y-2">
        {links.map(([label, href]) => (
          <Link key={href} href={href} className={`block rounded px-3 py-2 ${pathname === href ? 'bg-[#c8ff00] text-black font-semibold' : 'text-zinc-300'}`}>
            {label}
          </Link>
        ))}
      </nav>
    </aside>
  );
}
