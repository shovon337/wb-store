// js/state.js
import { auth, db, onAuthStateChanged } from './firebase-init.js';

export let currentUser = null;
export let currentUserData = null;
export let isAdmin = false;
export let cart = JSON.parse(localStorage.getItem('swd_cart')) || [];

export function initAuthState(callback) {
  onAuthStateChanged(async (user) => {
    if (user) {
      currentUser = user;
      try {
        const docSnap = await db.collection('users').doc(user.uid).get();
        currentUserData = docSnap.exists ? docSnap.data() : { name: user.displayName || 'User', role: 'user' };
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

export function saveCart() {
  localStorage.setItem('swd_cart', JSON.stringify(cart));
}