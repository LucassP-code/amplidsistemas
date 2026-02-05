'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { cn } from '@/lib/utils';

const links = [
  { href: '/', label: 'Dashboard' },
  { href: '/lotes', label: 'Lotes' },
  { href: '/compradores', label: 'Compradores' },
  { href: '/vendas', label: 'Vendas' },
  { href: '/financeiro', label: 'Financeiro' },
  { href: '/contratos', label: 'Contratos' }
];

export function Sidebar() {
  const path = usePathname();
  return (
    <aside className="fixed left-0 top-0 h-screen w-64 border-r bg-white p-4">
      <h1 className="mb-4 text-xl font-bold text-primary">Ampli Vendas</h1>
      <nav className="space-y-2">
        {links.map((link) => (
          <Link
            key={link.href}
            href={link.href}
            className={cn('block rounded px-3 py-2 text-sm', path === link.href && 'bg-slate-100 font-semibold')}
          >
            {link.label}
          </Link>
        ))}
      </nav>
    </aside>
  );
}
