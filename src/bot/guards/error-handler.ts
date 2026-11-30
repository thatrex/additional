import { GuardFunction } from 'discordx'
import { CommandInteraction, DiscordAPIError, MessageFlags } from 'discord.js'
import { DrizzleQueryError } from 'drizzle-orm'

export const ErrorHandler: GuardFunction = async (arg, _, next) => {
    try {
        await next()
    } catch (error) {
        const interaction = arg instanceof Array ? arg[0] : arg
        const isCommandInteraction = interaction instanceof CommandInteraction

        let message = 'Sorry, something went wrong.'

        switch (true) {
            case error instanceof DiscordAPIError &&
                [50001, 50013].includes(Number(error.code)):
                message = `Sorry, I don't have permission to do that.`
                break
            case error instanceof DrizzleQueryError:
                message = 'Sorry, a database query failed.'
                break
            case error instanceof Error:
                message = error.message
                break
        }

        console.error(error)

        if (!isCommandInteraction) return

        const ci = interaction

        switch (true) {
            case ci.deferred:
                await ci.editReply({ content: message })
                break
            case ci.replied:
                await ci.followUp({ content: message })
                break
            default:
                await ci.reply({
                    content: message,
                    flags: MessageFlags.Ephemeral,
                })
                break
        }
    }
}
