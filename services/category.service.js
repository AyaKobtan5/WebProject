const { query } = require("../database/db"); // Import the database query function
const moment = require("moment"); // Import the moment library for date formatting

// Function to retrieve all categories from the database
const getCategories = async () => {
    // SQL query to select all categories
    let sql = `SELECT * FROM categories`;
    const categories = await query(sql); // Execute the query

    // Map the database results to the desired format
    let result = categories.map(category => ({
        category_id: category.category_id,
        category_name: category.category_name,
    }));

    return result; // Return the formatted categories
};

// Function to retrieve a category by its ID from the database
const getCategoryById = async (category_id) => {
    // SQL query to select a category by ID
    let sql = `SELECT * FROM categories WHERE category_id = ?`;
    const category = await query(sql, [category_id]); // Execute the query with the provided ID

    // If no category is found with the given ID, throw an error
    if (category.length === 0) {
        throw new Error("Category not found");
    }

    // Map the database result to the desired format and return
    return {
        category_id: category[0].category_id,
        category_name: category[0].category_name,
    };
};

// Function to insert a new category into the database
const insertCategory = async (categoryData) => {
    // SQL query to insert a new category
    let sql = `INSERT INTO categories (category_name) VALUES (?)`;
    const result = await query(sql, [categoryData]); // Execute the query with the provided category data

    return result.insertId; // Return the ID of the newly inserted category
};

// Function to update an existing category in the database
const updateCategory = async (category_id, categoryData) => {
    // SQL query to update a category by ID
    let sql = `UPDATE categories set category_name = ? WHERE category_id = ?`;
    const result = await query(sql, [categoryData, category_id]); // Execute the query with the provided category data and ID

    // If the number of affected rows is greater than 0, the update was successful
    return result.affectedRows > 0;
};

// Function to delete a category from the database
const deleteCategory = async (category_id) => {
    // SQL query to delete a category by ID
    let sql = `DELETE FROM categories WHERE category_id = ?`;
    const result = await query(sql, [category_id]); // Execute the query with the provided ID

    // If the number of affected rows is greater than 0, the deletion was successful
    return result.affectedRows > 0;
};

// Export all functions to be accessible from other modules
module.exports = {
    getCategories,
    getCategoryById,
    insertCategory,
    updateCategory,
    deleteCategory,
};
