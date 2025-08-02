// Classe principale pour la page de paiement
class Checkout {
    constructor() {
        this.form = document.getElementById('checkout-form');
        this.cart = [];
        this.shippingCost = 4.99; // Frais de livraison par défaut
        this.freeShippingThreshold = 50; // Seuil pour la livraison gratuite
        
        this.initElements();
        this.loadCart();
        this.setupEventListeners();
        this.updateOrderSummary();
    }
    
    // Initialiser les éléments du DOM
    initElements() {
        this.elements = {
            // Éléments du formulaire
            form: this.form,
            shippingForm: document.getElementById('shipping-form'),
            paymentForm: document.getElementById('payment-form'),
            
            // Boutons de navigation
            nextBtns: document.querySelectorAll('.btn-next'),
            prevBtns: document.querySelectorAll('.btn-prev'),
            
            // Étapes du processus de commande
            steps: document.querySelectorAll('.step'),
            currentStep: 1,
            
            // Récapitulatif de la commande
            orderItems: document.getElementById('order-items'),
            subtotal: document.getElementById('subtotal'),
            shipping: document.getElementById('shipping'),
            total: document.getElementById('total'),
            
            // Méthodes de livraison
            shippingMethods: document.querySelectorAll('input[name="shipping-method"]'),
            
            // Méthodes de paiement
            paymentMethods: document.querySelectorAll('input[name="payment-method"]'),
            
            // Bouton de confirmation
            confirmOrderBtn: document.getElementById('confirm-order')
        };
    }
    
    // Charger le panier depuis le localStorage
    loadCart() {
        const savedCart = localStorage.getItem('cart');
        this.cart = savedCart ? JSON.parse(savedCart) : [];
        
        if (this.cart.length === 0) {
            this.showEmptyCartMessage();
            return false;
        }
        
        this.renderOrderItems();
        return true;
    }
    
    // Afficher un message si le panier est vide
    showEmptyCartMessage() {
        const container = document.querySelector('.checkout-container');
        container.innerHTML = `
            <div class="empty-cart-message">
                <i class="fas fa-shopping-cart"></i>
                <h2>Votre panier est vide</h2>
                <p>Il semble que vous n'avez pas encore ajouté d'articles à votre panier.</p>
                <a href="cart.html" class="btn">Voir mon panier</a>
            </div>
        `;
    }
    
    // Afficher les articles de la commande
    renderOrderItems() {
        if (!this.cart.length) return;
        
        this.elements.orderItems.innerHTML = this.cart.map(item => `
            <div class="order-item">
                <img src="${item.image}" alt="${item.name}" class="order-item-image">
                <div class="order-item-details">
                    <h4>${item.name}</h4>
                    <p>Quantité: ${item.quantity}</p>
                    <p class="order-item-price">${this.formatPrice(item.price * item.quantity)}</p>
                </div>
            </div>
        `).join('');
    }
    
    // Mettre à jour le récapitulatif de la commande
    updateOrderSummary() {
        if (!this.cart.length) return;
        
        const subtotal = this.calculateSubtotal();
        const shipping = this.calculateShipping(subtotal);
        const total = subtotal + shipping;
        
        this.elements.subtotal.textContent = this.formatPrice(subtotal);
        this.elements.shipping.textContent = shipping === 0 ? 'Gratuit' : this.formatPrice(shipping);
        this.elements.total.textContent = this.formatPrice(total);
    }
    
    // Calculer le sous-total
    calculateSubtotal() {
        return this.cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    }
    
    // Calculer les frais de livraison
    calculateShipping(subtotal) {
        return subtotal >= this.freeShippingThreshold ? 0 : this.shippingCost;
    }
    
    // Configurer les écouteurs d'événements
    setupEventListeners() {
        // Navigation entre les étapes
        this.elements.nextBtns.forEach(btn => {
            btn.addEventListener('click', (e) => this.nextStep(e));
        });
        
        this.elements.prevBtns.forEach(btn => {
            btn.addEventListener('click', () => this.prevStep());
        });
        
        // Mise à jour des frais de livraison lors du changement de méthode
        this.elements.shippingMethods.forEach(method => {
            method.addEventListener('change', (e) => this.updateShippingMethod(e.target.value));
        });
        
        // Soumission du formulaire
        this.elements.confirmOrderBtn.addEventListener('click', (e) => this.submitOrder(e));
        
        // Validation en temps réel
        this.setupFormValidation();
    }
    
    // Passer à l'étape suivante
    nextStep(e) {
        e.preventDefault();
        const currentStep = e.target.closest('.step');
        const nextStepId = e.target.dataset.next;
        
        // Valider l'étape actuelle avant de passer à la suivante
        if (!this.validateStep(currentStep)) return;
        
        // Masquer l'étape actuelle
        currentStep.classList.remove('active');
        currentStep.classList.add('completed');
        
        // Afficher la prochaine étape
        const nextStep = document.getElementById(nextStepId);
        if (nextStep) {
            nextStep.classList.add('active');
            this.elements.currentStep = parseInt(nextStep.dataset.step);
            this.updateProgressBar();
        }
    }
    
    // Revenir à l'étape précédente
    prevStep() {
        const currentStep = document.querySelector('.step.active');
        const prevStep = currentStep.previousElementSibling;
        
        if (prevStep && prevStep.classList.contains('step')) {
            currentStep.classList.remove('active');
            prevStep.classList.add('active');
            prevStep.classList.remove('completed');
            this.elements.currentStep = parseInt(prevStep.dataset.step);
            this.updateProgressBar();
        }
    }
    
    // Mettre à jour la barre de progression
    updateProgressBar() {
        const progress = document.querySelector('.progress-bar');
        const steps = document.querySelectorAll('.step');
        const progressPercentage = ((this.elements.currentStep - 1) / (steps.length - 1)) * 100;
        
        progress.style.width = `${progressPercentage}%`;
    }
    
    // Valider une étape du formulaire
    validateStep(step) {
        const inputs = step.querySelectorAll('input[required], select[required]');
        let isValid = true;
        
        inputs.forEach(input => {
            if (!input.value.trim()) {
                this.showError(input, 'Ce champ est requis');
                isValid = false;
            } else if (input.type === 'email' && !this.isValidEmail(input.value)) {
                this.showError(input, 'Veuillez entrer une adresse email valide');
                isValid = false;
            } else if (input.type === 'tel' && !this.isValidPhone(input.value)) {
                this.showError(input, 'Veuillez entrer un numéro de téléphone valide');
                isValid = false;
            } else if (input.type === 'number' && input.min && parseInt(input.value) < parseInt(input.min)) {
                this.showError(input, `La valeur minimale est ${input.min}`);
                isValid = false;
            } else {
                this.clearError(input);
            }
        });
        
        return isValid;
    }
    
    // Configurer la validation du formulaire
    setupFormValidation() {
        const inputs = this.form.querySelectorAll('input, select');
        
        inputs.forEach(input => {
            // Validation en temps réel
            input.addEventListener('input', () => {
                this.clearError(input);
                
                if (input.required && !input.value.trim()) {
                    this.showError(input, 'Ce champ est requis');
                } else if (input.type === 'email' && input.value && !this.isValidEmail(input.value)) {
                    this.showError(input, 'Veuillez entrer une adresse email valide');
                } else if (input.type === 'tel' && input.value && !this.isValidPhone(input.value)) {
                    this.showError(input, 'Veuillez entrer un numéro de téléphone valide');
                } else if (input.type === 'number' && input.min && parseInt(input.value) < parseInt(input.min)) {
                    this.showError(input, `La valeur minimale est ${input.min}`);
                }
            });
            
            // Validation à la perte de focus
            input.addEventListener('blur', () => {
                if (input.required && !input.value.trim()) {
                    this.showError(input, 'Ce champ est requis');
                }
            });
        });
    }
    
    // Valider une adresse email
    isValidEmail(email) {
        const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return re.test(email);
    }
    
    // Valider un numéro de téléphone (format simplifié)
    isValidPhone(phone) {
        const re = /^[0-9\s\-+\(\)]{10,20}$/;
        return re.test(phone);
    }
    
    // Afficher un message d'erreur pour un champ
    showError(input, message) {
        const formGroup = input.closest('.form-group');
        if (!formGroup) return;
        
        let error = formGroup.querySelector('.error-message');
        
        if (!error) {
            error = document.createElement('div');
            error.className = 'error-message';
            formGroup.appendChild(error);
        }
        
        error.textContent = message;
        formGroup.classList.add('has-error');
    }
    
    // Effacer le message d'erreur d'un champ
    clearError(input) {
        const formGroup = input.closest('.form-group');
        if (!formGroup) return;
        
        const error = formGroup.querySelector('.error-message');
        if (error) {
            error.remove();
        }
        
        formGroup.classList.remove('has-error');
    }
    
    // Mettre à jour la méthode de livraison
    updateShippingMethod(method) {
        // Mettre à jour les frais de livraison en fonction de la méthode sélectionnée
        // Cette logique peut être adaptée selon vos besoins
        switch (method) {
            case 'standard':
                this.shippingCost = 4.99;
                break;
            case 'express':
                this.shippingCost = 9.99;
                break;
            case 'premium':
                this.shippingCost = 14.99;
                break;
            default:
                this.shippingCost = 0;
        }
        
        this.updateOrderSummary();
    }
    
    // Soumettre la commande
    submitOrder(e) {
        e.preventDefault();
        
        // Valider le formulaire avant soumission
        if (!this.validateStep(document.querySelector('.step.active'))) {
            this.showNotification('Veuillez corriger les erreurs dans le formulaire', 'error');
            return;
        }
        
        // Récupérer les données du formulaire
        const formData = new FormData(this.elements.form);
        const orderData = {
            shipping: {},
            payment: {},
            items: this.cart,
            subtotal: this.calculateSubtotal(),
            shippingCost: this.shippingCost,
            total: this.calculateSubtotal() + this.shippingCost,
            orderNumber: this.generateOrderNumber(),
            date: new Date().toISOString()
        };
        
        // Extraire les données d'expédition
        formData.forEach((value, key) => {
            if (key.startsWith('shipping_')) {
                orderData.shipping[key.replace('shipping_', '')] = value;
            } else if (key.startsWith('payment_')) {
                orderData.payment[key.replace('payment_', '')] = value;
            } else if (key === 'shipping-method') {
                orderData.shipping.method = value;
            } else if (key === 'payment-method') {
                orderData.payment.method = value;
            }
        });
        
        // Enregistrer la commande dans le localStorage (pour l'exemple)
        this.saveOrder(orderData);
        
        // Rediriger vers la page de confirmation
        window.location.href = 'checkout-success.html';
    }
    
    // Générer un numéro de commande aléatoire
    generateOrderNumber() {
        return 'CMD-' + Math.floor(100000 + Math.random() * 900000);
    }
    
    // Sauvegarder la commande (pour l'exemple)
    saveOrder(orderData) {
        // Dans une application réelle, vous enverriez ces données à un serveur
        localStorage.setItem('lastOrder', JSON.stringify(orderData));
        
        // Vider le panier après la commande
        localStorage.removeItem('cart');
    }
    
    // Afficher une notification
    showNotification(message, type = 'success') {
        const notification = document.createElement('div');
        notification.className = `notification ${type}`;
        notification.innerHTML = `
            <span class="notification-message">${message}</span>
            <button class="notification-close" aria-label="Fermer">&times;</button>
        `;
        
        document.body.appendChild(notification);
        
        // Afficher la notification
        requestAnimationFrame(() => {
            notification.classList.add('show');
        });
        
        // Fermer la notification au clic sur le bouton
        const closeBtn = notification.querySelector('.notification-close');
        closeBtn.addEventListener('click', () => {
            notification.classList.remove('show');
            setTimeout(() => notification.remove(), 300);
        });
        
        // Fermer automatiquement après 5 secondes
        setTimeout(() => {
            if (notification.parentNode) {
                notification.classList.remove('show');
                setTimeout(() => notification.remove(), 300);
            }
        }, 5000);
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
}

// Initialiser la page de paiement quand le DOM est chargé
document.addEventListener('DOMContentLoaded', () => {
    const checkout = new Checkout();
    
    // Exposer l'instance dans la portée globale si nécessaire
    window.checkout = checkout;
});
