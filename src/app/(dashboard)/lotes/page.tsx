'use client';

import { useEffect, useState } from 'react';
import { AppDialog } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { LotViewer } from '@/components/3d/LotViewer';

type Lot = { id: string; number: string; block: string; area: number; price: number; status: 'disponivel' | 'reservado' | 'vendido' | 'indisponivel'; coordX: number; coordY: number; coordZ: number; sale?: { buyer?: { name: string } } };

export default function LotesPage() {
  const [lots, setLots] = useState<Lot[]>([]);
  const [selected, setSelected] = useState<Lot | null>(null);

  useEffect(() => {
    fetch('/api/lots').then((r) => r.json()).then(setLots);
  }, []);

  return (
    <div className="space-y-4">
      <h2 className="text-2xl font-bold">Lotes e Mapa 3D</h2>
      <LotViewer
        lots={lots.map((lot) => ({ ...lot, buyerName: lot.sale?.buyer?.name }))}
        onSelect={setSelected as never}
      />
      {selected && (
        <AppDialog
          trigger={<Button>Detalhes do lote {selected.number}</Button>}
          title={`Lote ${selected.number} - Quadra ${selected.block}`}
          content={
            <div className="space-y-2 text-sm">
              <p>Área: {selected.area}m²</p>
              <p>Preço: R$ {selected.price}</p>
              <p>Status: {selected.status}</p>
              <p>Comprador: {selected.sale?.buyer?.name ?? 'N/A'}</p>
            </div>
          }
        />
      )}
    </div>
  );
}
