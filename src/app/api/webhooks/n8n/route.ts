import { NextRequest, NextResponse } from 'next/server';
import { addDays, isBefore } from 'date-fns';
import { prisma } from '@/lib/prisma';

async function buildReport() {
  const buyers = await prisma.buyer.findMany({ include: { sales: { include: { lot: true, installments: true } } } });
  const nextDueDate = addDays(new Date(), 7);

  const report = buyers.map((buyer) => ({
    buyer,
    sales: buyer.sales.map((sale) => ({
      lot: sale.lot,
      total: sale.totalAmount,
      paid: sale.installments.filter((i) => i.status === 'paga').reduce((acc, i) => acc + Number(i.amount), 0),
      pending: sale.installments.filter((i) => i.status === 'pendente').length,
      overdue: sale.installments.filter((i) => i.status === 'atrasada').length,
      upcoming: sale.installments.filter((i) => isBefore(i.dueDate, nextDueDate) && i.status !== 'paga')
    }))
  }));

  return {
    generatedAt: new Date().toISOString(),
    buyers: report,
    totals: {
      received: report.flatMap((r) => r.sales).reduce((a, s) => a + Number(s.paid), 0),
      overdueInstallments: report.flatMap((r) => r.sales).reduce((a, s) => a + s.overdue, 0)
    }
  };
}

export async function POST(req: NextRequest) {
  const secret = req.headers.get('x-webhook-secret');
  if (secret !== process.env.N8N_WEBHOOK_SECRET) return NextResponse.json({ error: 'unauthorized' }, { status: 401 });

  const report = await buildReport();
  await prisma.webhookLog.create({ data: { source: 'n8n', payload: report, statusCode: 200, success: true } });
  return NextResponse.json(report);
}

export async function GET() {
  const report = await buildReport();
  return NextResponse.json(report);
}
