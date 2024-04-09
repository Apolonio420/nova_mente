const PaymentService = require('../services/PaymentService');
const axios = require('axios');


class PaymentController {
  constructor() {
    this.paymentService = new PaymentService();
    console.log('PaymentService instantiated:', this.paymentService);
}


  async createPaymentPreference(req, res) {
    try {
      const { cartItems, billingAndShippingInfo } = req.body;
      console.log('Recibida solicitud de creación de preferencia de pago:', req.body);
      
      const backUrls = {
        success: 'https://tu-servidor.com/success',
        failure: 'https://tu-servidor.com/failure',
        pending: 'https://tu-servidor.com/pending',
      };
      const autoReturn = 'all';

      const paymentData = await this.paymentService.crearPreferenciaDePago(cartItems, billingAndShippingInfo.email, backUrls, autoReturn);
      console.log('Preferencia de pago enviada al cliente:', paymentData);
      return res.json({ init_point: paymentData.init_point });
    } catch (error) {
      console.error('Error en PaymentController:', error);
      return res.status(500).json({ error: true, msg: 'Failed to create payment link' });
    }
  }

  async handlePaymentNotification(req, res) {
    console.log('Notificación de pago recibida:', req.body);
    
    // Asegúrate de que extraes correctamente el `id` desde el cuerpo de la notificación.
    const { topic, data } = req.body;

    if (topic === 'merchant_order' && data?.id) {
        const merchantOrderId = data.id;

        try {
            const response = await axios.get(`https://api.mercadopago.com/merchant_orders/${merchantOrderId}?access_token=${this.paymentService.accessToken}`);
            const merchantOrderDetails = response.data;

            console.log('Detalles de la orden de comerciante:', merchantOrderDetails);

            res.status(200).send('Notificación de merchant_order procesada correctamente.');
        } catch (error) {
            console.error('Error al obtener detalles de merchant_order:', error);
            res.status(500).send('Error interno al procesar merchant_order.');
        }
    } else {
        res.status(200).send('Tipo de notificación no manejado o faltan datos.');
    }
}

}


module.exports = new PaymentController();
