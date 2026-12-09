
const express = require("express");
const router = express.Router();


const { verifyToken } = require("../middleware/authMiddleware");
const { authorizeRole } = require("../middleware/roleMiddleware");

// Endpoint untuk semua pengguna yang sudah login
router.get("/profile", verifyToken, (req, res) => {
    res.json({
        success: true,
        message: "Autentikasi berhasil!",
        user: req.user
    });
});

// Endpoint khusus admin
router.get(
    "/admin",
    verifyToken,
    authorizeRole("admin"),
    (req, res) => {
        res.json({
            success: true,
            message: "Selamat datang di halaman admin!"
        });
    }
);

// Endpoint khusus warga
router.get(
    "/warga",
    verifyToken,
    authorizeRole("warga"),
    (req, res) => {
        res.json({
            success: true,
            message: "Selamat datang di halaman warga!"
        });
    }
);

// Endpoint khusus petugas
router.get(
    "/petugas",
    verifyToken,
    authorizeRole("petugas"),
    (req, res) => {
        res.json({
            success: true,
            message: "Selamat datang di halaman petugas!"
        });
    }
);

module.exports = router;
