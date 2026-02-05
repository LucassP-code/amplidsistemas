import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { buyerSchema } from '@/lib/schemas';
import { checkRateLimit } from '@/lib/rate-limit';
import { getJson, safeString } from '@/lib/http';
import { stripe } from '@/lib/stripe';

export async function GET() {
  const buyers = await prisma.buyer.findMany({ include: { sales: true, payments: true } });
  return NextResponse.json(buyers);
}

export async function POST(req: NextRequest) {
  if (!checkRateLimit(`buyers:${req.ip ?? 'anon'}`)) return NextResponse.json({ error: 'Too many requests' }, { status: 429 });
  const body = await getJson<unknown>(req);
  const parsed = buyerSchema.parse(body);

  const customer = await stripe.customers.create({
    name: parsed.name,
    email: parsed.email,
    phone: parsed.phone
  });

  const buyer = await prisma.buyer.create({
    data: {
      ...parsed,
      name: safeString(parsed.name),
      profession: safeString(parsed.profession),
      stripeCustomerId: customer.id,
      monthlyIncome: parsed.monthlyIncome
    }
  });

  return NextResponse.json(buyer, { status: 201 });
}
