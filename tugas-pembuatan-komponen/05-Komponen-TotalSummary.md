# Tugas 5: Membangun Komponen Total Ringkasan

## 🎯 Objektif

Membuat komponen sederhana untuk menampilkan total keseluruhan dari semua baris denominasi. Komponen ini akan diletakkan di bagian paling bawah aplikasi.

---

## 📂 Lokasi File

1.  File komponen: `src/components/CashCounter/TotalSummary.jsx`
2.  (Opsional) File CSS: `src/components/CashCounter/TotalSummary.css`

---

## 📝 Instruksi

1.  Buat komponen fungsional `TotalSummary`.
2.  Komponen ini harus menerima dua *props*:
    *   `total`: Angka yang merepresentasikan total keseluruhan.
    *   `currencySymbol`: Simbol mata uang yang sedang aktif (contoh: 'Rp').
3.  Tampilkan `total` dalam format yang jelas dan mudah dibaca. Anda bisa menggunakan `Intl.NumberFormat` lagi untuk memformat angka, sama seperti di `DenominationRow`.
4.  Beri styling agar komponen ini terlihat menonjol sebagai hasil akhir.

---

## 💻 Contoh Kode

**`src/components/CashCounter/TotalSummary.jsx`**
```jsx
import React from 'react';
import './TotalSummary.css'; // Buat file CSS jika perlu

export default function TotalSummary({ total, currencySymbol }) {
  // Format angka agar lebih mudah dibaca
  const formatNumber = (num) => new Intl.NumberFormat('id-ID').format(num);

  return (
    <div className="total-summary">
      <h2>Total Keseluruhan</h2>
      <div className="total-amount">
        {currencySymbol} {formatNumber(total)}
      </div>
    </div>
  );
}
```

**Contoh `src/components/CashCounter/TotalSummary.css`**
```css
.total-summary {
  padding: 20px;
  margin-top: 20px;
  background-color: #e8f5e9; /* Warna hijau muda */
  border-radius: 8px;
  text-align: center;
  border: 1px solid #c8e6c9;
}

.total-summary h2 {
  margin-top: 0;
  color: #2e7d32; /* Warna hijau tua */
}

.total-amount {
  font-size: 2.5rem;
  font-weight: bold;
  color: #1b5e20; /* Warna hijau sangat tua */
}
```

---

## ✅ Kriteria Kelulusan

1.  File `src/components/CashCounter/TotalSummary.jsx` telah dibuat.
2.  Komponen menampilkan total yang diberikan melalui *props* dengan format yang benar.
3.  Komponen menampilkan simbol mata uang yang sesuai.
4.  Komponen memiliki styling yang membedakannya sebagai ringkasan akhir.
