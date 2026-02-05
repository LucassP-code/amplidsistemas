import { z } from 'zod';

export const cpfCnpjSchema = z
  .string()
  .min(11)
  .max(18)
  .refine((v) => /^\d{11}$|^\d{14}$/.test(v.replace(/\D/g, '')), 'CPF/CNPJ inválido');

export const lotSchema = z.object({
  number: z.string().min(1),
  block: z.string().min(1),
  area: z.number().positive(),
  price: z.number().positive(),
  status: z.enum(['disponivel', 'reservado', 'vendido', 'indisponivel']),
  coordX: z.number(),
  coordY: z.number(),
  coordZ: z.number(),
  projectId: z.string().min(1)
});

export const buyerSchema = z.object({
  name: z.string().min(3),
  cpfCnpj: cpfCnpjSchema,
  email: z.string().email(),
  phone: z.string().min(8),
  address: z.string().min(10),
  maritalStatus: z.string().min(2),
  profession: z.string().min(2),
  monthlyIncome: z.number().nonnegative()
});

export const saleSchema = z.object({
  lotId: z.string().min(1),
  buyerId: z.string().min(1),
  paymentType: z.enum(['avista', 'parcelado', 'financiado', 'misto']),
  totalAmount: z.number().positive(),
  downPayment: z.number().nonnegative(),
  installments: z.array(
    z.object({
      number: z.number().int().positive(),
      amount: z.number().positive(),
      dueDate: z.string().datetime()
    })
  )
});
