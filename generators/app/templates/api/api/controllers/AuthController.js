/**
 * AuthController.js
 *
 * Firebase Auth (REST API) + Firestore kullanır.
 * - login   → Firebase Auth REST API ile giriş → idToken döner
 * - register → Admin SDK ile kullanıcı oluştur + Firestore'a yaz → idToken döner
 * - me      → idToken doğrula → Firestore'dan kullanıcı bilgisi döner
 */

const { auth, db } = require('../../lib/firebase');

const FIREBASE_SIGN_IN_URL =
  'https://identitytoolkit.googleapis.com/v1/accounts:signInWithPassword';

// Firebase Auth REST API ile email/password girişi
async function firebaseSignIn(email, password, apiKey) {
  const response = await fetch(`${FIREBASE_SIGN_IN_URL}?key=${apiKey}`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ email, password, returnSecureToken: true }),
  });

  const data = await response.json();

  if (!response.ok) {
    const code = data?.error?.message || 'UNKNOWN';
    throw Object.assign(new Error(code), { status: response.status });
  }

  return data; // { idToken, refreshToken, localId, email, expiresIn }
}

module.exports = {

  /**
   * POST /api/auth/login
   */
  login: async function(req, res) {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.badRequest({ message: 'Email ve şifre gereklidir.' });
    }

    let firebaseData;
    try {
      firebaseData = await firebaseSignIn(
        email.toLowerCase(),
        password,
        sails.config.custom.firebaseApiKey
      );
    } catch (err) {
      const msg = err.message.includes('EMAIL_NOT_FOUND') || err.message.includes('INVALID_PASSWORD')
        ? 'Geçersiz email veya şifre.'
        : 'Giriş sırasında bir hata oluştu.';
      return res.status(401).json({ message: msg });
    }

    // Firestore'dan ek kullanıcı bilgisi
    const userDoc = await db.collection('users').doc(firebaseData.localId).get();
    const userData = userDoc.exists ? userDoc.data() : {};

    return res.ok({
      token: firebaseData.idToken,
      refreshToken: firebaseData.refreshToken,
      user: {
        id:    firebaseData.localId,
        email: firebaseData.email,
        name:  userData.name || null,
      },
    });
  },

  /**
   * POST /api/auth/register
   */
  register: async function(req, res) {
    const { email, password, name } = req.body;

    if (!email || !password) {
      return res.badRequest({ message: 'Email ve şifre gereklidir.' });
    }

    // Firebase Auth'da kullanıcı oluştur
    let userRecord;
    try {
      userRecord = await auth.createUser({
        email: email.toLowerCase(),
        password,
        displayName: name || undefined,
      });
    } catch (err) {
      if (err.code === 'auth/email-already-exists') {
        return res.status(409).json({ message: 'Bu email zaten kayıtlı.' });
      }
      return res.status(500).json({ message: 'Kayıt sırasında bir hata oluştu.' });
    }

    // Firestore'a ek bilgileri yaz
    await db.collection('users').doc(userRecord.uid).set({
      email: email.toLowerCase(),
      name:  name || null,
      createdAt: Date.now(),
    });

    // Hemen giriş yap → idToken al
    let firebaseData;
    try {
      firebaseData = await firebaseSignIn(
        email.toLowerCase(),
        password,
        sails.config.custom.firebaseApiKey
      );
    } catch (err) {
      // Kullanıcı oluşturuldu ama token alınamadı — yine de başarı dön
      return res.ok({ message: 'Kayıt başarılı. Lütfen giriş yapın.' });
    }

    return res.ok({
      token: firebaseData.idToken,
      refreshToken: firebaseData.refreshToken,
      user: {
        id:    userRecord.uid,
        email: userRecord.email,
        name:  name || null,
      },
    });
  },

  /**
   * GET /api/auth/me
   */
  me: async function(req, res) {
    const authHeader = req.headers['authorization'];
    if (!authHeader || !authHeader.startsWith('Bearer ')) {
      return res.status(401).json({ message: 'Token gereklidir.' });
    }

    const idToken = authHeader.split(' ')[1];

    let decoded;
    try {
      decoded = await auth.verifyIdToken(idToken);
    } catch (err) {
      return res.status(401).json({ message: 'Geçersiz veya süresi dolmuş token.' });
    }

    const userDoc = await db.collection('users').doc(decoded.uid).get();
    const userData = userDoc.exists ? userDoc.data() : {};

    return res.ok({
      id:    decoded.uid,
      email: decoded.email,
      name:  userData.name || null,
    });
  },

};
