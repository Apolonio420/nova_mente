import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import {
  Container, Grid, Typography, Card, CardMedia, TextField,
  Button, IconButton, Box, CircularProgress, FormControl,
  InputLabel, Select, MenuItem, FormControlLabel, Checkbox,
  List, ListItem, ListItemButton, Grow
} from '@mui/material';
import MenuIcon from '@mui/icons-material/Menu';
import { useTheme } from '@mui/material/styles';
import useMediaQuery from '@mui/material/useMediaQuery';

function HomePage() {

  const [description, setDescription] = useState('');
  const [style, setStyle] = useState('');
  const [images, setImages] = useState([]);
  const [selectedImage, setSelectedImage] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [showText, setShowText] = useState(false);
  const [userText, setUserText] = useState('');
  const [textOrientation, setTextOrientation] = useState('');
  const [showInstructions, setShowInstructions] = useState(false);
  const [showGeneratedImages, setShowGeneratedImages] = useState(true);
  
  const navigate = useNavigate();
  const theme = useTheme();
  const isDesktop = useMediaQuery(theme.breakpoints.up('md'));

  const handleImageSelect = imageUrl => {
    setSelectedImage(imageUrl);
  };

  const handleSearch = async (e) => {
    e.preventDefault();
    if (isLoading) return;

    setIsLoading(true);
    const route = `http://localhost:3001/api/optimize-and-generate`;
    let combinedPrompt = description + (style ? ` Estilo: ${style}` : '') + (showText && userText ? ` Texto: "${userText}" (Orientación: ${textOrientation})` : '');

    try {
      const response = await axios.post(route, { prompt: combinedPrompt });
      setImages(prev => [...prev, response.data.imageUrl]);
      setSelectedImage(response.data.imageUrl);
    } catch (error) {
      console.error('Error al generar imagen:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleProcessImage = async () => {
    const route = `http://localhost:3001/api/remove-background`;

    try {
      const response = await axios.post(route, { imageUrl: selectedImage });
      const newImageList = images.map(img => img === selectedImage ? response.data.image : img);
      setImages(newImageList);
      setSelectedImage(response.data.image);
    } catch (error) {
      console.error('Error al procesar la imagen:', error);
    }
  };

  const handleBuy = () => {
    navigate('/store', { state: { processedImageUrl: selectedImage } });
  };

  const toggleInstructions = () => {
    setShowInstructions(!showInstructions);
  };

  const toggleGeneratedImages = () => {
    setShowGeneratedImages(!showGeneratedImages);
  };
  const handleSelectGeneratedImage = (img) => {
    setSelectedImage(img); // Asegúrate de definir esta función correctamente
  };

  const instructionWidth = showInstructions ? 3 : 0;
  const generatedImagesWidth = showGeneratedImages ? 3 : 0;
  const mainContentWidth = 12 - instructionWidth - generatedImagesWidth;
  
  return (
    <Container maxWidth={false} sx={{ height: '100vh', overflowY: 'auto', bgcolor: 'background.default' }}>
      <Grid container spacing={2}>
        {/* Sidebar de instrucciones */}
        {isDesktop && (
          <Grid item xs={2}>
            <Typography variant="h6" sx={{ mb: 2, fontSize: '1.5rem', color: 'primary.main' }}>Instrucciones 📘</Typography>
            <Box sx={{ overflowY: 'auto', p: 2, bgcolor: 'white', borderRadius: '8px', boxShadow: 1 }}>
              <Typography variant="subtitle1" gutterBottom sx={{ fontWeight: 'bold', color: 'secondary.main', mt: 2 }}>Crea tu Diseño</Typography>
              <Typography variant="body2" sx={{ mb: 2 }}><strong>Imagina y Describe</strong>: Piensa en tu diseño ideal y descríbelo aquí. Añade <strong>estilo</strong> para más precisión. ¡Sé creativo!</Typography>
              <Typography variant="body2" sx={{ mb: 2 }}><strong>Prueba y Decide</strong>: Genera varias opciones y elige tu favorita.</Typography>
              <Typography variant="body2" sx={{ mb: 2 }}><strong>Finaliza tu Diseño</strong>: Si te decides, <strong>remueve el fondo</strong> y dale el toque final antes de comprar.</Typography>
              <Typography variant="subtitle2" gutterBottom sx={{ fontWeight: 'bold', color: 'primary.main', mb: 2 }}>Consejos</Typography>
              <ul>
                <li><Typography variant="body2">Explora con varias imágenes. A menudo, la perfección llega tras varios intentos.</Typography></li>
                <li><Typography variant="body2">Los fondos oscuros pueden ser engañosos al removerlos. Prueba la imagen en una prenda negra para ver su verdadero potencial.</Typography></li>
                <li><Typography variant="body2">Déjate inspirar por los <strong>modelos sugeridos</strong> que tenemos más abajo.</Typography></li>
              </ul>
              <Typography variant="body2" sx={{ mt: 2, fontWeight: 'bold' }}>¿Listo para empezar? <strong>¡Crea algo único!</strong></Typography>
            </Box>
          </Grid>
        )}

        {/* Contenido principal */}
        <Grid item xs={isDesktop ? (showGeneratedImages ? 8 : 10) : 12}>
          {/* Encabezado con logo y título */}
          <Box sx={{ display: 'flex', justifyContent: 'center', alignItems: 'center', flexDirection: 'column', mt: 2, mb: 4 }}>
            <img src="/logonovamente.png" alt="Logonovamente" style={{ width: '100%', maxWidth: 100, height: 'auto' }} />
            <Typography variant="h4" gutterBottom align="center">Novamente</Typography>
          </Box>
          {/* Zona de proceso de generación de imágenes */}
          {!selectedImage && !isLoading ? (
            <Box sx={{ display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center', height: 300, textAlign: 'center', padding: 2, border: '2px dashed grey', mb: 4 }}>
              <Typography variant="h6">Describe lo que quieras en tu prenda.</Typography>
              <Typography variant="body2">¿Sin ideas? Chequea los modelos abajo. 👇</Typography>
            </Box>
          ) : isLoading ? (
            <CircularProgress size={68} sx={{ display: 'block', margin: 'auto' }} />
          ) : (
            <Card sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center', mb: 4 }}>
  <CardMedia
    component="img"
    image={selectedImage}
    alt="Imagen Generada"
    sx={{ width: '100%', maxWidth: '600px', height: 'auto' }} // Ajusta el maxWidth a tus necesidades
  />
  <Box sx={{ width: '100%', display: 'flex', justifyContent: 'space-around', p: 2 }}>
    <Button variant="contained" color="primary" onClick={() => handleProcessImage(selectedImage)}>Remover Fondo</Button>
    <Button variant="contained" color="secondary" onClick={handleBuy}>Comprar</Button>
  </Box>
</Card>
          )}
          {/* Formulario de búsqueda */}
          <Box component="form" onSubmit={handleSearch} sx={{ mt: 4 }}>
            <TextField fullWidth label="Describe la imagen que quieres" value={description} onChange={(e) => setDescription(e.target.value)} margin="normal" />
            <FormControl fullWidth margin="normal">
              <InputLabel>Estilo</InputLabel>
              <Select value={style} label="Estilo" onChange={(e) => setStyle(e.target.value)}>
                <MenuItem value="estilo1">Estilo 1</MenuItem>
                <MenuItem value="estilo2">Estilo 2</MenuItem>
              </Select>
            </FormControl>
            <FormControlLabel control={<Checkbox checked={showText} onChange={() => setShowText(!showText)} />} label="Añadir texto a la imagen" />
            {showText && (
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                <TextField label="Texto" value={userText} onChange={(e) => setUserText(e.target.value)} margin="normal" />
                <FormControl>
                  <InputLabel>Orientación del texto</InputLabel>
                  <Select value={textOrientation} label="Orientación del texto" onChange={(e) => setTextOrientation(e.target.value)} style={{ minWidth: 120 }}>
                    <MenuItem value="horizontal">Horizontal</MenuItem>
                    <MenuItem value="vertical">Vertical</MenuItem>
                  </Select>
                </FormControl>
              </Box>
            )}
            <Button type="submit" variant="contained" color="primary" sx={{ mt: 2 }}>Generar Imagen</Button>
          </Box>
          </Grid>
          {isDesktop && (
          <Grid item xs={2}>
            <Typography variant="h6" sx={{ mb: 2 }}>Imágenes Generadas</Typography>
            <Box sx={{ overflowY: 'auto', maxHeight: '100%', bgcolor: 'grey.300', p: 2 }}>
              {images.map((img, index) => (
                <Card key={index} sx={{ mb: 2, cursor: 'pointer' }} onClick={() => handleSelectGeneratedImage(img)}>
                  <CardMedia
                    component="img"
                    image={img}
                    alt={`Imagen generada ${index + 1}`}
                  />
                </Card>
              ))}
            </Box>
          </Grid>
        )}
      </Grid>

      {!isDesktop && (
        <>
          <IconButton onClick={toggleInstructions} sx={{ position: 'absolute', top: 80, left: 0, zIndex: 10 }}>
            <MenuIcon />
          </IconButton>
          
          <IconButton onClick={toggleGeneratedImages} sx={{ position: 'absolute', top: 80, right: 0, zIndex: 10 }}>
            <MenuIcon />
          </IconButton>
        </>
      )}
    </Container>
  );
}

export default HomePage;