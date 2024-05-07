require('dotenv').config();
const express = require('express');
const cors = require('cors');
const mongoose = require('mongoose');
const session = require('express-session');
const MongoStore = require('connect-mongo');
const multer = require('multer');
const mercadopago = require('mercadopago');
const admin = require('./firebase/firebaseAdminConfig');

const authRoutes = require('./routes/authRoutes');
const cartRoutes = require('./routes/cartRoutes');
const paymentRoutes = require('./routes/paymentRoutes');
const searchRoutes = require('./routes/searchRoutes');
const testRoutes = require('./routes/testRoutes');
const userRoutes = require('./routes/userRoutes'); // Asegúrate de que el path es correcto

const openAIHelper = require('./util/openAIHelper');
const removeBackgroundFromImage = require('./util/backgroundRemover');
const uploadImageToS3 = require('./util/uploadImageToS3');

const app = express();

app.use(cors({
  origin: 'http://localhost:3000',
  credentials: true
}));

app.use(express.json({ limit: '100mb' }));
app.use(express.urlencoded({ limit: '100mb', extended: true }));

app.use(session({
  secret: 'tu_secreto',
  resave: false,
  saveUninitialized: true,
  store: MongoStore.create({ mongoUrl: process.env.MONGODB_URI }),
  cookie: {
    secure: false, // true si estás usando HTTPS
    httpOnly: true,
    sameSite: 'lax'
  }
}));

// Registra las rutas
app.use('/api/auth', authRoutes);
app.use('/api/cart', cartRoutes);
app.use('/api/payment', paymentRoutes);
app.use('/api/search', searchRoutes);
app.use('/api/test', testRoutes);
app.use('/api/user', userRoutes); // Asegúrate de que esta ruta se registre correctamente


// ID del asistente desde .env
const assistantId = process.env.ASSISTANT_ID;

const { runAssistant, generateImageWithDalle } = require('./util/openAIHelper');

// Endpoint para optimizar prompts y generar imágenes
app.post('/api/optimize-and-generate', async (req, res) => {
  const { prompt } = req.body;
  
  console.log("Recibido en el backend:", prompt);

  try {
    const optimizedPrompts = await runAssistant(assistantId, prompt);
    const optimizedPrompt = optimizedPrompts[0];

    console.log("Prompt optimizado:", optimizedPrompt);

    const imageUrl = await generateImageWithDalle(optimizedPrompt);

    console.log("URL de la imagen:", imageUrl);

    res.json({ imageUrl });
  } catch (error) {
    console.error("Error en la optimización y generación de imagen:", error);
    res.status(500).send("Error en el proceso.");
  }
});

app.post('/api/generate-image', async (req, res) => {
  const prompt = req.body.prompt;
  try {
    const imageUrl = await openAIHelper.generateImageWithDalle(prompt);
    res.json({ imageUrl });
  } catch (error) {
    console.error("Error al generar imagen con DALL-E:", error);
    res.status(500).send("Error al generar imagen.");
  }
});

// Nuevo endpoint para eliminar el fondo de la imagen
app.post('/api/remove-background', async (req, res) => {
  const { imageUrl } = req.body;
  try {
    const imageWithoutBg = await removeBackgroundFromImage(imageUrl);
    res.json({ image: imageWithoutBg });
  } catch (error) {
    console.error("Error al eliminar el fondo:", error);
    res.status(500).send("Error al eliminar el fondo.");
  }
});

const PORT = process.env.PORT || 3001;

// Conectar a MongoDB y luego iniciar el servidor
mongoose.connect(process.env.MONGODB_URI, {
  useNewUrlParser: true,
  useUnifiedTopology: true,
})
.then(() => {
  console.log('Conexión exitosa a MongoDB');
  app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
    console.log(`Endpoints disponibles: http://localhost:${PORT}/api/search, http://localhost:${PORT}/api/test, http://localhost:${PORT}/api/optimize-prompt`);
  });
})
.catch(err => {
  console.error('Error al conectar a MongoDB:', err);
});


const upload = multer({
  limits: {
    fileSize: 5 * 1024 * 1024, // Limita el tamaño del archivo a 5MB
  },
  storage: multer.memoryStorage(), // Almacena los archivos en memoria
});

// Endpoint para subir imágenes a S3
app.post('/upload-image', upload.single('image'), async (req, res) => {
  if (!req.file) {
    return res.status(400).send('No file uploaded.');
  }
  console.log("UserID from request:", req.user._id);
  const userId = req.user._id; // Asegúrate de que la autenticación está en lugar
  const user = await User.findById(userId);
  console.log("User found:", user);
  if (!user) {
    return res.status(404).send('User not found');
  }

  try {
    const imageUrl = await uploadImageToS3(req.file.buffer, req.file.mimetype);
    console.log('Imagen subida a S3:', imageUrl);

    // Actualizar el documento del usuario con la nueva imagen
    if (user.images.length >= 10) {
      // Eliminar la imagen más antigua de S3 también
      const oldestImage = user.images.shift();
      const deleteParams = {
        Bucket: process.env.S3_BUCKET_NAME,
        Key: oldestImage.imageUrl.split('/').pop() // Asumiendo que la URL almacena la clave directamente
      };
      await s3.deleteObject(deleteParams).promise();
    }

    user.images.push({ imageUrl, createdAt: new Date() });
    await user.save();
    res.status(200).json({ newImage: imageUrl, images: user.images });
  } catch (error) {
    console.error('Error during image upload and update:', error);
    res.status(500).send('Failed to upload image and update history');
  }
});
