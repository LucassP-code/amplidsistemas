import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';

export async function POST(req: NextRequest) {
  const { rows } = (await req.json()) as { rows: Array<Record<string, string | number>> };
  const created = await prisma.$transaction(
    rows.map((row) =>
      prisma.lot.create({
        data: {
          number: String(row.numero),
          block: String(row.quadra),
          area: Number(row.area),
          price: Number(row.preco),
          status: 'disponivel',
          coordX: Number(row.coordX),
          coordY: Number(row.coordY),
          coordZ: Number(row.coordZ),
          projectId: String(row.projectId)
        }
      })
    )
  );
  return NextResponse.json({ imported: created.length });
}
