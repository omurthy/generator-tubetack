/**
 * lib/firebase.js
 *
 * Firebase Admin SDK — tek seferlik başlatılır, require() cache'i sayesinde
 * her yerden aynı instance döner.
 *
 * Lokal geliştirme:
 *   Firebase Console → Project Settings → Service Accounts →
 *   "Generate new private key" → dosyayı `api/firebase-service-account.json` olarak kaydet
 *
 * Production (Render vb.):
 *   FIREBASE_SERVICE_ACCOUNT env variable'ına JSON içeriğini string olarak ekle
 */

const admin = require('firebase-admin');

if (!admin.apps.length) {
  let serviceAccount;

  if (process.env.FIREBASE_SERVICE_ACCOUNT) {
    // Production: env variable'dan oku
    try {
      serviceAccount = JSON.parse(process.env.FIREBASE_SERVICE_ACCOUNT);
    } catch (e) {
      throw new Error(
        '\n\n❌  FIREBASE_SERVICE_ACCOUNT env variable geçerli bir JSON değil!\n' +
        '   Render → Environment → FIREBASE_SERVICE_ACCOUNT değerini kontrol et.\n'
      );
    }
  } else {
    // Lokal: dosyadan oku
    try {
      serviceAccount = require('../firebase-service-account.json');
    } catch (e) {
      throw new Error(
        '\n\n❌  firebase-service-account.json bulunamadı!\n' +
        '   Firebase Console → Project Settings → Service Accounts →\n' +
        '   "Generate new private key" → dosyayı api/ klasörüne kaydet.\n'
      );
    }
  }

  admin.initializeApp({
    credential: admin.credential.cert(serviceAccount),
    projectId: serviceAccount.project_id,
  });
}

const db   = admin.firestore();
const auth = admin.auth();

module.exports = { admin, db, auth };
