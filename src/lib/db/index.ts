import { drizzle } from 'drizzle-orm/libsql'
import { env } from '../environment'

export const db = drizzle(env.DB_URL)
export * as schema from './schema'
