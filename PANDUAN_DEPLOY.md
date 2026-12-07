# Panduan Deploy & Pemakaian Praktikum (Cloud Rumble Draft)

Folder ini sudah siap di-deploy ke **Netlify** atau **Vercel** sebagai game draft & lelang real-time bergaya **Creator Rumble** (khusus edukasi praktikum, tanpa aset foto/gambar).

## 1. Setup Firebase (Sekali Saja, Gratis)
1. Buka [Firebase Console](https://console.firebase.google.com/) → klik **Add project** (atau Create a project).
2. Di menu kiri, buka **Build → Authentication → Get started → Sign-in method**, lalu aktifkan **Anonymous** → **Save**.
3. Buka **Build → Firestore Database → Create database**:
   - Pilih lokasi terdekat (mis. `asia-southeast2` Jakarta atau `asia-southeast1` Singapore).
   - Start in production mode → masuk ke tab **Rules** → salin seluruh isi file `firestore.rules` lalu klik **Publish**.
4. Buka **Project Settings** (ikon gerigi di kiri atas) → scroll ke **Your apps** → klik ikon Web **`</>`** → beri nama bebas (mis. `cloud-rumble-draft`) → salin nilai `firebaseConfig`.
5. Buka file `firebase-config.js` di folder ini, lalu ganti bagian `PASTE_...` dengan nilai `firebaseConfig` Anda dan simpan.

## 2. Deploy ke Netlify atau Vercel (Gratis)
### Opsi A: Netlify Drop (Paling Cepat, Tanpa Install Apa-apa)
1. Buka [https://app.netlify.com/drop](https://app.netlify.com/drop) dan login.
2. Tarik (drag & drop) seluruh folder `DRAFTPICK CLOUD` ke halaman tersebut.
3. Selesai! Anda langsung mendapat URL publik `https://....netlify.app`.

### Opsi B: Vercel (Via GitHub atau CLI)
- **Via GitHub:** Push isi folder ini ke GitHub, buka [https://vercel.com](https://vercel.com) → **Add New → Project** → import repo → **Deploy**.
- **Via CLI:** Jalankan `npx vercel --prod` di dalam folder ini.

> **Penting:** Setelah mendapat domain dari Netlify/Vercel (mis. `nama-site.netlify.app` atau `nama-site.vercel.app`), buka kembali **Firebase Console → Authentication → Settings → Authorized domains** → klik **Add domain** dan masukkan domain tersebut.

## 3. Alur Permainan Cloud Rumble Edukatif di Kelas
1. **Ketua Tim = Cloud Engineer:**
   - Pada halaman Setup, semua nama yang dipilih menjadi **👑 Ketua Tim** otomatis berperan sebagai **☁️ Cloud Engineer**.
   - Opsional: Anda dapat menambahkan catatan keahlian di daftar nama dengan tanda `|`, misalnya `Budi Santoso | Packet Tracer & Subnetting`.
2. **Bagikan QR / Link & Layar Proyektor (Bebas Elemen Pengganggu):**
   - Klik **⚡ Buka Arena Draft Rumble!**, lalu klik **📱 QR & Link HP** untuk menampilkan QR Code di layar proyektor (atau kirim link `?room=DRAFT-XXXX` ke grup kelas).
   - **Layar Proyektor Khusus (Tampilan Bersih Penonton):**
     - **1 Layar (Mirror):** Klik tombol **📺 Layar Proyektor** di pojok kanan atas Arena Host agar seluruh layar berubah menjadi tampilan bersih (hanya nama pertarungan pemilihan / Bidding War + grid komposisi tim & harga bid).
     - **2 Layar (Laptop Host + Proyektor Extended):** Klik tombol **↗️ Tab Proyektor** (atau buka `?room=DRAFT-XXXX&view=projector`) di jendela browser baru lalu geser ke layar proyektor—penonton hanya melihat pertarungan dan komposisi tim secara real-time tanpa tombol kontrol Host sama sekali!
3. **2 Fase Rekrutmen (Timer 30 Detik):**
   - **Fase 1 — 🧪 QA Engineer** dan **Fase 2 — 🌐 Network Engineer**.
   - Ketua tim memilih kandidat dalam waktu **30 detik**. Kandidat yang dipilih lebih dari 1 ketua masuk **Bidding War 30 detik** (ketua lain menunggu sampai selesai).
   - Saat Bidding War berlangsung, timer **30 detik** berjalan otomatis. **Setiap ada penawaran tertinggi baru, timer otomatis ter-reset kembali ke 30 detik.**
   - Saat waktu 30 detik habis tanpa penawaran baru yang lebih tinggi, kandidat **otomatis dinyatakan SOLD** kepada penawar tertinggi (`🔨 DEAL!`)—bukan diputuskan secara manual oleh Host.
   - Host tidak dapat melanjutkan ke fase berikutnya sebelum seluruh kandidat pada role tersebut habis dan setiap Ketua Tim dipastikan mendapat anggota role tersebut.
4. **Kuota Anggota Tambahan (Jika Jumlah Tidak Sama Rata):**
   - Tidak ditentukan di Setup — sisa kuota tambahan diperebutkan secara live di fase **Network Engineer** oleh Ketua Tim tercepat yang memilih 2 anggota (atau lewat Bidding War 30 detik jika bentrok).
5. **Kuis Edukatif Bonus Koin (Opsional):**
   - Kapan saja saat tidak sedang Bidding War, Host dapat menekan **🎓 Kuis Bonus Koin** (topik Cloud, QA, atau Network) ke seluruh HP Ketua Tim.
   - 3 Ketua Tim tercepat yang menjawab benar otomatis mendapat tambahan modal koin (**+30**, **+20**, **+10 🪙**) untuk dipakai adu bid!
6. **Selesai:**
   - Klik **🏆 Hasil & Ekspor** untuk menyalin roster final (Cloud Engineer + QA + Network) ke WhatsApp atau mengunduh CSV.
