const express = require('express');
const {
    getCategoriesController,
    getCategoryByIdController,
    createCategoryController,
    updateCategoryController,
    deleteCategoryController
} = require('../controllers/category.controller');

// Create an Express router instance
const router = express.Router();

// Routes for handling category-related requests
router.get('/categories', getCategoriesController);
router.get('/categories/:id', getCategoryByIdController); 
router.post('/categories', createCategoryController);
router.put('/categories/:id', updateCategoryController);
router.delete('/categories/:id', deleteCategoryController);

module.exports = router;
