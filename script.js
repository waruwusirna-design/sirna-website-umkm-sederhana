function login() {
  const user = document.getElementById("user").value;
  const pass = document.getElementById("pass").value;

  if (user === "admin" && pass === "admin123") {
    // PINDAH KE HALAMAN PRODUK
    window.location.href = "detail.html";
  } else {
    alert("Username atau Password salah!");
  }
}
