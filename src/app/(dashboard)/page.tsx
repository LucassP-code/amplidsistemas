import { prisma } from '@/lib/prisma';
import { MetricCard } from '@/components/dashboard/metric-card';
import { Button } from '@/components/ui/button';

export default async function DashboardPage() {
  const [sales, installments] = await Promise.all([
    prisma.sale.findMany({ include: { installments: true } }),
    prisma.installment.findMany()
  ]);
  const totalSales = sales.reduce((acc, sale) => acc + Number(sale.totalAmount), 0);
  const received = installments.filter((i) => i.status === 'paga').reduce((acc, i) => acc + Number(i.amount), 0);
  const receivable = installments.filter((i) => i.status !== 'paga').reduce((acc, i) => acc + Number(i.amount), 0);
  const delinquency = installments.length ? ((installments.filter((i) => i.status === 'atrasada').length / installments.length) * 100).toFixed(2) : '0';

  return (
    <div className="space-y-6">
      <h2 className="text-2xl font-bold">Dashboard Financeiro</h2>
      <div className="grid gap-4 md:grid-cols-4">
        <MetricCard title="Vendas Totais" value={`R$ ${totalSales.toFixed(2)}`} />
        <MetricCard title="Recebido" value={`R$ ${received.toFixed(2)}`} />
        <MetricCard title="A Receber" value={`R$ ${receivable.toFixed(2)}`} />
        <MetricCard title="Inadimplência" value={`${delinquency}%`} />
      </div>
      <div className="flex gap-3">
        <form action="/api/webhooks/n8n" method="get"><Button type="submit">Enviar relatório N8N</Button></form>
        <form action="/api/analytics" method="post"><Button type="submit">Análise Inteligente</Button></form>
      </div>
    </div>
  );
}
