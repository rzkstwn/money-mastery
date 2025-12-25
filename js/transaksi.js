import { addTransaction, getTransactions } from "./data.js";

const form = document.getElementById("form");
const list = document.getElementById("list");

async function render() {
  list.innerHTML = "";
   data.forEach(t => {
    const li = document.createElement("li");
    li.textContent = `${t.desc} | Rp ${t.amount}`;
    list.appendChild(li);
  });
}
render();

form.addEventListener("submit", async e => {
  e.preventDefault();
  await addTransaction({
    desc: desc.value,
    amount: +amount.value,
    type: type.value,
    date: new Date()
  });
  form.reset();
  render();
});
