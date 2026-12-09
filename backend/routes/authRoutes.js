
const express = require("express");
const router = express.Router();

const {
    register,
    login,
    getProfile
} = require("../controllers/authController");

const { verifyToken } = require("../middleware/authMiddleware");

// Endpoint registrasi warga
router.post("/register", register);

// Endpoint login pengguna
router.post("/login", login);

// Endpoint mengambil profil pengguna
router.get("/profile", verifyToken, getProfile);

module.exports = router;
