import React, { useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import axios from 'axios';

const CheckoutPage = () => {
  const location = useLocation();
  const navigate = useNavigate(); // Cambio aquí
  const { cartItems } = location.state || {};

  const processPayment = async () => {
    try {
      const token = localStorage.getItem('token');
      const response = await axios.post('http://localhost:3001/api/payment/process_payment', { 
        cartItems, 
        billingAndShippingInfo: { email: "cliente@example.com" }
      }, {
        headers: { 'Authorization': `Bearer ${token}` },
      });

      // Redirigir al Checkout Pro de MercadoPago
      window.location.href = response.data.init_point;
    } catch (error) {
      console.error('Error processing payment:', error);
      // Aquí podrías manejar el error adecuadamente
    }
  };

  useEffect(() => {
    if (cartItems && cartItems.length > 0) {
      processPayment();
    } else {
      navigate('/cart'); // Cambio aquí
    }
  }, [cartItems, navigate]); // Cambio aquí

  return (
    <div className="checkout-container">
      <h2 className="checkout-header">Proceso de Pago</h2>
      <p>Redirigiendo a MercadoPago...</p>
    </div>
  );
};

export default CheckoutPage;
