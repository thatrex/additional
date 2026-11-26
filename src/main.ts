import { NotBot } from '@discordx/utilities'
import type { Interaction, Message } from 'discord.js'
import { Events, IntentsBitField } from 'discord.js'
import { Client } from 'discordx'
import { ErrorHandler } from './bot/guards/error-handler'
import { dirname, importx } from '@discordx/importer'
import { env } from './lib/environment'

export const bot = new Client({
    botGuilds: [(client) => client.guilds.cache.map((g) => g.id)],

    intents: [
        IntentsBitField.Flags.Guilds,
        IntentsBitField.Flags.GuildVoiceStates,
    ],

    presence: { status: 'online' },
    guards: [NotBot, ErrorHandler],
    silent: false, // Debug logs are disabled in silent mode
})

bot.once(Events.ClientReady, async () => {
    await bot.clearApplicationCommands()
    void bot.initApplicationCommands()
    console.log('Bot started')
})

bot.on(Events.InteractionCreate, (i: Interaction) => bot.executeInteraction(i))
bot.on(Events.MessageCreate, (m: Message) => void bot.executeCommand(m))

async function run() {
    const path = `${dirname(import.meta.url)}/bot/{events,commands,jobs}/**/*.{ts,js}`
    await importx(path)
    await bot.login(env.BOT_TOKEN)
}

void run()
