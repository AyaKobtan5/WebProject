const { getOrders, getOrderById, insertOrder, updateOrder, deleteOrder } = require('../services/orders.service');

/**
 * Controller function to retrieve all orders.
 * @param {Object} req - The request object.
 * @param {Object} res - The response object.
 */
async function getAllOrders(req, res) {
    try {
        // Fetch all orders from the database
        const orders = await getOrders();
        // Send the retrieved orders as a JSON response
        res.status(200).json(orders);
    } catch (error) {
        // Log and send an error response in case of any errors
        console.error("Error retrieving orders:", error);
        res.status(500).json({ error: "Internal server error" });
    }
}

/**
 * Controller function to retrieve a specific order by ID.
 * @param {Object} req - The request object.
 * @param {Object} res - The response object.
 */
const getOrderByIdController = async (req, res) => {
    const { orderId } = req.params;

    try {
        // Fetch the order by ID from the database
        const order = await getOrderById(orderId);
        // Send the retrieved order as a JSON response
        res.status(200).json(order);
    } catch (error) {
        // Log and send an error response in case of any errors
        console.error("Error retrieving order by ID:", error);
        res.status(500).json({ error: "Internal server error" });
    }
};

/**
 * Controller function to insert a new order.
 * @param {Object} req - The request object.
 * @param {Object} res - The response object.
 */
const insertOrderController = async (req, res) => {
    const order_id = req.params;

    try {
        const orderId = await insertOrder(order_id);
        res.status(201).json({ msg: "Order Inserted.", orderId });
    } catch (error) {
        console.error("Error inserting order:", error);
        res.status(500).json({ error: "Internal server error" });
    }
};

/**
 * Controller function to update an order.
 * @param {Object} req - The request object.
 * @param {Object} res - The response object.
 */
const updateOrderController = async (req, res) => {
    
    const orderId = req.params;
    // const { date, totalAmount} = req.body;

    try {
        // Update the order in the database
        const success = await updateOrder(orderId);
        // Send a success or not found response based on the result
        if (success) {
            res.status(200).json({ msg: "Order Saved." });
        } else {
            res.status(404).json({ msg: "Order not found" });
        }
    } catch (error) {
        // Log and send an error response in case of any errors
        console.error("Error updating order:", error);
        res.status(500).json({ error: "Internal server error" });
    }
};

/**
 * Controller function to delete an order.
 * @param {Object} req - The request object.
 * @param {Object} res - The response object.
 */
const deleteOrderController = async (req, res) => {
    const { orderId } = req.params;

    try {
        // Delete the order from the database
        const success = await deleteOrder(orderId);
        // Send a success or not found response based on the result
        if (success) {
            res.status(200).json({ msg: "Order deleted." });
        } else {
            res.status(404).json({ msg: "Order not found" });
        }
    } catch (error) {
        // Log and send an error response in case of any errors
        console.error("Error deleting order:", error);
        res.status(500).json({ error: "Internal server error" });
    }
};

module.exports = {
    getAllOrders,
    getOrderByIdController,
    insertOrderController,
    updateOrderController,
    deleteOrderController
};
