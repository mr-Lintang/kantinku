# KantinKu

Aplikasi pemesanan makanan kantin sederhana yang dibuat dengan React + Vite.

## Cara menjalankan

    npm install
    npm run dev

Buka http://localhost:5173

## Pohon komponen

    App                      state: keranjang
    ├── MenuList             props: daftarMenu, onTambah
    │   └── MenuCard (xn)    props: nama, harga, onTambah | state: suka
    └── CartSummary          props: jumlahItem, total, onKosongkan

| Komponen | Props | State |
|---|---|---|
| App | - | `keranjang` |
| MenuList | `daftarMenu`, `onTambah` | - |
| MenuCard | `nama`, `harga`, `onTambah` | `suka` |
| CartSummary | `jumlahItem`, `total`, `onKosongkan` | - |

## Kesulitan yang ditemui

**Masalah:** Halaman browser putih kosong setelah semua komponen dibuat. Di Console muncul error: "The requested module MenuCard.jsx does not provide an export named 'default'".

**Penyebab:** (ISI SESUAI YANG KAMU ALAMI, misalnya file MenuCard.jsx belum tersimpan atau baris `export default MenuCard;` belum terbaca.)

**Solusi:** (ISI SESUAI YANG KAMU LAKUKAN, misalnya memastikan baris `export default MenuCard;` ada di akhir file, menyimpan dengan Ctrl + S, lalu refresh browser.)
