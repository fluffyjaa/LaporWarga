
const { db } = require("../config/database");
const bcrypt = require("bcrypt");
const readline = require("readline/promises");
const { stdin, stdout } = require("process");

const rl = readline.createInterface({ input: stdin, output: stdout });

async function createAdmin() {
    try {
        console.log("=== PEMBUATAN AKUN ADMIN RT ===");

        const nama = await rl.question("Nama Admin: ");
        const jenis_kelamin = await rl.question(
            "Jenis Kelamin (Laki-laki/Perempuan): "
        );
        const email = await rl.question("Email Admin: ");
        const password = await rl.question("Password Admin (min. 8 karakter): ");
        const no_hp = await rl.question("Nomor HP (boleh kosong): ");
        const alamat = await rl.question("Alamat (boleh kosong): ");

        if (!nama || !email || !password || !jenis_kelamin) {
            throw new Error("Data wajib tidak boleh kosong.");
        }

        if (!["Laki-laki", "Perempuan"].includes(jenis_kelamin)) {
            throw new Error("Jenis kelamin tidak valid.");
        }

        if (password.length < 8) {
            throw new Error("Password minimal 8 karakter.");
        }

        const [existingUsers] = await db.execute(
            "SELECT id_user FROM users WHERE email = ?",
            [email]
        );

        if (existingUsers.length > 0) {
            throw new Error("Email sudah terdaftar.");
        }

        const hashedPassword = await bcrypt.hash(password, 10);

        const [result] = await db.execute(
            `INSERT INTO users
            (nama, jenis_kelamin, email, password, no_hp, alamat, role, status_akun)
            VALUES (?, ?, ?, ?, ?, ?, 'admin', 'aktif')`,
            [
                nama,
                jenis_kelamin,
                email,
                hashedPassword,
                no_hp || null,
                alamat || null
            ]
        );

        console.log("\nAkun Admin berhasil dibuat!");
        console.log("ID Admin:", result.insertId);
        console.log("Nama:", nama);
        console.log("Email:", email);
        console.log("Role: admin");
        console.log("Status: aktif");

    } catch (error) {
        console.error("\nGagal membuat Admin:", error.message);
    } finally {
        rl.close();
        await db.end();
    }
}

createAdmin();
