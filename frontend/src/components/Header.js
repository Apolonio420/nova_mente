import React from 'react';
import { AppBar, Toolbar, Typography, Button, Badge, IconButton, Box } from '@mui/material';
import ShoppingCartIcon from '@mui/icons-material/ShoppingCart';
import { Link } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';

const Header = ({ cartCount }) => {
  const { currentUser, logout } = useAuth();

  const handleLogout = () => {
    logout();
    window.location.href = '/login';
  };

  // Extraer el nombre de pila del usuario (si está disponible)
  const firstName = currentUser?.name || currentUser?.given_name || currentUser?.email.split('@')[0];

  return (
    <AppBar position="static">
      <Toolbar>
        {/* Contenedor para el logotipo y el nombre del sitio */}
        <Box sx={{ flexGrow: 1, display: 'flex', alignItems: 'center' }}>
          <Link to="/" style={{ display: 'flex', alignItems: 'center', textDecoration: 'none', color: 'inherit' }}>
            <img src="/logonovamente.png" alt="Logonovamente" style={{ marginRight: 10, width: '50px', height: '50px' }} />
            <Typography variant="h6" component="div">Novamente</Typography>
          </Link>
        </Box>
        {!currentUser ? (
          <>
            <Button color="inherit" component={Link} to="/register">Registrarse</Button>
            <Button color="inherit" component={Link} to="/login">Iniciar Sesión</Button>
          </>
        ) : (
          <>
            <Typography sx={{ marginRight: 2 }}>Hola, {firstName}</Typography>
            <Button color="inherit" onClick={handleLogout}>Cerrar Sesión</Button>
          </>
        )}
        <IconButton color="inherit" component={Link} to="/cart">
          <Badge badgeContent={cartCount} color="secondary">
            <ShoppingCartIcon />
          </Badge>
        </IconButton>
      </Toolbar>
    </AppBar>
  );
};

export default Header;
