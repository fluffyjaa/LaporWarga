
const express = require("express");
const router = express.Router();

const {
    register,
    login
} = require("../controllers/authController");

// Endpoint registrasi warga
router.post("/register", register);

// Endpoint login pengguna
router.post("/login", login);

module.exports = router;
