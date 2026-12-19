require('dotenv').config();
const fs = require('fs');
const path = require('path');
const { REST, Routes } = require('discord.js');

const token = process.env.BOT_TOKEN;
const clientId = process.env.DISCORD_CLIENT_ID;
const guildId = process.env.DISCORD_GUILD_ID;

if (!token) {
    throw new Error('BOT_TOKEN is missing.');
}

if (!clientId) {
    throw new Error('DISCORD_CLIENT_ID is missing.');
}


const rest = new REST().setToken(token);

async function deregisterCommands() {
    try {
        const route = guildId
            ? Routes.applicationGuildCommands(clientId, guildId)
            : Routes.applicationCommands(clientId);

        const location = guildId ? `guild ${guildId}` : 'globally';

        console.log(`Deregistering commands from ${location}...`);

        await rest.put(route, { body: [] });

        console.log('Successfully deregistered slash commands.');
    } catch (error) {
        console.error('Failed to deregister slash commands:', error);
        process.exitCode = 1;
    }
}

deregisterCommands();