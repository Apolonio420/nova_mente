const express = require('express');
const User = require('../models/User');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const router = express.Router();
const admin = require('../firebase/firebaseAdminConfig');


// Registro de usuario
router.post('/register', async (req, res) => {
  const { email, password } = req.body;
  try {
    const user = new User({ email, password });
    await user.save();
    const token = jwt.sign({ userId: user._id }, 'MY_SECRET_KEY');
    res.send({ token });
  } catch (error) {
    return res.status(422).send(error.message);
  }
});

// Inicio de sesión del usuario
router.post('/login', async (req, res) => {
  const { email, password } = req.body;
  if (!email || !password) {
    return res.status(422).send({ error: 'Debe proporcionar correo electrónico y contraseña' });
  }

  const user = await User.findOne({ email });
  if (!user) {
    return res.status(422).send({ error: 'Correo electrónico o contraseña no válidos' });
  }

  try {
    await bcrypt.compare(password, user.password);
    const token = jwt.sign({ userId: user._id }, process.env.JWT_SECRET);
    console.log("Generated JWT:", token);
    res.send({ token });
  } catch (err) {
    return res.status(422).send({ error: 'Correo electrónico o contraseña no válidos' });
  }
});

router.post('/google', async (req, res) => {
  const { token } = req.body;
  try {
      const decodedToken = await admin.auth().verifyIdToken(token);
      const uid = decodedToken.uid;

      let user = await User.findOne({ googleId: uid });
      if (!user) {
          user = new User({
              googleId: uid,
              email: decodedToken.email,
              images: []  // Inicializar el campo images como un arreglo vacío
          });
      } else if (!user.images) {
          user.images = [];  // Asegurarse de que el usuario existente tiene el campo images
      }

      await user.save();
      const jwtToken = jwt.sign({ userId: user._id }, process.env.JWT_SECRET, { expiresIn: '1d' });
      res.json({ success: true, token: jwtToken });
  } catch (error) {
      console.error('Error en el endpoint /auth/google:', error);
      res.status(500).send('Authentication failed');
  }
});

module.exports = router;
