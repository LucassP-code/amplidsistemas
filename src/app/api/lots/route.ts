import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { lotSchema } from '@/lib/schemas';
import { checkRateLimit } from '@/lib/rate-limit';
import { getJson, safeString } from '@/lib/http';

export async function GET() {
  const lots = await prisma.lot.findMany({ include: { sale: { include: { buyer: true } } } });
  return NextResponse.json(lots);
}

export async function POST(req: NextRequest) {
  if (!checkRateLimit(`lots:${req.ip ?? 'anon'}`)) return NextResponse.json({ error: 'Too many requests' }, { status: 429 });
  const body = await getJson<unknown>(req);
  const parsed = lotSchema.parse(body);
  const lot = await prisma.lot.create({
    data: {
      ...parsed,
      number: safeString(parsed.number),
      block: safeString(parsed.block),
      price: parsed.price
    }
  });
  return NextResponse.json(lot, { status: 201 });
}
