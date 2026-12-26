const express = require('express');
const router = express.Router();

const controller = require('../controllers/contacts.controller');
const validate = require('../middleware/validate');

router.route('/')
    .get(controller.getAllContacts)
    .post(validate(false), controller.createContact)
    .all((req, res) => {
        res.set('Allow', 'GET, POST');

        res.status(405).json({
            error: {
                status: 405,
                message: 'Method not allowed'
            }
        });
    });

router.route('/:id')
    .get(controller.getContactById)
    .put(validate(false), controller.replaceContact)
    .patch(validate(true), controller.updateContact)
    .delete(controller.deleteContact)
    .all((req, res) => {
        res.set('Allow', 'GET, PUT, PATCH, DELETE');

        res.status(405).json({
            error: {
                status: 405,
                message: 'Method not allowed'
            }
        });
    });

module.exports = router;