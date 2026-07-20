// js/firebase-init.js
import { initializeApp } from "https://www.gstatic.com/firebasejs/9.23.0/firebase-app-compat.js";
import { getAuth } from "https://www.gstatic.com/firebasejs/9.23.0/firebase-auth-compat.js";
import { getFirestore } from "https://www.gstatic.com/firebasejs/9.23.0/firebase-firestore-compat.js";

const firebaseConfig = {
  apiKey: "AIzaSyBw0tNRx1RPNZ2_D4a0S907e6mwtSYohL4",
  authDomain: "swd-store-9082c.firebaseapp.com",
  projectId: "swd-store-9082c",
  storageBucket: "swd-store-9082c.firebasestorage.app",
  messagingSenderId: "349722080221",
  appId: "1:349722080221:web:60c06848b30e507d45bc34"
};

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getFirestore(app);