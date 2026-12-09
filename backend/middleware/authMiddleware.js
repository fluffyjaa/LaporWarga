
const jwt = require("jsonwebtoken");

// Middleware untuk memverifikasi JWT
const verifyToken = (req, res, next) => {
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

        // Menyimpan identitas pengguna
        req.user = decoded;

        next();

    } catch (error) {
        return res.status(401).json({
            success: false,
            message: "Token tidak valid atau sudah kedaluwarsa."
        });
    }
};

module.exports = {
    verifyToken
};
