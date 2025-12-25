import { db, auth } from "./firebase.js";
import {
  collection,
  addDoc,
  getDocs
} from "https://www.gstatic.com/firebasejs/10.7.1/firebase-firestore.js";

export async function addTransaction(data) {
  const uid = auth.currentUser.uid;
  await addDoc(collection(db, "users", uid, "transactions"), data);
}

export async function getTransactions() {
  const uid = auth.currentUser.uid;
  const snapshot = await getDocs(
    collection(db, "users", uid, "transactions")
  );
  return snapshot.docs.map(doc => doc.data());
}
