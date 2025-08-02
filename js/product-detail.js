// Variables globales
let currentProduct = null;
let comments = [];
const productId = new URLSearchParams(window.location.search).get('id');

// Éléments DOM
const mainImage = document.getElementById('main-product-image');
const productTitle = document.getElementById('product-title');
const productPrice = document.getElementById('product-price');
const productDescription = document.getElementById('product-description');
const commentsList = document.getElementById('comments-list');
const commentText = document.getElementById('comment-text');
const ratingStars = document.querySelectorAll('.rating-stars i');
const submitComment = document.querySelector('.submit-comment');
const cartIcon = document.querySelector('.cart-icon');
const cartCount = document.querySelector('.cart-count');

// Initialisation
async function init() {
    try {
        // Charger les produits
        const products = await loadProducts();
        currentProduct = products.find(p => p.id === parseInt(productId));
        
        if (!currentProduct) {
            showError('Produit non trouvé');
            return;
        }
        
        // Charger les commentaires
        comments = await loadComments(productId);
        
        // Afficher les informations du produit
        displayProductDetails();
        
        // Afficher les commentaires
        displayComments();
        
        // Initialiser les événements
        initEvents();
    } catch (error) {
        showError('Erreur lors du chargement du produit');
        console.error(error);
    }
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

// Charger les commentaires
function loadComments(productId) {
    // En production, utiliser une API
    const storedComments = JSON.parse(localStorage.getItem('comments') || '[]');
    return storedComments.filter(comment => comment.productId === productId);
}

// Afficher les détails du produit
function displayProductDetails() {
    // Mettre à jour les images
    mainImage.src = currentProduct.image;
    
    // Mettre à jour les informations
    productTitle.textContent = currentProduct.name;
    productPrice.textContent = formatPrice(currentProduct.price);
    productDescription.textContent = currentProduct.description;
    
    // Initialiser les étoiles de notation
    const rating = Math.floor(currentProduct.rating || 0);
    ratingStars.forEach((star, index) => {
        star.classList.toggle('active', index < rating);
    });
}

// Afficher les commentaires
function displayComments() {
    commentsList.innerHTML = '';
    
    if (comments.length === 0) {
        commentsList.innerHTML = '<p class="no-comments">Aucun commentaire pour ce produit</p>';
        return;
    }
    
    comments.forEach(comment => {
        const commentElement = createCommentElement(comment);
        commentsList.appendChild(commentElement);
    });
}

// Créer un élément de commentaire
function createCommentElement(comment) {
    const commentElement = document.createElement('div');
    commentElement.className = 'comment';
    
    const date = new Date(comment.date).toLocaleDateString('fr-FR', {
        year: 'numeric',
        month: 'long',
        day: 'numeric',
        hour: '2-digit',
        minute: '2-digit'
    });
    
    commentElement.innerHTML = `
        <div class="comment-avatar">${comment.author[0]}</div>
        <div class="comment-content">
            <div class="comment-header">
                <span class="comment-author">${comment.author}</span>
                <span class="comment-date">${date}</span>
            </div>
            <div class="comment-rating">
                ${createStars(comment.rating)}
            </div>
            <p class="comment-text">${comment.text}</p>
            <div class="comment-actions">
                <button class="like-comment" data-id="${comment.id}">
                    <i class="fas fa-thumbs-up"></i>
                    ${comment.likes || 0}
                </button>
                <button class="dislike-comment" data-id="${comment.id}">
                    <i class="fas fa-thumbs-down"></i>
                    ${comment.dislikes || 0}
                </button>
                <button class="reply-comment" data-id="${comment.id}">
                    <i class="fas fa-reply"></i>
                    Répondre
                </button>
            </div>
            ${createReplies(comment.replies || [])}
        </div>
    `;
    
    return commentElement;
}

// Créer les étoiles de notation
function createStars(rating) {
    const stars = [];
    for (let i = 0; i < 5; i++) {
        stars.push(`<i class="fas fa-star ${i < rating ? 'active' : ''}"></i>`);
    }
    return stars.join('');
}

// Créer les réponses
function createReplies(replies) {
    if (replies.length === 0) return '';
    
    return `
        <div class="comment-replies">
            ${replies.map(reply => `
                <div class="comment reply">
                    <div class="comment-avatar">${reply.author[0]}</div>
                    <div class="comment-content">
                        <div class="comment-header">
                            <span class="comment-author">${reply.author}</span>
                            <span class="comment-date">${new Date(reply.date).toLocaleDateString('fr-FR')}</span>
                        </div>
                        <p class="comment-text">${reply.text}</p>
                    </div>
                </div>
            `).join('')}
        </div>
    `;
}

// Initialiser les événements
function initEvents() {
    // Gérer la sélection de la note
    ratingStars.forEach((star, index) => {
        star.addEventListener('click', () => {
            // En production, envoyer la note à l'API
            console.log(`Note: ${index + 1}`);
        });
    });

    // Soumettre un commentaire
    submitComment.addEventListener('click', handleCommentSubmit);

    // Gérer les likes/dislikes
    commentsList.addEventListener('click', (e) => {
        if (e.target.closest('.like-comment')) {
            handleLike(e);
        } else if (e.target.closest('.dislike-comment')) {
            handleDislike(e);
        }
    });

    // Répondre à un commentaire
    commentsList.addEventListener('click', (e) => {
        if (e.target.closest('.reply-comment')) {
            handleReply(e);
        }
    });

    // Panier
    cartIcon.addEventListener('click', () => {
        // Ouvrir le panier
    });
}

// Gérer la soumission d'un commentaire
async function handleCommentSubmit(e) {
    e.preventDefault();
    
    const text = commentText.value.trim();
    const rating = Array.from(ratingStars)
        .filter(star => star.classList.contains('active'))
        .length;
    
    if (!text) {
        showError('Veuillez écrire un commentaire');
        return;
    }
    
    try {
        // Créer le commentaire
        const newComment = {
            id: Date.now(),
            productId: productId,
            author: 'Utilisateur', // En production, utiliser l'ID de l'utilisateur
            text: text,
            rating: rating,
            date: new Date().toISOString(),
            likes: 0,
            dislikes: 0,
            replies: []
        };
        
        // Sauvegarder le commentaire
        comments.push(newComment);
        saveComments();
        
        // Afficher le commentaire
        const commentElement = createCommentElement(newComment);
        commentsList.insertBefore(commentElement, commentsList.firstChild);
        
        // Réinitialiser le formulaire
        commentText.value = '';
        ratingStars.forEach(star => star.classList.remove('active'));
        
        showNotification('Commentaire publié avec succès');
    } catch (error) {
        showError('Erreur lors de la publication du commentaire');
        console.error(error);
    }
}

// Gérer les likes
function handleLike(e) {
    const commentId = e.target.closest('.like-comment').dataset.id;
    const comment = comments.find(c => c.id === parseInt(commentId));
    
    if (comment) {
        comment.likes = (comment.likes || 0) + 1;
        saveComments();
        displayComments();
    }
}

// Gérer les dislikes
function handleDislike(e) {
    const commentId = e.target.closest('.dislike-comment').dataset.id;
    const comment = comments.find(c => c.id === parseInt(commentId));
    
    if (comment) {
        comment.dislikes = (comment.dislikes || 0) + 1;
        saveComments();
        displayComments();
    }
}

// Gérer les réponses
function handleReply(e) {
    const commentId = e.target.closest('.reply-comment').dataset.id;
    const comment = comments.find(c => c.id === parseInt(commentId));
    
    if (comment) {
        // Afficher le formulaire de réponse
        const replyForm = document.createElement('div');
        replyForm.className = 'reply-form';
        replyForm.innerHTML = `
            <input type="text" placeholder="Écrire une réponse...">
            <button>Envoyer</button>
        `;
        
        // Ajouter le formulaire après le commentaire
        const commentElement = commentsList.querySelector(`[data-id="${commentId}"]`);
        commentElement.appendChild(replyForm);
        
        // Gérer la soumission de la réponse
        replyForm.querySelector('button').addEventListener('click', () => {
            const replyText = replyForm.querySelector('input').value.trim();
            if (replyText) {
                const reply = {
                    id: Date.now(),
                    author: 'Utilisateur',
                    text: replyText,
                    date: new Date().toISOString()
                };
                
                comment.replies = comment.replies || [];
                comment.replies.push(reply);
                saveComments();
                displayComments();
            }
        });
    }
}

// Sauvegarder les commentaires
function saveComments() {
    localStorage.setItem('comments', JSON.stringify(comments));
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

// Initialisation au chargement de la page
document.addEventListener('DOMContentLoaded', init);
