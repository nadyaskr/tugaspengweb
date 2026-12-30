# Cek Ketersediaan Makanan (Katalog Makanan Frontend)

Aplikasi web React + Vite untuk mengecek ketersediaan makanan berdasarkan pencarian nama, menambah item baru lewat form, serta memantau ringkasan jumlah menu. Proyek ini dikembangkan bertahap hingga Tugas 12 (Unit Testing & Optimisasi Performa).

## Menjalankan Proyek

- `npm install`
- `npm run dev`
- `npm test`
- `npm run build`
- `npm run preview -- --host 127.0.0.1`

## Unit Testing (Vitest)

Fungsi murni berada di `src/utils/foodUtils.js` dan diuji di `src/utils/foodUtils.test.js`:

- **`validateFoodInput(nama, harga)`**: mengembalikan status valid dengan `nama` ter-trim dan `harga > 0`; menolak nama kosong atau harga `<= 0` / `NaN`.
- **`filterFoods(foods, query)`**: menyaring makanan secara case-insensitive; aman bila `foods` bukan array atau `query` kosong.
- **`countFoodSummary(foods)`**: menghitung total item dan jumlah yang tersedia; aman bila array kosong atau input non-array.

## Optimisasi Performa & Audit Lighthouse

Optimisasi di `src/App.jsx`:

- **Debouncing pencarian (300 ms):** mengurangi eksekusi filter saat mengetik cepat.
- **`useMemo` & `useCallback`:** menghindari perhitungan ulang daftar/ringkasan dan pembuatan ulang handler saat render tidak relevan.

| Tahap | Skor Performance | Catatan |
| --- | --- | --- |
| Sebelum optimisasi | [Isi skor awal] | Catat 2–3 saran utama Lighthouse |
| Sesudah optimisasi | 100 | Audit pada `http://127.0.0.1:4173/` (preview) |

## Screenshot

Bukti audit (Vitest, Lighthouse, tampilan desktop & mobile) dilampirkan terpisah di LMS atau dokumen laporan.