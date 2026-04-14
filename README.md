# Gajahmada — Next.js 15 + Tailwind v4 (Static Export)

Warung Mie Ayam Pangsit sejak 1987. Site statik, "paper family album" aesthetic. Dikonversi dari `gajahmada.html` (prototype pixel-perfect) ke Next.js App Router dengan komponen modular.

## Stack

- **Next.js 15** (App Router) · static export (`output: 'export'`)
- **React 19**
- **TypeScript**
- **Tailwind CSS v4** (config CSS-first via `@theme` di `app/globals.css`)
- **Fonts:** Fraunces · Newsreader · JetBrains Mono · Caveat (via `next/font/google`)
- **Deploy target:** Cloudflare Pages

## Cara jalan (dev)

```bash
pnpm install
pnpm dev              # http://localhost:3000
```

## Build + preview statik

```bash
pnpm build            # output di ./out
pnpm dlx serve out    # preview hasil static export
```

## Struktur

```
app/
  layout.tsx          # root, font loading, meta
  page.tsx            # homepage composition
  globals.css         # Tailwind v4 @theme tokens + custom CSS (paper grain, ticket, dropcap)
components/
  TopBar · Hero · BowlIllustration · Marquee
  SectionHead · Reveal
  Story · Ledger
  MenuGrid · DishCard · BatikDivider
  FamilySection · Polaroid · PullQuote
  VisitSection · HoursTable (client) · ReservationTicket
  Footer
data/
  menu · hours · branches · story · recipe · family · footer
lib/
  time.ts             # Asia/Jakarta clock helper
```

## Di mana mengedit konten?

Semua copy / konten aktual di `data/*.ts`. Komponen `.map()` data ini, jadi edit satu file → langsung update visual:

- **Menu:** `data/menu.ts`
- **Jam buka:** `data/hours.ts`
- **Alamat cabang:** `data/branches.ts`
- **Paragraf cerita:** `data/story.ts`
- **Resep di ledger:** `data/recipe.ts`
- **Polaroid caption:** `data/family.ts`
- **Footer & signoff:** `data/footer.ts`

Paragraf/kutipan yang butuh teks italic merah (broth): pakai marker `__teks__` — otomatis di-wrap `<em>` merah broth.

## Aesthetic tokens

Semua warna & font sudah jadi utility Tailwind:

| Token | Utility |
|---|---|
| `#F2E7CE` | `bg-paper` · `text-paper` |
| `#1A130B` | `bg-ink` · `text-ink` · `border-ink` |
| `#7C1F18` | `bg-broth` · `text-broth` |
| `#D9A41A` | `bg-turmeric` · `text-turmeric` |
| `#3A6B2C` | `text-scallion` |
| `#C8401C` | `text-chili` |
| `#FAF4DF` | `bg-cream` |
| Fraunces | `font-display` |
| Newsreader | `font-body` (default) |
| JetBrains Mono | `font-mono` |
| Caveat | `font-hand` |
| Hard shadow | `shadow-hard` (6px 8px 0 ink) |
| Paper shadow | `shadow-paper` |
| Steam anim | `animate-steam` |
| Scroll marquee | `animate-scroll` |
| Live pulse | `animate-pulse-live` |

## Deploy ke Cloudflare Pages

1. Push repo ke GitHub.
2. Di Cloudflare Pages → **Create project → Connect to Git**.
3. Build command: `pnpm build`
4. Build output directory: `out`
5. (Opsional) Set custom domain `.id` via Niagahoster/IDwebhost → pointing NS ke Cloudflare.

## Referensi

- `gajahmada.html` — prototype HTML single-file, source of truth visual.
- `CLAUDE.md` — context handoff + decisions log.
