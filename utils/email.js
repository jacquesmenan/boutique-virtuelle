const nodemailer = require('nodemailer');
const pug = require('pug');
const { convert } = require('html-to-text');
const config = require('../config/config');
const logger = require('./logger');

class Email {
    constructor(user, url) {
        this.to = user.email;
        this.firstName = user.name?.split(' ')[0] || 'Utilisateur';
        this.url = url;
        this.from = `E-commerce Pro <${config.email.from}>`;
    }

    // Créer un transporteur réutilisable
    newTransport() {
        if (config.nodeEnv === 'production') {
            // Utiliser SendGrid pour la production
            return nodemailer.createTransport({
                service: 'SendGrid',
                auth: {
                    user: config.email.user,
                    pass: config.email.pass
                }
            });
        }

        // Utiliser Mailtrap pour le développement
        return nodemailer.createTransport({
            host: config.email.host,
            port: config.email.port,
            secure: config.email.secure,
            auth: {
                user: config.email.user,
                pass: config.email.pass
            }
        });
    }

    // Envoyer l'email avec un template
    async send(template, subject) {
        try {
            // 1) Rendre le template HTML basé sur un template Pug
            const html = pug.renderFile(
                `${__dirname}/../views/emails/${template}.pug`,
                {
                    firstName: this.firstName,
                    url: this.url,
                    subject
                }
            );

            // 2) Définir les options de l'email
            const mailOptions = {
                from: this.from,
                to: this.to,
                subject,
                html,
                text: convert(html, { wordwrap: 130 })
            };

            // 3) Créer un transport et envoyer l'email
            await this.newTransport().sendMail(mailOptions);
            logger.info(`Email envoyé à ${this.to}`);
        } catch (error) {
            logger.error(`Erreur lors de l'envoi de l'email à ${this.to}: ${error.message}`);
            throw new Error(`Erreur lors de l'envoi de l'email: ${error.message}`);
        }
    }

    // Méthodes spécifiques pour différents types d'emails
    async sendWelcome() {
        await this.send('welcome', 'Bienvenue sur E-commerce Pro !');
    }

    async sendPasswordReset() {
        await this.send(
            'passwordReset',
            'Votre lien de réinitialisation de mot de passe (valable 10 minutes)'
        );
    }

    async sendOrderConfirmation(order) {
        const html = pug.renderFile(
            `${__dirname}/../views/emails/orderConfirmation.pug`,
            {
                firstName: this.firstName,
                order,
                subject: 'Confirmation de commande'
            }
        );

        const mailOptions = {
            from: this.from,
            to: this.to,
            subject: 'Confirmation de commande',
            html,
            text: convert(html, { wordwrap: 130 })
        };

        await this.newTransport().sendMail(mailOptions);
    }

    async sendAccountDeletionConfirmation() {
        await this.send(
            'accountDeletion',
            'Votre compte a été supprimé avec succès'
        );
    }
}

// Fonction utilitaire pour envoyer un email de réinitialisation de mot de passe
exports.sendPasswordResetEmail = async (user, resetToken) => {
    try {
        const resetURL = `${config.appUrl}/reset-password/${resetToken}`;
        const email = new Email(user, resetURL);
        await email.sendPasswordReset();
        return { success: true };
    } catch (error) {
        logger.error(`Erreur lors de l'envoi de l'email de réinitialisation: ${error.message}`);
        return { success: false, error: error.message };
    }
};

// Fonction utilitaire pour envoyer un email de bienvenue
exports.sendWelcomeEmail = async (user) => {
    try {
        const url = `${config.appUrl}/profile`;
        const email = new Email(user, url);
        await email.sendWelcome();
        return { success: true };
    } catch (error) {
        logger.error(`Erreur lors de l'envoi de l'email de bienvenue: ${error.message}`);
        return { success: false, error: error.message };
    }
};

// Fonction utilitaire pour envoyer une confirmation de commande
exports.sendOrderConfirmationEmail = async (user, order) => {
    try {
        const email = new Email(user, `${config.appUrl}/orders/${order._id}`);
        await email.sendOrderConfirmation(order);
        return { success: true };
    } catch (error) {
        logger.error(`Erreur lors de l'envoi de la confirmation de commande: ${error.message}`);
        return { success: false, error: error.message };
    }
};

// Fonction utilitaire pour confirmer la suppression de compte
exports.sendAccountDeletionEmail = async (user) => {
    try {
        const email = new Email(user, config.appUrl);
        await email.sendAccountDeletionConfirmation();
        return { success: true };
    } catch (error) {
        logger.error(`Erreur lors de l'envoi de la confirmation de suppression de compte: ${error.message}`);
        return { success: false, error: error.message };
    }
};
