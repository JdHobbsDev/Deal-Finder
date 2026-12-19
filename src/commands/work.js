
const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');
const { getUser, saveUser } = require('../database/economy');
const { checkCooldown, formatTime } = require('../utils/cooldown');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('work')
        .setDescription('Work to earn some money.'),

    async execute(interaction) {
        const userId = interaction.user.id;
        const user = getUser(userId);

        // checks to make sure user has the properties needed otherwise it will init them
        user.wallet ??= 100;
        user.lastWork ??= 0;

        const cooldown = 60 * 60 * 1000; // 1 hour in milliseconds
        const result = checkCooldown(user.lastWork, cooldown);

        if (result.onCooldown) {
            const time = formatTime(result.remainingTime);

            const embed = new EmbedBuilder()
                .setTitle('Work')
                .setColor('#1d53fe')
                .setDescription(`You're exhausted! You can work again in ${time.hours}h ${time.minutes}m ${time.seconds}s.`);

            await interaction.reply({ embeds: [embed], ephemeral: true });
            return;
        }

        const earnings = Math.floor(Math.random() * (500 - 50 + 1)) + 50; // between 50 and 500

        user.wallet += earnings;
        user.lastWork = Date.now();

        saveUser(userId, user);

        let workMessage;

        if (earnings >= 400) {
            workMessage = 'You had an amazing day at work!';
        } else if (earnings >= 200) {
            workMessage = 'You had a pretty good day at work!';
        } else {
            workMessage = 'You finished a shift. Nothing special today!';
        }

        const embed = new EmbedBuilder()
            .setTitle('Work')
            .setColor('#1d53fe')
            .setDescription(`${workMessage}\n\nYou earned **£${earnings}**.`)

        await interaction.reply({ embeds: [embed] });
    },
};
