// Configuration du panier
let cart = JSON.parse(localStorage.getItem('cart')) || [];
let products = [];

// Éléments du DOM
const cartCount = document.querySelector('.cart-count');
const cartOverlay = document.querySelector('.cart-overlay');
const cartContent = document.querySelector('.cart-content');
const totalAmount = document.querySelector('.total-amount');
const searchInput = document.getElementById('search-input');
const searchResults = document.getElementById('search-results');

// Charger les produits depuis le fichier JSON
async function loadProducts() {
    try {
        const response = await fetch('products.json');
        products = await response.json();
        displayProducts(products);
        updateCartCount();
    } catch (error) {
        console.error('Erreur lors du chargement des produits:', error);
    }
}

// Afficher les produits
function displayProducts(productsToShow) {
    const productGrid = document.getElementById('product-grid');
    if (!productGrid) return;
    
    function formatPrice(price) {
        const priceInFCFA = Math.round(price * 655);
        return new Intl.NumberFormat('fr-FR', {
            style: 'currency',
            currency: 'XOF',
            minimumFractionDigits: 0,
            maximumFractionDigits: 0
        }).format(priceInFCFA);
    }

    productGrid.innerHTML = productsToShow.map(product => `
        <div class="product-card" data-id="${product.id}">
            <img src="${product.image}" alt="${product.name}" class="product-image">
            <div class="product-info">
                <h3>${product.name}</h3>
                <p class="product-price">${formatPrice(product.price)}</p>
                <button class="add-to-cart" data-id="${product.id}">
                    <i class="fas fa-cart-plus"></i> Ajouter au panier
                </button>
            </div>
        </div>
    `).join('');

    // Ajouter les écouteurs d'événements aux boutons
    document.querySelectorAll('.add-to-cart').forEach(button => {
        button.addEventListener('click', (e) => {
            const productId = parseInt(e.target.closest('button').dataset.id);
            addToCart(productId);
        });
    });
}

// Ajouter un produit au panier
function addToCart(productId) {
    const product = products.find(p => p.id === productId);
    if (!product) return;

    const existingItem = cart.find(item => item.id === productId);
    if (existingItem) {
        existingItem.quantity = (existingItem.quantity || 1) + 1;
    } else {
        cart.push({ ...product, quantity: 1 });
    }

    updateCart();
    showNotification('Produit ajouté au panier !');
}

// Mettre à jour le panier
function updateCart() {
    // Sauvegarder le panier dans le localStorage
    localStorage.setItem('cart', JSON.stringify(cart));
    
    // Mettre à jour le compteur du panier
    updateCartCount();
    
    // Mettre à jour l'affichage du panier
    if (cartContent) {
        if (cart.length === 0) {
            cartContent.innerHTML = '<p class="empty-cart">Votre panier est vide</p>';
        } else {
            function formatPrice(price) {
                const priceInFCFA = Math.round(price * 655);
                return new Intl.NumberFormat('fr-FR', {
                    style: 'currency',
                    currency: 'XOF',
                    minimumFractionDigits: 0,
                    maximumFractionDigits: 0
                }).format(priceInFCFA);
            }

            cartContent.innerHTML = cart.map(item => `
                <div class="cart-item">
                    <img src="${item.image}" alt="${item.name}" class="cart-item-image">
                    <div class="cart-item-details">
                        <h4>${item.name}</h4>
                        <div class="cart-item-controls">
                            <button class="quantity-btn" data-id="${item.id}" data-action="decrease">-</button>
                            <span class="quantity">${item.quantity}</span>
                            <button class="quantity-btn" data-id="${item.id}" data-action="increase">+</button>
                        </div>
                        <p class="cart-item-price">${formatPrice(item.price * item.quantity)}</p>
                    </div>
                    <button class="remove-item" data-id="${item.id}">&times;</button>
                </div>
            `).join('');
        }
    }

    // Mettre à jour le total
    updateTotal();
}

// Mettre à jour le total du panier
function updateTotal() {
    if (!totalAmount) return;
    function formatPrice(price) {
        const priceInFCFA = Math.round(price * 655);
        return new Intl.NumberFormat('fr-FR', {
            style: 'currency',
            currency: 'XOF',
            minimumFractionDigits: 0,
            maximumFractionDigits: 0
        }).format(priceInFCFA);
    }

    const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    totalAmount.textContent = formatPrice(total);
}

// Mettre à jour le compteur du panier
function updateCartCount() {
    if (!cartCount) return;
    const totalItems = cart.reduce((sum, item) => sum + (item.quantity || 1), 0);
    cartCount.textContent = totalItems;
    cartCount.style.display = totalItems > 0 ? 'flex' : 'none';
}

// Gérer la recherche de produits
function setupSearch() {
    if (!searchInput || !searchResults) return;

    searchInput.addEventListener('input', (e) => {
        const query = e.target.value.trim().toLowerCase();
        
        if (query.length < 2) {
            searchResults.style.display = 'none';
            return;
        }

        const results = products.filter(product => 
            product.name.toLowerCase().includes(query) ||
            (product.description && product.description.toLowerCase().includes(query))
        ).slice(0, 5);

        if (results.length > 0) {
            searchResults.innerHTML = results.map(product => `
                <div class="search-result-item" data-id="${product.id}">
                    <img src="${product.image}" alt="${product.name}">
                    <div>
                        <h4>${product.name}</h4>
                        <p>${product.price.toFixed(2)} €</p>
                    </div>
                </div>
            `).join('');
            searchResults.style.display = 'block';
        } else {
            searchResults.innerHTML = '<div class="no-results">Aucun résultat trouvé</div>';
            searchResults.style.display = 'block';
        }
    });

    // Fermer les résultats quand on clique ailleurs
    document.addEventListener('click', (e) => {
        if (e.target !== searchInput) {
            searchResults.style.display = 'none';
        }
    });
}

// Afficher une notification
function showNotification(message, type = 'success') {
    const notification = document.createElement('div');
    notification.className = `notification ${type}`;
    notification.textContent = message;
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.classList.add('show');
        setTimeout(() => {
            notification.classList.remove('show');
            setTimeout(() => {
                notification.remove();
            }, 300);
        }, 3000);
    }, 100);
}

// Initialisation
document.addEventListener('DOMContentLoaded', () => {
    loadProducts();
    updateCart();
    setupSearch();
    
    // Délégation d'événements pour le panier
    document.addEventListener('click', (e) => {
        // Gérer l'ouverture/fermeture du panier
        if (e.target.closest('.cart-icon')) {
            cartOverlay.classList.add('active');
            document.body.style.overflow = 'hidden';
        }
        
        if (e.target.closest('.close-cart') || e.target === cartOverlay) {
            cartOverlay.classList.remove('active');
            document.body.style.overflow = '';
        }
        
        // Gérer la suppression d'un article
        if (e.target.closest('.remove-item')) {
            const productId = parseInt(e.target.closest('.remove-item').dataset.id);
            cart = cart.filter(item => item.id !== productId);
            updateCart();
            showNotification('Produit retiré du panier', 'error');
        }
        
        // Gérer la modification de la quantité
        if (e.target.closest('.quantity-btn')) {
            const button = e.target.closest('.quantity-btn');
            const productId = parseInt(button.dataset.id);
            const action = button.dataset.action;
            const item = cart.find(item => item.id === productId);
            
            if (item) {
                if (action === 'increase') {
                    item.quantity = (item.quantity || 1) + 1;
                } else if (action === 'decrease' && item.quantity > 1) {
                    item.quantity -= 1;
                }
                updateCart();
            }
        }
        
        // Gérer la sélection d'un résultat de recherche
        if (e.target.closest('.search-result-item')) {
            const productId = parseInt(e.target.closest('.search-result-item').dataset.id);
            // Rediriger vers la page du produit
            window.location.href = `product-detail.html?id=${productId}`;
        }
    });
    
    // Gérer le passage de la commande
    const checkoutBtn = document.querySelector('.checkout-btn');
    if (checkoutBtn) {
        checkoutBtn.addEventListener('click', () => {
            if (cart.length === 0) {
                showNotification('Votre panier est vide', 'error');
                return;
            }
            // Rediriger vers la page de paiement
            window.location.href = 'checkout.html';
        });
    }
});
