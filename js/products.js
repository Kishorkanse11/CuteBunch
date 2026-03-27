/**
 * Products Management for CuteBunch
 */

// Embedded products data (fallback)
const embeddedProducts = [
    {
        "id": 1,
        "name": "Kawaii Cat Plush",
        "category": "plushies",
        "price": 499,
        "image": "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80",
        "description": "Super cute cat plush toy",
        "featured": true,
        "bestseller": true,
        "inStock": true
    },
    {
        "id": 2,
        "name": "Cute Bunny Plush",
        "category": "plushies",
        "price": 399,
        "image": "https://images.unsplash.com/photo-1596461404969-9ae70f2830c1?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80",
        "description": "Fluffy bunny plush toy",
        "featured": true,
        "bestseller": false,
        "inStock": true
    },
    {
        "id": 3,
        "name": "Hello Kitty Stationery Set",
        "category": "stationery",
        "price": 299,
        "image": "https://images.unsplash.com/photo-1544716278-e513176f20b5?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80",
        "description": "Cute pens, notebooks and stickers",
        "featured": false,
        "bestseller": true,
        "inStock": true
    },
    {
        "id": 4,
        "name": "Kawaii Keychain Set",
        "category": "accessories",
        "price": 199,
        "image": "https://images.unsplash.com/photo-1592925078518-2cda5c5d2c0b?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80",
        "description": "Set of 5 cute keychains",
        "featured": true,
        "bestseller": false,
        "inStock": true
    },
    {
        "id": 5,
        "name": "Cute Desk Organizer",
        "category": "home",
        "price": 599,
        "image": "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80",
        "description": "Organize your desk in style",
        "featured": false,
        "bestseller": true,
        "inStock": true
    }
];

let allProducts = [];

// Load products
async function loadProducts() {
    try {
        const response = await fetch('products.json');
        allProducts = await response.json();
    } catch (error) {
        console.log('Using embedded products data');
        allProducts = embeddedProducts;
    }
    
    displayProducts(allProducts);
    setupCategoryFilters();
}

// Display products
function displayProducts(products) {
    const container = document.getElementById('productsDisplay');
    if (!container) return;
    
    if (products.length === 0) {
        container.innerHTML = `
            <div class="no-products">
                <i class="fas fa-search"></i>
                <h3>No products found</h3>
                <p>Try different filters</p>
            </div>
        `;
        return;
    }
    
    let html = '';
    products.forEach(product => {
        html += `
            <div class="product-card">
                <div class="product-image">
                    <img src="${product.image}" alt="${product.name}">
                    ${product.bestseller ? '<span class="product-badge">Bestseller</span>' : ''}
                    ${product.featured ? '<span class="featured-badge">Featured</span>' : ''}
                </div>
                <div class="product-info">
                    <h3 class="product-name">${product.name}</h3>
                    <p class="product-category">${formatCategory(product.category)}</p>
                    <div class="product-price">
                        <span class="current-price">₹${product.price}</span>
                    </div>
                    <button class="btn-add-to-cart" onclick="addToCart(${product.id})">
                        <i class="fas fa-cart-plus"></i> Add to Cart
                    </button>
                </div>
            </div>
        `;
    });
    
    container.innerHTML = html;
}

// Setup category filters
function setupCategoryFilters() {
    const categories = [...new Set(allProducts.map(p => p.category))];
    const container = document.getElementById('categoryFilters');
    
    if (!container) return;
    
    let html = '';
    categories.forEach(category => {
        const count = allProducts.filter(p => p.category === category).length;
        html += `
            <div class="filter-option">
                <input type="checkbox" id="cat_${category}" value="${category}" 
                       onchange="filterProducts()">
                <label for="cat_${category}">${formatCategory(category)}</label>
                <span class="count">${count}</span>
            </div>
        `;
    });
    
    container.innerHTML = html;
}

// Filter products
function filterProducts() {
    const selectedCategories = [];
    const checkboxes = document.querySelectorAll('#categoryFilters input:checked');
    checkboxes.forEach(cb => selectedCategories.push(cb.value));
    
    let filtered = allProducts;
    
    // Filter by category
    if (selectedCategories.length > 0) {
        filtered = filtered.filter(p => selectedCategories.includes(p.category));
    }
    
    // Filter by price
    const maxPrice = document.getElementById('priceRange') ? 
        parseInt(document.getElementById('priceRange').value) : 5000;
    filtered = filtered.filter(p => p.price <= maxPrice);
    
    displayProducts(filtered);
}

// Format category name
function formatCategory(category) {
    return category.charAt(0).toUpperCase() + category.slice(1);
}

// Initialize products page
document.addEventListener('DOMContentLoaded', function() {
    if (window.location.pathname.includes('products.html')) {
        loadProducts();
        
        // Check for category in URL
        const urlParams = new URLSearchParams(window.location.search);
        const category = urlParams.get('category');
        if (category) {
            setTimeout(() => {
                const checkbox = document.getElementById(`cat_${category}`);
                if (checkbox) {
                    checkbox.checked = true;
                    filterProducts();
                }
            }, 500);
        }
    }
});