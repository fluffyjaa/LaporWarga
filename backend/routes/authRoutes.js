
const express = require("express");
const router = express.Router();

const {
    register,
    registerPetugas,
    login,
    getProfile,
    getPendingPetugas,
    approvePetugas,
    rejectPetugas
} = require("../controllers/authController");

const { verifyToken } = require("../middleware/authMiddleware");
const { authorizeRole } = require("../middleware/roleMiddleware");

// Endpoint registrasi warga
router.post("/register", register);

// Endpoint pengajuan akun Petugas
router.post("/register-petugas", registerPetugas);

// Endpoint login pengguna
router.post("/login", login);

// Endpoint mengambil profil pengguna
router.get("/profile", verifyToken, getProfile);

// Endpoint daftar pengajuan Petugas khusus Admin
router.get(
    "/petugas/pending",
    verifyToken,
    authorizeRole("admin"),
    getPendingPetugas
);

// Endpoint menyetujui pengajuan Petugas
router.put(
    "/petugas/:id/approve",
    verifyToken,
    authorizeRole("admin"),
    approvePetugas
);

// Endpoint menolak pengajuan Petugas
router.put(
    "/petugas/:id/reject",
    verifyToken,
    authorizeRole("admin"),
    rejectPetugas
);

module.exports = router;
