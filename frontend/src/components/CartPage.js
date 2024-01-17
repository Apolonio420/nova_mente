import React, { useState, useEffect } from 'react';
import { Box, Button, Typography, List, ListItem, ListItemText, Divider, CardMedia } from '@mui/material';
import axios from 'axios';
import { useAuth } from './hooks/useAuth';

const CartPage = () => {
  useAuth();
  const [cartItems, setCartItems] = useState([]);
  const [loading, setLoading] = useState(false);

  // Cargar los artículos del carrito desde el backend al montar el componente
  useEffect(() => {
    const fetchCartItems = async () => {
        try {
            const token = localStorage.getItem('token');
            const response = await axios.get('http://localhost:3001/api/cart/get_cart', {
                headers: { Authorization: `Bearer ${token}` }
            });
            setCartItems(response.data);
        } catch (error) {
            console.error('Error al cargar los artículos del carrito:', error);
        }
    };
    fetchCartItems();
}, []);


  const onCheckout = async () => {
    setLoading(true);
    try {
      // Llamada al backend para crear la preferencia de pago
      const response = await axios.post('http://localhost:3001/api/create_preference', { cartItems });
      window.location.href = response.data.init_point; // Redirige a MercadoPago
    } catch (error) {
      console.error('Error al crear la preferencia de pago:', error);
      setLoading(false);
    }
  };

  return (
    <Box sx={{ padding: 2 }}>
      <Typography variant="h4" gutterBottom>
        Tu Carrito
      </Typography>
      <List>
        {cartItems.map((item, index) => (
          <React.Fragment key={index}>
            <ListItem alignItems="flex-start">
              <CardMedia
                component="img"
                sx={{ width: 128, height: 128, mr: 2 }}
                image={item.image}
                alt="Imagen del producto"
              />
              <ListItemText
                primary={`${item.shirtType} - ${item.shirtColor} - Talla: ${item.shirtSize}`}
                secondary={`Tamaño de imagen: ${item.imageSize} - Precio: $${item.price}`}
              />
            </ListItem>
            <Divider variant="inset" component="li" />
          </React.Fragment>
        ))}
      </List>
      <Button
        variant="contained"
        color="primary"
        onClick={onCheckout}
        disabled={loading || cartItems.length === 0}
        sx={{ mt: 2 }}
      >
        {loading ? 'Procesando...' : 'Proceder al Pago'}
      </Button>
    </Box>
  );
};

export default CartPage;