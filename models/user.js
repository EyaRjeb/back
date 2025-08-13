const mongoose = require('mongoose');
const { Schema } = mongoose;

const userSchema = new Schema({
  name: String,
  lastname: String,
  age: Number,
  email: { type: String, unique: true, required: true },
  isAdmin: { type: Boolean, default: false },
  img: String,
});


  const User = mongoose.model('User', userSchema);

  module.exports=User