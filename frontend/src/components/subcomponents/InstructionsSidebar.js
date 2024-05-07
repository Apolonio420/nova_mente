import React from 'react';
import { Grid, Typography, Box } from '@mui/material';

const InstructionsSidebar = ({ isDesktop }) => (
  <Grid item xs={isDesktop ? 2 : 12}>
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
);

export default InstructionsSidebar;
