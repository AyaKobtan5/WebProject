import { body, validationResult } from 'express-validator';

// Validation for orderItem
export const validateOrderItem = [
    body('orderId').notEmpty().withMessage('Order ID is required'),
    body('productId').notEmpty().withMessage('Product ID is required'),
    body('quantity').notEmpty().withMessage('Quantity is required'),
    (req, res, next) => {
        const errors = validationResult(req);
        if (!errors.isEmpty()) {
            return res.status(400).json({ errors: errors.array() });
        }
        next();
    }
];
