# Tugas 4: Membangun Komponen Kartu Judul

## 🎯 Objektif

Membuat komponen untuk menampilkan judul di bagian atas aplikasi. Judul ini harus dapat diedit dengan mengklik sebuah tombol yang akan membuka komponen `Modal` yang sudah kita buat.

---

## 📂 Lokasi File

1.  File komponen: `src/components/CashCounter/TitleCard.jsx`
2.  (Opsional) File CSS: `src/components/CashCounter/TitleCard.css`

---

## 📝 Instruksi

1.  Buat komponen fungsional `TitleCard`.
2.  Gunakan `useState` untuk mengelola judul. Beri nilai awal, misalnya "Penghitung Uang Tunai".
3.  Gunakan `useState` lain untuk mengelola status `isOpen` dari modal, dengan nilai awal `false`.
4.  Tampilkan judul saat ini di dalam tag `<h1>` atau `<h2>`.
5.  Tampilkan tombol "Edit Judul" di samping judul.
6.  Ketika tombol "Edit Judul" diklik, ubah status `isOpen` modal menjadi `true`.
7.  Render komponen `Modal` yang sudah Anda buat. Berikan *props* yang sesuai:
    *   `isOpen`: State yang Anda buat untuk modal.
    *   `onClose`: Fungsi untuk mengubah state `isOpen` kembali ke `false`.
    *   `title`: Judul untuk modal, misalnya "Ubah Judul".
8.  Di dalam `Modal` (*children*), tampilkan sebuah `input` teks dan tombol "Simpan". `Input` ini harus menampilkan judul saat ini dan memungkinkan pengguna mengetik judul baru.
9.  Saat tombol "Simpan" diklik, perbarui *state* judul dengan nilai dari `input` dan tutup modal.

---

## 💻 Contoh Kode

**`src/components/CashCounter/TitleCard.jsx`**
```jsx
import React, { useState } from 'react';
import Modal from '../Ui/Modal'; // Impor komponen Modal
import './TitleCard.css'; // Buat file CSS jika perlu

export default function TitleCard() {
  const [title, setTitle] = useState('Penghitung Uang Tunai');
  const [isModalOpen, setModalOpen] = useState(false);
  const [draftTitle, setDraftTitle] = useState(title);

  const handleOpenModal = () => {
    setDraftTitle(title); // Sinkronkan draf dengan judul saat ini saat modal dibuka
    setModalOpen(true);
  };

  const handleCloseModal = () => {
    setModalOpen(false);
  };

  const handleSave = () => {
    setTitle(draftTitle); // Simpan perubahan
    handleCloseModal();
  };

  return (
    <>
      <div className="title-card">
        <h1>{title}</h1>
        <button onClick={handleOpenModal}>Edit Judul</button>
      </div>

      <Modal
        isOpen={isModalOpen}
        onClose={handleCloseModal}
        title="Ubah Judul"
      >
        <div className="edit-title-modal">
          <input
            type="text"
            value={draftTitle}
            onChange={(e) => setDraftTitle(e.target.value)}
          />
          <button onClick={handleSave}>Simpan</button>
        </div>
      </Modal>
    </>
  );
}
```

**Contoh `src/components/CashCounter/TitleCard.css`**
```css
.title-card {
  display: flex;
  justify-content: space-between;
  align-items: center;
  background-color: #f7f7f7;
  padding: 15px 20px;
  border-radius: 8px;
  margin-bottom: 20px;
}

.title-card h1 {
  margin: 0;
  font-size: 1.5rem;
}

.edit-title-modal input {
  width: 100%;
  padding: 8px;
  margin-bottom: 10px;
}

.edit-title-modal button {
  padding: 8px 15px;
  border: none;
  background-color: #007bff;
  color: white;
  border-radius: 4px;
  cursor: pointer;
}
```

---

## ✅ Kriteria Kelulusan

1.  File `src/components/CashCounter/TitleCard.jsx` telah dibuat.
2.  Komponen menampilkan judul default.
3.  Mengklik tombol "Edit Judul" akan membuka `Modal`.
4.  Modal menampilkan input dengan judul saat ini.
5.  Menyimpan perubahan di modal akan memperbarui judul yang ditampilkan di `TitleCard` dan menutup modal.
