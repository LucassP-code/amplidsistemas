import { prisma } from '@/lib/prisma';

export default async function ContratosPage() {
  const contracts = await prisma.contract.findMany({ include: { sale: { include: { buyer: true, lot: true } } } });
  return (
    <div className="space-y-4">
      <h2 className="text-2xl font-bold">Contratos</h2>
      {contracts.map((contract) => (
        <div key={contract.id} className="rounded border bg-white p-4">
          <h3 className="font-semibold">{contract.title}</h3>
          <p className="text-sm">Venda: {contract.sale.id} • Comprador: {contract.sale.buyer.name} • Lote: {contract.sale.lot.number}</p>
          <pre className="mt-2 max-h-48 overflow-auto rounded bg-slate-100 p-2 text-xs">{contract.renderedText}</pre>
        </div>
      ))}
    </div>
  );
}
