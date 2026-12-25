
function errorHandler(err, req, res, next) {
    console.error(err.stack || err);

    // Handle invalid JSON
    if (err instanceof SyntaxError && err.status === 400 && 'body' in err) {
        return res.status(400).json({
            error: {
                status: 400,
                message: 'Invalid JSON in request body'
            }
        });
    }

    // Handle other server errors
    res.status(500).json({
        error: {
            status: 500,
            message: 'Internal server error',
            requestId: req.id
        }
    });
}

module.exports = errorHandler;
