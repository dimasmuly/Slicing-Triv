# Slicing Triv Trading Fest

Slicing halaman [triv.co.id/tradingfest](https://triv.co.id/tradingfest) dengan React 18, TypeScript, dan CSS biasa (tanpa framework CSS). Responsif untuk mobile, tablet, dan desktop.

## Menjalankan

Butuh Node.js 20.19+ atau 22.12+.

```bash
npm install
npm run dev      # buka http://localhost:5173
npm run build    # type check dan build production
```

## Struktur

| Lokasi | Isi |
|---|---|
| `src/components/` | Satu komponen untuk setiap bagian halaman |
| `src/data/` | Isi hadiah, leaderboard, dan tautan, terpisah dari tampilan |
| `src/hooks/useCountdown.ts` | Hitung mundur sampai kompetisi berakhir |
| `src/styles.css` | Seluruh style, ditulis mobile-first |
| `src/assets/` | Gambar dan ikon dari halaman asli, serta font Montserrat |

## Responsif

| Lebar layar | Tampilan |
|---|---|
| di bawah 768px | Satu kolom, gambar laptop versi mobile |
| 768px ke atas | Hadiah tiga kolom, quest dua kolom |
| 992px ke atas | Hero dua kolom, leaderboard berbentuk podium |
| 1200px ke atas | Menu navigasi tampil penuh |

## Perbedaan yang disengaja dari halaman asli

- Di layar tablet, halaman asli bisa bergeser ke samping karena ada konten yang melebihi lebar layar. Di sini sudah diperbaiki.
- Di mobile, judul section dibuat satu baris supaya garis bawahnya tidak menimpa teks.
- Warna tautan di bagian peraturan sedikit lebih terang supaya lebih mudah dibaca di latar gelap.
- Submenu "Service" disederhanakan menjadi satu tingkat.

Hitung mundur menampilkan "EXPIRED" karena kompetisi berakhir pada 20 Juli 2022, sama seperti halaman asli. Tanggalnya bisa diubah di `src/data/competition.ts`.

## Catatan

Project ini dibuat untuk technical test. Gambar, ikon, dan logo di `src/assets/` serta `public/` diambil dari halaman asli sesuai instruksi tes dan tetap menjadi milik Triv, sehingga tidak termasuk dalam lisensi repo ini.
