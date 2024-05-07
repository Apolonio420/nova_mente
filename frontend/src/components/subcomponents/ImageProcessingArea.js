import React from 'react';
import { Card, CardMedia, Box, Button } from '@mui/material';

const ImageProcessingArea = ({ selectedImage, handleProcessImage, handleBuy }) => (
  <Card sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center', mb: 4 }}>
    <CardMedia
      component="img"
      image={selectedImage}
      alt="Imagen Generada"
      sx={{ width: '100%', maxWidth: '600px', height: 'auto' }}
    />
    <Box sx={{ width: '100%', display: 'flex', justifyContent: 'space-around', p: 2 }}>
      <Button variant="contained" color="primary" onClick={() => handleProcessImage(selectedImage)}>Remover Fondo</Button>
      <Button variant="contained" color="secondary" onClick={handleBuy}>Comprar</Button>
    </Box>
  </Card>
);

export default ImageProcessingArea;
