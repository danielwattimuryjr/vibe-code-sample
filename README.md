# Inventaris Bersama

Fondasi aplikasi React + TypeScript + Vite untuk inventaris bersama.

## Persyaratan

- Node.js 24 atau versi LTS yang kompatibel
- npm

## Menjalankan aplikasi

```sh
npm install
npm run dev
```

## Skrip tersedia

- `npm run dev` — jalankan server pengembangan
- `npm run build` — pemeriksaan TypeScript dan build produksi
- `npm run typecheck` — pemeriksaan TypeScript
- `npm run lint` — jalankan ESLint
- `npm run test` — jalankan pengujian Vitest
- `npm run preview` — pratinjau hasil build produksi
- `npm run verify:supabase` — jalankan regresi Auth/RLS CRUD terhadap Supabase lokal

## Konfigurasi lingkungan

Salin `.env.example` menjadi `.env.local`, lalu isi variabel Supabase:

- `VITE_SUPABASE_URL`
- `VITE_SUPABASE_ANON_KEY`

Jangan menaruh service-role key pada variabel Vite atau sumber frontend.

## Domain inventaris

Model inventaris berada di `src/features/inventory/types/inventory.ts`. Zod untuk create dan update berada di `src/features/inventory/schemas/inventorySchema.ts`. Nama, SKU, satuan, kategori, dan deskripsi dipangkas sebelum disimpan; SKU dinormalisasi menjadi huruf kapital. Stok harus bilangan bulat tidak negatif, sedangkan harga pilihan diterjemahkan menjadi angka atau `null`.

Operasi data inventaris terpusat di `src/features/inventory/services/inventoryService.ts` dengan fungsi `listInventory`, `getInventoryItem`, `createInventoryItem`, `updateInventoryItem`, dan `deleteInventoryItem`. Kesalahan Supabase diterjemahkan menjadi `InventoryError`, termasuk duplikat SKU.

Kunci TanStack Query didefinisikan di `src/features/inventory/queries/inventoryKeys.ts`. Kunci daftar mencakup pencarian, kategori, bidang dan arah sortir, halaman, serta ukuran halaman.

## Daftar inventaris

Rute utama menampilkan daftar barang dengan pencarian nama/SKU yang diberi jeda 300 ms, filter kategori dari nilai yang tersimpan, pengurutan server untuk nama/SKU/stok/tanggal pembaruan, dan pagination server dengan jumlah pasti. Setiap perubahan pencarian, kategori, atau ukuran halaman mengembalikan pengguna ke halaman pertama.

Parameter daftar adalah `search`, `category`, `sortField`, `sortDirection`, `page`, dan `pageSize`. Pengurutan sekunder menggunakan `id` agar urutan pagination stabil. Tampilan menggunakan tabel pada desktop dan kartu ringkas pada layar kecil.

## Pembuatan barang

Halaman daftar menyediakan tombol **Tambah Barang** yang membuka dialog formulir. Form menggunakan React Hook Form dan skema Zod dari domain inventaris. Stok bawaan adalah nol; teks dipangkas; SKU dinormalisasi huruf kapital; dan harga pilihan kosong menjadi `null`.

Pembuatan dilakukan melalui mutation Supabase dan menonaktifkan tombol saat proses berjalan. Duplikat SKU ditampilkan pada field SKU. Setelah berhasil, dialog ditutup, pesan sukses ditampilkan, dan seluruh query inventaris di-refresh.

## Detail dan ubah barang

Setiap baris inventaris memiliki aksi **Detail** yang membuka rute `/inventory/:id`. Halaman detail menampilkan seluruh field barang, deskripsi, dan timestamps. Tombol **Ubah Barang** membuka form terprefill yang menggunakan aturan validasi dan normalisasi yang sama dengan pembuatan barang.

Perubahan berhasil memperbarui cache detail dan daftar. Duplikat SKU ditampilkan pada field SKU. Record yang dihapus atau ID yang tidak dikenal menampilkan state Barang Tidak Ditemukan.

## Penghapusan barang

Tombol **Hapus** pada daftar atau halaman detail membuka dialog konfirmasi dua langkah. Dialog menampilkan nama dan SKU target serta menonaktifkan tombol selama mutation berjalan. Pembatalan meninggalkan data tanpa perubahan. Setelah berhasil, query inventaris dan cache detail diperbarui; daftar kembali ke halaman sebelumnya bila halaman terakhir menjadi kosong.

## Setup Supabase

1. Buat atau pilih proyek Supabase pengembangan.
2. Nonaktifkan pendaftaran publik Auth jika tidak diperlukan.
3. Buat pengguna pengembangan dari Supabase Dashboard atau dengan approved invitation flow.
4. Salin URL proyek dan anon/publishable key ke `.env.local`.
5. Terapkan migration dengan Supabase CLI:

```sh
npx supabase login
npx supabase link --project-ref <project-ref>
npx supabase db push
```

Migration berada di `supabase/migrations/202612090001_create_inventory_items.sql`. Migration membuat tabel inventaris, constraint, indeks, trigger `updated_at`, dan RLS untuk operasi pengguna terautentikasi.

Verifikasi database wajib dilakukan dengan dua sesi pengguna terautentikasi dan satu sesi tanpa autentikasi. Pengujian UI saja tidak cukup untuk membuktikan RLS.

## Release checklist

- [x] Environment variables documented.
- [x] `.env` excluded from Git.
- [x] Lint/type-check/unit tests/build scripts available.
- [x] Database migration applied to the local Supabase project.
- [x] RLS policies tested using authenticated and unauthenticated sessions.
- [x] Two-user shared-data test completed against local Supabase.
- [x] CRUD regression completed against local Supabase.
- [x] Search/filter/sort/pagination combination verified against live local data.
- [ ] Responsive and manual accessibility review completed with additional real devices/browsers.

## Keterbatasan saat ini

Verifikasi remote tidak diperlukan untuk environment lokal. Pengujian hosted Supabase, perangkat tambahan, dan browser tambahan tetap memerlukan akses eksternal atau manual. Tidak ada mock data atau service-role key yang digunakan oleh aplikasi.
