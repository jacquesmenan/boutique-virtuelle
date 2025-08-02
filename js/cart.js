// Classe principale du panier
class Cart {
    constructor() {
        this.cart = [];
        this.loadCart();
        this.initElements();
        this.renderCart();
        this.setupEventListeners();
        this.loadRecommendedProducts();
    }

    // Initialiser les éléments du DOM
    initElements() {
        this.elements = {
            cartItems: document.getElementById('cart-items'),
            cartCount: document.querySelector('.cart-count'),
            subtotal: document.getElementById('subtotal'),
            shipping: document.getElementById('shipping'),
            total: document.getElementById('total'),
            checkoutBtn: document.getElementById('checkout-btn'),
            couponInput: document.getElementById('coupon'),
            applyCouponBtn: document.getElementById('apply-coupon'),
            recommendedProducts: document.getElementById('recommended-products'),
            cartOverlay: document.getElementById('cart-overlay'),
            cartSidebar: document.getElementById('cart-sidebar'),
            closeCartBtn: document.getElementById('close-cart'),
            cartItemsContainer: document.getElementById('cart-items-container'),
            cartTotal: document.querySelector('.total-amount')
        };
    }

    // Charger le panier depuis le localStorage
    loadCart() {
        const savedCart = localStorage.getItem('cart');
        this.cart = savedCart ? JSON.parse(savedCart) : [];
    }

    // Sauvegarder le panier dans le localStorage
    saveCart() {
        localStorage.setItem('cart', JSON.stringify(this.cart));
        this.updateCartCount();
    }

    // Mettre à jour le compteur d'articles
    updateCartCount() {
        const count = this.cart.reduce((sum, item) => sum + item.quantity, 0);
        this.elements.cartCount.textContent = count;
    }

    // Ajouter un article au panier
    addItem(product, quantity = 1) {
        const existingItem = this.cart.find(item => item.id === product.id);
        
        if (existingItem) {
            existingItem.quantity += quantity;
        } else {
            this.cart.push({
                ...product,
                quantity: quantity
            });
        }
        
        this.saveCart();
        this.renderCart();
        this.animateCartIcon();
        this.showNotification('Produit ajouté au panier');
    }

    // Mettre à jour la quantité d'un article
    updateQuantity(productId, newQuantity) {
        const item = this.cart.find(item => item.id === productId);
        
        if (item) {
            if (newQuantity > 0) {
                item.quantity = newQuantity;
            } else {
                this.removeItem(productId);
                return;
            }
            
            this.saveCart();
            this.renderCart();
        }
    }

    // Supprimer un article du panier
    removeItem(productId) {
        this.cart = this.cart.filter(item => item.id !== productId);
        this.saveCart();
        this.renderCart();
        this.showNotification('Produit retiré du panier');
    }

    // Calculer le sous-total
    calculateSubtotal() {
        return this.cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    }

    // Calculer les frais de livraison
    calculateShipping(subtotal) {
        return subtotal > 50 ? 0 : 4.99;
    }

    // Afficher le panier
    renderCart() {
        if (this.cart.length === 0) {
            this.elements.cartItems.innerHTML = `
                <div class="empty-cart">
                    <i class="fas fa-shopping-cart"></i>
                    <p>Votre panier est vide</p>
                    <a href="index.html" class="btn continue-shopping">Continuer vos achats</a>
                </div>
            `;
            this.elements.checkoutBtn.disabled = true;
            this.updateTotals(0, 0, 0);
            return;
        }

        this.elements.checkoutBtn.disabled = false;
        
        this.elements.cartItems.innerHTML = this.cart.map(item => `
            <div class="cart-item" data-id="${item.id}">
                <div class="cart-item-image">
                    <img src="${item.image}" alt="${item.name}">
                </div>
                <div class="cart-item-details">
                    <h3>${item.name}</h3>
                    <p>${item.category}</p>
                </div>
                <div class="cart-item-price">${this.formatPrice(item.price * item.quantity)}</div>
                <div class="quantity-selector">
                    <button class="quantity-btn minus" data-id="${item.id}">-</button>
                    <input type="number" class="quantity-input" value="${item.quantity}" min="1" data-id="${item.id}">
                    <button class="quantity-btn plus" data-id="${item.id}">+</button>
                </div>
                <button class="remove-item" data-id="${item.id}">
                    <i class="fas fa-trash"></i>
                </button>
            </div>
        `).join('');

        this.updateTotals();
    }

    // Mettre à jour les totaux
    updateTotals() {
        const subtotal = this.calculateSubtotal();
        const shipping = this.calculateShipping(subtotal);
        const total = subtotal + shipping;

        this.elements.subtotal.textContent = this.formatPrice(subtotal);
        this.elements.shipping.textContent = shipping === 0 ? 'Gratuit' : this.formatPrice(shipping);
        this.elements.total.textContent = this.formatPrice(total);
    }

    // Charger les produits recommandés
    async loadRecommendedProducts() {
        try {
            const response = await fetch('products.json');
            const products = await response.json();
            this.displayRecommendedProducts(products);
        } catch (error) {
            console.error('Erreur lors du chargement des produits recommandés:', error);
        }
    }

    // Afficher les produits recommandés
    displayRecommendedProducts(products) {
        // Sélectionner 4 produits au hasard
        const recommended = [...products]
            .sort(() => 0.5 - Math.random())
            .slice(0, 4);

        this.elements.recommendedProducts.innerHTML = recommended.map(product => `
            <div class="recommended-product">
                <div class="recommended-image">
                    <img src="${product.image}" alt="${product.name}">
                </div>
                <div class="recommended-info">
                    <h3>${product.name}</h3>
                    <span class="recommended-price">${this.formatPrice(product.price)}</span>
                    <button class="add-to-cart-btn" data-id="${product.id}">
                        <i class="fas fa-cart-plus"></i> Ajouter
                    </button>
                </div>
            </div>
        `).join('');
    }

    // Configurer les écouteurs d'événements
    setupEventListeners() {
        // Délégation d'événements pour les boutons du panier
        this.elements.cartItems.addEventListener('click', (e) => {
            const target = e.target.closest('.quantity-btn, .remove-item');
            if (!target) return;

            const productId = target.dataset.id;
            const item = this.cart.find(item => item.id === productId);
            
            if (!item) return;

            if (target.classList.contains('minus')) {
                this.updateQuantity(productId, item.quantity - 1);
            } else if (target.classList.contains('plus')) {
                this.updateQuantity(productId, item.quantity + 1);
            } else if (target.classList.contains('remove-item')) {
                this.removeItem(productId);
            }
        });

        // Mise à jour de la quantité via l'input
        this.elements.cartItems.addEventListener('change', (e) => {
            if (e.target.classList.contains('quantity-input')) {
                const productId = e.target.dataset.id;
                const newQuantity = parseInt(e.target.value, 10) || 1;
                this.updateQuantity(productId, newQuantity);
            }
        });

        // Bouton d'application du code promo
        this.elements.applyCouponBtn.addEventListener('click', () => {
            const couponCode = this.elements.couponInput.value.trim();
            this.applyCoupon(couponCode);
        });

        // Délégation d'événements pour les produits recommandés
        this.elements.recommendedProducts.addEventListener('click', (e) => {
            const addToCartBtn = e.target.closest('.add-to-cart-btn');
            if (!addToCartBtn) return;

            const productId = addToCartBtn.dataset.id;
            this.addRecommendedToCart(productId);
        });

        // Ouvrir le panier au clic sur l'icône
        document.querySelector('.cart-icon').addEventListener('click', this.openCart.bind(this));
        
        // Fermer le panier
        this.elements.closeCartBtn.addEventListener('click', this.closeCart.bind(this));
        this.elements.cartOverlay.addEventListener('click', this.closeCart.bind(this));
        
        // Écouter les clics sur le bouton "Ajouter au panier"
        document.addEventListener('click', (e) => {
            if (e.target.classList.contains('add-to-cart') || e.target.closest('.add-to-cart')) {
                const productElement = e.target.closest('.product');
                if (productElement) {
                    const product = {
                        id: productElement.dataset.id,
                        name: productElement.querySelector('.product-title').textContent,
                        price: parseFloat(productElement.dataset.price),
                        image: productElement.querySelector('img')?.src
                    };
                    this.addItem(product);
                }
            }
        });
    }

    // Ajouter un produit recommandé au panier
    async addRecommendedToCart(productId) {
        try {
            const response = await fetch('products.json');
            const products = await response.json();
            const product = products.find(p => p.id === productId);
            
            if (product) {
                this.addItem(product);
            }
        } catch (error) {
            console.error('Erreur lors de l\'ajout du produit:', error);
            this.showNotification('Erreur lors de l\'ajout du produit', 'error');
        }
    }

    // Appliquer un code promo
    applyCoupon(code) {
        // Logique simplifiée pour les codes promo
        const coupons = {
            'PROMO10': 0.1,   // 10% de réduction
            'PROMO20': 0.2,   // 20% de réduction
            'LIVRAISON': 4.99 // Livraison gratuite
        };

        if (coupons[code]) {
            this.showNotification('Code promo appliqué avec succès!');
            // Ici, vous pourriez ajouter la logique pour appliquer la réduction
        } else {
            this.showNotification('Code promo invalide', 'error');
        }
    }

    // Afficher une notification
    showNotification(message, type = 'success') {
        // Vérifier s'il y a déjà une notification en cours
        const existingNotification = document.querySelector('.notification');
        if (existingNotification) {
            existingNotification.remove();
        }

        const notification = document.createElement('div');
        notification.className = `notification ${type}`;
        
        // Créer le contenu de la notification
        notification.innerHTML = `
            <span class="notification-message">${message}</span>
            <button class="notification-close" aria-label="Fermer">&times;</button>
        `;
        
        document.body.appendChild(notification);
        
        // Forcer le navigateur à appliquer les styles avant d'ajouter la classe 'show'
        requestAnimationFrame(() => {
            notification.classList.add('show');
        });
        
        // Fermer la notification au clic sur le bouton de fermeture
        const closeBtn = notification.querySelector('.notification-close');
        closeBtn.addEventListener('click', () => {
            this.hideNotification(notification);
        });
        
        // Fermer automatiquement après 5 secondes
        this.notificationTimeout = setTimeout(() => {
            this.hideNotification(notification);
        }, 5000);
    }
    
    // Masquer une notification avec animation
    hideNotification(notification) {
        if (this.notificationTimeout) {
            clearTimeout(this.notificationTimeout);
        }
        
        notification.classList.remove('show');
        notification.classList.add('hide');
        
        // Supprimer l'élément après l'animation
        notification.addEventListener('animationend', () => {
            notification.remove();
        }, { once: true });
    }

    // Animation de l'icône du panier
    animateCartIcon() {
        const icon = document.querySelector('.cart-icon i');
        icon.classList.add('animate');
        
        // Supprimer la classe d'animation après la fin de l'animation
        setTimeout(() => {
            icon.classList.remove('animate');
        }, 500);
    }

    // Formater un prix
    formatPrice(price) {
        // Conversion du prix en FCFA (1€ = 655 FCFA)
        const priceInFCFA = Math.round(price * 655);
        return new Intl.NumberFormat('fr-FR', {
            style: 'currency',
            currency: 'XOF',
            minimumFractionDigits: 0,
            maximumFractionDigits: 0
        }).format(priceInFCFA);
    }

    // Fonctions pour ouvrir/fermer le panier
    openCart() {
        this.renderCart();
        this.elements.cartOverlay.classList.add('active');
        this.elements.cartSidebar.classList.add('active');
        document.body.style.overflow = 'hidden';
    }

    closeCart() {
        this.elements.cartOverlay.classList.remove('active');
        this.elements.cartSidebar.classList.remove('active');
        document.body.style.overflow = '';
    }
}

// Initialiser le panier quand le DOM est chargé
document.addEventListener('DOMContentLoaded', () => {
    const cart = new Cart();
    
    // Exposer l'instance du panier dans la portée globale si nécessaire
    window.cart = cart;
});