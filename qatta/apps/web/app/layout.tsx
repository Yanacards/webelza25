import type { Metadata } from 'next';
import '../styles/globals.css';

export const metadata: Metadata = {
  title: 'Qatta | قطّة',
  description: 'Saudi gift contribution platform',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ar" dir="rtl">
      <body className="bg-zinc-100 text-zinc-900">{children}</body>
    </html>
  );
}
