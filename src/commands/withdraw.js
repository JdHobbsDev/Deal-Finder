
const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');
const { getUser, saveUser } = require('../database/economy');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('withdraw')
        .setDescription('Withdraw money from your bank.')
        .addIntegerOption(option =>
            option
                .setName('amount')
                .setDescription('How much money would you like to withdraw?')
                .setRequired(true)
                .setMinValue(1)
        ),

    async execute(interaction) {
        const userId = interaction.user.id;
        const user = getUser(userId);

        // checks to make sure user has the properties needed otherwise it will init them
        user.wallet ??= 100;
        user.bank ??= 0;

        const amount = interaction.options.getInteger('amount');

        if (amount > user.bank) {
            const embed = new EmbedBuilder()
                .setTitle('Bank')
                .setColor('#1d53fe')
                .setDescription("You don't have enough money in your bank to withdraw that amount.");

            return interaction.reply({ embeds: [embed], ephemeral: true });
        }

        user.bank -= amount;
        user.wallet += amount;

        saveUser(userId, user);

        const embed = new EmbedBuilder()
            .setTitle('Withdrawal Successful')
            .setColor('#1d53fe')
            .setDescription(`You withdrew **£${amount}** from your bank.`)
            .addFields(
                {
                    name: 'Wallet',
                    value: `£${user.wallet}`,
                    inline: true
                },
                {
                    name: 'Bank',
                    value: `£${user.bank}`,
                    inline: true
                }
            );

        await interaction.reply({ embeds: [embed] });
    },
};
