const Contact = require('../models/contacts.model');

async function getAllContacts(req, res) {
    const contacts = await Contact.findAll(req.query.group);

    res.status(200).json({
        count: contacts.length,
        data: contacts
    });
}

async function getContactById(req, res) {
    const contact = await Contact.findById(req.params.id);

    if (!contact) {
        return res.status(404).json({
            error: {
                status: 404,
                message: 'Contact not found'
            }
        });
    }

    res.status(200).json({ data: contact });
}

async function createContact(req, res) {
    const contact = await Contact.create(req.body);

    res.set('Location', `/api/contacts/${contact.id}`);
    res.status(201).json({ data: contact });
}

async function replaceContact(req, res) {
    const contact = await Contact.update(req.params.id, req.body, false);

    if (!contact) {
        return res.status(404).json({
            error: {
                status: 404,
                message: 'Contact not found'
            }
        });
    }

    res.status(200).json({ data: contact });
}

async function updateContact(req, res) {
    const contact = await Contact.update(req.params.id, req.body, true);

    if (!contact) {
        return res.status(404).json({
            error: {
                status: 404,
                message: 'Contact not found'
            }
        });
    }

    res.status(200).json({ data: contact });
}

async function deleteContact(req, res) {
    const deleted = await Contact.remove(req.params.id);

    if (!deleted) {
        return res.status(404).json({
            error: {
                status: 404,
                message: 'Contact not found'
            }
        });
    }

    res.status(204).end();
}

module.exports = {
    getAllContacts,
    getContactById,
    createContact,
    replaceContact,
    updateContact,
    deleteContact
};