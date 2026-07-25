import { z } from 'zod'

export const leadFormSchema = z.object({
  name: z
    .string()
    .min(2, 'Name must be at least 2 characters')
    .max(100, 'Name must be less than 100 characters')
    .transform((val) => val.trim().replace(/<[^>]*>/g, '')),
  email: z
    .string()
    .email('Please enter a valid email address')
    .max(255, 'Email must be less than 255 characters')
    .transform((val) => val.trim().toLowerCase()),
  budget: z.enum(['£500-£1000', '£1000-£3000', '£3000-£5000', '£5000+'], {
    message: 'Please select a budget range',
  }),
  message: z
    .string()
    .min(10, 'Message must be at least 10 characters')
    .max(1000, 'Message must be less than 1000 characters')
    .transform((val) => val.trim().replace(/<[^>]*>/g, '')),
})

export const leadUpdateSchema = z.object({
  status: z.enum(['NEW', 'CONTACTED', 'CLOSED']),
})

export const leadQuerySchema = z.object({
  page: z.coerce.number().min(1).default(1),
  limit: z.coerce.number().min(1).max(100).default(10),
  search: z.string().optional(),
  status: z.enum(['NEW', 'CONTACTED', 'CLOSED']).optional(),
  sortBy: z.enum(['createdAt', 'name', 'email', 'status']).default('createdAt'),
  sortOrder: z.enum(['asc', 'desc']).default('desc'),
  dateFrom: z.string().optional(),
  dateTo: z.string().optional(),
})

export type LeadFormData = z.infer<typeof leadFormSchema>
export type LeadUpdateData = z.infer<typeof leadUpdateSchema>
export type LeadQueryParams = z.infer<typeof leadQuerySchema>
