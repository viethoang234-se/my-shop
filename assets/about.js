// About page specific JavaScript
document.addEventListener('DOMContentLoaded', function() {
    setupEventListeners();
    animateStatistics();
});

function setupEventListeners() {
    // Giỏ hàng và wishlist events (giữ nguyên từ script.js)
    document.getElementById('cart-icon').addEventListener('click', function(e) {
        e.preventDefault();
        document.getElementById('cart-sidebar').classList.add('active');
        renderCartItems();
    });
    
    document.getElementById('close-cart').addEventListener('click', function() {
        document.getElementById('cart-sidebar').classList.remove('active');
    });
    
    document.getElementById('wishlist-icon').addEventListener('click', function(e) {
        e.preventDefault();
        document.getElementById('wishlist-sidebar').classList.add('active');
        renderWishlistItems();
    });
    
    document.getElementById('close-wishlist').addEventListener('click', function() {
        document.getElementById('wishlist-sidebar').classList.remove('active');
    });
    
    // Nhạc nền
    const playPauseBtn = document.getElementById('play-pause');
    playPauseBtn.addEventListener('click', function() {
        const icon = this.querySelector('i');
        if (icon.classList.contains('fa-play')) {
            icon.classList.remove('fa-play');
            icon.classList.add('fa-pause');
        } else {
            icon.classList.remove('fa-pause');
            icon.classList.add('fa-play');
        }
    });
}

// Animate statistics numbers
function animateStatistics() {
    const statNumbers = document.querySelectorAll('.stat-number');
    
    statNumbers.forEach(stat => {
        const target = parseInt(stat.getAttribute('data-target'));
        const duration = 2000; // 2 seconds
        const step = target / (duration / 16); // 60fps
        
        let current = 0;
        const timer = setInterval(() => {
            current += step;
            if (current >= target) {
                current = target;
                clearInterval(timer);
            }
            stat.textContent = Math.floor(current).toLocaleString();
        }, 16);
    });
}

// Giữ nguyên các hàm giỏ hàng từ script.js
let cart = [];
let wishlist = [];

function formatPrice(price) {
    return new Intl.NumberFormat('vi-VN', {
        style: 'currency',
        currency: 'VND'
    }).format(price);
}

function updateCartBadge() {
    const cartBadge = document.querySelector('#cart-icon .badge');
    const totalItems = cart.reduce((total, item) => total + item.quantity, 0);
    cartBadge.textContent = totalItems;
}

function updateWishlistBadge() {
    const wishlistBadge = document.querySelector('#wishlist-icon .badge');
    wishlistBadge.textContent = wishlist.length;
}

function renderCartItems() {
    const cartItems = document.querySelector('.cart-items');
    const cartTotalPrice = document.getElementById('cart-total-price');
    
    if (cart.length === 0) {
        cartItems.innerHTML = '<p>Giỏ hàng của bạn đang trống</p>';
        cartTotalPrice.textContent = '0đ';
        return;
    }
    
    // Implementation giống như trong script.js
}

function renderWishlistItems() {
    const wishlistItems = document.querySelector('.wishlist-items');
    
    if (wishlist.length === 0) {
        wishlistItems.innerHTML = '<p>Danh sách yêu thích của bạn đang trống</p>';
        return;
    }
    
    // Implementation giống như trong script.js
}