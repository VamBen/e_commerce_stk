import express from 'express';
import { addProductController, getAllProducts } from '../controllers/productController.js';
import Product from '../models/productModel.js';
// 1. IMPORT THE MIDDLEWARE
import { validateProduct } from '../middleware.js'; 

const router = express.Router();

// Show form to add new product
router.get('/new', (req, res) => {
    try {
        res.render('products/new');
    } catch (e) {
        res.status(500).render('error', { err: e.message });
    }
});

// Process the add form
router.post('/add', validateProduct, addProductController);

// Show all products
router.get('/allProducts', getAllProducts);

// Show single product
router.get('/:id', async (req, res) => {
    try {
        const { id } = req.params;
        // This 'populate' works because we linked the models in productModel.js
        const product = await Product.findById(id).populate('reviews'); 
        res.render('products/show', { product });
    } catch (e) {
        res.status(500).render('error', { err: "Cannot find that product" });
    }
});

// --- THIS WAS MISSING: Show edit form ---
router.get('/:id/edit', async (req, res) => {
    try {
        const { id } = req.params;
        const product = await Product.findById(id);
        res.render('products/edit', { product });
    } catch (e) {
        res.status(500).render('error', { err: e.message });
    }
});
// ----------------------------------------

// Update product
router.patch('/update/:id', validateProduct, async (req, res) => {
    try {
        const { id } = req.params;
        const { name, warranty, price, isAvailable, image, desc } = req.body;
        
        const available = isAvailable === 'on';

        await Product.findByIdAndUpdate(id, { 
            name, warranty, price, isAvailable: available, image, desc 
        });
        res.redirect(`/products/${id}`);
    } catch (e) {
        res.status(500).render('error', { err: e.message });
    }
});

// Delete route (Triggers the cascading delete hook)
router.delete('/:id', async (req, res) => {
    try {
        const { id } = req.params;
        await Product.findByIdAndDelete(id); 
        res.redirect('/products/allProducts');
    } catch (e) {
        res.status(500).render('error', { err: e.message });
    }
});

export default router;


// import express from 'express';
// import { addProductController, getAllProducts } from '../controllers/productController.js';
// import Product from '../models/productModel.js';

// const router = express.Router();

// // Show form to add new product
// router.get('/new', (req, res) => {
//     res.render('products/new');
// });

// // Process the add form
// router.post('/add', addProductController);

// // Show all products
// router.get('/allProducts', getAllProducts);

// // Show single product
// router.get('/:id', async (req, res) => {
//     try {
//         const { id } = req.params;
//         const product = await Product.findById(id);
//         res.render('products/show', { product });
//     } catch (e) {
//         res.redirect('/products/allProducts');
//     }
// });

// // Show edit form
// router.get('/:id/edit', async (req, res) => {
//     try {
//         const { id } = req.params;
//         const product = await Product.findById(id);
//         res.render('products/edit', { product });
//     } catch (e) {
//         res.redirect('/products/allProducts');
//     }
// });

// // Update product
// router.patch('/update/:id', async (req, res) => {
//     try {
//         const { id } = req.params;
//         const { name, warranty, price, isAvailable, image, desc } = req.body;
        
//         // Handle checkbox boolean logic
//         const available = isAvailable === 'on';

//         await Product.findByIdAndUpdate(id, { 
//             name, warranty, price, isAvailable: available, image, desc 
//         });
//         res.redirect(`/products/${id}`);
//     } catch (e) {
//         res.status(500).send('Error updating product');
//     }
// });

// export default router;