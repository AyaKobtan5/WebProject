const { getProducts, getProductById, insertProduct, updateProduct, deleteProduct, removeQuantity } = require('../services/product.service');

/**
 * Controller function to retrieve all products.
 * @param {Object} req - The request object.
 * @param {Object} res - The response object.
 */
const getAllProducts = async (req, res) => {
    try {
        // Fetch all products from the database
        const products = await getProducts();
        // Send the retrieved products as a JSON response
        res.status(200).json(products);
    } catch (error) {
        // Log and send an error response in case of any errors
        console.error("Error retrieving products:", error);
        res.status(500).json({ error: "Internal server error" });
    }
};

/**
 * Controller function to get a product by ID.
 * @param {Object} req - The request object.
 * @param {Object} res - The response object.
 */
const getProductByIdController = async (req, res) => {
    const { product_id } = req.params;

    
    try {
        // Fetch the product by ID from the database
        const product = await getProductById(product_id);
        console.log('product:', product);
        // Send the retrieved product as a JSON response if found, else send a 404 error response
        if (!product) {
            return res.status(404).json({ error: "Product not found" });
        }
        res.status(200).json(product);
        // res.render('products', { products: product.product });
    } catch (error) {
        // Log and send an error response in case of any errors
        console.error("Error retrieving product:", error);
        res.status(500).json({ error: "Internal server error" });
    }
};

const removeQuantityv1 = async (req, res) => {
    const  product_id  = req.params;
    try {
        const product = await removeQuantity(product_id);
        console.log('product:', product);
        if (!product) {
            return res.status(404).json({ error: "Q Failed" });
        }
        res.status(200).json(product);
    } catch (error) {
        console.error("Error retrieving product:", error);
        res.status(500).json({ error: "Internal server error" });
    }
}

/**
 * Controller function to insert a new product.
 * @param {Object} req - The request object.
 * @param {Object} res - The response object.
 */
const insertProductController = async (req, res) => {
    const {product_name, product_category, product_quantity, product_price, product_description, product_image} = req.body;

    try {
        // Insert the new product into the database
        const productId = await insertProduct(product_name, product_category, product_quantity, product_price, product_description, product_image);
        // Send a success response with the ID of the newly created product
        res.status(201).json({ msg: "Product Inserted", productId });
    } catch (error) {
        // Log and send an error response in case of any errors
        console.error("Error inserting product:", error);
        res.status(500).json({ error: "Internal server error" });
    }
};

/**
 * Controller function to update a product.
 * @param {Object} req - The request object.
 * @param {Object} res - The response object.
 */
const updateProductController = async (req, res) => {
    const { product_id } = req.params;
    const {product_name, product_category, product_quantity, product_price, product_description, product_image} = req.body;

    try {
        // Update the product in the database
        const success = await updateProduct(product_id, product_name, product_category, product_quantity, product_price, product_description, product_image);
        // Send a success or not found response based on the result
        if (success) {
            res.status(200).json({ msg: "Product Updated" });
        } else {
            res.status(404).json({ error: "Product not found" });
        }
    } catch (error) {
        // Log and send an error response in case of any errors
        console.error("Error updating product:", error);
        res.status(500).json({ error: "Internal server error" });
    }
};

/**
 * Controller function to delete a product.
 * @param {Object} req - The request object.
 * @param {Object} res - The response object.
 */
const deleteProductController = async (req, res) => {
    const { product_id } = req.params;

    try {
        // Delete the product from the database
        const success = await deleteProduct(product_id);
        // Send a success or not found response based on the result
        if (success) {
            res.status(200).json({ msg: "Product Deleted" });
        } else {
            res.status(404).json({ error: "Product not found" });
        }
    } catch (error) {
        // Log and send an error response in case of any errors
        console.error("Error deleting product:", error);
        res.status(500).json({ error: "Internal server error" });
    }
};

module.exports = {
    getAllProducts,
    getProductByIdController,
    insertProductController,
    updateProductController,
    deleteProductController,
    removeQuantityv1
};
