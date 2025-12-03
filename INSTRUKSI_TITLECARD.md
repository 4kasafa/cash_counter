# Instruksi Modifikasi Komponen `TitleCard.jsx` (Versi Internal)

Berikut adalah panduan yang diperbarui untuk memodifikasi komponen `TitleCard.jsx` agar dapat mengelola dan menampilkan `date` dan `note` secara internal, tanpa bergantung pada *props* dari komponen induk.

## Langkah-langkah Modifikasi

### 1. Inisialisasi State dan Variabel Internal
Gunakan hook `useState` untuk mengelola visibilitas tanggal dan isi catatan. Buat juga sebuah variabel untuk menyimpan tanggal saat ini.

```jsx
import { useState } from 'react';

// Di dalam komponen TitleCard
const [showDate, setShowDate] = useState(false); // State untuk toggle tanggal
const [note, setNote] = useState(''); // State untuk teks catatan

// Buat konstanta untuk tanggal hari ini
const today = new Date().toLocaleDateString('id-ID', {
  day: 'numeric',
  month: 'long',
  year: 'numeric'
});
```

### 2. Sederhanakan Props Komponen
Karena `date` tidak lagi datang dari luar, Anda tidak perlu menerimanya sebagai *prop*. Komponen sekarang mungkin hanya memerlukan `title`.

```jsx
// Definisi komponen hanya menerima prop 'title'
const TitleCard = ({ title }) => {
  // ... state dan logika lainnya
};
```

### 3. Implementasikan JSX untuk Toggle Tanggal
Tambahkan sebuah *checkbox input* yang terhubung dengan state `showDate` untuk menampilkan atau menyembunyikan tanggal.

```jsx
<div>
  <label>
    <input
      type="checkbox"
      checked={showDate}
      onChange={() => setShowDate(!showDate)}
    />
    Tampilkan Tanggal Hari Ini
  </label>
</div>
```

### 4. Tampilkan Tanggal Secara Kondisional
Gunakan variabel `today` yang sudah Anda buat untuk ditampilkan ketika `showDate` bernilai `true`.

```jsx
{showDate && (
  <p className="date-display">
    Tanggal: {today}
  </p>
)}
```

### 5. Tambahkan Input untuk Catatan
Bagian ini tidak berubah. `textarea` tetap terikat pada state `note` yang dikelola secara internal.

```jsx
<div className="note-section">
  <label htmlFor="note-input">Catatan:</label>
  <textarea
    id="note-input"
    value={note}
    onChange={(e) => setNote(e.target.value)}
    placeholder="Tulis catatan Anda di sini..."
  />
</div>
```

---

## Contoh Kode Ilustratif (Versi Internal)

Berikut adalah contoh komponen `InfoCard` yang telah dimodifikasi untuk menerapkan logika ini. Perhatikan bahwa `date` tidak lagi menjadi *prop*.

```jsx
import React, { useState } from 'react';

/**
 * Contoh komponen InfoCard yang menampilkan judul, tanggal (dihasilkan internal),
 * dan input untuk catatan.
 *
 * @param {object} props
 * @param {string} props.title - Judul yang akan ditampilkan.
 */
const InfoCard = ({ title }) => {
  // State untuk mengontrol visibilitas tanggal
  const [showDate, setShowDate] = useState(false);
  // State untuk menyimpan teks catatan dari pengguna
  const [note, setNote] = useState('');

  // Menghasilkan tanggal hari ini secara internal
  const currentDate = new Date().toLocaleDateString('id-ID', {
    weekday: 'long',
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });

  return (
    <div style={{ border: '1px solid #ccc', padding: '16px', borderRadius: '8px', maxWidth: '400px' }}>
      
      {/* Judul Utama */}
      <h2 style={{ borderBottom: '1px solid #eee', paddingBottom: '8px' }}>
        {title}
      </h2>

      {/* Bagian Toggle untuk Tanggal */}
      <div style={{ marginTop: '12px' }}>
        <label>
          <input
            type="checkbox"
            checked={showDate}
            onChange={() => setShowDate(prevShowDate => !prevShowDate)}
          />
          Tampilkan Informasi Tanggal
        </label>
      </div>

      {/* Menampilkan tanggal jika toggle aktif */}
      {showDate && (
        <p style={{ backgroundColor: '#f0f0f0', padding: '8px', borderRadius: '4px' }}>
          Hari ini: {currentDate}
        </p>
      )}

      {/* Bagian Input untuk Catatan */}
      <div style={{ marginTop: '16px' }}>
        <label htmlFor="note-editor" style={{ display: 'block', marginBottom: '4px' }}>
          Catatan Pribadi:
        </label>
        <textarea
          id="note-editor"
          value={note}
          onChange={(e) => setNote(e.target.value)}
          placeholder="Tulis sesuatu..."
          style={{ width: '100%', minHeight: '80px', padding: '8px' }}
        />
        {note && (
          <div style={{ marginTop: '8px', fontSize: '0.9em', color: '#555' }}>
            <p><strong>Isi Catatan:</strong> {note}</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default InfoCard;

/*
// Cara menggunakan komponen ini di file lain:
//
// import InfoCard from './InfoCard';
//
// function App() {
//   return (
//     <div>
//       <InfoCard title="Laporan Harian" />
//     </div>
//   );
// }
*/
```
