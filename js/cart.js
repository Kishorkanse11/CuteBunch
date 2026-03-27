/**
 * Cart Management System for CuteBunch
 */

// Initialize cart if not exists
function initCart() {
    if (!localStorage.getItem('cart')) {
        localStorage.setItem('cart', JSON.stringify([]));
    }
}

// Add item to cart
function addToCart(productId) {
    initCart();
    
    // Load product data
    fetch('products.json')
        .then(response => response.json())
        .then(products => {
            const product = products.find(p => p.id === productId);
            if (!product) {
                // Fallback if product not found
                const fallbackProduct = {
                    id: productId,
                    name: `Product ${productId}`,
                    price: 499,
                    category: 'plushies',
                    image: 'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80'
                };
                addToCartLocal(fallbackProduct);
                return;
            }
            
            addToCartLocal(product);
        })
        .catch(error => {
            console.log('Using fallback product data');
            // Fallback product
            const fallbackProduct = {
                id: productId,
                name: `Product ${productId}`,
                price: 499,
                category: 'plushies',
                image: 'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80'
            };
            addToCartLocal(fallbackProduct);
        });
}

// Add product to cart in localStorage
function addToCartLocal(product) {
    const cart = JSON.parse(localStorage.getItem('cart'));
    
    // Check if product already in cart
    const existingItem = cart.find(item => item.id === product.id);
    
    if (existingItem) {
        // Update quantity if needed
        existingItem.quantity = (existingItem.quantity || 1) + 1;
    } else {
        // Add new item
        cart.push({
            id: product.id,
            name: product.name,
            price: product.price,
            image: product.image,
            category: product.category,
            quantity: 1
        });
    }
    
    localStorage.setItem('cart', JSON.stringify(cart));
    updateCartCount();
    
    // Show notification
    showNotification(`${product.name} added to cart! 🛍️`);
}

// Remove item from cart
function removeFromCart(productId) {
    const cart = JSON.parse(localStorage.getItem('cart')) || [];
    const newCart = cart.filter(item => item.id !== productId);
    localStorage.setItem('cart', JSON.stringify(newCart));
    
    // Reload cart if on cart page
    if (window.location.pathname.includes('cart.html')) {
        window.location.reload();
    } else {
        updateCartCount();
    }
}

// Update cart count display
function updateCartCount() {
    const cart = JSON.parse(localStorage.getItem('cart')) || [];
    const cartCountElements = document.querySelectorAll('.cart-count');
    cartCountElements.forEach(el => {
        el.textContent = cart.length;
    });
}

// Show notification
function showNotification(message) {
    // Create notification element
    const notification = document.createElement('div');
    notification.className = 'notification';
    notification.innerHTML = `
        <i class="fas fa-check-circle"></i>
        <span>${message}</span>
    `;
    
    // Style
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background: #00b894;
        color: white;
        padding: 15px 20px;
        border-radius: 12px;
        box-shadow: 0 8px 25px rgba(0,0,0,0.15);
        z-index: 9999;
        display: flex;
        align-items: center;
        gap: 12px;
        font-weight: 600;
        animation: slideIn 0.3s ease;
    `;
    
    document.body.appendChild(notification);
    
    // Remove after 3 seconds
    setTimeout(() => {
        notification.style.animation = 'slideOut 0.3s ease';
        setTimeout(() => {
            if (notification.parentElement) {
                notification.remove();
            }
        }, 300);
    }, 3000);
}

// Clear cart after order
function clearCart() {
    localStorage.setItem('cart', JSON.stringify([]));
    updateCartCount();
}

// Initialize cart on page load
document.addEventListener('DOMContentLoaded', function() {
    initCart();
    updateCartCount();
});