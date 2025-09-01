const express = require('express');
const {
    getAllProducts,
    getProductByIdController,
    insertProductController,
    updateProductController,
    deleteProductController,
    removeQuantityv1
} = require('../controllers/product.controller');

const router = express.Router();

router.get('/products', getAllProducts);
router.get('/products/:product_id', getProductByIdController);
router.post('/products', insertProductController);
router.put('/products/:id', updateProductController);
router.delete('/products/:id', deleteProductController);
router.delete('/quantity/:product_id', removeQuantityv1);

module.exports = router;
