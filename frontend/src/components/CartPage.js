import React, { useState, useEffect } from 'react';
import { Box, List, ListItem, ListItemText, Divider } from '@mui/material';
import axios from 'axios';
import { useAuth } from './hooks/useAuth';
import { Card, CardContent, Typography, Button, IconButton, CardActions, CardMedia } from "@mui/material";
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
      <Button variant="contained" color="primary" onClick={onCheckout} disabled={loading || cartItems.length === 0} sx={{ mt: 2 }}>
        {loading ? 'Procesando...' : 'Proceder al Pago'}
      </Button>
    </Box>
  );
};

export default CartPage;