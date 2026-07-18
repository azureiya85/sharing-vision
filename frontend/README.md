# Sharing Vision - Frontend Artikel

Aplikasi antarmuka web (Frontend) untuk *use case* "Post Article" pada portal Sharing Vision. Aplikasi ini menyediakan *dashboard* bagi pengguna untuk mengelola artikel (membuat, melihat pratinjau, mengubah, dan menghapus) dengan antarmuka yang modern, responsif, dan rapi.

## Stack Teknologi

- **Framework:** [Next.js](https://nextjs.org/) (App Router, React 19)
- **Styling:** [Tailwind CSS v4](https://tailwindcss.com/)
- **Arsitektur UI:** [Atomic Design](https://bradfrost.com/blog/post/atomic-web-design/) (Atoms, Molecules, Organisms, Templates)
- **Komponen Ekstra:**
  - Ikonografi menggunakan [Lucide React](https://lucide.dev/)
  - Sistem Notifikasi (Toast) menggunakan [Sonner](https://sonner.emilkowal.ski/)
  - Komponen aksesibilitas diadaptasi dari [Shadcn UI](https://ui.shadcn.com/)

## Fitur Utama

1. **Dashboard Manajemen Artikel (All Posts):**
   - Menampilkan daftar artikel dalam format tabel interaktif.
   - Dilengkapi *Tabs* untuk memfilter artikel berdasarkan status: `Published`, `Draft`, dan `Thrash`.
   - Mendukung sistem *Pagination* (Paginasi) secara lokal pada tabel.
2. **Formulir Artikel (Add New / Edit):**
   - Formulir dinamis untuk membuat atau memperbarui artikel.
   - Validasi ketat di sisi klien menyesuaikan aturan backend (Minimal karakter untuk judul, konten, dan kategori).
   - Opsi tombol untuk menyimpan sebagai `Publish` atau `Draft`.
3. **Pratinjau Publik (Preview):**
   - Tab khusus yang hanya menampilkan daftar artikel dengan status *Published*.
   - Aksi *View* untuk melihat tampilan utuh suatu artikel.
4. **Halaman Baca Artikel (Article View):**
   - Halaman dinamis khusus untuk membaca artikel secara utuh (`/articles/[id]`).
   - Terdapat navigasi otomatis ke artikel *Published* sebelumnya atau selanjutnya (Next/Previous).
5. **Alur Penghapusan (Soft & Hard Delete):**
   - Menghapus artikel aktif akan memindahkannya ke tab *Trash* (Ubah status, *Soft Delete*).
   - Menghapus artikel di tab *Trash* akan memunculkan *Pop-up/Modal Confirmation* sebelum menghapus data dari database secara permanen (*Hard Delete*).
6. **Notifikasi Interaktif:**
   - Umpan balik aksi (Sukses, Gagal, Validasi) disampaikan menggunakan notifikasi *Toast* di pojok kanan bawah layar.

## Struktur Direktori

```text
frontend/
├── app/                      # Next.js App Router (Halaman Utama & Rute Dinamis)
│   ├── articles/[id]/        # Halaman Pratinjau Artikel (Article View)
│   ├── globals.css           # Variabel Tema & Konfigurasi Tailwind CSS
│   ├── layout.tsx            # Root Layout (Menyimpan Provider & Toaster)
│   └── page.tsx              # Halaman Dashboard Utama
├── components/               # Hierarki Komponen UI (Atomic Design)
│   ├── atoms/                # Elemen dasar (Button, IconButton, ScrollToTop)
│   ├── molecules/            # Gabungan elemen (Form, Table, Tabs, Pagination, PopUp)
│   ├── organisms/            # Blok fungsional besar (AllPosts, BlogForm, BlogPreview, ArticleView)
│   └── templates/            # Tata letak halaman (MainLayout, ArticleLayout)
├── lib/                      # Kumpulan Utils
│   ├── api.ts                # Wrapper pemanggilan fetch() ke Backend
│   └── types.ts              # Definisi interface TypeScript (Post, PostRequest, dsb)
```

## Persiapan & Instalasi

### 1. Kebutuhan Sistem

Pastikan Anda sudah menginstal Node.js versi terbaru (disarankan versi 18+).

### 2. Instal dependensi

```bash
cd frontend
npm install
# atau menggunakan package manager lain: yarn install / pnpm install
```

### 3. Konfigurasi Environment

Buat file .env.local di root direktori frontend dan tambahkan URL Backend API Anda:

```text
NEXT_PUBLIC_API_URL=http://localhost:8080
```

### 4.Jalankan Aplikasi

Mulai development server:

```bash
npm run dev
```

Buka http://localhost:3000 pada peramban (browser) Anda untuk melihat dashboard.
(Pastikan Server Backend Go Anda juga sedang berjalan di port 8080 agar data dapat dimuat).
