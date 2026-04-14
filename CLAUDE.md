# CLAUDE.md — Gajahmada Website Project

> Context handoff untuk lanjutan di Cowork PC. Baca file ini dulu sebelum mulai kerja.

---

## 1. Tentang Proyek

**Nama warung:** Gajahmada
**Jenis:** Warung Mie Ayam Pangsit (kebetulan namanya Gajahmada — bukan referensi Majapahit, sekadar nama keluarga/warung)
**Karakter:** Family-run warung, "family touch", lived-in, hangat. **BUKAN** restoran fine dining, **BUKAN** mengangkat tema kerajaan/heritage aristokratik.
**Tahun berdiri (cerita):** 1987
**Pendiri (cerita):** Eddy & Linda Tanjaya
**Cabang (cerita):** Jakarta (Ketapang), Bandung (Riau), Yogyakarta (Kaliurang)

Catatan: detail seperti tahun, nama pendiri, alamat di prototype HTML adalah **placeholder copy** yang aku tulis untuk mengisi desain. Kalau detail real warung berbeda, ganti saat development.

---

## 2. Status Saat Ini

- ✅ **Prototype HTML jadi** — single file di `gajahmada.html`, sudah final dari sisi desain & copy.
- ✅ **Aesthetic direction sudah dikunci** — "warung family album": cream paper, broth-red, turmeric yellow, hand-touched, polaroid, ledger note.
- ⏭️ **Next step:** konversi ke **Next.js 15 (App Router) + Static Export** dengan struktur komponen.
- ⏭️ **Deploy target:** Cloudflare Pages (rekomendasi utama, edge Jakarta cepat) atau Vercel.

---

## 3. Keputusan Teknis (sudah disepakati)

| Topik | Pilihan | Alasan |
|---|---|---|
| Framework | **Next.js 15 (App Router)** | User suka manage per-component meskipun konten statis |
| Output | **Static Export** (`output: 'export'`) | Tidak perlu server, deploy ke static host |
| Styling | **Tailwind CSS v4** + design tokens di config | Utility-first, design tokens centralized, autocomplete enak di IDE |
| TypeScript | **Ya** | Catch typo prop, lebih maintainable |
| Package manager | **pnpm** (atau npm kalau lebih familiar) | Bebas |
| Image | `next/image` saat sudah ada foto asli | SVG illustration sementara cukup pakai inline |
| Font | Fraunces + Newsreader + JetBrains Mono + Caveat via `next/font/google` | Sudah dipilih, jangan diganti — ini bagian dari brand |
| Deploy | **Cloudflare Pages** (free, edge Singapore/Jakarta) | Custom domain `.id` gratis SSL |
| CMS | **Belum perlu sekarang.** Data di file `data/*.ts` | Kalau nanti non-dev mau update sendiri → pertimbangkan Decap CMS atau Sanity |

---

## 4. Aesthetic Lock — JANGAN UBAH

Ini sudah dipikirkan masak-masak, tolong jangan "improve" tanpa diminta:

**Palette:**
```
--paper:       #F2E7CE   (background utama, paper cream)
--paper-2:     #EADFC2
--paper-3:     #E1D3AE
--ink:         #1A130B   (warm black, body text)
--ink-soft:    #3A2A1A
--broth:       #7C1F18   (mie ayam kecap red — accent utama)
--broth-deep:  #4F1410
--turmeric:    #D9A41A   (kunyit, secondary accent)
--scallion:    #3A6B2C   (daun bawang)
--chili:       #C8401C
--cream:       #FAF4DF   (card background)
```

**Typography:**
- Display: **Fraunces** (variable serif, italic punya karakter — gunakan italic untuk emphasis)
- Body: **Newsreader**
- Mono / metadata / kicker: **JetBrains Mono** (uppercase, letter-spacing tight)
- Handwritten / personal voice: **Caveat** (untuk note keluarga, caption polaroid)

**Bahasa:** Indonesia. Tone: hangat, personal, ngalir. Contoh frasa yang sudah dipakai dan harus dipertahankan rasa-nya:
- "bukan resep rahasia. cuma resep keluarga."
- "Mama bilang: ini wajib"
- "Yang bikin Mama nangis"
- "Datang lapar. Pulang kenyang & ngantuk."

**Visual signatures (ciri khas yang harus tetap ada):**
- Paper grain overlay (SVG noise filter `feTurbulence`)
- Hand-drawn SVG bowl illustration di hero (mie ayam + pangsit + chopsticks + steam animation)
- "Papa Eddy's Ledger" — kartu miring dengan dashed divider, kuning turmeric tag
- Polaroid frame untuk family section (3 polaroid dengan rotasi berbeda)
- Marquee gelap dengan teks italic Fraunces
- Reservation ticket dengan bolong setengah lingkaran di kiri-kanan (perforated effect)
- Handwritten Caveat note di hero ("coba pesan extra pangsit goreng...")
- Live clock + auto-highlight today di tabel jam buka
- Scroll reveal animation (IntersectionObserver, kelas `.reveal` → `.in`)

---

## 5. Struktur Folder Target (Next.js)

```
gajahmada/
├── app/
│   ├── layout.tsx           # Root layout, font loading, meta
│   ├── page.tsx             # Homepage (compose semua section)
│   ├── globals.css          # CSS vars + global styles
│   └── favicon.ico
├── components/
│   ├── TopBar.tsx           # Header + nav + live indicator
│   ├── Hero.tsx             # Heading + lede + meta block + handwritten note
│   ├── BowlIllustration.tsx # Inline SVG bowl (sudah jadi di prototype)
│   ├── Marquee.tsx          # Scrolling text strip
│   ├── SectionHead.tsx      # Reusable header (number + title)
│   ├── Story.tsx            # Section 01 — cerita + ledger
│   ├── Ledger.tsx           # "Papa Eddy's Ledger" card
│   ├── MenuGrid.tsx         # Section 02 wrapper
│   ├── DishCard.tsx         # 1 komponen dipakai 7x (variant: hero | regular)
│   ├── BatikDivider.tsx     # 3 SVG dot pattern di hero dish
│   ├── FamilySection.tsx    # Section 03 wrapper
│   ├── Polaroid.tsx         # Reusable, props: svgChild, caption, location, rotation
│   ├── PullQuote.tsx        # Quote besar + cite
│   ├── VisitSection.tsx     # Section 04
│   ├── HoursTable.tsx       # Auto-highlight today + live clock
│   ├── ReservationTicket.tsx
│   ├── Footer.tsx
│   └── Reveal.tsx           # Wrapper utk scroll-reveal animation
├── data/
│   ├── menu.ts              # Array of dishes — single source of truth
│   ├── hours.ts             # Array of hari + jam buka
│   ├── branches.ts          # Array of cabang
│   ├── story.ts             # Paragraf cerita (atau biarkan di komponen)
│   └── recipe.ts            # Item di Ledger
├── lib/
│   └── time.ts              # Helper: getCurrentDay (Asia/Jakarta), formatClock
├── public/
│   └── images/              # Foto asli kalau nanti ada
├── next.config.ts           # output: 'export', images.unoptimized: true
├── package.json
├── tsconfig.json
└── README.md
```

---

## 6. Skeleton Code Penting

### `next.config.ts`
```ts
import type { NextConfig } from 'next';
const config: NextConfig = {
  output: 'export',          // build → static HTML
  images: { unoptimized: true }, // wajib utk static export
  trailingSlash: true,
};
export default config;
```

### `tailwind.config.ts` — design tokens
```ts
import type { Config } from 'tailwindcss';

const config: Config = {
  content: ['./app/**/*.{ts,tsx}', './components/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        paper:   { DEFAULT: '#F2E7CE', 2: '#EADFC2', 3: '#E1D3AE' },
        ink:     { DEFAULT: '#1A130B', soft: '#3A2A1A' },
        broth:   { DEFAULT: '#7C1F18', deep: '#4F1410' },
        turmeric:'#D9A41A',
        scallion:'#3A6B2C',
        chili:   '#C8401C',
        cream:   '#FAF4DF',
      },
      fontFamily: {
        display: ['var(--font-fraunces)', 'serif'],
        body:    ['var(--font-newsreader)', 'serif'],
        mono:    ['var(--font-mono)', 'monospace'],
        hand:    ['var(--font-caveat)', 'cursive'],
      },
      keyframes: {
        steam: {
          '0%,100%': { transform: 'translateY(0) scaleX(1)', opacity: '.45' },
          '50%':     { transform: 'translateY(-12px) scaleX(1.05)', opacity: '.15' },
        },
        scroll: {
          'from': { transform: 'translateX(0)' },
          'to':   { transform: 'translateX(-50%)' },
        },
        pulse: {
          '0%':   { boxShadow: '0 0 0 0 rgba(58,107,44,.6)' },
          '70%':  { boxShadow: '0 0 0 8px rgba(58,107,44,0)' },
          '100%': { boxShadow: '0 0 0 0 rgba(58,107,44,0)' },
        },
      },
      animation: {
        steam:  'steam 4.5s ease-in-out infinite',
        scroll: 'scroll 40s linear infinite',
        pulse2: 'pulse 1.6s infinite',
      },
      boxShadow: {
        'hard':  '6px 8px 0 #1A130B',
        'hard2': '6px 6px 0 #1A130B',
        'paper': '0 1px 0 rgba(26,19,11,.08), 0 12px 28px -12px rgba(79,20,16,.25)',
      },
      letterSpacing: {
        'wider2': '.18em',
        'wider3': '.22em',
      },
    },
  },
  plugins: [],
};
export default config;
```

### `app/globals.css` — yang TIDAK bisa di-utility
```css
@import 'tailwindcss';

/* Paper grain — tetap di CSS karena pakai SVG data URL */
body::before{
  content:""; position:fixed; inset:0; pointer-events:none; z-index:50;
  background-image:url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='160' height='160'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='2' stitchTiles='stitch'/><feColorMatrix values='0 0 0 0 0.1  0 0 0 0 0.07  0 0 0 0 0.04  0 0 0 0.18 0'/></filter><rect width='100%' height='100%' filter='url(%23n)'/></svg>");
  mix-blend-mode:multiply; opacity:.55;
}
body::after{
  content:""; position:fixed; inset:0; pointer-events:none; z-index:51;
  background:radial-gradient(120% 80% at 50% 0%, transparent 50%, rgba(40,18,8,.18) 100%);
}

/* Background dot pattern */
body{
  background-image:
    radial-gradient(rgba(26,19,11,.07) 1px, transparent 1px),
    radial-gradient(rgba(124,31,24,.05) 1px, transparent 1px),
    linear-gradient(180deg, #F2E7CE 0%, #EADFC2 100%);
  background-size: 3px 3px, 7px 7px, 100% 100%;
}

/* Ticket perforation — pseudo-elements lebih clean di CSS */
.ticket-perforated::before,
.ticket-perforated::after{
  content:""; position:absolute; width:14px; height:14px; border-radius:50%;
  background:#F2E7CE; border:1.5px solid #1A130B;
  top:50%; transform:translateY(-50%);
}
.ticket-perforated::before{ left:-8px; }
.ticket-perforated::after{ right:-8px; }

/* Selection */
::selection{ background:#7C1F18; color:#FAF4DF; }

/* Variable-font tweaks Tailwind belum punya utility-nya */
.font-display-italic{
  font-family: var(--font-fraunces);
  font-style: italic; font-weight: 300;
  font-variation-settings: "opsz" 144, "SOFT" 100;
}
.font-display-soft{
  font-family: var(--font-fraunces);
  font-variation-settings: "opsz" 144, "SOFT" 50;
}
```

### Contoh konversi class — DishCard
**Sebelum (CSS):**
```html
<article class="dish">
  <div class="num">№ 02</div>
  <h3>Mie Ayam <em>Pangsit</em> Komplit</h3>
</article>
```
**Sesudah (Tailwind):**
```tsx
<article className="col-span-4 bg-cream border-[1.5px] border-ink p-7 relative
                    transition-all duration-300 ease-out
                    hover:-translate-x-[3px] hover:-translate-y-1 hover:shadow-hard">
  <div className="font-mono text-[11px] tracking-wider3 uppercase text-ink-soft">№ 02</div>
  <h3 className="font-display text-[34px] leading-none -tracking-[.02em] mt-1.5">
    Mie Ayam <em className="italic text-broth font-light">Pangsit</em> Komplit
  </h3>
</article>
```

### `app/layout.tsx` — font loading
```tsx
import { Fraunces, Newsreader, JetBrains_Mono, Caveat } from 'next/font/google';

const fraunces = Fraunces({ subsets:['latin'], variable:'--font-fraunces', axes:['opsz','SOFT'] });
const newsreader = Newsreader({ subsets:['latin'], variable:'--font-newsreader' });
const jbm = JetBrains_Mono({ subsets:['latin'], variable:'--font-mono' });
const caveat = Caveat({ subsets:['latin'], variable:'--font-caveat' });

export const metadata = {
  title: 'Gajahmada — Mie Ayam Pangsit Sejak 1987',
  description: 'Warung keluarga. Mie ayam pangsit, dimasak pelan, sejak 1987.',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="id" className={`${fraunces.variable} ${newsreader.variable} ${jbm.variable} ${caveat.variable}`}>
      <body>{children}</body>
    </html>
  );
}
```

### `data/menu.ts` — sample
```ts
export type Dish = {
  id: string;
  number: string;
  name: string;
  nameItalic?: string;        // bagian yang di-italic & merah
  tagline: string;            // kutipan kursif kecil
  description: string;
  price: number;              // dalam rupiah (38000)
  heat?: string;              // "★★★ pedas — opsional"
  tag?: string;               // "Paling Dicari"
  variant?: 'hero' | 'regular';
};

export const menu: Dish[] = [
  {
    id: 'mie-ayam-spesial',
    number: '01',
    name: 'Mie Ayam',
    nameItalic: 'Spesial Gajahmada',
    tagline: '"Yang bikin Mama nangis."',
    description: 'Mie kuning tipis hasil gilingan tangan, ayam cincang manis-gurih...',
    price: 38000,
    heat: '★★★★★ — sinyal: keluarga',
    tag: 'Paling Dicari',
    variant: 'hero',
  },
  // ... 6 dish lagi (lihat gajahmada.html)
];
```

### `lib/time.ts`
```ts
export function jakartaNow(): Date {
  // Cara simpel: pakai Intl utk dapat string Jakarta lalu re-parse,
  // atau pakai library date-fns-tz kalau mau rapi.
  return new Date();
}
export const dayNames = ['Minggu','Senin','Selasa','Rabu','Kamis','Jumat','Sabtu'];
```

---

## 7. Migration Checklist (langkah konkret di rumah)

1. **Bootstrap project (DENGAN Tailwind)**
   ```bash
   pnpm create next-app@latest gajahmada --typescript --eslint --app --tailwind --src-dir=false --import-alias="@/*"
   cd gajahmada
   ```
2. **Salin `gajahmada.html`** ke folder root proyek sebagai referensi (`reference.html`).
3. **Setup `next.config.ts`** dengan `output: 'export'`.
4. **Setup `tailwind.config.ts`** dengan design tokens (lihat skeleton section 6) — palette, font, keyframes, shadows. Ini WAJIB pertama biar utility class langsung available.
5. **Setup `app/globals.css`** — hanya untuk hal yang TIDAK bisa di-utility (paper grain SVG, ticket perforation, variable font tweaks). Lihat skeleton.
6. **Setup font** di `app/layout.tsx` via `next/font/google` — variable name HARUS match dengan `tailwind.config.ts` (`--font-fraunces` dst).
7. **Pisah jadi komponen** mengikuti struktur folder bagian 5. Strategi: split per `<section>` dulu, baru pecah lagi jadi sub-component yang reusable (terutama `DishCard`, `Polaroid`).
8. **Konversi class CSS → Tailwind utility** per komponen. Strategi:
   - Color: `bg-paper`, `text-ink`, `border-broth`, `text-turmeric`
   - Font: `font-display`, `font-body`, `font-mono`, `font-hand`
   - Spacing/sizing: pakai `p-7`, `gap-7`, atau arbitrary `p-[28px]` kalau perlu exact
   - Custom values: pakai `[...]` syntax (e.g. `tracking-[.22em]`, `text-[34px]`)
   - Hover/animation: `hover:shadow-hard`, `animate-steam`, `animate-scroll`
   - Cek skeleton "DishCard" di section 6 untuk contoh konkret
9. **Ekstrak data** ke `data/*.ts`. Komponen tinggal `.map()`.
10. **Konversi script live clock** jadi React `useEffect` di `HoursTable.tsx` (jadikan client component dengan `'use client'`).
11. **Konversi IntersectionObserver** jadi custom hook `useReveal()` atau pakai library `framer-motion` / `motion` kalau mau lebih rapi (opsional, tidak wajib).
12. **Test build:**
    ```bash
    pnpm build       # hasil di folder ./out
    pnpm dlx serve out
    ```
13. **Push ke GitHub**, connect ke Cloudflare Pages, set build command `pnpm build`, output dir `out`.
14. **Beli domain** (Niagahoster / IDwebhost untuk `.id`), pointing nameserver ke Cloudflare.

---

## 8. Hal-hal yang HARUS Dipertahankan dari Prototype

- ✅ Bowl SVG illustration di hero (lengkap dengan steam animation, chopsticks, scallions)
- ✅ Paper grain overlay (SVG noise via `body::before`)
- ✅ Vignette via `body::after`
- ✅ Pulse animation di "Buka" indicator
- ✅ Marquee scrolling 40s linear infinite
- ✅ Hover state DishCard: `translate(-3px,-4px)` + box-shadow `6px 8px 0 var(--ink)`
- ✅ Polaroid rotasi berbeda-beda (-2.4deg, +1.6deg, -1deg)
- ✅ Ledger `transform: rotate(.4deg)` + box-shadow offset
- ✅ Reservation ticket bolong perforated (pseudo-element circles)
- ✅ Today highlight + live clock di tabel jam
- ✅ Stagger reveal di hero (180ms delay between elements)

---

## 9. Hal-hal yang DITUNDA (jangan dikerjakan dulu)

- ❌ Foto asli mie ayam — masih pakai SVG illustration sampai ada foto profesional
- ❌ Multi-page (`/menu`, `/cabang/[city]`) — single page dulu
- ❌ Form reservasi online — pakai WhatsApp deeplink dulu
- ❌ Integrasi GoFood/GrabFood API — cukup link external
- ❌ CMS (Decap/Sanity) — tunggu sampai update content jadi sering
- ❌ Analytics berat (GA4) — Cloudflare Web Analytics sudah cukup
- ❌ i18n (English version) — fokus Indonesia dulu
- ❌ Dark mode — aesthetic ini paper-cream, bukan untuk dark

---

## 10. Pertanyaan untuk Ditanyakan Saat Lanjut

Saat mulai sesi di rumah, tanya user / cek dulu:
1. Detail real warung (alamat, jam buka, telepon, harga aktual menu) — sekarang masih placeholder
2. Foto asli sudah ada atau belum
3. Domain sudah dibeli atau belum
4. Akun GitHub & Cloudflare sudah ready

---

## 11. Pixel-Perfect Verification (WAJIB)

User ingin hasil Next.js **identik pixel-by-pixel** dengan `gajahmada.html`. Lakukan ini:

**Selama development:**
- Jalankan `pnpm dev` di satu tab browser, buka `gajahmada.html` langsung (file://) di tab lain
- Resize kedua tab ke viewport sama (mis. 1440px desktop, lalu 375px mobile)
- Compare visual setiap habis selesai 1 komponen — JANGAN tunggu sampai semua jadi baru compare

**Setelah build selesai:**
```bash
pnpm build
pnpm dlx serve out
```
- Buka `http://localhost:3000` (hasil Next.js) side-by-side dengan `gajahmada.html` (file original)
- Cek breakpoint: 1440px, 1024px, 768px, 375px
- Compare specifically:
  - [ ] Font rendering (Fraunces italic harus keren, bukan fallback serif)
  - [ ] Paper grain overlay masih muncul (cek `body::before`)
  - [ ] Bowl SVG + steam animation jalan
  - [ ] Marquee scroll smooth
  - [ ] Polaroid rotasi benar (-2.4 / +1.6 / -1 deg)
  - [ ] Ledger miring 0.4deg dengan shadow offset
  - [ ] Ticket pseudo-element circles di kiri-kanan
  - [ ] Pulse di "Buka — Selasa" indicator
  - [ ] Hover DishCard: translate + hard shadow
  - [ ] Live clock update + today row highlight (kuning turmeric)
  - [ ] Handwritten note Caveat muncul di hero (desktop only)
  - [ ] Scroll reveal animation bekerja

**Common pitfall yang harus dihindari:**
1. **Lupa `className` bukan `class`** — linter akan catch, tapi double-check
2. **Font variable tidak nyambung ke Tailwind** — variable name di `next/font/google` HARUS sama dengan yang di `tailwind.config.ts` (`--font-fraunces` dst). Kalau mismatch, `font-display` class jatuh ke serif default.
3. **Tailwind tidak detect class dinamis** — JANGAN bikin class via string concat (`\`text-${color}\``). Pakai full class literal atau bikin variant map.
4. **Arbitrary value terlalu banyak** — kalau satu nilai dipakai >3x, add ke `tailwind.config.ts` sebagai token named, bukan `[34px]` berulang-ulang.
5. **SVG data URL di CSS berubah** saat copy-paste — tetap simpan di `globals.css` as-is, jangan pindah ke JS.
6. **IntersectionObserver nggak jalan** karena SSR — wrap dalam `useEffect` di client component.
7. **Clock timezone salah** — pakai `Intl.DateTimeFormat('id-ID', { timeZone: 'Asia/Jakarta', ... })`.
8. **HTML entities** (`&amp;`, `&mdash;`) — di JSX lebih aman pakai unicode langsung (`&`, `—`).
9. **`<style>` inline di SVG** — aman di JSX, tapi style attribute object-nya harus `style={{ ... }}`.
10. **Tailwind v4 vs v3 syntax** — kalau `create-next-app` install v4, config pakai CSS-first (`@theme` block di `globals.css`). Kalau v3, pakai `tailwind.config.ts`. Cek `package.json` dulu & ikuti versi yang terinstal.

---

## 12. File Referensi

- `gajahmada.html` — prototype final, single file, **source of truth visual (pixel-perfect target)**
- `CLAUDE.md` — file ini

---

_Last updated: 2026-04-14 · Sesi awal di Cowork laptop. Next sesi: lanjut konversi ke Next.js di PC rumah._
