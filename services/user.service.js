const { query } = require("../database/db");

/**
 * Retrieves all users from the database.
 * @returns {Array} An array of user objects.
 * @throws {Error} If an error occurs while retrieving users.
 */
exports.getAllUsers = async () => {
    try {            
        const sql = `SELECT * FROM user`;
        const user = await query(sql);
        return user;
    } catch (error) {
        console.error("Error retrieving users:", error);
        throw new Error("Failed to retrieve users from the database.");
    }
};

/**
 * Retrieves a user by their ID from the database.
 * @param {number} userId - The ID of the user to retrieve.
 * @returns {Object} The user object.
 * @throws {Error} If the user with the provided ID is not found.
 */
exports.getUserById = async (userId) => {
    try {
        const sql = `SELECT * FROM user WHERE user_id = ?`;
        const user = await query(sql, [userId]);
        
        if (user.length === 0) {
            throw new Error("User not found");
        }
         
        return user[0];
    } catch (error) {
        console.error("Error retrieving user by ID:", error);
        throw new Error("Failed to retrieve user from the database.");
    }
};

/**
 * Inserts a new user into the database.
 * @param {Object} userData - The data of the new user to insert.
 * @returns {number} The ID of the newly inserted user.
 * @throws {Error} If an error occurs while inserting the user.
 */
exports.insertUser = async (userData) => {
    try {
        const sql = `INSERT INTO user SET ?`;
        const result = await query(sql, [userData]);
        return result.insertId;
    } catch (error) {
        console.error("Error inserting user:", error);
        throw new Error("Failed to insert user into the database.");
    }
};

/**
 * Updates an existing user in the database.
 * @param {number} userId - The ID of the user to update.
 * @param {Object} userData - The updated data of the user.
 * @returns {boolean} A boolean indicating whether the update was successful.
 * @throws {Error} If an error occurs while updating the user.
 */
exports.updateUser = async (userId, userData) => {
    try {
        const sql = `UPDATE user SET user_id = ?`;
        const result = await query(sql, [userData, userId]);
        return result.affectedRows > 0;
    } catch (error) {
        console.error("Error updating user:", error);
        throw new Error("Failed to update user in the database.");
    }
};

/**
 * Deletes a user from the database.
 * @param {number} userId - The ID of the user to delete.
 * @returns {boolean} A boolean indicating whether the deletion was successful.
 * @throws {Error} If an error occurs while deleting the user.
 */
exports.deleteUser = async (userId) => {
    try {
        const sql = `DELETE FROM user WHERE user_id = ?`;
        const result = await query(sql, [userId]);
        return result.affectedRows > 0;
    } catch (error) {
        console.error("Error deleting user:", error);
        throw new Error("Failed to delete user from the database.");
    }
};
