const express = require('express');
const {
    getAllManufacturers,
    getManufacturerByIdController,
    insertManufacturerController,
    updateManufacturerController,
    deleteManufacturerController

} = require('../controllers/manufacturers.controller');

// Create an Express router instance
const router = express.Router();

// Routes for handling manufacturers-related requests
router.get('/manufacturers', getAllManufacturers);
router.get('/manufacturers/:id', getManufacturerByIdController);
router.post('/manufacturers', insertManufacturerController);
router.put('/manufacturers/:id', updateManufacturerController);
router.delete('/manufacturers/:id', deleteManufacturerController);

module.exports = router;
