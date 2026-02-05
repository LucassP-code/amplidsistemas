import { NextRequest } from 'next/server';

export async function getJson<T>(req: NextRequest): Promise<T> {
  const data = (await req.json()) as T;
  return JSON.parse(JSON.stringify(data));
}

export function safeString(v: string) {
  return v.replace(/[<>]/g, '').trim();
}
