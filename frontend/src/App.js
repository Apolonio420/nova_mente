import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { AuthProvider } from './contexts/AuthContext';
import HomePage from './components/HomePage';
import StorePage from './components/StorePage';
import CartPage from './components/CartPage';
import Header from './components/Header';
import LoginPage from './components/LoginPage'; // Importa LoginPage
import RegisterPage from './components/RegisterPage'; // Importa RegisterPage
import './App.css';

function App() {
  const cartItemCount = 5; // Este valor debería venir del estado global del carrito

  return (
    <AuthProvider>
    <Router>
      <Header cartCount={cartItemCount} />
      <div>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/store" element={<StorePage />} />
          <Route path="/cart" element={<CartPage />} />
          <Route path="/login" element={<LoginPage />} /> {/* Ruta para Inicio de Sesión */}
          <Route path="/register" element={<RegisterPage />} /> {/* Ruta para Registro */}
        </Routes>
      </div>
    </Router>
    </AuthProvider>
  );
}

export default App;
