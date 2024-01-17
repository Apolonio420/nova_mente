const express = require('express');
const router = express.Router();
const authMiddleware = require('../middlewares/authMiddleware');
const { addToCart, getCart, createPreference } = require('../controllers/cartController');

router.post('/add_to_cart', authMiddleware, addToCart);
router.get('/get_cart', authMiddleware, getCart);
router.post('/create_preference', authMiddleware, createPreference);

module.exports = router;
