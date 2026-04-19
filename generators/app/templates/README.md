# <%= projectTitle %>

<%= description %>

Full-stack web uygulaması — **Sails.js** (backend API) + **Angular** (frontend UI) + **Firebase** (kimlik doğrulama & veritabanı).

---

## Proje Yapısı

```
<%= projectName %>/
├── api/          # Sails.js backend — REST API
└── ui/           # Angular frontend
```

---

## Teknoloji Yığını

| Katman | Teknoloji |
|---|---|
| Backend | Sails.js v1.5, Node.js ^24 |
| Frontend | Angular v21, PrimeNG, Tailwind CSS |
| Auth & DB | Firebase Auth + Firestore |
| API Docs | Swagger UI (`/swagger`) |

---

## Başlamadan Önce: Firebase Kurulumu

Backend Firebase Admin SDK kullandığı için **servis hesabı JSON dosyasını** lokale indirmen gerekiyor.

### Adımlar

1. [Firebase Console](https://console.firebase.google.com) → Projeyi seç
2. Sol alttaki **Proje Ayarları** (⚙️) → **Hizmet Hesapları** sekmesi
3. **"Yeni özel anahtar oluştur"** butonuna tıkla → JSON dosyasını indir
4. İndirilen dosyayı `api/` klasörüne koy ve adını şu şekilde değiştir:

```
api/firebase-service-account.json
```

> Bu dosyayı asla `git`'e commit etme — gizli anahtar içerir.

---

## Kurulum ve Çalıştırma

Her iki projenin **ayrı terminal**de çalışması gerekiyor.

### 1. Backend — Sails.js API (port <%= apiPort %>)

```bash
cd api
npm install
npm run dev
```

API çalışmaya başladığında:
- REST API: `http://localhost:<%= apiPort %>`
- Swagger Docs: `http://localhost:<%= apiPort %>/swagger`

### 2. Frontend — Angular (port <%= uiPort %>)

```bash
cd ui
npm install
npm start
```

Uygulama açılır: `http://localhost:<%= uiPort %>`

---

## API Endpoint'leri

| Method | URL | Açıklama |
|---|---|---|
| `POST` | `/api/auth/register` | Yeni kullanıcı kaydı |
| `POST` | `/api/auth/login` | Kullanıcı girişi — JWT token döner |
| `GET` | `/api/auth/me` | Token ile mevcut kullanıcı bilgisi |

Tüm endpoint'lerin detaylı dokümantasyonu için Swagger UI'ı kullan: `http://localhost:<%= apiPort %>/swagger`

---

## CORS

Backend, yalnızca `http://localhost:<%= uiPort %>` adresinden gelen istekleri kabul edecek şekilde yapılandırılmıştır. Farklı bir port kullanıyorsan `api/config/security.js` dosyasındaki `allowOrigins` değerini güncelle.

---

## Ortam Değişkenleri

| Değişken | Açıklama |
|---|---|
| `FIREBASE_API_KEY` | Firebase Web API Key |
| `FIREBASE_SERVICE_ACCOUNT` | Production'da servis hesabı JSON (string olarak) |
| `FRONTEND_URL` | Production'da frontend URL (CORS için) |

---

## Gereksinimler

- Node.js v24+
- npm v11+
