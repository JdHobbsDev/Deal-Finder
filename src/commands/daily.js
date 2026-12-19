
const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');
const { getUser, saveUser } = require('../database/economy');
const { checkCooldown, formatTime } = require('../utils/cooldown');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('daily')
        .setDescription('Claim your daily reward.'),

    async execute(interaction) {
        const userId = interaction.user.id;
        const user = getUser(userId);

        // checks to make sure user has the properties needed otherwise it will init them 
        user.wallet ??= 100;
        user.lastDaily ??= 0;

        const cooldown = 24 * 60 * 60 * 1000; // 24 hours in milliseconds
        const result = checkCooldown(user.lastDaily, cooldown);

        if (result.onCooldown) {
            const time = formatTime(result.remainingTime);

            const embed = new EmbedBuilder()
                .setTitle("Daily Reward")
                .setColor("#1d53fe")
                .setDescription(`You have already claimed your daily reward. Please wait ${time.hours}h ${time.minutes}m ${time.seconds}s before claiming again.`);

            await interaction.reply({ embeds: [embed], ephemeral: true });
            return;
        }

        // random 100 to 2500 
        const dailyReward = Math.floor(Math.random() * (2500 - 100 + 1)) + 100;

        user.wallet += dailyReward;
        user.lastDaily = Date.now();

        saveUser(userId, user);

        const embed = new EmbedBuilder()
            .setTitle("Daily Reward")
            .setColor("#1d53fe")
            .setDescription(`You have claimed your daily reward of £${dailyReward}!`);

        await interaction.reply({ embeds: [embed] });
    },
};
