const Contact = require('../models/contacts.model');

function validate(partial = false) {
    return function (req, res, next) {
        const errors = Contact.validateContact(req.body, partial);

        if (errors.length > 0) {
            return res.status(400).json({
                error: {
                    status: 400,
                    message: 'Validation failed',
                    details: errors
                }
            });
        }

        next();
    };
}

module.exports = validate;