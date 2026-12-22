import * as z from 'zod'

export const applicationSchema = z
  .object({
    role: z.string().trim().min(1, { message: 'Role is required' }),
    company: z.string().trim().min(1, { message: 'Company is required' }),
    dateApplied: z.iso.date('Date applied is required'),
    status: z.enum(['applied', 'interview', 'offer', 'rejected']),
    salaryMin: z.number('Enter a number').nonnegative('Must be 0 or more'),
    salaryMax: z.number('Enter a number').nonnegative('Must be 0 or more'),
    link: z
      .url({ protocol: /^https?$/, error: 'Enter a valid URL' })
      .or(z.literal('')),
  })
  .refine((data) => data.salaryMax >= data.salaryMin, {
    path: ['salaryMax'],
    error: 'Must be at least the minimum salary',
  })

export type ApplicationFormValues = z.infer<typeof applicationSchema>
