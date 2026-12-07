/**
 * SSOT path semua aset gambar. Taruh file di folder /public sesuai path di bawah.
 * Ganti path di sini saja — seluruh komponen otomatis ikut berubah.
 */
export const ASSETS = {
  // Logo "YR" di navbar. Rekomendasi: SVG/PNG transparan, tinggi ~40px.
  logo: '/images/brand/logo.png',

  profile: {
    // FOTO #1 (hero): cutout PNG transparan (tanpa background), setengah badan,
    // rasio ~4:5, min 900x1125px. Efek cat air ungu dibuat via CSS.
    hero: '/images/profile/hero.png',
  },

  // LOGO TECH STACK: SVG/PNG persegi, min 64x64px.
  tech: {
    vscode: '/images/tech/vsc.png',
    react: '/images/tech/react.png',
    nextjs: '/images/tech/nextjs.png',
    tailwind: '/images/tech/tailwind.png',
    javascript: '/images/tech/javascript.png',
    typescript: '/images/tech/typescript.png',
    figma: '/images/tech/figma.png',
    nodejs: '/images/tech/nodejs.png',
    shadcn: '/images/tech/shadecn.png',
    radix: '/images/tech/radix.png',
    framer: '/images/tech/motion.png',
    github: '/images/tech/github.png',
  },

  // IMAGE PORTFOLIO: screenshot website, rasio 4:3, min 800x600px (JPG/WebP).
  portfolio: {
    senaTama: '/images/portfolio/portfolio1.png',
    primalTraining: '/images/portfolio/portfolio2.png',
    movieExplorer: '/images/portfolio/portfolio3.png',
  },

  // IMAGE AVATAR: foto bulat testimonial, persegi min 160x160px.
  avatars: {
    sarah: '/images/avatars/sarah-tan.png',
  },

  contact: {
    // IMAGE BAGIAN FORM #1: karakter 3D (PNG transparan) yang "duduk" di atas card form,
    // rasio ~1:1, min 500x500px.
    character: '/images/contact/character.png',
    // IMAGE BAGIAN FORM #2: 3 thumbnail di kiri form. Default memakai ulang image portfolio.
    // Ganti dengan file khusus (mis. /images/contact/thumb-1.jpg) bila perlu.
    previews: [
      '/images/portfolio/portfolio1.png',
      '/images/portfolio/portfolio2.png',
      '/images/portfolio/portfolio3.png',
    ],
  },

  // ICON SOCIAL MEDIA: SVG putih/transparan, 24x24px (tampil di footer ungu).
  social: {
    instagram: '/images/social/ig.png',
    linkedin: '/images/social/linkedin.png',
  },
} as const;
