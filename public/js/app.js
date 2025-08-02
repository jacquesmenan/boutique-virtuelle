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
        const response = await fetch('/api/products');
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
        return new Intl.NumberFormat('fr-FR', { style: 'currency', currency: 'EUR' }).format(price);
    }

    productGrid.innerHTML = productsToShow.map(product => `
        <div class="product-card">
            <div class="product-image">
                <img src="${product.image}" alt="${product.name}">
                <div class="product-overlay">
                    <button class="btn btn-primary" onclick="addToCart(${product.id})">
                        <i class="fas fa-shopping-cart"></i> Ajouter au panier
                    </button>
                </div>
            </div>
            <div class="product-info">
                <h3 class="product-title">${product.name}</h3>
                <p class="product-description">${product.description}</p>
                <span class="product-price">${formatPrice(product.price)}</span>
                <a href="/product-detail.html?id=${product.id}" class="btn btn-link">Voir les détails</a>
            </div>
        </div>
    `).join('');
}

// Ajouter un produit au panier
function addToCart(productId) {
    const product = products.find(p => p.id === productId);
    if (!product) return;

    const existingItem = cart.find(item => item.id === productId);
    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        cart.push({ ...product, quantity: 1 });
    }

    updateCart();
    showNotification(`${product.name} a été ajouté au panier`, 'success');
}

// Mettre à jour le panier
function updateCart() {
    // Mise à jour du stockage local
    localStorage.setItem('cart', JSON.stringify(cart));
    
    // Mise à jour du compteur du panier
    updateCartCount();
    
    // Mise à jour de l'affichage du panier si la page est chargée
    if (cartContent) {
        renderCart();
    }
}

// Rendu du panier
function renderCart() {
    if (!cartContent) return;
    
    if (cart.length === 0) {
        cartContent.innerHTML = '<p>Votre panier est vide</p>';
        totalAmount.textContent = '0,00 €';
        return;
    }
    
    cartContent.innerHTML = cart.map(item => `
        <div class="cart-item">
            <img src="${item.image}" alt="${item.name}" class="cart-item-image">
            <div class="cart-item-details">
                <h4>${item.name}</h4>
                <div class="cart-item-quantity">
                    <button onclick="updateQuantity(${item.id}, ${item.quantity - 1})">-</button>
                    <span>${item.quantity}</span>
                    <button onclick="updateQuantity(${item.id}, ${item.quantity + 1})">+</button>
                </div>
                <span class="cart-item-price">${(item.price * item.quantity).toFixed(2)} €</span>
                <button class="btn-remove" onclick="removeFromCart(${item.id})">
                    <i class="fas fa-trash"></i>
                </button>
            </div>
        </div>
    `).join('');
    
    updateTotal();
}

// Mettre à jour la quantité d'un article
function updateQuantity(productId, newQuantity) {
    if (newQuantity < 1) {
        removeFromCart(productId);
        return;
    }
    
    const item = cart.find(item => item.id === productId);
    if (item) {
        item.quantity = newQuantity;
        updateCart();
    }
}

// Supprimer un article du panier
function removeFromCart(productId) {
    cart = cart.filter(item => item.id !== productId);
    updateCart();
}

// Mettre à jour le total du panier
function updateTotal() {
    if (!totalAmount) return;
    
    const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    totalAmount.textContent = total.toFixed(2) + ' €';
}

// Mettre à jour le compteur du panier
function updateCartCount() {
    if (!cartCount) return;
    
    const count = cart.reduce((sum, item) => sum + item.quantity, 0);
    cartCount.textContent = count;
    cartCount.style.display = count > 0 ? 'flex' : 'none';
}

// Afficher une notification
function showNotification(message, type = 'success') {
    const notification = document.createElement('div');
    notification.className = `notification ${type}`;
    notification.textContent = message;
    
    document.body.appendChild(notification);
    
    // Animation d'entrée
    setTimeout(() => {
        notification.classList.add('show');
    }, 10);
    
    // Suppression après 3 secondes
    setTimeout(() => {
        notification.classList.remove('show');
        setTimeout(() => {
            notification.remove();
        }, 300);
    }, 3000);
}

// Initialisation
document.addEventListener('DOMContentLoaded', function() {
    // Fonction pour charger les produits depuis l'API
    async function loadProducts() {
        try {
            const response = await fetch('/api/products');
            if (!response.ok) {
                throw new Error('Erreur lors du chargement des produits');
            }
            const products = await response.json();
            displayProducts(products);
        } catch (error) {
            console.error('Erreur:', error);
            document.getElementById('products-container').innerHTML = 
                '<p class="error">Désolé, une erreur est survenue lors du chargement des produits.</p>';
        }
    }

    // Fonction pour afficher les produits
    function displayProducts(products) {
        const container = document.getElementById('products-container');
        if (!container) return;

        if (products.length === 0) {
            container.innerHTML = '<p>Aucun produit disponible pour le moment.</p>';
            return;
        }

        const productsHTML = products.map(product => `
            <div class="product-card">
                <h3>${product.name}</h3>
                <p class="price">${product.price.toFixed(2)} €</p>
                <p class="description">${product.description}</p>
                <button class="add-to-cart" data-id="${product.id}">
                    Ajouter au panier
                </button>
            </div>
        `).join('');

        container.innerHTML = productsHTML;
    }

    // Charger les produits au chargement de la page
    loadProducts();

    // Charger les produits depuis le fichier JSON
    async function loadProductsFromJSON() {
        try {
            const response = await fetch('/api/products');
            products = await response.json();
            displayProducts(products);
            updateCartCount();
        } catch (error) {
            console.error('Erreur lors du chargement des produits:', error);
        }
    }

    loadProductsFromJSON();

    // Mettre à jour le panier
    updateCart();
    
    // Gestion de l'ouverture/fermeture du panier
    const cartIcon = document.querySelector('.cart-icon');
    const closeCart = document.querySelector('.close-cart');
    
    if (cartIcon && cartOverlay) {
        cartIcon.addEventListener('click', () => {
            cartOverlay.classList.add('show');
            document.body.style.overflow = 'hidden';
        });
    }
    
    if (closeCart && cartOverlay) {
        closeCart.addEventListener('click', () => {
            cartOverlay.classList.remove('show');
            document.body.style.overflow = '';
        });
    }
    
    // Fermer le panier en cliquant en dehors
    if (cartOverlay) {
        cartOverlay.addEventListener('click', (e) => {
            if (e.target === cartOverlay) {
                cartOverlay.classList.remove('show');
                document.body.style.overflow = '';
            }
        });
    }
    
    // Gestion de la recherche
    if (searchInput && searchResults) {
        searchInput.addEventListener('input', (e) => {
            const query = e.target.value.toLowerCase();
            
            if (query.length < 2) {
                searchResults.style.display = 'none';
                return;
            }
            
            const results = products.filter(product => 
                product.name.toLowerCase().includes(query) ||
                product.description.toLowerCase().includes(query)
            );
            
            if (results.length > 0) {
                searchResults.innerHTML = results.map(product => `
                    <div class="search-result-item" onclick="window.location.href='/product-detail.html?id=${product.id}'">
                        <img src="${product.image}" alt="${product.name}">
                        <div>
                            <h4>${product.name}</h4>
                            <span>${product.price.toFixed(2)} €</span>
                        </div>
                    </div>
                `).join('');
                searchResults.style.display = 'block';
            } else {
                searchResults.innerHTML = '<div class="no-results">Aucun résultat trouvé</div>';
                searchResults.style.display = 'block';
            }
        });
        
        // Cacher les résultats quand on clique ailleurs
        document.addEventListener('click', (e) => {
            if (!searchInput.contains(e.target) && !searchResults.contains(e.target)) {
                searchResults.style.display = 'none';
            }
        });
    }
});

// Exposer les fonctions au scope global
window.addToCart = addToCart;
window.updateQuantity = updateQuantity;
window.removeFromCart = removeFromCart;
