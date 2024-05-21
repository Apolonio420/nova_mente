const User = require('../models/User');
const jwt = require('jsonwebtoken');

const authMiddleware = async (req, res, next) => {
  const authHeader = req.headers['authorization'];
  const token = authHeader && authHeader.split(' ')[1];

  if (!token) {
    console.log('No token provided');
    return res.status(401).send('Token no proporcionado');
  }

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    const user = await User.findById(decoded.userId);
    if (!user) {
      console.log('User not found');
      return res.status(404).send('Usuario no encontrado');
    }
    req.user = user;
    next();
  } catch (err) {
    console.log('Invalid token:', err);
    return res.status(403).send('Token inválido');
  }
};

module.exports = authMiddleware;
