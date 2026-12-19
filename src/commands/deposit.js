
const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');
const { getUser, saveUser } = require('../database/economy');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('deposit')
        .setDescription('Deposit money into your bank.')
        .addIntegerOption(option =>
            option
                .setName('amount')
                .setDescription('How much money would you like to deposit?')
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

        if (amount > user.wallet) {
            const embed = new EmbedBuilder()
                .setTitle('Bank')
                .setColor('#1d53fe')
                .setDescription("You don't have enough money in your wallet to deposit that amount.");

            return interaction.reply({ embeds: [embed], ephemeral: true });
        }

        user.wallet -= amount;
        user.bank += amount;

        saveUser(userId, user);

        const embed = new EmbedBuilder()
            .setTitle('Deposit Successful')
            .setColor('#1d53fe')
            .setDescription(`You deposited **£${amount}** into your bank.`)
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
