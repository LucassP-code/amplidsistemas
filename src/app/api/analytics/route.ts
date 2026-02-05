import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { anthropic } from '@/lib/anthropic';

export async function POST() {
  const sales = await prisma.sale.findMany({ include: { installments: true, buyer: true, lot: true } });
  const prompt = `Analise estes dados financeiros de lotes urbanos e retorne riscos, tendências e recomendações: ${JSON.stringify(sales)}`;
  const completion = await anthropic.messages.create({
    model: 'claude-3-5-sonnet-20241022',
    max_tokens: 1200,
    messages: [{ role: 'user', content: prompt }]
  });

  const result = completion.content[0]?.type === 'text' ? completion.content[0].text : 'Sem análise';
  return NextResponse.json({ analysis: result, createdAt: new Date().toISOString() });
}
