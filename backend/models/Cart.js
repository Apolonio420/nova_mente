const mongoose = require('mongoose');

const CartSchema = new mongoose.Schema({
    userId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true
    },
    products: [{
        shirtType: String,
        shirtSize: String,
        imageSize: String,
        shirtColor: String,
        price: Number,
        image: String,
        quantity: {
            type: Number,
            default: 1,
            min: 1
        }
    }]
});

const Cart = mongoose.model('Cart', CartSchema);

module.exports = Cart;
