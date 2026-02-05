import { prisma } from '@/lib/prisma';
import { isBefore } from 'date-fns';

export default async function FinanceiroPage() {
  const installments = await prisma.installment.findMany({ include: { sale: { include: { buyer: true } } } });
  const today = new Date();

  return (
    <div className="space-y-4">
      <h2 className="text-2xl font-bold">Controle Financeiro</h2>
      <div className="rounded border bg-white p-4">
        {installments.map((inst) => (
          <div key={inst.id} className="flex justify-between border-b py-2 text-sm">
            <span>{inst.sale.buyer.name} • Parcela {inst.number}</span>
            <span>
              R$ {String(inst.amount)} • {inst.status} {inst.status !== 'paga' && isBefore(inst.dueDate, today) ? '(Atrasada)' : ''}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
