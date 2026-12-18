const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');
const { getUser } = require('../database/economy');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('balance')
        .setDescription('Check your balance.'),

    async execute(interaction) {
        const userId = interaction.user.id;
        const user = getUser(userId);

        const walletBalance = user.wallet;
        const bankBalance = user.bank;

        const embed = new EmbedBuilder()
            .setTitle("Your Balance")
            .setColor("#1d53fe")
            .setDescription(
                `Wallet: £${walletBalance}\nBank: £${bankBalance}`);

        await interaction.reply({ embeds: [embed] });
    },
};