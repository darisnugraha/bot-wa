# 🚀 Panduan Cepat - Bot WhatsApp

## Langkah Cepat Memulai

### 1️⃣ Cek Versi Node.js
```bash
node --version
```
**Harus v18.0.0 atau lebih tinggi!**  
Jika tidak, baca: [NODE_VERSION_INFO.md](NODE_VERSION_INFO.md)

### 2️⃣ Install Dependencies

**Backend:**
```bash
cd backend
npm install
```

**Frontend:**
```bash
cd frontend
npm install
```

### 3️⃣ Jalankan Aplikasi

**Terminal 1 - Backend:**
```bash
cd backend
npm start
```
✅ Backend berjalan di `http://localhost:5000`

**Terminal 2 - Frontend:**
```bash
cd frontend
npm start
```
✅ Dashboard buka otomatis di browser: `http://localhost:3000`

### 4️⃣ Login WhatsApp

1. Dashboard akan menampilkan **QR Code**
2. Buka **WhatsApp di HP**
3. Masuk ke: **Pengaturan** → **Perangkat Tertaut** → **Tautkan Perangkat**
4. **Scan QR Code** di dashboard
5. ✅ **Bot siap!**

## 🎯 Fitur-Fitur Utama

### Auto Reply
Bot otomatis membalas pesan dengan kata kunci:
- "**halo**" / "**hai**" → Balasan sapaan
- "**info**" / "**bantuan**" → Informasi bot
- "**terima kasih**" → Balasan terima kasih
- Pesan lain → Konfirmasi diterima

### Dashboard Features
- ✅ Status koneksi real-time
- ✅ QR Code untuk login
- ✅ Kirim pesan ke nomor WhatsApp
- ✅ Riwayat semua pesan masuk/keluar

## 📱 Format Nomor Telepon

Untuk mengirim pesan dari dashboard:
- **Indonesia**: `628123456789` (tanpa +)
- **Internasional**: `60123456789` (contoh Malaysia)

## 🔧 Kustomisasi Auto Reply

Edit file [backend/server.js](backend/server.js) bagian:

```javascript
client.on('message', async (message) => {
  if (!message.fromMe) {
    const lowerBody = message.body.toLowerCase();
    
    // Tambahkan kondisi baru di sini
    if (lowerBody.includes('kataKunci')) {
      await message.reply('Balasan Anda');
    }
  }
});
```

## ❓ Troubleshooting

| Masalah | Solusi |
|---------|--------|
| QR Code tidak muncul | Cek backend sudah running, refresh browser |
| Bot tidak merespon | Lihat console backend untuk error |
| Error saat install | Pastikan Node.js ≥ v18 |
| "Unsupported engine" | Upgrade Node.js ke v18+ |

## 📖 Dokumentasi Lengkap

Baca [README.md](README.md) untuk informasi lengkap.

## 🆘 Butuh Bantuan?

1. Pastikan Node.js versi 18+
2. Cek kedua terminal (backend & frontend) tidak ada error
3. Pastikan port 5000 dan 3000 tidak dipakai aplikasi lain

---

**Selamat mencoba! 🎉**
