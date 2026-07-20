// js/firebase-init.js
// Firebase Compat SDK (CDN) এর জন্য কনফিগারেশন
// Firebase SDK ইতিমধ্যে HTML-এ script ট্যাগ দিয়ে লোড করা আছে

const firebaseConfig = {
  apiKey: "AIzaSyBw0tNRx1RPNZ2_D4a0S907e6mwtSYohL4",
  authDomain: "swd-store-9082c.firebaseapp.com",
  projectId: "swd-store-9082c",
  storageBucket: "swd-store-9082c.firebasestorage.app",
  messagingSenderId: "349722080221",
  appId: "1:349722080221:web:60c06848b30e507d45bc34"
};

// Firebase ইতিমধ্যে ইনিশিয়ালাইজ করা না থাকলে করুন
if (!firebase.apps.length) {
  firebase.initializeApp(firebaseConfig);
}

// auth ও db এক্সপোর্ট করুন (যাতে অন্যান্য ফাইল import করতে পারে)
export const auth = firebase.auth();
export const db = firebase.firestore();

// প্রয়োজনীয় ফাংশনগুলোও এক্সপোর্ট করুন (সুবিধার জন্য)
export const signInWithEmailAndPassword = firebase.auth().signInWithEmailAndPassword.bind(firebase.auth());
export const createUserWithEmailAndPassword = firebase.auth().createUserWithEmailAndPassword.bind(firebase.auth());
export const onAuthStateChanged = firebase.auth().onAuthStateChanged.bind(firebase.auth());
export const updateProfile = firebase.auth().currentUser?.updateProfile?.bind(firebase.auth().currentUser) || (() => {});
// বাকি ফাংশনগুলো প্রয়োজনমতো যোগ করা যেতে পারে