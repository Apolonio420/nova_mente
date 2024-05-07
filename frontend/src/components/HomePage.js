import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import {
  Container, Grid, Box, CircularProgress, IconButton, Typography, Button
} from '@mui/material';
import MenuIcon from '@mui/icons-material/Menu';
import InstructionsSidebar from './subcomponents/InstructionsSidebar';
import ImageProcessingArea from './subcomponents/ImageProcessingArea';
import ImageSelectionArea from './subcomponents/ImageSelectionArea';
import ImageForm from './subcomponents/ImageForm';

function HomePage() {
  const [description, setDescription] = useState('');
  const [style, setStyle] = useState('');
  const [images, setImages] = useState([]);
  const [selectedImage, setSelectedImage] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [showText, setShowText] = useState(false);
  const [userText, setUserText] = useState('');
  const [textOrientation, setTextOrientation] = useState('horizontal');

  const navigate = useNavigate();

  const handleSearch = async (e) => {
    e.preventDefault();
    if (isLoading) return;

    setIsLoading(true);
    const route = `http://localhost:3001/api/optimize-and-generate`;
    let combinedPrompt = description + (style ? ` Estilo: ${style}` : '') +
                         (showText && userText ? ` Texto: "${userText}" (Orientación: ${textOrientation})` : '');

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

  const handleSelectGeneratedImage = img => {
    setSelectedImage(img);
  };

  const handleProcessImage = async () => {
    const route = `http://localhost:3001/api/remove-background`;
    try {
      const response = await axios.post(route, { imageUrl: selectedImage });
      setImages(images.map(img => img === selectedImage ? response.data.image : img));
      setSelectedImage(response.data.image);
    } catch (error) {
      console.error('Error al procesar la imagen:', error);
    }
  };

  const handleBuy = () => {
    navigate('/store', { state: { processedImageUrl: selectedImage } });
  };

  const renderContent = () => {
    if (isLoading) {
      return <CircularProgress size={68} sx={{ display: 'block', margin: 'auto' }} />;
    }

    if (selectedImage) {
      return (
        <ImageProcessingArea
          selectedImage={selectedImage}
          handleProcessImage={handleProcessImage}
          handleBuy={handleBuy}
        />
      );
    }

    return (
      <Box sx={{ display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center', height: 300, textAlign: 'center', padding: 2, border: '2px dashed grey', mb: 4 }}>
        <Typography variant="h6">Describe lo que quieras en tu prenda.</Typography>
        <Typography variant="body2">¿Sin ideas? Chequea los modelos abajo. 👇</Typography>
      </Box>
    );
  };

  return (
    <Container maxWidth={false} sx={{ height: '100vh', overflowY: 'auto', bgcolor: 'background.default' }}>
      <Grid container spacing={2}>
        <Grid item xs={12} md={2}>
          <InstructionsSidebar />
        </Grid>
        <Grid item xs={12} md={8}>
          <Box sx={{ display: 'flex', justifyContent: 'center', alignItems: 'center', flexDirection: 'column', mt: 2, mb: 4 }}>
            <img src="/logonovamente.png" alt="Logonovamente" style={{ width: '100%', maxWidth: 130, height: 'auto' }} />
            <Typography variant="h4" gutterBottom align="center">Novamente</Typography>
          </Box>
          {renderContent()}
          <ImageForm
            description={description}
            setDescription={setDescription}
            style={style}
            setStyle={setStyle}
            showText={showText}
            setShowText={setShowText}
            userText={userText}
            setUserText={setUserText}
            textOrientation={textOrientation}
            setTextOrientation={setTextOrientation}
            handleSearch={handleSearch}
          />
        </Grid>
        <Grid item xs={12} md={2}>
          <Typography variant="h5" sx={{ mb: 2 }}>Historial de Imágenes</Typography>
          {images.length > 0 ? (
            <ImageSelectionArea images={images} handleSelectGeneratedImage={handleSelectGeneratedImage} />
          ) : (
            <Typography>No hay imágenes generadas aún.</Typography>
          )}
        </Grid>
      </Grid>
    </Container>
  );
}

export default HomePage;
