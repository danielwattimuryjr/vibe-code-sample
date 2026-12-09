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

## Konfigurasi lingkungan

Salin `.env.example` menjadi `.env.local`, lalu isi variabel Supabase:

- `VITE_SUPABASE_URL`
- `VITE_SUPABASE_ANON_KEY`

Jangan menaruh service-role key pada variabel Vite atau sumber frontend.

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
