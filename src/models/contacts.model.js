const fs = require('fs/promises');
const path = require('path');
const { randomUUID } = require('crypto');

const DATA_FILE = path.join(__dirname, '../../data/contacts.json');

async function readContacts() {
    const content = await fs.readFile(DATA_FILE, 'utf8');
    return JSON.parse(content);
}

async function writeContacts(contacts) {
    await fs.writeFile(DATA_FILE, JSON.stringify(contacts, null, 2));
}

function validateContact(body, partial = false) {
    const errors = [];

    if (!body || typeof body !== 'object' || Array.isArray(body)) {
        return ['Request body must be a JSON object'];
    }

    const allowedFields = ['name', 'email', 'phone', 'group'];
    const requiredFields = ['name', 'email', 'phone', 'group'];

    for (const field of requiredFields) {
        if (!partial && !(field in body)) {
            errors.push(`${field} is required`);
        }
    }

    for (const field of Object.keys(body)) {
        if (!allowedFields.includes(field)) {
            errors.push(`${field} is not an allowed field`);
        }
    }

    if ('name' in body &&
        (typeof body.name !== 'string' || !body.name.trim())) {
        errors.push('name must be a non-empty string');
    }

    if ('email' in body &&
        (typeof body.email !== 'string' || !body.email.includes('@'))) {
        errors.push('email must be a string containing @');
    }

    if ('phone' in body &&
        (typeof body.phone !== 'string' || !body.phone.trim())) {
        errors.push('phone must be a non-empty string');
    }

    if ('group' in body &&
        !['family', 'friends', 'work'].includes(body.group)) {
        errors.push('group must be one of: family, friends, work');
    }

    if (partial && Object.keys(body).length === 0) {
        errors.push('At least one field must be provided');
    }

    return errors;
}

async function findAll(group) {
    const contacts = await readContacts();

    if (group) {
        return contacts.filter(contact => contact.group === group);
    }

    return contacts;
}

async function findById(id) {
    const contacts = await readContacts();
    return contacts.find(contact => contact.id === id) || null;
}

async function create(body) {
    const contacts = await readContacts();
    const now = new Date().toISOString();

    const newContact = {
        id: randomUUID(),
        name: body.name,
        email: body.email,
        phone: body.phone,
        group: body.group,
        createdAt: now,
        updatedAt: now
    };

    contacts.push(newContact);
    await writeContacts(contacts);

    return newContact;
}

async function update(id, body, partial = false) {
    const contacts = await readContacts();
    const index = contacts.findIndex(contact => contact.id === id);

    if (index === -1) return null;

    const now = new Date().toISOString();

    if (partial) {
        contacts[index] = {
            ...contacts[index],
            ...body,
            id: contacts[index].id,
            createdAt: contacts[index].createdAt,
            updatedAt: now
        };
    } else {
        contacts[index] = {
            id: contacts[index].id,
            name: body.name,
            email: body.email,
            phone: body.phone,
            group: body.group,
            createdAt: contacts[index].createdAt,
            updatedAt: now
        };
    }

    await writeContacts(contacts);
    return contacts[index];
}

async function remove(id) {
    const contacts = await readContacts();
    const index = contacts.findIndex(contact => contact.id === id);

    if (index === -1) return false;

    contacts.splice(index, 1);
    await writeContacts(contacts);

    return true;
}

module.exports = {
    validateContact,
    findAll,
    findById,
    create,
    update,
    remove
};