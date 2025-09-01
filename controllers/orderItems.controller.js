const { getOrderItems, getOrderItemById, updateOrderItem, insertOrderItem, deleteOrderItem } = require('../services/orderItems.service');
const { validationResult } = require('express-validator');

/**
 * Controller function to retrieve all order items.
 * @param {Object} req - The request object.
 * @param {Object} res - The response object.
 * @returns {Object} - Returns an array of order items.
 */
const getAllOrderItems = async (req, res) => {
    try {
        // Fetch all order items from the database
        const orderItems = await getOrderItems();
        // Send the retrieved order items as a JSON response
        res.status(200).json(orderItems);
    } catch (error) {
        // Log and send an error response in case of any errors
        console.error("Error retrieving order items:", error);
        res.status(500).json({ error: "Internal server error" });
    }
};

/**
 * Controller function to retrieve a specific order item by ID.
 * @param {String} orderItemId - The ID of the order item to retrieve.
 * @returns {Object} - Returns the retrieved order item.
 * @throws Will throw an error if the order item is not found.
 */
const getOrderItemByIdController = async (orderItemId) => {
    try {
        // Construct SQL query to fetch order item by ID
        const tableName = "orderItems";
        const sql = `SELECT * FROM ${orderItems} WHERE order_items_id = ?`;
        // Execute the query
        const result = await query(sql, [orderItemId]);

        // Check if order item is found
        if (result.length === 0) {
            throw new Error("Order item not found");
        }

        // Return the retrieved order item
        return result[0];
    } catch (error) {
        // Log and throw an error if retrieval fails
        console.error("Error retrieving order item by ID:", error);
        throw new Error("Failed to retrieve order item from the database.");
    }
};

/**
 * Controller function to update an order item.
 * @param {Object} req - The request object.
 * @param {Object} res - The response object.
 */
const updateOrderItemController = async (req, res) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
        return res.status(400).json({ errors: errors.array() });
    }
    const {order_item_id} = req.params;
    const { unit_price } = req.body;

    try {
        // Update the order item in the database
        const success = await updateOrderItem(order_item_id, unit_price);
        // Send a success or not found response based on the result
        if (success) {
            res.status(200).json({ msg: "Order Item Updated." });
        } else {
            res.status(404).json({ msg: "Order Item not found" });
        }
    } catch (error) {
        // Log and send an error response in case of any errors
        console.error("Error updating order item:", error);
        res.status(500).json({ error: "Internal server error" });
    }
};

/**
 * Controller function to insert a new order item.
 * @param {Object} req - The request object.
 * @param {Object} res - The response object.
 */
const insertOrderItemController = async (req, res) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
        return res.status(400).json({ errors: errors.array() });
    }

    const { unitPrice } = req.body;

    try {
        // Insert the new order item into the database
        const orderItemId = await insertOrderItem(unitPrice);
        // Send a success response with the ID of the newly created order item
        res.status(201).json({ msg: "Order Item Inserted.", orderItemId });
    } catch (error) {
        // Log and send an error response in case of any errors
        console.error("Error inserting order item:", error);
        res.status(500).json({ error: "Internal server error" });
    }
};

/**
 * Controller function to delete an order item.
 * @param {Object} req - The request object.
 * @param {Object} res - The response object.
 */
const deleteOrderItemController = async (req, res) => {
    const { order_item_id } = req.body;

    try {
        // Delete the order item from the database
        const success = await deleteOrderItem(order_item_id);
        // Send a success or not found response based on the result
        if (success) {
            res.status(200).json({ msg: "Order Item Deleted." });
        } else {
            res.status(404).json({ msg: "Order Item not found" });
        }
    } catch (error) {
        // Log and send an error response in case of any errors
        console.error("Error deleting order item:", error);
        res.status(500).json({ error: "Internal server error" });
    }
};

module.exports = {
    getAllOrderItems,
    getOrderItemByIdController,
    updateOrderItemController,
    insertOrderItemController,
    deleteOrderItemController
};
