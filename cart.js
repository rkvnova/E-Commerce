// Product data
const products = [
    {
        id: 1,
        name: "Wireless Headphones",
        price: 89.99,
        image: "assets/images/product1.jpg"
    },
    {
        id: 2,
        name: "Smart Watch",
        price: 199.99,
        image: "assets/images/product2.jpg"
    },
    {
        id: 3,
        name: "Bluetooth Speaker",
        price: 59.99,
        image: "assets/images/product3.jpg"
    },
    {
        id: 4,
        name: "Laptop Backpack",
        price: 49.99,
        image: "assets/images/product4.jpg"
    },
    {
        id: 5,
        name: "Wireless Charger",
        price: 29.99,
        image: "assets/images/product5.jpg"
    },
    {
        id: 6,
        name: "Fitness Tracker",
        price: 79.99,
        image: "assets/images/product6.jpg"
    }
];

// DOM Elements
const productsGrid = document.querySelector('.products-grid');
const cartCountElements = document.querySelectorAll('.cart-count');
const mobileMenuBtn = document.querySelector('.mobile-menu-btn');
const navList = document.querySelector('.nav-list');

// Initialize cart
let cart = JSON.parse(localStorage.getItem('cart')) || [];

// Render products
function renderProducts() {
    if (productsGrid) {
        productsGrid.innerHTML = products.map(product => `
            <div class="product-card">
                <div class="product-image">
                    <img src="${product.image}" alt="${product.name}">
                </div>
                <div class="product-info">
                    <h3>${product.name}</h3>
                    <p class="product-price">$${product.price.toFixed(2)}</p>
                    <button class="btn btn-primary add-to-cart" data-id="${product.id}">Add to Cart</button>
                </div>
            </div>
        `).join('');

        // Add event listeners to "Add to Cart" buttons
        document.querySelectorAll('.add-to-cart').forEach(button => {
            button.addEventListener('click', addToCart);
        });
    }
}

// Add to cart function
function addToCart(e) {
    const productId = parseInt(e.target.getAttribute('data-id'));
    const product = products.find(p => p.id === productId);
    
    // Check if product already in cart
    const existingItem = cart.find(item => item.id === productId);
    
    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        cart.push({
            id: product.id,
            name: product.name,
            price: product.price,
            image: product.image,
            quantity: 1
        });
    }
    
    // Save to localStorage
    localStorage.setItem('cart', JSON.stringify(cart));
    
    // Update cart count
    updateCartCount();
    
    // Show added notification
    alert(`${product.name} has been added to your cart!`);
}

// Update cart count
function updateCartCount() {
    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
    
    cartCountElements.forEach(element => {
        element.textContent = totalItems;
    });
}

// Mobile menu toggle
if (mobileMenuBtn && navList) {
    mobileMenuBtn.addEventListener('click', () => {
        navList.classList.toggle('show');
    });
}

// Initialize
document.addEventListener('DOMContentLoaded', () => {
    renderProducts();
    updateCartCount();
});