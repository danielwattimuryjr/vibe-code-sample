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
