
# DOKUMENTASI API AUTENTIKASI LAPORWARGA

## 1. Informasi API

Base URL:
http://localhost:3000

Prefix:
`/api/auth`

API ini digunakan untuk mengelola autentikasi pengguna pada aplikasi LaporWarga.

## 2. Register Warga

**Endpoint:** `/api/auth/register`

**Method:** POST

**Authorization:** Tidak diperlukan.

### Request Body

```json
{
  "nama": "Nama Pengguna",
  "jenis_kelamin": "Perempuan",
  "email": "pengguna@example.com",
  "password": "password123",
  "no_hp": "081234567890",
  "alamat": "Alamat Pengguna"
}
```

### Response Berhasil

**Status:** 201 Created

```json
{
  "success": true,
  "message": "Registrasi warga berhasil!",
  "data": {
    "id_user": 1,
    "nama": "Nama Pengguna",
    "jenis_kelamin": "Perempuan",
    "email": "pengguna@example.com",
    "no_hp": "081234567890",
    "alamat": "Alamat Pengguna",
    "role": "warga"
  }
}
```

## 3. Login Pengguna

**Endpoint:** `/api/auth/login`

**Method:** POST

**Authorization:** Tidak diperlukan.

### Request Body

```json
{
  "email": "pengguna@example.com",
  "password": "password123"
}
```

### Response Berhasil

**Status:** 200 OK

```json
{
  "success": true,
  "message": "Login berhasil!",
  "token": "<JWT_TOKEN>",
  "data": {
    "id_user": 1,
    "nama": "Nama Pengguna",
    "email": "pengguna@example.com",
    "role": "warga"
  }
}
```

## 4. Profile Pengguna

**Endpoint:** `/api/auth/profile`

**Method:** GET

**Authorization:** Bearer Token wajib disertakan.

### Request Header

```text
Authorization: Bearer <JWT_TOKEN>
```

### Response Berhasil

**Status:** 200 OK

```json
{
  "success": true,
  "message": "Profil berhasil diambil.",
  "data": {
    "id_user": 1,
    "nama": "Nama Pengguna",
    "jenis_kelamin": "Perempuan",
    "email": "pengguna@example.com",
    "no_hp": "081234567890",
    "alamat": "Alamat Pengguna",
    "role": "warga",
    "created_at": "2026-12-09T05:25:56.000Z"
  }
}
```

## 5. Role Pengguna

Sistem LaporWarga memiliki tiga jenis role:

- warga
- admin
- petugas

Registrasi publik secara otomatis memberikan role `warga`.

## 6. HTTP Status Code

| Status | Keterangan |
|---|---|
| 200 | Request berhasil |
| 201 | Data berhasil dibuat |
| 400 | Input tidak valid |
| 401 | Token tidak ditemukan atau tidak valid |
| 403 | Tidak memiliki izin akses |
| 404 | Data pengguna tidak ditemukan |
| 409 | Email sudah terdaftar |
| 500 | Kesalahan server |

## 7. Alur Autentikasi

1. Pengguna melakukan registrasi.
2. Data pengguna disimpan ke database MySQL.
3. Password disimpan dalam bentuk hash menggunakan bcrypt.
4. Pengguna melakukan login.
5. Backend memverifikasi email dan password.
6. Backend menghasilkan JWT Token.
7. Frontend menggunakan token untuk mengakses endpoint yang dilindungi.
8. Backend memverifikasi token sebelum memberikan akses.

## 8. Panduan Integrasi Frontend

1. Kirim request login menggunakan email dan password.
2. Ambil JWT Token dari response login.
3. Simpan token untuk kebutuhan autentikasi.
4. Sertakan token pada header Authorization dengan format Bearer Token.
5. Gunakan data role untuk menentukan dashboard pengguna.

Catatan:
Base URL localhost hanya dapat diakses dari komputer yang menjalankan backend. Untuk akses dari komputer lain, gunakan alamat IP komputer server atau URL deployment.
