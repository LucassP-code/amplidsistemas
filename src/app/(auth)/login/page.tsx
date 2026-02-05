'use client';

import { signIn } from 'next-auth/react';
import { useState } from 'react';
import { Button } from '@/components/ui/button';

export default function LoginPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  return (
    <div className="flex min-h-screen items-center justify-center">
      <form
        onSubmit={async (e) => {
          e.preventDefault();
          await signIn('credentials', { email, password, callbackUrl: '/' });
        }}
        className="w-full max-w-md space-y-4 rounded border bg-white p-6"
      >
        <h1 className="text-xl font-semibold">Login</h1>
        <input className="w-full rounded border p-2" placeholder="Email" onChange={(e) => setEmail(e.target.value)} />
        <input type="password" className="w-full rounded border p-2" placeholder="Senha" onChange={(e) => setPassword(e.target.value)} />
        <Button type="submit" className="w-full">Entrar</Button>
      </form>
    </div>
  );
}
