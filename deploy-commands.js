require("dotenv").config();

const fs = require("fs");
const path = require("path");
const { REST, Routes } = require("discord.js");

const token = process.env.BOT_TOKEN;
const clientId = process.env.DISCORD_CLIENT_ID;
const guildId = process.env.DISCORD_GUILD_ID;

if (!token) {
  throw new Error("BOT_TOKEN is missing.");
}

if (!clientId) {
  throw new Error("DISCORD_CLIENT_ID is missing.");
}

const commands = [];
const commandsPath = path.join(__dirname, "src", "commands");

if (!fs.existsSync(commandsPath)) {
  throw new Error("No src/commands directory found.");
}

const commandFiles = fs
  .readdirSync(commandsPath)
  .filter((file) => file.endsWith(".js"));

for (const file of commandFiles) {
  const command = require(path.join(commandsPath, file));

  if (!command.data) {
    throw new Error(`${file} is missing a data property.`);
  }

  commands.push(command.data.toJSON());
}

const rest = new REST().setToken(token);

async function deployCommands() {
  try {
    const route = guildId
      ? Routes.applicationGuildCommands(clientId, guildId)
      : Routes.applicationCommands(clientId);

    const location = guildId
      ? `guild ${guildId}`
      : "globally";

    console.log(`Deploying ${commands.length} command(s) to ${location}...`);

    await rest.put(route, { body: commands });

    console.log("Successfully deployed slash commands.");
  } catch (error) {
    console.error("Failed to deploy slash commands:", error);
    process.exitCode = 1;
  }
}

deployCommands();
