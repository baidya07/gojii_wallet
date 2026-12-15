export function notFoundHandler(req, res){
    res.status(404).json({
        error: `Route not found: ${req.method} ${req.originalUrl}`
    });
}

// Central error handling middleware (400/500)
export function errorHandler(err, req, res, next){
    
    // Mongoose Schema validation error
    if(err.name === 'ValidationError'){
        const messages = Object.values(err.errors).map((e) => e.message);
        return res.status(400).json({
            error: 'validation failed',
            details: messages
        });
    }

    // Mongoose invalid objectID cast error
    if(err.name === 'CastError'){
        return res.status(400).json({
            error: `Invalid ${err.path}: ${err.value}`
        });
    }


    // Malformed Json in request body
    if(err instanceof SyntaxError && err.status === 400 && 'body' in err){
        return res.status(400).json({
            error: 'Malformed JSON in request body'
        });
    }

    // Fallback for unexpected server errors (500)
    console.error(err);
    res.status(err.status || 500).json({
        error: err.message || 'Internal Server Error'
    });
}