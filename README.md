# 🤖 WhatsApp Bot dengan React JS

Bot WhatsApp otomatis dengan dashboard React untuk monitoring dan mengirim pesan.

## 📋 Fitur

- ✅ Auto-reply otomatis untuk pesan WhatsApp
- ✅ Dashboard React untuk monitoring
- ✅ QR Code authentication
- ✅ Riwayat pesan real-time
- ✅ Kirim pesan dari dashboard
- ✅ Socket.IO untuk komunikasi real-time

## 🛠️ Teknologi

**Backend:**
- Node.js + Express
- whatsapp-web.js
- Socket.IO
- QRCode

**Frontend:**
- React JS
- Socket.IO Client
- CSS Modern

## 🚀 Cara Instalasi

> ⚠️ **PENTING**: Project ini memerlukan Node.js versi 18 atau lebih tinggi!

### 0. Cek dan Upgrade Node.js (Jika Diperlukan)

Cek versi Node.js Anda:
```bash
node --version
```

Jika versi Anda dibawah 18, install Node.js terbaru:
- **macOS**: `brew install node` atau download dari [nodejs.org](https://nodejs.org/)
- **Windows**: Download installer dari [nodejs.org](https://nodejs.org/)
- **Linux**: `sudo apt update && sudo apt install nodejs npm`

Atau gunakan nvm (recommended):
```bash
# Install nvm
curl -o- https://raw.githubusercontent.com/nvm-sh/nvm/v0.39.0/install.sh | bash

# Install Node.js 20 (LTS)
nvm install 20
nvm use 20
```

### 1. Install Dependencies Backend

```bash
cd backend
npm install
```

### 2. Install Dependencies Frontend

```bash
cd frontend
npm install
```

### 3. Setup Environment Variables

Buat file `.env` di folder `backend`:

```bash
cp backend/.env.example backend/.env
```

Edit file `.env` jika diperlukan:
```
PORT=5000
FRONTEND_URL=http://localhost:3000
```

## 📱 Cara Menjalankan

### 1. Jalankan Backend

Buka terminal baru dan jalankan:

```bash
cd backend
npm start
```

Atau gunakan nodemon untuk development:

```bash
npm run dev
```

### 2. Jalankan Frontend

Buka terminal baru dan jalankan:

```bash
cd frontend
npm start
```

Frontend akan terbuka di browser: `http://localhost:3000`

### 3. Login WhatsApp

1. Dashboard akan menampilkan QR Code
2. Buka WhatsApp di HP
3. Pergi ke **Pengaturan** → **Perangkat Tertaut** → **Tautkan Perangkat**
4. Scan QR Code yang muncul di dashboard
5. Bot siap digunakan! ✅

## 💬 Auto Reply

Bot akan otomatis membalas pesan dengan kata kunci:

- **"halo"** atau **"hai"** → Balasan sapaan
- **"info"** atau **"bantuan"** → Informasi bot
- **"terima kasih"** → Balasan terima kasih
- **Pesan lainnya** → Konfirmasi pesan diterima

## 🎨 Fitur Dashboard

1. **Status Koneksi** - Menampilkan status bot (Terhubung/Terputus)
2. **QR Code Login** - Untuk autentikasi WhatsApp
3. **Kirim Pesan** - Kirim pesan ke nomor WhatsApp
4. **Riwayat Pesan** - Lihat semua pesan masuk dan keluar

## 📝 Struktur Folder

```
bot-wa/
├── backend/
│   ├── server.js           # Server utama
│   ├── package.json        # Dependencies backend
│   ├── .env.example        # Contoh environment variables
│   └── .gitignore
├── frontend/
│   ├── public/
│   │   └── index.html
│   ├── src/
│   │   ├── App.js          # Komponen utama
│   │   ├── App.css         # Styling
│   │   ├── index.js        # Entry point
│   │   └── index.css       # Global styles
│   ├── package.json        # Dependencies frontend
│   └── .gitignore
└── README.md
```

## 🔧 Kustomisasi Auto Reply

Edit file `backend/server.js` di bagian event handler `client.on('message')`:

```javascript
// Auto reply sederhana
if (!message.fromMe) {
  const lowerBody = message.body.toLowerCase();
  
  if (lowerBody.includes('kata_kunci')) {
    await message.reply('Balasan Anda');
  }
  // Tambahkan kondisi lainnya...
}
```

## 🌐 REST API Endpoints

- `GET /` - Status server
- `GET /api/status` - Status bot dan QR code
- `GET /api/messages` - Riwayat pesan
- `POST /api/send` - Kirim pesan
  ```json
  {
    "phone": "628123456789",
    "message": "Halo dari API"
  }
  ```

## 🔒 File yang Akan Di-generate

Backend akan membuat folder:
- `.wwebjs_auth/` - Sesi WhatsApp (jangan dihapus)
- `.wwebjs_cache/` - Cache browser

## 📌 Tips

1. **Jangan logout** dari WhatsApp Web/Desktop jika bot sedang berjalan
2. **Session tersimpan** - Setelah scan QR pertama kali, tidak perlu scan lagi
3. **Port default** - Backend: 5000, Frontend: 3000
4. **Nomor format** - Gunakan format 628xxx (62 untuk Indonesia)

## ⚠️ Troubleshooting

**QR Code tidak muncul:**
- Cek apakah backend sudah running
- Refresh halaman dashboard

**Bot tidak merespon:**
- Cek console backend untuk error
- Pastikan WhatsApp tidak dibuka di perangkat lain

**Dependencies error:**
- Hapus `node_modules` dan jalankan `npm install` lagi

## 📄 License

MIT License - Silakan digunakan dan dimodifikasi sesuai kebutuhan

## 🤝 Kontribusi

Kontribusi sangat diterima! Silakan buat pull request atau issue.

---

**Dibuat dengan ❤️ menggunakan React JS dan whatsapp-web.js**
# bot-wa
# bot-wa
