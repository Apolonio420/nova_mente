const AWS = require('aws-sdk');
const { v4: uuidv4 } = require('uuid');
require('dotenv').config({ path: '../../.env' }); // Ajusta la ruta relativa al archivo .env

// Configura las credenciales y la región de AWS
AWS.config.update({
  accessKeyId: process.env.AWS_ACCESS_KEY_ID,
  secretAccessKey: process.env.AWS_SECRET_ACCESS_KEY,
  region: process.env.AWS_REGION
});

const s3 = new AWS.S3();

/**
 * Sube una imagen a AWS S3 y devuelve la URL.
 * @param {Buffer} imageBuffer - Buffer de la imagen a subir.
 * @param {string} mimeType - Tipo MIME de la imagen (por ejemplo, 'image/jpeg').
 * @returns {Promise<string>} - URL de la imagen subida.
 */
const uploadImageToS3 = async (imageBuffer, mimeType) => {
  try {
    const uniqueName = `${uuidv4()}.jpg`; // Genera un nombre único para la imagen

    const params = {
      Bucket: 'novamente42',
      Key: `imagenes/${uniqueName}`,
      Body: imageBuffer,
      ContentType: mimeType,
      ACL: 'public-read',
    };

    const data = await s3.upload(params).promise();
    console.log('Imagen subida a S3:', data.Location); // Confirma la subida
    return data.Location;
  } catch (error) {
    console.error(`Error al subir imagen a S3: ${error.message}`);
    throw error; // Propaga el error para manejarlo en el endpoint
  }
};


module.exports = uploadImageToS3;
