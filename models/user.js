const mongoose = require('mongoose');

const userSchema = mongoose.Schema({
  user_id: { type: String, unique: true }, 
  name: String,                             
  // userType: String,                         
  password: String ,      
  token: String                  
});

module.exports = mongoose.model('users', userSchema);
