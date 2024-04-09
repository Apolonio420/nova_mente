import React, { useState, useEffect } from 'react';
import { Box, List, ListItem, ListItemText, Divider } from '@mui/material';
import axios from 'axios';
import { useAuth } from './hooks/useAuth';
import { Card, CardContent, Typography, Button, IconButton, CardActions, CardMedia, TextField } from "@mui/material";
import DeleteIcon from "@mui/icons-material/Delete";
import EditIcon from "@mui/icons-material/Edit";
import { useNavigate } from 'react-router-dom';


const CartPage = () => {
  const navigate = useNavigate();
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
const handleEdit = (item) => {
  navigate('/store', { state: { editItem: item } });
};

const handleDelete = async (itemId) => {
  try {
    const token = localStorage.getItem('token');

    // Realizar solicitud DELETE al backend para eliminar el ítem del carrito
    await axios.delete(`http://localhost:3001/api/cart/delete_item/${itemId}`, {
      headers: {
        'Authorization': `Bearer ${token}`
      }
    });

    // Actualizar el estado del carrito para reflejar el ítem eliminado
    setCartItems(currentItems => currentItems.filter(item => item._id !== itemId));

    // Mostrar un mensaje de éxito
    console.log('Artículo eliminado del carrito:', itemId);
  } catch (error) {
    console.error('Error al eliminar el artículo del carrito:', error);
  }
};
const handleQuantityChange = async (itemId, newQuantity) => {
  // Lógica para actualizar la cantidad en el backend
  try {
      const token = localStorage.getItem('token');
      await axios.put(`http://localhost:3001/api/cart/update_item/${itemId}`, 
          { quantity: newQuantity }, // Asegúrate de enviar la cantidad correcta
          { headers: { 'Authorization': `Bearer ${token}` }}
      );
      // Actualizar el estado local del carrito
      setCartItems(currentItems => currentItems.map(item => 
          item._id === itemId ? { ...item, quantity: newQuantity } : item
      ));
  } catch (error) {
      console.error('Error al actualizar la cantidad:', error);
  }
};
const onCheckout = async () => {
  const checkoutData = {
    cartItems,
    billingAndShippingInfo: { email: "cliente@example.com" },
    // Remueve payment_method_id a menos que sea específicamente necesario
  };
  console.log('Enviando datos para procesar el pago:', checkoutData);

  try {
    const token = localStorage.getItem('token');
    const response = await axios.post('http://localhost:3001/api/payment/create_preference', checkoutData, {
      headers: { 'Authorization': `Bearer ${token}` },
    });

    if (response.data && response.data.init_point) {
      console.log('Redirigiendo a:', response.data.init_point);
      window.location.href = response.data.init_point;
    } else {
      console.error('No se recibió el init_point:', response.data);
    }
  } catch (error) {
    console.error('Error al procesar el pago:', error);
    console.log('Detalle del error:', error.response);
  }
};


  return (
  <Box sx={{ padding: 2 }}>
    <Typography variant="h4" gutterBottom>
      Tu Carrito
    </Typography>
    {cartItems.map((item, index) => (
      <Card key={index} sx={{ display: 'flex', marginBottom: 2 }}>
        <CardMedia
          component="img"
          sx={{ width: 128, height: 128 }}
          image={item.image}
          alt="Imagen del producto"
        />
        <CardContent sx={{ flex: '1 0 auto' }}>
          <Typography variant="h5" component="div">
            {`${item.shirtType} - ${item.shirtColor} - Talla: ${item.shirtSize}`}
          </Typography>
          <Typography variant="subtitle1" color="text.secondary" component="div">
            {`Tamaño de imagen: ${item.imageSize} - Precio: $${item.price}`}
          </Typography>
          <TextField
  type="number"
  label="Cantidad"
  value={item.quantity}
  onChange={(e) => handleQuantityChange(item._id, Math.max(1, parseInt(e.target.value)))}
  InputProps={{
    inputProps: { 
      min: 1,
      style: { textAlign: 'center' }
    }
  }}
  sx={{ width: '100px', margin: 'auto' }}
/>
        </CardContent>
        <CardActions>
          <IconButton aria-label="edit" onClick={() => handleEdit(item)}>
            <EditIcon />
          </IconButton>
          <IconButton aria-label="delete" onClick={() => handleDelete(item._id)}>
            <DeleteIcon />
          </IconButton>
        </CardActions>
      </Card>
    ))}
   <Button variant="contained" color="primary" onClick={onCheckout} disabled={cartItems.length === 0} sx={{ mt: 2 }}>
      Proceder al Pago
    </Button>
  </Box>
);

};

export default CartPage;