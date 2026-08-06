const https = require('https');

module.exports = async (req, res) => {
    // Tangkap update pesan dari Telegram (Webhook)
    const update = req.body;

    if (update && update.message) {
        const chatId = update.message.chat.id;
        const text = update.message.text;

        // Contoh: Teruskan pesan ke Unaux / Database Anda, atau balas langsung
        console.log(`Pesan masuk dari ${chatId}: ${text}`);
    }

    // Beri respon OK ke Telegram
    res.status(200).send('OK');
};
