import { prisma } from '@/lib/prisma';
import { Table } from '@/components/ui/table';

export default async function CompradoresPage() {
  const buyers = await prisma.buyer.findMany({ include: { sales: { include: { lot: true, installments: true } } } });
  return (
    <div className="space-y-4">
      <h2 className="text-2xl font-bold">Compradores</h2>
      <Table>
        <thead><tr><th>Nome</th><th>CPF/CNPJ</th><th>Email</th><th>Histórico</th></tr></thead>
        <tbody>
          {buyers.map((buyer) => (
            <tr key={buyer.id} className="border-t">
              <td>{buyer.name}</td>
              <td>{buyer.cpfCnpj}</td>
              <td>{buyer.email}</td>
              <td>{buyer.sales.length} lotes / {buyer.sales.flatMap((s) => s.installments).length} parcelas</td>
            </tr>
          ))}
        </tbody>
      </Table>
    </div>
  );
}
