# Plataforma de Gestão de Vendas de Lotes Urbanos

Stack: Next.js 14 (App Router), TypeScript strict, Tailwind, Prisma/PostgreSQL, NextAuth, Stripe, Anthropic Claude, Zustand, React Query, Zod, date-fns e React Three Fiber.

## Setup

1. Copie `.env.example` para `.env`
2. `npm install`
3. `npx prisma generate && npx prisma migrate dev`
4. `npm run dev`

## Módulos

- Dashboard financeiro com métricas e ações de IA/N8N
- Gestão de lotes com visualização 3D
- Gestão de compradores com criação automática de customer Stripe
- Vendas com geração de parcelas e invoices
- Financeiro com status de parcelas
- Contratos gerados por Claude via API
- Webhooks Stripe e N8N

## Segurança

- NextAuth Credentials + middleware por role
- Rate limit básico em APIs críticas
- Sanitização de inputs string
- Headers de segurança (CSP, X-Frame-Options)
- Logs em `audit_logs` e `webhook_logs`
