import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import mongoose from 'mongoose';
import path from 'path';
import methodOverride from 'method-override';

// Import Models
import Product from './models/productModel.js';

// Import Routes
import productRoutes from './routes/productRoutes.js';
// 1. ADD THIS IMPORT
import reviewRoutes from './routes/reviewRoutes.js'; 

dotenv.config();

const app = express();

// ----------------------
// Middleware (Static + Parsing + View Engine)
// ----------------------
// NOTE: use path.join(path.resolve(), 'public') WITHOUT a leading slash
app.use(express.static(path.join(path.resolve(), 'public')));
app.use(express.urlencoded({ extended: true }));
app.use(express.json());
app.use(cors());
app.use(methodOverride('_method')); // Allows us to use DELETE/PUT in forms

app.set('view engine', 'ejs');
// NOTE: use path.join(path.resolve(), 'views') WITHOUT a leading slash
app.set('views', path.join(path.resolve(), 'views'));

// ----------------------
// Routes
// ----------------------

// Mount Product Routes (e.g., /products/new, /products/allProducts)
app.use('/products', productRoutes);

// 2. ADD THIS LINE (Mount Review Routes)
// We mount at '/' because the route in the file is already defined as '/products/:id/review'
app.use('/', reviewRoutes);


// ----------------------
// Home route (renders index with products)
// ----------------------
app.get('/', async (req, res) => {
    try {
        const allProducts = await Product.find({});
        res.render('index', { allProducts });
    } catch (err) {
        console.error('Error loading products', err);
        res.status(500).send('Error loading products');
    }
});

// ----------------------
// Connect to MongoDB and start server
// ----------------------
const mongoUri = process.env.MONGO_URI || process.env.mongodb_uri; // support both names just in case

mongoose.connect(mongoUri)
  .then(() => {
    console.log('Database Connected Successfully');
    const port = process.env.PORT || 5500;
    app.listen(port, () => {
      console.log(`Server is running on port ${port}`);
    });
  })
  .catch((err) => {
    console.error('Error connecting to database', err);
  });