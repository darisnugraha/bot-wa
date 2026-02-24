# ⚠️ Persyaratan Node.js

## Versi Node.js Saat Ini

Sistem Anda menggunakan Node.js v16.13.1

## Persyaratan Minimum

Bot WhatsApp ini memerlukan **Node.js versi 18.0.0 atau lebih tinggi**.

## Cara Upgrade Node.js

### Metode 1: Menggunakan nvm (Recommended)

nvm (Node Version Manager) memudahkan Anda untuk mengelola berbagai versi Node.js:

```bash
# Install nvm (jika belum terinstall)
curl -o- https://raw.githubusercontent.com/nvm-sh/nvm/v0.39.0/install.sh | bash

# Restart terminal atau jalankan:
source ~/.bashrc  # atau ~/.zshrc untuk zsh

# Install Node.js 20 (LTS)
nvm install 20

# Gunakan Node.js 20
nvm use 20

# Set sebagai default
nvm alias default 20

# Verifikasi
node --version  # seharusnya menampilkan v20.x.x
```

### Metode 2: Install Langsung

#### macOS (dengan Homebrew)
```bash
brew update
brew upgrade node
```

#### macOS/Windows
Download dan install dari website resmi:
- https://nodejs.org/

Pilih versi LTS (Long Term Support)

#### Linux (Ubuntu/Debian)
```bash
curl -fsSL https://deb.nodesource.com/setup_20.x | sudo -E bash -
sudo apt-get install -y nodejs
```

## Setelah Upgrade

1. Verifikasi versi Node.js:
```bash
node --version
```

2. Hapus node_modules yang lama:
```bash
cd backend
rm -rf node_modules package-lock.json
```

3. Install ulang dependencies:
```bash
npm install
```

4. Lakukan hal yang sama untuk frontend:
```bash
cd ../frontend
rm -rf node_modules package-lock.json
npm install
```

## Mengapa Node.js 18+ Diperlukan?

Library `whatsapp-web.js` menggunakan Puppeteer yang memerlukan Node.js 18+ untuk:
- Dukungan fitur JavaScript modern
- Kompatibilitas dengan Chrome/Chromium terbaru
- Peningkatan performa dan keamanan

---

**Setelah upgrade Node.js, kembali ke README.md untuk melanjutkan instalasi.**
