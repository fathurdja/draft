/**
 * KONFIGURASI FIREBASE UNTUK REAL-TIME DRAFT PICK AUCTION
 * ========================================================
 * Cara mengisi:
 * 1. Buka https://console.firebase.google.com/ -> buat project baru (gratis).
 * 2. Klik ikon Web (</>) -> Register app -> salin nilai firebaseConfig di bawah ini.
 * 3. Aktifkan Authentication -> Sign-in method -> Anonymous.
 * 4. Aktifkan Firestore Database -> paste isi file `firestore.rules` di tab Rules.
 * 5. Simpan file ini, lalu deploy folder ini ke Netlify atau Vercel.
 */

window.__APP_ID = 'tech-draft-auction-v1';

window.__FIREBASE_CONFIG = {
  apiKey: 'AIzaSyA7Hs4YI6T4_c0Ho2AmUzZbmbUPkHjmvaU',
  authDomain: 'cloud-ca795.firebaseapp.com',
  projectId: 'cloud-ca795',
  storageBucket: 'cloud-ca795.firebasestorage.app',
  messagingSenderId: '108961684618',
  appId: '1:108961684618:web:7bee2d0de2ec9051e82173'
};
