// ImageForm.js
import React from 'react';
import { TextField, FormControl, InputLabel, Select, MenuItem, FormControlLabel, Checkbox, Button, Box } from '@mui/material';

const ImageForm = ({
  description, setDescription,
  style, setStyle,
  showText, setShowText,
  userText, setUserText,
  textOrientation, setTextOrientation,
  handleSearch
}) => {
  return (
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
          <FormControl fullWidth margin="normal">
            <InputLabel>Orientación del texto</InputLabel>
            <Select value={textOrientation} label="Orientación del texto" onChange={(e) => setTextOrientation(e.target.value)}>
              <MenuItem value="horizontal">Horizontal</MenuItem>
              <MenuItem value="vertical">Vertical</MenuItem>
            </Select>
          </FormControl>
        </Box>
      )}
      <Button type="submit" variant="contained" color="primary" sx={{ mt: 2 }}>
        Generar Imagen
      </Button>
    </Box>
  );
};

export default ImageForm;
