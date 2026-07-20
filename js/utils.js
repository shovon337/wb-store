// js/utils.js
let toastEl = null;

export function showToast(msg, type = 'info', duration = 3500) {
    if (!toastEl) {
        toastEl = document.getElementById('toast');
        if (!toastEl) {
            // যদি টোস্ট এলিমেন্ট না থাকে, তাহলে কনসোলে দেখান
            console.log(`[Toast] ${type}: ${msg}`);
            return;
        }
    }
    toastEl.textContent = msg;
    toastEl.className = `toast ${type} show`;
    clearTimeout(toastEl._timer);
    toastEl._timer = setTimeout(() => toastEl.classList.remove('show'), duration);
}

// মডাল ফাংশন (সব পেজে ব্যবহারের জন্য)
export function openModal(id) {
    const el = document.getElementById(id);
    if (el) {
        el.classList.add('active');
        document.body.style.overflow = 'hidden';
    }
}

export function closeModal(id) {
    const el = document.getElementById(id);
    if (el) {
        el.classList.remove('active');
        document.body.style.overflow = '';
    }
}

export function copyPaymentAddress() {
    const addr = document.getElementById('payment-address');
    if (addr) {
        const text = addr.value;
        if (navigator.clipboard) {
            navigator.clipboard.writeText(text).then(() => {
                showToast('Copied!', 'success');
            }).catch(() => {
                addr.select();
                document.execCommand('copy');
                showToast('Copied!', 'success');
            });
        } else {
            addr.select();
            document.execCommand('copy');
            showToast('Copied!', 'success');
        }
    }
}