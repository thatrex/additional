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
export class Subscribe {
    @Slash({ description: 'Subscribe to notifications' })
    async subscribe(
        @SlashOption({
            autocomplete: (i) =>
                autocomplete(i, [{ name: 'All', value: 'all' }]),
            description: 'The the notification role to subscribe to',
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
                    member.roles.add(r, 'Member subscribed to notifications.'),
                )

            await interaction.reply({
                content: 'You have been subscribed to all notifications roles.',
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

        await member.roles.add(notificationRole)

        await interaction.reply({
            content: `You have been subscribed to the ${notificationRole} notification role.`,
            flags: [MessageFlags.Ephemeral],
        })
    }
}
