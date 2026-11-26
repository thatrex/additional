import { sql } from 'drizzle-orm'
import { text, sqliteTable } from 'drizzle-orm/sqlite-core'

export const discordThreadsKeepActive = sqliteTable(
    'discord_threads_keep_active',
    {
        idThread: text().notNull(),
        timestampCreated: text().default(sql`(CURRENT_TIMESTAMP)`),
        timestampUpdated: text().default(sql`(CURRENT_TIMESTAMP)`),
    },
)
