const express = require('express');
const router = express.Router();
const Product = require('../controllers/product.controller'); // Import your Product model or data access layer
const Category = require('../controllers/category.controller'); // Import your Category model or data access layer

// Route handler for rendering the homepage
router.get('/homepage', async (req, res) => {
    try {
        // Fetch products data from your database or any other source
        const products = await Product.find();

        // Fetch categories data from your database
        const categories = await Category.find();

        // Transform categories to include URL-friendly routes
        const categoriesWithRoutes = categories.map(category => ({
            ...category.toObject(),
            route: category.category_name.toLowerCase().replace(/ /g, '-')
        }));

        // Fetch the username from the authenticated user
        const username = req.user.username; // Assuming user information is available in the request

        // Render the homepage.ejs template with the fetched data
        res.render('homepage', { products, categories: categoriesWithRoutes, username });
    } catch (err) {
        console.error(err);
        res.status(500).send('Internal Server Error');
    }
});

// Route handler for fetching products
router.get('/product', async (req, res) => {
    try {
        // Fetch products from your database
        const products = await Product.find();

        // Render the product-selection.ejs template and pass the products data
        res.render('product-selection', { products });
    } catch (error) {
        console.error("Error fetching products:", error);
        res.status(500).json({ error: "Internal server error" });
    }
});

module.exports = router;
