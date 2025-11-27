# Tugas 8: Langkah Terakhir - Integrasi ke App

## 🎯 Objektif

Menampilkan komponen `CashCounter` yang sudah utuh ke dalam halaman utama aplikasi Anda dengan mengimpor dan me-rendernya di dalam `App.jsx`.

---

## 📂 Lokasi File

File yang akan dimodifikasi: `src/App.jsx`

---

## 📝 Instruksi

1.  Buka file `src/App.jsx`.
2.  Hapus semua kode *starter* atau *boilerplate* dari React atau Vite yang tidak Anda perlukan lagi (seperti logo yang berputar, `useState` untuk *count*, dll).
3.  Impor komponen `CashCounter` yang baru saja Anda selesaikan.
4.  Render komponen `<CashCounter />` di dalam JSX dari komponen `App`.
5.  (Opsional) Anda bisa membersihkan file `App.css` dan menambahkan sedikit *styling* global jika diperlukan, misalnya untuk membuat layout aplikasi berada di tengah halaman.

---

## 💻 Contoh Kode

**Modifikasi pada `src/App.jsx`**
```jsx
// Hapus impor yang tidak perlu seperti logo dan useState
import CashCounter from './components/CashCounter/CashCounter'; // Impor komponen utama Anda
import './App.css'; // Anda bisa menggunakan file ini untuk styling global

function App() {
  // Hapus semua state dan fungsi yang ada di sini

  return (
    // Ganti semua JSX yang ada dengan komponen Anda
    <main className="App">
      <CashCounter />
    </main>
  );
}

export default App;
```

**Contoh styling di `src/App.css` (Opsional)**
```css
/* Anda bisa menghapus semua styling default dari Vite/React */

/* Contoh styling global sederhana */
body {
  font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Oxygen,
    Ubuntu, Cantarell, 'Open Sans', 'Helvetica Neue', sans-serif;
  background-color: #f4f7f9;
  color: #333;
  margin: 0;
  padding: 0;
}

main.App {
  width: 100%;
  min-height: 100vh;
  display: flex;
  flex-direction: column;
  align-items: center;
}
```

---

## ✅ Kriteria Kelulusan

1.  Aplikasi React Anda berhasil berjalan (`npm run dev`).
2.  Halaman utama menampilkan aplikasi *Cash Counter* Anda secara penuh.
3.  Semua fungsionalitas yang telah Anda bangun (ganti mata uang, ubah kuantitas, hitung total, edit judul) berjalan dengan baik dari awal hingga akhir.
4.  Tidak ada lagi konten *default* dari Vite/React yang terlihat.

**Selamat! Anda telah berhasil membangun aplikasi fungsional dari awal sampai akhir.**
