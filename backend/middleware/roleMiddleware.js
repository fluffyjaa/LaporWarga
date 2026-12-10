
const authorizeRole = (...allowedRoles) => {
    return (req, res, next) => {
        // Memastikan pengguna sudah terautentikasi
        if (!req.user) {
            return res.status(401).json({
                success: false,
                message: "Silakan login terlebih dahulu."
            });
        }

        // Memeriksa apakah role pengguna diizinkan
        if (!allowedRoles.includes(req.user.role)) {
            return res.status(403).json({
                success: false,
                message: "Kamu tidak memiliki izin untuk mengakses fitur ini."
            });
        }

        next();
    };
};

module.exports = {
    authorizeRole
};

// MENGAMBIL DAFTAR PENGAJUAN PETUGAS
exports.getPendingPetugas = async (req, res) => {
    try {
        const [petugas] = await db.execute(
            `SELECT
                id_user,
                nama,
                jenis_kelamin,
                email,
                no_hp,
                alamat,
                role,
                status_akun,
                created_at
            FROM users
            WHERE role = 'petugas'
            AND status_akun = 'menunggu_verifikasi'
            ORDER BY created_at ASC`
        );

        return res.status(200).json({
            success: true,
            message: "Daftar pengajuan Petugas berhasil diambil.",
            total_pengajuan: petugas.length,
            data: petugas
        });

    } catch (error) {
        console.error("Get pending Petugas error:", error);

        return res.status(500).json({
            success: false,
            message: "Terjadi kesalahan pada server."
        });
    }
};
