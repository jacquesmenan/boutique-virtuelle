// Effet de défilement pour le header
window.addEventListener('DOMContentLoaded', function() {
    const header = document.querySelector('header');
    
    // Vérifier la position de défilement au chargement
    if (window.scrollY > 50) {
        header.classList.add('scrolled');
    }
    
    // Ajouter l'écouteur d'événement de défilement
    window.addEventListener('scroll', function() {
        if (window.scrollY > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    });
});