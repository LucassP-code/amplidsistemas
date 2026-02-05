import { prisma } from '@/lib/prisma';
import { Button } from '@/components/ui/button';

export default async function VendasPage() {
  const sales = await prisma.sale.findMany({ include: { lot: true, buyer: true, installments: true } });
  return (
    <div className="space-y-4">
      <h2 className="text-2xl font-bold">Vendas</h2>
      {sales.map((sale) => (
        <div key={sale.id} className="rounded border bg-white p-4">
          <p>Lote {sale.lot.number} • {sale.buyer.name} • {sale.status}</p>
          <p>Total R$ {String(sale.totalAmount)} • Entrada R$ {String(sale.downPayment)} • Saldo R$ {String(sale.outstanding)}</p>
          <form action="/api/contracts/generate" method="post" className="mt-2">
            <input type="hidden" name="saleId" value={sale.id} />
            <Button type="submit">Gerar Contrato</Button>
          </form>
        </div>
      ))}
    </div>
  );
}
