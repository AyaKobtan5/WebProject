const { query } = require("../database/db");

/**
 * Retrieves all products from the database.
 * @returns {Array} An array of product objects.
 * @throws {Error} If an error occurs while retrieving products.
 */
const getProducts = async () => {
    try {
        const sql = `SELECT * FROM product`;
        const products = await query(sql);

        const result = products.map(product => ({
            product_id: product.product_id,
            product_name: product.product_name,
        }));

        return result;
    } catch (error) {
        console.error("Error retrieving products:", error);
        throw new Error("Failed to retrieve products from the database.");
    }
};

/**
 * Retrieves a product by its ID from the database.
 * @param {number} productId - The ID of the product to retrieve.
 * @returns {Object} The product object.
 * @throws {Error} If the product with the provided ID is not found.
 */
const getProductById = async (product_id) => {
    try {
        const sql = `SELECT * FROM product WHERE product_id = ?`;
        console.log('sql', product_id);
        const product = await query(sql, [product_id]);

        console.log('product', product);

        if (product.length === 0) {
            throw new Error("Product not found");
        }

        return {
            product
        };
    } catch (error) {
        console.error("Error retrieving product by ID:", error);
        throw new Error("Failed to retrieve product from the database.");
    }
};



/**
 * Inserts a new product into the database.
 * @param {Object} newProduct - The data of the new product to insert.
 * @returns {number} The ID of the newly inserted product.
 * @throws {Error} If an error occurs while inserting the product.
 */
const insertProduct = async (product_name, product_category, product_quantity, product_price, product_description, product_image) => {
    try {
        const sql = `INSERT INTO product (product_name, product_category, product_quantity, product_price, product_description, product_image) VALUES (?, ? , ?, ? ,? , ?)`;
        const result = await query(sql, product_name, product_category, product_quantity, product_price, product_description, product_image);
        return result.insertId;
    } catch (error) {
        console.error("Error inserting product:", error);
        throw new Error("Failed to insert product into the database.");
    }
};

/**
 * Updates an existing product in the database.
 * @param {number} productId - The ID of the product to update.
 * @param {Object} productData - The updated data of the product.
 * @returns {boolean} A boolean indicating whether the update was successful.
 * @throws {Error} If an error occurs while updating the product.
 */
const updateProduct = async (productId, product_name, product_category, product_quantity, product_price, product_description, product_image) => {
    try {
        const sql = `UPDATE product SET product_name= ? AND product_category = ? AND product_quantity = ? AND product_price = ? AND product_description = ? AND product_image = ? WHERE product_id = ?`;
        const result = await query(sql, [product_name, product_category, product_quantity, product_price, product_description, product_image, productId]);
        return result.affectedRows > 0;
    } catch (error) {
        console.error("Error updating product:", error);
        throw new Error("Failed to update product in the database.");
    }
};

const removeQuantity = async (productId) => {
    try {
        const sql = `UPDATE product SET product_quantity = product_quantity - 1 WHERE product_id = ?`;
        const result = await query(sql, [productId]);
        return result.affectedRows > 0;
    } catch (error) {
        console.error("Error updating product:", error);
        throw new Error("Failed to update product in the database.");
    }

}

/**
 * Deletes a product from the database.
 * @param {number} productId - The ID of the product to delete.
 * @returns {boolean} A boolean indicating whether the deletion was successful.
 * @throws {Error} If an error occurs while deleting the product.
 */
const deleteProduct = async (productId) => {
    try {
        const sql = `DELETE FROM product WHERE product_id = ?`;
        const result = await query(sql, [productId]);
        return result.affectedRows > 0;
    } catch (error) {
        console.error("Error deleting product:", error);
        throw new Error("Failed to delete product from the database.");
    }
};

module.exports = {
    getProducts,
    getProductById,
    insertProduct,
    updateProduct,
    deleteProduct,
    removeQuantity
};
