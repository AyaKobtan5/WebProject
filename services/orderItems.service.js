const { query } = require("../database/db");

/**
 * Retrieves all order items from the database.
 * @returns {Array} An array of order item objects.
 * @throws {Error} If an error occurs while retrieving order items.
 */
exports.getAllOrderItems = async () => {
    try {
        const tableName = "orderItems";
        const sql = `SELECT * FROM ${tableName}`;
        const result = await query(sql);
        return result;
    } catch (error) {
        console.error("Error retrieving order items:", error);
        throw new Error("Failed to retrieve order items from the database.");
    }
};

/**
 * Retrieves an order item by its ID from the database.
 * @param {number} orderItemId - The ID of the order item to retrieve.
 * @returns {Object} The order item object.
 * @throws {Error} If the order item with the provided ID is not found.
 */
exports.getOrderItemById = async (orderItemId) => {
    try {
        const tableName = "orderItems";
        const sql = `SELECT * FROM ${tableName} WHERE order_items_id = ?`;
        const result = await query(sql, [orderItemId]);

        if (result.length === 0) {
            throw new Error("Order item not found");
        }

        return result[0];
    } catch (error) {
        console.error("Error retrieving order item by ID:", error);
        throw new Error("Failed to retrieve order item from the database.");
    }
};

/**
 * Inserts a new order item into the database.
 * @param {Object} orderItemData - The data of the new order item to insert.
 * @returns {number} The ID of the newly inserted order item.
 * @throws {Error} If an error occurs while inserting the order item.
 */
exports.insertOrderItem = async (unit_price) => {
    try {
        const tableName = "orderItems";
        const sql = `INSERT INTO ${tableName} (unit_price) VALUES (?)`;
        const result = await query(sql, [unit_price]);
        return result.insertId;
    } catch (error) {
        console.error("Error inserting order item:", error);
        throw new Error("Failed to insert order item into the database.");
    }
};

/**
 * Updates an existing order item in the database.
 * @param {number} orderItemId - The ID of the order item to update.
 * @param {Object} orderItemData - The updated data of the order item.
 * @returns {boolean} A boolean indicating whether the update was successful.
 * @throws {Error} If an error occurs while updating the order item.
 */
exports.updateOrderItem = async (orderItemId, orderItemData) => {
    try {
        const tableName = "orderItems";
        const sql = `UPDATE ${tableName} SET unit_price = ? WHERE order_items_id = ?`;
        const result = await query(sql, [orderItemData.unit_price, orderItemId]);
        return result.affectedRows > 0;
    } catch (error) {
        console.error("Error updating order item:", error);
        throw new Error("Failed to update order item in the database.");
    }
};

/**
 * Deletes an order item from the database.
 * @param {number} orderItemId - The ID of the order item to delete.
 * @returns {boolean} A boolean indicating whether the deletion was successful.
 * @throws {Error} If an error occurs while deleting the order item.
 */
exports.deleteOrderItem = async (orderItemId) => {
    try {
        const tableName = "orderItems";
        const sql = `DELETE FROM ${tableName} WHERE order_items_id = ?`;
        const result = await query(sql, [orderItemId]);
        return result.affectedRows > 0;
    } catch (error) {
        console.error("Error deleting order item:", error);
        throw new Error("Failed to delete order item from the database.");
    }
};
