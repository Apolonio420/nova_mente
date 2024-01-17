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
  const uniqueName = `${uuidv4()}.jpg`; // Asumiendo que todas las imágenes son JPEG

  const params = {
    Bucket: 'novamente42',
    Key: `imagenes/${uniqueName}`,
    Body: imageBuffer,
    ContentType: mimeType,
    ACL: 'public-read',
  };

  try {
    const data = await s3.upload(params).promise();
    return data.Location;
  } catch (error) {
    throw new Error(`Error al subir imagen a S3: ${error.message}`);
  }
};

module.exports = uploadImageToS3;
