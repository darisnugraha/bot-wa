# 🔧 Fix Install Error - Node.js Version

## ❌ Masalah
```
npm WARN EBADENGINE Unsupported engine
  package: 'whatsapp-web.js@1.34.6',
  required: { node: '>=18.0.0' },
  current: { node: 'v16.13.1', npm: '8.1.2' }
```

Dependencies tidak terinstall karena Node.js v16 tidak kompatibel.

## ✅ Solusi: Upgrade ke Node.js 20 (LTS)

### Step 1: Install Node.js 20 dengan nvm

```bash
# Install Node.js 20 (LTS)
nvm install 20

# Gunakan Node.js 20
nvm use 20

# Set sebagai default
nvm alias default 20

# Verifikasi (harus menampilkan v20.x.x)
node --version
```

### Step 2: Install Dependencies Backend

```bash
# Masuk ke folder backend
cd /Users/ngtc/Documents/bot-wa/backend

# Install dependencies
npm install
```

### Step 3: Install Dependencies Frontend

```bash
# Masuk ke folder frontend
cd /Users/ngtc/Documents/bot-wa/frontend

# Install dependencies
npm install
```

### Step 4: Jalankan Aplikasi

**Terminal 1 - Backend:**
```bash
cd /Users/ngtc/Documents/bot-wa/backend
npm start
```

**Terminal 2 - Frontend:**
```bash
cd /Users/ngtc/Documents/bot-wa/frontend
npm start
```

---

## 🎯 Perintah Lengkap (Copy-Paste)

```bash
# 1. Install dan gunakan Node.js 20
nvm install 20
nvm use 20
nvm alias default 20
node --version

# 2. Install backend
cd /Users/ngtc/Documents/bot-wa/backend
npm install

# 3. Install frontend  
cd /Users/ngtc/Documents/bot-wa/frontend
npm install

# 4. Jalankan backend (terminal 1)
cd /Users/ngtc/Documents/bot-wa/backend
npm start

# 5. Jalankan frontend (terminal 2 - buka tab baru)
cd /Users/ngtc/Documents/bot-wa/frontend
npm start
```

---

## 📋 Checklist

- [ ] Node.js 20 terinstall (`node --version` = v20.x.x)
- [ ] Backend dependencies terinstall (ada folder `backend/node_modules/`)
- [ ] Frontend dependencies terinstall (ada folder `frontend/node_modules/`)
- [ ] Backend berjalan di `http://localhost:5000`
- [ ] Frontend berjalan di `http://localhost:3000`
- [ ] QR Code muncul di dashboard

---

## ❓ Jika Masih Error

### Error: "nvm: command not found"

Install nvm dulu:
```bash
curl -o- https://raw.githubusercontent.com/nvm-sh/nvm/v0.39.0/install.sh | bash
source ~/.zshrc
```

### Error: Port 5000 atau 3000 sudah digunakan

Cari dan matikan process yang menggunakan port:
```bash
# Cek port 5000
lsof -ti:5000 | xargs kill -9

# Cek port 3000
lsof -ti:3000 | xargs kill -9
```

### Dependencies masih error setelah install

Hapus cache dan install ulang:
```bash
cd backend
rm -rf node_modules package-lock.json
npm cache clean --force
npm install

cd ../frontend
rm -rf node_modules package-lock.json
npm cache clean --force
npm install
```

---

**Setelah semua langkah selesai, bot WhatsApp siap digunakan! 🚀**
