import { createTheme } from '@mui/material/styles';

// Crea un tema con opciones personalizadas
const theme = createTheme({
  palette: {
    primary: {
      main: '#5a4b81', // Por ejemplo, el color principal de tu marca
    },
    secondary: {
      main: '#4e4273', // Un color secundario para tu marca
    },
    // Puedes añadir más colores personalizados si lo necesitas
  },
  typography: {
    fontFamily: [
      'Roboto',
      '"Helvetica Neue"',
      'Arial',
      'sans-serif'
    ].join(','),
    // Aquí puedes añadir más personalizaciones de tipografía
  },
  // Puedes añadir personalizaciones adicionales según necesites
});

export default theme;
