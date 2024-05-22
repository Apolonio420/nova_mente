import React, { useState } from 'react';
import { Card, CardMedia, Box, Button, Tooltip } from '@mui/material';

const ImageProcessingArea = ({ selectedImage, handleProcessImage, handleBuy }) => {
  const [backgroundProcessed, setBackgroundProcessed] = useState(false);
  const [bgColor, setBgColor] = useState('#fff'); // Default white background

  const processImage = async () => {
    await handleProcessImage();
    setBackgroundProcessed(true);
  };

  const handleBgColorChange = (color) => {
    setBgColor(color);
  };

  return (
    <Card sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center', mb: 4 }}>
      <Box sx={{ position: 'relative', width: '100%', maxWidth: '600px' }}>
        <CardMedia
          component="img"
          image={selectedImage}
          alt="Imagen Generada"
          sx={{ width: '100%', height: 'auto', backgroundColor: bgColor }}
        />
        {backgroundProcessed && (
          <Box sx={{ position: 'absolute', top: 8, right: 8, display: 'flex', gap: 1 }}>
            <Tooltip title="Cambiar a fondo blanco">
              <Box onClick={() => handleBgColorChange('#fff')} sx={{ width: 24, height: 24, bgcolor: '#fff', borderRadius: '50%', border: '1px solid black', cursor: 'pointer' }} />
            </Tooltip>
            <Tooltip title="Cambiar a fondo negro">
              <Box onClick={() => handleBgColorChange('#000')} sx={{ width: 24, height: 24, bgcolor: '#000', borderRadius: '50%', border: '1px solid black', cursor: 'pointer' }} />
            </Tooltip>
            <Tooltip title="Cambiar a fondo marrón">
              <Box onClick={() => handleBgColorChange('#964B00')} sx={{ width: 24, height: 24, bgcolor: '#964B00', borderRadius: '50%', border: '1px solid black', cursor: 'pointer' }} />
            </Tooltip>
          </Box>
        )}
      </Box>
      <Box sx={{ width: '100%', display: 'flex', justifyContent: 'space-around', p: 2 }}>
        {!backgroundProcessed && (
          <Button variant="contained" color="primary" onClick={processImage}>Remover Fondo</Button>
        )}
        <Button variant="contained" color="secondary" onClick={handleBuy}>Comprar</Button>
      </Box>
    </Card>
  );
};

export default ImageProcessingArea;
