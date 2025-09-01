const express = require('express');
const {
    getAllUserController,
    getUserByIdController,
    insertUserController,
    updateUserController,
    deleteUserController
} = require('../controllers/user.controller');

const router = express.Router();

// Routes for handling user-related requests
router.get('/users', getAllUserController);
router.get('/users/:id', getUserByIdController);
router.post('/users', insertUserController);
router.put('/users/:id', updateUserController);
router.delete('/users/:id', deleteUserController);

module.exports = router;
