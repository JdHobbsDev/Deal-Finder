const fs = require("fs");
const path = require("path");

const economyData = path.join(__dirname, "../../data/economy-data.json");


// load data 
function loadEconomy() {
    return JSON.parse(fs.readFileSync(economyData, "utf8"));
}

// save data
function saveEconomy(data) {
    fs.writeFileSync(
        economyData,
        JSON.stringify(data, null, 2)
    );
}

// get user data
function getUser(userId) {
    const economy = loadEconomy();

    if (!economy[userId]) {
        economy[userId] = {
            wallet: 100,
            bank: 0,
            lastDaily: 0,
            lastWork: 0,
        };

        saveEconomy(economy);
    }

    return economy[userId];
}

// save user data
function saveUser(userId, userData) {
    const economy = loadEconomy();

    economy[userId] = userData;

    saveEconomy(economy);
}

module.exports = {
    loadEconomy,
    saveEconomy,
    getUser,
    saveUser
}