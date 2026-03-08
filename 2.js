require('dotenv').config();
const { Client, GatewayIntentBits } = require('discord.js-selfbot-v13');

const client = new Client({
  checkUpdate: false,
  intents: [GatewayIntentBits.Guilds, GatewayIntentBits.GuildMessages],
});

const TOKEN = process.env.TOKEN;
const CHANNEL_ID = process.env.CHANNEL_ID;
const DISBOARD_ID = process.env.DISBOARD_ID;

if (!TOKEN || !CHANNEL_ID || !DISBOARD_ID) {
  console.log("Manque une variable dans .env !");
  process.exit(1);
}

client.on('ready', () => {
  console.log(`Connecté en tant que ${client.user.tag} !`);
  bump(); // Premier bump pour test
});

async function bump() {
  const channel = client.channels.cache.get(CHANNEL_ID);
  if (!channel) return console.log("Salon introuvable !");

  try {
    await channel.sendSlash(DISBOARD_ID, "bump");
    console.log(`[${new Date().toLocaleString()}] Bump envoyé ! Prochain dans ~2h.`);
  } catch (err) {
    console.error("Erreur :", err.message);
  }
}

// Interval avec delay aléatoire (1h55 à 2h10) pour simuler humain
setInterval(() => {
  const randomDelay = Math.floor(Math.random() * 15 * 60 * 1000); // 0-15 min
  setTimeout(bump, randomDelay);
}, 2 * 60 * 60 * 1000); // Toutes les 2h

client.login(TOKEN);
client.on('error', console.error);