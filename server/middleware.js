import { productSchema, reviewSchema } from './schema.js';

export const validateProduct = (req, res, next) => {
    // We validate specific fields from the body
    const { name, image, price, warranty, desc, isAvailable } = req.body;
    
    // Convert isAvailable to boolean if it comes as 'on' (HTML checkbox behavior)
    // or validate logic inside the route. 
    // Joi expects data, so let's pass the body directly but ensure types match.
    
    const { error } = productSchema.validate({ 
        name, image, price, warranty, desc, isAvailable 
    });

    if (error) {
        // If validation fails, render the error page
        const msg = error.details.map((err) => err.message).join(', ');
        return res.status(400).render('error', { err: msg });
    }

    next();
};

export const validateReview = (req, res, next) => {
    const { rating, comment } = req.body;
    const { error } = reviewSchema.validate({ rating, comment });

    if (error) {
        const msg = error.details.map((err) => err.message).join(', ');
        return res.status(400).render('error', { err: msg });
    }
    next();
};