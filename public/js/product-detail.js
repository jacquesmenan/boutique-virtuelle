// Gestion de la page de détail du produit
const productImage = document.getElementById('product-image');
const productTitle = document.getElementById('product-title');
const productPrice = document.getElementById('product-price');
const productDescription = document.getElementById('product-description');
const productColors = document.getElementById('product-colors');
const productSizes = document.getElementById('product-sizes');
const quantityInput = document.getElementById('quantity');
const addToCartBtn = document.getElementById('add-to-cart-btn');
const productGallery = document.querySelector('.product-gallery');
const mainImage = document.querySelector('.main-image');
const thumbnailImages = document.querySelectorAll('.thumbnail');
const productReviews = document.getElementById('product-reviews');

// Récupérer l'ID du produit depuis l'URL
const urlParams = new URLSearchParams(window.location.search);
const productId = parseInt(urlParams.get('id'));

// Charger les détails du produit
async function loadProductDetails() {
    try {
        // Dans une application réelle, on ferait une requête à l'API
        // const response = await fetch(`/api/products/${productId}`);
        // const product = await response.json();
        
        // Pour l'exemple, on simule une réponse
        const product = {
            id: productId,
            name: 'Produit Exemple',
            price: 99.99,
            description: 'Ceci est une description détaillée du produit. Elle contient toutes les informations importantes que le client doit connaître avant d\'effectuer un achat.',
            images: [
                'https://via.placeholder.com/800x800',
                'https://via.placeholder.com/800x800/cccccc',
                'https://via.placeholder.com/800x800/999999'
            ],
            colors: ['Noir', 'Blanc', 'Bleu', 'Rouge'],
            sizes: ['XS', 'S', 'M', 'L', 'XL'],
            inStock: true,
            rating: 4.5,
            reviewCount: 24,
            details: [
                'Matériau: 100% coton',
                'Lavable en machine',
                'Fabriqué en France',
                'Livraison sous 2-3 jours ouvrables'
            ]
        };
        
        renderProductDetails(product);
    } catch (error) {
        console.error('Erreur lors du chargement du produit:', error);
        productDetails.innerHTML = '<p>Impossible de charger les détails du produit. Veuillez réessayer plus tard.</p>';
    }
}

// Afficher les détails du produit
function renderProductDetails(product) {
    // Mettre à jour les informations de base
    document.title = `${product.name} | Ma Boutique`;
    productTitle.textContent = product.name;
    productPrice.textContent = `${product.price.toFixed(2)} €`;
    productDescription.textContent = product.description;
    
    // Mettre à jour l'image principale
    if (product.images && product.images.length > 0) {
        mainImage.src = product.images[0];
        mainImage.alt = product.name;
        
        // Créer les miniatures
        productGallery.innerHTML = product.images.map((image, index) => `
            <div class="thumbnail ${index === 0 ? 'active' : ''}" data-index="${index}">
                <img src="${image}" alt="${product.name} - Vue ${index + 1}">
            </div>
        `).join('');
        
        // Mettre à jour les écouteurs d'événements pour les miniatures
        document.querySelectorAll('.thumbnail').forEach(thumb => {
            thumb.addEventListener('click', () => {
                const index = thumb.dataset.index;
                mainImage.src = product.images[index];
                document.querySelectorAll('.thumbnail').forEach(t => t.classList.remove('active'));
                thumb.classList.add('active');
            });
        });
    }
    
    // Afficher les couleurs disponibles
    if (product.colors && product.colors.length > 0) {
        productColors.innerHTML = `
            <span>Couleur: </span>
            <div class="color-options">
                ${product.colors.map((color, index) => `
                    <label class="color-option ${index === 0 ? 'selected' : ''}">
                        <input type="radio" name="color" value="${color}" ${index === 0 ? 'checked' : ''}>
                        <span class="color-swatch" style="background-color: ${color.toLowerCase()}" title="${color}"></span>
                    </label>
                `).join('')}
            </div>
        `;
    } else {
        productColors.style.display = 'none';
    }
    
    // Afficher les tailles disponibles
    if (product.sizes && product.sizes.length > 0) {
        productSizes.innerHTML = `
            <span>Taille: </span>
            <div class="size-options">
                ${product.sizes.map((size, index) => `
                    <label class="size-option ${index === 2 ? 'selected' : ''}">
                        <input type="radio" name="size" value="${size}" ${index === 2 ? 'checked' : ''}>
                        <span class="size-value">${size}</span>
                    </label>
                `).join('')}
            </div>
        `;
    } else {
        productSizes.style.display = 'none';
    }
    
    // Afficher les avis
    if (product.reviewCount > 0) {
        renderProductReviews(product.rating, product.reviewCount);
    } else {
        productReviews.innerHTML = '<p>Soyez le premier à laisser un avis sur ce produit.</p>';
    }
    
    // Activer/désactiver le bouton d'ajout au panier
    if (!product.inStock) {
        addToCartBtn.disabled = true;
        addToCartBtn.textContent = 'Rupture de stock';
        addToCartBtn.classList.add('out-of-stock');
    }
}

// Afficher les avis du produit
function renderProductReviews(rating, count) {
    const fullStars = Math.floor(rating);
    const hasHalfStar = rating % 1 >= 0.5;
    const emptyStars = 5 - fullStars - (hasHalfStar ? 1 : 0);
    
    let starsHtml = '';
    
    // Étoiles pleines
    for (let i = 0; i < fullStars; i++) {
        starsHtml += '<i class="fas fa-star"></i>';
    }
    
    // Demi-étoile
    if (hasHalfStar) {
        starsHtml += '<i class="fas fa-star-half-alt"></i>';
    }
    
    // Étoiles vides
    for (let i = 0; i < emptyStars; i++) {
        starsHtml += '<i class="far fa-star"></i>';
    }
    
    productReviews.innerHTML = `
        <div class="rating-summary">
            <div class="stars">
                ${starsHtml}
                <span class="rating-value">${rating.toFixed(1)}</span>
            </div>
            <p class="review-count">${count} avis</p>
            <button class="btn-text">Voir tous les avis</button>
        </div>
        <div class="review-form">
            <h4>Donnez votre avis</h4>
            <div class="rating-input">
                <span>Votre note:</span>
                <div class="star-rating">
                    ${[1, 2, 3, 4, 5].map(star => 
                        `<i class="far fa-star" data-rating="${star}"></i>`
                    ).join('')}
                </div>
            </div>
            <div class="form-group">
                <label for="review-text">Votre avis</label>
                <textarea id="review-text" rows="4" placeholder="Partagez votre expérience avec ce produit..."></textarea>
            </div>
            <button class="btn btn-primary">Publier l'avis</button>
        </div>
    `;
    
    // Ajouter les écouteurs d'événements pour la notation
    document.querySelectorAll('.star-rating i').forEach(star => {
        star.addEventListener('mouseover', (e) => {
            const rating = parseInt(e.target.dataset.rating);
            highlightStars(rating);
        });
        
        star.addEventListener('click', (e) => {
            const rating = parseInt(e.target.dataset.rating);
            // Ici, vous pourriez enregistrer la note sélectionnée
            console.log('Note sélectionnée:', rating);
        });
    });
    
    document.querySelector('.star-rating').addEventListener('mouseleave', () => {
        // Réinitialiser la surbrillance des étoiles
        document.querySelectorAll('.star-rating i').forEach(star => {
            star.classList.remove('fas', 'far');
            star.classList.add('far');
        });
    });
}

// Mettre en surbrillance les étoiles lors du survol
function highlightStars(rating) {
    document.querySelectorAll('.star-rating i').forEach((star, index) => {
        star.classList.remove('fas', 'far');
        if (index < rating) {
            star.classList.add('fas');
        } else {
            star.classList.add('far');
        }
    });
}

// Ajouter au panier
function addToCart() {
    const quantity = parseInt(quantityInput.value) || 1;
    const selectedColor = document.querySelector('input[name="color"]:checked')?.value || null;
    const selectedSize = document.querySelector('input[name="size"]:checked')?.value || null;
    
    // Récupérer les informations du produit
    const product = {
        id: productId,
        name: productTitle.textContent,
        price: parseFloat(productPrice.textContent),
        image: mainImage.src,
        quantity: quantity,
        color: selectedColor,
        size: selectedSize
    };
    
    // Ajouter au panier (dans une application réelle, on utiliserait une fonction de gestion du panier)
    let cart = JSON.parse(localStorage.getItem('cart')) || [];
    const existingItemIndex = cart.findIndex(item => 
        item.id === product.id && 
        item.color === product.color && 
        item.size === product.size
    );
    
    if (existingItemIndex > -1) {
        cart[existingItemIndex].quantity += quantity;
    } else {
        cart.push(product);
    }
    
    localStorage.setItem('cart', JSON.stringify(cart));
    
    // Afficher une notification
    showNotification('Produit ajouté au panier', 'success');
    
    // Mettre à jour le compteur du panier dans le header
    updateCartCount();
}

// Mettre à jour le compteur du panier dans le header
function updateCartCount() {
    const cart = JSON.parse(localStorage.getItem('cart')) || [];
    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
    const cartCount = document.querySelector('.header-cart-count');
    
    if (cartCount) {
        cartCount.textContent = totalItems;
        cartCount.style.display = totalItems > 0 ? 'flex' : 'none';
    }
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
document.addEventListener('DOMContentLoaded', () => {
    if (productId) {
        loadProductDetails();
    } else {
        productDetails.innerHTML = '<p>Aucun produit sélectionné.</p>';
    }
    
    // Gestion du bouton d'ajout au panier
    if (addToCartBtn) {
        addToCartBtn.addEventListener('click', addToCart);
    }
    
    // Gestion de la quantité
    const quantityDecrease = document.querySelector('.quantity-decrease');
    const quantityIncrease = document.querySelector('.quantity-increase');
    
    if (quantityDecrease && quantityInput) {
        quantityDecrease.addEventListener('click', () => {
            let value = parseInt(quantityInput.value) || 1;
            if (value > 1) {
                quantityInput.value = value - 1;
            }
        });
    }
    
    if (quantityIncrease && quantityInput) {
        quantityIncrease.addEventListener('click', () => {
            let value = parseInt(quantityInput.value) || 1;
            quantityInput.value = value + 1;
        });
    }
    
    // Validation de la quantité
    if (quantityInput) {
        quantityInput.addEventListener('change', () => {
            let value = parseInt(quantityInput.value) || 1;
            if (value < 1) value = 1;
            if (value > 99) value = 99;
            quantityInput.value = value;
        });
    }
});
