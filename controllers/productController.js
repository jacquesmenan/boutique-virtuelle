const Product = require('../models/Product');
const asyncHandler = require('express-async-handler');

// @desc    Récupérer tous les produits
// @route   GET /api/products
// @access  Public
exports.getProducts = asyncHandler(async (req, res) => {
    const pageSize = 10;
    const page = Number(req.query.pageNumber) || 1;
    
    const keyword = req.query.keyword ? {
        $or: [
            { name: { $regex: req.query.keyword, $options: 'i' } },
            { category: { $regex: req.query.keyword, $options: 'i' } }
        ]
    } : {};

    const count = await Product.countDocuments({ ...keyword });
    const products = await Product.find({ ...keyword })
        .limit(pageSize)
        .skip(pageSize * (page - 1));

    res.json({ 
        products, 
        page, 
        pages: Math.ceil(count / pageSize),
        total: count
    });
});

// @desc    Récupérer un produit par son ID
// @route   GET /api/products/:id
// @access  Public
exports.getProductById = asyncHandler(async (req, res) => {
    const product = await Product.findById(req.params.id);
    
    if (product) {
        res.json(product);
    } else {
        res.status(404);
        throw new Error('Produit non trouvé');
    }
});

// @desc    Créer un produit
// @route   POST /api/products
// @access  Admin
exports.createProduct = asyncHandler(async (req, res) => {
    const { name, price, description, image, category, countInStock } = req.body;
    
    const product = new Product({
        name,
        price,
        user: req.user._id,
        image: image || '/images/default.jpg',
        category,
        countInStock,
        description,
    });

    const createdProduct = await product.save();
    res.status(201).json(createdProduct);
});

// @desc    Mettre à jour un produit
// @route   PUT /api/products/:id
// @access  Admin
exports.updateProduct = asyncHandler(async (req, res) => {
    const { name, price, description, image, category, countInStock } = req.body;

    const product = await Product.findById(req.params.id);

    if (product) {
        product.name = name || product.name;
        product.price = price || product.price;
        product.description = description || product.description;
        product.image = image || product.image;
        product.category = category || product.category;
        product.countInStock = countInStock || product.countInStock;

        const updatedProduct = await product.save();
        res.json(updatedProduct);
    } else {
        res.status(404);
        throw new Error('Produit non trouvé');
    }
});

// @desc    Supprimer un produit
// @route   DELETE /api/products/:id
// @access  Admin
exports.deleteProduct = asyncHandler(async (req, res) => {
    const product = await Product.findById(req.params.id);

    if (product) {
        await product.remove();
        res.json({ message: 'Produit supprimé' });
    } else {
        res.status(404);
        throw new Error('Produit non trouvé');
    }
});

// @desc    Créer un avis
// @route   POST /api/products/:id/reviews
// @access  Private
exports.createProductReview = asyncHandler(async (req, res) => {
    const { rating, comment } = req.body;

    const product = await Product.findById(req.params.id);

    if (product) {
        const alreadyReviewed = product.reviews.find(
            r => r.user.toString() === req.user._id.toString()
        );

        if (alreadyReviewed) {
            res.status(400);
            throw new Error('Vous avez déjà donné votre avis sur ce produit');
        }

        const review = {
            name: req.user.name,
            rating: Number(rating),
            comment,
            user: req.user._id,
        };

        product.reviews.push(review);
        product.numReviews = product.reviews.length;
        product.rating =
            product.reviews.reduce((acc, item) => item.rating + acc, 0) / product.reviews.length;

        await product.save();
        res.status(201).json({ message: 'Avis ajouté' });
    } else {
        res.status(404);
        throw new Error('Produit non trouvé');
    }
});

// @desc    Récupérer les produits en vedette
// @route   GET /api/products/featured
// @access  Public
exports.getFeaturedProducts = asyncHandler(async (req, res) => {
    const products = await Product.find({ isFeatured: true }).limit(8);
    res.json(products);
});
