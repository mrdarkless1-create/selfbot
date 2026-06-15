const axios = require('axios');
const net = require('net');
const fs = require('fs');
const path = require('path');
const sharp = require('sharp');
const { Webhook, MessageBuilder } = require('discord-webhook-node');

// ──────────────────────────────────────────────
//  IP Lookup using ipwho.is
// ──────────────────────────────────────────────
async function iplookup_func(arg) {
  const r = await axios.get(`http://ipwho.is/${arg}`);
  const a = r.data;
  const c = a.connection;
  const t = a.timezone;

  const ip_info = `\`\`\`ansi
\u001b[1;37m+---------------------------------------+    

  \u001b[0;34m [Basic] \u001b[0m

  \u001b[1;37mIP:\u001b[0;32m ${a.ip}
  \u001b[1;37mType:\u001b[0;32m ${a.type}
  \u001b[1;37mContinent:\u001b[0;32m ${a.continent}
  \u001b[1;37mCountry:\u001b[0;32m ${a.country}
  \u001b[1;37mRegion:\u001b[0;32m ${a.region}
  \u001b[1;37mCity:\u001b[0;32m ${a.city}
  \u001b[1;37mPostal Code:\u001b[0;32m ${a.postal}
  \u001b[1;37mCapital:\u001b[0;32m ${a.capital}

  \u001b[0;34m [Connection] \u001b[0m

  \u001b[1;37mASN:\u001b[0;31m ${c.asn}
  \u001b[1;37mISP:\u001b[0;31m ${c.isp}
  \u001b[1;37mDomain:\u001b[0;31m ${c.domain}

  \u001b[0;34m [Timezone] \u001b[0m

  \u001b[1;37mID:\u001b[0;35m ${t.id}
  \u001b[1;37mUTC:\u001b[0;35m ${t.utc}
  \u001b[1;37mCurrent Time:\u001b[0;35m ${t.current_time}

\u001b[1;37m+---------------------------------------+     
\`\`\``;
  return ip_info;
}

// ──────────────────────────────────────────────
//  String repeater helper
// ──────────────────────────────────────────────
function repeat_to_length(s, wanted) {
  return (s.repeat(Math.floor(wanted / s.length) + 1)).substring(0, wanted);
}

// ──────────────────────────────────────────────
//  Port Scanner
// ──────────────────────────────────────────────
function portscan_ip(arg) {
  return new Promise((resolve) => {
    let ss = 'Port scan:';
    const PORTS = {
      21: 'FTP',
      22: 'SSH',
      23: 'TELNET',
      25: 'SMTP',
      53: 'DNS',
      79: 'FINGER',
      80: 'HTTP',
      88: 'KERBEROS',
      194: 'IRC',
      443: 'HTTPS',
      3306: 'MYSQL',
      3389: 'RDP',
      8080: 'ALT HTTP',
      7777: 'TERRARIA',
      25565: 'MINECRAFT',
      42806: 'DISCORD'
    };

    const portNumbers = Object.keys(PORTS).map(Number);
    let completed = 0;

    portNumbers.forEach((port) => {
      const sock = new net.Socket();
      sock.setTimeout(1000);

      sock.connect(port, arg, () => {
        ss += `\n\u001b[32;1m       [+]\u001b[37;1m Port ${port} is open on [${arg}] \u001b[33m[${port}/${PORTS[port]}]\u001b[37;1m`;
        sock.destroy();
      });

      sock.on('error', () => {
        sock.destroy();
      });

      sock.on('timeout', () => {
        sock.destroy();
      });

      sock.on('close', () => {
        completed++;
        if (completed === portNumbers.length) {
          resolve(ss);
        }
      });
    });
  });
}

// ──────────────────────────────────────────────
//  Discord User Data
// ──────────────────────────────────────────────
async function get_discord_data(token, id) {
  const headers = { Authorization: token };
  const r = await axios.get(`https://discord.com/api/v9/users/${id}`, { headers });
  const user = r.data;

  const user_id = user.id;
  const user_name = user.username;
  const user_tag = user.discriminator;
  const user_banner_color = user.banner_color;

  const message_bytes = Buffer.from(user_id, 'ascii');
  const half_token = message_bytes.toString('base64');

  const user_info = `\`\`\`ansi
\u001b[0;31mUsername:\u001b[0;36m ${user_name}
\u001b[0;31mDiscriminator:\u001b[0;36m ${user_tag}
\u001b[0;35mID:\u001b[0;36m ${user_id}
\u001b[0;33mBanner color:\u001b[0;36m ${user_banner_color}
\u001b[0;34mHalf token: ${half_token}
\`\`\``;
  return user_info;
}

// ──────────────────────────────────────────────
//  Get Discord Profile Picture (download & convert to PNG)
// ──────────────────────────────────────────────
async function get_pfp(token, id) {
  const headers = { Authorization: token };
  const r = await axios.get(`https://discord.com/api/v9/users/${id}`, { headers });
  const user = r.data;
  const avatar = user.avatar;
  const uid = user.id;

  const dir = 'avatars';
  if (!fs.existsSync(dir)) {
    fs.mkdirSync(dir, { recursive: true });
  }

  const filenameBase = path.join(dir, `${user.username}${user.discriminator}`);

  const avatarUrl = `https://cdn.discordapp.com/avatars/${uid}/${avatar}.webp`;
  const response = await axios.get(avatarUrl, { responseType: 'arraybuffer' });
  fs.writeFileSync(`${filenameBase}.webp`, response.data);

  await sharp(`${filenameBase}.webp`)
    .png()
    .toFile(`${filenameBase}.png`);

  const pfp = `${filenameBase}.png`;
  return pfp;
}

// ──────────────────────────────────────────────
//  Current Time
// ──────────────────────────────────────────────
function get_time() {
  const x = new Date();
  const timern = x.toLocaleDateString('en-US') + ' ' + x.toLocaleTimeString('en-US');
  return timern;
}

// ──────────────────────────────────────────────
//  Log Filename
// ──────────────────────────────────────────────
function log_filename() {
  const x = new Date();
  const mm = String(x.getMonth() + 1).padStart(2, '0');
  const dd = String(x.getDate()).padStart(2, '0');
  const yy = String(x.getFullYear()).slice(-2);
  const hh = String(x.getHours()).padStart(2, '0');
  const min = String(x.getMinutes()).padStart(2, '0');
  const ss = String(x.getSeconds()).padStart(2, '0');

  const lfilename = `logs/[${mm}-${dd}-${yy}]#${hh}-${min}-${ss}.txt`;

  const dir = 'logs';
  if (!fs.existsSync(dir)) {
    fs.mkdirSync(dir, { recursive: true });
  }

  return lfilename;
}

// ──────────────────────────────────────────────
//  Webhook Logger
// ──────────────────────────────────────────────
async function log_event(webhook, info) {
  if (webhooklogger) {
    try {
      const embed = new MessageBuilder()
        .setColor('#f53d3d')
        .setAuthor('Made by wfsec', 'https://cdn.discordapp.com/attachments/1050426327683055616/1050432369062072352/loglo.png')
        .addField('***Command ran / Event***', `\`\`\`${info}\`\`\``)
        .setFooter('self_bot');

      await webhook.send(embed);
    } catch (e) {
      console.log('    [WEBHOOK-LOGGER] Failed to log!');
    }
  }
}

// ──────────────────────────────────────────────
//  MAIN
// ──────────────────────────────────────────────
(async () => {
  // Write to log file
  const log_file = log_filename();
  const f = fs.createWriteStream(log_file, { flags: 'a+' });
  f.write('     selfbot | Made by wfsec#6530\n+------------------=[BOT LOGS]=------------------+\n\n');

  // Get config.json
  const rawCfg = fs.readFileSync('config.json', 'utf-8');
  const cfg = JSON.parse(rawCfg);

  const token = cfg['token'];
  const prefix = cfg['prefix'];
  const password = cfg['password'];

  const nitro_sniper = cfg['nitro-sniper'];
  const selfbot_catcher = cfg['selfbot-catcher'];
  const word_stalker = cfg['word-stalker'];
  const mention_ai = cfg['mention-ai'];
  const openai_key = cfg['openai-api-key'];
  const discord_id = cfg['discord-id'];
  const keywords = cfg['keywords'];

  const webhooklogger = cfg['webhook-logger'];
  const webhook = new Webhook(cfg['logging-webhook']);

  let sniper_status, ai_status, catcher_status, stalker_status;

  if (nitro_sniper) {
    sniper_status = 'Active';
  } else {
    sniper_status = 'Disabled';
  }
  if (mention_ai) {
    ai_status = 'Active';
  } else {
    ai_status = 'Disabled';
  }
  if (selfbot_catcher) {
    catcher_status = 'Active';
  } else {
    catcher_status = 'Disabled';
  }
  if (word_stalker) {
    stalker_status = 'Active';
  } else {
    stalker_status = 'Disabled';
  }

  const trn = get_time();
  f.write(`[${trn}] LOADED:\nNitro Sniper: ${sniper_status}\nSelfbot Catcher: ${catcher_status}\nWord Stalker: ${stalker_status}\nMention AI: ${ai_status}\n`);

  f.end();

  // Export functions for use in other modules
  module.exports = {
    iplookup_func,
    repeat_to_length,
    portscan_ip,
    get_discord_data,
    get_pfp,
    get_time,
    log_filename,
    log_event,
  };

  console.log('Bot configuration loaded successfully.');
  console.log(`Nitro Sniper: ${sniper_status}`);
  console.log(`Selfbot Catcher: ${catcher_status}`);
  console.log(`Word Stalker: ${stalker_status}`);
  console.log(`Mention AI: ${ai_status}`);
})();