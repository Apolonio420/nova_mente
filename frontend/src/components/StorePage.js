import React, { useState, useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { Container, Typography, Box, Button, CardMedia, Grid, ToggleButton, ToggleButtonGroup, Stack } from '@mui/material';
import CircleIcon from '@mui/icons-material/Circle';
import axios from 'axios'; 

// Importaciones de imágenes
import oversizedBlackFront from './images/oversized black front.png';
import oversizedGreyFront from './images/oversized grey front.png';
import oversizedWhiteFront from './images/oversized white front.png';
import regularBlackFront from './images/regular black front.png';
import regularGreyFront from './images/regular grey front.png';
import regularWhiteFront from './images/regular white front.png';

// Definiciones de las imágenes de las remeras
const shirtImages = {
  blanco: regularWhiteFront,
  negro: regularBlackFront,
  gris: regularGreyFront,
};

const oversizedShirtImages = {
  blanco: oversizedWhiteFront,
  negro: oversizedBlackFront,
  gris: oversizedGreyFront,
};

const shirtTypes = {
  'algodon-oversize': oversizedShirtImages,
  'algodon-normal': shirtImages,
  'polyester-sublimado': shirtImages,
};

const shirtPrices = {
  'algodon-oversize': 20,
  'algodon-normal': 15,
  'polyester-sublimado': 10,
};

const imageSizes = {
  R1: { size: '10x15 cm', price: 9900 },
  R2: { size: '20x30 cm', price: 12100 },
  R3: { size: '35x40 cm', price: 14300 },
  R4: { size: '40x50 cm', price: 16500 },
};

// Tamaños disponibles para las camisetas
const availableSizes = {
  'algodon-normal': ['XS', 'S', 'M', 'L', 'XL', 'XXL', 'XXXL'],
  'algodon-oversize': ['1', '2', '3'],
};

function StorePage() {
  const location = useLocation();
  const [shirtType, setShirtType] = useState('algodon-normal');
  const [shirtPhysicalSize, setShirtPhysicalSize] = useState('S');
  const [selectedImageSize, setSelectedImageSize] = useState('R1');
  const [shirtColor, setShirtColor] = useState('blanco');
  const [price, setPrice] = useState(shirtPrices[shirtType] + imageSizes[selectedImageSize].price);
  const [shirtImage, setShirtImage] = useState(shirtImages['blanco']);
  const [cartItems, setCartItems] = useState([]);

  const processedImageUrl = location.state?.processedImageUrl || '/default-shirt-image.png';

  useEffect(() => {
    setPrice(shirtPrices[shirtType] + imageSizes[selectedImageSize].price);
    setShirtImage(shirtTypes[shirtType][shirtColor]);
  }, [shirtType, selectedImageSize, shirtColor]);

  const handleShirtTypeChange = (event, newType) => {
    if (newType !== null) {
      setShirtType(newType);
    }
  };

  const handleShirtPhysicalSizeChange = (event, newSize) => {
    if (newSize !== null) {
      setShirtPhysicalSize(newSize);
    }
  };

  const handleShirtColorChange = (event, newColor) => {
    if (newColor !== null) {
      setShirtColor(newColor);
    }
  };

  const handleImageSizeChange = (event, newSize) => {
    if (newSize !== null) {
      setSelectedImageSize(newSize);
    }
  };
  const addToCart = async () => {
    try {
      // Obtener la imagen como Blob
      const response = await fetch(processedImageUrl);
      const imageBlob = await response.blob();
  
      // Crear FormData y agregar la imagen
      const formData = new FormData();
      formData.append('image', imageBlob, 'product-image.jpg');
  
      // Subir la imagen al backend y obtener la URL
      const uploadResponse = await axios.post('http://localhost:3001/upload-image', formData, {
        headers: {
          'Content-Type': 'multipart/form-data',
        },
        withCredentials: true
      });
      const imageUrl = uploadResponse.data.imageUrl;
  
      // Crear el producto con la URL de la imagen
      const product = {
        shirtType,
        shirtSize: shirtPhysicalSize,
        imageSize: imageSizes[selectedImageSize].size,
        shirtColor,
        price,
        image: imageUrl,
      };
  
      // Enviar el producto al servidor para agregarlo al carrito
      const token = localStorage.getItem('token');

    // Enviar el producto al servidor para agregarlo al carrito
    console.log('Sending token:', token);
    await axios.post('http://localhost:3001/api/cart/add_to_cart', { product }, {
      headers: {
        'Authorization': `Bearer ${token}`
      }
    });
    alert('Producto agregado al carrito');
  } catch (error) {
    console.error('Error al agregar al carrito:', error);
  }
};

  const handleBuy = () => {
    console.log("Comprar ahora", cartItems);
    // Lógica para comprar ahora
  };

return (
    <Container>
      <Typography variant="h4" gutterBottom align="center">
        Configura tu Remera
      </Typography>
<Grid container spacing={4}>
<Grid item xs={12} md={10}>
<Box sx={{ position: 'relative', width: '100%', height: 'auto' }}>
<CardMedia
component="img"
image={shirtImage}
alt="Base de Remera"
sx={{ width: '100%', height: 'auto' }}
/>
<CardMedia
component="img"
image={processedImageUrl}
alt="Imagen Generada"
sx={{
position: 'absolute',
top: '50%',
left: '50%',
transform: 'translate(-50%, -50%)',
width: selectedImageSize === 'R1' ? '10%' : selectedImageSize === 'R2' ? '20%' : selectedImageSize === 'R3' ? '30%' : '40%',
maxHeight: '100%',
maxWidth: '100%',
}}
/>
</Box>
</Grid>
<Grid item xs={12} md={6}>
<Stack spacing={2}>
{/* Selector de tipo de remera */}
<Typography variant="subtitle1">Tipo de Remera:</Typography>
<ToggleButtonGroup
           value={shirtType}
           exclusive
           onChange={handleShirtTypeChange}
           aria-label="Tipo de remera"
         >
{Object.keys(shirtTypes).map(type => (
<ToggleButton key={type} value={type} aria-label={type}>
{type}
</ToggleButton>
))}
</ToggleButtonGroup>
{/* Selector de tamaño físico de la remera */}
<Typography variant="subtitle1">Tamaño de la Remera:</Typography>
        <ToggleButtonGroup
          value={shirtPhysicalSize}
          exclusive
          onChange={handleShirtPhysicalSizeChange}
          aria-label="Tamaño físico de la remera"
        >
          {availableSizes[shirtType].map(size => (
            <ToggleButton key={size} value={size} aria-label={size}>
              {size}
            </ToggleButton>
          ))}
        </ToggleButtonGroup>

        {/* Selector de color */}
        <Typography variant="subtitle1">Color de la Remera:</Typography>
        <ToggleButtonGroup
          value={shirtColor}
          exclusive
          onChange={handleShirtColorChange}
          aria-label="Color de la remera"
        >
          {Object.keys(shirtImages).map(color => (
            <ToggleButton key={color}value={color} aria-label={color}>
            <CircleIcon sx={{ color: color === 'blanco' ? '#FFFFFF' : color === 'negro' ? '#000000' : '#808080' }} />
            </ToggleButton>
            ))}
            </ToggleButtonGroup>
                    {/* Selector de tamaño de la imagen */}
        <Typography variant="subtitle1">Tamaño de la Imagen:</Typography>
        <ToggleButtonGroup
          value={selectedImageSize}
          exclusive
          onChange={handleImageSizeChange}
          aria-label="Tamaño de la imagen"
        >
          {Object.keys(imageSizes).map(size => (
            <ToggleButton key={size} value={size} aria-label={imageSizes[size].size}>
              {imageSizes[size].size}
            </ToggleButton>
          ))}
        </ToggleButtonGroup>

        {/* Botones para agregar al carrito y comprar */}
        <Button variant="contained" color="primary" onClick={addToCart} sx={{ mt: 1 }}>
          Agregar al Carrito
        </Button>
        <Button variant="contained" color="secondary" onClick={handleBuy} sx={{ mt: 1 }}>
          Comprar Ahora
        </Button>
      </Stack>
    </Grid>
  </Grid>
</Container>
);
}

export default StorePage;