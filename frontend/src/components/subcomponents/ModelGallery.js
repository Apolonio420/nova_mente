import React, { useState, useEffect } from 'react';
import { Box, Grid, Typography, IconButton, Snackbar } from '@mui/material';
import { FileCopy as FileCopyIcon } from '@mui/icons-material';

const ModelGallery = ({ models = [] }) => {
  const [openSnackbar, setOpenSnackbar] = useState(false);
  const [selectedImages, setSelectedImages] = useState([]);

  useEffect(() => {
    setSelectedImages(models.map(() => 0));
  }, [models]);

  const handleCopy = (prompt) => {
    navigator.clipboard.writeText(prompt);
    setOpenSnackbar(true);
  };

  const handleCloseSnackbar = () => {
    setOpenSnackbar(false);
  };

  const handleDotClick = (index, imageIndex) => {
    setSelectedImages(prev =>
      prev.map((selected, i) => (i === index ? imageIndex : selected))
    );
  };

  const stylesNames = [
    'Watercolor Animal Portraits',
    'Botánica',
    'Fashionable Fauna',
    'Geometric Animals',
    'Pop Art Portraits',
    'Japonés',
    'Kawaii',
    'Mechanical Menagerie'
  ];

  return (
    <Box sx={{ mt: 4 }}>
      <Typography variant="h4" align="center" gutterBottom>
        ESTILOS
      </Typography>
      <Typography variant="h6" align="center" gutterBottom>
        ¡Explora los estilos más creativos! Copia el prompt que más te guste y añade tu propia idea para crear algo único y sorprendente.
      </Typography>
      <Grid container spacing={4}>
        {models.length > 0 && models.map((modelGroup, index) => (
          <Grid item xs={12} sm={6} md={3} key={index}>
            <Box sx={{ textAlign: 'center' }}>
              <Typography variant="h6">{stylesNames[index]}</Typography>
              {modelGroup.length > 0 && modelGroup[selectedImages[index]] && (
                <>
                  <img
                    src={modelGroup[selectedImages[index]].image}
                    alt={`Model ${index + 1}`}
                    style={{ width: '100%', height: 'auto', borderRadius: 8 }}
                  />
                  <Typography variant="body2" sx={{ mt: 1 }}>{modelGroup[selectedImages[index]].prompt}</Typography>
                  <IconButton onClick={() => handleCopy(modelGroup[selectedImages[index]].prompt)} size="small" sx={{ mt: 1 }}>
                    <FileCopyIcon />
                  </IconButton>
                  <Box sx={{ display: 'flex', justifyContent: 'center', mt: 1 }}>
                    {modelGroup.map((_, imageIndex) => (
                      <span
                        key={imageIndex}
                        onClick={() => handleDotClick(index, imageIndex)}
                        style={{
                          cursor: 'pointer',
                          margin: '0 5px',
                          width: 10,
                          height: 10,
                          borderRadius: '50%',
                          backgroundColor: selectedImages[index] === imageIndex ? '#000' : '#ccc'
                        }}
                      ></span>
                    ))}
                  </Box>
                </>
              )}
            </Box>
          </Grid>
        ))}
      </Grid>
      <Snackbar
        open={openSnackbar}
        autoHideDuration={3000}
        onClose={handleCloseSnackbar}
        message="Prompt copiado"
      />
    </Box>
  );
};

export default ModelGallery;
