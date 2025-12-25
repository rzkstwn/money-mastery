auth.onAuthStateChanged(user => {
  if (!user) location.href = "index.html";
  loadData(user.uid);
});

function addTransaction() {
  const user = auth.currentUser;
  db.collection("users").doc(user.uid)
    .collection("transactions")
    .add({
      type: type.value,
      desc: desc.value,
      amount: Number(amount.value),
      date: new Date()
    }).then(() => location.reload());
}

function loadData(uid) {
  let inTotal = 0, outTotal = 0;
  db.collection("users").doc(uid)
    .collection("transactions")
    .orderBy("date", "desc")
    .get().then(snap => {
      snap.forEach(doc => {
        const d = doc.data();
        if (d.type === "in") inTotal += d.amount;
        else outTotal += d.amount;

        list.innerHTML += `
          <tr>
            <td>${d.date.toDate().toLocaleDateString()}</td>
            <td>${d.desc}</td>
            <td>${d.type}</td>
            <td>Rp ${d.amount}</td>
          </tr>`;
      });
      saldo.innerText = "Rp " + inTotal;
      keluar.innerText = "Rp " + outTotal;
      sisa.innerText = "Rp " + (inTotal - outTotal);
    });
}

function logout() {
  auth.signOut().then(() => location.href = "index.html");
}
