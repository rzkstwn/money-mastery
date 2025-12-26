import { auth } from "./firebase.js";
import { createUserWithEmailAndPassword } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-auth.js";

const registerForm = document.getElementById("registerForm");

registerForm.addEventListener("submit", async (e) => {
  e.preventDefault();

  const email = document.getElementById("regEmail").value;
  const password = document.getElementById("regPassword").value;

  try {
    // Buat akun baru
    await createUserWithEmailAndPassword(auth, email, password);
    alert("Pendaftaran berhasil! Silahkan login.");
    window.location.href = "index.html"; // redirect ke login
  } catch (error) {
    alert("Gagal mendaftar: " + error.message);
    console.error(error);
  }
});
