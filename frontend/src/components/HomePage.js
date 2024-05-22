import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import {
  Container, Grid, Box, CircularProgress, Typography
} from '@mui/material';
import InstructionsSidebar from './subcomponents/InstructionsSidebar';
import ImageProcessingArea from './subcomponents/ImageProcessingArea';
import ImageSelectionArea from './subcomponents/ImageSelectionArea';
import ImageForm from './subcomponents/ImageForm';
import ModelGalleryContainer from './subcomponents/ModelGalleryContainer';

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

  useEffect(() => {
    const fetchImages = async () => {
      try {
        const token = localStorage.getItem('token');
        if (!token) {
          console.log('No user is signed in.');
          navigate('/login');
          return;
        }

        const res = await axios.get('http://localhost:3001/api/user/images', {
          headers: {
            Authorization: `Bearer ${token}`
          }
        });
        setImages(res.data);
      } catch (error) {
        console.error('Error al cargar el historial de imágenes:', error);
      }
    };
    fetchImages();
  }, [navigate]);

  const handleSearch = async (e) => {
    e.preventDefault();
    if (isLoading) return;

    setIsLoading(true);
    const combinedPrompt = description + (style ? ` Estilo: ${style}` : '') +
        (showText && userText ? ` Texto: "${userText}" (Orientación: ${textOrientation})` : '');

    try {
        const token = localStorage.getItem('token');
        if (!token) {
          console.log('No user is signed in.');
          navigate('/login');
          return;
        }

        const response = await axios.post('http://localhost:3001/api/optimize-and-generate', {
            prompt: combinedPrompt
        }, {
            headers: {
                Authorization: `Bearer ${token}`
            }
        });

        if (response.data.imageUrl) {
            await axios.post('http://localhost:3001/api/user/add-image', {
                imageUrl: response.data.imageUrl
            }, {
                headers: {
                    Authorization: `Bearer ${token}`
                }
            });
            const imagesResponse = await axios.get('http://localhost:3001/api/user/images', {
                headers: {
                    Authorization: `Bearer ${token}`
                }
            });
            setImages(imagesResponse.data);
            setSelectedImage(response.data.imageUrl);
        }
    } catch (error) {
        console.error('Error al generar o guardar imagen:', error);
    } finally {
        setIsLoading(false);
    }
  };

  const handleSelectGeneratedImage = img => {
    setSelectedImage(img);
  };

  const handleProcessImage = async () => {
    try {
      const token = localStorage.getItem('token');
      if (!token) {
        console.log('No user is signed in.');
        navigate('/login');
        return;
      }

      const response = await axios.post('http://localhost:3001/api/remove-background', {
          imageUrl: selectedImage
      }, {
          headers: {
              Authorization: `Bearer ${token}`
          }
      });
      const updatedImages = images.map(img => img === selectedImage ? response.data.image : img);
      setImages(updatedImages);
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
          <ModelGalleryContainer />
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

