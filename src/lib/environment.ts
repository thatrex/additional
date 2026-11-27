import 'dotenv/config'
import { z } from 'zod'

const schema = z
    .looseObject({
        DB_URL: z.string().catch('file:./database/main.db'),
        BOT_TOKEN: z.string(),
    })
    .catchall(z.string())

process.env = schema.parse(process.env)

export const env = process.env
export const dev = env.NODE_ENV?.toLowerCase() !== 'production'

declare global {
    namespace NodeJS {
        interface ProcessEnv extends z.infer<typeof schema> {}
    }
}
