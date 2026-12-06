
const { query } = require('express-validator');

const searchValidation = [
    query('department')
        .optional()
        .isString()
        .bail()
        .trim()
        .isLength({ min: 1, max: 100 })
        .withMessage('Enter a valid department'),

    query('position')
        .optional()
        .isString()
        .bail()
        .trim()
        .isLength({ min: 1, max: 100 })
        .withMessage('Enter a valid position'),

    query().custom((value, { req }) => {
        if (!req.query.department && !req.query.position) {
            throw new Error(
                'Department or position is required'
            );
        }

        return true;
    })
];

module.exports = searchValidation;
