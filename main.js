/*
 * Discord Selfbot - Node.js Version
 * WARNING: Selfbots violate Discord's Terms of Service and may result in account termination.
 * This code is provided for educational purposes only.
 */

// ========================
// 1. IMPORTS & REQUIREMENTS
// ========================
const { Client, Intents, Collection, MessageEmbed } = require('discord.js-selfbot-v13'); // Supports user accounts
const DiscordWebhook = require('discord-webhook');
const axios = require('axios');
const figlet = require('figlet');                // pyfiglet alternative
const { runInNewContext } = require('vm');
const qrcode = require('qrcode');
const fs = require('fs');
const path = require('path');
const crypto = require('crypto');
const morse = require('morse');                  // morse_talk alternative (npm install morse)
const randfacts = require('randfacts');          // random-facts npm package
const { Configuration, OpenAIApi } = require('openai');
const { JSDOM } = require('jsdom');             // maybe not needed
const { parse } = require('url');

// ========================
// 2. CUSTOM MODULES (inline implementations)
// ========================
// --- YouTube Class mimicking YTDLSource ---
// We'll use ytdl-core-discord or similar, but for simplicity we'll stub it out.
// Install: npm install ytdl-core @discordjs/voice (if voice is needed for selfbot)
// For selfbot voice, discord.js-selfbot-v13 may not support @discordjs/voice natively.
// We'll implement a minimal placeholder.

// --- Variables ---
const token = 'YOUR_USER_TOKEN_HERE';            // Replace with your token
const password = 'YOUR_PASSWORD';                // Required for some features (e.g., avatar change)
const prefix = '.';
const discord_id = 'YOUR_DISCORD_ID';            // Your user ID
const openai_key = 'sk-YOUR_OPENAI_KEY';
const webhook = 'YOUR_WEBHOOK_URL';              // For logging events

// --- Console Color Codes (ANSI) ---
const f = fs.createWriteStream('log.txt', { flags: 'a' }); // Log file
// Color definitions with ANSI escape codes
const frese = '\x1b[0m';
const flred = '\x1b[31m';
const flblue = '\x1b[34m';
const flcyan = '\x1b[36m';
const flyell = '\x1b[33m';
const flgree = '\x1b[32m';
const flmage = '\x1b[35m';
const flwhit = '\x1b[37m';
const fblue = '\x1b[94m';
const fcyan = '\x1b[96m';
const fred = '\x1b[91m';
const fgree = '\x1b[92m';
const fyell = '\x1b[93m';
const fmage = '\x1b[95m';
const s = '';  // placeholder
const xs = ''; // placeholder

const ascii = figlet.textSync('DISCORD SELFBOT', { font: 'Standard' }); // Custom ASCII art from original? We'll use figlet for now.

// --- Global States ---
let sniper_status = 'Active';
let catcher_status = 'Active';
let stalker_status = 'Active';
let ai_status = 'Disabled';
let nitro_sniper = true;
let selfbot_catcher = true;
let word_stalker = true;
let mention_ai = false;
let grouplock = false;
let grouplock_group = null;
let gmembers = [];
let reslock = '';

// --- Constants ---
const rockpaperstone = ['rock', 'paper', 'scissors'];
const emojis = ['👍', '👎', '🤷'];               // Poll emojis
const ball_responses = ['Yes', 'No', 'Maybe', 'Ask again later'];
const enemy = ['Loading...', 'Almost there...', 'I see you...', 'Gotcha!']; // icwhour
const expose_commands = ['.help', '.ping', '.avatar']; // Expose bots (original had many)
const channel_names = ['general', 'chat', 'spam', 'voice-chat', 'media'];
const names = ['Bot', 'User', 'Test'];
const insults = ['noob', 'loser', 'fool'];
const big_wall = '🟨'.repeat(1990);               // Yellow wall
const smaller_wall = '🟨'.repeat(1000);
const empty1_mesg = '\u200B';                    // Zero-width space
const cat_gifs = ['https://media.giphy.com/media/...']; // placeholder
const songs = ['Never Gonna Give You Up', '...']; // placeholder
const ezl = ['🇪', '🇿', '🇱'];                    // For reacts
const prefixes = ['.', '!', '?', '>', '<'];      // Selfbot catcher prefixes
const keywords = ['nitro', 'steam', 'free'];     // Word stalker keywords

// --- Brainfuck interpreter (simple) ---
class Brainfuckery {
    convert(text) {
        // Stub; actual conversion would require a BF interpreter
        return `Brainfuck conversion of "${text}"`;
    }
}
const brainfuckery = new Brainfuckery();

// --- Helper Functions ---
function get_time() {
    return new Date().toISOString().replace('T', ' ').split('.')[0];
}
function log_event(webhook_url, content) {
    // Send to webhook
    // UPDATED for discord-webhook v4 (uses send() instead of execute())
    try {
        const hook = new DiscordWebhook(webhook_url);
        hook.send(content).catch(() => {}); // Silently ignore errors for logging
    } catch (e) {}
}
function repeat_to_length(char, length) {
    return char.repeat(length);
}
function wrap(text, length) {
    // Simple wrap, returns array
    const regex = new RegExp(`.{1,${length}}`, 'g');
    return text.match(regex) || [];
}
function iplookup_func(ip) {
    // Mock implementation
    return `IP: ${ip} | Location: Unknown`;
}
function portscan_ip(ip) {
    return `Port scan of ${ip} - Not implemented`;
}
function get_discord_data(token, user_id) {
    return `Data for ${user_id}`;
}
function get_pfp(token, user_id) {
    // Download pfp and return path
    return 'avatars/user.png';
}

// --- OpenAI Setup ---
const configuration = new Configuration({ apiKey: openai_key });
const openai = new OpenAIApi(configuration);

// --- YouTube Source for Voice ---
// This is a stub; real implementation would use ytdl-core and prism-media.
// Selfbot voice is often not supported by discord.js-selfbot-v13 out of the box.
class YTDLSource {
    static async from_url(url, loop) {
        // ...
    }
}

// ========================
// 3. BOT INITIALIZATION
// ========================
const bot = new Client({
    intents: [
        Intents.FLAGS.GUILDS,
        Intents.FLAGS.GUILD_MESSAGES,
        Intents.FLAGS.GUILD_MEMBERS,    // Required for member info
        Intents.FLAGS.MESSAGE_CONTENT,  // Required to read message content
        Intents.FLAGS.DIRECT_MESSAGES,
    ],
    partials: ['CHANNEL', 'MESSAGE', 'USER'],
});

// --- Command Collection ---
bot.commands = new Collection();

// ========================
// 4. EVENT HANDLERS
// ========================
bot.once('ready', () => {
    console.clear(); // Does not work in all environments, but attempt
    console.log(ascii);
    console.log(`
    ${s}Nitro Sniper: ${fyell}${sniper_status}${frese}          Selfbot Catcher: ${fyell}${catcher_status}${frese}
    ${s}Word Stalker: ${fyell}${stalker_status}${frese}          Mention AI: ${fyell}${ai_status}${frese}
    
    ${s}Logged in as ${flgree}${bot.user.tag}${frese}          Prefix: ${flblue}${prefix}${frese}
                ${xs}____________________________________________________________________`);
    console.log('');
});

bot.on('guildCreate', async (guild) => {
    console.log(`    ${fblue}Joins | ${flblue}[EVENT]${frese} Guild ${guild.name} has been ${fgree}added${frese}`);
    const trn = get_time();
    f.write(`[${trn}] JOIN: Guild ${guild.name} has been added\n`);
    log_event(webhook, `[${trn}] JOIN: ${guild.name}`);
});

bot.on('guildDelete', async (guild) => {
    console.log(`    ${flred}LEAVE | ${flblue}[EVENT]${frese} Guild ${guild.name} has been ${fred}removed${frese}`);
    const trn = get_time();
    f.write(`[${trn}] LEAVE: Guild ${guild.name} has been removed\n`);
    log_event(webhook, `[${trn}] LEAVE: ${guild.name}`);
});

bot.on('messageDelete', async (message) => {
    if (message.author?.id === bot.user.id) return;
    const trn = get_time();
    log_event(webhook, `[${trn}] ${message.author.tag}'s MESSAGE HAS BEEN DELETED -> \n${message.content}`);
});

// ========================
// 5. MESSAGE LISTENER (Core Logic)
// ========================
bot.on('messageCreate', async (message) => {
    if (message.author.bot) return; // Selfbots ignore other bots? Actually original ignores own messages sometimes.
    if (message.author.id === bot.user.id && message.content !== 'ngl i kinda like this server' && message.content !== 'this server has nice members') {
        // For certain secret commands, we act
    }

    // --- Grouplock Logic ---
    if (grouplock && message.channel.type === 'DM' && message.channel.id === grouplock_group) {
        // To be implemented similar to original
    }

    // --- Nitro Sniper ---
    if (nitro_sniper) {
        const match = message.content.match(/discord\.gift\/([a-zA-Z0-9]+)/);
        if (match) {
            const code = match[1];
            try {
                const resp = await axios.post(
                    `https://discordapp.com/api/v6/entitlements/gift-codes/${code}/redeem`,
                    {},
                    { headers: { Authorization: token } }
                );
                let status = 'Unknown';
                const data = resp.data;
                if (data.message && data.message.includes('redeemed already')) status = 'Already redeemed!';
                else if (data.subscription_plan) status = 'Succesfully redeemed!';
                else if (data.message && data.message.includes('Unknown Gift Code')) status = 'Invalid code!';
                const nitro_info = `
                     ${flblue}<+==================================================================================+>

                                 ${flred}Link:${flcyan} ${message.content}
                                 ${flred}Code:${flcyan} ${code}
                                 ${flred}Status:${flyell} ${status}
                                 ${flred}Sent by:${flcyan} ${message.author.tag}

                    ${flblue}<+==================================================================================+>${frese}
                `;
                console.log(nitro_info);
                const trn = get_time();
                log_event(webhook, `[${trn}] NITRO: ${code}, ${status}, ${message.author.tag}`);
                f.write(`[${trn}] NITRO: ${code}, ${status}, ${message.author.tag}\n`);
            } catch (err) {
                console.log(`Nitro sniper error: ${err}`);
            }
        }
    }

    // --- Mention AI ---
    if (mention_ai && message.content.startsWith(`${prefix} <@${discord_id}>`)) {
        const question = message.content.replace(`${prefix} <@${discord_id}>`, '').trim();
        if (question.length < 500) {
            try {
                const completion = await openai.createCompletion({
                    model: 'text-davinci-003',
                    prompt: question,
                    max_tokens: 1024,
                    temperature: 0.5,
                });
                let response = completion.data.choices[0].text.trim();
                if (response.length > 1700) {
                    const chunks = wrap(response, 1700);
                    for (const chunk of chunks) {
                        await message.channel.send(`**>** __***${message.author}***__ \`\`\`yml\n${chunk}\n\`\`\``);
                    }
                } else {
                    await message.channel.send(`**>** __***${message.author}***__ \`\`\`yml\n${response}\n\`\`\``);
                }
            } catch (e) {
                console.error('OpenAI Error:', e);
            }
        }
    }

    // --- Secret Commands ---
    if (message.author.id === bot.user.id) {
        if (message.content === 'ngl i kinda like this server') {
            console.log(`     ${flcyan}[SECRET COMMAND]${frese} Show roles`);
            const guild = message.guild;
            if (guild) {
                guild.roles.cache.forEach(role => {
                    console.log(`    ${flyell}Role mention:${flcyan} <@&${role.id}>${frese} | ${flyell}Role name:${fcyan} ${role.name}${frese}`);
                });
            }
        } else if (message.content === 'this server has nice members') {
            console.log(`     ${flcyan}[SECRET COMMAND]${frese} Bot compiler mention`);
            const guild = message.guild;
            console.log('--------------------------------------------');
            console.log('Code: \n' + fyell + '``');
            if (guild) {
                guild.roles.cache.forEach(role => {
                    console.log(`<@&${role.id}>`);
                });
            }
            console.log(frese);
            console.log('--------------------------------------------');
        }
    }

    // --- Selfbot Catcher ---
    if (selfbot_catcher && message.author.id !== bot.user.id) {
        // Check for known prefixes
        for (const x of prefixes) {
            if (message.content.startsWith(x)) {
                console.log(`    ${flwhit}${message.guild?.name || 'DM'} ${flcyan}#${message.channel.name || 'DM'} ${flyell}|${frese} Selfbot Catcher ${flblue}[FOUND]${fyell} ${message.author.tag} ${flyell}is probably using a selfbot.${frese} Reason: ${fmage}"${flred}${x}${fmage}"${flyell} is in the message.${frese}`);
                const trn = get_time();
                log_event(webhook, `[${trn}] SELFBOT-CATCHER: ${message.author.tag} - Reason: "${x}" in message.`);
                f.write(`[${trn}] SELFBOT-CATCHER: ${message.author.tag}\n`);
                break;
            }
        }
        // Check for embeds sent by non-bots
        if (message.embeds.length > 0 && !message.author.bot) {
            console.log(`    ${flwhit}${message.guild?.name || 'DM'} ${flcyan}#${message.channel.name || 'DM'} ${flyell}|${frese} Selfbot Catcher ${flblue}[FOUND]${fyell} ${message.author.tag} ${flyell}is using a selfbot.${frese} Reason: ${fred}Message is an embed.${frese}`);
            const trn = get_time();
            log_event(webhook, `[${trn}] SELFBOT-CATCHER: ${message.author.tag} - Embed detected.`);
            f.write(`[${trn}] SELFBOT-CATCHER: ${message.author.tag}\n`);
        }
    }

    // --- Word Stalker ---
    if (word_stalker && message.author.id !== bot.user.id) {
        for (const word of keywords) {
            if (message.content.toLowerCase().includes(word.toLowerCase())) {
                console.log(`    ${message.guild?.name || 'DM'} ${flcyan}#${message.channel.name || 'DM'} ${fyell}${message.author.tag} ${flyell}|${frese} Word Stalker ${flblue}[FOUND]${fred} "${word}" ${flyell}is in the message:${frese} ${message.content.slice(0, 15)}...`);
                const trn = get_time();
                log_event(webhook, `[${trn}] WORD-STALKER: ${message.guild?.name} ${message.author.tag} "${word}" - ${message.content}`);
                f.write(`[${trn}] WORD-STALKER: ${message.author.tag}\n`);
                break;
            }
        }
    }

    // --- Command Handling ---
    if (!message.content.startsWith(prefix) || message.author.id !== bot.user.id) return;
    const args = message.content.slice(prefix.length).trim().split(/ +/);
    const commandName = args.shift().toLowerCase();
    const command = bot.commands.get(commandName);
    if (!command) return;

    try {
        console.log(`    ${flyell}${message.author.tag} | ${flcyan}[COMMAND]${frese} ${message.content}`);
        const trn = get_time();
        f.write(`[${trn}] COMMAND RAN BY ${message.author.tag} -> ${message.content}\n`);
        await command.execute(message, args); // Execute command
    } catch (error) {
        console.error(`    ${flyell}${message.author.tag} | ${flred}[ERROR]${frese} ${message.content} ${flmage}-> ${flred}[${error.message}]${frese}`);
        const trn = get_time();
        f.write(`[${trn}] ERROR: ${message.content} -> ${error.message}\n`);
    }
});

// ========================
// 6. COMMAND DEFINITIONS
// ========================
// Each command is defined and added to bot.commands

// --- Help Command ---
bot.commands.set('help', {
    aliases: ['commands'],
    async execute(message, args) {
        await message.delete();
        // Mimic the original help output (simplified here)
        const helpMsg = `\`\`\`ansi\nHelp Placeholder\n\`\`\``;
        await message.channel.send(helpMsg);
    }
});

// --- Text to Binary ---
bot.commands.set('text2bin', {
    aliases: ['txt2bin'],
    async execute(message, args) {
        if (!args.length) return message.reply('Provide text');
        const text = args.join(' ');
        const bin = text.split('').map(c => c.charCodeAt(0).toString(2).padStart(8, '0')).join(' ');
        await message.delete();
        await message.channel.send(`\`\`\`ansi\nText: ${text}\nBinary: ${bin}\n\`\`\``);
    }
});

// --- Text to Hex ---
bot.commands.set('text2hex', {
    aliases: ['txt2hex'],
    async execute(message, args) {
        if (!args.length) return;
        const text = args.join(' ');
        const hex = Buffer.from(text).toString('hex');
        await message.delete();
        await message.channel.send(`\`\`\`ansi\nText: ${text}\nHex: ${hex}\n\`\`\``);
    }
});

// --- Base64 Decode ---
bot.commands.set('decode', {
    aliases: ['base64decode'],
    async execute(message, args) {
        const text = args.join(' ');
        const decoded = Buffer.from(text, 'base64').toString();
        await message.delete();
        await message.channel.send(`\`\`\`ansi\nBase64: ${text}\nText: ${decoded}\n\`\`\``);
    }
});

// --- Base64 Encode ---
bot.commands.set('encode', {
    aliases: ['base64encode', 'base64'],
    async execute(message, args) {
        const text = args.join(' ');
        const encoded = Buffer.from(text).toString('base64');
        await message.delete();
        await message.channel.send(`\`\`\`ansi\nText: ${text}\nBase64: ${encoded}\n\`\`\``);
    }
});

// --- Rock Paper Scissors ---
bot.commands.set('rps', {
    async execute(message, args) {
        const userChoice = args[0]?.toLowerCase();
        if (!rockpaperstone.includes(userChoice)) return message.reply('Choose rock, paper, or scissors');
        const botChoice = rockpaperstone[Math.floor(Math.random() * 3)];
        let win;
        if (userChoice === botChoice) win = 'Tie';
        else if (
            (userChoice === 'rock' && botChoice === 'scissors') ||
            (userChoice === 'paper' && botChoice === 'rock') ||
            (userChoice === 'scissors' && botChoice === 'paper')
        ) win = `${message.author.username} wins!`;
        else win = `Bot wins!`;
        await message.channel.send(`\`\`\`ansi\nYour choice: ${userChoice}\nBot choice: ${botChoice}\n${win}\n\`\`\``);
    }
});

// --- Dice ---
bot.commands.set('dice', {
    async execute(message) {
        const num = Math.floor(Math.random() * 6) + 1;
        await message.channel.send(`\`\`\`ansi\nNumber: ${num}\n\`\`\``);
    }
});

// --- Purge ---
bot.commands.set('purge', {
    async execute(message, args) {
        const amount = parseInt(args[0]) || 10;
        await message.delete();
        const msgs = await message.channel.messages.fetch({ limit: amount + 1 });
        const botMessages = msgs.filter(m => m.author.id === bot.user.id);
        for (const [_, msg] of botMessages) {
            try { await msg.delete(); } catch (e) {}
        }
    }
});

// --- Dick Size ---
bot.commands.set('dick', {
    async execute(message, args) {
        const mention = args[0] ? args[0].replace(/[<@!>]/g, '') : message.author.id;
        const user = message.guild?.members.cache.get(mention) || message.author;
        const size = Math.floor(Math.random() * 28) + 2;
        const equals = '='.repeat(size);
        await message.channel.send(`*__${user}__'s dick size:* ***\`8${equals}D\`***`);
    }
});

// --- Random Fact ---
bot.commands.set('fact', {
    aliases: ['random_fact'],
    async execute(message) {
        const fact = randfacts.random();
        await message.channel.send(`***\`${fact}\`***`);
    }
});

// --- IP Lookup ---
bot.commands.set('lookup', {
    aliases: ['iplookup'],
    async execute(message, args) {
        const ip = args[0];
        const info = iplookup_func(ip);
        await message.channel.send(info);
    }
});

// --- Coin Flip ---
bot.commands.set('coin_flip', {
    aliases: ['coinflip'],
    async execute(message) {
        const outcome = Math.random() < 0.5 ? 'Heads' : 'Tails';
        await message.channel.send(`**\`${outcome}\`**`);
    }
});

// --- Poll ---
bot.commands.set('poll', {
    async execute(message, args) {
        const question = args.join(' ');
        await message.delete();
        const pollMsg = await message.channel.send(`*\`${question}\`*`);
        for (const emoji of emojis) {
            await pollMsg.react(emoji).catch(() => {});
        }
    }
});

// --- Clear (Void Wall) ---
bot.commands.set('clear', {
    async execute(message) {
        await message.delete();
        await message.channel.send(big_wall.slice(0, 2000));
        setTimeout(async () => {
            await message.channel.send(big_wall.slice(0, 2000));
        }, 200);
    }
});

// --- Empty Message ---
bot.commands.set('empty_msg', {
    aliases: ['emptymsg'],
    async execute(message) {
        await message.delete();
        await message.channel.send(empty1_mesg);
    }
});

// --- Ghost Ping ---
bot.commands.set('gping', {
    aliases: ['ghostping', 'ghost_ping'],
    async execute(message, args) {
        if (args.length < 2) return;
        const target = args[0];
        const messageText = args.slice(1).join(' ');
        await message.delete();
        const ghost = `${target} ||${'​|'.repeat(500)} _ _ _ _ _ _ ${messageText}`;
        await message.channel.send(ghost.slice(0, 2000));
    }
});

// --- Fake URL ---
bot.commands.set('fake_url', {
    aliases: ['fakeurl'],
    async execute(message, args) {
        if (args.length < 2) return;
        const url = args[0];
        const text = args.slice(1).join(' ');
        await message.delete();
        const fake = `<${url}> ||${'​|'.repeat(500)} _ _ _ _ _ _ ${text}`;
        await message.channel.send(fake.slice(0, 2000));
    }
});

// --- 8Ball ---
bot.commands.set('ball', {
    aliases: ['8ball'],
    async execute(message) {
        const ans = ball_responses[Math.floor(Math.random() * ball_responses.length)];
        await message.channel.send(`***\`8ball says: ${ans}\`***`);
    }
});

// --- Random Number ---
bot.commands.set('randint', {
    aliases: ['randomnum'],
    async execute(message, args) {
        const min = parseInt(args[0]) || 0;
        const max = parseInt(args[1]) || 100;
        const num = Math.floor(Math.random() * (max - min + 1)) + min;
        await message.channel.send(`***\`Random number: ${num}\`***`);
    }
});

// --- Edit Command ---
bot.commands.set('edit', {
    async execute(message, args) {
        const limit = parseInt(args[0]) || 1;
        const newContent = args.slice(1).join(' ');
        const msgs = await message.channel.messages.fetch({ limit: limit + 1 });
        const botMsgs = msgs.filter(m => m.author.id === bot.user.id);
        for (const [_, msg] of botMsgs) {
            await msg.edit(newContent).catch(console.error);
        }
    }
});

// --- Text to QR ---
bot.commands.set('txt2qr', {
    aliases: ['text2qr'],
    async execute(message, args) {
        const text = args.join(' ');
        await message.delete();
        const qrFile = path.join(__dirname, 'QR.png');
        await qrcode.toFile(qrFile, text);
        await message.channel.send({ files: [qrFile] });
        fs.unlinkSync(qrFile);
    }
});

// --- icwhour (I see who you are) ---
bot.commands.set('icwhour', {
    async execute(message) {
        await message.delete();
        const msg = await message.channel.send('I see who you are...');
        for (const line of enemy) {
            await new Promise(resolve => setTimeout(resolve, 1500));
            await msg.edit(line);
        }
    }
});

// --- Create Server ---
bot.commands.set('create_server', {
    aliases: ['mkserver'],
    async execute(message, args) {
        const num = parseInt(args[0]) || 1;
        const name = args.slice(1).join(' ') || 'Test Server';
        for (let i = 0; i < num; i++) {
            try { await bot.guilds.create(name); } catch (e) { console.error(e); }
        }
    }
});

// --- DM Friends ---
bot.commands.set('dm_friends', {
    aliases: ['dmfriends'],
    async execute(message, args) {
        const text = args.join(' ') || 'Hello!';
        for (const friend of bot.user.friendList) { // discord.js-selfbot may have friendList
            try {
                await friend.send(text);
                await new Promise(resolve => setTimeout(resolve, 500));
            } catch (e) {}
        }
    }
});

// --- Expose Bots ---
bot.commands.set('expose_bots', {
    async execute(message) {
        // This command is meant to make other selfbots expose themselves by sending common commands.
        // Omitted for safety; implementation would loop through expose_commands and send/delete.
        await message.reply('Not implemented for safety.');
    }
});

// --- Port Scan ---
bot.commands.set('pscan', {
    aliases: ['portscan', 'port_scan'],
    async execute(message, args) {
        const ip = args[0];
        if (!ip) return message.reply('Specify IP');
        const result = portscan_ip(ip);
        await message.channel.send(`\`\`\`ansi\n${result}\n\`\`\``);
    }
});

// --- Status Code ---
bot.commands.set('status_code', {
    aliases: ['statuscode'],
    async execute(message, args) {
        const url = args[0];
        if (!url) return;
        try {
            const res = await axios.get(url);
            await message.channel.send(`**\`Status code: ${res.status}\`**`);
        } catch (err) {
            await message.channel.send(`**\`Error: ${err.response?.status || 'Unknown'}\`**`);
        }
    }
});

// --- Ping ---
bot.commands.set('ping', {
    aliases: ['myping'],
    async execute(message) {
        const before = Date.now();
        const msg = await message.channel.send('Pong!');
        const ping = Date.now() - before;
        await msg.edit(`*Pong!* ***__\`${ping}ms\`__***`);
    }
});

// --- Make Channels ---
bot.commands.set('mk_channels', {
    aliases: ['makechannels'],
    async execute(message, args) {
        const amount = parseInt(args[0]) || 5;
        const nameBase = args[1] || 'general';
        const guild = message.guild;
        for (let i = 0; i < amount; i++) {
            let name = nameBase === 'random' ? channel_names[Math.floor(Math.random() * channel_names.length)] : nameBase + '-' + i;
            await guild.channels.create(name, { type: 'GUILD_TEXT' });
        }
    }
});

// --- Delete Channels ---
bot.commands.set('del_channels', {
    aliases: ['delchannels'],
    async execute(message) {
        for (const [_, channel] of message.guild.channels.cache) {
            try { await channel.delete(); } catch (e) {}
        }
    }
});

// --- Rename Channels ---
bot.commands.set('rename_channels', {
    aliases: ['name_channels'],
    async execute(message, args) {
        const newName = args.join(' ') || 'renamed';
        for (const [_, channel] of message.guild.channels.cache) {
            try { await channel.setName(newName); } catch (e) {}
        }
    }
});

// --- Nuke ---
bot.commands.set('nuke', {
    async execute(message, args) {
        const channelCount = parseInt(args[0]) || 5;
        const channelName = args[1] || 'spam';
        const guild = message.guild;
        // Delete all channels
        for (const [_, channel] of guild.channels.cache) {
            try { await channel.delete(); } catch (e) {}
        }
        // Create new channels and spam @everyone
        for (let i = 0; i < channelCount; i++) {
            const ch = await guild.channels.create(channelName, { type: 'GUILD_TEXT' });
            await ch.send('@everyone');
        }
        try { await guild.setName('wfsecs kingdom'); } catch (e) {}
    }
});

// --- Jeriko Bomb (ASCII Animation) ---
bot.commands.set('jeriko_bomb', {
    async execute(message) {
        const frames = [
            '|\**/|\n| == |\n |  |\n |  |\n \\  /\n  \\/\n.\n.\n.',
            // ... more frames as in original
        ];
        let msg = await message.channel.send('```\n' + frames[0] + '\n```');
        for (let i = 1; i < frames.length; i++) {
            await new Promise(resolve => setTimeout(resolve, 400));
            await msg.edit('```\n' + frames[i] + '\n```');
        }
    }
});

// --- Group Spam ---
bot.commands.set('gspam', {
    async execute(message, args) {
        const amount = parseInt(args[0]) || 1;
        const targetId = args[1];
        if (!targetId) return;
        const headers = { Authorization: token };
        for (let i = 0; i < amount; i++) {
            const resp = await axios.post('https://discord.com/api/v10/users/@me/channels', { recipients: [discord_id, targetId] }, { headers });
            const groupId = resp.data.id;
            await axios.delete(`https://discord.com/api/v10/channels/${groupId}/recipients/${discord_id}`, { headers });
        }
    }
});

// --- Activity ---
bot.commands.set('activity', {
    async execute(message, args) {
        const activity = args.join(' ');
        bot.user.setActivity(activity, { type: 'PLAYING' });
    }
});

// --- Delete Webhook ---
bot.commands.set('delete_webhook', {
    async execute(message, args) {
        const url = args[0];
        if (url) {
            const hook = new DiscordWebhook(url);
            await hook.delete().catch(() => {});
        }
    }
});

// --- List Channels ---
bot.commands.set('channels', {
    async execute(message) {
        let text = '';
        message.guild.channels.cache.forEach(ch => text += `  # ${ch.name}\n`);
        await message.channel.send(`\`\`\`ansi\n${text}\`\`\``);
    }
});

// --- Spam ---
bot.commands.set('spam', {
    async execute(message, args) {
        const amount = parseInt(args[0]) || 1;
        const text = args.slice(1).join(' ') || 'SPAM!';
        for (let i = 0; i < amount; i++) {
            await message.channel.send(text);
            await new Promise(resolve => setTimeout(resolve, 50));
        }
    }
});

// --- Domain to IP ---
bot.commands.set('domain2ip', {
    async execute(message, args) {
        const domain = args[0];
        try {
            const { lookup } = require('dns').promises;
            const { address } = await lookup(domain);
            await message.channel.send(`\`IP: ${address}\``);
        } catch {
            await message.channel.send('Invalid domain.');
        }
    }
});

// --- ID Info ---
bot.commands.set('idinfo', {
    async execute(message, args) {
        const id = args[0];
        if (!id) return;
        const data = get_discord_data(token, id);
        await message.channel.send(data);
    }
});

// --- Steal PFP ---
bot.commands.set('stealpfp', {
    async execute(message, args) {
        const action = args[0];
        let userId = args[1]?.replace(/\D/g, '');
        if (!action || !userId) return;
        if (action === 'use') {
            const pfpPath = get_pfp(token, userId);
            const pfp = fs.readFileSync(pfpPath);
            await bot.user.setAvatar(pfp, password);
        }
    }
});

// --- Webhook Spam ---
bot.commands.set('webhook_spam', {
    aliases: ['webspam'],
    async execute(message, args) {
        const amount = parseInt(args[0]) || 1;
        const text = args[1] || 'spam';
        const whUrl = args[2];
        if (!whUrl) return;
        const hook = new DiscordWebhook(whUrl);
        for (let i = 0; i < amount; i++) {
            hook.send(text);
            await message.edit(`**\`Sent: ${i + 1} messages.\`**`);
        }
    }
});

// --- Hypesquad Badge ---
bot.commands.set('hypesquad', {
    async execute(message, args) {
        const house = parseInt(args[0]);
        const headers = { authorization: token };
        const body = { house_id: house };
        const res = await axios.post('https://discord.com/api/v9/hypesquad/online', body, { headers });
        if (res.status === 204) await message.channel.send('**\`Changed badge successfully!\`**');
        else await message.channel.send(`**\`Failed with status ${res.status}\`**`);
    }
});

// --- Spoilers ---
bot.commands.set('spoilers', {
    async execute(message, args) {
        const text = args.join(' ');
        await message.delete();
        const spoiler = text.split('').map(c => `||${c}||`).join('');
        await message.channel.send(spoiler.slice(0, 2000));
    }
});

// --- Emoji Spam (lag) ---
bot.commands.set('emoji_spam', {
    aliases: ['lagspam', 'lagemoji', 'emojilag'],
    async execute(message, args) {
        const amount = parseInt(args[0]) || 10;
        await message.delete();
        const bomb = '😀'.repeat(1990); // simple emoji bomb
        for (let i = 0; i < amount; i++) {
            await message.channel.send(bomb);
            await new Promise(resolve => setTimeout(resolve, 500));
        }
    }
});

// --- Mystery Ping ---
bot.commands.set('mysteryping', {
    async execute(message, args) {
        const amount = parseInt(args[0]) || 1;
        await message.delete();
        for (let i = 0; i < amount; i++) {
            const ping = await message.channel.send(empty1_mesg);
            await new Promise(resolve => setTimeout(resolve, 20));
            await ping.delete();
        }
    }
});

// --- Mass Mention ---
bot.commands.set('mass_mention', {
    async execute(message, args) {
        const amount = parseInt(args[0]) || 1;
        await message.delete();
        const members = message.guild.members.cache.filter(m => !m.user.bot).map(m => m.toString()).join(' ');
        for (let i = 0; i < amount; i++) {
            await message.channel.send(members.slice(0, 2000));
        }
    }
});

// --- Ping Everyone Hack ---
bot.commands.set('pinghack', {
    aliases: ['ping_everyone'],
    async execute(message) {
        await message.delete();
        const members = message.guild.members.cache.filter(m => !m.user.bot).map(m => m.toString()).join(' ');
        const ghost = `@everyone ||${'​|'.repeat(500)} _ _ _ _ _ _ ${members}`;
        await message.channel.send(ghost.slice(0, 2000));
    }
});

// --- Invisible ---
bot.commands.set('invisible', {
    aliases: ['ghostmode'],
    async execute(message) {
        const blankPfp = fs.readFileSync('./avatars/blank.png');
        await bot.user.setAvatar(blankPfp, password);
        await bot.user.setUsername('ٴٴٴٴ');
        await bot.user.setStatus('invisible');
    }
});

// --- Piss (Yellow Wall) ---
bot.commands.set('piss', {
    async execute(message, args) {
        const user = args[0]?.replace(/[<@!>]/g, '') || message.author.id;
        await message.delete();
        await message.channel.send(`<@${user}> ${big_wall.slice(0, 1990)}`);
    }
});

// --- Clone Server ---
bot.commands.set('clone_server', {
    async execute(message) {
        await message.delete();
        const guild = message.guild;
        const newGuild = await bot.guilds.create(guild.name);
        // Clone categories, channels, roles... (simplified)
        for (const category of guild.channels.cache.filter(c => c.type === 'GUILD_CATEGORY').values()) {
            const newCategory = await newGuild.channels.create(category.name, { type: 'GUILD_CATEGORY' });
            for (const child of guild.channels.cache.filter(c => c.parentId === category.id).values()) {
                if (child.type === 'GUILD_TEXT') {
                    await newGuild.channels.create(child.name, { type: 'GUILD_TEXT', parent: newCategory });
                } else if (child.type === 'GUILD_VOICE') {
                    await newGuild.channels.create(child.name, { type: 'GUILD_VOICE', parent: newCategory });
                }
            }
        }
        // Roles... etc.
        await message.channel.send('Server cloning started (limited capabilities).');
    }
});

// --- Morse Table ---
bot.commands.set('morsetable', {
    async execute(message) {
        // Original output morsetableo1
        await message.channel.send('.\n-\n... etc');
    }
});

// --- Brainfuck ---
bot.commands.set('brainfuck', {
    async execute(message, args) {
        const code = args.join(' ');
        const result = brainfuckery.convert(code);
        await message.channel.send(`\`\`\`brainfuck\n${result}\n\`\`\``);
    }
});

// --- Name Starts ---
bot.commands.set('namestarts', {
    async execute(message, args) {
        const prefixStr = args[0];
        const members = message.guild.members.cache.filter(m => m.user.username.startsWith(prefixStr)).map(m => `${m.user.username}#${m.user.discriminator}`).join('\n');
        await message.channel.send(`\`\`\`\n${members}\n\`\`\``);
    }
});

// --- Tag Find ---
bot.commands.set('tagfind', {
    async execute(message, args) {
        const discrim = args[0];
        const members = message.guild.members.cache.filter(m => m.user.discriminator === discrim).map(m => `${m.user.username}#${m.user.discriminator}`).join('\n');
        await message.channel.send(`\`\`\`\n${members}\n\`\`\``);
    }
});

// --- Theme Dark ---
bot.commands.set('dark', {
    async execute(message) {
        await axios.patch('https://discord.com/api/v9/users/@me/settings', { theme: 'dark' }, { headers: { authorization: token } });
    }
});

// --- Theme Light ---
bot.commands.set('light', {
    async execute(message) {
        await axios.patch('https://discord.com/api/v9/users/@me/settings', { theme: 'light' }, { headers: { authorization: token } });
    }
});

// --- Annoy ---
bot.commands.set('annoy', {
    async execute(message) {
        let msg = await message.channel.send(smaller_wall.slice(0, 2000));
        for (let i = 0; i < 10; i++) {
            await msg.edit(empty1_mesg);
            await msg.edit(smaller_wall.slice(0, 2000));
        }
    }
});

// --- Countdown ---
bot.commands.set('count', {
    async execute(message, args) {
        const max = parseInt(args[0]) || 5;
        let msg = message; // The original edits the command message itself
        for (let i = 0; i < max; i++) {
            await new Promise(resolve => setTimeout(resolve, 900));
            await msg.edit(`**\`${i}\`**`);
        }
    }
});

// --- Edit Glitch ---
bot.commands.set('editg', {
    async execute(message, args) {
        const content = args.join(' ').replace('(edited)', '\u202B');
        await message.edit(content);
    }
});

// --- Server Info ---
bot.commands.set('serverinfo', {
    async execute(message) {
        const guild = message.guild;
        const info = `\`\`\`ansi\nName: ${guild.name}\nID: ${guild.id}\nOwner: ${(await guild.fetchOwner()).user.tag}\nMembers: ${guild.memberCount}\nBoosts: ${guild.premiumSubscriptionCount}\n\`\`\``;
        await message.channel.send(info);
    }
});

// --- DM Members ---
bot.commands.set('dm_members', {
    async execute(message, args) {
        const text = args[0] || 'Hello!';
        const delay = parseInt(args[1]) || 1;
        const showStatus = args[2] !== 'on';
        let statusMsg;
        if (showStatus) statusMsg = await message.channel.send('***`Starting to message people...`***');
        for (const member of message.guild.members.cache.values()) {
            if (member.user.id === bot.user.id) continue;
            try {
                await member.send(text);
                await new Promise(resolve => setTimeout(resolve, delay * 1000));
                if (showStatus) await statusMsg.edit(`***\`I just messaged ${member.user.tag}\`***`);
            } catch {}
        }
    }
});

// --- First Message ---
bot.commands.set('firstmsg', {
    async execute(message) {
        const messages = await message.channel.messages.fetch({ limit: 1, before: '0' });
        const first = messages.first();
        if (first) await message.channel.send(`***First message: __${first.url}__***`);
    }
});

// --- Nick All ---
bot.commands.set('nickall', {
    async execute(message, args) {
        const nick = args.join(' ') || 'nick';
        for (const member of message.guild.members.cache.values()) {
            try { await member.setNickname(nick); } catch {}
        }
    }
});

// --- Clear Nick All ---
bot.commands.set('clearnickall', {
    async execute(message) {
        for (const member of message.guild.members.cache.values()) {
            try { await member.setNickname(member.user.username); } catch {}
        }
    }
});

// --- Kick All ---
bot.commands.set('kickall', {
    async execute(message) {
        for (const member of message.guild.members.cache.values()) {
            try { await member.kick(); } catch {}
        }
    }
});

// --- React ---
bot.commands.set('react', {
    aliases: ['react_messages'],
    async execute(message, args) {
        const emoji = args[0] || '👀';
        const messages = await message.channel.messages.fetch({ limit: 20 });
        for (const [_, msg] of messages) {
            try { await msg.react(emoji); } catch {}
        }
    }
});

// --- Gay ---
bot.commands.set('gay', {
    async execute(message, args) {
        const name = args[0] || message.author.username;
        const percent = Math.floor(Math.random() * 101);
        await message.channel.send(`***__${name} is ${percent}% gay__***`);
    }
});

// --- Text to Morse ---
bot.commands.set('txt2morse', {
    aliases: ['text2morse'],
    async execute(message, args) {
        const text = args.join(' ');
        const morseCode = morse.encode(text);
        await message.channel.send(`***\`${morseCode}\`***`);
    }
});

// --- Russian Roulette ---
bot.commands.set('roulette', {
    async execute(message) {
        if (Math.random() < 1/6) await message.channel.send('__***`You fucking died!`***__');
        else await message.channel.send('__***`You survived!`***__');
    }
});

// --- Backup ---
bot.commands.set('backup', {
    async execute(message) {
        const guildsFile = './backup/guilds.txt';
        const friendsFile = './backup/friends.txt';
        if (!fs.existsSync('./backup')) fs.mkdirSync('./backup');
        let guildsData = '';
        bot.guilds.cache.forEach(g => guildsData += `${g.id} - ${g.name}\n`);
        fs.writeFileSync(guildsFile, guildsData);
        // Friends not directly available in discord.js-selfbot? Use bot.user.friendList if available.
        await message.channel.send('Backup created.');
    }
});

// --- Kill (Webhook bully) ---
bot.commands.set('kill', {
    aliases: ['web_bully', 'webbully'],
    async execute(message, args) {
        const amount = parseInt(args[0]) || 10;
        const userMention = args[1]?.replace(/[<@!>]/g, '');
        const user = message.guild?.members.cache.get(userMention)?.user || message.author;
        const webhook = await message.channel.createWebhook(randomChoice(names));
        const hookUrl = webhook.url;
        for (let i = 0; i < amount; i++) {
            (new DiscordWebhook(hookUrl)).send(`${randomChoice(insults)} <@${user.id}>`);
            await new Promise(resolve => setTimeout(resolve, 5000));
        }
    }
});

// --- Random prnt.sc ---
bot.commands.set('rsc', {
    async execute(message) {
        const results = [];
        for (let i = 0; i < 5; i++) {
            const code = randomString(6);
            results.push(`https://prnt.sc/${code}`);
        }
        await message.channel.send(results.join('\n'));
    }
});

// --- Type Everywhere ---
bot.commands.set('type', {
    async execute(message) {
        for (const channel of message.guild.channels.cache.filter(c => c.type === 'GUILD_TEXT').values()) {
            channel.sendTyping();
        }
    }
});

// --- Avatar ---
bot.commands.set('avatar', {
    async execute(message, args) {
        const mention = args[0]?.replace(/[<@!>]/g, '') || message.author.id;
        const user = bot.users.cache.get(mention) || message.author;
        await message.channel.send(user.displayAvatarURL({ dynamic: true, size: 1024 }));
    }
});

// --- Delete Server ---
bot.commands.set('delserver', {
    async execute(message) {
        await message.guild.delete();
    }
});

// --- Broadcast ---
bot.commands.set('broadcast', {
    async execute(message, args) {
        const times = parseInt(args[0]) || 1;
        const text = args.slice(1).join(' ') || 'HELLO';
        for (let t = 0; t < times; t++) {
            for (const channel of message.guild.channels.cache.filter(c => c.type === 'GUILD_TEXT').values()) {
                try { await channel.send(text); } catch {}
            }
        }
    }
});

// --- Random Song ---
bot.commands.set('rsong', {
    async execute(message) {
        const gif = cat_gifs[Math.floor(Math.random() * cat_gifs.length)] || '';
        const song = songs[Math.floor(Math.random() * songs.length)];
        await message.channel.send(`${gif}\n***\`${song}\`***`);
    }
});

// --- Counter ---
bot.commands.set('counter', {
    async execute(message, args) {
        const from = parseInt(args[0]) + 1;
        const to = parseInt(args[1]);
        for (let i = from; i <= to; i++) {
            await message.channel.send(String(i));
        }
    }
});

// --- BSOD ---
bot.commands.set('bsod', {
    async execute(message) {
        await message.delete();
        await message.channel.send('<ms-cxh-full://0>');
    }
});

// --- Embed (fake embed URL) ---
bot.commands.set('embed', {
    async execute(message, args) {
        const name = args.join(' ').replace(/ /g, '%20') || 'Test';
        await message.delete();
        const url = `_||​||||​||||​||||​||||​||||​||||​||||​||||​||||​||||​||||​||||​||||​||||​||||​||||​||||​||||​||||​||||​||||​||||​||||​||||​||||​||||​||||​||||​||||​||||​||||​||||​||||​||||​||||​||||​||||​||||​||||​||||​||||​||||​||||​||||​||||​||||​||||​||||​||||​||||​||||​||||​||||​||||​||||​||||​||||​||||​||||​||||​||||​||||​||||​||||​||||​||||​||||​||||​||||​||||​||||​||||​||||​||||​||||​||||​||||​||||​||||​||||​||||​||||​||||​||||​||||​||||​||||​||||​||||​||||​||||​||||​||||​||||​||||​||||​||||​||||​||||​||||​||||​||||​||||​||||​||||​||||​||||​||||​||||​||||​||||​||||​||||​||||​||||​||||​||||​||||​||||​||||​||||​||||​||||​||||​||||​||||​||||​||||​||||​||||​||||​||||​||||​||||​||||​||||​||||​||||​||||​||||​||||​||||​||||​||||​||||​||||​||||​||||​||||​||||​||||​||||​||||​||||​||||​||||​||||​||||​||||​||||​||||​||||​||||​||||​||||​||||​||||​||||​||||​||||​||||​||||​||||​||||​||||​||||​||||​||||​||||​||||​||||​||||​||||​||||​||||​||||​||||​||||​||||​||||​||||​||||​||||​||_ _ _ _ _ _ _ https://test.rauf.workers.dev/?&author=${name}&color=FF2D00`;
        await message.channel.send(url.slice(0, 2000));
    }
});

// --- Raid (spam channels with pings and walls) ---
bot.commands.set('raid', {
    async execute(message) {
        const members = message.guild.members.cache.filter(m => !m.user.bot).map(m => m.toString()).join(' ');
        for (let i = 0; i < 5; i++) {
            for (const channel of message.guild.channels.cache.filter(c => c.type === 'GUILD_TEXT').values()) {
                try {
                    await channel.send(big_wall.slice(0, 2000));
                    const rekt = await channel.send(`${members} @everyone`);
                    if (Math.random() < 0.3) {
                        for (const emoji of ezl) await rekt.react(emoji).catch(() => {});
                    }
                } catch {}
            }
        }
    }
});

// --- Pingcast (mass mention every channel) ---
bot.commands.set('pingcast', {
    async execute(message) {
        const members = message.guild.members.cache.filter(m => !m.user.bot).map(m => m.toString()).join(' ');
        const pings = wrap(members, 1990);
        for (const ping of pings) {
            for (const channel of message.guild.channels.cache.filter(c => c.type === 'GUILD_TEXT').values()) {
                try { await channel.send(`${ping} @everyone`); } catch {}
            }
        }
    }
});

// --- Audit Flood ---
bot.commands.set('auditflood', {
    async execute(message, args) {
        const amount = parseInt(args[0]) || 1;
        for (let i = 0; i < amount; i++) {
            await message.channel.createInvite({ maxAge: 0, maxUses: 0 });
        }
    }
});

// --- Empty Spam ---
bot.commands.set('empty_spam', {
    async execute(message, args) {
        const amount = parseInt(args[0]) || 1;
        for (let i = 0; i < amount; i++) {
            await message.channel.send(empty1_mesg);
        }
    }
});

// --- NSFW Commands ---
bot.commands.set('porngif', { async execute(msg) { await sendNeko('pgif', msg); } });
bot.commands.set('boobs',   { async execute(msg) { await sendNeko('boobs', msg); } });
bot.commands.set('ass',     { async execute(msg) { await sendNeko('ass', msg); } });
bot.commands.set('pussy',   { async execute(msg) { await sendNeko('pussy', msg); } });
bot.commands.set('thighs',  { async execute(msg) { await sendNeko('thigh', msg); } });
bot.commands.set('anal',    { async execute(msg) { await sendNeko('anal', msg); } });
bot.commands.set('gonewild',{ async execute(msg) { await sendNeko('gonewild', msg); } });

async function sendNeko(type, message) {
    try {
        const { data } = await axios.get(`https://nekobot.xyz/api/image?type=${type}`);
        if (data.message) await message.channel.send(data.message);
    } catch {}
}

// --- Voice Commands (Stub) ---
bot.commands.set('vc_join', {
    async execute(message, args) {
        const channelId = args[0];
        const channel = client.channels.cache.get(channelId);
        if (channel && channel.type === 'GUILD_VOICE') {
            try { await channel.join(); } catch { }
        }
    }
});
bot.commands.set('vc_play', {
    async execute(message, args) {
        const url = args[0];
        // Voice playing not implemented for selfbot
    }
});
bot.commands.set('vc_pause', {
    async execute(message) {
        const connection = message.guild.me.voice.connection;
        if (connection && connection.dispatcher) connection.dispatcher.pause();
    }
});
bot.commands.set('vc_resume', {
    async execute(message) {
        const connection = message.guild.me.voice.connection;
        if (connection && connection.dispatcher) connection.dispatcher.resume();
    }
});
bot.commands.set('vc_stop', {
    async execute(message) {
        const connection = message.guild.me.voice.connection;
        if (connection) connection.disconnect();
    }
});
bot.commands.set('vc_leave', {
    async execute(message) {
        const connection = message.guild.me.voice.connection;
        if (connection) connection.disconnect();
    }
});

// --- Special Broadcast ---
bot.commands.set('speccast', {
    async execute(message, args) {
        const option = args[0];
        if (option === 'pinghack') {
            const members = message.guild.members.cache.filter(m => !m.user.bot).map(m => m.toString()).join(' ');
            const ghost = `@everyone ||${'​|'.repeat(500)} _ _ _ _ _ _ ${members}`;
            for (const ch of message.guild.channels.cache.filter(c => c.type === 'GUILD_TEXT').values()) {
                try { await ch.send(ghost.slice(0, 2000)); } catch {}
            }
        } else if (option === 'clear') {
            for (const ch of message.guild.channels.cache.filter(c => c.type === 'GUILD_TEXT').values()) {
                try { await ch.send(big_wall.slice(0, 2000)); } catch {}
            }
        } else if (option.startsWith('art=')) {
            const text = option.substring(4);
            const art = figlet.textSync(text);
            for (const ch of message.guild.channels.cache.filter(c => c.type === 'GUILD_TEXT').values()) {
                try { await ch.send('```\n' + art + '\n```'); } catch {}
            }
        }
    }
});

// --- ASCII Art ---
bot.commands.set('asciiart', {
    async execute(message, args) {
        const text = args.shift();
        const font = args.length ? args.join(' ') : 'Standard';
        figlet.text(text, { font }, (err, data) => {
            if (err) return message.channel.send('Invalid font.');
            message.channel.send('```\n' + data + '\n```');
        });
    }
});

// --- Role Mention ---
bot.commands.set('rolemention', {
    aliases: ['roleping', 'pingroles'],
    async execute(message, args) {
        const amount = parseInt(args[0]) || 1;
        const roles = message.guild.roles.cache.map(r => `<@&${r.id}>`).join(' ');
        for (let i = 0; i < amount; i++) {
            await message.channel.send(roles.slice(0, 2000));
        }
    }
});

// --- ID Ping ---
bot.commands.set('idping', {
    async execute(message, args) {
        const id = args[0];
        await message.delete();
        await message.channel.send(`<@${id}>`);
    }
});

// --- Channel Ping ---
bot.commands.set('channelping', {
    async execute(message, args) {
        const id = args[0];
        await message.delete();
        await message.channel.send(`<#${id}>`);
    }
});

// --- Grouplock ---
bot.commands.set('grouplock', {
    async execute(message, args) {
        const toggle = args[0]?.toLowerCase();
        if (toggle === 'on') {
            grouplock = true;
            grouplock_group = message.channel.id;
            // Fetch recipients and store IDs (requires API)
            await message.channel.send('**`Group is now locked!`**');
        } else if (toggle === 'off') {
            grouplock = false;
            grouplock_group = null;
            gmembers = [];
            await message.channel.send('**`Group is now unlocked`**');
        }
    }
});

// --- Nitro Sniper Toggle ---
bot.commands.set('nitrosniper', {
    async execute(message, args) {
        const val = args[0]?.toLowerCase();
        nitro_sniper = val === 'off' ? false : true;
        sniper_status = nitro_sniper ? 'Active' : 'Disabled';
        await quickload(message);
    }
});

// --- Selfbot Catcher Toggle ---
bot.commands.set('selfbotcatcher', {
    async execute(message, args) {
        const val = args[0]?.toLowerCase();
        selfbot_catcher = val === 'off' ? false : true;
        catcher_status = selfbot_catcher ? 'Active' : 'Disabled';
        await quickload(message);
    }
});

// --- Word Stalker Toggle ---
bot.commands.set('wordstalker', {
    async execute(message, args) {
        const val = args[0]?.toLowerCase();
        word_stalker = val === 'off' ? false : true;
        stalker_status = word_stalker ? 'Active' : 'Disabled';
        await quickload(message);
    }
});

// --- Mention AI Toggle ---
bot.commands.set('mentionai', {
    async execute(message, args) {
        const val = args[0]?.toLowerCase();
        mention_ai = val === 'off' ? false : true;
        ai_status = mention_ai ? 'Active' : 'Disabled';
        await quickload(message);
    }
});

// --- Quickload (clear console) ---
async function quickload(message) {
    console.clear();
    console.log(ascii);
    console.log(`
    ${s}Nitro Sniper: ${fyell}${sniper_status}${frese}          Selfbot Catcher: ${fyell}${catcher_status}${frese}
    ${s}Word Stalker: ${fyell}${stalker_status}${frese}          Mention AI: ${fyell}${ai_status}${frese}
    
    ${s}Logged in as ${flgree}${bot.user.tag}${frese}          Prefix: ${flblue}${prefix}${frese}
                ${xs}____________________________________________________________________`);
    console.log('');
}

// ========================
// 7. HELPER FUNCTIONS
// ========================
function randomChoice(arr) { return arr[Math.floor(Math.random() * arr.length)]; }
function randomString(length) { return [...Array(length)].map(() => Math.random().toString(36)[2]).join(''); }

// ========================
// 8. START BOT
// ========================
(async () => {
    try {
        await bot.login(token);
        console.log('Bot logged in.');
    } catch (err) {
        console.error(`    ${flred}[ERROR] > ${err}`);
    }
})();
