import React, { createContext, useContext, useState, useEffect } from 'react';
import { auth, provider } from '../firebase/firebase'; // Asegúrate de que estos están correctamente importados
import { signInWithPopup, signOut } from "firebase/auth";

const AuthContext = createContext();

export const useAuth = () => useContext(AuthContext);

export const AuthProvider = ({ children }) => {
  const [currentUser, setCurrentUser] = useState(null);

  useEffect(() => {
    // Observador para el estado de autenticación
    const unsubscribe = auth.onAuthStateChanged(user => {
      setCurrentUser(user);
    });

    // Desmontar el observador
    return unsubscribe;
  }, []);

  const login = () => signInWithPopup(auth, provider);

  const logout = () => signOut(auth);

  const value = {
    currentUser,
    login,
    logout
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
};
