const https = require('https');

// URL Webhook PHP Anda di Unaux
const UNAUX_WEBHOOK_URL = 'https://breaksek.unaux.com/store/telegram/webhook.php?k=fztg2026';

function forwardToUnaux(payload) {
    return new Promise((resolve, reject) => {
        const data = JSON.stringify(payload);
        const url = new URL(UNAUX_WEBHOOK_URL);

        const options = {
            hostname: url.hostname,
            port: 443,
            path: url.pathname + url.search,
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Content-Length': Buffer.byteLength(data),
                // User-Agent Browser agar lolos dari proteksi Unaux
                'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36'
            },
            timeout: 10000
        };

        const req = https.request(options, (res) => {
            let body = '';
            res.on('data', chunk => body += chunk);
            res.on('end', () => resolve(body));
        });

        req.on('error', (err) => reject(err));
        req.write(data);
        req.end();
    });
}

module.exports = async (req, res) => {
    if (req.method === 'POST') {
        const update = req.body;

        if (update) {
            try {
                // Teruskan payload dari Telegram ke server Unaux PHP Anda
                await forwardToUnaux(update);
            } catch (err) {
                console.error('Gagal meneruskan ke Unaux:', err);
            }
        }

        return res.status(200).send('OK');
    }

    res.status(200).send('Telegram Webhook Relay Active');
};
