// Gestion du chargement de la page
document.addEventListener('DOMContentLoaded', () => {
    // Afficher le loader
    const loader = document.getElementById('page-loader');
    
    // Simuler un chargement (à remplacer par votre logique de chargement réelle)
    function showLoader() {
        loader.classList.add('active');
    }
    
    function hideLoader() {
        loader.classList.remove('active');
    }
    
    // Cacher le loader une fois que tout est chargé
    window.addEventListener('load', () => {
        setTimeout(hideLoader, 500); // Délai pour éviter le clignotement sur les chargements rapides
    });
    
    // Gestion des animations au défilement
    function checkScroll() {
        const elements = document.querySelectorAll('.fade-in-up:not(.visible)');
        
        elements.forEach(element => {
            const elementTop = element.getBoundingClientRect().top;
            const windowHeight = window.innerHeight;
            
            if (elementTop < windowHeight - 50) {
                element.classList.add('visible');
            }
        });
    }
    
    // Vérifier les animations au chargement et au défilement
    window.addEventListener('scroll', checkScroll);
    window.addEventListener('resize', checkScroll);
    checkScroll(); // Vérifier les éléments visibles au chargement
    
    // Ajouter des effets de survol aux cartes de produits
    const productCards = document.querySelectorAll('.product-card');
    productCards.forEach(card => {
        card.classList.add('fade-in-up');
        
        // Ajouter un délai aléatoire pour un effet d'apparition en cascade
        const delay = Math.random() * 0.5;
        card.style.transitionDelay = `${delay}s`;
    });
    
    // Gestion des transitions fluides entre les pages
    const links = document.querySelectorAll('a:not([target="_blank"]):not([href^="#"]):not([href*="javascript"])');
    
    links.forEach(link => {
        link.addEventListener('click', (e) => {
            // Ne pas intercepter les liens avec des classes spécifiques
            if (link.classList.contains('no-transition') || 
                link.getAttribute('download') || 
                link.getAttribute('target') === '_blank') {
                return;
            }
            
            e.preventDefault();
            const href = link.getAttribute('href');
            
            // Afficher le loader
            showLoader();
            
            // Simuler un chargement de page
            setTimeout(() => {
                window.location.href = href;
            }, 500);
        });
    });
    
    // Fonction pour ajouter une classe de vibration à un élément
    window.shakeElement = (elementId) => {
        const element = document.getElementById(elementId);
        if (element) {
            element.classList.add('shake');
            setTimeout(() => {
                element.classList.remove('shake');
            }, 500);
        }
    };
    
    // Fonction pour afficher une notification
    window.showNotification = (message, type = 'success') => {
        const notification = document.createElement('div');
        notification.className = `notification ${type} slide-in`;
        notification.innerHTML = `
            ${message}
            <button class="notification-close">&times;</button>
        `;
        
        document.body.appendChild(notification);
        
        // Fermer la notification après 3 secondes
        const timer = setTimeout(() => {
            closeNotification(notification);
        }, 3000);
        
        // Fermer la notification au clic sur le bouton
        const closeBtn = notification.querySelector('.notification-close');
        closeBtn.addEventListener('click', () => {
            clearTimeout(timer);
            closeNotification(notification);
        });
    };
    
    function closeNotification(notification) {
        notification.classList.remove('slide-in');
        notification.classList.add('slide-out');
        
        // Supprimer la notification après l'animation
        setTimeout(() => {
            notification.remove();
        }, 300);
    }
});

// Animation de flottement pour les éléments importants
function addFloatingAnimation(element, intensity = 3) {
    element.style.transition = 'transform 3s ease-in-out infinite';
    element.style.animation = `floating ${3 + Math.random()}s ease-in-out infinite`;
    
    const style = document.createElement('style');
    style.textContent = `
        @keyframes floating {
            0% { transform: translateY(0px); }
            50% { transform: translateY(-${intensity}px); }
            100% { transform: translateY(0px); }
        }
    `;
    document.head.appendChild(style);
}

// Animation de pulse pour les appels à l'action
function addPulseAnimation(element) {
    element.style.animation = 'pulse 2s infinite';
    
    const style = document.createElement('style');
    style.textContent = `
        @keyframes pulse {
            0% { transform: scale(1); }
            50% { transform: scale(1.05); }
            100% { transform: scale(1); }
        }
    `;
    document.head.appendChild(style);
}

// Animation de rebond pour les ajouts au panier
function bounceAnimation(element) {
    element.style.animation = 'bounce 0.5s';
    setTimeout(() => {
        element.style.animation = '';
    }, 500);
    
    const style = document.createElement('style');
    style.textContent = `
        @keyframes bounce {
            0%, 100% { transform: scale(1); }
            25% { transform: scale(0.95); }
            50% { transform: scale(1.1); }
            75% { transform: scale(0.98); }
        }
    `;
    document.head.appendChild(style);
}

// Animation de chargement personnalisée
function showCustomLoader(container, message = 'Chargement...') {
    const loaderId = 'custom-loader-' + Math.random().toString(36).substr(2, 9);
    const loaderHTML = `
        <div id="${loaderId}" class="custom-loader">
            <div class="custom-loader-content">
                <div class="custom-loader-spinner"></div>
                <p class="custom-loader-text">${message}</p>
            </div>
        </div>
    `;
    
    container.insertAdjacentHTML('beforeend', loaderHTML);
    
    return {
        hide: () => {
            const loader = document.getElementById(loaderId);
            if (loader) {
                loader.style.opacity = '0';
                setTimeout(() => loader.remove(), 300);
            }
        }
    };
}

// Animation de transition de page améliorée
function enhancePageTransitions() {
    // Ajouter des classes de transition aux liens
    document.querySelectorAll('a').forEach(link => {
        if (link.href && !link.href.startsWith('#')) {
            link.style.transition = 'all 0.3s ease';
            link.addEventListener('mouseover', () => {
                link.style.transform = 'translateY(-2px)';
                link.style.opacity = '0.8';
            });
            link.addEventListener('mouseout', () => {
                link.style.transform = 'translateY(0)';
                link.style.opacity = '1';
            });
        }
    });
}

// Initialisation des animations
document.addEventListener('DOMContentLoaded', () => {
    // Appliquer l'animation de flottement aux éléments importants
    document.querySelectorAll('.featured-product, .special-offer').forEach(el => {
        addFloatingAnimation(el);
    });
    
    // Appliquer l'animation de pulse aux boutons d'action
    document.querySelectorAll('.cta-button, .add-to-cart').forEach(btn => {
        addPulseAnimation(btn);
    });
    
    // Améliorer les transitions de page
    enhancePageTransitions();
    
    // Ajouter des animations aux éléments au défilement
    const animateOnScroll = () => {
        const elements = document.querySelectorAll('.animate-on-scroll');
        elements.forEach(el => {
            const elementTop = el.getBoundingClientRect().top;
            const windowHeight = window.innerHeight;
            
            if (elementTop < windowHeight - 100) {
                el.classList.add('animated');
            }
        });
    };
    
    window.addEventListener('scroll', animateOnScroll);
    animateOnScroll(); // Vérifier les éléments visibles au chargement
});

// Exporter les fonctions pour une utilisation globale
window.Animations = {
    bounce: bounceAnimation,
    showLoader: showCustomLoader,
    float: addFloatingAnimation,
    pulse: addPulseAnimation
};

// Fonction pour faire défiler vers le haut en douceur
window.scrollToTop = () => {
    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });
};

// Fonction pour faire défiler vers un élément en douceur
window.scrollToElement = (elementId, offset = 80) => {
    const element = document.getElementById(elementId);
    if (element) {
        const elementPosition = element.getBoundingClientRect().top + window.pageYOffset;
        window.scrollTo({
            top: elementPosition - offset,
            behavior: 'smooth'
        });
    }
};
