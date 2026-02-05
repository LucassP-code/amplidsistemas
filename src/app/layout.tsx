import './globals.css';
import { ReactNode } from 'react';
import { AppQueryProvider } from '@/components/query-provider';

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="pt-BR">
      <body><AppQueryProvider>{children}</AppQueryProvider></body>
    </html>
  );
}
