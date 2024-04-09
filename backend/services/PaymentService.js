const axios = require('axios');

class PaymentService {
  constructor() {
    this.mercadoPagoUrl = 'https://api.mercadopago.com/checkout/preferences';
    this.accessToken = process.env.MERCADOPAGO_ACCESS_TOKEN;
  }

  async crearPreferenciaDePago(items, payerEmail, backUrls, autoReturn) {
    const body = {
        items: items.map(item => ({
            id: item._id,
            title: item.title || 'Producto sin título',
            description: item.description || 'Descripción no disponible',
            quantity: item.quantity,
            unit_price: item.price,
        })),
        payer: {
            email: payerEmail,
        },
        back_urls: backUrls,
        auto_return: autoReturn,
        notification_url: 'https://9eaf-2800-810-4c7-4fc-dcf7-6f5a-ed0a-d756.ngrok-free.app/api/payment/notifications',
    };

    console.log('Enviando preferencia de pago a MercadoPago:', JSON.stringify(body, null, 2));

    try {
        const response = await axios.post(`${this.mercadoPagoUrl}?access_token=${this.accessToken}`, body);
        console.log('Preferencia de pago creada exitosamente:', JSON.stringify(response.data, null, 2));
        return response.data;
    } catch (error) {
        console.error('Error al crear la preferencia de pago:', error.response ? JSON.stringify(error.response.data, null, 2) : error);
        // Implementar un manejo de error más detallado según sea necesario
        throw error;
    }
}
}

module.exports = PaymentService;
