
const express = require('express');

const requestId = require('./middleware/requestId');
const logger = require('./middleware/logger');
const notFound = require('./middleware/notFound');
const errorHandler = require('./middleware/errorHandler');

const app = express();

// Request ID middleware
app.use(requestId);

// Logger middleware
app.use(logger);

// Parse JSON request bodies
app.use(express.json());

// Main information route
app.get('/', (req, res) => {
    res.json({
        name: 'Contacts API',
        student: 'Kamila Ahmadzada',
        group: 'SE-2530',
        variant: 8,
        resource: 'contacts'
    });
});

// Contacts router
const contactsRoutes = require('./routes/contacts.routes');
app.use('/api/contacts', contactsRoutes);

// Handle unknown paths
app.use(notFound);

// Centralized error handler (must be last)
app.use(errorHandler);

module.exports = app;
