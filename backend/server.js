require('dotenv').config();
console.log('MERCADOPAGO_ACCESS_TOKEN:', process.env.MERCADOPAGO_ACCESS_TOKEN);

const mercadopago = require('mercadopago');
const express = require('express');
const cors = require('cors');
const mongoose = require('mongoose');
const session = require('express-session');
const MongoStore = require('connect-mongo');
const multer = require('multer');

// Rutas y utilidades
const searchRoutes = require('./routes/searchRoutes');
const testRoutes = require('./routes/testRoutes');
const openAIHelper = require('./util/openAIHelper');
const removeBackgroundFromImage = require('./util/backgroundRemover');
const uploadImageToS3 = require('./util/uploadImageToS3');
const authRoutes = require('./routes/authRoutes');
const cartRoutes = require('./routes/cartRoutes');
const admin = require('./firebase/firebaseAdminConfig');
const paymentRoutes = require('./routes/paymentRoutes');

const app = express();

app.use(cors({
  origin: 'http://localhost:3000', // Asegúrate de permitir tu origen frontend
  credentials: true // Permite enviar cookies y headers de autenticación
}));

app.use(express.json({ limit: '100mb' }));
app.use(express.urlencoded({ limit: '100mb', extended: true }));
app.use('/api/auth', authRoutes);



app.use(session({
  secret: 'tu_secreto',
  resave: false,
  saveUninitialized: true,
  store: MongoStore.create({ mongoUrl: process.env.MONGODB_URI }),
  cookie: { 
    secure: false, // true si estás en HTTPS
    httpOnly: true,
    sameSite: 'lax' // Puedes probar con 'lax' o 'strict'
  }
}));

// Configuración de CORS


app.use(express.json());
app.use('/api/payment', paymentRoutes);


app.use((req, res, next) => {
  console.log(`Incoming request: ${req.method} ${req.url}`);
  next();
});

app.use('/api/search', searchRoutes);
app.use('/api/test', testRoutes);
app.use('/api/cart', cartRoutes);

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
  console.log('Archivo recibido:', req.file); // Verifica que el archivo se recibe correctamente

  if (!req.file) {
    console.error('Archivo no proporcionado');
    return res.status(400).send('Archivo no proporcionado');
  }

  try {
    const imageUrl = await uploadImageToS3(req.file.buffer, req.file.mimetype);
    console.log('Imagen subida a S3:', imageUrl);
    res.json({ imageUrl });
  } catch (error) {
    console.error('Error al subir imagen:', error);
    res.status(500).send('Error al subir imagen');
  }
});

