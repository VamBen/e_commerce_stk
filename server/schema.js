import Joi from 'joi';

export const productSchema = Joi.object({
    name: Joi.string().required(),
    image: Joi.string().allow('', null), // Allow empty string for image
    price: Joi.number().min(0).required(),
    warranty: Joi.number().min(0).required(),
    desc: Joi.string().required(),
    isAvailable: Joi.boolean().optional() // Handle the checkbox
});

export const reviewSchema = Joi.object({
    rating: Joi.number().min(0).max(5).required(),
    comment: Joi.string().required(),
});