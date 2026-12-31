const mongoose = require('mongoose');
// NOT in used anymore 
const retailTrendSchema = mongoose.Schema({
  month: String,                      
  retail_sector: String,                   
  value: Number                            
});

module.exports = mongoose.model('retailtrends', retailTrendSchema);
