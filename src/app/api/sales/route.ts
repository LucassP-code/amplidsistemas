import { NextRequest, NextResponse } from 'next/server';
import { addMonths } from 'date-fns';
import { prisma } from '@/lib/prisma';
import { saleSchema } from '@/lib/schemas';
import { getJson } from '@/lib/http';
import { stripe } from '@/lib/stripe';

export async function GET() {
  const sales = await prisma.sale.findMany({
    include: { lot: true, buyer: true, installments: true, contract: true }
  });
  return NextResponse.json(sales);
}

export async function POST(req: NextRequest) {
  const body = await getJson<unknown>(req);
  const parsed = saleSchema.parse(body);
  const outstanding = parsed.totalAmount - parsed.downPayment;

  const sale = await prisma.sale.create({
    data: {
      lotId: parsed.lotId,
      buyerId: parsed.buyerId,
      paymentType: parsed.paymentType,
      totalAmount: parsed.totalAmount,
      downPayment: parsed.downPayment,
      outstanding,
      installments: {
        create: parsed.installments.map((i) => ({ number: i.number, amount: i.amount, dueDate: i.dueDate }))
      }
    },
    include: { buyer: true, installments: true }
  });

  if (sale.downPayment.gt(0) && sale.buyer.stripeCustomerId) {
    const intent = await stripe.paymentIntents.create({
      amount: Number(sale.downPayment) * 100,
      currency: 'brl',
      customer: sale.buyer.stripeCustomerId,
      automatic_payment_methods: { enabled: true }
    });
    await prisma.sale.update({ where: { id: sale.id }, data: { stripeIntentId: intent.id } });
  }

  await Promise.all(
    sale.installments.map((inst, index) =>
      stripe.invoices
        .create({
          customer: sale.buyer.stripeCustomerId ?? undefined,
          collection_method: 'send_invoice',
          days_until_due: 5,
          metadata: { installmentId: inst.id, saleId: sale.id, dueMonth: String(index + 1) }
        })
        .then((invoice) => prisma.installment.update({ where: { id: inst.id }, data: { stripeInvoiceId: invoice.id, dueDate: addMonths(new Date(), index + 1) } }))
    )
  );

  await prisma.lot.update({ where: { id: sale.lotId }, data: { status: 'vendido' } });

  return NextResponse.json(sale, { status: 201 });
}
