# Tugas 1: Membuat Fondasi Data Mata Uang

## 🎯 Objektif

Membuat sebuah file JavaScript yang berisi data *hardcoded* untuk mata uang dan denominasinya. File ini akan menjadi satu-satunya sumber kebenaran (single source of truth) untuk data mata uang di seluruh aplikasi.

---

## 📂 Lokasi File

Buat file baru di lokasi berikut:
`src/data/currencies.js`

---

## 📝 Instruksi

1.  Buat folder `data` di dalam `src` jika belum ada.
2.  Buat file `currencies.js` di dalam `src/data/`.
3.  Di dalam file ini, buat dan ekspor sebuah *constant* bernama `currencies`.
4.  *Constant* ini harus berupa *object* JavaScript. *Key* dari *object* ini adalah kode mata uang (contoh: 'IDR'), dan *value*-nya adalah *object* lain yang berisi detail mata uang tersebut.

---

## 💻 Contoh Kode

Salin dan tempel kode di bawah ini ke dalam file `src/data/currencies.js` Anda.

```javascript
export const currencies = {
  IDR: {
    name: "Indonesian Rupiah",
    symbol: "Rp",
    denominations: [
      100000,
      50000,
      20000,
      10000,
      5000,
      2000,
      1000,
      500,
      200,
      100,
    ],
  },
  USD: {
    name: "United States Dollar",
    symbol: "$",
    denominations: [
      100,
      50,
      20,
      10,
      5,
      2,
      1,
      0.50,
      0.25,
      0.10,
      0.05,
      0.01,
    ],
  },
  // Anda bisa menambahkan mata uang lain di sini sesuai kebutuhan
};
```

---

## ✅ Kriteria Kelulusan

Anda dianggap berhasil menyelesaikan tugas ini jika:

1.  File `src/data/currencies.js` telah dibuat.
2.  File tersebut mengekspor sebuah *constant* bernama `currencies`.
3.  Struktur data di dalamnya sesuai dengan contoh kode di atas, berisi setidaknya data untuk IDR dan USD.
