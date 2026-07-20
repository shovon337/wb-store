// js/firebase-init.js
// Firebase Compat SDK (CDN) এর সাথে কাজ করার জন্য

const firebaseConfig = {
  apiKey: "AIzaSyBw0tNRx1RPNZ2_D4a0S907e6mwtSYohL4",
  authDomain: "swd-store-9082c.firebaseapp.com",
  projectId: "swd-store-9082c",
  storageBucket: "swd-store-9082c.firebasestorage.app",
  messagingSenderId: "349722080221",
  appId: "1:349722080221:web:60c06848b30e507d45bc34"
};

// Firebase ইতিমধ্যে ইনিশিয়ালাইজ না থাকলে করুন
if (!firebase.apps.length) {
  firebase.initializeApp(firebaseConfig);
}

// গ্লোবাল অবজেক্ট এক্সপোর্ট (ES Module-এর জন্য)
export const auth = firebase.auth();
export const db = firebase.firestore();

// প্রয়োজনীয় ফাংশনগুলোও export করে দিচ্ছি, যাতে অন্য ফাইলগুলো সরাসরি import করতে পারে
export const signInWithEmailAndPassword = firebase.auth().signInWithEmailAndPassword.bind(firebase.auth());
export const createUserWithEmailAndPassword = firebase.auth().createUserWithEmailAndPassword.bind(firebase.auth());
export const updateProfile = firebase.auth().currentUser?.updateProfile?.bind(firebase.auth().currentUser) || (() => {});
// (updateProfile পরে ব্যবহার করতে চাইলে আলাদাভাবে হ্যান্ডেল করতে হবে)