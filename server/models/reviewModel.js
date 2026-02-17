import mongoose from "mongoose";

const reviewSchema = new mongoose.Schema({
    rating: { 
        type: Number, 
        min: 0, 
        max: 5, 
        required: true 
    },
    comment: { 
        type: String, 
        required: true, 
        trim: true 
    },
    // Optional: You can add a date if you want to know when it was posted
    createdAt: { 
        type: Date, 
        default: Date.now 
    }
});

const Review = mongoose.model('Review', reviewSchema);
export default Review;