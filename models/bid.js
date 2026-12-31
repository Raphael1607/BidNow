const mongoose = require('mongoose');

const bidSchema = new mongoose.Schema({
    product_id: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'products',  
        required: true
    },
    bidder_id: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'users',     
        required: true
    },
    amount: {
        type: Number,
        required: true
    },
    bidTime: {
        type: Date,
        default: Date.now
    }
});

module.exports = mongoose.model('bids', bidSchema);  
