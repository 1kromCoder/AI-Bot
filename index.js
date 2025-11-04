import TelegramBot from "node-telegram-bot-api";
import { GoogleGenerativeAI } from "@google/generative-ai";

const BOT_TOKEN = "7990950803:AAH2PqSmpEUFw1MKuTOZPwj-_XugCt-hkNc";
const GEMINI_API_KEY = "AIzaSyA8ylNjD6UCbmI9LTF2-52cRlifS0XVDRQ";

const bot = new TelegramBot(BOT_TOKEN, { polling: true });
const genAI = new GoogleGenerativeAI(GEMINI_API_KEY);

const model = genAI.getGenerativeModel({ model: "gemini-2.0-flash" });


bot.onText(/\/start/, (msg) => {
  bot.sendMessage(
    msg.chat.id,
    "Salom, Ikromxonning AI botiga xush kelibsiz! 🤖"
  );
});

bot.onText(/\/warof/, (msg) => {
  bot.sendMessage(msg.chat.id, "Qalesan warof dalbayob");
});

bot.onText(/\/ikrom/, (msg) => {
  bot.sendMessage(msg.chat.id, "Assalomu aleykum ikromxon aka, yaxshimis?");
});

bot.onText(/\/call/, (msg) => {
  const accountInfo = `
📇 Account: Ikromxon
📞 Telefon: +998 90 123 45 67
📧 Email: ikrom@example.com
🟢 Status: Online
  `;
  bot.sendMessage(msg.chat.id, accountInfo);
});


bot.on("message", async (msg) => {
  const chatId = msg.chat.id;
  const text = msg.text;

  if (
    text.startsWith("/start") ||
    text.startsWith("/warof") ||
    text.startsWith("/ikrom") ||
    text.startsWith("/call")
  )
    return;

  try {
    const result = await model.generateContent(text);
    const answer = result.response?.text() || "Javob topilmadi.";

    bot.sendMessage(chatId, answer);
  } catch (err) {
    console.log("Xatolik:", err);
    bot.sendMessage(chatId, "Xatolik! AI ishlamadi ❗❗❗");
  }
});

console.log("Bot ishlayapti! 🚀");
