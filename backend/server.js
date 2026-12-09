const express = require("express");
const cors = require("cors");
require("dotenv").config();

const { testConnection } = require("./config/database");
const authRoutes = require("./routes/authRoutes");
const testRoutes = require("./routes/testRoutes");

const app = express();

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Routes autentikasi
app.use("/api/auth", authRoutes);
app.use("/api/test", testRoutes);

// Route utama untuk mengecek server
app.get("/", (req, res) => {
    res.json({
        success: true,
        message: "Server LaporWarga berhasil dijalankan!"
    });
});

// Port server
const PORT = process.env.PORT || 3000;

// Menjalankan server
app.listen(PORT, async () => {
    console.log(`Server LaporWarga berjalan di http://localhost:${PORT}`);

    await testConnection();
});
