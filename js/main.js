// Import des services nécessaires
import { initRouteProtection, checkRouteAccessForPath } from './services/routeProtection';
import authService from './services/authService';

// Configuration du panier
let cart = [];
let cartCount = document.querySelector('.cart-count');
let cartOverlay = document.querySelector('.cart-overlay');
let cartContent = document.querySelector('.cart-content');
let totalAmount = document.querySelector('.total-amount');

// Initialisation de l'application
async function initApp() {
    try {
        // Initialiser la protection des routes
        initRouteProtection();
        
        // Vérifier l'accès à la page courante
        const currentPath = window.location.pathname;
        const accessCheck = checkRouteAccessForPath(currentPath);
        
        if (!accessCheck.hasAccess) {
            if (accessCheck.message) {
                sessionStorage.setItem('authMessage', accessCheck.message);
            }
            window.location.href = accessCheck.redirect;
            return;
        }
        
        // Charger les produits si sur la page d'accueil ou la page des produits
        if (window.location.pathname === '/' || window.location.pathname.includes('products')) {
            await loadProducts();
        }
        
        // Initialiser le panier
        updateCart();
        
        // Initialiser les écouteurs d'événements
        initEventListeners();
        
    } catch (error) {
        console.error('Erreur lors de l\'initialisation de l\'application:', error);
    }
}

// Initialiser les écouteurs d'événements
function initEventListeners() {
    // Gestion des filtres de produits
    document.querySelectorAll('.filter-btn').forEach(button => {
        button.addEventListener('click', (e) => {
            const category = e.target.dataset.category;
            filterProducts(category);
        });
    });
    
    // Gestion de l'ouverture/fermeture du panier
    const cartButton = document.querySelector('.cart-icon');
    if (cartButton) {
        cartButton.addEventListener('click', toggleCart);
    }
    
    const closeCartButton = document.querySelector('.close-cart');
    if (closeCartButton) {
        closeCartButton.addEventListener('click', toggleCart);
    }
    
    // Gestion de la fermeture du panier en cliquant à l'extérieur
    if (cartOverlay) {
        cartOverlay.addEventListener('click', (e) => {
            if (e.target === cartOverlay) {
                toggleCart();
            }
        });
    }
}

// Fonction pour formater les prix en FCFA
function formatPrice(price) {
    const priceInFCFA = Math.round(price * 655);
    return new Intl.NumberFormat('fr-FR', {
        style: 'currency',
        currency: 'XOF',
        minimumFractionDigits: 0,
        maximumFractionDigits: 0
    }).format(priceInFCFA);
}

// Charger les produits depuis le fichier JSON
async function loadProducts() {
    try {
        const response = await fetch('products.json');
        const products = await response.json();
        displayProducts(products);
    } catch (error) {
        console.error('Erreur lors du chargement des produits:', error);
    }
}

// Afficher les produits
function displayProducts(products) {
    const productGrid = document.getElementById('product-grid');
    if (!productGrid) return;
    
    productGrid.innerHTML = '';
    
    products.forEach(product => {
        const productCard = document.createElement('div');
        productCard.className = 'product-card';
        productCard.innerHTML = `
            <img src="${product.image}" alt="${product.name}">
            <h3>${product.name}</h3>
            <p>${formatPrice(product.price)}</p>
            <button onclick="addToCart(${product.id})">Ajouter au panier</button>
        `;
        productGrid.appendChild(productCard);
    });
}

// Ajouter un produit au panier
function addToCart(productId) {
    const product = products.find(p => p.id === productId);
    if (product) {
        cart.push(product);
        updateCart();
    }
}

// Mettre à jour l'affichage du panier
function updateCart() {
    cartCount.textContent = cart.length;
    const total = cart.reduce((sum, product) => sum + product.price, 0);
    totalAmount.textContent = formatPrice(total);
    
    // Mettre à jour le contenu du panier
    cartContent.innerHTML = '';
    if (cart.length === 0) {
        cartContent.innerHTML = '<p>Votre panier est vide</p>';
        return;
    }
    
    cart.forEach((product, index) => {
        const cartItem = document.createElement('div');
        cartItem.className = 'cart-item';
        cartItem.innerHTML = `
            <img src="${product.image}" alt="${product.name}">
            <div class="cart-item-details">
                <h4>${product.name}</h4>
                <p>${formatPrice(product.price)}</p>
                <button onclick="removeFromCart(${index})">Supprimer</button>
            </div>
        `;
        cartContent.appendChild(cartItem);
    });
}

// Supprimer un produit du panier
function removeFromCart(index) {
    cart.splice(index, 1);
    updateCart();
}

// Fonction pour basculer l'affichage du panier
function toggleCart() {
    if (cartOverlay) {
        cartOverlay.style.display = cartOverlay.style.display === 'block' ? 'none' : 'block';
    }
}

// Fonction pour filtrer les produits
function filterProducts(category) {
    const products = document.querySelectorAll('.product-card');
    products.forEach(product => {
        if (category === 'all' || product.dataset.category === category) {
            product.style.display = 'block';
        } else {
            product.style.display = 'none';
        }
    });
}

// Exposer les fonctions nécessaires au scope global
window.addToCart = function(productId) {
    addToCart(productId);
};

window.removeFromCart = function(index) {
    removeFromCart(index);
};

// Initialiser l'application lorsque le DOM est chargé
document.addEventListener('DOMContentLoaded', initApp);

// Exporter les fonctions nécessaires pour les tests
if (typeof module !== 'undefined' && module.exports) {
    module.exports = {
        formatPrice,
        loadProducts,
        displayProducts,
        filterProducts
    };
}
