
const loginForm = document.getElementById("loginForm");

loginForm.addEventListener("submit", function(event) {
    event.preventDefault();

    const email = document.getElementById("email").value;
    const password = document.getElementById("password").value;

    alert("Form login berhasil diisi!\nEmail: " + email);

    // Login sungguhan akan dihubungkan ke backend nanti.
});
