const { getManufacturers, getManufacturerById, insertManufacturer, updateManufacturer, deleteManufacturer } = require('../services/manufacturers.service');

/**
 * Controller function to retrieve all manufacturers.
 * @param {Object} req - The request object.
 * @param {Object} res - The response object.
 */
async function getAllManufacturers(req, res) {
    try {
        // Fetch all manufacturers from the database
        const manufacturers = await getManufacturers();
        // Send the retrieved manufacturers as a JSON response
        res.status(200).json(manufacturers);
    } catch (error) {
        // Log and send an error response in case of any errors
        console.error("Error retrieving manufacturers:", error);
        res.status(500).json({ error: "Internal server error" });
    }
}

/**
 * Controller function to retrieve a manufacturer by ID.
 * @param {Object} req - The request object.
 * @param {Object} res - The response object.
 */
const getManufacturerByIdController = async (req, res) => {
    const { id } = req.params;

    try {
        // Fetch the manufacturer by ID from the database
        const manufacturer = await getManufacturerById(id);
        // Send the retrieved manufacturer as a JSON response
        res.status(200).json(manufacturer);
    } catch (error) {
        // Log and send an error response in case of any errors
        console.error("Error retrieving manufacturer by ID:", error);
        res.status(500).json({ error: "Internal server error" });
    }
};

/**
 * Controller function to insert a new manufacturer.
 * @param {Object} req - The request object.
 * @param {Object} res - The response object.
 */
const insertManufacturerController = async (req, res) => {
    const { manufacturers_ID, MName } = req.body;

    try {
        // Insert the new manufacturer into the database
        const newManufacturerId = await insertManufacturer({ manufacturers_ID, MName });
        // Send a success response with the ID of the newly created manufacturer
        res.status(201).json({ msg: "Manufacturer created.", manufacturers_ID: newManufacturerId });
    } catch (error) {
        // Log and send an error response in case of any errors
        console.error("Error creating manufacturer:", error);
        res.status(500).json({ error: "Internal server error" });
    }
};

/**
 * Controller function to update a manufacturer.
 * @param {Object} req - The request object.
 * @param {Object} res - The response object.
 */
const updateManufacturerController = async (req, res) => {
    const {manufacturers_ID,  MName } = req.body;

    try {
        // Update the manufacturer in the database
        const success = await updateManufacturer(id, { manufacturers_ID: manufacturers_ID, MName });
        // Send a success or not found response based on the result
        if (success) {
            res.status(200).json({ msg: "Manufacturer Saved." });
        } else {
            res.status(404).json({ msg: "Manufacturer not found" });
        }
    } catch (error) {
        // Log and send an error response in case of any errors
        console.error("Error updating manufacturer:", error);
        res.status(500).json({ error: "Internal server error" });
    }
};

/**
 * Controller function to delete a manufacturer.
 * @param {Object} req - The request object.
 * @param {Object} res - The response object.
 */
const deleteManufacturerController = async (req, res) => {
    const { manufacturers_ID , MName} = req.body;

    try {
        // Delete the manufacturer from the database
        const success = await deleteManufacturer(manufacturers_ID, MName);
        // Send a success or not found response based on the result
        if (success) {
            res.status(200).json({ msg: "Manufacturer deleted." });
        } else {
            res.status(404).json({ msg: "Manufacturer not found" });
        }
    } catch (error) {
        // Log and send an error response in case of any errors
        console.error("Error deleting manufacturer:", error);
        res.status(500).json({ error: "Internal server error" });
    }
};

module.exports = {
    getAllManufacturers,
    getManufacturerByIdController,
    insertManufacturerController,
    updateManufacturerController,
    deleteManufacturerController
};
