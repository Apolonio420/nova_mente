import React from 'react';
import { Box, Typography, useTheme } from '@mui/material';
import useMediaQuery from '@mui/material/useMediaQuery';

function ImageSelectionArea({ images, handleSelectGeneratedImage }) {
  const theme = useTheme();
  const isDesktop = useMediaQuery(theme.breakpoints.up('md'));

  if (!images || images.length === 0) {
    return <Typography>No hay imágenes disponibles.</Typography>;
  }

  const containerStyles = {
    display: 'flex',
    flexDirection: isDesktop ? 'column' : 'row',
    overflowX: isDesktop ? 'hidden' : 'auto',
    gap: 2,
    alignItems: 'center',
    justifyContent: 'center'
  };

  return (
    <Box sx={containerStyles}>
      {images.map((image, index) => (
        <Box key={index} onClick={() => handleSelectGeneratedImage(image.imageUrl)} sx={{ cursor: 'pointer' }}>
          <img 
            src={image.imageUrl} 
            alt={`Imagen ${index}`} 
            style={{ width: '100px', height: '100px', margin: 'auto' }}
            onError={(e) => e.target.style.display = 'none'}
          />
        </Box>
      ))}
    </Box>
  );
}

export default ImageSelectionArea;
