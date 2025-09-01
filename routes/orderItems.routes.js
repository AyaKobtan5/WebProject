const express = require('express');
const {
    getAllOrderItems,
    getOrderItemById,
    insertOrderItemController,
    updateOrderItemController,
    deleteOrderItemController,
    getOrderItemByIdController
} = require('../controllers/orderItems.controller');

// Create an Express router instance
const router = express.Router();

// Routes for handling orderItems-related requests
router.get('/orderItems', getAllOrderItems);
router.get('/orderItems/:id', getOrderItemByIdController);
router.post('/orderItems', insertOrderItemController);
router.put('/orderItems/:id', updateOrderItemController);
router.delete('/orderItems/:id', deleteOrderItemController);

module.exports = router;
