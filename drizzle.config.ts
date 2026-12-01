import { defineConfig } from 'drizzle-kit'
import { env } from './src/lib/environment'

export default defineConfig({
	out: './database/migrations',
	schema: './src/lib/db/schema.ts',
	dialect: 'sqlite',
	dbCredentials: { url: env.DB_URL },
})
