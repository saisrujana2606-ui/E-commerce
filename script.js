// Product Data
const products = [
    {
        id: 1,
        name: "Laptops",
        price: 24599.00,
        category: "Electronics",
        image: "https://cdn.thewirecutter.com/wp-content/media/2024/07/laptopstopicpage-2048px-3685-3x2-1.jpg?auto=webp&quality=75&crop=1:1,smart&width=1024"
    },
    {
        id: 2,
        name: "Braclet",
        price: 9989.00,
        category: "Jewelry",
        image: "https://www.vummidi.com/blog/wp-content/uploads/2023/06/Leaf-Bracelet-Stylish-Gold-Bracelet-Designs.jpg"
    },
    {
        id: 3,
        name: "Earrings",
        price: 4290.00,
        category: "jewelry",
        image: "https://m.media-amazon.com/images/I/81zr7r-wRCL.jpg"
    },
    {
        id: 4,
        name: "Electronic Bag",
        price: 1120.00,
        category: "Electronics",
        image: "https://5.imimg.com/data5/SELLER/Default/2023/2/ZN/ZJ/OS/157199468/ofixo-electronics-organizer-travel-cable-double-layer-large-storage-bag-for-electronic-accessories.jpg"
    },
    {
        id: 5,
        name: "Leather Crossbody Bag",
        price: 3245.00,
        category: "accessories",
        image: "https://images.unsplash.com/photo-1548036328-c9fa89d128fa?auto=format&fit=crop&q=80&w=800"
    },
    {
        id: 6,
        name: "Aviator Sunglasses",
        price: 1159.00,
        category: "accessories",
        image: "https://images.unsplash.com/photo-1511499767150-a48a237f0083?auto=format&fit=crop&q=80&w=1760"
    },
    {
        id: 7,
        name: "Chain",
        price: 8999.00,
        category: "jewelry",
        image: "https://5.imimg.com/data5/SELLER/Default/2021/12/WI/AY/EX/999893/new-product-500x500.jpeg"
    }
];

// State
let cart = [];
let currentFilter = 'all';

// DOM Elements
const productGrid = document.getElementById('product-grid');
const cartBtn = document.getElementById('cart-btn');
const closeCartBtn = document.getElementById('close-cart');
const cartOverlay = document.getElementById('cart-overlay');
const cartSidebar = document.getElementById('cart-sidebar');
const cartItemsContainer = document.getElementById('cart-items');
const cartTotalElement = document.getElementById('cart-total-price');
const cartCountElement = document.getElementById('cart-count');
const filterBtns = document.querySelectorAll('.filter-btn');

// Initialize
document.addEventListener('DOMContentLoaded', () => {
    renderProducts();
    setupEventListeners();
});

// Render Products
function renderProducts() {
    productGrid.innerHTML = '';

    // Filter logic
    const filteredProducts = currentFilter === 'all'
        ? products
        : products.filter(p => p.category === currentFilter);

    // Fade out effect could be added here, but direct render for efficiency
    filteredProducts.forEach(product => {
        const productCard = document.createElement('div');
        productCard.classList.add('product-card');
        productCard.innerHTML = `
            <div class="product-img-wrapper">
                <img src="${product.image}" alt="${product.name}">
            </div>
            <div class="product-info">
                <span class="product-category">${product.category}</span>
                <h3 class="product-title">${product.name}</h3>
                <div class="product-footer">
                    <span class="product-price">$${product.price.toFixed(2)}</span>
                    <button class="add-btn" onclick="addToCart(${product.id})" aria-label="Add to Cart">
                        <i class="ri-add-line"></i>
                    </button>
                </div>
            </div>
        `;
        productGrid.appendChild(productCard);
    });
}

// Event Listeners
function setupEventListeners() {
    // Cart Toggle
    cartBtn.addEventListener('click', openCart);
    closeCartBtn.addEventListener('click', closeCart);
    cartOverlay.addEventListener('click', closeCart);

    // Filters
    filterBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            // Remove active class from all
            filterBtns.forEach(b => b.classList.remove('active'));
            // Add active to clicked
            btn.classList.add('active');
            // Update filter
            currentFilter = btn.dataset.filter;
            renderProducts();
        });
    });
}

// Cart Functions
function openCart() {
    cartSidebar.classList.add('open');
    cartOverlay.classList.add('open');
    document.body.style.overflow = 'hidden'; // Prevent background scrolling
}

function closeCart() {
    cartSidebar.classList.remove('open');
    cartOverlay.classList.remove('open');
    document.body.style.overflow = '';
}

// Global scope for onclick access (simplest approach for vanilla JS)
window.addToCart = function (id) {
    const product = products.find(p => p.id === id);
    const existingItem = cart.find(item => item.id === id);

    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        cart.push({ ...product, quantity: 1 });
    }

    updateCartUI();
    openCart(); // Optional: open cart when added
};

window.removeFromCart = function (id) {
    cart = cart.filter(item => item.id !== id);
    updateCartUI();
};

window.updateQuantity = function (id, delta) {
    const item = cart.find(item => item.id === id);
    if (item) {
        item.quantity += delta;
        if (item.quantity <= 0) {
            removeFromCart(id);
        } else {
            updateCartUI();
        }
    }
};

function updateCartUI() {
    // Update Badge
    const totalCount = cart.reduce((sum, item) => sum + item.quantity, 0);
    cartCountElement.textContent = totalCount;

    // Update Items
    cartItemsContainer.innerHTML = '';
    let totalPrice = 0;

    if (cart.length === 0) {
        cartItemsContainer.innerHTML = '<div class="empty-cart-msg">Your cart is empty.</div>';
    } else {
        cart.forEach(item => {
            totalPrice += item.price * item.quantity;
            const cartItem = document.createElement('div');
            cartItem.classList.add('cart-item');
            cartItem.innerHTML = `
                <img src="${item.image}" alt="${item.name}" class="cart-item-img">
                <div class="cart-item-info">
                    <h4 class="cart-item-title">${item.name}</h4>
                    <p class="cart-item-price">$${item.price.toFixed(2)}</p>
                    <div style="display: flex; align-items: center; gap: 0.5rem; margin-top: 0.5rem;">
                         <button onclick="updateQuantity(${item.id}, -1)" style="background:none; border:1px solid #ddd; width:24px; height:24px; cursor:pointer;">-</button>
                         <span style="font-size: 0.9rem;">${item.quantity}</span>
                         <button onclick="updateQuantity(${item.id}, 1)" style="background:none; border:1px solid #ddd; width:24px; height:24px; cursor:pointer;">+</button>
                    </div>
                </div>
                <button class="cart-item-remove" onclick="removeFromCart(${item.id})">
                    <i class="ri-delete-bin-line"></i>
                </button>
            `;
            cartItemsContainer.appendChild(cartItem);
        });
    }

    // Update Total
    cartTotalElement.textContent = '$' + totalPrice.toFixed(2);
}
