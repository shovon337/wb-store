// js/state.js
import { auth, db } from './firebase-init.js';
import { onAuthStateChanged } from "https://www.gstatic.com/firebasejs/9.23.0/firebase-auth-compat.js";
import { doc, getDoc } from "https://www.gstatic.com/firebasejs/9.23.0/firebase-firestore-compat.js";

export let currentUser = null;
export let currentUserData = null;
export let isAdmin = false;

// কার্ট লোকাল স্টোরেজ থেকে লোড
export let cart = JSON.parse(localStorage.getItem('swd_cart')) || [];

// ইউজার স্টেট লিসেন (সব পেজে শেয়ার)
export function initAuthState(callback) {
  onAuthStateChanged(auth, async (user) => {
    if (user) {
      currentUser = user;
      try {
        const docSnap = await getDoc(doc(db, 'users', user.uid));
        currentUserData = docSnap.exists() ? docSnap.data() : { name: user.displayName || 'User', role: 'user' };
        isAdmin = currentUserData?.role === 'admin';
      } catch {
        currentUserData = { name: 'User', role: 'user' };
        isAdmin = false;
      }
    } else {
      currentUser = null;
      currentUserData = null;
      isAdmin = false;
    }
    if (callback) callback();
  });
}

// কার্ট সেভ ফাংশন
export function saveCart() {
  localStorage.setItem('swd_cart', JSON.stringify(cart));
}