import { body, validationResult } from 'express-validator';

// Validation for manufacturer
export const validateManufacturer = [
    body('name').notEmpty().withMessage('Manufacturer name is required'),
    (req, res, next) => {
        const errors = validationResult(req);
        if (!errors.isEmpty()) {
            return res.status(400).json({ errors: errors.array() });
        }
        next();
    }
];
