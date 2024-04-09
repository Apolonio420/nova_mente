const mercadopago = require('mercadopago');
const Cart = require('../models/Cart');

const addToCart = async (req, res) => {
    const userId = req.user.userId;
    const { product } = req.body;

    try {
        let cart = await Cart.findOne({ userId });
        if (!cart) {
            cart = new Cart({ userId, products: [product] });
        } else {
            cart.products.push(product);
        }
        await cart.save();
        res.status(200).send('Producto agregado al carrito');
    } catch (error) {
        console.error('Error al agregar al carrito:', error);
        res.status(500).send('Error al agregar al carrito');
    }
};

// Obtener el carrito
const getCart = async (req, res) => {
    const userId = req.user.userId;

    try {
        const cart = await Cart.findOne({ userId });
        res.json(cart ? cart.products : []);
    } catch (error) {
        console.error('Error al obtener el carrito:', error);
        res.status(500).send('Error al obtener el carrito');
    }
};

const createPreference = async (req, res) => {
    const userId = req.user.userId;

    try {
        const cart = await Cart.findOne({ userId });
        if (!cart) {
            return res.status(404).send('Carrito no encontrado');
        }

        let preference = {
            items: cart.products.map(item => ({
                title: `${item.shirtType} - ${item.shirtColor} - ${item.shirtSize}`,
                unit_price: item.price,
                quantity: 1,
                picture_url: item.image,
                description: `Tamaño de imagen: ${item.imageSize}`
            })),
            back_urls: {
                success: 'http://tusitio.com/pago-exitoso',
                failure: 'http://tusitio.com/pago-fallido',
                pending: 'http://tusitio.com/pago-pendiente'
            },
            auto_return: 'approved',
        };

        const response = await mercadopago.preferences.create(preference);
        res.json({ init_point: response.body.init_point });
    } catch (error) {
        console.error('Error al crear la preferencia de pago:', error);
        res.status(500).send('Error al crear la preferencia de pago');
    }
};
const editCartItem = async (req, res) => {
    const userId = req.user.userId;
    const { itemId } = req.params;
    const updatedProduct = req.body.product;

    try {
        const cart = await Cart.findOne({ userId });
        if (!cart) {
            return res.status(404).send('Carrito no encontrado');
        }

        const itemIndex = cart.products.findIndex(item => item._id.toString() === itemId);
        if (itemIndex === -1) {
            return res.status(404).send('Producto no encontrado en el carrito');
        }

        cart.products[itemIndex] = { ...cart.products[itemIndex], ...updatedProduct };
        await cart.save();
        res.status(200).json(cart.products[itemIndex]);
    } catch (error) {
        console.error('Error al editar el carrito:', error);
        res.status(500).send('Error al editar el carrito');
    }
};

const deleteCartItem = async (req, res) => {
    const userId = req.user.userId;
    const { itemId } = req.params; // El ID del ítem a eliminar

    try {
        const cart = await Cart.findOne({ userId });
        if (!cart) {
            return res.status(404).send('Carrito no encontrado');
        }

        // Filtrar los productos para eliminar el ítem específico
        cart.products = cart.products.filter(item => item._id.toString() !== itemId);

        await cart.save();
        res.status(200).send('Producto eliminado del carrito');
    } catch (error) {
        console.error('Error al eliminar el ítem del carrito:', error);
        res.status(500).send('Error al eliminar el ítem del carrito');
    }
};

module.exports = {
    addToCart,
    getCart,
    createPreference,
    editCartItem, // Asegúrate de que esta línea esté presente
    deleteCartItem // Asegúrate de que esta línea esté presente si vas a usarla
  };