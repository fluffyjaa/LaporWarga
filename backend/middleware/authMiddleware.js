
const jwt = require("jsonwebtoken");
const { db } = require("../config/database");

// Middleware untuk memverifikasi JWT
const verifyToken = async (req, res, next) => {
    try {
        const authHeader = req.headers.authorization;

        // Memeriksa token pada header
        if (!authHeader || !authHeader.startsWith("Bearer ")) {
            return res.status(401).json({
                success: false,
                message: "Akses ditolak. Token tidak ditemukan."
            });
        }

        const token = authHeader.split(" ")[1];

        // Memverifikasi token
        const decoded = jwt.verify(
            token,
            process.env.JWT_SECRET
        );

        // Memeriksa pengguna di database
        const [users] = await db.query(
            `SELECT id_user, role, status_akun
             FROM users
             WHERE id_user = ?`,
            [decoded.id_user]
        );

        // Memastikan pengguna masih terdaftar
        if (users.length === 0) {
            return res.status(401).json({
                success: false,
                message: "Akun pengguna tidak ditemukan."
            });
        }

        const user = users[0];

        // Memastikan akun masih aktif
        if (user.status_akun !== "aktif") {
            return res.status(403).json({
                success: false,
                message: "Akun kamu tidak aktif. Silakan hubungi Admin RT."
            });
        }

        // Menggunakan role terbaru dari database
        req.user = {
            id_user: user.id_user,
            role: user.role
        };

        next();

    } catch (error) {
        console.error("Auth Middleware Error:", error);

        return res.status(401).json({
            success: false,
            message: "Token tidak valid atau sudah kedaluwarsa."
        });
    }
};

module.exports = {
    verifyToken
};
