<!-- BEGIN:nextjs-agent-rules -->

# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` before writing any code. Heed deprecation notices.
<!-- END:nextjs-agent-rules -->

# PINTAR — Design System & Project Conventions

## Stack (jangan diganti tanpa persetujuan)

- **Next.js 16.2.6** (App Router, Turbopack) + React 19 + TypeScript strict + pnpm
- **Tailwind CSS v4** (CSS-first config, `@theme inline` di `app/globals.css`)
- **shadcn/ui** style `base-maia`, base color **mauve** — semua komponen di `components/ui/` berbasis **`@base-ui/react`** (BUKAN Radix!)
- **Ikon**: `@hugeicons/react` — `HugeiconsIcon` + icon dari `@hugeicons/core-free-icons`
- **Auth**: NextAuth v5 (`next-auth@beta`) — `auth.ts` di root, `proxy.ts` (konvensi Next.js 16, pengganti middleware)
- **Tema**: `next-themes` (class-based dark mode)

## Design Tokens & Styling Rules

1. **WAJIB pakai token shadcn** — `bg-background`, `text-foreground`, `bg-card`, `text-muted-foreground`, `bg-primary`, `bg-popover`, `border-border`, dll. **DILARANG hardcode warna hex/oklch/rgb** di komponen. Token didefinisikan di `app/globals.css` (`:root` + `.dark`).
2. **Dark mode = class `dark` di `<html>`** (dikelola `next-themes`). Jangan pernah menambahkan class `dark` hardcoded di komponen — itu membuat elemen selalu gelap di light mode (bug yang pernah terjadi di `dropdown-menu.tsx`).
3. **Radius & spacing**: pakai token (`rounded-lg`, `rounded-xl`, `gap-*`) — jangan nilai arbitrer.
4. **Font**: heading → `font-heading` (Merriweather), body → `font-sans` (IBM Plex Sans), code → `font-mono` (Geist Mono). Jangan import font baru tanpa persetujuan.
5. **Gunakan komponen dari `@/components/ui/*`** untuk semua UI primitif (Button, Card, Input, dll). Jangan menulis ulang primitif sendiri.
6. **Tambah komponen baru** via `npx shadcn@latest add <nama>` — jangan copy-paste dari internet (versi base-ui berbeda dari Radix).
7. **Styling komponen**: gunakan `cn()` dari `@/lib/utils` + `data-slot` attributes (pola shadcn v4). Variants pakai `cva`.

## Gotchas @base-ui/react (PENTING — berbeda dari Radix!)

- **`Menu.Item` TIDAK punya `onSelect`** (itu konvensi Radix) — pakai **`onClick`**.
- **`Menu.Item` punya `closeOnClick` default `true`** — set `closeOnClick={false}` jika item tidak boleh menutup menu (mis. toggle tema).
- Komponen memakai pola `render` prop (`useRender`) — lihat `components/ui/sidebar.tsx` untuk contoh.
- Props/API komponen: cek file `.d.ts` di `node_modules/@base-ui/react/<komponen>/` jika ragu.

## Struktur App

- `app/(protected)/` — route group berisi halaman yang butuh login; **master layout** (Sidebar + Header) ada di `app/(protected)/layout.tsx`. Halaman baru yang protected cukup ditaruh di folder ini.
- `app/login/` — halaman login publik.
- `app/api/auth/[...nextauth]/route.ts` — route handler NextAuth.
- `proxy.ts` (root) — proteksi route edge-level; `auth.ts` (root) — konfigurasi NextAuth.
- `components/app-sidebar.tsx` — sidebar utama, terima prop `user` dari session (jangan hardcode user).
- `components/nav-user.tsx` — menu user (termasuk toggle dark mode & logout).

## Commands

```bash
pnpm dev        # dev server (port 3000)
pnpm build      # production build
pnpm lint       # eslint
pnpm typecheck  # tsc --noEmit
pnpm format     # prettier
```

## Verification

- Selalu jalankan `pnpm typecheck` + `pnpm lint` setelah mengubah kode.
- Setelah perubahan UI: verifikasi di browser **kedua mode** (light & dark) — toggle ada di menu user sidebar.
- Lint rule `react-hooks/set-state-in-effect` aktif — jangan panggil setState sinkron di dalam `useEffect` (pakai `useSyncExternalStore` atau pola "adjusting state during render").
