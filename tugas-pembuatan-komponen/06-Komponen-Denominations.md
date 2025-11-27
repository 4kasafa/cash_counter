# Tugas 6: Menggabungkan Baris Denominasi

## 🎯 Objektif

Membuat komponen "container" yang bertugas untuk me-render daftar `DenominationRow` berdasarkan mata uang yang dipilih. Komponen ini juga akan mengelola *state* untuk kuantitas dari setiap denominasi.

---

## 📂 Lokasi File

1.  File komponen: `src/components/CashCounter/Denominations.jsx`

---

## 📝 Instruksi

1.  Buat komponen fungsional `Denominations`.
2.  Komponen ini akan menerima beberapa *props* dari komponen `CashCounter` nantinya:
    *   `denominations`: Sebuah *array* berisi nilai-nilai denominasi (contoh: `[100000, 50000, ...]`).
    *   `quantities`: Sebuah *object* yang menyimpan kuantitas untuk setiap denominasi (contoh: `{ 100000: 2, 50000: 3 }`).
    *   `onQuantityChange`: Fungsi *callback* untuk memperbarui *state* kuantitas di komponen induk.
    *   `currencySymbol`: Simbol mata uang yang aktif.
3.  Impor komponen `DenominationRow` yang sudah Anda buat.
4.  Gunakan metode `.map()` pada *array* `denominations` untuk me-render satu komponen `DenominationRow` untuk setiap item di dalam *array*.
5.  Untuk setiap `DenominationRow`, teruskan *props* yang relevan:
    *   `key`: Gunakan nilai denominasi itu sendiri karena unik (`denomination`).
    *   `denomination`: Nilai denominasi dari iterasi saat ini.
    *   `quantity`: Dapatkan dari *object* `quantities` menggunakan `quantities[denomination]`. Beri nilai `0` jika tidak ada.
    *   `onQuantityChange`: Buat fungsi baru yang memanggil `onQuantityChange` dari *props* dengan menyertakan denominasi dan kuantitas baru.
    *   `currencySymbol`: Teruskan dari *props*.

---

## 💻 Contoh Kode

**`src/components/CashCounter/Denominations.jsx`**
```jsx
import React from 'react';
import DenominationRow from './DenominationRow';

export default function Denominations({ denominations, quantities, onQuantityChange, currencySymbol }) {

  const handleRowQuantityChange = (denomination, newQuantity) => {
    // Panggil fungsi dari parent untuk update state
    onQuantityChange(denomination, newQuantity);
  };

  return (
    <div className="denominations-container">
      {denominations.map((denom) => (
        <DenominationRow
          key={denom}
          denomination={denom}
          quantity={quantities[denom] || 0} // Ambil kuantitas, atau 0 jika belum ada
          currencySymbol={currencySymbol}
          // Bungkus panggilan onQuantityChange agar kita bisa mengirim `denom` juga
          onQuantityChange={(newQuantity) => handleRowQuantityChange(denom, newQuantity)}
        />
      ))}
    </div>
  );
}
```

---

## ✅ Kriteria Kelulusan

1.  File `src/components/CashCounter/Denominations.jsx` telah dibuat.
2.  Komponen berhasil me-render daftar `DenominationRow` berdasarkan *prop* `denominations`.
3.  Setiap `DenominationRow` menerima `quantity` yang benar dari *prop* `quantities`.
4.  Mengubah kuantitas di `DenominationRow` akan memicu fungsi `onQuantityChange` yang diteruskan dari *props* dengan benar.
