import React from 'react';
import { Box, Typography, useTheme } from '@mui/material';
import useMediaQuery from '@mui/material/useMediaQuery';

function ImageSelectionArea({ images, handleSelectGeneratedImage }) {
  const theme = useTheme();
  const isDesktop = useMediaQuery(theme.breakpoints.up('md'));

  // Verificación de que images siempre sea un array válido
  if (!images || images.length === 0) {
    return <Typography>No hay imágenes disponibles.</Typography>;
  }

  // Asegurando la orientación correcta según el dispositivo
  const containerStyles = {
    display: 'flex',
    flexDirection: isDesktop ? 'column' : 'row', // Invertido según tu necesidad
    overflowX: isDesktop ? 'hidden' : 'auto', // Ajuste para que en móvil sea scrollable horizontalmente
    gap: 2,
    alignItems: 'center', // Centrado vertical para cada imagen
    justifyContent: 'center' // Centrado horizontal
  };

  return (
    <Box sx={containerStyles}>
      {images.map((img, index) => (
        <Box key={index} onClick={() => handleSelectGeneratedImage(img)} sx={{ cursor: 'pointer' }}>
          <img src={img} alt={`Imagen ${index}`} style={{ width: '100px', height: '100px', margin: 'auto' }} />
        </Box>
      ))}
    </Box>
  );
}

export default ImageSelectionArea;

