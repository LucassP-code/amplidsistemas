import { NextRequest, NextResponse } from 'next/server';
import { stripe } from '@/lib/stripe';
import { prisma } from '@/lib/prisma';

export async function POST(req: NextRequest) {
  const body = await req.text();
  const signature = req.headers.get('stripe-signature');

  try {
    const event = stripe.webhooks.constructEvent(body, signature ?? '', process.env.STRIPE_WEBHOOK_SECRET ?? '');
    if (event.type === 'invoice.paid') {
      const invoice = event.data.object;
      const installmentId = invoice.metadata.installmentId;
      await prisma.installment.update({ where: { id: installmentId }, data: { status: 'paga', paidAt: new Date() } });
    }

    if (event.type === 'invoice.payment_failed') {
      const invoice = event.data.object;
      const installmentId = invoice.metadata.installmentId;
      await prisma.installment.update({ where: { id: installmentId }, data: { status: 'atrasada' } });
    }

    await prisma.webhookLog.create({ data: { source: 'stripe', payload: JSON.parse(body), statusCode: 200, success: true } });
    return NextResponse.json({ received: true });
  } catch (error) {
    await prisma.webhookLog.create({ data: { source: 'stripe', payload: { raw: body }, statusCode: 400, success: false } });
    return NextResponse.json({ error: 'invalid webhook' }, { status: 400 });
  }
}
