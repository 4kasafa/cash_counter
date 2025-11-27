# Tugas 2: Membangun Komponen Modal

## 🎯 Objektif

Membuat komponen React generik yang dapat digunakan kembali untuk menampilkan *popup* atau *modal*. Komponen ini akan digunakan nanti untuk fitur edit judul.

---

## 📂 Lokasi File

1.  Buat folder baru `Ui` di dalam `src/components/` jika belum ada.
2.  Buat file komponen baru di lokasi berikut: `src/components/Ui/Modal.jsx`
3.  (Opsional) Buat file CSS untuk styling di `src/components/Ui/Modal.css`

---

## 📝 Instruksi

1.  Buat komponen fungsional `Modal`.
2.  Komponen ini harus menerima beberapa *props*:
    *   `isOpen`: sebuah `boolean` untuk menentukan apakah modal sedang terbuka atau tidak.
    *   `onClose`: sebuah fungsi *callback* yang akan dipanggil saat pengguna ingin menutup modal (misalnya, mengklik tombol 'X' atau area di luar modal).
    *   `title`: sebuah `string` untuk judul modal.
    *   `children`: konten apa pun yang ingin Anda tampilkan di dalam badan modal.
3.  Jika `isOpen` bernilai `false`, komponen harus me-return `null` agar tidak me-render apa pun.
4.  Render sebuah tombol 'X' yang akan memanggil `onClose` saat di-klik.

---

## 💻 Contoh Kode

**`src/components/Ui/Modal.jsx`**
```jsx
import React from 'react';
import './Modal.css'; // Jangan lupa buat file CSS-nya!

export default function Modal({ isOpen, onClose, title, children }) {
  if (!isOpen) {
    return null;
  }

  return (
    // Area overlay yang semi-transparan
    <div className="modal-overlay" onClick={onClose}>
      {/* Konten modal, event bubbling dihentikan agar klik di sini tidak menutup modal */}
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <h2>{title}</h2>
          <button onClick={onClose} className="modal-close-button">&times;</button>
        </div>
        <div className="modal-body">
          {children}
        </div>
      </div>
    </div>
  );
}
```

**Contoh `src/components/Ui/Modal.css` (Styling Dasar)**
```css
.modal-overlay {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background-color: rgba(0, 0, 0, 0.7);
  display: flex;
  justify-content: center;
  align-items: center;
  z-index: 1000;
}

.modal-content {
  background-color: white;
  padding: 20px;
  border-radius: 8px;
  min-width: 300px;
  max-width: 80%;
  box-shadow: 0 5px 15px rgba(0,0,0,0.3);
}

.modal-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  border-bottom: 1px solid #eee;
  padding-bottom: 10px;
  margin-bottom: 20px;
}

.modal-close-button {
  border: none;
  background: transparent;
  font-size: 1.5rem;
  cursor: pointer;
}
```

---

## ✅ Kriteria Kelulusan

1.  File `src/components/Ui/Modal.jsx` dan `src/components/Ui/Modal.css` berhasil dibuat.
2.  Komponen `Modal` hanya muncul di layar jika `isOpen` bernilai `true`.
3.  Mengklik tombol 'X' atau area gelap di luar modal akan memanggil fungsi `onClose`.
4.  Judul dan konten `children` ditampilkan dengan benar.
