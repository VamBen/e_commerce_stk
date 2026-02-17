import express from 'express';
import Product from '../models/productModel.js';
import Review from '../models/reviewModel.js';
import { validateReview } from '../middleware.js';

const router = express.Router();

// Route to add a review to a product
router.post('/products/:id/review', validateReview, async (req, res) => {
    try {
        const { id } = req.params;
        const { rating, comment } = req.body;

        const product = await Product.findById(id);
        const review = new Review({ rating: Number(rating), comment });

        product.reviews.push(review);

        await review.save();
        await product.save();

        res.redirect(`/products/${id}`);
    } catch (e) {
        res.status(500).render('error', { err: e.message });
    }
});

export default router;