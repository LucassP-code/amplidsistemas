import { NextRequest, NextResponse } from 'next/server';
import { anthropic } from '@/lib/anthropic';
import { prisma } from '@/lib/prisma';

const CLAUDE_PROMPT =
  'Gere um contrato de compra e venda de lote urbano juridicamente válido seguindo Código Civil Brasileiro, Lei 6.766/1979, normas ABNT. Inclua: qualificação completa das partes, descrição do lote com matrícula e confrontações, preço e forma de pagamento detalhados, cláusulas de obrigações, inadimplência, rescisão e foro. Use linguagem jurídica formal. Dados: ';

export async function POST(req: NextRequest) {
  const payload = await req.json();
  const completion = await anthropic.messages.create({
    model: 'claude-3-5-sonnet-20241022',
    max_tokens: 3000,
    messages: [{ role: 'user', content: `${CLAUDE_PROMPT}${JSON.stringify(payload)}` }]
  });

  const text = completion.content[0]?.type === 'text' ? completion.content[0].text : '{}';
  const parsed = JSON.parse(text);

  const contract = await prisma.contract.upsert({
    where: { saleId: payload.saleId },
    create: {
      saleId: payload.saleId,
      title: parsed.titulo ?? 'Contrato de Compra e Venda',
      contentJson: parsed,
      renderedText: JSON.stringify(parsed, null, 2)
    },
    update: {
      title: parsed.titulo ?? 'Contrato de Compra e Venda',
      contentJson: parsed,
      renderedText: JSON.stringify(parsed, null, 2)
    }
  });

  return NextResponse.json(contract);
}
