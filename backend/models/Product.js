const mongoose = require('mongoose');

const productSchema = new mongoose.Schema({
    name: { type: String, required: true },
    description: String,
    image: String,
    category: { type: String, required: true }, // e.g., 'land-voice', 'marine', etc.
    categoryTitle: String, // e.g. 'Land Voice'
});

module.exports = mongoose.model('Product', productSchema);
