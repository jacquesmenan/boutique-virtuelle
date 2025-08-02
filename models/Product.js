const mongoose = require('mongoose');

const productSchema = new mongoose.Schema({
    name: {
        type: String,
        required: [true, 'Le nom du produit est requis'],
        trim: true,
        maxlength: [100, 'Le nom ne peut pas dépasser 100 caractères']
    },
    price: {
        type: Number,
        required: [true, 'Le prix est requis'],
        min: [0, 'Le prix ne peut pas être négatif']
    },
    description: {
        type: String,
        required: [true, 'La description est requise']
    },
    image: {
        type: String,
        default: 'default-product.jpg'
    },
    category: {
        type: String,
        required: [true, 'La catégorie est requise'],
        enum: {
            values: ['électronique', 'vêtements', 'maison', 'beauté', 'santé', 'autre'],
            message: 'Veuillez sélectionner une catégorie valide'
        }
    },
    stock: {
        type: Number,
        required: [true, 'Le stock est requis'],
        min: [0, 'Le stock ne peut pas être négatif'],
        default: 0
    },
    rating: {
        type: Number,
        min: [0, 'La note ne peut pas être inférieure à 0'],
        max: [5, 'La note ne peut pas dépasser 5'],
        default: 0
    },
    numReviews: {
        type: Number,
        default: 0
    },
    isFeatured: {
        type: Boolean,
        default: false
    },
    createdAt: {
        type: Date,
        default: Date.now
    }
}, {
    toJSON: { virtuals: true },
    toObject: { virtuals: true }
});

// Index pour les recherches par nom et catégorie
productSchema.index({ name: 'text', category: 'text' });

// Méthode pour obtenir une version simplifiée du produit
productSchema.methods.getSimplified = function() {
    return {
        id: this._id,
        name: this.name,
        price: this.price,
        image: this.image,
        category: this.category,
        rating: this.rating
    };
};

const Product = mongoose.model('Product', productSchema);

module.exports = Product;
