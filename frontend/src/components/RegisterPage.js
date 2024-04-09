import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Container, TextField, Button, Typography, Link } from '@mui/material';
import { auth, provider } from '../firebase/firebase';
import { signInWithPopup } from "firebase/auth";
import { useNavigate } from 'react-router-dom';
import GoogleIcon from '@mui/icons-material/Google';

const RegisterPage = () => {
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
        navigate('/'); // Redirige al homepage después del registro
      }
    } catch (error) {
      console.error("Error en el registro con Google:", error);
    }
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    try {
      const response = await axios.post('http://localhost:3001/api/register', { email, password });
      if (response.data.token) {
        localStorage.setItem('token', response.data.token);
        navigate('/'); // Redirige al homepage después del registro
      }
    } catch (error) {
      console.error("Error en el registro:", error.response.data);
    }
  };

  return (
    <Container maxWidth="sm">
      <Typography variant="h4" align="center" gutterBottom>Registrarse</Typography>
      <Button 
        onClick={handleGoogleSignIn} 
        variant="contained" 
        style={{ backgroundColor: '#4285F4', color: 'white', marginBottom: '10px' }} // Estilos directamente aquí
        fullWidth
      >
        <GoogleIcon style={{ marginRight: '8px' }} />
        Registrarse con Google
      </Button>
      <Typography variant="subtitle1" align="center">O</Typography>
      <form onSubmit={handleSubmit}>
        <TextField label="Correo Electrónico" fullWidth margin="normal" value={email} onChange={(e) => setEmail(e.target.value)} />
        <TextField label="Contraseña" type="password" fullWidth margin="normal" value={password} onChange={(e) => setPassword(e.target.value)} />
        <Button type="submit" variant="contained" color="primary" fullWidth>Registrarse</Button>
      </form>
      <Typography align="center" style={{ marginTop: 20 }}>
        ¿Ya tienes una cuenta? <Link href="/login" color="secondary">Iniciar sesión</Link>
      </Typography>
    </Container>
  );
};

export default RegisterPage;
