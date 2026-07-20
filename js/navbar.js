// js/navbar.js
import { auth } from './firebase-init.js';
import { currentUser, currentUserData, isAdmin, cart } from './state.js';
import { showToast } from './utils.js';

// ড্রপডাউন টগল (গ্লোবালভাবে কল করার জন্য window-এ অ্যাটাচ করা)
window.toggleDropdown = function() {
    const content = document.getElementById('profile-dropdown-content');
    if (content) {
        content.classList.toggle('show');
    }
};

// লগআউট হ্যান্ডলার (গ্লোবালভাবে কল করার জন্য)
window.handleLogout = async function() {
    try {
        await auth.signOut();
        showToast('Logged out successfully.', 'info');
        window.location.href = 'index.html'; // হোমপেজে রিডাইরেক্ট
    } catch (err) {
        showToast('Error logging out: ' + err.message, 'error');
    }
};

// বাইরে ক্লিক করলে ড্রপডাউন বন্ধ করা
document.addEventListener('click', function(e) {
    const dropdown = document.querySelector('.profile-dropdown');
    if (dropdown && !dropdown.contains(e.target)) {
        const content = document.getElementById('profile-dropdown-content');
        if (content) content.classList.remove('show');
    }
});

// ন্যাভবার রেন্ডার ফাংশন (প্রতিটি পেজে কল করতে হবে)
export function renderNavbar() {
    const nav = document.getElementById('main-nav');
    if (!nav) return;

    // ইউজারের নামের প্রথম অক্ষর
    const name = currentUserData?.name || currentUser?.displayName || 'User';
    const initial = name.charAt(0).toUpperCase();
    const adminBadge = isAdmin ? '<span class="text-xs font-bold bg-amber-400/60 text-amber-800 px-2 py-0.5 rounded-full ml-1">Admin</span>' : '';

    // অথেনটিকেটেড সেকশন তৈরি
    let authSection = '';
    if (currentUser) {
        // কার্ট কাউন্ট বের করা
        const cartCount = cart.reduce((sum, i) => sum + i.qty, 0);

        authSection = `
            <div class="profile-dropdown">
                <button onclick="window.toggleDropdown()" class="flex items-center gap-2 bg-blue-50 hover:bg-blue-100 transition px-3 py-2 rounded-full">
                    <span class="w-8 h-8 rounded-full gradient-bg text-white flex items-center justify-center text-sm font-bold">${initial}</span>
                    <span class="text-sm font-medium text-gray-700 hidden sm:inline">${name}</span>
                    ${adminBadge}
                    <i class="fas fa-chevron-down text-xs text-gray-500"></i>
                </button>
                <div id="profile-dropdown-content" class="profile-dropdown-content">
                    <a href="profile.html"><i class="fas fa-user-cog"></i> Profile Settings</a>
                    <a href="orders.html"><i class="fas fa-box"></i> My Orders</a>
                    ${isAdmin ? `<a href="admin.html" style="color: var(--accent-start);"><i class="fas fa-shield-alt"></i> Admin Panel</a>` : ''}
                    <div class="dropdown-divider"></div>
                    <button onclick="window.handleLogout()"><i class="fas fa-sign-out-alt"></i> Log Out</button>
                </div>
            </div>
        `;
    } else {
        authSection = `<a href="auth.html" class="btn-primary text-sm py-2 px-5"><i class="fas fa-sign-in-alt"></i> Sign In</a>`;
    }

    // কার্ট কাউন্ট ব্যাজ
    const cartCount = cart.reduce((sum, i) => sum + i.qty, 0);
    const cartBadgeHtml = cartCount > 0 ? 
        `<span class="absolute -top-2 -right-3 bg-red-500 text-white text-[10px] font-bold w-5 h-5 rounded-full flex items-center justify-center border-2 border-white">${cartCount}</span>` 
        : '';

    // পুরো ন্যাভবার HTML
    nav.innerHTML = `
        <div class="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 flex items-center justify-between h-16 md:h-20">
            <!-- লোগো -->
            <a href="index.html" class="text-xl md:text-2xl font-bold tracking-tight text-gray-900 flex items-center gap-2">
                <i class="fas fa-store text-blue-500"></i>
                SWD<span class="gradient-text">Store</span>
            </a>

            <!-- ডেস্কটপ মেনু -->
            <div class="hidden md:flex items-center gap-6">
                <a href="index.html#products" class="nav-link text-sm">Products</a>
                <a href="index.html#about-store" class="nav-link text-sm">About</a>
                <span class="text-sm font-semibold text-blue-600 bg-blue-50 px-4 py-1.5 rounded-full border border-blue-100">
                    <i class="fas fa-store"></i> SWD Store
                </span>
                ${authSection}
                <!-- কার্ট আইকন -->
                <button onclick="window.toggleCartDrawer()" class="relative text-2xl text-gray-700 hover:text-blue-500 transition">
                    <i class="fas fa-shopping-bag"></i>
                    ${cartBadgeHtml}
                </button>
            </div>

            <!-- মোবাইল মেনু টগল -->
            <button id="menu-toggle" class="md:hidden text-2xl text-gray-700 focus:outline-none">
                <i class="fas fa-bars"></i>
            </button>
        </div>

        <!-- মোবাইল ড্রপডাউন মেনু (শুধু মোবাইলের জন্য) -->
        <div id="mobile-menu" class="md:hidden hidden bg-white/90 backdrop-blur-lg border-t border-gray-200 px-6 py-4 space-y-3">
            <a href="index.html#products" class="block nav-link text-base">Products</a>
            <a href="index.html#about-store" class="block nav-link text-base">About</a>
            ${currentUser ? `
                <a href="profile.html" class="block nav-link text-base"><i class="fas fa-user-cog"></i> Profile</a>
                <a href="orders.html" class="block nav-link text-base"><i class="fas fa-box"></i> Orders</a>
                ${isAdmin ? `<a href="admin.html" class="block nav-link text-base text-blue-500"><i class="fas fa-shield-alt"></i> Admin</a>` : ''}
                <button onclick="window.handleLogout()" class="btn-outline text-sm w-full mt-2 py-2">Log Out</button>
            ` : `
                <a href="auth.html" class="btn-primary text-sm w-full block text-center py-2">Sign In</a>
            `}
        </div>
    `;

    // মোবাইল মেনু টগল ইভেন্ট লিসেনার (পুনরায় অ্যাটাচ)
    const menuToggle = document.getElementById('menu-toggle');
    const mobileMenu = document.getElementById('mobile-menu');
    if (menuToggle && mobileMenu) {
        // আগের লিসেনার সরানোর জন্য ক্লোন রিপ্লেস (এড়িয়ে চলার উপায়)
        const newToggle = menuToggle.cloneNode(true);
        menuToggle.parentNode.replaceChild(newToggle, menuToggle);
        
        newToggle.addEventListener('click', function(e) {
            e.stopPropagation();
            mobileMenu.classList.toggle('hidden');
            const icon = this.querySelector('i');
            if (icon) icon.classList.toggle('fa-bars');
            if (icon) icon.classList.toggle('fa-times');
        });
    }
}