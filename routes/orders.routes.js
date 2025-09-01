const express = require('express');
const {
    getAllOrders,
    getOrderByIdController,
    insertOrderController,
    updateOrderController,
    deleteOrderController
    
} = require('../controllers/orders.controller');

// Create an Express router instance
const router = express.Router();

// Routes for handling orders-related requests
router.get('/orders', getAllOrders);
router.get('/orders/:id', getOrderByIdController);
router.post('/orders/:order_id', insertOrderController);
router.put('/orders/:id', updateOrderController);
router.delete('/orders/:id', deleteOrderController);

module.exports = router;
