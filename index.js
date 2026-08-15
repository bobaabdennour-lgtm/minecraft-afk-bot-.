const mineflayer = require('mineflayer');

const host = process.env.MC_HOST || 'abdennour30.aternos.me';
const port = parseInt(process.env.MC_PORT) || 20426;
const username = process.env.MC_USERNAME || 'KeepAliveBot';

function createBot() {
  console.log(`[+] جاري الاتصال بالسيرفر ${host}:${port} باسم ${username}...`);

  const bot = mineflayer.createBot({
    host: host,
    port: port,
    username: username,
    version: false // يتعرف على إصدار السيرفر تلقائياً
  });

  bot.on('spawn', () => {
    console.log('✅ تم دخول البوت بنجاح إلى السيرفر!');
  });

  bot.on('chat', (username, message) => {
    if (username === bot.username) return;
    console.log(`<${username}> ${message}`);
  });

  bot.on('kicked', (reason) => {
    console.log('⚠️ تم طرد البوت. السبب:', reason);
  });

  bot.on('error', (err) => {
    console.log('❌ خطأ في الاتصال:', err.message);
  });

  bot.on('end', () => {
    console.log('🔄 انفصل البوت عن السيرفر. جاري إعادة المحاولة خلال 10 ثوانٍ...');
    setTimeout(createBot, 10000);
  });
}

createBot();
