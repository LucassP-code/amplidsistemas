import { NextResponse } from 'next/server';

export async function GET() {
  // endpoint para ser chamado por cron externo às 8h.
  const result = await fetch(`${process.env.APP_URL}/api/webhooks/n8n`, {
    method: 'POST',
    headers: { 'x-webhook-secret': process.env.N8N_WEBHOOK_SECRET ?? '' }
  });
  return NextResponse.json({ status: result.status });
}
