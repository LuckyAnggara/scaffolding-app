# PINTAR — SaaS Dashboard Scaffold

> Template dashboard SaaS siap pakai: **sudah ada autentikasi, proteksi route, master layout, dark mode, dan halaman dashboard contoh** — tinggal tambahkan fitur bisnis Anda.

Dibangun dengan **Next.js 16** (App Router) + **NextAuth v5** + **shadcn/ui** + **Tailwind CSS v4**.

---

## 📋 Daftar Isi

- [Apa ini?](#-apa-ini)
- [Stack yang Digunakan](#-stack-yang-digunakan)
- [Prasyarat](#-prasyarat)
- [Cara Install & Menjalankan](#-cara-install--menjalankan)
- [Akun Demo](#-akun-demo)
- [Struktur Project](#-struktur-project)
- [Cara Menggunakan](#-cara-menggunakan)
- [Commands](#-commands)
- [Deployment](#-deployment)
- [Konvensi & Gotchas](#-konvensi--gotchas)

---

## 🤔 Apa ini?

**PINTAR** adalah _scaffold_ (kerangka awal) untuk membangun aplikasi dashboard SaaS. Semua hal yang membosankan dan berulang sudah dibereskan, sehingga Anda bisa langsung fokus ke fitur bisnis:

| Sudah disediakan        | Keterangan                                               |
| ----------------------- | -------------------------------------------------------- |
| 🔐 **Login & logout**   | NextAuth v5 dengan Credentials provider + demo user      |
| 🛡️ **Protected routes** | Halaman di `app/(protected)/` otomatis butuh login       |
| 🎨 **Master layout**    | Sidebar + Header otomatis untuk semua halaman protected  |
| 🌗 **Dark mode**        | Toggle di menu user, mengikuti preferensi sistem         |
| 📊 **Dashboard contoh** | Stat cards, area chart, data table (bisa dihapus/diubah) |
| 🧩 **Design system**    | shadcn/ui + design tokens konsisten (mauve)              |

---

## 🧱 Stack yang Digunakan

| Teknologi                                                 | Versi             | Kegunaan                                             |
| --------------------------------------------------------- | ----------------- | ---------------------------------------------------- |
| [Next.js](https://nextjs.org)                             | 16.2.6            | Framework React (App Router, Turbopack)              |
| [React](https://react.dev)                                | 19.2              | Library UI                                           |
| [TypeScript](https://www.typescriptlang.org)              | 5.x               | Type safety (strict mode)                            |
| [Tailwind CSS](https://tailwindcss.com)                   | 4.x               | Utility-first CSS (config via CSS)                   |
| [shadcn/ui](https://ui.shadcn.com)                        | style `base-maia` | Komponen UI (berbasis `@base-ui/react`, bukan Radix) |
| [NextAuth.js](https://next-auth.js.org)                   | 5.0.0-beta        | Autentikasi (Credentials + JWT session)              |
| [next-themes](https://github.com/pacocoursey/next-themes) | 0.4.x             | Dark mode (class-based)                              |
| [Hugeicons](https://hugeicons.com)                        | 4.x               | Library ikon                                         |
| [Recharts](https://recharts.org)                          | 3.x               | Chart (area chart di dashboard)                      |
| [TanStack Table](https://tanstack.com/table)              | 9.x               | Data table                                           |
| [pnpm](https://pnpm.io)                                   | 10.x              | Package manager                                      |

---

## ✅ Prasyarat

- **Node.js** 20.9+ (disarankan 22 LTS)
- **pnpm** — install dengan: `npm install -g pnpm`
- (Opsional) Git untuk version control

---

## 🚀 Cara Install & Menjalankan

### 1. Install dependencies

```bash
pnpm install
```

### 2. Setup environment

```bash
cp .env.example .env.local
```

Lalu buka `.env.local` dan isi `AUTH_SECRET`:

```bash
npx auth secret
```

> Perintah di atas akan generate secret acak — tempel hasilnya ke `AUTH_SECRET` di `.env.local`.

### 3. Jalankan dev server

```bash
pnpm dev
```

Buka **http://localhost:3000** — Anda akan otomatis diarahkan ke halaman login.

---

## 👤 Akun Demo

| Field    | Nilai               |
| -------- | ------------------- |
| Email    | `admin@example.com` |
| Password | `admin123`          |

> Kredensial ini bisa diubah di `.env.local` (`AUTH_DEMO_EMAIL` / `AUTH_DEMO_PASSWORD`).

**Alur yang sudah berfungsi:**

1. Buka `/` → diarahkan ke `/login` (belum login)
2. Login dengan kredensial salah → pesan error
3. Login benar → masuk ke `/dashboard`
4. Akses `/dashboard` tanpa login → diarahkan ke `/login`
5. Logout via menu user (avatar di sidebar) → kembali ke `/login`

---

## 📁 Struktur Project

```
├── app/
│   ├── (protected)/            # 🔒 Halaman yang butuh login
│   │   ├── layout.tsx          # Master layout: Sidebar + Header + cek auth
│   │   └── dashboard/          # Halaman dashboard contoh
│   ├── login/                  # Halaman login (publik)
│   ├── api/auth/[...nextauth]/ # Route handler NextAuth
│   ├── layout.tsx              # Root layout (fonts, providers)
│   └── page.tsx                # "/" → redirect ke /login atau /dashboard
├── components/
│   ├── ui/                     # Komponen shadcn (jangan diedit manual)
│   ├── app-sidebar.tsx         # Sidebar utama (user dari session)
│   ├── nav-user.tsx            # Menu user: dark mode + logout
│   └── login-form.tsx          # Form login (terhubung ke NextAuth)
├── auth.ts                     # ⚙️ Konfigurasi NextAuth (root)
├── proxy.ts                    # 🛡️ Proteksi route edge-level (pengganti middleware)
├── types/next-auth.d.ts        # Type augmentation session
└── .env.example                # Template environment
```

---

## 🧩 Cara Menggunakan

### Menambah halaman protected baru

Cukup buat folder di `app/(protected)/` — halaman otomatis mendapat **master layout + proteksi login**:

```bash
mkdir app/(protected)/settings
```

```tsx
// app/(protected)/settings/page.tsx
export default function SettingsPage() {
  return <h1>Settings</h1>
}
```

### Menambah komponen UI

```bash
npx shadcn@latest add button card dialog
```

> ⚠️ **Jangan copy-paste komponen dari internet** — komponen shadcn di project ini berbasis `@base-ui/react` (bukan Radix), API-nya berbeda.

### Mengganti nama brand

- `components/app-sidebar.tsx` — nama "Acme Inc." di header sidebar
- `app/login/page.tsx` — logo & nama di halaman login

### Menambah OAuth provider (Google, GitHub, dll)

1. Tambah env di `.env.local` (lihat `.env.example` untuk template)
2. Tambah provider di `auth.ts`:

```ts
import Google from "next-auth/providers/google"

providers: [
  Credentials({ ... }),
  Google,
]
```

---

## 📜 Commands

| Command          | Fungsi                          |
| ---------------- | ------------------------------- |
| `pnpm dev`       | Jalankan dev server (port 3000) |
| `pnpm build`     | Production build                |
| `pnpm start`     | Jalankan production server      |
| `pnpm lint`      | Cek ESLint                      |
| `pnpm typecheck` | Cek TypeScript (`tsc --noEmit`) |
| `pnpm format`    | Format dengan Prettier          |

---

## ☁️ Deployment

### Vercel (recommended)

1. Push project ke GitHub
2. Import di [vercel.com](https://vercel.com) → framework otomatis terdeteksi (Next.js)
3. Tambahkan environment variables di dashboard Vercel (sama seperti `.env.local`)
4. Deploy 🎉

### Self-hosted

```bash
pnpm build
pnpm start  # default port 3000
```

---

## 🧠 Konvensi & Gotchas

Baca [`AGENTS.md`](./AGENTS.md) — berisi design system, aturan styling, dan gotchas `@base-ui/react` yang penting:

- `Menu.Item` pakai **`onClick`** (bukan `onSelect` seperti Radix)
- `closeOnClick` default `true` — set `false` jika item tidak boleh menutup menu
- Wajib pakai **design tokens** (`bg-background`, `text-foreground`, dll) — dilarang hardcode warna
- Jangan tambahkan class `dark` hardcoded di komponen (membuat elemen selalu gelap)
- Lint rule `react-hooks/set-state-in-effect` aktif — jangan panggil setState sinkron di `useEffect`
