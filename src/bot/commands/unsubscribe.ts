import {
    ApplicationCommandOptionType,
    CommandInteraction,
    GuildMember,
    MessageFlags,
} from 'discord.js'
import { Discord, Slash, SlashOption } from 'discordx'
import { autocomplete } from '../autocomplete/notification-role'
import { isNotificationRole } from '../../utils/is-notification-role'

@Discord()
export class Unsubscribe {
    @Slash({ description: 'Unsubscribe from notifications' })
    async unsubscribe(
        @SlashOption({
            autocomplete: (i) =>
                autocomplete(i, [{ name: 'All', value: 'all' }]),
            description: 'The the notification role to unsubscribe from',
            name: 'role',
            required: true,
            type: ApplicationCommandOptionType.String,
        })
        id: string,

        interaction: CommandInteraction,
    ) {
        const member = interaction.member as GuildMember

        if (id === 'all') {
            interaction
                .guild!.roles.cache.filter(isNotificationRole)
                .map((r) =>
                    member.roles.remove(
                        r,
                        'Member unsubscribed from notifications.',
                    ),
                )

            await interaction.reply({
                content:
                    'You have been unsubscribed from all notifications roles.',
                flags: [MessageFlags.Ephemeral],
            })
            return
        }

        const notificationRole = interaction
            .guild!.roles.cache.filter(isNotificationRole)
            .find((r) => r.id === id)

        if (!notificationRole) {
            await interaction.reply({
                content: 'Sorry, that is not a notification role.',
                flags: [MessageFlags.Ephemeral],
            })
            return
        }

        await member.roles.remove(notificationRole)

        await interaction.reply({
            content: `You have been unsubscribed from the ${notificationRole} notification role.`,
            flags: [MessageFlags.Ephemeral],
        })
    }
}
