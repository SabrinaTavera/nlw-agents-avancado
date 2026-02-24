import { z } from  'zod'

const envSchema = z.object({
    PORT: z.coerce.number().default(3333),// coverte o valor para numero
    DATABASE_URL: z.string().url().startsWith('postgresql://')
})

export const env = envSchema.parse(process.env)

