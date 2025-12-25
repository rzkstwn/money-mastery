function login() {
  auth.signInWithEmailAndPassword(
    email.value, password.value
  ).then(() => location.href = "dashboard.html");
}

function register() {
  auth.createUserWithEmailAndPassword(
    email.value, password.value
  ).then(() => location.href = "dashboard.html");
}

function loginGoogle() {
  const provider = new firebase.auth.GoogleAuthProvider();
  auth.signInWithPopup(provider)
    .then(() => location.href = "dashboard.html");
}
function login() {
  const email = document.getElementById("email").value;
  const password = document.getElementById("password").value;

  auth.signInWithEmailAndPassword(email, password)
    .then(() => {
      alert("Login berhasil");
      window.location.href = "dashboard.html";
    })
    .catch(err => alert(err.message));
}

function register() {
  const email = document.getElementById("email").value;
  const password = document.getElementById("password").value;

  auth.createUserWithEmailAndPassword(email, password)
    .then(() => alert("Register berhasil"))
    .catch(err => alert(err.message));
}

function loginGoogle() {
  const provider = new firebase.auth.GoogleAuthProvider();
  auth.signInWithPopup(provider)
    .then(() => window.location.href = "dashboard.html")
    .catch(err => alert(err.message));
}
