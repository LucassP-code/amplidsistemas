'use client';

import { Canvas } from '@react-three/fiber';
import { OrbitControls } from '@react-three/drei';

type Lot = { id: string; number: string; status: 'disponivel' | 'reservado' | 'vendido' | 'indisponivel'; coordX: number; coordY: number; coordZ: number; area: number; price: number; buyerName?: string };

const statusColor = {
  disponivel: '#10b981',
  reservado: '#facc15',
  vendido: '#ef4444',
  indisponivel: '#9ca3af'
};

export function LotViewer({ lots, onSelect }: { lots: Lot[]; onSelect: (lot: Lot) => void }) {
  return (
    <div className="h-[480px] w-full rounded border bg-white">
      <Canvas camera={{ position: [20, 20, 20], fov: 45 }}>
        <ambientLight intensity={0.7} />
        <directionalLight position={[10, 10, 10]} />
        {lots.map((lot) => (
          <mesh
            key={lot.id}
            position={[lot.coordX, lot.coordY, lot.coordZ]}
            onClick={() => onSelect(lot)}
          >
            <boxGeometry args={[2, 0.5, 3]} />
            <meshStandardMaterial color={statusColor[lot.status]} />
          </mesh>
        ))}
        <gridHelper args={[100, 100]} />
        <OrbitControls enablePan enableRotate enableZoom />
      </Canvas>
    </div>
  );
}
