const { query } = require("../database/db");

/**
 * Adds an item to the cart.
 * @param {number} userId - The ID of the user.
 * @param {number} productId - The ID of the product.
 * @param {number} quantity - The quantity to add.
 * @returns {Promise<void>}
 */
const addCartItem = async (userId, productId, quantity) => {
    try {
        const sql = `INSERT INTO cart (user_id, product_id, quantity) VALUES (?, ?, ?) ON DUPLICATE KEY UPDATE quantity = quantity + VALUES(quantity)`;
        await query(sql, [userId, productId, quantity]);
    } catch (error) {
        console.error("Error adding item to cart:", error);
        throw new Error("Failed to add item to cart.");
    }
};

/**
 * Retrieves all items in the user's cart.
 * @param {number} userId - The ID of the user.
 * @returns {Promise<Array>} An array of cart items.
 */
const getCartItems = async (userId) => {
    try {
        const sql = `SELECT c.*, p.product_name, p.unit_price FROM cart c JOIN product p ON c.product_id = p.product_id WHERE c.user_id = ?`;
        const result = await query(sql, [userId]);
        return result;
    } catch (error) {
        console.error("Error retrieving cart items:", error);
        throw new Error("Failed to retrieve cart items.");
    }
};

module.exports = {
    addCartItem,
    getCartItems
};
