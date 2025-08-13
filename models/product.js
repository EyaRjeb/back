const mongoose = require('mongoose');
const { Schema } = mongoose; 

const productSchema = new Schema({
  name: String,
  price: Number,
  qte:Number,
  img: String,
  images:Array
});


  const Product = mongoose.model('product', productSchema);

  module.exports=Product