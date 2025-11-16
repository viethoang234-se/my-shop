// Dữ liệu sản phẩm mẫu
const products = [
    {
        id: 1,
        name: "Điện thoại Smartphone X",
        price: 8990000,
        image: "img/product1.jpg",
        description: "Điện thoại thông minh với camera độ phân giải cao, pin trâu và nhiều tính năng hiện đại."
    },
    {
        id: 2,
        name: "Laptop Ultrabook Pro",
        price: 21990000,
        image: "img/product2.jpg",
        description: "Laptop siêu mỏng nhẹ, hiệu năng mạnh mẽ, phù hợp cho công việc và giải trí."
    },
    {
        id: 3,
        name: "Tai nghe không dây",
        price: 1590000,
        image: "img/product3.jpg",
        description: "Tai nghe Bluetooth với chất âm tuyệt vời, thời lượng pin lên đến 20 giờ."
    },
    {
        id: 4,
        name: "Smartwatch Series 5",
        price: 4990000,
        image: "img/product4.jpg",
        description: "Đồng hồ thông minh với màn hình AMOLED, theo dõi sức khỏe và thể thao toàn diện."
    },
    {
        id: 5,
        name: "Máy ảnh Mirrorless",
        price: 15990000,
        image: "img/product5.jpg",
        description: "Máy ảnh không gương lật với cảm biến full-frame, quay video 4K chất lượng cao."
    },
    {
        id: 6,
        name: "Loa Bluetooth Mini",
        price: 890000,
        image: "img/product6.jpg",
        description: "Loa di động nhỏ gọn, âm thanh mạnh mẽ, chống nước IPX7, pin 12 giờ."
    },
    {
        id: 7,
        name: "Bàn phím cơ Gaming",
        price: 1290000,
        image: "img/product7.jpg",
        description: "Bàn phím cơ với đèn LED RGB, switch Blue, phản hồi nhanh cho game thủ."
    },
    {
        id: 8,
        name: "Chuột không dây",
        price: 590000,
        image: "img/product8.jpg",
        description: "Chuột không dây với độ nhạy cao, thiết kế ergonomic, pin sử dụng lâu dài."
    }
];

// Biến toàn cục
let cart = [];
let wishlist = [];
let currentView = 'grid'; // 'grid' hoặc 'slideshow'

// Khởi tạo ứng dụng
document.addEventListener('DOMContentLoaded', function() {
    renderProducts();
    setupEventListeners();
    startSlideshow();
});

// Hiển thị sản phẩm
function renderProducts() {
    const container = document.getElementById('products-container');
    container.innerHTML = '';
    
    products.forEach(product => {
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
    
    // Cập nhật số lượng trong giỏ hàng và wishlist
    updateCartBadge();
    updateWishlistBadge();
}

// Định dạng giá tiền
function formatPrice(price) {
    return new Intl.NumberFormat('vi-VN', {
        style: 'currency',
        currency: 'VND'
    }).format(price);
}

// Thiết lập các sự kiện
function setupEventListeners() {
    // Nút chuyển đổi chế độ xem
    document.getElementById('view-toggle').addEventListener('click', function(e) {
        e.preventDefault();
        toggleViewMode();
    });
    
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
            // Code để phát nhạc sẽ được thêm sau
        } else {
            icon.classList.remove('fa-pause');
            icon.classList.add('fa-play');
            // Code để tạm dừng nhạc sẽ được thêm sau
        }
    });
}

// Chuyển đổi chế độ xem
function toggleViewMode() {
    const toggleBtn = document.getElementById('view-toggle');
    const icon = toggleBtn.querySelector('i');
    const productsContainer = document.getElementById('products-container');
    
    if (currentView === 'grid') {
        currentView = 'slideshow';
        icon.classList.remove('fa-th');
        icon.classList.add('fa-list');
        productsContainer.classList.add('slideshow-view');
        // Thêm code để chuyển đổi sang chế độ slideshow
    } else {
        currentView = 'grid';
        icon.classList.remove('fa-list');
        icon.classList.add('fa-th');
        productsContainer.classList.remove('slideshow-view');
    }
}

// Thêm sản phẩm vào giỏ hàng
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

// Thêm/xóa sản phẩm khỏi wishlist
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

// Hiển thị chi tiết sản phẩm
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
    
    // Thêm sự kiện cho nút đóng modal
    document.querySelector('.close').addEventListener('click', function() {
        modal.style.display = 'none';
    });
}

// Hiển thị các sản phẩm trong giỏ hàng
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
    
    // Thêm sự kiện cho các nút trong giỏ hàng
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

// Hiển thị các sản phẩm trong wishlist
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
    
    // Thêm sự kiện cho các nút trong wishlist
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

// Cập nhật số lượng sản phẩm trong giỏ hàng
function updateCartQuantity(productId, change) {
    const item = cart.find(item => item.id === productId);
    if (item) {
        item.quantity += change;
        if (item.quantity < 1) item.quantity = 1;
        updateCartBadge();
        renderCartItems();
    }
}

// Đặt số lượng cụ thể cho sản phẩm trong giỏ hàng
function setCartQuantity(productId, quantity) {
    const item = cart.find(item => item.id === productId);
    if (item) {
        item.quantity = quantity;
        if (item.quantity < 1) item.quantity = 1;
        updateCartBadge();
        renderCartItems();
    }
}

// Xóa sản phẩm khỏi giỏ hàng
function removeFromCart(productId) {
    cart = cart.filter(item => item.id !== productId);
    updateCartBadge();
    renderCartItems();
    showNotification('Đã xóa sản phẩm khỏi giỏ hàng');
}

// Cập nhật badge giỏ hàng
function updateCartBadge() {
    const cartBadge = document.querySelector('#cart-icon .badge');
    const totalItems = cart.reduce((total, item) => total + item.quantity, 0);
    cartBadge.textContent = totalItems;
}

// Cập nhật badge wishlist
function updateWishlistBadge() {
    const wishlistBadge = document.querySelector('#wishlist-icon .badge');
    wishlistBadge.textContent = wishlist.length;
}

// Slideshow tự động
function startSlideshow() {
    let currentSlide = 0;
    const slides = document.querySelectorAll('.slide');
    const indicators = document.querySelectorAll('.indicator');
    
    function showSlide(index) {
        slides.forEach(slide => slide.classList.remove('active'));
        indicators.forEach(indicator => indicator.classList.remove('active'));
        
        slides[index].classList.add('active');
        indicators[index].classList.add('active');
        currentSlide = index;
    }
    
    function nextSlide() {
        let nextIndex = (currentSlide + 1) % slides.length;
        showSlide(nextIndex);
    }
    
    // Tự động chuyển slide mỗi 5 giây
    setInterval(nextSlide, 5000);
    
    // Sự kiện cho nút điều hướng
    document.querySelector('.next').addEventListener('click', nextSlide);
    
    document.querySelector('.prev').addEventListener('click', function() {
        let prevIndex = (currentSlide - 1 + slides.length) % slides.length;
        showSlide(prevIndex);
    });
    
    // Sự kiện cho indicators
    indicators.forEach((indicator, index) => {
        indicator.addEventListener('click', function() {
            showSlide(index);
        });
    });
}

// Audio Player Functionality
class AudioPlayer {
    constructor() {
        this.audio = document.getElementById('bg-music');
        this.playPauseBtn = document.getElementById('play-pause-btn');
        this.volumeBtn = document.getElementById('volume-btn');
        this.volumeSlider = document.getElementById('volume-slider');
        this.progressBar = document.getElementById('progress-bar');
        this.progress = document.getElementById('progress');
        this.audioTime = document.getElementById('audio-time');
        this.audioPlayer = document.getElementById('audio-player');
        
        this.isPlaying = false;
        this.isDragging = false;
        this.volume = 0.5;
        
        this.init();
    }
    
    init() {
        // Set initial volume
        this.audio.volume = this.volume;
        this.volumeSlider.value = this.volume * 100;
        
        // Event listeners
        this.playPauseBtn.addEventListener('click', () => this.togglePlay());
        this.volumeSlider.addEventListener('input', () => this.setVolume());
        this.progressBar.addEventListener('click', (e) => this.setProgress(e));
        this.progressBar.addEventListener('mousedown', () => this.startDragging());
        
        // Global events for dragging
        document.addEventListener('mousemove', (e) => this.dragProgress(e));
        document.addEventListener('mouseup', () => this.stopDragging());
        
        // Audio events
        this.audio.addEventListener('loadedmetadata', () => this.updateDuration());
        this.audio.addEventListener('timeupdate', () => this.updateProgress());
        this.audio.addEventListener('ended', () => this.onEnded());
        this.audio.addEventListener('canplay', () => this.onCanPlay());
        
        // Touch events for mobile
        this.progressBar.addEventListener('touchstart', () => this.startDragging());
        document.addEventListener('touchmove', (e) => this.dragProgress(e));
        document.addEventListener('touchend', () => this.stopDragging());
        
        // Auto-play with user interaction
        this.setupAutoplay();
    }
    
    setupAutoplay() {
        // Try to autoplay when user interacts with the page
        const playAudio = () => {
            if (!this.isPlaying) {
                this.audio.play().then(() => {
                    this.isPlaying = true;
                    this.updatePlayButton();
                    this.audioPlayer.classList.add('playing');
                }).catch(error => {
                    console.log('Autoplay prevented:', error);
                });
            }
            // Remove event listeners after first interaction
            document.removeEventListener('click', playAudio);
            document.removeEventListener('keydown', playAudio);
            document.removeEventListener('touchstart', playAudio);
        };
        
        document.addEventListener('click', playAudio);
        document.addEventListener('keydown', playAudio);
        document.addEventListener('touchstart', playAudio);
    }
    
    togglePlay() {
        if (this.isPlaying) {
            this.pause();
        } else {
            this.play();
        }
    }
    
    async play() {
        try {
            await this.audio.play();
            this.isPlaying = true;
            this.updatePlayButton();
            this.audioPlayer.classList.add('playing');
        } catch (error) {
            console.log('Play failed:', error);
            // Show play button to indicate need for user interaction
            this.showPlayButton();
        }
    }
    
    pause() {
        this.audio.pause();
        this.isPlaying = false;
        this.updatePlayButton();
        this.audioPlayer.classList.remove('playing');
    }
    
    updatePlayButton() {
        const icon = this.playPauseBtn.querySelector('i');
        if (this.isPlaying) {
            icon.className = 'fas fa-pause';
        } else {
            icon.className = 'fas fa-play';
        }
    }
    
    showPlayButton() {
        const icon = this.playPauseBtn.querySelector('i');
        icon.className = 'fas fa-play';
    }
    
    setVolume() {
        this.volume = this.volumeSlider.value / 100;
        this.audio.volume = this.volume;
        
        // Update volume icon
        const icon = this.volumeBtn.querySelector('i');
        if (this.volume === 0) {
            icon.className = 'fas fa-volume-mute';
        } else if (this.volume < 0.5) {
            icon.className = 'fas fa-volume-down';
        } else {
            icon.className = 'fas fa-volume-up';
        }
    }
    
    setProgress(e) {
        if (this.isDragging) return;
        
        const rect = this.progressBar.getBoundingClientRect();
        const percent = (e.clientX - rect.left) / rect.width;
        this.audio.currentTime = percent * this.audio.duration;
    }
    
    startDragging() {
        this.isDragging = true;
        this.audioPlayer.classList.add('dragging');
    }
    
    stopDragging() {
        if (this.isDragging) {
            this.isDragging = false;
            this.audioPlayer.classList.remove('dragging');
        }
    }
    
    dragProgress(e) {
        if (!this.isDragging) return;
        
        const clientX = e.type.includes('touch') ? e.touches[0].clientX : e.clientX;
        const rect = this.progressBar.getBoundingClientRect();
        let percent = (clientX - rect.left) / rect.width;
        percent = Math.max(0, Math.min(1, percent));
        
        this.progress.style.width = percent * 100 + '%';
        this.audio.currentTime = percent * this.audio.duration;
    }
    
    updateProgress() {
        if (this.isDragging) return;
        
        const currentTime = this.audio.currentTime;
        const duration = this.audio.duration;
        
        if (duration > 0) {
            const percent = (currentTime / duration) * 100;
            this.progress.style.width = percent + '%';
            
            // Update time display
            this.audioTime.textContent = 
                `${this.formatTime(currentTime)} / ${this.formatTime(duration)}`;
        }
    }
    
    updateDuration() {
        if (this.audio.duration) {
            this.audioTime.textContent = 
                `00:00 / ${this.formatTime(this.audio.duration)}`;
        }
    }
    
    formatTime(seconds) {
        const mins = Math.floor(seconds / 60);
        const secs = Math.floor(seconds % 60);
        return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
    }
    
    onEnded() {
        this.isPlaying = false;
        this.updatePlayButton();
        this.audioPlayer.classList.remove('playing');
    }
    
    onCanPlay() {
        console.log('Audio is ready to play');
        // You can add visualizer or other effects here
    }
}

// Initialize audio player when DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
    // Check if audio element exists on this page
    if (document.getElementById('bg-music')) {
        window.audioPlayer = new AudioPlayer();
    }
    
    // Add keyboard shortcuts
    document.addEventListener('keydown', function(e) {
        // Space bar to play/pause (when not focused on input elements)
        if (e.code === 'Space' && !e.target.matches('input, textarea, select')) {
            e.preventDefault();
            if (window.audioPlayer) {
                window.audioPlayer.togglePlay();
            }
        }
        
        // M key to mute/unmute
        if (e.code === 'KeyM' && !e.target.matches('input, textarea, select')) {
            e.preventDefault();
            if (window.audioPlayer) {
                const currentVolume = window.audioPlayer.volume;
                if (currentVolume > 0) {
                    window.audioPlayer.volume = 0;
                    window.audioPlayer.volumeSlider.value = 0;
                    window.audioPlayer.setVolume();
                } else {
                    window.audioPlayer.volume = 0.5;
                    window.audioPlayer.volumeSlider.value = 50;
                    window.audioPlayer.setVolume();
                }
            }
        }
    });
});

// Add visualizer effect (optional)
function createVisualizer() {
    const visualizer = document.createElement('div');
    visualizer.className = 'audio-visualizer';
    visualizer.id = 'audio-visualizer';
    
    // Create 20 bars for visualizer
    for (let i = 0; i < 20; i++) {
        const bar = document.createElement('div');
        bar.className = 'visualizer-bar';
        visualizer.appendChild(bar);
    }
    
    const audioPlayer = document.querySelector('.audio-player');
    audioPlayer.appendChild(visualizer);
    
    // Simple visualizer animation
    function animateVisualizer() {
        if (!window.audioPlayer || !window.audioPlayer.isPlaying) {
            requestAnimationFrame(animateVisualizer);
            return;
        }
        
        const bars = document.querySelectorAll('.visualizer-bar');
        bars.forEach((bar, index) => {
            const height = 5 + Math.random() * 15;
            bar.style.height = height + 'px';
        });
        
        requestAnimationFrame(animateVisualizer);
    }
    
    animateVisualizer();
}


// Hiển thị thông báo
function showNotification(message) {
    // Tạo phần tử thông báo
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
    
    // Hiển thị thông báo
    setTimeout(() => {
        notification.style.transform = 'translateX(0)';
        notification.style.opacity = '1';
    }, 100);
    
    // Ẩn thông báo sau 3 giây
    setTimeout(() => {
        notification.style.transform = 'translateX(100%)';
        notification.style.opacity = '0';
        setTimeout(() => {
            document.body.removeChild(notification);
        }, 300);
    }, 3000);
}