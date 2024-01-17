const admin = require('firebase-admin');

// Asegúrate de que la ruta al archivo JSON sea correcta
const serviceAccount = require('../novamente-985ef-firebase-adminsdk-run6x-276b3cc5b9');

admin.initializeApp({
  credential: admin.credential.cert(serviceAccount),
  // Como estás utilizando Firestore, no necesitas la databaseURL
});

// Exporta 'admin' para que puedas usarlo en otras partes de tu backend
module.exports = admin;
