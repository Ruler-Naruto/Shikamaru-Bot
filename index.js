const { Client, GatewayIntentBits } = require('discord.js');
const { GoogleGenerativeAI } = require('@google/generative-ai');

const client = new Client({ intents: [32767] });
const genAI = new GoogleGenerativeAI(process.env.GEMINI_KEY);
const model = genAI.getGenerativeModel({ model: "gemini-1.5-flash" });

const ALLOWED_SERVERS = ['1476508539714408558', '1489473090705559696'];

client.on('messageCreate', async (msg) => {
  if (msg.author.bot || !ALLOWED_SERVERS.includes(msg.guildId)) return;

  if (msg.content.startsWith('!s ') || msg.content.startsWith('!shikamaru ')) {
    const prompt = msg.content.replace('!s ', '').replace('!shikamaru ', '');
    try {
        const result = await model.generateContent(`Role: Shikamaru. To: Lord 7th. Reply to: ${prompt}. Max 15 words.`);
        msg.reply(result.response.text());
    } catch (e) { msg.reply("Chakra low... try later."); }
  }
});

client.login(process.env.DISCORD_TOKEN);

