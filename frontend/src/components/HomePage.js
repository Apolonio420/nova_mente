import React, { useState } from 'react';
import axios from 'axios';
import { Container, Typography, Card, CardMedia, Box, TextField, Button, FormControl, InputLabel, Select, MenuItem, Checkbox, FormControlLabel } from '@mui/material';
import { useNavigate } from 'react-router-dom';

function HomePage() {
  const [description, setDescription] = useState('');
  const [style, setStyle] = useState('');
  const [generatedImageUrl, setGeneratedImageUrl] = useState('');
  const [showText, setShowText] = useState(false);
  const [userText, setUserText] = useState('');
  const [textOrientation, setTextOrientation] = useState('');

  const navigate = useNavigate();

  const handleSearch = async (e) => {
    e.preventDefault();
    const route = `http://localhost:3001/api/optimize-and-generate`;

    let combinedPrompt = description;
    if (style) combinedPrompt += ` Estilo: ${style}`;
    if (showText && userText) {
      combinedPrompt += ` Texto: "${userText}"`;
      if (textOrientation) combinedPrompt += ` (Orientación: ${textOrientation})`;
    }

    try {
      const response = await axios.post(route, { prompt: combinedPrompt });
      setGeneratedImageUrl(response.data.imageUrl);
    } catch (error) {
      console.error('Error al generar imagen:', error);
    }
  };

  const handleProcessImage = async () => {
    const route = `http://localhost:3001/api/remove-background`;

    try {
      const response = await axios.post(route, { imageUrl: generatedImageUrl });
      setGeneratedImageUrl(response.data.image);
    } catch (error) {
      console.error('Error al procesar la imagen:', error);
    }
  };

  const handleBuy = () => {
    navigate('/store', { state: { processedImageUrl: generatedImageUrl } });
  };

  return (
    <Container>
      <Typography variant="h3" gutterBottom>
        Bienvenido a Novamente
      </Typography>

      {generatedImageUrl && (
        <Card sx={{ mb: 2 }}>
          <CardMedia
            component="img"
            image={generatedImageUrl}
            alt="Imagen Generada"
          />
          <Box sx={{ display: 'flex', justifyContent: 'space-around', padding: 2 }}>
            <Button variant
="contained" color="primary" onClick={handleProcessImage}>Remover Fondo</Button>
<Button variant="contained" color="secondary" onClick={handleBuy}>Comprar</Button>
</Box>
</Card>
)}
<Box component="form" onSubmit={handleSearch} sx={{ marginTop: 4 }}>
    <TextField
      fullWidth
      label="Describe la imagen que quieres"
      value={description}
      onChange={(e) => setDescription(e.target.value)}
      margin="normal"
    />
    <FormControl fullWidth margin="normal">
      <InputLabel>Estilo</InputLabel>
      <Select
        value={style}
        label="Estilo"
        onChange={(e) => setStyle(e.target.value)}
      >
        {/* Aquí puedes agregar tus opciones de estilo */}
        <MenuItem value="estilo1">Estilo 1</MenuItem>
        <MenuItem value="estilo2">Estilo 2</MenuItem>
        {/* Agrega más opciones según sea necesario */}
      </Select>
    </FormControl>

    <FormControlLabel
      control={<Checkbox checked={showText} onChange={() => setShowText(!showText)} />}
      label="Añadir texto a la imagen"
    />

    {showText && (
      <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
        <TextField
          label="Texto"
          value={userText}
          onChange={(e) => setUserText(e.target.value)}
          margin="normal"
        />
        <FormControl>
          <InputLabel>Orientación del texto</InputLabel>
          <Select
            value={textOrientation}
            label="Orientación del texto"
            onChange={(e) => setTextOrientation(e.target.value)}
            style={{ minWidth: 120 }}
          >
            <MenuItem value="horizontal">Horizontal</MenuItem>
            <MenuItem value="vertical">Vertical</MenuItem>
            {/* Agrega más opciones según sea necesario */}
          </Select>
        </FormControl> </Box>
    )}

    <Button type="submit" variant="contained" color="primary" sx={{ marginTop: 2 }}>Generar Imagen</Button>
  </Box>
</Container>
);
}

export default HomePage;