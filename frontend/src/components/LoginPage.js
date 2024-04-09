import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Container, TextField, Button, Typography, Link } from '@mui/material';
import { auth, provider } from '../firebase/firebase';
import { signInWithPopup } from "firebase/auth";
import { useNavigate } from 'react-router-dom';
import GoogleIcon from '@mui/icons-material/Google';

const LoginPage = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const navigate = useNavigate();

  useEffect(() => {
    // Comentario: Quita la redirección automática o añade una comprobación adicional aquí
  }, [navigate]);

  const handleGoogleSignIn = async () => {
    try {
      const result = await signInWithPopup(auth, provider);
      const token = await result.user.getIdToken();
      console.log("Token de Google:", token);

      const response = await axios.post('http://localhost:3001/api/auth/google', { token });
      if (response.data.success) {
        localStorage.setItem('token', response.data.token);
        navigate('/'); // Redirigir al homepage después del inicio de sesión
      }
    } catch (error) {
      console.error("Error en el inicio de sesión con Google:", error);
    }
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    try {
      const response = await axios.post('http://localhost:3001/api/login', { email, password });
      if (response.data.token) {
        localStorage.setItem('token', response.data.token);
        navigate('/');
      }
    } catch (error) {
      console.error("Error en el inicio de sesión:", error.response.data);
    }
  };

  return (
    <Container maxWidth="sm">
      <Typography variant="h4" align="center" gutterBottom>Iniciar Sesión</Typography>
      <Button 
        onClick={handleGoogleSignIn} 
        variant="contained" 
        style={{ backgroundColor: '#4285F4', color: 'white', marginBottom: '10px' }} // Estilos directamente aquí
        fullWidth
      >
        <GoogleIcon style={{ marginRight: '8px' }} />
        Iniciar Sesión con Google
      </Button>
      <Typography variant="subtitle1" align="center">O</Typography>
      <form onSubmit={handleSubmit}>
        <TextField label="Correo Electrónico" fullWidth margin="normal" value={email} onChange={(e) => setEmail(e.target.value)} />
        <TextField label="Contraseña" type="password" fullWidth margin="normal" value={password} onChange={(e) => setPassword(e.target.value)} />
        <Button type="submit" variant="contained" color="primary" fullWidth>Iniciar Sesión</Button>
      </form>
      <Typography align="center" style={{ marginTop: 20 }}>
        ¿No tienes cuenta? <Link href="/register" color="secondary">Regístrate</Link>
      </Typography>
    </Container>
  );
};

export default LoginPage;
