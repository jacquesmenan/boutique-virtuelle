require('dotenv').config();
const { 
    sendWelcomeEmail, 
    sendPasswordResetEmail, 
    sendOrderConfirmationEmail,
    sendAccountDeletionEmail 
} = require('../utils/email');

// Données de test
const testUser = {
    name: 'Jean Dupont',
    email: process.env.TEST_EMAIL || 'test@example.com'
};

const testOrder = {
    _id: 'test123',
    orderNumber: 'CMD-TEST-001',
    createdAt: new Date(),
    items: [
        { name: 'T-shirt E-commerce Pro', quantity: 2, price: 29.99 },
        { name: 'Casque audio sans fil', quantity: 1, price: 89.99 }
    ],
    subtotal: 149.97,
    shippingCost: 4.99,
    total: 154.96,
    shippingAddress: {
        name: 'Jean Dupont',
        street: '123 Rue du Test',
        postalCode: '75001',
        city: 'Paris',
        country: 'France'
    }
};

// Fonction de test
async function testEmailSystem() {
    console.log('Démarrage des tests du système d\'emails...\n');
    
    try {
        // Test 1: Email de bienvenue
        console.log('Test 1: Envoi de l\'email de bienvenue...');
        await sendWelcomeEmail(testUser);
        console.log('✅ Email de bienvenue envoyé avec succès!\n');
        
        // Test 2: Email de réinitialisation de mot de passe
        console.log('Test 2: Envoi de l\'email de réinitialisation de mot de passe...');
        const resetToken = 'test-reset-token-123456';
        await sendPasswordResetEmail(testUser, resetToken);
        console.log('✅ Email de réinitialisation envoyé avec succès!\n');
        
        // Test 3: Email de confirmation de commande
        console.log('Test 3: Envoi de l\'email de confirmation de commande...');
        await sendOrderConfirmationEmail(testUser, testOrder);
        console.log('✅ Email de confirmation de commande envoyé avec succès!\n');
        
        // Test 4: Email de suppression de compte
        console.log('Test 4: Envoi de l\'email de suppression de compte...');
        await sendAccountDeletionEmail(testUser);
        console.log('✅ Email de suppression de compte envoyé avec succès!\n');
        
        console.log('🎉 Tous les tests d\'emails ont été exécutés avec succès!');
        console.log('Vérifiez votre boîte mail (et les dossiers de courrier indésirable).');
        
    } catch (error) {
        console.error('❌ Erreur lors des tests d\'emails:', error);
        process.exit(1);
    }
}

// Exécution des tests
if (require.main === module) {
    testEmailSystem();
}
