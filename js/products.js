// js/products.js
import { db } from './firebase-init.js';
import { cart, saveCart, currentUser } from './state.js';
import { showToast } from './utils.js';
import { collection, query, orderBy, onSnapshot } from "https://www.gstatic.com/firebasejs/9.23.0/firebase-firestore-compat.js";

let unsubProducts = null; // মেমোরি লিক এড়ানোর জন্য লিসেনার ট্র্যাক

// কার্ড থেকে অ্যাড টু কার্ট (গ্লোবালি কল করার জন্য)
window.addToCartFromCard = function(productId, productName, productPrice, productImage) {
    if (!currentUser) {
        showToast('Please sign in to add to cart.', 'error');
        // উইন্ডো লোকেশন চেইঞ্জ না করে অথ মডাল ওপেন করার চেষ্টা
        if (window.openAuthModal) window.openAuthModal();
        else window.location.href = 'auth.html';
        return;
    }

    const existing = cart.find(item => item.id === productId);
    if (existing) {
        existing.qty += 1;
    } else {
        cart.push({
            id: productId,
            name: productName,
            price: productPrice,
            image: productImage || '',
            qty: 1
        });
    }
    saveCart();
    showToast(`${productName} added to cart!`, 'success');
    
    // ন্যাভবার রি-রেন্ডার (কাউন্ট আপডেটের জন্য)
    if (window.renderNavbar) {
        window.renderNavbar();
    }
};

// প্রোডাক্ট লোড ও রেন্ডার ফাংশন
export function loadProducts(containerId = 'products-grid') {
    const grid = document.getElementById(containerId);
    if (!grid) return;

    // আগের লিসেনার থাকলে বন্ধ করা
    if (unsubProducts) {
        unsubProducts();
        unsubProducts = null;
    }

    // 1. স্কেলেটন লোডার দেখানো
    grid.innerHTML = `
        ${Array(8).fill(0).map(() => `
            <div class="glass-card rounded-2xl overflow-hidden">
                <div class="skeleton w-full h-48"></div>
                <div class="p-4 space-y-3">
                    <div class="skeleton h-6 w-3/4"></div>
                    <div class="skeleton h-4 w-full"></div>
                    <div class="skeleton h-4 w-2/3"></div>
                    <div class="flex justify-between mt-4">
                        <div class="skeleton h-8 w-20"></div>
                        <div class="skeleton h-10 w-28 rounded-full"></div>
                    </div>
                </div>
            </div>
        `).join('')}
    `;

    // 2. ফায়ারস্টোর রিয়েল-টাইম লিসেনার
    const q = query(collection(db, 'products'), orderBy('createdAt', 'desc'));
    unsubProducts = onSnapshot(q, (snapshot) => {
        if (snapshot.empty) {
            grid.innerHTML = `
                <div class="col-span-full text-center py-12 text-gray-400">
                    <i class="fas fa-box-open text-3xl"></i>
                    <p class="mt-2">No products available yet.</p>
                </div>`;
            return;
        }

        let html = '';
        snapshot.forEach((doc) => {
            const p = doc.data();
            const id = doc.id;

            // ইমেজ বা প্লেসহোল্ডার
            const imageHtml = p.image 
                ? `<img src="${p.image}" alt="${p.name}" class="product-image hover:opacity-95 transition" onerror="this.style.display='none'" />` 
                : `<div class="product-img-placeholder"><i class="fas fa-image"></i></div>`;

            html += `
                <div class="product-card">
                    <!-- প্রোডাক্ট ডিটেইল লিংক (পুরো উপরের অংশ ক্লিকযোগ্য) -->
                    <a href="product.html?id=${id}" class="block">
                        ${imageHtml}
                    </a>
                    <div class="product-body">
                        <a href="product.html?id=${id}" class="block hover:text-blue-600 transition">
                            <h4 class="font-bold text-gray-800 text-lg leading-tight">${p.name || 'Unnamed'}</h4>
                        </a>
                        <div class="flex items-center gap-2 mt-1">
                            <span class="text-xs bg-blue-50 text-blue-600 px-2 py-0.5 rounded-full">${p.category || 'General'}</span>
                        </div>
                        <p class="text-sm text-gray-500 mt-1 line-clamp-2">${p.description || 'No description.'}</p>
                        <div class="flex items-center justify-between mt-3">
                            <span class="product-price">$${(p.price || 0).toFixed(2)}</span>
                            <button onclick="window.addToCartFromCard('${id}', '${p.name.replace(/'/g, "\\'")}', ${p.price || 0}, '${p.image || ''}')" 
                                    class="btn-primary text-sm py-2 px-4">
                                <i class="fas fa-shopping-cart"></i> Add
                            </button>
                        </div>
                    </div>
                </div>
            `;
        });

        grid.innerHTML = html;

    }, (error) => {
        console.error('Products listener error:', error);
        grid.innerHTML = `
            <div class="col-span-full text-center py-12 text-red-500">
                <i class="fas fa-exclamation-circle text-3xl"></i>
                <p class="mt-2">Failed to load products. Please refresh.</p>
                <p class="text-sm text-gray-400">${error.message}</p>
            </div>`;
    });
}

// আনসাবস্ক্রাইব ফাংশন (প্রয়োজনে বন্ধ করার জন্য)
export function detachProductsListener() {
    if (unsubProducts) {
        unsubProducts();
        unsubProducts = null;
    }
}