import mongoose from "mongoose";

const shortUrlSchema = new mongoose.Schema({
    user: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
    },
    original_url: {
        type: String,
        required: true,
    },
    short_url: {
        type: String,
        required: true,
        index: true,
        unique: true,
    },
    clicks: {
        type: Number,
        required: true,
        default: 0,
    }
}, { timestamps: true }); 



const shortUrl=mongoose.model('shortUrl',shortUrlSchema);

export default shortUrl;



