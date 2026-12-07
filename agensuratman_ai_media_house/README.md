# Agensuratman AI Media House

Dashboard awal untuk mengelola ide, produksi, review, dan distribusi konten media sosial.

## Menjalankan secara lokal

Persyaratan: Node.js 18.17 atau lebih baru.

```bash
npm install
npm run dev
```

Buka http://localhost:3000.

## Deploy ke Vercel

1. Push seluruh isi folder proyek ini ke repository GitHub `ahsolihin143-png/agensuratman` pada branch `main`.
2. Di Vercel, import repository tersebut.
3. Framework Preset: **Next.js** (biasanya terdeteksi otomatis).
4. Root Directory: `./`.
5. Build Command dan Output Directory: biarkan default.
6. Klik Deploy.

## Fitur yang sudah tersedia

- Dashboard ringkasan workspace.
- Daftar enam platform: TikTok, Instagram, YouTube, Facebook, Threads, dan X.
- Daftar konten dengan filter status.
- Form untuk menambahkan ide konten (saat ini tersimpan di state browser dan belum ke database).
- Tampilan awal tim agen AI dan peringatan human review.

## Belum diaktifkan

Versi ini adalah fondasi antarmuka, bukan sistem otomatisasi produksi penuh. Belum ada login, database persisten, koneksi API media sosial, pemanggilan model AI, upload aset, penjadwalan publikasi, atau analitik real-time. Integrasi tersebut ditambahkan bertahap setelah dashboard berhasil di-deploy.

## Keamanan

Jangan masukkan API key, token media sosial, password, atau rahasia lain ke source code atau GitHub. Gunakan Environment Variables Vercel atau secret store/credentials pada layanan otomasi.
