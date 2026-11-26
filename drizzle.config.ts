import { defineConfig } from 'drizzle-kit'
import { env } from './src/lib/environment'

export default defineConfig({
	dialect: 'sqlite',
	schema: './src/lib/db/schema.ts',
	out: './database/migrations',
	casing: 'snake_case',
	dbCredentials: { url: env.DB_URL },
})
