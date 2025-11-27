# Tugas 7: Merakit Semuanya di CashCounter

## 🎯 Objektif

Membuat komponen induk `CashCounter` yang akan menjadi pusat kendali aplikasi. Komponen ini akan mengelola semua *state* penting dan menyatukan semua komponen yang telah Anda buat (`TitleCard`, `Denominations`, `TotalSummary`).

---

## 📂 Lokasi File

1.  File komponen: `src/components/CashCounter/CashCounter.jsx`
2.  (Opsional) File CSS: `src/components/CashCounter/CashCounter.css`

---

## 📝 Instruksi

1.  **Impor semua yang Anda butuhkan**:
    *   `useState` dan `useEffect` dari 'react'.
    *   Data `currencies` dari `src/data/currencies.js`.
    *   Komponen `TitleCard`, `Denominations`, dan `TotalSummary`.
2.  **Siapkan State**:
    *   `currency`: *State* untuk menyimpan kode mata uang yang aktif (misal: 'IDR').
    *   `quantities`: *State* untuk menyimpan kuantitas setiap denominasi, dalam bentuk *object* (misal: `{ 100000: 1, 50000: 2 }`).
    *   `total`: *State* untuk menyimpan total keseluruhan.
3.  **Buat Fungsi Logika**:
    *   `handleCurrencyChange`: Fungsi untuk mengubah *state* `currency` dan me-reset `quantities` menjadi object kosong `{}`.
    *   `handleQuantityChange`: Fungsi yang menerima `denomination` dan `newQuantity`, lalu memperbarui *state* `quantities`.
    *   Gunakan `useEffect` untuk menghitung ulang `total` setiap kali `quantities` atau `currency` berubah.
4.  **Render Komponen Anak**:
    *   Render `TitleCard`.
    *   Buat UI untuk memilih mata uang (misalnya, tombol atau `<select>`). UI ini harus memanggil `handleCurrencyChange`.
    *   Render `Denominations`, berikan *props* yang sesuai (`denominations`, `quantities`, `onQuantityChange`, `currencySymbol`).
    *   Render `TotalSummary`, berikan *props* `total` dan `currencySymbol`.

---

## 💻 Contoh Kode

**`src/components/CashCounter/CashCounter.jsx`**
```jsx
import React, { useState, useEffect } from 'react';
import { currencies } from '../../data/currencies'; // 1. Impor data
import TitleCard from './TitleCard';                 // 1. Impor komponen
import Denominations from './Denominations';
import TotalSummary from './TotalSummary';
import './CashCounter.css';

export default function CashCounter() {
  // 2. Siapkan State
  const [currentCurrency, setCurrentCurrency] = useState('IDR');
  const [quantities, setQuantities] = useState({});
  const [total, setTotal] = useState(0);

  const activeCurrency = currencies[currentCurrency];

  // 3. Gunakan useEffect untuk menghitung total
  useEffect(() => {
    const newTotal = activeCurrency.denominations.reduce((sum, denom) => {
      const quantity = quantities[denom] || 0;
      return sum + (denom * quantity);
    }, 0);
    setTotal(newTotal);
  }, [quantities, currentCurrency, activeCurrency.denominations]); // Dependensi

  // 3. Buat fungsi untuk mengubah kuantitas
  const handleQuantityChange = (denomination, newQuantity) => {
    setQuantities(prevQuantities => ({
      ...prevQuantities,
      [denomination]: newQuantity,
    }));
  };

  // 3. Buat fungsi untuk mengubah mata uang
  const handleCurrencyChange = (currencyCode) => {
    setCurrentCurrency(currencyCode);
    setQuantities({}); // Reset hitungan saat ganti mata uang
  };

  return (
    <div className="cash-counter">
      <TitleCard />

      {/* 4. Buat UI untuk memilih mata uang */}
      <div className="currency-selector">
        <span>Pilih Mata Uang: </span>
        {Object.keys(currencies).map(code => (
          <button
            key={code}
            onClick={() => handleCurrencyChange(code)}
            className={currentCurrency === code ? 'active' : ''}
          >
            {code}
          </button>
        ))}
      </div>

      {/* 4. Render komponen anak */}
      <div className="counter-body">
        <Denominations
          denominations={activeCurrency.denominations}
          quantities={quantities}
          onQuantityChange={handleQuantityChange}
          currencySymbol={activeCurrency.symbol}
        />
        <TotalSummary total={total} currencySymbol={activeCurrency.symbol} />
      </div>
    </div>
  );
}
```

**Contoh `src/components/CashCounter/CashCounter.css`**
```css
.cash-counter {
  max-width: 600px;
  margin: 2rem auto;
  padding: 1rem;
}

.currency-selector {
  margin-bottom: 20px;
}

.currency-selector button {
  padding: 5px 10px;
  margin-right: 5px;
  border: 1px solid #ccc;
  background-color: #fff;
  cursor: pointer;
}

.currency-selector button.active {
  background-color: #007bff;
  color: white;
  border-color: #007bff;
}

.counter-body {
  border: 1px solid #eee;
  border-radius: 8px;
  padding: 15px;
}
```
---

## ✅ Kriteria Kelulusan

1.  File `src/components/CashCounter/CashCounter.jsx` telah dibuat.
2.  Komponen menampilkan `TitleCard`, pemilih mata uang, daftar denominasi, dan total ringkasan.
3.  Mengganti mata uang akan me-reset daftar denominasi dan kuantitas.
4.  Mengubah kuantitas pada `DenominationRow` akan memperbarui `TotalSummary` secara otomatis.
5.  Semua state terkelola dengan benar di dalam `CashCounter`.
