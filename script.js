// Cart System State
let cart = [];
const cartCountEl = document.getElementById('cart-count');
const cartModal = document.getElementById('cart-modal');
const cartItemsContainer = document.getElementById('cart-items');
const cartTotalEl = document.getElementById('cart-total');

// Open/Close Slider Drawer
function toggleCart() {
    cartModal.classList.toggle('active');
}

// Add Item to Cart Array
function addToCart(name, price) {
    // Check if item already exists
    const existingItem = cart.find(item => item.name === name);
    
    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        cart.push({ name, price, quantity: 1 });
    }
    
    updateCartUI();
}

// Render dynamic elements inside Cart
function updateCartUI() {
    // Update Total Counter Badges
    const totalItems = cart.reduce((acc, item) => acc + item.quantity, 0);
    cartCountEl.textContent = totalItems;

    // Clear Container
    cartItemsContainer.innerHTML = '';

    if (cart.length === 0) {
        cartItemsContainer.innerHTML = '<p class="empty-msg">Your cart is empty.</p>';
        cartTotalEl.textContent = '$0.00';
        return;
    }

    let totalPrice = 0;

    cart.forEach(item => {
        const itemTotal = item.price * item.quantity;
        totalPrice += itemTotal;

        const itemEl = document.createElement('div');
        itemEl.classList.add('cart-item');
        itemEl.innerHTML = `
            <div>
                <h4>${item.name}</h4>
                <small>${item.quantity} x $${item.price.toFixed(2)}</small>
            </div>
            <strong>$${itemTotal.toFixed(2)}</strong>
        `;
        cartItemsContainer.appendChild(itemEl);
    });

    cartTotalEl.textContent = `$${totalPrice.toFixed(2)}`;
}

// Checkout Trigger Alert
function checkout() {
    if (cart.length === 0) {
        alert("Your cart is empty! Add products before checking out.");
        return;
    }
    alert("🚀 Checkout simulation complete! Order processing logic would link here via a secure endpoint API payment portal.");
    cart = [];
    updateCartUI();
    toggleCart();
}