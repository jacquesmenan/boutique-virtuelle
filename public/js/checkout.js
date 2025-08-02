// Gestion du formulaire de paiement
const checkoutForm = document.getElementById('checkout-form');
const paymentMethods = document.querySelectorAll('input[name="payment-method"]');
const cardDetails = document.getElementById('card-details');
const paypalDetails = document.getElementById('paypal-details');
const orderSummary = document.getElementById('order-summary');

// Récupérer le panier depuis le stockage local
let cart = JSON.parse(localStorage.getItem('cart')) || [];

// Afficher les détails de la commande
function renderOrderSummary() {
    if (cart.length === 0) {
        orderSummary.innerHTML = '<p>Votre panier est vide</p>';
        return;
    }
    
    const itemsHtml = cart.map(item => `
        <div class="order-item">
            <div class="order-item-image">
                <img src="${item.image}" alt="${item.name}">
                <span class="quantity">${item.quantity}</span>
            </div>
            <div class="order-item-details">
                <h4>${item.name}</h4>
                <span>${(item.price * item.quantity).toFixed(2)} €</span>
            </div>
        </div>
    `).join('');
    
    const subtotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    const shipping = subtotal > 0 ? 4.99 : 0; // Frais de livraison fixes
    const total = subtotal + shipping;
    
    orderSummary.innerHTML = `
        <h3>Résumé de la commande</h3>
        <div class="order-items">
            ${itemsHtml}
        </div>
        <div class="order-totals">
            <div class="order-subtotal">
                <span>Sous-total</span>
                <span>${subtotal.toFixed(2)} €</span>
            </div>
            <div class="order-shipping">
                <span>Livraison</span>
                <span>${shipping.toFixed(2)} €</span>
            </div>
            <div class="order-total">
                <strong>Total</strong>
                <strong>${total.toFixed(2)} €</strong>
            </div>
        </div>
    `;
}

// Gestion du changement de méthode de paiement
function handlePaymentMethodChange() {
    const selectedMethod = document.querySelector('input[name="payment-method"]:checked').value;
    
    if (selectedMethod === 'credit-card') {
        cardDetails.style.display = 'block';
        paypalDetails.style.display = 'none';
    } else if (selectedMethod === 'paypal') {
        cardDetails.style.display = 'none';
        paypalDetails.style.display = 'block';
    }
}

// Validation du formulaire
function validateForm(event) {
    event.preventDefault();
    
    // Validation des champs obligatoires
    const requiredFields = [
        'first-name', 'last-name', 'email', 'address', 'city', 'postal-code', 'country'
    ];
    
    let isValid = true;
    
    requiredFields.forEach(fieldId => {
        const field = document.getElementById(fieldId);
        if (!field.value.trim()) {
            showError(field, 'Ce champ est obligatoire');
            isValid = false;
        } else {
            clearError(field);
        }
    });
    
    // Validation de l'email
    const emailField = document.getElementById('email');
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (emailField.value && !emailRegex.test(emailField.value)) {
        showError(emailField, 'Veuillez entrer une adresse email valide');
        isValid = false;
    }
    
    // Validation du code postal
    const postalCodeField = document.getElementById('postal-code');
    const postalCodeRegex = /^[0-9]{5}$/;
    if (postalCodeField.value && !postalCodeRegex.test(postalCodeField.value)) {
        showError(postalCodeField, 'Code postal invalide');
        isValid = false;
    }
    
    // Validation des détails de la carte si sélectionnée
    const paymentMethod = document.querySelector('input[name="payment-method"]:checked').value;
    
    if (paymentMethod === 'credit-card') {
        const cardNumber = document.getElementById('card-number').value.replace(/\s+/g, '');
        const cardExpiry = document.getElementById('card-expiry').value;
        const cardCvc = document.getElementById('card-cvc').value;
        
        if (!/^\d{16}$/.test(cardNumber)) {
            showError(document.getElementById('card-number'), 'Numéro de carte invalide');
            isValid = false;
        }
        
        if (!/^\d{2}\/\d{2}$/.test(cardExpiry)) {
            showError(document.getElementById('card-expiry'), 'Date d\'expiration invalide (MM/AA)');
            isValid = false;
        }
        
        if (!/^\d{3,4}$/.test(cardCvc)) {
            showError(document.getElementById('card-cvc'), 'Code de sécurité invalide');
            isValid = false;
        }
    }
    
    if (isValid) {
        // Soumettre le formulaire
        submitOrder();
    }
}

// Afficher un message d'erreur
function showError(field, message) {
    const errorElement = field.nextElementSibling;
    if (errorElement && errorElement.classList.contains('error-message')) {
        errorElement.textContent = message;
    } else {
        const errorMessage = document.createElement('div');
        errorMessage.className = 'error-message';
        errorMessage.textContent = message;
        field.parentNode.insertBefore(errorMessage, field.nextSibling);
    }
    
    field.classList.add('error');
}

// Effacer un message d'erreur
function clearError(field) {
    const errorElement = field.nextElementSibling;
    if (errorElement && errorElement.classList.contains('error-message')) {
        errorElement.remove();
    }
    field.classList.remove('error');
}

// Soumettre la commande
function submitOrder() {
    // Afficher l'état de chargement
    const submitBtn = document.querySelector('button[type="submit"]');
    const originalBtnText = submitBtn.innerHTML;
    submitBtn.disabled = true;
    submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Traitement...';
    
    // Simuler un appel API
    setTimeout(() => {
        // Réinitialiser le panier
        localStorage.removeItem('cart');
        
        // Rediriger vers la page de confirmation
        window.location.href = '/order-confirmation.html';
    }, 2000);
}

// Initialisation
document.addEventListener('DOMContentLoaded', () => {
    // Afficher le résumé de la commande
    renderOrderSummary();
    
    // Gestion du changement de méthode de paiement
    paymentMethods.forEach(method => {
        method.addEventListener('change', handlePaymentMethodChange);
    });
    
    // Afficher les détails de paiement initiaux
    handlePaymentMethodChange();   
    
    // Gestion de la soumission du formulaire
    if (checkoutForm) {
        checkoutForm.addEventListener('submit', validateForm);
    }
    
    // Formatage du numéro de carte
    const cardNumberInput = document.getElementById('card-number');
    if (cardNumberInput) {
        cardNumberInput.addEventListener('input', function(e) {
            let value = e.target.value.replace(/\s+/g, '');
            if (value.length > 0) {
                value = value.match(new RegExp('.{1,4}', 'g')).join(' ');
            }
            e.target.value = value;
        });
    }
    
    // Formatage de la date d'expiration
    const cardExpiryInput = document.getElementById('card-expiry');
    if (cardExpiryInput) {
        cardExpiryInput.addEventListener('input', function(e) {
            let value = e.target.value.replace(/\D/g, '');
            if (value.length >= 2) {
                value = value.substring(0, 2) + '/' + value.substring(2, 4);
            }
            e.target.value = value;
        });
    }
});
