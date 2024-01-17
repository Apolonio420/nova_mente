const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');

const UserSchema = new mongoose.Schema({
  email: {
    type: String,
    required: true,
    unique: true
  },
  password: {
    type: String,
    required: false // Hacer que el campo no sea obligatorio
  },
  googleId: {
    type: String,
    // Agregar este campo para almacenar el UID de Google
  }
});

// Encriptar la contraseña antes de guardar el usuario
UserSchema.pre('save', async function(next) {
  if (this.isModified('password')) {
    this.password = await bcrypt.hash(this.password, 8);
  }
  next();
});

const User = mongoose.model('User', UserSchema);

module.exports = User;
