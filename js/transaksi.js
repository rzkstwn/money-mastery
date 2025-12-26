import { auth, db } from "./firebase.js";
import {
  collection,
  addDoc,
  onSnapshot
} from "https://www.gstatic.com/firebasejs/10.7.1/firebase-firestore.js";

const form = document.getElementById("formTransaksi");
const history = document.getElementById("history");

let totalIncome = 0;
let totalExpense = 0;

auth.onAuthStateChanged(user => {
  if (!user) return location.href = "login.html";

  const ref = collection(db, "users", user.uid, "transactions");

  onSnapshot(ref, snap => {
    history.innerHTML = "";
    totalIncome = 0;
    totalExpense = 0;

    snap.forEach(doc => {
      const d = doc.data();

      if (d.type === "income") totalIncome += d.amount;
      else totalExpense += d.amount;

      history.innerHTML += `
        <tr>
          <td>${new Date(d.date.seconds*1000).toLocaleDateString()}</td>
          <td>${d.desc}</td>
          <td>${d.type}</td>
          <td>Rp ${d.amount.toLocaleString()}</td>
        </tr>
      `;
    });

    document.getElementById("income").innerText = rupiah(totalIncome);
    document.getElementById("expense").innerText = rupiah(totalExpense);
    document.getElementById("saldo").innerText = rupiah(totalIncome - totalExpense);

    window.updateChart(totalIncome, totalExpense);
  });

  form.addEventListener("submit", async e => {
    e.preventDefault();

    await addDoc(ref, {
      type: type.value,
      desc: desc.value,
      amount: Number(amount.value),
      date: new Date()
    });

    form.reset();
  });
});

function rupiah(num) {
  return "Rp " + num.toLocaleString("id-ID");
}
