// Gestion du panier
let cart = JSON.parse(localStorage.getItem('cart')) || [];
const cartItems = document.getElementById('cart-items');
const cartTotal = document.getElementById('cart-total');
const checkoutBtn = document.getElementById('checkout-btn');
const emptyCartMessage = document.getElementById('empty-cart-message');

// Afficher les articles du panier
function renderCart() {
    if (cart.length === 0) {
        cartItems.innerHTML = '';
        emptyCartMessage.style.display = 'block';
        cartTotal.textContent = '0,00 €';
        checkoutBtn.style.display = 'none';
        return;
    }
    
    emptyCartMessage.style.display = 'none';
    checkoutBtn.style.display = 'block';
    
    cartItems.innerHTML = cart.map((item, index) => `
        <div class="cart-item" data-id="${item.id}">
            <div class="cart-item-image">
                <img src="${item.image}" alt="${item.name}">
            </div>
            <div class="cart-item-details">
                <h4>${item.name}</h4>
                <p>${item.description || ''}</p>
                <div class="cart-item-price">
                    <span>${item.price.toFixed(2)} €</span>
                    <div class="quantity-selector">
                        <button onclick="updateQuantity(${index}, ${item.quantity - 1})">-</button>
                        <span>${item.quantity}</span>
                        <button onclick="updateQuantity(${index}, ${item.quantity + 1})">+</button>
                    </div>
                    <span class="item-total">${(item.price * item.quantity).toFixed(2)} €</span>
                </div>
            </div>
            <button class="remove-item" onclick="removeFromCart(${index})">
                <i class="fas fa-trash"></i>
            </button>
        </div>
    `).join('');
    
    updateTotal();
}

// Mettre à jour la quantité d'un article
function updateQuantity(index, newQuantity) {
    if (newQuantity < 1) {
        removeFromCart(index);
        return;
    }
    
    cart[index].quantity = newQuantity;
    saveCart();
    renderCart();
}

// Supprimer un article du panier
function removeFromCart(index) {
    cart.splice(index, 1);
    saveCart();
    renderCart();
    
    // Mettre à jour le compteur du panier dans le header
    updateHeaderCartCount();
}

// Mettre à jour le total du panier
function updateTotal() {
    const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    cartTotal.textContent = total.toFixed(2) + ' €';
}

// Sauvegarder le panier dans le stockage local
function saveCart() {
    localStorage.setItem('cart', JSON.stringify(cart));
    updateHeaderCartCount();
}

// Mettre à jour le compteur du panier dans le header
function updateHeaderCartCount() {
    const count = cart.reduce((sum, item) => sum + item.quantity, 0);
    const headerCartCount = document.querySelector('.header-cart-count');
    if (headerCartCount) {
        headerCartCount.textContent = count;
        headerCartCount.style.display = count > 0 ? 'flex' : 'none';
    }
}

// Passer à la caisse
function checkout() {
    // Rediriger vers la page de paiement
    window.location.href = '/checkout.html';
}

// Initialisation
document.addEventListener('DOMContentLoaded', () => {
    renderCart();
    
    // Gestion du bouton de paiement
    if (checkoutBtn) {
        checkoutBtn.addEventListener('click', checkout);
    }
    
    // Mettre à jour le compteur du panier dans le header
    updateHeaderCartCount();
});

// Exposer les fonctions au scope global
window.updateQuantity = updateQuantity;
window.removeFromCart = removeFromCart;
window.checkout = checkout;
