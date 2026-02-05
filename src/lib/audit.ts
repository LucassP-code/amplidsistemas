import { prisma } from '@/lib/prisma';

export async function auditLog(params: {
  userId?: string;
  action: string;
  entity: string;
  entityId: string;
  metadata?: Record<string, unknown>;
}) {
  await prisma.auditLog.create({ data: params });
}
