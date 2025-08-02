// Variables globales
let cart = [];
let products = [];
let currentUser = null;

// Éléments DOM
const productGrid = document.getElementById('product-grid');
const cartIcon = document.querySelector('.cart-icon');
const cartOverlay = document.querySelector('.cart-overlay');
const closeCart = document.querySelector('.close-cart');
const cartContent = document.querySelector('.cart-content');
const cartTotal = document.querySelector('.total-amount');
const cartCount = document.querySelector('.cart-count');
const checkoutBtn = document.querySelector('.checkout-btn');
const filterBtns = document.querySelectorAll('.filter-btn');
const searchInput = document.getElementById('search-input');
const searchResults = document.getElementById('search-results');
const authModal = document.getElementById('auth-modal');
const loginForm = document.getElementById('login-form');
const registerForm = document.getElementById('register-form');
const authTabs = document.querySelectorAll('.tab-btn');

// Initialisation
async function init() {
    // Charger les produits
    try {
        products = await loadProducts();
        displayProducts();
    } catch (error) {
        showError('Erreur lors du chargement des produits');
    }

    // Charger l'utilisateur
    currentUser = loadUser();
    updateAuthUI();

    // Initialiser les événements
    initEvents();
}

// Charger les produits
async function loadProducts() {
    try {
        const response = await fetch('products.json');
        if (!response.ok) throw new Error('Erreur lors du chargement des produits');
        return await response.json();
    } catch (error) {
        console.error('Erreur:', error);
        throw error;
    }
}

// Afficher les produits avec skeleton loading
async function displayProducts(filteredProducts = products) {
    const productGrid = document.getElementById('product-grid');
    
    if (!productGrid) return;
    
    // Afficher les squelettes de chargement
    showSkeletonLoading(productGrid);
    
    // Simuler un délai de chargement (à remplacer par votre logique de chargement réelle)
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    // Vider la grille
    productGrid.innerHTML = '';
    
    if (filteredProducts.length === 0) {
        productGrid.innerHTML = '<p class="no-products">Aucun produit trouvé.</p>';
        return;
    }
    
    // Créer les éléments produits
    filteredProducts.forEach((product, index) => {
        const productCard = document.createElement('div');
        productCard.className = 'product-card';
        productCard.style.animationDelay = `${index * 0.1}s`;
        
        // Créer l'image avec gestion du chargement
        const imageContainer = document.createElement('div');
        imageContainer.className = 'product-image-container';
        
        const img = document.createElement('img');
        img.className = 'product-image';
        img.alt = product.name;
        img.loading = 'lazy';
        
        // Créer l'élément de catégorie
        const categoryBadge = document.createElement('span');
        categoryBadge.className = 'product-category';
        categoryBadge.textContent = getCategoryName(product.category);
        
        // Créer l'overlay et le bouton quick view
        const overlay = document.createElement('div');
        overlay.className = 'product-overlay';
        
        const quickViewBtn = document.createElement('button');
        quickViewBtn.className = 'quick-view';
        quickViewBtn.innerHTML = '<i class="fas fa-eye"></i> Voir plus';
        quickViewBtn.onclick = () => showProductDetail(product.id);
        
        // Ajouter les éléments à l'overlay
        overlay.appendChild(quickViewBtn);
        
        // Ajouter l'image et l'overlay au conteneur d'image
        imageContainer.appendChild(img);
        imageContainer.appendChild(categoryBadge);
        imageContainer.appendChild(overlay);
        
        // Créer les infos du produit
        const productInfo = document.createElement('div');
        productInfo.className = 'product-info';
        
        const productName = document.createElement('h3');
        productName.textContent = product.name;
        
        const productPrice = document.createElement('p');
        productPrice.className = 'price';
        productPrice.textContent = formatPrice(product.price);
        
        const addToCartBtn = document.createElement('button');
        addToCartBtn.className = 'add-to-cart';
        addToCartBtn.innerHTML = '<i class="fas fa-shopping-cart"></i> Ajouter au panier';
        addToCartBtn.onclick = () => addToCart(product.id);
        
        // Ajouter les éléments aux infos du produit
        productInfo.appendChild(productName);
        productInfo.appendChild(productPrice);
        productInfo.appendChild(addToCartBtn);
        
        // Ajouter tout à la carte produit
        productCard.appendChild(imageContainer);
        productCard.appendChild(productInfo);
        
        // Ajouter la carte à la grille
        productGrid.appendChild(productCard);
        
        // Charger l'image en arrière-plan
        const tempImg = new Image();
        tempImg.src = product.image;
        tempImg.onload = () => {
            // Une fois l'image chargée, la définir comme source et ajouter la classe loaded
            img.src = product.image;
            img.classList.add('loaded');
            
            // Ajouter la classe visible pour déclencher l'animation
            setTimeout(() => {
                productCard.classList.add('visible');
            }, 50);
        };
        
        // Gérer les erreurs de chargement d'image
        tempImg.onerror = () => {
            // Image de remplacement en cas d'erreur
            img.src = 'https://via.placeholder.com/300x200?text=Image+non+disponible';
            img.classList.add('loaded');
            productCard.classList.add('visible');
        };
    });
    
    // Observer les éléments pour les animations au défilement
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                observer.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.1
    });
    
    document.querySelectorAll('.product-card').forEach(card => {
        observer.observe(card);
    });
}

// Filtrer les produits
function filterProducts(category) {
    if (category === 'all') {
        displayProducts(products);
    } else {
        const filteredProducts = products.filter(product => product.category === category);
        displayProducts(filteredProducts);
    }
    
    // Mettre à jour les boutons de filtre actifs
    filterBtns.forEach(btn => {
        if (btn.dataset.category === category) {
            btn.classList.add('active');
        } else {
            btn.classList.remove('active');
        }
    });
}

// Rechercher des produits
function searchProducts(query) {
    const filteredProducts = products.filter(product => 
        product.name.toLowerCase().includes(query) ||
        product.description.toLowerCase().includes(query) ||
        getCategoryName(product.category).toLowerCase().includes(query)
    );
    displayProducts(filteredProducts);
}

// Gérer les événements
function initEvents() {
    // Filtres
    filterBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            const category = btn.dataset.category;
            filterProducts(category);
        });
    });

    // Recherche
    searchInput.addEventListener('input', (e) => {
        const query = e.target.value.toLowerCase();
        searchProducts(query);
    });

    // Panier
    cartIcon.addEventListener('click', () => {
        cartOverlay.classList.add('active');
        document.body.style.overflow = 'hidden';
    });
    
    closeCart.addEventListener('click', () => {
        cartOverlay.classList.remove('active');
        document.body.style.overflow = '';
    });

    // Ajout au panier
    productGrid.addEventListener('click', (e) => {
        if (e.target.closest('.add-to-cart')) {
            const productId = parseInt(e.target.closest('.add-to-cart').dataset.id);
            addToCart(productId);
        }
    });

    // Authentification
    authTabs.forEach(tab => {
        tab.addEventListener('click', () => {
            authTabs.forEach(t => t.classList.remove('active'));
            tab.classList.add('active');
            document.querySelector(`#${tab.dataset.tab}-form`).classList.add('active');
            document.querySelector(`#${tab.dataset.tab === 'login' ? 'register' : 'login'}-form`).classList.remove('active');
        });
    });

    loginForm.addEventListener('submit', handleLogin);
    registerForm.addEventListener('submit', handleRegister);

    // Checkout
    checkoutBtn.addEventListener('click', handleCheckout);
}

// Ajouter au panier
function addToCart(productId) {
    const product = products.find(p => p.id === productId);
    if (!product) return;
    
    const existingItem = cart.find(item => item.id === productId);
    
    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        cart.push({
            ...product,
            quantity: 1
        });
    }
    
    updateCart();
    showNotification(`"${product.name}" a été ajouté au panier`);
}

// Mettre à jour le panier
function updateCart() {
    // Mettre à jour le compteur du panier
    const totalItems = cart.reduce((total, item) => total + item.quantity, 0);
    cartCount.textContent = totalItems;
    
    // Mettre à jour le contenu du panier
    if (cart.length === 0) {
        cartContent.innerHTML = '<p class="empty-cart">Votre panier est vide</p>';
        cartTotal.textContent = formatPrice(0);
        return;
    }
    
    cartContent.innerHTML = '';
    let total = 0;
    
    cart.forEach(item => {
        const itemTotal = item.price * item.quantity;
        total += itemTotal;
        
        const cartItem = document.createElement('div');
        cartItem.className = 'cart-item';
        cartItem.innerHTML = `
            <img src="${item.image}" alt="${item.name}">
            <div class="item-details">
                <h4>${item.name}</h4>
                <div class="item-price">${formatPrice(item.price)} x ${item.quantity}</div>
                <div class="item-total">Total: ${formatPrice(itemTotal)}</div>
            </div>
            <div class="quantity-controls">
                <button class="quantity-btn minus" data-id="${item.id}">-</button>
                <span class="quantity">${item.quantity}</span>
                <button class="quantity-btn plus" data-id="${item.id}">+</button>
            </div>
            <button class="remove-item" data-id="${item.id}">&times;</button>
        `;
        
        cartContent.appendChild(cartItem);
    });
    
    // Mettre à jour le total
    cartTotal.textContent = formatPrice(total);
    
    // Sauvegarder le panier
    saveCart();
}

// Gérer la quantité
function updateQuantity(e) {
    const productId = parseInt(e.target.dataset.id);
    const item = cart.find(item => item.id === productId);
    
    if (!item) return;
    
    if (e.target.classList.contains('plus')) {
        item.quantity += 1;
    } else if (e.target.classList.contains('minus')) {
        if (item.quantity > 1) {
            item.quantity -= 1;
        } else {
            cart = cart.filter(i => i.id !== productId);
        }
    }
    
    updateCart();
}

// Supprimer un article
function removeFromCart(e) {
    const productId = parseInt(e.target.dataset.id);
    cart = cart.filter(item => item.id !== productId);
    updateCart();
    showNotification('Article retiré du panier');
}

// Gérer la connexion
async function handleLogin(e) {
    e.preventDefault();
    const email = document.getElementById('login-email').value;
    const password = document.getElementById('login-password').value;
    
    try {
        const response = await fetch('/api/auth/login', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({ email, password })
        });
        
        if (!response.ok) throw new Error('Erreur de connexion');
        
        const data = await response.json();
        currentUser = data.user;
        saveUser(currentUser);
        updateAuthUI();
        authModal.style.display = 'none';
        showNotification('Connecté avec succès');
    } catch (error) {
        showError('Erreur de connexion');
    }
}

// Gérer l'inscription
async function handleRegister(e) {
    e.preventDefault();
    const username = document.getElementById('register-username').value;
    const email = document.getElementById('register-email').value;
    const password = document.getElementById('register-password').value;
    
    try {
        const response = await fetch('/api/auth/register', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({ username, email, password })
        });
        
        if (!response.ok) throw new Error('Erreur d\'inscription');
        
        const data = await response.json();
        currentUser = data.user;
        saveUser(currentUser);
        updateAuthUI();
        authModal.style.display = 'none';
        showNotification('Inscription réussie');
    } catch (error) {
        showError('Erreur d\'inscription');
    }
}

// Gérer le checkout
async function handleCheckout() {
    if (cart.length === 0) {
        showError('Votre panier est vide');
        return;
    }
    
    try {
        // Ici vous devriez appeler votre API de paiement
        showLoading();
        await new Promise(resolve => setTimeout(resolve, 2000));
        
        // Sauvegarder la commande
        saveOrder();
        
        // Vider le panier
        cart = [];
        updateCart();
        
        showNotification('Commande passée avec succès');
    } catch (error) {
        showError('Erreur lors du paiement');
    }
}

// Sauvegarder le panier
function saveCart() {
    localStorage.setItem('cart', JSON.stringify(cart));
}

// Charger le panier
function loadCart() {
    return JSON.parse(localStorage.getItem('cart') || '[]');
}

// Sauvegarder l'utilisateur
function saveUser(user) {
    localStorage.setItem('user', JSON.stringify(user));
}

// Charger l'utilisateur
function loadUser() {
    return JSON.parse(localStorage.getItem('user') || 'null');
}

// Mettre à jour l'interface d'authentification
function updateAuthUI() {
    // Mettre à jour les boutons de connexion/déconnexion
    // Mettre à jour les informations utilisateur
}

// Sauvegarder la commande
function saveOrder() {
    // Sauvegarder la commande dans localStorage (en production, utiliser une API)
    const order = {
        date: new Date().toISOString(),
        items: cart,
        total: cart.reduce((total, item) => total + (item.price * item.quantity), 0)
    };
    
    const orders = JSON.parse(localStorage.getItem('orders') || '[]');
    orders.push(order);
    localStorage.setItem('orders', JSON.stringify(orders));
}

// Formater les prix
function formatPrice(price) {
    // Conversion du prix en FCFA (1€ = 655 FCFA)
    const priceInFCFA = Math.round(price * 655);
    return new Intl.NumberFormat('fr-FR', {
        style: 'currency',
        currency: 'XOF',
        minimumFractionDigits: 0,
        maximumFractionDigits: 0
    }).format(priceInFCFA);
}

// Obtenir le nom de la catégorie
function getCategoryName(category) {
    const categories = {
        'electronics': 'Électronique',
        'clothing': 'Vêtements',
        'books': 'Livres'
    };
    return categories[category] || category;
}

// Afficher une notification
function showNotification(message) {
    const notification = document.createElement('div');
    notification.className = 'notification';
    notification.textContent = message;
    
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.classList.add('show');
    }, 10);
    
    setTimeout(() => {
        notification.classList.remove('show');
        setTimeout(() => {
            notification.remove();
        }, 300);
    }, 3000);
}

// Afficher une erreur
function showError(message) {
    const error = document.createElement('div');
    error.className = 'error-message';
    error.textContent = message;
    
    document.body.appendChild(error);
    
    setTimeout(() => {
        error.remove();
    }, 5000);
}

// Afficher le chargement
function showLoading() {
    const loading = document.createElement('div');
    loading.className = 'loading-overlay';
    loading.innerHTML = `
        <div class="loading-spinner">
            <i class="fas fa-spinner fa-spin"></i>
            <p>Chargement...</p>
        </div>
    `;
    
    document.body.appendChild(loading);
    
    setTimeout(() => {
        loading.remove();
    }, 2000);
}

// Afficher les squelettes de chargement
function showSkeletonLoading(container, count = 6) {
    container.innerHTML = '';
    
    for (let i = 0; i < count; i++) {
        const skeleton = document.createElement('div');
        skeleton.className = 'skeleton-product skeleton';
        skeleton.innerHTML = `
            <div class="skeleton-image"></div>
            <div class="skeleton-content">
                <div class="skeleton-line short"></div>
                <div class="skeleton-line medium"></div>
                <div class="skeleton-line long"></div>
                <div class="skeleton-line price"></div>
                <div class="skeleton-button"></div>
            </div>
        `;
        container.appendChild(skeleton);
    }
}

// Initialisation au chargement de la page
document.addEventListener('DOMContentLoaded', init);
