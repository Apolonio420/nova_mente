const Cart = require('../models/Cart');
const mercadopago = require('mercadopago');
const { MercadoPagoConfig, Payment } = require('mercadopago');
const PaymentService = require('../services/PaymentService');
const paymentService = new PaymentService();


const client = new MercadoPagoConfig({
  accessToken: process.env.MERCADOPAGO_ACCESS_TOKEN
});

const payment = new Payment(client);
  
const addToCart = async (req, res) => {
    const userId = req.user.userId;
    const { product } = req.body; // Asegúrate de que 'product' incluya la URL de la imagen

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
function calculateTransactionAmount(cartItems) {
    return cartItems.reduce((total, item) => {
        return total + (item.price * item.quantity);
    }, 0);
}
// controllers/cartController.js
const createOrder = async (req, res) => {
    const userId = req.user.userId;
    const { cartItems, billingAndShippingInfo } = req.body;

    console.log('Inicio de createOrder');
    console.log('Datos recibidos:', { userId, cartItems, paymentMethod, billingAndShippingInfo });
  
    if (!billingAndShippingInfo || !billingAndShippingInfo.email || !cartItems || cartItems.length === 0) {
      console.log('Datos de facturación, envío o carrito incompletos');
      return res.status(400).send('Información de facturación, envío o carrito incompleta o incorrecta.');
    }
  
    let transactionAmount = cartItems.reduce((total, item) => total + (item.price * item.quantity), 0);
    console.log(`Monto de la transacción calculado: ${transactionAmount}`);

    let preference = {
        items: cartItems.map(item => ({
            title: item.description,
            unit_price: item.price,
            quantity: item.quantity,
            picture_url: item.image, // Asegúrate de incluir la URL de la imagen aquí
        })),
        payer: {
            email: billingAndShippingInfo.email,
        },
        auto_return: 'all',
        back_urls: {
            success: 'tu_url_de_exito',
            failure: 'tu_url_de_fracaso',
            pending: 'tu_url_pendiente'
        }
    };

    try {
        // Suponiendo que el nuevo sistema de pago no requiere un "preference" como MercadoPago
        // Lógica para procesar la orden y el pago con el nuevo sistema

        res.status(200).send('Orden creada exitosamente');
    } catch (error) {
        console.error('Error al procesar la orden:', error);
        res.status(500).send('Error al procesar la orden');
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
    createOrder,
    // Asegúrate de que esta línea esté presente
    deleteCartItem // Asegúrate de que esta línea esté presente si vas a usarla
  };