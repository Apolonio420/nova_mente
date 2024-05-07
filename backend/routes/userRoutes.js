const express = require('express');
const router = express.Router();
const User = require('../models/User');
const authMiddleware = require('../middlewares/authMiddleware');
const { checkIfExpired } = require('../util/checkExpiration');  // Middleware de autenticación

// Ruta para agregar imagen al historial
router.post('/add-image', authMiddleware, async (req, res) => {
    const userId = req.user._id;
    const { imageUrl } = req.body;
  
    try {
      const user = await User.findById(userId);
      if (!user) {
        return res.status(404).send('User not found');  // Asegúrate de que el usuario existe
      }
  
      if (!user.images) {
        user.images = [];  // Inicializa el array si no existe
      }
  
      if (user.images.length >= 10) {
        user.images.shift(); // Si hay 10 imágenes, elimina la más antigua
      }
  
      user.images.push({ imageUrl }); // Añade la nueva imagen
      await user.save();
      res.status(200).json(user.images);  // Devuelve el array actualizado de imágenes
    } catch (error) {
      console.error('Error al agregar imagen al historial:', error);
      res.status(500).send('Error interno del servidor');
    }
  });
  

// Ruta para obtener el historial de imágenes
router.get('/images', authMiddleware, async (req, res) => {
  const userId = req.user._id;

  try {
    const user = await User.findById(userId);
    if (!user) {
      return res.status(404).send('User not found');
    }

    const validatedImages = [];
    for (const image of user.images) {
      const expired = await checkIfExpired(image.imageUrl);
      if (!expired) {
        validatedImages.push(image);
      }
    }

    user.images = validatedImages;
    await user.save();
    res.status(200).json(user.images);
  } catch (error) {
    console.error('Error al obtener historial de imágenes:', error);
    res.status(500).send('Error interno del servidor');
  }
});

module.exports = router;
