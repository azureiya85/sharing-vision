# Sharing Vision - Backend Artikel

Backend Go untuk *use case* "Post Article": penyimpanan menggunakan MySQL, manajemen skema dengan migrasi, dan REST API untuk membuat, menampilkan daftar, membaca, mengubah, serta menghapus artikel.

## Stack Teknologi

- **Router:** [chi](https://github.com/go-chi/chi)
- **Akses DB:** [sqlx](https://github.com/jmoiron/sqlx) + [go-sql-driver/mysql](https://github.com/go-sql-driver/mysql)
- **Migrasi:** [golang-migrate](https://github.com/golang-migrate/migrate)
- **Validasi:** [go-playground/validator](https://github.com/go-playground/validator)
- **CORS:** [rs/cors](https://github.com/rs/cors)
- **Load Env:** [joho/godotenv](https://github.com/joho/godotenv)

## Struktur Proyek

```text
backend/
├── cmd/server/main.go         # entrypoint, pengaturan rute (routing)
├── internal/
│   ├── config/                # memuat variabel environment
│   ├── database/              # connection pool MySQL
│   ├── models/                # struct Post + request DTO + tag validasi
│   ├── repository/            # query SQL (create/list/get/update/delete)
│   ├── handlers/              # HTTP handler, response JSON, pesan validasi
│   └── middleware/            # CORS
├── migrations/                # file SQL untuk golang-migrate
├── postman/                   # koleksi Postman
├── .env.example
└── go.mod
```

## Persiapan

### 1. Instal dependensi

```bash
cd backend
go mod download
```

### 2. Buat database dan user

```sql
CREATE DATABASE article;
CREATE USER 'article_user'@'localhost' IDENTIFIED BY 'article_pass';
GRANT ALL PRIVILEGES ON article.* TO 'article_user'@'localhost';
FLUSH PRIVILEGES;
```

### 3. Konfigurasi environment

```bash
cp .env.example .env
```

Nilai default pada file ini sudah sesuai dengan SQL di atas (`article_user` / `article_pass` / `article` pada `127.0.0.1:3306`).

### 4. Jalankan migrasi

Instal CLI `migrate`:

```bash
go install -tags 'mysql' github.com/golang-migrate/migrate/v4/cmd/migrate@latest
```

Kemudian buat tabel posts:

```bash
migrate -path migrations -database "mysql://article_user:article_pass@tcp(127.0.0.1:3306)/article" up
```

Untuk roll-back: ubah `up` jadi `down`.

### 5. Jalankan server

```bash
go run ./cmd/server
```

Server dimulai pada `:8080` (konfigurasi via `APP_PORT`). Anda akan melihat:

```
connected to MySQL
server listening on :8080
```

## Endpoints

| # | Metode | URL | Deskripsi |
|---|--------|-----|-------------|
| 1 | POST | `/article/` | Membuat artikel baru |
| 2 | GET | `/article/{limit}/{offset}` | Menampilkan daftar artikel dengan paginasi |
| 3 | GET | `/article/{id}` | Menampilkan data satu artikel |
| 4 | PUT / PATCH / POST | `/article/{id}` | Meng-update sebuah artikel |
| 5 | DELETE | `/article/{id}` | Menghapus sebuah artikel |

### Aturan Validasi

| Field | Rule |
|---|---|
| `title` | wajib diisi, minimal 20 karakter |
| `content` | wajib diisi, minimal 200 karakter |
| `category` | wajib diisi, minimal 3 karakter |
| `status` | wajib diisi, antara `publish`, `draft`, `thrash` |

Jika validasi gagal, API akan mengembalikan status `422 Unprocessable Entity` beserta array errors yang mendeskripsikan setiap field yang tidak memenuhi syarat (bukan hanya kesalahan pertama yang ditemukan).

## Pengujian dengan Postman

Impor file `postman/Sharing-Vision-Article-API.postman_collection.json`. Koleksi ini menggunakan variabel `base_url` (secara bawaan diatur ke `http://localhost:8080`) dan mencakup satu 'request' untuk setiap endpoint di atas, dengan body JSON valid yang sudah terisi otomatis untuk proses create/update.
