const { Client, LocalAuth } = require("whatsapp-web.js");
const express = require("express");
const socketIO = require("socket.io");
const qrcode = require("qrcode");
const http = require("http");
const cors = require("cors");
require("dotenv").config();

const app = express();
const server = http.createServer(app);
const io = socketIO(server, {
  cors: {
    origin: process.env.FRONTEND_URL || "http://localhost:3000",
    methods: ["GET", "POST"],
  },
});

app.use(cors());
app.use(express.json());

// Inisialisasi WhatsApp Client
const client = new Client({
  authStrategy: new LocalAuth(),
  puppeteer: {
    headless: true,
    args: ["--no-sandbox", "--disable-setuid-sandbox"],
  },
});

let qrCodeData = "";
let isClientReady = false;
let messageHistory = [];

// Event: Generate QR Code
client.on("qr", async (qr) => {
  console.log("QR Code diterima, scan untuk login");
  qrCodeData = await qrcode.toDataURL(qr);
  io.emit("qr", qrCodeData);
  io.emit("status", "QR Code siap, silakan scan");
});

// Event: Client Ready
client.on("ready", () => {
  console.log("Client WhatsApp siap!");
  isClientReady = true;
  io.emit("ready", "Bot WhatsApp sudah terhubung");
  io.emit("status", "Terhubung");
});

// Event: Pesan Masuk
client.on("message", async (message) => {
  console.log(`Pesan dari ${message.from}: ${message.body}`);

  const messageData = {
    from: message.from,
    body: message.body,
    timestamp: new Date().toISOString(),
    fromMe: message.fromMe,
  };

  messageHistory.push(messageData);
  io.emit("message", messageData);

  // Auto reply sederhana
  if (!message.fromMe) {
    const lowerBody = message.body.toLowerCase();

    if (lowerBody.includes("halo") || lowerBody.includes("hai")) {
      await message.reply("Halo! Ada yang bisa saya bantu? 😊");
    } else if (lowerBody.includes("info") || lowerBody.includes("bantuan")) {
      await message.reply(
        "Ini adalah bot otomatis. Kirim pesan dan saya akan merespon! 🤖",
      );
    } else if (
      lowerBody.includes("terima kasih") ||
      lowerBody.includes("thanks")
    ) {
      await message.reply("Sama-sama! Senang bisa membantu 🙏");
    } else {
      await message.reply(
        `Terima kasih atas pesan Anda: "${message.body}"\n\nSaya adalah bot otomatis. Pesan Anda telah diterima!`,
      );
    }
  }
});

// Event: Disconnect
client.on("disconnected", (reason) => {
  console.log("Client terputus:", reason);
  isClientReady = false;
  io.emit("status", "Terputus");
});

// Socket.IO Connection
io.on("connection", (socket) => {
  console.log("Client frontend terhubung");

  // Kirim status dan QR saat koneksi
  socket.emit("status", isClientReady ? "Terhubung" : "Menunggu QR Code");
  if (qrCodeData) {
    socket.emit("qr", qrCodeData);
  }

  // Kirim history pesan
  socket.emit("messageHistory", messageHistory);

  // Handle pengiriman pesan dari frontend
  socket.on("sendMessage", async (data) => {
    try {
      const { phone, message } = data;
      const chatId = phone.includes("@c.us") ? phone : `${phone}@c.us`;
      await client.sendMessage(chatId, message);
      socket.emit("messageSent", {
        success: true,
        message: "Pesan berhasil dikirim",
      });
    } catch (error) {
      socket.emit("messageSent", { success: false, error: error.message });
    }
  });

  socket.on("disconnect", () => {
    console.log("Client frontend terputus");
  });
});

// REST API Endpoints
app.get("/", (req, res) => {
  res.json({
    status: "Bot WhatsApp berjalan",
    connected: isClientReady,
  });
});

app.get("/api/status", (req, res) => {
  res.json({
    connected: isClientReady,
    qrCode: qrCodeData,
  });
});

app.get("/api/messages", (req, res) => {
  res.json({ messages: messageHistory });
});

app.post("/api/send", async (req, res) => {
  try {
    const { phone, message } = req.body;
    if (!phone || !message) {
      return res.status(400).json({ error: "Phone dan message diperlukan" });
    }

    const chatId = phone.includes("@c.us") ? phone : `${phone}@c.us`;
    await client.sendMessage(chatId, message);
    res.json({ success: true, message: "Pesan berhasil dikirim" });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});

// Inisialisasi Client
client.initialize();

// Start Server
const PORT = process.env.PORT || 5000;
server.listen(PORT, () => {
  console.log(`Server berjalan di port ${PORT}`);
});
