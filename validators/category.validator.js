const { body } = require('express-validator');
const { validationResult } = require('express-validator');
const express = require('express');
const router = express.Router();

// Validation for category
exports.validateCategory = [
    body('name').notEmpty().withMessage('Category name is required'),
    (req, res, next) => {
        const errors = validationResult(req);
        if (!errors.isEmpty()) {
            return res.status(400).json({ errors: errors.array() });
        }
        next();
    }
];

module.exports = router;
