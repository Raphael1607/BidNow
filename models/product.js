const mongoose = require('mongoose');

const productSchema = mongoose.Schema({
  name: { type: String, unique: true },     
  description: String,                      
  // price: { type: Number },                  
  category: String,                         
  image: String,                            
  endDate: String,                      
  endTime: String,                         
 seller_id: { type: mongoose.Schema.Types.ObjectId, ref: 'users' },                 
  startingBid: Number,
  status: { type: String, default: "open" },
 winner_id: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'users'
  },                      
  winningBidAmount: Number  

});

module.exports = mongoose.model('products', productSchema);
