# Tugas 3: Membangun Komponen Baris Denominasi

## 🎯 Objektif

Membuat komponen yang mewakili satu baris denominasi. Komponen ini akan menampilkan nilai denominasi, tombol untuk menambah dan mengurangi kuantitas, input untuk kuantitas, dan total untuk baris tersebut.

---

## 📂 Lokasi File

1.  Buat folder `CashCounter` di dalam `src/components/` jika belum ada.
2.  Buat file komponen baru di: `src/components/CashCounter/DenominationRow.jsx`
3.  (Opsional) Buat file CSS untuk styling di `src/components/CashCounter/DenominationRow.css`

---

## 📝 Instruksi

1.  Buat komponen fungsional `DenominationRow`.
2.  Komponen ini harus menerima beberapa *props*:
    *   `denomination`: Nilai mata uang untuk baris ini (contoh: 100000).
    *   `quantity`: Jumlah (kuantitas) untuk denominasi ini.
    *   `onQuantityChange`: Sebuah fungsi *callback* yang dipanggil ketika kuantitas berubah. Fungsi ini harus menerima kuantitas baru sebagai argumen.
    *   `currencySymbol`: Simbol mata uang (contoh: 'Rp').
3.  Gunakan `useState` di komponen *parent* nantinya untuk mengelola `quantity`, tapi untuk sekarang, Anda bisa fokus pada *props*.
4.  Buat tombol `+` (tambah) dan `-` (kurang) untuk mengubah kuantitas.
5.  Tampilkan `input` angka yang juga bisa digunakan untuk mengatur kuantitas secara manual.
6.  Hitung dan tampilkan total untuk baris ini (`denomination * quantity`).
7.  Pastikan kuantitas tidak bisa menjadi angka negatif.

---

## 💻 Contoh Kode

**`src/components/CashCounter/DenominationRow.jsx`**
```jsx
import React from 'react';
import './DenominationRow.css'; // Buat file CSS jika perlu

export default function DenominationRow({ denomination, quantity, onQuantityChange, currencySymbol }) {
  const handleIncrement = () => {
    onQuantityChange(quantity + 1);
  };

  const handleDecrement = () => {
    // Jangan biarkan kuantitas menjadi negatif
    const newQuantity = Math.max(0, quantity - 1);
    onQuantityChange(newQuantity);
  };

  const handleInputChange = (event) => {
    const newQuantity = parseInt(event.target.value, 10);
    // Pastikan hanya angka non-negatif yang dimasukkan
    onQuantityChange(isNaN(newQuantity) || newQuantity < 0 ? 0 : newQuantity);
  };

  // Format angka agar lebih mudah dibaca
  const formatNumber = (num) => new Intl.NumberFormat('id-ID').format(num);

  const total = denomination * quantity;

  return (
    <div className="deno-row">
      <span className="deno-label">{currencySymbol} {formatNumber(denomination)}</span>
      <div className="deno-controls">
        <button onClick={handleDecrement}>-</button>
        <input type="number" value={quantity} onChange={handleInputChange} min="0" />
        <button onClick={handleIncrement}>+</button>
      </div>
      <span className="deno-total">= {currencySymbol} {formatNumber(total)}</span>
    </div>
  );
}
```

**Contoh `src/components/CashCounter/DenominationRow.css`**
```css
.deno-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 10px;
  border-bottom: 1px solid #f0f0f0;
}

.deno-label {
  font-weight: bold;
  flex-basis: 120px;
}

.deno-controls {
  display: flex;
  align-items: center;
}

.deno-controls button {
  width: 30px;
  height: 30px;
  border: 1px solid #ccc;
  background-color: #f9f9f9;
  cursor: pointer;
  font-size: 1rem;
}

.deno-controls input {
  width: 60px;
  text-align: center;
  margin: 0 5px;
  height: 30px;
  border: 1px solid #ccc;
  border-radius: 4px;
}

/* Hilangkan panah default di input number */
.deno-controls input[type=number]::-webkit-inner-spin-button,
.deno-controls input[type=number]::-webkit-outer-spin-button {
  -webkit-appearance: none;
  margin: 0;
}
.deno-controls input[type=number] {
  -moz-appearance: textfield;
}

.deno-total {
  font-family: monospace;
  font-size: 1.1rem;
  flex-basis: 150px;
  text-align: right;
}
```

---

## ✅ Kriteria Kelulusan

1.  File `src/components/CashCounter/DenominationRow.jsx` telah dibuat.
2.  Komponen menampilkan nilai denominasi, kontrol kuantitas, dan total baris dengan benar.
3.  Tombol `+` dan `-` memanggil `onQuantityChange` dengan nilai yang benar.
4.  Input manual memanggil `onQuantityChange` dengan nilai yang benar.
5.  Kuantitas tidak dapat diatur menjadi kurang dari 0.
