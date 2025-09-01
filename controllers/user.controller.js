const { getAllUsers, getUserById, insertUser, updateUser, deleteUser } = require('../services/user.service');

/**
 * Controller function to retrieve all users.
 * @param {Object} req - The request object.
 * @param {Object} res - The response object.
 */
async function getAllUserController(req, res) {
    try {
        const users = await getAllUsers();
        res.status(200).json(users);
    } catch (error) {
        console.error("Error retrieving users:", error);
        res.status(500).json({ error: "Internal server error" });
    }
}

/**
 * Controller function to get a user by ID.
 * @param {Object} req - The request object.
 * @param {Object} res - The response object.
 */
async function getUserByIdController(req, res) {
    const { id } = req.params;

    try {
        const user = await getUserById(id);
        if (!user) {
            return res.status(404).json({ error: "User not found" });
        }
        res.status(200).json(user);
    } catch (error) {
        console.error("Error retrieving user:", error);
        res.status(500).json({ error: "Internal server error" });
    }
}

/**
 * Controller function to insert a new user.
 * @param {Object} req - The request object.
 * @param {Object} res - The response object.
 */
async function insertUserController(req, res) {
    const userData = req.body;

    try {
        const userId = await insertUser(userData);
        // res.render('signupsuc');
        res.status(201).json({ msg: "User Inserted", userId });
    } catch (error) {
        console.error("Error inserting user:", error);
        res.status(500).json({ error: "Internal server error" });
    }
}

/**
 * Controller function to update a user.
 * @param {Object} req - The request object.
 * @param {Object} res - The response object.
 */
async function updateUserController(req, res) {
    const { id } = req.params;
    const userData = req.body;

    try {
        const success = await updateUser(id, userData);
        if (success) {
            res.status(200).json({ msg: "User Updated" });
        } else {
            res.status(404).json({ error: "User not found" });
        }
    } catch (error) {
        console.error("Error updating user:", error);
        res.status(500).json({ error: "Internal server error" });
    }
}

/**
 * Controller function to delete a user.
 * @param {Object} req - The request object.
 * @param {Object} res - The response object.
 */
async function deleteUserController(req, res) {
    const { id } = req.params;

    try {
        const success = await deleteUser(id);
        if (success) {
            res.status(200).json({ msg: "User Deleted" });
        } else {
            res.status(404).json({ error: "User not found" });
        }
    } catch (error) {
        console.error("Error deleting user:", error);
        res.status(500).json({ error: "Internal server error" });
    }
}

module.exports = {
    getAllUserController,
    getUserByIdController,
    insertUserController,
    updateUserController,
    deleteUserController
};
