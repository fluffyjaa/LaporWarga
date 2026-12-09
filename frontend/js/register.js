
const registerForm = document.getElementById("registerForm");

registerForm.addEventListener("submit", function(event) {
    event.preventDefault();

    const nama = document.getElementById("nama").value;
    const email = document.getElementById("email").value;
    const password = document.getElementById("password").value;
    const jenisKelamin = document.getElementById("jenisKelamin").value;
    const noHp = document.getElementById("noHp").value;
    const alamat = document.getElementById("alamat").value;
    const role = document.getElementById("role").value;

    if (password.length < 8) {
        alert("Password minimal harus 8 karakter!");
        return;
    }

    alert(
        "Form pendaftaran berhasil diisi!\n\n" +
        "Nama: " + nama +
        "\nEmail: " + email +
        "\nJenis Kelamin: " + jenisKelamin +
        "\nNomor HP: " + noHp +
        "\nPeran: " + role +
        "\n\nPendaftaran akan dihubungkan ke database nanti."
    );
});
