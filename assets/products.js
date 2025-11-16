// Dữ liệu sản phẩm mở rộng
const products = [
    {
        id: 1,
        name: "Điện thoại Smartphone X",
        price: 8990000,
        image: "img/product1.jpg",
        description: "Điện thoại thông minh với camera độ phân giải cao, pin trâu và nhiều tính năng hiện đại.",
        category: "electronics",
        featured: true
    },
    {
        id: 2,
        name: "Laptop Ultrabook Pro",
        price: 21990000,
        image: "img/product2.jpg",
        description: "Laptop siêu mỏng nhẹ, hiệu năng mạnh mẽ, phù hợp cho công việc và giải trí.",
        category: "electronics",
        featured: true
    },
    {
        id: 3,
        name: "Tai nghe không dây",
        price: 1590000,
        image: "img/product3.jpg",
        description: "Tai nghe Bluetooth với chất âm tuyệt vời, thời lượng pin lên đến 20 giờ.",
        category: "electronics",
        featured: false
    },
    {
        id: 4,
        name: "Smartwatch Series 5",
        price: 4990000,
        image: "img/product4.jpg",
        description: "Đồng hồ thông minh với màn hình AMOLED, theo dõi sức khỏe và thể thao toàn diện.",
        category: "electronics",
        featured: true
    },
    {
        id: 5,
        name: "Máy ảnh Mirrorless",
        price: 15990000,
        image: "img/product5.jpg",
        description: "Máy ảnh không gương lật với cảm biến full-frame, quay video 4K chất lượng cao.",
        category: "electronics",
        featured: false
    },
    {
        id: 6,
        name: "Loa Bluetooth Mini",
        price: 890000,
        image: "img/product6.jpg",
        description: "Loa di động nhỏ gọn, âm thanh mạnh mẽ, chống nước IPX7, pin 12 giờ.",
        category: "electronics",
        featured: false
    },
    {
        id: 7,
        name: "Bàn phím cơ Gaming",
        price: 1290000,
        image: "img/product7.jpg",
        description: "Bàn phím cơ với đèn LED RGB, switch Blue, phản hồi nhanh cho game thủ.",
        category: "electronics",
        featured: false
    },
    {
        id: 8,
        name: "Chuột không dây",
        price: 590000,
        image: "img/product8.jpg",
        description: "Chuột không dây với độ nhạy cao, thiết kế ergonomic, pin sử dụng lâu dài.",
        category: "electronics",
        featured: false
    },
    {
        id: 9,
        name: "Áo thun nam basic",
        price: 250000,
        image: "img/product9.jpg",
        description: "Áo thun cotton 100% thoáng mát, form regular fit, nhiều màu sắc.",
        category: "fashion",
        featured: false
    },
    {
        id: 10,
        name: "Giày thể thao nữ",
        price: 850000,
        image: "img/product10.jpg",
        description: "Giày thể thao êm ái, đế chống trượt, thiết kế thời trang và năng động.",
        category: "fashion",
        featured: true
    },
    {
        id: 11,
        name: "Máy xay sinh tố",
        price: 750000,
        image: "img/product11.jpg",
        description: "Máy xay đa năng, công suất mạnh mẽ, dễ dàng vệ sinh và sử dụng.",
        category: "home",
        featured: false
    },
    {
        id: 12,
        name: "Bóng đá chính hãng",
        price: 350000,
        image: "img/product12.jpg",
        description: "Bóng đá size 5, chất liệu PVC cao cấp, độ nảy tốt và bền bỉ.",
        category: "sports",
        featured: false
    }
];

// Biến toàn cục
let cart = [];
let wishlist = [];
let currentFilter = 'all';
let currentSort = 'default';

// Khởi tạo trang sản phẩm
document.addEventListener('DOMContentLoaded', function() {
    renderProducts();
    setupEventListeners();
    setupFilterButtons();
    setupSortSelect();
});

// Các hàm từ script.js (giữ nguyên)
function renderProducts() {
    const container = document.getElementById('products-container');
    container.innerHTML = '';
    
    let filteredProducts = products;
    
    // Lọc sản phẩm
    if (currentFilter !== 'all') {
        filteredProducts = products.filter(product => product.category === currentFilter);
    }
    
    // Sắp xếp sản phẩm
    filteredProducts = sortProducts(filteredProducts, currentSort);
    
    filteredProducts.forEach(product => {
        const productCard = document.createElement('div');
        productCard.className = 'product-card';
        productCard.innerHTML = `
            <div class="product-image">
                <img src="${product.image}" alt="${product.name}">
            </div>
            <div class="product-info">
                <h3 class="product-title">${product.name}</h3>
                <p class="product-price">${formatPrice(product.price)}</p>
                <div class="product-actions">
                    <button class="action-btn add-to-cart" data-id="${product.id}">
                        <i class="fas fa-shopping-cart"></i> Thêm vào giỏ
                    </button>
                    <button class="action-btn add-to-wishlist" data-id="${product.id}">
                        <i class="far fa-heart"></i>
                    </button>
                </div>
            </div>
        `;
        container.appendChild(productCard);
        
        // Thêm sự kiện click để xem chi tiết sản phẩm
        productCard.addEventListener('click', function(e) {
            if (!e.target.closest('.product-actions')) {
                showProductDetail(product.id);
            }
        });
    });
    
    updateCartBadge();
    updateWishlistBadge();
}

function sortProducts(products, sortType) {
    switch(sortType) {
        case 'price-asc':
            return [...products].sort((a, b) => a.price - b.price);
        case 'price-desc':
            return [...products].sort((a, b) => b.price - a.price);
        case 'name':
            return [...products].sort((a, b) => a.name.localeCompare(b.name));
        case 'newest':
            return [...products].reverse();
        default:
            return products;
    }
}

function setupFilterButtons() {
    const filterButtons = document.querySelectorAll('.filter-btn');
    
    filterButtons.forEach(button => {
        button.addEventListener('click', function() {
            // Xóa active class từ tất cả các nút
            filterButtons.forEach(btn => btn.classList.remove('active'));
            
            // Thêm active class cho nút được click
            this.classList.add('active');
            
            // Cập nhật bộ lọc hiện tại
            currentFilter = this.getAttribute('data-filter');
            
            // Hiển thị lại sản phẩm
            renderProducts();
        });
    });
}

function setupSortSelect() {
    const sortSelect = document.getElementById('sort-select');
    
    sortSelect.addEventListener('change', function() {
        currentSort = this.value;
        renderProducts();
    });
}

// Giữ nguyên các hàm từ script.js
function formatPrice(price) {
    return new Intl.NumberFormat('vi-VN', {
        style: 'currency',
        currency: 'VND'
    }).format(price);
}

function addToCart(productId) {
    const product = products.find(p => p.id === productId);
    const existingItem = cart.find(item => item.id === productId);
    
    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        cart.push({
            ...product,
            quantity: 1
        });
    }
    
    updateCartBadge();
    showNotification(`Đã thêm "${product.name}" vào giỏ hàng`);
}

function toggleWishlist(productId) {
    const product = products.find(p => p.id === productId);
    const existingIndex = wishlist.findIndex(item => item.id === productId);
    const wishlistBtn = document.querySelector(`.add-to-wishlist[data-id="${productId}"]`);
    const icon = wishlistBtn.querySelector('i');
    
    if (existingIndex !== -1) {
        wishlist.splice(existingIndex, 1);
        icon.classList.remove('fas', 'fa-heart');
        icon.classList.add('far', 'fa-heart');
        wishlistBtn.classList.remove('active');
        showNotification(`Đã xóa "${product.name}" khỏi danh sách yêu thích`);
    } else {
        wishlist.push(product);
        icon.classList.remove('far', 'fa-heart');
        icon.classList.add('fas', 'fa-heart');
        wishlistBtn.classList.add('active');
        showNotification(`Đã thêm "${product.name}" vào danh sách yêu thích`);
    }
    
    updateWishlistBadge();
}

function showProductDetail(productId) {
    const product = products.find(p => p.id === productId);
    const modal = document.getElementById('product-modal');
    const productDetail = document.getElementById('product-detail');
    
    productDetail.innerHTML = `
        <div class="product-detail-image">
            <img src="${product.image}" alt="${product.name}">
        </div>
        <div class="product-detail-info">
            <h2 class="product-detail-title">${product.name}</h2>
            <p class="product-detail-price">${formatPrice(product.price)}</p>
            <p class="product-detail-description">${product.description}</p>
            <div class="product-detail-actions">
                <button class="btn add-to-cart" data-id="${product.id}">
                    <i class="fas fa-shopping-cart"></i> Thêm vào giỏ
                </button>
                <button class="btn add-to-wishlist" data-id="${product.id}">
                    <i class="far fa-heart"></i> Yêu thích
                </button>
            </div>
        </div>
    `;
    
    modal.style.display = 'block';
    
    document.querySelector('.close').addEventListener('click', function() {
        modal.style.display = 'none';
    });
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

function showNotification(message) {
    const notification = document.createElement('div');
    notification.className = 'notification';
    notification.textContent = message;
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background-color: #4caf50;
        color: white;
        padding: 15px 20px;
        border-radius: 5px;
        box-shadow: 0 4px 15px rgba(0, 0, 0, 0.2);
        z-index: 1000;
        transition: transform 0.3s, opacity 0.3s;
        transform: translateX(100%);
        opacity: 0;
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
    }, 3000);
}

// Setup event listeners (giữ nguyên từ script.js)
function setupEventListeners() {
    // Nút mở/đóng giỏ hàng
    document.getElementById('cart-icon').addEventListener('click', function(e) {
        e.preventDefault();
        document.getElementById('cart-sidebar').classList.add('active');
        renderCartItems();
    });
    
    document.getElementById('close-cart').addEventListener('click', function() {
        document.getElementById('cart-sidebar').classList.remove('active');
    });
    
    // Nút mở/đóng wishlist
    document.getElementById('wishlist-icon').addEventListener('click', function(e) {
        e.preventDefault();
        document.getElementById('wishlist-sidebar').classList.add('active');
        renderWishlistItems();
    });
    
    document.getElementById('close-wishlist').addEventListener('click', function() {
        document.getElementById('wishlist-sidebar').classList.remove('active');
    });
    
    // Đóng modal khi click bên ngoài
    window.addEventListener('click', function(e) {
        const modal = document.getElementById('product-modal');
        if (e.target === modal) {
            modal.style.display = 'none';
        }
        
        const cartSidebar = document.getElementById('cart-sidebar');
        const wishlistSidebar = document.getElementById('wishlist-sidebar');
        
        if (!e.target.closest('.cart-sidebar') && !e.target.closest('#cart-icon')) {
            cartSidebar.classList.remove('active');
        }
        
        if (!e.target.closest('.wishlist-sidebar') && !e.target.closest('#wishlist-icon')) {
            wishlistSidebar.classList.remove('active');
        }
    });
    
    // Sự kiện cho nút thêm vào giỏ hàng
    document.addEventListener('click', function(e) {
        if (e.target.closest('.add-to-cart')) {
            const productId = parseInt(e.target.closest('.add-to-cart').getAttribute('data-id'));
            addToCart(productId);
        }
        
        if (e.target.closest('.add-to-wishlist')) {
            const productId = parseInt(e.target.closest('.add-to-wishlist').getAttribute('data-id'));
            toggleWishlist(productId);
        }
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

// Giỏ hàng functions (giữ nguyên)
function renderCartItems() {
    const cartItems = document.querySelector('.cart-items');
    const cartTotalPrice = document.getElementById('cart-total-price');
    
    if (cart.length === 0) {
        cartItems.innerHTML = '<p>Giỏ hàng của bạn đang trống</p>';
        cartTotalPrice.textContent = '0đ';
        return;
    }
    
    cartItems.innerHTML = '';
    let total = 0;
    
    cart.forEach(item => {
        const itemTotal = item.price * item.quantity;
        total += itemTotal;
        
        const cartItem = document.createElement('div');
        cartItem.className = 'cart-item';
        cartItem.innerHTML = `
            <div class="cart-item-image">
                <img src="${item.image}" alt="${item.name}">
            </div>
            <div class="cart-item-details">
                <h4 class="cart-item-title">${item.name}</h4>
                <p class="cart-item-price">${formatPrice(item.price)}</p>
                <div class="cart-item-quantity">
                    <button class="quantity-btn decrease-quantity" data-id="${item.id}">-</button>
                    <input type="text" class="quantity-input" value="${item.quantity}" data-id="${item.id}">
                    <button class="quantity-btn increase-quantity" data-id="${item.id}">+</button>
                    <button class="remove-item" data-id="${item.id}"><i class="fas fa-trash"></i></button>
                </div>
            </div>
        `;
        cartItems.appendChild(cartItem);
    });
    
    cartTotalPrice.textContent = formatPrice(total);
    
    document.querySelectorAll('.decrease-quantity').forEach(btn => {
        btn.addEventListener('click', function() {
            const productId = parseInt(this.getAttribute('data-id'));
            updateCartQuantity(productId, -1);
        });
    });
    
    document.querySelectorAll('.increase-quantity').forEach(btn => {
        btn.addEventListener('click', function() {
            const productId = parseInt(this.getAttribute('data-id'));
            updateCartQuantity(productId, 1);
        });
    });
    
    document.querySelectorAll('.remove-item').forEach(btn => {
        btn.addEventListener('click', function() {
            const productId = parseInt(this.getAttribute('data-id'));
            removeFromCart(productId);
        });
    });
    
    document.querySelectorAll('.quantity-input').forEach(input => {
        input.addEventListener('change', function() {
            const productId = parseInt(this.getAttribute('data-id'));
            const newQuantity = parseInt(this.value) || 1;
            setCartQuantity(productId, newQuantity);
        });
    });
}

function renderWishlistItems() {
    const wishlistItems = document.querySelector('.wishlist-items');
    
    if (wishlist.length === 0) {
        wishlistItems.innerHTML = '<p>Danh sách yêu thích của bạn đang trống</p>';
        return;
    }
    
    wishlistItems.innerHTML = '';
    
    wishlist.forEach(item => {
        const wishlistItem = document.createElement('div');
        wishlistItem.className = 'wishlist-item';
        wishlistItem.innerHTML = `
            <div class="wishlist-item-image">
                <img src="${item.image}" alt="${item.name}">
            </div>
            <div class="wishlist-item-details">
                <h4 class="wishlist-item-title">${item.name}</h4>
                <p class="wishlist-item-price">${formatPrice(item.price)}</p>
                <div class="wishlist-item-actions">
                    <button class="btn add-to-cart" data-id="${item.id}">Thêm vào giỏ</button>
                    <button class="remove-item" data-id="${item.id}"><i class="fas fa-trash"></i></button>
                </div>
            </div>
        `;
        wishlistItems.appendChild(wishlistItem);
    });
    
    document.querySelectorAll('.wishlist-item .add-to-cart').forEach(btn => {
        btn.addEventListener('click', function() {
            const productId = parseInt(this.getAttribute('data-id'));
            addToCart(productId);
        });
    });
    
    document.querySelectorAll('.wishlist-item .remove-item').forEach(btn => {
        btn.addEventListener('click', function() {
            const productId = parseInt(this.getAttribute('data-id'));
            toggleWishlist(productId);
            renderWishlistItems();
        });
    });
}

function updateCartQuantity(productId, change) {
    const item = cart.find(item => item.id === productId);
    if (item) {
        item.quantity += change;
        if (item.quantity < 1) item.quantity = 1;
        updateCartBadge();
        renderCartItems();
    }
}

function setCartQuantity(productId, quantity) {
    const item = cart.find(item => item.id === productId);
    if (item) {
        item.quantity = quantity;
        if (item.quantity < 1) item.quantity = 1;
        updateCartBadge();
        renderCartItems();
    }
}

function removeFromCart(productId) {
    cart = cart.filter(item => item.id !== productId);
    updateCartBadge();
    renderCartItems();
    showNotification('Đã xóa sản phẩm khỏi giỏ hàng');
}