const { query } = require("../database/db");

/**
 * Retrieves all manufacturers from the database.
 * @returns {Array} An array of manufacturer objects.
 */
const getManufacturers = async () => {
    try {
        const sql = `SELECT * FROM manufacturers`;
        const manufacturers = await query(sql);
        return manufacturers;
    } catch (error) {
        console.error("Error retrieving manufacturers:", error);
        throw new Error("Failed to retrieve manufacturers from the database.");
    }
};

/**
 * Retrieves a manufacturer from the database by ID.
 * @param {number} manufacturerId - The ID of the manufacturer to retrieve.
 * @returns {Object} The manufacturer object.
 * @throws {Error} If the manufacturer is not found.
 */
const getManufacturerById = async (manufacturerId) => {
    try {
        const sql = `SELECT * FROM manufacturers WHERE manufacturers_ID = ?`;
        const manufacturer = await query(sql, [manufacturerId]);

        if (manufacturer.length === 0) {
            throw new Error("Manufacturer not found");
        }

        return manufacturer[0];
    } catch (error) {
        console.error("Error retrieving manufacturer by ID:", error);
        throw new Error("Failed to retrieve manufacturer from the database.");
    }
};

/**
 * Inserts a new manufacturer into the database.
 * @param {Object} newManufacturer - The new manufacturer object to insert.
 * @returns {number} The ID of the newly inserted manufacturer.
 * @throws {Error} If an error occurs while inserting the manufacturer.
 */
const insertManufacturer = async (newManufacturer) => {
    try {
        const sql = `INSERT INTO manufacturers (MName) VALUES (?)`;
        const result = await query(sql, [newManufacturer]);
        return result.insertId;
    } catch (error) {
        console.error("Error inserting manufacturer:", error);
        throw new Error("Failed to insert manufacturer into the database.");
    }
};

/**
 * Updates a manufacturer in the database.
 * @param {number} manufacturerId - The ID of the manufacturer to update.
 * @param {Object} updatedManufacturer - The updated manufacturer data.
 * @returns {boolean} True if the update was successful, false otherwise.
 * @throws {Error} If an error occurs while updating the manufacturer.
 */
const updateManufacturer = async (manufacturerId, updatedManufacturer) => {
    try {
        const sql = `UPDATE manufacturers SET MName = ? WHERE manufacturers_ID = ?`;
        const result = await query(sql, [updatedManufacturer, manufacturerId]);
        return result.affectedRows > 0;
    } catch (error) {
        console.error("Error updating manufacturer:", error);
        throw new Error("Failed to update manufacturer in the database.");
    }
};

/**
 * Deletes a manufacturer from the database.
 * @param {number} manufacturerId - The ID of the manufacturer to delete.
 * @returns {boolean} True if the deletion was successful, false otherwise.
 * @throws {Error} If an error occurs while deleting the manufacturer.
 */
const deleteManufacturer = async (manufacturerId) => {
    try {
        const sql = `DELETE FROM manufacturers WHERE manufacturers_ID = ?`;
        const result = await query(sql, [manufacturerId]);
        return result.affectedRows > 0;
    } catch (error) {
        console.error("Error deleting manufacturer:", error);
        throw new Error("Failed to delete manufacturer from the database.");
    }
};

module.exports = {
    getManufacturers,
    getManufacturerById,
    insertManufacturer,
    updateManufacturer,
    deleteManufacturer,
};
