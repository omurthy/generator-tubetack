# generator-tubetack

Sails.js + Angular + Firebase full-stack uygulaması oluşturan [Yeoman](https://yeoman.io) generatörü.

Birkaç soruya cevap vererek dakikalar içinde production-ready bir proje iskeleti elde edersin:

- **Backend** — Sails.js v1.5, JWT Auth, Swagger UI, Firebase Admin SDK
- **Frontend** — Angular v21, PrimeNG, Tailwind CSS v4, Auth guard
- **Auth & DB** — Firebase Authentication + Firestore

---

## İçindekiler

- [Gereksinimler](#gereksinimler)
- [Kurulum](#kurulum)
- [Kullanım](#kullanım)
- [Sorular ve Değişkenler](#sorular-ve-değişkenler)
- [Oluşturulan Proje Yapısı](#oluşturulan-proje-yapısı)
- [Firebase Kurulumu](#firebase-kurulumu)
- [Projeyi Çalıştırma](#projeyi-çalıştırma)
- [API Endpoint'leri](#api-endpointleri)
- [Sıkça Sorulan Sorular](#sıkça-sorulan-sorular)

---

## Gereksinimler

| Araç | Minimum Sürüm | Kontrol |
|---|---|---|
| Node.js | v18+ (v24 önerilir) | `node --version` |
| npm | v9+ | `npm --version` |
| Yeoman (`yo`) | v4+ | `yo --version` |

Yeoman yüklü değilse:

```bash
npm install -g yo
```

---

## Kurulum

Generatörü global olarak yükle:

```bash
npm install -g generator-tubetack
```

> **Alternatif — Kaynaktan Yükleme**
>
> Repoyu klonlayıp yerel olarak bağlamak istersen:
>
> ```bash
> git clone https://github.com/omurtubitak/generator-tubetack.git
> cd generator-tubetack
> npm install
> npm link        # global olarak sisteme bağlar
> ```
>
> Kaldırmak için: `npm unlink generator-tubetack`

---

## Kullanım

Yeni proje oluşturmak istediğin dizine git ve komutu çalıştır:

```bash
mkdir benim-projem
cd benim-projem
yo tubetack
```

Ya da mevcut bir klasöre doğrudan:

```bash
yo tubetack
```

Generator sana birkaç soru sorar (aşağıda detayları var), cevapladıktan sonra tüm dosyaları oluşturur ve `npm install` komutlarını otomatik çalıştırır.

### Seçenekler

| Bayrak | Açıklama |
|---|---|
| `--skip-install` | `npm install` adımını atla (CI/CD veya hızlı test için) |
| `--force` | Mevcut dosyaların üzerine yazmadan önce sormadan devam et |

```bash
yo tubetack --skip-install
```

---

## Sorular ve Değişkenler

Generator çalıştığında aşağıdaki soruları sorar. Her soruyu boş geçersen varsayılan değer kullanılır.

### 1. Proje adı
```
? Proje adı (kebab-case, klasör adı olarak kullanılır): my-app
```
- Oluşturulacak klasörün adıdır
- Yalnızca küçük harf, rakam ve tire (`-`) içerebilir
- `package.json`'larda paket adı olarak kullanılır
- **Örnek:** `my-app`, `blog-api`, `ecommerce-panel`

### 2. Proje başlığı
```
? Proje başlığı (UI ve API dokümantasyonunda gösterilir): My App
```
- Tarayıcı sekmesinde, Swagger UI'da ve login/register sayfalarında görünür
- Boşluk ve büyük harf içerebilir
- **Örnek:** `My App`, `Blog Paneli`, `E-Commerce`

### 3. Kısa açıklama
```
? Kısa açıklama: Sails.js + Angular + Firebase full-stack uygulaması
```
- `package.json`'lardaki `description` alanı ve `README.md`'ye yazılır
- Login/register sayfasının sol panelindeki alt yazı olarak da görünür

### 4. Yazar adı
```
? Yazar / takım adı: John Doe
```
- Backend `package.json`'daki `author` alanına yazılır

### 5. Firebase Web API Key
```
? Firebase Web API Key (boş bırakabilirsiniz, sonradan eklenebilir): AIzaSy...
```
- Firebase Authentication REST API'ye istek atmak için gerekli
- **Boş bırakılırsa** login/register çalışmaz — sonradan `api/config/custom.js` dosyasından eklenebilir
- Firebase Console'dan alınır: **Proje Ayarları → Genel → Web API Anahtarı**

### 6. Backend API portu
```
? Backend API portu: 1337
```
- Sails.js sunucusunun dinleyeceği port
- Varsayılan: `1337`

### 7. Frontend UI portu
```
? Frontend UI portu: 4200
```
- Angular dev server'ın dinleyeceği port
- Varsayılan: `4200`
- Bu değer backend'deki CORS ayarlarına otomatik olarak yansır

---

## Oluşturulan Proje Yapısı

```
<proje-adı>/
├── README.md
├── .gitignore
│
├── api/                              # Sails.js backend
│   ├── app.js                        # Uygulama giriş noktası
│   ├── package.json
│   ├── nodemon.json
│   ├── .sailsrc
│   ├── .eslintrc
│   │
│   ├── api/
│   │   ├── controllers/
│   │   │   ├── AuthController.js     # Login, register, me endpoint'leri
│   │   │   └── SwaggerController.js  # Swagger UI sayfası
│   │   ├── models/                   # Waterline modelleri (boş, hazır)
│   │   ├── policies/                 # Middleware'ler (boş, hazır)
│   │   └── helpers/                  # Yardımcı fonksiyonlar (boş, hazır)
│   │
│   ├── config/
│   │   ├── routes.js                 # API route tanımları
│   │   ├── custom.js                 # Firebase API Key buraya girer
│   │   ├── security.js               # CORS ayarları
│   │   ├── swaggergenerator.js       # Swagger konfigürasyonu
│   │   ├── datastores.js             # Veritabanı bağlantıları
│   │   ├── policies.js               # Policy atamaları
│   │   └── env/
│   │       └── production.js         # Production overrides
│   │
│   ├── lib/
│   │   └── firebase.js               # Firebase Admin SDK başlatma
│   │
│   └── swagger/                      # Otomatik üretilen swagger.json
│
└── ui/                               # Angular frontend
    ├── package.json
    ├── angular.json
    ├── tsconfig.json
    │
    └── src/
        ├── index.html
        ├── main.ts
        ├── styles.scss
        │
        ├── environments/
        │   ├── environment.ts         # apiUrl → http://localhost:<API_PORT>
        │   └── environment.prod.ts
        │
        └── app/
            ├── app.config.ts          # PrimeNG + Router + HttpClient
            ├── app.routes.ts          # Route tanımları (auth guard'lı)
            │
            ├── core/
            │   ├── guards/
            │   │   └── auth.guard.ts  # authGuard + guestGuard
            │   └── services/
            │       └── auth.service.ts # Login, register, logout
            │
            ├── features/
            │   ├── auth/
            │   │   ├── login/         # Login sayfası (PrimeNG form)
            │   │   └── register/      # Kayıt sayfası
            │   └── dashboard/         # Ana sayfa (auth guard korumalı)
            │
            └── layout/
                ├── component/
                │   ├── app.layout.ts  # Ana layout wrapper
                │   ├── app.topbar.ts  # Üst bar (dark mode + user menu)
                │   ├── app.sidebar.ts # Sol menü
                │   ├── app.menu.ts    # Menü yapısı
                │   ├── app.menuitem.ts
                │   └── app.footer.ts
                └── service/
                    └── layout.service.ts # Dark mode, sidebar state
```

---

## Firebase Kurulumu

Generator Firebase'i auth ve veritabanı katmanı olarak kullanır. İki ayrı Firebase credential'ına ihtiyaç vardır:

### 1. Firebase Web API Key (frontend/auth işlemleri için)

Login ve register işlemlerinde Firebase Authentication REST API'ye istek atmak için kullanılır.

1. [Firebase Console](https://console.firebase.google.com) → Projeyi seç
2. Sol alttaki **⚙️ Proje Ayarları** → **Genel** sekmesi
3. **"Web API Anahtarı"** değerini kopyala
4. `api/config/custom.js` dosyasını aç ve yapıştır:

```js
// api/config/custom.js
module.exports.custom = {
  firebaseApiKey: process.env.FIREBASE_API_KEY || 'AIzaSy_BURAYA_YAPISTIR',
};
```

> Generator çalışırken bu key'i girerseniz otomatik olarak yazılır.

### 2. Firebase Service Account JSON (backend/admin işlemleri için)

Sails.js backend'inin Firebase Admin SDK'yı kullanabilmesi için gerekli.

1. [Firebase Console](https://console.firebase.google.com) → Projeyi seç
2. Sol alttaki **⚙️ Proje Ayarları** → **Hizmet Hesapları** sekmesi
3. **"Yeni özel anahtar oluştur"** butonuna tıkla → JSON dosyasını indir
4. İndirilen dosyayı projenin `api/` klasörüne koy ve adını değiştir:

```
api/firebase-service-account.json
```

> Bu dosyayı **asla git'e commit etme** — `.gitignore`'a ekli gelir.

### 3. Firebase Authentication'ı Aktif Et

Firebase Console → **Authentication** → **Oturum açma yöntemi** → **E-posta/Şifre**'yi etkinleştir.

---

## Projeyi Çalıştırma

Her iki servis **ayrı terminal**de çalışmalıdır.

### Backend (Sails.js API)

```bash
cd <proje-adı>/api
npm run dev
```

Başarıyla başladığında:

```
info: Starting app...
info: Sails              ✓ 
info: ¡ sails lifted !   http://localhost:1337
```

Erişim noktaları:
- REST API: `http://localhost:1337`
- Swagger UI: `http://localhost:1337/swagger`

> **Not:** İlk çalıştırmada `swagger/swagger.json` otomatik üretilir.  
> Eğer `/swagger` 404 dönüyorsa sunucuyu bir kez yeniden başlat.

### Frontend (Angular)

```bash
cd <proje-adı>/ui
npm start
```

Başarıyla başladığında:

```
✔ Compiled successfully.
➜  Local:   http://localhost:4200/
```

Uygulama `http://localhost:4200` adresinde açılır.

---

## API Endpoint'leri

| Method | URL | Açıklama | Auth |
|---|---|---|---|
| `POST` | `/api/auth/register` | Yeni kullanıcı kaydı | Hayır |
| `POST` | `/api/auth/login` | Giriş — `token` döner | Hayır |
| `GET` | `/api/auth/me` | Oturum açmış kullanıcı | Bearer token |

### Örnek: Login

```bash
curl -X POST http://localhost:1337/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"test@example.com","password":"123456"}'
```

Yanıt:
```json
{
  "token": "eyJhbGci...",
  "refreshToken": "AMf-vBz...",
  "user": {
    "id": "abc123",
    "email": "test@example.com",
    "name": null
  }
}
```

---

## Sıkça Sorulan Sorular

**`yo tubetack` komutu bulunamıyor.**  
Yeoman kurulu değil. `npm install -g yo` ile kur, ardından `npm install -g generator-tubetack`.

**Login sayfasında "Giriş başarısız" hatası alıyorum.**  
`api/config/custom.js` dosyasındaki `firebaseApiKey` boş veya yanlış. Firebase Console'dan doğru key'i al ve güncelle.

**`/swagger` sayfası 404 dönüyor.**  
`api/swagger/` dizini oluşturulmamış veya sunucu hiç başlatılmamış. Sunucuyu başlatıp bir kez yeniden başlat.

**CORS hatası alıyorum.**  
UI farklı bir portta çalışıyor olabilir. `api/config/security.js` dosyasındaki `allowOrigins` değerini güncelle:
```js
allowOrigins: ['http://localhost:SENIN_PORTUN'],
```

**Production'a deploy etmek istiyorum.**  
`api/config/env/production.js` dosyasını incele. Ortam değişkenleri:
- `FIREBASE_SERVICE_ACCOUNT` — servis hesabı JSON içeriği (string)
- `FIREBASE_API_KEY` — Firebase Web API Key
- `FRONTEND_URL` — CORS için frontend URL

---

## Lisans

MIT
