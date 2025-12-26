import { auth } from "./firebase.js";
import { signOut } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-auth.js";

document.getElementById("logoutBtn").onclick = async () => {
  await signOut(auth);
  location.href = "login.html";
};

const darkBtn = document.getElementById("toggleDark");
const darkStyle = document.getElementById("darkStyle");

darkBtn.onclick = () => {
  darkStyle.disabled = !darkStyle.disabled;
  localStorage.setItem("dark", !darkStyle.disabled);
};

if (localStorage.getItem("dark") === "true") {
  darkStyle.disabled = false;
}
