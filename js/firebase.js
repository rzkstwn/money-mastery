import { initializeApp } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-app.js";
import { getAuth, GoogleAuthProvider } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-auth.js";
import { getFirestore } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-firestore.js";

const firebaseConfig = {
  apiKey: "AIzaSyBFhota63vYzU0iXE4Nt2yUpfr52PeFNfQ",
  authDomain: "money-manager-app-a4fa6.firebaseapp.com",
  projectId: "money-manager-app-a4fa6",
  storageBucket: "money-manager-app-a4fa6.appspot.com",
  messagingSenderId: "476802299934",
  appId: "1:476802299934:web:33356841432bfb7e15560f"
};

// Initialize Firebase
export const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const provider = new GoogleAuthProvider();
export const db = getFirestore(app);
