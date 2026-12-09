
const { db } = require("../config/database");
const bcrypt = require("bcrypt");

const jwt = require("jsonwebtoken");

// REGISTER WARGA
exports.register = async (req, res) => {
    try {
        const {
            nama,
            jenis_kelamin,
            email,
            password,
            no_hp,
            alamat
        } = req.body;

        // Validasi input wajib
        if (
            !nama ||
            !jenis_kelamin ||
            !email ||
            !password
        ) {
            return res.status(400).json({
                success: false,
                message: "Nama, jenis kelamin, email, dan password wajib diisi."
            });
        }

        // Validasi jenis kelamin
        if (!["Laki-laki", "Perempuan"].includes(jenis_kelamin)) {
            return res.status(400).json({
                success: false,
                message: "Jenis kelamin tidak valid."
            });
        }

        // Validasi panjang password
        if (password.length < 8) {
            return res.status(400).json({
                success: false,
                message: "Password minimal 8 karakter."
            });
        }

        // Cek apakah email sudah terdaftar
        const [existingUsers] = await db.execute(
            "SELECT id_user FROM users WHERE email = ?",
            [email]
        );

        if (existingUsers.length > 0) {
            return res.status(409).json({
                success: false,
                message: "Email sudah terdaftar."
            });
        }

        // Hash password menggunakan bcrypt
        const hashedPassword = await bcrypt.hash(password, 10);

        // Simpan data warga ke database
        const [result] = await db.execute(
            `INSERT INTO users
            (nama, jenis_kelamin, email, password, no_hp, alamat, role)
            VALUES (?, ?, ?, ?, ?, ?, 'warga')`,
            [
                nama,
                jenis_kelamin,
                email,
                hashedPassword,
                no_hp || null,
                alamat || null
            ]
        );

        return res.status(201).json({
            success: true,
            message: "Registrasi warga berhasil!",
            data: {
                id_user: result.insertId,
                nama,
                jenis_kelamin,
                email,
                no_hp: no_hp || null,
                alamat: alamat || null,
                role: "warga"
            }
        });

    } catch (error) {
        console.error("Register error:", error);

        return res.status(500).json({
            success: false,
            message: "Terjadi kesalahan pada server."
        });
    }
};

// LOGIN PENGGUNA
exports.login = async (req, res) => {
    try {
        const { email, password } = req.body;

        // Validasi input
        if (!email || !password) {
            return res.status(400).json({
                success: false,
                message: "Email dan password wajib diisi."
            });
        }

        // Cari pengguna berdasarkan email
        const [users] = await db.execute(
            "SELECT * FROM users WHERE email = ?",
            [email]
        );

        if (users.length === 0) {
            return res.status(401).json({
                success: false,
                message: "Email atau password salah."
            });
        }

        const user = users[0];

        // Membandingkan password dengan hash bcrypt
        const passwordMatch = await bcrypt.compare(
            password,
            user.password
        );

        if (!passwordMatch) {
            return res.status(401).json({
                success: false,
                message: "Email atau password salah."
            });
        }

        // Membuat JWT Token
        const token = jwt.sign(
            {
                id_user: user.id_user,
                role: user.role
            },
            process.env.JWT_SECRET,
            {
                expiresIn: "1d"
            }
        );

        // Mengirim respons login
        return res.status(200).json({
            success: true,
            message: "Login berhasil!",
            token: token,
            data: {
                id_user: user.id_user,
                nama: user.nama,
                email: user.email,
                role: user.role
            }
        });

    } catch (error) {
        console.error("Login error:", error);

        return res.status(500).json({
            success: false,
            message: "Terjadi kesalahan pada server."
        });
    }
};
// MENGAMBIL PROFIL PENGGUNA YANG SEDANG LOGIN
exports.getProfile = async (req, res) => {
    try {
        // Mengambil ID pengguna dari token JWT
        const userId = req.user.id_user;

        // Mengambil data pengguna dari database
        const [users] = await db.execute(
            `SELECT
                id_user,
                nama,
                jenis_kelamin,
                email,
                no_hp,
                alamat,
                role,
                created_at
            FROM users
            WHERE id_user = ?`,
            [userId]
        );

        // Memeriksa apakah pengguna masih terdaftar
        if (users.length === 0) {
            return res.status(404).json({
                success: false,
                message: "Data pengguna tidak ditemukan."
            });
        }

        // Mengirim data profil
        return res.status(200).json({
            success: true,
            message: "Profil berhasil diambil.",
            data: users[0]
        });

    } catch (error) {
        console.error("Get profile error:", error);

        return res.status(500).json({
            success: false,
            message: "Terjadi kesalahan pada server."
        });
    }
};