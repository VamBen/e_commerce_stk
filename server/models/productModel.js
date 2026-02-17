import mongoose from "mongoose";
// Ensure this path is correct. If reviewModel.js is in the same folder, this works.
import Review from "./reviewModel.js"; 

const productSchema = new mongoose.Schema({
    name: { type: String, required: true, trim: true },
    dateCreated: { type: Date, default: Date.now }, 
    warranty: { type: Number, required: true },
    price: { type: Number, required: true },
    isAvailable: { type: Boolean, default: true },
    image: { type: String, trim: true },
    desc: { type: String, required: true, trim: true },
    
    // This links Products to Reviews
    reviews: [
        {
            type: mongoose.Schema.Types.ObjectId,
            ref: 'Review',
        },
    ],
});

// This is the middleware that deletes reviews when a product is deleted
productSchema.post('findOneAndDelete', async function (deletedProduct) {
    if (deletedProduct && deletedProduct.reviews && deletedProduct.reviews.length > 0) {
        await Review.deleteMany({
            _id: { $in: deletedProduct.reviews },
        });
    }
});

const Product = mongoose.model('Product', productSchema);
export default Product;



// import mongoose from "mongoose";
// const productSchema = new mongoose.Schema({
//     name: { type: String, required: true, trim: true },
//     dateCreated: { type: Date, default: Date.now }, 
//     warranty: { type: Number, required: true },
//     price: { type: Number, required: true },
//     isAvailable: { type: Boolean, default: true },
//     image: { type: String, trim: true },
//     desc: { type: String, required: true, trim: true }
// });

// const Product = mongoose.model('Product', productSchema);
// export default Product;