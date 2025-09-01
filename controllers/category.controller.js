const { validationResult } = require('express-validator');
const { getCategories, getCategoryById, createCategory, updateCategory, deleteCategory } = require('../services/category.service');

/**
 * Generate a URL-friendly route from the category name
 * @param {string} name - The category name
 * @returns {string} - The URL-friendly route
 */
function generateCategoryRoute(name) {
    return name.toLowerCase().replace(/ /g, '-');
}

/**
 * Controller function to get all categories
 * @param {object} req - Express request object
 * @param {object} res - Express response object
 * @returns {object} - JSON response with categories or error message
 */
async function getCategoriesController(req, res) {
    try {
        const categories = await getCategories();
        const categoriesWithRoute = categories.map(category => ({
            ...category.toObject(),
            route: generateCategoryRoute(category.category_name)
        }));
        res.status(200).json(categoriesWithRoute);
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server Error');
    }
}

/**
 * Controller function to get a category by its ID
 * @param {object} req - Express request object with categoryId parameter
 * @param {object} res - Express response object
 * @returns {object} - JSON response with category or error message
 */
async function getCategoryByIdController(req, res) {
    try {
        const categoryId = req.params.categoryId;
        const category = await getCategoryById(categoryId);
        if (!category) {
            return res.status(404).json({ msg: 'Category not found' });
        }
        const categoryWithRoute = {
            ...category.toObject(),
            route: generateCategoryRoute(category.category_name)
        };
        res.status(200).json(categoryWithRoute);
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server Error');
    }
}

/**
 * Controller function to create a new category
 * @param {object} req - Express request object with categoryName in the body
 * @param {object} res - Express response object
 * @returns {object} - JSON response with newly created category or error message
 */
async function createCategoryController(req, res) {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
        return res.status(400).json({ errors: errors.array() });
    }
    const { category_name } = req.body;
    try {
        const newCategory = await createCategory({ category_name });
        const newCategoryWithRoute = {
            ...newCategory.toObject(),
            route: generateCategoryRoute(newCategory.category_name)
        };
        res.status(201).json(newCategoryWithRoute);
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server Error');
    }
}

/**
 * Controller function to update a category by its ID
 * @param {object} req - Express request object with categoryId parameter and categoryName in the body
 * @param {object} res - Express response object
 * @returns {object} - JSON response with updated category or error message
 */
async function updateCategoryController(req, res) {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
        return res.status(400).json({ errors: errors.array() });
    }
    
    try {
        const { category_name } = req.body;
        const { categoryId } = req.params;
        const updatedCategory = await updateCategory(categoryId, category_name);
        const updatedCategoryWithRoute = {
            ...updatedCategory.toObject(),
            route: generateCategoryRoute(updatedCategory.category_name)
        };
        res.status(200).json(updatedCategoryWithRoute);
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server Error');
    }
}

/**
 * Controller function to delete a category by its ID
 * @param {object} req - Express request object with categoryId parameter
 * @param {object} res - Express response object
 * @returns {object} - JSON response with success message or error message
 */
async function deleteCategoryController(req, res) {
    const { categoryId } = req.params;
    try {
        const deletedCategory = await deleteCategory(categoryId);
        if (!deletedCategory) {
            return res.status(404).json({ msg: 'Category not found' });
        }
        res.status(200).json({ msg: 'Category removed' });
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server Error');
    }
}

module.exports = {
    getCategoriesController,
    getCategoryByIdController,
    createCategoryController,
    updateCategoryController,
    deleteCategoryController
};
