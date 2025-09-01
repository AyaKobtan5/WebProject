const { getProductById } = require('../services/product.service'); 
const { addCartItem, getCartItems } = require('../services/addtocart.service'); 

// Function to add an item to the cart
const addToCart = async (req, res) => {
    const { productId, quantity } = req.body;
    const userId = req.user.id; //  user info

    try {
        // Fetch product details
        const product = await getProductById(productId);
        if (!product) {
            return res.status(404).json({ error: "Product not found" });
        }

        // Add item to the cart
        await addCartItem(userId, productId, quantity);

        // Redirect to the cart view
        res.redirect('/cart');
    } catch (error) {
        console.error("Error adding item to cart:", error);
        res.status(500).json({ error: "Internal server error" });
    }
};

// Function to get the cart view
const getCart = async (req, res) => {
    const userId = req.user.id; //  user info 

    try {
        // Fetch cart items
        const cartItems = await getCartItems(userId);

        // Calculate the total
        const cartTotal = cartItems.reduce((total, item) => total + item.unit_price * item.quantity, 0);

        // Render the cart view with the cart items and total
        res.render('addtocart', { orderItems: cartItems, cartTotal });
    } catch (error) {
        console.error("Error retrieving cart:", error);
        res.status(500).json({ error: "Internal server error" });
    }
};

module.exports = {
    addToCart,
    getCart
};
