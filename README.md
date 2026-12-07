# Portfolio Landing Page

Next.js 15 · React 19 · TypeScript · Tailwind v4 · shadcn/ui (Radix) · Motion · Zod · React Hook Form · Lucide

## Menjalankan
```bash
npm install
npm run dev
```

## Struktur (SSOT)
- `src/config/assets.ts`   -> semua path gambar (+ catatan ukuran). Ganti path hanya di sini.
- `src/config/content.ts`  -> semua teks/data (nav, stats, tech, project, testimoni, FAQ, sosmed).
- `src/app/globals.css`    -> design token (warna primary 1/2/3, font, animasi).
- `src/lib/validations`    -> skema Zod (dipakai form dan API route).
- `src/components/ui`      -> komponen gaya shadcn (button, input, textarea, label, accordion).
- `src/components/shared`  -> komponen reusable (card, heading, reveal, dll.).
- `src/components/layout`  -> navbar, footer.
- `src/components/sections`-> section halaman, dirangkai di `src/app/page.tsx`.

## Aset yang harus disiapkan (taruh di /public)
| Kebutuhan | Path | Catatan |
|---|---|---|
| Logo | `images/brand/logo.svg` | tinggi ~40px |
| Foto hero | `images/profile/hero.png` | PNG transparan, rasio 4:5, min 900x1125 |
| Foto about | `images/profile/about.png` | PNG transparan, rasio 4:5, min 800x1000 |
| Logo tech stack | `images/tech/*.svg` | 12 file, nama sesuai `assets.ts` |
| Image portfolio | `images/portfolio/*.jpg` | 3 file, rasio 4:3, min 800x600 |
| Avatar testimonial | `images/avatars/sarah-tan.jpg` | persegi, min 160x160 |
| Karakter 3D form | `images/contact/character.png` | PNG transparan, ~1:1 |
| Thumbnail form | memakai ulang image portfolio | bisa diganti di `assets.ts` |
| Icon social media | `images/social/instagram.svg`, `linkedin.svg` | putih, 24x24 |

## Breakpoint
- Mobile (<768px): 1 kolom, burger menu, tech 1 kolom.
- Tablet (md, >=768px): hero/about 2 kolom, tech 3 kolom, portfolio 3 kolom, testimoni 2 kartu, form ditumpuk di bawah teks.
- Desktop (lg, >=1024px): sesuai layout referensi.
