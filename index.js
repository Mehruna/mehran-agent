const express = require("express");
const axios = require("axios");

const TOKEN = process.env.BOT_TOKEN;
const TELEGRAM_API = `https://api.telegram.org/bot${TOKEN}`;
const app = express();

app.use(express.json());

// رفتار ایجنت
function agent(input) {
    return `
مهران جان! امروز وقتشه بدرخشی 🔥⚡💥
ورودی امروزت: "${input}"
بر اساسش یک هدف تطبیقی ساختم.
چالش امروزت: ۸ دقیقه پیاده‌روی سریع.
نشون بده — این چالش رو می‌زنی یا نه؟ 🔥⚡💥
`;
}

app.post("/webhook", async (req, res) => {
    const message = req.body.message;
    if (!message) return res.sendStatus(200);

    const chatId = message.chat.id;
    const userText = message.text;

    const response = agent(userText);

    await axios.post(`${TELEGRAM_API}/sendMessage`, {
        chat_id: chatId,
        text: response
    });

    res.sendStatus(200);
});

app.listen(3000, () => console.log("Agent server running"));
