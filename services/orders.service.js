const { query } = require("../database/db");

/**
 * Retrieves all orders from the database.
 * @returns {Array} An array of order objects.
 */
const getOrders = async () => {
    try {
        const sql = `SELECT * FROM orders`;
        const orders = await query(sql);
        return orders;
    } catch (error) {
        console.error("Error retrieving orders:", error);
        throw new Error("Failed to retrieve orders from the database.");
    }
};

/**
 * Retrieves an order by its ID from the database.
 * @param {number} orderId - The ID of the order to retrieve.
 * @returns {Object} The order object.
 * @throws {Error} If the order with the provided ID is not found.
 */
const getOrderById = async (orderId) => {
    try {
        const sql = `SELECT * FROM orders WHERE orderId = ?`;
        const order = await query(sql, [orderId]);

        if (order.length === 0) {
            throw new Error("Order not found");
        }

        return order[0];
    } catch (error) {
        console.error("Error retrieving order by ID:", error);
        throw new Error("Failed to retrieve order from the database.");
    }
};

/**
 * Inserts a new order into the database.
 * @param {Object} orderData - The data of the new order to insert.
 * @returns {number} The ID of the newly inserted order.
 */
const insertOrder = async (order_id) => {
    try {
        const sql = `INSERT INTO orders (order_id) VALUES (?) `;
        const result = await query(sql, [order_id]);
        return result;
    } catch (error) {
        console.error("Error inserting order:", error);
        throw new Error("Failed to insert order into the database.");
    }
};

/**
 * Updates an existing order in the database.
 * @param {number} orderId - The ID of the order to update.
 * @param {Object} orderData - The updated data of the order.
 * @returns {boolean} A boolean indicating whether the update was successful.
 */
const updateOrder = async (orderId, date, totalAmount) => {
    try {
        const sql = `UPDATE orders SET date = ? AND totalAmount = ? WHERE orderId = ?`;
        const result = await query(sql, [date, totalAmount, orderId]);
        return result.affectedRows > 0;
    } catch (error) {
        console.error("Error updating order:", error);
        throw new Error("Failed to update order in the database.");
    }
};

/**
 * Deletes an order from the database.
 * @param {number} orderId - The ID of the order to delete.
 * @returns {boolean} A boolean indicating whether the deletion was successful.
 */
const deleteOrder = async (orderId) => {
    try {
        const sql = `DELETE FROM orders WHERE orderId = ?`;
        const result = await query(sql, [orderId]);
        return result.affectedRows > 0;
    } catch (error) {
        console.error("Error deleting order:", error);
        throw new Error("Failed to delete order from the database.");
    }
};

module.exports = {
    getOrders,
    getOrderById,
    insertOrder,
    updateOrder,
    deleteOrder,
};
