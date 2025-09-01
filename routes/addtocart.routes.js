const express = require('express');
const router = express.Router();
const { addToCart, getCart } = require('../controllers/addtocart.controller');

// Route to add an item to the cart
router.post('/add-to-cart', addToCart);

// Route to get the cart view
router.get('/addtocart', getCart);

module.exports = router;
