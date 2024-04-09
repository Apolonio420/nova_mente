const express = require('express');
const router = express.Router();
const authMiddleware = require('../middlewares/authMiddleware');
const { addToCart, getCart, createPreference, editCartItem, deleteCartItem } = require('../controllers/cartController');

router.post('/add_to_cart', authMiddleware, addToCart);
router.get('/get_cart', authMiddleware, getCart);
router.post('/create_preference', authMiddleware, createPreference);
// Agregar estas dos rutas en cartroutes
router.put('/update_item/:itemId', authMiddleware, editCartItem); // Para actualizar ítems
router.delete('/delete_item/:itemId', authMiddleware, deleteCartItem); // Para eliminar ítems (si lo necesitas)

module.exports = router;
