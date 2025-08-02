# Configuration et utilisation du système d'emails

Ce document explique comment configurer et utiliser le système d'emails transactionnels de l'application E-commerce Pro.

## Configuration requise

### Variables d'environnement

Assurez-vous d'avoir configuré les variables d'environnement nécessaires dans votre fichier `.env` :

```env
# Email - Développement (Mailtrap)
MAILTRAP_HOST=smtp.mailtrap.io
MAILTRAP_PORT=2525
MAILTRAP_USER=votre_user_mailtrap
MAILTRAP_PASS=votre_pass_mailtrap

# Email - Production (SendGrid)
SENDGRID_USERNAME=apikey
SENDGRID_API_KEY=votre_cle_api_sendgrid

# Email - Général
EMAIL_FROM="E-commerce Pro <noreply@ecommerce-pro.fr>"
EMAIL_REPLY_TO=support@ecommerce-pro.fr
```

### Installation des dépendances

Assurez-vous d'avoir installé les dépendances requises :

```bash
npm install nodemailer pug html-to-text
```

## Configuration

### Configuration de base

Le fichier `config/email.js` contient la configuration complète du système d'emails. Il gère automatiquement la configuration en fonction de l'environnement (développement ou production).

### Templates d'emails

Les templates d'emails sont stockés dans le dossier `views/emails/` et utilisent le moteur de template Pug. Les templates disponibles sont :

- `welcome.pug` : Email de bienvenue
- `passwordReset.pug` : Réinitialisation de mot de passe
- `orderConfirmation.pug` : Confirmation de commande
- `accountDeletion.pug` : Confirmation de suppression de compte

## Utilisation

### Envoyer un email de bienvenue

```javascript
const { sendWelcomeEmail } = require('../utils/email');

// Utilisateur nouvellement inscrit
const user = {
  name: 'John Doe',
  email: 'john@example.com'
};

// Envoyer l'email de bienvenue
await sendWelcomeEmail(user);
```

### Envoyer un email de réinitialisation de mot de passe

```javascript
const { sendPasswordResetEmail } = require('../utils/email');

// Utilisateur demandant une réinitialisation
const user = {
  name: 'John Doe',
  email: 'john@example.com'
};

// Token de réinitialisation (généré avec crypto ou une bibliothèque similaire)
const resetToken = 'votre_token_securise';

// Envoyer l'email de réinitialisation
await sendPasswordResetEmail(user, resetToken);
```

### Envoyer une confirmation de commande

```javascript
const { sendOrderConfirmationEmail } = require('../utils/email');

// Utilisateur ayant passé commande
const user = {
  name: 'John Doe',
  email: 'john@example.com'
};

// Détails de la commande
const order = {
  _id: '12345',
  orderNumber: 'CMD-2023-001',
  createdAt: new Date(),
  items: [
    { name: 'Produit 1', quantity: 2, price: 29.99 },
    { name: 'Produit 2', quantity: 1, price: 49.99 }
  ],
  subtotal: 109.97,
  shippingCost: 9.99,
  total: 119.96,
  shippingAddress: {
    name: 'John Doe',
    street: '123 Rue Exemple',
    postalCode: '75000',
    city: 'Paris',
    country: 'France'
  }
};

// Envoyer la confirmation de commande
await sendOrderConfirmationEmail(user, order);
```

## Personnalisation

### Créer un nouveau template d'email

1. Créez un nouveau fichier `.pug` dans le dossier `views/emails/`
2. Utilisez les variables passées au template (comme `firstName`, `url`, etc.)
3. Ajoutez des styles en ligne pour une meilleure compatibilité entre clients email

### Modifier les paramètres d'envoi

Vous pouvez modifier les paramètres d'envoi dans le fichier `config/email.js`. Les options disponibles incluent :

- Configuration SMTP pour le développement (Mailtrap)
- Configuration pour la production (SendGrid)
- Délais d'expiration des jetons
- Limites de débit
- Chemins des templates

## Dépannage

### Emails non reçus

1. Vérifiez les logs du serveur pour les erreurs d'envoi
2. Vérifiez votre dossier de courrier indésirable
3. Assurez-vous que les variables d'environnement sont correctement définies
4. En développement, vérifiez votre boîte Mailtrap

### Problèmes de formatage

1. Utilisez des styles en ligne pour une meilleure compatibilité
2. Testez vos emails sur différents clients (Gmail, Outlook, etc.)
3. Vérifiez que les images et les liens utilisent des URLs absolues

## Sécurité

- Ne stockez jamais de mots de passe ou de clés API directement dans le code
- Utilisez toujours HTTPS pour les liens dans les emails
- Validez et nettoyez toutes les entrées utilisateur avant de les inclure dans les emails
- Limitez le taux d'envoi d'emails pour éviter le spam
