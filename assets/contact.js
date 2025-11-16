// Contact page specific JavaScript
document.addEventListener('DOMContentLoaded', function() {
    setupEventListeners();
    setupContactForm();
});

function setupEventListeners() {
    // Giỏ hàng và wishlist events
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

function setupContactForm() {
    const contactForm = document.getElementById('contact-form');
    
    contactForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        // Lấy dữ liệu từ form
        const formData = new FormData(contactForm);
        const data = {
            name: formData.get('name'),
            email: formData.get('email'),
            phone: formData.get('phone'),
            subject: formData.get('subject'),
            message: formData.get('message')
        };
        
        // Kiểm tra dữ liệu
        if (!data.name || !data.email || !data.subject || !data.message) {
            showNotification('Vui lòng điền đầy đủ các trường bắt buộc', 'error');
            return;
        }
        
        // Giả lập gửi form thành công
        showNotification('Cảm ơn bạn! Tin nhắn của bạn đã được gửi thành công. Chúng tôi sẽ phản hồi trong thời gian sớm nhất.', 'success');
        contactForm.reset();
    });
}

function showNotification(message, type = 'success') {
    const notification = document.createElement('div');
    notification.className = 'notification';
    notification.textContent = message;
    
    const backgroundColor = type === 'success' ? '#4caf50' : '#f44336';
    
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background-color: ${backgroundColor};
        color: white;
        padding: 15px 20px;
        border-radius: 5px;
        box-shadow: 0 4px 15px rgba(0, 0, 0, 0.2);
        z-index: 1000;
        transition: transform 0.3s, opacity 0.3s;
        transform: translateX(100%);
        opacity: 0;
        max-width: 400px;
    `;
    
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.style.transform = 'translateX(0)';
        notification.style.opacity = '1';
    }, 100);
    
    setTimeout(() => {
        notification.style.transform = 'translateX(100%)';
        notification.style.opacity = '0';
        setTimeout(() => {
            document.body.removeChild(notification);
        }, 300);
    }, 5000);
}

// Giữ nguyên các hàm giỏ hàng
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